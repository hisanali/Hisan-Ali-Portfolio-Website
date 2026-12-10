import * as THREE from 'three';
import { Builder, shade } from './builder';

const TEAK = 0x9f6747,
  WALNUT = 0x604136,
  CANE = 0xd1a56f;
const JADE = 0x3e7465,
  CREAM = 0xffebcd,
  COPPER = 0xc38d65;

/** Both sets use the actual seated character positions, including out in the garden. */
export function mapleTable(b: Builder, noodle: boolean, garden: boolean, upholstery?: number) {
  if (noodle) {
    for (const x of [-0.47, 0.47]) {
      b.box(0.105, 0.64, 0.55, WALNUT, x, 0.034, 0);
      b.box(0.16, 0.07, 0.65, WALNUT, x, 0.012, 0);
    }
    b.box(0.94, 0.09, 0.11, TEAK, 0, 0.29, 0);
    b.box(1.39, 0.072, 0.85, WALNUT, 0, 0.636, 0);
    for (let i = 0; i < 4; i++) b.box(1.42, 0.061, 0.213, i % 2 ? 0xc69768 : 0xc18c61, 0, 0.708, -0.337 + i * 0.225);
    // A soy flask and chopstick pot on the edge leave room for dishes, tips and the candle.
    b.lathe(
      [
        [0.042, 0],
        [0.065, 0.014],
        [0.058, 0.12],
        [0.033, 0.15],
        [0.031, 0.17],
      ],
      0x43332c,
      0.48,
      0.771,
      -0.21,
      { seg: 8 }
    );
    b.cyl(0.04, 0.04, 0.028, 0xb64737, 0.48, 0.934, -0.21, { seg: 8 });
    b.cyl(0.056, 0.048, 0.115, 0x678a82, 0.49, 0.77, -0.05, { seg: 9 });
    for (const dx of [-0.024, 0.006, 0.028]) b.box(0.013, 0.17, 0.014, CANE, 0.49 + dx, 0.837, -0.05, { rz: dx * 3 });
  } else {
    b.lathe(
      [
        [0.32, 0],
        [0.33, 0.04],
        [0.13, 0.09],
        [0.09, 0.15],
        [0.078, 0.56],
        [0.19, 0.66],
      ],
      JADE,
      0,
      0,
      0,
      { seg: 16 }
    );
    b.cyl(0.68, 0.64, 0.053, COPPER, 0, 0.666, 0, { seg: 22, sz: 0.84 });
    if (garden) {
      b.cyl(0.66, 0.67, 0.045, 0xd9af80, 0, 0.72, 0, { seg: 20, sz: 0.84 });
      for (const z of [-0.3, -0.1, 0.1, 0.3]) b.box(z * z > 0.06 ? 0.97 : 1.24, 0.005, 0.012, 0xb88a61, 0, 0.764, z);
    } else {
      const glaze = upholstery === undefined ? 0xb5cdbb : shade(upholstery, 0.42);
      b.cyl(0.67, 0.68, 0.052, glaze, 0, 0.719, 0, { seg: 22, sz: 0.84 });
    }
  }
  for (const side of [-1, 1]) {
    b.push(side * 1.02, 0, 0, (-side * Math.PI) / 2);
    for (const dx of [-0.204, 0.204])
      for (const dz of [-0.176, 0.176]) {
        b.box(0.061, 0.312, 0.061, noodle ? WALNUT : TEAK, dx, 0, dz, { rx: dz * 0.37, rz: -dx * 0.38 });
      }
    if (noodle) {
      b.box(0.62, 0.089, 0.47, TEAK, 0, 0.277, 0, { r: 0.027 });
      for (const z of [-0.148, 0, 0.148])
        b.box(0.6, 0.04, 0.138, upholstery ?? (garden ? 0xc19369 : 0xa94b3e), 0, 0.365, z, { r: 0.014 });
      for (const x of [-0.2, 0.2]) b.box(0.044, 0.19, 0.04, WALNUT, x, 0.351, -0.191);
      b.box(0.56, 0.095, 0.069, TEAK, 0, 0.51, -0.21, { r: 0.025 });
    } else {
      b.cyl(0.287, 0.27, 0.06, CANE, 0, 0.295, 0, { seg: 14, sz: 0.91 });
      b.cyl(0.267, 0.28, 0.052, upholstery ?? 0xa6bd9c, 0, 0.355, 0, { seg: 14, sz: 0.9 });
      // Bentwood rail following the upholstery, with a woven cane backrest.
      for (let j = 0; j < 7; j++) {
        const a = (j - 3) * 0.32,
          x = 0.256 * Math.sin(a),
          z = -0.247 * Math.cos(a);
        b.box(0.027, 0.34, 0.032, TEAK, x, 0.352, z);
        b.box(0.094, 0.066, 0.051, CANE, x, 0.685, z, { ry: -a });
        b.box(0.087, 0.041, 0.043, 0xdcc097, x, 0.552, z, { ry: -a });
      }
    }
    b.pop();
  }
}

/** Tea urns, their taps and a motorised shaker sharing one worktop and drip tray. */
export function teaEquipment(b: Builder, tier: number) {
  b.box(2.08, 0.13, 0.93, 0x394f49, 0, 0.015, 0);
  b.box(2.1, 0.7, 0.97, 0x759788, 0, 0.145, 0, { r: 0.05 });
  for (let i = 0; i < 13; i++) b.box(0.029, 0.59, 0.02, 0xa6bca3, -0.93 + i * 0.155, 0.194, 0.488);
  b.box(2.17, 0.085, 1.035, CREAM, 0, 0.849, 0, { r: 0.035 });
  b.box(0.74, 0.029, 0.73, 0xb2c9bb, 0.64, 0.935, 0.048, { r: 0.014 });
  for (const [i, x] of [-0.8, -0.42].entries()) {
    b.cyl(0.147, 0.154, 0.083, JADE, x, 0.939, -0.15, { seg: 12 });
    b.lathe(
      [
        [0.115, 0],
        [0.166, 0.045],
        [0.168, 0.5],
        [0.154, 0.54],
        [0.07, 0.58],
      ],
      i ? 0xb4ab88 : COPPER,
      x,
      1.024,
      -0.15,
      { seg: 14 }
    );
    for (const y of [1.1, 1.48]) b.cyl(0.17, 0.17, 0.026, 0xf1d6a3, x, y, -0.15, { seg: 14 });
    b.cyl(0.171, 0.171, 0.038, 0x6b7162, x, 1.56, -0.15, { seg: 14 });
    b.sphere(0.045, JADE, x, 1.629, -0.15, { seg: 8 });
    b.cyl(0.045, 0.045, 0.11, 0x59645c, x, 1.13, 0.037, { rx: Math.PI / 2, seg: 8 });
    b.box(0.079, 0.045, 0.1, 0x3e4e49, x, 1.18, 0.092);
    b.box(0.2, 0.026, 0.18, 0xabb7a1, x, 0.943, 0.102);
  }
  b.box(0.43, 0.69, 0.18, JADE, 0.022, 0.936, -0.245, { r: 0.045 });
  b.box(0.46, 0.1, 0.43, 0xc5d4bf, 0.022, 1.56, -0.11, { r: 0.035 });
  b.box(0.44, 0.068, 0.39, 0x45665a, 0.022, 0.937, 0.027, { r: 0.026 });
  if (tier >= 1) {
    for (let i = 0; i < 4; i++) b.cyl(0.1, 0.071, 0.14, CREAM, 0.39, 0.939 + i * 0.04, -0.344, { seg: 10 });
  }
  if (tier >= 2) b.box(2.07, 0.043, 0.036, COPPER, 0, 0.812, 0.493);
}

export class TeaShaker extends THREE.Group {
  private cup: THREE.Mesh;
  constructor() {
    super();
    const b = new Builder();
    b.lathe(
      [
        [0.07, -0.19],
        [0.11, -0.155],
        [0.135, 0.095],
        [0.13, 0.13],
        [0.077, 0.165],
        [0.069, 0.205],
      ],
      0xcbd5c6,
      0,
      0,
      0,
      { seg: 12 }
    );
    b.cyl(0.14, 0.135, 0.05, COPPER, 0, 0.082, 0, { seg: 12 });
    b.cyl(0.075, 0.075, 0.029, JADE, 0, 0.188, 0, { seg: 10 });
    this.cup = b.mesh();
    this.cup.position.set(0.022, 1.28, 0.087);
    this.add(this.cup);
  }
  update(active: boolean, seconds: number) {
    const stroke = active ? Math.sin(seconds * 15) : 0;
    this.cup.position.y = 1.28 + 0.056 * stroke;
    this.cup.rotation.z = stroke * 0.21;
  }
}
