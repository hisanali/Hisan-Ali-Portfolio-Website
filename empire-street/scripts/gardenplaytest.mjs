// Verify the garden hangouts and room-authoritative minigames on two separate mobile clients.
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
  const consent = p.getByRole('button', { name: 'Essential only', exact: true });
  if (await consent.isVisible()) await consent.click();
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
const shot = async (page, name) => {
  if (process.env.ES_SHOT_DIR)
    await page.screenshot({ animations: 'disabled', path: process.env.ES_SHOT_DIR + '/' + name + '.png' });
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

  await host.evaluate(() => {
    window.__es.save.clock = 0.47;
    window.__es.save.stats.playTime = 200;
  });
  for (const [name, x, z] of [
    ['Sit at noodle table', 20, 22.5],
    ['Sit at tea table', 53.5, 25],
    ['Use swing', -8.5, 22.4],
    ['Sit at the picnic', 22.45, 38.45],
    ['Listen to the music', 56.35, 38.8],
    ['Sit by the fountain', 81, 25.6],
  ]) {
    await place(host, x - 0.82, z + 0.48);
    await place(guest, x + 0.82, z + 0.48);
    await action(host, name);
    await action(guest, name);
    await wait(host, () => window.__es.player.sitting && window.__es.room.friends[0].sitting);
    await wait(guest, () => window.__es.player.sitting && window.__es.room.friends[0].sitting);
    const d = await host.evaluate(() => {
      const g = window.__es;
      return Math.hypot(g.player.x - g.room.friends[0].x, g.player.z - g.room.friends[0].z);
    });
    assert(d > 0.4, 'separate seats');
    if (name.includes('fountain')) await host.evaluate(() => (window.__es.save.clock = 0.94));
    await host.waitForTimeout(550);
    await shot(host, name);
    await action(host, 'Stand up');
    await action(guest, 'Stand up');
    console.log('PASS', name);
  }
  for (const [name, x] of [
    ['Play ring toss', 34],
    ['Play checkers', 42],
  ]) {
    await place(host, x - 0.5, 33.4);
    await place(guest, x + 0.5, 33.4);
    for (const p of [host, guest]) {
      await action(p, name);
      await action(p, 'Join game');
    }
    if (x === 34) {
      for (let i = 0; i < 6; i++) await action(i % 2 ? guest : host, 'Throw ring');
      await host.getByRole('button', { name: 'Play again' }).waitFor();
      await guest.getByRole('button', { name: 'Play again' }).waitFor();
      assert.equal(
        await host
          .locator('.garden-match strong')
          .textContent()
          .then((v) => v.replace(/You|Maya/g, 'P')),
        await guest
          .locator('.garden-match strong')
          .textContent()
          .then((v) => v.replace(/Alex|You/g, 'P')),
      );
      await action(host, 'Play again');
      await host.getByRole('button', { name: 'Throw ring' }).waitFor();
    } else {
      await host.locator('.garden-board button').nth(6).click();
      await host.locator('.garden-board .target').first().click();
      await guest.getByText('Your turn', { exact: true }).waitFor();
      await guest.locator('.garden-board button').nth(25).click();
      await guest.locator('.garden-board .target').first().click();
      await host.getByText('Your turn', { exact: true }).waitFor();
      await shot(host, 'checkers');
    }
    await action(host, 'Close');
    await guest.getByRole('button', { name: 'Join game' }).waitFor();
    await action(guest, 'Close');
    console.log('PASS', name, 'shared turns and close');
  }
  await place(host,0,24.5);
  await host.keyboard.down('ArrowDown');
  await wait(host,()=>window.__es.player.z>32.4);
  await host.keyboard.up('ArrowDown');
  console.log('PASS walk from the shop garden across the cycle lane onto the rear promenade.');

  // Sample the same actors and objects through the normal garden renderer on both screens.
  // A bouquet travels from counter to bench. The ball rolls, the guitar strums, and the can pours.
  for (const p of [host,guest]) {
    const scenes = await p.evaluate(() => {
      const g = window.__es, garden = g.street.lawn, scene = g.stage.scene;
      const sample = (x, t, name) => {
        g.stage.snapTo(x,38);
        g.stage.follow(x,38,1);
        g.stage.camera.updateMatrixWorld();
        g.chars.begin(g.stage.camera);
        garden.draw(g.chars,x,37,t);
        const obj = scene.getObjectByName(name);
        return { pos:obj.position.toArray(), turn:obj.rotation.z, visible:obj.visible };
      };
      return {
        stall: sample(8.8,11,'Wrapped garden bouquet'),
        gift: sample(8.8,25,'Wrapped garden bouquet'),
        first: sample(23,.2,'Picnic ball'),
        last: sample(23,2.6,'Picnic ball'),
        guitar: sample(56,0,'Busker acoustic guitar'),
        strum: sample(56,.3,'Busker acoustic guitar'),
        pour: sample(75,3,'Water falling onto the herbs'),
        carry: sample(75,8,'Water falling onto the herbs'),
        birds: sample(-10,0,'Sparrows at the feeding table'),
        distant: sample(270,5,'Picnic ball'),
      };
    });
    assert(scenes.stall.pos[0] - scenes.gift.pos[0] > 2.8 && scenes.gift.pos[2] > scenes.stall.pos[2]+1);
    assert(scenes.last.pos[0] - scenes.first.pos[0] > 2);
    assert(scenes.guitar.visible && Math.abs(scenes.guitar.turn - scenes.strum.turn) > .025);
    assert(scenes.pour.visible && !scenes.carry.visible && scenes.birds.visible && !scenes.distant.visible);
  }
  console.log('PASS flower handoff, rolling ball, musician, watering and orchard birds on both clients.');
  // Walk from the main road, through the beach lane, onto the sand and into the new cove.
  await place(host,267,1.7);
  await place(guest,268.5,-65.4);
  await host.keyboard.down('ArrowUp');
  await wait(host,()=>window.__es.player.z < -64.4);
  await guest.keyboard.down('ArrowUp');
  for (const p of [host,guest]) {
    await wait(p,()=>window.__es.player.z < -69.0 && window.__es.room.friends[0].waterPose==='swim');
  }
  await shot(host,'swim-cove');
  await guest.keyboard.up('ArrowUp');
  await wait(host,()=>window.__es.player.z<=-84.73);
  await host.keyboard.up('ArrowUp');
  await host.keyboard.down('ArrowLeft');
  await wait(host,()=>window.__es.player.x<250.27);
  assert(await host.evaluate(()=>window.__es.player.waterPose==='swim' && window.__es.player.z>=-85.0));
  await host.keyboard.up('ArrowLeft');
  await host.keyboard.down('ArrowRight');
  await wait(host,()=>window.__es.player.x>291.53);
  await host.keyboard.up('ArrowRight');
  for (const p of [host,guest]) await p.keyboard.down('ArrowDown');
  for (const p of [host,guest]) {
    await wait(p,()=>!window.__es.player.waterPose && window.__es.player.z > -65.9);
    await p.keyboard.up('ArrowDown');
  }
  await place(host,247.5,-65.1);
  await host.keyboard.down('ArrowUp');
  await host.waitForTimeout(600);
  await host.keyboard.up('ArrowUp');
  assert(await host.evaluate(()=>!window.__es.player.waterPose && window.__es.player.z>=-66.0));
  console.log('PASS road to water, all three swim ropes, shared strokes and walk back onto the sand.');

  const beachSamples=[];
  for (const p of [host,guest]) {
    const activity=await p.evaluate(()=>{
      const g=window.__es, beach=g.street.beachLife, scene=g.stage.scene;
      const sample=(time)=>{
        g.chars.begin();
        g.chars.recording=[];
        try {
          const water=beach.draw(g.chars,270,-64.0,time).map(b=>[b.x,b.z]);
          const actors=g.chars.recording;
          const position=name=>scene.getObjectByName(name).position.toArray();
          return {
            water, stroke:actors.filter(a=>a[5].water==='swim').length,
            family:actors.filter(a=>a[5].groundSit && a[0]>256 && a[0]<260 || a[5].groundSit && a[0]>283).length,
            pail:position('Sandcastle pail'), ball:position('Beach ball in play'),
            tower:scene.getObjectByName('Sandcastle being built').scale.y,
            pouring:scene.getObjectByName('Sand falling from the pail').visible,
            float:position('Child swimming float'),
          };
        } finally { g.chars.recording=null; }
      };
      const base=sample(.10), toss=sample(1.75), pouring=sample(3.10), full=sample(4.75), atWater=sample(13);
      return { base,toss,pouring,full,atWater };
    });
    const {base,toss,pouring,full,atWater}=activity;
    assert.equal(base.stroke,5);
    assert.equal(base.family,7);
    for(const point of base.water) assert(point[0]>250 && point[0]<291.8 && point[1]>-85.0 && point[1]<-66.25);
    assert(Math.abs(base.water[0][0]-full.water[0][0])>2 && Math.abs(base.float[0]-full.float[0])>.4);
    assert(toss.ball[1]>base.ball[1]+.9 && Math.abs(full.ball[0]-base.ball[0])>1);
    assert(pouring.pouring && !atWater.pouring && full.tower>base.tower+.8 && atWater.pail[2]<base.pail[2]-1.6);
    beachSamples.push(base.water);
  }
  assert.deepEqual(beachSamples[0],beachSamples[1]);
  console.log('PASS both clients see the same swimming circuits, float, two family circles, ball and sandcastle activity.');
  // Choose the third bench on foot. Joining from the roster should land by that same bench.
  await place(host,276.02,-62.3);
  await action(host,'Sit by the sea');
  await wait(guest,()=>window.__es.room.friends[0].restSpot?.id==='beach-2-right');
  await guest.locator('.online-chip').click();
  await action(guest,'Meet Alex at the beach');
  await action(guest,'Sit beside Alex');
  for (const p of [host,guest]) {
    await wait(p,()=>window.__es.player.sitting && window.__es.room.friends[0].sitting);
    const pair=await p.evaluate(()=>{
      const g=window.__es,friend=g.room.friends[0];
      return [g.player.restSpot.group,friend.restSpot.group,Math.abs(g.player.x-friend.x)];
    });
    assert(pair[0]==='bench-2' && pair[1]===pair[0] && Math.abs(pair[2]-.8)<.02);
  }
  await shot(host,'friends-on-beach-bench');
  await action(host,'Stand up');
  await action(guest,'Stand up');
  await place(host,273.46,-62.4);
  await place(guest,273.46,-62.4);
  await Promise.all([host,guest].map(p=>action(p,'Sit by the sea')));
  await wait(host,()=>{
    const g=window.__es,s=g.player.restSpot,f=g.room.friends[0].restSpot;
    return s?.group==='bench-1' && f?.group===s.group && s.id!==f.id;
  });
  await host.keyboard.down('ArrowDown');
  await wait(host,()=>!window.__es.player.sitting && window.__es.player.z>-62.5);
  await host.keyboard.up('ArrowDown');
  await action(guest,'Stand up');
  console.log('PASS friends meet on the same beach bench, share simultaneous taps, and stand or walk away.');
  assert(!(await host.locator('.room-status').textContent()).includes('failed'));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
