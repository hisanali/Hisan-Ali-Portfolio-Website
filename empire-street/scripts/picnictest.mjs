// Separate iPhone sessions share the same new room. All picnic actions go through their game buttons.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { picnicBasket, picnicMat, picnicShelf } from '../src/config/picnic.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const browser = await webkit.launch(),
  errors = [];
const url = process.env.ES_URL || 'http://localhost:5183/';
const device = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 20000 });
const button = (p, name) => p.getByRole('button', { name, exact: true });
const visit = async (p, place) => {
  await button(p, 'World map').click();
  await p.locator('[data-business]').click();
  await button(p, 'Visit picnic ' + place).click();
  const dest = place === 'blanket' ? picnicMat : picnicShelf;
  await wait(
    p,
    (dest) => {
      const g = window.__es;
      return (
        !document.getElementById('fade').classList.contains('on') &&
        Math.hypot(g.player.x - dest.x, g.player.z - (dest.z + 1.26)) < 1.1
      );
    },
    dest,
  );
};
async function open(ctx, name, code) {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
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
  await wait(p, () => window.__es?.running && window.__es.picnic.available);
  return p;
}
const shot = async (p, name) => {
  if (process.env.ES_SHOT_DIR) await p.screenshot({ path: process.env.ES_SHOT_DIR + '/' + name + '.png' });
};
try {
  const soloCtx = await device();
  let solo = await open(soloCtx);
  await visit(solo, 'pickup');
  await button(solo, 'Pick up picnic bag').click();
  await wait(solo, () => window.__es.player.picnicBag && window.__es.chars.meshes.get('picnicBag')?.count === 1);
  await shot(solo, 'bakery-pickup');
  await solo.close();
  solo = await open(soloCtx);
  assert(await solo.evaluate(() => window.__es.player.picnicBag), 'solo bag survives closing and reopening');
  await visit(solo, 'blanket');
  await solo.evaluate(({ x, z }) => {
    const g = window.__es;
    for (const id of ['plot', 'ground', 'garden', 'garage', 'car']) g.home.build(id);
    g.rebuildCollision();
    g.homeCars.render();
    if (!g.homeCars.canDrive(x, z, 0, 1)) throw Error('A folded blanket blocks the car');
    g.homeCars.apply(1, { x, z, rot: 0, driving: false });
    g.homeCars.render();
  }, picnicMat);
  await button(solo, 'Move car off blanket').waitFor();
  await solo.evaluate(() => {
    const g = window.__es;
    g.homeCars.apply(1, { x: 266.9, z: -17, rot: 0, driving: false });
    g.homeCars.render();
  });
  await button(solo, 'Lay out picnic').click();
  assert(
    await solo.evaluate(({ x, z }) => !window.__es.homeCars.canDrive(x, z, 0, 1), picnicMat),
    'the set blanket protects its guests from cars',
  );
  await button(solo, 'Sit for a picnic').click();
  await wait(solo, () => {
    const g = window.__es;
    return (
      g.player.restSpot?.kind === 'picnic' &&
      g.chars.meshes.get('picnicPastry')?.count > 0 &&
      g.street.beachLife?.picnic.cloth.scale.z === 1 &&
      g.street.beachLife.picnic.food.visible
    );
  });
  await button(solo, 'Stand up').click();
  await soloCtx.close();
  console.log('PASS solo bakery pickup, stored bag, unrolling blanket and seated eating pose');

  const hctx = await device(),
    gctx = await device();
  const host = await open(hctx, 'Alex'),
    code = await host.evaluate(() => window.__es.room.code);
  let guest = await open(gctx, 'Maya', code);
  // Both clients can collect a bag. At most one of those bags can become the shared meal.
  for (const page of [host, guest]) await visit(page, 'pickup');
  await Promise.all([host, guest].map((p) => button(p, 'Pick up picnic bag').click()));
  for (const p of [host, guest])
    await wait(p, () => window.__es.player.picnicBag && window.__es.room.friends[0]?.picnicBag);
  await guest.close();
  await wait(host, () => window.__es.room.friends.length === 0);
  guest = await open(gctx, 'Maya', code);
  await wait(guest, () => window.__es.player.picnicBag && window.__es.room.friends[0]?.picnicBag);
  // Guest and host arrive and lay out their bags at the same instant.
  for (const page of [guest, host]) await visit(page, 'blanket');
  for (const page of [guest, host]) await button(page, 'Lay out picnic').waitFor();
  await Promise.all([host, guest].map((page) => button(page, 'Lay out picnic').evaluate((b) => b.click())));
  for (const p of [guest, host])
    await wait(p, () => {
      const g = window.__es;
      return g.picnic.served && g.player.picnicBag !== g.room.friends[0]?.picnicBag;
    });
  await Promise.all([guest, host].map((page) => button(page, 'Sit for a picnic').click()));
  for (const p of [guest, host])
    await wait(p, () => {
      const g = window.__es,
        a = g.player.restSpot,
        b = g.room.friends[0]?.restSpot;
      return (
        a?.kind === 'picnic' &&
        b?.kind === 'picnic' &&
        a.id !== b.id &&
        Math.abs(a.x - b.x) > 1 &&
        g.chars.meshes.get('picnicPastry')?.count === 2
      );
    });
  await wait(host, () => window.__es.street.beachLife?.picnic.progress === 1);
  await shot(host, 'picnic-together');
  console.log(
    'PASS guest bag survives re-entry, simultaneous serving uses one bag, both players sit and eat on distinct seats',
  );
  await button(guest, 'Stand up').click();
  await wait(guest, () => !window.__es.player.restSpot);
  await guest.locator('.friend-name').click();
  await wait(guest, () => window.__es.player.restSpot?.kind === 'picnic');
  await button(guest, 'Stand up').click();
  // Try to tidy at the real basket while a friend is still seated.
  const basket = async (p) =>
    p.evaluate(({ x, z }) => {
      const g = window.__es;
      Object.assign(g.player, { x: x + 0.21, z: z + 0.23, vx: 0, vz: 0 });
      g.stage.snapTo(g.player.x, g.player.z);
      g.room.sendPose(true);
    }, picnicBasket);
  await basket(guest);
  assert.equal(await button(guest, 'Pack up picnic').isVisible(), false);
  await guest.evaluate(() => window.__es.room.picnicAction('tidy'));
  await guest.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert(await host.evaluate(() => window.__es.picnic.served));
  await button(host, 'Stand up').click();
  await guest.close();
  await wait(host, () => window.__es.room.friends.length === 0);
  await host.close();
  const back = await open(hctx, 'Alex', code);
  assert(await back.evaluate(() => window.__es.picnic.served), 'the picnic survives a fully empty room');
  await visit(back, 'blanket');
  await basket(back);
  await button(back, 'Pack up picnic').click();
  await wait(back, () => {
    const g = window.__es;
    return !g.picnic.served && g.street.beachLife?.picnic.roll.visible && !g.street.beachLife.picnic.food.visible;
  });
  console.log(
    'PASS occupied blanket stays set, a reopened room restores the meal, and packing away resets the activity',
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
