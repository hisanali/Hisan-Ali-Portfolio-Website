/* Sidra Tailors: the garment in 3D.
   A dishdasha or abaya built to the customer's numbers and dressed on a tailor's form: the body is
   lofted ring by ring from the neck to the hem (shoulder slope, chest, hips, hem sweep, folds that
   deepen as the cloth falls), the sleeves hang from the shoulders, and the collar, buttons, tassel,
   kumma and sheila are real pieces. Stitching, embroidery and trims are painted on a canvas and
   wrapped on. Drag to turn it. All sizes are centimetres. app.js owns the design; this file only
   draws what it is given, and reports if WebGL is missing so app.js can fall back to the drawing. */
import * as THREE from '/templates/lib/three.module.min.js';

const canvas = document.getElementById('gl');
const stage = document.getElementById('stage');
const dimLabel = document.getElementById('dim');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const API = (window.Sidra3D = { ok: false });

let renderer = null;
try {
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('no WebGL');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (error) { renderer = null; }
if (renderer) build();
document.documentElement.classList.toggle('no-gl', !API.ok);

function build() {
  const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  /* ---------- the room ---------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e6e0d5');
  const canvasTex = (w, h, paint, srgb = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const plaster = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#e9e4da'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '120,105,80'},${rnd() * 0.012})`; const r = 2 + rnd() * 26; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, r, r * (0.4 + rnd()), rnd() * 3, 0, TAU); g.fill(); }
  });
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(4, 3);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(1400, 700), new THREE.MeshStandardMaterial({ map: plaster, roughness: 1 }));
  wall.position.set(0, 300, -70); wall.receiveShadow = true; scene.add(wall);
  const boards = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#b89a72'; g.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) {
      const y = row * h / 8, off = (row % 2) * 260 + rnd() * 120;
      for (let x = -off; x < w; x += 520) { const tone = 150 + rnd() * 34; g.fillStyle = `rgb(${tone + 30},${tone},${tone - 38})`; g.fillRect(x, y, 518, h / 8 - 2); }
      for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(90,62,30,${0.04 + rnd() * 0.07})`; g.lineWidth = 0.6 + rnd() * 1.4; const yy = y + rnd() * h / 8; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(w * 0.3, yy + rnd() * 6 - 3, w * 0.6, yy + rnd() * 6 - 3, w, yy + rnd() * 4 - 2); g.stroke(); }
      g.fillStyle = 'rgba(60,40,20,0.35)'; g.fillRect(0, y + h / 8 - 2, w, 2);
    }
  });
  boards.wrapS = boards.wrapT = THREE.RepeatWrapping; boards.repeat.set(5, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1400, 900), new THREE.MeshStandardMaterial({ map: boards, roughness: 0.62, metalness: 0 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = 380; floor.receiveShadow = true; scene.add(floor);
  const skirting = new THREE.Mesh(new THREE.BoxGeometry(1400, 11, 2), new THREE.MeshStandardMaterial({ color: '#f1ede5', roughness: 0.7 }));
  skirting.position.set(0, 5.5, -69); skirting.receiveShadow = true; scene.add(skirting);

  /* soft studio light: a window to the left, a bounce from the right, and a warm room to reflect */
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), new THREE.MeshBasicMaterial({ color: '#cdc6b8', side: THREE.BackSide })));
  const pane = (x, y, z, w, h, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
  pane(-34, 18, 22, 34, 40, '#ffffff'); pane(30, 10, 26, 22, 30, '#fff4e2'); pane(0, 45, 0, 50, 50, '#f6f2ea'); pane(0, -45, 0, 80, 80, '#8a7355');
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(envScene, 0.03).texture;
  scene.environmentIntensity = 0.42;
  const key = new THREE.DirectionalLight('#fff3e0', 2.3);
  key.position.set(-150, 300, 250); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 50, far: 900 });
  key.shadow.bias = -0.0015; key.shadow.normalBias = 1.4; key.shadow.radius = 6;
  key.target.position.set(0, 90, 0); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#dfe6f2', 0.55); fill.position.set(220, 140, 200); scene.add(fill);
  scene.add(new THREE.HemisphereLight('#fbf7ee', '#a08c70', 0.42));

  /* ---------- cloth ---------- */
  const CLOTH = { // roughness, sheen, weave bump, weave kind, threads per 10 cm tile
    fine: [0.78, 0.25, 0.18, 'plain', 1.0], blend: [0.74, 0.3, 0.14, 'plain', 1.2], spun: [0.92, 0.12, 0.3, 'plain', 0.8], sheen: [0.42, 0.9, 0.06, 'satin', 1.4],
    linen: [0.95, 0.08, 0.6, 'slub', 0.7], wool: [0.97, 0.35, 0.5, 'twill', 0.7], nida: [0.5, 0.7, 0.05, 'satin', 1.4], crepe: [0.9, 0.2, 0.4, 'grain', 1.0], chiffon: [0.6, 0.6, 0.16, 'plain', 1.5],
  };
  const weaves = {};
  const weave = (kind) => weaves[kind] || (weaves[kind] = (() => {
    const t = canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
      if (kind === 'grain') { for (let i = 0; i < 9000; i++) { const v = 90 + rnd() * 90; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); } return; }
      const n = kind === 'satin' ? 128 : 64, s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const over = kind === 'twill' ? (i + j) % 4 < 2 : kind === 'satin' ? (i * 3 + j) % 5 === 0 : (i + j) % 2 === 0;
        let v = over ? 168 : 96; v += (rnd() - 0.5) * (kind === 'slub' ? 70 : 22);
        g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i * s, j * s, s, s);
      }
      if (kind === 'slub') for (let i = 0; i < 70; i++) { const v = rnd() > 0.5 ? 215 : 60; g.fillStyle = `rgba(${v},${v},${v},0.55)`; if (rnd() > 0.4) g.fillRect(rnd() * w, Math.floor(rnd() * n) * s, 20 + rnd() * 90, s); else g.fillRect(Math.floor(rnd() * n) * s, rnd() * h, s, 20 + rnd() * 60); }
    }, false);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  })());
  const fabric = (colour, tex, map, w, h) => { // w, h: the size of the piece in cm, so the weave stays the same scale everywhere
    const [rough, sheen, bump, kind, density] = CLOTH[tex] || CLOTH.fine, c = new THREE.Color(colour), dark = c.getHSL({}).l < 0.4;
    const b = weave(kind).clone(); b.needsUpdate = true; b.repeat.set(w / 6 * density, h / 6 * density);
    return new THREE.MeshPhysicalMaterial({ color: map ? '#ffffff' : c, map: map || null, roughness: rough, sheen: sheen * (dark ? 0.6 : 1), sheenRoughness: 0.5, sheenColor: dark ? c.clone().lerp(new THREE.Color('#9aa3b5'), 0.35) : new THREE.Color('#ffffff'), bumpMap: b, bumpScale: bump * 5, side: THREE.DoubleSide, shadowSide: THREE.BackSide, envMapIntensity: 1 });
  };
  const THREAD = { tone: null, gold: '#c9a24a', silver: '#c5c8ce', copper: '#b87348', pearl: '#efe9dc' };
  const shade = (hex, k) => { const c = new THREE.Color(hex), l = c.getHSL({}).l; return '#' + c.offsetHSL(0, 0, l > 0.5 ? -k : k).getHexString(); };

  /* a loft: rows of points wrapped into a tube. ring(i) returns [x, y, z] for column j */
  const loft = (rows, cols, point, closed = true) => {
    const pos = new Float32Array((rows + 1) * (cols + 1) * 3), uv = new Float32Array((rows + 1) * (cols + 1) * 2), idx = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
      const k = i * (cols + 1) + j, p = point(i / rows, j / cols);
      pos.set(p, k * 3); uv[k * 2] = j / cols; uv[k * 2 + 1] = 1 - i / rows;
      if (i < rows && j < cols) idx.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    if (closed) { const n = g.attributes.normal; for (let i = 0; i <= rows; i++) { const a = i * (cols + 1), b = a + cols, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } }
    return g;
  };
  const perim = (a, b) => Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));

  /* ---------- one garment ---------- */
  function garment(o, g, texSize = 2048) {
    const group = new THREE.Group(), dd = g === 'dishdasha', m = o.m, bust = dd ? m.chest : m.bust;
    const ease = { slim: 8, regular: 16, loose: 26 }[o.fit] ?? 16, butterfly = !dd && o.cut === 'butterfly';
    const hemY = dd ? 9 : 3, slope = 7.5, tipY = hemY + m.length - slope, topY = tipY + slope, hs = m.shoulder / 2;
    const neckC = dd ? m.neck + 3 : 44, nRx = neckC / TAU * 1.04, nRz = neckC / TAU * 0.96, drop = dd ? (o.style === 'saudi' || o.style === 'kuwaiti' ? 3 : 5.5) : 6.5;
    const pC = bust + ease + (butterfly ? 22 : 0), aC = pC * 0.2, bC = aC * 0.56, chestY = tipY - 23;
    const pHip = dd ? pC * 1.06 : Math.max(m.hips + ease, pC) * (butterfly ? 1.2 : 1), hipY = tipY - 60;
    const pHem = dd ? pC * (o.fit === 'slim' ? 1.2 : 1.3) : pHip * (butterfly ? 1.75 : o.fit === 'slim' ? 1.3 : o.fit === 'loose' ? 1.65 : 1.48);
    const folds = dd ? 0.1 : butterfly ? 0.12 : 0.1, yoke = 0.12;
    const yk = (t) => { const q = (t - 0.68) / 0.32; return t < 0.68 ? [t / 0.68 * 0.84, t / 0.68 * 0.6] : [0.84 + 0.16 * Math.sin(q * Math.PI / 2), 0.6 + 0.4 * (1 - Math.cos(q * Math.PI / 2))]; }; // out along the shoulder, then round the corner
    const widthAt = (y) => { // half width and half depth of the cloth at a height
      if (y >= chestY) { const t = smooth(tipY, chestY, y); return [lerp(hs, aC, t), lerp(bC * 0.86, bC, t)]; }
      if (y >= hipY) { const t = smooth(chestY, hipY, y), a = pHip * 0.2; return [lerp(aC, a, t), lerp(bC, a * 0.58, t)]; }
      const t = ((hipY - y) / (hipY - hemY)) ** 1.5, a0 = pHip * 0.2, a1 = pHem * 0.195; return [lerp(a0, a1, t), lerp(a0 * 0.58, a1 * 0.66, t)];
    };
    const wave = (th, s) => { const w = 0.55 * Math.cos(8 * th + 1.3 + s * 0.4) + 0.3 * Math.cos(13 * th + 0.4 - s * 0.6) + 0.15 * Math.cos(5 * th + 2.1); return Math.sign(w) * Math.abs(w) ** 0.7 * 0.8 + 0.12; }; // soft ridges, sharper valleys
    const neckY = (s) => topY - (s > 0 ? drop * s ** 1.5 : -1 * s * s), endY = (s) => tipY - (s > 0 ? drop + 2.5 : 3) * s * s;
    const skin = (v, u) => { // v: 0 at the neck, 1 at the hem. u: around, front centre at 0.25
      const th = u * TAU, c = Math.cos(th), s = Math.sin(th), sq = (q, n) => Math.sign(q) * Math.abs(q) ** (2 / n), yE = endY(s);
      if (v < yoke) {
        const t = v / yoke, [e, gy] = yk(t), [aE, bE] = widthAt(yE);
        return [lerp(nRx, aE, e) * c, lerp(neckY(s), yE, gy), lerp(nRz, bE, e) * s + 1.5 * (1 - t)];
      }
      const t = (v - yoke) / (1 - yoke), y = lerp(yE, hemY, t), [a, b] = widthAt(y), n = lerp(2, 2.3, smooth(0.05, 0.4, t)), k = 1 + folds * smooth(0.04, 0.75, t) * (0.8 + t) * wave(th, t * 2.2);
      return [a * sq(c, n) * k, y, b * sq(s, n) * k];
    };
    const frontZ = (y, x = 0) => { const [a, b] = widthAt(Math.min(y, tipY)); return b * Math.sqrt(Math.max(0, 1 - (x / a) ** 2)) * (y > tipY ? 0.9 : 1); };
    const front = []; for (let i = 0; i <= 60; i++) { const q = skin(i / 60 * 0.5, 0.25); front.push([q[1], q[2]]); }
    const fz = (y) => { for (let i = 1; i < front.length; i++) if (front[i][0] <= y) { const [y0, z0] = front[i - 1], [y1, z1] = front[i]; return lerp(z0, z1, (y0 - y) / Math.max(1e-6, y0 - y1)); } return front[front.length - 1][1]; };
    const vOf = (y, s = 1) => yoke + (1 - yoke) * (endY(s) - y) / (endY(s) - hemY);

    /* paint the body cloth: one canvas wrapped from side seam to side seam */
    const T = texSize, colour = o.colour, line = shade(colour, 0.13), faint = shade(colour, 0.07);
    const thread = dd ? (o.thread === 'tone' ? shade(colour, 0.2) : o.thread) : THREAD[o.trimColour] || shade(colour, 0.22);
    const map = canvasTex(T, T, (c) => {
      c.fillStyle = colour; c.fillRect(0, 0, T, T);
      const Y = (y) => vOf(y) * T, X = (cm, y) => T * 0.25 + cm * T / perim(...widthAt(Math.min(y, tipY))), cmY = T * (1 - yoke) / (tipY - hemY), cmX = T / pC;
      const stitch = (x1, y1, x2, y2, col = line, w = 0.16) => { c.strokeStyle = col; c.lineWidth = Math.max(1.5, w * cmX); c.setLineDash([0.5 * cmY, 0.28 * cmY]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); };
      const seam = (x1, y1, x2, y2, col = line, w = 0.14) => { c.strokeStyle = col; c.lineWidth = Math.max(1.2, w * cmX); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
      const band = (y0, hcm, kind, col) => { // a decorated band right round the garment
        const y1 = y0 + hcm * cmY, mid = (y0 + y1) / 2, step = 1.5 * cmX;
        c.fillStyle = col; c.strokeStyle = col;
        if (kind === 'piping') { c.fillRect(0, mid - 0.22 * cmY, T, 0.44 * cmY); return; }
        c.fillRect(0, y0, T, 0.16 * cmY); c.fillRect(0, y1 - 0.16 * cmY, T, 0.16 * cmY);
        for (let x = 0; x < T + step; x += step) motif(x, mid, hcm * cmY * 0.5, kind, col, step);
      };
      const motif = (x, y, r, kind, col, step) => {
        c.fillStyle = col; c.strokeStyle = col; c.lineWidth = Math.max(1.6, 0.15 * cmX);
        if (kind === 'crystals') { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, r * 0.32, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r * 0.2, 0, TAU); c.fill(); c.beginPath(); c.arc(x + step / 2, y - r * 0.5, r * 0.11, 0, TAU); c.arc(x + step / 2, y + r * 0.5, r * 0.11, 0, TAU); c.fill(); }
        else if (kind === 'lace') { c.beginPath(); c.arc(x, y + r * 0.2, r * 0.62, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(x, y + r * 0.2, r * 0.3, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(x + step / 2, y - r * 0.45, r * 0.13, 0, TAU); c.fill(); }
        else if (kind === 'suri') { c.beginPath(); c.arc(x, y, r * 0.24, 0, TAU); c.fill(); }
        else if (kind === 'classic') { c.fillRect(x - step * 0.3, y - r * 0.12, step * 0.6, r * 0.24); }
        else { c.beginPath(); c.moveTo(x, y - r * 0.6); c.lineTo(x + step * 0.3, y); c.lineTo(x, y + r * 0.6); c.lineTo(x - step * 0.3, y); c.closePath(); c.stroke(); c.beginPath(); c.arc(x, y, r * 0.14, 0, TAU); c.fill(); c.beginPath(); c.arc(x + step / 2, y, r * 0.1, 0, TAU); c.fill(); }
      };
      const pxcm = (py) => { const t = py / (yoke * T); if (t >= 1) return T / perim(...widthAt(lerp(endY(1), hemY, (py / T - yoke) / (1 - yoke)))); const e = yk(Math.max(t, 0))[0]; const [aE, bE] = widthAt(endY(1)); return T / perim(lerp(nRx, aE, e), lerp(nRz, bE, e)); }; // the cloth is narrower round the neck, so a centimetre is more pixels there
      const xAt = (cm, py) => T * 0.25 + cm * pxcm(py);
      const vline = (cm, y0, y1, col = line, w = 0.14, dashed = false) => { c.strokeStyle = col; c.lineWidth = Math.max(1.3, w * cmX); if (dashed) c.setLineDash([0.5 * cmY, 0.28 * cmY]); c.beginPath(); for (let y = y0; y <= y1; y += 6) c.lineTo(xAt(cm, y), y); c.lineTo(xAt(cm, y1), y1); c.stroke(); c.setLineDash([]); };
      const column = (cm, y0, y1, wcm, kind, col) => { // the same band, running down
        if (kind === 'piping') { vline(cm, y0, y1, col, 0.4); return; }
        vline(cm - wcm / 2, y0, y1, col, 0.26); vline(cm + wcm / 2, y0, y1, col, 0.26);
        const step = 1.5 * cmY; for (let y = y0 + step / 2; y < y1; y += step) { const k = pxcm(y); c.save(); c.translate(xAt(cm, y), y); c.rotate(Math.PI / 2); c.scale(1, k / cmX); motif(0, 0, wcm * cmX / 2, kind, col, step); c.restore(); }
      };
      const neckBand = (hcm, kind, col) => { const k = T / neckC, y0 = 0.5 * cmY, hh = hcm * cmY * 1.5, step = 1.5 * k; c.fillStyle = col; if (kind === 'piping') { c.fillRect(0, y0, T, 0.5 * cmY); return; } c.fillRect(0, y0, T, 0.2 * cmY); c.fillRect(0, y0 + hh, T, 0.2 * cmY); for (let x = step / 2; x < T; x += step) { c.save(); c.translate(x, y0 + hh / 2 + 0.1 * cmY); c.scale(k / cmX, 1.5); motif(0, 0, hcm * cmY / 2, kind, col, 1.5 * cmX); c.restore(); } };
      const sideSeam = shade(colour, 0.035); seam(1, yoke * T, 1, T, sideSeam); seam(T / 2, yoke * T, T / 2, T, sideSeam); // side seams
      stitch(0, Y(hemY + 3), T, Y(hemY + 3), line); // hem
      seam(0, 0.004 * T, T, 0.004 * T, line, 0.5); // neck binding
      if (dd) {
        const omani = o.style === 'omani', collar = o.style === 'saudi' || o.style === 'kuwaiti', pl = Y(tipY - (collar ? 34 : 27));
        if (omani) {
          const emb = o.emb, w = emb === 'hand' ? 6.6 : 5.2, bw = emb === 'hand' ? 1.7 : emb === 'suri' ? 1.3 : 1.1;
          if (emb !== 'none') {
            neckBand(emb === 'hand' ? 1.9 : 1.4, emb, thread);
            column(-w / 2, 0, pl, bw, emb, thread); column(w / 2, 0, pl, bw, emb, thread);
            c.save(); c.beginPath(); c.rect(xAt(-w / 2 - bw / 2, pl), pl - 0.1 * cmY, (w + bw) * cmX, 2 * cmY); c.clip(); band(pl, bw, emb, thread); c.restore();
          } else { vline(-2.4, 0, pl, line, 0.14, true); vline(2.4, 0, pl, line, 0.14, true); stitch(xAt(-2.4, pl), pl, xAt(2.4, pl), pl); }
          vline(0, 0, pl - 1.8 * cmY, line, 0.2);
        } else if (o.style === 'emirati') { vline(0, 0, pl, line, 0.2); vline(-0.9, 0, pl, line, 0.14, true); vline(0.9, 0, pl, line, 0.14, true); }
        else if (o.style === 'saudi') { vline(-1.7, 0, pl); vline(1.7, 0, pl); vline(-1.3, 0, pl, line, 0.14, true); vline(1.3, 0, pl, line, 0.14, true); seam(xAt(-1.7, pl), pl, xAt(1.7, pl), pl); }
        else { vline(1.5, 0, pl, line, 0.16); vline(-1.7, 0, pl, faint, 0.14, true); }
        if (o.pocket === 'chest') { const px = X(6.5, chestY), pw = 11 * cmX, py = Y(tipY - 19), ph = 12.5 * cmY; c.strokeStyle = line; c.lineWidth = Math.max(1.3, 0.14 * cmX); c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + ph - 1.6 * cmY); c.lineTo(px + pw / 2, py + ph); c.lineTo(px + pw, py + ph - 1.6 * cmY); c.lineTo(px + pw, py); c.closePath(); c.stroke(); stitch(px, py + 2 * cmY, px + pw, py + 2 * cmY); }
        for (const side of [0.5 - 0.035, 0.035, 1 - 0.035, 0.5 + 0.035]) seam(side * T, vOf(hipY + 14, 0) * T, side * T, vOf(hipY - 4, 0) * T, faint, 0.2); // side pocket openings
      } else {
        const trim = o.trim, at = o.trimAt || {}, w = { piping: 0.6, lace: 3.4, crystals: 2.4, embroidery: 3.6 }[trim] || 0, open = o.cut === 'open', kind = trim === 'embroidery' ? 'hand' : trim;
        if (open) { for (let y = 0; y < T; y += 4) { const x = xAt(0, y), k = pxcm(y), g2 = c.createLinearGradient(x - 1.4 * k, 0, x + 1.4 * k, 0); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.5, 'rgba(0,0,0,0.6)'); g2.addColorStop(0.58, 'rgba(255,255,255,0.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - 1.4 * k, y, 2.8 * k, 4); } }
        else vline(0, 0, Y(tipY - 34), line, 0.2);
        if (trim !== 'none') {
          if (at.front) { const end = open ? T : Y(tipY - 42), off = w / 2 + 0.9; if (open) { column(-off, 0, end, w, kind, thread); column(off, 0, end, w, kind, thread); } else column(0, 0, end, w, kind, thread); neckBand(Math.min(w, 2), kind, thread); }
          if (at.hem) band(Y(hemY + 5 + w), w, kind, thread);
        }
      }
    });
    const body = new THREE.Mesh(loft(texSize > 1024 ? 120 : 70, texSize > 1024 ? 160 : 96, skin), fabric(colour, o.tex, map, pC, m.length));
    body.castShadow = body.receiveShadow = true; group.add(body);

    /* sleeves: tubes that hang from the shoulder */
    const sStyle = dd ? 'dish' : butterfly ? 'wing' : o.sleeve, len = m.sleeve - 1, lean = (butterfly ? 26 : dd ? 13 : 15) * Math.PI / 180;
    const cuffKind = dd ? o.cuff : null, sleeveMap = canvasTex(512, 1024, (c) => {
      c.fillStyle = colour; c.fillRect(0, 0, 512, 1024);
      const cm = 1024 / len;
      c.strokeStyle = faint; c.lineWidth = 2; c.beginPath(); c.moveTo(384, 0); c.lineTo(384, 1024); c.stroke(); // underarm seam
      const dash = (y, col = line) => { c.strokeStyle = col; c.lineWidth = 2.5; c.setLineDash([7, 4]); c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); c.setLineDash([]); };
      if (dd) {
        if (cuffKind === 'open') { dash(1024 - 2.2 * cm); if (o.style === 'omani' && o.emb !== 'none') { c.fillStyle = thread; c.fillRect(0, 1024 - 4.6 * cm, 512, 0.2 * cm); c.fillRect(0, 1024 - 3.4 * cm, 512, 0.2 * cm); for (let x = 8; x < 512; x += 16) { c.beginPath(); c.arc(x, 1024 - 3.9 * cm, o.emb === 'classic' ? 1.6 : 3, 0, TAU); c.fill(); } } }
        else { c.strokeStyle = line; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 1024 - 7 * cm); c.lineTo(512, 1024 - 7 * cm); c.stroke(); dash(1024 - 6.5 * cm); dash(1024 - 0.7 * cm); c.beginPath(); c.moveTo(128, 1024 - 7 * cm); c.lineTo(128, 1024); c.stroke(); }
      } else {
        const trim = o.trim, w = { piping: 0.6, lace: 3.4, crystals: 2.4, embroidery: 3.6 }[trim] || 0;
        dash(1024 - 1.5 * cm, faint);
        if (trim !== 'none' && o.trimAt?.cuffs) {
          const y0 = 1024 - (w + 3.5) * cm, y1 = y0 + w * cm, mid = (y0 + y1) / 2, r = w * cm / 2; c.fillStyle = thread; c.strokeStyle = thread; c.lineWidth = 2;
          if (trim === 'piping') c.fillRect(0, mid - 2, 512, 4.5);
          else { c.fillRect(0, y0, 512, 2.5); c.fillRect(0, y1 - 2.5, 512, 2.5); const n = butterfly || o.sleeve === 'bell' ? 26 : 16, step = 512 / n;
            for (let i = 0; i < n; i++) { const x = (i + 0.5) * step; if (trim === 'crystals') { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, mid, r * 0.34, 0, TAU); c.fill(); c.fillStyle = thread; c.beginPath(); c.arc(x, mid, r * 0.2, 0, TAU); c.fill(); } else if (trim === 'lace') { c.beginPath(); c.arc(x, mid + r * 0.3, r * 0.6, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(x, mid + r * 0.3, r * 0.28, Math.PI, 0); c.stroke(); } else { c.beginPath(); c.moveTo(x, mid - r * 0.6); c.lineTo(x + step * 0.3, mid); c.lineTo(x, mid + r * 0.6); c.lineTo(x - step * 0.3, mid); c.closePath(); c.stroke(); c.beginPath(); c.arc(x, mid, r * 0.15, 0, TAU); c.fill(); } } }
        }
      }
    });
    /* set-in sleeves: each starts as an armhole ring tucked into the shoulder, swings out over the shoulder
       point, then falls along the arm with a slight bend forward, round as if an arm were inside */
    const top = [butterfly ? 13 : dd ? 8.2 : 8.8, butterfly ? 7.5 : 6.6], end = { dish: cuffKind === 'open' ? [6.2, 5.2] : [5, 4.4], straight: [8.4, 6.6], bell: [15.5, 9.5], cuffed: [4.3, 3.9], wing: [25, 9] }[sStyle];
    /* Each sleeve grows out of the body itself. Its first ring is an armhole traced on the body surface (from the
       shoulder top down to the armpit, front to back), so cloth meets cloth along a seam with no gap or step.
       The next rings stand upright just outside the shoulder, then turn to hang along the arm. */
    const pitY = tipY - (butterfly ? 30 : 21), vTop = yoke * 0.6, vPit = yoke + (1 - yoke) * (tipY - pitY) / (tipY - hemY), du = butterfly ? 0.11 : 0.085;
    const side = Math.max(hs, widthAt(pitY)[0]), C0 = [side - 0.6, (tipY + pitY) / 2 + 1], d1 = [Math.sin(lean), -Math.cos(lean)];
    const P0 = C0, P1 = [C0[0] + d1[0] * 6 + 0.8, C0[1] + d1[1] * 6], P2 = [P1[0] + d1[0] * (len - 10), P1[1] + d1[1] * (len - 10)];
    const arm = (v) => { const w = 1 - v, x = w * w * P0[0] + 2 * w * v * P1[0] + v * v * P2[0], y = w * w * P0[1] + 2 * w * v * P1[1] + v * v * P2[1], tx = 2 * w * (P1[0] - P0[0]) + 2 * v * (P2[0] - P1[0]), ty = 2 * w * (P1[1] - P0[1]) + 2 * v * (P2[1] - P1[1]), l = Math.hypot(tx, ty); return { x, y, t: [tx / l, ty / l], n: [-ty / l, tx / l] }; };
    const radii = (v) => {
      const f = sStyle === 'bell' ? v ** 2.4 : sStyle === 'wing' ? v ** 1.3 : v;
      let rx = lerp(top[0], end[0], f), rz = lerp(top[1], end[1], f);
      if (sStyle === 'cuffed') { const base = [lerp(top[0], 8.4, v), lerp(top[1], 6.8, v)], puff = 1 + 0.22 * smooth(0.45, 0.84, v), g2 = smooth(0.85, 0.93, v); rx = lerp(base[0] * puff, end[0], g2); rz = lerp(base[1] * puff, end[1], g2); }
      if (dd && cuffKind !== 'open') { const g2 = smooth(1 - 9 / len, 1 - 6.5 / len, v); rx = lerp(lerp(top[0], 6.2, v), end[0], g2); rz = lerp(lerp(top[1], 5.4, v), end[1], g2); }
      const hTop = (tipY + 1.5 - pitY) / 2 + 0.2; // the opening is as tall as the armhole at the start
      return [lerp(hTop, rx, smooth(0, 0.22, v)), lerp(Math.min(rz, 6.4), rz, smooth(0, 0.3, v))];
    };
    const th = (ph) => ph;
    const cuffAt = [];
    for (const sg of [-1, 1]) {
      const hole = (ph) => { const v = (vTop + vPit) / 2 - (vPit - vTop) / 2 * Math.cos(ph), du2 = du * Math.sin(ph) * (0.55 + 0.45 * smooth(-0.6, 0.6, -Math.cos(ph))), u = sg > 0 ? du2 : 0.5 - du2, q = skin(v, (u + 1) % 1); return q; };
      const tube = (v, u) => {
        const ph = u * TAU * sg, q = arm(v), [rx, rz] = radii(v), co = Math.cos(ph), si = Math.sin(ph);
        const w = smooth(0.02, 0.3, v), U = [lerp(0, q.n[0], w), lerp(1, q.n[1], w)], ul = Math.hypot(U[0], U[1]); // upright at the shoulder, across the arm lower down
        const crease = 0.016 * smooth(0.3, 0.42, v) * (1 - smooth(0.6, 0.78, v)) * Math.sin(v * 46 + si * 2) * (0.6 - 0.4 * co);
        const k = 1 + crease + 0.03 * smooth(0.15, 0.6, v) * (Math.cos(3 * th(ph) + sg) + 0.5 * Math.cos(5 * th(ph) + v * 5));
        const out = [sg * (q.x + U[0] / ul * co * rx * k), q.y + U[1] / ul * co * rx * k, si * rz * k + 4 * v * v];
        const b = smooth(0, 0.07, v); if (b >= 1) return out;
        const h = hole(ph); return [lerp(h[0], out[0], b), lerp(h[1], out[1], b), lerp(h[2], out[2], b)];
      };
      const sl = new THREE.Mesh(loft(texSize > 1024 ? 72 : 44, 64, tube), fabric(colour, o.tex, sleeveMap, 56, len));
      sl.castShadow = sl.receiveShadow = true; group.add(sl);
      const e = arm(1);
      cuffAt.push({ sg, x: sg * e.x, y: e.y, z: 4.8, top: [sg * (hs + 0.8), tipY + 0.1],  end: [sg * (e.x + e.n[0] * end[0]), e.y + e.n[1] * end[0]], rx: end[0], rz: end[1], nor: [sg * e.n[0], e.n[1]], dir: [sg * e.t[0], e.t[1]] });
    }

    /* the small real pieces */
    const btnMat = { plain: new THREE.MeshPhysicalMaterial({ color: shade(colour, 0.03), roughness: 0.35, clearcoat: 0.6 }), pearl: new THREE.MeshPhysicalMaterial({ color: '#f4efe6', roughness: 0.18, iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1 }), gold: new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 1, roughness: 0.25 }) }[dd ? o.buttons || 'plain' : 'plain'];
    const button = (x, y, z, r = 0.6, rot = 0) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.22, 20), btnMat); b.rotation.x = Math.PI / 2; b.rotation.z = rot; b.position.set(x, y, z); b.castShadow = true; group.add(b); const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, 0.07, 6, 20), btnMat); rim.position.set(x, y, z + 0.12); group.add(rim); };
    const neckFrontY = topY - drop, plain = fabric(colour, o.tex, null, 40, 8);
    if (dd) {
      if (o.style === 'saudi' || o.style === 'kuwaiti') {
        const h = o.style === 'saudi' ? 3.8 : 3.2, gap = 0.012;
        const collar = new THREE.Mesh(loft(6, 72, (w, u) => { const v = 1 - w, uu = lerp(0.25 + gap, 1.25 - gap, u), p = skin(0, uu % 1), in_ = 1 - 0.07 * v; return [p[0] * in_, p[1] + h * v - 0.2, (p[2] - 1.5) * in_ + 1.5 + 0.35 * v * (1 - v) * 4]; }, false), plain);
        collar.castShadow = true; group.add(collar);
        button(0.55, neckFrontY + h * 0.5, nRz + 1.5 + 0.35, 0.5); if (o.style === 'saudi') button(0.55, neckFrontY + h * 0.5 - 1.6, nRz + 1.5 + 0.4, 0.5);
        if (o.style === 'saudi') for (let i = 0; i < 3; i++) { const y = neckFrontY - 5 - i * 8.5; button(0, y, fz(y) + 0.2, 0.58); }
      }
      if ((o.style === 'omani' || o.style === 'emirati') && o.tassel !== 'none') {
        const em = o.style === 'emirati', L = { short: 9, classic: 14, long: 21 }[o.tassel] * (em ? 1.9 : 1), tc = o.tasselColour === 'match' ? shade(colour, 0.06) : o.tasselColour, x = em ? 0 : 2.6, y0 = neckFrontY - (em ? 0.4 : 1.2);
        const mat = new THREE.MeshStandardMaterial({ color: tc, roughness: 0.85 });
        const pts = []; for (let i = 0; i <= 8; i++) { const y = y0 - L * 0.62 * i / 8; pts.push(new THREE.Vector3(x, y, fz(y) + 0.45)); }
        const yb = y0 - L * 0.62, zb = fz(yb - L * 0.2) + 0.95;
        const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.17, 6), mat);
        const head = new THREE.Mesh(new THREE.SphereGeometry(em ? 0.5 : 0.62, 14, 10), mat); head.position.set(x, yb, zb);
        const tuftTex = canvasTex(64, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 64, 64); for (let i = 0; i < 64; i += 2) { c.fillStyle = `rgba(0,0,0,${0.06 + rnd() * 0.2})`; c.fillRect(i, 0, 1, 64); } });
        const tuft = new THREE.Mesh(new THREE.CylinderGeometry(em ? 0.4 : 0.55, em ? 0.6 : 0.95, L * 0.38, 16, 1, true), new THREE.MeshStandardMaterial({ color: tc, map: tuftTex, roughness: 0.9, side: THREE.DoubleSide })); tuft.position.set(x, yb - L * 0.19, zb);
        [cord, head, tuft].forEach((p) => { p.castShadow = true; group.add(p); });
      }
      if (cuffKind !== 'open') for (const cf of cuffAt) { const y = cf.y - cf.dir[1] * 3.4, x = cf.x - cf.dir[0] * 3.4 + cf.nor[0] * (cf.rx + 0.15); const b = new THREE.Mesh(cuffKind === 'link' ? new THREE.BoxGeometry(0.3, 1.1, 1.1) : new THREE.CylinderGeometry(0.55, 0.55, 0.25, 18), cuffKind === 'link' ? new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: 1, roughness: 0.2 }) : btnMat); if (cuffKind !== 'link') b.rotation.z = Math.PI / 2; b.position.set(x, y, cf.z - 2); b.castShadow = true; group.add(b); }
    } else if (o.cut === 'classic') button(0, neckFrontY - 1.2, nRz + 1.9, 0.45);

    /* the tailor's form inside */
    const linen = new THREE.MeshStandardMaterial({ color: '#d9cfbc', roughness: 0.95, bumpMap: weave('slub'), bumpScale: 0.5 }), wood = new THREE.MeshStandardMaterial({ color: '#8a5e36', roughness: 0.45 }), metal = new THREE.MeshStandardMaterial({ color: '#3a3733', metalness: 0.7, roughness: 0.4 });
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(nRx - 1.2, nRx - 0.3, 14, 32), linen); neck.scale.z = (nRz - 0.4) / (nRx - 0.3); neck.position.set(0, topY + 1, 1.2);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), linen); chest.scale.set(hs * 0.93, 13, bC * 0.82); chest.position.set(0, tipY - 10, 0);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(nRx - 0.9, nRx - 1.1, 1.3, 32), wood); cap.scale.z = neck.scale.z; cap.position.set(0, topY + 8.6, 1.2);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 12), wood); knob.position.set(0, topY + 10.4, 1.2);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, hemY + 30, 16), metal); pole.position.y = (hemY + 30) / 2;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(15, 16, 1.6, 40), metal); foot.position.y = 0.8;
    [neck, chest, cap, knob, pole, foot].forEach((p) => { p.castShadow = true; p.receiveShadow = true; group.add(p); });

    /* the extra piece, on a stool beside the form */
    const extra = dd ? o.kumma : o.sheila;
    if (extra) {
      const sx = (butterfly ? 86 : 70) + Math.max(0, pHem * 0.195 - 34), sz = 6, sh = 62, stool = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 3, 40), wood); seat.position.y = sh - 1.5; stool.add(seat);
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5, leg = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1, sh - 2, 10), wood); leg.position.set(Math.cos(a) * 11, (sh - 2) / 2, Math.sin(a) * 11); leg.rotation.z = -Math.cos(a) * 0.1; leg.rotation.x = Math.sin(a) * 0.1; stool.add(leg); }
      if (dd) {
        const kt = canvasTex(1024, 256, (c) => { c.fillStyle = '#f7f4ec'; c.fillRect(0, 0, 1024, 256); const t = o.thread === 'tone' ? '#8a8577' : o.thread; c.fillStyle = t; c.strokeStyle = t; c.lineWidth = 3; c.fillRect(0, 18, 1024, 5); c.fillRect(0, 232, 1024, 5); for (let x = 16; x < 1024; x += 32) { c.beginPath(); c.moveTo(x, 60); c.lineTo(x + 13, 128); c.lineTo(x, 196); c.lineTo(x - 13, 128); c.closePath(); c.stroke(); c.beginPath(); c.arc(x, 128, 4, 0, TAU); c.fill(); c.beginPath(); c.arc(x + 16, 44, 3, 0, TAU); c.arc(x + 16, 212, 3, 0, TAU); c.fill(); } });
        const tt = canvasTex(256, 256, (c) => { c.fillStyle = '#f7f4ec'; c.fillRect(0, 0, 256, 256); const t = o.thread === 'tone' ? '#8a8577' : o.thread; c.strokeStyle = t; c.fillStyle = t; c.lineWidth = 3; for (const r of [112, 70]) { c.beginPath(); c.arc(128, 128, r, 0, TAU); c.stroke(); } for (let i = 0; i < 16; i++) { const a = i * TAU / 16; c.beginPath(); c.arc(128 + Math.cos(a) * 91, 128 + Math.sin(a) * 91, 5, 0, TAU); c.fill(); } c.beginPath(); c.arc(128, 128, 9, 0, TAU); c.fill(); });
        const side = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 9, 8.5, 48, 1, true), new THREE.MeshStandardMaterial({ map: kt, roughness: 0.9 })); side.position.y = sh + 4.25;
        const lid = new THREE.Mesh(new THREE.CircleGeometry(8.6, 48), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.9 })); lid.rotation.x = -Math.PI / 2; lid.position.y = sh + 8.5;
        stool.add(side, lid);
      } else {
        const st = canvasTex(256, 256, (c) => { c.fillStyle = colour; c.fillRect(0, 0, 256, 256); if (o.trim !== 'none') { c.fillStyle = thread; c.fillRect(0, 222, 256, o.trim === 'piping' ? 5 : 3); if (o.trim !== 'piping') { c.fillRect(0, 196, 256, 3); for (let x = 10; x < 256; x += 20) { c.beginPath(); c.arc(x, 210, 4, 0, TAU); c.fill(); } } } });
        const fm = fabric(colour, o.tex, st, 26, 18);
        for (let i = 0; i < 3; i++) { const slab = new THREE.Mesh(new THREE.BoxGeometry(24 - i * 0.6, 1.5, 17 - i * 0.4, 1, 1, 1), fm); slab.position.set(0, sh + 0.75 + i * 1.5, 0); slab.rotation.y = (i - 1) * 0.03; stool.add(slab); }
      }
      stool.traverse((p) => { if (p.isMesh) { p.castShadow = true; p.receiveShadow = true; } });
      stool.position.set(sx, 0, sz); group.userData.stool = stool;
    }

    const cf = cuffAt[1];
    Object.assign(group.userData, {
      top: topY + 11, hemY, tipY, wide: Math.max(pHem * 0.195 * 1.15, hs + 26, butterfly ? 60 : 0), extraX: extra ? (butterfly ? 86 : 70) + Math.max(0, pHem * 0.195 - 34) + 16 : 0,
      views: { collar: [[0, tipY - 9, 0], 54, 0], chest: [[0, tipY - 20, 0], 70, 0], swatch: [[9, tipY - 34, 0], 11, 0.25], cuff: [[cf.x, cf.y + 9, cf.z], Math.max(40, cf.rx * 3.4), -0.6], hem: [[0, hemY + 9, 0], 58, 0.3] },
      dims: {
        length: [[-(pHem * 0.195 + 9), topY - 1, 6], [-(pHem * 0.195 + 9), hemY, 6]], shoulder: [[-hs, topY + 13, 0], [hs, topY + 13, 0]],
        chest: [[-aC, chestY, bC + 1.5], [aC, chestY, bC + 1.5]], bust: [[-aC, chestY, bC + 1.5], [aC, chestY, bC + 1.5]], hips: [[-pHip * 0.2, hipY, pHip * 0.117 + 1.5], [pHip * 0.2, hipY, pHip * 0.117 + 1.5]],
        sleeve: [[cf.top[0] + 6, cf.top[1] + 3, 4], [cf.end[0] + 6, cf.end[1], 6]], neck: [[-nRx, topY - drop - 3.5, nRz + 4], [nRx, topY - drop - 3.5, nRz + 4]],
      },
    });
    return group;
  }
  const dispose = (group) => { group.userData.stool?.removeFromParent(); if (group.userData.stool) clean(group.userData.stool); clean(group); };
  const clean = (group) => group.traverse((p) => { if (!p.isMesh) return; p.geometry.dispose(); const mt = p.material; [mt.map, mt.bumpMap].forEach((t) => { if (t && !Object.values(weaves).includes(t) && t !== plaster && t !== boards) t.dispose(); }); mt.dispose(); });

  /* ---------- camera: drag to turn, buttons to move in ---------- */
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 3000);
  const cam = { yaw: 0, pitch: 0.07, target: new THREE.Vector3(0, 80, 0), span: 180 }, goal = { yaw: 0, pitch: 0.07, target: new THREE.Vector3(0, 80, 0), span: 180 };
  let current = null, viewName = 'full', dirty = true, raf = 0, dimKey = null, dimText = '', sized = [0, 0];
  const UP = new THREE.Vector3(0, 1, 0), aim = new THREE.Vector3(), table = new THREE.Group(); scene.add(table);
  const place = (c, cm, aspect, pad = 1) => { // pad: room for the header and the view buttons that sit over the picture
    const fov = c.fov * Math.PI / 180, fit = Math.max(cm.span, cm.wide ? cm.wide / Math.max(aspect, 0.2) : 0) * (cm.wide ? pad : 1), dist = fit / 2 / Math.tan(fov / 2);
    const t = aim.copy(cm.target).applyAxisAngle(UP, cm.yaw || 0); // the form turns, the room stays
    c.position.set(t.x, t.y + Math.sin(cm.pitch) * dist, t.z + Math.cos(cm.pitch) * dist);
    c.lookAt(t);
  };
  const frame = (name, u, into, keepYaw) => {
    if (name === 'full' || !u.views[name]) { const left = -u.wide, right = Math.max(u.wide, u.extraX); into.target.set((left + right) / 2, (u.top + u.hemY) / 2 - 3, 0); into.span = (u.top - u.hemY + 22) * 1.04; into.wide = (right - left) * 1.12; if (!keepYaw) into.yaw = 0; into.pitch = 0.06; }
    else { const [t, span, yaw] = u.views[name]; into.target.set(...t); into.span = span; into.wide = 0; if (!keepYaw) into.yaw = yaw; into.pitch = name === 'hem' ? 0.16 : 0.05; }
  };
  const dimGroup = new THREE.Group(); table.add(dimGroup);
  const dimMat = new THREE.LineBasicMaterial({ color: '#1f1d1a', depthTest: false, transparent: true });
  const setDim = () => {
    dimGroup.clear(); const d = current && dimKey && current.userData.dims[dimKey];
    dimLabel.hidden = !d; if (!d) return;
    const a = new THREE.Vector3(...d[0]), b = new THREE.Vector3(...d[1]), n = new THREE.Vector3(b.y - a.y, a.x - b.x, 0).normalize().multiplyScalar(2.4);
    const pts = [a, b, a.clone().add(n), a.clone().sub(n), b.clone().add(n), b.clone().sub(n)];
    const line = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), dimMat); line.renderOrder = 10; dimGroup.add(line);
    dimGroup.userData.mid = a.clone().lerp(b, 0.5); dimLabel.textContent = dimText;
  };
  let last = 0;
  const render = () => {
    raf = 0;
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    if (sized[0] !== w || sized[1] !== h) { renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); sized = [w, h]; }
    const now = performance.now(), k = still ? 1 : 1 - Math.exp(-Math.min(now - last, 120) / 110); last = now; let moving = false; // by the clock, so a slow device still arrives on time
    for (const p of ['yaw', 'pitch', 'span', 'wide']) { const d = (goal[p] || 0) - (cam[p] || 0); cam[p] = (cam[p] || 0) + d * k; if (Math.abs(d) > 0.002) moving = true; }
    if (cam.target.distanceTo(goal.target) > 0.02) moving = true; cam.target.lerp(goal.target, k);
    place(camera, cam, w / h, h / Math.max(h - 104, 120)); table.rotation.y = cam.yaw;
    renderer.render(scene, camera);
    const mid = dimGroup.userData.mid;
    if (mid && !dimLabel.hidden) { const p = mid.clone().applyAxisAngle(UP, cam.yaw).project(camera); dimLabel.style.transform = `translate(-50%,-50%) translate(${((p.x + 1) / 2 * w).toFixed(1)}px,${((1 - p.y) / 2 * h).toFixed(1)}px)`; }
    if (moving) raf = requestAnimationFrame(render);
  };
  const draw = () => { if (!raf) { last = performance.now() - 16; raf = requestAnimationFrame(render); } };

  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, yaw: goal.yaw, id: e.pointerId, moved: false }; });
  addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; if (!drag.moved && Math.abs(dx) < 6) return; if (!drag.moved) { drag.moved = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } stage.classList.add('turning', 'turned'); } goal.yaw = drag.yaw + dx * 0.009; draw(); });
  const drop = () => { if (drag?.moved) stage.classList.remove('turning'); drag = null; };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  canvas.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { goal.yaw += e.key === 'ArrowLeft' ? -0.3 : 0.3; draw(); e.preventDefault(); } });
  new ResizeObserver(draw).observe(stage);

  API.ok = true;
  API.set = (o, g) => { if (current) { table.remove(current); dispose(current); } current = garment(o, g); table.add(current); if (current.userData.stool) scene.add(current.userData.stool); frame(viewName, current.userData, goal, true); setDim(); draw(); };
  API.view = (name, snapTo) => { viewName = name; if (current) frame(name, current.userData, goal); if (snapTo) { cam.yaw = goal.yaw; cam.pitch = goal.pitch; cam.span = goal.span; cam.wide = goal.wide; cam.target.copy(goal.target); } draw(); };
  API.dim = (key, text) => { dimKey = key; dimText = text || ''; setDim(); draw(); };
  /* a small still of any design, for the option cards */
  const snapCam = new THREE.PerspectiveCamera(26, 1, 10, 3000);
  API.snap = (o, g, view, w, h) => {
    const temp = garment({ ...o, kumma: false, sheila: false }, g, 1024), c = { target: new THREE.Vector3() };
    table.visible = false; if (current?.userData.stool) current.userData.stool.visible = false; scene.add(temp);
    frame(view, temp.userData, c); if (view === 'full') { c.span *= 0.9; } snapCam.aspect = w / h; snapCam.updateProjectionMatrix(); place(snapCam, c, w / h); temp.rotation.y = c.yaw || 0;
    renderer.setPixelRatio(1); renderer.setSize(w * 2, h * 2, false); renderer.render(scene, snapCam);
    const url = canvas.toDataURL('image/jpeg', 0.86);
    scene.remove(temp); dispose(temp); table.visible = true; if (current?.userData.stool) current.userData.stool.visible = true; sized = [0, 0]; render();
    return url;
  };
}
