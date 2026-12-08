// Exercise two independent devices against the real room Worker and the real 3D game.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const errors = [];
const context = async (opts) => {
  const ctx = await browser.newContext(opts);
  ctx.on('page', (page) => page.on('pageerror', (err) => errors.push(err.message)));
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
const moveTo = async (p, where) => {
  await p.evaluate((where) => {
    const g = window.__es;
    const at = where === 'grill' ? g.sites[0].pads[0] : g.sites[0].goalTarget(where);
    g.player.x = at.x;
    g.player.z = at.z;
  }, where);
};
try {
  const a = await context({ viewport: { width: 750, height: 680 } }),
    b = await context({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const alice = await open(a);
  await outfit(alice, 'Ali', 'male', 'courier');
  await enter(alice);
  const code = await alice.evaluate(() => window.__es.room.code);
  console.log('Testing room', code);
  const bob = await open(b);
  await outfit(bob, 'Mia', 'female', 'midnight');
  if (process.env.ES_SHOTS) await bob.screenshot({ path: process.env.ES_SHOTS + '/wardrobe.png' });
  await enter(bob, code);
  await wait(alice, () => window.__es.room.friends.length === 1);
  await wait(bob, () => window.__es.room.friends.length === 1);
  assert.deepEqual((await bob.locator('.player-name').allTextContents()).sort(), ['Ali · 1', 'Mia · 2']);
  const looks = await bob.evaluate(() => [window.__es.player.look, window.__es.room.friends[0].look]);
  assert.notEqual(looks[0].shirt, looks[1].shirt);
  assert.notEqual(looks[0].hairStyle, looks[1].hairStyle);
  const x = await bob.evaluate(() => window.__es.player.x);
  await bob.keyboard.down('d');
  await wait(bob, (initial) => window.__es.player.x > initial + 1, x);
  await bob.keyboard.up('d');
  await wait(alice, (initial) => window.__es.room.friends[0].x > initial + 1, x);
  console.log('PASS two identities, outfits, labels and live movement');
  await moveTo(bob, 'grill');
  for (const p of [alice, bob]) await wait(p, () => window.__es.sites[0].save.unlocked.grill1);
  console.log('PASS guest built the grill on both devices');
  await alice.evaluate(() => {
    window.__es.timeScale = 3;
  });
  await moveTo(bob, '@carry');
  await wait(bob, () => window.__es.player.stack.count >= 4);
  await moveTo(bob, '@stock');
  await wait(
    alice,
    () => window.__es.sites[0].services[0].stock.get('burger').count > 0 || window.__es.save.flags['@stock'],
  );
  await wait(alice, () => window.__es.sites[0].services[0].cash.amount > 0);
  await wait(bob, () => window.__es.sites[0].services[0].cash.amount > 0);
  console.log('PASS guest carried burgers, stocked and served a shared customer');
  const gotoCash = (g) => {
    const c = g.sites[0].services[0].cash;
    g.player.x = c.x;
    g.player.z = c.z;
  };
  // A guest pickup must reach their HUD and till together on the live pickup message.
  // Waiting only for a checkpoint also passed when the guest's balance lagged behind.
  await bob.evaluate(() => {
    const g = window.__es;
    g.room.entry.socket.addEventListener('message', ({data}) => {
      const m = JSON.parse(data);
      if (m.type !== 'cash') return;
      const service = g.sites[0].services[0];
      const pickup = m.pickups.filter(p => p.player === g.room.entry.welcome.number &&
        p.site === g.sites[0].def.id && p.station === service.def.id).pop();
      if (pickup) window.liveCashApplied = g.save.cash === m.balance && service.cash.amount === pickup.remaining;
    });
  });
  await bob.evaluate('(' + gotoCash + ')(window.__es)');
  await wait(bob, () => window.liveCashApplied === true);
  console.log('PASS guest cash pickup updates the shared balance and till before the next checkpoint');
  await wait(alice, () => window.__es.save.flags['@cash']);
  await wait(bob, () => window.__es.save.lifetime > 0);
  const life = await bob.evaluate(() => window.__es.save.lifetime);
  if (process.env.ES_SHOTS) await bob.screenshot({ path: process.env.ES_SHOTS + '/street.png' });
  assert.equal(await alice.evaluate(() => localStorage.getItem('empire-street-save')), null);
  await alice.close();
  await wait(bob, () => window.__es?.room?.host && window.__es.room.connected);
  assert.ok(await bob.evaluate(() => window.__es.save.sites.burger.unlocked.grill1));
  console.log('PASS guest takes over when original host closes');
  await bob.evaluate(() => {
    window.__es.timeScale = 3;
  });
  await moveTo(bob, '@carry');
  await wait(bob, () => window.__es.player.stack.count >= 2);
  const carried = await bob.evaluate(() => {
    const g = window.__es;
    g.player.x = 11;
    g.player.z = 2;
    g.persist(true, true);
    return g.player.stack.count;
  });
  const returningDevice = await b.storageState();
  await b.close();
  const reopened = await open(a);
  await enter(reopened, code);
  assert.ok(
    await reopened.evaluate(
      (n) => window.__es.save.lifetime >= n && window.__es.sites[0].save.unlocked.grill1,
      life,
    ),
  );
  assert.equal(await reopened.locator('.player-name').textContent(), 'Ali · 1');
  const c = await context({ viewport: { width: 390, height: 844 } }),
    fresh = await open(c);
  await outfit(fresh, 'Noor', 'female', 'varsity');
  await enter(fresh, code);
  assert.ok(await fresh.evaluate(() => window.__es.sites[0].save.unlocked.grill1));
  assert.equal(await fresh.evaluate(() => window.__es.player.look.shirt), 0xc54a37);
  const bAgain = await context({ storageState: returningDevice });
  const again = await open(bAgain);
  await enter(again, code);
  assert.ok(
    await again.evaluate((carry) => {
      const g = window.__es;
      return (
        g.room.entry.welcome.number === 2 &&
        g.player.stack.count === carry &&
        Math.abs(g.player.x - 11) < 0.2 &&
        Math.abs(g.player.z - 2) < 0.2
      );
    }, carried),
  );
  console.log('PASS returning device restored its inventory and position');
  const isolated = await open(await context({}));
  await outfit(isolated, 'Ali', 'male', 'bistro');
  await isolated.locator('[data-mode=join]').click();
  await isolated.locator('[name=code]').fill('AAAAAA');
  await isolated.locator('.room-go').click();
  await isolated.getByText('Room not found.', { exact: false }).waitFor();
  await isolated.locator('[data-mode=create]').click();
  await enter(isolated);
  assert.ok(
    await isolated.evaluate(
      (code) =>
        window.__es.room.code !== code &&
        !window.__es.sites[0].isUnlocked('grill1') &&
        window.__es.save.lifetime === 0,
      code,
    ),
  );
  console.log('PASS invalid invitation and separate room progress');
  console.log('PASS room restoration after every tab closed, returning identity and fresh-device entry');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
