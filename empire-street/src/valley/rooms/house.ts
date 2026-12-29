// The rooms of the player's home in the city: warm plaster, timber, painted joinery and lamplight, in
// the same handmade style as the shops. Seats, the bed and the stairs stay where the game knows them.

import * as THREE from 'three';
import { collections } from '../../config/interiors';
import { HOME } from '../../config/home';
import { bedX, dinnerSeats } from '../../config/rest';
import { Builder, MAT, shade } from '../../gfx/builder';
import { ceramicToilet } from '../../gfx/home-rest';
import type { NightBuilder } from '../../gfx/night';
import type { AABB } from '../../world/nav';
import { BRASS, CREAM, dice, goods, IRON, lantern, pendant, picture, piece, pot, shelf, trail } from './props';
import { chair, chest, rug } from './sets';
import type { Goods, RoomStyle } from './style';
import { DADO, floor, type Side, walls } from './surfaces';

const T = 0.22, X0 = HOME.hx0 + T, X1 = HOME.hx1 - T, Z0 = HOME.hz0 + T, Z1 = HOME.hz1 - T, W = X1 - X0, D = Z1 - Z0, WARM = 0xffcf88;
/** Clear height of each storey. */
const TALL = [2.74, 2.76], CLAY = 0xb9694a, FACE = 0.012;
type Wall = 'back' | 'west' | 'east' | 'front';
/** An opening: where it starts and ends along the wall, and its sill and head. */
interface Gap { a: number; b: number; lo: number; hi: number }
const gap = (c: number, w: number, lo: number, h: number): Gap => ({ a: c - w / 2, b: c + w / 2, lo, hi: lo + h });

const base = { goods: ['books', 'jars'] as [Goods, Goods], words: ['', '', ''] as [string, string, string], pieces: [] };
const DOWN: RoomStyle = { ...base, plaster: 0xebd3aa, brick: 0xad6348, beam: 0x5c3b27, wood: 0xb67f4d, paint: 0x3f6b5e, accent: 0xd58c46, panel: 'board', panelColor: 0x557c6c, floor: { kind: 'plank', a: 0xb07d50, b: 0x9d6c43 }, shade: 0xc4703a };
const UP: RoomStyle = { ...base, plaster: 0xe6cdb9, brick: 0xb3705a, beam: 0x5c3b27, wood: 0xc08a57, paint: 0x4d6884, accent: 0xd9805a, panel: 'board', panelColor: 0x6c86a0, floor: { kind: 'herring', a: 0xc1915e, b: 0xb08150 }, shade: 0xf0dcae };
/** A room in one of the collections the player can choose. */
const chosen = (st: RoomStyle, i: number): RoomStyle => i ? { ...st, paint: collections[i].cloth, accent: collections[i].accent, wood: shade(collections[i].wood, 0.06), beam: shade(collections[i].wood, -0.08) } : st;

export class House {
  /** Lit bulbs of each storey. */
  private readonly glow = [new Builder(), new Builder()];
  private fixtures = 0;
  constructor(private readonly has: (id: string) => boolean) {}

  readonly shining: [{ x: number; y: number; z: number; k: number }[], { x: number; y: number; z: number; k: number }[]] = [[], []];
  private lit(up: 0 | 1, lamp: NightBuilder, x: number, y: number, z: number, big = false) {
    if (big) this.shining[up].push({ x, y: y - (up ? HOME.storey : 0), z, k: 0.85 });
    this.glow[up].sphere(0.055, 0xffe2a8, x, y, z, { seg: 7, rings: 5 });
    if (big && this.fixtures++ < 7) lamp.fixture(x, y, z, 0.5, WARM, 3.8, 0.42); else lamp.halo(x, y, z, 0.36, WARM, 0.65);
  }
  private on(b: Builder, side: Wall, s: number, y: number, f: () => void) {
    const [x, z, ry] = side === 'back' ? [s, Z0, 0] : side === 'west' ? [X0, s, Math.PI / 2] : side === 'east' ? [X1, s, -Math.PI / 2] : [s, Z1, Math.PI];
    b.push(x, y, z, ry); f(); b.pop();
  }
  private sconce(b: Builder, up: 0 | 1, lamp: NightBuilder, side: Wall, s: number, y: number) {
    const Y = up * HOME.storey; this.on(b, side, s, Y, () => lantern(b, 0, y, FACE + 0.01));
    const [x, z] = side === 'back' ? [s, Z0 + 0.23] : side === 'west' ? [X0 + 0.23, s] : side === 'east' ? [X1 - 0.23, s] : [s, Z1 - 0.23]; this.lit(up, lamp, x, Y + y + 0.08, z, true);
  }

  /** Floor, painted walls, posts, casings, pictures and strings of lamps. */
  finish(up: 0 | 1, lamp: NightBuilder): THREE.Group {
    const group = new THREE.Group(), b = new Builder(), st = up ? UP : DOWN, r = dice(up ? 71 : 23), Y = up * HOME.storey, H = TALL[up], s = HOME.stairs, balcony = this.has('balcony');
    const holes: Record<Wall, Gap[]> = up
      ? { back: [gap(-17.45, 2.15, 1.12, 1.22)], front: [gap(-24.5, 3.65, 0.51, 1.88), gap(HOME.door + 0.655, 2.61, 0, 2.24), gap(-15.53, 4.36, 0.65, 1.81)], west: [gap(-8.5, 1.6, 0.9, 1.3)], east: [gap(-6.4, 0.9, 1.4, 0.7)] }
      : { back: [gap(-22.2, 1.4, 0.95, 1.3)], front: [gap(-24.45, 3.64, 0.52, 1.86), gap(HOME.door, 1.24, 0, 2.33), gap(HOME.door + 1.05, 0.44, 0.12, 2.19), gap(-15.56, 3.25, 0.9, 1.48)], west: [gap(-8.5, 3, 0.7, 1.68)], east: [gap(-6.2, 1.4, 1.05, 1.1)] };
    const lamps: Record<Wall, number[]> = up ? { back: [-22.6, -15], front: [-21.95], west: [-11.4, -5.2], east: [-10.6] } : { back: [-20.6], front: [-22.15, -17.7], west: [-11.9, -5.3], east: [] };
    const long: Record<Wall, number> = { back: W, front: W, west: D, east: D };
    const along: Record<Wall, (v: number) => number> = { back: v => v - X0, front: v => X1 - v, west: v => Z1 - v, east: v => v - Z0 };
    const at: Record<Wall, [number, number]> = { back: [X0, Z0 + FACE], front: [X1, Z1 - FACE], west: [X0 + FACE, Z1], east: [X1 - FACE, Z0] }, run: Record<Wall, [number, number]> = { back: [1, 0], front: [-1, 0], west: [0, -1], east: [0, 1] };
    const order: Wall[] = ['back', 'west', 'east', 'front'];
    const sides: Side[] = order.map(k => ({ long: long[k], at: at[k], run: run[k], lamps: lamps[k].map(along[k]), brick: k === 'back' ? 3 : 1, holes: holes[k].map(h => { const p = along[k](h.a), q = along[k](h.b); return { a: Math.min(p, q), b: Math.max(p, q), lo: h.lo, hi: h.hi }; }) }));
    const lining = walls(sides, st, up ? 41 : 12, H); lining.position.y = Y + 0.055 - (up ? 0.045 : 0); group.add(lining);
    const well: [number, number, number, number] | undefined = up ? [s.x0 - X0, s.x1 - X0, 0, s.z1 - Z0] : undefined;
    const boards = floor(W, D, st, up ? 9 : 5, up ? [{ x: bedX - X0, z: 3 }, { x: 8.2, z: 3 }] : [{ x: 2.3, z: 2.6 }, { x: 8.8, z: 5.2 }, { x: 12.4, z: 4.6 }], well);
    boards.position.set(X0, Y + (up ? 0.02 : 0.058), Z1); group.add(boards);

    // Posts, skirting, dado rail and the plate under the ceiling.
    const post: Record<Wall, number[]> = up ? { back: [X0 + 0.08, -21.98, s.x0 - 0.2, X1 - 0.08], west: [-9.75, -7.2], east: [-9.2], front: [-22.35, -20.95, -17.86] } : { back: [X0 + 0.08, -23.1, -21.3, X1 - 0.08], west: [-10.25, -6.75], east: [], front: [-22.42, -20.85, -18.6, -17.4, -13.7] };
    for (const k of order) {
      const lo = k === 'back' || k === 'front' ? X0 : Z0, hi = k === 'back' || k === 'front' ? X1 : Z1;
      const strip = (a: number, c: number, y: number, h: number, d: number, color: number, clear: (g: Gap) => boolean) => {
        let q = a; const cut = holes[k].filter(clear).sort((m, n) => m.a - n.a);
        for (const g of [...cut.map(g => [g.a - 0.06, g.b + 0.06]), [c, c]]) { const l = g[0] - q; if (l > 0.06) this.on(b, k, q + l / 2, Y, () => b.box(l, h, d, color, 0, y, d / 2 + 0.004)); q = Math.max(q, g[1]); }
      };
      strip(lo, hi, 0.06, 0.13, 0.045, shade(st.beam, 0.05), g => g.lo < 0.2);
      strip(lo, hi, DADO - 0.05, 0.06, 0.07, st.wood, g => g.lo < DADO);
      strip(lo, hi, H - 0.17, 0.17, 0.13, st.beam, () => false);
      for (const p of post[k]) this.on(b, k, p, Y, () => { b.box(0.15, H - 0.02, 0.115, st.beam, 0, 0.03, 0.06); b.box(0.21, 0.15, 0.16, shade(st.beam, -0.05), 0, 0.03, 0.082); b.box(0.22, 0.1, 0.18, shade(st.beam, 0.05), 0, H - 0.27, 0.092); });
      for (const h of holes[k]) this.on(b, k, (h.a + h.b) / 2, Y, () => {
        const w = h.b - h.a, tall = h.hi - h.lo; b.box(w + 0.24, 0.1, 0.06, st.beam, 0, h.hi, 0.03);
        for (const e of [-1, 1]) b.box(0.09, tall, 0.05, st.wood, e * (w / 2 + 0.045), h.lo, 0.024);
        if (h.lo > 0.3) { b.box(w + 0.28, 0.057, 0.2, st.wood, 0, h.lo - 0.05, 0.08); if (w > 1.2 && !(k === 'east' && !up)) for (const e of [-1, 1]) { b.push(e * w * 0.36, h.lo, 0.1, 0, 0.34); pot(b, e > 0 ? CLAY : st.accent, r); b.pop(); } }
        // Linen tied back on either side.
        if (w > 1.3 && h.lo > 0.3 && k !== 'back') { b.cyl(0.018, 0.018, w + 0.4, BRASS, 0, h.hi - (w + 0.4) / 2 + 0.06, 0.13, { rz: Math.PI / 2, seg: 7 }); for (const e of [-1, 1]) for (let i = 0; i < 3; i++) b.cyl(0.05, 0.035, tall * 0.62, i % 2 ? shade(st.accent, 0.16) : shade(st.accent, 0.22), e * (w / 2 + 0.1 - i * 0.075), h.hi - tall * 0.62 + 0.05, 0.13, { seg: 6 }); }
      });
      for (const l of lamps[k]) this.sconce(b, up, lamp, k, l, 1.75);
    }
    const hang = (k: Wall, v: number, y: number, w: number, h: number) => this.on(b, k, v, Y, () => picture(b, w, h, 0, y, FACE, st, r));
    if (up) {
      hang('back', -20.55, 1.35, 0.62, 0.5); hang('west', -11.95, 1.4, 0.46, 0.56); hang('east', -11.7, 1.3, 0.6, 0.46); hang('front', -21.5, 1.2, 0.42, 0.52);
      this.on(b, 'back', -21.25, Y, () => { /* the landing's hanging basket */ b.box(0.05, 0.05, 0.34, st.beam, -0.5, 2.3, 0.17); trail(b, -0.5, 2.1, 0.3, r, 0.5); });
      for (const x of [-21.55, -21]) if (!balcony || x < -21.3) { b.push(x, Y + 0.02, Z1 - 0.34, 0, 0.95); pot(b, CLAY, r); b.pop(); }
    } else {
      // Coats by the door, a bench for boots, a mat.
      this.on(b, 'front', -21.62, 0, () => { b.box(1.2, 0.12, 0.03, st.wood, 0, 1.62, 0.025); for (let i = 0; i < 4; i++) { b.cyl(0.015, 0.015, 0.1, BRASS, -0.45 + i * 0.3, 1.66, 0.08, { rx: Math.PI / 2, seg: 6 }); if (i < 3) { const c = [st.paint, st.accent, 0x8b5a63][i], q = -0.45 + i * 0.3; b.box(0.22, 0.62, 0.1, c, q, 1.0, 0.11, { r: 0.045 }); b.box(0.24, 0.1, 0.12, shade(c, 0.07), q, 1.56, 0.11, { r: 0.045 }); for (const e of [-1, 1]) b.box(0.065, 0.48, 0.08, shade(c, -0.05), q + e * 0.125, 1.1, 0.12, { r: 0.03, rz: e * 0.07 }); b.box(0.012, 0.5, 0.012, shade(c, -0.16), q, 1.04, 0.162); } } });
      b.box(1.2, 0.014, 0.78, 0x7d5d3f, HOME.door, 0.06, Z1 - 0.62); b.box(0.98, 0.006, 0.56, st.accent, HOME.door, 0.074, Z1 - 0.62);
      hang('back', -20.05, 1.35, 0.5, 0.42); hang('back', -20.05, 1.86, 0.36, 0.44);
      this.on(b, 'west', -11.2, 0, () => picture(b, 0.62, 0.5, 0, 1.3, FACE, st, r));
      b.push(-22.05, 0.055, Z0 + 0.34, 0, 1.1); pot(b, CLAY, r); b.pop();
      // Pictures climb with the stairs.
      if (this.has('stairs')) for (let i = 0; i < 3; i++) hang('back', -18.35 + i * 0.95, 1.35 + i * 0.42, 0.44, 0.4);
    }
    // A string of little lamps along the back wall, clear of the stairs' headroom.
    const from = X0 + 0.2, to = up ? s.x0 - 0.3 : s.x0 + 0.4, n = Math.round((to - from) / 0.3); let px = from, py = H - 0.2;
    for (let i = 1; i <= n; i++) {
      const x = from + (to - from) * i / n, y = H - 0.2 - 0.13 * Math.abs(Math.sin(i / n * Math.PI * 3)), z = Z0 + 0.2;
      b.box(Math.hypot(x - px, y - py) + 0.01, 0.012, 0.012, IRON, (x + px) / 2, Y + (y + py) / 2, z, { rz: Math.atan2(y - py, x - px) });
      if (i < n) { this.glow[up].sphere(0.028, i % 3 ? 0xffd68c : 0xffc470, x, Y + y - 0.035, z, { seg: 6, rings: 4 }); if (i % 3 === 0) lamp.halo(x, Y + y - 0.03, z, 0.15, WARM, 0.5); }
      px = x; py = y;
    }
    const m = b.mesh(MAT.solid, false); m.receiveShadow = true; group.add(m);
    const g = this.glow[up]; if (!g.empty) group.add(g.mesh(MAT.glow, false));
    this.glow[up] = new Builder(); if (!up) this.fixtures = 0; return group;
  }

  /** A boxed staircase with panelled cupboards and shelves beneath, a runner, and turned balusters. */
  stairs(b: Builder, open: boolean) {
    const s = HOME.stairs, n = 14, run = (s.x1 - s.x0) / n, rise = HOME.storey / n, w = s.z1 - s.z0, zc = (s.z0 + s.z1) / 2, st = DOWN, r = dice(5), z1 = s.z1;
    for (let i = 0; i < n; i++) {
      const x = s.x0 + run * (i + 0.5), top = rise * (i + 1);
      b.box(run, top - 0.045, w - 0.02, i % 2 ? st.paint : shade(st.paint, 0.03), x, 0, zc); b.box(run + 0.035, 0.05, w + 0.03, st.wood, x - 0.015, top - 0.05, zc + 0.01, { r: 0.008 });
      b.box(run + 0.012, 0.01, w * 0.56, 0x9c4a3c, x - 0.012, top, zc); b.box(0.012, rise - 0.05, w * 0.56, 0x8b3f34, x - run / 2 - 0.008, top - rise, zc);
      for (const e of [-1, 1]) b.box(run + 0.012, 0.004, 0.05, 0xe3b268, x - 0.012, top + 0.01, zc + e * w * 0.24);
      b.cyl(0.02, 0.028, 0.36, CREAM, x, top, z1 - 0.045, { seg: 7 }); b.sphere(0.036, CREAM, x, top + 0.37, z1 - 0.045, { sy: 0.7, seg: 7, rings: 4 }); b.cyl(0.027, 0.02, 0.45, CREAM, x, top + 0.38, z1 - 0.045, { seg: 7 });
    }
    const len = Math.hypot(s.x1 - s.x0, HOME.storey), a = Math.atan2(HOME.storey, s.x1 - s.x0);
    b.box(len, 0.075, 0.09, st.beam, (s.x0 + s.x1) / 2, HOME.storey / 2 + 0.93, z1 - 0.045, { rz: a, r: 0.02 });
    b.box(0.13, 1.16, 0.13, st.beam, s.x0 - 0.07, 0.05, z1 - 0.045, { r: 0.015 }); b.sphere(0.095, st.wood, s.x0 - 0.07, 1.28, z1 - 0.045, { seg: 10, rings: 7 });
    // Under the landing: a cupboard door. Under the flight: open shelves that step down with it.
    const cx = (X1 + s.x1) / 2; b.box(X1 - s.x1, HOME.storey - 0.24, w - 0.02, st.paint, cx, 0, zc);
    b.box(0.92, 1.9, 0.03, shade(st.paint, 0.1), cx, 0.08, z1 + 0.004); for (const y of [0.2, 1.04]) b.box(0.64, 0.74, 0.02, shade(st.paint, 0.16), cx, y, z1 + 0.024); b.sphere(0.034, BRASS, cx - 0.36, 1, z1 + 0.05, { seg: 8, rings: 6 });
    for (let j = 0; j < 3; j++) {
      const x = s.x1 - 0.52 - j * 0.98, top = rise * Math.floor((x - 0.45 - s.x0) / run) - 0.14; if (top < 0.4) continue;
      b.box(0.9, top - 0.06, 0.02, 0x46311f, x, 0.08, z1 - 0.004); for (const e of [-1, 1]) b.box(0.05, top, 0.09, st.wood, x + e * 0.45, 0.05, z1 + 0.035); b.box(0.95, 0.05, 0.1, st.wood, x, top + 0.03, z1 + 0.035);
      const rows = Math.max(1, Math.floor(top / 0.48)); for (let i = 0; i < rows; i++) { const y = 0.08 + i * (top - 0.04) / rows; b.box(0.86, 0.035, 0.09, st.wood, x, y, z1 + 0.032); b.push(x, 0, z1 + 0.035, 0); b.push(0, 0, 0, 0); goods(b, (['books', 'cloth', 'jars', 'books'] as Goods[])[(i + j) % 4], 0.76, y + 0.035, 0, st, r, Math.min(0.3, top / rows - 0.12)); b.pop(); b.pop(); }
    }
    if (!open) { for (const e of [-1, 1]) b.cyl(0.03, 0.045, 0.95, BRASS, s.x0 - 0.3, 0.05, zc + e * 0.5, { seg: 9 }); b.box(0.045, 0.06, 1, 0x9c2f2a, s.x0 - 0.3, 0.82, zc); }
  }

  /** The living room, round a stove in a brick chimney breast. Returns what stands in the way. */
  living(b: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(DOWN, choice), x = -24.5, r = dice(31), red = 0xa9573f;
    lamp.pool(x, -10.2, 2.7, 0xffbf80, { y: 0.1, strength: 0.34 }); lamp.pool(-20.6, -6.4, 2.6, 0xffcf92, { y: 0.09, strength: 0.2 }); b.push(x, 0.056, -10.4); rug(b, 3.3, 2.5, { ...st, paint: choice ? collections[choice].cloth : 0x8e4637, accent: choice ? collections[choice].accent : 0xdcb271 }); b.pop();
    // Bricks laid course by course, with the stove set into them.
    b.box(2.2, 0.98, 0.34, shade(red, 0.2), x, 0.04, Z0 + 0.17);
    for (let row = 0; row < 7; row++) for (let i = 0; i < 7; i++) { const c = -1.13 + i * 0.35 + (row % 2 ? 0 : 0.17); if (c > 1.12 || (Math.abs(c) < 0.5 && row < 5)) continue; b.box(0.32, 0.115, 0.05, shade(red, (r() - 0.5) * 0.14), x + Math.max(-0.96, Math.min(0.96, c)), 0.06 + row * 0.137, Z0 + 0.345); }
    b.box(0.86, 0.66, 0.03, 0x2b2622, x, 0.06, Z0 + 0.345); b.box(0.66, 0.5, 0.1, IRON, x, 0.1, Z0 + 0.39, { r: 0.02 }); this.glow[0].box(0.46, 0.26, 0.02, 0xff9a45, x, 0.24, Z0 + 0.446); for (let i = 0; i < 3; i++) b.cyl(0.035, 0.035, 0.4, 0x5b3a26, x, 0.06 + i * 0.04, Z0 + 0.45, { rz: Math.PI / 2 + (i - 1) * 0.1, seg: 6 });
    b.box(2.5, 0.1, 0.46, st.beam, x, 1.02, Z0 + 0.23, { r: 0.015 }); b.box(2.4, 0.04, 0.62, 0x8d8172, x, 0.056, Z0 + 0.31); lamp.halo(x, 0.38, Z0 + 0.5, 0.75, 0xff9a4c, 0.8);
    // The screen hangs in a timber frame over the mantel.
    b.box(2.36, 1.36, 0.24, st.wood, x, 1.12, Z0 + 0.13, { r: 0.02 }); b.box(2.16, 1.17, 0.02, 0x17191a, x, 1.055 + 0.0, Z0 + 0.262);
    for (const e of [-1, 1]) { b.cyl(0.05, 0.06, 0.03, BRASS, x + e * 1.12, 1.12, Z0 + 0.36, { seg: 9 }); b.cyl(0.028, 0.028, 0.16, CREAM, x + e * 1.12, 1.15, Z0 + 0.36, { seg: 7 }); this.glow[0].sphere(0.022, 0xffd070, x + e * 1.12, 1.335, Z0 + 0.36, { sy: 1.6, seg: 6, rings: 4 }); }
    b.cyl(0.17, 0.14, 0.26, 0xa87848, x + 1.32, 0.056, Z0 + 0.36, { seg: 10 }); for (let i = 0; i < 4; i++) b.cyl(0.045, 0.045, 0.42, i % 2 ? 0x6b4630 : 0x82583a, x + 1.26 + i * 0.045, 0.12, Z0 + 0.33 + (i % 2) * 0.07, { rz: 0.12 * (i - 1.5), seg: 6 });
    // A deep sofa facing the fire, with a throw over its arm.
    const cloth = st.paint, soft = shade(cloth, 0.1), z = -9.25;
    b.box(2.5, 0.22, 0.9, cloth, x, 0.17, z, { r: 0.06 }); for (const e of [-1, 1]) for (const f of [-1, 1]) b.cyl(0.045, 0.03, 0.14, st.beam, x + e * 1.12, 0.056, z + f * 0.34, { seg: 8 });
    b.box(2.5, 0.62, 0.22, cloth, x, 0.32, -8.87, { r: 0.09, rx: 0.08 });
    for (const e of [-1, 1]) { b.box(0.2, 0.42, 0.9, shade(cloth, 0.04), x + e * 1.22, 0.24, z, { r: 0.09 }); b.box(1.1, 0.15, 0.7, soft, x + e * 0.565, 0.375, -9.33, { r: 0.06 }); b.box(1.06, 0.36, 0.16, soft, x + e * 0.565, 0.5, -9.0, { r: 0.07, rx: 0.16 }); b.box(0.36, 0.32, 0.13, e < 0 ? st.accent : CREAM, x + e * 0.9, 0.52, -9.14, { r: 0.055, rx: 0.28, rz: e * 0.16 }); }
    b.box(0.23, 0.02, 0.5, st.accent, x + 1.22, 0.66, -9.2, { r: 0.008 }); b.box(0.02, 0.32, 0.5, st.accent, x + 1.335, 0.36, -9.2);
    // Coffee table: a slab on turned legs, with tea and books.
    b.box(1.2, 0.07, 0.62, st.wood, x, 0.4, -10.7, { r: 0.03 }); for (const e of [-1, 1]) for (const f of [-1, 1]) b.cyl(0.045, 0.03, 0.35, st.beam, x + e * 0.48, 0.056, -10.7 + f * 0.21, { seg: 8 }); b.box(1, 0.03, 0.46, shade(st.wood, -0.06), x, 0.18, -10.7);
    b.box(0.3, 0.05, 0.22, 0x9c4a3c, x - 0.34, 0.47, -10.68, { ry: 0.2 }); b.box(0.27, 0.045, 0.2, 0x4d6884, x - 0.33, 0.52, -10.68, { ry: -0.1 }); b.cyl(0.22, 0.22, 0.02, 0x8a5c3a, x + 0.26, 0.47, -10.7, { seg: 14 }); b.sphere(0.085, 0xe7d7bb, x + 0.2, 0.56, -10.7, { seg: 9, rings: 6 }); for (const f of [-1, 1]) b.cyl(0.04, 0.032, 0.07, st.accent, x + 0.36, 0.49, -10.7 + f * 0.09, { seg: 8 });
    // A wing chair by the fire with a reading lamp, a window seat, and a bookcase.
    this.on(b, 'west', -11.55, 0.055, () => { b.push(0, 0, 0.16, 0.35); piece(b, 'armchair', { ...st, paint: st.accent, accent: CREAM }, r); b.pop(); });
    b.cyl(0.14, 0.16, 0.03, IRON, X0 + 0.32, 0.056, -10.62, { seg: 12 }); b.cyl(0.018, 0.018, 1.36, BRASS, X0 + 0.32, 0.08, -10.62, { seg: 7 }); b.cyl(0.1, 0.21, 0.22, st.shade, X0 + 0.32, 1.38, -10.62, { seg: 14 }); this.lit(0, lamp, X0 + 0.32, 1.4, -10.62, true);
    this.on(b, 'west', -8.5, 0.055, () => {
      b.box(2.9, 0.4, 0.5, DOWN.paint, 0, 0, 0.27); b.box(2.96, 0.05, 0.55, st.wood, 0, 0.4, 0.28); for (let i = -1; i <= 1; i++) { b.box(0.8, 0.26, 0.02, shade(DOWN.paint, 0.09), i * 0.95, 0.07, 0.525); b.box(0.94, 0.1, 0.48, i ? st.accent : shade(st.accent, 0.08), i * 0.95, 0.45, 0.28, { r: 0.035 }); }
      for (const e of [-1, 1]) b.box(0.36, 0.3, 0.12, e > 0 ? CREAM : st.paint, e * 1.2, 0.54, 0.16, { r: 0.05, rx: -0.25, rz: e * 0.1 });
    });
    this.on(b, 'west', -5.72, 0.055, () => piece(b, 'cabinet', { ...st, goods: ['books', 'plates'] }, r));
    const box = (x0: number, x1: number, z0: number, z1: number): AABB => ({ x0, x1, z0, z1 });
    return [box(x - 1.32, x + 1.32, -9.75, -8.72), box(x - 0.65, x + 0.65, -11.05, -10.35), box(x - 1.25, x + 1.5, HOME.hz0, Z0 + 0.6), box(X0, X0 + 1, -12.05, -10.45), box(X0, X0 + 0.58, -10, -7), box(X0, X0 + 0.44, -6.3, -5.15)];
  }

  /** A country kitchen along the east wall, with a butcher's block to work at. */
  kitchen(b: Builder, lamp: NightBuilder): AABB[] {
    const st = DOWN, r = dice(77), paint = 0x5b7f8b, z = -7.75, w = 5.4;
    this.on(b, 'east', z, 0.055, () => {
      // Local x runs along the wall; +x is towards the back of the house here.
      const zx = (v: number) => v - z; // the wall is seen turned round, so a place at world z is at this x
      b.box(w, 0.09, 0.56, st.beam, 0, 0, 0.3); b.box(w, 0.74, 0.62, paint, 0, 0.09, 0.32); b.box(w + 0.05, 0.06, 0.7, st.wood, 0, 0.83, 0.35, { r: 0.012 });
      for (let i = 0; i < 9; i++) { const q = -w / 2 + 0.3 + i * 0.6; if (Math.abs(q - zx(-8.3)) < 0.55 || Math.abs(q - zx(-6.2)) < 0.3) continue; b.box(0.52, i % 3 ? 0.62 : 0.4, 0.02, shade(paint, 0.09), q, 0.15, 0.64); if (i % 3 === 0) b.box(0.52, 0.17, 0.02, shade(paint, 0.09), q, 0.6, 0.64); b.cyl(0.018, 0.018, 0.16, BRASS, q, i % 3 ? 0.62 : 0.6, 0.67, { rz: Math.PI / 2, seg: 6 }); }
      // Glazed tiles behind the worktop, laid in rows.
      b.box(w, 0.5, 0.016, 0xd9c9a8, 0, 0.89, 0.022); for (let row = 0; row < 4; row++) for (let i = 0; i < 27; i++) { const q = -w / 2 + 0.1 + i * 0.2 + (row % 2) * 0.1; if (q > w / 2 - 0.09) continue; if (row > 0 && Math.abs(q - zx(-6.2)) < 0.85) continue; b.box(0.186, 0.112, 0.012, shade(i % 5 === row ? 0x9fbdb4 : 0xf0e4cb, (r() - 0.5) * 0.05), q, 0.896 + row * 0.124, 0.034); }
      // Range cooker with a copper hood.
      const c = zx(-8.3); b.box(1.02, 0.86, 0.68, 0x3c4a44, c, 0.03, 0.36, { r: 0.02 }); b.box(1.06, 0.04, 0.74, IRON, c, 0.88, 0.37); for (const e of [-1, 1]) { b.box(0.44, 0.44, 0.02, shade(0x3c4a44, 0.08), c + e * 0.245, 0.14, 0.71); b.box(0.28, 0.16, 0.012, 0xd97c3a, c + e * 0.245, 0.3, 0.724); b.cyl(0.016, 0.016, 0.38, BRASS, c + e * 0.245, 0.45, 0.76, { rz: Math.PI / 2, seg: 6 }); }
      for (let i = 0; i < 5; i++) b.cyl(0.03, 0.03, 0.03, BRASS, c - 0.36 + i * 0.18, 0.76, 0.73, { rx: Math.PI / 2, seg: 9 }); for (const [p, q] of [[-0.26, 0.24], [0.24, 0.24], [-0.24, 0.52], [0.26, 0.52]]) b.cyl(0.1, 0.1, 0.014, 0x5a5a52, c + p, 0.92, q, { seg: 12 });
      b.cyl(0.13, 0.13, 0.16, 0xb8693f, c - 0.24, 0.934, 0.52, { seg: 14 }); b.cyl(0.14, 0.14, 0.02, BRASS, c - 0.24, 1.094, 0.52, { seg: 14 }); b.sphere(0.14, 0xb23c30, c + 0.24, 1.0, 0.24, { sy: 0.85, seg: 12, rings: 7 }); b.cyl(0.03, 0.03, 0.03, IRON, c + 0.24, 1.11, 0.24, { seg: 7 });
      b.custom(new THREE.CylinderGeometry(0.2, 0.74, 0.42, 4).rotateY(Math.PI / 4), 0xb8693f, c, 1.98, 0.36, { sx: 0.96, sz: 0.62 }); b.box(1.06, 0.09, 0.68, BRASS, c, 1.68, 0.36); b.box(0.3, 0.5, 0.24, 0xa85d37, c, 2.18, 0.24);
      // Belfast sink under the window, brass taps.
      const k = zx(-6.2); b.box(0.74, 0.26, 0.56, 0xf6f0e2, k, 0.68, 0.42, { r: 0.03 }); b.box(0.6, 0.012, 0.4, 0xb9c4bf, k, 0.94, 0.42); for (const e of [-1, 1]) b.cyl(0.014, 0.014, 0.12, BRASS, k + e * 0.12, 0.89, 0.1, { seg: 6 }); b.cyl(0.018, 0.018, 0.24, BRASS, k, 0.89, 0.1, { seg: 7 }); b.torus(0.07, 0.015, BRASS, k, 1.13, 0.17, { ry: Math.PI / 2, seg: 12 });
      // Open shelves with plates and jars; pans on a rail.
      for (const [q, l, g] of [[zx(-9.75), 1.25, 'plates'], [zx(-7.27), 0.62, 'jars']] as [number, number, Goods][]) { b.push(q, 0, 0.012); shelf(b, l, 1.5, g, st, r, 2); b.pop(); }
      b.cyl(0.012, 0.012, 1.2, BRASS, zx(-9.75), 0.83, 0.1, { rz: Math.PI / 2, seg: 6 }); for (let i = 0; i < 4; i++) { b.box(0.02, 0.18, 0.015, IRON, zx(-9.75) - 0.42 + i * 0.28, 1.24, 0.11); b.cyl(0.08, 0.08, 0.03, i % 2 ? 0xb8693f : IRON, zx(-9.75) - 0.42 + i * 0.28, 1.16, 0.12, { rx: Math.PI / 2, seg: 12 }); }
      b.box(0.36, 0.03, 0.26, shade(st.wood, 0.1), zx(-9.35), 0.892, 0.4); b.sphere(0.12, 0xc88a4c, zx(-9.35), 0.97, 0.4, { sx: 1.3, sy: 0.7, seg: 9, rings: 6 }); b.cyl(0.17, 0.1, 0.1, CREAM, zx(-7.2), 0.89, 0.38, { seg: 14 }); for (let i = 0; i < 5; i++) b.sphere(0.06, [0xc9452f, 0xe0a63e, 0x86a24f][i % 3], zx(-7.2) + Math.sin(i * 1.3) * 0.08, 1.01, 0.38 + Math.cos(i * 1.3) * 0.08, { seg: 7, rings: 5 });
      b.push(zx(-5.35), 0.89, 0.34, 0, 0.42); pot(b, CLAY, r); b.pop();
      // A rounded enamel fridge.
      const f = zx(-11); b.box(0.78, 1.72, 0.7, 0xe9dcc0, f, 0.05, 0.38, { r: 0.1 }); b.box(0.7, 0.02, 0.02, 0xc9b994, f, 1.2, 0.735); for (const y of [0.98, 1.32]) b.box(0.035, 0.2, 0.05, BRASS, f + 0.28, y, 0.755); for (let i = 0; i < 3; i++) b.box(0.1, 0.12, 0.008, [0xd9805a, 0x5b7f8b, 0xf4ead2][i], f - 0.16 + i * 0.13, 1.42 + (i % 2) * 0.05, 0.736); b.push(f, 1.77, 0.36, 0, 0.5); pot(b, 0x4d6884, r); b.pop();
    });
    const ix = -15.55, iz = -7.2; b.push(ix, 0.055, iz);
    for (const e of [-1, 1]) for (const f of [-1, 1]) b.box(0.08, 0.8, 0.08, st.beam, e * 0.27, 0, f * 0.62); b.box(0.6, 0.12, 1.32, paint, 0, 0.66, 0); b.box(0.72, 0.1, 1.5, shade(st.wood, 0.08), 0, 0.8, 0, { r: 0.015 }); b.box(0.56, 0.04, 1.26, st.wood, 0, 0.2, 0); for (let i = 0; i < 3; i++) { b.cyl(0.17, 0.14, 0.2, i % 2 ? 0xb98a55 : 0xa87848, 0, 0.24, -0.4 + i * 0.4, { seg: 10 }); for (let j = 0; j < 4; j++) b.sphere(0.065, [0xc9452f, 0x7a9e56, 0xe0a63e][i], Math.sin(j * 1.6) * 0.08, 0.46, -0.4 + i * 0.4 + Math.cos(j * 1.6) * 0.08, { seg: 6, rings: 4 }); }
    b.box(0.3, 0.025, 0.44, 0x8a5c3a, 0, 0.9, -0.3); for (let i = 0; i < 3; i++) b.sphere(0.055, 0xc9452f, -0.05 + (i % 2) * 0.1, 0.97, -0.42 + i * 0.11, { seg: 7, rings: 5 }); b.cyl(0.07, 0.06, 0.2, CREAM, 0, 0.9, 0.42, { seg: 10 }); for (let i = 0; i < 4; i++) b.cyl(0.012, 0.012, 0.3, i % 2 ? st.wood : BRASS, 0.02 * (i - 1.5), 0.98, 0.42, { rz: 0.16 * (i - 1.5), seg: 5 }); b.pop();
    for (const f of [-0.42, 0.42]) { pendant(b, ix, iz + f, 2.76, 2.02, st.shade); this.lit(0, lamp, ix, 1.99, iz + f, f < 0); }
    return [{ x0: X1 - 0.72, x1: X1, z0: -11.42, z1: -5 }, { x0: ix - 0.36, x1: ix + 0.36, z0: iz - 0.75, z1: iz + 0.75 }];
  }

  /** A farmhouse table for four. Plates are kept where the meals appear. */
  dining(b: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(DOWN, choice), x = -18, z = -7.6, r = dice(8);
    lamp.pool(x, z, 2.4, 0xffcf92, { y: 0.1, strength: 0.3 }); b.push(x, 0.056, z); rug(b, 2.7, 2.5, { ...st, paint: choice ? collections[choice].cloth : 0x6d7d58, accent: choice ? collections[choice].accent : 0xe0bd7c }); b.pop();
    b.box(1.95, 0.065, 0.98, st.wood, x, 0.74, z, { r: 0.018 }); for (const e of [-1, 1]) { b.box(0.09, 0.62, 0.12, st.beam, x + e * 0.66, 0.12, z); b.box(0.11, 0.08, 0.78, st.beam, x + e * 0.66, 0.056, z); b.box(0.1, 0.07, 0.8, st.beam, x + e * 0.66, 0.67, z); } b.box(1.32, 0.08, 0.05, st.beam, x, 0.3, z);
    b.box(2.0, 0.006, 0.2, st.paint, x, 0.806, z); for (const e of [-1, 1]) b.box(0.05, 0.004, 0.2, st.accent, x + e * 0.92, 0.813, z);
    for (const e of [-1, 1]) for (const d of [-0.45, 0.45]) { b.push(0, 0.05, 0); chair(b, x + d, z + e * 0.78, e > 0 ? Math.PI : 0, st, e * d > 0 ? st.accent : shade(st.paint, 0.08)); b.pop(); }
    for (const q of dinnerSeats) { const pz = z + Math.sign(q.z - z) * 0.255; b.cyl(0.2, 0.16, 0.02, 0xfff5dc, q.x, 0.812, pz, { seg: 16 }); b.cyl(0.04, 0.032, 0.11, shade(st.accent, 0.1), q.x + 0.27, 0.806, pz, { seg: 8 }); }
    b.cyl(0.05, 0.08, 0.16, 0x5b7f8b, x, 0.812, z, { seg: 10 }); for (let i = 0; i < 6; i++) { const a = i * 1.05; b.cyl(0.008, 0.008, 0.2, 0x5f8a4c, x + Math.sin(a) * 0.04, 0.96, z + Math.cos(a) * 0.04, { seg: 4 }); b.sphere(0.05, [0xe07a5a, 0xf0c25a, 0xf4ead2][i % 3], x + Math.sin(a) * 0.08, 1.17 + (i % 2) * 0.05, z + Math.cos(a) * 0.08, { seg: 7, rings: 5 }); }
    pendant(b, x, z, 2.76, 1.92, choice ? st.accent : st.shade); this.lit(0, lamp, x, 1.89, z, true);
    // A sideboard under the front window.
    this.on(b, 'front', -15.9, 0.055, () => { b.push(0, 0, 0.27); chest(b, 1.7, 0.8, 0.42, DOWN); b.pop(); goods(b, 'plates', 0.7, 0.8, 0.26, st, r, 0.22); b.cyl(0.05, 0.05, 0.26, 0x5d7044, 0.55, 0.8, 0.28, { seg: 9 }); b.cyl(0.018, 0.03, 0.1, 0x5d7044, 0.55, 1.06, 0.28, { seg: 7 }); b.cyl(0.14, 0.09, 0.09, st.accent, -0.6, 0.8, 0.28, { seg: 12 }); });
    return [{ x0: x - 1, x1: x + 1, z0: z - 1.05, z1: z + 1.05 }, { x0: -16.8, x1: -15, z0: Z1 - 0.52, z1: Z1 }];
  }

  /** A four-poster under a string of lamps, behind a panelled partition. */
  bedroom(b: Builder, screen: Builder, lamp: NightBuilder, choice: number): AABB[] {
    const st = chosen(UP, choice), Y = HOME.storey, x = bedX, r = dice(14), wx = -22.12, paint = UP.panelColor;
    b.push(x, Y + 0.022, -10.55); rug(b, 3.3, 2.7, { ...st, paint: choice ? collections[choice].cloth : 0x7a5a6c, accent: choice ? collections[choice].accent : 0xe6c08e }); b.pop();
    b.box(1.94, 0.3, 2.15, st.wood, x, Y + 0.06, Z0 + 1.12, { r: 0.03 }); b.box(1.8, 0.2, 2.0, 0xfbf5e6, x, Y + 0.36, Z0 + 1.12, { r: 0.08 });
    for (const e of [-1, 1]) { b.cyl(0.045, 0.06, 2.1, st.beam, x + e * 0.96, Y + 0.02, Z0 + 0.1, { seg: 9 }); b.cyl(0.045, 0.06, 1.0, st.beam, x + e * 0.96, Y + 0.02, Z0 + 2.2, { seg: 9 }); for (const [h, z] of [[2.16, Z0 + 0.1], [1.06, Z0 + 2.2]]) b.sphere(0.075, st.wood, x + e * 0.96, Y + h, z, { seg: 9, rings: 6 }); b.box(0.72, 0.17, 0.42, 0xfaf3e2, x + e * 0.45, Y + 0.56, Z0 + 0.35, { r: 0.07 }); }
    b.box(1.86, 1.24, 0.07, st.wood, x, Y + 0.3, Z0 + 0.09, { r: 0.02 }); for (let i = -2; i <= 2; i++) b.box(0.3, 0.72, 0.05, shade(st.paint, i % 2 ? 0.06 : 0.12), x + i * 0.34, Y + 0.72, Z0 + 0.14, { r: 0.024 }); b.box(2.0, 0.09, 0.12, st.beam, x, Y + 1.53, Z0 + 0.09); b.box(1.9, 0.26, 0.06, st.beam, x, Y + 0.3, Z0 + 2.21);
    this.on(b, 'back', x, Y, () => picture(b, 1.1, 0.5, 0, 1.86, FACE, st, r));
    // Bedside chests with lamps and a bedtime story.
    for (const e of [-1, 1]) { const q = x + e * 1.35; b.push(q, Y + 0.02, Z0 + 0.27); chest(b, 0.48, 0.52, 0.4, st); b.cyl(0.07, 0.085, 0.03, BRASS, 0, 0.52, 0, { seg: 10 }); b.sphere(0.075, st.accent, 0, 0.62, 0, { seg: 9, rings: 6 }); b.cyl(0.09, 0.17, 0.2, UP.shade, 0, 0.72, 0, { seg: 13 }); b.pop(); this.lit(1, lamp, q, Y + 0.8, Z0 + 0.27, e < 0); lamp.pool(q, Z0 + 0.7, 1, 0xffcf92, { y: Y + 0.05, strength: 0.28 }); }
    b.box(0.2, 0.035, 0.15, 0x9c4a3c, x - 1.24, Y + 0.54, Z0 + 0.42, { ry: 0.3 });
    // A trunk at the west window, a painted wardrobe beside it, a dressing table at the front.
    this.on(b, 'west', -8.5, Y + 0.02, () => { b.box(1.5, 0.42, 0.46, st.wood, 0, 0, 0.26, { r: 0.02 }); for (const e of [-1, 1]) b.box(0.06, 0.43, 0.475, st.beam, e * 0.5, 0, 0.26); b.box(1.46, 0.1, 0.44, st.accent, 0, 0.42, 0.26, { r: 0.04 }); b.box(0.36, 0.28, 0.12, CREAM, -0.5, 0.5, 0.14, { r: 0.05, rx: -0.2 }); });
    this.on(b, 'west', -5.75, Y + 0.02, () => { b.box(1.5, 1.94, 0.54, st.paint, 0, 0.08, 0.29); b.box(1.42, 0.09, 0.46, st.beam, 0, 0, 0.28); b.box(1.64, 0.1, 0.62, st.wood, 0, 2.02, 0.31, { r: 0.015 }); for (const e of [-1, 1]) { b.box(0.68, 1.78, 0.02, shade(st.paint, 0.09), e * 0.365, 0.16, 0.57); for (const y of [0.24, 1.02]) b.box(0.5, 0.68, 0.014, shade(st.paint, 0.17), e * 0.365, y, 0.587); b.sphere(0.028, BRASS, e * 0.07, 1, 0.6, { seg: 7, rings: 5 }); } b.box(0.6, 0.24, 0.4, 0xa87848, -0.3, 2.12, 0.3, { r: 0.04 }); });
    this.on(b, 'front', -24.2, Y + 0.02, () => { b.box(1.3, 0.05, 0.46, st.wood, 0, 0.68, 0.27, { r: 0.012 }); b.box(1.2, 0.14, 0.4, st.paint, 0, 0.54, 0.26); for (const e of [-1, 1]) { b.cyl(0.04, 0.025, 0.54, st.beam, e * 0.56, 0, 0.42, { seg: 7 }); b.cyl(0.04, 0.025, 0.54, st.beam, e * 0.56, 0, 0.12, { seg: 7 }); b.sphere(0.022, BRASS, e * 0.28, 0.61, 0.475, { seg: 6, rings: 4 }); } b.cyl(0.24, 0.24, 0.03, st.wood, 0, 1.02, 0.16, { rx: Math.PI / 2, seg: 20 }); b.cyl(0.205, 0.205, 0.012, 0xc3d6d2, 0, 1.03, 0.18, { rx: Math.PI / 2, seg: 20 }); for (let i = 0; i < 3; i++) b.cyl(0.03, 0.035, 0.1 + i * 0.03, [st.accent, 0x8fae9f, CREAM][i], 0.36 + i * 0.09, 0.73, 0.24, { seg: 8 }); });
    b.cyl(0.19, 0.17, 0.07, st.accent, x, Y + 0.42, Z1 - 0.82, { seg: 14 }); for (let i = 0; i < 3; i++) b.cyl(0.02, 0.016, 0.42, st.beam, x + Math.sin(i * 2.1) * 0.12, Y + 0.02, Z1 - 0.82 + Math.cos(i * 2.1) * 0.12, { seg: 6 });
    // The partition: panelling below, plaster above, and a cased opening.
    const out: AABB[] = [];
    for (const [a, c] of [[Z0, -9.4], [-6.08, Z1]]) {
      const m = (a + c) / 2, l = c - a; b.box(0.13, 0.32, l, paint, wx, Y + 0.02, m); screen.box(0.13, 0.52, l, paint, wx, Y + 0.34, m); screen.box(0.11, 1.62, l, UP.plaster, wx, Y + 0.92, m); screen.box(0.17, 0.06, l, UP.wood, wx, Y + 0.86, m);
      for (const e of [-1, 1]) { b.box(0.02, 0.12, l, UP.beam, wx + e * 0.072, Y + 0.02, m); for (let i = 0, n = Math.round(l / 0.55); i < n; i++) screen.box(0.014, 0.42, l / n - 0.14, shade(paint, 0.09), wx + e * 0.07, Y + 0.38, a + l * (i + 0.5) / n); }
      out.push({ x0: wx - 0.065, x1: wx + 0.065, z0: a, z1: c });
    }
    screen.box(0.15, 0.24, 3.32, UP.beam, wx, Y + 2.24, -7.74); screen.box(0.17, 0.1, D, UP.beam, wx, Y + 2.52, (Z0 + Z1) / 2); for (const z of [-9.4, -6.08]) screen.box(0.19, 2.22, 0.11, UP.beam, wx, Y + 0.02, z);
    screen.push(wx + 0.06, Y, -10.9, Math.PI / 2); picture(screen, 0.6, 0.72, 0, 1.2, 0, UP, r); screen.pop(); screen.push(wx - 0.06, Y, -5.1, -Math.PI / 2); picture(screen, 0.5, 0.62, 0, 1.2, 0, UP, r); screen.pop();
    out.push({ x0: x - 1.62, x1: x + 1.62, z0: HOME.hz0, z1: Z0 + 2.28 }, { x0: X0, x1: X0 + 0.52, z0: -9.28, z1: -7.72 }, { x0: X0, x1: X0 + 0.62, z0: -6.55, z1: -4.95 }, { x0: x - 0.66, x1: x + 0.66, z0: Z1 - 1.04, z1: Z1 });
    return out;
  }

  /** Clawfoot bath, timber washstand and tiles, behind a panelled screen with frosted panes. */
  bathroom(b: Builder, screen: Builder, lamp: NightBuilder): AABB[] {
    const Y = HOME.storey, st = UP, sx = -16.2, z = -6.52, l = 4.6, r = dice(3), teal = 0x5f8f8b, tile = dice(9);
    b.box(0.12, 0.32, l, teal, sx, Y + 0.02, z); screen.box(0.12, 0.92, l, teal, sx, Y + 0.34, z); screen.box(0.16, 0.06, l + 0.02, st.wood, sx, Y + 1.26, z); screen.box(0.05, 0.86, l - 0.06, 0xbfd6cd, sx, Y + 1.32, z); screen.box(0.15, 0.09, l + 0.03, st.beam, sx, Y + 2.18, z);
    for (let i = 0; i <= 5; i++) screen.box(0.11, 0.86, 0.055, st.beam, sx, Y + 1.32, -8.79 + i * 0.908); for (const e of [-1, 1]) for (let i = 0; i < 6; i++) screen.box(0.012, 0.66, 0.6, shade(teal, 0.09), sx + e * 0.066, Y + 0.46, -8.4 + i * 0.755);
    // Little hexagon-coloured tiles in a checked field, with a border.
    b.box(X1 - sx - 0.09, 0.012, l, 0x4f7774, (X1 + sx) / 2 + 0.03, Y + 0.022, z); const nx = 8, nz = 13, tw = (X1 - sx - 0.36) / nx, tz = (l - 0.26) / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) b.box(tw - 0.015, 0.006, tz - 0.015, shade((i + j) % 2 ? 0xf3e9d3 : 0x9cbcb2, (tile() - 0.5) * 0.05), sx + 0.2 + tw * (i + 0.5), Y + 0.034, z - l / 2 + 0.13 + tz * (j + 0.5));
    const bx = X1 - 0.53, bz = -5.4; b.push(bx, Y + 0.04, bz);
    b.lathe([[0.3, 0.14], [0.72, 0.18], [0.93, 0.34], [1, 0.6], [1.05, 0.62], [1.02, 0.65], [0.93, 0.62], [0.82, 0.32], [0.55, 0.24], [0, 0.24]], 0xf7f0e0, 0, 0, 0, { seg: 26, sx: 0.44, sz: 0.88 }); b.lathe([[0.74, 0.185], [0.945, 0.345], [1.01, 0.57]], teal, 0, 0, 0, { seg: 26, sx: 0.445, sz: 0.89 });
    b.cyl(0.88, 0.88, 0.012, 0xb9d9d6, 0, 0.5, 0, { sx: 0.44, sz: 0.88, seg: 26 }); for (let i = 0; i < 12; i++) b.sphere(0.07 + r() * 0.05, 0xfdfaf0, (r() - 0.5) * 0.4, 0.52, (r() - 0.5) * 1.1, { sy: 0.6, seg: 7, rings: 5 }); for (const e of [-1, 1]) for (const f of [-1, 1]) { b.sphere(0.055, BRASS, e * 0.24, 0.05, f * 0.52, { seg: 7, rings: 5 }); b.cyl(0.03, 0.045, 0.16, BRASS, e * 0.23, 0.05, f * 0.5, { seg: 7 }); }
    b.cyl(0.018, 0.018, 0.62, BRASS, 0.36, 0.3, -0.78, { seg: 7 }); b.cyl(0.018, 0.018, 0.2, BRASS, 0.28, 0.88, -0.72, { rx: 0.9, seg: 7 }); b.box(0.86, 0.025, 0.14, st.wood, 0, 0.66, 0.2); b.box(0.12, 0.06, 0.08, 0xf0c7b0, -0.16, 0.685, 0.2); b.pop();
    // Washstand, basin, round mirror and towels.
    this.on(b, 'east', -7.4, Y + 0.04, () => { b.box(0.84, 0.05, 0.5, st.wood, 0, 0.76, 0.27, { r: 0.012 }); b.box(0.74, 0.18, 0.42, teal, 0, 0.58, 0.25); b.box(0.74, 0.04, 0.4, st.wood, 0, 0.18, 0.25); for (const e of [-1, 1]) for (const d of [0.08, 0.44]) b.box(0.05, 0.76, 0.05, st.beam, e * 0.37, 0, d); b.lathe([[0.1, 0], [0.18, 0.07], [0.2, 0.12], [0.175, 0.12], [0.1, 0.045], [0, 0.035]], 0xfaf4e6, 0, 0.81, 0.29, { seg: 16 }); b.cyl(0.013, 0.013, 0.2, BRASS, 0, 0.81, 0.07, { seg: 6 }); b.cyl(0.01, 0.01, 0.12, BRASS, 0, 0.94, 0.12, { rx: Math.PI / 2, seg: 6 });
      goods(b, 'cloth', 0.6, 0.22, 0.24, { ...st, paint: teal }, r, 0.26); b.cyl(0.31, 0.31, 0.035, BRASS, 0, 1.28, 0.04, { rx: Math.PI / 2, seg: 26 }); b.cyl(0.275, 0.275, 0.014, 0xc7dad6, 0, 1.29, 0.062, { rx: Math.PI / 2, seg: 26 }); b.cyl(0.028, 0.028, 0.1, st.accent, 0.3, 0.81, 0.2, { seg: 8 }); });
    ceramicToilet(b); b.push(sx + 0.42, Y + 0.04, Z1 - 0.32, 0, 1); pot(b, teal, r); b.pop();
    this.on(b, 'front', -14.75, Y + 0.04, () => { for (const e of [-1, 1]) b.box(0.045, 1.0, 0.045, st.wood, e * 0.3, 0, 0.2, { rx: -0.12 }); for (let i = 0; i < 4; i++) { b.box(0.6, 0.035, 0.035, st.wood, 0, 0.2 + i * 0.23, 0.2 - i * 0.027); if (i % 2) b.box(0.44, 0.34, 0.05, i > 2 ? CREAM : st.accent, 0, 0.2 + i * 0.23 - 0.32, 0.215 - i * 0.027); } });
    lamp.halo(X1 - 0.25, Y + 1.95, -7.4, 0.35, WARM, 0.7); this.glow[1].sphere(0.05, 0xffe2a8, X1 - 0.18, Y + 1.98, -7.4, { seg: 7, rings: 5 }); b.box(0.16, 0.05, 0.07, BRASS, X1 - 0.1, Y + 2.0, -7.4);
    return [{ x0: -16.3, x1: -16.1, z0: -8.85, z1: -4.2 }, { x0: X1 - 1, x1: X1, z0: -6.38, z1: -4.42 }, { x0: X1 - 0.91, x1: X1, z0: -8.64, z1: -8.06 }, { x0: X1 - 0.55, x1: X1, z0: -7.85, z1: -6.95 }, { x0: -15.1, x1: -14.4, z0: Z1 - 0.3, z1: Z1 }];
  }

  /** A writing desk looking over the stairs, with a globe, a lamp and a tall case of books. */
  study(b: Builder, lamp: NightBuilder): AABB[] {
    const Y = HOME.storey, st = UP, x = -18.6, z = -10.35, r = dice(19), green = 0x3f6b5e;
    b.push(x, Y + 0.022, z + 0.45); rug(b, 2.3, 1.9, { ...st, paint: 0x3f5d58, accent: 0xd9a95c }); b.pop();
    b.push(x, Y + 0.02, z); b.box(1.7, 0.06, 0.76, st.wood, 0, 0.72, 0, { r: 0.015 }); b.box(1.3, 0.012, 0.5, green, 0, 0.78, 0.04); for (const e of [-1, 1]) { b.box(0.44, 0.66, 0.66, shade(st.wood, -0.08), e * 0.6, 0.06, 0); for (let i = 0; i < 3; i++) { b.box(0.38, 0.17, 0.02, st.wood, e * 0.6, 0.1 + i * 0.2, 0.335); b.sphere(0.02, BRASS, e * 0.6, 0.185 + i * 0.2, 0.355, { seg: 6, rings: 4 }); } } b.box(1.6, 0.5, 0.03, shade(st.wood, -0.04), 0, 0.2, -0.32);
    // The business runs from a slim screen; the rest is paper, ink and lamplight.
    b.box(0.62, 0.38, 0.035, st.beam, 0, 0.92, -0.2); b.box(0.56, 0.32, 0.008, 0x3d6f7c, 0, 0.95, -0.18); for (let i = 0; i < 5; i++) b.box(0.06, 0.05 + i * 0.04, 0.004, i % 2 ? 0xf0c25a : 0x9fd0b4, -0.18 + i * 0.09, 0.985, -0.174); b.cyl(0.03, 0.09, 0.14, BRASS, 0, 0.785, -0.2, { seg: 9 }); b.box(0.32, 0.012, 0.24, CREAM, -0.1, 0.793, 0.12, { ry: 0.12 }); b.box(0.24, 0.05, 0.18, 0x9c4a3c, -0.6, 0.78, 0.1); b.box(0.22, 0.045, 0.17, st.paint, -0.6, 0.83, 0.1, { ry: 0.2 });
    b.cyl(0.08, 0.1, 0.03, BRASS, 0.6, 0.78, -0.1, { seg: 12 }); b.cyl(0.015, 0.015, 0.26, BRASS, 0.6, 0.8, -0.1, { seg: 6 }); b.cyl(0.055, 0.055, 0.3, green, 0.56, 0.93, -0.06, { rz: Math.PI / 2, seg: 10 }); b.pop(); this.lit(1, lamp, x + 0.56, Y + 1.04, z + 0.02, true); lamp.pool(x + 0.3, z, 0.9, 0xffcf92, { y: Y + 0.83, strength: 0.25 });
    b.push(0, Y + 0.02, 0); chair(b, x, z + 0.72, Math.PI, st, green); b.pop();
    const cx = -21.35; this.on(b, 'back', cx, Y + 0.02, () => { b.box(1.16, 2.16, 0.05, shade(st.beam, 0.05), 0, 0, 0.045); for (const e of [-1, 1]) b.box(0.06, 2.16, 0.34, st.wood, e * 0.56, 0, 0.19); for (let i = 0; i < 5; i++) { b.box(1.08, 0.045, 0.32, st.wood, 0, 0.08 + i * 0.42, 0.19); if (i < 5) goods(b, i === 2 ? 'trophies' : 'books', 1.0, 0.125 + i * 0.42, 0.2, st, r, 0.3); } b.box(1.26, 0.08, 0.4, st.beam, 0, 2.16, 0.2, { r: 0.012 }); });
    // A globe on its stand at the end of the rail.
    b.push(-19.8, Y + 0.02, -10.1); for (let i = 0; i < 3; i++) b.cyl(0.018, 0.024, 0.5, st.beam, Math.sin(i * 2.1) * 0.12, 0, Math.cos(i * 2.1) * 0.12, { seg: 6 }); b.torus(0.22, 0.016, BRASS, 0, 0.66, 0, { seg: 20 }); b.sphere(0.19, 0x5f97a3, 0, 0.66, 0, { seg: 14, rings: 10 }); for (let i = 0; i < 5; i++) b.sphere(0.08, 0x9aa862, Math.sin(i * 1.4) * 0.125, 0.62 + (i % 3) * 0.05, Math.cos(i * 1.4) * 0.125, { seg: 7, rings: 5 }); b.pop();
    // A reading corner on the landing, its back to the bathroom, looking at the balcony.
    b.push(-17.3, Y + 0.022, -7.1); b.cyl(1.02, 1.02, 0.01, 0x9c4a3c, 0, 0, 0, { seg: 28 }); b.cyl(0.88, 0.88, 0.005, 0xe6c08e, 0, 0.01, 0, { seg: 28 }); b.cyl(0.8, 0.8, 0.005, 0xb05f4a, 0, 0.015, 0, { seg: 28 });
    b.push(0.42, 0.02, 0.1, -Math.PI / 2 - 0.12); piece(b, 'armchair', { ...st, paint: green, accent: 0xe6c08e }, r); b.pop();
    b.cyl(0.24, 0.24, 0.03, st.wood, 0.34, 0.5, -0.78, { seg: 14 }); b.cyl(0.03, 0.04, 0.48, st.beam, 0.34, 0.02, -0.78, { seg: 7 }); b.cyl(0.16, 0.18, 0.03, st.beam, 0.34, 0.02, -0.78, { seg: 12 }); b.box(0.18, 0.04, 0.24, st.paint, 0.3, 0.53, -0.74, { ry: 0.3 }); b.cyl(0.035, 0.03, 0.07, CREAM, 0.44, 0.53, -0.88, { seg: 8 });
    b.push(0.5, 0.02, 1.0, 0, 1.1); pot(b, CLAY, r); b.pop(); b.pop();
    return [{ x0: -17.35, x1: -16.3, z0: -8.15, z1: -5.85 }, { x0: x - 0.88, x1: x + 0.88, z0: z - 0.4, z1: z + 0.42 }, { x0: cx - 0.65, x1: cx + 0.65, z0: HOME.hz0, z1: Z0 + 0.42 }, { x0: -20.02, x1: -19.58, z0: -10.32, z1: -9.88 }];
  }
}
