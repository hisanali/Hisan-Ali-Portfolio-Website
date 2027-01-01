// Exercise swimming, both car seats, parking and walking directions on two independent mobile clients.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const playwright = createRequire(import.meta.url)('playwright'), { devices } = playwright, engine = process.env.ES_BROWSER || 'webkit';
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await playwright[engine].launch(engine === 'chromium' ? { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } : {});
const errors = [];
const context = async (opts) => {
  const ctx = await browser.newContext({ ...opts, ...devices['iPhone 13'], deviceScaleFactor: 1 });
  ctx.on('page', (page) => {
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /shader|GL_INVALID/i.test(msg.text())) errors.push(msg.text());
    });
  });
  return ctx;
};
const timeout = { timeout: 30000 };
const wait = (page, fn, arg) => page.waitForFunction(fn, arg, timeout);
const open = async (ctx) => {
  const p = await ctx.newPage();
  await p.goto(new URL('?world=street', url).href);
  await p.locator('.boot-online').click();
  return p;
};
const outfit = async (p, name, look) => {
  await p.locator('[name=name]').fill(name);
  // Only the looks on offer at the start can be picked.
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator(`input[name=look][value="${look}"]`).check({ force: true });
};
const enter = async (p, code) => {
  if (code) {
    await p.locator('[data-mode=join]').click();
    await p.locator('[name=code]').fill(code);
  }
  await p.locator('.room-go').click();
  await wait(p, () => window.__es?.room?.connected);
};

async function place(page, x, z) {
  await page.evaluate(
    ([x, z]) => {
      const g = window.__es;
      Object.assign(g.player, { x, z, y: 0, vx: 0, vz: 0 });
      g.setView('straight');
      g.stage.snapTo(x, z);
      g.room.sendPose(true);
    },
    [x, z],
  );
}
const action = (page, name) => page.getByRole('button', { name, exact: true }).click();
const number = (page) => page.evaluate(() => window.__es.room.myNumber);
const seats = (page, mine, other) =>
  wait(
    page,
    ([a, b]) => {
      const g = window.__es;
      return (g.player.carSeat ?? null) === a && (g.room.friends[0]?.carSeat ?? null) === b;
    },
    [mine, other],
  );
const shot = async (page, name) => {
  if (process.env.ES_SHOT_DIR) await page.screenshot({ animations: 'disabled', path: process.env.ES_SHOT_DIR + '/' + name + '.png' });
};

try {
  const hostContext = await context({}),
    guestContext = await context({});
  const host = await open(hostContext);
  await outfit(host, 'Alex', 12);
  await enter(host);
  const code = await host.evaluate(() => window.__es.room.code);
  let guest = await open(guestContext);
  await outfit(guest, 'Maya', 5);
  await enter(guest, code);
  await Promise.all([place(host,-149.45,-.65),place(guest,-148.55,-.65)]);
  for (const page of [host,guest]) await wait(page,()=>window.__es.player.y===8);
  for (const [gesture,reply,kind] of [['Hug','Hug Alex','hug'],['Hold hands','Hold hands with Alex','hands']]) {
    await action(host,'Choose a reaction for Alex');
    await action(host,gesture);
    await guest.getByRole('button',{name:reply,exact:true}).waitFor();
    assert.equal(await host.evaluate(k=>window.__es.player.together?.kind===k,kind),false);
    await action(guest,reply);
    for(const page of [host,guest]) await wait(page,k=>{
      const g=window.__es;
      return g.player.together?.kind===k && g.room.friends[0]?.together?.kind===k;
    },kind);
    console.log('PASS invitation and acceptance',gesture);
  }
  await Promise.all([host,guest].map(page=>action(page,'Watch the lake')));
  for (const page of [host,guest]) await wait(page,()=>{
    const g=window.__es, other=g.room.friends[0];
    return g.player.restSpot?.kind==='ridge' && other?.restSpot?.kind==='ridge' && g.player.restSpot!==other.restSpot;
  });
  await Promise.all([host,guest].map(page=>action(page,'Stand up')));
  for (const page of [host,guest]) await wait(page,()=>!window.__es.player.restSpot && window.__es.player.y===8);
  console.log('PASS two players sit together and return to the summit');
  await Promise.all([place(host,0,1),place(guest,2,1)]);
  await host.evaluate(() => {
    const g = window.__es;
    for (const id of ['plot', 'ground', 'garden', 'pool', 'garage', 'car']) g.home.build(id);
    g.save.clock = 0.45;
    g.persist(true);
  });
  await wait(guest, () => window.__es.home.has('car'));

  await host.evaluate(()=>{
    const g=window.__es;
    for(const id of ['living','kitchen','dining','stairs','upper','bedroom','bathroom']) g.home.build(id);
    g.persist(true);
  });
  await wait(guest,()=>window.__es.home.has('bedroom') && window.__es.home.has('bathroom'));
  for (const [title,x,z] of [['Watch TV',-24.5,-8.1],['Have dinner',-18,-6]]) {
    await Promise.all([place(host,x-.5,z),place(guest,x+.5,z)]);
    await Promise.all([host,guest].map(p=>action(p,title)));
    for (const p of [host,guest]) await wait(p, name=>{
      const g=window.__es, friend=g.room.friends[0];
      return g.player.restSpot && friend.restSpot && g.player.restSpot !== friend.restSpot &&
        (name==='Watch TV' ? g.home.tv.visible : g.home.meals.filter(m=>m.visible).length===2);
    }, title);
    await action(host,'Stand up');
    await wait(guest,name=>{
      const g=window.__es;
      return !g.room.friends[0].restSpot && g.player.sitting &&
        (name==='Watch TV' ? g.home.tv.visible : g.home.meals.filter(m=>m.visible).length===1);
    },title);
    await action(guest,'Stand up');
    for (const p of [host,guest]) await wait(p,()=>{
      const g=window.__es;
      return !g.player.restSpot && !g.home.tv.visible && !g.home.meals.some(m=>m.visible);
    });
    console.log('PASS shared seats and independent exits', title);
  }
  // Walk from the foot of the stairs into the upstairs hall and through the bedroom doorway.
  for (const p of [host,guest]) await place(p,-19.6,-12.14);
  const walk = async (p,key,axis,threshold,direction=1) => {
    await p.keyboard.down(key);
    try { await wait(p,([axis,v,sign])=>window.__es.player[axis]*sign>=v*sign,[axis,threshold,direction]); }
    finally { await p.keyboard.up(key); }
  };
  const together=(key,axis,v,dir=1)=>Promise.all([host,guest].map(p=>walk(p,key,axis,v,dir)));
  await together('ArrowRight','x',-14.03);
  await together('ArrowDown','z',-9.73);
  await together('ArrowLeft','x',-20,-1);
  await together('ArrowDown','z',-8.45);
  await together('ArrowLeft','x',-24.35,-1);
  await together('ArrowUp','z',-9.85,-1);
  await Promise.all([host,guest].map(p=>action(p,'Lie down')));
  for (const p of [host,guest]) {
    await wait(p,()=>{
      const g=window.__es,friend=g.room.friends[0];
      return g.player.lying && friend.lying && g.player.restSpot.id!==friend.restSpot.id && g.home.quilt.children[3].visible;
    });
    assert(await p.evaluate(()=>window.__es.home.level==='upper' && window.__es.player.y>3.5));
  }
  await shot(host,'double-bed');
  await action(guest,'Wake up');
  await wait(host,()=>window.__es.player.lying && !window.__es.room.friends[0].lying && !window.__es.home.quilt.children[3].visible);
  await action(host,'Wake up');
  await wait(host,()=>!window.__es.player.lying && window.__es.player.z>-10.2);
  const inBath = async p => {
    await p.evaluate(()=>{const g=window.__es;Object.assign(g.player,{x:-14.78,z:-8.35,y:3,vx:0,vz:0});g.stage.snapTo(-14.78,-8.35);g.room.sendPose(true);});
  };
  await inBath(host); await inBath(guest);
  await Promise.all([host,guest].map(p=>action(p,'Sit on the toilet')));
  await wait(host,()=>{
    const g=window.__es;return Number(g.player.sitting)+Number(g.room.friends[0].sitting)===1;
  });
  const first=(await host.evaluate(()=>window.__es.player.sitting)) ? host : guest;
  const second=first===host ? guest : host;
  await wait(second,()=>window.__es.room.friends[0].restSpot?.kind==='toilet');
  await shot(first,'upstairs-bathroom');
  await action(first,'Stand up');
  await action(second,'Sit on the toilet');
  await second.keyboard.down('ArrowLeft');
  await wait(second,()=>!window.__es.player.sitting && window.__es.player.x<-14.78);
  await second.keyboard.up('ArrowLeft');
  for(const p of [host,guest]) await p.evaluate(()=>window.__es.travel('home'));
  console.log('PASS walk upstairs, sleep side by side, wake independently, and take turns using the toilet.');

  await place(host, -30.4, -6.0);
  await place(guest, -28.9, -8.8);
  await host.keyboard.down('ArrowUp');
  await wait(host, () => window.__es.player.waterPose === 'jump');
  await wait(guest, () => window.__es.room.friends[0].waterPose === 'swim');
  await host.keyboard.up('ArrowUp');
  await wait(host, () => window.__es.player.waterPose === 'swim' && window.__es.player.stride < 0.12);
  await shot(guest, 'pool-idle');
  await host.keyboard.down('ArrowLeft');
  await wait(guest, () => window.__es.room.friends[0].stride > 0.55);
  await shot(guest, 'pool-stroke');
  await wait(host, () => !window.__es.player.waterPose && window.__es.player.x < -36.6);
  await host.keyboard.up('ArrowLeft');
  await wait(guest, () => !window.__es.room.friends[0].waterPose);
  console.log('PASS jump, idle tread, moving strokes and climb-out on two screens.');
  // Guest drives, host takes the spare seat; the guest can subsequently re-enter without migrating the room.
  await place(guest, -15.52, -1.94);
  await place(host, -12.7, -1.94);
  await action(guest, 'Drive my car');
  await seats(guest, 'driver', null);
  await action(host, 'Ride along');
  await seats(host, 'guest', 'driver');
  await seats(guest, 'driver', 'guest');
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 2.6);
  await guest.keyboard.up('ArrowDown');
  await wait(guest, () => Math.abs(window.__es.homeCars.speed) < 0.12);
  // Keep receiving real driver packets but hold their playback until the passenger is
  // over four metres behind. Measure every movement step as the connection catches up.
  await host.evaluate(() => {
    const r = window.__es.room, advance = r.advance;
    const driver = [...r.members.values()].find(m => m.actor.carSeat === 'driver');
    let backlog = 0, elapsed = 0, peak = 0;
    r.advance = function(dt) {
      const x = driver.actor.x, z = driver.actor.z;
      if (!backlog) {
        const gap = Math.hypot(driver.target.x-x,driver.target.z-z);
        if (gap < 4.5) return;
        backlog = gap;
      }
      advance.call(this,dt);
      if (dt > 0) peak = Math.max(peak, Math.hypot(driver.actor.x-x,driver.actor.z-z)/dt);
      elapsed += dt;
      if (elapsed >= .8) {
        this.advance = advance;
        window.__carCatchup = {backlog, peak};
      }
    };
  });
  await guest.keyboard.down('ArrowRight');
  await wait(guest, () => window.__es.player.x > -3);
  await guest.keyboard.up('ArrowRight');
  await wait(
    host,
    () => Math.abs(window.__es.player.x - window.__es.room.friends[0].x) < 0.12 && window.__es.player.x > -4,
  );
  await wait(host, () => !!window.__carCatchup);
  const recovery = await host.evaluate(() => window.__carCatchup);
  assert(recovery.backlog >= 4.5 && recovery.peak > 0 && recovery.peak <= 24.01, JSON.stringify(recovery));
  console.log('PASS a delayed car on the passenger screen catches up smoothly', recovery);
  await shot(guest, 'two-in-car');
  await action(host, 'Get out');
  await seats(guest, 'driver', null);
  await action(guest, 'Park & get out');
  await seats(guest, null, null);
  const gn = await number(guest),
    hn = await number(host);
  const pos = (page) =>
    page.evaluate((n) => {
      const c = window.__es.homeCars.cars.get(n);
      return { x: c.x, z: c.z, rot: c.rot };
    }, gn);
  const parked = await pos(guest);
  assert(parked.x > -4);
  await wait(
    host,
    ({ n, x, z }) => {
      const c = window.__es.homeCars.cars.get(n);
      return c && !c.driving && Math.hypot(c.x - x, c.z - z) < 0.01;
    },
    { n: gn, ...parked },
  );
  await guest.getByRole('button', { name: 'My car', exact: true }).waitFor({ state: 'visible' });
  await host.getByRole('button', { name: 'Maya’s car', exact: true }).waitFor({ state: 'visible' });
  await shot(guest, 'parked');
  // A friend's finder is local. Parked cars are listed against a street landmark.
  await place(host, 22, 1.5);
  await action(host, 'Vehicles and bicycle');
  await host.locator('.sheet.on').waitFor();
  assert.equal(await host.getByRole('button', { name: 'Return Maya’s car home' }).count(), 0);
  await shot(host, 'parked-car-map');
  await action(host, 'Find directions to Maya’s car');
  await host.locator('.car-guide').waitFor({ state: 'visible' });
  assert(await guest.locator('.car-guide').isHidden());
  await action(host, 'Vehicles and bicycle');
  await action(host, 'Stop directions to Maya’s car');
  await host.locator('.car-guide').waitFor({ state: 'hidden' });

  // Walk off the pavement away from a zebra as well as at the painted crossing.
  await place(guest, 10, 2.4);
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 3.5);
  await guest.keyboard.up('ArrowDown');
  await place(guest, 26, 1.5);
  await action(guest, 'Vehicles and bicycle');
  await action(guest, 'Find directions to My car');
  await wait(guest, () => document.querySelector('.car-guide bdi').textContent.includes('Crosswalk'));
  await guest.locator('.sheet').waitFor({ state: 'hidden' });
  const leg = guest.locator('.car-guide bdi');
  assert(await leg.evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'Crosswalk label fits on a phone');
  await shot(guest, 'walk-to-crosswalk');
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 4.2);
  await guest.keyboard.up('ArrowDown');
  await wait(guest, () => document.querySelector('.car-guide bdi').textContent.includes('My car'));
  await shot(guest, 'walk-to-car');
  assert(await host.locator('.car-guide').isHidden());
  await action(host, 'Vehicles and bicycle');
  await action(host, 'Find directions to Maya’s car');
  await place(guest, parked.x + 5, parked.z);
  assert.deepEqual(await pos(guest), parked);
  await place(guest, parked.x + 1.4, parked.z);
  await guest.locator('.car-guide').waitFor({ state: 'hidden' });
  await wait(guest, () => !!window.__es.goal && window.__es.marker.visible);
  await action(guest, 'Drive my car');
  await seats(host, null, 'driver');
  await host.locator('.car-guide').waitFor({ state: 'hidden' });
  await action(guest, 'Park & get out');
  await seats(guest, null, null);
  console.log('PASS private map directions, cancellation, pedestrian crossing, arrival and a friend driving away.');
  console.log('PASS drive out, turn on the road, ride side by side, get out, park and reclaim the same car.');
  await action(host, 'Vehicles and bicycle');
  await action(host, 'Find directions to Maya’s car');
  await guest.close();
  await wait(host, (n) => !window.__es.homeCars.cars.has(n), gn);
  await host.locator('.car-guide').waitFor({ state: 'hidden' });
  guest = await open(guestContext);
  await enter(guest, code);
  assert.equal(await number(guest), gn);
  await wait(
    guest,
    (n) => {
      const c = window.__es.homeCars.cars.get(n);
      return c && !c.driving && c.bay === 'driveway' && c.x === -14.1 && c.z === -1.94;
    },
    gn,
  );
  assert(await guest.evaluate(() => window.__es.home.has('pool') && window.__es.home.has('car')));
  // Walk in from the drive. The shutter and collision opening must agree on both screens.
  await place(host,-11.45,-3.05);
  await wait(host,()=>window.__es.home.garageRevealed);
  await host.keyboard.down('ArrowUp');
  await wait(host,()=>window.__es.player.z < -6.8);
  await host.keyboard.up('ArrowUp');
  await action(host, 'Drive my car');
  await seats(guest, null, 'driver');
  await place(guest,-8.60,-7.8);
  await action(guest, 'Ride along');
  await seats(host, 'driver', 'guest');
  await action(host, 'Park & get out');
  await seats(guest, null, null);
  assert(await host.evaluate((n) => !window.__es.homeCars.cars.get(n).guest, hn));
  console.log('PASS leave, re-enter the same code with car at home, host drives and parks with guest aboard.');

  // Recreate an older car wedged against the gym wall. Use the driving controls to free it.
  const setDrivingPose = (page, x, z, rot) => page.evaluate(([x,z,rot]) => {
    const g = window.__es;
    Object.assign(g.homeCars.current(), {x,z,rot});
    g.homeCars.speed = 0;
    g.homeCars.reversing = false;
    g.homeCars.move(0);
    g.stage.snapTo(x,z);
    g.room.sendPose(true);
  }, [x,z,rot]);
  await place(guest,-15.52,-1.94);
  await action(guest, 'Drive my car');
  await seats(guest, 'driver', null);
  // Watch a friend's roadster from the shore while that friend drives using their own controls.
  await place(host,253.5,-20);
  await setDrivingPose(guest,248,-17.5,Math.PI/2);
  await wait(host, n => Math.abs((window.__es.homeCars.cars.get(n)?.x ?? 0)-248)<.12, gn);
  await guest.keyboard.down('ArrowRight');
  try { await wait(guest, () => window.__es.player.x>255.5); }
  finally { await guest.keyboard.up('ArrowRight'); }
  const pairedPrints = () => {
    const mesh = window.__es.stage.scene.getObjectByName('Tyre imprints in beach sand');
    if (!mesh?.visible) return false;
    const a = mesh.geometry.attributes.contact;
    let left=0, right=0;
    for (let i=0; i<mesh.geometry.instanceCount; i++) {
      if (a.getX(i)<248.5 || a.getX(i)>254 || a.getZ(i)<.98) continue;
      if (Math.abs(a.getY(i)+17.5+.82)<.08) left++;
      if (Math.abs(a.getY(i)+17.5-.82)<.08) right++;
    }
    return left>=12 && right>=12;
  };
  await Promise.all([guest,host].map(page => wait(page,pairedPrints)));
  console.log('PASS the driver and a friend on foot see both rear tyre tracks on the beach.');
  await setDrivingPose(guest,267,6.8,Math.PI);
  const roundTrip = await guest.evaluate(() => {
    const g = window.__es, car = g.homeCars.current();
    const drive = (x, z, arrived) => {
      const yaw = g.stage.yaw;
      g.input.x = x * Math.cos(yaw) - z * Math.sin(yaw);
      g.input.y = -x * Math.sin(yaw) - z * Math.cos(yaw);
      for (let i = 0; i < 1000 && !arrived(); i++) g.homeCars.move(1/60);
      return arrived();
    };
    const completed = drive(0,-.44,() => car.z < -13) && drive(-.5,0,() => car.x < 263.2)
      && drive(.44,0,() => car.x > 266.8) && drive(0,.6,() => car.z > 4);
    g.input.x = g.input.y = 0;
    return completed;
  });
  assert(roundTrip, 'Drive from the road into the marked beach bay and back out through the gate');
  await setDrivingPose(guest,267.82,-8,Math.PI + .50);
  await walk(guest,'ArrowDown','z',-5);
  await action(guest,'Park & get out');
  await seats(guest,null,null);
  const atBeach = await pos(guest);
  assert(atBeach.z > -5 && atBeach.z < 2);
  await place(host,-11.45,-8);
  await action(host,'Drive my car');
  await seats(host,'driver',null);
  await setDrivingPose(host,-14.1,-1.94,0);
  await action(host,'Park & get out');
  await seats(host,null,null);
  await action(guest, 'Vehicles and bicycle');
  const ownRow = guest.locator('.parked-car-row').filter({hasText:'My car'});
  assert.match(await ownRow.innerText(), /Beach entrance/);
  assert(await ownRow.evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'Recovery actions fit on a phone');
  await shot(guest,'beach-car-recovery');
  await action(guest,'Return My car home');
  await guest.getByText('Another car is in your home parking space.',{exact:true}).waitFor();
  assert.deepEqual(await pos(guest),atBeach);
  await action(host, 'Vehicles and bicycle');
  await action(host,'Return My car home');
  await host.locator('.parked-car-row').filter({hasText:'My car'}).getByText(/Home garage/).waitFor();
  await action(guest,'Return My car home');
  for (const page of [host,guest]) await wait(page, n => {
    const car = window.__es.homeCars.cars.get(n);
    return car.bay === 'driveway' && !car.driving && car.x === -14.1 && car.z === -1.94;
  },gn);
  await guest.getByRole('button',{name:'Return My car home'}).waitFor({state:'hidden'});
  for (const page of [guest,host]) await action(page,'Close');
  console.log('PASS reverse away from the beach wall, respect an occupied bay, return both cars home and sync both players.');
  // Someone parking at the shared house must leave the driveway available to the other owner.
  await place(guest,-15.52,-1.94);
  await action(guest, 'Drive my car');
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 4.2);
  await guest.keyboard.up('ArrowDown');
  await action(guest, 'Park & get out');
  await seats(guest, null, null);
  const beforeMigration = await pos(guest);
  await host.close();
  await wait(guest, () => window.__es?.room?.host && window.__es.room.connected);
  await wait(guest, ({ n, z }) => Math.abs((window.__es.homeCars.cars.get(n)?.z ?? -100) - z) < 0.05, {
    n: gn,
    z: beforeMigration.z,
  });
  console.log('PASS a friend leaving the room leaves the remaining player’s parked car in place.');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
