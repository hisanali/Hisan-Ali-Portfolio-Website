// Everything that stands at the wharf and in the workshops behind it: the crane, the coaster, containers, the
// brick warehouse, the timber yard and the makers' sheds. The front of each piece faces +z.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { posy, streetClock } from './furniture';
import { BOX, CRANE, ROWS_Z, SHIP, WHARF } from './wharf';

type B = Builder;
const TAU = Math.PI * 2;
const BRICK = 0xa65f43, STONE = 0xd8c6a2, SLATE = 0x59656a, IRON = 0x3a4245, CREAM = 0xf3e6c8, OAK = 0x8a6444, PINE = 0xd2a469, TEAL = 0x3f7a78, OCHRE = 0xd9983c, RUST = 0xb0543a, PANE = 0x8fb0b2, WARM = 0xffd08a;
export const PAINT = [0xb95a40, 0x4c7f86, 0xd19a45, 0x6f8a58, 0x8b5a6c, 0xd8cba8, 0x50688a];

/** A steel box, its long side along x, standing on y = 0. The doors are at the +x end. */
export function container(b: B, color: number) {
  const { l, w, h } = BOX, dark = shade(color, -0.14);
  b.box(l - 0.08, h - 0.1, w - 0.08, color, 0, 0.05, 0);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 11; i++) b.box(0.18, h - 0.42, 0.05, shade(color, -0.06), -l / 2 + 0.4 + i * (l - 0.8) / 10, 0.2, s * (w / 2 - 0.035));
    for (const y of [0, h - 0.14]) b.box(l, 0.14, 0.1, dark, 0, y, s * (w / 2 - 0.05));
    for (const e of [-1, 1]) b.box(0.13, h, 0.13, dark, e * (l / 2 - 0.065), 0, s * (w / 2 - 0.065));
    b.box(0.05, h - 0.4, w / 2 - 0.2, shade(color, 0.05), l / 2 - 0.035, 0.2, s * (w / 4 - 0.03));
    b.cyl(0.025, 0.025, h - 0.3, 0xcfc9b8, l / 2 + 0.015, 0.15, s * 0.34, { seg: 5 });
  }
  b.box(1.5, 0.5, 0.055, shade(color, 0.3), -0.9, 1.15, w / 2 - 0.02); b.box(1.5, 0.5, 0.055, shade(color, 0.3), 0.9, 1.15, -w / 2 + 0.02);
}
const LEG = 9.3;
/** The part of the crane that stands still. Its feet are at y = 0. */
export function crane(b: B, lit: B) {
  const { halfX: hx, halfZ: hz, boom } = CRANE, at = (x: number, y0: number, z0: number, y1: number, z1: number, t: number, c: number) => { const l = Math.hypot(y1 - y0, z1 - z0); b.box(t, l, t, c, x, (y0 + y1) / 2 - l / 2, (z0 + z1) / 2, { rx: Math.atan2(z1 - z0, y1 - y0) }); };
  for (const x of [-hx, hx]) {
    for (const z of [-hz, hz]) {
      b.box(0.52, LEG, 0.62, TEAL, x, 0.7, z, { r: 0.06 }); b.box(1.0, 0.5, 2.2, shade(TEAL, -0.12), x, 0.32, z, { r: 0.06 });
      for (const w of [-0.62, 0.62]) b.cyl(0.32, 0.32, 0.24, IRON, x, 0.2, z + w, { rz: Math.PI / 2, seg: 12 });
      for (let i = 0; i < 3; i++) b.box(0.545, 0.26, 0.645, i % 2 ? CREAM : OCHRE, x, 1.0 + i * 0.26, z);
    }
    b.box(0.34, 0.46, hz * 2, TEAL, x, 5.6, 0); at(x, 5.9, -hz, 9.7, 0, 0.2, TEAL); at(x, 5.9, hz, 9.7, 0, 0.2, TEAL); b.box(0.46, 0.62, hz * 2 + 0.6, TEAL, x, 9.6, 0, { r: 0.04 });
  }
  // The portal on the shore side stays open for lorries; a beam ties the legs overhead.
  for (const z of [-hz, hz]) b.box(hx * 2, 0.6, 0.42, TEAL, 0, 9.6, z);
  // Two rails for the trolley, out over the ship, held by an A-frame and long stays.
  const out = 19.4, back = -9;
  for (const x of [-1.25, 1.25]) {
    b.box(0.3, 0.56, out - back, OCHRE, x, boom, (out + back) / 2);
    for (let z = back + 1; z < out - 0.6; z += 1.7) b.box(0.12, 0.4, 0.12, shade(OCHRE, -0.1), x, boom + 0.56, z);
    b.box(0.07, 0.07, out - back - 0.4, CREAM, x * 1.12, boom + 0.96, (out + back) / 2);
    at(x, boom + 0.5, -2.4, 16.4, 0, 0.28, TEAL); at(x, boom + 0.5, 2.4, 16.4, 0, 0.28, TEAL);
    at(x, 16.3, 0, boom + 0.5, 17.4, 0.09, CREAM); at(x, 16.3, 0, boom + 0.5, 9.8, 0.09, CREAM); at(x, 16.3, 0, boom + 0.5, back + 0.6, 0.09, CREAM);
  }
  for (const z of [back, back + 5, -hz, hz, 11, out]) b.box(2.9, 0.34, 0.3, shade(OCHRE, -0.08), 0, boom + 0.12, z);
  b.box(2.9, 0.3, 0.3, TEAL, 0, 16.3, 0); b.cyl(0.05, 0.05, 1.1, IRON, 0, 16.6, 0, { seg: 5 }); lit.sphere(0.13, 0xff8a5c, 0, 17.75, 0, { seg: 8 });
  // The winch house at the back, and a stair up one leg.
  b.box(2.5, 1.7, 2.7, CREAM, 0, boom + 0.58, -6.9, { r: 0.08 }); b.box(2.8, 0.16, 3.0, SLATE, 0, boom + 2.28, -6.9, { r: 0.05 }); b.box(1.1, 0.6, 2.72, PANE, 0, boom + 1.3, -6.9); lit.box(1.0, 0.5, 2.75, WARM, 0, boom + 1.35, -6.9);
  for (let i = 0; i < 22; i++) b.box(0.52, 0.045, 0.05, CREAM, hx + 0.5, 0.9 + i * 0.4, -hz); for (const s of [-1, 1]) b.box(0.05, 9, 0.05, CREAM, hx + 0.5 + s * 0.26, 0.8, -hz);
  for (const z of [-3, 6, 14]) { b.box(0.8, 0.06, 0.08, IRON, 1.45, boom - 0.03, z); b.box(0.3, 0.14, 0.3, IRON, 1.7, boom - 0.14, z); lit.box(0.26, 0.06, 0.26, 0xfff0c4, 1.7, boom - 0.2, z); }
}
/** The driver's cab rides with the trolley. y = 0 is the underside of the boom. */
export function trolley(b: B, lit: B) {
  b.box(2.3, 0.3, 1.9, IRON, 0, -0.3, 0, { r: 0.05 }); for (const x of [-0.8, 0.8]) b.cyl(0.24, 0.24, 0.3, OCHRE, x, -0.42, 0, { rz: Math.PI / 2, seg: 10 });
  b.box(1.1, 1.35, 1.2, CREAM, -2.2, -1.75, 0, { r: 0.08 }); b.box(1.12, 0.66, 1.05, PANE, -2.2, -1.2, 0); lit.box(1.14, 0.58, 0.96, WARM, -2.2, -1.16, 0); b.box(1.3, 0.1, 1.4, TEAL, -2.2, -0.4, 0, { r: 0.03 }); b.box(0.9, 0.12, 0.3, IRON, -1.5, -0.34, 0);
}
/** The frame that grips a box. y = 0 is where it meets the top of one. */
export function spreader(b: B) {
  b.box(BOX.l - 0.2, 0.16, 0.24, OCHRE, 0, 0.1, 0); for (const s of [-1, 1]) { b.box(0.22, 0.2, BOX.w, OCHRE, s * (BOX.l / 2 - 0.12), 0.04, 0, { r: 0.03 }); for (const z of [-1, 1]) b.box(0.16, 0.16, 0.16, IRON, s * (BOX.l / 2 - 0.12), -0.04, z * (BOX.w / 2 - 0.09)); }
  b.box(1.5, 0.34, 0.9, IRON, 0, 0.2, 0, { r: 0.06 });
}

/** The coaster, origin on the waterline amidships, bow towards -x. */
export function ship(b: B, lit: B, sea: number) {
  const { long: L, beam: W, deck } = SHIP, top = deck - sea, hull = (grow: number, end = 0): [number, number][] => {
    const w = W + grow, p: [number, number][] = [[L + grow, -w * 0.72], [L + grow, w * 0.72], [L - 1.6, w]];
    for (let i = 0; i <= 8; i++) { const t = i / 8; p.push([-L + 9 - t * (9 + grow + end), w * (1 - t ** 2.2)]); }
    for (let i = 7; i >= 0; i--) { const t = i / 8; p.push([-L + 9 - t * (9 + grow + end), -w * (1 - t ** 2.2)]); }
    p.push([L - 1.6, -w]); return p;
  };
  b.slab(hull(-0.16), 1.5, RUST, 0, -1.2, 0); b.slab(hull(0, 0.25), 0.16, CREAM, 0, 0.3, 0); b.slab(hull(-0.04, 0.2), top - 0.46, 0x2f5a50, 0, 0.46, 0); b.slab(hull(0.08, 0.5), 0.14, CREAM, 0, top - 0.42, 0);
  b.slab(hull(-0.12, 0.2), 0.05, 0xa8744e, 0, top, 0);
  // Raised bow with its own rail, windlass and anchor.
  const bow = hull(0, 0.7).filter(p => p[0] < -L + 8.4); b.slab(bow, 0.95, 0x2f5a50, 0, top, 0); b.slab(bow.map(([x, z]) => [x * 0.985 - 0.2, z * 0.94] as [number, number]), 0.06, 0xb98459, 0, top + 0.95, 0);
  b.box(0.9, 0.5, 1.4, IRON, -L + 4.6, top + 1.01, 0, { r: 0.08 }); for (const s of [-1, 1]) { b.cyl(0.36, 0.36, 0.3, OCHRE, -L + 4.6, top + 1.15, s * 0.85, { rx: Math.PI / 2, seg: 10 }); b.box(0.5, 0.7, 0.12, IRON, -L + 3.2, top - 0.5, s * 2.15, { ry: s * -0.75, r: 0.04 }); }
  for (let i = 1; i < bow.length - 1; i++) { const [x, z] = bow[i], [u, v] = bow[i + 1] ?? bow[i], l = Math.hypot(u - x, v - z); b.cyl(0.035, 0.035, 0.85, CREAM, x * 0.985 - 0.1, top + 1, z * 0.95, { seg: 5 }); if (i < bow.length - 2 && l < 4) b.box(l, 0.05, 0.05, CREAM, (x + u) / 2 * 0.985 - 0.1, top + 1.83, (z + v) / 2 * 0.95, { ry: Math.atan2(z - v, u - x) }); }
  b.cyl(0.1, 0.16, 6.2, CREAM, -L + 7.4, top + 0.9, 0, { seg: 8 }); b.box(0.08, 0.08, 1.8, CREAM, -L + 7.4, top + 5.6, 0); lit.sphere(0.13, 0xffe6a8, -L + 7.4, top + 7.2, 0, { seg: 7 });
  // The long hatch that the boxes stand on, between low coamings.
  b.box(26, 0.44, W * 2 - 0.5, 0x7d5a45, -3.6, top + 0.03, 0); for (const s of [-1, 1]) { b.box(26.2, 0.5, 0.14, OCHRE, -3.6, top + 0.02, s * (W - 0.28)); for (let x = -L + 9.5; x < L - 14; x += 2.3) b.cyl(0.03, 0.03, 0.9, CREAM, x, top + 0.02, s * (W - 0.1), { seg: 5 }); b.box(28, 0.045, 0.045, CREAM, -L + 23, top + 0.9, s * (W - 0.1)); }
  // Aft: three decks of cabins, a bridge with wings, the funnel and the boat.
  const h = L - 7.8, storey = (w: number, d: number, y: number, x: number, c = CREAM) => { b.box(w, 1.95, d, c, x, y, 0, { r: 0.1 }); b.box(w + 0.5, 0.12, d + 0.5, 0xb98459, x, y + 1.95, 0, { r: 0.04 }); };
  storey(9.6, 7.4, top + 0.03, h); storey(7.4, 6.4, top + 2.1, h - 0.5); storey(4.6, 5.4, top + 4.17, h - 1.3); b.box(2.2, 0.16, 9.2, 0xb98459, h - 1.6, top + 4.08, 0, { r: 0.04 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) { b.cyl(0.27, 0.27, 0.08, IRON, h - 3.4 + i * 1.7, top + 0.83, s * 3.71, { rx: Math.PI / 2, seg: 12 }); b.cyl(0.21, 0.21, 0.1, PANE, h - 3.4 + i * 1.7, top + 0.88, s * 3.71, { rx: Math.PI / 2, seg: 12 }); lit.cyl(0.19, 0.19, 0.12, WARM, h - 3.4 + i * 1.7, top + 0.89, s * 3.71, { rx: Math.PI / 2, seg: 12 }); }
    for (let i = 0; i < 4; i++) { b.box(0.78, 0.72, 0.08, PANE, h - 3.0 + i * 1.6, top + 2.72, s * 3.2, { r: 0.03 }); lit.box(0.7, 0.64, 0.1, WARM, h - 3.0 + i * 1.6, top + 2.76, s * 3.2); }
    b.box(1.5, 0.55, 0.06, RUST, h + 3.4, top + 4.85, s * 3.12, { r: 0.02 }); b.box(0.06, 0.8, 0.06, IRON, h - 1.6, top + 4.2, s * 4.5); b.box(2.2, 0.06, 0.06, CREAM, h - 1.6, top + 5.0, s * 4.5);
    b.capsule(0.5, 1.9, 0xe28a3c, h + 1.9, top + 4.75, s * 2.6, { rz: Math.PI / 2 }); for (const x of [-0.9, 0.9]) b.box(0.08, 1.2, 0.08, CREAM, h + 1.9 + x, top + 4.17, s * 3.0);
  }
  for (let i = 0; i < 5; i++) { b.box(0.08, 0.86, 0.86, PANE, h - 3.62, top + 4.88, -1.95 + i * 0.98, { r: 0.02 }); lit.box(0.1, 0.78, 0.78, WARM, h - 3.62, top + 4.92, -1.95 + i * 0.98); }
  b.cyl(0.78, 0.86, 2.7, OCHRE, h + 2.2, top + 4.2, 0, { seg: 16 }); b.cyl(0.8, 0.8, 0.5, CREAM, h + 2.2, top + 5.6, 0, { seg: 16 }); b.cyl(0.84, 0.84, 0.36, IRON, h + 2.2, top + 6.85, 0, { seg: 16 });
  b.cyl(0.06, 0.1, 3.4, CREAM, h - 1.2, top + 6.2, 0, { seg: 6 }); b.box(0.1, 0.12, 1.9, IRON, h - 1.2, top + 7.7, 0); b.box(0.06, 0.05, 1.6, CREAM, h - 1.2, top + 8.7, 0); lit.sphere(0.12, 0xffe6a8, h - 1.2, top + 9.7, 0, { seg: 7 });
  b.box(0.05, 1.7, 0.05, CREAM, L - 0.4, top, 0); b.box(1.1, 0.66, 0.03, TEAL, L + 0.2, top + 1.0, 0); b.box(1.12, 0.2, 0.035, CREAM, L + 0.2, top + 1.23, 0);
}
/** Stacks that stay aboard: one bay for each x, every row filled a little differently. */
export function cargo(b: B, bay: number, y: number) {
  ROWS_Z.forEach((z, r) => { for (let k = 0; k < [2, 1, 2, 2, 1, 2, 1, 2, 2][(bay * 3 + r) % 9]; k++) { b.push(0, y + k * BOX.h, z - SHIP.z); container(b, PAINT[(bay * 2 + r * 3 + k * 4) % 7]); b.pop(); } });
}

export function bollard(b: B) { b.lathe([[0.3, 0], [0.24, 0.08], [0.2, 0.42], [0.3, 0.52], [0.28, 0.64], [0.02, 0.7]], IRON, 0, 0, 0, { seg: 12 }); b.torus(0.25, 0.05, 0xcdb58a, 0, 0.3, 0, { rx: Math.PI / 2, seg: 12, rings: 5 }); b.torus(0.26, 0.05, 0xc2a878, 0.01, 0.39, 0.01, { rx: Math.PI / 2 + 0.05, seg: 12, rings: 5 }); }
export function fender(b: B) { b.torus(0.46, 0.2, 0x2f3133, 0, -0.9, 0.2, { seg: 12, rings: 7 }); for (const s of [-1, 1]) b.box(0.04, 0.8, 0.04, 0xc2a878, s * 0.2, -0.55, 0.14, { rz: s * 0.2 }); }
/** A tall lamp for the open yard, with two shaded heads. */
export function mast(b: B, lit: B) { b.box(0.5, 0.3, 0.5, STONE, 0, 0, 0, { r: 0.06 }); b.cyl(0.07, 0.12, 6.4, IRON, 0, 0.2, 0, { seg: 8 }); b.box(2.1, 0.08, 0.08, IRON, 0, 6.3, 0); for (const s of [-1, 1]) { b.cone(0.36, 0.3, TEAL, s * 1.0, 6.02, 0, { seg: 10 }); lit.cyl(0.27, 0.27, 0.05, 0xffedbd, s * 1.0, 5.99, 0, { seg: 10 }); } }
export function pallet(b: B, load: number) {
  for (const x of [-0.42, 0, 0.42]) b.box(0.1, 0.1, 1.0, OAK, x, 0, 0); for (let i = 0; i < 5; i++) b.box(1.1, 0.04, 0.16, PINE, 0, 0.1, -0.42 + i * 0.21);
  if (load === 0) for (let k = 0; k < 3; k++) for (const x of [-0.27, 0.27]) for (const z of [-0.25, 0.25]) { if (k === 2 && x > 0 && z > 0) continue; b.box(0.5, 0.4, 0.46, [0xc89c68, 0xb98a56, 0xd4ab78][(k + (x > 0 ? 1 : 0)) % 3], x, 0.14 + k * 0.41, z, { r: 0.02 }); b.box(0.09, 0.402, 0.465, 0xe8d3a4, x, 0.14 + k * 0.41, z); }
  if (load === 1) for (let k = 0; k < 3; k++) for (let i = 0; i < 4 - k; i++) b.sphere(0.27, 0xd9c69a, -0.4 + i * 0.27 + k * 0.13, 0.28 + k * 0.26, 0, { sz: 1.75, sy: 0.62, seg: 9, rings: 6 });
  if (load === 2) for (const x of [-0.27, 0.27]) for (const z of [-0.24, 0.26]) barrel(b, x, 0.14, z, 0.24);
}
export function barrel(b: B, x: number, y: number, z: number, r = 0.32, lying = false) {
  const h = r * 2.5; b.push(x, y, z);
  if (lying) { b.cyl(r * 0.84, r * 0.84, h, OAK, 0, r - h / 2, 0, { rz: Math.PI / 2, seg: 12 }); b.sphere(r, 0x9a7048, 0, r, 0, { sx: 1.15, seg: 12, rings: 8 }); for (const s of [-1, 1]) b.torus(r * 0.93, 0.025, IRON, s * h * 0.27, r, 0, { ry: Math.PI / 2, seg: 14, rings: 4 }); }
  else { b.lathe([[0.01, 0], [r * 0.82, 0], [r, h * 0.5], [r * 0.82, h], [r * 0.74, h], [r * 0.74, h - 0.05], [0.01, h - 0.05]], 0x9a7048, 0, 0, 0, { seg: 12 }); for (const k of [0.16, 0.36, 0.64, 0.84]) b.torus(r * (1 - 0.18 * ((k - 0.5) * 2) ** 2) + 0.004, 0.02, IRON, 0, h * k, 0, { rx: Math.PI / 2, seg: 14, rings: 4 }); }
  b.pop();
}

// ---- buildings --------------------------------------------------------------------------------------

/** A tall window with a round head, on the face z. */
function arched(b: B, lit: B, x: number, y: number, z: number, w: number, h: number) {
  b.box(w + 0.24, 0.16, 0.24, STONE, x, y - 0.16, z + 0.06, { r: 0.03 }); b.box(w, h, 0.1, 0x4a3b34, x, y, z + 0.01); b.cyl(w / 2, w / 2, 0.1, 0x4a3b34, x, y + h - 0.05, z + 0.01, { rx: Math.PI / 2, seg: 16 });
  b.box(w - 0.18, h - 0.09, 0.12, PANE, x, y + 0.09, z + 0.01); b.cyl(w / 2 - 0.09, w / 2 - 0.09, 0.12, PANE, x, y + h - 0.06, z + 0.01, { rx: Math.PI / 2, seg: 16 }); lit.box(w - 0.26, h - 0.05, 0.14, WARM, x, y + 0.13, z + 0.01);
  for (let i = -2; i <= 2; i++) b.box(0.2, 0.34, 0.08, i ? shade(BRICK, 0.1) : STONE, x + Math.sin(i * 0.62) * (w / 2 + 0.13), y + h - 0.17 + Math.cos(i * 0.62) * (w / 2 + 0.13), z + 0.03, { rz: -i * 0.62 });
  b.box(0.05, h + w / 2 - 0.1, 0.05, CREAM, x, y + 0.05, z + 0.09); for (const k of [0.36, 0.7]) b.box(w - 0.16, 0.05, 0.05, CREAM, x, y + h * k, z + 0.09);
}
/** Two board doors with long hinges, on the face z. */
function doors(b: B, x: number, y: number, z: number, w: number, h: number, c: number) {
  b.box(w + 0.36, h + 0.2, 0.1, STONE, x, y, z + 0.02); for (const s of [-1, 1]) { b.box(w / 2 - 0.03, h, 0.12, c, x + s * w / 4, y + 0.02, z + 0.05); for (let i = 0; i < 4; i++) b.box(0.03, h - 0.1, 0.02, shade(c, -0.16), x + s * (0.12 + i * (w / 2 - 0.1) / 4), y + 0.06, z + 0.115); for (const k of [0.2, 0.76]) b.box(w / 2 - 0.2, 0.1, 0.03, IRON, x + s * (w / 4 + 0.05), y + h * k, z + 0.125); }
}
export const STORE = { hw: 13, hd: 6.4, dock: 1.15 };
/** The bonded warehouse: three gables in a row, hoists over the loading doors, and a dock along the front. */
export function store(b: B, lit: B) {
  const { hw, hd } = STORE, w = hw * 2 / 3, eaves = 7.1, ridge = 9.9, f = hd;
  b.box(hw * 2 + 0.24, 1.7, hd * 2 + 0.24, shade(BRICK, -0.2), 0, -0.9, 0); b.box(hw * 2 + 0.34, 0.16, hd * 2 + 0.34, STONE, 0, 0.8, 0);
  for (let g = -1; g <= 1; g++) {
    const x = g * w, c = shade(BRICK, [0.02, -0.05, 0.05][g + 1]);
    b.fin([[-w / 2, -0.4], [w / 2, -0.4], [w / 2, eaves], [0, ridge], [-w / 2, eaves]], hd * 2, c, x, 0, 0);
    const run = w / 2, rise = ridge - eaves, l = Math.hypot(run, rise) + 0.1, a = Math.atan2(rise, run);
    for (const s of [-1, 1]) {
      b.box(l, 0.16, hd * 2 - 0.5, SLATE, x + s * (run / 2 + 0.03), (eaves + ridge) / 2 + 0.04, 0, { rz: -s * a });
      for (let i = 0; i < 4; i++) b.box(0.1, 0.05, hd * 2 - 0.54, shade(SLATE, i % 2 ? 0.1 : -0.1), x + s * run * (0.2 + i * 0.22), ridge - rise * (0.2 + i * 0.22) + 0.15, 0, { rz: -s * a });
      // A stepped stone coping closes each gable, front and back.
      for (const q of [-1, 1]) b.box(l + 0.1, 0.24, 0.42, STONE, x + s * run / 2, (eaves + ridge) / 2 + 0.09, q * (hd - 0.06), { rz: -s * a });
    }
    for (const q of [-1, 1]) { b.box(0.7, 0.5, 0.46, STONE, x, ridge + 0.02, q * (hd - 0.06), { r: 0.05 }); b.sphere(0.24, STONE, x, ridge + 0.7, q * (hd - 0.06), { seg: 9, rings: 7 }); }
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) if (Math.abs(g + s * 0.5) > 1 || i % 2) b.box(i % 2 ? 0.44 : 0.62, 0.42, 0.06, STONE, x + s * (w / 2 - (i % 2 ? 0.22 : 0.31)), 1.0 + i * 0.66, f + 0.01);
    b.box(w - 1.3, 0.2, 0.08, STONE, x, 3.95, f + 0.02);
    // Loading doors one above another, and the beam that lifts goods to them.
    doors(b, x, 0.96, f, 1.9, 2.4, [TEAL, 0x3f6048, TEAL][g + 1]); doors(b, x, 4.3, f, 1.6, 2.1, [0x3f6048, TEAL, 0x3f6048][g + 1]); b.box(1.9, 0.12, 0.6, OAK, x, 4.16, f + 0.3);
    b.box(0.2, 0.26, 2.3, OAK, x, 8.25, f + 0.7); b.box(0.16, 0.16, 1.4, OAK, x, 7.62, f + 0.45, { rx: -0.65 }); b.cyl(0.19, 0.19, 0.14, IRON, x, 7.92, f + 1.6, { rz: Math.PI / 2, seg: 10 }); b.cyl(0.018, 0.018, [3.1, 2.1, 3.6][g + 1], 0xc2a878, x, 7.98 - [3.1, 2.1, 3.6][g + 1], f + 1.6, { seg: 4 });
    if (g) b.torus(0.09, 0.025, IRON, x, 7.9 - [3.1, 2.1, 3.6][g + 1], f + 1.6, { seg: 8, rings: 4 }); else { b.box(0.7, 0.55, 0.6, 0xc89c68, x, 5.3, f + 1.6, { r: 0.03, ry: 0.3 }); b.box(0.72, 0.08, 0.62, OAK, x, 5.56, f + 1.6, { ry: 0.3 }); }
    for (const s of [-1, 1]) { arched(b, lit, x + s * 2.75, 1.5, f, 1.0, 1.25); arched(b, lit, x + s * 2.75, 4.75, f, 1.0, 1.25); }
    b.cyl(0.42, 0.42, 0.1, STONE, x, 8.55, f + 0.01, { rx: Math.PI / 2, seg: 18 }); b.cyl(0.3, 0.3, 0.14, PANE, x, 8.67, f + 0.01, { rx: Math.PI / 2, seg: 18 }); lit.cyl(0.26, 0.26, 0.16, WARM, x, 8.71, f + 0.01, { rx: Math.PI / 2, seg: 16 });
  }
  for (const s of [-1, 1]) { b.cyl(0.07, 0.07, 7.4, IRON, s * w / 2, 0.2, f + 0.09, { seg: 7 }); b.box(0.34, 0.3, 0.28, IRON, s * w / 2, 7.0, f + 0.1, { r: 0.04 }); }
  // The back is a working wall as well: small barred windows, a side door, pipes and a chimney.
  for (let i = 0; i < 8; i++) for (const y of [1.7, 5.0]) { b.box(1.0, 1.0, 0.08, 0x4a3b34, -11 + i * 3.14, y, -f - 0.01); b.box(0.82, 0.82, 0.1, PANE, -11 + i * 3.14, y + 0.09, -f - 0.01); lit.box(0.76, 0.76, 0.12, WARM, -11 + i * 3.14, y + 0.12, -f - 0.01); b.box(1.2, 0.12, 0.2, STONE, -11 + i * 3.14, y - 0.12, -f - 0.05); for (const u of [-0.2, 0.2]) b.box(0.035, 0.86, 0.04, IRON, -11 + i * 3.14 + u, y + 0.07, -f - 0.08); }
  b.box(1.1, 2.9, 1.1, shade(BRICK, -0.08), hw - 1.8, 8.0, -3.4); b.box(1.34, 0.22, 1.34, STONE, hw - 1.8, 10.8, -3.4); for (const s of [-0.24, 0.24]) b.cyl(0.16, 0.19, 0.6, 0xc4714c, hw - 1.8 + s, 11.0, -3.4, { seg: 9 });
  for (const s of [-1, 1]) for (const z of [-3.6, 0, 3.6]) { b.box(0.08, 1.5, 1.0, 0x4a3b34, s * (hw + 0.01), 4.7, z); b.box(0.1, 1.3, 0.82, PANE, s * (hw + 0.01), 4.8, z); lit.box(0.12, 1.24, 0.76, WARM, s * (hw + 0.01), 4.83, z); b.box(0.2, 0.12, 1.2, STONE, s * (hw + 0.05), 4.56, z); }
}
/** The dock along its front: a timber floor on brick piers with an iron canopy. `y` 0 is the floor. */
export function dock(b: B, lit: B, hw: number, hd: number, deep: number) {
  b.box(hw * 2, 0.16, hd * 2, 0xa67c52, 0, -0.16, 0); for (let i = 0; i < hw * 2 / 0.62; i++) b.box(0.56, 0.02, hd * 2 - 0.02, shade(0xa67c52, [0.05, -0.05, 0.01, -0.09][i % 4]), -hw + 0.31 + i * 0.62, -0.002, 0);
  b.box(hw * 2 - 0.3, deep, 0.24, shade(BRICK, -0.22), 0, -deep, hd - 0.2); for (let i = 0; i <= 8; i++) { b.box(0.5, deep, 0.4, shade(BRICK, -0.06), -hw + 0.3 + i * (hw * 2 - 0.6) / 8, -deep, hd - 0.18); if (i % 2) b.box(0.3, 0.5, 0.12, 0x2f3133, -hw + 0.3 + i * (hw * 2 - 0.6) / 8, -0.7, hd + 0.05, { r: 0.05 }); }
  for (let g = -1; g <= 1; g++) { const x = g * hw * 2 / 3; b.box(5.2, 0.1, 1.9, TEAL, x, 2.92, -0.1, { rx: 0.16, r: 0.03 }); for (const s of [-1, 1]) b.box(0.07, 0.07, 1.6, IRON, x + s * 2.3, 2.6, -0.3, { rx: -0.42 }); lit.box(0.3, 0.1, 0.3, 0xffe2a4, x, 2.72, 0.1); b.box(0.36, 0.08, 0.36, IRON, x, 2.8, 0.1); }
}
export const TIMBER = { hw: 8.6, hd: 4 };
/** An open-sided pole barn full of sawn boards. */
export function timberShed(b: B, lit: B) {
  const { hw, hd } = TIMBER, eaves = 4.1, ridge = 6.1, l = Math.hypot(hd + 0.5, ridge - eaves) + 0.1, a = Math.atan2(ridge - eaves, hd + 0.5);
  for (let i = 0; i <= 4; i++) { const x = -hw + 0.2 + i * (hw * 2 - 0.4) / 4; for (const z of [-hd + 0.2, hd - 0.2]) { b.box(0.3, eaves + 0.6, 0.3, OAK, x, -0.6, z); b.box(0.42, 0.34, 0.42, STONE, x, -0.2, z, { r: 0.05 }); for (const s of i === 0 ? [1] : i === 4 ? [-1] : [-1, 1]) b.box(0.13, 1.2, 0.13, OAK, x + s * 0.42, eaves - 1.1, z, { rz: -s * 0.75 }); } b.box(0.18, 0.24, hd * 2, OAK, x, eaves - 0.24, 0); b.box(0.16, ridge - eaves, 0.16, OAK, x, eaves, 0); }
  for (const s of [-1, 1]) {
    b.box(hw * 2 + 0.2, 0.24, 0.2, OAK, 0, eaves - 0.12, s * (hd - 0.2)); b.box(hw * 2 + 1, 0.12, l, 0x9d5a44, 0, (eaves + ridge) / 2 + 0.06, s * (hd + 0.5) / 2, { rx: s * a }); b.box(hw * 2 + 0.96, 0.05, l - 0.1, 0x5a4334, 0, (eaves + ridge) / 2 - 0.05, s * (hd + 0.5) / 2, { rx: s * a });
    for (let i = 0; i < 22; i++) b.box(0.07, 0.07, l, shade(0x9d5a44, -0.12), -hw - 0.3 + i * (hw * 2 + 0.6) / 21, (eaves + ridge) / 2 + 0.17, s * (hd + 0.5) / 2, { rx: s * a });
  }
  b.box(hw * 2 + 1, 0.14, 0.44, 0x7d4636, 0, ridge + 0.1, 0, { r: 0.05 }); for (let i = 0; i < 28; i++) b.box(0.57, 2.5, 0.06, shade(OAK, [0.08, -0.04, 0.02, -0.1][i % 4]), -hw + 0.4 + i * (hw * 2 - 0.8) / 27, 0, -hd + 0.06);
  for (let i = 0; i < 3; i++) { b.cyl(0.018, 0.018, 0.34 + (1 - 1.2 / (hd + 0.5)) * (ridge - eaves), IRON, -5.6 + i * 5.6, eaves - 0.28, 1.2, { seg: 5 }); b.box(0.3, 0.1, 0.3, IRON, -5.6 + i * 5.6, eaves - 0.36, 1.2); lit.box(0.26, 0.08, 0.26, 0xffe2a4, -5.6 + i * 5.6, eaves - 0.42, 1.2); }
}
/** Sawn boards on bearers, with thin sticks between the courses. */
export function boards(b: B, l: number, courses: number, seed: number) {
  for (const x of [-l * 0.36, 0, l * 0.36]) b.box(0.14, 0.14, 1.3, OAK, x, 0, 0);
  for (let k = 0; k < courses; k++) { const y = 0.14 + k * 0.19; for (let i = 0; i < 5; i++) b.box(l + 0.14 * Math.sin(k * 3 + i * 2 + seed), 0.14, 0.23, shade([PINE, 0xc08f58, 0xb9764f][seed % 3], [0.07, -0.05, 0.03, -0.08, 0][(i + k * 2 + seed) % 5]), 0.05 * Math.sin(k * 5 + i), y, -0.5 + i * 0.25); if (k < courses - 1) for (const x of [-l * 0.36, 0, l * 0.36]) b.box(0.06, 0.05, 1.2, 0xe3c794, x, y + 0.14, 0); }
}
/** Round logs in a pyramid between posts. */
export function logs(b: B, l: number, base: number) {
  const r = 0.3; for (let k = 0; k < base; k++) for (let i = 0; i < base - k; i++) { const z = (i - (base - k - 1) / 2) * r * 2, y = r + k * r * 1.74, n = i * 3 + k * 5; b.cyl(r - 0.02, r - 0.02 - 0.03 * (n % 2), l + 0.2 * Math.sin(n), shade(0x7a5640, 0.05 * ((n % 5) - 2)), 0.1 * Math.sin(n * 2), y - l / 2, z, { rz: Math.PI / 2, seg: 9 }); for (const s of [-1, 1]) b.cyl(r - 0.07, r - 0.07, 0.03, 0xe0b981, s * (l / 2 + 0.1) + 0.1 * Math.sin(n * 2) , y - 0.015, z, { rz: Math.PI / 2, seg: 9 }); }
  for (const x of [-l * 0.32, l * 0.32]) for (const s of [-1, 1]) b.box(0.14, 1.5, 0.14, OAK, x, -0.2, s * (base * r + 0.1));
}
export function sawhorse(b: B) { b.box(1.9, 0.1, 0.12, PINE, 0, 0.72, 0); for (const x of [-0.7, 0.7]) for (const s of [-1, 1]) b.box(0.08, 0.8, 0.08, OAK, x, -0.02, s * 0.2, { rx: s * -0.32 }); b.box(2.5, 0.05, 0.28, 0xe0b981, 0.1, 0.82, 0, { ry: 0.05 }); b.box(0.5, 0.012, 0.6, 0xe8cf9c, 0.4, 0.004, 0.3, { ry: 0.4 }); }
export const JOINERY = { hw: 7.4, hd: 4.2 };
/** The joinery: a long brick shop under four north lights, with wide doors open on the benches inside. */
export function joinery(b: B, lit: B) {
  const { hw, hd } = JOINERY, h = 3.5, n = 4, w = hw * 2 / n, wall = 0xc98d5e, up = 1.75;
  b.box(hw * 2 + 0.2, 1.1, hd * 2 + 0.2, shade(BRICK, -0.2), 0, -0.7, 0);
  // Walls round an open doorway, so there is a real room behind it.
  b.box(hw * 2, h, 0.3, wall, 0, 0, -hd + 0.15); for (const s of [-1, 1]) b.box(0.3, h, hd * 2, wall, s * (hw - 0.15), 0, 0);
  b.box(hw - 1.5, h, 0.3, wall, -(hw + 1.5) / 2, 0, hd - 0.15); b.box(hw - 1.5, h, 0.3, wall, (hw + 1.5) / 2, 0, hd - 0.15); b.box(3.0, h - 2.7, 0.3, wall, 0, 2.7, hd - 0.15); b.box(3.3, 0.24, 0.42, OAK, 0, 2.62, hd - 0.14);
  b.box(hw * 2 - 0.5, 0.06, hd * 2 - 0.4, 0xb58a5e, 0, 0.36, 0); b.box(hw * 2 + 0.24, 0.18, hd * 2 + 0.24, STONE, 0, h - 0.04, 0);
  for (let i = 0; i < n; i++) {
    const x = -hw + w * (i + 0.5), l = Math.hypot(w, up), a = Math.atan2(up, w);
    b.fin([[-w / 2, 0], [w / 2, 0], [w / 2, up]], hd * 2, shade(wall, i % 2 ? 0.03 : -0.03), x, h + 0.12, 0);
    b.box(l + 0.06, 0.12, hd * 2 + 0.3, 0x7d8b7e, x - 0.02, h + 0.2 + up / 2, 0, { rz: a }); for (let k = 0; k < 6; k++) b.box(l, 0.05, 0.06, 0x67766b, x - 0.04, h + 0.3 + up / 2, -hd + 0.4 + k * (hd * 2 - 0.8) / 5, { rz: a });
    b.box(0.08, up - 0.4, hd * 2 - 0.6, PANE, x + w / 2 + 0.01, h + 0.36, 0); lit.box(0.1, up - 0.5, hd * 2 - 0.7, WARM, x + w / 2 + 0.01, h + 0.4, 0); for (let k = 0; k < 7; k++) b.box(0.12, up - 0.34, 0.06, CREAM, x + w / 2 + 0.01, h + 0.33, -hd + 0.36 + k * (hd * 2 - 0.72) / 6);
  }
  for (const s of [-1, 1]) for (const x of [2.9, 5.6]) { b.box(1.9, 1.7, 0.1, OAK, s * x, 1.05, hd); b.box(1.7, 1.5, 0.14, PANE, s * x, 1.15, hd); lit.box(1.64, 1.44, 0.16, WARM, s * x, 1.18, hd); b.box(0.06, 1.5, 0.05, CREAM, s * x, 1.15, hd + 0.08); b.box(1.7, 0.06, 0.05, CREAM, s * x, 1.9, hd + 0.08); b.box(2.1, 0.12, 0.26, STONE, s * x, 0.93, hd + 0.08, { r: 0.03 }); }
  // The doors slide back on a rail; a warm lamp hangs over the bench inside.
  b.box(6.6, 0.1, 0.1, IRON, 0, 2.96, hd + 0.12); for (const s of [-1, 1]) { b.push(s * 2.42, 0.38, hd + 0.13); b.box(1.55, 2.5, 0.08, 0x4f7a6b, 0, 0, 0); for (const y of [0.2, 1.2, 2.2]) b.box(1.5, 0.12, 0.1, 0x446a5d, 0, y, 0.01); b.box(0.12, 2.3, 0.1, 0x446a5d, 0, 0.1, 0.01, { rz: 0.6 }); b.pop(); }
  b.box(3.6, 0.12, 0.9, PINE, 0, 1.2, -1.4); for (const x of [-1.6, 1.6]) b.box(0.14, 0.82, 0.7, OAK, x, 0.4, -1.4); b.box(0.5, 0.34, 0.24, OAK, -1.1, 1.32, -1.4); b.box(1.5, 0.08, 0.3, 0xe0b981, 0.5, 1.32, -1.35, { ry: 0.1 }); b.box(3.2, 1.2, 0.08, OAK, 0, 1.9, -hd + 0.34);
  for (let i = 0; i < 7; i++) b.box(0.07, 0.5 + 0.12 * (i % 3), 0.05, i % 2 ? 0xcfc9b8 : RUST, -1.4 + i * 0.46, 2.2, -hd + 0.4, { rz: 0.1 * Math.sin(i) });
  // Half-made chairs, a dresser waiting for its doors, planks leaning in the corner and a drift of shavings.
  for (const [x, z, r, k] of [[-1.9, 1.5, 0.5, 0], [-1.0, 0.7, -0.3, 1], [2.0, 1.2, -0.8, 1]]) { b.push(x, 0.42, z, r); for (const u of [-1, 1]) for (const v of [-1, 1]) b.box(0.05, v < 0 && k ? 1.0 : 0.44, 0.05, OAK, u * 0.2, 0, v * 0.2); b.box(0.48, 0.05, 0.48, PINE, 0, 0.44, 0); if (k) for (const y of [0.68, 0.88]) b.box(0.44, 0.09, 0.04, PINE, 0, y, -0.2); b.pop(); }
  b.box(1.3, 1.9, 0.5, 0x6f8a78, 3.0, 0.42, -2.9); for (let k = 0; k < 3; k++) b.box(1.14, 0.5, 0.1, 0x3b3128, 3.0, 0.6 + k * 0.58, -2.68); b.box(1.42, 0.08, 0.58, PINE, 3.0, 2.32, -2.88);
  for (let i = 0; i < 6; i++) b.box(0.2, 2.3 + 0.16 * (i % 3), 0.05, shade(PINE, i % 2 ? -0.08 : 0.04), -3.5 + i * 0.24, 0.42, -3.3 + 0.03 * (i % 2), { rx: -0.13 });
  for (let i = 0; i < 9; i++) b.torus(0.07 + 0.02 * (i % 3), 0.016, 0xf0d29c, -0.9 + 0.37 * i % 2.1, 0.46, -0.4 + 0.29 * i % 1.1, { rx: 1.2, rz: i, seg: 7 });
  b.cyl(0.02, 0.02, 0.5, IRON, 0, 2.95, -1.0, { seg: 5 }); b.cone(0.34, 0.28, TEAL, 0, 2.7, -1.0, { seg: 10 }); lit.sphere(0.14, 0xffe2a4, 0, 2.68, -1.0, { seg: 8 });
  b.cyl(0.2, 0.24, 2.6, IRON, -hw + 1.2, h, -hd + 1.1, { seg: 9 }); b.cone(0.4, 0.3, IRON, -hw + 1.2, h + 2.57, -hd + 1.1, { seg: 9 });
}
export const COOPER = { hw: 4.4, hd: 3.5 };
/** The cooperage: steep tiles, a fat forge chimney and a half-door. */
export function cooperage(b: B, lit: B) {
  const { hw, hd } = COOPER, eaves = 3.1, ridge = 6.3, run = hd + 0.45, l = Math.hypot(run, ridge - eaves) + 0.12, a = Math.atan2(ridge - eaves, run), c = 0xe6d3ab;
  b.box(hw * 2 + 0.24, 1.3, hd * 2 + 0.24, 0x9b8c74, 0, -0.7, 0); b.fin([[-hd, 0], [hd, 0], [hd, eaves], [0, ridge - 0.35], [-hd, eaves]], hw * 2, c, 0, 0, 0, { ry: Math.PI / 2 });
  for (const s of [-1, 1]) {
    b.box(hw * 2 + 0.9, 0.16, l, 0xa8583c, 0, (eaves + ridge) / 2 - 0.05, s * run / 2, { rx: s * a }); for (let k = 0; k < 6; k++) b.box(hw * 2 + 0.92, 0.05, 0.12, shade(0xa8583c, k % 2 ? 0.08 : -0.12), 0, eaves + (ridge - eaves) * (k + 0.5) / 6 + 0.08, s * run * (1 - (k + 0.5) / 6), { rx: s * a });
    // Timber framing across each gable.
    for (const z of [-hd + 0.12, -1.2, 1.2, hd - 0.12]) b.box(0.08, eaves - 0.6, 0.2, OAK, s * hw, 0.6, z); b.box(0.09, 0.2, hd * 2, OAK, s * hw, eaves - 0.1, 0); b.box(0.09, 0.2, hd * 2, OAK, s * hw, 0.6, 0); b.box(0.09, 2.5, 0.18, OAK, s * hw, eaves, 0);
    b.box(0.09, 0.9, 0.9, PANE, s * hw, 1.3, 0); lit.box(0.11, 0.82, 0.82, WARM, s * hw, 1.34, 0);
  }
  b.box(hw * 2 + 0.96, 0.16, 0.4, 0x8a4633, 0, ridge + 0.02, 0, { r: 0.05 });
  for (const x of [-hw + 0.12, -1.3, 0.9, hw - 0.12]) b.box(0.2, eaves - 0.1, 0.08, OAK, x, 0.1, hd); b.box(hw * 2, 0.2, 0.09, OAK, 0, eaves - 0.24, hd);
  b.box(1.5, 2.3, 0.07, 0x3a2c26, -0.2, 0.32, hd + 0.02); b.box(1.36, 1.1, 0.1, 0x3f6048, -0.2, 0.36, hd + 0.05); b.box(0.1, 1.0, 1.0, 0x3f6048, 0.56, 1.5, hd + 0.52); b.box(1.8, 0.3, 0.5, STONE, -0.2, 0, hd + 0.25, { r: 0.05 }); lit.box(1.2, 0.9, 0.09, 0xffb060, -0.2, 1.55, hd + 0.02);
  b.box(1.5, 1.1, 0.08, OAK, 2.5, 1.15, hd); b.box(1.34, 0.94, 0.1, PANE, 2.5, 1.23, hd + 0.01); lit.box(1.28, 0.88, 0.12, WARM, 2.5, 1.26, hd + 0.01); b.box(0.05, 0.94, 0.05, CREAM, 2.5, 1.23, hd + 0.08); b.box(1.6, 0.26, 0.3, OAK, 2.5, 0.8, hd + 0.2); posy(b, 2.5, 1.06, hd + 0.2, 1.4, 5, 5);
  b.box(1.4, 6.9, 1.2, 0xa39378, -hw + 0.4, -0.5, -0.8); b.box(1.6, 0.24, 1.4, STONE, -hw + 0.4, 6.4, -0.8); b.cyl(0.3, 0.34, 0.6, 0xc4714c, -hw + 0.4, 6.6, -0.8, { seg: 10 });
}
/** A bent stave cask on the bench, with hoops leaning beside it. */
export function coopering(b: B) { for (let i = 0; i < 9; i++) { const a = i * TAU / 9; b.box(0.13, 0.85, 0.04, i % 2 ? 0xc08f58 : PINE, Math.sin(a) * 0.29, 0.12, Math.cos(a) * 0.29, { ry: a, rx: 0.12 }); } b.torus(0.3, 0.025, IRON, 0, 0.5, 0, { rx: Math.PI / 2, seg: 16, rings: 4 }); b.torus(0.36, 0.025, IRON, 0.62, 0.34, 0.1, { ry: 1.2, rx: 0.2, seg: 16, rings: 4 }); b.torus(0.3, 0.025, IRON, 0.7, 0.28, 0.16, { ry: 1.1, rx: 0.3, seg: 16, rings: 4 }); b.cyl(0.24, 0.27, 0.5, OAK, -0.75, 0, 0.1, { seg: 10 }); b.box(0.3, 0.05, 0.07, IRON, -0.75, 0.52, 0.1, { ry: 0.5 }); }
export function casks(b: B) { for (let i = 0; i < 4; i++) { b.push(0, 0, -0.98 + i * 0.66); barrel(b, 0, 0, 0, 0.32, true); b.pop(); } for (let i = 0; i < 3; i++) { b.push(0, 0.55, -0.65 + i * 0.66); barrel(b, 0, 0, 0, 0.32, true); b.pop(); } for (let i = 0; i < 2; i++) { b.push(0, 1.1, -0.32 + i * 0.66); barrel(b, 0, 0, 0, 0.32, true); b.pop(); } }
/** The harbour office: a small striped hut with a clock, by the way in. */
export function office(b: B, lit: B) {
  b.box(3.5, 0.5, 2.9, STONE, 0, -0.36, 0); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) b.box(0.32, 2.5, 0.06, i % 2 ? TEAL : CREAM, -1.44 + i * 0.32, 0.14, s * 1.23); b.box(3.2, 2.5, 2.4, CREAM, 0, 0.13, 0);
  for (const s of [-1, 1]) { b.box(0.08, 1.1, 1.3, OAK, s * 1.6, 1.1, 0.1); b.box(0.1, 0.95, 1.15, PANE, s * 1.6, 1.17, 0.1); lit.box(0.12, 0.9, 1.1, WARM, s * 1.6, 1.2, 0.1); }
  b.box(0.95, 2.05, 0.08, OAK, 0.75, 0.14, 1.26); b.box(1.4, 1.0, 0.08, OAK, -0.6, 1.1, 1.26); b.box(1.24, 0.86, 0.1, PANE, -0.6, 1.17, 1.27); lit.box(1.18, 0.8, 0.12, WARM, -0.6, 1.2, 1.27); b.box(1.7, 0.08, 0.4, OAK, -0.6, 1.0, 1.42);
  b.lathe([[2.35, 0], [2.3, 0.1], [0.12, 1.25], [0.02, 1.3]], SLATE, 0, 2.6, 0, { seg: 4, ry: Math.PI / 4 }); b.cyl(0.03, 0.03, 1.2, IRON, 0, 3.8, 0, { seg: 5 }); b.box(0.7, 0.42, 0.02, RUST, 0.38, 4.5, 0);
}
export { streetClock };

/** The quay itself: big pale slabs behind a granite edge, and block-work down to the bed of the sea. */
export function apron(b: B, hw: number, hd: number, deep: number) {
  // Broad granite thresholds where the two yard roads meet the quay.
  for (const x of [229.4, 210.8]) b.box(5.4, 0.6, 2.2, 0xa89c84, x - WHARF.x, -0.55, -hd - 1.0, { r: 0.05 });
  b.box(hw * 2, deep - 0.1, hd * 2, 0x9c9483, 0, -deep, 0);
  const nu = Math.round(hw * 2 / 3.2), nv = Math.round(hd * 2 / 3.3), du = (hw * 2 - 0.9) / nu, dv = (hd * 2 - 0.9) / nv;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) b.box(du - 0.05, 0.12, dv - 0.05, shade(0xc4b89d, [0, -0.05, 0.035, -0.025, 0.05, -0.075][(i * 5 + j * 3 + (i * j) % 4) % 6]), -hw + 0.45 + du * (i + 0.5), -0.12, -hd + 0.45 + dv * (j + 0.5));
  b.box(hw * 2 + 0.16, 0.3, 0.62, 0xb3a88f, 0, -0.27, hd - 0.23, { r: 0.07 }); for (const s of [-1, 1]) b.box(0.5, 0.28, hd * 2 - 0.6, 0xb3a88f, s * (hw - 0.19), -0.26, -0.3, { r: 0.07 });
  for (let k = 0; k < 4; k++) for (let i = 0; i < hw; i++) if ((i * 7 + k * 3) % 3 === 0) b.box(1.8, 0.56, 0.09, shade(0x9c9483, (i + k) % 2 ? 0.05 : -0.08), Math.min(hw - 1, -hw + 1 + i * 2 + (k % 2)), -0.95 - k * 0.62, hd + 0.02);
}
/** Rails for the crane set into the paving, and the painted lines that mark the lorries' way. */
export function markings(b: B) {
  const { hw, hd } = WHARF, cx = CRANE.x - WHARF.x, cz = CRANE.z - WHARF.z;
  for (const s of [-1, 1]) { b.box(hw * 2 - 3, 0.02, 0.4, 0x6f6a63, 0, 0, cz + s * CRANE.halfZ); for (const u of [-0.07, 0.07]) b.box(hw * 2 - 3, 0.045, 0.05, 0xb9b3a6, 0, 0, cz + s * CRANE.halfZ + u); }
  for (const z of [182.3, 185.8]) for (let i = 0; i < 6; i++) b.box(0.9, 0.012, 0.12, 0xe8c25a, cx - 4 + i * 1.6, 0.002, z - WHARF.z);
  for (const s of [-1, 1]) { b.box(BOX.l + 0.5, 0.012, 0.1, CREAM, cx, 0.002, 188.7 - WHARF.z + s * (BOX.w / 2 + 0.2)); b.box(0.1, 0.012, BOX.w + 0.4, CREAM, cx + s * (BOX.l / 2 + 0.2), 0.002, 188.7 - WHARF.z); }
  for (let i = 0; i < 20; i++) b.box(1.1, 0.012, 0.16, i % 2 ? 0xe8c25a : IRON, -hw + 2 + i * (hw * 2 - 4) / 19, 0.003, hd - 0.75);
}
/** What a lorry carries its box on: cab and bare bed, facing +z, wheels on the ground. */
export const BED = 0.86;
export const rope = () => new THREE.CylinderGeometry(0.03, 0.03, 1, 5).translate(0, -0.5, 0);
