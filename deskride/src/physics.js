// The crawler as a mechanism. Three rigid bodies (chassis and two solid axles) are held together only by
// eight suspension links, exactly as on the real thing: four per axle leave it free to rise and to tilt.
// Tyres are carcasses of springy tread points that stick, stretch and slip one by one.
// Units: centimetre, gram, second (so forces are dynes; 1 N = 100,000).
import { props, near, propDist, deskDist, heightAt, DESK, START } from './world.js';
const { sqrt, cos, sin, abs, max, min, hypot, atan2, PI, sign } = Math;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// ---- vehicle layout, in a frame whose floor is y = 0 with the truck at rest on its springs
export const G = {
  R: 2.62, W: 2.0, wheelX: 5.3, axleY: 2.5, pinZ: 2.42, wheelZ: 3.42, cg: [0.1, 3.85, 0],
  // links: [axle point, chassis point] for the front; the rear is the mirror image
  lower: [[4.75, 2.12, 1.5], [0.75, 3.05, 0.86]], upper: [[4.95, 3.42, 0.4], [1.35, 4.02, 1.18]],
  shock: [[5.0, 2.62, 1.9], [4.35, 5.72, 1.74]],
  armX: 1.05, armIn: -0.12, maxSteer: 0.62,
};
const FREE = [4.26, 3.78], BUMP = 2.3, KS = [44000, 84000], CB = 1300, CR = 1900; // shock: free length and rate front and rear (soft nose, firmer tail), bump stop, bump and rebound damping
const NA = 48, ROWS = [[-0.86, 2.4], [-0.42, 2.6], [0.42, 2.6], [0.86, 2.4]], NR = ROWS.length;
const KN = 74000, CN = 330, KT = 62000, CT = 95;
export const DT = 1 / 1440;
export const GEARS = { low: { top: 8.8, stall: 1.6e6, inertia: 900 }, high: { top: 29, stall: 0.66e6, inertia: 260 } };

class Body {
  constructor(m, I) { this.m = m; this.im = 1 / m; this.I = I; this.p = [0, 0, 0]; this.q = [0, 0, 0, 1]; this.v = [0, 0, 0]; this.w = [0, 0, 0]; this.R = new Float64Array(9); this.J = new Float64Array(9); this.f = [0, 0, 0]; this.t = [0, 0, 0]; }
  update() {
    const [x, y, z, w] = this.q, R = this.R, J = this.J, a = 1 / this.I[0], b = 1 / this.I[1], c = 1 / this.I[2];
    R[0] = 1 - 2 * (y * y + z * z); R[1] = 2 * (x * y - z * w); R[2] = 2 * (x * z + y * w); R[3] = 2 * (x * y + z * w); R[4] = 1 - 2 * (x * x + z * z); R[5] = 2 * (y * z - x * w); R[6] = 2 * (x * z - y * w); R[7] = 2 * (y * z + x * w); R[8] = 1 - 2 * (x * x + y * y);
    for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) J[i * 3 + j] = J[j * 3 + i] = R[i * 3] * a * R[j * 3] + R[i * 3 + 1] * b * R[j * 3 + 1] + R[i * 3 + 2] * c * R[j * 3 + 2];
  }
  out(l, o) { const R = this.R, p = this.p; o[0] = p[0] + R[0] * l[0] + R[1] * l[1] + R[2] * l[2]; o[1] = p[1] + R[3] * l[0] + R[4] * l[1] + R[5] * l[2]; o[2] = p[2] + R[6] * l[0] + R[7] * l[1] + R[8] * l[2]; return o; }
  velAt(x, o) { const w = this.w, v = this.v, a = x[0] - this.p[0], b = x[1] - this.p[1], c = x[2] - this.p[2]; o[0] = v[0] + w[1] * c - w[2] * b; o[1] = v[1] + w[2] * a - w[0] * c; o[2] = v[2] + w[0] * b - w[1] * a; return o; }
  force(x, fx, fy, fz) { const f = this.f, t = this.t, a = x[0] - this.p[0], b = x[1] - this.p[1], c = x[2] - this.p[2]; f[0] += fx; f[1] += fy; f[2] += fz; t[0] += b * fz - c * fy; t[1] += c * fx - a * fz; t[2] += a * fy - b * fx; }
  kick(h) { const J = this.J, t = this.t, f = this.f, v = this.v, w = this.w, k = h * this.im; v[0] += f[0] * k; v[1] += f[1] * k; v[2] += f[2] * k; w[0] += h * (J[0] * t[0] + J[1] * t[1] + J[2] * t[2]); w[1] += h * (J[3] * t[0] + J[4] * t[1] + J[5] * t[2]); w[2] += h * (J[6] * t[0] + J[7] * t[1] + J[8] * t[2]); }
  drift(h) { const p = this.p, v = this.v, w = this.w, q = this.q; p[0] += v[0] * h; p[1] += v[1] * h; p[2] += v[2] * h; const k = h / 2, [x, y, z, s] = q, a = w[0] * k, b = w[1] * k, c = w[2] * k; q[0] = x + a * s + b * z - c * y; q[1] = y + b * s + c * x - a * z; q[2] = z + c * s + a * y - b * x; q[3] = s - a * x - b * y - c * z; const n = 1 / sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]); q[0] *= n; q[1] *= n; q[2] *= n; q[3] *= n; }
}

// Right wheel angle from left: the tie rod keeps its length between the two steering arms.
const TIE = 2 * (G.pinZ - G.armIn);
export function tieAngle(dl) { // solves |armR - armL| = TIE by Newton; positive steers left
  const lx = G.armX * cos(dl) + G.armIn * sin(dl) , lz = -G.pinZ - G.armX * sin(dl) + G.armIn * cos(dl); let d = dl;
  for (let i = 0; i < 5; i++) { const f = e => { const x = G.armX * cos(e) - G.armIn * sin(e), z = G.pinZ - G.armX * sin(e) - G.armIn * cos(e); return hypot(x - lx, z - lz) - TIE; }, a = f(d), b = f(d + 1e-4); d -= clamp(a * 1e-4 / ((b - a) || 1e-9), -0.2, 0.2); } return d;
}

// Points on the body, bumpers, cage and underside that can touch things: [body, x, y, z]. Slippery hard plastic.
const HULL = [];
for (const z of [-1, 1]) {
  for (const [x, y, w] of [[8.55, 4.35, 1.5], [8.45, 4.35, 2.5], [8.4, 5.05, 1.5], [7.7, 6.35, 3.1], [5.3, 6.6, 3.35], [2.3, 6.95, 3.15], [1.35, 9.2, 2.35], [-1.0, 9.45, 2.4], [-2.4, 9.3, 2.4], [-5.2, 7.6, 2.6], [-7.6, 6.5, 2.9], [-7.95, 4.6, 2.4], [2.0, 3.72, 3.25], [0.7, 3.72, 3.4], [-0.7, 3.72, 3.4], [-2.0, 3.72, 3.25], [2.2, 5.4, 3.35], [0, 5.4, 3.35], [-2.2, 5.4, 3.35], [-5.3, 6.5, 3.35]]) HULL.push([0, x, y, z * w]);
  for (const x of [3.2, 1.6, 0, -1.6, -3.2]) HULL.push([0, x, 3.05, z * 0.75]);
  for (const s of [1, 2]) HULL.push([s, 0, -0.95, z * 0.35], [s, 0.8, -0.5, z * 0.35], [s, -0.8, -0.5, z * 0.35], [s, 0, -0.42, z * 1.5]);
}

export class Crawler {
  constructor() {
    this.ch = new Body(186, [900, 3500, 3300]); this.ax = [new Body(80, [680, 760, 110]), new Body(76, [660, 740, 105])]; this.bodies = [this.ch, ...this.ax];
    this.links = []; this.shocks = [];
    for (const e of [0, 1]) { const s = e ? -1 : 1, ax = this.ax[e];
      for (const [kind, L] of [['lower', G.lower], ['upper', G.upper]]) for (const z of [-1, 1]) {
        const a = [s * L[0][0] - s * G.wheelX, L[0][1] - G.axleY, z * L[0][2]], c = [s * L[1][0] - G.cg[0], L[1][1] - G.cg[1], z * L[1][2]];
        this.links.push({ kind, end: e, ax, a, c, len: hypot(s * (L[0][0] - L[1][0]), L[0][1] - L[1][1], L[0][2] - L[1][2]), P: 0, A: [0, 0, 0], C: [0, 0, 0], ra: [0, 0, 0], rc: [0, 0, 0], n: [0, 0, 0], k: 0, b: 0 });
      }
      for (const z of [-1, 1]) this.shocks.push({ end: e, side: z, ax, a: [s * G.shock[0][0] - s * G.wheelX, G.shock[0][1] - G.axleY, z * G.shock[0][2]], c: [s * G.shock[1][0] - G.cg[0], G.shock[1][1] - G.cg[1], z * G.shock[1][2]], A: [0, 0, 0], C: [0, 0, 0], len: 3.1, load: 0 });
    }
    this.wheels = [0, 1, 2, 3].map(i => ({ i, end: i >> 1, side: i & 1 ? 1 : -1, ax: this.ax[i >> 1], ang: i * 0.1, w: 0, steer: 0, c: [0, 0, 0], a: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0], load: 0, slip: 0, touch: 0, torque: 0, mu: 0, on: '', near: [], stick: new Uint8Array(NA * NR), an: new Float64Array(NA * NR * 3), flat: [[0, 1, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0]], I: 98 }));
    this.hull = HULL.map(([b, x, y, z]) => ({ b: this.bodies[b], l: b ? [x, y, z] : [x - G.cg[0], y - G.cg[1], z], on: 0, an: [0, 0, 0] })); this.hullNear = [[], [], []];
    this.diffs = [{ twist: 0, gap: 0 }, { twist: 0, gap: 0 }]; this.drive = { ang: 0, w: 0, torque: 0, ratio: 0 }; this.steer = 0; this.in = { throttle: 0, steer: 0, brake: 0, high: false }; this.scrape = 0; this.acc = 0; this.time = 0; this.air = 0; this.safe = { ...START, t: 0 }; this.place(START.x, START.z, START.yaw);
  }
  // Set down upright at x, z facing yaw, with its springs already carrying it.
  place(x, z, yaw, lift = 0) {
    const c = cos(yaw), s = sin(yaw); let y = -Infinity;
    for (const u of [-7.5, -6.4, -5.3, -4.2, -2.5, 0, 2.5, 4.2, 5.3, 6.4, 7.5]) for (const v of [-4.2, -3.4, -2.5, 0, 2.5, 3.4, 4.2]) { const h = heightAt(x + u * c + v * s, z - u * s + v * c); y = max(y, abs(u) > 2.6 && abs(v) > 2 ? h : h - 1.4); }
    y = (isFinite(y) ? max(0, y) : 0) + lift; this.base = y;
    const set = (b, l) => { b.p[0] = x + l[0] * c + l[2] * s; b.p[1] = y + l[1]; b.p[2] = z - l[0] * s + l[2] * c; b.q[0] = b.q[2] = 0; b.q[1] = sin(yaw / 2); b.q[3] = cos(yaw / 2); b.v.fill(0); b.w.fill(0); b.update(); };
    set(this.ch, G.cg); set(this.ax[0], [G.wheelX, G.axleY, 0]); set(this.ax[1], [-G.wheelX, G.axleY, 0]);
    this.drive.w = 0; this.drive.ang = 0; for (const d of this.diffs) d.twist = d.gap = 0; for (const w of this.wheels) { w.w = 0; w.ang = 0; w.stick.fill(0); } for (const h of this.hull) h.on = 0; for (const l of this.links) l.P = 0; this.steer = 0; this.over = 0;
  }
  yaw() { const R = this.ch.R; return atan2(-R[6], R[0]); }
  up() { return this.ch.R[4]; }
  speed() { const R = this.ch.R, v = this.ch.v; return v[0] * R[0] + v[1] * R[3] + v[2] * R[6]; }
  // Pick up and set down close by; off the desk or among props too tight, return to the last good place.
  recover() {
    const p = this.ch.p, m = 9; let x = p[0], z = p[2], yaw = this.yaw(); if (abs(this.ch.R[3]) > 0.9) yaw = this.safe.yaw;
    if (p[1] < -1) ({ x, z, yaw } = this.safe); this.place(clamp(x, DESK.x0 + m, DESK.x1 - m), clamp(z, DESK.z0 + m, DESK.z1 - m), yaw, 1.2);
  }
  // Advance by real time in fixed small steps, so the truck behaves the same at any frame rate.
  update(dt) {
    this.acc = min(this.acc + dt, 0.06); const n = Math.floor(this.acc / DT); if (!n) return; this.acc -= n * DT;
    for (const w of this.wheels) near(...w.c, G.R + 1.6, w.near); this.bodies.forEach((b, i) => near(...b.p, i ? 3.4 : 11, this.hullNear[i]));
    this.scrape = 0; for (let i = 0; i < n; i++) this.step(DT, i === n - 1);
    this.time += n * DT; const t = this.wheels.reduce((a, w) => a + (w.touch > 0), 0); this.air = t ? 0 : this.air + n * DT; this.grounded = t;
    if (t === 4 && this.up() > 0.95) { const p = this.ch.p; if (p[0] > DESK.x0 + 10 && p[0] < DESK.x1 - 10 && p[2] > DESK.z0 + 10 && p[2] < DESK.z1 - 10) Object.assign(this.safe, { x: p[0], z: p[2], yaw: this.yaw() }); }
    this.over = this.up() < 0.35 && hypot(...this.ch.v) < 6 ? this.over + n * DT : 0;
  }
  step(h, last) {
    const { ch, ax, drive: D, in: I } = this;
    for (const b of this.bodies) { b.update(); b.f[0] = b.f[2] = 0; b.f[1] = -981 * b.m; b.t.fill(0); }
    // ---- coilovers
    for (const s of this.shocks) {
      const A = s.ax.out(s.a, s.A), C = ch.out(s.c, s.C), x = C[0] - A[0], y = C[1] - A[1], z = C[2] - A[2], L = sqrt(x * x + y * y + z * z), n = [x / L, y / L, z / L], va = s.ax.velAt(A, T1), vc = ch.velAt(C, T2), v = (vc[0] - va[0]) * n[0] + (vc[1] - va[1]) * n[1] + (vc[2] - va[2]) * n[2];
      const F0 = FREE[s.end]; let f = KS[s.end] * max(0, F0 - L) - (v < 0 ? CB : CR) * v; if (L < BUMP) f += 900000 * (BUMP - L); if (L > F0) f -= 700000 * (L - F0); s.len = L; s.load = f; s.v = v;
      ch.force(C, n[0] * f, n[1] * f, n[2] * f); s.ax.force(A, -n[0] * f, -n[1] * f, -n[2] * f);
    }
    // ---- steering servo, then the tie rod
    const want = clamp(I.steer, -1, 1) * G.maxSteer; this.steer += clamp(want - this.steer, -5.2 * h, 5.2 * h); if (last || !this.dl0 || abs(this.steer - this.dl0[0]) > 1e-3) { const o = this.steer; this.dl0 = o >= 0 ? [o, o, tieAngle(o)] : [o, -tieAngle(-o), o]; } // the inner wheel is always the one the servo sets
    // ---- motor, gearbox and drag brake
    const g = I.high ? GEARS.high : GEARS.low, u = I.brake > 0.05 ? 0 : clamp(I.throttle, -1, 1); this.gearI = (this.gearI ?? g.inertia) + (g.inertia - (this.gearI ?? g.inertia)) * min(1, h * 12);
    const tm = clamp(g.stall * (u - D.w / g.top), -g.stall, g.stall); let td = tm;
    const hold = I.brake * 2.6e6 + (abs(u) < 0.03 ? 0.34e6 : 0) + 15000;
    // ---- axles: the driveline turns each differential through a shaft that twists a little; a locker ties the two wheels
    // together and eases off as you steer, so it claws straight ahead but does not plough wide in a turn
    const lock = 0.44e6 - 0.405e6 * min(1, abs(this.steer) / (G.maxSteer * 0.8));
    for (let e = 0; e < 2; e++) {
      const a = this.wheels[e * 2], b = this.wheels[e * 2 + 1], kd = 9.2e6, lim = 0.9e6, d = this.diffs[e]; let tw = D.ang - (a.ang + b.ang) / 2 - d.twist; if (abs(tw) * kd > lim) { const k = sign(tw) * lim / kd; d.twist += tw - k; tw = k; } const T = clamp(kd * tw + 23000 * (D.w - (a.w + b.w) / 2), -lim * 1.2, lim * 1.2) / 2;
      let c = (a.ang - b.ang) / 2 - d.gap; if (abs(c) * kd > lock) { const k = sign(c) * lock / kd; d.gap += c - k; c = k; } const L = clamp(kd * c + 11500 * (a.w - b.w), -lock * 1.2, lock * 1.2); a.torque = T - L; b.torque = T + L;
    }
    // ---- wheels
    for (const w of this.wheels) {
      const R = w.ax.R, sd = w.end ? 0 : this.dl0[w.side < 0 ? 1 : 2]; w.steer = sd; const cs = cos(sd), sn = sin(sd), oz = w.side * (G.wheelZ - G.pinZ), lx = sn * oz, lz = w.side * G.pinZ + cs * oz;
      const c = w.c, p = w.ax.p, a = w.a; c[0] = p[0] + R[0] * lx + R[2] * lz; c[1] = p[1] + R[3] * lx + R[5] * lz; c[2] = p[2] + R[6] * lx + R[8] * lz;
      const fx = R[0] * cs - R[2] * sn, fy = R[3] * cs - R[5] * sn, fz = R[6] * cs - R[8] * sn; a[0] = R[0] * sn + R[2] * cs; a[1] = R[3] * sn + R[5] * cs; a[2] = R[6] * sn + R[8] * cs; w.fwd = [fx, fy, fz];
const T = w.torque; td -= T;
      // positive drive rolls towards +x, which is a turn of -a; the axle takes the reaction
      w.ax.t[0] += a[0] * T; w.ax.t[1] += a[1] * T; w.ax.t[2] += a[2] * T;
      const Ts = T + this.tyre(w, h, last); w.w += Ts / w.I * h; const rr = 2200 * h / w.I; w.w -= clamp(w.w, -rr, rr);
    }
    D.w += td / this.gearI * h; const b = hold * h / this.gearI; D.w -= clamp(D.w, -b, b); D.torque = tm;
    this.touchHull(h);
    for (const b of this.bodies) b.kick(h);
    this.solveLinks(h);
    for (const b of this.bodies) b.drift(h); D.ang += D.w * h; for (const w of this.wheels) { w.ang += w.w * h; }
  }
  // Every tread point against the desk and props. Returns the torque the ground puts on the wheel.
  tyre(w, h, last) {
    const { c, a, fwd: f, stick, an, near: list } = w, ax = w.ax, cp = ax.p, flat = w.flat; let Tw = 0, load = 0, slip = 0, touch = 0, mu = 0, on = '';
    const low = min(deskDist(c[0], c[1], c[2]), 99); if (last) { flat[0][6] = flat[1][6] = 0; }
    if (!list.length && low > G.R + 0.3) { if (w.touch) { stick.fill(0); } w.touch = w.load = w.slip = 0; return 0; }
    const ux = a[1] * f[2] - a[2] * f[1], uy = a[2] * f[0] - a[0] * f[2], uz = a[0] * f[1] - a[1] * f[0]; // wheel's own up
    const ca = cos(w.ang), sa = sin(w.ang), v = ax.v, o = ax.w;
    for (let j = 0; j < NA; j++) {
      // tread point j starts at angle j and turns forward-over-the-top with the wheel
      const cj = CO[j], sj = SI[j], c1 = cj * ca - sj * sa, s1 = sj * ca + cj * sa, dx = f[0] * s1 + ux * c1, dy = f[1] * s1 + uy * c1, dz = f[2] * s1 + uz * c1;
      if (!list.length && c[1] + dy * G.R > 0.6) { for (let k = 0; k < NR; k++) stick[j * NR + k] = 0; continue; }
      for (let k = 0; k < NR; k++) {
        const id = j * NR + k, r = ROWS[k][1], s = ROWS[k][0], x = c[0] + dx * r + a[0] * s, y = c[1] + dy * r + a[1] * s, z = c[2] + dz * r + a[2] * s;
        let d = deskDist(x, y, z), P = null; for (let q = 0; q < list.length; q++) { const p = list[q], X = x - p.x, Y = y - p.y, Z = z - p.z; if (X * X + Y * Y + Z * Z > p.reach * p.reach) continue; const e = propDist(p, x, y, z); if (e < d) { d = e; P = p; } }
        if (d >= 0) { stick[id] = 0; continue; }
        grad(P, x, y, z, d); const nx = N[0], ny = N[1], nz = N[2], m = P ? P.mu : 0.92;
        const px = x - nx * d - cp[0], py = y - ny * d - cp[1], pz = z - nz * d - cp[2];
        // velocity of this tread point: axle motion plus spin about the wheel's own axis (-a)
        const kx = -(a[1] * dz - a[2] * dy) * r * w.w, ky = -(a[2] * dx - a[0] * dz) * r * w.w, kz = -(a[0] * dy - a[1] * dx) * r * w.w;
        const vx = v[0] + o[1] * pz - o[2] * py + kx, vy = v[1] + o[2] * px - o[0] * pz + ky, vz = v[2] + o[0] * py - o[1] * px + kz, vn = vx * nx + vy * ny + vz * nz, dd = -d;
        const Fn = max(0, KN * dd * (1 + 14 * dd * dd) - CN * vn); if (!Fn) { stick[id] = 0; continue; }
        const i3 = id * 3; if (!stick[id]) { stick[id] = 1; an[i3] = x; an[i3 + 1] = y; an[i3 + 2] = z; }
        let gx = an[i3] - x, gy = an[i3 + 1] - y, gz = an[i3 + 2] - z; const gn = gx * nx + gy * ny + gz * nz; gx -= gn * nx; gy -= gn * ny; gz -= gn * nz;
        const tx = vx - vn * nx, ty = vy - vn * ny, tz = vz - vn * nz; let Fx = KT * gx - CT * tx, Fy = KT * gy - CT * ty, Fz = KT * gz - CT * tz; const F = sqrt(Fx * Fx + Fy * Fy + Fz * Fz), cap = m * Fn;
        if (F > cap) { const q = cap * 0.86 / F; Fx *= q; Fy *= q; Fz *= q; an[i3] = x + Fx / KT; an[i3 + 1] = y + Fy / KT; an[i3 + 2] = z + Fz / KT; slip += Fn; } // this block has let go and drags its anchor along
        Fx += nx * Fn; Fy += ny * Fn; Fz += nz * Fn;
        ax.f[0] += Fx; ax.f[1] += Fy; ax.f[2] += Fz;
        // split the moment: the part about the spin axis turns the wheel, the rest turns the axle
        const wx = x - nx * d - c[0], wy = y - ny * d - c[1], wz = z - nz * d - c[2], ma = (wy * Fz - wz * Fy) * a[0] + (wz * Fx - wx * Fz) * a[1] + (wx * Fy - wy * Fx) * a[2];
        ax.t[0] += py * Fz - pz * Fy - ma * a[0]; ax.t[1] += pz * Fx - px * Fz - ma * a[1]; ax.t[2] += px * Fy - py * Fx - ma * a[2]; Tw -= ma;
        load += Fn; mu += m * Fn; touch++; if (P && !on) on = P.name;
        if (last) { const A = flat[0], B = flat[1], t = !A[6] || A[0] * nx + A[1] * ny + A[2] * nz > 0.86 ? A : B; const q = t[6] += Fn, e = Fn / q; t[0] += (nx - t[0]) * e; t[1] += (ny - t[1]) * e; t[2] += (nz - t[2]) * e; t[3] += (px + cp[0] - t[3]) * e; t[4] += (py + cp[1] - t[4]) * e; t[5] += (pz + cp[2] - t[5]) * e; }
      }
    }
    w.load = load; w.touch = touch; w.slip = load ? slip / load : 0; w.mu = load ? mu / load : 0; w.on = on || (touch ? 'desk' : ''); return Tw;
  }
  touchHull() {
    for (const h of this.hull) {
      const b = h.b, x = b.out(h.l, T1); if (x[1] > 7.5) { h.on = 0; continue; }
      let d = deskDist(x[0], x[1], x[2]), P = null; for (const p of this.hullNear[b === this.ch ? 0 : b === this.ax[0] ? 1 : 2]) { const X = x[0] - p.x, Y = x[1] - p.y, Z = x[2] - p.z; if (X * X + Y * Y + Z * Z > p.reach * p.reach) continue; const e = propDist(p, x[0], x[1], x[2]); if (e < d) { d = e; P = p; } }
      if (d >= 0) { h.on = 0; continue; } grad(P, x[0], x[1], x[2], d); const v = b.velAt(x, T2), vn = v[0] * N[0] + v[1] * N[1] + v[2] * N[2], Fn = max(0, 420000 * -d - 1500 * vn); if (!h.on) { h.on = 1; h.an[0] = x[0]; h.an[1] = x[1]; h.an[2] = x[2]; }
      const g = [0, 0, 0]; let gn = 0; for (let i = 0; i < 3; i++) gn += (h.an[i] - x[i]) * N[i]; for (let i = 0; i < 3; i++) g[i] = (h.an[i] - x[i] - gn * N[i]) * 260000 - (v[i] - vn * N[i]) * 700; const F = hypot(...g), cap = 0.34 * Fn; if (F > cap) { const q = cap / F; for (let i = 0; i < 3; i++) { g[i] *= q; h.an[i] = x[i] + g[i] / 260000; } this.scrape += hypot(v[0] - vn * N[0], v[1] - vn * N[1], v[2] - vn * N[2]); }
      b.force(x, g[0] + N[0] * Fn, g[1] + N[1] * Fn, g[2] + N[2] * Fn);
    }
  }
  // Eight rigid rods with ball ends, solved together a few times each step.
  solveLinks(h) {
    const c = this.ch;
    for (const l of this.links) {
      const b = l.ax, A = b.out(l.a, l.A), C = c.out(l.c, l.C), n = l.n; const x = C[0] - A[0], y = C[1] - A[1], z = C[2] - A[2], L = sqrt(x * x + y * y + z * z); n[0] = x / L; n[1] = y / L; n[2] = z / L;
      for (let i = 0; i < 3; i++) { l.ra[i] = A[i] - b.p[i]; l.rc[i] = C[i] - c.p[i]; } l.ca = cross(l.ra, n, l.ca); l.cc = cross(l.rc, n, l.cc); l.ja = mul(b.J, l.ca, l.ja); l.jc = mul(c.J, l.cc, l.jc);
      l.k = 1 / (b.im + c.im + dot(l.ca, l.ja) + dot(l.cc, l.jc)); l.b = 0.12 / h * (L - l.len); this.push(l, l.P);
    }
    for (let it = 0; it < 9; it++) for (const l of this.links) { const b = l.ax, dv = (c.v[0] - b.v[0]) * l.n[0] + (c.v[1] - b.v[1]) * l.n[1] + (c.v[2] - b.v[2]) * l.n[2] + dot(l.cc, c.w) - dot(l.ca, b.w), p = -(dv + l.b) * l.k; l.P += p; this.push(l, p); }
  }
  push(l, p) { const c = this.ch, b = l.ax, n = l.n; for (let i = 0; i < 3; i++) { c.v[i] += n[i] * p * c.im; b.v[i] -= n[i] * p * b.im; c.w[i] += l.jc[i] * p; b.w[i] -= l.ja[i] * p; } }
}
const T1 = [0, 0, 0], T2 = [0, 0, 0], N = [0, 1, 0], CO = [], SI = []; for (let j = 0; j < NA; j++) { CO.push(cos(j / NA * 2 * PI)); SI.push(sin(j / NA * 2 * PI)); }
const cross = (a, b, o = [0, 0, 0]) => { o[0] = a[1] * b[2] - a[2] * b[1]; o[1] = a[2] * b[0] - a[0] * b[2]; o[2] = a[0] * b[1] - a[1] * b[0]; return o; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mul = (M, v, o = [0, 0, 0]) => { o[0] = M[0] * v[0] + M[1] * v[1] + M[2] * v[2]; o[1] = M[3] * v[0] + M[4] * v[1] + M[5] * v[2]; o[2] = M[6] * v[0] + M[7] * v[1] + M[8] * v[2]; return o; };
function grad(P, x, y, z, d) {
  if (!P && x > DESK.x0 + 0.4 && x < DESK.x1 - 0.4 && z > DESK.z0 + 0.4 && z < DESK.z1 - 0.4) { N[0] = N[2] = 0; N[1] = 1; return; }
  const e = 0.012, f = P ? (a, b, c) => propDist(P, a, b, c) : deskDist; let a = f(x + e, y, z) - d, b = f(x, y + e, z) - d, c = f(x, y, z + e) - d; const l = sqrt(a * a + b * b + c * c); if (l < 1e-9) { N[0] = N[2] = 0; N[1] = 1; return; } N[0] = a / l; N[1] = b / l; N[2] = c / l;
}
