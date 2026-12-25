// Game files that go missing on the way: the city has to open all the same. Runs on the built game (npm run build).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = new URL('../dist', import.meta.url).pathname;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const serve = (lost, times) => new Promise(ready => {
  let left = times, cut = 0;
  const s = http.createServer(async (q, r) => {
    const path = q.url.split('?')[0];
    if (lost.test(path) && left > 0) { left--; cut++; q.socket.destroy(); return; }
    try { const body = await readFile(join(dir, path === '/' ? 'index.html' : path)); r.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? (path === '/' ? 'text/html' : 'application/octet-stream') }); r.end(body); } catch { r.writeHead(404); r.end(); }
  }).listen(0, () => ready({ url: `http://localhost:${s.address().port}/`, cut: () => cut, stop: () => { s.close(); s.closeAllConnections(); } }));
});
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0;
const check = (ok, text) => { console.log(ok ? 'ok  ' : 'FAIL', text); if (!ok) bad++; };
for (const [name, lost, times, opens, wait = 0] of [['the streets, twice', /groundwork-/, 2, true], ['a shared part, five times', /shop-building-/, 5, true], ['the style sheet, twice', /room-.*\.css/, 2, true], ['the style sheet, while the title is up', /room-.*\.css/, 1, true, 5000], ['the style sheet, four times', /room-.*\.css/, 4, true, 2500], ['the streets, always', /groundwork-/, 1e9, false]]) {
  const server = await serve(lost, times), page = await browser.newPage({ viewport: { width: 844, height: 390 } });
  await page.goto(server.url); await page.waitForTimeout(wait); await page.getByText('Play alone').click();
  const how = await page.waitForFunction(() => window.__valley ? 'open' : document.querySelector('.boot-again') ? 'told' : '', null, { timeout: 90_000 }).then(h => h.jsonValue(), () => 'stuck');
  const dressed = opens ? await page.evaluate(() => getComputedStyle(document.querySelector('.vl-pad')).position === 'absolute') : true;
  check(server.cut() > 0 && how === (opens ? 'open' : 'told') && dressed, `lost ${name}: ${how} after ${server.cut()} lost requests${dressed ? '' : ', without its style'}`);
  await page.close(); server.stop();
}
await browser.close();
process.exit(bad ? 1 : 0);
