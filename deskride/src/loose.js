// Everything on the desk that moves when the truck touches it. Same method as the truck: small rigid bodies on stiff, sticky contact points.
// A thing sleeps until something touches it, so an untouched desk costs nothing.
import { Body, grad, N } from './body.js';
import { DESK, deskDist, near, propDist, props, saw, SAW } from './world.js';
const { sqrt, max, min, cos, sin, asin, abs } = Math, DT = 1 / 1440, X = [0, 0, 0], V = [0, 0, 0], U = [0, 0, 0];
const hypot = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot guards against overflow and is many times slower

function quat(m, q) { // rotation matrix (rows) to quaternion
  const t = m[0] + m[4] + m[8]; if (t > 0) { const s = sqrt(t + 1) * 2; q[3] = s / 4; q[0] = (m[7] - m[5]) / s; q[1] = (m[2] - m[6]) / s; q[2] = (m[3] - m[1]) / s; } else if (m[0] > m[4] && m[0] > m[8]) { const s = sqrt(1 + m[0] - m[4] - m[8]) * 2; q[3] = (m[7] - m[5]) / s; q[0] = s / 4; q[1] = (m[1] + m[3]) / s; q[2] = (m[2] + m[6]) / s; } else if (m[4] > m[8]) { const s = sqrt(1 + m[4] - m[0] - m[8]) * 2; q[3] = (m[2] - m[6]) / s; q[0] = (m[1] + m[3]) / s; q[1] = s / 4; q[2] = (m[5] + m[7]) / s; } else { const s = sqrt(1 + m[8] - m[0] - m[4]) * 2; q[3] = (m[3] - m[1]) / s; q[0] = (m[2] + m[6]) / s; q[1] = (m[5] + m[7]) / s; q[2] = s / 4; }
}
// The clipboard turns only about the tube it lies on, until an end meets the desk.
class Hinge {
  constructor() { this.soft = 1; this.m = 180; this.I = 180 * SAW.c * SAW.c / 3; this.max = asin(SAW.r * 2 / SAW.c) - 0.004; this.reset(); }
  reset() { this.a = this.max; this.w = 0; this.t = 0; this.sync(); }
  velAt(x, o) { o[0] = 0; o[1] = -this.w * (x[2] - SAW.z); o[2] = this.w * (x[1] - SAW.r); return o; }
  force(x, fx, fy, fz) { this.t += (x[1] - SAW.r) * fz - (x[2] - SAW.z) * fy; }
  step(h) { this.w += (this.t + (this.a > 0 ? 9e3 : -9e3)) / this.I * h; this.w *= 1 - 1.5 * h; this.t = 0; this.a += this.w * h; if (abs(this.a) > this.max) { this.a = this.max * Math.sign(this.a); if (this.w * this.a > 0) this.w *= -0.12; } this.sync(); }
  sync() { const c = cos(this.a), s = sin(this.a), u = SAW.r + SAW.t; saw.m[4] = saw.m[8] = c; saw.m[5] = -s; saw.m[7] = s; saw.y = SAW.r + c * u; saw.z = SAW.z + s * u; }
}

export class Loose {
  constructor(truck) {
    this.truck = truck; this.all = props.filter(p => p.free); this.awake = new Set(); this.saw = saw.body = new Hinge();
    for (const p of this.all) { const f = p.free; p.home ??= { m: [...p.m], x: p.x, y: p.y, z: p.z }; const b = p.body = new Body(f.m, f.I); b.soft = min(1, f.m / 28); f.k = min(400000, 0.085 * f.m / (DT * DT)); f.c = min(0.75 * sqrt(f.k * f.m / 4), 0.05 * f.m / DT); f.P = f.pts.map(l => ({ l: l.map((v, i) => v - f.com[i]), on: 0, an: [0, 0, 0] })); this.home(p); }
  }
  home(p) { const b = p.body, h = p.home, c = p.free.com; for (let i = 0; i < 3; i++) b.p[i] = [h.x, h.y, h.z][i] + h.m[i * 3] * c[0] + h.m[i * 3 + 1] * c[1] + h.m[i * 3 + 2] * c[2]; quat(h.m, b.q); b.v.fill(0); b.w.fill(0); b.f.fill(0); b.t.fill(0); b.update(); p.m = b.R; p.gone = 0; p.still = 0; for (const q of p.free.P) q.on = 0; this.awake.delete(p); this.place(p); }
  place(p) { const b = p.body, R = b.R, c = p.free.com; p.x = b.p[0] - R[0] * c[0] - R[1] * c[1] - R[2] * c[2]; p.y = b.p[1] - R[3] * c[0] - R[4] * c[1] - R[5] * c[2]; p.z = b.p[2] - R[6] * c[0] - R[7] * c[1] - R[8] * c[2]; }
  clear(h, r) { const t = this.truck.ch.p; return hypot(t[0] - h.x, t[2] - h.z) > 13 + r; } // the truck is not standing there
  tidy() { if (this.clear(SAW, 12)) this.saw.reset(); for (const p of this.all) if (this.clear(p.home, p.reach)) this.home(p); else this.lose(p); }
  lose(p) { this.awake.delete(p); p.gone = 1e-6; p.x = p.z = p.body.p[0] = 1e4; }
  wake(p) { if (this.awake.has(p) || p.gone) return; p.still = 0; this.awake.add(p); p.near = this.around(p); const a = p.body.p; for (const o of this.all) if (o !== p && !this.awake.has(o)) { const b = o.body.p, r = p.reach + o.reach; if ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 < r * r) this.wake(o); } }
  around(p) { return near(...p.body.p, p.reach + 1.5, p.near || []).filter(o => o !== p); }
  push(p, x, y, z, fx, fy, fz) { X[0] = x; X[1] = y; X[2] = z; p.body.force(X, fx, fy, fz); if (p.free) { if (!this.awake.has(p)) this.wake(p); p.still = 0; } }
  frame() { // once a picture: who is near whom, who may sleep, what has fallen
    for (const p of this.awake) { p.near = this.around(p); if (p.body.p[1] < -40) this.lose(p); }
    for (const p of this.all) if (p.gone && (p.gone += 1 / 60) > 4) { const h = p.home; if (this.clear(h, p.reach) && !this.all.some(o => o !== p && !o.gone && hypot(o.x - h.x, o.y - h.y, o.z - h.z) < o.reach + p.reach)) this.home(p); }
  }
  begin() { for (const p of this.awake) { const b = p.body; b.f[1] -= 981 * b.m; } }
  step(h) {
    this.saw.step(h);
    for (const p of this.awake) { const f = p.free, b = p.body, ball = p.kind === 'ball' || p.kind === 'pen' ? p.s.r : 0; // round things: a radius about each point
      for (const q of f.P) {
        const x = b.out(q.l, X), ax = x[0], ay = x[1], az = x[2]; let d = deskDist(ax, ay, az), P = null; for (const o of p.near) { const i = ax - o.x, j = ay - o.y, k = az - o.z, r = o.reach + ball; if (i * i + j * j + k * k > r * r) continue; const e = propDist(o, ax, ay, az); if (e < d) { d = e; P = o; } }
        d -= ball; if (d >= 0) { q.on = 0; continue; } grad(P, ax, ay, az, d + ball, propDist); const n0 = N[0], n1 = N[1], n2 = N[2]; if (ball) { x[0] -= n0 * ball; x[1] -= n1 * ball; x[2] -= n2 * ball; }
        const v = b.velAt(x, V), M = P && P.body; if (M) { M.velAt(x, U); v[0] -= U[0]; v[1] -= U[1]; v[2] -= U[2]; }
        const vn = v[0] * n0 + v[1] * n1 + v[2] * n2, pair = M && P.free, k = pair ? min(f.k, P.free.k) * 0.3 : f.k, c = pair ? min(f.c, P.free.c) * 0.4 : f.c, Fn = max(0, k * min(-d, 0.25) - c * vn), tx = v[0] - vn * n0, ty = v[1] - vn * n1, tz = v[2] - vn * n2;
        // it grips like a spring anchored where it first touched, until it slides
        if (!q.on) { q.on = 1; q.an[0] = q.an[1] = q.an[2] = 0; } const s = q.an, kt = k * 0.5, ct = c * 0.6; s[0] += tx * h; s[1] += ty * h; s[2] += tz * h; const sn = s[0] * n0 + s[1] * n1 + s[2] * n2; s[0] -= sn * n0; s[1] -= sn * n1; s[2] -= sn * n2;
        let fx = -kt * s[0] - ct * tx, fy = -kt * s[1] - ct * ty, fz = -kt * s[2] - ct * tz; const F = hypot(fx, fy, fz), cap = Fn * f.grip; if (F > cap) { const g = cap / F; fx *= g; fy *= g; fz *= g; s[0] = -fx / kt; s[1] = -fy / kt; s[2] = -fz / kt; }
        fx += n0 * Fn; fy += n1 * Fn; fz += n2 * Fn; const cx = x[0], cy = x[1], cz = x[2]; b.force(x, fx, fy, fz); if (M) { if (P.free && !this.awake.has(P)) { if (hypot(...b.v) > 1.5 || Fn > 981 * P.free.m * 0.5) this.wake(P); } if (!P.free || this.awake.has(P)) { X[0] = cx; X[1] = cy; X[2] = cz; M.force(X, -fx, -fy, -fz); } } else if (P && P.press) P.press(cx, cy, cz, Fn);
      } }
    for (const p of this.awake) { const b = p.body; b.kick(h); const k = 1 - (p.kind === 'ball' ? 0.9 : 0.5) * h; for (let i = 0; i < 3; i++) { b.w[i] *= k; b.f[i] = b.t[i] = 0; } b.drift(h); b.update(); this.place(p);
      if (hypot(...b.v) < 0.5 && hypot(...b.w) * p.reach < 0.8) p.still += h; else p.still = 0; }
    // things leaning on each other fall asleep together, or not at all
    const calm = q => !q.free || !this.awake.has(q) || q.still > 0.35; let doze = null; for (const p of this.awake) if (calm(p) && p.near.every(calm)) (doze ??= []).push(p); if (doze) for (const p of doze) { p.body.v.fill(0); p.body.w.fill(0); this.awake.delete(p); }
  }
}
