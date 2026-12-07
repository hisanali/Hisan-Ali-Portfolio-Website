/* Forma: a courtyard house that assembles itself as you scroll.
   Blueprint lines on a grid → plinth, columns and slabs rise → walls, mashrabiya screens and glass
   → lit at dusk with soft shadows. The camera arcs around it; four design ideas can be focused.
   Everything is built from primitives in code. Renders on demand, pauses off screen and in hidden tabs. */
import * as THREE from '/templates/lib/three.module.min.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return 1 - Math.pow(1 - t, 3); };
const lerp = (a, b, t) => a + (b - a) * t;

// camera path over scroll progress: [p, theta, phi, distance factor, target y]
const KEYS = [
  [0.00, -0.55, 0.05, 1.02, 0.0],
  [0.08, -0.52, 0.09, 1.00, 0.0],
  [0.20, -0.36, 0.55, 0.98, 1.4],
  [0.44, 0.02, 1.00, 0.94, 3.0],
  [0.66, 0.42, 1.15, 0.92, 3.4],
  [0.84, 0.70, 1.19, 0.92, 3.6],
  [1.00, 0.80, 1.16, 0.94, 3.6],
];
export const SPOTS = {
  court: { at: [0, 5.2, -1.2], pose: { theta: 0.38, phi: 0.66, r: 0.74, tx: 0, ty: 2.2, tz: 0 } },
  vent: { at: [12.4, 2.4, 1], pose: { theta: 1.12, phi: 1.12, r: 0.8, tx: 2, ty: 3.2, tz: 0 } },
  shade: { at: [12.6, 8.15, 9.7], pose: { theta: 0.3, phi: 1.3, r: 0.78, tx: 1, ty: 4, tz: 2 } },
  screen: { at: [-7.2, 5.9, 8.45], pose: { theta: -0.22, phi: 1.32, r: 0.56, tx: -3.5, ty: 5, tz: 4 } },
};

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export function startBuilding({ canvas, host, reduce, onReady, onFail, onFrame }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('no gl');
  } catch (_) { onFail(); return null; }
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 400);
  const root = new THREE.Group(); scene.add(root);
  const anims = [];
  const anim = (o, a, b, kind, extra = {}) => { anims.push({ o, a, b, kind, base: o.position.clone(), ...extra }); return o; };

  // ---------- materials ----------
  const C = (h) => new THREE.Color(h);
  const matSlab = new THREE.MeshStandardMaterial({ color: '#f1efea', roughness: 0.93 });
  const matCol = new THREE.MeshStandardMaterial({ color: '#dcd8d0', roughness: 0.9 });
  const matWall = new THREE.MeshStandardMaterial({ color: '#e5e2db', roughness: 0.96 });
  const matPlinth = new THREE.MeshStandardMaterial({ color: '#cfcac1', roughness: 0.97 });
  const matGlass = new THREE.MeshStandardMaterial({ color: '#7f949c', roughness: 0.06, metalness: 0.5, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const matGlow = new THREE.MeshStandardMaterial({ color: '#ece6dc', roughness: 0.9, emissive: '#ffb06a', emissiveIntensity: 0, side: THREE.DoubleSide });
  const matEdge = new THREE.LineBasicMaterial({ color: '#2a2926', transparent: true, opacity: 0.5 });
  const matWater = new THREE.MeshStandardMaterial({ color: '#9aaab0', roughness: 0.08, metalness: 0.35, emissive: '#2c4650', emissiveIntensity: 0 });
  const matLeaf = new THREE.MeshStandardMaterial({ color: '#98a08d', roughness: 0.9, flatShading: true });
  const matTrunk = new THREE.MeshStandardMaterial({ color: '#6f675d', roughness: 1 });
  const matPerson = new THREE.MeshStandardMaterial({ color: '#2b2a28', roughness: 0.8 });

  const lattice = canvasTex(256, 256, (x) => {
    x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#fff'; x.fillStyle = '#fff'; x.lineCap = 'square';
    x.lineWidth = 15; x.beginPath();
    for (let a = -256; a <= 256; a += 128) { x.moveTo(a, 0); x.lineTo(a + 256, 256); }
    for (let a = 0; a <= 512; a += 128) { x.moveTo(a, 0); x.lineTo(a - 256, 256); }
    x.stroke();
    x.lineWidth = 7; x.beginPath();
    for (let a = 0; a <= 256; a += 128) { x.moveTo(a, 0); x.lineTo(a, 256); x.moveTo(0, a); x.lineTo(256, a); }
    x.stroke();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      if ((i + j) % 2 === 0) continue;
      x.save(); x.translate(i * 64, j * 64); x.rotate(Math.PI / 4); x.fillRect(-11, -11, 22, 22); x.restore();
    }
    x.fillStyle = '#000';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      if ((i + j) % 2 === 0) continue;
      x.beginPath(); x.arc(i * 64, j * 64, 5, 0, Math.PI * 2); x.fill();
    }
  });
  lattice.wrapS = lattice.wrapT = THREE.RepeatWrapping;
  lattice.repeat.set(3, 4.4);
  lattice.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const matScreen = new THREE.MeshStandardMaterial({ color: '#c3936a', roughness: 0.75, alphaMap: lattice, alphaTest: 0.5, side: THREE.DoubleSide, emissive: '#8a4a22', emissiveIntensity: 0 });

  // ---------- helpers ----------
  const edgeCache = new Map();
  const edgesOf = (geo, key) => {
    if (key && edgeCache.has(key)) return edgeCache.get(key);
    const e = new THREE.EdgesGeometry(geo, 20); if (key) edgeCache.set(key, e); return e;
  };
  const boxGeo = new Map();
  const getBox = (w, h, d) => {
    const k = `${w}|${h}|${d}`;
    if (!boxGeo.has(k)) { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); boxGeo.set(k, g); }
    return boxGeo.get(k);
  };
  const box = (w, h, d, mat, x, y, z, edges = true, parent = root) => {
    const geo = getBox(w, h, d);
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    if (edges) m.add(new THREE.LineSegments(edgesOf(geo, `${w}|${h}|${d}`), matEdge));
    parent.add(m); return m;
  };
  const rectShape = (x0, x1, z0, z1, hole) => {
    const s = new THREE.Shape();
    s.moveTo(x0, z0); s.lineTo(x1, z0); s.lineTo(x1, z1); s.lineTo(x0, z1); s.lineTo(x0, z0);
    if (hole) { const [a, b, c, d] = hole; const p = new THREE.Path(); p.moveTo(a, c); p.lineTo(a, d); p.lineTo(b, d); p.lineTo(b, c); p.lineTo(a, c); s.holes.push(p); }
    return s;
  };
  const slab = (x0, x1, z0, z1, hole, t, y, mat = matSlab) => {
    const geo = new THREE.ExtrudeGeometry(rectShape(x0, x1, z0, z1, hole), { depth: t, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = m.receiveShadow = true;
    m.add(new THREE.LineSegments(edgesOf(geo), matEdge));
    root.add(m); return m;
  };
  const plane = (w, h, mat, x, y, z, ry = 0) => {
    const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.y = ry; root.add(m); return m;
  };

  // ---------- ground + grid ----------
  const groundAlpha = canvasTex(256, 256, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#fff'); g.addColorStop(1, '#000');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  });
  const matGround = new THREE.MeshStandardMaterial({ color: '#f2f0eb', roughness: 1, alphaMap: groundAlpha, transparent: true, depthWrite: false });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), matGround);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const gridPts = [];
  for (let i = -36; i <= 36; i += 2) {
    for (let k = -36; k < 36; k += 4) { gridPts.push(i, 0, k, i, 0, k + 4, k, 0, i, k + 4, 0, i); }
  }
  const gridGeo = new THREE.BufferGeometry(); gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  const gridMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uColor: { value: C('#7d786f') }, uOpacity: { value: 0.5 } },
    vertexShader: 'varying float vD; void main(){ vD = length(position.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; varying float vD; void main(){ gl_FragColor = vec4(uColor, uOpacity * (1.0 - smoothstep(12.0, 34.0, vD))); \n#include <colorspace_fragment>\n }',
  });
  const grid = new THREE.LineSegments(gridGeo, gridMat); grid.position.y = 0.012; scene.add(grid);

  // ---------- blueprint lines (drawn in on arrival) ----------
  const bp = [];
  const seg = (x1, z1, x2, z2) => bp.push(x1, 0, z1, x2, 0, z2);
  const rect = (x0, x1, z0, z1) => { seg(x0, z0, x1, z0); seg(x1, z0, x1, z1); seg(x1, z1, x0, z1); seg(x0, z1, x0, z0); };
  rect(-12, 12, -8, 8);
  rect(-3.2, 3.2, -3.2, 3.2);
  const XS = [-11.6, -7.6, -3.6, 3.6, 7.6, 11.6], ZS = [-7.6, -3.6, 3.6, 7.6];
  for (const z of ZS) for (const x of XS) rect(x - 0.18, x + 0.18, z - 0.18, z + 0.18);
  seg(-7.6, -8, -7.6, -3.2); seg(7.6, 3.2, 7.6, 8); seg(7.6, -3.6, 12, -3.6); seg(-12, 3.6, -7.6, 3.6);
  for (let z = -7.4; z <= -4.4; z += 0.3) seg(8.2, z, 11.2, z);
  rect(-10, -2, 9, 10.6);
  seg(-12, 11.4, 12, 11.4); for (const x of [-12, ...XS, 12]) seg(x - 0.2, 11.6, x + 0.2, 11.2);
  seg(14.6, -8, 14.6, 8); for (const z of [-8, ...ZS, 8]) seg(14.4, z + 0.2, 14.8, z - 0.2);
  // north arrow
  seg(-16, 7, -16, 4.6); seg(-16, 4.6, -16.6, 5.6); seg(-16, 4.6, -15.4, 5.6);
  const bpGeo = new THREE.BufferGeometry(); bpGeo.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3));
  const bpMat = new THREE.LineBasicMaterial({ color: '#1f1e1c', transparent: true, opacity: 0.85 });
  const blue = new THREE.LineSegments(bpGeo, bpMat); blue.position.y = 0.03; scene.add(blue);
  const bpCount = bp.length / 3;

  const ax = [];
  for (const x of XS) ax.push(x, 0, -10.4, x, 0, 10.2);
  for (const z of ZS) ax.push(-14.2, 0, z, 13.6, 0, z);
  ax.push(-13.5, 0, -9.6, 13.5, 0, -9.6, 13.5, 0, -9.6, 13.5, 0, 9.6, 13.5, 0, 9.6, -13.5, 0, 9.6, -13.5, 0, 9.6, -13.5, 0, -9.6);
  const axGeo = new THREE.BufferGeometry(); axGeo.setAttribute('position', new THREE.Float32BufferAttribute(ax, 3));
  const axMat = new THREE.LineDashedMaterial({ color: '#b4532a', dashSize: 0.55, gapSize: 0.3, transparent: true, opacity: 0.9 });
  const axes = new THREE.LineSegments(axGeo, axMat); axes.computeLineDistances(); axes.position.y = 0.035; scene.add(axes);
  const axCount = ax.length / 3;

  const labels = [];
  const label = (txt, x, z, s = 1.15, ring = true) => {
    const t = canvasTex(128, 128, (c) => {
      c.clearRect(0, 0, 128, 128);
      if (ring) { c.strokeStyle = '#b4532a'; c.lineWidth = 6; c.beginPath(); c.arc(64, 64, 50, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = ring ? '#b4532a' : '#1f1e1c'; c.font = `500 ${ring ? 52 : 34}px ui-monospace, Menlo, monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(txt, 64, 66);
    });
    t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0 }));
    sp.position.set(x, 0.4, z); sp.scale.setScalar(s); scene.add(sp); labels.push(sp); return sp;
  };
  'ABCDEF'.split('').forEach((l, i) => label(l, XS[i], -11.2));
  ZS.forEach((z, i) => label(String(i + 1), -15, z));
  label('24 000', 0, 12.3, 2.4, false); label('N', -16, 7.8, 1.2, false);

  // ---------- structure ----------
  const GF = 0.5, S1 = 3.9, S1T = 0.35, FF = S1 + S1T, RF = 7.6, RT = 0.4;
  const plinth = box(26, GF, 20.5, matPlinth, 0, 0, 0.75);
  anim(plinth, 0.2, 0.25, 'rise');
  const pool = new THREE.Mesh(new THREE.BoxGeometry(8, 0.06, 1.6), matWater);
  pool.position.set(-6, GF + 0.005, 9.8); pool.receiveShadow = true; root.add(pool);
  anim(pool, 0.7, 0.78, 'grow');

  const colG = [], colF = [];
  let i = 0;
  for (const z of ZS) for (const x of XS) {
    const d = (Math.abs(x) + Math.abs(z)) / 20;
    colG.push(anim(box(0.36, S1 - GF, 0.36, matCol, x, GF, z), 0.23 + d * 0.05, 0.3 + d * 0.05, 'rise'));
    colF.push(anim(box(0.36, RF - FF, 0.36, matCol, x, FF, z), 0.32 + d * 0.04, 0.38 + d * 0.04, 'rise'));
    i++;
  }
  const slab1 = slab(-12, 12, -8, 8, [-3.2, 3.2, -3.2, 3.2], S1T, S1);
  anim(slab1, 0.29, 0.34, 'drop', { h: 7 });
  const roof = slab(-13.5, 13.5, -9.6, 9.6, [-3.2, 3.2, -3.2, 3.2], RT, RF);
  anim(roof, 0.38, 0.44, 'drop', { h: 8 });
  for (let k = 0; k < 9; k++) {
    const z = -2.8 + k * 0.7;
    anim(box(6.8, 0.32, 0.12, matSlab, 0, RF + RT, z), 0.6 + k * 0.006, 0.65 + k * 0.006, 'drop', { h: 5 });
  }

  // ---------- envelope ----------
  const H1 = S1 - GF, H2 = RF - FF;
  const W = 0.3;
  const walls = [];
  walls.push(box(24, H1, W, matWall, 0, GF, -7.85));
  walls.push(box(W, H1, 16, matWall, -11.85, GF, 0));
  for (const [z0, z1] of [[-8, -1.6], [-0.4, 2.4], [3.6, 8]]) walls.push(box(W, H1, z1 - z0, matWall, 11.85, GF, (z0 + z1) / 2));
  walls.push(box(24, H2, W, matWall, 0, FF, -7.85));
  walls.push(box(W, H2, 16, matWall, -11.85, FF, 0));
  for (const [z0, z1] of [[-8, -2], [2, 8]]) walls.push(box(W, H2, z1 - z0, matWall, 11.85, FF, (z0 + z1) / 2));
  walls.forEach((w, k) => anim(w, 0.44 + (k % 5) * 0.012, 0.52 + (k % 5) * 0.012, 'rise'));

  const glass = [];
  glass.push(plane(23.2, H1, matGlass, 0, GF, 7.92));
  glass.push(plane(23.2, H2, matGlass, 0, FF, 7.92));
  glass.push(plane(4, H2, matGlass, 11.86, FF, 0, Math.PI / 2));
  for (const [y, h] of [[GF, H1], [FF, H2]]) {
    glass.push(plane(6.4, h, matGlass, 0, y, 3.25));
    glass.push(plane(6.4, h, matGlass, 0, y, -3.25));
    glass.push(plane(6.4, h, matGlass, 3.25, y, 0, Math.PI / 2));
    glass.push(plane(6.4, h, matGlass, -3.25, y, 0, Math.PI / 2));
  }
  glass.forEach((g) => { g.renderOrder = 2; });

  // mullions on the front glass
  for (let x = -11.6; x <= 11.7; x += 1.93) {
    anim(box(0.06, H1, 0.08, matCol, x, GF, 7.95, false), 0.5, 0.56, 'rise');
    anim(box(0.06, H2, 0.08, matCol, x, FF, 7.95, false), 0.5, 0.56, 'rise');
  }

  const scrG = new THREE.PlaneGeometry(2.25, 3.3); scrG.translate(0, 1.65, 0);
  const screens = [];
  const screen = (x, y, z, a, b) => {
    const m = new THREE.Mesh(scrG, matScreen); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    m.customDepthMaterial = undefined; root.add(m);
    const fr = new THREE.LineSegments(edgesOf(scrG, 'scr'), matEdge); m.add(fr);
    screens.push(m); return anim(m, a, b, 'drop', { h: 6 });
  };
  const upper = [-10.35, -8.05, -5.75, -3.45, -1.15, 1.15, 3.45, 5.75, 8.05, 10.35];
  upper.forEach((x, k) => {
    const shift = k === 2 ? 1.05 : k === 6 ? -1.05 : 0;
    screen(x + shift, FF + 0.02, 8.3 + (shift ? 0.14 : 0), 0.54 + k * 0.008, 0.61 + k * 0.008);
  });
  [4.6, 6.85, 9.1].forEach((x, k) => screen(x, GF + 0.05, 8.3, 0.57 + k * 0.01, 0.63 + k * 0.01));

  // interior linings and ceilings that glow at dusk
  const glows = [];
  const ceil = (y, hole) => {
    const g = new THREE.ShapeGeometry(rectShape(-11.7, 11.7, -7.7, 7.7, hole)); g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, matGlow); m.position.y = y; root.add(m); glows.push(m); return m;
  };
  ceil(S1 - 0.01, [-3.3, 3.3, -3.3, 3.3]);
  ceil(RF - 0.01, [-3.3, 3.3, -3.3, 3.3]);
  for (const [y, h] of [[GF, H1], [FF, H2]]) {
    glows.push(plane(23.3, h, matGlow, 0, y, -7.68));
    glows.push(plane(15.3, h, matGlow, -11.68, y, 0, Math.PI / 2));
  }
  glows.forEach((g) => anim(g, 0.46, 0.5, 'rise'));

  // ---------- landscape + people ----------
  const tree = new THREE.Group(); tree.position.set(0.9, GF, -0.7); root.add(tree);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 4.6, 7), matTrunk); trunk.position.y = 2.3; trunk.castShadow = true; tree.add(trunk);
  [[0, 5.1, 0, 1.9], [-0.9, 4.4, 0.6, 1.4], [0.8, 4.6, -0.5, 1.5], [0.1, 6, 0.3, 1.2]].forEach(([x, y, z, r]) => {
    const c = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), matLeaf); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; tree.add(c);
  });
  anim(tree, 0.7, 0.8, 'grow');
  const cwater = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.05, 1.4), matWater); cwater.position.set(-1.2, GF + 0.01, 1.6); root.add(cwater);
  anim(cwater, 0.72, 0.78, 'grow');

  const person = (x, z, ry = 0, s = 1) => {
    const g = new THREE.Group(); g.position.set(x, GF, z); g.rotation.y = ry; g.scale.setScalar(s);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 1.45, 8), matPerson); body.position.y = 0.73;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), matPerson); head.position.y = 1.62;
    body.castShadow = head.castShadow = true; g.add(body, head); root.add(g); return g;
  };
  anim(person(5.2, 10.2), 0.76, 0.84, 'grow');
  anim(person(6, 10.6), 0.77, 0.85, 'grow');
  anim(person(-1.6, -1.6), 0.78, 0.86, 'grow');
  anim(person(-8, 6.2, 0, 0.98), 0.79, 0.87, 'grow');

  // planters on the terrace
  [[-11.4, 10.4], [11, 10.4], [11, -9.2]].forEach(([x, z], k) => {
    const pl = box(1.6, 0.5, 1.6, matPlinth, x, GF, z);
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), matLeaf); bush.position.y = 0.9; bush.castShadow = true; pl.add(bush);
    anim(pl, 0.72 + k * 0.01, 0.8 + k * 0.01, 'grow');
  });

  // ---------- design idea overlays ----------
  const fx = {};
  const flow = (curves, color, n) => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    const tubeM = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, depthWrite: false });
    curves.forEach((c) => g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 70, 0.045, 6, false), tubeM)));
    const dots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13, 1), new THREE.MeshBasicMaterial({ color }), curves.length * n);
    dots.frustumCulled = false; g.add(dots);
    return { g, curves, n, dots, tubeM };
  };
  const V = (a) => a.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const cr = (pts) => new THREE.CatmullRomCurve3(V(pts));
  fx.vent = flow([
    cr([[19, 2.2, -1], [12.4, 2.2, -1], [7, 2.1, -0.6], [2.2, 2.6, -0.2], [0.4, 6.2, 0.1], [0, 12, 0]]),
    cr([[19, 2.2, 3], [12.4, 2.2, 3], [6.5, 2.3, 2], [1.6, 3.1, 1], [-0.4, 7.2, 0], [-1, 12.5, 0]]),
    cr([[5, 2.1, 18], [5, 2.1, 10.4], [3.6, 2.4, 5], [1.4, 3.3, 1.6], [0.5, 7.6, 0], [1, 12, 0.5]]),
    cr([[-4.5, 5.8, 17], [-4.5, 5.8, 10], [-3.6, 5.9, 4.6], [-1.4, 6.9, 1.4], [-0.4, 9.5, 0], [0, 13, 0]]),
  ], '#c8582a', 9);
  fx.court = flow([
    cr([[-1, 13, -1], [-0.6, 8, -0.5], [-0.2, 3, 0], [-2.6, 1.5, 0.2], [-9, 1.3, 0.2]]),
    cr([[1, 13, 1], [0.6, 8, 0.4], [0.3, 3, 0.2], [2.6, 1.5, 0.4], [9, 1.3, 0.5]]),
    cr([[0, 13, -1.2], [0, 8, -0.7], [0, 3, -0.4], [0.2, 1.5, -2.6], [0.3, 1.3, -7]]),
    cr([[0.4, 13, 1.2], [0.3, 8, 0.6], [0.2, 3, 0.4], [0, 1.5, 2.8], [-0.4, 1.3, 7]]),
  ], '#f4f1ea', 8);
  const rays = new THREE.Group(); rays.visible = false; scene.add(rays);
  const rayM = new THREE.MeshBasicMaterial({ color: '#d8662f', transparent: true, opacity: 0.75, depthWrite: false });
  for (const x of [-10, -5.5, -1, 3.5, 8]) {
    rays.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x, 26, 13.6), new THREE.Vector3(x, RF + RT, 9.6)), 1, 0.05, 6), rayM));
    rays.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x, RF + RT, 9.6), new THREE.Vector3(x, GF, 8.1)), 1, 0.03, 6), rayM));
  }
  fx.shade = { g: rays };

  // ---------- light ----------
  const hemi = new THREE.HemisphereLight('#ffffff', '#cfc9bf', 1.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffffff', 2.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 120 });
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const lamps = [new THREE.PointLight('#ffae66', 0, 18, 2), new THREE.PointLight('#ffae66', 0, 18, 2), new THREE.PointLight('#ffb878', 0, 14, 2)];
  lamps[0].position.set(-6, 2.8, 2); lamps[1].position.set(6, 6.4, -2); lamps[2].position.set(0, 2, 0);
  lamps.forEach((l) => scene.add(l));
  const SUN = { day: new THREE.Vector3(-16, 30, 22), dusk: new THREE.Vector3(-34, 7.5, 16), noon: new THREE.Vector3(0, 44, 8) };
  const COL = {
    sunDay: C('#ffffff'), sunDusk: C('#ffa874'), skyDay: C('#ffffff'), skyDusk: C('#8593b5'), gDay: C('#cfc9bf'), gDusk: C('#3b2f2c'),
    groundDay: C('#f2f0eb'), groundDusk: C('#2a2a30'), gridDay: C('#7d786f'), gridDusk: C('#8e8a92'),
  };

  // ---------- state ----------
  let target = 0, disp = 0, intro = reduce.matches ? 1 : 0, introStart = 0;
  let focusId = null, focusAmt = 0, lastFocus = null, shadeAmt = 0, fxTime = 0;
  const cam = { theta: KEYS[0][1], phi: KEYS[0][2], r: KEYS[0][3], tx: 0, ty: 0, tz: 0 };
  let R0 = 40, W0 = 1, H0 = 1, wide = true;
  const look = new THREE.Vector3(), tmpV = new THREE.Vector3(), m4 = new THREE.Matrix4();

  function keyPose(p) {
    let k = 0; while (k < KEYS.length - 2 && p > KEYS[k + 1][0]) k++;
    const a = KEYS[k], b = KEYS[k + 1];
    const t = clamp((p - a[0]) / (b[0] - a[0])), e = t * t * (3 - 2 * t);
    return { theta: lerp(a[1], b[1], e), phi: lerp(a[2], b[2], e), r: lerp(a[3], b[3], e), tx: 0, ty: lerp(a[4], b[4], e), tz: 0 };
  }

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    W0 = w; H0 = h;
    renderer.setSize(w, h, false);
    wide = w >= 900;
    const aspect = w / h;
    camera.fov = wide ? 36 : 42;
    camera.aspect = aspect;
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const useW = wide ? 0.6 : 0.98, useH = wide ? 0.86 : 0.56;
    const dH = 15.5 / (tanV * aspect * useW), dV = 12 / (tanV * useH);
    R0 = Math.max(dH, dV, 28) * 1.2;
    if (wide) camera.setViewOffset(w, h, -w * 0.19, 0, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.17, w, h);
    camera.updateProjectionMatrix();
  }

  function apply(p, dt) {
    const d = ss(0.66, 0.8, p);
    // blueprint
    const draw = Math.min(intro, 1);
    bpGeo.setDrawRange(0, Math.floor(bpCount * ease(0, 1, draw) / 2) * 2);
    axGeo.setDrawRange(0, Math.floor(axCount * ease(0.15, 1, draw) / 2) * 2);
    const bpFade = 1 - ss(0.34, 0.5, p);
    bpMat.opacity = 0.85 * bpFade; axMat.opacity = 0.9 * bpFade;
    blue.visible = axes.visible = bpFade > 0.01;
    labels.forEach((l, k) => { l.material.opacity = bpFade * ss(0.4 + k * 0.04, 0.6 + k * 0.04, draw); l.visible = l.material.opacity > 0.01; });
    // elements
    for (const a of anims) {
      const e = ease(a.a, a.b, p), o = a.o;
      o.visible = e > 0.002;
      if (a.kind === 'rise') o.scale.y = Math.max(0.002, e);
      else if (a.kind === 'drop') o.position.y = a.base.y + (1 - e) * a.h;
      else if (a.kind === 'grow') o.scale.setScalar(Math.max(0.002, e));
    }
    const gl = ss(0.5, 0.6, p);
    matGlass.opacity = 0.36 * gl + 0.12 * d; glass.forEach((g) => { g.visible = gl > 0.01; });
    // light
    const noon = shadeAmt;
    tmpV.copy(SUN.day).lerp(SUN.dusk, d).lerp(SUN.noon, noon);
    sun.position.copy(tmpV);
    sun.color.copy(COL.sunDay).lerp(COL.sunDusk, d * (1 - noon));
    sun.intensity = lerp(2.3, 1.45, d) * (1 - noon) + 2.4 * noon;
    hemi.color.copy(COL.skyDay).lerp(COL.skyDusk, d);
    hemi.groundColor.copy(COL.gDay).lerp(COL.gDusk, d);
    hemi.intensity = lerp(1.5, 0.75, d) + noon * d * 0.4;
    matGround.color.copy(COL.groundDay).lerp(COL.groundDusk, d);
    gridMat.uniforms.uColor.value.copy(COL.gridDay).lerp(COL.gridDusk, d);
    gridMat.uniforms.uOpacity.value = lerp(0.5, 0.16, d) * (1 - 0.5 * ss(0.3, 0.5, p) * (1 - d));
    matEdge.opacity = lerp(0.5, 0.16, d);
    matGlow.emissiveIntensity = d * 1.25;
    matWater.emissiveIntensity = d * 0.9;
    matScreen.emissiveIntensity = d * 0.18;
    lamps[0].intensity = lamps[1].intensity = d * 38; lamps[2].intensity = d * 22;
    // design idea overlays
    for (const id of ['vent', 'court']) {
      const f = fx[id], on = focusId === id && focusAmt > 0.05;
      f.g.visible = on;
      if (!on) continue;
      f.tubeM.opacity = 0.35 * focusAmt;
      let n = 0;
      f.curves.forEach((c, ci) => {
        for (let j = 0; j < f.n; j++) {
          const u = reduce.matches ? (j + 0.5) / f.n : ((fxTime * (id === 'vent' ? 0.11 : 0.07) + j / f.n + ci * 0.13) % 1);
          c.getPointAt(u, tmpV);
          const s = Math.sin(Math.PI * u) * focusAmt;
          m4.makeScale(s, s, s).setPosition(tmpV); f.dots.setMatrixAt(n++, m4);
        }
      });
      f.dots.instanceMatrix.needsUpdate = true;
    }
    rays.visible = focusId === 'shade' && focusAmt > 0.05;
    rayM.opacity = 0.75 * focusAmt;
  }

  function place() {
    const base = keyPose(disp);
    const fp = (focusId || lastFocus) ? SPOTS[focusId || lastFocus].pose : null;
    const f = fp ? focusAmt : 0;
    const k = reduce.matches ? 1 : 0.14;
    for (const key of ['theta', 'phi', 'r', 'tx', 'ty', 'tz']) {
      const want = fp ? lerp(base[key], fp[key], f) : base[key];
      cam[key] += (want - cam[key]) * k;
    }
    const R = R0 * cam.r;
    look.set(cam.tx, cam.ty, cam.tz);
    camera.position.set(look.x + R * Math.sin(cam.phi) * Math.sin(cam.theta), look.y + R * Math.cos(cam.phi), look.z + R * Math.sin(cam.phi) * Math.cos(cam.theta));
    camera.lookAt(look);
    return Math.abs(cam.theta - (fp ? lerp(base.theta, fp.theta, f) : base.theta)) + Math.abs(cam.r - (fp ? lerp(base.r, fp.r, f) : base.r)) + Math.abs(cam.phi - (fp ? lerp(base.phi, fp.phi, f) : base.phi));
  }

  const spotOut = Object.keys(SPOTS).map((id) => ({ id, x: 0, y: 0, on: false }));
  function project() {
    spotOut.forEach((s) => {
      tmpV.fromArray(SPOTS[s.id].at).project(camera);
      s.x = (tmpV.x + 1) / 2 * W0; s.y = (1 - tmpV.y) / 2 * H0; s.on = tmpV.z < 1;
    });
  }

  // ---------- loop ----------
  let raf = 0, last = 0, visible = true, ready = false;
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (intro < 1) { if (!introStart) introStart = now; intro = clamp((now - introStart) / 2200); }
    const k = reduce.matches ? 1 : 1 - Math.pow(0.001, dt);
    disp += (target - disp) * k; if (Math.abs(target - disp) < 0.0003) disp = target;
    const fWant = focusId ? 1 : 0;
    focusAmt += (fWant - focusAmt) * (reduce.matches ? 1 : 1 - Math.pow(0.02, dt)); if (Math.abs(fWant - focusAmt) < 0.002) focusAmt = fWant;
    if (!focusId && focusAmt === 0) lastFocus = null;
    const sWant = focusId === 'shade' ? 1 : 0;
    shadeAmt += (sWant - shadeAmt) * (reduce.matches ? 1 : 1 - Math.pow(0.03, dt)); if (Math.abs(sWant - shadeAmt) < 0.002) shadeAmt = sWant;
    const moving = (focusId === 'vent' || focusId === 'court') && !reduce.matches;
    if (moving) fxTime += dt;
    apply(disp, dt);
    const camErr = place();
    renderer.render(scene, camera);
    project();
    onFrame && onFrame({ p: disp, spots: spotOut });
    if (!ready) { ready = true; requestAnimationFrame(() => onReady && onReady()); }
    const busy = intro < 1 || disp !== target || camErr > 0.0005 || (focusAmt !== fWant) || (shadeAmt !== sWant) || moving;
    if (busy) kick();
  }
  function kick() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); }

  resize();
  new ResizeObserver(() => { resize(); last = 0; kick(); if (!raf) frame(performance.now()); }).observe(host);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = 0; kick(); } }, { threshold: 0 }).observe(host);
  document.addEventListener('visibilitychange', () => { last = 0; kick(); });
  reduce.addEventListener('change', () => { if (reduce.matches) intro = 1; kick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; onFail(); });

  // first pose without easing
  const p0 = keyPose(0); Object.assign(cam, p0);
  try { frame(performance.now()); } catch (err) { console.warn(err); onFail(); return null; }

  return {
    setProgress(p) { target = clamp(p); kick(); },
    focus(id) { if (id) lastFocus = id; focusId = id; kick(); },
    redraw() { last = 0; kick(); },
  };
}
