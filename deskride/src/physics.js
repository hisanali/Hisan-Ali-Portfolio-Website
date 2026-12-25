// The crawler as a mechanism. Three rigid bodies (chassis and two solid axles) are held together only by
// eight suspension links, exactly as on the real thing: four per axle leave it free to rise and to tilt.
// Other vehicles are the same machinery with other numbers; those with independent suspension have a hub at each corner in
// place of the axles, held by two wishbones and a toe link.
// Tyres are carcasses of springy tread points that stick, stretch and slip one by one.
// Units: centimetre, gram, second (so forces are dynes; 1 N = 100,000).
import { ceiling, near, ground, heightAt, DESK, FLOOR, plain, areaAt, START, keyboard, late, pedal, propDist, props, walls } from './world.js';
import { Body, grad, N, touchDist } from './body.js';
import { Loose } from './loose.js';
import { AXLE, cell, corners, drum, feel, SHELL, solid, wrap } from './skin.js';
const { sqrt, cos, sin, abs, max, min, atan2, PI, sign } = Math;
const hypot = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot guards against overflow and is many times slower
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// ---- vehicle layout, in a frame whose floor is y = 0 with the truck at rest on its springs
export const G = {
  R: 2.62, W: 2.0, wheelX: 5.3, axleY: 2.5, pinZ: 2.42, wheelZ: 3.6, cg: [0.1, 3.85, 0],
  // links: [axle point, chassis point] for the front; the rear is the mirror image
  lower: [[4.75, 2.12, 1.5], [0.75, 3.05, 0.86]], upper: [[4.95, 3.42, 0.4], [1.35, 4.02, 1.18]],
  shock: [[5.0, 2.62, 1.7], [4.35, 5.72, 1.48]],
  armX: 1.05, armIn: -0.12, maxSteer: 0.62, rise: 3.45,
};
const NA = 48, NR = 4; // tread points round a tyre, and rows of them across it
const BOARDS = 0.6; // grip of the varnished floor; the desk's is 0.92
const dull = v => v < 25 ? 1 : max(0.15, 1 - (v - 25) / 120); // a hard knock is mostly swallowed: what springs back fast springs back weakly
export const DT = 1 / 1440; const SCAN = 12;
export const GEARS = { low: { top: 8.8, stall: 1.6e6, inertia: 900 }, high: { top: 29, stall: 0.66e6, inertia: 260 } };

// Right wheel angle from left: the tie rod keeps its length between the two steering arms.
export function tieAngle(dl, g = G) { // solves |armR - armL| = TIE by Newton; positive steers left
  const G = g, TIE = 2 * (G.pinZ - G.armIn), lx = G.armX * cos(dl) + G.armIn * sin(dl) , lz = -G.pinZ - G.armX * sin(dl) + G.armIn * cos(dl); let d = dl;
  for (let i = 0; i < 5; i++) { const f = e => { const x = G.armX * cos(e) - G.armIn * sin(e), z = G.pinZ - G.armX * sin(e) - G.armIn * cos(e); return hypot(x - lx, z - lz) - TIE; }, a = f(d), b = f(d + 1e-4); d -= clamp(a * 1e-4 / ((b - a) || 1e-9), -0.2, 0.2); } return d;
}

// Points on the body, bumpers, cage and underside that can touch things: [body, x, y, z]. Slippery hard plastic.
const HULL = [[0, 1.87, 9.6, 3]]; // the snorkel, then everything in pairs
for (const z of [-1, 1]) {
  for (const [x, y, w] of [[8.55, 4.35, 1.5], [8.45, 4.35, 2.5], [8.4, 5.05, 1.5], [7.7, 6.35, 3.1], [5.3, 6.6, 3.35], [2.3, 6.95, 3.15], [1.35, 9.2, 2.35], [-1.0, 9.45, 2.4], [-2.4, 9.3, 2.4], [-5.2, 7.6, 2.6], [-7.6, 6.5, 2.9], [-7.95, 4.6, 2.4], [2.0, 3.72, 3.25], [0.7, 3.72, 3.4], [-0.7, 3.72, 3.4], [-2.0, 3.72, 3.25], [2.2, 5.4, 3.35], [0, 5.4, 3.35], [-2.2, 5.4, 3.35], [-5.3, 6.5, 3.35], [7.8, 5.45, 4.1], [-7.75, 5.4, 4.1], [9.1, 4.45, 1.8], [-7.15, 8.45, 0.95], [-6.2, 8.45, 1.9], [0, 10, 1.6], [1.7, 9.78, 1.9]]) HULL.push([0, x, y, z * w]);
  for (const x of [3.2, 1.6, 0, -1.6, -3.2]) HULL.push([0, x, 3.05, z * 0.75]);
  for (const s of [1, 2]) HULL.push([s, 0, -0.95, z * 0.35], [s, 0.8, -0.5, z * 0.35], [s, -0.8, -0.5, z * 0.35], [s, 0, -0.42, z * 1.5]);
}

// Everything that makes it this vehicle and not another. Masses in grams with moments of inertia; two axles, or four hubs.
export const CRAWLER = {
  id: 'crawler', name: 'crawler', G, ch: [186, [900, 3500, 3300]], ax: [[80, [680, 760, 110]], [76, [660, 740, 105]]], wheel: 98, reach: [11, 10.6, 6.6, 4.8, 2.6],
  free: [4.98, 3.78], top: [4.2, 3.78], bump: 2.3, ks: [26000, 84000], cb: 1300, cr: 1900, // shock: free length, longest it can be, rate front and rear (soft nose, firmer tail), bump stop, bump and rebound damping
  tuck: [1.8, 2.75, 0.7], servo: 5.2, gears: GEARS, hold: [2.6e6, 0.34e6, 15000], shaft: [9.2e6, 0.9e6, 23000], lock: [0.44e6, 0.405e6, 11500],
  rows: [[-0.86, 2.4], [-0.42, 2.6], [0.42, 2.6], [0.86, 2.4]], tyre: [74000, 330, 62000, 95], grip: 1, slide: 0.86, side: [0.95, [[2.1, 14], [1.4, 9], [0.7, 5]]], drum: [2.3, 0.93],
  hull: HULL, shell: SHELL, axle: AXLE, corners, box: [-8.6, 9.3, -1.1, 6.4, -4.4, 4.4], axBox: [-1, 1.2, -1, 1.6, -2.1, 2.1], lens: 1, tall: 6.2,
};
const own = (b, i) => c => { c.b = b; c.at = (l, o) => b.out(l, o); c.world = 1; c.K = i ? 2.4e6 : 4.5e6; c.D = i ? 3500 : 8000; return c; }; // a patch of skin and the body it is on
export class Crawler {
  constructor(V = CRAWLER) {
    this.in = { throttle: 0, steer: 0, brake: 0, high: false }; this.fit(V); this.loose = new Loose(this); keyboard.lift(); pedal.lift(); this.scrape = 0; this.acc = 0; this.time = 0; this.air = 0; this.safe = { ...START, t: 0 }; this.mark = 0; this.place(START.x, START.z, START.yaw);
  }
  // Become vehicle V, all of it: bodies, links, springs, tyres, motor and skin. Each is made once and kept, as its picture holds on to its parts.
  fit(V) { Object.assign(this, this.kit(V)); }
  kit(V) { const all = this.kits ??= new Map(); if (!all.has(V)) { const k = Object.create(Crawler.prototype); k.make(V); all.set(V, k); } return all.get(V); }
  make(V) {
    this.V = V; const G = this.G = V.G, hubs = !!V.hubs, mk = ([m, I]) => new Body(m, [...I]);
    this.ch = mk(V.ch); this.ax = hubs ? [0, 1, 2, 3].map(i => mk(V.hubs[i >> 1])) : V.ax.map(mk); this.bodies = [this.ch, ...this.ax];
    this.links = []; this.shocks = []; this.arms = [];
    const rod = (kind, e, z, ax, a, c) => { const l = { kind, end: e, side: z, ax, a, c, len: hypot(a[0] + ax.at[0] - c[0] - G.cg[0], a[1] + ax.at[1] - c[1] - G.cg[1], a[2] + ax.at[2] - c[2]), P: 0, A: [0, 0, 0], C: [0, 0, 0], ra: [0, 0, 0], rc: [0, 0, 0], n: [0, 0, 0], k: 0, b: 0 }; this.links.push(l); return l; };
    if (hubs) this.hang = V.top.map(top => { const { lower: [A, C], shock: [S, k, off] } = V.arm, r = hypot(A[1] - C[1], A[2] - C[2]); let a = atan2(A[1] - C[1], A[2] - C[2]); for (; a > -1.3; a -= 0.005) { const y = C[1] + r * sin(a) * k, z = C[2] + r * cos(a) * k; if (hypot(S[0] - A[0] - off, S[1] - y, S[2] - z) > top + 0.08) break; } return C[1] + r * sin(a) + G.axleY - A[1]; }); // how low a hub can hang with its shock at full stretch
    if (hubs) this.ax.forEach((ax, i) => { // front right as given, the other three its mirror images
      const e = i >> 1, s = e ? -1 : 1, z = i & 1 ? 1 : -1, H = V.arm, at = ax.at = [s * G.wheelX, G.axleY, z * G.wheelZ], A = q => [s * q[0] - at[0], q[1] - at[1], z * q[2] - at[2]], C = q => [s * q[0] - G.cg[0], q[1] - G.cg[1], z * q[2]];
      for (const k of ['lower', 'upper']) for (const w of [1, -1]) rod(k, e, z, ax, A(H[k][0]), C([H[k][1][0] + w * H[k][2], H[k][1][1], H[k][1][2]]));
      const t = rod('toe', e, z, ax, A(H.toe[0]), C(H.toe[1])); if (!e) t.rack = t.c[2];
      this.shocks.push({ end: e, side: z, ax, a: A(H.lower[0]), i: C(H.lower[1]), k: H.shock[1], off: s * H.shock[2], c: C(H.shock[0]), A: [0, 0, 0], C: [0, 0, 0], len: V.free[e], load: 0 });
    });
    else for (const e of [0, 1]) { const s = e ? -1 : 1, ax = this.ax[e]; ax.at = [s * G.wheelX, G.axleY, 0];
      for (const [kind, L] of [['lower', G.lower], ['upper', G.upper]]) for (const z of [-1, 1]) {
        const l = rod(kind, e, z, ax, [s * L[0][0] - s * G.wheelX, L[0][1] - G.axleY, z * L[0][2]], [s * L[1][0] - G.cg[0], L[1][1] - G.cg[1], z * L[1][2]]); l.len = hypot(s * (L[0][0] - L[1][0]), L[0][1] - L[1][1], L[0][2] - L[1][2]);
      }
      for (const z of [-1, 1]) this.shocks.push({ end: e, side: z, ax, a: [s * G.shock[0][0] - s * G.wheelX, G.shock[0][1] - G.axleY, z * G.shock[0][2]], c: [s * G.shock[1][0] - G.cg[0], G.shock[1][1] - G.cg[1], z * G.shock[1][2]], A: [0, 0, 0], C: [0, 0, 0], len: 3.1, load: 0 });
    }
    this.wheels = [0, 1, 2, 3].map(i => ({ i, end: i >> 1, side: i & 1 ? 1 : -1, ax: this.ax[hubs ? i : i >> 1], ang: i * 0.1, w: 0, steer: 0, c: [0, 0, 0], a: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0], load: 0, slip: 0, touch: 0, torque: 0, mu: 0, drag: 0, on: '', near: [], hot: Array.from({ length: NA }, () => []), stick: new Uint8Array(NA * NR), an: new Float64Array(NA * NR * 3), flat: [[0, 1, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0]], I: V.wheel }));
    this.hullNear = this.bodies.map(() => []); this.hullTop = this.bodies.map(() => 1); this.dress();
    this.diffs = [{ twist: 0, gap: 0 }, { twist: 0, gap: 0 }]; this.drive = { ang: 0, w: 0, torque: 0, ratio: 0 }; this.steer = 0; this.gearI = undefined; this.trail = [null, null]; this.dl0 = null; this.over = 0;
    this.ch.at = G.cg; for (const b of this.bodies) for (let i = 0; i < 3; i++) b.p[i] = b.at[i]; for (const b of this.bodies) b.update(); for (const l of this.links) { l.ax.out(l.a, l.A); this.ch.out(l.c, l.C); } for (const s of this.shocks) { s.A = [0, 0, 0]; s.C = [0, 1, 0]; }
  }
  // Change vehicle where it stands: the new one drops in from just above.
  swap(V) { const p = this.ch.p, y = p[1], up = abs(this.ch.R[3]) < 0.9 && this.up() > 0.2, yaw = up ? this.yaw() : this.safe.yaw, x = p[0], z = p[2]; this.fit(V); this.gearI = undefined; this.trail = [null, null]; this.place(x, z, yaw, 0.9, y + 5); if (this.stuck()) this.recover(); }
  // Its bodywork alone: done again when parts are fitted to it or taken off.
  clad() { const V = this.V; this.skin[0] = V.skin[0].map(c => own(this.ch, 0)(cell(c.pts))); this.solids[0] = solid(this.ch, V.shell, 0, V.reach[1]); this.hull = V.hull.map(([b, x, y, z]) => ({ b: this.bodies[b], l: b ? [x, y, z] : [x - this.G.cg[0], y - this.G.cg[1], z], on: 0, an: [0, 0, 0] })); }
  // The truck's skin, and the solid shapes that loose things feel when they meet it.
  dress() {
    const V = this.V;
    const SKIN = V.skin ??= [wrap((x, y, z) => V.shell(0, x, y, z), V.box, 0.36, 1).concat(V.points ? V.points().map(p => cell(p)) : V.corners()), ...[0, 1].map(e => wrap((x, y, z) => V.axle({ e }, x, y, z), V.axBox, 0.3, 0.8))], hub = !!V.hubs, side = i => hub && !(i & 1) ? -1 : 1; // worked out once and shared
    this.skin = this.bodies.map((b, i) => i ? SKIN[i && (hub ? 1 + (i - 1 >> 1) : i)].map(c => own(b, i)(cell(side(i - 1) < 0 && i ? c.pts.map(([x, y, z]) => [x, y, -z]) : c.pts))) : 0); this.felt = this.bodies.map(() => []); this.solids = [0, ...this.ax.map((b, i) => solid(b, V.axle, { e: hub ? i >> 1 : i, z: side(i) }, V.reach[4]))]; this.clad();
    for (const w of this.wheels) { // sidewalls; the tread is a finer matter and looks after itself
      const i = 1 + (hub ? w.i : w.end), [Z, rings] = V.side, at = (l, o) => { const u = w.up, f = w.fwd, a = w.a, c = w.c; for (let k = 0; k < 3; k++) o[k] = c[k] + f[k] * l[0] + u[k] * l[1] + a[k] * l[2]; return o; };
      for (const s of [-Z, Z]) for (const [r, n] of rings) for (let k = 0; k < n; k++) this.skin[i].push(Object.assign(own(w.ax, i)(cell([0, 1, 2].map(j => { const a = (k + j / 3) / n * 2 * PI; return [cos(a) * r, sin(a) * r, s]; }))), { at }));
      const d = solid(w.ax, V.tread ??= drum(...V.drum), 0, hypot(...V.drum) + 0.12, true); d.m = new Float64Array(9); d.w = w; this.solids.push(d);
    }
    // wishbones and long links are there to be met as well: each a flat bar between its two ends
    if (V.bar) for (const [i, ax] of this.ax.entries()) for (const z of hub ? [side(i)] : [-1, 1]) for (const kind of hub ? ['lower', 'upper'] : ['lower']) {
      const L = this.links.filter(l => l.ax === ax && l.kind === kind && l.side === z), f = { L, c: [0, 0, 0], a: [0, 0, 1], up: [0, 1, 0], fwd: [1, 0, 0] }, len = this.lie(f) / 2, w = V.bar, n = 1 + Math.round(len / 0.45); this.arms.push(f);
      const at = (l, o) => { for (let k = 0; k < 3; k++) o[k] = f.c[k] + f.fwd[k] * l[0] + f.up[k] * l[1] + f.a[k] * l[2]; return o; };
      for (let k = 0; k <= n; k++) { const x = (k / n * 2 - 1) * len * 0.92, W = L.length > 1 ? w[1] * (x / len + 1) / 2 : 0; this.skin[i + 1].push(Object.assign(own(ax, i + 1)(cell([[x, -w[0], W], [x, -w[0], -W], [x, w[0], W], [x, w[0], -W]])), { at })); }
      const d = solid(ax, (s, x, y, z) => { const W = L.length > 1 ? w[1] * clamp((x / len + 1) / 2, 0, 1) : 0, p = max(0, abs(x) - len), q = max(0, abs(z) - W); return hypot(p, y, q) - w[0]; }, 0, len + w[1], true); d.m = new Float64Array(9); d.w = f; this.solids.push(d);
    }
  }
  // Where such a bar lies now: from its outer end (-x) to its inner one, or midway between its inner two.
  lie(f) {
    const [l, m = l] = f.L, a = l.ax.out(l.a, l.A), c = this.ch.out(l.c, l.C), d = m === l ? c : this.ch.out(m.c, m.C), x = f.fwd, u = f.up, R = this.ch.R; for (let i = 0; i < 3; i++) { const b = (c[i] + d[i]) / 2; x[i] = b - a[i]; f.c[i] = (a[i] + b) / 2; u[i] = R[i * 3 + 1]; }
    const n = hypot(...x); for (let i = 0; i < 3; i++) x[i] /= n; const k = dot(u, x); for (let i = 0; i < 3; i++) u[i] -= k * x[i]; const q = hypot(...u); for (let i = 0; i < 3; i++) u[i] /= q; cross(x, u, f.a); return n;
  }
  // A few times a frame: what is near, and which patches of skin are about to touch it.
  scan(n) {
    const { G, V } = this, ROWS = V.rows, [far, , low0, farAx, lowAx] = V.reach, span = n * DT, quick = l => { let v = 0; for (const p of l) if (p.body) v = max(v, p.free ? hypot(...p.body.v) + hypot(...p.body.w) * p.reach : 40); return v; };
    // round each tyre, which sectors have something close by, and what
    for (const w of this.wheels) {
      w.up = cross(w.a, w.fwd, w.up); near(...w.c, G.R + 1.6, w.near); const { c, a, fwd: f, up: u, near: list, hot } = w, m = 0.36 + (hypot(...w.ax.v) + hypot(...w.ax.w) * (G.wheelZ + 1) + quick(list)) * span, floor = ground(c[0], c[1], c[2]) < G.R + m;
      for (let j = 0; j < NA; j++) { const o = hot[j]; o.length = 0; o.on = false; if (!floor && !list.length) continue; const S = SI[j], C = CO[j];
        for (let k = 0; k < NR; k++) { const s = ROWS[k][0], r = ROWS[k][1], x = c[0] + (f[0] * S + u[0] * C) * r + a[0] * s, y = c[1] + (f[1] * S + u[1] * C) * r + a[1] * s, z = c[2] + (f[2] * S + u[2] * C) * r + a[2] * s; if (floor && !o.on && ground(x, y, z) < m) o.on = true; for (const p of list) { const X = x - p.x, Y = y - p.y, Z = z - p.z, q = p.reach + m; if (X * X + Y * Y + Z * Z < q * q && !o.includes(p) && touchDist(p, x, y, z) < m) { o.push(p); o.on = true; } } } }
    }
    this.bodies.forEach((b, i) => { const R = i ? farAx : far, list = near(...b.p, R, this.hullNear[i]), base = plain(...b.p, R), top = this.hullTop[i] = ceiling(list, base + 0.6) + 0.3, low = b.p[1] - (i ? lowAx : low0); feel(this.skin[i], this.felt[i], list, 0.12 + (hypot(...b.v) + hypot(...b.w) * (i ? 3 : 8) + quick(list)) * span, touchDist, top > low); });
    for (const f of this.arms) this.lie(f); for (const s of this.solids) { const w = s.w, m = s.m; if (w) for (let i = 0; i < 3; i++) { m[i * 3] = w.fwd[i]; m[i * 3 + 1] = w.up[i]; m[i * 3 + 2] = w.a[i]; } }
    this.loose.scan(n);
  }
  // Set down upright at x, z facing yaw, with its springs already carrying it.
  floor(x, z, yaw, enough = 99, top = 200) { // how high it must stand to clear what is there, and how low the ground under it goes
    const c = cos(yaw), s = sin(yaw); let y = -Infinity, lo = Infinity;
    for (const u of [-7.5, -6.4, -5.3, -4.2, -2.5, 0, 2.5, 4.2, 5.3, 6.4, 7.5]) for (const v of [-4.2, -3.4, -2.5, 0, 2.5, 3.4, 4.2]) { if (y > enough) return y; const h = heightAt(x + u * c + v * s, z - u * s + v * c, top); lo = min(lo, h); y = max(y, abs(u) > 2.6 && abs(v) > 2 ? h : h - (this.V.belly ?? 1.4)); }
    this.low = lo; return y;
  }
  place(x, z, yaw, lift = 0, top = 200) {
    const G = this.G, at = this.floor(x, z, yaw, 99, top); if (!Number.isFinite(at) || walls(x, z) < 1 && x !== START.x) return this.place(START.x, START.z, START.yaw, 0.6); // no ground there at all, inside a wall say
    const c = cos(yaw), s = sin(yaw), y = at + lift; this.base = y;
    const set = (b, l) => { b.p[0] = x + l[0] * c + l[2] * s; b.p[1] = y + l[1]; b.p[2] = z - l[0] * s + l[2] * c; b.q[0] = b.q[2] = 0; b.q[1] = sin(yaw / 2); b.q[3] = cos(yaw / 2); b.v.fill(0); b.w.fill(0); b.update(); };
    set(this.ch, G.cg); for (const b of this.ax) set(b, b.at); for (const l of this.links) if (l.rack !== undefined) l.c[2] = l.rack;
    this.calm();
  }
  calm() { // forget every touch, turn and strain
    this.drive.w = 0; this.drive.ang = 0; for (const d of this.diffs) d.twist = d.gap = 0; for (const w of this.wheels) { w.w = 0; w.ang = 0; w.stick.fill(0); w.ax.out([0, 0, this.V.hubs ? 0 : w.side * this.G.wheelZ], w.c); const R = w.ax.R; w.fwd = [R[0], R[3], R[6]]; w.a = [R[2], R[5], R[8]]; w.up = [R[1], R[4], R[7]]; } for (const q of this.skin.flat()) q.on = 0; for (const l of this.felt) l.length = 0; for (const h of this.hull) h.on = 0; for (const l of this.links) l.P = 0; this.steer = 0; this.dl0 = null; this.over = 0;
  }
  yaw() { const R = this.ch.R; return atan2(-R[6], R[0]); }
  up() { return this.ch.R[4]; }
  speed() { const R = this.ch.R, v = this.ch.v; return v[0] * R[0] + v[1] * R[3] + v[2] * R[6]; }
  // Pick up and set down close by; off the desk or among props too tight, return to the last good place.
  // The workstation has just been drawn: stand it up fresh, and if the truck is parked in it, set the truck down beside it.
  reveal(n) {
    late.solid = n; for (const p of this.loose.all) if (p.late === n) this.loose.home(p);
    if (props.some(p => p.late === n && this.wheels.some(w => propDist(p, w.c[0], w.c[1], w.c[2]) < 2)) || this.stuck()) this.recover();
  }
  stuck(gap = 0) { return this.skin.some((S, i) => { const list = near(...this.bodies[i].p, this.V.reach[i ? 3 : 0], this.hullNear[i]); return list.length && S.some(q => { const x = q.at(q.c, T1); return list.some(p => touchDist(p, x[0], x[1], x[2]) < max(gap, q.r * 0.5)); }); }); } // is any of it inside something
  recover() {
    const p = this.ch.p; let x = p[0], z = p[2], yaw = this.yaw(); if (abs(this.ch.R[3]) > 0.9) yaw = this.safe.yaw;
    const on = p[1] > -1 && x > DESK.x0 - 3 && x < DESK.x1 + 3 && z > DESK.z0 - 3 && z < DESK.z1 + 3; if (!on && this.nearby(x, z, yaw)) return;
    if (!on) return this.restart();
    const A = DESK, m = 9; x = clamp(x, A.x0 + m, A.x1 - m); z = clamp(z, A.z0 + m, A.z1 - m);
    // not on top of the monitor or a shelf of books: step outwards until there is open desk
    for (let r = 0, i = 0; r < 60; i++) { const a = i * PI / 5 + r, X = clamp(x + cos(a) * r, A.x0 + m, A.x1 - m), Z = clamp(z + sin(a) * r, A.z0 + m, A.z1 - m); if (this.floor(X, Z, yaw, 5.5) < 5.5) { x = X; z = Z; this.place(x, z, yaw, 1.2); if (!this.stuck()) return; } if (!r || i % 10 === 9) r += 3; }
    this.place(x, z, yaw, 1.2);
  }
  // Off the desk: somewhere level at this height close by; failing that, back along the way it came; failing that, anywhere level.
  nearby(x, z, yaw) {
    const here = this.ch.p[1] - 2, m = 9, A = areaAt(x, z), level = (from, to) => {
      for (let r = from, i = 0; r < to; i++) { const a = i * PI / 5 + r, X = clamp(x + cos(a) * r, A.x0 + m, A.x1 - m), Z = clamp(z + sin(a) * r, A.z0 + m, A.z1 - m), y = this.floor(X, Z, yaw, 99, here + 7); if (y - this.low < 1.8 && y < here + 3 && y > here - 6) { this.place(X, Z, yaw, 1.2, here + 7); if (!this.stuck(0.7)) return true; } if (!r || i % 10 === 9) r += 3; }
    };
    if (level(0, 7)) return true;
    for (const t of this.trail) if (t && hypot(t.p[0] - x, t.p[2] - z, t.p[1] - here) < 60) { this.bodies.forEach((b, i) => { for (let k = 0; k < 3; k++) { b.p[k] = t[i].p[k]; b.v[k] = b.w[k] = 0; } for (let k = 0; k < 4; k++) b.q[k] = t[i].q[k]; b.p[1] += 0.4; b.update(); }); this.calm(); if (!this.stuck()) return true; }
    return level(7, 70);
  }
  restart() { this.place(START.x, START.z, START.yaw, 0.6); }
  // Advance by real time in fixed small steps, so the truck behaves the same at any frame rate.
  update(dt) {
    if (!Number.isFinite(this.ch.p[0] + this.ch.p[1] + this.ch.p[2])) this.restart(); // should never happen; if it does, back to the start rather than stuck
    this.acc = min(this.acc + dt, 0.06); const n = Math.floor(this.acc / DT); if (!n) return; this.acc -= n * DT;
    this.loose.frame(n * DT); this.scrape = 0; for (let i = 0; i < n; i++) { if (i % SCAN === 0) this.scan(min(SCAN, n - i)); this.step(DT, i === n - 1); }
    this.time += n * DT; const t = this.wheels.reduce((a, w) => a + (w.touch > 0), 0); this.air = t ? 0 : this.air + n * DT; this.grounded = t;
    // two steady moments from a little while back, kept whole so that even a slope can be returned to
    if (t === 4 && this.up() > 0.85 && this.time > this.mark) { this.mark = this.time + 0.8; this.trail = [this.trail[1], Object.assign(this.bodies.map(b => ({ p: [...b.p], q: [...b.q] })), { p: [...this.ch.p] })]; }
    if (t === 4 && this.up() > 0.95) { const p = this.ch.p; if (p[1] > 0 && p[0] > DESK.x0 + 10 && p[0] < DESK.x1 - 10 && p[2] > DESK.z0 + 10 && p[2] < DESK.z1 - 10) Object.assign(this.safe, { x: p[0], z: p[2], yaw: this.yaw() }); }
    this.over = this.up() < 0.35 && hypot(...this.ch.v) < 6 ? this.over + n * DT : 0;
  }
  step(h, last) {
    const { ch, G, V, drive: D, in: I } = this, { free: FREE, top: TOP, bump: BUMP, ks: KS, cb: CB, cr: CR } = V;
    for (const b of this.bodies) { b.update(); b.f[0] = b.f[2] = 0; b.f[1] = -981 * b.m; b.t.fill(0); }
    this.loose.begin();
    // ---- coilovers
    for (const s of this.shocks) {
      const A = s.ax.out(s.a, s.A), C = ch.out(s.c, s.C); let O; if (s.i) { O = [A[0], A[1], A[2]]; const J = ch.out(s.i, T3), R = ch.R; for (let i = 0; i < 3; i++) { const o = R[i * 3] * s.off; A[i] = (J[i] += o) + ((O[i] += o) - J[i]) * s.k; } } const x = C[0] - A[0], y = C[1] - A[1], z = C[2] - A[2], L = sqrt(x * x + y * y + z * z), n = [x / L, y / L, z / L], va = s.ax.velAt(A, T1), vc = ch.velAt(C, T2), v = (vc[0] - va[0]) * n[0] + (vc[1] - va[1]) * n[1] + (vc[2] - va[2]) * n[2];
      const F0 = FREE[s.end]; let f = KS[s.end] * max(0, F0 - L) - (v < 0 ? CB : CR) * v; if (L < BUMP) f += 900000 * (BUMP - L); if (L > TOP[s.end]) f -= 700000 * (L - TOP[s.end]); if (V.roll) f -= V.roll[s.end] * (L - (this.shocks[this.shocks.indexOf(s) ^ 1].len)); s.len = L; s.load = f; s.v = v;
      ch.force(C, n[0] * f, n[1] * f, n[2] * f); if (O) { const k = s.k; s.ax.force(O, -n[0] * f * k, -n[1] * f * k, -n[2] * f * k); ch.force(T3, -n[0] * f * (1 - k), -n[1] * f * (1 - k), -n[2] * f * (1 - k)); } else s.ax.force(A, -n[0] * f, -n[1] * f, -n[2] * f);
    }
    // ---- steering servo, then the tie rod
    // a tyre stops against the wheel arch, and one tucked up beside the frame cannot turn as far
    let tuck = 0; for (const w of this.wheels) { const c = w.c, p = ch.p, R = ch.R; const y = (c[0] - p[0]) * R[1] + (c[1] - p[1]) * R[4] + (c[2] - p[2]) * R[7] + G.cg[1]; if (!w.end) tuck = max(tuck, y - V.tuck[1], V.tuck[0] - y); w.rise = y;
      if (y > G.rise) { const va = w.ax.velAt(c, T1), vc = ch.velAt(c, T2), v = (va[0] - vc[0]) * R[1] + (va[1] - vc[1]) * R[4] + (va[2] - vc[2]) * R[7], f = max(0, 3e6 * (y - G.rise) + 4000 * v); ch.force(c, R[1] * f, R[4] * f, R[7] * f); w.ax.force(c, -R[1] * f, -R[4] * f, -R[7] * f); } }
    // an upright on its own has stops: a hard knock cannot swing the wheel past its steering link and fold it under
    if (V.hubs) for (const w of this.wheels) { const R = ch.R, q = w.a, x = q[0] * R[0] + q[1] * R[3] + q[2] * R[6], z = q[0] * R[2] + q[1] * R[5] + q[2] * R[8], o = atan2(x, z) - (w.end ? 0 : this.steer), over = abs(o) - 0.22; if (over > 0) { const u = [R[1], R[4], R[7]], b = w.ax, rate = (b.w[0] - ch.w[0]) * u[0] + (b.w[1] - ch.w[1]) * u[1] + (b.w[2] - ch.w[2]) * u[2], f = -sign(o) * 4e6 * min(over, 0.6) - 6000 * rate; for (let i = 0; i < 3; i++) { b.t[i] += u[i] * f; ch.t[i] -= u[i] * f; } } }
    let want = clamp(I.steer, -1, 1) * G.maxSteer * (1 - 0.5 * clamp(tuck / V.tuck[2], 0, 1)); if (V.gyro) { const R = ch.R, u = this.speed(), side = ch.v[0] * R[2] + ch.v[1] * R[5] + ch.v[2] * R[8], w = ch.w[0] * R[1] + ch.w[1] * R[4] + ch.w[2] * R[7]; want = want / (1 + max(0, u - 30) * V.gyro[2]); if (u > 12) want -= V.gyro[0] * w * min(1, u / 60) + V.gyro[1] * atan2(side, u); want = clamp(want, -G.maxSteer, G.maxSteer); } // a small gyro, as many radio-controlled cars carry, catches a slide
    this.steer += clamp(want - this.steer, -V.servo * h, V.servo * h); if (V.hubs) { const d = -V.arm.rack * sin(this.steer); for (const l of this.links) if (l.rack !== undefined) l.c[2] = l.rack + d; } else if (last || !this.dl0 || abs(this.steer - this.dl0[0]) > 1e-3) { const o = this.steer; this.dl0 = o >= 0 ? [o, o, tieAngle(o, G)] : [o, -tieAngle(-o, G), o]; } // the inner wheel is always the one the servo sets
    // ---- motor, gearbox and drag brake
    const g = I.high ? V.gears.high : V.gears.low, u = I.brake > 0.05 ? 0 : clamp(I.throttle, -1, 1); this.gearI = (this.gearI ?? g.inertia) + (g.inertia - (this.gearI ?? g.inertia)) * min(1, h * 12);
    const tm = clamp(g.stall * (u - D.w / g.top), -g.stall, g.stall) * (V.coast && I.high && abs(u) < 0.03 ? V.coast : 1); let td = tm; // the quick ones roll on when the throttle is let go in high gear
    const hold = I.brake * V.hold[0] * (V.hand ? 1 - 0.85 * min(1, abs(this.steer) / (0.6 * G.maxSteer)) : 1) + (V.coast && I.high && abs(D.w) > 3 ? 0 : 1) * (abs(u) < 0.03 ? V.hold[1] : 0) + V.hold[2], hand = V.hand && I.brake > 0.05;
    // ---- axles: the driveline turns each differential through a shaft that twists a little; a locker ties the two wheels
    // together and eases off as you steer, so it claws straight ahead but does not plough wide in a turn
    const lock = V.lock[0] - V.lock[1] * min(1, abs(this.steer) / (G.maxSteer * 0.8));
    for (let e = 0; e < 2; e++) {
      const a = this.wheels[e * 2], b = this.wheels[e * 2 + 1], [kd, whole, cd] = V.shaft, lim = !e && V.share && I.brake < 0.05 ? whole * V.share : whole, d = this.diffs[e]; if (hand && e) { a.torque = b.torque = 0; d.twist = D.ang - (a.ang + b.ang) / 2; d.gap = (a.ang - b.ang) / 2; continue; } let tw = D.ang - (a.ang + b.ang) / 2 - d.twist; if (abs(tw) * kd > lim) { const k = sign(tw) * lim / kd; d.twist += tw - k; tw = k; } const T = clamp(kd * tw + cd * (D.w - (a.w + b.w) / 2), -lim * 1.2, lim * 1.2) / 2;
      let c = (a.ang - b.ang) / 2 - d.gap; if (abs(c) * kd > lock) { const k = sign(c) * lock / kd; d.gap += c - k; c = k; } const L = clamp(kd * c + V.lock[2] * (a.w - b.w), -lock * 1.2, lock * 1.2); a.torque = T - L; b.torque = T + L;
    }
    // ---- wheels
    for (const w of this.wheels) {
      const R = w.ax.R, sd = w.end || V.hubs ? 0 : this.dl0[w.side < 0 ? 1 : 2]; w.steer = sd; const cs = cos(sd), sn = sin(sd), oz = V.hubs ? 0 : w.side * (G.wheelZ - G.pinZ), lx = sn * oz, lz = V.hubs ? 0 : w.side * G.pinZ + cs * oz;
      const c = w.c, p = w.ax.p, a = w.a; c[0] = p[0] + R[0] * lx + R[2] * lz; c[1] = p[1] + R[3] * lx + R[5] * lz; c[2] = p[2] + R[6] * lx + R[8] * lz;
      const fx = R[0] * cs - R[2] * sn, fy = R[3] * cs - R[5] * sn, fz = R[6] * cs - R[8] * sn; a[0] = R[0] * sn + R[2] * cs; a[1] = R[3] * sn + R[5] * cs; a[2] = R[6] * sn + R[8] * cs; w.fwd[0] = fx; w.fwd[1] = fy; w.fwd[2] = fz;
      const T = w.torque; td -= T;
      // positive drive rolls towards +x, which is a turn of -a; whatever carries the differential takes the reaction
      const rb = V.hubs ? ch : w.ax; rb.t[0] += a[0] * T; rb.t[1] += a[1] * T; rb.t[2] += a[2] * T;
      const Ts = T + this.tyre(w, h, last); w.w += Ts / w.I * h; if (hand && w.end) { const b = V.hand * I.brake * h / w.I, d = clamp(w.w, -b, b), k = d * w.I / h; w.w -= d; for (let i = 0; i < 3; i++) w.ax.t[i] -= a[i] * k; }  const rr = (2200 + w.drag * 34000) * h / w.I; if (w.drag) { const v = w.ax.velAt(c, T1), k = -420 * w.drag; w.ax.force(c, v[0] * k, v[1] * k * 0.3, v[2] * k); } // deep pile holds a tyre back w.w -= clamp(w.w, -rr, rr);
    }
    D.w += td / this.gearI * h; const b = hold * h / this.gearI; D.w -= clamp(D.w, -b, b); D.torque = tm;
    this.touchHull(h); this.loose.step(h); keyboard.settle(h); pedal.settle(h);
    for (const b of this.bodies) b.kick(h);
    this.solveLinks(h);
    for (const b of this.bodies) b.drift(h); D.ang += D.w * h; for (const w of this.wheels) { w.ang += w.w * h; }
  }
  // Every tread point against the desk and props. Returns the torque the ground puts on the wheel.
  tyre(w, h, last) {
    const { G, V } = this, ROWS = V.rows, [KN, CN, KT, CT] = V.tyre, { grip, slide } = V, { c, a, fwd: f, stick, an, hot } = w, turn = ((Math.round(w.ang * NA / (2 * PI)) % NA) + NA) % NA, ax = w.ax, cp = ax.p, flat = w.flat; const low0 = c[1] < -3, bare = low0 && c[2] > -66 ? BOARDS : 0.92; let Tw = 0, load = 0, slip = 0, touch = 0, mu = 0, drag = 0, on = '';
    const low = min(ground(c[0], c[1], c[2]), 99); if (last) { flat[0][6] = flat[1][6] = 0; }
    if (!w.near.length && low > G.R + 0.3) { if (w.touch) { stick.fill(0); } w.touch = w.load = w.slip = w.drag = 0; return 0; }
    const ux = a[1] * f[2] - a[2] * f[1], uy = a[2] * f[0] - a[0] * f[2], uz = a[0] * f[1] - a[1] * f[0]; // wheel's own up
    const ca = cos(w.ang), sa = sin(w.ang), v = ax.v, o = ax.w;
    for (let j = 0; j < NA; j++) {
      // tread point j starts at angle j and turns forward-over-the-top with the wheel
      const list = hot[(j + turn) % NA]; if (!list.on) { for (let k = 0; k < NR; k++) stick[j * NR + k] = 0; continue; }
      const cj = CO[j], sj = SI[j], c1 = cj * ca - sj * sa, s1 = sj * ca + cj * sa, dx = f[0] * s1 + ux * c1, dy = f[1] * s1 + uy * c1, dz = f[2] * s1 + uz * c1;
      for (let k = 0; k < NR; k++) {
        const id = j * NR + k, r = ROWS[k][1], s = ROWS[k][0], x = c[0] + dx * r + a[0] * s, y = c[1] + dy * r + a[1] * s, z = c[2] + dz * r + a[2] * s;
        let d = ground(x, y, z), P = null; for (let q = 0; q < list.length; q++) { const p = list[q], X = x - p.x, Y = y - p.y, Z = z - p.z; if (X * X + Y * Y + Z * Z > p.reach * p.reach) continue; const e = touchDist(p, x, y, z); if (e < d) { d = e; P = p; } }
        if (d >= 0) { stick[id] = 0; continue; }
        grad(P, x, y, z, d); const nx = N[0], ny = N[1], nz = N[2], m = (P ? P.mu : bare) * (w.end && V.tail && this.in.high ? V.tail * grip : grip);
        const px = x - nx * d - cp[0], py = y - ny * d - cp[1], pz = z - nz * d - cp[2];
        // velocity of this tread point: axle motion plus spin about the wheel's own axis (-a)
        const kx = -(a[1] * dz - a[2] * dy) * r * w.w, ky = -(a[2] * dx - a[0] * dz) * r * w.w, kz = -(a[0] * dy - a[1] * dx) * r * w.w;
        let vx = v[0] + o[1] * pz - o[2] * py + kx, vy = v[1] + o[2] * px - o[0] * pz + ky, vz = v[2] + o[0] * py - o[1] * px + kz; const M = P && P.body, sf = M ? M.soft : 1, i3 = id * 3;
        if (M) { M.velAt(T3s(x, y, z), T2); vx -= T2[0]; vy -= T2[1]; vz -= T2[2]; if (stick[id]) { an[i3] += T2[0] * h; an[i3 + 1] += T2[1] * h; an[i3 + 2] += T2[2] * h; } } // it may itself be moving: work against that
        const vn = vx * nx + vy * ny + vz * nz, dd = -d;
        const Fn = max(0, KN * dd * dull(vn) * (1 + 14 * min(dd * dd, 0.7)) - CN * sf * (1 + 5 * max(0, dd - 0.5)) * vn); if (!Fn) { stick[id] = 0; continue; }
        if (!stick[id]) { stick[id] = 1; an[i3] = x; an[i3 + 1] = y; an[i3 + 2] = z; }
        let gx = an[i3] - x, gy = an[i3 + 1] - y, gz = an[i3 + 2] - z; const gn = gx * nx + gy * ny + gz * nz; gx -= gn * nx; gy -= gn * ny; gz -= gn * nz;
        const tx = vx - vn * nx, ty = vy - vn * ny, tz = vz - vn * nz; let Fx = KT * gx - CT * sf * tx, Fy = KT * gy - CT * sf * ty, Fz = KT * gz - CT * sf * tz; const F = sqrt(Fx * Fx + Fy * Fy + Fz * Fz), cap = m * Fn;
        if (F > cap) { const q = cap * slide / F; Fx *= q; Fy *= q; Fz *= q; an[i3] = x + Fx / KT; an[i3 + 1] = y + Fy / KT; an[i3 + 2] = z + Fz / KT; slip += Fn; } // this block has let go and drags its anchor along
        Fx += nx * Fn; Fy += ny * Fn; Fz += nz * Fn;
        if (M) this.loose.push(P, x, y, z, -Fx, -Fy, -Fz); else if (P && P.press) P.press(x, y, z, Fn);
        ax.f[0] += Fx; ax.f[1] += Fy; ax.f[2] += Fz;
        // split the moment: the part about the spin axis turns the wheel, the rest turns the axle
        const wx = x - nx * d - c[0], wy = y - ny * d - c[1], wz = z - nz * d - c[2], ma = (wy * Fz - wz * Fy) * a[0] + (wz * Fx - wx * Fz) * a[1] + (wx * Fy - wy * Fx) * a[2];
        ax.t[0] += py * Fz - pz * Fy - ma * a[0]; ax.t[1] += pz * Fx - px * Fz - ma * a[1]; ax.t[2] += px * Fy - py * Fx - ma * a[2]; Tw -= ma;
        load += Fn; mu += m * Fn; touch++; if (P) { on ||= P.name; if (P.drag) drag += Fn * P.drag; }
        if (last) { const A = flat[0], B = flat[1], t = !A[6] || A[0] * nx + A[1] * ny + A[2] * nz > 0.86 ? A : B; const q = t[6] += Fn, e = Fn / q; t[0] += (nx - t[0]) * e; t[1] += (ny - t[1]) * e; t[2] += (nz - t[2]) * e; t[3] += (px + cp[0] - t[3]) * e; t[4] += (py + cp[1] - t[4]) * e; t[5] += (pz + cp[2] - t[5]) * e; }
      }
    }
    w.load = load; w.touch = touch; w.slip = load ? slip / load : 0; w.mu = load ? mu / load : 0; w.on = on || (touch ? low0 ? 'floor' : 'desk' : ''); w.drag = load ? drag / load : 0; return Tw;
  }
  touchHull() {
    for (const h of this.hull) {
      const b = h.b, x = b.out(h.l, T1), li = this.bodies.indexOf(b), list = this.hullNear[li]; if (x[1] > this.hullTop[li]) { h.on = 0; continue; }
      let d = ground(x[0], x[1], x[2]), P = null; for (const p of list) { const X = x[0] - p.x, Y = x[1] - p.y, Z = x[2] - p.z; if (X * X + Y * Y + Z * Z > p.reach * p.reach) continue; const e = touchDist(p, x[0], x[1], x[2]); if (e < d) { d = e; P = p; } }
      if (d >= 0) h.on = 0; else this.scuff(h, x, d, P, 800000, 3000, 120000);
    }
    for (const list of this.felt) { let n = 0; for (const q of list) { const x = q.at(q.l, T1), P = q.o; q.d = (P ? touchDist(P, x[0], x[1], x[2]) : ground(x[0], x[1], x[2])); if (q.d < -0.02) n++; else q.on = 0; } // count first: they share the load from the very first instant
      const s = 4 / max(4, n); if (n) for (const q of list) if (q.d < -0.02) this.scuff(q, q.at(q.l, T1), q.d, q.o, q.K * s, q.D * s, 200000 * s); }
  }
  scuff(h, x, d, P, K, D, per) { // hard slippery plastic against something: K per cm, D per cm/s, and no more than a light thing can bear
    const b = h.b; grad(P, x[0], x[1], x[2], d); const v = b.velAt(x, T2), M = P && P.body, sf = M ? M.soft : 1; if (M) { M.velAt(x, T3); for (let i = 0; i < 3; i++) { v[i] -= T3[i]; if (h.on) h.an[i] += T3[i] * DT; } } const vn = v[0] * N[0] + v[1] * N[1] + v[2] * N[2]; let Fn = max(0, (M ? min(K, M.m * per) : K) * -d * dull(vn) - (M ? min(D, M.m * 200) : D) * vn); if (M && P.free) Fn = min(Fn, 4e6 + M.m * 2e5); if (!h.on) { h.on = 1; h.an[0] = x[0]; h.an[1] = x[1]; h.an[2] = x[2]; }
    const g = [0, 0, 0]; let gn = 0; for (let i = 0; i < 3; i++) gn += (h.an[i] - x[i]) * N[i]; for (let i = 0; i < 3; i++) g[i] = (h.an[i] - x[i] - gn * N[i]) * 260000 * sf - (v[i] - vn * N[i]) * 700 * sf; const F = hypot(...g), cap = 0.34 * Fn; if (F > cap) { const q = cap / F; for (let i = 0; i < 3; i++) { g[i] *= q; h.an[i] = x[i] + g[i] / (260000 * sf); } this.scrape += hypot(v[0] - vn * N[0], v[1] - vn * N[1], v[2] - vn * N[2]); }
    const fx = g[0] + N[0] * Fn, fy = g[1] + N[1] * Fn, fz = g[2] + N[2] * Fn; if (M) this.loose.push(P, x[0], x[1], x[2], -fx, -fy, -fz); b.force(x, fx, fy, fz);
  }
  stops(h) {
    const c = this.ch, R = c.R, G = this.G, out = [], add = (b, over, n, cb, cc) => { const jb = mul(b.J, cb), jc = mul(c.J, cc); out.push({ b, n, cb, cc, jb, jc, k: 1 / (dot(n, n) * (b.im + c.im) + dot(cb, jb) + dot(cc, jc)), bias: 0.12 / h * min(over, 0.4), P: 0 }); };
    const turn = (b, a, k, lim) => { const over = abs(a) - lim; if (over > 0) { const s = sign(a), u = [R[k] * s, R[3 + k] * s, R[6 + k] * s]; add(b, over, [0, 0, 0], u, u); } }, on = (v, k) => v[0] * R[k] + v[1] * R[3 + k] + v[2] * R[6 + k];
    for (const w of this.wheels) { const b = w.ax, B = b.R, up = [B[1], B[4], B[7]], d = [b.p[0] - c.p[0], b.p[1] - c.p[1], b.p[2] - c.p[2]], low = this.hang[w.end] - on(d, 1) - G.cg[1];
      turn(b, atan2(on(w.a, 0), on(w.a, 2)) - (w.end ? 0 : this.steer), 1, 0.3); turn(b, atan2(on(up, 2), on(up, 1)), 0, 0.2); if (low > 0) { const n = [-R[1], -R[4], -R[7]]; add(b, low, n, [0, 0, 0], cross(d, n)); } }
    return out;
  }
  // Eight rigid rods with ball ends, solved together a few times each step.
  solveLinks(h) {
    const c = this.ch;
    for (const l of this.links) {
      const b = l.ax, A = b.out(l.a, l.A), C = c.out(l.c, l.C), n = l.n; const x = C[0] - A[0], y = C[1] - A[1], z = C[2] - A[2], L = sqrt(x * x + y * y + z * z); n[0] = x / L; n[1] = y / L; n[2] = z / L;
      for (let i = 0; i < 3; i++) { l.ra[i] = A[i] - b.p[i]; l.rc[i] = C[i] - c.p[i]; } l.ca = cross(l.ra, n, l.ca); l.cc = cross(l.rc, n, l.cc); l.ja = mul(b.J, l.ca, l.ja); l.jc = mul(c.J, l.cc, l.jc);
      l.k = 1 / (b.im + c.im + dot(l.ca, l.ja) + dot(l.cc, l.jc)); l.b = 0.12 / h * (L - l.len); this.push(l, l.P);
    }
    // A hub on its two arms can turn, tilt and hang only so far. These are firm stops just past what the springs and the
    // steering ever ask for, so that no blow can fold an arm over or spin a hub to face inwards.
    const stops = this.V.hubs ? this.stops(h) : [];
    for (let it = 0; it < 9; it++) { for (const s of stops) { const b = s.b, n = s.n, P = min(0, s.P - (dot(n, b.v) - dot(n, c.v) + dot(s.cb, b.w) - dot(s.cc, c.w) + s.bias) * s.k), p = P - s.P; s.P = P; for (let i = 0; i < 3; i++) { b.v[i] += n[i] * p * b.im; c.v[i] -= n[i] * p * c.im; b.w[i] += s.jb[i] * p; c.w[i] -= s.jc[i] * p; } }
      for (const l of this.links) { const b = l.ax, dv = (c.v[0] - b.v[0]) * l.n[0] + (c.v[1] - b.v[1]) * l.n[1] + (c.v[2] - b.v[2]) * l.n[2] + dot(l.cc, c.w) - dot(l.ca, b.w), p = -(dv + l.b) * l.k; l.P += p; this.push(l, p); } }
  }
  push(l, p) { const c = this.ch, b = l.ax, n = l.n; for (let i = 0; i < 3; i++) { c.v[i] += n[i] * p * c.im; b.v[i] -= n[i] * p * b.im; c.w[i] += l.jc[i] * p; b.w[i] -= l.ja[i] * p; } }
}
const T3s = (x, y, z) => { T4[0] = x; T4[1] = y; T4[2] = z; return T4; }, T4 = [0, 0, 0];
const T1 = [0, 0, 0], T2 = [0, 0, 0], T3 = [0, 0, 0], CO = [], SI = []; for (let j = 0; j < NA; j++) { CO.push(cos(j / NA * 2 * PI)); SI.push(sin(j / NA * 2 * PI)); }
const cross = (a, b, o = [0, 0, 0]) => { o[0] = a[1] * b[2] - a[2] * b[1]; o[1] = a[2] * b[0] - a[0] * b[2]; o[2] = a[0] * b[1] - a[1] * b[0]; return o; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mul = (M, v, o = [0, 0, 0]) => { o[0] = M[0] * v[0] + M[1] * v[1] + M[2] * v[2]; o[1] = M[3] * v[0] + M[4] * v[1] + M[5] * v[2]; o[2] = M[6] * v[0] + M[7] * v[1] + M[8] * v[2]; return o; };
