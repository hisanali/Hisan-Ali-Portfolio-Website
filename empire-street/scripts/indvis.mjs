// Screenshots of the Industrial Zone for a visual check: the gate, the factory and the warehouse.
// Usage: node scripts/indvis.mjs <shotDir>   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = '.'] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n')));
const gameWait = async (seconds) => {
  const start = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 250 });
};
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await page.waitForFunction(() => !document.querySelector('.boot-play')?.disabled);
await page.click('.boot-play');
await page.waitForTimeout(400);
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.lifetime = 400_000_000_000;
  g.save.cash = 5_000_000_000_000;
  g.save.level = 30;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 2;
});
const buildOut = (id, all = true) => page.evaluate(([id, all]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  if (!s.owned) s.unlock('@buy');
  if (all) for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id);
  g.travel(id);
}, [id, all]);
const shot = (name) => page.screenshot({ path: `${shotDir}/${name}.png` });
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel']) await buildOut(id);
await gameWait(1);
await page.evaluate(() => { const g = window.__es; g.player.x = 350; g.player.z = 1.7; g.stage.snapTo(350, 1.7); });
await gameWait(2);
await shot('i-gate');
await buildOut('factory', false);
await gameWait(2);
await shot('i-factory-new');
await buildOut('factory');
await gameWait(25);
await shot('i-factory');
const f = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  return { jams: s.debugTargets().jams.length, est: s.estimateProfit(), staff: s.staff.length, piles: s.producers.map((p) => `${p.def.id}:${p.inp ? p.inp.count : '-'}>${p.out.count}${p.jammed ? 'J' : ''}`).join(' ') };
});
console.log('factory', JSON.stringify(f));
await page.evaluate(() => { const g = window.__es; const s = g.sites.find((x) => x.def.id === 'factory'); g.player.x = s.x0 + 4; g.player.z = 2.2; g.stage.snapTo(g.player.x, 2.2); });
await gameWait(6);
await shot('i-factory-bay');
await buildOut('warehouse', false);
await gameWait(2);
await shot('i-warehouse-new');
await buildOut('warehouse');
await gameWait(25);
await shot('i-warehouse');
const w = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  return { est: s.estimateProfit(), staff: s.staff.length, cars: s.cars?.length, piles: s.producers.map((p) => `${p.def.id}:${p.inp ? p.inp.count : '-'}>${p.out.count}`).join(' ') };
});
console.log('warehouse', JSON.stringify(w));
await page.evaluate(() => { const g = window.__es; const s = g.sites.find((x) => x.def.id === 'warehouse'); g.player.x = s.x0 + 4; g.player.z = 2.2; g.stage.snapTo(g.player.x, 2.2); });
await gameWait(6);
await shot('i-warehouse-couriers');
await page.evaluate(() => { const g = window.__es; g.player.x = 415; g.player.z = 1.7; g.stage.snapTo(415, 1.7); });
await gameWait(2);
await shot('i-end');
console.log(errors.length ? 'ERRORS\n' + errors.slice(0, 8).join('\n') : 'no errors');
await browser.close();
