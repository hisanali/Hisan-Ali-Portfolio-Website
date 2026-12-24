// Where each business stands in the valley, and the ground it stands on. A lot is written down as
// a place along a road; its exact position, facing and floor height all come from that road, so it
// follows if the street is ever moved.

import type * as THREE from 'three';
import { BUSINESSES } from '../config/businesses';
import { HOME } from '../config/home';
import type { BusinessDef } from '../config/types';
import type { AABB } from '../world/nav';
import { Placement } from '../world/placement';
import { disposeObject } from '../gfx/builder';
import { HOME_PLOT, LOTS, PLAZAS, type LotPlan } from './plan';
import type { Edge, Network } from './network';
import type { Shell } from '../world/shell';
import type { Site } from '../world/site';
import type { Access } from './access';
import { CEILING, type Well } from './carcass';
import { Cutaway } from './cutaway';
import { buildExterior } from './exteriors';
import { solid, type Solid } from './solids';

/** How vehicles use a lot: not at all, along a loading yard in front, or round the building. */
export type LotKind = 'walk' | 'yard' | 'drive';
const COLUMN = 0.5;
/** How far the land mesh is kept beneath a shop's floor. */
const SUNK = 0.14;
/** Over how many metres the paving comes down to meet the pavement, where there is room. */
const RAMP = 1.5;

export function lotKind(def: BusinessDef): LotKind {
  let kind: LotKind = 'walk';
  for (const s of def.stations) if (s.type === 'service') {
    if (s.kind === 'drive' || s.kind === 'bay') return 'drive';
    if (s.kind === 'delivery') kind = 'yard';
  }
  return kind;
}

/** What a business takes up in its own frame, measured from the front left corner of the shop. */
export function footprint(def: BusinessDef): AABB & { setback: number } {
  const { w, d, expand, forecourt } = def.shell, span = w + (expand?.w ?? 0), kind = lotKind(def);
  if (kind === 'drive') return { x0: -(forecourt ?? 5.8) - 0.6, x1: span + 5.6, z0: -d - 5.6, z1: 0, setback: 0.35 };
  if (kind === 'yard') return { x0: -9.5, x1: span + 2.5, z0: -d - 1, z1: 0, setback: 6.3 };
  return { x0: -0.9, x1: span + 0.9, z0: -d - 1, z1: 0, setback: 0.35 };
}

/** What stands on a plot, in its own frame: its front runs along z 0 from `a` to `b`, `depth` metres deep. */
export interface PlotShape { a: number; b: number; depth: number; kind: LotKind; rect: AABB; setback: number }

/** A levelled piece of ground beside a road or on a square. */
export abstract class Plot {
  readonly kind: LotKind; readonly a: number; readonly b: number; readonly depth: number;
  /** The road it fronts, and which way the nearest lane runs along that road's own direction. Not set on a square. */
  readonly edge?: Edge; readonly dir: 1 | -1 = 1;
  readonly place: Placement;
  readonly floor: number;
  /** The whole lot in the shop's own frame. The front edge follows the pavement instead. */
  readonly rect: AABB;
  readonly setback: number;
  /** Middle of the lot and the radius that holds all of it. */
  readonly x: number; readonly z: number; readonly r: number;
  /** Where the pavement begins and how high it is there, for each half metre along the front. */
  private front: Float32Array; private rim: Float32Array;

  constructor(readonly id: string, readonly plan: LotPlan, shape: PlotShape, net: Network, level: (x: number, z: number) => number, ground: (x: number, z: number) => number) {
    const X = shape.a, span = shape.b - shape.a;
    this.a = shape.a; this.b = shape.b; this.depth = shape.depth; this.kind = shape.kind;
    this.setback = plan.setback ?? shape.setback; this.rect = shape.rect;
    let turn: number, start: { x: number; z: number };
    if (plan.square !== undefined) {
      turn = plan.face;
      start = { x: plan.x - Math.cos(turn) * span / 2, z: plan.z + Math.sin(turn) * span / 2 };
    } else {
      // The front lies along the chord of the pavement's back edge across the shop's width.
      const e = this.edge = net.edge(plan.road), dir = this.dir = -plan.side as 1 | -1, edge = plan.side > 0 ? e.right : -e.left;
      const p = net.frame(e, plan.at - dir * span / 2, edge), q = net.frame(e, plan.at + dir * span / 2, edge);
      turn = Math.atan2(p.z - q.z, q.x - p.x); start = p;
    }
    const rough = new Placement({ ax: X, az: 0, ox: start.x, oz: start.z, turn });
    const n = Math.ceil((this.rect.x1 - this.rect.x0) / COLUMN) + 1;
    this.front = new Float32Array(n); this.rim = new Float32Array(n);
    const onSquare = plan.square !== undefined, square = PLAZAS.find(p => p.key === plan.square);
    const reach = (x: number) => {
      const on = (z: number) => { const w = rough.toWorld({ x, z }), h = net.query(w.x, w.z); return h && h.d <= 0 && !h.edge?.foot ? h : undefined; };
      let lo = -4, hi = lo;
      while (hi < 9 && !on(hi)) { lo = hi; hi += 0.4; }
      for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; if (on(m)) hi = m; else lo = m; }
      return { z: hi, y: on(hi)?.y ?? NaN };
    };
    let near = Infinity, floor = -Infinity, last = NaN;
    for (let i = 0; i < n; i++) {
      const x = this.rect.x0 + i * COLUMN, a = onSquare ? { z: 0, y: square!.y ?? level(square!.cx, square!.cz) } : reach(x);
      this.front[i] = a.z; this.rim[i] = last = Number.isNaN(a.y) ? last : a.y;
      if (x > X - 0.6 && x < X + span + 0.6) { near = Math.min(near, a.z); floor = Math.max(floor, last); }
    }
    for (let i = n - 1; i >= 0; i--) if (Number.isNaN(this.rim[i])) this.rim[i] = this.rim[i + 1];
    const back = near - this.setback, o = rough.toWorld({ x: X, z: back });
    for (let i = 0; i < n; i++) this.front[i] = Math.min(this.front[i] - back, this.setback + 3.5);
    this.floor = floor + 0.02;
    this.place = new Placement({ ax: X, az: 0, ox: o.x, oz: o.z, turn, floor: this.floor, ground, level: { ...this.rect, z1: this.setback > RAMP ? this.setback - RAMP : 0.02 } });
    const c = this.place.toWorld({ x: (this.rect.x0 + this.rect.x1) / 2, z: (this.rect.z0 + this.setback) / 2 });
    this.x = c.x; this.z = c.z;
    this.r = Math.hypot(this.rect.x1 - this.rect.x0, this.setback + 1 - this.rect.z0) / 2 + 1;
  }

  /** Where the pavement begins in front of this spot, and its height there. */
  edgeAt(x: number) {
    const f = Math.min(this.front.length - 1.001, Math.max(0, (x - this.rect.x0) / COLUMN)), i = Math.floor(f), u = f - i;
    return { z: this.front[i] + (this.front[i + 1] - this.front[i]) * u, y: this.rim[i] + (this.rim[i + 1] - this.rim[i]) * u };
  }
  /** Height of the lot's own paving at a point of the shop's frame. */
  surface(x: number, z: number) {
    const e = this.edgeAt(x), t = Math.min(1, Math.max(0, (e.z - z) / Math.min(RAMP, Math.max(0.2, e.z - 0.02))));
    return e.y + (this.floor - e.y) * t * t * (3 - 2 * t);
  }
  /** Signed distance to the lot in the world: negative on it. */
  distance(x: number, z: number) {
    if (Math.hypot(x - this.x, z - this.z) > this.r + 12) return 99;
    const p = this.place.toLocal({ x, z }), r = this.rect, front = this.edgeAt(p.x).z + 0.3;
    const dx = Math.max(r.x0 - p.x, p.x - r.x1), dz = Math.max(r.z0 - p.z, p.z - front);
    return dx > 0 && dz > 0 ? Math.hypot(dx, dz) : Math.max(dx, dz);
  }
  /** Parts of the pavement that must stay open: where vehicles cross it, and the way to the door. Spans of x. */
  abstract openings(): [number, number][];
  /** The plot and its openings as blocks to build round. */
  claims(): Solid[] {
    const block = (x0: number, x1: number, z0: number, z1: number) => { const c = this.place.toWorld({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }); return solid(c.x, c.z, (x1 - x0) / 2, (z1 - z0) / 2, this.place.turn); };
    return [block(this.rect.x0, this.rect.x1, this.rect.z0, this.setback), ...(this.edge ? this.openings().map(([a, b]) => block(a, b, 0, this.setback + 3.6)) : [])];
  }
  height(x: number, z: number) {
    if (this.distance(x, z) > 0) return undefined;
    const p = this.place.toLocal({ x, z });
    return this.surface(p.x, p.z);
  }
}

/** Where a business stands. */
export class Lot extends Plot {
  /** How customers get here. Set once the city has traffic. */
  access?: Access;
  /** Opens the building up for whoever is inside. */
  cutaway?: Cutaway;
  dress(shell: Shell, site: Site) {
    const X = this.def.lotX, bounds = { x0: X, x1: X + shell.width, z0: -site.depth, z1: 0 };
    if (this.cutaway) this.cutaway.resize(bounds); else this.cutaway = new Cutaway(this.place, bounds, CEILING);
    this.cutaway.dress(shell.group);
    this.build(site, shell.width);
  }
  /** Put up the building round the rooms, with floors left open where the stairs come through. */
  build(site: Site, wide = site.width, wells?: Well[]) {
    if (this.outside) { this.outside.removeFromParent(); disposeObject(this.outside); }
    const made = buildExterior(this.def, wide, site.depth, site.owned ? Math.min(2, site.upgradeLevel('upperFloors')) : 0, site.owned, wells);
    if (!made) return;
    this.outside = this.place.frame(); this.blinds = made.far; this.inside = site.group; this.plants = made.group.getObjectByName('roof-garden');
    for (const g of [made.group, made.far]) { g.position.x = this.def.lotX; this.outside.add(g); }
    this.cutaway!.dress(this.outside);
    site.group.parent!.add(this.outside);
    this.settle(this.far);
  }
  /** Clear the roof's own planters away while someone is up there. */
  onRoof(there: boolean) { if (this.plants) this.plants.visible = !there; }
  private plants?: THREE.Object3D;
  private outside?: THREE.Group; private blinds?: THREE.Group; private inside?: THREE.Group;
  private far = false;
  /** From further down the street the rooms are not drawn. Blinds and lamplight fill the windows instead. */
  settle(far: boolean) {
    this.far = far;
    if (this.blinds) this.blinds.visible = far;
    if (this.inside) this.inside.visible = !far || !this.blinds;
  }

  constructor(readonly def: BusinessDef, plan: LotPlan, net: Network, level: (x: number, z: number) => number, ground: (x: number, z: number) => number) {
    const foot = footprint(def), X = def.lotX, b = X + def.shell.w + (def.shell.expand?.w ?? 0);
    super(def.id, plan, { a: X, b, depth: def.shell.d, kind: lotKind(def), rect: { x0: X + foot.x0, x1: X + foot.x1, z0: foot.z0, z1: 0 }, setback: foot.setback }, net, level, ground);
  }
  /** Parts of the pavement that must stay open: where vehicles cross it, and the way to the door. Spans of x. */
  openings(): [number, number][] {
    const X = this.a, end = this.b, { door } = this.def.shell, out: [number, number][] = [[X + door[0] - 0.8, X + door[1] + 0.8]];
    if (this.kind === 'yard') return [[this.rect.x0, this.rect.x1]];
    if (this.kind === 'drive') out.push([this.rect.x0 - 1, X - 0.4], [end + 0.6, this.rect.x1 + 1]);
    return out;
  }
}

/** The player's own plot, with its gate and driveway onto the street. */
export class HomePlot extends Plot {
  constructor(plan: LotPlan, net: Network, level: (x: number, z: number) => number, ground: (x: number, z: number) => number) {
    super('home', plan, { a: HOME.x0, b: HOME.x1, depth: -HOME.z0, kind: 'walk', rect: { x0: HOME.x0 - 0.35, x1: HOME.x1 + 0.35, z0: HOME.z0 - 0.45, z1: 0 }, setback: 0.35 }, net, level, ground);
  }
  /** What has been laid on the ground so far: the path, the drive, floors and decking, with their heights. */
  tops: { x0: number; x1: number; z0: number; z1: number; y: number }[] = [];
  override height(x: number, z: number) {
    const y = super.height(x, z);
    if (y === undefined) return y;
    const p = this.place.toLocal({ x, z }), on = this.tops.find(o => p.x > o.x0 && p.x < o.x1 && p.z > o.z0 && p.z < o.z1);
    return on ? this.floor + on.y : y;
  }
  openings(): [number, number][] { return [[HOME.gate[0] - 0.6, HOME.gate[1] + 0.6], [HOME.driveway.x0 - 0.8, HOME.driveway.x1 + 0.8]]; }
  /** On the drive, in the garage, or crossing the pavement to them: where a car may go off the road. */
  drives(x: number, z: number) {
    const p = this.place.toLocal({ x, z }), d = HOME.driveway, g = HOME.garage;
    if (p.x > d.x0 && p.x < d.x1 && p.z > d.back && p.z < 6) return true;
    return p.x > g.x0 && p.x < g.x1 && p.z > g.z0 && p.z < d.back + 0.1;
  }
}

/** Every lot in the city. */
export class Lots {
  readonly all: Lot[];
  readonly home: HomePlot;
  /** All levelled ground: the shops' and the player's. */
  readonly plots: Plot[];
  private byId = new Map<string, Lot>();
  constructor(net: Network, level: (x: number, z: number) => number, ground: (x: number, z: number) => number, plans: LotPlan[] = LOTS) {
    this.all = plans.map(p => new Lot(BUSINESSES.find(b => b.id === p.id)!, p, net, level, ground));
    for (const l of this.all) this.byId.set(l.id, l);
    this.home = new HomePlot(HOME_PLOT, net, level, ground);
    this.plots = [...this.all, this.home];
  }
  get(id: string) { return this.byId.get(id); }
  distance(x: number, z: number) { let d = 99; for (const l of this.plots) d = Math.min(d, l.distance(x, z)); return d; }
  height(x: number, z: number) {
    for (const l of this.plots) { if (Math.abs(x - l.x) > l.r || Math.abs(z - l.z) > l.r) continue; const y = l.height(x, z); if (y !== undefined) return y; }
    return undefined;
  }
  /** Height the land is levelled to here, if it is under a lot or within `by` metres of one. */
  bed(x: number, z: number, by: number) {
    for (const l of this.plots) if (l.distance(x, z) < by) return l.floor - SUNK;
    return undefined;
  }
}
