// The pieces the park and the riverside are made of. Metres, facing +z, standing on y = 0 unless said.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { festoon } from './details';

const WOOD = 0x8f6242, DARK = 0x5f4231, PALE = 0xb98f62, WHITE = 0xefe6d2, IRON = 0x35494a, STONE = 0x9c9484, SLAB = 0xb9ab93, SOIL = 0x5a4334;
const GREEN = [0x5c8a4b, 0x76a058, 0x4f7a41], PETAL = [0xe2694f, 0xf2c25e, 0xd9798a, 0xf0e6d2, 0x9a7fb8], SAGE = 0x7f9a8c, RED = 0xb24d3e, GOLD = 0xe0a848, BLUE = 0x4c6687;
type Make = (b: Builder, lit: Builder) => void;

// ---- timber floors --------------------------------------------------------------------------------
/** Planks across a deck, its rim, and posts long enough for any bank below it. */
function floor(b: Builder, hw: number, hd: number, legs: number) {
  const n = Math.round(hd * 2 / 0.3), step = hd * 2 / n;
  b.box(hw * 2, 0.2, hd * 2, DARK, 0, -0.25, 0);
  for (let i = 0; i < n; i++) b.box(hw * 2 + 0.06 * Math.sin(i * 5.3), 0.05, step - 0.035, shade(PALE, [0, -0.07, 0.05, -0.03][i % 4]), 0.02 * Math.sin(i * 3.7), -0.05, -hd + step * (i + 0.5));
  const nu = Math.max(1, Math.round(hw / 1.6)), nv = Math.max(1, Math.round(hd / 1.4));
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) b.cyl(0.11, 0.13, legs, DARK, -hw + 0.18 + i * (hw * 2 - 0.36) / nu, -legs - 0.2, -hd + 0.2 + j * (hd * 2 - 0.4) / nv, { seg: 6 });
}
export function jetty(b: Builder, lit: Builder, hw: number, hd: number) {
  floor(b, hw, hd, 2.6);
  for (const s of [-1, 1]) {
    b.cyl(0.1, 0.12, 1, DARK, s * (hw + 0.02), -0.3, hd - 0.18, { seg: 7 }); b.cyl(0.13, 0.13, 0.05, WHITE, s * (hw + 0.02), 0.62, hd - 0.18, { seg: 7 });
    b.torus(0.15, 0.025, 0xd6c6a4, s * (hw + 0.02), 0.34, hd - 0.18, { rx: Math.PI / 2, seg: 9, rings: 4 });
  }
  b.box(0.07, 1.3, 0.07, DARK, -hw - 0.02, -0.2, -hd + 0.9); b.box(0.18, 0.24, 0.18, IRON, -hw - 0.02, 1.08, -hd + 0.9); lit.box(0.14, 0.17, 0.2, 0xffd592, -hw - 0.02, 1.11, -hd + 0.9);
  b.lathe([[0.1, 0], [0.14, 0.22], [0.13, 0.23]], SAGE, hw - 0.3, 0, hd - 0.55, { seg: 8 });
}
/** A post-and-rail edge with a flat top, along local x from a to b at depth z. */
export function railing(b: Builder, a: number, c: number, z: number, color = WHITE) {
  const l = c - a, n = Math.max(2, Math.round(l / 0.19)), posts = Math.max(1, Math.round(l / 1.7));
  for (let i = 0; i <= posts; i++) { b.box(0.11, 1.0, 0.11, color, a + i * l / posts, 0, z); b.box(0.16, 0.05, 0.16, WOOD, a + i * l / posts, 1.0, z); }
  for (let i = 1; i < n; i++) if (Math.abs((i / n * posts) % 1) > 0.04) b.box(0.035, 0.74, 0.035, color, a + i * l / n, 0.12, z);
  b.box(l, 0.06, 0.08, color, (a + c) / 2, 0.1, z); b.box(l, 0.07, 0.13, WOOD, (a + c) / 2, 0.87, z);
}
export function terrace(b: Builder, hw: number, hd: number) { floor(b, hw, hd, 3.6); }
/** Bulbs on posts round the outer edge of a deck. */
export function deckLights(b: Builder, lit: Builder, hw: number, z: number, h = 2.9) {
  const n = Math.max(1, Math.round(hw * 2 / 3.6));
  for (let i = 0; i <= n; i++) b.box(0.08, h, 0.08, DARK, -hw + i * hw * 2 / n, 0, z);
  for (let i = 0; i < n; i++) festoon(b, lit, -hw + i * hw * 2 / n, h - 0.05, z, -hw + (i + 1) * hw * 2 / n, h - 0.05, z, 0.32, 0.55);
}

// ---- buildings of the park --------------------------------------------------------------------------
/** The boathouse: boarded in sage, a steep shingled roof with a lantern on top, a long serving hatch. */
export const boathouse: Make = (b, lit) => {
  const w = 9, d = 5, wall = SAGE, roof = 0x7d5140;
  b.box(w + 0.3, 1.1, d + 0.3, STONE, 0, -0.95, 0, { r: 0.04 });
  b.box(w, 2.9, d, wall, 0, 0.14, 0); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) b.box(w + 0.03, 0.035, 0.03, shade(wall, -0.12), 0, 0.42 + i * 0.3, s * (d / 2 + 0.01));
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.2, 2.95, 0.2, WHITE, s * w / 2, 0.14, q * d / 2);
  // The roof runs along the building, with deep eaves over the terrace.
  const rise = 2.1, half = d / 2 + 0.75, slope = Math.atan2(rise, half), run = Math.hypot(rise, half);
  for (const s of [-1, 1]) {
    b.box(w + 1, 0.14, run, roof, 0, 3.0 + rise / 2 - 0.02, s * half / 2, { rx: s * slope });
    for (let k = 1; k < 7; k++) b.box(w + 1.02, 0.05, 0.06, shade(roof, k % 2 ? -0.1 : 0.07), 0, 3.1 + rise * (1 - k / 7), s * half * k / 7, { rx: s * slope });
    b.box(w + 1.1, 0.16, 0.08, WHITE, 0, 2.92, s * (half - 0.02));
    b.fin([[-d / 2, 0], [d / 2, 0], [0, rise * 0.8]], 0.1, wall, s * (w / 2 - 0.05), 3.0, 0, { ry: Math.PI / 2 });
    b.box(0.09, 0.2, run, WHITE, s * (w / 2 + 0.52), 3.0 + rise / 2 - 0.02, half / 2, { rx: slope }); b.box(0.09, 0.2, run, WHITE, s * (w / 2 + 0.52), 3.0 + rise / 2 - 0.02, -half / 2, { rx: -slope });
    b.cyl(0.42, 0.42, 0.07, WHITE, s * (w / 2 + 0.02), 3.78, 0, { rz: Math.PI / 2, seg: 14 }); b.cyl(0.33, 0.33, 0.1, 0x5e7f86, s * (w / 2 + 0.02), 3.76, 0, { rz: Math.PI / 2, seg: 14 }); lit.cyl(0.3, 0.3, 0.13, 0xffc878, s * (w / 2 + 0.02), 3.745, 0, { rz: Math.PI / 2, seg: 14 });
  }
  b.box(w + 1.05, 0.12, 0.3, shade(roof, -0.15), 0, 3.0 + rise, 0);
  b.box(1.2, 0.8, 1.2, WHITE, 0, 4.75, 0); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; b.box(0.8, 0.44, 0.04, 0x5e7f86, Math.sin(a) * 0.61, 5.0, Math.cos(a) * 0.61, { ry: a }); lit.box(0.7, 0.36, 0.04, 0xffd08a, Math.sin(a) * 0.62, 5.04, Math.cos(a) * 0.62, { ry: a }); }
  b.cone(1.12, 0.85, 0x5f8a80, 0, 5.55, 0, { seg: 4, ry: Math.PI / 4 }); b.cyl(0.025, 0.025, 0.8, IRON, 0, 6.35, 0, { seg: 5 }); b.box(0.72, 0.05, 0.05, IRON, 0, 6.8, 0, { ry: 0.6 }); b.fin([[0, 0], [0.4, 0], [0.3, 0.16], [0.08, 0.22]], 0.05, GOLD, 0.05, 6.88, 0, { ry: 0.6 });
  // The hatch, its counter, the shelves behind it and the striped awning.
  b.box(4.5, 1.5, 0.06, 0x4a3a30, -1.4, 0.98, d / 2 + 0.005); lit.box(4.3, 1.32, 0.03, 0xffc070, -1.4, 1.08, d / 2 + 0.03); b.box(4.3, 1.3, 0.02, 0xc58d5c, -1.4, 1.08, d / 2 + 0.03);
  for (let k = 0; k < 2; k++) { b.box(4.1, 0.05, 0.12, DARK, -1.4, 1.5 + k * 0.42, d / 2 + 0.08); for (let i = 0; i < 13; i++) b.cyl(0.06, 0.05, 0.16 + 0.05 * (i % 3), [WHITE, RED, GOLD, 0x5f8d97][(i + k) % 4], -3.2 + i * 0.3, 1.55 + k * 0.42, d / 2 + 0.09, { seg: 6 }); }
  b.box(4.8, 0.09, 0.62, WOOD, -1.4, 0.98, d / 2 + 0.3, { r: 0.02 }); b.box(4.6, 0.84, 0.1, WHITE, -1.4, 0.14, d / 2 + 0.36); for (let i = 0; i < 9; i++) b.box(0.04, 0.76, 0.03, SAGE, -3.4 + i * 0.5, 0.18, d / 2 + 0.42);
  b.lathe([[0.16, 0], [0.18, 0.05], [0.15, 0.3], [0.05, 0.36]], 0xc9cfcb, -0.1, 1.07, d / 2 + 0.26, { seg: 10 }); b.box(0.5, 0.3, 0.34, 0xf3e4c4, -2.6, 1.07, d / 2 + 0.26, { r: 0.03 }); for (let i = 0; i < 3; i++) b.sphere(0.08, 0xc98544, -2.75 + i * 0.15, 1.4, d / 2 + 0.26, { seg: 6, rings: 4, sy: 0.7 });
  for (let i = 0; i < 11; i++) b.box(0.44, 0.05, 1.35, i % 2 ? WHITE : RED, -3.6 + i * 0.44, 2.56, d / 2 + 0.62, { rx: 0.3 });
  for (let i = 0; i < 11; i++) b.box(0.44, 0.2, 0.04, i % 2 ? WHITE : RED, -3.6 + i * 0.44, 2.19, d / 2 + 1.27);
  // The door, and the boats' own door beside it with an oar over the lintel.
  b.box(1.1, 2.15, 0.1, WHITE, 2.0, 0.14, d / 2 + 0.02); b.box(0.9, 2.0, 0.08, 0x3f6b62, 2.0, 0.16, d / 2 + 0.06); b.box(0.62, 0.8, 0.05, 0x5e7f86, 2.0, 1.15, d / 2 + 0.09); lit.box(0.56, 0.74, 0.03, 0xffc878, 2.0, 1.18, d / 2 + 0.11);
  b.box(1.4, 1.15, 0.08, WHITE, 3.55, 1.05, d / 2 + 0.02); for (const s of [-1, 1]) { b.box(0.58, 0.98, 0.05, 0x5e7f86, 3.55 + s * 0.31, 1.13, d / 2 + 0.06); lit.box(0.52, 0.92, 0.03, 0xffc878, 3.55 + s * 0.31, 1.16, d / 2 + 0.08); }
  b.box(1.5, 0.28, 0.3, WOOD, 3.55, 0.8, d / 2 + 0.2); for (let i = 0; i < 7; i++) b.sphere(0.14, i % 2 ? PETAL[i % 5] : GREEN[i % 3], 2.95 + i * 0.2, 1.12, d / 2 + 0.22, { seg: 6, rings: 4 });
  for (const s of [-1, 1]) { b.box(0.05, 0.05, 2.5, PALE, 2.75 + s * 0.02, 2.6, d / 2 + 0.09, { ry: Math.PI / 2, rx: s * 0.14 }); b.box(0.04, 0.17, 0.5, RED, 2.75 + s * 1.1, 2.55 - 0.0, d / 2 + 0.1, { ry: Math.PI / 2, rx: s * 0.14 }); }
  // Round the back: stacked oars, a water butt and logs.
  b.lathe([[0.36, 0], [0.42, 0.5], [0.38, 1.0]], WOOD, -w / 2 - 0.5, -0.1, -1.4, { seg: 10 }); for (const y of [0.18, 0.75]) b.torus(0.42, 0.02, IRON, -w / 2 - 0.5, y, -1.4, { rx: Math.PI / 2, seg: 12, rings: 4 });
  for (let i = 0; i < 9; i++) b.cyl(0.13, 0.13, 0.7, i % 2 ? WOOD : PALE, w / 2 + 0.42, 0.05 + 0.23 * Math.floor(i / 3), -1.6 + (i % 3) * 0.27, { rz: Math.PI / 2, seg: 7 });
};
export const boathouseFar: Make = b => { b.box(9, 4, 5, SAGE, 0, -0.9, 0); for (const s of [-1, 1]) b.box(10, 0.16, 3.85, 0x7d5140, 0, 3.98, s * 1.62, { rx: s * 0.576 }); b.box(1.2, 1, 1.2, WHITE, 0, 4.75, 0); b.cone(1.1, 0.85, 0x5f8a80, 0, 5.6, 0, { seg: 4, ry: Math.PI / 4 }); b.box(4.8, 0.05, 1.35, RED, -1.4, 2.56, 3.12, { rx: 0.3 }); };

/** The bandstand: eight slim columns under a copper roof that sweeps up like a bell. The floor is at `BAND_FLOOR`. */
export const BAND_FLOOR = 0.62, BAND_R = 3.15;
export const bandstand: Make = (b, lit) => {
  const R = BAND_R, f = BAND_FLOOR;
  b.cyl(R + 0.1, R + 0.25, 1.4 + f - 0.06, 0xb98468, 0, -1.4, 0, { seg: 8, ry: Math.PI / 8 }); b.cyl(R + 0.22, R + 0.22, 0.14, 0xdcc9a3, 0, f - 0.14, 0, { seg: 8, ry: Math.PI / 8 }); b.cyl(R + 0.05, R + 0.05, 0.02, PALE, 0, f, 0, { seg: 8, ry: Math.PI / 8 });
  for (let i = -7; i <= 7; i++) { const x = i * 0.4, l = Math.min(R * 0.924, R * 1.306 - Math.abs(x)); if (l > 0.3) b.box(0.02, 0.012, l * 2 - 0.2, DARK, x, f + 0.018, 0); }
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4, x = Math.sin(a) * R, z = Math.cos(a) * R, n = a + Math.PI / 4, nx = Math.sin(n) * R, nz = Math.cos(n) * R, m = (i + 1) * Math.PI / 4, open = i === 7;
    b.cyl(0.13, 0.16, 0.5, WHITE, x, f, z, { seg: 8 }); b.cyl(0.07, 0.09, 2.5, WHITE, x, f + 0.4, z, { seg: 8 }); b.cyl(0.17, 0.09, 0.18, GOLD, x, f + 2.78, z, { seg: 8 });
    const l = Math.hypot(nx - x, nz - z), mx = (x + nx) / 2, mz = (z + nz) / 2;
    b.push(mx, f, mz, m); b.box(l, 0.24, 0.16, WHITE, 0, 2.92, 0); b.box(l, 0.06, 0.24, 0xdcc9a3, 0, 3.14, 0);
    // Pierced brackets in every opening, and a low rail everywhere but the steps.
    for (const s of [-1, 1]) { b.box(0.5, 0.05, 0.05, WHITE, s * (l / 2 - 0.27), 2.66, 0, { rz: s * 0.75 }); b.torus(0.1, 0.02, WHITE, s * (l / 2 - 0.2), 2.8, 0, { seg: 9, rings: 4 }); }
    if (!open) { b.box(l - 0.14, 0.06, 0.08, 0x3f6b62, 0, 0.8, 0); b.box(l - 0.14, 0.05, 0.05, 0x3f6b62, 0, 0.14, 0); for (let k = 0; k < 9; k++) b.box(0.03, 0.66, 0.03, 0x3f6b62, -l / 2 + 0.24 + k * (l - 0.48) / 8, 0.16, 0); for (let k = 0; k < 7; k++) b.sphere(0.13, k % 2 ? PETAL[(k + i) % 5] : GREEN[k % 3], -l / 2 + 0.35 + k * (l - 0.7) / 6, -0.42, 0.42, { seg: 6, rings: 4 }); }
    b.pop();
    festoon(b, lit, x * 1.02, f + 3.0, z * 1.02, nx * 1.02, f + 3.0, nz * 1.02, 0.24, 0.46);
  }
  const roof = 0x5f9a8b;
  b.lathe([[R + 0.62, f + 3.12], [R + 0.5, f + 3.26], [2.5, f + 3.72], [1.5, f + 4.1], [0.75, f + 4.65], [0.42, f + 5.2]], roof, 0, 0, 0, { seg: 8, ry: Math.PI / 8 });
  b.lathe([[0.02, f + 3.2], [R + 0.6, f + 3.12]], WHITE, 0, 0, 0, { seg: 8, ry: Math.PI / 8 });
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; b.push(0, 0, 0, a); b.box(0.09, 0.09, 1.35, shade(roof, -0.14), 0, f + 3.46, 3.0, { rx: 0.42 }); b.box(0.08, 0.08, 1.1, shade(roof, -0.14), 0, f + 3.9, 2.0, { rx: 0.36 }); b.pop(); }
  b.sphere(0.4, GOLD, 0, f + 5.35, 0, { seg: 10, rings: 7, sy: 0.8 }); b.cone(0.12, 0.9, GOLD, 0, f + 5.6, 0, { seg: 7 });
  for (const [k, d] of [[0, 0.42], [1, 0.78]]) b.box(1.9, 0.9 + (f / 3) * (2 - k) - 0.0, 0.4, SLAB, 0, -0.9, R * 0.924 + d - 0.1, { r: 0.02 });
  lit.sphere(0.22, 0xffd592, 0, f + 2.95, 0, { seg: 9, rings: 6 }); b.cyl(0.02, 0.02, 0.4, IRON, 0, f + 3.1, 0, { seg: 5 });
  // Two music stands and a double bass that lives on the stage.
  for (const [x, z] of [[-1.15, 0.6], [1.1, 0.5]]) { b.cyl(0.02, 0.02, 0.95, IRON, x, f, z, { seg: 5 }); b.box(0.44, 0.32, 0.02, 0x3b4a48, x, f + 0.92, z, { rx: 0.35 }); b.box(0.36, 0.26, 0.01, WHITE, x, f + 0.96, z - 0.02, { rx: 0.35 }); }
};
export const bandstandFar: Make = b => { b.cyl(3.3, 3.4, 2, 0xb98468, 0, -1.4, 0, { seg: 8, ry: Math.PI / 8 }); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; b.box(0.16, 3, 0.16, WHITE, Math.sin(a) * 3.15, 0.6, Math.cos(a) * 3.15); } b.lathe([[3.8, 3.74], [2.5, 4.34], [1.5, 4.72], [0.6, 5.5], [0.05, 6.8]], 0x5f9a8b, 0, 0, 0, { seg: 8, ry: Math.PI / 8 }); };

// ---- roses --------------------------------------------------------------------------------------------
/** A quarter bed: low box edging round standard roses. Spans an arc between two radii, centred on +z. */
export function roseBed(b: Builder, r0: number, r1: number, half: number, seed: number) {
  const at = (r: number, a: number) => [Math.sin(a) * r, Math.cos(a) * r] as const, ring = (r: number) => { const n = Math.round(r * half * 2 / 0.42); for (let i = 0; i <= n; i++) { const [x, z] = at(r, -half + 2 * half * i / n); b.box(0.46, 0.54, 0.3, GREEN[i % 2 ? 2 : 0], x, -0.2, z, { ry: -half + 2 * half * i / n, r: 0.09 }); } };
  ring(r0); ring(r1); for (const s of [-1, 1]) for (let r = r0 + 0.3; r < r1; r += 0.42) { const [x, z] = at(r, s * half); b.box(0.3, 0.54, 0.46, GREEN[0], x, -0.2, z, { ry: s * half, r: 0.09 }); }
  const g = new THREE.RingGeometry(r0, r1, 12, 1, Math.PI / 2 - half, half * 2); g.rotateX(-Math.PI / 2); g.scale(1, 1, -1); g.index!.array.reverse(); g.computeVertexNormals(); b.custom(g, SOIL, 0, 0.09, 0);
  for (let r = r0 + 0.55, k = 0; r < r1 - 0.35; r += 0.72, k++) { const n = Math.round(r * half * 2 / 0.85); for (let i = 0; i <= n; i++) {
    const a = (-half + 0.13) + (2 * half - 0.26) * (i + (k % 2) * 0.35) / (n + 0.35), [x, z] = at(r, a), c = PETAL[(seed + (k > 1 ? 2 : 0) + (i % 5 === 0 ? 1 : 0)) % 5], tall = 0.42 + 0.2 * Math.abs(Math.sin(i * 4.1 + k * 2 + seed));
    b.sphere(0.27, GREEN[(i + k) % 3], x, tall * 0.62, z, { seg: 6, rings: 4, sy: 1.05 }); for (let q = 0; q < 4; q++) { const t = q * 1.7 + i; b.sphere(0.085 + 0.02 * (q % 2), q === 3 ? shade(c, 0.12) : c, x + Math.sin(t) * 0.17, tall * 0.62 + 0.14 + 0.06 * q, z + Math.cos(t) * 0.17, { seg: 6, rings: 4 }); }
  } }
}
/** An arch over a garden path, grown over with climbing roses. */
export function roseArch(b: Builder, seed: number) {
  for (const q of [-0.32, 0.32]) { for (const s of [-1, 1]) b.box(0.07, 2.2, 0.07, WHITE, s * 0.95, -0.3, q); b.custom(new THREE.TorusGeometry(0.95, 0.035, 5, 14, Math.PI), WHITE, 0, 1.88, q); }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) b.box(0.04, 0.04, 0.62, WHITE, s * 0.95, 0.2 + i * 0.3, 0);
  for (let i = 0; i <= 18; i++) {
    const u = i / 18, a = Math.PI * (u * 1.5 - 0.25), up = a > 0 && a < Math.PI, x = up ? 1.0 * Math.cos(a) : (u < 0.5 ? 1.0 : -1.0), y = up ? 1.88 + 1.0 * Math.sin(a) : 1.88 - 1.9 * (u < 0.5 ? 0.167 - u : u - 0.833) / 0.167, z = 0.22 * Math.sin(i * 2.6 + seed);
    b.sphere(0.22 + 0.05 * (i % 3), GREEN[i % 3], x, y, z, { seg: 6, rings: 4 }); for (const q of [-1, 1]) b.sphere(0.085, [PETAL[seed % 5], shade(PETAL[seed % 5], 0.15)][i % 2], x * 1.1 + 0.08 * Math.sin(i * 5), y + 0.1, z + q * 0.2, { seg: 5, rings: 4 });
  }
}
/** A stone basin with a slender spout, the middle of the rose garden. */
export function basin(b: Builder) {
  b.lathe([[1.5, -0.4], [1.5, 0.34], [1.42, 0.42], [1.28, 0.42], [1.24, 0.2]], SLAB, 0, 0, 0, { seg: 16 }); b.cyl(1.27, 1.27, 0.03, 0x4b9fab, 0, 0.24, 0, { seg: 16 });
  b.lathe([[0.34, 0.1], [0.24, 0.4], [0.13, 0.9], [0.62, 1.12], [0.68, 1.2], [0.56, 1.2]], 0xc9bfae, 0, 0, 0, { seg: 12 }); b.cyl(0.57, 0.57, 0.02, 0x6fb7bd, 0, 1.16, 0, { seg: 12 }); b.lathe([[0.1, 1.15], [0.07, 1.5], [0.13, 1.6], [0.02, 1.78]], 0xc9bfae, 0, 0, 0, { seg: 8 });
  for (let i = 0; i < 5; i++) { const a = i * 1.257; b.cyl(0.16, 0.16, 0.015, GREEN[1], Math.sin(a) * 0.9, 0.275, Math.cos(a) * 0.9, { seg: 8 }); if (i % 2) b.sphere(0.07, PETAL[3], Math.sin(a) * 0.9, 0.32, Math.cos(a) * 0.9, { seg: 6, rings: 4 }); }
}

// ---- play ---------------------------------------------------------------------------------------------
/** A tower with a slide to +x, a climbing net to -x and steps at the back. */
export function playTower(b: Builder) {
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.14, 3.1, 0.14, [RED, SAGE, BLUE, GOLD][(s > 0 ? 1 : 0) + (q > 0 ? 2 : 0)], s * 0.85, -0.4, q * 0.85);
  b.box(1.84, 0.1, 1.84, PALE, 0, 1.3, 0); for (const q of [-1, 1]) b.fin([[-1.15, 0], [1.15, 0], [0, 0.95]], 0.07, GOLD, 0, 2.7, q * 0.9);
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.box(0.05, 1.53 / 5 * 1.02, 2.2, i % 2 ? RED : shade(RED, -0.1), s * (0.12 + i * 0.23), 3.6 - i * 0.19 - 0.19, 0, { rz: s * 0.88 });
  for (const x of [-0.6, -0.2, 0.2, 0.6]) b.box(0.05, 0.62, 0.05, WHITE, x, 1.38, 0.86); b.box(1.6, 0.07, 0.07, WHITE, 0, 1.98, 0.86);
  // Slide.
  b.push(0.92, 0, 0); const n = 9; for (let i = 0; i < n; i++) { const u = i / (n - 1), y = 1.34 * (1 - u) ** 1.25 + 0.22 * (1 - (1 - u) ** 6) + 0.02, x = 0.1 + u * 2.5; const v = Math.min(1, (i + 1) / (n - 1)), y2 = 1.34 * (1 - v) ** 1.25 + 0.22 * (1 - (1 - v) ** 6) + 0.02, a = i < n - 1 ? Math.atan2(y2 - y, 2.5 / (n - 1)) : 0; b.box(0.36, 0.05, 0.6, 0xe9c46a, x, y, 0, { rz: a }); for (const s of [-1, 1]) b.box(0.36, 0.16, 0.05, GOLD, x, y, s * 0.31, { rz: a }); } b.box(0.1, 0.5, 0.5, DARK, 2.3, -0.3, 0); b.pop();
  // Net.
  for (let i = 0; i < 5; i++) b.box(0.03, 1.9, 0.03, 0xd8c79c, -1.4, -0.25, -0.7 + i * 0.35, { rz: -0.62 }); for (let i = 0; i < 5; i++) b.box(0.03, 0.03, 1.5, 0xd8c79c, -1.85 + i * 0.22, 0.1 + i * 0.3, 0);
  for (let i = 0; i < 4; i++) b.box(0.8, 0.07, 0.28, WOOD, 0, 0.26 + i * 0.3, -1.75 + i * 0.24); for (const s of [-1, 1]) b.box(0.08, 0.1, 1.75, DARK, s * 0.42, 0.62, -1.42, { rx: -0.9 });
  b.torus(0.2, 0.03, IRON, 0, 2.2, 0.92, { seg: 10, rings: 4 }); b.box(0.44, 0.04, 0.03, IRON, 0, 2.18, 0.92); b.fin([[0, 0], [0.62, 0.14], [0, 0.3]], 0.03, RED, 0, 4.0, 0); b.cyl(0.025, 0.025, 0.75, IRON, 0, 3.6, 0, { seg: 5 });
}
/** Only the frame; the seats move. */
export function swingFrame(b: Builder) {
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.11, 2.95, 0.11, BLUE, s * 1.75, -0.35, q * 0.48, { rx: -q * 0.34 }); b.cyl(0.07, 0.07, 3.7, RED, 0, SWING_TOP - 1.85, 0, { rz: Math.PI / 2, seg: 8 });
  for (const x of [-0.8, 0.8]) b.box(0.62, 0.03, 0.95, 0xb99a68, x, 0.0, 0);
}
export const SWING_TOP = 2.3, SWING_LONG = 1.78, SEESAW_H = 0.52, SEESAW_LONG = 1.45;
/** One swing seat hanging from its own hook at y = 0. */
export function swingSeat(b: Builder) { for (const s of [-1, 1]) b.box(0.025, SWING_LONG, 0.025, 0xcfc3a2, s * 0.21, -SWING_LONG, 0); b.box(0.52, 0.05, 0.26, WOOD, 0, -SWING_LONG - 0.03, 0); }
/** The plank, balanced at y = 0, along z. */
export function seesawPlank(b: Builder) { b.box(0.26, 0.07, SEESAW_LONG * 2 + 0.5, GOLD, 0, 0, 0); for (const q of [-1, 1]) { b.box(0.34, 0.05, 0.36, RED, 0, 0.07, q * SEESAW_LONG); b.box(0.4, 0.04, 0.04, IRON, 0, 0.42, q * (SEESAW_LONG - 0.36)); b.box(0.04, 0.4, 0.04, IRON, 0, 0.05, q * (SEESAW_LONG - 0.36)); } }
export function seesawBase(b: Builder) { b.box(0.7, 0.05, 0.5, 0xb99a68, 0, 0, 0); for (const q of [-1, 1]) b.box(0.1, 0.62, 0.1, SAGE, 0, -0.08, q * 0.17, { rx: -q * 0.4 }); for (const q of [-1, 1]) b.torus(0.17, 0.05, 0x3f4646, 0, 0.02, q * (SEESAW_LONG + 0.1), { ry: Math.PI / 2, seg: 10, rings: 5 }); }
export function springHorse(b: Builder, c: number) {
  b.cyl(0.2, 0.24, 0.06, STONE, 0, 0, 0, { seg: 9 }); for (let i = 0; i < 5; i++) b.torus(0.11, 0.022, IRON, 0, 0.09 + i * 0.075, 0, { rx: Math.PI / 2, seg: 10, rings: 4 });
  b.fin([[-0.5, 0], [0.34, 0], [0.44, 0.24], [0.4, 0.6], [0.6, 0.62], [0.62, 0.78], [0.36, 0.92], [0.2, 0.72], [0.12, 0.34], [-0.36, 0.36], [-0.56, 0.2]], 0.17, c, 0, 0.44, 0, { ry: -Math.PI / 2 });
  b.box(0.3, 0.06, 0.34, DARK, 0, 0.78, -0.08); b.box(0.44, 0.05, 0.05, WHITE, 0, 1.0, 0.24); b.box(0.44, 0.05, 0.05, WHITE, 0, 0.55, 0.12); for (const s of [-1, 1]) b.sphere(0.035, IRON, s * 0.09, 1.22, 0.44, { seg: 5, rings: 4 });
}
export function sandcastle(b: Builder) {
  const s = 0xdcbb82; b.box(0.8, 0.24, 0.66, s, 0, 0, 0, { r: 0.03 }); for (const x of [-1, 1]) for (const z of [-1, 1]) { b.cyl(0.13, 0.17, 0.42, shade(s, 0.03), x * 0.36, 0, z * 0.28, { seg: 8 }); b.cone(0.15, 0.17, shade(s, -0.05), x * 0.36, 0.42, z * 0.28, { seg: 8 }); }
  b.cyl(0.17, 0.21, 0.55, s, 0, 0, 0, { seg: 8 }); b.cone(0.19, 0.22, shade(s, -0.05), 0, 0.55, 0, { seg: 8 }); b.box(0.02, 0.26, 0.02, DARK, 0, 0.74, 0); b.box(0.15, 0.09, 0.01, RED, 0.08, 0.9, 0);
  b.lathe([[0.1, 0], [0.14, 0.22], [0.15, 0.22]], RED, 0.75, 0.01, 0.35, { seg: 9 }); b.box(0.05, 0.02, 0.4, GOLD, -0.7, 0.03, 0.5, { ry: 0.7 }); b.box(0.13, 0.03, 0.16, GOLD, -0.86, 0.03, 0.36, { ry: 0.7 });
}

// ---- people's things ------------------------------------------------------------------------------------
export const PICNIC_R = 0.8;
export function picnic(b: Builder, seed: number) {
  const c = [RED, BLUE, 0x5f8a58, GOLD][seed % 4], n = 6, t = 0.36;
  b.box(n * t + 0.1, 0.02, n * t + 0.1, WHITE, 0, 0.0, 0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) % 2) b.box(t, 0.012, t, c, (i - 2.5) * t, 0.015, (j - 2.5) * t);
  b.box(0.5, 0.26, 0.34, 0xb5804b, 0.05, 0.02, -0.32, { r: 0.04, ry: 0.3 }); b.box(0.52, 0.05, 0.18, 0x9a6a3c, 0.02, 0.28, -0.42, { ry: 0.3, rx: -0.5 }); b.torus(0.2, 0.02, 0x9a6a3c, 0.05, 0.3, -0.32, { ry: 0.3, seg: 10, rings: 4 });
  b.cyl(0.17, 0.15, 0.025, WHITE, -0.16, 0.03, 0.14, { seg: 10 }); b.cyl(0.17, 0.15, 0.025, WHITE, 0.34, 0.03, 0.2, { seg: 10 }); for (let i = 0; i < 4; i++) b.fin([[-0.07, 0], [0.07, 0], [0, 0.11]], 0.05, i % 2 ? 0xe7cf97 : 0xd8b56e, -0.22 + (i % 2) * 0.1, 0.05, 0.1 + Math.floor(i / 2) * 0.08);
  for (let i = 0; i < 4; i++) b.sphere(0.045, [0xc9553f, 0x86a34c][i % 2], 0.3 + 0.07 * (i % 2), 0.09, 0.17 + 0.05 * (i >> 1), { seg: 6, rings: 4 }); b.lathe([[0.05, 0.02], [0.055, 0.22], [0.02, 0.28], [0.02, 0.36]], 0x5d8a72, 0.5, 0, -0.06, { seg: 7 });
}
export function easel(b: Builder, seed: number) {
  for (const s of [-1, 1]) b.box(0.045, 1.6, 0.045, PALE, s * 0.26, 0, 0.1, { rx: -0.13, rz: s * 0.09 }); b.box(0.045, 1.5, 0.045, PALE, 0, 0, -0.3, { rx: 0.3 }); b.box(0.7, 0.05, 0.09, PALE, 0, 0.72, 0.1);
  b.box(0.78, 0.6, 0.035, WHITE, 0, 0.78, 0.09, { rx: -0.13 }); b.push(0, 0.78, 0.115); b.box(0.7, 0.24, 0.02, 0x9fc9cf, 0, 0.29, 0.0, { rx: -0.13 }); b.box(0.7, 0.16, 0.02, 0x7fa05c, 0, 0.14, 0.018, { rx: -0.13 }); b.box(0.7, 0.1, 0.02, 0x4b9fab, 0, 0.04, 0.034, { rx: -0.13 }); b.sphere(0.07, [GOLD, RED][seed % 2], 0.18, 0.43, 0.0, { seg: 7, rings: 5, sz: 0.3 }); b.pop();
  b.box(0.32, 0.4, 0.3, WOOD, 0.62, 0, 0.42); for (let i = 0; i < 4; i++) b.cyl(0.03, 0.03, 0.1, PETAL[i], 0.52 + i * 0.07, 0.4, 0.42, { seg: 6 });
}
/** A fishing rod for somebody sitting `seat` above the floor: the grip in their hands, the line running down to a float `water` above it. */
export function rod(b: Builder, seat = 0, water = -0.42) {
  const tilt = 0.96, long = 2.7, y = seat + 0.13, z = 0.14, up = y + long * Math.cos(tilt), out = z + long * Math.sin(tilt);
  const along = (h: number, r0: number, r1: number, color: number, at: number) => b.cyl(r1, r0, h, color, 0, y + (at + h / 2) * Math.cos(tilt) - h / 2, z + (at + h / 2) * Math.sin(tilt), { rx: tilt, seg: 6 });
  along(long, 0.018, 0.008, 0x7a5139, 0); along(0.36, 0.026, 0.024, 0xb98a57, 0); along(0.05, 0.034, 0.034, 0x3a2c24, 0.36);
  b.cyl(0.004, 0.004, up - water, 0xf4efe2, 0, water, out, { seg: 3 }); b.sphere(0.05, RED, 0, water, out, { seg: 6, rings: 4 });
}
export function chessTable(b: Builder) {
  b.cyl(0.13, 0.2, 0.7, STONE, 0, 0, 0, { seg: 8 }); b.box(0.86, 0.07, 0.86, SLAB, 0, 0.7, 0, { r: 0.02 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) b.box(0.08, 0.006, 0.08, 0x5c4a3e, -0.28 + i * 0.08, 0.77, -0.28 + j * 0.08);
  for (let i = 0; i < 11; i++) b.cone(0.028, 0.12, i % 2 ? WHITE : 0x3a2c24, -0.28 + ((i * 3) % 8) * 0.08, 0.775, -0.28 + ((i * 5) % 8) * 0.08, { seg: 6 });
  for (const q of [-1, 1]) { b.cyl(0.2, 0.17, 0.44, STONE, 0, 0, q * 0.78, { seg: 9 }); b.cyl(0.23, 0.23, 0.05, SLAB, 0, 0.42, q * 0.78, { seg: 9 }); }
}
export function iceCart(b: Builder, lit: Builder) {
  b.box(1.5, 0.75, 0.78, 0xf3e4c4, 0, 0.36, 0, { r: 0.06 }); b.box(1.52, 0.16, 0.8, 0xe3a3ab, 0, 0.5, 0, { r: 0.03 }); for (const x of [-0.45, 0, 0.45]) { b.cyl(0.17, 0.17, 0.05, 0xc9cfcb, x, 1.1, 0, { seg: 10 }); b.sphere(0.13, [0xe3a3ab, 0xf0e6d2, 0x8a5a3c][Math.round(x / 0.45) + 1], x, 1.12, 0, { seg: 8, rings: 5, sy: 0.6 }); }
  for (const s of [-1, 1]) { b.torus(0.3, 0.035, DARK, -0.45, 0.31, s * 0.44, { seg: 14, rings: 5 }); for (let i = 0; i < 4; i++) b.box(0.03, 0.56, 0.03, DARK, -0.45, 0.03, s * 0.44, { rz: i * Math.PI / 4 }); b.box(0.07, 0.4, 0.07, DARK, 0.6, 0, s * 0.3); b.box(0.05, 1.4, 0.05, WHITE, 0.66, 1.05, s * 0.32); b.box(0.05, 1.4, 0.05, WHITE, -0.66, 1.05, s * 0.32); }
  for (let i = 0; i < 8; i++) b.box(0.22, 0.05, 1.15, i % 2 ? WHITE : 0xe3a3ab, -0.77 + i * 0.22, 2.42 - 0.05 * Math.abs(i - 3.5), 0); lit.sphere(0.08, 0xffd592, 0, 2.28, 0, { seg: 7, rings: 5 }); b.box(0.5, 0.05, 0.05, WOOD, -1.0, 0.98, 0); b.cone(0.13, 0.4, 0xd8a45c, 0.95, 1.4, 0, { rx: Math.PI, seg: 8 }); b.sphere(0.15, 0xe3a3ab, 0.95, 1.86, 0, { seg: 8, rings: 6 }); b.cyl(0.02, 0.02, 1.05, WHITE, 0.95, 0.4, 0, { seg: 5 });
}
/** A menu in chalk: a cup with steam, a slice of cake, and what they cost. */
export function chalkMenu(b: Builder, z: number) {
  const CHALK = 0xf2ecd9, PINK = 0xe8a7a0, line = (x: number, y: number, w: number, h = 0.028, c = CHALK, rz = 0) => b.box(w, h, 0.008, c, x, y, z, { rz });
  line(0, 1.63, 0.62, 0.05, PINK); line(-0.42, 1.62, 0.12); line(0.42, 1.62, 0.12);
  // The cup, its handle and saucer, and two curls of steam.
  line(-0.48, 1.2, 0.26, 0.15); b.torus(0.05, 0.014, CHALK, -0.32, 1.28, z, { seg: 10 }); line(-0.48, 1.15, 0.38); line(-0.54, 1.4, 0.022, 0.1, CHALK, 0.25); line(-0.44, 1.4, 0.022, 0.1, CHALK, -0.25);
  for (const [i, w] of [0.44, 0.34, 0.4, 0.28].entries()) { line(-0.02 + w / 2, 1.45 - i * 0.12, w); line(0.58, 1.45 - i * 0.12, 0.1, 0.028, PINK); }
}
export function board(b: Builder, lit: Builder) { for (const s of [-1, 1]) b.box(0.11, 2.2, 0.11, DARK, s * 0.72, -0.2, 0); b.box(1.72, 1.0, 0.07, WOOD, 0, 0.85, 0, { r: 0.02 }); b.box(1.95, 0.09, 0.34, 0x7d5140, 0, 2.0, 0); lit.box(1.5, 0.03, 0.06, 0xffd592, 0, 1.94, 0.09); }

// ---- water's edge -----------------------------------------------------------------------------------------
/** Hangs at the waterline: the hull floats at y = 0. */
export function rowboat(b: Builder, c: number, stowed = true) {
  const hull = new THREE.CylinderGeometry(0.62, 0.62, 2.9, 12, 5, true, 0, Math.PI), p = hull.getAttribute('position');
  for (let i = 0; i < p.count; i++) { const l = p.getY(i) / 1.45, k = 1 - Math.pow(Math.abs(l), 2.6) * (l > 0 ? 0.98 : 0.55), x = p.getX(i), z = p.getZ(i); p.setXYZ(i, z * k, -x * 0.68 * (0.55 + 0.45 * k) + 0.3 + 0.16 * l * l, l * 1.45); }
  hull.computeVertexNormals(); b.custom(hull.clone(), c, 0, 0, 0); const inner = hull.toNonIndexed(); inner.scale(0.93, 0.93, 0.95);
  const q = inner.getAttribute('position'); for (let i = 0; i < q.count; i += 3) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); q.setXYZ(i, q.getX(i + 1), q.getY(i + 1), q.getZ(i + 1)); q.setXYZ(i + 1, x, y, z); } inner.computeVertexNormals(); b.custom(inner, PALE, 0, 0.03, 0);
  b.box(0.82, 0.03, 2.0, WOOD, 0, 0.02, -0.08); for (const z of [-0.95, -0.05, 0.72]) b.box(z > 0.5 ? 0.86 : 1.08, 0.05, 0.26, PALE, 0, 0.24, z);
  if (stowed) for (const s of [-1, 1]) { b.box(0.05, 0.05, 2.0, DARK, s * 0.72, 0.36, 0.15, { ry: s * 0.12, rx: 0.02 }); b.box(0.16, 0.03, 0.42, WHITE, s * 0.6, 0.35, -0.95, { ry: s * 0.12 }); }
}
export function reeds(b: Builder, seed: number) {
  for (let i = 0; i < 15; i++) { const a = i * 2.4 + seed, r = 0.1 + 0.42 * Math.sqrt(i / 15), h = 0.75 + 0.55 * Math.abs(Math.sin(i * 7.1 + seed)), x = Math.sin(a) * r, z = Math.cos(a) * r; b.cone(0.035, h, [0x7f9a4f, 0x6b8a47, 0x93a65a][i % 3], x, -0.12, z, { seg: 3, rx: 0.16 * Math.cos(a), rz: -0.16 * Math.sin(a) }); if (i % 4 === seed % 4) { b.cyl(0.012, 0.014, h * 1.05, 0x8fa055, x, -0.1, z, { seg: 3 }); b.cyl(0.04, 0.04, 0.2, 0x7a4c33, x, h * 0.9, z, { seg: 6 }); } }
}
export function lily(b: Builder, seed: number) { for (let i = 0; i < 6; i++) { const a = i * 1.1 + seed, r = 0.2 + 0.16 * i; b.cyl(0.2 + 0.05 * (i % 2), 0.2, 0.018, [0x6d9a52, 0x7fab5f, 0x5f8a4a][i % 3], Math.sin(a) * r, 0.012, Math.cos(a) * r, { seg: 9 }); if (i % 3 === 0) { b.sphere(0.1, [0xf0b9c4, 0xf6efe0][seed % 2], Math.sin(a) * r, 0.08, Math.cos(a) * r, { seg: 7, rings: 4, sy: 0.75 }); b.sphere(0.04, GOLD, Math.sin(a) * r, 0.14, Math.cos(a) * r, { seg: 5, rings: 3 }); } } }
/** A weeping willow: a leaning trunk, a loose crown and curtains of leaves that nearly reach the ground. */
export function willow(b: Builder, seed: number) {
  const lean = 0.12, leaf = [0x8aa84f, 0x7b9b48, 0x9ab65e];
  b.cyl(0.17, 0.34, 2.6, 0x6d5140, 0, -0.3, 0, { seg: 8, rz: -lean * 0.6 }); for (let i = 0; i < 4; i++) { const a = i * 1.57 + seed; b.cyl(0.07, 0.13, 1.5, 0x6d5140, Math.sin(a) * 0.5 + 0.2, 2.0, Math.cos(a) * 0.5, { seg: 6, rx: 0.75 * Math.cos(a), rz: -0.75 * Math.sin(a) }); }
  for (const [x, y, z, r, k] of [[0.2, 3.7, 0, 1.45, 0], [1.05, 3.35, 0.45, 1.05, 1], [-0.75, 3.4, 0.5, 1.1, 2], [0.1, 3.4, -0.95, 1.1, 1], [0.35, 3.3, 1.1, 0.95, 0]]) b.sphere(r, leaf[k], x, y, z, { seg: 9, rings: 6, sy: 0.62 });
  for (let i = 0; i < 44; i++) { const a = i * 2 * Math.PI / 44 + 0.16 * Math.sin(i * 3 + seed), r = 1.5 + 0.5 * Math.sin(i * 5.3 + seed), l = 1.55 + 0.95 * Math.abs(Math.sin(i * 2.7 + seed)), y = 3.5 + 0.2 * Math.sin(i * 1.9); b.cyl(0.17, 0.035, l, leaf[i % 3], 0.15 + Math.sin(a) * r, y - l, Math.cos(a) * r, { seg: 5, ry: a, rx: -0.05, sz: 0.5 }); }
}
export const willowFar: Make = b => { b.cyl(0.18, 0.3, 2.6, 0x6d5140, 0, -0.2, 0, { seg: 5 }); b.sphere(1.95, 0x86a44e, 0.15, 3.1, 0, { seg: 8, rings: 5, sy: 0.72 }); for (let i = 0; i < 9; i++) { const a = i * 0.698 + (i % 3) * 0.11, h = 1.5 + (i * 7 % 5) * 0.22; b.cyl(0.4, 0.17, h, i % 2 ? 0x7b9b48 : 0x88a550, 0.15 + Math.cos(a) * 1.6, 3.05 - h, Math.sin(a) * 1.6, { seg: 4 }); } };

// ---- small animals ------------------------------------------------------------------------------------------
export function duck(b: Builder, body: number, head: number) { b.sphere(0.17, body, 0, 0.06, -0.02, { seg: 8, rings: 6, sz: 1.5, sy: 0.8 }); b.cone(0.09, 0.18, shade(body, -0.12), 0, 0.12, -0.28, { rx: -1.1, seg: 6 }); b.cyl(0.05, 0.065, 0.16, head, 0, 0.1, 0.17, { seg: 6 }); b.sphere(0.085, head, 0, 0.29, 0.19, { seg: 7, rings: 5 }); b.box(0.07, 0.025, 0.1, 0xe0a13c, 0, 0.27, 0.29); }
export function swan(b: Builder) { b.sphere(0.3, 0xf7f1e4, 0, 0.12, -0.05, { seg: 9, rings: 6, sz: 1.55, sy: 0.8 }); for (const s of [-1, 1]) b.sphere(0.2, 0xeee5d2, s * 0.17, 0.22, -0.14, { seg: 7, rings: 5, sz: 1.7, sx: 0.5 }); for (let i = 0; i < 6; i++) { const u = i / 5; b.sphere(0.075 - 0.008 * i, 0xf7f1e4, 0, 0.2 + 0.5 * u, 0.38 + 0.12 * Math.sin(u * 4.4), { seg: 6, rings: 4, sy: 1.25 }); } b.sphere(0.075, 0xf7f1e4, 0, 0.75, 0.36, { seg: 7, rings: 5 }); b.cone(0.04, 0.15, 0xe08a3c, 0, 0.66, 0.47, { rx: Math.PI / 2, seg: 5 }); }
export function butterfly(b: Builder, c: number) { for (const s of [-1, 1]) { b.box(0.1, 0.008, 0.1, c, s * 0.055, 0, 0.03, { ry: s * 0.3 }); b.box(0.075, 0.008, 0.075, shade(c, -0.15), s * 0.045, 0, -0.05, { ry: -s * 0.3 }); } b.box(0.014, 0.014, 0.13, 0x3a2c24, 0, 0, 0); }
export function bird(b: Builder) { b.fin([[0, 0], [0.55, 0.1], [0.16, 0.16]], 0.02, 0x5c5a55, 0, 0, 0, { rx: -Math.PI / 2 }); b.fin([[0, 0], [-0.16, 0.16], [-0.55, 0.1]], 0.02, 0x5c5a55, 0, 0, 0, { rx: -Math.PI / 2 }); b.sphere(0.06, 0x4a4843, 0, 0, -0.06, { seg: 5, rings: 4, sz: 2.6 }); }
export function kite(b: Builder, c: number) { b.fin([[0, 0.62], [0.42, 0.1], [0, -0.62], [-0.42, 0.1]], 0.02, c, 0, 0, 0); b.fin([[0, 0.6], [0.4, 0.1], [0, 0.1]], 0.03, WHITE, 0, 0, 0); b.fin([[0, 0.1], [0, -0.6], [-0.4, 0.1]], 0.03, GOLD, 0, 0, 0); for (let i = 0; i < 6; i++) b.box(0.17, 0.07, 0.02, [RED, WHITE, GOLD][i % 3], 0.13 * Math.sin(i * 1.3), -0.86 - i * 0.24, 0, { rz: 0.5 * Math.cos(i * 1.3) }); }
/** One oar, held at its rowlock and reaching out along +x. */
export function oar(b: Builder) { b.box(2.0, 0.05, 0.05, PALE, 0.55, 0, 0); b.box(0.5, 0.03, 0.17, WHITE, 1.7, 0.01, 0); }
export function robin(b: Builder) { b.sphere(0.07, 0x8a6a4c, 0, 0.09, 0, { seg: 7, rings: 5, sz: 1.35 }); b.sphere(0.055, 0xd9764a, 0, 0.1, 0.05, { seg: 6, rings: 4 }); b.sphere(0.05, 0x8a6a4c, 0, 0.18, 0.05, { seg: 6, rings: 4 }); b.cone(0.015, 0.05, 0xe0a13c, 0, 0.16, 0.12, { rx: Math.PI / 2, seg: 4 }); b.box(0.05, 0.015, 0.12, 0x6b513a, 0, 0.1, -0.13, { rx: 0.3 }); }
