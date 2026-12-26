// How sharp the picture is on a phone: as fine as the screen deserves from the start, never blurred by a
// stumble, softened only a little when every frame is late, and sharp again afterwards.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0; const check = (what, ok, told) => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, ok ? '' : JSON.stringify(told)); };
try {
  const page = await (await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })).newPage();
  let heavy = 0; page.on('pageerror', e => { bad++; console.log(e.message); });
  page.on('response', async r => { if (/\.(png|jpe?g|webp)/.test(r.url())) heavy += (await r.body().catch(() => '')).length; });
  await page.goto(new URL('?world=valley&fresh&day&quiet&weather=sunny', base).href, { timeout: 100000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 100000 });
  const r = await page.evaluate(() => {
    const v = window.__valley, s = v.stage, gl = s.renderer.getContext(), out = {}; v.stop(); s.setQuality('auto'); s.rehearsing = true; s.cameraMoving = false;
    const run = (seconds, ms) => { let low = 9; for (let t = 0, i = 0; t < seconds; i++) { const f = typeof ms === 'function' ? ms(i) : ms; s.render(f, f / 1000); t += f / 1000; low = Math.min(low, s.pixelRatio); } return low; };
    out.start = s.pixelRatio;
    out.stumbles = run(40, i => i % 5 === 0 ? 100 : 16.7);
    out.saver = run(20, 33.3);
    out.slow = run(40, 40); out.back = (run(120, 16.7), s.pixelRatio);
    out.crawl = run(60, 80); s.setQuality('auto'); s.rehearsing = false;
    out.solid = gl.getContextAttributes().alpha === false && gl.getContextAttributes().antialias;
    return out;
  });
  check('a phone starts sharp', r.start === 2, r); check('stumbles while things load never blur it', r.stumbles === 2, r);
  check('nor does battery saving, at an even thirty frames', r.saver === 2, r);
  check('when every frame is late it softens, but stays clean', r.slow === 1.5, r); check('and it comes back', r.back === 2, r);
  check('only a crawl goes lower, and never to a blur', r.crawl >= 1 && r.crawl < 1.5, r); check('fades thin out against the city', r.solid, r);
  check('pictures stay light: under 1.2 MB before play', heavy < 1.2e6, heavy);
} finally { await browser.close(); }
process.exit(bad ? 1 : 0);
