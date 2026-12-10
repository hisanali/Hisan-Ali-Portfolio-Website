/* Fanoos Home: the villa in 3D.
   A single-storey Muscat villa drawn as an architectural model: full-height plaster walls with
   windows and curtains, timber and stone floors, furniture, lamps that glow, a sunken pool, a
   pergola, a carport with solar panels and a car. Walls that stand between the camera and the room
   you are looking at drop away, so you can always see in. It draws whatever window.Fanoos says
   (app.js owns the state) and only ever changes the selected room. Without WebGL it reports that
   and app.js draws a flat plan instead. Every texture is painted here on a canvas: no images. */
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
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 400);
  const H = 2.9; // ceiling height
  const root = new THREE.Group();
  root.position.set(-8, 0, -3);
  scene.add(root);
  const rnd = mulberry(7);

  /* ---------- painted textures ---------- */
  const paint = (size, draw, repeat = [1, 1], color = true) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    t.repeat.set(...repeat);
    return t;
  };
  const noise = (g, s, n, a, tones) => { for (let i = 0; i < n; i++) { g.fillStyle = tones[(rnd() * tones.length) | 0]; g.globalAlpha = a * rnd(); g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2, 1 + rnd() * 2); } g.globalAlpha = 1; };
  const T = {
    oak: paint(1024, (g, s) => { // oak planks, 8 rows, staggered ends, grain
      const rows = 8, h = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = -rnd() * s * 0.5;
        while (x < s) {
          const len = s * (0.45 + rnd() * 0.5);
          const tone = 168 + rnd() * 34;
          g.fillStyle = `rgb(${tone + 30},${tone - 2},${tone - 52})`;
          g.fillRect(x, r * h, len, h);
          for (let k = 0; k < 22; k++) {
            g.strokeStyle = `rgba(${90 + rnd() * 30},${55 + rnd() * 20},25,${0.05 + rnd() * 0.12})`;
            g.lineWidth = 0.6 + rnd() * 1.4;
            g.beginPath();
            const y0 = r * h + rnd() * h;
            g.moveTo(x, y0);
            for (let px = x; px < x + len; px += 40) g.lineTo(px, y0 + Math.sin(px * 0.01 + k) * 2.5);
            g.stroke();
          }
          g.fillStyle = 'rgba(60,35,15,.55)'; g.fillRect(x, r * h, 2, h);
          x += len;
        }
        g.fillStyle = 'rgba(60,35,15,.5)'; g.fillRect(0, r * h, s, 2);
      }
    }),
    tile: paint(512, (g, s) => { // large porcelain tiles
      g.fillStyle = '#d9d4cb'; g.fillRect(0, 0, s, s);
      const n = 2, w = s / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const v = 226 + rnd() * 10;
        g.fillStyle = `rgb(${v},${v - 4},${v - 10})`;
        g.fillRect(i * w + 2, j * w + 2, w - 4, w - 4);
      }
      noise(g, s, 3000, 0.12, ['#b8b0a2', '#ffffff']);
    }),
    marble: paint(1024, (g, s) => {
      g.fillStyle = '#f1eee8'; g.fillRect(0, 0, s, s);
      g.lineCap = 'round';
      for (let i = 0; i < 26; i++) {
        g.strokeStyle = `rgba(${120 + rnd() * 40},${120 + rnd() * 30},${115 + rnd() * 30},${0.08 + rnd() * 0.25})`;
        g.lineWidth = 0.5 + rnd() * 3;
        g.beginPath();
        let x = rnd() * s, y = rnd() * s; g.moveTo(x, y);
        for (let k = 0; k < 8; k++) { x += (rnd() - 0.3) * 160; y += (rnd() - 0.5) * 140; g.quadraticCurveTo(x + rnd() * 50, y + rnd() * 50, x, y); }
        g.stroke();
      }
    }),
    plaster: paint(512, (g, s) => { g.fillStyle = '#f3ede3'; g.fillRect(0, 0, s, s); noise(g, s, 9000, 0.06, ['#d9cfbf', '#ffffff', '#e6dccb']); }),
    stone: paint(512, (g, s) => { // limestone pavers in a running bond
      g.fillStyle = '#b9ab95'; g.fillRect(0, 0, s, s);
      const rows = 4, h = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = r % 2 ? -s / 4 : 0;
        while (x < s) { const v = 214 + rnd() * 16; g.fillStyle = `rgb(${v},${v - 8},${v - 24})`; g.fillRect(x + 2, r * h + 2, s / 2 - 4, h - 4); x += s / 2; }
      }
      noise(g, s, 6000, 0.12, ['#8f826d', '#fff8ea']);
    }),
    pavers: paint(512, (g, s) => { // interlock driveway in herringbone
      g.fillStyle = '#7f776c'; g.fillRect(0, 0, s, s);
      const u = s / 16;
      for (let i = -2; i < 18; i++) for (let j = -2; j < 18; j++) {
        const v = 150 + rnd() * 40; g.fillStyle = `rgb(${v},${v - 10},${v - 22})`;
        if ((i + j) % 2) g.fillRect(i * u + 1, j * u + 1, u * 2 - 2, u - 2); else g.fillRect(i * u + 1, j * u + 1, u - 2, u * 2 - 2);
      }
      noise(g, s, 4000, 0.15, ['#5d564c', '#d8cdbb']);
    }),
    lawn: paint(512, (g, s) => {
      g.fillStyle = '#6f8b3d'; g.fillRect(0, 0, s, s);
      for (let i = 0; i < 14000; i++) { g.strokeStyle = `hsla(${78 + rnd() * 20},${35 + rnd() * 25}%,${28 + rnd() * 22}%,.6)`; g.lineWidth = 1; g.beginPath(); const x = rnd() * s, y = rnd() * s; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 3 - rnd() * 4); g.stroke(); }
    }),
    sand: paint(512, (g, s) => { g.fillStyle = '#d6c6a8'; g.fillRect(0, 0, s, s); noise(g, s, 16000, 0.2, ['#b9a582', '#efe2c8', '#a8946f']); }),
    mosaic: paint(512, (g, s) => {
      const n = 32, w = s / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `hsl(${188 + rnd() * 14},${45 + rnd() * 20}%,${48 + rnd() * 14}%)`; g.fillRect(i * w, j * w, w - 1.2, w - 1.2); }
    }),
    rugRed: paint(512, (g, s) => rug(g, s, ['#8e2f25', '#c9a35c', '#2d2a3a', '#efe4cc'])),
    rugBlue: paint(512, (g, s) => rug(g, s, ['#3e5164', '#d7c9ae', '#a3553c', '#f1eadc'])),
    fabric: paint(256, (g, s) => { g.fillStyle = '#888'; g.fillRect(0, 0, s, s); for (let i = 0; i < s; i += 2) { g.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.05})`; g.fillRect(i, 0, 1, s); g.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.05})`; g.fillRect(0, i, s, 1); } }, [3, 3], false),
    bark: paint(256, (g, s) => { g.fillStyle = '#8b6e4e'; g.fillRect(0, 0, s, s); for (let y = 0; y < s; y += 9) { g.fillStyle = `rgba(60,42,25,${0.3 + rnd() * 0.3})`; g.fillRect(0, y, s, 3); } noise(g, s, 3000, 0.25, ['#5a4430', '#b39573']); }),
    panel: paint(256, (g, s) => { g.fillStyle = '#1b2433'; g.fillRect(0, 0, s, s); g.strokeStyle = '#7c8aa0'; g.lineWidth = 1; for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * s / 6, 0); g.lineTo(i * s / 6, s); g.stroke(); } for (let i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(0, i * s / 10); g.lineTo(s, i * s / 10); g.stroke(); } g.strokeStyle = '#cfd5dd'; g.lineWidth = 6; g.strokeRect(0, 0, s, s); }),
    blob: paint(128, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(0.55, 'rgba(0,0,0,.25)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); }, [1, 1], false),
    frond: paint(256, (g, s) => { // a palm frond: rib and leaflets, alpha
      g.clearRect(0, 0, s, s);
      g.strokeStyle = '#4d6b2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(s / 2, s); g.lineTo(s / 2, 0); g.stroke();
      for (let y = s - 8; y > 6; y -= 6) {
        const l = (s / 2 - 8) * Math.sin(Math.PI * (1 - y / s)) * (0.75 + rnd() * 0.25);
        for (const dir of [-1, 1]) {
          g.strokeStyle = `hsl(${85 + rnd() * 18},${38 + rnd() * 15}%,${26 + rnd() * 14}%)`;
          g.lineWidth = 3; g.beginPath(); g.moveTo(s / 2, y); g.lineTo(s / 2 + dir * l, y - 14 - rnd() * 8); g.stroke();
        }
      }
    }),
    pattern: paint(256, (g, s) => { // the pierced brass of a lantern: light shows through the holes
      g.fillStyle = '#000'; g.fillRect(0, 0, s, s); g.fillStyle = '#fff';
      for (let y = 8; y < s; y += 22) for (let x = (y / 22) % 2 ? 11 : 0; x < s; x += 22) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); }
    }, [3, 2], false),
    books: paint(256, (g, s) => { let x = 0; for (let r = 0; r < 4; r++) { x = 0; while (x < s) { const w = 6 + rnd() * 10; g.fillStyle = `hsl(${rnd() * 360},${20 + rnd() * 30}%,${30 + rnd() * 35}%)`; g.fillRect(x, r * 64 + 8 + rnd() * 10, w - 1, 56); x += w; } g.fillStyle = '#6d5442'; g.fillRect(0, r * 64 + 60, s, 4); } }),
  };
  function rug(g, s, [base, gold, dark, cream]) {
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    g.strokeStyle = gold; g.lineWidth = 10; g.strokeRect(18, 18, s - 36, s - 36);
    g.strokeStyle = cream; g.lineWidth = 3; g.strokeRect(34, 34, s - 68, s - 68);
    g.fillStyle = dark;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = 70 + i * 46, y = 70 + j * 46; if (x > s - 60 || y > s - 60) continue; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); }
    g.fillStyle = gold; g.beginPath(); g.moveTo(s / 2, s / 2 - 70); g.lineTo(s / 2 + 70, s / 2); g.lineTo(s / 2, s / 2 + 70); g.lineTo(s / 2 - 70, s / 2); g.fill();
    noise(g, s, 8000, 0.2, ['#000000', '#ffffff']);
  }
  const tiled = (t, rx, ry) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; };

  /* ---------- materials ---------- */
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
  const M = {
    plaster: std({ map: T.plaster, color: '#fbf7f0', roughness: 0.92 }),
    plasterOut: std({ map: T.plaster, color: '#efe6d6', roughness: 0.95 }),
    cap: std({ color: '#e2d6c2', roughness: 0.9 }),
    white: std({ color: '#f4f1ea', roughness: 0.55 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: '#f7f6f2', roughness: 0.15, clearcoat: 0.6 }),
    walnut: std({ color: '#6b4a33', roughness: 0.55 }),
    oakFurn: std({ map: tiled(T.oak, 0.3, 0.3), color: '#e7d2b4', roughness: 0.55 }),
    linen: std({ color: '#e9e2d4', roughness: 1, bumpMap: T.fabric, bumpScale: 0.6 }),
    sofa: std({ color: '#cfc3ae', roughness: 1, bumpMap: T.fabric, bumpScale: 0.7 }),
    sofa2: std({ color: '#5e6b6f', roughness: 1, bumpMap: T.fabric, bumpScale: 0.7 }),
    majlis: std({ color: '#8d3a2b', roughness: 1, bumpMap: T.fabric, bumpScale: 0.7 }),
    cushion: std({ color: '#c99a4f', roughness: 1, bumpMap: T.fabric, bumpScale: 0.5 }),
    throw: std({ color: '#b1694a', roughness: 1, bumpMap: T.fabric, bumpScale: 0.5 }),
    blanket: std({ color: '#9fb1b3', roughness: 1, bumpMap: T.fabric, bumpScale: 0.6 }),
    blanket2: std({ color: '#d8a48f', roughness: 1, bumpMap: T.fabric, bumpScale: 0.6 }),
    black: std({ color: '#1d1d1f', roughness: 0.4 }),
    steel: std({ color: '#c9ccd0', metalness: 0.9, roughness: 0.28 }),
    brass: std({ color: '#c7963f', metalness: 0.9, roughness: 0.3 }),
    marble: std({ map: T.marble, roughness: 0.18 }),
    stone: std({ map: tiled(T.stone, 1, 1), roughness: 0.9 }),
    terracotta: std({ color: '#b56a45', roughness: 0.9 }),
    concrete: std({ color: '#b9b4ab', roughness: 0.95 }),
    leaf: std({ color: '#4f6d34', roughness: 0.75, side: THREE.DoubleSide }),
    mirror: std({ color: '#d9dee2', metalness: 1, roughness: 0.04 }),
    frame: std({ color: '#2b2b2d', metalness: 0.6, roughness: 0.4 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#d6e6ea', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, envMapIntensity: 1.6, depthWrite: false }),
    carPaint: new THREE.MeshPhysicalMaterial({ color: '#e9e8e4', metalness: 0.3, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 }),
    carGlass: std({ color: '#16191d', metalness: 0.4, roughness: 0.08 }),
    tyre: std({ color: '#202022', roughness: 0.9 }),
    curtain: std({ color: '#efe9de', roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.94, bumpMap: T.fabric, bumpScale: 0.3 }),
    teak: std({ color: '#8f6a48', roughness: 0.7 }),
    canvas: std({ color: '#efe7d8', roughness: 1, side: THREE.DoubleSide }),
    blob: new THREE.MeshBasicMaterial({ map: T.blob, transparent: true, depthWrite: false, color: '#000' }),
  };

  /* ---------- geometry helpers ---------- */
  const geoCache = new Map();
  const rgeo = (w, h, d, r) => { // a box with rounded edges, centred
    const key = [w, h, d, r].map((v) => v.toFixed(3)).join();
    if (geoCache.has(key)) return geoCache.get(key);
    r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
    const sw = w - 2 * r, sd = d - 2 * r, k = Math.min(r * 0.9, sw / 2, sd / 2);
    const s = new THREE.Shape();
    s.moveTo(-sw / 2 + k, -sd / 2); s.lineTo(sw / 2 - k, -sd / 2); s.quadraticCurveTo(sw / 2, -sd / 2, sw / 2, -sd / 2 + k);
    s.lineTo(sw / 2, sd / 2 - k); s.quadraticCurveTo(sw / 2, sd / 2, sw / 2 - k, sd / 2); s.lineTo(-sw / 2 + k, sd / 2);
    s.quadraticCurveTo(-sw / 2, sd / 2, -sw / 2, sd / 2 - k); s.lineTo(-sw / 2, -sd / 2 + k); s.quadraticCurveTo(-sw / 2, -sd / 2, -sw / 2 + k, -sd / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, h - 2 * r), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 4 });
    g.rotateX(-Math.PI / 2); g.center(); g.computeVertexNormals();
    geoCache.set(key, g);
    return g;
  };
  const add = (geo, mat, x, y, z, parent = root, { cast = true, receive = true, ry = 0 } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = cast; m.receiveShadow = receive;
    parent.add(m);
    return m;
  };
  const box = (w, h, d, mat, x, y, z, parent, opts) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent, opts);
  const rbox = (w, h, d, r, mat, x, y, z, parent, opts) => add(rgeo(w, h, d, r), mat, x, y, z, parent, opts);
  const cyl = (rt, rb, h, mat, x, y, z, parent, seg = 20, opts) => add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, parent, opts);
  const blob = (w, d, x, z, parent = root, o = 0.6) => { const m = add(new THREE.PlaneGeometry(w, d), M.blob, x, 0.13, z, parent, { cast: false, receive: false }); m.rotation.x = -Math.PI / 2; m.material = M.blob; m.renderOrder = 1; m.scale.setScalar(1); m.userData.o = o; return m; };
  const lathe = (pts, mat, x, y, z, parent = root, seg = 28) => add(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), mat, x, y, z, parent);
  const group = (x, z, ry = 0, parent = root) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); return g; };

  /* ---------- the ground, the plot and the street ---------- */
  const rectMinus = ([x0, z0, x1, z1], [hx0, hz0, hx1, hz1]) => [[x0, z0, x1, hz0], [x0, hz1, x1, z1], [x0, hz0, hx0, hz1], [hx1, hz0, x1, hz1]];
  const slab = ([x0, z0, x1, z1], mat, y, th, texScale) => {
    const m = mat.map ? mat.clone() : mat;
    if (mat.map && texScale) { m.map = tiled(mat.map, (x1 - x0) / texScale, (z1 - z0) / texScale); }
    return box(x1 - x0, th, z1 - z0, m, (x0 + x1) / 2, y - th / 2, (z0 + z1) / 2, root, { cast: false });
  };
  const POOL = [1.2, -7.4, 8.4, -3.8];
  const sandMat = std({ map: T.sand, roughness: 1 });
  for (const r of rectMinus([-40, -30, 56, 40], [-0.6, -9.2, 16.6, 11.2])) slab(r, sandMat, 0, 0.3, 4);
  slab([-40, -14.4, 56, -10], std({ color: '#55534f', roughness: 0.95 }), 0.01, 0.3);
  slab([-40, -10, 56, -9.3], std({ map: T.stone, color: '#d8d2c8' }), 0.06, 0.3, 1.2);
  for (let x = -38; x < 56; x += 6) box(2.2, 0.02, 0.15, std({ color: '#e9e4d8' }), x, 0.025, -12.2, root, { cast: false });
  // garden: lawn around the pool, stone terrace by the house, driveway
  for (const r of rectMinus([-0.5, -9.1, 11, -2.6], [POOL[0] - 0.4, POOL[1] - 0.4, POOL[2] + 0.4, POOL[3] + 0.4])) slab(r, std({ map: T.lawn, roughness: 1 }), 0.04, 0.3, 3);
  slab([-0.5, -2.6, 11, 0], M.stone, 0.06, 0.3, 1.5);
  slab([11, -9.1, 16.5, 0], std({ map: T.pavers, roughness: 0.9 }), 0.05, 0.3, 2.5);
  slab([-0.5, 11, 16.5, 11.1], M.stone, 0.06, 0.3, 1.5);
  slab([-0.5, 0, 0, 11], M.stone, 0.06, 0.3);
  slab([16, 0, 16.5, 11], M.stone, 0.06, 0.3);
  // the pool: coping, mosaic walls, a floor you see through the water
  const [px0, pz0, px1, pz1] = POOL;
  for (const r of rectMinus([px0 - 0.4, pz0 - 0.4, px1 + 0.4, pz1 + 0.4], POOL)) slab(r, std({ map: T.stone, color: '#f2ece2' }), 0.1, 0.3, 1);
  const mos = std({ map: tiled(T.mosaic, 4, 1), roughness: 0.3 });
  const depth = 1.4;
  for (const [w, d, x, z] of [[px1 - px0, 0.05, (px0 + px1) / 2, pz0], [px1 - px0, 0.05, (px0 + px1) / 2, pz1], [0.05, pz1 - pz0, px0, (pz0 + pz1) / 2], [0.05, pz1 - pz0, px1, (pz0 + pz1) / 2]]) box(w, depth, d, mos, x, 0.06 - depth / 2, z, root, { cast: false });
  box(px1 - px0, 0.05, pz1 - pz0, std({ map: tiled(T.mosaic, 7, 3.5), roughness: 0.3 }), (px0 + px1) / 2, 0.06 - depth, (pz0 + pz1) / 2, root, { cast: false });
  const waterMat = new THREE.MeshPhysicalMaterial({ color: '#3d9fb3', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.55, envMapIntensity: 1.4, emissive: new THREE.Color('#000'), depthWrite: false });
  const water = box(px1 - px0, 0.02, pz1 - pz0, waterMat, (px0 + px1) / 2, -0.08, (pz0 + pz1) / 2, root, { cast: false });
  water.renderOrder = 2;
  const poolLight = new THREE.PointLight('#6cc3c8', 0, 9, 2);
  poolLight.position.set((px0 + px1) / 2, -0.7, (pz0 + pz1) / 2);
  root.add(poolLight);
  // two loungers and an umbrella
  for (const x of [2.2, 3.4]) {
    const l = group(x, -2.0);
    rbox(0.7, 0.1, 1.9, 0.03, M.teak, 0, 0.3, 0, l);
    rbox(0.66, 0.08, 1.4, 0.04, M.linen, 0, 0.39, 0.2, l);
    const back = rbox(0.66, 0.08, 0.7, 0.04, M.linen, 0, 0.55, -0.85, l); back.rotation.x = 0.7;
    for (const [dx, dz] of [[-0.3, -0.85], [0.3, -0.85], [-0.3, 0.85], [0.3, 0.85]]) box(0.05, 0.25, 0.05, M.teak, dx, 0.13, dz, l);
    blob(1.2, 2.4, x, -2.0);
  }
  cyl(0.03, 0.03, 2.4, M.steel, 4.6, 1.2, -1.9);
  const umb = add(new THREE.ConeGeometry(1.4, 0.45, 8, 1, true), M.canvas, 4.6, 2.35, -1.9);
  umb.castShadow = true;
  // outdoor dining under the pergola
  {
    const d = group(8.6, -1.3);
    rbox(2, 0.06, 0.95, 0.02, M.teak, 0, 0.74, 0, d);
    for (const [dx, dz] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) box(0.06, 0.72, 0.06, M.teak, dx, 0.37, dz, d);
    for (const dx of [-0.6, 0, 0.6]) for (const dz of [-0.75, 0.75]) { rbox(0.45, 0.06, 0.45, 0.02, M.teak, dx, 0.45, dz, d); rbox(0.45, 0.45, 0.05, 0.02, M.teak, dx, 0.7, dz + Math.sign(dz) * 0.2, d); }
    blob(2.8, 2.4, 8.6, -1.3, root);
  }
  // pergola of timber slats over the terrace: striped shade by day
  {
    const p = group(0, 0);
    for (const [x, z] of [[6.4, -2.5], [11.2, -2.5]]) box(0.16, 2.75, 0.16, M.teak, x, 1.42, z, p);
    box(5.2, 0.2, 0.14, M.teak, 8.8, 2.82, -2.5, p);
    for (let x = 6.5; x <= 11.2; x += 0.32) box(0.06, 0.16, 2.6, M.teak, x, 2.98, -1.25, p);
  }
  // boundary wall with a stone cap, a slatted sliding gate, planting
  const bwall = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), horiz = z0 === z1;
    box(horiz ? len : 0.24, 1.9, horiz ? 0.24 : len, M.plasterOut, (x0 + x1) / 2, 0.95, (z0 + z1) / 2);
    box(horiz ? len + 0.1 : 0.36, 0.08, horiz ? 0.36 : len + 0.1, M.cap, (x0 + x1) / 2, 1.94, (z0 + z1) / 2);
  };
  bwall(-0.6, -9.2, 11.2, -9.2); bwall(-0.6, -9.2, -0.6, 11.2); bwall(16.6, -9.2, 16.6, 11.2); bwall(-0.6, 11.2, 16.6, 11.2);
  box(0.5, 2.2, 0.5, M.plasterOut, 11.35, 1.1, -9.2); box(0.5, 2.2, 0.5, M.plasterOut, 16.6, 1.1, -9.2);
  const gate = group(11.6, -9.2);
  for (let i = 0; i < 2; i++) {
    const leaf = new THREE.Group(); leaf.position.x = i * 2.45; gate.add(leaf);
    box(2.45, 0.06, 0.06, M.frame, 1.225, 0.1, 0, leaf);
    for (let s = 0; s < 14; s++) box(2.4, 0.1, 0.04, M.teak, 1.225, 0.22 + s * 0.13, 0, leaf);
  }
  // a street lamp outside
  cyl(0.05, 0.07, 4.2, M.frame, 6, 2.1, -10.2);
  box(0.6, 0.08, 0.2, M.frame, 5.75, 4.2, -10.2);
  const streetGlow = std({ color: '#fff', emissive: new THREE.Color('#ffd7a0'), emissiveIntensity: 0 });
  box(0.3, 0.03, 0.14, streetGlow, 5.6, 4.15, -10.2, root, { cast: false });
  const streetLight = new THREE.SpotLight('#ffcf94', 0, 16, 0.9, 0.6, 1.5);
  streetLight.position.set(5.6, 4.1, -10.2); streetLight.target.position.set(5.6, 0, -9.6);
  root.add(streetLight, streetLight.target);

  // garden lights: low bollards that glow at night
  const bollardMat = std({ color: '#fff4dc', emissive: new THREE.Color('#ffcf7a'), emissiveIntensity: 0 });
  const gardenLights = [];
  for (const [x, z] of [[0.2, -8.6], [5.2, -8.6], [10.6, -8.6], [0.2, -3.2], [10.6, -3.2], [12.2, -0.4], [15.8, -8.6]]) {
    cyl(0.06, 0.06, 0.55, M.frame, x, 0.33, z, root, 12);
    cyl(0.065, 0.065, 0.08, bollardMat, x, 0.62, z, root, 12, { cast: false });
    const l = new THREE.PointLight('#ffcf7a', 0, 4.5, 2); l.position.set(x, 0.75, z); root.add(l); gardenLights.push(l);
  }

  /* palms with real fronds, hedges and a bougainvillea */
  const frondGeo = (() => {
    const g = new THREE.PlaneGeometry(0.9, 2.6, 1, 10);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 1.3; // 0 at the base
      p.setY(i, y * 0.92);
      p.setZ(i, -Math.pow(y / 2.6, 2) * 1.1 + Math.abs(p.getX(i)) * 0.25);
    }
    g.computeVertexNormals();
    return g;
  })();
  const frondMat = std({ map: T.frond, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.7, color: '#c8d7a7' });
  const palm = (x, z, h, lean = 0.05) => {
    const g = group(x, z, rnd() * 6);
    const trunk = add(new THREE.CylinderGeometry(0.13, 0.22, h, 12, 6), std({ map: tiled(T.bark, 1, h * 1.5) }), 0, h / 2, 0, g);
    trunk.rotation.z = lean;
    const top = new THREE.Group(); top.position.set(-Math.sin(lean) * h, h, 0); g.add(top);
    cyl(0.2, 0.14, 0.35, std({ color: '#7c6a46' }), 0, 0, 0, top, 10);
    for (let i = 0; i < 14; i++) {
      const f = new THREE.Mesh(frondGeo, frondMat);
      f.castShadow = true;
      f.rotation.set(-0.35 - rnd() * 0.7, (i / 14) * Math.PI * 2 + rnd() * 0.3, 0, 'YXZ');
      top.add(f);
    }
    blob(2.2, 2.2, x, z, root, 0.4);
  };
  palm(0.6, -8.4, 5.2); palm(10.2, -8.3, 4.4, -0.07); palm(-0.1, 10.4, 3.8); palm(9.6, -4.1, 3.4, 0.09);
  const hedge = (x0, z0, x1, z1, n, colour = '#4b6b33') => {
    const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42, 1), std({ color: colour, roughness: 0.9 }), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      p.set(x0 + (x1 - x0) * t + (rnd() - 0.5) * 0.25, 0.35 + rnd() * 0.3, z0 + (z1 - z0) * t + (rnd() - 0.5) * 0.25);
      s.setScalar(0.8 + rnd() * 0.6); q.setFromEuler(new THREE.Euler(rnd(), rnd(), rnd()));
      im.setMatrixAt(i, m4.compose(p, q, s));
    }
    im.castShadow = im.receiveShadow = true;
    root.add(im);
  };
  hedge(0, -8.7, 0, -4.4, 10); hedge(0.4, -8.75, 4.6, -8.75, 9); hedge(5.8, -8.75, 10.4, -8.75, 9);
  hedge(15.9, 0.6, 15.9, 10.6, 18, '#46612f');
  { // bougainvillea by the gate: pink against white
    const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.09, 0), std({ color: '#d2427c', roughness: 0.8 }), 260);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    for (let i = 0; i < 260; i++) { const a = rnd() * Math.PI, r = rnd() * 1.1; p.set(10.4 + Math.cos(a) * r * 1.2, 1.2 + Math.sin(a) * r, -8.85 + rnd() * 0.3); im.setMatrixAt(i, m4.compose(p, q, s)); }
    im.castShadow = true; root.add(im);
    hedge(9.4, -8.8, 11, -8.8, 6, '#3f5c2c');
  }

  /* the carport: posts, solar panels, and the car */
  for (const [x, z] of [[11.6, -7.8], [15.8, -7.8], [11.6, -2.8], [15.8, -2.8]]) box(0.12, 2.6, 0.12, M.frame, x, 1.3, z);
  const carport = group(13.7, -5.3); carport.position.y = 2.72; carport.rotation.x = -0.08;
  box(4.6, 0.1, 5.4, M.frame, 0, -0.06, 0, carport);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(1.42, 0.04, 1.72, std({ map: T.panel, metalness: 0.4, roughness: 0.25 }), -1.5 + i * 1.5, 0.02, -1.8 + j * 1.8, carport);
  {
    const side = new THREE.Shape([[0, 0.32], [0.05, 0.62], [0.35, 0.78], [1.2, 0.86], [1.85, 1.36], [3.1, 1.4], [3.85, 0.98], [4.55, 0.9], [4.62, 0.62], [4.58, 0.32]].map(([a, b]) => new THREE.Vector2(a, b)));
    const bodyGeo = new THREE.ExtrudeGeometry(side, { depth: 1.66, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 });
    bodyGeo.center();
    const glassShape = new THREE.Shape([[1.3, 0.9], [1.88, 1.31], [3.06, 1.34], [3.76, 0.99]].map(([a, b]) => new THREE.Vector2(a, b)));
    const glassGeo = new THREE.ExtrudeGeometry(glassShape, { depth: 1.86, bevelEnabled: false });
    glassGeo.translate(-2.31, -0.86, -0.93);
    const car = group(13.7, -5.4, Math.PI / 2);
    const body = add(bodyGeo, M.carPaint, 0, 0.86, 0, car);
    add(glassGeo, M.carGlass, 0, 0.86, 0, car, { cast: false });
    for (const [x, z] of [[-1.45, 0.82], [1.45, 0.82], [-1.45, -0.82], [1.45, -0.82]]) {
      const w = cyl(0.34, 0.34, 0.24, M.tyre, x, 0.34, z, car, 24); w.rotation.x = Math.PI / 2;
      const rim = cyl(0.22, 0.22, 0.25, M.steel, x, 0.34, z, car, 12); rim.rotation.x = Math.PI / 2;
    }
    body.castShadow = true;
    blob(2.4, 5, 13.7, -5.4, root, 0.7);
  }

  /* ---------- the house ---------- */
  const R = Object.fromEntries(F.rooms.map((r) => [r.id, r]));
  const floors = [];
  const bits = {};
  const floorStyle = { majlis: [T.marble, 2.4, '#f3eee5', 0.2], living: [T.oak, 2, '#fff', 0.55], kitchen: [T.tile, 1.2, '#fff', 0.35], master: [T.oak, 2, '#e8d2b6', 0.55], kids: [T.oak, 2, '#f3e2c8', 0.6], bath: [T.tile, 0.6, '#f0f0ee', 0.3], study: [T.oak, 2, '#c9a884', 0.55] };
  for (const r of F.rooms) {
    const [tex, scale, tint, rough] = floorStyle[r.id];
    const f = box(r.w, 0.12, r.d, std({ map: tiled(tex, r.w / scale, r.d / scale), color: tint, roughness: rough }), r.x + r.w / 2, 0.06, r.z + r.d / 2, root, { cast: false });
    f.userData.room = r.id;
    floors.push(f);
    const light = new THREE.PointLight('#ffd7a3', 0, Math.max(r.w, r.d) * 1.5, 1.8);
    light.position.set(r.x + r.w / 2, 2.55, r.z + r.d / 2);
    root.add(light);
    const pick = add(new THREE.PlaneGeometry(r.w - 0.2, r.d - 0.2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }), r.x + r.w / 2, 0.125, r.z + r.d / 2, root, { cast: false, receive: false });
    pick.rotation.x = -Math.PI / 2;
    bits[r.id] = { light, pick, level: 0, glows: [], windows: [], curtains: [], ac: null, acOn: 0, tv: null, tvOn: 0, curtainAt: r.curtain ?? 100 };
  }
  // the hall floor between rooms, under the doorways
  box(16, 0.1, 11, std({ map: tiled(T.marble, 6, 4), roughness: 0.2 }), 8, 0.04, 5.5, root, { cast: false });

  /* walls: each run of wall is a group, so it can drop away when it is in the way */
  const walls = [];
  const windowMats = {};
  const wallRun = (x1, z1, x2, z2, outer, openings = [], room = null) => {
    const horiz = z1 === z2, len = horiz ? x2 - x1 : z2 - z1, t = outer ? 0.3 : 0.14;
    const g = new THREE.Group(); root.add(g);
    const piece = (a, b, y0, y1, mat = outer ? M.plasterOut : M.plaster) => {
      if (b - a < 0.01 || y1 - y0 < 0.01) return;
      const w = b - a, h = y1 - y0, c = (a + b) / 2;
      box(horiz ? w : t, h, horiz ? t : w, mat, horiz ? x1 + c : x1, y0 + h / 2, horiz ? z1 : z1 + c, g);
    };
    let at = 0;
    const extras = [];
    for (const o of openings.sort((p, q) => p.a - q.a)) {
      piece(at, o.a, 0, H);
      const head = o.head ?? (o.kind === 'door' ? 2.15 : 2.45), sill = o.kind === 'door' ? 0 : (o.sill ?? 0.55);
      piece(o.a, o.b, 0, sill); piece(o.a, o.b, head, H);
      if (o.kind !== 'gap') {
        const w = o.b - o.a, c = (o.a + o.b) / 2, cx = horiz ? x1 + c : x1, cz = horiz ? z1 : z1 + c;
        const fr = new THREE.Group(); fr.position.set(cx, 0, cz); if (!horiz) fr.rotation.y = Math.PI / 2; g.add(fr);
        if (o.kind === 'window' || o.kind === 'slider') {
          const owner = o.room || room;
          const gm = owner ? (windowMats[owner] ||= M.glass.clone()) : M.glass;
          if (owner) gm.emissive = new THREE.Color('#ffc078');
          const gl = box(w, head - sill, 0.02, gm, 0, (sill + head) / 2, 0, fr, { cast: false, receive: false });
          gl.renderOrder = 3;
          for (const [fw, fh, fx, fy] of [[w, 0.05, 0, sill], [w, 0.05, 0, head], [0.05, head - sill, -w / 2, (sill + head) / 2], [0.05, head - sill, w / 2, (sill + head) / 2], ...(w > 1.6 ? [[0.04, head - sill, 0, (sill + head) / 2]] : [])]) box(fw, fh, 0.07, M.frame, fx, fy, 0, fr, { cast: false });
          if (owner && R[owner] && R[owner].hasCurtains) {
            // two linen panels on the inside face; app state opens and closes them
            const inside = o.inside ?? 1;
            for (const side of [-1, 1]) {
              const geo = new THREE.PlaneGeometry(w / 2 + 0.25, H - 0.15, 24, 1);
              const cm = add(geo, M.curtain, 0, (H - 0.15) / 2 + 0.03, inside * 0.22, fr, { cast: false });
              cm.userData = { side, w: w + 0.5, base: geo.attributes.position.array.slice() };
              bits[owner].curtains.push(cm);
            }
            box(w + 0.6, 0.03, 0.03, M.steel, 0, H - 0.1, inside * 0.22, fr, { cast: false });
          }
          extras.push(fr);
        } else if (o.kind === 'door') {
          const leaf = new THREE.Group(); leaf.position.set(-w / 2, 0, 0); fr.add(leaf);
          box(w, 2.15, 0.06, std({ color: '#5a3d29', roughness: 0.6 }), w / 2, 1.075, 0, leaf);
          box(0.03, 0.5, 0.06, M.brass, w - 0.12, 1.05, 0.06, leaf, { cast: false });
          extras.push(fr);
        }
      }
      at = o.b;
    }
    piece(at, len, 0, H);
    // a thin cap on top so a cut wall reads as a section, not a hollow box
    const cap = box(horiz ? len + t : t + 0.02, 0.03, horiz ? t + 0.02 : len + t, std({ color: '#3a352f', roughness: 1 }), horiz ? x1 + len / 2 : x1, H + 0.015, horiz ? z1 : z1 + len / 2, g, { cast: false });
    const mid = new THREE.Vector2(horiz ? x1 + len / 2 : x1, horiz ? z1 : z1 + len / 2);
    const normal = horiz ? new THREE.Vector2(0, 1) : new THREE.Vector2(1, 0);
    walls.push({ g, mid, normal, cut: 0, extras, cap, half: len / 2, horiz });
  };
  const win = (a, b, room, more = {}) => ({ a, b, kind: 'window', room, ...more });
  // outside walls
  wallRun(0, 0, 16, 0, true, [win(0.8, 2.6, 'majlis', { inside: 1 }), win(3.4, 5.2, 'majlis', { inside: 1 }), { a: 6.6, b: 8.4, kind: 'window', room: 'living', sill: 0.05, head: 2.45, inside: 1 }, { a: 8.7, b: 9.8, kind: 'door' }, win(10.1, 11.6, 'living', { inside: 1 }), win(13, 15, 'kitchen', { sill: 1.0 })]);
  wallRun(0, 11, 16, 11, true, [win(1.4, 4.6, 'master', { inside: -1 }), win(7, 10, 'kids', { inside: -1 }), win(12.6, 14.6, 'study', { inside: -1 })]);
  wallRun(0, 0, 0, 11, true, [win(1.4, 3.6, 'majlis', { inside: 1 }), win(6.6, 9.2, 'master', { inside: 1 })]);
  wallRun(16, 0, 16, 11, true, [win(1.4, 3.4, 'kitchen', { sill: 1.0 }), win(5.8, 6.8, 'bath', { sill: 1.6 }), win(8.7, 10.3, 'study', { inside: -1 })]);
  // inside walls with doorways
  const door = (a, b) => ({ a, b, kind: 'gap', head: 2.15 });
  wallRun(0, 5, 6, 5, false, [door(4, 5)]);
  wallRun(6, 5, 11, 5, false, [door(8, 9)]);
  wallRun(11, 5, 16, 5, false, [door(1, 2)]);
  wallRun(6, 0, 6, 5, false, [{ a: 1.6, b: 3.4, kind: 'gap', head: 2.4 }]);
  wallRun(12, 0, 12, 5, false, [{ a: 0.8, b: 4.2, kind: 'gap', head: 2.5 }]);
  wallRun(6, 5, 6, 11, false);
  wallRun(11, 5, 11, 11, false, [door(4, 5)]);
  wallRun(11, 8, 16, 8, false, [door(1, 2)]);

  /* ---------- furniture, room by room ---------- */
  const lamps = []; // shades that glow with their room's light
  const shadeMat = (room) => { const m = std({ color: '#f3e7d1', roughness: 0.9, emissive: new THREE.Color('#ffcf8f'), emissiveIntensity: 0, side: THREE.DoubleSide }); lamps.push({ room, m }); return m; };
  const floorLamp = (room, x, z) => {
    const g = group(x, z);
    cyl(0.16, 0.18, 0.03, M.brass, 0, 0.02, 0, g);
    cyl(0.012, 0.012, 1.45, M.brass, 0, 0.75, 0, g, 8);
    lathe([[0.22, 0], [0.16, 0.32]], shadeMat(room), 0, 1.35, 0, g);
  };
  const tableLamp = (room, x, y, z) => {
    const g = group(x, z); g.position.y = y;
    lathe([[0, 0], [0.09, 0.02], [0.1, 0.14], [0.05, 0.24], [0.02, 0.3]], std({ color: '#c9b9a1', roughness: 0.35 }), 0, 0, 0, g);
    lathe([[0.17, 0], [0.12, 0.2]], shadeMat(room), 0, 0.28, 0, g);
  };
  const lantern = (room, x, z, s = 1) => { // a brass fanoos on the floor, light through its pierced sides
    const g = group(x, z); g.scale.setScalar(s);
    const inner = std({ color: '#2a1b0e', emissive: new THREE.Color('#ffb256'), emissiveIntensity: 0, emissiveMap: T.pattern, side: THREE.DoubleSide, metalness: 0.5, roughness: 0.4 });
    lamps.push({ room, m: inner, k: 2.2 });
    lathe([[0, 0], [0.16, 0], [0.2, 0.05], [0.2, 0.42], [0.24, 0.48], [0.12, 0.6], [0.04, 0.72], [0.0, 0.76]], inner, 0, 0, 0, g, 8);
    cyl(0.02, 0.02, 0.1, M.brass, 0, 0.8, 0, g, 8);
  };
  const plant = (x, z, h = 1.1, pot = M.terracotta) => {
    const g = group(x, z);
    lathe([[0, 0], [0.16, 0], [0.22, 0.38], [0.2, 0.4]], pot, 0, 0.12, 0, g, 18);
    const leaves = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 8, 6), M.leaf, 24);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < 24; i++) { const a = rnd() * Math.PI * 2, r = 0.05 + rnd() * 0.25, y = 0.6 + rnd() * h * 0.7; p.set(Math.cos(a) * r, y, Math.sin(a) * r); s.set(0.5, 0.12, 1.4).multiplyScalar(0.8 + rnd() * 0.6); q.setFromEuler(new THREE.Euler(rnd() - 0.5, a, 0.6 + rnd() * 0.6)); leaves.setMatrixAt(i, m4.compose(p, q, s)); }
    leaves.castShadow = true; g.add(leaves);
    cyl(0.01, 0.015, h * 0.7, M.trunk || std({ color: '#5c4630' }), 0, 0.5 + h * 0.3, 0, g, 6);
  };
  const sofa = (x, z, len, ry, mat = M.sofa) => {
    const g = group(x, z, ry);
    rbox(len, 0.38, 0.95, 0.05, mat, 0, 0.24, 0, g);
    rbox(len, 0.48, 0.22, 0.08, mat, 0, 0.62, -0.38, g);
    for (const s of [-1, 1]) rbox(0.2, 0.58, 0.95, 0.07, mat, s * (len / 2 - 0.1), 0.34, 0, g);
    const n = Math.max(2, Math.round((len - 0.4) / 0.75)), cw = (len - 0.4) / n;
    for (let i = 0; i < n; i++) { rbox(cw - 0.03, 0.14, 0.7, 0.06, mat, -len / 2 + 0.2 + cw * (i + 0.5), 0.5, 0.08, g); const b = rbox(cw - 0.05, 0.42, 0.16, 0.07, mat, -len / 2 + 0.2 + cw * (i + 0.5), 0.74, -0.2, g); b.rotation.x = -0.18; }
    rbox(0.42, 0.36, 0.12, 0.06, M.cushion, -len / 2 + 0.5, 0.74, -0.08, g).rotation.set(-0.3, 0.3, 0.1);
    rbox(0.42, 0.36, 0.12, 0.06, M.throw, len / 2 - 0.5, 0.74, -0.08, g).rotation.set(-0.3, -0.3, -0.1);
    blob(len + 0.6, 1.6, 0, 0, g, 0.6).position.y = 0.13;
    return g;
  };
  const bed = (x, z, w, ry, cover) => {
    const g = group(x, z, ry);
    rbox(w + 0.12, 0.3, 2.15, 0.04, M.walnut, 0, 0.2, 0, g);
    rbox(w, 0.25, 2.0, 0.08, M.white, 0, 0.47, 0, g);
    rbox(w + 0.06, 0.1, 1.45, 0.05, cover, 0, 0.62, 0.3, g);
    rbox(w + 0.5, 1.05, 0.12, 0.05, M.linen, 0, 0.75, -1.06, g);
    for (let i = 0; i < Math.round(w / 0.6); i++) rbox(0.55, 0.14, 0.36, 0.07, M.white, -w / 2 + 0.3 + i * 0.6, 0.66, -0.72, g).rotation.x = -0.25;
    blob(w + 1.2, 2.8, 0, 0, g, 0.6).position.y = 0.13;
    return g;
  };
  const rugAt = (tex, w, d, x, z, ry = 0) => { const r = box(w, 0.02, d, std({ map: tex, roughness: 1 }), x, 0.13, z, root, { cast: false }); r.rotation.y = ry; return r; };
  const tvAt = (room, x, z, ry, w = 1.6) => {
    const g = group(x, z, ry);
    rbox(w, w * 0.57, 0.05, 0.01, M.black, 0, 1.35, 0, g);
    const scr = std({ color: '#050608', roughness: 0.15, emissive: new THREE.Color('#6aa9ff'), emissiveIntensity: 0 });
    box(w - 0.04, w * 0.57 - 0.04, 0.005, scr, 0, 1.35, 0.03, g, { cast: false });
    rbox(w + 0.6, 0.4, 0.42, 0.03, M.walnut, 0, 0.22, 0.15, g);
    bits[room].tv = scr;
    const glow = new THREE.PointLight('#9cc2ff', 0, 5, 2); glow.position.set(0, 1.3, 0.8); g.add(glow); bits[room].tvLight = glow;
  };
  const art = (x, y, z, ry, w, h, hue) => {
    const g = group(x, z, ry); g.position.y = y;
    box(w, h, 0.04, M.frame, 0, 0, 0, g, { cast: false });
    const c = paint(128, (gg, s) => { gg.fillStyle = `hsl(${hue},25%,82%)`; gg.fillRect(0, 0, s, s); gg.fillStyle = `hsl(${hue},40%,45%)`; gg.beginPath(); gg.arc(s * 0.4, s * 0.55, s * 0.28, 0, Math.PI * 2); gg.fill(); gg.fillStyle = `hsl(${hue + 30},35%,30%)`; gg.fillRect(s * 0.55, s * 0.2, s * 0.25, s * 0.6); });
    box(w - 0.08, h - 0.08, 0.01, std({ map: c, roughness: 0.9 }), 0, 0, 0.025, g, { cast: false });
  };
  const chair = (x, z, ry, mat = M.oakFurn, seat = M.linen) => {
    const g = group(x, z, ry);
    rbox(0.46, 0.06, 0.46, 0.02, seat, 0, 0.46, 0, g);
    rbox(0.46, 0.4, 0.05, 0.02, mat, 0, 0.72, -0.21, g);
    for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) box(0.04, 0.45, 0.04, mat, dx, 0.22, dz, g);
  };

  // 01 majlis: low seating on three walls, a big rug, dallah and cups, a lantern
  {
    const r = R.majlis;
    rugAt(T.rugRed, 3.6, 2.8, r.x + 3, r.z + 2.4);
    const seat = (x, z, len, ry) => { const g = group(x, z, ry); rbox(len, 0.22, 0.8, 0.06, M.majlis, 0, 0.23, 0, g); rbox(len, 0.5, 0.18, 0.08, M.majlis, 0, 0.5, -0.36, g); for (let i = 0.6; i < len; i += 1.4) rbox(0.18, 0.3, 0.6, 0.08, M.cushion, -len / 2 + i, 0.45, -0.02, g); blob(len + 0.4, 1.3, 0, 0, g).position.y = 0.13; };
    seat(r.x + 3, r.z + r.d - 0.55, 5.3, Math.PI);
    seat(r.x + 0.55, r.z + 2.3, 3.2, Math.PI / 2);
    seat(r.x + 5.45, r.z + 2.3, 3.2, -Math.PI / 2);
    rbox(1.3, 0.3, 0.7, 0.03, M.walnut, r.x + 3, 0.28, r.z + 2.4);
    lathe([[0, 0], [0.08, 0.01], [0.1, 0.12], [0.06, 0.2], [0.04, 0.32], [0.06, 0.36], [0, 0.38]], M.brass, r.x + 2.8, 0.43, r.z + 2.4, root, 16);
    for (const dx of [3.1, 3.25, 3.4]) lathe([[0, 0], [0.025, 0], [0.035, 0.05]], M.white, r.x + dx, 0.43, r.z + 2.5, root, 10);
    box(0.25, 0.04, 0.2, M.white, r.x + 3.3, 0.45, r.z + 2.25);
    lantern('majlis', r.x + 0.7, r.z + 0.6, 1.2);
    lantern('majlis', r.x + 5.3, r.z + 0.6, 1.2);
    art(r.x + 3, 1.7, r.z + r.d - 0.08, Math.PI, 1.6, 0.9, 30);
    plant(r.x + 5.5, r.z + 4.4, 1.2);
  }
  // 02 living: sofa and armchair facing the TV, dining table by the terrace glass
  {
    const r = R.living;
    rugAt(T.rugBlue, 3, 2.2, r.x + 3.5, r.z + 2.9);
    sofa(r.x + 3.5, r.z + 1.35, 2.6, 0, M.sofa);
    const ac = group(r.x + 1.6, r.z + 3.0, Math.PI / 2 + 0.35);
    rbox(0.85, 0.38, 0.8, 0.06, M.sofa2, 0, 0.25, 0, ac); rbox(0.85, 0.45, 0.18, 0.07, M.sofa2, 0, 0.62, -0.32, ac); rbox(0.7, 0.14, 0.6, 0.06, M.sofa2, 0, 0.5, 0.05, ac);
    rbox(1.1, 0.06, 0.6, 0.03, M.oakFurn, r.x + 3.5, 0.42, r.z + 2.9);
    for (const [dx, dz] of [[-0.48, -0.25], [0.48, -0.25], [-0.48, 0.25], [0.48, 0.25]]) box(0.04, 0.38, 0.04, M.black, r.x + 3.5 + dx, 0.24, r.z + 2.9 + dz);
    tvAt('living', r.x + 4.0, r.z + r.d - 0.32, Math.PI, 1.7);
    floorLamp('living', r.x + 5.55, r.z + 0.55);
    tableLamp('living', r.x + 1.6, 0.42, r.z + 0.5);
    rbox(0.5, 0.42, 0.5, 0.03, M.walnut, r.x + 1.6, 0.21, r.z + 0.5);
    plant(r.x + 0.45, r.z + 4.5, 1.4);
    art(r.x + 1.3, 1.5, r.z + r.d - 0.08, Math.PI, 1.2, 0.8, 200);
  }
  // 03 kitchen: run of cabinets, marble tops, island with stools, fridge, pendants
  {
    const r = R.kitchen, top = M.marble;
    const run = (x, z, len, ry) => {
      const g = group(x, z, ry);
      box(len, 0.86, 0.6, M.white, 0, 0.47, 0, g);
      box(len + 0.02, 0.04, 0.64, top, 0, 0.92, 0.02, g);
      for (let i = 0.6; i < len; i += 0.6) box(0.006, 0.7, 0.62, M.frame, -len / 2 + i, 0.48, 0, g, { cast: false });
      box(len, 0.7, 0.35, M.white, 0, 1.95, -0.12, g);
      for (let i = 0.6; i < len; i += 0.6) box(0.006, 0.66, 0.36, M.frame, -len / 2 + i, 1.95, -0.12, g, { cast: false });
      return g;
    };
    run(r.x + r.w - 0.32, r.z + 2.6, 4.2, -Math.PI / 2);
    run(r.x + 1.7, r.z + r.d - 0.32, 2.4, Math.PI);
    box(0.55, 0.012, 0.45, M.black, r.x + r.w - 0.32, 0.95, r.z + 1.6, root, { cast: false });
    box(0.6, 0.03, 0.42, M.steel, r.x + 1.6, 0.93, r.z + r.d - 0.32, root, { cast: false });
    box(0.8, 2.1, 0.7, M.steel, r.x + 0.5, 1.05, r.z + r.d - 0.4);
    rbox(1.9, 0.9, 0.95, 0.02, M.walnut, r.x + 1.7, 0.47, r.z + 2.4);
    box(2.0, 0.04, 1.05, top, r.x + 1.7, 0.94, r.z + 2.4);
    for (const dx of [1.1, 1.7, 2.3]) { cyl(0.18, 0.18, 0.05, M.linen, r.x + dx, 0.72, r.z + 1.6, root, 16); cyl(0.015, 0.015, 0.7, M.black, r.x + dx, 0.36, r.z + 1.6, root, 6); }
    for (const dx of [1.2, 2.2]) { cyl(0.004, 0.004, 0.9, M.black, r.x + dx, 2.45, r.z + 2.4, root, 4); lathe([[0.18, 0], [0.04, 0.22]], shadeMat('kitchen'), r.x + dx, 1.8, r.z + 2.4); }
    plant(r.x + 0.4, r.z + 0.4, 0.8, M.concrete);
  }
  // 04 main bedroom: bed, side tables, wardrobe, TV, armchair
  {
    const r = R.master;
    rugAt(T.rugBlue, 2.8, 2.0, r.x + 3, r.z + r.d - 2.6);
    bed(r.x + 3, r.z + r.d - 1.3, 1.8, Math.PI, M.blanket);
    for (const s of [-1, 1]) { rbox(0.5, 0.5, 0.42, 0.03, M.walnut, r.x + 3 + s * 1.35, 0.3, r.z + r.d - 0.32); tableLamp('master', r.x + 3 + s * 1.35, 0.55, r.z + r.d - 0.32); }
    rbox(0.62, 2.3, 2.6, 0.02, M.oakFurn, r.x + 0.36, 1.2, r.z + 2.4);
    for (let i = 0; i < 4; i++) box(0.01, 2.2, 0.005, M.frame, r.x + 0.68, 1.2, r.z + 1.1 + i * 0.65 + 0.33, root, { cast: false });
    tvAt('master', r.x + 3, r.z + 0.3, 0, 1.3);
    plant(r.x + 5.5, r.z + 0.5, 1.2);
  }
  // 05 kids room: two beds, toys, a desk
  {
    const r = R.kids;
    bed(r.x + 1.1, r.z + r.d - 1.3, 0.95, Math.PI, M.blanket2);
    bed(r.x + 3.9, r.z + r.d - 1.3, 0.95, Math.PI, M.blanket);
    rbox(0.45, 0.45, 0.4, 0.03, M.white, r.x + 2.5, 0.28, r.z + r.d - 0.3);
    tableLamp('kids', r.x + 2.5, 0.5, r.z + r.d - 0.3);
    box(1.4, 0.04, 0.6, M.oakFurn, r.x + 1.2, 0.73, r.z + 0.42);
    for (const dx of [-0.65, 0.65]) box(0.04, 0.72, 0.56, M.oakFurn, r.x + 1.2 + dx, 0.36, r.z + 0.42);
    chair(r.x + 1.2, r.z + 1.0, Math.PI);
    const mat = add(new THREE.CylinderGeometry(0.9, 0.9, 0.02, 40), std({ color: '#e8c873', roughness: 1 }), r.x + 2.6, 0.13, r.z + 2.6, root, { cast: false });
    for (const [dx, dz, c, s] of [[2.3, 2.4, '#d1553f', 0.26], [2.7, 2.9, '#3b78c4', 0.22], [3.0, 2.3, '#47a67a', 0.24]]) rbox(s, s, s, 0.03, std({ color: c, roughness: 0.6 }), r.x + dx, 0.13 + s / 2, r.z + dz);
    lathe([[0, 0], [0.18, 0.05], [0.2, 0.2], [0.14, 0.32], [0, 0.34]], std({ color: '#b88a5e', roughness: 1 }), r.x + 3.3, 0.13, r.z + 2.9, root, 16);
    art(r.x + 4.92, 1.6, r.z + 1.2, -Math.PI / 2, 0.7, 0.9, 340);
  }
  // 06 bathroom: tub, vanity with a mirror, a toilet, a glass shower
  {
    const r = R.bath;
    rbox(1.75, 0.56, 0.82, 0.12, M.gloss, r.x + 1.1, 0.4, r.z + 0.55);
    rbox(1.5, 0.1, 0.6, 0.1, std({ color: '#b9dbe3', roughness: 0.05, transparent: true, opacity: 0.8 }), r.x + 1.1, 0.62, r.z + 0.55, root, { cast: false });
    rbox(1.3, 0.5, 0.5, 0.02, M.walnut, r.x + 3.6, 0.6, r.z + 2.7);
    box(1.32, 0.04, 0.52, M.marble, r.x + 3.6, 0.87, r.z + 2.7);
    rbox(0.4, 0.1, 0.32, 0.05, M.gloss, r.x + 3.6, 0.92, r.z + 2.7);
    box(1.0, 0.8, 0.02, M.mirror, r.x + 3.6, 1.55, r.z + 2.92, root, { cast: false });
    rbox(0.38, 0.4, 0.55, 0.15, M.gloss, r.x + 2.2, 0.32, r.z + 2.62);
    box(0.02, 2.1, 1.0, M.glass, r.x + 0.95, 1.1, r.z + 2.4, root, { cast: false }).renderOrder = 3;
    plant(r.x + 4.6, r.z + 0.4, 0.7, M.white);
  }
  // 07 study: desk, chair, screen, a wall of books
  {
    const r = R.study;
    box(1.8, 0.04, 0.75, M.walnut, r.x + 2.2, 0.75, r.z + 2.4);
    for (const dx of [-0.85, 0.85]) box(0.05, 0.74, 0.7, M.black, r.x + 2.2 + dx, 0.37, r.z + 2.4);
    rbox(0.7, 0.42, 0.03, 0.01, M.black, r.x + 2.2, 1.05, r.z + 2.6);
    const screen = std({ color: '#0b0d10', emissive: new THREE.Color('#a8c8ff'), emissiveIntensity: 0.25 });
    box(0.66, 0.38, 0.005, screen, r.x + 2.2, 1.05, r.z + 2.58, root, { cast: false });
    chair(r.x + 2.2, r.z + 1.7, 0, M.black, M.sofa2);
    const shelf = group(r.x + 0.3, r.z + 1.5, Math.PI / 2);
    box(2.2, 2.2, 0.36, M.oakFurn, 0, 1.1, 0, shelf);
    box(2.1, 2.1, 0.01, std({ map: T.books, roughness: 0.9 }), 0, 1.1, 0.185, shelf, { cast: false });
    tableLamp('study', r.x + 1.5, 0.77, r.z + 2.55);
    rugAt(T.rugRed, 2.2, 1.4, r.x + 2.2, r.z + 1.8);
  }
  // plants and the front door mat
  plant(9.25, -0.5, 1.2, M.concrete); plant(10.2, -0.5, 0.9, M.concrete);

  /* AC units high on a wall, with a cold strip */
  for (const r of F.rooms) {
    if (!r.hasAc) continue;
    const strip = std({ color: '#e6eef5', emissive: new THREE.Color('#79c7ff'), emissiveIntensity: 0 });
    const spot = { majlis: [r.x + 3, r.z + r.d - 0.2, Math.PI], living: [r.x + 1.3, r.z + r.d - 0.2, Math.PI], kitchen: [r.x + r.w - 0.2, r.z + 4.35, -Math.PI / 2], master: [r.x + r.w - 0.2, r.z + 3, -Math.PI / 2], kids: [r.x + r.w - 0.2, r.z + 2.5, -Math.PI / 2], study: [r.x + 0.9, r.z + r.d - 0.2, Math.PI] }[r.id];
    const g = group(spot[0], spot[1], spot[2]); g.position.y = 2.45;
    rbox(0.95, 0.28, 0.2, 0.04, M.white, 0, 0, 0, g);
    box(0.85, 0.025, 0.01, strip, 0, -0.08, 0.1, g, { cast: false });
    const air = [];
    for (let i = 0; i < 8; i++) { const s = add(new THREE.SphereGeometry(0.03, 6, 4), new THREE.MeshBasicMaterial({ color: '#cfeeff', transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, g, { cast: false, receive: false }); s.userData.phase = i / 8; air.push(s); }
    bits[r.id].ac = { strip, air };
  }

  /* the alarm: a thin line along the top of the boundary wall */
  const alarmMat = new THREE.LineBasicMaterial({ color: '#e5484d', transparent: true, opacity: 0 });
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([[-0.6, -9.2], [11.1, -9.2], [11.1, -9.2], [16.6, -9.2], [16.6, 11.2], [-0.6, 11.2], [-0.6, -9.2]].map(([x, z]) => new THREE.Vector3(x, 2.01, z))), alarmMat));

  /* ---------- sky, sun, moon, environment ---------- */
  const skyUniforms = { top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunAmt: { value: 0 } };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyUniforms,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vDir; void main(){ float h = clamp(vDir.y, 0.0, 1.0); vec3 c = mix(horizon, top, pow(h, 0.55)); float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0); c += sunCol * (pow(s, 600.0) * 6.0 + pow(s, 12.0) * 0.35) * sunAmt; gl_FragColor = vec4(c, 1.0); }',
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), skyMat);
  scene.add(sky);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat));
  const envGround = new THREE.Mesh(new THREE.CircleGeometry(49, 24), new THREE.MeshBasicMaterial({ color: '#b8a888' }));
  envGround.rotation.x = -Math.PI / 2; envGround.position.y = -1; envScene.add(envGround);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envTarget = null, envHour = -1;
  const refreshEnv = () => { envTarget?.dispose(); envTarget = pmrem.fromScene(envScene, 0.02); scene.environment = envTarget.texture; };

  const sun = new THREE.DirectionalLight('#fff1dc', 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 120 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const moon = new THREE.DirectionalLight('#8ea6ff', 0);
  moon.position.set(-20, 30, 14);
  scene.add(moon);
  const stars = (() => {
    const pos = [];
    for (let i = 0; i < 900; i++) { const a = rnd() * Math.PI * 2, e = 0.06 + rnd() * 1.4, r = 170; pos.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff', size: 0.7, transparent: true, opacity: 0, depthWrite: false }));
    scene.add(p);
    return p;
  })();
  const skyAt = (h, s, dark) => {
    const day = new THREE.Color('#7fb2e0'), dayH = new THREE.Color('#dfe7ea');
    const golden = new THREE.Color('#5f86b8'), goldenH = new THREE.Color('#f2b27a');
    const night = new THREE.Color('#0a1022'), nightH = new THREE.Color('#1b2236');
    const low = 1 - Math.min(1, s.el * 4);
    skyUniforms.top.value.copy(day).lerp(golden, low).lerp(night, dark);
    skyUniforms.horizon.value.copy(dayH).lerp(goldenH, low).lerp(nightH, dark);
    skyUniforms.sunCol.value.set(low > 0.5 ? '#ffb070' : '#fff6e0');
    skyUniforms.sunAmt.value = s.el > 0 ? 1 : 0;
  };

  /* ---------- camera: drag to turn, wheel or pinch to zoom, tap a floor to go in ---------- */
  const wide = () => { const a = stage.clientWidth / Math.max(1, stage.clientHeight); return a < 0.9 ? 50 : a < 1.3 ? 44 : 40; };
  const view = { az: -0.55, el: 0.92, dist: 33, tx: 0, ty: 0, tz: 0.5 };
  view.goal = { ...view };
  const toWorld = (r) => new THREE.Vector3(r.x + r.w / 2 + root.position.x, 0, r.z + r.d / 2 + root.position.z);
  const home = () => Object.assign(view.goal, { tx: 0, tz: -1.2, dist: wide(), el: 0.88 });
  F.onSelect.push((id) => {
    const r = R[id];
    if (!r) return home();
    const p = toWorld(r);
    Object.assign(view.goal, { tx: p.x, tz: p.z, dist: Math.max(r.w, r.d) * 2.4 + 9, el: 1.0 });
  });
  F.onView.push((what) => {
    if (what === 'gate') Object.assign(view.goal, { tx: 5.5, tz: -11, dist: 15, el: 0.42, az: -0.3 });
    if (what === 'energy') Object.assign(view.goal, { tx: 5.5, tz: -8, dist: 20, el: 0.75 });
    if (what === 'pool') Object.assign(view.goal, { tx: -3, tz: -8.5, dist: 14, el: 0.6 });
    if (what === 'home') home();
  });

  const ray = new THREE.Raycaster();
  const pointers = new Map();
  let drag = null, pinch = 0;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0 };
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drag = null; }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) view.goal.dist = THREE.MathUtils.clamp(view.goal.dist * (pinch / d), 7, 60);
      pinch = d;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX; drag.y = e.clientY;
    view.goal.az -= dx * 0.006;
    view.goal.el = THREE.MathUtils.clamp(view.goal.el + dy * 0.004, 0.25, 1.35);
    stage.classList.add('turned');
  });
  const up = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = 0;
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
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); view.goal.dist = THREE.MathUtils.clamp(view.goal.dist * (1 + Math.sign(e.deltaY) * 0.08), 7, 60); }, { passive: false });

  /* small labels that follow the rooms */
  const chips = {};
  for (const r of F.rooms) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.dataset.room = r.id;
    b.innerHTML = '<i aria-hidden="true"></i><span></span>';
    b.querySelector('span').textContent = r.name;
    b.addEventListener('click', () => F.select(F.selected === r.id ? null : r.id));
    labels.append(b);
    chips[r.id] = b;
  }

  /* ---------- size ---------- */
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 42 : 32;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(() => { resize(); if (!F.selected) home(); }).observe(stage);
  resize();
  home(); Object.assign(view, { ...view.goal, goal: view.goal });

  /* curtains: gather a panel towards its side of the window */
  const setCurtain = (mesh, open) => {
    const { side, w, base } = mesh.userData;
    const p = mesh.geometry.attributes.position;
    const half = w / 2, width = half * (1 - open * 0.8);
    for (let i = 0; i < p.count; i++) {
      const u = (base[i * 3] + half / 2) / half; // 0..1 across the panel
      const x = side < 0 ? -half + u * width : half - u * width;
      const folds = 0.03 + open * 0.07;
      p.setXYZ(i, x - (side < 0 ? -half / 2 : half / 2) + (side < 0 ? -half / 2 : half / 2), base[i * 3 + 1], Math.sin(u * Math.PI * 9) * folds);
    }
    p.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  };

  /* ---------- draw loop ---------- */
  const clock = new THREE.Clock();
  const warm = new THREE.Color('#ffb76b'), cool = new THREE.Color('#f2f5ff'), col = new THREE.Color(), tmp = new THREE.Vector3();
  const camXZ = new THREE.Vector2(), tgtXZ = new THREE.Vector2();
  let gateX = F.gateOpen ? 1 : 0, alarmA = 0, visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(stage);

  const frame = () => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden || !stage.clientWidth) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    const k = still ? 1 : 1 - Math.pow(0.003, dt);

    for (const key of ['az', 'el', 'dist', 'tx', 'tz']) view[key] += (view.goal[key] - view[key]) * k;
    camera.position.set(view.tx + Math.sin(view.az) * Math.cos(view.el) * view.dist, Math.sin(view.el) * view.dist, view.tz - Math.cos(view.az) * Math.cos(view.el) * view.dist);
    camera.lookAt(view.tx, 0.4, view.tz);

    // walls between the camera and what it looks at drop to a low section
    camXZ.set(camera.position.x - root.position.x, camera.position.z - root.position.z);
    tgtXZ.set(view.tx - root.position.x, view.tz - root.position.z);
    for (const w of walls) {
      const sc = (camXZ.x - w.mid.x) * w.normal.x + (camXZ.y - w.mid.y) * w.normal.y;
      const st = (tgtXZ.x - w.mid.x) * w.normal.x + (tgtXZ.y - w.mid.y) * w.normal.y;
      const along = w.horiz ? Math.abs(tgtXZ.x - w.mid.x) : Math.abs(tgtXZ.y - w.mid.y);
      const between = sc * st < 0 && Math.abs(st) < 9 && along < w.half + 5;
      w.cut += ((between ? 1 : 0) - w.cut) * (still ? 1 : 1 - Math.pow(0.0005, dt));
      w.g.scale.y = 1 - w.cut * 0.75; // a cut wall stays as a low section, windows and curtains and all
    }

    // sun, sky, light for the hour
    const hr = F.hour, s = F.sunAt(hr), dark = F.darkness(hr);
    sun.position.set(Math.cos(s.az) * 40, Math.max(s.el, 0.03) * 50 + 3, -Math.sin(s.az) * 26 - 14);
    sun.intensity = 3.4 * Math.min(1, s.el * 3);
    sun.color.set(s.el < 0.2 ? '#ffc48c' : '#fff3e2');
    sun.castShadow = s.el > 0.02;
    skyUniforms.sunDir.value.copy(sun.position).normalize();
    moon.intensity = 0.32 * dark;
    stars.material.opacity = Math.max(0, dark - 0.3) * 1.3;
    skyAt(hr, s, dark);
    if (Math.abs(hr - envHour) >= 0.25) { envHour = hr; refreshEnv(); }
    scene.environmentIntensity = 0.1 + 0.9 * (1 - dark);
    renderer.toneMappingExposure = 0.95 + dark * 0.35;

    for (const r of F.rooms) {
      const b = bits[r.id];
      const target = r.light.on ? r.light.dim / 100 : 0;
      b.level += (target - b.level) * (still ? 1 : 1 - Math.pow(0.002, dt));
      col.copy(cool).lerp(warm, r.light.warm / 100);
      b.light.color.copy(col);
      b.light.intensity = b.level * (6 + dark * 30);
      if (windowMats[r.id]) { windowMats[r.id].emissive.copy(col); windowMats[r.id].emissiveIntensity = b.level * dark * 0.9; windowMats[r.id].opacity = 0.22 + b.level * dark * 0.4; }
      b.pick.material.opacity = F.selected === r.id ? 0.06 + Math.sin(t * 3) * 0.02 : 0;
      if (b.ac) {
        b.acOn += ((r.ac.on ? 1 : 0) - b.acOn) * k;
        b.ac.strip.emissiveIntensity = b.acOn * 2;
        for (const a of b.ac.air) {
          const p = (t * 0.3 + a.userData.phase) % 1;
          a.position.set(Math.sin(p * 8 + a.userData.phase * 30) * 0.3, -0.15 - p * 0.8, 0.15 + p * 1.2);
          a.material.opacity = still ? 0 : b.acOn * (1 - p) * 0.6;
        }
      }
      if (b.tv) {
        b.tvOn += ((r.tv ? 1 : 0) - b.tvOn) * k;
        b.tv.emissiveIntensity = b.tvOn * (0.7 + (still ? 0 : Math.sin(t * 2.7) * 0.2 + Math.sin(t * 7.1) * 0.1));
        b.tv.emissive.setHSL((0.55 + Math.sin(t * 0.2) * 0.1) % 1, 0.4, 0.6);
        if (b.tvLight) { b.tvLight.color.copy(b.tv.emissive); b.tvLight.intensity = b.tvOn * (0.6 + dark * 3.5) * b.tv.emissiveIntensity; }
      }
      if (b.curtains.length) {
        const want = r.curtain ?? 100;
        if (Math.abs(want - b.curtainAt) > 0.3 || !b.curtainDone) {
          b.curtainAt += (want - b.curtainAt) * (still ? 1 : 1 - Math.pow(0.02, dt));
          b.curtains.forEach((c) => setCurtain(c, b.curtainAt / 100));
          b.curtainDone = Math.abs(want - b.curtainAt) <= 0.3;
        }
      }
      tmp.set(r.x + r.w / 2, 0.3, r.z + r.d / 2).add(root.position).project(camera);
      const chip = chips[r.id];
      chip.style.transform = `translate(${((tmp.x * 0.5 + 0.5) * stage.clientWidth).toFixed(1)}px, ${((-tmp.y * 0.5 + 0.5) * stage.clientHeight).toFixed(1)}px) translate(-50%, -50%)`;
      chip.classList.toggle('on', r.light.on);
      chip.classList.toggle('sel', F.selected === r.id);
      chip.classList.toggle('dim', !!F.selected && F.selected !== r.id);
      chip.setAttribute('aria-pressed', String(F.selected === r.id));
    }
    for (const l of lamps) {
      const lvl = bits[l.room].level;
      l.m.emissiveIntensity = lvl * (l.k || 1) * (0.6 + dark * 1.2);
      if (!l.k) l.m.emissive.copy(col.copy(cool).lerp(warm, R[l.room].light.warm / 100));
    }

    const poolOn = F.pool.light;
    poolLight.color.set(F.pool.colour);
    poolLight.intensity = poolOn ? 4 + dark * 14 : 0;
    waterMat.emissive.set(poolOn ? F.pool.colour : '#000');
    waterMat.emissiveIntensity = poolOn ? 0.15 + dark * 0.45 + (still ? 0 : Math.sin(t * 1.7) * 0.04) : 0;
    const gOn = F.garden.on ? 1 : 0;
    bollardMat.emissiveIntensity = gOn * (0.4 + dark * 2.4);
    for (const l of gardenLights) l.intensity = gOn * dark * 3;
    streetGlow.emissiveIntensity = dark * 3; streetLight.intensity = dark * 22;
    gateX += ((F.gateOpen ? 1 : 0) - gateX) * (still ? 1 : 1 - Math.pow(0.25, dt));
    gate.children[0].position.set(-gateX * 2.7, 0, Math.min(1, gateX * 4) * 0.2);
    gate.children[1].position.set(2.45 - gateX * 5.15, 0, Math.min(1, gateX * 4) * 0.32);
    const armed = F.security.mode !== 'off';
    alarmA += ((armed ? 1 : 0) - alarmA) * k;
    alarmMat.opacity = alarmA * (still ? 0.8 : 0.5 + Math.sin(t * 2.4) * 0.3);
    alarmMat.color.set(F.security.mode === 'away' ? '#e5484d' : '#f5a524');

    renderer.render(scene, camera);
  };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); report(false); });
  report(true);
  frame();
}

function mulberry(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
