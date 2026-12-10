import * as THREE from 'three';
import { Flights, type CarryStack, type ItemPool } from '../gfx/items';
import type { ItemKind } from '../config/types';
import type { Player } from './actors';
import type { AABB } from './nav';
import type { Ctx } from './site';

/**
 * A business on the far side of the road is the same business turned half a circle.
 *
 * It runs in its own frame, laid out exactly like a shop on the near side: door at z 0, rooms
 * at negative z, the pavement in front. Everything it hands to the world (what is drawn, where
 * the player is, what blocks their way) goes through this point reflection, which is its own
 * inverse, so the same call takes a point either way between the shop's frame and the street's.
 */
export class Mirror {
  /** Twice the centre the shop turns about. */
  readonly sx: number;
  readonly sz: number;
  private actors = new WeakMap<object, Player>();
  private reals = new WeakMap<object, Player>();
  private stacks = new WeakMap<object, CarryStack>();

  constructor(x0: number, span: number, front: number) {
    this.sx = 2 * x0 + span;
    this.sz = front;
  }

  x(x: number) { return this.sx - x; }
  z(z: number) { return this.sz - z; }
  /** Turns a facing (radians about y) between the frames. */
  rot(r: number) { return r + Math.PI; }
  v<T extends { x: number; z: number }>(p: T): T { p.x = this.sx - p.x; p.z = this.sz - p.z; return p; }
  pt(p: { x: number; z: number }): { x: number; z: number } { return { x: this.sx - p.x, z: this.sz - p.z }; }
  box(b: AABB): AABB { return { x0: this.sx - b.x1, x1: this.sx - b.x0, z0: this.sz - b.z1, z1: this.sz - b.z0 }; }

  /** The player (or a friend) as the shop sees them. Reads and writes go through the turn. */
  actor(p: Player): Player {
    let a = this.actors.get(p);
    if (a) return a;
    const m = this;
    const v = new THREE.Vector3();
    a = new Proxy(p, {
      get(t, k) {
        if (k === 'x') return m.sx - t.x;
        if (k === 'z') return m.sz - t.z;
        if (k === 'rot') return t.rot + Math.PI;
        if (k === 'stack') return m.stack(t.stack);
        if (k === 'give') return (product: string, kind: ItemKind, from: THREE.Vector3) => t.give(product, kind, m.v(v.copy(from)));
        if (k === 'stackBase') return (out: THREE.Vector3) => m.v(t.stackBase(out));
        if (k === 'stackTop') return (out: THREE.Vector3) => m.v(t.stackTop(out));
        if (k === 'reachToward') return (x: number, z: number, delay?: number) => t.reachToward(m.sx - x, m.sz - z, delay);
        const val = Reflect.get(t, k, t);
        return typeof val === 'function' ? val.bind(t) : val;
      },
      set(t, k, val) {
        if (k === 'x') t.x = m.sx - val;
        else if (k === 'z') t.z = m.sz - val;
        else if (k === 'rot') t.rot = val - Math.PI;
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
        if (k === 'push') return (product: string, kind: ItemKind, x: number, y: number, z: number) => t.push(product, kind, m.sx - x, y, m.sz - z);
        if (k === 'remove') return (product: string, out: THREE.Vector3) => { const r = t.remove(product, out); if (r) m.v(out); return r; };
        if (k === 'top') return (x: number, y: number, z: number, out: THREE.Vector3) => m.v(t.top(m.sx - x, y, m.sz - z, out));
        if (k === 'animatePass') return (origin: THREE.Vector3) => t.animatePass(m.v(v.copy(origin)));
        const val = Reflect.get(t, k, t);
        return typeof val === 'function' ? val.bind(t) : val;
      },
    });
    this.stacks.set(s, w);
    return w;
  }

  /**
   * The context a far-side shop works in: the street's own, with everything that takes a
   * position turned. Its items fly on a flight list of their own, which `tick` moves along.
   */
  wrap(ctx: Ctx): { ctx: Ctx; tick: (dt: number) => void } {
    const m = this;
    const pool = Object.create(ctx.items) as ItemPool;
    pool.set = (kind, slot, x, y, z, ry = 0, s = 1, tilt = 0) => ctx.items.set(kind, slot, m.sx - x, y, m.sz - z, ry + Math.PI, s, tilt);
    pool.fromWorld = (out) => m.v(out);
    const flights = new Flights(pool);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    flights.onHandover = (kind, from, hand, to) => ctx.flights.onHandover?.(kind, m.v(a.copy(from)), m.v(b.copy(hand)), m.v(c.copy(to)));
    const particles = Object.create(ctx.particles) as Ctx['particles'];
    particles.burst = (x, y, z, colors, n, speed, size) => ctx.particles.burst(m.sx - x, y, m.sz - z, colors, n, speed, size);
    particles.puff = (x, y, z, color) => ctx.particles.puff(m.sx - x, y, m.sz - z, color);
    particles.spawn = (x, y, z, vx, vy, vz, life, size, color, gravity) => ctx.particles.spawn(m.sx - x, y, m.sz - z, -vx, vy, -vz, life, size, color, gravity);
    const floats = Object.create(ctx.floats) as Ctx['floats'];
    floats.show = (x, y, z, text, cls) => ctx.floats.show(m.sx - x, y, m.sz - z, text, cls);
    const chars = Object.create(ctx.chars) as Ctx['chars'];
    chars.draw = (x, y, z, ry, look, pose) => ctx.chars.draw(m.sx - x, y, m.sz - z, ry + Math.PI, look, pose);
    const bubbles = Object.create(ctx.bubbles) as Ctx['bubbles'];
    bubbles.draw = (x, y, z, kind, count, vip, scale) => ctx.bubbles.draw(m.sx - x, y, m.sz - z, kind, count, vip, scale);
    const out = Object.create(ctx) as Ctx;
    out.trafficEntry = (x,side) => {
      const worldX = m.x(x), entry = ctx.trafficEntry(worldX,-side);
      return entry === worldX ? x : m.x(entry);
    };
    Object.defineProperties(out, {
      items: { value: pool },
      flights: { value: flights },
      particles: { value: particles },
      floats: { value: floats },
      chars: { value: chars },
      bubbles: { value: bubbles },
      player: { get: () => m.actor(ctx.player) },
      friends: { get: () => { const f = ctx.friends; return f && (() => f().map((p) => m.actor(p))); } },
      streetObstacles: { get: () => ctx.streetObstacles.map((o) => m.box(o)) },
      onCashPickup: { get: () => { const f = ctx.onCashPickup; return f && ((p: Player, site: string, station: string, amount: number, remaining: number) => f(m.real(p), site, station, amount, remaining)); } },
      addCash: { value: (amount: number, x: number, z: number, quiet?: boolean) => ctx.addCash(amount, m.sx - x, m.sz - z, quiet) },
    });
    return { ctx: out, tick: (dt) => flights.update(dt) };
  }
}
