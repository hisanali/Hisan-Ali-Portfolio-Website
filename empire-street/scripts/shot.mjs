// Usage: node scripts/shot.mjs <out.png> [query] [waitMs] [width] [height]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, query = '', wait = '4000', w = '390', h = '844'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message + '\n' + (e.stack ?? '')));
await page.goto(`http://localhost:5183/${query}`);
await page.waitForTimeout(+wait);
await page.screenshot({ path: out });
const info = await page.evaluate(() => {
  const g = window.__es;
  if (!g) return null;
  return { cash: g.save.cash, level: g.save.level, time: g.save.stats.playTime, unlocked: Object.keys(g.save.sites.burger.unlocked), goal: g.goal?.text, calls: g.stage.renderer.info.render.calls, tris: g.stage.renderer.info.render.triangles, log: window.__botLog };
});
console.log(JSON.stringify(info));
if (errors.length) console.log('ERRORS:\n' + errors.slice(0, 12).join('\n'));
await browser.close();
