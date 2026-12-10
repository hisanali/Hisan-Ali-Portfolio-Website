import * as THREE from 'three';
import { STUDIO, STUDIO_MARKS, type Postcard } from '../config/sunprint';
import { Builder } from './builder';
import { signMesh } from './labels';
import { NightBuilder } from './night';
import { flowerDrift, grasses } from './garden-planting';

const pine = 0x315c50,
  fern = 0x557956,
  oak = 0xa56d49,
  dark = 0x3d4643,
  brass = 0xc49a58,
  linen = 0xf3dbb0;
const pos = new THREE.Vector3(),
  up = new THREE.Vector3(0, 1, 0);
function spar(b: Builder, a: number[], c: number[], radius: number, color: number) {
  const offset = pos.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
  const geo = new THREE.CylinderGeometry(radius, radius * 1.12, offset.length(), 7);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, offset.normalize()));
  b.custom(geo, color, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2);
}

// A hand-painted scenic cloth behind the real figures. This same cloth appears in the print.
function scenery() {
  const sheet = document.createElement('canvas');
  sheet.width = 720;
  sheet.height = 324;
  const ctx = sheet.getContext('2d')!;
  const sky = ctx.createLinearGradient(0, 0, 0, 213);
  sky.addColorStop(0, '#b7d6c8');
  sky.addColorStop(0.64, '#f2dfb4');
  sky.addColorStop(1, '#f9cfaa');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 324);
  ctx.fillStyle = '#f6e8b1';
  ctx.beginPath();
  ctx.arc(512, 77, 31, 0, Math.PI * 2);
  ctx.fill();
  const hill = (color: string, points: number[][]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 324);
    ctx.lineTo(0, points[0][1]);
    for (const [x, y, cx, cy] of points.slice(1)) ctx.quadraticCurveTo(cx, cy, x, y);
    ctx.lineTo(720, 324);
    ctx.closePath();
    ctx.fill();
  };
  hill('#b1c1ab', [
    [0, 168],
    [204, 152, 90, 124],
    [446, 143, 347, 172],
    [720, 147, 596, 108],
  ]);
  hill('#87a699', [
    [0, 208],
    [221, 185, 101, 160],
    [489, 171, 336, 194],
    [720, 183, 601, 151],
  ]);
  ctx.fillStyle = '#91bbb2';
  ctx.fillRect(0, 204, 720, 120);
  for (let i = 0; i < 58; i++) {
    const x = (i * 67) % 724,
      y = 211 + ((i * 29) % 108);
    ctx.fillStyle = i % 2 ? '#bbd1bb' : '#80aca2';
    ctx.fillRect(x, y, 11 + ((i * 19) % 46), 1.4);
  }
  for (const [x, h] of [
    [13, 90],
    [48, 63],
    [69, 44],
    [633, 52],
    [672, 78],
    [710, 103],
  ]) {
    ctx.fillStyle = '#829a84';
    ctx.fillRect(x - 2, 198 - h, 4, h + 5);
    for (let k = 0; k < 3; k++) {
      const y = 210 - 0.34 * h * k;
      ctx.beginPath();
      ctx.moveTo(x, y - h * 0.48);
      ctx.lineTo(x - h * 0.22 * (1 - k * 0.16), y);
      ctx.lineTo(x + h * 0.22 * (1 - k * 0.16), y);
      ctx.fill();
    }
  }
  hill('#618777', [
    [0, 231],
    [135, 248, 81, 226],
    [385, 275, 257, 305],
    [596, 242, 478, 237],
    [720, 234, 673, 245],
  ]);
  hill('#76957b', [
    [0, 271],
    [176, 292, 85, 265],
    [472, 292, 332, 326],
    [720, 261, 586, 275],
  ]);
  const tex = new THREE.CanvasTexture(sheet);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function vine(b: Builder, side: number) {
  for (let i = 0; i < 23; i++) {
    const a = i / 22,
      x = side * (2.98 - 0.95 * Math.max(0, (a - 0.63) / 0.37) ** 1.45);
    const y = 0.2 + Math.min(a / 0.78, 1) * 2.45 + Math.max(0, (a - 0.78) / 0.22) * 0.26;
    const z = -0.92 + 0.105 * Math.sin(1.72 * i);
    const ox = x + 0.15 * Math.sin(i * 2.1),
      oy = y + 0.05 * Math.cos(i * 2.7);
    b.sphere(0.165, i % 3 === 0 ? 0x769462 : i % 3 === 1 ? fern : 0x436d54, ox, oy, z, {
      sx: 1.43,
      sy: 0.76,
      sz: 0.83,
      rz: 0.43 * Math.sin(i),
      seg: 7,
      rings: 5,
    });
    if (i % 4 === 1 || i % 7 === 3) {
      const petal = i % 3 === 1 ? 0xcb715f : 0xe89475;
      for (let j = 0; j < 5; j++) {
        const t = (j * 2 * Math.PI) / 5;
        b.sphere(0.061, petal, ox + 0.067 * Math.cos(t), oy + 0.066 * Math.sin(t), z + 0.115, {
          sz: 0.62,
          seg: 6,
          rings: 4,
        });
      }
      b.sphere(0.041, 0xf2c371, ox, oy, z + 0.139, { seg: 7, rings: 4 });
    }
  }
}
function portraitSet() {
  const frame = new THREE.Group(),
    b = new Builder();
  b.box(6.45, 0.11, 2.65, 0xa98361, 0, -0.15, -0.12, { r: 0.055 });
  for (let i = 0; i < 16; i++)
    b.box(0.393, 0.067, 2.57, [0xc39b77, 0xb9916e, 0xc6a381][i % 3], (i - 7.5) * 0.401, -0.044, -0.12);
  b.box(5.86, 2.6, 0.075, 0xb6a387, 0, 0.025, -1.27);
  for (const side of [-1, 1]) {
    b.box(0.145, 2.74, 0.145, pine, side * 3.05, -0.065, -1.17, { r: 0.019 });
    b.box(0.26, 0.24, 0.27, oak, side * 3.05, -0.06, -1.17);
    b.box(0.77, 0.34, 0.65, pine, side * 3.08, -0.13, -0.87, { r: 0.04 });
    b.box(0.81, 0.065, 0.69, oak, side * 3.08, 0.21, -0.87);
    vine(b, side);
  }
  for (let i = 0; i < 20; i++) {
    const arc = (k: number) => [(k / 20 - 0.5) * 6.1, 2.62 + 0.41 * Math.sin((Math.PI * k) / 20), -1.17];
    spar(b, arc(i), arc(i + 1), 0.058, oak);
  }
  for (const offset of STUDIO_MARKS) {
    for (const side of [-1, 1]) b.cyl(0.052, 0.055, 0.008, brass, offset + side * 0.14, 0.027, 0.012, { seg: 9 });
  }
  const painting = scenery();
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(5.82, 2.55),
    new THREE.MeshLambertMaterial({
      map: painting,
      emissiveMap: painting,
      emissive: 0xffdbb3,
      emissiveIntensity: 0,
    }),
  );
  cloth.position.set(0, 1.34, -1.219);
  frame.add(b.mesh(), cloth);
  return { frame, cloth };
}

export function studioModel() {
  const group = new THREE.Group(),
    { frame: set, cloth } = portraitSet(),
    b = new Builder(),
    accents = new Builder(),
    night = new NightBuilder();
  group.position.set(STUDIO.x, 0, STUDIO.z);
  group.name = 'Sunprint Studio';
  group.add(set);
  // The camera looks back towards the marks, with an accordion bellows and a brass lens.
  const cx = -0.4,
    cz = 3.9;
  for (const [dx, dz] of [
    [-0.44, 0.34],
    [0.44, 0.34],
    [0, -0.48],
  ]) {
    spar(b, [cx + dx, 0.01, cz + dz], [cx, 1.12, cz], 0.041, oak);
    b.cyl(0.058, 0.065, 0.075, dark, cx + dx, -0.05, cz + dz, { seg: 7 });
  }
  b.box(0.54, 0.065, 0.59, brass, cx, 1.13, cz, { r: 0.02 });
  b.box(0.45, 0.4, 0.29, oak, cx, 1.21, cz + 0.16, { r: 0.035 });
  b.box(0.32, 0.28, 0.024, dark, cx, 1.27, cz + 0.31, { r: 0.02 });
  b.box(0.13, 0.095, 0.12, brass, cx - 0.12, 1.61, cz + 0.18, { r: 0.014 });
  b.box(0.078, 0.055, 0.014, 0x4e6563, cx - 0.12, 1.627, cz + 0.246);
  b.box(0.38, 0.31, 0.23, 0x424943, cx, 1.25, cz - 0.078);
  for (let k = 0; k < 5; k++)
    b.box(0.41 - k * 0.01, 0.345 - k * 0.008, 0.037, 0x272f2f, cx, 1.24 + k * 0.004, cz - 0.005 - k * 0.05);
  b.box(0.405, 0.36, 0.064, oak, cx, 1.24, cz - 0.25);
  b.custom(new THREE.CylinderGeometry(0.118, 0.13, 0.15, 15).rotateX(Math.PI / 2), brass, cx, 1.421, cz - 0.345);
  b.custom(
    new THREE.CylinderGeometry(0.095, 0.095, 0.035, 16).rotateX(Math.PI / 2),
    0x31535b,
    cx,
    1.421,
    cz - 0.428,
  );
  spar(b, [cx + 0.19, 1.37, cz + 0.15], [cx + 0.38, 1.79, cz + 0.09], 0.024, brass);
  b.custom(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.012, 0),
        new THREE.Vector2(0.116, 0.021),
        new THREE.Vector2(0.191, 0.066),
        new THREE.Vector2(0.224, 0.136),
        new THREE.Vector2(0.211, 0.139),
        new THREE.Vector2(0.177, 0.079),
        new THREE.Vector2(0.106, 0.038),
        new THREE.Vector2(0.012, 0.017),
      ],
      18,
    ).rotateX(-1.02),
    0xc3b79c,
    cx + 0.38,
    1.77,
    cz + 0.13,
  );
  b.sphere(0.14, linen, cx + 0.38, 1.82, cz + 0.09, { sz: 0.6, seg: 12, rings: 7 });
  b.box(0.47, 0.095, 0.125, dark, cx, 1.65, cz + 0.18, { r: 0.025 });
  const timer = [-1, 0, 1].map((i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 8, 5),
      new THREE.MeshBasicMaterial({ color: 0x705a39 }),
    );
    m.position.set(cx + i * 0.14, 1.7, cz + 0.235);
    group.add(m);
    return m;
  });
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.145, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe5b6 }),
  );
  flash.position.set(cx + 0.38, 1.82, cz + 0.093);
  flash.scale.z = 0.62;
  group.add(flash);
  // A sun hood, two paper drawers and a sloped card delivery tray face the visitor.
  const kx = 3.93,
    kz = 1.47;
  b.box(1.9, 0.12, 1.36, 0xb19671, kx, -0.13, kz, { r: 0.05 });
  b.box(1.5, 1.13, 0.91, pine, kx, -0.01, kz, { r: 0.075 });
  for (let i = 0; i < 2; i++) {
    b.box(0.56, 0.3, 0.05, 0x547d68, kx - 0.36 + i * 0.72, 0.27, kz + 0.463, { r: 0.022 });
    b.box(0.2, 0.028, 0.056, brass, kx - 0.36 + i * 0.72, 0.51, kz + 0.499);
  }
  b.box(1.63, 0.078, 1.02, oak, kx, 1.115, kz, { r: 0.035 });
  b.box(0.94, 0.11, 0.035, dark, kx, 0.92, kz + 0.466);
  b.box(0.94, 0.045, 0.48, brass, kx, 0.79, kz + 0.61, { rx: 0.24 });
  for (const side of [-1, 1]) b.box(0.1, 1.09, 0.11, oak, kx + side * 0.77, 1.13, kz - 0.27);
  b.box(1.82, 0.12, 1.15, pine, kx, 2.14, kz, { rx: 0.1, r: 0.045 });
  b.box(1.86, 0.07, 0.09, brass, kx, 2.12, kz + 0.54);
  accents.box(0.68, 0.033, 0.065, 0xffdb9e, kx, 2.089, kz + 0.36);
  night.fixture(kx, 2.092, kz + 0.36, 0.24, 0xffdb9e, 2.9, 0.6);
  b.box(1.22, 0.9, 0.08, oak, kx, 1.22, kz - 0.22, { r: 0.025 });
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(1.135, 0.817),
    new THREE.MeshBasicMaterial({ color: 0xf1d9ab }),
  );
  board.position.set(kx, 1.671, kz - 0.172);
  group.add(board);
  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.49),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
  );
  paper.rotation.x = -1.19;
  const proof = paper.clone();
  proof.scale.setScalar(0.62);
  proof.rotation.set(-0.9, -0.19, 0);
  proof.visible = false;
  group.add(paper, proof);
  const sign = signMesh('SUNPRINT STUDIO', '#31594c', '#fff1cf', 2.72, 0.42);
  b.box(2.91, 0.55, 0.1, pine, 0, 2.64, -1.12, { r: 0.06 });
  sign.position.set(0, 2.91, -1.059);
  group.add(sign);
  const back = sign.clone();
  back.position.z = -1.182;
  back.rotation.y = Math.PI;
  group.add(back);
  for (const side of [-1, 1]) {
    const x = side * 1.3;
    spar(b, [x, 2.93, -1.17], [x, 3.04, -0.72], 0.022, brass);
    b.box(0.54, 0.072, 0.13, brass, x, 2.98, -0.71, { r: 0.018 });
    accents.box(0.46, 0.018, 0.105, 0xffdcaa, x, 2.966, -0.71);
    night.fixture(x, 2.97, -0.71, 0.22, 0xffdcaa, 3.5, 0.72);
    b.cyl(0.046, 0.056, 0.28, brass, side * 2.83, 2.49, -1.14, { seg: 7 });
    accents.sphere(0.102, 0xffd49b, side * 2.83, 2.46, -1.14, { seg: 9, rings: 6 });
    night.fixture(side * 2.83, 2.44, -1.14, 0.37, 0xffdb9f, 3.35, 0.64);
    for (let j = 0; j < 3; j++) {
      b.push(side * (3.48 + 0.28 * j), -0.14, -1.38 - 0.39 * j, 0.5 * j);
      flowerDrift(b, 0, 0, j === 2, 193 + j);
      b.pop();
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = -4.25 + 0.1 * Math.sin(i),
      z = -5.3 + 0.82 * i;
    b.box(1.1, 0.045, 0.64, i % 2 ? 0xc8ad88 : 0xc1a486, x, -0.12, z, { ry: 0.07 * Math.sin(i), r: 0.05 });
  }
  for (const side of [-1, 1]) {
    const x = side > 0 ? 5.25 : -5.83;
    const edge: [number, number][] = [
      [-0.56, -2],
      [-0.13, -2.6],
      [0.42, -2.12],
      [0.7, -0.65],
      [0.62, 0.71],
      [0.14, 1.61],
      [-0.37, 1.35],
      [-0.59, 0.16],
    ];
    b.slab(edge, 0.042, 0x8b8466, x, -0.158, -0.38);
    for (let i = 0; i < 6; i++) {
      const z = -2.32 + i * 0.59,
        bend = 0.26 * Math.sin(i * 0.81);
      b.push(x + bend, -0.13, z, 0.7 * i);
      if (i % 3 === 0) grasses(b, 0, 0, 282 + i);
      else flowerDrift(b, 0, 0, i % 3 === 2, 91 + i);
      b.pop();
    }
  }
  b.box(1.08, 0.044, 0.68, 0xc1a486, -3.87, -0.119, -0.32, { ry: 0.42, r: 0.065 });
  b.push(4.94, -0.13, 0.32);
  grasses(b, 0, 0, 135);
  b.pop();
  const lensGlass = new THREE.MeshLambertMaterial({ emissive: 0xffb967, vertexColors: true });
  group.add(b.mesh(), accents.mesh(lensGlass, false), night.build(STUDIO.x, STUDIO.z));
  let texture: THREE.CanvasTexture | undefined;
  function showPrint(canvas: HTMLCanvasElement) {
    texture?.dispose();
    texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    board.material.map = paper.material.map = texture;
    board.material.color.setHex(0xffffff);
    board.material.needsUpdate = paper.material.needsUpdate = true;
  }
  function animate(now: number, at: number | undefined, last: Postcard | null, darkness: number) {
    const remaining = at ? Math.ceil((at - now) / 1000) : 0;
    for (let i = 0; i < 3; i++)
      timer[i].material.color.setHex(remaining > 0 && i < remaining ? 0xffc15b : 0x705a39);
    const age = last ? (now - last.at) / 1000 : Infinity;
    flash.visible = age >= 0 && age < 0.15;
    lensGlass.emissiveIntensity = 0.05 + darkness;
    cloth.material.emissiveIntensity = darkness * 0.16;
    board.visible = !texture || age > 0.93;
    paper.visible = !!texture && age >= 0;
    const slide = THREE.MathUtils.smoothstep(age, 0.1, 0.87);
    paper.position.set(kx, 0.963 - slide * 0.114, kz + 0.24 + slide * 0.55);
    paper.material.color.setScalar(0.72 + 0.28 * slide);
  }
  function holdProof(hand: THREE.Vector3, holding: boolean) {
    proof.visible = holding && !!texture;
    if (proof.visible) {
      paper.visible = false;
      proof.position.set(hand.x - STUDIO.x, hand.y - 0.035, hand.z - STUDIO.z + 0.085);
    }
  }
  return { group, set, showPrint, animate, holdProof };
}
