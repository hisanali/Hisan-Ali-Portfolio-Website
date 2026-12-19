import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { HOME } from '../config/home';
import { bedX, bedPillowZ, toiletSpot } from '../config/rest';
import { bronze, cedar, limestone } from './home-design';

// One quilt spans both pillows. Only the half above an occupied sleeping place is lifted.
export class DoubleBedQuilt extends THREE.Group {
  private mask = -1;
  constructor(set?:{cloth:number;accent:number;soft:number}) {
    super();
    this.name = 'Double bed quilt';
    this.position.set(bedX, HOME.storey, bedPillowZ);
    for (let mask = 0; mask < 4; mask++) {
      const xCount = 20,
        rows = [0, 0.08, 0.12, 0.16, 0.35, 0.53, 0.73, 0.77, 0.81, 0.91, 0.97, 1];
      const positions: number[] = [],
        colors: number[] = [];
      const tint = new THREE.Color();
      function point(i: number, j: number) {
        const u = i / xCount,
          t = rows[j],
          x = (u - 0.5) * 1.86;
        const pillow = x < 0 ? -0.45 : 0.45,
          occupied = (mask & (x < 0 ? 1 : 2)) !== 0;
        const shoulder = occupied ? Math.exp(-(((x - pillow) / 0.29) ** 2)) : 0;
        const tuck = Math.max(0, (Math.abs(x) - 0.816) / 0.114);
        const y =
          0.602 +
          shoulder * (0.245 - 0.12 * t) +
          0.01 * Math.cos(x * 10 + t * 7) -
          0.25 * tuck * tuck -
          0.17 * Math.max(0, (t - 0.91) / 0.09);
        const z = 0.39 + t * 1.42 - shoulder * 0.22 * (1 - t);
        positions.push(x, y, z);
      }
      for (let j = 0; j < rows.length - 1; j++)
        for (let i = 0; i < xCount; i++) {
          tint.setHex(j < 2 ? 0xf2e4c9 : j === 2 || j === 7 ? set?.accent??0xd7b381 : j > 6 && j < 10 ? set?.cloth??0xad715a : set?.soft??0x829d91);
          for (const [dx, dz] of [
            [0, 0],
            [0, 1],
            [1, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ]) {
            point(i + dx, j + dz);
            colors.push(tint.r, tint.g, tint.b);
          }
        }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      const quilt = new THREE.Mesh(geo, MAT.solid);
      quilt.receiveShadow = true;
      quilt.castShadow = true;
      this.add(quilt);
    }
    this.setOccupancy(0);
  }
  setOccupancy(mask: number) {
    if (mask === this.mask) return;
    this.mask = mask;
    this.children.forEach((cover, i) => {
      cover.visible = i === mask;
    });
  }
}

export function ceramicToilet(b: Builder) {
  // The tank is against the wall. The oval seat faces the free approach beside the tub.
  b.push(toiletSpot.x, HOME.storey, toiletSpot.z, -Math.PI / 2);
  const china = 0xf3f1e8;
  b.lathe(
    [
      [0.16, 0.024],
      [0.2, 0.055],
      [0.15, 0.12],
      [0.125, 0.22],
      [0.24, 0.32],
      [0.29, 0.41],
      [0.28, 0.445],
      [0.223, 0.445],
      [0.19, 0.35],
      [0.08, 0.29],
      [0, 0.29],
    ],
    china,
    0,
    0,
    0,
    { sx: 0.86, sz: 1.14, seg: 24 },
  );
  b.cyl(0.13, 0.13, 0.011, 0x9ebbb9, 0, 0.305, 0.03, { sx: 0.9, sz: 1.15, seg: 16 });
  b.torus(0.246, 0.029, 0xe2e4dc, 0, 0.449, 0, { rx: Math.PI / 2, sx: 0.92, sy: 1.2, seg: 28 });
  b.box(0.48, 0.36, 0.18, china, 0, 0.41, -0.36, { r: 0.045 });
  b.box(0.5, 0.045, 0.2, 0xe0e2d9, 0, 0.761, -0.36, { r: 0.016 });
  b.cyl(0.048, 0.048, 0.016, bronze, 0.12, 0.81, -0.36, { seg: 12 });
  b.cyl(0.235, 0.235, 0.035, 0xeeeae0, 0, 0.614, -0.245, { rx: 1.42, sx: 0.92, sz: 1.24, seg: 24 });
  b.pop();
  b.box(0.6, 0.021, 0.82, 0x82a49c, toiletSpot.exitX, HOME.storey + 0.045, toiletSpot.exitZ);
  b.box(0.1, 0.06, 0.24, limestone, toiletSpot.x + 0.5, HOME.storey + 0.68, toiletSpot.z - 0.44);
  b.cyl(0.099, 0.099, 0.15, 0xfbf1da, toiletSpot.x + 0.4, HOME.storey + 0.586, toiletSpot.z - 0.45, {
    rx: Math.PI / 2,
    seg: 14,
  });
  b.box(0.02, 0.13, 0.12, 0xf5ecd6, toiletSpot.x + 0.313, HOME.storey + 0.54, toiletSpot.z - 0.45);
  b.box(0.5, 0.05, 0.2, cedar, toiletSpot.x + 0.39, HOME.storey + 1.22, toiletSpot.z - 0.3, { r: 0.018 });
}
