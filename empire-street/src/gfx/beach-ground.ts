import * as THREE from 'three';
import {
  BEACH_ACCESSES,
  SHORE,
  beachRampLights,
  westShape,
  eastShape,
  beachRampY as surfaceY,
  beachRampPoint as point,
  type BeachSection as Section,
} from '../world/beach';
import { Builder, MAT } from './builder';
import { grasses } from './garden-planting';
import { NightBuilder } from './night';

type Point = [number, number, number];

export const dryBeach = { left: SHORE.left - 17, right: SHORE.right + 8, waterJoin: -21.8 };
const sand = 0xefdab0;
const west = BEACH_ACCESSES[0],
  east = BEACH_ACCESSES[2];
const stone = [0xbdb5a2, 0xd6c7ab, 0xc9baa2, 0xd5cbb8, 0xc4bba6, 0xd3c3a8];
const wood = [0xb18f69, 0xc1a17c, 0xb89873, 0xb99b77, 0xc8aa83, 0xbca183, 0xb89571];

export function beachGround(alleyBack: number, alleyFront: number) {
  const vertices: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const tint = new THREE.Color(),
    detail = new Builder();
  function face(points: Point[], hex: number) {
    const start = vertices.length / 3;
    tint.setHex(hex);
    for (const p of points) {
      vertices.push(...p);
      colors.push(tint.r, tint.g, tint.b);
    }
    const triangles =
      points.length === 4
        ? [
            [0, 1, 2],
            [0, 2, 3],
          ]
        : THREE.ShapeUtils.triangulateShape(
            points.map(([x, , z]) => new THREE.Vector2(x, z)),
            [],
          );
    for (const [a, b, c] of triangles) {
      const cross =
        (points[b][0] - points[a][0]) * (points[c][2] - points[a][2]) -
        (points[b][2] - points[a][2]) * (points[c][0] - points[a][0]);
      if (cross < 0) indices.push(start + a, start + b, start + c);
      else indices.push(start + a, start + c, start + b);
    }
  }
  function course(
    shape: Section[],
    x: number,
    u0: number,
    u1: number,
    d0: number,
    d1: number,
    color: number,
    lift = 0,
  ) {
    face(
      [
        point(shape, x, u0, d0, lift),
        point(shape, x, u1, d0, lift),
        point(shape, x, u1, d1, lift),
        point(shape, x, u0, d1, lift),
      ],
      color,
    );
  }

  // A continuous sand shelf with a shaped inland edge. Its offshore edge shares
  // the surf mesh's position, normal and sand colour.
  const outline: [number, number][] = [
    [SHORE.left, dryBeach.waterJoin],
    [SHORE.right, dryBeach.waterJoin],
    [302.5, -21.24],
    [304.6, -20.4],
    [306.5, -19.0],
    [306.9, -17.15],
    [305.8, -14.6],
    [303.4, -13.0],
    [300.16, -11.86],
    [293.4, -11.65],
    [288.5, -11.85],
    [280, -11.83],
    [269, -12.1],
    [257, -11.77],
    [247, -11.7],
    [240.2, -11.7],
    [237.1, -12.0],
    [234.45, -12.8],
    [233.4, -14.05],
    [233.8, -17.45],
    [236, -18.95],
    [239.15, -20.29],
    [242.0, -21.35],
  ];
  face(
    outline.map(([x, z]) => [x, -0.096, z]),
    sand,
  );

  // The service road meets laid stone on the west and a clipped gravel apron on the east.
  const throat = west.x - 5.65;
  function roadSection(x0: number, front0: number, back0: number, x1: number, front1: number, back1: number) {
    face(
      [
        [x0, front0, alleyFront],
        [x1, front1, alleyFront],
        [x1, back1, alleyBack],
        [x0, back0, alleyBack],
      ],
      0x6a7080,
    );
  }
  // Reach the apron height before the sand shelf begins. No part of the shelf
  // can poke through the asphalt as it rises from the adjoining street.
  roadSection(dryBeach.left, -0.12, -0.12, dryBeach.left + 2.2, -0.069, -0.069);
  roadSection(dryBeach.left + 2.2, -0.069, -0.069, throat, surfaceY(-alleyFront), surfaceY(-alleyBack));
  const eastThroat = SHORE.right + 3.9;
  roadSection(eastThroat, -0.068, -0.068, dryBeach.right - 0.65, -0.068, -0.068);
  roadSection(dryBeach.right - 0.65, -0.068, -0.068, dryBeach.right, -0.12, -0.12);
  face(
    [
      [eastThroat, -0.068, alleyFront],
      [eastThroat, -0.068, alleyBack],
      [eastThroat - 1.8, -0.073, -19.15],
      [eastThroat - 3.0, -0.075, -18.6],
      [eastThroat - 3.45, -0.075, -17.35],
      [eastThroat - 3.21, -0.075, -15.45],
      [eastThroat - 2.1, -0.074, -14.12],
    ],
    0xc1af90,
  );
  for (let i = 0; i < 7; i++)
    detail.box(
      0.32,
      0.033,
      0.72,
      i % 3 === 0 ? 0xb4a997 : 0xc9bc9f,
      eastThroat - 0.1,
      -0.061,
      alleyBack + 0.43 + i * 0.76,
    );

  function bed(shape: Section[], x: number, color: number) {
    for (let i = 1; i < shape.length; i++) {
      // A subdivided bed follows the curved nose between the individual boards or pavers.
      for (let j = 0; j < 10; j++)
        course(shape, x, j / 10, (j + 1) / 10, shape[i - 1][0], shape[i][0], color, -0.018);
    }
  }
  bed(westShape, west.x, 0x938775);
  bed(eastShape, east.x, 0x87694e);

  // The west throat opens into a fan of staggered limestone courses. Tight joints,
  // stone margins and a transverse grated drain make the asphalt joint legible.
  let row = 0;
  for (let s = 1; s < westShape.length; s++) {
    const a = westShape[s - 1][0],
      b = westShape[s][0],
      rows = Math.max(1, Math.round((b - a) / 0.59));
    for (let i = 0; i < rows; i++, row++) {
      const d0 = a + ((b - a) * i) / rows + 0.014,
        d1 = a + ((b - a) * (i + 1)) / rows - 0.014,
        mid = (d0 + d1) / 2;
      const span = point(westShape, west.x, 1, mid)[0] - point(westShape, west.x, 0, mid)[0];
      const rim = 0.24 / span,
        gap = 0.017 / span;
      const n = Math.max(2, Math.round((span - 0.48) / 0.94)),
        shift = (row % 2) * 0.5;
      for (let j = 0; j < n + (shift ? 1 : 0); j++) {
        const u0 = rim + (Math.max(0, j - shift) / n) * (1 - 2 * rim) + gap;
        const u1 = rim + (Math.min(n, j + 1 - shift) / n) * (1 - 2 * rim) - gap;
        course(westShape, west.x, u0, u1, d0, d1, stone[(row * 5 + j * 3 + ((row * j) % 5)) % stone.length]);
      }
      const curb = row % 4 === 0 ? 0xb8a68d : 0xd2c2a7;
      course(westShape, west.x, 0, rim - gap, d0, d1, curb);
      course(westShape, west.x, 1 - rim + gap, 1, d0, d1, curb);
    }
  }

  for (let i = 0; i < 6; i++) {
    const d0 = -alleyFront + i * 0.89 + 0.045,
      d1 = d0 + 0.81;
    const drain = (xa: number, xb: number, a: number, b: number, color: number, lift: number) =>
      face(
        [
          [xa, surfaceY(a) + lift, -a],
          [xb, surfaceY(a) + lift, -a],
          [xb, surfaceY(b) + lift, -b],
          [xa, surfaceY(b) + lift, -b],
        ],
        color,
      );
    drain(throat + 0.02, throat + 0.24, d0, d1, 0x536164, 0.012);
    for (let j = 0; j < 4; j++)
      drain(throat + 0.05, throat + 0.21, d0 + 0.065 + j * 0.195, d0 + 0.105 + j * 0.195, 0x303d3e, 0.017);
  }

  // The eastern plaza has a timber beach ramp. Transverse planks follow the bend
  // and two narrower side boards finish the edges down to the sand.
  row = 0;
  for (let s = 1; s < eastShape.length; s++) {
    const a = eastShape[s - 1][0],
      b = eastShape[s][0],
      rows = Math.max(1, Math.round((b - a) / 0.355));
    for (let i = 0; i < rows; i++, row++) {
      const d0 = a + ((b - a) * i) / rows + 0.014,
        d1 = a + ((b - a) * (i + 1)) / rows - 0.014;
      const joint = [0.46, 0.6, 0.38, 0.53][Math.floor(row / 3) % 4];
      course(eastShape, east.x, 0.035, joint - 0.003, d0, d1, wood[(row * 3) % wood.length]);
      course(eastShape, east.x, joint + 0.003, 0.965, d0, d1, wood[(row * 3 + 2) % wood.length]);
      if (row % 3 === 0)
        for (const u of [0.07, 0.931]) {
          const [x, y, z] = point(eastShape, east.x, u, (d0 + d1) / 2);
          detail.cyl(0.039, 0.039, 0.008, 0x756350, x, y + 0.004, z, { seg: 6 });
        }
    }
    const lengths = Math.max(1, Math.round((b - a) / 2));
    for (let i = 0; i < lengths; i++) {
      const d0 = a + ((b - a) * i) / lengths + 0.018,
        d1 = a + ((b - a) * (i + 1)) / lengths - 0.018;
      for (const u of [0, 0.969]) course(eastShape, east.x, u, u + 0.031, d0, d1, 0x977251, 0.015);
    }
  }

  // Setts turn around the planted sand shoulder beside the alley. The mouth stays flush.
  const vergeLine = [
    [230.4, -19.0],
    [234.0, -19.0],
    [235.4, -19.16],
    [236.77, -19.6],
    [238.38, -20.4],
    [239.88, -20.92],
  ];
  for (let i = 1; i < vergeLine.length; i++) {
    const [x0, z0] = vergeLine[i - 1],
      [x1, z1] = vergeLine[i],
      dx = x1 - x0,
      dz = z1 - z0;
    const length = Math.hypot(dx, dz),
      n = Math.ceil(length / 0.86);
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n;
      detail.box(
        length / n - 0.037,
        0.114,
        0.19,
        (i + j) % 3 === 0 ? 0xaf9e84 : 0xc1b297,
        x0 + t * dx,
        -0.154,
        z0 + t * dz,
        { ry: Math.atan2(-dz, dx) },
      );
    }
  }
  const lenses = new NightBuilder();
  for (const { x, z } of beachRampLights) {
    detail.cyl(0.165, 0.18, 0.09, 0x536d68, x, -0.093, z, { seg: 8 });
    detail.cyl(0.132, 0.151, 0.52, 0x94734f, x, -0.004, z, { seg: 8 });
    detail.cyl(0.12, 0.13, 0.12, 0xf3daa6, x, 0.516, z, { seg: 8 });
    detail.cyl(0.148, 0.153, 0.06, 0x40766f, x, 0.636, z, { seg: 8 });
    lenses.tube(x, 0.57, z, 0.21, 0.08, 0.21, 0xffd292);
  }
  // Low dune planting belongs to the verge and leaves both entries and the rear alley clear.
  for (const [x, z, rot, size] of [
    [234.95, -19.75, 0.2, 0.95],
    [237.12, -20.18, -0.17, 0.84],
    [238.12, -12.73, 0.13, 0.88],
    [248.17, -16.5, -0.37, 1.0],
    [285.05, -15.1, -0.3, 0.88],
    [292.75, -17.15, 0.45, 1.04],
    [301.85, -19.7, 0.2, 0.76],
  ]) {
    detail.push(x, -0.088, z, rot, size);
    detail.slab(
      [
        [-0.95, -0.22],
        [-0.5, -0.47],
        [0.31, -0.43],
        [0.92, -0.12],
        [0.8, 0.21],
        [0.21, 0.39],
        [-0.62, 0.31],
      ],
      0.064,
      0xd4bd8c,
      0,
      -0.005,
      0,
    );
    grasses(detail, -0.28, 0.02, Math.round(x));
    detail.push(0.3, 0.016, -0.06, 0.3, 0.75);
    grasses(detail, 0, 0, Math.round(x) + 4);
    detail.pop();
    for (const [dx, dz, r] of [
      [-0.71, 0.1, 0.17],
      [0.52, 0.17, 0.23],
      [0.77, 0.02, 0.13],
    ])
      detail.sphere(r, dx < 0 ? 0xa79985 : 0xc2ad90, dx, 0.075, dz, { sy: 0.56, sz: 0.76, seg: 7, rings: 4 });
    detail.pop();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, MAT.solid);
  mesh.name = 'Beach approaches and alley shoulders';
  mesh.receiveShadow = true;
  const verge = detail.mesh();
  verge.name = 'Coastal grasses and kerbstones';
  mesh.add(verge, lenses.build());
  return mesh;
}
