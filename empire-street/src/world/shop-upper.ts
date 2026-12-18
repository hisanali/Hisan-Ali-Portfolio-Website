import { Builder, shade } from '../gfx/builder';
import { itemGeometry } from '../gfx/items';
import { loungeChair, loungeTable } from '../gfx/home-design';
import type { ItemKind, ThemeDef } from '../config/types';

// What a shop puts on its second floor. Only places that serve food get a dining hall:
// a supermarket gets more aisles, a gym gets a training floor, the airport a departure
// lounge. The kind decides the furniture, the floor finish, who may sit down and the
// front of the storey as seen from the street.

export type UpperKind =
  | 'dining' | 'market' | 'boutique' | 'showroom' | 'screening' | 'fitness'
  | 'arcade' | 'suite' | 'workshop' | 'storage' | 'terminal';

export type UpperFacade = 'loggia' | 'glazed' | 'industrial' | 'marquee' | 'terminal';

export interface UpperStyle {
  kind: UpperKind;
  /** The room, as the upgrade names it: "an upstairs market hall". */
  room: string;
  /** One line for the upgrade row. */
  blurb: string;
  /** Two alternating floor colours and the colour of the boards' cut edges. */
  floor: [number, number, number];
  /** Mats under the fittings: border, field. */
  mat: [number, number];
  /** 'table': two seats facing each other. 'row': two seats, both facing the back wall. null: nobody sits. */
  seats: 'table' | 'row' | null;
  /** Half the footprint of one fitting, across and along the room. */
  hx: number;
  hz: number;
  facade: UpperFacade;
  /** Striped canvas over each bay of a glazed front. */
  awning: boolean;
  /** Glass in the bays of the front. */
  glass: boolean;
  /** What the shop sells, for the displays. */
  items: ItemKind[];
}

type Base = Omit<UpperStyle, 'kind' | 'items'>;

const KINDS: Record<UpperKind, Base> = {
  dining: {
    room: 'dining hall', blurb: 'Upstairs lounge and dining terrace',
    floor: [0xc79771, 0xd4a27a, 0x976443], mat: [0xffd19a, 0x28564e],
    seats: 'table', hx: 0.43, hz: 0.49, facade: 'loggia', awning: false, glass: false,
  },
  market: {
    room: 'market hall', blurb: 'Upstairs market hall with more aisles',
    floor: [0xe9e4d6, 0xdcd8c8, 0xa9a595], mat: [0xf4efe2, 0x5f8f6b],
    seats: null, hx: 0.5, hz: 1.02, facade: 'glazed', awning: true, glass: false,
  },
  boutique: {
    room: 'fashion floor', blurb: 'Upstairs fashion floor with rails and displays',
    floor: [0xe8d6c6, 0xdcc7b5, 0xa98f7c], mat: [0xfdf6ee, 0xb9788f],
    seats: null, hx: 0.5, hz: 1.02, facade: 'glazed', awning: false, glass: true,
  },
  showroom: {
    room: 'showroom', blurb: 'Upstairs showroom with demo displays',
    floor: [0xd2d8de, 0xc5ccd4, 0x8b939c], mat: [0xf5f7f9, 0x39475a],
    seats: null, hx: 0.5, hz: 1.02, facade: 'glazed', awning: false, glass: true,
  },
  screening: {
    room: 'screening room', blurb: 'Upstairs screening room with recliners',
    floor: [0x5d2c3f, 0x54273a, 0x351724], mat: [0xd9a441, 0x3b1626],
    seats: 'row', hx: 0.4, hz: 0.42, facade: 'marquee', awning: false, glass: false,
  },
  fitness: {
    room: 'training floor', blurb: 'Upstairs training floor with machines and weights',
    floor: [0x55636f, 0x4b5864, 0x2f3841], mat: [0xffb84d, 0x2c353d],
    seats: null, hx: 0.5, hz: 1.02, facade: 'marquee', awning: false, glass: false,
  },
  arcade: {
    room: 'games floor', blurb: 'Upstairs games floor with more cabinets',
    floor: [0x3d3766, 0x35305a, 0x1e1b36], mat: [0x5be6ef, 0x241f44],
    seats: null, hx: 0.48, hz: 0.92, facade: 'marquee', awning: false, glass: false,
  },
  suite: {
    room: 'guest lounge', blurb: 'Upstairs guest lounge with armchairs and tea',
    floor: [0xbca487, 0xb1997c, 0x7d6a54], mat: [0xe7d2a8, 0x3d526c],
    seats: 'table', hx: 0.43, hz: 0.49, facade: 'glazed', awning: true, glass: false,
  },
  workshop: {
    room: 'workshop', blurb: 'Upstairs workshop with benches and tools',
    floor: [0xb6b9b8, 0xaaadac, 0x74787a], mat: [0xf2c230, 0x4a5157],
    seats: null, hx: 0.5, hz: 1.02, facade: 'industrial', awning: false, glass: false,
  },
  storage: {
    room: 'dispatch floor', blurb: 'Upstairs dispatch floor with racking',
    floor: [0xbab2a4, 0xafa798, 0x777062], mat: [0xf2c230, 0x5a5148],
    seats: null, hx: 0.52, hz: 1.02, facade: 'industrial', awning: false, glass: false,
  },
  terminal: {
    room: 'departure lounge', blurb: 'Upstairs departure lounge with gate seating',
    floor: [0xe5e9ed, 0xd7dde3, 0x98a2ac], mat: [0xf2b134, 0x2f6fb5],
    seats: 'row', hx: 0.4, hz: 0.42, facade: 'terminal', awning: false, glass: true,
  },
};

const SHOPS: Record<string, [UpperKind, ItemKind[]]> = {
  burger: ['dining', ['burger', 'soda']],
  coffee: ['dining', ['croissant', 'coffee']],
  pizza: ['dining', ['pizza', 'bottle']],
  bakery: ['dining', ['donut', 'bread']],
  noodles: ['dining', ['noodles', 'bottle']],
  boba: ['dining', ['boba', 'chocolate']],
  icecream: ['dining', ['icecream', 'shake']],
  supermarket: ['market', ['produce', 'fruit', 'milk', 'snack']],
  fashion: ['boutique', ['handbag', 'sneakers', 'tee']],
  mall: ['boutique', ['perfume', 'handbag', 'sneakers']],
  electronics: ['showroom', ['laptop', 'phone', 'robot']],
  furniture: ['showroom', ['chair', 'sidetable', 'sofa']],
  cinema: ['screening', ['popcorn', 'soda']],
  gym: ['fitness', ['water', 'towel', 'smoothie']],
  arcade: ['arcade', ['token', 'robot']],
  hotel: ['suite', ['tray', 'keycard']],
  carwash: ['workshop', ['wax', 'soap', 'towel']],
  petrol: ['workshop', ['oil', 'gearbox', 'fuel']],
  factory: ['workshop', ['coil', 'gearbox', 'robot']],
  warehouse: ['storage', ['parcel', 'freight']],
  airport: ['terminal', ['suitcase', 'boardingpass', 'souvenir']],
};

const cache = new Map<string, UpperStyle>();

export function upperStyle(id: string): UpperStyle {
  let style = cache.get(id);
  if (!style) {
    const [kind, items] = SHOPS[id] ?? ['dining', ['croissant', 'coffee'] as ItemKind[]];
    style = { kind, items, ...KINDS[kind] };
    cache.set(id, style);
  }
  return style;
}

/** The dish on the tables of a dining hall. */
export function upperMeal(id: string): ItemKind {
  return upperStyle(id).items[0];
}

const INK = 0x232a36, STEEL = 0x8f9aa5, CHROME = 0xc9d2da, IVORY = 0xfff3dc, OAK = 0xbd8050, CARD = 0xc99a5b;

function product(b: Builder, item: ItemKind, x: number, y: number, z: number, s: number, ry = 0) {
  b.custom(itemGeometry(item), null, x, y, z, { sx: s, sy: s, sz: s, ry });
}

/** A two-sided run of supermarket shelving with a crate of fruit at the street end. */
function gondolaRun(b: Builder, style: UpperStyle, t: ThemeDef, n: number) {
  b.box(0.94, 0.14, 1.72, STEEL, 0, 0, -0.16, { r: 0.02 });
  b.box(0.07, 1.62, 1.68, 0xf0f3f5, 0, 0.14, -0.16);
  const tins = [0xf28a2e, 0x4c8df6, 0x57c785, 0xe24a3b, 0xffc23d];
  for (let row = 0; row < 3; row++) {
    const y = 0.14 + row * 0.52;
    b.box(0.92, 0.04, 1.68, 0xf7f9fa, 0, y + 0.02, -0.16);
    for (const side of [-1, 1]) {
      b.box(0.03, 0.06, 1.68, t.accent2, side * 0.46, y, -0.16);
      for (let i = 0; i < 5; i++) {
        const z = -0.86 + i * 0.35;
        if (row === 1 && i % 2 === 0) product(b, style.items[(i + n + (side > 0 ? 1 : 0)) % style.items.length], side * 0.27, y + 0.07, z, 0.62);
        else b.box(0.26, 0.3, 0.26, tins[(i + row + n + (side > 0 ? 2 : 0)) % 5], side * 0.27, y + 0.06, z);
      }
    }
  }
  b.box(0.16, 0.24, 1.76, t.accent, 0, 1.76, -0.16, { r: 0.04 });
  // Tilted crate of fruit facing the street.
  b.box(0.92, 0.42, 0.34, OAK, 0, 0, 0.84, { r: 0.03 });
  b.box(0.86, 0.05, 0.3, 0x6e4a30, 0, 0.42, 0.84);
  for (let i = 0; i < 8; i++) {
    b.sphere(0.105, [0xe24a3b, 0xf2a13a, 0x8fc94c, 0xffd34a][(i + n) % 4], -0.31 + (i % 4) * 0.21, 0.53 + (i > 3 ? 0.1 : 0), 0.78 + (i > 3 ? 0.1 : 0), { seg: 6 });
  }
}

/** A clothes rail on a pale plinth with a dressed mannequin at the street end. */
function clothesRun(b: Builder, t: ThemeDef, n: number) {
  b.box(0.98, 0.07, 2.0, IVORY, 0, 0, 0, { r: 0.03 });
  for (const z of [-0.9, 0.24]) b.box(0.06, 1.62, 0.06, CHROME, 0, 0.07, z);
  b.box(0.05, 0.05, 1.2, CHROME, 0, 1.66, -0.33);
  const cols = [t.accent, 0xfdfdf8, t.accent2, 0x3a3e4a, shade(t.accent, 0.35), 0xe9c7a0];
  for (let i = 0; i < 6; i++) {
    const z = -0.8 + i * 0.19;
    b.box(0.5, 0.03, 0.03, INK, 0, 1.6, z);
    b.box(0.52, 0.66 + (i % 2) * 0.12, 0.07, cols[(i + n) % cols.length], 0, 0.9 - (i % 2) * 0.12, z, { r: 0.03 });
  }
  // Mannequin: stand, dress, shoulders and head.
  const dress = cols[n % 3];
  b.cyl(0.19, 0.22, 0.05, CHROME, 0, 0.07, 0.72, { seg: 12 });
  b.cyl(0.025, 0.025, 0.5, CHROME, 0, 0.1, 0.72);
  b.lathe([[0.3, 0], [0.24, 0.3], [0.15, 0.62], [0.2, 0.9], [0.17, 1.02]], dress, 0, 0.56, 0.72, { seg: 10 });
  b.box(0.46, 0.1, 0.17, dress, 0, 1.5, 0.72, { r: 0.045 });
  b.cyl(0.05, 0.06, 0.1, 0xf1dcc6, 0, 1.6, 0.72);
  b.sphere(0.13, 0xf1dcc6, 0, 1.8, 0.72, { seg: 8 });
}

/** Two glass-topped plinths of accessories under a slim light bar. */
function vitrineRun(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef, n: number) {
  b.box(0.98, 0.05, 2.0, t.accent, 0, 0, 0, { r: 0.02 });
  for (const [i, z] of [-0.5, 0.5].entries()) {
    b.box(0.78, 0.86, 0.78, IVORY, 0, 0.05, z, { r: 0.04 });
    b.box(0.82, 0.05, 0.82, 0xd4a153, 0, 0.91, z, { r: 0.02 });
    product(b, style.items[(i + n) % style.items.length], -0.17, 1.02, z + 0.1, 1.05, 0.5);
    product(b, style.items[(i + n + 1) % style.items.length], 0.19, 1.02, z - 0.14, 0.9, -0.4);
  }
  for (const z of [-0.93, 0.93]) b.box(0.05, 2.02, 0.05, 0xd4a153, 0, 0.05, z);
  b.box(0.09, 0.07, 1.92, 0xd4a153, 0, 2.03, 0);
  glow.box(0.05, 0.02, 1.7, 0xfff0c2, 0, 2.02, 0);
}

/** A demo island: devices on a dark top with a lit screen at the far end. */
function demoIsland(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef, n: number) {
  b.box(0.94, 0.82, 1.9, 0xfdfdf8, 0, 0, 0.05, { r: 0.05 });
  b.box(0.98, 0.06, 1.94, 0x22262e, 0, 0.82, 0.05, { r: 0.02 });
  b.box(0.99, 0.05, 1.95, t.accent2, 0, 0.34, 0.05);
  for (let i = 0; i < 4; i++) product(b, style.items[(i + n) % style.items.length], i % 2 ? 0.2 : -0.2, 0.93, -0.42 + i * 0.4, 0.95, i % 2 ? -0.5 : 0.5);
  b.box(0.92, 0.72, 0.07, 0x22262e, 0, 0.98, -0.84);
  b.box(0.1, 0.12, 0.07, 0x22262e, 0, 0.88, -0.84);
  glow.box(0.84, 0.62, 0.012, 0x10243c, 0, 1.03, -0.8);
  for (let i = 0; i < 4; i++) glow.box(0.22 + 0.13 * ((i + n) % 3), 0.07, 0.012, [0x5be6ef, 0xffbb4a, 0xd36dd3, 0x8be28f][(i + n) % 4], -0.24 + 0.05 * i, 1.14 + i * 0.12, -0.792);
}

/** A room set: sofa, side table and a lit floor lamp on a rug. */
function roomSet(b: Builder, glow: Builder, t: ThemeDef, n: number) {
  const fabric = [t.accent, 0x8a9a86, 0xc98e63][n % 3], wood = 0x8b5b3c;
  b.box(1.0, 0.03, 2.04, 0xefe2cd, 0, 0, 0, { r: 0.012 });
  b.box(0.88, 0.02, 1.92, shade(fabric, 0.45), 0, 0.03, 0);
  // Sofa along the room, facing the street.
  b.box(0.9, 0.24, 0.72, fabric, 0, 0.14, -0.5, { r: 0.07 });
  b.box(0.9, 0.52, 0.2, fabric, 0, 0.3, -0.84, { r: 0.07 });
  for (const s of [-1, 1]) {
    b.box(0.14, 0.4, 0.72, shade(fabric, -0.12), s * 0.44, 0.14, -0.5, { r: 0.06 });
    b.box(0.07, 0.14, 0.07, wood, s * 0.38, 0, -0.2);
    b.box(0.07, 0.14, 0.07, wood, s * 0.38, 0, -0.84);
  }
  for (const s of [-1, 1]) b.box(0.3, 0.26, 0.1, shade(fabric, 0.4), s * 0.2, 0.42, -0.7, { r: 0.045, rx: -0.2 });
  // Coffee table with something on it.
  b.box(0.7, 0.05, 0.46, wood, 0, 0.3, 0.28, { r: 0.02 });
  for (const s of [-1, 1]) for (const z of [0.1, 0.46]) b.box(0.05, 0.28, 0.05, wood, s * 0.3, 0.03, z);
  b.box(0.24, 0.035, 0.16, 0xd9c9a8, -0.1, 0.35, 0.28, { ry: 0.3 });
  b.cyl(0.06, 0.045, 0.1, 0xe9e2d2, 0.18, 0.35, 0.3, { seg: 8 });
  // Floor lamp.
  b.cyl(0.14, 0.16, 0.04, INK, 0.3, 0.03, 0.82, { seg: 10 });
  b.cyl(0.02, 0.02, 1.36, INK, 0.3, 0.06, 0.82);
  glow.cyl(0.13, 0.2, 0.26, 0xffe2a6, 0.3, 1.38, 0.82, { seg: 10 });
  // A plant to finish the corner.
  b.cyl(0.13, 0.1, 0.22, 0xe6b58b, -0.3, 0.03, 0.82, { seg: 8 });
  for (let i = 0; i < 5; i++) b.sphere(0.13, i % 2 ? 0x488a53 : 0x2f6a4a, -0.3 + 0.1 * Math.sin(i * 1.3), 0.42 + 0.07 * i, 0.82 + 0.1 * Math.cos(i * 1.3), { sy: 1.5, seg: 6 });
}

/** One padded seat that faces the back wall. */
function recliner(b: Builder, z: number, pad: number, frame: number, plush: boolean) {
  if (plush) {
    b.box(0.66, 0.3, 0.6, frame, 0, 0, z, { r: 0.06 });
    b.box(0.5, 0.12, 0.5, pad, 0, 0.3, z - 0.02, { r: 0.05 });
    b.box(0.56, 0.6, 0.15, pad, 0, 0.3, z + 0.27, { r: 0.06, rx: 0.16 });
    for (const s of [-1, 1]) b.box(0.1, 0.24, 0.56, frame, s * 0.31, 0.26, z, { r: 0.04 });
    b.box(0.3, 0.1, 0.1, shade(pad, 0.25), 0, 0.86, z + 0.33, { r: 0.04 });
  } else {
    b.box(0.74, 0.06, 0.08, CHROME, 0, 0.2, z + 0.06);
    for (const s of [-1, 1]) {
      b.box(0.06, 0.2, 0.44, CHROME, s * 0.3, 0, z + 0.04, { r: 0.02 });
      b.box(0.05, 0.05, 0.4, frame, s * 0.31, 0.48, z);
      b.box(0.05, 0.24, 0.05, CHROME, s * 0.31, 0.26, z - 0.14);
    }
    b.box(0.54, 0.09, 0.46, pad, 0, 0.26, z - 0.01, { r: 0.04 });
    b.box(0.54, 0.5, 0.09, pad, 0, 0.32, z + 0.24, { r: 0.04, rx: 0.14 });
  }
}

/** Two cinema recliners in a column with a snack console between them. */
function screeningPod(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef, gap: number) {
  for (const z of [-gap, gap]) recliner(b, z, 0x9b2f45, 0x2a1a22, true);
  b.box(0.52, 0.46, 0.56, 0x2a1a22, 0, 0, 0, { r: 0.05 });
  b.box(0.56, 0.05, 0.6, t.accent2, 0, 0.46, 0, { r: 0.02 });
  product(b, style.items[0], -0.1, 0.56, 0.06, 1.0);
  product(b, style.items[1] ?? style.items[0], 0.14, 0.56, -0.12, 0.85);
  // Aisle lights at the floor.
  for (const z of [-gap, 0, gap]) glow.box(0.06, 0.03, 0.2, 0xffcf7a, -0.42, 0.01, z);
}

/** Two gate seats in a column with luggage and a charging post between them. */
function gateSeats(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef, gap: number, n: number) {
  for (const z of [-gap, gap]) recliner(b, z, t.accent, INK, false);
  b.box(0.5, 0.05, 0.5, CHROME, 0, 0.4, 0, { r: 0.02 });
  b.cyl(0.05, 0.07, 0.4, CHROME, 0, 0, 0);
  product(b, style.items[(n + 1) % style.items.length], 0.02, 0.5, 0, 0.9, 0.4);
  product(b, 'suitcase', -0.3, 0.2, 0.32, 1.5, 0.2);
  b.box(0.08, 0.86, 0.08, INK, 0.36, 0, 0.3);
  glow.box(0.085, 0.1, 0.085, 0x8fe0ff, 0.36, 0.72, 0.3);
}

/** Two plush armchairs across a tea table with a lamp. */
function teaTable(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef, gap: number) {
  for (const s of [-1, 1]) {
    const z = s * gap;
    b.box(0.68, 0.3, 0.62, t.accent, 0, 0.06, z, { r: 0.08 });
    b.box(0.68, 0.56, 0.16, t.accent, 0, 0.3, z + s * 0.27, { r: 0.07 });
    for (const x of [-1, 1]) b.box(0.13, 0.26, 0.56, shade(t.accent, -0.14), x * 0.33, 0.28, z, { r: 0.05 });
    b.box(0.42, 0.1, 0.42, 0xe7d2a8, 0, 0.36, z - s * 0.02, { r: 0.04 });
    for (const x of [-1, 1]) b.box(0.06, 0.08, 0.06, 0xd4a153, x * 0.27, 0, z);
  }
  b.cyl(0.4, 0.4, 0.05, 0xfaf3e3, 0, 0.56, 0, { seg: 16 });
  b.cyl(0.05, 0.07, 0.52, 0xd4a153, 0, 0.04, 0);
  b.cyl(0.2, 0.24, 0.04, 0xd4a153, 0, 0, 0, { seg: 12 });
  product(b, style.items[0], -0.12, 0.66, 0.05, 0.9);
  b.cyl(0.04, 0.05, 0.2, 0xd4a153, 0.2, 0.61, -0.12);
  glow.cyl(0.07, 0.11, 0.13, 0xffe2a6, 0.2, 0.81, -0.12, { seg: 8 });
}

function treadmill(b: Builder, glow: Builder, t: ThemeDef) {
  b.box(0.78, 0.16, 1.76, INK, 0, 0, 0.06, { r: 0.04 });
  b.box(0.56, 0.03, 1.36, 0x14181d, 0, 0.16, 0.2);
  for (const s of [-1, 1]) {
    b.box(0.08, 0.05, 1.5, t.accent, s * 0.35, 0.16, 0.14);
    b.box(0.06, 1.12, 0.06, CHROME, s * 0.33, 0.16, -0.66, { rx: -0.14 });
    b.box(0.05, 0.05, 0.62, CHROME, s * 0.33, 1.06, -0.36);
  }
  b.box(0.74, 0.3, 0.1, INK, 0, 1.12, -0.82, { r: 0.03, rx: -0.35 });
  glow.box(0.5, 0.17, 0.02, 0x7ff0e6, 0, 1.2, -0.75, { rx: -0.35 });
}

function weightBench(b: Builder, t: ThemeDef) {
  b.box(0.36, 0.1, 1.22, t.accent, 0, 0.42, 0.26, { r: 0.04 });
  for (const z of [-0.2, 0.74]) b.box(0.3, 0.42, 0.07, INK, 0, 0, z);
  for (const s of [-1, 1]) {
    b.box(0.07, 1.16, 0.07, CHROME, s * 0.34, 0, -0.42);
    b.box(0.09, 0.05, 0.16, CHROME, s * 0.34, 1.02, -0.36);
    b.box(0.07, 0.06, 0.5, INK, s * 0.34, 0, -0.42);
  }
  b.cyl(0.028, 0.028, 1.06, CHROME, 0, 1.1, -0.36, { rz: Math.PI / 2 });
  for (const s of [-1, 1]) {
    b.cyl(0.2, 0.2, 0.07, INK, s * 0.46, 1.1, -0.36, { rz: Math.PI / 2, seg: 12 });
    b.cyl(0.14, 0.14, 0.05, t.accent2, s * 0.52, 1.1, -0.36, { rz: Math.PI / 2, seg: 12 });
  }
  // Kettlebells beside the bench.
  for (const [i, x] of [-0.3, 0, 0.3].entries()) {
    b.sphere(0.11, [0xe24a3b, 0x4c8df6, 0xffc23d][i], x, 0.11, -0.84, { seg: 7 });
    b.torus(0.06, 0.02, INK, x, 0.24, -0.84);
  }
}

function spinBike(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef) {
  b.box(0.5, 0.06, 1.0, INK, 0, 0, 0.42, { r: 0.02 });
  b.cyl(0.3, 0.3, 0.07, t.accent, 0, 0.36, 0.1, { rz: Math.PI / 2, seg: 16 });
  b.cyl(0.24, 0.24, 0.075, INK, 0, 0.36, 0.1, { rz: Math.PI / 2, seg: 16 });
  b.box(0.07, 0.74, 0.07, CHROME, 0, 0.06, 0.62, { rx: -0.2 });
  b.box(0.2, 0.06, 0.3, INK, 0, 0.84, 0.72, { r: 0.03 });
  b.box(0.07, 0.9, 0.07, CHROME, 0, 0.06, 0.12, { rx: 0.2 });
  b.box(0.48, 0.05, 0.05, INK, 0, 1.0, -0.06);
  glow.box(0.16, 0.1, 0.02, 0x7ff0e6, 0, 1.05, -0.04);
  // Dumbbell rack and a shelf of towels and water.
  b.box(0.9, 0.06, 0.4, INK, 0, 0.3, -0.72);
  b.box(0.9, 0.06, 0.4, INK, 0, 0.7, -0.72);
  for (const s of [-1, 1]) b.box(0.06, 0.92, 0.4, CHROME, s * 0.45, 0, -0.72);
  for (let i = 0; i < 3; i++) {
    const x = -0.28 + i * 0.28;
    b.cyl(0.03, 0.03, 0.2, CHROME, x, 0.42, -0.72, { rx: Math.PI / 2 });
    for (const s of [-1, 1]) b.cyl(0.08, 0.08, 0.07, [0xe24a3b, 0x4c8df6, 0xffc23d][i], x, 0.42, -0.72 + s * 0.11, { rx: Math.PI / 2, seg: 8 });
    product(b, style.items[i % style.items.length], x, 0.82, -0.72, 0.8);
  }
}

/** Two arcade cabinets back to back. */
function cabinetPair(b: Builder, glow: Builder, n: number) {
  const bodies = [0x5a3fc0, 0xd8456b, 0x1f9d8f, 0xe07a2b];
  const screens = [0x5be6ef, 0xffbb4a, 0xd36dd3, 0x8be28f];
  for (const [i, s] of [-1, 1].entries()) {
    const body = bodies[(n + i) % 4], z = s * 0.42;
    b.box(0.82, 1.06, 0.72, body, 0, 0, z, { r: 0.04 });
    b.box(0.82, 0.78, 0.4, body, 0, 1.06, z - s * 0.16, { r: 0.04 });
    b.box(0.86, 0.26, 0.46, INK, 0, 1.84, z - s * 0.13, { r: 0.04 });
    b.box(0.84, 0.1, 0.4, INK, 0, 1.0, z + s * 0.2, { rx: s * 0.25 });
    glow.box(0.64, 0.5, 0.02, 0x101a30, 0, 1.2, z + s * 0.05);
    for (let k = 0; k < 3; k++) glow.box(0.16 + 0.12 * ((k + n) % 3), 0.07, 0.022, screens[(n + i + k) % 4], -0.16 + 0.1 * k, 1.28 + k * 0.12, z + s * 0.052);
    glow.box(0.7, 0.14, 0.02, screens[(n + i) % 4], 0, 1.9, z + s * 0.105);
    b.cyl(0.02, 0.02, 0.12, INK, -0.2, 1.09, z + s * 0.22);
    b.sphere(0.05, 0xf15551, -0.2, 1.24, z + s * 0.22, { seg: 6 });
    for (let k = 0; k < 2; k++) b.cyl(0.04, 0.04, 0.03, k ? 0xffc23d : 0x5be6ef, 0.1 + k * 0.14, 1.1, z + s * 0.22, { seg: 8 });
  }
}

/** A steel bench with a tool chest and whatever this workshop works on. */
function workBench(b: Builder, glow: Builder, id: string, style: UpperStyle, t: ThemeDef, n: number) {
  b.box(0.92, 0.07, 1.3, 0x9a6b42, 0, 0.84, 0.3, { r: 0.02 });
  for (const x of [-0.4, 0.4]) for (const z of [-0.28, 0.88]) b.box(0.07, 0.84, 0.07, 0x4a5157, x, 0, z);
  b.box(0.84, 0.04, 1.2, 0x4a5157, 0, 0.26, 0.3);
  for (let i = 0; i < 3; i++) product(b, style.items[(i + n) % style.items.length], i % 2 ? 0.18 : -0.18, 0.96, -0.1 + i * 0.4, 1.0, i * 0.7);
  product(b, style.items[(n + 1) % style.items.length], 0, 0.36, 0.3, 1.1);
  // Pegboard with a work light over the bench.
  b.box(0.06, 0.86, 1.3, 0x6c7680, -0.45, 0.91, 0.3);
  for (let i = 0; i < 4; i++) b.box(0.03, 0.26 + 0.08 * (i % 2), 0.07, [0xe24a3b, CHROME, 0xf2c230, CHROME][i], -0.41, 1.2, -0.12 + i * 0.28);
  glow.box(0.08, 0.04, 0.9, 0xfff0c2, -0.36, 1.74, 0.3);
  b.box(0.12, 0.05, 0.96, 0x4a5157, -0.38, 1.78, 0.3);
  // Rolling tool chest.
  b.box(0.8, 0.88, 0.5, 0xc9372c, 0, 0.08, -0.72, { r: 0.03 });
  for (let i = 0; i < 4; i++) b.box(0.7, 0.03, 0.02, CHROME, 0, 0.26 + i * 0.19, -0.46);
  for (const x of [-0.32, 0.32]) b.cyl(0.05, 0.05, 0.06, INK, x, 0.03, -0.72, { rz: Math.PI / 2 });
  if (id === 'factory') {
    // A small robot arm on the chest.
    b.cyl(0.16, 0.2, 0.12, 0xf28a2e, 0, 0.96, -0.72, { seg: 10 });
    b.box(0.1, 0.5, 0.1, 0xf28a2e, 0, 1.06, -0.72, { rx: 0.35 });
    b.box(0.08, 0.42, 0.08, 0xf28a2e, 0, 1.46, -0.52, { rx: 1.1 });
    b.sphere(0.07, INK, 0, 1.52, -0.56, { seg: 6 });
    glow.sphere(0.04, 0xff5a4a, 0, 1.66, -0.2, { seg: 6 });
  } else if (id === 'petrol') {
    // Oil drum on the chest.
    b.cyl(0.2, 0.2, 0.44, t.accent, 0.16, 0.96, -0.72, { seg: 12 });
    b.cyl(0.21, 0.21, 0.03, CHROME, 0.16, 1.14, -0.72, { seg: 12 });
    b.cyl(0.07, 0.09, 0.22, 0xf2c230, -0.2, 0.96, -0.7, { seg: 8 });
  } else {
    // Buckets and a polisher.
    b.cyl(0.16, 0.12, 0.24, 0x4c8df6, 0.18, 0.96, -0.72, { seg: 10 });
    b.cyl(0.15, 0.15, 0.06, 0xffd34a, -0.18, 0.96, -0.72, { seg: 12 });
    b.box(0.1, 0.12, 0.3, INK, -0.18, 1.02, -0.72, { r: 0.03 });
  }
}

/** A bay of pallet racking loaded with parcels. */
function palletRack(b: Builder, style: UpperStyle, n: number) {
  for (const x of [-0.48, 0.48]) for (const z of [-0.96, 0.96]) b.box(0.08, 2.36, 0.08, 0xf28a2e, x, 0, z);
  for (let level = 0; level < 3; level++) {
    const y = 0.12 + level * 0.76;
    for (const x of [-0.48, 0.48]) b.box(0.07, 0.1, 1.92, 0x3d6fb3, x, y - 0.1, 0);
    b.box(0.98, 0.05, 1.86, 0xa9794c, 0, y, 0);
    for (let i = 0; i < 3; i++) {
      const z = -0.6 + i * 0.6, tall = 0.34 + 0.14 * ((i + level + n) % 3);
      if ((i + level + n) % 4 === 3) product(b, style.items[(i + n) % style.items.length], 0, y + 0.06, z, 1.25, i * 0.5);
      else {
        b.box(0.8, tall, 0.5, (i + level) % 2 ? CARD : shade(CARD, -0.1), 0, y + 0.05, z, { r: 0.02 });
        b.box(0.82, 0.03, 0.09, 0xe9dcc0, 0, y + 0.05 + tall * 0.55, z);
      }
    }
  }
  for (const z of [-0.96, 0.96]) b.box(1.02, 0.05, 0.05, 0xf28a2e, 0, 2.3, z);
}

/**
 * One fitting of the room, standing on the floor at the origin. It runs along z, with +z
 * towards the street, and stays inside the style's footprint.
 */
export function upperSpot(b: Builder, glow: Builder, id: string, style: UpperStyle, t: ThemeDef, n: number, gap: number) {
  switch (style.kind) {
    case 'market': gondolaRun(b, style, t, n); break;
    case 'boutique': if (id === 'mall' && n % 2) vitrineRun(b, glow, style, t, n); else clothesRun(b, t, n); break;
    case 'showroom': if (id === 'furniture') roomSet(b, glow, t, n); else demoIsland(b, glow, style, t, n); break;
    case 'screening': screeningPod(b, glow, style, t, gap); break;
    case 'terminal': gateSeats(b, glow, style, t, gap, n); break;
    case 'suite': teaTable(b, glow, style, t, gap); break;
    case 'fitness': if (n % 3 === 0) treadmill(b, glow, t); else if (n % 3 === 1) weightBench(b, t); else spinBike(b, glow, style, t); break;
    case 'arcade': cabinetPair(b, glow, n); break;
    case 'workshop': workBench(b, glow, id, style, t, n); break;
    case 'storage': palletRack(b, style, n); break;
    case 'dining': break;
  }
}

/** The pair of armchairs in the rear corners of a room where guests sit. */
export function upperCorner(b: Builder, glow: Builder, id: string, style: UpperStyle, t: ThemeDef, side: number) {
  if (style.seats) {
    loungeChair(b, -0.51, 0.05, -0.89, 0.35);
    loungeChair(b, 0.51, 0.05, -0.89, -0.35);
    loungeTable(b.push(0, 0.05, 0.1), 0, 0); b.pop();
    b.cyl(0.25, 0.16, 0.52, IVORY, -side * 0.99, 0, -0.94);
    for (let j = 0; j < 7; j++) b.sphere(0.2, j % 2 ? 0x286342 : 0x609253, -side * 0.99 + 0.16 * Math.sin(j), 0.85, -0.94 + 0.17 * Math.cos(j), { sy: 2.3, seg: 7 });
    return;
  }
  // A working corner: one more fitting, turned to run along the back wall.
  b.push(0, 0.04, -0.3, Math.PI / 2);
  glow.push(0, 0.04, -0.3, Math.PI / 2);
  upperSpot(b, glow, id, style, t, side > 0 ? 4 : 5, 0.84);
  b.pop(); glow.pop();
}

export interface FacadeFrame {
  /** Centre of the front across the building, and half its width. */
  cx: number;
  half: number;
  /** Height of the second floor and of the roof above it. */
  floor: number;
  roof: number;
}

/**
 * The front of the second storey for every kind but the dining halls, which keep their
 * arched loggia. `b` and `glow` belong to the outer shell and `glass` holds its panes: all
 * three are cut away once the player is inside. `deck` is the storey itself, which stays.
 */
export function upperFacade(b: Builder, glow: Builder, glass: Builder, deck: Builder, style: UpperStyle, t: ThemeDef, f: FacadeFrame) {
  const { cx, half, floor, roof } = f, width = half * 2;
  const cream = 0xffedce, dark = 0x2c343d;
  const pitch = style.facade === 'terminal' ? 4.4 : style.facade === 'marquee' ? 4.4 : style.facade === 'industrial' ? 3.7 : 3.3;
  const bays = Math.max(2, Math.round(width / pitch)), bay = (width - 0.4) / bays;
  const mid = (i: number) => cx - half + 0.2 + (i + 0.5) * bay;
  const post = (i: number) => cx - half + 0.2 + i * bay;
  const top = floor + 3.27;
  // Ceiling lights in every bay, so the room reads from the street after dark.
  for (let i = 0; i < bays; i++) {
    b.box(bay * 0.46, 0.06, 0.24, style.facade === 'industrial' ? dark : cream, mid(i), roof - 0.47, -0.9);
    glow.box(bay * 0.42, 0.03, 0.18, style.kind === 'arcade' ? 0xc9a6ff : style.facade === 'terminal' || style.kind === 'showroom' ? 0xeaf6ff : 0xffe8b8, mid(i), roof - 0.5, -0.9);
  }
  if (style.facade === 'glazed') {
    const head = style.kind === 'suite' ? t.wall : t.wallTrim;
    b.box(width, 0.56, 0.44, head, cx, floor + 2.71, -0.08);
    b.box(width + 0.12, 0.07, 0.52, t.accent2, cx, floor + 2.66, -0.06);
    b.box(width + 0.12, 0.07, 0.52, t.accent2, cx, floor + 3.2, -0.06);
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.34, 3.27, 0.46, t.wall, x, floor, -0.08);
      b.box(0.42, 0.3, 0.54, t.wallTrim, x, floor, -0.08);
      b.box(0.42, 0.1, 0.54, t.wallTrim, x, floor + 2.56, -0.08);
      if (style.kind === 'suite') {
        // A pennant on every pier.
        b.cyl(0.018, 0.018, 0.9, 0xd4a153, x, floor + 1.9, 0.34, { rx: 0.5 });
        b.fin([[0, 0], [0.5, -0.14], [0, -0.3]], 0.02, i % 2 ? t.accent : t.accent2, x, floor + 2.82, 0.62);
      }
    }
    for (let i = 0; i < bays; i++) {
      const x = mid(i), w = bay - 0.34;
      if (style.awning) {
        const stripes = Math.max(4, Math.round(w / 0.42)), sw = w / stripes;
        for (let k = 0; k < stripes; k++) {
          const colour = k % 2 ? cream : t.accent, sx = x - w / 2 + (k + 0.5) * sw;
          b.box(sw, 0.05, 0.66, colour, sx, floor + 2.4, 0.42, { rx: 0.42 });
          b.box(sw, 0.15, 0.035, colour, sx, floor + 2.16, 0.72);
        }
        for (const s of [-1, 1]) b.box(0.03, 0.03, 0.64, dark, x + s * (w / 2 - 0.03), floor + 2.37, 0.42, { rx: 0.42 });
      } else {
        // A thin metal canopy with a lit edge.
        b.box(w + 0.1, 0.06, 0.7, dark, x, floor + 2.58, 0.42);
        glow.box(w - 0.2, 0.03, 0.04, 0xfff0c2, x, floor + 2.56, 0.74);
      }
      if (style.glass) {
        glass.box(w, 1.6, 0.04, 0xffffff, x, floor + 0.96, 0.0);
        b.box(w, 0.05, 0.08, dark, x, floor + 0.94, 0.0);
        const panes = Math.max(2, Math.round(w / 1.1));
        for (let k = 1; k < panes; k++) b.box(0.045, 1.62, 0.07, dark, x - w / 2 + k * w / panes, floor + 0.96, 0.0);
      }
      if (style.kind === 'suite') {
        // Flower boxes along the rail, as on any hotel balcony.
        deck.box(w - 0.5, 0.26, 0.34, 0x74432c, x, floor + 0.5, 0.05);
        for (let j = 0; j < Math.floor((w - 0.6) / 0.2); j++) {
          const px = x - (w - 0.6) / 2 + j * 0.2 + 0.1;
          deck.sphere(0.15, j % 2 ? 0x33704c : 0x57934b, px, floor + 0.82, 0.07, { seg: 6 });
          if (j % 3 === 0) deck.sphere(0.08, j % 2 ? 0xffac55 : 0xff7663, px, floor + 0.95, 0.16, { seg: 6 });
        }
      }
    }
  } else if (style.facade === 'industrial') {
    const brick = t.wall, steel = 0x39424c;
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.5, 3.27, 0.5, brick, x, floor, -0.08);
      b.box(0.56, 0.24, 0.56, steel, x, floor, -0.08);
      b.box(0.56, 0.1, 0.56, steel, x, top - 0.1, -0.08);
    }
    // Riveted beam with hazard chevrons, and a factory clerestory above it.
    b.box(width, 0.26, 0.36, steel, cx, floor + 2.2, -0.04);
    const marks = Math.round(width / 0.5);
    for (let k = 0; k < marks; k++) if (k % 2) b.box(0.2, 0.2, 0.02, 0xf2c230, cx - half + (k + 0.5) * width / marks, floor + 2.23, 0.15, { rz: 0.6 });
    b.box(width, 0.1, 0.3, steel, cx, top - 0.1, -0.04);
    for (let i = 0; i < bays; i++) {
      const x = mid(i), w = bay - 0.5;
      glass.box(w, 0.72, 0.03, 0xffffff, x, floor + 2.46, -0.04);
      const panes = Math.max(3, Math.round(w / 0.62));
      for (let k = 1; k < panes; k++) b.box(0.05, 0.72, 0.09, steel, x - w / 2 + k * w / panes, floor + 2.46, -0.04);
      b.box(w, 0.05, 0.09, steel, x, floor + 2.8, -0.04);
      // Caged work lamp on the beam.
      b.box(0.16, 0.1, 0.16, steel, x, floor + 2.1, 0.2);
      glow.sphere(0.075, 0xffe2a6, x, floor + 2.06, 0.2, { seg: 6 });
    }
    if (style.kind === 'storage') {
      // Hoist beam over the last bay, clear of the room's name, with a crate on the hook.
      const x = mid(bays - 1);
      b.box(0.16, 0.22, 1.7, 0xf2c230, x, top - 0.36, 0.5);
      b.box(0.3, 0.2, 0.3, steel, x, top - 0.52, 1.1);
      b.cyl(0.02, 0.02, 0.9, steel, x, top - 1.42, 1.1);
      b.box(0.62, 0.5, 0.62, CARD, x, top - 1.92, 1.1, { r: 0.03 });
      b.box(0.64, 0.05, 0.1, 0xe9dcc0, x, top - 1.66, 1.1);
    } else {
      // Extraction ducts up the piers.
      for (const i of [0, bays]) {
        const x = post(i) + (i ? -0.5 : 0.5);
        b.cyl(0.13, 0.13, 2.3, CHROME, x, floor + 0.96, 0.24, { seg: 10 });
        b.cyl(0.17, 0.13, 0.14, CHROME, x, floor + 3.1, 0.24, { seg: 10 });
      }
    }
  } else if (style.facade === 'marquee') {
    const band = style.kind === 'fitness' ? dark : 0x1d2230;
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.5, 3.27, 0.5, t.wallTrim, x, floor, -0.08);
      b.box(0.58, 0.3, 0.58, band, x, floor, -0.08);
      for (let j = 0; j < 3; j++) b.box(0.06, 2.0, 0.04, t.accent2, x - 0.14 + j * 0.14, floor + 0.36, 0.18);
    }
    b.box(width + 0.1, 0.8, 0.54, band, cx, floor + 2.47, -0.02);
    for (const y of [floor + 2.43, floor + 3.24]) b.box(width + 0.18, 0.07, 0.62, t.accent2, cx, y, -0.02);
    if (style.kind === 'fitness') {
      // Racing stripes across the band.
      const marks = Math.round(width / 0.9);
      for (let k = 0; k < marks; k++) b.box(0.16, 0.62, 0.02, k % 2 ? t.accent : t.accent2, cx - half + (k + 0.5) * width / marks, floor + 2.56, 0.26, { rz: -0.5 });
      glow.box(width - 0.4, 0.035, 0.03, 0x9ff5ec, cx, floor + 2.4, 0.29);
    } else {
      // Chasing bulbs under the band; the arcade's are neon.
      const neon = [0x5be6ef, 0xff6ad5, 0xffe14d];
      const bulbs = Math.round(width / 0.42);
      for (let k = 0; k <= bulbs; k++) {
        const x = cx - half + 0.05 + k * (width - 0.1) / bulbs;
        glow.sphere(0.065, style.kind === 'arcade' ? neon[k % 3] : 0xffe2a6, x, floor + 2.4, 0.27, { seg: 6 });
        if (k % 2) glow.sphere(0.05, style.kind === 'arcade' ? neon[(k + 1) % 3] : 0xffd27a, x, floor + 3.31, 0.27, { seg: 6 });
      }
    }
    // Blade sign on the last pier.
    const bx = cx + half - 0.12;
    b.box(0.2, 2.3, 0.86, t.accent, bx, floor + 0.2, 0.62, { r: 0.05 });
    b.box(0.24, 0.1, 0.92, t.accent2, bx, floor + 2.5, 0.62);
    b.box(0.24, 0.1, 0.92, t.accent2, bx, floor + 0.14, 0.62);
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) glow.sphere(0.06, k % 2 ? 0xffe2a6 : style.kind === 'arcade' ? 0x5be6ef : 0xffc45a, bx + s * 0.11, floor + 0.5 + k * 0.44, 0.62 + (k % 2 ? 0.18 : -0.18), { seg: 6 });
  } else {
    // Terminal: raking white struts, glass between them and a long canopy with a lit edge.
    const white = 0xf4f7fa;
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.cyl(0.1, 0.12, 3.05, white, x, floor, 0.02, { seg: 10 });
      b.cyl(0.2, 0.2, 0.2, t.accent, x, floor, 0.02, { seg: 10 });
      if (i < bays) for (const s of [-1, 1]) b.box(0.07, 3.2, 0.07, white, mid(i) + s * bay * 0.27, floor, 0.02, { rz: s * 0.16 });
    }
    for (let i = 0; i < bays; i++) {
      const x = mid(i), w = bay - 0.24;
      glass.box(w, 2.02, 0.04, 0xffffff, x, floor + 0.96, 0.02);
      b.box(w, 0.05, 0.08, CHROME, x, floor + 0.94, 0.02);
      b.box(w, 0.05, 0.08, CHROME, x, floor + 1.96, 0.02);
    }
    b.box(width + 0.7, 0.14, 1.0, white, cx, floor + 3.04, 0.26, { r: 0.04 });
    b.box(width + 0.74, 0.1, 0.1, t.accent, cx, floor + 3.06, 0.76);
    glow.box(width + 0.3, 0.03, 0.05, 0x9fe1ff, cx, floor + 3.02, 0.7);
    // Amber wayfinding beacons at both ends of the canopy.
    for (const s of [-1, 1]) {
      b.cyl(0.03, 0.03, 0.5, CHROME, cx + s * (half + 0.1), floor + 3.18, 0.6);
      glow.sphere(0.08, t.accent2, cx + s * (half + 0.1), floor + 3.72, 0.6, { seg: 6 });
    }
  }
}
