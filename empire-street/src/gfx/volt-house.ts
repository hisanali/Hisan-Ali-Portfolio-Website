import * as THREE from 'three';
import { Builder } from './builder';
import { flatLetters } from './shop-letters';
import type { WorkLight } from './models';

const graphite = 0x303943,
  ink = 0x182631,
  alloy = 0xa5b4bf,
  ceramic = 0xe9e5db;
const cobalt = 0x355dc3,
  teal = 0x399794,
  mint = 0x9ddbd5,
  birch = 0xc79e76;
const copper = 0xd49d5a,
  green = 0x476e60;

function plaque(b: Builder, label: string, x: number, y: number, z: number, width: number, height: number) {
  b.box(width, height, 0.039, ink, x, y, z, { r: 0.012 });
  b.custom(flatLetters(label, width * 0.88, height * 0.61), ceramic, x, y + height * 0.2, z + 0.023);
}

/** A landscape graphic printed in the display plane. Dimensions are measured from its lower edge. */
function screen(b: Builder, w: number, h: number, x: number, y: number, z: number, warm: boolean) {
  b.box(w, h, 0.012, warm ? 0xcf9693 : 0x90c7cf, x, y, z, { r: 0.006 });
  b.fin(
    [
      [-w / 2, 0],
      [-w / 2, h * 0.34],
      [-w * 0.19, h * 0.62],
      [w * 0.02, h * 0.39],
      [w * 0.26, h * 0.71],
      [w / 2, h * 0.49],
      [w / 2, 0],
    ],
    0.006,
    warm ? 0x915d77 : 0x487d9e,
    x,
    y,
    z + 0.01,
  );
  b.fin(
    [
      [-w / 2, 0],
      [-w / 2, h * 0.21],
      [-w * 0.04, h * 0.43],
      [w * 0.27, h * 0.17],
      [w / 2, h * 0.3],
      [w / 2, 0],
    ],
    0.006,
    warm ? 0x5d4267 : 0x2b546d,
    x,
    y,
    z + 0.017,
  );
}

function phone() {
  const b = new Builder();
  b.box(0.25, 0.442, 0.042, alloy, 0, 0, 0, { r: 0.021 });
  b.box(0.239, 0.431, 0.019, ink, 0, 0.006, 0.022, { r: 0.012 });
  screen(b, 0.206, 0.37, 0, 0.034, 0.036, false);
  b.box(0.047, 0.011, 0.006, ink, 0, 0.387, 0.046, { r: 0.003 });
  return b.geometry();
}

function laptop(b: Builder, x: number, warm: boolean) {
  b.push(x, 0.972, -0.19, warm ? -0.09 : 0.09);
  b.box(0.72, 0.044, 0.4, alloy, 0, 0, 0, { r: 0.018 });
  b.box(0.59, 0.009, 0.18, graphite, 0, 0.045, -0.055, { r: 0.004 });
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 9; i++) b.box(0.045, 0.006, 0.03, 0x707c85, (i - 4) * 0.062, 0.055, -0.113 + r * 0.047);
  }
  b.box(0.19, 0.006, 0.084, 0x8c9eaa, 0, 0.046, 0.108, { r: 0.003 });
  const lid = new Builder();
  lid.box(0.71, 0.433, 0.036, graphite, 0, 0, 0, { r: 0.017 });
  screen(lid, 0.653, 0.352, 0, 0.046, 0.022, warm);
  b.custom(lid.geometry(), null, 0, 0.044, -0.18, { rx: -0.2 });
  b.pop();
}

/** Flat retail cartons stack to the same heights in a shopper's hands and on the stock tray. */
export function deviceCarton(b: Builder, notebook: boolean) {
  const w = notebook ? 0.44 : 0.215,
    d = notebook ? 0.277 : 0.323,
    h = notebook ? 0.06 : 0.075;
  b.box(w * 0.98, h * 0.78, d * 0.98, 0xbfc9ca, 0, 0, 0, { r: 0.009 });
  b.box(w, h * 0.26, d, ceramic, 0, h * 0.73, 0, { r: 0.008 });
  b.box(w * 0.48, 0.003, d * 0.65, notebook ? cobalt : teal, -w * 0.09, h, 0, { r: 0.001 });
  b.box(w * 0.19, 0.003, d * 0.025, graphite, w * 0.3, h, -d * 0.21);
}

export function showroomTable(b: Builder, notebook: boolean) {
  // Paired pedestal feet leave open space under the top; the stock is accessible from the aisle.
  for (const x of [-0.76, 0.76]) {
    b.box(0.41, 0.07, 0.69, graphite, x, 0.015, 0, { r: 0.027 });
    b.box(notebook ? 0.29 : 0.22, 0.65, 0.53, notebook ? birch : alloy, x, 0.083, -0.018, { r: 0.035 });
  }
  b.box(2.25, 0.112, 1.0, notebook ? birch : alloy, 0, 0.725, 0, { r: 0.045 });
  b.box(2.23, 0.043, 0.99, ceramic, 0, 0.837, 0, { r: 0.02 });
  if (notebook) {
    b.box(2.12, 0.092, 0.52, ink, 0, 0.88, -0.218, { r: 0.019 });
    laptop(b, -0.55, false);
    laptop(b, 0.55, true);
    b.box(2.1, 0.023, 0.35, 0x63727b, 0, 0.88, 0.268, { r: 0.01 });
  } else {
    b.box(2.13, 0.105, 0.36, 0xc2cdd0, 0, 0.88, -0.247, { r: 0.022 });
    for (let row = 0; row < 2; row++) {
      const z = row ? -0.247 : 0.234,
        base = row ? 0.985 : 0.88;
      for (let col = 0; col < 4; col++) {
        const x = (col - 1.5) * 0.51;
        b.box(0.292, 0.036, 0.21, graphite, x, base, z, { r: 0.017 });
        b.box(0.16, 0.056, 0.074, alloy, x, base + 0.036, z - 0.02, { rx: -0.18 });
        b.box(0.23, 0.028, 0.024, ceramic, x, base + 0.036, z + 0.073, { r: 0.008 });
      }
    }
  }
  plaque(b, notebook ? 'NOTEBOOKS' : 'MOBILE', 0, 0.71, 0.501, 0.99, 0.147);
}

export function deviceStock(notebook: boolean) {
  if (!notebook) return phone();
  const b = new Builder();
  deviceCarton(b, true);
  return b.geometry();
}

export function deviceFacing(pose: THREE.Object3D, notebook: boolean, i: number) {
  const col = i % 4,
    row = Math.floor(i / 4);
  pose.position.set(
    (col - 1.5) * 0.51,
    notebook ? 0.903 + row * 0.063 : (row ? 0.985 : 0.88) + 0.043,
    notebook ? 0.268 : row ? -0.215 : 0.266,
  );
  pose.rotation.x = notebook ? 0 : -0.22;
}

function circuitBoard(b: Builder, x: number, z: number, y: number, large: boolean) {
  b.box(large ? 0.52 : 0.22, 0.018, large ? 0.29 : 0.32, green, x, y, z, { r: 0.008 });
  b.box(0.102, 0.021, 0.09, ink, x - 0.016, y + 0.019, z - 0.05);
  for (let i = 0; i < 3; i++) b.box(0.021, 0.014, 0.064, copper, x - 0.062 + i * 0.057, y + 0.02, z + 0.075);
}

export function testBench(b: Builder, notebook: boolean, tier: number): WorkLight {
  b.box(2.08, 0.1, 0.8, graphite, 0, 0.008, 0, { r: 0.032 });
  b.box(2.13, 0.68, 0.83, 0x526574, 0, 0.11, 0, { r: 0.035 });
  for (const x of [-0.6, 0.6]) {
    for (let i = 0; i < 2; i++) {
      b.box(0.9, 0.22, 0.028, 0x6f8190, x, 0.22 + i * 0.25, 0.424);
      b.box(0.26, 0.029, 0.044, alloy, x, 0.37 + i * 0.25, 0.451);
    }
  }
  b.box(2.3, 0.11, 1.0, alloy, 0, 0.79, 0, { r: 0.034 });
  b.box(2.19, 0.018, 0.83, 0x426768, 0, 0.9, 0.018, { r: 0.009 });
  for (const x of [-0.8, 0.74]) {
    b.box(0.54, 0.027, 0.53, graphite, x, 0.919, 0.08, { r: 0.013 });
    b.box(0.54, 0.042, 0.026, alloy, x, 0.943, -0.177);
  }
  b.box(0.071, 0.69, 0.1, graphite, -0.39, 0.916, -0.38);
  b.box(0.96, 0.46, 0.079, ink, -0.23, 1.426, -0.37, { r: 0.033 });
  b.box(0.84, 0.35, 0.014, 0x334d56, -0.23, 1.486, -0.325, { r: 0.007 });
  for (let i = 0; i < 3; i++) b.box(0.2 - i * 0.035, 0.025, 0.009, 0xa1b7b7, -0.48, 1.74 - i * 0.07, -0.312);
  b.box(0.83, 0.024, 0.07, ceramic, -0.23, 1.425, -0.303, { r: 0.009 });
  if (notebook) {
    b.box(0.61, 0.045, 0.4, ink, 0.015, 0.919, 0.11, { r: 0.018 });
    circuitBoard(b, 0, 0.105, 0.967, true);
    b.box(0.12, 0.028, 0.23, 0x78838b, -0.164, 0.987, 0.105);
    b.torus(0.092, 0.012, alloy, 0.126, 0.999, 0.111, { rx: Math.PI / 2, seg: 12, rings: 4 });
  } else {
    b.box(0.49, 0.047, 0.44, ink, 0.019, 0.919, 0.11, { r: 0.017 });
    circuitBoard(b, 0.028, 0.12, 0.967, false);
    b.box(0.066, 0.45, 0.072, alloy, 0.22, 0.922, -0.14);
    b.box(0.27, 0.07, 0.12, tier > 1 ? copper : cobalt, 0.117, 1.35, -0.14, { r: 0.013 });
    b.box(0.071, 0.07, 0.32, graphite, 0.026, 1.351, -0.035);
    b.cyl(0.045, 0.04, 0.22, graphite, 0.026, 1.344, 0.111, { seg: 10 });
  }
  return [-0.23, 1.425, -0.303];
}

export class BenchDiagnostics extends THREE.Group {
  private readonly trace: THREE.Mesh;
  private readonly tool: THREE.Mesh;
  constructor(private readonly notebook: boolean) {
    super();
    this.name = 'bench-diagnostics';
    const instrument = new Builder();
    if (notebook) {
      for (let i = 0; i < 5; i++) {
        instrument.push(0, 0, 0, (i * Math.PI * 2) / 5);
        instrument.slab(
          [
            [0.011, -0.002],
            [0.081, -0.027],
            [0.079, 0.008],
            [0.031, 0.027],
          ],
          0.01,
          alloy,
          0,
          0,
          0,
        );
        instrument.pop();
      }
      instrument.cyl(0.025, 0.025, 0.02, graphite, 0, 0.003, 0, { seg: 9 });
    } else {
      instrument.cyl(0.023, 0.021, 0.3, alloy, 0, 0, 0, { seg: 8 });
      instrument.box(0.23, 0.048, 0.255, 0x385872, 0, -0.047, 0, { r: 0.018 });
    }
    this.tool = instrument.mesh();
    this.tool.name = notebook ? 'test-fan' : 'screen-press';
    this.tool.position.set(notebook ? 0.126 : 0.026, notebook ? 1.008 : 1.235, 0.111);
    const signal = new Builder();
    signal.fin(
      [
        [-0.19, 0.06],
        [-0.1, 0.06],
        [-0.061, 0.16],
        [-0.008, 0],
        [0.046, 0.09],
        [0.1, 0.09],
        [0.14, 0.13],
        [0.2, 0.13],
        [0.2, 0.102],
        [0.151, 0.102],
        [0.112, 0.064],
        [0.055, 0.064],
        [-0.012, -0.036],
        [-0.062, 0.098],
        [-0.084, 0.034],
        [-0.19, 0.034],
      ],
      0.006,
      mint,
      0,
      0,
      0,
    );
    this.trace = signal.mesh();
    this.trace.name = 'diagnostic-trace';
    this.trace.position.set(-0.093, 1.553, -0.309);
    this.add(this.tool, this.trace);
    this.update(false, 0, 0);
  }
  update(active: boolean, time: number, phase: number) {
    this.trace.visible = active;
    if (this.notebook) {
      if (active) this.tool.rotation.y = time * 12;
    } else this.tool.position.y = 1.235 - (active ? 0.172 * Math.sin(Math.PI * phase) ** 2 : 0);
  }
}

export function partsDelivery(b: Builder) {
  for (const x of [-0.75, 0, 0.75]) b.box(0.12, 0.12, 1.32, graphite, x, 0, 0);
  for (let i = 0; i < 5; i++) b.box(1.85, 0.071, 0.23, birch, 0, 0.12, -0.5 + i * 0.25);
  for (const x of [-0.45, 0.45])
    for (const y of [0.201, 0.51]) {
      b.box(0.81, 0.25, 0.57, 0x526574, x, y, -0.34, { r: 0.034 });
      b.box(0.83, 0.046, 0.585, graphite, x, y + 0.24, -0.34, { r: 0.021 });
      for (const dx of [-0.28, 0.28]) b.box(0.069, 0.106, 0.025, alloy, x + dx, y + 0.126, -0.047);
      b.box(0.25, 0.038, 0.022, ink, x, y + 0.12, -0.049);
    }
  b.box(1.44, 0.115, 0.72, 0x657584, 0.15, 0.195, 0.265);
}

export function voltWall(b: Builder, depth: number) {
  b.push(8.64, 1.995, -depth + 0.106);
  b.box(10.12, 0.87, 0.08, graphite, 0, 0, 0, { r: 0.037 });
  b.box(9.98, 0.75, 0.026, 0x314859, 0, 0.062, 0.05);
  b.custom(flatLetters('SERVICE LAB', 3.76, 0.46), ceramic, 0, 0.22, 0.069);
  for (const side of [-1, 1]) {
    b.push(side * 3.53, 0, 0);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.33,
        h = 0.16 + i * 0.065;
      b.box(0.93, 0.025, 0.01, 0x72a6aa, x, 0.24 + i * 0.12, 0.071);
      b.box(0.028, h, 0.01, 0x72a6aa, x + side * 0.47, 0.24 + i * 0.12, 0.072);
      b.sphere(0.047, mint, x + side * 0.47, 0.24 + i * 0.12 + h, 0.079, { seg: 8, rings: 4, sz: 0.43 });
    }
    b.pop();
  }
  b.pop();
}

export function setupDesk(b: Builder) {
  b.box(0.71, 0.021, 1.15, 0x55727a, -0.03, 0.912, -0.42, { r: 0.01 });
  b.push(-0.04, 0.935, -0.46, 0.11);
  deviceCarton(b, true);
  b.pop();
  b.box(0.41, 0.095, 0.28, graphite, -0.08, 0.915, 0.82, { r: 0.025 });
  b.box(0.45, 0.052, 0.31, ceramic, -0.08, 1.012, 0.82, { r: 0.024 });
  b.box(0.31, 0.023, 0.012, ink, -0.08, 0.981, 0.968);
  b.box(0.23, 0.013, 0.14, ceramic, -0.08, 0.977, 1.028, { rx: 0.13 });
}
