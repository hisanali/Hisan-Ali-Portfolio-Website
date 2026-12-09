/* Fanoos Home: the villa in 3D.
   A cut-away single-storey villa with a garden, pool, gate and solar carport. It draws whatever
   window.Fanoos (the app state, owned by app.js) says: the sun for the chosen hour, each room's
   lights, AC and TV, the pool light, garden lights, the gate and the alarm. It changes nothing
   itself except the selected room, which it sets through Fanoos.select() when a floor is tapped.
   Without WebGL it reports that and app.js draws the flat plan instead. */
import * as THREE from '/templates/lib/three.module.min.js';

const F = window.Fanoos;
const canvas = document.getElementById('gl');
const stage = document.getElementById('stage');
const labels = document.getElementById('labels');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const report = (ok) => { F.gl = ok; document.documentElement.classList.toggle('no-gl', !ok); window.dispatchEvent(new CustomEvent('fanoos:gl', { detail: ok })); };

let renderer = null;
try {
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('no WebGL');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (error) { renderer = null; }

if (!renderer) report(false);
else build();

function build() {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  const W = 16, D = 11; // the house is 16 m wide and 11 m deep; the garden runs to z = -9
  const root = new THREE.Group();
  root.position.set(-W / 2, 0, -D / 2 + 2.5);
  scene.add(root);

  /* ---------- materials ---------- */
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0, ...extra });
  /* a white plaster model: pale walls, light timber, a few quiet colours */
  const M = {
    ground: mat('#d9cdb8'), lawn: mat('#8f9a63', { roughness: 1 }), road: mat('#a29b90'), paver: mat('#e8dfcf'),
    wallOut: mat('#f4efe6'), wallIn: mat('#fbf8f2'), wallTop: mat('#e3d9c8'),
    oak: mat('#d4b48c'), walnut: mat('#8c6a4f'), tile: mat('#ece7de', { roughness: 0.5 }), marble: mat('#f4f1ec', { roughness: 0.3 }),
    rug: mat('#b4644a'), rug2: mat('#6d7a80'), sofa: mat('#ece3d3'), sofa2: mat('#9b9183'), cushion: mat('#c4542b'),
    bed: mat('#f8f5ef'), blanket: mat('#a9b4b0'), blanket2: mat('#d9a58f'), dark: mat('#3a352e'), steel: mat('#c5c2bb', { metalness: 0.4, roughness: 0.4 }),
    leaf: mat('#6f7d45'), trunk: mat('#9a7d5c'), pot: mat('#c27a55'), glassTop: mat('#b9cfcf', { roughness: 0.1, transparent: true, opacity: 0.55 }),
    car: mat('#efece6', { metalness: 0.3, roughness: 0.35 }), tyre: mat('#2a2722'), panel: mat('#2d3440', { metalness: 0.4, roughness: 0.3 }),
    gate: mat('#3a352e', { metalness: 0.4, roughness: 0.5 }), majlis: mat('#b0563b'), gold: mat('#c99a4e', { metalness: 0.6, roughness: 0.35 }),
  };
  const floorMat = { majlis: mat('#e9dcc4'), living: M.oak.clone(), kitchen: M.tile.clone(), master: mat('#cfae86'), kids: mat('#e2cba8'), bath: mat('#e6e6e0', { roughness: 0.4 }), study: mat('#bf9e78') };

  const box = (w, h, d, m, x, y, z, parent = root, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const cyl = (rt, rb, h, m, x, y, z, parent = root, seg = 16) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
    mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  /* ---------- ground, garden, pool ---------- */
  box(60, 0.2, 50, M.ground, W / 2, -0.12, 3, root, false);
  box(W + 2, 0.06, 9, M.lawn, W / 2 - 3.2, -0.01, -4.6, root, false).scale.x = 0.62;
  box(4.2, 0.07, 9.4, M.paver, 13.6, -0.005, -4.6, root, false); // driveway
  box(2.2, 0.07, 4.4, M.paver, 9.1, -0.005, -2.2, root, false); // path to the door
  box(60, 0.05, 4, M.road, W / 2, -0.02, -11.2, root, false);

  // boundary wall with a sliding gate
  const bw = M.wallOut;
  box(11.4, 1.5, 0.25, bw, 5.7 - 0.6, 0.75, -9.2);
  box(0.25, 1.5, 20.4, bw, -0.6, 0.75, 1);
  box(0.25, 1.5, 20.4, bw, 16.6, 0.75, 1);
  box(17.2, 1.5, 0.25, bw, 8, 0.75, 11.2);
  box(0.45, 1.8, 0.45, M.wallTop, 11.3, 0.9, -9.2);
  box(0.45, 1.8, 0.45, M.wallTop, 16.6, 0.9, -9.2);
  const gate = new THREE.Group();
  gate.position.set(11.55, 0, -9.2);
  root.add(gate);
  for (let i = 0; i < 2; i++) {
    const leaf = new THREE.Group();
    leaf.position.x = i * 2.45;
    gate.add(leaf);
    box(2.45, 0.08, 0.08, M.gate, 1.225, 1.45, 0, leaf);
    box(2.45, 0.08, 0.08, M.gate, 1.225, 0.12, 0, leaf);
    for (let b = 0; b < 12; b++) box(0.05, 1.35, 0.05, M.gate, 0.1 + b * 0.205, 0.78, 0, leaf);
  }

  // pool with its own light
  box(7.4, 0.3, 3.8, M.marble, 4.6, 0.02, -5.2, root, false);
  const waterMat = new THREE.MeshStandardMaterial({ color: '#7fb6b5', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9, emissive: new THREE.Color('#000000') });
  box(6.8, 0.06, 3.2, waterMat, 4.6, 0.18, -5.2, root, false);
  const poolLight = new THREE.PointLight('#4fd4ff', 0, 9, 2);
  poolLight.position.set(4.6, 0.6, -5.2);
  root.add(poolLight);
  for (const x of [1.6, 2.7]) { // loungers
    box(0.7, 0.12, 1.9, M.sofa, x, 0.3, -1.9);
    box(0.7, 0.5, 0.12, M.sofa, x, 0.5, -1.0).rotation.x = -0.5;
  }
  cyl(0.04, 0.04, 2.2, M.steel, 3.6, 1.1, -1.6);
  cyl(0.02, 1.1, 0.35, mat('#f0d6a8'), 3.6, 2.2, -1.6);

  // palms
  const palm = (x, z, h = 3.4) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    const t = cyl(0.12, 0.2, h, M.trunk, 0, h / 2, 0, g, 8); t.rotation.z = 0.06;
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2, 4), M.leaf);
      leaf.position.set(0, h + 0.05, 0);
      leaf.rotation.set(1.15, (i / 7) * Math.PI * 2, 0, 'YXZ');
      leaf.translateY(0.9);
      leaf.castShadow = true;
      g.add(leaf);
    }
  };
  palm(-0.0, -8.2); palm(9.6, -8.2, 3.9); palm(0.2, 10.2, 3);

  // garden lights: bollards that glow
  const bollardGlow = new THREE.MeshStandardMaterial({ color: '#fff3d6', emissive: new THREE.Color('#ffcf7a'), emissiveIntensity: 0 });
  const gardenLights = [];
  for (const [x, z] of [[8.1, -1], [8.1, -3.4], [10.1, -1], [10.1, -3.4], [12.1, -8.6], [15.6, -8.6], [0.4, -8.6], [0.4, -2]]) {
    box(0.14, 0.55, 0.14, M.dark, x, 0.27, z);
    box(0.16, 0.1, 0.16, bollardGlow, x, 0.6, z, root, false);
    const l = new THREE.PointLight('#ffcf7a', 0, 4, 2); l.position.set(x, 0.75, z); root.add(l); gardenLights.push(l);
  }

  // solar carport with a car under it
  for (const [x, z] of [[11.8, -7.6], [15.4, -7.6], [11.8, -3.2], [15.4, -3.2]]) cyl(0.06, 0.06, 2.6, M.steel, x, 1.3, z);
  const roof = new THREE.Group(); roof.position.set(13.6, 2.7, -5.4); roof.rotation.x = -0.12; root.add(roof);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) box(1.15, 0.05, 1.45, M.panel, -1.75 + j * 1.2 + 0.0, 0, -2.25 + i * 1.5, roof);
  const car = new THREE.Group(); car.position.set(13.6, 0, -5.5); root.add(car);
  box(1.8, 0.55, 4.3, M.car, 0, 0.55, 0, car);
  box(1.6, 0.5, 2.2, M.car, 0, 1.05, 0.25, car);
  box(1.62, 0.36, 2.0, M.glassTop, 0, 1.08, 0.25, car, false);
  for (const [x, z] of [[-0.85, 1.4], [0.85, 1.4], [-0.85, -1.4], [0.85, -1.4]]) { const w = cyl(0.33, 0.33, 0.25, M.tyre, x, 0.33, z, car, 14); w.rotation.z = Math.PI / 2; }

  /* ---------- the house: floors, cut-away walls, furniture ---------- */
  const H = 1.15; // cut-away wall height
  const floors = [];
  const roomBits = {};
  for (const r of F.rooms) {
    const f = box(r.w, 0.12, r.d, floorMat[r.id], r.x + r.w / 2, 0.06, r.z + r.d / 2, root, false);
    f.userData.room = r.id;
    floors.push(f);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(r.w - 0.3, r.d - 0.3), new THREE.MeshBasicMaterial({ color: '#f0a43a', transparent: true, opacity: 0, depthWrite: false }));
    glow.rotation.x = -Math.PI / 2; glow.position.set(r.x + r.w / 2, 0.125, r.z + r.d / 2);
    root.add(glow);
    const light = new THREE.PointLight('#ffd39a', 0, Math.max(r.w, r.d) * 1.6, 1.6);
    light.position.set(r.x + r.w / 2, 2.5, r.z + r.d / 2);
    root.add(light);
    roomBits[r.id] = { floor: f, glow, light, level: 0, ac: null, acOn: 0, tv: null, tvOn: 0 };
  }

  const wall = (x1, z1, x2, z2, gaps = [], outer = false) => {
    const horizontal = z1 === z2;
    const len = horizontal ? x2 - x1 : z2 - z1;
    const t = outer ? 0.26 : 0.14;
    const cuts = [0, ...gaps.flat(), len];
    for (let i = 0; i < cuts.length; i += 2) {
      const a = cuts[i], b = cuts[i + 1];
      if (b - a < 0.05) continue;
      const mid = (a + b) / 2;
      const w = horizontal ? b - a : t, d = horizontal ? t : b - a;
      const x = horizontal ? x1 + mid : x1, z = horizontal ? z1 : z1 + mid;
      box(w, H, d, outer ? M.wallOut : M.wallIn, x, H / 2 + 0.06, z);
      box(w + 0.01, 0.04, d + 0.01, M.wallTop, x, H + 0.08, z, root, false);
    }
  };
  // outside walls (with the front door and a terrace opening)
  wall(0, 0, 16, 0, [[2.2, 4.2], [8.6, 9.8]], true);
  wall(0, 11, 16, 11, [], true);
  wall(0, 0, 0, 11, [], true);
  wall(16, 0, 16, 11, [], true);
  // inside walls
  wall(0, 5, 16, 5, [[4, 5], [8, 9], [12, 13]]);
  wall(6, 0, 6, 5, [[2, 3.2]]);
  wall(12, 0, 12, 5, [[1, 4]]);
  wall(6, 5, 6, 11);
  wall(11, 5, 11, 11, [[4, 5]]);
  wall(11, 8, 16, 8, [[1, 2]]);
  // big front glazing either side of the door
  const glass = new THREE.MeshStandardMaterial({ color: '#bfe1ee', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.28 });
  box(2, H, 0.05, glass, 3.2, H / 2 + 0.06, 0, root, false);

  /* furniture, room by room */
  const R = Object.fromEntries(F.rooms.map((r) => [r.id, r]));
  // majlis: floor seating around three walls, a rug and a coffee table
  {
    const r = R.majlis;
    box(5.4, 0.3, 0.75, M.majlis, r.x + 3, 0.27, r.z + r.d - 0.6);
    box(0.75, 0.3, 3.6, M.majlis, r.x + 0.55, 0.27, r.z + 2.6);
    box(0.75, 0.3, 3.6, M.majlis, r.x + 5.45, 0.27, r.z + 2.6);
    box(5.4, 0.45, 0.18, M.majlis, r.x + 3, 0.5, r.z + r.d - 0.25);
    box(3.2, 0.03, 2.4, M.rug, r.x + 3, 0.13, r.z + 2.5, root, false);
    box(1.6, 0.3, 0.8, M.walnut, r.x + 3, 0.28, r.z + 2.5);
    cyl(0.12, 0.16, 0.36, M.gold, r.x + 3, 0.6, r.z + 2.5, root, 10); // dallah-shaped incense burner
  }
  // living: L sofa, TV wall, dining table
  {
    const r = R.living;
    box(3, 0.45, 0.9, M.sofa2, r.x + 2.2, 0.35, r.z + 3.9);
    box(0.9, 0.45, 2.2, M.sofa2, r.x + 0.9, 0.35, r.z + 2.4);
    for (const dx of [1.4, 2.4, 3.2]) box(0.5, 0.35, 0.18, M.cushion, r.x + dx, 0.75, r.z + 4.2);
    box(2.6, 0.03, 1.8, M.rug2, r.x + 2.4, 0.13, r.z + 2.4, root, false);
    box(1.2, 0.3, 0.7, M.walnut, r.x + 2.4, 0.3, r.z + 2.4);
    box(2.2, 0.45, 0.45, M.walnut, r.x + 2.4, 0.3, r.z + 0.4);
    const tvMat = new THREE.MeshStandardMaterial({ color: '#0d0f14', emissive: new THREE.Color('#5fb8ff'), emissiveIntensity: 0, roughness: 0.2 });
    const tv = box(1.9, 1.05, 0.06, tvMat, r.x + 2.4, 1.1, r.z + 0.45);
    roomBits.living.tv = tv;
    box(1.4, 0.06, 1, M.oak, r.x + 5, 0.75, r.z + 3.7);
    for (const dz of [3.2, 4.2]) for (const dx of [4.6, 5.4]) box(0.38, 0.45, 0.38, M.sofa, r.x + dx, 0.3, r.z + dz);
  }
  // kitchen: counters, island, fridge
  {
    const r = R.kitchen;
    box(0.65, 0.9, 4.4, M.marble, r.x + r.w - 0.45, 0.5, r.z + 2.5);
    box(3.2, 0.9, 0.65, M.marble, r.x + 2.2, 0.5, r.z + r.d - 0.45);
    box(1.8, 0.9, 0.9, M.walnut, r.x + 1.9, 0.5, r.z + 2.4);
    box(0.8, 1.15, 0.7, M.steel, r.x + r.w - 0.5, 0.65, r.z + 0.55);
    for (const dx of [1.3, 2.0, 2.6]) cyl(0.2, 0.2, 0.06, M.dark, r.x + dx, 0.72, r.z + 1.6, root, 12);
  }
  // main bedroom: bed, wardrobe, TV
  {
    const r = R.master;
    box(2, 0.45, 2.2, M.bed, r.x + 3, 0.35, r.z + r.d - 1.5);
    box(2.05, 0.08, 1.5, M.blanket, r.x + 3, 0.6, r.z + r.d - 1.75);
    box(2.2, 0.9, 0.14, M.walnut, r.x + 3, 0.6, r.z + r.d - 0.35);
    for (const dx of [2.3, 3.7]) box(0.55, 0.12, 0.35, M.bed, r.x + dx, 0.64, r.z + r.d - 0.7);
    for (const dx of [1.5, 4.5]) box(0.5, 0.5, 0.45, M.walnut, r.x + dx, 0.32, r.z + r.d - 0.5);
    box(0.6, 1.1, 2.4, M.oak, r.x + 0.45, 0.62, r.z + 2);
    const tvMat = new THREE.MeshStandardMaterial({ color: '#0d0f14', emissive: new THREE.Color('#ff9a6a'), emissiveIntensity: 0, roughness: 0.2 });
    roomBits.master.tv = box(1.3, 0.75, 0.05, tvMat, r.x + 3, 1.0, r.z + 0.55);
    box(1.4, 0.4, 0.4, M.walnut, r.x + 3, 0.27, r.z + 0.4);
  }
  // kids room: two beds, toys, desk
  {
    const r = R.kids;
    for (const dx of [1, 4]) {
      box(1, 0.4, 2, M.bed, r.x + dx, 0.32, r.z + r.d - 1.2);
      box(1.02, 0.07, 1.3, dx === 1 ? M.blanket2 : M.blanket, r.x + dx, 0.55, r.z + r.d - 1.45);
    }
    box(1.6, 0.06, 0.6, M.oak, r.x + 2.5, 0.75, r.z + 0.5);
    box(1.8, 0.03, 1.8, mat('#f2c14e'), r.x + 2.5, 0.13, r.z + 2.6, root, false);
    for (const [dx, dz, c] of [[2.1, 2.4, '#e0503c'], [2.6, 2.9, '#3c7be0'], [3, 2.3, '#4cc28a']]) box(0.3, 0.3, 0.3, mat(c), r.x + dx, 0.27, r.z + dz);
  }
  // bathroom: tub, vanity
  {
    const r = R.bath;
    box(1.8, 0.55, 0.85, M.marble, r.x + 1.3, 0.38, r.z + 0.75);
    box(1.6, 0.05, 0.65, mat('#9fd6e8', { roughness: 0.1 }), r.x + 1.3, 0.64, r.z + 0.75, root, false);
    box(1.5, 0.85, 0.55, M.walnut, r.x + 3.8, 0.48, r.z + 2.55);
  }
  // study: desk, chair, shelf
  {
    const r = R.study;
    box(1.8, 0.06, 0.75, M.walnut, r.x + 2.5, 0.75, r.z + 2.4);
    box(0.5, 0.45, 0.5, M.dark, r.x + 2.5, 0.35, r.z + 1.7);
    box(0.5, 0.35, 0.05, mat('#20242c', { emissive: new THREE.Color('#9ad1ff'), emissiveIntensity: 0.25 }), r.x + 2.5, 1.0, r.z + 2.6);
    box(0.4, 1.1, 2, M.oak, r.x + 4.6, 0.62, r.z + 1.4);
  }
  // plants
  for (const [x, z] of [[0.5, 0.5], [5.5, 0.5], [11.4, 0.5], [6.4, 10.5], [15.5, 10.5]]) {
    cyl(0.2, 0.16, 0.4, M.pot, x, 0.3, z, root, 10);
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 0), M.leaf); b.position.set(x, 0.75, z); b.castShadow = true; root.add(b);
  }

  /* AC units: a slim box on the back wall of each room with a strip that glows cold */
  for (const r of F.rooms) {
    if (!r.hasAc) continue;
    const stripMat = new THREE.MeshStandardMaterial({ color: '#dfe7ef', emissive: new THREE.Color('#5fd0ff'), emissiveIntensity: 0 });
    const onLeft = r.id === 'study' || r.id === 'bath';
    const unit = new THREE.Group();
    if (onLeft) unit.position.set(r.x + r.w - 0.2, 0.95, r.z + r.d / 2), unit.rotation.y = -Math.PI / 2;
    else unit.position.set(r.x + r.w / 2 + (r.id === 'kitchen' ? 0 : r.w / 4), 0.95, r.z + r.d - 0.18), unit.rotation.y = Math.PI;
    if (r.id === 'majlis') unit.position.set(r.x + 0.22, 0.95, r.z + 1.2), unit.rotation.y = Math.PI / 2;
    root.add(unit);
    box(0.9, 0.24, 0.18, M.wallIn, 0, 0, 0, unit);
    box(0.8, 0.03, 0.02, stripMat, 0, -0.06, -0.1, unit, false);
    // cold air: a few small flakes that drift out
    const flakes = [];
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#bfeaff', transparent: true, opacity: 0, depthWrite: false }));
      s.userData.phase = i / 6; unit.add(s); flakes.push(s);
    }
    roomBits[r.id].ac = { strip: stripMat, flakes };
  }

  /* the alarm: a line around the plot that glows when the home is armed */
  const fencePts = [[-0.6, -9.2], [16.6, -9.2], [16.6, 11.2], [-0.6, 11.2], [-0.6, -9.2]].map(([x, z]) => new THREE.Vector3(x, 1.56, z));
  const alarmMat = new THREE.LineBasicMaterial({ color: '#ff5d6c', transparent: true, opacity: 0 });
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(fencePts), alarmMat));

  /* ---------- sky, sun, stars ---------- */
  const hemi = new THREE.HemisphereLight('#f3ece0', '#b59a74', 0.6);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff2dc', 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const moon = new THREE.DirectionalLight('#9db4ff', 0.0);
  moon.position.set(-14, 20, 10);
  scene.add(moon);
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 700; i++) {
    const a = Math.random() * Math.PI * 2, e = Math.random() * 0.9 + 0.08, rad = 90;
    starPos.push(Math.cos(a) * Math.cos(e) * rad, Math.sin(e) * rad, Math.sin(a) * Math.cos(e) * rad);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.5, transparent: true, opacity: 0, depthWrite: false });
  scene.add(new THREE.Points(starGeo, starMat));
  scene.fog = new THREE.Fog('#efe9dd', 45, 110);

  const skyStops = [ // hour → sky colour
    [0, '#14161c'], [5.3, '#1d1f27'], [6.3, '#e8b48f'], [7.4, '#ece4d4'], [12, '#efe9dd'], [16.6, '#ece2cf'], [17.6, '#e9a27a'], [18.4, '#4a3a3a'], [19.4, '#1c1d24'], [24, '#14161c'],
  ].map(([h, c]) => [h, new THREE.Color(c)]);
  const sky = new THREE.Color();
  const skyAt = (h) => {
    for (let i = 1; i < skyStops.length; i++) if (h <= skyStops[i][0]) {
      const [h0, c0] = skyStops[i - 1], [h1, c1] = skyStops[i];
      return sky.copy(c0).lerp(c1, (h - h0) / (h1 - h0));
    }
    return sky.copy(skyStops[0][1]);
  };

  /* ---------- camera: drag to turn, wheel or pinch to zoom, tap a floor to pick a room ---------- */
  const HOME = () => (stage.clientWidth / stage.clientHeight < 0.9 ? 40 : 41);
  const view = { az: -0.62, el: 0.84, dist: 41, tx: 0, tz: -2.5, goal: { az: -0.62, el: 0.84, dist: 41, tx: 0, tz: -2.5 } };
  const toWorld = (r) => new THREE.Vector3(r.x + r.w / 2 + root.position.x, 0, r.z + r.d / 2 + root.position.z);
  F.onSelect.push((id) => {
    const r = R[id];
    if (!r) Object.assign(view.goal, { tx: 0, tz: -2.5, dist: HOME(), el: 0.84 });
    else { const p = toWorld(r); Object.assign(view.goal, { tx: p.x, tz: p.z, dist: HOME() * 0.64, el: 0.92 }); }
  });
  F.onView.push((what) => {
    if (what === 'gate') Object.assign(view.goal, { tx: 5, tz: -10, dist: HOME() * 0.6, el: 0.55, az: -0.35 });
    if (what === 'energy') Object.assign(view.goal, { tx: 3, tz: -6, dist: HOME() * 0.75, el: 0.62 });
    if (what === 'home') Object.assign(view.goal, { tx: 0, tz: -2.5, dist: HOME(), el: 0.84 });
  });

  const ray = new THREE.Raycaster();
  const ptr = new Map();
  let drag = null, pinch = 0;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptr.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0 };
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drag = null; }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!ptr.has(e.pointerId)) return;
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptr.size === 2) {
      const [a, b] = [...ptr.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) view.goal.dist = THREE.MathUtils.clamp(view.goal.dist * (pinch / d), 10, 70);
      pinch = d;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX; drag.y = e.clientY;
    view.goal.az -= dx * 0.006;
    view.goal.el = THREE.MathUtils.clamp(view.goal.el + dy * 0.004, 0.32, 1.32);
    stage.classList.add('turned');
  });
  const up = (e) => {
    if (!ptr.has(e.pointerId)) return;
    ptr.delete(e.pointerId);
    if (ptr.size < 2) pinch = 0;
    if (drag && drag.moved < 8 && e.type === 'pointerup') {
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1), camera);
      const hit = ray.intersectObjects(floors, false)[0];
      F.select(hit ? hit.object.userData.room : null);
    }
    drag = null;
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); view.goal.dist = THREE.MathUtils.clamp(view.goal.dist * (1 + Math.sign(e.deltaY) * 0.08), 10, 70); }, { passive: false });

  /* room labels that follow the rooms on screen */
  const chips = {};
  for (const r of F.rooms) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.dataset.room = r.id;
    b.innerHTML = '<em></em><span></span><b></b><i aria-hidden="true"></i>';
    b.querySelector('em').textContent = String(F.rooms.indexOf(r) + 1).padStart(2, '0');
    b.querySelector('span').textContent = r.name;
    b.addEventListener('click', () => F.select(F.selected === r.id ? null : r.id));
    labels.append(b);
    chips[r.id] = b;
  }
  const tmp = new THREE.Vector3();

  /* ---------- size ---------- */
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 44 : 34;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();
  view.dist = view.goal.dist = HOME();

  /* ---------- draw loop ---------- */
  const clock = new THREE.Clock();
  const warmCol = new THREE.Color('#ffb15c'), coolCol = new THREE.Color('#e9f1ff'), col = new THREE.Color();
  let gateX = F.gateOpen ? 1 : 0, alarmA = 0, visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(stage);

  const frame = () => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const k = still ? 1 : 1 - Math.pow(0.002, dt);

    // camera
    for (const key of ['az', 'el', 'dist', 'tx', 'tz']) view[key] += (view.goal[key] - view[key]) * k;
    camera.position.set(view.tx + Math.sin(view.az) * Math.cos(view.el) * view.dist, Math.sin(view.el) * view.dist, view.tz - Math.cos(view.az) * Math.cos(view.el) * view.dist);
    camera.lookAt(view.tx, 0, view.tz);

    // sun and sky for the hour
    const hr = F.hour;
    const s = F.sunAt(hr); // { el (0..1 when up), az (radians) }
    const dark = F.darkness(hr);
    sun.position.set(Math.cos(s.az) * 30, Math.max(s.el, 0.02) * 40 + 2, -Math.sin(s.az) * 22 - 8);
    sun.intensity = 2.6 * Math.min(1, s.el * 3.2);
    sun.color.set(s.el < 0.25 ? '#ffc48a' : '#fff4e2');
    sun.castShadow = s.el > 0.02;
    hemi.intensity = 0.16 + 0.5 * (1 - dark);
    hemi.color.set(dark > 0.6 ? '#4a4f6a' : '#f3ece0');
    moon.intensity = 0.35 * dark;
    starMat.opacity = Math.max(0, dark - 0.35) * 1.4;
    skyAt(hr);
    scene.background = sky; scene.fog.color.copy(sky);
    scene.fog.near = view.dist * 1.02; scene.fog.far = view.dist * 1.75;
    renderer.toneMappingExposure = 1.05 + dark * 0.35;

    // rooms
    for (const r of F.rooms) {
      const b = roomBits[r.id];
      const target = r.light.on ? r.light.dim / 100 : 0;
      b.level += (target - b.level) * (still ? 1 : 1 - Math.pow(0.001, dt));
      col.copy(coolCol).lerp(warmCol, r.light.warm / 100);
      b.light.color.copy(col);
      b.light.intensity = b.level * (14 + dark * 22);
      b.glow.material.color.copy(col);
      b.glow.material.opacity = b.level * (0.05 + dark * 0.2) + (F.selected === r.id ? 0.14 : 0);
      if (F.selected === r.id && !r.light.on) b.glow.material.color.set('#c4542b');
      if (b.ac) {
      b.acOn += ((r.ac.on ? 1 : 0) - b.acOn) * k;
      b.ac.strip.emissiveIntensity = b.acOn * 2.2;
      for (const f of b.ac.flakes) {
        const p = (t * 0.35 + f.userData.phase) % 1;
        f.position.set(Math.sin(p * 9 + f.userData.phase * 20) * 0.35, -0.15 - p * 0.7, -0.2 - p * 1.1);
        f.material.opacity = still ? 0 : b.acOn * (1 - p) * 0.8;
      }
      }
      if (b.tv) {
        b.tvOn += ((r.tv ? 1 : 0) - b.tvOn) * k;
        b.tv.material.emissiveIntensity = b.tvOn * (1.2 + (still ? 0 : Math.sin(t * 3.1) * 0.25 + Math.sin(t * 7.3) * 0.15));
        b.tv.material.emissive.setHSL((t * 0.03) % 1, 0.55, 0.55);
      }
      // the chip over the room
      tmp.set(r.x + r.w / 2, 0.2, r.z + r.d / 2).add(root.position).project(camera);
      const chip = chips[r.id];
      const x = (tmp.x * 0.5 + 0.5) * stage.clientWidth, y = (-tmp.y * 0.5 + 0.5) * stage.clientHeight;
      chip.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      chip.classList.toggle('on', r.light.on);
      chip.classList.toggle('cool', r.ac.on);
      chip.classList.toggle('sel', F.selected === r.id);
      chip.setAttribute('aria-pressed', String(F.selected === r.id));
      chip.querySelector('b').textContent = `${r.temp.toFixed(0)}°`;
    }

    // pool, garden, gate, alarm
    const poolOn = F.pool.light;
    poolLight.color.set(F.pool.colour);
    poolLight.intensity = poolOn ? 6 + dark * 10 : 0;
    waterMat.emissive.set(poolOn ? F.pool.colour : '#000000');
    waterMat.emissiveIntensity = poolOn ? 0.35 + dark * 0.6 + (still ? 0 : Math.sin(t * 2) * 0.06) : 0;
    const gOn = F.garden.on ? 1 : 0;
    bollardGlow.emissiveIntensity = gOn * (0.6 + dark * 2.4);
    for (const l of gardenLights) l.intensity = gOn * dark * 3.2;
    gateX += ((F.gateOpen ? 1 : 0) - gateX) * (still ? 1 : 1 - Math.pow(0.15, dt));
    gate.children[0].position.set(-gateX * 2.6, 0, Math.min(1, gateX * 3) * 0.22);
    gate.children[1].position.set(2.45 - gateX * 5.05, 0, Math.min(1, gateX * 3) * 0.34);
    const armed = F.security.mode !== 'off';
    alarmA += ((armed ? 1 : 0) - alarmA) * k;
    alarmMat.opacity = alarmA * (still ? 0.8 : 0.45 + Math.sin(t * 2.4) * 0.35);
    alarmMat.color.set(F.security.mode === 'away' ? '#c4542b' : '#f0a43a');

    renderer.render(scene, camera);
  };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); report(false); });
  report(true);
  frame();
}
