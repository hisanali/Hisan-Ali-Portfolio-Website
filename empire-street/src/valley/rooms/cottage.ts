// The ground floor of a neighbour's house, from its bare measurements: plaster and panelling, a hearth,
// a kitchen, somewhere to sit, and whatever the people who live there love best. Ten kinds of household
// live in the city, in rooms that are all a little different. Everything is set out so that somebody can
// walk from the front door to every corner that isn't furnished.

import * as THREE from 'three';
import type { ItemKind } from '../../config/types';
import { Builder, MAT, shade } from '../../gfx/builder';
import type { DeedName } from '../../gfx/people/deeds';
import { BRASS, CREAM, IRON, PAPER, REACH, dice, goods, lantern, picture, piece, pot, shelf, trail, type Rand } from './props';
import { SETS, chest, item, lamp, rug, type Props, type SetKind } from './sets';
import type { Goods, Piece, RoomStyle } from './style';
import { floor, walls, type Side } from './surfaces';

/** What the walls of a house leave for its rooms, seen from the middle of the house with the street at +z. */
export interface Shape {
  x0: number; x1: number; z0: number; z1: number; high: number;
  /** The front door: its middle, half its width, and the outside of the wall it stands in. */
  door: number; half: number; face: number;
  /** Middles of the front windows, half their width, and their sill and head above the floor. */
  panes: number[]; pane: number; sill: number; head: number;
  /** More than one storey: a door leads to the stairs. */
  more: boolean;
}
export interface Box { x0: number; x1: number; z0: number; z1: number; /** Too tall to look over. */ tall?: boolean }
export interface Rest { x: number; z: number; ry: number; out: [number, number]; high: number; label: string }
export interface Cottage {
  group: THREE.Group;
  /** Skirting, posts, casings and curtains of each wall, hidden when somebody looks in over the top of it. */
  trim: Record<Edge, THREE.Object3D>; lid: THREE.Object3D;
  solid: Box[]; seats: Rest[];
  host: { x: number; z: number; ry: number; seat?: number; deed: DeedName; prop?: { y: number } };
  line: string; lamps: { x: number; y: number; z: number; k: number }[]; wall: number; floor: number;
}
type Edge = 'front' | 'back' | 'west' | 'east';
/** `hang` is for what is fixed to the wall behind: it goes out of sight together with that wall. */
type Hung = Props & { hang?: Builder };
type Draw = (p: Hung) => void;
/** Something to find a place for. `back` stands it against a wall, facing in; 'front' turns it to the wall, like a desk; 'free' stands in the open. */
interface Thing { hw: number; hd: number; stand: 'back' | 'front' | 'free'; /** Too tall for under a window. */ tall?: boolean; zone?: 'front' | 'back'; draw: Draw; seats?: Rest[]; /** Where somebody stands to use it, in its own metres. */ by?: { x: number; z: number; ry: number; seat?: number }; keep?: [number, number]; flat?: boolean }

interface Household { line: string; goods: [Goods, Goods]; sets: SetKind[]; pieces: Piece[]; deed: DeedName; own: (st: RoomStyle) => Thing | undefined; items: ItemKind[]; meal: ItemKind; paint: number[]; accent: number[] }
const set = (kind: SetKind, label: string, stand: Thing['stand'], zone?: Thing['zone'], tall = false): Thing => {
  const s = SETS[kind]; return { hw: s.hw, hd: s.hd, stand, zone, tall, draw: s.draw, seats: s.seats.map(q => ({ x: q.x, z: q.z, ry: q.rot, out: q.out, high: q.high, label })), by: s.seats[0] && { x: s.seats[0].x, z: s.seats[0].z, ry: s.seats[0].rot, seat: s.seats[0].high } };
};
const facing = (t: Thing, z: number): Thing => ({ ...t, by: { x: 0, z, ry: Math.PI } });

/** A painter's easel with the picture half finished, and a stool of colours. */
const easel = (st: RoomStyle): Thing => ({ hw: 0.72, hd: 0.5, stand: 'back', draw({ b, r }) {
  const { wood, beam } = st; b.box(1.4, 0.012, 1, 0xd8cdb6, 0, 0.002, 0.05, { ry: 0.04 });
  for (const s of [-1, 1]) b.box(0.05, 1.72, 0.05, wood, s * 0.3, 0, -0.1, { rx: -0.1, rz: -s * 0.1 }); b.box(0.05, 1.6, 0.05, wood, 0, 0, -0.36, { rx: 0.1 }); b.box(0.84, 0.05, 0.1, beam, 0, 0.72, -0.04);
  b.push(0, 0.77, -0.08, 0); b.box(0.86, 0.64, 0.035, CREAM, 0, 0, 0, { rx: -0.1 }); picture(b, 0.84, 0.62, 0, 0.01, 0.0, { ...st, beam: CREAM }, r); b.pop();
  b.cyl(0.17, 0.14, 0.5, wood, 0.56, 0, 0.16, { seg: 9 }); for (let i = 0; i < 4; i++) b.cyl(0.035, 0.035, 0.07, [0xc9523e, 0xe2a93c, 0x4f7f8c, 0x6d9a52][i], 0.56 + Math.cos(i * 1.57) * 0.09, 0.5, 0.16 + Math.sin(i * 1.57) * 0.09, { seg: 7 });
}, by: { x: -0.05, z: 0.72, ry: Math.PI }, keep: [0.36, 0.34], tall: true });
/** Cello on its stand, and a music stand before a stool. */
const cello = (st: RoomStyle): Thing => ({ hw: 0.62, hd: 0.34, stand: 'back', tall: true, draw({ b }) {
  const w = 0x8c4a26; b.push(-0.2, 0.06, 0, 0); b.cyl(0.2, 0.25, 0.46, w, 0, 0, -0.08, { sz: 0.45, seg: 14 }); b.cyl(0.16, 0.19, 0.36, w, 0, 0.44, -0.1, { sz: 0.45, seg: 14 }); b.box(0.05, 0.62, 0.04, 0x2c211b, 0, 0.52, -0.01, { rx: -0.05 }); b.sphere(0.05, w, 0, 1.16, -0.06, { seg: 8, rings: 6 }); b.pop();
  b.box(0.5, 0.05, 0.36, st.beam, -0.2, 0, -0.1); b.cyl(0.014, 0.014, 0.9, IRON, 0.36, 0, 0, { seg: 6 }); b.cyl(0.14, 0.16, 0.03, IRON, 0.36, 0, 0, { seg: 9 }); b.box(0.42, 0.3, 0.02, IRON, 0.36, 0.88, 0.02, { rx: -0.35 }); b.box(0.34, 0.22, 0.01, PAPER, 0.36, 0.92, 0.045, { rx: -0.35 });
} });
/** A wall of clocks, all but one telling the same time. */
const clocks = (st: RoomStyle): Thing => ({ hw: 1.0, hd: 0.27, stand: 'back', tall: true, draw(p) {
  const { b: under, hang: b = under, r } = p; for (const s of [-1, 1]) { under.push(s * 0.66, 0, -0.27, 0); piece(under, 'clock', s > 0 ? st : { ...st, wood: shade(st.wood, -0.14) }, r); under.pop(); }
  for (let i = 0; i < 3; i++) { const y = 0.95 + i * 0.36, q = 0.15 - (i % 2) * 0.03; b.cyl(q, q, 0.05, [st.accent, st.wood, st.paint][i], 0, y, -0.25, { rx: Math.PI / 2, seg: 16 }); b.cyl(q - 0.03, q - 0.03, 0.012, CREAM, 0, y, -0.222, { rx: Math.PI / 2, seg: 16 }); b.box(0.012, q * 0.7, 0.008, IRON, 0, y, -0.212); b.box(0.012, q * 0.5, 0.008, IRON, 0.03, y, -0.211, { rz: -1.2 }); }
} });
/** A model ship under full sail on a sea chest. */
const ship = (st: RoomStyle): Thing => ({ hw: 0.72, hd: 0.3, stand: 'back', draw({ b }) {
  chest(b, 1.34, 0.72, 0.5, st); b.box(0.9, 0.04, 0.24, st.beam, 0, 0.79, 0); b.cyl(0.1, 0.06, 0.74, 0x7a3f28, 0, 0.55, 0, { rz: -Math.PI / 2, sz: 0.9, seg: 10 }); b.box(0.66, 0.02, 0.13, st.wood, 0, 0.99, 0); b.cyl(0.01, 0.02, 0.3, st.wood, 0.47, 0.88, 0, { rz: -1.1, seg: 5 });
  for (const [x, k] of [[-0.2, 0.8], [0.04, 1], [0.25, 0.75]] as const) { b.cyl(0.008, 0.012, 0.62 * k, st.beam, x, 1, 0, { seg: 5 }); for (let i = 0; i < 3; i++) b.box(0.02, 0.15 * k, (0.3 - i * 0.06) * k, CREAM, x + 0.02, 1.05 + i * 0.18 * k, 0, { rz: -0.14 }); }
} });
/** Maps, a globe and the luggage of a long journey. */
const luggage = (st: RoomStyle): Thing => ({ hw: 0.9, hd: 0.3, stand: 'back', tall: true, draw(p) {
  const { b, r, hang = b } = p; b.push(-0.38, 0, -0.3, 0); piece(b, 'trunk', st, r); b.pop();
  b.cyl(0.16, 0.2, 0.05, st.beam, 0.52, 0, 0, { seg: 10 }); b.cyl(0.03, 0.04, 0.62, st.wood, 0.52, 0.04, 0, { seg: 8 }); b.sphere(0.24, 0x5f95a0, 0.52, 0.9, 0, { seg: 16, rings: 12 }); for (let i = 0; i < 6; i++) b.sphere(0.1, i % 2 ? 0xa9b36a : 0xd9b878, 0.52 + Math.sin(i * 2.1) * 0.152, 0.9 + Math.sin(i * 1.3) * 0.1, Math.cos(i * 2.1) * 0.152, { seg: 6, rings: 5, sy: 0.8 }); b.torus(0.265, 0.012, BRASS, 0.52, 0.9, 0, { rz: 0.4, seg: 20 });
  hang.box(1.1, 0.72, 0.02, PAPER, -0.3, 1.32, -0.285); hang.box(1.14, 0.04, 0.04, st.beam, -0.3, 2.02, -0.28); hang.box(1.14, 0.04, 0.04, st.beam, -0.3, 1.3, -0.28); for (let i = 0; i < 5; i++) hang.cyl(0.1 + 0.05 * r(), 0.12, 0.006, [0x9db27a, 0xd2b27a, 0xb9c49a][i % 3], -0.7 + i * 0.2, 1.6 + 0.2 * r(), -0.272, { rx: Math.PI / 2, seg: 7 });
} });

const HOUSEHOLDS: Household[] = [
  { line: 'The reader’s house. Take any chair, and any book', goods: ['books', 'books'], sets: ['desk'], pieces: ['cabinet', 'cabinet', 'armchair', 'dresser'], deed: 'book', own: () => undefined, items: ['coffee', 'chocolate'], meal: 'coffee', paint: [0x4f6a5c, 0x6a4a3c], accent: [0xb8643c, 0xc9953f] },
  { line: 'The painter’s house. Mind the wet canvas', goods: ['jars', 'tubs'], sets: [], pieces: ['bin', 'ladder', 'cabinet', 'plant'], deed: 'paint', own: easel, items: ['perfume', 'soap'], meal: 'croissant', paint: [0x5d8a94, 0xc98a5a], accent: [0xd9683f, 0xe0b04c] },
  { line: 'The musician’s house. Sit and listen a while', goods: ['records', 'books'], sets: ['piano'], pieces: ['armchair', 'cabinet', 'mirror', 'plant'], deed: 'piano', own: cello, items: ['souvenir', 'chocolate'], meal: 'coffee', paint: [0x6f4a56, 0x3f6168], accent: [0xcf9a45, 0xc2604a] },
  { line: 'The gardener’s house. Everything here is growing', goods: ['plants', 'jars'], sets: ['plants'], pieces: ['plant', 'plant', 'barrel', 'crate', 'plant'], deed: 'prune', own: () => undefined, items: ['produce', 'fruit'], meal: 'fruit', paint: [0x6f8f5a, 0x8f9d6a], accent: [0xd98848, 0xe3c065] },
  { line: 'The old sailor’s house. There is a story behind everything', goods: ['globes', 'bottles'], sets: [], pieces: ['barrel', 'trunk', 'armchair', 'logs'], deed: 'mug', own: ship, items: ['bottle', 'souvenir'], meal: 'bread', paint: [0x3f6480, 0x4f7f8c], accent: [0xc9523e, 0xe0a648] },
  { line: 'The baker’s house. Something is always in the oven', goods: ['loaves', 'jars'], sets: ['works'], pieces: ['sacks', 'dresser', 'crate', 'stove'], deed: 'knead', own: () => undefined, items: ['bread', 'dough'], meal: 'croissant', paint: [0xd2a35c, 0xc07a52], accent: [0x8a4f3a, 0x5f7f6a] },
  { line: 'The traveller’s house. Half the world is in here', goods: ['globes', 'books'], sets: [], pieces: ['trunk', 'armchair', 'cabinet', 'bench'], deed: 'note', own: luggage, items: ['suitcase', 'souvenir'], meal: 'noodles', paint: [0xa8603c, 0x5f7a78], accent: [0xe0b24a, 0x3f7f7a] },
  { line: 'A family’s house. The train never stops running', goods: ['toys', 'plates'], sets: ['model'], pieces: ['bench', 'dresser', 'crate', 'plant'], deed: 'tap', own: () => undefined, items: ['donut', 'milk'], meal: 'pizza', paint: [0x7fa8a4, 0xd9a45a], accent: [0xd9604a, 0x5f8f6a] },
  { line: 'The tailor’s house. Every thread has its place', goods: ['cloth', 'boxes'], sets: ['dresses'], pieces: ['mirror', 'dresser', 'bin', 'trunk'], deed: 'mend', own: () => undefined, items: ['tee', 'handbag'], meal: 'coffee', paint: [0x8a5a6a, 0x6a7f94], accent: [0xd8a24e, 0xc26a5a] },
  { line: 'The clockmaker’s house. It is always nearly teatime', goods: ['gadgets', 'tools'], sets: ['works'], pieces: ['clock', 'cabinet', 'armchair', 'dresser'], deed: 'polish', own: clocks, items: ['gearbox', 'parts'], meal: 'chocolate', paint: [0x4f5f6a, 0x7a5a3c], accent: [0xc79a4e, 0xb85f3f] },
];
export const KINDS = HOUSEHOLDS.length;
const PLASTER = [0xeadfc6, 0xe6cfae, 0xd9dcc6, 0xe8d3c0, 0xd3dad6, 0xeed9a8, 0xe2c6b4, 0xdcd3c4], WOODS = [[0x9a6a3e, 0x5c3b25], [0xb3834f, 0x6e4a2c], [0x7f5334, 0x46301f], [0xc39a68, 0x7c5735]];
const FLOORS: { kind: RoomStyle['floor']['kind']; a: number; b: number }[] = [
  { kind: 'plank', a: 0xa97a4a, b: 0x8f6339 }, { kind: 'herring', a: 0xb58552, b: 0x99693c }, { kind: 'parquet', a: 0x9c6c41, b: 0xb98a58 }, { kind: 'flag', a: 0xb9ab93, b: 0xa3957f }, { kind: 'plank', a: 0xc49c6b, b: 0xac8354 }, { kind: 'brick', a: 0xb36b4c, b: 0x9c5a3f }, { kind: 'hex', a: 0xcdb592, b: 0xa98a68 },
];
const styleOf = (who: Household, r: Rand): RoomStyle => {
  const [wood, beam] = WOODS[Math.floor(r() * 4)], paint = who.paint[Math.floor(r() * 2)], accent = who.accent[Math.floor(r() * 2)], panel = (['board', 'board', 'slat', 'brick'] as const)[Math.floor(r() * 4)];
  return { plaster: PLASTER[Math.floor(r() * 8)], brick: 0xb0694c, beam, wood, paint, accent, panel, panelColor: panel === 'brick' ? 0xb0694c : r() < 0.5 ? shade(paint, 0.22) : shade(wood, 0.08), floor: FLOORS[Math.floor(r() * FLOORS.length)], shade: accent, goods: who.goods, words: ['', '', ''], pieces: [] };
};

/** An open fire in a stone chimney breast with a beam over it. */
const hearth = (st: RoomStyle, high: number): Thing => ({ hw: 0.86, hd: 0.3, stand: 'back', tall: true, draw({ b, glow, r, hang = b }) {
  const stone = [0xb3a68f, 0xa3967f, 0xc2b69d]; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.box(0.36, 0.265, 0.5, stone[(i + (s > 0 ? 1 : 0)) % 3], s * 0.6, i * 0.265, -0.04, { r: 0.025, k: 'stone' });
  hang.box(1.56, high - 1.06, 0.44, st.plaster, 0, 1.06, -0.08); b.box(1.72, 0.15, 0.6, st.beam, 0, 1.02, 0, { r: 0.02 }); b.box(0.86, 1.04, 0.05, 0x2a211c, 0, 0, -0.26); b.box(1.5, 0.05, 0.6, stone[1], 0, 0, 0.0, { r: 0.015, k: 'stone' });
  for (let i = 0; i < 3; i++) b.cyl(0.05, 0.05, 0.52, 0x5b3c27, i * 0.02, -0.14 + (i === 2 ? 0.09 : 0), -0.1 + (i % 2) * 0.13, { rz: -Math.PI / 2, seg: 7 }); for (const s of [-1, 1]) b.box(0.03, 0.22, 0.3, IRON, s * 0.2, 0.04, -0.04);
  for (let i = 0; i < 5; i++) glow.cone(0.07 - 0.006 * i, 0.2 + 0.09 * ((i * 2) % 3), i % 2 ? 0xffb347 : 0xff8a2e, -0.18 + i * 0.09, 0.15, -0.06 + 0.03 * (i % 2), { seg: 7 });
  picture(hang, 0.62, 0.5, 0, 1.34, 0.14, st, r); for (const s of [-1, 1]) { b.cyl(0.03, 0.04, 0.05, BRASS, s * 0.6, 1.17, 0.1, { seg: 8 }); b.cyl(0.018, 0.018, 0.16, CREAM, s * 0.6, 1.22, 0.1, { seg: 7 }); } item(b, 'souvenir', 0.38, 1.17, 0.12, 0.6);
  b.cyl(0.13, 0.11, 0.26, 0xa88352, 0.66, 0.05, 0.22, { seg: 10 }); for (let i = 0; i < 3; i++) b.cyl(0.032, 0.032, 0.4, 0x6b4a31, 0.62 + i * 0.04, 0.08, 0.2 + (i % 2) * 0.04, { seg: 6, rz: (i - 1) * 0.14 });
} });
/** A kitchen along a wall: worktop, sink, range with a hood, and crockery over it. */
const kitchen = (st: RoomStyle, long: number, high: number): Thing => ({ hw: long / 2, hd: 0.33, stand: 'back', tall: true, zone: 'back', draw({ b, glow, r, items, meal, hang = b }) {
  const c = st.paint, n = Math.max(1, Math.round((long - 0.66) / 0.56)), w = (long - 0.66) / n, x0 = -long / 2, hob = long / 2 - 0.33;
  b.box(long - 0.68, 0.08, 0.5, shade(c, -0.4), -0.33, 0, -0.03);
  for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * w; b.box(w - 0.012, 0.76, 0.56, c, x, 0.08, -0.03, { r: 0.01 }); b.box(w - 0.1, i % 3 === 1 ? 0.2 : 0.62, 0.02, shade(c, 0.1), x, i % 3 === 1 ? 0.58 : 0.15, 0.255, { r: 0.006 }); if (i % 3 === 1) b.box(w - 0.1, 0.38, 0.02, shade(c, 0.1), x, 0.15, 0.255, { r: 0.006 }); b.sphere(0.02, BRASS, x + w * 0.3, 0.68, 0.275, { seg: 6, rings: 4 }); }
  b.box(long - 0.66, 0.05, 0.64, st.wood, -0.33, 0.84, 0, { r: 0.012 });
  const sink = x0 + Math.min(w * 1.5, (long - 0.66) / 2); b.box(0.5, 0.012, 0.4, 0xdcd8cc, sink, 0.888, 0.02, { r: 0.01 }); b.box(0.42, 0.006, 0.32, 0x8c9491, sink, 0.9, 0.02); b.cyl(0.014, 0.014, 0.24, BRASS, sink, 0.89, -0.2, { seg: 7 }); b.cyl(0.012, 0.012, 0.16, BRASS, sink, 1.05, -0.13, { rx: Math.PI / 2, seg: 7 });
  // The range, with a pan on it and a copper hood.
  b.box(0.62, 0.86, 0.6, 0x3b4143, hob, 0.02, -0.02, { r: 0.015 }); b.box(0.64, 0.035, 0.62, 0x55595a, hob, 0.88, -0.02); b.box(0.46, 0.36, 0.02, 0x23272a, hob, 0.24, 0.285); glow.box(0.32, 0.14, 0.008, 0xff9b45, hob, 0.34, 0.298); b.cyl(0.012, 0.012, 0.46, BRASS, hob, 0.43, 0.31, { rz: -Math.PI / 2, seg: 6 });
  b.cyl(0.13, 0.12, 0.13, 0xb26b42, hob + 0.12, 0.915, 0.06, { seg: 12 }); b.cyl(0.1, 0.1, 0.04, IRON, hob - 0.15, 0.915, -0.06, { seg: 12 }); hang.cyl(0.2, 0.34, 0.24, 0xb8754a, hob, 1.72, -0.06, { seg: 4, ry: Math.PI / 4 }); hang.box(0.2, Math.max(0.05, high - 2.0), 0.2, 0xb8754a, hob, 1.94, -0.2);
  for (let i = 0; i < 2; i++) { hang.box(long - 0.95, 0.04, 0.22, st.wood, -0.38, 1.38 + i * 0.38, -0.21); goods(hang, i ? st.goods[1] : 'plates', long - 1.1, 1.42 + i * 0.38, -0.2, st, r, 0.3); }
  item(b, items[0], x0 + 0.24, 0.89, 0.06, 0.7, 0.4); item(b, meal, sink + 0.5 < hob - 0.4 ? sink + 0.46 : x0 + 0.5, 0.89, 0.08, 0.6);
}, by: { x: long / 2 - 0.5, z: 0.74, ry: Math.PI }, keep: [long / 2, 0.62] });
/** A made bed with a quilt, its head against the wall. */
const bed = (st: RoomStyle): Thing => ({ hw: 1.02, hd: 1.06, stand: 'back', zone: 'back', draw(p) {
  const { b } = p; b.box(1.5, 0.3, 2.0, st.wood, -0.22, 0.1, 0.02, { r: 0.02 }); b.box(1.56, 1.05, 0.08, st.beam, -0.22, 0, -1.01, { r: 0.03 }); b.box(1.56, 0.5, 0.07, st.beam, -0.22, 0, 1.01, { r: 0.03 }); b.box(1.42, 0.22, 1.9, CREAM, -0.22, 0.36, 0, { r: 0.07 });
  b.box(1.5, 0.16, 1.34, st.accent, -0.22, 0.46, 0.28, { r: 0.06 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) b.box(0.34, 0.012, 0.3, shade(st.paint, 0.12), -0.76 + i * 0.36, 0.617, -0.18 + j * 0.32); for (const s of [-1, 1]) b.box(0.58, 0.16, 0.36, 0xf7efdf, -0.22 + s * 0.35, 0.54, -0.72, { r: 0.07, rx: 0.2 });
  b.box(0.4, 0.5, 0.38, st.wood, 0.79, 0, -0.83, { r: 0.015 }); b.sphere(0.02, BRASS, 0.79, 0.34, -0.63, { seg: 6, rings: 4 }); lamp(p, 0.79, 0.5, -0.83);
} });
/** The door to the stairs: shut, with coats beside it. */
const stairDoor = (st: RoomStyle): Thing => ({ hw: 0.72, hd: 0.07, stand: 'back', tall: true, flat: true, keep: [0.5, 0.5], draw({ b: under, hang: b = under }) {
  b.box(1.02, 2.14, 0.1, st.beam, -0.16, 0, -0.03, { r: 0.02 }); b.box(0.84, 2.02, 0.06, shade(st.paint, 0.06), -0.16, 0.02, 0.03, { r: 0.015 }); for (const y of [0.18, 1.06]) for (const s of [-1, 1]) b.box(0.3, y < 1 ? 0.72 : 0.78, 0.015, shade(st.paint, -0.1), -0.16 + s * 0.19, y, 0.062, { r: 0.006 }); b.sphere(0.035, BRASS, 0.18, 1.0, 0.1, { seg: 8, rings: 6 });
  b.box(0.3, 0.06, 0.03, st.wood, 0.56, 1.62, -0.05); for (const [s, c] of [[-1, 0x4f6a72], [1, st.accent]] as const) { b.cyl(0.05, 0.13, 0.72, c, 0.56 + s * 0.08, 0.88, 0.03, { sz: 0.6, seg: 8 }); b.sphere(0.06, c, 0.56 + s * 0.08, 1.6, 0.03, { seg: 7, rings: 5 }); }
} });
const ofPiece = (k: Piece): Thing => ({ hw: REACH[k][0], hd: REACH[k][1] / 2, stand: 'back', tall: k === 'cabinet' || k === 'dresser' || k === 'mirror' || k === 'clock' || k === 'ladder', draw(p) { p.b.push(0, 0, -REACH[k][1] / 2, 0); piece(p.b, k, p.st, p.r); p.b.pop(); }, ...(k === 'armchair' ? { seats: [{ x: 0, z: 0.0, ry: 0, out: [0, 0.82] as [number, number], high: 0.43, label: 'Sit by yourself a while' }] } : {}) });

/** A padded stool, for a room too small for a chair. */
const stool = (st: RoomStyle): Thing => ({ hw: 0.24, hd: 0.24, stand: 'back', seats: [{ x: 0, z: 0.02, ry: 0, out: [0, 0.8], high: 0.46, label: 'Sit down a while' }], draw({ b }) {
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(0.05, 0.4, 0.05, st.beam, x * 0.15, 0, z * 0.15); b.box(0.4, 0.04, 0.4, st.wood, 0, 0.38, 0, { r: 0.015 }); b.box(0.36, 0.05, 0.36, st.accent, 0, 0.415, 0, { r: 0.02 });
} });
/** A low table on a rug, for the middle of a room. */
const low = (st: RoomStyle): Thing => ({ hw: 0.52, hd: 0.34, stand: 'free', zone: 'front', draw(p) {
  const { b } = p; b.push(0, 0, 0, 0); rug(b, 2.1, 1.5, st); b.pop(); b.box(1.0, 0.06, 0.62, st.wood, 0, 0.38, 0, { r: 0.02 }); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(0.06, 0.38, 0.06, st.beam, x * 0.42, 0, z * 0.24); b.box(0.86, 0.03, 0.48, st.wood, 0, 0.14, 0);
  b.box(0.26, 0.035, 0.19, st.accent, -0.26, 0.44, 0.06, { ry: 0.3 }); b.box(0.22, 0.03, 0.17, st.paint, -0.25, 0.475, 0.06, { ry: 0.1 }); item(b, p.meal, 0.22, 0.44, -0.02, 0.6, 0.5);
} });
const TURN: Record<Edge, number> = { back: 0, west: Math.PI / 2, east: -Math.PI / 2, front: Math.PI };
const hit = (a: Box, b: Box, gap: number) => a.x0 < b.x1 + gap && a.x1 > b.x0 - gap && a.z0 < b.z1 + gap && a.z1 > b.z0 - gap;
/** How much room somebody walking needs to each side. */
const BODY = 0.38, STEP = 0.16;

/** Builds the rooms a little at a time. */
export function* cottage(s: Shape, seed: number): Generator<void, Cottage> {
  const r = dice(seed * 37 + 11), who = HOUSEHOLDS[seed % KINDS]; for (let i = 0; i < 5; i++) r();
  const st = styleOf(who, r), { x0, x1, z0, z1, high } = s, W = x1 - x0, D = z1 - z0, part = z0 + D * 0.5;
  const group = new THREE.Group(), b = new Builder(), glow = new Builder(), lid = new Builder(), bulbs = new Builder(), trims = { front: new Builder(), back: new Builder(), west: new Builder(), east: new Builder() };
  const solids: Box[] = [], keep: Box[] = [{ x0: s.door - 0.66, x1: s.door + 0.66, z0: part - 0.9, z1 }], seats: Rest[] = [], lamps: Cottage['lamps'] = [], used: Record<Edge, [number, number][]> = { front: [], back: [], west: [], east: [] };
  const wallAt = (e: Edge, v: number, f: (b: Builder) => void, y = 0) => { const q = trims[e], [x, z] = e === 'back' ? [v, z0] : e === 'front' ? [v, z1] : e === 'west' ? [x0, v] : [x1, v]; q.push(x, y, z, TURN[e]); f(q); q.pop(); };

  // A half-high wall between the front room and the back, left open where people walk.
  const gapA = Math.max(x0, s.door - 0.78), gapB = Math.min(x1, s.door + 0.78), stubs = [[x0, gapA], [gapB, x1]].filter(([a, c]) => c - a > 0.5) as [number, number][];
  for (const [a, c] of stubs) solids.push({ x0: a, x1: c, z0: part - 0.08, z1: part + 0.08 });

  /** Every free spot can still be walked to. */
  const nu = Math.floor((W - 2 * BODY) / STEP) + 1, nv = Math.floor((D - 2 * BODY) / STEP) + 1, mark = new Uint8Array(nu * nv);
  const open = (extra?: Box, outs: [number, number][] = []) => {
    const list = extra ? [...solids, extra] : solids; let free = 0;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const x = x0 + BODY + i * STEP, z = z0 + BODY + j * STEP, shut = list.some(o => { const dx = Math.max(o.x0 - x, 0, x - o.x1), dz = Math.max(o.z0 - z, 0, z - o.z1); return dx * dx + dz * dz < BODY * BODY; }); mark[j * nu + i] = shut ? 2 : 0; if (!shut) free++; }
    const at = (x: number, z: number) => Math.max(0, Math.min(nv - 1, Math.round((z - z0 - BODY) / STEP))) * nu + Math.max(0, Math.min(nu - 1, Math.round((x - x0 - BODY) / STEP)));
    const first = at(s.door, z1 - BODY); if (mark[first]) return false;
    const todo = [first]; mark[first] = 1; let got = 0;
    while (todo.length) { const k = todo.pop()!, i = k % nu, j = (k - i) / nu; got++; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = i + di, q = j + dj; if (p < 0 || q < 0 || p >= nu || q >= nv || mark[q * nu + p]) continue; mark[q * nu + p] = 1; todo.push(q * nu + p); } }
    return got > free * 0.94 && outs.every(([x, z]) => mark[at(x, z)] === 1);
  };
  const props: Props = { b, glow, st, r, items: who.items, meal: who.meal };
  let host: Cottage['host'] | undefined;
  /** Finds a place for something, and sets it there. */
  const place = (t: Thing, hosts = false) => {
    const spots: { x: number; z: number; ry: number; e?: Edge; v: number }[] = [], edges: Edge[] = t.stand === 'free' ? [] : t.zone === 'back' ? ['back', 'west', 'east'] : ['west', 'east', 'front', 'back'];
    for (const e of edges) { const along = e === 'back' || e === 'front', lo = (along ? x0 : z0) + t.hw + 0.05, hi = (along ? x1 : z1) - t.hw - 0.05, flip = t.stand === 'front' ? Math.PI : 0, off = t.hd + 0.02;
      for (let v = lo; v <= hi + 1e-6; v += Math.max(0.12, Math.min(0.24, (hi - lo) / 2 || 1))) spots.push({ x: along ? v : e === 'west' ? x0 + off : x1 - off, z: along ? (e === 'back' ? z0 + off : z1 - off) : v, ry: TURN[e] + flip, e, v }); }
    if (t.stand === 'free') for (let x = x0 + t.hw + 0.5; x < x1 - t.hw - 0.4; x += 0.2) for (let z = z0 + t.hd + 0.5; z < z1 - t.hd - 0.5; z += 0.2) spots.push({ x, z, ry: 0, v: 0 });
    // Against a wall, corners and the middle look deliberate; anything else is a last resort.
    const order = spots.map(q => { const lo = q.e === 'back' || q.e === 'front' ? x0 : z0, hi = q.e === 'back' || q.e === 'front' ? x1 : z1, side = Math.min(q.v - lo - t.hw, hi - q.v - t.hw); return { q, k: r() * 0.5 + (t.stand === 'free' ? 0 : Math.min(side, Math.abs(q.v - (lo + hi) / 2)) * 0.9 + (q.e === 'front' ? 0.3 : 0)) }; }).sort((m, n) => m.k - n.k);
    for (const { q } of order) {
      const c = Math.round(Math.cos(q.ry)), n = Math.round(Math.sin(q.ry)), to = (x: number, z: number): [number, number] => [q.x + x * c + z * n, q.z - x * n + z * c], rect = (ax: number, bx: number, az: number, bz: number): Box => { const [a, d] = to(ax, az), [e, f] = to(bx, bz); return { x0: Math.min(a, e), x1: Math.max(a, e), z0: Math.min(d, f), z1: Math.max(d, f) }; };
      const box = rect(-t.hw, t.hw, -t.hd, t.hd), mid = (box.z0 + box.z1) / 2;
      if (t.zone && (t.zone === 'front' ? box.z0 < part + 0.1 : box.z1 > part - 0.1)) continue;
      if (Math.abs(mid - part) < (box.z1 - box.z0) / 2 + 0.1) continue;
      if (solids.some(o => hit(o, box, 0.03)) || keep.some(o => hit(o, box, 0))) continue;
      if (q.e === 'front' && t.tall && s.panes.some(p => box.x0 < p + s.pane + 0.2 && box.x1 > p - s.pane - 0.2)) continue;
      const front = t.keep && rect(-t.keep[0], t.keep[0], t.hd, t.hd + t.keep[1]); if (front && (solids.some(o => hit(o, front, 0)) || front.x0 < x0 || front.x1 > x1 || front.z0 < z0 || front.z1 > z1)) continue;
      const outs = (t.seats ?? []).map(p => to(...p.out)), by = t.by && !t.by.seat ? to(t.by.x, t.by.z) : undefined; if (outs.some(([x, z]) => x < x0 + 0.3 || x > x1 - 0.3 || z < z0 + 0.3 || z > z1 - 0.3)) continue;
      if (by && hosts && (by[0] < x0 + 0.35 || by[0] > x1 - 0.35 || by[1] < z0 + 0.35 || by[1] > z1 - 0.35 || Math.abs(by[0] - s.door) < 0.7 && by[1] > part)) continue;
      const stood = by && hosts ? { x0: by[0] - 0.22, x1: by[0] + 0.22, z0: by[1] - 0.22, z1: by[1] + 0.22 } : undefined; if (stood && solids.some(o => hit(o, stood, 0.02))) continue;
      if (stood) solids.push(stood);
      if (!t.flat && !open(box, outs)) { if (stood) solids.pop(); continue; }
      if (!t.flat) solids.push(t.tall ? { ...box, tall: true } : box); if (front) keep.push(front); if (stood) keep.push(stood);
      if (q.e) used[q.e].push(q.e === 'back' || q.e === 'front' ? [box.x0, box.x1] : [box.z0, box.z1]);
      const on = [b, glow, ...(q.e ? [trims[q.e]] : [])]; for (const B of on) B.push(q.x, 0, q.z, q.ry); t.draw({ ...props, hang: q.e && trims[q.e] }); for (const B of on) B.pop();
      (t.seats ?? []).forEach((p, i) => { if (hosts && t.by?.seat && !i) return; const [x, z] = to(p.x, p.z); seats.push({ x, z, ry: p.ry + q.ry, out: outs[i], high: p.high, label: p.label }); });
      if (hosts && t.by) { const [x, z] = to(t.by.x, t.by.z); host = { x, z, ry: t.by.ry + q.ry, seat: t.by.seat, deed: who.deed }; }
      return q;
    }
    return undefined;
  };

  // ---- what the household cannot do without, then what makes it theirs -----------------------------
  if (s.more) place(stairDoor(st)); yield;
  for (const long of [3, 2.6, 2.2, 1.8]) if (long < W - 0.1 && place(kitchen(st, long, high))) break; yield;
  const own = who.own(st); let sat = own && own.by ? place(own, true) : undefined; if (own && !sat) place(own.by ? { ...own, by: undefined, keep: undefined } : own); yield;
  if (W < 4.8) { place({ ...stool(st), zone: 'front' }) ?? place(stool(st)); yield; }
  for (const k of who.sets) { const t = k === 'desk' || k === 'piano' ? set(k, k === 'piano' ? 'Play a little' : 'Sit at the desk', 'front') : facing(set(k, '', 'back'), SETS[k].hd + 0.3); const ok = place(t, !host) ?? place({ ...t, by: undefined }); if (ok && host) sat = ok; } yield;
  place(hearth(st, high)); yield;
  place(set('sofa', 'Sit by the fire', 'back', 'front')) ?? place(ofPiece('armchair')); yield;
  if (!s.more) place(bed(st)); yield;
  const dine = set('table', 'Sit at the table', 'free', 'back'); place(dine) ?? place({ ...dine, zone: 'front' }) ?? place({ ...set('table', 'Sit at the table', 'back') }); yield;
  place(low(st)); yield;
  if (W > 10) { const two = set('booth', 'Sit in the window seat', 'free', 'front'); place({ ...dine, zone: 'front' }) ?? place(two); place({ ...low(st), zone: 'back' }); place(dine); place(set('sofa', 'Sit down with the others', 'back', 'back')); yield; }
  if (W > 8) { place(set('sofa', 'Sit down with the others', 'back')); yield; }
  for (let i = 0, n = Math.min(11, Math.round(W * D / 6.5)); i < n; i++) { place(ofPiece(who.pieces[i % who.pieces.length])); if (i % 2) yield; }
  // Nobody found their own corner: then they stand where there is room, with a cup of tea.
  if (!host) for (const [x, z] of [[x0 + 0.5, part + 0.6], [x1 - 0.5, part + 0.6], [x0 + 0.5, z1 - 0.6], [x1 - 0.5, z1 - 0.6], [x0 + 0.6, part - 0.6], [x1 - 0.6, part - 0.6], [(x0 + x1) / 2, part - 0.7]]) {
    const o = { x0: x - 0.22, x1: x + 0.22, z0: z - 0.22, z1: z + 0.22 }; if (Math.abs(x - s.door) < 0.9 && z > part || solids.some(q => hit(q, o, 0.04)) || !open(o)) continue;
    solids.push(o); host = { x, z, ry: Math.atan2(s.door - x, z1 - z) * 0.6, deed: 'mug' }; break;
  }
  if (!host) { const e = seats.pop(); host = e ? { x: e.x, z: e.z, ry: e.ry, seat: e.high, deed: 'mug' } : { x: s.door, z: z0 + 0.5, ry: 0, deed: 'mug' }; }
  yield;

  // ---- walls, floor and everything fixed to them ---------------------------------------------------
  for (const [a, c] of stubs) {
    const m = (a + c) / 2, l = c - a; b.box(l, 0.98, 0.11, st.panelColor, m, 0, part, { r: 0.01 }); b.box(l + 0.04, 0.05, 0.2, st.wood, m, 0.98, part, { r: 0.012 }); b.box(l, 0.12, 0.14, st.beam, m, 0, part);
    for (let x = a + 0.3; x < c - 0.2; x += 0.55) for (const f of [-1, 1]) b.box(0.38, 0.6, 0.02, shade(st.panelColor, -0.1), x, 0.22, part + f * 0.06, { r: 0.006 });
    const e = a === x0 ? c : a; b.box(0.15, 1.12, 0.16, st.beam, e, 0, part, { r: 0.012 }); b.sphere(0.085, st.wood, e, 1.19, part, { seg: 9, rings: 6 }); if (l > 1) { b.push(m, 1.03, part, 0, 0.42); pot(b, 0xb9694a, r); b.pop(); } if (l > 2) goods(b, 'books', 0.5, 1.03, part, { ...st }, r, 0.24);
  }
  const hole = { a: s.door - s.half, b: s.door + s.half, lo: 0, hi: 2.1 }, windows = s.panes.map(p => ({ a: p - s.pane, b: p + s.pane, lo: s.sill, hi: s.head })), holes = [hole, ...windows].filter(h => h.a > x0 && h.b < x1);
  const clear = (e: Edge, v: number, w: number) => !used[e].some(([a, c]) => v + w > a && v - w < c) && (e !== 'front' || !holes.some(h => v + w > h.a - 0.1 && v - w < h.b + 0.1));
  const sconces: Record<Edge, number[]> = { front: [], back: [], west: [], east: [] };
  const light = (x: number, y: number, z: number) => { glow.sphere(0.055, 0xffe2a8, x, y, z, { seg: 7, rings: 5 }); lamps.push({ x, y, z, k: 0.85 }); };
  for (const e of ['west', 'east', 'back', 'front'] as Edge[]) {
    const along = e === 'back' || e === 'front', lo = along ? x0 : z0, hi = along ? x1 : z1; let hung = 0;
    for (let i = 0; i < 9; i++) { const v = lo + 0.4 + (hi - lo - 0.8) * ((i * 0.618 + 0.25) % 1); if (!clear(e, v, 0.3) || !along && Math.abs(v - part) < 0.25) continue; used[e].push([v - 0.34, v + 0.34]);
      if (sconces[e].length < 1 && lamps.length < 4) { wallAt(e, v, q => lantern(q, 0, 1.66, 0.012)); sconces[e].push(v); const [x, z] = e === 'back' ? [v, z0 + 0.22] : e === 'front' ? [v, z1 - 0.22] : e === 'west' ? [x0 + 0.22, v] : [x1 - 0.22, v]; light(x, 1.74, z); }
      else if (hung++ < 3) wallAt(e, v, q => hung % 2 ? picture(q, 0.42 + 0.14 * r(), 0.5, 0, 1.28, 0.012, st, r) : shelf(q, 0.6, 1.3, st.goods[hung % 2], st, r)); }
  }
  yield;
  const sides: Side[] = [
    { long: W, at: [x0, z0], run: [1, 0], holes: [], lamps: sconces.back.map(v => v - x0), brick: 2 }, { long: W, at: [x1, z1], run: [-1, 0], holes: holes.map(h => ({ a: x1 - h.b, b: x1 - h.a, lo: h.lo, hi: h.hi })), lamps: sconces.front.map(v => x1 - v), brick: 1 },
    { long: D, at: [x0, z1], run: [0, -1], holes: [], lamps: sconces.west.map(v => z1 - v), brick: 1 }, { long: D, at: [x1, z0], run: [0, 1], holes: [], lamps: sconces.east.map(v => v - z0), brick: 1 },
  ];
  group.add(walls(sides, st, seed, high)); yield;
  const ground = floor(W, D, st, seed, lamps.map(l => ({ x: l.x - x0, z: l.z - z0 })), undefined, solids.map(o => ({ x0: o.x0 - x0, x1: o.x1 - x0, z0: o.z0 - z0, z1: o.z1 - z0 }))); ground.position.set(x0, 0, z1); group.add(ground); yield;
  for (const e of ['front', 'back', 'west', 'east'] as Edge[]) {
    const along = e === 'back' || e === 'front', lo = along ? x0 : z0, hi = along ? x1 : z1, mid = (lo + hi) / 2, cut = e === 'front' ? holes : [];
    const strip = (y: number, t: number, d: number, c: number, on: (h: { lo: number }) => boolean) => { let q = lo; for (const [a, z] of [...cut.filter(on).sort((m, n) => m.a - n.a).map(h => [h.a - 0.07, h.b + 0.07]), [hi, hi]]) { if (a - q > 0.06) wallAt(e, (q + a) / 2, B => B.box(a - q, t, d, c, 0, y, d / 2)); q = Math.max(q, z); } };
    strip(0, 0.14, 0.035, shade(st.beam, 0.06), h => h.lo < 0.2); strip(0.86, 0.05, 0.055, st.wood, h => h.lo < 0.9); wallAt(e, mid, B => B.box(hi - lo, 0.16, 0.1, st.beam, 0, high - 0.16, 0.05));
    for (const v of [lo + 0.07, hi - 0.07]) wallAt(e, v, B => B.box(0.14, high, 0.09, st.beam, 0, 0, 0.045));
  }
  for (const h of holes) wallAt('front', (h.a + h.b) / 2, B => {
    const w = h.b - h.a, tall = h.hi - h.lo; B.box(w + 0.24, 0.1, 0.06, st.beam, 0, h.hi, 0.03); for (const e of [-1, 1]) B.box(0.1, tall, 0.05, st.wood, e * (w / 2 + 0.05), h.lo, 0.025);
    if (!h.lo) return;
    B.box(w + 0.26, 0.05, 0.2, st.wood, 0, h.lo - 0.05, 0.07); B.cyl(0.016, 0.016, w + 0.5, BRASS, 0, h.hi + 0.14 - (w + 0.5) / 2, 0.12, { rz: -Math.PI / 2, seg: 7 });
    for (const e of [-1, 1]) for (let i = 0; i < 3; i++) B.cyl(0.05, 0.058, h.hi + 0.1 - h.lo + 0.2, i % 2 ? CREAM : shade(st.accent, 0.3), e * (w / 2 + 0.17 - i * 0.075), h.lo - 0.16, 0.12 + (i % 2) * 0.02, { seg: 7 });
    if (r() < 0.6) { B.push((r() - 0.5) * w * 0.6, h.lo, 0.05, 0, 0.32); pot(B, 0xb9694a, r); B.pop(); }
  });
  // The thickness of the wall round the door and the windows, and a board to step over.
  const deep = s.face - z1;
  for (const h of holes) { const w = h.b - h.a, m = (h.a + h.b) / 2, d = deep + (h.lo ? 0.03 : 0.02), z = z1 + d / 2, tone = h.lo ? CREAM : st.wood, B = h.lo ? trims.front : b; for (const e of [-1, 1]) B.box(0.04, h.hi - h.lo + 0.04, d, tone, m + e * (w / 2 + 0.016), h.lo - 0.02, z); B.box(w + 0.08, 0.04, d, tone, m, h.hi - 0.004, z); if (h.lo) B.box(w + 0.08, 0.04, d, tone, m, h.lo - 0.036, z); }
  b.box(s.half * 2 + 0.02, 0.05, deep + 0.1, st.beam, s.door, -0.046, z1 + deep / 2);
  b.box(1.1, 0.014, 0.66, shade(st.accent, -0.2), s.door, 0.001, z1 - 0.5, { r: 0.005 }); b.box(0.96, 0.018, 0.52, shade(st.paint, 0.2), s.door, 0.001, z1 - 0.5, { r: 0.005 });
  // Ceiling, beams and a lamp over each of the two rooms.
  for (let z = z0 + 0.9; z < z1 - 0.3; z += 1.15) lid.box(W, 0.13, 0.14, st.beam, (x0 + x1) / 2, high - 0.13, z);
  for (const z of [(part + z1) / 2, (part + z0) / 2]) { // A glass bowl close under the beams, to one side of the way in, so nothing hangs in front of the view.
    const mid = (x0 + x1) / 2, x = Math.abs(mid - s.door) > 1 ? mid : s.door + (s.door > mid ? -1.1 : 1.1), y = high - 0.3; lid.cyl(0.02, 0.02, 0.16, BRASS, x, high - 0.16, z, { seg: 8 }); lid.cyl(0.1, 0.19, 0.05, BRASS, x, high - 0.2, z, { seg: 18 }); bulbs.cyl(0.18, 0.1, 0.09, 0xffe2a8, x, high - 0.29, z, { seg: 18 }); lamps.push({ x, y, z, k: 1 }); }
  if (r() < 0.6) { const x = s.door > 0 ? x0 + 0.5 : x1 - 0.5; lid.cyl(0.006, 0.006, 0.4, IRON, x, high - 0.4, z1 - 0.5, { seg: 4 }); trail(lid, x, high - 0.45, z1 - 0.5, r, 0.5); }
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ color: shade(st.plaster, 0.1), roughness: 0.95, emissive: shade(st.plaster, -0.1), emissiveIntensity: 0.12 })); sky.rotation.x = Math.PI / 2; sky.position.set((x0 + x1) / 2, high, (z0 + z1) / 2);
  yield;
  const mesh = (q: Builder) => { const m = q.mesh(MAT.solid, false); m.receiveShadow = true; return m; }, top = new THREE.Group(); top.add(mesh(lid), bulbs.mesh(MAT.glow, false), sky);
  group.add(mesh(b), top); if (!glow.empty) group.add(glow.mesh(MAT.glow, false)); yield;
  const trim = Object.fromEntries((['front', 'back', 'west', 'east'] as Edge[]).map(e => { const m = mesh(trims[e]); group.add(m); return [e, m]; })) as unknown as Cottage['trim'];
  return { group, trim, lid: top, solid: solids, seats, host, line: who.line, lamps, wall: st.plaster, floor: st.floor.a };
}
