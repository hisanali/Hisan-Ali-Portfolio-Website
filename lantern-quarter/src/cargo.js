// What the working boats carry: casks with their hoops, filled sacks, willow baskets of the night's catch, and a wet net thrown down in a heap.
import * as THREE from '../vendor/three.module.js';
import { catchMap, fish } from './catch.js';
import { patch } from './gfx.js';

const { clamp } = THREE.MathUtils, { sin, cos, abs, max, PI, pow } = Math, TAU = PI * 2;
const _c = new THREE.Color(), shade = (h, k) => _c.set(h).multiplyScalar(k).getHex(), hash = (a, b = 0) => { const x = sin(a * 127.1 + b * 311.7 + 3.3) * 43758.5453; return x - Math.floor(x); };
/** Scales and wet skin, for the fish that lie in the baskets. */
export const wetFish = () => patch(new THREE.MeshStandardMaterial({ map: catchMap(), vertexColors: true, roughness: 0.3, side: THREE.DoubleSide }), { key: 'catch', wrap: '0.3' });
/** A sack laid flat, its four corners tied off in ears. */
export function lyingSack(K, x, y, z, yaw, k, over = 0) { K.push(x, y, z, yaw); const c = shade(0x8a7a5e, 0.72 + 0.35 * hash(k, 3)), n = 21, L = 0.80; K.sheet('cloth', 40, n, (u, v) => { const g = v * 2 - 1, m = max(0, 1 - g ** 6) ** 0.55, a = u * TAU, ca = cos(a), sa = sin(a), W = 0.150 + 0.062 * m, H = 0.006 + 0.092 * m, q = 0.35; const px = Math.sign(ca) * abs(ca) ** 0.80 * W * (1 + 0.03 * sin(g * 5 + k)), up = sa > 0 ? sa ** 0.75 : -(abs(sa) ** 0.45); let py = H * (1 + up * (sa > 0 ? 1.0 : 1)) + (1 - m) * 0.022 * (sa > 0 ? 1 : 1); py += sa > 0 ? 0.006 * m * sin(a * 7 + g * 9 + k) + 0.004 * sin(g * 23 + a * 3) * m : 0; return [g * L / 2, py - over * g * g, -px]; }, (u, v) => shade(c, 0.88 + 0.10 * sin(u * 40 + k) * 0.4 + 0.1 * sin(PI * clamp(u * 2, 0, 1))), null, 0.9, L); for (const s of [-1, 1]) for (const e of [-1, 1]) { const p = [s * L / 2, 0.026 - over, e * 0.150]; K.loft('cloth', [[p[0] - s * 0.03, p[1], p[2] - e * 0.02], p, [p[0] + s * 0.018, p[1] + 0.004, p[2] + e * 0.020], [p[0] + s * 0.034, p[1] + 0.002, p[2] + e * 0.036]], [[0.012, 0.008], [0.010, 0.008], [0.013, 0.009], [0.004, 0.003]], 8, c); } K.pop(); }
/** A cask on its end: bellied staves, four iron hoops, a head let in below the chime, and the bung in it. */
export function cask(K, x, y, z, s, yaw, q, c = 0x7a5a3c) {
  K.push(x, y, z, yaw); const R = 0.268 * s, H = 0.74 * s, N = 16, at = v => R * (0.80 + 0.20 * pow(sin(PI * clamp(v, 0, 1)), 0.85)), tone = Array.from({ length: N }, () => q.range(0.78, 1.12));
  K.sheet('timber', N * 3, 12, (u, v) => { const a = -u * TAU, r = at(v) - 0.0035 * s * pow(abs(cos(u * N * PI)), 24); return [cos(a) * r, v * H, sin(a) * r]; }, (u, v) => shade(c, tone[Math.min(N - 1, u * N | 0)] * (0.62 + 0.38 * clamp(v * 5, 0, 1)) * (pow(abs(cos(u * N * PI)), 24) > 0.5 ? 0.5 : 1)), null, TAU * R, H);
  for (const v of [0.045, 0.235, 0.765, 0.955]) { const h = 0.036 * s, a = at(v - h / H / 2) + 0.002, b = at(v + h / H / 2) + 0.002; K.lathe('metal', 0, v * H - h / 2, 0, [[a - 0.004, 0], [a + 0.002, 0.001], [b + 0.002, h - 0.001], [b - 0.006, h]], 30, 0x4a3c32); const e = q() * TAU; for (const d of [-0.05, 0.05]) K.rbox('iron', cos(e + d) * (a + 0.002), v * H - 0.004, sin(e + d) * (a + 0.002), 0.007, 0.007, 0.007, 0.003, 0x2c2622); }
  const r0 = at(1); K.lathe('timber', 0, H - 0.030 * s, 0, [[r0, 0.030 * s], [r0 - 0.016, 0.030 * s], [r0 - 0.020, 0.0]], 30, shade(c, 0.8)); const n = 5; for (let i = 0; i < n; i++) { const a = -r0 + 2 * r0 * i / n + 0.002, w = 2 * r0 / n - 0.004; K.sheet('timber', 4, 1, (u, v) => { const X = a + w * u, Z = Math.sqrt(max(0, (r0 - 0.014) ** 2 - X * X)); return [X, H - 0.026 * s, Z - 2 * Z * v]; }, shade(c, q.range(0.72, 1.0)), null, w, 2 * r0); } K.lathe('timber', 0, H - 0.032 * s, 0, [[r0 - 0.014, 0], [0.001, 0.0005]], 24, 0x1c140e);
  K.lathe('timber', r0 * 0.45, H - 0.027 * s, 0, [[0.022, 0], [0.020, 0.014], [0.001, 0.016]], 12, 0x9a7a52); K.pop();
}
/** A round willow basket with two rope handles, woven rod over rod. R is the rim, H how deep. */
export function creel(K, x, y, z, R, H, yaw) {
  K.push(x, y, z, yaw); const rows = 12, T = TAU, rim = v => R * (0.80 + 0.20 * v); for (let j = 0; j < rows; j++) { const v = j / (rows - 1); K.loft('rope', Array.from({ length: 57 }, (_, i) => { const a = i / 56 * T, r = rim(v) + 0.006 * cos(a * 14 + j * PI); return [cos(a) * r, 0.012 + v * (H - 0.03), sin(a) * r]; }), Array(57).fill([H / rows * 0.60, 0.0085]), 5, shade(0x8a6e46, 0.66 + 0.24 * v + 0.07 * (j % 3))); }
  K.lathe('timber', 0, 0, 0, [[rim(0), 0.006], [0.001, 0.012]], 20, 0x3a2e20); K.loft('rope', Array.from({ length: 57 }, (_, i) => { const a = i / 56 * T; return [cos(a) * (R + 0.002), H - 0.006 + 0.003 * sin(a * 28), sin(a) * (R + 0.002)]; }), Array(57).fill([0.015, 0.014]), 7, 0x7a6040);
  for (const s of [0, PI]) K.tube('rope', Array.from({ length: 13 }, (_, i) => { const a = s + (i / 12 - 0.5) * 0.72, u = i / 12 * 2 - 1; return [cos(a) * (R + 0.008 + 0.018 * (1 - u * u)), H - 0.012 + 0.075 * pow(1 - u * u, 0.6), sin(a) * (R + 0.008 + 0.018 * (1 - u * u))]; }), 0.0095, 7, 0x9a8258); K.pop();
}
let F; const kinds = () => F ??= { mackerel: fish('mackerel'), bream: fish('bream') };
/** The same with the catch in it: laid this way and that, heaped a little to the middle. */
export function fishBasket(K, x, y, z, R, H, yaw, q, kind = 'mackerel') {
  creel(K, x, y, z, R, H, yaw); K.push(x, y, z, yaw); const g = kinds()[kind], l = kind === 'bream' ? 0.25 : 0.29; K.lathe('timber', 0, H - 0.085, 0, [[R * 0.95, 0], [0.001, 0.030]], 20, 0x15181a); // dark between them
  [[5, 0.16, -0.012], [14, 0.47, 0], [9, 0.34, 0.030], [5, 0.16, 0.058]].forEach(([n, r, h], k) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + k * 0.5 + q.range(-0.15, 0.15), t = a + PI / 2 + q.range(-0.45, 0.45) + (q.chance(0.5) ? PI : 0), e = R * r * q.range(0.85, 1.1); K.geo('sea', g, cos(a) * e, H - 0.056 + h + q.range(-0.005, 0.008), sin(a) * e, l * q.range(0.84, 1.08), shade(0xffffff, q.range(0.36, 0.52)), [q.range(-0.42, 0.42) + (q.chance(0.5) ? PI : 0), -t, q.range(-0.08, 0.08)]); } });
  K.pop();
}
/** A net as it comes over the side: a wet heap with the cork line lying over it. */
export function netHeap(K, x, y, z, r, h, color, q) {
  K.push(x, y, z, q() * 6); const f = (u, v) => { const a = u * TAU, k = 1 - v, b = 1 + 0.10 * sin(a * 3 + 1) + 0.05 * sin(a * 7), Y = h * pow(sin(v * PI / 2), 0.9) * (1 + 0.10 * sin(a * 4 + v * 5) + 0.05 * sin(a * 9 - v * 8)); return [cos(a) * r * b * pow(k, 0.6), Y + 0.004, sin(a) * r * b * pow(k, 0.6)]; };
  K.sheet('cloth', 44, 14, (u, v) => f(1 - u, v), (u, v) => shade(color, 0.30 + 0.24 * abs(sin(u * 60 + v * 18)) * (0.4 + v)), null, 3, 1);
  const nu = 52, nv = 15, P = (i, j) => { const p = f(i / nu, clamp(j / nv, 0, 0.97)); return [p[0] * 1.012, p[1] + 0.006, p[2] * 1.012]; }; for (let d = -nv; d <= nu; d++) for (const s of [0, 1]) { const p = []; for (let j = 0; j <= nv; j++) { const i = s ? nu - (d + j) : d + j; if (i >= 0 && i <= nu) p.push(P(i, j)); } if (p.length > 1) K.loft('cloth', p, p.map(() => [0.0034, 0.0034]), 3, shade(color, 0.85 + 0.3 * hash(d, s)), 0, false); }
  const C = Array.from({ length: 45 }, (_, i) => { const t = i / 44, p = f((t * 1.6 + 0.04 * sin(t * 21)) % 1, 0.10 + 0.62 * t); return [p[0] * 1.035, p[1] + 0.018, p[2] * 1.035]; }); K.tube('rope', C, 0.0115, 7, 0xa58c62);
  for (let i = 2; i < 43; i += 4) { const a = C[i - 1], b = C[i + 1], d = Math.hypot(b[0] - a[0], b[2] - a[2]); K.push(C[i][0], C[i][1] + 0.012, C[i][2], Math.atan2(b[0] - a[0], b[2] - a[2]), PI / 2 - Math.atan2(b[1] - a[1], d)); const c = [0x9a5a34, 0xb09a6a, 0x7a4a34][hash(i, 7) * 3 | 0]; K.lathe('timber', 0, -0.045, 0, [[0.012, 0], [0.034, 0.008], [0.040, 0.030], [0.040, 0.060], [0.034, 0.082], [0.012, 0.090]], 12, c); K.pop(); } K.pop();
}
