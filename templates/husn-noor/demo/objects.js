// Husn Al Noor: the five pieces you can lift out of their cases. Each is built at its real size, sitting on y = 0,
// with hotspots (local position + outward direction) that the viewer pins labels to.
import { THREE, clamp, lerp, rng, ctex, rbox, lathe, tube, merge, Batch } from '/templates/husn-noor/demo/kit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// engraved brass: fine rings and a band of leaves, as a bump texture
function engraving(rows = 6) {
  return ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#303030'; x.lineWidth = 2;
    for (let i = 0; i < rows; i++) { const y = (i + 0.5) * (h / rows); x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    x.lineWidth = 1.5;
    for (let i = 0; i < 16; i++) { const cx = i * 16 + 8, cy = h / 2; x.beginPath(); x.ellipse(cx, cy, 6, 11, 0.5, 0, 7); x.stroke(); }
  }, { srgb: false });
}
function taperTube(pts, r0, r1, seg = 24, radial = 12) {
  const g = tube(pts, 1, seg, radial), P = g.attributes.position, N = g.attributes.normal, uv = g.attributes.uv;
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), false, 'centripetal'), c = V();
  for (let i = 0; i < P.count; i++) {
    const t = uv.getX(i); curve.getPointAt(t, c);
    const r = lerp(r0, r1, t);
    P.setXYZ(i, c.x + N.getX(i) * r, c.y + N.getY(i) * r, c.z + N.getZ(i) * r);
  }
  g.computeVertexNormals();
  return g;
}
const capOf = (g) => g;

export function artefactMats(env) {
  const eng = engraving(7);
  return {
    brass: new THREE.MeshStandardMaterial({ color: 0xd2a24f, metalness: 1, roughness: 0.28, bumpMap: eng, bumpScale: 1.2 }),
    brassPlain: new THREE.MeshStandardMaterial({ color: 0xcf9f4c, metalness: 1, roughness: 0.32 }),
    darkBrass: new THREE.MeshStandardMaterial({ color: 0x8a6430, metalness: 1, roughness: 0.42 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x6b3f22, roughness: 0.62 }),
    woodLight: new THREE.MeshStandardMaterial({ color: 0x9a6a3e, roughness: 0.6 }),
    clay: new THREE.MeshStandardMaterial({ roughness: 0.82 }),
    sail: new THREE.MeshStandardMaterial({ color: 0xeee2c8, roughness: 0.9, side: THREE.DoubleSide }),
    rope: new THREE.MeshStandardMaterial({ color: 0x8c7450, roughness: 1 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.7 }),
  };
}

/* 1. coffee pot (dallah) */
function dallah(M) {
  const B = new Batch(), g = new THREE.Group();
  const prof = [[0, 0], [0.088, 0], [0.093, 0.006], [0.087, 0.015], [0.07, 0.022], [0.076, 0.042], [0.093, 0.07], [0.099, 0.095], [0.091, 0.12], [0.072, 0.14], [0.05, 0.155], [0.047, 0.17], [0.056, 0.186], [0.067, 0.201], [0.071, 0.212], [0.061, 0.217],
    [0.058, 0.222], [0.051, 0.24], [0.037, 0.262], [0.029, 0.286], [0.02, 0.302], [0.012, 0.316], [0.017, 0.323], [0.012, 0.331], [0.004, 0.338], [0, 0.34]];
  B.add(lathe(prof, 48), M.brass);
  [[0.155, 0.051], [0.214, 0.069], [0.021, 0.078]].forEach(([y, r]) => B.add(new THREE.TorusGeometry(r, 0.0035, 8, 48), M.brassPlain, [0, y, 0], [Math.PI / 2, 0, 0]));
  B.add(taperTube([[0.08, 0.075, 0], [0.12, 0.1, 0], [0.155, 0.145, 0], [0.183, 0.2, 0], [0.205, 0.238, 0]], 0.016, 0.006, 32, 12), M.brassPlain);
  B.add(new THREE.ConeGeometry(0.011, 0.03, 12, 1, true), M.brassPlain, [0.212, 0.248, 0], [0, 0, -0.75]);
  B.add(taperTube([[-0.062, 0.205, 0], [-0.11, 0.21, 0], [-0.135, 0.17, 0], [-0.122, 0.12, 0], [-0.092, 0.088, 0]], 0.007, 0.006, 32, 10), M.brassPlain);
  B.add(new THREE.SphereGeometry(0.009, 12, 8), M.brassPlain, [0, 0.343, 0]);
  B.add(rbox(0.02, 0.012, 0.016, 0.003), M.brassPlain, [-0.06, 0.222, 0]);
  B.build(g, { cast: true, receive: true });
  return {
    group: g, h: 0.35, w: 0.36, view: 0.42,
    hot: [
      { id: 'spout', p: V(0.2, 0.235, 0), n: V(1, 0.5, 0) },
      { id: 'lid', p: V(0, 0.315, 0), n: V(0, 1, 0.3) },
      { id: 'body', p: V(0.02, 0.1, 0.095), n: V(0, 0, 1) },
    ],
  };
}

/* 2. carved and studded chest (mandoos) */
function mandoos(M) {
  const B = new Batch(), g = new THREE.Group(), W = 0.42, H = 0.2, D = 0.25;
  B.add(rbox(W, H, D, 0.008), M.wood, [0, 0.03 + H / 2, 0]);
  B.add(rbox(W + 0.012, 0.055, D + 0.012, 0.01), M.wood, [0, 0.03 + H + 0.027, 0]);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => B.add(rbox(0.04, 0.04, 0.04, 0.006), M.wood, [sx * (W / 2 - 0.03), 0.02, sz * (D / 2 - 0.03)]));
  // brass bands on the front, lid and sides
  const fz = D / 2 + 0.003;
  [0.06, 0.19].forEach((y) => B.add(rbox(W - 0.004, 0.012, 0.006, 0.002), M.brassPlain, [0, y, fz]));
  [-0.14, 0.14].forEach((x) => B.add(rbox(0.012, H - 0.01, 0.006, 0.002), M.brassPlain, [x, 0.03 + H / 2, fz]));
  B.add(rbox(W + 0.016, 0.012, 0.008, 0.002), M.brassPlain, [0, 0.03 + H + 0.01, D / 2 + 0.008]);
  // studs: a diamond of pins in each panel
  const stud = new THREE.SphereGeometry(0.0055, 8, 6);
  [-0.21 + 0.035, 0, 0.21 - 0.035].forEach((cx, pi) => {
    const pc = pi === 1 ? 0 : cx * 0.55 + (pi === 0 ? -0.02 : 0.02);
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      if (Math.abs(i) + Math.abs(j) > 3 || (Math.abs(i) + Math.abs(j)) % 2) continue;
      B.add(stud, M.brassPlain, [(pi === 1 ? 0 : pi === 0 ? -0.075 : 0.075) + i * 0.014 * (pi === 1 ? 0.8 : 1), 0.125 + j * 0.016, fz + 0.002]);
    }
    void pc;
  });
  for (let x = -0.19; x <= 0.191; x += 0.019) [0.06, 0.19].forEach((y) => B.add(stud, M.brassPlain, [x, y, fz + 0.005]));
  // hasp and lock plate
  B.add(rbox(0.05, 0.065, 0.008, 0.004), M.brassPlain, [0, 0.215, fz + 0.007]);
  B.add(rbox(0.016, 0.03, 0.01, 0.003), M.dark, [0, 0.205, fz + 0.011]);
  // side handles
  [-1, 1].forEach((s) => B.add(new THREE.TorusGeometry(0.025, 0.004, 6, 18, Math.PI), M.brassPlain, [s * (W / 2 + 0.006), 0.17, 0], [0, Math.PI / 2, Math.PI]));
  B.build(g, { cast: true, receive: true });
  return {
    group: g, h: 0.29, w: 0.44, view: 0.5,
    hot: [
      { id: 'studs', p: V(-0.075, 0.125, fz), n: V(0, 0, 1) },
      { id: 'lock', p: V(0, 0.215, fz + 0.01), n: V(0, 0.2, 1) },
      { id: 'lid', p: V(0.12, 0.29, 0), n: V(0, 1, 0) },
    ],
  };
}

/* 3. water jar with painted bands */
function jar(M) {
  const g = new THREE.Group();
  const paint = ctex(512, 256, (x, w, h) => {
    x.fillStyle = '#b5653c'; x.fillRect(0, 0, w, h);
    const r = rng(9); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${90 + r() * 60},${40 + r() * 30},${20 + r() * 20},.12)`; x.fillRect(r() * w, r() * h, 2, 2); }
    x.fillStyle = '#3a2418';
    [[92, 4], [104, 2], [160, 3], [168, 2]].forEach(([y, t]) => x.fillRect(0, y, w, t));
    for (let i = 0; i < 16; i++) { const cx = i * 32 + 16; x.beginPath(); x.moveTo(cx - 12, 152); x.lineTo(cx, 112); x.lineTo(cx + 12, 152); x.closePath(); x.fill(); x.fillStyle = '#e8d2a6'; x.beginPath(); x.arc(cx, 140, 3, 0, 7); x.fill(); x.fillStyle = '#3a2418'; }
    for (let i = 0; i < 32; i++) { x.beginPath(); x.arc(i * 16 + 8, 64, 3.2, 0, 7); x.fill(); }
  }, { repeat: false });
  const mat = M.clay.clone(); mat.map = paint; mat.color.set(0xffffff);
  const prof = [[0, 0], [0.07, 0], [0.085, 0.012], [0.12, 0.06], [0.165, 0.15], [0.178, 0.22], [0.168, 0.29], [0.13, 0.35], [0.085, 0.385], [0.07, 0.405], [0.074, 0.425], [0.086, 0.44], [0.08, 0.448], [0.066, 0.44], [0.062, 0.41], [0.055, 0.39], [0, 0.39]];
  const body = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 56);
  const B = new Batch(); B.add(body, mat);
  [-1, 1].forEach((s) => B.add(taperTube([[s * 0.13, 0.35, 0], [s * 0.175, 0.37, 0], [s * 0.19, 0.31, 0], [s * 0.165, 0.27, 0]], 0.012, 0.011, 20, 8), mat));
  B.build(g, { cast: true, receive: true });
  return {
    group: g, h: 0.45, w: 0.38, view: 0.52,
    hot: [
      { id: 'band', p: V(0, 0.27, 0.172), n: V(0, 0, 1) },
      { id: 'neck', p: V(0, 0.44, 0.08), n: V(0, 1, 0.6) },
      { id: 'handle', p: V(0.19, 0.32, 0), n: V(1, 0, 0) },
    ],
  };
}

/* 4. astrolabe on a small stand */
function astrolabe(M) {
  const g = new THREE.Group(), B = new Batch(), R = 0.1, cy = 0.17;
  const face = ctex(512, 512, (x, w) => {
    x.fillStyle = '#c99a48'; x.fillRect(0, 0, w, w);
    x.translate(w / 2, w / 2); x.strokeStyle = '#5a3c14'; x.lineWidth = 2;
    for (let i = 0; i < 360; i += 2) { const a = (i * Math.PI) / 180, l = i % 10 === 0 ? 22 : 11; x.beginPath(); x.moveTo(Math.cos(a) * 250, Math.sin(a) * 250); x.lineTo(Math.cos(a) * (250 - l), Math.sin(a) * (250 - l)); x.stroke(); }
    [226, 200, 150, 104, 60].forEach((r) => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); });
    for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(0, 60 + k * 18, 190 - k * 14, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; x.beginPath(); x.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); x.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); x.stroke(); }
  }, { repeat: false });
  const faceMat = new THREE.MeshStandardMaterial({ map: face, metalness: 1, roughness: 0.34, color: 0xffffff });
  // mater (body) with the engraved plate and a raised rim
  const disc = new THREE.CylinderGeometry(R, R, 0.008, 64); disc.rotateX(Math.PI / 2);
  B.add(disc, M.brassPlain, [0, cy, 0]);
  const plate = new THREE.CircleGeometry(R * 0.92, 64); B.add(plate, faceMat, [0, cy, 0.0041]);
  const back = new THREE.CircleGeometry(R * 0.92, 64); B.add(back, faceMat, [0, cy, -0.0041], [0, Math.PI, 0]);
  B.add(new THREE.TorusGeometry(R * 0.96, 0.006, 10, 72), M.brassPlain, [0, cy, 0]);
  // the throne and the shackle ring
  const th = new THREE.Shape(); th.moveTo(-0.03, 0); th.bezierCurveTo(-0.03, 0.02, -0.012, 0.022, -0.01, 0.036); th.lineTo(0.01, 0.036); th.bezierCurveTo(0.012, 0.022, 0.03, 0.02, 0.03, 0); th.closePath();
  const thg = new THREE.ExtrudeGeometry(th, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, bevelSegments: 1 }); thg.translate(0, 0, -0.004);
  B.add(thg, M.brassPlain, [0, cy + R * 0.92, 0]);
  B.add(new THREE.TorusGeometry(0.008, 0.002, 6, 16), M.brassPlain, [0, cy + R + 0.045, 0], [0, Math.PI / 2, 0]);
  B.add(new THREE.TorusGeometry(0.016, 0.0022, 6, 24), M.brassPlain, [0, cy + R + 0.066, 0]);
  // the rete: the pierced star map, with star pointers
  const rz = 0.0075;
  B.add(new THREE.TorusGeometry(R * 0.62, 0.0022, 6, 64), M.darkBrass, [0, cy, rz]);
  B.add(new THREE.TorusGeometry(R * 0.4, 0.002, 6, 48), M.darkBrass, [0, cy + R * 0.22, rz]);
  [[0.2, 0.82], [1.1, 0.74], [2.0, 0.86], [2.9, 0.7], [3.8, 0.8], [4.6, 0.9], [5.5, 0.76]].forEach(([a, r]) => {
    const p0 = [Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5, rz], p1 = [Math.cos(a + 0.18) * R * r, cy + Math.sin(a + 0.18) * R * r, rz];
    B.add(tube([p0, [(p0[0] + p1[0]) / 2 + 0.005, (p0[1] + p1[1]) / 2, rz], p1], 0.0018, 8, 5), M.darkBrass);
    B.add(new THREE.ConeGeometry(0.0035, 0.012, 6), M.darkBrass, p1, [0, 0, a + 0.18 - Math.PI / 2]);
  });
  // the rule and the central pin
  B.add(rbox(R * 1.86, 0.008, 0.002, 0.001), M.darkBrass, [0, cy, rz + 0.003], [0, 0, 0.6]);
  B.add(new THREE.CylinderGeometry(0.005, 0.005, 0.03, 12), M.brassPlain, [0, cy, 0], [Math.PI / 2, 0, 0]);
  // wooden stand
  B.add(rbox(0.16, 0.024, 0.09, 0.006), M.wood, [0, 0.012, 0]);
  B.add(rbox(0.018, 0.08, 0.018, 0.004), M.wood, [0, 0.06, -0.018]);
  B.add(rbox(0.06, 0.012, 0.03, 0.004), M.wood, [0, 0.074, -0.012]);
  B.build(g, { cast: true, receive: true });
  return {
    group: g, h: 0.34, w: 0.22, view: 0.4,
    hot: [
      { id: 'rete', p: V(R * 0.55, cy + R * 0.45, rz), n: V(0, 0, 1) },
      { id: 'throne', p: V(0, cy + R + 0.05, 0.004), n: V(0, 0.4, 1) },
      { id: 'scale', p: V(-R * 0.9, cy - R * 0.3, 0.004), n: V(-0.3, 0, 1) },
    ],
  };
}

/* 5. model dhow under sail */
function dhow(M) {
  const g = new THREE.Group(), B = new Batch(), L = 0.56, N = 24, K = 9;
  // lofted hull: half-width and depth along the length, a raked stem and a square stern
  const hw = (t) => (t < 0.18 ? lerp(0.042, 0.066, t / 0.18) : 0.066 * Math.pow(Math.max(0, 1 - Math.pow((t - 0.18) / 0.82, 2.2)), 0.75)) + 0.0001;
  const dep = (t) => lerp(0.064, 0.05, t);
  const sheer = (t) => 0.1 + 0.025 * Math.pow(Math.abs(t - 0.45) / 0.55, 2) + (t < 0.15 ? (0.15 - t) * 0.12 : 0);
  const xOf = (t) => -L / 2 + t * L + (t > 0.85 ? (t - 0.85) * 0.12 : 0);
  const pos = [], idx = [], uv = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, w = hw(t), d = dep(t), top = sheer(t), x = xOf(t);
    for (let j = 0; j <= K; j++) {
      const s = j / K, a = (s * Math.PI) / 2, yb = top - d - 0.02, y = yb + (top - yb) * (1 - Math.cos(a)) ** 0.9;
      const z = w * Math.sin(a) ** 0.7;
      pos.push(x - (t > 0.9 ? (1 - s) * (t - 0.9) * 0.4 : 0), y, z); uv.push(t * 3, s);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + K + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const half = new THREE.BufferGeometry(); half.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); half.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); half.setIndex(idx); half.computeVertexNormals();
  const other = half.clone(); other.scale(1, 1, -1); const oi = other.index.array; for (let i = 0; i < oi.length; i += 3) { const t = oi[i + 1]; oi[i + 1] = oi[i + 2]; oi[i + 2] = t; } other.computeVertexNormals();
  const hullMat = M.woodLight;
  B.add(half, hullMat); B.add(other, hullMat);
  // deck, stern transom, raised poop deck
  const deck = new THREE.Shape(); const dp = [];
  for (let i = 0; i <= N; i++) dp.push([xOf(i / N), hw(i / N) * 0.97]);
  deck.moveTo(dp[0][0], -dp[0][1]); dp.forEach(([x, w]) => deck.lineTo(x, -w)); for (let i = N; i >= 0; i--) deck.lineTo(dp[i][0], dp[i][1]); deck.closePath();
  const dg = new THREE.ShapeGeometry(deck); dg.rotateX(-Math.PI / 2);
  B.add(dg, M.wood, [0, 0.093, 0]);
  B.add(rbox(0.012, 0.075, 0.09, 0.003), M.wood, [-L / 2 - 0.004, 0.08, 0]);
  B.add(rbox(0.12, 0.022, 0.1, 0.004), M.wood, [-L / 2 + 0.065, 0.11, 0]);
  B.add(rbox(0.004, 0.03, 0.07, 0.001), M.brassPlain, [-L / 2 - 0.011, 0.085, 0]);
  // masts, yard and the lateen sail
  const mast = (x, h, lean) => { B.add(new THREE.CylinderGeometry(0.0035, 0.005, h, 8), M.wood, [x + Math.sin(lean) * h / 2, 0.09 + h / 2, 0], [0, 0, -lean]); return [x + Math.sin(lean) * h, 0.09 + h]; };
  const m1 = mast(0.05, 0.34, 0.12), m2 = mast(-0.16, 0.2, 0.08);
  const sail = (top, len, rise, drop, back) => {
    const a = [top[0] + len * 0.62, top[1] - drop, 0], b = [top[0] - len * 0.38, top[1] + rise, 0], c = [top[0] - back, 0.115, 0];
    B.add(tube([a, [top[0], top[1] + 0.008, 0.002], b], 0.0028, 12, 6), M.wood);
    const G = new THREE.BufferGeometry(), P = [], I = [], U = [], n = 10;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
      const u = i / n, v = j / n, w = 1 - u - v, x = a[0] * w + b[0] * u + c[0] * v, y = a[1] * w + b[1] * u + c[1] * v;
      const belly = 0.03 * Math.sin(Math.PI * Math.min(1, (u + v))) * (1 - v) * 4 * w * (1 - w) * 2;
      P.push(x, y, belly); U.push(u, v);
    }
    let k = 0; const row = [];
    for (let i = 0; i <= n; i++) { row.push(k); k += n - i + 1; }
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const p = row[i] + j, q = row[i + 1] + j; I.push(p, q, p + 1); if (j < n - i - 1) I.push(p + 1, q, q + 1); }
    G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals();
    B.add(G, M.sail);
    B.add(tube([b, c], 0.0008, 6, 4), M.rope); B.add(tube([a, [L / 2 + 0.03, 0.12, 0]], 0.0008, 6, 4), M.rope);
  };
  sail(m1, 0.5, 0.06, 0.1, 0.06); sail(m2, 0.28, 0.035, 0.06, 0.05);
  // stand
  B.add(rbox(0.3, 0.02, 0.08, 0.005), M.wood, [0, 0.01, 0]);
  [-0.09, 0.09].forEach((x) => B.add(rbox(0.02, 0.045, 0.05, 0.004), M.wood, [x, 0.04, 0]));
  B.build(g, { cast: true, receive: true });
  return {
    group: g, h: 0.48, w: 0.62, view: 0.62,
    hot: [
      { id: 'sail', p: V(0.08, 0.3, 0.01), n: V(0, 0, 1) },
      { id: 'stern', p: V(-L / 2 - 0.01, 0.1, 0), n: V(-1, 0.2, 0.4) },
      { id: 'hull', p: V(0.1, 0.06, 0.062), n: V(0, -0.2, 1) },
    ],
  };
}

export const ARTEFACTS = ['dallah', 'mandoos', 'jar', 'astrolabe', 'dhow'];
export function buildArtefacts(M) {
  const f = { dallah, mandoos, jar, astrolabe, dhow };
  return ARTEFACTS.map((id) => ({ id, ...f[id](M) }));
}
