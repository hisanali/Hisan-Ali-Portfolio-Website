// Things on shelves, on walls and along the edges of the rooms. All of it is drawn round the
// origin with +z facing into the room, and coloured from the room's own style.

import { Builder, shade } from '../../gfx/builder';
import { flatLetters } from '../../gfx/shop-letters';
import type { Goods, Piece, RoomStyle } from './style';

export const BRASS = 0xc79a4e, IRON = 0x33332f, CREAM = 0xf1e5cd, PAPER = 0xe9dbbd, GREENS = [0x5f8a4c, 0x7a9e56, 0x4b7443, 0x8bab62];
const CLAY = [0xb9694a, 0xc98056, 0xa85a41], INKS = [0xa94f3d, 0x3f6b74, 0xd39b48, 0x6d7d4b, 0x7b4a5d, 0x4f5f86];
export type Rand = () => number;
export const dice = (seed: number): Rand => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const pick = <T,>(list: readonly T[], r: Rand) => list[Math.floor(r() * list.length) % list.length];

/** One row of goods standing on a shelf `w` metres wide whose top is at y. `tall` is the room above it. */
export function goods(b: Builder, kind: Goods, w: number, y: number, z: number, st: RoomStyle, r: Rand, tall = 0.36) {
  const inks = [st.paint, st.accent, ...INKS], h = Math.min(tall, 0.42);
  let x = -w / 2 + 0.07;
  while (x < w / 2 - 0.1) {
    const k = r();
    let step = 0.17;
    switch (kind) {
      case 'jars': case 'tins': {
        const c = pick(inks, r), hh = h * (0.5 + k * 0.25);
        b.cyl(0.062, 0.062, hh, kind === 'jars' ? shade(c, 0.24) : c, x + 0.02, y, z, { seg: 8 });
        b.cyl(0.066, 0.066, 0.03, kind === 'jars' ? st.wood : BRASS, x + 0.02, y + hh, z, { seg: 8 });
        if (k > 0.35) b.box(0.075, hh * 0.4, 0.02, PAPER, x + 0.02, y + hh * 0.25, z + 0.058);
        break;
      }
      case 'bottles':
        b.cyl(0.046, 0.05, h * 0.62, pick([0x4d6b45, 0x7c4a2c, 0x2f5a5c, 0xb98a3e, st.paint], r), x, y, z, { seg: 7 });
        b.cyl(0.018, 0.03, h * 0.28, 0x3c3a2c, x, y + h * 0.62, z, { seg: 6 }); step = 0.13; break;
      case 'books': {
        const n = 2 + Math.floor(k * 3);
        for (let i = 0; i < n; i++) b.box(0.05, h * (0.62 + r() * 0.24), 0.17, pick(inks, r), x + i * 0.054, y, z, i === n - 1 && k > 0.6 ? { rz: 0.16 } : undefined);
        step = n * 0.054 + 0.05; break;
      }
      case 'plates': b.cyl(0.13, 0.13, 0.02, k > 0.5 ? CREAM : shade(st.accent, 0.2), x + 0.07, y + 0.02, z - 0.05, { seg: 12, rx: 1.35 }); b.cyl(0.06, 0.04, 0.09, pick(CLAY, r), x + 0.2, y, z + 0.03, { seg: 8 }); step = 0.3; break;
      case 'cups': b.cyl(0.055, 0.04, 0.1, pick([CREAM, st.accent, st.paint], r), x, y, z, { seg: 8 }); if (k > 0.5) b.cyl(0.055, 0.04, 0.1, CREAM, x, y + 0.1, z, { seg: 8 }); step = 0.14; break;
      case 'pans': b.cyl(0.11, 0.09, 0.13, k > 0.5 ? 0xb96b3f : IRON, x + 0.06, y, z, { seg: 10 }); b.box(0.2, 0.025, 0.035, IRON, x + 0.2, y + 0.09, z); step = 0.36; break;
      case 'loaves': b.sphere(0.1, pick([0xc98a46, 0xb5732f, 0xdba65e], r), x + 0.06, y + 0.07, z, { sx: 1.25, sy: 0.72, seg: 8, rings: 5 }); step = 0.26; break;
      case 'tubs': b.cyl(0.085, 0.07, 0.15, pick([0xf1b7bb, 0xf6e2b2, 0xa9d5c3, 0xb98b6a, st.paint], r), x + 0.02, y, z, { seg: 10 }); b.cyl(0.09, 0.09, 0.025, CREAM, x + 0.02, y + 0.15, z, { seg: 10 }); step = 0.21; break;
      case 'boxes': case 'parcels': {
        const s = 0.15 + k * 0.12;
        b.box(s, s * 0.85, 0.2, kind === 'parcels' ? pick([0xb98a57, 0xa8794a, 0xc79b66], r) : pick(inks, r), x + s / 2 - 0.05, y, z, { r: 0.01 });
        b.box(0.028, s * 0.85 + 0.008, 0.206, kind === 'parcels' ? PAPER : BRASS, x + s / 2 - 0.05, y, z); step = s + 0.05; break;
      }
      case 'cloth': for (let i = 0; i < 3; i++) b.box(0.24, 0.055, 0.2, pick(inks, r), x + 0.08, y + i * 0.058, z, { r: 0.02 }); step = 0.3; break;
      case 'shoes': for (const d of [-0.05, 0.05]) { b.box(0.07, 0.06, 0.2, st.paint, x + 0.07 + d, y, z, { r: 0.02 }); b.box(0.06, 0.07, 0.08, st.paint, x + 0.07 + d, y + 0.05, z - 0.06, { r: 0.02 }); } step = 0.3; break;
      case 'tools': b.box(0.035, h * 0.66, 0.035, st.wood, x, y, z); b.box(0.14, 0.055, 0.05, 0x7f8784, x, y + h * 0.62, z); step = 0.2; break;
      case 'records': b.cyl(0.13, 0.13, 0.05, 0x8f938e, x + 0.08, y + 0.02, z, { seg: 12, rx: 1.45 }); b.cyl(0.045, 0.045, 0.055, st.accent, x + 0.08, y + 0.1, z + 0.02, { seg: 8, rx: 1.45 }); step = 0.3; break;
      case 'trophies': b.cyl(0.035, 0.06, 0.07, st.beam, x, y, z, { seg: 8 }); b.cyl(0.075, 0.025, 0.16, BRASS, x, y + 0.07, z, { seg: 8 }); step = 0.24; break;
      case 'toys': b.sphere(0.075, pick(inks, r), x, y + 0.075, z, { seg: 7, rings: 5 }); b.sphere(0.055, shade(pick(inks, r), 0.15), x, y + 0.18, z, { seg: 7, rings: 5 }); step = 0.2; break;
      case 'gadgets': b.box(0.24, 0.17, 0.14, k > 0.5 ? st.wood : st.paint, x + 0.08, y, z, { r: 0.02 }); b.cyl(0.05, 0.05, 0.02, BRASS, x + 0.03, y + 0.08, z + 0.07, { seg: 8, rx: 1.57 }); b.box(0.07, 0.08, 0.02, CREAM, x + 0.14, y + 0.045, z + 0.07); step = 0.33; break;
      case 'keys': b.box(0.16, 0.2, 0.12, st.wood, x + 0.03, y, z); b.torus(0.03, 0.009, BRASS, x + 0.03, y + 0.14, z + 0.07, { seg: 8 }); b.box(0.016, 0.07, 0.012, BRASS, x + 0.03, y + 0.04, z + 0.07); step = 0.19; break;
      case 'globes': b.cyl(0.03, 0.07, 0.06, st.beam, x + 0.04, y, z, { seg: 8 }); b.sphere(0.1, k > 0.5 ? 0x5f93a0 : 0xc9a868, x + 0.04, y + 0.17, z, { seg: 9, rings: 6 }); step = 0.3; break;
      case 'plants': pot(b.push(x + 0.05, y, z, 0, 0.42), pick(CLAY, r), r); b.pop(); step = 0.32; break;
    }
    x += step + r() * 0.06;
  }
}

/** A plant in a clay pot, about 0.9 m tall. */
export function pot(b: Builder, clay: number, r: Rand) {
  b.cyl(0.2, 0.14, 0.32, clay, 0, 0, 0, { seg: 9 }); b.cyl(0.225, 0.225, 0.06, shade(clay, 0.08), 0, 0.3, 0, { seg: 9 });
  const n = 5;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28 + r(), lean = 0.12 + r() * 0.08;
    b.sphere(0.17, pick(GREENS, r), Math.sin(a) * lean, 0.55 + r() * 0.16, Math.cos(a) * lean, { sy: 1.5, seg: 6, rings: 4 });
  }
  b.sphere(0.16, GREENS[1], 0, 0.86, 0, { sy: 1.3, seg: 6, rings: 4 });
}
/** Trailing leaves from a basket or a shelf, hanging down from y. */
export function trail(b: Builder, x: number, y: number, z: number, r: Rand, long = 0.6) {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const a = i * 1.57 + 0.4;
    if (!j) b.cyl(0.007, 0.005, long * 0.8, 0x5d7440, x + Math.sin(a) * 0.112, y - long * 0.78, z + Math.cos(a) * 0.08, { seg: 4 });
    b.sphere(0.075 - j * 0.009, GREENS[(i + j) % 4], x + Math.sin(a) * (0.1 + j * 0.012), y - j * long / 4 * (0.6 + r() * 0.5), z + Math.cos(a) * 0.08, { seg: 5, rings: 3 });
  }
  b.sphere(0.15, GREENS[0], x, y + 0.08, z, { sy: 0.7, seg: 7, rings: 4 });
}
/** A little painted board with a word on it. */
export function board(b: Builder, text: string, x: number, y: number, z: number, st: RoomStyle, w = 0.72, h = 0.17) {
  b.box(w, h, 0.03, st.beam, x, y, z); b.box(w - 0.04, h - 0.04, 0.012, st.paint, x, y + 0.02, z + 0.02);
  if (text) b.custom(flatLetters(text, w * 0.8, h * 0.44), CREAM, x, y + h / 2, z + 0.032);
}
/** A framed picture `w` by `h`: hills, a sea or a still life. Its back is at z. */
export function picture(b: Builder, w: number, h: number, x: number, y: number, z: number, st: RoomStyle, r: Rand) {
  b.box(w, h, 0.035, st.beam, x, y, z + 0.018); b.box(w - 0.07, h - 0.07, 0.01, PAPER, x, y + 0.035, z + 0.038);
  const iw = w - 0.15, ih = h - 0.15, y0 = y + 0.075, k = r();
  b.box(iw, ih, 0.008, k > 0.5 ? 0xe9c98e : 0xa9c6c6, x, y0, z + 0.045);
  if (k > 0.3) { b.box(iw, ih * 0.42, 0.006, k > 0.7 ? 0x5f8790 : 0x7f9260, x, y0, z + 0.05); b.cyl(ih * 0.13, ih * 0.13, 0.006, 0xe08a4a, x + iw * (r() - 0.5) * 0.5, y0 + ih * 0.55, z + 0.054, { rx: Math.PI / 2, seg: 10 }); }
  else { b.cyl(ih * 0.2, ih * 0.14, ih * 0.4, st.paint, x, y0 + 0.02, z + 0.052, { sz: 0.05, seg: 8 }); b.sphere(ih * 0.22, st.accent, x, y0 + ih * 0.6, z + 0.054, { sz: 0.05, seg: 8, rings: 5 }); }
}
/** A shelf on brackets with goods on it, its back at z 0. */
export function shelf(b: Builder, w: number, y: number, kind: Goods, st: RoomStyle, r: Rand, rows = 1) {
  for (let i = 0; i < rows; i++) {
    const at = y + i * 0.48;
    b.box(w, 0.045, 0.27, st.wood, 0, at, 0.15);
    for (const s of [-1, 1]) { b.box(0.045, 0.2, 0.045, st.beam, s * (w / 2 - 0.12), at - 0.2, 0.04); b.box(0.04, 0.045, 0.2, st.beam, s * (w / 2 - 0.12), at - 0.045, 0.12); }
    goods(b, kind, w - 0.08, at + 0.045, 0.15, st, r);
  }
}

/** How far each floor piece reaches: half its width, and its depth from the wall. */
export const REACH: Record<Piece, [number, number]> = { dresser: [0.68, 0.48], plant: [0.3, 0.56], barrel: [0.33, 0.62], sacks: [0.55, 0.6], crate: [0.5, 0.58], bench: [0.72, 0.5], armchair: [0.46, 0.84], stove: [0.4, 0.7], trunk: [0.52, 0.55], ladder: [0.35, 0.5], tyres: [0.42, 0.72], bin: [0.24, 0.5], mirror: [0.42, 0.5], clock: [0.28, 0.4], cabinet: [0.55, 0.45], logs: [0.62, 0.48] };
/** Something standing on the floor with its back to the wall at z 0. */
export function piece(b: Builder, kind: Piece, st: RoomStyle, r: Rand) {
  const { wood, beam, paint, accent } = st;
  switch (kind) {
    case 'dresser':
      b.box(1.3, 0.78, 0.42, paint, 0, 0.06, 0.23, { r: 0.015 }); b.box(1.36, 0.05, 0.47, wood, 0, 0.84, 0.235); b.box(1.24, 0.07, 0.36, beam, 0, 0, 0.22);
      for (const s of [-1, 1]) { b.box(0.56, 0.58, 0.02, shade(paint, 0.09), s * 0.31, 0.15, 0.445); b.sphere(0.024, BRASS, s * 0.08, 0.46, 0.468, { seg: 6, rings: 4 }); b.box(0.045, 0.66, 0.24, wood, s * 0.63, 0.89, 0.14); }
      b.box(1.3, 0.04, 0.24, wood, 0, 1.18, 0.14); b.box(1.36, 0.05, 0.28, wood, 0, 1.55, 0.15); b.box(1.22, 0.62, 0.02, shade(paint, 0.09), 0, 0.9, 0.035);
      goods(b, st.goods[0], 1.16, 0.89, 0.16, st, r, 0.27); goods(b, st.goods[1], 1.16, 1.22, 0.16, st, r, 0.3); break;
    case 'plant': b.push(0, 0, 0.3, 0, 1.25); pot(b, pick(CLAY, r), r); b.pop(); break;
    case 'barrel': b.cyl(0.24, 0.24, 0.12, beam, 0, 0, 0.32, { seg: 12 }); b.cyl(0.3, 0.25, 0.34, wood, 0, 0.08, 0.32, { seg: 12 }); b.cyl(0.25, 0.3, 0.34, shade(wood, -0.04), 0, 0.42, 0.32, { seg: 12 });
      for (const y of [0.16, 0.58]) b.cyl(0.29, 0.29, 0.045, IRON, 0, y, 0.32, { seg: 12 }); b.cyl(0.23, 0.23, 0.02, shade(wood, 0.1), 0, 0.755, 0.32, { seg: 12 });
      for (let i = 0; i < 6; i++) b.sphere(0.075, i % 2 ? accent : pick(CLAY, r), Math.sin(i) * 0.13, 0.8, 0.32 + Math.cos(i * 1.7) * 0.12, { seg: 6, rings: 4 }); break;
    case 'sacks': for (const [x, z, h] of [[-0.26, 0.3, 0.5], [0.24, 0.27, 0.58], [0.02, 0.42, 0.36]] as const) { b.sphere(0.25, 0xc9a873, x, h * 0.45, z, { sy: h * 2, sz: 0.8, seg: 8, rings: 6 }); b.cyl(0.15, 0.18, 0.09, 0xb8955f, x, h * 0.84, z, { seg: 8 }); b.sphere(0.13, st.goods[0] === 'loaves' ? CREAM : 0x5a3522, x, h * 0.89, z, { sy: 0.5, seg: 7, rings: 4 }); } break;
    case 'crate': for (const [x, y, z] of [[-0.24, 0, 0.27], [0.25, 0, 0.29], [0.02, 0.36, 0.26]] as const) {
      b.box(0.44, 0.05, 0.4, wood, x, y, z); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { b.box(0.46, 0.12, 0.025, i ? wood : shade(wood, -0.05), x, y + 0.03 + i * 0.15, z + s * 0.2); b.box(0.025, 0.12, 0.38, wood, x + s * 0.22, y + 0.03 + i * 0.15, z); }
      b.box(0.42, 0.19, 0.37, 0xb79a61, x, y + 0.05, z, { r: 0.02 });
      for (let i = 0; i < 6; i++) b.sphere(0.075, i % 3 ? accent : GREENS[1], x + (i % 3 - 1) * 0.13, y + 0.29, z + (i > 2 ? 0.08 : -0.08), { seg: 6, rings: 4 });
    } break;
    case 'bench': b.box(1.4, 0.07, 0.42, wood, 0, 0.4, 0.27, { r: 0.015 }); b.box(1.34, 0.08, 0.36, paint, 0, 0.47, 0.28, { r: 0.03 }); for (const s of [-1, 1]) { b.box(0.08, 0.4, 0.38, beam, s * 0.6, 0, 0.27); b.box(0.36, 0.28, 0.12, s > 0 ? accent : CREAM, s * 0.42, 0.55, 0.14, { rx: -0.2, r: 0.04 }); } b.box(1.4, 0.36, 0.05, wood, 0, 0.56, 0.06); break;
    case 'armchair': b.box(0.76, 0.24, 0.66, paint, 0, 0.16, 0.42, { r: 0.07 }); b.box(0.76, 0.62, 0.2, paint, 0, 0.36, 0.15, { r: 0.08, rx: -0.1 }); for (const s of [-1, 1]) { b.box(0.16, 0.26, 0.6, shade(paint, 0.05), s * 0.36, 0.36, 0.42, { r: 0.06 }); b.cyl(0.03, 0.02, 0.17, beam, s * 0.3, 0, 0.66, { seg: 6 }); b.cyl(0.03, 0.02, 0.17, beam, s * 0.3, 0, 0.16, { seg: 6 }); } b.box(0.34, 0.3, 0.12, accent, 0.04, 0.42, 0.3, { rx: -0.25, r: 0.05 }); break;
    case 'stove': b.cyl(0.29, 0.31, 0.78, IRON, 0, 0.14, 0.38, { seg: 12 }); b.cyl(0.33, 0.33, 0.05, 0x47463f, 0, 0.92, 0.38, { seg: 12 }); b.box(0.26, 0.24, 0.04, 0xe88a3c, 0, 0.34, 0.68); b.cyl(0.07, 0.07, 0.62, IRON, 0, 0.96, 0.26, { seg: 8 }); for (const s of [-1, 1]) b.box(0.06, 0.15, 0.06, IRON, s * 0.2, 0, 0.55); b.cyl(0.1, 0.12, 0.14, 0xb96b3f, 0.1, 0.97, 0.45, { seg: 9 }); break;
    case 'trunk': for (const [w, h, y, c] of [[0.96, 0.36, 0, paint], [0.76, 0.3, 0.37, 0x9b5f36], [0.52, 0.22, 0.68, accent]] as const) { b.box(w, h, 0.44, c, 0, y, 0.27, { r: 0.03 }); for (const s of [-1, 1]) b.box(0.05, h + 0.01, 0.455, st.beam, s * w * 0.3, y, 0.27); b.box(0.09, 0.06, 0.02, BRASS, 0, y + h * 0.55, 0.495); } break;
    case 'ladder': for (const s of [-1, 1]) b.box(0.05, 1.6, 0.06, wood, s * 0.24, 0, 0.24, { rx: -0.2 }); for (let i = 0; i < 5; i++) b.box(0.44, 0.04, 0.05, shade(wood, 0.08), 0, 0.24 + i * 0.29, 0.35 - i * 0.058); break;
    case 'tyres': for (let i = 0; i < 3; i++) { b.torus(0.25, 0.1, 0x35332e, 0, 0.1 + i * 0.2, 0.38, { rx: Math.PI / 2, seg: 12 }); } b.torus(0.25, 0.1, 0x3d3a33, 0.03, 0.86, 0.18, { rx: -0.2, seg: 12 }); break;
    case 'bin': b.cyl(0.2, 0.16, 0.5, st.beam, 0, 0, 0.27, { seg: 10 }); b.cyl(0.215, 0.215, 0.04, BRASS, 0, 0.48, 0.27, { seg: 10 }); for (let i = 0; i < 3; i++) b.cyl(0.035, 0.035, 0.42, [paint, accent, CREAM][i], (i - 1) * 0.08, 0.42, 0.27, { seg: 7, rz: (1 - i) * 0.12 }); break;
    case 'mirror': b.box(0.78, 1.56, 0.06, wood, 0, 0.04, 0.17, { rx: -0.08, r: 0.02 }); b.box(0.62, 1.38, 0.02, 0xb9cfcd, 0, 0.13, 0.2, { rx: -0.08 }); for (const s of [-1, 1]) b.box(0.07, 0.07, 0.44, beam, s * 0.32, 0, 0.24); break;
    case 'clock': b.box(0.46, 0.3, 0.32, wood, 0, 0, 0.19); b.box(0.34, 0.82, 0.25, wood, 0, 0.3, 0.17); b.box(0.46, 0.44, 0.31, wood, 0, 1.12, 0.18, { r: 0.03 }); b.box(0.2, 0.56, 0.02, 0x3a3128, 0, 0.44, 0.3); b.cyl(0.055, 0.055, 0.02, BRASS, 0, 0.62, 0.32, { rx: Math.PI / 2, seg: 10 }); b.cyl(0.16, 0.16, 0.02, CREAM, 0, 1.34, 0.335, { rx: Math.PI / 2, seg: 14 }); b.box(0.018, 0.12, 0.012, IRON, 0, 1.34, 0.355); b.box(0.09, 0.018, 0.012, IRON, 0.035, 1.335, 0.356); break;
    case 'cabinet': b.box(1.06, 1.5, 0.38, wood, 0, 0.04, 0.21, { r: 0.015 }); b.box(1.12, 0.07, 0.44, beam, 0, 1.52, 0.22); b.box(0.94, 1.34, 0.02, 0x3f362b, 0, 0.12, 0.392);
      for (let i = 0; i < 3; i++) { b.box(0.94, 0.03, 0.14, shade(wood, 0.12), 0, 0.14 + i * 0.45, 0.36); goods(b, st.goods[i % 2], 0.86, 0.17 + i * 0.45, 0.37, st, r, 0.34); } break;
    case 'logs': for (let row = 0; row < 4; row++) for (let i = 0; i < 6 - (row % 2); i++) { b.cyl(0.09, 0.09, 0.4, i % 2 ? beam : shade(beam, 0.1), -0.45 + i * 0.18 + (row % 2) * 0.09, 0.09 + row * 0.16 - 0.2, 0.25, { rx: Math.PI / 2, seg: 7 }); } for (const s of [-1, 1]) b.box(0.06, 0.86, 0.4, wood, s * 0.59, 0, 0.25); break;
  }
}

/** A shaded lamp hanging on a cord from y `top`; returns the height of its bulb. */
export function pendant(b: Builder, x: number, z: number, top: number, y: number, color: number) {
  b.cyl(0.012, 0.012, top - y - 0.16, IRON, x, y + 0.16, z, { seg: 5 }); b.cyl(0.05, 0.2, 0.17, color, x, y, z, { seg: 12 }); b.cyl(0.205, 0.205, 0.018, BRASS, x, y - 0.012, z, { seg: 12 });
  return y;
}
/** A carriage lantern on an arm, its back plate at z. */
export function lantern(b: Builder, x: number, y: number, z: number) {
  b.box(0.1, 0.24, 0.03, IRON, x, y, z + 0.015); b.box(0.03, 0.03, 0.18, IRON, x, y + 0.2, z + 0.1); b.box(0.15, 0.03, 0.15, IRON, x, y - 0.02, z + 0.2); b.cone(0.13, 0.1, IRON, x, y + 0.19, z + 0.2, { seg: 4, ry: Math.PI / 4 });
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.box(0.014, 0.2, 0.014, IRON, x + s * 0.06, y, z + 0.2 + t * 0.06);
}
