// Exercise re-entry with the original browser identity and a separate friend in a disposable room.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { setTimeout as delay } from 'node:timers/promises';

const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await webkit.launch();
const errors = [];
async function device(storageState) {
  const ctx = await browser.newContext({ ...devices['iPad (gen 7) landscape'], storageState });
  ctx.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message)));
  return ctx;
}
async function lobby(ctx, code) {
  const p = await ctx.newPage();
  const target = new URL(url);
  if (code) target.searchParams.set('room', code);
  else target.searchParams.set('online', '1');
  await p.goto(target.href);
  await p.locator('.room-go').waitFor();
  const consent = p.getByRole('button', { name: 'Essential only', exact: true });
  if (await consent.isVisible()) await consent.click();
  return p;
}
async function choose(p, name) {
  await p.locator('[name=name]').fill(name);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, 4); await p.locator('label').filter({ has: p.locator('[name=look][value="4"]') }).click();
}
const connected = (p) => p.waitForFunction(() => !!window.__es?.room?.connected);
const roster = (p, n) =>
  p.waitForFunction((n) => document.querySelector('.online-roster')?.children.length === n, n);

try {
  const a = await device(),
    b = await device();
  const original = await lobby(a);
  await choose(original, 'Host');
  await original.locator('.room-go').click();
  await connected(original);
  const code = await original.evaluate(() => window.__es.room.code);
  const guest = await lobby(b, code);
  await choose(guest, 'Friend');
  await guest.locator('.room-go').click();
  await connected(guest);
  await roster(original, 2);
  const identities = await Promise.all([original, guest].map((p) => p.evaluate(() => window.__es.room.myNumber)));
  await original.evaluate(() => {
    const g = window.__es;
    g.save.cash = 87654;
    g.save.plushies[3] = 2;
    g.save.achievements.claw1 = true; // These prizes have already paid their one-time reward.
    g.home.build('plot');
    g.player.stack.push('burger', 'burger', g.player.x, 1, g.player.z);
    g.persist(true);
  });
  await guest.waitForFunction(() => window.__es.save.cash === 87654 && window.__es.home.has('plot'));
  const savedA = await a.storageState(),
    savedB = await b.storageState();
  const returning = await lobby(await device(savedA), code);
  await returning.locator('.room-go').click();
  await returning.getByRole('button', { name: 'Continue here', exact: true }).waitFor();
  assert(await original.evaluate(() => window.__es.room.connected));
  await returning.getByRole('button', { name: 'Continue here', exact: true }).click();
  await connected(returning);
  await original.getByText('You continued playing in another window.', { exact: true }).waitFor();
  assert(
    await returning.evaluate((n) => {
      const g = window.__es;
      return (
        g.room.host &&
        g.room.myNumber === n &&
        g.save.cash === 87654 && g.save.plushies[3] === 2 && g.save.achievements.claw1 &&
        g.home.has('plot') &&
        g.player.stack.count === 1
      );
    }, identities[0]),
  );
  await roster(guest, 2);
  assert(await guest.evaluate(() => window.__es.room.connected && !window.__es.room.host));
  console.log(
    'PASS an active host moves only after confirmation, keeps their balance, inventory and house, and the friend stays connected.',
  );

  // A background reconnect from a displaced page must not reclaim the new owner's session.
  await original.evaluate((code) => sessionStorage.setItem('es-reconnect', code), code);
  await original.reload();
  await original.getByRole('button', { name: 'Continue here', exact: true }).waitFor();
  assert(await returning.evaluate(() => window.__es.room.connected && window.__es.room.host));

  // Stop the guest game loop, including its heartbeat, while leaving the socket open like a suspended iPad.
  await guest.evaluate(() => {
    window.__es.running = false;
  });
  const nextGuest = await lobby(await device(savedB), code);
  await delay(36_000);
  await nextGuest.locator('.room-go').click();
  await connected(nextGuest);
  await guest.getByText('You continued playing in another window.', { exact: true }).waitFor();
  await roster(returning, 2);
  assert(
    await nextGuest.evaluate(
      (n) => window.__es.room.myNumber === n && !window.__es.room.host && window.__es.save.cash === 87654,
      identities[1],
    ),
  );
  assert.deepEqual(await returning.locator('.online-roster li').allTextContents(), ['Host', 'Friend']);
  console.log(
    'PASS one tap reclaims a suspended guest with the same player number and a single roster entry. An old automatic reconnect cannot take over.',
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
