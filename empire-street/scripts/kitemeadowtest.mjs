import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { atKiteCart, KITE_CART, nextKite, onKiteLawn } from '../src/config/kites.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://127.0.0.1:5278/';
assert(atKiteCart({ ...KITE_CART, y: 0 }));
assert(!onKiteLawn({ x: 197, y: 0, z: 10 }));
assert.equal(nextKite([{ style: 'coral', launched: 1 }], KITE_CART.x), 'teal');
const browser = await webkit.launch(),
  errors = [];
const button = (p, name) => p.getByRole('button', { name, exact: true });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 25000 });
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
  await wait(p, () => window.__es?.running && window.__es.kites.available);
  return p;
}
async function visit(p) {
  await button(p, 'World map').click();
  await button(p, 'Visit Windward Kite Meadow').click();
  await wait(
    p,
    (x) => window.__es.kites.model?.group.visible && Math.abs(window.__es.player.x - x) < 2,
    KITE_CART.x,
  );
}
async function seeBoth(p) {
  await wait(p, () => {
    const g = window.__es,
      m = g.kites.model,
      actors = [g.player, ...g.room.friends];
    return ['coral', 'teal'].every((s) => {
      const owner = actors.find((p) => p.kite?.style === s);
      return (
        owner?.kiteHand &&
        m.flights[s].group.visible &&
        !m.standing[s].visible &&
        m.flights[s].reel.position.distanceTo(owner.kiteHand) < 0.03
      );
    });
  });
}
const phone = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
try {
  const soloCtx = await phone(),
    solo = await enter(soloCtx);
  await visit(solo);
  await button(solo, 'Fly coral diamond').click();
  await wait(solo, () => window.__es.kites.model.flights.coral.group.visible);
  await button(solo, 'Reel in kite').click();
  await wait(
    solo,
    () =>
      !!window.__es.player.kiteLanding &&
      window.__es.kites.model.flights.coral.group.visible &&
      !window.__es.kites.model.standing.coral.visible,
  );
  await wait(solo, () => !window.__es.player.kite && window.__es.kites.model.standing.coral.visible);
  await solo.keyboard.down('ArrowRight');
  try {
    await button(solo, 'Fly teal swallow').waitFor();
  } finally {
    await solo.keyboard.up('ArrowRight');
  }
  await button(solo, 'Fly teal swallow').click();
  await wait(solo, () => window.__es.kites.model.flights.teal.group.visible);
  await soloCtx.close();
  const hc = await phone(),
    fc = await phone(),
    sc = await phone();
  const h = await enter(hc, 'Alex'),
    code = await h.evaluate(() => window.__es.room.code);
  const f = await enter(fc, 'Maya', code);
  await Promise.all([visit(h), visit(f)]);
  const borrow = (p) => p.getByRole('button', { name: /^Fly (coral diamond|teal swallow)$/ });
  await Promise.all([h, f].map((p) => borrow(p).click()));
  await Promise.all([seeBoth(h), seeBoth(f)]);
  const base = await h.evaluate(() => window.__es.save.cash);
  await h.waitForTimeout(2400);
  const start = await h.evaluate(() => {
    const g = window.__es;
    return {
      x: g.player.x,
      z: g.player.z,
      h: g.kites.model.flights[g.player.kite.style].body.position.y - g.player.kiteHand.y,
    };
  });
  await h.keyboard.down('ArrowDown');
  try {
    await wait(
      h,
      ({ x, z, h }) => {
        const g = window.__es;
        return (
          Math.hypot(g.player.x - x, g.player.z - z) > 2.5 &&
          g.kites.model.flights[g.player.kite.style].body.position.y - g.player.kiteHand.y > h + 0.5
        );
      },
      start,
    );
  } finally {
    await h.keyboard.up('ArrowDown');
  }
  await seeBoth(f);
  const s = await enter(sc, 'Jo', code);
  await visit(s);
  await seeBoth(s);
  assert(await button(s, 'Both kites are out').isDisabled());
  if (process.env.ES_SHOT_DIR) await f.screenshot({ path: process.env.ES_SHOT_DIR + '/two-kites-phone.png' });
  const returned = await f.evaluate(() => window.__es.player.kite.style);
  await f.close();
  await borrow(s).click();
  await wait(s, (style) => window.__es.player.kite?.style === style, returned);
  await button(h, 'World map').click();
  await button(h, 'Visit Ember Glassworks').click();
  await wait(h, () => !window.__es.player.kite);
  await wait(s, () => window.__es.room.friends.every((p) => !p.kite));
  await button(s, 'Reel in kite').click();
  await wait(s, () => !window.__es.player.kite);
  await s.close();
  await wait(h, () => !window.__es.room.friends.length);
  await h.close();
  const reopened = await enter(hc, 'Alex', code);
  assert.equal(await reopened.evaluate(() => window.__es.save.cash), base);
  await visit(reopened);
  assert(await borrow(reopened).isEnabled());
  assert.deepEqual(errors, []);
  console.log(
    'PASS two iPhones borrow different kites, see both hand-held lines, and lift a kite by walking. A later arrival sees the full rack, reuses a departed player’s reel, and the same room reopens with its balance.',
  );
} finally {
  await browser.close();
}
