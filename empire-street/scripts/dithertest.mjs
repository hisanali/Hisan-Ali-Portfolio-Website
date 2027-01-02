// Do people dither? Watches everybody in town for a while and counts the times somebody turns one way and
// straight back, or stops and starts, within half a second: what the eye reads as shaking.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 420, height: 240 } }), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(new URL('?world=valley&fresh&day&quiet&weather=sunny', base).href, { timeout: 90000 });
await page.waitForFunction(() => window.__valley?.frames?.count > 1, null, { timeout: 90000 });
const r = await page.evaluate(() => {
  const v = window.__valley; v.stop();
  const life = Object.values(v).find(o => o && Array.isArray(o.people) && o.walks), p = v.player, kept = new Map(), out = { turns: 0, starts: 0, jumps: 0, seconds: 0, who: [] };
  const spots = life.people.filter((r, i) => i % 9 === 0).slice(0, 5).map(r => [r.x + 1.5, r.z]), dt = 1 / 60;
  for (const [x, z] of spots) {
    p.x = x; p.z = z; kept.clear();
    for (let f = 0; f < 60 * 25; f++) {
      v.advance(dt);
      if (f < 60) continue;
      for (const r of life.people) {
        if (Math.hypot(r.x - p.x, r.z - p.z) > 45) { kept.delete(r); continue; }
        let k = kept.get(r); if (!k) { kept.set(r, k = { rot: r.rot, x: r.x, z: r.z, way: 0, edge: r.rot, at: -99, stop: -99, v: r.v }); continue; }
        out.seconds += dt;
        const d = Math.atan2(Math.sin(r.rot - k.rot), Math.cos(r.rot - k.rot)), gone = Math.hypot(r.x - k.x, r.z - k.z);
        // Somebody sitting down is counted at the bench at once, and drawn lowering onto it from in front.
        if (gone > .12 && !(r.at?.kind === 'seat' && r.sit < .1)) { out.jumps++; out.who.push(['jump', r.trade, r.at?.kind, f, +gone.toFixed(2)]); }
        // A turn that comes straight back.
        k.sum = (k.sum ?? 0) + d; const way = Math.sign(d);
        if (Math.abs(d) > .004 && way !== k.way) { if (Math.abs(k.sum - d) > .09 && f - k.at < 30 && k.way) { out.turns++; out.who.push(['turn', r.trade, r.at?.kind ?? (r.mate ? 'chat' : 'walk'), f, +(k.sum - d).toFixed(2), +r.want.toFixed(1), +r.stuck.toFixed(1)]); } k.way = way; k.sum = d; k.at = f; }
        if (k.v > .1 && r.v <= .1) k.stop = f; else if (k.v <= .1 && r.v > .1 && f - k.stop < 30) { out.starts++; out.who.push(['start', r.trade, r.halt, f, +r.want.toFixed(1), +r.stuck.toFixed(1)]); }
        k.rot = r.rot; k.x = r.x; k.z = r.z; k.v = r.v;
      }
    }
  }
  return out;
});
console.log(`${r.seconds.toFixed(0)} person-seconds: ${r.turns} turned and turned back, ${r.starts} stopped and started, ${r.jumps} jumps`);
if (process.env.LIST) for (const w of r.who.slice(0, 24)) console.log('  ' + w.join(' '));
console.log('errors', errors.length, errors.slice(0, 2));
await browser.close();
const per = 60 / r.seconds; process.exitCode = errors.length || r.jumps || r.turns * per > 1 || r.starts * per > .5 ? 1 : 0;
