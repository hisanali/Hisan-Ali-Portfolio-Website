// Hair as many tapering locks laid over the skull, in the head's own millimetres.
import { bone, clamp, egg, join, mix, speck, step } from './sdf.mjs';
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

const part = (n, f) => { const out = []; for (let i = 0; i < n; i++) out.push(...f(n > 1 ? i / (n - 1) : 0.5, i)); return out; };
export const CUTS = {
  /** Short and combed over from a side parting. */
  short() {
    seed = 11; const locks = [];
    for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) { const u = i / 8, z = mix(74, -78, row / 5) + between(-5, 5), x = mix(30, -46, u) + between(-4, 4), at = drop(x, z, 3); locks.push(lay(at, [-0.75 - 0.1 * row, 0.25, 0.5 - row * 0.2], between(46, 66), { lift: 10 + 4 * (1 - row / 5) * step(0, 0.5, u) + between(0, 3), fall: 0.05, wide: between(8, 11.5), thick: 5.5, tip: 0.3 })); }
    for (let i = 0; i < 9; i++) locks.push(lay(drop(34, mix(66, -70, i / 8), 3), [0.9, -0.1, -0.1], between(40, 52), { lift: 6.5, fall: 0.12, wide: 10, thick: 4.5, tip: 0.3 }));
    for (let i = 0; i < 22; i++) { const s = mix(1.75, 4.53, i / 21); for (const up of [0.62, 0.18]) locks.push(lay(scalp(s, up + between(-0.08, 0.08), 2), [Math.sin(s) * 0.1, -1, Math.cos(s) * 0.1], between(40, 50), { lift: 6, fall: 0.2, wide: 10, thick: 4, tip: 0.35 })); }
    return { locks, base: close((x, y) => mix(3.6, 7.5, step(20, 80, y))) };
  },
  /** Clipped at the sides, brushed up and back at the front. */
  quiff() {
    seed = 23; const locks = [];
    for (let row = 0; row < 6; row++) for (let i = 0; i < 8; i++) { const u = i / 7 - 0.5, z = mix(80, -62, row / 5) + between(-4, 4), x = u * (72 - row * 3) + between(-3, 3), at = drop(x, z, 2), up = 1 - row / 5; locks.push(lay(at, [u * 0.25 - 0.12, 0.9 * up + 0.1, row ? -0.75 : 0.12], between(56, 74), { lift: 11 + 15 * up * (1 - u * u * 2), fall: 0.03, wide: between(8, 11), thick: 6, tip: 0.32, root: 0.8, pull: [x * 1.02, 98, z - 80, 0.13, 1] })); }
    return { locks, base: close((x, y) => mix(2.4, 7, step(34, 74, y))) };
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
  ponytail() { seed = 31; return { locks: [...drawn([0, 44, -106], 6), ...tail([0, 44, -108])], base: close(() => 4.6), tail: [0, 44, -106] }; },
  /** Drawn up into a knot. */
  bun() {
    seed = 41; const at = [0, 92, -72], locks = drawn([0, 84, -64], 6);
    for (let i = 0; i < 11; i++) { const p = [], tilt = between(-0.5, 0.5), from = i / 11 * TAU, r = 25 - (i % 3) * 5; for (let k = 0; k <= 8; k++) { const a = from + k * 0.42, y = Math.sin(tilt + k * 0.18) * 9; p.push([at[0] + Math.cos(a) * r, at[1] + y + Math.sin(a) * r * 0.72, at[2] + Math.sin(a) * r * 0.8 - (i % 3) * 4 + y * 0.4, 9 * Math.sin(Math.PI * (0.15 + 0.7 * k / 8)) + 3, 8]); } locks.push(p); }
    return { locks, base: (f => (x, y, z) => join(f(x, y, z), egg(x - at[0], y - at[1], z - at[2], 25, 21, 24), 4))(close(() => 4.6)) };
  },
  /** Loose curls all round. */
  curly() {
    seed = 57; const locks = [], n = 190;
    for (let i = 0; i < n; i++) {
      const up = Math.asin(mix(-0.52, 0.99, (i + 0.5) / n)), s = i * 2.39996, q = scalp(s, up, 10); if (hairline(...scalp(s, up)) < 4) continue;
      const o = [q[0], q[1] - 33, q[2] + 7], m = Math.hypot(...o), e = o.map(v => v / m), t1 = norm([e[2], 0, -e[0]]), t2 = [e[1] * t1[2] - e[2] * t1[1], e[2] * t1[0] - e[0] * t1[2], e[0] * t1[1] - e[1] * t1[0]], p = [], from = rnd() * TAU, way = rnd() < 0.5 ? 1 : -1, r0 = between(7, 10.5);
      for (let k = 0; k <= 9; k++) { const a = from + way * k * 0.72, r = r0 * (1 - k * 0.05), out = -5 + k * 2.6; p.push([0, 1, 2].map(j => q[j] + t1[j] * Math.cos(a) * r + t2[j] * Math.sin(a) * r + e[j] * out - (j === 1 ? k * 0.9 : 0)).concat([6.4 - k * 0.28, 5.4 - k * 0.24])); }
      locks.push(p);
    }
    return { locks, base: close(() => 15) };
  },
  /** Two long plaits in front of the shoulders. */
  plaits() {
    seed = 71; const locks = [];
    for (const side of [1, -1]) {
      const tie = [side * 66, -48, -14]; for (let i = 0; i < 13; i++) { const u = i / 12, at = drop(3 * side, mix(70, -84, u), 2); locks.push(lay(at, [side, 0.1, mix(0.3, -0.5, u)], 260, { lift: 7 + (i % 2) * 2.5, fall: 0.04, wide: 13, thick: 5.5, open: 52, tip: 0.6, pull: [...tie, 0.2] })); }
      for (let strand = 0; strand < 3; strand++) { const p = []; for (let k = 0; k <= 26; k++) { const a = k * 0.62 + strand * TAU / 3, t = k / 26, y = tie[1] - k * 6.4, c = [side * mix(66, 78, step(0, 0.4, t)), y, mix(-14, 44, step(0.05, 0.75, t))]; p.push([c[0] + Math.sin(a) * 6.5, c[1], c[2] + Math.sin(a * 2) * 4.2, 8 * (1 - 0.35 * t), 6.6 * (1 - 0.3 * t)]); } locks.push(p); }
      locks.push([[side * 78, -212, 44, 6, 6], [side * 78, -226, 45, 9, 7], [side * 78, -246, 45, 3, 3]]);
    }
    return { locks, base: close(() => 5) };
  }
};
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(k => k / l); };
/** The top of the head straight over (x, z). */
function drop(x, z, out) { const q = 1 - (x / 72.5) ** 2 - ((z + 7) / 93.5) ** 2; if (q > 0.02) { const y = Math.sqrt(q) * 75.5, m = Math.hypot(x / 72.5 ** 2, y / 75.5 ** 2, (z + 7) / 93.5 ** 2); return [x + x / 72.5 ** 2 / m * out, 33 + y + y / 75.5 ** 2 / m * out, z + (z + 7) / 93.5 ** 2 / m * out]; } return scalp(Math.atan2(x, z + 7), 0.45, out); }
/** Hair drawn from the hairline to one place. */
function drawn(to, lift) {
  const locks = [];
  for (let i = 0; i < 42; i++) { const s = (i + 0.5) / 42 * TAU, q = Math.abs(s > Math.PI ? s - TAU : s); let y = 0; for (let k = 0; k < line.length - 1; k++) if (q >= line[k][0] && q <= line[k + 1][0]) y = mix(line[k][1], line[k + 1][1], (q - line[k][0]) / (line[k + 1][0] - line[k][0])); const up = Math.asin(clamp((y + 5 - 33) / 80, -0.99, 0.9)), at = scalp(s, up, 1), go = to.map((v, k) => v - at[k]); locks.push(lay(at, go, 260, { lift: lift + (i % 2) * 1.8, fall: 0, wide: 11.5, thick: 4.6, tip: 0.55, root: 0.9, pull: [...to, 0.22] })); }
  return locks;
}
function tail(at) {
  const locks = [[[at[0], at[1] + 2, at[2] + 8, 13, 13], [at[0], at[1] + 1, at[2] - 4, 11.5, 11.5], [at[0], at[1], at[2] - 14, 13, 13]]];
  for (let i = 0; i < 13; i++) { const a = i / 13 * TAU, r = i % 2 ? 13 : 8, p = []; for (let k = 0; k <= 9; k++) { const t = k / 9, swell = Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.85)), y = at[1] + 6 - 26 * t - 150 * t * t, z = at[2] - 12 - 58 * Math.sin(Math.min(1.9, t * 2.3)) + 14 * t; p.push([Math.cos(a) * r * swell * 1.15, y + Math.sin(a) * r * swell * 0.5 * (1 - t), z + Math.sin(a) * r * swell * 0.9, 9.5 * swell + 2, 6 * swell + 1.5]); } locks.push(p); }
  return locks;
}
/** One cut as a solid: `f(x, y, z)`, with `f.strand` for the way the hairs run. */
export function cut(name) { const c = CUTS[name](), h = hairOf(c.locks), f = (x, y, z) => { const b = c.base(x, y, z); return b > 40 ? Math.min(b, h(x, y, z)) : join(b, h(x, y, z), 3); }; f.strand = h.strand; f.tail = c.tail; f.count = c.locks.length; return f; }
export const HAIR_BOX = [-125, -260, -200, 125, 170, 125];
