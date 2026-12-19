import {horizon,rippleLight} from './open-water';
import * as THREE from 'three';
import { DOCK, POND, shoreScale, type BoatPose } from '../config/boating';
import { Builder } from './builder';
import { flowerDrift, grasses } from './garden-planting';
import { signMesh } from './labels';
import { NightBuilder, nightIntensity } from './night';

const teal = 0x315d5c,
  cream = 0xf1d6a3,
  timber = 0xab7851,
  iron = 0x42534e,
  oak = 0xc89965,
  waterY = -0.064;
const tau = Math.PI * 2;
const oarlock = { x: 0.96, y: 0.526, z: -0.29 };
const painted = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
type V = [number, number, number];
function face(b: Builder, vertices: V[], color: number) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices.flat(), 3));
  geo.setIndex(vertices.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]);
  geo.computeVertexNormals();
  b.custom(geo, color, 0, 0, 0);
}
function ringPoint(a: number, r: number): [number, number] {
  const k = shoreScale(a) * r;
  return [POND.x + POND.rx * Math.cos(a) * k, POND.z + POND.rz * Math.sin(a) * k];
}
function pondSurface() {
  const vertices: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const c = new THREE.Color(),
    deep = new THREE.Color(0x478885),
    shallow = new THREE.Color(0x86b7a2);
  const bands = [0, 0.34, 0.74, 0.9, 1],
    steps = 64;
  for (let k = 0; k < bands.length; k++)
    for (let i = 0; i < steps; i++) {
      const a = (tau * i) / steps,
        r = bands[k],
        [x, z] = ringPoint(a, r);
      vertices.push(x, waterY, z);
      c.copy(deep).lerp(shallow, Math.min(1, Math.max(0, (r - 0.32) * 1.4 + 0.09 * Math.sin(3 * a + 0.2) * r)));
      colors.push(c.r, c.g, c.b);
      if (k) {
        const n = k * steps + i,
          p = (k - 1) * steps + i,
          nn = k * steps + ((i + 1) % steps),
          pn = (k - 1) * steps + ((i + 1) % steps);
        indices.push(p, nn, n);
        if (k > 1) indices.push(p, pn, nn);
      }
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  const normals = new Float32Array(vertices.length);
  for (let j = 1; j < normals.length; j += 3) normals[j] = 1;
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  const time = { value: 0 };
  const mat = new THREE.MeshPhongMaterial({ vertexColors: true, specular: 0x7da8a0, shininess: 33 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.pondTime = time;
    shader.uniforms.pondSky = horizon;
    shader.uniforms.pondNight = nightIntensity;
    shader.vertexShader =
      'varying vec2 pondXZ;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npondXZ=position.xz;');
    shader.fragmentShader =
      rippleLight+'uniform vec3 pondSky; varying vec2 pondXZ; uniform float pondTime; uniform float pondNight;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
      diffuseColor.rgb=rippleLight(diffuseColor.rgb,pondXZ,pondTime,.45,pondSky,cameraPosition-vec3(pondXZ.x,-.064,pondXZ.y));
      float ripple=sin(pondXZ.y*7.1+1.05*sin(pondXZ.x*2.25+pondTime*.31)-pondTime*1.18);
      float patches=smoothstep(.50,.91,sin(pondXZ.x*3.75-pondXZ.y*1.13+pondTime*.32));
      float glint=smoothstep(.84,.99,ripple)*patches;
      diffuseColor.rgb += vec3(.031,.048,.039)*glint;`,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      vec2 delta=(pondXZ-vec2(${DOCK.x - 0.76},32.36))*vec2(1.9,.78);
      float lamplight=exp(-dot(delta,delta))*pondNight;
      outgoingLight+=vec3(.65,.34,.13)*lamplight*(.05+.68*glint);
      #include <opaque_fragment>`,
        );
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'Water at Lily Landing';
  return { mesh, time };
}
function waterLily(b: Builder, x: number, z: number, s: number, blossom: boolean, i: number) {
  b.push(x, waterY + 0.009 + i * 0.0007, z, i * 1.1, s);
  const outline: [number, number][] = [];
  for (let j = 0; j <= 12; j++) {
    const a = 0.24 + (j * (tau - 0.51)) / 12;
    outline.push([0.33 * Math.cos(a), 0.28 * Math.sin(a)]);
  }
  outline.push([0, 0]);
  b.slab(outline, 0.021, i % 2 ? 0x619165 : 0x74a177, 0, 0, 0);
  if (blossom) {
    for (let j = 0; j < 7; j++) {
      b.push(0, 0, 0, (tau * j) / 7);
      b.sphere(0.115, j % 2 ? 0xf3c4bf : 0xffdfd5, 0, 0.11, 0.055, {
        sx: 0.43,
        sy: 0.35,
        sz: 1.1,
        rx: -0.35,
        seg: 6,
        rings: 4,
      });
      b.pop();
    }
    b.sphere(0.052, 0xe9b654, 0, 0.134, 0, { sy: 0.65, seg: 7, rings: 4 });
  }
  b.pop();
}
export function hull() {
  const b = new Builder();
  const outline: [number, number][] = [
    [-0.47, -1.49],
    [-0.76, -1.16],
    [-0.88, -0.47],
    [-0.88, 0.3],
    [-0.74, 0.89],
    [-0.45, 1.35],
    [0, 1.63],
    [0.45, 1.35],
    [0.74, 0.89],
    [0.88, 0.3],
    [0.88, -0.47],
    [0.76, -1.16],
    [0.47, -1.49],
  ];
  for (let i = 0; i < outline.length; i++) {
    const [ax, az] = outline[i],
      [bx, bz] = outline[(i + 1) % outline.length];
    const h = (z: number) => 0.48 + Math.max(0, z - 0.6) * 0.11 + Math.max(0, -z - 0.8) * 0.06;
    const p = (x: number, z: number, k: number, y: number): V => [x * k, y, z * (0.87 + 0.13 * k)];
    const band = (k: number, y: (z: number) => number, k2: number, y2: (z: number) => number, color: number) =>
      face(b, [p(ax, az, k, y(az)), p(bx, bz, k, y(bz)), p(bx, bz, k2, y2(bz)), p(ax, az, k2, y2(az))], color);
    band(
      0.63,
      () => -0.14,
      0.84,
      () => 0.09,
      0x355659,
    );
    band(
      0.84,
      () => 0.09,
      0.98,
      (z) => h(z) - 0.1,
      0x367d78,
    );
    band(0.98, (z) => h(z) - 0.1, 1, h, cream);
    band(1, h, 0.91, h, oak);
    band(0.91, h, 0.63, () => 0.095, 0xbe946e);
  }
  b.slab(
    outline.map(([x, z]) => [x * 0.68, z * 0.88]),
    0.043,
    0xa77851,
    0,
    0.055,
    0,
  );
  for (const x of [-0.41, -0.2, 0, 0.2, 0.41])
    b.box(0.171, 0.03, 2.25, x === 0 ? 0xc9a278 : 0xc19a70, x, 0.103, -0.06);
  b.box(1.51, 0.082, 0.37, timber, 0, 0.368, -0.08, { r: 0.027 });
  b.box(1.03, 0.072, 0.36, oak, 0, 0.393, -1.09, { r: 0.025 });
  b.slab(
    [
      [-0.32, 1.29],
      [0, 1.57],
      [0.32, 1.29],
      [0.43, 1.1],
      [-0.43, 1.1],
    ],
    0.05,
    timber,
    0,
    0.453,
    0,
  );
  for (const side of [-1, 1]) {
    b.box(0.21, 0.045, 0.1, timber, side * 0.9, 0.455, -0.29, { r: 0.015 });
    b.cyl(0.042, 0.046, 0.051, 0xa78646, side * oarlock.x, oarlock.y - 0.05, oarlock.z, { seg: 8 });
    b.torus(0.062, 0.014, 0xc8a361, side * oarlock.x, oarlock.y, oarlock.z, { ry: Math.PI / 2, seg: 9, rings: 4 });
  }
  return b.mesh(painted);
}
function oar() {
  const b = new Builder();
  b.custom(new THREE.CylinderGeometry(0.032, 0.041, 1.53, 8).rotateZ(-Math.PI / 2), 0xb8814d, 0.765, 0, 0);
  b.custom(new THREE.CylinderGeometry(0.043, 0.044, 0.25, 8).rotateZ(-Math.PI / 2), 0x76553f, 0.125, 0, 0);
  b.slab(
    [
      [1.28, -0.036],
      [1.47, -0.13],
      [1.88, -0.16],
      [1.99, -0.09],
      [1.97, 0.12],
      [1.52, 0.13],
      [1.28, 0.04],
    ],
    0.049,
    oak,
    0,
    -0.024,
    0,
    { rx: 0.33 },
  );
  b.box(0.095, 0.061, 0.252, teal, 1.79, -0.031, 0, { rx: 0.33 });
  return b.mesh(painted);
}
function ripple() {
  const b = new Builder();
  const count = 18;
  for (let i = 0; i < count; i++) {
    const a = 0.22 + (5.55 * i) / count,
      c = 0.22 + (5.55 * (i + 1)) / count;
    face(
      b,
      [
        [0.32 * Math.cos(a), 0, 0.22 * Math.sin(a)],
        [0.32 * Math.cos(c), 0, 0.22 * Math.sin(c)],
        [0.29 * Math.cos(c), 0, 0.195 * Math.sin(c)],
        [0.29 * Math.cos(a), 0, 0.195 * Math.sin(a)],
      ],
      0xaed1b7,
    );
  }
  return b.mesh(painted, false);
}
function mallard(drake: boolean) {
  const b = new Builder(),
    plumage = drake ? 0xa49a82 : 0xa47f58;
  b.sphere(0.23, plumage, 0, 0.107, 0, { sx: 0.74, sy: 0.66, sz: 1.5, seg: 10, rings: 6 });
  b.sphere(0.13, drake ? 0x744f3d : 0xb09062, 0, 0.17, 0.19, { sz: 1.2, seg: 8, rings: 5 });
  b.cyl(0.088, 0.103, 0.038, drake ? 0xeee3cd : plumage, 0, 0.235, 0.21, { seg: 8 });
  b.sphere(0.126, drake ? 0x39685c : 0x96734f, 0, 0.33, 0.222, { seg: 9, rings: 6 });
  b.sphere(0.08, drake ? 0xe7b24f : 0xc39867, 0, 0.309, 0.337, { sx: 0.71, sy: 0.3, sz: 1.15, seg: 7, rings: 4 });
  for (const side of [-1, 1]) {
    b.sphere(0.018, 0x302e29, side * 0.105, 0.353, 0.259, { seg: 5, rings: 4 });
    b.sphere(0.13, drake ? 0x6a6d61 : 0x886b4f, side * 0.113, 0.17, -0.021, {
      sx: 0.42,
      sy: 0.39,
      sz: 1.53,
      seg: 7,
      rings: 4,
    });
    b.box(0.02, 0.027, 0.14, 0x4b637a, side * 0.163, 0.174, -0.036, { rx: 0.12 });
  }
  return b.mesh(painted, false);
}
export function landingModel() {
  const group = new THREE.Group(),
    b = new Builder(),
    water = pondSurface(),
    boat = new THREE.Group();
  group.name = 'Lily Landing';
  boat.name = 'Shared clinker rowboat';
  group.add(water.mesh, boat);
  const bankColors = [0x97a57d, 0xa0ab82, 0x95a17b, 0xa1ac83];
  for (let i = 0; i < 64; i++) {
    const a = (i * tau) / 64,
      c = ((i + 1) * tau) / 64,
      [ax, az] = ringPoint(a, 1),
      [bx, bz] = ringPoint(c, 1),
      [ox, oz] = ringPoint(a, 1.043 + 0.032 * Math.sin(5 * a + 0.2) ** 2),
      [px, pz] = ringPoint(c, 1.043 + 0.032 * Math.sin(5 * c + 0.2) ** 2);
    face(
      b,
      [
        [ax, -0.076, az],
        [bx, -0.076, bz],
        [px, -0.145, pz],
        [ox, -0.145, oz],
      ],
      bankColors[Math.floor(i / 3) % 4],
    );
  }
  for (const a of [0.23, 2.82, 3.82, 5.48]) {
    for (let k = 0; k < 7; k++) {
      const [x, z] = ringPoint(a + 0.062 * k, 1.038 + 0.064 * Math.sin(k * 2.1) ** 2);
      b.push(x, -0.148, z, a + k * 0.47);
      if (k === 2 || k === 5) grasses(b, 0, 0, 47 + k);
      else
        b.sphere(0.21 + 0.063 * (k % 3), [0x989783, 0xacaa94, 0xaaa18c][k % 3], 0, 0.085, 0, {
          sx: 1.25,
          sy: 0.6,
          sz: 0.88,
          seg: 7,
          rings: 4,
        });
      b.pop();
    }
  }
  for (const [j, a] of [0.16, 0.45, 0.88, 1.4, 1.88, 2.54, 3.24, 3.76, 5.12, 5.59, 5.9].entries()) {
    const [x, z] = ringPoint(a, 1.065);
    b.push(x, -0.16, z, a);
    if (j % 3 !== 1) {
      grasses(b, 0, 0, 90 + j);
      for (let k = 0; k < 5; k++) {
        const dx = 0.14 * k - 0.29,
          h = 0.43 + 0.09 * ((k + 2 * j) % 5);
        b.cyl(0.014, 0.023, h, 0x72835b, dx, 0.025, 0.1 * Math.sin(k), { seg: 5 });
        b.cyl(0.042, 0.036, 0.19, 0x967252, dx, h, 0.1 * Math.sin(k), { seg: 6 });
      }
    } else {
      b.sphere(0.38, 0xa4a292, 0, 0.045, 0, { sx: 1.43, sy: 0.53, seg: 8, rings: 4 });
      flowerDrift(b, 0.47, 0, j % 2 === 0, 210 + j);
    }
    b.pop();
    if (j === 9 || j === 2 || j === 6)
      for (let k = 0; k < 5; k++) {
        const [lx, lz] = ringPoint(a + 0.088 * k, 0.71 + (k % 3) * 0.065);
        waterLily(b, lx, lz, 0.65 + 0.15 * (k % 3), k === 1 || k === 3, j + k);
      }
  }
  for (const dx of [-0.6, 0.6]) b.box(0.13, 0.22, 5.15, 0x6b5243, DOCK.x + dx, -0.09, 29.57);
  for (let i = 0; i < 19; i++)
    b.box(1.57, 0.094, 0.265, [0xc39c73, 0xb98d65, 0xc9a47d][i % 3], DOCK.x, DOCK.top - 0.094, 27.03 + i * 0.274);
  for (const side of [-1, 1])
    for (const z of [27.09, 29.7, 31.99]) {
      b.cyl(0.082, 0.103, 0.62, 0x927353, DOCK.x + side * 0.74, -0.21, z, { seg: 9 });
      b.cyl(0.087, 0.087, 0.058, iron, DOCK.x + side * 0.74, 0.36, z, { seg: 9 });
    }
  const sx = DOCK.x - 2.6,
    sz = 27.1;
  b.push(sx, -0.15, sz);
  b.box(2.62, 0.16, 1.67, 0xa99370, 0, 0, 0, { r: 0.035 });
  b.box(2.14, 0.77, 1.03, teal, 0, 0.16, 0);
  for (let i = 0; i < 10; i++) b.box(0.08, 0.66, 0.044, 0x557e71, -0.94 + i * 0.209, 0.23, 0.524);
  b.box(2.3, 0.098, 1.17, oak, 0, 0.93, 0, { r: 0.037 });
  for (const dx of [-1.06, 1.06]) b.box(0.085, 1.55, 0.1, timber, dx, 0.98, -0.38);
  for (const side of [-1, 1]) {
    b.box(2.87, 0.12, 0.91, 0x416b66, 0, 2.38, side * 0.4, { rx: side * 0.24 });
    b.box(2.91, 0.07, 0.1, cream, 0, 2.31, side * 0.83);
  }
  b.box(2.93, 0.081, 0.12, 0x324f51, 0, 2.55, 0);
  b.box(2.52, 0.46, 0.11, timber, 0, 1.92, 0.86, { r: 0.035 });
  b.torus(0.235, 0.062, 0xea8c64, -0.66, 0.58, 0.566, { seg: 16, rings: 6 });
  for (let j = 0; j < 4; j++) {
    const a = (j * Math.PI) / 2;
    b.box(0.081, 0.12, 0.075, cream, -0.66 + 0.235 * Math.cos(a), 0.52 + 0.235 * Math.sin(a), 0.584, { rz: a });
  }
  b.pop();
  const sign = signMesh('LILY LANDING', '#315d5c', '#fff2cd', 2.25, 0.32);
  sign.position.set(sx, 2.0, sz + 0.92);
  group.add(sign);
  const lamp = new Builder(),
    nightLights = new NightBuilder();
  for (const [x, z] of [
    [DOCK.x - 0.76, 31.83],
    [sx + 0.94, sz + 0.22],
  ]) {
    b.cyl(0.048, 0.064, 1.1, iron, x, 0.15, z, { seg: 7 });
    b.box(0.235, 0.06, 0.235, iron, x, 1.25, z, { r: 0.025 });
    lamp.cyl(0.084, 0.07, 0.19, 0xffce89, x, 1.31, z, { seg: 8 });
    b.cone(0.17, 0.12, teal, x, 1.5, z, { seg: 8 });
    nightLights.fixture(x, 1.406, z, 0.46, 0xffda98, 3.2, 0.8);
  }
  nightLights.pool(DOCK.x - 0.13, 31.28, 1.65, 0xffce93, {
    y: DOCK.top + 0.009,
    sx: 0.65,
    sz: 1.12,
    strength: 0.15,
  });
  const lanternGlass = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffac4b });
  group.add(lamp.mesh(lanternGlass, false), b.mesh(), nightLights.build());
  boat.add(hull());
  const ducks = [mallard(true), mallard(false)];
  group.add(...ducks);
  const oars = [oar(), oar()],
    wakes = [ripple(), ripple()];
  boat.add(...oars);
  group.add(...wakes);
  const axis = new THREE.Vector3(1, 0, 0),
    grip = new THREE.Vector3(),
    direction = new THREE.Vector3(),
    blade = new THREE.Vector3();
  const splash = [new THREE.Vector3(), new THREE.Vector3()];
  const wakeStroke = [0, 0];
  function draw(p: BoatPose, hands: (THREE.Vector3 | undefined)[], last: number[], now: number, night: number) {
    const sec = now / 1000;
    water.time.value = sec % 10000;
    lanternGlass.emissiveIntensity = 0.08 + night;
    boat.position.set(p.x, boatHeight(now), p.z);
    boat.rotation.y = p.rot;
    boat.updateMatrixWorld();
    for (let i = 0; i < ducks.length; i++) {
      const phase = sec * 0.095 - i * 0.21,
        a = 5.47 + 0.36 * Math.sin(phase) - i * 0.095;
      const lane = 0.77 + i * 0.115;
      const [x, z] = ringPoint(a, lane);
      const avoid = 1 - THREE.MathUtils.smoothstep(Math.hypot(p.x - x, p.z - z), 0.9, 2.9);
      const [dx, dz] = ringPoint(a, lane + (0.94 - lane) * avoid + 0.019 * Math.cos(phase));
      ducks[i].position.set(dx, waterY + 0.009 * Math.sin(sec * 2 + i), dz);
      ducks[i].rotation.set(
        0.027 * Math.sin(sec * 1.6 + i),
        Math.atan2(-Math.sin(a) * POND.rx, Math.cos(a) * POND.rz) +
          Math.PI * THREE.MathUtils.smoothstep(-Math.cos(phase), -0.24, 0.24),
        0,
      );
    }
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1,
        o = oars[i],
        hand = hands[i];
      if (hand) {
        grip.copy(hand);
        boat.worldToLocal(grip);
        direction.set(side * oarlock.x, oarlock.y, oarlock.z).sub(grip);
        const handleLength = direction.length();
        direction.normalize();
        o.position.copy(grip);
        o.quaternion.setFromUnitVectors(axis, direction);
        o.scale.x = (handleLength + 1.36) / 1.92;
      } else {
        o.scale.x = 1;
        o.position.set(side * 0.57, 0.5, -0.96);
        o.rotation.set(0, -Math.PI / 2, 0);
      }
      const age = (now - last[i]) / 1000;
      const active = !!hand && !!last[i] && age >= 0 && age < 1.4;
      if (active && wakeStroke[i] !== last[i] && age < 0.94) {
        o.updateWorldMatrix(true, false);
        blade.set(1.92, 0, 0).applyMatrix4(o.matrixWorld);
        if (blade.y <= waterY + 0.035) {
          splash[i].set(blade.x, waterY + 0.014, blade.z);
          wakeStroke[i] = last[i];
        }
      }
      wakes[i].visible = active && wakeStroke[i] === last[i];
      if (wakes[i].visible) {
        const wake = wakes[i];
        wake.position.copy(splash[i]);
        wake.rotation.y = p.rot;
        wake.scale.setScalar(0.36 + age * 0.72);
      }
    }
  }
  return { group, boat, oars, wakes, draw };
}
export const boatHeight = (now: number) => waterY + 0.012 * Math.sin(now * 0.0022);
