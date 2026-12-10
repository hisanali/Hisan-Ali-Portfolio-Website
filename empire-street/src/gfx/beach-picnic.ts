import * as THREE from 'three';
import { picnicBasket, picnicMat, picnicShelf } from '../config/picnic';
import { Builder } from './builder';
import { itemGeometry } from './items';
import { signMesh } from './labels';
import { NightBuilder } from './night';

const linen = 0xffedce,
  lake = 0x3f7778,
  corn = 0xe9b95c,
  berry = 0xb35147,
  cane = 0xb18556;

// Model origin is the point where the two cord handles rest in the hand.
export function picnicBag(b: Builder) {
  b.box(0.4, 0.32, 0.25, 0xcd9d68, 0, -0.48, 0, { r: 0.025 });
  b.box(0.413, 0.042, 0.254, 0xe1b684, 0, -0.195, 0, { r: 0.016 });
  for (const side of [-1, 1]) {
    b.box(0.12, 0.305, 0.012, berry, 0, -0.47, side * 0.126);
    for (const x of [-0.09, 0.09]) b.box(0.025, 0.15, 0.024, 0x78573c, x, -0.16, side * 0.055, { rz: -x * 0.9 });
    b.box(0.18, 0.027, 0.026, 0x866044, 0, -0.019, side * 0.055, { r: 0.009 });
    b.sphere(0.048, corn, 0, -0.32, side * 0.136, { sx: 0.7, sz: 0.22, seg: 7 });
  }
}

export function picnicPickup(scene: THREE.Scene) {
  const b = new Builder();
  for (const x of [-0.67, 0.67]) for (const z of [-0.18, 0.18]) b.box(0.07, 0.75, 0.07, 0x395756, x, 0, z);
  b.box(1.56, 0.09, 0.57, 0xaf774e, 0, 0.73, 0, { r: 0.035 });
  for (const x of [-0.51, -0.25, 0.01, 0.27, 0.53]) b.box(0.22, 0.045, 0.43, cane, x, 0.26, 0);
  b.box(1.48, 0.16, 0.05, lake, 0, 0.57, 0.26);
  for (const [x, rot] of [
    [-0.39, -0.11],
    [0.1, 0.15],
  ]) {
    picnicBag(b.push(x, 1.3, 0.03, rot));
    b.pop();
  }
  // A slatted bread crate and folded napkins fill the lower shelf.
  b.box(0.64, 0.18, 0.34, 0xa67042, -0.3, 0.3, 0, { r: 0.024 });
  for (const h of [0.32, 0.4, 0.48]) b.box(0.69, 0.035, 0.036, 0xd6af78, -0.3, h, 0.18);
  b.box(0.4, 0.043, 0.3, linen, 0.38, 0.285, 0.015, { r: 0.014 });
  b.box(0.38, 0.035, 0.27, berry, 0.38, 0.33, 0.018, { r: 0.01 });
  for (const x of [-0.64, 0.64]) b.box(0.045, 0.7, 0.045, 0x76553d, x, 0.81, -0.22);
  b.box(1.61, 0.44, 0.06, 0x965f40, 0, 1.3, -0.23, { r: 0.04 });
  const mesh = b.mesh();
  mesh.name = 'Golden Crumb picnic pickup';
  const sign = signMesh('PICNIC BAGS', '#35665f', '#fff2ce', 1.55, 0.407, 'GOLDEN CRUMB');
  sign.position.set(0, 1.52, -0.193);
  mesh.add(sign);
  mesh.position.set(picnicShelf.x, 0, picnicShelf.z);
  scene.add(mesh);
}

export class PicnicBlanket {
  private cloth: THREE.Mesh;
  private roll: THREE.Mesh;
  private food: THREE.Group;
  private progress?: number;

  constructor(scene: THREE.Scene) {
    const { x, z, width, depth } = picnicMat;
    const cloth = new Builder();
    // Every check is a face of the same textile. No layers of coplanar stripes.
    const nx = 10,
      nz = 7,
      positions: number[] = [],
      colors: number[] = [];
    const palette = [linen, 0xa8c3ac, 0xc98168, 0x7d8e72].map((c) => new THREE.Color(c));
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const left = (i / nx - 0.5) * width,
          right = ((i + 1) / nx - 0.5) * width,
          front = (j * depth) / nz,
          back = ((j + 1) * depth) / nz;
        const c = palette[(i % 4 === 1 ? 1 : 0) + (j % 4 === 1 ? 2 : 0)];
        positions.push(
          left,
          0,
          front,
          left,
          0,
          back,
          right,
          0,
          front,
          right,
          0,
          front,
          left,
          0,
          back,
          right,
          0,
          back,
        );
        for (let k = 0; k < 6; k++) colors.push(c.r, c.g, c.b);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    cloth.custom(g, null, 0, 0.025, 0);
    cloth.box(width, 0.022, depth, lake, 0, 0, depth / 2);
    for (const side of [-1, 1]) {
      const end = side > 0 ? depth : 0;
      cloth.box(width, 0.008, 0.041, berry, 0, 0.026, end - side * 0.047);
      for (let i = 0; i < 17; i++) cloth.box(0.04, 0.016, 0.086, linen, (i - 8) * 0.15, 0.004, end + side * 0.033);
    }
    this.cloth = cloth.mesh(undefined, false);
    this.cloth.receiveShadow = true;
    this.cloth.name = 'Woven picnic blanket';
    this.cloth.position.set(x, -0.064, z - depth / 2);
    scene.add(this.cloth);
    const rolled = new Builder();
    rolled.cyl(0.115, 0.115, width, linen, 0, -width / 2, 0, { rz: Math.PI / 2, seg: 12 });
    for (const offset of [-0.92, -0.81, 0.8, 0.91])
      rolled.cyl(0.119, 0.119, 0.044, berry, offset, -0.022, 0, { rz: Math.PI / 2, seg: 12 });
    this.roll = rolled.mesh();
    this.roll.name = 'Rolled picnic rug';
    scene.add(this.roll);

    const meal = new Builder();
    for (const side of [-1, 1]) {
      meal.cyl(0.255, 0.21, 0.03, 0xd48d6c, side * 0.31, 0, -0.26, { seg: 16 });
      meal.cyl(0.218, 0.21, 0.015, linen, side * 0.31, 0.031, -0.26, { seg: 16 });
      meal.custom(itemGeometry('croissant'), null, side * 0.31, 0.048, -0.26, {
        sx: 0.76,
        sy: 0.76,
        sz: 0.76,
        ry: side * 0.4,
      });
      const cx = side * 0.82;
      meal.cyl(0.095, 0.066, 0.18, side > 0 ? lake : berry, cx, 0, -0.4, { seg: 10 });
      meal.cyl(0.077, 0.077, 0.012, 0xb17a41, cx, 0.179, -0.4, { seg: 10 });
    }
    meal.box(0.23, 0.016, 0.29, lake, 0.07, 0.008, -0.3, { ry: 0.18 });
    meal.sphere(0.105, 0xdc8c3f, 0.06, 0.096, -0.34, { sy: 0.9, seg: 10 });
    const bx = picnicBasket.x - x,
      bz = picnicBasket.z - z;
    meal.box(0.58, 0.25, 0.38, cane, bx, 0, bz, { r: 0.055 });
    for (const y of [0.045, 0.13, 0.22]) meal.box(0.6, 0.03, 0.396, 0xd4aa71, bx, y, bz, { r: 0.014 });
    meal.box(0.46, 0.018, 0.28, 0x805c3f, bx, 0.25, bz);
    for (const side of [-1, 1])
      meal.box(0.037, 0.21, 0.043, 0x946a49, bx + side * 0.22, 0.24, bz, { rz: side * 0.28 });
    meal.box(0.4, 0.04, 0.046, 0x946a49, bx, 0.44, bz, { r: 0.015 });
    meal.box(0.22, 0.028, 0.3, linen, bx - 0.13, 0.255, bz + 0.065);
    meal.box(0.22, 0.13, 0.026, linen, bx - 0.13, 0.14, bz + 0.205);
    // Enclosed amber lantern sits behind the meal, below the seated players’ faces.
    meal.cyl(0.13, 0.15, 0.05, 0x386261, -0.92, 0, 0.5, { seg: 10 });
    meal.cyl(0.1, 0.11, 0.23, 0xecc478, -0.92, 0.05, 0.5, { seg: 8 });
    meal.cyl(0.045, 0.145, 0.07, 0x386261, -0.92, 0.28, 0.5, { seg: 8 });
    const light = new NightBuilder();
    light.halo(-0.92, 0.18, 0.5, 0.3, 0xffd195, 0.58);
    this.food = new THREE.Group();
    this.food.name = 'Picnic for two';
    this.food.add(meal.mesh(), light.build());
    this.food.position.set(x, -0.034, z);
    scene.add(this.food);
    this.cloth.visible = this.food.visible = false;
    this.roll.position.set(x, 0.05, z - depth / 2);
  }

  draw(served: boolean, dt: number) {
    const target = served ? 1 : 0;
    if (this.progress === target) return;
    const step = dt * 1.65;
    this.progress =
      this.progress === undefined ? target : THREE.MathUtils.clamp(this.progress + (served ? step : -step), 0, 1);
    const t = this.progress;
    this.cloth.visible = t > 0.008;
    this.cloth.scale.z = Math.max(0.001, t);
    this.roll.visible = t < 0.99;
    this.roll.position.z = this.cloth.position.z + picnicMat.depth * t;
    this.roll.scale.y = this.roll.scale.z = 1 - 0.67 * t;
    this.roll.position.y = -0.065 + 0.115 * this.roll.scale.y;
    this.food.visible = t > 0.63;
    this.food.scale.setScalar(THREE.MathUtils.smoothstep(t, 0.63, 0.99));
  }
}
