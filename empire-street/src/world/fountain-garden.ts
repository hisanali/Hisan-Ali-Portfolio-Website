import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Builder } from '../gfx/builder';
import { rng } from '../gfx/decor';
import { bench } from '../gfx/models';
import { NightBuilder } from '../gfx/night';
import type { AABB } from './nav';

export const GARDEN_X = 26;
export const GATE_HALF_WIDTH = 1.12;
const BASIN_Z = -4.75;
const POOL_Y = 0.44;
const BOWL_Y = 1.58;

/** The light limestone border, dark mulch and different plant heights read even on a phone. */
function flowerBed(b: Builder, length: number, depth: number, seed: number, lavender: boolean) {
  const random = rng(seed);
  b.cyl(1, 0.97, 0.23, 0xc2a786, 0, 0.035, 0, { seg: 16, sx: length, sz: depth });
  b.cyl(1, 1, 0.045, 0xe1cbae, 0, 0.263, 0, { seg: 16, sx: length + 0.02, sz: depth + 0.02 });
  b.cyl(1, 1, 0.026, 0x726048, 0, 0.309, 0, { seg: 16, sx: length - 0.10, sz: depth - 0.10 });
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, radius = Math.sqrt((i + 0.3) / 11) * 0.72;
    const x = Math.cos(a) * radius * length, z = Math.sin(a) * radius * depth;
    b.dome(0.28, [0x587d5c, 0x6b9266, 0x85a471][i % 3], x, 0.327, z, Math.PI / 2, { seg: 7, rings: 3, sy: 0.78 });
    for (let k = 0; k < 3; k++) {
      const dx = x + 0.14 * Math.cos(k * 2.1 + a), dz = z + 0.14 * Math.sin(k * 2.1 + a);
      const h = 0.15 + 0.19 * random();
      if (lavender) {
        b.cyl(0.014, 0.022, h, 0x5a7561, dx, 0.48, dz, { seg: 4 });
        b.sphere(0.066, [0x83699f, 0xb29bc9, 0x9783b9][k], dx, 0.51 + h, dz, { sy: 1.8, seg: 6, rings: 3 });
      } else {
        b.dome(0.105, [0xf3b78b, 0xd78076, 0xffdbad][(i + k) % 3], dx, 0.45 + h * 0.30, dz, Math.PI / 2, { seg: 6, rings: 3 });
      }
    }
  }
}

function floweringTree(b: Builder, seed: number) {
  const random = rng(seed);
  b.cyl(0.095, 0.15, 1.44, 0x80644f, 0, 0.25, 0, { seg: 7 });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.55 + 0.3, x = Math.cos(a) * 0.42, z = Math.sin(a) * 0.40;
    b.push(0, 1.27, 0, -a);
    b.cyl(0.048, 0.075, 0.77, 0x866951, 0.20, -0.05, 0, { rz: -0.53, seg: 6 }); b.pop();
    const y = 2.02 + random() * 0.30;
    b.sphere(0.56, [0x719572, 0x81a180, 0x648870, 0x779875][i], x, y, z, { sy: 0.8, seg: 8, rings: 4 });
    for (let j = 0; j < 4; j++) {
      const v = a + j * 1.4;
      b.dome(0.11 + random() * 0.09, j % 2 ? 0xd69b9a : 0xe8b5a6,
        x + Math.cos(v) * 0.38, y + 0.22 + random() * 0.12, z + Math.sin(v) * 0.36, Math.PI / 2, { seg: 7, rings: 3 });
    }
  }
}

export function buildFountainGarden(b: Builder, night: NightBuilder, obstacles: AABB[]) {
  const solid = (x: number, z: number, halfW: number, halfD: number) =>
    obstacles.push({ x0: GARDEN_X + x - halfW, x1: GARDEN_X + x + halfW, z0: z - halfD, z1: z + halfD });
  b.push(GARDEN_X, 0, 0);
  b.box(7.55, 0.032, 9.28, 0x8da574, 0, -0.002, -4.64);
  b.cyl(2.44, 2.45, 0.026, 0xae967b, 0, 0.031, BASIN_Z, { seg: 32 });
  b.cyl(2.31, 2.31, 0.025, 0xe4d7bb, 0, 0.058, BASIN_Z, { seg: 32 });
  // Flush pavers lead in from the open gate and meet the circular walk.
  for (let i = 0; i < 4; i++) b.box(1.68, 0.022, 0.49, i % 2 ? 0xe7dac2 : 0xdfd1b8, 0, 0.033, -0.32 - i * 0.54);
  for (const side of [-1, 1]) {
    for (const [x, z, w, d, seed] of [[2.39, -1.50, 1.18, 0.86, 81], [2.28, -7.54, 1.26, 1.17, 49]]) {
      flowerBed(b.push(side * x, 0, z), w, d, seed + side, (side > 0) === (z < -5)); b.pop();
      solid(side * x, z, w * 0.85, d * 0.86);
    }
    floweringTree(b.push(side * 2.32, 0.06, -7.88, side * 0.65), 7 + side); b.pop();
    b.box(1.33, 0.028, 2.10, 0xd7c8a8, side * 2.96, 0.033, BASIN_Z, { r: 0.06 });
    bench(b.push(side * 3.05, 0.04, BASIN_Z, -side * Math.PI / 2)); b.pop();
    solid(side * 3.05, BASIN_Z, 0.26, 0.84);
    b.box(0.18, 0.54, 9.18, 0x72866b, side * 3.68, 0.04, -4.64);
    b.box(0.30, 0.17, 8.99, 0x8fa281, side * 3.68, 0.58, -4.64);
    solid(side * 3.68, -4.64, 0.14, 4.6);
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
  b.lathe([[1.23,0.085],[1.38,0.12],[1.38,0.19],[1.29,0.21],[1.29,0.39],[1.33,0.42],[1.33,0.50],[1.16,0.50],[1.14,0.38]],
    0xd9cdb4, 0, 0, BASIN_Z, { seg: 24 });
  b.lathe([[0.39,0.40],[0.39,0.52],[0.29,0.58],[0.17,0.90],[0.20,1.12],[0.30,1.20],
    [0.32,1.29],[0.53,1.38],[0.62,1.51],[0.62,1.57],[0.55,1.57],[0.48,1.48]],
    0xe6d9be, 0, 0, BASIN_Z, { seg: 20 });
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
      uniform float flowTime;`).replace('#include <color_fragment>', `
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
