// Dresses the valley from the shared road graph: buildings that face their street, lamps, street
// trees, woodland, benches and signposts. Nothing here has a position that ignores the roads.

import { carParks } from './carparks';
import { rescueStation } from './rescue';
import { kerbs, type Kerbs } from './transit';
import * as THREE from 'three';
import { Builder, MAT, shade } from '../gfx/builder';
import { Lean } from './lean';
import { NightBuilder } from '../gfx/night';
import { signMesh } from '../gfx/labels';
import { bench, wasteBin } from '../gfx/models';
import { tree, floweringTree, palm } from '../gfx/trees';
import { drift, spruce } from '../gfx/understory';
import { BOUNDS, BUS_STOPS, DISTRICTS, PADS, PLAZAS, railAt } from './plan';
import { KERB, Network, riverAt, type Edge } from './network';
import { Terrain, coastZ, noise, smooth } from './terrain';
import { leaved, sprigged } from './foliage';
import { Flock } from './flock';
import { Solids, solid, type Solid } from './solids';
import { backDoorX, house, houseGeometry, type House, type Roof } from './buildings';
import { houseFar } from './buildings-far';
import { buildBridge } from './bridges';
import { CORNERS, cornerNear } from './corner';
import { terraceReach, terracesOf, yardOf } from './details';
import { Clutter, loosen, washing } from './furniture';
import type { Place } from './folk';
import { plazaAt } from './paving';
import { Signs } from './signs';
import { along, corners, doorstep, squares, type Lot, type Town } from './town';
import { park, parkKinds, type Park, type Perch } from './park';
import { coastKinds, seaside, type Seaside } from './seaside';
import { stations } from './railway';
import { openGround } from './upland';
import { harbour, type Harbour } from './port';
import { inWorks, lorryway } from './wharf';
import { uplandKinds, uplands, type Uplands } from './uplands';
import { deckAt, pondAt, rosesAt, sandAt } from './parkland';
import { gardenKinds } from './garden-kit';
import { Racks } from './racks';
import { gardens, type Garden, type Homestead } from './gardens';

type Style = NonNullable<House['style']>;
const PLASTER = [0xe4cda4, 0xd9a981, 0xcfd0b4, 0xe8dcc2, 0xc98d73, 0xb7c2b5, 0xe0b98a];
const BRICK = [0xa85f48, 0x9c5a4b, 0xb97a55, 0x8f5d51];
const TRIM = [0xf0e3c8, 0xe6d6b4, 0xf4ecd9, 0x5c4a3e];
const ROOFS = [0xa0523d, 0x8a4a3c, 0x5f6a63, 0x6d5a4d, 0x4f5e66, 0xb06a48];
const ACCENT = [0x3f6b62, 0xb24d3e, 0xd39a3f, 0x4c6687, 0x7c4a5e, 0x5f7f4c, 0x2f5560];

/** Forty-two houses, each with its own proportions. A street mixes them so neighbours differ. */
export const HOUSES: (House & { style: Style })[] = (() => {
  const out: (House & { style: Style })[] = [];
  const pick = <T,>(a: T[], i: number) => a[((i % a.length) + a.length) % a.length];
  const add = (style: Style, i: number, w: number, d: number, floors: number, roof: Roof, ground: House['ground'], o: Partial<House> = {}) => {
    const brick = o.brick ?? false;
    out.push({ style, w, d, floors, roof, ground, brick, wall: pick(brick ? BRICK : PLASTER, i * 3 + floors), trim: pick(TRIM, i), roofColor: pick(ROOFS, i * 5 + 1), accent: pick(ACCENT, i * 2 + floors), seed: i * 17 + floors * 5 + style.length, footing: 3.6, ...o });
  };
  add('town', 0, 8.4, 9.4, 3, 'mansard', 'shop', { trade: 'hat', bay: true });
  add('town', 1, 10.6, 10, 4, 'flat', 'arcade', { trade: 'book', brick: true });
  add('town', 2, 6.8, 9, 3, 'gable', 'shop', { trade: 'tea' });
  add('town', 3, 11.8, 9.6, 2, 'terrace', 'shop', { trade: 'frame', trim: 0xf0e3c8 });
  add('town', 4, 7.6, 10, 4, 'mansard', 'shop', { trade: 'clock', bay: true, brick: true });
  add('town', 5, 9.2, 9, 3, 'dutch', 'shop', { trade: 'bread' });
  add('town', 6, 5.8, 9.4, 4, 'flat', 'shop', { trade: 'key', wall: 0x9fb0a4 });
  add('town', 7, 12.6, 10, 3, 'hip', 'arcade', { trade: 'music', bay: true });
  add('town', 8, 7.2, 8.4, 2, 'step', 'shop', { trade: 'cheese', brick: true });
  add('town', 9, 9.8, 9.6, 4, 'hip', 'shop', { trade: 'bottle', wall: 0xe3c391 });
  add('old', 10, 5.4, 7.6, 2, 'cross', 'shop', { trade: 'wool', bay: true, timber: true, wall: 0xeddcb8 });
  add('old', 11, 6.6, 7.2, 3, 'gable', 'shop', { trade: 'bread', wall: 0xd99b74 });
  add('old', 12, 4.8, 7.8, 3, 'cross', 'home', { timber: true, wall: 0xe5c79a });
  add('old', 13, 7.4, 7, 2, 'step', 'shop', { trade: 'fish', brick: true });
  add('old', 14, 5.8, 8.2, 2, 'hip', 'home', { wall: 0xc4cbb2 });
  add('old', 15, 6.2, 7.4, 3, 'cross', 'shop', { trade: 'toy', timber: true, wall: 0xe9d9bd, roofColor: 0x8a4a3c });
  add('old', 16, 8.2, 6.8, 2, 'gable', 'arcade', { trade: 'pot', wall: 0xe0b98a });
  add('old', 17, 5.2, 7, 3, 'gable', 'home', { wall: 0xcf8f78 });
  add('old', 18, 6.9, 7.8, 2, 'cross', 'shop', { trade: 'boot', bay: true, wall: 0xdccaa6, trim: 0x5c4a3e });
  add('old', 19, 4.6, 6.8, 2, 'gable', 'home', { brick: true });
  add('home', 20, 8.2, 7.4, 2, 'gable', 'home');
  add('home', 21, 9.6, 7.8, 1, 'hip', 'home', { wall: 0xdfc7a2 });
  add('home', 22, 7, 8.6, 2, 'cross', 'home', { wall: 0xb9c6ba });
  add('home', 23, 10.2, 7.2, 2, 'gable', 'home', { brick: true });
  add('home', 24, 8.8, 8, 1, 'cross', 'home', { timber: true, wall: 0xe9dabb });
  add('home', 25, 7.8, 7.4, 2, 'hip', 'home', { wall: 0xd8a184 });
  add('home', 26, 9, 7, 2, 'cross', 'home', { wall: 0xe8dcc2, roofColor: 0x5f6a63 });
  add('home', 27, 6.8, 7.2, 1, 'gable', 'home', { wall: 0xc9b48e });
  add('works', 28, 14.6, 11, 1, 'saw', 'plain', { brick: true });
  add('works', 29, 11.4, 10.4, 2, 'gable', 'plain', { brick: true });
  add('works', 30, 12.8, 9.8, 1, 'gable', 'plain', { wall: 0xa9b1a6, roofColor: 0x4f5e66 });
  add('works', 31, 10, 10.6, 2, 'saw', 'plain', { wall: 0xc79c74 });
  add('town', 32, 6.2, 9.2, 3, 'dutch', 'shop', { trade: 'lamp', bay: true, wall: 0xc98d73 });
  add('town', 33, 8.8, 9.4, 4, 'step', 'shop', { trade: 'paper', brick: true });
  add('town', 34, 7.8, 9, 3, 'terrace', 'shop', { trade: 'flower', bay: true, wall: 0xe8dcc2 });
  add('old', 35, 5.6, 7.4, 2, 'dutch', 'shop', { trade: 'flower', bay: true, wall: 0xb7c2b5 });
  add('old', 36, 6, 7.6, 3, 'step', 'shop', { trade: 'lamp', brick: true });
  add('old', 37, 7, 7.2, 2, 'terrace', 'shop', { trade: 'tea', wall: 0xe4cda4 });
  // Apartments: a brick block, a tall one under a mansard, a long low one with a roof garden, a corner house.
  add('flat', 38, 12.4, 9.4, 4, 'flat', 'plain', { brick: true, balconies: [0, 2, 5], trim: 0xf0e3c8 });
  add('flat', 39, 10.8, 9.6, 5, 'mansard', 'plain', { wall: 0xdcc49b, balconies: [1, 3], roofColor: 0x5f6a63 });
  add('flat', 40, 14, 9, 3, 'terrace', 'plain', { wall: 0xb7c2b5, balconies: [0, 1, 4, 5], trim: 0xf4ecd9 });
  add('flat', 41, 11.6, 8.8, 3, 'hip', 'plain', { wall: 0xcf8f78, balconies: [0, 4], accent: 0x2f5560 });
  // The hillside village: stone below, boards above, and a balcony under a wide roof.
  const slate = 0x5b6468, shingle = 0x7d6150;
  add('alp', 42, 8.2, 8.4, 2, 'cross', 'home', { wall: 0xefe4cc, roofColor: shingle, accent: 0x3f6b55, trim: 0xf0e3c8 });
  add('alp', 43, 9.6, 8.8, 3, 'cross', 'home', { wall: 0xe6d3ae, roofColor: slate, accent: 0x9c4a3c, trim: 0xf4ecd9 });
  add('alp', 44, 7, 7.8, 2, 'cross', 'home', { wall: 0xe9dcc6, roofColor: 0x6b5a4c, accent: 0x35606c, trim: 0xe6d6b4 });
  add('alp', 45, 8.8, 8, 2, 'cross', 'home', { wall: 0xdcc7a0, roofColor: slate, accent: 0x7a5a2f, trim: 0xf0e3c8 });
  return out;
})();

/** Streets that were composed by hand: which buildings, in order from where the road begins. */
const ROWS: Record<string, number[]> = {
  'market-d:1': [34, 1, 5, 33, 2, 7, 32], 'lantern-w:-1': [8, 0, 32, 3, 9, 6, 5], 'quay-n:1': [2, 33, 34, 6, 0], 'harbour-n:-1': [4, 32, 7, 8, 34, 5],
  'market-o:-1': [18, 10, 36, 35, 16, 15], 'market-o:1': [11, 37, 13, 10, 18], 'bakers:1': [35, 10, 13, 16, 36, 11, 15, 18, 37], 'bakers:-1': [16, 15, 11, 35, 13, 10, 37, 36, 18],
  // Apartments look over the park and the orchard, with houses between them.
  'parkstreet:1': [38, 34, 40, 39, 0, 41], 'park-o:1': [41, 25, 38], 'park-m:1': [40, 26, 39, 20], 'orchard:-1': [41, 23, 22, 40, 24, 26, 25, 20],
};

interface Frontage { styles: Style[]; setback: number; gap: [number, number]; sides?: [boolean, boolean]; fill?: number }
/** What stands along each road: [left side, right side] seen from where the road begins. */
const FRONT: Record<string, Frontage> = {
  'market-d': { styles: ['town'], setback: 0.75, gap: [0.3, 1.2] }, 'market-e': { styles: ['town'], setback: 0.75, gap: [0.3, 1.4] },
  'lantern-w': { styles: ['town'], setback: 0.75, gap: [0.3, 1.2] }, 'lantern-e': { styles: ['town'], setback: 0.75, gap: [0.3, 1.6] },
  'quay-s': { styles: ['town', 'old'], setback: 0.75, gap: [0.4, 2.4] }, 'quay-n': { styles: ['town'], setback: 0.75, gap: [0.4, 1.4] },
  'harbour-s': { styles: ['town', 'old'], setback: 0.75, gap: [0.4, 2.2] }, 'harbour-n': { styles: ['town'], setback: 0.75, gap: [0.3, 1.2] },
  'station-s': { styles: ['town', 'works'], setback: 0.8, gap: [0.6, 2.6] }, parkstreet: { styles: ['town'], setback: 0.75, gap: [0.6, 2] },
  'corniche-w': { styles: ['home', 'old'], setback: 1.6, gap: [2.4, 6], sides: [true, false] }, 'corniche-b': { styles: ['old', 'town'], setback: 0.9, gap: [0.8, 3.4], sides: [true, false] },
  'corniche-m': { styles: ['town', 'old'], setback: 0.9, gap: [0.6, 3], sides: [true, false] }, 'corniche-e': { styles: ['works', 'town'], setback: 1.2, gap: [2, 5], sides: [true, false] },
  'market-w': { styles: ['old'], setback: 0.6, gap: [0.2, 1.4] }, 'market-o': { styles: ['old'], setback: 0.7, gap: [0.2, 1.2] },
  fig: { styles: ['old'], setback: 0.6, gap: [0.2, 2] }, bakers: { styles: ['old'], setback: 0.6, gap: [0.2, 1.4] },
  chapel: { styles: ['old'], setback: 0.7, gap: [0.6, 3.4] }, mill: { styles: ['old', 'home'], setback: 0.9, gap: [1.2, 5] },
  tailor: { styles: ['old'], setback: 0.5, gap: [0.6, 3] }, print: { styles: ['town', 'old'], setback: 0.6, gap: [0.6, 3] }, fountain: { styles: ['town', 'old'], setback: 0.6, gap: [0.8, 3.4] },
  westway: { styles: ['home'], setback: 4.2, gap: [4.6, 7.4] }, 'park-w': { styles: ['home'], setback: 3.8, gap: [4.4, 7] },
  cape: { styles: ['home'], setback: 5, gap: [8, 20] }, hill: { styles: ['home'], setback: 4.6, gap: [5, 13] },
  orchard: { styles: ['home'], setback: 4, gap: [4.6, 7] }, 'park-m': { styles: ['home'], setback: 4, gap: [4.4, 7] }, 'park-o': { styles: ['home'], setback: 4, gap: [4.4, 7] }, 'park-e': { styles: ['home'], setback: 4, gap: [4.6, 8] },
  terrace: { styles: ['home', 'old'], setback: 3.2, gap: [4.4, 8] }, airfield: { styles: ['home', 'works'], setback: 4, gap: [6, 14] },
  'east-low': { styles: ['home'], setback: 4, gap: [6, 16] }, 'east-mid': { styles: ['alp'], setback: 3, gap: [5, 11] }, well: { styles: ['alp'], setback: 1.8, gap: [2.6, 6] }, 'terrace-n': { styles: ['alp'], setback: 2.6, gap: [3.4, 8] }, 'west-low': { styles: ['home'], setback: 4, gap: [8, 18] },
  'lantern-p': { styles: ['works'], setback: 2.2, gap: [2, 6] }, 'port-s': { styles: ['works'], setback: 2.4, gap: [2.4, 7] }, 'port-n': { styles: ['works'], setback: 2.4, gap: [2.4, 7] },
  cargo: { styles: ['works'], setback: 3, gap: [6, 16], sides: [true, false] },
};

function random(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Every road, square and wood draws from its own shuffle, so changing one leaves the others as they were. */
const shuffle = (key: string) => { let h = 7331; for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619); return random(h); };
const inPark = (x: number, z: number) => x > -44 && x < 56 && z > -66 && z < 32;
const onPad = (x: number, z: number, gap: number) => PADS.some(p => { const g = p.w > 34 ? gap : Math.min(gap, 1); return Math.abs(x - p.x) < p.w / 2 + g && Math.abs(z - p.z) < p.d / 2 + g; }) || !!railAt(x, z, 3.4);

function lamp(tall: boolean) {
  const b = new Lean(), iron = 0x35494a;
  if (tall) {
    b.lathe([[0.24, 0], [0.22, 0.18], [0.12, 0.3], [0.1, 0.9], [0.065, 1.1], [0.05, 3.5]], iron, 0, 0, 0, { seg: 8 });
    b.torus(0.1, 0.03, iron, 0, 1.12, 0, { rx: Math.PI / 2, seg: 8, rings: 4 });
    b.box(0.07, 0.07, 0.74, iron, 0, 3.4, 0.3); b.box(0.05, 0.05, 0.55, iron, 0, 3.06, 0.2, { rx: -0.7 });
    b.cone(0.27, 0.24, iron, 0, 3.28, 0.66, { seg: 7 });
    b.cyl(0.13, 0.17, 0.26, 0xf6dfa8, 0, 3.04, 0.66, { seg: 7 });
    b.cyl(0.18, 0.18, 0.04, iron, 0, 3.01, 0.66, { seg: 7 });
  } else {
    b.cyl(0.05, 0.08, 1.7, 0x6d4d38, 0, 0, 0, { seg: 6 });
    b.box(0.28, 0.05, 0.28, 0x6d4d38, 0, 1.68, 0); b.box(0.19, 0.28, 0.19, 0xf6dfa8, 0, 1.73, 0);
    b.cone(0.23, 0.18, 0x5c4031, 0, 2.01, 0, { seg: 4, ry: Math.PI / 4 });
  }
  return b.geometry();
}
function lampLight(tall: boolean) { const b = new Lean(); tall ? b.cyl(0.15, 0.185, 0.24, 0xffdf9f, 0, 3.05, 0.66, { seg: 7 }) : b.box(0.21, 0.26, 0.21, 0xffd592, 0, 1.74, 0); return b.geometry(); }
const make = (f: (b: Builder) => void) => { const b = new Lean(); f(b); return b.geometry(); };

export interface Scenery { flock: Flock; /** Is this somebody's mown garden? */ lawn: (x: number, z: number) => boolean; bikes: Racks; solids: Solids; group: THREE.Group; houses: number; lots: Solid[]; clutter: Clutter; places: Place[]; signs: Signs; shops: Lot[]; rail: ReturnType<typeof stations>; kerbs: Kerbs; port: Harbour; gardens: Garden[]; park: Park; coast: Seaside; heights: Uplands }

/** Everything that stands on the land. It is raised a piece at a time, so that the page stays alive meanwhile. */
export function* raiseScenery(net: Network, terrain: Terrain, small = false): Generator<void, Scenery> {
  const group = new THREE.Group(), flock = new Flock(), solids = new Solids(), lots: Solid[] = [];
  const night = new NightBuilder(), statics = new Lean(), glow = new Builder();
  group.add(flock.group);

  for (const [i, h] of HOUSES.entries()) {
    const b = new Lean(), lit = new Builder(), far = new Builder();
    house(b, lit, h); houseFar(far, h);
    flock.kind('house' + i, { near: houseGeometry(b, h), far: far.geometry(), lit: lit.geometry(), nearRange: 62, farRange: 430, radius: 9 }); yield;
  }
  for (const [i, c] of CORNERS.entries()) { flock.kind('corner' + i, { ...cornerNear(c), nearRange: 72, farRange: 460, radius: 9 }); yield; }
  const leafFar = (r: number, y: number, h: number, c: number, seg = 6) => leaved(make(b => { b.sphere(r, c, 0, y, 0, { seg, rings: 4, sy: h }); b.cyl(0.12, 0.18, y, 0x6d4f3b, 0, 0, 0, { seg: 4 }); }), true);
  for (let i = 0; i < 4; i++) {
    flock.kind('oak' + i, { near: sprigged(leaved(make(b => tree(b, 1, i * 3 + 1, 'park'))), 620, 0.17), far: leafFar(1.35, 2.35, 0.86, [0x5f8a4a, 0x6f9650, 0x7a8f45, 0x55804c][i]), nearRange: 52, farRange: 400, radius: 3, leaf: true });
    flock.kind('street' + i, { near: sprigged(leaved(make(b => tree(b, 1, i * 2 + 1, 'street'))), 700, 0.17), far: leafFar(1.25, 2.6, 0.9, [0x66904c, 0x75994f, 0x5c874a, 0x83954c][i]), nearRange: 52, farRange: 300, radius: 3, leaf: true });
  }
  for (let i = 0; i < 3; i++) flock.kind('spruce' + i, { near: leaved(make(b => { b.push(-i * 5, 0, -i * 3); spruce(b, i * 5, 0, i * 3, 1); b.pop(); })), far: leaved(make(b => { b.cone(1.15, 3.7, [0x3f6b52, 0x4a7455, 0x3a6350][i], 0, 0.5, 0, { seg: 6 }); b.cyl(0.1, 0.14, 0.6, 0x5e4635, 0, 0, 0, { seg: 4 }); })), nearRange: 60, farRange: 430, radius: 4, leaf: true });
  yield;
  flock.kind('blossom', { near: sprigged(leaved(make(b => floweringTree(b, 1, 3))), 260, 0.125), far: leafFar(1.05, 1.9, 0.8, 0xe3a3ab), nearRange: 42, farRange: 260, radius: 3, leaf: true });
  flock.kind('palm', { near: make(b => palm(b, 1.35, 0.2)), far: make(b => { b.cyl(0.09, 0.15, 4, 0x9a7450, 0.2, 0, 0, { seg: 5 }); b.cone(1.6, 0.9, 0x5f8f4d, 0.35, 3.9, 0, { seg: 6 }); }), nearRange: 56, farRange: 320, radius: 4, leaf: true });
  flock.kind('bush', { near: sprigged(leaved(make(b => { b.sphere(0.5, 0x7f9f4c, 0, 0.34, 0, { seg: 8, sy: 0.86 }); b.sphere(0.38, 0x93b058, 0.4, 0.28, 0.12, { seg: 7 }); b.sphere(0.36, 0x6f8f47, -0.38, 0.26, -0.06, { seg: 7 }); b.sphere(0.27, 0x86a551, 0.05, 0.26, 0.42, { seg: 7 }); })), 170, 0.11), nearRange: 44, farRange: 0, radius: 1, leaf: true });
  flock.kind('hedge', { near: sprigged(leaved(make(b => { b.box(2.3, 0.86, 0.66, 0x5b7f47, 0, -0.1, 0, { r: 0.2 }); for (let i = 0; i < 6; i++) b.sphere(0.27, [0x668c4c, 0x547841][i % 2], -0.95 + i * 0.38, 0.72, (i % 2 ? 0.08 : -0.08), { seg: 6, rings: 4 }); })), 260, 0.085), far: leaved(make(b => { b.box(2.3, 0.9, 0.7, 0x5b7f47, 0, -0.1, 0); })), nearRange: 38, farRange: 140, radius: 2, leaf: true });
  for (const kind of ['garden', 'bank', 'alpine'] as const) flock.kind('drift-' + kind, { near: make(b => drift(b, 0, 0, 0, 1, kind)), nearRange: 34, farRange: 0, radius: 1, leaf: true, shadow: false });
  yield;
  flock.kind('rock', { near: make(b => { for (const [r, x, y, z, c] of [[0.8, 0, 0.2, 0, 0x8d8b7e], [0.5, 0.75, 0.08, 0.3, 0x9a9688], [0.36, -0.6, 0.05, 0.42, 0x7f8078]]) { const g = new THREE.IcosahedronGeometry(r, 0); g.scale(1, 0.78, 0.9); b.custom(g, c, x, y, z, { ry: r * 9 }); } }), nearRange: 90, farRange: 0, radius: 2 });
  flock.kind('bench', { near: make(b => bench(b)), nearRange: 46, farRange: 0, radius: 1 });
  flock.kind('bin', { near: make(b => wasteBin(b, 0x4e7568)), nearRange: 38, farRange: 0, radius: 1 });
  flock.kind('lamp', { near: lamp(true), lit: lampLight(true), nearRange: 95, farRange: 0, radius: 1 });
  flock.kind('pathlamp', { near: lamp(false), lit: lampLight(false), nearRange: 60, farRange: 0, radius: 1 });

  for (let i = 0; i < 3; i++) flock.kind('washing' + i, { near: loosen(make(b => washing(b, 5.5, i * 2 + 2)), 0), nearRange: 70, farRange: 0, radius: 3 });
  yield; gardenKinds(flock);
  yield; parkKinds({ flock }); yield; coastKinds({ flock }); yield; uplandKinds({ flock }); yield;

  // ---- buildings -------------------------------------------------------------------------------
  let houses = 0;
  const inPlaza = (x: number, z: number, gap: number) => !!plazaAt(x, z, gap);
  const clear = (o: Solid, gap: number, keepSquares = true) => {
    const nu = Math.ceil(o.hw / 1.5), nv = Math.ceil(o.hd / 1.5);
    let lo = Infinity, hi = -Infinity;
    for (let i = -nu; i <= nu; i++) for (let j = -nv; j <= nv; j++) {
      const u = i / nu * o.hw, v = j / nv * o.hd, x = o.x + u * o.c + v * o.s, z = o.z - u * o.s + v * o.c;
      const hit = net.query(x, z);
      if (hit && hit.d < gap) return undefined;
      if (riverAt(x, z).d < 3 || z > coastZ(x) - 24 || onPad(x, z, 14) || inPark(x, z) || (keepSquares && inPlaza(x, z, 0.1))) return undefined;
      if (x < BOUNDS.x0 + 6 || x > BOUNDS.x1 - 6 || z < BOUNDS.z0 + 6) return undefined;
      const y = terrain.landHeight(x, z); lo = Math.min(lo, y); hi = Math.max(hi, y);
    }
    return { lo, hi };
  };
  const order: Record<string, number[]> = {};
  for (const [i, h] of HOUSES.entries()) (order[h.style] ??= []).push(i);
  const recent: number[] = [], built: Lot[] = [], clutter = new Clutter(), signs = new Signs(), places: Place[] = [], homes: Homestead[] = [];
  const bikes = new Racks(flock);
  const town: Town = { net, terrain, solids, lots, flock, night, clutter, signs, places, bikes, rand: shuffle('corners'), clear };
  const raise = (i: number, o: Solid, x: number, y: number, z: number, ry: number, rand: () => number) => {
    const h = HOUSES[i], warm = 0.93 + rand() * 0.12;
    solids.add(o); lots.push(o); houses++; built.push({ o, y, ry, h, kind: i });
    const yard = yardOf(h);
    if (yard) solids.add(solid(x + yard.x * o.c + yard.z * o.s, z - yard.x * o.s + yard.z * o.c, yard.hw, yard.hd, ry));
    // Steps down from the doors at the back and the sides, wherever the land falls away and they come out of it.
    if (h.style !== 'alp') for (const t of terracesOf(h, backDoorX(h))) {
      const r = terraceReach(t), c = Math.cos(t.ry), s = Math.sin(t.ry), at = (a: number, q: number) => { const lx = t.x + a * c + q * s, lz = t.z - a * s + q * c; return [x + lx * o.c + lz * o.s, z - lx * o.s + lz * o.c] as const; };
      const [px, pz] = at(r.x, r.z); if (Math.min(...[-1, 1].map(k => terrain.ground(...at(r.x + k * r.hw * 0.8, r.z * 2)))) < y - 0.45) solids.add(solid(px, pz, r.hw, r.hd, ry + t.ry));
    }
    flock.add('house' + i, x, y, z, ry, 1, new THREE.Color(warm, warm * (0.97 + rand() * 0.05), warm * (0.94 + rand() * 0.09)).getHex());
  };
  // The businesses' own plots, and the pavement in front of their doors and gates, are kept clear.
  const claims = terrain.lots.plots.flatMap(l => l.claims());
  for (const o of claims) solids.add(o);
  houses += corners(town, net.junctions); yield;
  // Houses that face the squares, wherever a side of one isn't a street.
  const squareRand = shuffle('squares');
  for (const p of PLAZAS) if (p.key !== 'skyline') for (let k = 0; k < p.poly.length; k++) {
    const [ax, az] = p.poly[k], [bx, bz] = p.poly[(k + 1) % p.poly.length], l = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / l, tz = (bz - az) / l;
    const nx = -tz, nz = tx, ry = Math.atan2(nx, nz), pool = order[p.key === 'oldtown' || p.key === 'clock' ? 'old' : 'town'].filter(i => HOUSES[i].trade);
    for (let s = 0.4, n = k * 3; s < l - 4;) {
      const i = pool[(n * 5 + k) % pool.length], h = HOUSES[i], m = s + h.w / 2, x = ax + tx * m - nx * (h.d / 2 + 0.3), z = az + tz * m - nz * (h.d / 2 + 0.3);
      const o = solid(x, z, h.w / 2 + 0.12, h.d / 2 + 0.12, ry, true), lot = s + h.w < l + 1 ? clear(o, 0.35) : undefined, y = terrain.ground(ax + tx * m + nx * 0.4, az + tz * m + nz * 0.4) - 0.02;
      n++;
      if (!lot || lot.hi - y > 1.4 || y - lot.lo > 3.5 || solids.hits(o, 0.2)) { s += 0.9; continue; }
      raise(i, o, x, y, z, ry, squareRand); s += h.w + 0.5 + squareRand() * 0.9;
    }
  }
  const build = (e: Edge, side: 1 | -1, f: Frontage) => {
    const row = ROWS[e.key + ':' + side] ?? [], rand = shuffle(e.key + side); let turn = 0;
    const f0 = e.span ? e.span.s0 : Infinity, f1 = e.span ? e.span.s1 : -Infinity;
    for (let s = e.t0 + 1.6 + rand() * 2, tries = 0; s < e.t1 - 3;) {
      const style = f.styles[rand() < 0.68 ? 0 : f.styles.length - 1], pool = order[style];
      let i = pool[Math.floor(rand() * pool.length)];
      for (let k = 0; k < 8 && recent.includes(i); k++) i = pool[Math.floor(rand() * pool.length)];
      if (row.length && tries < 3) i = row[turn % row.length];
      const h = HOUSES[i], mid = s + h.w / 2;
      if (mid + h.w / 2 > e.t1 - 1.2) { if (++tries > 5) break; s += 0.4; continue; }
      const set = h.style === 'flat' ? Math.max(3.4, f.setback) : f.setback, home = set > 2 && (h.ground === 'home' || h.style === 'flat');
      const back = set + (set > 2 ? rand() * 1.6 : rand() < 0.25 ? rand() * 0.9 : 0), out = side > 0 ? e.right : e.left;
      const lat = side * (out + back + h.d / 2), p = net.frame(e, mid, lat), front = net.frame(e, mid, side * out);
      const ry = Math.atan2(side * p.tz, -side * p.tx);
      const o = solid(p.x, p.z, h.w / 2 + 0.12, h.d / 2 + 0.12, ry, true);
      const lot = mid + h.w / 2 > f0 - 2 && mid - h.w / 2 < f1 + 2 ? undefined : clear(o, Math.min(0.5, f.setback - 0.2));
      const road = front.y + (e.foot ? 0 : KERB);
      let y = set > 2 && lot ? Math.max(road - 1.2, Math.min(road + 2.2, terrain.landHeight(p.x + o.s * h.d / 2, p.z + o.c * h.d / 2) + 0.12)) : road - 0.02;
      if (lot) y = Math.max(y, lot.hi - 1.4);
      if (!lot || y - road > 3 || y - lot.lo > 3.5 || solids.hits(o, 0.25)) { s += 1.6; tries = 0; continue; }
      raise(i, o, p.x, y, p.z, ry, rand); turn++;
      recent.push(i); if (recent.length > 5) recent.shift();
      if (home) homes.push({ road: e.key, o, h, x: p.x, y, z: p.z, ry, back });
      s = mid + h.w / 2 + f.gap[0] + rand() * (f.gap[1] - f.gap[0]);
      // Every so often leave an opening: an alley, a yard or a tree between two houses.
      if (f.setback < 2 && rand() < 0.17) s += 2.4 + rand() * 1.8;
      tries = 0;
    }
  };
  const land = (x: number, z: number) => terrain.ground(x, z);
  const free = (x: number, z: number, r: number, gap = 0.35) => { const hit = net.query(x, z); return (!hit || hit.d > gap) && !inPlaza(x, z, r + 0.3) && riverAt(x, z).d > 0.6 && !solids.near(x, z, r).some(o => Math.hypot(o.x - x, o.z - z) < r + Math.min(o.hw, o.hd) || pushTest(o, x, z, r)); };
  const pushTest = (o: Solid, x: number, z: number, r: number) => { const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + r && Math.abs(dx * o.s + dz * o.c) < o.hd + r; };
  // Main streets choose their plots first, then lanes and passages fill in behind them.
  const rank = (e: Edge) => e.kind === 'avenue' ? 0 : e.kind === 'street' ? 1 : e.kind === 'lane' ? 2 : 3;
  for (const e of [...net.edges].sort((a, b) => rank(a) - rank(b) || a.index - b.index)) {
    const f = FRONT[e.key.replace('path:', '')];
    if (f) for (const [k, side] of ([-1, 1] as const).entries()) if (f.sides?.[k] !== false) { build(e, side, f); yield; }
  }

  // Everyone's own ground, once all the houses are standing.
  const { gardens: yards, plots, dark } = gardens({ net, terrain, solids, flock, night, places, open: (x, z) => {
    const hit = net.query(x, z);
    return !(hit && hit.d < 0.18) && riverAt(x, z).d > 1.6 && z < coastZ(x) - 13 && !onPad(x, z, 6) && !inPark(x, z) && !inWorks(x, z) && !inPlaza(x, z, 0.4) && x > BOUNDS.x0 + 4 && x < BOUNDS.x1 - 4;
  } }, homes, shuffle); if (dark) group.add(dark);

  yield;
  const benches: Perch[] = [], lawns = (x: number, z: number) => pondAt(x, z) < 1 || rosesAt(x, z) < 0.6 || sandAt(x, z) < 0.6 || !!deckAt(x, z, 1);
  // ---- along the roads -------------------------------------------------------------------------
  /** Whether a garden gate or a driveway opens onto the pavement at this point: nothing is planted in front of one. */
  const gateway = (e: Edge, s: number, u: 1 | -1) => {
    const p = net.frame(e, s, u * (u > 0 ? e.right : e.left)), at = (q: { x: number; z: number }, half: number) => Math.hypot(q.x - p.x, q.z - p.z) < 5 && Math.abs((q.x - p.x) * p.tx + (q.z - p.z) * p.tz) < half;
    return yards.some(y => (y.gate && at(y.gate, 1.7)) || (y.drive && at({ x: y.drive.x + y.drive.s * y.drive.hd, z: y.drive.z + y.drive.c * y.drive.hd }, y.drive.hw + 0.5)));
  };
  /** Is there a bus stop on this side within so many metres? */
  const stopBy = (e: Edge, s: number, u: 1 | -1, near: number) => Object.values(BUS_STOPS).some(k => k.road === e.key && k.dir === -u && Math.abs(k.at - s) < near);
  /** Turn a kerbside tree, and prune it if need be, so that nobody on the top deck of a bus gets a branch in the face. */
  const pruned = (name: string, ry: number, scale: number, u: number, p: { tx: number; tz: number }, room: number) => {
    const at = flock.kinds.get(name)!.near.attributes.position, nx = u * p.tz, nz = -u * p.tx;
    let best = { ry, scale, tall: scale, over: Infinity };
    for (const [k, up] of [[1, 1], [1, 1.12], [0.92, 1.2], [0.84, 1.3], [0.76, 1.4]]) for (let n = 0; n < 12; n++) {
      const a = ry + n * Math.PI / 6, w = scale * k, tall = scale * up, c = Math.cos(a) * w, q = Math.sin(a) * w;
      let over = -Infinity;
      for (let i = 0; i < at.count; i++) if (at.getY(i) * tall < 4.25) over = Math.max(over, (at.getX(i) * c + at.getZ(i) * q) * nx + (at.getZ(i) * c - at.getX(i) * q) * nz - room);
      if (over < best.over - 0.02) best = { ry: a, scale: w, tall, over };
      if (best.over <= 0) return best;
    }
    return best;
  };
  const street = (e: Edge) => {
    const rand = shuffle('street ' + e.key), road = !e.foot, gap = e.kind === 'avenue' ? 21 : e.kind === 'street' ? 24 : e.kind === 'lane' ? 17 : e.kind === 'road' ? 38 : e.kind === 'trail' ? 40 : 24;
    let side: 1 | -1 = 1;
    for (let s = e.t0 + 5; s < e.t1 - 4; s += gap, side = -side as 1 | -1) {
      if (e.span && s > e.span.s0 - 2 && s < e.span.s1 + 2) continue;
      const wide = side > 0 ? e.right : e.left, use: 1 | -1 = wide - e.hw < 1.2 && road ? -side as 1 | -1 : side, w = use > 0 ? e.right : e.left;
      const lat = road ? use * (e.kind === 'lane' ? w - 0.2 : e.hw + 0.36) : use * (w + 0.32), p = net.frame(e, s, lat), y = road ? p.y + KERB : land(p.x, p.z);
      const ry = Math.atan2(use * p.tz, -use * p.tx), over = net.query(p.x, p.z);
      // Never in another street's carriageway, nor in the middle of a path that joins here.
      if (over && (road ? over.kerb < 0.12 : over.d < 0.12) || claims.some(o => pushTest(o, p.x, p.z, 0.15)) || lorryway(p.x, p.z) < 2.2 || (road && stopBy(e, s, use, 5))) continue;
      // The mouth of a path is where people turn in on bicycles; leave them the whole width of it.
      if (net.landings.some(q => q.edge === e && Math.abs(q.s - s) < 3.4) || (road && [1.4, 2.8].some(k => { const q = net.query(p.x + p.tx * k, p.z + p.tz * k), r = net.query(p.x - p.tx * k, p.z - p.tz * k); return !!(q?.edge?.foot && q.d < 0.4) || !!(r?.edge?.foot && r.d < 0.4); }))) continue;
      // Beside a bus stop the lamp hangs over the pavement, clear of the top deck.
      const lean = road && stopBy(e, s, use, 13) ? ry + Math.PI : ry;
      flock.add(road ? 'lamp' : 'pathlamp', p.x, y, p.z, lean);
      solids.add(solid(p.x, p.z, 0.1, 0.1));
      if (road) night.fixture(p.x + Math.sin(lean) * 0.66, y + 3.12, p.z + Math.cos(lean) * 0.66, 0.42, 0xffdca4, e.kind === 'road' ? 8.4 : 7.6, 0.9);
      else night.fixture(p.x, y + 1.86, p.z, 0.3, 0xffcf8c, 5.4, 0.72);
    }
    if (!road && e.kind !== 'trail' && e.kind !== 'yard') for (let s = e.t0 + 9; s < e.t1 - 6; s += 19) {
      if (e.span && s > e.span.s0 - 3 && s < e.span.s1 + 3) continue;
      const u: 1 | -1 = rand() < 0.5 ? 1 : -1, p = net.frame(e, s, u * ((u > 0 ? e.right : e.left) + 0.75)), ry = Math.atan2(u * p.tz, -u * p.tx);
      if (!free(p.x, p.z, 0.6, 0.3) || lawns(p.x, p.z)) continue;
      flock.add('bench', p.x, land(p.x, p.z), p.z, ry); solids.add(solid(p.x, p.z, 0.82, 0.28, ry));
      benches.push({ x: p.x, y: land(p.x, p.z), z: p.z, ry, label: 'Sit down', kind: 'beach', seat: 0.5, outX: p.x + Math.sin(ry) * 0.75, outZ: p.z + Math.cos(ry) * 0.75 });
      if (rand() < 0.4) { const q = net.frame(e, s + 1.4, u * ((u > 0 ? e.right : e.left) + 0.7)); if (free(q.x, q.z, 0.3, 0.3)) { flock.add('bin', q.x, land(q.x, q.z), q.z); solids.add(solid(q.x, q.z, 0.25, 0.25)); } }
    }
    if (e.kind === 'avenue' || e.kind === 'street') for (const u of [1, -1] as const) {
      const w = u > 0 ? e.right : e.left;
      for (let s = e.t0 + (u > 0 ? 9.5 : 13); s < e.t1 - 6; s += e.kind === 'avenue' ? 13 : 17) {
        if (e.span && s > e.span.s0 - 3 && s < e.span.s1 + 3) continue;
        if (rand() < 0.16) continue;
        const sea = e.key.startsWith('corniche') && u > 0;
        if ((e.kind === 'street' && w - e.hw < 2.2) || inPlaza(net.frame(e, s, u * (w + 1.4)).x, net.frame(e, s, u * (w + 1.4)).z, 0)) continue;
        const clear = sea ? s : [s, s + 2.2, s - 2.2, s + 4].find(q => q < e.t1 - 6 && !gateway(e, q, u)); if (clear === undefined) continue;
        const p = net.frame(e, clear, u * (sea ? w + 1.3 : e.hw + 0.62));
        if (solids.near(p.x, p.z, 1).some(o => pushTest(o, p.x, p.z, 0.8)) || (!sea && terrain.lots.distance(p.x, p.z) < 1.5)) continue;
        const name = sea ? 'palm' : 'street' + Math.floor(rand() * 4), turn = rand() * 6.3, size = (sea ? 0.95 : 0.92) + rand() * 0.3;
        if (sea) flock.add(name, p.x, land(p.x, p.z) - 0.05, p.z, turn, size);
        else {
          const corner = clear < e.t0 + 14 || clear > e.t1 - 14, t = pruned(name, turn, size, u, p, stopBy(e, clear, u, 15) ? 0.5 : e.hw - e.spec.lane - (corner ? 1 : 0.6));
          // What pruning can't clear, planting a little farther from the kerb does.
          if (t.over > 0.02) { const back = Math.min(t.over, w - e.hw - 1.5); p.x -= u * p.tz * back; p.z += u * p.tx * back; }
          flock.add(name, p.x, p.y + KERB - 0.02, p.z, t.ry, t.scale, undefined, t.tall);
        }
        solids.add(solid(p.x, p.z, 0.15, 0.15));
      }
    }
  };
  for (const e of net.edges) { street(e); yield; }
  town.rand = shuffle('park');
  const green = park(town, (x, z, r, gap) => free(x, z, r, gap) && !deckAt(x, z, r + 0.2) && pondAt(x, z) > r);
  group.add(green.ground); yield;
  town.rand = shuffle('seaside');
  const shore = seaside(town, statics, glow); yield;
  town.rand = shuffle('uplands');
  const heights = uplands(town, statics, glow); yield; town.rand = shuffle('railway');
  const rail = stations(town, statics, glow); green.perches.push(...benches, ...shore.perches, ...heights.perches, ...rail.perches); yield; town.rand = shuffle('harbour');
  const port = harbour(town, statics, glow); green.perches.push(...port.perches);
  yield; town.rand = shuffle('kerbs'); const curb = kerbs(town, statics, glow); green.perches.push(...curb.perches);
  yield; carParks(town, terrain.lots.parks, statics, glow); rescueStation(town, terrain.lots.rescue, statics, glow);
  yield; town.rand = shuffle('plazas'); squares(town); yield;
  let n = 0;
  for (const lot of built) { town.rand = shuffle('door' + Math.round(lot.o.x) + ',' + Math.round(lot.o.z)); doorstep(town, lot); if (n++ % 20 === 0) yield; }
  for (const e of net.edges) { town.rand = shuffle('along ' + e.key); along(town, e); if (n++ % 6 === 0) yield; }
  yield; clutter.finish(); yield; group.add(clutter.group, signs.mesh(small)); yield;

  // ---- woodland, parkland and shore --------------------------------------------------------------
  const GAP = 4.9, rand = shuffle('woods'), wild = (x: number, z: number, r: number) => !plots.near(x, z, r + 0.4).some(o => pushTest(o, x, z, r + 0.4));
  for (let gx = BOUNDS.x0; gx < BOUNDS.x1; gx += GAP) for (let gz = (n++ % 8 || (yield), BOUNDS.z0); gz < 206; gz += GAP) {
    const x = gx + rand() * GAP, z = gz + rand() * GAP, roll = rand();
    const forest = smooth(-84, -124, z), beach = z > coastZ(x) - 30, water = riverAt(x, z).d;
    if (onPad(x, z, 9) || (terrain.paving?.height(x, z) !== undefined && rand() > 0.3) || (x > 238 && z > -100 && z < 176) || green.mown(x, z, 1.4) || inWorks(x, z) || openGround(x, z)) continue;
    const grove = smooth(0.34, 0.66, noise(x * 0.045 + 3, z * 0.045 + 8));
    let want = 0.08 + 0.72 * forest + (1 - forest) * 0.34 * grove;
    if (inPark(x, z)) want = 0.05 + 0.3 * grove;
    if (beach) want = 0;
    if (water < 9 && water > 0.8) want += 0.12;
    const hit = net.query(x, z);
    if (roll < want && (!hit || hit.d > 2.1) && water > 1.2 && terrain.depth(x, z) < -0.1 && wild(x, z, 0.9) && free(x, z, 1.3, 2.1)) {
      const y = terrain.landHeight(x, z), foot = terrain.ground(x, z), grade = Math.hypot(terrain.landHeight(x + 1.5, z) - y, terrain.landHeight(x, z + 1.5) - y) / 1.5;
      if (grade > 1.15) { if (rand() < 0.5) flock.add('rock', x, foot - 0.1, z, rand() * 6, 0.8 + rand() * 1.5); continue; }
      const cold = smooth(12, 40, y) * 0.8 + 0.12 * forest, scale = (forest > 0.5 ? 1.05 : 0.95) + rand() * 0.62;
      const name = rand() < cold ? 'spruce' + Math.floor(rand() * 3) : inPark(x, z) && rand() < 0.16 ? 'blossom' : 'oak' + Math.floor(rand() * 4);
      const k = 0.88 + rand() * 0.22;
      flock.add(name, x, foot - 0.12, z, rand() * 6.3, scale, new THREE.Color(k * (0.98 + rand() * 0.12), k, k * 0.94).getHex(), scale * (0.94 + rand() * 0.22));
      solids.add(solid(x, z, 0.17 * scale, 0.17 * scale));
    } else if ((!hit || hit.d > 0.7) && water > 0.7 && !beach && terrain.depth(x, z) < -0.05 && wild(x, z, 0.3) && free(x, z, 0.5, 0.7)) {
      const q = rand(), y = terrain.ground(x, z);
      // Nothing takes root over the shallow end of the railway tunnel: it would hang from the vault.
      const vault = Math.abs(x + 284) < 3.4 && z < -42 && z > -97, add: typeof flock.add = (...a) => { if (!vault) flock.add(...a); };
      if (q < 0.2) add('bush', x, y, z, rand() * 6, 0.6 + rand() * 0.6);
      else if (q < 0.62) add(water < 7 ? 'drift-bank' : y > 26 ? 'drift-alpine' : 'drift-garden', x, y, z, rand() * 6, 0.8 + rand() * 0.7);
      else if (q < 0.62 + 0.05 + 0.12 * smooth(20, 45, y)) add('rock', x, y - 0.12, z, rand() * 6, 0.4 + rand() * 0.8);
    }
  }

  // The airfield keeps its grass short, but flowers have the strip along the fence, and groves climb the hill behind it.
  const field = shuffle('airfield');
  for (let z = -160; z < 176; z += 2.6) {
    const y = (x: number, at: number) => terrain.ground(x, at);
    if (z > -82 && z < 160 && field() < 0.72) { const x = 322.2 + field() * 1.5; flock.add('drift-garden', x, y(x, z), z, field() * 6, 0.7 + field() * 0.5); }
    for (let k = 0; k < 2; k++) {
      const x = 326 + field() * 5, at = z + field() * 2.6, q = field();
      if (q < 0.4) flock.add('drift-garden', x, y(x, at), at, field() * 6, 0.8 + field() * 0.8);
      else if (q < 0.5) flock.add('bush', x, y(x, at), at, field() * 6, 0.6 + field() * 0.7);
    }
    for (let k = 0; k < 3; k++) {
      const x = 333 + field() * 21, at = z + field() * 2.6, grove = smooth(0.4, 0.62, noise(x * 0.04 + 9, at * 0.04 + 2));
      if (field() > 0.05 + 0.62 * grove) continue;
      const k2 = 0.88 + field() * 0.22, size = 1 + field() * 0.6;
      flock.add(field() < 0.3 ? 'spruce' + Math.floor(field() * 3) : 'oak' + Math.floor(field() * 4), x, y(x, at) - 0.15, at, field() * 6.3, size, new THREE.Color(k2 * 1.04, k2, k2 * 0.94).getHex(), size);
    }
  }

  for (const o of claims) solids.remove(o);

  // ---- signposts at each district ----------------------------------------------------------------
  for (const d of DISTRICTS) {
    const near = net.nearest(d.x, d.z, true), e = near.edge, kerb: 1 | -1 = e.right - e.hw > 1.2 ? 1 : -1, first = Math.min(e.t1 - 7, Math.max(e.t0 + 7, near.s));
    // Not across a way in, nor before a shop's front: a little farther along the road if need be.
    const place = (clear: number, side: number) => [0, 4, -4, 8, -8, 12, -12, 16, -16, 20, -20, 24, -24].map(q => first + q).find(q => {
      if (q < e.t0 + 5 || q > e.t1 - 5) return false;
      const a = net.frame(e, q, side * (e.hw + 0.35)), b = net.frame(e, q, side * (e.hw + 1.9));
      return !claims.some(o => pushTest(o, a.x, a.z, 0.5) || pushTest(o, b.x, b.z, 0.4)) && !solids.near(a.x, a.z, 2).some(o => pushTest(o, a.x, a.z, 0.7)) && !terrain.lots.all.some(l => l.distance(b.x, b.z) < clear);
    });
    const other = (kerb > 0 ? e.left : e.right) - e.hw > 1.2 ? -kerb as 1 | -1 : kerb, tries = [[4.5, kerb], [4.5, other], [2.2, kerb]] as const;
    const found = tries.find(([c, k]) => place(c, k) !== undefined), side = found?.[1] ?? kerb, s = found ? place(found[0], side)! : first;
    if (e.span && s > e.span.s0 - 3 && s < e.span.s1 + 3) continue;
    const p = net.frame(e, s, side * (e.hw + 1.15)), ry = Math.atan2(-p.tx, -p.tz);
    // One post at the kerb with the board overhead, so the pavement stays clear.
    const post = net.frame(e, s, side * (e.hw + 0.35));
    statics.push(p.x, p.y + KERB, p.z, ry);
    statics.box(0.13, 2.95, 0.13, 0x6d4d38, -side * 0.8, 0, 0, { r: 0.02 });
    statics.box(1.9, 0.56, 0.08, 0x7d5740, 0, 2.2, 0, { r: 0.03 }); statics.box(2.1, 0.09, 0.26, shade(d.tint, -0.1), 0, 2.76, 0, { r: 0.03 });
    statics.pop();
    solids.add(solid(post.x, post.z, 0.1, 0.1));
    for (const back of [0, 1]) {
      const face = signMesh(d.name, '#3b4d46', '#f7e8c6', 1.76, 0.44), a = ry + back * Math.PI;
      face.position.set(p.x + Math.sin(a) * 0.055, p.y + KERB + 2.48, p.z + Math.cos(a) * 0.055); face.rotation.y = a;
      group.add(face);
    }
  }

  // ---- crossings ----------------------------------------------
  for (const e of net.edges) if (e.span) buildBridge(e, net, terrain, statics, glow, night);
  yield; statics.addSpatialMeshes(group, 64); yield;
  const lights = night.build(); group.add(lights);
  const lit = new THREE.Mesh(glow.geometry(), MAT.glow); lit.visible = false; lit.name = 'lanterns'; group.add(lit);
  yield; flock.finish();
  return { flock, lawn: (x, z) => plots.near(x, z, 0.1).some(o => pushTest(o, x, z, 0.05)), solids, group, houses, lots, clutter, places, signs, shops: built, gardens: yards, park: green, coast: shore, heights, rail, port, bikes, kerbs: curb };
}
