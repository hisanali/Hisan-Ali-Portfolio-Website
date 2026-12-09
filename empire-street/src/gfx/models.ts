import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { carGroundShadow } from './car-shadow';
import type { NightBuilder } from './night';
import { canopy } from './decor';
import type { ThemeDef } from '../config/types';
import { Builder, MAT, shade } from './builder';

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
  carousel: { out: [0.55, 0.6, 0.05], w: 2.6, d: 1.0 },
};

const HAZARD = 0xf2c230;
const ORANGE = 0xf2a51e;

/** Black and yellow hazard stripes along a strip facing +z. */
function hazard(b: Builder, w: number, h: number, x: number, y: number, z: number) {
  b.box(w, h, 0.02, HAZARD, x, y, z);
  const n = Math.max(2, Math.round(w / 0.22));
  for (let i = 0; i < n; i += 2) b.box(w / n, h, 0.025, 0x26282f, x - w / 2 + (i + 0.5) * (w / n), y, z);
}

/** A workbench base the industrial machines share: steel table with a dark plinth. */
function machineBase(b: Builder, w: number, d: number, trim: number) {
  b.box(w, 0.82, d * 0.9, 0x5a6472, 0, 0, 0, { r: 0.04 });
  b.box(w + 0.08, 0.1, d, STEEL_D, 0, 0.82, 0, { r: 0.03 });
  hazard(b, w - 0.1, 0.1, 0, 0.12, d * 0.45 + 0.005);
  b.box(w, 0.06, 0.03, trim, 0, 0.6, d * 0.45 + 0.01);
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
  b.cyl(0.09, 0.09, 0.5, STEEL, 0, 1.92, -0.12, { seg: 10 });
  b.box(0.66, 0.24, 0.46, 0x3a3e4a, 0, 1.68, -0.12, { r: 0.03 });
  b.box(0.66, 0.1, 0.46, STEEL, 0, 0.92, -0.12);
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
  for (let i = 0; i < 9; i++) b.cyl(0.035, 0.035, 0.7, STEEL, -1.1 + i * 0.275, 0.94, 0, { rx: Math.PI / 2, seg: 6 });
  // gantry with a hanging tool head
  for (const x of [-0.5, 0.5]) b.box(0.1, 1.55, 0.1, trim, x, 0.92, -0.38);
  b.box(1.16, 0.14, 0.14, trim, 0, 2.47, -0.38);
  b.box(0.22, 0.2, 0.62, ORANGE, 0.1, 2.3, -0.12, { r: 0.03 });
  b.box(0.08, 0.5, 0.08, STEEL_D, 0.1, 1.82, 0.12);
  b.box(0.2, 0.08, 0.16, DARK, 0.1, 1.76, 0.12);
  // an appliance half way through, its drum showing
  b.box(0.42, 0.44, 0.4, WHITE, 0, 0.94, 0.02, { r: 0.02 });
  b.cyl(0.13, 0.13, 0.02, 0x2a3a4c, 0, 1.15, 0.225, { rx: Math.PI / 2, seg: 12 });
  // control panel at the end of the line
  b.box(0.3, 0.42, 0.12, DARK, 1.1, 1.3, -0.42, { r: 0.02 });
  b.box(0.22, 0.14, 0.02, 0x7cc7ea, 1.1, 1.52, -0.355);
  if (tier >= 1) b.box(0.08, 0.3, 0.08, 0x57c785, -1.2, 0.92, -0.42);
}

/** CNC mill: an enclosed cabinet with a window and a screen on the side. */
export function cncMill(b: Builder, tier: number) {
  const body = tier >= 2 ? 0x2b3e52 : 0x3c5a78;
  machineBase(b, 2.4, 1.1, ORANGE);
  b.box(1.0, 1.25, 0.9, body, 0, 0.92, -0.08, { r: 0.06 });
  b.box(0.62, 0.62, 0.03, 0x9fd4ef, -0.08, 1.24, 0.375);
  b.box(0.68, 0.06, 0.04, STEEL, -0.08, 1.88, 0.38);
  b.box(0.06, 0.62, 0.04, STEEL, 0.28, 1.24, 0.38);
  // spindle visible through the window
  b.cyl(0.06, 0.06, 0.36, STEEL, -0.08, 1.38, 0.1, { seg: 8 });
  b.box(0.36, 0.06, 0.26, DARK, -0.08, 1.26, 0.1);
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
  const arm = tier >= 2 ? GOLD : ORANGE;
  machineBase(b, 2.6, 1.1, 0x3c5a78);
  b.cyl(0.26, 0.3, 0.14, DARK, 0, 0.92, -0.18, { seg: 14 });
  b.cyl(0.16, 0.18, 0.22, arm, 0, 1.06, -0.18, { seg: 12 });
  b.box(0.18, 0.72, 0.18, arm, 0.1, 1.24, -0.18, { rz: -0.4, r: 0.04 });
  b.sphere(0.12, DARK, 0.25, 1.86, -0.18, { seg: 10 });
  b.box(0.62, 0.15, 0.15, arm, 0.52, 1.8, -0.12, { rz: -0.35, ry: -0.3, r: 0.04 });
  b.box(0.1, 0.18, 0.18, DARK, 0.82, 1.62, 0.0);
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
  for (let i = 0; i < 6; i++) b.box(2.34, 0.15, 0.06, i % 2 ? 0xc9d1da : 0xb5bec8, 0, 1.55 + i * 0.17, -0.55);
  b.box(2.34, 1.55, 0.04, 0x2b2f36, 0, 0, -0.6);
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
  // a parcel on the belt and the screen
  b.box(0.26, 0.15, 0.2, 0xc9a26b, 0.32, 0.845, -0.05, { r: 0.01 });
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
    // trailer
    b.box(2.3, 2.45, 4.9, 0xf1f2f4, 0, 0.7, -0.9, { r: 0.06 });
    b.box(2.32, 0.34, 4.92, color, 0, 0.72, -0.9);
    for (const x of [-1.16, 1.16]) b.box(0.02, 0.5, 3.6, color, x, 2.2, -0.9);
    b.box(2.2, 0.16, 4.8, 0x30333d, 0, 0.55, -0.9);
    for (const z of [-2.75, -1.95]) for (const x of [-1.0, 1.0]) {
      b.cyl(0.42, 0.42, 0.3, 0x24262e, x, 0.42, z, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.2, 0.2, 0.32, 0xc9ced6, x, 0.42, z, { rz: Math.PI / 2, seg: 8 });
    }
    // cab
    b.box(2.2, 1.9, 1.6, color, 0, 0.55, 2.4, { r: 0.18 });
    b.box(2.0, 0.7, 0.08, 0x2a3a4c, 0, 1.55, 3.2, { r: 0.03 });
    b.box(2.24, 0.62, 0.9, 0x2a3a4c, 0, 1.55, 2.5, { r: 0.04 });
    b.box(2.0, 0.34, 0.1, 0x30333d, 0, 0.62, 3.22, { r: 0.04 });
    for (const x of [-0.75, 0.75]) b.box(0.4, 0.16, 0.06, 0xfff4c2, x, 0.95, 3.22, { r: 0.03 });
    for (const x of [-0.9, 0.9]) b.box(0.3, 0.16, 0.06, 0xe5484d, x, 0.9, -3.37, { r: 0.03 });
    for (const x of [-1.0, 1.0]) {
      b.cyl(0.42, 0.42, 0.3, 0x24262e, x, 0.42, 2.55, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.2, 0.2, 0.32, 0xc9ced6, x, 0.42, 2.55, { rz: Math.PI / 2, seg: 8 });
    }
    b.box(0.12, 0.5, 0.12, 0x9aa4b0, -0.85, 2.45, 1.75);
    g = b.geometry();
    truckCache.set(color, g);
  }
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true;
  return m;
}

let forkliftGeo: THREE.BufferGeometry | null = null;

/** A small forklift with an overhead guard; the forks stick out at +z. */
export function forkliftMesh(): THREE.Mesh {
  if (!forkliftGeo) {
    const b = new Builder();
    b.box(0.98, 0.5, 1.3, HAZARD, 0, 0.18, -0.15, { r: 0.08 });
    b.box(0.98, 0.42, 0.38, 0x3a3e4a, 0, 0.22, -0.72, { r: 0.08 });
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
  b.box(2.4, 0.86, 1.0, 0x6b4a36, 0, 0, 0, { r: 0.06 });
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
  b.box(2.0, 0.86, 1.0, 0xe9e2d4, 0, 0, 0, { r: 0.06 });
  b.box(2.06, 0.08, 1.06, WOOD, 0, 0.86, 0, { r: 0.03 });
  b.box(0.5, 0.1, 0.62, body, -0.58, 0.94, 0, { r: 0.04 });
  b.box(0.22, 0.56, 0.26, body, -0.58, 1.02, -0.22, { r: 0.05 });
  b.box(0.3, 0.2, 0.62, body, -0.58, 1.5, -0.02, { r: 0.08 });
  b.cyl(0.25, 0.17, 0.26, STEEL, -0.58, 1.04, 0.1, { seg: 12 });
  b.cyl(0.04, 0.04, 0.26, STEEL_D, -0.58, 1.26, 0.1, { seg: 6 });
  // flour sack and floured board
  b.box(0.34, 0.44, 0.3, 0xf3ead8, -0.05, 0.94, -0.28, { r: 0.09 });
  b.box(0.2, 0.1, 0.02, 0xc8402f, -0.05, 1.1, -0.125);
  b.box(0.86, 0.03, 0.82, 0xf6efe0, 0.52, 0.94, 0.05, { r: 0.01 });
  if (tier >= 1) b.box(1.9, 0.05, 0.9, WOOD_D, 0, 0.36, 0);
}

/** Brick dome oven with a dough shelf on the left and a serving board on the right. */
export function pizzaOven(b: Builder, tier: number) {
  const cx = -0.05, spring = 1.15;
  // A log bay under the hearth leaves the split ends visible between masonry piers.
  b.box(1.36, 0.9, 0.79, 0x95593f, cx, 0, -0.15, { r: 0.035 });
  for (const x of [-0.62, 0.52]) b.box(0.22, 0.90, 0.39, 0xb8704e, x, 0, 0.355);
  b.box(0.94, 0.61, 0.035, 0x43352d, cx, 0.13, 0.26);
  b.box(1.36, 0.16, 0.35, 0xb8704e, cx, 0.74, 0.38);
  b.box(1.36, 0.11, 0.36, 0x916346, cx, 0, 0.38);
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

/** Soft-serve machine on a cabinet, with two taps and a cone rack. */
export function softServe(b: Builder, tier: number) {
  const body = tier >= 2 ? GOLD : 0xf7a8c4;
  b.box(2.1, 0.86, 1.0, 0xfdf6ee, 0, 0, 0, { r: 0.06 });
  b.box(2.16, 0.08, 1.06, 0xdfe6ee, 0, 0.86, 0, { r: 0.03 });
  b.box(0.95, 0.78, 0.7, body, -0.48, 0.94, -0.08, { r: 0.08 });
  b.box(0.8, 0.22, 0.04, 0xfdfdf8, -0.48, 1.38, 0.275, { r: 0.02 });
  for (const x of [-0.7, -0.26]) {
    b.cyl(0.05, 0.05, 0.14, 0xcfd6dd, x, 1.08, 0.32, { seg: 8 });
    b.box(0.05, 0.12, 0.05, DARK, x, 1.22, 0.36);
  }
  b.box(0.8, 0.03, 0.26, 0xcfd6dd, -0.48, 0.95, 0.38);
  if (tier >= 1) b.sphere(0.2, 0xfdf3dc, -0.48, 1.86, -0.08, { seg: 9, rings: 6 });
  if (tier >= 1) b.cyl(0.16, 0.03, 0.26, 0xd9a05b, -0.48, 1.62, -0.08, { seg: 8, rx: Math.PI });
}

/** Milkshake bench: a row of blenders, with a bay on the left for milk. */
export function blender(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x4c8df6;
  b.box(2.3, 0.86, 1.0, 0xfdf6ee, 0, 0, 0, { r: 0.06 });
  b.box(2.36, 0.08, 1.06, 0xdfe6ee, 0, 0.86, 0, { r: 0.03 });
  for (const x of [-0.18, 0.2]) {
    b.box(0.3, 0.16, 0.3, trim, x, 0.94, -0.1, { r: 0.04 });
    b.cyl(0.12, 0.09, 0.34, 0xe9f4fb, x, 1.1, -0.1, { seg: 8 });
    b.cyl(0.125, 0.125, 0.04, DARK, x, 1.44, -0.1, { seg: 8 });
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

/** Drive-through wash arch standing over a lane that runs front to back, with a supply cart beside it. */
export function washBay(b: Builder, theme: ThemeDef, cartX: number, cartZ: number) {
  const span = 1.45;
  for (const z of [-1.5, 1.5]) {
    for (const x of [-span, span]) {
      b.box(0.3, 0.16, 0.3, 0x4f5d6b, x, 0, z);
      b.box(0.2, 3.1, 0.2, theme.accent, x, 0.16, z, { r: 0.04 });
    }
    b.box(span * 2 + 0.36, 0.3, 0.3, theme.accent, 0, 3.2, z, { r: 0.06 });
  }
  for (const x of [-span, span]) b.box(0.18, 0.22, 3.2, theme.accent, x, 3.24, 0, { r: 0.05 });
  // open slatted roof, so the car underneath stays in view
  for (const z of [-1.0, -0.33, 0.33, 1.0]) b.box(span * 2 + 0.2, 0.08, 0.14, 0xf5fbff, 0, 3.46, z);
  b.box(span * 2 + 0.56, 0.16, 0.2, theme.accent2, 0, 3.46, 1.7, { r: 0.05 });
  // hanging cloth strips and side rollers
  for (let i = 0; i < 9; i++) b.box(0.2, 1.25, 0.07, [0x4c8df6, 0xfdfdff, 0xf28ab2][i % 3], -1.04 + i * 0.26, 1.95, -0.2 + (i % 2) * 0.4);
  for (const x of [-span + 0.24, span - 0.24]) {
    b.cyl(0.2, 0.2, 1.7, 0x4c8df6, x, 0.25, -0.9, { seg: 10 });
    b.cyl(0.21, 0.21, 0.24, 0xfdfdff, x, 0.7, -0.9, { seg: 10 });
    b.cyl(0.21, 0.21, 0.24, 0xfdfdff, x, 1.3, -0.9, { seg: 10 });
  }
  for (const x of [-0.9, 0, 0.9]) b.box(0.08, 0.14, 0.08, 0x9aa4b0, x, 3.06, 1.5);
  // wet floor with a drain down the middle
  b.box(span * 2 - 0.4, 0.012, 4.4, 0x7f96a8, 0, 0.012, 0);
  b.box(0.3, 0.014, 3.6, 0x4f5d6b, 0, 0.014, 0);
  // supply cart
  b.box(0.9, 0.06, 0.7, 0xcfd6dd, cartX, 0.72, cartZ, { r: 0.02 });
  b.box(0.9, 0.05, 0.7, 0xcfd6dd, cartX, 0.3, cartZ, { r: 0.02 });
  for (const x of [-0.4, 0.4]) for (const z of [-0.3, 0.3]) {
    b.box(0.05, 0.7, 0.05, 0x9aa4b0, cartX + x, 0.08, cartZ + z);
    b.sphere(0.06, DARK, cartX + x, 0.06, cartZ + z, { seg: 6, rings: 4 });
  }
  b.box(0.06, 0.4, 0.7, theme.accent, cartX + 0.45, 0.72, cartZ);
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

/** Workbench where parts are put together: parts tray on the left, finished goods on the right. */
export function workbench(b: Builder, tier: number) {
  b.box(2.2, 0.82, 0.9, 0x4f5d6b, 0, 0, 0, { r: 0.04 });
  b.box(2.3, 0.08, 1.0, WOOD, 0, 0.82, 0, { r: 0.03 });
  for (const x of [-0.55, 0.55]) b.box(0.9, 0.3, 0.02, 0x3a4250, x, 0.36, 0.455);
  for (const x of [-0.55, 0.55]) b.box(0.3, 0.04, 0.04, 0xcfd6dd, x, 0.58, 0.47);
  // pegboard with tools
  b.box(2.3, 0.95, 0.06, 0xe6ebf0, 0, 0.9, -0.47);
  for (let i = 0; i < 6; i++) b.box(0.07, 0.3 + (i % 3) * 0.08, 0.03, [0xe24a3b, 0x4c8df6, 0xffc23d, 0x57c785][i % 4], -0.9 + i * 0.36, 1.3, -0.43);
  b.box(2.34, 0.08, 0.1, tier >= 2 ? GOLD : 0x3457d5, 0, 1.85, -0.47, { r: 0.03 });
  // anti-static mat, a board under repair and a magnifier lamp
  b.box(0.62, 0.012, 0.5, 0x2f9e5b, 0, 0.9, 0.05);
  b.box(0.3, 0.02, 0.2, 0x22262e, 0, 0.912, 0.05);
  b.box(0.05, 0.42, 0.05, 0x9aa4b0, 0.34, 0.9, -0.3);
  b.box(0.3, 0.04, 0.05, 0x9aa4b0, 0.22, 1.3, -0.3, { rz: 0.3 });
  b.cyl(0.11, 0.11, 0.04, tier >= 2 ? GOLD : 0xfdfdf8, 0.08, 1.24, -0.3, { seg: 10 });
}

/** Fuel pump beside a lane that runs front to back, under a slim canopy, with a rack of cans beside it. */
export function fuelBay(b: Builder, theme: ThemeDef, cartX: number, cartZ: number) {
  const ix = 1.6;
  // painted island and the worn concrete of the lane
  b.box(2.5, 0.012, 4.4, 0x8a93a1, 0, 0.012, 0);
  b.box(0.95, 0.03, 3.9, 0xdfe3ea, ix, 0.012, -0.2, { r: 0.01 });
  for (const z of [-2.05, 1.65]) b.box(0.95, 0.034, 0.16, theme.accent2, ix, 0.012, z);
  // the pump
  b.box(0.7, 0.14, 0.6, 0x4f5d6b, ix, 0, -1.3, { r: 0.03 });
  b.box(0.6, 1.36, 0.5, 0xfdfdf8, ix, 0.14, -1.3, { r: 0.05 });
  b.box(0.62, 0.36, 0.52, theme.accent, ix, 1.16, -1.3, { r: 0.05 });
  b.box(0.03, 0.26, 0.34, 0x22262e, ix - 0.31, 0.82, -1.3);
  b.box(0.035, 0.07, 0.26, 0x7ee0a1, ix - 0.31, 0.96, -1.3);
  b.box(0.035, 0.1, 0.34, theme.accent2, ix - 0.31, 0.62, -1.3);
  // nozzle holster and hose
  b.box(0.1, 0.26, 0.1, 0x22262e, ix - 0.36, 0.5, -1.08, { r: 0.02 });
  b.box(0.05, 0.62, 0.05, 0x22262e, ix - 0.37, 0.16, -1.5, { rx: 0.25 });
  b.box(0.05, 0.05, 0.36, 0x22262e, ix - 0.37, 0.2, -1.3);
  // canopy: one post through the pump and a narrow roof, so the car stays in view
  b.box(0.18, 1.9, 0.18, 0xe9eef3, ix, 1.5, -1.3);
  b.box(3.0, 0.14, 1.5, theme.accent, ix - 0.95, 3.36, -1.3, { r: 0.05 });
  b.box(2.9, 0.16, 1.4, 0xfdfdf8, ix - 0.95, 3.48, -1.3, { r: 0.05 });
  for (const x of [-0.9, 0.2]) b.box(0.5, 0.03, 0.5, 0xfff3c4, ix - 0.95 + x, 3.34, -1.3);
  // can rack
  b.box(0.9, 0.06, 0.7, 0xcfd6dd, cartX, 0.72, cartZ, { r: 0.02 });
  b.box(0.9, 0.05, 0.7, 0xcfd6dd, cartX, 0.3, cartZ, { r: 0.02 });
  for (const x of [-0.4, 0.4]) for (const z of [-0.3, 0.3]) b.box(0.05, 0.72, 0.05, 0x9aa4b0, cartX + x, 0, cartZ + z);
  b.box(0.06, 0.4, 0.7, theme.accent, cartX + 0.45, 0.72, cartZ);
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

/** Checkout lane: a conveyor running front to back, with the register on the cashier's side (east). */
export function tillLane(b: Builder, theme: ThemeDef) {
  b.box(0.9, 0.84, 2.3, theme.counter, 0, 0, 0, { r: 0.06 });
  b.box(0.98, 0.07, 2.38, theme.counterTop, 0, 0.84, 0, { r: 0.03 });
  b.box(0.6, 0.02, 1.2, DARK, -0.08, 0.915, -0.45);
  b.box(0.7, 0.03, 0.06, 0xcfd6dd, -0.08, 0.915, 0.19);
  b.box(0.66, 0.14, 0.6, 0xdfe6ee, -0.06, 0.91, 0.72, { r: 0.03 });
  b.box(0.4, 0.2, 0.34, DARK, 0.2, 0.91, 0.1, { r: 0.03 });
  b.box(0.34, 0.26, 0.04, 0x7cc7ea, 0.26, 1.14, 0.1, { ry: -Math.PI / 2 });
  b.box(0.06, 0.9, 0.06, 0x9aa4b0, -0.4, 0.91, -1.08);
  b.box(0.3, 0.3, 0.08, theme.accent, -0.4, 1.7, -1.08, { r: 0.04 });
  b.box(0.04, 0.1, 2.3, theme.accent2, -0.47, 0.5, 0);
}

/** Enamel counter lamp on a short brass arm, mounted behind the register. */
export function counterLamp(b: Builder, x: number, top: number, z: number) {
  b.cyl(0.14, 0.18, 0.06, 0x856442, x, top, z, { seg: 12 });
  b.cyl(0.047, 0.055, 1.07, 0xb78a52, x, top + 0.05, z, { seg: 8 });
  b.box(0.08, 0.075, 0.39, 0xb78a52, x, top + 1.07, z + 0.16);
  b.cyl(0.08, 0.09, 0.12, 0x967044, x, top + 0.98, z + 0.32, { seg: 10 });
  b.lathe([[0.35, 0], [0.35, 0.045], [0.26, 0.11], [0.12, 0.20], [0.075, 0.21]],
    0x356459, x, top + 0.79, z + 0.32, { seg: 16 });
  b.cyl(0.35, 0.34, 0.035, 0xe3b677, x, top + 0.775, z + 0.32, { seg: 16 });
  b.cyl(0.31, 0.30, 0.032, 0xffe7b6, x, top + 0.75, z + 0.32, { seg: 16 });
}

/** Straight service counter of the given length with a till. */
export function counter(b: Builder, len: number, theme: ThemeDef) {
  b.box(len, 0.9, 0.9, theme.counter, 0, 0, 0, { r: 0.07 });
  b.box(len + 0.12, 0.09, 1.02, theme.counterTop, 0, 0.9, 0, { r: 0.035 });
  b.box(len - 0.3, 0.1, 0.04, theme.accent2, 0, 0.55, 0.455);
  // till
  const tx = len / 2 - 0.75;
  b.box(0.5, 0.24, 0.42, DARK, tx, 0.99, -0.05, { r: 0.04 });
  b.box(0.42, 0.3, 0.05, 0x55c2f0, tx, 1.2, -0.2, { rx: -0.35, r: 0.02 });
  b.box(0.1, 0.12, 0.1, STEEL, tx, 1.0, 0.22);
  // stock mat
  b.box(1.05, 0.02, 0.72, shade(theme.counterTop, -0.12), -len / 2 + 1.0, 0.99, 0, { r: 0.01 });
}

export function windowCounter(b: Builder, theme: ThemeDef) {
  // shelf inside, awning outside
  b.box(1.9, 0.86, 0.7, theme.counter, 0, 0, -0.8, { r: 0.06 });
  b.box(2.0, 0.08, 0.8, theme.counterTop, 0, 0.86, -0.8, { r: 0.03 });
  b.box(1.9, 0.08, 0.5, theme.counterTop, 0, 0.9, 0.1, { r: 0.03 });
  b.box(0.14, 2.5, 0.16, WHITE, -0.95, 0, 0);
  b.box(0.14, 2.5, 0.16, WHITE, 0.95, 0, 0);
  b.box(2.04, 0.14, 0.16, WHITE, 0, 2.4, 0);
  canopy(b.push(0, 2.51, 0.02), 2.04, 0.42, theme.accent); b.pop();
}

export function driveWindow(b: Builder, theme: ThemeDef) {
  // Sits on the west wall: +x is inside the shop.
  b.box(0.7, 0.86, 1.9, theme.counter, 0.85, 0, 0, { r: 0.06 });
  b.box(0.8, 0.08, 2.0, theme.counterTop, 0.85, 0.86, 0, { r: 0.03 });
  b.box(0.5, 0.08, 1.8, theme.counterTop, -0.1, 0.92, 0, { r: 0.03 });
  b.box(0.16, 2.5, 0.12, WHITE, 0, 0, -0.96);
  b.box(0.16, 2.5, 0.12, WHITE, 0, 0, 0.96);
  b.box(0.16, 0.14, 2.04, WHITE, 0, 2.4, 0);
  canopy(b.push(-0.02, 2.51, 0, -Math.PI / 2), 2.04, 0.42, theme.accent2); b.pop();
  // menu board and order post beside the lane
  b.box(0.14, 1.5, 0.14, DARK, -0.45, 0, 2.6);
  b.box(0.16, 1.1, 1.3, theme.accent, -0.45, 1.3, 2.6, { r: 0.05 });
  b.box(0.04, 0.8, 1.0, 0xfff6e0, -0.54, 1.45, 2.6);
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
      b.cyl(0.29, 0.27, 0.075, theme.accent2, 0, 0.285, 0, { seg: 12 });
      b.torus(0.20, 0.027, theme.accent, 0, 0.68, -0.20, { seg: 12 });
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

export function tree(b: Builder, s = 1, hue = 0) {
  const leaf = [0x58b368, 0x6cc47a, 0x4aa35c, 0x7fcf7a, 0xf3a65a][hue % 5];
  b.push(0, 0, 0, hue, s);
  b.cyl(0.16, 0.22, 1.5, 0x8a5c36, 0, 0, 0, { seg: 7 });
  b.sphere(1.0, leaf, 0, 2.3, 0, { seg: 9 });
  b.sphere(0.72, shade(leaf, 0.12), 0.55, 2.9, 0.2, { seg: 8 });
  b.sphere(0.68, shade(leaf, -0.1), -0.55, 2.7, -0.2, { seg: 8 });
  b.pop();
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
  b.box(1.6, 0.08, 0.5, WOOD, 0, 0.42, 0, { r: 0.03 });
  b.box(1.6, 0.4, 0.07, WOOD, 0, 0.56, -0.24, { r: 0.03, rx: -0.12 });
  for (const x of [-0.65, 0.65]) b.box(0.08, 0.42, 0.46, 0x39404d, x, 0, 0);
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
    triangle(roof[i], roof[j], [0, height, (roofRear + roofFront) / 2], color);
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
export function carGeometry(color: number): THREE.BufferGeometry {
  const hit = carCache.get(color);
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
  b.box(1.78, 0.53, 3.7, color, 0, 0.285, 0, { r: 0.16 });
  b.box(1.45, 0.055, 0.73, color, 0, 0.785, 1.29, { r: 0.025 });
  for (const side of [-1, 1]) {
    const x = side * 0.82;
    for (const z of [-1.17, 1.14]) {
      b.cyl(0.335, 0.335, 0.23, 0x272b31, x, 0.335 - 0.115, z, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.185, 0.185, 0.04, 0x9da8ae, side * 0.936, 0.315, z, { rz: Math.PI / 2, seg: 10 });
      b.cyl(0.094, 0.094, 0.032, 0x505e69, side * 0.96, 0.319, z, { rz: Math.PI / 2, seg: 8 });
    }
    b.box(0.19, 0.105, 0.23, color, side * 0.823, 0.865, 0.61, { r: 0.045 });
    b.box(0.035, 0.044, 0.18, trim, side * 0.882, 0.685, -0.15);
    if (wagon) b.box(0.065, 0.06, 1.43, trim, side * 0.47, height - 0.01, -0.5, { r: 0.02 });
    b.box(0.43, 0.135, 0.085, 0xffedce, side * 0.58, 0.52, 1.837, { r: 0.028 });
    b.box(0.43, 0.14, 0.085, 0xcc4542, side * 0.58, 0.53, -1.837, { r: 0.028 });
  }
  b.box(0.87, 0.11, 0.06, trim, 0, 0.455, 1.852, { r: 0.025 });
  b.box(1.47, 0.1, 0.115, trim, 0, 0.335, -1.82, { r: 0.035 });
  b.box(0.36, 0.115, 0.035, 0xf2e6cb, 0, 0.51, -1.858);
  const body = b.geometry();
  const cabin = carCabin(color, rear, roofRear, roofFront, height);
  const geometry = mergeGeometries([body, cabin])!;
  body.dispose(); cabin.dispose();
  carCache.set(color, geometry);
  return geometry;
}

const scooterCache = new Map<number, THREE.BufferGeometry>();

/** Delivery scooter with a pizza box on the back; the rider is a character drawn on top. Faces +z. */
export function scooterMesh(color: number): THREE.Mesh {
  let g = scooterCache.get(color);
  if (!g) {
    const b = new Builder();
    for (const z of [-0.62, 0.66]) {
      b.cyl(0.24, 0.24, 0.14, 0x24262e, 0, 0.24, z, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.1, 0.1, 0.16, 0xc9ced6, 0, 0.24, z, { rz: Math.PI / 2, seg: 8 });
    }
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
  m.castShadow = true;
  return m;
}

export function carMesh(color: number): THREE.Mesh {
  const m = new THREE.Mesh(carGeometry(color), MAT.solid);
  m.receiveShadow = true;
  m.add(carGroundShadow());
  return m;
}

// ---- cinema ---------------------------------------------------------------------------------

/** Ticket printer: a roll of tickets feeding out of a machine on a short cabinet. */
export function ticketPrinter(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xb3263a;
  b.box(1.7, 0.86, 1.0, 0x3a2f4a, 0, 0, 0, { r: 0.06 });
  b.box(1.76, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  b.box(1.72, 0.1, 0.04, trim, 0, 0.62, 0.5);
  b.box(0.62, 0.42, 0.56, 0x22262e, -0.42, 0.94, -0.12, { r: 0.05 });
  b.box(0.4, 0.03, 0.3, 0xffd166, -0.42, 1.0, 0.24);
  b.cyl(0.17, 0.17, 0.22, 0xffd166, -0.42, 1.44, -0.12, { seg: 12, rz: Math.PI / 2 });
  b.cyl(0.05, 0.05, 0.36, 0x9aa4b0, -0.42, 1.37, -0.12, { seg: 8, rz: Math.PI / 2 });
  for (const x of [-0.62, -0.22]) b.box(0.05, 0.3, 0.05, 0x9aa4b0, x, 1.36, -0.12);
  b.box(1.7, 0.55, 0.06, trim, 0, 0.94, -0.47, { r: 0.03 });
}

/** Popcorn machine: a lit glass cabinet with a kettle, on a striped cart. */
export function popcornMachine(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xd9412f;
  b.box(2.1, 0.86, 1.0, 0xfdf6ee, 0, 0, 0, { r: 0.06 });
  for (let i = 0; i < 5; i++) b.box(0.2, 0.7, 0.02, 0xd9412f, -0.84 + i * 0.42, 0.08, 0.5);
  b.box(2.16, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  // the glass box
  b.box(1.0, 0.06, 0.8, trim, -0.48, 0.94, -0.06);
  for (const x of [-0.95, -0.01]) for (const z of [-0.43, 0.31]) b.box(0.05, 0.8, 0.05, trim, x, 1.0, z);
  b.box(0.92, 0.76, 0.02, 0xfdf3dc, -0.48, 1.0, -0.42);
  b.dome(0.4, 0xffe38a, -0.48, 1.0, -0.06, Math.PI / 2, { sy: 0.55, seg: 10 });
  b.sphere(0.12, 0xfff3c4, -0.3, 1.2, 0.05, { seg: 6 });
  b.sphere(0.1, 0xfff3c4, -0.62, 1.18, -0.16, { seg: 6 });
  b.cyl(0.16, 0.12, 0.16, 0x9aa4b0, -0.48, 1.5, -0.06, { seg: 10 });
  b.box(1.1, 0.16, 0.9, trim, -0.48, 1.8, -0.06, { r: 0.05 });
  b.box(0.7, 0.12, 0.03, 0xffd166, -0.48, 1.82, 0.4);
}

/** Soda fountain: a dispenser with three taps and a drip tray. */
export function sodaFountain(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x4c8df6;
  b.box(2.1, 0.86, 1.0, 0x3a2f4a, 0, 0, 0, { r: 0.06 });
  b.box(2.16, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  b.box(2.12, 0.1, 0.04, trim, 0, 0.62, 0.5);
  b.box(1.1, 0.7, 0.55, 0xe6ebf0, -0.46, 0.94, -0.16, { r: 0.05 });
  b.box(1.12, 0.2, 0.57, trim, -0.46, 1.45, -0.16, { r: 0.04 });
  [0xe24a3b, 0xffc23d, 0x57c785].forEach((c, i) => {
    const x = -0.8 + i * 0.34;
    b.box(0.16, 0.16, 0.04, c, x, 1.22, 0.125);
    b.box(0.06, 0.14, 0.08, 0x39404d, x, 1.06, 0.16);
  });
  b.box(1.1, 0.03, 0.3, 0x9aa4b0, -0.46, 0.945, 0.26);
  b.cyl(0.07, 0.055, 0.34, 0xfdfdf8, 0.2, 0.94, -0.3, { seg: 8 });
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

/** The screen and its curtains, built against the back wall. `w` is the width of the screen. */
export function cinemaScreen(b: Builder, w: number, theme: ThemeDef) {
  b.box(w + 0.5, 2.5, 0.12, 0x16131f, 0, 0.9, 0);
  b.box(w + 0.9, 0.2, 0.3, theme.accent2, 0, 3.4, 0.06, { r: 0.05 });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) b.cyl(0.14, 0.16, 2.6, i % 2 ? shade(theme.accent, -0.12) : theme.accent, side * (w / 2 + 0.5 - i * 0.22), 0.85, 0.16, { seg: 7 });
  }
  b.box(w + 1.4, 0.5, 0.5, 0x22262e, 0, 0, 0.2);
}

// ---- gym ------------------------------------------------------------------------------------

/** Laundry: a washer and a dryer side by side, with a folding shelf where clean towels pile up. */
export function towelWasher(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x12a3a8;
  for (const x of [-0.56]) {
    b.box(0.94, 0.9, 0.92, 0xfdfdf8, x, 0, 0, { r: 0.05 });
    b.cyl(0.29, 0.29, 0.05, 0x9aa4b0, x, 0.14, 0.45, { seg: 14, rx: Math.PI / 2 });
    b.cyl(0.22, 0.22, 0.06, 0x9fd4f2, x, 0.135, 0.46, { seg: 14, rx: Math.PI / 2 });
    b.box(0.8, 0.12, 0.03, trim, x, 0.74, 0.46);
    b.box(0.12, 0.06, 0.035, 0x22262e, x + 0.26, 0.77, 0.47);
  }
  b.box(1.0, 0.86, 0.92, 0xe6ebf0, 0.52, 0, 0, { r: 0.05 });
  b.box(1.06, 0.08, 0.98, STEEL, 0.52, 0.86, 0, { r: 0.03 });
  b.box(0.9, 0.3, 0.02, 0xcfd6dd, 0.52, 0.3, 0.465);
  b.box(2.06, 0.6, 0.06, trim, 0, 0.94, -0.46, { r: 0.03 });
  b.box(0.5, 0.3, 0.3, 0xfdfdf8, -0.56, 0.9, -0.2, { r: 0.06 });
}

/** Treadmill, pointing at the back wall. The runner stands in the middle of the belt. */
export function treadmill(b: Builder, theme: ThemeDef) {
  b.box(0.86, 0.12, 1.7, 0x2b3038, 0, 0, 0, { r: 0.04 });
  b.box(0.62, 0.02, 1.4, 0x16181d, 0, 0.12, 0.06);
  for (const x of [-0.4, 0.4]) {
    b.box(0.07, 0.07, 1.7, theme.accent, x, 0.1, 0, { r: 0.02 });
    b.box(0.06, 1.05, 0.06, 0x9aa4b0, x, 0.12, -0.72, { rx: 0.14 });
    b.box(0.05, 0.05, 0.6, 0x9aa4b0, x, 1.02, -0.5);
  }
  b.box(0.86, 0.3, 0.1, 0x22262e, 0, 1.08, -0.84, { r: 0.04, rx: -0.4 });
  b.box(0.5, 0.18, 0.02, theme.accent2, 0, 1.15, -0.78, { rx: -0.4 });
}

/** Weights bench with a barbell on its rack and a few plates on the floor. */
export function weightsBench(b: Builder, theme: ThemeDef) {
  b.box(0.5, 0.12, 1.25, theme.accent, 0, 0.26, 0, { r: 0.04 });
  for (const z of [-0.5, 0.5]) b.box(0.44, 0.26, 0.08, 0x39404d, 0, 0, z);
  for (const x of [-0.42, 0.42]) {
    b.box(0.07, 1.0, 0.07, 0x9aa4b0, x, 0, -0.62);
    b.box(0.07, 0.07, 0.16, 0x9aa4b0, x, 0.92, -0.56);
  }
  b.cyl(0.03, 0.03, 1.5, 0xcfd6dd, 0, 0.26, -0.56, { seg: 8, rz: Math.PI / 2 });
  for (const x of [-0.62, 0.62]) {
    b.cyl(0.2, 0.2, 0.07, 0x22262e, x, 0.975, -0.56, { seg: 14, rz: Math.PI / 2 });
    b.cyl(0.14, 0.14, 0.06, theme.accent2, x + Math.sign(x) * 0.07, 0.98, -0.56, { seg: 12, rz: Math.PI / 2 });
  }
}

// ---- beachfront -----------------------------------------------------------------------------

export function palm(b: Builder, s = 1, lean = 0) {
  b.push(0, 0, 0, lean * 2.1, s);
  for (let i = 0; i < 5; i++) b.cyl(0.13 - i * 0.012, 0.16 - i * 0.012, 0.72, i % 2 ? 0x9a6b3f : 0x8a5c36, lean * i * 0.14, i * 0.68, 0, { seg: 7 });
  const tx = lean * 0.7;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    b.box(1.5, 0.05, 0.42, i % 2 ? 0x4aa35c : 0x58b368, tx + Math.cos(a) * 0.68, 3.36, Math.sin(a) * 0.68, { ry: -a, rz: -0.38, r: 0.02 });
  }
  b.sphere(0.2, 0x6b4a2a, tx, 3.42, 0, { seg: 7 });
  b.sphere(0.11, 0x7a5230, tx + 0.16, 3.28, 0.1, { seg: 6 });
  b.pop();
}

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
  b.box(2.3, 0.82, 0.9, 0x5a6472, 0, 0, 0, { r: 0.04 });
  b.box(2.4, 0.08, 1.0, STEEL, 0, 0.82, 0, { r: 0.03 });
  for (const x of [-0.55, 0.55]) b.box(0.9, 0.3, 0.02, 0x3a4250, x, 0.36, 0.455);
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
  b.box(2.2, 0.82, 0.9, WOOD_D, 0, 0, 0, { r: 0.04 });
  b.box(2.3, 0.08, 1.0, 0xe2c08d, 0, 0.82, 0, { r: 0.03 });
  for (const x of [-0.55, 0.55]) b.box(0.9, 0.3, 0.02, 0x6b4a2e, x, 0.36, 0.455);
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
  b.box(2.2, 0.82, 0.9, 0x5b4636, 0, 0, 0, { r: 0.04 });
  b.box(2.3, 0.08, 1.0, 0xf1e6d2, 0, 0.82, 0, { r: 0.03 });
  for (const x of [-0.55, 0.55]) b.box(0.9, 0.3, 0.02, 0x46362a, x, 0.36, 0.455);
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

/** Concierge cabinet: pigeonholes with a key in each, and the card encoder on the top. */
export function keyDesk(b: Builder, tier: number) {
  const gold = tier >= 2 ? GOLD : 0xe2b857;
  b.box(1.8, 0.86, 0.9, 0x2c2238, 0, 0, 0, { r: 0.05 });
  b.box(1.86, 0.08, 0.96, 0xfaf3e3, 0, 0.86, 0, { r: 0.03 });
  b.box(1.7, 0.06, 0.03, gold, 0, 0.5, 0.455);
  b.box(1.8, 1.0, 0.08, 0x3b2c22, 0, 0.94, -0.42);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
    const x = -0.68 + i * 0.34;
    const y = 1.1 + r * 0.4;
    b.box(0.26, 0.3, 0.03, 0x241c2e, x, y, -0.375);
    b.box(0.045, 0.13, 0.02, gold, x, y + 0.08, -0.355);
  }
  b.box(1.86, 0.1, 0.14, gold, 0, 1.94, -0.42, { r: 0.03 });
  b.box(0.3, 0.1, 0.22, DARK, -0.5, 0.94, 0.06, { r: 0.02 });
  b.box(0.2, 0.012, 0.03, 0x57c785, -0.5, 1.04, 0.1);
  // the bell
  b.cyl(0.09, 0.09, 0.02, 0x3b2c22, -0.08, 0.94, 0.24, { seg: 10 });
  b.dome(0.07, gold, -0.08, 0.96, 0.24, Math.PI / 2, { seg: 10 });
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

/** Lobby bar: a dark cabinet with bottles on a glass shelf behind. */
export function lobbyBar(b: Builder, theme: ThemeDef) {
  b.box(2.24, 0.82, 0.84, theme.counter, 0, 0, 0, { r: 0.04 });
  b.box(2.28, 0.06, 0.88, theme.counterTop, 0, 0.82, 0, { r: 0.02 });
  b.box(2.2, 0.06, 0.03, theme.accent2, 0, 0.4, 0.425);
  b.box(2.2, 1.14, 0.08, 0x3b2c22, 0, 0.88, -0.38);
  b.box(2.1, 0.04, 0.3, 0xcfe8f7, 0, 1.5, -0.2);
  for (let i = 0; i < 6; i++) {
    const x = -0.9 + i * 0.36;
    b.cyl(0.05, 0.05, 0.2, [0x1f5a3c, 0x7b2f45, 0x2c2238][i % 3], x, 1.54, -0.2, { seg: 8 });
    b.cyl(0.02, 0.02, 0.1, theme.accent2, x, 1.74, -0.2, { seg: 6 });
  }
  b.box(2.28, 0.12, 0.16, theme.accent2, 0, 2.02, -0.36, { r: 0.04 });
}

/** A hotel bedroom: bed against a back wall, a bedside table with a lamp, low walls either side. */
export function hotelRoom(b: Builder, theme: ThemeDef) {
  // carpet, back wall and the stub walls that divide the rooms
  b.box(2.5, 0.02, 2.3, shade(theme.accent, 0.72), 0, 0, -0.08);
  b.box(2.6, 1.55, 0.12, shade(theme.wall, -0.05), 0, 0, -1.2);
  b.box(2.6, 0.08, 0.14, theme.accent2, 0, 1.55, -1.2);
  for (const x of [-1.3, 1.3]) {
    b.box(0.08, 1.0, 1.05, shade(theme.wall, -0.05), x, 0, -0.68);
    b.box(0.1, 0.05, 1.07, theme.accent2, x, 1.0, -0.68);
  }
  // bed
  b.box(1.22, 0.3, 2.0, theme.counter, 0, 0, -0.05, { r: 0.04 });
  b.box(1.14, 0.2, 1.92, WHITE, 0, 0.3, -0.05, { r: 0.06 });
  b.box(1.18, 0.07, 1.05, theme.accent, 0, 0.45, 0.42, { r: 0.03 });
  b.box(1.18, 0.075, 0.16, theme.accent2, 0, 0.45, -0.12, { r: 0.03 });
  b.box(0.72, 0.12, 0.36, 0xf3ecf7, 0, 0.5, -0.78, { r: 0.05 });
  b.box(1.32, 0.95, 0.1, theme.counter, 0, 0.3, -1.08, { r: 0.04 });
  b.box(1.1, 0.5, 0.03, shade(theme.accent, 0.2), 0, 0.62, -1.02, { r: 0.02 });
  // bedside table and lamp
  b.box(0.4, 0.45, 0.4, theme.counter, -0.94, 0, -0.86, { r: 0.03 });
  b.box(0.34, 0.03, 0.02, theme.accent2, -0.94, 0.3, -0.655);
  b.cyl(0.025, 0.05, 0.2, theme.accent2, -0.94, 0.45, -0.96, { seg: 8 });
  b.cyl(0.07, 0.12, 0.16, 0xfff0c2, -0.94, 0.63, -0.96, { seg: 10 });
}

// ---- financial district -----------------------------------------------------------------

/** Noodle station: two flaming woks on a steel range, takeaway boxes stack up on the right. */
export function wokStation(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0xd9412f;
  b.box(2.1, 0.86, 1.0, DARK, 0, 0, 0, { r: 0.06 });
  b.box(2.16, 0.08, 1.06, STEEL, 0, 0.86, 0, { r: 0.03 });
  b.box(2.12, 0.1, 0.04, trim, 0, 0.66, 0.5);
  for (const x of [-0.72, -0.18]) {
    b.cyl(0.2, 0.2, 0.05, 0x26282f, x, 0.94, -0.05, { seg: 10 });
    b.cyl(0.16, 0.13, 0.04, 0x454149, x, 0.96, -0.05, { seg: 10 });
    b.dome(0.24, 0x2f3542, x, 1.15, -0.05, Math.PI / 2, { sy: 0.45, rx: Math.PI, seg: 12 });
    b.box(0.32, 0.03, 0.04, 0x3b2c22, x + 0.3, 1.1, -0.05);
  }
  b.box(0.72, 0.035, 0.74, STEEL_D, 0.62, 0.94, 0.05, { r: 0.015 });
  for (const x of [-0.72, -0.18]) controlKnob(b, x, 0.735, 0.526);
  return rangeBackguard(b, -0.44, 1.25, tier);
}

/** Bubble tea bar: tea urns and a shaker, with a tray of cups to the right. */
export function teaBar(b: Builder, tier: number) {
  const trim = tier >= 2 ? GOLD : 0x1f7a5a;
  b.box(2.1, 0.86, 1.0, 0xf4ead9, 0, 0, 0, { r: 0.06 });
  b.box(2.16, 0.08, 1.06, 0x1f5c46, 0, 0.86, 0, { r: 0.03 });
  b.box(2.12, 0.1, 0.04, trim, 0, 0.66, 0.5);
  for (const [x, c] of [[-0.78, 0xb7794a], [-0.38, 0x8fd16a], [0.02, 0xf0b8dc]] as [number, number][]) {
    b.cyl(0.15, 0.15, 0.48, STEEL, x, 0.94, -0.22, { seg: 10 });
    b.cyl(0.156, 0.156, 0.2, c, x, 1.08, -0.22, { seg: 10 });
    b.cyl(0.03, 0.03, 0.08, DARK, x, 1.0, -0.05, { rx: Math.PI / 2, seg: 6 });
  }
  b.cyl(0.07, 0.06, 0.22, STEEL, -0.38, 0.94, 0.2, { seg: 8 });
  b.box(0.72, 0.035, 0.74, 0xfdfdf8, 0.66, 0.94, 0.05, { r: 0.015 });
  b.box(2.1, 0.62, 0.08, 0x1f5c46, 0, 0.94, -0.46);
  b.box(0.9, 0.3, 0.03, 0xfdfdf8, 0, 1.24, -0.41);
  if (tier >= 1) {
    b.cyl(0.15, 0.15, 0.48, STEEL, 0.42, 0.94, -0.22, { seg: 10 });
    b.cyl(0.152, 0.152, 0.2, 0xe3c29a, 0.42, 1.08, -0.22, { seg: 10 });
  }
  if (tier >= 2) b.box(2.12, 0.07, 0.1, GOLD, 0, 1.56, -0.46, { r: 0.03 });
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
export function vanMesh(color: number): THREE.Mesh {
  let g = vanCache.get(color);
  if (!g) {
    const b = new Builder();
    // cargo box and cab
    b.box(1.84, 1.56, 2.9, 0xfbf8f2, 0, 0.42, -0.7, { r: 0.07 });
    b.box(1.86, 0.3, 2.92, color, 0, 0.5, -0.7);
    for (const x of [-0.925, 0.925]) {
      b.box(0.02, 0.44, 1.5, 0x3b2c22, x, 1.16, -0.7);
      b.box(0.022, 0.1, 1.3, 0xf1d27a, x, 1.33, -0.7);
    }
    b.box(1.76, 1.02, 1.36, color, 0, 0.34, 1.42, { r: 0.18 });
    b.box(1.6, 0.42, 0.08, 0x2a3a4c, 0, 0.86, 2.08, { r: 0.03 });
    b.box(1.8, 0.4, 0.7, 0x2a3a4c, 0, 0.86, 1.5, { r: 0.04 });
    for (const x of [-0.84, 0.84]) for (const z of [-1.5, 1.4]) {
      b.cyl(0.36, 0.36, 0.24, 0x24262e, x, 0.24, z, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.17, 0.17, 0.26, 0xc9ced6, x, 0.23, z, { rz: Math.PI / 2, seg: 8 });
    }
    for (const x of [-0.6, 0.6]) {
      b.box(0.34, 0.14, 0.06, 0xfff4c2, x, 0.56, 2.1, { r: 0.03 });
      b.box(0.3, 0.14, 0.06, 0xe5484d, x, 0.6, -2.16, { r: 0.03 });
    }
    b.box(1.6, 0.14, 0.1, 0x30333d, 0, 0.3, 2.12, { r: 0.04 });
    b.box(1.7, 0.14, 0.1, 0x30333d, 0, 0.3, -2.16, { r: 0.04 });
    g = b.geometry();
    vanCache.set(color, g);
  }
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true;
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

/** The gate: a window wall onto the apron, and a boarding door with a frame for its sign. */
export function gateFixtures(b: Builder, theme: ThemeDef, x0: number, x1: number, doorX: number, D: number) {
  const z = -D + 0.06;
  const glassW = x1 - x0;
  b.box(glassW, 0.1, 0.12, theme.counter, (x0 + x1) / 2, 0.9, z);
  b.box(glassW, 1.7, 0.03, 0x9fcde8, (x0 + x1) / 2, 1.0, z + 0.01);
  b.box(glassW, 0.1, 0.12, theme.counter, (x0 + x1) / 2, 2.7, z);
  for (let x = x0; x <= x1 + 0.01; x += glassW / 6) b.box(0.08, 1.8, 0.1, theme.counter, x, 0.9, z);
  // boarding door
  b.box(1.7, 2.5, 0.14, theme.counter, doorX, 0, z + 0.02);
  b.box(1.3, 2.2, 0.15, 0x22262e, doorX, 0, z + 0.03);
  b.box(1.36, 0.1, 0.16, theme.accent2, doorX, 2.2, z + 0.03);
}

/** One unit length of jet bridge tunnel, running from the origin to z = -1; stretched to fit. */
export function jetBridgeTunnel(b: Builder, accent: number) {
  b.box(1.9, 2.3, 1, 0xd5dbe2, 0, 1.2, -0.5);
  b.box(1.94, 0.16, 1.01, accent, 0, 2.8, -0.5);
  b.box(0.02, 0.5, 0.6, 0x9fcde8, 0.96, 2.0, -0.5);
}

/** The cab at the end of a jet bridge, on its wheeled leg; it meets the plane's door at z = 0. */
export function jetBridgeCab(b: Builder) {
  b.box(2.3, 2.6, 1.1, 0xb9c1cc, 0, 1.05, 0.55, { r: 0.1 });
  b.box(1.2, 1.9, 0.04, 0x22262e, 0, 1.25, 0.0);
  b.cyl(0.16, 0.2, 1.1, 0x5a6472, 0, 0, 1.6, { seg: 8 });
  for (const s of [-0.5, 0.5]) b.cyl(0.24, 0.24, 0.2, 0x22262e, s, 0.12, 1.6, { rz: Math.PI / 2, seg: 10 });
}

const planeCache = new Map<number, THREE.BufferGeometry>();

/** The airliner (see planeGeometry), one shared geometry per livery colour. */
export function planeMesh(livery: number): THREE.Mesh {
  let g = planeCache.get(livery);
  if (!g) g = planeGeometry(livery);
  planeCache.set(livery, g);
  const m = new THREE.Mesh(g, MAT.solid);
  m.castShadow = true;
  return m;
}

/** Where the plane's lights are, in the plane's own frame: wing tips, tail and the beacon on top. */
export const PLANE_LIGHTS = {
  port: [-3.6, 2.2, -9.05] as const,
  starboard: [-3.6, 2.2, 9.05] as const,
  tail: [-11.55, 3.3, 0] as const,
  beacon: [0.5, 3.92, 0] as const,
};

/**
 * A narrow-body airliner, nose towards +x, its passenger door on the +z side at x = 6.5 where
 * the jet bridge meets it. A round body with a pointed nose and an upswept tail cone, swept low
 * wings with winglets, two engines on pylons under them, a tail fin and tailplanes.
 */
function planeGeometry(livery: number): THREE.BufferGeometry {
  const b = new Builder();
  const WHITE = 0xfbfbf9;
  const GREY = 0xd3d9e0;
  const DARK = 0x253445;
  const GOLD = 0xf2b134;
  const Y = 2.4; // the body's axis
  const R = 1.5;
  const X0 = -6.5; // where the tail cone starts
  const X1 = 7.6; // where the nose starts
  const along = { rz: -Math.PI / 2 }; // a part made round the vertical axis, laid along x

  // ---- body ---------------------------------------------------------------------------------
  b.custom(new THREE.CylinderGeometry(R, R, X1 - X0, 24, 1, true), WHITE, (X0 + X1) / 2, Y, 0, along);
  // the nose: half an egg, with the cockpit windscreen on it
  b.sphere(R, WHITE, X1, Y, 0, { sx: 1.9, seg: 24, rings: 14 });
  b.custom(new THREE.SphereGeometry(R * 1.012, 16, 4, Math.PI - 0.62, 1.24, 0.82, 0.36), DARK, X1, Y, 0, { sx: 1.9 });
  // the tail cone, tapering and sweeping up towards the tail
  const cone = new THREE.LatheGeometry([[0.0, -5.0], [0.32, -4.95], [0.62, -4.4], [0.95, -3.4], [1.22, -2.2], [1.42, -1.0], [R, 0]]
    .map(([r, h]) => new THREE.Vector2(r, h)), 24);
  cone.rotateZ(-Math.PI / 2); // its axis now runs along -x from the join
  cone.applyMatrix4(new THREE.Matrix4().makeShear(-0.17, 0, 0, 0, 0, 0)); // y rises as x goes back
  b.custom(cone, WHITE, X0, Y, 0);

  // livery: the belly in the airline's colour, a cheat line under the windows and a gold pinstripe
  const band = (theta: number, width: number, color: number, r: number) => {
    b.custom(new THREE.CylinderGeometry(r, r, X1 - X0 - 0.2, 24, 1, true, theta - width / 2, width), color, (X0 + X1) / 2 - 0.1, Y, 0, along);
  };
  band(Math.PI / 2, 1.9, livery, R + 0.008);
  for (const side of [0, Math.PI]) {
    const down = side === 0 ? 1 : -1; // towards the belly on this side
    band(side + down * 0.13, 0.1, livery, R + 0.01);
    band(side + down * 0.23, 0.04, GOLD, R + 0.01);
  }

  // cabin windows, both sides, leaving room for the doors
  const wy = 0.28;
  const wz = Math.sqrt(R * R - wy * wy);
  for (let i = 0; i < 20; i++) {
    const x = -5.6 + i * 0.62;
    if (Math.abs(x - 6.5) < 0.75 || Math.abs(x + 5.2) < 0.7) continue;
    for (const s of [-1, 1]) b.box(0.24, 0.32, 0.06, DARK, x, Y + wy - 0.16, s * (wz - 0.015), { r: 0.06, rx: s * -0.19 });
  }
  // doors: a curved panel with a dark outline, front and back, on both sides
  for (const x of [6.5, -5.2]) {
    for (const s of [-1, 1]) {
      const mid = s > 0 ? 0.07 : Math.PI - 0.07;
      b.custom(new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.9, 10, 1, true, mid - 0.56, 1.12), 0x9aa6b4, x, Y, 0, along);
      b.custom(new THREE.CylinderGeometry(R + 0.026, R + 0.026, 0.78, 10, 1, true, mid - 0.5, 1.0), GREY, x, Y, 0, along);
    }
  }

  // ---- wings --------------------------------------------------------------------------------
  // Low wings, swept back, a little dihedral, joined to the belly; each ends in a winglet.
  const WY = Y - 1.05; // underside of the wing root
  const lead = (z: number) => 2.0 - 0.62 * z;
  const trail = (z: number) => -2.4 - 0.29 * z;
  const SPAN = 9.0;
  const DIH = 0.07;
  for (const s of [-1, 1]) {
    const pts: [number, number][] = [[lead(0), 0], [lead(SPAN), s * SPAN], [trail(SPAN), s * SPAN], [trail(0), 0]];
    b.slab(pts, 0.24, GREY, 0, WY, 0, { rx: -s * DIH });
    // the flaps along the trailing edge, a shade darker
    const fl: [number, number][] = [[trail(1.4) + 0.55, s * 1.4], [trail(6.2) + 0.5, s * 6.2], [trail(6.2) - 0.02, s * 6.2], [trail(1.4) - 0.02, s * 1.4]];
    b.slab(fl, 0.25, 0xbcc4ce, 0, WY, 0, { rx: -s * DIH });
    // winglet, standing at the tip
    const tipY = WY + SPAN * Math.sin(DIH);
    b.fin([[0, 0], [1.4, 0], [1.3, 0.3], [0.55, 1.15], [0.2, 1.15], [0.05, 0.25]], 0.12, livery, trail(SPAN), tipY + 0.1, s * (SPAN - 0.05), { rx: s * 0.18 });

    // engine on a pylon under the wing
    const ez = s * 3.5;
    const wingAt = WY + 3.5 * Math.sin(DIH);
    const ER = 0.56;
    const ey = wingAt - 0.34 - ER;
    const nacelle = new THREE.LatheGeometry([[0.38, 0], [0.46, 0.35], [ER, 1.0], [ER, 1.9], [0.52, 2.35], [0.5, 2.5]]
      .map(([r, h]) => new THREE.Vector2(r, h)), 18);
    b.custom(nacelle, 0xe9edf2, -0.85, ey, ez, along);
    b.custom(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 18), DARK, 1.62, ey, ez, along); // the fan
    b.custom(new THREE.ConeGeometry(0.16, 0.3, 12), 0xb7bfc9, 1.66, ey, ez, along); // spinner
    b.custom(new THREE.TorusGeometry(0.51, 0.06, 6, 20), livery, 1.64, ey, ez, { ry: Math.PI / 2 }); // intake lip
    b.custom(new THREE.ConeGeometry(0.3, 0.6, 14), 0x8a939e, -1.05, ey, ez, { rz: Math.PI / 2 }); // exhaust
    b.box(1.7, wingAt - (ey + ER) + 0.1, 0.18, GREY, -0.1, ey + ER - 0.06, ez, { r: 0.05 }); // pylon
  }

  // the belly fairing where the wings meet the body
  b.sphere(1, WHITE, -0.3, WY + 0.12, 0, { sx: 2.7, sy: 0.5, sz: 1.22, seg: 20, rings: 10 });

  // ---- tail ---------------------------------------------------------------------------------
  const finRoot = Y + 0.55;
  b.fin([[-6.8, 0], [-10.9, 0.55], [-11.7, 3.75], [-10.3, 3.75]], 0.24, livery, 0, finRoot, 0);
  b.fin([[-9.6, 1.6], [-10.75, 1.6], [-11.25, 3.0], [-10.25, 3.0]], 0.27, GOLD, 0, finRoot, 0); // the airline's mark
  b.fin([[-6.8, 0], [-8.8, 0], [-8.8, 0.25], [-7.6, 0.25]], 0.36, livery, 0, finRoot - 0.08, 0); // dorsal fillet
  const tpY = Y + 0.35;
  for (const s of [-1, 1]) {
    const lz = (z: number) => -8.7 - 0.55 * z;
    const tz = (z: number) => -10.6 - 0.25 * z;
    b.slab([[lz(0), 0], [lz(3.8), s * 3.8], [tz(3.8), s * 3.8], [tz(0), 0]], 0.16, GREY, 0, tpY, 0, { rx: -s * 0.1 });
  }

  // ---- lights (lit at night by the airport) --------------------------------------------------
  b.sphere(0.1, 0xff3b30, ...PLANE_LIGHTS.port);
  b.sphere(0.1, 0x37d67a, ...PLANE_LIGHTS.starboard);
  b.sphere(0.09, 0xffffff, ...PLANE_LIGHTS.tail);
  b.box(0.22, 0.12, 0.22, 0xff3b30, PLANE_LIGHTS.beacon[0], PLANE_LIGHTS.beacon[1] - 0.06, 0, { r: 0.05 });

  // ---- landing gear -------------------------------------------------------------------------
  const wheel = (x: number, z: number) => b.cyl(0.36, 0.36, 0.28, 0x22262e, x, 0.36 - 0.14, z, { rx: Math.PI / 2, seg: 14 });
  b.box(0.14, Y - R - 0.2, 0.14, 0x9aa4b0, 8.0, 0.36, 0);
  for (const z of [-0.2, 0.2]) wheel(8.0, z);
  for (const s of [-1, 1]) {
    b.box(0.18, WY - 0.36, 0.18, 0x9aa4b0, -1.2, 0.36, s * 1.7);
    for (const dz of [-0.2, 0.2]) wheel(-1.2, s * 1.7 + dz);
  }
  return b.geometry();
}
