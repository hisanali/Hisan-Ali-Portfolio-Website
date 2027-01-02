// What people build round their houses: fences and gates, paths and drives, garages, and everything
// that ends up on the grass behind. Each is drawn once and shared by every garden that has one.
// Runs (fences, paths, drives) lie along local x; everything else faces local +z. Ground is 0.

import type { DeedName } from '../gfx/people/deeds';
import * as THREE from 'three';
import { Builder, crafted, shade } from '../gfx/builder';
import { shorthand } from '../gfx/finish';
import { carGeometry } from '../gfx/models';
import { styleGeometry, type CarStyle } from '../gfx/car-styles';
import { tree } from '../gfx/trees';
import { Lean } from './lean';
import type { Flock, Kind } from './flock';
import { gable } from './buildings';
import { Skin, festoon, texture } from './details';
import { loosen, washing } from './furniture';

const WOOD = 0x8f6242, DARK = 0x5f4231, PALE = 0xb98f62, WHITE = 0xefe6d2, IRON = 0x35494a, STONE = 0x9c9484, SLAB = 0xb9ab93, SOIL = 0x5a4334, WATER = 0x4b9fab;
const GREEN = [0x5c8a4b, 0x76a058, 0x4f7a41], PETAL = [0xe2694f, 0xf2c25e, 0xd9798a, 0xf0e6d2, 0x9a7fb8];

export type FenceKind = 'picket' | 'drystone' | 'rail' | 'railings' | 'brickwall' | 'rope' | 'boards' | 'hedge';
/** Length of one piece, and how thick it is to walk into. */
export const FENCES: Record<FenceKind, { l: number; thick: number }> = {
  picket: { l: 1.6, thick: 0.08 }, drystone: { l: 1.8, thick: 0.24 }, rail: { l: 2.4, thick: 0.08 }, railings: { l: 2, thick: 0.14 },
  brickwall: { l: 2, thick: 0.16 }, rope: { l: 2, thick: 0.07 }, boards: { l: 2, thick: 0.07 }, hedge: { l: 2.3, thick: 0.32 },
};
const FENCE: Record<Exclude<FenceKind, 'hedge'>, (b: Builder) => void> = {
  picket: b => {
    for (const y of [0.28, 0.68]) b.box(1.6, 0.075, 0.04, WHITE, 0, y, -0.03);
    for (let i = 0; i < 8; i++) { const h = 0.88 + 0.05 * Math.sin(i * 2.3), x = -0.7 + i * 0.2; b.box(0.105, h + 0.3, 0.035, shade(WHITE, i % 3 ? 0 : -0.05), x, -0.3, 0.012); b.cone(0.072, 0.1, WHITE, x, h, 0.012, { seg: 4, ry: Math.PI / 4, sz: 0.35 }); }
    for (const s of [-1, 1]) b.box(0.06, 1.42, 0.12, WHITE, s * 0.77, -0.5, -0.02);
  },
  drystone: b => {
    b.box(1.82, 0.96, 0.32, shade(STONE, -0.22), 0, -0.5, 0);
    for (let row = 0; row < 2; row++) for (let i = 0, x = -0.9; x < 0.86; i++) {
      const w = Math.min(0.9 - x, 0.26 + 0.17 * Math.abs(Math.sin(i * 4.1 + row * 2))), h = 0.24 + 0.05 * Math.sin(i * 3 + row);
      b.box(w - 0.02, h, 0.44 + 0.05 * Math.sin(i * 5 + row), shade([STONE, 0xa89f8c, 0x8a8679][(i + row) % 3], 0.05 * Math.sin(i * 9)), x + w / 2, row * 0.23 - 0.06, 0, { r: 0.05, rz: 0.04 * Math.sin(i * 7 + row) }); x += w;
    }
    for (let i = 0; i < 7; i++) b.box(0.19, 0.24, 0.42, shade([0xa89f8c, STONE][i % 2], 0.04), -0.78 + i * 0.26, 0.42, 0, { r: 0.05, rz: 0.12 * Math.sin(i * 3.7) });
  },
  rail: b => {
    for (const [i, y] of [0.22, 0.56, 0.88].entries()) b.box(2.44, 0.11, 0.075, shade(PALE, -0.06 * i), 0, y, i % 2 ? 0.03 : -0.03, { rz: 0.012 * (i - 1), r: 0.02 });
    for (const s of [-1, 1]) b.box(0.14, 1.65, 0.14, shade(PALE, -0.16), s * 1.13, -0.5, 0, { r: 0.03 });
  },
  railings: b => {
    b.box(2.01, 0.82, 0.3, 0xb0a48e, 0, -0.5, 0, { r: 0.03 }); b.box(2.01, 0.07, 0.36, SLAB, 0, 0.3, 0);
    for (let i = 0; i < 11; i++) { const x = -0.91 + i * 0.182; b.box(0.028, 0.7, 0.028, IRON, x, 0.36, 0); b.cone(0.034, 0.1, IRON, x, 1.06, 0, { seg: 4 }); }
    for (const y of [0.46, 0.94]) b.box(2, 0.04, 0.045, IRON, 0, y, 0);
  },
  brickwall: b => {
    b.box(2.01, 1.12, 0.26, 0xa85f48, 0, -0.5, 0); b.box(2.01, 0.09, 0.38, SLAB, 0, 0.62, 0, { r: 0.02 });
    for (let i = 0; i < 6; i++) b.sphere(0.13 + 0.03 * (i % 3), GREEN[i % 3], -0.85 + i * 0.33, 0.76, 0.02, { seg: 6, rings: 4 });
    for (let i = 0; i < 4; i++) b.sphere(0.06, PETAL[i], -0.7 + i * 0.45, 0.88, 0.07, { seg: 5, rings: 4 });
  },
  rope: b => {
    for (const s of [-1, 1]) { b.cyl(0.07, 0.09, 1.4, shade(PALE, 0.08), s * 0.94, -0.5, 0, { seg: 7 }); b.cyl(0.075, 0.075, 0.05, WHITE, s * 0.94, 0.86, 0, { seg: 7 }); }
    for (const [y, drop] of [[0.72, 0.13], [0.42, 0.1]]) for (let i = 0; i < 6; i++) {
      const u = (i + 0.5) / 6, slope = drop * 4 * (2 * u - 1) / 1.88; b.box(0.325, 0.035, 0.035, 0xd8c396, (u - 0.5) * 1.88, y - drop * 4 * u * (1 - u), 0, { rz: Math.atan(slope) });
    }
  },
  boards: b => {
    for (let i = 0; i < 9; i++) b.box(0.21, 1.95 + 0.04 * Math.sin(i * 5), 0.035, shade(WOOD, [0, -0.07, 0.06][(i * 2) % 3]), -0.88 + i * 0.22, -0.5, i % 2 ? 0.02 : 0);
    for (const y of [0.3, 1.1]) b.box(2, 0.09, 0.05, DARK, 0, y, -0.045); for (const s of [-1, 1]) b.box(0.1, 2.06, 0.1, DARK, s * 0.95, -0.5, -0.05);
    b.box(2.01, 0.05, 0.12, shade(WOOD, -0.14), 0, 1.48, 0);
  },
};
const FAR: Partial<Record<FenceKind, [number, number, number]>> = { picket: [WHITE, 0.86, 0.05], drystone: [STONE, 0.6, 0.42], rail: [PALE, 0.86, 0.06], railings: [0x6d7770, 0.9, 0.1], brickwall: [0xa85f48, 0.7, 0.26], boards: [WOOD, 1.45, 0.05] };

/** Pieces of a path or drive: how long one is, and how wide. */
export const PATHS = { flags: { l: 0.9, w: 1.05 }, setts: { l: 1, w: 1.1 }, boardwalk: { l: 1, w: 1.15 }, gravel: { l: 1.4, w: 2.5 }, tracks: { l: 1.4, w: 2.5 }, brickdrive: { l: 1.4, w: 2.5 } } as const;
export type PathKind = keyof typeof PATHS;
const PATH: Record<PathKind, (b: Builder) => void> = {
  flags: b => { for (const [x, z, w, d, k] of [[-0.21, -0.2, 0.46, 0.56, 0], [0.24, -0.26, 0.4, 0.44, 1], [-0.24, 0.3, 0.38, 0.4, 1], [0.2, 0.24, 0.46, 0.5, 2]]) b.box(w, 0.3, d, shade(SLAB, [0, -0.08, 0.06][k]), x, -0.25, z, { r: 0.03, ry: 0.07 * (k - 1) }); },
  setts: b => { b.box(1.01, 0.28, 1.1, 0x9a6a55, 0, -0.25, 0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) b.box(0.24, 0.02, 0.25, [0xa87560, 0x8c5c4a][j % 2], -0.375 + i * 0.25, 0.03, -0.39 + j * 0.26); for (const s of [-1, 1]) b.box(1.01, 0.32, 0.1, SLAB, 0, -0.25, s * 0.56); },
  boardwalk: b => { for (let i = 0; i < 5; i++) b.box(0.175, 0.07, 1.12 + 0.05 * Math.sin(i * 4), shade(PALE, [0, -0.07, 0.05][i % 3]), -0.4 + i * 0.2, 0.0, 0.02 * Math.sin(i * 3), { r: 0.015 }); for (const s of [-1, 1]) b.box(1, 0.3, 0.1, DARK, 0, -0.3, s * 0.4); },
  gravel: b => { b.box(1.42, 0.28, 2.42, 0xc9b591, 0, -0.24, 0); for (const s of [-1, 1]) b.box(1.41, 0.34, 0.12, STONE, 0, -0.26, s * 1.26); for (let i = 0; i < 9; i++) b.box(0.12, 0.012, 0.1, [0xdccbaa, 0xb29f7e][i % 2], Math.sin(i * 7.1) * 0.6, 0.04, Math.sin(i * 3.3) * 1.05, { ry: i }); },
  tracks: b => { for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.68, 0.28, 0.66, shade(0xb8b1a2, s * q * 0.03), q * 0.35, -0.24, s * 0.72, { r: 0.02 }); },
  brickdrive: b => { b.box(1.41, 0.28, 2.4, 0xa56a54, 0, -0.24, 0); for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) b.box(0.26, 0.015, 0.31, [0xb57a62, 0x945c49][i % 2], -0.56 + i * 0.28, 0.04, -1.02 + j * 0.34); for (const s of [-1, 1]) b.box(1.41, 0.33, 0.12, SLAB, 0, -0.25, s * 1.25); },
};

const canes = (b: Builder, x: number, z: number, fruit: number) => { b.box(0.035, 1.1, 0.035, PALE, x, 0.3, z); for (let i = 0; i < 3; i++) b.sphere(0.15, GREEN[i], x + 0.05 * (i - 1), 0.55 + i * 0.26, z, { seg: 6, rings: 4 }); for (let i = 0; i < 3; i++) b.sphere(0.05, fruit, x + 0.12 * (i - 1), 0.6 + i * 0.2, z + 0.13, { seg: 5, rings: 4 }); };
const chair = (b: Builder, x: number, z: number, ry: number, c: number) => { b.push(x, 0, z, ry); b.box(0.46, 0.06, 0.44, c, 0, 0.42, 0, { r: 0.02 }); b.box(0.46, 0.5, 0.05, c, 0, 0.48, -0.22, { rx: -0.12, r: 0.02 }); for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.045, 0.75, 0.045, DARK, s * 0.19, -0.3, q * 0.18); b.pop(); };
const hen = (b: Builder, x: number, z: number, ry: number, c: number) => { b.push(x, 0, z, ry); b.sphere(0.12, c, 0, 0.19, 0, { seg: 7, rings: 5, sz: 1.35 }); b.cone(0.08, 0.16, shade(c, -0.15), 0, 0.24, -0.16, { seg: 5, rx: -0.9 }); b.sphere(0.065, c, 0, 0.34, 0.13, { seg: 6, rings: 5 }); b.sphere(0.028, 0xc9402f, 0, 0.41, 0.13, { seg: 5, rings: 4 }); b.cone(0.022, 0.05, 0xe8a93c, 0, 0.32, 0.18, { seg: 4, rx: Math.PI / 2 }); for (const s of [-1, 1]) b.box(0.015, 0.1, 0.015, 0xe8a93c, s * 0.04, 0, 0); b.pop(); };

/** Somebody who belongs with it: where they are and what they are doing. */
export interface Role { u: number; v: number; y?: number; ry: number; doing: 'sit' | 'tend' | 'water' | 'jump' | 'swim' | 'stand' | 'grill'; seat?: number; recline?: boolean; deed?: DeedName; at?: readonly [number, number, number] }
export interface Feature {
  hw: number; hd: number;
  /** How far the ground may fall across it. Things on a deck or legs forgive more than things on grass. */
  fall: number;
  /** It is set level with the highest ground under it, on posts, instead of resting on the grass. */
  deck?: boolean;
  /** Where nobody can walk, in its own metres: x, z, half width, half depth. Left out, all of it. */
  solid?: [number, number, number, number][];
  roles?: Role[]; light?: [number, number, number];
  build: (b: Builder, lit: Builder) => void;
}
export const FEATURES = {
  pool: { hw: 3.3, hd: 2.3, fall: 1.3, deck: true, light: [0, 0.4, 0], roles: [{ u: -0.7, v: -0.2, y: -0.32, ry: 0.6, doing: 'swim' }, { u: 2.62, v: -0.55, ry: -1.57, doing: 'sit', seat: 0.38, recline: true }],
    build: (b, lit) => {
      b.box(6.4, 1.6, 0.9, SLAB, 0, -1.6, 1.75, { r: 0.02 }); b.box(6.4, 1.6, 0.6, SLAB, 0, -1.6, -1.9, { r: 0.02 }); b.box(0.5, 1.6, 2.9, SLAB, -2.95, -1.6, -0.15); b.box(1.7, 1.6, 2.9, shade(SLAB, -0.05), 2.35, -1.6, -0.15);
      b.box(4.2, 0.1, 2.9, 0x2f7f92, -0.6, -1.1, -0.15); b.box(4.2, 0.04, 2.9, WATER, -0.6, -0.16, -0.15); for (let i = 0; i < 7; i++) b.box(0.5, 0.008, 0.05, 0x9fd6d6, -2.3 + i * 0.58, -0.119, -0.15 + Math.sin(i * 2.4) * 1.1, { ry: 0.3 * Math.sin(i) });
      lit.box(4.1, 0.01, 2.8, 0x6fd0d4, -0.6, -0.11, -0.15);
      for (const q of [-1, 1]) { b.torus(0.18, 0.025, 0xd7dcd8, -0.6 + q * 0.24, 0.42, -1.55, { ry: Math.PI / 2, seg: 10, rings: 5 }); b.box(0.04, 0.8, 0.04, 0xd7dcd8, -0.6 + q * 0.24, -0.4, -1.42); }
      for (const z of [-0.55, 0.65]) { b.box(1.5, 0.1, 0.56, WHITE, 2.45, 0.24, z, { r: 0.03 }); b.box(0.62, 0.09, 0.56, WHITE, 2.95, 0.36, z, { rz: 0.6, r: 0.03 }); b.box(1.3, 0.05, 0.4, z < 0 ? 0xd98a72 : 0x86a7b0, 2.4, 0.33, z, { r: 0.02 }); for (const q of [-1, 1]) b.box(0.05, 0.26, 0.46, PALE, 2.45 + q * 0.6, 0, z); }
      b.torus(0.3, 0.1, 0xe2694f, -1.9, -0.06, 0.6, { rx: Math.PI / 2, seg: 12, rings: 6 });
    } },
  patio: { hw: 1.9, hd: 1.7, fall: 0.8, deck: true, light: [0, 1.6, 0], solid: [[0, 0, 0.75, 0.75], [-1.45, -1.2, 0.4, 0.32]], roles: [{ u: -0.95, v: 0.1, ry: 1.57, doing: 'sit', seat: 0.51 }, { u: 0.95, v: 0.1, ry: -1.57, doing: 'sit', seat: 0.51 }, { u: -1.4, v: -0.55, ry: Math.PI, doing: 'grill' }],
    build: (b, lit) => {
      b.box(3.8, 1.1, 3.4, 0xa8764f, 0, -1.1, 0); for (let i = 0; i < 12; i++) b.box(0.3, 0.05, 3.42, shade(0xb07f57, [0, -0.06, 0.05][i % 3]), -1.74 + i * 0.316, 0, 0);
      b.cyl(0.62, 0.62, 0.06, WHITE, 0, 0.76, 0, { seg: 14 }); b.cyl(0.06, 0.06, 2.3, PALE, 0, 0.05, 0, { seg: 7 }); b.cyl(0.3, 0.34, 0.1, STONE, 0, 0.05, 0, { seg: 10 });
      b.cone(1.35, 0.5, 0xd9774f, 0, 2.18, 0, { seg: 8 }); b.cone(0.72, 0.28, WHITE, 0, 2.42, 0, { seg: 8 }); chair(b, -0.95, 0.1, Math.PI / 2, 0x3f6b62); chair(b, 0.95, 0.1, -Math.PI / 2, 0x3f6b62);
      b.cyl(0.13, 0.13, 0.05, 0x86a7b0, -0.3, 0.82, 0.12, { seg: 9 }); b.cyl(0.13, 0.13, 0.05, 0x86a7b0, 0.3, 0.82, -0.05, { seg: 9 }); b.lathe([[0.06, 0.82], [0.09, 0.92], [0.05, 1.04]], 0xe6c36c, 0.05, 0, 0.32, { seg: 7 });
      b.cyl(0.3, 0.2, 0.24, 0x2f3636, -1.45, 0.72, -1.2, { seg: 12 }); b.sphere(0.3, 0x9f4336, -1.45, 0.98, -1.34, { seg: 10, rings: 6, sy: 0.7 }); for (let i = 0; i < 3; i++) b.box(0.03, 0.8, 0.03, IRON, -1.45 + 0.2 * Math.cos(i * 2.1), 0.04, -1.2 + 0.2 * Math.sin(i * 2.1)); lit.cyl(0.24, 0.24, 0.02, 0xff8a42, -1.45, 0.962, -1.18, { seg: 10 });
      lit.sphere(0.09, 0xffd48a, 0, 0.92, 0, { seg: 7, rings: 5 }); b.cyl(0.09, 0.09, 0.05, IRON, 0.02, 0.82, -0.2, { seg: 7 });
    } },
  veg: { hw: 1.9, hd: 1.5, fall: 0.5, solid: [[0, -0.75, 1.55, 0.45], [0, 0.85, 1.55, 0.45]], roles: [{ u: 0.4, v: 0.08, ry: Math.PI, doing: 'tend', deed: 'hoe' }],
    build: b => {
      for (const [z, crop] of [[-0.75, 0], [0.85, 1]]) {
        b.box(3.1, 0.62, 0.92, WOOD, 0, -0.32, z, { r: 0.02 }); b.box(2.94, 0.04, 0.76, SOIL, 0, 0.29, z);
        if (crop) for (let i = 0; i < 6; i++) { b.sphere(0.17, [0x7fae5e, 0x94b86e][i % 2], -1.2 + i * 0.48, 0.38, z + (i % 2 ? 0.13 : -0.13), { seg: 7, rings: 5, sy: 0.75 }); if (i % 2) b.cone(0.07, 0.2, 0xe0843f, -1.1 + i * 0.46, 0.3, z - 0.22, { seg: 6 }); }
        else for (let i = 0; i < 5; i++) canes(b, -1.2 + i * 0.6, z, i % 2 ? 0xd8493a : 0xe8a33a);
      }
      b.lathe([[0.1, 0], [0.13, 0.04], [0.12, 0.24], [0.08, 0.28]], 0x7f9a8c, 1.72, 0, 0.05, { seg: 9 }); b.cyl(0.02, 0.03, 0.26, 0x7f9a8c, 1.86, 0.1, 0.05, { seg: 5, rz: -0.8 });
    } },
  greenhouse: { hw: 1.35, hd: 1.75, fall: 0.6, light: [0, 1.4, 0], build: (b, lit) => {
    b.box(2.4, 0.95, 3.1, 0x9c5a4b, 0, -0.5, 0); b.box(2.5, 0.06, 3.2, WHITE, 0, 0.44, 0);
    for (const s of [-1, 1]) { b.box(0.03, 1.2, 3, 0x9fc3bd, s * 1.16, 0.5, 0); for (let i = 0; i < 5; i++) b.box(0.06, 1.24, 0.06, WHITE, s * 1.18, 0.48, -1.48 + i * 0.74); b.box(0.05, 1.42, 3.14, 0xa9cbc4, s * 0.6, 1.66 - 0.36, 0, { rz: s * 0.96 }); for (let i = 0; i < 5; i++) b.box(0.07, 1.46, 0.06, WHITE, s * 0.61, 1.31, -1.48 + i * 0.74, { rz: s * 0.96 }); }
    b.box(0.1, 0.08, 3.2, WHITE, 0, 2.42, 0); for (const q of [-1, 1]) { b.fin([[-1.16, 0], [1.16, 0], [0, 0.8]], 0.03, 0x9fc3bd, 0, 1.7, q * 1.5); b.box(2.32, 1.2, 0.03, 0x9fc3bd, 0, 0.5, q * 1.5); b.box(2.36, 0.07, 0.07, WHITE, 0, 1.68, q * 1.5); }
    b.box(0.86, 1.72, 0.05, WHITE, 0, 0, 1.54, { r: 0.02 }); b.box(0.68, 1.1, 0.03, 0xb5d3cb, 0, 0.5, 1.58); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.sphere(0.2, GREEN[i % 3], s * 0.8, 0.72, -1.2 + i * 0.6, { seg: 6, rings: 4 });
    for (const s of [-1, 1]) lit.box(0.01, 1.1, 2.9, 0xffe2a0, s * 1.185, 0.55, 0);
  } },
  shed: { hw: 1.25, hd: 1.15, fall: 0.6, build: (b, lit) => {
    b.box(2.2, 2.35, 2, 0x7f9a8c, 0, -0.5, 0, { r: 0.02 }); gable(b, 2.2, 2, 1.85, 0.7, 0.18, 0x6d5a4d, 0x7f9a8c, false);
    b.box(0.9, 1.7, 0.05, WHITE, -0.35, 0, 1.02, { r: 0.02 }); b.box(0.78, 1.58, 0.05, 0x5f7f70, -0.35, 0.03, 1.05, { r: 0.02 }); b.box(0.5, 0.5, 0.06, WHITE, 0.62, 0.95, 1.02); b.box(0.4, 0.4, 0.05, 0x5e7f86, 0.62, 1, 1.05); lit.box(0.38, 0.38, 0.02, 0xffc878, 0.62, 1.01, 1.085);
    b.box(0.06, 1.3, 0.04, PALE, 1.0, 0, 1.14, { rx: -0.12 }); b.box(0.3, 0.05, 0.05, IRON, 1.0, 0.05, 1.22); b.lathe([[0.14, 0], [0.19, 0.3], [0.17, 0.32]], 0xb4623f, 0.45, 0, 1.24, { seg: 8 }); b.sphere(0.2, GREEN[1], 0.45, 0.46, 1.24, { seg: 7, rings: 5 });
  } },
  trampoline: { hw: 1.65, hd: 1.65, fall: 0.4, roles: [{ u: 0, v: 0, y: 0.72, ry: 0.5, doing: 'jump' }], build: b => {
    b.torus(1.45, 0.07, 0x4c6687, 0, 0.7, 0, { rx: Math.PI / 2, seg: 20, rings: 6 }); b.cyl(1.4, 1.4, 0.03, 0x353b3d, 0, 0.68, 0, { seg: 20 }); b.torus(1.32, 0.12, 0xe0a848, 0, 0.72, 0, { rx: Math.PI / 2, seg: 20, rings: 4, sz: 0.3 });
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = 1.52 * Math.cos(a), z = 1.52 * Math.sin(a); b.cyl(0.035, 0.035, 2.5, 0x7d8b86, x, -0.25, z, { seg: 6 }); b.sphere(0.06, 0xe0a848, x, 2.28, z, { seg: 6, rings: 4 }); }
    for (const y of [1.2, 1.7, 2.2]) b.torus(1.52, 0.012, 0xaebbb4, 0, y, 0, { rx: Math.PI / 2, seg: 18, rings: 3 });
  } },
  swings: { hw: 1.8, hd: 1.05, fall: 0.4, build: b => {
    for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.09, 2.75, 0.09, 0xb24d3e, s * 1.6, -0.35, q * 0.5, { rx: -q * 0.36 }); b.box(3.4, 0.1, 0.1, 0xb24d3e, 0, 2.18, 0);
    for (const [x, a] of [[-0.7, 0.16], [0.7, -0.28]]) { b.push(x, 2.2, 0); for (const s of [-1, 1]) b.box(0.02, 1.7, 0.02, 0xc8b88f, s * 0.2, -0.85 - 0.85 * Math.cos(a), -0.85 * Math.sin(a), { rx: a }); b.box(0.5, 0.05, 0.24, PALE, 0, -1.72 * Math.cos(a), -1.7 * Math.sin(a), { rx: a }); b.pop(); }
    b.box(1.1, 0.1, 0.42, 0xe0a848, 0.1, 0, 0.92, { r: 0.03 }); b.box(0.96, 0.05, 0.3, 0xe3cf9b, 0.1, 0.09, 0.92); b.sphere(0.13, 0x4c6687, 1.35, 0.12, 0.85, { seg: 8, rings: 6 });
  } },
  washing: { hw: 2.2, hd: 0.45, fall: 0.6, solid: [[-2.05, 0, 0.1, 0.1], [2.05, 0, 0.1, 0.1]], roles: [{ u: 0.6, v: 0.62, ry: Math.PI, doing: 'stand', deed: 'hang', at: [0.17, 1.84, 0.32] }], build: b => {
    for (const s of [-1, 1]) { b.box(0.09, 2.3, 0.09, WHITE, s * 2.05, -0.4, 0); b.box(0.09, 0.07, 0.8, WHITE, s * 2.05, 1.8, 0); }
    b.push(0, 1.84, 0.3); washing(b, 4.1, 3); b.pop(); b.push(0, 1.84, -0.3); washing(b, 4.1, 1); b.pop(); b.lathe([[0.2, 0], [0.26, 0.26], [0.24, 0.27]], PALE, 0.9, 0, 0.1, { seg: 9 }); b.sphere(0.2, 0xf0e6d2, 0.9, 0.28, 0.1, { seg: 7, rings: 4, sy: 0.4 });
  } },
  kennel: { hw: 1, hd: 1.2, fall: 0.4, solid: [[0, -0.55, 0.55, 0.6]], build: b => {
    b.box(1, 1.1, 1.1, 0xc98d5f, 0, -0.35, -0.55, { r: 0.02 }); gable(b, 1, 1.1, 0.74, 0.42, 0.12, 0x9f4336, 0xc98d5f, false, 0, -0.55); b.box(0.5, 0.52, 0.03, 0x3a2c24, 0, 0.06, 0.005); b.cyl(0.25, 0.25, 0.03, 0x3a2c24, 0, 0.57, 0.005, { rx: Math.PI / 2, seg: 12 }); b.box(0.5, 0.12, 0.04, WHITE, 0, 0.88, 0.05);
    b.push(0.45, 0, 0.6, 0.5); const c = 0xd9a45f; b.box(0.26, 0.24, 0.62, c, 0, 0.06, -0.1, { r: 0.07 }); b.sphere(0.16, c, 0, 0.36, 0.28, { seg: 8, rings: 6 }); b.box(0.13, 0.1, 0.18, 0xf0e0c0, 0, 0.26, 0.42, { r: 0.04 }); b.sphere(0.03, 0x2a2220, 0, 0.35, 0.51, { seg: 5, rings: 4 }); for (const s of [-1, 1]) { b.box(0.07, 0.18, 0.1, shade(c, -0.3), s * 0.15, 0.28, 0.26, { r: 0.02 }); b.sphere(0.018, 0x2a2220, s * 0.07, 0.41, 0.41, { seg: 4, rings: 3 }); b.box(0.09, 0.08, 0.32, c, s * 0.1, 0, 0.3, { r: 0.03 }); } b.box(0.06, 0.06, 0.32, shade(c, -0.12), 0.1, 0.1, -0.5, { ry: 0.7, r: 0.02 }); b.box(0.2, 0.05, 0.2, 0xb24d3e, 0, 0.25, 0.22, { r: 0.02 }); b.pop();
    b.cyl(0.15, 0.19, 0.1, 0x4c6687, -0.55, 0, 0.45, { seg: 10 }); b.cyl(0.13, 0.13, 0.02, WATER, -0.55, 0.09, 0.45, { seg: 10 });
  } },
  coop: { hw: 1.5, hd: 1.3, fall: 0.4, solid: [[-0.65, -0.5, 0.75, 0.6]], build: b => {
    for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.08, 0.9, 0.08, DARK, -0.65 + s * 0.55, -0.35, -0.5 + q * 0.4); b.box(1.3, 0.85, 1, 0xb24d3e, -0.65, 0.5, -0.5, { r: 0.02 }); gable(b, 1.3, 1, 1.34, 0.45, 0.16, 0x5f6a63, 0xb24d3e, true, -0.65, -0.5);
    b.box(0.3, 0.42, 0.03, 0x33261f, -0.85, 0.55, 0.01); b.box(0.32, 0.04, 0.95, PALE, -0.85, 0.28, 0.42, { rx: 0.62 }); b.box(0.34, 0.26, 0.04, 0x5e7f86, -0.3, 0.8, 0.02); b.box(0.42, 0.34, 0.03, WHITE, -0.3, 0.76, 0.005);
    hen(b, 0.5, 0.35, 0.7, 0xc98a4c); hen(b, 1.05, -0.35, -1.9, 0xf0e6d2); hen(b, 0.15, 0.95, 2.6, 0x7a4c38); hen(b, 1.15, 0.8, -0.6, 0xc98a4c); b.box(0.7, 0.1, 0.16, STONE, 0.75, 0, -0.95, { r: 0.02 });
  } },
  pond: { hw: 1.6, hd: 1.2, fall: 0.35, build: b => {
    b.cyl(1.3, 1.3, 0.2, 0x3f7f86, 0, -0.16, 0, { seg: 18, sz: 0.7 }); b.cyl(1.1, 1.1, 0.02, WATER, 0.05, 0.035, 0.02, { seg: 16, sz: 0.66 });
    for (let i = 0; i < 15; i++) { const a = i * Math.PI * 2 / 15, r = 0.17 + 0.05 * Math.sin(i * 5); b.sphere(r, [STONE, 0xa89f8c, 0x85827a][i % 3], 1.36 * Math.cos(a), 0.03, 0.97 * Math.sin(a), { seg: 6, rings: 4, sy: 0.7 }); }
    for (const [x, z] of [[-0.5, 0.2], [0.35, -0.3], [0.62, 0.25]]) b.cyl(0.17, 0.17, 0.02, 0x6d9a52, x, 0.055, z, { seg: 9 }); b.sphere(0.07, 0xf0b9c4, -0.45, 0.11, 0.2, { seg: 6, rings: 4 }); for (let i = 0; i < 6; i++) { b.box(0.03, 0.7 + 0.1 * (i % 3), 0.03, GREEN[i % 3], -1.05 + 0.08 * i, 0, -0.62 - 0.05 * (i % 2), { rz: 0.08 * Math.sin(i * 3) }); if (i % 2) b.cyl(0.035, 0.035, 0.16, DARK, -1.05 + 0.08 * i, 0.7, -0.66, { seg: 5 }); }
  } },
  firepit: { hw: 1.7, hd: 1.6, fall: 0.4, light: [0, 0.5, 0], solid: [[0, 0, 0.5, 0.5]], roles: [{ u: -1.15, v: 0.15, ry: 1.57, doing: 'sit', seat: 0.2 }, { u: 1.12, v: 0.3, ry: -1.75, doing: 'sit', seat: 0.2 }], build: (b, lit) => {
    for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; b.box(0.32, 0.28, 0.2, [STONE, 0x85827a][i % 2], 0.46 * Math.cos(a), 0, 0.46 * Math.sin(a), { ry: Math.PI / 2 - a, r: 0.04 }); }
    b.cyl(0.4, 0.4, 0.08, 0x3a332e, 0, 0, 0, { seg: 10 }); for (let i = 0; i < 4; i++) b.cyl(0.045, 0.055, 0.62, DARK, 0.1 * Math.cos(i * 1.6), 0.02, 0.1 * Math.sin(i * 1.6), { seg: 6, rx: 0.62 * Math.sin(i * 1.6), rz: -0.62 * Math.cos(i * 1.6) });
    lit.cone(0.17, 0.52, 0xff9a3c, 0, 0.12, 0, { seg: 6 }); lit.cone(0.1, 0.34, 0xffd27a, 0.07, 0.12, 0.1, { seg: 5 }); lit.cone(0.09, 0.3, 0xffb452, -0.1, 0.12, -0.05, { seg: 5 });
    for (const x of [-1.15, 1.12]) b.cyl(0.2, 0.21, 1.2, WOOD, x, -0.4, x < 0 ? 0.15 : 0.3, { rx: Math.PI / 2, seg: 9 });
    b.cyl(0.2, 0.21, 1.2, WOOD, 0.05, -0.47, -1.2, { rz: Math.PI / 2, seg: 9 });
  } },
  treehouse: { hw: 1.7, hd: 1.7, fall: 0.9, light: [0, 3, 0.8], solid: [[0, 0, 0.32, 0.32], [0.75, 1.2, 0.3, 0.12]], build: (b, lit) => {
    b.cyl(0.24, 0.36, 3.6, 0x6d4f3b, 0, -0.5, 0, { seg: 8 }); b.box(2.7, 0.12, 2.6, WOOD, 0, 2.1, 0, { r: 0.02 }); for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.1, 1.6, 0.1, DARK, s * 0.62, 0.9, q * 0.6, { rz: -s * 0.72, rx: q * 0.72 });
    b.box(1.7, 1.45, 1.4, PALE, 0.15, 2.2, -0.35, { r: 0.02 }); gable(b, 1.7, 1.4, 3.6, 0.62, 0.2, 0xb06a48, PALE, true, 0.15, -0.35); b.box(0.6, 1.1, 0.04, DARK, 0.5, 2.22, 0.36); b.box(0.52, 0.46, 0.05, WHITE, -0.3, 2.75, 0.36); b.box(0.42, 0.36, 0.04, 0x5e7f86, -0.3, 2.8, 0.385); lit.box(0.4, 0.34, 0.02, 0xffc878, -0.3, 2.81, 0.41);
    for (let i = 0; i < 8; i++) b.box(0.05, 0.62, 0.05, WHITE, -1.28 + i * 0.22, 2.2, 1.24); b.box(1.6, 0.06, 0.07, WHITE, -0.52, 2.8, 1.24); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) if (s < 0 || i > 2) b.box(0.05, 0.62, 0.05, WHITE, s * 1.28, 2.2, -0.9 + i * 0.5);
    for (const s of [-1, 1]) b.box(0.06, 2.5, 0.06, PALE, 0.75 + s * 0.22, -0.2, 1.42, { rx: -0.12 }); for (let i = 0; i < 7; i++) b.box(0.42, 0.05, 0.05, PALE, 0.75, 0.2 + i * 0.3, 1.53 - i * 0.036);
    for (const [x, y, z, r, k] of [[-0.8, 4.1, 0.7, 0.95, 0], [0.9, 4.7, -0.6, 1.15, 1], [-0.5, 5.1, -0.5, 1.1, 2], [0.5, 4.5, 0.9, 0.8, 1], [-1.2, 3.7, -0.8, 0.8, 0]]) b.sphere(r, GREEN[k], x, y, z, { seg: 8, rings: 6, sy: 0.82 });
    festoon(b, lit, -1.28, 2.95, 1.26, 1.28, 2.95, 1.26, 0.12, 0.5);
  } },
  hives: { hw: 1.4, hd: 0.7, fall: 0.5, roles: [{ u: 0.1, v: 0.95, ry: Math.PI, doing: 'tend' }], build: b => { for (let i = 0; i < 3; i++) { const x = -0.95 + i * 0.95, c = [0xe9d08c, 0x9fb7b0, 0xe6b9a2][i]; for (const s of [-1, 1]) b.box(0.07, 0.6, 0.5, DARK, x + s * 0.2, -0.3, 0); for (let k = 0; k < 2 + i % 2; k++) b.box(0.56, 0.24, 0.5, shade(c, -0.05 * k), x, 0.3 + k * 0.25, 0, { r: 0.02 }); b.box(0.66, 0.07, 0.6, 0x8c9491, x, 0.3 + (2 + i % 2) * 0.25, 0, { r: 0.02 }); b.box(0.3, 0.04, 0.03, 0x33261f, x, 0.34, 0.255); } for (let i = 0; i < 6; i++) b.sphere(0.12, [0x9a7fb8, 0x76a058][i % 2], -1.2 + i * 0.48, 0.12, 0.48, { seg: 6, rings: 4 }); } },
} satisfies Record<string, Feature>;
export type FeatureKind = keyof typeof FEATURES;

/** The cars that stand on people's drives. */
export const CAR_PAINTS: { paint: number; style?: CarStyle }[] = [{ paint: 0xb24d3e, style: 'bubble' }, { paint: 0x7f9a8c, style: 'estate' }, { paint: 0xe0a13c, style: 'buggy' }, { paint: 0x4c6687 }, { paint: 0x5f7a4c, style: 'offroad' }, { paint: 0x4f8f97, style: 'camper' }, { paint: 0x6b3b46, style: 'limousine' }, { paint: 0xc4573f, style: 'coupe' },
  { paint: 0x1b1d21, style: 'baron' }, { paint: 0x6f7a5c, style: 'fellrunner' }, { paint: 0xf0ede6, style: 'grandee' }, { paint: 0xb4bac0, style: 'solenne' }, { paint: 0x8a2b22, style: 'drover' }, { paint: 0xd9b13b, style: 'falchion' }, { paint: 0xeeebe4, style: 'halcyon' }, { paint: 0x8c1a22, style: 'larkspur' }];
const garage = (b: Builder, lit: Builder, k: number) => {
  const wall = [0xdcc7a0, 0xa85f48, 0x9db0a5][k], doorC = [0x3f6b62, WHITE, 0x8a4a3c][k], roof = [0x8a4a3c, 0x5f6a63, 0x6d5a4d][k], w = 3.1, d = 5.2;
  b.box(w, 4.7, d, wall, 0, -2.4, 0, { r: 0.02 });
  if (k === 1) { b.box(w + 0.3, 0.16, d + 0.3, WHITE, 0, 2.26, 0, { r: 0.03 }); b.box(w + 0.1, 0.1, d + 0.1, roof, 0, 2.4, 0); for (let i = 0; i < 4; i++) b.sphere(0.24, GREEN[i % 3], -1 + i * 0.66, 2.62, d / 2 - 0.35, { seg: 7, rings: 5 }); }
  else gable(b, w, d, 2.28, k ? 1.15 : 1, 0.26, roof, wall, false);
  b.box(2.62, 2.12, 0.1, k === 1 ? 0x5c4a3e : WHITE, 0, 0, d / 2 + 0.02); for (let i = 0; i < 4; i++) b.box(2.42, 0.46, 0.06, shade(doorC, i % 2 ? -0.05 : 0.02), 0, 0.04 + i * 0.49, d / 2 + 0.07, { r: 0.02 });
  for (let i = 0; i < 4; i++) { b.box(0.4, 0.24, 0.02, 0x5e7f86, -0.9 + i * 0.6, 1.62, d / 2 + 0.105); lit.box(0.36, 0.2, 0.015, 0xffc878, -0.9 + i * 0.6, 1.64, d / 2 + 0.125); }
  b.box(0.12, 0.2, 0.14, IRON, w / 2 - 0.13, 1.75, d / 2 + 0.08); lit.box(0.09, 0.13, 0.1, 0xffdf9f, w / 2 - 0.13, 1.78, d / 2 + 0.12);
  if (k !== 1) { b.torus(0.2, 0.025, IRON, 0, 2.75, d / 2 + 0.05, { seg: 12, rings: 4 }); b.box(0.9, 0.62, 0.03, WHITE, 0, 3.05 - 0.6, d / 2 + 0.01); }
};
const GATES = ['gate-white', 'gate-wood', 'gate-iron', 'gate-roses'] as const;
export type GateKind = typeof GATES[number];
const gate = (b: Builder, lit: Builder, k: GateKind) => {
  const c = k === 'gate-white' || k === 'gate-roses' ? WHITE : k === 'gate-iron' ? IRON : PALE, post = k === 'gate-iron' ? STONE : c, t = k === 'gate-iron' ? 0.34 : 0.15, tall = k === 'gate-roses' ? 2.15 : 1.15;
  for (const s of [-1, 1]) { b.box(t, tall + 0.5, t, post, s * (0.68 + t / 2), -0.5, 0, { r: 0.03 }); if (k === 'gate-iron') b.sphere(0.17, SLAB, s * 0.85, tall + 0.1, 0, { seg: 8, rings: 6 }); else if (k !== 'gate-roses') b.box(t + 0.08, 0.06, t + 0.08, shade(c, -0.1), s * (0.68 + t / 2), tall, 0); }
  b.push(-0.66, 0, -0.04, 1.25); for (const y of [0.24, 0.72]) b.box(1.24, 0.07, 0.04, c, 0.63, y, 0); for (let i = 0; i < 7; i++) b.box(k === 'gate-iron' ? 0.03 : 0.1, 0.76 + 0.1 * Math.sin(i / 6 * Math.PI), 0.035, c, 0.09 + i * 0.18, 0.1, 0.02); b.pop();
  if (k === 'gate-roses') {
    for (const q of [-0.22, 0.22]) b.custom(new THREE.TorusGeometry(0.75, 0.04, 5, 14, Math.PI), WHITE, 0, 2.08, q); for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * Math.PI; b.box(0.05, 0.05, 0.5, WHITE, 0.75 * Math.cos(a), 2.06 + 0.75 * Math.sin(a), 0); }
    for (let i = 0; i < 13; i++) { const a = i / 12 * Math.PI, z = 0.17 * Math.sin(i * 3); b.sphere(0.17 + 0.04 * (i % 3), GREEN[i % 3], 0.83 * Math.cos(a), 2.06 + 0.83 * Math.sin(a), z, { seg: 6, rings: 4 }); b.sphere(0.075, [0xd9798a, 0xf0c3c4, 0xe2694f][i % 3], 0.92 * Math.cos(a), 2.12 + 0.92 * Math.sin(a), z + 0.12, { seg: 5, rings: 4 }); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.sphere(0.15, GREEN[i], s * 0.8, 0.4 + i * 0.6, 0.05, { seg: 6, rings: 4 });
  } else { b.box(0.14, 0.2, 0.14, IRON, 0.68 + t / 2, tall + (k === 'gate-iron' ? 0.24 : 0.06), 0); lit.box(0.11, 0.15, 0.15, 0xffd592, 0.68 + t / 2, tall + (k === 'gate-iron' ? 0.27 : 0.085), 0); }
};
const deck = (b: Builder, lit: Builder) => {
  b.box(4.6, 0.14, 2.5, WOOD, 0, -0.14, -1.25, { r: 0.02 }); for (let i = 0; i < 15; i++) b.box(0.27, 0.03, 2.5, shade(PALE, [0, -0.07, 0.05][i % 3]), -2.13 + i * 0.304, 0, -1.25);
  for (const s of [-1, 0, 1]) for (const z of [-2.35, -0.7]) b.box(0.18, 5, 0.18, DARK, s * 2.1, -5.1, z); for (const s of [-1, 1]) b.box(0.1, 2.6, 0.1, DARK, s * 1.05, -2.2, -2.35, { rz: s * 0.95 });
  for (let i = 0; i <= 16; i++) b.box(0.05, 0.86, 0.05, WHITE, -2.22 + i * 0.2775, 0.02, -2.42); b.box(4.56, 0.08, 0.12, WOOD, 0, 0.88, -2.42, { r: 0.02 });
  for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) b.box(0.05, 0.86, 0.05, WHITE, s * 2.22, 0.02, -2.2 + i * 0.29); b.box(0.12, 0.08, 2.4, WOOD, s * 2.22, 0.88, -1.22, { r: 0.02 }); }
  chair(b, -1.1, -1.5, Math.PI + 0.5, 0xd98a72); chair(b, 0.1, -1.5, Math.PI - 0.4, 0xd98a72); b.cyl(0.3, 0.3, 0.05, WHITE, -0.5, 0.5, -1.6, { seg: 10 }); b.cyl(0.04, 0.04, 0.5, IRON, -0.5, 0, -1.6, { seg: 6 });
  b.lathe([[0.2, 0.03], [0.27, 0.4], [0.24, 0.42]], 0xb4623f, 1.8, 0, -2, { seg: 9 }); b.sphere(0.34, GREEN[0], 1.8, 0.66, -2, { seg: 7, rings: 5 }); for (let i = 0; i < 4; i++) b.sphere(0.07, PETAL[i], 1.65 + 0.1 * i, 0.9, -1.85, { seg: 5, rings: 4 });
  festoon(b, lit, -2.22, 1.5, -2.42, 2.22, 1.5, -2.42, 0.16, 0.6); for (const s of [-1, 1]) b.box(0.05, 0.62, 0.05, DARK, s * 2.22, 0.9, -2.42);
};

const made = (f: (b: Builder, lit: Builder) => void) => {
  const b = new Lean(), lit = new Builder(); f(b, lit);
  const near: THREE.BufferGeometry = texture(b.geometry(), [[WOOD, Skin.Boards], [DARK, Skin.Boards], [PALE, Skin.Boards], [0xa85f48, Skin.Brick], [0x9c5a4b, Skin.Brick], [0xdcc7a0, Skin.Lime], [0x8a4a3c, Skin.Tiles], [0x5f6a63, Skin.Tiles], [0x6d5a4d, Skin.Tiles], [0xb06a48, Skin.Tiles]]);
  return { near, lit: lit.empty ? undefined : lit.geometry() };
};
const plain = (f: (b: Builder) => void) => { const b = new Builder(); f(b); return b.geometry(); };

/** Teach the flock every piece. */
export function gardenKinds(flock: Flock) {
  const kind = (name: string, f: (b: Builder, lit: Builder) => void, k: Partial<Kind> & { radius: number }) => flock.kind(name, { nearRange: 46, farRange: 0, ...made(f), ...k });
  for (const [name, f] of Object.entries(FENCE) as [Exclude<FenceKind, 'hedge'>, (b: Builder) => void][]) {
    const far = FAR[name], l = FENCES[name].l;
    kind('fence-' + name, f, { radius: 1.3, nearRange: 34, farRange: far ? 150 : 0, far: far && plain(b => b.box(l, far[1] + 0.4, far[2], far[0], 0, -0.4, 0)) });
  }
  for (const [name, f] of Object.entries(PATH) as [PathKind, (b: Builder) => void][]) kind('path-' + name, f, { radius: 1.4, shadow: false, farRange: PATHS[name].w > 2 ? 160 : 0, far: PATHS[name].w > 2 ? plain(b => b.box(1.42, 0.28, 2.5, name === 'brickdrive' ? 0xa56a54 : name === 'tracks' ? 0xa9ab8c : 0xc9b591, 0, -0.24, 0)) : undefined });
  kind('tread', b => { b.box(0.36, 0.5, 1.3, SLAB, 0, -0.5, 0, { r: 0.03 }); b.box(0.34, 0.42, 1.12, shade(SLAB, -0.12), -0.02, -0.55, 0); }, { radius: 1, shadow: false });
  for (const g of GATES) kind(g, (b, lit) => gate(b, lit, g), { radius: 1.2 });
  for (const k of [0, 1, 2]) kind('garage' + k, (b, lit) => garage(b, lit, k), { radius: 3.4, nearRange: 56, farRange: 300, far: plain(b => { b.box(3.1, 4.7, 5.2, [0xdcc7a0, 0xa85f48, 0x9db0a5][k], 0, -2.4, 0); b.box(2.5, 2.1, 0.1, [0x3f6b62, WHITE, 0x8a4a3c][k], 0, 0, 2.62); if (k === 1) b.box(3.3, 0.2, 5.4, 0x5f6a63, 0, 2.3, 0); else b.fin([[-1.85, -0.2], [1.85, -0.2], [0, 1.1]], 5.6, [0x8a4a3c, 0, 0x6d5a4d][k], 0, 2.35, 0); }) });
  for (const [k, { paint: c, style }] of CAR_PAINTS.entries()) flock.kind('parked' + k, { near: style ? styleGeometry(style, c, true) : shorthand(crafted('body', () => carGeometry(c)).clone()), nearRange: 52, radius: 2.4, farRange: 170, far: plain(b => { b.box(1.7, 0.6, 3.7, c, 0, 0.25, 0); b.box(1.4, 0.5, 1.9, 0x4e6068, 0, 0.85, -0.2); }) });
  for (const [name, f] of Object.entries(FEATURES) as [FeatureKind, Feature][]) { const g = made(f.build); if (name === 'washing') loosen(g.near, 1.84); kind('yard-' + name, f.build, { ...g, radius: Math.max(f.hw, f.hd) }); }
  kind('deck', deck, { radius: 3, nearRange: 60, farRange: 200, far: plain(b => { b.box(4.6, 0.2, 2.5, WOOD, 0, -0.14, -1.25); b.box(4.6, 0.8, 0.06, WHITE, 0, 0.1, -2.42); for (const s of [-1, 1]) b.box(0.2, 5, 0.2, DARK, s * 2.1, -5.1, -2.35); }) });
  kind('letterbox', b => { b.box(0.09, 1.5, 0.09, DARK, 0, -0.4, 0); b.box(0.28, 0.24, 0.42, 0xb24d3e, 0, 1.08, 0.04, { r: 0.05 }); b.box(0.2, 0.03, 0.02, WHITE, 0, 1.22, 0.26); b.box(0.02, 0.2, 0.09, 0xe0a848, 0.155, 1.2, 0.05); }, { radius: 0.4 });
  kind('birdbath', b => { b.lathe([[0.22, -0.2], [0.2, 0.06], [0.08, 0.16], [0.07, 0.62], [0.32, 0.74], [0.34, 0.8], [0.28, 0.78]], SLAB, 0, 0, 0, { seg: 12 }); b.cyl(0.29, 0.29, 0.02, WATER, 0, 0.77, 0, { seg: 12 }); b.sphere(0.06, 0x7a4c38, 0.27, 0.87, 0.05, { seg: 6, rings: 4 }); b.sphere(0.04, 0xe2694f, 0.24, 0.93, 0.08, { seg: 5, rings: 4 }); }, { radius: 0.4 });
  kind('barrow', b => { b.box(0.62, 0.26, 0.8, 0x3f6b62, 0, 0.28, 0, { r: 0.04 }); b.sphere(0.32, SOIL, 0, 0.5, 0, { seg: 8, rings: 5, sy: 0.35 }); b.cyl(0.17, 0.17, 0.07, 0x3a3a38, -0.035, 0.17, 0.58, { rz: Math.PI / 2, seg: 10 }); for (const s of [-1, 1]) { b.box(0.045, 0.045, 1.5, PALE, s * 0.24, 0.3, -0.3, { rx: -0.08 }); b.box(0.045, 0.3, 0.045, PALE, s * 0.24, 0, -0.35); } b.sphere(0.12, PETAL[1], 0.1, 0.62, 0.1, { seg: 6, rings: 4 }); b.sphere(0.12, PETAL[0], -0.13, 0.6, -0.08, { seg: 6, rings: 4 }); }, { radius: 0.9 });
  kind('apple', b => { tree(b, 0.72, 4, 'park'); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.52 + 0.08 * Math.sin(i * 3); b.sphere(0.075, i % 3 ? 0xd8493a : 0xe8b04a, r * Math.cos(a), 1.35 + 0.11 * i * 0.6, r * Math.sin(a), { seg: 6, rings: 4 }); } }, { radius: 1.4, leaf: true, farRange: 180, far: plain(b => { b.sphere(1, 0x6f9650, 0, 1.75, 0, { seg: 6, rings: 4, sy: 0.85 }); b.cyl(0.09, 0.13, 1.7, 0x6d4f3b, 0, 0, 0, { seg: 4 }); }) });
}
export const CAR_KINDS = CAR_PAINTS.length;
