import {ridgeSlope} from '../config/ridge';
import { offHead } from './people/pack';
import {pinnedHair,baker,cuts,cutMesh,type Cut} from './atelier';
import {castMaterial,castHead,castLoaded,express,facial,faceIndex,castLook} from './market-cast';
import {fleshMaterial} from './face';
import {FLEX,supple,suppleShadow} from './flex';
import {breathe as beginMinds,feel,senses,settleFoot,time as clockNow,pace as tick,picture,type Mind,type Feeling} from './mood';
import {JOG, kitGait} from '../world/kit-motion';
import {ANKLE,BUILD,LEG,rig,curled,round,type Grip} from './people/rig';
import {act,BAR,DEEDS,HANDHOLD,LEASH,seatedDeed,lyingBack,WHEEL,type Deed,type DeedName,type Held} from './people/deeds';
import {isProp,prop,PROPS,type PropName} from './people/props';
import {Crowd,type Mood as Mien} from './people/crowd';
import {fetchPeople,makePieces,peopleReady} from './people/pack';
import {dress,type Outfit} from './people/wardrobe';
import {cord,handShape,kitClothMotion,kitGeometry,kitMaterial,kitParts,isKit,type KitPart} from './kit';
import {woodland,woodlandParts,type WoodlandPart} from './woodland';
import {tailoring,drape,limb} from './tailoring';
import {puppetFinish,puppetHead} from './puppet';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {openSeats,type Seats} from './car-seats';
import { picnicBag } from './beach-picnic';
import { itemGeometry } from './items';
import { HANDLE, AXLES, aimBicycleLight, bicycleLens, FRONT_LAMP, REAR_LAMP, bicycleCrank, bicycleFork, bicycleFrame, bicycleWheel, SADDLE_LIFT, STEER_Z, WHEEL_HEIGHT } from './bicycle';
import { handWeight } from './iron-tide';
import * as THREE from 'three';
import type { Hug } from '../world/together';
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

function anyLook(): Look {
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

/** Tops for anyone whose own would have been the colour of their skin: from a few steps away that looks like no top at all. */
const CLEAR_OF_SKIN = [0x5a857c, 0x647e95, 0x9585a6];
const nearSkin = (shirt: number, skin: number) => Math.hypot(...[16, 8, 0].map(k => (shirt >> k & 255) - (skin >> k & 255))) < 60;
export function randomLook(): Look {
  const look = anyLook(); if (nearSkin(look.shirt, look.skin)) { const same = look.skirt === look.shirt; look.shirt = pick(CLEAR_OF_SKIN); if (same) look.skirt = look.shirt; }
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
/** Where a person's shoulders are from the middle of the hips, and how high their hips are when they stand (at scale 1, in metres). */
const SHOULDER = {x:.163, y:.473, z:-.011}, STAND = .903;
/** Chairs are 0.36 high and seated customers stand on a 0.1 step: this puts their hips on the seat. */
export const TRAY_TABLE_Y = 0.836;
/** How high the hips are of somebody sitting cross-legged on a rug. */
const GROUND_HIP = 0.155;
const SIT_DROP = 0.36 + 0.085 - 0.1 - HIP;
/** From the hips down to what they rest on, down to the sole from the ankle, and a seated thigh and shin. */
const SEAT_PAD = 0.085, SOLE = 0.04, SEATED = 0.325;

type PartName =
  | PropName | Cut | 'pinnedHair' | 'courierJacket' | 'castHead' | KitPart | WoodlandPart | 'coat'|'wrap'|'boot'|'pinafore'|'pleats' | 'pup' | 'paw' | 'lead' | WardrobePart | 'torso' | 'hips' | 'head' | 'hazelHead' | 'umberHead' | 'sleepingHead' | 'grasp' | 'supportL' | 'supportR' | 'forearm' | 'armU' | 'sleeveU' | 'armL' | 'hand' | 'legU' | 'legL' | 'shoe'
  | 'scalp' | 'fringe' | 'bob' | 'tail' | 'bun' | 'curls' | 'quiff'
  | 'umbrella' | 'broom' | 'sunhat' | 'swimcap' | 'cap' | 'chef' | 'tie' | 'front' | 'apron' | 'skirt' | 'bag' | 'mealTray' | 'groceryBasket' | 'cloth' | 'paperParcel' | 'picnicBag' | 'picnicPastry' | 'gymTowel' | 'dumbbell' | 'bicycle' | 'bikeLamp' | 'bikeFork' | 'bikeWheel' | 'bikePedal' | 'bikeCrank';

/** Held things big enough to be seen from across the street and to throw a shadow. */
const LARGE=new Set<PropName>(['guitarBody','peel','rake','hoe','rod','oar','barbell','cloths','newspaper','roundTray','wand','flag','wateringCan']);
const PARTS: { name: PartName; per: number; shadow: boolean }[] = [
  ...cuts.map(name=>({name,per:1,shadow:true})),
  ...PROPS.map(name=>({name,per:name==='wand'||name==='weight'?2:1,shadow:LARGE.has(name)})),
  {name:'pinnedHair',per:1,shadow:true},
  {name:'courierJacket',per:1,shadow:true},
  {name:'castHead',per:1,shadow:true},
  ...kitParts.map(name=>({name,per:2,shadow:true})),
  ...woodlandParts.map(name=>({name,per:2,shadow:true})),
  ...(['coat','wrap','boot','pinafore','pleats'] as const).map(name=>({name,per:name==='boot'?2:1,shadow:true})),
  { name:'umbrella',per:1,shadow:true }, { name:'broom',per:1,shadow:true },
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
  if(isProp(name)){prop(name,b);return b.geometry();}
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
      // Measured from the hand, along the pole: eight panels with an inside of their own, a wooden grip and a hook.
      b.cyl(.0085,.0085,1.14,0x3a3f4a,0,.03,0,{seg:6});
      b.lathe([[.012,1.212],[.20,1.186],[.41,1.106],[.57,1.006],[.665,.905],[.655,.901],[.56,.992],[.40,1.092],[.19,1.172],[.010,1.198]],0xffffff,0,0,0,{seg:8});
      for(let i=0;i<8;i++){const a=i*Math.PI/4;b.sphere(.013,0x3a3f4a,.665*Math.sin(a),.903,.665*Math.cos(a),{seg:5,rings:3});}
      b.cyl(.004,.011,.075,0x3a3f4a,0,1.205,0,{seg:6});
      b.cyl(.0155,.0175,.19,0x9a6238,0,-.115,0,{seg:8});
      for(let i=0;i<5;i++){const a=i*.62+.31;b.cyl(.0165,.0165,.034,0x9a6238,0,-.132-.036*Math.sin(a),.036-.036*Math.cos(a),{seg:7,rx:Math.PI/2-a+Math.PI/2});}
      break;
    case 'broom':
      // Measured from the tip of the bristles, along the handle.
      b.cyl(.0135,.0135,1.17,0xc08a52,0,.22,0,{seg:7});
      b.cyl(.017,.034,.10,0x8a4f3a,0,.17,0,{seg:8});
      b.box(.075,.16,.29,0xd9ac5c,0,.02,0,{r:.022});
      b.box(.083,.022,.27,0x8a4f3a,0,.135,0,{r:.009});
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
      // Folded once and lying flat under the palm of the right-hand side.
      b.box(0.022, 0.2, 0.165, 0x75d6cd, -0.05, -0.335, 0.02, { r: 0.01 });
      b.box(0.018, 0.155, 0.15, 0x9be6de, -0.036, -0.325, 0.012, { r: 0.008 });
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
/** The chest and shoulders where the simple figure has them: what people hold, carry and lean on is placed by it. */
const ghost = new THREE.Matrix4(), hips = new THREE.Matrix4(), thighAt = new THREE.Matrix4(), rootAt = new THREE.Vector3();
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

/** Where the lowest thing somebody of size 1 carries rests on their hands: how high, and how far ahead. */
const BURGER={up:1.0,front:.33},ON_TRAY={up:.93,front:.43},ON_PALMS={up:.93,front:.38},ON_LAP={up:.68,front:.46},NOTHING={up:0,front:0},BASKET=.535,IN_BASKET={up:BASKET+.20,front:.40};
/** The size of a serving tray in the city, against the one of the original street. */
export const SERVING=.84,ON_SERVING={up:.93,front:.375};
export function heldAt(by:{sitting?:boolean;mealTray?:boolean|number;groceryBasket?:boolean},kind?:string):{up:number;front:number}{
  return by.groceryBasket?IN_BASKET:by.sitting?ON_LAP:by.mealTray?by.mealTray===true?ON_TRAY:ON_SERVING:kind==='burger'?BURGER:ON_PALMS;
}
/** Both hands on it: the grip beside the middle of the thing and above where it rests, which way the fingers and the thumb point, and how far the hand closes. */
type Hold={at:readonly[number,number,number];along:readonly[number,number,number];thumb:readonly[number,number,number];fist:number|Grip};
const HOLDS={
  burger:{at:[.082,.012,.0],along:[-.42,-.10,.90],thumb:[.62,.72,.30],fist:.30},
  tray:{at:[.235,-.074,-.15],along:[-.10,.03,.99],thumb:[.98,.16,.10],fist:0},
  serving:{at:[.232,-.062,-.055],along:[-.12,.03,.99],thumb:[.98,.16,.12],fist:0},
  goods:{at:[.105,-.006,-.02],along:[-.30,.06,.95],thumb:[.90,.32,.28],fist:.08},
  basket:{at:[.118,-.20+.413,0],along:[-.05,-.62,.78],thumb:[-1,0,0],fist:round(12)},
  umbrella:{at:[.205,1.03,.27],along:[-.62,-.05,.78],thumb:[-.150,1.12,-.225],fist:.95},
} as const satisfies Record<string,Hold>;
/** Work that moves: the cloth over a table, the broom over the pavement. Filled in as the arms are posed. */
const BROOM=round(12);
/** A flat hand laid on a back, the thumb beside the fingers. */
const LAID:Grip=[.10,.20,.07,.17,.13,.22,98,-14,68];
const WORK={at:[0,0,0] as [number,number,number],along:[0,0,1] as [number,number,number],thumb:[0,1,0] as [number,number,number],fist:0 as number|Grip};
/** The broom from its bristles to the end of its handle, now, for somebody of size 1. */
const broomTip=new THREE.Vector3(),broomEnd=new THREE.Vector3();
function wipe(t:number){
  WORK.at[0]=.105+.165*Math.cos(t*4);WORK.at[1]=.822;WORK.at[2]=.47+.07*Math.sin(t*4);WORK.along[0]=-.30;WORK.along[1]=-.10;WORK.along[2]=.95;WORK.thumb[0]=-.95;WORK.thumb[1]=0;WORK.thumb[2]=-.30;WORK.fist=.06;return WORK;
}
function broomNow(t:number){
  // A long stroke to one side, and back through the air.
  const u=t*.62%1,stroke=u<.58?-Math.cos(Math.PI*u/.58):Math.cos(Math.PI*(u-.58)/.42),back=u<.58?0:Math.sin(Math.PI*(u-.58)/.42);
  broomTip.set(.10-.27*stroke,.004+.055*back,.62-.05*stroke*stroke);broomEnd.set(-.115+.05*stroke,1.36,.175);
}
function sweepHold(side:number){
  const k=side<0?.875:.60;fingers.subVectors(broomEnd,broomTip).normalize();
  WORK.at[0]=side*(broomTip.x+(broomEnd.x-broomTip.x)*k);WORK.at[1]=broomTip.y+(broomEnd.y-broomTip.y)*k;WORK.at[2]=broomTip.z+(broomEnd.z-broomTip.z)*k;
  WORK.along[0]=-.55;WORK.along[1]=0;WORK.along[2]=.83;WORK.thumb[0]=side*fingers.x;WORK.thumb[1]=fingers.y;WORK.thumb[2]=fingers.z;WORK.fist=BROOM;return WORK;
}
/** An arm stretched out to put something down or to take it from a shelf. */
const STRETCH={at:[.105,1.27,.57],along:[-.15,.05,.99],thumb:[.55,.80,.05]} as const,fingers=new THREE.Vector3(),thumbs=new THREE.Vector3(),sideways=new THREE.Vector3();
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
  a.crook=crook;
}
type Triple=[number,number,number];
const gripAt:Triple=[0,0,0],elbowAt:Triple=[0,0,0],overAt:Triple=[0,0,0];
const flat=(o:Triple,a:THREE.Vector3)=>{o[0]=a.x;o[1]=a.y;o[2]=a.z;return o;};
interface Travel { seen:number;age:number;rate:number;at:THREE.Vector3;off:THREE.Vector3;out:THREE.Vector3;run:THREE.Vector3;pace:THREE.Vector3;turned:boolean;
  /** The same for how the hand is turned, and for its grip. */
  turnAge:number;turnRate:number;turn:THREE.Quaternion;turnOff:THREE.Quaternion;turnOut:THREE.Quaternion;gripAge:number;grip:number[];gripOff:number[];gripOut:number[];bend:Way;face:Way;
  /** The way the arm and its elbow pointed in the last picture, and whether the elbow is still on its way round. */
  arm:THREE.Vector3;elbow:THREE.Vector3;behind:boolean }
/** A direction that may be asked to change at once, and comes round instead: about the arm itself when it has to turn right over. */
interface Way { age:number;rate:number;at:THREE.Vector3;off:THREE.Quaternion;out:THREE.Vector3 }
const wayAxis=new THREE.Vector3(),faceTurn=new THREE.Vector3(),armLine=new THREE.Vector3(),wayTurn=new THREE.Quaternion();
const newWay=():Way=>({age:9,rate:0,at:new THREE.Vector3(),off:new THREE.Quaternion(),out:new THREE.Vector3()});
function comeRound(w:Way,want:THREE.Vector3,dt:number,fresh:boolean,arm:THREE.Vector3){
  if(fresh){w.age=9;w.rate=0;}
  else{w.age+=dt;const step=want.angleTo(w.at),most=Math.min(Math.max(.14,15*dt),w.rate*dt*1.15+.04+130*dt*dt);w.rate=Math.min(15,step/Math.max(.001,dt));if(step>most){w.rate=0;w.age=dt;wayAxis.copy(arm).addScaledVector(want,-arm.dot(want));if(want.dot(w.out)<-.7&&wayAxis.lengthSq()>1e-4)w.off.setFromAxisAngle(wayAxis.normalize(),want.angleTo(w.out)*(faceTurn.crossVectors(want,w.out).dot(wayAxis)<0?-1:1));else w.off.setFromUnitVectors(want,w.out);}}
  w.at.copy(want);w.out.copy(want);if(w.age>=.6)return false;w.out.applyQuaternion(wayTurn.slerpQuaternions(STILL,w.off,(1+13*w.age)*Math.exp(-13*w.age)));return true;
}
/** An elbow swings round its arm no faster than an elbow can. */
const line=new THREE.Vector3(),swung=new THREE.Vector3(),lineTurn=new THREE.Quaternion();
function swingElbow(a:Travel,side:number,wrist:THREE.Vector3,want:THREE.Vector3,dt:number,fresh:boolean){
  line.set(side*.15,.17,0).sub(wrist).negate();if(line.lengthSq()<1e-5)line.copy(a.arm);line.normalize();
  swung.copy(a.elbow).applyQuaternion(lineTurn.setFromUnitVectors(a.arm,line));swung.addScaledVector(line,-swung.dot(line));
  want.addScaledVector(line,-want.dot(line));const sure=want.length();a.behind=false;
  if(!fresh&&swung.lengthSq()>1e-4){
    swung.normalize();
    if(sure<.12){want.copy(swung);a.behind=true;}
    else{want.normalize();const far=swung.angleTo(want),most=12*dt;if(far>most){want.copy(swung).applyQuaternion(lineTurn.setFromAxisAngle(line,most*(faceTurn.crossVectors(swung,want).dot(line)<0?-1:1)));a.behind=true;}}
  }
  a.arm.copy(line);a.elbow.copy(want.lengthSq()>1e-6?want:swung).normalize();
}
const travels=new WeakMap<Mind,Travel[]>(),wristAt=new THREE.Vector3(),handQ=new THREE.Quaternion(),bendAt=new THREE.Vector3(),faceAt=new THREE.Vector3(),turnBack=new THREE.Quaternion(),easedGrip=[0,0,0,0,0,0,0,0,0],chestAt=new THREE.Vector3(),chestQ=new THREE.Quaternion();
/** A hand that is suddenly wanted somewhere else - on a wheel, at a tray, back at its side - goes there from where it was. */
/** How far what they do bends the trunk and the head, and where it draws the eyes: it comes and goes as gently as a person would do it. */
interface Posture{lean:number;nod:number;turn:number;jaw:number;down:number}
const postures=new WeakMap<Mind,Posture>(),EASY:Posture={lean:0,nod:0,turn:0,jaw:0,down:0};
const BOTH_SIDES=[-1,1] as const,RIGHT_SIDE=[-1] as const,LEFT_SIDE=[1] as const;
function posture(m:Mind,deed:Deed|undefined,t:number,k0:number,stoop:number,atOnce:boolean){
  let o=postures.get(m);if(!o){if(!deed)return EASY;postures.set(m,o={...EASY});}
  const k=atOnce?1:1-Math.exp(-7*tick());
  o.lean+=((deed?.lean?.(t,k0)??0)+stoop-o.lean)*k;o.nod+=((deed?.nod?.(t,k0)??0)-o.nod)*k;o.turn+=((deed?.turn?.(t)??0)-o.turn)*k;o.down+=((deed?.gaze??0)-o.down)*k;o.jaw=deed?.jaw?.(t)??o.jaw*(1-k);
  return o;
}
/** What the older ways of asking for a gesture mean. */
const GESTURES:Partial<Record<NonNullable<Pose['gesture']>,DeedName>>={clap:'clap',inspect:'note',pour:'froth',watch:'shade',marshal:'marshal'};
function glide(m:Mind,side:number,fist:number|Grip,shrug:number){
  let pair=travels.get(m);if(!pair)travels.set(m,pair=[0,1].map(()=>({seen:-9,age:9,rate:0,at:new THREE.Vector3(),off:new THREE.Vector3(),out:new THREE.Vector3(),run:new THREE.Vector3(),pace:new THREE.Vector3(),turned:false,turnAge:9,turnRate:0,turn:new THREE.Quaternion(),turnOff:new THREE.Quaternion(),turnOut:new THREE.Quaternion(),gripAge:9,grip:new Array(9).fill(0),gripOff:new Array(9).fill(0),gripOut:new Array(9).fill(0),bend:newWay(),face:newWay(),arm:new THREE.Vector3(0,-1,0),elbow:new THREE.Vector3(0,0,-1),behind:false})));
  const a=pair[side<0?0:1],f=picture(),dt=tick();if(a.seen===f)return;
  rig.wrist(side,wristAt);rig.chest(chestAt,chestQ);wristAt.sub(chestAt).applyQuaternion(unbody.copy(chestQ).invert()).divideScalar(rig.size);
  rig.handTurn(handQ).premultiply(unbody);const want=typeof fist==='number'?curled(fist):fist;
  rig.bends(joint,bendAt,faceAt);armLine.set(side*.15,.17,0).sub(wristAt).negate();const fresh=f-a.seen>2,bends=comeRound(a.bend,bendAt.applyQuaternion(unbody),dt,fresh,armLine),faces=comeRound(a.face,faceAt.applyQuaternion(unbody),dt,fresh,armLine);
  if(fresh){a.age=a.turnAge=a.gripAge=9;a.rate=a.turnRate=0;a.off.set(0,0,0);a.run.set(0,0,0);a.pace.set(0,0,0);a.turned=false;}
  else{
    a.age+=dt;a.turnAge+=dt;a.gripAge+=dt;const step=wristAt.distanceTo(a.at),most=Math.min(Math.max(.05,3.6*dt),a.rate*dt*1.15+.012+40*dt*dt);
    // How far the hand is behind where it is wanted, on a spring: it keeps its place and its speed whatever is asked of it.
    const fade=Math.exp(-10.5*dt);along.copy(a.off).multiplyScalar(10.5).add(a.run).multiplyScalar(dt);a.run.addScaledVector(along,-10.5).multiplyScalar(fade);a.off.add(along).multiplyScalar(fade);
    along.subVectors(wristAt,a.at);a.rate=Math.min(3.6,step/Math.max(.001,dt));
    if(step>most){a.rate=0;a.off.sub(along).addScaledVector(a.pace,dt);a.run.add(a.pace);a.pace.set(0,0,0);a.age=dt;a.turned=true;}
    else{along.multiplyScalar(1/Math.max(.004,dt));if(a.turned){a.run.sub(along);a.off.addScaledVector(along,-dt);}a.turned=false;a.pace.copy(along);}
    const turn=handQ.angleTo(a.turn),mostTurn=Math.min(Math.max(.14,15*dt),a.turnRate*dt*1.15+.04+130*dt*dt);
    a.turnRate=Math.min(15,turn/Math.max(.001,dt));if(turn>mostTurn){a.turnRate=0;a.turnOff.copy(handQ).invert().premultiply(a.turnOut);if(a.turnOff.w<0)a.turnOff.set(-a.turnOff.x,-a.turnOff.y,-a.turnOff.z,-a.turnOff.w);a.turnAge=dt;}
    // Six angles, then the place of the thumb's end in millimetres.
    let odd=0;for(let i=0;i<9;i++)odd=Math.max(odd,Math.abs(want[i]-a.grip[i])*(i<6?1:.02));
    if(odd>.05+4*dt){for(let i=0;i<9;i++)a.gripOff[i]=a.gripOut[i]-want[i];a.gripAge=dt;}
  }
  a.seen=f;a.at.copy(wristAt);a.out.copy(wristAt);a.turn.copy(handQ);a.turnOut.copy(handQ);for(let i=0;i<9;i++)a.grip[i]=a.gripOut[i]=want[i];
  const fades=a.age<1.1;swingElbow(a,side,fades?armLine.copy(wristAt).add(a.off):wristAt,a.bend.out,dt,fresh);
  if(!fades&&a.turnAge>=.6&&a.gripAge>=.6&&!bends&&!faces&&!a.behind)return;
  const ease=(age:number)=>age>=.6?0:(1+13*age)*Math.exp(-13*age),k=a.age>=1.1?0:1,kt=ease(a.turnAge),kg=ease(a.gripAge);
  a.out.addScaledVector(a.off,k);if(kg)for(let i=0;i<9;i++)a.gripOut[i]+=a.gripOff[i]*kg;
  turnBack.identity();if(kt){turnBack.slerpQuaternions(STILL,a.turnOff,kt);a.turnOut.premultiply(turnBack);turnBack.premultiply(chestQ).multiply(unbody);}
  for(let i=0;i<9;i++)easedGrip[i]=a.gripOut[i];
  rig.again(side,joint,flat(overAt,along.copy(a.off).multiplyScalar(k*rig.size).applyQuaternion(chestQ)),easedGrip as unknown as Grip,shrug,kt?turnBack:undefined,bendAt.copy(a.elbow).applyQuaternion(chestQ),faceAt.copy(a.face.out).applyQuaternion(chestQ));
}
/** How high the hips ride over the feet: as high as both legs reach, and never on a leg that is quite straight. */
function ride(height:number,sway:number,feet:{x:number;z:number;tread:number;pitch:number;hip:number}[]){
  let h=ANKLE+(height-SOLE)*LEG/.754*1.0135;
  for(let i=0;i<2;i++){
    const f=feet[i],solid=ANKLE-SOLE,dx=f.x-sway-(i?.094:-.094),dz=f.z+solid*Math.sin(f.pitch)-f.hip*.4;
    const top=f.tread+solid*Math.cos(f.pitch)+Math.sqrt(Math.max(.2,(LEG*.998)**2-dx*dx-dz*dz)),near=Math.max(0,.03-Math.abs(h-top))/.03;
    h=Math.min(h,top)-near*near*.0075;
  }
  return h;
}
const gift=new THREE.Matrix4(),NONE:readonly Held[]=[],PICNIC:readonly DeedName[]=['croissant','apple','slice','sip'];
/** Something about a person that never changes, from 0 to 1. */
const fate=(look:Look)=>{const v=look.shirt*.00071+look.hair*.0019+look.scale*91.7+look.pants*.00037;return v-Math.floor(v);};
const mien:Mien={lid:0,jaw:0,smile:0,brow:0,gazeX:0,gazeY:0};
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
  sitIn?:{k:number;side:number;over?:number;lean?:number};
  /** The rucksack is off the shoulders. */
  bagOff?:boolean;
  /** Opening a door or climbing in: nothing is held. */
  handsBusy?:boolean;
  /** Hands holding something at a point in the world, by side: a door handle, the edge of a door. */
  grip?:{side:number;x:number;y:number;z:number;k:number;/** How the fist lies, when it is not round something upright. */tilt?:number;yaw?:number;/** Which way the elbow points, seen from the body, when it does not hang down. */elbow?:[number,number,number]}[];
  umbrella?:boolean;
  /** What their hands are doing, and for some deeds how far through it they are, from 0 to 1. */
  deed?:DeedName;deedK?:number;
  /** Where that work really is: out to the side of the hand that does it, above the floor or edge `y` gives, and ahead, in metres. */
  deedAt?:readonly [number,number,number];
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
  /** With a serving tray in both hands; a number is its size. */
  mealTray?: boolean | number;
  /** What a person in a shared room carries. */
  goods?: ItemKind[];
  groceryBasket?: boolean;
  jogging?: boolean;
  lookAround?: number;
  /** Arms round somebody, whose back the hands find. */
  hug?: Hug;
  link?: number;
  dog?: boolean;
  wiping?: boolean;
  /** Sweeping the ground in front of them with a broom. */
  sweeping?: boolean;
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
  /** The seats of the car they are in, where it is not one of the open ones. */
  carRoom?:Seats;
  /** Without the head: the view is from where it would be. */
  unseen?:boolean;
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
export function* sewParts(): Generator<void> { for (const { name } of PARTS) if (!isWoodlandPart(name)) { sewn.set(name, partGeometry(name)); yield; }
  let gone = false; fetchPeople().catch(() => { gone = true; }); while (!peopleReady() && !gone) yield;
  yield* makePieces();
}

export class CharacterRenderer {
  private meshes = new Map<PartName, THREE.InstancedMesh>();

  private crowd: Crowd;
  constructor(private scene: THREE.Scene, private capacity = 128, private material = MAT.instancedVC) { this.crowd = new Crowd(scene, capacity, material === MAT.instancedVC ? undefined : material); void fetchPeople().catch(() => {}); }

  /** Shapes built ahead of time; each is handed over to its batch when somebody first wears it. */
  private ready = new Map<PartName, THREE.BufferGeometry>();

  /** Builds every shape people wear while the world loads: a detailed head of hair takes a tenth of a second, which would show as a stutter on the street. */
  prepare() {
    for (const { name } of PARTS) if (!isWoodlandPart(name) && !this.meshes.has(name)) { this.ready.set(name, sewn.get(name) ?? partGeometry(name)); sewn.delete(name); }
    if (peopleReady()) this.crowd.build();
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
  /** Lets somebody step aside for the others before they are drawn. */
  elbows:((at:{x:number;y:number;z:number},ry:number,look:Look,pose:Pose)=>Pose)|null=null;
  /** How far whoever was drawn last stepped aside, forwards and to the side: what they carry goes along. */
  readonly aside={on:0,off:0};
  private spot={x:0,y:0,z:0};
  private frustum = new THREE.Frustum();
  private viewProjection = new THREE.Matrix4();
  // Includes the head, carried pose and the short shadow a person can cast into the view.
  private bounds = new THREE.Sphere(new THREE.Vector3(), 3.5);
  private cull = false;
  private ranges = new WeakMap<Look, number>();
  /** How much there is of whoever is drawn next, for those who come and go at the edge of the count. */
  there = 1;
  /** Is somebody here in the picture? */
  sees(x: number, y: number, z: number) { this.bounds.radius = 3.5; this.bounds.center.set(x, y + 1, z); return !this.cull || this.frustum.intersectsSphere(this.bounds); }

  private blinkTime=0;
  private eye=new THREE.Vector3();
  begin(camera?: THREE.Camera, dt?: number) {
    this.blinkTime=performance.now()*.001;
    if(this.capacity>4)beginMinds(dt);
    for (const mesh of this.meshes.values()) mesh.count = 0;
    this.crowd.begin();
    if(this.material===MAT.instancedVC)castMaterial();
    this.cull = !!camera;
    if (camera) {
      camera.updateMatrixWorld();
      this.eye.setFromMatrixPosition(camera.matrixWorld);
      this.frustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    }
  }

  private add(name: PartName, color: number, m: THREE.Matrix4, brakeGlow = 0, bendBy = 0, joinAt = 0, across = 1) {
    if (this.there < .5) return;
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
    if(this.elbows){const at=this.spot;at.x=x;at.y=y;at.z=z;pose=this.elbows(at,ry,look,pose);const dx=at.x-x,dz=at.z-z,s=Math.sin(ry),c=Math.cos(ry);this.aside.on=dx*s+dz*c;this.aside.off=dx*c-dz*s;x=at.x;y=at.y;z=at.z;}
    this.bounds.radius = pose.pedal === undefined ? 3.5 : 5.5;
    this.bounds.center.set(x, y + 1, z);
    if (this.cull && !this.frustum.intersectsSphere(this.bounds)) {
      // An edge-of-screen prop can be visible a frame before the figure carrying it.
      rightHand?.set(x, y + .75 * look.scale, z);
      leftHand?.set(x, y + .75 * look.scale, z);
      return;
    }
    const cabin=pose.carRoom??openSeats,rim=cabin.wheel;
    const sc = pose.carSeat ? Math.min(look.scale,cabin.scale) : pose.sitIn&&pose.carRoom ? THREE.MathUtils.lerp(look.scale,Math.min(look.scale,cabin.scale),pose.sitIn.k) : look.scale;
    const run=pose.jogging?JOG:pose.run??0;
    const kit=!!look.kit,portrait=this.capacity<=4;
    const seated=pose.sitting||pose.pedal!==undefined||!!pose.riding||!!pose.passenger||!!pose.carSeat;
    // What the hands do: what somebody asks of them, what a gesture means, or what a person sitting down has brought along.
    const spoken=!!pose.talk||!!pose.listen,idleHands=!pose.water&&!pose.lying&&!pose.carSeat&&!pose.riding&&!pose.passenger&&pose.pedal===undefined&&!pose.carrying&&!pose.heldItem&&!pose.mealTray&&!pose.groceryBasket&&!pose.sweeping&&!pose.wiping&&!pose.hug&&pose.row===undefined&&!pose.grip?.length&&!pose.sitIn&&!pose.handsBusy;
    let deedName=idleHands?pose.deed??(pose.link?pose.link>0?'lead':'join':rightHand||leftHand?undefined:pose.wave?'wave':pose.gesture?GESTURES[pose.gesture]:pose.curling&&pose.sitting?'curl':pose.picnicSnack?PICNIC[Math.floor(fate(look)*997)%PICNIC.length]:pose.sitting&&pose.recline&&!pose.lap&&!pose.reach&&!spoken?lyingBack(fate(look)):pose.sitting&&!pose.settled&&!pose.lap&&!pose.recline&&!pose.reach&&!spoken&&!pose.groundSit?seatedDeed(fate(look)):undefined):undefined;
    if(deedName&&DEEDS[deedName].both&&(pose.umbrella||pose.dog||pose.picnicBag||pose.paperParcel))deedName=undefined;
    const deed:Deed|undefined=deedName&&DEEDS[deedName];
    const easy=!seated&&!pose.handsBusy&&!pose.water&&!pose.lying&&!pose.carrying&&!pose.mealTray&&!pose.groceryBasket&&!pose.wiping&&!pose.sweeping&&!pose.gesture&&!pose.curling&&!pose.wave&&!pose.reach&&!pose.heldItem&&!pose.hug&&!pose.link&&!pose.picnicSnack&&!deed&&!rightHand&&!leftHand;
    // Somebody with an umbrella, a parcel or a lead in one hand still swings the other: `spare` is that side.
    const right=!!(pose.umbrella||pose.dog||pose.paperParcel),left=!!pose.picnicBag,freeHands=easy&&!right&&!left,waving=pose.wave&&pose.wave<0||pose.umbrella?-1:1;
    // Someone who keeps about the same distance does not change from one shape to the other and back.
    const way=this.cull?this.eye.distanceTo(this.bounds.center):0,kept=this.ranges.get(look),distance=!this.cull?0:kept===undefined||Math.abs(kept-way)>6?way:Math.max(way-.8,Math.min(way+.8,kept)),far=distance>26;
    if(this.cull)this.ranges.set(look,distance);
    const m=feel(look,x,y,z,pose.carSeat?0:ry,{mood:pose.mood??(pose.wiping||pose.gesture==='inspect'||pose.gesture==='pour'?'concentration':pose.gesture==='strum'||pose.gesture==='clap'?'happiness':pose.water==='jump'?'excitement':undefined),
      moodK:pose.moodK??(pose.mood?1:.6),talk:pose.talk,listen:pose.listen,lookAt:pose.lookAt,stride:pose.stride,run,hop:pose.hop,wave:pose.wave,sitting:seated,lying:pose.lying,phase:pose.phase,umbrella:pose.umbrella,
      idle:freeHands&&pose.stride<.05&&!pose.jogging,still:portrait,far});
    const main=!deed?0:deed.main??(deedName==='wave'?waving:pose.link?Math.sign(pose.link):pose.umbrella||pose.dog||pose.paperParcel?-1:m.seed>.88?1:-1),spare=deed?deed.both?0:-main:!easy||right===left?0:right?-1:1,when=clockNow()+m.seed*40;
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
    // The feet follow a bend or a sidestep only as far as the walk has got under way, or they would jump at the first step.
    const under=THREE.MathUtils.smoothstep(st,.3,.85)*THREE.MathUtils.smoothstep(m.speed,.5,1.3);
    const gait=!sitting&&!pose.sitIn&&!pose.water&&!pose.lying&&!pose.groundSit?kitGait(phase,st,run,m.rest,THREE.MathUtils.clamp(m.bend/Math.max(.8,m.speed)*sc,-1.5,1.5)*under,m.slant*under):undefined;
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
      xform(root,root,slot%2?cabin.side:-cabin.side,cabin.hip-HIP*sc,slot>=2?cabin.rear:cabin.front,0,0,0);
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
    if (cycling) {
      this.drawBike(x,y,z,ry,sc,pose);
      xform(root, root, 0, SADDLE_LIFT, -0.055, 0, 0, 0);
    }
    if (pose.gymTowel) this.add('gymTowel', 0xffffff, body);
    if (pose.groceryBasket) {
      xform(joint, root, 0, BASKET - drop, IN_BASKET.front, 0, 0, 0);
      this.add('groceryBasket', 0xffffff, joint);
    }
    if (pose.mealTray) {
      xform(joint, root, 0, (sitting ? (TRAY_TABLE_Y - y) / sc : ON_TRAY.up) - drop, sitting ? 0.68 / sc : pose.mealTray === true ? ON_TRAY.front : ON_SERVING.front, 0, 0, 0);
      if (pose.mealTray !== true) joint.scale(s.setScalar(pose.mealTray));
      this.add('mealTray', 0xffffff, joint);
    }

    if(pose.sweeping){
      broomNow(clockNow()+m.seed*9);
      const sn=Math.sin(ry),cs=Math.cos(ry),place=(o:THREE.Vector3,v:THREE.Vector3)=>o.set(x+(v.x*cs+v.z*sn)*sc,y+v.y*sc,z+(v.z*cs-v.x*sn)*sc);
      place(footSpot,broomTip);behind.subVectors(place(reachAt,broomEnd),footSpot).normalize();sideways.set(cs,0,-sn);sideways.addScaledVector(behind,-behind.dot(sideways)).normalize();
      this.add('broom',0xffffff,basis.makeBasis(sideways,behind,along.crossVectors(sideways,behind)).scale(s.setScalar(sc)).setPosition(footSpot));
    }

    // ---- hips and chest: they lean into the walk, and the shoulders turn against the legs ----
    const reach = pose.reach ?? 0;
    m.bent+=((pose.wiping?1:0)-m.bent)*(portrait?1:1-Math.exp(-6*tick()));
    const upright = pose.sitIn ? .2*Math.sin(Math.PI*pose.sitIn.k)-.098*pose.sitIn.k+.3*Math.sin(Math.PI*(pose.sitIn.over??0)) : cycling ? .19 : riding ? 0.4 : pose.carSeat ? -.098 : pose.recline ? -.72 : sitting ? 0.06 : st * (pose.carrying ? -.05 : .035+.065*run) + reach * 0.24 + (m.push*.07+m.slump*.055)*(gait?1:0) + (m.habit==='stretch'?-.10*m.habitK:0);
    // Work that is farther off than an arm reaches brings the shoulders after it.
    let stoop=0;
    if(deed?.spot&&pose.deedAt)for(const side of deed.both?BOTH_SIDES:main<0?RIGHT_SIDE:LEFT_SIDE){
      deed.hand(act,side!==main,when,pose.deedK??0);if(act.near>.5)continue;
      const a=pose.deedAt,w=deed.spot,high=(seated?(pose.seat??.45*sc)/sc+SEAT_PAD:.865)+.45;
      const dx=(a[0]-(w[0]-act.at[0])*sc)/sc-SHOULDER.x,dy=(a[1]-(w[1]-act.at[1])*sc)/sc-high,dz=(a[2]-(w[2]-act.at[2])*sc)/sc,far=Math.hypot(dx,dy,dz)-.56-(act.aimed?Math.hypot(act.tip[0],act.tip[1],act.tip[2])*.8:0);
      if(far>0)stoop=Math.max(stoop,Math.min(.42,far*1.7*Math.min(1,dz/.35)));
    }
    const bearing=posture(m,deed,when,pose.deedK??0,stoop,portrait);
    const lean = upright+(.34-upright)*m.bent+bearing.lean+(pose.hug?pose.hug.k*(.075+Math.max(-.03,Math.min(.24,pose.hug.taller*.9))):0);
    const twist = sitting || pose.carrying ? 0 : gait?gait.swing*(.16+.06*run)*m.pace-.14*still*m.rest:-sw * 0.075 * st;
    const feet = gait ? [gait.foot(-1,liftL),gait.foot(1,liftR)] : undefined, in_ = pose.sitIn?.k ?? 0;
    // The simple figure's hips, and how high a person's ride on legs that are longer.
    const rise=gait?gait.height-HIP:pose.sitIn?.21*(1-in_):0, tall=feet?ride(gait!.height,gait!.sway,feet):HIP+(pose.sitIn?(STAND-HIP)*(1-in_):0);
    const roll=gait?(pose.turnLean??THREE.MathUtils.clamp(-m.turning*st*(.016+.03*run),-.14,.14))+gait.sway*.95-.098*still*m.rest*(pose.hug?1-pose.hug.k:1)+(pose.hug?.sway??0):-.42*(pose.sitIn?.lean??0);
    xform(body,root,gait?.sway??0,tall,0,lean,twist,roll);
    xform(ghost,root,gait?.sway??0,HIP+rise,0,lean,twist,roll);
    xform(hips,root,gait?.sway??0,tall,0,0,gait?-.42*Math.asin(THREE.MathUtils.clamp(gait.foot(1).hip/.0655,-.9,.9)):twist*-.35,gait?-gait.sway*1.2:0);
    if (pose.gymTowel) { xform(joint,body,0,.119,-.012,0,0,0); this.add('gymTowel', 0xffffff, joint); }
    // ---- head: nods with each step, looks around when idle ----
    // Hair, hems and scarves follow a little late and swing on when the body stops.
    const airy=senses.wind*(.5+.5*Math.sin(clockNow()*2.1+x*.7+z*.4));
    const swayX=THREE.MathUtils.clamp(-m.turning*.016,-.06,.06)+.012*st*Math.sin(phase-.5)+.03*airy*Math.sin(ry+1), trailZ=-(.030+.075*run)*st-m.push*.07+.014*st*(1+run)*Math.sin(2*phase-.9)-.03*airy*Math.cos(ry+1);
    let glance = m.yaw + (pose.lookAround ?? 0) + (portrait&&kit?.19:0);
    let nod = -lean * .72 + m.down + .018*st*Math.sin(2*phase-.6);
    if (pose.water) { glance = .16 * sw + m.yaw*.3; nod = pose.water === 'swim' ? -.70*st : -.1; }
    else if (riding) { glance = m.yaw*.55; nod = -0.3; }
    else if (pose.carSeat) { glance = m.yaw*.7; nod = .1+m.down*.6; }
    else if (sitting) nod = .05 + m.down + (deed||pose.gesture||pose.settled||pose.lap||pose.recline ? 0 : Math.max(0, Math.sin(pose.phase * 0.7 + own)) * 0.12);
    if(m.habit==='note'&&freeHands)nod+=.30*m.habitK*still;
    nod+=bearing.nod;glance=glance*(1-.8*bearing.down)+bearing.turn;
    if(m.habit==='stretch')nod-=.22*m.habitK;
    // Cheek to cheek, each head to its own right; a smaller person lays it on the other's chest.
    const cuddle=pose.hug?pose.hug.k:0,chesty=pose.hug?THREE.MathUtils.smoothstep(-pose.hug.taller,.10,.24):0;
    if(cuddle){glance+=((chesty?1.05*chesty:.16)-glance)*cuddle;nod+=(.02+.12*(1-chesty)-nod-lean*.6)*cuddle;}
    xform(headM, body, 0, HEAD_Y - (kit?.044:.022) + .003 * breathe * still - .012*Math.max(0,m.slump), .022*Math.max(0,m.slump), nod, glance - twist * 0.7, m.tilt*(1-cuddle)+.20*cuddle*(1-chesty)+(gait?.05*still*m.rest*(freeHands?1:.5)-roll*.66:0));
    if(pose.lying)m.lid=1;
    if(cuddle>.5)m.lid=Math.max(m.lid,THREE.MathUtils.smoothstep(cuddle,.6,1));
    const outfit=dress(look),size=BUILD*sc;
    rig.trunk(size,rootAt.set(x,y,z),hipSpot.setFromMatrixPosition(hips),hips,body,headM,far,outfit.broad);rig.beside=.226+outfit.heavy*.7+(outfit.flare?.026:0);
    if(pose.lying){
      for(let side=-1;side<=1;side+=2){
        xform(joint,root,side*.09,HIP,0,0,0,0);xform(lower,joint,0,-THIGH,0,0,0,0);rig.leg(side,joint,lower,.60,0,-99,THIGH);
        xform(joint,body,side*SHOULDER.x,SHOULDER.y,0,-.22,0,side*.16);xform(lower,joint,0,-UPPER,0,-.45,0,0);rig.swing(side,joint,lower,0,.3);
      }
      rig.skirt(0,0);rig.tail(0,0);this.wear(outfit,outfit.bed,false,portrait?0:distance<7?0:1,m);
      return; // The duvet covers the rest.
    }
    // ---- legs ----
    // The sole of a real shoe lies further under the ankle than the simple figure's.
    const solid=(ANKLE-SOLE)*sc,floor=root.elements[13];
    for (let side = -1; side <= 1; side += 2) {
      if(feet){
        const lift=side<0?liftL:liftR,leg=feet[side<0?0:1];
        xform(legPlane,root,side*.0655+gait!.sway,gait!.height,leg.hip,0,0,leg.tilt);
        xform(joint,legPlane,0,0,0,leg.thigh,0,0);
        joint.scale(s.set(1,leg.extension/THIGH,1));
        xform(legPlane,root,leg.x,leg.tread,leg.z,0,leg.yaw,0);
        const tread=leg.pitch-grade;xform(lower,legPlane,0,.26*Math.cos(tread),.26*Math.sin(tread),tread,0,0);
        rig.leg(side,joint,lower,THIGH,solid,floor+lift*sc,THIGH);
        continue;
      }
      let thigh: number, spread=0, long=THIGH;
      let knee: number;
      if (cycling) {
        const phase = pose.pedal! + (side > 0 ? Math.PI : 0);
        long = .372;
        const down = HIP + SADDLE_LIFT - (.391 - Math.sin(phase) * 0.10);
        const forward = .077 + Math.cos(phase) * 0.10;
        const bend = Math.acos(Math.min(1, Math.hypot(down, forward) / (2 * long)));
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
        thighAt.copy(joint);
        basis.makeBasis(hinge,f.negate(),behind.crossVectors(hinge,f));
        basis.setPosition(kneeAt);lower.multiplyMatrices(root,basis);joint.copy(lower).scale(s.set(1,low,1));
        xform(lower,lower,0,THIGH*(1-low),0,0,0,0);
        rig.leg(side,thighAt,lower,THIGH,solid,-99,THIGH);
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
        thighAt.copy(joint);
        xform(lower, legPlane, 0, reachY - HIP, reachZ, shinTilt, 0, 0); lower.scale(s.set(1, shin / THIGH, 1));
        // The shoe hangs from the ankle at its own size.
        xform(lower, legPlane, 0, reachY - HIP - shin * Math.cos(shinTilt), reachZ - shin * Math.sin(shinTilt), pose.recline ? -1.2 : hangs ? shinTilt + .12 : 0, 0, 0);
        xform(lower, lower, 0, THIGH, 0, 0, 0, 0);
        rig.leg(side,thighAt,lower,THIGH,solid,-99,THIGH);
        continue;
      } else if (sitting) {
        thigh = -1.5;
        knee = 1.42 + Math.sin(pose.phase * 0.5 + own + side) * 0.12;
        if(pose.carSeat&&cabin.floor!==undefined){
          // Low cars: knees up a little and the feet stretched out in front, down on the carpet.
          const deep=(cabin.hip-cabin.floor)/sc-SOLE,up=THREE.MathUtils.clamp((THIGH-deep)*1.5,0,.34);
          thigh=-1.5-up; knee=1.5+up-Math.acos(THREE.MathUtils.clamp(deep/THIGH+Math.sin(up),.3,.99))+(pose.carSeat==='driver'?0:Math.sin(pose.phase*.5+own+side)*.04);
        }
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
      thighAt.copy(joint);
      xform(lower, joint, 0, -long, 0, knee, 0, 0);
      if((cycling||!sitting) && !pose.water && !pose.sitIn){
        xform(joint,lower,0,-long,0,-thigh-knee,0,0);
        xform(lower,joint,0,long,0,0,0,0);
      }
      rig.leg(side,thighAt,lower,long,solid,-99,long);
    }

    const grip=kit&&freeHands?THREE.MathUtils.smoothstep(pose.strapGrip??1-run,0,1):0;
    // ---- arms ----
    for (let side = -1; side <= 1; side += 2) {
      let upper: number;
      let elbow: number;
      let splay: number;
      const driving=pose.carSeat==='driver';
      const grab=!cycling&&!driving?pose.grip?.find(g=>g.side===side&&g.k>.01):undefined;
      const lift=(m.shrug*.12+.02*m.breath-m.slump*.05)*(sitting?.6:1);
      const load:Hold|undefined=pose.umbrella&&side>0?HOLDS.umbrella:sitting||cycling?undefined:pose.sweeping?sweepHold(side):pose.wiping&&side>0?wipe(pose.phase):pose.groceryBasket?HOLDS.basket:pose.mealTray?pose.mealTray===true?HOLDS.tray:HOLDS.serving:!pose.carrying?undefined:pose.heldItem==='burger'?HOLDS.burger:HOLDS.goods;
      if(pose.hug){
        // Arms open first, then close round the other person, wide enough to pass them.
        const h=pose.hug.hands[side<0?0:1],k=pose.hug.k,open=THREE.MathUtils.smoothstep(k,0,.5),wrap=THREE.MathUtils.smoothstep(k,.3,1),round=Math.sin(Math.PI*wrap);
        wrist.set(side*(.235+.215*open),-.06+.40*open,.05+.30*open).applyMatrix4(body).lerp(reachAt.set(h.at[0],h.at[1],h.at[2]),wrap);
        along.set(side*.13*round,.02*round,.03*round).transformDirection(body).multiplyScalar(.13*sc*round);wrist.add(along);
        fingers.set(-side*.20*open,1-1.05*open,-.95*open-.05).transformDirection(body).lerp(reachAt.set(-h.along[0],-h.along[1],-h.along[2]).normalize(),wrap).normalize();
        thumbs.set(0,open,1-open).transformDirection(body).lerp(reachAt.set(h.thumb[0],h.thumb[1],h.thumb[2]).normalize(),wrap);
        sideways.crossVectors(fingers,thumbs).normalize();thumbs.crossVectors(sideways,fingers);palm.makeBasis(sideways,fingers,thumbs).setPosition(wrist);
        fkPole.set(side*.8,-.35,-.45).transformDirection(body).lerp(reachAt.set(h.elbow[0],h.elbow[1],h.elbow[2]).normalize(),wrap);
        const fist=wrap>.35?LAID:.12;rig.grasp(side,palm,flat(elbowAt,fkPole),fist,lift+.05*wrap);steady(m,side,true);joint.copy(body);glide(m,side,fist,lift+.05*wrap);
        const out=side>0?rightHand:leftHand;if(out)rig.palm(side,out);
        continue;
      }
      if(deed&&(deed.both||side===main)){
        // The hand goes where its work wants it, turned the way it wants it, and the arm follows.
        deed.hand(act,side!==main,when,pose.deedK??0);const from=deed.ground?root:body,to=deed.spot&&pose.deedAt;
        fingers.set(-side*act.along[0],-act.along[1],-act.along[2]).transformDirection(from);thumbs.set(side*act.thumb[0],act.thumb[1],act.thumb[2]).transformDirection(from);
        sideways.crossVectors(fingers,thumbs).normalize();thumbs.crossVectors(sideways,fingers);
        along.copy(sideways).multiplyScalar(side*act.tip[0]*sc).addScaledVector(fingers,act.tip[1]*sc).addScaledVector(thumbs,act.tip[2]*sc);
        if(to){const w=deed.spot!,a=side*(to[0]+(act.at[0]-w[0])*sc),b=to[2]+(act.at[2]-w[2])*sc,sn=Math.sin(ry),cs=Math.cos(ry);wrist.set(x+a*cs+b*sn,y+to[1]+(act.at[1]-w[1])*sc,z+b*cs-a*sn);}
        else wrist.set(side*act.at[0],act.at[1],act.at[2]).applyMatrix4(from);
        if(act.aimed)wrist.sub(along);
        if(act.near>0){rig.face(reachAt,side*act.face[0],act.face[1],act.face[2]);wrist.lerp(reachAt.sub(along),act.near);}
        palm.makeBasis(sideways,fingers,thumbs).setPosition(wrist);fkPole.set(side*act.elbow[0],act.elbow[1],act.elbow[2]).transformDirection(body);
        rig.grasp(side,palm,flat(elbowAt,fkPole),act.fist,lift);steady(m,side,true);joint.copy(body);glide(m,side,act.fist,lift);
        rig.handFrame(side,lower,sc,0,0);
        for(const h of deed.props??NONE)if((h.on==='both'||h.on===(side===main?'main':'other'))&&(!far||LARGE.has(h.part)))this.give(h,lower,main,side,when,ry);
        const out=side>0?rightHand:leftHand;if(out){if(deed.holds){const q=deed.holds(pose.deedK??0);out.set(side*q[0],q[1],q[2]).applyMatrix4(lower);}else rig.palm(side,out);}
        continue;
      }
      if(cycling||driving||load||grab){
        shoulder.set(side*SHOULDER.x,SHOULDER.y,SHOULDER.z).applyMatrix4(body);
        let tip=.35;
        if(cycling){
          xform(palm,root,0,HANDLE.y-SADDLE_LIFT,STEER_Z+.055,0,pose.steer??0,0);
          xform(palm,palm,side*HANDLE.x,0,HANDLE.z-STEER_Z-HANDLE.length/2,0,0,0);
          wrist.set(0,.024,-.038).applyMatrix4(palm);
        }else if(driving){
          xform(palm,root,0,HIP+(rim.y-cabin.hip)/sc,(rim.z-cabin.front)/sc,rim.tilt,0,pose.wheelAngle??0);
          xform(palm,palm,side*rim.radius/sc,0,0,-Math.PI/2,0,0);
          wrist.set(0,.035,-.024).applyMatrix4(palm);
        }else if(grab){
          // From where the arm hangs to the handle, no farther than it can stretch.
          wrist.set(side*(SHOULDER.x+.045),SHOULDER.y-.50,.06).applyMatrix4(body).lerp(reachAt.set(grab.x,grab.y,grab.z),grab.k);
          const far=wrist.distanceTo(shoulder),most=.60*sc;
          if(far>most)wrist.sub(shoulder).multiplyScalar(most/far).add(shoulder);
          palm.compose(wrist,q.setFromEuler(e.set((grab.tilt??-1.35)*grab.k,ry+(grab.yaw??0),0,'YXZ')),s.setScalar(sc));xform(palm,palm,0,-.035,.024,0,0,0);
        }else{
          // Both hands on what is carried, or on their way to a shelf; a basket needs only one of them for that.
          const l=load!,apart=l===WORK||l===HOLDS.umbrella,on=apart?NOTHING:heldAt(pose,pose.heldItem),k=apart||(pose.groceryBasket||typeof pose.mealTray==='number')&&side<0?0:reach*(side>0?1:.78),sn=Math.sin(ry),cs=Math.cos(ry);
          const low=l===HOLDS.umbrella?(sitting?HIP-STAND:0)+drop:0;
          const turned=(o:THREE.Vector3,v:readonly[number,number,number],w:readonly[number,number,number],up:number,ahead:number)=>{const a=side*(v[0]+(w[0]-v[0])*k),b=v[1]+up+(w[1]-v[1]-up)*k,c=v[2]+ahead+(w[2]-v[2]-ahead)*k;return o.set(a*cs+c*sn,b,c*cs-a*sn);};
          turned(wrist,l.at,STRETCH.at,on.up+low,on.front).multiplyScalar(sc).add(p.set(x,y,z));
          turned(fingers,l.along,STRETCH.along,0,0).normalize().negate();turned(thumbs,l.thumb,STRETCH.thumb,0,0);
          sideways.crossVectors(fingers,thumbs).normalize();thumbs.crossVectors(sideways,fingers);
          palm.makeBasis(sideways,fingers,thumbs).setPosition(wrist);
          if(l===HOLDS.umbrella)this.add('umbrella',look.shirt,basis.makeBasis(sideways,thumbs,behind.copy(fingers).negate()).scale(s.setScalar(sc)).setPosition(wrist));
          wrist.addScaledVector(fingers,.06*sc);
        }
        reachGrip(side,sc,grab?.elbow);
        steady(m,side,true);
        const fist:number|Grip=grab?.3+.55*grab.k:load?load.fist:driving?WHEEL:BAR;
        rig.clasp(side,joint,lower,palm,load&&!grab?0:tip,fist,lift);
        glide(m,side,fist,lift);
        if(load===WORK&&pose.wiping){rig.handFrame(side,lower,sc,-.211,.014);this.add('cloth',0xffffff,lower);}
        const out=side>0?rightHand:leftHand;if(out)rig.palm(side,out);
        continue;
      }
      if (pose.wave) {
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
      } else if (pose.lap || deed&&sitting&&!pose.groundSit) {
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
      } else if (pose.paperParcel && side > 0 && !pose.carrying && !pose.mealTray) {
        upper = -.05 - .15*sw*st; elbow = -.16; splay = .26;
      } else if (pose.picnicBag && side < 0) {
        upper = -.13 + .17*sw*st; elbow = -.18; splay = -.32;
      } else if (pose.mealTray || pose.carrying) {
        // Hold a tray from below its side edges; bring the palms in around loose items.
        upper = (pose.mealTray ? -0.69 : -0.75) + 0.022 * sw * st;
        elbow = pose.mealTray ? -0.59 : -0.70;
        splay = side * (pose.mealTray ? 0.30 : -0.20);
      } else {
        const f = gait?-side*Math.cos(phase-.32):side*sw;
        upper = -0.6 * f * st + 0.03 * breathe * still;
        elbow = -(.16 + 0.3 * st + 0.35 * Math.max(0, f) * st);
        splay = side * (0.17 + 0.02 * breathe * still);
        // A happy hop throws both arms up.
        if (pose.hop > 0) {
          const up = Math.min(1, pose.hop * 1.6);
          upper += (-2.7 - upper) * up;
          elbow += (-0.25 - elbow) * up;
          splay += side * 0.35 * up;
        }
      }
      if((freeHands||side===spare)&&gait){
        const swing=side*Math.cos(phase-.32-.13*run)*st*m.pace,late=side*Math.cos(phase-.75-.13*run)*st*m.pace;
        upper=.055+.24*run*st+swing*(.40+.38*run)-.06*m.slump;
        elbow=-.20-.05*m.curl-1.12*run*st-(.24+.2*run)*Math.max(0,-late);
        splay=side*(.115+outfit.flare+.012*m.breath-.05*m.rest*side*still);
      }
      if (reach && !sitting) {
        const weight = side > 0 ? reach : reach * 0.78;
        upper += (-1.8 - upper) * weight;
        elbow += (-0.28 - elbow) * weight;
        splay += (-side * 0.35 - splay) * weight;
      }
      // Hands with something in them, on something or at some work stay where the simple figure would have them; the others swing.
      const busy=!!pose.mealTray||pose.carrying||!!pose.groceryBasket||!!pose.umbrella&&side>0||!!pose.wiping&&side>0||pose.row!==undefined||sitting||!!pose.gesture||!!pose.groundSit;
      const held=busy?1:reach;
      const airborne=pose.gesture&&pose.gesture!=='strum'&&pose.gesture!=='inspect'||pose.curling;
      xform(joint, ghost, side*.155, SHOULDER_Y+(airborne?SHOULDER.y-SHOULDER_Y:0), .024*Math.max(0,m.slump), upper, 0, splay);
      xform(lower, joint, 0, -UPPER, 0, elbow, 0, 0);
      // Hands that are free to go somewhere: to a hip or a chin, or drawing shapes in the air while their owner speaks.
      const idle=rests[side<0?0:1];idle.k=0;
      if(!far&&!portrait&&(freeHands||(sitting||pose.groundSit)&&!(pose.groundSit&&pose.reach)&&!pose.carSeat&&!riding&&!pose.passenger&&!pose.gesture&&!pose.lap&&!pose.curling&&!pose.mealTray&&!rightHand&&!leftHand&&!pose.recline&&(!deed||!!pose.groundSit))&&(!kit||side>0||pose.groundSit||pose.settled||m.habit==='stretch')){
        const h=m.habitK*(sitting||pose.groundSit?0:still),t=clockNow(),o=m.seed*40;
        if(pose.groundSit&&pose.picnicSnack&&side>0){const bite=THREE.MathUtils.smoothstep(Math.sin(t*.62+o),.35,.85);rest(side,.15-.115*bite,.12+.40*bite,.25-.07*bite,1,1,-.55,-.2);}
        else if(pose.groundSit&&!deed||pose.groundSit&&side!==main)rest(side,.19+.008*Math.sin(t*.7+o),.075,.25,1,1,-.25,-.55);
        else if(pose.settled)rest(side,.105+.01*Math.sin(t*.5+o+side),.105,.27+.05*(side>0?m.seed-.5:.5-m.seed),1,1,-.2,-.55);
        if(m.talking>.06){
          const beat=t*2.3+o,amount=.5+.5*Math.sin(t*.55+o+side*1.3);
          rest(side,.15+.07*Math.sin(beat+side*.8),.26+.09*Math.sin(beat*1.37+side)*amount,.27+.05*Math.cos(beat*.9),m.talking*THREE.MathUtils.smoothstep(amount,.25,.7)*(side>0?1:.85),.5,-1,-.45);
        }else if(h>.01){
          if(m.habit==='chin')side===(m.seed>.5?1:-1)?rest(side,.030,.518+.006*Math.sin(t*1.7),.135,h,.45,-1,.15):rest(side,-.060,.270,.185,h,.9,-.6,-.2);
          else if(m.habit==='hip'){if(side===(m.seed>.45?1:-1)||m.seed>.8)rest(side,.185,.115,.035,h,1,-.1,-.62);}
          else if(m.habit==='neck'){if(side>0)rest(side,.075,.600+.012*Math.sin(t*5),-.095,h,1,.25,.45);}
          else if(m.habit==='clasp')rest(side,.036,.010+.004*Math.sin(t*2+o),.185+side*.012,h,1,-.45,-.35);
          else if(m.habit==='stretch')rest(side,.200,1.000,.03,h,1,.2,-.2);
          else if(m.habit==='cuff')side<0?rest(side,.045,.230,.245,h,.8,-.8,-.2):rest(side,-.015,.240+.012*Math.sin(t*6),.285,h,.7,-.8,-.1);
          else if(m.habit==='note'&&side>0)rest(side,.075,.430,.270,h,.5,-1,-.1);
        }
      }
      const grown:Grip|undefined=pose.dog&&side>0?LEASH:pose.picnicBag&&side<0?LEASH:undefined;
      let fist=kit&&side>0&&freeHands?.62:pose.carrying||pose.mealTray?.25:pose.wave?.05:m.curl+.35*run;
      steady(m,side);
      // Turn the forearms under a carried tray and turn the wiping palm onto the cloth.
      let palmTurn = -side * 0.46 * reach;
      if(held<1)rig.swing(side,joint,lower,-palmTurn,grown??fist,lift);
      if(held>.001){
        wrist.set(0,-.211,.014).applyMatrix4(lower);if(held<1)wrist.lerp(rig.palm(side,reachAt),1-held);
        rig.hold(side,joint,lower,flat(gripAt,wrist),-palmTurn,grown??fist,lift);
      }
      if(side<0&&grip>.01&&idle.k<=.01){
        // Kit's hand on the strap of the bag, where it lies on the chest.
        rig.chest(chestAt,chestQ);reachAt.set(-.100,.052,.150+outfit.bulk).applyQuaternion(chestQ).multiplyScalar(rig.size).add(chestAt);
        fkPole.set(-.26,-1,-.42).applyQuaternion(chestQ);along.set(-.05,0,.05).applyQuaternion(chestQ).multiplyScalar(Math.sin(Math.PI*grip));
        fist+=(.92-fist)*grip;rig.bring(side,joint,flat(gripAt,reachAt),flat(elbowAt,fkPole),grip,flat(overAt,along),fist,lift);
      }
      if(idle.k>.01){
        const h=THREE.MathUtils.smoothstep(idle.k,0,1);
        fist+=((m.habit==='hip'?.5:m.habit==='chin'?.55:m.habit==='clasp'?.5:m.talking>.06?.16+.2*Math.sin(clockNow()*3+side):.3)-fist)*h;
        // The hand travels in a curve, out from the body and in again.
        reachAt.set(idle.x,idle.y,idle.z).applyMatrix4(body);fkPole.set(idle.ex,idle.ey,idle.ez).transformDirection(body);
        along.set(side*.05,0,.07).transformDirection(body).multiplyScalar((.07+.5*Math.max(0,idle.y-.4))*Math.sin(Math.PI*h)*sc);
        rig.bring(side,joint,flat(gripAt,reachAt),flat(elbowAt,fkPole),h,flat(overAt,along),fist,lift);
      }
      glide(m,side,grown??fist,lift);
      // Whatever is in the hand goes where the hand really is.
      rig.handFrame(side,lower,sc,-.211,.014);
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
      const out=side>0?rightHand:leftHand;if(out)rig.palm(side,out);
      if (pose.curling && sitting && !deed) this.add('dumbbell', 0xffffff, lower);
      if (pose.picnicBag && side < 0) {
        p.set(0,-.21,.02).applyMatrix4(lower);
        joint.compose(p,q.setFromEuler(e.set(.08*sw*st,ry,0,'YXZ')),s.setScalar(sc));
        this.add('picnicBag',0xffffff,joint);
      }
      if (pose.picnicSnack && !deed && side > 0) {
        xform(joint,lower,0,-.235,.015,.9,0,.16);
        this.add('picnicPastry',0xffffff,joint);
      }
      if (pose.paperParcel && side > 0) this.add('paperParcel', 0xffffff, lower);
    }
    if(deed?.props&&main)for(const h of deed.props){
      if(h.on==='main'||h.on==='other'||h.on==='both'||far&&!LARGE.has(h.part))continue;
      if(h.on==='body')lower.copy(body);
      else{
        rig.palm(main,wrist);rig.palm(-main,reachAt);
        if(h.on==='mid')lower.copy(body).setPosition(p.addVectors(wrist,reachAt).multiplyScalar(.5));
        else{
          // Something long through both fists: ahead is from the other hand to this one, and it lies the way the body stands.
          thumbs.subVectors(wrist,reachAt).normalize();sideways.setFromMatrixColumn(body,0).normalize();fingers.crossVectors(thumbs,sideways).normalize();sideways.crossVectors(fingers,thumbs);
          lower.makeBasis(sideways,fingers,thumbs).scale(s.setScalar(sc)).setPosition(wrist);
        }
      }
      this.give(h,lower,main,main,when,ry);
    }
    rig.skirt(swayX*1.6+.03*st*sw,trailZ*1.3);
    rig.tail(swayX,trailZ);
    this.wear(outfit,pose.water?outfit.swim:pose.unseen?offHead(outfit.parts):outfit.parts,!!outfit.pack&&!pose.bagOff&&!pose.water&&!pose.carSeat&&!perched&&!pose.recline,portrait?0:distance<7?0:distance<17?1:2,m);
  }

  /** Puts something into a hand, or between two. */
  private give(h:Held,at:THREE.Matrix4,main:number,side:number,t:number,ry:number){
    if(h.show&&!h.show(t))return;
    gift.multiplyMatrices(at,h.fix[side>0?1:0]);
    if(h.upright){const g=gift.elements,size=Math.hypot(g[0],g[1],g[2]);gift.compose(p.setFromMatrixPosition(gift),q.setFromEuler(e.set(0,ry,0)),s.setScalar(size));}
    h.move?.(gift,t,main);this.add(h.part,0xffffff,gift);
  }

  /** Puts whoever the skeleton is standing as into the picture. */
  private wear(outfit:Outfit,parts:string[],pack:boolean,level:number,m:Mind){
    if(!this.crowd.ready)return;
    const bearing=postures.get(m)??EASY;
    mien.lid=Math.min(1,m.lid+.20*bearing.down);mien.jaw=Math.min(1,m.jaw+bearing.jaw);mien.smile=Math.min(1.1,m.smile+.24);mien.brow=m.up+.45*bearing.down;mien.gazeX=m.eyeX;mien.gazeY=Math.max(-1,m.eyeY-.7*bearing.down);
    this.crowd.there=this.there;this.crowd.add(outfit,parts,pack,level,outfit.bulk,mien);
  }

  end() {
    this.crowd.end();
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
