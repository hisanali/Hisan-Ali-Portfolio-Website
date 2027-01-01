// The country behind the Far Bank, as plain numbers: where the roads run, how high the ground lies, what one can walk on and what stops one.
// No drawing here: layout.js, the map and country.js all read the same plan, so the ground under a boot is the ground one sees.
export const BED = -0.34, STREAM = -0.86, HALF = 1.95; // level of the fields, of the water in the stream; half the width of the roads
export const X0 = -640, Z0 = -250, NX = 546, NZ = 520; // the plan is kept on a grid of one metre
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
export const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** Smooth noise about -1 to 1, one bump to the metre of its argument. */
export const lumps = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return 2 * mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b) - 1; };

/** The way down from the gallery to the yard: n risers going north along the back of the tavern. */
export const STAIR = { x0: -96.90, x1: -95.62, z: -1.24, n: 15, go: 0.26, top: 2.90 };
export const GATE_X = -105, INN = { x: -484, z: -10, r: 11.5, y: 5.2, front: -494.4 }, MILL = { x: -405, z: 108, r: 13, y: 20, tx: -405, tz: 117.4, tr: 3.7 }, MERE = { x: -428, z: 2, r: 25, y: 2.5 }, SPAN = { x: -262, z: -17.6, dx: -0.8944, dz: -0.4472, half: 7.5, w: 2.35 };
export const FORK = [-292, -33];
/** Middle of the stream at z. */
export const streamX = z => -262 - 6.5 * Math.sin((z + 17.6) * 0.031) - 2.2 * Math.sin((z + 17.6) * 0.083);

// ---------------------------------------------------------------- the ground before any road was made
const inWood = (x, z) => ease(-306, -330, x) * ease(-26, -52, z + 9 * lumps(x * 0.03, 3)) * ease(-505, -478, x + 0.0);
/** How deep in the forest: 0 outside, 1 under the thick of it. */
export const wood = (x, z) => x > -300 || z > -10 ? 0 : inWood(x, z);
function raw(x, z) {
  if (x > -246) return BED;
  const k = ease(-270, -330, x), up = 5.4 * ease(-275, -480, x), roll = (1.9 * lumps(x * 0.021 + 5, z * 0.021) + 0.9 * lumps(x * 0.052, z * 0.052 + 9)) * k + 0.22 * lumps(x * 0.17, z * 0.17) * ease(-268, -300, x); let y = BED + up + roll;
  y += 7 * ease(120, 230, Math.abs(z)) * k + 5 * ease(-510, -600, x);
  { const d = Math.hypot(x - MILL.x, (z - MILL.z) * 0.94); y = mix(y, MILL.y, (1 - ease(12, 96, d)) ** 1.15); if (d < 15) y = mix(y, MILL.y, 1 - ease(12.5, 15, d)); }
  { const d = Math.hypot(x - INN.x, z - INN.z); y = mix(INN.y, y, ease(15, 34, d)); if (x < INN.x && x > -512 && Math.abs(z + 10) < 13) y = mix(y, INN.y, ease(16, 9, Math.abs(z + 10)) * ease(-512, -505, x)); }
  { const d = Math.hypot((x - MERE.x) * 0.82, z - MERE.z) + 3 * lumps(x * 0.09, z * 0.09), t = ease(MERE.r + 16, MERE.r - 1, d); y = mix(y, MERE.y + 0.5, t); y -= 1.7 * ease(MERE.r + 1, MERE.r - 9, d); }
  y = mix(0.9, y, ease(7, 17, Math.hypot(x - FORK[0], z - FORK[1])));
  { const d = Math.abs(x - streamX(z)); y = mix(BED, y, ease(3, 22, d)); y -= 1.15 * ease(4.6, 1.7, d + 0.35 * lumps(x * 0.5, z * 0.5)); }
  return y;
}

// ---------------------------------------------------------------- the roads
// [x, z] stations; each road is one smooth line through them, cut into steps of about a metre
const LINES = [
  { id: 'farm', w: 1.98, P: [[-102.6, -7.85], [-120, -7.85], [-150, -7.85], [-184, -7.75], [-214, -7.65], [-236, -8.0], [-248, -11.0], [-262, -17.6], [-276, -24.6], FORK] },
  { id: 'wood', w: 3.0, P: [FORK, [-306, -46], [-328, -69], [-352, -90], [-384, -103], [-420, -103], [-456, -86], [-478, -56], [-486, -30], [-485, -12]] },
  { id: 'rise', w: 2.9, P: [[-485, -12], [-483, 8], [-477, 32], [-467, 58], [-449, 82], [-428, 97], [-407, 104]] },
  { id: 'lane', w: 2.9, P: [[-407, 104], [-392, 92], [-383, 72], [-371, 52], [-350, 35], [-329, 14], [-309, -9], FORK] },
  { id: 'toll', w: 2.3, P: [[-128, -7.85], [-128, 6], [-128, 20], [-128, 36], [-128, 48], [-128, 57.5], [-126.63, 64.89], [-122.73, 70.73], [-116.89, 74.63], [-110, 76], [-102.6, 76]] }, // over the fields from the Night Road to the Long Bridge
];
/** The corner where the new road leaves the old one: how far a point lies outside it, its two inner corners rounded for wheels. */
export const TEE = { x: -128, z: -7.85, r: 5.2, a: 2.3, b: 1.98 };
export const tee = (x, z, n) => { const X = Math.abs(x - TEE.x) - TEE.a, Z = z - TEE.z - TEE.b, R = TEE.r; if (X < 0 || Z < 0 || X > R || Z > R) return 1e9; const l = Math.hypot(X - R, Z - R) || 1e-6; if (n) { n[0] = (R - X) / l * Math.sign(x - TEE.x); n[1] = (R - Z) / l; } return R - l; };
/** The same opening as a place to walk and drive in: how far past its edge a point is, below nothing inside it. */
const mouth = (x, z, n) => { const X = Math.abs(x - TEE.x) - TEE.a, h = z - TEE.z, Z = h - TEE.b, R = TEE.r; if (X > R || Z > R || h < -TEE.b) return 1e9; const l = Math.hypot(X - R, Z - R) || 1e-6, d = R - l, e = -TEE.b - h; if (n) { if (e > d) { n[0] = 0; n[1] = -1; } else { n[0] = (R - X) / l * (Math.sign(x - TEE.x) || 1); n[1] = (R - Z) / l; } } return Math.max(d, e); };
export const road = []; // every step: x, z, unit vector along, height, half-width one can walk, which line, metres from its start
for (const L of LINES) {
  const at = i => L.P[clamp(i, 0, L.P.length - 1)]; L.a = road.length; let s = 0, px = L.P[0][0], pz = L.P[0][1];
  for (let i = 0; i < L.P.length - 1; i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], n = Math.round(Math.hypot(c[0] - b[0], c[1] - b[1])); for (let j = 0; j < n + (i === L.P.length - 2 ? 1 : 0); j++) { const t = j / n, [x, z] = [0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)); s += Math.hypot(x - px, z - pz); px = x; pz = z; road.push({ x, z, s, L, w: L.w, y: 0 }); } }
  L.b = road.length; L.len = s;
}
for (const L of LINES) for (let i = L.a; i < L.b; i++) { const a = road[Math.max(L.a, i - 1)], b = road[Math.min(L.b - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z); road[i].tx = (b.x - a.x) / l; road[i].tz = (b.z - a.z) / l; }
for (const p of road) if (p.L.id === 'farm') { const d = Math.hypot(p.x - SPAN.x, p.z - SPAN.z); p.w = p.x > -236 ? 1.98 : mix(SPAN.w - 0.32, 2.9, ease(SPAN.half + 1, SPAN.half + 9, d)); if (p.x > -262) p.w = mix(p.w, 1.98, ease(-246, -238, p.x)); }
{ // heights: the lie of the land, taken easy, and never steeper than a horse can pull a cart up
  for (const p of road) p.y = p.x > -240 ? 0 : raw(p.x, p.z);
  for (const p of road) if (p.L.id === 'rise' || p.L.id === 'lane') { const [f0, f1] = p.L.id === 'rise' ? [12, 11] : [11, 0], t = clamp((p.s - f0) / (p.L.len - f0 - f1)), q = 0.07, k = t < q ? t * t / (2 * q) / (1 - q) : t > 1 - q ? 1 - (1 - t) ** 2 / (2 * q) / (1 - q) : (t - q / 2) / (1 - q), [a, b] = p.L.id === 'rise' ? [INN.y, MILL.y] : [MILL.y, 0.9]; p.y = mix(a, b, k) + 0.35 * Math.sin(p.s * 0.09) * Math.sin(Math.PI * t); }
  const pin = i => { const p = road[i]; return p.x > -243 ? 0 : Math.hypot(p.x - FORK[0], p.z - FORK[1]) < 5 ? 0.9 : Math.hypot(p.x - INN.x, p.z - INN.z) < 12 ? INN.y : Math.hypot(p.x - MILL.x, p.z - MILL.z) < 12 ? MILL.y : null; };
  for (let k = 0; k < 90; k++) { const y = road.map(p => p.y); for (const L of LINES.slice(0, 2)) for (let i = L.a; i < L.b; i++) { const a = y[Math.max(L.a, i - 4)], b = y[Math.min(L.b - 1, i + 4)], q = pin(i); road[i].y = q ?? y[i] * 0.4 + (a + b) * 0.3; } }
  for (const p of road) if (p.L.id === 'farm') { const d = Math.hypot(p.x - SPAN.x, p.z - SPAN.z); const u = Math.max(0, d - SPAN.half), k = 1.12 - 0.0075 * Math.min(d, SPAN.half) ** 2 - 0.1125 * u; p.y = mix(k, p.x > SPAN.x ? 0 : p.y, ease(SPAN.half - 2, SPAN.half + 9, d)); }
}
const near = new Int16Array(NX * NZ).fill(-1), dist = new Float32Array(NX * NZ).fill(1e9), H = new Float32Array(NX * NZ);
road.forEach((p, i) => { const r = 15, a = Math.round(p.x - X0), b = Math.round(p.z - Z0); for (let j = Math.max(0, b - r); j <= Math.min(NZ - 1, b + r); j++) for (let q = Math.max(0, a - r); q <= Math.min(NX - 1, a + r); q++) { const d = Math.hypot(X0 + q - p.x, Z0 + j - p.z), k = j * NX + q; if (d < dist[k]) { dist[k] = d; near[k] = i; } } });
const _r = { p: null, e: 0, d: 1e9, y: 0, s: 0, w: 0, tx: 0, tz: 0, i: 0 };
/** The nearest piece of road within a dozen metres: e across it (left is less than nought), y its height, s metres along; null where there is none. */
export function roadAt(x, z) {
  const a = Math.round(x - X0), b = Math.round(z - Z0); if (a < 0 || b < 0 || a >= NX || b >= NZ) return null; const c = near[b * NX + a]; if (c < 0) return null; let best = 1e9;
  const L = road[c].L; for (let i = Math.max(L.a, c - 3); i < Math.min(L.b - 1, c + 3); i++) { const p = road[i], q = road[i + 1], ux = q.x - p.x, uz = q.z - p.z, l2 = ux * ux + uz * uz || 1e-6, t = clamp(((x - p.x) * ux + (z - p.z) * uz) / l2), dx = x - p.x - ux * t, dz = z - p.z - uz * t, d = dx * dx + dz * dz; if (d < best) { best = d; const l = Math.sqrt(l2); _r.p = p; _r.i = i + t; _r.tx = ux / l; _r.tz = uz / l; _r.e = _r.tx * dz - _r.tz * dx; _r.y = p.y + (q.y - p.y) * t; _r.s = p.s + (q.s - p.s) * t; _r.w = p.w + (q.w - p.w) * t; } }
  _r.d = Math.sqrt(best); return best < 1e8 ? _r : null;
}
export const arch = (x, z) => { const a = (x - SPAN.x) * SPAN.dx + (z - SPAN.z) * SPAN.dz, e = (x - SPAN.x) * -SPAN.dz + (z - SPAN.z) * SPAN.dx; return Math.abs(a) < SPAN.half + 1.5 && Math.abs(e) < SPAN.w + 0.5 ? 1 : 0; };
/** The road's own shape across: a crown between two ruts worn by wheels, and soft shoulders. */
export function camber(e, s) { const a = Math.abs(e), g = 0.78 + 0.05 * Math.sin(s * 0.21), b = lumps(s * 0.33, e > 0 ? 3 : 40); return 0.055 * (1 - (a / HALF) ** 4) - (0.050 + 0.022 * b) * Math.exp(-(((a - g) / 0.17) ** 2)) + 0.014 * lumps(s * 0.8, e * 1.7) - 0.10 * ease(HALF - 0.12, HALF + 0.35, a); }
/* the hill roads follow a long shoulder of the hill, not a bank thrown up for them: the land rises to them from far off */
const plot = (x, z, y) => { const d = Math.min(Math.hypot(x - INN.x, z - INN.z) - 12.5, Math.hypot(Math.max(0, INN.front - 9 - x, x - INN.x), Math.max(0, -24.5 - z, z + 1.8))); const m = Math.min(Math.hypot(x - MILL.x, z - MILL.z) - 13.5, Math.hypot(x - MILL.tx, z - MILL.tz) - 6); if (m < 14) y = mix(MILL.y, y, ease(0, 14, m)); return d < 11 ? mix(INN.y, y, ease(0, 11, d)) : y; }; // the inn and the mill stand on levelled ground
const LX = Math.ceil(NX / 4) + 1, LZ = Math.ceil(NZ / 4) + 1, lift = new Float32Array(LX * LZ * 2), high = road.filter((p, i) => i % 4 === 0 && (p.L.id === 'rise' || p.L.id === 'lane'));
for (let j = 0; j < LZ; j++) for (let i = 0; i < LX; i++) { const x = X0 + i * 4, z = Z0 + j * 4; let a = 0, b = 0, m = 1e9; if (x < -270 && x > -560 && z > -70 && z < 180) for (const p of high) { const d2 = (p.x - x) ** 2 + (p.z - z) ** 2, w = 1 / (30 + d2) ** 1.6; a += w * p.y; b += w; if (d2 < m) m = d2; } lift[(j * LX + i) * 2] = b ? a / b : 0; lift[(j * LX + i) * 2 + 1] = b ? (1 - ease(3, 50, Math.sqrt(m))) * ease(-272, -292, x) * ease(-70, -46, z) : 0; }
const lifted = (x, z, y) => { const a = (x - X0) / 4, b = (z - Z0) / 4, i = a | 0, j = b | 0, u = a - i, v = b - j, k = (j * LX + i) * 2, f = o => mix(mix(lift[k + o], lift[k + 2 + o], u), mix(lift[k + LX * 2 + o], lift[k + LX * 2 + 2 + o], u), v), w = f(1); return w > 0.001 ? mix(y, Math.max(y - 1, f(0)), w * ease(18, 60, Math.hypot(x - MERE.x, z - MERE.z))) : y; };
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = X0 + i, z = Z0 + j, k = j * NX + i; let y = plot(x, z, lifted(x, z, raw(x, z))); const c = near[k]; if (c >= 0 && road[c].L.id === 'toll') H[k] = mix(-0.03, y, ease(2.85, 4.3, roadAt(x, z).d)); else if (c >= 0) { const r = roadAt(x, z), w = x > -240 ? 0.4 : 4 + 7.5 * ease(0.6, 5, Math.abs(r.y - y)); if (r) y = mix(r.y - 0.03, y, ease(HALF + 0.35, HALF + 0.35 + w, r.d)); if (x < -246 && Math.abs(z - SPAN.z) < 26) { const b = raw(x, z); y = mix(Math.min(y, b), y, ease(2.5, 6.4, 0.9 * Math.abs(x - streamX(z)) + 0.35 * lumps(x * 0.6, z * 0.6))); } if (arch(x, z)) y = Math.min(y, raw(x, z)); H[k] = y; } else H[k] = y; }
/** The ground itself, without the road that lies on it. */
export function ground(x, z) { const a = clamp(x - X0, 0, NX - 1.001), b = clamp(z - Z0, 0, NZ - 1.001), i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * NX + i; return mix(mix(H[k], H[k + 1], u), mix(H[k + NX], H[k + NX + 1], u), v); }
export const heights = H;

// ---------------------------------------------------------------- where one is
/** Out of the city by its back doors: the yard behind the Far Bank, and everything west of it. */
export const country = (x, z) => x < -95.4 && (x < -147 || z > -60 && z < 92);
/** Up on the gallery or on its stair, over the heads of the yard. */
export const aloft = (x, z) => x > -97.66 && x < -95.2 && z > -1.26 && z < 8.4 ? 1 : x > STAIR.x0 - 0.12 && x < -95.2 && z <= -1.26 && z > STAIR.z - STAIR.n * STAIR.go ? 2 : 0;
const HUBS = [FORK, [INN.x, INN.z], [MILL.x, MILL.z]];
/** The rooms of the inn, wall to wall, and the porch before its door: how high one stands in them. */
export const ROOMS = { x0: INN.front - 7.0, x1: INN.front, z0: -16.2, z1: -3.8 };
export const inInn = (x, z, r = 0) => x > ROOMS.x0 - r && x < ROOMS.x1 + r && z > ROOMS.z0 - r && z < ROOMS.z1 + r, onPorch = (x, z) => x > INN.front - 0.5 && x < INN.front + 2.05 && z > -11.88 && z < -8.12;
/** The stable, across the south end of the yard behind the houses. */
/** The rail in the yard, and where the bay stands at it: its head to the west, its left side to the stable. */
export const RAIL = { x: -103.95, z0: 16.0, z1: 18.7, y: 1.06 }, TIED = { x: -101.62, z: 17.35, yaw: -Math.PI / 2 };
/** Where the cart waits, the grey already between its shafts: the middle of the axle; and the post the grey is tied to. */
export const STAND = { x: -97.70, z: -16.00, yaw: 0.15 }, POST = { x: -98.33, z: -11.54, y: 1.20, yaw: 2.32 };
export const STABLE = { x0: -105.1, x1: -98.1, z0: 21.4, z1: 31.4 };
export const inStable = (x, z, r = 0) => x > STABLE.x0 - r && x < STABLE.x1 + r && z > STABLE.z0 - r && z < STABLE.z1 + r;
/** Its walls, as lamplight meets them: open only where the big doors stand back. */
export const stableWall = (x, z) => { const S = STABLE; if (x < S.x0 - 0.75 || x > S.x1 + 0.75 || z < S.z0 - 0.10 || z > S.z1 + 0.75) return false; return z < S.z0 + 0.40 ? !(x > S.x1 - 3.45 && x < S.x1 - 1.35) : !(x > S.x0 && x < S.x1 && z < S.z1); };
/** The motor house across the north end of the yard, its doors to the south; and where the car stands in it: the middle of its back axle. */
export const GARAGE = { x0: -103.4, x1: -98.0, z0: -28.9, z1: -22.5, gap: [1.38, 4.02] }, HOME = { x: -100.65, z: -27.35, yaw: 0 };
export const inGarage = (x, z, r = 0) => x > GARAGE.x0 - r && x < GARAGE.x1 + r && z > GARAGE.z0 - r && z < GARAGE.z1 + r;
export const garageWall = (x, z) => { const S = GARAGE; if (x < S.x0 - 0.75 || x > S.x1 + 0.75 || z < S.z0 - 0.75 || z > S.z1 + 0.10) return false; return z > S.z1 - 0.40 ? !(x > S.x0 + S.gap[0] && x < S.x0 + S.gap[1]) : !(x > S.x0 && x < S.x1 && z > S.z0); };
/** How the wheels have worn their way from its doors to the gate: how far one is from the middle of the track. */
const TRACK = Array.from({ length: 25 }, (_, i) => { const t = i / 24, a = 1 - t, P = [[-100.65, -22.6], [-100.35, -12.0], [-100.55, -7.85], [-106.0, -7.85]]; return [0, 1].map(k => a * a * a * P[0][k] + 3 * a * a * t * P[1][k] + 3 * a * t * t * P[2][k] + t * t * t * P[3][k]); });
/** A place along the track, and so far to the side of it. */
/** The way between her place in the garage and the road: how far (x, z) is off it, and the point l metres further on, out (1) or home (-1). */
const DRIVE = [[-100.65, -27.35], [-100.65, -11.6], ...Array.from({ length: 9 }, (_, i) => { const a = (i + 1) / 9 * Math.PI / 2; return [-104.40 + 3.75 * Math.cos(a), -11.60 + 3.75 * Math.sin(a)]; }), [-112, -7.85]];
export const driveway = (x, z, dir, l) => {
  let best = 1e9, at = 0, k = 0; DRIVE.forEach((b, i) => { if (!i) return; const a = DRIVE[i - 1], ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz))), d = Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t); if (d < best) { best = d; at = i; k = t; } });
  let p = [0, 1].map(j => DRIVE[at - 1][j] + (DRIVE[at][j] - DRIVE[at - 1][j]) * k), i = dir > 0 ? at : at - 1; while (l > 0 && DRIVE[i]) { const q = DRIVE[i], e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e >= l) { p = [p[0] + (q[0] - p[0]) * l / e, p[1] + (q[1] - p[1]) * l / e]; l = 0; break; } p = q; l -= e; i += dir; } return { off: best, x: p[0], z: p[1], left: l };
};
export const trackAt = (v, o) => { const f = Math.min(23.999, Math.max(0, v * 24)), i = f | 0, t = f - i, a = TRACK[i], b = TRACK[i + 1], d = k => { const p = TRACK[Math.max(0, k - 1)], q = TRACK[Math.min(24, k + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }, m = d(i), n = d(i + 1), ux = m[0] + (n[0] - m[0]) * t, uz = m[1] + (n[1] - m[1]) * t; return [a[0] + (b[0] - a[0]) * t - uz * o, a[1] + (b[1] - a[1]) * t + ux * o]; };
export const track = (x, z) => { let d = 9; if (z > -4 || z < -23.6 || x < -108) return d; for (let i = 0; i < 24; i++) { const a = TRACK[i], b = TRACK[i + 1], ux = b[0] - a[0], uz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz))); d = Math.min(d, Math.hypot(x - a[0] - ux * k, z - a[1] - uz * k)); } return d; };
/** The top of the ground one stands on, road and all: one answer for every place, so roads that meet lie in one surface. */
export function surface(x, z) {
  const r = roadAt(x, z); let g = x > -106 ? 0 : ground(x, z); if (x < -119 && x > -137 && z > -8 && z < 1) { const t = tee(x, z); if (t < 1.8) g = mix(0.004 * lumps(x * 1.7, z * 1.7), g, ease(0.60, 1.75, t)); } if (!r || r.d > 3 || x > -102.5) return g;
  const L = r.p.L.id; let k = L === 'farm' ? ease(0, 3, r.s) : L === 'toll' ? ease(3, 9, r.s) * ease(0, 4, r.p.L.len - r.s) : 1; if (L === 'farm' && x < -119 && x > -137) k *= ease(3.5, 9, Math.abs(x - TEE.x)); if (x < -270) for (const h of HUBS) k *= ease(4.5, 10, Math.hypot(x - h[0], z - h[1]));
  return mix(r.y + camber(r.e, r.s) * k + (L === 'toll' ? 0.085 * ease(HALF - 0.12, HALF + 0.35, r.d) : 0), g, ease(HALF + 0.2, 3, r.d));
}
export function landY(x, z, tread) {
  const u = aloft(x, z); if (u === 1) return STAIR.top; if (u) { const k = (STAIR.z - z) / STAIR.go; return Math.max(0, STAIR.top * (1 - (tread ? Math.floor(k) + 1 : k + 0.5) / STAIR.n)); }
  if (x < -490 && (inInn(x, z) || onPorch(x, z))) return INN.y + 0.052; return surface(x, z);
}
/** The charcoal burner's clearing on the north side of the road in Hollow Wood, and the old cross a little before it. Plan: a along the road, b away from it. */
const BURN = [...road].filter(p => p.L.id === 'wood').reduce((a, b) => Math.abs(b.s - 128) < Math.abs(a.s - 128) ? b : a), spot = (a, b) => [BURN.x - BURN.tz * 8.6 + BURN.tx * a - BURN.tz * b, BURN.z + BURN.tx * 8.6 + BURN.tz * a + BURN.tx * b], put = (a, b, o) => { const [x, z] = spot(a, b); return { x, z, ...o }; }, BYAW = Math.atan2(BURN.tz, -BURN.tx); // BYAW: looking from there to the road
export const CLEARING = put(0, 0, { r: 7.5 }), MOUND = put(-0.2, 1.7, { r: 2.35, h: 1.62, leaks: [BYAW + 0.42, BYAW - 0.36, BYAW - 1.10], ladder: BYAW + 1.25 }), HUT = put(4.75, 2.6, { yaw: BYAW + 0.62, r: 1.60 }), HEAP = put(-3.7, -1.9, { r: 0.92, h: 0.46, stand: spot(-2.28, -2.525) }), PILE = put(-5.5, 1.9, { yaw: BYAW + 1.05 }), BLOCK = put(-5.6, -1.2), STAKE = put(-1.2, -2.35), HEARTH = put(2.7, -2.9, { seat: [...spot(3.55, -3.75), 0.75] });
export const CROSS = (() => { const p = road.filter(p => p.L.id === 'wood').reduce((a, b) => Math.abs(b.s - 111) < Math.abs(a.s - 111) ? b : a), e = -2.85; return { x: p.x - p.tz * e, z: p.z + p.tx * e, yaw: Math.atan2(-p.tz, p.tx) + 0.55, r: 0.85 }; })();
/** The path behind the houses from the yard to the bridge, for feet and hooves; and the open place where it, the road and the bridge meet. */
export const LANE = { x0: -102.2, x1: -98.7, gate: 44 }, PLACE = { x0: -104.4, z0: 69.7, x1: -95.4, z1: 82.3 };
/** Everything one can walk on besides the roads: [x0, z0, x1, z1] or a round [x, z, radius]. */
export const FIELDS = [[-104.8, -29.6, -95.4, 43.6], [INN.x, INN.z, INN.r], [ROOMS.x0 - 0.3, ROOMS.z0 - 0.3, INN.front + 0.6, ROOMS.z1 + 0.3], [MILL.x, MILL.z, MILL.r], [FORK[0] - 1.5, FORK[1] - 1, 6.2], [CLEARING.x, CLEARING.z, CLEARING.r], [LANE.x0, 42.9, LANE.x1, 74], [PLACE.x0, PLACE.z0, PLACE.x1, PLACE.z1]];
/** Things standing in the way: [x, z, radius]. */
export const POSTS = [[MILL.tx, MILL.tz, MILL.tr], [MOUND.x, MOUND.z, MOUND.r - 0.02], [HUT.x, HUT.z, HUT.r], [HEAP.x, HEAP.z, HEAP.r - 0.15], [HEARTH.x, HEARTH.z, 0.52], [HEARTH.seat[0], HEARTH.seat[1], 0.42], [BLOCK.x, BLOCK.z, 0.30], [STAKE.x, STAKE.z, 0.10], ...[-0.75, 0, 0.75].map(k => [PILE.x + Math.cos(PILE.yaw) * k, PILE.z - Math.sin(PILE.yaw) * k, 0.55]), [CROSS.x, CROSS.z, 0.72]];
const _n = [0, 0];
/** How far a point lies outside all one can walk on; less than nought within it. */
export function beyond(x, z, n = null) {
  let d = 1e9; for (const a of FIELDS) { if (a.length === 3) { const dx = x - a[0], dz = z - a[1], l = Math.hypot(dx, dz) || 1e-6; if (l - a[2] < d) { d = l - a[2]; if (n) { n[0] = dx / l; n[1] = dz / l; } } }
    else { const dx = Math.max(a[0] - x, x - a[2]), dz = Math.max(a[1] - z, z - a[3]); if (dx > 0 && dz > 0) { const l = Math.hypot(dx, dz); if (l < d) { d = l; if (n) { n[0] = Math.sign(x - (a[0] + a[2]) / 2) * dx / l; n[1] = Math.sign(z - (a[1] + a[3]) / 2) * dz / l; } } } else if (Math.max(dx, dz) < d) { d = Math.max(dx, dz); if (n) { if (dx > dz) { n[0] = x > (a[0] + a[2]) / 2 ? 1 : -1; n[1] = 0; } else { n[0] = 0; n[1] = z > (a[1] + a[3]) / 2 ? 1 : -1; } } } } }
  if (x < -119 && x > -137 && z < 0) { const t = mouth(x, z, _n); if (t < d) { d = t; if (n) { n[0] = _n[0]; n[1] = _n[1]; } } }
  const r = roadAt(x, z); if (r) { const v = r.d - r.w; if (v < d) { d = v; if (n) { const p = r.p, q = r.e >= 0 ? 1 : -1; if (r.d > 1e-4 && (r.i <= p.L.a + 1e-4 || r.i >= p.L.b - 1 - 1e-4)) { n[0] = -r.tz * q; n[1] = r.tx * q; } else { n[0] = -r.tz * q; n[1] = r.tx * q; } } } }
  return d;
}
const N = [0, 0];
/** Keep a circle on the road, and out of what stands on it. */
export function landKeep(p, r) {
  let hit = false; for (let k = 0; k < 3; k++) { const d = beyond(p.x, p.z, N) + r; if (d <= 1e-5 || N[0] > 0.9 && p.x > -97) break; /* that side is the backs of the houses, with walls and doorways of their own */ p.x -= N[0] * d; p.z -= N[1] * d; hit = true; }
  for (const o of POSTS) { const dx = p.x - o[0], dz = p.z - o[1], l = Math.hypot(dx, dz), m = o[2] + r; if (l < m) { p.x = o[0] + (l ? dx / l : 1) * m; p.z = o[1] + (l ? dz / l : 0) * m; hit = true; } }
  return hit;
}
/** Nothing on hooves or wheels goes in where the mound burns: it stays on the road, and one walks from there. */
export function rideKeep(p, r) {
  if (Math.hypot(p.x - CLEARING.x, p.z - CLEARING.z) > CLEARING.r + 4) return; const c = roadAt(p.x, p.z); if (!c) return; const d = c.d - c.w + r; if (d > 0) { const q = c.e >= 0 ? 1 : -1; p.x += c.tz * q * d; p.z -= c.tx * q * d; }
}
/** What keeps one on the road at a point of its edge. */
export function hem(x, z) {
  if (x > -106) return 'yard'; if (Math.hypot(x - SPAN.x, z - SPAN.z) < SPAN.half + 2.3) return 'bridge'; if (z > -5.8 && x > -137 && roadAt(x, z)?.p.L.id === 'toll' || z > 20 && x > -130) return 'rail'; if (x > -243) return z < -8 ? 'rail' : 'ditch';
  if (Math.hypot(x - INN.x, z - INN.z) < INN.r + 2.5) return x < INN.front + 1.4 && Math.abs(z + 10) < 6.6 ? 'inn' : x < -492.45 && z < -16 ? 'gate' : 'pale'; if (Math.hypot(x - MILL.x, z - MILL.z) < MILL.r + 2) return Math.hypot(x - MILL.tx, z - MILL.tz) < MILL.tr + 1.4 ? 'mill' : 'wall';
  if (wood(x, z) > 0.22) return 'thicket'; if (z < 40 && x < -462) return 'hedge'; return x > -276 ? 'rail' : 'wall';
}
export function landName(x, z) {
  if (inStable(x, z)) return 'The Stable'; if (inGarage(x, z)) return 'The Motor House';
  const u = aloft(x, z); if (u) return u === 1 ? 'The Moonlit Gallery' : 'The Yard Stair'; if (x > -106) return z > 68 ? 'Bridge Foot' : z > 45 ? 'The Back Way' : 'Behind the Houses'; if (z > -5 && x > -134) return 'The Toll Road'; const h = (o, r) => Math.hypot(x - o.x, z - o.z) < r;
  if (h(SPAN, 10)) return 'Willow Bridge'; if (h(INN, 17)) return 'The Last Lantern'; if (h(MILL, 18)) return 'Gallows Hill Mill'; if (Math.hypot(x - FORK[0], z - FORK[1]) < 9) return 'The Parting'; if (x > -196 && x < -174) return 'Lantern Farm'; if (x > -262) return 'The Night Road';
  if (h(CLEARING, 7.6)) return 'The Charcoal Burner’s Clearing'; if (h(CROSS, 5)) return 'The Wayfarer’s Cross'; if (wood(x, z) > 0.4) return 'Hollow Wood'; const r = roadAt(x, z); return r?.p.L.id === 'lane' ? 'Mill Lane' : r?.p.L.id === 'rise' ? 'The Hill Road' : 'The Night Road';
}
