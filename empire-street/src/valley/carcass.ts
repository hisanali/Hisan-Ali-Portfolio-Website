// The joinery every shop building is put together from. The rooms inside are the shop's own; this
// puts real walls, openings, floors and roofs round them, in the shop's own frame: x along the
// front from its left corner, z 0 at the front and negative towards the back.

import * as THREE from 'three';
import { SKYLINE } from '../config/airfield';
import type { BusinessDef } from '../config/types';
import { Builder, shade } from '../gfx/builder';
import { nightIntensity, nightLens } from '../gfx/night';
import { glaze } from '../gfx/finish';
import { windowGlass } from '../gfx/shop-windows';
import { block, corners, windowPane, type House } from './buildings';
import { Skin, texture } from './details';
import { wallMaterial } from './flock';
import { sideHoles } from './rooms/style';
import { Lean } from './lean';
import { letterMaterial, lettering, type Lettering } from './lettering';

/** Where the ground floor ends and whatever is built above it begins. */
export const CEILING = 3.62;
/** From the floor of one upper storey to the next. The first starts at 3.8. */
export const RISE = 3.6;
/** Shop windows hold a little of the sky by day and the warmth of the room at night. */
export const shopGlass = windowGlass.clone();
glaze(shopGlass, 'shop', nightIntensity);

/** How far the outer faces stand from the edge of the room: on the front, and on the other three sides. */
export const FRONT = 0.16, OUT = 0.58;
export const INNER = 0.34, INNER_FRONT = 0.28;

export type Side = 'front' | 'back' | 'west' | 'east';
export interface Hole { a: number; b: number; y0: number; y1: number; glass?: boolean; bars?: number; kind?: 'door' | 'hatch' }
export interface Panes { n: number; w: number; h: number; up?: number; arch?: boolean; shutters?: boolean; box?: boolean; from?: number; to?: number }
export interface Ground {
  wall: number; trim: number;
  /** Width of the piers between the shop windows, and how far apart they stand. */
  pier?: number; bay?: number; head?: number;
  /** Panels under the shop windows. */
  sill?: number; sides?: number; back?: number; glazing?: number;
}

/** An opening in a floor for the stairs, in the shop's own frame from its front left corner. */
export interface Well { x0: number; x1: number; z0: number; z1: number }

export class Carcass {
  readonly b = new Lean(); /** What stands on the roof, cleared while someone is up there among the real tables. */ readonly plants = new Lean(); readonly lit = new Builder(); readonly glass = new Builder();
  /** Stands in the openings when the rooms behind them are too far off to draw. */
  readonly blind = new Builder(); readonly blindLit = new Builder();
  readonly wide: number; readonly long: number;
  readonly door: [number, number];
  private skins: [number, Skin][] = [];
  private words: THREE.BufferGeometry[] = [];
  private seed = 7;

  constructor(readonly def: BusinessDef, readonly W: number, readonly D: number, readonly level: number, readonly owned: boolean, readonly pal: House, readonly wells: Well[] = []) {
    this.wide = W + OUT * 2; this.long = D + FRONT + OUT;
    this.door = [def.shell.door[0] - 0.24, def.shell.door[1] + 0.24];
  }
  rand = () => (this.seed = (this.seed * 9301 + 49297) % 233280) / 233280;
  /** Give a colour a surface wherever it is used on this building. */
  skin(color: number, skin: Skin) { for (const c of [color, shade(color, -0.08), shade(color, -0.14)]) this.skins.push([c, skin]); return color; }

  private open(x: number, y: number, z: number, ry: number, f: () => void) {
    const all = [this.b, this.plants, this.lit, this.glass, this.blind, this.blindLit];
    for (const p of all) p.push(x, y, z, ry);
    f();
    for (const p of all) p.pop();
  }
  /** Work in the middle of the building at this height, with z towards the street. */
  top(y: number, f: () => void) { this.open(this.W / 2, y, (FRONT - this.D - OUT) / 2, 0, f); }
  /** Work on one wall: x along it, z 0 at its outer face and positive away from the building. */
  on(side: Side, f: (u: (s: number) => number, half: number) => void) {
    const { W, D } = this;
    if (side === 'front') this.open(W / 2, 0, FRONT, 0, () => f(s => s - W / 2, W / 2 + OUT));
    else if (side === 'back') this.open(W / 2, 0, -D - OUT, Math.PI, () => f(s => W / 2 - s, W / 2 + OUT));
    else if (side === 'west') this.open(-OUT, 0, -D / 2, -Math.PI / 2, () => f(s => s + D / 2, D / 2));
    else this.open(W + OUT, 0, -D / 2, Math.PI / 2, () => f(s => -s - D / 2, D / 2));
  }
  private extent(side: Side): [number, number] { return side === 'front' || side === 'back' ? [-OUT, this.W + OUT] : [-this.D - INNER, -INNER_FRONT]; }

  /** A wall with openings in it. Openings are measured in the shop's frame, along x or z. */
  wall(side: Side, y0: number, y1: number, color: number, holes: Hole[] = []) {
    const thick = side === 'front' ? FRONT + INNER_FRONT : OUT - INNER, [from, to] = this.extent(side);
    this.on(side, u => {
      const piece = (a: number, c: number, lo: number, hi: number) => { if (c - a > 0.01 && hi - lo > 0.01) this.b.box(c - a, hi - lo, thick, color, u((a + c) / 2), lo, -thick / 2); };
      let at = from;
      for (const h of [...holes].sort((p, q) => p.a - q.a)) { piece(at, h.a, y0, y1); piece(h.a, h.b, y0, h.y0); piece(h.a, h.b, h.y1, y1); at = h.b; }
      piece(at, to, y0, y1);
    });
    return thick;
  }
  /** Frame an opening: jambs, a head, bars and glass, and a blind for when the shop is far away. */
  frame(side: Side, h: Hole, trim: number, thick: number, light = 0) {
    const w = h.b - h.a, tall = h.y1 - h.y0;
    this.on(side, u => {
      const x = u((h.a + h.b) / 2), { b } = this;
      for (const s of [-1, 1]) b.box(0.09, tall, 0.12, trim, x + s * (w / 2 - 0.045), h.y0, 0.0);
      b.box(w, 0.1, 0.13, trim, x, h.y1 - 0.1, 0.004);
      if (h.kind !== 'door') {
        const bars = h.bars ?? Math.max(1, Math.round(w / 1.5));
        for (let i = 1; i < bars; i++) b.box(0.055, tall - 0.12, 0.07, trim, x - w / 2 + w * i / bars, h.y0, -0.02);
        if (h.kind !== 'hatch') b.box(w - 0.1, 0.055, 0.07, trim, x, h.y0 + tall * 0.72, -0.021);
      }
      if (h.glass) this.glass.box(w - 0.12, tall - 0.12, 0.02, 0xd9e8e4, x, h.y0 + 0.02, -0.03);
      this.blind.box(w - 0.02, tall - 0.02, 0.04, light ? 0x4a5f63 : 0x57707a, x, h.y0 + 0.01, -thick * 0.7);
      this.blindLit.box(w - 0.12, tall - 0.14, 0.02, [0xffc272, 0xffd08a, 0xffb765][Math.abs(Math.round(h.a * 3)) % 3], x, h.y0 + 0.06, -thick * 0.7 + 0.04);
    });
  }

  /** Front openings: the door, and shop windows between piers that keep clear of the serving hatches. */
  private shopfront(g: Ground): Hole[] {
    const { W, def } = this, [d0, d1] = this.door, head = g.head ?? 2.75, pier = g.pier ?? 0.34, bay = g.bay ?? 3, out: Hole[] = [];
    const hatches = (def.shell.frontWindows ?? []).map(([a, b]) => [a - 0.12, b + 0.12]);
    for (const [a, c] of [[0.02, d0 - pier], [d1 + pier, W - 0.02]]) {
      if (c - a < 0.7) continue;
      const cuts = [a];
      for (let i = 1, n = Math.max(1, Math.round((c - a) / bay)); i < n; i++) {
        let x = a + (c - a) * i / n;
        for (const [p, q] of hatches) if (x > p - pier && x < q + pier) x = x - p < q - x ? p - pier / 2 : q + pier / 2;
        if (x - cuts[cuts.length - 1] > 0.9 && c - x > 0.9) cuts.push(x);
      }
      cuts.push(c);
      for (let i = 0; i + 1 < cuts.length; i++) {
        const lo = cuts[i] + (i ? pier / 2 : 0), hi = cuts[i + 1] - (i + 2 < cuts.length ? pier / 2 : 0), hatch = hatches.some(([p, q]) => (p + q) / 2 > lo && (p + q) / 2 < hi);
        out.push({ a: lo, b: hi, y0: 0.72, y1: head, glass: !hatch, kind: hatch ? 'hatch' : undefined, bars: hatch ? 1 : undefined });
      }
    }
    out.push({ a: d0, b: d1, y0: 0, y1: Math.max(2.86, head), kind: 'door' });
    return out;
  }
  /** Side openings line up with the windows of the room, and with its doors and hatches. */
  private flank(side: 'west' | 'east'): Hole[] {
    return sideHoles(this.def, side, this.owned).map(h => ({ a: h.a, b: h.b, y0: h.lo, y1: h.hi, glass: h.kind === 'window', kind: h.kind === 'window' ? undefined : h.kind, bars: h.kind === 'window' ? 2 : 1 }));
  }

  /** Everything up to the ceiling. */
  ground(g: Ground) {
    const { W, D, b } = this, sides = g.sides ?? g.wall, back = g.back ?? sides;
    const front = this.shopfront(g), thick = this.wall('front', 0, CEILING, g.wall, front);
    for (const h of front) {
      this.frame('front', h, g.trim, thick);
      if (h.y0 > 0.5 && h.kind !== 'hatch') this.on('front', u => {
        // A panelled board under each window hides the plain wall of the room.
        const w = h.b - h.a, x = u((h.a + h.b) / 2), n = Math.max(1, Math.round(w / 1.1)), c = g.sill ?? shade(g.wall, -0.1);
        b.box(w - 0.012, 0.712, 0.1, c, x, 0, -0.09); b.box(w + 0.06, 0.1, 0.2, g.trim, x, 0.7, -0.02);
        for (let i = 0; i < n; i++) b.box(w / n - 0.2, 0.4, 0.03, shade(c, 0.12), x - w / 2 + (i + 0.5) * w / n, 0.16, -0.03);
      });
    }
    for (const side of ['west', 'east'] as const) {
      const holes = this.flank(side), t = this.wall(side, 0, CEILING, sides, holes);
      for (const h of holes) this.frame(side, h, g.trim, t);
    }
    // The terminal looks out over the apron, with the gate at the far end of its long window.
    const gate = this.def.departures?.door[0], rear: Hole[] = [];
    if (gate !== undefined) {
      const [a, c] = [SKYLINE.windowStart, gate - 0.83], n = 10, pane = (a: number, b: number) => rear.push({ a, b, y0: SKYLINE.windowSill, y1: SKYLINE.windowHead, glass: true, bars: 2 });
      for (let i = 0; i < n; i++) pane(a + (c - a) * i / n + (i ? 0.13 : 0), a + (c - a) * (i + 1) / n - (i < n - 1 ? 0.13 : 0.1));
      pane(gate + 0.93, SKYLINE.windowEnd); rear.push({ a: gate - 0.83, b: gate + 0.83, y0: 0, y1: SKYLINE.windowHead, kind: 'door' });
    }
    const deep = this.wall('back', 0, CEILING, back, rear);
    for (const h of rear) this.frame('back', h, g.trim, deep);
    if (gate === undefined) this.on('back', (u, half) => {
      this.serviceDoor(u(W * 0.78)); b.box(0.5, 0.7, 0.2, 0x8a938f, u(W * 0.62), 1.1, 0.1, { r: 0.03 });
      for (const s of [-1, 1]) this.pipe(s * (half - 0.35), CEILING);
      for (let i = 0; i < 3; i++) windowPane(b, this.lit, u(W * (0.12 + 0.17 * i)), 1.5, 0, 0.9, 1, this.pal, 0.2 + this.rand() * 0.6);
    });
    // The floor above, seen from under it, and the plinth the walls stand on.
    this.slab(-OUT / 2, W + OUT / 2, -D - 0.35, 0.15, CEILING, 0.16, shade(g.trim, 0.1), this.wells[0]);
    this.slab(0, W, -D, 0, CEILING - 0.02, 0.02, 0xf4ead9, this.wells[0]);
    // Joists from front to back with a bearer across the middle, trimmed round the stairs.
    { const well = this.wells[0], n = Math.max(2, Math.round(W / 1.55)), wood = 0x6a4a33, y = CEILING - 0.135, hit = (x: number) => well && x > well.x0 - 0.1 && x < well.x1 + 0.1;
      const beam = (x: number, a: number, c: number) => { if (c - a > 0.2) this.b.box(0.11, 0.125, c - a, wood, x, y, (a + c) / 2); };
      for (let i = 1; i < n; i++) { const x = W * i / n; if (hit(x)) { beam(x, -D, well!.z0 - 0.06); beam(x, well!.z1 + 0.06, 0); } else beam(x, -D, 0); }
      if (well) for (const x of [well.x0 - 0.05, well.x1 + 0.05]) if (x > 0.1 && x < W - 0.1) this.b.box(0.1, 0.13, well.z1 - well.z0 + 0.2, wood, x, y - 0.004, (well.z0 + well.z1) / 2);
    }
    for (const x of [-OUT, W + OUT]) b.box(0.1, 0.34, this.long - 0.02, shade(sides, -0.28), x, -0.08, (FRONT - D - OUT) / 2);
    b.box(this.wide + 0.06, 0.34, 0.1, shade(back, -0.28), W / 2, -0.08, -D - OUT);
  }
  /** A floor with the stairs left open. */
  private slab(x0: number, x1: number, z0: number, z1: number, y: number, tall: number, color: number, well?: Well) {
    const piece = (a: number, c: number, d: number, e: number) => { if (c - a > 0.01 && e - d > 0.01) this.b.box(c - a, tall, e - d, color, (a + c) / 2, y, (d + e) / 2); };
    if (!well) return piece(x0, x1, z0, z1);
    piece(x0, x1, z0, well.z0); piece(x0, x1, well.z1, z1); piece(x0, well.x0, well.z0, well.z1); piece(well.x1, x1, well.z0, well.z1);
  }
  serviceDoor(x: number) {
    const { b } = this;
    b.box(1.24, 2.3, 0.1, this.pal.trim, x, 0, 0.02); b.box(1, 2.12, 0.07, shade(this.pal.accent, -0.15), x, 0.02, 0.07); b.box(0.06, 0.16, 0.06, 0xd8b26a, x + 0.36, 1, 0.12);
    b.box(1.5, 0.1, 0.7, shade(this.pal.trim, -0.1), x, 2.42, 0.3, { rx: 0.16 }); b.box(1.6, 0.12, 0.8, 0xa9a091, x, -0.02, 0.34);
  }
  pipe(x: number, top: number, z = 0.07) {
    this.b.cyl(0.055, 0.055, top - 0.4, 0x5d6a66, x, 0.2, z, { seg: 6 });
    for (let y = 1.1; y < top - 0.4; y += 1.8) this.b.box(0.17, 0.05, 0.13, 0x4d5956, x, y, z);
  }

  /** The walls of one storey above the ground floor, with rows of windows. Returns its top. */
  storey(y: number, tall: number, walls: { front: number; sides?: number; back?: number }, rows: Partial<Record<Side, Panes | Panes[]>> = {}) {
    const color = (s: Side) => s === 'front' ? walls.front : s === 'back' ? walls.back ?? walls.sides ?? walls.front : walls.sides ?? walls.front;
    // A wall nobody gave a surface to is plastered.
    for (const s of ['front', 'back', 'west', 'east'] as const) { const c = color(s); if (!this.skins.some(k => k[0] === c)) this.skins.push([c, Skin.Lime]); this.wall(s, y, y + tall, c); for (const r of [rows[s] ?? []].flat()) { this.row(s, y, r); if (this.level) this.panes(s, y, r); } }
    return y + tall;
  }
  row(side: Side, y: number, p: Panes) {
    const [from, to] = this.extent(side), a = p.from ?? from + 0.4, c = p.to ?? to - 0.4;
    this.on(side, u => { for (let i = 0; i < p.n; i++) windowPane(this.b, this.lit, u(a + (c - a) * (i + 0.5) / p.n), y + (p.up ?? 0.95), 0, p.w, p.h, this.pal, this.rand(), p); });
  }
  /** The same windows from inside the room. */
  private panes(side: Side, y: number, p: Panes) {
    const [from, to] = this.extent(side), a = p.from ?? from + 0.4, c = p.to ?? to - 0.4, thick = side === 'front' ? FRONT + INNER_FRONT : OUT - INNER, { b } = this;
    this.on(side, u => {
      for (let i = 0; i < p.n; i++) {
        const x = u(a + (c - a) * (i + 0.5) / p.n), at = y + (p.up ?? 0.95), z = -thick;
        b.box(p.w + 0.2, p.h + 0.2, 0.05, this.pal.trim, x, at - 0.1, z - 0.02); b.box(p.w, p.h, 0.02, 0xa9cdd2, x, at, z - 0.05);
        b.box(0.05, p.h, 0.03, this.pal.trim, x, at, z - 0.062); b.box(p.w, 0.05, 0.03, this.pal.trim, x, at + p.h * 0.55, z - 0.063); b.box(p.w + 0.36, 0.07, 0.2, this.pal.trim, x, at - 0.17, z - 0.09);
      }
    });
  }
  /** A ledge all the way round. */
  band(y: number, tall: number, out: number, color: number, r = 0.03) {
    const w = this.wide + out * 2, l = this.long + out * 2, { b } = this;
    // Level with the ceiling it only goes round the walls, so that the rooms can be opened up from above.
    if (y < CEILING && y + tall > CEILING - 0.04) this.top(y, () => { const t = out + 0.2; for (const s of [-1, 1]) { b.box(w, tall, t, color, 0, 0, s * (l - t) / 2, { r }); b.box(t, tall, l - t * 2 + 0.04, color, s * (w - t) / 2, 0, 0); } });
    else this.top(y, () => b.box(w, tall, l, color, 0, 0, 0, { r }));
  }
  /** Four sloping sides up to a ridge, or to a flat top. */
  hip(y: number, rise: number, eave: number, color: number, topW: number, topD: number) {
    this.top(y, () => block(this.b, corners(this.wide + eave * 2, this.long + eave * 2), corners(topW, topD), 0, rise, color));
  }
  /** A roof bent over hoops, with filled ends. `along` runs it from side to side. */
  vault(y: number, w: number, l: number, rise: number, color: number, end: number, along: boolean, x = 0, z = 0) {
    this.top(y, () => {
      const arc = (r: number): [number, number][] => Array.from({ length: 15 }, (_, i) => { const a = Math.PI * i / 14; return [Math.cos(a) * (w / 2 + r), Math.sin(a) * (rise + r)] as [number, number]; });
      const o = { ry: along ? Math.PI / 2 : 0 };
      this.b.fin(arc(0.14), l + 0.3, color, x, 0, z, o); this.b.fin(arc(-0.06), l + 0.36, end, x, 0.01, z, o);
    });
  }
  /** A flat roof with a wall round it. Once the top floor is open it is fitted out as a garden. */
  flat(y: number, tall: number, wall: number, cap: number, deck = 0xb9a88c, well?: Well) {
    const base = Math.max(y - 0.04, CEILING + 0.01);
    this.slab(-OUT + 0.15, this.W + OUT - 0.15, -this.D - OUT + 0.15, FRONT - 0.15, base, y + 0.08 - base, deck, well);
    this.top(y, () => {
      const { b, wide, long } = this;
      for (const s of [-1, 1]) {
        b.box(wide, tall, 0.24, wall, 0, 0, s * (long / 2 - 0.12)); b.box(0.24, tall, long - 0.48, wall, s * (wide / 2 - 0.12), 0, 0);
        b.box(wide + 0.12, 0.1, 0.36, cap, 0, tall, s * (long / 2 - 0.12)); b.box(0.36, 0.1, long - 0.6, cap, s * (wide / 2 - 0.12), tall, 0);
      }
    });
  }
  /** The roof as a place to sit, for a shop with its top floor open. */
  garden(y: number, wall: number, cap: number) {
    this.flat(y, 0.72, wall, cap, 0xb58a5e, this.wells[1]);
    this.top(y, () => {
      const { plants: b, wide, long } = this;
      for (let i = 0, n = Math.round(wide / 1.9); i < n; i++) for (const s of [-1, 1]) if (s < 0 || i % 2) {
        const x = (i + 0.5) * wide / n - wide / 2, z = s * (long / 2 - 0.62);
        b.box(1.5, 0.46, 0.56, 0x8a6242, x, 0.08, z, { r: 0.03 });
        for (let j = 0; j < 3; j++) b.sphere(0.34, [0x5f8d4c, 0x78a058, 0x4f7a41][(i + j) % 3], x + (j - 1) * 0.42, 0.72, z, { seg: 6, rings: 4 });
      }
      for (const s of [-1, 1]) {
        const x = s * wide * 0.27, z = long * 0.08;
        b.cyl(0.05, 0.05, 2.3, 0xe9dcc0, x, 0.08, z, { seg: 6 }); b.cone(1.35, 0.5, s > 0 ? this.pal.accent : 0xf0e0bd, x, 2.2, z, { seg: 8 });
        b.cyl(0.55, 0.55, 0.06, 0x9a6b46, x, 0.78, z, { seg: 10 });
      }
    });
  }
  /** Solid letters. Their feet stand at x, y and their backs against z. */
  name(text: string, x: number, y: number, z: number, o: Lettering & { ry?: number }) {
    const { geo, width } = lettering(text, o);
    // Moving a geometry evens out its normals, and the length of a normal marks the lit face of a letter.
    const mark = geo.attributes.normal.clone();
    geo.applyMatrix4(new THREE.Matrix4().makeRotationY(o.ry ?? 0).setPosition(x, y, z));
    const n = geo.attributes.normal;
    for (let i = 0; i < n.count; i++) if (mark.getZ(i) > 1.5) n.setXYZ(i, n.getX(i) * 2, n.getY(i) * 2, n.getZ(i) * 2);
    this.words.push(geo);
    if (o.hold && !o.ry) {
      const { back, foot } = o.hold, iron = 0x3a3f3e, legs = Math.max(2, Math.round(width / 1.6));
      if (back) for (const k of [0.24, 0.72]) this.b.box(width, 0.035, 0.03, iron, x, y + o.high * k, z - 0.02);
      if (foot) this.b.box(width, 0.05, 0.1, iron, x, y - 0.045, z + 0.05);
      for (let i = 0; i < legs; i++) {
        const u = x + ((i + 0.5) / legs - 0.5) * width;
        if (back) this.b.box(0.035, 0.035, back, iron, u, y + o.high * 0.5, z - 0.02 - back / 2);
        if (back) this.b.box(0.035, o.high * 0.52, 0.03, iron, u, y + o.high * 0.24, z - 0.02);
        if (foot) this.b.box(0.04, foot, 0.04, iron, u, y - 0.03 - foot, z + 0.05);
      }
    }
    return width;
  }
  /** The name on the front wall, `x` from the middle. */
  title(text: string, y: number, o: Lettering & { x?: number; out?: number }) { return this.name(text, this.W / 2 + (o.x ?? 0), y, FRONT + (o.out ?? 0.04), o); }

  finish() {
    const group = new THREE.Group(), far = new THREE.Group();
    const add = (g: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, name: string, shadow: boolean) => {
      const m = new THREE.Mesh(geo, mat); m.name = name; m.castShadow = m.receiveShadow = shadow; if (mat === nightLens) m.renderOrder = 2; g.add(m); return m;
    };
    add(group, texture(this.b.geometry(), this.skins), wallMaterial, 'shop-building', true);
    if (!this.plants.empty) add(group, texture(this.plants.geometry(), this.skins), wallMaterial, 'roof-garden', true);
    if (!this.lit.empty) add(group, this.lit.geometry(), nightLens, 'shop-lights', false);
    if (this.words.length) {
      let n = 0, m = 0; for (const g of this.words) { n += g.attributes.position.count; m += g.index!.count; }
      const all = new THREE.BufferGeometry(), idx = new Uint32Array(m); let at = 0, i = 0;
      for (const key of ['position', 'normal', 'color']) { const d = new Float32Array(n * 3); let o = 0; for (const g of this.words) { d.set(g.attributes[key].array, o); o += g.attributes[key].array.length; } all.setAttribute(key, new THREE.BufferAttribute(d, 3)); }
      for (const g of this.words) { for (const k of g.index!.array) idx[i++] = k + at; at += g.attributes.position.count; g.dispose(); }
      all.setIndex(new THREE.BufferAttribute(idx, 1)); add(group, all, letterMaterial, 'shop-name', true);
    }
    if (!this.glass.empty) add(group, this.glass.geometry(), shopGlass, 'shop-glass', false);
    add(far, this.blind.geometry(), wallMaterial, 'shop-blinds', false); add(far, this.blindLit.geometry(), nightLens, 'shop-blind-lights', false);
    far.visible = false;
    group.name = 'exterior'; far.name = 'blinds';
    return { group, far };
  }
}
