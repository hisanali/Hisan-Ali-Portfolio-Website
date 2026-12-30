// Hair as many tapering locks laid over the skull, in the head's own millimetres.
import { bone, clamp, cloud, egg, join, mix, speck, step } from './sdf.mjs';
/** Where a direction from the middle of the skull meets it: `side` round from the forehead (0) past the ear (1.57) to the nape (3.14), `up` from the brow line to the crown. */
export const scalp = (side, up, out = 0) => { const c = Math.cos(up), dx = Math.sin(side) * c, dy = Math.sin(up), dz = Math.cos(side) * c, k = 1 / Math.sqrt((dx / 72.5) ** 2 + (dy / 75.5) ** 2 + (dz / 93.5) ** 2) + out; return [dx * k, 33 + dy * k, -7 + dz * k]; };
/** A set of locks: each is points `[x, y, z, half width, half thickness]` with the flat side turned to the head's middle. */
export function hairOf(locks, soft = 2.2) {
  const CELL = 22, FAR = 13, cells = new Map(), pieces = [];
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
const TAU = Math.PI * 2;
/** Everything the hair must stay outside of: the skull, the face, the neck and the shoulders. */
const block = (x, y, z, open) => {
  const a = Math.abs(x); let d = egg(a, y - 33, z + 7, 73, 76, 94);
  d = join(d, egg(a, y + 40, z - 24, 63, 68, 66), 20); d = join(d, bone(a, y, z, 0, -40, -22, 0, -150, -34, 46, 50), 20); d = join(d, bone(a, y, z, 0, -178, -34, 130, -196, -26, 46, 44), 30);
  if (open) d = Math.min(d, egg(a, y + 22, z - 88, open, 88, 60));
  return d;
};
let seed = 1; const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; }, between = (a, b) => a + (b - a) * rnd();
/** Lets one lock go from `at` in the direction `go` and follows it as it lies on the head and falls. */
function lay(at, go, long, { lift = 6, fall = 0.05, wide = 12, thick = 5, open = 0, curl = 0, turn = 0, tip = 0.25, root = 0.75, pull, end = -1e9 } = {}) {
  let [x, y, z] = at, [a, b, c] = go; const ds = 9, points = [], n = Math.max(3, Math.round(long / ds)), phase = rnd() * TAU, g = [0, 0, 0]; let l = Math.hypot(a, b, c); a /= l; b /= l; c /= l;
  for (let i = 0; i <= n; i++) {
    const t = i / n, w = wide * (t < 0.2 ? mix(root, 1, t / 0.2) : t > 0.55 ? mix(1, tip, ((t - 0.55) / 0.45) ** 1.6) : 1), h = thick * (t > 0.6 ? mix(1, 0.4, (t - 0.6) / 0.4) : 1), wave = curl * step(0.05, 0.4, t);
    points.push([x + wave * Math.cos(phase + i * turn), y, z + wave * Math.sin(phase + i * turn), w, h]); if (y < end) break;
    b -= fall; if (pull) { const px = pull[0] - x, py = pull[1] - y, pz = pull[2] - z, m = Math.hypot(px, py, pz) || 1; if (m < 10) break; const k = pull[3] ?? 0.35; a += px / m * k; b += py / m * k; c += pz / m * k; }
    l = Math.hypot(a, b, c); a /= l; b /= l; c /= l; let nx = x + a * ds, ny = y + b * ds, nz = z + c * ds;
    const want = lift * Math.min(1, 0.35 + t * 2);
    for (let k = 0; k < 3; k++) { const d = block(nx, ny, nz, open), e = 1; g[0] = block(nx + e, ny, nz, open) - d; g[1] = block(nx, ny + e, nz, open) - d; g[2] = block(nx, ny, nz + e, open) - d; const m = Math.hypot(...g) || 1, over = want - d; if (over > 0) { nx += g[0] / m * over; ny += g[1] / m * over; nz += g[2] / m * over; } else if (-over > 0 && ny > 20 && !pull?.[4]) { nx += g[0] / m * over * 0.6; ny += g[1] / m * over * 0.6; nz += g[2] / m * over * 0.6; } }
    a = nx - x; b = ny - y; c = nz - z; l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l; x = nx; y = ny; z = nz;
  }
  return points;
}
const line = [[0, 63], [0.35, 61], [0.6, 54], [0.85, 42], [1.02, 20], [1.12, -8], [1.2, -20], [1.28, -14], [1.36, 10], [1.5, 24], [1.72, 22], [1.92, 4], [2.1, -26], [2.35, -48], [2.7, -57], [3.15, -58]];
/** How far a point on the head lies inside the hairline. */
export const hairline = (x, y, z) => { const s = Math.atan2(Math.abs(x), z + 7); let i = 0; while (i < line.length - 2 && s > line[i + 1][0]) i++; const t = clamp((s - line[i][0]) / (line[i + 1][0] - line[i][0]), 0, 1); return y - mix(line[i][1], line[i + 1][1], t); };
/** Close-lying hair all over the scalp, `thick(x, y, z)` deep, running out at the hairline. */
const close = thick => (x, y, z) => { if (z > 100 || y < -80) return 40; const h = hairline(x, y, z); return egg(Math.abs(x), y - 33, z + 7, 72.5 - 7 * step(30, 95, z), 75.5, 93.5) * 0.9 - mix(-7, thick(x, y, z), step(-7, 9, h)) + Math.max(0, -h - 12) * 0.5; };

const crossed = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Hair brushed away from (or toward) one place on the head, `pole`: a volume `thick(x, y, z)` deep with grooves along the hairs, and a broken edge at the hairline. */
function combed({ pole, turn = 0, n = 17, deep = 5, thick, edge = 5, soft = 10, both = false, drop = () => 0, low = -84 }) {
  const p = norm(pole), t1 = norm(crossed(Math.abs(p[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], p)), t2 = crossed(p, t1), r = n / 6.28, out = [0, 0];
  const way = (x, y, z) => { if (both) x = Math.abs(x); const a = x / 72.5, b = (y - 33) / 75.5, c = (z + 7) / 93.5, l = Math.hypot(a, b, c) || 1, s = Math.acos(clamp((a * p[0] + b * p[1] + c * p[2]) / l, -1, 1)); out[1] = s; out[0] = Math.atan2(a * t1[0] + b * t1[1] + c * t1[2], a * t2[0] + b * t2[1] + c * t2[2]) + turn * s; return out; };
  const groove = (a, s, k, seed) => Math.pow(1 - Math.abs(cloud(Math.cos(a) * r * k + 20, Math.sin(a) * r * k + 40, s * 0.62 + seed) * 2 - 1), 2);
  const f = (x, y, z) => {
    if (z > 118 || y < low - 20) return 40; const [a, s] = way(x, y, z), near = step(0.08, 0.6, s) * step(3.1, 2.7, s), g = (groove(a, s, 1, 3) + 0.5 * groove(a, s, 2.4, 9)) * near, h = hairline(x, y, z) + drop(x, y, z) + edge * (cloud(Math.cos(a) * r * 1.9 + 7, Math.sin(a) * r * 1.9 + 70, 5) * 2 - 1);
    return egg(Math.abs(x), y - 33, z + 7, 72.5 - 7 * step(30, 95, z), 75.5, 93.5) * 0.9 - mix(-7, (t => t - Math.min(deep, t * 0.42) * g)(thick(x, y, z)), step(-6, soft, h)) + Math.max(0, -h - 12) * 0.5;
  };
  f.strand = (x, y, z) => { const [a, s] = way(x, y, z); return [clamp(s / 2.6, 0, 1), a * 9.3, 1 - clamp(groove(a, s, 1, 3) + 0.4 * groove(a, s, 2.4, 9), 0, 1) * 1.4]; };
  return f;
}
/** A tail of hair as a grooved, tapering roll along points `[x, y, z, r]`. */
export function rope(points, { n = 9, deep = 0.2, flat = 0.8 } = {}, fine = 1) {
  const q = curve(points, 3), m = q.length - 1, around = Math.round(16 * fine) + 4, pos = [], tri = [], hair = []; let side = [1, 0, 0];
  for (let j = 0; j <= m; j++) { const c = q[j], a = q[Math.max(0, j - 1)], b = q[Math.min(m, j + 1)], d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), lean = side[0] * d[0] + side[1] * d[1] + side[2] * d[2], s = norm([side[0] - d[0] * lean, side[1] - d[1] * lean, side[2] - d[2] * lean]), u = crossed(d, s); side = s; for (let i = 0; i < around; i++) { const w = i / around * TAU, g = Math.pow(1 - Math.abs(cloud(Math.cos(w) * n / 6.28 + 9, Math.sin(w) * n / 6.28 + 5, j * 0.16 + points[0][0]) * 2 - 1), 2.4), r = Math.max(0.4, c[3] * (1 - deep * g)); pos.push(c[0] + s[0] * Math.cos(w) * r + u[0] * Math.sin(w) * r * flat, c[1] + s[1] * Math.cos(w) * r + u[1] * Math.sin(w) * r * flat, c[2] + s[2] * Math.cos(w) * r + u[2] * Math.sin(w) * r * flat); hair.push(j / m, w * 3, 1 - g); } }
  for (let j = 0; j < m; j++) for (let i = 0; i < around; i++) { const a = j * around + i, b = j * around + (i + 1) % around, c = a + around, d = b + around; tri.push(a, b, c, b, d, c); }
  return { pos: new Float32Array(pos), tri: new Uint32Array(tri), hair: new Float32Array(hair) };
}

const part = (n, f) => { const out = []; for (let i = 0; i < n; i++) out.push(...f(n > 1 ? i / (n - 1) : 0.5, i)); return out; };
export const CUTS = {
  /** Short and brushed forward from the crown, the front swept to one side. */
  short() {
    const thick = (x, y, z) => mix(4.5, 16, step(8, 82, y)) + 9 * step(10, 78, z) * step(48, 92, y) - 3 * step(-20, -70, y);
    return { base: combed({ pole: [0.12, 0.82, -0.55], turn: 0.55, n: 19, deep: 6.5, thick, edge: 6, soft: 11, drop: (x, y, z) => step(30, 84, z) * (6 + 11 * step(-30, 40, x)) }) };
  },
  /** Clipped at the sides, brushed up and back at the front. */
  quiff() {
    const thick = (x, y, z) => { const up = step(46, 84, y); return mix(3, 15, up) + up * 19 * step(-10, 74, z) * (1 - 0.35 * (x / 60) ** 2); };
    return { base: combed({ pole: [0.1, -0.3, 1], turn: -0.12, n: 22, deep: 7.5, thick, edge: 4, soft: 7 }) };
  },
  /** To the chin, from a parting on one side. */
  bob() {
    seed = 5; const locks = [];
    for (const side of [1, -1]) for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 11; i++) {
      const u = i / 10, z = mix(68, -72, u) + between(-4, 4), x = 18 - 14 * u, at = drop(x, z, 2), back = step(0.45, 1, u);
      locks.push(lay(at, [side * (1 - back * 0.55), 0.1, mix(0.28, -0.75, u)], 400, { lift: 5 + layer * 4.5, fall: 0.055 + 0.02 * layer, wide: between(11, 15), thick: 6, open: 50 + between(0, 4), end: between(-104, -92) + 6 * u, tip: 0.4 }));
    }
    for (let i = 0; i < 12; i++) { const s = mix(2.2, 4.08, i / 11); locks.push(lay(scalp(s, 1.0, 3), [Math.sin(s), 0, Math.cos(s)], 400, { lift: 13, fall: 0.07, wide: 14, thick: 6, end: between(-102, -94), tip: 0.45 })); }
    return { locks, base: close(() => 6) };
  },
  /** Drawn back into a tail. */
  ponytail() {
    const at = [0, 52, -106];
    return { base: combed({ pole: [0, 0.2, -1], n: 30, deep: 3.4, thick: (x, y, z) => 7.5 + 3.5 * step(40, 100, y) - 2 * step(20, 80, z), edge: 2.5, soft: 9 }), tail: at, ropes: fine => [rope([[0, 52, -98, 14], [0, 53, -108, 11.5], [0, 54, -118, 13]], { n: 12, deep: 0.12, flat: 1 }, fine), rope([[0, 54, -112, 10], [1, 56, -132, 21], [3, 38, -158, 26], [5, -4, -166, 27], [5, -56, -158, 25], [3, -104, -150, 19], [1, -146, -148, 9], [0, -166, -150, 1]], { n: 13, deep: 0.3, flat: 0.72 }, fine)] };
  },
  /** Drawn up into a knot. */
  bun() {
    const at = [0, 96, -78], coil = (r0, r1, z0, wide, from) => { const p = []; for (let k = 0; k <= 9; k++) { const a = from + k * 0.75, r = mix(r0, r1, k / 9); p.push([at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r * 0.86 + 4, at[2] - z0 - 3 * k / 9 + Math.sin(a) * r * 0.45, wide * (0.55 + 0.45 * Math.sin(Math.PI * k / 9))]); } return p; };
    return { base: combed({ pole: [0, 0.68, -0.76], n: 30, deep: 3.4, thick: (x, y, z) => 7.5 + 2.5 * step(40, 100, y) - 2 * step(20, 80, z), edge: 2.5, soft: 9 }), ropes: fine => [rope(coil(21, 20, -4, 15, 0), { n: 9, deep: 0.26, flat: 1 }, fine), rope(coil(19, 17, 10, 14, 2.6), { n: 9, deep: 0.26, flat: 1 }, fine), rope(coil(10, 4, 20, 13, 4.6), { n: 9, deep: 0.26, flat: 1 }, fine)] };
  },
  /** Loose curls all round. */
  curly() {
    const worm = (x, y, z) => { const wx = 9 * cloud(x / 17 + 3, y / 17, z / 17), wy = 9 * cloud(x / 17, y / 17 + 9, z / 17), wz = 9 * cloud(x / 17, y / 17, z / 17 + 5), n = cloud((x + wx) / 13 + 11, (y + wy) / 13 + 23, (z + wz) / 13 + 7) * 2 - 1, m = cloud((x + wy) / 6.5 + 1, (y + wz) / 6.5 + 3, (z + wx) / 6.5 + 2) * 2 - 1; return [Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(n) * 2.1) ** 2)), 1 - Math.abs(m)]; };
    const f = (x, y, z) => { if (z > 122 || y < -84) return 40; const h = hairline(x, y, z) - 4 * step(40, 90, z), lump = cloud(x / 24 + 5, y / 24 + 2, z / 24 + 8) * 2 - 1, [a, b] = worm(x, y, z), full = 12 + 9 * step(10, 90, y) + 9 * lump; return egg(Math.abs(x), y - 33, z + 7, 72.5 - 5 * step(30, 95, z), 75.5, 93.5) * 0.9 - mix(-7, full + 6.5 * a + 1.2 * b, step(-7, 16, h)) + Math.max(0, -h - 12) * 0.5; };
    f.strand = (x, y, z) => { const [a] = worm(x, y, z); return [0.5, (x + y * 1.7 + z) / 9, a * 1.6 - 0.8]; };
    return { base: f };
  },
  /** Two long plaits in front of the shoulders. */
  plaits() {
    const plait = (side, fine) => { const out = []; for (let strand = 0; strand < 3; strand++) { const p = []; for (let k = 0; k <= 22; k++) { const a = k * 0.74 + strand * TAU / 3, t = k / 22, c = [side * mix(70, 84, step(0, 0.35, t)), -46 - k * 7.4, mix(-16, 52, step(0.05, 0.7, t))]; p.push([c[0] + Math.sin(a) * 7.5, c[1], c[2] + Math.sin(a * 2) * 5, 9.4 * (1 - 0.32 * t)]); } out.push(rope(p, { n: 7, deep: 0.2, flat: 0.85 }, fine * 0.55)); } out.push(rope([[side * 84, -206, 52, 7], [side * 84, -222, 53, 10.5], [side * 84, -242, 53, 8], [side * 84, -258, 52, 1]], { n: 8, deep: 0.3 }, fine * 0.7)); return out; };
    return { base: combed({ pole: [0.8, -0.72, -0.1], both: true, n: 30, deep: 3.6, thick: (x, y) => 8 + 2 * step(40, 100, y) - 5 * Math.exp(-((x / 6) ** 2)) * step(20, 60, y), edge: 2.5, soft: 9, drop: (x, y, z) => 10 * step(-40, 30, y) * step(10, 60, Math.abs(x)) * step(-40, 0, z) }), ropes: fine => [...plait(1, fine), ...plait(-1, fine)] };
  }
};
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(k => k / l); };
/** The top of the head straight over (x, z). */
function drop(x, z, out) { const q = 1 - (x / 72.5) ** 2 - ((z + 7) / 93.5) ** 2; if (q > 0.02) { const y = Math.sqrt(q) * 75.5, m = Math.hypot(x / 72.5 ** 2, y / 75.5 ** 2, (z + 7) / 93.5 ** 2); return [x + x / 72.5 ** 2 / m * out, 33 + y + y / 75.5 ** 2 / m * out, z + (z + 7) / 93.5 ** 2 / m * out]; } return scalp(Math.atan2(x, z + 7), 0.45, out); }
/** One cut as a solid: `f(x, y, z)`, with `f.strand` for the way the hairs run, and `f.ropes(fine)` for what hangs loose as finished pieces. */
export function cut(name) {
  const c = CUTS[name](); if (!c.locks) { c.base.tail = c.tail; c.base.ropes = c.ropes; return c.base; }
  const h = hairOf(c.locks), f = (x, y, z) => { const b = c.base(x, y, z); return b > 40 ? Math.min(b, h(x, y, z)) : join(b, h(x, y, z), 3); }; f.strand = h.strand; return f;
}
export const HAIR_BOX = [-125, -260, -200, 125, 170, 125];
