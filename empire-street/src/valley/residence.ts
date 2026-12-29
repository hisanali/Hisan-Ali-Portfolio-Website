// The player's own home, on its plot across the road from Central Park: a gabled lodge with the same
// pieces and prices as the house on the original street. It runs in the plot's own frame, and opens up
// for a camera that can look from any side.

import * as THREE from 'three';
import { shopGlass } from './carcass';
import { HOME, type HomePiece } from '../config/home';
import { BATH_WALL, BED, BED_WALL, GALLERY, GARDEN_DOOR, HEARTH, LODGE, SPINE, TABLE, TERRACE, lodgeBeds, lodgeDinner, lodgePad, lodgeReach, lodgeSeat, lodgeSofa, lodgeToilet } from '../config/home-city';
import { collections, installed } from '../config/interiors';
import { closestSpot, HOUSE_SEATS, type RestSpot } from '../config/rest';
import type { AudioSystem } from '../core/audio';
import type { Input } from '../core/input';
import type { SaveData } from '../core/state';
import { Builder, crafted } from '../gfx/builder';
import { CinemaFilm } from '../gfx/cinema-film';
import type { Particles } from '../gfx/fx';
import { DoubleBedQuilt } from '../gfx/home-rest';
import type { Flights, ItemPool } from '../gfx/items';
import { balconySlider, frontDoor } from '../gfx/home-design';
import { NightBuilder } from '../gfx/night';
import type { Stage } from '../gfx/stage';
import type { Player } from '../world/actors';
import { Home } from '../world/home';
import { resolveCircle } from '../world/nav';
import type { Ctx } from '../world/site';
import { SwimArea } from '../world/swimming';
import { Cutaway } from './cutaway';
import type { Hollow } from './lens';
import type { HomePlot } from './lots';
import { House } from './rooms/house';
import { backGarden, balcony, chimney, gable, garageGable, gardenLeaf, GROUND, Parts, porch, posts, roof, T, terrace, UPPER, wall, type Wall } from './rooms/lodge';
import { overlap, solid, type Solid } from './solids';

/** Metres from the plot at which the house comes to life, and past which it isn't drawn. */
const NEAR = 40, FAR = 340;

export interface Household {
  stage: Stage; input: Input; player: Player; save: SaveData;
  items: ItemPool; flights: Flights; particles: Particles; audio: AudioSystem;
  toast(text: string, kind?: string): void;
  built(piece: HomePiece): void;
  /** The cars that may stand on the drive. */
  cars(): Solid[];
  /** Friends playing in the same city. */
  friends?(): Player[];
}
/** Seats are kept in world terms while someone uses them; the house knows them by name. */
const housemate = (seen: Player) => new Proxy(seen, {
  get(t, k) { return k === 'restSpot' ? t.restSpot && lodgeSeat(t.restSpot.id) : Reflect.get(t, k, t); },
  set(t, k, v) { return Reflect.set(t, k, v, t); },
});

export class Residence extends Home {
  readonly group: THREE.Group;
  private readonly me: Player;
  private readonly tick: (dt: number) => void;
  private readonly cutaway: Cutaway;
  private readonly pool = new SwimArea(LODGE.water);
  private readonly door: Solid;
  /** Its walls have been put up again since the cutaway last saw them. */
  private stale = true;
  private laid = -1;
  private blocks: Solid[] = [];

  constructor(private readonly folks: Household, readonly plot: HomePlot) {
    const { place } = plot, group = place.frame(), seen = place.actor(folks.player);
    const me = housemate(seen), known = new WeakMap<Player, Player>();
    const guest = (f: Player) => { let g = known.get(f); if (!g) known.set(f, g = housemate(place.actor(f))); return g; };
    const g = LODGE.garage, mid = place.toWorld({ x: (g.x0 + g.x1) / 2, z: g.z1 }), door = solid(mid.x, mid.z, 2, 0.5, place.turn);
    const world = place.wrap({ ...folks, floats: {}, chars: {}, bubbles: {} } as unknown as Ctx);
    super({
      stage: { scene: group } as unknown as Stage, get save() { return folks.save; }, player: me,
      dip: plot.dip, flights: world.ctx.flights, particles: world.ctx.particles, audio: folks.audio, toast: folks.toast,
      garageDoorOccupied: () => folks.cars().some(c => overlap(c, door, 0.1)), onBuilt: folks.built,
      friends: () => (folks.friends?.() ?? []).filter(f => !f.aboard && !f.carSeat).map(guest),
    });
    this.group = group; this.me = me; this.tick = world.tick; this.door = door;
    this.cutaway = new Cutaway(place, { x0: LODGE.hx0, x1: LODGE.hx1, z0: LODGE.hz0, z1: LODGE.hz1 }, LODGE.storey - 0.25, LODGE.storey);
    folks.stage.scene.add(group);
    this.lay();
  }

  protected override get peeks() { return !this.folks?.stage.chase; }
  /** The house and the garage, for a lens that keeps to the rooms. */
  get hollows(): Hollow[] {
    const { place, floor } = this.plot, H = LODGE, out: Hollow[] = [], g = H.garage, up = this.has('upper'), front = { along: 'x' as const, face: H.hz1, back: H.hz1 - T, a: H.door - 0.62, b: H.door + 0.62 };
    if (this.has('ground')) out.push({
      place, floor, hull: { x0: H.hx0, x1: H.hx1, z0: H.hz0, z1: H.hz1 }, room: { x0: H.hx0 + T, x1: H.hx1 - T, z0: H.hz0 + T, z1: H.hz1 - T },
      doors: [{ ...front, top: 2.33 }, { along: 'x', face: H.hz0, back: H.hz0 + T, a: GARDEN_DOOR.a, b: GARDEN_DOOR.b, top: GARDEN_DOOR.high }, ...(this.has('balcony') ? [{ ...front, top: 2.24, storey: 1 }] : [])],
      storeys: up ? [[0, H.storey - 0.22], [H.storey, H.storey + H.upperWall]] : [[0, H.storey - 0.1]],
      stairs: up ? [{ along: 'z', box: H.stairs, foot: H.stairs.z1, landing: H.stairs.z0, storey: 0, solid: true }] : [],
      inner: [up ? [{ x0: H.stairs.x0, x1: H.stairs.x1, z0: H.stairs.z0 - 1.57, z1: H.stairs.z0 }] : [], [
        ...(up ? [{ x0: SPINE - 0.07, x1: SPINE + 0.07, z0: H.hz0, z1: BED_WALL.z }] : []),
        ...(this.has('bedroom') || this.has('bathroom') ? [{ x0: SPINE, x1: BED_WALL.a, z0: BED_WALL.z - 0.07, z1: BED_WALL.z + 0.07 }, { x0: BED_WALL.b, x1: H.hx1, z0: BED_WALL.z - 0.07, z1: BED_WALL.z + 0.07 }] : []),
        ...(this.has('bathroom') ? [{ x0: BATH_WALL.x - 0.07, x1: BATH_WALL.x + 0.07, z0: BED_WALL.z, z1: BATH_WALL.a }, { x0: BATH_WALL.x - 0.07, x1: BATH_WALL.x + 0.07, z0: BATH_WALL.b, z1: H.hz1 }] : []),
      ]],
    });
    if (this.has('garage')) out.push({
      place, floor, hull: { x0: g.x0, x1: g.x1, z0: g.z0, z1: g.z1 }, room: { x0: g.x0 + 0.2, x1: g.x1 - 0.2, z0: g.z0 + 0.2, z1: g.z1 - 0.2 },
      doors: [{ along: 'x', face: g.z1, back: g.z1 - 0.2, a: H.driveway.x0, b: H.driveway.x1, top: 2.3 }], storeys: [[0, g.h]],
    });
    return out;
  }
  protected override rebuild() {
    this.leaf = this.gable = this.ridgeWall = undefined;
    crafted('room', () => { super.rebuild(); if (this.has('garage')) { this.gable = garageGable(); this.groups.always.add(this.gable); } });
    this.stale = true;
  }
  /** The valley sets people on the ground itself. */
  protected override ontoGround() { /* the terrain knows how high it is */ }
  /** Walls stay up here. The ones in the way are cut down as the camera moves round. */
  protected override updateView() {
    const inside = this.inside(), up = this.me.y > LODGE.storey * 0.6, view = !inside ? 'out' : up ? 'up' : 'down';
    this.view = view;
    // The cut sweeps down over the roof and the rooms above; they are left out once it has passed them.
    const g = this.groups, out = view === 'out', cut = this.cutaway;
    g.groundCut.visible = true;
    g.groundStub.visible = g.upperStub.visible = false;
    g.upper.visible = g.upperCut.visible = view !== 'down' || !cut || cut.shows(LODGE.storey - 0.27);
    g.roof.visible = out || !cut || cut.shows(LODGE.storey + LODGE.upperWall);
    g.flatRoof.visible = out || !cut || cut.shows(LODGE.storey - 0.27);
  }

  // ---- rooms -------------------------------------------------------------------------------------
  // The house is first built while the parent sets itself up, so the rooms are made on first use.
  private interior?: House;
  /** Its lamps, storey by storey. */
  look(up: 0 | 1) { return { lamps: this.rooms.shining[up], wall: 0xe6d6ba, floor: 0x8a6242 }; }
  private get rooms() { return this.interior ??= new House(id => this.has(id)); }
  protected override finish(floor: 0 | 1, lamp: NightBuilder) { this.groups[floor ? 'upper' : 'always'].add(this.rooms.finish(floor, lamp)); }
  protected override get H() { return LODGE; }
  protected override get dinner() { return lodgeDinner; }
  protected override get beds() { return lodgeBeds; }
  protected override padAt(piece: HomePiece) { return lodgePad(piece); }

  /** The ground floor: four walls and their openings, both doors, the terrace, and what has been fitted inside. */
  protected override buildGroundFloor() {
    const H = LODGE, b = new Builder(), lamp = new NightBuilder(), g = this.groups, up = this.has('upper'), cx = (H.hx0 + H.hx1) / 2, cz = (H.hz0 + H.hz1) / 2;
    b.box(H.hx1 - H.hx0 + 0.16, 0.12, H.hz1 - H.hz0 + 0.16, 0x8d8273, cx, -0.1, cz); b.box(H.hx1 - H.hx0 - 2 * T, 0.05, H.hz1 - H.hz0 - 2 * T, 0x8a6242, cx, 0, cz);
    (['back', 'west', 'east', 'front'] as Wall[]).forEach((k, i) => this.side(k, 0, H.storey, i, k === 'back' ? g.always : g.groundCut));
    this.entry = frontDoor(); this.leaf = gardenLeaf(); g.groundCut.add(this.entry); g.always.add(this.leaf); porch(b, lamp, !this.has('balcony'));
    const { a, b: c } = GARDEN_DOOR, out = 0.62;
    this.ground.push(
      { x0: H.hx0, x1: a, z0: H.hz0, z1: H.hz0 + T }, { x0: c, x1: H.hx1, z0: H.hz0, z1: H.hz0 + T }, { x0: H.hx0, x1: H.door - out, z0: H.hz1 - T, z1: H.hz1 }, { x0: H.door + out, x1: H.hx1, z0: H.hz1 - T, z1: H.hz1 },
      { x0: H.hx0, x1: H.hx0 + T, z0: H.hz0, z1: H.hz1 }, { x0: H.hx1 - T, x1: H.hx1, z0: H.hz0, z1: H.hz1 }, { x0: SPINE - 0.2, x1: SPINE + 0.2, z0: GALLERY - 0.2, z1: GALLERY + 0.2 }, ...terrace(b, lamp));
    if (this.has('balcony')) this.ground.push(...posts());
    if (!up) this.cap(g.flatRoof, H.storey);
    this.staircase = null;
    if (this.has('stairs')) { const steps = new Builder(); this.buildStairs(steps); this.staircase = this.add(g.always, steps); if (this.staircase) this.staircase.receiveShadow = true; }
    if (this.has('living')) this.buildLiving(b, lamp);
    if (this.has('kitchen')) this.buildKitchen(b, lamp);
    if (this.has('dining')) this.buildDining(b, lamp);
    this.finish(0, lamp); this.add(g.always, b)!.receiveShadow = true; g.always.add(lamp.build());
  }
  /** One outside wall of a storey. */
  protected override get pane() { return shopGlass; }
  private side(k: Wall, y: number, h: number, seed: number, group: THREE.Group) { const p = new Parts(); wall(p, k, y, h, (y ? UPPER : GROUND)[k], y > 0, seed + 3); this.add(group, p.solid); this.addWindows(group, p); }
  /** Roof, gables and chimney over the walls. */
  private cap(group: THREE.Group, eaves: number) { const p = new Parts(); roof(p.solid, eaves); gable(p, 'front', eaves, 8); gable(p, 'back', eaves, 9); chimney(p.solid, eaves); this.add(group, p.solid); this.addWindows(group, p); }

  /** The gallery and the rooms under the roof. The great room behind the gallery stays open. */
  protected override buildUpperFloor() {
    const H = LODGE, y = H.storey, s = H.stairs, b = new Builder(), screen = new Builder(), lamp = new NightBuilder(), g = this.groups;
    const slab = (x0: number, x1: number, z0: number, z1: number) => b.box(x1 - x0, 0.21, z1 - z0, 0xe6d8bd, (x0 + x1) / 2, y - 0.22, (z0 + z1) / 2);
    const x0 = H.hx0 + 0.02, x1 = H.hx1 - 0.02, z1 = H.hz1 - 0.02; slab(s.x1, x1, GALLERY, z1); slab(x0, s.x1, GALLERY, s.z0); slab(x0, s.x1, s.z1, z1); slab(SPINE, x1, H.hz0 + 0.02, GALLERY);
    (['back', 'west', 'east', 'front'] as Wall[]).forEach((k, i) => this.side(k, y, H.upperWall, i + 4, k === 'back' ? g.upper : g.upperCut));
    this.slider = balconySlider(); this.slider.position.y += y - HOME.storey; g.upperCut.add(this.slider);
    const open = this.has('balcony'), out = 0.62;
    if (!open) { b.box(1.5, 0.06, 0.06, 0x3a3531, H.door, y + 0.95, H.hz1 + 0.14); b.box(1.5, 0.05, 0.05, 0x3a3531, H.door, y + 0.08, H.hz1 + 0.14); for (let i = 0; i < 11; i++) b.box(0.022, 0.88, 0.022, 0x3a3531, H.door - 0.72 + i * 0.144, y + 0.1, H.hz1 + 0.14); for (const e of [-1, 1]) b.box(0.05, 0.05, 0.14, 0x3a3531, H.door + e * 0.73, y + 0.95, H.hz1 + 0.07); }
    this.upper.push(
      { x0: H.hx0 - 1, x1: H.hx1 + 1, z0: H.hz0 - 1, z1: H.hz0 + T }, { x0: H.hx0 - 1, x1: H.hx0 + T, z0: H.hz0, z1: H.hz1 + 1 }, { x0: H.hx1 - T, x1: H.hx1 + 1, z0: H.hz0, z1: H.hz1 + 1 },
      { x0: H.hx0, x1: SPINE + 0.09, z0: H.hz0, z1: GALLERY + 0.1 }, { x0: s.x1, x1: s.x1 + 0.12, z0: s.z0 - 0.08, z1: s.z1 + 0.12 }, { x0: H.hx0, x1: s.x1 + 0.12, z0: s.z1, z1: s.z1 + 0.12 });
    if (open) this.upper.push({ x0: H.hx0, x1: H.door - out, z0: H.hz1 - T, z1: H.hz1 }, { x0: H.door + out, x1: H.hx1, z0: H.hz1 - T, z1: H.hz1 }); else this.upper.push({ x0: H.hx0, x1: H.hx1, z0: H.hz1 - T, z1: H.hz1 + 3 });
    this.rooms.gallery(b, screen); this.ridgeWall = this.add(g.upper, screen);
    if (this.has('bedroom')) this.buildBedroom(b, lamp);
    if (this.has('bathroom')) this.buildBathroom(b, lamp);
    if (this.has('study')) this.buildStudy(b, lamp);
    this.finish(1, lamp); if (open) this.upper.push(...balcony(b, lamp));
    this.add(g.upper, b)!.receiveShadow = true; g.upper.add(lamp.build()); this.cap(g.roof, y + H.upperWall);
  }
  protected override buildGarden() { super.buildGarden(); const b = new Builder(), lamp = new NightBuilder(); this.ground.push(...backGarden(b, lamp, this.has('ground'))); this.add(this.groups.always, b)!.receiveShadow = true; this.groups.always.add(lamp.build()); }
  protected override serve() {
    for (const seat of lodgeDinner) {
      const z = TABLE.z + Math.sign(seat.z - TABLE.z) * 0.255, meal = new Builder(); meal.sphere(0.114, 0xffd78d, seat.x - 0.056, 0.838, z, { sy: 0.62, seg: 9 });
      for (let i = -1; i <= 1; i++) meal.sphere(0.056, i ? 0x86af51 : 0xc94f31, seat.x + 0.086, 0.864, z + i * 0.085, { seg: 7 });
      const dish = this.add(this.groups.always, meal, false)!; dish.visible = false; this.meals.push(dish);
    }
  }

  // ---- doors and stairs --------------------------------------------------------------------------
  private leaf?: THREE.Mesh;
  private gable?: THREE.Mesh;
  private ridgeWall?: THREE.Mesh | null;
  protected override updateDoors(dt: number) {
    super.updateDoors(dt);
    if (this.garage && this.gable) this.gable.visible = !this.garage.revealed;
    if (!this.leaf) return;
    const { a, b } = GARDEN_DOOR, mid = (a + b) / 2, near = (p: Player) => Math.abs(p.y) < 1.1 && Math.abs(p.x - mid) < 1.7 && Math.abs(p.z - LODGE.hz0) < 2.1;
    this.leaf.position.x = THREE.MathUtils.lerp(this.leaf.position.x, near(this.ctx.player) || this.ctx.friends?.().some(near) ? mid - (b - a) + 0.06 : mid, 1 - Math.exp(-11 * dt));
  }
  /** The stairs climb away from the street. */
  protected override climb() {
    const p = this.ctx.player, s = LODGE.stairs, on = p.z > s.z0 && p.z < s.z1 && p.x >= s.x0 && p.x <= s.x1;
    if (this.level === 'ground') { if (on && this.has('upper')) this.level = 'stairs'; }
    else if (this.level === 'upper') { if (on) this.level = 'stairs'; }
    else if (p.z > s.z1 + 0.02) this.level = 'ground';
    else if (p.z < s.z0 - 0.02) this.level = 'upper';
    if (this.level === 'stairs') p.y = LODGE.storey * Math.max(0, Math.min(1, (s.z1 - p.z) / (s.z1 - s.z0))); else if (this.level === 'upper') p.y = LODGE.storey; else this.ontoGround();
  }
  override restPosition() { return { x: -26.1, z: -5.25 }; }
  protected override buildStairs(b: Builder) {
    const s = LODGE.stairs, open = this.has('upper'), end = s.z0 - 1.57; this.rooms.stairs(b, open);
    if (open) this.ground.push({ x0: s.x1, x1: s.x1 + 0.16, z0: end, z1: s.z1 - 0.35 }, { x0: s.x0, x1: s.x1 + 0.16, z0: end, z1: s.z0 }); else this.ground.push({ x0: s.x0, x1: s.x1 + 0.16, z0: end, z1: s.z1 + 0.35 });
    this.stairs.push({ x0: s.x0 - 0.4, x1: s.x0, z0: s.z0 - 1.4, z1: s.z1 + 2 }, { x0: s.x1, x1: s.x1 + 0.3, z0: s.z0 - 0.1, z1: s.z1 + 0.1 });
  }
  protected override buildLiving(b: Builder, lamp: NightBuilder) {
    this.ground.push(...this.rooms.living(b, lamp, installed(this.ctx.save, 'living')));
    const tv = this.tv = new CinemaFilm(2.12); tv.name = 'Living room TV'; tv.scale.y = 1.13 / 2.1; tv.position.set(LODGE.hx0 + T + 0.54, 2.15, HEARTH); tv.rotation.y = Math.PI / 2; tv.visible = false; this.groups.always.add(tv);
  }
  protected override buildKitchen(b: Builder, lamp: NightBuilder) { this.ground.push(...this.rooms.kitchen(b, lamp)); }
  protected override buildDining(b: Builder, lamp: NightBuilder) { this.ground.push(...this.rooms.dining(b, lamp, installed(this.ctx.save, 'dining'))); this.serve(); }
  protected override buildBedroom(b: Builder, lamp: NightBuilder) {
    const choice = installed(this.ctx.save, 'bedroom'), screen = new Builder(); this.upper.push(...this.rooms.bedroom(b, screen, lamp, choice));
    this.quilt = new DoubleBedQuilt(choice ? collections[choice] : undefined); this.quilt.position.set(BED.x, LODGE.storey, BED.pillow); this.groups.upper.add(this.quilt); this.bedroomWall = this.add(this.groups.upper, screen)!;
  }
  protected override buildBathroom(b: Builder, lamp: NightBuilder) { const screen = new Builder(); this.upper.push(...this.rooms.bathroom(b, screen, lamp)); this.bathroomWall = this.add(this.groups.upper, screen)!; }
  protected override buildStudy(b: Builder, lamp: NightBuilder) { this.upper.push(...this.rooms.study(b, lamp)); }

  /** Tell the ground what has been laid on it. */
  private lay() {
    this.laid = this.version;
    const { driveway: d, garage: g, deck: k } = LODGE, tops = this.plot.tops = [] as HomePlot['tops'];
    if (this.has('ground')) tops.push({ x0: LODGE.hx0, x1: LODGE.hx1, z0: LODGE.hz0, z1: LODGE.hz1, y: 0.1 }, { x0: LODGE.door - 1.1, x1: LODGE.door + 1.1, z0: LODGE.hz1, z1: LODGE.hz1 + 0.81, y: 0.12 });
    if (this.has('garage')) tops.push({ x0: d.x0, x1: d.x1, z0: d.back, z1: 0, y: 0.1 }, { x0: g.x0, x1: g.x1, z0: g.z0, z1: d.back, y: 0.09 });
    if (this.has('pool')) tops.push({ ...k, y: 0.1 });
    if (this.has('ground')) tops.push({ ...TERRACE, y: 0.1 });
    if (this.has('plot')) tops.push({ x0: LODGE.door - 0.82, x1: LODGE.door + 0.82, z0: LODGE.hz1, z1: 0, y: 0.1 });
  }

  // ---- getting about -----------------------------------------------------------------------------
  /** Metres from a point to the plot. */
  private off(x: number, z: number) { return Math.hypot(this.plot.x - x, this.plot.z - z) - this.plot.r; }
  /** On the stairs, upstairs, in the pool or resting: the house looks after where the player is. */
  get busy() { const p = this.folks.player; return this.level !== 'ground' || !!p.waterPose || !!p.restSpot; }
  /** Take a step where the house is in charge. False on open ground. */
  step(dt: number) {
    if (!this.busy) return false;
    const { player, input, stage, save } = this.folks, { me } = this;
    if (player.restSpot) {
      if (Math.hypot(input.x, input.y) < 0.3) { player.animate(dt, 0, 1); return true; }
      this.rise();
      return true;
    }
    if (player.waterPose) { this.pool.move(me, dt, input, stage.yaw - this.plot.place.turn); return true; }
    player.move(dt, input, save.playerUp.playerSpeed ?? 0, [], stage.yaw);
    const q = { x: me.x, z: me.z };
    resolveCircle(q, 0.38, this.obstacles());
    me.x = q.x; me.z = q.z;
    return true;
  }
  /** After any step: stairs, doors, pads and the pool's edge. */
  live(dt: number, time: number, oldX: number, oldZ: number, replica = false) {
    const p = this.folks.player;
    if (this.off(p.x, p.z) > NEAR && !this.folks.friends?.().some(f => this.off(f.x, f.z) < NEAR)) return;
    if (this.has('pool') && this.level === 'ground' && !p.waterPose && !p.restSpot && !p.carSeat) {
      const old = this.plot.place.toLocal({ x: oldX, z: oldZ });
      this.pool.enter(this.me, old.x, old.z);
    }
    this.update(dt, time, replica);
    if (this.laid !== this.version) this.lay();
    this.tick(dt);
  }

  /** Whether a spot is under the house's roof. */
  readonly covers = (x: number, z: number) => { const q = this.plot.place.toLocal({ x, z }); return q.x > LODGE.hx0 && q.x < LODGE.hx1 && q.z > LODGE.hz0 && q.z < LODGE.hz1; };
  /** What stands in the way near a point: for feet, and for the player's cars. */
  solids(x: number, z: number) {
    const out = this.blocks, { place } = this.plot; out.length = 0;
    if (this.off(x, z) > 4) return out;
    const p = place.toLocal({ x, z });
    for (const o of this.ground) {
      if (p.x < o.x0 - 3 || p.x > o.x1 + 3 || p.z < o.z0 - 3 || p.z > o.z1 + 3) continue;
      const c = place.toWorld({ x: (o.x0 + o.x1) / 2, z: (o.z0 + o.z1) / 2 });
      out.push(solid(c.x, c.z, (o.x1 - o.x0) / 2, (o.z1 - o.z0) / 2, place.turn));
    }
    return out;
  }
  /** Where to find the player again after a break: at the foot of the stairs, not upstairs. */
  get resting() {
    const p = this.folks.player, s = p.restSpot;
    if (s) return this.level === 'ground' ? { x: s.exitX, z: s.exitZ } : this.plot.place.toWorld(this.restPosition());
    return this.level === 'ground' ? undefined : this.plot.place.toWorld(this.restPosition());
  }
  /** The gate onto the street. */
  get gate() { return this.plot.place.toWorld({ x: LODGE.door, z: 1.4 }); }
  /** Places for the player's other cars: in the garage, and beside the drive. */
  bay(i: number) { const p = this.plot.place.toWorld(i ? { x: -14.3, z: -2.15 } : { x: -10, z: -7.75 }); return { ...p, rot: this.plot.place.turn }; }

  // ---- resting -----------------------------------------------------------------------------------
  /** A seat or a bed within reach. */
  spot(): RestSpot | undefined {
    const p = this.me;
    if (p.unavailable || p.stack.count || !this.inside()) return undefined;
    if (this.level === 'upper') {
      if (this.has('bathroom') && lodgeReach(p, lodgeToilet)) return lodgeToilet;
      return this.has('bedroom') ? closestSpot(lodgeBeds, p.x, p.z, s => this.used(s) || !lodgeReach(p, s)) : undefined;
    }
    const seats = p.x < SPINE ? lodgeSofa : lodgeDinner;
    return this.level === 'ground' && this.has(seats[0].kind) ? closestSpot(seats, p.x, p.z, s => this.used(s) || !lodgeReach(p, s)) : undefined;
  }
  private used(s: RestSpot) { return !!this.folks.friends?.().some(f => f.restSpot?.id === s.id); }
  /** Sit or lie down there, or get up again. */
  rest() {
    if (this.folks.player.restSpot) return this.rise();
    const s = this.spot();
    if (!s) return;
    const { place, floor } = this.plot, at = place.toWorld(s), out = place.toWorld({ x: s.exitX, z: s.exitZ });
    const sat = HOUSE_SEATS[s.kind];
    this.folks.player.restAt({ ...s, seat: sat, x: at.x, z: at.z, y: floor + (sat ? 0.05 : s.y), rot: s.rot + place.turn, exitX: out.x, exitZ: out.z });
  }
  private rise() {
    const p = this.folks.player;
    p.restAt(undefined);
    p.y = this.plot.floor + (this.level === 'upper' ? LODGE.storey : 0.05);
  }

  // ---- drawing -----------------------------------------------------------------------------------
  tend(dt: number, film: number) {
    const { stage, player: p } = this.folks, eye = stage.camera.position, { place, floor } = this.plot, off = this.off(p.x, p.z);
    this.group.visible = Math.min(off, this.off(eye.x, eye.z)) < FAR;
    if (off > NEAR) return;
    if (this.stale) {
      this.stale = false;
      // Build pads are flat on the floor and never in the way.
      for (const pad of this.pads) (pad.mesh.material as THREE.Material).userData.cutaway = true;
      for (const m of [this.bedroomWall, this.bathroomWall, this.ridgeWall]) if (m) m.userData.cut = 'low';
      if (this.staircase) this.staircase.userData.cut = 'whole';
      this.cutaway.dress(this.group);
    }
    const e = place.toLocal(eye), y = p.y - floor;
    this.cutaway.update(dt, p.carSeat ? { x: 1e5, z: 0 } : this.me, { x: e.x, y: eye.y - floor, z: e.z }, !stage.chase, y > LODGE.storey * 0.6 && this.inside() ? 1 : 0);
    this.showProgram(film);
  }
}
