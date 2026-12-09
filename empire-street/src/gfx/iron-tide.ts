import * as THREE from 'three';
import { Builder } from './builder';
import { flatLetters } from './shop-letters';

const steel = 0x788b91,
  iron = 0x263842,
  rubber = 0x202c34,
  mint = 0x67c8b6,
  brass = 0xd89e59;
const sideways = { rz: Math.PI / 2, seg: 8 };

export function handWeight(b: Builder) {
  b.cyl(0.024, 0.024, 0.27, steel, 0, -0.135, 0, sideways);
  for (const side of [-1, 1]) {
    b.cyl(0.082, 0.082, 0.074, rubber, side * 0.125, -0.037, 0, { rz: Math.PI / 2, seg: 6 });
    b.cyl(0.044, 0.044, 0.012, mint, side * 0.165, -0.006, 0, sideways);
  }
}

/** The rack and the lifter share the same pair of hex weights. */
export class WorkoutStation extends THREE.Group {
  private moving: THREE.Mesh;
  private readout?: THREE.Mesh;
  constructor(private kind: 'treadmill' | 'weights') {
    super();
    const b = new Builder(),
      motion = new Builder();
    if (kind === 'weights') {
      for (const z of [-0.45, 0.37]) {
        b.box(0.67, 0.07, 0.15, iron, 0, 0, z, { r: 0.025 });
        b.box(0.12, 0.32, 0.13, steel, 0, 0.069, z);
      }
      b.box(0.14, 0.12, 1.06, iron, 0, 0.22, -0.04);
      b.box(0.46, 0.12, 0.53, 0x32756e, 0, 0.35, 0.075, { r: 0.045 });
      b.box(0.46, 0.13, 0.59, 0x30665f, 0, 0.48, -0.42, { rx: -0.38, r: 0.04 });
      for (const side of [-1, 1]) {
        const x = side * 0.53,
          z = -0.32;
        b.box(0.32, 0.065, 0.43, iron, x, 0, z, { r: 0.018 });
        b.box(0.09, 0.37, 0.12, steel, x, 0.065, z);
        b.box(0.35, 0.045, 0.18, iron, x, 0.435, z, { r: 0.015 });
        for (const dz of [-0.085, 0.085]) b.box(0.32, 0.05, 0.035, rubber, x, 0.465, z + dz);
        handWeight(motion.push(x, 0.555, z));
        motion.pop();
      }
    } else {
      b.box(1.14, 0.106, 2.02, iron, 0, 0, 0, { r: 0.046 });
      b.box(0.82, 0.037, 1.85, rubber, 0, 0.104, 0.035, { r: 0.015 });
      for (const side of [-1, 1]) {
        b.box(0.13, 0.055, 1.94, steel, side * 0.511, 0.107, 0, { r: 0.018 });
        b.box(0.082, 0.94, 0.111, iron, side * 0.49, 0.15, -0.68, { rx: -0.16 });
        b.box(0.092, 0.084, 0.6, rubber, side * 0.49, 1.03, -0.54, { r: 0.035 });
        b.box(0.074, 0.035, 0.13, mint, side * 0.51, 0.162, 0.81);
      }
      b.box(0.98, 0.17, 0.38, 0x3d535a, 0, 0.14, -0.84, { r: 0.052 });
      b.box(0.91, 0.32, 0.105, iron, 0, 1.04, -0.775, { rx: -0.15, r: 0.035 });
      b.box(0.69, 0.19, 0.03, 0x192d37, 0, 1.128, -0.708, { rx: -0.15 });
      b.box(0.14, 0.045, 0.046, brass, 0, 1.063, -0.697, { r: 0.009 });
      const graph = new Builder();
      for (let i = 0; i < 7; i++) graph.box(0.046, 0.032 + 0.023 * (i % 4), 0.017, mint, -0.245 + i * 0.077, 1.15, -0.681);
      this.readout = graph.mesh();
      this.readout.visible = false;
      this.add(this.readout);
      for (let i = 0; i < 5; i++)
        for (const side of [-1, 1]) motion.box(0.1, 0.008, 0.025, 0x4b5b60, side * 0.29, 0.142, -0.7 + i * 0.292);
    }
    this.moving = motion.mesh();
    this.add(b.mesh(), this.moving);
  }
  update(active: boolean, powered: boolean, time: number) {
    if (this.kind === 'weights') this.moving.visible = !active;
    else {
      this.readout!.visible = active && powered;
      if (active && powered) this.moving.position.z = (time * 0.96) % 0.292;
    }
  }
}

type Utility = 'washer' | 'blender';
export function gymUtility(b: Builder, kind: Utility, tier: number) {
  b.box(2.16, 0.11, 1.03, iron, 0, 0, 0, { r: 0.03 });
  b.box(2.1, 0.8, 0.96, kind === 'washer' ? 0xa8c4c3 : 0x497c74, 0, 0.1, 0, { r: 0.035 });
  b.box(2.21, 0.062, 1.08, 0xe2e5d6, 0, 0.897, 0, { r: 0.022 });
  if (kind === 'washer') {
    b.box(1.07, 0.8, 0.066, 0xd2dfd9, -0.47, 0.11, 0.48, { r: 0.04 });
    b.cyl(0.307, 0.307, 0.038, iron, -0.47, 0.495 - 0.019, 0.534, { rx: Math.PI / 2, seg: 24 });
    b.torus(0.306, 0.035, steel, -0.47, 0.495, 0.561, { seg: 24 });
    b.box(0.2, 0.063, 0.024, 0x304954, -0.77, 0.797, 0.529);
    for (let i = 0; i < Math.min(4, tier); i++) b.box(0.027, 0.027, 0.018, mint, -0.84 + i * 0.04, 0.815, 0.547);
    b.box(0.79, 0.51, 0.07, 0x526f71, 0.56, 0.21, 0.47, { r: 0.035 });
    for (let i = 0; i < 4; i++) b.box(0.65, 0.04, 0.035, 0xc1d1c7, 0.56, 0.28 + i * 0.11, 0.524);
  } else {
    b.box(0.44, 0.2, 0.4, iron, 0, 0.958, 0, { r: 0.035 });
    b.cyl(0.158, 0.129, 0.35, 0xeaa166, 0, 1.158, 0, { seg: 10 });
    b.torus(0.124, 0.026, steel, 0.191, 1.37, 0, { sx: 0.64, sy: 1.15 });
    b.cyl(0.18, 0.18, 0.055, iron, 0, 1.526, 0, { seg: 12 });
    b.cyl(0.066, 0.066, 0.044, rubber, 0, 1.581, 0, { seg: 10 });
    for (const x of [-0.76, 0.76]) b.box(0.42, 0.49, 0.046, 0x395e58, x, 0.22, 0.481, { r: 0.016 });
  }
}

export class GymUtilityMotion extends THREE.Group {
  private rotor: THREE.Mesh;
  constructor(private kind: Utility) {
    super();
    const b = new Builder();
    if (kind === 'washer') {
      for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3;
        b.box(0.15, 0.062, 0.025, i === 1 ? mint : 0xbacdc5, Math.cos(angle) * 0.158, Math.sin(angle) * 0.158 - 0.031, 0, {
          rz: angle + 0.45,
          r: 0.022,
        });
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const a = i * 2.4;
        b.sphere(0.032, i % 2 ? 0xc86558 : 0xffce75, Math.cos(a) * 0.15, 0.07 + i * 0.036, Math.sin(a) * 0.15, {
          seg: 6,
          rings: 4,
          sy: 0.75,
        });
      }
    }
    this.rotor = b.mesh();
    this.rotor.position.set(kind === 'washer' ? -0.47 : 0, kind === 'washer' ? 0.495 : 1.16, kind === 'washer' ? 0.556 : 0);
    this.add(this.rotor);
  }
  update(active: boolean, time: number) {
    if (!active) return;
    if (this.kind === 'washer') this.rotor.rotation.z = time * 2.6;
    else this.rotor.rotation.y = time * 6;
  }
}

export function waterCooler(b: Builder) {
  b.box(1.88, 0.33, 0.82, iron, 0, 0, 0, { r: 0.035 });
  b.box(1.74, 1.2, 0.08, 0x48757a, 0, 0.31, -0.33);
  for (const side of [-1, 1]) b.box(0.075, 1.23, 0.77, steel, side * 0.89, 0.31, 0);
  for (const y of [0.36, 0.89]) {
    b.box(1.78, 0.06, 0.7, 0xb9d2d0, 0, y, -0.005);
    b.box(1.74, 0.05, 0.044, mint, 0, y + 0.019, 0.355);
  }
  b.box(1.89, 0.25, 0.82, iron, 0, 1.53, 0, { r: 0.028 });
  b.custom(flatLetters('WATER', 0.86, 0.15), 0xe2f2e6, 0, 1.655, 0.418);
  for (let i = 0; i < 9; i++) b.box(0.074, 0.095, 0.02, 0x536369, (i - 4) * 0.13, 0.115, 0.411);
}

export function trainingWall(b: Builder, depth: number) {
  const face = -depth + 0.13;
  for (let i = 0; i < 8; i++) {
    const x = 2.25 + i * 0.73;
    b.box(0.71, 0.94, 0.13, i % 2 ? 0x557770 : 0x60847a, x, 1.87, face, { r: 0.019 });
    b.box(0.04, 0.14, 0.03, 0xebc38b, x + 0.22, 2.16, face + 0.082);
    for (let n = 0; n < 2; n++) b.box(0.29, 0.022, 0.024, 0x35574f, x, 2.62 + n * 0.052, face + 0.081);
  }
  b.box(5.81, 1.14, 0.13, 0x25474b, 12.86, 1.7, face, { r: 0.025 });
  b.custom(flatLetters('IRON TIDE', 2.85, 0.43), 0xe7ede0, 13.46, 2.28, face + 0.076);
  for (let i = 0; i < 3; i++) {
    b.fin(
      [
        [-0.44, -0.13],
        [-0.02, 0.18],
        [0.39, 0.23],
        [0.06, 0.03],
        [-0.25, -0.17],
      ],
      0.023,
      i === 1 ? mint : brass,
      10.97 + i * 0.19,
      2.14 + i * 0.11,
      face + 0.085 + i * 0.006,
    );
  }
}
