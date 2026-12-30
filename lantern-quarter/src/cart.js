// The market cart: two tall wheels, a sprung bed with slatted sides, a seat, a pair of shafts, and what it is carrying tonight.
import * as THREE from '../vendor/three.module.js';
import { Kit } from './geo.js';
import { bez, ring } from './stable.js';
import { heightAt } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4, { clamp, damp, lerp } = THREE.MathUtils, { sin, cos, abs, max, min, PI, hypot, atan2 } = Math, TAU = PI * 2, E = PI / 2;
const _c = new THREE.Color(), shade = (h, k) => _c.set(h).multiplyScalar(k).getHex(), hash = (a, b = 0) => { const x = sin(a * 127.1 + b * 311.7 + 3.3) * 43758.5453; return x - Math.floor(x); };
/** How far the middle of the horse is ahead of the axle; how tall the wheels are, and how far apart. */
export const AHEAD = 2.80, RW = 0.62, GAUGE = 0.75;
/** Things a hand or a foot goes to, by the cart's own measure: its left, up, ahead of the axle. */
export const ON = { hook: [0.664, 1.842, 1.430], post: [0.566, 1.40, 1.268], rail: [0.603, 1.462, 0.52], step: [0.682, 0.452, 0.925], floor: 0.906, seat: 1.372, sitZ: 0.548, reins: [0.052, 1.262, 1.262], slope: 0.345 };
const GREEN = 0x55665a, RED = 0x7d4230, IRON = 0x2f2c2a, WORN = 0x6d6963, BARE = 0x8a7458;
const S = [[0.47, 0.500, 0.772], [0.95, 0.500, 0.782], [1.25, 0.498, 0.812], [1.5, 0.492, 0.860], [2.1, 0.470, 0.980], [2.7, 0.445, 1.068], [3.1, 0.440, 1.098], [3.42, 0.468, 1.096]];
export const shaftAt = z => { let i = 0; while (i < S.length - 2 && z > S[i + 1][0]) i++; const f = clamp((z - S[i][0]) / (S[i + 1][0] - S[i][0]), 0, 1); return [lerp(S[i][1], S[i + 1][1], f), lerp(S[i][2], S[i + 1][2], f), z]; };

/** A piece of sawn timber lying along z, its edges taken off with a plane: worn paler there. */
function bar(K, x, y, z, w, h, L, col, o = {}) {
  const { yaw = 0, pitch = 0, roll = 0, c = min(0.005, w * 0.2, h * 0.2), g = hash(x * 7 + z * 3, y * 5 + L), mat = 'wood', edge = 1.22, under = 0.6 } = o, a = w / 2, k = 0.5; K.push(x, y, z, yaw, pitch, roll);
  const P = [[-a + c, 0], [a - c, 0], [a, c], [a, h - c], [a - c, h], [-a + c, h], [-a, h - c], [-a, c]], n = max(1, Math.round(L / 0.7)); for (let i = 0; i < 8; i++) { const p = P[i], q = P[(i + 1) % 8], W = hypot(q[0] - p[0], q[1] - p[1]), t = shade(col, i & 1 ? edge : i === 0 ? under : 1), u = g + i * 0.13; for (let j = 0; j < n; j++) { const z0 = L * j / n, z1 = L * (j + 1) / n; K.quad(mat, [...p, z0], [...q, z0], [...q, z1], [...p, z1], [u, (z0 + g * 3) * k, u + W * k, (z1 + g * 3) * k], t, 1); } }
  for (const s of [0, 1]) { const Z = s * L, f = (i, j, l, m) => { const T = (s ? [i, j, l, m] : [j, i, m, l]).map(q => [...P[q], Z]); K.quad(mat, ...T, [g, g, g + w * 0.25, g + 0.01], shade(col, 0.82), 1); }; f(0, 1, 2, 7); f(7, 2, 3, 6); f(6, 3, 4, 5); } K.pop();
}
/** The same, from one place to another. */
const strut = (K, a, b, w, h, col, o) => { const d = b.map((v, i) => v - a[i]), L = hypot(...d); bar(K, ...a, w, h, L, col, { yaw: atan2(d[0], d[2]), pitch: -Math.asin(d[1] / L), ...o }); };
const across = (K, x0, x1, y, z, w, h, col, o) => bar(K, x0, y, z, w, h, x1 - x0, col, { yaw: E, ...o });
/** A coach bolt: a round head, and the way it looks out. */
const bolt = (K, x, y, z, yaw = 0, pitch = 0, r = 0.0085) => { K.push(x, y, z, yaw, pitch); K.push(0, 0, 0, 0, E); K.lathe('metal', 0, -0.001, 0, [[r, 0], [r * 0.92, r * 0.30], [r * 0.6, r * 0.55], [0.0005, r * 0.66]], 8, WORN); K.pop(); K.pop(); };

function wheel() {
  const K = new Kit(); K.tag = 'x'; K.push(0, 0, 0, 0, 0, -E); // built lying down, its outer face up
  K.lathe('wood', 0, 0, 0, [[0.544, -0.021, 0.8], [0.549, -0.026, 1.1], [0.601, -0.027, 0.9], [0.601, 0.027, 0.9], [0.549, 0.026, 1.1], [0.544, 0.021, 0.8], [0.544, -0.021, 0.8]], 60, RED);
  K.lathe('metal', 0, 0, 0, [[0.600, -0.0275], [0.617, -0.0275], [0.620, -0.023, 1.5], [0.6205, 0, 1.7], [0.620, 0.023, 1.5], [0.617, 0.0275], [0.600, 0.0275]], 60, 0x54504a);
  for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * TAU + TAU / 24; for (const s of [-1, 1]) { K.push(cos(a) * 0.573, s * 0.0268, sin(a) * 0.573, -a); K.box('wood', -0.029, -0.0005, -0.0009, 0.058, 0.001, 0.0018, 0x2a1812); K.pop(); } for (const d of [-0.055, 0.055]) { const b = a + d; K.push(cos(b) * 0.5435, 0, sin(b) * 0.5435, -b); K.push(0, 0, 0, 0, 0, E); K.lathe('metal', 0, -0.001, 0, [[0.0075, 0], [0.0068, 0.003], [0.0005, 0.004]], 6, IRON); K.pop(); K.pop(); } }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, y0 = i & 1 ? 0.009 : -0.009, P = [0.070, 0.105, 0.16, 0.28, 0.42, 0.52, 0.549].map(r => [cos(a) * r, lerp(y0, 0, (r - 0.07) / 0.48), sin(a) * r]), R = [[0.017, 0.021], [0.018, 0.022], [0.0165, 0.0215], [0.0135, 0.0185], [0.0125, 0.0165], [0.0135, 0.0165], [0.0145, 0.0165]]; K.loft('wood', P, R, 10, shade(RED, 0.92 + 0.16 * hash(i, 5)), 0, false, [0, 1, 0]); }
  K.lathe('wood', 0, 0, 0, [[0.030, -0.125, 0.5], [0.058, -0.125, 0.8], [0.064, -0.118], [0.070, -0.075], [0.083, -0.040], [0.086, 0], [0.083, 0.042], [0.070, 0.080], [0.060, 0.135], [0.055, 0.146], [0.030, 0.146, 0.5]], 28, shade(RED, 0.95)); K.lathe('metal', 0, 0, 0, [[0.031, -0.13], [0.031, 0.149]], 14, 0x1c1a18);
  for (const [y, r, w] of [[-0.118, 0.0645, 0.022], [-0.058, 0.0775, 0.014], [0.046, 0.0835, 0.014], [0.122, 0.0625, 0.024]]) K.lathe('metal', 0, y, 0, [[r - 0.006, 0], [r + 0.0025, 0.001, 1.3], [r + 0.0025 - (y > 0 ? 0.002 : -0.002), w - 0.001, 1.3], [r - 0.008, w]], 28, 0x4a4642);
  K.pop(); return K;
}

/** What turns with nothing: the axle, its bed and the springs. */
function under() {
  const K = new Kit(); K.tag = 'x'; across(K, -0.605, 0.605, 0.578, 0, 0.078, 0.084, shade(RED, 0.85), { c: 0.010 });
  for (const s of [-1, 1]) {
    K.push(s * 0.60, RW, 0, 0, 0, -s * E); K.lathe('metal', 0, 0, 0, [[0.040, 0], [0.040, 0.018], [0.0285, 0.024], [0.0275, 0.316], [0.024, 0.318], [0.0235, 0.345, 1.5], [0.019, 0.350, 1.5], [0.0005, 0.351, 1.5]], 18, WORN); K.lathe('metal', 0, 0.299, 0, [[0.029, 0], [0.043, 0], [0.043, 0.005, 1.4], [0.029, 0.005]], 18, WORN); K.box('metal', -0.034, 0.309, -0.004, 0.068, 0.009, 0.008, 0x8a857c); K.pop(); // the pin that keeps the wheel on
    for (let i = 0; i < 5; i++) { const h = 0.430 - i * 0.076, P = Array.from({ length: 15 }, (_, j) => { const z = lerp(-h, h, j / 14); return [s * 0.50, 0.7035 - i * 0.0088 + 0.064 * (z / 0.43) ** 2, z]; }); K.loft('metal', P, P.map((_, j) => [0.0235 * (i && (j === 0 || j === 14) ? 0.62 : 1), 0.0043]), 10, shade(0x4a4642, 1 + 0.16 * (i & 1)), 0, true, [0, 1, 0]); }
    for (const z of [-0.036, 0.036]) { const P = bez([[s * 0.50 - 0.029, 0.572, z], [s * 0.50 - 0.029, 0.700, z], [s * 0.50 - 0.022, 0.7125, z], [s * 0.50 + 0.022, 0.7125, z], [s * 0.50 + 0.029, 0.700, z], [s * 0.50 + 0.029, 0.572, z]], 18); K.loft('metal', P, P.map(() => [0.0048, 0.0048]), 7, WORN); for (const d of [-0.029, 0.029]) K.cyl('metal', s * 0.50 + d, 0.566, z, 0.009, 0.010, 6, WORN); }
    for (const z of [-0.432, 0.432]) { K.push(s * 0.50 - 0.027, 0.7675, z, 0, 0, -E); K.lathe('metal', 0, 0, 0, [[0.0005, -0.006], [0.0105, -0.005], [0.0105, 0.059], [0.0005, 0.060]], 12, WORN); K.pop(); }
  }
  return K;
}

function body() {
  const K = new Kit(); K.tag = 'x'; const dark = shade(GREEN, 0.55);
  // the frame, and boards along it
  for (const s of [-1, 1]) { bar(K, s * 0.50, 0.800, -1.085, 0.062, 0.080, 2.075, shade(GREEN, 0.92), { c: 0.007 }); for (const z of [-0.432, 0.432]) { for (const d of [-0.0285, 0.0285]) K.box('metal', s * 0.50 + d - 0.0035, 0.752, z - 0.017, 0.007, 0.062, 0.034, IRON); K.box('metal', s * 0.50 - 0.032, 0.795, z - 0.030, 0.064, 0.006, 0.060, IRON); } }
  for (const z of [-1.05, -0.62, -0.20, 0.22, 0.62, 0.955]) across(K, -0.470, 0.470, 0.806, z, 0.056, 0.074, dark); for (let i = 0; i < 8; i++) bar(K, -0.5075 + i * 0.145, 0.880, -1.075, 0.142, 0.026, 2.055, shade(BARE, 0.52 + 0.20 * hash(i, 9)), { c: 0.003 });
  // sides: posts through irons on the frame, three slats, a rail along the top; low at the front, where one climbs in
  for (const s of [-1, 1]) {
    for (const z of [-1.035, -0.46, 0.10, 0.345, 0.690]) { bar(K, s * 0.602, z > 0.6 ? 0.842 : 0.792, z, 0.030, 0.044, z > 0.6 ? 0.450 : 0.500, shade(GREEN, 0.95), { pitch: -E, c: 0.004 }); K.box('metal', s * 0.602 - 0.020, 0.836, z - 0.0, 0.040, 0.022, 0.048, IRON); bolt(K, s * 0.6225, 0.847, z + 0.022, s * E); }
    for (let i = 0; i < 3; i++) { const y = 0.932 + i * 0.122; bar(K, s * 0.576, y, -1.045, 0.020, 0.092, 1.405, shade(GREEN, 0.90 + 0.18 * hash(i, s)), { c: 0.003 }); for (const z of [-1.013, -0.438, 0.122, 0.355]) bolt(K, s * 0.6172, y + 0.046, z, s * E, 0, 0.0065); }
    bar(K, s * 0.596, 1.290, -1.055, 0.052, 0.030, 1.785, shade(GREEN, 1.08), { c: 0.006 });
    { const P = bez([[s * 0.603, 1.318, 0.375], [s * 0.603, 1.400, 0.372], [s * 0.603, 1.456, 0.395], [s * 0.603, 1.462, 0.45], [s * 0.603, 1.462, 0.59], [s * 0.603, 1.456, 0.655], [s * 0.603, 1.400, 0.680], [s * 0.603, 1.318, 0.680]], 30); K.loft('metal', P, P.map(() => [0.0085, 0.0085]), 9, 0x4c4843); for (const z of [0.375, 0.680]) K.cyl('metal', s * 0.603, 1.319, z, 0.018, 0.005, 10, IRON); }
  }
  // the tailboard: let into the posts, hooked shut with two short chains
  for (let i = 0; i < 3; i++) across(K, -0.560, 0.560, 0.912 + i * 0.122, -1.072, 0.022, 0.114, shade(GREEN, 0.9 + 0.2 * hash(i, 31)), { c: 0.003 }); for (const x of [-0.40, 0.40]) { bar(K, x, 0.905, -1.088, 0.050, 0.014, 0.370, shade(GREEN, 0.8), { pitch: -E }); for (let i = 0; i < 3; i++) bolt(K, x, 0.965 + i * 0.122, -1.1025, PI, 0, 0.0065); } across(K, -0.622, 0.622, 1.290, -1.072, 0.050, 0.030, shade(GREEN, 1.05), { c: 0.006 });
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { K.push(s * (0.632 + 0.004 * sin(i)), 1.268 - i * 0.021, -1.062 + 0.002 * i, i & 1 ? E : 0); const L = Array.from({ length: 13 }, (_, j) => { const a = j / 12 * TAU; return [cos(a) * 0.0070, sin(a) * 0.0070 + Math.sign(Math.round(sin(a) * 1e5)) * 0.0062, 0]; }); K.loft('metal', L, L.map(() => [0.0022, 0.0022]), 5, WORN, 0, false); K.pop(); }
  // the seat: a plank on the rails, a flat cushion tied to it, a rail for the back
  across(K, -0.622, 0.622, 1.320, 0.430, 0.170, 0.022, shade(BARE, 0.70)); across(K, -0.622, 0.622, 1.320, 0.602, 0.168, 0.022, shade(BARE, 0.62)); { const f = (u, v) => { const x = u * 2 - 1, z = v * 2 - 1, r = (1 - abs(x) ** 7) ** 0.35 * (1 - abs(z) ** 5) ** 0.4; return [lerp(0.53, -0.53, u), 1.343 + 0.034 * r * (0.93 + 0.05 * cos(x * 12) * cos(z * 4)), 0.515 + z * 0.158]; }; K.sheet('cloth', 40, 14, f, (u, v) => shade(0x6a5a4a, 0.8 + 0.22 * (((u * 14) | 0) & 1)), null, 1.06, 0.32); const L = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, c = cos(a), z = sin(a), q = (x, p) => Math.sign(x) * abs(x) ** p; L.push([q(c, 0.26) * 0.531, 1.3475, 0.515 + q(z, 0.36) * 0.159]); } K.loft('cloth', L, L.map(() => [0.0048, 0.0048]), 6, 0x4a3e34, 0, false); }
  for (const x of [-0.45, 0, 0.45]) { K.tube('metal', [[x, 1.325, 0.348], [x, 1.42, 0.338], [x, 1.565, 0.318]], 0.0085, 8, 0x4c4843); K.cyl('metal', x, 1.341, 0.347, 0.017, 0.005, 10, IRON); } across(K, -0.560, 0.560, 1.530, 0.316, 0.022, 0.082, shade(GREEN, 1.05), { c: 0.007, pitch: 0 }); for (const x of [-0.45, 0, 0.45]) bolt(K, x, 1.560, 0.3275, 0, 0, 0.0065);
  // the board one's feet are braced on, with an iron along its top; the rail the reins hang over
  for (let i = 0; i < 2; i++) across(K, -0.585, 0.585, ON.floor - 0.024 + i * 0.0585, 0.985 + 0.0815 + i * 0.163, 0.161, 0.022, shade(BARE, 0.66 + 0.08 * i), { roll: 0 }); for (const s of [-1, 1]) strut(K, [s * 0.50, 0.812, 0.93], [s * 0.50, 0.950, 1.300], 0.050, 0.046, shade(GREEN, 0.9)); K.tube('metal', [[-0.580, 1.012, 1.306], [0.580, 1.012, 1.306]], 0.0085, 8, 0x4c4843); for (const x of [-0.50, 0.50]) K.tube('metal', [[x, 0.985, 1.302], [x, 1.014, 1.306]], 0.0075, 7, 0x4c4843);
  { const z = ON.reins[2], P = bez([[0.21, 0.965, 1.250], [0.21, 1.10, 1.255], [0.205, 1.215, z], [0.165, 1.2495, z], [0, 1.2495, z], [-0.165, 1.2495, z], [-0.205, 1.215, z], [-0.21, 1.10, 1.255], [-0.21, 0.965, 1.250]], 44); K.loft('metal', P, P.map(() => [0.0085, 0.0085]), 9, 0x4c4843); for (const x of [-0.21, 0.21]) K.cyl('metal', x, 0.986, 1.250, 0.019, 0.008, 10, IRON); }
  // the post for the lamp, with its hook
  { const H = ON.hook, P = bez([[0.566, 0.945, 1.262], [0.566, 1.30, 1.268], [0.566, 1.72, 1.268], [0.572, 1.90, 1.285], [0.606, 1.975, 1.340], [0.650, 1.955, 1.405], [H[0], 1.890, H[2]]], 46); K.loft('metal', P, P.map((_, i) => [lerp(0.0125, 0.0075, i / 46), lerp(0.0125, 0.0075, i / 46)]), 10, 0x46423d); const h = Array.from({ length: 16 }, (_, i) => { const a = lerp(E, -PI * 0.92, i / 15); return [H[0] + 0.0165 * cos(a) - 0.0165 * 0, H[1] + 0.0225 + 0.0165 * sin(a) - 0.0115, H[2]]; }); K.loft('metal', bez([[H[0], 1.895, H[2]], [H[0], 1.875, H[2]], ...h.slice(3)], 26), Array.from({ length: 27 }, () => [0.0045, 0.0045]), 8, 0x5c5750); K.cyl('metal', 0.566, 0.985, 1.262, 0.024, 0.010, 10, IRON); strut(K, [0.530, 0.835, 1.03], [0.566, 0.965, 1.262], 0.022, 0.010, IRON, { mat: 'metal' }); }
  // the step
  { const [x, y, z] = ON.step; for (const d of [-0.055, 0.055]) K.loft('metal', bez([[0.520, 0.850, z + d], [0.545, 0.815, z + d], [0.572, 0.700, z + d], [0.606, 0.560, z + d], [0.630, y - 0.012, z + d], [0.665, y - 0.010, z + d], [x + 0.050, y - 0.010, z + d]], 22), Array.from({ length: 23 }, () => [0.0075, 0.0055]), 8, 0x46423d); K.box('metal', x - 0.052, y - 0.007, z - 0.078, 0.108, 0.007, 0.156, 0x57524b); for (let i = 0; i < 6; i++) K.box('metal', x - 0.050, y - 0.0005, z - 0.066 + i * 0.0255, 0.104, 0.0022, 0.005, 0x7a756c); }
  // the shafts, bolted up under the frame, and the irons on them for the harness
  for (const s of [-1, 1]) {
    const P = bez(S.map(([z, x, y]) => [s * x, y, z]), 60); K.loft('wood', P, P.map((_, i) => { const f = i / 60, t = f > 0.965 ? 0.75 : 1; return [lerp(0.031, 0.0225, f) * t, lerp(0.034, 0.0245, f) * t]; }), 14, shade(RED, 0.95)); const e = P.at(-1), d = P.at(-6); K.loft('metal', bez([d, P.at(-3), e, [e[0] + s * 0.004, e[1], e[2] + 0.010]], 8), [0.0245, 0.0245, 0.0245, 0.0245, 0.0240, 0.0235, 0.022, 0.018, 0.010].map(r => [r, r * 1.06]), 14, 0x4c4843);
    for (const z of [0.54, 0.86]) { const [x, y] = shaftAt(z); K.push(s * x, y - 0.002, z); K.push(0, 0, 0, 0, E); K.lathe('metal', 0, -0.016, 0, [[0.030, 0], [0.0375, 0.001], [0.0375, 0.031], [0.030, 0.032]], 18, IRON); K.pop(); K.pop(); }
    for (const [z, up] of [[AHEAD + 0.110, 1], [AHEAD + 0.215, -1], [AHEAD - 0.020, -1]]) { const [x, y] = shaftAt(z), q = up * 0.0275; K.push(s * x, y, z); K.push(0, 0, 0, 0, E); K.lathe('metal', 0, -0.011, 0, [[0.022, 0], [0.0275, 0.0008], [0.0275, 0.0212], [0.022, 0.022]], 16, 0x4c4843); K.pop(); ring(K, 0, q + up * 0.009, 0, 0.0135, 0.0034, WORN, 'zy', 0, TAU, 18); K.pop(); }
  }
  // a number plate, as every cart on the public road must show
  return K;
}

/** Tonight's load: sacks of meal, a crate, a churn, a rope and a folded sheet; everything lies against something. */
function load() {
  const K = new Kit(); K.tag = 'x'; const Y = 0.907, OAK = 0x9a7c56;
  const crate = (x, z, w, h, d, yaw, k) => { K.push(x, Y, z, yaw); const n = 3, c = shade(OAK, 0.60 + 0.25 * hash(k, 1)); for (let i = 0; i < n; i++) { const y = i * h / n + 0.003, hh = h / n - 0.007; for (const s of [-1, 1]) { across(K, -w / 2, w / 2, y, s * (d / 2 - 0.008), 0.016, hh, shade(c, 0.85 + 0.3 * hash(i + k, s))); bar(K, s * (w / 2 - 0.008), y, -d / 2 + 0.017, 0.016, hh, d - 0.034, shade(c, 0.85 + 0.3 * hash(i * 3 + k, s))); } } for (const a of [-1, 1]) for (const s of [-1, 1]) { bar(K, a * (w / 2 - 0.045), 0.002, s * (d / 2 + 0.007), 0.055, 0.013, h - 0.004, shade(c, 0.8), { pitch: -E, y: 0 }); for (let i = 0; i < n; i++) bolt(K, a * (w / 2 - 0.045), (i + 0.5) * h / n, s * (d / 2 + 0.0138), s > 0 ? 0 : PI, 0, 0.0042); } for (let i = 0; i < 4; i++) across(K, -w / 2, w / 2, h, -d / 2 + (i + 0.5) * d / 4, d / 4 - 0.005, 0.015, shade(c, 0.88 + 0.25 * hash(i, k))); K.pop(); };
  const sack = (x, y, z, yaw, k, over = 0) => { K.push(x, y, z, yaw); const c = shade(0x8a7a5e, 0.72 + 0.35 * hash(k, 3)), n = 21, L = 0.80; K.sheet('cloth', 40, n, (u, v) => { const g = v * 2 - 1, m = max(0, 1 - g ** 6) ** 0.55, a = u * TAU, ca = cos(a), sa = sin(a), W = 0.150 + 0.062 * m, H = 0.006 + 0.092 * m, q = 0.35; const px = Math.sign(ca) * abs(ca) ** 0.80 * W * (1 + 0.03 * sin(g * 5 + k)), up = sa > 0 ? sa ** 0.75 : -(abs(sa) ** 0.45); let py = H * (1 + up * (sa > 0 ? 1.0 : 1)) + (1 - m) * 0.022 * (sa > 0 ? 1 : 1); py += sa > 0 ? 0.006 * m * sin(a * 7 + g * 9 + k) + 0.004 * sin(g * 23 + a * 3) * m : 0; return [g * L / 2, py - over * g * g, -px]; }, (u, v) => shade(c, 0.88 + 0.10 * sin(u * 40 + k) * 0.4 + 0.1 * sin(PI * clamp(u * 2, 0, 1))), null, 0.9, L); for (const s of [-1, 1]) for (const e of [-1, 1]) { const p = [s * L / 2, 0.026 - over, e * 0.150]; K.loft('cloth', [[p[0] - s * 0.03, p[1], p[2] - e * 0.02], p, [p[0] + s * 0.018, p[1] + 0.004, p[2] + e * 0.020], [p[0] + s * 0.034, p[1] + 0.002, p[2] + e * 0.036]], [[0.012, 0.008], [0.010, 0.008], [0.013, 0.009], [0.004, 0.003]], 8, c); } K.pop(); };
  sack(-0.20, Y, -0.80, 0.03, 1); sack(-0.20, Y, -0.385, -0.02, 2); sack(-0.215, Y + 0.176, -0.590, 0.05, 3, 0.012); crate(-0.30, 0.02, 0.46, 0.30, 0.34, 0.03, 4);
  // the churn
  K.push(0.385, Y, -0.850); K.turned('metal', 0, 0, 0, [[0.001, 0.004], [0.128, 0.002], [0.134, 0.012], [0.134, 0.30], [0.130, 0.335], [0.092, 0.400], [0.082, 0.430], [0.082, 0.485], [0.094, 0.496]], 30, 0x9a978f, 3); for (const y of [0.018, 0.292]) K.lathe('metal', 0, y, 0, [[0.132, 0], [0.138, 0.003], [0.138, 0.017], [0.132, 0.020]], 30, 0x7c7972); K.lathe('metal', 0, 0.480, 0, [[0.090, 0], [0.097, 0.002], [0.097, 0.022], [0.088, 0.030], [0.040, 0.036], [0.0005, 0.037]], 30, 0xa5a29a); { const h = bez([[-0.045, 0.514, 0], [-0.043, 0.552, 0], [0, 0.566, 0], [0.043, 0.552, 0], [0.045, 0.514, 0]], 16); K.loft('metal', h, h.map(() => [0.006, 0.006]), 8, 0x7c7972); } for (const s of [-1, 1]) { const h = bez([[0, 0.462, s * 0.080], [0, 0.470, s * 0.122], [0, 0.415, s * 0.142], [0, 0.352, s * 0.126]], 14); K.loft('metal', h, h.map(() => [0.0065, 0.0065]), 8, 0x7c7972); } K.pop();
  // a rope, coiled flat, its end tucked under the last turn
  { const P = [], n = 220; for (let i = 0; i <= n; i++) { const a = i / n * TAU * 6.4, k = Math.floor(a / TAU + 1e-6), f = a / TAU; const lay = f < 3.2 ? 0 : 1, r = lay ? lerp(0.105, 0.170, (f - 3.2) / 3.2) : lerp(0.175, 0.098, f / 3.2); P.push([0.385 + cos(a) * r, Y + 0.013 + lay * 0.0235 * clamp((f - 3.2) * 4, 0, 1), -0.520 + sin(a) * r]); } K.loft('rope', P, P.map(() => [0.0125, 0.0125]), 7, 0xa89670); }
  // a tarred sheet folded square
  { for (let i = 0; i < 5; i++) { const w = 0.31 - 0.006 * (i & 1), d = 0.44 - 0.008 * hash(i, 2), y = Y + i * 0.021; K.sheet('cloth', 20, 16, (u, v) => { const a = u * TAU, ca = cos(a), sa = sin(a), g = v * 2 - 1, e = max(0, 1 - g ** 12) ** 0.5, sx = Math.sign(ca) * abs(ca) ** 0.22, sy = sa > 0 ? sa ** 0.35 : -(abs(sa) ** 0.35); return [0.380 + sx * w / 2 + 0.004 * sin(i * 3 + g * 5), y + 0.0105 + 0.0103 * sy * e + 0.002 * sin(sx * 6 + g * 7 + i) * e, -0.075 - g * -d / 2 + 0.003 * sin(sx * 5 + i * 2)]; }, shade(0x4a4a40, 0.85 + 0.25 * hash(i, 7)), null, 0.7, 0.44); } }
  return K;
}

const mA = new M4(), mB = new M4(), q = new Q(), eu = new THREE.Euler(), v = new V();
export class Cart {
  constructor(scene, mats) {
    this.group = new THREE.Group(); this.group.matrixAutoUpdate = false; this.box = new THREE.Group(); this.box.matrixAutoUpdate = false; this.group.add(this.box); const mat = { ...mats, wood: mats.wood }; under().build(this.group, mat); body().build(this.box, mat); load().build(this.box, mat);
    const one = new THREE.Group(); wheel().build(one, mat); this.wheels = [1, -1].map(s => { const w = new THREE.Group(); w.matrixAutoUpdate = false; for (const m of one.children) { const c = new THREE.Mesh(m.geometry, m.material); c.castShadow = c.receiveShadow = true; c.matrixAutoUpdate = false; c.name = m.name; w.add(c); } this.group.add(w); return { g: w, s, a: s * 0.3, y: undefined }; });
    this.pos = new V(); this.yaw = 0; this.y = 0; this.pitch = this.roll = 0; this.bob = 0; this.vb = 0; this.v = 0; this.w = 0; this.nose = 0; scene.add(this.group);
  }
  place(x, z, yaw) { this.pos.set(x, 0, z); this.yaw = yaw; this.v = this.w = 0; this.bob = this.vb = 0; for (const w of this.wheels) w.y = undefined; this.nose = undefined; }
  /** Where the horse stands between the shafts. */
  fore(o = v) { return o.set(this.pos.x + sin(this.yaw) * AHEAD, 0, this.pos.z + cos(this.yaw) * AHEAD); }
  world(x, z, o) { const s = sin(this.yaw), c = cos(this.yaw); return o.set(this.pos.x + x * c + z * s, 0, this.pos.z - x * s + z * c); }
  /** The way it lies: a wheel in each rut, the shafts held up by the horse. */
  update(dt, hy) {
    let jolt = 0; for (const w of this.wheels) { this.world(w.s * GAUGE, 0, v); const s = sin(this.yaw), c = cos(this.yaw), g = max(heightAt(v.x, v.z), heightAt(v.x + s * 0.10, v.z + c * 0.10) - 0.008, heightAt(v.x - s * 0.10, v.z - c * 0.10) - 0.008); if (w.y === undefined) w.y = g; const o = w.y; w.y = damp(w.y, g, 16, dt); jolt += (w.y - o) / max(dt, 1e-3); w.a += (this.v - w.s * this.w * GAUGE) / RW * dt; }
    const [L, R] = this.wheels, y = this.y = (L.y + R.y) / 2; this.roll = Math.asin(clamp((L.y - R.y) / (GAUGE * 2), -0.3, 0.3)); if (this.nose === undefined) this.nose = hy - y; this.nose = damp(this.nose, hy - y, 12, dt); this.pitch = -atan2(this.nose, 2.91); this.pos.y = y;
    // the bed on its springs: a little late after the wheels, and soon still
    const n = max(1, Math.ceil(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) { this.vb += (-this.bob * 260 - this.vb * 11 - jolt * 5.5) * h; this.bob = clamp(this.bob + this.vb * h, -0.011, 0.011); }
    this.group.matrix.makeTranslation(this.pos.x, y + RW, this.pos.z).multiply(mA.makeRotationFromEuler(eu.set(this.pitch, this.yaw, this.roll, 'YXZ'))).multiply(mB.makeTranslation(0, -RW, 0)); this.box.matrix.makeTranslation(0, this.bob, 0); for (const w of this.wheels) w.g.matrix.makeRotationX(w.a).setPosition(w.s * GAUGE, RW, 0).multiply(w.s < 0 ? mA.makeRotationY(PI) : mA.identity()); this.group.updateMatrixWorld(true);
  }
  /** A place on the shafts, seen from the horse, in the world. */
  hold(p, s, o) { return o.set(p[0] * s, p[1], p[2] + AHEAD).applyMatrix4(this.box.matrixWorld); }
  at(p, o) { return o.set(...p).applyMatrix4(this.box.matrixWorld); }
}
