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

export class Racks {
  readonly all: ParkedBike[] = [];
  constructor(private flock: Flock) { flock.kind('rack bike', { near: standing(), nearRange: 60, farRange: 0, radius: 1.2 }); }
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
