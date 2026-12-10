import * as THREE from 'three';
import { KITE_CART, KITE_ENTRANCE, KITE_MAST, type KiteStyle } from '../config/kites';
import { Builder } from './builder';
import { flowerDrift, grasses } from './garden-planting';
import { signMesh } from './labels';

type Sail = KiteStyle | 'marigold';
const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x16100d });
const cord = new THREE.LineBasicMaterial({ color: 0x504339 });
const tailCloth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
const wood = 0xac7750,
  rim = 0xddb684,
  green = 0x355e58,
  linen = 0xffdda0;

function sail(style: Sail) {
  const delta = style === 'teal',
    muted = style === 'marigold';
  const main = delta ? 0x258783 : muted ? 0xe6a43e : 0xe76d51;
  const light = delta ? 0x77ceae : muted ? 0xf4c85f : 0xffa16c;
  const dark = delta ? 0x284f69 : muted ? 0x947138 : 0xa3474b;
  const b = new Builder();
  // Cut panels meet on a raised spine. The swallow has swept wing tips and an open fork.
  const panel = (a: number[], c: number[], d: number[], color: number) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...c, ...d], 3));
    geo.computeVertexNormals();
    b.custom(geo, color, 0, 0, 0);
  };
  for (const side of [-1, 1]) {
    const nose = [0, delta ? 0.93 : 0.88, 0],
      spine = [0, 0.09, 0.17];
    const wing = [side * (delta ? 1.15 : 0.75), delta ? -0.4 : 0.16, -0.055];
    const toe = [delta ? side * 0.38 : 0, delta ? -0.3 : -0.99, 0];
    const seam = [wing[0] * 0.72, 0.28 * nose[1] + 0.72 * wing[1], wing[2] * 0.72];
    panel(spine, nose, seam, side > 0 ? light : main);
    panel(spine, seam, wing, linen);
    panel(spine, wing, toe, side > 0 ? main : dark);
    if (delta) panel(spine, toe, [0, -0.55, 0.018], dark);
  }
  b.box(0.03, delta ? 1.39 : 1.81, 0.028, 0xe0bd88, 0, delta ? -0.52 : -0.95, 0.075);
  b.sphere(0.055, linen, 0, 0.09, 0.19, { seg: 6, rings: 3 });
  const mesh = b.mesh(cloth);
  mesh.receiveShadow = false; // Thin cloth casts a silhouette without shadowing its own folds.
  return mesh;
}

function makeReel(tint: number) {
  const b = new Builder();
  b.cyl(0.064, 0.064, 0.23, 0xe8d9b7, 0, -0.115, 0, { seg: 9 });
  for (const y of [-0.145, 0.107]) b.cyl(0.106, 0.106, 0.035, tint, 0, y, 0, { seg: 9 });
  b.cyl(0.037, 0.037, 0.39, 0x825231, 0, -0.195, 0, { seg: 7 });
  const mesh = b.mesh();
  mesh.rotation.z = 1.14;
  return mesh;
}

function movingGeometry(vertices: number) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(THREE.DynamicDrawUsage),
  );
  return geo;
}
function flight(style: Sail) {
  const group = new THREE.Group(),
    body = sail(style),
    reel = makeReel(style === 'teal' ? green : wood);
  const string = new THREE.Line(movingGeometry(13), cord);
  const segments = 12,
    fabric = movingGeometry((segments + 1) * 2),
    indices: number[] = [],
    colors: number[] = [];
  const dye = new THREE.Color();
  for (let j = 0; j <= segments; j++) {
    dye.set(j % 4 === 2 ? linen : style === 'teal' ? 0x279e97 : style === 'coral' ? 0xdd6752 : 0xd6983f);
    for (let k = 0; k < 2; k++) colors.push(dye.r, dye.g, dye.b);
    const v = j * 2;
    if (j < segments) indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  fabric.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  fabric.setIndex(indices);
  fabric.setAttribute(
    'normal',
    new THREE.Float32BufferAttribute(Array.from({ length: (segments + 1) * 2 }, () => [0, 0.55, 0.83]).flat(), 3),
  );
  const tail = new THREE.Mesh(fabric, tailCloth);
  tail.frustumCulled = string.frustumCulled = false;
  group.add(body, reel, string, tail);
  group.name = style + ' kite in flight';
  group.visible = false;
  const tip = new THREE.Vector3(),
    knot = new THREE.Vector3();
  let lift = 0,
    priorLaunch = -1;
  function fly(hand: THREE.Vector3, stride: number, id: number, now: number, dt: number, lineOut = 1) {
    const age = Math.max(0, (now - id) / 1000),
      t = now / 1000,
      gold = style === 'marigold';
    const phase = t * 1.31 + (style === 'teal' ? 3.4 : gold ? 1.7 : 0);
    if (priorLaunch !== id) {
      lift = 0;
      priorLaunch = id;
    }
    lift = THREE.MathUtils.damp(lift, Math.min(1, Math.abs(stride)), 1.5, dt);
    const rise = THREE.MathUtils.smoothstep(age, 0, 2.25),
      lane = style === 'teal' ? -1 : 1;
    const gust = Math.sin(phase * 0.51) * 0.23 + Math.sin(phase * 0.98) * 0.1;
    const range = (gold ? 0.6 : 1) * lineOut;
    group.visible = true;
    reel.position.copy(hand);
    tip.set(
      hand.x + (lane * (1.6 + 0.48 * lift) + gust) * rise * range,
      hand.y + (0.47 + rise * (2.55 + 1.22 * lift + gust)) * range,
      hand.z - (0.28 + rise * (2.06 + lift * 0.85)) * range,
    );
    body.position.copy(tip);
    body.rotation.set(
      -0.59 + 0.065 * Math.sin(phase),
      -0.16 + 0.16 * Math.sin(phase * 0.51),
      lane * 0.11 + 0.2 * Math.sin(phase * 0.84),
    );
    body.scale.setScalar((gold ? 0.58 : 1) * (0.62 + 0.38 * rise) * (0.32 + 0.68 * lineOut));
    body.updateMatrix();
    knot.set(0, 0.09, 0.18).applyMatrix4(body.matrix);
    const points = string.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let j = 0; j < points.count; j++) {
      const f = j / (points.count - 1),
        bow = 4 * f * (1 - f);
      points.setXYZ(
        j,
        THREE.MathUtils.lerp(hand.x, knot.x, f) + 0.09 * bow * Math.sin(phase),
        THREE.MathUtils.lerp(hand.y, knot.y, f) - (0.22 + 0.13 * (1 - lift)) * rise * bow,
        THREE.MathUtils.lerp(hand.z, knot.z, f) + 0.11 * bow,
      );
    }
    points.needsUpdate = true;
    knot.set(0, style === 'teal' ? -0.53 : -0.97, 0).applyMatrix4(body.matrix);
    const ribbon = fabric.getAttribute('position') as THREE.BufferAttribute;
    for (let j = 0; j <= segments; j++) {
      const f = j / segments,
        length = body.scale.x;
      const x = knot.x + length * f * (0.79 * lane + 0.38 * Math.sin(phase * 2.08 - 5.7 * f));
      const y = knot.y - length * f * (1.38 + 0.18 * Math.sin(phase - 5 * f));
      const z = knot.z + length * f * (0.25 + 0.27 * Math.cos(phase * 1.6 - 4.2 * f));
      const width = (1 - 0.22 * f) * length * (j % 4 === 2 ? 0.11 : 0.044);
      ribbon.setXYZ(j * 2, x - width, y, z);
      ribbon.setXYZ(j * 2 + 1, x + width, y + 0.013, z + 0.008);
    }
    ribbon.needsUpdate = true;
  }
  return { group, body, reel, fly };
}

export function kiteMeadowModel() {
  const group = new THREE.Group(),
    b = new Builder(),
    { x, z } = KITE_CART;
  group.name = 'Windward Kite Meadow';
  b.push(x, -0.12, z);
  // The wheels, weathered bed, striped canvas and low spool rail form a handcart on the grass.
  for (const dx of [-1.28, 1.28]) {
    const wheel = new THREE.TorusGeometry(0.4, 0.067, 6, 16).rotateY(Math.PI / 2);
    b.custom(wheel, green, dx, 0.43, 0.02);
    for (let j = 0; j < 6; j++) b.box(0.045, 0.72, 0.037, rim, dx, 0.43 - 0.36, 0.02, { rx: (j * Math.PI) / 6 });
    b.sphere(0.097, wood, dx, 0.43, 0.02, { seg: 8 });
  }
  b.box(2.77, 0.27, 1.17, green, 0, 0.54, 0, { r: 0.035 });
  b.box(2.9, 0.095, 1.3, rim, 0, 0.81, 0, { r: 0.028 });
  for (let j = 0; j < 8; j++) b.box(0.265, 0.37, 0.075, j % 2 ? 0x467a70 : 0x51877b, -1.14 + j * 0.325, 0.88, 0.53);
  for (const dx of [-1.21, 1.21]) {
    b.box(0.092, 1.68, 0.1, wood, dx, 0.9, -0.38);
    b.box(0.085, 0.09, 1.35, wood, dx, 0.63, 1.03, { rx: -0.17 });
  }
  for (let j = 0; j < 7; j++) {
    const dx = -1.35 + j * 0.45,
      c = j % 2 ? 0xe9c894 : 0xb95c49;
    b.box(0.45, 0.095, 1.24, c, dx, 2.52, -0.05, { rx: 0.13 });
    b.box(0.45, 0.18, 0.055, c, dx, 2.32, 0.56);
  }
  b.box(2.62, 0.4, 0.095, green, 0, 1.0, 0.63);
  const bulbs = new Builder();
  for (const dx of [-0.89, 0.89]) {
    b.box(0.036, 0.2, 0.036, green, dx, 2.26, 0.36);
    b.cone(0.155, 0.11, green, dx, 2.15, 0.36, { seg: 8 });
    b.cyl(0.11, 0.083, 0.035, green, dx, 1.94, 0.36, { seg: 8 });
    bulbs.cyl(0.092, 0.078, 0.185, 0xffd594, x + dx, 1.85, z + 0.36, { seg: 8 });
  }
  for (let i = 0; i < 5; i++) {
    const dx = -0.84 + 0.39 * i;
    b.cyl(0.085, 0.085, 0.27, [0xe6995d, 0x77aca0, linen][i % 3], dx, 1.12, 0.37, { seg: 8 });
    b.cyl(0.12, 0.12, 0.026, wood, dx, 1.39, 0.37, { seg: 8 });
  }
  b.pop();
  const board = signMesh('WINDWARD KITES', '#355e58', '#fff2cf', 2.49, 0.34);
  board.position.set(x, 1.085, z + 0.69);
  group.add(board);
  const lanternGlass = new THREE.MeshLambertMaterial({
    vertexColors: true,
    emissive: 0xffb862,
    emissiveIntensity: 0,
  });
  group.add(bulbs.mesh(lanternGlass, false));
  // The last pavers break into stepping stones at the wheels; the run stays grass.
  for (const [i, [px, pz, wide]] of [
    [KITE_ENTRANCE, 27.48, 0.73],
    [199.35, 27.97, 0.65],
    [199.1, 28.48, 0.59],
    [198.83, 29.03, 0.53],
    [198.58, 29.59, 0.49],
  ].entries()) {
    b.cyl(wide, wide + 0.05, 0.055, i % 2 ? 0xc4ae90 : 0xb8a589, px, -0.149, pz, {
      sx: 1.05,
      sz: 0.52,
      ry: i * 0.19,
      seg: 7,
    });
  }
  b.slab(
    [
      [-1.61, -0.56],
      [-0.7, -0.81],
      [0.92, -0.72],
      [1.65, -0.38],
      [1.56, 0.62],
      [0.68, 0.83],
      [-0.88, 0.76],
      [-1.65, 0.37],
    ],
    0.026,
    0x9a9162,
    x,
    -0.153,
    z,
  );
  // Long drifts on the edges leave open turf between them.
  for (const [dx, dz, seed] of [
    [-2.05, -0.55, 70],
    [-2.5, 1.4, 71],
    [3.9, -2.05, 72],
    [8.8, -2.9, 73],
    [14.2, 5.5, 74],
    [10.9, 11.2, 75],
    [-1.15, 10.45, 76],
  ]) {
    b.push(x + dx, -0.15, z + dz);
    b.slab(
      [
        [-1.35, -0.12],
        [-0.69, -0.56],
        [0.22, -0.55],
        [1.25, -0.12],
        [1.44, 0.14],
        [0.43, 0.46],
        [-0.7, 0.39],
      ],
      0.029,
      0x89975c,
      0,
      0,
      0,
    );
    flowerDrift(b, 0, 0, seed % 2 === 0, seed);
    grasses(b, 0.55, 0.22, seed + 7);
    grasses(b, -0.66, -0.12, seed + 2);
    b.pop();
  }
  const mastX = KITE_MAST.x,
    mastZ = KITE_MAST.z;
  b.cyl(0.052, 0.075, 3.42, 0x886647, mastX, -0.12, mastZ, { seg: 8 });
  b.cyl(0.14, 0.19, 0.15, green, mastX, -0.12, mastZ, { seg: 8 });
  b.sphere(0.09, linen, mastX, 3.32, mastZ, { seg: 8, rings: 4 });
  group.add(b.mesh());
  const sock = new THREE.Group(),
    sb = new Builder();
  for (let i = 0; i < 5; i++) {
    const length = 0.24,
      a = 0.245 - 0.026 * i,
      end = a - 0.026;
    sb.custom(
      new THREE.CylinderGeometry(end, a, length, 9, 1, true).rotateZ(-Math.PI / 2),
      i % 2 ? 0xf4d9ad : 0xd56948,
      i * length + length / 2,
      0,
      0,
    );
  }
  sock.add(sb.mesh(cloth));
  sock.position.set(mastX, 3.15, mastZ);
  group.add(sock);
  const standing = { coral: sail('coral'), teal: sail('teal') };
  for (const [i, m] of Object.values(standing).entries()) {
    m.position.set(x - 1.04 + 2.08 * i, 1.6, z + 0.21);
    m.rotation.set(-0.23, i ? 0.15 : -0.1, i ? -0.17 : 0.16);
    m.scale.setScalar(0.49);
    group.add(m);
  }
  const flights = { coral: flight('coral'), teal: flight('teal'), marigold: flight('marigold') };
  for (const f of Object.values(flights)) group.add(f.group);
  return { group, standing, flights, sock, lanternGlass };
}
