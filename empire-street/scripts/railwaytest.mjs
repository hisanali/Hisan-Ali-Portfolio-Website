// Drive the real platform controls from independent iPhone sessions.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  advanceRailway,
  freshRailway,
  railAction,
  distanceAt,
  trackLength,
  tripMs,
  RAIL,
  validRailway,
  guestSeats,
  railPath,
  railSeat,
} from '../src/config/railway.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const start = 1700000000000;
{
  const s = freshRailway();
  assert.equal(railAction(s, 'depart', 1, start), false);
  assert(railAction(s, 'drive', 2, start));
  assert.equal(railAction(s, 'drive', 1, start), false);
  for (const n of [3, 4, 5, 6]) assert(railAction(s, 'ride', n, start));
  assert(railAction(s, 'tickets', 1, start));
  assert(railAction(s, 'tickets', 1, start));
  assert.equal(railAction(s, 'ride', 1, start), false);
  assert.equal(railAction(s, 'tickets', 1, start), false);
  assert.deepEqual(guestSeats(s), [7, 6, 5, 4]);
  assert(validRailway(s));
  assert(railAction(s, 'depart', 1, start));
  assert.equal(railAction(s, 'leave', 3, start + 1), false);
  const end = start + tripMs(s);
  assert(Math.abs(distanceAt(s, end) - RAIL.home - trackLength(false)) < 1e-6);
  assert.equal(advanceRailway(s, end - 1, true), false);
  assert(advanceRailway(s, end + 86400000 * 9, false));
  assert.equal(s.till, 60);
  assert.equal(advanceRailway(s, end + 86400000 * 10, false), false);
  assert(railAction(s, 'hire', 1, end));
  assert.equal(s.till, 0);
  for (let i = 0; i < 3; i++) {
    const now = end + 100000 * (i + 1);
    assert(railAction(s, 'tickets', 1, now));
    assert(railAction(s, 'tickets', 1, now));
    assert(railAction(s, 'depart', 2, now));
    assert(advanceRailway(s, now + tripMs(s), true));
  }
  assert(railAction(s, 'extend', 1, end + 400000));
  assert.equal(s.till, 30);
  assert(railAction(s, 'collect', 1, end + 400001));
  assert.equal(s.withdrawn, 30);
  assert.equal(railAction(s, 'collect', 1, end + 400001), false);
  for (const stop of [0, 1]) {
    assert.equal(s.stop, stop);
    const now = end + 500000 + stop * 60000;
    assert(railAction(s, 'depart', 2, now));
    const dest = railPath(distanceAt(s, now + tripMs(s)), true);
    assert(Math.abs(dest.x - (RAIL.home - RAIL.half + (stop ? 0 : RAIL.second))) < 0.001);
    assert(advanceRailway(s, now + tripMs(s), true));
    assert.equal(s.stop, 1 - stop);
  }
  assert(railAction(s, 'leave', 2, end + 700000));
  assert(advanceRailway(s, s.next, true));
  assert(s.start && s.tickets === 4);
  assert(advanceRailway(s, s.start + tripMs(s), false));
  assert.equal(s.next, 0);
  console.log('PASS seat limits, both stations, automatic driver, one-time fares and nine days away');
}
if (process.env.ES_RAIL_RULES_ONLY) process.exit(0);
const browser = await webkit.launch();
const ctx = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const url = process.env.ES_URL || 'http://127.0.0.1:5278/';
const errors = [];
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 45000 });
const button = (p, name) => p.getByRole('button', { name, exact: true });
async function enter(context, name, code) {
  const p = await context.newPage();
  p.setDefaultTimeout(30000);
  p.on('pageerror', (err) => errors.push(err.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  const cookies = button(p, 'Essential only');
  if (await cookies.isVisible()) await cookies.click();
  if (!name) await p.locator('.boot-play').click();
  else {
    await p.locator('.boot-online').click();
    if (code) {
      await p.locator('[data-mode=join]').click();
      await p.locator('[name=code]').fill(code);
    }
    await p.locator('[name=name]').fill(name);
    const look = (name === 'Maya' ? 2 : 0) + (name === 'Maya' ? 1 : 0);
    await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator('label').filter({ has: p.locator(`[name=look][value="${look}"]`) }).click();
    await p.locator('.room-go').click();
  }
  await wait(p, () => window.__es?.running && window.__es.railway?.available);
  return p;
}
async function go(p) {
  await button(p, 'World map').click();
  await button(p, 'Visit Garden Railway').click();
  await button(p, 'Garden Railway').click();
}
const action = (p, id) => p.locator('[data-rail=' + id + ']').click();
const ready = (p, tickets) => wait(p, (n) => window.__es.railway.state.tickets === n, tickets);
const trips = (p, n) => wait(p, (k) => window.__es.railway.state.trips === k, n);
async function shot(p, name) {
  if (process.env.ES_SHOT_DIR) await p.screenshot({ path: process.env.ES_SHOT_DIR + '/' + name + '.png' });
}
try {
  const single = await ctx();
  let p = await enter(single);
  await go(p);
  await action(p, 'tickets');
  await ready(p, 2);
  await action(p, 'drive');
  await action(p, 'depart');
  await wait(p, () => window.__es.player.trainExit && window.__es.player.z > 28);
  await shot(p, 'solo-lap');
  await trips(p, 1);
  await button(p, 'Train controls').click();
  await action(p, 'leave');
  await action(p, 'collect');
  await wait(p, () => window.__es.save.railwayPaid === 30);
  await p.close();
  p = await enter(single);
  assert.deepEqual(
    await p.evaluate(() => {
      const s = window.__es.railway.state;
      return [s.trips, s.till, s.withdrawn, window.__es.save.railwayPaid, !!window.__es.player.trainExit];
    }),
    [1, 0, 30, 30, false],
  );
  if (process.env.ES_RAIL_EXTENSION) {
    await go(p);
    await action(p, 'drive');
    for (let n = 2; n <= 4; n++) {
      await action(p, 'tickets');
      await ready(p, 2);
      await action(p, 'tickets');
      await ready(p, 4);
      await action(p, 'depart');
      await trips(p, n);
      await button(p, 'Train controls').click();
    }
    await action(p, 'extend');
    await wait(p, () => window.__es.railway.state.extended && window.__es.railway.modelExtended);
    assert.equal(await p.evaluate(() => window.__es.railway.state.till), 30);
    await action(p, 'depart');
    await trips(p, 5);
    assert.equal(await p.evaluate(() => window.__es.railway.state.stop), 1);
    await button(p, 'Train controls').click();
    await action(p, 'leave');
    await button(p, 'Close').click();
    await wait(p, () => !window.__es.player.trainExit && Math.abs(window.__es.player.x - 139) < 4);
    await shot(p, 'sparkle-bay-platform');
    await p.close();
    p = await enter(single);
    await go(p);
    assert(await p.evaluate(() => window.__es.railway.state.extended && window.__es.railway.state.stop === 1));
    console.log(
      'PASS earned the extension from fares, drove to Sparkle Bay, stepped off and returned to the same stop',
    );
  }
  await single.close();
  console.log('PASS iPhone solo drives, banks fares and reopens with the same earnings');
  const hc = await ctx(),
    gc = await ctx();
  const h = await enter(hc, 'Alex'),
    code = await h.evaluate(() => window.__es.room.code);
  let f = await enter(gc, 'Maya', code);
  for (const page of [h, f]) await go(page);
  await action(h, 'drive');
  await wait(f, () => window.__es.railway.state.driver > 0);
  await action(f, 'tickets');
  await ready(h, 2);
  await action(f, 'tickets');
  await ready(h, 4);
  await action(f, 'ride');
  await wait(h, () => window.__es.railway.state.riders.some(Boolean));
  await action(h, 'depart');
  for (const page of [h, f]) await wait(page, () => !document.querySelector('.railway-panel').open);
  for (const page of [h, f])
    await wait(page, () => {
      const g = window.__es,
        p = g.player,
        o = g.room.friends[0];
      return (
        !!g.railway.state.start &&
        !!p.trainExit &&
        !!o?.trainExit &&
        p.sitting &&
        o.sitting &&
        p.y > 0.2 &&
        o.y > 0.2 &&
        Math.abs(p.z - 26.3) > 1 &&
        Math.hypot(p.x - o.x, p.z - o.z) > 1
      );
    });
  await shot(f, 'friends-aboard');
  await trips(h, 1);
  await button(h, 'Train controls').click();
  await action(h, 'hire');
  await wait(f, () => window.__es.railway.state.hired);
  await action(h, 'leave');
  await wait(h, () => !window.__es.player.trainExit);
  await action(h, 'ride');
  await wait(f, () => window.__es.railway.state.riders.filter(Boolean).length === 2);
  await button(h, 'Close').click();
  await trips(h, 2);
  for (const page of [h, f]) assert.equal(await page.evaluate(() => window.__es.railway.state.till), 60);
  await button(f, 'Train controls').click();
  await action(f, 'collect');
  for (const page of [h, f])
    await wait(page, () => window.__es.save.railwayPaid === 60 && window.__es.railway.state.till === 0);
  await button(f, 'Close').click();
  await f.close();
  await wait(h, () => window.__es.room.friends.length === 0);
  await h.close();
  f = await enter(gc, 'Maya', code);
  const returned = await f.evaluate(() => {
    const g = window.__es,
      s = g.railway.state;
    return [s.hired, s.trips, s.till, s.withdrawn, g.save.railwayPaid, !!g.player.trainExit, g.player.z];
  });
  assert.deepEqual(returned.slice(0, 6), [true, 2, 0, 60, 60, false]);
  assert(returned[6] < 26.31);
  await shot(f, 'returning-station');
  await hc.close();
  await gc.close();
  assert.deepEqual(errors, []);
  console.log(
    'PASS two iPhones share the moving train, ticket desk, both passenger seats and hired driver; a returning friend keeps the room’s earnings and business',
  );
} finally {
  await browser.close();
}
