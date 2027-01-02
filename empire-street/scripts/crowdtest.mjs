// Nobody walks through or stands in anybody else: `npm run test:crowd` with the development server up (BASE_URL to choose another).
// Busy places all over the city at a real thirty steps a second; where every person is drawn is read, whichever part of the game draws them.
// `node scripts/crowdtest.mjs 0` or `1` does half of the places, so that two can run side by side.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.BASE_URL || process.env.ES_URL || 'http://localhost:5183/', half = process.argv[2] === undefined ? -1 : +process.argv[2], off = process.argv[3] === 'off';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 320, height: 200 } })).newPage();
let failed = 0; const errors = []; page.on('pageerror', e => errors.push(e.message));
const check = (name, ok, detail = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${detail}`); if (!ok) failed++; };
try {
  await page.goto(`${base}?world=valley&quiet&fresh&day&weather=sunny&own=all`, { timeout: 60000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  const r = await page.evaluate(([half, off]) => {
    const v = __valley, P = v.player, DT = 1 / 30; v.stop(); v.persist = () => {}; v.input.update = () => { v.input.x = v.input.y = 0; }; v.stage.renderer.render = () => {};
    const now = [], hook = v.chars.elbows, out = { places: 0, time: 0, shown: 0, frames: 0, longest: 0, where: '', close: 0, pairs: 0, jerks: 0, steps: 0, wall: 0, aside: 0, odd: [], fast: 0 };
    v.chars.elbows = (at, ry, look, pose) => { const bx = at.x, bz = at.z, q = off ? pose : hook(at, ry, look, pose); now.push({ x: at.x, y: at.y, z: at.z, bx, bz, look, still: !!(pose.sitting || pose.groundSit || pose.lying), skip: !!(pose.carSeat || pose.riding || pose.passenger || pose.pedal !== undefined || pose.water || pose.hug), led: pose.link === 1, lead: pose.link === -1, walking: pose.stride > 0.12 }); return q; };
    const every = (a, n) => a.filter((_, i) => i % Math.ceil(a.length / n) === 0), spots = [];
    for (const s of every(v.scenery.shops.filter(s => s.h.ground !== 'home'), 9)) spots.push(['shops', s.o.x + Math.sin(s.ry ?? s.o.ry ?? 0) * (s.h.d / 2 + 3.2), s.o.z + Math.cos(s.ry ?? s.o.ry ?? 0) * (s.h.d / 2 + 3.2)]);
    for (const k of every(v.life.seats, 4)) spots.push(['square', k.line[0].x, k.line[0].z]);
    spots.push(['station', v.railway.cars[0].g.position.x + 5, v.railway.cars[0].g.position.z]);
    const push = (x, z) => { const q = { x, z }; v.scenery.solids.push(q, 0.16); return Math.hypot(q.x - x, q.z - z); };
    spots.forEach(([name, x, z], k) => {
      if (half >= 0 && k % 2 !== half) return; out.places++; v.save.clock = [0.36, 0.52, 0.72, 0.8][k % 4]; v.jumpTo(x, z); for (let i = 0; i < 40; i++) v.advance(0.1); P.x = x; P.z = z;
      const run = new Map(), was = new Map();
      for (let i = 0; i < 10 * 30; i++) {
        now.length = 0; v.advance(DT); v.draw(DT, 33); if (i < 30) continue; out.frames++; out.shown += now.length; out.time += now.length * DT;
        for (const a of now) { const w = was.get(a.look), ox = a.x - a.bx, oz = a.z - a.bz; const vx = w ? (ox - w.ox) / DT : 0, vz = w ? (oz - w.oz) / DT : 0;
          if (w) { const turn = vx * w.vx + vz * w.vz < -0.01; if (turn) out.jerks++; out.fast = Math.max(out.fast, Math.hypot(vx, vz) < 30 && i - w.i === 1 && Math.hypot(a.bx - w.bx, a.bz - w.bz) < 0.5 ? Math.hypot(vx, vz) : 0); }
          if (Math.hypot(ox, oz) > 0.05) { out.aside++; if (push(a.x, a.z) > 0.03 + push(a.bx, a.bz)) out.wall++; } was.set(a.look, { ox, oz, vx, vz, i, bx: a.bx, bz: a.bz }); }
        for (let a = 0; a < now.length; a++) for (let c = a + 1; c < now.length; c++) { const A = now[a], C = now[c];
          if (A.look === C.look || A.skip || C.skip || A.still && C.still || A.lead && C.led || A.led && C.lead || Math.abs(A.y - C.y) > 0.9) continue;
          const d = Math.hypot(A.x - C.x, A.z - C.z); if (d > 0.36) continue;
          let m = run.get(A.look); if (!m) run.set(A.look, m = new Map()); const e = m.get(C.look) ?? { n: 0, last: -9 }; if (i - e.last > 2) { e.n = 0; out.pairs++; } e.n++; e.last = i; m.set(C.look, e); out.close++;
          if (e.n * DT > out.longest) { out.longest = e.n * DT; out.where = `${name} ${A.x.toFixed(1)},${A.z.toFixed(1)}`; } if (e.n === 15 && out.odd.length < 6) out.odd.push(`${name} ${A.x.toFixed(1)},${A.z.toFixed(1)} ${d.toFixed(2)}`); }
      }
    });
    return out;
  }, [half, off]);
  const per = r.close / 30 / (r.time / 60);
  console.log(`     ${r.places} places, ${Math.round(r.shown / r.frames)} people about, ${Math.round(r.time / 60)} minutes of their time`);
  check('nobody is inside anybody else', per < 0.06, `${per.toFixed(3)} s in a minute of somebody's day (${r.pairs} brushes)`);
  check('and a brush is soon over', r.longest < 1, `longest ${r.longest.toFixed(2)} s at ${r.where}${r.odd.length ? `; half a second or more: ${r.odd.join(', ')}` : ''}`);
  check('stepping aside never leads into a wall', r.wall <= r.aside * 0.01, `${r.wall} of ${r.aside}`);
  check('nobody jitters by it', r.jerks / (r.time / 60) < 6 && r.fast < 2.3, `${(r.jerks / (r.time / 60)).toFixed(1)} changes of direction a minute, at most ${r.fast.toFixed(2)} m/s aside`);
  check('no errors', !errors.length, errors.slice(0, 2).join(' | '));
} finally { await browser.close(); }
if (failed) process.exit(1);
