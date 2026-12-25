// Everything on the desk that moves when the truck touches it. Same method as the truck: small rigid bodies on stiff, sticky contact points.
// A thing sleeps until something touches it, so an untouched desk costs nothing.
import { Body, grad, N } from './body.js';
import { feel, nearEdge, rod, wrap } from './skin.js';
import { FLOOR, ground, near, propDist, props, saw, SAW } from './world.js';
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

// fine points over a loose thing, made the first time it is touched; pencils and pens are felt along their middle, with a radius
function dress(p) {
  const s = p.s, c = p.free.com, k = p.kind, f = (x, y, z) => p.sdf(s, x + c[0], y + c[1], z + c[2]), R = s.r; if (k === 'ball') return [];
  if (k === 'hex' || k === 'pen') return rod(s.L, Math.ceil(s.L * 2 / 0.3), R * 0.9);
  const B = k === 'box' ? [s.a, s.b, s.c] : k === 'mug' ? [7, 4.8, 4.2] : [s.bx, s.h, s.bz], fine = k === 'mug' ? 0.55 : 0.27; return wrap(k === 'cap' && !s.tipped ? (x, y, z) => max(f(x, y, z), -y - c[1]) : f, [-B[0], B[0], -B[1], B[1], -B[2], B[2]].map(v => v * 1.02), fine, k === 'mug' ? 1.6 : 0.8);
}

export class Loose {
  constructor(truck) {
    this.truck = truck; this.all = []; this.awake = new Set(); this.saw = saw.body = new Hinge(); this.add(props.filter(p => p.free));
  }
  add(list) {
    this.all.push(...list); for (const p of list) { const f = p.free; p.home ??= { m: [...p.m], x: p.x, y: p.y, z: p.z }; const b = p.body = new Body(f.m, f.I); b.soft = min(1, f.m / 28); f.k = min(5e6, 0.085 * f.m / (DT * DT)); f.c = min(0.75 * sqrt(f.k * f.m / 4), 0.05 * f.m / DT); f.P = f.pts.map(l => ({ l: l.map((v, i) => v - f.com[i]), on: 0, an: [0, 0, 0] })); f.skin = null; p.felt = []; this.home(p); }
  }
  home(p) { const b = p.body, h = p.home, c = p.free.com; for (let i = 0; i < 3; i++) b.p[i] = [h.x, h.y, h.z][i] + h.m[i * 3] * c[0] + h.m[i * 3 + 1] * c[1] + h.m[i * 3 + 2] * c[2]; quat(h.m, b.q); b.v.fill(0); b.w.fill(0); b.f.fill(0); b.t.fill(0); b.update(); p.m = b.R; p.gone = 0; p.still = 0; for (const q of p.free.P) q.on = 0; this.awake.delete(p); this.place(p); }
  place(p) { const b = p.body, R = b.R, c = p.free.com; p.x = b.p[0] - R[0] * c[0] - R[1] * c[1] - R[2] * c[2]; p.y = b.p[1] - R[3] * c[0] - R[4] * c[1] - R[5] * c[2]; p.z = b.p[2] - R[6] * c[0] - R[7] * c[1] - R[8] * c[2]; }
  clear(h, r) { const t = this.truck.ch.p; return hypot(t[0] - h.x, t[2] - h.z) > 13 + r; } // the truck is not standing there
  tidy() { if (this.clear(SAW, 12)) this.saw.reset(); for (const p of this.all) if (p.off) continue; else if (this.clear(p.home, p.reach)) this.home(p); else this.lose(p); }
  lose(p) { this.awake.delete(p); p.gone = 1e-6; p.x = p.z = p.body.p[0] = 1e4; }
  wake(p) { if (this.awake.has(p) || p.gone) return; p.still = 0; this.awake.add(p); p.near = this.around(p); const a = p.body.p; for (const o of this.all) if (o !== p && !this.awake.has(o)) { const b = o.body.p, r = p.reach + o.reach; if ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 < r * r) this.wake(o); } }
  around(p) { return near(...p.body.p, p.reach + 1.5, p.near || []).filter(o => o !== p); }
  push(p, x, y, z, fx, fy, fz) { X[0] = x; X[1] = y; X[2] = z; p.body.force(X, fx, fy, fz); if (p.free) { if (!this.awake.has(p)) this.wake(p); p.still = 0; } }
  scan(n) {
    const t = this.truck, lim = n * DT;
    for (const p of this.awake) { const b = p.body, a = b.p; if (!p.free.skin) { p.free.skin = dress(p); for (const q of p.free.skin) q.at = (l, o) => b.out(l, o); }
      p.near = this.around(p); for (const s of t.solids) { const o = s.w ? s.w.c : s.body.p; if (hypot(o[0] - a[0], o[1] - a[1], o[2] - a[2]) < s.reach + p.reach + 0.6) { s.x = o[0]; s.y = o[1]; s.z = o[2]; p.near.push(s); } }
      let v = 0; for (const o of p.near) if (o.free) v = max(v, hypot(...o.body.v) + hypot(...o.body.w) * o.reach); // whichever of them is coming, it must be seen in time
      feel(p.free.skin, p.felt, p.near, 0.1 + (v + hypot(...b.v) + hypot(...b.w) * p.reach + (p.near.at(-1)?.truck ? hypot(...t.ch.v) : 0)) * lim, propDist, nearEdge(a, p.reach + 0.5), p.kind === 'hex' || p.kind === 'pen' ? p.s.r : 0); }
  }
  frame() { // once a picture: who is near whom, who may sleep, what has fallen
    for (const p of this.awake) if (p.body.p[1] < FLOOR - 4 || p.look?.dust !== undefined && p.body.p[1] < FLOOR + p.s.r * 0.45) this.lose(p); // a dust ball crushed flat is gone for a while
    for (const p of this.all) if (p.gone && !p.off && (p.gone += 1 / 60) > 4) { const h = p.home; if (this.clear(h, p.reach) && !this.all.some(o => o !== p && !o.gone && hypot(o.x - h.x, o.y - h.y, o.z - h.z) < o.reach + p.reach)) this.home(p); }
  }
  // One point x of p is d deep in P (or the desk, if null).
  touch(p, q, x, d, P, ball, h, share) {
    const f = p.free, b = p.body; grad(P, x[0], x[1], x[2], d + ball, propDist); if (d < -0.3 && P && P.free && P.kind === 'box' && N[0] * (b.p[0] - P.body.p[0]) + N[1] * (b.p[1] - P.body.p[1]) + N[2] * (b.p[2] - P.body.p[2]) < 0) { N[0] = -N[0]; N[1] = -N[1]; N[2] = -N[2]; } // past the middle of something thin: back the way it came, not out of the far side
    const n0 = N[0], n1 = N[1], n2 = N[2]; if (ball) { x[0] -= n0 * ball; x[1] -= n1 * ball; x[2] -= n2 * ball; }
    const v = b.velAt(x, V), M = P && P.body; if (M) { M.velAt(x, U); v[0] -= U[0]; v[1] -= U[1]; v[2] -= U[2]; } if (P && P.truck) p.held = true;
    const vn = v[0] * n0 + v[1] * n1 + v[2] * n2, pair = M && P.free, k = (pair ? min(0.0255 / (DT * DT) * min(f.m, P.free.m), 4e6) : f.k) * share, c = (pair ? min(f.c, P.free.c) * 0.4 : f.c) * share, Fn = max(0, k * min(-d, pair ? 0.9 : P ? 0.5 : 1.5) - c * vn), tx = v[0] - vn * n0, ty = v[1] - vn * n1, tz = v[2] - vn * n2;
    if (P && d < -0.1) { // squeezed hard: ease the two apart without adding any speed
      const g = min(0.006, (-d - 0.1) * 0.08) * share, m = M && M.p && (!P.free || this.awake.has(P)) ? M.m / (b.m + M.m) : 1, i = g * m, j = g - i; b.p[0] += n0 * i; b.p[1] += n1 * i; b.p[2] += n2 * i; if (j) { M.p[0] -= n0 * j; M.p[1] -= n1 * j; M.p[2] -= n2 * j; }
    }
    // it grips like a spring anchored where it first touched, until it slides
    if (!q.on) { q.on = 1; q.an[0] = q.an[1] = q.an[2] = 0; } const s = q.an, kt = k * 0.5, ct = c * 0.6; s[0] += tx * h; s[1] += ty * h; s[2] += tz * h; const sn = s[0] * n0 + s[1] * n1 + s[2] * n2; s[0] -= sn * n0; s[1] -= sn * n1; s[2] -= sn * n2;
    let fx = -kt * s[0] - ct * tx, fy = -kt * s[1] - ct * ty, fz = -kt * s[2] - ct * tz; const F = hypot(fx, fy, fz), cap = P && P.slick ? 0 : Fn * f.grip; if (F > cap) { const g = cap / F; fx *= g; fy *= g; fz *= g; s[0] = -fx / kt; s[1] = -fy / kt; s[2] = -fz / kt; }
    fx += n0 * Fn; fy += n1 * Fn; fz += n2 * Fn; const cx = x[0], cy = x[1], cz = x[2]; b.force(x, fx, fy, fz); if (M) { if (P.free && !this.awake.has(P)) { if (hypot(...b.v) > 1.5 || Fn > 981 * P.free.m * 0.5) this.wake(P); } if (!P.free || this.awake.has(P)) { X[0] = cx; X[1] = cy; X[2] = cz; M.force(X, -fx, -fy, -fz); } } else if (P && P.press) P.press(cx, cy, cz, Fn);
  }
  begin() { for (const p of this.awake) { const b = p.body; b.f[1] -= 981 * b.m; } }
  step(h) {
    this.saw.step(h);
    for (const o of this.truck.solids) { const c = o.w ? o.w.c : o.body.p; o.x = c[0]; o.y = c[1]; o.z = c[2]; }
    for (const p of this.awake) { const f = p.free, b = p.body, round = p.kind === 'ball' || p.kind === 'pen' ? p.s.r : 0; p.held = false; // round things: a radius about each point
      for (const q of f.P) {
        const x = b.out(q.l, X), ax = x[0], ay = x[1], az = x[2]; let d = ground(ax, ay, az), P = null; for (const o of p.near) { const i = ax - o.x, j = ay - o.y, k = az - o.z, r = o.reach + round; if (i * i + j * j + k * k > r * r) continue; const e = propDist(o, ax, ay, az); if (e < d) { d = e; P = o; } }
        d -= round; if (d >= 0) q.on = 0; else this.touch(p, q, x, d, P, round, h, 1);
      }
      const thick = p.kind === 'hex' ? p.s.r : round, felt = p.felt; let n = 0;
      for (const q of p.felt) { const x = b.out(q.l, X), P = q.o; q.d = (P ? propDist(P, x[0], x[1], x[2]) : ground(x[0], x[1], x[2])) - thick; if (q.d < -0.02) n++; else q.on = 0; }
      const share = 6 / max(6, n); if (n) for (const q of felt) if (q.d < -0.02) this.touch(p, q, b.out(q.l, X), q.d, q.o, thick, h, share); }
    for (const p of this.awake) { const b = p.body; b.kick(h); const k = 1 - (p.kind === 'ball' ? 0.9 : 0.5) * h; for (let i = 0; i < 3; i++) { b.w[i] *= k; b.f[i] = b.t[i] = 0; } const v = hypot(...b.v); const fast = b.p[1] > 0 ? 260 : 430; if (v > fast) for (let i = 0; i < 3; i++) b.v[i] *= fast / v; const spin = hypot(...b.w) * p.reach; if (spin > 500) for (let i = 0; i < 3; i++) b.w[i] *= 500 / spin; b.drift(h); if (p.kind === 'ball') { const d = ground(...b.p) - p.s.r + 0.3; if (d < 0) { b.p[1] -= d; if (b.v[1] < 0) b.v[1] *= 0.5; } } b.update(); this.place(p); // however hard a ball is trodden on, it is not pushed into the floor
      if (hypot(...b.v) < 0.5 && hypot(...b.w) * p.reach < 0.8) p.still += h; else p.still = 0; }
    // things leaning on each other fall asleep together, or not at all
    const calm = q => !q.held && (!q.free || !this.awake.has(q) || q.still > 0.35); let doze = null; for (const p of this.awake) if (calm(p) && p.near.every(calm)) (doze ??= []).push(p); if (doze) for (const p of doze) { p.body.v.fill(0); p.body.w.fill(0); this.awake.delete(p); }
  }
}
