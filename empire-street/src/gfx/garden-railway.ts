import * as THREE from 'three';
import { Builder, MAT, disposeObject } from './builder';
import { signMesh } from './labels';
import { flowerDrift, grasses } from './garden-planting';
import { floweringTree, tree } from './models';
import { RAIL, railPath, trackLength, type RailPoint } from '../config/railway';

export function buildRailway(extended: boolean) {
  const scene = new THREE.Group();
  scene.name = 'Garden Railway';
  const { x: cx, z: cz, radius: r } = RAIL,
    ground = -0.14,
    length = trackLength(extended);
  const green = 0x23645b,
    dark = 0x243837,
    cream = 0xf2dfb3,
    brass = 0xd3a45a,
    red = 0xaa493b,
    wood = 0x946c46;
  function place(b: Builder, name: string, x = cx, y = ground, z = cz, shadows = true) {
    const m = b.mesh(undefined, shadows);
    m.name = name;
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  function sign(label: string, bg: string, fg: string, w: number, h: number, x: number, y: number, z: number) {
    const m = signMesh(label, bg, fg, w, h);
    m.position.set(cx + x, ground + y, cz + z);
    scene.add(m);
  }
  const tr = new Builder(),
    verts: number[] = [];
  const samples = Math.ceil(length / 0.55);
  const point = (p: RailPoint, n: number) => [p.x - p.dz * n, 0.061, p.z + p.dx * n];
  for (let i = 0; i < samples; i++) {
    const p = railPath((i * length) / samples, extended),
      q = railPath(((i + 1) * length) / samples, extended);
    const mx = (p.x + q.x) / 2,
      mz = (p.z + q.z) / 2,
      ry = -Math.atan2(q.z - p.z, q.x - p.x);
    if (!(mz > r - 0.012 && mx > 0.28 && mx < 7.02)) {
      const a = point(p, -0.72),
        b = point(p, 0.72),
        c = point(q, -0.72),
        d = point(q, 0.72);
      verts.push(...a, ...b, ...c, ...c, ...b, ...d);
    }
    for (const n of [-0.39, 0.39]) {
      const ax = p.x - p.dz * n,
        az = p.z + p.dx * n,
        bx = q.x - q.dz * n,
        bz = q.z + q.dx * n;
      tr.box(Math.hypot(bx - ax, bz - az) + 0.012, 0.047, 0.074, 0x566362, (ax + bx) / 2, 0.118, (az + bz) / 2, {
        ry,
      });
    }
  }
  const bedGeo = new THREE.BufferGeometry();
  bedGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  bedGeo.computeVertexNormals();
  const ballastMaterial = new THREE.MeshLambertMaterial({ color: 0xa99c83 });
  const ballast = new THREE.Mesh(bedGeo, ballastMaterial);
  ballast.position.set(cx, ground, cz);
  ballast.receiveShadow = true;
  scene.add(ballast);
  const ties = Math.round(length / 0.49);
  for (let i = 0; i < ties; i++) {
    const p = railPath((i * length) / ties, extended);
    tr.box(0.154, 0.065, 1.155, i % 5 === 0 ? 0x967a5b : 0x7e6853, p.x, 0.058, p.z, {
      ry: -Math.atan2(p.dz, p.dx),
    });
  }
  place(tr, 'Garden railway track', cx, ground, cz, false);
  const st = new Builder(),
    pz = -6.55,
    px = -1.65;
  // The approach lines up with the existing opening in the hedge. The cycle lane is beyond it.
  st.box(1.82, 0.05, 7.05, 0xcaba98, 0.42, 0.012, -11.3);
  for (let i = 0; i < 12; i++) st.box(1.72, 0.022, 0.052, 0xd8c9aa, 0.42, 0.062, -14.52 + i * 0.56);
  st.box(12.55, 0.26, 2.22, 0xab8561, px, 0, pz, { r: 0.09 });
  st.box(12.65, 0.06, 2.27, 0xd4bb89, px, 0.26, pz, { r: 0.04 });
  for (let i = 0; i < 30; i++)
    st.box(0.397, 0.035, 2.14, i % 4 === 0 ? 0xbf986a : 0xcaa777, px - 6.07 + i * 0.417, 0.323, pz);
  st.box(12.46, 0.019, 0.11, cream, px, 0.362, pz + 1.01);
  st.box(2.08, 0.11, 0.4, 0xa98468, 0.42, 0.04, pz - 1.28);
  st.box(2.0, 0.15, 0.35, 0xceb68e, 0.42, 0.142, pz - 1.17);
  // Small ticket office: wood siding, a real service window, sill and a ridged pitched roof.
  const kx = -5.65,
    kz = pz - 0.2;
  st.box(3.18, 0.68, 1.65, green, kx, 0.35, kz, { r: 0.025 });
  st.box(3.1, 1.55, 0.09, green, kx, 0.66, kz - 0.76);
  for (const side of [-1, 1]) {
    st.box(0.1, 1.66, 1.54, green, kx + side * 1.52, 0.54, kz);
    st.box(0.56, 1.12, 0.08, green, kx + side * 1.255, 0.95, kz + 0.796);
  }
  st.box(3.13, 0.23, 0.11, green, kx, 1.845, kz + 0.795);
  for (let i = 0; i < 17; i++) st.box(0.033, 0.64, 0.025, 0x417a61, kx - 1.46 + i * 0.185, 0.4, kz + 0.838);
  for (let i = 0; i < 9; i++) st.box(0.025, 1.76, 0.035, 0x3d7360, kx + 1.598, 0.42, kz - 0.72 + i * 0.185);
  for (const x of [-1.51, 1.51])
    for (const z of [-0.78, 0.78]) st.box(0.11, 1.96, 0.11, cream, kx + x, 0.35, kz + z);
  st.box(1.95, 0.83, 0.063, dark, kx, 0.98, kz - 0.22);
  st.box(2.08, 0.07, 0.38, wood, kx, 0.965, kz + 0.91);
  for (const x of [-0.99, 0.99]) st.box(0.065, 0.87, 0.07, cream, kx + x, 1.0, kz + 0.88);
  st.box(2.06, 0.065, 0.079, cream, kx, 1.79, kz + 0.88);
  st.box(0.23, 0.08, 0.14, red, kx - 0.59, 1.04, kz + 0.99);
  st.cyl(0.07, 0.09, 0.09, brass, kx + 0.52, 1.04, kz + 0.99, { seg: 10 });
  st.box(0.035, 1.4, 0.78, 0x744d39, kx + 1.6, 0.36, kz + 0.06);
  st.box(0.031, 0.42, 0.54, 0x354c4c, kx + 1.624, 1.18, kz + 0.06);
  st.sphere(0.045, brass, kx + 1.67, 0.94, kz - 0.18);
  for (const z of [-1, 1]) {
    st.box(3.64, 0.14, 1.3, 0x913d35, kx, 2.39, kz + z * 0.54, { rx: z * 0.39 });
    for (let i = 0; i < 12; i++)
      st.box(0.044, 0.045, 1.28, 0xae5843, kx - 1.6 + i * 0.29, 2.51, kz + z * 0.55, { rx: z * 0.39 });
  }
  st.box(3.73, 0.11, 0.19, red, kx, 2.67, kz, { r: 0.045 });
  st.box(2.72, 0.46, 0.075, cream, kx, 1.87, kz + 0.938);
  sign('GARDEN RAILWAY', '#315b51', '#fff2c7', 2.61, 0.39, kx, 2.1, kz + 0.986);
  sign('TICKETS', '#ead4a2', '#3c5248', 0.88, 0.22, kx + 0.37, 1.68, kz + 0.89);
  // A freestanding station clock and a covered platform bench.
  st.box(0.105, 2.06, 0.105, green, 3.82, 0.34, pz - 0.62);
  st.box(0.64, 0.12, 0.09, green, 3.57, 2.34, pz - 0.62, { r: 0.035 });
  st.cyl(0.28, 0.28, 0.105, green, 3.32, 2.17 - 0.0525, pz - 0.59, { rx: Math.PI / 2, seg: 20 });
  st.cyl(0.245, 0.245, 0.035, cream, 3.32, 2.17 - 0.0175, pz - 0.522, { rx: Math.PI / 2, seg: 20 });
  st.box(0.033, 0.15, 0.03, dark, 3.32, 2.166, pz - 0.49);
  st.box(0.145, 0.029, 0.03, dark, 3.24, 2.16, pz - 0.49);
  for (const x of [-1.56, -0.13]) st.box(0.1, 0.37, 0.31, dark, x, 0.35, pz - 0.45);
  st.box(1.8, 0.09, 0.42, wood, -0.85, 0.7, pz - 0.45);
  st.box(1.8, 0.23, 0.09, 0xb58a58, -0.85, 0.88, pz - 0.6);
  for (const x of [2.55, -8.92]) {
    st.box(0.69, 0.38, 0.63, 0x956a4d, x, 0.04, pz - 0.7, { r: 0.04 });
    flowerDrift(st, x, pz - 0.7, false, Math.round(x + 20));
  }
  for (const [x, z, seed] of [
    [-6, 1.8, 17],
    [4, 2.4, 24],
    [6.2, -0.15, 32],
    [-9.8, 0.1, 12],
    [-4.5, -0.5, 11],
    [8.0, 1.3, 18],
  ]) {
    st.push(x, 0.01, z, seed * 0.2, 0.88);
    grasses(st, 0, 0, seed);
    st.pop();
  }
  // The train crosses a shallow lily pond on its return. Its deck shares the track gauge.
  const pxPond = 3.6,
    pzPond = 3.5;
  const shore = [
    [-3.5, -0.2],
    [-3.15, -1.25],
    [-2.15, -2.08],
    [-0.6, -2.36],
    [0.65, -2.03],
    [2.14, -1.92],
    [3.12, -1.23],
    [3.57, -0.33],
    [3.28, 0.69],
    [2.6, 1.57],
    [1.58, 2.24],
    [0.05, 2.4],
    [-1.66, 2.12],
    [-2.82, 1.5],
    [-3.41, 0.7],
  ];
  for (const [scale, y, tint] of [
    [1.08, 0.016, 0x9b9e65],
    [1.015, 0.032, 0xc4b58b],
    [0.957, 0.043, 0x63a5a1],
    [0.81, 0.048, 0x4a9595],
  ])
    st.slab(
      shore.map(([x, z]) => [x * scale, z * scale]),
      0.006,
      tint,
      pxPond,
      y,
      pzPond,
    );
  for (const [x, z] of [
    [2.2, 2.22],
    [2.67, 2.05],
    [5.25, 3.0],
    [5.52, 2.82],
  ]) {
    st.cyl(0.12, 0.115, 0.016, 0x689966, x, 0.062, z, { seg: 9 });
    st.sphere(0.047, 0xe9b7ae, x + 0.035, 0.095, z, { sy: 0.46, seg: 7 });
  }
  for (const [x, z, sc] of [
    [0.75, 2.19, 0.7],
    [0.19, 3.67, 1.04],
    [6.2, 1.88, 0.82],
    [6.87, 4.29, 0.71],
    [2.21, 5.84, 0.72],
  ]) {
    st.push(x, 0.043, z, x * 0.28, sc);
    for (let j = 0; j < 5; j++) {
      const t = j * 1.26;
      st.box(
        0.032,
        0.33 + j * 0.045,
        0.027,
        j % 2 ? 0x72844f : 0x8b9a58,
        Math.sin(t) * 0.115,
        0,
        Math.cos(t) * 0.11,
        { rz: 0.18 * Math.cos(t), rx: 0.12 * Math.sin(t) },
      );
    }
    st.pop();
  }
  for (const [x, z, sc] of [
    [0.28, 2.68, 0.28],
    [0.59, 2.51, 0.18],
    [6.72, 2.61, 0.26],
    [6.43, 2.45, 0.17],
    [4.65, 5.8, 0.2],
  ])
    st.sphere(sc, 0xaba58c, x, 0.11, z, { sx: 1.25, sy: 0.55, sz: 0.8, seg: 8 });
  for (const side of [-1, 1]) {
    const bridgeZ = r + side * 0.7;
    st.box(6.92, 0.12, 0.13, 0x80583d, pxPond, 0.105, bridgeZ);
    st.box(6.94, 0.08, 0.085, 0xb89262, pxPond, 0.682, bridgeZ, { r: 0.014 });
    st.box(6.88, 0.05, 0.064, 0xb58a5c, pxPond, 0.461, bridgeZ);
    for (const x of [-3.32, -1.66, 0, 1.66, 3.32]) {
      st.box(0.1, 0.67, 0.1, 0x765b40, pxPond + x, 0.063, bridgeZ);
      st.box(0.135, 0.05, 0.135, 0xb99b6e, pxPond + x, 0.725, bridgeZ);
    }
  }
  // Low flowering slopes frame a shady orchard at the two ends of the loop.
  for (const [x, z, sc, rot] of [
    [-5.6, 1.14, 1.14, -0.26],
    [-7.87, -0.22, 0.72, 0.53],
    [-3.21, 1.43, 0.8, 0.25],
    [8.0, -0.6, 0.73, 0.9],
  ]) {
    st.push(x, 0.003, z, rot, sc);
    const bed: [number, number][] = [
      [-1.58, -0.08],
      [-1.18, -0.62],
      [-0.04, -0.8],
      [1.05, -0.49],
      [1.53, 0.08],
      [1.08, 0.57],
      [0.07, 0.68],
      [-1.08, 0.43],
    ];
    st.slab(bed, 0.027, 0x789258, 0, 0.012, 0);
    for (const [fx, fz, seed] of [
      [-0.8, -0.08, 6],
      [-0.16, -0.26, 12],
      [0.55, 0.16, 19],
      [0.21, 0.35, 21],
    ])
      flowerDrift(st, fx, 0.0 + fz, seed % 2 !== 0, seed);
    st.pop();
  }

  floweringTree(st.push(-6.38, 0.018, 1.21), 0.72, 4);
  st.pop();
  tree(st.push(9.03, 0.016, 0.62), 0.68, 7, 'park');
  st.pop();
  st.box(2.88, 0.43, 0.09, cream, -0.59, 1.94, pz - 0.825, { r: 0.035 });
  for (const x of [-1.85, 0.67]) st.box(0.081, 1.65, 0.081, green, x, 0.36, pz - 0.83);
  sign('GARDEN RAILWAY', '#375e51', '#fff1c5', 2.81, 0.36, -0.59, 2.155, pz - 0.765);

  if (extended) {
    const x = RAIL.second;
    st.box(10, 0.22, 2.12, 0xab8561, x - 0.8, 0.02, pz);
    for (let i = 0; i < 24; i++)
      st.box(0.39, 0.06, 2.15, i % 4 === 0 ? 0xbe976d : 0xd5ba91, x - 5.58 + i * 0.416, 0.24, pz);
    st.box(10, 0.025, 0.1, cream, x - 0.8, 0.304, pz + 0.97);
    for (const dx of [-2.4, 1.8]) {
      st.box(0.14, 2.25, 0.14, green, x + dx, 0.26, pz - 0.73);
      st.box(0.36, 0.36, 0.41, wood, x + dx, 0.32, pz - 0.6);
    }
    st.box(5.5, 0.15, 1.94, green, x - 0.3, 2.45, pz - 0.47, { rx: -0.08 });
    st.box(4.35, 0.46, 0.11, cream, x - 0.3, 1.93, pz - 0.76);
    sign('SPARKLE BAY', '#315b51', '#fff2c7', 4.06, 0.4, x - 0.3, 2.16, pz - 0.69);
    st.box(3.7, 0.14, 0.46, wood, x - 0.3, 0.66, pz - 0.66);
    st.box(1.85, 0.05, 7.4, 0xcaba98, x + 3.3, 0.018, -11.37);
  }
  place(st, 'Ticket office and garden platform');
  function diskX(b: Builder, r: number, h: number, c: number, x: number, y: number, z: number) {
    b.cyl(r, r, h, c, x, y - h / 2, z, { rz: Math.PI / 2, seg: 18 });
  }
  function diskZ(b: Builder, r: number, h: number, c: number, x: number, y: number, z: number) {
    b.cyl(r, r, h, c, x, y - h / 2, z, { rx: Math.PI / 2, seg: 14 });
  }
  function wheels(b: Builder, xpos: number[], loco: boolean) {
    for (const x of xpos)
      for (const side of [-1, 1]) {
        const rr = loco ? 0.275 : 0.224,
          y = 0.17 + rr,
          z = side * 0.392;
        diskZ(b, rr, 0.108, 0x343936, x, y, z);
        diskZ(b, rr * 0.78, 0.025, loco ? red : 0x625b4d, x, y, side * 0.462);
        if (loco) {
          b.box(0.036, rr * 1.45, 0.022, 0xd17453, x, y - rr * 0.72, side * 0.485);
          b.box(rr * 1.5, 0.036, 0.022, 0xd17453, x, y - 0.018, side * 0.485);
        }
        diskZ(b, 0.059, 0.03, brass, x, y, side * 0.495);
      }
    if (loco) for (const side of [-1, 1]) b.box(2.01, 0.055, 0.045, 0xc9b280, 0, 0.423, side * 0.526, { r: 0.013 });
  }
  const eng = new Builder();
  wheels(eng, [-1.0, 0, 1.0], true);
  eng.box(2.86, 0.17, 0.92, dark, 0, 0.51, 0, { r: 0.045 });
  for (const side of [-1, 1]) {
    eng.box(0.16, 0.24, 1.07, red, side * 1.38, 0.44, 0, { r: 0.035 });
    diskX(eng, 0.085, 0.16, dark, side * 1.49, 0.53, -0.35);
    diskX(eng, 0.085, 0.16, dark, side * 1.49, 0.53, 0.35);
  }
  diskX(eng, 0.385, 1.68, green, 0.37, 0.97, 0);
  diskX(eng, 0.397, 0.34, dark, 1.08, 0.97, 0);
  diskX(eng, 0.31, 0.07, 0x30423e, 1.28, 0.97, 0);
  for (const x of [-0.31, 0.37, 0.75]) diskX(eng, 0.393, 0.034, brass, x, 0.97, 0);
  eng.cyl(0.128, 0.18, 0.37, dark, 0.918, 1.28, 0, { seg: 14 });
  eng.cyl(0.228, 0.128, 0.212, dark, 0.918, 1.63, 0, { seg: 14 });
  eng.cyl(0.225, 0.225, 0.045, brass, 0.918, 1.835, 0, { seg: 14 });
  eng.cyl(0.172, 0.172, 0.014, 0x282d2a, 0.918, 1.881, 0, { seg: 14 });
  eng.cyl(0.125, 0.135, 0.19, brass, 0.015, 1.31, 0, { seg: 12 });
  eng.dome(0.131, brass, 0.015, 1.49, 0, Math.PI / 2, { seg: 10 });
  diskX(eng, 0.133, 0.13, brass, 1.17, 1.36, 0);
  diskX(eng, 0.106, 0.018, 0xffdf92, 1.24, 1.36, 0);
  eng.box(0.88, 0.39, 0.91, green, -0.84, 0.665, 0, { r: 0.033 });
  for (const x of [-1.23, -0.46]) for (const z of [-0.42, 0.42]) eng.box(0.065, 0.64, 0.065, cream, x, 1.03, z);
  eng.box(1.11, 0.15, 1.13, dark, -0.85, 1.68, 0, { r: 0.055 });
  eng.box(1.1, 0.045, 1.1, green, -0.85, 1.822, 0, { r: 0.023 });
  for (const side of [-1, 1]) {
    eng.box(0.85, 0.038, 0.022, brass, -0.84, 0.965, side * 0.464);
    eng.cyl(0.085, 0.085, 0.025, brass, -0.87, 0.825 - 0.012, side * 0.467, { rx: Math.PI / 2, seg: 12 });
  }
  const locomotive = place(eng, 'Garden steam locomotive');
  function carriage(color: number) {
    const b = new Builder();
    wheels(b, [-0.77, 0.77], false);
    b.box(2.48, 0.15, 0.99, dark, 0, 0.445, 0, { r: 0.038 });
    b.box(2.36, 0.12, 1.08, wood, 0, 0.595, 0, { r: 0.035 });
    b.box(0.35, 0.09, 0.1, dark, 1.31, 0.464, 0);
    for (const x of [-1.1, 1.1]) {
      b.box(0.095, 0.32, 1.04, color, x, 0.7, 0, { r: 0.026 });
      b.box(0.11, 0.047, 1.055, cream, x, 0.995, 0, { r: 0.02 });
    }
    for (const side of [-1, 1]) {
      b.box(2.15, 0.195, 0.07, color, 0, 0.704, side * 0.506, { r: 0.025 });
      b.box(2.17, 0.032, 0.077, brass, 0, 0.844, side * 0.509);
      for (const x of [-0.97, 0, 0.98]) b.box(0.095, 0.28, 0.08, cream, x, 0.716, side * 0.51);
    }
    for (const x of [-0.54, 0.47]) {
      b.box(0.48, 0.087, 0.88, 0xc19a68, x, 0.75, 0, { r: 0.035 });
      b.box(0.074, 0.35, 0.9, 0xae7749, x - 0.28, 0.775, 0, { r: 0.023 });
    }
    return place(b, 'Open passenger carriage');
  }
  const cars = [locomotive, carriage(0xba5141), carriage(green)];
  const smoke: THREE.Mesh<THREE.BufferGeometry, THREE.Material>[] = [];
  for (let i = 0; i < 4; i++) {
    const puff = new Builder();
    puff.sphere(1, 0xf6eddb, 0, 0, 0, { seg: 8, rings: 4 });
    const material = MAT.solid.clone();
    material.transparent = true;
    material.depthWrite = false;
    const cloud = new THREE.Mesh(puff.geometry(), material);
    scene.add(cloud);
    smoke.push(cloud);
  }

  return {
    group: scene,
    cars,
    smoke,
    dispose() {
      disposeObject(scene);
      ballastMaterial.dispose();
      for (const m of smoke) m.material.dispose();
    },
  };
}
