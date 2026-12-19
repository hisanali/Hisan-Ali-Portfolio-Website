// Run with the local room worker and Vite. No saved room or account required.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ channel: process.env.ES_BROWSER || undefined });
const errors = [];
async function join(name, code) {
  const page = await browser.newPage(code
    ? { viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true }
    : { viewport: {width: 750, height: 680} });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.click('.boot-online');
  if (code) {
    await page.click('[data-mode=join]');
    await page.fill('[name=code]', code);
  }
  await page.fill('[name=name]', name);
  await page.click(code ? 'label:has([name=gender][value=female])' : 'label:has([name=gender][value=male])');
  await page.click(code ? 'label:has([name=outfit][value=midnight])' : 'label:has([name=outfit][value=courier])');
  await page.click('.room-go');
  await page.waitForFunction(() => window.__es?.room?.connected);
  return page;
}
try {
  const host = await join('Ali');
  const guest = await join('Mia', await host.evaluate(() => window.__es.room.code));
  const players = [host, guest];
  for (const [i, page] of players.entries()) {
    await page.evaluate(() => window.__es.travel('willow'));
    await page.waitForFunction(() => window.__es.player.x === 811);
    await page.evaluate(x => { window.__es.player.x = x; }, 814.6 + i * .8);
    // Wait until the other browser sees the new pose before requesting a seat.
    await players[1-i].waitForFunction(() => window.__es.room.friends.some(f => Math.abs(f.x-815)<1));
    await page.getByRole('button', {name:'Sit by the lake'}).click();
    await page.waitForFunction(() => window.__es.player.restSpot?.kind === 'lake');
  }
  const ids = await Promise.all(players.map(p => p.evaluate(() => window.__es.player.restSpot.id)));
  assert.notEqual(ids[0], ids[1]);
  for (const page of players) {
    await page.getByRole('button', {name:'Stand up'}).click();
    await page.waitForFunction(() => !window.__es.player.restSpot);
  }
  assert.deepEqual(errors, []);
  console.log('PASS two players can sit side by side at Willow Lake and leave independently');
} finally {
  await browser.close();
}
