// The rooms of the player's home in the city: a lodge with a great room open to the rafters, a stone
// chimney breast, a kitchen round an island, a gallery with a library, and a bedroom and a bathroom under
// the roof. Seats, the bed and the stairs stand where config/home-city.ts says they do.

import * as THREE from 'three';
import { collections } from '../../config/interiors';
import { BATH_WALL, BED, BED_WALL, GALLERY, HEARTH, lodgeDinner, lodgeToilet, LODGE, SOFA, SPINE, TABLE } from '../../config/home-city';
import { HOME } from '../../config/home';
import { toiletSpot } from '../../config/rest';
import { Builder, MAT, shade } from '../../gfx/builder';
import { ceramicToilet } from '../../gfx/home-rest';
import type { NightBuilder } from '../../gfx/night';
import type { AABB } from '../../world/nav';
import { type Gap as Opening, GROUND, UPPER, type Wall } from './lodge';
import { BRASS, CREAM, dice, goods, IRON, lantern, pendant, picture, piece, pot, shelf, trail } from './props';
import { chair, chest, rug, SETS } from './sets';
import type { Goods, RoomStyle } from './style';
import { DADO, floor, type Side, walls } from './surfaces';

const H = LODGE, T = 0.22, X0 = H.hx0 + T, X1 = H.hx1 - T, Z0 = H.hz0 + T, Z1 = H.hz1 - T, W = X1 - X0, D = Z1 - Z0, WARM = 0xffcf88;
/** Clear height of each storey at the walls, and of the great room. */
const TALL = [3.04, 2.58], GREAT = H.storey + TALL[1], CLAY = 0xb9694a, FACE = 0.012, Y = H.storey;
const STONES = [0xa89a85, 0x958b7b, 0xb9aa91, 0xa08f78, 0x847e72];
/** Height of the underside of the roof above the upper floor, at a distance across the house. */
const vault = (x: number) => H.upperWall + H.rise * (1 - Math.abs(x - SPINE) / ((H.hx1 - H.hx0) / 2)) - 0.12;
/** An opening: where it starts and ends along the wall, and its sill and head. */
interface Gap { a: number; b: number; lo: number; hi: number }
const gaps = (list: Opening[], from = 0): Gap[] => list.map(g => ({ a: g.c - g.w / 2, b: g.c + g.w / 2, lo: g.y + from, hi: g.y + g.h + from }));
/** A stretch of wall to be lined. */
interface Run { k: Wall; lo: number; hi: number; holes: Gap[]; lamps: number[]; posts: number[]; brick?: number }
const box = (x0: number, x1: number, z0: number, z1: number): AABB => ({ x0, x1, z0, z1 });

const base = { goods: ['books', 'jars'] as [Goods, Goods], words: ['', '', ''] as [string, string, string], pieces: [] };
const DOWN: RoomStyle = { ...base, plaster: 0xf0e0c2, brick: 0xb08a6a, beam: 0x5d3e27, wood: 0xb88550, paint: 0x2f5f63, accent: 0xcf7339, panel: 'slat', panelColor: 0x9c6d42, floor: { kind: 'herring', a: 0xb98a58, b: 0xa67747 }, shade: 0xe6c38c };
const UP: RoomStyle = { ...base, plaster: 0xeadfc9, brick: 0xb08a6a, beam: 0x5d3e27, wood: 0xc4935c, paint: 0x5f7a5c, accent: 0xc97b55, panel: 'board', panelColor: 0x8a9c7c, floor: { kind: 'plank', a: 0xc79a68, b: 0xb58754 }, shade: 0xf2dfb2 };
/** A room in one of the collections the player can choose. */
const chosen = (st: RoomStyle, i: number): RoomStyle => i ? { ...st, paint: collections[i].cloth, accent: collections[i].accent, wood: shade(collections[i].wood, 0.06), beam: shade(collections[i].wood, -0.08) } : st;

export class House {
  /** Lit bulbs of each storey. */
  private readonly glow = [new Builder(), new Builder()];
  private fixtures = 0;
  constructor(private readonly has: (id: string) => boolean) {}

  readonly shining: [{ x: number; y: number; z: number; k: number }[], { x: number; y: number; z: number; k: number }[]] = [[], []];
  private lit(up: 0 | 1, lamp: NightBuilder, x: number, y: number, z: number, big = false) {
    if (big) this.shining[up].push({ x, y: y - (up ? Y : 0), z, k: 0.85 });
    this.glow[up].sphere(0.055, 0xffe2a8, x, y, z, { seg: 7, rings: 5 });
    if (big && this.fixtures++ < 8) lamp.fixture(x, y, z, 0.5, WARM, 3.8, 0.42); else lamp.halo(x, y, z, 0.36, WARM, 0.65);
  }
  private on(b: Builder, side: Wall, s: number, y: number, f: () => void) {
    const [x, z, ry] = side === 'back' ? [s, Z0, 0] : side === 'west' ? [X0, s, Math.PI / 2] : side === 'east' ? [X1, s, -Math.PI / 2] : [s, Z1, Math.PI];
    b.push(x, y, z, ry); f(); b.pop();
  }
  private sconce(b: Builder, up: 0 | 1, lamp: NightBuilder, side: Wall, s: number, y: number) {
    const f = up * Y; this.on(b, side, s, f, () => lantern(b, 0, y, FACE + 0.01));
    const [x, z] = side === 'back' ? [s, Z0 + 0.23] : side === 'west' ? [X0 + 0.23, s] : side === 'east' ? [X1 - 0.23, s] : [s, Z1 - 0.23]; this.lit(up, lamp, x, f + y + 0.08, z, true);
  }

  /** Plaster, wainscot, posts and casings along some stretches of wall, all of one height. */
  private line(group: THREE.Group, b: Builder, up: 0 | 1, lamp: NightBuilder, st: RoomStyle, runs: Run[], h: number, seed: number) {
    const f = up * Y, r = dice(seed + 3);
    const sides: Side[] = runs.map(({ k, lo, hi, holes, lamps, brick = 0 }) => {
      const flip = k === 'front' || k === 'west', to = (v: number) => flip ? hi - v : v - lo;
      const at: [number, number] = k === 'back' ? [lo, Z0 + FACE] : k === 'front' ? [hi, Z1 - FACE] : k === 'west' ? [X0 + FACE, hi] : [X1 - FACE, lo];
      return { long: hi - lo, at, run: k === 'back' ? [1, 0] : k === 'front' ? [-1, 0] : k === 'west' ? [0, -1] : [0, 1], lamps: lamps.map(to), brick, holes: holes.filter(g => g.lo < 1 || g.lo > Y - 0.1).concat(holes.filter(g => g.lo >= 1 && g.lo <= Y - 0.1)).map(g => ({ a: Math.min(to(g.a), to(g.b)), b: Math.max(to(g.a), to(g.b)), lo: g.lo, hi: g.hi })) };
    });
    // Windows over one another share a column of wall: the lining is laid storey by storey where they do.
    const lining = walls(sides, st, seed, h); lining.position.y = f + (up ? 0.01 : 0.055); group.add(lining);
    for (const { k, lo, hi, holes, lamps, posts } of runs) {
      const strip = (y: number, t: number, d: number, color: number, clear: (g: Gap) => boolean) => {
        let q = lo; const cut = holes.filter(clear).sort((m, n) => m.a - n.a);
        for (const g of [...cut.map(g => [g.a - 0.06, g.b + 0.06]), [hi, hi]]) { const l = g[0] - q; if (l > 0.06) this.on(b, k, q + l / 2, f, () => b.box(l, t, d, color, 0, y, d / 2 + 0.004)); q = Math.max(q, g[1]); }
      };
      strip(0.06, 0.15, 0.045, shade(st.beam, 0.05), g => g.lo < 0.2); strip(DADO - 0.05, 0.055, 0.075, st.wood, g => g.lo < DADO); strip(h - 0.19, 0.19, 0.14, st.beam, () => false);
      for (const p of posts) this.on(b, k, p, f, () => { b.box(0.17, h - 0.02, 0.12, st.beam, 0, 0.03, 0.062); b.box(0.23, 0.2, 0.16, STONES[2], 0, 0.03, 0.082, { k: 'stone' }); b.box(0.25, 0.1, 0.19, shade(st.beam, 0.05), 0, h - 0.29, 0.096); });
      for (const g of holes) this.on(b, k, (g.a + g.b) / 2, f, () => {
        const w = g.b - g.a, tall = g.hi - g.lo; b.box(w + 0.26, 0.11, 0.065, st.beam, 0, g.hi, 0.03); for (const e of [-1, 1]) b.box(0.09, tall, 0.05, st.wood, e * (w / 2 + 0.045), g.lo, 0.024);
        if (g.lo % Y > 0.3) { b.box(w + 0.28, 0.057, 0.22, st.wood, 0, g.lo - 0.05, 0.09); if (g.lo < 2.4 && w > 1.5) for (const e of [-1, 1]) { b.push(e * w * 0.38, g.lo, 0.1, 0, 0.34); pot(b, e > 0 ? CLAY : st.accent, r); b.pop(); } }
        // Linen drawn back on either side of the wide windows.
        if (w > 1.7 && g.lo > 0.3 && g.lo < 1 && h < 4) this.linen(b, w, g.hi + 0.1, Math.max(0.1, g.lo - 0.35), st);
      });
      for (const l of lamps) this.sconce(b, up, lamp, k, l, 1.78);
    }
  }
  private linen(b: Builder, w: number, top: number, foot: number, st: RoomStyle) {
    b.cyl(0.02, 0.02, w + 0.7, BRASS, 0, top - (w + 0.7) / 2, 0.15, { rz: Math.PI / 2, seg: 7 }); for (const e of [-1, 1]) { b.sphere(0.04, BRASS, e * (w / 2 + 0.36), top, 0.15, { seg: 7, rings: 5 }); for (let i = 0; i < 4; i++) b.cyl(0.055, 0.062, top - foot, i % 2 ? 0xf0e4cc : 0xe4d5b8, e * (w / 2 + 0.26 - i * 0.085), foot, 0.15 + (i % 2) * 0.025, { seg: 7 }); b.box(0.36, 0.05, 0.12, st.accent, e * (w / 2 + 0.13), foot + (top - foot) * 0.42, 0.16, { r: 0.02 }); }
  }
  /** A timber handrail on turned balusters from one point to another. */
  private rail(b: Builder, x0: number, z0: number, x1: number, z1: number, y: number) {
    const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(l / 0.15)), along = Math.abs(x1 - x0) > 0.01, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    b.box(along ? l : 0.1, 0.07, along ? 0.1 : l, UP.beam, mx, y + 0.95, mz, { r: 0.02 }); b.box(along ? l : 0.07, 0.05, along ? 0.07 : l, UP.beam, mx, y + 0.06, mz);
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; b.cyl(0.017, 0.026, 0.36, CREAM, x, y + 0.11, z, { seg: 6 }); b.sphere(0.034, CREAM, x, y + 0.5, z, { sy: 0.7, seg: 6, rings: 4 }); b.cyl(0.026, 0.017, 0.42, CREAM, x, y + 0.53, z, { seg: 6 }); }
    for (const [x, z] of [[x0, z0], [x1, z1]]) { b.box(0.13, 1.08, 0.13, UP.beam, x, y, z, { r: 0.015 }); b.sphere(0.075, UP.wood, x, y + 1.13, z, { seg: 9, rings: 6 }); }
  }

  /** Floor, painted walls, posts, casings, pictures and strings of lamps. */
  finish(up: 0 | 1, lamp: NightBuilder): THREE.Group {
    const group = new THREE.Group(), b = new Builder(), st = up ? UP : DOWN, r = dice(up ? 71 : 23), tall = this.has('upper'), s = H.stairs, h = TALL[up];
    const some = (list: Gap[], lo: number, hi: number) => list.filter(g => (g.a + g.b) / 2 > lo && (g.a + g.b) / 2 < hi);
    if (up) {
      this.line(group, b, 1, lamp, st, [
        { k: 'back', lo: SPINE + 0.07, hi: X1, holes: some(gaps(UPPER.back), SPINE, X1), lamps: [], posts: [X1 - 0.09] }, { k: 'west', lo: GALLERY, hi: Z1, holes: some(gaps(UPPER.west), GALLERY, Z1), lamps: [-5.2, -12.1], posts: [] },
        { k: 'east', lo: Z0, hi: Z1, holes: gaps(UPPER.east), lamps: [-13.2], posts: [-17.6, -13.6] }, { k: 'front', lo: X0, hi: X1, holes: gaps(UPPER.front), lamps: [-22.4], posts: [X0 + 0.09, -21.4, -17.62, X1 - 0.09] },
      ], h, 41);
      const gallery = floor(W, Z1 - GALLERY, st, 9, [{ x: 4.4, z: 3 }], [s.x0 - X0, s.x1 - X0, s.z0 - GALLERY, s.z1 - GALLERY]); gallery.position.set(X0, Y + 0.02, Z1);
      const bed = floor(X1 - SPINE, GALLERY - Z0, st, 10, [{ x: 3.4, z: 3 }]); bed.position.set(SPINE, Y + 0.02, GALLERY); group.add(gallery, bed);
      this.on(b, 'west', -11.95, Y, () => picture(b, 0.5, 0.62, 0, 1.2, FACE, st, r));
      b.push(X0 + 0.42, Y + 0.02, Z1 - 0.5, 0, 1.35); pot(b, CLAY, r); b.pop();
    } else {
      const g = { back: gaps(GROUND.back), west: gaps(GROUND.west), east: gaps(GROUND.east), front: gaps(GROUND.front) };
      const plain: Run[] = [
        { k: 'front', lo: X0, hi: X1, holes: g.front, lamps: [-21.45], posts: [X0 + 0.09, -22.3, -20.85, -17.42, X1 - 0.09] }, { k: 'west', lo: GALLERY, hi: Z1, holes: [], lamps: [], posts: [] },
        { k: 'east', lo: Z0, hi: Z1, holes: g.east, lamps: [-13.6], posts: [-17.4, -13.2] }, { k: 'back', lo: SPINE, hi: X1, holes: some(g.back, SPINE, X1), lamps: [-19.3, -13.9], posts: [SPINE + 0.09, X1 - 0.09] },
      ];
      const great: Run[] = [{ k: 'back', lo: X0, hi: SPINE, holes: some(g.back, X0, SPINE), lamps: [-24.75], posts: [X0 + 0.09, SPINE - 0.1] }, { k: 'west', lo: Z0, hi: GALLERY, holes: g.west, lamps: [], posts: [GALLERY - 0.1] }];
      if (tall) {
        this.line(group, b, 0, lamp, st, plain, h, 12);
        // Two storeys of window stand over one another in the great room, so its lining is laid in two courses.
        this.line(group, b, 0, lamp, st, great, h, 13); const upperRuns: Run[] = [{ k: 'back', lo: X0, hi: SPINE, holes: some(gaps(UPPER.back), X0, SPINE), lamps: [], posts: [X0 + 0.09, SPINE - 0.1] }, { k: 'west', lo: Z0, hi: GALLERY, holes: some(gaps(UPPER.west), Z0, GALLERY), lamps: [], posts: [GALLERY - 0.1] }];
        const above = new THREE.Group(), c = new Builder(); this.line(above, c, 0, lamp, { ...st, panelColor: st.plaster, panel: 'tile', wood: st.beam }, upperRuns, TALL[1] + 0.18, 14); above.position.y = Y - 0.15; const m = c.mesh(MAT.solid, false); m.receiveShadow = true; above.add(m); group.add(above);
        // A timber belt covers the joint, and long linen falls the whole height of the garden windows.
        for (const [k, a, e] of [['back', X0, SPINE], ['west', Z0, GALLERY]] as [Wall, number, number][]) this.on(b, k, (a + e) / 2, 0, () => b.box(e - a, 0.34, 0.16, st.beam, 0, 3, 0.09));
        this.on(b, 'back', (GROUND.back[0].c), 0, () => this.linen(b, GROUND.back[0].w, 5.72, 0.08, st));
      } else this.line(group, b, 0, lamp, st, [...plain, ...great], h, 12);
      const boards = floor(W, D, st, 5, [{ x: 3, z: 12 }, { x: 10.2, z: 11.6 }, { x: 10.6, z: 4.4 }, { x: 4, z: 5 }]); boards.position.set(X0, 0.058, Z1); group.add(boards);
      // The beam under the gallery's edge and the ridge line, on a braced post between them.
      const y = tall ? 2.78 : 2.86; b.box(W, 0.28, 0.24, st.beam, (X0 + X1) / 2, y, GALLERY); b.box(0.24, 0.28, GALLERY - Z0, st.beam, SPINE, y, (GALLERY + Z0) / 2); b.box(0.24, y, 0.24, st.beam, SPINE, 0.05, GALLERY, { r: 0.02 }); b.box(0.42, 0.3, 0.42, STONES[1], SPINE, 0.05, GALLERY, { r: 0.03, k: 'stone' });
      for (const e of [-1, 1]) { b.box(1, 0.13, 0.13, st.beam, SPINE + e * 0.4, y - 0.42, GALLERY, { rz: e * 0.8 }); if (e < 0) b.box(0.13, 0.13, 1, st.beam, SPINE, y - 0.42, GALLERY - 0.4, { rx: 0.8 }); }
      for (let x = X0 + 1.6; x < X1 - 0.4; x += 1.7) b.box(0.13, 0.16, Z1 - GALLERY, shade(st.beam, 0.03), x, 2.92, (Z1 + GALLERY) / 2); for (let z = -17.9; z < GALLERY - 0.5; z += 1.6) b.box(X1 - SPINE, 0.16, 0.13, shade(st.beam, 0.03), (X1 + SPINE) / 2, 2.92, z);
      // Coats, boots and a bench on one side of the door; a console and a round mirror on the other.
      this.on(b, 'front', -18.05, 0.055, () => { b.box(1.05, 0.05, 0.36, st.wood, 0, 0.42, 0.2, { r: 0.012 }); for (const e of [-1, 1]) b.box(0.06, 0.42, 0.32, st.beam, e * 0.46, 0, 0.2); b.box(0.9, 0.03, 0.28, st.wood, 0, 0.14, 0.2); for (let i = 0; i < 3; i++) for (const e of [-1, 1]) { b.box(0.085, 0.07, 0.24, [0x7a4b2f, 0x2f5f63, 0x44403a][i], -0.28 + i * 0.28 + e * 0.05, 0.17, 0.2, { r: 0.03 }); b.box(0.08, 0.15, 0.1, [0x7a4b2f, 0x2f5f63, 0x44403a][i], -0.28 + i * 0.28 + e * 0.05, 0.19, 0.12, { r: 0.025 }); }
        b.box(1.05, 0.13, 0.03, st.wood, 0, 1.68, 0.025); for (let i = 0; i < 4; i++) { const q = -0.39 + i * 0.26, c = [st.paint, st.accent, 0xc9b58c, 0x8b5a63][i]; b.cyl(0.015, 0.015, 0.1, BRASS, q, 1.72, 0.08, { rx: Math.PI / 2, seg: 6 }); if (i === 2) { b.cyl(0.19, 0.19, 0.012, c, q, 1.6, 0.13, { rx: 1.3, seg: 16 }); b.cyl(0.1, 0.11, 0.1, c, q, 1.58, 0.16, { rx: 1.3, seg: 12 }); continue; } b.box(0.2, 0.62, 0.1, c, q, 1.06, 0.11, { r: 0.045 }); b.box(0.22, 0.1, 0.12, shade(c, 0.07), q, 1.62, 0.11, { r: 0.045 }); for (const e of [-1, 1]) b.box(0.06, 0.48, 0.08, shade(c, -0.05), q + e * 0.115, 1.16, 0.12, { r: 0.03, rz: e * 0.07 }); } });
      this.on(b, 'front', -21.55, 0.055, () => { b.box(1.1, 0.045, 0.3, st.wood, 0, 0.8, 0.18, { r: 0.012 }); for (const e of [-1, 1]) { b.box(0.045, 0.8, 0.045, IRON, e * 0.48, 0, 0.29); b.box(0.045, 0.8, 0.045, IRON, e * 0.48, 0, 0.06); } b.box(1, 0.03, 0.26, st.wood, 0, 0.2, 0.18); for (const e of [-1, 1]) b.cyl(0.15, 0.13, 0.2, 0xb08650, e * 0.25, 0.23, 0.18, { seg: 12 }); b.cyl(0.13, 0.08, 0.06, 0x5b7f8b, -0.3, 0.845, 0.18, { seg: 14 }); b.push(0.32, 0.845, 0.18, 0, 0.42); pot(b, st.accent, r); b.pop(); b.cyl(0.33, 0.33, 0.04, st.wood, -0.05, 1.4, 0.045, { rx: Math.PI / 2, seg: 28 }); b.cyl(0.28, 0.28, 0.014, 0xc7dad6, -0.05, 1.41, 0.07, { rx: Math.PI / 2, seg: 28 }); });
      b.box(1.3, 0.014, 0.8, 0x6d5138, H.door, 0.06, Z1 - 0.62); b.box(1.08, 0.006, 0.6, st.accent, H.door, 0.074, Z1 - 0.62);
      // The runner leads from the door to the stairs.
      if (this.has('stairs')) { b.box(4.6, 0.01, 1.02, 0x8a3f35, -23, 0.058, -5.28); for (const e of [-1, 1]) b.box(4.6, 0.004, 0.07, 0xe0b36a, -23, 0.068, -5.28 + e * 0.42); for (let i = 0; i < 12; i++) b.box(0.13, 0.004, 0.13, i % 2 ? 0xe0b36a : 0x2f5f63, -25.1 + i * 0.38, 0.068, -5.28, { ry: Math.PI / 4 }); }
      this.on(b, 'west', -4.95, 0, () => picture(b, 0.6, 0.76, 0, 1.25, FACE, st, r));
    }
    // A string of little lamps under the gallery's edge, or along the rafters above.
    const from = up ? -24.9 : X0 + 0.2, to = up ? -20.3 : X1 - 0.2, n = Math.round((to - from) / 0.3), top = up ? Y + 0.9 : 2.76; let px = from, py = top;
    for (let i = 1; i <= n; i++) {
      const x = from + (to - from) * i / n, y = top - 0.13 * Math.abs(Math.sin(i / n * Math.PI * (up ? 4 : 9))), z = up ? GALLERY + 0.1 : GALLERY + 0.18;
      b.box(Math.hypot(x - px, y - py) + 0.01, 0.012, 0.012, IRON, (x + px) / 2, (y + py) / 2, z, { rz: Math.atan2(y - py, x - px) });
      if (i < n) { this.glow[up].sphere(0.028, i % 3 ? 0xffd68c : 0xffc470, x, y - 0.035, z, { seg: 6, rings: 4 }); if (i % 4 === 0) lamp.halo(x, y - 0.03, z, 0.15, WARM, 0.5); }
      px = x; py = y;
    }
    const m = b.mesh(MAT.solid, false); m.receiveShadow = true; group.add(m);
    const glow = this.glow[up]; if (!glow.empty) group.add(glow.mesh(MAT.glow, false));
    this.glow[up] = new Builder(); if (!up) this.fixtures = 0; return group;
  }

  /** The gallery's rails and the wall under the ridge, which looks down into the great room. */
  gallery(b: Builder, screen: Builder) {
    const s = H.stairs, r = dice(6); this.rail(b, s.x1 + 0.06, GALLERY + 0.04, SPINE - 0.12, GALLERY + 0.04, Y); this.rail(b, X0 + 0.08, GALLERY + 0.04, s.x1 + 0.06, GALLERY + 0.04, Y); this.rail(b, s.x1 + 0.06, s.z0 - 0.02, s.x1 + 0.06, s.z1 + 0.06, Y); this.rail(b, X0 + 0.08, s.z1 + 0.06, s.x1 + 0.06, s.z1 + 0.06, Y);
    b.box(SPINE - X0, 0.26, 0.06, UP.wood, (X0 + SPINE) / 2, Y - 0.24, GALLERY - 0.02); b.box(0.05, 0.26, s.z1 - s.z0, UP.wood, s.x1 + 0.01, Y - 0.24, (s.z0 + s.z1) / 2);
    const l = BED_WALL.z - H.hz0 - T, m = (BED_WALL.z + Z0) / 2, high = vault(SPINE) - 0.05; screen.box(0.13, high, l, UP.plaster, SPINE, Y, m);
    // Timber framing on both faces, boards below on the bedroom's side, and a hanging over the great room.
    for (const e of [-1, 1]) { for (let i = 0; i <= 4; i++) screen.box(0.05, high, 0.17, UP.beam, SPINE + e * 0.08, Y, Z0 + 0.09 + (l - 0.18) * i / 4); for (const y of [2.5, 4.3]) screen.box(0.045, 0.17, l, UP.beam, SPINE + e * 0.08, Y + y, m); screen.box(0.05, 0.16, l, shade(UP.beam, 0.05), SPINE + e * 0.082, Y + 0.02, m); }
    for (let i = 0, n = 22; i < n; i++) screen.box(0.02, 0.82, l / n - 0.012, shade(UP.panelColor, (i % 3 - 1) * 0.03), SPINE + 0.072, Y + 0.1, Z0 + l * (i + 0.5) / n);
    screen.push(SPINE - 0.1, Y, -16.2, -Math.PI / 2); screen.cyl(0.03, 0.03, 2.5, BRASS, 0, 0.93, 0.05, { rz: Math.PI / 2, seg: 8 }); const bands = [0x2f5f63, 0xe6d2a4, 0xcf7339, 0x7a8c5c, 0xe6d2a4, 0x8a3f35]; for (let i = 0; i < 12; i++) screen.box(2.2, 0.135, 0.02, bands[i % 6], 0, 0.52 + i * 0.137, 0.03); for (let i = 0; i < 9; i++) { screen.box(0.13, 0.13, 0.012, 0xf2dfb2, -0.92 + i * 0.23, 1.22, 0.045, { rz: Math.PI / 4 }); screen.box(0.03, 0.16, 0.02, 0xe6d2a4, -1 + i * 0.25, 0.38, 0.03); } screen.box(2.4, 0.06, 0.06, UP.beam, 0, 2.17, 0.04, { r: 0.02 }); screen.pop();
    if (!this.has('study')) { b.push(-22.6, Y + 0.02, -5.1); pot(b, CLAY, r); b.pop(); }
  }
  /** A boarded door hung from an iron rail, slid clear of its doorway. */
  private slide(b: Builder, x: number, y: number, z: number, ry: number, c: number) {
    b.push(x, y, z, ry); b.box(1.26, 2.12, 0.045, c, 0, 0.02, 0); for (let i = 0; i < 6; i++) b.box(0.196, 2.08, 0.012, shade(c, i % 2 ? 0.04 : 0.08), -0.52 + i * 0.208, 0.04, 0.026);
    for (const q of [0.12, 1.02, 1.94]) b.box(1.22, 0.13, 0.02, shade(c, -0.03), 0, q, 0.036); b.box(1.24, 0.12, 0.018, shade(c, -0.03), 0, 0.6, 0.036, { rz: 0.62 }); b.box(0.04, 0.34, 0.05, BRASS, 0.52, 0.94, 0.06);
    for (const e of [-1, 1]) { b.box(0.05, 0.3, 0.015, IRON, e * 0.42, 2, 0.05); b.cyl(0.055, 0.055, 0.03, IRON, e * 0.42, 2.27, 0.045, { rx: Math.PI / 2, seg: 14 }); } b.box(2.6, 0.05, 0.02, IRON, 0.64, 2.2, 0.03); b.pop();
  }
  /** The bedroom's front wall, cut to the slope of the roof, with a cased doorway. */
  private bedWall(screen: Builder) {
    const { z, a, b: c } = BED_WALL, slope = (p: number, q: number, lo: number) => screen.fin([[p, lo], [q, lo], [q, vault(q)], [p, vault(p)]], 0.12, UP.plaster, 0, Y, z);
    slope(SPINE + 0.02, a, 0); slope(a, c, 2.14); slope(c, X1, 0);
    for (const e of [-1, 1]) { screen.box(0.12, 2.16, 0.2, UP.beam, e < 0 ? a : c, Y, z); for (const [p, q] of [[SPINE + 0.07, a - 0.06], [c + 0.06, X1]]) { screen.box(q - p, 0.86, 0.02, UP.panelColor, (p + q) / 2, Y + 0.02, z + e * 0.07); screen.box(q - p, 0.055, 0.05, UP.wood, (p + q) / 2, Y + 0.86, z + e * 0.075); } screen.box(X1 - SPINE, 0.15, 0.04, UP.beam, (X1 + SPINE) / 2, Y + 2.52, z + e * 0.07); }
    screen.box(c - a + 0.3, 0.16, 0.22, UP.beam, (a + c) / 2, Y + 2.12, z);
    // The door slides along an iron rail inside, so nothing swings into the room.
    this.slide(screen, c + 0.66, Y + 0.03, z - 0.14, Math.PI, UP.paint);
    return [box(SPINE, a, z - 0.08, z + 0.08), box(c, X1, z - 0.08, z + 0.08), box(c, c + 1.28, z - 0.2, z)];
  }

  /** Boxed stairs up the west wall, with cupboards and bookshelves let into their side. */
  stairs(b: Builder, open: boolean) {
    const s = H.stairs, n = 17, long = s.z1 - s.z0, run = long / n, rise = Y / n, w = s.x1 - s.x0, st = DOWN, r = dice(5), f = w / 2;
    // In this frame x climbs away from the foot, and +z is the open side.
    b.push((s.x0 + s.x1) / 2, 0, s.z1, Math.PI / 2);
    for (let i = 0; i < n; i++) {
      const x = run * (i + 0.5), top = rise * (i + 1); b.box(run, top - 0.045, w - 0.02, i % 2 ? 0xe9dabd : 0xe4d4b5, x, 0, 0); b.box(run + 0.035, 0.05, w + 0.04, st.wood, x - 0.015, top - 0.05, 0.01, { r: 0.008 });
      b.box(run + 0.012, 0.01, w * 0.58, 0x8a3f35, x - 0.012, top, 0); b.box(0.012, rise - 0.05, w * 0.58, 0x7a352c, x - run / 2 - 0.008, top - rise, 0); for (const e of [-1, 1]) b.box(run + 0.012, 0.004, 0.05, 0xe0b36a, x - 0.012, top + 0.01, e * w * 0.25); b.cyl(0.008, 0.008, w * 0.64, BRASS, x - run / 2 - 0.012, top - rise - w * 0.32 + 0.015, 0, { rx: Math.PI / 2, seg: 5 });
      for (const e of [-0.08, 0.08]) { b.cyl(0.016, 0.024, 0.36, CREAM, x + e, top, f - 0.045, { seg: 6 }); b.sphere(0.03, CREAM, x + e, top + 0.37, f - 0.045, { sy: 0.7, seg: 6, rings: 4 }); b.cyl(0.024, 0.016, 0.45, CREAM, x + e, top + 0.38, f - 0.045, { seg: 6 }); }
    }
    const a = Math.atan2(Y, long); for (const e of [1, -1]) b.box(Math.hypot(long, Y), 0.075, 0.09, st.beam, long / 2, Y / 2 + 0.93, e * (f - 0.045), { rz: a, r: 0.02 }); b.box(0.15, 1.2, 0.15, st.beam, -0.07, 0.05, f - 0.045, { r: 0.015 }); b.sphere(0.1, st.wood, -0.07, 1.33, f - 0.045, { seg: 10, rings: 7 });
    // Under the landing: a boot room behind a panelled door. Under the flight: shelves that step up with it.
    const cx = long + 0.79; b.box(1.58, 3.05, w - 0.02, 0xe9dabd, cx, 0, 0); b.box(1.0, 2.1, 0.03, st.beam, cx, 0.05, f); b.box(0.86, 2.0, 0.03, st.paint, cx, 0.06, f + 0.012); for (const y of [0.2, 1.12]) b.box(0.6, 0.76, 0.02, shade(st.paint, 0.09), cx, y, f + 0.03); b.sphere(0.036, BRASS, cx - 0.35, 1.02, f + 0.06, { seg: 8, rings: 6 }); b.box(1.5, 0.14, 0.03, st.beam, cx, 2.9, f);
    for (let j = 0; j < 4; j++) {
      const x = long - 0.62 - j * 1.16, top = rise * Math.floor((x - 0.54) / run) - 0.16; if (top < 0.42) continue;
      b.box(1.06, top - 0.06, 0.02, 0x4a3220, x, 0.08, f - 0.004); for (const e of [-1, 1]) b.box(0.055, top, 0.12, st.wood, x + e * 0.53, 0.05, f + 0.05); b.box(1.12, 0.055, 0.13, st.wood, x, top + 0.03, f + 0.05);
      const rows = Math.max(1, Math.floor(top / 0.46)); for (let i = 0; i < rows; i++) { const y = 0.08 + i * (top - 0.04) / rows; b.box(1.02, 0.035, 0.12, st.wood, x, y, f + 0.045); b.push(0, 0, f + 0.05); b.push(x, 0, 0); goods(b, (['books', 'plants', 'books', 'cups', 'records', 'books'] as Goods[])[(i * 2 + j) % 6], 0.92, y + 0.035, 0, st, r, Math.min(0.3, top / rows - 0.12)); b.pop(); b.pop(); }
    }
    if (!open) { for (const e of [-1, 1]) b.cyl(0.03, 0.045, 0.95, BRASS, -0.24, 0.05, e * 0.55, { seg: 9 }); b.box(0.045, 0.06, 1.1, 0x9c2f2a, -0.24, 0.82, 0); }
    b.pop();
  }

  /** The great room: a stone breast two storeys tall, deep seats round the fire, window seats and books. */
  living(b: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(DOWN, choice), r = dice(31), z = HEARTH, tall = this.has('upper'), top = tall ? GREAT + 0.12 : TALL[0], cx = -24.4;
    lamp.pool(cx, z, 3, 0xffbf80, { y: 0.1, strength: 0.34 }); lamp.pool(-22.6, -9.3, 2.4, 0xffcf92, { y: 0.09, strength: 0.2 });
    b.push(cx + 0.1, 0.056, z, Math.PI / 2); rug(b, 4.2, 3.3, { ...st, paint: choice ? collections[choice].cloth : 0xe3d0a8, accent: choice ? collections[choice].accent : 0x2f5f63 }); b.pop();
    this.on(b, 'west', z, 0, () => {
      // Field stones, course by course, narrowing above the mantel and running up to the rafters.
      const stack = (y0: number, y1: number, wide: number, deep: number) => { b.box(wide, y1 - y0, deep - 0.06, 0x8d8273, 0, y0, (deep - 0.06) / 2, { k: 'stone' }); for (let y = y0; y < y1 - 0.05;) { const h = Math.min(0.17 + r() * 0.12, y1 - y); for (let x = -wide / 2; x < wide / 2 - 0.03;) { const w = Math.min(0.24 + r() * 0.34, wide / 2 - x), m = x + w / 2; if (w > 0.05 && !(y < 0.98 && Math.abs(m) < 0.62 + w / 2 - 0.05)) b.box(w - 0.02, h - 0.02, 0.09, shade(STONES[Math.floor(r() * 5)], (r() - 0.5) * 0.06), m, y, deep - 0.05 + r() * 0.025, { k: 'stone' }); x += w; } for (const e of [-1, 1]) b.box(0.06, h - 0.02, deep - 0.04, STONES[Math.floor(r() * 5)], e * (wide / 2 + 0.01), y, deep / 2, { k: 'stone' }); y += h; } };
      stack(0.05, 1.14, 2.7, 0.56); stack(1.3, top, 2.5, 0.42);
      b.box(1.24, 0.95, 0.12, 0x211c19, 0, 0.1, 0.5); b.box(1.42, 0.16, 0.14, STONES[2], 0, 1.0, 0.54, { r: 0.02, k: 'stone' }); b.box(3, 0.14, 0.72, st.beam, 0, 1.15, 0.36, { r: 0.02 }); b.box(3, 0.1, 1.0, STONES[1], 0, 0.05, 0.62, { r: 0.02, k: 'stone' });
      // Logs burning in an iron grate.
      for (let i = 0; i < 6; i++) b.box(0.02, 0.2, 0.02, IRON, -0.4 + i * 0.16, 0.16, 0.7); b.box(0.92, 0.025, 0.025, IRON, 0, 0.34, 0.7); for (let i = 0; i < 4; i++) b.cyl(0.055, 0.06, 0.74, i % 2 ? 0x6b4630 : 0x55351f, 0, 0.16 + (i > 1 ? 0.1 : 0) - 0.3, 0.58 + (i % 2) * 0.09, { rz: Math.PI / 2 + (i - 1.5) * 0.09, seg: 7 });
      // The screen in a slim timber frame, candles and a clock on the mantel.
      b.box(2.36, 1.36, 0.08, st.wood, 0, 1.47, 0.48, { r: 0.02 }); b.box(2.2, 1.21, 0.02, 0x17191a, 0, 1.545, 0.52); for (const e of [-1, 1]) for (let i = 0; i < 2; i++) { const x = e * (1.2 + i * 0.14), h = 0.12 + i * 0.09; b.cyl(0.05, 0.06, 0.03, BRASS, x, 1.29, 0.6 - i * 0.12, { seg: 9 }); b.cyl(0.028, 0.028, h, CREAM, x, 1.32, 0.6 - i * 0.12, { seg: 7 }); }
      if (tall) { b.cyl(0.52, 0.52, 0.05, st.beam, 0, 4.3, 0.42, { rx: Math.PI / 2, seg: 32 }); b.cyl(0.46, 0.46, 0.02, 0xf4e8cd, 0, 4.32, 0.45, { rx: Math.PI / 2, seg: 32 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; b.box(0.03, i % 3 ? 0.07 : 0.12, 0.012, IRON, Math.sin(a) * 0.38, 4.325 + Math.cos(a) * 0.38 - (i % 3 ? 0.035 : 0.06), 0.475, { rz: -a }); } b.box(0.035, 0.3, 0.012, IRON, 0.08, 4.34, 0.485, { rz: -0.6 }); b.box(0.025, 0.38, 0.012, IRON, -0.12, 4.36, 0.49, { rz: 0.75 }); }
      b.cyl(0.24, 0.19, 0.34, 0xa87848, -1.72, 0.056, 0.62, { seg: 12 }); for (let i = 0; i < 5; i++) b.cyl(0.05, 0.05, 0.52, i % 2 ? 0x6b4630 : 0x82583a, -1.82 + i * 0.05, 0.16, 0.58 + (i % 2) * 0.09, { rz: 0.14 * (i - 2), seg: 6 });
      for (let i = 0; i < 3; i++) { b.cyl(0.01, 0.01, 0.72, IRON, 1.62 + i * 0.07, 0.12, 0.6, { seg: 5 }); b.sphere(0.025, BRASS, 1.62 + i * 0.07, 0.86, 0.6, { seg: 6, rings: 4 }); } b.cyl(0.13, 0.15, 0.05, IRON, 1.69, 0.056, 0.6, { seg: 12 });
    });
    const fire = this.glow[0]; for (let i = 0; i < 7; i++) fire.cone(0.08 + (i % 3) * 0.02, 0.26 + (i % 2) * 0.16, [0xffb14a, 0xff8a3a, 0xffd070][i % 3], X0 + 0.62 + (i % 2) * 0.05, 0.26, z - 0.33 + i * 0.11, { seg: 7 }); lamp.halo(X0 + 0.76, 0.5, z, 1, 0xff9a4c, 0.85); this.shining[0].push({ x: X0 + 0.9, y: 0.6, z, k: 0.8 });
    // Window seats either side of the chimney, with drawers under them.
    const out: AABB[] = []; for (const q of [-18.42, -14.0]) { this.on(b, 'west', q, 0.055, () => { b.box(1.62, 0.4, 0.52, DOWN.paint, 0, 0, 0.27); b.box(1.68, 0.05, 0.57, st.wood, 0, 0.4, 0.285); for (const e of [-1, 1]) { b.box(0.72, 0.26, 0.02, shade(DOWN.paint, 0.08), e * 0.39, 0.07, 0.535); b.sphere(0.022, BRASS, e * 0.39, 0.2, 0.555, { seg: 6, rings: 4 }); b.box(0.4, 0.34, 0.13, e > 0 ? CREAM : st.accent, e * 0.55, 0.56, 0.17, { r: 0.055, rx: -0.25, rz: e * 0.1 }); } b.box(1.58, 0.11, 0.5, st.accent, 0, 0.45, 0.28, { r: 0.04 }); }); out.push(box(X0, X0 + 0.58, q - 0.85, q + 0.85)); }
    // A deep three-seat sofa, loose cushions and a throw, facing the fire.
    const cloth = choice ? st.paint : 0xb5623c, soft = shade(cloth, 0.08); b.push(SOFA + 0.14, 0, z, -Math.PI / 2);
    b.box(2.7, 0.22, 0.92, cloth, 0, 0.17, 0, { r: 0.06, k: 'cloth' }); for (const e of [-1, 1]) for (const f of [-1, 1]) b.cyl(0.045, 0.03, 0.14, st.beam, e * 1.2, 0.056, f * 0.34, { seg: 8 }); b.box(2.7, 0.64, 0.22, cloth, 0, 0.32, -0.38, { r: 0.09, rx: -0.08, k: 'cloth' });
    for (const e of [-1, 1]) { b.box(0.22, 0.44, 0.92, shade(cloth, 0.04), e * 1.3, 0.24, 0, { r: 0.09, k: 'cloth' }); b.box(1.16, 0.15, 0.7, soft, e * 0.595, 0.375, 0.08, { r: 0.06, k: 'cloth' }); b.box(1.12, 0.37, 0.16, soft, e * 0.59, 0.5, -0.25, { r: 0.07, rx: -0.16, k: 'cloth' }); b.box(0.38, 0.34, 0.13, e < 0 ? DOWN.paint : CREAM, e * 1.0, 0.52, -0.11, { r: 0.055, rx: -0.28, rz: -e * 0.16, k: 'cloth' }); for (const f of [-1, 0, 1]) b.sphere(0.016, shade(cloth, -0.12), e * 0.59 + f * 0.3, 0.7, -0.155, { seg: 5, rings: 4, k: 'cloth' }); }
    b.box(0.25, 0.02, 0.52, 0xe9d8b4, 1.3, 0.685, 0.05, { r: 0.008, k: 'cloth' }); b.box(0.02, 0.36, 0.52, 0xe9d8b4, 1.42, 0.34, 0.05, { k: 'cloth' }); for (let i = 0; i < 7; i++) b.box(0.015, 0.07, 0.03, 0xe9d8b4, 1.425, 0.28, -0.17 + i * 0.075, { k: 'cloth' });
    // A long table behind it with a lamp at each end.
    b.box(2.3, 0.045, 0.3, st.wood, 0, 0.74, -0.72, { r: 0.012 }); for (const e of [-1, 1]) { b.box(0.05, 0.74, 0.26, st.beam, e * 1.05, 0.05, -0.72); b.cyl(0.09, 0.11, 0.03, BRASS, e * 0.9, 0.785, -0.72, { seg: 12 }); b.sphere(0.11, e < 0 ? 0x2f5f63 : 0xc7a15a, e * 0.9, 0.91, -0.72, { seg: 12, rings: 8 }); b.cyl(0.11, 0.19, 0.24, st.shade, e * 0.9, 1.05, -0.72, { seg: 16 }); } b.push(-0.1, 0.785, -0.72, 0, 1); goods(b, 'books', 0.5, 0, 0, st, r, 0.2); b.pop(); b.push(0.42, 0.785, -0.72, 0, 0.4); pot(b, CLAY, r); b.pop(); b.pop();
    for (const e of [-1, 1]) this.lit(0, lamp, SOFA + 0.86, 1.1, z + e * 0.9, e > 0);
    // A round table cut from one trunk, and an armchair on either side of the hearth rug.
    const tx = -24.55; b.cyl(0.56, 0.52, 0.09, st.wood, tx, 0.36, z, { seg: 30 }); b.cyl(0.42, 0.42, 0.004, shade(st.wood, 0.07), tx, 0.45, z, { seg: 28 }); b.cyl(0.24, 0.24, 0.003, shade(st.wood, -0.04), tx, 0.454, z, { seg: 24 }); for (let i = 0; i < 3; i++) b.cyl(0.06, 0.045, 0.31, st.beam, tx + Math.sin(i * 2.1) * 0.34, 0.056, z + Math.cos(i * 2.1) * 0.34, { rx: Math.cos(i * 2.1) * 0.12, rz: -Math.sin(i * 2.1) * 0.12, seg: 8 });
    b.box(0.32, 0.045, 0.23, 0x2f5f63, tx - 0.16, 0.457, z + 0.2, { ry: 0.4 }); b.box(0.28, 0.04, 0.2, CREAM, tx - 0.16, 0.502, z + 0.2, { ry: 0.1 }); b.cyl(0.19, 0.19, 0.02, 0x7a5236, tx + 0.18, 0.457, z - 0.12, { seg: 16 }); b.sphere(0.09, 0xe7d7bb, tx + 0.14, 0.55, z - 0.12, { seg: 10, rings: 7 }); for (const f of [-1, 1]) b.cyl(0.04, 0.032, 0.07, st.accent, tx + 0.27, 0.477, z - 0.12 + f * 0.09, { seg: 8 });
    for (const [x, q, ry, c] of [[-24.3, z - 2.45, 0.12, DOWN.paint], [-24.3, z + 2.35, Math.PI - 0.12, 0x7a8c5c]]) { b.push(x, 0.055, q, ry); piece(b, 'armchair', { ...st, paint: c, accent: CREAM }, r); b.pop(); out.push(box(x - 0.46, x + 0.46, Math.min(q, q + Math.sign(z - q) * 0.84), Math.max(q, q + Math.sign(z - q) * 0.84))); }
    // Books floor to beam beside the garden doors, with a ladder; a tall fig by the glass.
    this.on(b, 'back', -25.72, 0.055, () => { b.box(1.9, 2.52, 0.04, st.beam, 0, 0, 0.03); for (const e of [-1, 0, 1]) b.box(0.05, 2.52, 0.36, st.wood, e * 0.93, 0, 0.19); for (let i = 0; i <= 6; i++) { b.box(1.88, 0.04, 0.34, st.wood, 0, i * 0.41, 0.19); if (i < 6) for (const e of [-1, 1]) { b.push(e * 0.465, 0, 0); goods(b, (['books', 'books', 'plants', 'books', 'trophies', 'books', 'cups'] as Goods[])[(i * 2 + (e > 0 ? 1 : 0)) % 7], 0.82, i * 0.41 + 0.04, 0.2, st, r, 0.29); b.pop(); } } b.box(2, 0.1, 0.42, st.beam, 0, 2.5, 0.2, { r: 0.012 }); for (const e of [-1, 1]) b.box(0.045, 2.5, 0.05, shade(st.wood, 0.07), 0.42 + e * 0.2, 0, 0.62, { rx: -0.13 }); for (let i = 0; i < 8; i++) b.box(0.38, 0.03, 0.05, shade(st.wood, 0.07), 0.42, 0.24 + i * 0.29, 0.75 - i * 0.038); });
    out.push(box(X0, -24.75, Z0, Z0 + 0.86));
    const tree = (x: number, q: number, h: number) => { b.cyl(0.24, 0.18, 0.42, 0xb08650, x, 0.056, q, { seg: 14 }); b.cyl(0.21, 0.21, 0.02, 0x4a3220, x, 0.45, q, { seg: 12 }); b.cyl(0.025, 0.04, h * 0.62, 0x7a5c3c, x, 0.44, q, { seg: 6 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, k = 0.12 + (i / 26) * 0.24 * (1.4 - i / 26), y = 0.7 + (i / 26) * (h - 0.6); b.sphere(0.13, i % 2 ? 0x4f7d47 : 0x3f6b3f, x + Math.sin(a) * k, y, q + Math.cos(a) * k, { sx: 1.1, sy: 0.35, sz: 0.75, ry: a, rx: 0.5, seg: 7, rings: 4 }); } out.push(box(x - 0.24, x + 0.24, q - 0.24, q + 0.24)); }; tree(-20.42, -18.95, 2.1);
    // An iron ring of lamps hangs from the rafters.
    const y = tall ? 3.9 : 2.36, lx = -23.4, rope = (tall ? Y + H.upperWall : 3) - y; b.torus(0.72, 0.025, IRON, lx, y, z, { rx: Math.PI / 2, seg: 32 }); b.torus(0.36, 0.018, IRON, lx, y + 0.26, z, { rx: Math.PI / 2, seg: 22 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; b.box(0.018, 0.7, 0.018, IRON, lx + Math.sin(a) * 0.36, y - 0.02, z + Math.cos(a) * 0.36, { rx: -Math.cos(a) * 0.95, rz: Math.sin(a) * 0.95 }); } b.cyl(0.014, 0.014, rope, IRON, lx, y, z, { seg: 6 });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = lx + Math.sin(a) * 0.72, q = z + Math.cos(a) * 0.72; b.cyl(0.04, 0.05, 0.03, BRASS, x, y + 0.01, q, { seg: 8 }); b.cyl(0.022, 0.022, 0.11, CREAM, x, y + 0.04, q, { seg: 6 }); fire.sphere(0.034, 0xffe2a8, x, y + 0.18, q, { sy: 1.5, seg: 6, rings: 5 }); if (i % 2) lamp.halo(x, y + 0.18, q, 0.3, WARM, 0.6); } lamp.fixture(lx, y + 0.1, z, 0.5, WARM, 5, 0.45); this.shining[0].push({ x: lx, y: Math.min(y, 2.9), z, k: 1 });
    // The snug by the stairs: two wing chairs, a chessboard and a reading lamp.
    const sx = -22.7, sz = -8.9; b.push(sx, 0.056, sz); b.cyl(1.55, 1.55, 0.012, 0x8a3f35, 0, 0, 0, { seg: 36 }); b.cyl(1.36, 1.36, 0.005, 0xe6d2a4, 0, 0.012, 0, { seg: 36 }); b.cyl(1.24, 1.24, 0.005, 0xa8503c, 0, 0.017, 0, { seg: 36 }); b.cyl(0.6, 0.6, 0.004, 0xe6d2a4, 0, 0.022, 0, { seg: 28 }); b.pop();
    for (const e of [-1, 1]) { b.push(sx, 0.075, sz + e * 1.35, e > 0 ? Math.PI : 0, 1.05); piece(b, 'armchair', { ...st, paint: e > 0 ? 0x2f5f63 : 0x9a6a3f, accent: CREAM }, r); b.pop(); out.push(box(sx - 0.44, sx + 0.44, Math.min(sz + e * 1.35, sz + e * 0.5), Math.max(sz + e * 1.35, sz + e * 0.5))); }
    b.cyl(0.32, 0.32, 0.04, st.wood, sx, 0.52, sz, { seg: 20 }); b.cyl(0.035, 0.05, 0.46, st.beam, sx, 0.08, sz, { seg: 8 }); b.cyl(0.2, 0.22, 0.03, st.beam, sx, 0.075, sz, { seg: 14 }); b.box(0.36, 0.02, 0.36, st.beam, sx, 0.56, sz); for (let i = 0; i < 64; i++) if ((i + (i >> 3)) % 2) b.box(0.042, 0.003, 0.042, CREAM, sx - 0.147 + (i % 8) * 0.042, 0.58, sz - 0.147 + (i >> 3) * 0.042); for (let i = 0; i < 9; i++) b.cone(0.014, 0.05, i % 2 ? 0x3a2a1e : 0xf6ecd4, sx - 0.147 + ((i * 3) % 8) * 0.042, 0.582, sz - 0.147 + (i % 8) * 0.042, { seg: 6 }); out.push(box(sx - 0.33, sx + 0.33, sz - 0.33, sz + 0.33));
    b.cyl(0.15, 0.17, 0.03, IRON, sx + 0.85, 0.056, sz - 1.15, { seg: 14 }); b.cyl(0.016, 0.016, 1.5, BRASS, sx + 0.85, 0.08, sz - 1.15, { seg: 7 }); b.cyl(0.12, 0.23, 0.24, st.shade, sx + 0.85, 1.52, sz - 1.15, { seg: 16 }); this.lit(0, lamp, sx + 0.85, 1.54, sz - 1.15, true);
    return [...out, box(SOFA - 0.42, SOFA + 1.02, z - 1.4, z + 1.4), box(tx - 0.52, tx + 0.52, z - 0.52, z + 0.52), box(X0, X0 + 1.1, z - 1.5, z + 1.5), box(X0 + 0.38, X0 + 0.86, z + 1.45, z + 1.95), box(X0 + 0.45, X0 + 0.78, z - 1.9, z - 1.45)];
  }

  /** Painted units round two walls, a copper hood, a butler sink at the window and a long stone-topped island. */
  kitchen(b: Builder, lamp: NightBuilder): AABB[] {
    const st = DOWN, r = dice(77), paint = 0x6f8a72, stone = 0xefe6d6, z0 = -11.95, w = Z1 - z0, z = (Z1 + z0) / 2;
    const unit = (q: number, wide: number, drawers: boolean) => { if (drawers) for (let i = 0; i < 3; i++) { b.box(wide - 0.05, 0.2, 0.02, shade(paint, 0.07), q, 0.15 + i * 0.23, 0.64); b.box(wide - 0.17, 0.11, 0.008, shade(paint, 0.12), q, 0.195 + i * 0.23, 0.652); b.cyl(0.012, 0.012, 0.16, BRASS, q, 0.17 + i * 0.23, 0.675, { rz: Math.PI / 2, seg: 6 }); } else { b.box(wide - 0.05, 0.66, 0.02, shade(paint, 0.07), q, 0.15, 0.64); b.box(wide - 0.19, 0.5, 0.008, shade(paint, 0.12), q, 0.23, 0.652); b.cyl(0.012, 0.012, 0.14, BRASS, q + wide * 0.32, 0.6, 0.675, { seg: 6 }); } };
    const tiles = (a: number, c: number, y0: number, rows: number, skip: (x: number, row: number) => boolean) => { for (let row = 0; row < rows; row++) for (let x = a + 0.11 - (row % 2) * 0.1; x < c - 0.05; x += 0.2) { if (x < a + 0.09 || skip(x, row)) continue; b.box(0.19, 0.09, 0.012, shade(r() > 0.86 ? 0xa9c4b4 : 0xf6eeda, (r() - 0.5) * 0.045), x, y0 + row * 0.1, 0.03); } };
    this.on(b, 'east', z, 0.055, () => {
      const at = (v: number) => v - z, c = at(-8.5), f = at(-11.45), end = at(-4.9);
      b.box(w - 0.95, 0.09, 0.56, st.beam, 0.47, 0, 0.3); b.box(w - 0.95, 0.75, 0.62, paint, 0.47, 0.09, 0.32); b.box(w - 0.95, 0.055, 0.7, stone, 0.47, 0.84, 0.35, { r: 0.015 });
      for (let q = f + 0.8, i = 0; q < end - 0.6; q += 0.6, i++) if (Math.abs(q - c) > 0.88) unit(q, 0.6, i % 3 === 0); b.box(w - 0.95, 1.6, 0.012, 0xd6c8a9, 0.47, 0.9, 0.018); tiles(-w / 2 + 0.95, w / 2, 0.905, 15, () => false);
      // An iron range with two ovens under a wide copper hood on timber corbels.
      b.box(1.3, 0.87, 0.7, 0x2c3a3c, c, 0.03, 0.37, { r: 0.02 }); b.box(1.34, 0.045, 0.76, IRON, c, 0.88, 0.38); for (const e of [-1, 1]) { b.box(0.58, 0.5, 0.02, shade(0x2c3a3c, 0.07), c + e * 0.31, 0.13, 0.725); b.box(0.38, 0.2, 0.012, 0xe08a44, c + e * 0.31, 0.29, 0.74); b.cyl(0.016, 0.016, 0.48, BRASS, c + e * 0.31, 0.585 - 0.24, 0.78, { rz: Math.PI / 2, seg: 6 }); for (const u of [-0.2, 0.2]) b.box(0.018, 0.018, 0.05, BRASS, c + e * 0.31 + u, 0.576, 0.757); } for (let i = 0; i < 7; i++) b.cyl(0.03, 0.03, 0.03, BRASS, c - 0.45 + i * 0.15, 0.74, 0.74, { rx: Math.PI / 2, seg: 9 });
      for (const x of [-0.42, 0, 0.42]) for (const d of [0.22, 0.52]) { b.cyl(0.12, 0.12, 0.012, 0x57564f, c + x, 0.925, d, { seg: 14 }); b.torus(0.075, 0.012, 0x3a3935, c + x, 0.94, d, { rx: Math.PI / 2, seg: 12 }); } b.cyl(0.14, 0.14, 0.18, 0xb8693f, c - 0.42, 0.95, 0.52, { seg: 16 }); b.cyl(0.15, 0.15, 0.02, BRASS, c - 0.42, 1.13, 0.52, { seg: 16 }); b.sphere(0.15, 0x2f5f63, c + 0.42, 1.02, 0.24, { sy: 0.85, seg: 12, rings: 8 }); b.cyl(0.03, 0.03, 0.03, BRASS, c + 0.42, 1.14, 0.24, { seg: 8 });
      b.custom(new THREE.CylinderGeometry(0.3, 0.92, 0.56, 4).rotateY(Math.PI / 4), 0xb8693f, c, 2.12, 0.38, { sx: 1.06, sz: 0.62 }); b.box(1.42, 0.14, 0.76, st.beam, c, 1.72, 0.39, { r: 0.015 }); b.box(1.44, 0.03, 0.78, BRASS, c, 1.84, 0.39); b.box(0.46, 0.66, 0.32, 0xa85d37, c, 2.38, 0.22); for (const y of [2.5, 2.78]) b.box(0.48, 0.03, 0.34, BRASS, c, y, 0.22); for (const e of [-1, 1]) b.box(0.1, 0.36, 0.3, st.beam, c + e * 0.62, 1.4, 0.16, { r: 0.02 });
      for (const [q, l, g] of [[at(-10.15), 1.4, 'plates'], [at(-6.65), 1.5, 'jars']] as [number, number, Goods][]) { b.push(q, 0, 0.02); shelf(b, l, 1.5, g, st, r, 3); b.pop(); }
      b.box(0.38, 0.03, 0.28, shade(st.wood, 0.1), at(-6.9), 0.897, 0.4); b.sphere(0.13, 0xc88a4c, at(-6.9), 0.98, 0.4, { sx: 1.3, sy: 0.7, seg: 9, rings: 6 }); b.box(0.24, 0.3, 0.3, st.accent, at(-10.3), 0.897, 0.3, { r: 0.05 }); b.cyl(0.05, 0.06, 0.1, IRON, at(-10.3), 0.93, 0.5, { seg: 8 }); b.cyl(0.18, 0.1, 0.1, CREAM, at(-6.1), 0.897, 0.36, { seg: 14 }); for (let i = 0; i < 5; i++) b.sphere(0.06, [0xc9452f, 0xe0a63e, 0x86a24f][i % 3], at(-6.1) + Math.sin(i * 1.3) * 0.08, 1.02, 0.36 + Math.cos(i * 1.3) * 0.08, { seg: 7, rings: 5 });
      // The fridge stands in a tall painted housing with a wine rack over it.
      b.box(0.98, 2.72, 0.72, paint, f, 0, 0.37); b.box(0.84, 1.8, 0.04, 0xe6dcc6, f, 0.1, 0.73, { r: 0.04 }); b.box(0.82, 0.02, 0.02, 0xbfb08d, f, 0.78, 0.755); for (const y of [0.5, 1.1]) b.box(0.035, 0.24, 0.05, BRASS, f + 0.32, y, 0.77); for (let i = 0; i < 3; i++) b.box(0.1, 0.12, 0.008, [0xd9805a, 0x5b7f8b, 0xf4ead2][i], f - 0.2 + i * 0.14, 1.42 + (i % 2) * 0.06, 0.755); for (let i = 0; i < 8; i++) { const x = f - 0.3 + (i % 4) * 0.2, y = 2.14 + Math.floor(i / 4) * 0.24; b.cyl(0.085, 0.085, 0.03, st.beam, x, y, 0.73, { rx: Math.PI / 2, seg: 12 }); if (i % 3) b.cyl(0.05, 0.05, 0.06, 0x3a5a40, x, y, 0.75, { rx: Math.PI / 2, seg: 10 }); } b.box(1.06, 0.09, 0.8, st.wood, f, 2.72, 0.39);
    });
    // Along the front, the sink looks out at the street.
    const k = -15.4, fx0 = -17.05, fw = X1 - 0.62 - fx0; this.on(b, 'front', fx0 + fw / 2, 0.055, () => {
      const at = (v: number) => fx0 + fw / 2 - v; b.box(fw, 0.09, 0.56, st.beam, 0, 0, 0.3); b.box(fw, 0.75, 0.62, paint, 0, 0.09, 0.32); b.box(fw + 0.04, 0.055, 0.7, stone, 0.02, 0.84, 0.35, { r: 0.015 }); for (let q = -fw / 2 + 0.31, i = 0; q < fw / 2 - 0.2; q += 0.6, i++) if (Math.abs(q - at(k)) > 0.6) unit(q, 0.6, i % 2 === 0);
      const s = at(k); b.box(0.9, 0.28, 0.6, 0xf8f2e4, s, 0.66, 0.42, { r: 0.03 }); b.box(0.76, 0.012, 0.44, 0xb9c4bf, s, 0.935, 0.42); b.cyl(0.02, 0.02, 0.26, BRASS, s, 0.89, 0.1, { seg: 7 }); b.torus(0.08, 0.016, BRASS, s, 1.15, 0.18, { ry: Math.PI / 2, seg: 12 }); for (const e of [-1, 1]) { b.cyl(0.015, 0.015, 0.1, BRASS, s + e * 0.14, 0.89, 0.1, { seg: 6 }); b.box(0.36, 0.5, 0.02, shade(paint, 0.07), s + e * 0.2, 0.14, 0.64); }
      b.push(at(-16.7), 0.895, 0.3, 0, 0.5); pot(b, CLAY, r); b.pop(); b.box(0.4, 0.02, 0.3, st.wood, at(-14.4), 0.897, 0.36); for (let i = 0; i < 4; i++) b.cyl(0.1, 0.1, 0.012, 0xfff5dc, at(-14.52) + i * 0.07, 0.93, 0.36, { rz: Math.PI / 2 - 0.15, seg: 14 });
    });
    // The island: stone over painted panels, stools along one side, copper pans on a rack above.
    const ix = -16.05, iz = -8.6; b.push(ix, 0.055, iz); b.box(0.84, 0.84, 2.3, 0x2f5f63, 0, 0, 0); b.box(0.78, 0.09, 2.24, st.beam, 0, 0, 0); b.box(1.24, 0.065, 2.6, stone, -0.12, 0.84, 0, { r: 0.02 }); for (let i = 0; i < 4; i++) { b.box(0.012, 0.6, 0.48, shade(0x2f5f63, 0.07), 0.425, 0.15, -0.84 + i * 0.56); b.sphere(0.022, BRASS, 0.445, 0.66, -0.84 + i * 0.56, { seg: 6, rings: 4 }); b.box(0.012, 0.6, 0.48, shade(0x2f5f63, 0.05), -0.425, 0.15, -0.84 + i * 0.56); }
    for (const q of [-0.8, 0, 0.8]) { b.cyl(0.19, 0.18, 0.06, 0xb5623c, -0.98, 0.62, q, { seg: 16 }); b.cyl(0.2, 0.2, 0.02, st.wood, -0.98, 0.6, q, { seg: 16 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; b.cyl(0.02, 0.022, 0.62, st.beam, -0.98 + Math.sin(a) * 0.15, 0, q + Math.cos(a) * 0.15, { rx: -Math.cos(a) * 0.1, rz: Math.sin(a) * 0.1, seg: 6 }); } b.torus(0.15, 0.012, BRASS, -0.98, 0.22, q, { rx: Math.PI / 2, seg: 14 }); }
    b.box(0.34, 0.03, 0.5, 0x8a5c3a, 0.12, 0.905, -0.7); for (let i = 0; i < 3; i++) b.sphere(0.055, 0xc9452f, 0.07 + (i % 2) * 0.1, 0.98, -0.82 + i * 0.12, { seg: 7, rings: 5 }); b.cyl(0.24, 0.14, 0.11, st.wood, -0.05, 0.905, 0.1, { seg: 18 }); for (let i = 0; i < 7; i++) b.sphere(0.065, [0xe0a63e, 0xd9743a, 0x86a24f][i % 3], -0.05 + Math.sin(i) * 0.11, 1.03, 0.1 + Math.cos(i) * 0.11, { seg: 7, rings: 5 }); b.cyl(0.07, 0.06, 0.2, CREAM, 0.16, 0.905, 0.8, { seg: 10 }); for (let i = 0; i < 4; i++) b.cyl(0.012, 0.012, 0.3, i % 2 ? st.wood : BRASS, 0.16 + 0.02 * (i - 1.5), 0.98, 0.8, { rz: 0.16 * (i - 1.5), seg: 5 });
    b.box(0.05, 0.05, 2.2, IRON, 0.1, 2.3, 0); for (const e of [-1, 1]) b.cyl(0.012, 0.012, 0.6, IRON, 0.1, 2.33, e * 1.0, { seg: 5 }); for (let i = 0; i < 5; i++) { const q = -0.4 + i * 0.2; b.box(0.014, 0.16, 0.014, IRON, 0.1, 2.14, q); if (i % 2) b.cyl(0.11, 0.08, 0.1, 0xb8693f, 0.1, 2.05, q, { seg: 12 }); else b.sphere(0.07, 0x7a8c5c, 0.1, 2.08, q, { sy: 1.5, seg: 7, rings: 5 }); } b.pop();
    for (const f of [-0.85, 0.85]) { pendant(b, ix - 0.1, iz + f, 2.9, 1.95, 0xb8693f); this.lit(0, lamp, ix - 0.1, 1.92, iz + f, true); } lamp.pool(ix, iz, 2.4, 0xffcf92, { y: 0.1, strength: 0.26 });
    return [box(X1 - 0.76, X1, z0, Z1), box(fx0, X1, Z1 - 0.72, Z1), box(ix - 0.75, ix + 0.52, iz - 1.32, iz + 1.32), box(ix - 1.2, ix - 0.7, iz - 1.02, iz + 1.02)];
  }

  /** A long farmhouse table by the garden windows. Plates are kept where the meals appear. */
  dining(b: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(DOWN, choice), { x, z } = TABLE, r = dice(8);
    lamp.pool(x, z, 2.6, 0xffcf92, { y: 0.1, strength: 0.3 }); b.push(x, 0.056, z); rug(b, 3.9, 2.9, { ...st, paint: choice ? collections[choice].cloth : 0x2f5f63, accent: choice ? collections[choice].accent : 0xe3c88c }); b.pop();
    b.box(2.7, 0.07, 0.98, st.wood, x, 0.735, z, { r: 0.02 }); for (let i = -1; i <= 1; i++) b.box(2.66, 0.003, 0.008, shade(st.wood, -0.14), x, 0.805, z + i * 0.245); for (const e of [-1, 1]) { for (const f of [-1, 1]) b.box(0.09, 0.78, 0.1, st.beam, x + e * 1.02, 0.02, z + f * 0.2, { rx: f * 0.42 }); b.box(0.12, 0.08, 0.84, st.beam, x + e * 1.02, 0.66, z); } b.box(2.04, 0.08, 0.07, st.beam, x, 0.36, z);
    b.box(2.72, 0.006, 0.24, choice ? st.paint : 0xe9d8b4, x, 0.806, z, { k: 'cloth' }); for (const e of [-1, 1]) for (const f of [0, 1]) b.box(0.05, 0.004, 0.24, st.accent, x + e * (1.24 - f * 0.1), 0.813, z);
    for (const e of [-1, 1]) for (const d of [-0.45, 0.45]) { b.push(0, 0.05, 0); chair(b, x + d, z + e * 0.78, e > 0 ? Math.PI : 0, st, e * d > 0 ? st.accent : 0x7a8c5c); b.pop(); }
    for (const q of lodgeDinner) { const pz = z + Math.sign(q.z - z) * 0.255; b.cyl(0.2, 0.16, 0.02, 0xfff5dc, q.x, 0.812, pz, { seg: 18 }); b.torus(0.18, 0.006, 0x2f5f63, q.x, 0.833, pz, { rx: Math.PI / 2, seg: 18 }); b.cyl(0.04, 0.032, 0.11, shade(st.accent, 0.1), q.x + 0.27, 0.806, pz, { seg: 8 }); }
    for (const e of [-1, 0, 1]) { const q = x + e * 1.02; if (e) { b.cyl(0.05, 0.065, 0.04, BRASS, q, 0.812, z, { seg: 10 }); b.cyl(0.022, 0.026, 0.24, CREAM, q, 0.85, z, { seg: 8 }); this.glow[0].sphere(0.022, 0xffd070, q, 1.12, z, { sy: 1.7, seg: 6, rings: 4 }); } else { b.cyl(0.07, 0.1, 0.18, 0x5b7f8b, q, 0.812, z, { seg: 12 }); for (let i = 0; i < 9; i++) { const a = i * 0.7, k = 0.05 + (i % 3) * 0.035; b.cyl(0.007, 0.007, 0.2, 0x5f8a4c, q + Math.sin(a) * k * 0.6, 0.97, z + Math.cos(a) * k * 0.6, { seg: 4 }); b.sphere(0.055, [0xe07a5a, 0xf0c25a, 0xf4ead2][i % 3], q + Math.sin(a) * k, 1.17 + (i % 3) * 0.05, z + Math.cos(a) * k, { seg: 7, rings: 5 }); } } }
    // Three glass globes hang from a timber bar.
    b.box(2.1, 0.08, 0.1, st.beam, x, 2.66, z, { r: 0.015 }); for (const e of [-1, 1]) b.cyl(0.01, 0.01, 0.24, IRON, x + e * 0.8, 2.72, z, { seg: 5 }); for (const e of [-1, 0, 1]) { b.cyl(0.008, 0.008, 0.24, IRON, x + e * 0.8, 2.44, z, { seg: 5 }); b.cyl(0.05, 0.07, 0.07, BRASS, x + e * 0.8, 2.39, z, { seg: 10 }); b.dome(0.17, st.shade, x + e * 0.8, 2.27, z, 1.5, { seg: 16 }); this.lit(0, lamp, x + e * 0.8, 2.24, z, !e); }
    // A cushioned bench runs under the garden window; a dresser and a drinks cabinet stand by.
    this.on(b, 'back', x, 0.055, () => { b.box(3.6, 0.4, 0.5, 0x6f8a72, 0, 0, 0.27); b.box(3.66, 0.05, 0.55, st.wood, 0, 0.4, 0.28); for (let i = 0; i < 4; i++) { const q = -1.35 + i * 0.9; b.box(0.8, 0.27, 0.02, shade(0x6f8a72, 0.08), q, 0.07, 0.525); b.box(0.88, 0.1, 0.48, i % 2 ? 0xe3d0a8 : shade(0xe3d0a8, -0.05), q, 0.45, 0.28, { r: 0.035 }); b.box(0.4, 0.32, 0.13, [st.accent, 0x2f5f63, CREAM, 0x7a8c5c][i], q + (i - 1.5) * 0.14, 0.55, 0.16, { r: 0.055, rx: -0.25, rz: (i - 1.5) * 0.07 }); } });
    this.on(b, 'east', -18.35, 0.055, () => { b.push(0, 0, 0.27); chest(b, 1.5, 0.86, 0.44, { ...DOWN, paint: 0x2f5f63 }, 0x2f5f63); b.pop(); b.box(1.44, 1.2, 0.04, shade(0x2f5f63, -0.04), 0, 0.9, 0.05); for (const e of [-1, 1]) b.box(0.05, 1.2, 0.26, st.wood, e * 0.7, 0.9, 0.15); for (let i = 0; i < 3; i++) { b.box(1.4, 0.035, 0.25, st.wood, 0, 0.92 + i * 0.4, 0.15); goods(b, (['plates', 'cups', 'plates'] as Goods[])[i], 1.24, 0.955 + i * 0.4, 0.15, st, r, 0.3); } b.box(1.56, 0.09, 0.34, st.beam, 0, 2.1, 0.17, { r: 0.012 }); });
    this.on(b, 'east', -13.55, 0.055, () => { b.push(0.1, 0, 0.27); chest(b, 1.0, 0.86, 0.42, DOWN, 0x9a6a3f); b.pop(); for (let i = 0; i < 5; i++) { b.cyl(0.042, 0.045, 0.2, [0x3a5a40, 0x7a3b2c, 0xc7a15a][i % 3], -0.22 + i * 0.12, 0.9, 0.2 + (i % 2) * 0.1, { seg: 9 }); b.cyl(0.015, 0.03, 0.1, [0x3a5a40, 0x7a3b2c, 0xc7a15a][i % 3], -0.22 + i * 0.12, 1.1, 0.2 + (i % 2) * 0.1, { seg: 7 }); } });
    return [box(x - 1.38, x + 1.38, z - 0.52, z + 0.52), box(x - 0.74, x + 0.74, z - 1.05, z + 1.05), box(x - 1.86, x + 1.86, Z0, Z0 + 0.56), box(X1 - 0.52, X1, -19.2, -17.55), box(X1 - 0.52, X1, -14.05, -12.95)];
  }

  /** The bedroom under the slope of the roof: a tall upholstered bed, a wall of wardrobes and a day bed at the window. */
  bedroom(b: Builder, screen: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(UP, choice), x = BED.x, r = dice(14), out = this.bedWall(screen);
    b.push(x, Y + 0.022, -16.9); rug(b, 4.2, 3.2, { ...st, paint: choice ? collections[choice].cloth : 0xe6d6b8, accent: choice ? collections[choice].accent : 0xc97b55 }); b.pop();
    b.box(1.98, 0.3, 2.2, st.wood, x, Y + 0.06, Z0 + 1.12, { r: 0.03 }); b.box(1.82, 0.2, 2.02, 0xfbf5e6, x, Y + 0.36, Z0 + 1.12, { r: 0.08 });
    // A buttoned headboard that fills the space between the windows, with a carved timber cap.
    b.box(2.5, 1.5, 0.1, st.wood, x, Y + 0.04, Z0 + 0.07, { r: 0.02 }); const head = choice ? st.paint : 0x5f7a5c; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) b.box(0.375, 0.46, 0.08, shade(head, (i + j) % 2 ? 0.05 : 0.09), x - 0.95 + i * 0.38, Y + 0.56 + j * 0.47, Z0 + 0.14, { r: 0.035 }); b.box(2.62, 0.09, 0.16, st.beam, x, Y + 1.52, Z0 + 0.09, { r: 0.015 });
    for (const e of [-1, 1]) { b.box(0.74, 0.19, 0.42, 0xfaf3e2, x + e * 0.45, Y + 0.56, Z0 + 0.35, { r: 0.08 }); b.box(0.5, 0.34, 0.13, e < 0 ? st.accent : 0xe9d8b4, x + e * 0.44, Y + 0.6, Z0 + 0.24, { r: 0.06, rx: -0.3, k: 'cloth' }); b.cyl(0.04, 0.03, 0.09, st.beam, x + e * 0.88, Y + 0.01, Z0 + 2.12, { seg: 8 }); }
    this.on(b, 'back', x, Y, () => picture(b, 1.3, 0.56, 0, 1.82, FACE, st, r));
    for (const e of [-1, 1]) { const q = x + e * 1.52; b.push(q, Y + 0.02, Z0 + 0.27); chest(b, 0.52, 0.52, 0.42, st); b.cyl(0.08, 0.095, 0.03, BRASS, 0, 0.52, 0, { seg: 12 }); b.lathe([[0.04, 0], [0.1, 0.07], [0.09, 0.15], [0.03, 0.2]], st.accent, 0, 0.55, 0, { seg: 14 }); b.cyl(0.1, 0.18, 0.22, UP.shade, 0, 0.75, 0, { seg: 16 }); b.pop(); this.lit(1, lamp, q, Y + 0.84, Z0 + 0.27, e < 0); lamp.pool(q, Z0 + 0.7, 1.1, 0xffcf92, { y: Y + 0.05, strength: 0.28 }); }
    b.box(0.2, 0.035, 0.15, 0x8a3f35, x - 1.42, Y + 0.54, Z0 + 0.43, { ry: 0.3 });
    // A bench at its foot.
    const bz = Z0 + 2.68; b.box(1.5, 0.13, 0.42, st.accent, x, Y + 0.38, bz, { r: 0.05 }); b.box(1.46, 0.06, 0.38, st.wood, x, Y + 0.33, bz); for (const e of [-1, 1]) for (const f of [-1, 1]) b.cyl(0.03, 0.02, 0.33, st.beam, x + e * 0.66, Y + 0.02, bz + f * 0.14, { seg: 7 }); b.box(0.5, 0.05, 0.36, 0xe9d8b4, x + 0.3, Y + 0.51, bz, { r: 0.02, ry: 0.06, k: 'cloth' });
    // Wardrobes across the front wall, slatted doors under a cornice.
    const wx = -15.03, ww = 3.44; b.push(wx, Y + 0.02, BED_WALL.z - 0.08, Math.PI); b.box(ww, 2.2, 0.56, st.paint, 0, 0.06, 0.29); b.box(ww - 0.06, 0.07, 0.5, st.beam, 0, 0, 0.28); b.box(ww + 0.12, 0.11, 0.66, st.wood, 0, 2.26, 0.32, { r: 0.015 }); for (let i = 0; i < 6; i++) { const q = -ww / 2 + ww * (i + 0.5) / 6; if (i === 2 || i === 3) { b.box(ww / 6 - 0.03, 2.06, 0.02, st.wood, q, 0.12, 0.575); b.box(ww / 6 - 0.13, 1.92, 0.01, 0xc9dad5, q, 0.19, 0.588); } else { b.box(ww / 6 - 0.03, 2.06, 0.02, shade(st.paint, 0.05), q, 0.12, 0.575); for (let j = 0; j < 14; j++) b.box(ww / 6 - 0.15, 0.09, 0.014, shade(st.paint, 0.11), q, 0.22 + j * 0.135, 0.588, { rx: -0.2 }); } b.cyl(0.011, 0.011, 0.22, BRASS, q + (i % 2 ? -1 : 1) * 0.25, 1.02, 0.61, { seg: 6 }); } b.box(0.7, 0.24, 0.42, 0xa87848, -1.2, 2.37, 0.3, { r: 0.04 }); b.box(0.5, 0.2, 0.36, 0xc9b58c, -0.4, 2.37, 0.3, { r: 0.03 }); b.pop();
    // A dressing table under the ridge wall and a day bed under the east window.
    b.push(SPINE + 0.13, Y + 0.02, -16.4, Math.PI / 2); b.box(1.4, 0.05, 0.46, st.wood, 0, 0.7, 0.27, { r: 0.012 }); b.box(1.3, 0.15, 0.4, st.paint, 0, 0.55, 0.26); for (const e of [-1, 1]) { for (const d of [0.12, 0.42]) b.cyl(0.04, 0.022, 0.55, st.beam, e * 0.6, 0, d, { seg: 7 }); b.sphere(0.022, BRASS, e * 0.3, 0.625, 0.475, { seg: 6, rings: 4 }); } b.cyl(0.4, 0.4, 0.04, BRASS, 0, 1.3, 0.03, { rx: Math.PI / 2, seg: 32 }); b.cyl(0.365, 0.365, 0.014, 0xc9dad5, 0, 1.31, 0.055, { rx: Math.PI / 2, seg: 32 }); for (let i = 0; i < 3; i++) b.cyl(0.03, 0.035, 0.1 + i * 0.03, [st.accent, 0x8fae9f, CREAM][i], 0.4 + i * 0.09, 0.75, 0.24, { seg: 8 }); b.push(-0.48, 0.75, 0.25, 0, 0.36); pot(b, CLAY, r); b.pop(); b.cyl(0.21, 0.19, 0.08, st.accent, 0, 0.42, 0.82, { seg: 16 }); for (let i = 0; i < 3; i++) b.cyl(0.02, 0.016, 0.42, st.beam, Math.sin(i * 2.1) * 0.13, 0, 0.82 + Math.cos(i * 2.1) * 0.13, { seg: 6 }); b.pop();
    this.on(b, 'east', -15.6, Y + 0.02, () => { b.box(2.5, 0.34, 0.62, st.paint, 0, 0, 0.33); b.box(2.56, 0.05, 0.68, st.wood, 0, 0.34, 0.34); for (let i = 0; i < 3; i++) b.box(0.74, 0.22, 0.02, shade(st.paint, 0.08), -0.82 + i * 0.82, 0.06, 0.645); b.box(2.44, 0.13, 0.6, 0xe9d8b4, 0, 0.39, 0.34, { r: 0.05, k: 'cloth' }); for (const e of [-1, 1]) { b.box(0.16, 0.4, 0.44, st.accent, e * 1.1, 0.52, 0.32, { r: 0.07, rz: e * 0.22 }); b.box(0.44, 0.34, 0.14, e < 0 ? CREAM : 0x5f7a5c, e * 0.62, 0.52, 0.16, { r: 0.06, rx: -0.25 }); } b.box(0.7, 0.03, 0.56, 0xc97b55, 0.1, 0.52, 0.36, { r: 0.012 }); });
    b.push(-13.75, Y + 0.02, -18.85, 0, 1.3); pot(b, CLAY, r); b.pop();
    // A paper moon over the bed's foot.
    b.cyl(0.006, 0.006, 1.6, IRON, x, Y + 2.3, -16.2, { seg: 4 }); b.sphere(0.27, 0xfbf0d6, x, Y + 2.2, -16.2, { seg: 18, rings: 12, sy: 0.86 }); for (let i = -2; i <= 2; i++) b.torus(Math.cos(i * 0.42) * 0.272, 0.004, 0xd8c8a4, x, Y + 2.2 + Math.sin(i * 0.42) * 0.232, -16.2, { rx: Math.PI / 2, seg: 20 }); lamp.fixture(x, Y + 2.2, -16.2, 0.8, WARM, 4, 0.42); this.shining[1].push({ x, y: 2.2, z: -16.2, k: 0.9 });
    return [...out, box(x - 1.82, x + 1.82, H.hz0, Z0 + 0.55), box(x - 1, x + 1, Z0, Z0 + 2.95), box(wx - ww / 2, X1, BED_WALL.z - 0.72, BED_WALL.z), box(SPINE, SPINE + 0.66, -17.15, -15.65), box(SPINE + 0.7, SPINE + 1.2, -16.65, -16.15), box(X1 - 0.7, X1, -16.9, -14.3), box(-14.1, X1, -19.38, -18.5)];
  }

  /** A freestanding bath in the front window, a glazed rain shower and a long double basin. */
  bathroom(b: Builder, screen: Builder, lamp: NightBuilder): AABB[] {
    const st = UP, sx = BATH_WALL.x, r = dice(3), teal = 0x47797a, tile = dice(9), zb = BED_WALL.z, { a, b: c } = BATH_WALL, high = vault(sx) - 0.05, out = this.has('bedroom') ? [] : this.bedWall(screen);
    for (const [p, q, lo] of [[zb, a, 0], [c, Z1, 0], [a, c, 2.14]]) { screen.box(0.12, high - lo, q - p, st.plaster, sx, Y + lo, (p + q) / 2); if (!lo) for (const e of [-1, 1]) { screen.box(0.02, 0.86, q - p - 0.05, e > 0 ? 0xf0e8d6 : st.panelColor, sx + e * 0.07, Y + 0.02, (p + q) / 2); screen.box(0.05, 0.055, q - p, e > 0 ? teal : st.wood, sx + e * 0.075, Y + 0.86, (p + q) / 2); } }
    for (const z of [a, c]) screen.box(0.2, 2.16, 0.12, st.beam, sx, Y, z); screen.box(0.22, 0.16, c - a + 0.3, st.beam, sx, Y + 2.12, (a + c) / 2); for (const e of [-1, 1]) screen.box(0.04, 0.15, Z1 - zb, st.beam, sx + e * 0.07, Y + 2.52, (Z1 + zb) / 2); out.push(box(sx - 0.08, sx + 0.08, zb, a), box(sx - 0.08, sx + 0.08, c, Z1));
    this.slide(screen, sx + 0.14, Y + 0.03, c + 0.66, Math.PI / 2, teal);
    // Small tiles laid in a star pattern.
    const w = X1 - sx - 0.1, l = Z1 - zb - 0.08, nx = 12, nz = 24, tw = w / nx, tz = l / nz; b.box(w, 0.012, l, 0x9a9484, sx + 0.08 + w / 2, Y + 0.022, zb + 0.07 + l / 2); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const k = (i % 3 === 1 && j % 3 === 1), e = i === 0 || j === 0 || i === nx - 1 || j === nz - 1; b.box(tw - 0.014, 0.006, tz - 0.014, shade(k || e ? teal : (i + j) % 2 ? 0xf3ead6 : 0xe6dcc2, (tile() - 0.5) * 0.05), sx + 0.08 + tw * (i + 0.5), Y + 0.034, zb + 0.07 + tz * (j + 0.5)); }
    const bx = -15.2, bz = -5.25; b.push(bx, Y + 0.04, bz, Math.PI / 2); b.lathe([[0.5, 0], [0.8, 0.02], [0.92, 0.3], [1, 0.62], [1.05, 0.64], [1.02, 0.67], [0.93, 0.64], [0.82, 0.32], [0.55, 0.16], [0, 0.16]], 0xfaf4e6, 0, 0, 0, { seg: 30, sx: 0.46, sz: 0.94 }); b.lathe([[0.52, 0.01], [0.815, 0.025], [0.935, 0.3], [1.012, 0.6]], teal, 0, 0, 0, { seg: 30, sx: 0.462, sz: 0.944 });
    b.cyl(0.88, 0.88, 0.012, 0xb9d9d6, 0, 0.5, 0, { sx: 0.46, sz: 0.94, seg: 28 }); for (let i = 0; i < 14; i++) b.sphere(0.07 + r() * 0.05, 0xfdfaf0, (r() - 0.5) * 0.44, 0.52, (r() - 0.5) * 1.2, { sy: 0.6, seg: 7, rings: 5 }); b.box(0.98, 0.025, 0.16, st.wood, 0, 0.68, 0.2); b.box(0.12, 0.06, 0.08, 0xf0c7b0, -0.16, 0.705, 0.2); b.cyl(0.03, 0.028, 0.09, CREAM, 0.2, 0.705, 0.2, { seg: 8 }); b.cyl(0.018, 0.018, 0.86, BRASS, 0.58, 0, -0.3, { seg: 7 }); b.cyl(0.016, 0.016, 0.3, BRASS, 0.46, 0.72, -0.3, { rz: Math.PI / 2, seg: 7 }); b.pop();
    b.cyl(0.2, 0.18, 0.04, st.wood, -16.6, Y + 0.46, -5.3, { seg: 14 }); for (let i = 0; i < 3; i++) b.cyl(0.02, 0.016, 0.44, st.beam, -16.6 + Math.sin(i * 2.1) * 0.12, Y + 0.03, -5.3 + Math.cos(i * 2.1) * 0.12, { seg: 6 }); b.box(0.28, 0.12, 0.22, 0xf0e4cc, -16.6, Y + 0.5, -5.3, { r: 0.04 }); b.push(-13.62, Y + 0.04, -4.68, 0, 1.3); pot(b, teal, r); b.pop();
    // Two basins on an oak stand under two round mirrors.
    this.on(b, 'east', -7.9, Y + 0.04, () => { b.box(1.9, 0.055, 0.54, st.wood, 0, 0.76, 0.29, { r: 0.012 }); b.box(1.8, 0.2, 0.46, teal, 0, 0.56, 0.27); b.box(1.8, 0.04, 0.44, st.wood, 0, 0.18, 0.27); for (const e of [-1, 0, 1]) for (const d of [0.09, 0.47]) b.box(0.05, 0.76, 0.05, st.beam, e * 0.9, 0, d); b.box(1.96, 0.42, 0.014, 0xe9e0cc, 0, 0.82, 0.02);
      for (const e of [-1, 1]) { b.lathe([[0.1, 0], [0.19, 0.07], [0.21, 0.13], [0.185, 0.13], [0.1, 0.045], [0, 0.035]], 0xfaf4e6, e * 0.48, 0.815, 0.31, { seg: 18 }); b.cyl(0.013, 0.013, 0.24, BRASS, e * 0.48, 0.815, 0.08, { seg: 6 }); b.cyl(0.011, 0.011, 0.15, BRASS, e * 0.48, 0.97, 0.15, { rx: Math.PI / 2, seg: 6 }); b.cyl(0.32, 0.32, 0.035, BRASS, e * 0.48, 1.36, 0.04, { rx: Math.PI / 2, seg: 28 }); b.cyl(0.29, 0.29, 0.014, 0xc7dad6, e * 0.48, 1.37, 0.062, { rx: Math.PI / 2, seg: 28 }); b.push(e * 0.45, 0, 0); goods(b, 'cloth', 0.76, 0.22, 0.27, { ...st, paint: teal }, r, 0.26); b.pop(); b.sphere(0.022, BRASS, e * 0.45, 0.66, 0.51, { seg: 6, rings: 4 }); } b.cyl(0.03, 0.03, 0.12, st.accent, 0, 0.815, 0.22, { seg: 8 }); b.push(0.12, 0.815, 0.26, 0, 0.3); pot(b, CLAY, r); b.pop(); b.box(0.05, 0.16, 0.06, BRASS, 0, 1.6, 0.04); }); this.lit(1, lamp, X1 - 0.14, Y + 1.82, -7.9, true);
    // The shower: a slate tray, brass frame and rain head.
    const hx0 = sx + 0.1, hx1 = sx + 1.32, hz1 = -10.4; b.box(hx1 - hx0, 0.07, hz1 - zb - 0.08, 0x6a6f6b, (hx0 + hx1) / 2, Y + 0.03, (hz1 + zb) / 2 + 0.03); for (const [x, z] of [[hx0, hz1], [hx1, hz1], [hx1, zb + 0.1]]) screen.box(0.035, 2.1, 0.035, BRASS, x, Y + 0.05, z); screen.box(hx1 - hx0, 0.035, 0.035, BRASS, (hx0 + hx1) / 2, Y + 2.12, hz1); screen.box(0.035, 0.035, hz1 - zb - 0.1, BRASS, hx1, Y + 2.12, (hz1 + zb) / 2); for (const x of [0.25, 0.5, 0.75]) screen.box(0.012, 2.06, 0.012, 0xb9cfc8, hx0 + (hx1 - hx0) * x, Y + 0.07, hz1); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) screen.box((hx1 - hx0) / 3 - 0.03, 0.05, 0.012, 0xb9cfc8, hx0 + (hx1 - hx0) * (i + 0.5) / 3, Y + 0.7 + j * 0.7, hz1);
    screen.cyl(0.016, 0.016, 1.3, BRASS, hx0 + 0.62, Y + 0.9, zb + 0.14, { seg: 7 }); screen.cyl(0.014, 0.014, 0.34, BRASS, hx0 + 0.62, Y + 2.02, zb + 0.3, { rx: Math.PI / 2, seg: 6 }); screen.cyl(0.15, 0.13, 0.025, BRASS, hx0 + 0.62, Y + 2.14, zb + 0.46, { seg: 18 }); for (const e of [-1, 1]) screen.sphere(0.035, BRASS, hx0 + 0.62 + e * 0.1, Y + 1.05, zb + 0.16, { seg: 7, rings: 5 });
    b.push(lodgeToilet.x - toiletSpot.x, Y - HOME.storey, lodgeToilet.z - toiletSpot.z); ceramicToilet(b); b.pop();
    b.push(sx + 0.09, Y + 0.04, -6.6, Math.PI / 2); for (const e of [-1, 1]) b.cyl(0.018, 0.018, 1.3, BRASS, e * 0.3, 0.3, 0.08, { seg: 7 }); for (let i = 0; i < 6; i++) b.cyl(0.013, 0.013, 0.6, BRASS, 0, 0.42 + i * 0.2 - 0.3, 0.08, { rz: Math.PI / 2, seg: 6 }); b.box(0.46, 0.5, 0.05, CREAM, 0, 0.94, 0.1, { r: 0.02 }); b.box(0.44, 0.36, 0.05, st.accent, 0, 0.46, 0.1, { r: 0.02 }); b.pop();
    return [...out, box(bx - 1.02, bx + 1.02, bz - 0.5, bz + 0.5), box(hx0, hx1 + 0.05, zb, hz1 + 0.05), box(X1 - 0.6, X1, -8.9, -6.9), box(X1 - 0.92, X1, -11.24, -10.56), box(-16.82, -16.38, -5.52, -5.08), box(sx, sx + 0.24, -6.95, -6.25), box(sx, sx + 0.2, c, c + 1.28)];
  }

  /** The library on the gallery: a desk over the great room, tall cases, a piano and a reading corner. */
  study(b: Builder, lamp: NightBuilder): AABB[] {
    const st = UP, x = -22.5, z = -11.95, r = dice(19), green = 0x2f5f63, f = Y + 0.02;
    b.push(x, f, z + 0.35); rug(b, 2.7, 2, { ...st, paint: 0x2f5f63, accent: 0xe0b36a }); b.pop();
    b.push(x, f, z); b.box(1.9, 0.06, 0.8, st.wood, 0, 0.72, 0, { r: 0.015 }); b.box(1.4, 0.012, 0.52, green, 0, 0.78, 0.05); for (const e of [-1, 1]) { b.box(0.48, 0.66, 0.7, shade(st.wood, -0.08), e * 0.68, 0.06, 0); for (let i = 0; i < 3; i++) { b.box(0.42, 0.17, 0.02, st.wood, e * 0.68, 0.1 + i * 0.2, 0.355); b.sphere(0.02, BRASS, e * 0.68, 0.185 + i * 0.2, 0.375, { seg: 6, rings: 4 }); } } b.box(1.8, 0.5, 0.03, shade(st.wood, -0.04), 0, 0.2, -0.34);
    b.box(0.66, 0.4, 0.035, st.beam, 0, 0.92, -0.22); b.box(0.6, 0.34, 0.008, 0x3d6f7c, 0, 0.95, -0.2); for (let i = 0; i < 5; i++) b.box(0.06, 0.05 + i * 0.04, 0.004, i % 2 ? 0xf0c25a : 0x9fd0b4, -0.18 + i * 0.09, 0.985, -0.194); b.cyl(0.03, 0.09, 0.14, BRASS, 0, 0.785, -0.22, { seg: 9 }); b.box(0.32, 0.012, 0.24, CREAM, -0.1, 0.793, 0.12, { ry: 0.12 }); b.box(0.24, 0.05, 0.18, 0x8a3f35, -0.68, 0.78, 0.1); b.box(0.22, 0.045, 0.17, st.paint, -0.68, 0.83, 0.1, { ry: 0.2 });
    b.cyl(0.08, 0.1, 0.03, BRASS, 0.68, 0.78, -0.1, { seg: 12 }); b.cyl(0.015, 0.015, 0.26, BRASS, 0.68, 0.8, -0.1, { seg: 6 }); b.cyl(0.055, 0.055, 0.3, green, 0.64, 0.93, -0.06, { rz: Math.PI / 2, seg: 10 }); b.pop(); this.lit(1, lamp, x + 0.64, Y + 1.04, z + 0.02, true); lamp.pool(x + 0.3, z, 0.9, 0xffcf92, { y: Y + 0.83, strength: 0.25 }); b.push(0, f, 0); chair(b, x, z + 0.76, Math.PI, st, green); b.pop();
    // Cases of books against the bathroom's wall, with a rolling ladder.
    const cz = -6.3, cw = 3.5; b.push(BATH_WALL.x - 0.09, f, cz, -Math.PI / 2); b.box(cw, 2.36, 0.04, st.beam, 0, 0, 0.03); for (let i = 0; i <= 3; i++) b.box(0.055, 2.36, 0.36, st.wood, -cw / 2 + cw * i / 3, 0, 0.19); for (let i = 0; i <= 5; i++) { b.box(cw, 0.045, 0.34, st.wood, 0, i * 0.46, 0.19); if (i < 5) for (let j = 0; j < 3; j++) { b.push(-cw / 2 + cw * (j + 0.5) / 3, 0, 0); goods(b, (i === 2 && j === 1) ? 'trophies' : (i + j) % 4 === 3 ? 'plants' : 'books', cw / 3 - 0.14, 0.045 + i * 0.46, 0.2, st, r, 0.32); b.pop(); } } b.box(cw + 0.12, 0.1, 0.42, st.beam, 0, 2.36, 0.2, { r: 0.012 }); b.cyl(0.014, 0.014, cw, BRASS, 0, 2.2 - cw / 2, 0.42, { rz: Math.PI / 2, seg: 6 }); for (const e of [-1, 1]) b.box(0.045, 2.24, 0.05, shade(st.wood, 0.07), -0.9 + e * 0.19, 0, 0.56, { rx: -0.13 }); for (let i = 0; i < 7; i++) b.box(0.36, 0.03, 0.05, shade(st.wood, 0.07), -0.9, 0.22 + i * 0.29, 0.67 - i * 0.038); b.pop();
    // An upright piano by the bathroom door.
    const glow = this.glow[1]; for (const q of [b, glow]) q.push(-17.95, f, -10.7, -Math.PI / 2); SETS.piano.draw({ b, glow, st, r, items: [], meal: 'coffee' }); for (const q of [b, glow]) q.pop();
    // The reading corner round a brass telescope, over the street.
    const q = -23.3, w = -7.4; b.push(q, f, w); b.cyl(1.45, 1.45, 0.01, 0x5f7a5c, 0, 0, 0, { seg: 34 }); b.cyl(1.28, 1.28, 0.005, 0xf0e4cc, 0, 0.01, 0, { seg: 34 }); b.cyl(1.18, 1.18, 0.005, 0x7f9a74, 0, 0.015, 0, { seg: 34 }); for (const e of [-1, 1]) { b.push(e * 0.95, 0.02, 0.62, -e * 2.3); piece(b, 'armchair', { ...st, paint: e > 0 ? 0xc97b55 : 0xe0c793, accent: e > 0 ? CREAM : 0x5f7a5c }, r); b.pop(); } b.cyl(0.36, 0.34, 0.3, 0xb5794a, 0, 0.02, -0.35, { seg: 20 }); b.cyl(0.37, 0.37, 0.05, 0xc98b58, 0, 0.3, -0.35, { seg: 20 }); b.box(0.26, 0.04, 0.2, 0x8a3f35, 0.05, 0.35, -0.35, { ry: 0.4 }); b.pop();
    b.push(-21.75, f, -5.05); for (let i = 0; i < 3; i++) b.cyl(0.014, 0.02, 1.16, st.beam, Math.sin(i * 2.1) * 0.17, 0, Math.cos(i * 2.1) * 0.17, { rx: -Math.cos(i * 2.1) * 0.29, rz: Math.sin(i * 2.1) * 0.29, seg: 6 }); b.cyl(0.05, 0.065, 0.95, BRASS, 0, 0.78, 0.05, { rx: 1.15, seg: 12 }); b.cyl(0.075, 0.075, 0.1, IRON, 0, 1.36, 0.44, { rx: 1.15, seg: 12 }); b.sphere(0.06, st.beam, 0, 1.14, 0, { seg: 8, rings: 6 }); b.pop();
    b.push(-20.55, f, -12.3); for (let i = 0; i < 3; i++) b.cyl(0.018, 0.024, 0.5, st.beam, Math.sin(i * 2.1) * 0.12, 0, Math.cos(i * 2.1) * 0.12, { seg: 6 }); b.torus(0.25, 0.016, BRASS, 0, 0.7, 0, { seg: 22 }); b.sphere(0.22, 0x5f97a3, 0, 0.7, 0, { seg: 16, rings: 11 }); for (let i = 0; i < 6; i++) b.sphere(0.09, 0x9aa862, Math.sin(i * 1.4) * 0.147, 0.66 + (i % 3) * 0.05, Math.cos(i * 1.4) * 0.147, { seg: 7, rings: 5 }); b.pop();
    // Three paper lanterns at different heights under the ridge.
    for (const [lx, ly, lz, k] of [[-21.9, 2.5, -9.4, 0.24], [-21.3, 2.95, -8.9, 0.18], [-22.4, 3.1, -8.8, 0.15]]) { b.sphere(k, 0xfbf0d6, lx, Y + ly, lz, { seg: 16, rings: 10, sy: 0.9 }); b.cyl(0.005, 0.005, vault(lx) - ly - 0.1, IRON, lx, Y + ly, lz, { seg: 4 }); lamp.halo(lx, Y + ly, lz, k * 3.4, WARM, 0.5); } this.shining[1].push({ x: -21.9, y: 2.5, z: -9.4, k: 0.9 });
    return [box(x - 0.97, x + 0.97, z - 0.42, z + 0.44), box(BATH_WALL.x - 0.52, BATH_WALL.x, cz - cw / 2, cz + cw / 2), box(BATH_WALL.x - 1.1, BATH_WALL.x, -11.66, -9.72), box(q - 1.55, q - 0.5, w + 0.1, w + 1.2), box(q + 0.5, q + 1.55, w + 0.1, w + 1.2), box(q - 0.38, q + 0.38, w - 0.72, w + 0.02), box(-22, -21.5, -5.3, -4.8), box(-20.8, -20.3, -12.55, -12.05)];
  }
}
