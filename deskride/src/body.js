// A rigid body, and the shared question every contact asks: how deep, and which way is out.
import { ground, propDist, DESK, FLOOR, ROOM } from './world.js';
const { sqrt, max } = Math;
export class Body {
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
// Distance as a tyre or the truck's body meets it. A loose thing lying on the desk has no underside to them, so it is trodden on, never swallowed.
export const touchDist = (p, x, y, z) => propDist(p, x, p.free ? max(y, p.body.p[1]) : y, z);
export const N = [0, 1, 0];
export function grad(P, x, y, z, d, f = P ? touchDist : null) {
  if (!P && (y > -1.2 ? x > DESK.x0 + 0.4 && x < DESK.x1 - 0.4 && z > DESK.z0 + 0.4 && z < DESK.z1 - 0.4 : y < FLOOR + 1 && x > ROOM.x0 + 1 && x < ROOM.x1 - 1 && z > ROOM.z0 + 1 && z < ROOM.z1 - 1)) { N[0] = N[2] = 0; N[1] = 1; return; }
  const e = 0.012; let a, b, c; if (P) { a = f(P, x + e, y, z) - d; b = f(P, x, y + e, z) - d; c = f(P, x, y, z + e) - d; } else { a = ground(x + e, y, z) - d; b = ground(x, y + e, z) - d; c = ground(x, y, z + e) - d; }
  const l = sqrt(a * a + b * b + c * c); if (l < 1e-9) { N[0] = N[2] = 0; N[1] = 1; return; } N[0] = a / l; N[1] = b / l; N[2] = c / l;
}
