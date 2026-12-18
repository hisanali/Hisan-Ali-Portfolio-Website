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

export type UpperFacade =
  | 'loggia' | 'terrace' | 'glazed' | 'industrial' | 'marquee'           // open to the street
  | 'conservatory' | 'curtain' | 'masonry' | 'deco' | 'shed' | 'brick' | 'terminal'; // closed in

export type UpperRoof =
  | 'garden' | 'greenhouse' | 'pool' | 'cinema' | 'court' | 'plant' | 'helipad' | 'lookout' | 'solar' | 'neon' | 'sundeck';

const OPEN: UpperFacade[] = ['loggia', 'terrace', 'glazed', 'industrial', 'marquee'];

/** What each roof is called in the upgrade that opens it. */
const ROOF_NAMES: Record<UpperRoof, string> = {
  garden: 'Rooftop garden', greenhouse: 'Rooftop greenhouse', pool: 'Rooftop pool', cinema: 'Open-air cinema', court: 'Rooftop ball court',
  plant: 'Works deck', helipad: 'Helipad', lookout: 'Viewing deck', solar: 'Solar roof', neon: 'Neon roof deck', sundeck: 'Sun deck',
};
/** Roof surface and the patch round its centrepiece, and whether hedges and trees grow there. */
const ROOFS: Record<UpperRoof, [number, number, boolean]> = {
  garden: [0x82aa66, 0x75a563, true],
  greenhouse: [0xcbbf9f, 0xb6a57f, true],
  pool: [0xe6dcc6, 0xd9ccb0, true],
  cinema: [0x4a4f63, 0x3c4052, true],
  court: [0x3e7ea6, 0xd9793b, false],
  plant: [0x9aa0a3, 0x868c90, false],
  helipad: [0x4b5158, 0x40464d, false],
  lookout: [0xd5dbe1, 0xc3cad2, true],
  solar: [0xb4bac0, 0xa3a9b0, false],
  neon: [0x2b2550, 0x3a3170, false],
  sundeck: [0xc9a37a, 0xb98f66, true],
};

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
  /** An open balcony behind a rail, or a room closed in behind a wall and windows. */
  open: boolean;
  /** What the roof above is laid out as. */
  roof: UpperRoof;
  /** The roof's name, as the third-floor upgrade offers it. */
  roofName: string;
  /** Roof surface, and the patch round its centrepiece. */
  ground: [number, number];
  /** Hedges and trees along the roof's edges; bare roofs get kerbs and vents. */
  hedge: boolean;
  /** Striped canvas over each bay of a glazed front. */
  awning: boolean;
  /** Glass in the bays of the front. */
  glass: boolean;
  /** What the shop sells, for the displays. */
  items: ItemKind[];
}

type Base = Omit<UpperStyle, 'kind' | 'items' | 'open' | 'roof' | 'roofName' | 'ground' | 'hedge'>;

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

// Kind of room, what it displays, the front of the storey and the layout of the roof. Shops of
// one kind still get fronts and roofs of their own, so no two buildings in a street match.
const SHOPS: Record<string, [UpperKind, ItemKind[], UpperFacade, UpperRoof]> = {
  burger: ['dining', ['burger', 'soda'], 'loggia', 'garden'],
  coffee: ['dining', ['croissant', 'coffee'], 'terrace', 'sundeck'],
  pizza: ['dining', ['pizza', 'bottle'], 'glazed', 'garden'],
  bakery: ['dining', ['donut', 'bread'], 'conservatory', 'sundeck'],
  noodles: ['dining', ['noodles', 'bottle'], 'loggia', 'garden'],
  boba: ['dining', ['boba', 'chocolate'], 'terrace', 'sundeck'],
  icecream: ['dining', ['icecream', 'shake'], 'glazed', 'pool'],
  supermarket: ['market', ['produce', 'fruit', 'milk', 'snack'], 'curtain', 'greenhouse'],
  fashion: ['boutique', ['handbag', 'sneakers', 'tee'], 'masonry', 'sundeck'],
  mall: ['boutique', ['perfume', 'handbag', 'sneakers'], 'curtain', 'garden'],
  electronics: ['showroom', ['laptop', 'phone', 'robot'], 'curtain', 'solar'],
  furniture: ['showroom', ['chair', 'sidetable', 'sofa'], 'glazed', 'sundeck'],
  cinema: ['screening', ['popcorn', 'soda'], 'deco', 'cinema'],
  gym: ['fitness', ['water', 'towel', 'smoothie'], 'curtain', 'court'],
  arcade: ['arcade', ['token', 'robot'], 'marquee', 'neon'],
  hotel: ['suite', ['tray', 'keycard'], 'masonry', 'pool'],
  carwash: ['workshop', ['wax', 'soap', 'towel'], 'shed', 'plant'],
  petrol: ['workshop', ['oil', 'gearbox', 'fuel'], 'industrial', 'solar'],
  factory: ['workshop', ['coil', 'gearbox', 'robot'], 'brick', 'plant'],
  warehouse: ['storage', ['parcel', 'freight'], 'shed', 'helipad'],
  airport: ['terminal', ['suitcase', 'boardingpass', 'souvenir'], 'terminal', 'lookout'],
};

const cache = new Map<string, UpperStyle>();

export function upperStyle(id: string): UpperStyle {
  let style = cache.get(id);
  if (!style) {
    const [kind, items, facade, roof] = SHOPS[id] ?? ['dining', ['croissant', 'coffee'] as ItemKind[], 'loggia', 'garden'];
    const [ground, patch, hedge] = ROOFS[roof];
    style = { kind, items, ...KINDS[kind], facade, open: OPEN.includes(facade), roof, roofName: ROOF_NAMES[roof], ground: [ground, patch], hedge };
    // An awning front needs its canvas whatever the kind of room behind it.
    if (facade === 'glazed' && kind === 'dining') style.awning = true;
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
  /** How far back the building runs. */
  depth: number;
  /** Window light that only shows after dark. */
  lights: Builder;
  /** Parapets, fins and masts above the roof line. Left off across the road, where they would hide the pavement. */
  crown: boolean;
}

const PITCH: Record<UpperFacade, number> = {
  loggia: 4.6, terrace: 3.0, glazed: 3.3, industrial: 3.7, marquee: 4.4,
  conservatory: 2.5, curtain: 3.6, masonry: 3.1, deco: 3.4, shed: 3.6, brick: 3.0, terminal: 4.4,
};

/**
 * The front of the second storey for every shop but those with an arched loggia. `b`, `glow`
 * and `glass` belong to the outer shell and are cut away once the player is inside; `deck` is
 * the storey itself, which stays. Open fronts are a balcony behind the storey's rail; closed
 * fronts are a wall with windows, with side walls to match.
 */
export function upperFacade(b: Builder, glow: Builder, glass: Builder, deck: Builder, style: UpperStyle, t: ThemeDef, f: FacadeFrame) {
  const { cx, half, floor, roof, depth, lights } = f, width = half * 2;
  const cream = 0xffedce, dark = 0x2c343d, brass = 0xd4a153;
  const kind = style.facade;
  const bays = Math.max(2, Math.round(width / PITCH[kind])), bay = (width - 0.4) / bays;
  const mid = (i: number) => cx - half + 0.2 + (i + 0.5) * bay;
  const post = (i: number) => cx - half + 0.2 + i * bay;
  const top = floor + 3.27;
  const Z = -0.08, T = 0.4, face = Z + T / 2;
  // Ceiling lights in every bay, so the room reads from the street after dark.
  for (let i = 0; i < bays; i++) {
    b.box(bay * 0.46, 0.06, 0.24, kind === 'industrial' || kind === 'shed' ? dark : cream, mid(i), roof - 0.47, -0.9);
    glow.box(bay * 0.42, 0.03, 0.18, style.kind === 'arcade' ? 0xc9a6ff : kind === 'terminal' || style.kind === 'showroom' ? 0xeaf6ff : 0xffe8b8, mid(i), roof - 0.5, -0.9);
  }
  /** Walls down both sides of a closed-in storey. */
  const sides = (colour: number) => {
    for (const s of [-1, 1]) b.box(0.34, 3.27, depth - 0.55, colour, cx + s * (half - 0.13), floor, -(depth + 0.01) / 2);
  };
  /** A wall with one real window in every bay: sill band, head band and piers round a pane. */
  const wall = (colour: number, sill: number, head: number, pier: number, frame: number, cols: number, rows: number) => {
    const bw = width / bays, w = bw - pier, h = head - sill;
    b.box(width, sill, T, colour, cx, floor, Z);
    b.box(width, 3.27 - head, T, colour, cx, floor + head, Z);
    for (let i = 0; i <= bays; i++) {
      const end = i === 0 || i === bays, x = cx - half + i * bw + (i === 0 ? pier / 4 : i === bays ? -pier / 4 : 0);
      b.box(end ? pier / 2 : pier, h, T - 0.03, colour, x, floor + sill, Z);
    }
    const xs: number[] = [];
    for (let i = 0; i < bays; i++) {
      const x = cx - half + (i + 0.5) * bw;
      xs.push(x);
      glass.box(w, h, 0.04, 0xffffff, x, floor + sill, Z + 0.05);
      lights.box(w - 0.04, h - 0.04, 0.02, 0xffd592, x, floor + sill + 0.02, Z - 0.12);
      b.box(w + 0.14, 0.07, 0.18, frame, x, floor + sill - 0.03, face + 0.03);
      for (let k = 1; k < cols; k++) b.box(0.05, h, 0.09, frame, x - w / 2 + k * w / cols, floor + sill, Z + 0.05);
      for (let k = 1; k < rows; k++) b.box(w, 0.05, 0.09, frame, x, floor + sill + k * h / rows - 0.025, Z + 0.05);
    }
    return { xs, w, h, bw };
  };
  /** A window painted onto a solid wall: dark by day, lit at night. */
  const pane = (x: number, y: number, w: number, h: number, frame: number) => {
    b.box(w + 0.12, h + 0.12, 0.05, frame, x, y - 0.06, face + 0.02);
    b.box(w, h, 0.03, 0x2b3947, x, y, face + 0.05);
    lights.box(w - 0.04, h - 0.04, 0.02, 0xffd592, x, y + 0.02, face + 0.075);
    glass.box(w, h, 0.02, 0xffffff, x, y, face + 0.095);
  };
  const awning = (x: number, w: number, y: number, colour: number) => {
    const stripes = Math.max(3, Math.round(w / 0.42)), sw = w / stripes;
    for (let k = 0; k < stripes; k++) {
      const c = k % 2 ? cream : colour, sx = x - w / 2 + (k + 0.5) * sw;
      b.box(sw, 0.05, 0.66, c, sx, y, 0.42, { rx: 0.42 });
      b.box(sw, 0.15, 0.035, c, sx, y - 0.24, 0.72);
    }
    for (const s of [-1, 1]) b.box(0.03, 0.03, 0.64, dark, x + s * (w / 2 - 0.03), y - 0.03, 0.42, { rx: 0.42 });
  };

  if (kind === 'terrace') {
    // Timber posts, a slatted canopy reaching over the street, hanging baskets and a string of bulbs.
    const wood = 0x8a5a3a, beam = 0x6b422b;
    for (let i = 0; i <= bays; i++) {
      b.box(0.2, 3.02, 0.2, wood, post(i), floor, 0.02);
      b.box(0.32, 0.2, 0.32, beam, post(i), floor, 0.02);
    }
    b.box(width, 0.2, 0.26, beam, cx, floor + 2.74, 0.02);
    b.box(width, 0.1, 0.12, beam, cx, floor + 2.96, 0.98);
    const slats = Math.round(width / 0.52);
    for (let k = 0; k <= slats; k++) b.box(0.1, 0.07, 1.36, wood, cx - half + 0.1 + k * (width - 0.2) / slats, floor + 2.95, 0.36);
    const flags = Math.round(width / 0.5);
    for (let k = 0; k < flags; k++) b.fin([[-0.22, 0], [0.22, 0], [0, -0.3]], 0.02, [t.accent, cream, t.accent2][k % 3], cx - half + (k + 0.5) * width / flags, floor + 2.74, 0.17);
    const bulbs = Math.round(width / 0.6);
    for (let k = 0; k <= bulbs; k++) glow.sphere(0.06, 0xffe2a6, cx - half + 0.1 + k * (width - 0.2) / bulbs, floor + 2.82 - 0.1 * Math.abs(Math.sin(k * 1.3)), 0.98, { seg: 6 });
    for (let i = 0; i < bays; i++) {
      const x = mid(i);
      b.cyl(0.012, 0.012, 0.5, dark, x, floor + 2.42, 0.7);
      b.cyl(0.2, 0.12, 0.2, 0x9a623f, x, floor + 2.22, 0.7, { seg: 8 });
      for (let j = 0; j < 6; j++) b.sphere(0.17, j % 2 ? 0x33704c : 0x57934b, x + 0.17 * Math.sin(j * 1.1), floor + 2.36 - (j % 3) * 0.12, 0.7 + 0.17 * Math.cos(j * 1.1), { seg: 6 });
      b.sphere(0.08, i % 2 ? 0xff7663 : 0xffc23d, x + 0.12, floor + 2.5, 0.84, { seg: 6 });
    }
  } else if (kind === 'conservatory') {
    // A white glasshouse front with a scalloped valance.
    const white = 0xfdfaf2;
    const { xs, bw } = wall(white, 0.56, 2.5, 0.2, 0xdfe6e3, 3, 2);
    sides(white);
    b.box(width + 0.14, 0.09, 0.52, t.accent2, cx, floor + 3.18, Z);
    b.box(width + 0.14, 0.07, 0.5, t.accent, cx, floor + 0.5, Z);
    const scallops = Math.round(width / 0.36);
    for (let k = 0; k < scallops; k++) b.cyl(0.17, 0.17, 0.03, k % 2 ? t.accent : cream, cx - half + (k + 0.5) * width / scallops, floor + 2.5, face + 0.03, { rx: Math.PI / 2, seg: 10 });
    for (const x of xs) {
      // A fanlight over each window.
      b.cyl(bw * 0.3, bw * 0.3, 0.03, 0x2b3947, x, floor + 2.6, face + 0.012, { rx: Math.PI / 2, seg: 14 });
      lights.cyl(bw * 0.27, bw * 0.27, 0.02, 0xffd592, x, floor + 2.6, face + 0.04, { rx: Math.PI / 2, seg: 14 });
    }
    if (f.crown) {
      const g = Math.min(2.8, half * 0.62);
      b.fin([[-g, 0], [g, 0], [0, g * 0.6]], 0.3, white, cx, roof - 0.02, Z + 0.06);
      b.cyl(g * 0.22, g * 0.22, 0.04, 0x8fc7d8, cx, roof + g * 0.22, Z + 0.24, { rx: Math.PI / 2, seg: 14 });
      b.sphere(0.13, brass, cx, roof + g * 0.6, Z + 0.06, { seg: 8 });
    }
  } else if (kind === 'glazed') {
    const head = style.kind === 'suite' ? t.wall : t.wallTrim;
    b.box(width, 0.56, 0.44, head, cx, floor + 2.71, -0.08);
    b.box(width + 0.12, 0.07, 0.52, t.accent2, cx, floor + 2.66, -0.06);
    b.box(width + 0.12, 0.07, 0.52, t.accent2, cx, floor + 3.2, -0.06);
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.34, 3.27, 0.46, t.wall, x, floor, -0.08);
      b.box(0.42, 0.3, 0.54, t.wallTrim, x, floor, -0.08);
      b.box(0.42, 0.1, 0.54, t.wallTrim, x, floor + 2.56, -0.08);
    }
    for (let i = 0; i < bays; i++) {
      const x = mid(i), w = bay - 0.34;
      if (style.awning) awning(x, w, floor + 2.4, t.accent);
      else {
        b.box(w + 0.1, 0.06, 0.7, dark, x, floor + 2.58, 0.42);
        glow.box(w - 0.2, 0.03, 0.04, 0xfff0c2, x, floor + 2.56, 0.74);
      }
      if (style.glass) {
        glass.box(w, 1.6, 0.04, 0xffffff, x, floor + 0.96, 0.0);
        b.box(w, 0.05, 0.08, dark, x, floor + 0.94, 0.0);
        const panes = Math.max(2, Math.round(w / 1.1));
        for (let k = 1; k < panes; k++) b.box(0.045, 1.62, 0.07, dark, x - w / 2 + k * w / panes, floor + 0.96, 0.0);
      }
    }
  } else if (kind === 'curtain') {
    // Glass from sill to head between slim posts, under a deep coloured band.
    const { xs, w } = wall(dark, 0.56, 2.6, 0.16, CHROME, 3, 2);
    sides(shade(t.wall, -0.04));
    const band = style.kind === 'fitness' ? 0x1f262d : t.accent;
    b.box(width + 0.12, 0.64, 0.5, band, cx, floor + 2.62, Z);
    b.box(width + 0.2, 0.06, 0.58, t.accent2, cx, floor + 2.58, Z);
    b.box(width + 0.12, 0.3, 0.46, style.kind === 'market' ? t.accent2 : shade(band, -0.2), cx, floor + 0.2, Z);
    if (style.kind === 'market') for (const x of xs) awning(x, w + 0.1, floor + 2.46, t.accent2);
    else if (style.kind === 'fitness') {
      const marks = Math.round(width / 0.9);
      for (let k = 0; k < marks; k++) b.box(0.16, 0.5, 0.02, k % 2 ? t.accent : t.accent2, cx - half + (k + 0.5) * width / marks, floor + 2.7, face + 0.06, { rz: -0.5 });
      glow.box(width - 0.4, 0.035, 0.03, 0x9ff5ec, cx, floor + 2.54, face + 0.1);
    } else if (style.kind === 'showroom') {
      // A ticker of light across the band.
      const cells = Math.round(width / 0.7);
      for (let k = 0; k < cells; k++) if (k % 4 !== 3) glow.box(width / cells - 0.12, 0.22, 0.03, [0x7fe3ff, 0xfff0a8, 0x9dffb0][k % 3], cx - half + (k + 0.5) * width / cells, floor + 2.83, face + 0.07);
    } else {
      // Brass fins up every post.
      for (let i = 0; i <= bays; i++) b.box(0.07, 2.4, 0.34, brass, cx - half + i * width / bays + (i === 0 ? 0.06 : i === bays ? -0.06 : 0), floor + 0.3, face + 0.14);
    }
    if (f.crown) {
      // The shop's cube sign on legs above the roof.
      const x = cx - half * 0.55;
      for (const s of [-1, 1]) b.box(0.08, 0.5, 0.08, dark, x + s * 0.7, roof, 0.02);
      b.box(1.9, 0.9, 0.3, t.accent, x, roof + 0.5, 0.02, { r: 0.05 });
      b.box(1.5, 0.5, 0.04, t.accent2, x, roof + 0.7, 0.19);
      glow.box(1.96, 0.05, 0.05, 0xfff0c2, x, roof + 1.42, 0.02);
    }
  } else if (kind === 'masonry') {
    // A proper wall with a window to each bay; what dresses the windows depends on the shop.
    const { xs, w, h } = wall(t.wall, 0.8, 2.5, 1.12, cream, 2, 2);
    sides(t.wall);
    b.box(width + 0.3, 0.16, 0.62, cream, cx, floor + 3.0, Z);
    const dentils = Math.round(width / 0.4);
    for (let k = 0; k < dentils; k++) b.box(0.16, 0.12, 0.1, cream, cx - half + (k + 0.5) * width / dentils, floor + 2.87, face + 0.05);
    b.box(width + 0.1, 0.12, 0.48, t.wallTrim, cx, floor + 0.24, Z);
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      b.box(w + 0.3, 0.14, 0.14, cream, x, floor + 2.52, face + 0.03);
      if (style.kind === 'suite') {
        // Shutters, a juliet balcony and a flower box at every room.
        for (const s of [-1, 1]) b.box(0.24, h, 0.05, t.accent2, x + s * (w / 2 + 0.14), floor + 0.8, face + 0.03);
        b.box(w + 0.5, 0.06, 0.4, dark, x, floor + 0.74, face + 0.2);
        b.box(w + 0.5, 0.05, 0.05, dark, x, floor + 1.34, face + 0.38);
        for (let k = 0; k <= 6; k++) b.box(0.03, 0.56, 0.03, dark, x - (w + 0.44) / 2 + k * (w + 0.44) / 6, floor + 0.8, face + 0.38);
        b.box(w + 0.3, 0.2, 0.22, 0x74432c, x, floor + 0.8, face + 0.24);
        for (let j = 0; j < 6; j++) {
          b.sphere(0.14, j % 2 ? 0x33704c : 0x57934b, x - w / 2 + j * w / 5, floor + 1.06, face + 0.24, { seg: 6 });
          if (j % 2) b.sphere(0.07, i % 2 ? 0xffac55 : 0xff7663, x - w / 2 + j * w / 5, floor + 1.18, face + 0.3, { seg: 6 });
        }
      } else if (style.kind === 'boutique') {
        // A dressed form in every window under a small awning.
        awning(x, w + 0.24, floor + 2.5, i % 2 ? t.accent2 : t.accent);
        b.cyl(0.02, 0.02, 0.5, CHROME, x, floor + 0.02, -0.52);
        b.lathe([[0.26, 0], [0.2, 0.3], [0.13, 0.6], [0.18, 0.86], [0.15, 0.98]], [t.accent, 0xfdfdf8, t.accent2][i % 3], x, floor + 0.5, -0.52, { seg: 10 });
        b.sphere(0.1, 0xe9c7a0, x, floor + 1.58, -0.52, { seg: 8 });
      } else {
        // A bay window pushed out over the street, with something for sale in it.
        b.box(w + 0.2, 0.1, 0.5, cream, x, floor + 0.7, face + 0.2);
        b.box(w + 0.26, 0.09, 0.56, t.accent, x, floor + 2.5, face + 0.2);
        for (const s of [-1, 1]) b.box(0.06, h, 0.06, cream, x + s * (w / 2 + 0.04), floor + 0.8, face + 0.4);
        glass.box(w + 0.1, h, 0.03, 0xffffff, x, floor + 0.8, face + 0.42);
        product(b, style.items[i % style.items.length], x, floor + 0.8, face + 0.16, 0.8);
      }
    }
    if (f.crown && style.kind === 'suite') {
      // A slate mansard edge and a pair of flags.
      b.box(width + 0.2, 0.4, 0.14, 0x74819a, cx, roof + 0.02, 0.14, { rx: -0.3 });
      for (const s of [-1, 1]) {
        const x = cx + s * half * 0.5;
        b.cyl(0.03, 0.03, 1.9, brass, x, roof, 0.1);
        b.fin([[0, 0], [0.8, -0.12], [0, -0.5]], 0.02, s > 0 ? t.accent : t.accent2, x, roof + 1.86, 0.1);
      }
    } else if (f.crown) {
      for (const s of [-1, 1]) {
        const x = cx + s * (half - 0.4);
        b.cyl(0.2, 0.14, 0.2, cream, x, roof, 0.02, { seg: 10 });
        b.sphere(0.22, cream, x, roof + 0.36, 0.02, { seg: 8 });
      }
    }
  } else if (kind === 'deco') {
    // A picture palace: a dark wall, gold ribs, lit posters and a stepped parapet.
    const night = 0x1d2230, gold = 0xd9a441;
    b.box(width, 3.27, T, night, cx, floor, Z);
    sides(night);
    for (let i = 0; i <= bays; i++) for (let j = -1; j <= 1; j++) b.box(0.07, 3.27, 0.06, gold, cx - half + i * width / bays + j * 0.13 + (i === 0 ? 0.2 : i === bays ? -0.2 : 0), floor, face + 0.03);
    const posters = [0xe2574c, 0x3f7fd9, 0xf2b134, 0x7c5cd6, 0x2fa58a];
    for (let i = 0; i < bays; i++) {
      const x = cx - half + (i + 0.5) * width / bays, pw = Math.min(1.5, width / bays - 1.1);
      b.box(pw + 0.16, 1.5, 0.07, gold, x, floor + 1.02, face + 0.03);
      glow.box(pw, 1.34, 0.03, posters[i % posters.length], x, floor + 1.1, face + 0.07);
      glow.box(pw - 0.2, 0.3, 0.035, 0xfff3d6, x, floor + 1.18, face + 0.075);
      glow.cyl(pw * 0.22, pw * 0.22, 0.03, posters[(i + 2) % posters.length], x, floor + 1.98, face + 0.085, { rx: Math.PI / 2, seg: 12 });
    }
    b.box(width + 0.16, 0.5, 0.56, night, cx, floor + 2.77, Z);
    for (const y of [floor + 2.74, floor + 3.24]) b.box(width + 0.24, 0.06, 0.64, gold, cx, y, Z);
    const bulbs = Math.round(width / 0.4);
    for (let k = 0; k <= bulbs; k++) glow.sphere(0.065, 0xffe2a6, cx - half + 0.05 + k * (width - 0.1) / bulbs, floor + 3.0, face + 0.1, { seg: 6 });
    if (f.crown) {
      const steps: [number, number][] = [[0.72, 0.5], [0.44, 0.5], [0.18, 0.44]];
      let y = roof;
      for (const [share, rise] of steps) {
        b.box(width * share, rise, 0.36, night, cx, y, Z + 0.04);
        b.box(width * share + 0.1, 0.06, 0.44, gold, cx, y + rise - 0.03, Z + 0.04);
        y += rise;
      }
      glow.sphere(0.2, 0xffe2a6, cx, y + 0.2, Z + 0.04, { seg: 8 });
      // The tall blade sign up one corner, studded with bulbs.
      const bx = cx + half - 0.22;
      b.box(0.3, 3.9, 0.9, t.accent, bx, floor + 0.6, 0.62, { r: 0.05 });
      b.box(0.36, 0.1, 0.98, gold, bx, floor + 4.5, 0.62);
      for (let k = 0; k < 8; k++) for (const s of [-1, 1]) glow.sphere(0.06, k % 2 ? 0xffe2a6 : 0xffc45a, bx + s * 0.16, floor + 0.9 + k * 0.46, 0.62 + (k % 2 ? 0.24 : -0.24), { seg: 6 });
    }
  } else if (kind === 'shed') {
    // Ribbed steel cladding, a strip of high windows and a loading door under the hoist.
    const sheet = shade(t.wall, -0.1), steel = 0x39424c;
    b.box(width, 3.27, T - 0.06, sheet, cx, floor, Z);
    sides(sheet);
    const ribs = Math.round(width / 0.34);
    for (let k = 0; k < ribs; k++) b.box(0.13, 3.27, 0.06, shade(sheet, 0.14), cx - half + (k + 0.5) * width / ribs, floor, face - 0.02);
    b.box(width + 0.1, 0.16, 0.5, steel, cx, floor + 3.11, Z);
    b.box(width + 0.1, 0.2, 0.5, steel, cx, floor, Z);
    const door = bays - 1;
    for (let i = 0; i < bays; i++) {
      const x = mid(i);
      if (i !== door) { pane(x, floor + 2.0, bay - 1.1, 0.66, steel); continue; }
      b.box(2.74, 2.5, 0.06, 0xf2c230, x, floor + 0.2, face + 0.03);
      b.box(2.46, 2.3, 0.05, 0x9aa5ad, x, floor + 0.26, face + 0.06);
      for (let k = 0; k < 8; k++) b.box(2.46, 0.035, 0.02, 0x6c7780, x, floor + 0.46 + k * 0.27, face + 0.09);
      b.box(2.9, 0.1, 0.62, steel, x, floor + 0.2, face + 0.36);
      for (let k = 0; k < 7; k++) if (k % 2) b.box(0.3, 0.1, 0.02, 0xf2c230, x - 1.2 + k * 0.4, floor + 0.2, face + 0.68);
      // The hoist and its crate.
      b.box(0.16, 0.22, 1.7, 0xf2c230, x, top - 0.36, 0.5);
      b.box(0.3, 0.2, 0.3, steel, x, top - 0.52, 1.1);
      b.cyl(0.02, 0.02, 0.9, steel, x, top - 1.42, 1.1);
      b.box(0.62, 0.5, 0.62, CARD, x, top - 1.92, 1.1, { r: 0.03 });
      b.box(0.64, 0.05, 0.1, 0xe9dcc0, x, top - 1.66, 1.1);
    }
    if (f.crown) {
      b.fin([[-half - 0.1, 0], [half + 0.1, 0], [0, Math.min(1.3, half * 0.16)]], 0.3, sheet, cx, roof - 0.02, Z);
      b.cyl(0.34, 0.34, 0.06, steel, cx, roof + 0.14, Z + 0.17, { rx: Math.PI / 2, seg: 12 });
    }
  } else if (kind === 'brick') {
    // A mill front: brick piers, tall steel windows, stone bands, roof-lights and a chimney.
    const brick = 0xa45a44, stone = 0xd9cdb8, steel = 0x39424c;
    const { xs, w, bw } = wall(brick, 0.7, 2.74, 0.74, steel, 4, 3);
    sides(brick);
    b.box(width + 0.1, 0.14, 0.48, stone, cx, floor + 0.56, Z);
    b.box(width + 0.16, 0.16, 0.52, stone, cx, floor + 3.11, Z);
    for (const x of xs) b.box(w + 0.3, 0.18, 0.1, stone, x, floor + 2.74, face + 0.03);
    for (let i = 0; i <= bays; i++) b.box(0.3, 3.27, 0.08, shade(brick, -0.12), cx - half + i * bw + (i === 0 ? 0.16 : i === bays ? -0.16 : 0), floor, face + 0.03);
    if (f.crown) {
      for (const x of xs) {
        b.fin([[-bw / 2, 0], [bw / 2, 0], [bw / 2, 0.9]], 0.44, shade(brick, -0.08), x, roof - 0.02, -0.02);
        b.box(0.05, 0.66, 0.36, 0x9fd0e6, x + bw / 2 - 0.04, roof + 0.1, -0.02);
      }
      const x = cx - half + 0.42;
      b.cyl(0.24, 0.32, 2.7, shade(brick, -0.05), x, roof, Z, { seg: 10 });
      b.cyl(0.3, 0.3, 0.14, steel, x, roof + 2.7, Z, { seg: 10 });
      b.cyl(0.29, 0.29, 0.1, stone, x, roof + 1.5, Z, { seg: 10 });
    }
  } else if (kind === 'industrial') {
    const wallColour = t.wall, steel = 0x39424c;
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.5, 3.27, 0.5, wallColour, x, floor, -0.08);
      b.box(0.56, 0.24, 0.56, steel, x, floor, -0.08);
      b.box(0.56, 0.1, 0.56, steel, x, top - 0.1, -0.08);
    }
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
      b.box(0.16, 0.1, 0.16, steel, x, floor + 2.1, 0.2);
      glow.sphere(0.075, 0xffe2a6, x, floor + 2.06, 0.2, { seg: 6 });
    }
    for (const i of [0, bays]) {
      const x = post(i) + (i ? -0.5 : 0.5);
      b.cyl(0.13, 0.13, 2.3, CHROME, x, floor + 0.96, 0.24, { seg: 10 });
      b.cyl(0.17, 0.13, 0.14, CHROME, x, floor + 3.1, 0.24, { seg: 10 });
    }
  } else if (kind === 'marquee') {
    const band = 0x1d2230;
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.box(0.5, 3.27, 0.5, t.wallTrim, x, floor, -0.08);
      b.box(0.58, 0.3, 0.58, band, x, floor, -0.08);
      for (let j = 0; j < 3; j++) b.box(0.06, 2.0, 0.04, t.accent2, x - 0.14 + j * 0.14, floor + 0.36, 0.18);
    }
    b.box(width + 0.1, 0.8, 0.54, band, cx, floor + 2.47, -0.02);
    for (const y of [floor + 2.43, floor + 3.24]) b.box(width + 0.18, 0.07, 0.62, t.accent2, cx, y, -0.02);
    const neon = [0x5be6ef, 0xff6ad5, 0xffe14d];
    const bulbs = Math.round(width / 0.42);
    for (let k = 0; k <= bulbs; k++) {
      const x = cx - half + 0.05 + k * (width - 0.1) / bulbs;
      glow.sphere(0.065, style.kind === 'arcade' ? neon[k % 3] : 0xffe2a6, x, floor + 2.4, 0.27, { seg: 6 });
      if (k % 2) glow.sphere(0.05, style.kind === 'arcade' ? neon[(k + 1) % 3] : 0xffd27a, x, floor + 3.31, 0.27, { seg: 6 });
    }
    const bx = cx + half - 0.12;
    b.box(0.2, 2.3, 0.86, t.accent, bx, floor + 0.2, 0.62, { r: 0.05 });
    b.box(0.24, 0.1, 0.92, t.accent2, bx, floor + 2.5, 0.62);
    b.box(0.24, 0.1, 0.92, t.accent2, bx, floor + 0.14, 0.62);
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) glow.sphere(0.06, k % 2 ? 0xffe2a6 : style.kind === 'arcade' ? 0x5be6ef : 0xffc45a, bx + s * 0.11, floor + 0.5 + k * 0.44, 0.62 + (k % 2 ? 0.18 : -0.18), { seg: 6 });
  } else {
    // Terminal: raking white struts, glass from the floor up and a long canopy with a lit edge.
    const white = 0xf4f7fa;
    sides(white);
    b.box(width, 0.5, 0.3, white, cx, floor, 0.02);
    b.box(width + 0.06, 0.1, 0.36, t.accent, cx, floor + 0.22, 0.02);
    for (let i = 0; i <= bays; i++) {
      const x = post(i);
      b.cyl(0.1, 0.12, 3.05, white, x, floor, 0.06, { seg: 10 });
      if (i < bays) for (const s of [-1, 1]) b.box(0.07, 2.7, 0.07, white, mid(i) + s * bay * 0.27, floor + 0.5, 0.06, { rz: s * 0.16 });
    }
    for (let i = 0; i < bays; i++) {
      const x = mid(i), w = bay - 0.24;
      glass.box(w, 2.5, 0.04, 0xffffff, x, floor + 0.5, 0.02);
      lights.box(w - 0.1, 2.4, 0.02, 0xeaf6ff, x, floor + 0.55, -0.1);
      b.box(w, 0.05, 0.08, CHROME, x, floor + 1.7, 0.02);
    }
    b.box(width + 0.7, 0.14, 1.0, white, cx, floor + 3.04, 0.26, { r: 0.04 });
    b.box(width + 0.74, 0.1, 0.1, t.accent, cx, floor + 3.06, 0.76);
    glow.box(width + 0.3, 0.03, 0.05, 0x9fe1ff, cx, floor + 3.02, 0.7);
    if (f.crown) {
      // A radar mast on the corner, with its beacon.
      const x = cx - half + 0.5;
      b.cyl(0.07, 0.1, 2.0, white, x, roof, 0.0, { seg: 8 });
      b.box(1.5, 0.42, 0.1, 0xe2574c, x, roof + 2.0, 0.0, { ry: 0.5, r: 0.04 });
      b.box(1.5, 0.14, 0.11, white, x, roof + 2.14, 0.0, { ry: 0.5 });
      glow.sphere(0.09, 0xff5b4d, x, roof + 2.5, 0.0, { seg: 6 });
    }
  }
}

/** A parasol: pole and canvas. */
function parasol(b: Builder, x: number, z: number, colour: number, r = 1.05) {
  b.cyl(0.03, 0.03, 2.1, 0xf3efe6, x, 0, z);
  b.cyl(0.06, r, 0.34, colour, x, 1.86, z, { seg: 8 });
  b.cyl(r, r, 0.05, 0xfffaf0, x, 1.82, z, { seg: 8 });
}

/** A sun lounger with a towel down it. */
function lounger(b: Builder, x: number, z: number, towel: number, ry = 0) {
  b.push(x, 0, z, ry);
  b.box(0.62, 0.08, 1.4, 0xfdfaf2, 0, 0.24, 0.1, { r: 0.03 });
  b.box(0.62, 0.08, 0.66, 0xfdfaf2, 0, 0.4, -0.78, { rx: -0.6, r: 0.03 });
  b.box(0.4, 0.03, 1.2, towel, 0, 0.32, 0.12);
  for (const s of [-1, 1]) for (const dz of [-0.5, 0.66]) b.box(0.05, 0.24, 0.05, 0xb9a98a, s * 0.26, 0, dz);
  b.pop();
}

/**
 * What stands in the middle of the roof, drawn round the origin on the roof's surface and
 * kept within 2.3 m either way across and 1.9 m front to back. It belongs to the outside view.
 */
export function roofFeature(b: Builder, glow: Builder, glass: Builder, style: UpperStyle, t: ThemeDef) {
  const dark = 0x2c343d, white = 0xf4f7fa;
  switch (style.roof) {
    case 'garden':
      for (const side of [-1, 1]) {
        b.box(0.7, 0.48, 2.1, 0x92643a, side * 1.42, 0.01, 0, { r: 0.07 });
        b.box(0.15, 0.5, 2.1, 0xbf8861, side * 1.74, 0.45, 0);
      }
      for (const x of [-2, 2]) for (const z of [1.5, -1.5]) b.box(0.16, 2.45, 0.16, 0x91583e, x, 0, z);
      for (let j = -4; j <= 4; j++) b.box(0.29, 0.16, 3.64, 0xbb8056, j * 0.54, 2.43, 0);
      break;
    case 'greenhouse': {
      // A glasshouse over raised beds.
      for (const x of [-2.1, 2.1]) for (const z of [-1.5, 1.5]) b.box(0.1, 1.5, 0.1, white, x, 0, z);
      for (const z of [-1.5, 1.5]) { b.box(4.3, 0.1, 0.1, white, 0, 1.5, z); glass.box(4.2, 1.5, 0.03, 0xffffff, 0, 0, z); }
      for (const x of [-2.1, 2.1]) { b.box(0.1, 0.1, 3.1, white, x, 1.5, 0); glass.box(0.03, 1.5, 3.0, 0xffffff, x, 0, 0); }
      b.box(4.4, 0.1, 0.12, white, 0, 2.34, 0);
      for (const s of [-1, 1]) {
        glass.box(4.3, 0.04, 1.78, 0xffffff, 0, 1.94, s * 0.76, { rx: s * 0.52 });
        for (let k = -2; k <= 2; k++) b.box(0.06, 0.06, 1.76, white, k * 1.05, 1.96, s * 0.76, { rx: s * 0.52 });
      }
      for (const z of [-0.8, 0.8]) {
        b.box(3.6, 0.34, 0.8, 0x8a5a3a, 0, 0, z, { r: 0.03 });
        for (let k = 0; k < 8; k++) {
          b.sphere(0.2, k % 2 ? 0x4c9a4f : 0x2f7a43, -1.5 + k * 0.43, 0.42, z, { seg: 6 });
          if (k % 3 === 0) b.sphere(0.09, z > 0 ? 0xe2574c : 0xf2a13a, -1.5 + k * 0.43, 0.66, z + 0.12, { seg: 6 });
        }
      }
      break;
    }
    case 'pool': case 'sundeck': {
      const cols = style.roof === 'pool' ? [0x3fa7c4, 0xfdfaf2] : [t.accent, t.accent2];
      parasol(b, -1.2, -0.6, cols[0]);
      parasol(b, 1.3, 0.5, cols[1]);
      lounger(b, -1.7, 0.5, cols[0], 0.2);
      lounger(b, -0.7, 0.6, 0xffc23d, -0.1);
      lounger(b, 0.9, -0.9, cols[0], Math.PI - 0.15);
      lounger(b, 1.9, -0.8, 0xff7663, Math.PI + 0.15);
      b.cyl(0.3, 0.26, 0.4, 0xb98f66, 0.1, 0, -0.1, { seg: 10 });
      b.cyl(0.07, 0.05, 0.18, 0xff9b54, 0.02, 0.4, -0.1, { seg: 8 });
      b.cyl(0.07, 0.05, 0.18, 0x7fd4c1, 0.2, 0.4, 0.0, { seg: 8 });
      break;
    }
    case 'cinema': {
      // An open-air screen and rows of deckchairs.
      for (const x of [-2.05, 2.05]) b.box(0.12, 2.9, 0.12, dark, x, 0, -1.7);
      b.box(4.3, 2.0, 0.1, dark, 0, 0.86, -1.7);
      glow.box(4.06, 1.76, 0.03, 0xf3ecd9, 0, 0.98, -1.64);
      glow.box(4.06, 0.6, 0.035, 0xf2884a, 0, 0.98, -1.635);
      glow.cyl(0.36, 0.36, 0.03, 0xffe08a, 0.9, 1.94, -1.63, { rx: Math.PI / 2, seg: 14 });
      for (let row = 0; row < 2; row++) for (let k = 0; k < 4; k++) {
        const x = -1.5 + k * 1.0 + (row ? 0.3 : 0), z = 0.2 + row * 1.1;
        b.box(0.56, 0.05, 0.8, [t.accent, 0xfdfaf2, t.accent2, 0xffc23d][(k + row) % 4], x, 0.3, z, { rx: 0.5 });
        for (const s of [-1, 1]) b.box(0.04, 0.5, 0.04, 0x8a5a3a, x + s * 0.27, 0, z + 0.3, { rx: -0.2 });
      }
      break;
    }
    case 'court': {
      // Half a ball court with a hoop, and a pull-up frame.
      b.box(4.4, 0.012, 3.6, 0x2f6a8f, 0, 0.004, 0);
      for (const z of [-1.76, 1.76]) b.box(4.4, 0.014, 0.07, white, 0, 0.012, z);
      for (const x of [-2.16, 2.16]) b.box(0.07, 0.014, 3.6, white, x, 0.012, 0);
      b.box(1.5, 0.013, 1.9, 0xd9793b, -1.4, 0.011, 0);
      b.torus(0.62, 0.035, white, -0.66, 0.03, 0, { rx: Math.PI / 2 });
      b.cyl(0.07, 0.09, 2.5, dark, -2.1, 0, 0);
      b.box(0.5, 0.07, 0.07, dark, -1.86, 2.4, 0);
      b.box(0.06, 0.8, 1.2, white, -1.66, 2.0, 0);
      b.box(0.02, 0.3, 0.42, 0xe2574c, -1.62, 2.1, 0);
      b.torus(0.22, 0.025, 0xff7a2f, -1.38, 2.12, 0, { rx: Math.PI / 2 });
      b.cyl(0.2, 0.13, 0.3, white, -1.38, 1.82, 0, { seg: 8 });
      for (const z of [-0.7, 0.7]) b.cyl(0.05, 0.05, 2.2, 0xffb84d, 1.7, 0, z);
      b.cyl(0.04, 0.04, 1.5, CHROME, 1.7, 2.16, 0, { rx: Math.PI / 2 });
      b.sphere(0.16, 0xff7a2f, 0.5, 0.16, 0.9, { seg: 8 });
      break;
    }
    case 'plant': {
      // Water tank on a frame, condensers and pipework.
      for (const x of [-1.9, -0.7]) for (const z of [-0.6, 0.6]) b.box(0.1, 1.0, 0.1, dark, x, 0, z);
      b.cyl(0.92, 0.92, 1.3, 0xc4874f, -1.3, 1.0, 0, { seg: 14 });
      b.cyl(0.1, 0.96, 0.4, 0x8a5a3a, -1.3, 2.3, 0, { seg: 14 });
      for (const y of [1.2, 1.9]) b.cyl(0.94, 0.94, 0.06, dark, -1.3, y, 0, { seg: 14 });
      for (const z of [-0.9, 0.7]) {
        b.box(1.3, 0.8, 0.9, 0xdfe4e8, 1.3, 0.1, z, { r: 0.04 });
        b.cyl(0.34, 0.34, 0.04, dark, 1.3, 0.9, z, { seg: 12 });
        b.box(1.2, 0.5, 0.02, 0x9aa5ad, 1.3, 0.24, z + 0.46);
        for (const s of [-1, 1]) b.box(0.1, 0.1, 0.8, dark, 1.3 + s * 0.5, 0, z);
      }
      b.cyl(0.07, 0.07, 2.4, 0xf2c230, 0.1, 0.3, -1.5, { rz: Math.PI / 2 });
      b.cyl(0.07, 0.07, 1.6, 0xf2c230, 0.1, 0.3, -0.7, { rx: Math.PI / 2 });
      break;
    }
    case 'helipad': {
      b.cyl(1.9, 1.9, 0.012, 0x3a4047, 0, 0.004, 0, { seg: 24 });
      b.torus(1.7, 0.05, 0xf2c230, 0, 0.03, 0, { rx: Math.PI / 2 });
      for (const s of [-1, 1]) b.box(0.22, 0.014, 1.5, white, s * 0.5, 0.012, 0);
      b.box(1.0, 0.014, 0.22, white, 0, 0.012, 0);
      for (let k = 0; k < 8; k++) glow.sphere(0.07, k % 2 ? 0x7dffb0 : 0xfff0a8, 1.86 * Math.cos(k * Math.PI / 4), 0.07, 1.86 * Math.sin(k * Math.PI / 4), { seg: 6 });
      b.cyl(0.03, 0.04, 2.3, white, 2.2, 0, -1.7);
      b.cyl(0.07, 0.2, 0.8, 0xff7a2f, 1.8, 2.14, -1.7, { rz: -Math.PI / 2, seg: 8 });
      break;
    }
    case 'lookout': {
      // Coin telescopes, a bench and a compass of runway lights.
      for (const x of [-1.4, 1.4]) {
        b.cyl(0.07, 0.12, 1.2, dark, x, 0, -1.4, { seg: 8 });
        b.cyl(0.11, 0.14, 0.6, 0x2f6fb5, x, 1.24, -1.4, { rx: Math.PI / 2 - 0.2, seg: 10 });
        b.cyl(0.2, 0.2, 0.05, dark, x, 0, -1.4, { seg: 10 });
      }
      b.box(2.6, 0.1, 0.5, 0xb98f66, 0, 0.42, 0.6, { r: 0.03 });
      b.box(2.6, 0.4, 0.08, 0xb98f66, 0, 0.56, 0.86, { rx: 0.15 });
      for (const x of [-1.1, 1.1]) b.box(0.08, 0.42, 0.44, dark, x, 0, 0.6);
      for (let k = -3; k <= 3; k++) glow.sphere(0.06, k % 2 ? 0x9fe1ff : 0xfff0a8, k * 0.66, 0.06, -1.86, { seg: 6 });
      b.cyl(0.03, 0.04, 2.4, white, -2.2, 0, 1.5);
      b.cyl(0.07, 0.2, 0.8, 0xff7a2f, -1.8, 2.24, 1.5, { rz: Math.PI / 2, seg: 8 });
      break;
    }
    case 'solar': {
      for (let row = 0; row < 2; row++) for (let k = 0; k < 3; k++) {
        const x = -1.5 + k * 1.5, z = -0.9 + row * 1.7;
        b.box(1.36, 0.06, 1.0, CHROME, x, 0.62, z, { rx: 0.5 });
        b.box(1.26, 0.03, 0.9, 0x24457a, x, 0.67, z + 0.02, { rx: 0.5 });
        for (let j = 1; j < 3; j++) b.box(0.02, 0.035, 0.9, 0x6f93c9, x - 0.63 + j * 0.42, 0.675, z + 0.02, { rx: 0.5 });
        for (const s of [-1, 1]) b.box(0.05, 0.86, 0.05, dark, x + s * 0.5, 0, z - 0.36);
      }
      break;
    }
    case 'neon': {
      const neon = [0x5be6ef, 0xff6ad5, 0xffe14d];
      for (let k = 0; k < 3; k++) {
        const z = -1.2 + k * 1.2;
        const r = 1.5 - k * 0.2;
        for (const s of [-1, 1]) { b.box(0.14, 0.2, 0.14, dark, s * r, 0, z); glow.box(0.08, 1.5 - k * 0.2, 0.08, neon[k], s * r, 0.2, z); }
        glow.box(r * 2 + 0.08, 0.08, 0.08, neon[k], 0, 1.7 - k * 0.2, z);
      }
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) b.box(0.5, 0.012, 0.5, [0x4a3f8f, 0x5a3a86][(i * j) % 2], -1.5 + i * 0.6, 0.004, -1.0 + j * 0.6);
      break;
    }
  }
}

/** The centrepiece of the roof: a fountain's worth of space (0.95 m round) at the origin. */
export function roofCentre(b: Builder, glow: Builder, style: UpperStyle, t: ThemeDef) {
  const stone = 0xfce4c1, dark = 0x2c343d, wood = 0x976443;
  switch (style.roof) {
    case 'garden':
      b.cyl(0.88, 0.94, 0.36, stone, 0, 0, 0, { seg: 18 });
      b.cyl(0.77, 0.77, 0.025, 0x43b9c1, 0, 0.36, 0, { seg: 18 });
      b.cyl(0.16, 0.26, 0.64, wood, 0, 0.38, 0);
      b.cyl(0.55, 0.17, 0.22, stone, 0, 1.02, 0);
      b.sphere(0.19, 0xe9ab45, 0, 1.4, 0);
      break;
    case 'greenhouse':
      b.cyl(0.88, 0.94, 0.4, 0x8a5a3a, 0, 0, 0, { seg: 12 });
      b.cyl(0.8, 0.8, 0.03, 0x5b3d28, 0, 0.4, 0, { seg: 12 });
      for (let k = 0; k < 6; k++) b.sphere(0.2, k % 2 ? 0x4c9a4f : 0x7fbf5a, 0.52 * Math.cos(k * 1.05), 0.5, 0.52 * Math.sin(k * 1.05), { seg: 6 });
      for (let k = 0; k < 3; k++) {
        const x = 0.2 * Math.cos(k * 2.1), z = 0.2 * Math.sin(k * 2.1);
        b.cyl(0.015, 0.015, 1.1, wood, x, 0.42, z);
        b.sphere(0.16, 0x2f7a43, x, 1.0, z, { seg: 6, sy: 1.6 });
        b.sphere(0.07, 0xe2574c, x + 0.1, 1.06, z + 0.06, { seg: 6 });
      }
      break;
    case 'pool':
      b.cyl(0.9, 0.95, 0.34, 0xfdfaf2, 0, 0, 0, { seg: 18 });
      b.cyl(0.8, 0.8, 0.03, 0x3fc3d6, 0, 0.32, 0, { seg: 18 });
      b.torus(0.44, 0.09, 0xff7663, 0.2, 0.38, -0.1, { rx: Math.PI / 2 });
      for (const s of [-1, 1]) b.torus(0.2, 0.02, CHROME, s * 0.16, 0.34, 0.86, { ry: Math.PI / 2 });
      for (let k = 0; k < 6; k++) glow.sphere(0.035, 0xbff4ff, 0.6 * Math.cos(k * 1.05), 0.34, 0.6 * Math.sin(k * 1.05), { seg: 5 });
      break;
    case 'cinema':
      // The popcorn cart.
      b.box(1.2, 0.7, 0.8, 0xc8372f, 0, 0.2, 0, { r: 0.04 });
      for (const s of [-1, 1]) b.cyl(0.2, 0.2, 0.06, dark, s * 0.5, 0, 0.36, { rx: Math.PI / 2, seg: 10 });
      b.box(1.1, 0.5, 0.7, 0xdff1f5, 0, 0.9, 0);
      for (let k = 0; k < 7; k++) b.sphere(0.17, k % 2 ? 0xfff0a8 : 0xffe08a, -0.36 + (k % 4) * 0.24, 0.98 + (k > 3 ? 0.14 : 0), (k % 2 ? 0.1 : -0.1), { seg: 6 });
      for (const x of [-0.56, 0.56]) for (const z of [-0.36, 0.36]) b.box(0.04, 0.6, 0.04, 0xd9a441, x, 1.4, z);
      for (let k = 0; k < 4; k++) b.box(0.32, 0.06, 0.9, k % 2 ? 0xfdfaf2 : 0xc8372f, -0.48 + k * 0.32, 2.0, 0);
      break;
    case 'court':
      b.cyl(0.84, 0.9, 0.2, dark, 0, 0, 0, { seg: 12 });
      b.cyl(0.05, 0.05, 1.3, CHROME, 0, 0.2, 0);
      for (let k = 0; k < 5; k++) b.sphere(0.2, [0xff7a2f, 0x2f6fb5, 0x57c785, 0xe2574c, 0xffc23d][k], 0.52 * Math.cos(k * 1.26), 0.4, 0.52 * Math.sin(k * 1.26), { seg: 8 });
      b.box(0.5, 0.06, 0.06, CHROME, 0, 1.46, 0);
      b.box(0.3, 0.5, 0.03, 0xfdfaf2, 0.1, 0.98, 0.04);
      break;
    case 'plant':
      b.cyl(0.7, 0.86, 0.5, 0x8f9aa5, 0, 0, 0, { seg: 10 });
      b.sphere(0.56, CHROME, 0, 0.86, 0, { seg: 10, sy: 0.8 });
      for (let k = 0; k < 8; k++) b.box(0.03, 0.7, 0.36, 0x8f9aa5, 0.46 * Math.cos(k * Math.PI / 4), 0.52, 0.46 * Math.sin(k * Math.PI / 4), { ry: -k * Math.PI / 4 });
      b.cyl(0.1, 0.1, 0.12, dark, 0, 1.28, 0, { seg: 8 });
      break;
    case 'helipad':
      // A skylight lantern over the dispatch floor.
      b.box(1.5, 0.3, 1.5, 0x8f9aa5, 0, 0, 0);
      b.cyl(0.2, 1.0, 0.5, 0xbfe6f5, 0, 0.3, 0, { seg: 4, ry: Math.PI / 4 });
      glow.sphere(0.1, 0xfff0a8, 0, 0.84, 0, { seg: 6 });
      break;
    case 'lookout':
      // The world, on a plinth.
      b.cyl(0.8, 0.9, 0.3, 0xf4f7fa, 0, 0, 0, { seg: 16 });
      b.cyl(0.08, 0.12, 0.5, dark, 0, 0.3, 0, { seg: 8 });
      b.sphere(0.56, 0x2f6fb5, 0, 0.84, 0, { seg: 12 });
      for (let k = 0; k < 5; k++) b.sphere(0.2, 0x57c785, 0.42 * Math.cos(k * 1.4), 1.4 + 0.3 * Math.sin(k * 2.2), 0.42 * Math.sin(k * 1.4), { seg: 6, sy: 0.7 });
      b.torus(0.7, 0.025, 0xd9a441, 0, 1.4, 0, { rx: Math.PI / 2 - 0.4 });
      break;
    case 'solar':
      // A dish pointed at the sky.
      b.cyl(0.5, 0.7, 0.3, 0x8f9aa5, 0, 0, 0, { seg: 10 });
      b.cyl(0.07, 0.09, 0.9, dark, 0, 0.3, 0, { seg: 8 });
      b.lathe([[0.02, 0], [0.4, 0.06], [0.72, 0.22], [0.84, 0.4]], 0xf4f7fa, 0, 1.1, 0.1, { rx: 0.7, seg: 14 });
      b.cyl(0.02, 0.02, 0.7, dark, 0, 1.3, 0.3, { rx: 0.7 });
      glow.sphere(0.07, 0xff5b4d, 0, 1.75, 0.74, { seg: 6 });
      break;
    case 'neon':
      // A giant joystick.
      b.cyl(0.8, 0.9, 0.34, 0x241f44, 0, 0, 0, { seg: 14 });
      b.cyl(0.3, 0.36, 0.1, dark, 0, 0.34, 0, { seg: 12 });
      b.cyl(0.07, 0.07, 1.0, CHROME, 0.1, 0.4, 0, { rz: -0.14 });
      glow.sphere(0.26, 0xff4d6d, 0.24, 1.5, 0, { seg: 10 });
      for (let k = 0; k < 3; k++) glow.cyl(0.11, 0.11, 0.05, [0x5be6ef, 0xffe14d, 0x7dffb0][k], -0.5 + k * 0.1, 0.34, 0.4 - k * 0.3, { seg: 10 });
      break;
    case 'sundeck':
      // A clipped spiral in an urn.
      b.cyl(0.5, 0.36, 0.5, stone, 0, 0, 0, { seg: 12 });
      b.cyl(0.6, 0.5, 0.1, stone, 0, 0.5, 0, { seg: 12 });
      for (let k = 0; k < 3; k++) b.sphere(0.46 - k * 0.11, k % 2 ? 0x639953 : 0x28665d, 0, 0.96 + k * 0.56, 0, { seg: 8 });
      b.cyl(0.04, 0.04, 1.5, wood, 0, 0.6, 0);
      break;
  }
}
