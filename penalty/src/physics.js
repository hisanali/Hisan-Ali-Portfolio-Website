// The ball, the frame, the net and the keeper's body as solid things. The spot is the origin; the goal line's far edge is at z = 11.
import { Vector3 as V3, Quaternion as Q4 } from 'three';
export const R = 0.11, G = 9.81, LINE = 11, GOAL = { half: 3.66, h: 2.44, post: 0.06, z: 10.94, top: 1.5, depth: 2.05 };
const DRAG = 0.0135, MAGNUS = 0.0046, MU = 0.5, ROLL = 0.75, BOUNCE = 0.6, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const a = new V3(), n = new V3(), c = new V3(), u = new V3(), dq = new Q4();
export class Ball {
  constructor() { this.p = new V3(0, R, 0); this.v = new V3(); this.w = new V3(); this.q = new Q4(); this.events = []; this.reset(); }
  reset() { this.p.set(0, R, 0); this.v.set(0, 0, 0); this.w.set(0, 0, 0); this.goal = false; this.inside = false; this.under = false; this.wide = false; this.held = false; this.events.length = 0; }
  strike(v, w) { this.v.copy(v); this.w.copy(w); }
  get rolling() { return this.p.y <= R + 0.004 && Math.abs(this.v.y) < 0.35; }
  // Contact with a surface of normal (nx,ny,nz) that may itself be moving: restitution, friction and spin. Returns the closing speed.
  hit(nx, ny, nz, e, mu, sv) {
    n.set(nx, ny, nz); if (sv) this.v.sub(sv); const vn = this.v.dot(n); if (vn >= 0) { if (sv) this.v.add(sv); return 0; }
    c.copy(n).multiplyScalar(-R); a.copy(this.w).cross(c).add(this.v); a.addScaledVector(n, -a.dot(n)); const slip = a.length(), jn = -(1 + e) * vn; this.v.addScaledVector(n, jn);
    if (slip > 1e-5) { const j = Math.min(mu * jn, slip * 0.4); a.multiplyScalar(-j / slip); this.v.add(a); this.w.add(c.cross(a).multiplyScalar(1.5 / (R * R))); }
    if (sv) this.v.add(sv); return -vn;
  }
  // A swept test keeps a fast ball from passing through a post or a glove between two instants.
  capsule(x0, y0, z0, x1, y1, z1, r, e, mu, sv) {
    const p = this.p; a.set(x1 - x0, y1 - y0, z1 - z0); const t = clamp(((p.x - x0) * a.x + (p.y - y0) * a.y + (p.z - z0) * a.z) / (a.lengthSq() || 1), 0, 1), dx = p.x - x0 - a.x * t, dy = p.y - y0 - a.y * t, dz = p.z - z0 - a.z * t, d = Math.hypot(dx, dy, dz);
    if (d >= R + r || d < 1e-6) return 0; p.x += dx / d * (R + r - d); p.y += dy / d * (R + r - d); p.z += dz / d * (R + r - d); return this.hit(dx / d, dy / d, dz / d, e, mu, sv);
  }
  step(dt, net, touch) { if (this.held) return; const k = Math.max(1, Math.ceil(this.v.length() * dt / 0.045)); for (let i = 0; i < k; i++) { this.sub(dt / k); if (touch) touch((i + 1) / k); if (this.held) return; } if (net) net.catch(this, dt); }
  sub(dt) {
    const { p, v, w } = this, s = v.length(), ground = this.rolling; v.addScaledVector(v, -DRAG * s * dt); a.copy(w).cross(v).multiplyScalar(MAGNUS * dt); if (ground) a.y = 0; v.add(a);
    if (ground) { p.y = R; v.y = 0; const sx = v.x + w.z * R, sz = v.z - w.x * R, sl = Math.hypot(sx, sz); if (sl > 0.02) { const j = Math.min(MU * G * dt, sl * 0.4), fx = -sx / sl * j, fz = -sz / sl * j; v.x += fx; v.z += fz; w.z += fx * 1.5 / R; w.x -= fz * 1.5 / R; }
      const h = Math.hypot(v.x, v.z), f = h > 0 ? Math.max(0, h - ROLL * dt) / h : 0; v.x *= f; v.z *= f; if (sl <= 0.05) { w.x = v.z / R; w.z = -v.x / R; } w.y *= Math.exp(-2.5 * dt);
    } else { v.y -= G * dt; w.multiplyScalar(Math.exp(-0.12 * dt)); }
    const pz = p.z, px = p.x, py = p.y; p.addScaledVector(v, dt); if (p.y < R) { p.y = R; const e = this.hit(0, 1, 0, BOUNCE, MU); if (e > 0.9) this.events.push({ type: 'bounce', e }); if (v.y < 0.35) v.y = 0; }
    if (Math.abs(p.z - GOAL.z) < 0.35 && Math.abs(p.x) < 4.1 && p.y < 2.9) this.frame();
    if (pz <= GOAL.z && p.z > GOAL.z) this.under = Math.abs(p.x) < GOAL.half + GOAL.post && p.y < GOAL.h + GOAL.post; else if (pz > GOAL.z && p.z <= GOAL.z) this.under = false; // which side of the net it is on
    // over the line means all of it: the near side of the ball past the far edge of the line, between the posts and under the bar
    const gate = LINE + R; if (pz <= gate && p.z > gate) { const t = (gate - pz) / (p.z - pz || 1), x = px + (p.x - px) * t, y = py + (p.y - py) * t; if (Math.abs(x) < GOAL.half && y < GOAL.h) { this.inside = true; if (!this.goal) { this.goal = true; this.events.push({ type: 'goal', x, y, v: v.length() }); } } else if (!this.wide) { this.wide = true; this.events.push({ type: 'wide', x, y }); } }
    if (pz > LINE && p.z <= LINE) this.inside = false; // out again through the mouth
    for (const [k, lim, sg] of [['x', 13, 1], ['x', 13, -1], ['z', 17.2, 1], ['z', 12, -1]]) if (p[k] * sg > lim - R && (k === 'x' || p.y < 1.2)) { p[k] = sg * (lim - R); if (v[k] * sg > 0) { v[k] *= -0.4; this.events.push({ type: 'board', e: Math.abs(v[k]) }); } }
    const wl = w.length(); if (wl > 1e-4) { dq.setFromAxisAngle(a.copy(w).multiplyScalar(1 / wl), wl * dt); this.q.premultiply(dq).normalize(); }
  }
  frame() { const h = GOAL.half + GOAL.post, y = GOAL.h + GOAL.post, z = GOAL.z, r = GOAL.post, e = Math.max(this.capsule(-h, 0, z, -h, y, z, r, 0.74, 0.25), this.capsule(h, 0, z, h, y, z, r, 0.74, 0.25), this.capsule(-h, y, z, h, y, z, r, 0.74, 0.25)); if (e > 0.6) this.events.push({ type: 'post', e, x: this.p.x, y: this.p.y, bar: this.p.y > GOAL.h - 0.1 }); }
}
// A hanging net: cords as springs that only pull, held at the frame, the ground bar and the rear supports.
export class Net {
  constructor() {
    this.x = []; this.pin = []; this.sheets = []; const W = GOAL.half + GOAL.post, H = GOAL.h + GOAL.post, z0 = GOAL.z, P = [[z0, H], [z0 + GOAL.top, H - 0.02], [z0 + GOAL.depth, 0.02]];
    const nu = 28, nr = 6, nb = 10, rows = []; for (let j = 0; j <= nr; j++) rows.push([z0 + GOAL.top * j / nr, H - 0.02 * j / nr]); for (let j = 1; j <= nb; j++) { const t = j / nb; rows.push([P[1][0] + (P[2][0] - P[1][0]) * t, P[1][1] + (P[2][1] - P[1][1]) * t]); }
    this.sheet(nu, rows.length - 1, (i, j) => [-W + 2 * W * i / nu, rows[j][1], rows[j][0]], (i, j) => j === 0 || j === rows.length - 1 || (j === nr && (i === 0 || i === nu)) || i === 0 || i === nu ? 1 : 0, 1.035);
    for (const s of [-1, 1]) this.sheet(8, 10, (i, j) => { const y = H - (H - 0.02) * j / 10, back = z0 + GOAL.top + (GOAL.depth - GOAL.top) * j / 10; return [s * W, y, z0 + (back - z0) * i / 8]; }, (i, j) => i === 0 || j === 10 || j === 0 || i === 8 ? 1 : 0, 1.03, s);
    this.n = this.x.length / 3; this.p = Float32Array.from(this.x); this.o = Float32Array.from(this.x); this.home = Float32Array.from(this.x); this.L = Float32Array.from(this.links.map(l => l[2])); this.I = Uint16Array.from(this.links.flatMap(l => [l[0], l[1]])); this.awake = 0; for (let i = 0; i < 240; i++) this.relax(1 / 120, 3, 0.96); this.rest = this.p.slice(); this.o.set(this.p);
  }
  sheet(nu, nv, at, pin, slack, side = 0) { const base = this.x.length / 3, id = (i, j) => base + j * (nu + 1) + i, L = this.links ||= []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { this.x.push(...at(i, j)); this.pin.push(pin(i, j)); } const d = (p, q) => Math.hypot(this.x[p * 3] - this.x[q * 3], this.x[p * 3 + 1] - this.x[q * 3 + 1], this.x[p * 3 + 2] - this.x[q * 3 + 2]) * slack;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { if (i < nu) L.push([id(i, j), id(i + 1, j), d(id(i, j), id(i + 1, j))]); if (j < nv) L.push([id(i, j), id(i, j + 1), d(id(i, j), id(i, j + 1))]); } const tri = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) tri.push(id(i, j), id(i + 1, j), id(i, j + 1), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)); this.sheets.push({ base, nu, nv, tri, side }); }
  reset() { this.p.set(this.rest); this.o.set(this.rest); this.awake = 0; }
  relax(dt, it, damp) { const { p, o, pin, I, L } = this, g = G * dt * dt; for (let i = 0; i < this.n; i++) { if (pin[i]) continue; const k = i * 3; for (let c = 0; c < 3; c++) { const x = p[k + c], v = (x - o[k + c]) * damp; o[k + c] = x; p[k + c] = x + v - (c === 1 ? g : 0); } if (p[k + 1] < 0.015) p[k + 1] = 0.015; }
    for (let q = 0; q < it; q++) for (let l = 0; l < L.length; l++) { const A = I[l * 2] * 3, B = I[l * 2 + 1] * 3, dx = p[B] - p[A], dy = p[B + 1] - p[A + 1], dz = p[B + 2] - p[A + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 <= L[l] * L[l]) continue; const d = Math.sqrt(d2), wa = pin[A / 3] ? 0 : 1, wb = pin[B / 3] ? 0 : 1; if (!wa && !wb) continue; const s = (d - L[l]) / d / (wa + wb); p[A] += dx * s * wa; p[A + 1] += dy * s * wa; p[A + 2] += dz * s * wa; p[B] -= dx * s * wb; p[B + 1] -= dy * s * wb; p[B + 2] -= dz * s * wb; } }
  step(dt) { if (this.awake <= 0) return; this.awake -= dt; this.relax(dt, 5, 0.988); }
  // Ball against cords: the cords give way, the ball gives up its speed.
  catch(b, dt) {
    const { p, v } = b, W = GOAL.half, near = p.z > GOAL.z - 0.2 && p.z < GOAL.z + GOAL.depth + 1 && Math.abs(p.x) < W + 0.9 && p.y < GOAL.h + 0.7; if (!near) return; const sg = b.under ? 1 : -1; let got = false; const P = this.p;
    for (let pass = 0; pass < 2; pass++) for (const s of this.sheets) for (let t = 0; t < s.tri.length; t += 3) {
      const A = s.tri[t] * 3, B = s.tri[t + 1] * 3, C = s.tri[t + 2] * 3; if (Math.abs(P[A] - p.x) > 0.62 || Math.abs(P[A + 1] - p.y) > 0.62 || Math.abs(P[A + 2] - p.z) > 0.62) continue;
      const e1x = P[B] - P[A], e1y = P[B + 1] - P[A + 1], e1z = P[B + 2] - P[A + 2], e2x = P[C] - P[A], e2y = P[C + 1] - P[A + 1], e2z = P[C + 2] - P[A + 2]; n.set(e1y * e2z - e1z * e2y, e1z * e2x - e1x * e2z, e1x * e2y - e1y * e2x); const l = n.length(); if (l < 1e-6) continue; n.multiplyScalar(1 / l);
      if (s.side ? n.x * s.side < 0 : n.z + n.y < 0) n.negate(); // outwards
      const rx = p.x - P[A], ry = p.y - P[A + 1], rz = p.z - P[A + 2], sd = rx * n.x + ry * n.y + rz * n.z, depth = R + 0.008 + sd * sg; if (depth <= 0 || depth > (sg > 0 ? 0.42 : 0.17)) continue;
      const d11 = e1x * e1x + e1y * e1y + e1z * e1z, d12 = e1x * e2x + e1y * e2y + e1z * e2z, d22 = e2x * e2x + e2y * e2y + e2z * e2z, r1 = rx * e1x + ry * e1y + rz * e1z, r2 = rx * e2x + ry * e2y + rz * e2z, D = d11 * d22 - d12 * d12 || 1, wb = (d22 * r1 - d12 * r2) / D, wc = (d11 * r2 - d12 * r1) / D, wa = 1 - wb - wc; if (wa < -0.02 || wb < -0.02 || wc < -0.02) continue;
      const W3 = [Math.max(0, wa), Math.max(0, wb), Math.max(0, wc)], id = [A, B, C], inv = [0, 0, 0]; let sum = 2.3; id.forEach((k, q) => { inv[q] = this.pin[k / 3] ? 0 : 16; sum += inv[q] * W3[q] * W3[q]; }); const lam = depth / sum;
      id.forEach((k, q) => { const m = lam * inv[q] * W3[q] * sg; P[k] += n.x * m; P[k + 1] += n.y * m; P[k + 2] += n.z * m; }); const m = lam * 2.3 * sg; p.x -= n.x * m; p.y -= n.y * m; p.z -= n.z * m; const vn = v.dot(n) * sg; if (vn > -0.7) v.addScaledVector(n, -sg * Math.min(m * sg / dt * 0.9, vn + 0.7)); got = true;
    }
    if (got) { const vv = v.length(); if (this.awake < 1.5 && vv > 1.5) b.events.push({ type: 'net', e: vv }); this.awake = 2.6; const k = Math.exp(-7 * dt); v.x *= k; v.z *= k; b.w.multiplyScalar(k); if (p.y < R) p.y = R; }
    // whatever the cords do, the ball stays the side it belongs
    if (b.under) { const lim = GOAL.z + GOAL.top + (GOAL.depth - GOAL.top) * (1 - clamp(p.y / GOAL.h, 0, 1)) + 0.42; if (p.z > lim) { p.z = lim; if (v.z > 0) v.z *= -0.05; } if (Math.abs(p.x) > W + 0.3) { p.x = Math.sign(p.x) * (W + 0.3); if (v.x * p.x > 0) v.x *= -0.05; } if (p.y > GOAL.h + 0.22) { p.y = GOAL.h + 0.22; if (v.y > 0) v.y *= -0.05; } }
  }
}
// Launch velocity that carries the ball through (x,y) on the goal line at speed s, given spin; found by flying the same ball ahead of time.
const ghost = new Ball(), vel = new V3(), spin = new V3();
export function solveShot(x, y, s, curl = 0, chip = false) {
  const d = LINE; let el = chip ? 0.62 : Math.atan2(y - R, d) + 4.9 * d / (s * s), az = Math.atan2(x, d), sp = s; const set = () => { vel.set(Math.sin(az) * Math.cos(el) * sp, Math.sin(el) * sp, Math.cos(az) * Math.cos(el) * sp); spin.set(chip ? -16 : -6, curl * 62, 0); };
  let t = 0; for (let i = 0; i < 14; i++) { set(); ghost.reset(); ghost.strike(vel, spin); t = 0; while (ghost.p.z < d && t < 3) { ghost.goal = true; ghost.wide = true; free(ghost, 1 / 240); t += 1 / 240; } const ey = ghost.p.y - y, ex = ghost.p.x - x; if (chip) sp = clamp(sp - ey * 0.9, 8.5, 17); else el = clamp(el - ey / d * 0.85, 0.002, 0.7); az -= ex / d * 0.9; }
  set(); return { v: vel.clone(), w: spin.clone(), t };
}
// Flight without frame, net or boards.
function free(b, dt) { const { p, v, w } = b, s = v.length(), ground = b.rolling; v.addScaledVector(v, -DRAG * s * dt); a.copy(w).cross(v).multiplyScalar(MAGNUS * dt); if (ground) a.y = 0; v.add(a); if (ground) { const sx = v.x + w.z * R, sz = v.z - w.x * R, sl = Math.hypot(sx, sz); if (sl > 0.02) { const j = Math.min(MU * G * dt, sl * 0.4), fx = -sx / sl * j, fz = -sz / sl * j; v.x += fx; v.z += fz; w.z += fx * 1.5 / R; w.x -= fz * 1.5 / R; } } else { v.y -= G * dt; w.multiplyScalar(Math.exp(-0.12 * dt)); } p.addScaledVector(v, dt); if (p.y < R) { p.y = R; b.hit(0, 1, 0, BOUNCE, MU); if (v.y < 0.35) v.y = 0; } }
// Where and when a ball in flight crosses depth z, ignoring everything in its way.
export function foresee(b, z, out) { ghost.reset(); ghost.p.copy(b.p); ghost.v.copy(b.v); ghost.w.copy(b.w); let t = 0; if (b.v.z <= 0.5) return null; while (ghost.p.z < z && t < 2.5) { free(ghost, 1 / 120); t += 1 / 120; } if (t >= 2.5) return null; out.copy(ghost.p); return t; }
