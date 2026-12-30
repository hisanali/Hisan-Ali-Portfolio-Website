// The vehicles that work for a living: the pickup, the delivery van and the ambulance, the lorry, the
// flatbed, the bus and the little scooter. Pressed from the same curved panels and tinted glass as the
// cars in `car-styles`, each one merged geometry that faces +z with its wheels at y = 0.

import * as THREE from 'three';
import { Builder, shade } from './builder';
import { bumper, handles, house, hull, mirrors, plate, rod, round, seams, wheels, type P2 } from './car-styles';

const CHROME = 0xd8d1be, INK = 0x23252b, CREAM = 0xf6ecd6, OAK = 0xa8703f, AMBER = 0xe78a34, RED = 0xbb3031, LIGHT = 0xffebbb, STEEL = 0x8b9398;
const HALF = Math.PI / 2;

/** The lip pressed round a wheel opening. */
const lips = (b: Builder, x: number, axles: number[], r: number, color: number) => { for (const s of [-1, 1]) for (const z of axles) b.custom(new THREE.TorusGeometry(r + 0.085, 0.03, 6, 18, Math.PI), color, s * x, r, z, { ry: HALF }); };
/** Upright bars in a rounded frame, between the lamps. */
function grill(b: Builder, w: number, h: number, y: number, z: number, bars: number) {
  b.box(w, h, 0.05, CHROME, 0, y, z, { r: 0.05 }); b.box(w - 0.07, h - 0.07, 0.03, INK, 0, y + 0.035, z + 0.02, { r: 0.03 });
  for (let i = 0; i < bars; i++) b.box(0.02, h - 0.1, 0.016, CHROME, (w - 0.18) * (i / (bars - 1) - 0.5), y + 0.05, z + 0.036, { r: 0.006 });
}
/** Lamps in upright clusters at the back corners. */
const tails = (b: Builder, x: number, y: number, z: number, h = 0.3) => { for (const s of [-1, 1]) { b.box(0.15, h, 0.05, CHROME, s * x, y - h / 2, z, { r: 0.024 }); b.box(0.11, h * 0.52, 0.04, RED, s * x, y - h * 0.08, z - 0.018, { r: 0.018 }); b.box(0.11, h * 0.26, 0.04, AMBER, s * x, y - h * 0.4, z - 0.018, { r: 0.014 }); } };
/** Big square mirrors on arms, for drivers who cannot see behind them. */
const wings = (b: Builder, x: number, y: number, z: number) => { for (const s of [-1, 1]) { for (const u of [0.05, 0.3]) rod(b, [s * (x - 0.06), y + u, z - 0.06], [s * (x + 0.1), y + u, z + 0.04], 0.014, INK); b.box(0.13, 0.36, 0.08, INK, s * (x + 0.12), y, z + 0.05, { r: 0.035 }); b.box(0.1, 0.3, 0.012, 0xa9c3cc, s * (x + 0.12), y + 0.03, z + 0.006, { r: 0.005 }); } };

/** A round-shouldered pickup with a varnished rail round its bed. */
export function pickupBody(b: Builder, c: number) {
  const dark = shade(c, -0.32), nose: P2[] = [[2.19, 0.5], [2.23, 0.72], [2.17, 0.94], [1.95, 1.03], [1.3, 1.08], [-0.13, 1.08], [-0.13, 0.5]];
  hull(b, nose, 0.88, c, { sill: 0.36, axles: [1.43], r: 0.39, arch: 0.47, bevel: 0.09, shoulder: 0.05 });
  hull(b, [[-0.1, 0.5], [-0.1, 0.9], [-2.2, 0.9], [-2.23, 0.5]], 0.88, c, { sill: 0.36, axles: [-1.38], r: 0.39, arch: 0.47, bevel: 0.06 });
  b.box(1.5, 0.18, 4.1, INK, 0, 0.3, 0);
  house(b, c, { y0: 1.06, y1: 1.69, z0: -0.1, z1: 1.36, r0: -0.02, r1: 0.92, wb: 0.84, wr: 0.74, roof: CREAM, crown: 0.13, sides: [[0.07, 0.68], [0.73, 0.94]] });
  wheels(b, 0.94, [-1.38, 1.43], 0.39, 0.23, 'cap', c); lips(b, 0.89, [-1.38, 1.43], 0.39, c);
  // The bonnet swells between the wings, with a bright strip down the middle.
  b.sphere(1, c, 0, 1.02, 1.66, { sx: 0.6, sy: 0.13, sz: 0.62, seg: 24, rings: 10 }); b.box(0.03, 0.03, 0.9, CHROME, 0, 1.13, 1.62, { r: 0.012 });
  grill(b, 0.98, 0.34, 0.6, 2.2, 11); round(b, 0.68, 0.94, 2.2, 0.12); for (const s of [-1, 1]) b.sphere(0.05, AMBER, s * 0.79, 0.72, 2.19, { sz: 0.6, seg: 10 });
  bumper(b, 1.84, 0.38, 2.29); bumper(b, 1.84, 0.38, -2.3); plate(b, 0.6, -2.25);
  seams(b, 0.884, 0.46, 1.04, [0.0, 1.0], dark); handles(b, 0.89, 0.92, [0.14]); mirrors(b, 0.84, 1.22, 1.02, c);
  for (const s of [-1, 1]) {
    b.box(0.022, 0.028, 1.5, CHROME, s * 0.888, 0.82, 0.42, { r: 0.01 }); b.box(0.2, 0.05, 1.7, INK, s * 0.92, 0.36, 0.02, { r: 0.022 }); b.box(0.16, 0.014, 1.6, CHROME, s * 0.93, 0.408, 0.02, { r: 0.006 });
    // The bed: painted sides, a rolled edge and two rails on turned posts.
    b.box(0.1, 0.36, 2.06, c, s * 0.83, 0.88, -1.15, { r: 0.03 }); b.box(0.14, 0.055, 2.1, dark, s * 0.83, 1.225, -1.15, { r: 0.026 });
    for (const z of [-2.06, -1.42, -0.78, -0.2]) b.box(0.06, 0.38, 0.06, shade(OAK, -0.25), s * 0.83, 1.24, z, { r: 0.012 });
    for (const y of [1.33, 1.5]) b.box(0.045, 0.1, 2.02, OAK, s * 0.83, y, -1.13, { r: 0.016 });
  }
  b.box(1.6, 0.045, 2.08, 0x41484b, 0, 0.885, -1.14); for (let i = 0; i < 6; i++) b.box(0.16, 0.022, 2.04, i % 2 ? 0x96683f : 0xa2744a, -0.6 + i * 0.24, 0.925, -1.14, { r: 0.006 });
  b.box(1.66, 0.36, 0.07, c, 0, 0.88, -0.14, { r: 0.02 }); for (const s of [-1, 1]) b.box(0.05, 0.05, 0.03, CHROME, s * 0.62, 1.1, -2.2);
  tails(b, 0.82, 1.0, -2.22, 0.3);
}

/** A tall van, all one curve from the bumper to the roof. The ambulance is the same van in its own colours. */
export function vanBody(b: Builder, c: number, medical = false) {
  const dark = shade(c, -0.32), top: P2[] = [[2.04, 0.42], [2.1, 0.62], [2.07, 0.8], [1.9, 0.98], [1.62, 1.09], [-2.08, 1.09], [-2.12, 0.42]];
  hull(b, top, 0.92, c, { sill: 0.3, axles: [-1.5, 1.4], r: 0.36, arch: 0.44, bevel: 0.1, nose: 0.05 }); b.box(1.5, 0.16, 3.7, INK, 0, 0.24, 0);
  house(b, CREAM, { y0: 1.07, y1: 1.93, z0: -2.07, z1: 1.72, r0: -2.02, r1: 1.1, wb: 0.89, wr: 0.83, roof: CREAM, crown: 0.13, sides: [[0.725, 0.945]], screens: [[0.06, 0.94]] });
  wheels(b, 0.95, [-1.5, 1.4], 0.36, 0.21, 'cap', CREAM); lips(b, 0.925, [-1.5, 1.4], 0.36, c);
  grill(b, 0.8, 0.24, 0.56, 2.075, 9); round(b, 0.6, 0.62, 2.07, 0.13); for (const s of [-1, 1]) b.box(0.05, 0.12, 0.05, AMBER, s * 0.82, 0.62, 2.02, { r: 0.02 });
  bumper(b, 1.74, 0.32, 2.13, medical ? CREAM : CHROME); bumper(b, 1.74, 0.32, -2.15, medical ? CREAM : CHROME); plate(b, 0.5, -2.13);
  seams(b, 0.925, 0.42, 1.06, [0.6, 1.58], dark); handles(b, 0.93, 0.95, [0.74]); mirrors(b, 0.88, 1.3, 1.5, INK);
  for (const s of [-1, 1]) {
    const tilt = s * 0.07; b.box(0.024, 0.032, 3.7, CHROME, s * 0.922, 1.06, -0.2, { r: 0.01 }); rod(b, [s * 0.05, 1.14, 1.71], [s * 0.42, 1.36, 1.56], 0.011, INK);
    // A sliding door on its rail behind the driver's.
    seams(b, 0.925, 0.42, 1.06, [-0.52], dark); b.box(0.02, 0.035, 1.5, shade(CREAM, -0.3), s * 0.872, 1.33, -1.2, { r: 0.008 });
    if (medical) {
      b.box(0.02, 0.16, 3.66, 0xf7bd43, s * 0.922, 0.8, -0.22); for (let i = 0; i < 9; i++) b.fin([[-0.1, 0], [0.04, 0], [0.12, 0.16], [-0.02, 0.16]], 0.012, c, s * 0.934, 0.8, -1.9 + i * 0.4, { ry: HALF });
      b.cyl(0.27, 0.27, 0.03, 0x0d6675, s * 0.875, 1.485, -0.95, { rz: HALF + tilt, seg: 26 }); for (let k = 0; k < 3; k++) b.box(0.02, 0.4, 0.09, CREAM, s * 0.892, 1.3, -0.95, { rx: k * Math.PI / 3 });
    } else {
      // Two swept stripes and the maker's roundel.
      b.fin([[-2.0, 0.0], [-0.35, 0.0], [-0.1, 0.17], [-2.0, 0.17]], 0.014, c, s * 0.876, 1.4, 0, { ry: -HALF, rz: 0 }); b.fin([[-2.0, 0.0], [-0.0, 0.0], [0.1, 0.07], [-2.0, 0.07]], 0.014, AMBER, s * 0.864, 1.62, 0, { ry: -HALF });
      b.cyl(0.25, 0.25, 0.04, CREAM, s * 0.876, 1.47, -1.2, { rz: HALF + tilt, seg: 26 }); b.torus(0.23, 0.022, c, s * 0.9, 1.49, -1.2, { ry: HALF, seg: 26, rings: 6 }); b.fin([[-0.1, 0], [0.1, 0], [0.1, 0.1], [0, 0.19], [-0.1, 0.1]], 0.02, c, s * 0.902, 1.4, -1.2, { ry: HALF });
    }
  }
  b.box(0.016, 1.42, 0.02, dark, 0, 0.44, -2.125); for (const s of [-1, 1]) b.box(0.05, 0.16, 0.05, CHROME, s * 0.1, 0.92, -2.13, { r: 0.015 }); tails(b, 0.78, 0.82, -2.12, 0.36); b.box(0.4, 0.04, 0.05, RED, 0, 1.93, -2.02, { r: 0.015 });
  if (medical) { b.box(1.3, 0.07, 0.34, INK, 0, 2.03, 0.55, { r: 0.03 }); for (const a of [0, HALF]) b.box(0.2, 0.025, 0.72, 0x137790, 0, 2.06, -0.8, { ry: a }); }
  else { for (const z of [-1.5, -0.6, 0.3]) { b.box(1.4, 0.035, 0.05, STEEL, 0, 2.09, z, { r: 0.012 }); for (const s of [-1, 1]) b.box(0.04, 0.16, 0.05, STEEL, s * 0.66, 1.94, z); } for (const s of [-1, 1]) b.box(0.035, 0.05, 2.1, OAK, s * 0.24, 2.12, -0.6, { r: 0.012 }); for (let i = 0; i < 6; i++) b.box(0.46, 0.03, 0.035, OAK, 0, 2.13, -1.5 + i * 0.36); }
}

const REAR = [-2.79, -1.89], FRONT = 2.55;
/** The lorry's cab, chassis and wheels. The bed behind it starts at z = 1.4. */
function tractor(b: Builder, c: number, roofLight: boolean) {
  const dark = shade(c, -0.32), top: P2[] = [[3.2, 0.62], [3.25, 0.9], [3.24, 1.2], [3.16, 1.4], [1.56, 1.4], [1.56, 0.62]];
  hull(b, top, 1.08, c, { sill: 0.48, axles: [FRONT], r: 0.42, arch: 0.52, bevel: 0.12 });
  house(b, c, { y0: 1.38, y1: 2.32, z0: 1.58, z1: 3.18, r0: 1.62, r1: 2.92, wb: 1.06, wr: 0.97, roof: CREAM, crown: 0.17, sides: [[0.14, 0.7], [0.75, 0.94]], screens: [[0.05, 0.49], [0.51, 0.95]] });
  wheels(b, 1.16, [REAR[0], REAR[1], FRONT], 0.42, 0.28, 'cap', CREAM); lips(b, 1.09, [FRONT], 0.44, c);
  grill(b, 1.06, 0.5, 0.64, 3.215, 11); round(b, 0.78, 1.0, 3.21, 0.15); for (const s of [-1, 1]) b.box(0.07, 0.14, 0.05, AMBER, s * 0.99, 0.94, 3.18, { r: 0.022 });
  b.box(2.2, 0.17, 0.2, CHROME, 0, 0.42, 3.24, { r: 0.07 }); b.box(0.44, 0.12, 0.03, CREAM, 0, 0.445, 3.35, { r: 0.01 });
  seams(b, 1.084, 0.66, 1.36, [1.84, 2.94], dark); handles(b, 1.09, 1.2, [2.0]); wings(b, 1.06, 1.56, 2.94);
  for (const s of [-1, 1]) {
    b.box(0.024, 0.034, 1.5, CHROME, s * 1.088, 1.33, 2.34, { r: 0.01 }); b.box(0.22, 0.05, 0.5, STEEL, s * 1.02, 0.42, 1.76, { r: 0.02 }); rod(b, [s * 0.08, 1.45, 3.17], [s * 0.55, 1.7, 3.09], 0.013, INK);
    // Tank and lockers between the axles, then mudguards over the pair at the back.
    b.cyl(0.24, 0.24, 1.1, STEEL, s * 0.9, 0.52 - 0.55, 0.62, { rx: HALF, seg: 20 }); for (const z of [0.3, 0.94]) b.torus(0.245, 0.015, CHROME, s * 0.9, 0.52, z, { seg: 20, rings: 5 }); b.box(0.36, 0.38, 0.8, dark, s * 0.96, 0.34, -0.72, { r: 0.05 });
    if (roofLight) { b.box(0.3, 0.05, 1.9, INK, s * 1.0, 0.885, -2.34, { r: 0.022 }); for (const [z, a] of [[-1.38, 0.6], [-3.3, -0.6]]) b.box(0.3, 0.05, 0.3, INK, s * 1.0, 0.8, z, { rx: a, r: 0.02 }); }
    b.box(0.28, 0.34, 0.03, INK, s * 1.0, 0.2, -3.36);
  }
  b.box(0.9, 0.18, 6.0, INK, 0, 0.52, -0.3); b.box(2.24, 0.15, 0.16, INK, 0, 0.46, -3.38, { r: 0.04 }); tails(b, 0.92, 0.86, -3.36, 0.24); plate(b, 0.62, -3.38);
  if (roofLight) for (let i = -2; i <= 2; i++) b.sphere(0.05, 0xffa648, i * 0.32, 2.4, 2.86, { sz: 1.3, seg: 10 });
  b.cyl(0.055, 0.055, 1.7, CHROME, -0.98, 0.95, 1.5, { seg: 14 });
}
/** A rounded box on the lorry, ribbed like a drum, with a sweep of colour along it. */
export function truckBody(b: Builder, c: number) {
  tractor(b, c, true); b.box(2.32, 2.24, 4.76, CREAM, 0, 0.88, -0.98, { r: 0.13 }); b.box(2.2, 0.12, 4.7, INK, 0, 0.78, -0.98, { r: 0.03 });
  // The deflector that carries the wind from the cab over the box.
  hull(b, [[2.76, 2.44], [2.5, 2.62], [2.1, 2.88], [1.7, 2.98], [1.6, 2.98], [1.6, 2.42]], 0.86, c, { sill: 2.4, bevel: 0.1 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 12; i++) b.box(0.024, 1.98, 0.035, shade(CREAM, -0.14), s * 1.165, 1.01, -3.1 + i * 0.386, { r: 0.008 });
    b.fin([[-3.28, 0], [0.1, 0], [1.3, 0.72], [-3.28, 0.72]], 0.02, c, s * 1.18, 1.14, 0, { ry: -HALF }); b.fin([[-3.28, 0], [1.02, 0], [1.24, 0.13], [-3.28, 0.13]], 0.02, AMBER, s * 1.18, 1.98, 0, { ry: -HALF });
    b.cyl(0.5, 0.5, 0.03, CREAM, s * 1.196, 1.655, -1.5, { rz: HALF, seg: 32 }); b.torus(0.45, 0.032, c, s * 1.212, 1.67, -1.5, { ry: HALF, seg: 32, rings: 6 }); for (let k = 0; k < 4; k++) b.box(0.024, 0.56, 0.085, k % 2 ? AMBER : c, s * 1.214, 1.39, -1.5, { rx: k * Math.PI / 4 });
    for (const y of [0.93, 3.02]) b.box(0.06, 0.07, 4.66, STEEL, s * 1.15, y, -0.98, { r: 0.025 });
    // Barn doors with their long bolts.
    b.box(1.02, 1.94, 0.04, 0xdfd5bf, s * 0.53, 1.03, -3.36, { r: 0.02 }); b.cyl(0.02, 0.02, 1.96, STEEL, s * 0.2, 1.02, -3.4, { seg: 8 }); b.cyl(0.02, 0.02, 1.96, STEEL, s * 0.78, 1.02, -3.4, { seg: 8 }); b.box(0.2, 0.05, 0.05, STEEL, s * 0.3, 1.5, -3.41, { r: 0.015 }); for (const y of [1.2, 1.95, 2.7]) b.box(0.15, 0.07, 0.05, STEEL, s * 1.02, y, -3.38, { r: 0.015 });
  }
}
/** The same lorry with an open bed at y = 0.86, for a container. */
export function flatbedBody(b: Builder, c: number) {
  tractor(b, c, false); b.box(2.24, 0.14, 4.95, 0x30333d, 0, 0.6, -0.95, { r: 0.04 }); for (let i = 0; i < 9; i++) b.box(0.222, 0.1, 4.9, i % 2 ? 0x7a6048 : 0x6e5642, -0.94 + i * 0.235, 0.76, -0.95, { r: 0.01 });
  for (const s of [-1, 1]) { b.box(0.08, 0.2, 4.95, c, s * 1.12, 0.63, -0.95, { r: 0.03 }); for (const z of [-3.2, 1.36]) b.box(0.2, 0.12, 0.2, 0xe0b45a, s * 0.98, 0.8, z, { r: 0.02 }); }
}

/** A small town bus with big windows, one folding door and a board above each screen. */
export function busBody(b: Builder, c: number) {
  const top: P2[] = [[2.62, 0.5], [2.68, 0.72], [2.68, 0.98], [2.62, 1.18], [-2.6, 1.18], [-2.66, 1.0], [-2.66, 0.5]], dark = shade(c, -0.32);
  hull(b, top, 1.05, c, { sill: 0.33, axles: [-1.65, 1.65], r: 0.41, arch: 0.5, bevel: 0.11 }); b.box(1.7, 0.16, 4.7, INK, 0, 0.28, 0);
  house(b, CREAM, { y0: 1.16, y1: 2.42, z0: -2.62, z1: 2.62, r0: -2.52, r1: 2.46, wb: 1.02, wr: 0.96, roof: c, crown: 0.16, sides: [[0.03, 0.195], [0.22, 0.385], [0.41, 0.575], [0.6, 0.765], [0.79, 0.965]], screens: [[0.05, 0.95]] });
  wheels(b, 1.08, [-1.65, 1.65], 0.41, 0.24, 'cap', CREAM); lips(b, 1.055, [-1.65, 1.65], 0.41, c);
  for (const z of [1, -1]) b.box(1.78, 0.36, 0.3, INK, 0, z > 0 ? 2.05 : 1.77, z > 0 ? 2.53 : -2.54, { r: 0.04 });
  grill(b, 0.86, 0.2, 0.62, 2.665, 9); round(b, 0.74, 0.78, 2.66, 0.14); b.sphere(0.11, c, 0, 0.98, 2.68, { sz: 0.35, seg: 14 }); b.sphere(0.075, AMBER, 0, 0.98, 2.71, { sz: 0.35, seg: 12 });
  bumper(b, 2.0, 0.34, 2.72, CREAM); bumper(b, 2.0, 0.34, -2.7, CREAM); tails(b, 0.84, 0.82, -2.66, 0.34); plate(b, 0.5, -2.68); for (let i = 0; i < 5; i++) b.box(1.1, 0.026, 0.03, dark, 0, 0.72 + i * 0.065, -2.665);
  for (const s of [-1, 1]) {
    b.box(0.022, 0.07, 5.1, AMBER, s * 1.052, 1.06, 0, { r: 0.008 }); b.box(0.022, 0.035, 5.1, CREAM, s * 1.052, 0.97, 0, { r: 0.008 }); rod(b, [s * 0.1, 1.24, 2.63], [s * 0.6, 1.62, 2.58], 0.014, INK);
    for (const u of [0, 0.22]) rod(b, [s * 1.0, 1.72 + u, 2.42], [s * 1.12, 1.7 + u, 2.6], 0.014, INK); b.box(0.12, 0.34, 0.08, INK, s * 1.13, 1.58, 2.62, { r: 0.035 });
    b.box(0.03, 0.025, 4.7, shade(CREAM, -0.3), s * 0.985, 2.36, 0, { r: 0.01 });
  }
  // The folding door on the kerb side, all glass in a dark frame, with a bright step.
  for (const z of [0.08, 0.68]) { b.box(0.07, 1.86, 0.58, INK, 1.035, 0.4, z, { r: 0.02 }); b.box(0.03, 0.66, 0.44, 0x4a636f, 1.064, 0.54, z, { r: 0.01 }); b.box(0.03, 0.88, 0.44, 0x7593a0, 1.064, 1.28, z, { r: 0.01 }); b.box(0.026, 0.3, 0.022, CHROME, 1.088, 1.02, z + (z < 0.4 ? 0.19 : -0.19), { r: 0.008 }); }
  b.box(0.16, 0.06, 1.24, CHROME, 1.05, 0.33, 0.38, { r: 0.02 }); b.box(0.8, 0.1, 1.3, CREAM, 0, 2.53, -1.0, { r: 0.045 });
}

/** A classic city scooter: a curved shield, round cowls over the engine, a stitched saddle and the delivery box on its rack. */
export function scooterBody(b: Builder, c: number) {
  const dark = shade(c, -0.3), cream = 0xf8efdc, tan = 0x9a5b38, R = 0.24;
  for (const z of [-0.62, 0.66]) b.wheel(0, z, R, () => {
    b.torus(R - 0.055, 0.055, INK, 0, R, z, { ry: HALF, seg: 26, rings: 8, sz: 1.15 }); b.torus(R - 0.055, 0.03, cream, 0.036, R, z, { ry: HALF, seg: 26, rings: 6 }); b.torus(R - 0.055, 0.03, cream, -0.036, R, z, { ry: HALF, seg: 26, rings: 6 });
    b.cyl(0.145, 0.145, 0.06, c, 0, R - 0.03, z, { rz: HALF, seg: 22 }); b.cyl(0.055, 0.055, 0.12, CHROME, 0, R - 0.06, z, { rz: HALF, seg: 14 });
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; b.cyl(0.02, 0.02, 0.068, INK, 0, R - 0.034 + Math.cos(a) * 0.095, z + Math.sin(a) * 0.095, { rz: HALF, seg: 8 }); }
  });
  // One pressing from the floor up to the headset, and a strip of rubber to stand on.
  hull(b, [[0.6, 0.42], [0.565, 0.62], [0.49, 0.92], [0.45, 0.98], [0.41, 0.97], [0.44, 0.72], [0.42, 0.45], [0.34, 0.375], [-0.24, 0.375], [-0.24, 0.3]], 0.235, c, { sill: 0.29, bevel: 0.03 });
  for (const s of [-1, 1]) rod(b, [s * 0.225, 0.42, 0.585], [s * 0.215, 0.95, 0.475], 0.014, CHROME); for (let i = 0; i < 4; i++) b.box(0.03, 0.014, 0.44, INK, -0.135 + i * 0.09, 0.402, 0.06, { r: 0.005 }); for (const s of [-1, 1]) b.box(0.016, 0.03, 0.56, CHROME, s * 0.238, 0.335, 0.04, { r: 0.007 });
  b.box(0.19, 0.2, 0.05, dark, 0, 0.62, 0.415, { rx: -0.12, r: 0.03 }); b.fin([[-0.035, 0], [0.035, 0], [0.06, 0.34], [-0.06, 0.34]], 0.03, cream, 0, 0.5, 0.59, { rx: -0.21 });
  // The front mudguard follows its wheel, on a leading arm.
  b.custom(new THREE.TorusGeometry(R + 0.035, 0.075, 10, 22, 2.3).rotateZ(0.32), c, 0, R, 0.66, { ry: -HALF }); b.sphere(0.03, CHROME, 0, R + 0.115, 0.72, { sz: 1.8, seg: 10 }); rod(b, [0.1, R, 0.66], [0.07, 0.62, 0.55], 0.024, CHROME); rod(b, [-0.1, R, 0.66], [-0.07, 0.62, 0.55], 0.024, CHROME);
  // Cowls either side of a body that tapers to the tail.
  hull(b, [[-0.2, 0.36], [-0.2, 0.6], [-0.3, 0.68], [-0.8, 0.66], [-0.95, 0.54], [-0.98, 0.4]], 0.15, c, { sill: 0.3, axles: [-0.62], r: R, arch: 0.27, curve: false, bevel: 0.05 });
  for (const s of [-1, 1]) {
    b.sphere(1, c, s * 0.15, 0.49, -0.58, { sx: 0.115, sy: 0.17, sz: 0.38, seg: 26, rings: 14 }); b.box(0.012, 0.024, 0.5, CHROME, s * 0.263, 0.49, -0.58, { r: 0.005 }); for (let i = 0; i < 4; i++) b.box(0.014, 0.075, 0.018, dark, s * 0.255, 0.53, -0.48 + i * 0.045, { r: 0.005 });
    // Bars, grips, levers and mirrors on long stalks.
    rod(b, [0, 1.13, 0.42], [s * 0.3, 1.165, 0.36], 0.018, CHROME); b.cyl(0.03, 0.03, 0.14, tan, s * 0.31, 1.1, 0.358, { rz: HALF, seg: 14 }); rod(b, [s * 0.17, 1.15, 0.43], [s * 0.36, 1.155, 0.44], 0.008, CHROME);
    rod(b, [s * 0.15, 1.16, 0.41], [s * 0.29, 1.4, 0.44], 0.008, CHROME); b.sphere(0.062, CHROME, s * 0.295, 1.43, 0.44, { sz: 0.35, seg: 16 }); b.sphere(0.052, 0xa9c3cc, s * 0.295, 1.43, 0.432, { sz: 0.35, seg: 14 });
    b.sphere(0.032, AMBER, s * 0.17, 0.95, 0.575, { seg: 10 }); b.sphere(0.032, AMBER, s * 0.2, 0.62, -0.93, { seg: 10 });
  }
  b.sphere(1, c, 0, 1.08, 0.44, { sx: 0.13, sy: 0.12, sz: 0.16, seg: 22, rings: 12 }); b.torus(0.085, 0.016, CHROME, 0, 1.08, 0.585, { seg: 24, rings: 6 }); b.sphere(0.083, LIGHT, 0, 1.08, 0.58, { sz: 0.4, seg: 18 }); b.cyl(0.055, 0.055, 0.012, cream, 0, 1.19, 0.4, { rx: -0.4, seg: 18 });
  // The saddle, in two parts with piping, then a chrome rack.
  b.box(0.29, 0.1, 0.4, tan, 0, 0.665, -0.33, { r: 0.05 }); b.sphere(1, shade(tan, 0.08), 0, 0.745, -0.36, { sx: 0.135, sy: 0.038, sz: 0.19, seg: 20, rings: 8 }); b.box(0.3, 0.018, 0.41, cream, 0, 0.675, -0.33, { r: 0.008 });
  for (const s of [-1, 1]) { rod(b, [s * 0.17, 0.74, -0.58], [s * 0.17, 0.74, -1.02], 0.012, CHROME); rod(b, [s * 0.17, 0.74, -0.98], [s * 0.1, 0.56, -0.88], 0.012, CHROME); } for (let i = 0; i < 4; i++) b.box(0.34, 0.014, 0.02, CHROME, 0, 0.735, -0.64 - i * 0.11);
  b.box(0.5, 0.36, 0.44, cream, 0, 0.755, -0.82, { r: 0.075 }); b.box(0.52, 0.12, 0.46, c, 0, 1.075, -0.82, { r: 0.055 }); b.box(0.515, 0.02, 0.455, dark, 0, 1.07, -0.82, { r: 0.008 }); b.box(0.12, 0.05, 0.03, CHROME, 0, 1.075, -1.045, { r: 0.012 });
  for (const s of [-1, 1]) { b.cyl(0.115, 0.115, 0.012, c, s * 0.25, 0.905, -0.82, { rz: HALF, seg: 24 }); b.torus(0.05, 0.014, cream, s * 0.258, 0.93, -0.835, { ry: HALF, seg: 16, rings: 5 }); b.box(0.01, 0.09, 0.02, cream, s * 0.259, 0.865, -0.77, { r: 0.004 }); }
  b.box(0.2, 0.09, 0.04, CHROME, 0, 0.56, -0.965, { r: 0.018 }); b.box(0.16, 0.055, 0.04, RED, 0, 0.577, -0.982, { r: 0.016 }); b.box(0.2, 0.11, 0.014, cream, 0, 0.42, -0.99, { r: 0.006 });
  rod(b, [-0.13, 0.26, -0.3], [-0.16, 0.22, -0.6], 0.018, STEEL); b.cyl(0.042, 0.05, 0.36, STEEL, -0.17, 0.05, -0.75, { rx: HALF, seg: 16 }); rod(b, [0.17, 0.28, 0.05], [0.18, 0.26, -0.22], 0.012, STEEL);
}
