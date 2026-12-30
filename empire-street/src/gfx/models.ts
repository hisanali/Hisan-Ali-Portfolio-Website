import {townCar,runningGear,headlamps,grille} from './coach-trim';
import {cabin as cabinSize,seatZ,steeringWheel as rim} from './car-seats';
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { carGroundShadow } from './car-shadow';
import type { NightBuilder } from './night';
import type { ThemeDef } from '../config/types';
import { SKYLINE, SKYLINE_DOCK } from '../config/airfield';
import { Builder, MAT, crafting, shade } from './builder';
import { mark } from './finish';
export { tree, floweringTree, palm } from './trees';

// Procedural low-poly props. Every function draws into a Builder at the local origin;
// models face +z (toward the street and the camera).

const STEEL = 0xd5dbe2;
const STEEL_D = 0x9aa4b0;
const DARK = 0x3a3e4a;
const WOOD = 0xb9824f;
const WOOD_D = 0x8a5c36;
const WHITE = 0xfbf8f2;
const GOLD = 0xffc93c;

/** Local offset of a producer's output pile and optional input pile. */
export const PRODUCER_LAYOUT: Record<string, { out: [number, number, number]; in?: [number, number, number]; w: number; d: number }> = {
  grill: { out: [0.62, 0.96, 0.05], w: 2.1, d: 1.0 },
  espresso: { out: [0.8, 0.96, 0.05], in: [-0.88, 0.96, 0.05], w: 2.4, d: 1.0 },
  oven: { out: [0.72, 0.96, 0.05], w: 2.3, d: 1.0 },
  crates: { out: [0.35, 0.62, 0.25], w: 2.0, d: 1.5 },
  mixer: { out: [0.52, 0.98, 0.05], w: 2.0, d: 1.0 },
  pizzaoven: { out: [1.0, 0.98, 0.05], in: [-1.08, 0.98, 0.05], w: 2.8, d: 1.1 },
  fryer: { out: [0.6, 0.96, 0.05], w: 2.1, d: 1.0 },
  pallet: { out: [0.4, 0.32, 0.2], w: 2.0, d: 1.5 },
  softserve: { out: [0.62, 0.96, 0.05], w: 2.1, d: 1.0 },
  blender: { out: [0.72, 0.96, 0.05], in: [-0.78, 0.96, 0.05], w: 2.3, d: 1.0 },
  tank: { out: [0.5, 0.74, 0.1], w: 2.1, d: 1.1 },
  bench: { out: [0.74, 0.95, 0.08], in: [-0.8, 0.95, 0.08], w: 2.3, d: 1.0 },
  printer: { out: [0.42, 0.96, 0.08], w: 1.7, d: 1.0 },
  popper: { out: [0.66, 0.96, 0.05], w: 2.1, d: 1.0 },
  fountain: { out: [0.66, 0.96, 0.05], w: 2.1, d: 1.0 },
  washer: { out: [0.58, 0.98, 0.05], w: 2.1, d: 1.0 },
  saw: { out: [0.8, 0.95, 0.08], in: [-0.84, 0.95, 0.08], w: 2.4, d: 1.0 },
  joinery: { out: [0.74, 0.95, 0.08], in: [-0.8, 0.95, 0.08], w: 2.3, d: 1.0 },
  upholstery: { out: [0.74, 0.95, 0.08], in: [-0.8, 0.95, 0.08], w: 2.3, d: 1.0 },
  keys: { out: [0.46, 0.99, 0.08], w: 1.9, d: 1.0 },
  press: { out: [0.85, 0.95, 0.1], in: [-0.9, 0.95, 0.1], w: 2.5, d: 1.1 },
  assembly: { out: [0.9, 0.95, 0.1], in: [-0.92, 0.95, 0.1], w: 2.6, d: 1.0 },
  cnc: { out: [0.88, 0.95, 0.1], in: [-0.92, 0.95, 0.1], w: 2.4, d: 1.1 },
  robotcell: { out: [0.85, 0.95, 0.12], in: [-0.9, 0.95, 0.12], w: 2.6, d: 1.1 },
  inbound: { out: [0, 0.06, 0.3], w: 2.6, d: 1.0 },
  sorter: { out: [1.0, 0.81, 0.1], in: [-0.95, 0.04, 0.3], w: 2.8, d: 1.0 },
  wok: { out: [0.62, 0.96, 0.05], w: 2.1, d: 1.0 },
  teabar: { out: [0.66, 0.96, 0.05], w: 2.1, d: 1.0 },
  changer: { out: [0.62, 0.96, 0.05], w: 2.1, d: 1.0 },
  carousel: { out: [0.55, 0.6, 0.05], w: 2.6, d: 1.0 },
};

const HAZARD = 0xf2c230;
const ORANGE = 0xf2a51e;

/** Black and yellow hazard stripes along a strip facing +z. */
function hazard(b: Builder, w: number, h: number, x: number, y: number, z: number) {
  const n = Math.max(2, Math.round(w / 0.22));
  for (let i = 0; i < n; i++) b.box(w / n, h, 0.025, i%2 ? HAZARD : 0x26282f, x - w / 2 + (i + 0.5) * (w / n), y, z);
}

/**
 * A fitted base cabinet: legs and a set-back kick board, a carcass, doors and drawers with real gaps
 * and pulls, vented ends and a worktop with a lip. `y` is where the worktop starts.
 */
export function cabinet(b: Builder, w: number, y: number, d: number, color: number, lay: string) {
  const dark = shade(color, -0.3), pull = 0xc3c9cc, z = d / 2;
  b.box(w - 0.14, 0.11, d - 0.16, 0x33332f, 0, 0, -0.03);
  b.box(w, y - 0.09, d - 0.045, dark, 0, 0.09, -0.0225, { r: 0.022 });
  const n = lay.length, cell = (w - 0.06) / n, tall = y - 0.16;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.03 + cell * (i + 0.5), cw = cell - 0.022;
    if (lay[i] === 'd') {                              // a frame-and-panel door
      const hinge = i % 2 ? 1 : -1;
      b.box(cw, tall, 0.03, color, x, 0.12, z - 0.02, { r: 0.008 });
      b.box(cw - 0.13, tall - 0.15, 0.012, shade(color, -0.07), x, 0.195, z - 0.001, { r: 0.004 });
      for (const s of [-1, 1]) b.box(0.012, tall - 0.13, 0.014, shade(color, 0.12), x + s * (cw / 2 - 0.063), 0.185, z);
      b.box(0.018, 0.17, 0.022, pull, x - hinge * (cw / 2 - 0.035), 0.12 + tall * 0.58, z + 0.022, { r: 0.007, k: 'steel' });
      for (const dy of [0.012, 0.142]) b.box(0.014, 0.016, 0.024, pull, x - hinge * (cw / 2 - 0.035), 0.12 + tall * 0.58 + dy, z + 0.004, { k: 'steel' });
    } else if (lay[i] === 'v') {                       // where the motor breathes
      b.box(cw, tall, 0.03, shade(color, -0.04), x, 0.12, z - 0.02, { r: 0.008 });
      for (let k = 0; k < 6; k++) b.box(cw - 0.1, 0.018, 0.016, 0x3a3f42, x, 0.2 + k * 0.05, z - 0.002, { rx: 0.35 });
      b.box(cw - 0.1, 0.07, 0.008, 0xd8d2c0, x, 0.12 + tall - 0.14, z - 0.003, { k: 'steel' });
    } else for (let k = 0; k < 3; k++) {               // drawers, the lowest the deepest
      const hs = [0.44, 0.31, 0.25], y0 = 0.12 + tall * (k === 0 ? 0 : k === 1 ? 0.44 : 0.75), dh = tall * hs[k] - 0.014;
      b.box(cw, dh, 0.03, color, x, y0, z - 0.02, { r: 0.008 });
      b.box(Math.min(0.26, cw * 0.55), 0.018, 0.02, pull, x, y0 + dh * 0.62, z + 0.02, { r: 0.007, k: 'steel' });
      for (const s of [-1, 1]) b.box(0.014, 0.014, 0.022, pull, x + s * Math.min(0.11, cw * 0.23), y0 + dh * 0.62 + 0.002, z + 0.003, { k: 'steel' });
    }
  }
  for (const s of [-1, 1]) {
    b.box(0.014, y - 0.26, d - 0.26, color, s * (w / 2 + 0.003), 0.17, -0.02, { r: 0.004 });
    for (const dz of [-1, 1]) for (const dy of [0.2, y - 0.14]) b.cyl(0.011, 0.011, 0.008, pull, s * (w / 2 + 0.01), dy, dz * (d / 2 - 0.17), { rz: Math.PI / 2, seg: 6, k: 'steel' });
  }
}

/** A workbench base the industrial machines share: steel table with a dark plinth. */
function machineBase(b: Builder, w: number, d: number, trim: number) {
  cabinet(b, w, 0.82, d * 0.9, 0x5a6472, 'dkdv');
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.cyl(0.024, 0.028, 0.014, 0xb9c1c6, x * (w / 2 - 0.05), 0.92, z * (d / 2 - 0.07), { seg: 6, k: 'steel' });
  b.box(w + 0.08, 0.1, d, STEEL_D, 0, 0.82, 0, { r: 0.03, k: 'steel' });
  hazard(b, w - 0.1, 0.055, 0, 0.845, d * 0.5 - 0.002);
  b.box(w + 0.1, 0.02, 0.02, trim, 0, 0.8, d * 0.5 - 0.01);
}

// ---- industrial zone ------------------------------------------------------------------------

/** Stamping press: steel coil goes in on the left, pressed panels come out on the right. */
export function steelPress(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x3c5a78;
  machineBase(b, 2.5, 1.1, trim);
  // two columns, the crown and the ram hanging over the die
  for (const x of [-0.42, 0.42]) b.box(0.16, 1.55, 0.5, trim, x, 0.92, -0.18, { r: 0.03 });
  b.box(1.1, 0.42, 0.62, trim, 0, 2.42, -0.15, { r: 0.05 });
  b.box(0.9, 0.08, 0.5, HAZARD, 0, 2.84, -0.15);
  b.cyl(0.113, 0.113, 0.33, STEEL_D, 0, 2.12, -0.12, { seg: 12 });
  b.box(0.66, 0.1, 0.46, STEEL, 0, 0.92, -0.12, { r: 0.012, k: 'steel' });
  for (const x of [-0.27, 0.27]) for (const z of [-0.29, 0.05]) b.cyl(0.026, 0.026, 1.1, 0xd4dade, x, 1.02, z, { seg: 10, k: 'steel' });
  for (const x of [-1, 1]) {
    for (const y of [1.06, 1.42, 1.78, 2.14]) b.cyl(0.02, 0.02, 0.016, 0xc3c9cc, x * 0.42, y, 0.078, { rx: Math.PI / 2, seg: 6, k: 'steel' });
    b.box(0.1, 1.2, 0.012, shade(trim, -0.12), x * 0.42, 1.02, 0.074);
  }
  b.cyl(0.024, 0.024, 1.35, 0x26282f, 0.56, 1.08, -0.3, { seg: 8, k: 'rubber' });
  b.cyl(0.1, 0.1, 0.42, 0xc3c9cc, 0.78, 0.94, -0.36, { seg: 16, k: 'steel' });
  b.cyl(0.055, 0.055, 0.02, WHITE, 0.3, 2.62, 0.17, { rx: Math.PI / 2, seg: 14 });
  b.box(0.008, 0.04, 0.008, 0xe8503a, 0.3, 2.62, 0.185, { rz: 0.6 });
  // a light curtain and the two-hand buttons
  for (const x of [-0.36, 0.36]) b.box(0.04, 0.55, 0.04, 0xe8503a, x, 1.02, 0.2);
  b.box(0.5, 0.1, 0.16, DARK, 0, 0.92, 0.36);
  for (const x of [-0.14, 0.14]) b.cyl(0.035, 0.035, 0.04, 0x57c785, x, 1.02, 0.36, { seg: 8 });
  if (tier >= 1) b.box(1.16, 0.06, 0.66, ORANGE, 0, 2.86, -0.15);
}

/** Assembly line: rollers carry panels past an overhead arm that builds the appliance. */
export function assemblyLine(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x3c5a78;
  machineBase(b, 2.6, 1.0, trim);
  for (let i = 0; i < 9; i++) b.cyl(0.035, 0.035, 0.7, STEEL, -1.1 + i * 0.275, 0.94, 0, { rx: Math.PI / 2, seg: 12, k: 'steel' });
  for (const z of [-0.38, 0.38]) b.box(2.4, 0.09, 0.04, 0x8d979c, 0, 0.92, z, { r: 0.01, k: 'steel' });
  // gantry with a hanging tool head
  for (const x of [-0.5, 0.5]) b.box(0.1, 1.55, 0.1, trim, x, 0.92, -0.38);
  b.box(1.16, 0.14, 0.14, trim, 0, 2.47, -0.38);
  // an appliance half way through, its drum showing
  b.box(0.42, 0.44, 0.4, WHITE, 0, 0.94, 0.02, { r: 0.02 });
  b.cyl(0.13, 0.13, 0.02, 0x2a3a4c, 0, 1.15, 0.225, { rx: Math.PI / 2, seg: 22, k: 'glass' });
  b.torus(0.135, 0.018, 0xc3c9cc, 0, 1.15, 0.238, { seg: 22, rings: 6, k: 'steel' });
  b.box(0.36, 0.055, 0.012, 0xd9dee0, 0, 1.31, 0.222, { k: 'steel' });
  b.cyl(0.02, 0.02, 0.02, DARK, 0.13, 1.337, 0.235, { rx: Math.PI / 2, seg: 10 });
  for (const x of [-0.5, 0.5]) for (const y of [1.2, 1.7, 2.2]) b.box(0.112, 0.03, 0.112, shade(trim, 0.14), x, y, -0.38);
  b.cyl(0.018, 0.018, 0.6, 0x26282f, 0.12, 1.88, -0.32, { seg: 8, k: 'rubber' });
  // control panel at the end of the line
  b.box(0.3, 0.42, 0.12, DARK, 1.1, 1.3, -0.42, { r: 0.02 });
  b.box(0.22, 0.14, 0.02, 0x7cc7ea, 1.1, 1.52, -0.355);
  if (tier >= 1) b.box(0.08, 0.3, 0.08, 0x57c785, -1.2, 0.92, -0.42);
}

/** CNC mill: an enclosed cabinet with a window and a screen on the side. */
export function cncMill(b: Builder, tier: number) {
  const body = tier >= 2 ? 0x2b3e52 : 0x3c5a78;
  machineBase(b, 2.4, 1.1, ORANGE);
  b.box(1.07,1.21,.12,body,0,.94,-.42);
  for(const x of [-.475,.475]) b.box(.108,1.24,.82,body,x,.93,-.04,{r:.022});
  b.box(1.08,.15,.87,body,0,2.02,-.04,{r:.025});
  b.box(.84,.11,.52,STEEL_D,-.016,1.20,.044);
  b.box(.33,.075,.22,STEEL,0,1.31,.06,{r:.01,k:'steel'});
  for(const z of [-.12,.2]) b.box(.8,.024,.03,0xd4dade,-.016,1.31,z,{k:'steel'});
  b.cyl(.075,.075,.34,0xc3c9cc,0,1.7,-.02,{seg:16,k:'steel'}); b.cyl(.03,.045,.1,STEEL_D,0,1.6,-.02,{seg:12,k:'steel'}); b.cyl(.013,.013,.1,0xe8e8e2,0,1.5,-.02,{seg:8,k:'steel'});
  for(const x of [-.475,.475]) for(let i=0;i<5;i++) b.box(.114,.014,.4,0x26282f,x,1.72+i*.045,-.1);
  b.cyl(.016,.016,.34,0x2b7fb0,.17,1.62,.02,{rz:.35,seg:8,k:'rubber'});
  // screen and buttons
  b.box(0.2, 0.42, 0.06, DARK, 0.44, 1.32, 0.42, { r: 0.02 });
  b.box(0.15, 0.13, 0.015, 0x57c785, 0.44, 1.56, 0.455);
  for (let i = 0; i < 3; i++) b.box(0.035, 0.035, 0.02, [0xe8503a, 0xffc23d, 0x4c8df6][i], 0.39 + i * 0.05, 1.4, 0.455);
  // light tower
  b.cyl(0.03, 0.03, 0.3, STEEL_D, 0.38, 2.17, -0.38, { seg: 6 });
  [0xe8503a, 0xffc23d, 0x57c785].forEach((c, i) => b.cyl(0.06, 0.06, 0.08, c, 0.38, 2.47 + i * 0.085, -0.38, { seg: 8 }));
}

/** Robot cell: an orange arm on a turntable behind a low safety rail. */
export function robotCell(b: Builder, tier: number) {
  machineBase(b, 2.6, 1.1, tier >= 2 ? GOLD : 0x3c5a78);
  b.cyl(0.26, 0.3, 0.14, DARK, 0, 0.92, -0.18, { seg: 14 });
  // safety rail behind and to the sides
  for (const x of [-1.25, -0.4, 0.4, 1.25]) b.box(0.05, 1.0, 0.05, HAZARD, x, 0.92, -0.5);
  b.box(2.55, 0.05, 0.05, HAZARD, 0, 1.86, -0.5);
  b.box(2.55, 0.05, 0.05, HAZARD, 0, 1.4, -0.5);
  // a teach pendant on a hook
  b.box(0.16, 0.22, 0.05, DARK, -1.25, 1.3, -0.44, { r: 0.02 });
  b.box(0.1, 0.08, 0.01, 0x7cc7ea, -1.25, 1.38, -0.41);
}

/** Inbound dock door: a roll-up shutter in the back wall, a dock plate and bumpers. */
export function inboundDoor(b: Builder) {
  b.box(2.6, 0.04, 1.5, 0x8d939b, 0, 0, 0.05);
  hazard(b, 2.4, 0.03, 0, 0.04, 0.8);
  b.box(2.4, 0.03, 0.12, HAZARD, 0, 0.04, -0.5);
  // the frame and the shutter, partly rolled up
  for (const x of [-1.25, 1.25]) b.box(0.16, 2.7, 0.24, 0x5a6472, x, 0, -0.5);
  b.box(2.66, 0.36, 0.3, 0x5a6472, 0, 2.6, -0.5, { r: 0.04 });
  b.box(2.34, 2.65, 0.04, 0x2b3439, 0, 0, -0.6);
  for (const x of [-1.05, 1.05]) b.box(0.24, 0.32, 0.2, 0x26282f, x, 0.15, -0.36, { r: 0.04 });
  // signal light
  b.box(0.24, 0.12, 0.12, DARK, 1.1, 2.98, -0.42);
  b.sphere(0.05, 0x57c785, 1.04, 3.04, -0.35, { seg: 8 });
  b.sphere(0.05, 0xe8503a, 1.16, 3.04, -0.35, { seg: 8 });
}

/** Parcel sorter: pallets are broken down on the left, parcels ride the belt to the tray on the right. */
export function parcelSorter(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x1f6f78;
  // the floor bay where pallets wait, marked out in yellow
  b.box(1.0, 0.02, 1.0, 0x8d939b, -0.95, 0, 0.25);
  for (const z of [-0.24, 0.74]) b.box(1.0, 0.025, 0.05, HAZARD, -0.95, 0.01, z);
  for (const x of [-1.43, -0.47]) b.box(0.05, 0.025, 1.0, HAZARD, x, 0.01, 0.25);
  // belt table
  b.box(1.9, 0.74, 0.8, 0x5a6472, 0.45, 0, -0.05, { r: 0.04 });
  b.box(1.96, 0.08, 0.86, STEEL_D, 0.45, 0.74, -0.05, { r: 0.03 });
  b.box(1.3, 0.025, 0.5, 0x26282f, 0.2, 0.82, -0.05);
  for (const z of [-0.33, 0.23]) b.box(1.3, 0.08, 0.04, trim, 0.2, 0.82, z);
  // scanner arch with its red line
  for (const z of [-0.36, 0.26]) b.box(0.08, 0.7, 0.08, DARK, 0.0, 0.82, z);
  b.box(0.12, 0.12, 0.7, trim, 0.0, 1.52, -0.05, { r: 0.03 });
  b.box(0.02, 0.02, 0.5, 0xe8503a, 0.0, 1.45, -0.05);
  // Loading rollers lead into the scanner. The moving carton belongs to DepotMotion.
  for (let i = 0; i < 5; i++) b.cyl(.033, .033, .45, STEEL, -.41 + i*.23, .594, -.05, {rx: Math.PI/2, seg: 8});
  b.box(.61, .22, .045, trim, .68, .42, .365);
  b.box(.46, .035, .014, 0xf5d584, .68, .514, .396);
  b.box(0.36, 0.26, 0.05, DARK, 1.15, 1.1, -0.42, { r: 0.02 });
  b.box(0.3, 0.2, 0.01, 0x7cc7ea, 1.15, 1.13, -0.39);
  b.box(0.05, 0.3, 0.05, STEEL_D, 1.15, 0.82, -0.42);
}

/** Overhead conveyor from x0 to x1 at height y, in the business's own coordinates. */
export function conveyor(b: Builder, x0: number, x1: number, y: number, z: number) {
  const a = Math.min(x0, x1);
  const c = Math.max(x0, x1);
  const len = c - a;
  const mid = (a + c) / 2;
  b.box(len + 0.4, 0.1, 0.5, 0x3a3e4a, mid, y - 0.1, z);
  b.box(len + 0.3, 0.03, 0.4, 0x26282f, mid, y, z);
  for (const s of [-1, 1]) b.box(len + 0.4, 0.12, 0.04, HAZARD, mid, y - 0.02, z + s * 0.25);
  const rollers = Math.max(2, Math.round(len / 0.5));
  for (let i = 0; i <= rollers; i++) b.cyl(0.035, 0.035, 0.44, STEEL_D, a - 0.1 + (i * (len + 0.2)) / rollers, y - 0.06, z, { rx: Math.PI / 2, seg: 6 });
  // drop chutes at both ends
  for (const x of [x0, x1]) {
    b.box(0.5, 0.28, 0.5, STEEL_D, x, y - 0.38, z, { r: 0.03 });
    b.box(0.36, 0.3, 0.36, 0x5a6472, x, y - 0.66, z);
  }
  // posts down to the floor behind the machines
  const posts = Math.max(2, Math.ceil(len / 3) + 1);
  for (let i = 0; i < posts; i++) {
    const x = a + (i * len) / (posts - 1);
    b.box(0.08, y - 0.1, 0.08, 0x5a6472, x, 0, z - 0.42);
    b.box(0.08, 0.08, 0.42, 0x5a6472, x, y - 0.16, z - 0.21);
  }
}

const truckCache = new Map<number, THREE.BufferGeometry>();

/** Articulated lorry: a cab and a long box trailer. Faces +z. */
export function truckMesh(color: number): THREE.Mesh {
  let g = truckCache.get(color);
  if (!g) {
    const b = new Builder();
    // Rear door frame, hinges, tie bars and aerodynamic cab fairing.
    b.box(2.1,.56,1.48,color,0,2.37,2.24,{r:.26});
    b.box(2.28,.16,.22,0x39414a,0,.49,-3.34,{r:.06});
    for(const side of [-1,1]){
      b.box(1.04,1.90,.045,0xd6dfe2,side*.545,1.12,-3.36);
      b.box(.045,1.91,.07,0x4c6073,side*.23,1.12,-3.408);
      b.box(.24,.07,.08,0x425360,side*.33,1.32,-3.43);
      for(const y of [1.25,2.02,2.85]) b.box(.17,.08,.07,0x83919c,side*1,y,-3.41);
      b.box(.19,.38,.18,0x273745,side*1.16,1.64,2.89,{r:.06});

    }
    b.box(2.3, 2.45, 4.9, 0xf0dfbf, 0, 0.7, -0.9, { r: 0.155 });
    b.box(2.32, 0.34, 4.92, color, 0, 0.72, -0.9);
    // A winged freight badge sits proud of the wooden battens.
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)b.box(.03,.096,3.49-i*.398,color,side*1.202,2.31-i*.15,-.9);
      b.cyl(.531,.531,.06,color,side*1.217,2.17,-.9,{rz:Math.PI/2,seg:20});
      b.torus(.445,.024,0xffe5b8,side*1.253,2.2,-.9,{ry:Math.PI/2,seg:20,rings:4});
      for(let j=0;j<4;j++)b.box(.024,.59,.106,0xffdfa4,side*1.261,1.905,-.9,{rx:j*Math.PI/4});
    }
    b.box(2.2, 0.16, 4.8, 0x30333d, 0, 0.55, -0.9);
    runningGear(b,color,1.19,.42,[-2.79,-1.89,2.55],true);
    for(const side of [-1,1]){
      b.box(.18,.12,2.12,0x464041,side*1.11,.866,-2.34,{r:.048});
      b.box(.26,.118,1.87,0xa4a09a,side*.983,.42,-.31,{r:.054});
      b.box(.228,.375,1.12,0x464041,side*.997,.554,.15,{r:.09});
      b.box(.16,.1,.62,0xe3d4b7,side*1.083,.49,1.837,{r:.036});
      b.box(.063,.085,4.63,0xa76132,side*1.166,2.94,-.9);
      for(let i=0;i<7;i++)b.box(.062,1.29,.055,0xb99768,side*1.154,1.08,-2.956+i*.67);
    }
    // cab
    b.box(2.2, 1.9, 1.6, color, 0, 0.55, 2.4, { r: 0.18 });
    b.box(2.0, 0.7, 0.08, 0x2a3a4c, 0, 1.55, 3.2, { r: 0.03 });
    b.box(2.24, 0.62, 0.9, 0x2a3a4c, 0, 1.55, 2.5, { r: 0.04 });
    b.box(2.24,.13,.45,0xffedc2,0,2.256,3.058,{r:.063});
    b.box(.064,.705,.045,0xf7dfb4,0,1.546,3.255);
    b.box(2.17,.151,.203,0xe0d9c6,0,.497,3.218,{r:.07});
    grille(b,3.234,1.081,1.081,.789,true);
    headlamps(b,.783,1.013,3.232,.202);
    for(let i=-2;i<=2;i++)b.sphere(.057,0xff9c42,i*.377,2.481,2.984,{seg:8});
    for (const x of [-0.9, 0.9]) b.box(0.3, 0.16, 0.06, 0xe5484d, x, 0.9, -3.37, { r: 0.03 });
    b.box(0.12, 0.5, 0.12, 0x9aa4b0, -0.85, 2.45, 1.75);
    g = b.geometry();
    truckCache.set(color, g);
  }
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true;
  const shadow=carGroundShadow();
  shadow.scale.set(1.29,1,1.79);
  m.add(shadow);
  return m;
}

/** The same cab with an open bed behind it, for a container. Faces +z; the bed is 0.86 above the road. */
const flatbeds = new Map<number, THREE.Mesh>();
export function flatbedMesh(color: number): THREE.Mesh {
  const made = flatbeds.get(color); if (made) return made.clone();
  const b = new Builder();
  b.box(2.1, 0.16, 4.95, 0x6e5642, 0, 0.7, -0.92); b.box(2.24, 0.14, 5, 0x30333d, 0, 0.58, -0.92, { r: 0.04 });
  for (const side of [-1, 1]) { b.box(0.08, 0.2, 5.0, color, side * 1.12, 0.6, -0.92, { r: 0.02 }); for (const z of [-3.2, 1.36]) b.box(0.2, 0.12, 0.2, 0xe0b45a, side * 0.98, 0.78, z); b.box(0.24, 0.36, 1.1, 0x464041, side, 0.36, 0.2, { r: 0.08 }); b.box(0.3, 0.16, 0.06, 0xe5484d, side * 0.85, 0.66, -3.43, { r: 0.03 }); b.box(0.19, 0.38, 0.18, 0x273745, side * 1.16, 1.64, 2.89, { r: 0.06 }); }
  runningGear(b, color, 1.19, 0.42, [-2.79, -1.89, 2.55], true);
  b.box(2.2, 1.9, 1.6, color, 0, 0.55, 2.4, { r: 0.18 }); b.box(2.0, 0.3, 1.2, color, 0, 2.38, 2.3, { r: 0.14 });
  b.box(2.0, 0.7, 0.08, 0x2a3a4c, 0, 1.55, 3.2, { r: 0.03 }); b.box(2.24, 0.62, 0.9, 0x2a3a4c, 0, 1.55, 2.5, { r: 0.04 }); b.box(2.24, 0.13, 0.45, 0xffedc2, 0, 2.256, 3.058, { r: 0.06 });
  b.box(2.17, 0.15, 0.2, 0xe0d9c6, 0, 0.497, 3.218, { r: 0.07 }); grille(b, 3.234, 1.081, 1.081, 0.789, true); headlamps(b, 0.783, 1.013, 3.232, 0.202); b.cyl(0.07, 0.07, 1.5, 0x9aa4b0, -0.95, 1.2, 1.5, { seg: 7 });
  const m = b.mesh(MAT.solid, true), shadow = carGroundShadow(); shadow.scale.set(1.29, 1, 1.79); m.add(shadow); flatbeds.set(color, m); return m.clone();
}

let forkliftGeo: THREE.BufferGeometry | null = null;

/** A small forklift with an overhead guard; the forks stick out at +z. */
export function forkliftMesh(): THREE.Mesh {
  if (!forkliftGeo) {
    const b = new Builder();
    b.box(0.98, 0.5, 1.3, HAZARD, 0, 0.18, -0.15, { r: 0.08 });
    b.box(1.01, 0.42, 0.38, 0x3a3e4a, 0, 0.22, -0.72, { r: 0.08 });
    b.box(0.5, 0.12, 0.42, 0x26282f, 0, 0.68, -0.32, { r: 0.04 });
    b.box(0.5, 0.42, 0.1, 0x26282f, 0, 0.68, -0.55, { r: 0.04 });
    for (const x of [-0.46, 0.46]) for (const z of [-0.6, 0.3]) {
      b.cyl(0.2, 0.2, 0.18, 0x24262e, x, 0.2, z, { rz: Math.PI / 2, seg: 10 });
    }
    // overhead guard
    for (const x of [-0.42, 0.42]) for (const z of [-0.62, 0.22]) b.box(0.05, 1.3, 0.05, 0x3a3e4a, x, 0.68, z);
    b.box(0.92, 0.05, 0.92, 0x3a3e4a, 0, 1.98, -0.2);
    // mast and forks
    for (const x of [-0.3, 0.3]) b.box(0.08, 1.9, 0.08, 0x5a6472, x, 0.06, 0.55);
    b.box(0.68, 0.08, 0.08, 0x5a6472, 0, 1.9, 0.55);
    b.box(0.68, 0.36, 0.05, 0x3a3e4a, 0, 0.1, 0.62);
    for (const x of [-0.18, 0.18]) b.box(0.08, 0.05, 0.75, 0x9aa4b0, x, 0.1, 0.98);
    b.box(0.12, 0.08, 0.12, 0xffa23a, 0, 2.03, -0.5);
    forkliftGeo = b.geometry();
  }
  const m = new THREE.Mesh(forkliftGeo, MAT.solid);
  m.castShadow = true;
  return m;
}

export type WorkLight = [x: number, y: number, z: number];

// The control bezel and the lit lens share a socket. +z is the face the operator sees.
export const heatPilots = {
  grill: [0.20, 0.76, 0.523],
  fryer: [-0.16, 0.75, 0.526],
  oven: [0.035, 1.80, 0.499],
} as const;

function pilotSocket(b: Builder, [x, y, z]: readonly [number, number, number]) {
  b.cyl(0.043, 0.043, 0.026, 0x41474a, x, y - 0.013, z, { rx: Math.PI / 2, seg: 10 });
  b.cyl(0.029, 0.029, 0.012, 0x694527, x, y - 0.006, z + 0.017, { rx: Math.PI / 2, seg: 10 });
}

function controlKnob(b: Builder, x: number, y: number, z: number) {
  b.cyl(0.083, 0.083, 0.036, 0x8b9394, x, y - 0.018, z, { rx: Math.PI / 2, seg: 12 });
  b.cyl(0.062, 0.068, 0.071, 0x303639, x, y - 0.036, z + 0.039, { rx: Math.PI / 2, seg: 10 });
  b.box(0.014, 0.036, 0.008, 0xe5decd, x - 0.012, y + 0.009, z + 0.077, { rz: 0.32 });
}

/** Rear intake and shielded work light. All parts stay behind the cooking surface. */
function rangeBackguard(b: Builder, x: number, width: number, tier: number): WorkLight {
  const top = tier >= 1 ? 1.61 : 1.37;
  b.box(width, top - 0.94, 0.10, 0xa3afb0, x, 0.94, -0.46);
  if (tier >= 1) {
    b.box(width - 0.14, 0.27, 0.047, 0x495454, x, 1.29, -0.397);
    for (let i = 0; i < 4; i++)
      b.box(width - 0.19, 0.025, 0.055, 0x818d8e, x, 1.31 + i * 0.063, -0.367, { rx: -0.36 });
  }
  b.box(width, 0.070, 0.17, tier >= 2 ? 0xb69e76 : 0x859296, x, top - 0.015, -0.431, { r: 0.015 });
  const light: WorkLight = [x, top - 0.028, -0.369];
  b.box(width * 0.57, 0.019, 0.034, 0xe3d6ae, ...light);
  return light;
}

export function grill(b: Builder, tier: number) {
  // Feet, folded cabinet, grease drawer and the operator's controls.
  for (const x of [-0.84, 0.84]) for (const z of [-0.35, 0.35])
    b.cyl(0.057, 0.073, 0.14, 0x41484a, x, 0, z, { seg: 8 });
  b.box(2.04, 0.73, 0.98, 0x818b8e, 0, 0.13, 0, { r: 0.036 });
  b.box(2.16, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.025 });
  b.box(2.0, 0.195, 0.055, 0xb2bbbc, 0, 0.66, 0.481);
  for (const x of [-0.80, -0.45, -0.10]) controlKnob(b, x, 0.756, 0.513);
  pilotSocket(b, heatPilots.grill);
  b.box(0.96, 0.22, 0.025, 0x485258, -0.44, 0.349, 0.492);
  b.box(0.91, 0.18, 0.032, 0x939d9f, -0.44, 0.368, 0.507);
  b.box(0.33, 0.035, 0.075, DARK, -0.44, 0.48, 0.546);
  for (let i = 0; i < 4; i++) b.box(0.43, 0.026, 0.017, 0x424c50, 0.66, 0.28 + i * 0.067, 0.493);
  // Cast-iron bars sit above the gas jets. The pass on the right stays clear for finished burgers.
  b.box(1.20, 0.027, 0.81, 0x282a2e, -0.42, 0.94, 0);
  for (const x of [-0.996, 0.156]) b.box(0.052, 0.13, 0.79, 0x383a3e, x, 0.968, 0);
  for (let i = 0; i < 12; i++) b.box(0.049, 0.052, 0.70, 0x414449, -0.95 + i * 0.096, 1.088, -0.025, { r: 0.009 });
  b.box(1.16, 0.035, 0.028, 0x4c4c4c, -0.42, 0.97, 0.398);
  b.box(0.74, 0.017, 0.76, 0x939fa3, 0.62, 0.94, 0.05, { r: 0.008 });
  for (const x of [0.258, 0.982]) b.box(0.018, 0.044, 0.76, STEEL, x, 0.953, 0.05);
  b.box(0.74, 0.044, 0.02, STEEL, 0.62, 0.953, -0.325);
  return rangeBackguard(b, -0.42, 1.28, tier);
}

export function espresso(b: Builder, tier: number) {
  const body = tier >= 2 ? 0x1f2430 : 0xc9463a;
  cabinet(b, 2.4, 0.86, 1.0, 0x6b4a36, 'dkkd');
  b.box(2.46, 0.08, 1.06, 0xf4ead9, 0, 0.86, 0, { r: 0.03 });
  b.box(2.42, 0.08, 0.04, 0x2f7d67, 0, 0.66, 0.5);
  // Boiler and brew head bridge the open drip tray; the cups sit underneath the groups.
  b.box(0.99, 0.52, 0.34, body, -0.08, 0.94, -0.22, { r: 0.06 });
  for (const x of [-0.53, 0.37]) b.box(0.092, 0.40, 0.46, body, x, 0.97, -0.045, { r: 0.035 });
  b.box(1.04, 0.21, 0.66, body, -0.08, 1.35, -0.08, { r: 0.055 });
  b.box(1.04, 0.054, 0.66, STEEL, -0.08, 1.56, -0.08, { r: 0.018 });
  b.box(0.9, 0.04, 0.42, STEEL_D, -0.08, 0.945, 0.22);
  for (let i = 0; i < 5; i++) b.box(0.78, 0.012, 0.016, 0x485158, -0.08, 0.985, 0.10 + i * 0.066);
  for (const x of [-0.33, 0.17]) {
    b.cyl(0.08, 0.065, 0.09, STEEL, x, 1.26, 0.235, { seg: 10 });
    b.cyl(0.055, 0.055, 0.10, 0x515a5b, x, 1.18, 0.285, { seg: 8 });
    b.cyl(0.08, 0.06, 0.14, WHITE, x, 1.0, 0.3, { seg: 10 });
    b.cyl(0.068, 0.068, 0.008, 0x695043, x, 1.136, 0.3, { seg: 10 });
  }
  // Group handles, analog pressure gauge, steam lance and milk pitcher.
  b.cyl(0.078, 0.078, 0.03, 0xd9cbb4, -0.33, 1.395, 0.263, { rx: Math.PI / 2, seg: 12 });
  b.box(0.013, 0.051, 0.012, 0x4f433b, -0.338, 1.422, 0.282, { rz: 0.48 });
  for (const x of [-0.33, 0.17]) {
    b.box(0.035, 0.031, 0.13, STEEL, x, 1.28, 0.331);
    b.box(0.046, 0.044, 0.14, 0x383736, x, 1.27, 0.425, { r: 0.012 });
  }
  b.box(0.029, 0.24, 0.029, STEEL, 0.38, 1.16, 0.30, { rz: -0.14 });
  b.cyl(0.084, 0.071, 0.16, STEEL_D, 0.38, 0.997, 0.33, { seg: 10 });
  b.cyl(0.065, 0.065, 0.009, 0xe5dbca, 0.38, 1.15, 0.33, { seg: 10 });
  // The warming rail wraps around inverted cups; the grinder sits beside the machine.
  b.box(0.94, 0.08, 0.025, STEEL_D, -0.08, 1.61, -0.35);
  for (const x of [-0.54, 0.38]) b.box(0.025, 0.08, 0.43, STEEL_D, x, 1.61, -0.15);
  const cups = tier >= 2 ? 3 : tier >= 1 ? 2 : 1;
  for (let i = 0; i < cups; i++) {
    const x = -0.33 + i * 0.235;
    b.cyl(0.061, 0.092, 0.12, WHITE, x, 1.614, -0.11, { seg: 10 });
    b.torus(0.039, 0.012, WHITE, x + 0.083, 1.666, -0.11, { seg: 9, rings: 4 });
  }
  b.box(0.28, 0.275, 0.24, 0x525b5b, -0.90, 0.94, -0.365, { r: 0.025 });
  b.cyl(0.135, 0.077, 0.19, 0x81664d, -0.90, 1.212, -0.36, { seg: 12 });
  b.cyl(0.142, 0.142, 0.028, 0x393e3e, -0.90, 1.4, -0.36, { seg: 12 });
  // input shelf and output tray
  b.box(0.52, 0.035, 0.7, WOOD_D, -0.88, 0.94, 0.05, { r: 0.015 });
  b.box(0.7, 0.035, 0.74, STEEL_D, 0.8, 0.94, 0.05, { r: 0.015 });
  if (tier >= 1) b.box(0.98, 0.035, 0.025, tier >= 2 ? 0xb69e76 : STEEL_D, -0.08, 1.503, 0.254);
  const light: WorkLight = [-0.08, 1.34, 0.184];
  b.box(0.61, 0.014, 0.058, 0xe4d6af, ...light);
  return light;
}

export function oven(b: Builder, tier: number) {
  b.box(1.4, 1.9, 0.95, 0x4a4f5c, -0.42, 0, 0, { r: 0.07 });
  b.box(1.1, 0.55, 0.06, 0x313238, -0.42, 1.12, 0.46, { r: 0.04 });
  b.box(1.1, 0.55, 0.06, 0x313238, -0.42, 0.4, 0.46, { r: 0.04 });
  b.box(0.9, 0.05, 0.08, STEEL, -0.42, 1.72, 0.5);
  b.box(0.9, 0.05, 0.08, STEEL, -0.42, 1.0, 0.5);
  b.box(1.12, 0.13, 0.035, tier >= 2 ? 0xb5a58b : STEEL_D, -0.42, 1.755, 0.472);
  controlKnob(b, -0.83, 1.815, 0.493);
  b.box(0.28, 0.08, 0.018, 0x354a47, -0.50, 1.778, 0.498);
  pilotSocket(b, heatPilots.oven);
  b.box(0.3, 0.5, 0.3, 0x5b606e, -0.42, 1.9, -0.2);
  for (const y of [0.46,1.18]) {
    b.box(.94,.39,.018,0x503d34,-.42,y,.499,{r:.025});
    for(const dy of [.04,.20]) b.box(.88,.023,.024,STEEL_D,-.42,y+dy,.516);
  }
  // cooling rack table
  b.box(0.84, 0.06, 0.9, WOOD, 0.72, 0.88, 0, { r: 0.02 });
  for (const [x, z] of [[0.36, -0.38], [1.08, -0.38], [0.36, 0.38], [1.08, 0.38]]) b.box(0.07, 0.88, 0.07, WOOD_D, x, 0, z);
  b.box(0.72, 0.03, 0.74, STEEL_D, 0.72, 0.94, 0.05);
  if (tier >= 1) b.box(0.8, 0.04, 0.8, WOOD_D, 0.72, 0.4, 0);
}

export function crates(b: Builder) {
  b.box(1.9, 0.14, 1.4, WOOD_D, 0, 0, 0);
  b.box(0.9, 0.46, 0.8, WOOD, 0.35, 0.14, 0.25, { r: 0.03 });
  b.box(0.94, 0.05, 0.84, WOOD_D, 0.35, 0.57, 0.25);
  for (let i = 0; i < 3; i++) b.box(0.7, 0.26, 0.5, i % 2 ? 0xc9a26b : 0xbd9560, -0.5, 0.14 + i * 0.25, -0.2 + (i % 2) * 0.08, { r: 0.09, ry: i * 0.2 });
  b.box(0.7, 0.26, 0.5, 0xc9a26b, 0.4, 0.14, -0.42, { r: 0.09, ry: 0.1 });
  b.box(0.3, 0.14, 0.02, 0x7a4a2a, -0.5, 0.2, 0.06);
}

/** Dough bench with a stand mixer. */
export function mixer(b: Builder, tier: number) {
  const body = tier >= 2 ? GOLD : 0xe4572e;
  cabinet(b, 2.0, 0.86, 1.0, 0xe9e2d4, 'dkd');
  b.box(2.06, 0.08, 1.06, WOOD, 0, 0.86, 0, { r: 0.03 });
  b.box(0.5, 0.1, 0.62, body, -0.58, 0.94, 0, { r: 0.04 });
  b.box(0.22, 0.56, 0.26, body, -0.58, 1.02, -0.22, { r: 0.05 });
  b.box(0.3, 0.2, 0.62, body, -0.58, 1.5, -0.02, { r: 0.08 });
  b.lathe([[0.1, 0], [0.13, 0.012], [0.2, 0.07], [0.243, 0.17], [0.25, 0.262], [0.262, 0.27], [0.25, 0.276], [0.236, 0.262], [0.22, 0.16], [0.12, 0.05], [0, 0.04]], STEEL, -0.58, 1.04, 0.1, { seg: 22, k: 'steel' });
  b.sphere(0.2, 0xf3e6c8, -0.58, 1.17, 0.1, { sy: 0.4, seg: 14, rings: 6, k: 'cloth' });
  b.torus(0.075, 0.013, STEEL, -0.808, 1.2, 0.2, { seg: 12, rings: 5, sy: 1.2, ry: 0.5, k: 'steel' });
  b.cyl(0.05, 0.06, 0.05, STEEL, -0.58, 1.46, 0.1, { seg: 14, k: 'steel' });
  b.cyl(0.016, 0.016, 0.2, STEEL_D, -0.58, 1.27, 0.1, { seg: 8, k: 'steel' });
  b.torus(0.07, 0.012, STEEL, -0.58, 1.27, 0.1, { seg: 12, rings: 5, sy: 1.25, k: 'steel' });
  b.box(0.306, 0.022, 0.6, STEEL, -0.58, 1.585, -0.02, { r: 0.008, k: 'steel' });
  b.cyl(0.034, 0.034, 0.03, STEEL, -0.42, 1.6, -0.18, { rz: Math.PI / 2, seg: 12, k: 'steel' });
  b.box(0.05, 0.012, 0.012, 0x33332f, -0.397, 1.6, -0.18, { rz: Math.PI / 2 });
  // flour sack and floured board
  b.box(0.34, 0.44, 0.3, 0xf3ead8, -0.05, 0.94, -0.28, { r: 0.09 });
  b.box(0.2, 0.1, 0.02, 0xc8402f, -0.05, 1.1, -0.125);
  b.box(0.86, 0.03, 0.82, 0xe2c08d, 0.52, 0.94, 0.05, { r: 0.01, k: 'wood' });
  b.cyl(0.032, 0.032, 0.34, 0xc9955a, 0.5, 0.996, -0.27, { rz: Math.PI / 2, seg: 12, k: 'wood' });
  for (const x of [0.235, 0.765]) b.cyl(0.013, 0.018, 0.08, 0x7b5230, x + (x < 0.5 ? -0.02 : 0.02), 1.0, -0.27, { rz: Math.PI / 2, seg: 8, k: 'wood' });
  if (tier >= 1) b.box(0.24, 0.18, 0.16, STEEL, 0.13, 0.94, 0.36, { r: 0.02, k: 'steel' });
}

/** Brick dome oven with a dough shelf on the left and a serving board on the right. */
export function pizzaOven(b: Builder, tier: number) {
  const cx = -0.05, spring = 1.15;
  // A log bay under the hearth leaves the split ends visible between masonry piers.
  b.box(1.335, 0.9, 0.79, 0x95593f, cx, 0, -0.15, { r: 0.035 });
  for (const x of [-0.62, 0.52]) b.box(0.22, 0.90, 0.39, 0xb8704e, x, 0, 0.355);
  b.box(0.94, 0.61, 0.035, 0x43352d, cx, 0.13, 0.26);
  b.box(1.36, 0.16, 0.35, 0xb8704e, cx, 0.74, 0.38);
  b.box(1.39, 0.11, 0.36, 0x916346, cx, 0, 0.38);
  for (let i = 0; i < 7; i++) {
    const x = cx - (i < 4 ? 0.32 : 0.21) + (i % 4) * 0.21;
    const y = i < 4 ? 0.212 : 0.383;
    b.cyl(0.109, 0.115, 0.27, 0x634530, x, y - 0.135, 0.392, { rx: Math.PI / 2, seg: 7 });
    b.cyl(0.09, 0.09, 0.012, i % 2 ? 0xb68553 : 0xc59560, x, y - 0.006, 0.528, { rx: Math.PI / 2, seg: 7 });
  }
  b.box(1.46, 0.10, 1.16, 0xd2b798, cx, 0.90, 0, { r: 0.025 });
  b.dome(0.644, 0xa08270, cx, 1.0, -0.06, Math.PI / 2, { sy: 0.95, seg: 24 });
  const courses = [5, 9, 13, 16];
  const clay = [0xaf694d, 0xb77353, 0xb26c50, 0xa9634b];
  courses.forEach((bricks, row) => {
    const step = Math.PI * 2 / bricks;
    const height = Math.PI / (2 * courses.length);
    for (let i = 0; i < bricks; i++) {
      const face = new THREE.SphereGeometry(0.666, 4, 3,
        (i + (row % 2) * 0.5) * step + 0.010, step - 0.020, row * height + 0.008, height - 0.016);
      b.custom(face, clay[(i + row * 3) % clay.length], cx, 1.0, -0.06, { sy: 0.95 });
    }
  });
  // The front arch has depth. Its inset back and hearth sit behind the fire.
  const opening: [number, number][] = [[-0.344, -0.14], [0.344, -0.14]];
  for (let i = 0; i <= 10; i++) {
    const angle = i * Math.PI / 10;
    opening.push([0.344 * Math.cos(angle), 0.24 * Math.sin(angle)]);
  }
  b.fin(opening, 0.04, 0x32271f, cx, spring, 0.588);
  for (const x of [cx - 0.402, cx + 0.402]) b.box(0.117, 0.15, 0.24, 0xcd976a, x, 1.0, 0.594);
  for (let i = 0; i < 9; i++) {
    const lo = (i + 0.015) * Math.PI / 9, hi = (i + 0.985) * Math.PI / 9;
    b.fin([[0.343 * Math.cos(lo), 0.24 * Math.sin(lo)], [0.463 * Math.cos(lo), 0.337 * Math.sin(lo)],
      [0.463 * Math.cos(hi), 0.337 * Math.sin(hi)], [0.343 * Math.cos(hi), 0.24 * Math.sin(hi)]],
      0.24, i % 3 === 1 ? 0xd7ac80 : 0xc99970, cx, spring, 0.594);
  }
  b.box(0.96, 0.068, 0.39, 0xb29579, cx, 0.982, 0.60, { r: 0.016 });
  for (const x of [-0.23, 0.02, 0.20]) b.box(0.19, 0.055, 0.07, 0x563b2d, x, 1.05, 0.656, { ry: 0.18 });
  b.cyl(0.17, 0.21, 0.13, 0x725d4f, cx, 1.49, -0.32, { seg: 12 });
  b.cyl(0.132, 0.132, 0.66, 0x65696a, cx, 1.61, -0.32, { seg: 12 });
  b.cyl(0.15, 0.15, 0.045, tier >= 2 ? 0xb7a37e : STEEL_D, cx, 2.255, -0.32, { seg: 12 });
  b.cyl(0.114, 0.114, 0.012, 0x333738, cx, 2.295, -0.32, { seg: 12 });
  if (tier >= 1) b.box(0.69, 0.019, 0.48, 0xb9a281, 1.0, 0.96, 0.04, { r: 0.008 });
  for (const x of [-1.08, 1.0]) {
    const w = x < 0 ? 0.56 : 0.82;
    for (const side of [-1, 1]) for (const end of [-1, 1])
      b.box(0.065, 0.9, 0.065, 0x776b5b, x + side * (w / 2 - 0.045), 0, end * 0.426);
    b.box(w - 0.02, 0.045, 0.89, 0xa39279, x, 0.23, 0);
    b.box(w + 0.06, 0.06, 0.98, x < 0 ? WOOD : 0xbba78c, x, 0.9, 0, { r: 0.02 });
  }
}

/** Twin-basket fryer with a glazing rack. */
export function fryer(b: Builder, tier: number) {
  b.box(1.2, 0.9, 1.0, STEEL_D, -0.45, 0, 0, { r: 0.05 });
  b.box(1.26, 0.06, 1.06, STEEL, -0.45, 0.9, 0, { r: 0.02 });
  for (const x of [-0.74, -0.16]) {
    b.box(0.46, 0.035, 0.7, 0xaa7941, x, 0.95, 0);
    for (const dx of [-0.218, 0.218]) b.box(0.024, 0.085, 0.66, STEEL, x + dx, 0.977, 0);
    for (const dz of [-0.32, 0.32]) b.box(0.45, 0.06, 0.026, STEEL, x, 1.0, dz);
    for (let i = 0; i < 5; i++) b.box(0.015, 0.016, 0.64, 0x9c9990, x - 0.16 + i * 0.08, 0.988, 0);
    for (let i = 0; i < 6; i++) b.box(0.43, 0.012, 0.015, 0xb8b4a7, x, 1.002, -0.25 + i * 0.1);
    for (const dx of [-0.049, 0.049]) b.box(0.018, 0.03, 0.15, STEEL, x + dx, 1.056, 0.361, { rx: -0.32 });
    b.box(0.112, 0.055, 0.17, 0x353b3f, x, 1.083, 0.474, { rx: -0.17, r: 0.015 });
  }
  b.box(1.13, 0.23, 0.040, STEEL, -0.45, 0.635, 0.494);
  controlKnob(b, -0.76, 0.75, 0.517);
  controlKnob(b, -0.46, 0.75, 0.517);
  pilotSocket(b, heatPilots.fryer);
  b.box(0.84, 0.06, 0.9, WOOD, 0.6, 0.88, 0, { r: 0.02 });
  for (const [x, z] of [[0.24, -0.38], [0.96, -0.38], [0.24, 0.38], [0.96, 0.38]]) b.box(0.07, 0.88, 0.07, WOOD_D, x, 0, z);
  b.box(0.72, 0.03, 0.74, STEEL_D, 0.6, 0.94, 0.05);
  if (tier >= 1) b.box(0.8, 0.04, 0.8, WOOD_D, 0.6, 0.4, 0);
  return rangeBackguard(b, -0.45, 1.20, tier);
}

/** Open wooden display rack for baked goods. */
export function displayRack(b: Builder, theme: ThemeDef) {
  b.box(2.2, 0.1, 0.8, WOOD, 0, 0.76, 0, { r: 0.03 });
  for (const [x, z] of [[-1.02, -0.32], [1.02, -0.32], [-1.02, 0.32], [1.02, 0.32]]) b.box(0.08, 0.76, 0.08, WOOD_D, x, 0, z);
  b.box(2.08, 0.05, 0.68, WOOD_D, 0, 0.3, 0);
  b.box(2.2, 0.95, 0.06, WOOD_D, 0, 0.86, -0.37);
  b.box(2.24, 0.2, 0.1, theme.accent, 0, 1.78, -0.37, { r: 0.04 });
  b.box(2.2, 0.08, 0.04, theme.accent2, 0, 0.86, 0.39);
}

/** Stock-room pallet: wrapped cartons at the back, an open box at the front where goods are picked up. */
export function pallet(b: Builder, tint: number) {
  for (const z of [-0.5, 0, 0.5]) b.box(1.9, 0.07, 0.16, WOOD_D, 0, 0, z);
  for (const x of [-0.8, 0, 0.8]) b.box(0.16, 0.07, 1.4, WOOD, x, 0.07, 0);
  b.box(1.9, 0.05, 1.4, WOOD, 0, 0.14, 0);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    b.box(0.86, 0.42, 0.5, i + j === 1 ? 0xc9a26b : 0xbd9560, -0.48 + j * 0.92, 0.19 + i * 0.43, -0.42, { r: 0.02 });
    b.box(0.3, 0.14, 0.01, tint, -0.48 + j * 0.92, 0.32 + i * 0.43, -0.165);
  }
  b.box(0.8, 0.4, 0.5, 0xbd9560, -0.5, 0.19, 0.22, { r: 0.02 });
  b.box(0.3, 0.14, 0.01, tint, -0.5, 0.32, 0.475);
  b.box(0.92, 0.12, 0.84, 0xc9a26b, 0.4, 0.19, 0.2, { r: 0.02 });
  b.box(0.94, 0.03, 0.86, tint, 0.4, 0.2, 0.2);
}

/** Milkshake bench: a row of blenders, with a bay on the left for milk. */
export function blender(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x4c8df6;
  cabinet(b, 2.3, 0.86, 1.0, 0xfdf6ee, 'dvkd');
  b.box(2.36, 0.08, 1.06, 0xdfe6ee, 0, 0.86, 0, { r: 0.03 });
  for (const x of [-0.18, 0.2]) {
    b.box(0.3, 0.16, 0.3, trim, x, 0.94, -0.1, { r: 0.04 });
    b.cyl(0.075, 0.085, 0.03, STEEL, x, 1.1, -0.1, { seg: 16, k: 'steel' });
    b.cyl(0.12, 0.08, 0.31, 0xe9f4fb, x, 1.13, -0.1, { seg: 16, k: 'glass' });
    b.torus(0.08, 0.015, 0xdbe9f2, x + 0.115, 1.3, -0.1, { seg: 12, rings: 5, sy: 1.2, sx: 0.7, k: 'glass' });
    b.cyl(0.125, 0.125, 0.035, DARK, x, 1.44, -0.1, { seg: 16, k: 'rubber' });
    b.cyl(0.04, 0.045, 0.035, DARK, x, 1.475, -0.1, { seg: 12, k: 'rubber' });
    b.cyl(0.03, 0.03, 0.025, STEEL, x, 1.02, 0.062, { rx: Math.PI / 2, seg: 12, k: 'steel' });
  }
  b.box(0.62, 0.03, 0.5, 0xcfd6dd, -0.78, 0.945, 0.05);
  b.box(2.3, 0.5, 0.06, trim, 0, 0.94, -0.47, { r: 0.03 });
}

/** Supply tank with a filling tap and a rack where full buckets or tins wait. */
export function tank(b: Builder, tint: number, tier: number) {
  b.box(2.1, 0.12, 1.1, 0x6b7280, 0, 0, 0, { r: 0.03 });
  for (const [x, z] of [[-0.95, -0.32], [-0.25, -0.32], [-0.95, 0.24], [-0.25, 0.24]]) b.box(0.08, 0.5, 0.08, 0x9aa4b0, x, 0.12, z);
  b.cyl(0.46, 0.46, 1.25, 0xe9eef3, -0.6, 0.6, -0.04, { seg: 14 });
  b.cyl(0.47, 0.47, 0.5, tint, -0.6, 0.86, -0.04, { seg: 14 });
  b.dome(0.46, tier >= 2 ? GOLD : 0xcfd6dd, -0.6, 1.85, -0.04, Math.PI / 2, { sy: 0.45, seg: 14 });
  b.cyl(0.07, 0.07, 0.2, 0x9aa4b0, -0.6, 2.04, -0.04, { seg: 8 });
  b.box(0.5, 0.08, 0.08, 0x9aa4b0, -0.14, 1.02, 0.2);
  b.box(0.08, 0.2, 0.08, 0x6b7280, 0.08, 0.86, 0.2);
  // bucket rack
  b.box(1.0, 0.06, 0.9, 0xcfd6dd, 0.5, 0.68, 0.06);
  for (const x of [0.04, 0.96]) for (const z of [-0.34, 0.46]) b.box(0.06, 0.56, 0.06, 0x9aa4b0, x, 0.12, z);
  b.box(1.0, 0.3, 0.04, tint, 0.5, 0.2, 0.5, { r: 0.02 });
}

/** Clothes rail: folded stock on a table, with a rail of hanging garments behind it. */
export function clothesRail(b: Builder, theme: ThemeDef, tint: number) {
  b.box(2.2, 0.1, 0.8, 0xfdfdf8, 0, 0.76, 0, { r: 0.03 });
  for (const [x, z] of [[-1.02, -0.32], [1.02, -0.32], [-1.02, 0.32], [1.02, 0.32]]) b.box(0.07, 0.76, 0.07, 0xc3ccd6, x, 0, z);
  b.box(2.08, 0.04, 0.68, 0xe6ebf0, 0, 0.3, 0);
  b.box(2.2, 0.08, 0.04, theme.accent2, 0, 0.86, 0.39);
  for (const x of [-1.06, 1.06]) b.box(0.06, 2.02, 0.06, 0xc3ccd6, x, 0, -0.36);
  b.box(2.2, 0.05, 0.05, 0xc3ccd6, 0, 1.97, -0.36);
  const cols = [tint, 0xfdfdf8, theme.accent, tint, 0x3a3e4a, tint, 0xfdfdf8];
  for (let i = 0; i < 7; i++) {
    const x = -0.84 + i * 0.28;
    b.box(0.22, 0.03, 0.03, DARK, x, 1.9, -0.36);
    b.box(0.22, 0.62, 0.08, cols[i], x, 1.27, -0.36, { r: 0.03 });
  }
}

/** Display table for gadgets: a white plinth with a dark top and a demo screen behind it. */
export function displayTable(b: Builder, theme: ThemeDef) {
  b.box(2.2, 0.8, 0.8, 0xfdfdf8, 0, 0, 0, { r: 0.05 });
  b.box(2.24, 0.06, 0.84, 0x22262e, 0, 0.8, 0, { r: 0.02 });
  b.box(2.24, 0.05, 0.03, theme.accent2, 0, 0.36, 0.41);
  b.box(2.2, 1.0, 0.06, 0x22262e, 0, 0.86, -0.38);
  b.box(1.5, 0.62, 0.02, theme.accent2, 0, 1.06, -0.34);
  b.box(0.9, 0.3, 0.025, 0xfdfdf8, -0.2, 1.2, -0.335);
  b.box(2.24, 0.16, 0.1, theme.accent, 0, 1.86, -0.38, { r: 0.04 });
}

/** Supermarket gondola: a tall back panel with one working shelf at hand height and stock below. */
export function gondola(b: Builder, theme: ThemeDef) {
  b.box(2.24, 0.16, 0.84, 0x9aa4b0, 0, 0, 0, { r: 0.02 });
  b.box(2.18, 1.82, 0.07, 0xe6ebf0, 0, 0.16, -0.37);
  b.box(2.18, 0.05, 0.74, 0xf5f7f9, 0, 0.78, 0);
  b.box(2.2, 0.06, 0.03, theme.accent2, 0, 0.78, 0.375);
  b.box(2.18, 0.04, 0.5, 0xf5f7f9, 0, 1.52, -0.1);
  b.box(2.2, 0.05, 0.03, theme.accent2, 0, 1.52, 0.15);
  for (let i = 0; i < 5; i++) {
    b.box(0.34, 0.3, 0.3, [0xf28a2e, 0x4c8df6, 0x57c785, 0xe24a3b, 0xffc23d][i], -0.84 + i * 0.42, 0.16, 0.05, { r: 0.03 });
    b.box(0.3, 0.26, 0.24, [0x57c785, 0xffc23d, 0xf28a2e, 0x4c8df6, 0xe24a3b][i], -0.84 + i * 0.42, 1.56, -0.14, { r: 0.03 });
  }
  b.box(2.28, 0.24, 0.12, theme.accent, 0, 1.98, -0.36, { r: 0.04 });
  for (const x of [-1.1, 1.1]) b.box(0.05, 2.0, 0.8, 0xc3ccd6, x, 0, 0);
}

/** Open chiller cabinet for dairy. */
export function fridge(b: Builder, theme: ThemeDef) {
  b.box(2.24, 0.7, 0.84, 0xfdfdf8, 0, 0, 0, { r: 0.04 });
  b.box(2.2, 0.06, 0.76, 0xcfe8f7, 0, 0.76, 0);
  b.box(2.2, 1.28, 0.08, 0xdff1fb, 0, 0.7, -0.37);
  b.box(2.2, 0.04, 0.42, 0xcfe8f7, 0, 1.54, -0.16);
  for (let i = 0; i < 6; i++) b.box(0.16, 0.24, 0.16, i % 2 ? 0xfdfdf8 : 0xe9f4fb, -0.9 + i * 0.36, 1.58, -0.18);
  b.box(2.3, 0.26, 0.6, theme.accent, 0, 2.0, -0.14, { r: 0.05 });
  b.box(2.2, 0.05, 0.05, 0x9fd4f2, 0, 1.94, 0.12);
  for (const x of [-1.1, 1.1]) b.box(0.06, 2.0, 0.84, 0xfdfdf8, x, 0, 0);
  b.box(2.2, 0.1, 0.04, theme.accent2, 0, 0.3, 0.425);
}

export function table(b: Builder, theme: ThemeDef, shop: string, patio: boolean) {
  if (patio) {
    // The wall shelf reaches both place settings without extending into the walking lane.
    for (const x of [-0.48, 0.48]) {
      b.box(0.06, 0.41, 0.07, STEEL_D, x, 0.27, -0.34);
      b.box(0.06, 0.055, 0.66, STEEL_D, x, 0.62, -0.03);
      b.box(0.05, 0.055, 0.63, STEEL_D, x, 0.45, -0.07, { rx: -0.55 });
    }
    b.box(1.32, 0.045, 0.68, theme.accent2, 0, 0.665, -0.035, { r: 0.018 });
    b.box(1.34, 0.065, 0.70, theme.counterTop, 0, 0.705, -0.035, { r: 0.025 });
  } else {
    b.cyl(0.62, 0.62, 0.07, theme.counterTop, 0, 0.7, 0, { seg: 18 });
    b.cyl(0.6, 0.6, 0.03, theme.accent2, 0, 0.67, 0, { seg: 18 });
    b.cyl(0.07, 0.09, 0.66, STEEL_D, 0, 0.02, 0, { seg: 8 });
    b.cyl(0.3, 0.34, 0.04, STEEL_D, 0, 0, 0, { seg: 12 });
  }
  // Set the edges of the tabletop; the middle stays free for the live meal.
  for(const side of [-1,1]){
    const x=side*.334;
    b.box(.38,.009,.422,shade(theme.accent,.44),x,.772,0);
    b.box(.104,.019,.246,0xfff1d6,x,.781,.127);
    b.box(.117,.022,.033,theme.accent,x,.781,.135);
  }
  if(!patio){
    if(shop==='coffee'||shop==='bakery'){
      b.cyl(.061,.075,.155,0xc59b74,0,.77,-.32,{seg:8});
      for(const s of [-1,1])b.sphere(.062,0x518852,s*.044,.961,-.32,{seg:6,rings:4,sy:1.3,rz:-s*.55});
    }else{
      for(const s of [-1,1]){
        b.cyl(.038,.046,.093,s===1?0xfcf2d8:0x734230,s*.056,.77,-.32,{seg:7});
        b.cyl(.033,.039,.031,0xafbbc1,s*.056,.863,-.32,{seg:7});
      }
    }
  }
  const timber = shop === 'coffee' || shop === 'pizza' || shop === 'bakery';
  const frame = timber ? (shop === 'coffee' ? 0x664737 : 0x9c6741) : 0x929b9c;
  for (const side of [-1, 1]) {
    const x = side * 1.02;
    b.push(x, 0, 0, -side * Math.PI / 2);
    for (const dx of [-0.215, 0.215]) for (const dz of [-0.195, 0.195]) {
      b.box(0.055, dz < 0 ? 0.84 : 0.33, 0.055, frame, dx, 0, dz);
    }
    if (shop === 'burger') {
      b.box(0.56, 0.045, 0.50, 0xffecd0, 0, 0.245, 0, { r: 0.018 });
      b.box(0.56, 0.09, 0.50, theme.accent, 0, 0.28, 0, { r: 0.04 });
      b.box(0.55, 0.22, 0.08, theme.accent, 0, 0.66, -0.205, { r: 0.035 });
      b.box(0.49, 0.032, 0.085, 0xffecd0, 0, 0.705, -0.205);
    } else if (shop === 'icecream') {
      // Scalloped vinyl backrest and matching piped cushion on the existing seated anchor.
      b.cyl(0.282, 0.27, 0.04, frame, 0, 0.275, 0, { seg: 14 });
      b.cyl(0.28, 0.282, 0.055, theme.accent, 0, 0.312, 0, { seg: 14 });
      b.fin([[-0.227,0],[-0.24,0.114],[-0.17,0.205],[-0.07,0.236],[0.07,0.236],[0.17,0.205],[0.24,0.114],[0.227,0]],
        0.066, theme.accent, 0, 0.589, -0.207);
      for (const dx of [-0.11,0,0.11]) b.box(0.012,0.135,0.016,theme.accent2,dx,0.627,-0.169);
    } else {
      b.box(0.53, 0.078, 0.48, timber ? 0xbd9167 : theme.accent, 0, 0.283, 0, { r: 0.018 });
      if (shop === 'coffee') {
        for (const dx of [-0.12, 0, 0.12]) b.box(0.035, 0.39, 0.038, frame, dx, 0.38, -0.2);
        b.box(0.53, 0.10, 0.075, frame, 0, 0.77, -0.2, { r: 0.025 });
      } else {
        for (const y of [0.54, 0.72]) b.box(0.53, 0.10, 0.055, frame, 0, y, -0.2);
      }
    }
    b.pop();
  }
}

export function pastryCase(b: Builder, theme: ThemeDef) {
  b.box(2.2, 0.8, 0.8, theme.counter, 0, 0, 0, { r: 0.06 });
  b.box(2.26, 0.06, 0.86, theme.counterTop, 0, 0.8, 0, { r: 0.02 });
  b.box(2.2, 0.05, 0.8, WOOD_D, 0, 1.5, 0, { r: 0.02 });
  for (const x of [-1.07, 1.07]) b.box(0.06, 0.66, 0.78, WOOD_D, x, 0.86, 0);
  b.box(2.2, 0.66, 0.05, WOOD_D, 0, 0.86, -0.38);
  b.box(0.8, 0.26, 0.04, theme.accent2, 0, 1.56, 0.3, { r: 0.03 });
}

/** Street cabinet holding a shop's breaker: where the player resets the power after a cut. */
export function breakerBox(b: Builder) {
  b.box(0.7, 0.08, 0.36, 0x4f5d6b, 0, 0, 0);
  b.box(0.62, 1.22, 0.3, 0x7d8a96, 0, 0.08, 0, { r: 0.04 });
  b.box(0.66, 0.06, 0.34, 0x5d6a76, 0, 1.3, 0, { r: 0.02 });
  // door seam, handle and the warning plate
  b.box(0.02, 1.04, 0.02, 0x4f5d6b, 0, 0.17, 0.155);
  b.box(0.04, 0.16, 0.04, 0x2b2d42, 0.08, 0.66, 0.165);
  b.box(0.2, 0.2, 0.02, 0xffc93c, -0.16, 0.9, 0.16, { r: 0.02 });
  b.box(0.05, 0.12, 0.02, 0x2b2d42, -0.16, 0.94, 0.172);
}

export function managerDesk(b: Builder, theme: ThemeDef) {
  b.box(1.5, 0.08, 0.8, WOOD, 0, 0.72, 0, { r: 0.03 });
  for (const [x, z] of [[-0.66, -0.3], [0.66, -0.3], [-0.66, 0.3], [0.66, 0.3]]) b.box(0.08, 0.72, 0.08, WOOD_D, x, 0, z);
  b.box(0.5, 0.03, 0.34, STEEL_D, -0.2, 0.8, 0.05);
  b.box(0.5, 0.32, 0.03, DARK, -0.2, 0.82, -0.12, { rx: -0.25 });
  b.cyl(0.07, 0.06, 0.12, theme.accent, 0.45, 0.8, 0.1, { seg: 8 });
  b.box(0.3, 0.02, 0.4, WHITE, 0.3, 0.8, -0.15, { ry: 0.2 });
}

export function plant(b: Builder, s = 1) {
  b.push(0, 0, 0, 0, s);
  b.cyl(0.26, 0.2, 0.42, 0xe9e1d3, 0, 0, 0, { seg: 10 });
  b.cyl(0.27, 0.27, 0.05, 0xd6ccba, 0, 0.4, 0, { seg: 10 });
  b.sphere(0.34, 0x4fae5c, 0, 0.82, 0, { seg: 8 });
  b.sphere(0.26, 0x66c26e, 0.2, 1.06, 0.05, { seg: 8 });
  b.sphere(0.24, 0x3f9a50, -0.18, 1.02, -0.08, { seg: 8 });
  b.pop();
}

export function bin(b: Builder, color: number) {
  b.cyl(0.26, 0.22, 0.7, color, 0, 0, 0, { seg: 10 });
  b.cyl(0.28, 0.28, 0.06, DARK, 0, 0.7, 0, { seg: 10 });
}

/** A street litter bin with a swing lid, in the shop's colour. Anything the player carries goes in it. */
export function wasteBin(b: Builder, color: number) {
  b.cyl(0.27, 0.23, 0.72, 0x4f5d6b, 0, 0, 0, { seg: 12 });
  b.cyl(0.28, 0.28, 0.16, color, 0, 0.5, 0, { seg: 12 });
  b.cyl(0.3, 0.3, 0.06, DARK, 0, 0.72, 0, { seg: 12 });
  b.dome(0.29, 0x5d6b79, 0, 0.78, 0, Math.PI / 2, { seg: 12 });
  b.box(0.3, 0.1, 0.06, 0x22262e, 0, 0.9, 0.2, { r: 0.02 });
  b.box(0.1, 0.1, 0.02, WHITE, 0, 0.3, 0.255);
}

export function menuBoard(b: Builder, theme: ThemeDef, w = 2.2) {
  b.box(w, 0.9, 0.08, DARK, 0, 0, 0, { r: 0.03 });
  b.box(w - 0.2, 0.7, 0.03, 0x2b2e38, 0, 0.1, 0.045);
  for (let i = 0; i < 3; i++) {
    b.box(w * 0.22, 0.24, 0.02, i === 1 ? theme.accent2 : theme.accent, -w * 0.3 + i * w * 0.3, 0.48, 0.07, { r: 0.02 });
    b.box(w * 0.2, 0.05, 0.02, WHITE, -w * 0.3 + i * w * 0.3, 0.32, 0.07);
    b.box(w * 0.14, 0.05, 0.02, 0xbfc5cf, -w * 0.3 + i * w * 0.3, 0.2, 0.07);
  }
}

export function bush(b: Builder, s = 1) {
  b.sphere(0.5 * s, 0x58b368, 0, 0.35 * s, 0, { seg: 8 });
  b.sphere(0.38 * s, 0x6cc47a, 0.4 * s, 0.3 * s, 0.1, { seg: 7 });
  b.sphere(0.36 * s, 0x4aa35c, -0.38 * s, 0.28 * s, -0.05, { seg: 7 });
}

// The swept arm is shared by the lamps on both pavements. Local +z points into the road.
const streetLampArm = new THREE.TubeGeometry(new THREE.CubicBezierCurve3(
  new THREE.Vector3(0, 3.40, 0), new THREE.Vector3(0, 4.38, 0),
  new THREE.Vector3(0, 4.48, 0.64), new THREE.Vector3(0, 4.22, 1.19),
), 9, 0.062, 7, false);
const lanternZ = 1.19;
const glassBase = 3.53;
const glassHeight = 0.48;
const glassBottom = 0.18;
const glassTop = 0.26;
const lanternSides = { seg: 6 };

export function streetLamp(b: Builder, glow: Builder, night: NightBuilder, x: number, z: number, side: 1 | -1) {
  const yaw = side === 1 ? 0 : Math.PI;
  const iron = 0x374b4b, edge = 0x576a66;
  b.push(x, 0, z, yaw);
  // Cast pedestal, tapered shaft and an inset service cover on the pavement side.
  b.lathe([[0.22, 0], [0.22, 0.085], [0.18, 0.12], [0.15, 0.19], [0.14, 0.57], [0.105, 0.65],
    [0.081, 0.68], [0.059, 3.45]], iron, 0, 0, 0, { seg: 10 });
  b.cyl(0.134, 0.146, 0.045, edge, 0, 0.576, 0, { seg: 10 });
  b.box(0.116, 0.27, 0.026, edge, 0, 0.22, -0.134, { r: 0.01 });
  b.custom(streetLampArm.clone(), iron, 0, 0, 0);
  for(const level of [.64,2.92,3.38])b.cyl(.096,.108,.053,0xc69752,0,level,0,{seg:10});
  // Paired chains and a glazed basket on alternate lamps, above head height.
  if(Math.abs(Math.round(x))%3!==0){
    b.box(.078,.076,.615,iron,0,2.91,-.253);
    for(const s of [-1,1])b.cyl(.009,.009,.435,edge,s*.107,2.509,-.476,{rz:s*.51,seg:5});
    b.lathe([[.093,0],[.214,.133],[.232,.186],[.18,.19]],0xb26548,0,2.253,-.476,{seg:9});
    b.cyl(.229,.23,.036,0xffd697,0,2.412,-.476,{seg:9});
    for(let i=0;i<7;i++){
      const px=.198*Math.sin(i*6.283/7),pz=-.476+.188*Math.cos(i*6.283/7);
      b.sphere(.118,i%2?0x326746:0x598340,px,2.45,pz,{seg:6,rings:4});
      b.sphere(.067,i%2?0xffce67:0xe57764,px*1.18,2.537,pz,{seg:5,rings:3});
    }
  }
  // The hood shades the top while the six opal panes remain visible from the player's camera.
  const top = glassBase + glassHeight;
  b.lathe([[0.28, 0], [0.356, 0.025], [0.356, 0.066], [0.25, 0.102], [0.11, 0.18], [0.053, 0.20]],
    iron, 0, top, lanternZ, lanternSides);
  b.cyl(0.098, 0.067, 0.11, edge, 0, top + 0.163, lanternZ, lanternSides);
  b.cyl(glassTop, glassBottom, glassHeight, 0xc7d1c7, 0, glassBase, lanternZ, lanternSides);
  b.lathe([[0.04, -0.13], [0.09, -0.098], [0.19, -0.056], [0.21, -0.01], [0.20, 0.036]],
    iron, 0, glassBase, lanternZ, lanternSides);
  const flare = glassTop - glassBottom;
  const ribLength = Math.hypot(glassHeight, flare);
  for (let i = 0; i < 6; i++) {
    b.push(0, glassBase, lanternZ, i * Math.PI / 3);
    b.cyl(0.018, 0.016, ribLength, edge, 0, (glassHeight - ribLength) / 2,
      (glassTop + glassBottom) / 2, { rx: Math.atan2(flare, glassHeight), seg: 5 });
    b.pop();
  }
  b.pop();
  glow.push(x, 0, z, yaw).cyl(glassTop, glassBottom, glassHeight, 0xffe0ab, 0, glassBase, lanternZ, lanternSides).pop();
  night.streetFixture(x, glassBase + glassHeight / 2, z + side * lanternZ, side);
}

/** A candle in a little glass jar, in the middle of a dining table. */
export function tableCandle(b: Builder) {
  b.cyl(0.075, 0.07, 0.12, 0xf6e7c8, 0, 0.77, 0, { seg: 10 });
  b.cyl(0.05, 0.05, 0.1, 0xfffaf0, 0, 0.78, 0, { seg: 8 });
  b.box(0.012, 0.03, 0.012, 0x39404d, 0, 0.88, 0);
  b.cone(0.022, 0.06, 0xffc44d, 0, 0.9, 0, { seg: 6 });
}

export function bench(b: Builder) {
  const iron = 0x294243;
  for (let i = -1; i <= 1; i++) {
    const stain = i === 0 ? WOOD : 0xa46a40;
    b.box(1.6, .07, .152, stain, 0, .43, i * .167);
    b.box(1.6, .116, .06, stain, 0, .7 + i * .14, -.23 - i * .015, { rx: -.11 });
  }
  for (const x of [-.66, .66]) {
    b.box(.07, .065, .48, iron, x, .37, 0);
    b.box(.06, .57, .05, iron, x, .36, -.274, { rx: -.11 });
    for (const side of [-1, 1]) {
      b.box(.065, .39, .065, iron, x, 0, .156 * side, { rx: -.21 * side });
      b.box(.11, .045, .12, iron, x, 0, .19 * side);
    }
    b.box(.05, .17, .05, iron, x, .5, .15);
    b.box(.089, .05, .39, iron, x, .65, -.01);
    b.sphere(.024, 0xe2b36e, x, .90, -.214, { seg: 5, rings: 3 });
  }
}

export function hydrant(b: Builder) {
  b.cyl(0.13, 0.15, 0.5, 0xe8503a, 0, 0, 0, { seg: 8 });
  b.sphere(0.14, 0xe8503a, 0, 0.52, 0, { seg: 8 });
  b.cyl(0.06, 0.06, 0.34, 0xc23b2a, 0, 0.3, 0, { rz: Math.PI / 2, seg: 6 });
}

export function fence(b: Builder, len: number, color = WHITE) {
  const n = Math.max(2, Math.round(len / 0.5));
  for (let i = 0; i <= n; i++) b.box(0.1, 0.8, 0.06, color, -len / 2 + (len * i) / n, 0, 0, { r: 0.02 });
  b.box(len, 0.07, 0.04, color, 0, 0.56, -0.03);
  b.box(len, 0.07, 0.04, color, 0, 0.24, -0.03);
}

export function backdropBuilding(b: Builder, w: number, h: number, d: number, color: number, seed: number) {
  const kind = seed % 4;
  const trim = shade(color, 0.18);
  const dark = shade(color, -0.18);
  // the main block; tall ones step back near the top
  const setback = h > 12 && kind !== 3;
  const h0 = setback ? h * 0.78 : h;
  b.box(w, h0, d, color, 0, 0, 0);
  if (setback) {
    b.box(w * 0.72, h - h0, d * 0.8, shade(color, 0.05), 0, h0, -d * 0.05);
    b.box(w * 0.72 + 0.2, 0.2, d * 0.8 + 0.2, dark, 0, h, -d * 0.05);
  }
  b.box(w + 0.3, 0.3, d + 0.3, dark, 0, h0, 0);
  // a ground floor of shops with a band of awning colour
  b.box(w - 0.02, 1.4, 0.06, shade(color, -0.3), 0, 0, d / 2 + 0.01);
  b.box(w, 0.26, 0.4, [0xe8503a, 0x2f7d67, 0x4c8df6, 0xf2a65a][seed % 4], 0, 1.4, d / 2 + 0.2, { rx: 0.25 });
  b.box(w + 0.1, 0.12, 0.12, trim, 0, 1.68, d / 2 + 0.06);
  // windows, with pilasters between the bays on some, balconies on others
  const cols = Math.max(2, Math.floor(w / 1.7));
  const rows = Math.max(1, Math.floor((h0 - 2.4) / 1.6));
  for (let c = 1; c < cols && kind === 1; c++) b.box(0.16, h0 - 1.8, 0.1, trim, -w / 2 + (w / cols) * c, 1.8, d / 2 + 0.04);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = ((seed * 7 + r * 13 + c * 5) % 5) < 2;
      const x = -w / 2 + (w / cols) * (c + 0.5);
      const y = 2.3 + r * 1.6;
      if (kind === 3) {
        b.box(w / cols - 0.2, 1.1, 0.06, lit ? 0xffe9a8 : 0x8db8d8, x, y - 0.1, d / 2 + 0.01);
        continue;
      }
      b.box(0.9, 1.0, 0.06, trim, x, y - 0.05, d / 2 + 0.01);
      b.box(0.74, 0.86, 0.06, lit ? 0xffe9a8 : 0x9fc7e6, x, y + 0.02, d / 2 + 0.03);
      if (kind === 2 && r % 2 === 0) {
        b.box(1.2, 0.08, 0.5, trim, x, y - 0.12, d / 2 + 0.25);
        b.box(1.2, 0.4, 0.04, dark, x, y - 0.04, d / 2 + 0.49);
      }
    }
  }
  // on the roof: a water tower, an aerial or a couple of units
  if (kind === 0 || seed % 5 === 0) {
    const x = w * 0.25;
    for (const sx of [-0.35, 0.35]) b.box(0.08, 0.8, 0.08, 0x6b4a33, x + sx, h, 0);
    b.cyl(0.55, 0.55, 0.9, 0x8a5c36, x, h + 0.8, 0, { seg: 10 });
    b.cone(0.6, 0.35, 0x5a3e2a, x, h + 1.7, 0, { seg: 10 });
  } else if (kind === 1) {
    b.cyl(0.04, 0.04, 2.4, 0x8b919c, -w * 0.3, h, 0, { seg: 4 });
    b.box(0.6, 0.04, 0.04, 0x8b919c, -w * 0.3, h + 1.8, 0);
  } else {
    b.box(1.0, 0.6, 0.8, 0xd6dbe1, -w * 0.2, h, 0, { r: 0.04 });
    b.box(0.8, 0.5, 0.7, 0xd6dbe1, w * 0.15, h, -0.4, { r: 0.04 });
  }
}

export const CAR_COLORS = [0xe56857, 0x5689b6, 0xf4b840, 0x548b76, 0xf5ede0, 0x997bbc, 0x3a9b9e, 0x56677b];
const carCache = new Map<number, THREE.BufferGeometry>();
type CarPoint = [number, number, number];

/** The glass and painted pillars share panel edges. The sloped windscreens stay readable from above. */
function carCabin(color: number, rear: number, roofRear: number, roofFront: number, height: number) {
  function ring(width: number, back: number, front: number, y: number): CarPoint[] {
    const cut = 0.12;
    return [[-width + cut, y, front], [width - cut, y, front], [width, y, front - cut],
      [width, y, back + cut], [width - cut, y, back], [-width + cut, y, back],
      [-width, y, back + cut], [-width, y, front - cut]];
  }
  const base = ring(0.76, rear, 0.99, 0.79);
  const roof = ring(0.61, roofRear, roofFront, height);
  const lerp = (a: CarPoint, b: CarPoint, t: number): CarPoint =>
    [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  // A single low-poly shell with individually coloured panes and solid roof.
  const vertices: number[] = [], colors: number[] = [];
  const tint = new THREE.Color();
  function triangle(a: CarPoint, b: CarPoint, c: CarPoint, paint: number, sky = paint) {
    vertices.push(...a, ...b, ...c);
    for (const point of [a, b, c]) {
      tint.set(point[1] === height ? sky : paint);
      colors.push(tint.r, tint.g, tint.b);
    }
  }
  for (let i = 0; i < base.length; i++) {
    const j = (i + 1) % base.length;
    const strip = (from: number, to: number, paint: number, sky = paint) => {
      const a = lerp(base[i], base[j], from), b = lerp(base[i], base[j], to);
      const c = lerp(roof[i], roof[j], to), d = lerp(roof[i], roof[j], from);
      triangle(a, b, c, paint, sky); triangle(a, c, d, paint, sky);
    };
    if (i === 2 || i === 6) {
      const divider = i === 2 ? 0.48 : 0.52;
      strip(0, divider - 0.025, 0x30424e, 0x66818a);
      strip(divider - 0.025, divider + 0.025, 0x28363c);
      strip(divider + 0.025, 1, 0x30424e, 0x66818a);
    } else if (i === 0 || i === 4) {
      strip(0, 1, i === 0 ? 0x455c67 : 0x394c56, i === 0 ? 0x91abb5 : 0x718c97);
    } else {
      strip(0, 1, color);
    }
    const beadA=lerp(base[i],roof[i],.93), beadB=lerp(base[j],roof[j],.93);
    const edgeA=lerp(base[i],roof[i],.98), edgeB=lerp(base[j],roof[j],.98);
    for(const pt of [beadA,beadB,edgeA,edgeB]){
      pt[0]*=1.009;pt[2]+=i===0?.009:i===4?-.009:0;
    }
    triangle(beadA,beadB,edgeB,0xc9c5ac);
    triangle(beadA,edgeB,edgeA,0xc9c5ac);
    triangle(roof[i],roof[j],[0,height+.052,(roofRear+roofFront)/2],roofRear< -1.25?0xffefc9:color);
  }
  const glass = new THREE.BufferGeometry();
  glass.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  glass.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  glass.computeVertexNormals();
  const indexed = mergeVertices(glass);
  glass.dispose();
  return indexed;
}

/** Faces +z. Colour also selects a silhouette so room guests reconstruct the same vehicle. */
// Rounded body panels share the existing axles, cabin and lamp locations.
function coachwork(b:Builder,paint:number,separateWheels:boolean){
  const nickel=0xd8d1be, ink=0x23252b, cab=paint===CAB_PAINT;
  const enamel=cab?0xffe5ac:shade(paint,.09);
  const dark=shade(paint,-.32);
  // Crowns run into the beltline just below the windscreen and the folded top.
  b.sphere(1,paint,0,.744,1.193,{sx:.785,sy:.183,sz:.656,seg:20,rings:10});
  b.sphere(1,paint,0,.754,-1.53,{sx:.805,sy:.18,sz:.358,seg:18,rings:10});
  const spine=new THREE.EllipseCurve(1.193,.744,.656,.183,.48,Math.PI-.73);
  const crest=spine.getPoints(12).map(({x,y})=>new THREE.Vector3(0,y,x));
  b.custom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(crest),16,.012,5),nickel,0,0,0);
  b.sphere(.038,nickel,0,.837,1.772,{sy:1.37,seg:10});
  b.box(1.41,.105,.22,cab?paint:0x3c3530,0,.851,-1.33,{r:.05});
  for(const side of [-1,1]){
    for(const z of [-1.17,1.14]){
      // Rolled lip and a dark reveal, built as half rings above the tyre.
      for(const [radius,tube,x,tint] of [[.389,.048,.921,dark],[.469,.096,.862,paint],[.382,.013,.968,nickel]]){
        b.custom(new THREE.TorusGeometry(radius,tube,6,16,Math.PI),tint,side*x,.335,z,{ry:side*Math.PI/2});
      }
      if(!separateWheels)b.wheel(side*.824,z,.335,()=>{
        b.cyl(.335,.335,.222,ink,side*.824,.224,z,{rz:Math.PI/2,seg:24});
        b.torus(.233,.035,0xf5e4bc,side*.936,.335,z,{ry:Math.PI/2,seg:22,rings:5});
        b.cyl(.205,.205,.025,dark,side*.944,.3225,z,{rz:Math.PI/2,seg:20});
        b.torus(.178,.014,nickel,side*.963,.335,z,{ry:Math.PI/2,seg:18,rings:4});
        b.sphere(.135,nickel,side*.965,.335,z,{sx:.32,seg:12,rings:8});
        b.sphere(.051,paint,side*1.005,.335,z,{sx:.23,seg:10});
      });
    }
    // Piping, split doors and enamel mirror shells.
    b.box(.11,.071,1.36,dark,side*.891,.311,0,{r:.035});
    b.box(.027,.025,1.34,nickel,side*.945,.356,0,{r:.012});
    b.box(.032,.021,1.58,nickel,side*.891,.789,-.126,{r:.009});
    b.box(.018,.382,.014,dark,side*.889,.416,-.363);
    for(const z of [-.545,-.202]){
      b.box(.042,.054,.171,dark,side*.892,.703,z,{r:.02});
      b.box(.048,.028,.134,nickel,side*.913,.724,z,{r:.013});
    }
    b.box(.18,.033,.045,nickel,side*.882,.914,.542,{rz:side*.38});
    b.sphere(.117,paint,side*.974,.976,.553,{sy:.68,sz:.66,seg:12});
    b.sphere(.096,0xbad5db,side*.974,.976,.502,{sy:.61,sz:.19,seg:10});
    // Round glass lamps in nested bezels and small amber indicators.
    for(const end of [-1,1]){
      const x=side*.602, y=end===1?.604:.615;
      b.sphere(.203,paint,x,y,end*1.731,{sz:.89,seg:16});
      b.torus(.145,.022,nickel,x,y,end*1.868,{seg:16,rings:6});
      b.sphere(.136,end===1?0xffebbb:0xbb3031,x,y,end*1.876,{sz:.46,seg:16,rings:8});
      b.sphere(.033,end===1?0xfffaf1:0xff967e,x-.044,y+.049,end*1.932,{sz:.34,seg:8});
      b.box(.056,.071,.143,0xe78a34,side*.886,.524,end*1.666,{r:.026});
      b.box(.09,.162,.107,ink,side*.44,.277,end*1.91,{r:.034});
    }
    b.cyl(.063,.063,.167,nickel,side*.594,.211,-1.821,{rx:Math.PI/2,seg:12});
    b.cyl(.047,.047,.17,ink,side*.594,.227,-1.831,{rx:Math.PI/2,seg:12});
  }
  for(const end of [-1,1])b.box(1.689,.091,.14,nickel,0,.318,end*1.838,{r:.043});
  b.box(.776,.341,.109,nickel,0,.441,1.845,{r:.053});
  b.box(.722,.298,.076,ink,0,.463,1.876,{r:.037});
  if(cab)for(let j=-5;j<=5;j++)b.box(.017,.254,.019,nickel,j*.059,.482,1.917);
  else for(let j=0;j<5;j++)b.box(.67,.016,.021,nickel,0,.497+j*.056,1.917);
  b.sphere(.074,nickel,0,.628,1.936,{sz:.32});
  b.sphere(.052,dark,0,.628,1.953,{sz:.29});
  b.box(.48,.166,.048,ink,0,.462,-1.874,{r:.022});
  b.box(.414,.115,.024,0xffdfa3,0,.485,-1.899,{r:.012});
  b.box(.722,.026,.033,nickel,0,.695,-1.876,{r:.012});
  b.sphere(.059,enamel,0,.709,-1.897,{sz:.51});
}

export const CAB_PAINT=0xf6b329;
export function carGeometry(color: number, open = false, separateWheels = false): THREE.BufferGeometry {
  // A car made with a finish and a plain one are two shapes.
  const key = (separateWheels ? 0x1000000 + color : open ? -color : color) + (crafting() ? 0x4000000 : 0);
  const hit = carCache.get(key);
  if (hit) return hit;
  const b = new Builder();
  const index = CAR_COLORS.indexOf(color);
  const wagon = index === 3 || index === 4;
  const hatch = index === 0 || index === 5 || index === 6;
  const rear = wagon ? -1.57 : hatch ? -1.37 : -1.16;
  const roofRear = wagon ? -1.36 : hatch ? -1.13 : -0.66;
  const roofFront = hatch ? 0.51 : 0.38;
  const height = wagon ? 1.44 : hatch ? 1.38 : 1.28;
  const trim = 0x343c42;
  b.box(1.57, 0.24, 3.48, trim, 0, 0.24, 0, { r: 0.09 });
  if(open){
    // Recess the passenger tub into the body, retaining full-height doors.
    b.box(1.78,.21,3.7,color,0,.285,0,{r:.095});
    b.box(1.78,.44,1.24,color,0,.375,1.23,{r:.13});
    b.box(1.78,.44,.62,color,0,.375,-1.54,{r:.12});
    for(const side of [-1,1]){
      b.box(.17,.51,2.07,color,side*.8,.37,-.32,{r:.054});
      b.box(.048,.068,1.65,trim,side*.89,.31,-.04,{r:.018});
      b.box(.083,.04,1.82,0x21282e,side*.796,.876,-.32,{r:.016});
    }
  }else b.box(1.78, 0.53, 3.7, color, 0, 0.285, 0, { r: 0.16 });
  if(open) coachwork(b,color,separateWheels);
  else townCar(b,color,roofRear,roofFront,height,wagon,hatch);
  if (open) {
    // Two rows of leather seats inside a low beltline leave both players visible from above.
    b.box(1.49,.06,1.92,0x27272e,0,.48,-.32);
    b.box(.095,.22,1.79,trim,0,.54,-.31,{r:.028});
    for(const side of [-1,1]){
      const x=side*cabinSize.side;
      for(const row of [0,2]){
        const z=seatZ(row), leather=0x99563c;
        b.box(.60,.17,.54,leather,x,cabinSize.cushion-.17,z,{r:.055});
        b.box(.47,.045,.47,0xd49b69,x,cabinSize.cushion-.044,z+.018,{r:.021});
        b.box(.58,.59,.12,leather,x,.67,z-.221,{rx:-.13,r:.048});
        b.box(.44,.39,.046,0xc68b60,x,.743,z-.166,{rx:-.13,r:.02});
        b.box(.31,.205,.115,leather,x,1.245,z-.249,{r:.045});
      }
      if(color!==CAB_PAINT)b.box(.069,.72,.069,trim,side*.73,.84,.545,{rx:-.27});
    }
    b.box(1.46,.10,.27,trim,0,.84,.61,{r:.04});
    if(color!==CAB_PAINT)b.box(1.50,.055,.065,trim,0,1.53,.45);
    b.custom(new THREE.TorusGeometry(rim.radius,.021,8,24),trim,-cabinSize.side,rim.y,rim.z,{rx:rim.tilt});
    b.box(.066,.075,.33,trim,-cabinSize.side,.981,.449,{rx:.70,r:.02});
    b.cyl(.057,.057,.054,trim,-cabinSize.side,rim.y-.027,rim.z,{rx:Math.PI/2+rim.tilt,seg:16});
    const geometry = b.geometry();
    carCache.set(key, geometry);
    return geometry;
  }
  const body = b.geometry();
  const cabin = carCabin(color, rear, roofRear, roofFront, height);
  if (body.getAttribute('aPart')) mark(cabin, [1, 1, 1], 'box', 'lacquer');
  const geometry = mergeGeometries([body, cabin])!;
  geometry.userData.wheels = body.userData.wheels;
  body.dispose(); cabin.dispose();
  carCache.set(key, geometry);
  return geometry;
}

const scooterCache = new Map<number, THREE.BufferGeometry>();

/** Delivery scooter with a pizza box on the back; the rider is a character drawn on top. Faces +z. */
export function scooterMesh(color: number): THREE.Mesh {
  let g = scooterCache.get(color);
  if (!g) {
    const b = new Builder();
    for (const z of [-0.62, 0.66]) b.wheel(0, z, 0.24, () => {
      b.cyl(0.24, 0.24, 0.14, 0x24262e, 0, 0.17, z, { rz: Math.PI / 2, seg: 20 });
      b.cyl(0.1, 0.1, 0.16, 0xc9ced6, 0, 0.16, z, { rz: Math.PI / 2, seg: 12 });
      for (let k = 0; k < 3; k++) b.box(0.165, 0.27, 0.03, 0xc9ced6, 0, 0.105, z, { rx: k / 3 * Math.PI });
    });
    b.box(0.36, 0.12, 1.1, color, 0, 0.28, 0, { r: 0.05 });
    b.box(0.36, 0.34, 0.5, color, 0, 0.3, -0.38, { r: 0.08 });
    b.box(0.4, 0.6, 0.12, color, 0, 0.34, 0.52, { r: 0.05, rx: -0.2 });
    b.box(0.07, 0.34, 0.07, 0x30333d, 0, 0.86, 0.43, { rx: -0.42 });
    b.box(0.62, 0.06, 0.07, 0x30333d, 0, 1.13, 0.36);
    for (const x of [-0.3, 0.3]) b.box(0.12, 0.075, 0.085, 0x16171c, x, 1.122, 0.36, { r: 0.03 });
    b.box(0.2, 0.12, 0.06, 0xfff4c2, 0, 0.96, 0.62, { r: 0.03 });
    b.box(0.4, 0.1, 0.56, 0x30333d, 0, 0.64, -0.3, { r: 0.04 });
    // insulated box
    b.box(0.54, 0.46, 0.5, 0xfdf6ec, 0, 0.76, -0.82, { r: 0.05 });
    b.box(0.56, 0.1, 0.52, color, 0, 1.0, -0.82);
    g = b.geometry();
    scooterCache.set(color, g);
  }
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true; m.userData.lampKind = 'scooter';
  return m;
}

const roadsterGlass = new THREE.BoxGeometry(1.38, .52, .025);

export function carMesh(color: number, open = false): THREE.Mesh {
  const m = new THREE.Mesh(carGeometry(color, open), MAT.solid);
  const index=CAR_COLORS.indexOf(color);
  m.userData.openCar=open;
  m.userData.glassSlope=open?-.27:-Math.atan([0,5,6].includes(index)?.48/.59:.61/([3,4].includes(index)?.65:.49));
  if (open) {
    const windshield = new THREE.Mesh(roadsterGlass, MAT.glass);
    windshield.scale.y=1.34; windshield.position.set(0,1.20,.536); windshield.rotation.x = -.27;
    m.add(windshield);
  }
  m.receiveShadow = true;
  m.add(carGroundShadow());
  return m;
}

// ---- cinema ---------------------------------------------------------------------------------

/** Ticket printer: a roll of tickets feeding out of a machine on a short cabinet. */
export function ticketPrinter(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xb3263a;
  cabinet(b, 1.7, 0.86, 1.0, 0x3a2f4a, 'dkd');
  b.box(1.76, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  b.box(1.72, 0.1, 0.04, trim, 0, 0.62, 0.5);
  b.box(0.62, 0.42, 0.56, 0x22262e, -0.42, 0.94, -0.12, { r: 0.05 });
  b.box(0.4, 0.03, 0.3, 0xffd166, -0.42, 1.0, 0.24);
  b.cyl(0.17, 0.17, 0.22, 0xffd166, -0.42, 1.44, -0.12, { seg: 12, rz: Math.PI / 2 });
  b.cyl(0.05, 0.05, 0.36, 0x9aa4b0, -0.42, 1.37, -0.12, { seg: 8, rz: Math.PI / 2 });
  for (const x of [-0.62, -0.22]) b.box(0.05, 0.3, 0.05, 0x9aa4b0, x, 1.36, -0.12);
  b.box(1.7, 0.55, 0.06, trim, 0, 0.94, -0.47, { r: 0.03 });
}

/** A row of three cinema seats facing the back wall. */
export function seatRow(b: Builder, theme: ThemeDef) {
  b.box(2.5, 0.06, 0.7, 0x22262e, 0, 0, 0);
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.8;
    b.box(0.6, 0.12, 0.5, theme.accent, x, 0.24, 0, { r: 0.05 });
    b.box(0.6, 0.66, 0.12, theme.accent, x, 0.3, 0.26, { r: 0.05, rx: 0.12 });
    b.box(0.5, 0.2, 0.42, 0x22262e, x, 0.06, 0.02);
  }
  for (let i = 0; i < 4; i++) {
    const x = -1.2 + i * 0.8;
    b.box(0.08, 0.42, 0.5, 0x39404d, x, 0.06, 0.02, { r: 0.02 });
    b.box(0.1, 0.05, 0.46, theme.accent2, x, 0.48, 0.02, { r: 0.02 });
  }
}

// ---- beachfront -----------------------------------------------------------------------------

export function parasol(b: Builder, color: number) {
  b.cyl(0.03, 0.03, 2.1, 0xf4f1e6, 0, 0, 0, { seg: 6 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.box(0.86, 0.04, 0.72, i % 2 ? 0xfdfdf8 : color, Math.cos(a) * 0.52, 1.92, Math.sin(a) * 0.52, { ry: -a, rz: -0.3 });
  }
  b.sphere(0.07, color, 0, 2.2, 0, { seg: 6 });
  // a lounger beside it
  b.box(0.6, 0.1, 1.5, 0xfdfdf8, 0.9, 0.2, 0.1, { r: 0.03 });
  b.box(0.6, 0.1, 0.6, color, 0.9, 0.34, -0.72, { r: 0.03, rx: 0.7 });
  for (const z of [-0.5, 0.7]) b.box(0.5, 0.2, 0.06, 0xb9895a, 0.9, 0, z);
}

// ---- luxury district ------------------------------------------------------------------------

/** Table saw: timber goes in on the left, planks come off on the right. */
export function sawmill(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xe8503a;
  cabinet(b, 2.3, 0.82, 0.9, 0x5a6472, 'dkdv');
  b.box(2.4, 0.08, 1.0, STEEL, 0, 0.82, 0, { r: 0.03 });
  // fence along the back, the blade and its guard
  b.box(2.4, 0.42, 0.06, 0x3a4250, 0, 0.9, -0.47);
  b.box(2.44, 0.08, 0.1, trim, 0, 1.32, -0.47, { r: 0.03 });
  b.cyl(0.3, 0.3, 0.03, 0xe6ebf0, 0, 0.92, -0.05, { rx: Math.PI / 2, seg: 18 });
  b.cyl(0.07, 0.07, 0.05, DARK, 0, 0.91, -0.05, { rx: Math.PI / 2, seg: 8 });
  b.box(0.74, 0.1, 0.16, trim, 0, 1.2, -0.05, { r: 0.04 });
  b.box(0.08, 0.34, 0.08, STEEL_D, -0.33, 0.9, -0.3);
  b.box(0.08, 0.08, 0.3, STEEL_D, -0.33, 1.2, -0.18);
  // a plank half way through, and sawdust
  b.box(0.5, 0.05, 0.2, 0xe2c08d, 0.02, 0.9, 0.24);
  b.sphere(0.1, 0xe2c08d, 0.34, 0.92, -0.26, { sy: 0.4, seg: 8 });
}

/** Joiner's bench: planks on the left, finished pieces on the right, a frame in the vice. */
export function joineryBench(b: Builder, tier: number) {
  cabinet(b, 2.2, 0.82, 0.9, WOOD_D, 'kddk');
  b.box(2.3, 0.08, 1.0, 0xe2c08d, 0, 0.82, 0, { r: 0.03 });
  b.box(2.3, 0.95, 0.06, 0x6b4a2e, 0, 0.9, -0.47);
  // saws, a square and chisels on the board
  b.box(0.5, 0.16, 0.03, STEEL, -0.72, 1.44, -0.43, { rz: 0.12 });
  b.box(0.14, 0.1, 0.04, 0xb3563a, -0.99, 1.4, -0.43);
  b.box(0.3, 0.05, 0.03, STEEL_D, -0.12, 1.5, -0.43);
  b.box(0.05, 0.3, 0.03, STEEL_D, -0.25, 1.25, -0.43);
  for (let i = 0; i < 4; i++) b.box(0.05, 0.26 + (i % 2) * 0.06, 0.03, [0xe24a3b, 0xffc23d, 0x4c8df6, 0x57c785][i], 0.3 + i * 0.2, 1.3, -0.43);
  b.box(2.34, 0.08, 0.1, tier >= 2 ? GOLD : 0xd9a441, 0, 1.85, -0.47, { r: 0.03 });
  // vice and a chair frame being glued up
  b.box(0.22, 0.14, 0.26, STEEL_D, 0, 0.9, 0.32);
  for (const x of [-0.11, 0.11]) for (const z of [-0.22, -0.02]) b.box(0.035, 0.26, 0.035, 0xb9824f, x, 0.9, z);
  b.box(0.26, 0.03, 0.24, 0xb9824f, 0, 1.16, -0.12);
}

/** Upholstery bench: rolls of fabric on the wall and a sewing machine. */
export function upholsteryBench(b: Builder, tier: number) {
  cabinet(b, 2.2, 0.82, 0.9, 0x5b4636, 'kddk');
  b.box(2.3, 0.08, 1.0, 0xf1e6d2, 0, 0.82, 0, { r: 0.03 });
  b.box(2.3, 0.95, 0.06, 0x6b4a2e, 0, 0.9, -0.47);
  [0x4f7396, 0xb3563a, 0xd9a441].forEach((c, i) => {
    b.cyl(0.11, 0.11, 0.62, c, -0.72 + i * 0.72, 1.14, -0.36, { rz: Math.PI / 2, seg: 10 });
    b.cyl(0.03, 0.03, 0.66, 0xf1e6d2, -0.72 + i * 0.72, 1.12, -0.36, { rz: Math.PI / 2, seg: 6 });
  });
  b.box(2.34, 0.08, 0.1, tier >= 2 ? GOLD : 0x4f7396, 0, 1.85, -0.47, { r: 0.03 });
  // sewing machine with a length of cloth under the needle
  b.box(0.5, 0.07, 0.24, WHITE, 0, 0.9, 0, { r: 0.02 });
  b.box(0.12, 0.3, 0.2, WHITE, 0.19, 0.97, 0, { r: 0.03 });
  b.box(0.46, 0.12, 0.2, WHITE, 0.02, 1.2, 0, { r: 0.04 });
  b.box(0.03, 0.15, 0.03, STEEL_D, -0.16, 1.05, 0);
  b.box(0.5, 0.012, 0.34, 0x4f7396, -0.2, 0.972, 0.02, { ry: 0.15 });
}

/** A low showroom stage with a room-set wall behind it: the furniture stands on the rug. */
export function showroomStage(b: Builder, theme: ThemeDef) {
  b.box(2.24, 0.065, 0.88, WOOD_D, 0, 0, 0, { r: 0.03 });
  b.box(2.16, 0.026, 0.85, theme.counterTop, 0, 0.065, 0, { r: 0.02 });
  b.box(2.2, 0.025, 0.03, theme.accent2, 0, 0.022, 0.44);
  b.box(2.24, 1.67, 0.07, shade(theme.wall, -0.08), 0, 0.07, -0.415);
  b.box(2.24, 0.1, 0.1, theme.accent, 0, 1.74, -0.385, { r: 0.03 });
  // a framed picture and a standing lamp
  b.box(0.62, 0.46, 0.03, theme.accent, -0.5, 1.02, -0.345);
  b.box(0.52, 0.36, 0.035, 0xbfd9f2, -0.5, 1.07, -0.345);
  b.box(0.53, 0.12, 0.04, 0x8fd17a, -0.5, 1.07, -0.345);
  b.cyl(0.018, 0.018, 1.24, 0x3b2c22, 0.96, 0.09, -0.27, { seg: 6 });
  b.cyl(0.09, 0.15, 0.2, 0xf4e3b0, 0.96, 1.33, -0.27, { seg: 10 });
}

// ---- financial district -----------------------------------------------------------------

/** Noodle station: two flaming woks on a steel range, takeaway boxes stack up on the right. */
export function wokStation(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xbb7754;
  cabinet(b, 2.1, 0.86, 1.0, DARK, 'dvd');
  b.box(2.16, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  b.box(2.12, 0.1, 0.04, trim, 0, 0.66, 0.5);
  for (const [index, x] of [-0.72, -0.18].entries()) {
    b.cyl(0.215, 0.2, 0.064, 0x3b3734, x, 0.94, -0.05, { seg: 12 });
    // The inner skin returns to the bottom of the pan, so the food sits inside the bowl.
    b.lathe(
      [
        [0.061, 0],
        [0.13, 0.024],
        [0.2, 0.078],
        [0.25, 0.157],
        [0.242, 0.17],
        [0.226, 0.156],
        [0.177, 0.084],
        [0.113, 0.045],
        [0.01, 0.034],
      ],
      0x3f4441,
      x,
      1.005,
      -0.05,
      { seg: 16 }
    );
    b.box(0.052, 0.038, 0.18, 0x79766a, x, 1.135, 0.235, { rx: -0.23 });
    b.box(0.073, 0.056, 0.187, 0x73503a, x, 1.163, 0.37, { rx: -0.23, r: 0.015 });
    for (let i = 0; i < 3; i++) {
      b.torus(
        0.079 + i * 0.014,
        0.014,
        i % 2 ? 0xe6ac56 : 0xf0c572,
        x + (i - 1) * 0.026,
        1.071 + i * 0.013,
        -0.053 + (i % 2) * 0.032,
        { rx: Math.PI / 2 + 0.14 * i, ry: 0.21 * i, seg: 10, rings: 4 }
      );
    }
    for (const [j, dx] of [-0.105, 0.055, 0.123].entries())
      b.box(0.052, 0.032, 0.04, (j + index) % 2 ? 0x74a061 : 0xe1764e, x + dx, 1.12, -0.077 + j * 0.024, { ry: j + 0.5 });
  }
  for (let i = 0; i < 2; i++) {
    b.cyl(0.153, 0.151, 0.081, 0xc59461, 0.14, 0.941 + 0.08 * i, -0.303, { seg: 12 });
    b.cyl(0.159, 0.159, 0.02, 0xe4bf82, 0.14, 1.0 + 0.08 * i, -0.303, { seg: 12 });
  }
  b.cyl(0.149, 0.157, 0.032, 0xd9b175, 0.14, 1.103, -0.303, { seg: 12 });
  for (const dz of [-0.059, 0, 0.059]) b.box(0.23, 0.012, 0.018, 0xb48a52, 0.14, 1.134, -0.303 + dz);
  b.box(0.72, 0.035, 0.74, STEEL_D, 0.62, 0.94, 0.05, { r: 0.015 });
  for (const x of [-0.72, -0.18]) controlKnob(b, x, 0.735, 0.526);
  return rangeBackguard(b, -0.44, 1.25, tier);
}

/** Perfume counter: a low glass-edged cabinet with tester bottles on a mirrored back. */
export function vitrine(b: Builder, theme: ThemeDef) {
  b.box(2.2, 0.8, 0.8, theme.counter, 0, 0, 0, { r: 0.05 });
  b.box(2.26, 0.06, 0.86, theme.counterTop, 0, 0.8, 0, { r: 0.02 });
  b.box(2.24, 0.05, 0.03, theme.accent2, 0, 0.4, 0.41);
  for (const x of [-1.1, 1.1]) b.box(0.03, 0.16, 0.8, 0xcfe8f7, x, 0.86, 0);
  b.box(2.2, 0.16, 0.03, 0xcfe8f7, 0, 0.86, 0.4);
  b.box(2.2, 1.0, 0.06, theme.counter, 0, 0.86, -0.38);
  b.box(1.8, 0.62, 0.02, 0xe6eef4, 0, 1.0, -0.345);
  for (let i = 0; i < 5; i++) {
    const x = -0.72 + i * 0.36;
    b.box(0.12, 0.16, 0.08, [0xf0b8dc, 0xc77dba, 0xf4d27a][i % 3], x, 1.18, -0.31, { r: 0.02 });
    b.sphere(0.035, theme.accent2, x, 1.38, -0.31, { seg: 6 });
  }
  b.box(2.24, 0.14, 0.1, theme.accent, 0, 1.86, -0.38, { r: 0.04 });
}

/**
 * A leased shop unit, 3.2 wide, its counter at the origin and the shop running back 2.6 to the
 * mall's rear wall. The shelves behind the counter show what this tenant sells.
 */
export function tenantUnit(b: Builder, theme: ThemeDef, shop: string, color: number) {
  const wall = shade(theme.wall, -0.04);
  b.box(3.18, 0.02, 2.6, shade(color, 0.78), 0, 0, -1.3);
  for (const x of [-1.55, 1.55]) {
    b.box(0.1, 2.7, 2.6, wall, x, 0, -1.3);
    b.box(0.14, 0.1, 2.62, theme.accent2, x, 2.7, -1.3);
  }
  // A slim lintel holds the tenant's cutout sign between the two uprights.
  b.box(3.19, 0.14, 0.15, shade(color, -0.55), 0, 2.71, -0.08);
  for (const x of [-1, 1]) b.box(0.065, 0.25, 0.075, STEEL_D, x, 2.78, -0.06);
  // counter
  b.box(2.1, 0.92, 0.56, shade(color, -0.2), -0.25, 0, -0.32, { r: 0.04 });
  b.box(2.16, 0.06, 0.62, theme.counterTop, -0.25, 0.92, -0.32, { r: 0.02 });
  b.box(2.1, 0.05, 0.02, theme.accent2, -0.25, 0.5, -0.03);
  // shelving on the back wall
  b.box(2.9, 1.9, 0.3, shade(color, 0.55), 0, 0, -2.42);
  for (const y of [0.62, 1.18, 1.74]) b.box(2.88, 0.04, 0.34, WHITE, 0, y, -2.38);
  const goods = (y: number) => {
    for (let i = 0; i < 6; i++) {
      const x = -1.15 + i * 0.46;
      const z = -2.33;
      if (shop === 'florist') {
        b.cyl(0.11, 0.08, 0.2, 0x8a93a0, x, y, z, { seg: 8 });
        b.sphere(0.12, [0xf28ab2, 0xffd23f, 0xe8503a, 0xffffff][(i + y * 10) % 4 | 0], x, y + 0.3, z, { seg: 7 });
        b.box(0.02, 0.12, 0.02, 0x3f9a4a, x, y + 0.18, z);
      } else if (shop === 'games') {
        b.box(0.32, 0.38, 0.1, [0x4c6ef5, 0xe8503a, 0x2bb3a3, 0xffc23d][i % 4], x, y, z, { r: 0.02 });
        b.box(0.26, 0.12, 0.105, 0xfdfdf8, x, y + 0.2, z);
      } else if (shop === 'watches') {
        b.box(0.34, 0.1, 0.24, 0x22262e, x, y, z, { r: 0.02 });
        b.cyl(0.07, 0.07, 0.03, i % 2 ? 0xd9a93c : 0xd5dbe2, x, y + 0.1, z, { seg: 10 });
      } else if (shop === 'sweets') {
        b.cyl(0.12, 0.12, 0.3, 0xe9f4fb, x, y, z, { seg: 10 });
        b.cyl(0.1, 0.1, 0.2, [0xf28ab2, 0xffd23f, 0x8fd16a, 0xf28a2e][i % 4], x, y + 0.02, z, { seg: 10 });
        b.cyl(0.125, 0.125, 0.04, 0xd9412f, x, y + 0.3, z, { seg: 10 });
      } else {
        for (let k = 0; k < 4; k++) b.box(0.08, 0.34 + (k % 2) * 0.06, 0.24, [0x8a5a3c, 0x1f7a5a, 0xd9412f, 0x2b5d8a][(i + k) % 4], x - 0.15 + k * 0.1, y, z);
      }
    }
  };
  for (const y of [0.66, 1.22]) goods(y);
  // a display on the counter
  if (shop === 'florist') { b.cyl(0.12, 0.1, 0.24, 0xfdfdf8, -0.9, 0.98, -0.32, { seg: 8 }); b.sphere(0.18, 0xf28ab2, -0.9, 1.32, -0.32, { seg: 8 }); }
  else if (shop === 'games') { b.box(0.5, 0.34, 0.06, 0x22262e, -0.9, 0.98, -0.42); b.box(0.44, 0.28, 0.065, 0x7ee0ff, -0.9, 1.01, -0.42); }
  else if (shop === 'watches') { b.box(0.7, 0.22, 0.4, 0xcfe8f7, -0.9, 0.98, -0.32); b.cyl(0.06, 0.06, 0.03, 0xd9a93c, -0.9, 1.0, -0.32, { seg: 10 }); }
  else if (shop === 'sweets') { for (const x of [-1.1, -0.75]) { b.cyl(0.14, 0.14, 0.32, 0xe9f4fb, x, 0.98, -0.32, { seg: 10 }); b.cyl(0.12, 0.12, 0.22, x < -1 ? 0xf28ab2 : 0x8fd16a, x, 1.0, -0.32, { seg: 10 }); } }
  else { b.box(0.5, 0.06, 0.36, 0x8a5a3c, -0.9, 0.98, -0.32); b.box(0.46, 0.05, 0.32, 0xfaf3e3, -0.9, 1.04, -0.32); }
}

const vanCache = new Map<number, THREE.BufferGeometry>();

/** Box van for furniture deliveries. Faces +z. */
export function vanMesh(color: number, medical=false): THREE.Mesh {
  const key=medical?color+0x1000000:color;
  let g = vanCache.get(key);
  if (!g) {
    const b = new Builder();
    // A rounded high-roof delivery van with a tapered windscreen and split rear doors.
    const body=0xfff7e5, trim=0x303d49;
    b.box(1.84,1.53,2.94,body,0,.41,-.68,{r:.22});
    b.box(1.86,.38,4.14,color,0,.35,-.02,{r:.14});
    b.box(1.79,.39,1.67,color,0,.57,1.26,{r:.14});
    b.box(1.69,.14,1.06,body,0,1.66,1.06,{r:.07});
    b.box(1.56,.87,.09,0x53707f,0,.885,1.72,{rx:-.47,r:.04});
    b.box(1.43,.05,.06,trim,0,.99,1.93,{rx:-.47});
    b.sphere(1,body,0,1.847,-.624,{sx:.927,sy:.245,sz:1.552,seg:18});
    b.sphere(1,color,0,.858,1.552,{sx:.897,sy:.202,sz:.568,seg:16});
    b.box(.04,.861,.037,body,0,.879,1.778,{rx:-.47});
    grille(b,2.105,.716,.765,.346);
    headlamps(b,.615,.669,2.091,.159);
    runningGear(b,color,.972,.36,[-1.5,1.4]);
    for(const side of [-1,1]){
      b.box(.085,.85,.085,body,.78*side,.90,1.72,{rx:-.47});
      b.box(.08,.78,.86,trim,.79*side,.93,1.10,{r:.04});
      b.box(.055,.51,.23,trim,.78*side,.97,1.59,{rx:-.46});
      b.box(.18,.24,.16,trim,.94*side,1.11,1.63,{r:.06});
      b.box(.04,.05,.20,trim,.9*side,.81,.95);
      b.box(.04,.32,2.39,color,.917*side,.83,-.70,{r:.02});
      b.box(.06,.05,2.12,body,.925*side,.99,-.72);
      b.box(.066,.093,2.32,trim,.623*side,1.966,-.66,{r:.027});
      if(medical){
        b.box(.036,.16,2.5,0xf7bd43,.935*side,.736,-.68);
        b.cyl(.34,.34,.035,0x0d6675,.94*side,1.37,-1.28,{rz:Math.PI/2,seg:20});
        for(const a of [0,Math.PI/3,-Math.PI/3])b.box(.024,.105,.52,body,.969*side,1.336,-1.28,{rx:a});
        for(let j=0;j<4;j++)b.box(.155,.28,.03,j%2?0xffc845:color,(.14+j*.165)*side,.77,-2.18,{rz:side*.42});
      }else{
      b.box(.047,.097,2.49,color,.919*side,1.346,-.681,{r:.02});
      b.cyl(.306,.306,.049,color,.938*side,1.369,-.681,{rz:Math.PI/2,seg:18});
      b.torus(.252,.013,body,.969*side,1.394,-.681,{ry:Math.PI/2,seg:18,rings:4});
      b.box(.023,.207,.307,body,.97*side,1.293,-.681,{r:.01});
      for(const sign of [-1,1])b.box(.022,.019,.183,color,.985*side,1.427,-.681+.075*sign,{rx:sign*.51});
      }
      b.box(.76,1.07,.04,0xe2dfd5,.39*side,.70,-2.145,{r:.02});
      b.box(.69,.55,.055,0x354854,.39*side,1.13,-2.16,{r:.027});
      b.box(.58,.07,.03,0x658493,.39*side,1.54,-2.19);
      b.box(.13,.52,.08,0xb82f35,.817*side,.64,-2.133,{r:.03});
      b.box(.105,.1,.04,0xffba47,.817*side,.96,-2.18);
      b.box(.18,.048,.065,trim,.17*side,1,-2.17);
    }
    b.box(.48,.14,.05,0xffda89,0,.51,-2.17);
    b.box(.55,.06,.07,0xda4540,0,1.80,-2.12);
    if(medical){
      b.box(1.41,.105,.36,trim,0,2.035,.21,{r:.04});
      b.box(1.54,.09,.39,trim,0,1.969,-1.64,{r:.03});
      for(const a of [0,Math.PI/2])b.box(.23,.029,.82,0x137790,0,2.099,-.64,{ry:a});
    }else for(let i=-1;i<=1;i++)b.box(1.48,.067,.092,0xae7240,0,2.056,-.662+i*.77,{r:.027});
    b.box(1.6, 0.14, 0.1, 0x30333d, 0, 0.3, 2.12, { r: 0.04 });
    b.box(1.7, 0.14, 0.1, 0x30333d, 0, 0.3, -2.16, { r: 0.04 });
    g = b.geometry();
    vanCache.set(key, g);
  }
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true;
  const shadow=carGroundShadow();
  shadow.scale.set(1.06,1,1.14);
  m.add(shadow);
  return m;
}

/** A clipped tree in a planter. */
export function topiary(b: Builder, s = 1) {
  b.push(0, 0, 0, 0, s);
  b.box(0.6, 0.5, 0.6, 0xf4efe6, 0, 0, 0, { r: 0.04 });
  b.box(0.64, 0.08, 0.64, 0xd9b24a, 0, 0.44, 0);
  b.cyl(0.05, 0.06, 0.5, 0x8a5c36, 0, 0.5, 0, { seg: 6 });
  b.sphere(0.36, 0x3f8f52, 0, 1.2, 0, { seg: 10 });
  b.sphere(0.24, 0x4aa35c, 0, 1.72, 0, { seg: 10 });
  b.pop();
}

/** A three-tier marble fountain. */
export function fountain(b: Builder) {
  b.cyl(1.7, 1.8, 0.4, 0xf4efe6, 0, 0, 0, { seg: 20 });
  b.cyl(1.5, 1.5, 0.06, 0x7cc7ea, 0, 0.36, 0, { seg: 20 });
  b.cyl(0.24, 0.3, 1.0, 0xf4efe6, 0, 0.4, 0, { seg: 10 });
  b.cyl(0.9, 0.5, 0.16, 0xf4efe6, 0, 1.3, 0, { seg: 16 });
  b.cyl(0.8, 0.8, 0.04, 0x7cc7ea, 0, 1.44, 0, { seg: 16 });
  b.cyl(0.14, 0.18, 0.7, 0xf4efe6, 0, 1.46, 0, { seg: 8 });
  b.cyl(0.46, 0.24, 0.12, 0xf4efe6, 0, 2.1, 0, { seg: 12 });
  b.sphere(0.16, 0xd9b24a, 0, 2.36, 0, { seg: 10 });
}

// ---- international hub ------------------------------------------------------------------------

/** Bag drop belt: a low rubber-slatted conveyor running into a flap in the back wall. */
export function bagCarousel(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x2f6fb5;
  b.box(2.6, 0.5, 1.0, STEEL_D, 0, 0, 0, { r: 0.05 });
  b.box(2.64, 0.06, 1.04, STEEL, 0, 0.5, 0, { r: 0.02 });
  b.box(2.5, 0.03, 0.84, 0x26282f, 0, 0.56, 0);
  for (let i = 0; i < 10; i++) b.box(0.02, 0.031, 0.82, 0x3a3e4a, -1.15 + i * 0.255, 0.565, 0);
  for (const z of [-0.47, 0.47]) b.box(2.6, 0.14, 0.05, trim, 0, 0.56, z);
  // the flap where the belt disappears behind the wall
  b.box(1.0, 1.4, 0.5, 0x5a6472, -1.05, 0.5, -0.2, { r: 0.04 });
  b.box(0.8, 0.9, 0.02, 0x22262e, -1.05, 0.56, 0.06);
  for (let i = 0; i < 6; i++) b.box(0.12, 0.86, 0.025, 0x3a3e4a, -1.36 + i * 0.125, 0.58, 0.075);
  b.box(1.04, 0.1, 0.54, trim, -1.05, 1.9, -0.2, { r: 0.03 });
  if (tier >= 1) b.box(0.3, 0.3, 0.06, 0x7ee0a1, 0.9, 0.62, 0.5, { r: 0.03 });
}

/** Baggage cart for the plane's hold: a low flatbed with rails, the tow bar to the left. */
export function bagCart(b: Builder, theme: ThemeDef) {
  b.box(2.2, 0.2, 0.84, 0x5a6472, 0, 0.1, 0, { r: 0.03 });
  b.box(2.24, 0.04, 0.88, STEEL, 0, 0.3, 0);
  for (const x of [-0.85, 0.85]) for (const z of [-0.36, 0.36]) {
    b.cyl(0.13, 0.13, 0.1, 0x22262e, x, 0.13, z, { rx: Math.PI / 2, seg: 10 });
  }
  for (const z of [-0.42, 0.42]) b.box(2.2, 0.05, 0.04, theme.accent, 0, 0.62, z);
  for (const x of [-1.08, 1.08]) for (const z of [-0.42, 0.42]) b.box(0.05, 0.36, 0.05, STEEL_D, x, 0.3, z);
  b.box(1.1, 0.8, 0.05, theme.accent, 0, 0.3, -0.44);
  b.box(0.7, 0.18, 0.06, 0xfdfdf8, 0, 0.82, -0.42);
  b.box(0.4, 0.05, 0.05, DARK, -1.3, 0.2, 0);
}

export const terminalGlass = new THREE.MeshBasicMaterial({
  color: 0xabcfda, transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
});

/** Continuous runway glazing, interrupted only by the boarding door and structural mullions. */
export function gateFixtures(b: Builder, glass: Builder, theme: ThemeDef, doorX: number, D: number) {
  const z = -D + 0.06;
  const { windowStart: x0, windowEnd: x1, windowSill: sill, windowHead: head } = SKYLINE;
  for (const [a,c] of [[x0,doorX-.85],[doorX+.85,x1]]) {
    if(c<=a)continue;
    b.box(c-a,.075,.12,theme.counter,(a+c)/2,sill,z);
    glass.custom(new THREE.PlaneGeometry(c-a,head-sill),0xffffff,(a+c)/2,(head+sill)/2,z+.01);
  }
  b.box(x1-x0, 0.09, 0.12, theme.counter, (x0 + x1) / 2, head-.04, z);
  for (let x = x0; x <= x1; x += 4.86)
    if(Math.abs(x-doorX)>.85)b.box(0.065, head-sill, 0.10, theme.counter, x, sill, z);
  for(const side of [-1,1])b.box(.105,2.52,.16,theme.counter,doorX+side*.84,0,z+.025);
  b.box(1.80,.13,.17,theme.accent2,doorX,2.39,z+.03);
}

export function gateLeaves(doorX:number, depth:number) {
  return [-1,1].map(side=>{
    const b=new Builder(),glass=new Builder();
    b.box(.82,.22,.073,STEEL_D,0,.02,0);
    b.box(.82,.069,.075,STEEL,0,1.19,0);
    for(const edge of [-1,1])b.box(.038,2.25,.07,STEEL,edge*.390,.16,0);
    b.box(.82,.052,.07,STEEL,0,2.34,0);
    glass.custom(new THREE.PlaneGeometry(.77,2.12),0xb4d4db,0,1.28,0);
    const leaf=b.mesh();leaf.add(glass.mesh(MAT.glass,false));
    leaf.position.set(doorX+side*.405,0,-depth+.18);return leaf;
  });
}

/** A sloping, glazed passenger bridge. The unit geometry stretches from the scanner to the aircraft door. */
export function jetBridgeTunnel(b:Builder, glass:Builder, accent:number) {
  const rise = SKYLINE_DOCK.floorY - .105;
  b.fin([[0,-.025],[-1,rise-.025],[-1,rise+.105],[0,.105]],1.82,0xaebbc0,0,0,0,{ry:-Math.PI/2});
  for(const side of [-1,1]){
    const x=side*.90;
    b.fin([[0,.12],[-1,rise+.12],[-1,rise+.47],[0,.47]],.052,accent,x,0,0,{ry:-Math.PI/2});
    glass.fin([[0,.46],[-1,rise+.46],[-1,rise+2.10],[0,2.10]],.016,0xa1c5ce,x,0,0,{ry:-Math.PI/2});
    b.fin([[0,2.1],[-1,rise+2.1],[-1,rise+2.18],[0,2.18]],.07,STEEL_D,x,0,0,{ry:-Math.PI/2});
    for(let i=0;i<=6;i++) b.box(.052,2.05,.009,STEEL,x,.13+rise*i/6,-i/6);
  }
  for(let i=0;i<=6;i++) b.box(1.85,.067,.011,STEEL_D,0,2.13+rise*i/6,-i/6);
}
/** The cab at the end of a jet bridge, on its wheeled leg; it meets the plane's door at z = 0. */
export function jetBridgeCab(b: Builder) {
  const floor = SKYLINE_DOCK.floorY;
  b.box(2.3, 2.35, 1.1, 0xb9c1cc, 0, floor-.16, 0.55, { r: 0.1 });
  b.box(1.2, 1.98, 0.04, 0x22262e, 0, floor, 0.0);
  b.cyl(0.16, 0.2, floor, 0x5a6472, 0, 0, .75, { seg: 8 });
  b.box(1.08,.10,.13,STEEL_D,0,.21,.75);
  for (const s of [-0.5, 0.5]) b.cyl(0.24, 0.24, 0.2, 0x22262e, s, 0.12, .75, { rz: Math.PI / 2, seg: 10 });
}
