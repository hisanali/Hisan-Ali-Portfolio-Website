// Two independent mobile clients share a ride, drive, and use the same shop lifts.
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
  await p.goto(url);
  await p.locator('.boot-online').click();
  return p;
};
const outfit = async (p, name, gender, look) => {
  await p.locator('[name=name]').fill(name);
  await p
    .locator('label')
    .filter({ has: p.locator('[name=gender][value=' + gender + ']') })
    .click();
  await p
    .locator('label')
    .filter({ has: p.locator('[name=outfit][value=' + look + ']') })
    .click();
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
  for(const label of ['2 · Lounge','3 · Garden','↓ Ground']){
    await Promise.all([host,guest].map(p=>action(p,label)));
    const height=label.startsWith('2')?5.4:label.startsWith('3')?9.6:0;
    for(const p of [host,guest]) await wait(p,y=>window.__es.player.y===y,height);
    if(height) {
      await host.keyboard.down('ArrowUp');
      await wait(host,()=>window.__es.player.z < -2.8);
      await host.keyboard.up('ArrowUp');
    }
    console.log('PASS',label);
  }
  await host.keyboard.down('ArrowRight');
  await wait(host,()=>window.__es.player.x>8.55);
  await host.keyboard.up('ArrowRight');
  assert.deepEqual(errors, []);
} finally {await browser.close()}