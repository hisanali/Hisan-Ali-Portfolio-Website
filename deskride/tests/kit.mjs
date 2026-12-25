// Shared by the tests that drive the truck about the room
import { Crawler } from '../src/physics.js';
import { FLOOR, ground, propDist, props } from '../src/world.js';
export const RC = process.env.RC && process.env.RC !== 'crawler' ? { ...(await import(`../src/${process.env.RC}.js`)).spec, pace: { buggy: [0.7, 0.45, 0.3, 1], monster: [0.7, 0.45, 1], rally: [0.4, 0.25, 0.6, 1], drift: [0.4, 0.25, 0.6, 1], baja: [0.7, 0.45, 1] }[process.env.RC], hard: { buggy: ['wash', 'rocks'], rally: ['night', 'wash', 'shelf', 'rocks', 'climb'], drift: ['wash', 'shelf', 'rocks', 'climb'] }[process.env.RC] || [] } : undefined; // which RC drives: the crawler unless told
export const { abs, max, min, hypot, PI, sign, atan2 } = Math, f = n => +n.toFixed(2), wrap = a => ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; let bad = 0; export const done = () => process.exit(bad ? 1 : 0);
const [part, parts] = (process.argv[2] || '0/0').split('/').map(Number); let turn = 0; // run bare, it splits itself over four processes
if (!parts) { const { spawn } = await import('node:child_process'), codes = await Promise.all([1, 2, 3, 4].map(i => new Promise(r => { let o = ''; const p = spawn(process.execPath, ['--no-warnings', process.argv[1], i + '/4']); p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', c => { process.stdout.write(o); r(c); }); }))); process.exit(max(...codes)); }
export const T = f => { if (turn++ % parts === part - 1) f(); };
export const check = (name, ok, info) => { if (!ok) bad++; console.log((ok ? 'pass  ' : 'FAIL  ') + name + '  ' + JSON.stringify(info)); };
export const LOW = FLOOR + 3.8; // height of the truck's middle when it stands on the floor
export function sim(x, z, yaw = 0, top = 200, lift = 0) {
  const c = new Crawler(RC); c.place(x, z, yaw, lift, top); const s = { c, run(t, i = {}, each) { Object.assign(c.in, { throttle: 0, steer: 0, brake: 0, high: false }, i); for (let k = 0, n = Math.round(t * 60); k < n; k++) { c.update(1 / 60); if (each?.(c, k) === false) break; } return s; } }; s.run(0.5); return s;
}
// follow a list of points, backing up when one is too far round to the side
export function follow(s, way, throttle, limit, each) {
  const c = s.c; let k = 0, back = 0, t = 0, was = null; for (; t < limit * 60 && k < way.length; t++) { const p = c.ch.p, dx = way[k][0] - p[0], dz = way[k][1] - p[2]; if (hypot(dx, dz) < 6) { k++; continue; }
    const e = wrap(atan2(-dz, dx) - c.yaw()); if (t % 90 === 0) { if (was && hypot(p[0] - was[0], p[1] - was[1], p[2] - was[2]) < 1) back = 40; was = [...p]; } if (abs(e) > 0.75 && !back) back = 50; if (back) { back--; c.in.throttle = -throttle; c.in.steer = -sign(e); } else { c.in.throttle = throttle; c.in.steer = max(-1, min(1, e * 2.6)); } c.update(1 / 60); each?.(c, t); if (c.up() < 0.2) break; }
  return { done: k === way.length, t: f(t / 60), at: c.ch.p.map(f) };
}
// ---- how far the truck and the loose things are inside anything, underside or not
export const inside = (p, x, y, z) => { const m = p.m, k = m[1] * (x - p.x) + m[4] * (y - p.y) + m[7] * (z - p.z); return max(propDist(p, x, y, z), p.s.up || ['cap', 'keys', 'puck', 'mouse', 'mug'].includes(p.kind) ? -k - (p.kind === 'box' ? p.s.b : 0) : -999); };
export function sunk(c) { let d = 0, who = ''; c.skin.forEach((S, i) => { const o = c.bodies[i].p, list = props.filter(p => !p.gone && hypot(p.x - o[0], p.y - o[1], p.z - o[2]) < p.reach + 11); for (const q of S) for (const l of q.pts) { const x = q.at(l, [0, 0, 0]); let e = ground(...x), n = 'ground'; for (const p of list) { const g = inside(p, ...x); if (g < e) { e = g; n = p.name; } } if (-e > d) { d = -e; who = (i ? 'axle' : 'body') + ' in ' + n; } } });
  for (const p of c.loose.awake) if (p.kind === 'ball') { const e = -(ground(p.x, p.y, p.z) - p.s.r); if (e > d) { d = e; who = p.name + ' in ground'; } } return [d, who]; }
export const route = (name, x, z, yaw, top, way, th, ok) => T(() => { const s = sim(x, z, yaw, top); let w = [0, '']; const r = follow(s, way, th, 70, (c, t) => { if (t % 6 === 0) { const o = sunk(c); if (o[0] > w[0]) w = o; } }); check(name, r.done && ok(s.c.ch.p[1]), r); check('no overlap: ' + name, w[0] < 0.4, { deepestCm: f(w[0]), what: w[1] }); });
// everything in the list that stands still, held against everything else there is
export const laidOut = (name, still, joint) => T(() => {
  let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, res = new Map(), box = p => { const e = p.ext || [p.reach, p.reach, p.reach], o = [p.x, p.y, p.z], s = p.s; return p.kind === 'bar' || p.kind === 'rope' ? [s.dx, s.dy, s.dz].map((d, i) => [min(0, d) + o[i] - s.r, max(0, d) + o[i] + s.r]) : p.kind === 'cyl' ? [[p.x - s.r, p.x + s.r], [p.y, p.y + s.h], [p.z - s.r, p.z + s.r]] : o.map((v, i) => [v - e[i], v + e[i]]); }, B = new Map(props.map(p => [p, box(p)]));
  const meet = (p, q, n) => { const a = B.get(p), b = q ? B.get(q) : [[-999, 999], [-999, 999], [-999, 999]], lo = a.map((v, i) => max(v[0], b[i][0])), hi = a.map((v, i) => min(v[1], b[i][1])); if (lo.some((v, i) => hi[i] - v < 0.02)) return; let d = 0; for (let k = 0; k < n; k++) { const x = lo.map((l, i) => l + R() * (hi[i] - l)), e = -inside(p, ...x); if (e > d) d = max(d, min(e, q ? -inside(q, ...x) : -ground(...x))); } const k = p.name + ' in ' + (q ? q.name : 'ground'); if (d > 0.12 && !joint.test(k)) res.set(k, max(res.get(k) || 0, f(d))); };
  still.forEach((p, i) => { meet(p, null, 3000); for (const q of props) if (q !== p && !(still.indexOf(q) >= 0 && still.indexOf(q) < i)) meet(p, q, 2500); }); check('no overlap: ' + name, !res.size, { things: still.length, found: Object.fromEntries(res) }); });
