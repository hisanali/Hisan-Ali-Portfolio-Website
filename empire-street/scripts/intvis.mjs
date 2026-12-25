// Screenshots of the International Hub for a visual check: the gate, the new airport, the
// fitted-out airport with its gate lounge, a plane leaving and landing, and the end of the street.
// Usage: node scripts/intvis.mjs <shotDir>   (dev or preview server must be running)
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
  g.save.lifetime = 45_000_000_000_000;
  g.save.cash = 500_000_000_000_000;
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
const goTo = async (x, z = 1.7, wait = 2) => {
  await page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.stage.snapTo(x, z); }, [x, z]);
  await gameWait(wait);
};
const phase = () => page.evaluate(() => { const s = window.__es.sites.find((x) => x.def.id === 'airport'); return s.def.departures.every - s.departureCountdown(); });
const waitPhase = async (t) => {
  // wait until the departure cycle reaches t seconds
  for (let i = 0; i < 400; i++) { const p = await phase(); if (Math.abs(p - t) < 0.6) return; await page.waitForTimeout(100); }
};
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel', 'factory', 'warehouse', 'mall']) await buildOut(id);
await gameWait(1);
await goTo(470);
await shot('i-gate');
await buildOut('airport', false);
await gameWait(2);
await shot('i-airport-new');
await goTo(485 + 20, -6, 1);
await shot('i-airport-new-in');
await buildOut('airport');
await gameWait(40);
await shot('i-airport');
const m = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  return { est: s.estimateProfit(), perMin: s.estimateProfit() * 60, staff: s.staff.length, customers: s.debugTargets().customers, rows: s.tables.map((t) => Math.round(t.tip.amount / 1e9)), flights: window.__es.save.stats.flights, pax: window.__es.save.stats.passengers };
});
console.log('airport', JSON.stringify(m));
for (const [name, dx] of [['i-checkin', 7], ['i-dutyfree', 16], ['i-gate-lounge', 31]]) {
  await goTo(485 + dx, -6.5, 3);
  await shot(name);
}
await goTo(485 + 31, -11, 1);
await page.evaluate(() => { window.__es.timeScale = 1; });
for (const t of [40, 1, 6, 11, 18, 25, 28]) { await waitPhase(t); await shot('i-plane-' + t); }
await page.evaluate(() => { window.__es.timeScale = 2; });
const m2 = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  return { rows: s.tables.map((t) => Math.round(t.tip.amount / 1e9)), flights: window.__es.save.stats.flights, pax: window.__es.save.stats.passengers, rating: s.save.rating };
});
console.log('after', JSON.stringify(m2));
await goTo(529);
await shot('i-end');
console.log(errors.length ? 'ERRORS\n' + errors.slice(0, 8).join('\n') : 'no errors');
await browser.close();
