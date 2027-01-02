import * as THREE from 'three';
import { Flights, type CarryStack, type ItemPool } from '../gfx/items';
import type { ItemKind } from '../config/types';
import type { Player } from './actors';
import type { AABB } from './nav';
import type { Ctx } from './site';

export interface PlacementDef {
  /** The point of the shop's own frame that is pinned, and where it stands in the world. */
  ax: number; az: number; ox: number; oz: number;
  /** How far the shop is turned (radians about y). */
  turn: number;
  /** Height of the shop floor, and of the ground anywhere else. Left out on the flat original street. */
  floor?: number;
  ground?: (x: number, z: number) => number;
  /** The part of the shop's own frame that is all at floor height. */
  level?: AABB;
}

/**
 * Where a business stands.
 *
 * A shop runs in its own frame, laid out like one on the near side of Maple Street: door at z 0,
 * rooms at negative z, the pavement in front. Everything it hands to the world (what is drawn,
 * where the player is, what blocks their way) is turned and moved by its placement, so the same
 * business can stand across the road or on any lot, facing any way.
 */
export class Placement {
  readonly c: number;
  readonly s: number;
  readonly turn: number;
  readonly floor: number;
  private readonly d: PlacementDef;
  private actors = new WeakMap<object, Player>();
  private reals = new WeakMap<object, Player>();
  private stacks = new WeakMap<object, CarryStack>();

  constructor(d: PlacementDef) {
    this.d = d;
    this.turn = d.turn;
    this.floor = d.floor ?? 0;
    // Quarter turns stay exact, so walls that line up go on lining up.
    const exact = (v: number) => Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v;
    this.c = exact(Math.cos(d.turn));
    this.s = exact(Math.sin(d.turn));
  }

  /** Across the road: turned half a circle about the middle of its lot, front wall at `front`. */
  static opposite(x0: number, span: number, front: number) {
    return new Placement({ ax: x0, az: 0, ox: x0 + span, oz: front, turn: Math.PI });
  }

  /** The shop's frame to the world. */
  out<T extends { x: number; z: number }>(p: T): T {
    const { ax, az, ox, oz } = this.d, x = p.x - ax, z = p.z - az;
    p.x = ox + x * this.c + z * this.s;
    p.z = oz - x * this.s + z * this.c;
    return p;
  }
  /** The world to the shop's frame. */
  in<T extends { x: number; z: number }>(p: T): T {
    const { ax, az, ox, oz } = this.d, x = p.x - ox, z = p.z - oz;
    p.x = ax + x * this.c - z * this.s;
    p.z = az + x * this.s + z * this.c;
    return p;
  }
  toWorld(p: { x: number; z: number }): { x: number; z: number } { return this.out({ x: p.x, z: p.z }); }
  toLocal(p: { x: number; z: number }): { x: number; z: number } { return this.in({ x: p.x, z: p.z }); }

  /** The upright box that holds a turned one. Exact for quarter turns. */
  boxOut(b: AABB): AABB { return this.box(b, p => this.out(p)); }
  boxIn(b: AABB): AABB { return this.box(b, p => this.in(p)); }
  private box(b: AABB, turn: (p: { x: number; z: number }) => { x: number; z: number }): AABB {
    const p = turn({ x: b.x0, z: b.z0 }), q = turn({ x: b.x1, z: b.z1 });
    const o = { ...b, x0: Math.min(p.x, q.x), x1: Math.max(p.x, q.x), z0: Math.min(p.z, q.z), z1: Math.max(p.z, q.z) };
    if (this.c && this.s) for (const k of [turn({ x: b.x0, z: b.z1 }), turn({ x: b.x1, z: b.z0 })]) {
      o.x0 = Math.min(o.x0, k.x); o.x1 = Math.max(o.x1, k.x); o.z0 = Math.min(o.z0, k.z); o.z1 = Math.max(o.z1, k.z);
    }
    return o;
  }

  /** Height of the ground under a point, given in both frames. */
  private lift(lx: number, lz: number, x: number, z: number): number {
    const { level, ground } = this.d;
    if (!ground || (level && lx >= level.x0 && lx <= level.x1 && lz >= level.z0 && lz <= level.z1)) return this.floor;
    return ground(x, z);
  }
  /** A point with its height: up from the shop floor inside, from the pavement or road outside. */
  private up<T extends { x: number; y: number; z: number }>(p: T): T {
    const lx = p.x, lz = p.z;
    this.out(p);
    p.y += this.lift(lx, lz, p.x, p.z);
    return p;
  }
  private down<T extends { x: number; y: number; z: number }>(p: T): T {
    const x = p.x, z = p.z;
    this.in(p);
    p.y -= this.lift(p.x, p.z, x, z);
    return p;
  }

  /** An empty object whose children are placed in the shop's own frame. */
  frame(): THREE.Group {
    const g = new THREE.Group(), o = this.toWorld({ x: 0, z: 0 });
    g.position.set(o.x, this.floor, o.z);
    g.rotation.y = this.turn;
    return g;
  }

  /** The player (or a friend) as the shop sees them. Reads and writes go through the placement. */
  actor(p: Player): Player {
    let a = this.actors.get(p);
    if (a) return a;
    const m = this;
    const v = new THREE.Vector3();
    const q = { x: 0, z: 0 };
    const here = (t: Player) => { q.x = t.x; q.z = t.z; return m.in(q); };
    a = new Proxy(p, {
      get(t, k) {
        if (k === 'x') return here(t).x;
        if (k === 'z') return here(t).z;
        if (k === 'y') { const { x, z } = here(t); return t.y - m.lift(x, z, t.x, t.z); }
        if (k === 'rot') return t.rot - m.turn;
        if (k === 'stack') return m.stack(t.stack);
        if (k === 'give') return (product: string, kind: ItemKind, from: THREE.Vector3) => t.give(product, kind, m.up(v.copy(from)));
        if (k === 'stackBase') return (out: THREE.Vector3) => m.down(t.stackBase(out));
        if (k === 'stackTop') return (out: THREE.Vector3) => m.down(t.stackTop(out));
        if (k === 'reachToward') return (x: number, z: number, delay?: number) => { const w = m.toWorld({ x, z }); t.reachToward(w.x, w.z, delay); };
        const val = Reflect.get(t, k, t);
        return typeof val === 'function' ? val.bind(t) : val;
      },
      set(t, k, val) {
        if (k === 'x' || k === 'z') { const l = here(t); l[k] = val; m.out(l); t.x = l.x; t.z = l.z; }
        else if (k === 'y') { const { x, z } = here(t); t.y = val + m.lift(x, z, t.x, t.z); }
        else if (k === 'rot') t.rot = val + m.turn;
        else Reflect.set(t, k, val, t);
        return true;
      },
    });
    this.actors.set(p, a);
    this.reals.set(a, p);
    return a;
  }

  /** The player behind a view handed out by `actor`. */
  real(p: Player): Player { return this.reals.get(p) ?? p; }

  private stack(s: CarryStack): CarryStack {
    let w = this.stacks.get(s);
    if (w) return w;
    const m = this;
    const v = new THREE.Vector3();
    w = new Proxy(s, {
      get(t, k) {
        if (k === 'push') return (product: string, kind: ItemKind, x: number, y: number, z: number) => { m.up(v.set(x, y, z)); t.push(product, kind, v.x, v.y, v.z); };
        if (k === 'remove') return (product: string, out: THREE.Vector3) => { const r = t.remove(product, out); if (r) m.down(out); return r; };
        if (k === 'top') return (x: number, y: number, z: number, out: THREE.Vector3) => { m.up(v.set(x, y, z)); return m.down(t.top(v.x, v.y, v.z, out)); };
        if (k === 'animatePass') return (origin: THREE.Vector3) => t.animatePass(m.up(v.copy(origin)));
        const val = Reflect.get(t, k, t);
        return typeof val === 'function' ? val.bind(t) : val;
      },
    });
    this.stacks.set(s, w);
    return w;
  }

  /**
   * The context a placed shop works in: the world's own, with everything that takes a position
   * moved. Its items fly on a flight list of their own, which `tick` moves along.
   */
  wrap(ctx: Ctx): { ctx: Ctx; tick: (dt: number) => void } {
    const m = this, turn = this.turn;
    const p = new THREE.Vector3();
    const pool = Object.create(ctx.items) as ItemPool;
    pool.set = (kind, slot, x, y, z, ry = 0, s = 1, tilt = 0) => { m.up(p.set(x, y, z)); ctx.items.set(kind, slot, p.x, p.y, p.z, ry + turn, s, tilt); };
    pool.fromWorld = (out) => m.down(out);
    const flights = new Flights(pool);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    flights.onHandover = (kind, from, hand, to) => ctx.flights.onHandover?.(kind, m.up(a.copy(from)), m.up(b.copy(hand)), m.up(c.copy(to)));
    const particles = Object.create(ctx.particles) as Ctx['particles'];
    particles.burst = (x, y, z, colors, n, speed, size) => { m.up(p.set(x, y, z)); ctx.particles.burst(p.x, p.y, p.z, colors, n, speed, size); };
    particles.puff = (x, y, z, color) => { m.up(p.set(x, y, z)); ctx.particles.puff(p.x, p.y, p.z, color); };
    particles.spawn = (x, y, z, vx, vy, vz, life, size, color, gravity) => {
      m.up(p.set(x, y, z));
      ctx.particles.spawn(p.x, p.y, p.z, vx * m.c + vz * m.s, vy, vz * m.c - vx * m.s, life, size, color, gravity);
    };
    const floats = Object.create(ctx.floats) as Ctx['floats'];
    floats.show = (x, y, z, text, cls) => { m.up(p.set(x, y, z)); ctx.floats.show(p.x, p.y, p.z, text, cls); };
    const chars = Object.create(ctx.chars) as Ctx['chars'];
    chars.draw = (x, y, z, ry, look, pose, right, left) => {
      m.up(p.set(x, y, z)); right?.copy(p); left?.copy(p); ctx.chars.draw(p.x, p.y, p.z, ry + turn, look, pose, right, left);
      if (right) m.down(right); if (left) m.down(left);
    };
    const bubbles = Object.create(ctx.bubbles) as Ctx['bubbles'];
    bubbles.draw = (x, y, z, kind, count, vip, scale) => { m.up(p.set(x, y, z)); ctx.bubbles.draw(p.x, p.y, p.z, kind, count, vip, scale); };
    const out = Object.create(ctx) as Ctx;
    out.trafficEntry = (x, side) => {
      if (m.s) return x;
      const worldX = m.toWorld({ x, z: 0 }).x, entry = ctx.trafficEntry(worldX, side * m.c);
      return entry === worldX ? x : m.toLocal({ x: entry, z: 0 }).x;
    };
    out.vehicleBlocked = (mesh, x, z, rot, spawning) => { const w = m.toWorld({ x, z }); return ctx.vehicleBlocked(mesh, w.x, w.z, rot + turn, spawning); };
    Object.defineProperties(out, {
      items: { value: pool },
      flights: { value: flights },
      particles: { value: particles },
      floats: { value: floats },
      chars: { value: chars },
      bubbles: { value: bubbles },
      player: { get: () => m.actor(ctx.player) },
      friends: { get: () => { const f = ctx.friends; return f && (() => f().map((q) => m.actor(q))); } },
      streetObstacles: { get: () => ctx.streetObstacles.map((o) => m.boxIn(o)) },
      onCashPickup: { get: () => { const f = ctx.onCashPickup; return f && ((q: Player, site: string, station: string, amount: number, remaining: number) => f(m.real(q), site, station, amount, remaining)); } },
      addCash: { value: (amount: number, x: number, z: number, quiet?: boolean) => { const w = m.toWorld({ x, z }); ctx.addCash(amount, w.x, w.z, quiet); } },
    });
    return { ctx: out, tick: (dt) => flights.update(dt) };
  }
}
