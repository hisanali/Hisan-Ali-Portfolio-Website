// The floors above the shops: stairs, a room suited to each business, and a garden on the roof.
// They are the same rooms as on the original street. Each shop's are run in the shop's own frame,
// so stairs, rails and seats line up whichever way the building faces.

import * as THREE from 'three';
import type { Game } from '../core/game';
import type { CharacterRenderer } from '../gfx/characters';
import type { Input } from '../core/input';
import type { Stage } from '../gfx/stage';
import type { SaveData } from '../core/state';
import type { Player } from '../world/actors';
import { resolveCircle } from '../world/nav';
import { ShopFloors } from '../world/shop-floors';
import { foot, levels, type ShopBuilding } from '../world/shop-building';
import type { Site } from '../world/site';
import type { Well } from './carcass';
import type { Lot } from './lots';
import { solid, type Solid } from './solids';

/** Room left round a flight of stairs. */
const GAP = 0.72;
export interface Company { stage: Stage; input: Input; player: Player; save: SaveData }

export class Upstairs extends ShopFloors {
  protected override doorways = false;
  readonly group: THREE.Group;
  private built?: ShopBuilding;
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
  /** Keep pace with the shop's upgrades and show what can be seen. Rebuilds the house round new stairs. */
  tend(dt: number, time: number) {
    this.look();
    this.update(time, dt, time);
    const b: ShopBuilding | undefined = [...this.buildings.values()][0];
    if (b !== this.built) { this.built = b; this.lot.build(this.shop, undefined, b && this.wells(b)); if (b) this.lot.cutaway?.dress(b.balcony); }
    if (!b) return;
    // The valley's own building stands round these rooms.
    b.shell.visible = false;
    // The room above rises with the cut, and goes down with it.
    b.balcony.visible = this.storey > 0 || (this.busy && !!this.lot.cutaway?.shows(levels[1] - 0.2));
    if (b.flights[1]) b.flights[1].visible = this.busy && (this.shown > 0 || this.flight === 1);
    this.lot.onRoof(this.storey > 1);
  }
  private wells(b: ShopBuilding): Well[] {
    const X = this.lot.def.lotX;
    return Array.from({ length: b.count }, (_, i) => ({ x0: b.x(i) - X - GAP * b.scale, x1: b.x(i) - X + GAP * b.scale, z0: -b.landing, z1: -foot }));
  }
  draw(chars: CharacterRenderer) {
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
