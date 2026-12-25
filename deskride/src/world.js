// The desk course. One description drives both the picture and the physics: every prop is a signed
// distance function here, and desk.js builds its mesh from the same numbers.
// Units are real centimetres. x is along the first straight, y is up, z is to the right.
const { abs, max, min, cos, sin, exp, sqrt } = Math;
const hypot = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot guards against overflow and is many times slower
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const DESK = { x0: -66, x1: 94, z0: -56, z1: 50, thick: 3.2 };
// The room round the desk: its boards lie this far below the desk top, and these are the faces of its skirting.
export const FLOOR = -74, ROOM = { x0: -160, x1: 240, z0: -57.2, z1: 330 };
export const YARD = { x0: 96, x1: 236, z0: -202, z1: -70 }, DOOR = { x0: 179, x1: 224, z0: -96, z1: -31 }; // the balcony, and the way through the wall to it
export const late = { solid: 3, open: true }; // solid 0: just the first desk, 1: and the workstation, 2: and the room, 3: and the shelves, the washing and the balcony. open: the balcony door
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
  return min(max(-1.6, f * e / max(1e-4, hypot(gx, gy, gz))), max(hypot(x - 3, y - 2.27) - 0.9, abs(z) - 0.25)); // and its wheel
}
function ropeSdf(s, x, y, z) { // one straight piece of cable, arched down to whatever it lies on
  const t = clamp((x * s.dx + z * s.dz) / s.len2, 0, 1), px = x - s.dx * t, py = y - s.dy * t, pz = z - s.dz * t;
  return hypot(px, max(py, 0), pz) - s.r;
}
function cylSdf(s, x, y, z) { // upright, base at y = 0; `up` leaves the underside open
  const r = 0.12, a = hypot(x, z) - s.r + r, b = max(y - s.h, s.up ? -99 : -y) + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r;
}
const ballSdf = (s, x, y, z) => hypot(x, y, z) - s.r;
function hexSdf(s, x, y, z) { // a pencil along x, r to its flats
  const a = abs(z), b = abs(y), q = max(b, a * 0.866 + b * 0.5) - s.r, e = abs(x) - s.L; return hypot(max(q, 0), max(e, 0)) + min(max(q, e), 0);
}
function penSdf(s, x, y, z) { const q = hypot(y, z) - s.r + 0.08, e = abs(x) - s.L + 0.08; return hypot(max(q, 0), max(e, 0)) + min(max(q, e), 0) - 0.08; }
// A board of sprung keys. s.at(x, z) finds the key under a point; each key sinks by its own d.
function keysSdf(s, x, y, z) {
  if (y > s.plate + 1.2) return y - s.plate - 1.15; const k = s.at(x, z); if (k && y > s.case.b * 2 + 0.05 && !k.off) return capSdf(k.s, k.z - z, y - s.plate + k.d, x - k.x);
  const c = boxSdf(s.case, x, y - s.case.b, z); if (!k) return c;
  return min(c, k.off ? boxSdf(STEM, x - k.x, y - s.plate - 0.22 + k.d, z - k.z) : capSdf(k.s, k.z - z, y - s.plate + k.d, x - k.x));
}
const STEM = { a: 0.7, b: 0.32, c: 0.7, r: 0.08, up: true };
function puckSdf(s, x, y, z) { return min(cylSdf(s.base, x, y, z), cylSdf(s.knob, x, y - s.base.h + 0.3 + s.key.d, z)); }
// For things under the desk: a round bar between two points, a wheel standing on edge (its axle along z).
function barSdf(s, x, y, z) { const t = clamp((x * s.dx + y * s.dy + z * s.dz) / s.len2, 0, 1); return hypot(x - s.dx * t, y - s.dy * t, z - s.dz * t) - s.r; }
function discSdf(s, x, y, z) { const r = 0.25, a = hypot(x, y) - s.r + r, b = abs(z) - s.w + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; }
const SDF = { bar: barSdf, disc: discSdf, cap: capSdf, box: boxSdf, mouse: mouseSdf, rope: ropeSdf, cyl: cylSdf, ball: ballSdf, hex: hexSdf, keys: keysSdf, puck: puckSdf, pen: penSdf, mug: (s, x, y, z) => min(cylSdf(s, x, y, z), boxSdf(EAR, x - 5.25, y - 4.95, z)) };
const EAR = { a: 1.7, b: 2.8, c: 0.48, r: 0.45 };

export const props = [];
// Marks a prop as loose: mass, inertia about its centre, that centre in the prop's frame, the points it rests and lands on, its own grip.
export function free(p, m, I, com, pts, grip) { p.free = { m, I, com, pts, grip }; p.ext = null; return p; } // it can turn over, so its upright box no longer holds
export const boxPts = (a, b, c) => { const P = [], I = [-1, 1], q = 0.55; for (const x of I) for (const y of I) { for (const z of I) P.push([x * (a - 0.04), y * (b - 0.04), z * (c - 0.04)]); P.push([x * a, y * b * q, c * q], [x * a, y * b * q, -c * q], [x * a * q, y * b, c * q], [x * a * q, y * b, -c * q], [x * a * q, y * b * q, c], [x * a * q, y * b * q, -c]); } return P; }; // eight corners, then four points on every face
export function put(kind, s, x, y, z, { yaw = 0, pitch = 0, roll = 0, mu = 0.9, name = kind, reach } = {}) {
  // rows of the local-from-world rotation: R = Ry(yaw) Rz(pitch) Rx(roll)
  const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll);
  const m = [cy * cp, -cy * sp * cr + sy * sr, cy * sp * sr + sy * cr, sp, cp * cr, -cp * sr, -sy * cp, sy * sp * cr + cy * sr, -sy * sp * sr + cy * cr];
  const p = { kind, name, s, x, y, z, yaw, pitch, roll, mu, m, sdf: SDF[kind] || s.sdf, reach }; props.push(p); return p;
}

// ---- the course
export const KU = 1.905; // one key unit
function cap(x, z, h, u = 1, o = {}) {
  const bx = 0.91, bz = 0.91 + (u - 1) * KU / 2, long = u > 3;
  const p = put('cap', { bx, bz, tx: bx - 0.27, tz: bz - (u > 1 ? 0.24 : 0.27), h, dish: 0.11, long, tilt: o.tilt ?? 0.05, tipped: o.tipped, col: o.col || 'bone', key: o.key || '' }, x, o.y || 0, z, { yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0, mu: 0.88, name: 'keycap ' + (o.key || ''), reach: hypot(bx, bz, h) + 0.1 });
  const P = []; for (const a of [-1, 1]) for (const b of long ? [-1, -0.5, 0, 0.5, 1] : [-1, 1]) P.push([a * (bx - 0.08), 0, b * (bz - 0.08)], [a * (bx - 0.36), h - 0.12, b * (bz - 0.36)]); const m = 4 + (u - 1) * 1.6;
  return free(p, m, [m * (bz * bz * 1.2 + h * h * 0.6) / 3, m * (bx * bx + bz * bz) * 0.4, m * (bx * bx * 1.2 + h * h * 0.6) / 3], [0, h * 0.42, 0], P, 0.5);
}
cap(-2, -3.42, 1.18, 1, { key: 'W', yaw: 0.1, col: 'orange' });
cap(12.5, 3.9, 1.15, 1, { key: 'D', yaw: -0.22 });
cap(16.3, -3.3, 1.45, 1, { key: 'R', yaw: 0.34, col: 'slate' });
cap(19.4, 0.9, 1.0, 1, { key: 'K', yaw: -0.5 });
cap(21.8, 4.6, 1.5, 1.75, { key: 'tab', yaw: 0.16 });
cap(24.6, -4.4, 1.2, 1, { key: 'E', yaw: -0.12 });
cap(15.2, -10.6, 1.25, 2.25, { key: 'enter', yaw: 1.2, col: 'slate' });
{ // one lies on its side, resting on its sloping wall
  const h = 1.45, a = Math.atan(0.27 / h); const e = cap(27.6, 1.7, h, 1, { key: 'esc', col: 'orange', tipped: true, tilt: 0, roll: Math.PI / 2 - a, yaw: 2.5, y: 0.91 * cos(a) });
  Object.assign(e, { m: [-0.80114, 0.58558, -0.12356, 0, -0.20647, -0.97845, -0.59847, -0.78388, 0.16541], x: 27.829, y: 0.81, z: 1.3935 }); // where it settles when dropped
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
  const k = [[52.6, 1.0, 2.2], [50.6, 0.72, 2.3], [48.2, 0.51, 3.6], [45.8, 0.51, 7.2], [42.4, 0.19, 9.4], [39.4, 0.19, 7], [38.4, 0.19, 1.5], [39.8, 0.19, -5], [40.4, 0.19, -12], [36, 0.19, -18.5], [28, 0.19, -21], [22, 0.19, -25.5], [20.6, 0.19, -33], [23, 0.19, -41], [25.5, 0.19, -49], [25.8, 0.19, -55], [25.9, -0.5, -56.3], [26, -9, -56.6]], out = [];
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[max(0, i - 1)], b = k[i], c = k[i + 1], d = k[min(k.length - 1, i + 2)], n = 7;
    for (let j = 0; j < n; j++) { const t = j / n, q = []; for (let h = 0; h < 3; h++) q.push(0.5 * (2 * b[h] + (c[h] - a[h]) * t + (2 * a[h] - 5 * b[h] + 4 * c[h] - d[h]) * t * t + (3 * b[h] - a[h] - 3 * c[h] + d[h]) * t * t * t)); if (q[2] > DESK.z0) q[1] = max(q[1], CABLE_R); out.push(q); }
  }
  out.push(k[k.length - 1]);
  for (let i = 0; i < out.length - 1; i++) { const a = out[i], b = out[i + 1]; if (b[2] < DESK.z0 + 0.2) break; const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; put('rope', { dx, dy, dz, len2: dx * dx + dz * dz || 1e-6, r: CABLE_R }, ...a, { mu: 0.85, name: 'cable', reach: hypot(dx, dy, dz) + CABLE_R }); }
  return out;
})();

// ---- the workstation behind the course. The owner sits on the +z side.
export const SCREEN = { x: 0, z: -43, w: 61, h: 35.6, y: 15.5 }; // y is the lower edge: high enough to drive under
const fixed = (a, b, c, x, y, z, name, o = {}) => put('box', { a, b, c, r: o.r ?? 0.15, up: o.up ?? true }, x, y, z, { mu: o.mu ?? 0.8, name, yaw: o.yaw || 0, reach: hypot(a, b, c) + 0.1 });
fixed(12, 0.4, 8, 0, 0.4, -41, 'monitor foot', { r: 0.12 }); fixed(2.4, 9, 1, 0, 9.6, -46.4, 'monitor neck'); export const panel = fixed(SCREEN.w / 2 + 0.8, SCREEN.h / 2 + 0.8, 1.1, SCREEN.x, SCREEN.y + SCREEN.h / 2, SCREEN.z - 1.1, 'monitor', { r: 0.4, up: false });
export const SPEAKERS = [-40, 42].map(x => fixed(6, 10, 7.2, x, 10, -45, 'speaker', { r: 0.5, yaw: x < 0 ? 0.25 : -0.25 }));
export const LAMP = { x: -54, z: -44, r: 7, h: 1.5, head: [-41, 33, -21], aim: [-47, 0, -10] };
put('cyl', { r: LAMP.r, h: LAMP.h, up: true }, LAMP.x, 0, LAMP.z, { name: 'lamp foot', reach: 7.4 }); put('cyl', { r: 1.4, h: 2.6, up: true }, LAMP.x, 0, LAMP.z, { name: 'lamp foot', reach: 3 }); put('cyl', { r: 0.62, h: 22, up: true }, LAMP.x, 0, LAMP.z, { name: 'lamp', reach: 22.1 });
export const POT = { x: 62, z: -43, r: 6.4, h: 11 }; put('cyl', { r: POT.r, h: POT.h, up: true }, POT.x, 0, POT.z, { name: 'plant pot', reach: 13.5 });
export const SHELF = [[2.6, 23, 8.2, 0x7a2f20], [3.4, 20.5, 7.4, 0x24434a], [1.9, 24.5, 8.4, 0xd9c9a6], [2.9, 21.5, 7.8, 0x3b3f45], [2.2, 19, 7, 0xb9541d], [3.8, 23.6, 8.3, 0x2f4631], [1.7, 18.4, 6.8, 0xe2d8c5]]; // books standing in a row: thickness, height, half depth, colour
{ let x = 73; for (const b of SHELF) { b.x = x + b[0] / 2; x += b[0] + 0.04; fixed(b[0] / 2, b[1] / 2, b[2], b.x, b[1] / 2, -43, 'books', { r: 0.12 }); } }
export const NOTE = { x: 83.5, z: -14, a: 7.4, c: 10.5, h: 1.3 }; fixed(NOTE.a, NOTE.h / 2, NOTE.c, NOTE.x, NOTE.h / 2, NOTE.z, 'notebook', { r: 0.12, mu: 0.9 });
export const PHONES = { x: 57, z: -26, cup: [[-7.6, 3.4], [7.6, 3.4]], band: Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return [-cos(a) * 8.2, 1.9 + sin(a) * 0.4, 2.4 - sin(a) * 8.6]; }) }; // headphones lying flat, hoop towards the back
for (const [x, z] of PHONES.cup) put('cyl', { r: 3.9, h: 3.6, up: true }, PHONES.x + x, 0, PHONES.z + z, { name: 'headphones', mu: 0.95, reach: 5.6 });
for (let i = 1; i < 14; i++) { const a = PHONES.band[i - 1], b = PHONES.band[i], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; put('rope', { dx, dy, dz, len2: dx * dx + dz * dz, r: 0.75 }, PHONES.x + a[0], a[1], PHONES.z + a[2], { name: 'headphones', reach: hypot(dx, dy, dz) + 0.9 }); }

// ---- the keyboard: sixteen units by six rows. A key goes down under a tyre and calls onKey.
export const events = { key() { }, lamp() { } };
const ROWS = ['~esc f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 prt del home', '` 1 2 3 4 5 6 7 8 9 0 - = back:2 pgup', 'tab:1.5 q ~w e r t y u i o p [ ] \\:1.5 pgdn', "caps:1.75 a s d f g h j k l ; ' enter:2.25 end", 'shift:2.25 z x c v b n m , . / shift:1.75 up ins', 'ctrl:1.25 alt:1.25 cmd:1.25 space:6.25 fn ctrl menu left down right'];
export const keyboard = (() => {
  const keys = [], grid = new Array(64 * 6), plate = 1.0, H = [1.0, 0.98, 0.9, 0.84, 0.84, 0.84];
  ROWS.forEach((row, j) => { let u = 0; for (let t of row.split(' ')) { const off = t[0] === '~' && t.length > 1; if (off) t = t.slice(1); let [k, w] = t.length > 2 ? t.split(':') : [t]; w = +w || 1; if (j === 5 && 'fn ctrl menu'.includes(k) && u > 9) w = 1; const x = (u + w / 2 - 8) * KU, z = (j - 2.5) * KU, bx = 0.89, bz = 0.89 + (w - 1) * KU / 2, long = w > 3; const key = { k, w, x, z, off, d: 0, load: 0, down: false, s: { bx, bz, tx: bx - 0.25, tz: bz - 0.25, h: H[j], dish: long ? 0.05 : 0.09, long, tilt: 0.04 } }; for (let q = u * 4; q < (u + w) * 4; q++) grid[j * 64 + q] = key; keys.push(key); u += w; } });
  const s = { case: { a: 16.2, b: 0.62, c: 6.75, r: 0.3, up: true }, plate, at(x, z) { const i = Math.floor((x / KU + 8) * 4), j = Math.floor(z / KU + 3); return i < 0 || i > 63 || j < 0 || j > 5 ? undefined : grid[j * 64 + i]; } };
  const p = put('keys', s, 0, 0.42, -24.2, { roll: 0.062, mu: 0.88, name: 'keyboard', reach: 17.9 }); p.keys = keys; return p;
})();
export const pedal = put('puck', { base: { r: 2.7, h: 0.95, up: true }, knob: { r: 1.75, h: 0.75, up: true }, key: { k: 'lamp', d: 0, load: 0, down: false } }, -43, 0, -23, { mu: 0.9, name: 'lamp switch', reach: 3.4 }); pedal.keys = [pedal.s.key];
// Sprung things collect the weight on each key during a step, then settle towards it. Light linear switches: 14 g starts one, 34 g holds it down.
export const TRAVEL = 0.34;
for (const p of [keyboard, pedal]) {
  const live = new Set(), one = p === pedal; p.press = (x, y, z, F) => { const a = x - p.x, b = y - p.y, c = z - p.z, m = p.m, X = m[0] * a + m[3] * b + m[6] * c, Z = m[2] * a + m[5] * b + m[8] * c, k = one ? (hypot(X, Z) < 1.75 ? p.s.key : null) : p.s.at(X, Z); if (k) { k.load += F; live.add(k); } };
  p.settle = h => { for (const k of live) { const t = clamp((k.load / 981 - 14) / 20, 0, 1) * TRAVEL; k.d += (t - k.d) * min(1, h * (t > k.d ? 70 : 45)); k.load = 0; if (!k.down && k.d > TRAVEL * 0.6) { k.down = true; one ? events.lamp() : events.key(k.k); } else if (k.down && k.d < TRAVEL * 0.3) k.down = false; if (k.d < 1e-4) { k.d = 0; live.delete(k); } } };
  p.live = live; p.lift = () => { for (const k of p.keys) { k.d = k.load = 0; k.down = false; } live.clear(); };
}

// ---- a clipboard balanced on a cardboard tube: a see-saw about x
export const SAW = { x: -50, z: 11, a: 11, c: 15.5, t: 0.17, r: 1.6 };
put('rope', { dx: 17, dy: 0, dz: 0, len2: 289, r: SAW.r }, SAW.x - 8.5, SAW.r, SAW.z, { name: 'cardboard tube', reach: 18.8 });
export const saw = put('box', { a: SAW.a, b: SAW.t, c: SAW.c, r: 0.08, deep: 1.0 }, SAW.x, SAW.r * 2 + SAW.t, SAW.z, { mu: 0.82, name: 'clipboard', reach: 19.2 });

// ---- things that move when you nudge them
export const MUG = { r: 4.1, h: 9.4 };
{
  const ring = (r, y, n = 12) => Array.from({ length: n }, (_, i) => [cos(i / n * 2 * Math.PI) * r, y, sin(i / n * 2 * Math.PI) * r]);
  free(put('mug', { ...MUG }, 81.5, 0, 9.5, { yaw: -0.7, mu: 0.6, name: 'mug', reach: 10.4 }), 330, [3900, 3300, 3900], [0, 4.2, 0], [...ring(3.7, 0), ...ring(MUG.r, 1.2, 10), ...ring(MUG.r, MUG.h, 10), [6.95, 3.2, 0], [6.95, 6.6, 0]], 0.42);
  const B = 2.5, block = (i, x, y, z, yaw) => { const p = put('box', { a: B / 2, b: B / 2, c: B / 2, r: 0.1 }, x, y, z, { yaw, mu: 0.8, name: 'block', reach: B * 0.87 }); p.tag = i; free(p, 11, [11.5, 11.5, 11.5], [0, 0, 0], boxPts(B / 2, B / 2, B / 2), 0.5); };
  let n = 0; for (let row = 0; row < 3; row++) for (let i = 0; i < 3 - row; i++) block(n++, -56, B / 2 + row * B, -15 + (i - (2 - row) / 2) * (B + 0.12), 0);
  for (const [i, x, z, yaw] of [[0, -35.6, 3.2, 0.5], [1, -33.4, 6, -0.3]]) { const p = put('box', { a: 0.8, b: 0.8, c: 0.8, r: 0.14 }, x, 0.8, z, { yaw, mu: 0.75, name: 'dice', reach: 1.4 }); p.tag = i; p.die = true; free(p, 7, [3.2, 3.2, 3.2], [0, 0, 0], boxPts(0.8, 0.8, 0.8), 0.42); }
  free(put('box', { a: 2.2, b: 0.6, c: 1.05, r: 0.16 }, 29.5, 0.6, -10.5, { yaw: 0.6, mu: 1.05, name: 'eraser', reach: 2.6 }), 18, [9, 34, 31], [0, 0, 0], boxPts(2.2, 0.6, 1.05), 0.8);
  for (const [i, x, z, yaw, L] of [[0, 0, -9.6, 0.1, 8.7], [2, -33, -8, 1.1, 7.2]]) { const R = 0.36, P = []; for (const e of [-1, -0.4, 0.4, 1]) for (let k = 0; k < 6; k++) { const a = (k + 0.5) / 6 * 2 * Math.PI + Math.PI / 6 * 0; P.push([e * L, sin(a + Math.PI / 6) * R / 0.866, cos(a + Math.PI / 6) * R / 0.866]); } const m = 6.5; const p = put('hex', { L, r: R }, x, R / 0.866 * 0.866, z, { yaw, mu: 0.72, name: 'pencil', reach: L + 0.5 }); p.tag = i; free(p, m, [0.55, m * L * L / 3, m * L * L / 3], [0, 0, 0], P, 0.4); }
  free(put('pen', { L: 6.6, r: 0.62 }, -5.5, 0.62, -12.6, { yaw: -0.06, mu: 0.75, name: 'pen', reach: 6.7 }), 12, [2.6, 175, 175], [0, 0, 0], [-0.92, -0.45, 0, 0.45, 0.92].map(e => [e * 6.6, 0, 0]), 0.5);
  free(put('ball', { r: 2 }, 34.2, 2, -13.2, { mu: 0.8, name: 'ball', reach: 2.05 }), 5, [13, 13, 13], [0, 0, 0], [[0, 0, 0]], 0.5);
}

// ---- queries
export function propDist(p, x, y, z) {
  const a = x - p.x, b = y - p.y, c = z - p.z, m = p.m;
  return p.sdf(p.s, m[0] * a + m[3] * b + m[6] * c, m[1] * a + m[4] * b + m[7] * c, m[2] * a + m[5] * b + m[8] * c);
}
// How far it is to the nearest wall, from inside
const within = (A, x, z) => min(x - A.x0, A.x1 - x, z - A.z0, A.z1 - z);
export const walls = (x, z) => z < -20 && x > 80 && late.open ? max(within(ROOM, x, z), within(YARD, x, z), within(DOOR, x, z)) : within(ROOM, x, z);
export const areaAt = (x, z) => z < -63 && late.open ? YARD : ROOM;
// The desk top, a rounded slab, then the floor and the four walls of the room.
export function ground(x, y, z) {
  const ax = max(DESK.x0 - x, x - DESK.x1), az = max(DESK.z0 - z, z - DESK.z1); if (y > -1.2 && ax < -4 && az < -4) return y;
  const T = DESK.thick / 2, r = 0.3, a = ax + r, b = az + r, c = abs(y + T) - T + r;
  return min(hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - r, y - FLOOR, walls(x, z));
}
// The level of the ground when nothing but flat ground lies within r of a point; Infinity when an edge or a wall is close.
export function plain(x, y, z, r) {
  if (walls(x, z) < r) return Infinity;
  const e = max(DESK.x0 - x, x - DESK.x1, DESK.z0 - z, z - DESK.z1); if (y > -1.2 && e < -r) return 0; return e > r || y < -DESK.thick - r ? FLOOR : Infinity;
}
// Upright boxes, for telling quickly that a big flat thing is nowhere near.
export function bound(p) { if (!p.free && p !== saw && ['box', 'keys'].includes(p.kind)) { const s = p.s.case || p.s, m = p.m, a = s.a, b = p.kind === 'keys' ? 2 : s.b, c = s.c; p.ext = [0, 3, 6].map(i => abs(m[i]) * a + abs(m[i + 1]) * b + abs(m[i + 2]) * c); } }
for (const p of props) bound(p);
// Nothing in a list reaches higher than this, so contact points above it need no test.
export function ceiling(list, y = 0.6) { for (const p of list) { const t = p.y + (p.top ?? (p.ext ? p.ext[1] : p.reach)); if (t > y) y = t; } return y; }
mouse.top = 3.8;
// The workstation is drawn a moment after play begins. main.js keeps it out of the way until it can be seen.
 for (const p of props) p.late = +!(p.kind === 'cap' || p === BOOK || /ruler|mouse|cable|^book$/.test(p.name));
export function near(x, y, z, r, out) { out.length = 0; for (const p of props) { if (p.late > late.solid) continue; if (p.ext && (abs(x - p.x) > p.ext[0] + r || abs(y - p.y) > p.ext[1] + r || abs(z - p.z) > p.ext[2] + r)) continue; const a = x - p.x, b = y - p.y, c = z - p.z, d = r + p.reach; if (a * a + b * b + c * c < d * d) out.push(p); } return out; }
const above = (p, y) => y < -3.4 && p.y > -1; // things on the desk have no underside, so from beneath it they must not count
export function dist(x, y, z) { let d = ground(x, y, z); for (const p of props) { if (above(p, y)) continue; const a = x - p.x, b = y - p.y, c = z - p.z, r = sqrt(a * a + b * b + c * c) - p.reach; if (r < d) d = min(d, propDist(p, x, y, z)); } return d; }
export function distTo(list, x, y, z) { let d = 99; for (const p of list) { if (above(p, y)) continue; const a = x - p.x, b = y - p.y, c = z - p.z, r = sqrt(a * a + b * b + c * c) - p.reach; if (r < d) d = min(d, propDist(p, x, y, z)); } return d; }
export const tall = props.filter(p => !p.free && /monitor$|neck|speaker|books|lamp$|pot/.test(p.name)); // what a camera could end up behind
export const still = () => props.filter(p => !p.free && p !== saw);
export function heightAt(x, z, top = 200) { // the highest surface here that is lower than top
  let h = top > -1 && x > DESK.x0 && x < DESK.x1 && z > DESK.z0 && z < DESK.z1 ? 0 : FLOOR; const down = top < -1;
  for (const p of props) {
    if (down && p.y > -1) continue; const E = p.ext, hi = min(top, p.y + (E ? E[1] : p.reach)); if (hi < h || (E ? abs(x - p.x) > E[0] || abs(z - p.z) > E[2] : hypot(x - p.x, z - p.z) > p.reach)) continue;
    for (let y = hi; y > h;) { const d = propDist(p, x, y, z); if (d < 0.004) { h = y; break; } y -= E && p.kind === 'box' ? max(0.02, d) : 0.05; }
  } return h;
}
