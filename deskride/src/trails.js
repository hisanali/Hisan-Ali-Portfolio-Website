// Trails, the cones that mark their gates, and a few things to try while driving freely. No pictures here: gates.js draws this, and the
// tests drive it without a browser. Like floor.js it is handed world.js, so that the first download stays a single file.
export function layout({ FLOOR: F, free, heightAt, props, put }) {
const { sin, cos, abs, max, min, hypot, PI } = Math, N = PI / 2, S = -PI / 2, W = PI, E = 0; // which way a gate is driven: N is towards the window

// ---- gates: x, z, the way through, then below which height to look for the ground (the desk top is 0, the floor -74), and half the width if not 9
const LIST = [
  { id: 'desk', name: 'Desk lap', where: 'Keycaps, round the mouse, ruler ramp', from: [-28, 0, E], par: 30, gates: [[-12, 0, E], [58, -12, E], [50, 28, W], [-14, 28, W], [-12, 0, E]] },
  { id: 'night', name: 'Night shift', where: 'See-saw, under the monitor, across the keys', from: [-50, 41, N], par: 25, gates: [[-50, 30, N], [-50, -7, N], [29, -28, -0.7, 5, 8.5], [-27, -12, W]] },
  { id: 'down', name: 'The long way down', where: 'Plank, stool and books to the floor', from: [64, 32, E], par: 25, gates: [[78, 32, E], [211, 46, S, -30], [190, 106, W, -40], [146, 106, W, -50], [78, 106, W, -50]] },
  { id: 'dark', name: 'Lights on', where: 'In the dark under the desk', from: [2, 62, N, -50], lights: true, par: 18, gates: [[2, 46, N, -50], [2, 6, N, -50], [26, -22, E, -50, 9], [54, 18, S, -50], [28, 46, W, -50]] },
  { id: 'wash', name: 'Laundry day', where: 'Clothes, trainers and the rug', from: [-47, 186, S, -50], par: 56, gates: [[-47, 199, S, -50], [-88, 249, W, -50], [-112, 280, S, -50], [-73, 314.5, E, -50], [-12, 314, E, -50], [60, 250, 0.6, -50], [45, 172, N, -50]] },
  { id: 'shelf', name: 'Top shelf', where: 'Up the bookcase and over', from: [-124.6, 291, N, -50], par: 28, gates: [[-124.6, 278, N, -50, 8.5], [-127.5, 158, N, -30, 8.5], [-127.5, 60, N, -30, 8.5], [-124.6, -30, N, -72.9, 10.5]] },
  { id: 'rocks', name: 'Balcony rocks', where: 'Out of the door and over the boulders', from: [207, -34, N, -50], par: 45, gates: [[209, -46, N, -50], [212, -80, N, -50], [214, -99, N, -50], [199, -160, W, -50], [112, -162, W, -50]] },
  { id: 'climb', name: 'Back to the top', where: 'Up the drawers to the desk', from: [-41, 203, N, -50], par: 25, gates: [[-41, 190, N, -50], [-41, 115, N, -34, 10.5], [-41, 88, N, -16, 10.5], [-41, 39, N]] },
];
for (const t of LIST) { t.gates = t.gates.map(([x, z, yaw, top = 9, half = top < 0 ? 10 : 9]) => { const q = [-1, 1].map(s => { const X = x + sin(yaw) * half * s, Z = z + cos(yaw) * half * s; return [X, heightAt(X, Z, top), Z]; }); return { x, z, yaw, half, y: (q[0][1] + q[1][1]) / 2, posts: q }; });
  let l = 0; t.gates.forEach((g, i) => { if (i) l += hypot(g.x - t.gates[i - 1].x, g.z - t.gates[i - 1].z, g.y - t.gates[i - 1].y); }); t.long = l / 100; }

// ---- the cones: hollow plastic on a heavy square foot, 4.6 cm high, so they rock, tip and can be sent flying
const CONE = { a: 1.55, foot: 0.34, r: 1.2, tip: 0.36, h: 4.6 }, k = (CONE.r - CONE.tip) / (CONE.h - CONE.foot), nk = 1 / hypot(1, k);
const sdf = (s, x, y, z) => { const q = hypot(x, z), b = CONE.foot / 2, A = max(abs(x), abs(z)) - CONE.a, B = abs(y - b) - b, d = hypot(max(A, 0), max(B, 0)) + min(max(A, B), 0); return min(d, max((q - CONE.r + (y - CONE.foot) * k) * nk, y - CONE.h, -y)); };
const pts = []; for (const i of [-1, 1]) for (const j of [-1, 1]) pts.push([i * 1.5, 0, j * 1.5], [i * 1.5, CONE.foot, j * 1.5]); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; pts.push([cos(a) * CONE.tip, CONE.h, sin(a) * CONE.tip], [cos(a) * 0.8, 2.4, sin(a) * 0.8]); }
const most = max(...LIST.map(t => t.gates.length)) * 2, cones = Array.from({ length: most }, (_, i) => { const p = put('cone', { sdf, bx: 1.7, h: 3.7, bz: 1.7 }, 1e4, F, 1e4, { mu: 0.7, name: 'cone', reach: 4.9 }), m = 13; p.look = { cone: i }; p.late = 0; p.off = true; return free(p, m, [32, 17, 32], [0, 1, 0], pts, 0.75); });

// ---- things to try, in any order, while just driving about
const TRY = [
  { id: 'level', name: 'See-saw', what: 'Rock the clipboard both ways three times without driving off' },
  { id: 'typist', name: 'Touch typist', what: 'Type 30 keys without leaving the keyboard' },
  { id: 'lamp', name: 'Lights out', what: 'Work the desk lamp with a tyre' },
  { id: 'mug', name: 'Coffee break', what: 'Tip the mug over' },
  { id: 'books', name: 'Bookworm', what: 'Topple three of the paperbacks' },
  { id: 'land', name: 'Soft landing', what: 'Drop from the desk to the floor and end up on your wheels' },
  { id: 'rock', name: 'King of the rocks', what: 'Stand still on a boulder with every tyre off the gravel' },
  { id: 'splash', name: 'Splash', what: 'Cross the puddle flat out in high gear' },
];
return { LIST, TRY, cones, CONE, floor: F };
}

const { abs, cos, hypot, max, sign, sin } = Math;
export class Trails {
  // say(what, detail): start, gate, cone, finish, try. store: read() and write(object).
  constructor(phys, L, { say, store }) {
    Object.assign(this, { phys, L, say, store, trail: null, i: 0, t: 0, live: false, done: false, down: new Set(), helped: 0, tried: {} }); this.kept = store.read() || {}; this.kept.trails ??= {}; this.kept.tries ??= {};
    const { loose } = phys; loose.add(L.cones); for (const p of L.cones) loose.lose(p); this.keys = 0; this.quiet = 0; this.level = 0; this.still = 0; this.fell = null; this.last = null; this.puddle = 0;
  }
  // Set out the cones of one trail and put the truck in front of its first gate
  start(id) {
    const t = this.L.LIST.find(t => t.id === id), { loose } = this.phys; this.clear(); this.trail = t; this.i = 0; this.t = 0; this.live = this.done = false; this.helped = 0; this.down.clear(); this.point = null; this.back(); loose.tidy();
    let n = 0, at = []; t.gates.forEach((g, i) => { g.cones = g.posts.map(([x, y, z]) => { const was = at.find(p => hypot(p.home.x - x, p.home.y - y, p.home.z - z) < 0.5); if (was) return was; const p = this.L.cones[n++], c = cos(g.yaw), s = sin(g.yaw); p.off = false; p.home = { m: [c, 0, s, 0, 1, 0, -s, 0, c], x, y: y + 0.004, z }; loose.home(p); at.push(p); return p; }); });
    this.last = null; this.say('start', t);
  }
  clear() { for (const p of this.L.cones) { p.off = true; this.phys.loose.lose(p); } }
  stop() { this.clear(); this.trail = null; this.live = this.done = false; }
  get gate() { return this.trail && !this.done ? this.trail.gates[this.i] : null; }
  // Back to the last gate passed, or to the start
  back() {
    const t = this.trail, p = this.phys; if (!t) return; if (!this.point) { const [x, z, yaw, top = 200] = t.from; p.place(x, z, yaw, 0.5, top); } else { p.bodies.forEach((b, i) => { b.p = [...this.point[i].p]; b.q = [...this.point[i].q]; b.v.fill(0); b.w.fill(0); b.p[1] += 0.4; b.update(); }); p.calm(); }
    this.last = this.fell = null; if (this.live) this.helped++;
  }
  recovered() { if (this.live) this.helped++; this.last = this.fell = null; }
  get book() { const id = this.phys.V.id; return id === 'crawler' ? this.kept.trails : (this.kept.rc ??= {})[id] ??= {}; } // each RC keeps its own times
  marks(id) { return this.book[id] || { best: 0, done: false, clean: false, quick: false }; }
  update(dt) { this.free(dt); const g = this.gate, p = this.phys.ch.p, h = p[1] - this.phys.V.G.cg[1] + 3.85; if (!g) return; // however tall it stands, the same height over the ground counts
    if (this.live) this.t += dt;
    for (const c of this.L.cones) if (!c.off && !this.down.has(c) && (c.gone || c.m[4] < 0.82 || hypot(c.x - c.home.x, c.z - c.home.z) > 1)) { this.down.add(c); this.say('cone', c); }
    // through the gate: the middle of the truck crosses the line between the cones, going the right way
    const dx = p[0] - g.x, dz = p[2] - g.z, along = dx * cos(g.yaw) - dz * sin(g.yaw), side = dx * sin(g.yaw) + dz * cos(g.yaw), was = this.last; this.last = along;
    if (was === null || was >= 0 || along < 0 || abs(along - was) > 8 || abs(side) > g.half || h < g.y || h > g.y + 11) return;
    this.last = null; this.point = this.phys.bodies.map(b => ({ p: [...b.p], q: [...b.q] })); if (!this.i) this.live = true; this.i++;
    if (this.i < this.trail.gates.length) return this.say('gate', g);
    this.live = false; this.done = true; const t = this.trail, m = { ...this.marks(t.id) }, r = { trail: t, time: this.t, cones: this.down.size, helped: this.helped, clean: !this.down.size && !this.helped, quick: this.t <= t.par, best: !m.best || this.t < m.best, was: m.best };
    m.done = true; m.clean ||= r.clean; m.quick ||= r.quick; if (r.best) m.best = +this.t.toFixed(2); this.book[t.id] = m; this.store.write(this.kept); this.result = r; this.say('gate', g); this.say('finish', r);
  }
  // ---- watched all the time
  tryDone(id) { if (this.kept.tries[id]) return; this.kept.tries[id] = true; this.store.write(this.kept); this.say('try', this.L.TRY.find(t => t.id === id)); }
  key() { this.keys++; this.quiet = 0; if (this.keys >= 30) this.tryDone('typist'); }
  lamp() { this.tryDone('lamp'); }
  free(dt) {
    const d = this.phys, w = d.wheels, all = f => w.every(f), v = hypot(...d.ch.v), k = this.kept.tries, p = d.ch.p; this.find ??= n => d.loose.all.filter(p => p.name === n);
    if (w.some(q => q.on === 'keyboard')) this.quiet = 0; else if ((this.quiet += dt) > 2) this.keys = 0;
    if (!k.level) { const a = d.loose.saw.a; if (!w.some(q => q.on === 'clipboard') || w.some(q => q.touch && q.on !== 'clipboard')) this.level = this.side = 0; else if (abs(a) > 0.15 && sign(a) !== this.side) { this.side = sign(a); if (++this.level > 5) this.tryDone('level'); } }
    if (!k.mug && this.find('mug').some(m => m.m[4] < 0.4 && !m.gone)) this.tryDone('mug');
    if (!k.books) { const b = this.find('paperback'); if (b.filter(q => abs(q.m[4]) < 0.5).length > 2) this.tryDone('books'); }
    if (!k.rock) { this.still = d.grounded === 4 && v < 1.5 && d.up() > 0.7 && all(q => q.on === 'rock') ? this.still + dt : 0; if (this.still > 0.7) this.tryDone('rock'); }
    if (!k.splash) { this.puddle = max(0, this.puddle + (d.in.high && v > 45 && w.some(q => q.touch && q.on === 'puddle') ? dt : -dt / 3)); if (this.puddle > 0.2) this.tryDone('splash'); }
    if (!k.land) { if (d.grounded && p[1] > 0) this.fell = { t: 0, v: 0 }; else if (this.fell) { this.fell.v = max(this.fell.v, -d.ch.v[1]); if (d.grounded && p[1] > this.L.floor + 14 && p[1] < -16) this.fell = null; else if (d.grounded === 4 && d.up() > 0.8 && p[1] < this.L.floor + 6 && (this.fell.t += dt) > 0.8) { if (this.fell.v > 200) this.tryDone('land'); this.fell = null; } } }
  }
}
