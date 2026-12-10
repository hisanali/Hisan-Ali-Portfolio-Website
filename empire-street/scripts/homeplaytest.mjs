// Exercise swimming, both car seats, parking and walking directions on two independent mobile clients.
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
  await host.evaluate(() => {
    const g = window.__es;
    for (const id of ['plot', 'ground', 'garden', 'pool', 'garage', 'car']) g.home.build(id);
    g.save.clock = 0.45;
    g.persist(true);
  });
  await wait(guest, () => window.__es.home.has('car'));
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
  await place(guest, -11.42, -2.45);
  await place(host, -8.55, -2.45);
  await action(guest, 'Drive my car');
  await seats(guest, 'driver', null);
  await action(host, 'Ride along');
  await seats(host, 'guest', 'driver');
  await seats(guest, 'driver', 'guest');
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 2.6);
  await guest.keyboard.up('ArrowDown');
  await wait(guest, () => Math.abs(window.__es.homeCars.speed) < 0.12);
  await guest.keyboard.down('ArrowRight');
  await wait(guest, () => window.__es.player.x > -3);
  await guest.keyboard.up('ArrowRight');
  await wait(
    host,
    () => Math.abs(window.__es.player.x - window.__es.room.friends[0].x) < 0.12 && window.__es.player.x > -4,
  );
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
  await action(host, 'World map');
  await host.locator('.sheet.on').waitFor();
  await shot(host, 'parked-car-map');
  await action(host, 'Find directions to Maya’s car');
  await host.locator('.car-guide').waitFor({ state: 'visible' });
  assert(await guest.locator('.car-guide').isHidden());
  await action(host, 'World map');
  await action(host, 'Stop directions to Maya’s car');
  await host.locator('.car-guide').waitFor({ state: 'hidden' });

  // On foot, the raised kerb still stops you. Walk onto the road at the painted zebra.
  await place(guest, 10, 2.4);
  await guest.keyboard.down('ArrowDown');
  await wait(guest, () => window.__es.player.z > 2.7);
  const elapsed = await guest.evaluate(() => window.__es.time);
  await wait(guest, t => window.__es.time > t + 0.5, elapsed);
  await guest.keyboard.up('ArrowDown');
  assert(await guest.evaluate(() => window.__es.player.z < 2.9));
  await place(guest, 26, 1.5);
  await action(guest, 'World map');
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
  await action(host, 'World map');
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
  await action(host, 'World map');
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
      return c && !c.driving && c.x === -10 && c.z === -2.42;
    },
    gn,
  );
  assert(await guest.evaluate(() => window.__es.home.has('pool') && window.__es.home.has('car')));
  await place(host, -11.55, -2.35);
  await action(host, 'Drive my car');
  await seats(guest, null, 'driver');
  await place(guest, -8.6, -2.45);
  await action(guest, 'Ride along');
  await seats(host, 'driver', 'guest');
  await action(host, 'Park & get out');
  await seats(guest, null, null);
  assert(await host.evaluate((n) => !window.__es.homeCars.cars.get(n).guest, hn));
  console.log('PASS leave, re-enter the same code with car at home, host drives and parks with guest aboard.');
  // Someone parking at the shared house must leave the driveway available to the other owner.
  await place(guest, -11.5, -2.4);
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
