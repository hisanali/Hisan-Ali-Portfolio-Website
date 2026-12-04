import * as THREE from 'three';
import { BUSINESSES, FUTURE_LOTS } from '../config/businesses';
import { Builder, disposeObject, MAT } from '../gfx/builder';
import { signMesh } from '../gfx/labels';
import * as M from '../gfx/models';
import type { Stage } from '../gfx/stage';
import type { AABB } from './nav';

// The neighbourhood around the shops: road, sidewalks, trees, parked cars, backdrop
// buildings and ambient traffic. Static geometry is merged into a few meshes; the far
// east end of the street is built lazily when the player first walks toward it.

export const SIDEWALK_Z = 3.3;
export const WORLD_X0 = -9.6;
/** East end of the walkable street while Commercial Street is still closed. */
export const WORLD_X1 = 77;
/** East end once it has opened. */
export const WORLD_X2 = 150;
const GATE_X = 81;

const ASPHALT = 0x5b6170;
const PAVING = 0xd9d4c8;
const PAVING_D = 0xc7c1b3;
const GRASS = 0x8fd17a;
const GRASS_D = 0x7cc46a;

interface Traffic { mesh: THREE.Mesh; x: number; speed: number }

export class Street {
  obstacles: AABB[] = [];
  private traffic: Traffic[] = [];
  private glow: THREE.Mesh[] = [];
  private eastBuilt = false;
  private commercialBuilt = false;
  private gateOpen = false;
  private gateRequires = '';
  private gate: THREE.Group | null = null;
  private eastWall: AABB = { x0: WORLD_X1, x1: WORLD_X1 + 3, z0: -3, z1: 6 };
  private yard: THREE.Object3D | null = null;
  private lit = false;

  constructor(private stage: Stage) {
    this.buildGround();
    this.buildWest();
    this.buildBackdrop(-40, 60, 1);
    this.buildProps(-10, 46);
    this.buildCollision();
    for (let i = 0; i < 4; i++) {
      const mesh = M.carMesh(M.CAR_COLORS[(i * 3 + 1) % M.CAR_COLORS.length]);
      mesh.rotation.y = -Math.PI / 2;
      const t = { mesh, x: -30 + i * 42, speed: 5.5 + i * 0.7 };
      this.traffic.push(t);
      stage.scene.add(mesh);
    }
  }

  private add(b: Builder, shadows = true): THREE.Mesh {
    const m = b.mesh(MAT.solid, shadows);
    this.stage.scene.add(m);
    return m;
  }

  private buildGround() {
    const b = new Builder();
    // grass, road, sidewalks, alley
    const L = 320;
    const cx = 80;
    b.box(L + 20, 0.2, 120, GRASS, cx, -0.36, -10);
    b.box(L, 0.1, 9.2, ASPHALT, cx, -0.22, 8.0);
    b.box(L, 0.16, 3.4, PAVING, cx, -0.16, SIDEWALK_Z / 2);
    b.box(L, 0.2, 0.3, 0xb9b3a6, cx, -0.2, SIDEWALK_Z + 0.15);
    b.box(L, 0.16, 3.0, PAVING, cx, -0.16, 14.1);
    b.box(L, 0.1, 5.4, 0x6a7080, cx, -0.22, -16.2);
    for (let x = -60; x <= 220; x += 2) b.box(0.05, 0.004, 3.3, PAVING_D, x, 0, SIDEWALK_Z / 2);
    b.box(L, 0.004, 0.05, PAVING_D, cx, 0, 1.65);
    // lane markings
    for (let x = -60; x <= 220; x += 4) b.box(1.8, 0.005, 0.16, 0xf4f1e6, x, -0.12, 9.2);
    b.box(L, 0.005, 0.12, 0xf4f1e6, cx, -0.12, 5.75);
    for (let x = -60; x <= 220; x += 6.2) b.box(0.12, 0.005, 2.2, 0xf4f1e6, x, -0.12, 4.6);
    // park across the street
    for (let x = -50; x <= 214; x += 7) {
      M.tree(b.push(x + (x % 3), -0.16, 18 + ((x * 7) % 5)), 1.1 + ((x * 3) % 4) * 0.1, Math.abs(x) % 4); b.pop();
    }
    for (let x = -46; x <= 214; x += 11) { M.bush(b.push(x, -0.16, 16.2), 1.2); b.pop(); }
    b.box(L, 0.02, 14, GRASS_D, cx, -0.17, 23);
    const m = this.add(b, false);
    m.receiveShadow = true;
  }

  /** Burger shop driveway and the neighbour to the west. */
  private buildWest() {
    const b = new Builder();
    const burger = BUSINESSES[0];
    const dw = burger.driveway!;
    const cx = (dw.x0 + dw.x1) / 2;
    b.box(dw.x1 - dw.x0, 0.012, 16.6, ASPHALT, cx, 0, -5.0);
    b.box(dw.x1 - dw.x0, 0.2, 13.5, ASPHALT, cx, -0.2, -6.9);
    for (let z = -11; z < 2; z += 2.6) b.box(0.14, 0.006, 1.2, 0xf4d35e, cx, 0.012, z);
    b.box(0.2, 0.16, 12.6, 0xe8e2d2, dw.x0 - 0.1, 0, -6.3);
    // neighbour: closed laundromat with a striped front
    b.box(11, 4.4, 11.5, 0x9ec9e8, -11.2, 0, -6.2);
    b.box(11.3, 0.3, 11.8, 0x6f9fc4, -11.2, 4.4, -6.2);
    b.box(7, 2.2, 0.1, 0xdff1fb, -11.2, 0.5, -0.42);
    b.box(2, 2.6, 0.12, 0x4f7ea3, -8.0, 0, -0.44);
    for (let i = 0; i < 8; i++) b.box(1.3, 0.09, 1.3, i % 2 ? 0xffffff : 0x4c8df6, -15.8 + i * 1.3, 3.0, 0.1, { rx: 0.45 });
    // far west filler
    M.backdropBuilding(b.push(-27, 0, -6.5), 12, 6.5, 11, 0xf2c6a0, 4); b.pop();
    this.add(b);
    const sign = signMesh('SUDS & SPIN', '#4c8df6', '#ffffff', 5, 1.0);
    sign.position.set(-11.2, 3.7, -0.4);
    this.stage.scene.add(sign);
  }

  private buildBackdrop(x0: number, x1: number, seed: number) {
    const b = new Builder();
    const glow = new Builder();
    const colors = [0xf6c8a8, 0xbfd9f2, 0xf7e3a1, 0xc9e4c5, 0xe8c6ee, 0xf2b8b0, 0xcfd8e6];
    let x = x0;
    let i = seed;
    while (x < x1) {
      const w = 7 + ((i * 5) % 4) * 1.5;
      const h = 6.5 + ((i * 7) % 5) * 1.9;
      M.backdropBuilding(b.push(x + w / 2, -0.16, -24.5), w - 0.6, h, 8, colors[i % colors.length], i); b.pop();
      // a few always-lit windows that only read at night
      for (let k = 0; k < 3; k++) glow.box(0.7, 0.8, 0.05, 0xffe9a8, x + 1.2 + ((i + k * 2) % 4) * 1.4, 1.5 + ((i * 3 + k) % 3) * 1.6, -20.42);
      x += w;
      i++;
    }
    this.add(b);
    const g = glow.mesh(MAT.glow, false);
    g.visible = false;
    this.glow.push(g);
    this.stage.scene.add(g);
  }

  private buildProps(x0: number, x1: number) {
    const b = new Builder();
    const glow = new Builder();
    // lamps and street trees along the kerb
    for (let x = Math.ceil(x0 / 8) * 8; x < x1; x += 8) {
      if (x > -6 && x < 0) continue;
      M.lampPost(b.push(x + 1, 0, SIDEWALK_Z - 0.35, -Math.PI / 2)); b.pop();
      M.lampGlow(glow.push(x + 1, 0, SIDEWALK_Z - 0.35, -Math.PI / 2)); glow.pop();
      this.obstacles.push({ x0: x + 0.8, x1: x + 1.2, z0: SIDEWALK_Z - 0.55, z1: SIDEWALK_Z - 0.15 });
    }
    // plaza between the burger wing and the coffee shop
    if (x0 < 26 && x1 > 26) {
      b.box(7.6, 0.02, 9, 0xe6dccb, 26, 0, -4.8);
      M.tree(b.push(24.4, 0, -6.5), 1.15, 1); b.pop();
      M.tree(b.push(27.8, 0, -3.2), 1.0, 4); b.pop();
      M.bench(b.push(26, 0, -1.2, Math.PI)); b.pop();
      M.bush(b.push(23.2, 0, -1.6), 1.1); b.pop();
      M.bush(b.push(28.9, 0, -8.2), 1.3); b.pop();
      b.cyl(1.3, 1.4, 0.4, 0xcfd6dd, 26, 0, -5.6, { seg: 16 });
      b.cyl(1.1, 1.1, 0.06, 0x7cc7ea, 26, 0.36, -5.6, { seg: 16 });
      b.cyl(0.18, 0.24, 0.9, 0xcfd6dd, 26, 0.4, -5.6, { seg: 8 });
      b.sphere(0.26, 0x7cc7ea, 26, 1.4, -5.6, { seg: 8 });
      M.fence(b.push(26, 0, -0.1), 7.6, 0xf2efe6); b.pop();
    }
    if (x0 < 44 && x1 > 44) {
      M.tree(b.push(44, 0, -3), 1.2, 0); b.pop();
      M.tree(b.push(43.6, 0, -7.5), 1.0, 2); b.pop();
      M.fence(b.push(44, 0, -0.1), 3.6, 0xf2efe6); b.pop();
      M.hydrant(b.push(43.2, 0, 2.6)); b.pop();
    }
    // parked cars
    // (the kerb in front of the pizzeria is kept clear: it is the scooter delivery bay)
    const parked: [number, number][] = [[12, 2], [18.4, 5], [36, 0], [55.5, 3], [68, 1], [-22, 4], [93, 4], [103.5, 0], [110.5, 3], [121, 1], [147.5, 2]];
    if (x0 <= 46 && x1 > 46) {
      for (const z of [3.72, 5.5]) b.box(9.4, 0.006, 0.1, 0xf4d35e, 45.2, -0.12, z);
      for (let x = 40.6; x <= 49.9; x += 1.55) b.box(0.1, 0.006, 1.7, 0xf4d35e, x, -0.12, 4.6, { ry: 0.5 });
    }
    for (const [x, c] of parked) {
      if (x < x0 || x >= x1) continue;
      const car = M.carMesh(M.CAR_COLORS[c]);
      car.position.set(x, -0.11, 4.6);
      car.rotation.y = Math.PI / 2;
      this.stage.scene.add(car);
    }
    if (x0 <= 20.5 && x1 > 20.5) { M.hydrant(b.push(20.5, 0, 2.7)); b.pop(); }
    if (!b.empty) this.add(b);
    if (!glow.empty) {
      const g = glow.mesh(MAT.glow, false);
      g.visible = this.lit;
      this.glow.push(g);
      this.stage.scene.add(g);
    }
  }

  /** The east end of the first street and the gate to Commercial Street. Built on first approach. */
  private buildEast() {
    this.eastBuilt = true;
    const b = new Builder();
    M.tree(b.push(60, 0, -4), 1.2, 3); b.pop();
    M.bush(b.push(60.2, 0, -1.4), 1.1); b.pop();
    M.fence(b.push(60, 0, -0.1), 3.6, 0xf2efe6); b.pop();
    // gate plaza between the bakery and the supermarket
    b.box(13.4, 0.02, 12, 0xe6dccb, 81, 0, -6);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, 0xd6cab6, 81, 0.02, -1 - i * 2);
    M.tree(b.push(76.4, 0, -5), 1.3, 1); b.pop();
    M.tree(b.push(85.6, 0, -8.4), 1.2, 2); b.pop();
    M.tree(b.push(77.2, 0, -10), 1.05, 4); b.pop();
    M.bench(b.push(78.2, 0, -6.6, Math.PI / 2)); b.pop();
    M.bench(b.push(84.2, 0, -4.2, -Math.PI / 2)); b.pop();
    M.bush(b.push(75.2, 0, -1.3), 1.1); b.pop();
    M.bush(b.push(86.8, 0, -1.3), 1.1); b.pop();
    b.cyl(1.5, 1.6, 0.36, 0xcfd6dd, 81, 0, -7.6, { seg: 16 });
    b.cyl(1.32, 1.32, 0.05, GRASS_D, 81, 0.34, -7.6, { seg: 16 });
    M.tree(b.push(81, 0.3, -7.6), 0.95, 0); b.pop();
    // the arch over the pavement
    for (const z of [-0.5, 3.55]) {
      b.box(0.5, 0.5, 0.5, 0x4f5d6b, GATE_X, 0, z);
      b.box(0.3, 4.6, 0.3, 0xf2a65a, GATE_X, 0.5, z, { r: 0.04 });
      b.sphere(0.24, 0xffc23d, GATE_X, 5.2, z, { seg: 8, rings: 6 });
    }
    b.box(0.26, 0.5, 4.6, 0xf2a65a, GATE_X, 4.5, 1.52, { r: 0.05 });
    for (let i = 0; i < 7; i++) b.box(0.03, 0.4, 0.36, [0xe8503a, 0xffc23d, 0x4c8df6, 0x57c785][i % 4], GATE_X, 4.08, -0.02 + i * 0.52);
    // billboard beside it
    for (const x of [GATE_X - 3, GATE_X + 3]) b.box(0.2, 2.9, 0.2, 0x6b7280, x, 0, -2.3);
    b.box(7.4, 2.0, 0.16, 0x39404d, GATE_X, 1.5, -2.3, { r: 0.06 });
    this.add(b);
    this.buildBackdrop(60, 124, 9);
    this.buildProps(46, 88);
    this.buildGate();
    for (const g of this.glow) g.visible = this.lit;
  }

  /** The sign on the billboard and, while the district is closed, the barrier across the pavement. */
  private buildGate() {
    if (this.gate) { disposeObject(this.gate); this.gate = null; }
    const g = new THREE.Group();
    const sign = signMesh('COMMERCIAL STREET', '#f2a65a', '#3a2a05', 7.0, 1.7, this.gateOpen ? 'NOW OPEN · THIS WAY' : this.gateRequires);
    sign.position.set(GATE_X, 2.5, -2.2);
    g.add(sign);
    if (!this.gateOpen) {
      const b = new Builder();
      const x = WORLD_X1 + 0.9;
      for (const z of [0.15, 3.1]) {
        b.box(0.34, 0.14, 0.34, 0x39404d, x, 0, z);
        b.box(0.14, 1.0, 0.14, 0xf4f1e6, x, 0.14, z);
      }
      for (let i = 0; i < 8; i++) b.box(0.13, 0.16, 0.37, i % 2 ? 0xf4f1e6 : 0xe8503a, x, 0.92, 0.33 + i * 0.37);
      b.cone(0.2, 0.55, 0xff8c42, x - 0.9, 0, 0.5, { seg: 8 });
      b.cone(0.2, 0.55, 0xff8c42, x - 0.9, 0, 2.7, { seg: 8 });
      g.add(b.mesh());
    }
    this.stage.scene.add(g);
    this.gate = g;
  }

  /** Opens or closes the way into Commercial Street. `requires` is the line shown on the billboard while closed. */
  setGate(open: boolean, requires: string) {
    this.gateOpen = open;
    this.gateRequires = requires;
    // Mutate in place: the game keeps a reference to this box.
    this.eastWall.x0 = open ? WORLD_X2 : WORLD_X1;
    this.eastWall.x1 = this.eastWall.x0 + 3;
    if (this.eastBuilt) this.buildGate();
  }

  /** Commercial Street itself: the gaps between its shops, the lot under construction and the far end. */
  private buildCommercial() {
    this.commercialBuilt = true;
    const b = new Builder();
    for (const lot of FUTURE_LOTS) {
      const cx = lot.lotX + lot.w / 2;
      b.box(lot.w, 0.02, 10, 0xcbbf9f, cx, 0, -5);
      M.fence(b.push(cx, 0, -0.1), lot.w, 0xffc23d); b.pop();
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx - 2, 0, -1.2);
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx + 2, 0, -1.2);
      b.box(4.8, 1.5, 0.14, 0x39404d, cx, 1.3, -1.2, { r: 0.05 });
      // construction clutter
      b.box(1.6, 0.5, 1.0, 0xb9824f, cx - 3.5, 0, -5, { ry: 0.3 });
      b.box(1.2, 0.5, 0.9, 0xb9824f, cx - 3.2, 0.5, -5.1, { ry: -0.2 });
      b.cone(0.22, 0.6, 0xff8c42, cx + 3.2, 0, -3.5, { seg: 8 });
      b.cone(0.22, 0.6, 0xff8c42, cx + 4.1, 0, -4.4, { seg: 8 });
      b.cyl(0.5, 0.5, 1.2, 0x9aa4b0, cx + 2.5, 0, -7, { rz: Math.PI / 2, seg: 10 });
      const sign = signMesh(lot.name, '#39404d', '#ffc23d', 4.4, 1.1, 'COMING SOON');
      sign.position.set(cx, 2.05, -1.12);
      this.stage.scene.add(sign);
    }
    // green gaps between the shops
    for (const x of [110.5, 126.4]) {
      b.box(4.2, 0.02, 10, GRASS_D, x, 0, -5.2);
      M.tree(b.push(x, 0, -3.4), 1.2, x > 120 ? 3 : 0); b.pop();
      M.tree(b.push(x - 0.4, 0, -8), 1.0, 2); b.pop();
      M.bush(b.push(x + 1.1, 0, -1.5), 1.1); b.pop();
      M.fence(b.push(x, 0, -0.1), 4.4, 0xf2efe6); b.pop();
    }
    M.hydrant(b.push(109.4, 0, 2.7)); b.pop();
    // the far end
    M.tree(b.push(147.6, 0, -4), 1.25, 1); b.pop();
    M.bush(b.push(147.4, 0, -1.4), 1.1); b.pop();
    M.fence(b.push(147.7, 0, -0.1), 4.6, 0xf2efe6); b.pop();
    M.backdropBuilding(b.push(157, 0, -6.5), 12, 7.5, 11, 0xbfd9f2, 5); b.pop();
    this.add(b);
    this.buildBackdrop(124, 196, 23);
    this.buildProps(88, 152);
    for (const g of this.glow) g.visible = this.lit;
  }

  /** Static collision for everything that is not a shop. */
  private buildCollision() {
    const o = this.obstacles;
    o.push({ x0: -80, x1: 240, z0: SIDEWALK_Z - 0.1, z1: SIDEWALK_Z + 3 }); // kerb
    o.push({ x0: WORLD_X0 - 3, x1: WORLD_X0, z0: -3, z1: 6 });
    o.push(this.eastWall);
    // frontage that is not a shop: neighbour, driveway mouth, plaza, gaps and future lots
    let x = -80;
    for (const lot of [...BUSINESSES].sort((a, b) => a.lotX - b.lotX)) {
      o.push({ x0: x, x1: lot.lotX - (lot.shell.forecourt ?? 0) - 0.3, z0: -1, z1: 0.02 });
      x = lot.lotX + lot.shell.w + (lot.shell.expand?.w ?? 0) + 0.3;
    }
    o.push({ x0: x, x1: 240, z0: -1, z1: 0.02 });
  }

  /** The fenced yard east of the burger shop, replaced by the wing when it is built. */
  setYard(expanded: boolean) {
    const burger = BUSINESSES[0];
    const ex = burger.shell.expand!;
    const x0 = burger.lotX + burger.shell.w + 0.3;
    // Mutate in place: sites hold a reference to this array.
    for (let i = this.obstacles.length - 1; i >= 0; i--) if ((this.obstacles[i] as any).yard) this.obstacles.splice(i, 1);
    if (this.yard) { this.yard.traverse((n) => (n as THREE.Mesh).geometry?.dispose()); this.yard.removeFromParent(); this.yard = null; }
    if (expanded) return;
    const b = new Builder();
    const cx = x0 + ex.w / 2;
    b.box(ex.w - 0.3, 0.02, 11, GRASS_D, cx, 0, -6);
    M.fence(b.push(cx, 0, -0.1), ex.w - 0.4, 0xf2efe6); b.pop();
    M.tree(b.push(cx + 1.5, 0, -8), 1.25, 2); b.pop();
    M.bush(b.push(cx - 2.2, 0, -3), 1.2); b.pop();
    M.bush(b.push(cx + 2.4, 0, -4.4), 1.0); b.pop();
    b.box(0.14, 1.5, 0.14, 0x6b7280, cx - 1.5, 0, -1.3);
    b.box(2.6, 0.9, 0.1, 0x39404d, cx - 1.5, 1.1, -1.3, { r: 0.04 });
    const g = new THREE.Group();
    g.add(b.mesh());
    const sign = signMesh('EXPANSION', '#39404d', '#ffc23d', 2.4, 0.6, 'YOUR NEXT WING');
    sign.position.set(cx - 1.5, 1.55, -1.24);
    g.add(sign);
    this.stage.scene.add(g);
    this.yard = g;
    const box: AABB & { yard?: boolean } = { x0: x0 - 0.3, x1: x0 + ex.w, z0: -1, z1: 0.02 };
    box.yard = true;
    this.obstacles.push(box);
  }

  update(dt: number, playerX: number, night: number) {
    if (!this.eastBuilt && playerX > 30) this.buildEast();
    if (!this.commercialBuilt && playerX > 66) this.buildCommercial();
    const lit = night > 0.35;
    if (lit !== this.lit) {
      this.lit = lit;
      for (const g of this.glow) g.visible = lit;
    }
    for (const t of this.traffic) {
      t.x -= t.speed * dt;
      if (t.x < playerX - 70) { t.x = playerX + 70 + Math.random() * 30; t.speed = 5 + Math.random() * 3; }
      t.mesh.position.set(t.x, -0.11, 10.8);
    }
  }
}
