import {cabin,seatZ} from './car-seats';
import { picnicBag } from './beach-picnic';
import { itemGeometry } from './items';
import { AXLES, aimBicycleLight, bicycleLens, FRONT_LAMP, REAR_LAMP, bicycleCrank, bicycleFork, bicycleFrame, bicycleWheel, SADDLE_LIFT, STEER_Z, WHEEL_HEIGHT } from './bicycle';
import { handWeight } from './iron-tide';
import * as THREE from 'three';
import { marketBasket } from './fresh-basket';
import { Builder, MAT } from './builder';
import type { ItemKind, StaffRole } from '../config/types';
import { toque, wardrobeGeometry, type Attire, type WardrobePart } from './wardrobe';

// Everyone in the game is a small jointed figure: a shaped body, a head with a face, arms that
// bend at the elbow, legs that bend at the knee, hands and shoes, one of several haircuts, and
// whatever their job or taste adds on top (cap, chef's hat, apron, tie, skirt, backpack).
// Each kind of part is one instanced mesh, so a full shop of people is still a few dozen draw
// calls however many of them are on screen.

export interface Look {
  skin: number;
  hair: number;
  shirt: number;
  pants: number;
  hat: 'none' | 'cap' | 'beret' | 'chef' | 'tie' | 'beanie' | 'sunhat' | 'swimcap';
  attire?: Attire;
  hatColor: number;
  scale: number;
  /** Which haircut, 0..HAIR_STYLES-1. */
  hairStyle?: number;
  /** Long sleeves: the forearms take the shirt colour instead of the skin colour. */
  sleeves?: boolean;
  /** Bare lower legs. */
  shorts?: boolean;
  /** Skirt colour, 0 for none. */
  skirt?: number;
  shoes?: number;
  /** Apron colour, 0 for none. */
  apron?: number;
  /** Backpack colour, 0 for none. */
  bag?: number;
}

const SKINS = [0xffd9b5, 0xf5c49a, 0xe0a877, 0xc68a5c, 0x9c6a43, 0x7a4f31];
const HAIRS = [0x2a1d14, 0x4b2e1a, 0x7a4a22, 0xc98c3e, 0xe5c06a, 0x1c1c22, 0x8a3324, 0x9aa0a8];
const SHIRTS = [0x4c8df6, 0xf2706a, 0x57c785, 0xf7b84b, 0xa97bf0, 0x38bdc8, 0xf58fb5, 0xffffff, 0x6d7b8d, 0xff8c42, 0x2fa66a, 0xd64f6f];
const PANTS = [0x34495e, 0x4a5568, 0x2d3748, 0x6b4f3a, 0x41506b, 0x8a6f4e, 0x2f3542];
const SKIRTS = [0xd64f6f, 0x41506b, 0x8e6bd6, 0x2fa66a, 0xf2a03d, 0x2f3542];
const SHOES = [0xf4f4f4, 0x2a2a30, 0x7a5236, 0xd94f4f, 0x3d6fd9, 0xf4f4f4];
const BAGS = [0xe8503a, 0x3d7bf5, 0x2fa66a, 0x8a6f4e, 0x6b3fd1];
const CAPS = [0xe8503a, 0x3d7bf5, 0x2f3542, 0xf4f4f4, 0x2fa66a];

export const HAIR_STYLES = 6;
const SHORT = 0;
const BOB = 1;
const PONYTAIL = 2;
const BUN = 3;
const CURLY = 4;
const QUIFF = 5;

function pick<T>(arr: readonly T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

export function randomLook(): Look {
  const look: Look = {
    skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS),
    hat: 'none', hatColor: 0xffffff, scale: 0.94 + Math.random() * 0.12,
    hairStyle: SHORT, sleeves: Math.random() < 0.35, shorts: false, skirt: 0, shoes: pick(SHOES), apron: 0, bag: 0,
  };
  if (Math.random() < 0.48) {
    look.hairStyle = pick([BOB, BOB, PONYTAIL, PONYTAIL, BUN, CURLY, SHORT]);
    if (Math.random() < 0.4) look.skirt = Math.random() < 0.45 ? look.shirt : pick(SKIRTS);
    else look.shorts = Math.random() < 0.2;
  } else {
    look.hairStyle = pick([SHORT, SHORT, SHORT, QUIFF, QUIFF, CURLY]);
    look.shorts = Math.random() < 0.28;
  }
  if (Math.random() < 0.14) { look.hat = 'cap'; look.hatColor = pick(CAPS); }
  if (Math.random() < 0.2) look.bag = pick(BAGS);
  const cut = pick(['plain', 'plain', 'hoodie', 'knit', 'overshirt'] as const);
  if (cut === 'plain') return look;
  look.attire = cut;
  look.sleeves = true;
  look.shoes = pick([0xf1e4cf, 0x54443d, 0x44515c]);
  look.shorts = false;
  if (cut === 'hoodie') {
    look.shirt = pick([0xb56c51, 0x5a857c, 0x9585a6, 0xcb995f]);
    look.bag = 0;
  } else if (cut === 'knit') {
    look.shirt = pick([0xfff0d6, 0xe1eddd, 0xf4d9bc]);
    look.hat = 'beanie';
    look.hatColor = pick([0xb66b3e, 0x527e79, 0xbc9151, 0x914e58]);
    look.bag = 0;
  } else {
    look.shirt = pick([0x647e95, 0x708569, 0xae7959]);
    look.bag = pick([0xb57e47, 0x9e5f42, 0xd2a266]);
  }
  return look;
}

export function vipLook(): Look {
  return {
    skin: pick(SKINS), hair: pick(HAIRS), shirt: 0xffc933, pants: 0x2b2440, hat: 'cap', hatColor: 0x6b3fd1, scale: 1.08,
    hairStyle: pick([SHORT, BOB, PONYTAIL]), sleeves: true, shorts: false, skirt: 0, shoes: 0xf4f4f4, apron: 0, bag: 0,
  };
}

function light(color: number): boolean {
  return ((color >> 16) & 255) * 0.3 + ((color >> 8) & 255) * 0.59 + (color & 255) * 0.11 > 190;
}

export function staffLook(outfit: { shirt: number; pants: number; hat: Look['hat']; hatColor?: number }, seed: number, role?: StaffRole): Look {
  const hatColor = outfit.hatColor ?? 0xffffff;
  // Floor staff and cooks wear an apron that stands out against the shirt; managers wear a tie instead.
  let apron = 0;
  if (outfit.hat !== 'tie') apron = light(outfit.shirt) ? (light(hatColor) ? 0x3a4250 : hatColor) : 0xfff3df;
  const attire = role === 'cleaner' ? 'utility' : outfit.hat === 'chef' ? 'cook'
    : role === 'server' && outfit.hat === 'cap' ? 'cashier' : undefined;
  if (attire === 'utility') apron = 0xc7d8ad;
  return {
    attire, skin: SKINS[seed % SKINS.length], hair: HAIRS[(seed * 3) % HAIRS.length],
    shirt: outfit.shirt, pants: outfit.pants, hat: outfit.hat, hatColor, scale: 1,
    hairStyle: [SHORT, PONYTAIL, BOB, SHORT, QUIFF, BUN][seed % 6], sleeves: outfit.hat !== 'cap', shorts: false, skirt: 0,
    shoes: 0x26262c, apron, bag: 0,
  };
}

/** Whoever rides a delivery scooter: a jacket, and a helmet in the scooter's colour. */
export function riderLook(color: number): Look {
  return {
    skin: pick(SKINS), hair: pick(HAIRS), shirt: 0x3a4a5e, pants: 0x2f3542, hat: 'cap', hatColor: color, scale: 1,
    hairStyle: pick([SHORT, PONYTAIL, BOB]), sleeves: true, shorts: false, skirt: 0, shoes: 0x26262c, apron: 0, bag: 0,
  };
}

export const PLAYER_LOOK: Look = {
  skin: 0xf5c49a, hair: 0x4b2e1a, shirt: 0x3d7bf5, pants: 0x2f3542, hat: 'cap', hatColor: 0xffc23d, scale: 1.08,
  hairStyle: SHORT, sleeves: false, shorts: false, skirt: 0, shoes: 0xf4f4f4, apron: 0, bag: 0xff8c42,
};

// ---- proportions (metres, before the look's own scale) ------------------------------------------
const HIP = 0.56;
const HIP_X = 0.1;
const THIGH = 0.26;
const SHOULDER_X = 0.22;
const SHOULDER_Y = 0.38;
const UPPER = 0.22;
const HEAD_Y = 0.71;
/** Chairs are 0.36 high and seated customers stand on a 0.1 step: this puts their hips on the seat. */
export const TRAY_TABLE_Y = 0.836;
const SIT_DROP = 0.36 + 0.085 - 0.1 - HIP;

type PartName =
  | 'pup' | 'paw' | 'lead' | WardrobePart | 'torso' | 'hips' | 'head' | 'sleepingHead' | 'armU' | 'armL' | 'hand' | 'legU' | 'legL' | 'shoe'
  | 'scalp' | 'fringe' | 'bob' | 'tail' | 'bun' | 'curls' | 'quiff'
  | 'umbrella' | 'sunhat' | 'swimcap' | 'cap' | 'chef' | 'tie' | 'front' | 'apron' | 'skirt' | 'bag' | 'mealTray' | 'groceryBasket' | 'cloth' | 'paperParcel' | 'picnicBag' | 'picnicPastry' | 'gymTowel' | 'dumbbell' | 'bicycle' | 'bikeLamp' | 'bikeFork' | 'bikeWheel' | 'bikeCrank';

const PARTS: { name: PartName; per: number; shadow: boolean }[] = [
  { name:'umbrella',per:1,shadow:true },
  { name: 'bicycle', per: 1, shadow: true }, { name: 'bikeLamp', per: 2, shadow: false }, { name: 'bikeFork', per: 1, shadow: false }, { name: 'bikeCrank', per: 1, shadow: false }, { name: 'bikeWheel', per: 2, shadow: false },
  { name: 'pup', per: 1, shadow: true }, { name: 'paw', per: 5, shadow: false }, { name: 'lead', per: 1, shadow: false },
  { name: 'dumbbell', per: 2, shadow: false },
  { name: 'torso', per: 1, shadow: true }, { name: 'hips', per: 1, shadow: true }, { name: 'head', per: 1, shadow: true },
  { name: 'sunhat', per: 1, shadow: true }, { name: 'swimcap', per: 1, shadow: true },
  { name: 'sleepingHead', per: 1, shadow: true },
  { name: 'armU', per: 2, shadow: true }, { name: 'armL', per: 2, shadow: false }, { name: 'hand', per: 2, shadow: false },
  { name: 'legU', per: 2, shadow: true }, { name: 'legL', per: 2, shadow: true }, { name: 'shoe', per: 2, shadow: false },
  { name: 'scalp', per: 1, shadow: true }, { name: 'fringe', per: 1, shadow: false }, { name: 'bob', per: 1, shadow: true },
  { name: 'tail', per: 1, shadow: true }, { name: 'bun', per: 1, shadow: false }, { name: 'curls', per: 1, shadow: true },
  { name: 'quiff', per: 1, shadow: false },
  { name: 'cap', per: 1, shadow: true }, { name: 'chef', per: 1, shadow: true }, { name: 'tie', per: 1, shadow: false },
  { name: 'front', per: 1, shadow: false }, { name: 'apron', per: 1, shadow: false }, { name: 'skirt', per: 1, shadow: true },
  { name: 'securityTrim', per: 1, shadow: false }, { name: 'shirtfront', per: 1, shadow: false }, { name: 'hoodie', per: 1, shadow: true }, { name: 'knit', per: 1, shadow: true },
  { name: 'overshirt', per: 1, shadow: true }, { name: 'cook', per: 1, shadow: true },
  { name: 'beret', per: 1, shadow: true }, { name: 'headscarf', per: 1, shadow: true }, { name: 'visor', per: 1, shadow: true }, { name: 'beanie', per: 1, shadow: true },
  { name: 'waistApron', per: 1, shadow: false }, { name: 'tabard', per: 1, shadow: false },
  { name:'picnicBag', per:1, shadow:true }, { name:'picnicPastry', per:1, shadow:false },
  { name: 'satchel', per: 1, shadow: true }, { name: 'bag', per: 1, shadow: true }, { name: 'groceryBasket', per: 1, shadow: false }, { name: 'mealTray', per: 1, shadow: false }, { name: 'gymTowel', per: 1, shadow: false }, { name: 'paperParcel', per: 1, shadow: false }, { name: 'cloth', per: 1, shadow: false },
];
const partSpecs = new Map(PARTS.map(part => [part.name, part] as const));

/** Darkens a part toward one end, which reads as soft shading where parts meet. */
function gradient(geo: THREE.BufferGeometry, y0: number, y1: number, k0: number, k1: number) {
  const pos = geo.getAttribute('position');
  const colors = geo.getAttribute('color');
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, (pos.getY(i) - y0) / (y1 - y0)));
    const k = k0 + (k1 - k0) * t;
    colors.setXYZ(i, colors.getX(i) * k, colors.getY(i) * k, colors.getZ(i) * k);
  }
  return geo;
}

// Vertex colours multiply the instance colour: white takes the tint as is, anything else shades it.
function partGeometry(name: PartName): THREE.BufferGeometry {
  const b = new Builder();
  const W = 0xffffff;
  switch (name) {
    // ---- body: measured from the hip joint ----
    case 'bicycle': bicycleFrame(b); break;
    case 'umbrella':
      b.cyl(.015,.015,1.32,0x363943,.24,.74,.24,{seg:6});
      b.cyl(.36,.81,.19,0xffffff,0,1.76,0,{seg:10});
      b.cyl(.04,.36,.075,0xfff8e9,0,1.95,0,{seg:10});
      b.cyl(.016,.04,.09,0x3d454d,0,2.02,0,{seg:6});
      break;
    case 'bikeLamp':
      b.sphere(1, W, 0, 0, 0, { seg: 12, rings: 8 });
      break;
    case 'bikeFork':
      bicycleFork(b);
      return b.geometry().translate(0, 0, -STEER_Z);
    case 'bikeCrank': bicycleCrank(b); break;
    case 'bikeWheel': bicycleWheel(b); break;
    case 'dumbbell':
      handWeight(b.push(0, -0.215, 0.005)); b.pop();
      break;
    case 'torso':
      b.lathe([[0.2, -0.07], [0.2, 0.03], [0.2, 0.13], [0.214, 0.24], [0.224, 0.32], [0.212, 0.39], [0.165, 0.45], [0.09, 0.485], [0.07, 0.5]],
        W, 0, 0, 0, { seg: 12, sz: 0.74 });
      b.torus(0.082, 0.024, 0xdcdcdc, 0, 0.487, 0, { rx: Math.PI / 2, seg: 10, rings: 5 });
      return gradient(b.geometry(), -0.07, 0.3, 0.84, 1);
    case 'hips':
      b.sphere(0.186, W, 0, -0.03, 0, { seg: 10, rings: 6, sy: 0.66, sz: 0.76 });
      break;
    case 'skirt':
      b.lathe([[0.3, -0.25], [0.262, -0.12], [0.218, 0.02], [0.2, 0.1]], W, 0, 0, 0, { seg: 12, sz: 0.82 });
      return gradient(b.geometry(), -0.25, 0.05, 0.86, 1);
    case 'apron':
      b.panel(0.236, 0.34, 2.1, W, 0, -0.14, 0, { seg: 8, sz: 0.76 });
      b.panel(0.238, 0.2, 1.25, W, 0, 0.2, 0, { seg: 6, sz: 0.76 });
      b.cyl(0.228, 0.228, 0.04, 0xcfcfcf, 0, 0.17, 0, { seg: 12, sz: 0.76 });
      b.box(0.11, 0.07, 0.02, 0xd9d9d9, 0, -0.02, 0.19);
      break;
    case 'tie':
      b.box(0.075, 0.2, 0.03, W, 0, 0.19, 0.172);
      b.box(0.085, 0.06, 0.04, 0xd0d0d0, 0, 0.385, 0.166);
      break;
    case 'front':
      // the strip of shirt a jacket leaves showing, and its collar
      b.panel(0.229, 0.3, 0.62, W, 0, 0.16, 0, { seg: 4, sz: 0.76 });
      b.box(0.1, 0.045, 0.04, W, -0.065, 0.44, 0.14, { rz: -0.5 });
      b.box(0.1, 0.045, 0.04, W, 0.065, 0.44, 0.14, { rz: 0.5 });
      break;
    case 'lead': b.box(.018, 1, .018, W, 0, 0, 0); break;
    case 'paw':
      b.sphere(.056, W, 0, -.089, 0, { sy: 2, seg: 7, rings: 5 });
      b.sphere(.052, 0xffedca, 0, -.18, .012, { sz: 1.22, seg: 7, rings: 4 });
      break;
    case 'pup':
      b.sphere(.156, 0xca8142, 0, 0, 0, { sz: 1.83 });
      b.sphere(.138, 0xe94a42, 0, .065, .195, { sy: .44 });
      b.sphere(.172, 0xe5a256, 0, .185, .25);
      b.sphere(.097, 0xffedca, 0, .14, .39);
      b.sphere(.045, 0x312733, 0, .17, .475);
      for (const side of [-1, 1]) {
        b.sphere(.073, 0x7c442d, side*.15, .18, .21, { sy: 1.75, rz: side*.22 });
        b.sphere(.024, 0x312733, side*.083, .224, .39);
      }
      break;
    case 'groceryBasket': marketBasket(b, true); break;
    case 'mealTray':
      b.box(0.68, 0.044, 0.48, 0x347572, 0, -0.052, 0, { r: 0.02 });
      b.box(0.56, 0.01, 0.37, 0xfff0ce, 0, -0.009, 0);
      for (const z of [-0.225, 0.225]) b.box(0.65, 0.036, 0.028, 0x488c85, 0, -0.018, z);
      break;
    case 'picnicBag': picnicBag(b); break;
    case 'picnicPastry': return itemGeometry('croissant').scale(.50,.50,.50);
    case 'paperParcel':
      b.box(0.29, 0.28, 0.2, 0xc7945c, 0, -0.49, 0.025);
      b.box(0.30, 0.065, 0.12, 0xe5bf87, 0, -0.22, 0.025);
      break;
    case 'gymTowel':
      for (const side of [-1, 1]) {
        b.box(0.11, 0.30, 0.045, 0xe6e8df, side * 0.115, 0.12, 0.163);
        b.box(0.112, 0.026, 0.049, 0x52796e, side * 0.115, 0.15, 0.163);
      }
      b.box(0.32, 0.085, 0.19, 0xe6e8df, 0, 0.37, 0.085, {r: 0.035});
      break;
    case 'cloth':
      b.box(0.17, 0.055, 0.17, 0x75d6cd, 0, -0.262, 0.02, { r: 0.016 });
      break;
    case 'bag':
      b.box(0.3, 0.33, 0.15, W, 0, 0.08, -0.225, { r: 0.06 });
      b.box(0.2, 0.14, 0.05, 0xc4c4c4, 0, 0.11, -0.3);
      b.box(0.045, 0.3, 0.02, 0xb0b0b0, -0.13, 0.17, 0.146, { rx: 0.1 });
      b.box(0.045, 0.3, 0.02, 0xb0b0b0, 0.13, 0.17, 0.146, { rx: 0.1 });
      break;

    // ---- limbs: each hangs down from its joint ----
    case 'armU':
      // Round the shoulder around its pivot and leave room for the elbow to turn inside the hem.
      b.lathe([[0, -UPPER - .015], [.051, -UPPER - .009], [.064, -.198],
        [.076, -.093], [.082, -.017], [.073, .031], [.047, .055], [0, .066]],
        W, 0, 0, 0, { seg: 10, sz: .96 });
      break;
    case 'armL':
      // The long sleeve wraps the forearm and ends in a fitted cuff at the wrist.
      b.lathe([[0, -.169], [.044, -.169], [.047, -.165], [.048, -.145],
        [.055, -.137], [.066, -.067], [.063, -.013], [.051, .026], [0, .042]],
        W, 0, 0, 0, { seg: 10 });
      break;
    case 'hand': {
      // A single skin surface runs from the elbow to the fingertips. The palm is broader
      // front to back than it is through the knuckles, with the thumb at its forward edge.
      const sections = [
        // height, half thickness, half width, forward offset
        [-.267, 0, 0, .013], [-.260, .022, .032, .012], [-.244, .032, .047, .008],
        [-.218, .036, .053, .006], [-.193, .035, .046, .003], [-.174, .033, .035, 0],
        [-.150, .035, .036, 0], [-.103, .047, .046, -.002], [-.060, .054, .051, -.004],
        [-.020, .053, .050, -.003], [.010, .047, .045, 0], [.031, .033, .031, 0], [.043, 0, 0, 0],
      ];
      const sides = 10;
      const skin = new THREE.LatheGeometry(sections.map(([y, radius]) => new THREE.Vector2(radius, y)), sides);
      const vertices = skin.getAttribute('position');
      for (let i = 0; i < vertices.count; i++) {
        const [, thickness, width, forward] = sections[i % sections.length];
        const offset = thickness ? vertices.getZ(i) * width / thickness : 0;
        vertices.setZ(i, offset + forward);
      }
      skin.computeVertexNormals();
      b.custom(skin, W, 0, 0, 0);
      b.sphere(.026, W, 0, -.208, .042, { seg: 8, rings: 5, sx: .77, sy: 1.42, sz: .82, rx: -.55 });
      break;
    }
    case 'legU':
      b.capsule(0.088, THIGH - 0.04, W, 0, -THIGH / 2, 0, { seg: 7, rings: 2 });
      return gradient(b.geometry(), -THIGH, 0, 1, 0.86);
    case 'legL':
      b.capsule(0.074, 0.17, W, 0, -0.115, 0, { seg: 7, rings: 2 });
      break;
    case 'shoe':
      b.slab([[-0.067,-0.053],[-0.043,-0.077],[0.046,-0.077],[0.067,-0.052],[0.079,0.088],
        [0.066,0.145],[0.032,0.17],[-0.034,0.17],[-0.066,0.146],[-0.080,0.089]], 0.024,0xadaba7,0,-0.30,0);
      b.sphere(0.086, W, 0, -0.236, 0.044, { seg: 8, rings: 5, sx: 0.91, sy: 0.76, sz: 1.43, rx: 0.18 });
      break;

    // ---- head and everything on it: measured from the centre of the head ----
    case 'sleepingHead':
    case 'head':
      b.sphere(0.24, W, 0, 0, 0, { seg: 14, rings: 10 });
      b.cyl(0.07, 0.078, 0.11, 0xe8e8e8, 0, -0.28, 0, { seg: 8 });
      b.sphere(0.055, W, -0.232, -0.01, 0, { seg: 6, rings: 4, sx: 0.5 });
      b.sphere(0.055, W, 0.232, -0.01, 0, { seg: 6, rings: 4, sx: 0.5 });
      for (const side of [-1, 1]) {
        if (name === 'sleepingHead') {
          b.box(0.064, 0.013, 0.018, 0x55413b, side * 0.09, 0.012, 0.221, { ry: side * 0.38 });
        } else {
          b.sphere(0.04, 0x1a1a20, side * 0.09, 0.012, 0.208, { seg: 7, rings: 5, sy: 1.22, sz: 0.6, ry: side * 0.38 });
          b.box(0.016, 0.016, 0.01, W, side * 0.08, 0.027, 0.238);
        }
        b.box(0.058, 0.012, 0.016, 0x5a463a, side * 0.092, 0.092, 0.212, { rz: side * 0.1, ry: side * 0.4 });
        b.sphere(0.045, 0xf3a5a5, side * 0.152, -0.058, 0.172, { seg: 6, rings: 3, sz: 0.35, ry: side * 0.7 });
      }
      b.sphere(0.022, 0xe9c9bd, 0, -0.03, 0.238, { seg: 5, rings: 3 });
      b.sphere(0.03, 0x8c3b3b, 0, -0.092, 0.214, { seg: 6, rings: 4, sx: 1.5, sy: 0.42, sz: 0.5 });
      break;
    // Hair is a close cap that every haircut shares, plus whatever the cut adds to it.
    case 'scalp':
      b.dome(0.253, W, 0, 0, 0, 1.62, { seg: 12, rx: -0.5 });
      b.sphere(0.06, W, -0.215, 0.02, 0.045, { seg: 6, rings: 4, sx: 0.5, sy: 1.5 });
      b.sphere(0.06, W, 0.215, 0.02, 0.045, { seg: 6, rings: 4, sx: 0.5, sy: 1.5 });
      return gradient(b.geometry(), -0.15, 0.1, 0.84, 1);
    case 'fringe':
      b.sphere(0.12, W, 0.035, 0.17, 0.135, { seg: 8, sx: 1.45, sy: 0.5, sz: 0.75, rz: -0.18 });
      break;
    case 'bob':
      b.sphere(0.2, W, 0, -0.07, -0.085, { seg: 10, rings: 7, sx: 1.3, sy: 1.22, sz: 0.86 });
      return gradient(b.geometry(), -0.3, 0.05, 0.8, 1);
    case 'tail':
      b.sphere(0.065, W, 0, 0.09, -0.262, { seg: 6 });
      b.sphere(0.078, W, 0, -0.08, -0.33, { seg: 8, sy: 2.3, rx: 0.3 });
      return gradient(b.geometry(), -0.25, 0.1, 0.8, 1);
    case 'bun':
      b.sphere(0.105, W, 0, 0.275, -0.07, { seg: 8 });
      break;
    case 'curls':
      for (const [x, y, z] of [
        [0, 0.215, 0.11], [0, 0.245, -0.05], [0, 0.13, -0.2], [-0.15, 0.185, 0.045], [0.15, 0.185, 0.045],
        [-0.17, 0.15, -0.11], [0.17, 0.15, -0.11], [-0.215, 0.04, -0.06], [0.215, 0.04, -0.06], [0, -0.02, -0.225],
      ]) b.sphere(0.125, W, x, y, z, { seg: 6, rings: 4 });
      return gradient(b.geometry(), -0.15, 0.15, 0.8, 1);
    case 'quiff':
      b.sphere(0.115, W, 0, 0.215, 0.115, { seg: 8, sx: 1.4, sy: 0.85, sz: 0.95, rx: -0.35 });
      b.sphere(0.09, W, 0, 0.245, 0, { seg: 8, sx: 1.5, sy: 0.7, sz: 1.3 });
      break;
    case 'sunhat':
      b.lathe([[0,.04],[.25,.045],[.34,.012],[.37,.025],[.34,.06],[.24,.10],[.20,.23],[.15,.25],[0,.25]], W, 0,.055,0, {seg:16});
      b.cyl(.215,.236,.04,0x8a6954,0,.15,0,{seg:16});
      break;
    case 'swimcap':
      b.dome(.268,W,0,.025,0,1.64,{seg:14});
      b.cyl(.245,.246,.029,0x526974,0,.012,0,{seg:14});
      for (const side of [-1,1]) {
        b.sphere(.076,0xe9eadc,side*.092,.017,.216,{seg:9,rings:5,sy:.73,sz:.62,ry:side*.32});
        b.sphere(.062,0x465e70,side*.092,.019,.237,{seg:9,rings:5,sy:.66,sz:.50,ry:side*.32});
      }
      break;
    case 'cap':
      b.dome(0.262, W, 0, 0.012, 0, 1.5, { seg: 12, rx: -0.12 });
      b.cyl(0.175, 0.175, 0.026, 0xdedede, 0, 0.035, 0.2, { seg: 12, sz: 1.12, rx: 0.14 });
      b.sphere(0.03, 0xdedede, 0, 0.272, -0.03, { seg: 5, rings: 3 });
      break;
    case 'chef':
      toque(b);
      break;
    default:
      return wardrobeGeometry(name);
  }
  return b.geometry();
}

const pup = new THREE.Matrix4();
const leash = new THREE.Vector3();
const upAxis = new THREE.Vector3(0, 1, 0);
const root = new THREE.Matrix4();
const carEuler = new THREE.Euler(0,0,0,'ZXY');
const body = new THREE.Matrix4();
const headM = new THREE.Matrix4();
const joint = new THREE.Matrix4();
const lower = new THREE.Matrix4();
const local = new THREE.Matrix4();
const q = new THREE.Quaternion();
const e = new THREE.Euler();
const p = new THREE.Vector3();
const s = new THREE.Vector3();
const col = new THREE.Color();

/** out = parent x (move, then turn). */
function xform(out: THREE.Matrix4, parent: THREE.Matrix4, px: number, py: number, pz: number, rx: number, ry: number, rz: number) {
  local.compose(p.set(px, py, pz), q.setFromEuler(e.set(rx, ry, rz)), s.set(1, 1, 1));
  return out.multiplyMatrices(parent, local);
}

export interface Pose {
  umbrella?:boolean;
  run?:number;
  /** Walk cycle phase in radians. It keeps running slowly while standing, which drives the idle sway. */
  phase: number;
  /** 0 = standing still, 1 = full stride. */
  stride: number;
  carrying: boolean;
  reach?: number;
  row?: number;
  rowSide?: number;
  wave?: number;
  heldItem?: ItemKind;
  paperParcel?: boolean;
  picnicBag?: boolean;
  picnicSnack?: boolean;
  gymTowel?: boolean;
  mealTray?: boolean;
  groceryBasket?: boolean;
  jogging?: boolean;
  lookAround?: number;
  embrace?: number;
  link?: number;
  dog?: boolean;
  wiping?: boolean;
  curling?: boolean;
  gesture?: 'strum' | 'clap' | 'pour' | 'watch' | 'marshal' | 'inspect';
  sitting: boolean;
  groundSit?: boolean;
  /** Extra squash for a quick "hop" when reacting. */
  hop: number;
  /** Seated on a scooter: leaning forward with both hands on the bars. */
  water?: 'jump' | 'swim' | 'climb';
  carSeat?: 'driver' | 'guest';
  carSlot?:number;
  carSlope?:number;
  riding?: boolean;
  pedal?: number;
  brakeLight?: number;
  wheel?: number;
  steer?: number;
  bank?: number;
  passenger?: boolean;
  forklift?: string;
  forkItem?: 'freight' | 'parcel';
  forkCount?: number;
  /** Flat on the back with the head toward -z (asleep in a bed); `ry` is ignored. */
  lying?: boolean;
  lap?: boolean;
}

export class CharacterRenderer {
  private meshes = new Map<PartName, THREE.InstancedMesh>();

  constructor(private scene: THREE.Scene, private capacity = 128, private material = MAT.instancedVC) {}

  /** A shared batch is created the first time this camera sees a part. Wardrobe portraits only build what they wear. */
  private createBatch(name: PartName) {
    const part = partSpecs.get(name)!;
    const mesh = new THREE.InstancedMesh(partGeometry(name), name === 'bikeLamp' ? bicycleLens : this.material, this.capacity * part.per);
    if (name === 'bikeLamp') {
      const levels = new THREE.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count), 1);
      mesh.geometry.setAttribute('brakeGlow', levels.setUsage(THREE.DynamicDrawUsage));
    }
    mesh.castShadow = part.shadow;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.setColorAt(0, col.set(0xffffff));
    mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage);
    mesh.count = 0;
    this.meshes.set(name, mesh);
    this.scene.add(mesh);
    return mesh;
  }

  recording: Parameters<CharacterRenderer['draw']>[] | null = null;
  private frustum = new THREE.Frustum();
  private viewProjection = new THREE.Matrix4();
  // Includes the head, carried pose and the short shadow a person can cast into the view.
  private bounds = new THREE.Sphere(new THREE.Vector3(), 3.5);
  private cull = false;

  begin(camera?: THREE.Camera) {
    for (const mesh of this.meshes.values()) mesh.count = 0;
    this.cull = !!camera;
    if (camera) {
      camera.updateMatrixWorld();
      this.frustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    }
  }

  private add(name: PartName, color: number, m: THREE.Matrix4, brakeGlow = 0) {
    const mesh = this.meshes.get(name) ?? this.createBatch(name);
    const i = mesh.count;
    if (i >= mesh.instanceMatrix.count) return;
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, col.set(color));
    if (name === 'bikeLamp') {
      const levels = mesh.geometry.getAttribute('brakeGlow');
      levels.setX(i, brakeGlow);
      levels.needsUpdate = true;
    }
    mesh.count = i + 1;
  }

  drawBike(x:number,y:number,z:number,ry:number,sc:number,
    pose:Pick<Pose,'bank'|'brakeLight'|'wheel'|'pedal'|'steer'>,parked=false){
    root.compose(p.set(x, y, z), q.setFromEuler(e.set(0, ry, pose.bank ?? 0)), s.set(sc, sc, sc));
    this.add('bicycle', 0xffffff, root);
    xform(joint, root, 0, REAR_LAMP.y, REAR_LAMP.z, 0, 0, 0);
    joint.scale(s.set(.096, .034, .018));
    this.add('bikeLamp', 0xb32d29, joint, pose.brakeLight);
    const spin = pose.wheel ?? pose.pedal! * 2;
    xform(joint, root, 0, WHEEL_HEIGHT, AXLES[0], spin, 0, 0);
    this.add('bikeWheel', 0xffffff, joint);
    xform(joint, root, 0, 0, STEER_Z, 0, pose.steer ?? 0, 0);
    this.add('bikeFork', 0xffffff, joint);
    xform(lower, joint, 0, FRONT_LAMP.y, FRONT_LAMP.z - STEER_Z, 0, 0, 0);
    if(!parked)aimBicycleLight(lower);
    lower.scale(s.set(.065, .065, .022));
    this.add('bikeLamp', 0xffe8bf, lower);
    xform(lower, joint, 0, WHEEL_HEIGHT, AXLES[1] - STEER_Z, spin, 0, 0);
    this.add('bikeWheel', 0xffffff, lower);
    xform(joint, root, 0, .34, .075, pose.pedal!, 0, 0);
    this.add('bikeCrank', 0xffffff, joint);
  }

  draw(x: number, y: number, z: number, ry: number, look: Look, pose: Pose, rightHand?: THREE.Vector3, leftHand?: THREE.Vector3) {
    this.recording?.push([x, y, z, ry, look, {...pose}]);
    this.bounds.radius = pose.pedal === undefined ? 3.5 : 5.5;
    this.bounds.center.set(x, y + 1, z);
    if (this.cull && !this.frustum.intersectsSphere(this.bounds)) {
      // An edge-of-screen prop can be visible a frame before the figure carrying it.
      rightHand?.set(x, y + .75 * look.scale, z);
      leftHand?.set(x, y + .75 * look.scale, z);
      return;
    }
    const sc = pose.carSeat ? Math.min(look.scale,cabin.scale) : look.scale;
    const st = pose.stride;
    const run=pose.run??0;
    const sw = Math.sin(pose.phase);
    const cw = Math.cos(pose.phase);
    const still = 1 - st;
    // Nobody shares a rhythm: the scale doubles as a per-person offset.
    const own = sc * 61.7;
    const breathe = Math.sin(pose.phase * 0.9 + own);
    const cycling = pose.pedal !== undefined;
    const riding = cycling || !!pose.riding;
    const sitting = pose.sitting || riding || !!pose.passenger || !!pose.carSeat;

    // The body sinks a little at each end of a stride, when both feet are apart.
    // A loaded shopper keeps their upper body level with the tray or basket as they step.
    const strideDip = pose.carrying || pose.mealTray || pose.groceryBasket ? .004 : .007;
    const drop = pose.passenger ? 0 : sitting ? SIT_DROP : -strideDip * st * sw * sw + 0.007 * breathe * still;
    // The feet arrive at the footboard. Move the head to the pillow regardless of the guest's height.
    if(pose.carSeat){
      // Transform seats in the same order as the car, including the ridge incline.
      const slot=pose.carSlot??0;
      root.compose(p.set(x,y,z),q.setFromEuler(carEuler.set(0,ry,pose.carSlope??0)),s.set(1,1,1));
      xform(root,root,slot%2?cabin.side:-cabin.side,cabin.hip-HIP*sc,seatZ(slot),0,0,0);
      root.scale(s.set(sc,sc,sc));
    } else if (pose.lying) root.compose(p.set(x, y + 0.10, z - 1.57 + sc * (HIP + HEAD_Y)), q.setFromEuler(e.set(-Math.PI / 2, 0, 0)), s.set(sc, sc, sc));
    else root.compose(p.set(x, y + (drop + pose.hop * 0.25) * sc, z), q.setFromEuler(e.set(0, ry, pose.passenger ? pose.bank ?? 0 : 0)), s.set(sc, sc * (1 - pose.hop * 0.12), sc));

    if (pose.water === 'swim') {
      // Pivot at the hips, so the feet trail behind while the chin stays above the surface.
      const pitch = .18 + .90 * st;
      root.compose(p.set(x, y + HIP*sc, z), q.setFromEuler(e.set(pitch, ry, .07*sw*st, 'YXZ')), s.set(sc,sc,sc));
      xform(root, root, 0, -HIP, 0, 0, 0, 0);
    }
    if(pose.umbrella)this.add('umbrella',look.shirt,root);
    if (cycling) {
      this.drawBike(x,y,z,ry,sc,pose);
      xform(root, root, 0, SADDLE_LIFT, -0.055, 0, 0, 0);
    }
    if (pose.gymTowel) this.add('gymTowel', 0xffffff, body);
    if (pose.groceryBasket) {
      xform(joint, root, 0, 0.54 - drop, 0.46, 0, 0, 0);
      this.add('groceryBasket', 0xffffff, joint);
    }
    if (pose.mealTray) {
      xform(joint, root, 0, (sitting ? (TRAY_TABLE_Y - y) / sc : 0.74) - drop, sitting ? 0.68 / sc : 0.46, 0, 0, 0);
      this.add('mealTray', 0xffffff, joint);
    }

    // ---- upper body: leans into the walk, shoulders turn against the legs ----
    const reach = pose.reach ?? 0;
    const lean = pose.wiping ? 0.34 : riding ? 0.4 : sitting ? 0.06 : st * (pose.carrying ? 0.03 : 0.11+.1*run) + reach * 0.24;
    const twist = sitting || pose.carrying ? 0 : -sw * 0.075 * st;
    xform(body, root, 0, HIP, 0, lean, twist, 0);
    const cut = look.attire;
    if (!pose.lying) {
      const top = cut === 'security' ? 'overshirt' : cut === 'hoodie' || cut === 'knit' || cut === 'overshirt' || cut === 'cook' ? cut : 'torso';
      this.add(top, look.shirt, body);
      if (cut === 'security') this.add('securityTrim', 0xffffff, body);
      if (cut === 'overshirt') this.add('shirtfront', 0xffefd9, body);
      if (look.apron) {
        const apron = cut === 'utility' ? 'tabard' : cut === 'cashier' || cut === 'cook' ? 'waistApron' : 'apron';
        this.add(apron, look.apron, body);
      }
      if (look.bag && !pose.water && !pose.carSeat) this.add(cut === 'overshirt' ? 'satchel' : 'bag', look.bag, body);
      if (look.hat === 'tie') {
        this.add('front', 0xffffff, body);
        this.add('tie', look.hatColor, body);
      }
    }

    // ---- head: nods with each step, looks around when idle ----
    let glance = Math.sin(pose.phase * 0.23 + own) * 0.4 * still + (pose.lookAround ?? 0);
    let nod = -lean * 0.6 + sw * sw * 0.015 * st;
    if (pose.water) { glance = .16 * sw; nod = pose.water === 'swim' ? -.70*st : -.1; }
    else if (riding) { glance = 0; nod = -0.3; }
    else if (sitting) { glance = Math.sin(pose.phase * 0.31 + own) * 0.22; nod = 0.1 + Math.max(0, Math.sin(pose.phase * 0.7 + own)) * 0.14; }
    xform(headM, body, 0, HEAD_Y + 0.004 * breathe * still, 0, nod, glance - twist * 0.7, 0);
    this.add(pose.lying ? 'sleepingHead' : 'head', look.skin, headM);
    const style = (look.hairStyle ?? SHORT) % HAIR_STYLES;
    const visor = look.hat === 'cap' && cut === 'cashier';
    const hatted = !pose.lying && ((look.hat === 'cap' && !visor) || look.hat === 'beret' || look.hat === 'chef' || look.hat === 'beanie' || look.hat === 'sunhat' || look.hat === 'swimcap');
    if (look.hat !== 'swimcap' || pose.lying) this.add('scalp', look.hair, headM);
    if (style === BOB) this.add('bob', look.hair, headM);
    else if (style === PONYTAIL) this.add('tail', look.hair, headM);
    // Whatever stands up on top of the head does not fit under a hat.
    if (!hatted) this.add(style === BUN ? 'bun' : style === CURLY ? 'curls' : style === QUIFF ? 'quiff' : 'fringe', look.hair, headM);
    if (!hatted && style === BUN) this.add('fringe', look.hair, headM);
    if (pose.lying) return; // The guest has put aside their hat and the duvet covers their body.
    if (look.hat === 'cap') {
      const headwear = visor ? 'visor' : cut === 'utility' ? 'headscarf' : 'cap';
      this.add(headwear, look.hatColor, headM);
    } else if (look.hat === 'beret') this.add('beret', 0xffffff, headM);
    else if (look.hat === 'beanie' || look.hat === 'sunhat' || look.hat === 'swimcap') this.add(look.hat, look.hatColor, headM);
    else if (look.hat === 'chef') this.add('chef', look.hatColor, headM);

    // ---- hips and legs ----
    xform(joint, root, 0, HIP, 0, 0, twist * -0.35, 0);
    this.add('hips', look.skirt ? look.skirt : look.pants, joint);
    if (look.skirt) this.add('skirt', look.skirt, joint);
    const thighColor = look.skirt ? look.skin : look.pants;
    const shinColor = look.skirt || look.shorts ? look.skin : look.pants;
    const shoes = look.shoes ?? 0x2a2a30;
    for (let side = -1; side <= 1; side += 2) {
      let thigh: number;
      let knee: number;
      if (cycling) {
        const phase = pose.pedal! + (side > 0 ? Math.PI : 0);
        const down = HIP + SADDLE_LIFT - (0.34 - Math.sin(phase) * 0.10);
        const forward = 0.13 + Math.cos(phase) * 0.10;
        const bend = Math.acos(Math.min(1, Math.hypot(down, forward) / (2 * THIGH)));
        thigh = -Math.atan2(forward, down) - bend;
        knee = 2 * bend;
      } else if (pose.water) {
        thigh = pose.water === 'swim' ? side * sw * .37 : -.53;
        knee = pose.water === 'swim' ? .25 + .22 * (1-side*cw) : 1.0;
      } else if (pose.passenger) {
        thigh = -1.09;
        knee = 1.74;
      } else if (riding) {
        thigh = -1.3;
        knee = 1.15;
      } else if (pose.groundSit) {
        thigh = -1.34;
        knee = 1.8;
      } else if (sitting) {
        thigh = -1.5;
        knee = 1.42 + Math.sin(pose.phase * 0.5 + own + side) * 0.12;
      } else {
        // The left leg leads while the cycle is in its first half, the right in the second.
        // Keep the support ankle on the ground while the other foot swings.
        const swing=Math.max(0,-side*cw);
        const forward=-side*sw*(.145+.065*run)*st;
        const down=2*THIGH+drop-(.105+.065*run)*swing*swing*st;
        const bend=Math.acos(Math.min(1,Math.hypot(forward,down)/(2*THIGH)));
        thigh=-Math.atan2(forward,down)-bend;
        knee=2*bend;
      }
      xform(joint, root, side * HIP_X, HIP, 0, thigh, pose.groundSit ? side * .62 : 0, pose.groundSit ? side * .32 : 0);
      this.add('legU', thighColor, joint);
      xform(lower, joint, 0, -THIGH, 0, knee, pose.groundSit ? -side * .95 : 0, pose.groundSit ? -side * .90 : 0);
      this.add('legL', shinColor, lower);
      if(!sitting && !pose.water){
        xform(joint,lower,0,-THIGH,0,-thigh-knee,0,0);
        xform(lower,joint,0,THIGH,0,0,0,0);
      }
      this.add('shoe', shoes, lower);
    }

    // ---- arms ----
    for (let side = -1; side <= 1; side += 2) {
      let upper: number;
      let elbow: number;
      let splay: number;
      if (cycling) {
        // Solve the two arm segments to the moving grip in shoulder coordinates.
        const steer = pose.steer ?? 0;
        const gripX = side * .244 * Math.cos(steer) - .082 * Math.sin(steer) - side * SHOULDER_X;
        const gripZ = STEER_Z - side * .244 * Math.sin(steer) - .082 * Math.cos(steer) + .055;
        const gripY = 1.011 - HIP - SADDLE_LIFT;
        const forward = -gripY * Math.sin(lean) + gripZ * Math.cos(lean);
        const up = gripY * Math.cos(lean) + gripZ * Math.sin(lean) - SHOULDER_Y;
        const distance2 = gripX * gripX + forward * forward + up * up;
        const forearm = .218;
        elbow = -Math.acos(THREE.MathUtils.clamp((distance2 - UPPER * UPPER - forearm * forearm) / (2 * UPPER * forearm), -1, 1));
        const armDown = UPPER + forearm * Math.cos(elbow);
        splay = Math.asin(THREE.MathUtils.clamp(gripX / armDown, -1, 1));
        upper = Math.atan2(-forward, -up) - Math.atan2(forearm * Math.sin(elbow), armDown * Math.cos(splay));
      } else if(pose.umbrella && side===1){
        upper=-.19; elbow=-1.48; splay=.05;
      } else if (pose.wave) {
        const raised = side === pose.wave;
        upper = raised ? -2.20 + .045 * sw : -.13;
        elbow = raised ? -.83 - .14 * cw : -.27;
        splay = side * (raised ? .68 + .095 * sw : .10);
      } else if (pose.row !== undefined) {
        const outer = side === pose.rowSide;
        upper = outer ? -1.28 + 1.94 * pose.row : -.56 + .25 * pose.row;
        elbow = outer ? -.28 - 1.15 * pose.row : -.91;
        splay = side * (outer ? -.25 : .12);
      } else if (pose.water === 'swim') {
        const stroke = pose.phase + (side > 0 ? Math.PI : 0);
        upper = -.48 - .25 * sw * side + st * (-.55 - 1.65 * Math.cos(stroke));
        elbow = -.55 - .65 * Math.max(0, Math.sin(stroke)) * st;
        splay = side * (.68 + .28 * Math.sin(stroke));
      } else if (pose.water) {
        const lift = THREE.MathUtils.clamp((y + .75) / .85, 0, 1);
        upper = pose.water === 'jump' ? -2.35 : -1.72 + 1.8 * lift;
        elbow = pose.water === 'jump' ? -.28 : -.45 - .8 * Math.sin(lift*Math.PI);
        splay = side * .32;
      } else if (pose.carSeat) {
        upper = pose.carSeat === 'driver' ? -1.01 : -.30;
        elbow = pose.carSeat === 'driver' ? -.66 : -1.12;
        splay = side * .08;
      } else if (pose.passenger) {
        upper = -0.66;
        elbow = -1.16;
        splay = -side * 0.11;
      } else if (riding) {
        upper = -1.72;
        elbow = -0.2;
        splay = side * 0.04;
      } else if (pose.lap) {
        upper = -.59; elbow = -.85; splay = -side*.18;
      } else if (pose.gesture === 'inspect') {
        upper = side > 0 ? -1.12 - 0.2 * sw : -0.62;
        elbow = side > 0 ? -0.82 - 0.13 * cw : -1.46;
        splay = -side * 0.18;
      } else if (pose.gesture === 'marshal') {
        const lift = .5 + .5 * Math.sin(pose.phase);
        upper = -.85 - .46 * lift; elbow = -.97; splay = side * (.72 + .2 * lift);
      } else if (pose.gesture === 'strum') {
        upper = side > 0 ? -.72 + .20 * sw : -1.08;
        elbow = side > 0 ? -.95 + .33 * sw : -.94;
        splay = side > 0 ? -.23 : -.41;
      } else if (pose.gesture === 'clap') {
        upper = -.88;
        elbow = -1.26;
        splay = -side * (.31 + .46 * cw);
      } else if (pose.gesture === 'pour') {
        upper = side > 0 ? -1.02 - .26 * sw : -.40;
        elbow = side > 0 ? -.76 - .17 * sw : -.64;
        splay = side * .16;
      } else if (pose.gesture === 'watch') {
        upper = -1.16;
        elbow = -1.98;
        splay = -side * .18;
      } else if (pose.curling && sitting) {
        const rep = (1 + side * Math.sin(pose.phase * 1.35)) / 2;
        upper = -0.13 - 0.24 * rep;
        elbow = -0.2 - 1.97 * rep;
        splay = side * 0.17;
      } else if (sitting) {
        // One hand goes to the mouth and back; the other rests on the table.
        const bite = side > 0 ? Math.max(0, Math.sin(pose.phase * 0.7 + own)) : 0;
        upper = -0.75 - 0.35 * bite;
        elbow = -0.75 - 1.25 * bite;
        splay = side * (0.1 - 0.3 * bite);
      } else if (pose.jogging) {
        upper = .38 - side * sw * .78;
        elbow = -1.42;
        splay = side * .14;
      } else if (pose.dog && side > 0) {
        upper = -.21;
        elbow = -.96;
        splay = .16;
      } else if (pose.groceryBasket) {
        upper = -1.05;
        elbow = -1.02;
        splay = -side * 0.06;
      } else if (pose.picnicBag && side < 0) {
        upper = -.13 + .17*sw*st; elbow = -.18; splay = -.32;
      } else if (pose.mealTray || pose.carrying) {
        // Hold a tray from below its side edges; bring the palms in around loose items.
        upper = (pose.mealTray ? -0.69 : -0.75) + 0.022 * sw * st;
        elbow = pose.mealTray ? -0.59 : -0.70;
        splay = side * (pose.mealTray ? 0.30 : -0.20);
      } else {
        const f = side * sw;
        upper = -0.6 * f * st + 0.03 * breathe * still;
        elbow = -(0.16 + 0.3 * st + 0.35 * Math.max(0, f) * st);
        splay = side * (0.17 + 0.02 * breathe * still);
        // A happy hop throws both arms up.
        if (pose.hop > 0) {
          const up = Math.min(1, pose.hop * 1.6);
          upper += (-2.7 - upper) * up;
          elbow += (-0.25 - elbow) * up;
          splay += side * 0.35 * up;
        }
      }
      if (pose.embrace) {
        upper += (-1.33 + side*.23 - upper)*pose.embrace;
        elbow += (-.49 - elbow)*pose.embrace;
        splay += (side*.19 - splay)*pose.embrace;
      } else if (pose.link && side*pose.link > 0) {
        const hold = Math.abs(pose.link);
        upper += (-.05 - upper)*hold;
        elbow += (-.16 - elbow)*hold;
        splay += (side*.51 - splay)*hold;
      }
      if (pose.wiping && side > 0) {
        const sweep = Math.sin(pose.phase * 4);
        upper = -1.05 - 0.28 * sweep;
        elbow = -0.44 + 0.23 * sweep;
        splay = -0.24 + 0.42 * Math.cos(pose.phase * 4);
      }
      if (reach && !sitting) {
        const weight = side > 0 ? reach : reach * 0.78;
        upper += (-1.8 - upper) * weight;
        elbow += (-0.28 - elbow) * weight;
        splay += (-side * 0.35 - splay) * weight;
      }
      xform(joint, body, side * SHOULDER_X, SHOULDER_Y, 0, upper, 0, splay);
      this.add('armU', look.shirt, joint);
      xform(lower, joint, 0, -UPPER, 0, elbow, 0, 0);
      if (look.sleeves) this.add('armL', look.shirt, lower);
      // Turn the forearms under a carried tray and turn the wiping palm onto the cloth.
      let palmTurn = -side * 0.46 * reach;
      if (pose.wiping && side > 0) palmTurn = 1.08;
      else if (pose.mealTray && !sitting) palmTurn = -side * 1.20;
      if (palmTurn) xform(joint, lower, 0, 0, 0, 0, palmTurn, 0);
      this.add('hand', look.skin, palmTurn ? joint : lower);
      if (pose.dog && side > 0) {
        // Counter the walker's vertical bob so the dog's feet meet the pavement.
        const trot = Math.sin(pose.phase * 1.55) * st;
        xform(pup, root, .36, .28 - drop + .035*trot*trot, .92, 0, 0, 0);
        this.add('pup', 0xffffff, pup);
        for (let i = 0; i < 4; i++) {
          const a = i < 2 ? -1 : 1, b = i % 2 ? -1 : 1;
          xform(joint, pup, a*.089, -.054, b*.16, a*b*trot*.59, 0, 0);
          this.add('paw', 0xca8142, joint);
        }
        xform(joint, pup, 0, .04, -.21, 2.22, 0, .54*Math.sin(pose.phase*2));
        this.add('paw', 0xca8142, joint);
        p.set(0, -.211, .014).applyMatrix4(lower);
        leash.set(0, .15, .16).applyMatrix4(pup).sub(p);
        p.addScaledVector(leash, .5);
        s.set(1, leash.length(), 1);
        joint.compose(p, q.setFromUnitVectors(upAxis, leash.normalize()), s);
        this.add('lead', 0x613839, joint);
      }
      if (rightHand && side > 0) rightHand.set(0, -.211, .014).applyMatrix4(lower);
      if (leftHand && side < 0) leftHand.set(0, -.211, .014).applyMatrix4(lower);
      if (pose.curling && sitting) this.add('dumbbell', 0xffffff, lower);
      if (pose.picnicBag && side < 0) {
        p.set(0,-.21,.02).applyMatrix4(lower);
        joint.compose(p,q.setFromEuler(e.set(.08*sw*st,ry,0,'YXZ')),s.setScalar(sc));
        this.add('picnicBag',0xffffff,joint);
      }
      if (pose.picnicSnack && side > 0) {
        xform(joint,lower,0,-.235,.015,.9,0,.16);
        this.add('picnicPastry',0xffffff,joint);
      }
      if (pose.paperParcel && side > 0) this.add('paperParcel', 0xffffff, lower);
      if (pose.wiping && side > 0) this.add('cloth', 0xffffff, lower);
    }
  }

  end() {
    for (const mesh of this.meshes.values()) {
      const n = mesh.count;
      mesh.visible = n > 0;
      if (!n) continue;
      for (const attribute of [mesh.instanceMatrix, mesh.instanceColor!]) {
        attribute.clearUpdateRanges();
        attribute.addUpdateRange(0, n * attribute.itemSize);
        attribute.needsUpdate = true;
      }
    }
  }
}
