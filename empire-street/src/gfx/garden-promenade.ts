import * as THREE from 'three';
import { Builder } from './builder';
import { signMesh } from './labels';
import { bench, floweringTree, tree } from './models';
import { NightBuilder } from './night';
import { flowerDrift, grasses } from './garden-planting';
import type { AABB } from '../world/nav';

export const FLOWERS = 8.8,
  PICNIC = 23,
  MUSIC = 56,
  HERBS = 75;
const wood = 0x966148,
  paleWood = 0xcd9c6a,
  cream = 0xffe9bf,
  leaf = 0x568164;
const sage = 0x558e80,
  rose = 0xd97873,
  amber = 0xe8ad50,
  ink = 0x3a5654;
const flowerColors = [0xf4ba55, 0xe68e9c, 0xc783a9, 0xffdfad, 0xbc8366];
const trees = [
  [-16, 36.8, 1.15],
  [-6.1, 39.7, 0.95],
  [2.5, 34.4, 0.83],
  [15.5, 39, 1.1],
  [29.6, 36, 1.08],
  [45.8, 39, 0.97],
  [50, 34.5, 0.9],
  [64.3, 38.6, 1.02],
  [82, 39.5, 1.1],
  [87.5, 33.8, 0.88],
];
export const picnicBench = { x: PICNIC - 0.55, z: 38.45, label: 'Sit at the picnic' };
export const musicBench = { x: MUSIC + 0.35, z: 38.8, label: 'Listen to the music' };

function footprint(x: number, z: number, width: number, depth: number): AABB {
  return { x0: x - width / 2, x1: x + width / 2, z0: z - depth / 2, z1: z + depth / 2 };
}
export const lawnObstacles = [
  ...trees.map(([x, z]) => footprint(x, z, 0.42, 0.42)),
  footprint(FLOWERS, 35.55, 3.7, 0.82),
  footprint(-10.55, 37.3, 0.27, 0.27),
  footprint(-8.15, 36.7, 0.5, 1.6),
  footprint(FLOWERS + 2.55, 35.5, 0.95, 0.86),
  footprint(FLOWERS - 3.95, 38.1, 1.6, 0.5),
  footprint(MUSIC - 1.65, 35.6, 0.54, 0.45),
  footprint(MUSIC + 1.7, 34.55, 0.14, 0.14),
  footprint(MUSIC - 1.7, 34.55, 0.14, 0.14),
  footprint(HERBS - 2.2, 36.25, 2.9, 1.28),
  footprint(HERBS + 2.0, 36.25, 2.9, 1.28),
  footprint(HERBS, 39.15, 3.1, 0.73),
  ...[musicBench, picnicBench].map((s) => footprint(s.x, s.z, 1.63, 0.48)),
];

export function walkZ(x: number) {
  return 32.0 + 0.78 * Math.sin((x - 2) * 0.145) + 0.26 * Math.sin(x * 0.37);
}

// A single ribbon per reach gives the winding paths a continuous surface with no overlapping joints.
function path(b: Builder, points: [number, number][], radius: number, color: number, y: number) {
  const left: [number, number][] = [],
    right: [number, number][] = [];
  points.forEach(([x, z], i) => {
    const a = points[Math.max(0, i - 1)],
      c = points[Math.min(points.length - 1, i + 1)];
    const dx = c[0] - a[0],
      dz = c[1] - a[1],
      k = radius / Math.hypot(dx, dz);
    left.push([x - dz * k, z + dx * k]);
    right.push([x + dz * k, z - dx * k]);
  });
  b.slab([...left, ...right.reverse()], 0.027, color, 0, y, 0);
}

function oval(b: Builder, x: number, z: number, w: number, d: number, color: number, y = -0.111) {
  b.cyl(1, 1, 0.045, color, x, y, z, { sx: w / 2, sz: d / 2, seg: 28 });
}

// Low-poly sprays are also used for the florist's buckets, cut stems and the hand-held bouquet.
function blossoms(b: Builder, x: number, y: number, z: number, color: number, size: number) {
  b.push(x, y, z, 0, size);
  for (let i = 0; i < 4; i++) {
    const angle = i * 2.4,
      dx = 0.11 * Math.sin(angle),
      dz = 0.1 * Math.cos(angle);
    const h = 0.26 + 0.055 * (i % 3);
    b.cyl(0.013, 0.014, h, leaf, dx * 0.7, 0, dz * 0.7, { seg: 4, rz: -dx * 0.9 });
    b.sphere(0.09, color, dx, h, dz, { seg: 5, rings: 3, sy: 0.72 });
    b.sphere(0.038, 0xffda7f, dx, h + 0.045, dz, { seg: 5, rings: 3 });
  }
  b.pop();
}

export function bouquet(b: Builder) {
  b.cyl(0.119, 0.038, 0.22, 0xe3b079, 0, -0.09, 0, { seg: 8 });
  b.cyl(0.071, 0.064, 0.035, sage, 0, -0.02, 0, { seg: 8 });
  blossoms(b, 0, 0.03, 0, rose, 0.96);
  blossoms(b, -0.08, 0.055, -0.045, cream, 0.73);
}

// Build the three planting groups once. Instances are baked into the existing spatial batches.
function gardenPlants() {
  const templates = [0, 1, 2].map((kind) => {
    const b = new Builder();
    if (kind === 2) grasses(b, 0, 0, 17);
    else flowerDrift(b, 0, 0, kind === 1, 41 + kind * 7);
    return b.geometry();
  });
  return (b: Builder, x: number, z: number, kind: number, seed: number) => {
    const size = 0.82 + Math.abs(Math.sin(seed * 4.1)) * 0.33;
    b.custom(templates[kind].clone(), null, x, 0, z, { ry: seed * 1.72, sx: size, sy: size, sz: size });
  };
}

function meadow(
  b: Builder,
  x: number,
  z: number,
  w: number,
  d: number,
  seed: number,
  plant: ReturnType<typeof gardenPlants>,
) {
  const outline: [number, number][] = [];
  for (let i = 0; i < 21; i++) {
    const a = (i * Math.PI * 2) / 21,
      r = 1 + 0.15 * Math.sin(a * 3 + seed);
    outline.push([w * 0.5 * Math.cos(a) * r, d * 0.48 * Math.sin(a) * r + 0.23 * Math.cos(a * 2 + seed)]);
  }
  b.slab(outline, 0.018, 0x8d845f, x, -0.089, z);
  // Repeated plants grow in drifts, with grasses behind and flowers facing the walk.
  for (let i = 0; i < 5; i++) {
    const dx = (i - 2) * w * 0.167,
      dz = Math.sin(i * 0.95 + seed) * d * 0.12;
    plant(b, x + dx, z + dz - 0.18, (seed + i) % 4 === 0 ? 0 : 1, seed * 9 + i);
    if (i % 2 === 0) plant(b, x + dx + 0.16, z + dz + 0.26, 2, seed + i);
  }
}

function parkGrass(scene: THREE.Scene) {
  // Blend the worn grass beside the walks into the existing street turf along all four edges.
  const geo = new THREE.PlaneGeometry(118, 21, 59, 12).rotateX(-Math.PI / 2).translate(35, -0.136, 39.5);
  const color = new THREE.Color(),
    original = new THREE.Color(0x8fd17a);
  const base = new THREE.Color(0x9abb7d),
    shade = new THREE.Color(0x83aa75);
  const pos = geo.getAttribute('position'),
    rgb = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      edge = Math.min(x + 24, 94 - x, z - 29, 50 - z);
    color
      .copy(base)
      .lerp(shade, 0.5 + 0.25 * Math.sin(x * 0.83 + z * 0.32) + 0.22 * Math.cos(z * 1.61 - x * 0.28));
    color.lerp(original, 1 - THREE.MathUtils.smoothstep(edge, 0, 2.7));
    rgb.push(color.r, color.g, color.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  const turf = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  turf.name = 'Maple walking lawns';
  turf.receiveShadow = true;
  scene.add(turf);
}

function pavedEdge(b: Builder, x: number, z: number, w: number, d: number) {
  // Short brick courses and a radial border sink the terrace into the lawn.
  const colors = [0xcaa481, 0xd1ae89, 0xbe9b7b];
  for (let i = 0; i < 34; i++) {
    const a = (i * Math.PI * 2) / 34,
      dx = w * 0.48 * Math.cos(a),
      dz = d * 0.47 * Math.sin(a);
    const tangent = Math.atan2(d * Math.cos(a), -w * Math.sin(a));
    b.box(0.31, 0.026, 0.105, colors[i % 3], x + dx, -0.029, z + dz, { ry: -tangent });
  }
  for (let row = -2; row <= 2; row++)
    for (let col = -4; col <= 4; col++) {
      const dx = (col + (row % 2) * 0.3) * 0.72,
        dz = row * 0.55;
      if ((dx / (w * 0.42)) ** 2 + (dz / (d * 0.4)) ** 2 > 1 || (col + row) % 3) continue;
      b.box(0.32, 0.014, 0.13, colors[Math.abs(row + col) % 3], x + dx, -0.035, z + dz);
    }
}

function flowerStall(b: Builder, lights: NightBuilder, scene: THREE.Scene) {
  const x = FLOWERS;
  oval(b, x - 0.15, 35.9, 8.1, 4.65, 0xd6baa0, -0.085);
  pavedEdge(b, x - 0.15, 35.9, 8.1, 4.65);
  b.push(x, 0, 35.55);
  // The deep canvas covers the stock behind the counter. Both people remain visible at the open end.
  for (const side of [-1, 1]) {
    b.box(0.095, 2.17, 0.095, wood, side * 1.74, 0, -0.63);
    b.box(0.11, 0.86, 0.75, sage, side * 1.56, 0, 0);
    b.torus(0.25, 0.045, ink, side * 1.56, 0.25, 0.2, { ry: Math.PI / 2 });
    b.box(0.63, 0.07, 0.12, wood, side * 1.72, 0.59, 0.2);
  }
  b.box(3.65, 0.1, 0.85, paleWood, 0, 0.84, 0);
  b.box(3.35, 0.52, 0.065, sage, 0, 0.22, 0.37);
  for (let i = 0; i < 9; i++) {
    const xx = (i - 4) * 0.45,
      dye = i % 2 ? 0xf5e6c7 : 0x76a89a;
    b.box(0.45, 0.07, 1.36, dye, xx, 2.03, -0.83, { rx: 0.12 });
    b.fin(
      [
        [-0.225, 0],
        [0.225, 0],
        [0.225, -0.13],
        [0.13, -0.21],
        [-0.13, -0.21],
        [-0.225, -0.13],
      ],
      0.042,
      dye,
      xx,
      1.985,
      -0.161,
    );
  }
  for (const [i, xx] of [-1.47, -0.92, 1.07, 1.54].entries()) {
    b.cyl(0.185, 0.12, 0.27, i % 2 ? 0xd4ab85 : 0x839e9a, xx, 0.94, -0.025, { seg: 9 });
    blossoms(b, xx, 1.12, -0.025, flowerColors[i], 1.26);
  }
  b.box(0.49, 0.06, 0.32, cream, -0.45, 0.94, 0.18, { ry: 0.16 });
  b.pop();
  // A separate bucket stand and low crates step down into the planting.
  for (const [i, dx] of [2.13, 2.59, 2.75].entries()) {
    const zz = 35.38 + i * 0.24;
    b.cyl(0.23, 0.14, 0.36, i % 2 ? sage : 0xb67e5d, x + dx, 0, zz, { seg: 9 });
    blossoms(b, x + dx, 0.26, zz, flowerColors[(i + 1) % 5], 1.55);
  }
  b.box(1.5, 0.37, 0.07, cream, x - 0.64, 0.34, 36.004);
  const sign = signMesh('CUT FLOWERS', '#f2d7a4', '#385b50', 1.44, 0.32);
  sign.position.set(x - 0.64, 0.53, 36.046);
  scene.add(sign);
  bench(b.push(x - 3.95, 0, 38.1, Math.PI));
  b.pop();
  lights.fixture(x, 1.88, 35.51, 0.31, 0xffdd94, 3.1, 0.5);
}

function picnicGround(b: Builder) {
  const x = PICNIC;
  oval(b, x, 36.4, 9.1, 5.5, 0x98ac77);
  b.push(x - 0.55, 0, 36.25, -0.095);
  b.box(3.6, 0.027, 2.38, 0xf0ce98, 0, -0.037, 0);
  const stripe = 0xce7563;
  for (const dx of [-1.6, -1.42, -0.55, 0.55, 1.42, 1.6]) b.box(0.085, 0.008, 2.36, stripe, dx, -0.009, 0);
  for (const dz of [-0.99, -0.83, 0, 0.83, 0.99]) b.box(3.57, 0.008, 0.079, stripe, 0, 0.001, dz);
  for (let i = 0; i < 12; i++)
    for (const side of [-1, 1]) b.box(0.024, 0.012, 0.095, cream, (i - 5.5) * 0.3, -0.035, side * 1.22);
  b.box(0.65, 0.31, 0.4, 0xb88552, -1.14, 0.01, -0.18, { r: 0.06 });
  for (let i = 0; i < 3; i++) b.box(0.66, 0.025, 0.408, 0xedb882, -1.14, 0.07 + i * 0.095, -0.18);
  b.torus(0.19, 0.028, wood, -1.14, 0.34, -0.18, { sx: 1.3, seg: 12 });
  for (const [dx, dz] of [
    [-0.45, -0.12],
    [0.53, 0.37],
  ]) {
    b.cyl(0.25, 0.23, 0.035, cream, dx, 0.022, dz, { seg: 12 });
    b.slab(
      [
        [-0.13, -0.09],
        [0.14, -0.09],
        [-0.13, 0.13],
      ],
      0.067,
      0xd6a05b,
      dx,
      0.06,
      dz,
    );
  }
  b.cyl(0.09, 0.09, 0.32, sage, 0.01, 0.01, -0.58, { seg: 8 });
  b.cyl(0.095, 0.093, 0.062, cream, 0.01, 0.32, -0.58, { seg: 8 });
  b.pop();
  // A canvas stroller parked beside the family, with its handle towards the blanket.
  b.push(x - 2.92, 0, 35.7, -0.76);
  for (const side of [-1, 1]) {
    for (const zz of [-0.32, 0.3])
      b.cyl(0.128, 0.128, 0.065, ink, side * 0.26, 0.064, zz, { rz: Math.PI / 2, seg: 10 });
    b.box(0.047, 0.59, 0.045, ink, side * 0.24, 0.105, 0, { rx: -0.49 });
    b.box(0.048, 0.91, 0.048, ink, side * 0.24, 0.14, -0.2, { rx: 0.41 });
  }
  b.box(0.54, 0.045, 0.07, wood, 0, 0.988, -0.37);
  b.box(0.47, 0.12, 0.5, rose, 0, 0.39, 0, { r: 0.06 });
  b.box(0.47, 0.37, 0.075, sage, 0, 0.45, -0.14, { rx: 0.19 });
  b.dome(0.32, sage, 0, 0.743, -0.11, Math.PI * 0.51, { sx: 0.86, sz: 1.05, seg: 10, rx: -0.59 });
  b.pop();
  bench(b.push(picnicBench.x, 0, picnicBench.z, Math.PI));
  b.pop();
}

function musicStage(b: Builder, lights: NightBuilder) {
  const x = MUSIC,
    z = 35.4;
  oval(b, x, 36.3, 8.5, 5.7, 0xc5ad8c);
  pavedEdge(b, x, 36.3, 8.5, 5.7);
  b.push(x, 0, z);
  b.box(4.15, 0.18, 2.3, wood, 0, -0.015, 0, { r: 0.13 });
  for (let i = 0; i < 13; i++) b.box(0.306, 0.05, 2.22, i % 3 ? paleWood : 0xbb8959, (i - 6) * 0.315, 0.165, 0);
  b.box(1.55, 0.1, 0.36, paleWood, 0, 0, 1.26);
  b.box(1.56, 0.014, 1.08, 0xb67460, 0, 0.222, 0);
  for (const dz of [-0.4, 0.4]) b.box(1.53, 0.012, 0.035, cream, 0, 0.236, dz);
  b.cyl(0.145, 0.18, 0.07, ink, 0.55, 0.214, 0.26, { seg: 10 });
  b.cyl(0.032, 0.038, 1.02, ink, 0.55, 0.282, 0.26, { seg: 7 });
  b.box(0.31, 0.036, 0.038, ink, 0.43, 1.24, 0.26, { rz: -0.35 });
  b.capsule(0.05, 0.09, 0x414442, 0.27, 1.29, 0.25, { rz: 1.17, seg: 8 });
  for (const side of [-1, 1]) {
    b.box(0.125, 2.54, 0.13, ink, side * 1.7, 0.2, -0.85);
    b.box(0.24, 0.08, 0.23, amber, side * 1.7, 2.72, -0.85);
  }
  // Suspended wire with lamps following the same sag.
  for (let i = 0; i < 8; i++) {
    const a = (i - 4) * 0.425,
      c = a + 0.425;
    const y1 = 2.44 + 0.24 * (a / 1.7) ** 2,
      y2 = 2.44 + 0.24 * (c / 1.7) ** 2;
    b.box(Math.hypot(c - a, y2 - y1), 0.027, 0.027, ink, (a + c) / 2, (y1 + y2) / 2, -0.85, {
      rz: Math.atan2(y2 - y1, c - a),
    });
    if (i % 2 === 0) {
      b.box(0.027, 0.095, 0.027, ink, c, y2 - 0.09, -0.85);
      const lantern = i % 4 ? 0xf2c67f : 0xf0a771;
      b.cyl(0.067, 0.099, 0.045, ink, c, y2 - 0.13, -0.85, { seg: 8 });
      b.sphere(0.134, lantern, c, y2 - 0.235, -0.85, { sy: 1.12, seg: 9 });
      b.cyl(0.083, 0.067, 0.034, wood, c, y2 - 0.379, -0.85, { seg: 8 });
      lights.halo(x + c, y2 - 0.235, z - 0.85, 0.56, 0xffd28d, 1.05);
    }
  }
  // Mesh grille, a tilted-open instrument case and the visible donations inside.
  b.box(0.54, 0.71, 0.42, ink, -1.65, 0.215, 0.2, { r: 0.035 });
  for (const h of [0.42, 0.74])
    b.cyl(0.145, 0.145, 0.042, 0x2d4043, -1.65, h, 0.418, { rx: Math.PI / 2, seg: 12 });
  b.box(0.87, 0.09, 0.4, ink, 0.93, 0.215, 0.59, { r: 0.08 });
  b.box(0.75, 0.02, 0.29, 0xb17669, 0.93, 0.303, 0.59, { r: 0.05 });
  b.box(0.85, 0.3, 0.07, ink, 0.93, 0.292, 0.42, { rx: -0.26, r: 0.04 });
  for (const dx of [-0.17, 0.04, 0.23])
    b.cyl(0.055, 0.055, 0.014, amber, 0.93 + dx, 0.325, 0.59 + dx * 0.19, { seg: 8 });
  b.pop();
  bench(b.push(musicBench.x, 0, musicBench.z, Math.PI));
  b.pop();
  lights.pool(x, 36.5, 3.1, 0xffce93, { y: 0.013, strength: 0.42 });
}

export function guitar(b: Builder) {
  // Local x runs along the fingerboard. The sound hole and strings face the audience.
  b.sphere(0.235, 0xb77643, -0.1, 0, 0, { sx: 0.93, sy: 1.04, sz: 0.39, seg: 12 });
  b.sphere(0.177, 0xd19850, 0.106, 0.026, 0, { sy: 1.05, sz: 0.48, seg: 12 });
  b.sphere(0.195, 0xe9b66c, -0.09, 0.002, 0.041, { sx: 1.04, sy: 1.1, sz: 0.3, seg: 12 });
  b.sphere(0.065, 0x4c3c35, 0.045, 0.016, 0.093, { sz: 0.11, seg: 10 });
  b.box(0.44, 0.07, 0.07, wood, 0.386, -0.011, 0.043);
  b.box(0.105, 0.094, 0.065, paleWood, 0.638, -0.022, 0.045, { r: 0.016 });
  b.box(0.045, 0.1, 0.019, ink, -0.18, -0.035, 0.101);
  for (const y of [-0.016, 0.005, 0.026]) b.box(0.78, 0.006, 0.008, cream, 0.208, y, 0.104);
}

function kitchenGarden(b: Builder) {
  const x = HERBS;
  oval(b, x, 36.8, 9.8, 5.4, 0xc0aa85);
  for (const [j, offset] of [-2.2, 2].entries()) {
    b.box(2.9, 0.29, 1.28, paleWood, x + offset, -0.035, 36.25);
    b.box(2.7, 0.06, 1.08, 0x765d4a, x + offset, 0.22, 36.25);
    for (let i = 0; i < 8; i++) {
      const px = x + offset + ((i % 4) - 1.5) * 0.59,
        zz = 35.98 + Math.floor(i / 4) * 0.53;
      for (const side of [-1, 1])
        b.sphere(0.2, j ? 0x799660 : 0x56836f, px + side * 0.09, 0.39, zz, {
          sx: 0.7,
          sy: 1.1,
          sz: 0.95,
          rz: side * 0.48,
          seg: 6,
          rings: 3,
        });
      if (j && i % 2 === 0) blossoms(b, px, 0.38, zz, amber, 0.77);
    }
    b.box(0.25, 0.16, 0.032, cream, x + offset + 1.05, 0.34, 36.84, { rx: 0.15 });
  }
  b.box(3.1, 0.1, 0.73, paleWood, x, 0.76, 39.15);
  for (const s of [-1, 1]) b.box(0.13, 0.76, 0.56, sage, x + s * 1.34, 0, 39.15);
  for (let i = 0; i < 5; i++)
    b.cyl(0.13, 0.09, 0.21, i % 2 ? rose : 0xb97b54, x + (i - 2) * 0.39, 0.86, 39.15, { seg: 8 });
}

export function wateringCan(b: Builder) {
  b.cyl(0.13, 0.152, 0.23, sage, 0, -0.12, 0, { seg: 10 });
  b.torus(0.135, 0.025, ink, 0, 0.07, -0.075, { ry: Math.PI / 2, seg: 12 });
  b.cyl(0.04, 0.055, 0.29, sage, 0, -0.12, 0.19, { rx: 0.98, seg: 8 });
  b.sphere(0.068, paleWood, 0, 0.045, 0.3, { seg: 6, sy: 0.7 });
}

export function buildPromenade(scene: THREE.Scene) {
  const b = new Builder(),
    lights = new NightBuilder();
  parkGrass(scene);
  const plant = gardenPlants();
  const trunk: [number, number][] = [];
  for (let x = -17; x <= 89; x += 2) trunk.push([x, walkZ(x)]);
  path(b, trunk, 1.04, 0xc4ab85, -0.105);
  path(b, trunk, 0.93, 0xe1cbaa, -0.095);
  for (const x of [-12, 0, 9, 26, 38, 55, 70, 83]) {
    const back = walkZ(x);
    path(
      b,
      [
        [x, 27.1],
        [x, 29.7],
        [x - 0.17, (back + 30) / 2],
        [x, back],
      ],
      0.78,
      0xddc7a3,
      -0.071,
    );
    if (x === 9 || x === 55 || x === 70 || x === 26)
      path(
        b,
        [
          [x, back],
          [x + 0.45, back + 0.9],
          [x + 0.63, 35],
        ],
        0.68,
        0xd8c4a0,
        -0.062,
      );
  }
  for (const [x, z, w, d, seed] of [
    [-12.5, 35.3, 5.7, 2.5, 2],
    [-7.5, 38.5, 5.7, 2.85, 4],
    [-1.8, 36.1, 5.3, 2.3, 6],
    [4.1, 39.9, 7, 1.9, 3],
    [14.85, 35.4, 4.7, 2, 9],
    [19.6, 40, 6.2, 1.55, 4],
    [28.8, 39.3, 5.1, 2.15, 7],
    [38.3, 39.9, 7.6, 1.7, 2],
    [46.6, 35.8, 4.9, 2.35, 8],
    [50.7, 39.4, 4.5, 2.7, 1],
    [61.7, 34.6, 5.6, 2.15, 6],
    [67.3, 38.7, 6.4, 2.5, 7],
    [72.2, 40, 4.4, 1.3, 3],
    [84.2, 36.2, 6.8, 2.5, 1],
  ])
    meadow(b, x, z, w, d, seed, plant);
  trees.forEach(([x, z, s], i) => {
    b.push(x, 0, z);
    if (i % 3 === 1) floweringTree(b, s, i);
    else tree(b, s, i, 'park');
    b.pop();
  });
  // An orchard boundary makes the far edge readable without enclosing the paths or the lawns.
  for (let i = 0; i < 19; i++) {
    const x = -18 + i * 5.8,
      z = 44.1 + 0.91 * Math.cos(i * 2.2);
    b.push(x, 0, z, 0, 0.78 + (i % 3) * 0.09);
    if (i % 4 === 1) floweringTree(b, 1, i + 37);
    else tree(b, 1, i + 37, 'park');
    b.pop();
    for (const dx of [-0.67, 0.62]) {
      plant(b, x + dx, 42.85 + 0.45 * Math.sin(i + dx), 2, 40 + i);
      if (i % 2 === 0) plant(b, x + dx + 1, 43.12, i % 4 === 0 ? 1 : 0, 37 + i);
    }
  }
  for (let x = -19; x < 91; x += 3) {
    b.box(0.11, 0.76, 0.11, wood, x, 0, 41.42);
    b.box(3, 0.075, 0.085, 0xbe976d, x + 1.5, 0.47, 41.42);
  }
  for (const [x, z] of [
    [-12, 33.9],
    [3.5, 31.1],
    [16.7, 33.8],
    [28, 30.2],
    [47.5, 32.9],
    [60.9, 33.8],
    [71.4, 30.0],
    [84.3, 33.1],
  ]) {
    b.cyl(0.085, 0.12, 0.76, ink, x, -0.02, z, { seg: 8 });
    b.cyl(0.13, 0.11, 0.18, cream, x, 0.74, z, { seg: 8 });
    b.cyl(0.14, 0.14, 0.055, sage, x, 0.91, z, { seg: 8 });
    lights.fixture(x, 0.8, z, 0.26, 0xffdc9e, 2.65, 0.47);
  }
  // A roofed feeding table sits between the orchard trees and the west-path bench.
  b.push(-10.55, 0, 37.3);
  b.box(0.13, 1.12, 0.13, wood, 0, 0, 0);
  b.box(0.84, 0.075, 0.58, paleWood, 0, 1.08, 0);
  for (const dx of [-0.29, 0.29]) b.box(0.05, 0.34, 0.05, wood, dx, 1.14, 0);
  b.box(0.98, 0.075, 0.4, sage, 0, 1.5, -0.13, { rx: -0.32 });
  b.box(0.98, 0.075, 0.4, sage, 0, 1.5, 0.13, { rx: 0.32 });
  b.pop();
  bench(b.push(-8.15, 0, 36.7, -Math.PI / 2));
  b.pop();
  flowerStall(b, lights, scene);
  picnicGround(b);
  musicStage(b, lights);
  kitchenGarden(b);
  b.addSpatialMeshes(scene, 12);
  scene.add(lights.build());
}
