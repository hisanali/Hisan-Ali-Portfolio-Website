// The pieces the beach, the pier and the marina are made of. Metres, facing +z, standing on y = 0
// unless said. Boats float with the waterline at y = 0 and the bow towards +z.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { festoon } from './details';
import { railing } from './park-kit';

const WOOD = 0x8f6242, DARK = 0x5f4231, PALE = 0xb98f62, WHITE = 0xefe6d2, IRON = 0x35494a, STONE = 0x9c9484, SLAB = 0xb9ab93, RED = 0xb24d3e, GOLD = 0xe0a848, BLUE = 0x4c6687, SAGE = 0x7f9a8c, ROPE = 0xd6c6a4, TEAL = 0x3f7d84;
export const STRIPE = [0xc9604c, 0x4f8791, 0xe0a848, 0x7f9a5c, 0xb8707e];
type B = Builder;
const TAU = Math.PI * 2;

// ---- floors ---------------------------------------------------------------------------------------
/** Boards laid across, from -hd to +hd, falling by `fall`, with a beam along each side. */
function boards(b: B, hw: number, hd: number, step = 0.3, fall = 0, tone = PALE) {
  const n = Math.max(1, Math.round(hd * 2 / step)), w = hd * 2 / n, tilt = Math.atan2(fall, hd * 2);
  for (let i = 0; i < n; i++) { const v = -hd + w * (i + 0.5); b.box(hw * 2 + 0.05 * Math.sin(i * 5.3), 0.05, w / Math.cos(tilt) - 0.03, shade(tone, [0, -0.07, 0.05, -0.03, 0.02][i % 5]), 0.015 * Math.sin(i * 3.7), -0.05 - fall * v / (hd * 2), v, { rx: tilt }); }
  for (const s of [-1, 0, 1]) b.box(0.12, 0.2, hd * 2 / Math.cos(tilt), DARK, s * (hw - 0.14), -0.26, 0, { rx: tilt });
}
/** A piece of the pier, `part` metres of it, on raking piles that reach the sea bed. */
export function pier(b: B, hw: number, hd: number, legs: number) {
  boards(b, hw, hd, 0.42);
  for (let v = -hd + 1.2; v < hd; v += 4) {
    for (const s of [-1, 1]) b.cyl(0.15, 0.17, legs, DARK, s * (hw - 0.3), -legs - 0.2, v, { seg: 7, rz: s * 0.04 });
    b.box(hw * 2 - 0.2, 0.2, 0.2, DARK, 0, -0.5, v);
    b.box(0.09, Math.hypot(hw * 2 - 0.8, legs * 0.45), 0.09, DARK, 0, -legs * 0.275 - 0.6 - Math.hypot(hw * 2 - 0.8, legs * 0.45) / 2, v, { rz: Math.atan2(hw * 2 - 0.8, legs * 0.45) });
  }
}
export function steps(b: B, hw: number, hd: number, fall: number) {
  const n = Math.round(fall / 0.17), run = hd * 2 / n;
  for (let i = 0; i < n; i++) { b.box(hw * 2 - 0.16, 0.06, run + 0.04, shade(PALE, i % 2 ? 0.03 : -0.05), 0, fall / 2 - (i + 0.5) * fall / n - 0.03, -hd + run * (i + 0.5)); }
  const l = Math.hypot(fall, hd * 2), tilt = Math.atan2(fall, hd * 2);
  for (const s of [-1, 1]) {
    b.box(0.1, 0.3, l, DARK, s * (hw - 0.05), -0.28, 0, { rx: tilt }); b.box(0.08, 0.08, l, WOOD, s * (hw - 0.05), 0.84, 0, { rx: tilt });
    for (const v of [-hd + 0.12, 0, hd - 0.12]) b.box(0.09, 1.02, 0.09, WHITE, s * (hw - 0.05), -0.12 - fall * v / (hd * 2), v);
  }
  b.box(0.14, fall + 1, 0.14, DARK, -hw + 0.1, -fall / 2 - 1, -hd + 0.1); b.box(0.14, fall + 1, 0.14, DARK, hw - 0.1, -fall / 2 - 1, -hd + 0.1);
}
/** A stone terrace with a rounded coping. `deep` is how far its walls go down. */
export function quay(b: B, hw: number, hd: number, deep: number) {
  b.box(hw * 2, deep - 0.1, hd * 2, STONE, 0, -deep, 0);
  const nu = Math.round(hw * 2 / 1.5), nv = Math.round(hd * 2 / 1.5), du = (hw * 2 - 0.8) / nu, dv = (hd * 2 - 0.8) / nv;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) b.box(du - 0.05, 0.12, dv - 0.05, shade(SLAB, [0, -0.045, 0.04, -0.02, 0.055, -0.06][(i * 5 + j * 3 + (i * j) % 4) % 6]), -hw + 0.4 + du * (i + 0.5), -0.12, -hd + 0.4 + dv * (j + 0.5));
  for (const s of [-1, 1]) { b.box(hw * 2 + 0.12, 0.24, 0.42, shade(STONE, 0.1), 0, -0.24, s * (hd - 0.15), { r: 0.06 }); b.box(0.42, 0.24, hd * 2 - 0.5, shade(STONE, 0.1), s * (hw - 0.15), -0.24, 0, { r: 0.06 }); }
  // Courses of big blocks down the outer face, with a few standing proud, and a line of weed.
  for (let k = 0; k < Math.floor(deep / 0.62); k++) for (let i = 0; i < hw * 2 / 1.7; i++) if ((i * 7 + k * 3) % 4 === 0) b.box(1.5, 0.52, 0.08, shade(STONE, (i + k) % 2 ? 0.05 : -0.07), Math.min(hw - 0.8, -hw + 0.9 + i * 1.7 + (k % 2) * 0.5), -0.9 - k * 0.62, hd + 0.02, { r: 0.03 });
}
export function gangway(b: B, hw: number, hd: number, fall: number) {
  boards(b, hw, hd, 0.4, fall, 0xa98a63); const l = Math.hypot(fall, hd * 2), tilt = Math.atan2(fall, hd * 2);
  for (const s of [-1, 1]) {
    b.box(0.06, 0.06, l, WHITE, s * (hw - 0.03), 0.92, 0, { rx: tilt }); b.box(0.05, 0.05, l, WHITE, s * (hw - 0.03), 0.48, 0, { rx: tilt });
    for (let i = 0; i <= 6; i++) { const v = -hd + 0.1 + i * (hd * 2 - 0.2) / 6; b.box(0.06, 1.0, 0.06, WHITE, s * (hw - 0.03), -0.05 - fall * v / (hd * 2), v); }
  }
}
/** A floating walkway: boards on blue drums, with a pile through a ring at each end. */
export function pontoon(b: B, hw: number, hd: number, deep: number) {
  boards(b, hw, hd, 0.34, 0, 0xa98a63); b.box(hw * 2 - 0.1, 0.34, hd * 2 - 0.1, 0x6f6456, 0, -0.62, 0);
  for (const s of [-1, 1]) b.box(0.08, 0.14, hd * 2, 0x6f5742, s * (hw + 0.02), -0.17, 0);
  const n = Math.max(1, Math.round(hd / 4)); for (let i = 0; i <= n; i++) for (const s of hw > 1 ? [-1, 1] : [1]) if (hw > 1 || i === n) pile(b, s * (hw + (hw > 1 ? 0.14 : -0.28)), hw > 1 ? -hd + 0.6 + i * (hd * 2 - 1.2) / n : hd + 0.14, deep);
}
export function pile(b: B, x: number, z: number, deep: number) { b.cyl(0.13, 0.14, deep + 1.5, DARK, x, -deep, z, { seg: 7 }); b.cone(0.17, 0.16, WHITE, x, 1.5, z, { seg: 7 }); b.torus(0.18, 0.03, IRON, x, -0.08, z, { rx: Math.PI / 2, seg: 9, rings: 4 }); }
export function cleat(b: B, x: number, z: number) { b.box(0.05, 0.07, 0.05, IRON, x, 0, z); b.box(0.26, 0.05, 0.06, IRON, x, 0.07, z, { r: 0.02 }); }
/** Power, water and a little light at the head of a finger. */
export function pedestal(b: B, lit: B) { b.box(0.2, 0.8, 0.2, WHITE, 0, 0, 0, { r: 0.03 }); b.box(0.26, 0.06, 0.26, BLUE, 0, 0.96, 0, { r: 0.02 }); b.box(0.16, 0.16, 0.16, IRON, 0, 0.8, 0); lit.box(0.2, 0.12, 0.2, 0xffd592, 0, 0.82, 0); b.torus(0.13, 0.025, 0x7f9a5c, 0, 0.42, 0.13, { seg: 9, rings: 4 }); }
export function ladder(b: B, down: number) { for (const s of [-1, 1]) { b.cyl(0.03, 0.03, down + 0.85, 0xc9c4b4, s * 0.23, -down, 0.07, { seg: 6 }); b.torus(0.16, 0.03, 0xc9c4b4, s * 0.23, 0.85, -0.09, { ry: Math.PI / 2, seg: 10, rings: 5 }); } for (let y = -down + 0.1; y < 0.1; y += 0.28) b.box(0.44, 0.04, 0.07, 0xc9c4b4, 0, y, 0.07); }
export function raft(b: B) {
  boards(b, 2.1, 2.1, 0.3); b.box(4.1, 0.3, 4.1, 0x6f6456, 0, -0.56, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) b.cyl(0.3, 0.3, 0.9, TEAL, s * 1.6, -0.82, q * 1.35, { rx: Math.PI / 2, seg: 9 });
  b.push(0, 0, 2.08); ladder(b, 1); b.pop();
  b.cyl(0.04, 0.05, 2.1, WHITE, -1.8, 0, -1.8, { seg: 6 }); b.fin([[0, 0], [0.75, 0.2], [0, 0.42]], 0.02, GOLD, -1.78, 1.62, -1.8); b.box(1.5, 0.05, 0.75, 0xc9604c, 0.6, 0, -0.7, { r: 0.02 });
}
/** A length of breakwater: a paved walk on a stone wall. The rocks along it are placed one by one. */
export function mole(b: B, hw: number, hd: number, deep: number) {
  b.box(hw * 2, deep - 0.08, hd * 2 + 0.2, 0x8b8577, 0, -deep, 0); const n = Math.max(1, Math.round(hd * 2 / 1.3)), w = hd * 2 / n;
  for (let i = 0; i < n; i++) for (const s of [-1, 0, 1]) b.box(hw * 0.667 - 0.05, 0.1, w - 0.05, shade(SLAB, [-0.06, 0.02, -0.02, -0.09, 0.05][(i * 3 + s + 1) % 5]), s * hw * 0.667, -0.1 + 0.006 * Math.sin(i * 2.1 + s), -hd + w * (i + 0.5));
}
export function moleJoint(b: B, r: number, deep: number) { b.cyl(r, r + 0.5, deep - 0.13, 0x8b8577, 0, -deep, 0, { seg: 18 }); b.cyl(r - 0.04, r - 0.04, 0.075, shade(SLAB, -0.03), 0, -0.13, 0, { seg: 18 }); }

// ---- on the pier ------------------------------------------------------------------------------------
export function pierLamp(b: B, lit: B) {
  b.lathe([[0.13, 0], [0.13, 0.12], [0.07, 0.2], [0.05, 1.2], [0.045, 2.7]], IRON, 0, 0, 0, { seg: 7 }); b.box(0.24, 0.05, 0.24, IRON, 0, 2.7, 0); b.cone(0.22, 0.22, TEAL, 0, 3.06, 0, { seg: 6 }); b.box(0.14, 0.26, 0.14, 0xf0d79c, 0, 2.76, 0);
  lit.box(0.17, 0.28, 0.17, 0xffd592, 0, 2.76, 0);
}
/** The lantern pavilion at the pier's end: eight posts, a scalloped roof in two tones and a glass crown. */
export function pavilion(b: B, lit: B) {
  const R = 3.1;
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * TAU / 8, x = Math.sin(a) * R, z = Math.cos(a) * R; b.cyl(0.09, 0.11, 2.9, WHITE, x, 0, z, { seg: 8 }); b.box(0.28, 0.12, 0.28, TEAL, x, 2.78, z, { ry: a });
    b.box(2.42, 0.2, 0.12, WHITE, Math.sin(i * TAU / 8) * (R * 0.924), 2.9, Math.cos(i * TAU / 8) * (R * 0.924), { ry: i * TAU / 8 });
    for (const s of [-1, 1]) b.box(0.55, 0.06, 0.06, TEAL, x - Math.cos(a) * s * 0.24, 2.6, z + Math.sin(a) * s * 0.24, { ry: a, rz: s * 0.8 });
    // Every other side of the roof is a darker blue, like a parasol.
    const g = new THREE.CylinderGeometry(1.05, R + 0.55, 1.5, 2, 1, true, i * TAU / 8 - TAU / 16, TAU / 8); b.custom(g, i % 2 ? 0x5b96a0 : 0xe9dcc0, 0, 3.8, 0);
    b.sphere(0.16, i % 2 ? 0x5b96a0 : 0xe9dcc0, Math.sin(i * TAU / 8) * (R + 0.36), 3.03, Math.cos(i * TAU / 8) * (R + 0.36), { seg: 6, rings: 4, sx: 3, ry: i * TAU / 8 }); b.box(0.07, 0.7, 0.07, WHITE, Math.sin(i * TAU / 8) * R, 2.66, Math.cos(i * TAU / 8) * R);
  }
  b.cyl(0.9, 0.98, 0.16, WHITE, 0, 4.5, 0, { seg: 8 }); for (let i = 0; i < 8; i++) b.box(0.07, 0.72, 0.07, WHITE, Math.sin(i * TAU / 8) * 0.8, 4.62, Math.cos(i * TAU / 8) * 0.8);
  b.cyl(0.7, 0.7, 0.64, 0xe9d6a4, 0, 4.66, 0, { seg: 8 }); lit.cyl(0.73, 0.73, 0.62, 0xffcf7e, 0, 4.67, 0, { seg: 8 });
  b.cyl(1.14, 1.08, 0.05, TEAL, 0, 5.27, 0, { seg: 8 }); b.lathe([[1.15, 0], [0.75, 0.4], [0.3, 0.75], [0.05, 1.3]], TEAL, 0, 5.3, 0, { seg: 8 }); b.sphere(0.12, GOLD, 0, 6.66, 0, { seg: 7, rings: 5 });
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + TAU / 16; festoon(b, lit, 0, 3.5, 0, Math.sin(a) * (R - 0.15), 2.86, Math.cos(a) * (R - 0.15), 0.35, 0.5); }
}
export function telescope(b: B) { b.lathe([[0.2, 0], [0.18, 0.06], [0.05, 0.14], [0.05, 1.02]], IRON, 0, 0, 0, { seg: 8 }); b.box(0.16, 0.16, 0.16, GOLD, 0, 1.0, 0, { r: 0.03 }); b.cyl(0.075, 0.06, 0.62, TEAL, 0, 0.9, 0.05, { rx: 1.42, seg: 9 }); b.cyl(0.088, 0.088, 0.08, GOLD, 0, 1.21, 0.33, { rx: 1.42, seg: 9 }); b.box(0.42, 0.08, 0.3, WOOD, 0, 0, -0.42); }
export function lifeRing(b: B) { b.box(0.1, 1.5, 0.1, WHITE, 0, 0, 0); b.box(0.66, 0.72, 0.05, WHITE, 0, 0.86, 0.06, { r: 0.02 }); b.box(0.74, 0.07, 0.2, TEAL, 0, 1.58, 0.08); b.torus(0.2, 0.055, RED, 0, 1.22, 0.14, { seg: 16, rings: 6 }); for (let i = 0; i < 4; i++) b.box(0.09, 0.14, 0.14, 0xf7f0e0, Math.sin((i + 0.5) * TAU / 4) * 0.2, 1.15 + Math.cos((i + 0.5) * TAU / 4) * 0.2, 0.14, { rz: -(i + 0.5) * TAU / 4 }); }
export function fishRail(b: B, a: number, c: number, z: number) { railing(b, a, c, z, WHITE); }

// ---- on the sand --------------------------------------------------------------------------------------
/** The same surface seen from the other side: the underneath of a canopy, which is also what casts its shadow. */
function inward(g: THREE.BufferGeometry) {
  const at = g.getIndex()!, n = g.getAttribute('normal');
  for (let i = 0; i < at.count; i += 3) { const k = at.getX(i); at.setX(i, at.getX(i + 1)); at.setX(i + 1, k); }
  for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
  return g;
}
export function parasol(b: B, look: number) {
  const a = STRIPE[look % 5]; b.cyl(0.03, 0.035, 2.53, PALE, 0, -0.2, 0, { seg: 6 });
  for (let i = 0; i < 10; i++) { const g = new THREE.CylinderGeometry(0.06, 1.3, 0.44, 1, 1, true, i * TAU / 10, TAU / 10); b.custom(g, i % 2 ? 0xf3e8cf : a, 0, 2.08, 0); b.custom(inward(new THREE.CylinderGeometry(0.05, 1.28, 0.43, 1, 1, true, i * TAU / 10, TAU / 10)), i % 2 ? 0xd9ccb0 : shade(a, -0.14), 0, 2.065, 0); }
  for (let i = 0; i < 10; i++) { const q = (i + 0.5) * TAU / 10; b.box(0.36, 0.1, 0.02, i % 2 ? 0xf3e8cf : a, Math.sin(q) * 1.26, 1.79, Math.cos(q) * 1.26, { ry: q }); }
  b.sphere(0.05, WHITE, 0, 2.34, 0, { seg: 6, rings: 4 }); b.cone(0.34, 0.12, 0xe3cd9c, 0, -0.03, 0, { seg: 8 });
}
/** Somebody sits towards the foot, facing +z. */
export function lounger(b: B, look: number) {
  const c = STRIPE[(look + 1) % 5]; for (const s of [-1, 1]) { b.box(0.05, 0.05, 1.25, PALE, s * 0.29, 0.3, 0.2); for (const z of [-0.3, 0.72]) b.box(0.05, 0.32, 0.05, PALE, s * 0.29, 0, z); b.box(0.05, 0.05, 0.86, PALE, s * 0.29, 0.52, -0.68, { rx: 0.72 }); b.box(0.04, 0.62, 0.04, PALE, s * 0.29, 0.02, -0.86, { rx: 0.25 }); }
  b.box(0.54, 0.04, 1.2, WHITE, 0, 0.35, 0.2); for (const z of [-0.15, 0.2, 0.55]) b.box(0.545, 0.045, 0.14, c, 0, 0.352, z); b.box(0.54, 0.04, 0.84, WHITE, 0, 0.56, -0.67, { rx: 0.72 }); b.box(0.545, 0.045, 0.16, c, 0, 0.6, -0.7, { rx: 0.72 }); b.box(0.36, 0.09, 0.2, c, 0, 0.78, -0.93, { rx: 0.72, r: 0.04 });
}
export function towel(b: B, look: number) { const c = STRIPE[look % 5]; b.box(0.84, 0.018, 1.7, 0xf0e4c8, 0, 0.005, 0); for (let i = 0; i < 4; i++) b.box(0.845, 0.022, 0.2, c, 0, 0.005, -0.66 + i * 0.44); b.box(0.5, 0.1, 0.24, shade(c, 0.12), 0, 0.02, -0.68, { r: 0.04 }); b.box(0.12, 0.2, 0.3, 0xd9b27c, 0.6, 0, -0.5, { r: 0.03 }); b.torus(0.08, 0.012, 0xa8845a, 0.6, 0.22, -0.5, { ry: Math.PI / 2, seg: 8, rings: 3 }); }
/** Beach huts: each with its own colour, gable and door. The floor is up two steps. */
export function hut(b: B, lit: B, look: number) {
  const wall = [0xd98a6c, 0x7fa9ab, 0xe6c678, 0xa9bd8c, 0xcf98a0, 0x8b9ec0][look % 6], trim = 0xf5ecd8, H = 1.95;
  for (const s of [-1, 1]) for (const z of [-0.85, 0.85]) b.box(0.14, 0.9, 0.14, DARK, s * 0.88, -0.5, z); b.box(2.12, 0.1, 2.9, PALE, 0, 0.34, 0.35);
  for (let i = 0; i < 9; i++) b.box(0.222, H, 0.06, shade(wall, i % 2 ? -0.035 : 0.02), -0.9 + i * 0.225, 0.44, -0.97); 
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) b.box(0.06, H, 0.236, shade(wall, i % 2 ? -0.03 : 0.02), s * 0.97, 0.44, -0.86 + i * 0.246);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) b.box(0.222, H, 0.06, i ? shade(wall, 0.02) : trim, s * (0.55 + (1 - i) * -0.02 + i * 0.26), 0.44, 0.92);
  // The gables follow the pitch, which differs from hut to hut.
  const rise = 0.62 + 0.22 * (look % 3), slope = Math.atan2(rise, 1.12), l = Math.hypot(rise, 1.12) + 0.1;
  for (const z of [-0.96, 0.9]) b.fin([[-1, 0], [1, 0], [0, rise * 0.92]], 0.06, shade(wall, 0.04), 0, 0.44 + H, z);
  for (const s of [-1, 1]) { b.box(l, 0.07, 2.4, look % 2 ? 0x8a5a44 : 0x5f7f86, s * 0.54, 0.44 + H + rise / 2 - 0.02, 0.06, { rz: -s * slope }); b.box(l, 0.12, 0.05, trim, s * 0.54, 0.44 + H + rise / 2 - 0.02, 1.28, { rz: -s * slope }); }
  b.box(0.86, 1.72, 0.05, look % 2 ? trim : shade(wall, -0.24), 0, 0.44, 0.93); for (let i = 0; i < 4; i++) b.box(0.18, 1.6, 0.02, look % 2 ? shade(wall, -0.1) : trim, -0.3 + i * 0.2, 0.5, 0.965); b.box(0.05, 0.12, 0.05, GOLD, 0.32, 1.25, 0.99);
  b.cyl(0.17, 0.17, 0.05, 0x55686a, 0, 2.42 + rise * 0.16, 0.92, { rx: Math.PI / 2, seg: 10 }); lit.cyl(0.14, 0.14, 0.02, 0xffd08a, 0, 2.42 + rise * 0.16, 0.99, { rx: Math.PI / 2, seg: 10 });
  for (const s of [-1, 1]) { b.box(0.07, 0.72, 0.07, trim, s * 1.0, 0.44, 1.74); b.box(0.06, 0.06, 0.8, trim, s * 1.0, 1.1, 1.35); }
  b.box(0.95, 0.16, 0.3, PALE, 0, 0.1, 1.98); b.box(0.95, 0.1, 0.3, PALE, 0, -0.08, 2.26);
  if (look % 3 === 0) { b.box(0.5, 0.05, 0.42, 0xf3e8cf, 0.62, 0.8, 1.4, { rx: -0.5 }); b.box(0.5, 0.46, 0.04, 0xf3e8cf, 0.62, 0.9, 1.2, { rx: -0.3 }); } else if (look % 3 === 1) b.torus(0.24, 0.07, STRIPE[look % 5], -0.72, 1.75, 1.0, { seg: 12, rings: 6 });
}
export function guardTower(b: B, lit: B) {
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.13, 2.9, 0.13, WHITE, s * 0.98, -0.5, q * 0.85, { rz: s * 0.09, rx: -q * 0.07 });
  b.box(2.2, 0.12, 2.5, PALE, 0, 2.1, 0.25); for (const s of [-1, 1]) { b.box(0.07, 0.07, 2.4, WHITE, s * 1.05, 2.98, 0.25); for (const z of [-0.8, 0.2, 1.4]) b.box(0.07, 0.8, 0.07, WHITE, s * 1.05, 2.22, z); }
  b.box(1.7, 1.75, 1.3, 0xc9604c, 0, 2.22, -0.3); b.box(1.44, 0.8, 0.05, 0x4e5f5c, 0, 2.95, 0.36); lit.box(1.38, 0.74, 0.02, 0xffd08a, 0, 2.98, 0.395); b.box(1.74, 0.34, 1.34, WHITE, 0, 2.38, -0.3);
  b.box(2.3, 0.1, 2.1, WHITE, 0, 4.02, -0.05, { rx: -0.09, r: 0.03 }); b.cyl(0.03, 0.03, 1.5, WHITE, 0.95, 4.0, -0.7, { seg: 6 }); b.fin([[0, 0], [0.7, 0.18], [0, 0.42]], 0.02, GOLD, 0.97, 4.95, -0.7);
  for (let i = 0; i < 6; i++) b.box(0.62, 0.07, 0.2, PALE, 0, 0.1 + i * 0.35, 2.5 - i * 0.19); for (const s of [-1, 1]) b.box(0.08, 2.5, 0.08, WHITE, s * 0.36, -0.1, 2.02, { rx: -0.48 });
  b.push(-1.12, 1.1, 0.4, -Math.PI / 2); b.torus(0.24, 0.07, RED, 0, 0, 0, { seg: 12, rings: 6 }); b.pop();
}
export function net(b: B) {
  for (const s of [-1, 1]) { b.cyl(0.05, 0.06, 2.8, WHITE, s * 4.2, -0.4, 0, { seg: 7 }); b.box(0.02, 0.02, 1.5, ROPE, s * 4.75, 1.1, 0, { ry: Math.PI / 2, rz: 0 }); }
  b.box(8.4, 0.09, 0.03, WHITE, 0, 2.28, 0); b.box(8.4, 0.05, 0.02, WHITE, 0, 1.42, 0); for (let i = 1; i < 28; i++) b.box(0.012, 0.9, 0.012, 0xcfc6b0, -4.2 + i * 0.3, 1.42, 0); for (let i = 1; i < 4; i++) b.box(8.4, 0.012, 0.012, 0xcfc6b0, 0, 1.42 + i * 0.22, 0);
}
export function surfRack(b: B) {
  for (const s of [-1, 1]) { b.box(0.1, 1.9, 0.1, DARK, s * 1.5, -0.2, 0); b.box(0.1, 0.1, 1, DARK, s * 1.5, 0.1, 0); } b.box(3.1, 0.1, 0.1, WOOD, 0, 1.3, 0); b.box(3.1, 0.1, 0.1, WOOD, 0, 0.3, 0.1);
  for (let i = 0; i < 6; i++) board(b, i, -1.25 + i * 0.5, 0, 0.16, -0.12); b.box(1.5, 0.42, 0.06, TEAL, 0, 1.72, 0, { r: 0.02 });
}
export function board(b: B, look: number, x: number, y: number, z: number, lean = 0) { b.sphere(0.5, [0xf0e4c8, 0xe0a848, 0x7fb0ae, 0xd9705a, 0xf0e4c8, 0x8aa86c][look % 6], x, y + 1.05, z, { seg: 9, rings: 8, sx: 0.46, sy: 2.1, sz: 0.09, rx: lean }); b.box(0.035, 1.9, 0.03, look % 2 ? WHITE : 0xc9604c, x, y + 0.1, z + 0.035, { rx: lean }); }
export function shower(b: B) { b.box(1.5, 0.06, 1.5, PALE, 0, 0, 0); b.cyl(0.05, 0.06, 2.2, TEAL, 0, 0.05, -0.5, { seg: 7 }); b.box(0.05, 0.05, 0.5, TEAL, 0, 2.18, -0.28); b.cyl(0.13, 0.05, 0.07, GOLD, 0, 2.12, -0.05, { seg: 9 }); b.box(0.12, 0.06, 0.06, GOLD, 0, 1.15, -0.43); b.box(0.5, 0.5, 0.05, WHITE, 0.55, 1.15, -0.62, { r: 0.02 }); b.box(0.07, 1.3, 0.07, WOOD, 0.55, 0, -0.66); }
export function fire(b: B, lit: B) {
  for (let i = 0; i < 9; i++) b.sphere(0.17 + 0.03 * (i % 3), shade(STONE, i % 2 ? -0.1 : 0), Math.sin(i * TAU / 9) * 0.62, 0.05, Math.cos(i * TAU / 9) * 0.62, { seg: 6, rings: 4, sy: 0.7 });
  for (let i = 0; i < 5; i++) b.cyl(0.06, 0.07, 0.85, i % 2 ? DARK : 0x3b2b22, Math.sin(i * TAU / 5) * 0.18, 0.02, Math.cos(i * TAU / 5) * 0.18, { rx: -Math.cos(i * TAU / 5) * 0.6, rz: Math.sin(i * TAU / 5) * 0.6, seg: 6 });
  lit.cone(0.26, 0.75, 0xff9a3c, 0, 0.12, 0, { seg: 6 }); lit.cone(0.17, 0.95, 0xffd27a, 0.04, 0.12, 0.05, { seg: 5 }); lit.sphere(0.32, 0xe2562c, 0, 0.12, 0, { seg: 7, rings: 4, sy: 0.4 });
}
export function log(b: B, l: number, seed: number) { b.cyl(0.2, 0.24, l, 0xa89680, 0, 0.2 - l / 2, 0, { rz: -Math.PI / 2, seg: 8 }); b.cyl(0.19, 0.19, 0.03, 0xcdb996, l / 2, 0.185, 0, { rz: -Math.PI / 2, seg: 8 }); b.cyl(0.05, 0.08, 0.5, 0x9a8872, l * (0.1 + 0.05 * (seed % 3)), 0.3, 0.05, { rz: -0.7, rx: 0.4, seg: 6 }); }
export function driftwood(b: B, seed: number) { b.cyl(0.05, 0.13, 2.1, 0xb8a78e, 0.14, -0.86, 0, { rz: -1.45, seg: 7 }); b.cyl(0.03, 0.07, 0.9, 0xb8a78e, 0.42, 0, 0.12, { rz: -0.8, rx: 0.4 + 0.2 * (seed % 3), seg: 6 }); b.cyl(0.02, 0.05, 0.7, 0xc4b49a, 0.36, 0.14, -0.13, { rz: 0.4, rx: -0.6, seg: 5 }); }
export function shells(b: B, seed: number) { for (let i = 0; i < 6; i++) { const a = i * 2.4 + seed, r = 0.12 + 0.13 * i; b.sphere(0.05, [0xf3e0cc, 0xe8b9a4, 0xf7f0e0][i % 3], Math.cos(a) * r, 0.015, Math.sin(a) * r, { seg: 6, rings: 3, sy: 0.5, ry: a }); } b.fin([[0, 0.12], [0.035, 0.04], [0.12, 0.03], [0.055, -0.03], [0.08, -0.11], [0, -0.06], [-0.08, -0.11], [-0.055, -0.03], [-0.12, 0.03], [-0.035, 0.04]], 0.025, 0xe08a5c, 0.42, 0.02, 0.2, { rx: -Math.PI / 2 }); }
export function duneGrass(b: B, seed: number) { for (let i = 0; i < 16; i++) { const a = i * 2.4 + seed, r = 0.06 * i ** 0.75; b.cone(0.025, 0.55 + 0.3 * ((i * 7) % 5) / 5, [0x9aa565, 0xb3b073, 0x84985a][i % 3], Math.cos(a) * r, -0.05, Math.sin(a) * r, { seg: 3, rz: -Math.cos(a) * (0.25 + 0.2 * (i % 3)), rx: Math.sin(a) * (0.25 + 0.2 * (i % 2)) }); } }

// ---- fishermen's beach -------------------------------------------------------------------------------------
export function creels(b: B, seed: number) { for (let i = 0; i < 5; i++) { const x = (i % 3) * 0.86 - (i > 2 ? 0.43 : 0.86), y = i > 2 ? 0.46 : 0, c = [0x8a6a48, 0x7a5a3e][(i + seed) % 2]; b.box(0.78, 0.05, 0.5, c, x, y, 0); for (const s of [-1, 0, 1]) b.torus(0.24, 0.022, c, x + s * 0.36, y + 0.06, 0, { ry: Math.PI / 2, seg: 10, rings: 4 }); for (let k = 0; k < 5; k++) { const a = -1.3 + k * 0.65; b.box(0.74, 0.02, 0.02, ROPE, x, y + 0.08 + Math.cos(a) * 0.23, Math.sin(a) * 0.23); } } }
export function nets(b: B) {
  for (const s of [-1, 1]) { b.box(0.1, 2.1, 0.1, DARK, s * 1.9, -0.3, 0); b.box(0.08, 1.1, 0.08, DARK, s * 1.9, -0.1, 0.32, { rx: -0.6 }); } b.cyl(0.05, 0.05, 4.1, WOOD, 0, -0.33, 0, { rz: -Math.PI / 2, seg: 6 });
  for (let i = 0; i < 15; i++) b.box(0.018, 1.15 + 0.2 * Math.sin(i * 1.9), 0.018, 0x5e7f7c, -1.75 + i * 0.25, 0.42, 0.06 + 0.04 * Math.sin(i), { rz: (i % 2 ? 1 : -1) * 0.12 }); for (let k = 0; k < 4; k++) b.box(3.6, 0.018, 0.018, 0x5e7f7c, 0, 0.62 + k * 0.28, 0.07);
  for (let i = 0; i < 7; i++) b.sphere(0.09, i % 2 ? 0xe0a848 : 0xc9604c, -1.6 + i * 0.53, 1.62, 0.1, { seg: 7, rings: 5 });
}
/** The harbour hut: tarred boards, a tin roof, a hatch and a string of floats. */
export function netShed(b: B, lit: B) {
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) b.box(0.3, 2.4 + (s > 0 ? 0.35 : 0), 0.07, shade(0x3f4644, i % 3 ? 0.03 : -0.03), -2.02 + i * 0.311, 0, s * 1.45); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) b.box(0.07, 2.55, 0.28, shade(0x3f4644, i % 2 ? 0.04 : 0), s * 2.15, 0, -1.3 + i * 0.289);
  b.box(4.8, 0.08, 3.5, 0x9b5a42, 0, 2.72, 0, { rx: -0.12 }); for (let i = 0; i < 15; i++) b.box(0.06, 0.05, 3.5, shade(0x9b5a42, 0.09), -2.3 + i * 0.33, 2.8, 0, { rx: -0.12 });
  b.box(1.0, 1.95, 0.06, TEAL, -1.15, 0, 1.51); b.box(1.5, 0.9, 0.05, 0x4e5f5c, 0.75, 1.1, 1.5); lit.box(1.4, 0.8, 0.02, 0xffc36e, 0.75, 1.15, 1.535); b.box(1.8, 0.07, 0.4, PALE, 0.75, 1.0, 1.66); b.box(1.66, 0.06, 0.8, TEAL, 0.75, 2.08, 1.84, { rx: -0.35 });
  for (let i = 0; i < 6; i++) b.sphere(0.12, [0xe0a848, 0xc9604c, WHITE][i % 3], 2.24, 1.9 - i * 0.2, 0.9 + 0.05 * Math.sin(i * 2), { seg: 7, rings: 5 });
}

// ---- boats --------------------------------------------------------------------------------------------------
/** An open hull of length L and beam W with `free` metres of freeboard: fine at the bow, square at the stern. */
function hull(b: B, L: number, W: number, free: number, color: number, stripe: number, deckColor = PALE) {
  const n = 12, half = (t: number) => W / 2 * (t < 0.5 ? 0.8 + 0.2 * Math.sin(t * Math.PI) : Math.pow(Math.max(0, 1 - ((t - 0.5) / 0.5) ** 2.3), 0.8)), sheer = (t: number) => free * (1 + 0.45 * t * t + 0.08 * (1 - t) ** 2);
  const rows: [number, number][][] = []; for (let i = 0; i <= n; i++) { const t = i / n, w = half(t), h = sheer(t); rows.push([[0, -0.45 * free - 0.2 + 0.3 * t ** 6], [w * 0.62, -0.28 * free], [w * 0.9, 0.12 * free], [w, h * 0.74], [w * 1.01, h]]); }
  const strip = (a: number, c: number, color: number) => {
    const pos: number[] = [], idx: number[] = [], m = c - a + 1;
    for (const s of [-1, 1]) for (let i = 0; i <= n; i++) for (let k = a; k <= c; k++) pos.push(s * rows[i][k][0], rows[i][k][1], (i / n - 0.5) * L);
    for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) for (let k = 0; k < m - 1; k++) { const o = s * (n + 1) * m + i * m + k, p = o + m; if (s) idx.push(o, o + 1, p, o + 1, p + 1, p); else idx.push(o, p, o + 1, o + 1, p, p + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); b.custom(g, color, 0, 0, 0);
  };
  strip(0, 2, shade(stripe, -0.1)); strip(2, 3, color); strip(3, 4, stripe);
  // The deck, and the transom behind.
  const pos: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const [w, y] = rows[i][4]; pos.push(-w * 0.98, y - 0.05, (i / n - 0.5) * L, w * 0.98, y - 0.05, (i / n - 0.5) * L); if (i) { const o = i * 2; idx.push(o - 2, o, o - 1, o - 1, o, o + 1); } }
  const deck = new THREE.BufferGeometry(); deck.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); deck.setIndex(idx); deck.computeVertexNormals(); b.custom(deck, deckColor, 0, 0, 0);
  const w = rows[0][4][0], y = rows[0][4][1]; b.fin([[-w * 0.62, -0.28 * free], [w * 0.62, -0.28 * free], [w, y], [-w, y]], 0.07, color, 0, 0, -L / 2);
  return { half, top: sheer };
}
const PAINT = [[0xf3ead6, 0x4c6687], [0x4f7f86, 0xf3ead6], [0xf3ead6, 0xb24d3e], [0x8a4b3e, 0xe9d2a0]];
/** A small yacht with its sail furled and a boom tent, or under full sail. */
export function yacht(b: B, look: number, sailing = false) {
  const [c, s] = PAINT[look % 4], L = 6.4, h = hull(b, L, 2.1, 0.66, c, s, 0xc29a6a); void h;
  b.box(1.16, 0.4, 2.0, 0xf7f0e0, 0, 0.7, 0.45, { r: 0.12 }); for (const q of [-1, 1]) for (const z of [-0.1, 0.5, 1.0]) b.box(0.03, 0.16, 0.36, 0x3f5358, q * 0.585, 0.86, z); b.box(1.0, 0.09, 1.3, 0x8a6546, 0, 0.58, -1.6); for (const q of [-1, 1]) b.box(0.3, 0.2, 1.4, 0xd9bd8c, q * 0.62, 0.62, -1.6);
  b.cyl(0.045, 0.06, 7.2, 0xe9dcc0, 0, 0.75, 1.0, { seg: 7 }); b.box(1.5, 0.035, 0.045, 0xe9dcc0, 0, 5.3, 1.0); b.cyl(0.035, 0.035, 2.9, 0xe9dcc0, 0, 0.17, -0.5, { rx: -Math.PI / 2, seg: 6 });
  if (sailing) {
    const sail = (pts: [number, number, number][], color: number) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...pts, ...pts.slice().reverse()].flat(), 3)); g.computeVertexNormals(); b.custom(g, color, 0, 0, 0); };
    for (const [y0, y1, k] of [[1.75, 3.6, 0], [3.6, 5.5, 1], [5.5, 7.7, 0]] as const) { const at = (y: number) => 1.0 - 2.85 * (1 - (y - 1.75) / 6.0); const c1 = k ? shade(s, 0.1) : 0xf7f0e0; sail([[0.02, y0, 0.95], [0.26 * (1 - (y0 - 1.75) / 6), y0, at(y0)], [0.02, y1, 0.95]], c1); sail([[0.26 * (1 - (y0 - 1.75) / 6), y0, at(y0)], [0.26 * (1 - (y1 - 1.75) / 6), y1, at(y1)], [0.02, y1, 0.95]], c1); }
    sail([[0, 0.95, 3.1], [0.3, 1.3, 1.25], [0, 6.6, 1.05]], 0xf0e2c4);
  } else {
    b.cyl(0.13, 0.1, 2.7, s === 0xf3ead6 ? TEAL : s, 0, 0.33, -0.47, { rx: -Math.PI / 2, seg: 8 }); b.cyl(0.05, 0.05, 5.7, 0xf0e2c4, 0, 0.82, 2.05, { rx: -0.36, seg: 6 });
  }
  for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { b.box(0.025, 0.5, 0.025, 0xd9d4c4, q * (0.98 - (i === 3 ? 0.32 : 0)), 0.68, -2.6 + i * 1.65); if (i < 3) b.box(0.018, 0.018, 1.7, 0xd9d4c4, q * (0.98 - (i === 2 ? 0.16 : 0)), 1.16, -1.78 + i * 1.65, { ry: i === 2 ? -q * 0.19 : 0 }); }
  for (const q of [-1, 1]) for (const z of [-1.2, 0.6]) b.sphere(0.13, 0xf3ead6, q * 1.12, 0.3, z, { seg: 7, rings: 5, sy: 1.7 });
}
export function cruiser(b: B, look: number) {
  const [c, s] = PAINT[(look + 1) % 4]; hull(b, 6.8, 2.4, 0.8, c, s, 0xb98f62);
  b.box(1.75, 1.0, 2.3, 0xf7f0e0, 0, 0.82, 0.25, { r: 0.1 }); b.box(1.9, 0.1, 3.0, 0xf7f0e0, 0, 1.86, 0.0, { r: 0.04 }); b.box(1.5, 0.5, 0.05, 0x4c6468, 0, 1.24, 1.42, { rx: -0.18 }); for (const q of [-1, 1]) { for (const z of [-0.45, 0.25, 0.9]) b.box(0.03, 0.44, 0.52, 0x4c6468, q * 0.88, 1.26, z); b.box(0.05, 1.1, 0.05, 0xd9d4c4, q * 0.85, 0.8, -1.4); b.box(0.02, 0.02, 2.0, 0xd9d4c4, q * 0.72, 1.36, 2.2, { ry: -q * 0.3 }); }
  b.box(1.7, 0.36, 0.5, s, 0, 0.8, -2.7, { r: 0.05 }); b.cyl(0.03, 0.03, 1.1, 0xd9d4c4, 0, 1.96, 0.3, { seg: 6 }); b.fin([[0, 0], [0.42, 0.1], [0, 0.26]], 0.015, GOLD, 0.02, 2.74, 0.3); b.torus(0.22, 0.06, RED, 0.6, 1.55, -1.18, { seg: 12, rings: 6 });
}
/** A little fishing boat, as happy on the sand as on the water. */
export function skiff(b: B, look: number) {
  const [c, s] = PAINT[(look + 3) % 4]; hull(b, 4.2, 1.7, 0.6, c, s, 0x7d5c42); b.box(1.3, 0.07, 0.3, PALE, 0, 0.62, -0.9); b.box(1.36, 0.07, 0.3, PALE, 0, 0.62, 0.3);
  b.box(0.75, 0.75, 0.62, 0xf3ead6, 0, 0.62, 1.05, { r: 0.05 }); b.box(0.86, 0.06, 0.8, s, 0, 1.38, 1.02); b.box(0.5, 0.28, 0.02, 0x4c6468, 0, 1.0, 1.37); b.box(0.3, 0.55, 0.28, IRON, 0, 0.35, -2.2, { r: 0.05 }); for (let i = 0; i < 3; i++) b.sphere(0.12, [0xe0a848, 0xc9604c, WHITE][i], -0.35 + i * 0.32, 0.74, -0.3, { seg: 7, rings: 5 });
}
export function buoy(b: B) { b.sphere(0.27, 0xe8b23c, 0, 0.06, 0, { seg: 9, rings: 7 }); b.torus(0.26, 0.04, 0xf3e8cf, 0, 0.06, 0, { rx: Math.PI / 2, seg: 10, rings: 4 }); b.cyl(0.02, 0.02, 0.2, IRON, 0, 0.3, 0, { seg: 5 }); }
export function channelMark(b: B, lit: B, green: boolean) { const c = green ? 0x5f8f5c : 0xb8463a; b.cyl(0.62, 0.7, 0.5, c, 0, -0.18, 0, { seg: 10 }); for (let i = 0; i < 4; i++) b.box(0.07, 1.9, 0.07, c, Math.sin(i * TAU / 4) * 0.32, 0.3, Math.cos(i * TAU / 4) * 0.32, { rx: -Math.cos(i * TAU / 4) * 0.12, rz: Math.sin(i * TAU / 4) * 0.12 }); if (green) b.cone(0.3, 0.45, c, 0, 2.2, 0, { seg: 8 }); else b.cyl(0.26, 0.26, 0.4, c, 0, 2.2, 0, { seg: 9 }); lit.sphere(0.13, green ? 0xa8ffb0 : 0xffa090, 0, 2.05, 0, { seg: 7, rings: 5 }); }

/** The lighthouse. The lamp's own light is at y = 11.4; the turning beam is drawn elsewhere. */
export function lighthouse(b: B, lit: B) {
  b.cyl(2.5, 2.7, 0.5, STONE, 0, 0, 0, { seg: 18 }); const R = (y: number) => 1.9 - 0.075 * (y - 0.5);
  for (let i = 0; i < 6; i++) { const y = 0.5 + i * 1.55; b.cyl(R(y + 1.55), R(y), 1.55, i % 2 ? 0xc25745 : 0xf3e8d0, 0, y, 0, { seg: 18 }); }
  b.cyl(1.95, 1.35, 0.4, 0xf3e8d0, 0, 9.8, 0, { seg: 18 }); b.cyl(1.95, 1.95, 0.12, IRON, 0, 10.2, 0, { seg: 18 }); for (let i = 0; i < 14; i++) b.box(0.05, 0.8, 0.05, IRON, Math.sin(i * TAU / 14) * 1.85, 10.32, Math.cos(i * TAU / 14) * 1.85); b.torus(1.85, 0.04, IRON, 0, 11.12, 0, { rx: Math.PI / 2, seg: 24, rings: 4 }); b.torus(1.85, 0.03, IRON, 0, 10.75, 0, { rx: Math.PI / 2, seg: 24, rings: 4 });
  b.cyl(0.98, 1.0, 0.45, 0xc25745, 0, 10.32, 0, { seg: 10 }); for (let i = 0; i < 10; i++) b.box(0.06, 1.3, 0.06, IRON, Math.sin(i * TAU / 10) * 0.93, 10.75, Math.cos(i * TAU / 10) * 0.93); b.cyl(0.42, 0.42, 1.3, 0xf0d79c, 0, 10.75, 0, { seg: 9 }); lit.cyl(0.5, 0.5, 1.0, 0xffe0a0, 0, 10.85, 0, { seg: 9 });
  b.cyl(1.25, 1.2, 0.05, 0x8f3d32, 0, 12.02, 0, { seg: 14 }); b.lathe([[1.25, 0], [1.0, 0.36], [0.45, 0.85], [0.14, 1.05], [0.06, 1.6]], 0xa8473a, 0, 12.05, 0, { seg: 14 }); b.sphere(0.16, GOLD, 0, 13.6, 0, { seg: 8, rings: 5 });
  // The door, with a little hood and two steps, and windows that climb the tower.
  b.box(1.0, 1.9, 0.3, 0xf3e8d0, 0, 0.5, 1.78, { r: 0.04 }); b.box(0.76, 1.62, 0.08, TEAL, 0, 0.5, 1.93, { r: 0.03 }); b.box(1.3, 0.12, 0.6, 0xa8473a, 0, 2.4, 1.98, { rx: 0.18 }); b.box(1.5, 0.28, 0.7, STONE, 0, 0.0, 2.75); b.sphere(0.045, GOLD, 0.26, 1.3, 1.99, { seg: 6, rings: 4 });
  for (const [a, y] of [[0.9, 3.2], [2.6, 4.9], [4.4, 6.5], [0.2, 8.1], [0, 4.4]]) { const r = R(y) + 0.02; b.box(0.5, 0.86, 0.12, 0x8a6546, Math.sin(a) * r, y - 0.03, Math.cos(a) * r, { ry: a }); b.box(0.36, 0.7, 0.05, 0x4e5f5c, Math.sin(a) * (r + 0.06), y + 0.05, Math.cos(a) * (r + 0.06), { ry: a }); lit.box(0.34, 0.68, 0.02, 0xffd08a, Math.sin(a) * (r + 0.095), y + 0.06, Math.cos(a) * (r + 0.095), { ry: a }); }
}

// ---- living things ---------------------------------------------------------------------------------------------
export function gull(b: B) { b.sphere(0.1, 0xf5f0e4, 0, 0.18, 0, { seg: 7, rings: 5, sz: 1.9 }); b.sphere(0.075, 0xf5f0e4, 0, 0.29, 0.18, { seg: 6, rings: 5 }); b.cone(0.022, 0.1, 0xe8a83c, 0, 0.28, 0.24, { rx: Math.PI / 2, seg: 5 }); for (const s of [-1, 1]) { b.sphere(0.085, 0x9aa3a6, s * 0.075, 0.2, -0.05, { seg: 6, rings: 4, sz: 2.2, sx: 0.4 }); b.box(0.015, 0.12, 0.015, 0xe8a83c, s * 0.04, 0, 0.01); } b.box(0.07, 0.02, 0.12, 0x3a3f42, 0, 0.18, -0.24); }
/** A gull on the wing. The wings are spread along x; scaling x makes them beat. */
export function gullFlying(b: B) { b.sphere(0.09, 0xf5f0e4, 0, 0, 0, { seg: 7, rings: 5, sz: 2.4 }); b.cone(0.022, 0.1, 0xe8a83c, 0, 0, 0.2, { rx: Math.PI / 2, seg: 5 }); b.fin([[0, 0.12], [0.5, 0.2], [0.78, 0.02], [0.45, 0], [0, -0.1]], 0.02, 0xb9c0c0, 0, 0.03, 0, { rx: -Math.PI / 2 }); b.fin([[0, 0.12], [0, -0.1], [-0.45, 0], [-0.78, 0.02], [-0.5, 0.2]], 0.02, 0xb9c0c0, 0, 0.03, 0, { rx: -Math.PI / 2 }); for (const s of [-1, 1]) b.box(0.16, 0.025, 0.1, 0x3a3f42, s * 0.7, 0.028, -0.06); }
export function crab(b: B) { b.sphere(0.09, 0xd9654a, 0, 0.07, 0, { seg: 8, rings: 5, sx: 1.35, sy: 0.6 }); for (const s of [-1, 1]) { b.sphere(0.045, 0xc25745, s * 0.13, 0.07, 0.11, { seg: 6, rings: 4 }); b.sphere(0.014, 0x2b2d30, s * 0.035, 0.135, 0.06, { seg: 5, rings: 3 }); for (let i = 0; i < 3; i++) b.box(0.1, 0.015, 0.015, 0xc25745, s * 0.13, 0.025, -0.05 + i * 0.045, { rz: s * -0.4 }); } }
export function ball(b: B) { for (let i = 0; i < 6; i++) b.custom(new THREE.SphereGeometry(0.15, 3, 8, i * TAU / 6, TAU / 6), [0xc9604c, 0xf3e8cf, 0x4f8791, 0xf3e8cf, 0xe0a848, 0xf3e8cf][i], 0, 0, 0); }
