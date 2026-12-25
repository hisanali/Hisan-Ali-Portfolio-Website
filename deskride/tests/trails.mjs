// Phase 05: every trail driven from start to finish by a scripted driver, its cones, its marks, and the things to try. Run: node deskride/tests/trails.mjs
import { layout as floorLayout } from '../src/floor.js';
import { layout as beyondLayout } from '../src/beyond.js';
import { layout, Trails } from '../src/trails.js';
import VIA from './lines.cjs';
import * as W from '../src/world.js';
import { abs, atan2, check, done, f, hypot, max, min, PI, RC, sign, sim, sunk, T, wrap } from './kit.mjs';
const { heightAt, propDist, props, ground, late } = W, room = floorLayout(W); beyondLayout(W, room); const L = layout(W), still = props.filter(p => !p.free);
const rig = (c, kept = {}) => { const log = []; let r; r = new Trails(c, L, { say: (w, d) => log.push([w, d, f(r?.t || 0), r?.i, w === 'cone' ? [f(d.home.x), f(d.home.z)] : 0]), store: { read: () => kept, write() { } } }); r.log = log; return r; };
// the lane of a gate: a point before it, and one past it
const lane = (t, i) => { const g = t.gates[i], c = Math.cos(g.yaw), s = Math.sin(g.yaw); const o = t.gates[i - 1], past = o ? [[o.x + Math.cos(o.yaw) * 11, o.z - Math.sin(o.yaw) * 11]] : []; return [...past, ...(VIA[t.id]?.[i] || []), [g.x - c * 10, g.z + s * 10], [g.x + c * 7, g.z - s * 7]]; };
export function drive(s, r, t, throttle, limit, each) {
  const c = s.c; let k = 0, way = [], i = -1, back = 0, was = null, n = 0; for (; n < limit * 60 && !r.done; n++) {
    if (r.i !== i) { i = r.i; way = lane(t, i); k = 0; } const p = c.ch.p; while (k < way.length - 1 && hypot(way[k][0] - p[0], way[k][1] - p[2]) < 5.5) k++;
    const q = way[k], dx = q[0] - p[0], dz = q[1] - p[2], e = wrap(atan2(-dz, dx) - c.yaw()); if (n % 90 === 0) { if (was && hypot(p[0] - was[0], p[1] - was[1], p[2] - was[2]) < 1) back = 40; was = [...p]; }
    if (abs(e) > 0.95 && !back) back = 40; if (back) { back--; c.in.throttle = -throttle; c.in.steer = -sign(e); } else { c.in.throttle = throttle; c.in.steer = max(-1, min(1, e * 2.6)); }
    c.update(1 / 60); r.update(1 / 60); each?.(c, n); if (c.up() < 0.2) break; }
  return { done: r.done, gates: r.i + '/' + t.gates.length, t: f(r.t), at: c.ch.p.map(f) };
}
{ // the cones stand on level ground, clear of everything
  const bad = []; for (const t of L.LIST) for (const [i, g] of t.gates.entries()) for (const [x, y, z] of g.posts) { let lo = 99, hi = -99, gap = 9; for (const a of [-1.5, 0, 1.5]) for (const b of [-1.5, 0, 1.5]) { const h = heightAt(x + a, z + b, y + 2); lo = min(lo, h); hi = max(hi, h); for (const q of [0.4, 2, 4.4]) for (const p of still) gap = min(gap, propDist(p, x + a, y + q, z + b) + (q < 1 ? 0.2 : 0)); } if (hi - lo > 0.15 || gap < 0.2) bad.push([t.id, i + 1, f(x), f(z), f(hi - lo), f(gap)]); } check('every cone stands level and clear', !bad.length, bad); }
if (RC) { // another RC from the garage: which trails it can finish without help, trying a few steady speeds; fluff may be pressed flat (nothing else is checked here)
  for (const t of L.LIST) if (!process.env.TRAIL || process.env.TRAIL === t.id) T(() => { const got = []; let deep = [0, ''];
    if (t.id === 'rocks') VIA.rocks[4] = [[186, -164], [178, -158], [166, -162], [154, -158], [140, -160], [126, -163]]; // a wider line over the boulders
    for (const th of RC.pace) { const s = sim(-21, 0), r = rig(s.c); r.start(t.id); s.run(0.4); const o = drive(s, r, t, th, 45, (c, n) => { if (n % 10 === 0) { const q = sunk(c); if (q[0] > deep[0] && !q[1].startsWith('dust')) deep = q; } }); got.push({ th, done: o.done, cones: r.log.filter(l => l[0] === 'cone').length, t: o.t, gates: o.gates, at: o.at }); if (o.done && !got.at(-1).cones) break; }
    const hard = RC.hard.includes(t.id); check(`${RC.name}: ${t.name} ${hard ? 'is too much for it, or for this driver' : 'can be finished'}`, hard || got.some(g => g.done), got); check(`${RC.name}: no overlap on ${t.name}`, deep[0] < 0.45, { deepestCm: f(deep[0]), what: deep[1] }); });
} else for (const t of L.LIST) if (!process.env.TRAIL || process.env.TRAIL === t.id) T(() => {
  const s = sim(-21, 0), c = s.c, r = rig(c); r.start(t.id); s.run(0.4); const home = c.ch.p.map(f), up = c.up() > 0.97 && c.grounded === 4 && !c.stuck(); let w = [0, ''];
  const o = drive(s, r, t, 0.7, 62, (c, n) => { if (process.env.TRAIL && n % 60 === 0) process.stderr.write(c.ch.p.map(v => v.toFixed(0)) + ' ' + r.i + ' | '); if (n % 10 === 0) { const q = sunk(c); if (q[0] > w[0]) w = q; } });
  check(t.name + ': starts level and clear', up && r.i >= 0, { at: home }); check(t.name + ': driven to the finish', o.done && r.result.cones === 0 && !r.result.helped, { ...o, cones: r.log.filter(l => l[0] === 'cone').map(l => l.slice(2)), split: r.log.filter(l => l[0] === 'gate').map(l => l[2]), par: t.par, metres: f(t.long) }); check('no overlap: ' + t.name, w[0] < 0.45, { deepestCm: f(w[0]), what: w[1] });
});
if (!RC && (!process.env.TRAIL || process.env.TRAIL === 'rules')) {
  T(() => { // what counts and what does not
    const kept = {}, s = sim(-21, 0), c = s.c, r = rig(c, kept), t = L.LIST[0], g = t.gates[0], put = (x, z, yaw) => { c.place(x, z, yaw, 0.2); r.recovered(); }, go = (sec, th = 0.7) => { for (let i = 0; i < sec * 60; i++) { c.in.throttle = th; c.in.steer = 0; c.update(1 / 60); r.update(1 / 60); } }, mid = (o, y = 0) => put(g.x + Math.cos(g.yaw + y) * o, g.z - Math.sin(g.yaw + y) * o, g.yaw);
    c.loose.all.find(p => p.name === 'mug'); r.start(t.id); r.helped = 0; put(g.x + Math.cos(g.yaw) * 14, g.z - Math.sin(g.yaw) * 14, g.yaw + PI); go(3); check('the wrong way through does not start it', !r.live && r.i === 0, r.i);
    r.start(t.id); go(3); check('the clock starts at the first gate', r.live && r.i === 1 && r.t > 0.3 && r.t < 3, f(r.t)); const h = r.helped; r.back(); c.update(1 / 60); check('going back puts it at the gate, and is counted', h === 0 && r.helped === 1 && hypot(c.ch.p[0] - g.x, c.ch.p[2] - g.z) < 3 && r.i === 1, c.ch.p.map(f)); go(0.6, 0); check('and it stands there', c.grounded === 4 && c.up() > 0.95, c.grounded);
    r.start(t.id); go(3); r.recovered(); check('a recovery costs the clean star', r.helped === 1, r.helped);
    r.start(t.id); const k = L.cones[1], q = k.home; c.place(q.x - 13, q.z, 0, 0.2); go(2); check('a cone hit falls and is counted once', r.down.has(k) && k.m[4] < 0.9 | hypot(k.x - q.x, k.z - q.z) > 1 && r.log.filter(l => l[0] === 'cone').length === r.down.size, { down: r.down.size, moved: f(hypot(k.x - q.x, k.z - q.z)) });
    c.place(-21, 40, 0, 0.2); c.loose.tidy(); go(0.5, 0); check('tidying stands it up again without giving the star back', !k.gone && k.m[4] > 0.99 && r.down.has(k), r.down.size);
    r.start(t.id); check('starting again clears the count', !r.down.size && !r.helped && r.i === 0 && !r.live && L.cones.filter(p => !p.off).length === t.gates.length * 2 - 2, L.cones.filter(p => !p.off).length); r.stop(); go(5, 0); check('driving freely, no cones are left about', L.cones.every(p => p.off && p.x > 9e3), L.cones.length);
  });
  T(() => { // stars and best times are kept
    const kept = {}, s = sim(-21, 0), c = s.c, r = rig(c, kept), t = L.LIST[0], run = (time, spoil) => { r.start(t.id); for (const g of t.gates) for (const o of [-1, 1]) { c.ch.p[0] = g.x + Math.cos(g.yaw) * o; c.ch.p[1] = g.y + 4; c.ch.p[2] = g.z - Math.sin(g.yaw) * o; r.update(o < 0 && r.live ? time / (t.gates.length - 1) : 0); if (r.i === 2 && o > 0 && spoil) r.recovered(); } return { ...r.marks(t.id) }; };
    const a = run(80, true); check('a slow, helped run earns the finish only', a.done && !a.clean && !a.quick && abs(a.best - 80) < 0.1, a); const b = run(60, false); check('a slow, clean run adds the clean star', b.clean && !b.quick && abs(b.best - 60) < 0.1 && r.result.was === a.best, b); const d = run(20, true); check('a quick run adds the last star and keeps the rest', d.clean && d.quick && abs(d.best - 20) < 0.1, d); const e = run(70, true); check('a worse run takes nothing away', e.clean && e.quick && e.best === d.best && !r.result.best, e); check('kept for next time', rig(c, JSON.parse(JSON.stringify(kept))).marks(t.id).best === d.best, kept.trails);
  });
  // each of the eight things to try can be done by driving
  const can = (id, x, z, yaw, top, sec, act) => T(() => { const kept = {}, s = sim(x, z, yaw, top, 0.5), c = s.c, r = rig(c, kept); W.events.key = () => r.key(); W.events.lamp = () => r.lamp(); let n = 0; const early = !!kept.tries?.[id]; for (; n < sec * 60 && !kept.tries?.[id]; n++) { Object.assign(c.in, { throttle: 0, steer: 0, brake: 0, high: false }); act(c, n / 60); c.update(1 / 60); r.update(1 / 60); } check('can be done: ' + L.TRY.find(t => t.id === id).name, !early && kept.tries?.[id], { seconds: f(n / 60), at: c.ch.p.map(f), on: c.wheels.map(w => w.on), others: Object.keys(kept.tries || {}) }); });
  const aim = (c, x, z, th) => { const p = c.ch.p, e = wrap(atan2(-(z - p[2]), x - p[0]) - c.yaw()); c.in.steer = max(-1, min(1, e * 2.6)); c.in.throttle = th; };
  let way = -1; can('level', -50, 38.5, PI / 2, 200, 40, c => { const a = c.loose.saw.a, off = c.ch.p[2] - W.SAW.z; if (off > 9) way = -1; else if (abs(a) > 0.19 && sign(a) === -sign(-way)) way = -way; aim(c, -50, c.ch.p[2] - 20, 0); c.in.throttle = off > 9 ? 0.6 : -way * 0.35; if (way > 0) c.in.steer *= -1; });
  can('typist', -24, -24, 0, 200, 40, (c, t) => { const k = Math.floor(t / 6) % 2; aim(c, k ? c.ch.p[0] + 30 : c.ch.p[0] + 30, -24, k ? -0.7 : 0.7); if (k) c.in.steer = 0; });
  can('lamp', -46.4, -6, PI / 2, 200, 8, c => aim(c, -46.4, c.ch.p[2] - 20, 0.45));
  can('mug', 60, 20, 0.37, 200, 12, c => { c.in.high = true; c.in.throttle = 1; });
  can('books', -124.6, 100, PI / 2, -20, 25, c => { c.in.throttle = c.ch.p[0] < -139 ? 0 : 0.9; c.in.steer = max(-1, min(1, wrap(PI / 2 + 0.8 - c.yaw()) * 2.6)); });
  can('land', -10, 38, -PI / 2, 200, 8, (c, t) => { if (c.ch.p[1] > 0) c.in.throttle = 0.35; });
  can('rock', 186, -158, PI, 0, 6, c => { c.in.brake = 1; });
  can('splash', 190, -93, PI, -40, 8, c => { aim(c, c.ch.p[0] - 20, -93, 1); c.in.high = true; });
}
done();
