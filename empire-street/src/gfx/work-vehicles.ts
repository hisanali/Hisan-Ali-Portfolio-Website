// The vehicles that work for a living: the pickup, the delivery van and the ambulance, the lorry, the
// flatbed and the little scooter. Pressed from the same curved panels and tinted glass as the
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

export { pickupBody, vanBody } from './car-bodies';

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
