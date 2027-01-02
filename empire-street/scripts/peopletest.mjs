// Living people, measured in the running city: `npm run test:people` with the development server up (BASE_URL to choose another).
// Nothing is drawn, so a minute of city time takes a few seconds: the game steps, and the people's own numbers are read.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.BASE_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 640, height: 360 } })).newPage();
let failed = 0; const errors = [];
const check = (name, ok, detail = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${detail}`); if (!ok) failed++; };
page.on('pageerror', e => errors.push(e.message));
try {
  await page.goto(`${base}?world=valley&quiet&fresh&day&weather=clear`, { timeout: 60000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  const r = await page.evaluate(async () => {
    const v = __valley, out = {}; v.stop(); v.persist = () => {}; v.input.update = () => { v.input.x = v.input.y = 0; };
    const M = await import(performance.getEntriesByType('resource').map(e => e.name).find(n => /gfx\/mood\.ts/.test(n)));
    const rigOf = await import(performance.getEntriesByType('resource').map(e => e.name).find(n => /people\/rig\.ts/.test(n))), frameOf = await import(performance.getEntriesByType('resource').map(e => e.name).find(n => /people\/frame\.ts/.test(n)));
    v.stage.renderer.render = () => {};
    const seen = new Map(), feel = v.chars.draw.bind(v.chars), p = v.player; let frame = 0;
    v.chars.draw = (x, y, z, ry, look, pose, ...rest) => { const row = v.chars.crowd.people, was = feel(x, y, z, ry, look, pose, ...rest);
      if (Math.hypot(x - p.x, z - p.z) < 16 && look !== p.look) seen.set(look, { x, z, y, frame, pose: { ...pose }, m: M.mindOf(look), feet: v.chars.crowd.people === row ? [] : [frameOf.LEFT, frameOf.RIGHT].map(side => {
        // The ball of the foot.
        const o = (side + 11) * 3, P = rigOf.places; return { x: P[o], y: P[o + 1], z: P[o + 2] }; }) }); return was; };
    let clock = 100; const step = n => { for (let i = 0; i < n; i++) { frame++; M.senses.clock = clock += 1 / 30; v.advance(1 / 30); v.draw(1 / 30, 33); each(); } }; let each = () => {};
    const here = () => [...seen.entries()].filter(([, s]) => s.frame === frame && s.m);
    // Where most people are.
    let best = [0, 0, 0]; const spots = [[20, 40], [-20, 12], [4, 58], [-45, 40], ...v.shops.lots.all.map(l => { const w = l.place.toWorld({ x: 0, z: 4 }); return [w.x, w.z]; })], tried = [];
    for (let i = 0; i < spots.length && best[0] < 10; i++) { const [x, z] = spots[i % spots.length]; v.jumpTo(x, z); step(15); const crowd = v.life.near, busiest = crowd.map(a => [crowd.filter(b => Math.hypot(a.x - b.x, a.z - b.z) < 14).length, a.x, a.z]).filter(a => !tried.some(t => Math.hypot(t[0] - a[1], t[1] - a[2]) < 10)).sort((a, b) => b[0] - a[0])[0];
      if (!busiest) continue; tried.push([busiest[1], busiest[2]]); v.jumpTo(busiest[1], busiest[2]); step(8); const n = here().length; if (n > best[0]) best = [n, p.x, p.z]; }
    v.jumpTo(best[1], best[2]); step(60); out.people = here().length; out.at = best.slice(1);

    // ---- the foot on the ground stays where it is ----
    const slides = [], before = new Map(), who = [];
    const plant = () => { for (const [look, s] of here()) { const was = before.get(look); before.set(look, s); if (!was || was.frame !== frame - 1 || s.feet.length !== 2 || was.feet.length !== 2) continue;
      const speed = Math.hypot(s.x - was.x, s.z - was.z) * 30; if (speed < 0.7 || speed > 6 || s.pose.sitting || s.pose.cycling || s.m.push > 0.1 || s.m.push < -0.1) continue;
      const low = s.feet[0].y <= s.feet[1].y ? 0 : 1; if (s.feet[1 - low].y - s.feet[low].y < 0.03 || was.feet[1 - low].y - was.feet[low].y < 0.03) continue;
      const slid = Math.hypot(s.feet[low].x - was.feet[low].x, s.feet[low].z - was.feet[low].z) * 30 / speed; slides.push(slid); if (slid > 0.4 && who.length < 8) who.push([+speed.toFixed(2), +slid.toFixed(2), +(s.pose.stride).toFixed(2), s.pose.run ?? 0, +s.m.turning.toFixed(2), +look.scale.toFixed(2), Math.round(Math.hypot(s.x - p.x, s.z - p.z)), +(s.feet[low].y-s.y).toFixed(3)]); } };

    const idle = () => { for (const [, { m }] of here()) if (m.habitK > 0.5) habits.add(m.habit); }, habits = new Set();
    // ---- half a minute of ordinary life ----
    const shut = new Map(), eyes = new Map(); let together = 0, jump = 0, frames = 0; const last = new Map(), spent = new Map(), off = new Set();
    each = () => { let closed = 0; plant(); idle(); const now = here(); frames++;
      for (const [look, s] of now) { const m = s.m; if (!s.feet.length) { off.add(look); continue; } /* off the picture: the game leaves those as they are */ spent.set(look, (spent.get(look) || 0) + 1); if (m.lid > 0.7) { closed++; shut.set(look, (shut.get(look) || 0) + 1); }
        const was = last.get(look); if (was) { for (let i = 0; i < m.v.length; i++) jump = Math.max(jump, Math.abs(m.v[i] - was.v[i])); if (Math.abs(m.eyeX - was.eye) > 0.02) eyes.set(look, (eyes.get(look) || 0) + 1); }
        last.set(look, { v: Float32Array.from(m.v), eye: m.eyeX }); }
      if (now.length >= 4 && closed > now.length / 2) together++; };
    step(900); out.frames = frames; out.blinked = shut.size; out.together = together; out.jump = +jump.toFixed(3); out.eyes = eyes.size; out.known = last.size; out.off = [...off].filter(l => !last.has(l)).length; out.spent = [...spent.values()].map(n => `${(n / 30).toFixed(0)} s`); each = () => {};

    // ---- a horn, and getting over it ----
    // Those off the side of the picture are left as they are on purpose, and count neither before nor after.
    const inIt = l => { const s = seen.get(l); return s.frame === frame && s.feet.length > 0; }, calm = here().filter(([l, s]) => inIt(l) && Math.hypot(s.x - p.x, s.z - p.z) < 13); M.alarm(p.x, p.z, 1); step(12); const kept = calm.filter(([l]) => inIt(l)), after = kept.filter(([l]) => ['surprise', 'fear'].includes(M.mindOf(l).feel)).length; out.near = kept.length; out.startled = after; out.calm = kept.filter(([l]) => !['surprise', 'fear'].includes(M.mindOf(l).feel)).map(([l, s]) => [M.mindOf(l).feel, +Math.hypot(s.x - p.x, s.z - p.z).toFixed(1), s.pose.mood ?? '', s.pose.deed ?? '', +(M.senses.clock - M.mindOf(l).heard).toFixed(1)].join(' '));
    step(240); out.still = calm.filter(([l]) => inIt(l) && ['surprise', 'fear'].includes(M.mindOf(l).feel)).length;

    // ---- people with time on their hands, and the rest of the steps ----
    const folk = [v.folk, v.scenery?.folk, v.scenery?.park?.folk].flatMap(f => f?.people ?? []).filter(f => ['talk', 'gaze', 'listen', 'stand'].includes(f.doing) && f.from < 0.5);
    const party = folk.map(f => [folk.filter(o => Math.hypot(o.x - f.x, o.z - f.z) < 12).length, f]).sort((a, b) => b[0] - a[0])[0]; if (party) v.jumpTo(party[1].x + 3, party[1].z + 3); out.standing = party?.[0] ?? 0;
    each = () => { plant(); idle(); }; step(1500); each = () => {}; out.habits = [...habits].filter(h => h !== 'none'); slides.sort((a, b) => a - b); out.samples = slides.length; out.slide = [0.5, 0.9].map(q => +(slides[Math.floor(slides.length * q)] ?? 9).toFixed(3));
    out.who = who; return out;
  });
  console.log(JSON.stringify(r));
  check('there are people to look at', r.people >= 6, `${r.people} within 16 m of ${r.at}`);
  console.log(`     in the picture for ${r.spent.join(', ')}; ${r.off} near by but never in it`);
  check('people blink', r.blinked >= r.known * 0.6, `${r.blinked} of ${r.known} in half a minute`);
  check('nobody blinks in time with everybody else', r.together <= r.frames * 0.01, `${r.together} of ${r.frames} frames`);
  check('eyes move by themselves', r.eyes >= r.known * 0.6, `${r.eyes} of ${r.known}`);
  check('faces change gradually', r.jump < 0.6, `largest change in one frame ${r.jump}`);
  check('hands find different things to do', r.habits.length >= 2, r.habits.join(', '));
  check('a horn makes people start', r.startled >= r.near * 0.5, `${r.startled} of ${r.near}${r.calm.length ? `; not: ${r.calm.join(', ')}` : ''}`);
  check('and they get over it', r.still <= r.startled * 0.2, `${r.still} still startled after 8 s`);
  check('the foot on the ground hardly moves', r.samples > 40 && r.slide[0] < 0.12 && r.slide[1] < 0.4, `walking speed = 1: middle ${r.slide[0]}, nine in ten under ${r.slide[1]} (${r.samples} steps)`);
  check('no errors', !errors.length, errors.slice(0, 2).join(' | '));
} finally { await browser.close(); }
if (failed) process.exit(1);
