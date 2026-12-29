// A shop as it looks inside: plaster, timber and lamplight round the stations. Everything decorative
// keeps to the walls, so the floor stays open and the view down into the room stays clear.

import * as THREE from 'three';
import { SKYLINE } from '../../config/airfield';
import type { BusinessDef, StationDef, ThemeDef } from '../../config/types';
import { Builder, MAT, shade } from '../../gfx/builder';
import { CinemaProgramme } from '../../gfx/starlight';
import { fashionWindow } from '../../gfx/retail-shelves';
import { leaseFront } from '../../gfx/lease-front';
import { PRODUCER_LAYOUT } from '../../gfx/models';
import { NightBuilder } from '../../gfx/night';
import { pavementSign } from '../../gfx/pavement-signs';
import { windowGlass } from '../../gfx/shop-windows';
import type { AABB } from '../../world/nav';
import { buildForecourt, hash, ranges, type Shell } from '../../world/shell';
import { IRON, board, dice, lantern, pendant, picture, piece, pot, REACH, shelf, trail, type Rand } from './props';
import { decorated, EMPTY, flight, sideHoles, type SideHole, type Piece, type RoomStyle } from './style';
import { upperMeal, upperStyle } from '../../world/shop-upper';
import { CENTRES, SETS } from './sets';
import { DADO, floor, WALL, walls, type Side } from './surfaces';

/** How many pieces the way to the stairs is measured in. */
const AISLE = 24;
const T = 0.3, WARM = 0xffd79a;

/** How far a station reaches from its middle, across and along the room. */
function reach(s: StationDef): AABB {
  const turned = (s.rot ?? 0) % 2 !== 0;
  let w = 0.6, d = 0.6;
  if (s.type === 'producer') { const l = PRODUCER_LAYOUT[s.model]; w = l.w / 2; d = l.d / 2; }
  else if (s.type === 'service') { w = s.model === 'till' ? 0.5 : 2.05; d = s.model === 'till' ? 1.2 : 0.55; }
  else if (s.type === 'shelf') { w = 1.12; d = 0.45; }
  else if (s.model === 'unit') return { x0: s.x - 1.6, x1: s.x + 1.6, z0: s.z - 2.6, z1: s.z + 0.1 };
  else { w = 1.3; d = s.model === 'room' ? 1.26 : 0.7; }
  return turned ? { x0: s.x - d, x1: s.x + d, z0: s.z - w, z1: s.z + w } : { x0: s.x - w, x1: s.x + w, z0: s.z - d, z1: s.z + d };
}
/** Points people stand or pads lie on, which nothing may be put on top of. */
function busy(def: BusinessDef): [number, number][] {
  const out: [number, number][] = def.staff.map(s => [s.home[0], s.home[1]]);
  const seen = new Set<unknown>();
  const visit = (v: unknown) => {
    if (!v || typeof v !== 'object' || seen.has(v)) return; seen.add(v);
    if (Array.isArray(v)) { if (v.length === 2 && typeof v[0] === 'number' && typeof v[1] === 'number') out.push(v as [number, number]); else v.forEach(visit); return; }
    for (const [k, q] of Object.entries(v)) if (k !== 'step' && k !== 'rate') visit(q);
  };
  for (const s of def.stations) {
    visit(s);
    if (s.type === 'service' && s.queue) for (let i = 0; i < s.queue.max; i++) out.push([s.queue.start[0] + s.queue.step[0] * i, s.queue.start[1] + s.queue.step[1] * i]);
  }
  for (const s of def.staff) visit(s.unlock);
  visit(def.shell.expand?.unlock);
  return out;
}

export class Room {
  readonly b = new Builder(); readonly glow = new Builder(); readonly glass = new Builder(); readonly bulbs = new NightBuilder();
  readonly obstacles: AABB[] = []; readonly r: Rand;
  readonly st: RoomStyle; readonly W: number; readonly D: number; readonly door: [number, number];
  protected lamps: { x: number; z: number }[] = [];
  protected solid: AABB[]; private feet: [number, number][];
  protected fixtures = 0;
  /** How far this storey is above the street. */
  protected up = 0;

  constructor(readonly def: BusinessDef, expanded: boolean, readonly owned: boolean, readonly theme: ThemeDef) {
    const sh = def.shell;
    this.W = sh.w + (expanded && sh.expand ? sh.expand.w : 0); this.D = sh.d; this.door = sh.door;
    this.st = owned ? decorated(def, theme) : EMPTY; this.r = dice(hash(def.id));
    this.solid = def.stations.map(reach); this.feet = busy(def);
  }
  /** Stand at the wall, with z pointing into the room. `s` is x on the back wall and z on the others. */
  protected on(side: 'back' | 'west' | 'east' | 'front', s: number, f: () => void) {
    const { W, D } = this, [x, z, ry] = side === 'back' ? [s, -D, 0] : side === 'west' ? [0, s, Math.PI / 2] : side === 'east' ? [W, s, -Math.PI / 2] : [s, -0.34, Math.PI];
    this.b.push(x, 0, z, ry); this.glow.push(x, 0, z, ry); f(); this.b.pop(); this.glow.pop();
  }
  /** Light a lamp at a point of the room. Only so many cast light on their surroundings. */
  readonly shining: { x: number; y: number; z: number; k: number }[] = [];
  protected light(x: number, y: number, z: number, big = false) {
    this.shining.push({ x: x + this.def.lotX, y: y + this.up, z, k: big ? 1 : 0.7 });
    if (this.fixtures++ < 9) this.bulbs.fixture(x, y + this.up, z, big ? 0.62 : 0.46, WARM, big ? 5.4 : 3.8, big ? 0.62 : 0.42); else this.bulbs.halo(x, y + this.up, z, 0.42, WARM, 0.7);
  }
  protected free(x0: number, x1: number, z0: number, z1: number, clear = 0.62) {
    if (this.solid.some(o => o.x0 < x1 + 0.3 && o.x1 > x0 - 0.3 && o.z0 < z1 + 0.3 && o.z1 > z0 - 0.3)) return false;
    return !this.feet.some(([x, z]) => x > x0 - clear && x < x1 + clear && z > z0 - clear && z < z1 + clear);
  }

  protected posts() {
    const { b, st, W, D } = this, holes = (side: 'west' | 'east') => this.holes(side);
    const post = (tall = WALL) => { b.box(0.17, tall, 0.12, st.beam, 0, 0, 0.055); b.box(0.24, 0.16, 0.17, shade(st.beam, -0.05), 0, 0, 0.075); b.box(0.25, 0.12, 0.2, shade(st.beam, 0.05), 0, tall - 0.3, 0.08); };
    const rails = (side: 'back' | 'west' | 'east', a: number, c: number) => { const l = c - a; if (l > 0.05) this.on(side, (a + c) / 2, () => { b.box(l, 0.15, 0.05, shade(st.beam, 0.04), 0, 0, 0.02); }); };
    const dado = (side: 'back' | 'west' | 'east', a: number, c: number) => { const l = c - a; if (l > 0.05) this.on(side, (a + c) / 2, () => { b.box(l, 0.07, 0.075, st.wood, 0, DADO - 0.08, 0.03); }); };
    const plate = (side: 'back' | 'west' | 'east', a: number, c: number) => this.on(side, (a + c) / 2, () => { b.box(c - a, 0.18, 0.15, st.beam, 0, WALL - 0.2, 0.07); });
    const skip = this.openBack();
    for (const [a, c] of ranges([0, W], skip.filter(h => h.lo < 0.2).map(h => [h.a, h.b]))) rails('back', a, c);
    for (const [a, c] of ranges([0, W], skip.map(h => [h.a, h.b]))) dado('back', a, c);
    plate('back', 0, W); plate('west', -D, 0); plate('east', -D, 0);
    for (const side of ['west', 'east'] as const) {
      const hs = holes(side);
      for (const [a, c] of ranges([-D, -0.32], hs.filter(h => h.lo < 0.2).map(h => [h.a, h.b]))) { rails(side, a, c); }
      for (const [a, c] of ranges([-D, -0.32], hs.filter(h => h.lo < 0.95).map(h => [h.a, h.b]))) dado(side, a, c);
      for (const h of hs) this.on(side, (h.a + h.b) / 2, () => {
        const w = h.b - h.a; b.box(w + 0.26, 0.12, 0.07, st.beam, 0, h.hi, 0.03);
        for (const s of [-1, 1]) b.box(0.11, h.hi - h.lo, 0.06, st.wood, s * (w / 2 + 0.05), h.lo, 0.02);
        if (h.kind === 'window') { b.box(w + 0.3, 0.067, 0.24, st.wood, 0, h.lo - 0.06, 0.06); b.push(0.45, h.lo, 0.08, 0, 0.42); pot(b, 0xb9694a, this.r); b.pop(); }
      });
      const spots = [-D + 0.09, ...this.betweens(side)];
      for (const z of spots) this.on(side, z, post);
    }
    this.stops = this.bays(); for (const x of this.stops) this.on('back', x, post);
  }
  protected stops: number[] = [];
  protected holes(side: 'west' | 'east'): SideHole[] { return sideHoles(this.def, side, this.owned); }
  /** Middle of the stretches of side wall between windows. */
  protected betweens(side: 'west' | 'east') {
    const { D } = this, hs = this.holes(side).sort((p, q) => p.a - q.a), out: number[] = [];
    let at = -D; for (const h of [...hs, { a: -0.3, b: 0 }]) { if (at > -D && h.a - at > 0.5) out.push((at + h.a) / 2); at = h.b; }
    if (side === 'east') { const f = flight(D, this.W); if (!hs.length || hs[0].a > -f.foot + 0.3) out.push(-f.foot + 0.12); }
    return out;
  }
  /** Openings in the back wall: only the terminal has any. */
  protected openBack() {
    const gate = this.owned ? this.def.departures?.door[0] : undefined; if (gate === undefined) return [];
    return [{ a: SKYLINE.windowStart, b: gate - 0.83, lo: SKYLINE.windowSill, hi: SKYLINE.windowHead }, { a: gate - 0.83, b: gate + 0.83, lo: 0, hi: SKYLINE.windowHead }, { a: gate + 0.83, b: SKYLINE.windowEnd, lo: SKYLINE.windowSill, hi: SKYLINE.windowHead }];
  }
  /** Stretches of the back wall that something else needs. */
  protected taken(): [number, number][] {
    const out: [number, number][] = this.openBack().map(h => [h.a, h.b]), { screen } = this.def.shell;
    if (screen) out.push([screen[0] - 0.5, screen[1] + 0.5]);
    if (this.def.id === 'cinema') out.push([3.2, 6.1]);
    return out;
  }
  protected bays() {
    const { W } = this, f = flight(this.D, W), out = [0.09];
    for (const [a, c] of ranges([0.09, f.x - 0.72], this.taken())) {
      const n = Math.max(1, Math.round((c - a) / 2.9)); for (let i = 0; i <= n; i++) { const x = a + (c - a) * i / n; if (x - out[out.length - 1] > 0.7) out.push(x); }
    }
    if (W - 0.09 - out[out.length - 1] > 0.5) out.push(W - 0.09); return out;
  }

  /** Braces, short beams with lamps on them, shelves, pictures and hanging plants along the back wall. */
  protected backWall() {
    const { b, st, r, stops, def } = this, taken = this.taken(), words = [...st.words];
    const lampPosts: number[] = [];
    stops.forEach((x, i) => {
      if (i === 0 || i === stops.length - 1) return;
      const blocked = taken.some(([a, c]) => x > a - 0.05 && x < c + 0.05), edge = taken.some(([a, c]) => Math.abs(x - a) < 0.06 || Math.abs(x - c) < 0.06);
      if (blocked && !edge) return;
      this.on('back', x, () => {
        // A short beam out into the room, with its knee brace, and either a lamp or a basket on the end.
        b.box(0.13, 0.15, 0.56, st.beam, 0, WALL - 0.36, 0.3); b.box(0.09, 0.09, 0.56, st.beam, 0, WALL - 0.66, 0.27, { rx: -0.82 });
        if (i % 2) { const y = pendant(b, 0, 0.47, WALL - 0.36, 2.44, st.shade); this.glow.sphere(0.07, 0xffe2a8, 0, y - 0.03, 0.47, { seg: 8, rings: 5 }); this.light(x, y - 0.05, -this.D + 0.47, true); }
        else { for (const s of [-1, 1]) b.cyl(0.008, 0.008, 0.36, IRON, s * 0.07, WALL - 0.7, 0.45, { seg: 4, rz: s * 0.2 }); b.cyl(0.16, 0.1, 0.13, 0xa87848, 0, WALL - 0.86, 0.45, { seg: 9 }); trail(b, 0, WALL - 0.76, 0.45, r, 0.55); }
      });
      lampPosts.push(x);
    });
    // Knee braces in the plane of the wall.
    stops.forEach((x, i) => this.on('back', x, () => { for (const s of [-1, 1]) { const n = stops[i + s]; if (n === undefined || Math.abs(n - x) < 1.6 || taken.some(([a, c]) => (x + n) / 2 > a && (x + n) / 2 < c)) continue; b.box(0.1, 0.72, 0.075, st.beam, s * 0.27, WALL - 0.82, 0.04, { rz: s * -0.78 }); } }));
    let kind = Math.floor(r() * 3);
    for (let i = 0; i + 1 < stops.length; i++) {
      const a = stops[i], c = stops[i + 1], w = c - a - 0.5, x = (a + c) / 2; if (w < 0.6 || x > flight(this.D, this.W).x - 0.72 || taken.some(([p, q]) => x > p && x < q)) continue;
      this.on('back', x, () => {
        const k = kind++ % 3;
        if (k === 2 && w > 0.9) {
          const n = Math.min(3, Math.floor(w / 0.7)); for (let j = 0; j < n; j++) { const s = 0.46 + r() * 0.2; picture(b, s, s * (j % 2 ? 1.2 : 0.85), (j - (n - 1) / 2) * w / n, 1.86 + (j % 2) * 0.14, 0, st, r); }
          this.wallLamp('back', x, 2.72, 0);
        } else {
          shelf(b, Math.min(w, 2.1), 1.86, st.goods[k % 2], st, r, 2);
          const word = words.shift(); if (word) board(b, word, 0, 2.9, 0.01, st, 0.95, 0.21);
        }
      });
    }
    // A string of little lamps swagged along under the plate, from post to post.
    for (let i = 0; i + 1 < stops.length; i++) {
      const a = stops[i], c = stops[i + 1]; if (c - a < 1 || taken.some(([p, q]) => (a + c) / 2 > p && (a + c) / 2 < q)) continue;
      const n = Math.round((c - a) / 0.32); let px = a, py = WALL - 0.24;
      for (let j = 1; j <= n; j++) {
        const t = j / n, x = a + (c - a) * t, y = WALL - 0.24 - Math.sin(t * Math.PI) * 0.16, z = -this.D + 0.2;
        b.box(Math.hypot(x - px, y - py) + 0.01, 0.014, 0.014, IRON, (x + px) / 2, (y + py) / 2 - 0.007, z, { rz: Math.atan2(y - py, x - px) });
        if (j < n) { this.glow.sphere(0.032, j % 3 ? 0xffd68c : 0xffc470, x, y - 0.045, z, { seg: 6, rings: 4 }); if (j % 2) this.bulbs.halo(x, y - 0.04 + this.up, z, 0.16, WARM, 0.5); }
        px = x; py = y;
      }
    }
    if (def.id === 'cinema' && this.owned) { this.cinema = new CinemaProgramme(); this.cinema.position.set(4.65, 1.87, -this.D + 0.13); this.cinema.scale.y = 0.82; }
  }
  cinema?: CinemaProgramme; fashion?: ReturnType<typeof fashionWindow>;
  protected wallLamp(side: 'back' | 'west' | 'east', s: number, y: number, at: number) {
    const { D, W } = this; lantern(this.b, at, y, 0.02); this.glow.box(0.08, 0.15, 0.08, 0xffd88e, at, y + 0.01, 0.22);
    const p: [number, number] = side === 'back' ? [s, -D + 0.3] : side === 'west' ? [0.3, s] : [W - 0.3, s]; this.light(p[0], y + 0.09, p[1]);
  }

  protected sideWalls() {
    const { b, st, r, D, W } = this, f = flight(D, W);
    for (const side of ['west', 'east'] as const) {
      const hs = this.holes(side);
      for (const z of this.betweens(side)) this.on(side, z, () => { this.wallLamp(side, z, 1.95, 0); });
      if (side === 'east') {
        // Pictures climb with the stairs.
        const n = Math.max(2, Math.round((f.landing - f.foot) / 1.25)); for (let i = 0; i < n; i++) { const t = (i + 0.35) / n, y = 1.25 + t * 1.9; if (y + 0.6 > WALL - 0.24) break; this.on(side, -f.foot - t * (f.landing - f.foot), () => picture(b, 0.5, 0.42 + r() * 0.16, 0, y, 0, st, r)); }
        continue;
      }
      const gaps = ranges([-D + 0.4, -0.5], hs.map(h => [h.a - 0.2, h.b + 0.2])); for (const [a, c] of gaps) if (c - a > 1.5) this.on(side, (a + c) / 2, () => { picture(b, 0.62, 0.5, -0.36, 1.7, 0, st, r); picture(b, 0.42, 0.54, 0.36, 1.66, 0, st, r); });
    }
  }

  /** The straight way from the door to the foot of the stairs, where nothing may stand. */
  private lane(): AABB[] {
    const f = flight(this.D, this.W), x = (this.door[0] + this.door[1]) / 2, z = -0.6, tz = -(f.foot - 0.62), w = 0.55;
    return Array.from({ length: AISLE }, (_, i) => { const t = i / (AISLE - 1), px = x + (f.x - x) * t, pz = z + (tz - z) * t; return { x0: px - w, x1: px + w, z0: pz - w, z1: pz + w }; });
  }

  /** Furniture that stands against the walls wherever there is room for it. */
  protected furniture() {
    const { b, st, r, W, D } = this, f = flight(D, W), list = [...st.pieces];
    const put = (side: 'back' | 'west' | 'east' | 'front', kind: Piece, s: number) => {
      const [hw, deep] = REACH[kind], box: AABB = side === 'back' ? { x0: s - hw, x1: s + hw, z0: -D, z1: -D + deep } : side === 'west' ? { x0: 0, x1: deep, z0: s - hw, z1: s + hw } : side === 'east' ? { x0: W - deep, x1: W, z0: s - hw, z1: s + hw } : { x0: s - hw, x1: s + hw, z0: -0.34 - deep, z1: -0.34 };
      if (!this.free(box.x0, box.x1, box.z0, box.z1)) return false;
      if (side === 'back' && box.x1 > f.x - 0.8 && box.x0 < f.x + 0.8) return false;
      if (side === 'back' && this.openBack().some(h => h.lo < 0.2 && box.x1 > h.a - 0.9 && box.x0 < h.b + 0.9)) return false;
      // Room to walk past in front of it.
      const front = side === 'back' ? { x0: box.x0, x1: box.x1, z0: box.z1, z1: box.z1 + 1 } : side === 'west' ? { x0: box.x1, x1: box.x1 + 1, z0: box.z0, z1: box.z1 } : side === 'east' ? { x0: box.x0 - 1, x1: box.x0, z0: box.z0, z1: box.z1 } : { x0: box.x0, x1: box.x1, z0: box.z0 - 1, z1: box.z0 };
      if (this.solid.some(o => o.x0 < front.x1 && o.x1 > front.x0 && o.z0 < front.z1 && o.z1 > front.z0)) return false;
      this.on(side, s, () => piece(b, kind, st, r)); this.solid.push(box); this.obstacles.push(box); return true;
    };
    const holes = this.holes('west'), [d0, d1] = this.door;
    let left = Math.round(5 + W / 5);
    const run = (side: 'back' | 'west' | 'east' | 'front', a: number, c: number, step: number, low = false) => {
      for (let s = a; s <= c && left > 0; s += step) {
        const under = side === 'west' && holes.find(h => s > h.a - 0.8 && s < h.b + 0.8); if (under && under.kind !== 'window') continue;
        if (side === 'front' && s > d0 - 1.4 && s < d1 + 1.4) continue;
        const i = list.findIndex(k => !((under || low) && ['dresser', 'cabinet', 'clock', 'mirror', 'ladder', 'plant', 'stove'].includes(k)) && s - REACH[k][0] > a - 0.62 && s + REACH[k][0] < c + 0.62);
        if (i < 0) continue; const k = list[i]; if (put(side, k, s)) { list.splice(i, 1); list.push(k); left--; s += REACH[k][0] * 2 + 0.3 - step; }
      }
    };
    run('back', 0.75, f.x - 1.4, 0.3); run('west', -D + 1, -1, 0.3); run('front', 0.8, W - 0.8, 0.3, true);
  }

  /** A few pieces in the open middle of a large floor, with a wide aisle left on every side. */
  private centre() {
    const { b, glow, st, r, W, D, def } = this, [d0, d1] = this.door, kinds = CENTRES[def.id] ?? [], most = Math.min(kinds.length, Math.floor(W * D / 62));
    const spots: [number, number, number][] = [];
    for (let x = 2; x <= W - 2.6; x += 0.4) for (let z = -D + 2.4; z <= -2.1; z += 0.35) spots.push([x, z, Math.abs(x - W / 2) * 0.35 + Math.abs(z + D * 0.45)]);
    spots.sort((a, c) => a[2] - c[2]);
    for (let i = 0, n = 0; i < kinds.length && n < most; i++) {
      const { hw, hd } = SETS[kinds[i]], GAP = 0.95;
      const at = spots.find(([x, z]) => {
        const box = { x0: x - hw - GAP, x1: x + hw + GAP, z0: z - hd - GAP, z1: z + hd + GAP };
        if ((def.departures || box.z1 > -2.6) && box.x1 > d0 - 0.4 && box.x0 < d1 + 0.4) return false;
        return !this.solid.some(o => o.x0 < box.x1 && o.x1 > box.x0 && o.z0 < box.z1 && o.z1 > box.z0) && this.free(x - hw, x + hw, z - hd, z + hd, 0.85);
      });
      if (!at) continue;
      const [x, z] = at, box = { x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd }; n++;
      b.push(x, 0, z); glow.push(x, 0, z); SETS[kinds[i]].draw({ b, glow, st, r, items: upperStyle(def.id).items, meal: upperMeal(def.id) }); b.pop(); glow.pop(); this.solid.push(box); this.obstacles.push(box);
    }
  }

  /** The tables out on the pavement, chairs included. */
  private pavement(): AABB[] { return this.def.stations.filter(s => s.type === 'table' && s.model === 'patio' && s.z > -0.5 && s.z < 1.5).map(s => ({ x0: s.x - 1.32, x1: s.x + 1.32, z0: 0, z1: s.z + 0.4 })); }

  /** Doorway, mat, and what stands on the pavement outside. */
  protected entrance(clearFront: boolean) {
    const { b, st, W, def, obstacles } = this, [d0, d1] = this.door, mid = (d0 + d1) / 2;
    for (const [a, c] of ranges([0, W], [[d0 - 0.24, d1 + 0.24], ...(def.shell.frontWindows ?? [])])) if (c - a > 0.1) { b.box(c - a, 0.66, 0.05, st.panelColor, (a + c) / 2, 0.01, -0.315); b.box(c - a, 0.062, 0.16, st.wood, (a + c) / 2, 0.67, -0.34); }
    b.box(d1 - d0 - 0.1, 0.022, 0.86, 0x8b6b46, mid, 0.002, -0.95, { r: 0.01 }); b.box(d1 - d0 - 0.34, 0.006, 0.62, st.paint, mid, 0.026, -0.95);
    if (!clearFront) return;
    // Flower boxes on either side of the door.
    for (const s of [-1, 1]) {
      const x = s < 0 ? d0 - 0.95 : d1 + 1.0, hatch = (def.shell.frontWindows ?? []).some(([p, q]) => x > p - 0.8 && x < q + 0.8); if (hatch || x < 0.6 || x > W - 0.6) continue;
      const used = [def.shell.meter ?? d1 + 1, def.shell.bin ?? d0 - 0.75]; const near = used.find(u => Math.abs(u - x) < 1); const at = near === undefined ? x : near + s * 1.15; if (at < 0.6 || at > W - 0.6 || used.some(u => Math.abs(u - at) < 0.95) || this.pavement().some(t => at + 0.5 > t.x0 && at - 0.5 < t.x1)) continue;
      b.push(at, 0, 0.42); b.box(1.1, 0.36, 0.36, st.wood, 0, 0, 0, { r: 0.02 }); b.box(1.16, 0.05, 0.42, st.beam, 0, 0.34, 0); for (let i = 0; i < 9; i++) { const p = -0.45 + i * 0.112; b.sphere(0.11, [0x5f8a4c, 0x7a9e56, 0x4b7443][i % 3], p, 0.46, (i % 2 - 0.5) * 0.14, { seg: 6, rings: 4 }); b.sphere(0.06, [0xe58a8a, 0xf2c14e, 0xf4e7d3, st.accent][i % 4], p, 0.59 + (i % 3) * 0.03, (i % 2 - 0.5) * 0.16, { seg: 6, rings: 4 }); } b.pop();
      obstacles.push({ x0: at - 0.56, x1: at + 0.56, z0: 0.2, z1: 0.64 });
    }
  }

  protected backing(sides: Side[]) {
    const { b, st, W, D } = this;
    const body = (x: number, z: number, ry: number, long: number, s: Side) => { b.push(x, 0, z, ry); let at = 0; const p = (a: number, c: number, lo: number, hi: number) => { if (c - a > 0.01 && hi - lo > 0.01) b.box(c - a, hi - lo, 0.26, shade(st.plaster, -0.08), a + (c - a) / 2, lo, -0.165); }; for (const h of [...s.holes].sort((u, v) => u.a - v.a)) { p(at, h.a, -0.02, WALL - 0.01); p(h.a, h.b, -0.02, h.lo); p(h.a, h.b, h.hi, WALL - 0.01); at = h.b; } p(at, long, -0.02, WALL - 0.01); b.pop(); };
    body(0, -D, 0, W, sides[0]); body(0, 0, Math.PI / 2, D, sides[1]); body(W, -D, -Math.PI / 2, D, sides[2]);
  }
  build(lamp?: (x: number, z: number) => [number, number, number]): Shell {
    const { def, W, D, b, owned, obstacles, st } = this, sh = def.shell, group = new THREE.Group(), [d0, d1] = this.door, f = flight(D, W);
    this.posts();
    if (owned) { this.backWall(); this.sideWalls(); }
    // The bay the stairs climb through belongs to them from the start.
    const bay: AABB = { x0: f.x - 0.72, x1: W, z0: -f.landing, z1: -f.foot };
    if (owned) { this.solid.push(bay, { x0: f.x - 1.9, x1: W, z0: -f.foot, z1: 0 }); obstacles.push(bay); const own = this.solid.length; this.solid.push(...this.lane()); this.furniture(); this.centre(); this.solid.splice(own, AISLE); }
    const back = this.openBack();
    if (!back.length) obstacles.push({ x0: -T, x1: W + T, z0: -D - T, z1: -D }); else for (const [a, c] of ranges([-T, W + T], [[def.departures!.door[0] - 0.83, def.departures!.door[0] + 0.83]])) obstacles.push({ x0: a, x1: c, z0: -D - T, z1: -D });
    const westDoor = owned && sh.westDoor ? [sh.westDoor] : [];
    for (const [a, c] of ranges([-D, 0], westDoor)) obstacles.push({ x0: -T, x1: 0, z0: a, z1: c });
    obstacles.push({ x0: W, x1: W + T, z0: -D, z1: 0 });
    for (const [a, c] of ranges([0, W], owned ? [[d0, d1]] : [])) obstacles.push({ x0: a, x1: c, z0: -T, z1: 0 });
    if (owned) for (const [a, c] of [[d0 - 0.24, d0], [d1, d1 + 0.24]]) obstacles.push({ x0: a, x1: c, z0: -T, z1: 0 });
    if (sh.forecourt) buildForecourt(b, def, D, owned, this.theme, obstacles);
    if (owned) {
      this.entrance(!def.departures);
      // The board goes on whichever stretch of the front has nothing else on it.
      const tables = this.pavement(), free = (x: number) => x >= 0.45 && x < W - 0.45 && !(sh.frontWindows ?? []).some(([p, q]) => x > p - 0.6 && x < q + 0.6) && ![...tables, ...obstacles.filter(o => o.z0 >= 0 && o.z0 < 1)].some(o => x > o.x0 - 0.36 && x < o.x1 + 0.36);
      const ax = [d1 + 3.1, ...tables.map(t => t.x1 + 0.4), d0 - 3.1].find(free);
      if (!def.departures && ax !== undefined) { group.add(pavementSign(b, def, this.theme, ax)); obstacles.push({ x0: ax - 0.34, x1: ax + 0.34, z0: 0, z1: 0.56 }); }
      if (def.id === 'fashion') {
        this.fashion = fashionWindow(); this.fashion.position.set(4.52, 0.45, -0.91); group.add(this.fashion);
        b.box(2.24, 0.42, 0.84, st.paint, 4.52, 0.01, -0.91, { r: 0.02 }); b.box(2.3, 0.05, 0.9, st.wood, 4.52, 0.4, -0.91); obstacles.push({ x0: 3.4, x1: 5.64, z0: -1.36, z1: -0.46 });
      }
      if (this.cinema) group.add(this.cinema);
      // A bordered rug where people come in, if the room has one.
      if (st.floor.rug) { const [c, e] = st.floor.rug, mid = (d0 + d1) / 2, long = Math.min(3, D * 0.28); b.box(1.7, 0.012, long, e, mid, 0.004, -1.6 - long / 2); b.box(1.5, 0.006, long - 0.2, c, mid, 0.014, -1.6 - long / 2); for (let i = 0; i < 4; i++) b.cyl(0.13, 0.13, 0.005, e, mid, 0.0185, -1.9 - (long - 0.6) * i / 3, { seg: 4 }); }
    } else {
      group.name = 'lease-preview'; leaseFront(b, this.glass, this.bulbs, def, W);
      // Dust sheets over whatever the last people left behind.
      for (let i = 0; i < 3; i++) { const x = W * (0.2 + i * 0.28); b.box(1.3, 0.8 + 0.2 * (i % 2), 0.9, 0xe2dccb, x, 0, -D + 0.9 + (i % 2) * 0.8, { r: 0.12, ry: 0.2 * (i - 1) }); b.box(1.5, 0.05, 1.05, 0xd6cfbb, x, 0, -D + 0.9 + (i % 2) * 0.8, { ry: 0.2 * (i - 1) }); }
    }
    const lampsOn = (side: 'west' | 'east') => owned ? this.betweens(side) : [], hole = (side: 'west' | 'east') => this.holes(side);
    const sides: Side[] = [
      { long: W, at: [0, -D], run: [1, 0], holes: back, lamps: owned ? this.stops.slice(1, -1).filter(x => !this.taken().some(([p, q]) => x > p && x < q)) : [], brick: Math.max(1, Math.round(W / 6)) },
      { long: D, at: [0, 0], run: [0, -1], holes: hole('west').map(h => ({ a: -h.b, b: -h.a, lo: h.lo, hi: h.hi })), lamps: lampsOn('west').map(z => -z), brick: 1 },
      { long: D, at: [W, -D], run: [0, 1], holes: hole('east').map(h => ({ a: h.a + D, b: h.b + D, lo: h.lo, hi: h.hi })), lamps: lampsOn('east').map(z => z + D), brick: 2 },
    ];
    // Solid backing behind the painted faces, down to the footing.
    this.backing(sides);
    b.box(W + 0.6, 0.15, D + 0.6, shade(st.floor.b, -0.25), W / 2, -0.18, -D / 2);
    group.add(b.mesh());
    const wall = walls(sides, st, hash(def.id)); wall.name = 'room-walls';
    const ground = floor(W, D, st, hash(def.id), [...this.lamps, ...sides[0].lamps.map(x => ({ x, z: 0.9 })), { x: (d0 + d1) / 2, z: D - 1.4 }, ...def.stations.filter(s => s.type === 'service' || s.type === 'table').map(s => ({ x: s.x, z: s.z + D }))], undefined, [
      ...obstacles.filter(o => o.x0 >= 0 && o.x1 <= W + 0.01 && o.z0 >= -D && o.z1 <= 0 && o !== bay).map(o => ({ x0: o.x0, x1: o.x1, z0: o.z0 + D, z1: o.z1 + D })),
      ...(owned ? def.stations.filter(s => s.z < -0.6).map(s => { const p = s.type === 'producer' ? PRODUCER_LAYOUT[s.model] : undefined, w = p ? p.w / 2 : s.type === 'table' ? 0.5 : 0.62, d = p ? p.d / 2 : s.type === 'table' ? 0.45 : 0.34; return { x0: s.x - w, x1: s.x + w, z0: s.z + D - d, z1: s.z + D + d }; }) : []),
    ]); ground.name = 'room-floor';
    group.add(wall, ground);
    if (!this.glass.empty) { const g = this.glass.mesh(windowGlass, false); g.name = 'shop-window-glass'; group.add(g); }
    if (!this.glow.empty) group.add(this.glow.mesh(MAT.glow, false));
    if (!this.bulbs.empty) { const l = lamp ? this.bulbs.build(...lamp(def.lotX, 0)) : this.bulbs.build(def.lotX); l.name = 'shop-fixtures'; group.add(l); }
    return { group, obstacles, width: W, look: { lamps: this.shining, wall: st.plaster, floor: st.floor.a }, fashionDisplay: this.fashion, cinemaProgramme: this.cinema };
  }
}
export function cityRoom(def: BusinessDef, expanded: boolean, owned: boolean, theme: ThemeDef, lamp?: (x: number, z: number) => [number, number, number]): Shell {
  return new Room(def, expanded, owned, theme).build(lamp);
}
