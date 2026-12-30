// Nothing hangs in the air: every piece of every shop, inside, outside, upstairs and on the roof, touches something
// that stands on the ground. Goods in somebody's hands are left out, people being too.
// node scripts/floattest.mjs [1/2 | burger,pizza]
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const what = process.argv[2] ?? '1/1', base = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0, shops = 0;
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 200 } });
  page.setDefaultTimeout(280000);
  page.on('pageerror', e => { bad++; console.log(e.message); });
  await page.goto(new URL('?world=valley&fresh&quiet&weather=sunny&view=behind&own=all&floors=2&quickdoors&day', base).href);
  await page.waitForFunction(() => window.__valley?.frames.count > 2, null, { timeout: 120000 });
  await page.addScriptTag({ content: readFileSync(new URL('./lib/islands.js', import.meta.url), 'utf8') });
  const all = await page.evaluate(() => {
    const v = window.__valley; v.stop(); v.stage.renderer.render = () => {}; v.persist = () => {}; v.input.update = () => { v.input.x = v.input.y = 0; };
    return v.shops.sites.map(s => s.def.id);
  });
  const share = what.match(/^(\d+)\/(\d+)$/), ids = share ? all.filter((_, i) => i % +share[2] === +share[1] - 1) : what.split(',');
  for (const id of ids) {
    const r = await page.evaluate(id => {
      const v = window.__valley, s = v.shops.sites.find(q => q.def.id === id), l = s.lot, X = s.def.lotX, W = s.width, D = s.depth, w = l.place.toWorld({ x: X + W / 2, z: -2 });
      Object.assign(v.player, { x: w.x, z: w.z, y: l.floor, vx: 0, vz: 0 }); v.lastGood.x = w.x; v.lastGood.z = w.z;
      for (let i = 0; i < 60; i++) v.advance(1 / 30); for (let i = 0; i < 4; i++) v.draw(0.05, 33);
      return window.islands(v, q => { const t = l.place.toLocal(q); return { x: t.x - X, y: q.y - l.floor, z: t.z }; }, { x0: -3, x1: W + 3, z0: -D - 3, z1: 4, y0: -1.5, y1: 16 }, { h: Math.max(0.03, 0.03 * Math.sqrt(W * D / 300)) });
    }, id);
    const loose = r.list.filter(f => !/goods|item|product/i.test(f.who)); shops++; bad += loose.length;
    console.log(`${loose.length ? 'FAIL' : 'ok  '} ${id}: ${r.info}`);
    for (const f of loose) console.log(`     ${f.w}x${f.h}x${f.d} at ${f.x},${f.y},${f.z} #${f.c} [${f.near}] ${f.who}`);
  }
} finally { await browser.close(); }
console.log(`${shops} shops, ${bad} pieces in the air`);
assert.equal(bad, 0);
