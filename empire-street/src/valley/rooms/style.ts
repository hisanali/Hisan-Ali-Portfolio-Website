// The character of every room in the city: its plaster, timber, floor, lamps and the things on its
// walls. Each business has its own; the joinery and the light tie them together.

import type { BusinessDef, StationDef, ThemeDef } from '../../config/types';
import { postOf } from '../../world/handwork';

/** How much wider a shop is here than on the original street: room for a staircase along the side wall. */
export const BAY = 1.7;
const wide = new Map<string, BusinessDef>();
/** A business as it is built in the city. */
/** Where things stand in the city's shops when their usual place would be in the way of the stairs: how far each one moves, with its pad and the people who use it. */
const MOVED: Record<string, Record<string, [number, number, number?]>> = {
  // A straight, empty way leads from the door to the foot of the stairs, so whatever stood in it is further back.
  // Pavement tables keep clear of the flower boxes beside the door.
  burger: { patio: [0.75, 0], table3: [0, -0.15], table5: [0, -0.7], table6: [0, -1.7] },
  coffee: { ctable1: [0, -1.5], ctable2: [0, -1.4], patio: [-0.3, 0] },
  pizza: { patio: [0.9, 0], ptable1: [0, -1.7], ptable2: [0, -1.1], ptable3: [0, -0.2] },
  icecream: { bar: [0, 0], patio: [1.1, 0], itable1: [0, -1.9], itable2: [0, -1.7] },
  // Racks stand along the side of the stairs, not across the way to them.
  bakery: { donutShelf: [0.5, -2.4], croShelf: [0.5, -1.45] },
  boba: { teabar1: [-2.1, -5.65, 0], btable2: [0.9, 0], gardenTable: [-0.95, 4.2] },
  noodles: { wok2: [0, -3.4] },
  arcade: { changer2: [-0.5, -3.3] },
  electronics: { till1: [0, -2.5], till2: [0, -2.5] },
  fashion: { till1: [0, -2.8], till2: [0, -2.8] },
  furniture: { till1: [0, -2.8], till2: [0, -2.8] },
  supermarket: { till1: [0, -3.7], till2: [0, -3.7], till3: [0, -3.7] },
  petrol: { till: [0, -1.9] },
  cinema: { rowA1: [-0.5, -0.6], rowB1: [-0.5, -0.6], rowA2: [-0.5, -0.9], rowB2: [-0.5, -0.9], rowA3: [-0.5, -1.3], rowB3: [-0.5, -1.3] },
  gym: { tread3: [0, 0], bench1: [0, -0.9], bench2: [0, -0.9], bench3: [0, -1.2], bench4: [0, -1.2] },
  hotel: { room5: [0, -0.9], room6: [0, -0.9], room7: [0, -0.9], room8: [0, -0.9] },
  mall: { ftable2: [0, -0.4], ftable3: [6.9, 0] },
};
/** Where a moved thing is bought, when that is not simply as far from it as before. */
const PADS: Record<string, Record<string, [number, number]>> = { icecream: { shakeMaker: [6.8, -6.3] }, boba: { teabar1: [4.9, -5.6], server: [8.2, -5.5] }, coffee: { baker: [11.4, -7.6] }, gym: { tread3: [14.9, -9] } };
/** Where the takings of a counter lie, when a chair has come to stand there. */
const CASH: Record<string, [number, number]> = { icecream: [7.1, -6.5] };
/** Where somebody's own place is, a manager's desk with it. */
const HOMES: Record<string, Record<string, [number, number]>> = { carwash: { manager: [4.8, -8.2] } };
type Step = [number, number, number?];
const by = (p: [number, number] | undefined, [x, z]: Step) => p && [p[0] + x, p[1] + z] as [number, number];
function clearWay(def: BusinessDef): Partial<BusinessDef> {
  const m = MOVED[def.id] ?? {}, pads = PADS[def.id], homes = HOMES[def.id], taken = new Set<StationDef>();
  const stations = def.stations.map(s => {
      const o = m[s.id]; if (!o) return s;
      const q = { ...s, x: s.x + o[0], z: s.z + o[1], rot: o[2] ?? s.rot }; if (s.unlock) q.unlock = { ...s.unlock, pad: pads?.[s.id] ?? by(s.unlock.pad, o)! };
      if (q.type === 'shelf') Object.assign(q, { browse: by(q.browse, o), restock: by(q.restock, o) });
      if (q.type === 'service') Object.assign(q, { server: by(q.server, o), stock: by(q.stock, o), restock: by(q.restock, o), cash: CASH[def.id] ?? by(q.cash, o), queue: { ...q.queue, start: by(q.queue.start, o) } });
      return q;
    });
  return {
    stations,
    // Everybody's own place goes with the thing they work at.
    staff: def.staff.map(s => ({ ...s, home: homes?.[s.id] ?? postOf(s, stations, taken), unlock: s.unlock && pads?.[s.id] ? { ...s.unlock, pad: pads[s.id] } : s.unlock })),
  };
}
/** The bin and the breaker cabinet stand at the corners of the flagship, clear of its way in. */
const KERBSIDE: Record<string, { bin: number; meter: number }> = { burger: { bin: 0.35, meter: 16 } };
export function cityDef(def: BusinessDef): BusinessDef {
  let d = wide.get(def.id);
  if (!d) wide.set(def.id, d = { ...def, shell: { ...def.shell, w: def.shell.w + BAY, ...KERBSIDE[def.id] }, ...clearWay(def) });
  return d;
}

export type FloorKind = 'plank' | 'herring' | 'checker' | 'hex' | 'flag' | 'parquet' | 'brick' | 'carpet' | 'slab';
export type Panel = 'board' | 'tile' | 'brick' | 'slat';
/** What a shelf or a stretch of wall is filled with. */
export type Goods = 'jars' | 'bottles' | 'books' | 'plates' | 'pans' | 'loaves' | 'tins' | 'boxes' | 'cloth' | 'tools' | 'tubs' | 'records' | 'cups' | 'plants' | 'parcels' | 'shoes' | 'gadgets' | 'keys' | 'trophies' | 'toys' | 'globes';
/** What stands on the floor along the walls. */
export type Piece = 'dresser' | 'plant' | 'barrel' | 'sacks' | 'crate' | 'bench' | 'armchair' | 'stove' | 'trunk' | 'ladder' | 'tyres' | 'bin' | 'mirror' | 'clock' | 'cabinet' | 'logs';

export interface RoomStyle {
  plaster: number;
  /** Bricks that show where the plaster has worn away. */
  brick: number;
  /** Posts and beams, and the lighter wood of furniture. */
  beam: number; wood: number;
  /** The painted joinery: panelling, counters, doors. */
  paint: number; accent: number;
  panel: Panel; panelColor: number;
  floor: { kind: FloorKind; a: number; b: number; rug?: [number, number] };
  /** Lamp shades. */
  shade: number;
  goods: [Goods, Goods];
  /** Words on the little boards over the shelves. */
  words: [string, string, string];
  pieces: Piece[];
}

const s = (plaster: number, brick: number, beam: number, wood: number, paint: number, accent: number, panel: Panel, panelColor: number, floor: RoomStyle['floor'], shade: number, goods: [Goods, Goods], words: [string, string, string], pieces: Piece[]): RoomStyle =>
  ({ plaster, brick, beam, wood, paint, accent, panel, panelColor, floor, shade, goods, words, pieces });

export const ROOMS: Record<string, RoomStyle> = {
  // An old grill house: red brick, cream tiles and black iron.
  burger: s(0xe9d2a8, 0xa4553c, 0x5a3724, 0xb67a45, 0x9c3a2c, 0xe5a63e, 'tile', 0xf0e3c6, { kind: 'checker', a: 0xe7d6b4, b: 0x9a4a38 }, 0x2f3b38, ['pans', 'bottles'], ['SAUCES', 'PICKLES', 'GRILL'], ['dresser', 'barrel', 'plant', 'bench', 'crate']),
  // A roastery in deep green and copper, with sacks of beans.
  coffee: s(0x8aa286, 0xa9623f, 0x4b3022, 0xa56f42, 0x2f5a4a, 0xd08a45, 'board', 0x3c6353, { kind: 'plank', a: 0x9c6b43, b: 0x8a5a37, rug: [0x7c3b2c, 0xe0b46c] }, 0xc07a3c, ['jars', 'cups'], ['BEANS', 'FILTER', 'TEA'], ['sacks', 'dresser', 'armchair', 'plant', 'clock']),
  // A trattoria: sunny plaster, terracotta and olive.
  pizza: s(0xefc98a, 0xb5633f, 0x63402a, 0xb98050, 0x5d7044, 0xc9452f, 'brick', 0xb5633f, { kind: 'hex', a: 0xc67a52, b: 0xb4663f }, 0xc9452f, ['bottles', 'jars'], ['OLIVE OIL', 'HERBS', 'WINE'], ['logs', 'barrel', 'dresser', 'plant', 'crate']),
  // Rose plaster, whitewashed boards and baskets of bread.
  bakery: s(0xf0cdb6, 0xc07a58, 0x7a5234, 0xcf9a62, 0xb7645a, 0xe9b45a, 'board', 0xf3e4cf, { kind: 'herring', a: 0xc99762, b: 0xb98452 }, 0xf0d9a8, ['loaves', 'plates'], ['BREAD', 'CAKES', 'FLOUR'], ['sacks', 'dresser', 'plant', 'clock', 'crate']),
  // Lantern red, ink-dark timber and woven screens.
  noodles: s(0xdcb27c, 0x9a4b35, 0x3a2420, 0x96603b, 0x8c2f28, 0xe8a43c, 'slat', 0x7a3f2c, { kind: 'plank', a: 0x7c4c32, b: 0x6b3f2a, rug: [0x8c2f28, 0xe0a350] }, 0xd2432e, ['plates', 'bottles'], ['SOY', 'TEA', 'RICE'], ['barrel', 'cabinet', 'plant', 'bench', 'sacks']),
  // Midnight blue with polished wood, like an old seaside arcade.
  arcade: s(0x4a4a78, 0x7a4a5c, 0x38262a, 0x9c5f3c, 0x7a2f52, 0xf0b443, 'board', 0x5b2f4c, { kind: 'carpet', a: 0x3b2f5e, b: 0xd58a3f }, 0xf0b443, ['toys', 'trophies'], ['PRIZES', 'TOKENS', 'TOP SCORES'], ['cabinet', 'trunk', 'plant', 'bench']),
  // Soft lilac and pale bamboo.
  boba: s(0xd9c3d6, 0xb0808a, 0x7b5a45, 0xcfa673, 0x7f5a86, 0xe79aa8, 'slat', 0xcaa477, { kind: 'plank', a: 0xd2ac7b, b: 0xc49b69 }, 0xf1dcae, ['jars', 'cups'], ['PEARLS', 'SYRUPS', 'LEAVES'], ['plant', 'dresser', 'bench', 'plant']),
  // A covered market: green ironwork, chalk boards and crates.
  supermarket: s(0xe6dcb6, 0xa8674a, 0x57402c, 0xb98a55, 0x3f6e4a, 0xe08a3a, 'tile', 0xdfe6cf, { kind: 'flag', a: 0xc9bb9c, b: 0xb6a688 }, 0x3f6e4a, ['tins', 'jars'], ['GROCER', 'DAIRY', 'PANTRY'], ['crate', 'barrel', 'dresser', 'plant', 'sacks']),
  // Mint, cream and raspberry: a parlour by the sea.
  icecream: s(0xbfe0d2, 0xd59a86, 0x8a6547, 0xd9ab78, 0xd66f7f, 0xf4c95e, 'tile', 0xfbf0df, { kind: 'checker', a: 0xf6ead4, b: 0x8fc7bb }, 0xd66f7f, ['tubs', 'jars'], ['SUNDAES', 'CONES', 'SYRUPS'], ['plant', 'bench', 'dresser', 'plant']),
  // A tiled wash house with copper pipes.
  carwash: s(0xb9d3d3, 0x9a6b55, 0x4c4a40, 0xa77d52, 0x2f6e7c, 0xe7a23d, 'tile', 0x6fa9ad, { kind: 'hex', a: 0xa8b7b4, b: 0x94a5a3 }, 0x2f6e7c, ['bottles', 'cloth'], ['WAX', 'SOAP', 'CLOTHS'], ['barrel', 'cabinet', 'bin', 'plant']),
  // A country garage with enamel signs.
  petrol: s(0xe2cfa0, 0xa85a3e, 0x54392a, 0xa9764a, 0x2f5566, 0xd4542f, 'board', 0x35596a, { kind: 'slab', a: 0xb3a88f, b: 0xa0957d }, 0xd4542f, ['tins', 'tools'], ['MOTOR OIL', 'SPARES', 'SNACKS'], ['tyres', 'cabinet', 'barrel', 'plant']),
  // A tailor's salon: dusky rose, walnut and brass.
  fashion: s(0xdcb6ac, 0xa8705e, 0x4d2f27, 0x9a6242, 0x6f3b4a, 0xd9a857, 'board', 0x7c4653, { kind: 'parquet', a: 0xb0784c, b: 0x9d683f, rug: [0x6f3b4a, 0xe4c38a] }, 0xe9cf9b, ['cloth', 'shoes'], ['SILK', 'HATS', 'LEATHER'], ['mirror', 'trunk', 'armchair', 'plant', 'dresser']),
  // An inventor's shop: petrol blue, oak and little lights.
  electronics: s(0x9fb4b8, 0x8a5b4a, 0x453428, 0xa9784c, 0x274f60, 0xefa53b, 'slat', 0x2f5665, { kind: 'plank', a: 0xa17a52, b: 0x906a45 }, 0xefa53b, ['gadgets', 'boxes'], ['RADIOS', 'ROBOTS', 'REPAIRS'], ['cabinet', 'crate', 'plant', 'clock']),
  // A picture palace: oxblood, gold and velvet.
  cinema: s(0x8f3f3c, 0x7a3a34, 0x3b2420, 0x9a5f3a, 0x5e2230, 0xe7b04c, 'board', 0x5a2630, { kind: 'carpet', a: 0x7a2833, b: 0xd99a4a }, 0xf2cd84, ['records', 'trophies'], ['MATINEE', 'REELS', 'SWEETS'], ['trunk', 'bench', 'plant', 'cabinet']),
  // A boxing-club gym: brick, rope and leather.
  gym: s(0xcfc0a2, 0x9c5a42, 0x4a3527, 0xa8744a, 0x3c5f58, 0xd9682f, 'brick', 0x9c5a42, { kind: 'plank', a: 0xb58a58, b: 0xa57b4c }, 0x3c5f58, ['trophies', 'cloth'], ['TROPHIES', 'TOWELS', 'GLOVES'], ['bench', 'trunk', 'mirror', 'plant', 'barrel']),
  // A joiner's workshop and showroom.
  furniture: s(0xe3cfae, 0xa9674a, 0x5b3b26, 0xc08a55, 0x4d6a5b, 0xd98a45, 'board', 0xb98455, { kind: 'plank', a: 0xb98a5a, b: 0xa8794b, rug: [0x4d6a5b, 0xe6cb97] }, 0xe6cb97, ['tools', 'books'], ['OAK', 'BRASS', 'PLANES'], ['logs', 'clock', 'armchair', 'dresser', 'plant']),
  // A grand old inn: olive, mahogany and lamplight.
  hotel: s(0xb7b48a, 0x9a614a, 0x46291f, 0x93562f, 0x4a5a3c, 0xe0ad54, 'board', 0x6d3e27, { kind: 'parquet', a: 0xa06a40, b: 0x8c5933, rug: [0x6f2c2c, 0xdcae60] }, 0xf0d596, ['books', 'keys'], ['LIBRARY', 'KEYS', 'POST'], ['armchair', 'clock', 'trunk', 'plant', 'dresser', 'stove']),
  // A brick works with timber trusses.
  factory: s(0xc9b99b, 0xa35a40, 0x4d3a2b, 0xa5764a, 0x47606a, 0xe2933a, 'brick', 0xa35a40, { kind: 'brick', a: 0xa56a50, b: 0x935941 }, 0x47606a, ['tools', 'boxes'], ['GEARS', 'COILS', 'BOLTS'], ['crate', 'barrel', 'cabinet', 'ladder', 'bin']),
  // A post and parcel barn.
  warehouse: s(0xd8c49c, 0xa8694a, 0x5a4029, 0xba8a54, 0x4b5f73, 0xdd8a3a, 'board', 0xa87a4c, { kind: 'plank', a: 0xa8835a, b: 0x97734c }, 0x4b5f73, ['parcels', 'boxes'], ['NORTH', 'SOUTH', 'ISLANDS'], ['crate', 'ladder', 'trunk', 'crate', 'barrel']),
  // An arcade of small shops under one timber roof.
  mall: s(0xe4d2b8, 0xb27a5e, 0x5d3f2b, 0xb98452, 0x3d6a72, 0xe39a4e, 'board', 0xcda679, { kind: 'flag', a: 0xd9c7a6, b: 0xc7b390, rug: [0x3d6a72, 0xe8cf9f] }, 0xf0d59c, ['cloth', 'gadgets'], ['GIFTS', 'SILVER', 'TRAVEL'], ['plant', 'bench', 'armchair', 'clock', 'plant', 'trunk']),
  // A small old air terminal: maps, teak and sky blue.
  airport: s(0xc3d3cf, 0xa9765c, 0x5b3e2b, 0xb57f4e, 0x2e5a74, 0xe6943c, 'board', 0xb98a58, { kind: 'flag', a: 0xd3c8b0, b: 0xc0b498, rug: [0x2e5a74, 0xe2c48c] }, 0xe6943c, ['globes', 'books'], ['MAPS', 'TICKETS', 'POSTCARDS'], ['trunk', 'bench', 'plant', 'clock', 'trunk', 'plant']),
};
/** A shop with no lease yet: bare boards and dust sheets. */
export const EMPTY: RoomStyle = s(0xd9cdb8, 0xa87860, 0x6b5140, 0xa98a66, 0x7b8a80, 0xc9a86a, 'board', 0xb9a688, { kind: 'plank', a: 0xa58d70, b: 0x957e62 }, 0xc9bfa6, ['boxes', 'boxes'], ['', '', ''], []);
export const roomStyle = (id: string) => ROOMS[id] ?? EMPTY;

const mix = (a: number, b: number, t: number) => {
  let out = 0;
  for (const s of [16, 8, 0]) out |= Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s;
  return out;
};
/** The room as its owner has decorated it: a chosen colour scheme shows on the walls and the joinery. */
export function decorated(def: BusinessDef, theme: ThemeDef): RoomStyle {
  const st = roomStyle(def.id);
  if (theme.accent === def.theme.accent && theme.wall === def.theme.wall) return st;
  return { ...st, plaster: mix(st.plaster, theme.wall, 0.45), paint: mix(theme.accent, 0x3a3128, 0.42), panelColor: mix(st.panelColor, theme.accent, 0.35), accent: mix(theme.accent2, 0xd99a4a, 0.3), shade: mix(theme.accent, 0x3a3128, 0.25) };
}
/** Colours for the counters, shelves and machines, so that they belong in the room. */
export function roomTheme(def: BusinessDef, theme: ThemeDef): ThemeDef {
  const st = decorated(def, theme);
  return { ...theme, wall: st.plaster, wallTrim: st.paint, floorA: st.floor.a, floorB: st.floor.b, accent: st.paint, accent2: st.accent, counter: mix(st.paint, st.wood, 0.2), counterTop: st.wood };
}

/** Where the staircase climbs: close along the side wall and up into the back corner. In the shop's frame, as depths from the front. */
export function flight(depth: number, width: number) {
  const landing = depth - 1.95, foot = Math.max(1.95, landing - 4.4);
  return { x: width - 0.74, foot, landing };
}
/** Windows in the side walls, as spans of z: `lo` to `hi` is their height. The same for the walls outside and the room within. */
export interface SideHole { a: number; b: number; lo: number; hi: number; kind: 'window' | 'door' | 'hatch' }
export function sideHoles(def: BusinessDef, side: 'west' | 'east', owned: boolean): SideHole[] {
  const { d: D, westWindows, westDoor } = def.shell, out: SideHole[] = [], west = side === 'west';
  const from = west ? -D : -flight(D, 0).foot, cuts: [number, number][] = [];
  if (west && owned) {
    for (const [a, b] of westWindows ?? []) { cuts.push([a, b]); out.push({ a: a - 0.12, b: b + 0.12, lo: 0.9, hi: 2.72, kind: 'hatch' }); }
    if (westDoor) { cuts.push(westDoor); out.push({ a: westDoor[0] - 0.12, b: westDoor[1] + 0.12, lo: 0, hi: 2.72, kind: 'door' }); }
  }
  const edges = [from, ...cuts.flat().sort((p, q) => p - q), 0];
  for (let i = 0; i < edges.length; i += 2) {
    const start = edges[i] + 0.6, end = edges[i + 1] - 0.6, n = Math.max(0, Math.floor((end - start - 0.9) / 3.2) || (end - start > 1.7 ? 1 : 0));
    for (let k = 0; k < n; k++) { const z = start + (end - start) * (k + 0.5) / n; out.push({ a: z - 0.82, b: z + 0.82, lo: 1.0, hi: 2.8, kind: 'window' }); }
  }
  return out;
}
