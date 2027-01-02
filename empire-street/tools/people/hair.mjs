// Hair the way it is sculpted for an animated film: a few broad, tapering locks laid over the head, in the head's own millimetres.
import { bone, clamp, cloud, egg, join, mix, step } from './sdf.mjs';
import { SKULL as K, head } from './head.mjs';
const dome = head(0, false), TAU = Math.PI * 2, hash = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
/** Where a direction from the middle of the skull meets it: `side` round from the forehead (0) past the ear (1.57) to the nape (3.14), `up` from the brow line to the crown. */
export const scalp = (side, up, out = 0) => { const c = Math.cos(up), dx = Math.sin(side) * c, dy = Math.sin(up), dz = Math.cos(side) * c, k = 1 / Math.sqrt((dx / K.x) ** 2 + (dy / K.y) ** 2 + (dz / K.z) ** 2) + out; return [dx * k, K.up + dy * k, K.back + dz * k]; };
/** A set of locks: each is points `[x, y, z, half width, half thickness]` with the flat side turned to the head's middle. */
export function hairOf(locks, soft = 2.2) {
  const CELL = 26, FAR = 15, cells = new Map(), pieces = [];
  locks.forEach((points, which) => {
    const p = curve(points, points.length > 12 ? 2 : 4); let run = 0; const long = p.reduce((m, q, i) => m + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1], q[2] - p[i - 1][2]) : 0), 0);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 1e-3, tx = dx / l, ty = dy / l, tz = dz / l;
      // Out from the skull's middle, square to the lock; and across it.
      let ox = (a[0] + b[0]) / 2, oy = (a[1] + b[1]) / 2 - 25, oz = (a[2] + b[2]) / 2 + 7; const s = ox * tx + oy * ty + oz * tz; ox -= tx * s; oy -= ty * s; oz -= tz * s; const m = Math.hypot(ox, oy, oz) || 1; ox /= m; oy /= m; oz /= m;
      pieces.push({ which, a, l, t: [tx, ty, tz], o: [ox, oy, oz], s: [ty * oz - tz * oy, tz * ox - tx * oz, tx * oy - ty * ox], w0: a[3], w1: b[3], h0: a[4], h1: b[4], from: run / long, more: l / long, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r: l / 2 + Math.max(a[3], b[3]) }); run += l;
    }
  });
  const hit = [0, 0, 0], piece = (q, x, y, z) => {
    const px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2], u = px * q.t[0] + py * q.t[1] + pz * q.t[2], t = clamp(u / q.l, 0, 1), w = mix(q.w0, q.w1, t), h = mix(q.h0, q.h1, t), side = px * q.s[0] + py * q.s[1] + pz * q.s[2], up = px * q.o[0] + py * q.o[1] + pz * q.o[2], over = u - t * q.l, e = Math.sqrt((side / w) ** 2 + (up / h) ** 2);
    hit[0] = q.from + q.more * t; hit[1] = side; hit[2] = up; return e < 1 ? Math.max((e - 1) * h, Math.abs(over) - 0.5) : Math.hypot((e - 1) * Math.min(w, h * 1.6), over);
  };
  const around = (x, y, z) => {
    const i = Math.floor(x / CELL), j = Math.floor(y / CELL), k = Math.floor(z / CELL), key = (i + 64) * 16384 + (j + 64) * 128 + k + 64; let c = cells.get(key); if (c) return c;
    const cx = (i + 0.5) * CELL, cy = (j + 0.5) * CELL, cz = (k + 0.5) * CELL, reach = CELL * 0.867 + FAR; c = pieces.filter(q => Math.hypot(q.c[0] - cx, q.c[1] - cy, q.c[2] - cz) < reach + q.r); cells.set(key, c); return c;
  };
  const f = (x, y, z) => { let d = FAR, lock = 1e9, which = -1; for (const q of around(x, y, z)) { if (q.which !== which) { if (lock < d + soft) d = join(d, lock, soft); lock = 1e9; which = q.which; } const v = piece(q, x, y, z); if (v < lock) lock = v; } return lock < d + soft ? join(d, lock, soft) : d; };
  /** How far along the nearest lock (0 to 1), which strand across it, and how far out of its middle. */
  f.strand = (x, y, z) => { let d = 1e9, out = [0.5, 0, 0]; for (const q of around(x, y, z)) { const v = piece(q, x, y, z); if (v < d) { d = v; out = [hit[0], q.which * 7.31 + hit[1] / 9, hit[2] / q.h0]; } } return out; };
  return f;
}
export function curve(points, fine) {
  const q = [], n = points.length;
  for (let i = 0; i < n - 1; i++) { const a = points[Math.max(0, i - 1)], b = points[i], c = points[i + 1], d = points[Math.min(n - 1, i + 2)]; for (let j = 0; j < fine; j++) { const t = j / fine; q.push(b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } }
  q.push(points[n - 1]); return q;
}

// ---- the cuts -------------------------------------------------------------------------------
/** Everything the hair must stay outside of: the head, the neck and the shoulders with what is worn on them. */
const block = (x, y, z, open) => {
  const a = Math.abs(x); let d = dome(a, y, z); d = join(d, bone(a, y, z, 0, -34, -13, 0, -150, -21, 30, 34), 16); d = join(d, bone(a, y, z, 0, -147, -21, 92, -160, -15, 35, 33), 22);
  if (open) d = Math.min(d, egg(a, y + 25, z - 92, open, 88, 60));
  return d;
};
let seed = 1; const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; }, between = (a, b) => a + (b - a) * rnd();
/** Lets one lock go from `at` in the direction `go` and follows it as it lies on the head and falls. */
function lay(at, go, long, { lift = 6, fall = 0.05, wide = 12, thick = 5, open = 0, curl = 0, turn = 0, tip = 0.25, root = 0.75, pull, under = 0, end = -1e9 } = {}) {
  let [x, y, z] = at, [a, b, c] = go; const ds = 16, points = [], n = Math.max(3, Math.round(long / ds)), phase = rnd() * TAU, g = [0, 0, 0]; let l = Math.hypot(a, b, c); a /= l; b /= l; c /= l;
  for (let i = 0; i <= n; i++) {
    const t = i / n, w = wide * (t < 0.2 ? mix(root, 1, t / 0.2) : t > 0.55 ? mix(1, tip, ((t - 0.55) / 0.45) ** 1.6) : 1), h = thick * (t > 0.6 ? mix(1, 0.4, (t - 0.6) / 0.4) : 1), wave = curl * step(0.05, 0.4, t);
    points.push([x + wave * Math.cos(phase + i * turn), y, z + wave * Math.sin(phase + i * turn), w, h]); if (y < end) break;
    b -= fall; if (under && y < end + 46) { const m = Math.hypot(x, z + 14) || 1; a -= x / m * under; c -= (z + 14) / m * under; }
    if (pull) { const px = pull[0] - x, py = pull[1] - y, pz = pull[2] - z, m = Math.hypot(px, py, pz) || 1; if (m < 10) break; const k = pull[3] ?? 0.35; a += px / m * k; b += py / m * k; c += pz / m * k; }
    l = Math.hypot(a, b, c); a /= l; b /= l; c /= l; let nx = x + a * ds, ny = y + b * ds, nz = z + c * ds;
    const want = lift * Math.min(1, 0.35 + t * 2);
    for (let k = 0; k < 3; k++) { const d = block(nx, ny, nz, open), e = 1; g[0] = block(nx + e, ny, nz, open) - d; g[1] = block(nx, ny + e, nz, open) - d; g[2] = block(nx, ny, nz + e, open) - d; const m = Math.hypot(...g) || 1, over = want - d; if (over > 0) { nx += g[0] / m * over; ny += g[1] / m * over; nz += g[2] / m * over; } else if (-over > 0 && ny > 20 && !pull?.[4]) { nx += g[0] / m * over * 0.6; ny += g[1] / m * over * 0.6; nz += g[2] / m * over * 0.6; } }
    a = nx - x; b = ny - y; c = nz - z; l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l; x = nx; y = ny; z = nz;
  }
  return points;
}
const line = [[0, 63], [0.35, 61], [0.6, 54], [0.85, 42], [1.02, 20], [1.12, -8], [1.2, -20], [1.28, -14], [1.36, 10], [1.5, 24], [1.72, 22], [1.92, 4], [2.1, -26], [2.35, -48], [2.7, -57], [3.15, -58]];
/** How far a point on the head lies inside the hairline. */
export const hairline = (x, y, z) => { const s = Math.atan2(Math.abs(x), z - K.back); let i = 0; while (i < line.length - 2 && s > line[i + 1][0]) i++; const t = clamp((s - line[i][0]) / (line[i + 1][0] - line[i][0]), 0, 1); return y - mix(line[i][1], line[i + 1][1], t); };
/** Close-lying hair all over the scalp, `thick(x, y, z)` deep, running out at the hairline. */
const close = thick => (x, y, z) => { if (z > 112 || y < -84) return 40; const h = hairline(x, y, z); return dome(Math.abs(x), y, z) * 0.9 - mix(-7, thick(x, y, z), step(-7, 9, h)) + Math.max(0, -h - 12) * 0.5; };

const norm = v => { const l = Math.hypot(...v) || 1; return v.map(k => k / l); };
const crossed = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const round = u => Math.sqrt(Math.max(0.06, 1 - (2 * u - 1) ** 2)), laid = u => u < 0.88 ? u / 0.88 : (1 - u) / 0.12;
/** Hair brushed away from (or toward) one place on the head, `pole`, as `n` broad locks: each a rounded ridge, `deep` high, that lies a little `over` the next and ends in its own soft point at the hairline. */
function combed({ pole, turn = 0, n = 11, deep = 8, over = 4, thick, edge = 6, tip = 9, soft = 9, both = false, drop = () => 0, low = -88, wave = 0.55, uneven = 4 }) {
  const p = norm(pole), t1 = norm(crossed(Math.abs(p[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], p)), t2 = crossed(p, t1), out = [0, 0, 0, 0];
  const way = (x, y, z) => {
    if (both) x = Math.abs(x); const a = x / K.x, b = (y - K.up) / K.y, c = (z - K.back) / K.z, l = Math.hypot(a, b, c) || 1, s = Math.acos(clamp((a * p[0] + b * p[1] + c * p[2]) / l, -1, 1)), w = Math.atan2(a * t1[0] + b * t1[1] + c * t1[2], a * t2[0] + b * t2[1] + c * t2[2]) + turn * s;
    const A = (w / TAU + 3) * n + wave * (cloud(Math.cos(w) * 1.7 + 4, Math.sin(w) * 1.7 + 8, s * 0.9 + 2) * 2 - 1), i = Math.floor(A); out[0] = (i % n + n) % n; out[1] = A - i; out[2] = s; out[3] = step(0.06, 0.55, s) * step(3.1, 2.7, s); return out;
  };
  const f = (x, y, z) => {
    if (z > 162 || y < low - 20) return 40; const [i, u, , near] = way(x, y, z), h = hairline(x, y, z) + drop(x, y, z) + edge * (hash(i) * 2 - 1) - tip * ((2 * u - 1) ** 2 - 0.4), T = thick(x, y, z);
    const t = T + near * Math.min(1, T / 14) * (over * (laid(u) - 0.5) + uneven * (hash(i + 31) - 0.5) - Math.min(deep, T * 0.5) * (1 - round(u)));
    return dome(Math.abs(x), y, z) * 0.9 - mix(-7, t, step(-6, soft, h)) + Math.max(0, -h - 12) * 0.5;
  };
  f.strand = (x, y, z) => { const [i, u, s] = way(x, y, z); return [clamp(s / 2.6, 0, 1), i * 3.7 + u * 1.6, round(u) * 1.9 - 0.9]; };
  return f;
}
/** A tail of hair as a tapering roll of `n` rounded strands along points `[x, y, z, r]`, `twist` turns to a point. */
export function rope(points, { n = 6, deep = 0.3, flat = 0.85, twist = 0.05 } = {}, fine = 1) {
  const q = curve(points, 3), m = q.length - 1, per = Math.max(2, Math.round(4 * fine)), around = n * per, pos = [], tri = [], hair = []; let side = [1, 0, 0];
  for (let j = 0; j <= m; j++) { const c = q[j], a = q[Math.max(0, j - 1)], b = q[Math.min(m, j + 1)], d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), lean = side[0] * d[0] + side[1] * d[1] + side[2] * d[2], s = norm([side[0] - d[0] * lean, side[1] - d[1] * lean, side[2] - d[2] * lean]), u = crossed(d, s); side = s; for (let i = 0; i < around; i++) { const w = (i / around + j * twist / 3) * TAU, k = i % per / per, g = 1 - round(k), r = Math.max(0.4, c[3] * (1 - deep * g)), e = Math.sin(w) * r * flat; pos.push(c[0] + s[0] * Math.cos(w) * r + u[0] * e, c[1] + s[1] * Math.cos(w) * r + u[1] * e, c[2] + s[2] * Math.cos(w) * r + u[2] * e); hair.push(j / m, Math.floor(i / per) * 2.3 + points[0][0], 1 - 1.6 * g); } }
  for (let j = 0; j < m; j++) for (let i = 0; i < around; i++) { const a = j * around + i, b = j * around + (i + 1) % around, c = a + around, d = b + around; tri.push(a, b, c, b, d, c); }
  return { pos: new Float32Array(pos), tri: new Uint32Array(tri), hair: new Float32Array(hair) };
}

export const CUTS = {
  /** Thick and a little unruly, swept from the crown to one side over the forehead. */
  short() {
    const thick = (x, y, z) => mix(7.5, 21, step(0, 86, y)) + 8 * step(10, 82, z) * step(48, 96, y) - 4 * step(-14, -66, y);
    return { base: combed({ pole: [0.22, 0.8, -0.52], turn: 0.7, n: 13, deep: 10, over: 5, thick, edge: 6, tip: 11, soft: 10, drop: (x, y, z) => step(34, 86, z) * (7 + 11 * step(-34, 44, x)) }) };
  },
  /** Close at the sides, with a tall soft wave brushed up and back from the forehead. */
  quiff() {
    const thick = (x, y, z) => mix(5.5, 17, step(32, 84, y)) + 27 * step(44, 82, y) * step(-40, 60, z) * (1 - 0.35 * (x / 62) ** 2);
    return { base: combed({ pole: [0.14, -0.36, 1], turn: -0.16, n: 15, deep: 10, over: 5, thick, edge: 3, tip: 4, soft: 7 }) };
  },
  /** To the chin and turned under, from a parting on one side. */
  bob() {
    seed = 5; const locks = [];
    for (const side of [1, -1]) for (let layer = 0; layer < 2; layer++) for (let i = 0; i < 7; i++) {
      const u = (i + layer * 0.5) / 6.5, z = mix(66, -76, u), x = 16 - 13 * u, at = drop(x, z, 3), back = step(0.45, 1, u);
      locks.push(lay(at, [side * (1 - back * 0.55), 0.12, mix(0.34, -0.75, u)], 430, { lift: 8 + layer * 8, fall: 0.05 + 0.02 * layer, wide: between(18, 23), thick: 9.5, open: 63 + between(0, 3), end: between(-98, -88) + 5 * u, tip: 0.45, under: 0.3 }));
    }
    for (let i = 0; i < 8; i++) { const s = mix(2.15, 4.13, i / 7); locks.push(lay(scalp(s, 1.0, 4), [Math.sin(s), 0, Math.cos(s)], 430, { lift: 15, fall: 0.07, wide: 22, thick: 9.5, end: between(-98, -90), tip: 0.5, under: 0.3 })); }
    return { locks, base: close(() => 8) };
  },
  /** Drawn back into a full tail. */
  ponytail() {
    const at = [0, 58, -106];
    return { base: combed({ pole: [0, 0.27, -1], n: 17, deep: 5, over: 3, thick: (x, y, z) => 10 + 6 * step(40, 104, y) - 2 * step(20, 80, z), edge: 2, tip: 3, soft: 9, uneven: 2 }), tail: at, ropes: fine => [rope([[0, 57, -98, 15], [0, 59, -110, 13], [0, 60, -121, 14]], { n: 8, deep: 0.1, flat: 1, twist: 0 }, fine), rope([[0, 60, -115, 11], [1, 64, -138, 26], [4, 46, -168, 33], [6, 0, -181, 34], [6, -54, -171, 31], [4, -104, -158, 23], [1, -142, -152, 11], [0, -164, -158, 1]], { n: 7, deep: 0.42, flat: 0.78, twist: 0.1 }, fine)] };
  },
  /** Drawn up into a big soft knot. */
  bun() {
    const at = [0, 116, -56], coil = (r0, r1, z0, wide, from) => { const p = []; for (let k = 0; k <= 9; k++) { const a = from + k * 0.75, r = mix(r0, r1, k / 9), x = Math.cos(a) * r, y = Math.sin(a) * r, e = z0 + 3 * k / 9; p.push([at[0] + x, at[1] + y * 0.72 + e * 0.7, at[2] + y * 0.7 - e * 0.72, wide * (0.5 + 0.5 * Math.sin(Math.PI * k / 9))]); } return p; };
    return { base: combed({ pole: [0, 0.8, -0.56], n: 17, deep: 5, over: 3, thick: (x, y, z) => 10 + 4 * step(40, 104, y) - 2 * step(20, 80, z), edge: 2, tip: 3, soft: 9, uneven: 2 }), ropes: fine => [rope(coil(23, 22, 2, 18, 0), { n: 5, deep: 0.3, flat: 1 }, fine), rope(coil(21, 18, 18, 17, 2.6), { n: 5, deep: 0.3, flat: 1 }, fine), rope(coil(11, 4, 30, 16, 4.6), { n: 5, deep: 0.3, flat: 1 }, fine)] };
  },
  /** A round cloud of big soft curls. */
  curly() {
    const curls = [], n = 150;
    for (let i = 0; i < n; i++) {
      const up = 1 - 2 * (i + 0.5) / n, w = i * 2.399963, r = Math.sqrt(1 - up * up), dx = r * Math.sin(w), dz = r * Math.cos(w); let l = 60; for (let q = 0; q < 14; q++) l += 0.9 * (0 - dome(Math.abs(dx * l), K.up + up * l, K.back + dz * l));
      const p = [dx * l, K.up + up * l, K.back + dz * l], h = hairline(...p); if (h < 3 || (p[1] < -30 && p[2] > 0)) continue; const size = mix(13, 19.5, step(0, 60, h)) * (0.88 + 0.26 * hash(i + 3)), out = 4 + 10 * step(6, 70, h) * step(-60, 40, p[1]); curls.push([dx * (l + out), K.up + up * (l + out), K.back + dz * (l + out), size, hash(i) * TAU, hash(i + 77)]);
    }
    const near = (x, y, z) => { let d = 1e3, at = 0; for (let i = 0; i < curls.length; i++) { const c = curls[i], q = Math.hypot(x - c[0], y - c[1], z - c[2]) - c[3]; if (q < d) { d = q; at = i; } } return [d, at]; };
    const f = (x, y, z) => { if (z > 162 || y < -90) return 40; const h = hairline(x, y, z), under = dome(Math.abs(x), y, z) * 0.9 - mix(-7, 9, step(-4, 16, h)) + Math.max(0, -h - 12) * 0.5; let d = 1e3; for (const c of curls) { const q = Math.hypot(x - c[0], y - c[1], z - c[2]) - c[3]; if (q < 24) { const a = Math.atan2(y - c[1], (x - c[0]) * Math.cos(c[4]) + (z - c[2]) * Math.sin(c[4])); d = join(d, q - 1.5 * Math.sin(a * 2 + (q + c[3]) * 0.36 + c[4]), 3.2); } else d = Math.min(d, q); } return join(d, under, 5); };
    f.strand = (x, y, z) => { const [, i] = near(x, y, z), c = curls[i], a = Math.atan2(y - c[1], (x - c[0]) * Math.cos(c[4]) + (z - c[2]) * Math.sin(c[4])); return [0.5, i * 3.7, Math.sin(a * 2 + c[3] * 0.36 + c[4]) * 0.8]; };
    return { base: f };
  },
  /** Two thick plaits in front of the shoulders. */
  plaits() {
    const plait = (side, fine) => { const out = []; for (let strand = 0; strand < 3; strand++) { const p = []; for (let k = 0; k <= 20; k++) { const a = k * 0.72 + strand * TAU / 3, t = k / 20; p.push([side * mix(76, 84, step(0, 0.35, t)) + Math.sin(a) * 9, -46 - k * 7.6, mix(-14, 50, step(0.02, 0.6, t)) + Math.sin(a * 2) * 6, 12.5 * (1 - 0.28 * t)]); } out.push(rope(p, { n: 4, deep: 0.22, flat: 0.85, twist: 0 }, fine * 0.75)); } out.push(rope([[side * 84, -194, 50, 9], [side * 84, -210, 51, 14], [side * 84, -232, 51, 11], [side * 84, -250, 49, 1]], { n: 5, deep: 0.35 }, fine)); return out; };
    return { base: combed({ pole: [0.8, -0.72, -0.1], both: true, n: 17, deep: 5, over: 3, thick: (x, y) => 10.5 + 4 * step(40, 104, y) - 7 * Math.exp(-((x / 7) ** 2)) * step(20, 60, y), edge: 2, tip: 3, soft: 9, uneven: 2, drop: (x, y, z) => 10 * step(-40, 30, y) * step(10, 60, Math.abs(x)) * step(-40, 0, z) }), ropes: fine => [...plait(1, fine), ...plait(-1, fine)] };
  }
};
/** The top of the head straight over (x, z). */
function drop(x, z, out) { const c = z - K.back, q = 1 - (x / K.x) ** 2 - (c / K.z) ** 2; if (q > 0.02) { const y = Math.sqrt(q) * K.y, m = Math.hypot(x / K.x ** 2, y / K.y ** 2, c / K.z ** 2); return [x + x / K.x ** 2 / m * out, K.up + y + y / K.y ** 2 / m * out, z + c / K.z ** 2 / m * out]; } return scalp(Math.atan2(x, c), 0.45, out); }
/** One cut as a solid: `f(x, y, z)`, with `f.strand` for the way the hairs run, and `f.ropes(fine)` for what hangs loose as finished pieces. */
export function cut(name) {
  const c = CUTS[name](); if (!c.locks) { c.base.tail = c.tail; c.base.ropes = c.ropes; return c.base; }
  const h = hairOf(c.locks), f = (x, y, z) => { const b = c.base(x, y, z); return b > 40 ? Math.min(b, h(x, y, z)) : join(b, h(x, y, z), 3); }; f.strand = h.strand; return f;
}
export const HAIR_BOX = [-132, -126, -152, 132, 172, 166];
