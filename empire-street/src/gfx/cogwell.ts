import * as THREE from 'three';
import { Builder } from './builder';
import { flatLetters } from './shop-letters';

export type FactoryTool = 'press' | 'assembly' | 'cnc' | 'robotcell';
const enamel = 0xdc8b3a,
  steel = 0xbac5c6,
  graphite = 0x39454a;

/** All four machines take their stroke from the actual production timer. */
export class FactoryMotion extends THREE.Group {
  private tool: THREE.Mesh;
  private carriage?: THREE.Mesh;
  constructor(
    private kind: FactoryTool,
    tier: number,
  ) {
    super();
    const b = new Builder();
    if (kind === 'press') {
      // The top of the polished piston stays concealed inside its sleeve throughout the stroke.
      b.cyl(0.076, 0.076, 1.2, steel, 0, 1.91, -0.12, { seg: 12 });
      b.box(0.65, 0.24, 0.46, graphite, 0, 1.68, -0.12, { r: 0.025 });
      b.box(0.48, 0.055, 0.34, steel, 0, 1.625, -0.12);
    } else if (kind === 'assembly') {
      b.box(0.23, 0.2, 0.58, enamel, 0, 2.32, -0.12, { r: 0.025 });
      b.box(0.075, 0.72, 0.08, steel, 0, 1.62, 0.12);
      b.cyl(0.095, 0.064, 0.22, graphite, 0, 1.41, 0.12, { seg: 10 });
    } else if (kind === 'cnc') {
      b.box(0.32, 0.16, 0.3, 0x687a80, 0, 1.77, 0.015, { r: 0.025 });
      b.cyl(0.075, 0.054, 0.24, steel, 0, 1.53, 0.06, { seg: 12 });
      b.cone(0.043, 0.1, graphite, 0, 1.43, 0.06, { rx: Math.PI, seg: 8 });
    } else {
      const finish = tier >= 2 ? 0xd9b658 : enamel;
      b.cyl(0.16, 0.185, 0.21, finish, 0, 0, 0, { seg: 14 });
      b.box(0.155, 0.62, 0.15, finish, 0.09, 0.17, 0, { rz: -0.37, r: 0.032 });
      b.sphere(0.108, graphite, 0.195, 0.755, 0, { seg: 10 });
      this.carriage = b.mesh();
      this.carriage.position.set(0, 1.06, -0.18);
      this.add(this.carriage);
      b.box(0.49, 0.115, 0.128, finish, 0.2, -0.09, 0, { rz: -0.3, r: 0.028 });
      b.box(0.128, 0.16, 0.14, graphite, 0.433, -0.19, 0);
      for (const z of [-0.069, 0.069]) b.box(0.06, 0.12, 0.023, steel, 0.433, -0.3, z);
    }
    this.tool = b.mesh();
    if (this.carriage) {
      this.tool.position.set(0.195, 0.755, 0);
      this.carriage.add(this.tool);
    } else this.add(this.tool);
  }
  update(active: boolean, _time: number, phase: number) {
    if (!active) return;
    const stroke = (1 - Math.cos(phase * Math.PI * 2)) * 0.5;
    if (this.kind === 'press') this.tool.position.y = -0.594 * stroke;
    else if (this.kind === 'assembly') this.tool.position.x = 0.36 * Math.sin(phase * Math.PI * 2);
    else if (this.kind === 'cnc') this.tool.position.set(0.16 * Math.sin(phase * Math.PI * 2), -0.045 * stroke, 0);
    else {
      this.carriage!.rotation.y = -0.73 + 1.64 * stroke;
      this.tool.rotation.z = -0.43 + 0.53 * Math.sin(phase * Math.PI * 2);
    }
  }
}

export function factoryWall(b: Builder, depth: number) {
  const front = -depth + 0.17;
  for (const [x, label] of [
    [4.8, 'PRESS'],
    [8.2, 'ASSEMBLY'],
    [11.6, 'MILL'],
    [15, 'ROBOT'],
  ] as const) {
    b.box(2.48, 0.46, 0.075, graphite, x, 2.62, front);
    b.box(0.095, 0.36, 0.024, enamel, x - 1.105, 2.675, front + 0.052);
    b.custom(flatLetters(label, 1.64, 0.23), 0xffebc9, x + 0.06, 2.85, front + 0.055);
  }
}
