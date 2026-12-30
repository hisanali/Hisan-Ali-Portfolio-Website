// Nobody trembles: every joint of the player and the townspeople is followed picture by picture, with the
// uneven picture times of a phone, and must move on smoothly.
// node scripts/shaketest.mjs [even|uneven|slow]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.ES_URL || 'http://localhost:5183/', kinds = process.argv[2] ? [process.argv[2]] : ['even', 'uneven', 'slow'];
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 480, height: 270 } }), errors = []; page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => { const real = performance.now.bind(performance); window.__clock = null; performance.now = () => window.__clock ?? real(); });
await page.goto(new URL('?world=valley&fresh&day&quiet&weather=sunny&view=behind' + '&at=' + (process.env.SHAKE_AT || '0,0'), base).href, { timeout: 90000 });
await page.waitForFunction(() => window.__valley?.frames?.count > 1, null, { timeout: 90000 });
let bad = 0;
for (const kind of kinds) {
  const r = await page.evaluate(kind => {
    const v = window.__valley, chars = v.chars, p = v.player; v.stop();
    const render = v.stage.render; v.stage.render = () => {};
    let clock = performance.now(), n = 0, seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const intervals = new Float64Array(8).fill(1 / 60); let slot = 0;
    const tracks = new Map(); let who = null, counts = null, root = null, t = 0;
    const draw = chars.draw, add = chars.add;
    chars.draw = function (x, y, z, ry, look, pose, ...rest) { who = look; counts = {}; root = [x, y, z]; const out = draw.call(this, x, y, z, ry, look, pose, ...rest); 
      if (Math.hypot(x - p.x, z - p.z) < 26) put(look, 'root', 0, x, y, z, 0, 0, 0, pose, ry); who = null; return out; };
    const put = (look, name, i, x, y, z, a, b, c, pose, ry) => { let m = tracks.get(look); if (!m) tracks.set(look, m = new Map()); const k = name + i; let l = m.get(k); if (!l) m.set(k, l = []); l.push([n, t, x, y, z, a, b, c, pose?.stride ?? 0, ry ?? 0]); };
    // Skipping is for what is out of the picture; here everybody counts.
    chars.add = function (name, color, m, ...rest) { if (who && Math.hypot(root[0] - p.x, root[2] - p.z) < 26) { const e = m.elements, i = counts[name] = (counts[name] ?? -1) + 1; put(who, name, i, e[12] - root[0], e[13] - root[1], e[14] - root[2], e[4], e[5], e[6]); } return add.call(this, name, color, m, ...rest); };
    const total = kind === 'slow' ? 260 : 480, input = v.input, stick = Object.getOwnPropertyDescriptor(input, 'x'), update = input.update;
    // The player stands, walks, runs, turns and stops.
    input.update = function () { const k = n / total; const a = k < .15 ? [0, 0, 0] : k < .4 ? [0, -1, 0] : k < .6 ? [0, -1, 1] : k < .75 ? [.7, -.7, 1] : k < .88 ? [-1, 0, 0] : [0, 0, 0]; this.x = a[0]; this.y = a[1]; this.sprinting = !!a[2]; };
    for (n = 0; n < total; n++) {
      // Pictures arrive on the screen's beat; the work within one takes more or less time.
      const beat = kind === 'slow' ? 1 / 30 : 1 / 60, late = kind === 'even' ? 0 : rand() < .18 ? 1 : 0, ms = beat * (1 + late) * 1000;
      clock += ms; let sum = 0; for (const q of intervals) sum += q; const sample = Math.min(.1, sum / 8 * 2.5, ms / 1000); sum += sample - intervals[slot]; intervals[slot] = sample; slot = (slot + 1) % 8;
      const real = Math.max(.004, sum / 8), steps = Math.max(1, Math.ceil(real * 30 - 1e-6));
      window.__clock = clock + (kind === 'even' ? 0 : rand() * 5); t += real;
      for (let i = 0; i < steps; i++) v.advance(real / steps); v.draw(real, ms); if (p.look) { const c = v.stage.camera, q = c.position.clone().set(p.x, p.y + 1, p.z).applyMatrix4(c.matrixWorldInverse); put(p.look, 'view', 0, q.x, q.y, q.z, 0, 0, 0); }
    }
    input.update = update; chars.draw = draw; chars.add = add; v.stage.render = render; window.__clock = null;
    // How far each joint is from where the pictures on either side of it say it should be.
    const rows = [], people = tracks.size; let youTop = [];
    for (const [look, parts] of tracks) for (const [part, l] of parts) {
      let worst = 0, at = 0, sum = 0, m = 0; const off = [];
      for (let i = 2; i < l.length - 2; i++) { if (l[i + 2][0] - l[i - 2][0] !== 4 || l[i][0] < 30) continue; let d = 0, r = 0;
        for (let c = 2; c < 8; c++) { const q = l[i][c] - (4 * (l[i - 1][c] + l[i + 1][c]) - l[i - 2][c] - l[i + 2][c]) / 6; if (c < 5) d += q * q; else r += q * q * .09; }
        d = Math.sqrt(d + (part === 'root0' || part === 'view0' ? 0 : r)) * 1000; sum += d; m++; if (d > worst) { worst = d; at = l[i][0]; } }
      if (m > 60) rows.push({ me: look === p.look, id: [...tracks.keys()].indexOf(look), part, worst, mean: sum / m, at, stride: l[Math.min(l.length - 1, at)]?.[8] });
    }
    const top = f => rows.filter(f).sort((a, b) => b.worst - a.worst).slice(0, 7).map(r => `${r.id}:${r.part} ${r.worst.toFixed(1)}mm mean ${r.mean.toFixed(2)} @${r.at}`), avg = f => { const a = rows.filter(f); return a.reduce((s, r) => s + r.mean, 0) / Math.max(1, a.length); };
    const one = n => { const r = rows.find(r => r.me && r.part === n); return r ? `${r.worst.toFixed(1)}mm mean ${r.mean.toFixed(2)} @${r.at}` : '-'; };
    return { people, place: one('root0'), view: one('view0'), me: top(r => r.me), others: top(r => !r.me), meMean: avg(r => r.me && r.part !== 'root0'), othersMean: avg(r => !r.me && r.part !== 'root0'), rootMean: avg(r => r.part === 'root0') };
  }, kind);
  console.log(`== ${kind}: ${r.people} people; mean off the smooth line: player ${r.meMean.toFixed(2)} mm, others ${r.othersMean.toFixed(2)} mm, places ${r.rootMean.toFixed(2)} mm`); const far = (l, k) => parseFloat(l[0]?.split(' ')[1]) > k, slow = kind === 'slow';
  if (far(r.me, slow ? 110 : 45) || far(r.others, slow ? 130 : 80) || r.meMean > (slow ? 6 : 1.4) || r.othersMean > (slow ? .15 : .08) || parseFloat(r.view) > 1.5) { bad++; console.log('  FAIL: somebody shakes'); }
  console.log(`  player's place ${r.place}; in the picture ${r.view}`); console.log('  me     ' + r.me.join(' | ')); console.log('  others ' + r.others.join(' | '));
}
console.log('errors', errors.length, errors.slice(0, 2)); await browser.close(); process.exitCode = bad || errors.length ? 1 : 0;
