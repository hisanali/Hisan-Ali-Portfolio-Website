// Nothing on the desk may pass through anything else, so every solid thing wears a skin of fine points, not just its corners.
// The points come in small patches. Many times a second each patch offers the one point that is nearest to something; only those few are felt.
import { ground, plain, propDist } from './world.js';
const { abs, max, min, sqrt, cos, sin, PI, floor } = Math, hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c);

// ---- the truck's own solid shape, in its layout frame (floor at y = 0): x0, x1, y0, y1, z0, z1, on both sides
const BOX = [
  [-8.4, 8.4, 4.1, 5, 0, 1.35], [-2.3, 2.3, 3.12, 4.2, 0, 0.85], [-1.45, 1.45, 2.88, 3.2, 0, 0.85], [7.2, 7.75, 3.6, 4.3, 0, 1.25], // frame, gearbox, skid
  [-2.1, 2.45, 3.95, 6.8, 0, 3.27], [-2.1, 2.1, 3.56, 3.9, 0, 3.58], // cab, rock sliders
  [2.4, 7.8, 5.9, 6.6, 0, 3.1], [2.4, 6.6, 6.5, 6.85, 0, 2.95], [2.4, 7.2, 5.35, 6.2, 0, 1], [2.4, 3.1, 6.6, 7, 0, 3.5], [7.35, 7.9, 5.05, 6.45, 0, 3.15], // bonnet and grille
  [3.2, 7.2, 6.16, 6.44, 3, 4.26], [7, 7.95, 5.35, 6.1, 3.15, 4.26], [1.95, 2.7, 3.95, 5.6, 3, 4.2], [2.6, 3.5, 5.4, 6.2, 3.1, 4.26], // front flares
  [-7.2, -3.2, 6.16, 6.44, 3, 4.26], [-7.95, -7, 5.35, 6.1, 3.15, 4.26], [-2.7, -1.95, 3.95, 5.6, 3, 4.2], [-3.5, -2.6, 5.4, 6.2, 3.1, 4.26], // rear flares
  [-7.85, -2, 6, 6.95, 0, 3.17], [-7.2, -2.2, 6.4, 8.15, 0, 2.6], [-5.9, -4.4, 6.9, 8.55, 2.55, 2.92], [-3, -2.6, 6.8, 10.15, 2.2, 2.7], [-3, -2.6, 9.75, 10.15, 0, 2.7], [-3.8, -2.8, 8.4, 9.25, 0, 2.7], [-4.7, -3.7, 8.2, 8.9, 2.4, 2.8], [-7.85, -7.5, 5.2, 6.9, 0, 3.1], // bed, spare wheel, roll bar, tailgate
  [7.7, 8.85, 4.15, 5.4, 0, 1.9], [7.7, 8.5, 4.15, 4.7, 1.5, 2.3], [-8.36, -7.5, 4.28, 4.95, 0, 2.65], [8.7, 9.25, 4.25, 4.8, 1.5, 2.05], // bumpers
  [1.3, 2.2, 7, 8.95, 3, 4.3], [1.3, 2, 9.4, 9.92, 0, 3.1], // mirrors, light bar
].map(([a, b, c, d, e, f]) => [(a + b) / 2, (b - a) / 2 - 0.1, (c + d) / 2, (d - c) / 2 - 0.1, e ? (e + f) / 2 : 0, (e ? (f - e) / 2 : f) - 0.1]);
const CG = [0.1, 3.85];
// the outward corners of those boxes: a grid of points would just miss them
const cornersOf = (B, f) => B.flatMap(([x, a, y, b, z, c]) => [1, -1].flatMap(i => [1, -1].flatMap(j => (z ? [1, -1] : [1]).flatMap(k => [1, -1].map(m => [x + i * (a + 0.07) - CG[0], y + j * (b + 0.07) - CG[1], m * (z + k * (c + 0.07))]))))).filter(p => f(0, ...p) > -0.03).map(p => cell([p]));
const shellOf = (B, roof) => (s, x, y, z) => { // x, y, z about the centre of mass
  x += CG[0]; y += CG[1]; z = abs(z); let d = 99;
  for (const b of B) { const p = abs(x - b[0]) - b[1], q = abs(y - b[2]) - b[3], r = abs(z - b[4]) - b[5]; const e = p > 0 || q > 0 || r > 0 ? hypot(max(p, 0), max(q, 0), max(r, 0)) : max(p, q, r); if (e < d) d = e; }
  // the glasshouse: raked screen, sides leaning in, light bar on the roof
  const h = max(y - roof, 6.6 - y, -2.1 - x, (x - 2.35) * 0.93 + (y - 6.7) * 0.37, (z - 3.1) * 0.98 + (y - 6.7) * 0.2); return min(d - 0.1, h);
};
const shellSdf = shellOf(BOX, 9.95); export const corners = () => cornersOf(BOX, shellSdf);
// the same truck with the light bar or the loaded rack taken off its roof
export const bare = (bar, rack) => { const B = bar ? BOX : [...BOX.slice(0, -1), [1.62, 0.17, 9.4, 0.36, 2.86, 0.16]], f = shellOf(B, rack ? 9.95 : ROOF); return { cg: CG, shell: f, corners: () => cornersOf(B, f) }; }; const ROOF = 9.5;
function axleSdf(s, x, y, z) { // s is the axle's end: the front carries the servo, both carry two wheels
  const a = abs(z); let d = hypot(x, y, max(a - 2, 0)) - 0.33; d = min(d, hypot(x, y, z) - 0.8);
  const box = (cx, hx, cy, hy, cz, hz, w) => { const p = abs(x - cx) - hx, q = abs(y - cy) - hy, r = abs(w - cz) - hz; return hypot(max(p, 0), max(q, 0), max(r, 0)) + min(max(p, q, r), 0); };
  d = min(d, box(s.e ? 0.1 : -0.1, 0.64, -0.04, 0.5, 1.45, 0.26, a)); if (!s.e) d = min(d, box(0.55, 0.5, 1, 0.46, -0.62, 0.86, z)); d = min(d, box(0, 0.2, 0.55, 0.42, 0, 0.8, a), box(s.e ? 0.9 : -0.9, 0.3, 0.1, 0.34, 0, 0.22, a), box(0, 0.3, 0, 0.62, 2.1, 0.1, a)); if (!s.e) d = min(d, box(1.1, 0.12, 0.15, 0.14, 0, 2.2, a), box(1.25, 0.2, 0.34, 0.14, 0, 0.32, a));
  return d;
}
export const drum = (R, W) => (s, x, y, z) => { const a = hypot(x, y) - R + 0.1, b = abs(z) - W + 0.1; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.1; };
export const solid = (body, sdf, s, reach, slick) => ({ truck: true, body, sdf, s, reach, slick, m: body.R, x: 0, y: 0, z: 0, mu: 0.4 });
export const SHELL = shellSdf, AXLE = axleSdf;

// ---- skins
// Walks a grid through the box [x0,x1,y0,y1,z0,z1], pulls every point just inside onto the surface, and gathers them into patches.
export function wrap(f, B, fine, patch) {
  const m = new Map(), e = 0.01;
  for (let x = B[0]; x <= B[1] + fine; x += fine) for (let y = B[2]; y <= B[3] + fine; y += fine) for (let z = B[4]; z <= B[5] + fine; z += fine) {
    const d = f(x, y, z); if (d > 0 || d < -fine * 1.01) continue; const a = f(x + e, y, z) - d, b = f(x, y + e, z) - d, c = f(x, y, z + e) - d, l = hypot(a, b, c) || 1, p = [x - a / l * d, y - b / l * d, z - c / l * d];
    const k = floor(p[0] / patch) + ',' + floor(p[1] / patch) + ',' + floor(p[2] / patch); (m.get(k) || m.set(k, []).get(k)).push(p);
  }
  return [...m.values()].map(p => cell(p));
}
export function cell(pts, o) { const c = [0, 0, 0]; for (const p of pts) for (let i = 0; i < 3; i++) c[i] += p[i] / pts.length; return { pts, c, r: max(...pts.map(p => hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]))), l: pts[0], on: 0, an: [0, 0, 0], o: null, ...o }; }
export const rod = (L, n, lap = 0) => Array.from({ length: n }, (_, i) => cell([[(i / (n - 1) * 2 - 1) * (L - lap), 0, 0]]));

const X = [0, 0, 0], Y = [0, 0, 0];
// Which patches are within m of something in list (and of the desk), and with which of their points.
export function feel(cells, out, list, m, dist, edge, ball = 0) {
  out.length = 0;
  for (const q of cells) {
    q.at(q.c, X); let lim = q.r + m + ball, hot = edge && ground(X[0], X[1], X[2]) < lim; if (!hot) for (const p of list) { const a = X[0] - p.x, b = X[1] - p.y, c = X[2] - p.z, r = p.reach + lim; if (a * a + b * b + c * c < r * r && dist(p, X[0], X[1], X[2]) < lim) { hot = true; break; } }
    if (!hot) { q.on = 0; continue; }
    let best = m + ball, l = null, o = null; for (const p of q.pts) { q.at(p, X); if (edge) { const d = ground(X[0], X[1], X[2]); if (d < best) { best = d; l = p; o = null; } } for (const t of list) { const a = X[0] - t.x, b = X[1] - t.y, c = X[2] - t.z, r = t.reach + best; if (r < 0 || a * a + b * b + c * c > r * r) continue; const d = dist(t, X[0], X[1], X[2]); if (d < best - (p === q.l ? 0 : 0.01)) { best = d; l = p; o = t; } } }
    if (!l) { q.on = 0; continue; }
    if (l !== q.l && q.on && q.world) { q.at(q.l, Y); q.at(l, X); for (let i = 0; i < 3; i++) q.an[i] += X[i] - Y[i]; } q.l = l; if (o !== q.o) q.on = 0; q.o = o; out.push(q);
  }
  return out;
}
export const nearEdge = (a, r) => plain(a[0], a[1], a[2], r) === Infinity;
