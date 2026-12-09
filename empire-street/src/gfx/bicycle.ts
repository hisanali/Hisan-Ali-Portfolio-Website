import * as THREE from 'three';
import { Builder } from './builder';

const paint = 0x2d9187,
  steel = 0xaeb8b6,
  tyre = 0x27313a;
export const WHEEL_HEIGHT = 0.302;
export const AXLES = [-0.45, 0.49] as const;
export const SADDLE_LIFT = 0.18;
export const STEER_Z = 0.38;

function tube(b: Builder, from: number[], to: number[], radius: number, color: number) {
  const start = new THREE.Vector3(...from),
    end = new THREE.Vector3(...to);
  const axis = end.clone().sub(start);
  const geo = new THREE.CylinderGeometry(radius, radius, axis.length(), 8);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize()));
  start.lerp(end, 0.5);
  b.custom(geo, color, start.x, start.y, start.z);
}

export function bicycleFrame(b: Builder) {
  const hub = [0, 0.34, 0.075],
    saddle = [0, 0.665, -0.06],
    stem = [0, 0.73, STEER_Z];
  tube(b, hub, saddle, 0.029, paint);
  tube(b, hub, stem, 0.032, paint);
  tube(b, saddle, stem, 0.024, paint);
  for (const side of [-1, 1]) {
    const rear = [side * 0.055, WHEEL_HEIGHT, AXLES[0]];
    tube(b, hub, rear, 0.018, paint);
    tube(b, saddle, rear, 0.017, paint);
  }
  tube(b, saddle, [0, 0.735, -0.09], 0.02, steel);
  b.box(0.19, 0.054, 0.25, tyre, 0, 0.715, -0.08, { r: 0.025 });
  b.box(0.22, 0.027, 0.4, steel, 0, 0.618, -0.43, { r: 0.009 });
  for (const side of [-1, 1]) tube(b, [side * 0.07, 0.31, -0.45], [side * 0.09, 0.61, -0.55], 0.011, steel);
  b.box(0.29, 0.024, 0.22, steel, 0, 0.915, 0.50, { r: 0.008 });
  for (const side of [-1, 1]) tube(b, [side*0.05, 0.60, 0.43], [side*0.12, 0.915, 0.54], 0.012, steel);
  b.box(0.26, 0.062, 0.37, 0x53453a, 0, 0.646, -0.47, { r: 0.028 });
  tube(b, [-0.215, 0.26, -0.33], [0.215, 0.26, -0.33], 0.024, steel);
  b.cyl(0.091, 0.091, 0.035, steel, 0.05, 0.3225, 0.075, { rz: Math.PI / 2, seg: 12 });
}

/** The fork and grips turn together around the head tube. */
export function bicycleFork(b: Builder) {
  const stem = [0, 0.73, STEER_Z];
  for (const side of [-1, 1]) tube(b, stem, [side * 0.051, WHEEL_HEIGHT, AXLES[1]], 0.021, paint);
  tube(b, stem, [0, 1.01, 0.34], 0.022, steel);
  tube(b, [-0.25, 1.01, 0.34], [0.25, 1.01, 0.34], 0.017, steel);
  for (const side of [-1, 1]) tube(b, [side * 0.244, 1.01, 0.34], [side * 0.244, 1.012, 0.255], 0.025, tyre);
}

export function bicycleWheel(b: Builder) {
  b.torus(0.279, 0.023, tyre, 0, 0, 0, { ry: Math.PI / 2, seg: 24, rings: 6 });
  b.torus(0.25, 0.01, steel, 0, 0, 0, { ry: Math.PI / 2, seg: 20, rings: 4 });
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 6,
      y = Math.cos(a) * 0.247,
      z = Math.sin(a) * 0.247;
    tube(b, [0, -y, -z], [0, y, z], 0.006, steel);
  }
}

export function bicycleCrank(b: Builder) {
  for (const side of [-1, 1]) {
    const z = -side * 0.1;
    tube(b, [side * 0.085, 0, 0], [side * 0.085, 0, z], 0.012, steel);
    b.box(0.085, 0.022, 0.061, tyre, side * 0.12, -0.011, z, { r: 0.009 });
  }
}
