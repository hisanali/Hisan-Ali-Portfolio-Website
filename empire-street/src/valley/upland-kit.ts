// The pieces the mountain is furnished with: rock, rails, waymarks, camp, chapel, inn and the hut at the
// top, and the animals that live there. Metres, facing +z, standing on y = 0 unless said.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { wallLantern } from './details';

type B = Builder;
const TAU = Math.PI * 2, DARK = 0x54392a, WOOD = 0x8a5f41, PALE = 0xb98f62, STONE = 0x9b9384, IRON = 0x35494a, RED = 0xb8483a, CREAM = 0xf0e4c8, MOSS = 0x71824a, SLATE = 0x6f6a72;

// ---- rock -------------------------------------------------------------------------------------------
/** A lump of rock with flat facets: a ball whose corners are pushed about. */
function boulder(b: B, r: number, x: number, y: number, z: number, color: number, seed: number, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const px = p.getX(i), py = p.getY(i), pz = p.getZ(i), k = r * (0.86 + 0.2 * Math.sin(px * 3.1 + seed * 2.3) * Math.cos(pz * 2.7 + seed) + 0.12 * Math.sin(py * 5.3 + seed * 1.7));
    p.setXYZ(i, px * k * sx, py * k * sy, pz * k * sz);
  }
  g.computeVertexNormals(); b.custom(g, color, x, y, z, { ry: seed });
}
/** How high the stone built so far reaches at x, z; the lowest useful height where there is none. */
function reach(g: THREE.BufferGeometry, x: number, z: number, least: number) {
  const p = g.getAttribute('position'), index = g.getIndex(), n = index ? index.count : p.count, at = (i: number) => index ? index.getX(i) : i;
  let best = least;
  for (let i = 0; i < n; i += 3) {
    const a = at(i), c = at(i + 1), e = at(i + 2), ax = p.getX(a), az = p.getZ(a), bx = p.getX(c) - ax, bz = p.getZ(c) - az, cx = p.getX(e) - ax, cz = p.getZ(e) - az, d = bx * cz - cx * bz;
    if (Math.abs(d) < 1e-9) continue;
    const u = ((x - ax) * cz - cx * (z - az)) / d, w = (bx * (z - az) - (x - ax) * bz) / d;
    if (u >= 0 && w >= 0 && u + w <= 1) best = Math.max(best, p.getY(a) + u * (p.getY(c) - p.getY(a)) + w * (p.getY(e) - p.getY(a)));
  }
  return best;
}
/** Part of a cliff, about four metres wide and five high, standing out of the slope behind it. */
export function crag(b: B, seed: number) {
  const tones = [0x8b8377, 0x7c766d, 0x988f80, 0x857a6a], r = (i: number) => { const s = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return s - Math.floor(s); };
  boulder(b, 1.75, 0, 1.3, -0.5, tones[seed % 4], seed + 0.3, 1.1, 1.5, 0.8);
  boulder(b, 1.2, -1.5, 0.7, -0.1, tones[(seed + 1) % 4], seed + 1.7, 1, 1.35, 0.8); boulder(b, 1.15, 1.45, 0.9, -0.2, tones[(seed + 2) % 4], seed + 3.1, 0.95, 1.5, 0.85);
  boulder(b, 0.8, 0.5 - r(1), 3.4, -0.75, tones[(seed + 3) % 4], seed + 4.4, 1.2, 0.8, 0.9); boulder(b, 0.55, 0.7, 0.1, 0.75, tones[(seed + 1) % 4], seed + 5.2); boulder(b, 0.42, -0.8, 0.05, 0.85, tones[seed % 4], seed + 6.8);
  // Moss and grass grow on the stone itself, wherever its top happens to be.
  const stone = b.geometry(), top = (x: number, z: number) => reach(stone, x, z, -9); b.custom(stone.clone(), null, 0, 0, 0);
  for (let i = 0; i < 4; i++) { const x = -1.5 + i + r(i) * 0.5, z = -0.35 + 0.3 * r(i + 7); if (top(x, z) > 0) b.sphere(0.34 + 0.2 * r(i + 2), i % 2 ? MOSS : 0x5f7a45, x, top(x, z) - 0.02, z, { seg: 7, rings: 4, sy: 0.35 }); }
  for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { const x = -1 + i + Math.sin(k * 1.6) * 0.12, z = 0.1 + Math.cos(k * 1.6) * 0.1; if (top(x, z) > 0) b.cone(0.05, 0.5, k % 2 ? 0x6e8b48 : 0x86a052, x, top(x, z) - 0.09, z, { seg: 4, rx: 0.3, rz: (k - 1.5) * 0.25 }); }
}
export function cragFar(b: B, seed: number) { boulder(b, 1.8, 0, 1.4, -0.5, [0x8b8377, 0x7c766d, 0x988f80, 0x857a6a][seed % 4], seed + 0.3, 1.5, 1.5, 0.85); }
/** Two and a half metres of dry stone wall that holds back a cutting. */
export function holding(b: B, seed: number) {
  b.box(2.56, 1.3, 0.3, shade(STONE, -0.16), 0, -0.3, -0.12);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { const w = 0.62 + 0.06 * Math.sin(i * 5 + k * 3 + seed); b.box(w, 0.3, 0.34, shade(STONE, 0.07 * Math.sin(i * 7.7 + k * 4.1 + seed * 2)), -1.28 + 0.32 + i * 0.64 + (k % 2 ? 0.12 : -0.06), -0.2 + k * 0.31, 0.04 - k * 0.03, { r: 0.07, rz: 0.03 * Math.sin(i * 3 + k) }); }
  for (let i = 0; i < 3; i++) b.box(0.88, 0.14, 0.52, shade(STONE, i % 2 ? 0.08 : 0.02), -0.85 + i * 0.86, 1.02, -0.08, { r: 0.05, rz: 0.02 * (i - 1) });
  if (seed % 3 !== 1) b.sphere(0.26, MOSS, 0.7 - seed * 0.6, 1.1, 0.02, { seg: 7, rings: 4, sy: 0.4, sx: 1.6 });
}

// ---- along the road ------------------------------------------------------------------------------------
/** Two and a half metres of guard rail: a split log on short posts, with a pale band to catch the lamps. */
export function guard(b: B, seed: number) {
  for (const s of [-1, 1]) { b.cyl(0.1, 0.12, 1.5, DARK, s * 0.66, -0.75, -0.1, { seg: 7 }); b.box(0.13, 0.12, 0.03, CREAM, s * 0.66, 0.58, 0.005); }
  b.cyl(0.115, 0.13, 2.52, seed ? WOOD : shade(WOOD, 0.06), 0, 0.5 - 1.26, 0.02, { rz: Math.PI / 2 + 0.008, seg: 8 }); b.cyl(0.08, 0.09, 2.52, shade(WOOD, -0.08), 0, 0.16 - 1.26, -0.02, { rz: Math.PI / 2, seg: 7 });
}
export function guardFar(b: B) { b.box(2.52, 0.2, 0.14, WOOD, 0, 0.4, 0); for (const s of [-1, 1]) b.box(0.18, 0.9, 0.16, DARK, s * 0.66, -0.4, -0.1); }
/** A bend board: painted arrows that point the way round. `turn` is 1 when the road goes to the right. */
export function bendBoard(b: B, turn: 1 | -1) {
  for (const s of [-1, 1]) b.box(0.1, 1.9, 0.1, DARK, s * 0.48, -0.6, -0.06);
  b.box(1.3, 0.62, 0.06, RED, 0, 0.72, 0, { r: 0.02 });
  for (const s of [-1, 0, 1]) b.fin([[-0.12, -0.22], [0.02, -0.22], [0.16, 0], [0.02, 0.22], [-0.12, 0.22], [0.02, 0]].map(([x, y]) => [x * turn, y] as [number, number]), 0.02, CREAM, s * 0.4, 1.03, 0.035);
}

// ---- along the trails ----------------------------------------------------------------------------------
/** A waymark: a hewn post with a painted band and an arm for each way, `turns` from the post's own front. */
export function waymark(b: B, turns: number[]) {
  b.box(0.2, 2.35 + turns.length * 0.08, 0.2, WOOD, 0, -0.35, 0, { r: 0.03 }); b.cone(0.17, 0.16, DARK, 0, 2 + turns.length * 0.08, 0, { seg: 4, ry: Math.PI / 4 });
  b.box(0.215, 0.12, 0.215, 0xe2b64a, 0, 0.86, 0); b.sphere(0.3, 0x8d8b7e, 0.16, 0, 0.1, { seg: 7, rings: 4, sy: 0.5 }); b.sphere(0.22, 0x9a9688, -0.16, 0, 0.12, { seg: 7, rings: 4, sy: 0.6 });
  turns.forEach((a, i) => { b.push(0, 1.86 - i * 0.32, 0, a); b.fin([[-0.02, -0.13], [1.2, -0.13], [1.38, 0], [1.2, 0.13], [-0.02, 0.13]], 0.05, i % 2 ? PALE : shade(PALE, 0.06), 0, 0, 0.13); b.pop(); });
}
export function fallenLog(b: B, seed: number) {
  b.cyl(0.24, 0.3, 3, 0x7d6450, 0, 0.24 - 1.5, 0, { rz: Math.PI / 2, seg: 9 }); b.cyl(0.235, 0.235, 0.02, 0xc9a77c, -1.505, 0.23, 0, { rz: Math.PI / 2, seg: 9 }); b.cyl(0.16, 0.16, 0.02, 0xa98560, -1.52, 0.23, 0, { rz: Math.PI / 2, seg: 8 });
  b.cyl(0.05, 0.1, 0.6, 0x7d6450, 0.7, 0.38, 0.06, { rx: 0.5, rz: -0.4, seg: 6 });
  for (let i = 0; i < 4; i++) b.sphere(0.24, i % 2 ? MOSS : 0x5f7a45, -1 + i * 0.62, 0.42, 0.02 * i, { seg: 7, rings: 4, sy: 0.32, sx: 1.4 });
  for (let i = 0; i < 5; i++) mushroom(b, -0.9 + i * 0.32, 0.12 + (i % 2) * 0.14, 0.27, 0.6 + 0.12 * ((i + seed) % 3), seed % 2 ? 0xd9b98a : 0xc8513c);
}
function mushroom(b: B, x: number, y: number, z: number, k: number, cap: number, root = 0) { b.cyl(0.022 * k, 0.03 * k, 0.13 * k + root, CREAM, x, y - root, z, { seg: 6 }); b.sphere(0.085 * k, cap, x, y + 0.13 * k, z, { seg: 8, rings: 5, sy: 0.62 }); }
export function stump(b: B, seed: number) {
  b.cyl(0.34, 0.46, 0.5, 0x7d6450, 0, -0.06, 0, { seg: 9 }); b.cyl(0.33, 0.33, 0.02, 0xc9a77c, 0, 0.44, 0, { seg: 9 }); b.cyl(0.2, 0.2, 0.01, 0xb18a62, 0, 0.46, 0, { seg: 8 });
  for (let i = 0; i < 4; i++) b.sphere(0.16, 0x7d6450, Math.sin(i * 1.7 + seed) * 0.44, 0.02, Math.cos(i * 1.7 + seed) * 0.44, { seg: 6, rings: 4, sy: 0.6 });
  for (let i = 0; i < 4; i++) mushroom(b, Math.sin(i * 0.5 + seed) * (0.5 + 0.08 * i), 0, Math.cos(i * 0.5 + seed) * (0.5 + 0.08 * i), 0.9 + 0.3 * (i % 2), seed % 2 ? 0xc8513c : 0xd9b98a, 0.3);
}
export function fern(b: B, seed: number) {
  b.cone(0.13, 0.62, 0x5a6b3c, 0, -0.42, 0, { seg: 6 });
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + seed, long = 0.62 + 0.14 * Math.sin(i * 2.3 + seed); for (let k = 0; k < 4; k++) { const t = (k + 0.5) / 4, r = long * t, y = 0.42 * Math.sin(t * 2.3); b.box(0.2 * (1 - t * 0.72), 0.012, long / 4 + 0.03, (i + k) % 2 ? 0x5c8443 : 0x6e9850, Math.sin(a) * r, y, Math.cos(a) * r, { ry: a, rx: 0.9 * (t - 0.52) + 0.0 }); } }
}
/** A cairn: flat stones, each a little smaller. */
export function cairn(b: B) { for (let i = 0; i < 8; i++) b.sphere(0.62 - i * 0.066, shade(STONE, 0.08 * Math.sin(i * 2.7)), 0.05 * Math.sin(i * 2.2), 0.12 + 0.28 * i * (1.12 - 0.066 * i), 0.05 * Math.cos(i * 1.9), { seg: 8, rings: 5, sy: 0.28, ry: i }); }
export function picnicTable(b: B) {
  for (let i = 0; i < 4; i++) b.box(1.9, 0.05, 0.19, shade(PALE, 0.04 * Math.sin(i * 3)), 0, 0.72, -0.31 + i * 0.205, { r: 0.015 });
  for (const s of [-1, 1]) { b.box(1.9, 0.05, 0.26, shade(PALE, -0.04), 0, 0.42, s * 0.76, { r: 0.015 }); b.box(0.09, 0.07, 1.62, DARK, s * 0.66, 0.35, 0); for (const q of [-1, 1]) b.box(0.09, 0.86, 0.09, DARK, s * 0.66, -0.06, q * 0.46, { rx: -q * 0.42 }); }
  b.cyl(0.09, 0.07, 0.13, 0x6fa09a, 0.3, 0.77, 0.05, { seg: 8 }); b.box(0.42, 0.03, 0.3, 0xc9604c, -0.32, 0.77, 0.02, { ry: 0.2 }); b.sphere(0.07, 0xd9a24a, -0.28, 0.84, 0, { seg: 7, rings: 5 });
}
/** A ridge tent with its door tied back; a lamp glows inside. */
export function tent(b: B, lit: B, look: number) {
  const c = [0xd08a3e, 0x5f8a80, 0xb8584a][look % 3], h = 1.7, w = 1.25, l = 2.5, s = Math.hypot(h, w), a = Math.atan2(w, h);
  for (const q of [-1, 1]) { b.box(0.05, s, l, q > 0 ? c : shade(c, -0.05), q * w / 2, h / 2 - s / 2, 0, { rz: q * a, r: 0.02 }); b.box(0.07, s, 0.07, CREAM, q * w / 2, h / 2 - s / 2, l / 2, { rz: q * a }); }
  b.fin([[-w, 0], [w, 0], [0, h]], 0.04, shade(c, -0.1), 0, 0, -l / 2 + 0.04); lit.fin([[-0.85, 0.05], [0.85, 0.05], [0, 1.24]], 0.02, 0xffc36e, 0, 0, l / 2 - 0.75);
  b.fin([[-w, 0], [w, 0], [0, h]], 0.02, 0x5b4030, 0, 0, l / 2 - 0.8); for (const q of [-1, 1]) b.fin([[q * w, 0], [q * 0.42, 0], [0, h - 0.08]], 0.04, shade(c, 0.08), 0, 0, l / 2 - 0.02);
  b.cyl(0.035, 0.035, l + 0.3, DARK, 0, h - (l + 0.3) / 2, 0, { rx: Math.PI / 2, seg: 6 }); for (const q of [-1, 1]) for (const v of [-1, 1]) b.box(0.05, 0.6, 0.05, DARK, q * (w + 0.4), -0.42, v * (l / 2 + 0.1), { rz: -q * 0.4 });
  b.box(0.9, 0.06, 1.7, 0x4c6687, 0, 0.02, 0.35, { r: 0.02 }); b.box(0.6, 0.12, 0.3, CREAM, 0, 0.06, -0.4, { r: 0.05 });
}
/** An open log shelter with a bench along the back and a stove; walkers wait out the rain here. */
export function shelter(b: B, lit: B) {
  for (const s of [-1, 1]) { for (let k = 0; k < 6; k++) b.cyl(0.14, 0.14, 2.7, shade(WOOD, 0.05 * Math.sin(k * 3 + s)), s * 1.95, 0.14 + k * 0.27 - 1.35, -0.1, { rx: Math.PI / 2, seg: 8 }); for (const v of [-1.25, 1.15]) b.cyl(0.14, 0.15, 2.5, DARK, s * 1.95, -0.1, v, { seg: 8 }); }
  for (let k = 0; k < 8; k++) b.cyl(0.14, 0.14, 4.1, shade(WOOD, 0.05 * Math.sin(k * 2.1)), 0, 0.14 + k * 0.27 - 2.05, -1.25, { rz: Math.PI / 2, seg: 8 });
  b.box(4.2, 0.1, 2.9, PALE, 0, -0.04, -0.05); b.box(3.4, 0.08, 0.5, PALE, 0, 0.42, -0.86, { r: 0.02 }); for (const s of [-1, 0, 1]) b.box(0.1, 0.42, 0.4, DARK, s * 1.4, 0.04, -0.86);
  for (let i = 0; i < 9; i++) { const v = -1.75 + i * 0.44; b.box(4.9, 0.1, 0.47, shade(0x6d6250, 0.06 * Math.sin(i * 2.7)), 0, 2.36 + (v + 1.75) * 0.17, v, { rx: -0.17, r: 0.02 }); }
  b.box(4.86, 0.06, 3.9, DARK, 0, 2.62, 0, { rx: -0.17 }); b.sphere(0.5, MOSS, -1.3, 2.62, -1, { seg: 8, rings: 4, sy: 0.2, sx: 1.6 }); b.sphere(0.4, 0x5f7a45, 0.9, 2.9, 0.4, { seg: 8, rings: 4, sy: 0.2, sx: 1.6 });
  wallLantern(b, lit, 1.5, 2.1, 1.24); b.box(0.7, 0.5, 0.03, 0xe6d6b0, -0.9, 1.3, -1.09); b.box(0.5, 0.02, 0.02, 0x7a9a5c, -0.95, 1.55, -1.07); b.box(0.3, 0.02, 0.02, RED, -0.8, 1.45, -1.07);
}
/** A paper lantern on a bent pole. */
export function lanternPole(b: B, lit: B, c: number) {
  b.cyl(0.04, 0.06, 2.5, DARK, 0, -0.2, 0, { seg: 6 }); b.box(0.5, 0.05, 0.05, DARK, 0.22, 2.24, 0); b.box(0.02, 0.2, 0.02, DARK, 0.42, 2.05, 0);
  b.sphere(0.21, c, 0.42, 1.84, 0, { seg: 10, rings: 7, sy: 1.15 }); lit.sphere(0.216, 0xffc878, 0.42, 1.84, 0, { seg: 10, rings: 7, sy: 1.13 }); b.cyl(0.1, 0.1, 0.05, DARK, 0.42, 1.57, 0, { seg: 8 }); b.cyl(0.1, 0.1, 0.05, DARK, 0.42, 2.06, 0, { seg: 8 });
}

// ---- the top -------------------------------------------------------------------------------------------
/** A slanted slab with the valley carved into it: ridge, river, town and sea. */
export function reliefTable(b: B) {
  b.box(0.5, 0.86, 0.4, STONE, 0, 0, 0, { r: 0.05 }); b.push(0, 0.98, 0); b.box(2, 0.12, 1.05, shade(STONE, -0.12), 0, -0.08, 0, { rx: 0.32, r: 0.03 }); b.box(1.84, 0.04, 0.9, 0x8fae72, 0, 0.03, 0.012, { rx: 0.32 });
  const on = (u: number, v: number, h: number) => [u, 0.055 - v * 0.33 + h, v] as const;
  for (let i = 0; i < 7; i++) { const [x, y, z] = on(-0.75 + i * 0.25, -0.33, 0); b.cone(0.13, 0.14 + 0.05 * (i % 3), i % 2 ? 0x8b8377 : 0xb0a898, x, y, z, { seg: 5 }); }
  for (let i = 0; i < 9; i++) { const [x, y, z] = on(0.1 + 0.1 * Math.sin(i * 0.9), -0.28 + i * 0.07, 0.005); b.box(0.06, 0.012, 0.085, 0x4f8fa0, x, y, z, { rx: 0.32 }); }
  { const [x, y, z] = on(0, 0.37, 0); b.box(1.8, 0.03, 0.14, 0x3f7f98, x, y, z, { rx: 0.32 }); }
  for (let i = 0; i < 12; i++) { const [x, y, z] = on(-0.35 + (i % 6) * 0.15, 0.08 + 0.13 * Math.floor(i / 6), 0); b.box(0.07, 0.06, 0.06, [0xc9604c, CREAM, 0xd9a24a][i % 3], x, y, z); }
  b.pop();
}
export function flagpole(b: B) { b.cyl(0.05, 0.08, 7, CREAM, 0, 0, 0, { seg: 8 }); b.sphere(0.12, 0xd9ad58, 0, 7.05, 0, { seg: 8, rings: 6 }); b.cyl(0.5, 0.6, 0.4, STONE, 0, -0.1, 0, { seg: 9 }); }
/** Cloud Hut: a low stone café under a turf roof with its counter open to the terrace. */
export function hut(b: B, lit: B) {
  const w = 5.6, d = 4;
  b.box(w, 2.5, d, 0xb5ab98, 0, -0.3, 0); for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, k = i >> 1; b.box(0.5 + 0.2 * Math.sin(i * 3), 0.28, 0.08, shade(STONE, 0.1 * Math.sin(i * 5.1)), -2.45 + (k * 1.37) % 4.9, -0.1 + ((k * 0.61) % 2), s * (d / 2 + 0.01), { r: 0.03 }); }
  for (const s of [-1, 1]) for (const q of [-1, 1]) for (let k = 0; k < 6; k++) b.box(0.56 + 0.1 * (k % 2), 0.36, 0.52, shade(STONE, 0.06 * Math.sin(k * 3 + s)), s * (w / 2 - 0.1), -0.2 + k * 0.38, q * (d / 2 - 0.1), { r: 0.05 });
  // The counter, the window above it and the door.
  b.box(2.5, 1.1, 0.06, 0x4e3a2e, -0.85, 0.96, d / 2 + 0.04); lit.box(2.3, 0.94, 0.02, 0xffc87a, -0.85, 1.04, d / 2 + 0.08); b.box(2.7, 0.09, 0.62, PALE, -0.85, 0.9, d / 2 + 0.24, { r: 0.02 }); b.box(2.6, 0.08, 0.9, 0x5f8a80, -0.85, 2.1, d / 2 + 0.44, { rx: 0.28 });
  for (const x of [-2.1, 0.4]) b.box(0.08, 1.3, 0.08, DARK, x, 0.92, d / 2 + 0.08);
  for (let i = 0; i < 4; i++) b.cyl(0.07, 0.055, 0.11, [0xc9604c, CREAM, 0x5f8a80, 0xe0a848][i], -1.7 + i * 0.3, 0.99, d / 2 + 0.34, { seg: 8 }); b.sphere(0.17, 0xc48a4c, 0.02, 1.02, d / 2 + 0.3, { seg: 9, rings: 6, sy: 0.6 }); b.cyl(0.14, 0.14, 0.03, CREAM, 0.02, 0.98, d / 2 + 0.3, { seg: 10 });
  b.box(1, 1.95, 0.08, RED, 1.75, 0, d / 2 + 0.05, { r: 0.02 }); for (const y of [0.35, 1.4]) b.box(0.84, 0.1, 0.03, shade(RED, -0.14), 1.75, y, d / 2 + 0.1); b.sphere(0.05, 0xd9ad58, 1.4, 0.98, d / 2 + 0.12, { seg: 7, rings: 5 }); b.box(1.24, 0.14, 0.3, DARK, 1.75, 1.98, d / 2 + 0.06);
  // Turf over boards, with stones along the eaves and flowers in the grass.
  const run = d / 2 + 0.75, pitch = 0.42, l = run / Math.cos(pitch);
  for (const q of [-1, 1]) { b.box(w + 1.1, 0.12, l, DARK, 0, 2.18 + Math.tan(pitch) * run / 2 - 0.02, q * run / 2, { rx: q * pitch }); b.box(w + 1, 0.2, l - 0.1, q > 0 ? 0x74904c : 0x68844a, 0, 2.3 + Math.tan(pitch) * run / 2, q * (run / 2 - 0.02), { rx: q * pitch, r: 0.05 }); }
  for (let i = 0; i < 26; i++) { const q = i % 2 ? 1 : -1, v = 0.3 + ((i * 0.37) % 1) * (run - 0.7), y = 2.44 + Math.tan(pitch) * (run - v); b.cone(0.05, 0.34, i % 3 ? 0x8aa656 : 0x5f7f42, -3 + (i * 0.97) % 6, y, q * v, { seg: 4, rz: 0.2 * Math.sin(i) }); if (i % 4 === 0) b.sphere(0.06, [0xf2d060, CREAM, 0xd9798a][(i >> 2) % 3], -2.8 + (i * 1.31) % 5.6, y + 0.12, q * v, { seg: 6, rings: 4 }); }
  b.fin([[-d / 2, 0], [d / 2, 0], [0, Math.tan(pitch) * (d / 2) + 0.1]], w - 0.02, 0xa39a88, 0, 2.18, 0, { ry: Math.PI / 2 });
  b.box(0.8, 1.9, 0.7, STONE, -1.7, 2.5, -0.7, { r: 0.06 }); b.box(0.95, 0.14, 0.85, shade(STONE, -0.12), -1.7, 4.4, -0.7, { r: 0.03 }); b.cyl(0.16, 0.13, 0.4, 0xb8653f, -1.7, 4.5, -0.7, { seg: 8 });
  wallLantern(b, lit, 2.5, 1.95, d / 2 + 0.02);
}
export function hutFar(b: B) { b.box(5.6, 2.5, 4, 0xb5ab98, 0, -0.3, 0); b.fin([[-2.75, 0], [2.75, 0], [0, 1.25]], 6.6, 0x74904c, 0, 2.2, 0, { ry: Math.PI / 2 }); b.box(0.8, 1.9, 0.7, STONE, -1.7, 2.5, -0.7); b.box(1, 1.95, 0.08, RED, 1.75, 0, 2.05); }

// ---- the village green -----------------------------------------------------------------------------------
/** The chapel: limewashed, with a shingled spire over an open belfry. Its door is at the front. */
export function chapel(b: B, lit: B) {
  const lime = 0xf1e8d6, w = 4.4, d = 5.4, h = 3.4;
  b.box(w + 0.3, 0.9, d + 0.3, STONE, 0, -0.6, -0.6); b.box(w, h, d, lime, 0, 0.2, -0.6);
  for (const s of [-1, 1]) for (const v of [-2.4, -0.7, 1]) b.fin([[-0.18, 0], [0.5, 0], [0, 2.3], [-0.18, 2.3]], 0.42, shade(lime, -0.06), s * w / 2, 0.2, v, { ry: s > 0 ? 0 : Math.PI });
  const run = w / 2 + 0.4, a = 0.86, l = run / Math.cos(a), rise = Math.tan(a) * run;
  b.fin([[-w / 2, 0], [w / 2, 0], [0, Math.tan(a) * w / 2]], d - 0.04, lime, 0, h + 0.2, -0.6);
  for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const t = (k + 0.5) / 7; b.box(l / 7 + 0.09, 0.09, d + 0.7, shade(SLATE, 0.05 * Math.sin(k * 2.6 + s)), s * run * t, h + 0.12 + rise * (1 - t) + 0.02, -0.6, { rz: -s * a + s * 0.05 }); }
  // Tall windows of coloured glass down both sides.
  for (const s of [-1, 1]) for (const v of [-1.55, 0.15]) { b.box(0.08, 1.6, 0.74, 0x6e4a33, s * (w / 2 + 0.01), 1.1, v); b.cyl(0.37, 0.37, 0.08, 0x6e4a33, s * (w / 2 + 0.01), 2.66, v, { rz: Math.PI / 2, seg: 12 }); for (let k = 0; k < 6; k++) lit.box(0.02, 0.44, 0.24, [0xe8a94a, 0x6fa0a4, 0xd9694c, 0xf0cf7a, 0x86a860, 0xc98aa0][(k + (s > 0 ? 2 : 0)) % 6], s * (w / 2 + 0.06), 1.18 + Math.floor(k / 2) * 0.49, v - 0.14 + (k % 2) * 0.28); }
  // The tower in front, with the door in its foot.
  const tz = 2.3; b.box(2.1, 6.2, 1.9, shade(lime, 0.02), 0, -0.4, tz, { r: 0.04 }); for (const y of [2.9, 5.2]) b.box(2.3, 0.16, 2.1, shade(STONE, 0.08), 0, y, tz, { r: 0.03 });
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.24, 1.5, 0.24, 0x6e4a33, s * 0.86, 5.8, tz + q * 0.76); b.box(2.06, 0.14, 1.86, DARK, 0, 5.78, tz); b.box(2.3, 0.16, 2.1, DARK, 0, 7.26, tz);
  b.lathe([[0.42, 0], [0.38, 0.08], [0.28, 0.3], [0.2, 0.56], [0.05, 0.64]], 0xc99a45, 0, 6.32, tz, { seg: 12 }); b.sphere(0.09, 0x7d5a2c, 0, 6.3, tz, { seg: 7, rings: 5 }); b.cyl(0.05, 0.05, 1.7, DARK, 0, 7.02 - 0.85, tz, { rz: Math.PI / 2, seg: 6 });
  for (let k = 0; k < 7; k++) { const t = k / 7; b.cyl(1.5 * (1 - t - 0.143) + 0.02, 1.58 * (1 - t), 0.58, shade(SLATE, k % 2 ? 0.05 : -0.03), 0, 7.4 + k * 0.52, tz, { seg: 8 }); } b.cyl(0.03, 0.03, 0.9, IRON, 0, 11, tz, { seg: 5 }); b.sphere(0.12, 0xd9ad58, 0, 11.2, tz, { seg: 7, rings: 5 }); b.fin([[0, 0], [0.5, 0.1], [0.34, 0.2], [0.5, 0.32], [0, 0.24]], 0.03, 0xd9ad58, 0, 11.45, tz);
  b.box(1.2, 1.9, 0.12, 0x7a4632, 0, 0.1, tz + 0.95, { r: 0.02 }); b.cyl(0.6, 0.6, 0.12, 0x7a4632, 0, 1.94, tz + 0.95, { rx: Math.PI / 2, seg: 16 }); b.box(0.04, 2.3, 0.04, DARK, 0, 0.1, tz + 1.02); for (const s of [-1, 1]) { b.box(0.44, 0.06, 0.03, IRON, s * 0.32, 0.5, tz + 1.02); b.box(0.44, 0.06, 0.03, IRON, s * 0.32, 1.6, tz + 1.02); }
  lit.cyl(0.36, 0.36, 0.05, 0xf0c070, 0, 3.98, tz + 0.95, { rx: Math.PI / 2, seg: 14 }); b.torus(0.4, 0.06, 0x6e4a33, 0, 4, tz + 0.97, { seg: 16 }); b.box(1.9, 0.16, 0.7, STONE, 0, -0.08, tz + 1.3, { r: 0.04 }); wallLantern(b, lit, 0.86, 2.1, tz + 0.95);
}
export function chapelFar(b: B) { b.box(4.4, 3.4, 5.4, 0xf1e8d6, 0, 0.2, -0.6); b.fin([[-2.6, 0], [2.6, 0], [0, 3]], 6, SLATE, 0, 3.2, -0.6); b.box(2.1, 6.2, 1.9, 0xf1e8d6, 0, -0.4, 2.3); b.box(2, 1.6, 1.8, 0x6e4a33, 0, 5.8, 2.3); b.cone(1.6, 3.9, SLATE, 0, 7.4, 2.3, { seg: 8 }); }
/** A lime tree with a round bench about its trunk. */
export function roundBench(b: B) {
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10; b.box(0.78, 0.07, 0.46, shade(PALE, 0.05 * Math.sin(i * 3)), Math.sin(a) * 1.15, 0.42, Math.cos(a) * 1.15, { ry: a, r: 0.02 }); b.box(0.09, 0.42, 0.34, DARK, Math.sin(a + 0.31) * 1.15, 0, Math.cos(a + 0.31) * 1.15, { ry: a + 0.31 }); }
}
export function hives(b: B) {
  b.box(3.1, 0.1, 0.6, DARK, 0, 0.32, 0); for (const s of [-1.3, 0, 1.3]) b.box(0.1, 0.4, 0.5, DARK, s, -0.05, 0);
  for (let i = 0; i < 4; i++) { const x = -1.14 + i * 0.76, c = [0xf0d27a, 0x86aaa0, CREAM, 0xd98f6a][i]; for (let k = 0; k < 3; k++) b.box(0.54, 0.24, 0.5, shade(c, k % 2 ? -0.05 : 0.02), x, 0.42 + k * 0.25, 0, { r: 0.02 }); b.box(0.64, 0.08, 0.6, 0x7f8f92, x, 1.17, 0, { r: 0.02 }); b.box(0.3, 0.035, 0.02, 0x3a2b22, x, 0.46, 0.26); b.box(0.4, 0.03, 0.12, PALE, x, 0.42, 0.29); }
}
export function woodpile(b: B, seed: number) { for (let r = 0; r < 5; r++) for (let i = 0; i < 9 - (r % 2); i++) b.cyl(0.115, 0.115, 0.5, [0xb98a5b, 0xa67a4f, 0xc79a69][(i * 5 + r + seed) % 3], -0.96 + i * 0.24 + (r % 2) * 0.12, 0.12 + r * 0.205 - 0.25, 0, { rx: Math.PI / 2, seg: 7 }); for (const s of [-1, 1]) b.box(0.09, 1.25, 0.5, DARK, s * 1.14, -0.05, 0); b.box(2.6, 0.07, 0.8, 0x6d6250, 0, 1.2, 0, { rx: 0.08 }); }
/** Hay on a wooden rack, for the goats. */
export function hayrack(b: B) { for (const s of [-1, 1]) { b.box(0.09, 1.1, 0.09, DARK, s * 0.72, -0.1, 0); for (let i = 0; i < 6; i++) b.box(0.05, 0.74, 0.05, WOOD, -0.6 + i * 0.24, 0.42, s * 0.2, { rx: s * 0.45 }); } b.sphere(0.42, 0xd9b45c, 0, 0.86, 0, { seg: 9, rings: 6, sx: 1.6, sy: 0.6, sz: 0.8 }); for (let i = 0; i < 9; i++) b.box(0.34, 0.02, 0.03, i % 2 ? 0xe6c878 : 0xc99e48, -0.6 + i * 0.15, 0.9 + 0.08 * Math.sin(i * 2), 0.2 * Math.sin(i * 3), { ry: i, rz: 0.4 * Math.sin(i * 5) }); }

// ---- animals: `down` lowers the head to graze ---------------------------------------------------------------
export function deer(b: B, down: boolean, stag: boolean) {
  const coat = 0xa8714a, pale = 0xe6cfae, leg = 0x7d5238;
  b.sphere(0.3, coat, 0, 0.98, -0.05, { seg: 10, rings: 7, sz: 1.85, sy: 0.95, sx: 0.82 }); b.sphere(0.2, pale, 0, 0.88, 0, { seg: 8, rings: 5, sz: 2.1, sy: 0.75, sx: 0.8 }); b.sphere(0.13, pale, 0, 1.02, -0.58, { seg: 7, rings: 5 }); b.cone(0.05, 0.16, coat, 0, 0.98, -0.64, { seg: 5, rx: -0.6 });
  for (const s of [-1, 1]) for (const v of [-0.38, 0.3]) { b.cyl(0.055, 0.032, 0.86, leg, s * 0.13, 0.03, v, { seg: 6 }); b.cyl(0.036, 0.042, 0.08, 0x3a2b22, s * 0.13, 0, v, { seg: 6 }); }
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) b.sphere(0.026, pale, s * 0.225, 1.1 - 0.03 * (i % 2), -0.42 + i * 0.13, { seg: 5, rings: 3 });
  const hy = down ? 0.34 : 1.62, hz = down ? 0.98 : 0.72, my = (1.12 + hy) / 2, mz = (0.38 + hz) / 2, l = Math.hypot(hy - 1.12, hz - 0.38);
  b.cyl(0.085, 0.13, l, coat, 0, my - l / 2, mz, { rx: Math.atan2(hz - 0.38, hy - 1.12), seg: 8 }); b.push(0, hy, hz, 0);
  const nod = down ? 1.1 : 0.25; b.sphere(0.115, coat, 0, 0, 0.02, { seg: 9, rings: 6, sz: 1.25 }); b.sphere(0.07, pale, 0, -Math.sin(nod) * 0.17, Math.cos(nod) * 0.17 + 0.02, { seg: 7, rings: 5, sz: 1.3 }); b.sphere(0.03, 0x33261f, 0, -Math.sin(nod) * 0.25, Math.cos(nod) * 0.25 + 0.02, { seg: 6, rings: 4 });
  for (const s of [-1, 1]) { b.sphere(0.06, coat, s * 0.15, 0.08, -0.05, { seg: 6, rings: 4, sx: 1.6, sy: 0.6 }); b.sphere(0.02, 0x241b16, s * 0.1, 0.03, 0.08, { seg: 5, rings: 4 }); }
  if (stag) for (const s of [-1, 1]) { b.cyl(0.016, 0.026, 0.42, 0x8a6a4c, s * 0.13, 0.08, -0.06, { rz: -s * 0.55, seg: 5 }); b.cyl(0.012, 0.018, 0.24, 0x8a6a4c, s * 0.24, 0.3, 0, { rx: 0.7, seg: 5 }); b.cyl(0.012, 0.018, 0.22, 0x8a6a4c, s * 0.27, 0.42, -0.08, { rx: -0.3, rz: s * 0.2, seg: 5 }); }
  b.pop();
}
export function goat(b: B, down: boolean, c: number) {
  b.sphere(0.24, c, 0, 0.58, -0.02, { seg: 9, rings: 7, sz: 1.6 }); b.box(0.2, 0.1, 0.5, shade(c, -0.12), 0, 0.72, -0.05, { r: 0.04 }); for (const s of [-1, 1]) for (const v of [-0.24, 0.22]) b.cyl(0.045, 0.035, 0.52, shade(c, -0.2), s * 0.12, 0, v, { seg: 6 }); b.cone(0.05, 0.16, c, 0, 0.7, -0.42, { seg: 5, rx: -0.7 });
  const y = down ? 0.3 : 0.92, z = down ? 0.58 : 0.46; b.cyl(0.09, 0.13, down ? 0.4 : 0.36, c, 0, (0.62 + y) / 2 - 0.19, (0.3 + z) / 2, { rx: down ? 2.4 : 0.45, seg: 7 }); b.sphere(0.11, c, 0, y, z, { seg: 8, rings: 6, sz: 1.35 }); b.sphere(0.07, shade(c, 0.1), 0, y - 0.03, z + 0.13, { seg: 7, rings: 5 }); b.cone(0.035, 0.14, CREAM, 0, y - 0.2, z + 0.1, { seg: 5, rx: Math.PI });
  for (const s of [-1, 1]) { b.cyl(0.014, 0.026, 0.2, 0x6d6250, s * 0.055, y + 0.07, z - 0.06, { rx: -0.6, seg: 5 }); b.sphere(0.045, shade(c, -0.1), s * 0.13, y + 0.02, z - 0.03, { seg: 6, rings: 4, sx: 1.7, sy: 0.6 }); b.sphere(0.018, 0x241b16, s * 0.085, y + 0.03, z + 0.07, { seg: 5, rings: 4 }); } b.sphere(0.05, 0xd9ad58, 0, 0.62, 0.36, { seg: 6, rings: 5 });
}
export function rabbit(b: B) { b.sphere(0.12, 0xa89276, 0, 0.12, -0.03, { seg: 8, rings: 6, sz: 1.3 }); b.sphere(0.075, 0xa89276, 0, 0.23, 0.12, { seg: 8, rings: 6 }); for (const s of [-1, 1]) { b.sphere(0.028, 0x9a8468, s * 0.035, 0.37, 0.08, { seg: 6, rings: 5, sy: 3 }); b.sphere(0.012, 0x241b16, s * 0.06, 0.25, 0.16, { seg: 4, rings: 3 }); b.sphere(0.045, 0xa89276, s * 0.06, 0.03, 0.08, { seg: 5, rings: 4, sz: 1.6 }); } b.sphere(0.05, CREAM, 0, 0.13, -0.19, { seg: 6, rings: 4 }); }
export function owl(b: B) { b.sphere(0.15, 0x8a6a4c, 0, 0.17, 0, { seg: 9, rings: 7, sy: 1.25 }); b.sphere(0.115, 0xd9c6a2, 0, 0.15, 0.06, { seg: 8, rings: 6, sy: 1.2 }); b.sphere(0.12, 0x8a6a4c, 0, 0.4, 0, { seg: 9, rings: 7 }); for (const s of [-1, 1]) { b.sphere(0.05, 0xf2d060, s * 0.05, 0.42, 0.095, { seg: 7, rings: 5, sz: 0.5 }); b.sphere(0.024, 0x241b16, s * 0.05, 0.42, 0.122, { seg: 5, rings: 4 }); b.cone(0.03, 0.09, 0x7a5a3e, s * 0.07, 0.49, 0, { seg: 4, rz: -s * 0.3 }); b.sphere(0.09, 0x74563c, s * 0.12, 0.17, -0.02, { seg: 6, rings: 5, sy: 1.7, sx: 0.5 }); } b.cone(0.02, 0.05, 0xe0a848, 0, 0.36, 0.125, { seg: 4, rx: Math.PI }); }
