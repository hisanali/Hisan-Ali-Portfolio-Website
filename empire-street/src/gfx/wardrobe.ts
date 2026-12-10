import * as THREE from 'three';
import { Builder } from './builder';

export type Attire = 'hoodie' | 'knit' | 'overshirt' | 'cashier' | 'cook' | 'utility' | 'security';
export type WardrobePart =
  | 'hoodie'
  | 'knit'
  | 'overshirt'
  | 'cook'
  | 'beret'
  | 'securityTrim'
  | 'shirtfront'
  | 'beanie'
  | 'visor'
  | 'headscarf'
  | 'satchel'
  | 'waistApron'
  | 'tabard';

const WHITE = 0xffffff;
const BODY = { seg: 12, sz: 0.76 };

/** A ribbon follows the garment, including the turn over the shoulder. */
function ribbon(b: Builder, path: [number, number, number][], width: number, color: number) {
  const positions: number[] = [],
    faces: number[] = [];
  for (const [x, y, z] of path) {
    const v = positions.length / 3;
    positions.push(x - width / 2, y, z, x + width / 2, y, z);
    if (v) faces.push(v - 2, v - 1, v, v, v - 1, v + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  b.custom(g, color, 0, 0, 0);
}

/** Folded cloth sits high at the nape and tapers into a point between the shoulder blades. */
function foldedHood(b: Builder) {
  const folds = [
    [0.097, 0.087, 0.46, 0.012, 0x8a8a8a],
    [0.158, 0.147, 0.472, 0.022, 0xf2f2f2],
    [0.206, 0.187, 0.438, 0.008, 0xe0e0e0],
    [0.207, 0.224, 0.366, -0.054, 0xbebebe],
    [0.155, 0.212, 0.324, -0.094, 0xaaaaaa],
  ];
  const points: number[] = [],
    colors: number[] = [],
    faces: number[] = [];
  const sides = 14;
  for (let i = 0; i < folds.length; i++) {
    const [width, depth, height, backRise, color] = folds[i];
    const tint = new THREE.Color(color);
    for (let j = 0; j < sides; j++) {
      const a = (j * 2 * Math.PI) / sides,
        front = Math.cos(a);
      const v = i * sides + j,
        next = i * sides + ((j + 1) % sides);
      points.push(
        width * Math.sin(a),
        height - backRise * front - 0.044 * Math.max(0, front) ** 4,
        depth * front - 0.018,
      );
      colors.push(tint.r, tint.g, tint.b);
      if (i + 1 < folds.length) faces.push(v, v + sides, next, next, v + sides, next + sides);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  b.custom(g, null, 0, 0, 0);
}

export function wardrobeGeometry(part: WardrobePart) {
  const b = new Builder();
  switch (part) {
    case 'hoodie':
      b.lathe(
        [
          [0.2, -0.041],
          [0.237, -0.018],
          [0.236, 0.19],
          [0.247, 0.34],
          [0.2, 0.423],
          [0.1, 0.47],
        ],
        WHITE,
        0,
        0,
        0,
        BODY,
      );
      b.lathe(
        [
          [0.191, -0.103],
          [0.2, -0.041],
        ],
        0xc1c1c1,
        0,
        0,
        0,
        BODY,
      );
      foldedHood(b);
      for (const side of [-1, 1]) {
        ribbon(
          b,
          [
            [side * 0.061, 0.265, 0.188],
            [side * 0.046, 0.339, 0.19],
            [side * 0.052, 0.396, 0.155],
          ],
          0.016,
          0xf7ead2,
        );
        b.box(0.021, 0.066, 0.014, 0xb9b9b9, side * 0.112, 0.055, 0.165, { ry: side * 0.4, rz: side * 0.55 });
      }
      b.panel(0.246, 0.105, 1.3, 0xd6d6d6, 0, 0.012, 0, { seg: 6, sz: 0.76 });
      break;
    case 'knit': {
      // Adjacent courses meet on one profile. Broad stripes stay legible from across the street.
      const courses: [number, number, number][] = [
        [-0.075, 0.201, 0x34475c],
        [-0.033, 0.207, WHITE],
        [0.06, 0.21, 0x41596b],
        [0.122, 0.214, WHITE],
        [0.208, 0.218, 0x41596b],
        [0.269, 0.227, WHITE],
        [0.345, 0.225, 0x41596b],
        [0.391, 0.209, WHITE],
        [0.444, 0.168, WHITE],
        [0.489, 0.081, WHITE],
      ];
      for (let i = 0; i < courses.length - 1; i++) {
        const [y, r, color] = courses[i],
          [nextY, nextR] = courses[i + 1];
        b.lathe(
          [
            [r, y],
            [nextR, nextY],
          ],
          color,
          0,
          0,
          0,
          BODY,
        );
      }
      break;
    }
    case 'overshirt':
      b.lathe(
        [
          [0.231, -0.147],
          [0.235, -0.071],
          [0.211, 0.163],
          [0.235, 0.342],
          [0.203, 0.41],
          [0.101, 0.482],
        ],
        WHITE,
        0,
        0,
        0,
        BODY,
      );
      for (const side of [-1, 1]) {
        b.box(0.084, 0.067, 0.019, 0xd3d3d3, side * 0.111, 0.239, 0.143, { ry: side * 0.45 });
        b.box(0.091, 0.021, 0.023, 0xececec, side * 0.111, 0.294, 0.145, { ry: side * 0.45 });
      }
      break;
    case 'securityTrim': {
      b.cyl(0.231, 0.228, 0.055, 0x343b32, 0, -0.055, 0, { seg: 12, sz: 0.79 });
      b.box(0.078, 0.045, 0.019, 0xc4aa6c, 0, -0.047, 0.179, { r: 0.006 });
      for (const side of [-1, 1])
        b.box(0.08, 0.024, 0.108, 0x3b4735, side * 0.173, 0.393, -0.01, { rz: -side * 0.13 });
      b.box(0.077, 0.038, 0.014, 0xdac788, -0.096, 0.326, 0.15, { ry: -0.4 });
      b.box(0.075, 0.11, 0.045, 0x37413d, 0.116, 0.257, 0.144, { ry: 0.5, r: 0.008 });
      b.box(0.013, 0.052, 0.012, 0x37413d, 0.13, 0.361, 0.145);
      break;
    }
    case 'shirtfront': {
      const rows = [
        [-0.135, 0.058, 0.173],
        [-0.048, 0.056, 0.178],
        [0.16, 0.045, 0.161],
        [0.32, 0.039, 0.18],
        [0.396, 0.06, 0.162],
        [0.45, 0.069, 0.117],
      ];
      const points: number[] = [],
        faces: number[] = [];
      for (const [y, width, z] of rows) {
        const v = points.length / 3;
        points.push(-width, y, z - 0.004, 0, y, z + 0.004, width, y, z - 0.004);
        if (v) faces.push(v - 3, v - 2, v, v, v - 2, v + 1, v - 2, v - 1, v + 1, v + 1, v - 1, v + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
      g.setIndex(faces);
      g.computeVertexNormals();
      b.custom(g, WHITE, 0, 0, 0);
      break;
    }
    case 'satchel':
      ribbon(
        b,
        [
          [0.148, 0.128, 0.2],
          [0.133, 0.166, 0.178],
          [0.1, 0.205, 0.17],
          [-0.021, 0.304, 0.185],
          [-0.132, 0.424, 0.105],
          [-0.137, 0.452, 0.018],
          [-0.132, 0.427, -0.103],
          [-0.017, 0.31, -0.185],
          [0.113, 0.176, -0.166],
          [0.215, 0.146, -0.106],
          [0.274, 0.122, -0.045],
        ],
        0.048,
        0xb7aa96,
      );
      b.push(0.183, 0.01, 0.063, -2.24);
      b.box(0.325, 0.216, 0.115, WHITE, 0, -0.095, -0.03, { r: 0.026 });
      b.box(0.329, 0.118, 0.028, 0xe0d0ae, 0, 0.009, -0.095, { r: 0.012 });
      b.box(0.039, 0.044, 0.016, 0x746455, 0, 0.002, -0.117);
      b.pop();
      break;
    case 'beret':
      b.cyl(.245,.24,.048,0x34342f,0,.085,-.009,{seg:14,sz:.96});
      b.sphere(.278,0x864745,.039,.171,-.02,{sy:.38,sz:.89,rz:-.12,seg:16,rings:7});
      b.sphere(.036,0xe2bd6c,-.075,.164,.214,{sx:.77,sy:1.13,sz:.25,seg:9,rings:6});
      break;
    case 'beanie':
      b.lathe(
        [
          [0.252, 0.026],
          [0.267, 0.075],
          [0.259, 0.17],
          [0.224, 0.249],
          [0.158, 0.31],
          [0.069, 0.337],
          [0, 0.331],
        ],
        WHITE,
        0,
        0,
        -0.014,
        { seg: 14, rx: -0.06 },
      );
      b.lathe(
        [
          [0.251, 0.024],
          [0.278, 0.038],
          [0.28, 0.109],
          [0.26, 0.128],
        ],
        0xbbbbbb,
        0,
        0,
        -0.014,
        { seg: 14, rx: -0.06 },
      );
      b.box(0.064, 0.052, 0.014, 0xf8e5bd, -0.101, 0.06, 0.253, { ry: -0.38 });
      break;
    case 'headscarf':
      b.dome(0.266, WHITE, 0, 0.014, -0.01, 1.57, { seg: 12, sz: 1.02, sy: 1.04, rx: -0.36 });
      b.lathe(
        [
          [0.253, 0.018],
          [0.267, 0.032],
          [0.267, 0.067],
          [0.252, 0.083],
        ],
        0xc4c4c4,
        0,
        0,
        -0.007,
        { seg: 12, rx: -0.36 },
      );
      b.sphere(0.072, 0xd2d2d2, -0.145, -0.004, -0.204, { seg: 7, rings: 4 });
      b.fin(
        [
          [-0.035, 0.025],
          [0.036, 0.032],
          [0.058, -0.105],
          [0.018, -0.17],
          [-0.013, -0.11],
        ],
        0.024,
        WHITE,
        -0.158,
        -0.007,
        -0.221,
        { rx: 0.25, rz: -0.45 },
      );
      b.fin(
        [
          [-0.028, 0.017],
          [0.035, 0.026],
          [0.044, -0.105],
          [-0.034, -0.14],
        ],
        0.024,
        0xc2c2c2,
        -0.141,
        -0.012,
        -0.232,
        { rx: 0.15, rz: 0.45 },
      );
      break;
    case 'visor':
      b.lathe(
        [
          [0.247, 0.07],
          [0.257, 0.083],
          [0.245, 0.139],
          [0.233, 0.151],
        ],
        WHITE,
        0,
        0,
        -0.006,
        { seg: 14, rx: -0.1 },
      );
      b.slab(
        [
          [-0.222, 0.11],
          [-0.215, 0.234],
          [-0.145, 0.303],
          [-0.046, 0.335],
          [0.076, 0.331],
          [0.165, 0.297],
          [0.219, 0.23],
          [0.223, 0.108],
          [0.12, 0.18],
          [0, 0.22],
          [-0.12, 0.18],
        ],
        0.021,
        0xe1e1e1,
        0,
        0.11,
        0,
        { rx: -0.03 },
      );
      break;
    case 'cook':
      b.lathe(
        [
          [0.208, -0.079],
          [0.215, 0.07],
          [0.214, 0.211],
          [0.234, 0.335],
          [0.201, 0.422],
          [0.085, 0.49],
        ],
        WHITE,
        0,
        0,
        0,
        BODY,
      );
      b.lathe(
        [
          [0.122, 0.435],
          [0.117, 0.475],
          [0.09, 0.504],
        ],
        0xb44d37,
        0,
        0,
        0,
        { seg: 10, sz: 0.91 },
      );
      b.fin(
        [
          [-0.03, 0.43],
          [0.027, 0.442],
          [0.057, 0.348],
          [-0.006, 0.37],
        ],
        0.022,
        0xb44d37,
        0,
        0,
        0.131,
      );
      for (const side of [-1, 1])
        for (const y of [0.229, 0.316, 0.388]) {
          b.sphere(0.019, 0x4b4542, side * 0.078, y, y > 0.36 ? 0.147 : 0.162, { seg: 5, rings: 3, sz: 0.57 });
        }
      break;
    case 'waistApron':
      b.panel(0.232, 0.238, 3.28, WHITE, 0, -0.156, 0, { seg: 10, sz: 0.81 });
      b.cyl(0.228, 0.229, 0.043, 0xacaaa2, 0, 0.084, 0, { seg: 12, sz: 0.81 });
      b.box(0.101, 0.097, 0.019, 0xd1c9b8, 0.097, -0.067, 0.174, { ry: 0.34 });
      b.box(0.041, 0.123, 0.028, 0xf7e5bf, -0.195, -0.012, 0.092, { rz: 0.22 });
      break;
    case 'tabard':
      for (const turn of [0, Math.PI]) {
        b.push(0, 0, 0, turn);
        b.panel(0.235, 0.365, 1.94, WHITE, 0, -0.122, 0, { seg: 8, sz: 0.8 });
        for (const side of [-1, 1]) {
          ribbon(
            b,
            [
              [side * 0.108, 0.242, 0.167],
              [side * 0.114, 0.33, 0.165],
              [side * 0.121, 0.427, 0.093],
              [side * 0.119, 0.45, -0.009],
            ],
            0.069,
            WHITE,
          );
        }
        b.pop();
      }
      b.panel(0.238, 0.056, 2.04, 0xeeeecc, 0, 0.158, 0, { seg: 8, sz: 0.8 });
      b.box(0.119, 0.1, 0.046, 0x31474e, 0.144, -0.042, 0.149, { ry: 0.5 });
      b.box(0.061, 0.08, 0.029, 0xeee2bf, 0.137, 0.032, 0.169, { ry: 0.5, rz: -0.1 });
      break;
  }
  return b.geometry();
}

/** A baker's cloth toque with broad gathered folds above the band. */
export function toque(b: Builder) {
  const rings = [
    [0.22, 0.129, 0],
    [0.232, 0.239, 0],
    [0.26, 0.267, 0.01],
    [0.252, 0.404, 0.033],
    [0.221, 0.432, 0.029],
    [0.087, 0.44, 0.006],
    [0, 0.435, 0],
  ];
  const positions: number[] = [],
    faces: number[] = [];
  const sides = 24;
  for (let row = 0; row < rings.length; row++) {
    const [radius, y, fold] = rings[row];
    for (let j = 0; j < sides; j++) {
      const angle = (j * Math.PI * 2) / sides,
        pleat = j % 2 ? 0 : 1,
        r = radius + fold * pleat;
      positions.push(r * Math.sin(angle), y + fold * pleat * 0.18, r * Math.cos(angle) - 0.012);
      if (row < rings.length - 1) {
        const a = row * sides + j,
          n = row * sides + ((j + 1) % sides);
        faces.push(a, n, a + sides, n, n + sides, a + sides);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  b.custom(geo, WHITE, 0, 0, 0);
  b.lathe(
    [
      [0.223, 0.126],
      [0.239, 0.141],
      [0.241, 0.225],
      [0.233, 0.243],
    ],
    0xe4e0d6,
    0,
    0,
    -0.012,
    { seg: 16 },
  );
}
