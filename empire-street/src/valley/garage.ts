// Skyline Parking, next to the airport: cars stand under the ground and on the roof, with a ramp to each and a
// glass lift for everybody on foot. Floors and measurements are in garage-plan; here it is built and run.

import * as THREE from 'three';
import { Builder, MAT, shade } from '../gfx/builder';
import { NightBuilder, nightLens } from '../gfx/night';
import { shopGlass } from './carcass';
import { IRON, Skin, texture } from './details';
import { wallMaterial } from './flock';
import { BAYS, G, LIFT, RAMP, cab, downRamp, inGarage, inLift, level, upRamp, under, type Bay } from './garage-plan';
import { Surf, cellarMaterial, floorMaterial, paved } from './ground';
import { Lean } from './lean';
import { letterMaterial, lettering } from './lettering';
import type { Network } from './network';
import { solid, type Solid, type Solids } from './solids';
import type { Car, Traffic } from './traffic';

const STONE = 0xd9d1c2, PALE = 0xe9e3d6, TIMBER = 0xa9744a, TAR = 0x565c61, DECK = 0x868c8b, FLOOR = 0x9aa39e, WHITE = 0xf3ead6, TEAL = 0x2f7276, GOLD = 0xe3b04b, BLUE = 0x2b5f8c, LEAF = 0x5d8250, WARM = 0xffe2ad, FRAME = 0x3c4547;
const SKINS: [number, Skin][] = [[STONE, Skin.Lime], [PALE, Skin.Lime], [TIMBER, Skin.Boards]];
const TAU = Math.PI * 2, UP = RAMP.up, DOWN = RAMP.down, CEIL = 4.25, HEAD = 3.5, TOP = G.roof + 1;
const MOUTH = G.z1, INNER = G.wall;
const PAINT = [0x3f6f86, 0xb5533f, 0xe0dccf, 0x44525c, 0xc9883f, 0x5f7f58, 0x7a4a55, 0xd8c08a];
/** Which bays have somebody else's car in them. */
const TAKEN = { below: [0, 2, 5, 8, 11, 15], roof: [1, 4, 8, 11, 14] };

/** An upright slab running north and south: `pts` are [z, y] corners, `t` thick, centred on x. */
function slope(b: Builder, pts: [number, number][], t: number, color: number, x: number) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), { depth: t, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(x + t / 2, 0, 0); b.custom(g, color, 0, 0, 0);
}
const STEPS = Array.from({ length: 25 }, (_, i) => RAMP.z0 + (RAMP.z1 - RAMP.z0) * i / 24);
/** The surface of a ramp, or the ceiling over one. */
function ramp(b: Builder, x0: number, x1: number, f: (z: number) => number, color: number, down = false) {
  const pos: number[] = [], idx: number[] = [];
  for (const z of [...STEPS, MOUTH]) pos.push(x0, f(z), z, x1, f(z), z);
  for (let i = 0; i < STEPS.length; i++) { const a = i * 2; idx.push(...(down ? [a, a + 1, a + 2, a + 1, a + 3, a + 2] : [a, a + 2, a + 1, a + 1, a + 2, a + 3])); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); b.custom(g, color, 0, 0, 0);
}
/** A flat box given by its edges: x0..x1, y0..y1, z0..z1. */
const block = (b: Builder, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: number) => b.box(x1 - x0, y1 - y0, z1 - z0, color, (x0 + x1) / 2, y0, (z0 + z1) / 2);
const arrow = (b: Builder, x: number, y: number, z: number, ry: number, tilt = 0) => { b.push(x, y, z, ry); b.fin([[-0.13, -1.1], [0.13, -1.1], [0.13, 0.35], [0.42, 0.35], [0, 1.1], [-0.42, 0.35], [-0.13, 0.35]], 0.016, WHITE, 0, 0.012, 0, { rx: -Math.PI / 2 + tilt }); b.pop(); };
function shrub(b: Builder, x: number, y: number, z: number, r: number, n: number) { n = Math.abs(Math.floor(n)); for (let i = 0; i < 4; i++) { const a = i * 1.7 + n; b.sphere(r * (0.62 + 0.1 * ((i + n) % 3)), [LEAF, 0x6d9159, 0x7c9d5d, 0x4f7548][(i + n) % 4], x + Math.sin(a) * r * 0.6, y + r * 0.45, z + Math.cos(a) * r * 0.5, { seg: 8, rings: 6, sy: 0.9 }); } }

interface Door { leaves: THREE.Object3D[]; solid: Solid; open: number; y: number; z: number; out: 1 | -1 }

export class Garage {
  readonly group = new THREE.Group();
  /** What is drawn only for those who are down there, or can look in. */
  private cellar = new THREE.Group(); private plug!: THREE.Mesh; private nightly: THREE.Object3D[] = [];
  private lift = new THREE.Group(); private doors: Door[] = [];
  readonly cars: Car[] = [];
  /** Where the cab is going, while it is. */
  private goal: number = G.street; private speed = 0;

  constructor(private solids: Solids, private traffic: Traffic, net: Network, edge = net.nearest(212, 30, true)) {
    this.group.name = 'skyline-parking'; this.group.add(this.cellar, this.lift); this.walls(); this.build(); this.below(); this.cabin();
    let n = 0;
    for (const [floor, y] of [['below', G.below], ['roof', G.roof]] as const) for (const i of TAKEN[floor]) {
      const bay = BAYS[floor][i], car = traffic.make('car', PAINT[n++ % PAINT.length], edge.edge, 1, edge.s, 1.86); traffic.restyle(car);
      car.off = true; car.v = 0; car.y = y; traffic.park(car); this.stand(car, bay, y); this.cars.push(car);
    }
  }
  private stand(car: Car, bay: Bay, y: number) { const was = level.y; level.y = y; this.traffic.pose(car, bay.x, bay.z, bay.rot + (this.cars.length % 3 === 1 ? Math.PI : 0), 0); level.y = was; }
  /** Somebody takes one of the cars that stand here. */
  release(car: Car) { const i = this.cars.indexOf(car); if (i < 0) return false; this.cars.splice(i, 1); this.traffic.unpark(car); car.mesh?.removeFromParent(); return true; }

  // ---- what stops people and cars ----------------------------------------------------------------
  private walls() {
    const add = (x0: number, x1: number, z0: number, z1: number, lo?: number, hi?: number, tall = true) => { const o = solid((x0 + x1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (z1 - z0) / 2, 0, tall); o.lo = lo; o.hi = hi; return this.solids.add(o); };
    const { x0, x1, z0, z1 } = G, L = LIFT, d = L.door;
    add(x0 - 0.3, x0 + INNER, z0, z1); add(x1 - INNER, x1 + 0.3, z0, z1); add(x0, x1, z0 - 0.3, z0 + INNER);
    add(UP[1], DOWN[0], RAMP.z0, z1); add(DOWN[1], DOWN[1] + INNER, RAMP.z0, z1, undefined, 6.5);
    add(DOWN[0], DOWN[1], z1 - 0.3, z1, 6.5); add(DOWN[1], L.x0, z1 - 0.3, z1); add(x0, DOWN[0], RAMP.z0 - 0.2, RAMP.z0, undefined, 3);
    // The lift shaft, with a gap on either side for the doors.
    add(L.x0 - 0.3, L.x0, L.z0 - 0.15, z1);
    for (const z of [L.z0 - 0.08, z1 - 0.15]) { add(L.x0, L.x - d, z - 0.1, z + 0.1); add(L.x + d, L.x1 + 0.4, z - 0.1, z + 0.1); }
    const shut = (z: number, lo?: number, hi?: number) => add(L.x - d, L.x + d, z - 0.1, z + 0.1, lo, hi);
    shut(z1 - 0.15, undefined, 3.4); shut(z1 - 0.15, 7); shut(L.z0 - 0.08, 3.4, 7);
    for (const [y, z, out, lo, hi] of [[G.street, z1 - 0.15, 1, 3.4, 7], [G.below, L.z0 - 0.08, -1, undefined, 3.4], [G.roof, L.z0 - 0.08, -1, 7, undefined]] as const) this.doors.push({ leaves: [], solid: shut(z, lo, hi), open: 0, y, z, out });
    for (const [x, z] of Garage.pillars) add(x - 0.24, x + 0.24, z - 0.24, z + 0.24, undefined, 3.4, false);
    for (const [x, z] of Garage.lamps) add(x - 0.1, x + 0.1, z - 0.1, z + 0.1, 7, undefined, false);
    for (const x of [231.45, 240.15]) add(x - 0.08, x + 0.08, -18.5, -18.34, 7, undefined, false);
    // Out in front: the island between the two lanes, and the planters.
    add(220.95, 221.45, 14, 18.6, undefined, undefined, false); for (const [a, b] of Garage.beds) add(a, b, 15.2, 16.3, undefined, undefined, false);
  }
  static readonly pillars = [7.25, 1.45, -4.35].flatMap((z, i) => [[230.35, z], [240.75, [5.45, -0.35, -6.15][i]]] as [number, number][]);
  static readonly lamps: [number, number][] = [[230.35, 1.45], [240.75, -0.35], [226.6, -23.1], [221.6, -9.3]];
  static readonly beds: [number, number][] = [[227, 231.5], [233.5, 238]];

  // ---- above the ground ----------------------------------------------------------------------------
  private build() {
    const night = new NightBuilder(), b = new Lean(), flat = new Builder(), stone = new Builder(), lit = new Builder(), glass = new Builder(), always = new Builder(), words = new THREE.Group(), { x0, x1, z0, z1, street: s, roof: r } = G, L = LIFT;
    const text = (t: string, x: number, y: number, z: number, high: number, color: number, o: { ry?: number; wide?: number; side?: number; flat?: boolean } = {}) => {
      const { geo } = lettering(t, { high, wide: o.wide ?? 30, deep: o.flat ? 0.02 : 0.1, color, side: o.side }); const m = new THREE.Mesh(geo, letterMaterial); m.position.set(x, y, z); m.rotation.y = o.ry ?? 0; words.add(m);
    };
    // The three closed sides: pale walls behind a screen of timber fins, with climbers finding their way up.
    slope(b, [[z0, 3.8], [z1, 3.8], [z1, s + 1], ...[...STEPS].reverse().map(z => [z, upRamp(z) + 1] as [number, number]), [RAMP.z0 - 0.4, TOP], [z0, TOP]], INNER, STONE, x0 + 0.2);
    block(b, x0, x1, 3.8, TOP, z0, z0 + INNER, STONE); block(b, x1 - INNER, x1, 3.8, TOP, z0 + INNER, z1, STONE);
    for (const y of [6.1, 9.1]) { block(b, x0 - 0.14, x0 - 0.02, y, y + 0.1, z0, z1, FRAME); block(b, x1 + 0.02, x1 + 0.14, y, y + 0.1, z0, L.z0 - 0.6, FRAME); block(b, x0, x1, y, y + 0.1, z0 - 0.14, z0 - 0.02, FRAME); }
    const fin = (x: number, z: number, flat: boolean, i: number) => { const top = 10.7 + 0.35 * Math.sin(i * 0.37); b.box(flat ? 0.1 : 0.26, top - 4.7, flat ? 0.26 : 0.1, i % 9 === 4 ? TEAL : shade(TIMBER, [0, -0.05, 0.04][i % 3]), x, 4.7, z); };
    for (let i = 0; i < 64; i++) { const z = z0 + 0.3 + i * 0.6; if (z < z1) fin(x0 - 0.27, z, false, i); if (z < L.z0 - 0.7) fin(x1 + 0.27, z, false, i + 3); }
    for (let i = 0; i < 48; i++) fin(x0 + 0.4 + i * 0.6, z0 - 0.27, true, i);
    for (let i = 0; i < 26; i++) { const side = i % 3, u = (i * 0.618) % 1, tall = 1.6 + 3.4 * ((i * 0.37) % 1), x = side === 0 ? x0 - 0.44 : side === 1 ? x1 + 0.44 : x0 + 2 + u * 25, z = side === 2 ? z0 - 0.44 : z0 + 2 + u * 30; for (let k = 0; k < tall / 0.42; k++) b.sphere(0.3 - 0.02 * k, [LEAF, 0x6d9159, 0x7c9d5d, 0x4f7548][(i + k) % 4], x + (side === 2 ? 0.16 * Math.sin(k * 2 + i) : 0), 4.8 + k * 0.42, z + (side < 2 ? 0.16 * Math.sin(k * 2 + i) : 0), { seg: 7, rings: 5, [side === 2 ? 'sz' : 'sx']: 0.5 }); }
    // The two ramps: one open to the sky, the other going down under the roof.
    ramp(flat, x0 + INNER, UP[1], upRamp, TAR); ramp(flat, DOWN[0], DOWN[1], downRamp, TAR); ramp(b, DOWN[0], DOWN[1], z => downRamp(z) + HEAD, PALE, true);
    block(b, UP[1], DOWN[0], 0.6, TOP, RAMP.z0, z1, STONE); block(b, DOWN[1], DOWN[1] + INNER, 0.6, r - 0.35, RAMP.z0, z1, STONE);
    for (const z of STEPS) if (z > RAMP.z0 + 1) { block(b, UP[1] - 0.05, UP[1] - 0.01, upRamp(z) + 0.4, upRamp(z) + 0.52, z - 0.35, z + 0.05, GOLD); block(b, DOWN[0] + 0.01, DOWN[0] + 0.05, downRamp(z) + 0.4, downRamp(z) + 0.52, z - 0.35, z + 0.05, GOLD); }
    for (const z of [9, 3, -3]) { for (const x of [DOWN[0] + 0.06, DOWN[1] - 0.06]) always.box(0.06, 0.1, 1.5, WARM, x, downRamp(z) + 2.5, z); const k = (upRamp(z - 0.5) - upRamp(z + 0.5)); arrow(b, (UP[0] + UP[1]) / 2, upRamp(z) + 0.01, z, 0, Math.atan(k)); arrow(b, (DOWN[0] + DOWN[1]) / 2, downRamp(z) + 0.01, z, 0, -Math.atan(k * 0.83)); }
    // The roof: the parking deck, its parapets and everything that stands on it.
    for (const [a, c, e, f] of [[x0 + INNER, x1 - INNER, z0 + INNER, RAMP.z0], [DOWN[0], L.x0 - 0.3, RAMP.z0, z1 - 0.3], [L.x0 - 0.3, x1 - INNER, RAMP.z0, L.z0 - 0.18]]) { block(b, a, c, r - 0.34, r - 0.1, e, f, DECK); block(flat, a, c, r - 0.1, r, e, f, DECK); }
    block(b, DOWN[0], L.x0, downRamp(z1) + HEAD, TOP, z1 - 0.3, z1, PALE); block(b, x0, DOWN[1] + INNER, TOP + 0.5, TOP + 1.15, z1 - 0.42, z1 + 0.06, TIMBER); for (const x of [x0 + 0.2, UP[1] + 0.2, DOWN[1] + 0.2]) block(b, x - 0.2, x + 0.2, s - 0.5, TOP + 1.2, z1 - 0.4, z1 + 0.02, STONE);
    for (const [a, c, e, f] of [[x0 - 0.04, x0 + INNER + 0.04, z0, RAMP.z0], [x1 - INNER - 0.04, x1 + 0.04, z0, L.z0 - 0.3], [x0, x1, z0 - 0.04, z0 + INNER + 0.04], [UP[1] - 0.04, DOWN[0] + 0.04, RAMP.z0, z1 - 0.4], [DOWN[1] + 0.5, L.x0, z1 - 0.36, z1 + 0.08]]) block(b, a, c, TOP, TOP + 0.08, e, f, FRAME);
    this.marks(b, BAYS.roof, r, WHITE); arrow(b, 224, r + 0.005, -13.6, Math.PI / 2); arrow(b, 235.5, r + 0.005, 2, 0);
    for (let i = 0; i < 5; i++) { const x = 228.2 + i * 2.6; block(b, x, x + 2.2, r, r + 0.5, 12.9, 13.65, TIMBER); for (const k of [0.4, 1.1, 1.8]) shrub(b, x + k, r + 0.45, 13.26, 0.36, i + k * 5); }
    for (let i = 0; i < 6; i++) { const z = 10 - i * 3.4; block(b, 221.5, 222.2, r, r + 0.45, z - 1.2, z + 1.2, TIMBER); for (const k of [-0.75, 0, 0.75]) shrub(b, 221.85, r + 0.4, z + k, 0.36, i * 2 + k * 4); }
    for (const [x, z] of Garage.lamps) { b.cyl(0.13, 0.16, 0.3, FRAME, x, r, z, { seg: 10 }); b.cyl(0.05, 0.07, 3.9, FRAME, x, r + 0.2, z, { seg: 8 }); for (const k of [-1, 1]) { b.box(0.9, 0.07, 0.24, FRAME, x + k * 0.5, r + 4.06, z); lit.box(0.66, 0.03, 0.18, WARM, x + k * 0.56, r + 4.03, z); } night.halo(x, r + 4, z, 0.8, 0xffe1ae, 0.5); }
    // A light roof with panels for the sun over the back row.
    for (const x of [231.45, 240.15]) { b.cyl(0.08, 0.1, 2.9, FRAME, x, r, -18.42, { seg: 10 }); b.box(0.1, 0.12, 5.3, FRAME, x, r + 2.86, -20.9, { rx: 0.09 }); } b.box(14.6, 0.07, 5.5, PALE, 235.8, r + 3.02, -20.9, { rx: 0.09 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) b.box(1.95, 0.05, 2.45, 0x2c4460, 235.8 + (i - 2.5) * 2.3, r + 3.1 + (j ? -0.115 : 0.115), -20.9 + (j ? 1.28 : -1.28), { rx: 0.09 });
    // The front: a lit hall behind glass, and the name over it.
    block(b, DOWN[1] + INNER, L.x0 - 0.3, s - 0.4, s + 0.12, z1 - 2, z1, 0xb7ab98); block(b, DOWN[1] + INNER, L.x0 - 0.3, s, downRamp(z1) + HEAD, z1 - 2.1, z1 - 2, 0xd9b98c); block(b, DOWN[1] + INNER, L.x0 - 0.3, 8.05, downRamp(z1) + HEAD, z1 - 2, z1 - 0.3, PALE);
    const a = DOWN[1] + INNER, wide = L.x0 - 0.3 - a, panes = 7;
    for (let i = 0; i <= panes; i++) b.box(0.09, 3.35, 0.16, FRAME, a + wide * i / panes, s + 0.12, z1 - 0.12); for (const y of [s + 0.12, s + 2.6, s + 3.4]) b.box(wide, 0.08, 0.14, FRAME, a + wide / 2, y, z1 - 0.12); glass.box(wide, 3.3, 0.03, 0x9fc3c3, a + wide / 2, s + 0.14, z1 - 0.12);
    b.box(5.4, 1.05, 0.7, TIMBER, a + 4, s + 0.12, z1 - 1.45, { r: 0.03 }); b.box(5.6, 0.07, 0.84, WHITE, a + 4, s + 1.17, z1 - 1.42, { r: 0.02 }); for (const k of [0, 1, 2]) { b.box(0.5, 0.34, 0.05, 0x26363a, a + 2.3 + k * 1.7, s + 1.3, z1 - 1.5); b.box(1.45, 0.95, 0.05, [TEAL, GOLD, 0xc2523c][k], a + 2.3 + k * 1.75, s + 2.05, z1 - 1.95); b.box(1.1, 0.16, 0.04, WHITE, a + 2.3 + k * 1.75, s + 2.5, z1 - 1.91); }
    for (const x of [a + 0.8, a + 8, a + wide - 0.9]) { b.cyl(0.24, 0.19, 0.5, PALE, x, s + 0.12, z1 - 0.95, { seg: 12 }); shrub(b, x, s + 0.6, z1 - 0.95, 0.42, x * 3 | 0); } b.box(3.1, 0.44, 0.55, TEAL, a + 11, s + 0.3, z1 - 1.4, { r: 0.08 }); b.box(3.1, 0.55, 0.16, TEAL, a + 11, s + 0.6, z1 - 1.75, { r: 0.06 });
    for (let i = 0; i < 5; i++) always.box(1.7, 0.03, 0.12, 0xfff0cf, a + 1.5 + i * (wide - 3) / 4, 8.0, z1 - 1.1); lit.box(wide - 0.1, 3.2, 0.02, 0xf2c888, a + wide / 2, s + 0.16, z1 - 1.97);
    text('SKYLINE PARKING', a + wide / 2, r - 0.1, z1 + 0.02, 0.78, 0xfffaf0, { side: TEAL }); text('ROOF', (UP[0] + UP[1]) / 2, TOP + 0.64, z1 + 0.08, 0.36, 0xfffaf0); text('DOWN', (DOWN[0] + DOWN[1]) / 2, TOP + 0.64, z1 + 0.08, 0.36, 0xfffaf0);
    for (const [x, t] of [[(UP[0] + UP[1]) / 2, 'ROOF'], [(DOWN[0] + DOWN[1]) / 2, 'UNDERGROUND']] as const) if (t === 'UNDERGROUND') { block(b, x - 1.9, x + 1.9, 8.42, 9.1, z1 + 0.02, z1 + 0.1, BLUE); text(t, x, 8.6, z1 + 0.11, 0.34, 0xfffaf0, { flat: true, wide: 3.3 }); }
    b.box(wide + 0.6, 0.1, 1.7, TIMBER, a + wide / 2, s + 3.55, z1 + 0.85); b.box(wide + 0.7, 0.14, 0.08, FRAME, a + wide / 2, s + 3.53, z1 + 1.72); for (let i = 0; i < 6; i++) { const x = a + 1.2 + i * (wide - 2.4) / 5; lit.cyl(0.12, 0.12, 0.03, WARM, x, s + 3.5, z1 + 0.9, { seg: 12 }); night.pool(x, z1 + 1.2, 1.7, 0xffdca0, { y: s + 0.03, strength: 0.34 }); }
    // The lift tower at the corner, with a P that is seen from the avenue.
    const t0 = L.x0 - 0.16, t1 = x1 + 0.02, u0 = L.z0 - 0.16, u1 = z1 + 0.02, high = 12.9, P = 14.1;
    block(b, x1 - INNER, x1 + 0.02, TOP, high, u0, u1, 0xc9c2b4); for (const [x, z] of [[t0, u0], [t0, u1], [t1, u0], [t1, u1]]) b.box(0.16, high - 3.9, 0.16, FRAME, x, 3.9, z); for (const y of [6.7, 8.9, 11, high - 0.12]) { for (const z of [u0, u1]) b.box(t1 - t0, 0.12, 0.12, FRAME, (t0 + t1) / 2, y, z); b.box(0.12, 0.12, u1 - u0, FRAME, t0, y, (u0 + u1) / 2); }
    for (const z of [L.z0 - 0.08, z1 - 0.15]) for (const [m, n, lo] of [[L.x0, L.x - L.door, 0], [L.x + L.door, x1 - INNER, 0], [L.x - L.door, L.x + L.door, 2.35]]) for (const [y0, y1] of z > 12 ? [[s, r], [r, high]] : [[r, high]]) { if (y0 === r && z > 12 && lo) block(glass, m, n, r, high, z - 0.02, z + 0.02, 0x9fc3c3); else block(glass, m, n, y0 + lo, y1, z - 0.02, z + 0.02, 0x9fc3c3); }
    block(glass, L.x0 - 0.1, L.x0 - 0.06, r, high, L.z0, z1 - 0.15, 0x9fc3c3); block(b, L.x0 - 0.3, L.x0, 0.6, r, L.z0 - 0.2, z1, PALE); block(b, L.x0, x1 - INNER, CEIL, r, L.z0 - 0.18, L.z0 - 0.02, PALE); block(b, L.x0, x1 - INNER, 0.6, s, z1 - 0.28, z1, STONE);
    block(b, t0 - 0.3, t1 + 0.3, high, high + 0.18, u0 - 0.3, u1 + 0.3, FRAME); b.box(2.5, 2.5, 2.5, BLUE, L.x, P - 0.95, L.z, { r: 0.1 }); for (let k = 0; k < 4; k++) text('P', L.x + Math.sin(k * TAU / 4) * 1.25, P - 0.55, L.z + Math.cos(k * TAU / 4) * 1.25, 1.7, 0xfffaf0, { ry: k * TAU / 4 });
    night.halo(L.x, P + 0.3, L.z, 3.4, 0x9fc8ff, 0.35);
    // The ground in front: tarmac for the lanes up to the road, and paving for people.
    const edge: [number, number][] = [[231, 21.9], [230, 21.3], [228, 20.3], [226, 19.55], [224, 19.45], [222, 19.35], [220, 20], [218, 20.8], [216, 21.9], [215.7, 22]];
    flat.slab([[215.7, z1 - 0.9], [UP[0], z1 - 0.9], [226.3, z1 - 0.9], ...edge.filter(p => p[0] <= 226)].reverse() as [number, number][], 0.5, TAR, 0, s - 0.5, 0); stone.slab([[226, z1 - 0.1], [245.3, z1 - 0.1], [245.3, 20.3], [231, 20.3], ...edge.filter(p => p[0] >= 226)].reverse() as [number, number][], 0.5, 0xcfc4b2, 0, s - 0.5, 0);
    block(b, 225.9, 226.1, s - 0.3, s + 0.02, z1, 19.5, WHITE); arrow(b, (UP[0] + UP[1]) / 2, s + 0.005, 16.6, 0); arrow(b, (DOWN[0] + DOWN[1]) / 2, s + 0.005, 16.6, 0);
    block(b, 220.95, 221.45, s - 0.1, s + 0.16, 14, 18.6, STONE); for (const [k, x] of [[-1, 221.06], [1, 221.34]]) { b.box(0.2, 1.15, 0.34, TEAL, x, s + 0.16, 16.5 + k * 0.5, { r: 0.03 }); always.box(0.012, 0.14, 0.2, 0xffe7b4, x + k * 0.106, s + 1, 16.5 + k * 0.5); b.box(0.24, 0.95, 0.24, GOLD, x - k * 0.08, s + 0.16, 15 + k * 0.3, { r: 0.03 }); b.box(0.07, 3, 0.07, WHITE, x - k * 0.08, s + 1, 15 + k * 0.3, { rz: -k * 0.1 }); for (const y of [1.7, 2.5, 3.3]) b.box(0.078, 0.32, 0.078, 0xc2523c, x - k * 0.08 + k * 0.1 * (y - 1) * 0.98, s + y, 15 + k * 0.3, { rz: -k * 0.1 }); }
    for (const [c, e] of Garage.beds) { block(b, c, e, s - 0.1, s + 0.5, 15.2, 16.3, TIMBER); block(b, c - 0.04, e + 0.04, s + 0.5, s + 0.56, 15.16, 16.34, WHITE); for (let i = 0; i < 6; i++) shrub(b, c + 0.45 + i * (e - c - 0.9) / 5, s + 0.48, 15.75, 0.46, i + c); }
    // A dark end to the ramp for those too far off to see the floor below.
    this.plug = new THREE.Mesh(new THREE.PlaneGeometry(DOWN[1] - DOWN[0], 4).translate((DOWN[0] + DOWN[1]) / 2, 2.6, RAMP.z0 + 0.03), new THREE.MeshBasicMaterial({ color: 0x3b3d3a })); this.group.add(this.plug);
    const add = (g: THREE.BufferGeometry, mat: THREE.Material, shadow: boolean) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = shadow; this.group.add(m); return m; };
    add(texture(b.geometry(), SKINS), wallMaterial, true); add(paved(flat.geometry(), Surf.Asphalt), floorMaterial, true).castShadow = false; add(paved(stone.geometry(), Surf.Slabs), floorMaterial, true).castShadow = false; add(glass.geometry(), shopGlass, false).renderOrder = 1; add(always.geometry(), MAT.glow, false); this.nightly.push(add(lit.geometry(), nightLens, false)); this.group.add(words);
    const lights = night.build(); this.group.add(lights); this.nightly.push(lights);
    for (const m of words.children as THREE.Mesh[]) m.castShadow = false;
  }
  private marks(b: Builder, bays: Bay[], y: number, color: number) {
    for (const [i, q] of bays.entries()) {
      b.push(q.x, y, q.z, q.rot); for (const s of [-1, 1]) b.box(0.1, 0.03, 4.9, color, s * 1.45, -0.02, 0); b.box(1.7, 0.12, 0.17, 0xb7ab98, 0, 0, 2.3, { r: 0.03 });
      if (i === 7) b.box(1.1, 0.03, 1.1, BLUE, 0, -0.018, -1.2); b.pop();
    }
  }

  // ---- under the ground -----------------------------------------------------------------------------
  private below() {
    const b = new Lean(), flat = new Builder(), lamps = new Builder(), words = new THREE.Group(), { x0, x1, z0, z1, below: y } = G, L = LIFT, a = x0 + INNER, c = x1 - INNER, n = z0 + INNER;
    block(flat, a, c, y - 0.3, y, n, RAMP.z0, FLOOR); block(flat, DOWN[1] + INNER, L.x0, y - 0.3, y, RAMP.z0, z1, FLOOR); block(flat, L.x0, c, y - 0.3, y, RAMP.z0, L.z0 - 0.02, FLOOR); block(flat, UP[1], DOWN[1] + INNER, y - 0.3, y, RAMP.z0 - 0.02, RAMP.z0 + 0.12, FLOOR);
    block(b, a, c, CEIL, CEIL + 0.3, n, RAMP.z0, PALE); block(b, DOWN[1], L.x0, CEIL, CEIL + 0.3, RAMP.z0, z1, PALE); block(b, L.x0, c, CEIL, CEIL + 0.3, RAMP.z0, L.z0 - 0.02, PALE);
    // White walls with a band of colour that runs all the way round.
    const wall = (p: number, q: number, e: number, f: number, along: 'x' | 'z', face: 1 | -1) => { block(b, p, q, y, CEIL, e, f, PALE); const k = 0.012; for (const [lo, hi, col] of [[0.9, 1.25, TEAL], [1.31, 1.38, GOLD], [0, 0.16, FRAME]] as const) if (along === 'x') block(b, p, q, y + lo, y + hi, face > 0 ? f - 0.1 : e - k, face > 0 ? f + k : e + 0.1, col); else block(b, face > 0 ? q - 0.1 : p - k, face > 0 ? q + k : p + 0.1, y + lo, y + hi, e, f, col); };
    wall(x0, a, n, RAMP.z0, 'z', 1); wall(c, x1, n, L.z0 - 0.2, 'z', -1); wall(a, c, z0, n, 'x', 1); wall(a, UP[1] + 0.05, RAMP.z0, RAMP.z0 + 0.3, 'x', -1); wall(DOWN[1] + INNER, L.x0 - 0.3, z1 - INNER, z1, 'x', -1); wall(DOWN[1] + 0.1, DOWN[1] + INNER, RAMP.z0 + 0.05, z1 - INNER, 'z', 1);
    for (const [i, [x, z]] of Garage.pillars.entries()) { b.cyl(0.24, 0.24, CEIL - y, PALE, x, y, z, { seg: 18 }); b.cyl(0.25, 0.25, 0.7, [TEAL, GOLD, 0xc2523c][i >> 1], x, y + 0.5, z, { seg: 18 }); b.cyl(0.42, 0.25, 0.3, PALE, x, CEIL - 0.3, z, { seg: 18 }); const { geo } = lettering('ABC'[i >> 1] + (i % 2 + 1), { high: 0.34, wide: 0.5, deep: 0.02, color: 0x37403f }), m = new THREE.Mesh(geo, letterMaterial); m.position.set(x + (i % 2 ? -0.245 : 0.245), y + 1.55, z); m.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; words.add(m); }
    for (const z of [7.25, 1.45, -4.35]) block(b, DOWN[1] + INNER, c, CEIL - 0.22, CEIL, z - 0.16, z + 0.16, STONE);
    block(b, c, x1, y, 3.9, L.z0 - 0.2, z1, PALE); block(b, L.x0, c, 0.5, 0.62, L.z0, z1, FRAME); for (const [p, q] of [[L.x0, L.x - L.door], [L.x + L.door, c]]) block(b, p, q, y, CEIL, L.z0 - 0.18, L.z0 - 0.02, TEAL); block(b, L.x - L.door, L.x + L.door, y + 2.35, CEIL, L.z0 - 0.18, L.z0 - 0.02, TEAL); // the front of the shaft
    // Services along the ceiling: a duct, the red sprinkler pipe and trays of light.
    b.box(0.7, 0.34, 21, 0xb9bfbd, 233.9, CEIL - 0.58, 0.9, { r: 0.04 }); for (let i = 0; i < 7; i++) { b.box(0.76, 0.4, 0.06, 0x98a19f, 233.9, CEIL - 0.61, -8 + i * 3); b.box(0.04, 0.3, 0.04, FRAME, 233.5, CEIL - 0.28, -7 + i * 3); } b.cyl(0.05, 0.05, 21, 0xb8432f, 237.6, CEIL - 10.8, 0.9, { seg: 8, rx: Math.PI / 2 }); for (let i = 0; i < 6; i++) b.cyl(0.03, 0.06, 0.14, 0xb8432f, 237.6, CEIL - 0.48, -7 + i * 3.3, { seg: 8 });
    const tray = (x: number, z: number, l: number, along: boolean) => { b.box(along ? 0.26 : l, 0.07, along ? l : 0.26, FRAME, x, CEIL - 0.3, z); lamps.box(along ? 0.18 : l - 0.1, 0.03, along ? l - 0.1 : 0.18, 0xfff3d8, x, CEIL - 0.325, z); };
    for (const z of [9.8, 4.4, -1.4, -7]) { tray(235.6, z, 2.4, true); tray(229.2, z, 2.4, false); tray(242, Math.min(z, 7), 2.4, false); } for (const x of [219, 224, 229, 234, 239, 243]) tray(x, -14, 2.4, false); for (const x of [231, 237]) tray(x, -21, 2.4, false);
    this.marks(b, BAYS.below, y, WHITE); arrow(b, 235.6, y + 0.005, 3.5, 0); arrow(b, 235.6, y + 0.005, -5.5, 0); arrow(b, 226.5, y + 0.005, -13.4, Math.PI / 2); arrow(b, 221.5, y + 0.005, -16.5, -Math.PI / 2);
    const sign = (t: string, x: number, h: number, z: number, ry: number, wide: number, color: number) => { b.push(x, h, z, ry); b.box(wide, 0.46, 0.06, color, 0, 0, 0, { r: 0.02 }); b.pop(); const { geo } = lettering(t, { high: 0.24, wide: wide - 0.3, deep: 0.02, color: 0xfffaf0 }), m = new THREE.Mesh(geo, letterMaterial); m.position.set(x + Math.sin(ry) * 0.032, h + 0.11, z + Math.cos(ry) * 0.032); m.rotation.y = ry; words.add(m); };
    sign('WAY OUT', (DOWN[0] + DOWN[1]) / 2, CEIL - 0.52, RAMP.z0 - 0.1, Math.PI, 2, 0x3f7a4d); sign('LIFT', L.x, y + 2.5, L.z0 - 0.24, Math.PI, 1.5, BLUE);
    b.box(0.55, 0.85, 0.2, 0xc2523c, a + 0.11, y + 1.5, -14); b.cyl(0.1, 0.1, 0.5, 0xc2523c, a + 0.15, y + 0.5, -15, { seg: 10 }); for (const x of [217.4, 219]) { b.cyl(0.3, 0.24, 0.55, TIMBER, x, y, -10, { seg: 14 }); shrub(b, x, y + 0.5, -10, 0.45, x * 2 | 0); }
    for (const [g, mat] of [[texture(b.geometry(), SKINS), wallMaterial], [paved(flat.geometry(), Surf.Asphalt), cellarMaterial], [lamps.geometry(), MAT.glow]] as [THREE.BufferGeometry, THREE.Material][]) { const m = new THREE.Mesh(g, mat); m.receiveShadow = mat === wallMaterial; this.cellar.add(m); } this.cellar.add(words);
  }

  // ---- the lift -------------------------------------------------------------------------------------
  private cabin() {
    const b = new Builder(), glow = new Builder(), w = 3.0, d = 2.84; b.box(w, 0.1, d, 0x8a9896, 0, -0.1, 0); b.box(w, 0.1, d, PALE, 0, 2.5, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(0.08, 2.5, 0.08, FRAME, x * (w / 2 - 0.04), 0, z * (d / 2 - 0.04)); for (const x of [-1, 1]) b.cyl(0.025, 0.025, d - 0.3, 0xc9b88a, x * (w / 2 - 0.1), 0.95 - (d - 0.3) / 2, 0, { seg: 8, rx: Math.PI / 2 });
    b.box(0.05, 0.6, 0.26, 0x26363a, w / 2 - 0.08, 1.0, 0.75); for (const k of [0, 1, 2]) glow.box(0.02, 0.09, 0.09, WARM, w / 2 - 0.115, 1.09 + k * 0.16, 0.75); glow.cyl(0.5, 0.5, 0.02, 0xfff0cf, 0, 2.47, 0, { seg: 20 });
    this.lift.add(new THREE.Mesh(b.geometry(), MAT.solid), new THREE.Mesh(glow.geometry(), MAT.glow)); this.lift.position.set(LIFT.x, cab.y, LIFT.z);
    for (const door of this.doors) for (const s of [-1, 1]) {
      const f = new Builder(), g = new Builder(), l = new THREE.Group(), e = LIFT.door; for (const x of [0.03, e - 0.03]) f.box(0.06, 2.3, 0.05, FRAME, x, 0, 0); for (const y of [0, 2.24]) f.box(e, 0.06, 0.05, FRAME, e / 2, y, 0); g.box(e - 0.1, 2.2, 0.02, 0x9fc3c3, e / 2, 0.05, 0);
      l.add(new THREE.Mesh(f.geometry(), MAT.solid), new THREE.Mesh(g.geometry(), shopGlass)); l.position.set(LIFT.x + (s < 0 ? -e : 0), door.y, door.z); l.userData = { x: l.position.x, s }; door.leaves.push(l); (door.y === G.below ? this.cellar : this.group).add(l);
    }
  }
  /** Which storey the cab stands at: 0 under the ground, 1 at the street, 2 on the roof. */
  private static floors = [G.below, G.street, G.roof] as const;
  private static names = ['Underground', 'Street', 'Roof'];
  get moving() { return Math.abs(cab.y - this.goal) > 1e-3; }
  riding(p: { x: number; z: number }) { return inLift(p.x, p.z); }
  /** The two places the lift can take somebody from here. */
  choices(p: { x: number; z: number }) { if (!inLift(p.x, p.z) || this.moving) return undefined; const at = Garage.floors.findIndex(y => Math.abs(y - cab.y) < 0.5); return [2, 1, 0].filter(i => i !== at).map(i => ({ label: Garage.names[i], go: () => { this.goal = Garage.floors[i]; } })); }

  /** The lift and its doors. */
  step(dt: number, p: { x: number; y: number; z: number; carSeat?: unknown }) {
    const gap = Math.hypot(p.x - LIFT.x, p.z - LIFT.z), within = inLift(p.x, p.z), at = Garage.floors.findIndex(y => Math.abs(y - p.y) < 1.2);
    // It comes for whoever walks up to it, and waits with its doors open.
    if (!within && !p.carSeat && gap < 6.5 && at >= 0 && !this.moving) this.goal = Garage.floors[at];
    const shut = this.doors.every(d => d.open < 0.02);
    if (this.moving && shut) { const left = this.goal - cab.y; this.speed = Math.min(this.speed + dt * 1.6, 2.1, Math.sqrt(2 * 1.5 * Math.abs(left)) + 0.05); cab.y = Math.abs(left) < this.speed * dt ? this.goal : cab.y + Math.sign(left) * this.speed * dt; } else this.speed = 0;
    for (const d of this.doors) {
      const clear = Math.hypot(p.x - LIFT.x, p.z - d.z) > 0.9, want = !this.moving && Math.abs(cab.y - d.y) < 0.01 && Math.abs(p.y - d.y) < 1.2 && !p.carSeat && gap < 5.5;
      if (want) d.open = Math.min(1, d.open + dt * 1.5); else if (clear || within) d.open = Math.max(0, d.open - dt * 1.7);
      d.solid.open = d.open > 0.75; const u = d.open * d.open * (3 - 2 * d.open) * (LIFT.door - 0.06); for (const l of d.leaves) l.position.x = l.userData.x + l.userData.s * u;
    }
    this.lift.position.y = cab.y;
  }
  /** What is drawn, for somebody at `p` who looks from `eye`. */
  show(p: { x: number; y: number; z: number }, night: number, eye?: { x: number; z: number }) {
    const here = eye ?? p, far = Math.hypot(here.x - 223.7, here.z - 8), low = p.y < G.street - 0.05 && inGarage(p.x, p.z);
    this.cellar.visible = low || far < 75; this.plug.visible = !this.cellar.visible; this.group.visible = Math.hypot(here.x - 230, here.z) < 900;
    for (const o of this.nightly) o.visible = night > 0.25;
    for (const c of this.cars) if (c.mesh) c.mesh.visible = c.y > 5 || low || far < 30;
  }
  /** What the camera has to keep to under the ground. */
  view(p: { x: number; y: number; z: number }, eye: { x: number; z: number }) {
    const lift = inLift(p.x, p.z), deep = THREE.MathUtils.clamp((G.street - 0.1 - p.y) / 2.4, 0, 1);
    if (!(lift ? p.y < G.street - 0.1 : under(p.x, p.y, p.z))) return undefined;
    const over = (x: number, z: number) => !inGarage(x, z) ? Infinity : x > DOWN[0] - 0.3 && x < DOWN[1] + 0.3 && z > RAMP.z0 ? downRamp(z) + HEAD : CEIL;
    const top = lift ? cab.y + 2.4 : Math.min(over(eye.x, eye.z), over(p.x, p.z) + Math.max(0, eye.z - p.z) * 0.17) - 0.3;
    return { deep, lamp: 2.8, x: 230.5, wide: 13.7, top, white: true };
  }
  /** Is there a roof over this spot for somebody at this height? */
  static covered(p: { x: number; y: number; z: number }) { return inLift(p.x, p.z) || under(p.x, p.y, p.z) ? (x: number, z: number) => inGarage(x, z) : undefined; }
}
