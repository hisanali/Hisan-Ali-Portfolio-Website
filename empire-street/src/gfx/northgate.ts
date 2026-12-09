import * as THREE from 'three';
import { Builder } from './builder';
import { flatLetters } from './shop-letters';

const teal = 0x276367, ink = 0x36434a, amber = 0xe4ad48, paper = 0xf1ead6;

export function receivingHeader(b: Builder, second: boolean) {
  b.box(2.39, 0.36, 0.09, teal, 0, 2.60, -0.28);
  b.custom(flatLetters(second ? 'DOCK 02' : 'DOCK 01', 1.80, 0.245), paper, 0, 2.69, -0.226);
  for (const x of [-1.12, 1.12]) {
    b.cyl(0.066, 0.082, 0.62, amber, x, 0.045, 0.28, {seg: 10});
    b.cyl(0.069, 0.069, 0.095, ink, x, 0.41, 0.28, {seg: 10});
  }
}

/** One animated mesh per station. The dock curtain folds into its hood and sorted cartons cross the scanner. */
export class DepotMotion extends THREE.Group {
  private part: THREE.Mesh;
  constructor(private kind: 'inbound' | 'sorter') {
    super();
    const b = new Builder();
    if (kind === 'inbound') {
      for (let i = 0; i < 8; i++) b.box(2.34, 0.255, 0.07, i % 2 ? 0x8a9c9e : 0x9aa9a7, 0, -(i+1)*0.265, 0);
      b.box(2.37, 0.09, 0.10, amber, 0, -2.20, 0.007);
    } else {
      b.box(0.34, 0.235, 0.275, 0xc89259, 0, 0, 0, {r: 0.012});
      b.box(0.059, 0.009, 0.268, 0xe8c798, -0.045, 0.235, 0);
      b.box(0.10, 0.009, 0.083, paper, 0.077, 0.236, 0.05);
    }
    this.part = b.mesh();
    this.part.name = kind === 'inbound' ? 'dock-shutter' : 'parcel-in-scanner';
    this.add(this.part);
    this.update(false, 0, 0);
  }
  update(active: boolean, _time: number, phase: number) {
    if (this.kind === 'inbound') {
      this.part.position.set(0, 2.57, -0.51);
      const lift = active ? Math.sin(Math.PI * phase) ** 2 : 0;
      this.part.scale.y = 1 - 0.83 * lift;
    } else {
      this.part.visible = active;
      this.part.position.set(-0.38 + 1.14 * phase, 0.85, -0.05);
    }
  }
}

export function depotWall(b: Builder, depth: number) {
  // Shipping supplies are shelved against the wall; the forklift cross-aisle stays open.
  const z = -depth + 0.48;
  for (const x of [15.45, 17.36, 19.27]) {
    for (const side of [-0.28, 0.28]) b.box(0.083, 2.39, 0.075, teal, x, 0, z + side);
  }
  for (const y of [0.28, 1.12, 1.95]) {
    b.box(3.88, 0.073, 0.66, 0x738287, 17.36, y, z);
    b.box(3.89, 0.10, 0.055, amber, 17.36, y - 0.03, z + 0.345);
  }
  for (const [x,y,shade] of [[15.91,.353,teal],[16.64,.353,teal],[17.89,.353,ink],[18.65,.353,ink],[16.14,1.193,ink],[18.53,1.193,teal]]) {
    b.box(0.59, 0.39, 0.49, shade, x, y, z, {r:.03});
    b.box(0.63, 0.056, 0.53, 0x576a6a, x, y+.39, z, {r:.014});
    b.box(0.19, 0.085, 0.012, paper, x, y+.19, z+.251);
  }
  b.box(3.84,.43,.09,teal,17.36,2.52,-depth+.14);
  b.custom(flatLetters('PACKING SUPPLIES',3.12,.24),paper,17.36,2.64,-depth+.198);
}

export function collectionDesk(b: Builder) {
  b.box(3.93,.76,.91,teal,0,.11,0,{r:.06});
  b.box(4.02,.12,.99,0xd3c9ae,0,.87,0,{r:.034});
  b.box(2.91,.47,.045,ink,0,.28,.465,{r:.014});
  b.custom(flatLetters('PARCEL COLLECTION',2.58,.218),paper,0,.46,.497);
  // Label printer with a paper slip at the staffed side of the counter.
  b.box(.34,.22,.25,ink,-1.58,.994,-.20,{r:.035});
  b.box(.22,.014,.135,paper,-1.58,1.009,.012);
}
