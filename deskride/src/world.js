// The desk course. One description drives both the picture and the physics: every prop is a signed
// distance function here, and desk.js builds its mesh from the same numbers.
// Units are real centimetres. x is along the first straight, y is up, z is to the right.
const { hypot, abs, max, min, cos, sin, exp, sqrt } = Math;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const DESK = { x0: -40, x1: 86, z0: -32, z1: 45, thick: 3.2 };
export const START = { x: -21, z: 0, yaw: 0 };

// ---- shapes. Each takes a point in the prop's own frame and returns distance in cm.
// Props that stand on the desk have no underside, so a squashed tyre is always pushed back up, never through.
export function capTop(s, x, z) { const c = clamp(z / s.tz, -1, 1), e = clamp(x / s.tx, -1, 1); return s.h - s.dish * (1 - (s.long ? 0 : c * c)) * (s.long ? -0.6 * (1 - c * c) : 1) + (s.tilt || 0) * e; }
function capSdf(s, x, y, z) {
  const t = clamp(y / s.h, 0, 1), hx = s.bx + (s.tx - s.bx) * t, hz = s.bz + (s.tz - s.bz) * t, rc = 0.26, r = 0.13;
  const ax = abs(x) - hx + rc, az = abs(z) - hz + rc;
  const dh = (hypot(max(ax, 0), max(az, 0)) + min(max(ax, az), 0) - rc) * 0.98;
  let dv = y - capTop(s, x, z); if (s.tipped) dv = max(dv, -y);
  return hypot(max(dh + r, 0), max(dv + r, 0)) + min(max(dh, dv) + r, 0) - r;
}
function boxSdf(s, x, y, z) { // half sizes a,b,c, edge radius r; `up` leaves the underside open, `deep` backs a thin plate so a squashed tyre cannot pop out below
  const r = s.r, qx = abs(x) - s.a + r, qy = max(y, (s.up ? -99 : -y - (s.deep || 0))) - s.b + r, qz = abs(z) - s.c + r;
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
}
// The mouse: a superellipsoid with a waist and a back that is higher than its nose.
export function mouseF(s, x, y, z) {
  const u = clamp((x / s.L + 0.22) / 1.22, 0, 1), w = s.W * (1 - 0.1 * exp(-(x + 0.2) * (x + 0.2) / 7)), h = s.H * (1 - 0.36 * u * u * (3 - 2 * u));
  return Math.pow(abs(x) / s.L, 2.9) + Math.pow(abs(z) / w, 2.7) + Math.pow(max(y, 0) / h, 2.15) - 1;
}
function mouseSdf(s, x, y, z) {
  const f = mouseF(s, x, y, z), e = 0.02, gx = mouseF(s, x + e, y, z) - f, gy = mouseF(s, x, y + e, z) - f, gz = mouseF(s, x, y, z + e) - f;
  return max(-1.6, f * e / max(1e-4, hypot(gx, gy, gz)));
}
function ropeSdf(s, x, y, z) { // one straight piece of cable, arched down to whatever it lies on
  const t = clamp((x * s.dx + z * s.dz) / s.len2, 0, 1), px = x - s.dx * t, py = y - s.dy * t, pz = z - s.dz * t;
  return hypot(px, max(py, 0), pz) - s.r;
}
const SDF = { cap: capSdf, box: boxSdf, mouse: mouseSdf, rope: ropeSdf };

export const props = [];
function put(kind, s, x, y, z, { yaw = 0, pitch = 0, roll = 0, mu = 0.9, name = kind, reach } = {}) {
  // rows of the local-from-world rotation: R = Ry(yaw) Rz(pitch) Rx(roll)
  const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll);
  const m = [cy * cp, -cy * sp * cr + sy * sr, cy * sp * sr + sy * cr, sp, cp * cr, -cp * sr, -sy * cp, sy * sp * cr + cy * sr, -sy * sp * sr + cy * cr];
  const p = { kind, name, s, x, y, z, yaw, pitch, roll, mu, m, sdf: SDF[kind], reach }; props.push(p); return p;
}

// ---- the course
const KU = 1.905; // one key unit
function cap(x, z, h, u = 1, o = {}) {
  const bx = 0.91, bz = 0.91 + (u - 1) * KU / 2, long = u > 3;
  return put('cap', { bx, bz, tx: bx - 0.27, tz: bz - (u > 1 ? 0.24 : 0.27), h, dish: 0.11, long, tilt: o.tilt ?? 0.05, tipped: o.tipped, col: o.col || 'bone', key: o.key || '' }, x, o.y || 0, z, { yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0, mu: 0.88, name: 'keycap ' + (o.key || ''), reach: hypot(bx, bz, h) + 0.1 });
}
cap(-2, -3.42, 1.18, 1, { key: 'W', yaw: 0.1, col: 'orange' });
cap(12.5, 3.9, 1.15, 1, { key: 'D', yaw: -0.22 });
cap(16.3, -3.3, 1.45, 1, { key: 'R', yaw: 0.34, col: 'slate' });
cap(19.4, 0.9, 1.0, 1, { key: 'K', yaw: -0.5 });
cap(21.8, 4.6, 1.5, 1.75, { key: 'tab', yaw: 0.16 });
cap(24.6, -4.4, 1.2, 1, { key: 'E', yaw: -0.12 });
cap(15.2, -10.6, 1.25, 2.25, { key: 'enter', yaw: 1.2, col: 'slate' });
{ // one lies on its side, resting on its sloping wall
  const h = 1.45, a = Math.atan(0.27 / h); cap(27.6, 1.7, h, 1, { key: 'esc', col: 'orange', tipped: true, tilt: 0, roll: Math.PI / 2 - a, yaw: 2.5, y: 0.91 * cos(a) });
}
cap(32.6, -0.4, 1.12, 6.25, { key: '', col: 'slate', yaw: 0.06 });

export const MAT = { x: 58.5, z: 0, a: 15, c: 14, h: 0.32 };
put('box', { a: MAT.a, b: MAT.h, c: MAT.c, r: 0.12, up: true }, MAT.x, 0, MAT.z, { mu: 1.12, name: 'mouse mat', reach: 21 });
export const mouse = put('mouse', { L: 5.9, W: 3.2, H: 3.75 }, 58, MAT.h, 2.2, { yaw: Math.PI, mu: 0.8, name: 'mouse', reach: 7.6 });

// The ramp: two 20 cm rulers, wood for the left wheels and steel for the right, leaning on a thick book.
export const BOOK = { x: 10.5, z: 28, a: 11, c: 8.2, h: 4.2 };
put('box', { a: BOOK.a, b: BOOK.h, c: BOOK.c, r: 0.14, up: true }, BOOK.x, 0, BOOK.z, { mu: 0.95, name: 'book', reach: 14.6 });
{
  const L = 20, th = 0.24, top = BOOK.x + BOOK.a - 0.9, slope = Math.asin((BOOK.h + 0.0) / (L - 1.0));
  for (const [z, mu, name] of [[BOOK.z + 3.45, 0.86, 'wooden ruler'], [BOOK.z - 3.45, 0.56, 'steel ruler']]) {
    // pitch < 0: the ruler climbs towards -x
    const cx = top + cos(slope) * (L / 2) - sin(-slope) * 0, cy = BOOK.h - sin(slope) * (L / 2 - 1.0) + th / 2 + 0.02;
    put('box', { a: L / 2, b: th / 2, c: 1.62, r: 0.05, deep: 1.1 }, cx, cy, z, { pitch: -slope, mu, name, reach: 10.4 });
  }
}

// The mouse cable leaves the nose, crosses the lane, and drops off the far edge.
export const CABLE_R = 0.19;
export const cable = (() => {
  const k = [[52.6, 1.0, 2.2], [50.6, 0.72, 2.3], [48.2, 0.51, 3.6], [45.8, 0.51, 7.2], [42.4, 0.19, 9.4], [39.4, 0.19, 7], [38.4, 0.19, 1.5], [39.8, 0.19, -5], [40.4, 0.19, -12], [36, 0.19, -18.5], [28, 0.19, -21], [22, 0.19, -25.5], [20.4, 0.19, -31], [20.2, -0.5, -32.3], [20, -9, -32.6]], out = [];
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[max(0, i - 1)], b = k[i], c = k[i + 1], d = k[min(k.length - 1, i + 2)], n = 7;
    for (let j = 0; j < n; j++) { const t = j / n, q = []; for (let h = 0; h < 3; h++) q.push(0.5 * (2 * b[h] + (c[h] - a[h]) * t + (2 * a[h] - 5 * b[h] + 4 * c[h] - d[h]) * t * t + (3 * b[h] - a[h] - 3 * c[h] + d[h]) * t * t * t)); if (q[2] > -32) q[1] = max(q[1], CABLE_R); out.push(q); }
  }
  out.push(k[k.length - 1]);
  for (let i = 0; i < out.length - 1; i++) { const a = out[i], b = out[i + 1]; if (b[2] < -31.8) break; const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; put('rope', { dx, dy, dz, len2: dx * dx + dz * dz || 1e-6, r: CABLE_R }, ...a, { mu: 0.85, name: 'cable', reach: hypot(dx, dy, dz) + CABLE_R }); }
  return out;
})();

// ---- queries
export function propDist(p, x, y, z) {
  const a = x - p.x, b = y - p.y, c = z - p.z, m = p.m;
  return p.sdf(p.s, m[0] * a + m[3] * b + m[6] * c, m[1] * a + m[4] * b + m[7] * c, m[2] * a + m[5] * b + m[8] * c);
}
export function deskDist(x, y, z) {
  const ax = max(DESK.x0 - x, x - DESK.x1) + 0.3, az = max(DESK.z0 - z, z - DESK.z1) + 0.3, dv = y + 0.3;
  if (ax < 0 && az < 0) return y;
  return hypot(max(ax, 0), max(az, 0), max(dv, 0)) + min(max(ax, az, dv), 0) - 0.3;
}
export function near(x, y, z, r, out) { out.length = 0; for (const p of props) { const a = x - p.x, b = y - p.y, c = z - p.z, d = r + p.reach; if (a * a + b * b + c * c < d * d) out.push(p); } return out; }
export function dist(x, y, z) { let d = deskDist(x, y, z); for (const p of props) { const a = x - p.x, b = y - p.y, c = z - p.z, r = sqrt(a * a + b * b + c * c) - p.reach; if (r < d) d = min(d, propDist(p, x, y, z)); } return d; }
export function heightAt(x, z) { // top of whatever is here
  if (x < DESK.x0 || x > DESK.x1 || z < DESK.z0 || z > DESK.z1) return -Infinity; let h = 0;
  for (const p of props) { if (hypot(x - p.x, z - p.z) > p.reach) continue; for (let y = p.y + p.reach; y > h; y -= 0.05) if (propDist(p, x, y, z) < 0) { h = y; break; } } return h;
}
