// Phase 04: the bookcase's second shelf, the washing and shoes, and the balcony. Fetched last. Like floor.js: one description for picture and physics.
export function layout({ boxPts, DOOR, FLOOR: F, free, put, YARD }, L) {
const { sin, cos, abs, max, min, exp, sqrt, PI, hypot } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const { add, board, box, curve, cyl, round, stage } = L.kit, from = stage(3), S0 = L.S0;
const seeded = q => () => (q = q * 16807 % 2147483647) / 2147483647;
// Soft or loose ground: a height over a rectangle. slope: how much a step sideways may change it, so that the distance never overshoots
const mound = (name, look, x, z, a, c, top, slope, o) => { const s = { a, c, sdf(s, X, y, Z) { const d = max(abs(X) - a, abs(Z) - c) + 0.2, h = top(X + x, Z + z), v = (h > 0.02 ? y - h : y + 0.6) * slope + 0.2; return hypot(max(d, 0), max(v, 0)) + min(max(d, v), 0) - 0.2; } };
  const p = add(put(name, s, x, F, z, { mu: o.mu, name, reach: hypot(a, c) + 10 }), look); p.ext = [a, o.h, c]; p.top = o.h; p.drag = o.drag; return p; };

// ---- the bookcase: a drawing board pulled out of each half of the shelf, a bridge past the upright, a ramp at either end
const LEDGE = { x: -137, a: 20, t: 1.2, top: S0 + 1.2, way: -124.6 };
box('drawing board', 'ply', LEDGE.x, LEDGE.top, 150, LEDGE.a, LEDGE.t - 0.01, 35, { r: 0.2, mu: 0.88 }); box('drawing board', 'ply', LEDGE.x, LEDGE.top, 74, LEDGE.a, LEDGE.t - 0.01, 34, { r: 0.2, mu: 0.88 });
box('bridge', 'oak', LEDGE.way, LEDGE.top + 1.02, 111.5, 7.7, 1.0, 19, { r: 0.15, mu: 0.88 });
board('ramp', 'pine', LEDGE.way, 185, -PI / 2, LEDGE.top, F, 88, 7.8, 1.2, { mu: 0.95 }); board('ramp', 'oak', LEDGE.way, 40, PI / 2, LEDGE.top, F, 80, 7.8, 1.2, { mu: 0.95 });
box('shelf stack', { book: 0x24434a, title: 0 }, -149, S0 + 1.2 + 3.6, 176, 8.6, 3.58, 6.6, { r: 0.12, mu: 0.88 }); box('shelf stack', { book: 0xb98a2f, title: 1 }, -148.6, S0 + 1.2 + 6.6, 176.2, 8, 2.98, 6, { r: 0.12, mu: 0.88, yaw: 0.06 });
// paperbacks standing in a row, waiting to be knocked over
const COVERS = [0xc4562b, 0x2f5a5c, 0xe0d6c0, 0x33506e, 0xd8a33c];
COVERS.forEach((col, i) => { const a = 5.4, b = 8.6 - (i % 3) * 0.5, c = 1.4, m = 78, y = LEDGE.top + b + 0.004, z = 64 + i * 6.4, p = add(put('box', { a, b, c, r: 0.08 }, -146, y, z, { yaw: 0, mu: 0.8, name: 'paperback', reach: hypot(a, b, c) + 0.02 }), { novel: i, col }); const P = boxPts(a, b, c); free(p, m, [m / 3 * (b * b + c * c), m / 3 * (a * a + c * c), m / 3 * (a * a + b * b)], [0, 0, 0], P, 0.5); });

// ---- a washing basket on its side, and what fell out of it
const BASKET = { x: -47, z: 287, r: 19, t: 0.55, l: 24, y: F + 19.56 };
{ const s = { sdf(s, x, y, z) { const q = hypot(x, y), a = max(abs(q - BASKET.r) - BASKET.t + 0.15, abs(z) - BASKET.l + 0.15), b = max(q - BASKET.r, abs(z - BASKET.l + 0.7) - 0.55); return min(a - 0.15, b); } };
  add(put('basket', s, BASKET.x, BASKET.y, BASKET.z, { mu: 0.7, name: 'basket', reach: hypot(20, 24.5) }), 'basket').ext = [19.6, 19.6, 24.1]; }
const CLOTH = { x: -47, z: 240, a: 25, c: 36, h: 9.5 }, FOLDS = [[-52, 216, 0.5, 2.0, 3.4], [-40, 226, -0.7, 2.2, 3.8], [-56, 233, -0.25, 2.6, 4.2], [-44, 243, 0.35, 2.8, 4.4], [-52, 253, -0.5, 3.0, 3.6]];
// A height worked out once on a fine grid: the tyres ask for it thousands of times a frame
const gridded = (h, x, z, a, c, d = 0.5) => { const nx = Math.ceil(2 * a / d) + 1, nz = Math.ceil(2 * c / d) + 1, G = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) G[j * nx + i] = h(x - a + i * d, z - c + j * d);
  return (X, Z) => { const u = (X - x + a) / d, v = (Z - z + c) / d; if (!(u >= 0 && v >= 0 && u < nx - 1 && v < nz - 1)) return 0; const i = u | 0, j = v | 0, p = u - i, q = v - j, k = j * nx + i; return (G[k] * (1 - p) + G[k + 1] * p) * (1 - q) + (G[k + nx] * (1 - p) + G[k + nx + 1] * p) * q; }; };
const clothTop = gridded((x, z) => {
  const u = (x - CLOTH.x) / 22, v = (z - 243) / 33, t = Math.atan2(v, u), e = 1 - hypot(u, v) * (1.06 + 0.07 * sin(t * 3 + 1) + 0.05 * sin(t * 7)); if (e <= 0) return 0;
  let h = 0.9 + 3.2 * exp(-((x + 47) ** 2 / 220 + (z - 256) ** 2 / 260)); for (const [X, Z, r, w, H] of FOLDS) { const c = cos(r), s = sin(r), p = (x - X) * c + (z - Z) * s, q = -(x - X) * s + (z - Z) * c + 1.2 * sin(p * 0.22 + X); h += H * exp(-q * q / (2 * w * w) - p * p / 160); }
  h += 0.22 * sin(x * 0.55 + z * 0.2) * sin(z * 0.45 - x * 0.12); return max(0, h) * sqrt(min(1, e * 4.5)) + 0.02;
}, CLOTH.x, CLOTH.z, CLOTH.a, CLOTH.c);
mound('washing', { cloth: 1 }, CLOTH.x, CLOTH.z, CLOTH.a, CLOTH.c, clothTop, 0.55, { mu: 1.0, drag: 0.7, h: CLOTH.h });
for (const [i, x, z, r] of [[0, -78, 238, 3.3], [1, -84, 262, 3.0], [2, -98, 214, 3.4]]) round('sock', r, 9, x, z, { sock: i, hollow: 1 }, 0.9);

// ---- shoes: a flat sole under rounded sections, wide at the ball of the foot, high at the heel
const smooth = t => t * t * (3 - 2 * t), along = (T, x) => { let i = 1; while (i < T.length - 1 && T[i][0] < x) i++; const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * smooth(clamp((x - a) / (b - a), 0, 1)); };
const WIDE = [[-14.5, 3.5], [-9, 3.9], [-3, 3.6], [7, 5.0], [14.5, 4.5]], HIGH = [[-14.5, 10.4], [-9, 9.8], [-4.5, 9.9], [3.5, 7.2], [9.5, 5.2], [14.5, 4.6]];
const shoeAt = x => { const u = min(1, abs(x) / 14.5), k = Math.pow(max(0, 1 - Math.pow(u, 7)), 1 / 2.6), lean = (x > 0 ? 0.35 : 0.72); return { w: max(0.05, along(WIDE, x) * k), h: max(0.05, along(HIGH, x) * (lean + (1 - lean) * k)) }; };
const shoeSdf = (s, x, y, z) => { const X = clamp(x, -14.35, 14.35), { w, h } = shoeAt(X), f = (Math.cbrt(abs(z / w) ** 3 + (max(y, 0) / h) ** 3) - 1) * min(w, h) * 0.8, e = abs(x) - 14.42, d = max(f, -y); return e > 0 ? hypot(e, max(d, 0)) : max(d, e); };
const SHOES = [[-108, 306, 1.35, 1], [-94, 309, 1.72, -1]].map(([x, z, yaw, side]) => { const p = add(put('shoe', { sdf: shoeSdf, side }, x, F, z, { yaw, mu: 0.8, name: 'shoe', reach: 18.2 }), { shoe: side }); return p; });
const BOXED = { x: -132, z: 314, a: 11, h: 11.5, c: 13 }; box('shoebox', 'carton', BOXED.x, F + BOXED.h, BOXED.z, BOXED.a, BOXED.h, BOXED.c, { r: 0.15, mu: 0.85 });
box('door mat', 'coir', -146.6, F + 1.4, 262, 11, 1.38, 29, { r: 0.3, mu: 1.0 }).drag = 0.35;

// ---- the balcony
box('sill', 'zinc', (DOOR.x0 + DOOR.x1) / 2, F + 1.5, -63.6, 23.4, 1.5, 6.3, { r: 0.6, mu: 0.6 });
const PUDDLE = { x: 150, z: -93, r: 16 }; cyl('puddle', { wet: 1 }, PUDDLE.x, F + 0.025, PUDDLE.z, PUDDLE.r, 0.05, 0.24);
// gravel, with boulders bedded in it
const BED = { x: 160, z: -160, a: 47, c: 29 }, bedTop = gridded((x, z) => { const u = (x - BED.x) / 45, v = (z - BED.z) / 27, e = 1 - (u ** 4 + v ** 4) ** 0.25 * (1.04 + 0.04 * sin(x * 0.21 + z * 0.13)); return e <= 0 ? 0 : 0.02 + sqrt(min(1, e * 3)) * (1.5 + 1.1 * sin(x * 0.12 + 1) * sin(z * 0.15) + 4.4 * exp(-((x - 172) ** 2) / 900 - ((z + 162) ** 2) / 260) + 0.16 * sin(x * 1.1 + z * 0.4) * sin(z * 1.3)); }, BED.x, BED.z, BED.a, BED.c);
mound('gravel', { gravel: 1 }, BED.x, BED.z, BED.a, BED.c, bedTop, 0.7, { mu: 0.85, drag: 0.45, h: 6 });
const rocks = [[186, -158, 8.5, 9.5, 8, 0.3], [184, -171, 7, 7, 7.5, 1.1], [173, -153, 7.5, 8.2, 7, 2.0], [172, -167, 8, 8, 7.5, 0.7], [160, -158, 8.5, 8, 8, 1.7], [160, -172, 7, 6, 6.5, 2.6], [148, -152, 7, 6.6, 6.5, 0.1], [147, -165, 8, 7.4, 7, 2.2], [134, -157, 7, 4.6, 7, 1.3], [134, -171, 5.5, 4.4, 5.5, 0.5], [121, -151, 5, 3.6, 5, 2.9], [170, -140, 5, 4, 5, 0.9], [140, -142, 4.5, 3.8, 5, 1.9], [189, -167.5, 5, 9, 6, 1.4], [179.5, -163.5, 6, 8.5, 6, 0.4], [153, -164, 5.5, 7, 6, 2.4]].map(([x, z, a, b, c, yaw], i) => {
  const R = seeded(31 + i * 17), P = []; for (let k = 0; k < 15; k++) { const y = k < 3 ? 0.9 - k * 0.06 : 1 - (k + 0.5) / 7.5, t = k * 2.39996 + R() * 0.7, q = sqrt(max(0, 1 - y * y)), n = [cos(t) * q / a, y / b, sin(t) * q / c], l = hypot(...n); P.push([n[0] / l, n[1] / l, n[2] / l, (0.84 + 0.16 * R()) / l]); }
  const s = { P, sdf(s, x, y, z) { let d = -99; for (const p of P) { const e = p[0] * x + p[1] * y + p[2] * z - p[3]; if (e > d) d = e; } return d; } };
  return add(put('rock', s, x, F + b * 0.42, z, { yaw, mu: 1.0, name: 'rock', reach: max(a, b, c) * 1.32 }), { rock: i }); });
// bricks with a paving slab across them to turn on, a board up to it, and the rocks go on from there
const BRICKS = { x: 209, z: -159, a: 14, top: F + 13 }; for (const s of [-1, 1]) for (const e of [-1, 1]) box('brick', { brick: s }, BRICKS.x + s * 8, BRICKS.top - 3.02, BRICKS.z + e * 6.2, 5.1, 9.96, 5.9, { r: 0.25, mu: 0.95 });
box('paving slab', { slab: 1 }, BRICKS.x, BRICKS.top, BRICKS.z, BRICKS.a, 3, BRICKS.a, { r: 0.35, mu: 0.95 });
board('garden board', 'grey', BRICKS.x + 5, BRICKS.z + BRICKS.a, -PI / 2, BRICKS.top, F, 44, 8, 1.3, { mu: 0.95 });
// terracotta: a cone with a rim, filled with earth
const pots = [[222, -188.4, 9.5, 12.5, 25], [109, -188, 8, 10.4, 21], [105, -141, 6.4, 8.2, 16.5]].map(([x, z, r0, r1, h], i) => { const q = (r1 - r0) / h, k = 1 / sqrt(1 + q * q); return add(put('pot', { sdf: (s, X, y, Z) => max((hypot(X, Z) - r0 - q * y) * k, y - h, -y), r0, r1, h }, x, F, z, { mu: 0.8, name: 'planter', reach: hypot(r1, h) + 0.1 }), { planter: i }); });
// a hose, coiled and then trailing away to the tap
const HOSE = { r: 0.95 }; { const k = [], y = F + 0.95; for (let i = 0; i <= 26; i++) { const a = i / 13 * 2 * PI, q = 14.6 - i * 0.165; k.push([120 + cos(a) * q, y, -112 - sin(a) * q]); } k.reverse(); k.push([134, y, -106], [128, y, -90], [112, y, -84], [103, y + 0.6, -90], [100, F + 9, -92], [98.6, F + 20, -92]);
  HOSE.p = curve(k, 3); for (let i = 0; i < HOSE.p.length - 1; i++) L.kit.bar('hose', null, HOSE.p[i], HOSE.p[i + 1], HOSE.r, 0.85); }
for (const [x, z, r, i] of [[190, -100, 1.5, 0], [176, -118, 1.2, 1], [194, -128, 1.7, 2], [140, -126, 1.3, 3], [152, -120, 1.6, 4], [216, -92, 1.3, 5]]) round('pebble', r, 11 * r, x, z, { pebble: i }, 0.7);

const placed = L.placed.slice(from); stage(2);
return { placed, LEDGE, BASKET, CLOTH, clothTop, SHOES, shoeAt, BOXED, PUDDLE, BED, bedTop, rocks, BRICKS, pots, HOSE, YARD, tall: placed.filter(p => !p.free && /drawing|bridge|ramp|garden board|paving|basket|shoe|rock|brick|planter|washing/.test(p.name)) };
}
