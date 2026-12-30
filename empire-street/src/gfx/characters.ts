import {ridgeSlope} from '../config/ridge';
import {pinnedHair,baker,cuts,cutMesh,type Cut} from './atelier';
import {castMaterial,castHead,castLoaded,express,facial,faceIndex,castLook} from './market-cast';
import {fleshMaterial} from './face';
import {FLEX,supple,suppleShadow} from './flex';
import {breathe as beginMinds,feel,senses,settleFoot,time as clockNow,pace as tick,picture,type Mind,type Feeling} from './mood';
import {JOG, kitGait} from '../world/kit-motion';
import {cord,handShape,kitClothMotion,kitGeometry,kitMaterial,kitParts,isKit,type KitPart} from './kit';
import {woodland,woodlandParts,type WoodlandPart} from './woodland';
import {tailoring,drape,limb} from './tailoring';
import {puppetFinish,puppetHead} from './puppet';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {cabin,seatZ,steeringWheel as rim} from './car-seats';
import { picnicBag } from './beach-picnic';
import { itemGeometry } from './items';
import { HANDLE, AXLES, aimBicycleLight, bicycleLens, FRONT_LAMP, REAR_LAMP, bicycleCrank, bicycleFork, bicycleFrame, bicycleWheel, SADDLE_LIFT, STEER_Z, WHEEL_HEIGHT } from './bicycle';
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
  kit?:boolean;
  portrait?:number;
  woodland?:boolean;
  costume?: 'courier'|'varsity'|'bistro'|'midnight'|'rambler';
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
  const identity=pick(look.hairStyle===BOB||look.hairStyle===PONYTAIL||look.hairStyle===BUN?[4,5,6,7]:[0,1,2,3]);
  Object.assign(look,castLook(identity));
  if(identity===1||identity===5)look.hairStyle=CURLY;
  if(identity===3)look.hairStyle=SHORT;
  if (Math.random() < 0.14) { look.hat = 'cap'; look.hatColor = pick(CAPS); }
  if (Math.random() < 0.2) look.bag = pick(BAGS);
  const cut = pick(['plain', 'plain', 'hoodie', 'knit', 'overshirt'] as const);
  if (cut === 'plain') {
    if(!look.shorts&&!look.skirt){look.costume='rambler';look.sleeves=true;}
    return look;
  }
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
  const face = Math.abs(Math.floor(seed)) % 8;
  const hatColor = outfit.hatColor ?? 0xffffff;
  // Floor staff and cooks wear an apron that stands out against the shirt; managers wear a tie instead.
  let apron = 0;
  if (outfit.hat !== 'tie') apron = light(outfit.shirt) ? (light(hatColor) ? 0x3a4250 : hatColor) : 0xfff3df;
  const attire = role === 'cleaner' ? 'utility' : outfit.hat === 'chef' ? 'cook'
    : role === 'server' && outfit.hat === 'cap' ? 'cashier' : undefined;
  if (attire === 'utility') apron = 0xc7d8ad;
  return {
    attire, ...castLook(face),
    shirt: outfit.shirt, pants: outfit.pants, hat: outfit.hat, hatColor, scale: 1,
    hairStyle: [QUIFF,CURLY,SHORT,SHORT,PONYTAIL,CURLY,BUN,BOB][face], sleeves: outfit.hat !== 'cap', shorts: false, skirt: 0,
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
  costume:'rambler',
  skin: 0xf5c49a, hair: 0x4b2e1a, shirt: 0x3d7bf5, pants: 0x2f3542, hat: 'cap', hatColor: 0xffc23d, scale: 1.08,
  hairStyle: SHORT, sleeves: false, shorts: false, skirt: 0, shoes: 0xf4f4f4, apron: 0, bag: 0xff8c42,
};

// ---- proportions (metres, before the look's own scale) ------------------------------------------
const HIP = 0.56;
const HIP_X = 0.1;
const THIGH = 0.26;
const SHOULDER_X = 0.191;
const SHOULDER_Y = 0.354;
const UPPER = 0.22;
const HEAD_Y = 0.71;
/** Chairs are 0.36 high and seated customers stand on a 0.1 step: this puts their hips on the seat. */
export const TRAY_TABLE_Y = 0.836;
/** How high the hips are of somebody sitting cross-legged on a rug. */
const GROUND_HIP = 0.155;
const SIT_DROP = 0.36 + 0.085 - 0.1 - HIP;
/** From the hips down to what they rest on, down to the sole from the ankle, and a seated thigh and shin. */
const SEAT_PAD = 0.085, SOLE = 0.04, SEATED = 0.325;

type PartName =
  | Cut | 'pinnedHair' | 'courierJacket' | 'castHead' | KitPart | WoodlandPart | 'coat'|'wrap'|'boot'|'pinafore'|'pleats' | 'pup' | 'paw' | 'lead' | WardrobePart | 'torso' | 'hips' | 'head' | 'hazelHead' | 'umberHead' | 'sleepingHead' | 'grasp' | 'supportL' | 'supportR' | 'forearm' | 'armU' | 'sleeveU' | 'armL' | 'hand' | 'legU' | 'legL' | 'shoe'
  | 'scalp' | 'fringe' | 'bob' | 'tail' | 'bun' | 'curls' | 'quiff'
  | 'umbrella' | 'sunhat' | 'swimcap' | 'cap' | 'chef' | 'tie' | 'front' | 'apron' | 'skirt' | 'bag' | 'mealTray' | 'groceryBasket' | 'cloth' | 'paperParcel' | 'picnicBag' | 'picnicPastry' | 'gymTowel' | 'dumbbell' | 'bicycle' | 'bikeLamp' | 'bikeFork' | 'bikeWheel' | 'bikePedal' | 'bikeCrank';

const PARTS: { name: PartName; per: number; shadow: boolean }[] = [
  ...cuts.map(name=>({name,per:1,shadow:true})),
  {name:'pinnedHair',per:1,shadow:true},
  {name:'courierJacket',per:1,shadow:true},
  {name:'castHead',per:1,shadow:true},
  ...kitParts.map(name=>({name,per:2,shadow:true})),
  ...woodlandParts.map(name=>({name,per:2,shadow:true})),
  ...(['coat','wrap','boot','pinafore','pleats'] as const).map(name=>({name,per:name==='boot'?2:1,shadow:true})),
  { name:'umbrella',per:1,shadow:true },
  { name: 'bicycle', per: 1, shadow: true }, { name: 'bikeLamp', per: 2, shadow: false }, { name: 'bikeFork', per: 1, shadow: false }, { name:'bikePedal',per:2,shadow:false }, { name: 'bikeCrank', per: 1, shadow: false }, { name: 'bikeWheel', per: 2, shadow: false },
  { name: 'pup', per: 1, shadow: true }, { name: 'paw', per: 5, shadow: false }, { name: 'lead', per: 1, shadow: false },
  { name: 'dumbbell', per: 2, shadow: false },
  { name: 'torso', per: 1, shadow: true }, { name: 'hips', per: 1, shadow: true }, { name: 'head', per: 1, shadow: true }, { name: 'hazelHead', per: 1, shadow: true }, { name: 'umberHead', per: 1, shadow: true },
  { name: 'sunhat', per: 1, shadow: true }, { name: 'swimcap', per: 1, shadow: true },
  { name: 'sleepingHead', per: 1, shadow: true },
  { name:'grasp',per:2,shadow:false }, {name:'supportL',per:1,shadow:false},
  { name:'supportR',per:1,shadow:false }, {name:'forearm',per:2,shadow:false},
  { name: 'armU', per: 2, shadow: true }, { name: 'sleeveU', per: 2, shadow: true }, { name: 'armL', per: 2, shadow: false }, { name: 'hand', per: 2, shadow: false },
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
function isWoodlandPart(name:PartName):name is WoodlandPart{
  return woodlandParts.some(part=>part===name);
}
function isCut(name:PartName):name is Cut {
  return cuts.some(cut=>cut===name);
}
const cutByFace = ['quiff','coils','copperWave','silverSweep','pageBob','halo','pinnedHair','pageBob'] as const;

function partGeometry(name: PartName): THREE.BufferGeometry {
  const b = new Builder();
  if(isCut(name))return cutMesh(name);
  if(name==='pinnedHair')return pinnedHair();
  if(name==='pinafore')return baker();
  if(name==='courierJacket'){
    const jacket=kitGeometry('kitJacket');
    const dye=jacket.getAttribute('color');
    for(let i=0;i<dye.count;i++){
      const r=dye.getX(i);
      if(r>.24&&r>dye.getZ(i)*2)dye.setXYZ(i,r*.18,r*1.04,r*.86);
    }
    return jacket;
  }
  if(name==='castHead')return castHead();
  if(isKit(name))return kitGeometry(name);
  if(isWoodlandPart(name))return woodland(name);
  const W = 0xffffff;
  switch (name) {
    // ---- body: measured from the hip joint ----
    case 'coat':case 'wrap':case 'boot':case 'pleats':return tailoring(name);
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
    case 'bikePedal':
      b.box(.098,.022,.076,0x293137,0,-.011,0,{r:.007});
      b.box(.01,.012,.052,0xefaa43,.046,-.006,0);
      b.box(.01,.012,.052,0xefaa43,-.046,-.006,0);
      break;
    case 'bikeCrank': bicycleCrank(b); break;
    case 'bikeWheel': bicycleWheel(b); break;
    case 'dumbbell':
      handWeight(b.push(0, -0.215, 0.005)); b.pop();
      break;
    case 'torso':
      limb(b,[[-.118,.200,.166],[-.08,.206,.172],[-.055,.213,.177],[.01,.211,.166],[.12,.196,.146],[.22,.205,.151],[.30,.215,.157],[.355,.213,.150],[.395,.203,.137],[.425,.170,.118],[.452,.124,.102],[.478,.084,.084],[.495,.074,.076]],W,.045,20);
      limb(b,[[-.124,.190,.156],[-.121,.205,.171],[-.108,.211,.177],[-.082,.213,.179],[-.073,.212,.178],[-.070,.202,.168]],0xddd5cb,.03,20);
      for(let i=0;i<3;i++)b.sphere(.012,0xffefd9,0,.375-i*.06,.152+.004*i,{seg:9,rings:6,sz:.55});
      b.torus(0.082, 0.022, 0xdcdcdc, 0, 0.487, 0, { rx: Math.PI / 2, seg: 18, rings: 7 });
      return gradient(b.geometry(), -0.07, 0.3, 0.84, 1);
    case 'hips':
      limb(b,[[-.125,0,0],[-.118,.08,.07],[-.095,.15,.115],[-.05,.172,.128],[.01,.172,.130],[.10,.166,.126]],W);
      break;
    case 'skirt':
      b.lathe([[0.3, -0.25], [0.276, -0.19], [0.226, -0.125], [0.18, -0.085], [0.165, 0.04]], W, 0, 0, 0, { seg: 24, sz: 0.82 });
      return gradient(b.geometry(), -0.25, 0.05, 0.86, 1);
    case 'apron':
      b.panel(0.236, 0.34, 2.1, W, 0, -0.14, 0, { seg: 8, sz: 0.76 });
      b.panel(0.238, 0.2, 1.25, W, 0, 0.2, 0, { seg: 6, sz: 0.76 });
      b.cyl(0.228, 0.228, 0.04, 0xcfcfcf, 0, 0.17, 0, { seg: 12, sz: 0.76 });
      for(const u of [-1,1]){
        b.box(.031,.156,.021,0xebdac1,u*.105,.377,.141,{rx:-.48,rz:-u*.15});
        b.sphere(.015,0x644433,u*.108,.34,.171,{seg:7,rings:4});
      }
      b.box(.185,.128,.021,0xdac6ad,0,.01,.188,{r:.009});
      b.box(.19,.018,.024,0xffefd5,0,.069,.19);
      break;
    case 'tie':
      b.push(0,.347,.202,0);
      b.lathe([[0,-.186],[.035,-.157],[.019,.014],[.038,.064],[0,.067]],W,0,0,0,{seg:8,sz:.36});
      b.box(.077,.009,.018,0xfff4cf,0,-.084,.012,{r:.003});
      b.pop();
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
      for(const side of [-1,1]){
        const x=side*.139;
        cord(b,[[x,.183,-.252],[x,.399,-.119],[x,.462,0],[x,.39,.119],[x,.26,.14],[x,.045,.128]],.022,0x885539,.9,10);
        b.box(.053,.047,.022,0xf2ca81,x,.26,.16,{r:.009});
      }
      b.box(0.3, 0.33, 0.15, W, 0, 0.08, -0.225, { r: 0.06 });
      b.box(.255,.135,.056,0xd8cabe,0,.015,-.299,{r:.022});
      b.box(.281,.122,.048,0xfbead5,0,.171,-.297,{r:.021});
      for(const u of [-.086,.086]){
        b.box(.033,.14,.022,0x785448,u,.128,-.326,{r:.006});
        b.box(.043,.026,.025,0xffe6ad,u,.091,-.337);
      }
      b.box(0.045, 0.3, 0.02, 0xb0b0b0, -0.13, 0.17, 0.146, { rx: 0.1 });
      b.box(0.045, 0.3, 0.02, 0xb0b0b0, 0.13, 0.17, 0.146, { rx: 0.1 });
      break;

    // ---- limbs: each hangs down from its joint ----
    case 'armU':
      b.cyl(.071,.069,.032,0xe5d4bf,0,-.214,0,{seg:14});
      b.torus(.071,.005,W,0,-.183,0,{rx:1.49,seg:14,rings:4});
      limb(b,[[-.232,.062,.062],[-.21,.068,.068],[-.189,.064,.064],[-.172,.068,.07],[-.081,.073,.077],[-.025,.079,.081],[.015,.074,.075],[.043,.056,.056],[.062,0,0]],W,.026,12);
      break;
    case 'sleeveU':
      limb(b,[[-.222,.067,.066],[-.172,.068,.070],[-.081,.073,.077],[-.025,.079,.081],[.015,.074,.075],[.043,.056,.056],[.062,0,0]],W,.026,12);
      break;
    case 'armL':
      limb(b,[[-.184,.040,.040],[-.181,.049,.050],[-.172,.052,.053],[-.150,.052,.054],[-.146,.044,.045]],0xd5cbc2,.02,12);
      limb(b,[[-.150,.044,.045],[-.139,.053,.055],[-.115,.057,.059],[-.088,.056,.058],[-.04,.060,.062],[0,.0565,.058],[.012,.054,.055]],W,.026,12);
      break;
    case 'forearm':
      limb(b,[[-.18,.027,.030],[-.13,.034,.036],[-.06,.043,.044],[0,.042,.042],[.035,.038,.038]],W,.026,12);
      break;
    case 'grasp':
      // A hollow grip around the local Z axis. Rotate the same grip onto the wheel rim.
      b.sphere(.04,W,0,.032,-.006,{sx:1.12,sy:.54,sz:1.12});
      for(let i=0;i<4;i++){
        const z=(i-1.5)*.019;
        cord(b,[[.016,.036,z],[.034,.019,z],[.035,-.012,z],[.012,-.032,z],[-.006,-.031,z]],.011,W,.81,6);
      }
      cord(b,[[-.021,.033,-.021],[-.036,.005,-.027],[-.024,-.026,-.015]],.016,W,.76,6);
      break;
    case 'supportL':
    case 'supportR': {
      const side=name==='supportL'?-1:1;
      b.sphere(.044,W,0,-.019,0,{sx:1.14,sy:.53,sz:1.13});
      for(let i=0;i<4;i++){
        const z=(i-1.5)*.019;
        cord(b,[[0,-.021,z],[-side*.047,-.016,z],[-side*(.075+.01*Math.sin(i)),-.009,z]],.011,W,.76,5);
      }
      b.sphere(.011, W,side*.047,.04,.027);
      cord(b,[[side*.022,-.022,.014],[side*.042,.003,.021],[side*.047,.04,.027]],.016,W,.74,6);
      break;
    }
    case 'hand': {
      handShape(b,W,1,false);
      break;
    }
    case 'legU':
      limb(b,[[-.262,.0585,.0635],[-.21,.062,.069],[-.08,.077,.081],[0,.078,.078],[.035,.062,.062],[.05,0,0]],W,.022,12);
      break;
    case 'legL':
      limb(b,[[-.226,.047,.049],[-.216,.053,.055],[-.152,.052,.055],[-.083,.057,.063],[0,.0585,.0635],[.009,.056,.061]],W,.022,12);
      break;
    case 'shoe':
      b.slab([[-0.067,-0.053],[-0.043,-0.077],[0.046,-0.077],[0.067,-0.052],[0.079,0.088],
        [0.066,0.145],[0.032,0.17],[-0.034,0.17],[-0.066,0.146],[-0.080,0.089]], 0.024,0xadaba7,0,-0.30,0);
      drape(b,[[-.288,.069,.119,.045],[-.268,.070,.119,.045],[-.250,.064,.106,.038],[-.236,.055,.082,.02],[-.222,.049,.061,.004],[-.205,.047,.053,-.004],[-.186,.050,.055,-.005],[-.181,.044,.049,-.005]],W);
      b.sphere(.058,0xd9d2c8,0,-.268,.104,{seg:14,rings:8,sx:1.06,sy:.55,sz:1.0});
      b.torus(.050,.006,0xd9d2c8,0,-.186,-.005,{rx:Math.PI/2,seg:16,rings:5});
      for(let j=0;j<4;j++)b.box(.046,.006,.008,0xf4ead2,0,-.214-j*.0085,.058+j*.0165,{rx:.5,rz:j%2?.16:-.16});
      break;

    // ---- head and everything on it: measured from the centre of the head ----
    case 'sleepingHead':
    case 'head':
    case 'hazelHead':
    case 'umberHead': {
      const {face,trim}=puppetHead();
      return mergeGeometries([face,trim])!;
    }
    // Hair is a close cap that every haircut shares, plus whatever the cut adds to it.
    case 'scalp':
      for(let i=0;i<19;i++){
        const a=1.18+i*.218;
        b.push(0,0,0,a);
        cord(b,[[.015,.174,.099],[.036,.101,.208],[.005,.02,.226],[-.026,-.073,.217],
          [-.009,-.13+.03*Math.cos(i*2),.18]],.044,i%3===0?0xd6c4b7:W,.12,7);
        b.pop();
      }
      b.dome(0.25, W, 0, 0, 0, 1.62, { seg: 15, rx: -0.51 });
      b.sphere(0.06, W, -0.215, 0.02, 0.045, { seg: 6, rings: 4, sx: 0.5, sy: 1.5 });
      b.sphere(0.06, W, 0.215, 0.02, 0.045, { seg: 6, rings: 4, sx: 0.5, sy: 1.5 });
      return gradient(b.geometry(), -0.15, 0.1, 0.84, 1);
    case 'fringe':
    case 'quiff':
    case 'curls': {
      // The parting, crown and temples follow the head's curvature.
      const curly=name==='curls', lift=curly?.06:name==='quiff'?.034:0;
      for(let i=-6;i<=6;i++){
        const t=i/6, x=.197*t, h=.257+lift-.091*t*t;
        const z=.232-.093*t*t, bend=curly?.038*Math.sin(i*4):.066;
        const end=.123+.052*Math.sin(2.3*i)-.055*t*t;
        for(let strand=0;strand<2;strand++){
          const k=strand*.032;
          cord(b,[[x*.8,.134,-.16],[x-bend,h+k,-.012],[x,h-.02+k,z*.72],
            [x+bend*.6,.163+k-.061*t*t,z+k],[x+bend+.033*Math.cos(i),end,z+.012]],
            strand?.005:.045, strand?W:i%2?0xb2a59e:0xe1d7cf,.045,8);
        }
      }
      if(curly)for(let i=-5;i<=5;i++){
        const x=.039*i, y=.205-.078*(i/5)**2, z=.219-.069*(i/5)**2;
        cord(b,[[x-.04,y+.053,z-.062],[x+.01,y+.065,z],[x+.039,y+.015,z+.029],
          [x,y-.028,z+.04],[x-.033,y-.003,z+.033],[x-.009,y+.023,z+.031]],
          .029,i%2?W:0xcdb9ab,.15,9);
      }
      if(curly)for(let j=0;j<17;j++){
        b.push(0,0,0,1.06+j*.26);
        cord(b,[[0,.212,.123],[.046,.154,.235],[0,.043,.263],[-.037,-.026,.237],[.033,-.043,.226]],
          .068,j%3?W:0xc4b3ac,.23,7);
        b.pop();
      }
      break;
    }
    case 'bob':
      for(const sign of [-1,1])for(let j=0;j<4;j++)
        b.sphere(.051,j%2?W:0xd9c9c0,sign*(.224-.009*j),-.049,.064-.052*j,{sy:3.4,sz:1.14,rz:-sign*.12,rx:-.22,seg:6,rings:6});
      b.sphere(0.2, W, 0, -0.07, -0.085, { seg: 10, rings: 7, sx: 1.3, sy: 1.22, sz: 0.86 });
      return gradient(b.geometry(), -0.3, 0.05, 0.8, 1);
    case 'tail':
      b.sphere(0.065, W, 0, 0.09, -0.262, { seg: 6 });
      b.sphere(0.078, W, 0, -0.08, -0.33, { seg: 8, sy: 2.3, rx: 0.3 });
      return gradient(b.geometry(), -0.25, 0.1, 0.8, 1);
    case 'bun':
      b.sphere(0.105, W, 0, 0.275, -0.07, { seg: 8 });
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
      b.dome(0.266, W, 0, 0.021, 0, 1.46, { seg: 18, rx: -0.2 });
      b.cyl(0.175, 0.175, 0.026, 0xdedede, 0, 0.096, 0.2, { seg: 18, sz: 1.06, rx: 0.07 });
      b.sphere(0.03, 0xdedede, 0, 0.272, -0.03, { seg: 5, rings: 3 });
      break;
    case 'chef':
      toque(b);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        b.sphere(.087,W,.182*Math.cos(a),.373,.182*Math.sin(a),{sy:1.18,seg:7,rings:5});
      }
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
const bikeEuler=new THREE.Euler(0,0,0,'YXZ');
const gradeRotation=new THREE.Quaternion();
const gradeAxis=new THREE.Vector3(0,0,1);
/** A hilly map tilts bicycles to its own ground. Unset, the original ridge is used. */
export const worldTilt: { /** The height of the ground, for feet to find on slopes, kerbs and steps. */ ground?: (x: number, z: number) => number; at?: (x: number, z: number, ry: number, out: THREE.Quaternion) => THREE.Quaternion } = {};
const roadTilt = (x: number, z: number, ry: number) => worldTilt.at
  ? worldTilt.at(x, z, ry, gradeRotation) : gradeRotation.setFromAxisAngle(gradeAxis, ridgeSlope(x, z));
const hillEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const carEuler = new THREE.Euler(0,0,0,'ZXY');
const body = new THREE.Matrix4();
const headM = new THREE.Matrix4();
const headBack = new THREE.Matrix4(), neckFoot = new THREE.Vector3();
const legPlane = new THREE.Matrix4();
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

export const burgerHold={height:.96,front:.31};
const palm=new THREE.Matrix4(),shoulder=new THREE.Vector3(),wrist=new THREE.Vector3();
const bend=new THREE.Vector3(),axis=new THREE.Vector3(),pole=new THREE.Vector3();
const along=new THREE.Vector3(),crookAt=new THREE.Vector3(),acrossAt=new THREE.Vector3(),basis=new THREE.Matrix4();
/** How far the last arm solved is bent at the elbow, in the sense the limb parts are drawn. */
let crook=0;
// Lay one link of an arm from joint to joint, with the crook of the elbow on the side away from the pole.
function sleeve(matrix:THREE.Matrix4,start:THREE.Vector3,end:THREE.Vector3,length:number,scale:number,w:number,d:number){
  along.subVectors(end,start);
  const stretch=along.length()/length;
  along.normalize();
  crookAt.copy(pole).addScaledVector(along,-pole.dot(along)).normalize().negate();
  along.negate();acrossAt.crossVectors(along,crookAt);
  basis.makeBasis(acrossAt,along,crookAt);
  matrix.compose(start,q.setFromRotationMatrix(basis),s.set(scale*w,stretch,scale*d));
}
// Solve in world space so leaning, steering, banking and individual proportions
// move the elbows without displacing the contact point.
const hipSpot=new THREE.Vector3(),footSpot=new THREE.Vector3(),behind=new THREE.Vector3();
const reachAt=new THREE.Vector3(),fkPole=new THREE.Vector3();
const FORE=.174;
function reachGrip(side:number,scale:number,out?:[number,number,number],inWorld=false){
  axis.subVectors(wrist,shoulder);
  const distance=axis.length();
  axis.normalize();
  if(inWorld)pole.copy(fkPole);else (out?pole.set(...out):pole.set(side*.52,-1,-.32)).transformDirection(root);
  pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  const upper=Math.max(UPPER*scale,distance*.562), fore=Math.max(FORE*scale,distance*.446);
  const mid=(distance*distance+upper*upper-fore*fore)/(2*Math.max(.001,distance));
  bend.copy(shoulder).addScaledVector(axis,mid).addScaledVector(pole,Math.sqrt(Math.max(0,upper*upper-mid*mid)));
  sleeve(joint,shoulder,bend,UPPER,scale,.84,.87);
  sleeve(lower,bend,wrist,FORE,scale,1,1);
  const cos=(upper*upper+fore*fore-distance*distance)/(2*upper*fore);
  crook=-(Math.PI-Math.acos(THREE.MathUtils.clamp(cos,-1,1)));
}
// ---- arms that never jump ----
interface Arm { seen:number;age:number;rate:number;upper:THREE.Quaternion;lower:THREE.Quaternion;offU:THREE.Quaternion;offL:THREE.Quaternion;outU:THREE.Quaternion;outL:THREE.Quaternion;crook:number;offC:number;hand:THREE.Vector3;offH:THREE.Vector3;held:number;was:boolean }
const arms=new WeakMap<Mind,Arm[]>(),bodyQ=new THREE.Quaternion(),unbody=new THREE.Quaternion(),aimU=new THREE.Quaternion(),aimL=new THREE.Quaternion(),slide=new THREE.Quaternion(),STILL=new THREE.Quaternion(),atJoint=new THREE.Vector3(),atLower=new THREE.Vector3(),sizeAt=new THREE.Vector3(),turned=new THREE.Matrix4();
const newArm=():Arm=>({seen:-9,age:9,rate:0,upper:new THREE.Quaternion(),lower:new THREE.Quaternion(),offU:new THREE.Quaternion(),offL:new THREE.Quaternion(),outU:new THREE.Quaternion(),outL:new THREE.Quaternion(),crook:0,offC:0,hand:new THREE.Vector3(),offH:new THREE.Vector3(),held:9,was:false});
/** Swing a part round where it is by a turn measured in the body's own frame. */
const swing=(part:THREE.Matrix4,by:THREE.Quaternion,at:THREE.Vector3)=>{
  slide.copy(bodyQ).multiply(by).multiply(unbody);turned.makeRotationFromQuaternion(slide);
  part.setPosition(0,0,0).premultiply(turned).setPosition(at);
};
/**
 * Whatever makes an arm do something else - a wave, a step, a bite - may change its mind from one picture to the
 * next. The arm itself starts from where it was and glides over; between such changes it follows exactly.
 * With `hold` the hand is on a wheel or a handle and stays there; only where it was is remembered.
 */
function steady(m:Mind,side:number,hold=false){
  let pair=arms.get(m);if(!pair)arms.set(m,pair=[newArm(),newArm()]);
  const a=pair[side<0?0:1],f=picture(),dt=tick();if(a.seen===f)return;
  joint.decompose(atJoint,aimU,sizeAt);lower.decompose(atLower,aimL,sizeAt);body.decompose(sizeAt,bodyQ,along);unbody.copy(bodyQ).invert();
  aimU.premultiply(unbody);aimL.premultiply(unbody);
  if(hold||f-a.seen>2)a.age=9;
  else{
    // An arm in full swing may go on swinging; one that suddenly goes much faster than it did has changed its mind.
    a.age+=dt;const step=Math.max(aimU.angleTo(a.upper),aimL.angleTo(a.lower)),most=Math.min(Math.max(.14,15*dt),a.rate*dt*1.15+.04+130*dt*dt);
    a.rate=Math.min(15,step/Math.max(.001,dt));
    if(step>most){a.rate=0;
      a.offU.copy(aimU).invert().premultiply(a.outU);a.offL.copy(aimL).invert().premultiply(a.outL);a.offC=a.crook-crook;a.age=dt;
      if(a.offU.w<0)a.offU.set(-a.offU.x,-a.offU.y,-a.offU.z,-a.offU.w);if(a.offL.w<0)a.offL.set(-a.offL.x,-a.offL.y,-a.offL.z,-a.offL.w);
    }
  }
  a.seen=f;a.upper.copy(aimU);a.lower.copy(aimL);a.outU.copy(aimU);a.outL.copy(aimL);
  if(a.age<.6){
    const k=(1+13*a.age)*Math.exp(-13*a.age);
    aimU.slerpQuaternions(STILL,a.offU,k);aimL.slerpQuaternions(STILL,a.offL,k);
    atLower.sub(atJoint);swing(joint,aimU,atJoint);
    atLower.applyMatrix4(turned).add(atJoint);swing(lower,aimL,atLower);
    a.outU.premultiply(aimU);a.outL.premultiply(aimL);crook+=a.offC*k;
  }
  a.crook=crook;a.was=hold;
  body.decompose(sizeAt,bodyQ,along);a.hand.set(0,-FORE,0).applyMatrix4(lower).sub(sizeAt).applyQuaternion(unbody);
}
/** A hand on its way to a wheel, a handle or a tray: it comes from where it was, and takes the palm along. */
function fetch(m:Mind,side:number){
  const a=arms.get(m)?.[side<0?0:1],f=picture();if(!a||a.seen===f)return;
  body.decompose(sizeAt,bodyQ,along);
  if(f-a.seen>2)a.held=9;
  else if(!a.was){a.offH.copy(a.hand).applyQuaternion(bodyQ).add(sizeAt).sub(wrist);a.held=a.offH.length()<.9?0:9;a.offH.applyQuaternion(unbody.copy(bodyQ).invert());}
  a.held+=tick();if(a.held>.6)return;
  along.copy(a.offH).applyQuaternion(bodyQ).multiplyScalar((1+13*a.held)*Math.exp(-13*a.held));wrist.add(along);
  sizeAt.setFromMatrixPosition(palm).add(along);palm.setPosition(sizeAt);
}
/** Where a hand goes that has nothing better to do, measured from the hips: right, up and forward, and which way the elbow points. */
interface Rest { x:number;y:number;z:number;k:number;ex:number;ey:number;ez:number }
const rests:Rest[]=[0,1].map(()=>({x:0,y:0,z:0,k:0,ex:0,ey:-1,ez:-.5}));
function rest(side:number,x:number,y:number,z:number,k:number,ex:number,ey:number,ez:number){Object.assign(rests[side<0?0:1],{x:side*x,y,z,k,ex:side*ex,ey,ez});}

// ---- parts that bend ----
const bending=new Map<string,number>();
for(const n of ['armU','sleeveU','legU','kitUpper','kitThigh'])bending.set(n,FLEX.upper);
for(const n of ['armL','forearm','legL','kitLower','kitShin'])bending.set(n,FLEX.lower);
for(const n of ['hand','kitPalm'])bending.set(n,FLEX.hand);
for(const n of ['kitLocks','bob','tail','pinnedHair','capTail','capWaves','pleats','skirt',...cutByFace])bending.set(n,FLEX.hang);
const flexible=(name:string)=>bending.get(name)??0;
const pliable=new Map<THREE.Material,THREE.Material>();
const FOLDED=new Set(['felt','weave','check']);
function pliant(base:THREE.Material){let m=pliable.get(base);if(!m)pliable.set(base,m=supple(base,FOLDED.has(base.customProgramCacheKey())));return m;}
let bentShadow:THREE.Material|undefined;

export interface Pose {
  /** Part way into or out of a seat: 0 on their feet, 1 sitting. The leg nearer the way in goes first, on `side`. */
  sitIn?:{k:number;side:number;over?:number};
  /** Hands holding something at a point in the world, by side: a door handle, the edge of a door. */
  grip?:{side:number;x:number;y:number;z:number;k:number;/** How the fist lies, when it is not round something upright. */tilt?:number;yaw?:number;/** Which way the elbow points, seen from the body, when it does not hang down. */elbow?:[number,number,number]}[];
  umbrella?:boolean;
  run?:number;
  bagSwing?:number;
  turnLean?:number;
  strapGrip?:number;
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
  /** How high the seat is above the floor that `y` gives: the hips rest on it and the feet on the floor. 0 is an edge the legs hang over. */
  seat?: number;
  /** Lying back in a deckchair, legs along it. */
  recline?: boolean;
  groundSit?: boolean;
  /** Extra squash for a quick "hop" when reacting. */
  hop: number;
  /** Seated on a scooter: leaning forward with both hands on the bars. */
  water?: 'jump' | 'swim' | 'climb';
  carSeat?: 'driver' | 'guest';
  carSlot?:number;
  carSlope?:number;
  /** Nose-up angle on a hilly map; `carSlope` is then the roll. */
  carPitch?: number;
  wheelAngle?:number;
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
  /** Sitting with nothing to do: the hands lie on the thighs. */
  settled?: boolean;
  /** A feeling that comes from what is happening to them, and how strong it is. Without one, people have their own. */
  mood?: Feeling; moodK?: number;
  /** Speaking, from 0 to 1, or listening to somebody who is. */
  talk?: number; listen?: boolean;
  /** Something or somebody they are looking at. */
  lookAt?: { x: number; y: number; z: number };
}

/** Shapes made before there was anybody to wear them; the first cast to be prepared takes them. */
const sewn = new Map<PartName, THREE.BufferGeometry>();
export function* sewParts(): Generator<void> { for (const { name } of PARTS) if (!isWoodlandPart(name)) { sewn.set(name, partGeometry(name)); yield; } }

export class CharacterRenderer {
  private meshes = new Map<PartName, THREE.InstancedMesh>();

  constructor(private scene: THREE.Scene, private capacity = 128, private material = MAT.instancedVC) {}

  /** Shapes built ahead of time; each is handed over to its batch when somebody first wears it. */
  private ready = new Map<PartName, THREE.BufferGeometry>();

  /** Builds every shape people wear while the world loads: a detailed head of hair takes a tenth of a second, which would show as a stutter on the street. */
  prepare() {
    for (const { name } of PARTS) if (!isWoodlandPart(name) && !this.meshes.has(name)) { this.ready.set(name, sewn.get(name) ?? partGeometry(name)); sewn.delete(name); }
  }

  /** A shared batch is created the first time this camera sees a part. Wardrobe portraits only build what they wear. */
  private createBatch(name: PartName) {
    const part = partSpecs.get(name)!;
    const face=['head','hazelHead','umberHead','sleepingHead'].includes(name);
    const fabric=['courierJacket','wildHair','wildCoat','wildPack','wildSleeve','wildCuff','wrap','coat','pleats','pinafore','torso','hips','knit','overshirt','hoodie','bag','cap','armU','sleeveU','armL','legU','legL','apron','skirt','beanie'].includes(name);
    const trousers=name==='legU'||name==='legL'||name==='hips',bends=flexible(name);
    const plain=name==='castHead'?castMaterial():isKit(name)&&name!=='kitPalm'?kitMaterial(name):this.material===MAT.instancedVC && (face||fabric)?(face?puppetFinish(name):trousers?kitMaterial('kitThigh'):kitMaterial('kitJacket','weave')):this.material===MAT.instancedVC&&(name==='hand'||name==='forearm'||name==='grasp'||name==='supportL'||name==='supportR'||name==='kitPalm')?fleshMaterial():this.material;
    const finish=bends?pliant(plain):plain;
    const shape = this.ready.get(name) ?? partGeometry(name);
    this.ready.delete(name);
    const mesh = new THREE.InstancedMesh(shape, name === 'bikeLamp' ? bicycleLens : finish, this.capacity * part.per);
    if(name==='castHead'||name==='kitSkin')facial(mesh,this.capacity*part.per,name==='castHead');
    if(bends){
      mesh.geometry.setAttribute('flex',new THREE.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4).setUsage(THREE.DynamicDrawUsage));
      if(part.shadow)mesh.customDepthMaterial=bentShadow??=suppleShadow();
    }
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

  private blinkTime=0;
  private eye=new THREE.Vector3();
  begin(camera?: THREE.Camera, dt?: number) {
    this.blinkTime=performance.now()*.001;
    if(this.capacity>4)beginMinds(dt);
    for (const mesh of this.meshes.values()) mesh.count = 0;
    if(this.material===MAT.instancedVC)castMaterial();
    this.cull = !!camera;
    if (camera) {
      camera.updateMatrixWorld();
      this.eye.setFromMatrixPosition(camera.matrixWorld);
      this.frustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    }
  }

  private add(name: PartName, color: number, m: THREE.Matrix4, brakeGlow = 0, bendBy = 0, joinAt = 0, across = 1) {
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
    const kind = flexible(name);
    if (kind) (mesh.geometry.attributes.flex as THREE.InstancedBufferAttribute).setXYZW(i, bendBy, joinAt, across, kind);
    mesh.count = i + 1;
  }

  drawBike(x:number,y:number,z:number,ry:number,sc:number,
    pose:Pick<Pose,'bank'|'brakeLight'|'wheel'|'pedal'|'steer'>,parked=false){
    // Orient the entire rig in road space, including the pedals and rider.
    // The world grade comes before heading and local steering lean.
    q.setFromEuler(bikeEuler.set(0,ry,pose.bank??0));
    q.premultiply(roadTilt(x,z,ry));
    root.compose(p.set(x,y,z),q,s.set(sc,sc,sc));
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
    for(const side of [-1,1]){
      xform(lower,joint,side*.12,0,-side*.1,-pose.pedal!,0,0);
      this.add('bikePedal',0xffffff,lower);
    }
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
    const run=pose.jogging?JOG:pose.run??0;
    const kit=!!look.kit,portrait=this.capacity<=4;
    const seated=pose.sitting||pose.pedal!==undefined||!!pose.riding||!!pose.passenger||!!pose.carSeat;
    const freeHands=!seated&&!pose.water&&!pose.lying&&!pose.carrying&&!pose.mealTray&&!pose.groceryBasket&&!pose.wiping&&!pose.gesture&&!pose.umbrella&&!pose.picnicBag&&!pose.curling&&!pose.wave&&!pose.dog&&!pose.reach&&!pose.paperParcel&&!pose.heldItem&&!pose.embrace&&!pose.link&&!pose.picnicSnack&&!rightHand&&!leftHand;
    const distance=this.cull?this.eye.distanceTo(this.bounds.center):0,far=distance>26;
    const m=feel(look,x,y,z,pose.carSeat?0:ry,{mood:pose.mood??(pose.wiping||pose.gesture==='inspect'||pose.gesture==='pour'?'concentration':pose.gesture==='strum'||pose.gesture==='clap'?'happiness':pose.water==='jump'?'excitement':undefined),
      moodK:pose.moodK??(pose.mood?1:.6),talk:pose.talk,listen:pose.listen,lookAt:pose.lookAt,stride:pose.stride,run,hop:pose.hop,wave:pose.wave,sitting:seated,lying:pose.lying,phase:pose.phase,umbrella:pose.umbrella,
      idle:freeHands&&pose.stride<.05&&!pose.jogging,still:portrait,far});
    // Feet shuffle round when somebody turns where they stand.
    const steps=seated||pose.water?0:m.shuffle;
    const st = seated?pose.stride:Math.max(m.stride,steps);
    const phase=pose.phase+(seated||pose.water?0:m.phase);
    const sw = Math.sin(phase);
    const cw = Math.cos(phase);
    const still = 1 - st;
    // Nobody shares a rhythm: the scale doubles as a per-person offset.
    const own = sc * 61.7;
    const breathe = m.breath;
    const cycling = pose.pedal !== undefined;
    const riding = cycling || !!pose.riding;
    const sitting = pose.sitting || riding || !!pose.passenger || !!pose.carSeat;

    // The body sinks a little at each end of a stride, when both feet are apart.
    // A loaded shopper keeps their upper body level with the tray or basket as they step.
    const gait=!sitting&&!pose.sitIn&&!pose.water&&!pose.lying&&!pose.groundSit?kitGait(phase,st,run,m.rest):undefined;
    // On a slope or a kerb each foot finds its own ground, and the hips come down with the lower one.
    let liftL=0,liftR=0,sink=0,grade=0;
    if(gait&&!portrait&&worldTilt.ground&&distance<18&&pose.hop<.02){
      const under=worldTilt.ground(x,z),sn=Math.sin(ry),cs=Math.cos(ry);
      if(Math.abs(under-y)<.05){
        const rise=(side:number)=>{const f=gait.foot(side);return (worldTilt.ground!(x+(f.x*cs+f.z*sn)*sc,z+(f.z*cs-f.x*sn)*sc)-under)/sc;};
        liftL=settleFoot(m,-1,rise(-1));liftR=settleFoot(m,1,rise(1));
        const ahead=worldTilt.ground(x+sn*.2,z+cs*.2)-worldTilt.ground(x-sn*.2,z-cs*.2);
        grade=Math.abs(ahead)<.14?Math.atan2(ahead,.4):0;
      }else{liftL=settleFoot(m,-1,0);liftR=settleFoot(m,1,0);}
      sink=Math.min(0,liftL,liftR);liftL-=sink;liftR-=sink;
    }
    const strideDip = pose.carrying || pose.mealTray || pose.groceryBasket ? .004 : .007;
    const perched = pose.sitting && pose.seat !== undefined && !riding && !pose.passenger && !pose.carSeat && !pose.groundSit;
    const drop = pose.groundSit ? GROUND_HIP - HIP : gait || pose.sitIn ? 0 : pose.passenger ? 0 : perched ? pose.seat! / sc + SEAT_PAD - HIP : sitting ? SIT_DROP : -strideDip * st * sw * sw + 0.007 * breathe * still;
    // The feet arrive at the footboard. Move the head to the pillow regardless of the guest's height.
    if(pose.carSeat){
      // Transform seats in the same order as the car, including the ridge incline.
      const slot=pose.carSlot??0;
      root.compose(p.set(x,y,z),q.setFromEuler(pose.carPitch===undefined?carEuler.set(0,ry,pose.carSlope??0):hillEuler.set(-pose.carPitch,ry,pose.carSlope??0)),s.set(1,1,1));
      xform(root,root,slot%2?cabin.side:-cabin.side,cabin.hip-HIP*sc,seatZ(slot),0,0,0);
      root.scale(s.set(sc,sc,sc));
    } else if (pose.lying) root.compose(p.set(x, y + 0.10, z - 1.57 + sc * (HIP + HEAD_Y)), q.setFromEuler(e.set(-Math.PI / 2, 0, 0)), s.set(sc, sc, sc));
    else root.compose(p.set(x, y + (drop + sink + pose.hop * 0.25) * sc, z), q.setFromEuler(e.set(0, ry, pose.passenger ? pose.bank ?? 0 : 0)), s.set(sc, sc * (1 - pose.hop * 0.12), sc));

    if(pose.passenger){
      q.setFromEuler(bikeEuler.set(0,ry,pose.bank??0));
      q.premultiply(roadTilt(x,z,ry));
      root.compose(p.set(x,y,z),q,s.set(sc,sc,sc));
    }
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
    m.bent+=((pose.wiping?1:0)-m.bent)*(portrait?1:1-Math.exp(-6*tick()));
    const upright = pose.sitIn ? .2*Math.sin(Math.PI*pose.sitIn.k)-.098*pose.sitIn.k+.3*Math.sin(Math.PI*(pose.sitIn.over??0)) : cycling ? .19 : riding ? 0.4 : pose.carSeat ? -.098 : pose.recline ? -.72 : sitting ? 0.06 : st * (pose.carrying ? -.05 : .035+.065*run) + reach * 0.24 + (m.push*.07+m.slump*.055)*(gait?1:0) + (m.habit==='stretch'?-.10*m.habitK:0);
    const lean = upright+(.34-upright)*m.bent;
    const twist = sitting || pose.carrying ? 0 : gait?gait.swing*(.16+.06*run)*m.pace-.14*still*m.rest:-sw * 0.075 * st;
    // Keep the shorter rig when a seat, pool or bed dictates the contact plane.
    const wild=!!look.woodland;
    const dressed=wild&&!pose.lying&&!pose.water&&!pose.carSeat;
    const rise=gait?gait.height-HIP:sitting||pose.water||pose.lying||pose.groundSit?0:(kit?.21:wild?.133:.075)*(1-(pose.sitIn?.k??0));
    const roll=gait?(pose.turnLean??THREE.MathUtils.clamp(-m.turning*st*(.016+.03*run),-.14,.14))+gait.sway*.95-.098*still*m.rest:0;
    xform(body,root,gait?.sway??0,HIP+rise,0,lean,twist,roll);
    const cut = look.attire;
    const costume=look.costume==='rambler'&&(look.apron||look.skirt||look.shorts||cut)?undefined:look.costume;
    const identity=faceIndex(look);
    const width=kit?.736:identity===3?.91:identity===2?.85:costume==='bistro'||costume==='midnight'?.74:costume==='varsity'?.9:.81;
    const slim=kit?1:Math.min(1,width+.1);
    const chest=1+.013*m.breath,build=identity===3?1.05:1;
    body.scale(s.set(width*(1+.004*m.breath),1,.86*chest*build));
    if(kit){
      this.add('kitJacket',0xffffff,body);
      if(!pose.water&&!pose.carSeat&&!pose.lying){
        const angle=gait?pose.bagSwing??0:0;
        xform(joint,body,0,.41*(1-Math.cos(angle)),-.41*Math.sin(angle),angle,0,0);
        this.add('kitBag',0xffffff,joint);
      }
      this.add('kitCollar',0xffffff,body);
      kitClothMotion.value.set(pose.phase*1.9, gait?st:0);
      const trail=gait?st*(.26+.42*run+.081*Math.sin(2*pose.phase-.8)):0;
      xform(joint,body,.063,.475,-.117,trail,(gait?.sway??0)*6,0);
      xform(joint,joint,-.063,-.475,.117,0,0,0);
      this.add('kitScarf',0xffffff,joint);
    }else if(dressed){
      this.add('wildCoat',0xffffff,body);
      if(look.bag)this.add('wildPack',0xffffff,body);
    }else if (!pose.lying) {
      const top = cut === 'security' ? 'overshirt' : cut === 'hoodie' || cut === 'knit' || cut === 'overshirt' || cut === 'cook' ? cut : 'torso';
      const coat=!sitting&&(costume==='rambler'||costume==='varsity'||costume==='midnight'&&!look.skirt);
      if(costume==='courier')this.add('courierJacket',0xffffff,body);
      else if(sitting&&!coat){
        // A jumper rucks up on the seat rather than hanging down through it.
        xform(joint,body,0,.045,0,0,0,0);joint.scale(s.set(1,.909,1));this.add(top,look.shirt,joint);
      }else this.add(coat?'coat':top, look.shirt, body);
      if(costume&&!pose.water&&!pose.carSeat&&costume!=='bistro'&&costume!=='midnight')
        this.add('wrap',costume==='courier'?0xffb93c:costume==='varsity'?0x25455c:0xb83325,body);
      if (cut === 'security') this.add('securityTrim', 0xffffff, body);
      if (cut === 'overshirt') this.add('shirtfront', 0xffefd9, body);
      if (look.apron) {
        const apron = cut === 'utility' ? 'tabard' : cut === 'cashier' || cut === 'cook' ? 'waistApron' : 'apron';
        if(costume==='bistro'&&!sitting)this.add('pinafore',0xffffff,body);
        else this.add(apron,look.apron,body);
      }
      if (look.bag && !pose.water && !pose.carSeat) this.add(cut === 'overshirt' ? 'satchel' : 'bag', look.bag, body);
      if (look.hat === 'tie') {
        this.add('front', 0xffffff, body);
        this.add('tie', look.hatColor, body);
      }
    }

    body.scale(s.set(1/(width*(1+.004*m.breath)),1,1/(.86*chest*build)));
    // ---- head: nods with each step, looks around when idle ----
    // Hair, hems and scarves follow a little late and swing on when the body stops.
    const airy=senses.wind*(.5+.5*Math.sin(clockNow()*2.1+x*.7+z*.4));
    const swayX=THREE.MathUtils.clamp(-m.turning*.016,-.06,.06)+.012*st*Math.sin(phase-.5)+.03*airy*Math.sin(ry+1), trailZ=-(.030+.075*run)*st-m.push*.07+.014*st*(1+run)*Math.sin(2*phase-.9)-.03*airy*Math.cos(ry+1);
    let glance = m.yaw + (pose.lookAround ?? 0) + (portrait&&kit?.19:0);
    let nod = -lean * .72 + m.down + .018*st*Math.sin(2*phase-.6);
    if (pose.water) { glance = .16 * sw + m.yaw*.3; nod = pose.water === 'swim' ? -.70*st : -.1; }
    else if (riding) { glance = m.yaw*.55; nod = -0.3; }
    else if (pose.carSeat) { glance = m.yaw*.7; nod = .1+m.down*.6; }
    else if (sitting) nod = .05 + m.down + (pose.gesture||pose.settled||pose.lap||pose.recline ? 0 : Math.max(0, Math.sin(pose.phase * 0.7 + own)) * 0.12);
    if(m.habit==='note'&&freeHands)nod+=.30*m.habitK*still;
    if(m.habit==='stretch')nod-=.22*m.habitK;
    xform(headM, body, 0, HEAD_Y - (kit?.044:.022) + .003 * breathe * still - .012*Math.max(0,m.slump), .022*Math.max(0,m.slump), nod, glance - twist * 0.7, m.tilt+(gait?.05*still*m.rest*(freeHands?1:.5)-roll*.66:0));
    headM.scale(s.set(.77,.83,.8));
    const expression=((look.hairStyle??0)+look.hair)%3;
    const blink=this.capacity>1&&(this.blinkTime+own+look.hair%13+look.shirt%17)%4.37<.114;
    if(kit){
      headM.scale(s.set(.75/.77,.716/.83,.75/.8));
      const batch=this.meshes.get('kitSkin')??this.createBatch('kitSkin');
      if(pose.lying)m.lid=1;
      if(batch.count<this.capacity)express(batch,batch.count,m);
      this.add('kitSkin',0xffffff,headM);
      xform(joint,headM,0,0,0,gait?st*.024*Math.sin(pose.phase*2-.8):0,0,0);
      this.add('kitLocks',0xffffff,joint,0,swayX,.0,trailZ);
    }else if(wild&&!castLoaded()){
      headM.scale(s.set(1.09,1.12,1.05));
      this.add(pose.lying||blink?'wildSleep':'wildFace',0xffffff,headM);
      this.add('wildHair',0xffffff,headM);
      if(look.hairStyle===BOB)this.add('wildBraid',0xffffff,headM);
    }else{
    if(castLoaded()&&this.material===MAT.instancedVC){
      const scale=identity===3?.89:identity===2?.86:.79;
      headM.scale(s.set(scale*.94,.78,.76));
      const batch=this.meshes.get('castHead')??this.createBatch('castHead');
      if(batch.count<this.capacity){
        if(pose.lying)m.lid=1;
        // Where the foot of the neck belongs, seen from the head: straight down the middle of the collar.
        neckFoot.set(0,HEAD_Y-.022-.513*.78,.016).applyMatrix4(body).applyMatrix4(headBack.copy(headM).invert());
        neckFoot.y+=.513;neckFoot.z+=.008;
        express(batch,batch.count,m,identity,neckFoot);
        this.add('castHead',look.skin,headM);
      }
    }else this.add(pose.lying||blink?'sleepingHead':expression===1?'hazelHead':expression===2?'umberHead':'head', look.skin, headM);
    const style = (look.hairStyle ?? SHORT) % HAIR_STYLES;
    const visor = look.hat === 'cap' && cut === 'cashier';
    const hatted = !pose.lying && ((look.hat === 'cap' && !visor) || look.hat === 'beret' || look.hat === 'chef' || look.hat === 'beanie' || look.hat === 'sunhat' || look.hat === 'swimcap');
    if (look.portrait!==undefined && look.hat!=='swimcap' && !pose.lying){
      const hairPart=hatted?(style===PONYTAIL?'capTail':'capWaves'):cutByFace[identity];
      if(hairPart==='capTail'){
        xform(joint,headM,0,0,0,.055*st*sw,.09*st*cw,0);
        this.add(hairPart,0xffffff,joint,0,swayX,-.03,trailZ);
      }else if(hairPart==='quiff'){
        this.add('scalp',look.hair,headM);
        this.add('quiff',look.hair,headM,0,swayX,-.03,trailZ);
      }else this.add(hairPart,0xffffff,headM,0,swayX,-.03,trailZ);
    }
    else {
      if (look.hat !== 'swimcap' || pose.lying) this.add('scalp', look.hair, headM);
      if (style === BOB || identity===5 && style===CURLY) this.add('bob', look.hair, headM,0,swayX,-.03,trailZ);
      else if (style === PONYTAIL) this.add('tail', look.hair, headM,0,swayX,-.03,trailZ);
      // Whatever stands up on top of the head does not fit under a hat.
      if (!hatted) this.add(style === BUN ? 'bun' : style === CURLY ? 'curls' : style === QUIFF ? 'quiff' : 'fringe', look.hair, headM);
      if (!hatted && style === BUN) this.add('fringe', look.hair, headM);
    }
    if (pose.lying) return; // The guest has put aside their hat and the duvet covers their body.
    if (look.hat === 'cap') {
      const headwear = visor ? 'visor' : cut === 'utility' ? 'headscarf' : 'cap';
      this.add(headwear, look.hatColor, headM);
    } else if (look.hat === 'beret') this.add('beret', 0xffffff, headM);
    else if (look.hat === 'beanie' || look.hat === 'sunhat' || look.hat === 'swimcap') this.add(look.hat, look.hatColor, headM);
    else if (look.hat === 'chef') this.add('chef', look.hatColor, headM);

    }
    // ---- hips and legs ----
    xform(joint, root, gait?.sway??0, HIP+rise, 0, 0, gait?-.42*Math.asin(THREE.MathUtils.clamp(gait.foot(1).hip/.0655,-.9,.9)):twist * -0.35, gait?-gait.sway*1.2:0);
    joint.scale(s.set(width,1,.86));
    this.add(kit?'kitHip':'hips', kit?0xffffff:look.skirt ? look.skirt : look.pants, joint);
    if (look.skirt && !sitting && !pose.groundSit) this.add('pleats', look.skirt, joint,0,swayX*1.6+.03*st*sw,.05,trailZ*1.3);
    const thighColor = look.skirt ? sitting || pose.groundSit ? look.skirt : look.skin : look.pants;
    const shinColor = look.skirt || look.shorts ? look.skin : look.pants;
    const shoes = look.shoes ?? 0x2a2a30;
    for (let side = -1; side <= 1; side += 2) {
      if(gait){
        const lift=side<0?liftL:liftR,leg=gait.foot(side,lift);
        const length=leg.extension;
        const x=side*.0655*slim+gait.sway;
        const pitch=leg.thigh+leg.knee;
        // Scale each link in its own frame. Scaling a parent before bending
        // its child shears the shin and stretches the shoe on every step.
        xform(legPlane,root,x,gait.height,leg.hip,0,0,leg.tilt);
        xform(joint,legPlane,0,0,0,leg.thigh,0,0);
        joint.scale(s.set(slim,length/THIGH,1));
        this.add(kit?'kitThigh':'legU',kit?0xffffff:thighColor,joint,0,leg.knee,-THIGH,length/THIGH);
        xform(lower,legPlane,0,-length*Math.cos(leg.thigh),-length*Math.sin(leg.thigh),pitch,0,0);
        lower.scale(s.set(slim,length/THIGH,1));
        this.add(kit?'kitShin':'legL',kit?0xffffff:shinColor,lower,0,leg.knee,0,length/THIGH);
        xform(legPlane,root,leg.x,leg.y,leg.z,0,leg.yaw,0);
        const tread=leg.pitch-grade;xform(joint,legPlane,0,.26*Math.cos(tread),.26*Math.sin(tread),tread,0,0);
        this.add(kit||costume?'kitBoot':'shoe',kit||costume?0xffffff:shoes,joint);
        continue;
      }
      let thigh: number, spread=0;
      let knee: number;
      if (cycling) {
        const phase = pose.pedal! + (side > 0 ? Math.PI : 0);
        const down = HIP + SADDLE_LIFT - (.391 - Math.sin(phase) * 0.10);
        const forward = .077 + Math.cos(phase) * 0.10;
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
        // Cross-legged: the knees out to the sides and low, one shin tucked behind the other, feet on their edges.
        const by=HIP-GROUND_HIP,shift=.012*Math.sin(pose.phase*.5+own+side);
        const hipAt=hipSpot.set(side*HIP_X*(kit?.655:.83),HIP,0),kneeAt=p.set(side*.235,by+.118+shift,.165),footAt=footSpot.set(-side*.035,by+.074,side>0?.285:.185);
        const t=along.subVectors(kneeAt,hipAt),long=t.length()/THIGH;t.normalize();
        const f=crookAt.subVectors(footAt,kneeAt),low=f.length()/THIGH;f.normalize();
        const fold=Math.acos(THREE.MathUtils.clamp(t.dot(f),-1,1)),hinge=acrossAt.crossVectors(t,f).normalize();
        basis.makeBasis(hinge,t.negate(),behind.crossVectors(hinge,t));
        basis.setPosition(hipAt);joint.multiplyMatrices(root,basis);joint.scale(s.set(1,long,1));
        this.add(kit?'kitThigh':'legU',kit?0xffffff:thighColor,joint,0,fold,-THIGH,long);
        basis.makeBasis(hinge,f.negate(),behind.crossVectors(hinge,f));
        basis.setPosition(kneeAt);lower.multiplyMatrices(root,basis);joint.copy(lower).scale(s.set(1,low,1));
        this.add(kit?'kitShin':'legL',kit?0xffffff:shinColor,joint,0,fold,0,low);
        xform(lower,lower,0,THIGH*(1-low),0,0,0,0);
        this.add(kit||costume?'kitBoot':'shoe',kit||costume?0xffffff:shoes,lower);
        continue;
      } else if (pose.sitIn) {
        // One foot in, down onto the seat, then the other foot after it.
        const lead=side===pose.sitIn.side,k=THREE.MathUtils.smoothstep(pose.sitIn.k,lead?0:.42,lead?.6:1),lift=Math.sin(k*Math.PI);
        thigh=THREE.MathUtils.lerp(-.02,-1.5,k)-.42*lift;
        knee=THREE.MathUtils.lerp(.04,1.42,k)+.62*lift;
        if(pose.sitIn.over){
          // Across the middle of the car: the near leg over first, then the other drawn after it.
          const o=pose.sitIn.over,go=THREE.MathUtils.clamp(lead?o/.56:(o-.44)/.56,0,1),up=Math.sin(go*Math.PI);
          thigh-=.34*up; knee+=.3*up; spread=side*.42*Math.sin(o*Math.PI);
        }
      } else if (perched) {
        const hip = side * HIP_X * (kit ? .655 : .83), floor = -drop + SOLE;
        // Thighs level enough to clear the front of the seat, shins down to the floor.
        const hangs = pose.seat! < .12, fall = hangs ? .02 : THREE.MathUtils.clamp(HIP - floor - SEATED, -.13, .07);
        const thighs = pose.recline ? -1.62 : -Math.acos(fall / SEATED), reachY = HIP - SEATED * Math.cos(thighs), reachZ = -SEATED * Math.sin(thighs);
        const sway = Math.sin(pose.phase * 0.5 + own + side), shinTilt = pose.recline ? -1.5 : hangs ? .12 * sway : side * .07 - .03;
        const shin = pose.recline || hangs ? SEATED : Math.max(.16, (reachY - floor) / Math.cos(shinTilt));
        xform(legPlane, root, hip, HIP, 0, 0, side * .09, 0);
        xform(joint, legPlane, 0, 0, 0, thighs, 0, 0); joint.scale(s.set(1, SEATED / THIGH, 1));
        this.add(kit ? 'kitThigh' : 'legU', kit ? 0xffffff : thighColor, joint, 0, shinTilt - thighs, -THIGH, SEATED / THIGH);
        xform(lower, legPlane, 0, reachY - HIP, reachZ, shinTilt, 0, 0); lower.scale(s.set(1, shin / THIGH, 1));
        this.add(kit ? 'kitShin' : 'legL', kit ? 0xffffff : shinColor, lower, 0, shinTilt - thighs, 0, shin / THIGH);
        // The shoe hangs from the ankle at its own size.
        xform(lower, legPlane, 0, reachY - HIP - shin * Math.cos(shinTilt), reachZ - shin * Math.sin(shinTilt), pose.recline ? -1.2 : hangs ? shinTilt + .12 : 0, 0, 0);
        xform(lower, lower, 0, THIGH, 0, 0, 0, 0);
        this.add(kit || costume ? 'kitBoot' : 'shoe', kit || costume ? 0xffffff : shoes, lower);
        continue;
      } else if (sitting) {
        thigh = -1.5;
        knee = 1.42 + Math.sin(pose.phase * 0.5 + own + side) * 0.12;
      } else {
        // The left leg leads while the cycle is in its first half, the right in the second.
        // Keep the support ankle on the ground while the other foot swings.
        const swing=Math.max(0,-side*cw);
        const forward=-side*sw*(.145+.065*run)*st+(freeHands?side*.042*still:0);
        const down=2*THIGH+drop-(.105+.065*run)*swing*swing*st;
        const bend=Math.acos(Math.min(1,Math.hypot(forward,down)/(2*THIGH)));
        thigh=-Math.atan2(forward,down)-bend;
        knee=2*bend;
      }
      xform(joint, root, cycling?side*.12:side*HIP_X*(kit?.655:.83), HIP+rise, 0, thigh, freeHands&&!pose.sitIn?side*.15*still:spread, freeHands?side*.039*still:0);
      joint.scale(s.set(1,1+rise/HIP,1));
      if(sitting&&look.skirt)joint.scale(s.set(1.16,1,1.12));
      this.add(kit?'kitThigh':'legU', kit?0xffffff:thighColor, joint,0,knee,-THIGH,1+rise/HIP);
      if(sitting&&look.skirt)joint.scale(s.set(1/1.16,1,1/1.12));
      xform(lower, joint, 0, -THIGH, 0, knee, 0, 0);
      this.add(kit?'kitShin':'legL', kit?0xffffff:shinColor, lower,0,knee,0,1+rise/HIP);
      if((cycling||!sitting) && !pose.water && !pose.sitIn){
        xform(joint,lower,0,-THIGH,0,-thigh-knee,0,0);
        xform(lower,joint,0,THIGH,0,0,0,0);
      }
      this.add(kit||costume?'kitBoot':'shoe', costume?0xffffff:shoes, lower);
    }

    const grip=kit&&freeHands?THREE.MathUtils.smoothstep(pose.strapGrip??1-run,0,1):0;
    // ---- arms ----
    for (let side = -1; side <= 1; side += 2) {
      let upper: number;
      let elbow: number;
      let splay: number;
      const driving=pose.carSeat==='driver';
      const burger=pose.carrying&&pose.heldItem==='burger'&&!sitting&&!pose.groceryBasket&&!pose.mealTray;
      const grab=!cycling&&!driving?pose.grip?.find(g=>g.side===side&&g.k>.01):undefined;
      if(cycling||driving||burger||grab){
        shoulder.set(side*SHOULDER_X*width,SHOULDER_Y,.022).applyMatrix4(body);
        if(cycling){
          xform(palm,root,0,HANDLE.y-SADDLE_LIFT,STEER_Z+.055,0,pose.steer??0,0);
          xform(palm,palm,side*HANDLE.x,0,HANDLE.z-STEER_Z-HANDLE.length/2,0,0,0);
          wrist.set(0,.024,-.038).applyMatrix4(palm);
        }else if(driving){
          xform(palm,root,0,HIP+(rim.y-cabin.hip)/sc,(rim.z-seatZ(0))/sc,rim.tilt,0,pose.wheelAngle??0);
          xform(palm,palm,side*rim.radius/sc,0,0,-Math.PI/2,0,0);
          palm.scale(s.setScalar(1/sc));
          wrist.set(0,.035,-.024).applyMatrix4(palm);
        }else if(grab){
          // From where the arm hangs to the handle, no farther than it can stretch.
          wrist.set(side*(SHOULDER_X*width+.045),SHOULDER_Y-.36,.06).applyMatrix4(body).lerp(reachAt.set(grab.x,grab.y,grab.z),grab.k);
          const far=wrist.distanceTo(shoulder),most=.44*sc;
          if(far>most)wrist.sub(shoulder).multiplyScalar(most/far).add(shoulder);
          palm.compose(wrist,q.setFromEuler(e.set((grab.tilt??-1.35)*grab.k,ry+(grab.yaw??0),0,'YXZ')),s.setScalar(sc));xform(palm,palm,0,-.035,.024,0,0,0);
        }else{
          palm.compose(p.set(x,y,z),q.setFromEuler(e.set(0,ry,0)),s.setScalar(sc));
          xform(palm,palm,side*.068/sc,burgerHold.height,burgerHold.front,0,0,0);
          wrist.set(side*.019,-.02,-.034).applyMatrix4(palm);
        }
        fetch(m,side);
        reachGrip(side,sc,grab?.elbow);
        steady(m,side,true);
        const skin=kit?0xd58f65:dressed?0xf0a77f:look.skin;
        this.add(kit?'kitUpper':dressed?'wildSleeve':look.sleeves?'sleeveU':'armU',kit||dressed?0xffffff:look.shirt,joint,0,crook,-UPPER,1.15);
        this.add(kit?'kitLower':dressed?'wildCuff':look.sleeves?'armL':'forearm',kit||dressed?0xffffff:look.sleeves?look.shirt:skin,lower,0,crook);
        if((!burger||grab)&&side<0)xform(palm,palm,0,0,0,0,Math.PI,0);
        this.add(burger&&!grab?(side<0?'supportL':'supportR'):'grasp',skin,palm);
        (side>0?rightHand:leftHand)?.setFromMatrixPosition(palm);
        continue;
      }
      if(pose.umbrella && side===1){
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
        // Rest hands just inside the knees instead of reaching for the dashboard.
        upper = -.11;
        elbow = -1.21;
        splay = -side*.22;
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
        const f = gait?-side*Math.cos(phase-.32):side*sw;
        upper = (wild?.12*still:0)-0.6 * f * st + 0.03 * breathe * still;
        elbow = -((wild?.41:.16) + 0.3 * st + 0.35 * Math.max(0, f) * st);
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
      if(freeHands&&gait){
        const swing=side*Math.cos(phase-.32-.13*run)*st*m.pace,late=side*Math.cos(phase-.75-.13*run)*st*m.pace;
        const hold=side===-1?grip:0;
        upper=THREE.MathUtils.lerp(.055+.24*run*st+swing*(.40+.38*run)-.06*m.slump,-.47+.028*sw*st,hold);
        elbow=THREE.MathUtils.lerp(-.20-.05*m.curl-1.12*run*st-(.24+.2*run)*Math.max(0,-late),-2.45+.026*sw*st,hold);
        splay=side*THREE.MathUtils.lerp(.115+(kit&&side<0?.185:0)+.012*m.breath-.05*m.rest*side*still,.18,hold);
      }
      if (reach && !sitting) {
        const weight = side > 0 ? reach : reach * 0.78;
        upper += (-1.8 - upper) * weight;
        elbow += (-0.28 - elbow) * weight;
        splay += (-side * 0.35 - splay) * weight;
      }
      const lift=(m.shrug*.026+.004*m.breath-m.slump*.012)*(sitting?.6:1),forward=.024*Math.max(0,m.slump);
      xform(joint, body, side * SHOULDER_X * width, SHOULDER_Y+lift, forward, upper, 0, splay);
      xform(lower, joint, 0, -UPPER, 0, elbow, 0, side===-1?.62*grip:0);
      crook=elbow;
      // Hands that are free to go somewhere: to a hip or a chin, or drawing shapes in the air while their owner speaks.
      const idle=rests[side<0?0:1];idle.k=0;
      if(!far&&!portrait&&(freeHands||(sitting||pose.groundSit)&&!(pose.groundSit&&pose.reach)&&!pose.carSeat&&!riding&&!pose.passenger&&!pose.gesture&&!pose.lap&&!pose.curling&&!pose.mealTray&&!rightHand&&!leftHand&&!pose.recline)&&(!kit||side>0||pose.groundSit||pose.settled||m.habit==='stretch')){
        const h=m.habitK*(sitting||pose.groundSit?0:still),t=clockNow(),o=m.seed*40;
        if(pose.groundSit&&pose.picnicSnack&&side>0){const bite=THREE.MathUtils.smoothstep(Math.sin(t*.62+o),.35,.85);rest(side,.15-.115*bite,.105+.265*bite,.235-.02*bite,1,1,-.55,-.2);}
        else if(pose.groundSit)rest(side,.175+.008*Math.sin(t*.7+o),.035,.215,1,1,-.25,-.55);
        else if(pose.settled)rest(side,.095+.01*Math.sin(t*.5+o+side),.075,.21+.05*(side>0?m.seed-.5:.5-m.seed),1,1,-.2,-.55);
        if(m.talking>.06){
          const beat=t*2.3+o,amount=.5+.5*Math.sin(t*.55+o+side*1.3);
          rest(side,.13+.07*Math.sin(beat+side*.8),.17+.09*Math.sin(beat*1.37+side)*amount,.235+.05*Math.cos(beat*.9),m.talking*THREE.MathUtils.smoothstep(amount,.25,.7)*(side>0?1:.85),.5,-1,-.45);
        }else if(h>.01){
          if(m.habit==='chin')side===(m.seed>.5?1:-1)?rest(side,.070,.385+.006*Math.sin(t*1.7),.205,h,.35,-1,.25):rest(side,-.045,.135,.185,h,.9,-.6,-.2);
          else if(m.habit==='hip'){if(side===(m.seed>.45?1:-1)||m.seed>.8)rest(side,.185,.055,.035,h,1,-.1,-.62);}
          else if(m.habit==='neck'){if(side>0)rest(side,.115,.475+.012*Math.sin(t*5),-.075,h,1,.25,.45);}
          else if(m.habit==='clasp')rest(side,.036,.035+.004*Math.sin(t*2+o),.20+side*.012,h,1,-.45,-.35);
          else if(m.habit==='stretch')rest(side,.225,.69,.03,h,1,.2,-.2);
          else if(m.habit==='cuff')side<0?rest(side,.035,.165,.225,h,.8,-.8,-.2):rest(side,-.005,.175+.012*Math.sin(t*6),.262,h,.7,-.8,-.1);
          else if(m.habit==='note'&&side>0)rest(side,.075,.345,.235,h,.5,-1,-.1);
        }
      }
      let fist=grip>.5&&side<0?1:kit&&side>0&&freeHands?.62:pose.carrying||pose.mealTray?.25:pose.wiping?.15:pose.wave?.05:m.curl+.35*run;
      if(idle.k>.01){
        const h=THREE.MathUtils.smoothstep(idle.k,0,1);
        shoulder.setFromMatrixPosition(joint);
        wrist.set(0,-FORE,0).applyMatrix4(lower);bend.setFromMatrixPosition(lower);
        fkPole.subVectors(bend,shoulder);along.subVectors(wrist,shoulder).normalize();fkPole.addScaledVector(along,-fkPole.dot(along)).normalize();
        along.set(idle.ex,idle.ey,idle.ez).transformDirection(body);fkPole.lerp(along,h).normalize();
        reachAt.set(idle.x,idle.y,idle.z).applyMatrix4(body);
        // The hand travels in a curve, out from the body and in again.
        along.set(side*.05,0,.07).transformDirection(body);wrist.lerp(reachAt,h).addScaledVector(along,(.07+.8*Math.max(0,idle.y-.3))*Math.sin(Math.PI*h)*sc);
        reachGrip(side,sc,undefined,true);
        joint.scale(s.set(1/.84,1,1/.87));
        fist+=((m.habit==='hip'?.5:m.habit==='chin'?.55:m.habit==='clasp'?.5:m.talking>.06?.16+.2*Math.sin(clockNow()*3+side):.3)-fist)*h;
      }
      steady(m,side);
      joint.scale(s.set(.84,1,.87));
      this.add(kit?'kitUpper':dressed?'wildSleeve':look.sleeves?'sleeveU':'armU',kit||dressed?0xffffff:look.shirt,joint,0,crook,-UPPER,1.15);
      if(kit)this.add('kitLower',0xffffff,lower,0,crook);
      else if(dressed)this.add('wildCuff',0xffffff,lower);
      else if (look.sleeves) this.add('armL', look.shirt, lower,0,crook);
      else this.add('forearm', look.skin, lower,0,crook);
      // Turn the forearms under a carried tray and turn the wiping palm onto the cloth.
      let palmTurn = -side * 0.46 * reach;
      if (pose.wiping && side > 0) palmTurn = 1.08;
      else if (pose.mealTray && !sitting) palmTurn = -side * 1.20;
      if (palmTurn) xform(joint, lower, 0, 0, 0, 0, palmTurn, 0);
      this.add(kit?'kitPalm':dressed?'wildHand':'hand',kit||dressed?0xffffff:look.skin, palmTurn ? joint : lower,0,fist,-.212,-side);
      if(kit&&freeHands&&side>0)
        {
          xform(joint,lower,0,-.255,0,.07+.21*st*Math.cos(phase-.68),.18,.13+.07*sw);
          xform(joint,joint,0,.255,0,0,0,0);
          this.add('kitNote',0xffffff,joint);
        }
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
      const { flex, play, lips, who, marks, bend } = mesh.geometry.attributes as Record<string, THREE.InstancedBufferAttribute>;
      for (const attribute of [mesh.instanceMatrix, mesh.instanceColor!, flex, play, lips, who, marks, bend]) {
        if (!attribute) continue;
        attribute.clearUpdateRanges();
        attribute.addUpdateRange(0, n * attribute.itemSize);
        attribute.needsUpdate = true;
      }
    }
  }
}
