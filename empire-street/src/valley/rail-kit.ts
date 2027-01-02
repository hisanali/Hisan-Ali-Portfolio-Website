// The little railway, made by hand: the green tank engine and its two coaches, track, tunnel mouths, and the
// two stations. Every piece is drawn in its own metres; the train runs along its own z, engine first.

import type { Builder } from '../gfx/builder';
import { shade } from '../gfx/builder';
import { railY, type RailPlan } from './plan';

type B = Builder;
const GREEN = 0x3f6b4c, CREAM = 0xf0e4c6, BRASS = 0xd9ad58, IRON = 0x34393c, RED = 0xb8463a, WOOD = 0x9b6a43, DARK = 0x5d4030, STONE = 0xa79a86, BRICK = 0xa85f45, TEAL = 0x2f6f6c, SLAB = 0xc9bda3;
const GAUGE = 0.6, TAU = Math.PI * 2;
/** Top of the rails above the trackbed, the coach floor above the rails, and the platform above the trackbed. */
export const RAIL_TOP = 0.27, FLOOR = 0.5, PLATFORM = 0.7;
/** Where each vehicle's middle lies along the train, and the train's two ends. */
export const ENGINE = 7.6, SALOON = 0, OPEN = -7.7, NOSE = 11.2, TAIL = -11.6;
/** Benches in the open coach, across it: how far along, and which way they face. */
export const BENCHES: [number, 1 | -1][] = [[-2.75, 1], [-1.35, -1], [1.35, 1], [2.75, -1]];
/** Radius of the engine's driving wheels, and where its axles are. */
export const WHEEL = 0.44, AXLES = [-1.25, 0, 1.25];

/** A round bar centred at x, y, z lying along z, and one lying along x. */
const along = (b: B, r: number, l: number, c: number, x: number, y: number, z: number, seg = 12, r2 = r) => b.cyl(r2, r, l, c, x, y - l / 2, z, { rx: Math.PI / 2, seg });
const across = (b: B, r: number, l: number, c: number, x: number, y: number, z: number, seg = 12) => b.cyl(r, r, l, c, x, y - l / 2, z, { rz: Math.PI / 2, seg });

/** One axle of the engine, about its own centre so that it can turn. */
export function axle(b: B) {
  for (const s of [-1, 1]) {
    const x = s * (GAUGE + 0.03);
    b.torus(WHEEL - 0.04, 0.045, IRON, x, 0, 0, { ry: Math.PI / 2, seg: 20, rings: 5 }); across(b, 0.1, 0.12, RED, x, 0, 0, 10);
    for (let i = 0; i < 4; i++) b.box(0.05, 0.76, 0.055, RED, x, -0.38, 0, { rx: i * Math.PI / 4 });
  }
  across(b, 0.05, 1.2, IRON, 0, 0, 0, 8);
}
/** The rods that couple the wheels. They go round with them without turning. */
export function rods(b: B) { for (const s of [-1, 1]) { b.box(0.05, 0.09, 2.7, 0xcfc9b8, s * 0.74, -0.045, 0, { r: 0.02 }); for (const z of AXLES) across(b, 0.085, 0.07, BRASS, s * 0.745, 0, z, 10); } }

const buffers = (b: B, ends: number[]) => {
  for (const z of ends) {
    const s = Math.sign(z); b.box(2.3, 0.34, 0.14, RED, 0, 0.34, z - s * 0.4, { r: 0.03 });
    for (const x of [-0.72, 0.72]) { along(b, 0.08, 0.28, IRON, x, 0.52, z - s * 0.2, 8); along(b, 0.2, 0.06, IRON, x, 0.52, z - s * 0.04, 14); }
    along(b, 0.05, 0.36, BRASS, 0, 0.5, z - s * 0.16, 6);
  }
};

export function engine(b: B, lit: B) {
  b.box(0.98, 0.36, 5.9, IRON, 0, 0.36, 0); b.box(2.26, 0.1, 6.2, shade(GREEN, -0.28), 0, 0.74, 0, { r: 0.02 }); buffers(b, [3.55, -3.55]);
  for (const s of [-1, 1]) b.box(0.03, 0.05, 6.1, CREAM, s * 1.135, 0.765, 0);
  // The boiler with its brass bands, the smokebox and the round door on the front.
  const y = 1.52;
  along(b, 0.6, 3.5, GREEN, 0, y, 0.95, 22); for (const z of [-0.2, 0.75, 1.7]) along(b, 0.615, 0.07, BRASS, 0, y, z, 22);
  along(b, 0.65, 0.78, IRON, 0, y, 2.6, 22); b.box(1.0, 0.7, 0.72, IRON, 0, 0.84, 2.6, { r: 0.05 });
  along(b, 0.55, 0.1, shade(IRON, 0.14), 0, y, 3.02, 20); b.torus(0.55, 0.035, BRASS, 0, y, 3.05, { seg: 22, rings: 5 }); b.box(0.72, 0.06, 0.05, BRASS, 0, y - 0.03, 3.09, { rz: 0.35 }); b.sphere(0.075, BRASS, 0, y, 3.1, { seg: 8, rings: 6 });
  // Chimney, steam dome, whistle and lamp.
  b.lathe([[0.27, 0], [0.19, 0.12], [0.17, 0.6], [0.2, 0.68], [0.29, 0.72], [0.28, 0.82], [0.2, 0.84], [0.17, 0.7]], IRON, 0, y + 0.58, 2.6, { seg: 16 }); b.torus(0.285, 0.03, BRASS, 0, y + 1.34, 2.6, { rx: Math.PI / 2, seg: 16, rings: 5 });
  b.lathe([[0.32, 0], [0.26, 0.12], [0.25, 0.34], [0.2, 0.48], [0.1, 0.55], [0.01, 0.57]], BRASS, 0, y + 0.55, 0.75, { seg: 16 });
  b.cyl(0.035, 0.035, 0.3, BRASS, 0.3, y + 0.52, -0.45, { seg: 7 }); b.sphere(0.06, BRASS, 0.3, y + 0.85, -0.45, { seg: 7, rings: 5 });
  b.box(0.3, 0.34, 0.24, IRON, 0, 0.8, 3.12, { r: 0.03 }); along(b, 0.12, 0.06, CREAM, 0, 0.97, 3.25, 14); lit.sphere(0.1, 0xffe2a0, 0, 0.97, 3.27, { seg: 10, rings: 6, sz: 0.4 });
  // Side tanks, lined out in cream.
  for (const s of [-1, 1]) {
    b.box(0.48, 0.92, 2.7, GREEN, s * 0.86, 0.84, 0.45, { r: 0.07 });
    for (const [w, h, u, v] of [[2.3, 0.03, 0, 0.17], [2.3, 0.03, 0, 0.72], [0.03, 0.55, -1.15, 0.17], [0.03, 0.58, 1.15, 0.17]]) b.box(0.012, h, w, CREAM, s * 1.105, 0.84 + v, 0.45 + u);
    b.box(0.012, 0.2, 0.86, BRASS, s * 1.108, 1.2, 0.45, { r: 0.004 }); across(b, 0.09, 0.05, BRASS, s * 0.86, 1.74, 1.3, 10);
    for (const z of [-3, 3]) b.box(0.3, 0.05, 0.36, IRON, s * 0.98, 0.42, z, { r: 0.01 });
  }
  // The cab: open sides, arched front windows, a curved roof, coal behind.
  b.box(2.24, 0.06, 1.8, DARK, 0, 0.83, -1.9); b.box(2.24, 1.0, 0.1, GREEN, 0, 0.84, -1.0); b.box(2.24, 1.06, 0.1, GREEN, 0, 0.84, -2.78);
  for (const s of [-1, 1]) {
    b.box(0.09, 0.86, 1.8, GREEN, s * 1.08, 0.84, -1.89); b.box(0.13, 0.06, 1.86, WOOD, s * 1.08, 1.7, -1.89, { r: 0.02 }); b.box(0.012, 0.03, 1.5, CREAM, s * 1.132, 1.52, -1.89); b.box(0.012, 0.03, 1.5, CREAM, s * 1.132, 0.98, -1.89);
    for (const z of [-1.0, -2.78]) b.box(0.1, 1.0, 0.1, GREEN, s * 1.07, 1.7, z);
    b.box(0.62, 0.9, 0.04, 0x9fbfc0, s * 0.62, 1.85, -1.0); b.cyl(0.02, 0.02, 1.0, BRASS, s * 1.17, 1.0, -2.68, { seg: 6 });
  }
  b.box(0.5, 0.95, 0.36, IRON, 0, 0.86, -1.24, { r: 0.05 }); along(b, 0.12, 0.05, BRASS, 0, 1.6, -1.44, 10); lit.box(0.26, 0.2, 0.02, 0xff9a4a, 0, 1.08, -1.43);
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.3; b.box(0.62, 0.07, 2.3, i % 2 ? shade(IRON, 0.05) : IRON, Math.sin(a) * 1.75, 0.94 + Math.cos(a) * 1.75, -1.86, { rz: -a }); }
  b.box(2.0, 0.6, 0.62, GREEN, 0, 0.84, -3.08, { r: 0.05 }); for (let i = 0; i < 9; i++) b.sphere(0.17, [0x2c2d30, 0x3a3b3e][i % 2], -0.8 + (i % 5) * 0.4, 1.46 + 0.05 * (i % 3), -3.2 + (i > 4 ? 0.28 : 0), { seg: 6, rings: 4 });
}

/** What both coaches run on. */
function underframe(b: B) {
  b.box(2.1, 0.16, 7.1, IRON, 0, FLOOR - 0.2, 0); b.box(2.3, 0.05, 7.2, WOOD, 0, FLOOR - 0.05, 0); buffers(b, [3.8, -3.8]);
  for (const z of [-2.3, 2.3]) {
    b.box(1.5, 0.12, 1.7, IRON, 0, 0.26, z, { r: 0.03 });
    for (const q of [-0.55, 0.55]) for (const s of [-1, 1]) { across(b, 0.3, 0.09, IRON, s * (GAUGE + 0.02), 0.3, z + q, 14); across(b, 0.21, 0.11, shade(WOOD, 0.1), s * (GAUGE + 0.02), 0.3, z + q, 12); }
  }
}
const curvedRoof = (b: B, l: number, top: number, wide: number, c: number) => { for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.27; b.box(wide, 0.07, l, i % 2 ? shade(c, 0.05) : c, Math.sin(a) * 2.1, top - 2.1 + Math.cos(a) * 2.1, 0, { rz: -a }); } };

/** The closed coach. The doors are separate, so that they can open. */
export function saloon(b: B, lit: B) {
  underframe(b); const low = FLOOR, sill = 1.32, head = 2.2;
  for (const s of [-1, 1]) {
    // Panels between the two doorways at z ±2.3, each 1 m wide.
    for (const [z, w] of [[-3.17, 0.74], [0, 3.6], [3.17, 0.74]]) {
      b.box(0.09, sill - low, w, GREEN, s * 1.1, low, z); b.box(0.05, 0.05, w - 0.14, CREAM, s * 1.13, sill - 0.12, z); b.box(0.05, 0.05, w - 0.14, CREAM, s * 1.13, low + 0.12, z);
      b.box(0.13, 0.06, w, WOOD, s * 1.1, sill, z); b.box(0.09, 0.22, w, CREAM, s * 1.1, head, z);
      const n = w > 1 ? 4 : 1; for (let i = 0; i <= n; i++) b.box(0.1, head - sill, 0.09, CREAM, s * 1.1, sill, z - w / 2 + 0.045 + i * (w - 0.09) / n);
      for (let i = 0; i < n; i++) { const u = z - w / 2 + (i + 0.5) * w / n; b.box(0.02, 0.62, w / n - 0.14, 0xa9c6c4, s * 1.085, sill + 0.18, u); lit.box(0.02, 0.6, w / n - 0.16, 0xffd38c, s * 1.099, sill + 0.19, u); if (w > 1) b.box(0.06, 0.16, w / n - 0.12, i % 2 ? RED : shade(RED, -0.1), s * 1.0, head - 0.2, u); }
    }
    for (const z of [-2.3, 2.3]) b.box(0.09, 0.2, 1.0, CREAM, s * 1.1, 2.22, z);
    b.box(0.014, 0.26, 1.9, CREAM, s * 1.152, 0.82, 0); b.box(0.014, 0.18, 1.8, GREEN, s * 1.16, 0.86, 0);
    b.box(0.35, 0.05, 1.1, DARK, s * 1.1, 0.24, -2.3, { r: 0.02 }); b.box(0.35, 0.05, 1.1, DARK, s * 1.1, 0.24, 2.3, { r: 0.02 });
  }
  for (const z of [-3.55, 3.55]) { b.box(2.2, 1.92, 0.09, GREEN, 0, low, z); b.box(1.5, 0.7, 0.11, 0x9fbab8, 0, 1.45, z); b.box(2.2, 0.06, 0.12, CREAM, 0, sill, z); }
  b.box(2.28, 0.08, 7.2, CREAM, 0, 2.4, 0); curvedRoof(b, 7.4, 2.84, 0.62, 0x596061); for (const z of [-2.2, 0, 2.2]) b.cyl(0.11, 0.14, 0.18, IRON, 0, 2.86, z, { seg: 8 });
}
/** One sliding door. It is hung at the middle of a doorway. */
export function door(b: B, lit: B) { b.box(0.06, 1.72, 0.98, shade(GREEN, 0.08), 0, FLOOR, 0); b.box(0.075, 0.72, 0.66, 0xa9c6c4, 0, 1.36, 0); lit.box(0.085, 0.66, 0.6, 0xffd38c, 0, 1.39, 0); b.box(0.1, 0.2, 0.04, BRASS, 0, 1.1, 0.4); }

/** The summer coach: a roof on posts, half-height sides and benches, and nothing in the way of the view. */
export function openCoach(b: B) {
  underframe(b);
  for (const s of [-1, 1]) {
    // A gap in the middle of each side is the way on.
    for (const z of [-2.05, 2.05]) { b.box(0.08, 0.62, 2.9, GREEN, s * 1.1, FLOOR, z); b.box(0.15, 0.06, 2.96, WOOD, s * 1.1, FLOOR + 0.62, z, { r: 0.02 }); b.box(0.02, 0.05, 2.6, CREAM, s * 1.145, FLOOR + 0.46, z); b.box(0.02, 0.05, 2.6, CREAM, s * 1.145, FLOOR + 0.12, z); }
    for (const z of [-3.46, -0.62, 0.62, 3.46]) b.box(0.09, 1.86, 0.09, CREAM, s * 1.09, FLOOR, z);
    for (const z of [-3.2, -0.88, 0.88, 3.2]) b.box(0.05, 0.05, 0.6, CREAM, s * 1.09, 2.13, z, { rx: (Math.abs(z) > 2 ? Math.sign(z) : -Math.sign(z)) * -0.72 });
    b.box(0.09, 0.14, 7.1, GREEN, s * 1.09, 2.3, 0); b.box(0.35, 0.05, 1.1, DARK, s * 1.1, 0.24, 0, { r: 0.02 });
    for (let i = 0; i < 12; i++) b.fin([[-0.29, 0], [0.29, 0], [0, -0.2]], 0.02, i % 2 ? CREAM : RED, s * 1.15, 2.31, -3.2 + i * 0.582, { ry: Math.PI / 2 });
  }
  for (const z of [-3.55, 3.55]) { b.box(2.2, 0.62, 0.08, GREEN, 0, FLOOR, z); b.box(2.26, 0.06, 0.15, WOOD, 0, FLOOR + 0.62, z, { r: 0.02 }); }
  for (const [z, f] of BENCHES) { b.box(1.96, 0.07, 0.46, WOOD, 0, FLOOR + 0.37, z, { r: 0.02 }); b.box(1.96, 0.34, 0.06, WOOD, 0, FLOOR + 0.5, z - f * 0.26, { rx: -f * 0.12, r: 0.02 }); for (const x of [-0.85, 0.85]) b.box(0.06, 0.37, 0.4, IRON, x, FLOOR, z); }
}
/** Its roof, which is taken off for a player who looks down from above. */
export function openRoof(b: B, lit: B) {
  curvedRoof(b, 7.5, 2.84, 0.62, 0xe6d8b6); for (const z of [-1.9, 1.9]) { b.cyl(0.012, 0.012, 0.34, IRON, 0, 2.52, z, { seg: 4 }); b.cone(0.13, 0.12, RED, 0, 2.42, z, { seg: 10 }); lit.sphere(0.07, 0xffdf9c, 0, 2.4, z, { seg: 8, rings: 6 }); }
}

/** The track, in world coordinates: stones, sleepers and two rails that follow the height of the bed. */
export function track(b: B, r: RailPlan, from = r.portal - 5, to = r.buffers + 1) {
  const x = r.x, step = 3, tilt = (z0: number, z1: number) => -Math.atan2(railY(r, z1) - railY(r, z0), z1 - z0);
  for (let z = from; z < to; z += step) {
    const e = Math.min(z + step, to), m = (z + e) / 2, y = railY(r, m), rx = tilt(z, e), l = e - z + 0.03;
    b.box(2.9, 0.4, l, 0x9a9184, x, y - 0.3, m, { rx }); b.box(3.5, 0.3, l, 0x8d8577, x, y - 0.28, m, { rx });
    for (const s of [-1, 1]) b.box(0.075, 0.12, l, 0x8c8f8f, x + s * GAUGE, y + RAIL_TOP - 0.12, m, { rx });
  }
  for (let z = from + 0.4, i = 0; z < to - 0.4; z += 0.72, i++) b.box(1.86 + 0.06 * (i % 3), 0.1, 0.25, shade(0x6f5645, 0.08 * Math.sin(i * 2.4)), x + 0.03 * Math.sin(i * 1.7), railY(r, z) + 0.07, z, { ry: 0.03 * Math.sin(i * 2.1), rx: tilt(z, z + 0.5) });
}
/** The end of the line. It stops a train that comes from local -z. */
export function stops(b: B) { for (const s of [-1, 1]) { b.box(0.14, 1.0, 0.14, IRON, s * GAUGE, 0, 0); b.box(0.1, 1.25, 0.1, IRON, s * GAUGE, -0.05, 0.42, { rx: -0.7 }); } b.box(1.9, 0.3, 0.2, RED, 0, 0.66, -0.12, { r: 0.03 }); for (const s of [-1, 1]) { b.box(0.2, 0.302, 0.21, CREAM, s * 0.42, 0.66, -0.122); along(b, 0.18, 0.12, IRON, s * 0.72, 0.81, -0.28, 12); } }

/** A tunnel mouth facing local +z: coursed stone, a ring of long stones round the arch, and ivy. */
export function portal(b: B, seed: number) {
  const W = 5.2, H = 5.1, R = 1.95, spring = 2.35, deep = 4.4;
  const tone = (i: number) => shade(STONE, 0.09 * Math.sin(i * 2.3 + seed));
  for (const s of [-1, 1]) {
    // The wall beside the opening, in courses.
    for (let k = 0; k < 9; k++) { const y = -0.4 + k * 0.62, over = Math.max(0, y + 0.31 - spring), edge = over < R ? Math.sqrt(R * R - over * over) : 0, w = W - edge; for (let j = 0; j < 3; j++) { const u = edge + (j + 0.5) * w / 3 + (k % 2 && j ? 0.22 : 0) * (j === 2 ? 0 : 1); b.box(w / 3 - 0.03, 0.6, 0.5 + 0.05 * ((k + j) % 3), tone(k * 3 + j + (s > 0 ? 5 : 0)), s * u, y, -0.25, { r: 0.05 }); } }
    // Wing walls that hold back the hill on both sides, stepping down.
    for (let k = 0; k < 4; k++) { const h = 4.3 - k * 1.05; b.box(0.7, h + 3, 1.7, tone(k + 40), s * (W + 0.1 + k * 0.16), -3, 0.75 + k * 1.66, { r: 0.06 }); b.box(0.9, 0.2, 1.74, shade(STONE, 0.14), s * (W + 0.1 + k * 0.16), h, 0.75 + k * 1.66, { r: 0.04 }); }
    b.box(1.1, H + 0.7, 0.9, tone(3), s * (W - 0.35), -0.4, -0.1, { r: 0.08 }); b.box(1.35, 0.3, 1.15, shade(STONE, 0.16), s * (W - 0.35), H + 0.3, -0.1, { r: 0.05 }); b.sphere(0.34, shade(STONE, 0.1), s * (W - 0.35), H + 0.86, -0.1, { seg: 9, rings: 7 });
  }
  for (let i = 0; i <= 10; i++) { const a = (i / 10 - 0.5) * Math.PI; b.box(0.62, 0.62, 0.72, i === 5 ? shade(STONE, 0.24) : tone(i * 5), Math.sin(a) * (R + 0.26), spring + Math.cos(a) * (R + 0.26) - 0.31, -0.18, { rz: -a, r: 0.05 }); }
  b.box(2 * W, 0.34, 0.8, shade(STONE, 0.13), 0, H - 0.02, -0.2, { r: 0.05 }); b.box(2 * W, 0.5, deep, shade(STONE, -0.16), 0, H - 0.4, -deep / 2 - 0.4);
  for (let i = 0; i < 16; i++) { const u = -4.4 + ((i * 7) % 16) * 0.24 + (i % 3) * 0.1; b.sphere(0.2 + 0.05 * (i % 3), [0x5f7f4c, 0x6d9152, 0x4f6f45][i % 3], seed % 2 ? -u : u, H + 0.1 - (i % 6) * 0.42 - 0.3 * Math.max(0, -u - 3), 0.14, { seg: 6, rings: 4, sz: 0.5 }); }
}

/** What closes the mouth to everybody who is not on the train: a dark throat, and nothing to be seen further in. */
export function gloom(b: B) {
  const R = 1.95, spring = 2.35, deep = 4.4, dark = 0x17191a;
  for (const s of [-1, 1]) b.box(0.3, spring + 0.6, deep, dark, s * (R + 0.15), -0.4, -deep / 2 - 0.1);
  for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * Math.PI; b.box(0.86, 0.3, deep, dark, Math.sin(a) * (R + 0.1), spring + Math.cos(a) * (R + 0.1) - 0.15, -deep / 2 - 0.1, { rz: -a }); }
  b.box(2 * R, spring + R, 0.1, 0x0d0f10, 0, -0.3, -1.1);
}

/** A platform: edging with a white line along local -x (or +x), a paved or planked top. */
export function platform(b: B, hw: number, hd: number, edge: 1 | -1, planks: boolean, deep: number) {
  const top = planks ? 0xb08a5e : SLAB;
  b.box(2 * hw - 0.1, deep, 2 * hd - 0.1, planks ? DARK : BRICK, 0, -deep - 0.1, 0);
  if (planks) for (let i = 0, n = Math.round(2 * hd / 0.32); i < n; i++) b.box(2 * hw, 0.1, 0.29, shade(top, 0.1 * Math.sin(i * 2.7)), 0, -0.1, -hd + (i + 0.5) * 2 * hd / n);
  else for (let i = 0, n = Math.round(2 * hd / 1.12); i < n; i++) for (let j = 0; j < 3; j++) b.box(2 * hw / 3 - 0.025, 0.1, 2 * hd / n - 0.025, shade(top, 0.06 * Math.sin(i * 2.7 + j * 1.9)), (j - 1) * 2 * hw / 3, -0.1, -hd + (i + 0.5) * 2 * hd / n);
  b.box(0.13, 0.02, 2 * hd - 0.2, 0xfaf3df, edge * (hw - 0.42), 0, 0);
}
/** Name board on two posts, read from both sides. */
export function nameBoard(b: B, c: number) { for (const s of [-1, 1]) { b.box(0.1, 2.0, 0.1, CREAM, s * 1.42, -0.05, 0); b.sphere(0.08, BRASS, s * 1.42, 2.0, 0, { seg: 7, rings: 5 }); } b.box(2.94, 0.58, 0.07, CREAM, 0, 1.2, 0, { r: 0.03 }); b.box(2.78, 0.44, 0.09, c, 0, 1.27, 0, { r: 0.03 }); }

/** The airport's canopy over the platform: a row of iron trees that carry curved, ribbed wings. It runs along z. */
export function canopy(b: B, lit: B, hd: number) {
  const n = 5;
  for (let i = 0; i < n; i++) {
    const z = -hd + 0.9 + i * (2 * hd - 1.8) / (n - 1);
    b.cyl(0.2, 0.25, 0.4, STONE, 0, 0, z, { seg: 8 }); b.cyl(0.08, 0.11, 2.9, TEAL, 0, 0.35, z, { seg: 10 }); b.torus(0.12, 0.04, BRASS, 0, 2.7, z, { rx: Math.PI / 2, seg: 10, rings: 5 });
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const a = 0.35 + k * 0.33; b.box(0.09, 0.55, 0.09, TEAL, s * (0.1 + Math.sin(a) * 0.3 + k * 0.42), 2.86 + k * 0.2 - 0.1 * k * k / 4, z, { rz: -s * (a + 0.2) }); }
  }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const a = 0.1 + 0.06 * k, x = s * (0.3 + k * 0.6), y = 3.36 + 0.02 * k + 0.055 * k * k; for (let i = 0, m = Math.round(hd); i < m; i++) b.box(0.62, 0.05, 2 * hd / m - 0.03, k === 2 ? 0xbfd8d2 : i % 2 ? 0x3f7f79 : 0x397570, x, y, -hd + (i + 0.5) * 2 * hd / m, { rz: s * a }); }
  for (const s of [-1, 1]) { b.box(0.08, 0.2, 2 * hd + 0.1, TEAL, s * 2.42, 3.78, 0, { r: 0.02 }); for (let i = 0, m = Math.round(2 * hd / 0.5); i < m; i++) b.box(0.05, 0.16, 0.24, CREAM, s * 2.42, 3.62, -hd + (i + 0.5) * 2 * hd / m); }
  for (let i = 0; i < n - 1; i++) { const z = -hd + 0.9 + (i + 0.5) * (2 * hd - 1.8) / (n - 1); for (const s of [-1, 1]) { b.cyl(0.012, 0.012, 0.5, IRON, s * 1.1, 3.0, z, { seg: 4 }); b.cone(0.24, 0.16, TEAL, s * 1.1, 2.92, z, { seg: 12 }); lit.sphere(0.1, 0xffe0a2, s * 1.1, 2.92, z, { seg: 8, rings: 6 }); } }
}

const archWindow = (b: B, lit: B, x: number, y: number, z: number, w: number, h: number, frame: number) => {
  b.box(w + 0.2, h + 0.1, 0.1, frame, x, y - 0.05, z); b.cyl((w + 0.2) / 2, (w + 0.2) / 2, 0.1, frame, x, y + h - 0.05, z, { rx: Math.PI / 2, seg: 16 });
  b.box(w, h, 0.12, 0x8fb0b2, x, y, z + 0.01); b.cyl(w / 2, w / 2, 0.12, 0x8fb0b2, x, y + h - 0.06, z + 0.01, { rx: Math.PI / 2, seg: 16 });
  lit.box(w - 0.06, h - 0.02, 0.012, 0xffd38c, x, y + 0.03, z + 0.075); lit.cyl(w / 2 - 0.03, w / 2 - 0.03, 0.012, 0xffd38c, x, y + h - 0.006, z + 0.075, { rx: Math.PI / 2, seg: 16 });
  b.box(0.06, h + w / 2, 0.05, frame, x, y, z + 0.085); b.box(w, 0.06, 0.05, frame, x, y + h - 0.05, z + 0.085); b.box(w + 0.36, 0.1, 0.24, STONE, x, y - 0.15, z + 0.05, { r: 0.02 });
};
/** A doorway people can walk into: a lit recess behind a frame. */
const doorway = (b: B, lit: B, x: number, z: number, frame: number) => {
  b.box(1.5, 2.3, 0.1, 0x3b2c24, x, 0, z - 1.5); for (const s of [-1, 1]) { b.box(0.12, 2.4, 1.6, frame, x + s * 0.7, 0, z - 0.72); b.box(0.2, 2.5, 0.2, frame, x + s * 0.74, 0, z + 0.06); }
  b.box(1.7, 0.2, 0.24, frame, x, 2.4, z + 0.06); b.box(1.3, 0.03, 1.5, WOOD, x, 0, z - 0.75); lit.box(1.1, 0.5, 0.02, 0xffd38c, x, 1.6, z - 1.43);
};
/** Airport Station's brick ticket hall, front at local +z. The doorway is at x 0. */
export const HALL = { hw: 4.9, hd: 1.7 };
export function hall(b: B, lit: B) {
  const { hw, hd } = HALL, top = 3.5;
  for (const s of [-1, 1]) { b.box(hw - 0.76, top + 0.5, 0.24, BRICK, s * (hw + 0.76) / 2, -0.5, hd - 0.12); b.box(0.24, top + 0.5, 2 * hd - 0.24, BRICK, s * (hw - 0.12), -0.5, -0.12); }
  b.box(1.54, top - 2.5, 0.24, BRICK, 0, 2.5, hd - 0.12); b.box(2 * hw, top + 0.5, 0.24, shade(BRICK, -0.06), 0, -0.5, -hd + 0.12); b.box(2 * hw - 0.3, 0.2, 2 * hd - 0.3, STONE, 0, -0.22, 0);
  b.box(2 * hw + 0.14, 0.5, 2 * hd + 0.14, STONE, 0, -0.52, 0, { r: 0.03 });
  for (const s of [-1, 1]) { b.box(0.44, top, 0.12, shade(BRICK, 0.1), s * (hw - 0.22), 0, hd + 0.02); for (const x of [1.75, 3.55]) archWindow(b, lit, s * x, 1.0, hd + 0.03, 1.0, 1.1, CREAM); }
  doorway(b, lit, 0, hd, TEAL);
  // The back, seen from the airfield, and the two ends.
  for (const [x, z, ry] of [[-3.2, -hd - 0.03, Math.PI], [0, -hd - 0.03, Math.PI], [3.2, -hd - 0.03, Math.PI], [hw + 0.03, 0, Math.PI / 2], [-hw - 0.03, 0, -Math.PI / 2]]) { b.push(x, 0, z, ry); lit.push(x, 0, z, ry); archWindow(b, lit, 0, 1.0, 0, 0.9, 1.0, CREAM); b.pop(); lit.pop(); }
  for (const y of [0.78, 2.98]) { b.box(2 * hw + 0.06, 0.09, 2 * hd + 0.06, STONE, 0, y, 0, { r: 0.02 }); }
  b.box(2 * hw + 0.5, 0.2, 2 * hd + 0.5, CREAM, 0, top, 0, { r: 0.04 });
  // A low hipped roof with a lantern on top, to match the terminal's green.
  b.slab([[-hw - 0.3, -hd - 0.3], [hw + 0.3, -hd - 0.3], [hw + 0.3, hd + 0.3], [-hw - 0.3, hd + 0.3]], 0.05, 0x397570, 0, top + 0.2, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) b.box(1.08, 0.07, 2.32, i % 2 ? 0x3f7f79 : 0x397570, -hw + 0.6 + i * (2 * hw - 1.2) / 8, top + 0.66, s * 0.98, { rx: s * 0.42 });
  for (const s of [-1, 1]) b.fin([[-hd - 0.2, 0], [hd + 0.2, 0], [0, 0.95]], 0.12, CREAM, s * (hw + 0.04), top + 0.2, 0, { ry: Math.PI / 2 });
  b.box(1.5, 0.6, 1.0, CREAM, 0, top + 1.0, 0); lit.box(1.52, 0.3, 0.8, 0xffd38c, 0, top + 1.18, 0); b.box(1.9, 0.12, 1.4, TEAL, 0, top + 1.6, 0, { r: 0.04 }); b.cone(0.5, 0.5, TEAL, 0, top + 1.7, 0, { seg: 4, ry: Math.PI / 4 });
  // The clock over the door.
  along(b, 0.5, 0.14, TEAL, 0, 3.02, hd + 0.12, 20); along(b, 0.42, 0.03, 0xfaf3df, 0, 3.02, hd + 0.2, 20); lit.cyl(0.41, 0.41, 0.012, 0xffe6b0, 0, 3.014, hd + 0.222, { rx: Math.PI / 2, seg: 20 });
  for (let k = 0; k < 12; k++) b.box(0.03, 0.07, 0.012, IRON, Math.sin(k * TAU / 12) * 0.34, 2.985 + Math.cos(k * TAU / 12) * 0.34, hd + 0.236, { rz: -k * TAU / 12 });
  b.box(0.028, 0.3, 0.012, IRON, 0.08, 3.02, hd + 0.244, { rz: -0.5 }); b.box(0.036, 0.2, 0.012, IRON, -0.07, 3.0, hd + 0.25, { rz: 0.9 });
}

/** Westgate Halt: a timber cabin with a deep porch over the platform side (local +z) and a stove inside. */
export const HALT = { hw: 3.6, hd: 1.7, porch: 1.5 };
export function halt(b: B, lit: B) {
  const { hw, hd, porch } = HALT, top = 2.75;
  b.box(2 * hw + 0.2, 0.6, 2 * hd + 0.2, STONE, 0, -0.62, 0, { r: 0.05 });
  for (let k = 0; k < 9; k++) {
    const y = k * 0.305, c = shade(WOOD, 0.1 * Math.sin(k * 2.2));
    b.box(2 * hw, 0.3, 0.14, c, 0, y, -hd + 0.07); for (const s of [-1, 1]) { b.box(0.14, 0.3, 2 * hd, shade(c, 0.04), s * (hw - 0.07), y, 0); if (y < 2.4) b.box(hw - 0.76, 0.3, 0.14, c, s * (hw + 0.76) / 2, y, hd - 0.07); else b.box(hw, 0.3, 0.14, c, s * hw / 2, y, hd - 0.07); }
  }
  doorway(b, lit, 0, hd, 0x4f7a6b);
  for (const s of [-1, 1]) {
    b.box(1.34, 1.1, 0.1, CREAM, s * 2.15, 0.95, hd + 0.02); b.box(1.14, 0.9, 0.12, 0x8fb0b2, s * 2.15, 1.05, hd + 0.03); lit.box(1.1, 0.86, 0.012, 0xffd38c, s * 2.15, 1.07, hd + 0.1); b.box(0.06, 0.9, 0.04, CREAM, s * 2.15, 1.05, hd + 0.115); b.box(1.14, 0.06, 0.04, CREAM, s * 2.15, 1.47, hd + 0.115);
    b.box(1.4, 0.24, 0.26, DARK, s * 2.15, 0.66, hd + 0.16, { r: 0.03 }); for (let i = 0; i < 6; i++) { b.sphere(0.13, [0x5f7f4c, 0x6d9152][i % 2], s * 2.15 - 0.55 + i * 0.22, 0.94, hd + 0.17, { seg: 6, rings: 4 }); b.sphere(0.07, [0xd9705a, 0xf0c862, 0xe8dcc0][i % 3], s * 2.15 - 0.5 + i * 0.2, 1.04, hd + 0.25, { seg: 5, rings: 4 }); }
    b.box(0.13, 2.35, 0.13, DARK, s * (hw - 0.1), -0.05, hd + porch); b.box(0.09, 0.7, 0.09, DARK, s * (hw - 0.36), 1.85, hd + porch, { rz: s * 0.8 });
    b.fin([[-hd - 0.1, 0], [hd + 0.1, 0], [0, 1.25]], 0.14, shade(WOOD, 0.08), s * (hw - 0.07), top, 0, { ry: Math.PI / 2 });
  }
  b.box(2 * hw + 0.1, 0.14, 0.14, DARK, 0, 2.26, hd + porch);
  for (const [x, z, ry] of [[hw + 0.01, 0, Math.PI / 2], [-hw - 0.01, 0, -Math.PI / 2], [-1.7, -hd - 0.01, Math.PI], [1.7, -hd - 0.01, Math.PI]]) {
    b.push(x, 0, z, ry); lit.push(x, 0, z, ry);
    b.box(1.14, 1.1, 0.1, CREAM, 0, 0.95, 0); b.box(0.94, 0.9, 0.12, 0x8fb0b2, 0, 1.05, 0.01); lit.box(0.9, 0.86, 0.012, 0xffd38c, 0, 1.07, 0.08); b.box(0.06, 0.9, 0.04, CREAM, 0, 1.05, 0.095); b.box(0.94, 0.06, 0.04, CREAM, 0, 1.47, 0.095); b.box(1.3, 0.09, 0.26, DARK, 0, 0.87, 0.08, { r: 0.02 });
    for (const q of [-1, 1]) b.box(0.34, 1.06, 0.06, 0x4f7a6b, q * 0.75, 0.97, 0.03, { r: 0.015 });
    b.pop(); lit.pop();
  }
  // Shingled roof, its front side carried on down over the porch.
  for (let i = 0; i < 11; i++) for (let k = 0; k < 7; k++) { const x = -hw - 0.2 + (i + 0.5) * (2 * hw + 0.4) / 11, c = shade(0x8a5a45, 0.13 * Math.sin(i * 3.1 + k * 1.7)); if (k < 4) b.box(0.69, 0.07, 0.62, c, x, top + 1.2 - k * 0.335, -0.22 - k * 0.5, { rx: -0.58 }); if (k < 4) b.box(0.69, 0.07, 0.62, c, x, top + 1.2 - k * 0.335, 0.22 + k * 0.5, { rx: 0.58 }); else b.box(0.69, 0.07, 0.62, c, x, top + 0.02 - (k - 4) * 0.15, hd + 0.4 + (k - 4) * 0.55, { rx: 0.27 }); }
  b.box(2 * hw + 0.5, 0.12, 0.22, DARK, 0, top + 1.3, 0, { r: 0.03 });
  b.box(0.6, 2.0, 0.6, STONE, -2.3, top + 0.3, -0.7, { r: 0.04 }); b.box(0.74, 0.14, 0.74, shade(STONE, -0.12), -2.3, top + 2.3, -0.7, { r: 0.03 }); b.cyl(0.12, 0.15, 0.34, BRICK, -2.3, top + 2.44, -0.7, { seg: 8 });
  for (const s of [-1, 1]) { b.cyl(0.012, 0.012, 0.58, IRON, s * 1.5, 1.97, hd + 1.1, { seg: 4 }); b.box(0.18, 0.24, 0.18, IRON, s * 1.5, 1.74, hd + 1.1, { r: 0.02 }); lit.box(0.15, 0.17, 0.2, 0xffd592, s * 1.5, 1.77, hd + 1.1); }
}
/** Milk churns, and a two-wheeled luggage barrow. */
export function churns(b: B) { for (const [x, z] of [[0, 0], [0.42, 0.12], [0.18, 0.44]]) b.lathe([[0.17, 0], [0.18, 0.4], [0.11, 0.52], [0.11, 0.58], [0.14, 0.6], [0.13, 0.66], [0.01, 0.68]], 0xb9bcb4, x, 0, z, { seg: 12 }); }
export function barrow(b: B) { b.box(0.8, 0.07, 1.6, WOOD, 0, 0.36, 0, { r: 0.02 }); for (const s of [-1, 1]) { across(b, 0.26, 0.07, IRON, s * 0.44, 0.26, 0.4, 14); across(b, 0.18, 0.08, RED, s * 0.44, 0.26, 0.4, 12); b.box(0.06, 0.06, 0.8, DARK, s * 0.34, 0.5, -1.0, { rx: 0.35 }); b.box(0.05, 0.36, 0.05, DARK, s * 0.34, 0, -0.6); } b.box(0.62, 0.4, 0.42, 0xb4623f, 0, 0.43, 0.4, { r: 0.04 }); b.box(0.5, 0.3, 0.4, 0x3f6b7c, 0.05, 0.43, -0.2, { r: 0.04 }); b.box(0.46, 0.26, 0.34, 0xd0a24c, 0, 0.83, 0.38, { r: 0.04, ry: 0.2 }); }
/** An arm signal: down says stop, raised says go. The arm is separate. */
export function signalPost(b: B) { b.cyl(0.06, 0.09, 4.4, CREAM, 0, -0.2, 0, { seg: 8 }); b.cone(0.1, 0.26, RED, 0, 4.2, 0, { seg: 8 }); for (let i = 0; i < 9; i++) b.box(0.3, 0.03, 0.03, IRON, 0, 0.6 + i * 0.36, -0.09); for (const x of [-0.15, 0.15]) b.box(0.03, 3.3, 0.03, IRON, x, 0.5, -0.09); }
export function signalArm(b: B) { b.box(1.1, 0.2, 0.05, RED, 0.6, -0.1, 0.1, { r: 0.02 }); b.box(0.12, 0.202, 0.052, CREAM, 0.92, -0.101, 0.1); along(b, 0.12, 0.05, IRON, 0, 0, 0.1, 10); }
/** Post and rail beside the line. */
export function fence(b: B, l: number) { for (let i = 0, n = Math.max(1, Math.round(l / 2.4)); i <= n; i++) b.box(0.1, 1.15, 0.1, DARK, -l / 2 + i * l / n, -0.35, 0, { rz: 0.03 * Math.sin(i * 2.3) }); for (const y of [0.3, 0.62]) b.box(l, 0.07, 0.05, WOOD, 0, y, 0.06); }
