import { deviceCarton } from './volt-house';
import { boutiqueBag } from './thread-co';
import * as THREE from 'three';
import type { ItemKind } from '../config/types';
import { softTwist, waferCone } from './polar-scoop';
import { Builder, MAT } from './builder';

// Instanced, pooled rendering for every small physical object: products on trays,
// stacks carried by characters, flying items and cash bundles.

// The display version stays large enough to read across the counter.
export const handBurgerScale=.58;
const carriedHeight=(kind:ItemKind)=>kind==='burger'?.225*handBurgerScale:ITEM_HEIGHT[kind];
export const ITEM_HEIGHT: Record<ItemKind, number> = {
  burger: 0.2, coffee: 0.3, beans: 0.25, croissant: 0.17, dough: 0.15, pizza: 0.075, bread: 0.19, donut: 0.13,
  produce: 0.22, fruit: 0.17, milk: 0.3, snack: 0.13, icecream: 0.3, shake: 0.31, soap: 0.26, wax: 0.16,
  fuel: 0.36, oil: 0.31, tee: 0.085, jeans: 0.11, sneakers: 0.16, parts: 0.15, phone: 0.075, laptop: 0.06,
  ticket: 0.04, popcorn: 0.3, soda: 0.32, towel: 0.1, smoothie: 0.33, water: 0.3,
  timber: 0.17, plank: 0.11, chair: 0.14, sidetable: 0.14, sofa: 0.19, keycard: 0.04, tray: 0.17, bottle: 0.36,
  coil: 0.27, panel: 0.05, gearbox: 0.21, appliance: 0.33, robot: 0.36, freight: 0.33, parcel: 0.17,
  handbag: 0.3, perfume: 0.27, noodles: 0.27, boba: 0.33, token: 0.07, boardingpass: 0.035, suitcase: 0.22, souvenir: 0.28, chocolate: 0.1,
  paperbag: 0.43, dessertbox: 0.34, grocerybag: 0.51, boutiquebag: 0.46, wastebag: 0.37, cash: 0.085, trash: 0.14,
};

/** How much of its old toy size a thing has in the city, where goods are about as large as in life. */
const LIFE: Partial<Record<ItemKind, number>> = {
  burger: .36, coffee: .44, beans: .95, croissant: .36, dough: .75, pizza: .80, bread: .75, donut: .38, fruit: .85, milk: .72, snack: .66, icecream: .52, shake: .48, soap: .62, wax: .66, fuel: .95, oil: .85,
  sneakers: .95, parts: .90, phone: .58, laptop: .85, ticket: .55, popcorn: .58, soda: .54, smoothie: .52, water: .68, keycard: .36, tray: .90, bottle: .86, token: .40, boardingpass: .62, souvenir: .72, chocolate: .64,
  perfume: .58, noodles: .60, boba: .52, cash: .55, paperbag: .80, dessertbox: .66, grocerybag: .82, boutiquebag: .86, handbag: .92, trash: .70,
};
/** What stands on a tray when it is carried, and what hangs by its handle: how many of those one hand takes. */
/** One thing alone goes in one hand: closed round it (how thick it is there, in metres), on the open palm (0), or between thumb and finger (-1). */
const ALONE: Partial<Record<ItemKind, number>> = { coffee: .046, milk: .052, icecream: .021, shake: .046, popcorn: .058, soda: .046, smoothie: .046, water: .044, noodles: .054, boba: .045, perfume: .042, bottle: .042, soap: .056, souvenir: .056, oil: .056, burger: 0, croissant: 0, donut: 0, chocolate: 0, snack: 0, fruit: 0, wax: 0, phone: 0, token: -1, ticket: -1, boardingpass: -1, keycard: -1, cash: -1 };
const TRAYED = new Set<ItemKind>(['bread', 'dough', 'phone', 'keycard', 'ticket', 'boardingpass', 'wax', 'oil', 'cash', 'burger', 'coffee', 'croissant', 'donut', 'milk', 'icecream', 'shake', 'popcorn', 'soda', 'smoothie', 'water', 'noodles', 'boba', 'token', 'perfume', 'chocolate', 'souvenir', 'bottle', 'soap', 'snack']);
const HUNG: Partial<Record<ItemKind, number>> = { fuel: 1, suitcase: 1, wastebag: 1, dessertbox: 1, handbag: 2, grocerybag: 2, boutiquebag: 2, paperbag: 2 };
/** The room for things on a serving tray, along it and across. */
const TRAY_ROOM = [.54, .37] as const;
export type Lay = 'pile' | 'tray' | 'table' | 'bags' | 'hand';
/** Where the goods of somebody holding themselves like this are. */
export function layOf(p: { deed?: string; mealTray?: boolean | number; sitting?: boolean; groceryBasket?: boolean }): Lay {
  return p.groceryBasket ? 'pile' : p.deed === 'bring' || p.deed === 'offer' || p.deed === 'show' ? 'hand' : p.deed === 'bags' || p.deed === 'bag' ? 'bags' : p.mealTray ? 'tray' : p.sitting ? 'table' : 'pile';
}

export function itemGeometry(kind: ItemKind): THREE.BufferGeometry {
  const b = new Builder();
  switch (kind) {
    case 'paperbag':
      b.box(0.38, 0.34, 0.24, 0xce985c, 0, 0, 0);
      b.box(0.38, 0.09, 0.16, 0xe7b879, 0, 0.33, 0);
      b.box(0.40, 0.045, 0.10, 0xb7834f, 0, 0.41, 0);
      b.box(0.105, 0.13, 0.246, 0xb84a37, 0, 0.12, 0);
      break;
    case 'dessertbox':
      // Folded insulated takeaway carton with a locking handle and the parlour's berry band.
      b.box(0.47, 0.205, 0.31, 0xffebd0, 0, 0, 0, { r: 0.01 });
      b.box(0.474, 0.049, 0.315, 0xb95e70, 0, 0.047, 0);
      b.box(0.485, 0.029, 0.323, 0x85afa1, 0, 0.20, 0, { r: 0.01 });
      for (const side of [-1, 1]) {
        b.box(0.031, 0.103, 0.033, 0xc09d72, side * 0.10, 0.222, 0, { rz: side * 0.17 });
        b.panel(0.047, 0.044, Math.PI, 0xd48b8e, 0, 0.118, side * 0.148, { ry: side < 0 ? Math.PI : 0, seg: 8, sz: 0.26 });
      }
      b.box(0.205, 0.03, 0.035, 0xc09d72, 0, 0.312, 0, { r: 0.009 });
      break;
    case 'boutiquebag':
      boutiqueBag(b);
      break;
    case 'grocerybag':
      b.box(0.405, 0.345, 0.235, 0xbc8d54, 0, 0, 0);
      for (const side of [-1, 1]) {
        b.box(0.42, 0.043, 0.023, 0xe6bc83, 0, 0.317, side * 0.12);
        for (const x of [-0.085, 0.085]) b.box(0.022, 0.14, 0.021, 0x956d44, x, 0.353, side * 0.081);
        b.box(0.19, 0.022, 0.021, 0x956d44, 0, 0.488, side * 0.081);
        b.fin([[-0.074, 0.015], [-0.01, 0.095], [0.085, 0.12], [0.052, 0.032], [-0.02, 0]], 0.009, 0x3e6e50, 0, 0.114, side * 0.119, { ry: side < 0 ? Math.PI : 0 });
      }
      break;
    case 'wastebag':
      b.lathe([[0.10, 0], [0.18, 0.04], [0.21, 0.15], [0.16, 0.26], [0.046, 0.32], [0.065, 0.37]], 0x394952, 0, 0, 0, { seg: 8, sz: 0.9 });
      b.cyl(0.059, 0.06, 0.033, 0xe4b45e, 0, 0.305, 0, { seg: 7 });
      break;
    case 'burger':
      b.cyl(0.2, 0.18, 0.07, 0xd98b3a, 0, 0, 0, { seg: 10 });
      b.cyl(0.215, 0.215, 0.05, 0x6b3a1e, 0, 0.07, 0, { seg: 10 });
      b.box(0.36, 0.018, 0.36, 0xffc93c, 0, 0.118, 0, { ry: Math.PI / 4 });
      b.cyl(0.225, 0.225, 0.02, 0x6cc04a, 0, 0.134, 0, { seg: 8 });
      b.dome(0.2, 0xe09a45, 0, 0.15, 0, Math.PI / 2, { sy: 0.5, seg: 10 });
      return b.geometry().scale(0.9, 0.9, 0.9);
    case 'coffee':
      b.cyl(0.12, 0.09, 0.25, 0xfdfaf3, 0, 0, 0, { seg: 12 });
      b.cyl(0.118, 0.103, 0.1, 0x2f7d67, 0, 0.08, 0, { seg: 12 });
      b.cyl(0.128, 0.128, 0.035, 0x4a3628, 0, 0.25, 0, { seg: 12 });
      b.cyl(0.07, 0.09, 0.02, 0x4a3628, 0, 0.283, 0, { seg: 10 });
      break;
    case 'beans':
      b.box(0.36, 0.22, 0.26, 0xc9a26b, 0, 0, 0, { r: 0.07 });
      b.box(0.2, 0.12, 0.27, 0x7a4a2a, 0, 0.05, 0, { r: 0.02 });
      b.box(0.3, 0.05, 0.1, 0xb58d58, 0, 0.2, 0, { r: 0.02 });
      break;
    case 'croissant':
      b.sphere(0.11, 0xe2a04a, 0, 0.09, 0, { sx: 1.25, sy: 0.75, seg: 10 });
      b.sphere(0.085, 0xd68f38, -0.14, 0.075, 0.035, { sx: 1.1, sy: 0.7, seg: 8 });
      b.sphere(0.085, 0xd68f38, 0.14, 0.075, 0.035, { sx: 1.1, sy: 0.7, seg: 8 });
      b.sphere(0.05, 0xc67f2e, -0.24, 0.06, 0.09, { seg: 6 });
      b.sphere(0.05, 0xc67f2e, 0.24, 0.06, 0.09, { seg: 6 });
      break;
    case 'dough':
      b.sphere(0.16, 0xf3e2c0, 0, 0.075, 0, { sy: 0.5, seg: 10 });
      b.sphere(0.07, 0xfaf0da, 0.03, 0.12, -0.02, { sy: 0.4, seg: 6 });
      break;
    case 'pizza':
      b.cyl(0.25, 0.25, 0.04, 0xd9a05b, 0, 0, 0, { seg: 14 });
      b.cyl(0.21, 0.21, 0.02, 0xf4c95d, 0, 0.04, 0, { seg: 14 });
      for (const [x, z] of [[0.09, 0.05], [-0.08, 0.08], [-0.05, -0.1], [0.1, -0.08]]) b.cyl(0.045, 0.045, 0.012, 0xc8402f, x, 0.058, z, { seg: 6 });
      break;
    case 'bread':
      b.box(0.42, 0.17, 0.2, 0xc98a45, 0, 0, 0, { r: 0.085 });
      for (const x of [-0.11, 0, 0.11]) b.box(0.03, 0.03, 0.16, 0xf0d39a, x, 0.155, 0, { ry: 0.5 });
      break;
    case 'donut':
      b.torus(0.115, 0.06, 0xd9a05b, 0, 0.055, 0, { rx: Math.PI / 2, seg: 12 });
      b.torus(0.115, 0.05, 0xf28ab2, 0, 0.078, 0, { rx: Math.PI / 2, seg: 12 });
      break;
    case 'fruit':
      for (const [x, z, color] of [[-0.083, 0.04, 0xd3543c], [0.068, 0.045, 0xe9ae45], [0, -0.068, 0x8da24c]]) {
        b.sphere(0.083, color, x, 0.07, z, { seg: 8, rings: 5, sy: 0.91 });
        b.cyl(0.01, 0.012, 0.03, 0x69533a, x, 0.136, z, { seg: 5 });
      }
      break;
    case 'produce':
      b.box(0.38, 0.13, 0.28, 0xc9a26b, 0, 0, 0, { r: 0.02 });
      b.box(0.34, 0.02, 0.24, 0x8a6a3e, 0, 0.115, 0);
      for (const [x, z, c] of [[-0.1, -0.05, 0xe24a3b], [0.02, 0.06, 0x6cc04a], [0.12, -0.05, 0xf2a51e], [-0.08, 0.07, 0x6cc04a], [0.11, 0.07, 0xe24a3b]]) {
        b.sphere(0.062, c, x, 0.165, z, { seg: 7, rings: 5 });
      }
      break;
    case 'milk':
      b.box(0.17, 0.061, 0.17, 0xfff4dc, 0, 0, 0);
      b.box(0.17, 0.067, 0.17, 0x52859d, 0, 0.061, 0);
      b.box(0.17, 0.072, 0.17, 0xfff4dc, 0, 0.128, 0);
      b.fin([[-0.085, 0.20], [0.085, 0.20], [0.012, 0.277], [-0.012, 0.277]],
        0.17, 0xebe3ce, 0, 0, 0, { ry: -Math.PI / 2 });
      b.box(0.174, 0.021, 0.024, 0x52859d, 0, 0.277, 0);
      break;
    case 'snack':
      b.box(0.34, 0.12, 0.24, 0xf28a2e, 0, 0, 0, { r: 0.05 });
      b.box(0.345, 0.05, 0.1, 0xffe08a, 0, 0.035, 0);
      b.box(0.02, 0.122, 0.245, 0xd96a1a, -0.16, -0.001, 0);
      b.box(0.02, 0.122, 0.245, 0xd96a1a, 0.16, -0.001, 0);
      break;
    case 'icecream':
      waferCone(b);
      b.custom(softTwist(), null, 0, 0.173, 0);
      break;
    case 'shake':
      b.lathe([[0.062, 0], [0.082, 0.021], [0.11, 0.234], [0.113, 0.245]], 0xf5c2b3, 0, 0, 0, { seg: 12 });
      b.cyl(0.105, 0.094, 0.067, 0xad5560, 0, 0.10, 0, { seg: 12 });
      b.cyl(0.119, 0.119, 0.02, 0xffeed8, 0, 0.24, 0, { seg: 12 });
      b.dome(0.106, 0xffe7d6, 0, 0.26, 0, Math.PI / 2, { sy: 0.45, seg: 12 });
      for (let i = 0; i < 4; i++)
        b.cyl(0.015, 0.015, 0.041, i % 2 ? 0xffefd4 : 0x518b82, 0.028+i*0.007, 0.271+i*0.036, 0, { seg: 7, rz: -0.19 });
      break;
    case 'soap':
      b.cyl(0.15, 0.12, 0.2, 0x4c8df6, 0, 0, 0, { seg: 10 });
      b.cyl(0.155, 0.155, 0.03, 0x2f6fd0, 0, 0.18, 0, { seg: 10 });
      b.sphere(0.09, 0xfdfdff, -0.04, 0.2, 0.02, { seg: 7, rings: 5 });
      b.sphere(0.075, 0xeaf4ff, 0.06, 0.2, -0.03, { seg: 7, rings: 5 });
      b.sphere(0.06, 0xfdfdff, 0.02, 0.24, 0.06, { seg: 6, rings: 4 });
      break;
    case 'wax':
      b.cyl(0.15, 0.15, 0.12, 0xffb52e, 0, 0, 0, { seg: 10 });
      b.cyl(0.155, 0.155, 0.04, 0xd98c12, 0, 0.12, 0, { seg: 10 });
      b.cyl(0.07, 0.07, 0.012, 0xfff3c4, 0, 0.16, 0, { seg: 8 });
      break;
    case 'fuel':
      b.box(0.3, 0.3, 0.16, 0xd9412f, 0, 0, 0, { r: 0.03 });
      b.box(0.2, 0.02, 0.165, 0xb8301f, 0, 0.14, 0);
      b.box(0.16, 0.04, 0.05, 0xb8301f, -0.03, 0.31, 0);
      b.box(0.03, 0.05, 0.05, 0xb8301f, -0.1, 0.29, 0);
      b.cyl(0.035, 0.035, 0.06, 0xffd23f, 0.1, 0.3, 0, { seg: 8 });
      break;
    case 'oil':
      b.box(0.2, 0.22, 0.12, 0x3a4250, 0, 0, 0, { r: 0.03 });
      b.box(0.205, 0.1, 0.125, 0xffc23d, 0, 0.06, 0);
      b.cyl(0.04, 0.06, 0.06, 0x3a4250, 0.04, 0.22, 0, { seg: 8 });
      b.cyl(0.045, 0.045, 0.03, 0xd9412f, 0.04, 0.28, 0, { seg: 8 });
      break;
    case 'tee':
      b.box(0.32, 0.075, 0.26, 0x2bb3a3, 0, 0, 0, { r: 0.02 });
      b.box(0.12, 0.078, 0.07, 0xfdfdf8, 0, 0, 0.1);
      b.box(0.33, 0.02, 0.05, 0x1f8f82, 0, 0.03, -0.06);
      break;
    case 'jeans':
      b.box(0.3, 0.1, 0.24, 0x3b5ba5, 0, 0, 0, { r: 0.02 });
      b.box(0.31, 0.012, 0.245, 0x2c4580, 0, 0.045, 0);
      b.box(0.07, 0.104, 0.05, 0xc9a26b, 0.08, 0, 0.1);
      break;
    case 'sneakers':
      b.box(0.34, 0.11, 0.2, 0xf28a2e, 0, 0, 0, { r: 0.015 });
      b.box(0.36, 0.045, 0.22, 0xfdfdf8, 0, 0.11, 0, { r: 0.015 });
      b.box(0.12, 0.05, 0.005, 0xfdfdf8, 0, 0.03, 0.101);
      break;
    case 'parts':
      b.box(0.28, 0.12, 0.2, 0x6b7280, 0, 0, 0, { r: 0.02 });
      b.box(0.16, 0.025, 0.11, 0x2f9e5b, 0, 0.12, 0);
      b.box(0.06, 0.03, 0.05, 0x22262e, 0, 0.135, 0);
      for (const x of [-0.06, 0.06]) b.box(0.015, 0.03, 0.09, 0xffc23d, x, 0.125, 0);
      break;
    case 'phone':
    case 'laptop':
      deviceCarton(b, kind === 'laptop');
      break;
    case 'ticket':
      b.box(0.32, 0.03, 0.17, 0xffd166, 0, 0, 0);
      b.box(0.07, 0.032, 0.172, 0xb3263a, -0.1, 0, 0);
      b.box(0.1, 0.033, 0.07, 0xfdf6e3, 0.06, 0, 0);
      break;
    case 'popcorn':
      b.cyl(0.13, 0.095, 0.2, 0xfdfdf8, 0, 0, 0, { seg: 8 });
      for (let i = 0; i < 4; i++) b.box(0.05, 0.2, 0.012, 0xd9412f, Math.sin((i * Math.PI) / 2) * 0.108, 0, Math.cos((i * Math.PI) / 2) * 0.108, { ry: (i * Math.PI) / 2 });
      b.sphere(0.085, 0xfff3c4, 0.03, 0.21, 0.02, { seg: 6 });
      b.sphere(0.075, 0xffe38a, -0.05, 0.22, -0.02, { seg: 6 });
      b.sphere(0.06, 0xfff3c4, 0, 0.26, -0.03, { seg: 6 });
      break;
    case 'soda':
      b.cyl(0.105, 0.08, 0.24, 0xe24a3b, 0, 0, 0, { seg: 10 });
      b.cyl(0.107, 0.1, 0.05, 0xfdfdf8, 0, 0.1, 0, { seg: 10 });
      b.cyl(0.112, 0.112, 0.025, 0xfdfdf8, 0, 0.24, 0, { seg: 10 });
      b.box(0.02, 0.1, 0.02, 0x4c8df6, 0.03, 0.22, 0);
      break;
    case 'towel':
      b.box(0.34, 0.09, 0.24, 0xfdfdf8, 0, 0, 0, { r: 0.035 });
      b.box(0.345, 0.092, 0.05, 0x12a3a8, 0, 0, 0.05);
      break;
    case 'smoothie':
      b.cyl(0.11, 0.085, 0.25, 0x8fd16a, 0, 0, 0, { seg: 10 });
      b.dome(0.11, 0xe9f4fb, 0, 0.25, 0, Math.PI / 2, { sy: 0.6, seg: 10 });
      b.box(0.02, 0.16, 0.02, 0xf28a2e, 0.02, 0.2, 0);
      break;
    case 'water':
      b.cyl(0.075, 0.073, 0.07, 0x9fd4f2, 0, 0, 0, { seg: 10 });
      b.cyl(0.075, 0.075, 0.07, 0xfdfdf8, 0, 0.07, 0, { seg: 10 });
      b.cyl(0.070, 0.075, 0.06, 0x9fd4f2, 0, 0.14, 0, { seg: 10 });
      b.cyl(0.035, 0.07, 0.06, 0x9fd4f2, 0, 0.2, 0, { seg: 10 });
      b.cyl(0.04, 0.04, 0.035, 0x4c8df6, 0, 0.26, 0, { seg: 8 });
      break;
    case 'timber':
      for (const [z, c] of [[-0.085, 0x8a5c36], [0.085, 0x9a6b3f]] as [number, number][]) {
        b.cyl(0.082, 0.082, 0.36, c, 0, -0.098, z, { rz: Math.PI / 2, seg: 8 });
        b.cyl(0.058, 0.058, 0.364, 0xe2c08d, 0, -0.1, z, { rz: Math.PI / 2, seg: 8 });
      }
      break;
    case 'plank':
      b.box(0.36, 0.05, 0.2, 0xe2c08d, 0, 0, 0);
      b.box(0.36, 0.05, 0.2, 0xd9b27a, 0.01, 0.052, 0.015, { ry: 0.08 });
      break;
    case 'chair': case 'sidetable': case 'sofa':
      // Packed goods travel through stockrooms. The showroom and pickup use assembled pieces.
      { const w = kind === 'sofa' ? .52 : .39, d = kind === 'chair' ? .25 : .32;
        const h = kind === 'sofa' ? .18 : .13;
        b.box(w,h,d,0xbe9663,0,0,0,{r:.009});
        for(const x of [-w*.28,w*.28]) b.box(.028,h+.003,d+.005,0x675e4f,x,0,0);
        b.box(.10,.003,.065,0xf5e9ca,.035,h+.003,0);
      }
      break;
    case 'keycard':
      b.box(0.3, 0.03, 0.19, 0x2c2238, 0, 0, 0);
      b.box(0.3, 0.032, 0.04, 0xe2b857, 0, 0, -0.045);
      b.box(0.07, 0.033, 0.06, 0xf1d27a, -0.08, 0, 0.04);
      break;
    case 'tray':
      b.box(0.36, 0.025, 0.26, 0xcfd6dd, 0, 0, 0, { r: 0.01 });
      b.cyl(0.1, 0.1, 0.012, 0xfdfdf8, -0.06, 0.025, 0, { seg: 12 });
      b.dome(0.085, 0xe6ebf0, -0.06, 0.035, 0, Math.PI / 2, { seg: 10 });
      b.sphere(0.018, 0xe2b857, -0.06, 0.125, 0, { seg: 6 });
      b.cyl(0.04, 0.032, 0.07, 0xfdfdf8, 0.11, 0.025, 0.04, { seg: 8 });
      b.cyl(0.03, 0.03, 0.01, 0x6b3a1e, 0.11, 0.088, 0.04, { seg: 8 });
      break;
    case 'bottle':
      b.cyl(0.06, 0.057, 0.06, 0x1f5a3c, 0, 0, 0, { seg: 10 });
      b.cyl(0.06, 0.06, 0.07, 0xfaf3e3, 0, 0.06, 0, { seg: 10 });
      b.cyl(0.058, 0.06, 0.07, 0x1f5a3c, 0, 0.13, 0, { seg: 10 });
      b.cyl(0.025, 0.058, 0.08, 0x1f5a3c, 0, 0.2, 0, { seg: 10 });
      b.cyl(0.03, 0.03, 0.08, 0xe2b857, 0, 0.27, 0, { seg: 8 });
      break;
    case 'coil':
      // a roll of sheet steel lying on its side
      b.cyl(0.135, 0.135, 0.3, 0xb5bec8, 0, -0.165, 0, { rz: Math.PI / 2, seg: 14 });
      b.cyl(0.06, 0.06, 0.304, 0x5a6472, 0, -0.165, 0, { rz: Math.PI / 2, seg: 10 });
      b.box(0.02, 0.272, 0.04, 0xe8503a, 0.08, 0, 0.0);
      break;
    case 'panel':
      b.box(0.36, 0.025, 0.26, 0xc9d1da, 0, 0, 0);
      b.box(0.36, 0.025, 0.26, 0xb5bec8, 0.008, 0.026, 0.01, { ry: 0.05 });
      break;
    case 'gearbox':
      b.box(0.28, 0.16, 0.2, 0x3c5a78, 0, 0, 0, { r: 0.02 });
      b.cyl(0.075, 0.075, 0.03, 0xf2a51e, 0.155, 0.085, 0, { rz: Math.PI / 2, seg: 10 });
      b.cyl(0.03, 0.03, 0.05, 0xd5dbe2, 0.18, 0.085, 0, { rz: Math.PI / 2, seg: 8 });
      for (const x of [-0.08, 0.02]) b.box(0.05, 0.05, 0.05, 0x2b3e52, x, 0.16, 0);
      break;
    case 'appliance':
      // a washing machine in miniature
      b.box(0.28, 0.32, 0.26, 0xfbf8f2, 0, 0, 0, { r: 0.02 });
      b.box(0.28, 0.05, 0.005, 0xd5dbe2, 0, 0.26, 0.13);
      b.cyl(0.08, 0.08, 0.02, 0x9aa4b0, -0.01, 0.13, 0.13, { rx: Math.PI / 2, seg: 14 });
      b.cyl(0.06, 0.06, 0.024, 0x2a3a4c, -0.01, 0.13, 0.13, { rx: Math.PI / 2, seg: 14 });
      b.cyl(0.015, 0.015, 0.01, 0x4c8df6, 0.09, 0.285, 0.135, { rx: Math.PI / 2, seg: 6 });
      break;
    case 'robot':
      // an industrial robot arm on its base
      b.cyl(0.12, 0.14, 0.06, 0x3a3e4a, 0, 0, 0, { seg: 12 });
      b.cyl(0.07, 0.08, 0.08, 0xf2a51e, 0, 0.06, 0, { seg: 10 });
      b.box(0.07, 0.17, 0.07, 0xf2a51e, 0.03, 0.12, 0, { rz: -0.35, r: 0.02 });
      b.sphere(0.045, 0x3a3e4a, 0.08, 0.27, 0, { seg: 8 });
      b.box(0.15, 0.055, 0.055, 0xf2a51e, 0.14, 0.26, 0, { rz: -0.25, r: 0.02 });
      b.box(0.03, 0.07, 0.07, 0x3a3e4a, 0.22, 0.2, 0);
      break;
    case 'freight':
      // a pallet wrapped in film
      b.box(0.36, 0.05, 0.34, 0xb9824f, 0, 0, 0);
      b.box(0.32, 0.25, 0.3, 0xc9a26b, 0, 0.055, 0, { r: 0.015 });
      b.box(0.33, 0.255, 0.31, 0xe8eef2, 0, 0.055, 0, { r: 0.02 });
      b.box(0.335, 0.04, 0.315, 0x1f6f78, 0, 0.17, 0);
      break;
    case 'parcel':
      b.box(0.28, 0.16, 0.22, 0xc9a26b, 0, 0, 0, { r: 0.01 });
      b.box(0.285, 0.163, 0.05, 0xe7d3a8, 0, 0, 0);
      b.box(0.08, 0.005, 0.06, 0xfdfdf8, 0.07, 0.161, -0.06);
      break;
    case 'handbag':
      b.box(0.32, 0.19, 0.14, 0x1f7a5a, 0, 0, 0, { r: 0.03 });
      b.box(0.322, 0.06, 0.142, 0x17604a, 0, 0.13, 0, { r: 0.02 });
      b.box(0.06, 0.04, 0.02, 0xd9a93c, 0, 0.12, 0.072);
      for (const x of [-0.09, 0.09]) b.box(0.025, 0.1, 0.025, 0x3b2c22, x, 0.19, 0, { rz: x > 0 ? 0.35 : -0.35 });
      b.box(0.12, 0.025, 0.025, 0x3b2c22, 0, 0.275, 0);
      break;
    case 'perfume':
      b.box(0.17, 0.17, 0.11, 0xf0b8dc, 0, 0, 0, { r: 0.03 });
      b.box(0.12, 0.1, 0.112, 0xd77fbb, 0, 0.035, 0, { r: 0.02 });
      b.cyl(0.03, 0.03, 0.04, 0xd9a93c, 0, 0.17, 0, { seg: 8 });
      b.sphere(0.05, 0xd9a93c, 0, 0.23, 0, { seg: 8 });
      break;
    case 'noodles':
      b.cyl(0.13, 0.1, 0.2, 0xfdfaf3, 0, 0, 0, { seg: 4, ry: Math.PI / 4 });
      b.cyl(0.131, 0.11, 0.06, 0xd9412f, 0, 0.06, 0, { seg: 4, ry: Math.PI / 4 });
      b.cyl(0.11, 0.11, 0.02, 0xf2c46b, 0, 0.19, 0, { seg: 10 });
      for (const x of [-0.02, 0.02]) b.box(0.015, 0.2, 0.015, 0xb9824f, x, 0.12, 0.03, { rz: 0.25 });
      break;
    case 'boba':
      b.cyl(0.105, 0.08, 0.25, 0xe3c29a, 0, 0, 0, { seg: 10 });
      for (let i = 0; i < 5; i++) b.sphere(0.025, 0x2b1d16, Math.cos(i * 1.26) * 0.05, 0.03, Math.sin(i * 1.26) * 0.05, { seg: 5 });
      b.cyl(0.11, 0.11, 0.02, 0xfdfdf8, 0, 0.25, 0, { seg: 10 });
      b.box(0.025, 0.14, 0.025, 0x1f7a5a, 0.02, 0.24, 0);
      break;
    case 'token':
      // a little stack of arcade tokens
      for (let i = 0; i < 3; i++) b.cyl(0.075, 0.075, 0.021, i === 2 ? 0xffd34d : 0xf2b731, (i % 2) * 0.014 - 0.007, i * 0.023, (i === 1 ? 0.01 : 0), { seg: 12 });
      b.cyl(0.045, 0.045, 0.004, 0xc98a16, -0.007, 0.069, 0, { seg: 10 });
      break;
    case 'boardingpass':
      b.box(0.34, 0.025, 0.16, 0xfdfdf8, 0, 0, 0);
      b.box(0.1, 0.027, 0.162, 0x2f6fb5, -0.12, 0, 0);
      b.box(0.14, 0.028, 0.03, 0x2b2d42, 0.04, 0, 0.03);
      b.box(0.08, 0.028, 0.02, 0xf2b134, 0.04, 0, -0.035);
      break;
    case 'suitcase':
      b.box(0.36, 0.17, 0.24, 0x2f4a6b, 0, 0, 0, { r: 0.03 });
      b.box(0.362, 0.03, 0.242, 0xf2b134, 0, 0.07, 0);
      for (const x of [-0.11, 0.11]) b.box(0.03, 0.172, 0.244, 0x22344d, x, 0, 0);
      b.box(0.12, 0.03, 0.03, 0x22262e, 0, 0.17, 0);
      for (const x of [-0.05, 0.05]) b.box(0.02, 0.04, 0.02, 0x22262e, x, 0.15, 0);
      break;
    case 'souvenir':
      // a snow globe of the city on a wooden base
      b.cyl(0.11, 0.12, 0.07, 0x8a5c36, 0, 0, 0, { seg: 10 });
      b.sphere(0.11, 0xcfe8f7, 0, 0.17, 0, { seg: 10 });
      b.box(0.04, 0.12, 0.04, 0x2f6fb5, -0.03, 0.08, 0);
      b.box(0.03, 0.08, 0.03, 0xe2507a, 0.035, 0.08, 0.01);
      break;
    case 'chocolate':
      b.box(0.34, 0.07, 0.22, 0x5a3420, 0, 0, 0, { r: 0.02 });
      b.box(0.342, 0.072, 0.04, 0xd9a93c, 0, 0, 0);
      b.box(0.04, 0.073, 0.222, 0xd9a93c, 0, 0, 0);
      b.sphere(0.035, 0xd9a93c, 0, 0.08, 0, { seg: 6 });
      break;
    case 'cash':
      b.box(0.36, 0.08, 0.2, 0x4fbf6b, 0, 0, 0);
      b.box(0.09, 0.084, 0.204, 0xf4f1d8, 0, -0.002, 0);
      break;
    case 'trash':
      b.cyl(0.19, 0.19, 0.015, 0xf2efe6, 0, 0, 0, { seg: 10 });
      b.sphere(0.07, 0xdcd6c6, 0.03, 0.07, 0.02, { seg: 6 });
      b.sphere(0.055, 0xc9c2b0, -0.07, 0.06, -0.03, { seg: 6 });
      b.box(0.12, 0.05, 0.08, 0xb9895a, -0.02, 0.012, 0.08, { ry: 0.5 });
      break;
  }
  return b.geometry();
}

const CAPACITY: Record<ItemKind, number> = {
  burger: 360, coffee: 200, beans: 120, croissant: 200, dough: 140, pizza: 220, bread: 140, donut: 160,
  produce: 260, fruit: 96, milk: 260, snack: 260, icecream: 200, shake: 160, soap: 120, wax: 80, fuel: 120, oil: 80, tee: 200, jeans: 200, sneakers: 200, parts: 120, phone: 200, laptop: 200, ticket: 220, popcorn: 200, soda: 200, towel: 260, smoothie: 200, water: 220,
  timber: 120, plank: 160, chair: 200, sidetable: 200, sofa: 200, keycard: 160, tray: 160, bottle: 160,
  coil: 140, panel: 200, gearbox: 160, appliance: 160, robot: 120, freight: 140, parcel: 260,
  handbag: 200, perfume: 200, noodles: 200, boba: 200, token: 200, boardingpass: 200, suitcase: 220, souvenir: 200, chocolate: 200, paperbag: 96, dessertbox: 36, grocerybag: 40, boutiquebag: 40, wastebag: 32, cash: 640, trash: 60,
};
const dummy = new THREE.Object3D();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export class ItemPool {
  private meshes = {} as Record<ItemKind, THREE.InstancedMesh>;
  private free = {} as Record<ItemKind, number[]>;
  private used = {} as Record<ItemKind, Uint8Array>;
  private dirty = {} as Record<ItemKind, boolean>;

  /** `real`: things have the size they have in life (the city), not that of the original street. */
  constructor(scene: THREE.Scene, readonly real = false) {
    for (const kind of Object.keys(CAPACITY) as ItemKind[]) {
      const mesh = new THREE.InstancedMesh(itemGeometry(kind), MAT.instancedVC, CAPACITY[kind]);
      mesh.name = `goods-${kind}`;
      mesh.castShadow = true;
      mesh.receiveShadow = false;
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < CAPACITY[kind]; i++) mesh.setMatrixAt(i, ZERO);
      mesh.count = 0;
      this.meshes[kind] = mesh;
      this.used[kind] = new Uint8Array(CAPACITY[kind]);
      this.free[kind] = Array.from({ length: CAPACITY[kind] }, (_, i) => CAPACITY[kind] - 1 - i);
      this.dirty[kind] = true;
      scene.add(mesh);
    }
  }

  /** Returns a slot index, or -1 when the pool is exhausted (the item is simply not drawn). */
  /** How large a thing is drawn here, against its model. */
  size(kind: ItemKind): number { return this.real ? LIFE[kind] ?? 1 : 1; }
  /** Its width and depth here. */
  span(kind: ItemKind, out: [number, number]) {
    const g = this.meshes[kind].geometry, q = g.boundingBox ?? (g.computeBoundingBox(), g.boundingBox!), k = this.size(kind);
    out[0] = (q.max.x - q.min.x) * k; out[1] = (q.max.z - q.min.z) * k; return out;
  }

  alloc(kind: ItemKind): number {
    const slot = this.free[kind].pop();
    if (slot === undefined) return -1;
    this.used[kind][slot] = 1;
    // Only draw up to the highest slot in use.
    const mesh = this.meshes[kind];
    if (slot >= mesh.count) mesh.count = slot + 1;
    return slot;
  }

  release(kind: ItemKind, slot: number) {
    if (slot < 0) return;
    const mesh = this.meshes[kind];
    const used = this.used[kind];
    mesh.setMatrixAt(slot, ZERO);
    used[slot] = 0;
    const free = this.free[kind];
    free.push(slot);
    let n = mesh.count;
    while (n > 0 && !used[n - 1]) n--;
    if (n !== mesh.count) {
      mesh.count = n;
      // Hand out low slots first so the drawn range stays tight.
      free.sort((a, b) => b - a);
    }
    this.dirty[kind] = true;
  }

  set(kind: ItemKind, slot: number, x: number, y: number, z: number, ry = 0, s = 1, tilt = 0) {
    if (slot < 0) return;
    dummy.position.set(x, y, z);
    dummy.rotation.set(tilt, ry, 0);
    dummy.scale.setScalar(s * this.size(kind));
    dummy.updateMatrix();
    this.meshes[kind].setMatrixAt(slot, dummy.matrix);
    this.dirty[kind] = true;
  }

  /** A position read off the scene, in the frame this pool draws in (the street's own here). */
  fromWorld(out: THREE.Vector3): THREE.Vector3 { return out; }

  flush() {
    for (const kind of Object.keys(this.meshes) as ItemKind[]) {
      if (!this.dirty[kind]) continue;
      const mesh = this.meshes[kind];
      mesh.visible = mesh.count > 0;
      if (mesh.count) {
        mesh.instanceMatrix.clearUpdateRanges();
        mesh.instanceMatrix.addUpdateRange(0, mesh.count * mesh.instanceMatrix.itemSize);
        mesh.instanceMatrix.needsUpdate = true;
      }
      this.dirty[kind] = false;
    }
  }
}

/** A tidy grid of identical items resting on a surface (tray, counter, cash mat). */
export class Pile {
  count = 0;
  /** Items a clerk is carrying here. They reserve space until the actual drop. */
  carriedIn = 0;
  /** Items in flight toward this pile; reserved so capacity checks stay honest. */
  incoming = 0;
  private slots: number[] = [];
  private sample?: THREE.Object3D;
  visible = true;

  showSample(mesh: THREE.Object3D) {
    this.sample = mesh;
    this.sync();
  }

  constructor(
    private pool: ItemPool,
    public kind: ItemKind,
    public x: number,
    public y: number,
    public z: number,
    private cols: number,
    private rows: number,
    private gapX: number,
    private gapZ: number,
    public ry = 0,
    private maxVisible = 60,
  ) {}

  slotPos(i: number, out: THREE.Vector3): THREE.Vector3 {
    if (this.sample instanceof THREE.InstancedMesh) {
      this.sample.getMatrixAt(Math.min(i, this.sample.instanceMatrix.count - 1), shelfMatrix);
      // A newly built fixture scales into place. Pick up from the facing as it is drawn this frame.
      return this.pool.fromWorld(this.sample.localToWorld(out.setFromMatrixPosition(shelfMatrix)));
    }
    let { cols, rows, gapX, gapZ } = this;
    if (this.pool.real) {
      // Smaller things stand closer: more beside each other, hardly any on top.
      const [w, d] = this.pool.span(this.kind, span), W = cols * gapX, D = rows * gapZ;
      gapX = w * 1.06 + .012; gapZ = d * 1.06 + .012; cols = Math.max(1, Math.floor(W / gapX)); rows = Math.max(1, Math.floor(D / gapZ));
    }
    const per = cols * rows;
    const layer = Math.floor(i / per);
    const j = i % per;
    const cx = (j % cols) - (cols - 1) / 2;
    const cz = Math.floor(j / cols) - (rows - 1) / 2;
    const lx = cx * gapX;
    const lz = cz * gapZ;
    const c = Math.cos(this.ry);
    const s = Math.sin(this.ry);
    return out.set(this.x + lx * c + lz * s, this.y + layer * ITEM_HEIGHT[this.kind] * this.pool.size(this.kind), this.z - lx * s + lz * c);
  }

  /** Position where the next item will land. */
  nextPos(out: THREE.Vector3): THREE.Vector3 {
    return this.slotPos(Math.min(this.count + this.incoming, this.maxVisible - 1), out);
  }

  topPos(out: THREE.Vector3): THREE.Vector3 {
    return this.slotPos(Math.max(0, Math.min(this.count, this.maxVisible) - 1), out);
  }

  setCount(n: number) {
    this.count = Math.max(0, n);
    this.sync();
  }

  add(n = 1) { this.setCount(this.count + n); }

  take(): boolean {
    if (this.count <= 0) return false;
    this.setCount(this.count - 1);
    return true;
  }

  setVisible(v: boolean) {
    if (this.visible === v) return;
    this.visible = v;
    this.sync();
  }

  private sync() {
    if (this.sample) {
      this.sample.visible = this.visible && this.count > 0;
      if (this.sample instanceof THREE.InstancedMesh) this.sample.count = Math.min(this.count, this.sample.instanceMatrix.count);
    }
    const want = this.visible && !this.sample ? Math.min(this.count, this.maxVisible) : 0;
    const p = tmp;
    while (this.slots.length > want) this.pool.release(this.kind, this.slots.pop()!);
    while (this.slots.length < want) {
      const i = this.slots.length;
      const slot = this.pool.alloc(this.kind);
      this.slots.push(slot);
      this.slotPos(i, p);
      const jitter = ((i * 37) % 7 - 3) * 0.03;
      this.pool.set(this.kind, slot, p.x, p.y, p.z, this.ry + jitter);
    }
  }

  dispose() {
    for (const s of this.slots) this.pool.release(this.kind, s);
    this.slots = [];
  }
}

const tmp = new THREE.Vector3(), span: [number, number] = [0, 0];
const shelfMatrix = new THREE.Matrix4();

interface Flight {
  kind: ItemKind;
  slot: number;
  from: THREE.Vector3;
  to: THREE.Vector3;
  target: (() => THREE.Vector3) | null;
  t: number;
  dur: number;
  arc: number;
  done: (() => void) | null;
  active: boolean;
  delay: number;
  hand?: THREE.Vector3;
}

/** Items hopping from one place to another along an arc. Flights are pooled. */
export class Flights {
  private list: Flight[] = [];
  onHandover?: (kind: ItemKind, from: THREE.Vector3, hand: THREE.Vector3, to: THREE.Vector3) => void;

  constructor(private pool: ItemPool) {}

  launch(
    kind: ItemKind,
    from: THREE.Vector3,
    to: THREE.Vector3 | (() => THREE.Vector3),
    done: (() => void) | null,
    dur = 0.26,
    arc = 0.9,
    delay = 0,
  ) {
    let f = this.list.find((x) => !x.active);
    if (!f) {
      f = { kind, slot: -1, from: new THREE.Vector3(), to: new THREE.Vector3(), target: null, t: 0, dur, arc, done: null, active: false, delay: 0 };
      this.list.push(f);
    }
    f.kind = kind;
    f.slot = -1;
    f.from.copy(from);
    if (typeof to === 'function') { f.target = to; f.to.copy(to()); } else { f.target = null; f.to.copy(to); }
    f.t = 0;
    f.dur = dur;
    f.arc = arc;
    f.done = done;
    f.delay = delay;
    f.hand = undefined;
    f.active = true;
    return f;
  }

  /** Bring the item to the server's hands, hold it for a beat, then pass it across. */
  handover(kind: ItemKind, from: THREE.Vector3, hand: THREE.Vector3,
    to: THREE.Vector3 | (() => THREE.Vector3), done: (() => void) | null) {
    const bag = kind === 'paperbag' || kind === 'dessertbox';
    const f = this.launch(kind, from, to, done, bag ? 0.76 : 0.5, bag ? 0.02 : 0.2);
    f.hand = hand.clone();
    this.onHandover?.(kind, f.from, f.hand, f.to);
  }

  update(dt: number) {
    for (const f of this.list) {
      if (!f.active) continue;
      if (f.delay > 0) { f.delay -= dt; continue; }
      if (f.slot < 0) f.slot = this.pool.alloc(f.kind);
      f.t += dt / f.dur;
      if (f.target) f.to.copy(f.target());
      if (f.t >= 1) {
        this.pool.release(f.kind, f.slot);
        f.active = false;
        const done = f.done;
        f.done = null;
        f.target = null;
        if (done) done();
        continue;
      }
      let t = f.t, from = f.from, to = f.to;
      if (f.hand) {
        if (t < 0.44) { to = f.hand; t = Math.min(1, t / 0.34); }
        else { from = f.hand; t = (t - 0.44) / 0.56; }
      }
      const e = t * t * (3 - 2 * t);
      const x = from.x + (to.x - from.x) * e;
      const z = from.z + (to.z - from.z) * e;
      const y = from.y + (to.y - from.y) * e + Math.sin(t * Math.PI) * f.arc;
      this.pool.set(f.kind, f.slot, x, y, z, f.hand ? 0 : t * 5, 1, 0);
    }
  }
}

/** The wobbly tower of goods a character carries in front of them. */
export class CarryStack {
  items: { product: string; kind: ItemKind; slot: number; x: number; y: number; z: number;
    pass?: { origin: THREE.Vector3; elapsed: number }; /** Where it stands on the tray or the table. */ on?: [number, number, number] }[] = [];

  constructor(private pool: ItemPool) {}

  get count() { return this.items.length; }
  get real() { return this.pool.real; }
  /** Have exactly these things, keeping what is already there; new ones start at a place. */
  match(kinds: readonly ItemKind[], x: number, y: number, z: number) {
    for (let i = 0; i < kinds.length; i++) {
      const it = this.items[i]; if (it?.kind === kinds[i]) continue;
      if (it) { this.pool.release(it.kind, it.slot); this.items.splice(i--, 1); } else this.push(kinds[i], kinds[i], x, y, z);
    }
    for (const it of this.items.splice(kinds.length)) this.pool.release(it.kind, it.slot);
    return this;
  }
  /** Both hands, when things hang from them; the middle of the tray is the first. */
  readonly hands = [new THREE.Vector3(), new THREE.Vector3()] as const;
  /** How things like these are carried: one on the other over both arms, on a tray, or by their handles. */
  get way(): 'pile' | 'tray' | 'bags' {
    const k = this.items[0]?.kind; if (!k || !this.pool.real) return 'pile';
    const hung = HUNG[k]; if (hung && this.items.length <= hung * 2 && this.items.every(i => HUNG[i.kind])) return 'bags';
    return this.items.every(i => TRAYED.has(i.kind)) ? 'tray' : 'pile';
  }
  /** What the one hand does that has a single thing: how thick it is, or how else it is held. */
  get alone(): number | undefined { return this.items.length === 1 && this.pool.real ? ALONE[this.items[0].kind] : undefined; }
  private high(kind: ItemKind) { return this.pool.real ? ITEM_HEIGHT[kind] * this.pool.size(kind) : carriedHeight(kind); }

  /** Standing beside each other on a tray, a table or a counter; it is level, so nothing sways. */
  private spread(dt: number, x: number, y: number, z: number, ry: number, shown: number, table: boolean) {
    let w = 0, d = 0, h = 0; for (const it of this.items) { this.pool.span(it.kind, span); w = Math.max(w, span[0]); d = Math.max(d, span[1]); h = Math.max(h, this.high(it.kind)); }
    w += .012; d += .012; const n = shown, cols = Math.max(1, Math.floor(TRAY_ROOM[0] / w)), rows = Math.max(1, Math.floor(TRAY_ROOM[1] / d)), per = cols * rows, c = Math.cos(ry), s = Math.sin(ry);
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i]; if (i >= shown) { this.pool.set(it.kind, it.slot, it.x, it.y, it.z, ry, 0); continue; }
      const layer = Math.floor(i / per), here = Math.min(per, n - layer * per), j = i % per, deep = Math.ceil(here / cols), row = Math.floor(j / cols), wide = Math.min(cols, here - row * cols);
      // On a table the first thing is in front of the plate, the others beside it.
      const a = (j % cols - (wide - 1) / 2) * w * (table ? 1.15 : 1), b = (row - (deep - 1) / 2) * d, o = it.on ??= [a, layer * h, b], k = Math.min(1, dt * 12);
      o[0] += (a - o[0]) * k; o[1] += (layer * h - o[1]) * k; o[2] += (b - o[2]) * k;
      this.put(dt, it, x + o[0] * c + o[2] * s, y + o[1], z + o[2] * c - o[0] * s, ry);
    }
  }
  /** One thing in one hand: closed round it a little below its middle, or lying on the hand. */
  private single(dt: number, ry: number) {
    const it = this.items[0], hand = this.hands[0], k = ALONE[it.kind]!, h = ITEM_HEIGHT[it.kind] * this.pool.size(it.kind);
    this.put(dt, it, hand.x, hand.y - (k > 0 ? h * (it.kind === 'icecream' ? .30 : .44) : 0), hand.z, k > 0 ? ry : ry + Math.PI / 2);
  }
  /** Hanging by its handle from the hand that has it. */
  private hang(dt: number, ry: number) {
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i], hand = this.hands[i % 2], more = i > 1 ? -.07 : this.items.length > i + 2 ? .07 : 0, g = ITEM_HEIGHT[it.kind] * this.pool.size(it.kind);
      this.put(dt, it, hand.x + Math.sin(ry) * more, hand.y - g + .012, hand.z + Math.cos(ry) * more, ry + Math.PI / 2);
    }
  }
  private put(dt: number, it: CarryStack['items'][number], x: number, y: number, z: number, ry: number) {
    if (it.pass) {
      it.pass.elapsed += dt; const t = Math.min(1, it.pass.elapsed / .42), from = it.pass.origin, e = t * t * (3 - 2 * t);
      x = from.x + (x - from.x) * e; z = from.z + (z - from.z) * e; y = from.y + (y - from.y) * e + .22 * Math.sin(t * Math.PI); if (t === 1) it.pass = undefined;
    }
    it.x = x; it.y = y; it.z = z; this.pool.set(it.kind, it.slot, x, y, z, ry);
  }

  countOf(product: string): number {
    let n = 0;
    for (const it of this.items) if (it.product === product) n++;
    return n;
  }

  push(product: string, kind: ItemKind, x: number, y: number, z: number) {
    this.items.push({ product, kind, slot: this.pool.alloc(kind), x, y, z });
  }

  /** Animate the item the receiver already owns, so a checkpoint mid-pass is complete. */
  animatePass(origin: THREE.Vector3) {
    const item = this.items[this.count - 1];
    if (item) item.pass = { origin: origin.clone(), elapsed: 0 };
  }

  /** Remove the top-most item of a product. Returns its last drawn position. */
  remove(product: string, out: THREE.Vector3): ItemKind | null {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      if (it.product !== product) continue;
      this.pool.release(it.kind, it.slot);
      out.set(it.x, it.y, it.z);
      this.items.splice(i, 1);
      return it.kind;
    }
    return null;
  }

  /** Top of the stack in world space (where the next item lands). */
  top(baseX: number, baseY: number, baseZ: number, out: THREE.Vector3): THREE.Vector3 {
    let y = baseY;
    if (this.way !== 'pile') return out.set(baseX, y + .02, baseZ);
    for (const it of this.items) y += this.high(it.kind);
    return out.set(baseX, y, baseZ);
  }

  update(dt: number, baseX: number, baseY: number, baseZ: number, ry: number, visible: boolean, basket = false, inHand = 0, lay: Lay = 'pile') {
    if (visible && lay === 'bags') return this.hang(dt, ry);
    if (visible && lay === 'hand' && !inHand) return this.single(dt, ry);
    if (visible && lay !== 'pile') return lay === 'tray' ? this.spread(dt, this.hands[0].x, this.hands[0].y, this.hands[0].z, ry, this.items.length - inHand, false) : this.spread(dt, baseX, baseY, baseZ, ry, this.items.length - inHand, true);
    let y = baseY;
    let px = baseX;
    let pz = baseZ;
    const real = this.pool.real, anchored=!basket && !real && this.items[0]?.kind==="burger";
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      // Each item chases the one below it, which makes tall stacks sway when turning.
      const k = anchored?1:Math.min(1, dt * (30 - Math.min(i, 14) * 1.2));
      it.x += (px - it.x) * k;
      it.z += (pz - it.z) * k;
      it.y += (y - it.y) * (anchored?1:Math.min(1, dt * 22));
      if (it.pass) {
        it.pass.elapsed += dt;
        const t = Math.min(1, it.pass.elapsed / 0.42), from = it.pass.origin;
        const e = t * t * (3 - 2 * t);
        it.x = from.x + (px - from.x) * e;
        it.z = from.z + (pz - from.z) * e;
        it.y = from.y + (y - from.y) * e + 0.32 * Math.sin(t * Math.PI);
        if (t === 1) it.pass = undefined;
      }
      // The latest pick is visible above the basket rim; the rest remain in the order.
      if (!basket) {
        px = it.x;
        pz = it.z;
        y += this.high(it.kind);
      }
      // What is in the hand is drawn there, by the person holding it.
      const shown = visible && i < this.items.length - inHand && (!basket || i === this.items.length - 1);
      this.pool.set(it.kind, it.slot, it.x, it.y, it.z, ry, shown ? (it.kind==='burger'&&!real?handBurgerScale:1) : 0);
    }
  }

  clear() {
    for (const it of this.items) this.pool.release(it.kind, it.slot);
    this.items = [];
  }
}
