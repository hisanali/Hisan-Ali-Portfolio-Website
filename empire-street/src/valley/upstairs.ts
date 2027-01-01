// The floors above the shops: stairs, a room suited to each business, and a garden on the roof.
// The going up and down is the same as on the original street. It is run in the shop's own frame,
// so stairs, rails and seats line up whichever way the building faces.

import * as THREE from 'three';
import { crafted } from '../gfx/builder';
import type { Game } from '../core/game';
import type { CharacterRenderer } from '../gfx/characters';
import type { Input } from '../core/input';
import type { Stage } from '../gfx/stage';
import type { SaveData } from '../core/state';
import type { Player } from '../world/actors';
import { resolveCircle } from '../world/nav';
import { ShopFloors } from '../world/shop-floors';
import { levels, type Building } from '../world/shop-building';
import type { Site } from '../world/site';
import type { Well } from './carcass';
import type { Flight } from './lens';
import type { Lot } from './lots';
import { solid, type Solid } from './solids';
import { Storeys } from './storeys';
import type { Seat } from './rooms/sets';

/** Room left round a flight of stairs. */
const GAP = 0.72;
export interface Company { stage: Stage; input: Input; player: Player; save: SaveData }

export class Upstairs extends ShopFloors {
  protected override doorways = false;
  readonly group: THREE.Group;
  private built?: Storeys;
  private readonly here: { yaw: number; eye: THREE.Vector3 };

  constructor(private readonly shop: Site, private readonly lot: Lot, private readonly company: Company) {
    const { place } = lot, group = place.frame(), here = { yaw: 0, eye: new THREE.Vector3() }, X = lot.def.lotX, [a, b] = lot.def.shell.door;
    // The business as it would be on a street running straight past its door.
    const site = new Proxy(shop, {
      get(t, k) {
        if (k === 'south') return false;
        if (k === 'toWorld') return (p: { x: number; z: number }) => ({ x: p.x, z: p.z });
        if (k === 'worldObstacles') return t.obstacles;
        if (k === 'stairRoute') return (box?: Parameters<Site['stairRoute']>[0]) => t.stairRoute(box, true);
        if (k === 'doorFront') return () => ({ x: X + (a + b) / 2, z: 1.7, rot: Math.PI });
        if (k === 'findPath') return (...p: [number, number, number, number]) => t.nav.findPath(...p);
        if (k === 'group') return NO_SIGN;
        const v = Reflect.get(t, k, t);
        return typeof v === 'function' ? v.bind(t) : v;
      },
    });
    const { player, stage, input } = company, seen = place.actor(player);
    const actor = new Proxy(seen, {
      get(t, k) {
        // Steps are taken in the world, where the input points, then kept off the furniture here.
        if (k === 'move') return (dt: number, how: Input, level: number, walls: Parameters<Player['move']>[3]) => {
          player.move(dt, how, level, [], stage.yaw);
          const q = { x: seen.x, z: seen.z };
          resolveCircle(q, 0.38, walls); seen.x = q.x; seen.z = q.z;
        };
        return Reflect.get(t, k, t);
      },
      set(t, k, v) {
        if (k === 'shopExit' && v) { const p = place.toWorld(v); v = { ...v, x: p.x, z: p.z, y: lot.floor, rot: v.rot + place.turn }; }
        return Reflect.set(t, k, v, t);
      },
    });
    const view = { scene: group, camera: { position: here.eye }, get yaw() { return here.yaw; }, get night() { return stage.night; }, behind: true };
    super({ player: actor, sites: [site], stage: view, input, get save() { return company.save; } } as unknown as Game);
    this.group = group; this.here = here;
    stage.scene.add(group);
  }

  private look() {
    const { stage } = this.company, e = this.lot.place.toLocal(stage.camera.position);
    this.here.yaw = stage.yaw - this.lot.place.turn;
    this.here.eye.set(e.x, stage.camera.position.y - this.lot.floor, e.z);
  }
  /** Is the player on the stairs or above? */
  get busy() { return !!this.site; }
  /** The storey that is opened up: 0 the shop, 1 the room above, 2 the roof. */
  get storey() { return this.site ? this.shown : 0; }
  step(dt: number) { this.look(); return this.move(dt, this.here.yaw); }
  protected override raise(site: Site, count: number): Building {
    const { place } = this.lot;
    return crafted('room', () => new Storeys(site, count, (x, z) => { const p = place.toWorld({ x, z }); return [p.x, p.z, place.turn]; }));
  }
  /** The lamps of the room above. */
  get glow() { return this.tower?.look; }
  private get tower() { return [...this.buildings.values()][0] as Storeys | undefined; }
  /** Open up a storey: 0 the shop, 1 the room above, 2 the roof. */
  protected override showRoom(_: Site, level: number) {
    this.shown = level; const b = this.tower!;
    this.fill(b); this.walls = b.blocks[level]; b.roof.visible = level > 1;
    const { lotX } = this.lot.def; this.rear = level ? [{ x0: lotX, x1: lotX + b.width, z0: -b.site.depth - 0.12, z1: -b.site.depth + 0.12 }] : [];
  }
  private fill(b: Storeys) { if (crafted('room', () => b.fill())) this.lot.cutaway?.dress(b.balcony); }
  /** Keep pace with the shop's upgrades and show what can be seen. Rebuilds the house round new stairs. */
  tend(dt: number, time: number) {
    this.look();
    this.update(time, dt, time);
    const b = this.tower, p = this.company.player;
    if (b !== this.built) { this.built = b; this.lot.build(this.shop, undefined, b && this.wells(b)); }
    if (!b) return;
    if (this.busy || Math.hypot(p.x - this.lot.x, p.z - this.lot.z) < this.lot.r) this.fill(b);
    // The room above rises with the cut, and goes down with it.
    b.balcony.visible = this.storey > 0 || ((this.busy || !!this.lot.cutaway?.occupied) && !!this.lot.cutaway?.shows(levels[1] - 0.2));
    if (b.flights[1]) b.flights[1].visible = this.busy && (this.shown > 0 || this.flight === 1);
    b.roof.visible = this.storey > 1;
    if (this.storey === 1) b.film?.update(time % 48, 0, true);
    this.lot.onRoof(this.storey > 1);
  }
  private seat?: Seat;
  private freeSeat() {
    const b = this.tower, { player: p } = this.company;
    if (!this.site || !b || this.flight >= 0) return;
    const q = this.lot.place.toLocal(p); let best = 1.3, found: Seat | undefined;
    for (const s of b.seats[this.level]) {
      // From beside it, or from where one stands up again: a sofa has its table in front.
      const d = Math.min(Math.hypot(s.x - q.x, s.z - q.z), Math.hypot(s.out[0] - q.x, s.out[1] - q.z) + 0.7); if (d >= best) continue;
      const w = this.lot.place.toWorld(s); if (this.game.room?.friends.some(f => f.sitting && Math.hypot(f.x - w.x, f.z - w.z) < 0.35)) continue;
      best = d; found = s;
    }
    return found;
  }
  override diningSeat() { const s = this.freeSeat(); return s && { x: s.x, z: s.z, rot: s.rot, sitting: true, seatHigh: s.high, vx: 0, vz: 0, stride: 0 }; }
  /** How high the seat at a point upstairs is, for a friend sitting there. */
  seatAt(x: number, z: number) {
    for (const s of this.tower?.seats.flat() ?? []) { const w = this.lot.place.toWorld(s); if (Math.hypot(w.x - x, w.z - z) < 0.35) return s.high; }
    return undefined;
  }
  override dine() {
    const p = this.game.player;
    if (p.sitting) { p.sitting = false; p.seatHigh = undefined; if (this.seat) { [p.x, p.z] = this.seat.out; this.seat = undefined; } else p.z -= Math.cos(p.rot) * 0.8; return; }
    this.seat = this.freeSeat(); const s = this.diningSeat(); if (s) Object.assign(p, s);
  }
  /** The flights, for a camera that keeps clear of them. */
  stairs(n: number): Flight[] {
    const b = this.built; if (!b) return [];
    return Array.from({ length: n }, (_, i) => ({ along: 'z' as const, box: { x0: b.x(i) - 0.66 * b.scale, x1: b.x(i) + 0.66 * b.scale, z0: -b.landing, z1: -b.foot }, foot: -b.foot, landing: -b.landing, storey: i, solid: !i }));
  }
  private wells(b: Storeys): Well[] {
    const X = this.lot.def.lotX;
    return Array.from({ length: b.count }, (_, i) => ({ x0: b.x(i) - X - GAP * b.scale, x1: b.x(i) - X + GAP * b.scale, z0: -b.landing, z1: -b.foot }));
  }
  draw(chars: CharacterRenderer) {
    // Seen from overhead the house is cut open above the player's own floor, tables and all: nobody stays sitting up there in the open air.
    if (!this.storey && !this.lot.cutaway?.shows(levels[1] + 1.2)) return;
    const { place, floor } = this.lot;
    const placed = Object.create(chars) as CharacterRenderer;
    placed.draw = (x, y, z, ry, look, pose) => { const p = place.toWorld({ x, z }); chars.draw(p.x, floor + y, p.z, ry + place.turn, look, pose); };
    this.drawVisitors(placed);
  }
  /** The stairs as something to walk round on the ground floor. */
  solids(out: Solid[]) {
    if (this.busy) return;
    for (const o of this.groundBlocks) {
      const c = this.lot.place.toWorld({ x: (o.x0 + o.x1) / 2, z: (o.z0 + o.z1) / 2 });
      out.push(solid(c.x, c.z, (o.x1 - o.x0) / 2, (o.z1 - o.z0) / 2, this.lot.place.turn));
    }
  }
  dispose() {
    for (const b of this.buildings.values()) b.dispose();
    this.group.removeFromParent();
    this.group.traverse(o => (o as THREE.Mesh).geometry?.dispose());
    if (this.built) this.lot.build(this.shop);
  }
}
/** The street's name boards are not used on this building, so there are none to find. */
const NO_SIGN = { getObjectByName: () => undefined };
