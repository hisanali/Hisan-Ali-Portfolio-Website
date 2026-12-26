// Bicycles left in the stands along the pavements. Any of them can be taken for a ride, and stands
// wherever its rider gets off.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Builder } from '../gfx/builder';
import { AXLES, STEER_Z, WHEEL_HEIGHT, bicycleCrank, bicycleFork, bicycleFrame, bicycleWheel } from '../gfx/bicycle';
import type { Flock } from './flock';

export interface ParkedBike { x: number; y: number; z: number; ry: number; tint: number }
const TINTS = [0xffffff, 0xffd9b8, 0xcfe6d6, 0xf6e3a6];

/** The bicycle people ride, in one piece, leaning on its stand. */
function standing() {
  const parts: THREE.BufferGeometry[] = [], part = (make: (b: Builder) => void, m: THREE.Matrix4) => { const b = new Builder(); make(b); parts.push(b.geometry().applyMatrix4(m)); };
  part(bicycleFrame, new THREE.Matrix4()); part(bicycleFork, new THREE.Matrix4().makeRotationY(0.16).setPosition(0, 0, STEER_Z));
  part(bicycleWheel, new THREE.Matrix4().makeTranslation(0, WHEEL_HEIGHT, AXLES[0])); part(bicycleWheel, new THREE.Matrix4().makeTranslation(0, WHEEL_HEIGHT, STEER_Z).multiply(new THREE.Matrix4().makeRotationY(0.16)).multiply(new THREE.Matrix4().makeTranslation(0, 0, AXLES[1] - STEER_Z)));
  part(bicycleCrank, new THREE.Matrix4().makeTranslation(0, 0.34, 0.075));
  return mergeGeometries(parts)!.rotateZ(0.09);
}

/** The same from across the road: two hoops and the lines of its frame. */
function distant() {
  const b = new Builder(), dark = 0x3a3f42, frame = 0x4f8f8a, r = WHEEL_HEIGHT - 0.02, mid = (AXLES[0] + STEER_Z) / 2;
  for (const z of [AXLES[0], STEER_Z]) b.custom(new THREE.TorusGeometry(r, 0.025, 3, 12).rotateY(Math.PI / 2), dark, 0, WHEEL_HEIGHT, z);
  const bar = (y0: number, z0: number, y1: number, z1: number, hex: number, w = 0.045) => { const l = Math.hypot(y1 - y0, z1 - z0); b.custom(new THREE.BoxGeometry(w, w, l).rotateX(-Math.atan2(y1 - y0, z1 - z0)), hex, 0, (y0 + y1) / 2, (z0 + z1) / 2); };
  bar(WHEEL_HEIGHT, AXLES[0], 0.36, mid, frame); bar(0.36, mid, 0.8, STEER_Z - 0.1, frame); bar(0.76, mid - 0.14, 0.8, STEER_Z - 0.1, frame); bar(0.36, mid, 0.86, mid - 0.17, frame); bar(WHEEL_HEIGHT, AXLES[0], 0.76, mid - 0.14, frame);
  bar(WHEEL_HEIGHT, STEER_Z, 0.95, STEER_Z - 0.13, dark); b.box(0.12, 0.05, 0.24, dark, 0, 0.87, mid - 0.18); b.box(0.5, 0.04, 0.05, dark, 0, 0.96, STEER_Z - 0.14);
  return b.geometry().rotateZ(0.09);
}

export class Racks {
  readonly all: ParkedBike[] = [];
  constructor(private flock: Flock) { flock.kind('rack bike', { near: standing(), far: distant(), nearRange: 40, farRange: 150, radius: 1.2 }); }
  private lay(b: ParkedBike) { this.all.push(b); this.flock.add('rack bike', b.x, b.y, b.z, b.ry, 1.02, b.tint); }
  /** Two of them, one each side of the rail, lengthwise along it. */
  stand(x: number, y: number, z: number, ry: number, seed: number) {
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const [i, v] of [-0.24, 0.24].entries()) this.lay({ x: x + s * v, y, z: z + c * v, ry: ry + (i ? -1 : 1) * Math.PI / 2, tint: TINTS[(seed + i) % 4] });
  }
  near(p: { x: number; y: number; z: number }, r = 1.45) {
    let best: ParkedBike | undefined, d = r; for (const b of this.all) { const e = Math.hypot(b.x - p.x, b.z - p.z); if (e < d && Math.abs(b.y - p.y) < 1) { d = e; best = b; } } return best;
  }
  take(b: ParkedBike) { this.all.splice(this.all.indexOf(b), 1); this.flock.remove('rack bike', b.x, b.z); }
  /** Stood on its own where somebody got off. */
  leave(b: ParkedBike, x: number, y: number, z: number, ry: number) { this.lay({ ...b, x, y, z, ry }); this.flock.refresh(); }
}
