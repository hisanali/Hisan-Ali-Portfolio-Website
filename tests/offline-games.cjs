// Run with Playwright against the built static site, served on localhost.
// This test uses a fresh context and never changes an existing browser profile.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:43127';
const browser = process.env.WEBKIT ? webkit : chromium;

(async () => {
  const b = await browser.launch();
  const ctx = await b.newContext({ isMobile: true, hasTouch: true, reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const go = async (suffix = '') => {
    const response = await page.goto(base + '/games/' + suffix, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-download]');
    assert.equal(await page.locator('[data-download]').count(), 25);
    assert.equal(await page.locator('[data-download=draw]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    return response;
  };
  const mark = (id, status) => page.waitForSelector('[data-download="' + id + '"][data-status="' + status + '"]');
  const save = async id => {
    await page.click('[data-download="' + id + '"]');
    await page.click('.dl-action');
    await mark(id, 'saved');
    await page.click('.dl-close');
  };
  try {
    await go();
    const essential = page.getByRole('button', { name: 'Essential only' });
    if (await essential.isVisible()) await essential.click();
    await save('tic');
    // Check a cold navigation with only the shared files. WebKit must be able to read
    // the packed HTML page and its subresources even if the previous page is gone.
    await page.evaluate(async () => {
      for (const key of await caches.keys()) if (key.startsWith('desk-')) await caches.delete(key);
    });
    await page.goto('about:blank');
    await ctx.setOffline(true);
    const first = await go('?app=1#downloads');
    assert.equal(first.fromServiceWorker(), true);
    await page.tap('.dl-launch');
    await page.locator('.tic-cell').first().tap();
    await page.waitForSelector('.tic-cell.is-o');
    await page.tap('[data-player-close]');
    await ctx.setOffline(false);
    await go();
    await save('memory');
    await save('pong');
    await save('gravity');
    await save('chess');
    await page.click('.dl-browse');
    assert.equal(await page.locator('.dl-list.expanded .dl-tile').count(), 5);
    await page.fill('[data-game-search]', 'memory');
    assert.equal(await page.locator('.p-quick .dl-save:visible').count(), 1);
    await page.fill('[data-game-search]', '');
    // A corrupt new part must roll back without removing the previous download.
    const rollback = await page.evaluate(async () => {
      const c = await PlayStore.getCatalog();
      const before = await PlayStore.read();
      const fake = '0'.repeat(64);
      c.parts[fake] = c.parts[c.shell[0]];
      c.games.tic.parts = [fake];
      try { await PlayStore.change('tic', c, new AbortController().signal, () => {}); }
      catch { return JSON.stringify(before) === JSON.stringify(await PlayStore.read()); }
      return false;
    });
    assert.equal(rollback, true);
    // Drop all opportunistic caches, so only deliberate downloads can pass the offline test.
    await page.evaluate(async () => {
      for (const key of await caches.keys()) if (key.startsWith('desk-')) await caches.delete(key);
      localStorage.setItem('game-reaction-best', '211');
    });
    await page.goto('about:blank');
    await ctx.setOffline(true);
    const response = await go('?app=1#downloads');
    assert.equal(response.fromServiceWorker(), true);
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    await page.locator('.dl-launch').filter({ hasText: 'Tic-Tac-Toe' }).click();
    await page.locator('.tic-cell').first().click();
    await page.waitForSelector('.tic-cell.is-o');
    await page.click('[data-player-close]');
    await page.click('[data-download="pong"]');
    await page.locator('.dl-action.secondary').last().click();
    await page.click('.dl-action.danger');
    await mark('pong', 'save');
    assert.equal(await page.evaluate(() => localStorage.getItem('game-reaction-best')), '211');
    const check = await page.evaluate(async () => {
      const shared = await fetch('/games/arcade3d.bundle.js?v=5', { headers: { Range: 'bytes=10-29' } });
      return [shared.status, (await shared.arrayBuffer()).byteLength];
    });
    assert.deepEqual(check, [206, 20]);
    await page.goto('about:blank');
    await go('?lang=ar');
    await page.waitForSelector('#downloads[dir=rtl]');
    assert.equal(await page.locator('.dl-launch').count(), 4);
    await page.goto('about:blank');
    await ctx.setOffline(false);
    await go();
    await mark('gravity', 'saved');
    // Returning Empire Street players already have a worker that overrides the site worker.
    // Its page must also load the shared script that guards the online-only options.
    await page.evaluate(async () => {
      await navigator.serviceWorker.register('/empire-street/sw.js');
    });
    await save('empire-street');
    await page.evaluate(async () => {
      await caches.delete('empire-street-v1');
      await caches.delete('desk-files-v1');
    });
    await ctx.setOffline(true);
    // Empire Street asks players on touch devices to turn to landscape.
    await page.setViewportSize({ width: 844, height: 390 });
    const empire = await page.goto(base + '/empire-street/', { waitUntil: 'domcontentloaded' });
    assert.equal(empire.fromServiceWorker(), true);
    assert.equal(await page.evaluate(() => navigator.serviceWorker.controller.scriptURL), base + '/empire-street/sw.js');
    await page.waitForSelector('html.play-disconnected', { state: 'attached' });
    await page.click('[data-t="friends"]');
    await page.waitForSelector('#play-connection-note');
    await page.waitForSelector('[data-t="alone"]');
    assert.deepEqual(errors, []);
    console.log('PASS offline library, rollback, launch, AI response, removal, shared partial reads, saved data, Arabic, reconnect, Empire Street worker');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
