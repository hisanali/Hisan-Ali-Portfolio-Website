// Two players can work on one piece, including after everybody leaves the workshop.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { freshGlass, makeGlass, validGlass } from '../src/config/glassworks.ts';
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
  await p.goto(url);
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
    for (const [field, value] of [
      ['gender', name === 'Maya' ? 'female' : 'male'],
      ['outfit', name === 'Maya' ? 'bistro' : 'varsity'],
    ])
      await p
        .locator('label')
        .filter({ has: p.locator('[name=' + field + '][value=' + value + ']') })
        .click();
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
  assert.deepEqual(errors, []);
  await hostCtx.close();
  await friendCtx.close();
  console.log(
    'PASS solo unfinished vase reopens, two friends share the blowpipe and annealer, simultaneous display adds one vase, and the shelf survives returning by room code',
  );
} finally {
  await browser.close();
}
