import * as THREE from 'three';
import { ECON } from '../config/economy';
import { HOME, HOME_COMFORT_MAX, HOME_PIECES, type HomePiece } from '../config/home';
import type { AudioSystem } from '../core/audio';
import type { SaveData } from '../core/state';
import { Builder, disposeObject, MAT } from '../gfx/builder';
import type { Particles } from '../gfx/fx';
import type { Flights } from '../gfx/items';
import { PadLabel, signMesh } from '../gfx/labels';
import * as M from '../gfx/models';
import { NightBuilder } from '../gfx/night';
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
  flights: Flights;
  particles: Particles;
  audio: AudioSystem;
  toast(text: string, kind?: string): void;
  /** A piece was just built: prices, collision and the save need to catch up. */
  onBuilt(piece: HomePiece): void;
}

/** Where the player is: on the ground (or the ground floor), on the stairs, or upstairs. */
export type HomeLevel = 'ground' | 'stairs' | 'upper';

interface HomePad { piece: HomePiece; x: number; z: number; mesh: THREE.Mesh; label: PadLabel; dwell: number; flyT: number; frac: number }

const WALL = 0xf3e7d3;
const WALL_IN = 0xfbf5ea;
const PLINTH = 0xb9a58a;
const TRIM = 0xffffff;
const ROOF = 0x4f5b70;
const ROOF_D = 0x434d60;
const DOOR = 0x2f7d6d;
const GLASS = 0x9fcfe4;
const WOOD = 0xd2a26e;
const WOOD_D = 0xb8875a;
const OAK = 0x9b6a43;
const DARK = 0x2b3140;
const FABRIC = 0x5f7fa6;
const CUSHION = 0xe9d8b8;
const STONE = 0xd8d2c4;
const T = 0.22; // wall thickness

interface Opening { c: number; w: number; y: number; h: number; kind: 'window' | 'door' | 'glassdoor' }

const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export class Home {
  level: HomeLevel = 'ground';
  /** Obstacles for each place the player can be. `ground` is added to the street's. */
  readonly ground: AABB[] = [];
  readonly stairs: AABB[] = [];
  readonly upper: AABB[] = [];
  /** Bumped whenever the obstacles change, so the game can rebuild its list. */
  version = 0;

  private root = new THREE.Group();
  private groups = {
    always: new THREE.Group(),
    groundCut: new THREE.Group(),
    groundStub: new THREE.Group(),
    flatRoof: new THREE.Group(),
    upper: new THREE.Group(),
    upperCut: new THREE.Group(),
    upperStub: new THREE.Group(),
    roof: new THREE.Group(),
  };
  private glowGround: THREE.Mesh | null = null;
  private glowUpper: THREE.Mesh | null = null;
  private pads: HomePad[] = [];
  private view = '';
  private lit = false;

  constructor(private ctx: HomeCtx) {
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

  /** Is the player inside the house (or up on its balcony)? */
  inside(): boolean {
    const pl = this.ctx.player;
    if (this.level !== 'ground') return true;
    return this.has('ground') && pl.x > HOME.hx0 && pl.x < HOME.hx1 && pl.z > HOME.hz0 && pl.z < HOME.hz1;
  }

  /** Back to the ground, for a jump across the map. */
  leave() {
    this.level = 'ground';
    this.ctx.player.y = 0;
  }

  /** Where to save the player: where they stand, or the foot of the stairs if they are above the ground. */
  restPosition(): { x: number; z: number } {
    const pl = this.ctx.player;
    if (this.level === 'ground') return { x: pl.x, z: pl.z };
    return { x: HOME.stairs.x0 - 0.7, z: (HOME.stairs.z0 + HOME.stairs.z1) / 2 };
  }

  // ---- every frame ----------------------------------------------------------------------------

  /** After the player has moved: climb the stairs, pay into pads, and show what can be seen. */
  update(dt: number, time: number, night: number, replica = false) {
    this.climb();
    if (!replica) this.updatePads(dt, time);
    this.updateView();
    const lit = night > 0.35;
    if (lit !== this.lit) {
      this.lit = lit;
      if (this.glowGround) this.glowGround.visible = lit;
      if (this.glowUpper) this.glowUpper.visible = lit;
    }
  }

  /** The obstacles for where the player is now. */
  obstacles(): AABB[] {
    return this.level === 'stairs' ? this.stairs : this.level === 'upper' ? this.upper : this.ground;
  }

  private climb() {
    const pl = this.ctx.player;
    const s = HOME.stairs;
    const inBand = pl.z > s.z0 && pl.z < s.z1 && pl.x >= s.x0 && pl.x <= s.x1;
    if (this.level === 'ground') {
      if (inBand && this.has('upper')) this.level = 'stairs';
    } else if (this.level === 'upper') {
      if (inBand) this.level = 'stairs';
    } else if (pl.x < s.x0 - 0.02) this.level = 'ground';
    else if (pl.x > s.x1 + 0.02) this.level = 'upper';
    if (this.level === 'stairs') pl.y = HOME.storey * Math.max(0, Math.min(1, (pl.x - s.x0) / (s.x1 - s.x0)));
    else pl.y = this.level === 'upper' ? HOME.storey : 0;
  }

  private updateView() {
    const inside = this.inside();
    const up = this.ctx.player.y > HOME.storey * 0.6;
    const view = !inside ? 'out' : up ? 'up' : 'down';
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
    if (this.glowUpper) this.glowUpper.visible = this.lit && view !== 'down';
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
      const label = new PadLabel(piece.label, piece.cost);
      const mat = new THREE.MeshBasicMaterial({ map: label.texture, transparent: true, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(piece.pad[0], piece.floor * HOME.storey + 0.07, piece.pad[1]);
      mesh.renderOrder = 2;
      (piece.floor === 1 ? this.groups.upper : this.groups.always).add(mesh);
      label.draw(this.ctx.save.home.paid[piece.id] ?? 0);
      this.pads.push({ piece, x: piece.pad[0], z: piece.pad[1], mesh, label, dwell: 0, flyT: 0, frac: 0 });
    }
  }

  private updatePads(dt: number, time: number) {
    const save = this.ctx.save;
    const paidMap = save.home.paid;
    const onFloor = this.level === 'upper' ? 1 : this.level === 'ground' ? 0 : -1;
    for (const pad of this.pads) {
      const s = 1 + Math.sin(time * 4 + pad.x) * 0.03;
      pad.mesh.scale.set(s, s, 1);
      const near = (p: Player) => Math.abs(p.x - pad.x) < 0.95 && Math.abs(p.z - pad.z) < 0.95;
      const pl = onFloor === pad.piece.floor && near(this.ctx.player) ? this.ctx.player
        : this.ctx.friends?.().find(p => near(p) && Math.abs(p.y - pad.piece.floor * HOME.storey) < 0.2);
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
            v2.set(pad.x + rand(-0.4, 0.4), pad.piece.floor * HOME.storey + 0.1, pad.z + rand(-0.4, 0.4));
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
    const [x, z] = piece.pad;
    const y = piece.floor * HOME.storey;
    for (let i = 0; i < 3; i++) {
      this.ctx.particles.burst(x + rand(-1.5, 1.5), y + 1.6, z + rand(-1.5, 1.5), [0xffc93c, 0xff6b6b, 0x57c785, 0x4c8df6, 0xffffff, 0xa97bf0], 22, 3.4, 0.13);
    }
    this.ctx.audio.build();
    this.ctx.stage.addShake(piece.id === 'ground' || piece.id === 'upper' ? 0.35 : 0.12);
    const c = this.comfort();
    const extra = piece.comfort > 0 ? ` · Home comfort: all income +${c}%` : '';
    this.ctx.toast(`${piece.done}${extra}`, 'gold');
    this.ctx.onBuilt(piece);
  }

  // ---- building the scene -----------------------------------------------------------------------

  private rebuild() {
    for (const g of Object.values(this.groups)) {
      for (const c of [...g.children]) { disposeObject(c); c.removeFromParent(); }
    }
    this.glowGround = null;
    this.glowUpper = null;
    this.ground.length = 0;
    this.stairs.length = 0;
    this.upper.length = 0;
    this.buildPlot();
    if (this.has('plot')) {
      if (this.has('garden')) this.buildGarden();
      if (this.has('pool')) this.buildPool();
      if (this.has('garage')) this.buildGarage();
      if (this.has('lights')) this.buildLights();
      if (this.has('ground')) this.buildGroundFloor();
      else this.buildFootprint();
      if (this.has('upper')) this.buildUpperFloor();
    }
    this.refreshPads();
    this.view = '';
    this.lit = false;
    this.version++;
  }

  private add(group: THREE.Group, b: Builder, shadows = true) {
    if (b.empty) return null;
    const m = b.mesh(MAT.solid, shadows);
    group.add(m);
    return m;
  }

  private addGlow(group: THREE.Group, b: Builder) {
    if (b.empty) return null;
    const m = b.mesh(MAT.glow, false);
    m.visible = false;
    group.add(m);
    return m;
  }

  /** The plot: its lawn and fence, and a sale board until it is bought. */
  private buildPlot() {
    const b = new Builder();
    const H = HOME;
    const owned = this.has('plot');
    const cx = (H.x0 + H.x1) / 2;
    const w = H.x1 - H.x0;
    b.box(w, 0.03, -H.z0, owned ? 0x86cb73 : 0x9fcf86, cx, 0, H.z0 / 2);
    this.add(this.groups.always, b, false);
    // the front fence, with a gate onto the path once the plot is the player's
    const gaps: [number, number][] = owned ? [H.gate] : [];
    if (this.has('garage')) gaps.push([H.garage.x0 + 0.2, H.garage.x1 - 0.2]);
    gaps.sort((a, bb) => a[0] - bb[0]);
    let x = H.x0;
    for (const [g0, g1] of [...gaps, [H.x1, H.x1] as [number, number]]) {
      if (g0 - x > 0.2) {
        M.fence(b.push((x + g0) / 2, 0, -0.2), g0 - x, TRIM); b.pop();
        this.ground.push({ x0: x, x1: g0, z0: -0.45, z1: -0.02 });
      }
      x = g1;
    }
    if (owned) for (const gx of H.gate) b.box(0.24, 1.1, 0.24, TRIM, gx, 0, -0.2, { r: 0.04 });
    // the sides and the back
    for (const sx of [H.x0, H.x1]) {
      M.fence(b.push(sx, 0, H.z0 / 2, Math.PI / 2), -H.z0, TRIM); b.pop();
      this.ground.push({ x0: sx - 0.2, x1: sx + 0.2, z0: H.z0, z1: 0 });
    }
    M.fence(b.push(cx, 0, H.z0), w, TRIM); b.pop();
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
      for (let z = -0.8; z > H.hz1 - 0.2; z -= 0.72) p.box(1.5, 0.04, 0.56, STONE, H.door, 0.01, z, { r: 0.08 });
      this.add(this.groups.always, p, false)!.receiveShadow = true;
    }
  }

  /** Before the house goes up: its outline pegged out on the lawn. */
  private buildFootprint() {
    const b = new Builder();
    const H = HOME;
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
  private wall(b: Builder, glow: Builder, axis: 'x' | 'z', at: number, a0: number, a1: number, y: number, h: number, openings: Opening[], out: 1 | -1) {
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
      plate(o.c, o.w + 0.16, fy + o.h, 0.08, T + 0.06, 0, TRIM);
      // (the jambs lap a centimetre into the opening, so they never share a face with the wall's cut end)
      for (const e of [l - 0.03, r + 0.03]) plate(e, 0.08, fy, o.h, T + 0.06, 0, TRIM);
      if (o.kind === 'door') {
        plate(o.c, o.w - 0.04, fy, o.h - 0.02, 0.08, 0.03, DOOR);
        plate(o.c + o.w * 0.32, 0.06, fy + 0.95, 0.06, 0.16, 0.06, 0xd9b24a); // handle
        plate(o.c, o.w * 0.5, fy + o.h - 0.75, 0.4, 0.1, 0.035, GLASS);
      } else {
        plate(o.c, o.w, fy, o.h, 0.04, 0, GLASS);
        plate(o.c, o.w, fy, o.h, 0.02, 0.02, 0xfff2c8, glow);
        if (o.kind === 'window') {
          plate(o.c, 0.05, fy, o.h, 0.08, 0, TRIM); // glazing bar
          plate(o.c, o.w + 0.24, fy - 0.07, 0.08, T + 0.2, 0.06, TRIM); // sill, a touch proud of the wall below
        } else plate(o.c, 0.05, fy, o.h, 0.08, 0, TRIM);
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
  private buildGroundFloor() {
    const H = HOME;
    const always = new Builder();
    const cut = new Builder();
    const stub = new Builder();
    const glow = new Builder();
    const lamp = new NightBuilder();
    const hx0 = H.hx0, hx1 = H.hx1, hz0 = H.hz0, hz1 = H.hz1;
    const cx = (hx0 + hx1) / 2;
    const h = H.storey;
    // plinth and floorboards
    always.box(hx1 - hx0 + 0.16, 0.12, hz1 - hz0 + 0.16, PLINTH, cx, -0.1, (hz0 + hz1) / 2);
    always.box(hx1 - hx0 - 2 * T, 0.05, hz1 - hz0 - 2 * T, WOOD, cx, 0.0, (hz0 + hz1) / 2);
    for (let x = hx0 + T + 0.5; x < hx1 - T; x += 0.5) always.box(0.02, 0.005, hz1 - hz0 - 2 * T, WOOD_D, x, 0.05, (hz0 + hz1) / 2);
    // back wall stays; the front and the sides go when the player is inside
    this.wall(always, glow, 'x', hz0 + T / 2, hx0, hx1, 0, h, [{ c: -22.2, w: 1.4, y: 0.95, h: 1.3, kind: 'window' }], -1);
    const door: Opening = { c: H.door, w: 1.2, y: 0, h: 2.2, kind: 'door' };
    this.wall(cut, glow, 'x', hz1 - T / 2, hx0, hx1, 0, h, [
      { c: -24.5, w: 2.2, y: 0.9, h: 1.4, kind: 'window' }, door, { c: -16, w: 1.8, y: 0.9, h: 1.4, kind: 'window' },
    ], 1);
    this.wall(cut, glow, 'z', hx0 + T / 2, hz0 + T, hz1 - T, 0, h, [{ c: -8.5, w: 2.0, y: 0.9, h: 1.4, kind: 'window' }], -1);
    this.wall(cut, glow, 'z', hx1 - T / 2, hz0 + T, hz1 - T, 0, h, [{ c: -6.2, w: 1.4, y: 1.05, h: 1.1, kind: 'window' }], 1);
    this.stub(stub, 'x', hz1 - T / 2, hx0, hx1, 0, [[H.door - 0.6, H.door + 0.6]]);
    this.stub(stub, 'z', hx0 + T / 2, hz0 + T, hz1 - T, 0);
    this.stub(stub, 'z', hx1 - T / 2, hz0 + T, hz1 - T, 0);
    // porch: a canopy over the door on brackets, a step and a doormat
    cut.box(2.2, 0.12, 1.1, TRIM, H.door, 2.55, hz1 + 0.5);
    for (const s of [-1, 1]) cut.box(0.08, 0.5, 0.08, TRIM, H.door + s * 0.95, 2.1, hz1 + 0.12, { rx: -0.6 });
    always.box(1.8, 0.1, 0.8, STONE, H.door, 0, hz1 + 0.4);
    always.box(1.0, 0.02, 0.6, 0x8a5c36, H.door, 0.05, hz1 - 0.55);
    always.box(0.3, 0.3, 0.06, 0xd9b24a, H.door + 1.0, 1.6, hz1 + 0.04); // house number
    lamp.halo(H.door, 2.4, hz1 + 0.55, 0.5, 0xffd28a, 0.75);
    lamp.pool(H.door, hz1 + 0.6, 1.2, 0xffcf92, { strength: 0.35 });
    // a planter each side of the door
    for (const s of [-1, 1]) { M.plant(always.push(H.door + s * 1.25, 0, hz1 + 0.45), 0.9); always.pop(); }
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
      r.box(hx1 - hx0 + 0.3, 0.25, hz1 - hz0 + 0.3, 0xe9e2d6, cx, h, (hz0 + hz1) / 2);
      r.box(hx1 - hx0 + 0.4, 0.3, 0.2, TRIM, cx, h + 0.25, hz1 + 0.05);
      r.box(hx1 - hx0 + 0.4, 0.3, 0.2, TRIM, cx, h + 0.25, hz0 - 0.05);
      for (const x of [hx0 - 0.05, hx1 + 0.05]) r.box(0.2, 0.3, hz1 - hz0 + 0.4, TRIM, x, h + 0.25, (hz0 + hz1) / 2);
      this.add(this.groups.flatRoof, r);
    }
    if (this.has('stairs')) this.buildStairs(always);
    if (this.has('living')) this.buildLiving(always, lamp);
    if (this.has('kitchen')) this.buildKitchen(always, lamp);
    if (this.has('dining')) this.buildDining(always, lamp);
    this.add(this.groups.always, always)!.receiveShadow = true;
    this.add(this.groups.groundCut, cut);
    this.add(this.groups.groundStub, stub);
    this.glowGround = this.addGlow(this.groups.always, glow);
    this.groups.always.add(lamp.build());
  }

  /** The stairs up the back wall, and a cupboard under the landing. */
  private buildStairs(b: Builder) {
    const s = HOME.stairs;
    const n = 14;
    const run = (s.x1 - s.x0) / n;
    const rise = HOME.storey / n;
    const zc = (s.z0 + s.z1) / 2;
    const w = s.z1 - s.z0;
    for (let i = 0; i < n; i++) {
      const x = s.x0 + run * (i + 0.5);
      b.box(run, rise * (i + 1) - 0.04, w, WOOD_D, x, 0, zc);
      b.box(run + 0.02, 0.05, w + 0.02, OAK, x, rise * (i + 1) - 0.05, zc); // tread
    }
    // the handrail on the open side
    const len = Math.hypot(s.x1 - s.x0, HOME.storey);
    const ang = Math.atan2(HOME.storey, s.x1 - s.x0);
    b.box(len, 0.07, 0.07, OAK, (s.x0 + s.x1) / 2, HOME.storey / 2 + 0.9, s.z1 - 0.03, { rz: ang });
    for (let i = 1; i < n; i += 2) {
      const x = s.x0 + run * (i + 0.5);
      b.box(0.05, 0.92, 0.05, TRIM, x, rise * (i + 1), s.z1 - 0.03);
    }
    b.box(0.1, 1.1, 0.1, OAK, s.x0 + 0.05, 0, s.z1 - 0.03, { r: 0.02 }); // newel post
    // the cupboard under the landing
    b.box(HOME.hx1 - T - s.x1, HOME.storey - 0.2, w, WALL_IN, (HOME.hx1 - T + s.x1) / 2, 0, zc);
    b.box(0.7, 1.9, 0.04, 0xe7dccb, (HOME.hx1 - T + s.x1) / 2, 0.05, s.z1 + 0.01);
    // walking: the side of the stairs is railed off below; the stairs are closed until there is an upper floor
    if (this.has('upper')) {
      this.ground.push({ x0: s.x0 + 0.5, x1: s.x1, z0: s.z1, z1: s.z1 + 0.12 });
      this.ground.push({ x0: s.x1, x1: HOME.hx1, z0: s.z0, z1: s.z1 + 0.12 });
    } else {
      this.ground.push({ x0: s.x0, x1: HOME.hx1, z0: s.z0, z1: s.z1 + 0.12 });
      b.box(0.06, 0.9, 0.06, 0xc9a227, s.x0 - 0.1, 0, s.z0 + 0.1);
      b.box(0.06, 0.9, 0.06, 0xc9a227, s.x0 - 0.1, 0, s.z1 - 0.1);
      b.box(0.04, 0.06, w - 0.2, 0xb3261e, s.x0 - 0.1, 0.78, zc); // a rope across until upstairs is built
    }
    this.stairs.push({ x0: s.x0 - 2, x1: s.x1 + 2, z0: s.z0 - 0.4, z1: s.z0 });
    this.stairs.push({ x0: s.x0 - 0.1, x1: s.x1 + 0.1, z0: s.z1, z1: s.z1 + 0.3 });
  }

  private buildLiving(b: Builder, lamp: NightBuilder) {
    const z0 = HOME.hz0 + T;
    // a rug, the TV on the back wall over a low cabinet, the sofa facing it, a coffee table
    b.box(3.4, 0.02, 2.6, 0xc9b59a, -24.5, 0.05, -10.4, { r: 0.05 });
    b.box(3.0, 0.02, 2.2, 0xe4d6bf, -24.5, 0.06, -10.4);
    b.box(2.2, 0.5, 0.45, OAK, -24.5, 0, z0 + 0.25, { r: 0.04 });
    b.box(2.0, 1.1, 0.07, DARK, -24.5, 1.05, z0 + 0.05, { r: 0.03 });
    b.box(1.86, 0.96, 0.02, 0x3a6ea5, -24.5, 1.12, z0 + 0.1);
    // sofa
    b.box(2.5, 0.42, 0.95, FABRIC, -24.5, 0.05, -9.25, { r: 0.08 });
    b.box(2.5, 0.55, 0.25, FABRIC, -24.5, 0.42, -8.9, { r: 0.08 });
    for (const s of [-1, 1]) b.box(0.25, 0.65, 0.95, FABRIC, -24.5 + s * 1.25, 0.05, -9.25, { r: 0.08 });
    for (const s of [-0.6, 0.6]) b.box(1.1, 0.14, 0.8, CUSHION, -24.5 + s, 0.47, -9.3, { r: 0.06 });
    // coffee table
    b.box(1.3, 0.06, 0.7, OAK, -24.5, 0.4, -10.7, { r: 0.03 });
    for (const [dx, dz] of [[-0.55, -0.28], [0.55, -0.28], [-0.55, 0.28], [0.55, 0.28]]) b.box(0.06, 0.4, 0.06, DARK, -24.5 + dx, 0, -10.7 + dz);
    b.cyl(0.1, 0.08, 0.14, 0xf2706a, -24.2, 0.46, -10.7, { seg: 8 });
    // armchair, floor lamp and a plant
    b.box(0.95, 0.42, 0.95, 0xd9845a, -26.15, 0.05, -10.2, { r: 0.08 });
    b.box(0.25, 0.6, 0.95, 0xd9845a, -26.5, 0.42, -10.2, { r: 0.08 });
    b.cyl(0.18, 0.2, 0.04, DARK, -26.3, 0, -12.2, { seg: 10 });
    b.cyl(0.025, 0.025, 1.45, DARK, -26.3, 0, -12.2, { seg: 6 });
    b.cyl(0.18, 0.28, 0.34, 0xfff1d0, -26.3, 1.4, -12.2, { seg: 12 });
    lamp.halo(-26.3, 1.55, -12.2, 0.55, 0xffd28a, 0.8);
    lamp.pool(-26.0, -11.8, 1.6, 0xffcf92, { strength: 0.3 });
    M.plant(b.push(-22.9, 0, -12.35), 1.2); b.pop();
    this.ground.push({ x0: -25.85, x1: -23.15, z0: -9.75, z1: -8.75 });
    this.ground.push({ x0: -25.2, x1: -23.8, z0: -11.1, z1: -10.3 });
    this.ground.push({ x0: -25.65, x1: -23.35, z0: HOME.hz0, z1: HOME.hz0 + T + 0.5 });
    this.ground.push({ x0: -26.8, x1: -25.65, z0: -10.7, z1: -9.7 });
  }

  private buildKitchen(b: Builder, lamp: NightBuilder) {
    const x1 = HOME.hx1 - T;
    const cx = x1 - 0.33;
    // a run of units along the east wall, with a hob, a sink, wall cupboards and a tall fridge
    b.box(0.66, 0.86, 5.4, 0xf7f7f4, cx, 0, -7.75);
    b.box(0.7, 0.06, 5.44, 0x5f6b7a, cx - 0.02, 0.86, -7.75);
    for (let z = -10.2; z < -5.2; z += 0.6) b.box(0.02, 0.7, 0.56, 0xe5e5e0, x1 - 0.67, 0.08, z + 0.28);
    b.box(0.5, 0.02, 0.6, DARK, cx, 0.92, -8.3); // hob
    for (const dz of [-0.15, 0.15]) for (const dx of [-0.12, 0.12]) b.cyl(0.08, 0.08, 0.01, 0x8a929e, cx + dx, 0.94, -8.3 + dz, { seg: 10 });
    b.box(0.45, 0.04, 0.6, 0xb9c1cc, cx, 0.9, -6.2); // sink
    b.box(0.05, 0.3, 0.05, 0xb9c1cc, x1 - 0.12, 0.92, -6.2);
    b.box(0.2, 0.04, 0.04, 0xb9c1cc, x1 - 0.22, 1.2, -6.2);
    b.box(0.38, 0.7, 2.2, 0xf7f7f4, x1 - 0.19, 1.7, -9.0); // wall cupboards
    b.box(0.5, 0.12, 0.7, 0x9aa4b0, cx, 1.7, -8.3); // cooker hood
    b.box(0.75, 2.05, 0.75, 0xe3e7ec, x1 - 0.38, 0, -11.0, { r: 0.05 }); // fridge
    b.box(0.03, 0.6, 0.04, 0x9aa4b0, x1 - 0.77, 1.1, -10.75);
    b.cyl(0.13, 0.11, 0.12, 0xf2b134, cx, 0.89, -7.2, { seg: 8 }); // a fruit bowl
    lamp.pool(cx - 0.3, -7.6, 1.5, 0xffe2b0, { strength: 0.22 });
    this.ground.push({ x0: x1 - 0.7, x1, z0: -11.4, z1: -5.0 });
  }

  private buildDining(b: Builder, lamp: NightBuilder) {
    const x = -18.0, z = -7.6;
    b.box(1.9, 0.06, 1.05, OAK, x, 0.74, z, { r: 0.03 });
    for (const [dx, dz] of [[-0.85, -0.42], [0.85, -0.42], [-0.85, 0.42], [0.85, 0.42]]) b.box(0.07, 0.74, 0.07, OAK, x + dx, 0, z + dz);
    for (const s of [-1, 1]) {
      for (const dx of [-0.45, 0.45]) {
        b.box(0.44, 0.05, 0.44, 0xf2efe6, x + dx, 0.45, z + s * 0.78);
        b.box(0.44, 0.5, 0.05, 0xf2efe6, x + dx, 0.5, z + s * 0.98);
        for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) b.box(0.04, 0.45, 0.04, OAK, x + dx + lx, 0, z + s * 0.78 + lz);
      }
    }
    b.cyl(0.3, 0.3, 0.02, 0xffffff, x - 0.45, 0.8, z, { seg: 12 });
    b.cyl(0.3, 0.3, 0.02, 0xffffff, x + 0.45, 0.8, z, { seg: 12 });
    b.cyl(0.06, 0.06, 0.25, 0x57c785, x, 0.8, z, { seg: 8 }); // a vase
    b.sphere(0.12, 0xf2706a, x, 1.12, z, { seg: 8 });
    // a pendant over the table
    b.cyl(0.01, 0.01, 0.75, DARK, x, 2.25, z, { seg: 4 });
    b.cone(0.32, 0.26, 0x2f7d6d, x, 2.0, z, { seg: 14 });
    lamp.halo(x, 1.98, z, 0.6, 0xffd28a, 0.8);
    lamp.pool(x, z, 1.7, 0xffcf92, { strength: 0.32 });
    this.ground.push({ x0: x - 1.0, x1: x + 1.0, z0: z - 1.05, z1: z + 1.05 });
  }

  /** The first floor: floorboards over the ground floor, walls, the gable roof, and the rooms. */
  private buildUpperFloor() {
    const H = HOME;
    const up = new Builder();
    const cut = new Builder();
    const stub = new Builder();
    const glow = new Builder();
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
    this.wall(up, glow, 'x', hz0 + T / 2, hx0, hx1, y, h, [{ c: -21.6, w: 1.2, y: 0.95, h: 1.2, kind: 'window' }], -1);
    const balconyOpen = this.has('balcony');
    this.wall(cut, glow, 'x', hz1 - T / 2, hx0, hx1, y, h, [
      { c: -24.5, w: 2.0, y: 0.85, h: 1.35, kind: 'window' },
      { c: H.door, w: 1.2, y: 0, h: 2.2, kind: 'glassdoor' },
      { c: -16, w: 1.6, y: 0.85, h: 1.35, kind: 'window' },
    ], 1);
    this.wall(cut, glow, 'z', hx0 + T / 2, hz0 + T, hz1 - T, y, h, [{ c: -8.5, w: 1.6, y: 0.9, h: 1.3, kind: 'window' }], -1);
    this.wall(cut, glow, 'z', hx1 - T / 2, hz0 + T, hz1 - T, y, h, [{ c: -6.4, w: 0.9, y: 1.4, h: 0.7, kind: 'window' }], 1);
    this.stub(stub, 'x', hz1 - T / 2, hx0, hx1, y, [[H.door - 0.6, H.door + 0.6]]);
    this.stub(stub, 'z', hx0 + T / 2, hz0 + T, hz1 - T, y);
    this.stub(stub, 'z', hx1 - T / 2, hz0 + T, hz1 - T, y);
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
      this.upper.push({ x0: hx0, x1: H.door - 0.62, z0: hz1 - T, z1: hz1 + 3 }, { x0: H.door + 0.62, x1: hx1, z0: hz1 - T, z1: hz1 + 3 });
    } else this.upper.push({ x0: hx0, x1: hx1, z0: hz1 - T, z1: hz1 + 3 });
    if (this.has('bedroom')) this.buildBedroom(up, lamp);
    if (this.has('bathroom')) this.buildBathroom(up);
    if (this.has('study')) this.buildStudy(up, lamp);
    if (balconyOpen) this.buildBalcony(up, lamp);
    this.add(this.groups.upper, up)!.receiveShadow = true;
    this.add(this.groups.upperCut, cut);
    this.add(this.groups.upperStub, stub);
    this.glowUpper = this.addGlow(this.groups.upper, glow);
    this.groups.upper.add(lamp.build());
    this.buildRoof();
  }

  /** A gable roof with its ridge along the street, a chimney, and gutters. */
  private buildRoof() {
    const H = HOME;
    const b = new Builder();
    const top = H.storey + H.upperWall;
    const zc = (H.hz0 + H.hz1) / 2;
    const half = (H.hz1 - H.hz0) / 2 + 0.5;
    const rise = 2.3;
    const len = Math.hypot(half, rise);
    const ang = Math.atan2(rise, half);
    const w = H.hx1 - H.hx0 + 0.7;
    const cx = (H.hx0 + H.hx1) / 2;
    for (const s of [-1, 1]) {
      const mz = zc + (s * half) / 2;
      const my = top + rise / 2 - 0.12;
      b.box(w, 0.2, len, s > 0 ? ROOF : ROOF_D, cx, my - 0.1, mz, { rx: s * ang });
      // tile courses
      for (let i = 1; i < 6; i++) {
        const t = i / 6;
        b.box(w + 0.02, 0.03, 0.05, ROOF_D, cx, top - 0.12 + rise * t + 0.11, zc + s * half * (1 - t));
      }
      b.box(w, 0.12, 0.14, TRIM, cx, top - 0.3, zc + s * (half + 0.02)); // gutter
    }
    b.box(w + 0.04, 0.16, 0.24, ROOF_D, cx, top + rise - 0.1, zc); // ridge
    // the gable ends, in the wall colour
    for (const gx of [H.hx0 + T / 2, H.hx1 - T / 2]) {
      b.fin([[-(H.hz0 - zc) , 0], [-(H.hz1 - zc), 0], [0, rise - 0.12]], T, WALL, gx, top, zc, { ry: Math.PI / 2 });
    }
    // chimney
    b.box(0.8, 2.2, 0.8, 0xb5543c, H.hx0 + 2.2, top + 0.9, zc - 1.6);
    b.box(0.95, 0.15, 0.95, 0x8f3f2c, H.hx0 + 2.2, top + 3.1, zc - 1.6);
    this.add(this.groups.roof, b);
  }

  private buildBedroom(b: Builder, lamp: NightBuilder) {
    const y = HOME.storey;
    const z0 = HOME.hz0 + T;
    const x = -24.2;
    b.box(3.0, 0.02, 2.4, 0xd9c2c9, x, y + 0.02, -10.9, { r: 0.05 });
    // a double bed against the back wall
    b.box(1.9, 0.35, 2.15, OAK, x, y, z0 + 1.1, { r: 0.04 });
    b.box(1.8, 0.22, 2.0, 0xffffff, x, y + 0.35, z0 + 1.12, { r: 0.08 });
    b.box(1.84, 0.1, 1.3, 0x7aa6d6, x, y + 0.52, z0 + 1.5, { r: 0.05 });
    for (const s of [-0.45, 0.45]) b.box(0.7, 0.16, 0.42, 0xf7f3ea, x + s, y + 0.57, z0 + 0.35, { r: 0.07 });
    b.box(2.0, 1.15, 0.12, OAK, x, y, z0 + 0.06, { r: 0.04 });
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
    const wx = HOME.hx0 + T + 0.3;
    b.box(0.6, 2.2, 2.2, 0xf2efe6, wx, y, -8.0, { r: 0.04 });
    b.box(0.02, 2.1, 0.02, 0xd8d0c0, wx + 0.31, y + 0.05, -8.0);
    for (const s of [-0.1, 0.1]) b.box(0.04, 0.35, 0.04, 0xd9b24a, wx + 0.32, y + 1.0, -8.0 + s);
    this.upper.push({ x0: x - 1.6, x1: x + 1.6, z0: HOME.hz0, z1: z0 + 2.2 });
    this.upper.push({ x0: HOME.hx0, x1: wx + 0.32, z0: -9.1, z1: -6.9 });
  }

  private buildBathroom(b: Builder) {
    const y = HOME.storey;
    const x1 = HOME.hx1 - T;
    // a frosted screen with a way in at the back
    b.box(0.08, 2.1, 4.6, 0xd6eaf2, -16.2, y, -6.52);
    b.box(0.12, 2.12, 0.12, TRIM, -16.2, y, -8.85);
    b.box(2.9, 0.02, 4.6, 0xdfe7ea, -14.7, y + 0.02, -6.52); // tiles
    // a bath along the east wall, a basin with a mirror, and a toilet
    b.box(0.85, 0.58, 1.8, 0xffffff, x1 - 0.43, y, -5.4, { r: 0.12 });
    b.box(0.65, 0.04, 1.6, 0x8fd0e6, x1 - 0.43, y + 0.52, -5.4);
    b.box(0.04, 0.3, 0.04, 0xb9c1cc, x1 - 0.06, y + 0.58, -6.1);
    b.box(0.5, 0.8, 0.45, 0xf2efe6, x1 - 0.25, y, -7.4, { r: 0.03 });
    b.box(0.5, 0.08, 0.5, 0xffffff, x1 - 0.26, y + 0.8, -7.4, { r: 0.04 });
    b.box(0.04, 0.7, 0.55, 0xcfe9f5, x1 - 0.02, y + 1.15, -7.4);
    b.box(0.42, 0.38, 0.5, 0xffffff, x1 - 0.3, y, -8.35, { r: 0.08 });
    b.box(0.2, 0.45, 0.45, 0xffffff, x1 - 0.1, y + 0.3, -8.35, { r: 0.05 });
    M.plant(b.push(-15.5, y, -4.6), 0.7); b.pop();
    this.upper.push({ x0: -16.3, x1: -16.1, z0: -8.85, z1: -4.2 });
    this.upper.push({ x0: x1 - 0.9, x1, z0: -6.35, z1: -4.45 });
    this.upper.push({ x0: x1 - 0.55, x1, z0: -8.65, z1: -7.15 });
  }

  private buildStudy(b: Builder, lamp: NightBuilder) {
    const y = HOME.storey;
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
    // a bookcase between the bed and the stairs
    const bx = -21.4;
    b.box(1.2, 2.0, 0.35, OAK, bx, y, HOME.hz0 + T + 0.18);
    const books = [0xf2706a, 0x4c8df6, 0xffc23d, 0x57c785, 0xa97bf0, 0x38bdc8];
    for (let r = 0; r < 4; r++) {
      for (let i = 0; i < 6; i++) b.box(0.12, 0.3 + (i % 3) * 0.04, 0.24, books[(i + r) % books.length], bx - 0.42 + i * 0.165, y + 0.12 + r * 0.48, HOME.hz0 + T + 0.2);
    }
    this.upper.push({ x0: x - 0.85, x1: x + 0.85, z0: z - 0.4, z1: z + 0.4 });
    this.upper.push({ x0: bx - 0.65, x1: bx + 0.65, z0: HOME.hz0, z1: HOME.hz0 + T + 0.4 });
  }

  /** The balcony over the porch, with a rail, two chairs and a little table. */
  private buildBalcony(b: Builder, lamp: NightBuilder) {
    const B = HOME.balcony;
    const y = HOME.storey;
    const z0 = HOME.hz1;
    const cx = (B.x0 + B.x1) / 2;
    b.box(B.x1 - B.x0, 0.2, B.z1 - z0, 0xe9e2d6, cx, y - 0.2, (z0 + B.z1) / 2);
    b.box(B.x1 - B.x0, 0.02, B.z1 - z0, 0xb8875a, cx, y, (z0 + B.z1) / 2);
    for (const bx of [B.x0 + 0.15, B.x1 - 0.15]) b.box(0.14, y - 0.2, 0.14, TRIM, bx, 0, B.z1 - 0.15); // posts
    // glass rail
    b.box(B.x1 - B.x0, 0.06, 0.08, TRIM, cx, y + 1.0, B.z1 - 0.04);
    b.box(B.x1 - B.x0 - 0.1, 0.85, 0.03, 0xcfe9f5, cx, y + 0.12, B.z1 - 0.05);
    for (const bx of [B.x0 + 0.04, B.x1 - 0.04]) {
      b.box(0.08, 0.06, B.z1 - z0, TRIM, bx, y + 1.0, (z0 + B.z1) / 2);
      b.box(0.03, 0.85, B.z1 - z0 - 0.1, 0xcfe9f5, bx, y + 0.12, (z0 + B.z1) / 2);
    }
    // two chairs and a table, and pots of flowers
    for (const s of [-1, 1]) {
      const chx = cx + s * 1.9;
      b.box(0.5, 0.05, 0.5, 0x2f7d6d, chx, y + 0.42, -3.1);
      b.box(0.5, 0.5, 0.05, 0x2f7d6d, chx + s * 0.0, y + 0.45, -3.35);
      for (const lx of [-0.2, 0.2]) b.box(0.04, 0.42, 0.04, DARK, chx + lx, y, -3.1);
    }
    b.cyl(0.32, 0.32, 0.04, TRIM, cx + 2.9, y + 0.6, -3.0, { seg: 12 });
    b.cyl(0.04, 0.04, 0.6, DARK, cx + 2.9, y, -3.0, { seg: 6 });
    for (const px of [B.x0 + 0.5, B.x1 - 0.5]) {
      b.cyl(0.22, 0.18, 0.32, 0xd9845a, px, y, B.z1 - 0.45, { seg: 10 });
      b.sphere(0.24, 0x58b368, px, y + 0.42, B.z1 - 0.45, { seg: 8 });
      b.sphere(0.07, 0xf2706a, px + 0.1, y + 0.6, B.z1 - 0.4, { seg: 6 });
    }
    lamp.halo(HOME.door + 0.9, y + 2.2, z0 + 0.12, 0.4, 0xffd28a, 0.7);
    this.upper.push(
      { x0: B.x0 - 1, x1: B.x1 + 1, z0: B.z1 - 0.12, z1: B.z1 + 1 },
      { x0: B.x0 - 1, x1: B.x0 + 0.1, z0, z1: B.z1 + 1 },
      { x0: B.x1 - 0.1, x1: B.x1 + 1, z0, z1: B.z1 + 1 },
    );
  }

  private buildGarden() {
    const H = HOME;
    const b = new Builder();
    // flower beds along the front fence either side of the gate
    const flowers = [0xf2706a, 0xffc23d, 0xa97bf0, 0xffffff, 0xf59ac2];
    for (const [x0, x1] of [[H.x0 + 0.6, H.gate[0] - 0.4], [H.gate[1] + 0.4, H.garage.x0 - 0.4]] as [number, number][]) {
      if (x1 - x0 < 0.5) continue;
      if (this.has('pool') && x1 < H.deck.x1 + 0.5) continue;
      b.box(x1 - x0, 0.12, 0.7, 0x7a5236, (x0 + x1) / 2, 0, -0.85);
      for (let x = x0 + 0.25, i = 0; x < x1 - 0.1; x += 0.42, i++) {
        b.sphere(0.2, 0x4aa35c, x, 0.25, -0.85, { seg: 6 });
        b.sphere(0.09, flowers[i % flowers.length], x + 0.06, 0.4, -0.8, { seg: 6 });
      }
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
    this.ground.push({ x0: bx - 0.85, x1: bx + 0.85, z0: bz - 0.3, z1: bz + 0.25 });
    // mailbox by the gate
    b.box(0.08, 1.0, 0.08, DARK, H.gate[1] + 0.35, 0, -0.55);
    b.box(0.3, 0.26, 0.45, 0xb3261e, H.gate[1] + 0.35, 1.0, -0.55, { r: 0.08 });
    // stepping stones round to the side
    for (let i = 0; i < 4; i++) b.cyl(0.28, 0.28, 0.03, STONE, H.door - 1.4 - i * 0.75, 0.01, -2.7 + (i % 2) * 0.2, { seg: 10 });
    this.add(this.groups.always, b);
  }

  private buildPool() {
    const H = HOME;
    const D = H.deck;
    const W = H.water;
    const b = new Builder();
    // a stone deck round the pool, the water set in it, and a tiled edge
    const dcx = (D.x0 + D.x1) / 2, dcz = (D.z0 + D.z1) / 2;
    b.box(D.x1 - D.x0, 0.1, D.z1 - D.z0, 0xe8e1d2, dcx, 0, dcz);
    const wcx = (W.x0 + W.x1) / 2, wcz = (W.z0 + W.z1) / 2;
    b.box(W.x1 - W.x0 + 0.4, 0.04, W.z1 - W.z0 + 0.4, 0xffffff, wcx, 0.1, wcz);
    b.box(W.x1 - W.x0, 0.05, W.z1 - W.z0, 0x3aa9d6, wcx, 0.11, wcz);
    b.box(W.x1 - W.x0 - 0.5, 0.01, W.z1 - W.z0 - 0.5, 0x5cc6e8, wcx, 0.16, wcz);
    for (let i = 0; i < 4; i++) b.box(W.x1 - W.x0 - 1.2, 0.005, 0.06, 0x8fdcf2, wcx + (i % 2) * 0.4, 0.17, W.z0 + 0.8 + i * 1.0);
    // ladder
    for (const s of [-0.22, 0.22]) b.box(0.04, 0.7, 0.04, 0xc0c7d0, W.x1 - 0.5 + s, 0.1, W.z1 - 0.08);
    // sun loungers along the front, and a parasol
    for (const lx of [-35.6, -33.6, -31.6]) {
      b.box(0.7, 0.28, 1.8, TRIM, lx, 0.1, -4.6, { r: 0.05 });
      b.box(0.62, 0.08, 1.2, 0x38bdc8, lx, 0.38, -4.35, { r: 0.04 });
      b.box(0.62, 0.08, 0.6, 0x38bdc8, lx, 0.5, -5.25, { rx: 0.55, r: 0.04 });
    }
    b.cyl(0.04, 0.04, 2.0, 0xe5e5e0, -29.3, 0.1, -4.3, { seg: 6 });
    b.cone(0.85, 0.4, 0xf2706a, -29.3, 1.85, -4.3, { seg: 8 });
    b.cyl(0.32, 0.32, 0.04, TRIM, -29.3, 0.72, -4.3, { seg: 10 });
    // a little pool house at the back
    b.box(2.6, 2.2, 1.6, 0xf2efe6, -33.0, 0.1, -13.4, { r: 0.04 });
    b.box(2.9, 0.12, 1.9, 0x38bdc8, -33.0, 2.3, -13.4);
    b.box(0.9, 1.8, 0.04, 0x38bdc8, -33.0, 0.1, -12.58);
    this.ground.push({ x0: W.x0 - 0.1, x1: W.x1 + 0.1, z0: W.z0 - 0.1, z1: W.z1 + 0.1 });
    this.ground.push({ x0: -36.0, x1: -31.2, z0: -5.5, z1: -3.7 });
    this.ground.push({ x0: -34.4, x1: -31.6, z0: H.z0, z1: -12.5 });
    const m = this.add(this.groups.always, b)!;
    m.receiveShadow = true;
  }

  private buildGarage() {
    const G = HOME.garage;
    const b = new Builder();
    const cx = (G.x0 + G.x1) / 2, cz = (G.z0 + G.z1) / 2;
    b.box(G.x1 - G.x0, G.h, G.z1 - G.z0, WALL, cx, 0, cz);
    b.box(G.x1 - G.x0 + 0.3, 0.2, G.z1 - G.z0 + 0.3, ROOF, cx, G.h, cz);
    b.box(G.x1 - G.x0 + 0.34, 0.08, 0.1, TRIM, cx, G.h - 0.02, G.z1 + 0.15);
    // a ribbed door
    b.box(3.4, 2.2, 0.06, 0xe3e7ec, cx, 0.02, G.z1 + 0.02);
    for (let i = 1; i < 8; i++) b.box(3.4, 0.03, 0.08, 0xc8ced6, cx, 0.02 + i * 0.275, G.z1 + 0.03);
    b.box(3.6, 0.1, 0.1, TRIM, cx, 2.22, G.z1 + 0.04);
    b.box(0.3, 0.3, 0.06, 0xffe2a8, G.x1 - 0.35, 2.0, G.z1 + 0.04);
    // the driveway to the street
    b.box(G.x1 - G.x0 - 0.4, 0.03, -G.z1 - 0.1, 0x9aa1ac, cx, 0.005, G.z1 / 2);
    for (let z = G.z1 + 0.6; z < -0.2; z += 0.6) b.box(G.x1 - G.x0 - 0.4, 0.005, 0.03, 0x878e99, cx, 0.035, z);
    const night = new NightBuilder();
    night.halo(G.x1 - 0.35, 2.15, G.z1 + 0.15, 0.4, 0xffd28a, 0.7);
    night.pool(cx, G.z1 + 1.0, 1.4, 0xffcf92, { strength: 0.3 });
    this.ground.push({ x0: G.x0, x1: G.x1, z0: G.z0, z1: G.z1 + 0.06 });
    if (this.has('car')) {
      const car = M.carMesh(0xd62f3a);
      car.position.set(cx, 0.03, -2.4);
      car.add(new NightBuilder().build());
      this.groups.always.add(car);
      this.ground.push({ x0: cx - 1.0, x1: cx + 1.0, z0: -4.3, z1: -0.5 });
    }
    this.add(this.groups.always, b);
    this.groups.always.add(night.build());
  }

  /** Lanterns along the path and the fence, and strings of lights over the lawn. */
  private buildLights() {
    const H = HOME;
    const b = new Builder();
    const night = new NightBuilder();
    for (const z of [-1.1, -2.8]) {
      for (const x of [H.door - 1.0, H.door + 1.0]) {
        b.box(0.08, 0.7, 0.08, DARK, x, 0, z);
        b.box(0.2, 0.24, 0.2, 0xfff1c4, x, 0.7, z, { r: 0.04 });
        b.box(0.24, 0.05, 0.24, DARK, x, 0.94, z);
        night.halo(x, 0.82, z, 0.45, 0xffd28a, 0.8);
        night.pool(x, z, 0.9, 0xffcf92, { strength: 0.3 });
      }
    }
    // strings of bulbs from the house to posts over the lawn
    const posts: [number, number][] = [[-28.2, -1.2], [-28.2, -9.5]];
    for (const [px, pz] of posts) b.box(0.1, 2.6, 0.1, DARK, px, 0, pz);
    const strings: [number, number, number, number][] = [[-28.2, -1.2, H.hx0, -4.0], [-28.2, -9.5, H.hx0, -10.5], [-28.2, -1.2, -28.2, -9.5]];
    for (const [x0, z0, x1, z1] of strings) {
      const n = Math.max(3, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.7));
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const sag = Math.sin(t * Math.PI) * 0.35;
        const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
        const y = 2.55 - sag;
        b.sphere(0.06, 0xfff1c4, x, y, z, { seg: 6 });
        night.halo(x, y, z, 0.32, 0xffd99a, 0.75);
      }
      night.pool((x0 + x1) / 2, (z0 + z1) / 2, 1.4, 0xffcf92, { strength: 0.14 });
    }
    this.add(this.groups.always, b);
    this.groups.always.add(night.build());
  }

  dispose() {
    disposeObject(this.root);
    this.root.removeFromParent();
  }
}
