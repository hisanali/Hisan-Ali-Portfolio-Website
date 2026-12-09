import * as THREE from 'three';
import { Builder } from './builder';
import { flatLetters } from './shop-letters';

const plum = 0x67364d,
  walnut = 0x725040,
  ash = 0xc59973,
  brass = 0xc19a61;
const linen = 0xfae9d3,
  denim = 0x384f69,
  rose = 0xc47781;

export function teeRail(b: Builder) {
  for (const x of [-1.01, 1.01]) {
    b.box(0.15, 0.07, 0.69, walnut, x, 0.025, 0, { r: 0.02 });
    b.cyl(0.034, 0.041, 1.44, brass, x, 0.09, 0, { seg: 8 });
    b.sphere(0.051, brass, x, 1.54, 0, { seg: 8, rings: 5 });
  }
  b.box(2.05, 0.072, 0.45, ash, 0, 0.15, 0, { r: 0.025 });
  b.cyl(0.025, 0.025, 2.02, brass, 0, 1.54 - 1.01, 0, { rz: Math.PI / 2, seg: 8 });
}

export function hangingTee() {
  const b = new Builder();
  b.fin(
    [
      [-0.15, 0.27],
      [0, 0.375],
      [0.15, 0.27],
      [0.11, 0.265],
      [0, 0.335],
      [-0.11, 0.265],
    ],
    0.024,
    0xc6aa8a,
    0,
    0,
    0,
  );
  b.box(0.018, 0.088, 0.021, 0xb4afa0, 0, 0.355, 0);
  b.torus(0.037, 0.009, 0xe6ddc5, 0, 0.446, 0, { seg: 10, rings: 4 });
  b.fin(
    [
      [-0.2, 0.27],
      [-0.36, 0.12],
      [-0.265, 0.013],
      [-0.192, 0.067],
      [-0.2, -0.31],
      [-0.05, -0.325],
      [0.19, -0.31],
      [0.185, 0.065],
      [0.266, 0.012],
      [0.36, 0.124],
      [0.2, 0.27],
      [0.087, 0.3],
      [0.04, 0.245],
      [-0.04, 0.245],
      [-0.087, 0.3],
    ],
    0.062,
    0xf8f4e9,
    0,
    0,
    0,
  );
  for (const side of [-1, 1]) {
    b.fin(
      [
        [-0.087, 0.29],
        [-0.042, 0.24],
        [0.042, 0.24],
        [0.087, 0.29],
        [0.068, 0.23],
        [0, 0.207],
        [-0.066, 0.23],
      ],
      0.006,
      0xc4bfb4,
      0,
      0,
      side * 0.034,
    );
    b.box(0.35, 0.015, 0.006, 0xd7d3c9, 0, -0.3, side * 0.034);
  }
  return b.geometry();
}

export function denimBench(b: Builder) {
  for (const x of [-0.88, 0.88]) {
    b.box(0.12, 0.79, 0.69, walnut, x, 0.04, 0);
    b.box(0.15, 0.045, 0.71, brass, x, 0, 0);
  }
  b.box(1.7, 0.4, 0.58, denim, 0, 0.41, 0);
  for (const x of [-0.43, 0.43]) {
    b.box(0.8, 0.31, 0.024, 0x465f73, x, 0.454, 0.3);
    b.box(0.19, 0.024, 0.032, brass, x, 0.66, 0.326);
  }
  b.box(2.18, 0.085, 0.81, ash, 0, 0.81, 0, { r: 0.025 });
}

export function sneakerGallery(b: Builder) {
  for (const x of [-0.92, 0.92]) {
    b.fin(
      [
        [-0.31, 0],
        [0.31, 0],
        [0.26, 0.17],
        [0.13, 0.58],
        [-0.21, 0.97],
        [-0.31, 0.97],
      ],
      0.09,
      plum,
      x,
      0,
      0,
      { ry: -Math.PI / 2 },
    );
    b.box(0.14, 0.045, 0.68, brass, x, 0.003, 0);
  }
  for (const [z, y] of [
    [0.2, 0.688],
    [-0.193, 1.025],
  ]) {
    b.box(2.23, 0.071, 0.394, linen, 0, y - 0.071, z, { r: 0.017 });
    b.box(2.16, 0.025, 0.013, brass, 0, y - 0.055, z + 0.198);
  }
  b.box(1.86, 0.1, 0.075, walnut, 0, 0.35, -0.08);
}

export function atelierWall(b: Builder, depth: number) {
  b.push(6.2, 1.84, -depth + 0.096);
  b.box(7.82, 1.08, 0.09, walnut, 0, 0, 0, { r: 0.035 });
  b.box(7.69, 0.97, 0.04, linen, 0, 0.052, 0.06);
  b.custom(flatLetters('THE ATELIER', 3.0, 0.37), plum, -1.65, 0.41, 0.087);
  // A mounted swatch fan with serrated cloth edges, as on a sample-room pinboard.
  for (const [i, color] of [rose, denim, 0x69938c, 0xc99856].entries()) {
    const x = 0.68 + i * 0.71;
    b.fin(
      [
        [-0.27, 0.38],
        [0.27, 0.38],
        [0.27, -0.12],
        [0.18, -0.08],
        [0.09, -0.12],
        [0, -0.08],
        [-0.09, -0.12],
        [-0.18, -0.08],
        [-0.27, -0.12],
      ],
      0.018,
      color,
      x,
      0.43,
      0.1,
      { rz: -0.09 + i * 0.035 },
    );
    b.sphere(0.026, brass, x, 0.75, 0.122, { seg: 7, rings: 4 });
  }
  b.pop();
}

/** A dress form and a tabletop sample face the street. Only the sample changes with the game's trend. */
export class FashionWindow extends THREE.Group {
  private currentTrend?: string | null;
  private readonly dailyCaption: THREE.Mesh;
  private readonly looks = new Map<string, THREE.Mesh>();
  constructor(folded: THREE.BufferGeometry, shoe: THREE.BufferGeometry) {
    super();
    this.name = 'fashion-window';
    const b = new Builder();
    b.box(2.2, 0.23, 0.81, walnut, 0, 0.012, 0, { r: 0.06 });
    b.box(2.22, 0.074, 0.83, linen, 0, 0.244, 0, { r: 0.035 });
    b.push(-0.43, 0.318, 0, 0.18);
    b.cyl(0.22, 0.25, 0.055, brass, 0, 0, 0, { seg: 14 });
    b.cyl(0.028, 0.036, 0.63, brass, 0, 0.046, 0, { seg: 8 });
    b.lathe(
      [
        [0.2, 0.47],
        [0.236, 0.68],
        [0.17, 0.91],
        [0.25, 1.14],
        [0.28, 1.23],
        [0.18, 1.27],
        [0.085, 1.32],
      ],
      rose,
      0,
      0,
      0,
      { seg: 16, sz: 0.67 },
    );
    b.lathe(
      [
        [0.242, 0.49],
        [0.239, 0.67],
        [0.18, 0.92],
      ],
      plum,
      0,
      0,
      0,
      { seg: 16, sz: 0.71 },
    );
    b.lathe(
      [
        [0.183, 0.89],
        [0.177, 0.93],
      ],
      brass,
      0,
      0,
      0,
      { seg: 16, sz: 0.73 },
    );
    for (const side of [-1, 1]) {
      b.fin(
        [
          [0, 0],
          [side * 0.13, 0.21],
          [side * 0.09, 0.31],
          [side * 0.035, 0.24],
        ],
        0.022,
        linen,
        0,
        1.0,
        0.157,
      );
    }
    b.cyl(0.063, 0.079, 0.11, 0xdcbda0, 0, 1.303, 0, { seg: 12 });
    b.sphere(0.055, brass, 0, 1.445, 0, { seg: 10, rings: 6 });
    b.pop();
    b.cyl(0.38, 0.37, 0.42, plum, 0.48, 0.318, 0, { seg: 18 });
    b.cyl(0.39, 0.39, 0.033, brass, 0.48, 0.738, 0, { seg: 18 });
    b.box(1.1, 0.36, 0.095, plum, 0.47, 0.41, 0.36, { r: 0.023 });
    this.add(b.mesh());
    const caption = new Builder();
    caption.custom(flatLetters("TODAY'S PICK", 0.90, 0.076), 0xeacb9c, 0.47, 0.653, 0.412);
    this.dailyCaption = caption.mesh();
    this.add(this.dailyCaption);
    for (const [id, label] of [
      ['tee', 'TEES'],
      ['jeans', 'DENIM'],
      ['sneakers', 'SNEAKERS'],
    ]) {
      const look = new Builder();
      look.custom(flatLetters(label, 0.95, 0.16), linen, 0.47, 0.465, 0.412);
      if (id === 'tee') {
        look.box(0.32, 0.033, 0.24, ash, 0.48, 0.771, 0);
        look.cyl(0.018, 0.018, 0.76, brass, 0.48, 0.8, -0.045, { seg: 8 });
        look.custom(hangingTee(), 0x8aafa1, 0.48, 1.12, 0.015);
      } else if (id === 'jeans') {
        look.custom(folded.clone(), 0x506984, 0.48, 0.771, 0, { ry: 0.08 });
        look.custom(folded.clone(), 0x698199, 0.47, 0.882, 0, { ry: -0.07 });
      } else look.custom(shoe, null, 0.48, 0.771, 0, { sx: 1.4, sy: 1.4, sz: 1.4, ry: -0.29 });
      const mesh = look.mesh();
      mesh.name = 'window-' + id;
      this.looks.set(id, mesh);
      this.add(mesh);
    }
    folded.dispose();
    this.show(null);
  }
  show(trend: string | null) {
    if (this.currentTrend === trend) return;
    this.currentTrend = trend;
    this.dailyCaption.visible = trend !== null;
    const featured = trend ?? 'tee';
    for (const [id, mesh] of this.looks) mesh.visible = id === featured;
  }
}

export function wrappingDesk(b: Builder) {
  b.box(0.67, 0.021, 0.96, 0x947461, -0.07, 0.912, -0.53, { r: 0.01 });
  b.box(0.46, 0.014, 0.51, 0xdfb3b0, -0.09, 0.936, -0.47, { ry: -0.12 });
  b.box(0.4, 0.009, 0.41, linen, -0.08, 0.954, -0.43, { ry: 0.04 });
  for (const x of [-0.33, 0.19]) b.box(0.033, 0.18, 0.1, brass, x, 0.936, -0.89);
  b.cyl(0.083, 0.083, 0.49, 0xd8afa3, -0.07, 1.089 - 0.245, -0.89, { rz: Math.PI / 2, seg: 12 });
}

export function boutiqueBag(b: Builder) {
  b.box(0.405, 0.325, 0.19, plum, 0, 0, 0);
  for (const side of [-1, 1]) {
    b.box(0.4, 0.023, 0.008, brass, 0, 0.034, side * 0.097);
    b.custom(flatLetters('T&C', 0.21, 0.09), linen, 0, 0.15, side * 0.099, { ry: side < 0 ? Math.PI : 0 });
    for (const x of [-0.088, 0.088]) b.box(0.018, 0.13, 0.018, brass, x, 0.312, side * 0.072, { rz: -x * 0.55 });
    b.box(0.172, 0.02, 0.019, brass, 0, 0.435, side * 0.072, { r: 0.008 });
  }
  b.fin(
    [
      [-0.14, 0],
      [-0.17, 0.09],
      [-0.05, 0.057],
      [0.02, 0.116],
      [0.13, 0.062],
      [0.15, 0],
    ],
    0.02,
    linen,
    0,
    0.317,
    0,
  );
}
