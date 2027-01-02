// Two players can work on one piece, including after everybody leaves the workshop.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  buyerTimes,
  creditGlass,
  freshGlass,
  glassForClient,
  makeGlass,
  validGlass,
} from '../src/config/glassworks.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const state = freshGlass();
for (let batch = 0; batch < 8; batch++) {
  const now = 1700000000000 + batch * 20000;
  assert(makeGlass(state, 'sea', now));
  assert.equal(makeGlass(state, 'shape', now + 100), false);
  assert(makeGlass(state, 'shape', now + 1500));
  assert(makeGlass(state, 'cool', now + 4500));
  assert(makeGlass(state, 'display', now + 6900));
  assert.equal(makeGlass(state, 'display', now + 7000), false);
  assert(validGlass(state));
}
assert.equal(state.shelf.length, 6);
assert.equal(state.made, 8);
const sales = process.argv.includes('--sales');
if (sales) {
  const now = 1700001000000,
    market = structuredClone(state);
  assert.equal(makeGlass(freshGlass(), 'invite', now), false);
  assert(makeGlass(market, 'invite', now));
  assert.equal(makeGlass(market, 'invite', now + 50), false);
  assert.equal(makeGlass(market, 'wrap', now + buyerTimes.counter - 1), false);
  const chosen = market.market.order.color;
  for (let j = 0; j < 7; j++) {
    const t = now + 10000 + j * 15000;
    for (const [a, dt] of [
      ['blue', 0],
      ['shape', 1500],
      ['cool', 4500],
      ['display', 6900],
    ])
      assert(makeGlass(market, a, t + dt));
    assert.equal(market.shelf[market.market.order.slot], chosen);
    assert(validGlass(market));
  }
  const later = now + 9 * 86400000;
  assert.equal(market.market.earned, 0);
  assert(makeGlass(market, 'wrap', later));
  assert.equal(makeGlass(market, 'wrap', later + 1), false);
  assert.deepEqual([market.market.earned, market.market.sold, market.shelf.length], [32, 1, 5]);
  const older = glassForClient(market, false);
  assert.equal(older.shelf.length, Math.min(older.made, 6));
  assert.equal(older.market, undefined);
  const cash = { cash: 50, lifetime: 0, stats: { collected: 0 } };
  assert.equal(creditGlass(cash, 32), 32);
  assert.equal(creditGlass(cash, 32), 0);
  assert.equal(cash.cash, 82);
  console.log(
    'PASS a reserved vase survives a full rack, nine days away, duplicate payment and the build 95 shelf format',
  );
}
const browser = await webkit.launch(),
  errors = [];
const makeContext = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const button = (p, name) => p.getByRole('button', { name, exact: true });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 30000 });
const url = process.env.ES_URL || 'http://127.0.0.1:5278/';
async function enter(ctx, name, code) {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  const consent = button(p, 'Essential only');
  if (await consent.isVisible()) await consent.click();
  if (!name) await p.locator('.boot-play').click();
  else {
    await p.locator('.boot-online').click();
    if (code) {
      await p.locator('[data-mode=join]').click();
      await p.locator('[name=code]').fill(code);
    }
    await p.locator('[name=name]').fill(name);
    const look = (name === 'Maya' ? 4 : 2) + (name === 'Maya' ? 1 : 0);
    await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator('label').filter({ has: p.locator(`[name=look][value="${look}"]`) }).click();
    await p.locator('.room-go').click();
  }
  await wait(p, () => window.__es?.running && window.__es.glassworks?.available);
  return p;
}
async function visit(p) {
  await button(p, 'World map').click();
  await button(p, 'Visit Ember Glassworks').click();
  await wait(p, () => window.__es.glassworks.model?.group.visible && Math.abs(window.__es.player.x - 183) < 3);
}
async function counter(p) {
  await visit(p);
  await p.keyboard.down('ArrowRight');
  try {
    await wait(p, () => window.__es.player.x >= 186.75);
  } finally {
    await p.keyboard.up('ArrowRight');
  }
  await wait(p, () => window.__es.glassworks.selling());
}
async function cooperativeSale(hctx, fctx, f, code) {
  let h = await enter(hctx, 'Alex', code);
  const before = await f.evaluate(() => window.__es.save.cash);
  await counter(f);
  await button(f, 'Invite a glass buyer').click();
  await visit(h);
  await button(h, 'Make a glass vase').click();
  await button(h, 'Honey amber').click();
  await button(h, 'Blow the vase').click();
  await button(h, 'Move to the annealer').click();
  await button(h, 'Display the vase').click();
  await button(f, 'Wrap & sell · $40').waitFor();
  await wait(f, () =>
    window.__es.glassworks.model.group.children.some(
      (m) => m.name === 'Vase chosen by customer' && m.visible && Math.abs(m.position.z - 1.8) < 0.12,
    ),
  );
  if (process.env.ES_SHOT_DIR) await f.screenshot({ path: process.env.ES_SHOT_DIR + '/buyer-at-counter.png' });
  await h.close();
  await wait(f, () => !window.__es.room.friends.length);
  await f.close();
  h = await enter(hctx, 'Alex', code);
  f = await enter(fctx, 'Maya', code);
  for (const p of [h, f]) {
    await counter(p);
    await button(p, 'Wrap & sell · $40').waitFor();
    assert.deepEqual(await p.evaluate(() => [window.__es.glassworks.state.market.earned, window.__es.save.cash]), [
      0,
      before,
    ]);
  }
  await Promise.all([h, f].map((p) => button(p, 'Wrap & sell · $40').evaluate((b) => b.click())));
  for (const p of [h, f]) {
    await wait(p, (cash) => window.__es.save.glassPaid === 40 && window.__es.save.cash === cash + 40, before);
    assert.deepEqual(
      await p.evaluate(() => [window.__es.glassworks.state.market.sold, window.__es.glassworks.state.shelf]),
      [1, ['honey']],
    );
  }
  await wait(f, () => {
    const m = window.__es.glassworks.model.group.getObjectByName('Wrapped glass vase');
    return m.visible && m.position.x > 6.55 && m.position.z > 2.65;
  });
  if (process.env.ES_SHOT_DIR) await f.screenshot({ path: process.env.ES_SHOT_DIR + '/buyer-with-parcel.png' });
  await f.close();
  await wait(h, () => !window.__es.room.friends.length);
  await h.close();
  f = await enter(fctx, 'Maya', code);
  assert.deepEqual(
    await f.evaluate(() => [
      window.__es.save.cash,
      window.__es.save.glassPaid,
      window.__es.glassworks.state.market.sold,
      window.__es.glassworks.state.shelf,
    ]),
    [before + 40, 40, 1, ['honey']],
  );
  console.log(
    'PASS two iPhones walk to the counter, craft during a visit, reopen an unpaid order, wrap once, follow the parcel out and reopen the correct street balance',
  );
  if (process.env.ES_GLASS_OLD_BUNDLE) {
    const legacy = await browser.newContext({
      ...devices['iPhone 13'],
      deviceScaleFactor: 1,
      serviceWorkers: 'block',
    });
    try {
      await legacy.route(/\/assets\/index-[\w-]+\.js(?:\?.*)?$/, (route) =>
        route.fulfill({ path: process.env.ES_GLASS_OLD_BUNDLE, contentType: 'application/javascript' }),
      );
      const old = await enter(legacy, 'Jo', code);
      assert.equal(await old.evaluate(() => window.__es.room.glassSalesAvailable), undefined);
      assert.deepEqual(
        await old.evaluate(() => [window.__es.glassworks.state.made, window.__es.glassworks.state.shelf]),
        [1, ['honey']],
      );
      await visit(old);
      await button(old, 'Make a glass vase').click();
      await button(old, 'Sea glass').click();
      await button(old, 'Blow the vase').click();
      await button(old, 'Move to the annealer').click();
      await button(old, 'Display the vase').click();
      await wait(f, () => window.__es.glassworks.state.made === 3);
      assert.deepEqual(await f.evaluate(() => [window.__es.save.cash, window.__es.glassworks.state.shelf]), [
        before + 40,
        ['honey', 'sea'],
      ]);
      console.log(
        'PASS the published build 95 can rejoin a sold shelf and craft with the updated host without changing its balance',
      );
    } finally {
      await legacy.close();
    }
  }
}
try {
  const soloCtx = await makeContext();
  let solo = await enter(soloCtx);
  await visit(solo);
  await button(solo, 'Make a glass vase').click();
  await button(solo, 'Honey amber').click();
  await button(solo, 'Blow the vase').click();
  await solo.close();
  solo = await enter(soloCtx);
  await visit(solo);
  await button(solo, 'Move to the annealer').click();
  await button(solo, 'Display the vase').click();
  assert.deepEqual(await solo.evaluate(() => window.__es.glassworks.state.shelf), ['honey']);
  await soloCtx.close();
  const hostCtx = await makeContext(),
    friendCtx = await makeContext();
  const h = await enter(hostCtx, 'Alex');
  const code = await h.evaluate(() => window.__es.room.code);
  let f = await enter(friendCtx, 'Maya', code);
  for (const p of [h, f]) await visit(p);
  await button(h, 'Make a glass vase').click();
  await button(h, 'Cobalt blue').click();
  await button(f, 'Blow the vase').click();
  await button(h, 'Move to the annealer').click();
  for (const p of [h, f]) await button(p, 'Display the vase').waitFor();
  await Promise.all([h, f].map((p) => button(p, 'Display the vase').click()));
  for (const p of [h, f])
    await wait(
      p,
      () => window.__es.glassworks.state.made === 1 && window.__es.glassworks.state.shelf.join() === 'blue',
    );
  if (process.env.ES_SHOT_DIR) await h.screenshot({ path: process.env.ES_SHOT_DIR + '/glassworks-room.png' });
  await f.close();
  await wait(h, () => window.__es.room.friends.length === 0);
  await h.close();
  f = await enter(friendCtx, 'Maya', code);
  assert.deepEqual(await f.evaluate(() => window.__es.glassworks.state.shelf), ['blue']);
  if (sales) await cooperativeSale(hostCtx, friendCtx, f, code);
  assert.deepEqual(errors, []);
  await hostCtx.close();
  await friendCtx.close();
  console.log(
    'PASS solo unfinished vase reopens, two friends share the blowpipe and annealer, simultaneous display adds one vase, and the shelf survives returning by room code',
  );
} finally {
  await browser.close();
}
