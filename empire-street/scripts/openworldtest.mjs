// Two independent mobile clients share a ride, drive, and walk the same shop stairs.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await webkit.launch();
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
const outfit = async (p, name, gender, look) => {
  await p.locator('[name=name]').fill(name);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, ['courier', 'varsity', 'bistro', 'midnight'].indexOf(look) * 2 + (gender === 'female' ? 1 : 0)); await p.locator(`input[name=look][value="${['courier', 'varsity', 'bistro', 'midnight'].indexOf(look) * 2 + (gender === 'female' ? 1 : 0)}"]`).check({ force: true });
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
  await outfit(host, 'Alex', 'male', 'courier');
  await enter(host);
  const code = await host.evaluate(() => window.__es.room.code);
  let guest = await open(guestContext);
  await outfit(guest, 'Maya', 'female', 'midnight');
  await enter(guest, code);
  await Promise.all([place(host,-68.65,-6.6),place(guest,-69.35,-6.6)]);
  await Promise.all([host,guest].map(p=>action(p,'Ride Sunset Wheel')));
  for (const p of [host,guest]) await wait(p,()=>{const g=window.__es;return g.player.cabin && g.room.friends[0]?.cabin && g.player.restSpot!==g.room.friends[0].restSpot});
  console.log('PASS both board',await host.evaluate(()=>[window.__es.player.restSpot.id,window.__es.room.friends[0].restSpot.id]));
  await Promise.all([host,guest].map(p=>action(p,'Exit ride')));
  for(const p of [host,guest]) await wait(p,()=>!window.__es.player.restSpot);
  await Promise.all([place(host,-62,1.54),place(guest,-61,1.5)]);
  await action(host,'Drive city car');
  await seats(guest,null,'driver');
  await action(guest,'Ride along');
  await seats(host,'driver','guest');
  const thirdContext=await context({});
  const third=await open(thirdContext);
  await outfit(third,'Rio','male','courier');
  await enter(third,code);
  await place(third,-62,1.54);
  await action(third,'Ride along');
  await wait(third,()=>window.__es.player.seatIndex===2);
  await host.keyboard.press('z');
  await wait(third,()=>window.__es.homeCars.current()?.lights===1);
  await action(guest,'Get out');
  await wait(guest,()=>!window.__es.player.carSeat);
  assert.equal(await third.evaluate(()=>window.__es.player.seatIndex),2);
  await action(guest,'Ride along');
  await wait(guest,()=>window.__es.player.seatIndex===1 && window.__es.player.carSeat==='guest');
  await thirdContext.close();
  await wait(host,()=>!window.__es.homeCars.current().riders?.some(Boolean));
  console.log('PASS separate passenger seats, shared blinker, reboarding and disconnect');
  await host.keyboard.down('ArrowRight');
  await wait(host,()=>window.__es.player.x > -58);
  await host.keyboard.up('ArrowRight');
  await wait(guest,()=>window.__es.player.x > -59);
  await action(host,'Park & get out');
  await seats(guest,null,null);
  console.log('PASS shared car');
  const parkedX=await host.evaluate(()=>window.__es.homeCars.cars.get(window.__es.room.myNumber).x);
  await Promise.all([place(host,-37.6,1.55),place(guest,-37.6,1.55)]);
  await action(host,'Drive bus');
  await seats(guest,null,'driver');
  await wait(guest,x=>[...window.__es.homeCars.cars.values()].some(c=>c.bay==='wheelEast' && Math.abs(c.x-x)<.1 && !c.driving),parkedX);
  await action(guest,'Ride along');
  await seats(host,'driver','guest');
  await host.keyboard.down('ArrowRight');
  await wait(host,()=>window.__es.player.x>-35);
  await host.keyboard.up('ArrowRight');
  await action(host,'Park & get out');
  await seats(guest,null,null);
  const busX=await guest.evaluate(()=>[...window.__es.homeCars.cars.values()].find(c=>c.bay==='westBus').x);
  await place(guest,busX,1.55);
  await action(guest,'Drive bus');
  await seats(host,null,'driver');
  await action(guest,'Park & get out');
  await seats(host,null,null);
  console.log('PASS switching to bus leaves first car parked, passenger can take over parked bus');
  await Promise.all([place(host,12,1.55),place(guest,12,1.55)]);
  for(const page of [host,guest]) await page.getByRole('button',{name:'Drive taxi'}).waitFor();
  await Promise.all([host,guest].map(page=>page.evaluate(()=>{
    const g=window.__es;
    g.room.carAction('drive',[...g.homeCars.cars.values()].find(c=>c.bay==='palaceCab').owner);
  })));
  for(const page of [host,guest]) await wait(page,()=>[...window.__es.homeCars.cars.values()].filter(c=>c.driving&&c.bay==='palaceCab').length===1);
  const driver=await host.evaluate(()=>window.__es.player.carSeat==='driver')?host:guest;
  await action(driver,'Park & get out');
  await seats(guest,null,null);
  console.log('PASS simultaneous taxi claim gives one driver');
  await host.evaluate(()=>{const g=window.__es;g.save.cash=200000;g.buyUpgrade('burger','upperFloors');g.buyUpgrade('burger','upperFloors');g.persist(true)});
  await wait(guest,()=>window.__es.save.sites.burger.upgrades.upperFloors===2);
  await Promise.all([place(host,8,1.6),place(guest,8,1.6)]);
  let ate=false;
  for(const level of [1,2,1,0]){
    await Promise.all([host,guest].map(page=>page.evaluate(level=>{
      const g=window.__es,p=g.player,f=g.shopFloors,b=f.buildings.get(g.sites.find(s=>s.def.id==='burger'));
      const frame=(x,y)=>{g.input.x=x;g.input.y=y;g.movePlayer(1/60);};
      const walk=(x,z)=>{
        for(let i=0;i<270;i++){
          const dx=x-p.x,dz=p.z-z;
          if(Math.hypot(dx,dz)<.07)break;
          frame(Math.sign(dx)*Math.min(1,Math.abs(dx)*3),Math.sign(dz)*Math.min(1,Math.abs(dz)*3));
        }
        for(let i=0;i<25;i++)frame(0,0);
      };
      if(level===1 && f.level===0){walk(8,-1.13);walk(b.x(0),-1.13);walk(b.x(0),-7.06);}
      else if(level===2){walk(b.center,-7.06);walk(b.center,-1.1);walk(b.x(1),-1.1);walk(b.x(1),-7.06);}
      else if(level===1) walk(b.x(1),-.93);
      else {walk(b.center,-.93);walk(b.center,-7.06);walk(b.x(0),-7.06);walk(b.x(0),-.92);}
      if(f.level!==level) throw Error('Missed landing '+level+' at '+[p.x,p.y,p.z]);
      g.room.sendPose(true);
    },level)));
    for(const page of [host,guest])await wait(page,y=>Math.abs(window.__es.room.friends[0].y-y)<.15,[0,3.8,7.4][level]);
    console.log('PASS both players on level',level+1);
    if(level===1&&!ate){
      ate=true;
      const walk=async(page,route)=>page.evaluate(route=>{
        const g=window.__es,p=g.player,b=[...g.shopFloors.buildings.values()][0];
        for(const [offset,z] of route){
          for(let i=0;i<300;i++){
            const dx=b.center+offset-p.x,dz=p.z-z;
            g.input.x=Math.max(-1,Math.min(1,dx*3));
            g.input.y=Math.max(-1,Math.min(1,dz*3));
            g.movePlayer(1/60);
            if(Math.hypot(dx,dz)<.04)break;
          }
          g.input.x=g.input.y=0;
          for(let i=0;i<25;i++)g.movePlayer(1/60);
          if(Math.hypot(b.center+offset-p.x,p.z-z)>.19)throw Error('Blocked on terrace '+[p.x,p.z,offset,z]);
        }
        g.room.sendPose(true);
      },route);
      await Promise.all([host,guest].map(p=>walk(p,[[0,-7.06]])));
      await walk(host,[[-1.31,-5.38]]);
      await action(host,'Eat on terrace');
      await walk(guest,[[0,-2.3],[-1.31,-2.3]]);
      await action(guest,'Eat on terrace');
      for(const p of [host,guest])await wait(p,()=>window.__es.player.sitting && window.__es.room.friends[0].sitting);
      assert.ok(Math.abs(await host.evaluate(()=>Math.abs(window.__es.player.z-window.__es.room.friends[0].z))-1.68)<.1);
      await Promise.all([host,guest].map(async p=>{await action(p,'Stand up');await walk(p,[[0,await p.evaluate(()=>window.__es.player.z)],[0,-7.06]]);}));
      console.log('PASS walk to terrace, dine opposite each other and walk back');
    }
  }
  assert.deepEqual(errors, []);
} finally {await browser.close()}