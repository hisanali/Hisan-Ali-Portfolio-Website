// The rucksack once it is off the shoulders: it rides on the floor in front of the other seat.

import * as THREE from 'three';
import { Builder, MAT } from './builder';

const made = new Map<number, THREE.BufferGeometry>();
export function satchel(color: number): THREE.Mesh {
  let g = made.get(color);
  if (!g) {
    const b = new Builder(), dark = new THREE.Color(color).multiplyScalar(0.72).getHex(), strap = 0x5b3b26;
    b.box(0.25, 0.32, 0.13, color, 0, -0.16, 0, { r: 0.055, k: 'cloth' }); b.box(0.19, 0.14, 0.05, color, 0, -0.13, -0.075, { r: 0.022, k: 'cloth' }); b.box(0.2, 0.05, 0.055, dark, 0, 0.0, -0.075, { r: 0.02, k: 'cloth' });
    b.box(0.256, 0.09, 0.136, dark, 0, 0.082, -0.002, { r: 0.045, k: 'cloth' }); for (const s of [-1, 1]) { b.box(0.03, 0.27, 0.014, strap, s * 0.075, -0.14, 0.07, { r: 0.006, k: 'leather' }); b.box(0.016, 0.09, 0.008, strap, s * 0.05, 0.01, -0.104, { r: 0.003, k: 'leather' }); b.box(0.022, 0.016, 0.008, 0xc7a45a, s * 0.05, 0.012, -0.107, { r: 0.003, k: 'brass' }); }
    b.torus(0.03, 0.007, strap, 0, 0.172, 0.02, { k: 'leather' }); made.set(color, g = b.geometry());
  }
  return new THREE.Mesh(g, MAT.craft);
}
