// Screenshots of the Financial District for a visual check: the gate, the empty mall, the
// fitted-out mall with its shop units and food court, and the end of the street.
// Usage: node scripts/finvis.mjs <shotDir>   (dev or preview server must be running)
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
  g.save.lifetime = 3_500_000_000_000;
  g.save.cash = 50_000_000_000_000;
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
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel', 'factory', 'warehouse']) await buildOut(id);
await gameWait(1);
await goTo(414);
await shot('f-gate');
await buildOut('mall', false);
await gameWait(2);
await shot('f-mall-new');
await buildOut('mall');
await gameWait(30);
await shot('f-mall');
const m = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'mall');
  return { est: s.estimateProfit(), perMin: s.estimateProfit() * 60, draw: s.unitDraw(), staff: s.staff.length, customers: s.debugTargets().customers, rent: s.tables.filter((t) => t.def.unit).map((t) => Math.round(t.tip.amount / 1e6)), visits: window.__es.save.stats.visits };
});
console.log('mall', JSON.stringify(m));
for (const [name, dx] of [['f-mall-store', 6], ['f-mall-units', 18], ['f-mall-food', 29]]) {
  await goTo(431 + dx, -6.5, 3);
  await shot(name);
}
await goTo(470);
await shot('f-end');
console.log(errors.length ? 'ERRORS\n' + errors.slice(0, 8).join('\n') : 'no errors');
await browser.close();
