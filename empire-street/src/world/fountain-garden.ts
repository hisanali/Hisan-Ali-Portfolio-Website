import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Builder } from '../gfx/builder';
import { rng } from '../gfx/decor';
import { NightBuilder, nightIntensity } from '../gfx/night';
import type { AABB } from './nav';

export const GARDEN_X = 26;
export const GATE_HALF_WIDTH = 1.12;
const BASIN_Z = -4.75;
const POOL_Y = 0.44;
const BOWL_Y = 1.58;

/** Coordinates in these outlines run from the pavement back into the garden. */
function groundShape(b: Builder, shape: THREE.Shape, height: number, color: number) {
  b.custom(new THREE.ShapeGeometry(shape, 7).rotateX(-Math.PI / 2), color, 0, height, 0);
}

function gravelWalk(b: Builder) {
  const path = new THREE.Shape();
  path.moveTo(-0.96, 0);
  path.bezierCurveTo(-0.85, 1.48, -1.10, 2.25, -2.50, 2.95);
  path.bezierCurveTo(-3.46, 3.47, -3.53, 4.15, -3.40, 5.35);
  path.bezierCurveTo(-3.27, 6.21, -2.21, 6.12, -1.65, 6.85);
  path.bezierCurveTo(-0.58, 8.23, 1.08, 7.62, 1.84, 6.66);
  path.bezierCurveTo(2.83, 5.50, 2.78, 3.56, 1.73, 2.61);
  path.bezierCurveTo(0.98, 1.94, 0.83, 1.04, 0.96, 0);
  path.closePath();
  groundShape(b, path, 0.052, 0xdac7a6);

  // Individual kerbstones follow the bends; the last straight edge is the open gate.
  const edge = path.getSpacedPoints(64);
  const random = rng(164);
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1], c = edge[i];
    if (a.y < 0.08 && c.y < 0.08) continue;
    const dx = c.x - a.x, dz = a.y - c.y, len = a.distanceTo(c);
    const x = (a.x + c.x) / 2, z = -(a.y + c.y) / 2;
    b.box(len * 0.97, 0.053, 0.10, i % 4 === 0 ? 0xbba78b : 0xc7b497,
      x, 0.032, z, { ry: -Math.atan2(dz, dx) });
    // Gather a few larger pebbles beside the kerb, where feet do not sweep the gravel.
    if (i % 2 === 0) continue;
    const inset = 0.16 + 0.22 * random();
    const pebble = new THREE.CircleGeometry(0.045 + 0.025 * random(), 5).rotateX(-Math.PI / 2);
    b.custom(pebble, i % 3 ? 0xcbba9d : 0xe4d5b9, x - dz / len * inset, 0.063, z + dx / len * inset, { sx: 1.5, ry: i });
  }
  for (let i = 0; i < 100; i++) {
    const angle = random() * Math.PI * 2, radius = 1.49 + random() * 0.85;
    const entry = i < 26;
    const x = entry ? (random() - 0.5) * 1.47 : Math.cos(angle) * radius;
    const z = entry ? -0.32 - random() * 2.5 : BASIN_Z + Math.sin(angle) * radius;
    const grain = new THREE.CircleGeometry(0.027 + random() * 0.033, 4).rotateX(-Math.PI / 2);
    b.custom(grain, i % 3 ? 0xcdba9a : 0xe6d7bb, x, 0.058 + random() * 0.003, z, { sx: 1.42, ry: angle });
  }
  b.box(1.95, 0.048, 0.27, 0xcab89d, 0, 0.035, -0.13);
}

function branch(b: Builder, start: THREE.Vector3Tuple, end: THREE.Vector3Tuple, base: number, tip: number) {
  const a = new THREE.Vector3(...start), c = new THREE.Vector3(...end);
  const dir = c.clone().sub(a);
  const wood = new THREE.CylinderGeometry(tip, base, dir.length(), 7);
  wood.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  const mid = a.lerp(c, 0.5);
  b.custom(wood, base > 0.17 ? 0x73543e : 0x806449, mid.x, mid.y, mid.z);
}

/** A low, spreading shade tree: visible fork, long limbs and overlapping leaf masses. */
function shadeTree(b: Builder) {
  branch(b, [0, 0, 0], [0.08, 1.22, 0.09], 0.24, 0.16);
  branch(b, [0.08, 1.20, 0.09], [0.48, 2.01, 0.40], 0.17, 0.11);
  branch(b, [0.48, 1.98, 0.40], [0.68, 2.29, 1.06], 0.11, 0.045);
  branch(b, [0.08, 1.12, 0.09], [-0.48, 2.06, 0.37], 0.14, 0.068);
  branch(b, [0.18, 1.53, 0.19], [0.59, 2.36, -0.51], 0.11, 0.045);
  branch(b, [-0.17, 1.54, 0.22], [-0.53, 2.26, -0.45], 0.10, 0.045);
  for (const [x, z] of [[-0.38, 0.23], [0.40, 0.16], [-0.07, -0.36]]) {
    branch(b, [0.01, 0.23, 0], [x, 0.065, z], 0.15, 0.035);
  }

  const crowns = [
    [-0.47, 2.25, 0.25, 0.81, 0.40, 0.73, 0x557b51],
    [0.38, 2.32, 0.68, 0.95, 0.46, 0.77, 0x659056],
    [0.65, 2.28, 1.12, 0.72, 0.33, 0.67, 0x719550],
    [-0.45, 2.51, -0.44, 0.78, 0.47, 0.69, 0x678a50],
    [0.50, 2.58, -0.44, 0.98, 0.46, 0.71, 0x769953],
    [-0.05, 2.78, 0.27, 0.98, 0.49, 0.81, 0x82a35c],
    [0.80, 2.56, 0.49, 0.67, 0.34, 0.59, 0x8aa75e],
  ];
  for (const [x, y, z, sx, sy, sz, color] of crowns) {
    const leaf = new THREE.IcosahedronGeometry(1, 1);
    const pos = leaf.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      const r = 1 + 0.09 * Math.sin(px * 7 + py * 4 + z) * Math.cos(pz * 8 + x);
      pos.setXYZ(i, px * r, py * r, pz * r);
    }
    leaf.computeVertexNormals();
    b.custom(leaf, color, x, y, z, { sx, sy, sz, ry: x * 2 });
    // Small sprays break up the silhouette in the light on the outer edge of each limb.
    for (let k = 0; k < 5; k++) {
      const a = k * 1.27 + x, r = 0.86;
      const lx = x + Math.cos(a) * sx * r, lz = z + Math.sin(a) * sz * r;
      b.custom(new THREE.IcosahedronGeometry(0.23, 0), k % 2 ? color : 0x94aa68,
        lx, y + sy * (0.37 + k % 2 * 0.12), lz, { sx: 1.38, sz: 0.95, sy: 0.57, ry: a });
    }
  }
}

function gardenSeat(b: Builder) {
  const metal = 0x3c5149;
  for (const x of [-0.73, 0.73]) {
    for (const z of [-0.20, 0.18]) b.box(0.075, 0.43, 0.085, metal, x, 0.05, z);
    b.box(0.09, 0.08, 0.58, metal, x, 0.42, 0);
    b.box(0.06, 0.58, 0.065, metal, x, 0.43, -0.23, { rx: -0.14 });
    b.box(0.055, 0.21, 0.055, metal, x, 0.49, 0.15);
    b.box(0.085, 0.055, 0.48, 0x92623f, x, 0.69, -0.015, { r: 0.015 });
  }
  for (let i = 0; i < 4; i++)
    b.box(1.84, 0.064, 0.113, i % 2 ? 0xc08b55 : 0xad7749, 0, 0.48, -0.19 + i * 0.134);
  for (let i = 0; i < 3; i++)
    b.box(1.84, 0.102, 0.062, i % 2 ? 0xad7749 : 0xc08b55, 0, 0.65 + i * 0.124, -0.24 - i * 0.018, { rx: -0.14 });
}

/** Plant in groups by species: cream daisies along the walk, blue salvia and arching grass behind. */
function flowerDrift(b: Builder, x: number, z: number, salvia: boolean, seed: number) {
  const random = rng(seed);
  for (let i = 0; i < 5; i++) {
    const angle = i * 2.4 + random() * 0.52, spread = 0.23 * Math.sqrt(i);
    const px = x + Math.cos(angle) * spread, pz = z + Math.sin(angle) * spread * 0.70;
    const mound = new THREE.SphereGeometry(0.24, 7, 2, 0, Math.PI * 2, 0, Math.PI / 2);
    b.custom(mound, i % 2 ? 0x688457 : 0x557954, px, 0.059, pz, { sy: 0.76 });
    const stems = 2 + (i % 3 === 0 ? 1 : 0);
    for (let j = 0; j < stems; j++) {
      const a = angle + j * 2.09;
      const tx = px + 0.13 * Math.cos(a), tz = pz + 0.13 * Math.sin(a);
      const h = (salvia ? 0.30 : 0.16) + random() * 0.18;
      b.custom(new THREE.CylinderGeometry(0.013, 0.018, h, 4, 1, true), 0x627e55, tx, 0.12 + h / 2, tz);
      const y = 0.12 + h;
      if (salvia) {
        b.lathe([[0.045, 0], [0.078, 0.06], [0.057, 0.10], [0.067, 0.14], [0.018, 0.25]],
          j % 2 ? 0x8167aa : 0xa08bc2, tx, y - 0.055, tz, { seg: 5 });
      } else {
        const petals = new THREE.Shape();
        for (let k = 0; k < 12; k++) {
          const t = k * Math.PI / 6 + a, r = k % 2 ? 0.052 : 0.096;
          const vx = Math.cos(t) * r, vy = Math.sin(t) * r;
          if (k === 0) petals.moveTo(vx, vy); else petals.lineTo(vx, vy);
        }
        petals.closePath();
        b.custom(new THREE.ShapeGeometry(petals).rotateX(-Math.PI / 2), j % 2 ? 0xfff0c8 : 0xffe4b5, tx, y, tz);
        b.cone(0.038, 0.023, 0xcf9241, tx, y, tz, { seg: 5 });
      }
    }
  }
}

function grasses(b: Builder, x: number, z: number, seed: number) {
  const random = rng(seed);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, h = 0.34 + 0.52 * random(), reach = 0.17 + 0.24 * random();
    // A folded leaf reads from either camera angle and needs a handful of triangles.
    const blade = new THREE.BufferGeometry();
    blade.setAttribute('position', new THREE.Float32BufferAttribute([
      0,0,-0.035, 0,0,0.035, reach*0.42,h*0.66,-0.053,
      reach*0.28,h*0.70,0, reach*0.42,h*0.66,0.053, reach,h,0,
    ], 3));
    blade.setIndex([0,3,2, 0,1,3, 1,4,3, 2,3,5, 3,4,5, 0,2,5, 1,5,4]);
    blade.computeVertexNormals();
    b.custom(blade, [0x81945c, 0xa7ab68, 0x6e8551][i % 3], x + 0.07 * Math.cos(a), 0.055, z - 0.07 * Math.sin(a), { ry: a });
  }
}

function gardenBorders(b: Builder) {
  const rear = new THREE.Shape();
  rear.moveTo(-3.54, 5.88);
  rear.bezierCurveTo(-2.60, 5.90, -1.97, 6.80, -1.23, 7.36);
  rear.bezierCurveTo(0.12, 8.40, 1.78, 7.53, 2.39, 6.35);
  rear.bezierCurveTo(3.07, 5.01, 2.69, 3.67, 2.28, 2.95);
  rear.bezierCurveTo(1.97, 2.43, 1.48, 1.74, 1.35, 0.43);
  rear.lineTo(3.54, 0.43); rear.lineTo(3.54, 8.94); rear.lineTo(-3.54, 8.94); rear.closePath();
  groundShape(b, rear, 0.041, 0x77684d);
  const front = new THREE.Shape();
  front.moveTo(-3.54, 3.24);
  front.bezierCurveTo(-2.44, 2.54, -1.57, 2.40, -1.34, 0.43);
  front.lineTo(-3.54, 0.43); front.closePath();
  groundShape(b, front, 0.041, 0x77684d);

  for (const [i, [x, z]] of [[-1.96,-1.1],[-2.57,-1.70],[-2.99,-2.20],[1.96,-1.16],[2.42,-1.75],[2.76,-2.29],[1.71,-7.78],[2.22,-7.28]].entries())
    flowerDrift(b, x, z, false, 71 + i);
  for (const [i, [x, z]] of [[-2.94,-0.97],[2.95,-1.27],[3.06,-3.32],[3.13,-4.31],[3.10,-5.23],[2.85,-6.15],[-1.72,-7.90],[-2.40,-7.62]].entries())
    flowerDrift(b, x, z, true, 23 + i);
  for (const [i, [x, z]] of [[-3.22,-1.67],[-3.18,-2.47],[3.17,-2.61],[3.25,-3.83],[3.23,-5.67],[2.99,-7.14],[2.54,-8.12],[1.12,-8.37],[-0.72,-8.35],[-3.01,-8.09]].entries())
    grasses(b, x, z, 59 + i);
}

export function buildFountainGarden(b: Builder, night: NightBuilder, obstacles: AABB[]) {
  const solid = (x: number, z: number, halfW: number, halfD: number) =>
    obstacles.push({ x0: GARDEN_X + x - halfW, x1: GARDEN_X + x + halfW, z0: z - halfD, z1: z + halfD });
  b.push(GARDEN_X, 0, 0);
  b.box(7.55, 0.032, 9.28, 0x91a779, 0, -0.002, -4.64);
  gravelWalk(b);
  gardenBorders(b);
  shadeTree(b.push(-2.72, 0.045, -6.55)); b.pop();
  gardenSeat(b.push(-3.05, 0, -4.96, Math.PI / 2)); b.pop();
  solid(-3.05, -4.96, 0.30, 0.92);
  solid(-2.72, -6.55, 0.25, 0.26);
  // Keep the solid planting inside the borders so the gravel remains navigable on both sides.
  solid(-2.50, -1.21, 0.94, 0.67);
  solid(-2.96, -2.12, 0.46, 0.46);
  solid(2.54, -1.13, 0.91, 0.64);
  solid(2.98, -2.34, 0.46, 0.63);
  solid(3.16, -4.86, 0.30, 1.94);
  solid(2.74, -7.74, 0.66, 0.80);
  solid(-2.63, -7.95, 0.78, 0.62);
  solid(0, -8.60, 1.92, 0.26);
  for (const side of [-1, 1]) {
    b.box(0.18, 0.54, 9.18, 0x72866b, side * 3.68, 0.04, -4.64);
    b.box(0.30, 0.17, 8.99, 0x8fa281, side * 3.68, 0.58, -4.64);
    solid(side * 3.68, -4.64, 0.14, 4.6);
    const lampX = side * 3.48, lampZ = side < 0 ? -5.35 : -6.22;
    b.box(0.16, 0.23, 0.32, 0x45574c, lampX, 0.43, lampZ);
    const lensX = lampX - side * 0.083;
    b.box(0.021, 0.105, 0.24, 0xe1cba1, lensX, 0.47, lampZ);
    night.tube(GARDEN_X + lensX - side * 0.012, 0.47, lampZ, 0.015, 0.105, 0.24, 0xffdfaa);
    night.fixture(GARDEN_X + lensX, 0.52, lampZ, 0.19, 0xffdeaa, 3.5, 0.66);
    const edge = side * (1.86 + GATE_HALF_WIDTH * 0.5);
    const half = (3.72 - GATE_HALF_WIDTH) / 2;
    b.box(half * 2, 0.32, 0.24, 0xb9a48a, edge, 0.03, -0.17);
    b.box(half * 2 + 0.035, 0.08, 0.29, 0xe6d6b9, edge, 0.35, -0.17);
    const post = side * (GATE_HALF_WIDTH + 0.13);
    b.box(0.26, 0.80, 0.28, 0xc1ad91, post, 0.04, -0.17);
    b.box(0.29, 0.07, 0.30, 0xf1dfc1, post, 0.84, -0.17);
    b.box(0.16, 0.18, 0.16, 0xffddab, post, 0.92, -0.17);
    b.box(0.22, 0.045, 0.22, 0x496257, post, 1.10, -0.17);
    night.fixture(GARDEN_X + post, 1.00, -0.17, 0.30, 0xffd298, 2.4, 0.32);
  }
  // A garden trellis defines the rear edge, with climbing roses trained along the rails.
  for (const x of [-1.20, 0, 1.20]) b.box(0.08, 1.66, 0.085, 0x657867, x, 0.05, -8.93);
  for (const y of [0.65, 1.12, 1.61]) b.box(2.55, 0.07, 0.075, 0x7f8f79, 0, y, -8.89);
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 0.20, y = 1.09 + 0.39 * Math.sin(i * 0.57);
    b.sphere(0.17, i % 2 ? 0x67825b : 0x78936b, x, y, -8.83, { sx: 1.25, sz: 0.67, seg: 6, rings: 3 });
    if (i % 3 !== 1) b.dome(0.09, i % 2 ? 0xe8c29d : 0xd39388, x, y + 0.05, -8.72, Math.PI / 2, { seg: 6, rings: 3 });
  }
  b.box(7.33, 0.78, 0.32, 0x6f886c, 0, 0.045, -9.12);
  solid(0, -9.12, 3.73, 0.20);
  // A moulded base, an inset pool and a shallow upper bowl with an overhanging lip.
  b.lathe([[1.23,0.085],[1.38,0.12],[1.38,0.19],[1.29,0.21],[1.29,0.39],[1.33,0.42],[1.33,0.50],[1.21,0.50]],
    0xd9cdb4, 0, 0, BASIN_Z, { seg: 24 });
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    b.box(0.020, 0.008, 0.116, 0xb9ad97, Math.sin(a) * 1.267, 0.502, BASIN_Z + Math.cos(a) * 1.267, { ry: a });
  }
  // The inner stone darkens as it slopes into the splash zone, below the dry coping.
  b.lathe([[1.21,0.50],[1.16,0.482],[1.134,0.433],[1.13,0.37]], 0x87978a, 0, 0, BASIN_Z, { seg: 24 });
  b.lathe([[0.39,0.40],[0.39,0.52],[0.29,0.58],[0.17,0.90],[0.20,1.12],[0.30,1.20],
    [0.32,1.29],[0.53,1.38],[0.62,1.51],[0.62,1.57],[0.55,1.57],[0.48,1.48]],
    0xe6d9be, 0, 0, BASIN_Z, { seg: 20 });
  for (const angle of [0.48, 3.62]) {
    const lx = Math.sin(angle) * 1.145, lz = BASIN_Z + Math.cos(angle) * 1.145;
    b.box(0.24, 0.063, 0.06, 0x837459, lx, 0.437, lz, { ry: angle });
    night.fixture(GARDEN_X + lx, 0.464, lz, 0.12, 0xb8e3d5, 2.45, 0.52);
  }
  for (const [z, hx, hz] of [[0,1.32,0.52],[-0.85,1.03,0.34],[0.85,1.03,0.34],[-1.17,0.52,0.15],[1.17,0.52,0.15]]) solid(0, BASIN_Z + z, hx, hz);
  b.pop();
}

export function gardenWater() {
  const parts: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, mode: number, phase: number) => {
    const flags = new Float32Array(g.getAttribute('position').count * 2);
    for (let i = 0; i < flags.length; i += 2) { flags[i] = mode; flags[i + 1] = phase; }
    g.setAttribute('flow', new THREE.BufferAttribute(flags, 2));
    parts.push(g);
  };
  function disc(radius: number, x: number, y: number, z: number, mode: number, phase = 0) {
    const g = new THREE.CircleGeometry(radius, mode === 1 ? 14 : 32);
    add(g.rotateX(-Math.PI / 2).translate(x, y, z), mode, phase);
  }
  function spill(angle: number, from: number, reach: number, end: number, y: number, lift: number, endY: number, radius: number) {
    const point = (r: number, h: number) => new THREE.Vector3(Math.cos(angle) * r, h, Math.sin(angle) * r);
    const curve = new THREE.QuadraticBezierCurve3(point(from, y), point(reach, y + lift), point(end, endY));
    // Water fans out over the lip. As it falls it gathers into a narrower stream.
    const jet = new THREE.TubeGeometry(curve, 14, radius, 6, false);
    const pos = jet.getAttribute('position'), uv = jet.getAttribute('uv');
    const xAxis = -Math.sin(angle), zAxis = Math.cos(angle), center = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      const t = uv.getX(i);
      curve.getPointAt(t, center);
      const width = (pos.getX(i) - center.x) * xAxis + (pos.getZ(i) - center.z) * zAxis;
      const flare = from > 0.5 ? 2.55 - 2.05 * t : 0.15;
      pos.setXYZ(i, pos.getX(i) + width * flare * xAxis, pos.getY(i), pos.getZ(i) + width * flare * zAxis);
    }
    jet.computeVertexNormals();
    add(jet, 0, angle);
    for (let k = 0; k < 3; k++) {
      const spray = new THREE.SphereGeometry(radius * 0.59, 5, 3);
      add(spray.translate(Math.cos(angle) * end, endY + 0.025, Math.sin(angle) * end), 3, angle + k * 2.05);
    }
    disc(radius * 4.8, Math.cos(angle) * end, endY + 0.014, Math.sin(angle) * end, 1, angle);
  }
  disc(1.18, 0, POOL_Y, 0, 2);
  disc(0.59, 0, BOWL_Y, 0, 2);
  for (let i = 0; i < 6; i++) spill(i * Math.PI / 3 + 0.17, 0.54, 0.93, 1.01, BOWL_Y + 0.015, 0.14, POOL_Y, 0.044);
  for (let i = 0; i < 3; i++) spill(i * 2.094, 0.018, 0.10, 0.30, BOWL_Y + 0.03, 0.82, BOWL_Y, 0.034);

  const geometry = mergeGeometries(parts)!;
  parts.forEach(p => p.dispose());
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, depthWrite: false });
  const time = { value: 0 };
  material.onBeforeCompile = shader => {
    shader.uniforms.flowTime = time;
    shader.uniforms.gardenNight = nightIntensity;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `
      #include <common>
      attribute vec2 flow;
      uniform float flowTime;
      varying vec2 vFlow, vWaterUV;`).replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vFlow = flow; vWaterUV = uv;
      if (flow.x < .5) {
        transformed += normal * (.008 * sin(22.0 * uv.x - 9.0 * flowTime + flow.y) * sin(3.14159 * uv.x));
      } else if (flow.x > 2.5) {
        float t = fract(flowTime * (5.0 / 3.14159265) + flow.y);
        transformed.xz += vec2(cos(flow.y), sin(flow.y)) * .14 * t;
        transformed.y += .42 * t * (1.0 - t);
      }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      varying vec2 vFlow, vWaterUV;
      uniform float flowTime, gardenNight;`).replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += gardenNight * diffuseColor.rgb * (vFlow.x < .5 ? .37 : .18);`).replace('#include <color_fragment>', `
      #include <color_fragment>
      if (vFlow.x < 0.5) {
        float glint = 0.5 + 0.5 * cos(21.0 * vWaterUV.x - 9.0 * flowTime + vFlow.y);
        float edge = 0.5 + 0.5 * cos(6.283 * vWaterUV.y);
        diffuseColor.rgb = mix(vec3(.12,.48,.53), vec3(.70,.91,.89), .18 + .35*glint + .18*edge);
        diffuseColor.a = .58 + .31 * glint;
      } else if (vFlow.x < 1.5) {
        float r = length(vWaterUV - 0.5) * 2.0;
        float wave = 0.5 + 0.5 * cos(12.0 * r - 6.0 * flowTime + vFlow.y);
        diffuseColor.rgb = vec3(.68,.90,.87);
        diffuseColor.a = (1.0 - smoothstep(.53,1.0,r)) * (.18 + .40 * wave);
      } else if (vFlow.x > 2.5) {
        diffuseColor = vec4(.72,.91,.92,.75);
      } else {
        float r = length(vWaterUV - 0.5) * 2.0;
        float wave = sin(24.0*r - 2.8*flowTime);
        diffuseColor.rgb = mix(vec3(.085,.38,.41), vec3(.18,.56,.54), .3 + .35*r + .08*wave);
      }`);
  };
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(GARDEN_X, 0, BASIN_Z);
  mesh.name = 'garden-water';
  mesh.receiveShadow = true;
  return { mesh, time };
}
