// The city's own floors above a shop. A timber staircase climbs close along the side wall and up
// into the back corner, out of everyone's way. Above it is a furnished room that suits the business,
// and above that a planted roof with somewhere to sit.

import * as THREE from 'three';
import type { BusinessDef, ThemeDef } from '../config/types';
import { Builder, MAT, shade } from '../gfx/builder';
import { CinemaFilm } from '../gfx/cinema-film';
import { levels, type Building } from '../world/shop-building';
import { roofCentre, upperMeal, upperStyle, type UpperStyle } from '../world/shop-upper';
import type { AABB } from '../world/nav';
import type { Site } from '../world/site';
import { hash } from '../world/shell';
import { BRASS, IRON, REACH, board, piece, type Rand } from './rooms/props';
import { Room } from './rooms/room';
import { LOFTS, SETS, type Props, type Seat, type SetKind } from './rooms/sets';
import { decorated, flight, type Piece, type RoomStyle } from './rooms/style';
import { floor, walls, type Side } from './rooms/surfaces';

const STEPS = 20, HALF = 0.6;
type Run = ReturnType<typeof flight>;
type Lamp = (x: number, z: number) => [number, number, number];

/** One flight of stairs. `under` fills in the space beneath it with a panelled cupboard. */
function stairs(b: Builder, f: Run, st: RoomStyle, under: boolean) {
  const { x, foot, landing } = f, rise = levels[1] / STEPS, go = (landing - foot) / STEPS, k = rise / go, top = levels[1], pale = shade(st.wood, 0.12), side = x - HALF;
  // Shapes drawn from the side: how deep in the shop, and how high.
  const from = (pts: [number, number][], t: number, c: number, at: number) => b.fin(pts, t, c, at, 0, 0, { ry: Math.PI / 2 });
  for (let i = 0; i < STEPS; i++) {
    const y = rise * (i + 1), z = -(foot + go * (i + 0.5));
    b.box(HALF * 2 + 0.04, 0.05, go + 0.035, st.wood, x, y - 0.05, z + 0.017, { r: 0.012 });
    b.box(HALF * 2 - 0.04, rise - 0.05, 0.024, pale, x, y - rise, z + go / 2 - 0.014);
    b.box(0.6, 0.012, go + 0.02, st.accent, x, y - 0.002, z + 0.017); b.box(0.6, rise - 0.03, 0.012, st.accent, x, y - rise + 0.008, z + go / 2 + 0.004);
    b.box(0.68, 0.014, 0.014, BRASS, x, y - rise + 0.014, z + go / 2 + 0.018);
    b.cyl(0.016, 0.02, 0.84, st.beam, side, y, z, { seg: 6 }); b.sphere(0.034, st.beam, side, y + 0.38, z, { sy: 1.5, seg: 7, rings: 5 });
  }
  for (const s of [side, x + HALF]) from([[foot - 0.06, 0.004], [foot + 0.3 / k, 0.004], [landing, top - 0.31], [landing, top + 0.012], [foot - 0.06, 0.2]], 0.06, st.beam, s - 0.012);
  from([[foot - 0.04, rise + 0.83], [landing, top + 0.83], [landing, top + 0.91], [foot - 0.04, rise + 0.91]], 0.085, st.wood, side);
  b.box(0.14, 1.12, 0.14, st.beam, side, 0, -foot + 0.04, { r: 0.015 }); b.box(0.18, 0.05, 0.18, st.wood, side, 1.12, -foot + 0.04, { r: 0.015 }); b.sphere(0.075, st.wood, side, 1.23, -foot + 0.04, { seg: 10, rings: 7 });
  if (!under) { from([[foot + 0.32 / k, 0.006], [landing - 0.01, top - 0.35], [landing - 0.01, top - 0.32], [foot + 0.29 / k, 0.006]], HALF * 2 - 0.08, pale, x); return; }
  const c = st.paint, low = foot + 0.34 / k, line = (d: number) => (d - foot) * k - 0.42, face = side + 0.03;
  from([[low, 0.005], [landing - 0.03, 0.005], [landing - 0.03, top - 0.36]], 0.05, c, face); b.box(HALF * 2 - 0.06, top - 0.34, 0.05, c, x, 0.005, -landing + 0.035);
  const panel = (d0: number, d1: number, lo: number, hi: number) => { b.box(0.022, hi - lo, d1 - d0, shade(c, 0.1), face - 0.034, lo, -(d0 + d1) / 2); b.box(0.014, hi - lo - 0.12, d1 - d0 - 0.12, shade(c, -0.05), face - 0.049, lo + 0.06, -(d0 + d1) / 2); };
  for (let d = foot + 0.85; d < landing - 1.25; d += 0.62) { const h = line(d); if (h > 0.34) panel(d + 0.05, d + 0.56, 0.17, h); }
  // A little door where there is height to stand up behind it.
  const d1 = landing - 0.2, d0 = d1 - 0.86, h = Math.min(2.02, line(d0)); if (h > 1.2) { b.box(0.03, h + 0.09, 1.04, st.beam, face - 0.03, 0.01, -(d0 + d1) / 2); b.box(0.03, h, 0.86, st.wood, face - 0.05, 0.02, -(d0 + d1) / 2); for (const [lo, up] of [[0.12, h * 0.46], [h * 0.52, h - 0.1]]) b.box(0.014, up - lo, 0.62, shade(st.wood, 0.1), face - 0.07, lo, -(d0 + d1) / 2); b.sphere(0.035, BRASS, face - 0.1, 0.98, -d0 - 0.1, { seg: 8, rings: 6 }); }
  for (const s of [-1, 1]) { b.box(0.46, 1.24, 0.022, shade(c, 0.1), x + s * 0.27, 0.2, -landing - 0.0); b.box(0.46, 1.24, 0.022, shade(c, 0.1), x + s * 0.27, 1.62, -landing - 0.0); }
}
/** The rail round the opening the stairs come up through. `end` closes the side nearest the street too. */
function guard(b: Builder, f: Run, st: RoomStyle, end: boolean) {
  const at = f.x - HALF - 0.15, rail = (n: number, long: number, put: (t: number, w: number, y: number, h: number, thick: number, c: number, post?: boolean) => void) => {
    put(0.5, long, 0.05, 0.05, 0.06, st.beam); put(0.5, long, 0.9, 0.065, 0.095, st.wood); for (let i = 1; i < n; i++) put(i / n, 0.034, 0.1, 0.8, 0.034, st.beam, true);
  };
  const L = f.landing - f.foot; rail(Math.round(L / 0.17), L, (t, w, y, h, thick, c) => b.box(thick, h, w, c, at, y, -f.foot - L * t));
  if (end) rail(7, HALF * 2 + 0.2, (t, w, y, h, thick, c) => b.box(w, h, thick, c, f.x - HALF - 0.15 + (HALF * 2 + 0.2) * t, y, -f.foot + 0.05));
  for (const d of end ? [f.foot - 0.05, f.landing] : [f.foot + 0.05, f.landing]) { b.box(0.14, 1.06, 0.14, st.beam, at, 0, -d, { r: 0.015 }); b.box(0.18, 0.05, 0.18, st.wood, at, 1.06, -d, { r: 0.015 }); b.sphere(0.07, st.wood, at, 1.16, -d, { seg: 10, rings: 7 }); }
}

interface Placed { kind: SetKind; x: number; z: number }
/** Set furniture out in rows, with an aisle through the middle, a lane along the stairs and one across the front. */
function arrange(W: number, f: Run, kinds: SetKind[], most: number): { sets: Placed[]; aisle: number } {
  const x0 = W > 12 ? 1.5 : 0.45, x1 = f.x - HALF - 1.25, AISLE = 1.3, room = Math.max(2, x1 - x0 - AISLE);
  const n = Math.min(most, Math.max(1, Math.floor((room + 0.5) / 2.5))), left = Math.ceil(n / 2), pitch = room / n, d0 = 1.6, d1 = f.landing - 0.05;
  const rows = Math.min(3, Math.max(1, Math.floor((d1 - d0 + 0.45) / 2.15))), deep = (d1 - d0) / rows, sets: Placed[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) sets.push({ kind: kinds[(i + j * n + (n === kinds.length ? j : 0)) % kinds.length], x: x0 + pitch * (i + 0.5) + (i >= left ? AISLE : 0), z: -(d0 + deep * (j + 0.5)) });
  return { sets, aisle: x0 + pitch * left + AISLE / 2 };
}
const boxes = (sets: Placed[]) => sets.map(s => { const { hw, hd } = SETS[s.kind]; return { x0: s.x - hw, x1: s.x + hw, z0: s.z - hd, z1: s.z + hd }; });

/** The room upstairs, with the same walls, posts and lamps as the shop below. */
class Loft extends Room {
  protected override up = levels[1];
  constructor(def: BusinessDef, width: number, theme: ThemeDef, private readonly run: Run, private readonly sets: Placed[], private readonly aisle: number, private readonly count: number) {
    super({ ...def, stations: [], staff: [], departures: undefined, shell: { ...def.shell, w: width, expand: undefined, frontWindows: undefined, westWindows: undefined, westDoor: undefined, screen: undefined } } as BusinessDef, false, true, theme);
    this.solid = [...boxes(sets), { x0: run.x - 0.8, x1: this.W, z0: -run.landing, z1: -run.foot }];
  }
  protected override taken(): [number, number][] { return this.def.id === 'cinema' ? [[this.aisle - 2.1, this.aisle + 2.1]] : []; }
  protected override backing(sides: Side[]) {
    super.backing(sides);
    // Daylight in the windows, with curtains tied back on either side.
    const { b, st, W } = this, pane = (x: number, z: number, ry: number, h: { a: number; b: number; lo: number; hi: number }) => {
      const w = h.b - h.a, tall = h.hi - h.lo; b.push(x, h.lo, z, ry); b.box(w, tall, 0.02, 0xb9d6d6, 0, 0, -0.12); for (const s of [0]) b.box(0.05, tall, 0.04, st.wood, s, 0, -0.1); b.box(w, 0.05, 0.04, st.wood, 0, tall * 0.62, -0.099);
      for (const s of [-1, 1]) { b.box(0.2, tall * 0.62, 0.05, st.accent, s * (w / 2 - 0.07), tall * 0.4, 0.05, { r: 0.02 }); b.box(0.13, tall * 0.44, 0.045, st.accent, s * (w / 2 - 0.02), -0.04, 0.05, { r: 0.02 }); b.box(0.17, 0.05, 0.06, BRASS, s * (w / 2 - 0.04), tall * 0.38, 0.05); }
      b.box(w + 0.34, 0.035, 0.035, BRASS, 0, tall + 0.03, 0.07); b.pop();
    };
    for (const h of this.holes('west')) pane(0, (h.a + h.b) / 2, Math.PI / 2, h); for (const h of this.holes('east')) pane(W, (h.a + h.b) / 2, -Math.PI / 2, h);
    for (const h of this.front()) pane((h.a + h.b) / 2, -FACE, Math.PI, h);
  }
  private front() { const n = Math.max(2, Math.round(this.W / 3.2)); return Array.from({ length: n }, (_, i) => { const x = this.W * (i + 0.5) / n; return { a: x - 0.85, b: x + 0.85, lo: 1, hi: 2.8, kind: 'window' as const }; }); }
  raise(lamp: Lamp, theme: ThemeDef, items: UpperStyle['items']) {
    const { b, st, W, D, def, run } = this, group = new THREE.Group(), high = new THREE.Group(), seed = hash(def.id) + 7;
    high.position.y = levels[1]; group.add(high);
    this.posts(); this.backWall(); this.sideWalls(); this.furniture(); guard(b, run, st, this.count < 2);
    for (const s of this.sets) {
      b.push(s.x, 0, s.z); this.glow.push(s.x, 0, s.z); SETS[s.kind].draw({ b, glow: this.glow, st, r: this.r, items, meal: upperMeal(def.id) }); b.pop(); this.glow.pop();
      if (LIT.has(s.kind)) this.bulbs.halo(s.x, 1.05 + this.up, s.z, 0.4, 0xffd79a, 0.55);
    }
    board(b, LOFTS[def.id]?.name ?? 'UPSTAIRS', this.aisle, 3.02, -D + 0.02, st, Math.min(2.6, W * 0.25), 0.3);
    if (def.id === 'cinema') { this.film = new CinemaFilm(3.7); this.film.position.set(this.aisle, 1.95, -D + 0.13); this.film.scale.y = 0.95; high.add(this.film); b.box(3.96, 2.2, 0.08, IRON, this.aisle, 0.85, -D + 0.05); }
    const lampsOn = (side: 'west' | 'east') => this.betweens(side), flip = (h: { a: number; b: number; lo: number; hi: number }) => ({ a: W - h.b, b: W - h.a, lo: h.lo, hi: h.hi });
    const sides: Side[] = [
      { long: W, at: [0, -D], run: [1, 0], holes: [], lamps: this.stops.slice(1, -1), brick: Math.max(1, Math.round(W / 6)) },
      { long: D, at: [0, 0], run: [0, -1], holes: this.holes('west').map(h => ({ a: -h.b, b: -h.a, lo: h.lo, hi: h.hi })), lamps: lampsOn('west').map(z => -z), brick: 1 },
      { long: D, at: [W, -D], run: [0, 1], holes: this.holes('east').map(h => ({ a: h.a + D, b: h.b + D, lo: h.lo, hi: h.hi })), lamps: lampsOn('east').map(z => z + D), brick: 1 },
      { long: W, at: [W, -FACE], run: [-1, 0], holes: this.front().map(flip), lamps: [], brick: 1 },
    ];
    this.backing(sides); high.add(b.mesh());
    const wall = walls(sides, st, seed); wall.name = 'loft-walls'; high.add(wall, floor(W, D, st, seed, this.sets.map(s => ({ x: s.x, z: s.z + D })), [run.x - 0.72, run.x + 0.72, D - run.landing, D - run.foot], boxes(this.sets).map(s => ({ x0: s.x0 + 0.1, x1: s.x1 - 0.1, z0: s.z0 + D + 0.1, z1: s.z1 + D - 0.1 }))));
    if (!this.glow.empty) high.add(this.glow.mesh(MAT.glow, false));
    if (!this.bulbs.empty) group.add(this.bulbs.build(...lamp(def.lotX, 0)));
    return group;
  }
  film?: CinemaFilm;
}
const FACE = 0.45, LIT = new Set<SetKind>(['table', 'booth', 'sofa', 'works', 'desk', 'piano']);

/** A planted roof: timber deck, tables under parasols and strings of lamps between the posts. */
function roofTop(def: BusinessDef, W: number, D: number, st: RoomStyle, theme: ThemeDef, f: Run, sets: Placed[], upper: UpperStyle, r: Rand) {
  const b = new Builder(), glow = new Builder(), group = new THREE.Group(), deck: RoomStyle = { ...st, floor: { ...st.floor, kind: 'plank', a: 0xb58a5e, b: 0x9f754d } };
  guard(b, f, st, true);
  const p: Props = { b, glow, st, r, items: upper.items, meal: upperMeal(def.id) }, mid = sets.findIndex(s => s.kind === 'model');
  sets.forEach((s, i) => {
    b.push(s.x, 0, s.z); glow.push(s.x, 0, s.z);
    if (i === mid) roofCentre(b, glow, upper, theme); else SETS[s.kind].draw(p);
    if (s.kind === 'table') { const c = i % 2 ? st.accent : st.paint; b.cyl(0.03, 0.03, 2.35, st.wood, 0, 0.1, 0, { seg: 7 }); b.cone(1.25, 0.42, c, 0, 2.2, 0, { seg: 8 }); b.cone(0.62, 0.21, 0xf1e5cd, 0, 2.415, 0, { seg: 8 }); b.sphere(0.05, BRASS, 0, 2.66, 0, { seg: 7, rings: 5 }); }
    b.pop(); glow.pop();
  });
  // Planters along the back and the near side wall.
  const bed = (x: number, z: number, ry: number) => { b.push(x, 0, z, ry); SETS.plants.draw(p); b.pop(); };
  for (let i = 0, n = Math.max(1, Math.floor((W - 1) / 3.4)); i < n; i++) { const x = 0.4 + (W - 0.8) * (i + 0.5) / n; if (x + SETS.plants.hw < f.x - 1.9) bed(x, -D + 0.42, 0); }
  // Lamps on strings.
  const posts: [number, number][] = []; for (const z of [-0.25, -D * 0.5, -D + 0.05]) for (const x of [0.05, W - 0.05]) { posts.push([x, z]); b.box(0.09, 2.7, 0.09, st.beam, x, 0, z); b.sphere(0.07, st.wood, x, 2.74, z, { seg: 7, rings: 5 }); }
  for (let i = 0; i < posts.length; i += 2) { const [a, z] = posts[i], n = Math.round(W / 0.55); let px = a, py = 2.6; for (let j = 1; j <= n; j++) { const t = j / n, x = a + (W - 0.1) * t, y = 2.6 - Math.sin(t * Math.PI) * 0.45; b.box(Math.hypot(x - px, y - py) + 0.01, 0.014, 0.014, IRON, (x + px) / 2, (y + py) / 2, z, { rz: Math.atan2(y - py, x - px) }); if (j < n) glow.sphere(0.045, j % 3 ? 0xffd68c : st.shade, x, y - 0.05, z, { seg: 7, rings: 5 }); px = x; py = y; } }
  group.add(b.mesh(), glow.mesh(MAT.glow, false), floor(W, D, deck, hash(def.id) + 3, sets.map(s => ({ x: s.x, z: s.z + D })), [f.x - 0.72, f.x + 0.72, D - f.landing, D - f.foot]));
  return group;
}
const ROOF: SetKind[][] = [['table', 'plants', 'sofa', 'model', 'table', 'sofa'], ['sofa', 'model', 'table', 'plants', 'table', 'booth'], ['plants', 'table', 'model', 'sofa', 'booth', 'table']];

export class Storeys implements Building {
  readonly group = new THREE.Group(); readonly shell = new THREE.Object3D(); readonly balcony = new THREE.Group(); readonly roof = new THREE.Group();
  readonly flights: THREE.Object3D[] = []; readonly tables: number[] = [];
  cutUntil = 0; deckCutUntil = 0;
  readonly front = 0; readonly dir = -1; readonly side = 1; readonly scale = 1;
  readonly foot: number; readonly landing: number; readonly approach: number; readonly center: number; readonly footprint: AABB;
  readonly upper: UpperStyle; readonly layout: Site['obstacles']; readonly style: number; readonly width: number;
  readonly guests: { x: number; depth: number; rot: number; seat?: number }[] = [];
  /** Places to sit, by storey, that nobody is in. */
  readonly seats: Seat[][] = [[], [], []];
  /** What stands in the way on each storey. */
  readonly blocks: AABB[][] = [[], [], []];
  film?: CinemaFilm;
  private readonly run: Run; private readonly sets: { sets: Placed[]; aisle: number }; private readonly above: { sets: Placed[]; aisle: number }; private readonly def: BusinessDef;

  constructor(readonly site: Site, readonly count: number, private readonly lamp: Lamp) {
    const def = this.def = site.def, X = def.lotX, W = this.width = site.width, D = site.depth, run = this.run = flight(D, W), st = decorated(def, site.theme);
    this.style = site.save.style; this.layout = site.obstacles; this.upper = upperStyle(def.id);
    this.foot = run.foot; this.landing = run.landing; this.approach = run.foot - 0.62;
    this.footprint = { x0: X + run.x - 0.72, x1: X + W, z0: -run.landing, z1: -run.foot };
    this.sets = arrange(W, run, LOFTS[def.id]?.sets ?? ['table'], 6); this.above = arrange(W, run, ROOF[hash(def.id) % 3], 5);
    this.center = X + this.sets.aisle;
    site.stairRoute(this.footprint);
    const b = new Builder(); stairs(b, run, st, true); this.flights.push(b.mesh());
    if (count > 1) { const c = new Builder(); c.push(0, levels[1], 0); stairs(c, run, st, false); c.pop(); this.flights.push(c.mesh()); }
    for (const f of this.flights) f.position.x = X;
    this.group.add(...this.flights, this.balcony, this.roof); this.balcony.position.x = this.roof.position.x = X; this.roof.position.y = levels[2] + 0.015; this.roof.visible = false;
    const out: AABB[] = [{ x0: -1, x1: 0, z0: -D - 1, z1: 1 }, { x0: W, x1: W + 1, z0: -D - 1, z1: 1 }, { x0: -1, x1: W + 1, z0: -FACE, z1: 1 }, { x0: -1, x1: W + 1, z0: -D - 1, z1: -D }, { x0: run.x - HALF - 0.2, x1: W, z0: -run.landing, z1: -run.foot }];
    const shift = (o: AABB) => ({ x0: o.x0 + X, x1: o.x1 + X, z0: o.z0, z1: o.z1 });
    this.blocks[1] = [...out, ...boxes(this.sets.sets)].map(shift); this.blocks[2] = [...out, { x0: 0, x1: run.x - 1.9, z0: -D, z1: -D + 0.88 }, ...boxes(this.above.sets)].map(shift);
    [this.sets, this.above].forEach((a, i) => { let n = 0; for (const s of a.sets) if (!(i && s.kind === 'model')) for (const q of SETS[s.kind].seats) {
      const seat = { ...q, x: X + s.x + q.x, z: s.z + q.z, out: [X + s.x + q.out[0], s.z + q.out[1]] as [number, number] };
      if (!i && n++ % 4 === 1 && this.guests.length < 6) this.guests.push({ x: seat.x, depth: -seat.z, rot: seat.rot, seat: q.high }); else this.seats[i + 1].push(seat);
    } });
  }
  /** The lamps upstairs, measured from its own floor. */
  look?: { lamps: { x: number; y: number; z: number; k: number }[]; wall: number; floor: number };
  private furnished = false;
  /** Fit out the rooms, once somebody is close enough to go up. True the first time. */
  fill() {
    if (this.furnished) return false; this.furnished = true;
    const { def, width: W, site, run } = this, theme = site.theme, st = decorated(def, theme), loft = new Loft(def, W, theme, run, this.sets.sets, this.sets.aisle, this.count);
    this.balcony.add(loft.raise(this.lamp, theme, this.upper.items)); this.film = loft.film; this.look = { lamps: loft.shining.map(l => ({ ...l, y: l.y - levels[1] })), wall: st.plaster, floor: st.floor.a };
    for (const o of loft.obstacles) this.blocks[1].push({ x0: o.x0 + def.lotX, x1: o.x1 + def.lotX, z0: o.z0, z1: o.z1 });
    if (this.count > 1) this.roof.add(roofTop(def, W, site.depth, st, theme, run, this.above.sets, this.upper, loft.r));
    return true;
  }
  x(_: number) { return this.def.lotX + this.run.x; }
  depth(z: number) { return -z; }
  light() { /* The lamps here follow the shared night lighting. */ }
  dispose() { this.site.stairRoute(); }
}

/** Before there are stairs, the corner they will climb through is a quiet place with a few pieces of furniture. */
export function nook(def: BusinessDef, W: number, D: number, theme: ThemeDef) {
  const b = new Builder(), f = flight(D, W), st = decorated(def, theme), r: Rand = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(hash(def.id) + 11), kinds: Piece[] = ['dresser', 'armchair', 'plant', 'bench', 'cabinet', 'plant', 'crate'];
  b.push(W, 0, 0, -Math.PI / 2); let at = -f.landing;
  for (let i = hash(def.id) % 2 ? 0 : 3, n = 0; n < 7; i++, n++) { const k = kinds[i % 7], w = REACH[k][0] * 2; if (at + w > -f.foot) continue; b.push(at + w / 2, 0, 0); piece(b, k, st, r); b.pop(); at += w + 0.12; }
  b.pop(); const m = b.mesh(); m.name = 'corner'; return m;
}
