import {inFlat} from '../config/east';
import {collections,installed} from '../config/interiors';
import { bridgeRise,westEdge,ridgeHeight, ridgeSlope } from '../config/ridge';
import { CinemaFilm } from '../gfx/cinema-film';
import { DoubleBedQuilt, ceramicToilet } from '../gfx/home-rest';
import { dinnerSeats, bedSpots, bedX, type RestSpot } from '../config/rest';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ECON } from '../config/economy';
import { HomeGarage } from './garage';
import { vehicleGround } from './street';
import { poolSurface } from '../gfx/swim-water';
import { HOME, HOME_COMFORT_MAX, HOME_PIECES, type HomePiece, type HomeShape } from '../config/home';
import type { AudioSystem } from '../core/audio';
import type { SaveData } from '../core/state';
import { Builder, disposeObject, MAT } from '../gfx/builder';
import type { Particles } from '../gfx/fx';
import type { Flights } from '../gfx/items';
import { balconySlider, boundary, bronze, cedar, frontDoor, frontElevation, limestone, loungeChair, loungeTable, mediaWall, plaster, villaRoof, windowWash } from '../gfx/home-design';
import { gardenBorder } from '../gfx/decor';
import { PadLabel, signMesh } from '../gfx/labels';
import * as M from '../gfx/models';
import { homeWindowLight, NightBuilder } from '../gfx/night';
import type { Stage } from '../gfx/stage';
import type { Player } from './actors';
import type { AABB } from './nav';

// The player's home: a fenced plot at the west end of the street with a two-storey house that is
// built a piece at a time from pads. The player walks in through the front door and up the stairs
// to the first floor. While they are inside, the roof, the walls between them and the camera and
// (on the ground floor) the whole upper floor are hidden, so they can always be seen.

export interface HomeCtx {
  stage: Stage;
  save: SaveData;
  player: Player;
  friends?: () => Player[];
  /** How far the street lies below the plot at the foot of the drive. */
  dip?: number;
  flights: Flights;
  particles: Particles;
  audio: AudioSystem;
  toast(text: string, kind?: string): void;
  /** A piece was just built: prices, collision and the save need to catch up. */
  garageDoorOccupied(): boolean;
  onBuilt(piece: HomePiece): void;
}

/** Where the player is: on the ground (or the ground floor), on the stairs, or upstairs. */
export type HomeLevel = 'ground' | 'stairs' | 'upper';

interface HomePad { piece: HomePiece; x: number; z: number; mesh: THREE.Mesh; label: PadLabel; dwell: number; flyT: number; frac: number }

const WALL = plaster;
const WALL_IN = 0xfbf5ea;
const PLINTH = limestone;
const TRIM = 0xffffff;
const ROOF = 0x596766;
const WOOD = 0xc2a88b;
const WOOD_D = 0xae947e;
const OAK = 0x9b6a43;
const DARK = 0x2b3140;
const FABRIC = 0x647c71;
const CUSHION = 0xe9d8b8;
const STONE = 0xd8d2c4;
const T = 0.22; // wall thickness

interface WallParts { solid: Builder; glass: Builder; glow: THREE.BufferGeometry[] }
interface Opening { c: number; w: number; y: number; h: number; kind: 'window' | 'door' | 'glassdoor' }

const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export class Home {
  /** The shape of the house. The city has a larger one on the same plot. */
  protected get H(): HomeShape { return HOME; }
  protected get dinner(): readonly RestSpot[] { return dinnerSeats; }
  protected get beds(): readonly RestSpot[] { return bedSpots; }
  protected padAt(piece: HomePiece): readonly [number, number] { return piece.pad; }
  level: HomeLevel = 'ground';
  /** Obstacles for each place the player can be. `ground` is added to the street's. */
  readonly ground: AABB[] = [];
  readonly stairs: AABB[] = [];
  readonly upper: AABB[] = [];
  /** Bumped whenever the obstacles change, so the game can rebuild its list. */
  version = 0;

  private root = new THREE.Group();
  protected groups = {
    always: new THREE.Group(),
    groundCut: new THREE.Group(),
    groundStub: new THREE.Group(),
    flatRoof: new THREE.Group(),
    upper: new THREE.Group(),
    upperCut: new THREE.Group(),
    upperStub: new THREE.Group(),
    roof: new THREE.Group(),
  };
  protected pads: HomePad[] = [];
  private wet = new WeakSet<Player>();
  protected view = '';
  protected garage?: HomeGarage;
  get garageRevealed() { return this.garage?.revealed ?? false; }
  protected entry?: THREE.Mesh;
  protected slider?: THREE.Mesh;
  protected tv?: CinemaFilm;
  protected meals: THREE.Mesh[] = [];

  showProgram(seconds: number) {
    if (this.tv?.visible) {
      const slot = Math.floor(seconds / 48);
      this.tv.update(seconds % 48, 0, true, slot % 2 ? 'express' : 'coast');
    }
  }

  protected bedroomWall?: THREE.Mesh;
  protected quilt?: DoubleBedQuilt;
  protected bathroomWall?: THREE.Mesh;
  protected staircase: THREE.Mesh | null = null;

  constructor(protected ctx: HomeCtx) {
    for (const g of Object.values(this.groups)) this.root.add(g);
    ctx.stage.scene.add(this.root);
    this.rebuild();
  }

  // ---- state ----------------------------------------------------------------------------------

  private get built(): Record<string, boolean> { return this.ctx.save.home.built; }
  has(id: string): boolean { return !!this.built[id]; }

  /** Percent added to every price on the street by what has been built. */
  comfort(): number {
    let c = 0;
    for (const p of HOME_PIECES) if (this.has(p.id)) c += p.comfort;
    return c;
  }

  /** What the home multiplies every price by. */
  incomeMult(): number { return 1 + this.comfort() / 100; }

  /** Extra hours of offline earnings from the home. */
  offlineHours(): number {
    let h = 0;
    for (const p of HOME_PIECES) if (this.has(p.id)) h += p.offlineHours ?? 0;
    return h;
  }

  /** How many pieces are built, out of how many. */
  progress(): { built: number; total: number; comfort: number; max: number } {
    return { built: HOME_PIECES.filter((p) => this.has(p.id)).length, total: HOME_PIECES.length, comfort: this.comfort(), max: HOME_COMFORT_MAX };
  }

  /** The pads showing now, for tests and the goal arrow. */
  padList() {
    return this.pads.map((p) => ({ id: p.piece.id, x: p.x, z: p.z, floor: p.piece.floor, remaining: p.piece.cost - (this.ctx.save.home.paid[p.piece.id] ?? 0) }));
  }

  /** Does the garage roof lift off for someone inside? */
  protected get peeks() { return true; }
  /** Is the player inside the house (or up on its balcony)? */
  inside(): boolean {
    const pl = this.ctx.player;
    if (this.level !== 'ground') return true;
    return this.has('ground') && pl.x > this.H.hx0 && pl.x < this.H.hx1 && pl.z > this.H.hz0 && pl.z < this.H.hz1;
  }

  /** Back to the ground, for a jump across the map. */
  leave() {
    this.level = 'ground';
    this.ctx.player.waterPose = undefined;
    this.ctx.player.y = 0;
  }

  /** Where to save the player: where they stand, or the foot of the stairs if they are above the ground. */
  restPosition(): { x: number; z: number } {
    const pl = this.ctx.player;
    if (this.level === 'ground') return { x: pl.x, z: pl.z };
    return { x: this.H.stairs.x0 - 0.7, z: (this.H.stairs.z0 + this.H.stairs.z1) / 2 };
  }

  // ---- every frame ----------------------------------------------------------------------------

  /** After the player has moved: climb the stairs, pay into pads, and show what can be seen. */
  update(dt: number, time: number, replica = false) {
    if (!inFlat(this.ctx.player) && !this.ctx.player.onShopFloor && !this.ctx.player.waterPose && !this.ctx.player.carSeat && !this.ctx.player.trainExit && !this.ctx.player.boatExit && !this.ctx.player.restSpot) this.climb();
    this.updateDoors(dt);
    const player = this.ctx.player, friends = this.ctx.friends?.() ?? [];
    if (this.tv) this.tv.visible = this.level === 'ground' && this.inside() &&
      (player.restSpot?.kind === 'living' || friends.some(f => f.restSpot?.kind === 'living'));
    for (let i = 0; i < this.meals.length; i++) {
      const seat = this.dinner[i];
      this.meals[i].visible = player.restSpot === seat || friends.some(f => f.restSpot === seat);
    }
    if (this.quilt && this.level === 'upper') {
      let mask = 0;
      for (let i=0;i<this.beds.length;i++) {
        const spot=this.beds[i];
        if (player.restSpot===spot || friends.some(f => f.restSpot===spot)) mask |= 1<<i;
      }
      this.quilt.setOccupancy(mask);
    }
    this.splash(player);
    for (const friend of friends) this.splash(friend);
    if (!replica) this.updatePads(dt, time);
    this.updateView();
  }

  private splash(p: Player) {
    if (p.waterPose !== 'swim') { this.wet.delete(p); return; }
    if (this.wet.has(p)) return;
    this.wet.add(p);
    if (Math.hypot(this.ctx.player.x-p.x,this.ctx.player.z-p.z)<10) this.ctx.audio.poolSplash();
    for (let i=0; i<12; i++) {
      const a = i*Math.PI/6 + Math.random()*.3, v = 1.2 + Math.random()*.9;
      this.ctx.particles.spawn(p.x,.17,p.z,Math.sin(a)*v,1.3+Math.random()*1.8,Math.cos(a)*v,.45,.055,0xc8eeef);
    }
  }

  protected updateDoors(dt: number) {
    if (this.garage) {
      const local = this.garage.nearby(this.ctx.player);
      const occupied = local || !!this.ctx.friends?.().some(p => this.garage!.nearby(p)) || this.ctx.garageDoorOccupied();
      if (this.garage.update(dt,occupied,local && this.peeks)) this.version++;
    }
    if (!this.entry) return;
    const near = (p: Player, y: number) => Math.abs(p.y - y) < 1.1 &&
      Math.abs(p.x - this.H.door) < 1.5 && Math.abs(p.z - this.H.hz1) < 2.15;
    const occupied = (y: number) => near(this.ctx.player, y) || this.ctx.friends?.().some(p => near(p, y));
    const blend = 1 - Math.exp(-11 * dt);
    this.entry.rotation.y = THREE.MathUtils.lerp(this.entry.rotation.y, occupied(0) ? 1.54 : 0, blend);
    if (this.slider) {
      const slide = this.has('balcony') && occupied(this.H.storey) ? 1.31 : 0;
      this.slider.position.x = THREE.MathUtils.lerp(this.slider.position.x, this.H.door + slide, blend);
    }
  }

  /** The obstacles for where the player is now. */
  obstacles(): AABB[] {
    return this.level === 'stairs' ? this.stairs : this.level === 'upper' ? this.upper : this.ground;
  }

  protected climb() {
    const pl = this.ctx.player;
    const s = this.H.stairs;
    const inBand = pl.z > s.z0 && pl.z < s.z1 && pl.x >= s.x0 && pl.x <= s.x1;
    if (this.level === 'ground') {
      if (inBand && this.has('upper')) this.level = 'stairs';
    } else if (this.level === 'upper') {
      if (inBand) this.level = 'stairs';
    } else if (pl.x < s.x0 - 0.02) this.level = 'ground';
    else if (pl.x > s.x1 + 0.02) this.level = 'upper';
    if (this.level === 'stairs') pl.y = this.H.storey * Math.max(0, Math.min(1, (pl.x - s.x0) / (s.x1 - s.x0)));
    else if (this.level === 'upper') pl.y = this.H.storey;
    else this.ontoGround(pl);
  }

  /** Rest the player on whatever ground the home stands on. */
  protected ontoGround(pl: Player) {
    pl.y = pl.x>=620?-.12:ridgeHeight(pl.x,pl.z) + bridgeRise(pl.x,pl.z) + (pl.x<westEdge+20?-.03:pl.z > 0 || (pl.x>=-61 && pl.x<=477 && pl.z>=-34 && pl.z< -13) ? vehicleGround(pl.z) : 0);
  }

  protected updateView() {
    const inside = this.inside();
    const up = this.ctx.player.y > this.H.storey * 0.6;
    const view = !inside ? 'out' : up ? 'up' : 'down';
    const p = this.ctx.player;
    if (this.bedroomWall) this.bedroomWall.visible = view !== 'up' || p.x > -22.12;
    if (this.bathroomWall) this.bathroomWall.visible = view !== 'up' || p.x < -16.2 || p.z < -8.86;
    if (view === this.view) return;
    this.view = view;
    const g = this.groups;
    g.roof.visible = view === 'out';
    g.flatRoof.visible = view === 'out';
    g.groundCut.visible = view !== 'down';
    g.groundStub.visible = view === 'down';
    g.upper.visible = view !== 'down';
    g.upperCut.visible = view === 'out';
    g.upperStub.visible = view === 'up';
  }

  // ---- pads -----------------------------------------------------------------------------------

  private refreshPads() {
    for (const p of this.pads) {
      p.label.dispose();
      (p.mesh.material as THREE.Material).dispose();
      p.mesh.geometry.dispose();
      p.mesh.removeFromParent();
    }
    this.pads = [];
    for (const piece of HOME_PIECES) {
      if (this.has(piece.id) || !piece.after.every((a) => this.has(a))) continue;
      const [px, pz] = this.padAt(piece), label = new PadLabel(piece.label, piece.cost);
      const mat = new THREE.MeshBasicMaterial({ map: label.texture, transparent: true, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(px, piece.floor * this.H.storey + 0.07, pz);
      mesh.renderOrder = 2;
      (piece.floor === 1 ? this.groups.upper : this.groups.always).add(mesh);
      label.draw(this.ctx.save.home.paid[piece.id] ?? 0);
      this.pads.push({ piece, x: px, z: pz, mesh, label, dwell: 0, flyT: 0, frac: 0 });
    }
  }

  private updatePads(dt: number, time: number) {
    const save = this.ctx.save;
    const paidMap = save.home.paid;
    const onFloor = this.level === 'upper' ? 1 : this.level === 'ground' ? 0 : -1;
    for (const pad of this.pads) {
      const s = 1 + Math.sin(time * 4 + pad.x) * 0.03;
      pad.mesh.scale.set(s, s, 1);
      const near = (p: Player) => !p.unavailable && Math.abs(p.x - pad.x) < 0.95 && Math.abs(p.z - pad.z) < 0.95;
      const pl = onFloor === pad.piece.floor && near(this.ctx.player) ? this.ctx.player
        : this.ctx.friends?.().find(p => near(p) && Math.abs(p.y - pad.piece.floor * this.H.storey) < 0.2);
      if (!pl) { pad.dwell = 0; continue; }
      pad.dwell += dt;
      if (pad.dwell < 0.3) continue;
      const paid = paidMap[pad.piece.id] ?? 0;
      const remaining = pad.piece.cost - paid;
      if (remaining > 0 && save.cash >= 1) {
        pad.frac += Math.max(25, pad.piece.cost / ECON.padFillSeconds) * dt;
        const pay = Math.min(Math.floor(pad.frac), Math.floor(save.cash), remaining);
        if (pay > 0) {
          pad.frac -= pay;
          save.cash -= pay;
          paidMap[pad.piece.id] = paid + pay;
          pad.label.draw(paid + pay);
          pad.flyT -= dt;
          if (pad.flyT <= 0) {
            pad.flyT = 0.07;
            pl.stackBase(v1);
            v1.y += 0.4;
            v2.set(pad.x + rand(-0.4, 0.4), pad.piece.floor * this.H.storey + 0.1, pad.z + rand(-0.4, 0.4));
            this.ctx.flights.launch('cash', v1, v2.clone(), null, 0.22, 0.7);
            this.ctx.audio.payTick();
          }
        }
      } else if (remaining > 0 && pad.dwell - dt <= 0.3) {
        this.ctx.audio.deny();
      }
      if ((paidMap[pad.piece.id] ?? 0) >= pad.piece.cost) {
        this.build(pad.piece.id);
        return;
      }
    }
  }

  syncRoom(changed: boolean) {
    if (changed) this.rebuild();
    else for (const pad of this.pads) {
      const paid = this.ctx.save.home.paid[pad.piece.id] || 0;
      pad.label.draw(paid);
    }
  }

  /** Builds a piece (paid for already, or granted by a test). */
  build(id: string) {
    const piece = HOME_PIECES.find((p) => p.id === id);
    if (!piece || this.has(id)) return;
    const save = this.ctx.save;
    delete save.home.paid[id];
    save.home.built[id] = true;
    this.rebuild();
    const [x, z] = this.padAt(piece);
    const y = piece.floor * this.H.storey;
    for (let i = 0; i < 3; i++) {
      this.ctx.particles.burst(x + rand(-1.5, 1.5), y + 1.6, z + rand(-1.5, 1.5), [0xffc93c, 0xff6b6b, 0x57c785, 0x4c8df6, 0xffffff, 0xa97bf0], 22, 3.4, 0.13);
    }
    this.ctx.audio.build();
    const c = this.comfort();
    const extra = piece.comfort > 0 ? ` · Home comfort: all income +${c}%` : '';
    this.ctx.toast(`${piece.done}${extra}`, 'gold');
    this.ctx.onBuilt(piece);
  }

  // ---- building the scene -----------------------------------------------------------------------

  protected rebuild() {
    for (const g of Object.values(this.groups)) {
      for (const c of [...g.children]) { disposeObject(c); c.removeFromParent(); }
    }
    this.garage = undefined;
    this.entry = undefined;
    this.slider = undefined;
    this.bedroomWall = this.bathroomWall = undefined;
    this.tv = undefined;
    this.meals.length = 0;
    this.quilt = undefined;
    this.ground.length = 0;
    this.stairs.length = 0;
    this.upper.length = 0;
    this.buildPlot();
    if (this.has('plot')) {
      if (this.has('garden')) this.buildGarden();
      if (this.has('pool')) this.buildPool();
      if (this.has('garage')) this.garage = new HomeGarage(this.groups.always,this.ground,this.ctx.dip);
      if (this.has('lights')) this.buildLights();
      if (this.has('ground')) this.buildGroundFloor();
      else this.buildFootprint();
      if (this.has('upper')) this.buildUpperFloor();
    }
    this.refreshPads();
    this.view = '';
    this.version++;
  }

  protected add(group: THREE.Group, b: Builder, shadows = true) {
    if (b.empty) return null;
    const m = b.mesh(MAT.solid, shadows);
    group.add(m);
    return m;
  }

  /** What the windows are glazed with. */
  protected get pane(): THREE.Material { return MAT.glass; }
  protected addWindows(group: THREE.Group, parts: WallParts) {
    if (!parts.glass.empty) {
      const panes = parts.glass.mesh(this.pane, false);
      panes.receiveShadow = false;
      group.add(panes);
    }
    if (!parts.glow.length) return;
    const windows = new THREE.Mesh(mergeGeometries(parts.glow), homeWindowLight);
    for (const pane of parts.glow) pane.dispose();
    windows.name = 'home-window-glow';
    group.add(windows);
  }

  /** The plot: its lawn and fence, and a sale board until it is bought. */
  private buildPlot() {
    const b = new Builder();
    const H = this.H;
    const owned = this.has('plot');
    const cx = (H.x0 + H.x1) / 2;
    const w = H.x1 - H.x0;
    const lawn = owned ? 0x8eab75 : 0x9fcf86, { x0: dx0, x1: dx1, back } = H.driveway, dip = this.ctx.dip;
    if (!dip) b.box(w, 0.03, -H.z0, lawn, cx, 0, H.z0 / 2);
    else {
      b.box(w, 0.03, back - H.z0, lawn, cx, 0, (H.z0 + back) / 2);
      for (const [p, q, e] of [[H.x0, dx0 - 0.2, dx0 - 0.1], [dx1 + 0.2, H.x1, dx1 + 0.1]]) {
        b.box(q - p, 0.03, -back, lawn, (p + q) / 2, 0, back / 2);
        b.box(0.2, 0.75, -back, STONE, e, -0.7, back / 2);
      }
    }
    this.add(this.groups.always, b, false);
    // the front fence, with a gate onto the path once the plot is the player's
    const gaps: [number, number][] = owned ? [H.gate] : [];
    if (this.has('garage') || dip) gaps.push([H.driveway.x0, H.driveway.x1]);
    gaps.sort((a, bb) => a[0] - bb[0]);
    let x = H.x0;
    for (const [g0, g1] of [...gaps, [H.x1, H.x1] as [number, number]]) {
      if (g0 - x > 0.2) {
        b.push((x + g0) / 2, 0, -0.2);
        if (owned) boundary(b, g0 - x); else M.fence(b, g0 - x, TRIM);
        b.pop();
        this.ground.push({ x0: x, x1: g0, z0: -0.45, z1: -0.02 });
      }
      x = g1;
    }
    if (owned) for (const gx of H.gate) b.box(0.24, 1.1, 0.24, TRIM, gx, 0, -0.2, { r: 0.04 });
    // the sides and the back
    for (const sx of [H.x0, H.x1]) {
      b.push(sx, 0, H.z0 / 2, Math.PI / 2);
      if (owned) boundary(b, -H.z0); else M.fence(b, -H.z0, TRIM);
      b.pop();
      this.ground.push({ x0: sx - 0.2, x1: sx + 0.2, z0: H.z0, z1: 0 });
    }
    b.push(cx, 0, H.z0);
    if (owned) boundary(b, w); else M.fence(b, w, TRIM);
    b.pop();
    this.ground.push({ x0: H.x0, x1: H.x1, z0: H.z0 - 0.3, z1: H.z0 + 0.15 });
    b.addSpatialMeshes(this.groups.always, 8, false);
    if (!owned) {
      const board = new Builder();
      for (const px of [-1.2, 1.2]) board.box(0.12, 1.6, 0.12, 0x6b7280, H.door + px, 0, -0.9);
      board.box(2.8, 1.0, 0.1, 0x39404d, H.door, 1.15, -0.9, { r: 0.05 });
      this.add(this.groups.always, board);
      const sign = signMesh('FOR SALE', '#39404d', '#ffc23d', 2.6, 0.9, 'BUILD YOUR HOME HERE');
      sign.position.set(H.door, 1.65, -0.83);
      this.groups.always.add(sign);
    } else {
      // the path from the gate to the front door
      const p = new Builder();
      p.box(1.72, 0.022, 3.87, 0x797868, H.door, 0.035, -1.96);
      for (let i = 0; i < 5; i++) p.box(1.63, 0.045, 0.67, i % 2 ? STONE : limestone, H.door, 0.057, -0.4 - 0.76 * i);
      this.add(this.groups.always, p, false)!.receiveShadow = true;
    }
  }

  /** Before the house goes up: its outline pegged out on the lawn. */
  protected buildFootprint() {
    const b = new Builder();
    const H = this.H;
    const peg = 0xf2c230;
    for (let x = H.hx0; x < H.hx1; x += 1) {
      b.box(0.55, 0.02, 0.08, peg, x + 0.5, 0.03, H.hz0);
      b.box(0.55, 0.02, 0.08, peg, x + 0.5, 0.03, H.hz1);
    }
    for (let z = H.hz0; z < H.hz1; z += 1) {
      b.box(0.08, 0.02, 0.55, peg, H.hx0, 0.03, z + 0.5);
      b.box(0.08, 0.02, 0.55, peg, H.hx1, 0.03, z + 0.5);
    }
    for (const [x, z] of [[H.hx0, H.hz0], [H.hx1, H.hz0], [H.hx0, H.hz1], [H.hx1, H.hz1]]) b.box(0.1, 0.5, 0.1, 0xb07a45, x, 0, z);
    this.add(this.groups.always, b, false);
  }

  /**
   * A wall along x (at z, between x0 and x1) or along z (at x, between z0 and z1), from y up by h,
   * with windows and doors cut into it. `face` is the side that faces outdoors.
   */
  private wall({ solid: b, glass, glow }: WallParts, axis: 'x' | 'z', at: number, a0: number, a1: number, y: number, h: number, openings: Opening[], out: 1 | -1) {
    const seg = (s0: number, s1: number, sy: number, sh: number, color = WALL) => {
      if (s1 - s0 < 0.01 || sh < 0.01) return;
      if (axis === 'x') b.box(s1 - s0, sh, T, color, (s0 + s1) / 2, sy, at);
      else b.box(T, sh, s1 - s0, color, at, sy, (s0 + s1) / 2);
    };
    // a pane, frame or sill: across the wall, `d` thick, sitting `off` outwards from the middle
    const plate = (c: number, w: number, py: number, ph: number, d: number, off: number, color: number, target = b) => {
      if (axis === 'x') target.box(w, ph, d, color, c, py, at + off * out);
      else target.box(d, ph, w, color, at + off * out, py, c);
    };
    const list = [...openings].sort((p, q) => p.c - q.c);
    let s = a0;
    for (const o of list) {
      const l = o.c - o.w / 2;
      const r = o.c + o.w / 2;
      seg(s, l, y, h);
      seg(l, r, y, o.y);
      seg(l, r, y + o.y + o.h, h - o.y - o.h);
      s = r;
      // frame, glass and, for a window, a sill
      const fy = y + o.y;
      plate(o.c, o.w + 0.13, fy + o.h, 0.07, T + 0.04, 0, bronze);
      for (const e of [l - 0.02, r + 0.02]) plate(e, 0.065, fy, o.h, T + 0.04, 0, bronze);
      if (o.kind === 'door') continue; // The operable leaf has its own hinge.
      const sliding = o.kind === 'glassdoor';
      const width = sliding ? o.w / 2 : o.w;
      const center = sliding ? o.c + width / 2 : o.c;
      plate(center, width, fy + 0.025, o.h - 0.035, 0.018, -0.01, 0xffffff, glass);
      // The warm interior is set behind the reveal. The dark rails stay visible after sunset.
      const tint = axis === 'z' ? 0xbcb394 : y > 0 ? 0xe1bb8d : 0xeac18a;
      const wash = windowWash(width - 0.04, o.h - 0.065, tint);
      wash.rotateY(axis === 'z' ? out * Math.PI / 2 : out === 1 ? 0 : Math.PI);
      const inward = at - 0.070 * out;
      wash.translate(axis === 'x' ? center : inward, fy + o.h / 2, axis === 'x' ? inward : center);
      glow.push(wash);
      plate(o.c, o.w + 0.10, fy - 0.012, 0.054, T + 0.09, 0.017, bronze);
      if (sliding) continue;
      if (o.w >= 1.3) plate(o.c - o.w * 0.19, 0.048, fy + 0.042, o.h - 0.045, 0.065, 0.019, bronze);
      // Gathered linen at the wide living and bedroom windows gives glass a readable depth.
      if (o.w >= 2.5) {
        for (let i = 0; i < 3; i++) plate(l + 0.12 + i * 0.12, 0.13, fy + 0.045, o.h - 0.1, 0.045, -0.092 - i % 2 * 0.028, i % 2 ? 0xcbc1ac : 0xe4decb);
      }
    }
    seg(s, a1, y, h);
  }

  /** Low stubs where hidden walls stand, so the rooms still read as rooms. */
  private stub(b: Builder, axis: 'x' | 'z', at: number, a0: number, a1: number, y: number, gaps: [number, number][] = []) {
    let s = a0;
    for (const [g0, g1] of [...gaps, [a1, a1] as [number, number]]) {
      if (g0 - s > 0.01) {
        if (axis === 'x') b.box(g0 - s, 0.32, T, WALL, (s + g0) / 2, y, at);
        else b.box(T, 0.32, g0 - s, WALL, at, y, (s + g0) / 2);
      }
      s = g1;
    }
  }

  /** The ground floor: floor, walls, front door and porch, and whatever has been fitted inside. */
  protected buildGroundFloor() {
    const H = this.H;
    const always = new Builder();
    const cut = new Builder();
    const stub = new Builder();
    const back: WallParts = { solid: always, glass: new Builder(), glow: [] };
    const facade: WallParts = { solid: cut, glass: new Builder(), glow: [] };
    const lamp = new NightBuilder();
    const hx0 = H.hx0, hx1 = H.hx1, hz0 = H.hz0, hz1 = H.hz1;
    const cx = (hx0 + hx1) / 2;
    const h = H.storey;
    // plinth and floorboards
    always.box(hx1 - hx0 + 0.16, 0.12, hz1 - hz0 + 0.16, PLINTH, cx, -0.1, (hz0 + hz1) / 2);
    always.box(hx1 - hx0 - 2 * T, 0.05, hz1 - hz0 - 2 * T, WOOD, cx, 0.0, (hz0 + hz1) / 2);
    for (let x = hx0 + T + 0.5; x < hx1 - T; x += 0.5) always.box(0.02, 0.005, hz1 - hz0 - 2 * T, WOOD_D, x, 0.05, (hz0 + hz1) / 2);
    // back wall stays; the front and the sides go when the player is inside
    this.wall(back, 'x', hz0 + T / 2, hx0, hx1, 0, h, [{ c: -22.2, w: 1.4, y: 0.95, h: 1.3, kind: 'window' }], -1);
    const door: Opening = { c: H.door, w: 1.24, y: 0, h: 2.33, kind: 'door' };
    this.wall(facade, 'x', hz1 - T / 2, hx0, hx1, 0, h, [
      { c: -24.45, w: 3.64, y: 0.52, h: 1.86, kind: 'window' }, door,
      { c: H.door + 1.05, w: 0.44, y: 0.12, h: 2.19, kind: 'window' },
      { c: -15.56, w: 3.25, y: 0.90, h: 1.48, kind: 'window' },
    ], 1);
    this.wall(facade, 'z', hx0 + T / 2, hz0 + T, hz1 - T, 0, h, [{ c: -8.5, w: 3.0, y: 0.70, h: 1.68, kind: 'window' }], -1);
    this.wall(facade, 'z', hx1 - T / 2, hz0 + T, hz1 - T, 0, h, [{ c: -6.2, w: 1.4, y: 1.05, h: 1.1, kind: 'window' }], 1);
    this.stub(stub, 'x', hz1 - T / 2, hx0, hx1, 0, [[H.door - 0.6, H.door + 0.6]]);
    this.stub(stub, 'z', hx0 + T / 2, hz0 + T, hz1 - T, 0);
    this.stub(stub, 'z', hx1 - T / 2, hz0 + T, hz1 - T, 0);
    frontElevation(cut, false, this.has('balcony'));
    this.entry = frontDoor();
    this.groups.groundCut.add(this.entry);
    always.box(2.2, 0.12, 0.84, limestone, H.door, 0, hz1 + 0.39);
    always.box(0.96, 0.018, 0.50, 0x775e4a, H.door, 0.122, hz1 + 0.36);
    lamp.fixture(H.door + 1.38, 1.9, hz1 + 0.42, 0.35, 0xffcf95, 2.9, 0.43);
    // collision: the walls, with the front door left open
    const walls: AABB[] = [
      { x0: hx0, x1: hx1, z0: hz0, z1: hz0 + T },
      { x0: hx0, x1: H.door - 0.62, z0: hz1 - T, z1: hz1 },
      { x0: H.door + 0.62, x1: hx1, z0: hz1 - T, z1: hz1 },
      { x0: hx0, x1: hx0 + T, z0: hz0, z1: hz1 },
      { x0: hx1 - T, x1: hx1, z0: hz0, z1: hz1 },
    ];
    this.ground.push(...walls);
    // the flat roof, until there is an upper floor on top
    if (!this.has('upper')) {
      const r = new Builder();
      const skylight = villaRoof(r, h, false);
      if (skylight) this.groups.flatRoof.add(skylight);
      this.add(this.groups.flatRoof, r);
    }
    this.staircase = null;
    if (this.has('stairs')) { const steps = new Builder(); this.buildStairs(steps); this.staircase = this.add(this.groups.always, steps); if (this.staircase) this.staircase.receiveShadow = true; }
    if (this.has('living')) this.buildLiving(always, lamp);
    if (this.has('kitchen')) this.buildKitchen(always, lamp);
    if (this.has('dining')) this.buildDining(always, lamp);
    this.finish(0, lamp);
    this.add(this.groups.always, always)!.receiveShadow = true;
    this.add(this.groups.groundCut, cut);
    this.add(this.groups.groundStub, stub);
    this.addWindows(this.groups.always, back);
    this.addWindows(this.groups.groundCut, facade);
    this.groups.always.add(lamp.build());
  }

  /** The stairs up the back wall, and a cupboard under the landing. */
  protected buildStairs(b: Builder) {
    const s = this.H.stairs;
    const n = 14;
    const run = (s.x1 - s.x0) / n;
    const rise = this.H.storey / n;
    const zc = (s.z0 + s.z1) / 2;
    const w = s.z1 - s.z0;
    for (let i = 0; i < n; i++) {
      const x = s.x0 + run * (i + 0.5);
      b.box(run, rise * (i + 1) - 0.04, w, WOOD_D, x, 0, zc);
      b.box(run + 0.02, 0.05, w + 0.01, OAK, x, rise * (i + 1) - 0.05, zc + 0.005); // tread, its nose clear of the wall
    }
    // the handrail on the open side
    const len = Math.hypot(s.x1 - s.x0, this.H.storey);
    const ang = Math.atan2(this.H.storey, s.x1 - s.x0);
    b.box(len, 0.07, 0.07, OAK, (s.x0 + s.x1) / 2, this.H.storey / 2 + 0.9, s.z1 - 0.03, { rz: ang });
    for (let i = 1; i < n; i += 2) {
      const x = s.x0 + run * (i + 0.5);
      b.box(0.05, 0.92, 0.05, TRIM, x, rise * (i + 1), s.z1 - 0.03);
    }
    b.box(0.1, 1.1, 0.1, OAK, s.x0 + 0.05, 0, s.z1 - 0.03, { r: 0.02 }); // newel post
    // the cupboard under the landing
    b.box(this.H.hx1 - T - s.x1, this.H.storey - 0.2, w, WALL_IN, (this.H.hx1 - T + s.x1) / 2, 0, zc);
    b.box(0.7, 1.9, 0.04, 0xe7dccb, (this.H.hx1 - T + s.x1) / 2, 0.05, s.z1 + 0.01);
    // walking: the side of the stairs is railed off below; the stairs are closed until there is an upper floor
    if (this.has('upper')) {
      this.ground.push({ x0: s.x0 + 0.5, x1: s.x1, z0: s.z1, z1: s.z1 + 0.12 });
      this.ground.push({ x0: s.x1, x1: this.H.hx1, z0: s.z0, z1: s.z1 + 0.12 });
    } else {
      this.ground.push({ x0: s.x0, x1: this.H.hx1, z0: s.z0, z1: s.z1 + 0.12 });
      b.box(0.06, 0.9, 0.06, 0xc9a227, s.x0 - 0.1, 0, s.z0 + 0.1);
      b.box(0.06, 0.9, 0.06, 0xc9a227, s.x0 - 0.1, 0, s.z1 - 0.1);
      b.box(0.04, 0.06, w - 0.2, 0xb3261e, s.x0 - 0.1, 0.78, zc); // a rope across until upstairs is built
    }
    this.stairs.push({ x0: s.x0 - 2, x1: s.x1 + 2, z0: s.z0 - 0.4, z1: s.z0 });
    this.stairs.push({ x0: s.x0 - 0.1, x1: s.x1 + 0.1, z0: s.z1, z1: s.z1 + 0.3 });
  }

  protected buildLiving(b: Builder, lamp: NightBuilder) {
    const z0 = this.H.hz0 + T;
    const choice=installed(this.ctx.save,'living');
    const set=collections[choice];
    // a rug, the TV on the back wall over a low cabinet, the sofa facing it, a coffee table
    b.box(3.44, 0.02, 2.70, 0xad9e89, -24.5, 0.053, -10.35);
    b.box(3.28, 0.012, 2.51, set.rug, -24.5, 0.074, -10.35);
    for (const x of [-25.93, -25.82, -23.18, -23.07]) b.box(0.036, 0.005, 2.49, choice?set.accent:0xb19c83, x, 0.087, -10.35);
    mediaWall(b, -24.5, z0);
    this.tv = new CinemaFilm(2.12);
    this.tv.name = 'Living room TV';
    this.tv.scale.y = 1.13 / 2.1;
    this.tv.position.set(-24.5, 1.64, z0 + .286);
    this.tv.visible = false;
    this.groups.always.add(this.tv);
    // Low upholstered sofa on a recessed timber base; cushions face the TV.
    b.box(2.48, 0.14, 0.76, set.wood, -24.5, 0.06, -9.25);
    b.box(2.55, 0.24, 0.91, set.cloth, -24.5, 0.20, -9.25, { r: 0.07 });
    b.box(2.48, 0.48, 0.2, set.cloth, -24.5, 0.40, -8.90, { r: 0.065 });
    for (const side of [-1, 1]) {
      b.box(0.16, 0.37, 0.94, set.cloth, -24.5 + side * 1.24, 0.25, -9.25, { r: 0.065 });
      b.box(1.13, 0.145, 0.68, set.soft, -24.5 + side * 0.58, 0.425, -9.32, { r: 0.065 });
      b.box(1.10, 0.31, 0.15, choice?set.soft:0x839586, -24.5 + side * 0.58, 0.55, -9.02, { r: 0.055, rx: 0.15 });
      b.box(0.36, 0.26, 0.13, side < 0 ? CUSHION : set.accent, -24.5 + side * 0.93, 0.56, -9.12, { r: 0.055, rz: side * 0.2 });
    }
    if(choice){
      // Brass foot rail and fluted back stay within the existing seating footprint.
      b.box(2.38,.038,.04,set.accent,-24.5,.17,-9.644);
      for(let i=-6;i<=6;i++)
        b.box(.17,choice===2?.56:.44,.07,set.soft,-24.5+i*.18,.48,-8.79,{r:.03});
      for(const side of [-1,1])
        b.cyl(.105,.105,.56,set.accent,-24.5+side*1.2,.675,-9.23,{rx:Math.PI/2,seg:12});
    }
    loungeTable(b, -24.5, -10.70);
    loungeChair(b, -26.17, 0.055, -10.2, Math.PI / 2);
    b.cyl(0.18, 0.2, 0.04, DARK, -26.3, 0, -12.2, { seg: 10 });
    b.cyl(0.025, 0.025, 1.45, DARK, -26.3, 0, -12.2, { seg: 6 });
    b.cyl(0.18, 0.28, 0.34, 0xfff1d0, -26.3, 1.4, -12.2, { seg: 12 });
    lamp.fixture(-26.3, 1.55, -12.2, 0.55, 0xffd28a, 4, 0.50);
    M.plant(b.push(-22.9, 0, -12.35), 1.2); b.pop();
    this.ground.push({ x0: -25.85, x1: -23.15, z0: -9.75, z1: -8.75 });
    this.ground.push({ x0: -25.2, x1: -23.8, z0: -11.1, z1: -10.3 });
    this.ground.push({ x0: -25.65, x1: -23.35, z0: this.H.hz0, z1: this.H.hz0 + T + 0.5 });
    this.ground.push({ x0: -26.8, x1: -25.65, z0: -10.7, z1: -9.7 });
  }

  protected buildKitchen(b: Builder, lamp: NightBuilder) {
    const x1 = this.H.hx1 - T;
    const cx = x1 - 0.33;
    // a run of units along the east wall, with a hob, a sink, wall cupboards and a tall fridge
    b.box(0.66, 0.86, 5.4, bronze, cx, 0, -7.75);
    b.box(0.7, 0.06, 5.44, limestone, cx - 0.02, 0.86, -7.75);
    for (let z = -10.2; z < -5.2; z += 0.6) {
      b.box(0.032, 0.70, 0.57, cedar, x1 - 0.673, 0.095, z + 0.28);
      b.box(0.036, 0.023, 0.22, bronze, x1 - 0.695, 0.73, z + 0.28);
    }
    b.box(0.5, 0.02, 0.6, DARK, cx, 0.92, -8.3); // hob
    for (const dz of [-0.15, 0.15]) for (const dx of [-0.12, 0.12]) b.cyl(0.08, 0.08, 0.01, 0x8a929e, cx + dx, 0.94, -8.3 + dz, { seg: 10 });
    b.box(0.46, 0.024, 0.64, 0xb1b8ae, cx, 0.925, -6.2);
    b.box(0.38, 0.012, 0.54, 0x646e66, cx, 0.95, -6.2); // sink
    b.box(0.05, 0.3, 0.05, 0xb9c1cc, x1 - 0.12, 0.92, -6.2);
    b.box(0.2, 0.04, 0.04, 0xb9c1cc, x1 - 0.22, 1.2, -6.2);
    for (const z of [-9.97, -9.39, -8.81]) b.box(0.36, 0.63, 0.565, 0xc9c7b6, x1 - 0.18, 1.72, z);
    b.box(0.36, 0.07, 1.74, cedar, x1 - 0.18, 1.64, -9.39);
    b.box(0.5, 0.12, 0.7, 0x9aa4b0, cx, 1.7, -8.3); // cooker hood
    b.box(0.75, 2.05, 0.75, 0xe3e7ec, x1 - 0.38, 0, -11.0, { r: 0.05 }); // fridge
    b.box(0.03, 0.6, 0.04, 0x9aa4b0, x1 - 0.77, 1.1, -10.75);
    b.lathe([[0.07,0], [0.16,0.06], [0.17,0.1], [0.15,0.095], [0.08,0.032]], 0x879883, cx, 0.923, -7.17, { seg: 12 });
    for (const dz of [-0.06, 0.06]) b.sphere(0.067, dz < 0 ? 0xdba753 : 0xb76c4e, cx, 1.006, -7.17 + dz, { seg: 8 });
    lamp.fixture(cx, 1.68, -8.3, 0.38, 0xffdda8, 3.6, 0.5);
    this.ground.push({ x0: x1 - 0.7, x1, z0: -11.4, z1: -5.0 });
  }

  protected buildDining(b: Builder, lamp: NightBuilder) {
    const choice=installed(this.ctx.save,'dining'), set=collections[choice];
    const x = -18.0, z = -7.6;
    if(choice){
      b.cyl(1.02,1.02,.027,set.accent,x,.722,z,{seg:36,sz:.56});
      for(const d of [-.45,.45]){
        b.cyl(.24,.24,.04,set.accent,x+d,.055,z,{seg:16});
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6;
          b.cyl(.028,.028,.63,set.accent,x+d+.158*Math.cos(a),.1,z+.28*Math.sin(a),{seg:6});
        }
      }
    }
    b.cyl(1, 0.99, 0.065, choice?set.wood:cedar, x, 0.74, z, { seg: 24, sx: 1.0, sz: 0.55 });
    for (const dx of [-0.45, 0.45]) b.cyl(0.20, 0.23, 0.68, OAK, x + dx, 0.06, z, { seg: 10, sx: 0.72, sz: 1.3 });
    for (const s of [-1, 1]) {
      for (const dx of [-0.45, 0.45]) {
        b.box(0.44, 0.05, 0.44, choice?set.soft:0xf2efe6, x + dx, 0.45, z + s * 0.78);
        for (const lx of [-0.18, 0.18]) b.box(0.05, 0.34, 0.055, cedar, x + dx + lx, 0.49, z + s * 0.98);
        b.box(0.45, 0.17, 0.065, choice?set.cloth:0xb29472, x + dx, 0.72, z + s * 0.98, { r: 0.023 });
        for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) b.box(0.04, 0.45, 0.04, OAK, x + dx + lx, 0, z + s * 0.78 + lz);
      }
    }
    for (const seat of dinnerSeats) b.cyl(.205, .17, .025, 0xfff5dc, seat.x, .81, z + Math.sign(seat.z - z)*.255, { seg: 16 });
    this.serve();
    b.cyl(0.06, 0.06, 0.25, 0x57c785, x, 0.8, z, { seg: 8 }); // a vase
    b.sphere(0.12, 0xf2706a, x, 1.12, z, { seg: 8 });
    // a pendant over the table
    b.cyl(0.01, 0.01, 0.75, DARK, x, 2.25, z, { seg: 4 });
    b.lathe([[0.32,0], [0.32,0.03], [0.24,0.13], [0.08,0.25], [0.032,0.26]], choice?set.accent:0xb7825e, x, 2.0, z, { seg: 16 });
    b.cyl(0.27, 0.27, 0.022, 0xffdfad, x, 1.995, z, { seg: 16 });
    lamp.fixture(x, 1.98, z, 0.6, 0xffd28a, 4, 0.52);
    this.ground.push({ x0: x - 1.0, x1: x + 1.0, z0: z - 1.05, z1: z + 1.05 });
  }

  /** A dinner on each plate, out of sight until somebody sits down to it. */
  protected serve() {
    for (const seat of dinnerSeats) {
      const px = seat.x, pz = -7.6 + Math.sign(seat.z + 7.6)*.255, meal = new Builder();
      meal.sphere(.114, 0xffd78d, px-.056, .838, pz, { sy: .62, seg: 9 });
      for (let i = -1; i <= 1; i++)
        meal.sphere(.056, i ? 0x86af51 : 0xc94f31, px+.086, .864, pz+i*.085, { seg: 7 });
      const dish = this.add(this.groups.always, meal, false)!;
      dish.visible = false;
      this.meals.push(dish);
    }
  }

  /** The first floor: floorboards over the ground floor, walls, roof and rooms. */
  protected buildUpperFloor() {
    const H = this.H;
    const up = new Builder();
    const cut = new Builder();
    const stub = new Builder();
    const back: WallParts = { solid: up, glass: new Builder(), glow: [] };
    const facade: WallParts = { solid: cut, glass: new Builder(), glow: [] };
    const lamp = new NightBuilder();
    const hx0 = H.hx0, hx1 = H.hx1, hz0 = H.hz0, hz1 = H.hz1;
    const y = H.storey;
    const h = H.upperWall;
    const s = H.stairs;
    // the boards, leaving the stairwell open
    const slab = (x0: number, x1: number, z0: number, z1: number) => {
      // (a centimetre inside the outer walls, so the edge never shows through the wall's face)
      const ix0 = x0 === hx0 ? x0 + 0.01 : x0, ix1 = x1 === hx1 ? x1 - 0.01 : x1;
      const iz0 = z0 === hz0 ? z0 + 0.01 : z0, iz1 = z1 === hz1 ? z1 - 0.01 : z1;
      up.box(ix1 - ix0, 0.21, iz1 - iz0, 0xe9e2d6, (ix0 + ix1) / 2, y - 0.22, (iz0 + iz1) / 2);
      up.box(ix1 - ix0, 0.02, iz1 - iz0, WOOD, (ix0 + ix1) / 2, y - 0.01, (iz0 + iz1) / 2);
    };
    slab(hx0, hx1, s.z1, hz1);
    slab(hx0, s.x0, hz0, s.z1);
    slab(s.x1, hx1, hz0, s.z1);
    for (let x = hx0 + T + 0.5; x < hx1 - T; x += 0.5) up.box(0.02, 0.005, hz1 - s.z1 - T, WOOD_D, x, y + 0.01, (s.z1 + hz1 - T) / 2);
    // a band where the floors meet, outside
    up.box(hx1 - hx0 + 0.06, 0.16, 0.06, TRIM, (hx0 + hx1) / 2, y - 0.17, hz1 + 0.02);
    this.wall(back, 'x', hz0 + T / 2, hx0, hx1, y, h, [{ c: -17.45, w: 2.15, y: 1.12, h: 1.22, kind: 'window' }], -1);
    const balconyOpen = this.has('balcony');
    this.wall(facade, 'x', hz1 - T / 2, hx0, hx1, y, h, [
      { c: -24.5, w: 3.65, y: 0.51, h: 1.88, kind: 'window' },
      { c: H.door + 0.655, w: 2.61, y: 0, h: 2.24, kind: 'glassdoor' },
      { c: -15.53, w: 4.36, y: 0.65, h: 1.81, kind: 'window' },
    ], 1);
    this.wall(facade, 'z', hx0 + T / 2, hz0 + T, hz1 - T, y, h, [{ c: -8.5, w: 1.6, y: 0.9, h: 1.3, kind: 'window' }], -1);
    this.wall(facade, 'z', hx1 - T / 2, hz0 + T, hz1 - T, y, h, [{ c: -6.4, w: 0.9, y: 1.4, h: 0.7, kind: 'window' }], 1);
    this.stub(stub, 'x', hz1 - T / 2, hx0, hx1, y, [[H.door - 0.6, H.door + 0.6]]);
    this.stub(stub, 'z', hx0 + T / 2, hz0 + T, hz1 - T, y);
    this.stub(stub, 'z', hx1 - T / 2, hz0 + T, hz1 - T, y);
    frontElevation(cut, true, balconyOpen);
    this.slider = balconySlider();
    this.groups.upperCut.add(this.slider);
    // a rail round the stairwell
    const rail = (x0: number, x1: number, z0: number, z1: number) => {
      up.box(x1 - x0, 0.06, z1 - z0, OAK, (x0 + x1) / 2, y + 0.92, (z0 + z1) / 2);
      const n = Math.max(1, Math.round(Math.max(x1 - x0, z1 - z0) / 0.35));
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        up.box(0.04, 0.92, 0.04, TRIM, x0 + (x1 - x0) * t, y, z0 + (z1 - z0) * t);
      }
    };
    rail(s.x0 - 0.05, s.x1, s.z1 + 0.03, s.z1 + 0.03);
    rail(s.x0 - 0.05, s.x0 - 0.05, s.z0, s.z1 + 0.03);
    // a Juliet rail outside the balcony door until the balcony is built
    if (!balconyOpen) up.box(1.3, 0.06, 0.06, DARK, H.door, y + 0.95, hz1 + 0.08);
    // walking upstairs: the walls, the rail round the stairwell, and the balcony door once there is a balcony
    this.upper.push(
      { x0: hx0 - 1, x1: hx1 + 1, z0: hz0 - 1, z1: hz0 + T },
      { x0: hx0 - 1, x1: hx0 + T, z0: hz0, z1: hz1 + 1 },
      { x0: hx1 - T, x1: hx1 + 1, z0: hz0, z1: hz1 + 1 },
      { x0: s.x0 - 0.15, x1: s.x1, z0: s.z1, z1: s.z1 + 0.1 },
      { x0: s.x0 - 0.25, x1: s.x0, z0: s.z0, z1: s.z1 + 0.1 },
    );
    if (balconyOpen) {
      this.upper.push({ x0: hx0, x1: H.door - 0.62, z0: hz1 - T, z1: hz1 }, { x0: H.door + 0.62, x1: hx1, z0: hz1 - T, z1: hz1 });
    } else this.upper.push({ x0: hx0, x1: hx1, z0: hz1 - T, z1: hz1 + 3 });
    if (this.has('bedroom')) this.buildBedroom(up, lamp);
    if (this.has('bathroom')) this.buildBathroom(up, lamp);
    if (this.has('study')) this.buildStudy(up, lamp);
    this.finish(1, lamp);
    if (balconyOpen) this.buildBalcony(up, back.glass, lamp);
    this.add(this.groups.upper, up)!.receiveShadow = true;
    this.add(this.groups.upperCut, cut);
    this.add(this.groups.upperStub, stub);
    this.addWindows(this.groups.upper, back);
    this.addWindows(this.groups.upperCut, facade);
    this.groups.upper.add(lamp.build());
    this.buildRoof();
  }

  /** Whatever dresses the walls and the floor of a storey, once its rooms are in. */
  protected finish(_floor: 0 | 1, _lamp: NightBuilder) { /* plain walls on the original street */ }

  protected buildRoof() {
    const roof = new Builder();
    villaRoof(roof, this.H.storey + this.H.upperWall, true);
    this.add(this.groups.roof, roof);
  }

  protected buildBedroom(b: Builder, lamp: NightBuilder) {
    const y = this.H.storey;
    const z0 = this.H.hz0 + T;
    const choice=installed(this.ctx.save,'bedroom'),set=collections[choice];
    const x = bedX;
    if(choice){
      for(let j=-4;j<=4;j++){
        const h=1.35+.28*Math.cos(j*.4);
        b.box(.212,h,.095,set.cloth,x+.22*j,y,z0+.067,{r:.035});
        b.box(.18,.028,.09,set.accent,x+.22*j,y+h,z0+.07);
      }
    }
    b.box(3.0, 0.02, 2.4, choice?set.rug:0xb2a28b, x, y + 0.024, -10.9, { r: 0.05 });
    // a double bed against the back wall
    b.box(1.9, 0.35, 2.15, OAK, x, y, z0 + 1.1, { r: 0.04 });
    b.box(1.8, 0.22, 2.0, 0xffffff, x, y + 0.35, z0 + 1.12, { r: 0.08 });
    this.quilt = new DoubleBedQuilt(choice?set:undefined);
    this.groups.upper.add(this.quilt);
    for (const s of [-0.45, 0.45]) b.box(0.7, 0.16, 0.42, 0xf7f3ea, x + s, y + 0.57, z0 + 0.35, { r: 0.07 });
    if(!choice)b.box(2.0, 1.15, 0.12, OAK, x, y, z0 + 0.06, { r: 0.04 });
    for (const dx of [-0.65, 0, 0.65]) b.box(0.64, 0.63, 0.085, choice?set.soft:0xb49c79, x + dx, y + 0.49, z0 + 0.14, { r: 0.034 });
    b.box(.27,.044,.18,0x6e8e86,x-1.27,y+.51,z0+.40,{ry:.18});
    b.box(.24,.018,.17,0xf0ddbb,x-1.27,y+.556,z0+.40,{ry:.18});
    // A generous interior doorway leads to the bedroom from the upstairs landing.
    const screen = new Builder(), wallX = -22.12;
    for (const [a, c] of [[z0, -9.4], [-6.08, this.H.hz1 - T]]) {
      const mid = (a + c) / 2;
      b.box(0.13, 0.32, c - a, limestone, wallX, y + 0.016, mid);
      screen.box(0.13, 2.14, c - a, plaster, wallX, y + 0.336, mid);
      this.upper.push({ x0: wallX - 0.065, x1: wallX + 0.065, z0: a, z1: c });
    }
    screen.box(0.14, 0.24, 3.32, plaster, wallX, y + 2.235, -7.74);
    for (const z of [-9.41, -6.07]) screen.box(0.17, 2.20, 0.06, cedar, wallX, y + 0.033, z);
    this.bedroomWall = this.add(this.groups.upper, screen)!;
    // bedside tables and lamps
    for (const s of [-1, 1]) {
      const bx = x + s * 1.35;
      b.box(0.5, 0.5, 0.45, OAK, bx, y, z0 + 0.25, { r: 0.03 });
      b.cyl(0.05, 0.08, 0.28, DARK, bx, y + 0.5, z0 + 0.25, { seg: 8 });
      b.cyl(0.13, 0.18, 0.22, 0xfff1d0, bx, y + 0.76, z0 + 0.25, { seg: 12 });
      lamp.halo(bx, y + 0.88, z0 + 0.25, 0.42, 0xffd28a, 0.8);
      lamp.pool(bx, z0 + 0.7, 1.0, 0xffcf92, { y: y + 0.04, strength: 0.28 });
    }
    // a wardrobe on the west wall
    const wx = this.H.hx0 + T + 0.3;
    b.box(0.6, 2.2, 2.2, 0xf2efe6, wx, y, -8.0, { r: 0.04 });
    b.box(0.02, 2.1, 0.02, 0xd8d0c0, wx + 0.31, y + 0.05, -8.0);
    for (const s of [-0.1, 0.1]) b.box(0.04, 0.35, 0.04, 0xd9b24a, wx + 0.32, y + 1.0, -8.0 + s);
    this.upper.push({ x0: x - 1.6, x1: x + 1.6, z0: this.H.hz0, z1: z0 + 2.2 });
    this.upper.push({ x0: this.H.hx0, x1: wx + 0.32, z0: -9.1, z1: -6.9 });
  }

  protected buildBathroom(b: Builder, _lamp: NightBuilder) {
    const y = this.H.storey;
    const x1 = this.H.hx1 - T;
    // a frosted screen with a way in at the back
    b.box(0.11, 0.32, 4.6, limestone, -16.2, y + 0.016, -6.52);
    const partition = new Builder();
    partition.box(0.11, 1.55, 4.6, 0xcabda8, -16.2, y + 0.336, -6.52);
    partition.box(0.065, 0.49, 4.53, 0xb3c9c1, -16.2, y + 1.89, -6.52);
    for (const z of [-8.79, -7.28, -5.77, -4.25]) partition.box(0.10, 0.54, 0.052, bronze, -16.2, y + 1.86, z);
    partition.box(0.12, 0.047, 4.62, bronze, -16.2, y + 2.38, -6.52);
    this.bathroomWall = this.add(this.groups.upper, partition)!;
    b.box(2.9, 0.02, 4.6, 0xdfe7ea, -14.7, y + 0.02, -6.52); // tiles
    // a bath along the east wall, a basin with a mirror, and a toilet
    b.lathe([[0.71,0.04], [0.91,0.16], [1,0.52], [0.99,0.57], [0.88,0.57], [0.77,0.18], [0.55,0.14], [0,0.14]], 0xf1ece1, x1 - 0.47, y, -5.4, { seg: 22, sx: 0.44, sz: 0.88 });
    b.box(0.04, 0.3, 0.04, 0xb9c1cc, x1 - 0.06, y + 0.58, -6.1);
    b.box(0.49, 0.51, 0.75, cedar, x1 - 0.25, y + 0.29, -7.4, { r: 0.03 });
    b.box(0.52, 0.06, 0.79, limestone, x1 - 0.26, y + 0.80, -7.4);
    b.lathe([[0.12,0], [0.185,0.09], [0.18,0.13], [0.155,0.13], [0.11,0.045], [0,0.035]], 0xf1ece1, x1 - 0.28, y + 0.86, -7.4, { seg: 14 });
    b.box(0.075, 1.48, 0.91, limestone, x1 - 0.031, y + 0.62, -7.4);
    b.cyl(0.33, 0.33, 0.045, bronze, x1 - 0.085, y + 1.60, -7.4, { seg: 22, rz: Math.PI / 2 });
    b.cyl(0.30, 0.30, 0.02, 0xb3cbc7, x1 - 0.116, y + 1.61, -7.4, { seg: 22, rz: Math.PI / 2 });
    ceramicToilet(b);
    M.plant(b.push(-15.5, y, -4.6), 0.7); b.pop();
    this.upper.push({ x0: -16.3, x1: -16.1, z0: -8.85, z1: -4.2 });
    this.upper.push({ x0: x1 - 0.9, x1, z0: -6.35, z1: -4.45 });
    this.upper.push({ x0: x1 - 0.91, x1, z0: -8.64, z1: -8.06 });
    this.upper.push({ x0: x1 - 0.55, x1, z0: -7.85, z1: -7.02 });
  }

  protected buildStudy(b: Builder, lamp: NightBuilder) {
    const y = this.H.storey;
    const x = -18.6, z = -10.35;
    // a desk facing the stairwell, a monitor, a chair, and books
    b.box(1.6, 0.05, 0.7, OAK, x, y + 0.74, z, { r: 0.02 });
    for (const s of [-1, 1]) b.box(0.05, 0.74, 0.62, DARK, x + s * 0.75, y, z);
    b.box(0.7, 0.42, 0.04, DARK, x, y + 0.9, z - 0.22);
    b.box(0.64, 0.36, 0.01, 0x3a6ea5, x, y + 0.93, z - 0.2);
    b.box(0.06, 0.12, 0.06, DARK, x, y + 0.79, z - 0.22);
    b.box(0.4, 0.02, 0.15, 0xe5e5e0, x, y + 0.8, z + 0.05);
    b.cyl(0.05, 0.05, 0.3, DARK, x + 0.6, y + 0.79, z - 0.15, { seg: 6 });
    b.box(0.25, 0.05, 0.12, DARK, x + 0.52, y + 1.06, z - 0.15, { ry: 0.5 });
    lamp.halo(x + 0.45, y + 1.0, z - 0.1, 0.36, 0xffd28a, 0.75);
    lamp.pool(x + 0.3, z, 0.9, 0xffcf92, { y: y + 0.8, strength: 0.25 });
    b.box(0.5, 0.06, 0.5, 0x39404d, x, y + 0.45, z + 0.65, { r: 0.04 });
    b.box(0.5, 0.55, 0.06, 0x39404d, x, y + 0.5, z + 0.9, { r: 0.03 });
    b.cyl(0.03, 0.03, 0.45, DARK, x, y, z + 0.65, { seg: 6 });
    for (let i = 0; i < 5; i++) {
      b.push(x, y + 0.04, z + 0.65, i * Math.PI * 2 / 5);
      b.box(0.055, 0.045, 0.25, DARK, 0, 0.045, 0.12);
      b.sphere(0.046, DARK, 0, 0.035, 0.25, { seg: 6 });
      b.pop();
    }
    // a bookcase between the bed and the stairs
    const bx = -21.4;
    b.box(1.08, 2.0, 0.06, OAK, bx, y, this.H.hz0 + T + 0.04);
    for (const s of [-0.57, 0.57]) b.box(0.06, 2, 0.35, cedar, bx + s, y, this.H.hz0 + T + 0.20);
    for (let row = 0; row <= 4; row++) b.box(1.08, 0.06, 0.34, cedar, bx, y + 0.06 + row * 0.46, this.H.hz0 + T + 0.20);
    const books = [0xaf6e57, 0x647c79, 0xd4b675, 0x75896a, 0x9b8380, 0xa6af9d];
    for (let r = 0; r < 4; r++) {
      for (let i = 0; i < 6; i++) b.box(0.12, 0.3 + (i % 3) * 0.04, 0.24, books[(i + r) % books.length], bx - 0.42 + i * 0.165, y + 0.12 + r * 0.46, this.H.hz0 + T + 0.2);
    }
    this.upper.push({ x0: x - 0.85, x1: x + 0.85, z0: z - 0.4, z1: z + 0.4 });
    this.upper.push({ x0: bx - 0.65, x1: bx + 0.65, z0: this.H.hz0, z1: this.H.hz0 + T + 0.4 });
  }

  /** The balcony over the porch, with a rail, two chairs and a little table. */
  protected buildBalcony(b: Builder, glass: Builder, lamp: NightBuilder) {
    const B = this.H.balcony;
    const y = this.H.storey;
    const z0 = this.H.hz1;
    const cx = (B.x0 + B.x1) / 2;
    const depth = B.z1 - z0, front = B.z1 - 0.075;
    b.box(B.x1 - B.x0, 0.19, depth, plaster, cx, y - 0.19, (z0 + B.z1) / 2);
    b.box(B.x1 - B.x0 - 0.08, 0.025, depth - 0.05, cedar, cx, y, (z0 + B.z1) / 2);
    for (const bx of [B.x0 + 0.13, B.x1 - 0.13]) b.box(0.13, y - 0.19, 0.13, bronze, bx, 0, front);
    // Narrow joints and low channels leave the view through laminated glass open.
    const span = (B.x1 - B.x0 - 0.14) / 4;
    for (let i = 0; i < 4; i++) {
      const x = B.x0 + 0.07 + span * (i + 0.5);
      glass.box(span - 0.035, 0.87, 0.029, 0xffffff, x, y + 0.11, front);
      b.box(span - 0.036, 0.018, 0.032, 0x92adaa, x, y + 0.98, front);
      for (const side of [-1, 1]) b.box(0.07, 0.17, 0.076, bronze, x + side * span * 0.32, y + 0.025, front);
    }
    for (const x of [B.x0 + 0.06, B.x1 - 0.06]) {
      glass.box(0.029, 0.87, depth - 0.13, 0xffffff, x, y + 0.11, (z0 + front) / 2);
      b.box(0.035, 0.018, depth - 0.13, 0x92adaa, x, y + 0.98, (z0 + front) / 2);
    }
    for (const side of [-1, 1]) {
      const x = cx + side * 2.25;
      loungeChair(b, x, y + 0.025, -3.17, -side * 0.65);
      this.upper.push({ x0: x - 0.40, x1: x + 0.40, z0: -3.55, z1: -2.81 });
    }
    b.cyl(0.26, 0.27, 0.047, limestone, cx + 1.48, y + 0.48, -3.19, { seg: 14 });
    b.cyl(0.09, 0.13, 0.46, bronze, cx + 1.48, y + 0.025, -3.19, { seg: 10 });
    lamp.halo(this.H.door - 0.8, y + 2.29, z0 + 0.04, 0.32, 0xffd2a1, 0.55);
    this.upper.push(
      { x0: B.x0 - 1, x1: B.x1 + 1, z0: B.z1 - 0.12, z1: B.z1 + 1 },
      { x0: B.x0 - 1, x1: B.x0 + 0.1, z0, z1: B.z1 + 1 },
      { x0: B.x1 - 0.1, x1: B.x1 + 1, z0, z1: B.z1 + 1 },
    );
  }

  protected buildGarden() {
    const H = this.H;
    const b = new Builder();
    // flower beds along the front fence either side of the gate
    for (const [x0, x1] of [[H.x0 + 0.6, H.gate[0] - 0.4], [H.gate[1] + 0.4, (this.has('garage') ? H.driveway.x0 : H.garage.x0) - 0.4]] as [number, number][]) {
      if (x1 - x0 < 0.5) continue;
      if (this.has('pool') && x1 < H.deck.x1 + 0.5) continue;
      gardenBorder(b.push((x0 + x1) / 2, 0, -0.85), x1 - x0, Math.abs(Math.round(x0 * 10)));
      b.pop();
      this.ground.push({ x0, x1, z0: -1.25, z1: -0.45 });
    }
    // hedges down the sides and along the back, trees in the back corners, a bench and a mailbox
    for (let z = H.z0 + 1; z < -1.4; z += 1.1) {
      if (!this.has('pool')) { M.bush(b.push(H.x0 + 0.6, 0, z), 0.9); b.pop(); }
    }
    M.tree(b.push(H.x0 + 1.4, 0, H.z0 + 1.4), 1.25, 0); b.pop();
    M.tree(b.push(H.hx1 + 0.9, 0, H.z0 + 1.0), 1.1, 3); b.pop();
    M.tree(b.push(H.hx0 - 1.2, 0, H.z0 + 1.2), 1.0, 2); b.pop();
    this.ground.push({ x0: H.x0 + 1.0, x1: H.x0 + 1.8, z0: H.z0 + 1.0, z1: H.z0 + 1.8 });
    // a bench on the lawn facing the street
    const bx = -25.0, bz = -2.9;
    b.box(1.6, 0.06, 0.45, OAK, bx, 0.42, bz);
    b.box(1.6, 0.4, 0.06, OAK, bx, 0.5, bz - 0.22);
    for (const s of [-0.7, 0.7]) b.box(0.06, 0.42, 0.42, DARK, bx + s, 0, bz);
    this.ground.push({ x0: bx - 1.06, x1: bx + 1.06, z0: bz - 0.39, z1: bz + 0.25 });
    // A rose trellis frames the bench without covering the entrance or the walking path.
    for (const side of [-1, 1]) {
      const x = bx + side * 0.98;
      b.box(0.10, 1.70, 0.11, OAK, x, 0, bz - 0.29);
      for (let i = 0; i < 5; i++) {
        const px = x + side * Math.sin(i * 1.7) * 0.11;
        b.sphere(0.16, i % 2 ? 0x639859 : 0x47764e, px, 0.30 + 0.30 * i, bz - 0.28, { seg: 6, sy: 1.3 });
        if (i % 2) b.sphere(0.068, 0xea9e9c, px + side * 0.09, 0.37 + 0.30 * i, bz - 0.16, { seg: 6 });
      }
    }
    b.box(2.20, 0.10, 0.14, OAK, bx, 1.64, bz - 0.29);
    for (const x of [-0.72, -0.36, 0, 0.36, 0.72]) b.box(0.065, 0.06, 0.45, OAK, bx + x, 1.75, bz - 0.29);
    // A parcel letterbox beside the garden gate.
    const post = H.gate[1] + 0.30;
    b.box(0.43, 1.02, 0.32, limestone, post, 0.035, -0.28);
    b.box(0.37, 0.30, 0.046, bronze, post, 0.70, -0.105);
    b.box(0.27, 0.024, 0.042, 0x202625, post, 0.90, -0.074);
    // stepping stones round to the side
    for (let i = 0; i < 4; i++) b.cyl(0.28, 0.28, 0.03, STONE, H.door - 1.4 - i * 0.75, 0.01, -2.7 + (i % 2) * 0.2, { seg: 10 });
    this.add(this.groups.always, b);
  }

  private buildPool() {
    const H = this.H;
    const D = H.deck;
    const W = H.water;
    const b = new Builder();
    // a stone deck round the pool, the water set in it, and a tiled edge
    const dcx = (D.x0 + D.x1) / 2, dcz = (D.z0 + D.z1) / 2;
    b.box(D.x1 - D.x0, 0.1, D.z1 - D.z0, 0xe8e1d2, dcx, 0, dcz);
    // The coping is slightly higher than the water. Its joints follow the deck perimeter.
    for (const z of [W.z0 - 0.11, W.z1 + 0.11]) {
      const length = (W.x1 - W.x0 + 0.44) / 8;
      for (let i = 0; i < 8; i++) b.box(length - 0.017, 0.105, 0.22, limestone, W.x0 - 0.22 + length * (i + 0.5), 0.10, z);
    }
    for (const x of [W.x0 - 0.11, W.x1 + 0.11]) {
      const length = (W.z1 - W.z0) / 5;
      for (let i = 0; i < 5; i++) b.box(0.22, 0.105, length - 0.017, limestone, x, 0.10, W.z0 + length * (i + 0.5));
    }
    this.groups.always.add(poolSurface());
    // Two bent tubes turn back into the water, joined by the ladder's top rung.
    for (const dx of [-0.24, 0.24]) {
      const path = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.20, 0.18), new THREE.Vector3(0, 0.75, 0.16),
        new THREE.Vector3(0, 0.80, -0.05), new THREE.Vector3(0, 0.66, -0.23), new THREE.Vector3(0, 0.11, -0.23),
      ]);
      b.custom(new THREE.TubeGeometry(path, 10, 0.029, 6, false), 0xbbc7c0, W.x1 - 0.62 + dx, 0, W.z1);
    }
    b.box(0.48, 0.035, 0.07, 0xafbdb5, W.x1 - 0.62, 0.25, W.z1 - 0.23);
    // sun loungers along the front, and a parasol
    for (const lx of [-35.6, -33.6, -31.6]) {
      b.box(0.7, 0.28, 1.8, TRIM, lx, 0.1, -4.6, { r: 0.05 });
      b.box(0.62, 0.08, 1.2, 0xb9b39b, lx, 0.38, -4.35, { r: 0.04 });
      b.box(0.62, 0.08, 0.6, 0xb9b39b, lx, 0.5, -5.25, { rx: 0.55, r: 0.04 });
    }
    b.cyl(0.04, 0.04, 2.0, 0xe5e5e0, -29.3, 0.1, -4.3, { seg: 6 });
    b.cone(0.95, 0.35, 0xc4906e, -29.3, 1.85, -4.3, { seg: 8 });
    b.cyl(0.32, 0.32, 0.04, TRIM, -29.3, 0.72, -4.3, { seg: 10 });
    // a little pool house at the back
    b.box(2.6, 2.2, 1.6, plaster, -33.0, 0.1, -13.4);
    b.box(3.0, 0.15, 2.03, cedar, -33.0, 2.30, -13.30);
    b.box(3.08, 0.10, 2.07, plaster, -33.0, 2.45, -13.30);
    b.box(1.95, 1.91, 0.055, bronze, -33.0, 0.12, -12.57);
    for (let i = 0; i < 7; i++) b.box(0.12, 1.84, 0.065, cedar, -33.85 + i * 0.16, 0.14, -12.52);
    b.box(0.73, 1.77, 0.028, 0x83a6a0, -32.50, 0.19, -12.53);
    this.ground.push({ x0: -36.0, x1: -31.2, z0: -5.5, z1: -3.7 });
    this.ground.push({ x0: -34.4, x1: -31.6, z0: H.z0, z1: -12.5 });
    const m = this.add(this.groups.always, b)!;
    m.receiveShadow = true;
  }

  /** Lanterns along the path and the fence, and strings of lights over the lawn. */
  protected buildLights() {
    const H = this.H;
    const b = new Builder();
    const night = new NightBuilder();
    for (const z of [-1.1, -2.8]) {
      for (const x of [H.door - 1.0, H.door + 1.0]) {
        b.box(0.08, 0.7, 0.08, DARK, x, 0, z);
        b.box(0.2, 0.24, 0.2, 0xfff1c4, x, 0.7, z, { r: 0.04 });
        b.box(0.24, 0.05, 0.24, DARK, x, 0.94, z);
        night.fixture(x, 0.82, z, 0.45, 0xffd28a, 3.5, 0.50);
      }
    }
    // strings of bulbs from the house to posts over the lawn
    const posts: [number, number][] = [[-28.2, -1.2], [-28.2, -9.5]];
    if (!this.has('ground')) posts.push([H.hx0, -4.0], [H.hx0, -10.5]);
    for (const [px, pz] of posts) b.box(0.1, 2.6, 0.1, DARK, px, 0, pz);
    const strings: [number, number, number, number][] = [[-28.2, -1.2, H.hx0, -4.0], [-28.2, -9.5, H.hx0, -10.5], [-28.2, -1.2, -28.2, -9.5]];
    for (const [x0, z0, x1, z1] of strings) {
      const n = Math.max(3, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.7));
      const wire = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(x0, 2.60, z0), new THREE.Vector3((x0 + x1) / 2, 1.90, (z0 + z1) / 2), new THREE.Vector3(x1, 2.60, z1),
      );
      b.custom(new THREE.TubeGeometry(wire, n, 0.014, 4, false), bronze, 0, 0, 0);
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const { x, y: wireY, z } = wire.getPoint(t);
        const y = wireY - 0.065;
        b.sphere(0.06, 0xfff1c4, x, y, z, { seg: 6 });
        night.fixture(x, y, z, 0.32, 0xffd99a, 3.5, 0.13);
      }
    }
    this.add(this.groups.always, b);
    this.groups.always.add(night.build());
  }

  dispose() {
    disposeObject(this.root);
    this.root.removeFromParent();
  }
}
