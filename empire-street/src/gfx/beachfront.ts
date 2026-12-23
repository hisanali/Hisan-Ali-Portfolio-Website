import { COAST_OFFSET } from '../config/coast';
import * as THREE from 'three';
import { Builder } from './builder';
import { rng } from './decor';
import { NightBuilder } from './night';
import { beachBenchZ, beachBenches } from '../config/rest';
import { BEACH_LANE } from '../world/beach';

export const beachFamilies = [
  { x: 258.2, z: -21.1-COAST_OFFSET, dye: 0xc97568 },
  { x: 285.5, z: -21.33-COAST_OFFSET, dye: 0x579a9a },
];
export const sandcastle = { x: 263.2, z: -22.0-COAST_OFFSET };
export const ballCourt = { x: 279.7, z: -21.8-COAST_OFFSET };
export const lookout = { x: 269.9, z: -18.48-COAST_OFFSET };
const linen = 0xffefd0,
  timber = 0xb48360,
  teal = 0x518c86,
  coral = 0xe7876d;
const sand = 0xdcb783,
  sunSand = 0xeed098;
const tau = Math.PI * 2;

function parasol(b: Builder, x: number, z: number, color: number, yaw: number) {
  b.push(x, -0.08, z, yaw);
  b.cyl(0.044, 0.054, 2.04, timber, 0, 0, 0, { seg: 8 });
  // Sewn panels share their edges and dip into individual scallops along the hem.
  for (let k = 0; k < 10; k++) {
    const a = (k * tau) / 10,
      c = ((k + 1) * tau) / 10,
      m = (a + c) / 2;
    const pos = [
      0,
      2.28,
      0,
      0.82 * Math.cos(a),
      2.08,
      0.82 * Math.sin(a),
      0.82 * Math.cos(c),
      2.08,
      0.82 * Math.sin(c),
      1.4 * Math.cos(a),
      1.86,
      1.4 * Math.sin(a),
      1.47 * Math.cos(m),
      1.8,
      1.47 * Math.sin(m),
      1.4 * Math.cos(c),
      1.86,
      1.4 * Math.sin(c),
      1.4 * Math.cos(a),
      1.7,
      1.4 * Math.sin(a),
      1.47 * Math.cos(m),
      1.59,
      1.47 * Math.sin(m),
      1.4 * Math.cos(c),
      1.7,
      1.4 * Math.sin(c),
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex([0, 2, 1, 1, 2, 4, 1, 4, 3, 2, 5, 4, 3, 4, 7, 3, 7, 6, 4, 5, 8, 4, 8, 7]);
    g.computeVertexNormals();
    const lining = g.clone();
    lining.setIndex([0, 1, 2, 1, 4, 2, 1, 3, 4, 2, 4, 5]);
    lining.computeVertexNormals();
    b.custom(lining, linen, 0, -0.025, 0);
    b.custom(g, k % 2 ? linen : color, 0, 0, 0);
  }
  b.sphere(0.075, timber, 0, 2.29, 0, { seg: 8 });
  b.pop();
}

function familyMat(b: Builder, x: number, z: number, dye: number, yaw: number) {
  b.push(x, 0, z, yaw);
  b.box(3.04, 0.032, 2.3, 0xe3bc89, 0, -0.07, 0, { r: 0.035 });
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      b.box(2.99, 0.012, 0.062, i === 1 ? linen : dye, 0, -0.031, sign * (0.79 + i * 0.115));
    for (let i = 0; i < 13; i++) b.box(0.032, 0.018, 0.16, linen, (i - 6) * 0.22, -0.052, sign * 1.16);
  }
  b.cyl(0.36, 0.34, 0.075, 0xaa825d, 0, 0.005, 0, { seg: 16 });
  for (const [i, [dx, dz]] of [
    [-0.13, -0.09],
    [0.12, 0],
    [-0.03, 0.15],
  ].entries()) {
    b.sphere(0.093, i === 0 ? 0xe6a365 : 0xcf7761, dx, 0.13, dz, { seg: 8, sy: 0.73 });
  }
  for (const dx of [-0.44, 0.46]) {
    b.cyl(0.072, 0.056, 0.14, linen, dx, -0.008, 0.22, { seg: 8 });
    b.cyl(0.057, 0.06, 0.012, 0xaf7759, dx, 0.133, 0.22, { seg: 8 });
  }
  b.box(0.51, 0.29, 0.34, dye, 1.42, -0.07, 0.39, { r: 0.05 });
  b.box(0.55, 0.07, 0.37, linen, 1.42, 0.21, 0.39, { r: 0.025 });
  b.pop();
}

function shell(b: Builder, x: number, z: number, c: number, angle: number) {
  b.push(x, -0.085, z, angle);
  const fan = Array.from({ length: 9 }, (_, i) => {
    const a = -1.15 + i * 0.29;
    return [Math.sin(a) * 0.105, Math.cos(a) * (0.14 + (i % 2) * 0.018)] as [number, number];
  });
  b.slab([[0, 0], ...fan], 0.023, c, 0, 0, 0);
  b.pop();
}

function castle(b: Builder) {
  const { x, z } = sandcastle;
  b.push(x, -0.078, z, 0.28);
  b.cyl(0.9, 1.03, 0.072, 0xd6b786, 0, 0, 0, { seg: 19, sx: 1.18, sz: 0.88 });
  for (const dx of [-0.45, 0.45])
    for (const dz of [-0.3, 0.3]) {
      b.cyl(0.18, 0.22, 0.43, sand, dx, 0.055, dz, { seg: 10 });
      for (let i = 0; i < 5; i++)
        b.cyl(
          0.061,
          0.068,
          0.09,
          sunSand,
          dx + 0.13 * Math.cos((i * tau) / 5),
          0.48,
          dz + 0.13 * Math.sin((i * tau) / 5),
          { seg: 5 },
        );
    }
  b.box(0.92, 0.28, 0.13, sand, 0, 0.075, -0.29);
  b.box(0.37, 0.24, 0.13, sunSand, -0.285, 0.075, 0.29);
  b.box(0.37, 0.24, 0.13, sunSand, 0.285, 0.075, 0.29);
  b.box(0.98, 0.083, 0.14, sand, 0, 0.315, 0.29);
  for (const dx of [-0.45, 0.45]) b.box(0.13, 0.27, 0.58, sand, dx, 0.075, 0);
  b.cyl(0.23, 0.26, 0.53, sunSand, 0, 0.065, 0, { seg: 9 });
  b.cone(0.235, 0.29, 0xc59d72, 0, 0.59, 0, { seg: 9 });
  b.cyl(0.018, 0.02, 0.36, timber, 0, 0.81, 0, { seg: 5 });
  b.fin(
    [
      [0, 0],
      [0.27, -0.055],
      [0, -0.12],
    ],
    0.016,
    coral,
    0.005,
    1.15,
    0,
  );
  b.pop();
}

function lookoutChair(b: Builder, night: NightBuilder) {
  const { x, z } = lookout;
  b.push(x, 0, z, -0.2);
  for (const side of [-1, 1])
    for (const dz of [-0.4, 0.4]) {
      b.box(0.095, 1.75, 0.1, timber, side * 0.49, -0.07, dz, { rz: side * 0.075 });
    }
  b.box(1.23, 0.12, 1.13, linen, 0, 1.03, 0);
  b.box(0.94, 0.075, 0.44, coral, 0, 1.44, -0.06);
  b.box(0.94, 0.28, 0.055, linen, 0, 1.58, 0.18);
  for (const dx of [-0.55, 0.55]) b.box(0.075, 1.2, 0.08, teal, dx, 1.12, 0.29);
  for (let i = 0; i < 5; i++)
    b.box(0.3, 0.07, 1.02, i % 2 ? linen : coral, (i - 2) * 0.3, 2.38, 0.2, { rx: -0.12 });
  for (let i = 0; i < 4; i++) b.box(0.64, 0.072, 0.13, linen, 0, 0.17 + i * 0.22, 0.65 - i * 0.061);
  b.torus(0.265, 0.077, coral, -0.635, 1.05, -0.06, { ry: Math.PI / 2, seg: 20 });
  for (const side of [-1, 1]) b.box(0.16, 0.088, 0.095, linen, -0.63, 1.02 + side * 0.23, -0.06);
  b.pop();
  night.fixture(x, 2.22, z + 0.12, 0.29, 0xffda99, 2.8, 0.54);
}

export function surfRack(b: Builder, x = 252.6, z = -20.2-COAST_OFFSET) {
  for (const dx of [-0.86, 0.86]) b.box(0.13, 0.93, 0.12, timber, x + dx, -0.08, z + 0.13);
  b.box(2.03, 0.11, 0.13, timber, x, 0.7, z + 0.13);
  for (let i = 0; i < 3; i++) {
    b.push(x + (i - 1) * 0.6, 0.024, z);
    const hull: [number, number][] = [
      [0, 1.71],
      [0.13, 1.53],
      [0.22, 1.16],
      [0.24, 0.83],
      [0.18, 0.35],
      [0.1, 0.04],
      [-0.1, 0.04],
      [-0.18, 0.35],
      [-0.24, 0.83],
      [-0.22, 1.16],
      [-0.13, 1.53],
    ];
    b.fin(hull, 0.075, [coral, teal, 0xe9b754][i], 0, 0, 0, { rx: 0.1, rz: (i - 1) * 0.07 });
    b.box(0.042, 1.28, 0.014, linen, 0, 0.19, 0.075, { rx: 0.1, rz: (i - 1) * 0.07 });
    b.pop();
  }
}

function dune(b: Builder, x: number, z: number, seed: number) {
  const base = new Builder();
  const contour: [number, number][] = [];
  for (let i = 0; i < 13; i++) {
    const a = (tau * i) / 13,
      edge = 1 + 0.14 * Math.sin(a * 3 + seed) + 0.09 * Math.cos(a * 4 - seed);
    contour.push([Math.cos(a) * 1.24 * edge, Math.sin(a) * 0.62 * edge]);
  }
  const ground: number[] = [],
    indices: number[] = [];
  for (const [dx, dz] of contour) ground.push(dx, -0.12, dz);
  ground.push(-0.12, 0.14, 0.04);
  for (let i = 0; i < contour.length; i++) indices.push(contour.length, (i + 1) % contour.length, i);
  const mound = new THREE.BufferGeometry();
  mound.setAttribute('position', new THREE.Float32BufferAttribute(ground, 3));
  mound.setIndex(indices);
  mound.computeVertexNormals();
  b.custom(mound, 0xecd5ab, x, 0, z);
  for (let j = 0; j < 4; j++) {
    const a = j * 2.4 + seed,
      cx = 0.56 * Math.sin(a),
      cz = 0.24 * Math.cos(a);
    for (let i = 0; i < 5; i++) {
      const turn = a + i * 1.37,
        h = 0.26 + 0.15 * ((i + j) % 4),
        lean = 0.11 + 0.075 * (i % 3);
      base.fin(
        [
          [-0.039, 0],
          [0.027, 0],
          [lean * 0.64, h * 0.72],
          [lean, h],
        ],
        0.012,
        [0x849271, 0xa4a579, 0xb6aa79][(i + j) % 3],
        cx,
        0.048,
        cz,
        { ry: turn },
      );
      if (i === 2)
        base.sphere(0.048, 0xbea47a, cx + lean * Math.cos(turn), h + 0.04, cz - lean * Math.sin(turn), {
          seg: 6,
          rings: 4,
          sy: 1.7,
          sz: 0.72,
        });
    }
  }
  b.custom(base.geometry(), null, x, 0, z);
}

function shoreDetails(b: Builder) {
  // Pairs of barefoot prints lead in and out of the wet sand, with a deeper heel and a lighter toe.
  for (const [x, z, yaw, count] of [
    [264, -23.6-COAST_OFFSET, 0.45, 7],
    [267.5, -22.9-COAST_OFFSET, 2.52, 8],
    [284.8, -22.56-COAST_OFFSET, 2.7, 7],
  ]) {
    b.push(x, 0, z, yaw);
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1,
        px = side * 0.092 + 0.06 * Math.sin(i * 0.84),
        pz = i * 0.265;
      b.push(px, -0.081, pz, side * 0.12);
      b.sphere(0.052, 0xcbb58f, 0, 0, -0.06, { seg: 6, rings: 3, sx: 0.86, sy: 0.09, sz: 1.07 });
      b.sphere(0.064, 0xd1ba94, 0, 0.002, 0.018, { seg: 7, rings: 3, sy: 0.08, sz: 1.18 });
      b.pop();
    }
    b.pop();
  }
  // Weathered rock outcrops frame the outside of the open swim area.
  for (const [x, z, angle] of [
    [247.2, -24.38-COAST_OFFSET, 0.37],
    [295.3, -24.45-COAST_OFFSET, -0.44],
  ]) {
    b.push(x, 0, z, angle);
    for (const [dx, dz, r, tint] of [
      [-0.8, -0.24, 0.56, 0x948f82],
      [0.32, -0.36, 0.8, 0xafaa96],
      [1.0, 0.25, 0.46, 0xb8ab94],
      [-0.26, 0.45, 0.31, 0x918d82],
    ]) {
      b.sphere(r, tint, dx, -0.19, dz, { seg: 7, rings: 4, sx: 1.12, sy: 0.65, sz: 0.84, ry: angle + dx });
      b.sphere(r * 0.24, 0x89977c, dx + 0.13, r * 0.58 - 0.19, dz - 0.05, { seg: 6, rings: 3, sx: 1.6, sy: 0.24 });
    }
    for (const [dx, dz] of [
      [-0.92, 0.46],
      [0.62, 0.93],
    ]) {
      const star: [number, number][] = [];
      for (let i = 0; i < 10; i++) {
        const radius = i % 2 ? 0.065 : 0.168;
        star.push([Math.sin((i * tau) / 10) * radius, Math.cos((i * tau) / 10) * radius]);
      }
      b.slab(star, 0.035, 0xcc9676, dx, -0.078, dz, { ry: dx });
    }
    b.pop();
  }
}

export function buildBeachfront(scene: THREE.Scene) {
  const b = new Builder(),
    night = new NightBuilder(),
    random = rng(26139);
  // The slatted mat gives pedestrians a continuous route from the end of the drive onto firm sand.
  for (let i = 0; i < 14; i++)
    b.box(1.4, 0.048, 0.28, i % 3 ? 0xc79c72 : 0xdab68d, BEACH_LANE, -0.067, -19.03-COAST_OFFSET - i * 0.31);
  for (let i = 0; i < 28; i++)
    b.box(0.28, 0.052, 0.94, i % 3 ? 0xd9b78e : 0xc89e74, BEACH_LANE + 0.88 + i * 0.31, -0.066, -20.4-COAST_OFFSET);
  for (const x of beachBenches) {
    for (let i = 0; i < 5; i++)
      b.box(0.32, 0.045, 1.22, i % 2 ? 0xc9a47e : 0xd1af89, x + (i - 2) * 0.334, -0.058, beachBenchZ);
  }
  for (const [i, s] of beachFamilies.entries()) {
    familyMat(b, s.x, s.z, s.dye, i ? 0.21 : -0.13);
    parasol(b, s.x - 1.22, s.z - 0.98, s.dye, i * 0.6);
  }
  // Rope-bound timber edging and hammered brass pins on the beach walk.
  for(const side of [-1,1]){
    const px=BEACH_LANE+side*.61;
    for(let i=0;i<14;i++) b.cyl(.027,.027,.012,0x97663c,px,-.019,-19.03-COAST_OFFSET-i*.31,{seg:6});
    for(const i of [0,9,13]){
      const pz=-19.03-COAST_OFFSET-i*.31;
      const x=px+side*.19;
      b.cyl(.072,.09,.37,timber,x,-.09,pz,{seg:9});
      for(let k=0;k<3;k++)b.cyl(.088,.088,.026,k===1?0xc59665:linen,x,.151+.031*k,pz,{seg:9});
      b.cyl(.066,.08,.036,teal,x,.28,pz,{seg:9});
    }
  }
  shoreDetails(b);
  castle(b);
  lookoutChair(b, night);
  surfRack(b);
  for (const [i, [x, z]] of [
    [247.2, -22.55-COAST_OFFSET],
    [254.2, -19.3-COAST_OFFSET],
    [260.0, -19.03-COAST_OFFSET],
    [281.3, -18.9-COAST_OFFSET],
    [292.4, -19.3-COAST_OFFSET],
    [296.7, -22.25-COAST_OFFSET],
  ].entries())
    dune(b, x, z, i);
  for (let i = 0; i < 76; i++) {
    const x = 245 + random() * 52,
      z = -23.12-COAST_OFFSET - random() * 0.62;
    if (i % 4 === 0) shell(b, x, z, i % 8 ? 0xf0d4b9 : 0xd99f89, random() * tau);
    else
      b.sphere(0.026 + random() * 0.04, i % 3 ? 0xccaf8c : 0xf6dfb0, x, -0.085, z, {
        sx: 1.6,
        sy: 0.43,
        seg: 5,
        rings: 3,
      });
  }
  for (const [x, z] of [
    [265.96, -19.33-COAST_OFFSET],
    [272.9, -19.83-COAST_OFFSET],
    [289.6, -21.06-COAST_OFFSET],
  ]) {
    b.cyl(0.068, 0.085, 0.72, teal, x, -0.08, z, { seg: 8 });
    b.cyl(0.087, 0.076, 0.14, linen, x, 0.64, z, { seg: 8 });
    b.cyl(.038,.145,.11,timber,x,.78,z,{seg:8});
    b.sphere(.039,0xffc468,x,.9,z,{seg:6,rings:4});
    for(let i=0;i<4;i++)b.cyl(.012,.012,.16,teal,x+.083*Math.cos(i*tau/4),.63,z+.083*Math.sin(i*tau/4),{seg:4});
    for(const y of [.48,.53,.6])b.cyl(.084,.084,.029,0xd5a768,x,y,z,{seg:8});
    night.fixture(x, 0.7, z, 0.27, 0xffd596, 3, 0.5);
  }
  b.addSpatialMeshes(scene, 12);
  scene.add(night.build());
}
