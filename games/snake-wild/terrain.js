import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAVE, FALL, GRID, LEVEL, POOL, SWAMP, WORLD, jungle, shared } from './shading.js';
import { clamp, fbm, lerp, noise, random, smooth, TAU } from './util.js';

export const ARENA = { x: 18, z: 12, corner: 5 };
export const RANGE = 84, INNER = 60; // how far the forest goes, and how far it first went: everything inside INNER keeps its place
export const WATER = LEVEL;
export { CAVE, FALL, POOL, SWAMP };
const G = GRID, S = 1376;

export const streamX = (z) => 7.5 + 4.6 * Math.sin(z * .062) + 1.7 * Math.sin(z * .16 + 1);
export const streamHalf = (z) => 2.35 + .5 * Math.sin(z * .13 + 2) + (z < -58 ? 3.1 * smooth(-58.5, -67, z) : 0); // it opens into a basin below the fall
// The stream as it first ran, from edge to edge: only for laying out the first forest, which must not move.
export const firstHalf = (z) => 2.35 + .5 * Math.sin(z * .13 + 2);
export const firstStream = (x, z) => { const s = streamX(z + .5) - streamX(z - .5); return Math.abs(x - streamX(z)) / Math.sqrt(1 + s * s) - firstHalf(z); };
export function streamDistance(x, z) { const s = (streamX(z + .5) - streamX(z - .5)), d = Math.abs(x - streamX(z)) / Math.sqrt(1 + s * s) - streamHalf(z); return z < -66 ? Math.max(d, -75.4 - z) : z > 58 ? Math.max(d, z - 64) : d; }
export function swampDistance(x, z) { const u = (x - SWAMP.x) / SWAMP.a, v = (z - SWAMP.z) / SWAMP.b, a = Math.atan2(v, u); return (Math.hypot(u, v) - 1 - .05 * Math.sin(a * 3 + 2) - .035 * Math.sin(a * 7)) * SWAMP.b; }
export const caveDistance = (x, z) => Math.hypot(x - CAVE.x, z - CAVE.z) - CAVE.r;
// The rock face the stream falls from: a bay bent round the basin. Positive in front of it, negative behind; `s` runs along it.
const FR = Math.hypot(FALL.x, FALL.z), FA = Math.atan2(FALL.z, FALL.x);
export const cliffLine = (s) => FR + .5 + 10.6 * (s / 26) ** 2 + noise(s * .22 + 5, 3) * 1.3 * smooth(1.5, 6, Math.abs(s));
export function cliffAt(x, z) { let a = Math.atan2(z, x) - FA; if (a > Math.PI) a -= TAU; if (a < -Math.PI) a += TAU; const s = a * FR; return { s, d: Math.abs(s) < 29 ? cliffLine(s) - Math.hypot(x, z) : 99 }; }
export const cliffTop = (s) => 1.2 + (6.4 + 1.5 * noise(s * .16 + 9, 1)) * smooth(28, 15, Math.abs(s));
// Signed distance to the pool's edge, a slightly uneven round; negative over water.
export function poolDistance(x, z) { const a = Math.atan2(z - POOL.z, x - POOL.x); return Math.hypot(x - POOL.x, z - POOL.z) - POOL.r * (1 + .05 * Math.sin(a * 3 + 1) + .03 * Math.sin(a * 5 + .4)); }
export const waterDistance = (x, z) => Math.min(streamDistance(x, z), poolDistance(x, z), z > 45 ? swampDistance(x, z) : 99);
// Where the other crocodiles keep: a loop of `a` by `b` they walk round, the place on it where they lie, and how big each is.
export const DENS = [
  { x: 12, z: -1, yaw: 1.5, a: 6.6, b: 3.9, rest: 1.3, turn: 1, size: 1.15 }, // half out of the stream, near where the snake sets off
  { x: 8.2, z: 34, yaw: 1.7, a: 7.4, b: 4.4, rest: -1.4, turn: -1, size: 1.45 }, // the giant of the lower stream
  { x: -31, z: 10, yaw: .2, a: 7, b: 4.2, rest: .6, turn: 1, size: 1.3 }, { x: -24, z: -33, yaw: 1.1, a: 6.8, b: 4, rest: 2.4, turn: -1, size: 1.2 }, { x: 41, z: 11, yaw: 2.2, a: 7.2, b: 4.3, rest: 3.6, turn: 1, size: 1.4 },
  { x: 11, z: 67, yaw: .35, a: 6.6, b: 4, rest: 2.6, turn: 1, size: 1.6 } // the old one of the swamp, lying in the shallows
];
// Where the giant turtles live: an oval path round a clearing. The valley itself decides where one fits, close to the places wished for.
export const HAUNTS = [], WISHES = [[4, 13, 8.4], [27, -20, 9.2], [-21, 27, 8.8], [-24, 55, 9.6], [36, 36, 8.2], [-42, -14, 9.4], [-8, -40, 8.6], [47, -14, 9]];
export function hauntDistance(x, z) { let d = 99; for (const h of HAUNTS) { const dx = x - h.x, dz = z - h.z; if (Math.abs(dx) + Math.abs(dz) > 16) continue; const c = Math.cos(h.yaw), s = Math.sin(h.yaw), u = (dx * c + dz * s) / h.a, v = (dz * c - dx * s) / h.b, l = Math.hypot(u, v) || 1e-3; d = Math.min(d, Math.hypot(u - u / l, v - v / l) * h.b - 1.9); } return d; }
function haunts(T) {
  HAUNTS.length = 0; const fits = (x, z, yaw, a, b, S) => { let room = 9; const c = Math.cos(yaw), s = Math.sin(yaw); let lo = 99, hi = -99; for (let i = 0; i < 20; i++) { const t = i / 20 * TAU, p = Math.cos(t) * a, q = Math.sin(t) * b, tx = -Math.sin(t) * a, tz = Math.cos(t) * b, l = Math.hypot(tx, tz), X = x + p * c - q * s, Z = z + p * s + q * c, hx = X + (tx * c - tz * s) / l * .33 * S, hz = Z + (tx * s + tz * c) / l * .33 * S, y = T.groundHeight(X, Z); lo = Math.min(lo, y); hi = Math.max(hi, y); room = Math.min(room, T.still(X, Z) - .225 * S, T.still(hx, hz) - .06 * S); if (y < LEVEL - .12 || denDistance(X, Z) < 2.6 || poolDistance(X, Z) < 2 || streamDistance(X, Z) < .8 || room < .1) return -1; } return Math.min(room, 1) - Math.max(0, hi - lo - .7); };
  for (const [wx, wz, S] of WISHES) { let best = null, score = -1e9; for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const x = wx + i * 1.7, z = wz + j * 1.7, far = Math.hypot(x - wx, z - wz); if (Math.hypot(x, z) > RANGE - 5 || Math.hypot(x + 9, z - 5) < 8 || T.still(x, z) < 0 || HAUNTS.some((h) => Math.hypot(h.x - x, h.z - z) < 17)) continue; for (const [a, b] of [[4.4, 3], [3.4, 2.5], [2.5, 2.2]]) for (let k = 0; k < 6; k++) { const v = fits(x, z, k * Math.PI / 6, a, b, S); if (v < 0) continue; const q = v * 1.5 + a * .8 - far * .22; if (q > score) { score = q; best = { x, z, yaw: k * Math.PI / 6, a, b, size: S }; } } } if (best) HAUNTS.push(best); }
}
export function denDistance(x, z) { let d = 99; for (const o of DENS) { const dx = x - o.x, dz = z - o.z, c = Math.cos(o.yaw), s = Math.sin(o.yaw), A = o.a + 1.5 * o.size, B = o.b + 1.5 * o.size; d = Math.min(d, (Math.hypot((dx * c + dz * s) / A, (dz * c - dx * s) / B) - 1) * B); } return d; }
// Signed distance to the Classic clearing (rounded rectangle); negative inside.
export function arenaDistance(x, z) {
  const qx = Math.abs(x) - ARENA.x + ARENA.corner, qz = Math.abs(z) - ARENA.z + ARENA.corner;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - ARENA.corner;
}

function groundAt(x, z) {
  const d = streamDistance(x, z), a = arenaDistance(x, z);
  let h = .34 + fbm(x * .055, z * .055, 3) * lerp(.45, 1.7, smooth(0, 14, a)) + fbm(x * .22 + 40, z * .22, 2) * .24;
  h = Math.max(h, .06 + h * .25);
  const edge = Math.hypot(x, z);
  h += smooth(RANGE - 5, RANGE + 9, edge) * 3.2;
  const bed = -.62 - .55 * smooth(-.7, -2.1, d) + noise(x * .5, z * .5) * .09; // shallow edges, a channel deep enough to swim
  let land = lerp(z < -60 ? bed - .75 * smooth(-1, -4, d) : bed, h, smooth(-1.5, 1.1, d + noise(x * .35, z * .35) * .35));
  if (z > 45) { const w = swampDistance(x, z); if (w < 7) { // thick shallow water with banks of mud standing out of it
    const old = DENS[5], wade = smooth(1.75, 1.0, Math.hypot((x - old.x) / old.a, (z - old.z) / old.b)), mud = LEVEL - .20 - .30 * wade - .14 * smooth(-1, -6, w) + noise(x * .26 + 20, z * .26) * .46 + noise(x * .8, z * .8) * .05; land = lerp(mud > LEVEL ? LEVEL + (mud - LEVEL) * 1.5 : mud, lerp(Math.min(land, .02 + Math.max(0, land) * .35), land, smooth(1.5, 7, w)), smooth(-1.2, 1.3, w + noise(x * .4, z * .4) * .5)); } }
  if (z < -50) { const c = cliffAt(x, z); if (c.d < 1) { const lip = smooth(3.4, 1.9, Math.abs(c.s)); land = lerp(land, Math.max(land, lerp(cliffTop(c.s) + fbm(x * .2, z * .2, 2) * .5, FALL.top - .35, lip)), smooth(-1.9, -3.4, c.d)); } }
  if (x < -48) { const c = caveDistance(x, z); if (c < 6) land = lerp(CAVE.floor + noise(x * .5, z * .5) * .09, land, smooth(.8, 6, c)); }
  const q = poolDistance(x, z); if (q > 6) return land;
  // The pool: low banks, a sloping shelf, then a basin deep enough for the whole python.
  const bank = lerp(.05 + land * .3, land, smooth(.5, 6, q)), basin = LEVEL - .10 - 3. * smooth(.2, -4.6, q) + noise(x * .6, z * .6) * .05; return lerp(basin, bank, smooth(-.7, .9, q));
}

const BOX = 184.25, F = 1072;
const bilinear = (map, n, size, x, z) => { const u = clamp((x / size + .5) * n - .5, 0, n - 1.001), v = clamp((z / size + .5) * n - .5, 0, n - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * n + i; return (map[k] * (1 - f) + map[k + 1] * f) * (1 - g) + (map[k + n] * (1 - f) + map[k + n + 1] * f) * g; };
// Exact distance, in cells, from every cell to the nearest marked one.
function distances(mask, n) {
  const d = new Float32Array(n * n), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1); for (let i = 0; i < n * n; i++) d[i] = mask[i] ? 0 : 1e9;
  const pass = (at, step) => {
    for (let q = 0; q < n; q++) f[q] = d[at + q * step]; let k = 0; v[0] = 0; z[0] = -1e18; z[1] = 1e18;
    for (let q = 1; q < n; q++) { let s; while ((s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k])) <= z[k]) k--; k++; v[k] = q; z[k] = s; z[k + 1] = 1e18; }
    for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; d[at + q * step] = (q - v[k]) ** 2 + f[v[k]]; }
  };
  for (let x = 0; x < n; x++) pass(x, n); for (let y = 0; y < n; y++) pass(y * n, 1); for (let i = 0; i < n * n; i++) d[i] = Math.sqrt(d[i]); return d;
}

export class Terrain {
  constructor() {
    this.ground = new Float32Array(G * G);
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) this.ground[j * G + i] = groundAt((i / (G - 1) - .5) * WORLD, (j / (G - 1) - .5) * WORLD);
    this.top = new Float32Array(S * S);
    const cell = new Uint16Array(S), part = new Float64Array(S), g = this.ground; for (let i = 0; i < S; i++) { const u = clamp(i / (S - 1) * (G - 1), 0, G - 1.001); cell[i] = u; part[i] = u - cell[i]; }
    for (let j = 0, at = 0; j < S; j++) for (let i = 0, row = cell[j] * G, fv = part[j]; i < S; i++, at++) { const k = row + cell[i], fu = part[i]; this.top[at] = (g[k] * (1 - fu) + g[k + 1] * fu) * (1 - fv) + (g[k + G] * (1 - fu) + g[k + G + 1] * fu) * fv; }
    this.solids = [];
    this.layout();
  }

  static sample(map, n, x, z) {
    const u = clamp((x / WORLD + .5) * (n - 1), 0, n - 1.001), v = clamp((z / WORLD + .5) * (n - 1), 0, n - 1.001);
    const i = u | 0, j = v | 0, fu = u - i, fv = v - j, k = j * n + i;
    return (map[k] * (1 - fu) + map[k + 1] * fu) * (1 - fv) + (map[k + n] * (1 - fu) + map[k + n + 1] * fu) * fv;
  }
  groundHeight(x, z) { return Terrain.sample(this.ground, G, x, z); }
  height(x, z) { return Terrain.sample(this.top, S, x, z); }

  stamp(x, y, z, r) {
    const k = (S - 1) / WORLD, cx = (x / WORLD + .5) * (S - 1), cz = (z / WORLD + .5) * (S - 1), rr = r * k;
    for (let j = Math.max(0, Math.ceil(cz - rr)); j <= Math.min(S - 1, cz + rr); j++) for (let i = Math.max(0, Math.ceil(cx - rr)); i <= Math.min(S - 1, cx + rr); i++) {
      const d2 = (i - cx) ** 2 + (j - cz) ** 2;
      if (d2 < rr * rr) { const at = j * S + i; this.top[at] = Math.max(this.top[at], y + Math.sqrt(rr * rr - d2) / k); }
    }
  }

  layout() {
    const rnd = random(77), streamDistance = firstStream, streamHalf = firstHalf;
    const clear = (x, z, r, list) => list.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + r);
    this.trees = []; this.cover = []; this.rocks = [];
    // Framing trees close to the clearing, then a looser stand through the rest of the forest.
    const place = (x, z, r) => { if (arenaDistance(x, z) > r + 1.6 && streamDistance(x, z) > r + .6 && clear(x, z, r + 2.6, this.trees)) this.trees.push({ x, z, r, kind: Math.floor(rnd() * 3), turn: rnd() * TAU, tall: rnd.range(.9, 1.2) }); };
    for (let i = 0; i < 70; i++) { const a = rnd() * TAU, e = rnd.range(3, 9); place(Math.cos(a) * (ARENA.x + e), Math.sin(a) * (ARENA.z + e), rnd.range(.8, 1.6)); }
    for (let i = 0; i < 260; i++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * INNER; place(Math.cos(a) * d, Math.sin(a) * d, rnd.range(.8, 2)); }
    for (let i = 0; i < 90; i++) { const a = i / 90 * TAU, d = INNER + rnd.range(1, 11), n = this.trees.length; place(Math.cos(a) * d, Math.sin(a) * d, rnd.range(1, 2.2)); if (this.trees.length > n && i % 3) this.trees[n].gone = true; } // once the wall of the forest, now thinned to a stand like any other
    for (const t of this.trees) if (!t.gone) this.solids.push({ x: t.x, z: t.z, r: t.r * 1.25 });
    // Fern thickets: the only places a hawk cannot see into.
    for (let i = 0; i < 900 && this.cover.length < 17; i++) {
      const a = rnd() * TAU, d = Math.sqrt(rnd()) * (INNER - 6), x = Math.cos(a) * d, z = Math.sin(a) * d, r = rnd.range(3.6, 5);
      if (arenaDistance(x, z) > r + .8 && streamDistance(x, z) > r + .5 && this.cover.every((o) => Math.hypot(o.x - x, o.z - z) > 15) && this.trees.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + 2.2)) this.cover.push({ x, z, r });
    }
    for (let i = 0; i < 400 && this.rocks.length < 64; i++) {
      const bank = rnd() < .62, z = rnd.range(-INNER, INNER), side = rnd() < .5 ? -1 : 1;
      const x = bank ? streamX(z) + side * (streamHalf(z) + rnd.range(-.9, 1.6)) : rnd.range(-INNER, INNER), inside = arenaDistance(x, z) < 1.5;
      const r = inside ? rnd.range(.28, .5) : rnd.range(.6, 1.9);
      if (Math.hypot(x, z) > INNER || (inside && !bank) || !clear(x, z, r + .5, this.trees) || !clear(x, z, r + 1, this.cover) || !clear(x, z, r + .8, this.rocks)) continue;
      this.rocks.push({ x, z, r, kind: Math.floor(rnd() * 5), turn: rnd() * TAU });
      this.rocks.at(-1).low = inside; if (!inside) this.solids.push({ x, z, r: r * .88 });
    }
    this.logs = [];
    for (let i = 0; i < 300 && this.logs.length < 9; i++) {
      const a = rnd() * TAU, d = rnd.range(24, INNER - 6), x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (arenaDistance(x, z) < 5 || streamDistance(x, z) < 4 || !clear(x, z, 4.5, this.trees) || !clear(x, z, 3, this.cover) || !clear(x, z, 3, this.rocks) || !clear(x, z, 10, this.logs)) continue;
      const turn = rnd() * TAU, stump = this.logs.length % 3 === 2, scale = rnd.range(2.1, 2.7);
      this.logs.push({ x, z, r: 2, turn, stump, scale });
      if (stump) this.solids.push({ x, z, r: 1.5 });
      else for (let k = -3; k <= 3; k++) this.solids.push({ x: x + Math.cos(turn) * k * .42 * scale, z: z - Math.sin(turn) * k * .42 * scale, r: .62 });
    }
    // Whatever stood where the pool or a crocodile lies is taken out afterwards, so the rest of the forest keeps its places.
    const taken = (x, z, r) => (z > 45 && swampDistance(x, z) < r) || (x < -48 && caveDistance(x, z) < r + 3) || (z < -50 && cliffAt(x, z).d < r + 1.2 && cliffAt(x, z).d > -3);
    const drowned = (o) => o.gone || taken(o.x, o.z, o.r) || poolDistance(o.x, o.z) < o.r + (o.tall ? 1.5 : .9) || denDistance(o.x, o.z) < o.r + (o.tall ? 1.9 : .2);
    this.roots = [];
    const root = (x, z, a, len, r, low, skip, arch = 0) => {
      const pts = [], bend = rnd.range(-.05, .05); let h = a;
      for (let d = 0; d <= len; d += .3) {
        const t = d / len, rr = r * Math.pow(1 - t, .75) + .035, bed = this.groundHeight(x, z), y = arch ? Math.max(bed, WATER + arch * (1 - 2.3 * t)) : bed;
        pts.push({ x, y: y - rr * (low ? .42 : .2) + Math.max(0, noise(d * .5 + x, z)) * rr * .6 - smooth(.8, 1, t) * rr * 1.4, z, r: rr });
        h += bend + noise(d * .55 + a * 9, len) * .16; x += Math.cos(h) * .3; z += Math.sin(h) * .3;
      }
      if (skip || pts.some((p) => poolDistance(p.x, p.z) < .6)) return; for (const p of pts) this.stamp(p.x, p.y, p.z, p.r);
      this.roots.push(pts);
    };
    for (const t of this.trees) if (Math.hypot(t.x, t.z) < INNER) {
      const near = arenaDistance(t.x, t.z) < 9, n = near ? 5 : 3;
      for (let i = 0; i < n; i++) { const a = t.turn + (i + rnd.range(-.25, .25)) / n * TAU; root(t.x + Math.cos(a) * t.r * 1.15, t.z + Math.sin(a) * t.r * 1.15, a, rnd.range(3.5, near ? 11 : 7), t.r * rnd.range(.2, .3), false, drowned(t)); }
    }
    root(-19, -5, .32, 15, .27, true); root(-5, 13, -1.05, 11, .25, true); root(17, 8.5, -2.75, 9, .24, true); root(-14, 13, -.9, 10, .2, true);
    const once = (o) => { const g = o.gone; o.gone = false; const d = poolDistance(o.x, o.z) < o.r + (o.tall ? 1.5 : .9) || (denDistance(o.x, o.z) < o.r + (o.tall ? 1.9 : .2) && o.z < INNER); o.gone = g; return !d; }; this.first = { trees: this.trees.filter(once), rocks: this.rocks.filter(once) };
    for (const k of ['trees', 'cover', 'rocks', 'logs', 'solids']) this[k] = this[k].filter((o) => !drowned(o));
    this.outer(taken, root);
  }
  // The rest of the forest, out to its new edge, and what stands in the three places.
  outer(taken, root) {
    const rnd = random(408), clear = (x, z, r, list) => list.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + r), dry = (x, z, r) => waterDistance(x, z) > r && denDistance(x, z) > r && !taken(x, z, r);
    const ring = (from, to) => { const a = rnd() * TAU, d = Math.sqrt(lerp(from * from, to * to, rnd())); return [Math.cos(a) * d, Math.sin(a) * d]; }, first = this.trees.length, wet = [];
    const tree = (x, z, r, gap = 2.6) => { if (!clear(x, z, r + gap, this.trees) || !clear(x, z, r + 1.2, this.rocks) || !clear(x, z, r + 1.6, this.logs) || !clear(x, z, r + .4, this.cover)) return null; const t = { x, z, r, kind: Math.floor(rnd() * 3), turn: rnd() * TAU, tall: rnd.range(.9, 1.2) }; this.trees.push(t); this.solids.push({ x, z, r: r * 1.25 }); return t; };
    // Swamp trees stand in the water on spread roots.
    for (let i = 0; i < 200 && wet.length < 8; i++) { const a = rnd() * TAU, k = rnd.range(.35, 1.02), x = SWAMP.x + Math.cos(a) * SWAMP.a * k, z = SWAMP.z + Math.sin(a) * SWAMP.b * k, r = rnd.range(.7, 1.15); if (denDistance(x, z) > r + 4.4 && Math.abs(x - streamX(z)) > (z < 62 ? 4.4 : 0) && Math.hypot(x, z) < RANGE + 3) { const t = tree(x, z, r, 4.4); if (t) wet.push(t); } }
    for (let i = 0; i < 300; i++) { const [x, z] = ring(INNER - 3, RANGE), r = rnd.range(.8, 2); if (dry(x, z, r + .9)) tree(x, z, r); }
    for (let i = 0; i < 130; i++) { const a = i / 130 * TAU, d = RANGE + rnd.range(1, 10), x = Math.cos(a) * d, z = Math.sin(a) * d, r = rnd.range(1, 2.2); if (Math.abs(cliffAt(x, z).s) > 4 && swampDistance(x, z) > r) tree(x, z, r); }
    const near = [[CAVE.x + 13, CAVE.z - 9], [SWAMP.x - 21, SWAMP.z - 16], [FALL.x - 13, FALL.z + 15], [FALL.x + 16, FALL.z + 17]], n = this.cover.length;
    for (let i = 0; i < 1500 && this.cover.length < n + 12; i++) { const p = near[i >> 5], [x, z] = p ? [p[0] + rnd.range(-6, 6), p[1] + rnd.range(-6, 6)] : ring(INNER - 4, RANGE - 6), r = rnd.range(3.6, 5); if (Math.hypot(x, z) < RANGE - 5 && dry(x, z, r + .5) && this.cover.every((o) => Math.hypot(o.x - x, o.z - z) > 15) && this.trees.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + 2.2) && clear(x, z, r, this.rocks) && clear(x, z, r + 1, this.logs)) this.cover.push({ x, z, r, far: true }); }
    const rock = (x, z, r, sunk) => { this.rocks.push({ x, z, r, kind: Math.floor(rnd() * 5), turn: rnd() * TAU, low: false, sunk }); this.solids.push({ x, z, r: r * .88 }); };
    for (let i = 0, k = 0; i < 600 && k < 52; i++) { const shore = rnd() < .4, z0 = rnd.range(-70, -56), e = rnd() < .5 ? -1 : 1, [x, z] = shore ? [streamX(z0) + e * (streamHalf(z0) + rnd.range(-.7, 1.3)), z0] : ring(INNER, RANGE), r = shore ? rnd.range(.45, 1.25) : rnd.range(.6, 1.9); if (taken(x, z, r + .4) || (!shore && !dry(x, z, r)) || !clear(x, z, r + .5, this.trees) || !clear(x, z, r + 1, this.cover) || !clear(x, z, r + .8, this.rocks)) continue; rock(x, z, r); k++; }
    const log = (x, z, turn, scale, stump, sunk) => { this.logs.push({ x, z, r: 2, turn, stump, scale, sunk }); if (stump) this.solids.push({ x, z, r: 1.5 }); else for (let k = -3; k <= 3; k++) this.solids.push({ x: x + Math.cos(turn) * k * .42 * scale, z: z - Math.sin(turn) * k * .42 * scale, r: .62 }); };
    for (let i = 0, k = 0; i < 400 && k < 5; i++) { const [x, z] = ring(INNER, RANGE - 6); if (!dry(x, z, 3.4) || !clear(x, z, 4.5, this.trees) || !clear(x, z, 3, this.cover) || !clear(x, z, 3, this.rocks) || !clear(x, z, 10, this.logs)) continue; log(x, z, rnd() * TAU, rnd.range(2.1, 2.7), k % 3 === 2); k++; }
    for (let i = 0, k = 0; i < 600 && k < 6; i++) { const a = rnd() * TAU, d = rnd.range(.25, .95), x = SWAMP.x + Math.cos(a) * SWAMP.a * d, z = SWAMP.z + Math.sin(a) * SWAMP.b * d; if (denDistance(x, z) < 2.4 || !clear(x, z, 3.1, this.trees) || !clear(x, z, 4, this.logs) || Math.abs(x - streamX(z)) < (z < 62 ? 5 : 0) || Math.hypot(x, z) > RANGE - 4) continue; const turn = rnd() * TAU, size = rnd.range(2.2, 3), stump = k % 3 === 2; if (stump ? denDistance(x, z) < 5 : [-1, 1].some((e) => denDistance(x + Math.cos(turn) * e * size * 1.4, z - Math.sin(turn) * e * size * 1.4) < 3.6)) continue; log(x, z, turn, size, stump, true); k++; }
    // Logs that turtles bask on: one in the edge of the pool, and the swamp's own that stand out of the water. `level` is the height the log lies at.
    { const a = 3.45, x = POOL.x + Math.cos(a) * 8.2, z = POOL.z + Math.sin(a) * 8.2; log(x, z, -(a + Math.PI / 2) + .16, 2.35, false, true); this.logs.at(-1).level = WATER - .13; }
    this.baskers = this.logs.filter((l) => { if (!l.sunk || l.stump) return false; l.level ??= this.groundHeight(l.x, l.z) + .027 * l.scale - .34; return l.level + .19 * l.scale > WATER + .12 && l.level < WATER; }).reverse().slice(0, 3);
    // Roots: long low ones in the swamp, the usual three about the rest.
    this.trees.slice(first).forEach((t) => { if (Math.hypot(t.x, t.z) > RANGE - 1 || cliffAt(t.x, t.z).d < 2) return; const swamp = wet.includes(t), n = swamp ? 7 : 3; for (let i = 0; i < n; i++) { const a = t.turn + (i + rnd.range(-.25, .25)) / n * TAU; const out = t.r * (swamp ? .6 : 1.15); root(t.x + Math.cos(a) * out, t.z + Math.sin(a) * out, a, swamp ? rnd.range(2.2, 4.4) : rnd.range(3.5, 7), t.r * (swamp ? rnd.range(.22, .34) : rnd.range(.2, .3)), false, false, swamp ? rnd.range(.25, .6) : 0); } });
    this.cover.push({ x: CAVE.x, z: CAVE.z, r: CAVE.r, cave: true });
    // Boulders built into the rock face, and a tumble of them at its foot.
    const face = (s, d, r, lift) => { const a = FA + s / FR, R = cliffLine(s) - d, x = Math.cos(a) * R, z = Math.sin(a) * R; this.rocks.push({ x, z, r, kind: Math.floor(rnd() * 5), turn: rnd() * TAU, low: false, lift, tip: rnd.range(-.35, .35) }); };
    for (let i = 0; i < 74; i++) { const s = (i / 73 - .5) * 54 + rnd.range(-.5, .5), top = cliffTop(s), e = Math.abs(s); for (let k = 0; k < 2; k++) { const h = (k + rnd.range(.05, .8)) / 2 * top, r = rnd.range(1.1, 2.1); if (e < 3.4 + r * .6) continue; face(s, -r * .42 - h * .19, r, h); } if (e > 4.6 && i % 3 === 0) face(s, rnd.range(.2, 1), rnd.range(.5, 1.1), 0); }
    for (const [s, d, r, h] of [[-3.7, .3, 1.5, .5], [3.6, .35, 1.6, .4], [-4.1, -.5, 1.7, 2.9], [4, -.6, 1.6, 3.1], [-3.4, -1.2, 1.4, 5.5], [3.5, -1.2, 1.5, 5.4], [.7, .1, 1.1, -.5], [-1.2, .5, .8, -.55]]) face(s, d, r, h);
  }

  facing(s, d) { const a = FA + s / FR, R = cliffLine(s) - d; return { x: Math.cos(a) * R, z: Math.sin(a) * R, a }; }

  // Read the real outline of every trunk, boulder and log off its mesh, at the height a python passes. Low skirts are climbed instead.
  solidify(parts) {
    const n = F, cell = BOX / n, solid = new Uint8Array(n * n), at = (v) => Math.floor((v / BOX + .5) * n), k = (S - 1) / WORLD, v = new THREE.Vector3();
    for (const { geometry, matrix, low } of parts) {
      if (Math.hypot(matrix.elements[12], matrix.elements[14]) > RANGE + 4) continue;
      const pos = geometry.attributes.position, ix = geometry.index, q = new Float32Array(pos.count * 3); for (let i = 0; i < pos.count; i++) v.fromBufferAttribute(pos, i).applyMatrix4(matrix).toArray(q, i * 3);
      for (let i = 0; i < ix.count; i += 3) {
        const a = ix.getX(i) * 3, b = ix.getX(i + 1) * 3, c = ix.getX(i + 2) * 3; const z0 = Math.min(q[a + 1], q[b + 1], q[c + 1]); if (z0 > 3) continue;
        const e = Math.max(Math.hypot(q[a] - q[b], q[a + 1] - q[b + 1], q[a + 2] - q[b + 2]), Math.hypot(q[c] - q[b], q[c + 1] - q[b + 1], q[c + 2] - q[b + 2]), Math.hypot(q[a] - q[c], q[a + 1] - q[c + 1], q[a + 2] - q[c + 2])), m = Math.min(40, Math.ceil(e / .11)); if (e < 1e-6) continue; { const g = this.groundHeight((q[a] + q[b] + q[c]) / 3, (q[a + 2] + q[b + 2] + q[c + 2]) / 3); if (z0 > g + 3 + e || Math.max(q[a + 1], q[b + 1], q[c + 1]) < g - .6 - e) continue; }
        for (let s = 0; s <= m; s++) for (let t = 0; t <= m - s; t++) {
          const f = s / m, g = t / m, w = 1 - f - g, x = q[a] * w + q[b] * f + q[c] * g, y = q[a + 1] * w + q[b + 1] * f + q[c + 1] * g, z = q[a + 2] * w + q[b + 2] * f + q[c + 2] * g, floor = Math.max(this.groundHeight(x, z), WATER - .35);
          if (y < floor || y > floor + 1.5) continue;
          if (low || y < floor + .2) { const i = Math.round((x / WORLD + .5) * (S - 1)), j = Math.round((z / WORLD + .5) * (S - 1)); if (i >= 0 && j >= 0 && i < S && j < S) this.top[j * S + i] = Math.max(this.top[j * S + i], y); }
          else { const i = at(x), j = at(z); if (i >= 0 && j >= 0 && i < n && j < n) solid[j * n + i] = 1; }
        }
      }
    }
    // Nooks too tight to turn round in are closed off, so nothing can ever get wedged. What is left has only gentle hollows.
    const tight = 1.05 / cell, free = distances(solid, n), open = new Uint8Array(n * n), queue = [at(-9) + at(5) * n]; open[queue[0]] = 1;
    for (let h = 0; h < queue.length; h++) { const i = queue[h], x = i % n; for (const j of [x ? i - 1 : -1, x < n - 1 ? i + 1 : -1, i - n, i + n]) if (j >= 0 && j < n * n && !open[j] && free[j] > tight) { open[j] = 1; queue.push(j); } }
    const reach = distances(open, n), shut = new Uint8Array(n * n), room = new Uint8Array(n * n); for (let i = 0; i < n * n; i++) { shut[i] = reach[i] > tight - .5 ? 1 : 0; room[i] = 1 - shut[i]; }
    const out = distances(shut, n), into = distances(room, n); this.field = new Float32Array(n * n); for (let i = 0; i < n * n; i++) this.field[i] = (out[i] > 0 ? out[i] - .5 : .5 - into[i]) * cell;
    haunts(this); this.mesh = free; // distance to the untouched outline, kept for tests
  }
  // Distance to the nearest trunk, boulder or log, and to the edge of the world. Negative inside.
  still(x, z) { const d = Math.min(this.field ? bilinear(this.field, F, BOX, x, z) : 9, RANGE - Math.hypot(x, z)); return z < -50 ? Math.min(d, cliffAt(x, z).d) : d; }
  // `backs` are large animals lying on the ground, whose backs are ground too: how high they stand here, or -99.
  back(x, z) { let h = -99; if (this.backs) for (const c of this.backs) h = Math.max(h, c.crown(x, z)); return h; }
  over(x, z) { const h = this.height(x, z); return this.backs?.length ? Math.max(h, this.back(x, z)) : h; }
  // `guest` is an animal that others have to go around; only Survival has one.
  clearance(x, z) { const d = this.still(x, z); return this.guest ? Math.min(d, this.guest(x, z)) : d; }
  away(x, z, out, still) { const e = .16, k = still ? 'still' : 'clearance', gx = this[k](x + e, z) - this[k](x - e, z), gz = this[k](x, z + e) - this[k](x, z - e), l = Math.hypot(gx, gz) || 1; out.x = gx / l; out.z = gz / l; return out; }
  // Keep a circle out of everything solid; returns true when it had to be moved.
  resolve(p, r) {
    let hit = false; const g = this.push ||= {};
    for (let i = 0; i < 4; i++) { const d = this.clearance(p.x, p.z); if (d >= r - .001) break; this.away(p.x, p.z, g); p.x += g.x * (r - d); p.z += g.z * (r - d); hit = true; }
    return hit;
  }
  coverAt(x, z) { let v = 0; for (const c of this.cover) v = Math.max(v, smooth(c.r + .2, c.r - 1.2, Math.hypot(c.x - x, c.z - z))); return v; }
}

// Tube with a varying radius and slightly irregular section; used for roots, vines and the arena's root ring.
export function limb(points, sides, uvScale, rough = .12) {
  const n = points.length, pos = new Float32Array(n * (sides + 1) * 3), uv = new Float32Array(n * (sides + 1) * 2), index = [];
  const p = (i) => points[clamp(i, 0, n - 1)], t = new THREE.Vector3(), up = new THREE.Vector3(), side = new THREE.Vector3(); let along = 0;
  for (let i = 0; i < n; i++) {
    const a = p(i - 1), b = p(i + 1), c = p(i);
    t.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize(); up.set(0, 1, 0); if (Math.abs(t.y) > .9) up.set(1, 0, 0);
    side.crossVectors(t, up).normalize(); up.crossVectors(side, t);
    if (i) along += Math.hypot(c.x - p(i - 1).x, c.y - p(i - 1).y, c.z - p(i - 1).z);
    for (let k = 0; k <= sides; k++) {
      const th = k / sides * TAU, r = c.r * (1 + rough * (noise(Math.cos(th) * 1.4 + along * .5 + c.r * 90, Math.sin(th) * 1.4 + along * .3) + .5 * noise(Math.cos(th) * 3 + along * 1.4, Math.sin(th) * 3)));
      const at = i * (sides + 1) + k, cs = Math.cos(th) * r, sn = Math.sin(th) * r;
      pos[at * 3] = c.x + side.x * cs + up.x * sn; pos[at * 3 + 1] = c.y + side.y * cs + up.y * sn; pos[at * 3 + 2] = c.z + side.z * cs + up.z * sn;
      uv[at * 2] = k / sides * Math.max(1, Math.round(c.r * TAU * uvScale)); uv[at * 2 + 1] = along * uvScale;
      if (i < n - 1 && k < sides) { const q = at + sides + 1; index.push(at, at + 1, q, at + 1, q + 1, q); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

export const MOSS_HEAD = 'uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;';
export const mossUniforms = (tex) => ({ uMoss: { value: tex.moss_d }, uMossN: { value: tex.moss_n } });
// Living moss gathers on the upward faces of bark and rock.
export const mossColor = (amount, tile = '1.1') => /* glsl */`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${tile} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${amount}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;

export function buildGround(terrain, tex) {
  const g = new THREE.PlaneGeometry(WORLD, WORLD, G - 1, G - 1); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, mix = new Float32Array(G * G * 3), field = new Uint16Array(G * G * 4), half = THREE.DataUtils.toHalfFloat;
  const shade = new Float32Array(G * G).fill(1), at = (v, e) => clamp(Math.floor((v / WORLD + .5) * (G - 1)) + e, 0, G - 1); // it thins out round every trunk
  for (const t of terrain.trees) for (let j = at(t.z - t.r - 1, 0); j <= at(t.z + t.r + 1, 1); j++) for (let i = at(t.x - t.r - 1, 0); i <= at(t.x + t.r + 1, 1); i++) { const k = j * G + i, q = Math.hypot(t.x - p.getX(k), t.z - p.getZ(k)); if (q < t.r + 1) shade[k] *= smooth(t.r * .9, t.r + 1, q); }
  for (let i = 0; i < G * G; i++) {
    const x = p.getX(i), z = p.getZ(i), y = terrain.ground[i], d = waterDistance(x, z), a = arenaDistance(x, z);
    p.setY(i, y);
    const moss = smooth(-.22, .16, fbm(x * .09 + 7, z * .09, 3) + smooth(4.5, .5, d) * .16 - .02);
    mix[i * 3] = moss; mix[i * 3 + 1] = smooth(1.5, -.3, d); mix[i * 3 + 2] = .82 + .3 * fbm(x * .3, z * .3, 2);
    // Grass: tall outside the clearing, only low tufts where Classic is played.
    let grass = smooth(-.26, .16, fbm(x * .16 + 90, z * .16, 3) + .06) * smooth(.1, .9, d);
    grass *= a < 0 ? .40 + .3 * smooth(-3, 0, a) : lerp(.62, 1, smooth(0, 5, a));
    grass *= shade[i];
    if (x < -48) { const c = caveDistance(x, z); grass *= smooth(1.2, 3.4, c); mix[i * 3] = Math.min(mix[i * 3], .35 + .65 * smooth(0, 3, c)) - .9 * smooth(0, -1.5, c); }
    if (z > 45) mix[i * 3] -= .75 * smooth(2.5, -.5, swampDistance(x, z)); if (z < -50) grass *= smooth(.2, 1.5, Math.abs(cliffAt(x, z).d));
    field[i * 4] = half(y); field[i * 4 + 1] = half(grass); field[i * 4 + 2] = half(moss); field[i * 4 + 3] = half(1);
  }
  g.setAttribute('aMix', new THREE.BufferAttribute(mix, 3)); g.computeVertexNormals();
  const heights = new THREE.DataTexture(field, G, G, THREE.RGBAFormat, THREE.HalfFloatType);
  heights.minFilter = heights.magFilter = THREE.LinearFilter; heights.needsUpdate = true; shared.uHeight.value = heights;
  const uv = g.attributes.uv; for (let i = 0; i < G * G; i++) uv.setXY(i, p.getX(i) / 7.5, p.getZ(i) / 7.5);
  const m = new THREE.MeshStandardMaterial({ map: tex.ground_d, normalMap: tex.ground_n, roughness: .96, normalScale: new THREE.Vector2(1, 1) });
  jungle(m, {
    tag: 'ground', uniforms: { ...mossUniforms(tex), uTracks: shared.uTracks, uTracksAt: shared.uTracksAt },
    vertexHead: 'attribute vec3 aMix; varying vec3 vMix;', vertex: 'vMix = aMix;',
    fragmentHead: /* glsl */`uniform sampler2D uMoss, uMossN, uTracks; uniform vec4 uTracksAt; varying vec3 vMix; float jMoss, jSoft, jSilt; vec2 jBend, jLean; vec3 jMark;
      vec3 jTracks(vec2 p) { return texture2D(uTracks, (p - uTracksAt.xy) / uTracksAt.z + .5).rgb; }`,
    color: /* glsl */`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${WATER} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${WATER} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y);
      // Black silt round the swamp, smooth and wet, with a few leaves trodden into it.
      jSilt = jSwamp(jw.xz) * smoothstep(.55, -.05, jw.y - .25 * jCloud(jw.xz * .7)); if (jSilt > 0.) { float g = jCloud(jw.xz * 3.1), f = jCloud(jw.xz * 14.); vec3 silt = mix(vec3(.052, .040, .026), vec3(.115, .088, .055), g * g * .8 + f * .25); jSilt *= 1. - .75 * smoothstep(.60, .74, jCloud(jw.xz * 2.2 + 8.)); diffuseColor.rgb = mix(diffuseColor.rgb, silt, jSilt); jMoss *= 1. - jSilt; }
      // Footprints and trails: deep in the mud by the water, shallower on dry soil, only a flattening in moss.
      jMark = vec3(0.); jLean = vec2(0.); jSoft = 0.; vec2 at = abs(jw.xz - uTracksAt.xy) / uTracksAt.z; float in1 = uTracksAt.w > 0. ? smoothstep(.5, .44, max(at.x, at.y)) * smoothstep(${WATER} - .06, ${WATER} + .02, jw.y) : 0.;
      if (in1 > 0.) { vec2 rough = (vec2(jCloud(jw.xz * 7.), jCloud(jw.xz * 7. + 31.)) - .5) * .045, p = jw.xz + rough; jMark = jTracks(p) * in1; jSoft = mix(.78, 1., vMix.y) * (1. - jMoss * .30);
        if (jMark.x + jMark.y > .004) { float e = uTracksAt.w * 1.2; vec3 a = jTracks(p + vec2(e, 0.)), b = jTracks(p - vec2(e, 0.)), c = jTracks(p + vec2(0., e)), d = jTracks(p - vec2(0., e)); jLean = vec2((a.y - b.y) * .55 - (a.x - b.x), (c.y - d.y) * .55 - (c.x - d.x)) * in1 * jSoft; }
        float grain = .75 + .5 * jCloud(jw.xz * 23.), press = jMark.x * jSoft; vec3 earth = mix(texture2D(map, jUv, 3.).rgb * mix(vec3(.58, .50, .44), vec3(.23, .20, .18), jMoss) * vMix.z, diffuseColor.rgb * mix(.60, .26, jMoss), mix(.55, .65, jMoss)) * grain; diffuseColor.rgb = mix(diffuseColor.rgb, earth, min(mix(.88, .94, jMoss), press * 1.9)); diffuseColor.rgb *= 1. - .60 * smoothstep(.10, .40, jMark.x) * smoothstep(.80, .45, jMark.x) * jSoft; diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(map, jUv, 2.).rgb * vec3(1.5, 1.38, 1.2) * vMix.z * (grain * .6 + .5), jMark.y * jSoft * mix(.85, .6, jMoss));
        jMark.z *= smoothstep(.12, .55, jMark.z + (jCloud(jw.xz * 5.) - .5) * .55); diffuseColor.rgb *= 1. - .50 * jMark.z * (1. - .85 * press); } }`,
    rough: 'roughnessFactor = mix(roughnessFactor, .42, vMix.y); roughnessFactor = mix(roughnessFactor, .30, jSilt); roughnessFactor = mix(roughnessFactor, .24, jMark.z * .85); roughnessFactor = mix(roughnessFactor, .55, jMark.x * jSoft * .4);',
    normal: 'normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.)); if (jSilt > 0.) { vec2 w = jWorld().xz; float a = jCloud(w * 5.), b = jCloud(w * 5. + vec2(.35, 0.)), c = jCloud(w * 5. + vec2(0., .35)); normal = normalize(mix(normal, normalize(normalize(tbn[2]) + (viewMatrix * vec4(a - b, 0., a - c, 0.)).xyz * .5), jSilt * .9)); } if (jMark.x > 0.) normal = normalize(mix(normal, normalize(tbn[2]), min(.8, jMark.x * jSoft))); normal = normalize(normal - (viewMatrix * vec4(jLean.x, 0., jLean.y, 0.)).xyz * 1.5);'
  });
  return tiled(g, m, 8, false);
}

export function barkMaterial(tex, amount = '.0', cut = true, tag = 'bark') {
  return jungle(new THREE.MeshStandardMaterial({ map: tex.bark_d, normalMap: tex.bark_n, roughness: .92 }), {
    tag: tag + amount, cut, uniforms: mossUniforms(tex), fragmentHead: MOSS_HEAD.replace('varying vec2 vJ;', ''), color: mossColor(amount) });
}

// Splits a world-sized mesh into tiles that share one set of vertices, so whatever is off screen is never drawn.
export function tiled(geometry, material, count, castShadow) {
  const p = geometry.attributes.position.array, idx = geometry.index.array, bins = Array.from({ length: count * count }, () => []), group = new THREE.Group();
  for (let i = 0; i < idx.length; i += 3) {
    const cell = (o) => clamp(((p[idx[i] * 3 + o] + p[idx[i + 1] * 3 + o] + p[idx[i + 2] * 3 + o]) / 3 / WORLD + .5) * count | 0, 0, count - 1);
    bins[cell(2) * count + cell(0)].push(idx[i], idx[i + 1], idx[i + 2]);
  }
  for (const bin of bins) {
    if (!bin.length) continue;
    const g = new THREE.BufferGeometry(), box = new THREE.Box3(), v = new THREE.Vector3();
    for (const k in geometry.attributes) g.setAttribute(k, geometry.attributes[k]);
    g.setIndex(bin); for (const i of bin) box.expandByPoint(v.fromArray(p, i * 3)); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(g, material); mesh.castShadow = castShadow; mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}

export function buildRoots(terrain, tex) {
  return tiled(mergeGeometries(terrain.roots.map((pts) => limb(pts, 7, .45))), barkMaterial(tex, '.12', false, 'root'), 8, true);
}

// Classic's edge: a tangle of moss-covered roots around the clearing.
export function buildRing(terrain, tex) {
  const parts = [], rnd = random(12), at = (t, out) => {
    const sx = ARENA.x - ARENA.corner, sz = ARENA.z - ARENA.corner, c = ARENA.corner, arc = c * Math.PI / 2, total = 4 * (sx + sz) + 4 * arc;
    let d = ((t % 1) + 1) % 1 * total;
    const legs = [[2 * sz, 1, 0, 0, 1], [arc, 1, 1, 0], [2 * sx, 0, 1, -1, 0], [arc, -1, 1, 1], [2 * sz, -1, 0, 0, -1], [arc, -1, -1, 2], [2 * sx, 0, -1, 1, 0], [arc, 1, -1, 3]];
    for (const l of legs) {
      if (d > l[0]) { d -= l[0]; continue; }
      if (l.length === 5) return [l[1] * (ARENA.x + out) + l[3] * (d - sx), l[2] * (ARENA.z + out) + l[4] * (d - sz)];
      const a = (l[3] + d / arc) * Math.PI / 2; return [l[1] * sx + Math.cos(a) * (c + out), l[2] * sz + Math.sin(a) * (c + out)];
    }
    return [ARENA.x, 0];
  };
  for (let k = 0; k < 3; k++) {
    const pts = [], n = 300, base = [.5, .3, .24][k];
    for (let i = 0; i <= n; i++) {
      const t = i / n, w = Math.sin(t * TAU * (5 + k * 2) + k * 2) * (k ? .42 : .14), [x, z] = at(t, .75 + (k - .6) * .24 + w), y = Math.max(terrain.groundHeight(x, z), WATER - .1);
      pts.push({ x, z, y: y + base * .35 + (k ? .22 + .3 * Math.sin(t * TAU * (7 + k * 3) + k) : 0), r: base * (1 + .28 * Math.sin(t * TAU * 6 + k) * Math.cos(t * TAU)) });
    }
    parts.push(limb(pts, 10, .4, .2));
  }
  for (let i = 0; i < 40; i++) {
    const t = rnd(), [x, z] = at(t, .8), a = rnd() * TAU, len = rnd.range(1.2, 2.6), pts = [];
    const y = Math.max(terrain.groundHeight(x, z), WATER) + .35;
    for (let j = 0; j <= 7; j++) { const q = j / 7 - .5; pts.push({ x: x + Math.cos(a) * q * len, z: z + Math.sin(a) * q * len * .6, y: y - q * q * 2.4 + .1, r: .13 * (1 - Math.abs(q)) + .03 }); }
    parts.push(limb(pts, 6, .6));
  }
  const mesh = new THREE.Mesh(mergeGeometries(parts), barkMaterial(tex, '.34', false, 'ring'));
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
