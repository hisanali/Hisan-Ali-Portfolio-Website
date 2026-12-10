import { buildGlassCounter, shelfSpot } from './glass-counter';
import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { signMesh } from './labels';
import { flowerDrift, grasses } from './garden-planting';
import { buyerTimes, glassColors, GLASSWORKS, type GlassColor, type GlassState } from '../config/glassworks';

const iron = 0x283c3c,
  wood = 0x957047,
  copper = 0xbd794a,
  cream = 0xf1dbbc,
  jade = 0x27584e;
const palette = [0xbb704b, 0xa85d40, 0xce855d, 0xb46c4c, 0xc77a51];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => {
  n = clamp(n);
  return n * n * (3 - 2 * n);
};
const bodies: Record<GlassColor, [number, number][]> = {
  sea: [
    [0.12, 0],
    [0.14, 0.045],
    [0.32, 0.16],
    [0.36, 0.33],
    [0.32, 0.4],
    [0.14, 0.53],
    [0.12, 0.66],
    [0.17, 0.71],
    [0.169, 0.74],
    [0.105, 0.72],
    [0.102, 0.64],
  ],
  honey: [
    [0.16, 0],
    [0.2, 0.05],
    [0.27, 0.14],
    [0.29, 0.38],
    [0.2, 0.51],
    [0.16, 0.52],
    [0.16, 0.74],
    [0.19, 0.77],
    [0.18, 0.8],
    [0.123, 0.77],
    [0.12, 0.71],
  ],
  blue: [
    [0.11, 0],
    [0.15, 0.035],
    [0.27, 0.11],
    [0.33, 0.26],
    [0.31, 0.39],
    [0.21, 0.47],
    [0.095, 0.54],
    [0.09, 0.78],
    [0.13, 0.81],
    [0.13, 0.84],
    [0.065, 0.82],
    [0.06, 0.75],
  ],
};
function vase(b: Builder, color: GlassColor, x: number, y: number, z: number, scale = 1) {
  const { body, rim } = glassColors[color],
    profile = bodies[color],
    lip = profile[7][1];
  b.push(x, y, z, 0, scale);
  b.lathe(profile, body, 0, 0, 0, { seg: 16 });
  b.cyl(profile[7][0] + 0.009, profile[7][0] + 0.007, 0.025, rim, 0, lip, 0, { seg: 16 });
  b.cyl(profile[7][0] * 0.66, profile[7][0] * 0.66, 0.006, 0x315251, 0, lip + 0.025, 0, { seg: 16 });
  for (let i = 2; i < 5; i++) {
    const [radius, h] = profile[i];
    b.sphere(0.042, rim, -radius * 0.46, h, radius * 0.85, { sx: 0.43, sy: 1.34, sz: 0.46, seg: 6 });
  }
  b.pop();
}
function arch(w: number, h: number) {
  const s = new THREE.Shape(),
    r = w / 2,
    base = h - r;
  s.moveTo(-r, 0);
  s.lineTo(r, 0);
  s.lineTo(r, base);
  s.absarc(0, base, r, 0, Math.PI, false);
  s.lineTo(-r, 0);
  return new THREE.ShapeGeometry(s, 14);
}

export function glassworksModel(withSales: boolean) {
  const group = new THREE.Group();
  group.name = 'Ember Glassworks';
  group.position.set(GLASSWORKS.x, -0.14, GLASSWORKS.z);
  const b = new Builder();
  // Only the hot shop has a fired-clay floor. The walk bends around its open west side.
  b.slab(
    [
      [-6.05, -3.2],
      [-5.42, -3.85],
      [4.85, -3.85],
      [5.88, -2.72],
      [5.88, 2.75],
      [4.84, 3.88],
      [-4.98, 3.88],
      [-6.05, 2.94],
    ],
    0.09,
    0xc7ae87,
    0,
    0.006,
    0,
  );
  for (let row = 0; row < 10; row++)
    for (let col = 0; col < 11; col++) {
      const x = -4.97 + col * 0.94 + (row % 2) * 0.45,
        z = -2.95 + row * 0.67;
      b.box(0.91, 0.016, 0.64, [0xc7a180, 0xd4b390, 0xceaa89, 0xd9b995][(col * 3 + row) % 4], x, 0.096, z);
    }
  b.box(1.45, 0.035, 7.92, 0xcdba97, -3, 0.018, -9.2);
  b.box(4.52, 0.035, 1.44, 0xcdba97, -4.53, 0.018, -5.42);
  b.box(1.44, 0.035, 7.2, 0xcdba97, -6.05, 0.018, -2.39);
  for (const [x, z] of [
    [-5.6, 4.23],
    [5.3, 3.94],
    [6.1, -2.14],
    [-4.93, -4.23],
  ]) {
    b.cyl(0.62, 0.49, 0.43, 0xaf7754, x, 0.05, z, { seg: 9 });
    b.cyl(0.64, 0.62, 0.1, 0xce9367, x, 0.43, z, { seg: 9 });
    b.push(x, 0.47, z, 1, 0.88);
    grasses(b, 0, 0, 3);
    flowerDrift(b, 0, 0, false, 8);
    b.pop();
  }
  // A shallow sawtooth roof shades the rear gallery; the furnace and bench face the garden.
  for (const x of [-5.1, -0.1, 5.12]) {
    b.box(0.33, 0.25, 0.38, 0x82684c, x, 0.1, -2.62);
    b.box(0.17, 2.84, 0.17, jade, x, 0.32, -2.62);
    b.box(0.12, 0.94, 0.13, jade, x + (x < 0 ? 0.3 : -0.3), 2.32, -2.61, { rz: x < 0 ? -0.62 : 0.62 });
  }
  b.box(11.03, 0.19, 0.16, jade, 0.02, 3.03, -2.6);
  b.box(11.22, 0.15, 2.29, 0x32665c, 0.02, 3.16, -2.76, { rx: -0.12 });
  for (let i = 0; i < 27; i++) b.box(0.036, 0.035, 2.3, 0x628179, -5.36 + i * 0.41, 3.313, -2.76, { rx: -0.12 });
  b.box(11.32, 0.13, 0.1, copper, 0.02, 3.15, -1.61);
  for (const x of [-2.72, 3.02]) b.box(0.1, 0.75, 0.12, copper, x, 3.03, -1.72);
  b.box(6.76, 0.84, 0.17, jade, 0.15, 3.47, -1.72, { r: 0.055 });
  const sign = signMesh('EMBER GLASSWORKS', '#285749', '#fff1d1', 6.5, 0.67);
  sign.position.set(0.15, 3.89, -1.62);
  group.add(sign);
  // Brick kiln and masonry arch. The flame sits behind the lip of a dark firebox.
  const fx = -3.39,
    fz = -0.35;
  b.cyl(1.29, 1.46, 0.22, 0x7e6652, fx, 0.12, fz, { seg: 16 });
  for (let row = 0; row < 6; row++)
    for (let i = 0; i < 17; i++) {
      const t = ((i + (row % 2) * 0.5) * Math.PI * 2) / 17,
        r = 1.13;
      b.box(
        0.433,
        0.222,
        0.23,
        palette[(i + row * 3) % 5],
        fx + Math.sin(t) * r,
        0.34 + row * 0.232,
        fz + Math.cos(t) * r,
        { ry: t },
      );
    }
  b.dome(1.26, 0xb26848, fx, 1.68, fz, Math.PI / 2, { sy: 0.52, seg: 16 });
  for (const y of [0.58, 1.48])
    b.lathe(
      [
        [1.27, 0],
        [1.27, 0.052],
      ],
      iron,
      fx,
      y,
      fz,
      { seg: 18 },
    );
  b.cyl(0.34, 0.48, 0.52, copper, fx, 2.2, fz, { seg: 12 });
  b.cyl(0.26, 0.3, 1.37, iron, fx, 2.68, fz, { seg: 12 });
  b.cone(0.5, 0.32, 0x57625a, fx, 4.12, fz, { seg: 12 });
  const mz = fz + 1.3;
  b.custom(arch(1.59, 1.3), iron, fx, 0.49, mz);
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI) / 8;
    b.box(
      0.3,
      0.31,
      0.36,
      i === 4 ? 0xe4aa78 : palette[(i + 2) % 5],
      fx + 0.86 * Math.cos(a),
      0.91 + 0.85 * Math.sin(a),
      mz + 0.03,
      { rz: a - Math.PI / 2, r: 0.018 },
    );
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 2; i++) b.box(0.31, 0.26, 0.36, 0xb97650, fx + 0.86 * side, 0.43 + i * 0.26, mz + 0.03);
  b.box(2.13, 0.18, 0.91, 0x83604b, fx, 0.34, mz + 0.16, { r: 0.04 });
  const fireMaterial = new THREE.MeshBasicMaterial({ color: 0x873716 });
  const fire = new THREE.Mesh(arch(1.17, 0.89), fireMaterial);
  fire.position.set(fx, 0.54, mz + 0.025);
  group.add(fire);
  const flames: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const shape = new THREE.Shape(),
      w = 0.19,
      h = [0.38, 0.63, 0.52, 0.71, 0.4][i];
    shape.moveTo(-w, 0);
    shape.quadraticCurveTo(-0.25, h * 0.33, -0.02, h * 0.59);
    shape.quadraticCurveTo(0.1, h * 0.76, 0.035, h);
    shape.quadraticCurveTo(0.27, h * 0.59, 0.15, 0.23);
    shape.quadraticCurveTo(0.22, 0.08, w, 0);
    const flame = new THREE.Mesh(
      new THREE.ShapeGeometry(shape, 7),
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0xf4913a : 0xffbb56 }),
    );
    flame.position.set(fx - 0.4 + i * 0.2, 0.56, mz + 0.045 + i * 0.003);
    group.add(flame);
    flames.push(flame);
  }
  b.box(1.35, 0.12, 0.15, iron, fx, 0.48, mz + 0.08);
  const coals = new Builder();
  for (let i = 0; i < 6; i++)
    coals.sphere(0.105, 0xffc46a, fx - 0.48 + i * 0.184, 0.6, mz + 0.1, { sy: 0.66, seg: 7 });
  group.add(coals.mesh(MAT.glow, false));
  // Rollers, blowpipes, jacks and coloured frit on the working bench.
  for (const x of [-1.48, 1.48]) for (const z of [-0.16, 1.13]) b.box(0.14, 0.87, 0.14, iron, x, 0.12, z);
  b.box(3.35, 0.18, 1.63, wood, 0, 0.91, 0.49, { r: 0.04 });
  for (const x of [-1.3, 0.81]) {
    for (const z of [0.27, 0.75]) b.box(0.1, 0.16, 0.1, iron, x, 1.075, z);
    b.cyl(0.082, 0.082, 0.53, 0x657475, x, 1.2, 0.52, { rx: Math.PI / 2, seg: 10 });
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.68 + i * 0.28;
    b.box(0.045, 0.042, 0.58, 0x394d4a, x, 1.1, 0.91, { ry: i * 0.12 });
  }
  for (const [i, c] of (Object.keys(glassColors) as GlassColor[]).entries()) {
    const x = -0.73 + i * 0.58;
    b.cyl(0.25, 0.21, 0.17, 0xd5bd91, x, 1.09, -0.12, { seg: 10 });
    b.cyl(0.209, 0.2, 0.032, glassColors[c].body, x, 1.25, -0.12, { seg: 10 });
  }
  // Finished pieces are displayed to the right. A copper annealing oven sits behind them.
  for (const x of [2.21, 4.85]) for (const z of [-1.39, -0.49]) b.box(0.14, 1.12, 0.14, jade, x, 0.12, z);
  b.box(3.15, 0.14, 1.27, wood, 3.54, 1.13, -0.93, { r: 0.03 });
  b.box(3.15, 0.11, 0.76, 0xbd956d, 3.54, 1.76, -1.43, { r: 0.03 });
  for (const x of [2.26, 4.78]) b.box(0.1, 0.56, 0.1, jade, x, 1.26, -1.52);
  // The ware actually enters the insulated cavity before the side-hinged door closes.
  const oven = 0x476a60;
  for (const side of [-1, 1]) b.box(0.14, 1.22, 1.3, oven, 2.47 + side * 0.68, 0.13, 1.85, { r: 0.035 });
  b.box(1.46, 0.18, 1.3, oven, 2.47, 0.12, 1.85);
  b.box(1.46, 0.13, 1.34, oven, 2.47, 1.27, 1.85, { r: 0.035 });
  b.box(1.22, 0.99, 0.1, 0x59413c, 2.47, 0.29, 1.27);
  b.box(1.2, 0.05, 1.18, 0xa98a73, 2.47, 0.29, 1.87);
  for (const dx of [-0.55, 0.55])
    for (let i = 0; i < 4; i++) b.box(0.045, 0.055, 1.02, 0xb86e45, 2.47 + dx, 0.45 + i * 0.19, 1.87);
  b.box(0.34, 0.29, 0.16, iron, 3.15, 1.09, 2.46, { r: 0.025 });
  b.cyl(0.1, 0.1, 0.045, cream, 3.14, 1.214, 2.58, { rx: Math.PI / 2, seg: 14 });
  b.box(0.016, 0.07, 0.014, iron, 3.12, 1.23, 2.62, { rz: -0.55 });
  const hinge = new THREE.Group(),
    door = new Builder();
  hinge.position.set(3.12, 0, 2.52);
  group.add(hinge);
  for (const x of [-1.1, -0.15]) door.box(0.26, 0.99, 0.11, iron, x, 0.29, 0.01, { r: 0.025 });
  for (const y of [0.3, 0.98]) door.box(1.2, 0.29, 0.11, iron, -0.62, y, 0.01);
  door.box(0.78, 0.44, 0.04, 0x875a44, -0.62, 0.563, 0.025, { r: 0.045 });
  door.box(0.51, 0.046, 0.02, 0xcb9970, -0.66, 0.77, 0.055);
  door.box(0.07, 0.3, 0.14, copper, -1.09, 0.68, 0.105, { r: 0.02 });
  hinge.add(door.mesh());
  // Sample glass lamps let a passer-by recognise the trade from across the road.
  for (const [i, c] of (Object.keys(glassColors) as GlassColor[]).entries()) {
    const x = -1.18 + i * 0.82,
      y = 2.61 + (i % 2) * 0.18;
    b.cyl(0.016, 0.016, 3.17 - y, iron, x, y, -1.93, { seg: 6 });
    b.cyl(0.075, 0.075, 0.11, copper, x, y - 0.08, -1.93, { seg: 8 });
    b.lathe(
      [
        [0.09, 0],
        [0.27, -0.17],
        [0.31, -0.32],
        [0.26, -0.37],
      ],
      glassColors[c].body,
      x,
      y - 0.06,
      -1.93,
      { seg: 12 },
    );
  }
  // Outside seating faces the work, with a clear route around it.
  for (const x of [-3.9, -2.4]) b.box(0.13, 0.48, 0.44, iron, x, 0.04, 3.81);
  b.box(2.1, 0.12, 0.51, wood, -3.15, 0.5, 3.81, { r: 0.03 });
  b.box(2.1, 0.27, 0.09, wood, -3.15, 0.67, 4.01);
  // A little bed of hand-blown glass flowers carries the trade into the garden.
  b.slab(
    [
      [-1.6, -0.1],
      [-1, -0.68],
      [0.12, -0.8],
      [1.25, -0.42],
      [1.64, 0.11],
      [1.11, 0.63],
      [-0.2, 0.74],
      [-1.25, 0.42],
    ],
    0.067,
    0x8b9763,
    5.5,
    0.018,
    4.12,
  );
  for (const [i, c] of (Object.keys(glassColors) as GlassColor[]).entries()) {
    const x = 4.72 + i * 0.68,
      z = 4.19 + (i % 2) * 0.19,
      h = 0.6 + i * 0.17;
    b.cyl(0.022, 0.027, h, 0x577d67, x, 0.05, z, { seg: 7 });
    b.sphere(0.15, 0x718a68, x - 0.08, h * 0.57, z, { sx: 1.2, sy: 0.26, sz: 0.53, rz: 0.5, seg: 7 });
    for (let j = 0; j < 5; j++) {
      const angle = (j * Math.PI * 2) / 5;
      b.sphere(0.14, glassColors[c].body, x + 0.13 * Math.cos(angle), h + 0.07, z + 0.13 * Math.sin(angle), {
        sy: 0.48,
        seg: 7,
      });
    }
    b.sphere(0.077, cream, x, h + 0.095, z, { seg: 7 });
  }
  group.add(b.mesh());
  const rod = new THREE.Group(),
    tool = new Builder();
  tool.cyl(0.032, 0.032, 1.99, iron, -0.84, 0.02, 0, { rz: Math.PI / 2, seg: 8 });
  rod.add(tool.mesh());
  group.add(rod);
  const hotMaterial = new THREE.MeshStandardMaterial({
    color: 0xffa24f,
    emissive: 0xe85a19,
    emissiveIntensity: 0.55,
    roughness: 0.3,
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), hotMaterial);
  rod.add(bulb);
  const sample = new Builder();
  for (const [i, c] of (Object.keys(glassColors) as GlassColor[]).entries())
    vase(sample, c, 2.72 + i * 0.79, 1.87, -1.42, 1.06);
  const glaze = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 82, specular: 0x92b9ae });
  group.add(sample.mesh(glaze));
  const finished = new THREE.Group();
  group.add(finished);
  let shelfKey = '';
  const counter = withSales ? buildGlassCounter(group, vase) : undefined;
  const working = new Map<GlassColor, THREE.Mesh>();
  for (const c of Object.keys(glassColors) as GlassColor[]) {
    const piece = new Builder();
    vase(piece, c, 0, 0, 0);
    const mesh = piece.mesh(glaze.clone());
    working.set(c, mesh);
    group.add(mesh);
  }
  function animate(s: GlassState, now: number) {
    const t = Math.max(0, (now - s.since) / 1000),
      wave = Math.sin(now / 230);
    const displaying = s.phase === 'idle' && s.made > 0 && t < 1.1;
    const order = s.market?.order;
    const lifted = order && !order.paid && now >= order.opened + buyerTimes.pickup ? order.slot : -1;
    const key = s.made + '/' + (s.market?.sold ?? 0) + '/' + Number(displaying) + '/' + lifted;
    if (key !== shelfKey) {
      for (const m of [...finished.children] as THREE.Mesh[]) {
        m.geometry.dispose();
        finished.remove(m);
      }
      const shelf = new Builder(),
        visible = s.shelf.slice(0, s.shelf.length - Number(displaying));
      let count = 0;
      visible.forEach((c, i) => {
        if (i === lifted) return;
        const p = shelfSpot(i);
        vase(shelf, c, p.x, p.y, p.z, 0.74);
        count++;
      });
      if (count) finished.add(shelf.mesh(glaze));
      shelfKey = key;
    }
    fireMaterial.color.setHSL(0.046 + 0.006 * wave, 0.78, 0.28);
    flames.forEach((f, i) => {
      f.scale.y = 0.91 + 0.09 * Math.sin(now / 165 + i * 1.7);
      f.rotation.z = 0.032 * Math.sin(now / 236 + i);
    });
    const gather = s.phase === 'gather' ? ease(t / 1.5) : 1,
      shape = s.phase === 'shape' ? ease(t / 3) : 0;
    const targetX = -0.32,
      targetZ = 0.51;
    rod.visible = s.phase === 'gather' || s.phase === 'shape';
    rod.rotation.y = -0.24 + 0.24 * gather;
    rod.position.set(
      fx + (targetX - fx) * gather,
      1.03 + 0.23 * gather + 0.1 * Math.sin(gather * Math.PI),
      mz + 0.31 + (targetZ - mz - 0.31) * gather,
    );
    bulb.visible = s.phase === 'gather' || (s.phase === 'shape' && shape < 0.58);
    bulb.scale.set(0.54 + 0.63 * (s.phase === 'shape' ? shape : gather), 0.6 + 0.4 * shape, 0.58 + 0.38 * shape);
    const cooling = s.phase === 'cool',
      approach = cooling ? ease((t - 0.13) / 0.62) : 0,
      inside = cooling ? ease((t - 0.76) / 0.38) : 0;
    const opening = cooling
      ? ease(t / 0.27) * (1 - ease((t - 1.14) / 0.29)) + ease((t - 1.97) / 0.34)
      : displaying
        ? 1 - ease((t - 0.37) / 0.35)
        : 0;
    hinge.rotation.y = opening * 1.53;
    working.forEach((mesh, c) => {
      mesh.visible = c === s.color && ((s.phase === 'shape' && shape >= 0.56) || cooling || displaying);
      if (!mesh.visible) return;
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(0xf16c28);
      mat.emissiveIntensity = displaying ? 0 : cooling ? 0.48 * (1 - ease(t / 2.35)) : 0.7 - 0.22 * shape;
      mesh.rotation.z = s.phase === 'shape' ? ((1 - ease((shape - 0.56) / 0.44)) * Math.PI) / 2 : 0;
      if (displaying) {
        const f = ease(t / 1.1),
          i = s.shelf.length - 1;
        mesh.position.set(
          2.47 + (2.44 + (i % 4) * 0.73 - 2.47) * f,
          0.34 + 0.93 * f + 1.1 * Math.sin(Math.PI * f),
          1.91 + Math.sin(Math.PI * Math.min(1, 2 * f)) * 0.96 + (-2.48 - Math.floor(i / 4) * 0.4) * f,
        );
        mesh.scale.setScalar(1 - 0.26 * f);
      } else {
        mesh.position.set(
          targetX + (2.47 - targetX) * approach,
          1.08 - 0.74 * approach + 0.53 * Math.sin(Math.PI * approach),
          targetZ + (2.9 - targetZ) * approach - 0.99 * inside,
        );
        mesh.scale.setScalar(s.phase === 'shape' ? 0.72 + 0.28 * shape : 1);
      }
    });
  }
  return { group, animate, counter };
}
