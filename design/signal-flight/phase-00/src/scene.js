// Concept-render scene for the Phase 00 plan. Not game code: it only draws stills from world.mjs.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as W from './world.mjs';

const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const V = (x, alt, y) => new THREE.Vector3(x, alt, y);
const paint = (w, h, draw, repeat = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

/* ---------- sky ---------- */
const skyUniforms = {top: {value: new THREE.Color()}, mid: {value: new THREE.Color()}, low: {value: new THREE.Color()}, glow: {value: new THREE.Color()}, sun: {value: new THREE.Vector3(0, 1, 0)}, disc: {value: 0}, stars: {value: 0}};
const skyMaterial = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUniforms,
  vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, glow, sun; uniform float disc, stars;
    float h(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ vec3 n = normalize(d); float y = max(n.y, 0.0);
      vec3 c = mix(low, mid, smoothstep(0.0, 0.16, y)); c = mix(c, top, smoothstep(0.1, 0.62, y));
      float s = max(dot(n, normalize(sun)), 0.0);
      c += glow * (pow(s, 6.0) * 0.55 + pow(s, 48.0) * 0.8) * (1.0 - smoothstep(0.0, 0.5, y) * 0.6);
      c += vec3(1.0, 0.95, 0.85) * disc * smoothstep(0.9994, 0.9998, s);
      
      if (n.y < 0.0) c = mix(c, low * 0.6, smoothstep(0.0, -0.2, n.y));
      gl_FragColor = vec4(c, 1.0); }`});
const sky = new THREE.Mesh(new THREE.SphereGeometry(40000, 48, 24), skyMaterial);
scene.add(sky);
const starPts = []; for (let i = 0; i < 900; i += 1) { const a = Math.random() * 6.283, e = 0.08 + Math.random() * 1.4; starPts.push(new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)).multiplyScalar(36000)); }
const stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(starPts), new THREE.PointsMaterial({color: 0xdfe8ff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false})); scene.add(stars);
const skyScene = new THREE.Scene(); const skyCopy = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), skyMaterial); skyScene.add(skyCopy);
const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 1.5;
Object.assign(sun.shadow.camera, {left: -2600, right: 2600, top: 2600, bottom: -2600, near: 100, far: 14000});
scene.fog = new THREE.FogExp2(0xffffff, 0.0001);

/* ---------- terrain and sea ---------- */
{
  const x0 = -5000, x1 = 11000, y0 = -5000, y1 = 3400, step = 30, nx = Math.round((x1 - x0) / step), ny = Math.round((y1 - y0) / step);
  const pos = [], col = [], idx = []; const c = new THREE.Color(), sand = new THREE.Color('#b8a184'), rock = new THREE.Color('#8a7460'), high = new THREE.Color('#6b5c50'), city = new THREE.Color('#77777c'), green = new THREE.Color('#6f7a55');
  for (let j = 0; j <= ny; j += 1) for (let i = 0; i <= nx; i += 1) {
    const x = x0 + i * step, y = y0 + j * step, e = W.elevation(x, y), sh = W.shore(x, y);
    pos.push(x, sh <= 0 ? -6 : e, y);
    const n = W.noise(x / 60, y / 60);
    c.copy(sand).lerp(rock, Math.min(1, e / 260)).lerp(high, Math.min(1, Math.max(0, (e - 300) / 400)));
    const band = (v, a, b, f) => Math.min(1, Math.max(0, (v - a) / f)) * Math.min(1, Math.max(0, (b - v) / f)), flat = Math.max(0, 1 - e / 70);
    c.lerp(city, 0.7 * flat * band(x, 2850, 6400, 300) * band(y, 1450, 3200, 250));
    c.lerp(city, 0.5 * flat * band(x, -100, 1500, 300) * band(y, 1650, 3200, 250));
    c.lerp(green, 0.3 * band(x, 4100, 5900, 350) * band(y, 600, 1800, 300) * band(e, 40, 360, 60));
    c.multiplyScalar(0.82 + n * 0.36); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < ny; j += 1) for (let i = 0; i < nx; i += 1) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e2 = d + 1; idx.push(a, d, b, b, d, e2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.96})); land.receiveShadow = true; land.castShadow = true; scene.add(land);
}
const ripple = paint(256, 256, (ctx, w, h) => { const img = ctx.createImageData(w, h); const waves = []; for (let i = 0; i < 26; i += 1) { const kx = Math.round((rnd() - 0.5) * 30), ky = Math.round(2 + rnd() * 22) * (rnd() < 0.5 ? 1 : -1); waves.push([kx, ky, rnd() * 6.28, 1 / Math.sqrt(1 + Math.hypot(kx, ky))]); } const f = (x, y) => waves.reduce((sum, [kx, ky, ph, a]) => sum + a * Math.sin((kx * x + ky * y) * Math.PI * 2 / w + ph), 0); for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { const dx = f(x + 1, y) - f(x - 1, y), dy = f(x, y + 1) - f(x, y - 1), i = (y * w + x) * 4; img.data[i] = 128 + dx * 220; img.data[i + 1] = 128 + dy * 220; img.data[i + 2] = 255; img.data[i + 3] = 255; } ctx.putImageData(img, 0, 0); });
ripple.colorSpace = THREE.NoColorSpace; ripple.repeat.set(1400, 1400);
const seaMaterial = new THREE.MeshStandardMaterial({color: 0x0c2a44, roughness: 0.2, metalness: 0.9, normalMap: ripple, normalScale: new THREE.Vector2(0.05, 0.05)});
const sea = new THREE.Mesh(new THREE.PlaneGeometry(90000, 90000), seaMaterial); sea.rotation.x = -Math.PI / 2; sea.position.y = 0; sea.receiveShadow = true; scene.add(sea);

/* ---------- facades ---------- */
const facade = (base, lit, draw) => { const cells = 8, S = 512, u = S / cells; const pick = () => lit[Math.floor(rnd() * lit.length)];
  const map = paint(S, S, (ctx) => { ctx.fillStyle = base; ctx.fillRect(0, 0, S, S); for (let i = 0; i < cells; i += 1) for (let j = 0; j < cells; j += 1) draw(ctx, i * u, j * u, u, false); });
  const glow = paint(S, S, (ctx) => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, S, S); for (let i = 0; i < cells; i += 1) for (let j = 0; j < cells; j += 1) draw(ctx, i * u, j * u, u, pick); });
  return {map, glow}; };
const texGlass = facade('#1d2c3d', ['#ffe2b0', '#fff3dc', '#cfe4ff', '#ffd28f'], (ctx, x, y, u, pick) => { if (!pick) { const gr = ctx.createLinearGradient(x, y, x, y + u); gr.addColorStop(0, '#31475c'); gr.addColorStop(1, '#1b2a3b'); ctx.fillStyle = gr; ctx.fillRect(x + 2, y + 5, u - 4, u - 8); ctx.fillStyle = '#0f1722'; ctx.fillRect(x, y, u, 4); ctx.fillStyle = '#8f9aa6'; ctx.fillRect(x, y, 1.5, u); ctx.fillRect(x + u / 2, y + 4, 1, u - 4); } else if (rnd() < 0.2) { ctx.fillStyle = pick(); ctx.globalAlpha = 0.35 + rnd() * 0.65; ctx.fillRect(x + 3, y + 8, (rnd() < 0.5 ? u / 2 : u) - 6, u - 14); ctx.globalAlpha = 1; } });
const texStone = facade('#b9ab97', ['#ffd9a0', '#ffe8c2', '#ffc87a'], (ctx, x, y, u, pick) => { if (!pick) { ctx.fillStyle = '#243241'; ctx.fillRect(x + 12, y + 14, u - 24, u - 30); ctx.fillStyle = '#9c8f7d'; ctx.fillRect(x, y + u - 6, u, 3); ctx.fillStyle = '#d6cab8'; ctx.fillRect(x + 10, y + u - 16, u - 20, 3); } else if (rnd() < 0.28) { ctx.fillStyle = pick(); ctx.globalAlpha = 0.4 + rnd() * 0.6; ctx.fillRect(x + 13, y + 15, u - 26, u - 32); ctx.globalAlpha = 1; } });
const texHotel = facade('#e9e4da', ['#ffd9a0', '#ffe6bd', '#ffbf75'], (ctx, x, y, u, pick) => { if (!pick) { ctx.fillStyle = '#22303f'; ctx.fillRect(x + 4, y + 10, u - 8, u - 26); ctx.fillStyle = '#f6f3ec'; ctx.fillRect(x, y + u - 14, u, 9); ctx.fillStyle = '#b8b2a6'; ctx.fillRect(x, y + u - 5, u, 3); ctx.fillStyle = '#cfc9bd'; ctx.fillRect(x, y, 3, u); } else if (rnd() < 0.45) { ctx.fillStyle = pick(); ctx.globalAlpha = 0.4 + rnd() * 0.6; ctx.fillRect(x + 5, y + 11, u - 10, u - 28); ctx.globalAlpha = 1; } });
const texVilla = facade('#eee8dc', ['#ffd9a0', '#ffc87a'], (ctx, x, y, u, pick) => { if (!pick) { ctx.fillStyle = '#2b3948'; ctx.fillRect(x + 18, y + 16, u - 38, u - 34); } else if (rnd() < 0.5) { ctx.fillStyle = pick(); ctx.fillRect(x + 19, y + 17, u - 40, u - 36); } });
const kinds = {
  glass: {tex: texGlass, bay: 3.2, floor: 4, mat: {roughness: 0.14, metalness: 0.88}},
  stone: {tex: texStone, bay: 3.6, floor: 3.6, mat: {roughness: 0.85, metalness: 0}},
  hotel: {tex: texHotel, bay: 4.2, floor: 3.4, mat: {roughness: 0.6, metalness: 0.05}},
  villa: {tex: texVilla, bay: 4.5, floor: 3.4, mat: {roughness: 0.9, metalness: 0}},
};
const buffers = {}; const litMaterials = [];
const buf = (k) => buffers[k] || (buffers[k] = {p: [], n: [], u: [], c: []});
const quad = (k, a, b, c, d, n, uw, vh, tint) => { const B = buf(k); [a, b, c, a, c, d].forEach((v) => { B.p.push(v.x, v.y, v.z); B.n.push(n.x, n.y, n.z); B.c.push(tint.r, tint.g, tint.b); }); B.u.push(0, 0, uw, 0, uw, vh, 0, 0, uw, vh, 0, vh); };
const white = new THREE.Color(1, 1, 1);
const box = (k, cx, cz, w, d, yb, yt, rot = 0, tint = white, roofKind = 'roof') => {
  const K = kinds[k] || {bay: 4, floor: 4}; const cs = Math.cos(rot), sn = Math.sin(rot);
  const P = (lx, y, lz) => new THREE.Vector3(cx + lx * cs - lz * sn, y, cz + lx * sn + lz * cs); const N = (lx, lz) => new THREE.Vector3(lx * cs - lz * sn, 0, lx * sn + lz * cs);
  const hw = w / 2, hd = d / 2, h = yt - yb; const off = Math.floor(rnd() * 8) / 8;
  const side = (a, b, n, len) => { const B = buf(k); const s = B.u.length; quad(k, a, b, b.clone().setY(yt), a.clone().setY(yt), n, len / K.bay / 8, h / K.floor / 8, tint); for (let i = s; i < B.u.length; i += 2) { B.u[i] += off; B.u[i + 1] += off; } };
  side(P(-hw, yb, hd), P(hw, yb, hd), N(0, 1), w); side(P(hw, yb, hd), P(hw, yb, -hd), N(1, 0), d); side(P(hw, yb, -hd), P(-hw, yb, -hd), N(0, -1), w); side(P(-hw, yb, -hd), P(-hw, yb, hd), N(-1, 0), d);
  quad(roofKind, P(-hw, yt, hd), P(hw, yt, hd), P(hw, yt, -hd), P(-hw, yt, -hd), new THREE.Vector3(0, 1, 0), 1, 1, tint);
};
const tints = ['#ffffff', '#cfe6ff', '#bfe9e2', '#ffe2c2', '#d9d2ff', '#e8f4ff'].map((c) => new THREE.Color(c));
const beacons = [], crownLights = [];
const blds = W.buildings();
blds.forEach((b) => {
  const g = Math.max(0, W.elevation(b.x, b.y) - 1), top = g + b.h, tint = b.kind === 'glass' ? tints[Math.floor(rnd() * tints.length)] : white;
  if (b.kind === 'glass' && b.h > 110) {
    box('stone', b.x, b.y, b.w + 10, b.d + 10, g, g + 14, b.rot); // podium
    const setback = b.h > 180 ? 0.72 : 1; box('glass', b.x, b.y, b.w, b.d, g + 14, g + b.h * setback, b.rot, tint);
    if (setback < 1) box('glass', b.x, b.y, b.w * 0.74, b.d * 0.74, g + b.h * setback, top, b.rot, tint);
    const tw = b.w * (setback < 1 ? 0.74 : 1), td = b.d * (setback < 1 ? 0.74 : 1);
    box('metal', b.x, b.y, tw * 0.5, td * 0.5, top, top + 7, b.rot); box('metal', b.x + 4, b.y, 1.2, 1.2, top + 7, top + 26 + rnd() * 20, b.rot);
    crownLights.push({x: b.x, y: top + 0.6, z: b.y, w: tw + 1, d: td + 1, rot: b.rot}); beacons.push(V(b.x + 4, top + 34, b.y));
  } else {
    box(b.kind, b.x, b.y, b.w, b.d, g, top, b.rot, tint);
    if (b.kind !== 'villa') { box('metal', b.x + b.w * 0.15, b.y, b.w * 0.3, b.d * 0.3, top, top + 3.5, b.rot); if (b.kind === 'hotel') { crownLights.push({x: b.x, y: top + 0.5, z: b.y, w: b.w + 1, d: b.d + 1, rot: b.rot, warm: true}); box('metal', b.x, b.y, b.w * 0.6, 6, top, top + 9, b.rot); } }
    if (b.h > 90) beacons.push(V(b.x, top + 6, b.y));
  }
});
const makeMesh = (k, material) => { const B = buffers[k]; if (!B) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); const m = new THREE.Mesh(g, material); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
Object.entries(kinds).forEach(([k, K]) => { const m = new THREE.MeshStandardMaterial({map: K.tex.map, emissiveMap: K.tex.glow, emissive: 0xffffff, emissiveIntensity: 1, vertexColors: true, ...K.mat}); litMaterials.push(m); makeMesh(k, m); });
makeMesh('roof', new THREE.MeshStandardMaterial({color: 0x4a4d55, roughness: 0.9, vertexColors: false}));
makeMesh('metal', new THREE.MeshStandardMaterial({color: 0x8b9099, roughness: 0.5, metalness: 0.6}));
const accent = new THREE.MeshBasicMaterial({color: 0x6fb4ff}); const accentWarm = new THREE.MeshBasicMaterial({color: 0xffc98a});
crownLights.forEach((c) => { const g = new THREE.Group(); [[0, c.d / 2, c.w, 0.5], [0, -c.d / 2, c.w, 0.5], [c.w / 2, 0, 0.5, c.d], [-c.w / 2, 0, 0.5, c.d]].forEach(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.9, d), c.warm ? accentWarm : accent); m.position.set(x, 0, z); g.add(m); }); g.position.set(c.x, c.y, c.z); g.rotation.y = -c.rot; scene.add(g); });

/* ---------- lights as points ---------- */
const glowTex = paint(64, 64, (ctx) => { const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64); }, false);
const pointSets = [];
const points = (list, color, size) => { const g = new THREE.BufferGeometry().setFromPoints(list); const m = new THREE.PointsMaterial({color, size, map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false}); const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p); pointSets.push(m); return p; };
points(beacons, 0xff3524, 15);

/* ---------- Signal Spire ---------- */
const S = W.PLACES.spire; const spire = new THREE.Group(); spire.position.set(S.x, W.elevation(S.x, S.y), S.y); scene.add(spire);
const glassMat = new THREE.MeshStandardMaterial({map: texGlass.map, emissiveMap: texGlass.glow, emissive: 0xffffff, roughness: 0.12, metalness: 0.9, color: 0xcfe6ff}); litMaterials.push(glassMat);
{
  const prof = [[30, 0], [22, 40], [15, 120], [12, 200], [13, 236], [24, 250], [25, 262], [14, 272], [6, 290], [2.2, 300], [1.2, 340]].map(([r, y]) => new THREE.Vector2(r, y));
  const lathe = new THREE.LatheGeometry(prof, 40); const uv = lathe.attributes.uv; for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 9); const m = new THREE.Mesh(lathe, glassMat); m.castShadow = true; spire.add(m);
  [[250, 24.6], [262, 25.6], [120, 15.6], [40, 22.6]].forEach(([y, r]) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.7, 8, 64), new THREE.MeshBasicMaterial({color: 0x3f9cff})); ring.rotation.x = Math.PI / 2; ring.position.y = y; spire.add(ring); });
}
const signal = new THREE.Sprite(new THREE.SpriteMaterial({map: glowTex, color: 0x3f9cff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false})); signal.position.set(0, 342, 0); signal.scale.set(110, 110, 1); spire.add(signal);
const signalCore = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), new THREE.MeshBasicMaterial({color: 0xbfe0ff})); signalCore.position.y = 342; spire.add(signalCore);
const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 420, 12, 1, true), new THREE.MeshBasicMaterial({color: 0x3f9cff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, fog: false})); beam.position.y = 342 + 210; spire.add(beam);

/* ---------- bridge ---------- */
const Bq = W.PLACES.bridge; const concrete = new THREE.MeshStandardMaterial({color: 0xb9b6ae, roughness: 0.8}); const steel = new THREE.MeshStandardMaterial({color: 0xd9dde2, roughness: 0.45, metalness: 0.5}); const dark = new THREE.MeshStandardMaterial({color: 0x3b3f47, roughness: 0.8});
const cableMat = new THREE.MeshStandardMaterial({color: 0xe8ecf2, roughness: 0.4, metalness: 0.6, emissive: 0x9fc8ff, emissiveIntensity: 0});
const add = (geo, mat, x, y, z, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; scene.add(m); return m; };
{
  const len = Bq.x2 - Bq.x1, mid = (Bq.x1 + Bq.x2) / 2, z = Bq.y;
  add(new THREE.BoxGeometry(len, 2.4, 34), concrete, mid, Bq.deck - 1.2, z); add(new THREE.BoxGeometry(len, 4, 5), steel, mid, Bq.deck - 4.4, z - 11); add(new THREE.BoxGeometry(len, 4, 5), steel, mid, Bq.deck - 4.4, z + 11);
  add(new THREE.BoxGeometry(len, 1.1, 0.5), steel, mid, Bq.deck + 0.6, z - 17); add(new THREE.BoxGeometry(len, 1.1, 0.5), steel, mid, Bq.deck + 0.6, z + 17);
  const cross = new THREE.InstancedMesh(new THREE.BoxGeometry(1.2, 3, 30), steel, Math.floor(len / 18)); const o = new THREE.Object3D(); for (let i = 0; i < cross.count; i += 1) { o.position.set(Bq.x1 + 9 + i * 18, Bq.deck - 4, z); o.updateMatrix(); cross.setMatrixAt(i, o.matrix); } scene.add(cross);
  Bq.towers.forEach((tx) => { [-19, 19].forEach((dz) => { add(new THREE.BoxGeometry(11, Bq.towerH + 10, 9), concrete, tx, Bq.towerH / 2 - 5, z + dz); }); [Bq.deck - 12, 130, Bq.towerH - 8].forEach((y) => add(new THREE.BoxGeometry(9, 7, 38), concrete, tx, y, z)); add(new THREE.BoxGeometry(30, 10, 64), concrete, tx, 2, z); });
  const cablePts = (dz) => { const p = [], [t1, t2] = Bq.towers, top = Bq.towerH; for (let x = Bq.x1; x <= Bq.x2 + 1; x += 12) { let y; if (x < t1) { const t = (x - Bq.x1) / (t1 - Bq.x1); y = Bq.deck + 3 + (top - Bq.deck - 3) * t * t; } else if (x > t2) { const t = (Bq.x2 - x) / (Bq.x2 - t2); y = Bq.deck + 3 + (top - Bq.deck - 3) * t * t; } else { const t = (x - t1) / (t2 - t1) * 2 - 1; y = Bq.deck + 8 + (top - Bq.deck - 8) * t * t; } p.push(V(x, y, z + dz)); } return p; };
  const hang = []; [-17, 17].forEach((dz) => { const p = cablePts(dz); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 240, 0.75, 6), cableMat, 0, 0, 0); p.forEach((q, i) => { if (i % 2 === 0 && q.y > Bq.deck + 5) hang.push(q); }); });
  const hm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 5), cableMat, hang.length); hang.forEach((q, i) => { o.position.set(q.x, (q.y + Bq.deck) / 2, q.z); o.scale.set(1, q.y - Bq.deck, 1); o.updateMatrix(); hm.setMatrixAt(i, o.matrix); }); scene.add(hm);
  const lamps = [], cableLamps = []; for (let x = Bq.x1; x <= Bq.x2; x += 30) { lamps.push(V(x, Bq.deck + 9, z - 16), V(x, Bq.deck + 9, z + 16)); } [-17, 17].forEach((dz) => cablePts(dz).forEach((q, i) => { if (i % 2) cableLamps.push(q.clone().setY(q.y + 1)); }));
  points(lamps, 0xffd9a0, 11); points(cableLamps, 0x9fd0ff, 8);
  const tops = []; Bq.towers.forEach((tx) => [-19, 19].forEach((dz) => tops.push(V(tx, Bq.towerH + 8, z + dz)))); points(tops, 0xff3524, 20);
  for (let x = Bq.x1 + 60; x < Bq.x2; x += 120) if (x < Bq.towers[0] - 40 || x > Bq.towers[1] + 40) add(new THREE.BoxGeometry(6, Bq.deck, 22), concrete, x, Bq.deck / 2 - 2, z);
}

/* ---------- roads, street lights, traffic ---------- */
const roadTex = paint(128, 256, (ctx, w, h) => { ctx.fillStyle = '#2b2d33'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#d8d8d2'; ctx.fillRect(4, 0, 3, h); ctx.fillRect(w - 7, 0, 3, h); ctx.fillStyle = '#e8c35a'; ctx.fillRect(w / 2 - 4, 0, 3, h); ctx.fillRect(w / 2 + 1, 0, 3, h); ctx.fillStyle = '#d8d8d2'; [0.25, 0.75].forEach((f) => ctx.fillRect(w * f - 1, 0, 2, h * 0.5)); });
const roadMat = new THREE.MeshStandardMaterial({map: roadTex, roughness: 0.85}); const streetLamps = [], head = [], tail = [];
const roadHeight = (x, y, onCoast) => { const base = W.elevation(x, y) + 3; if (!onCoast) { const T = W.PLACES.tunnel, t = (x - T.b.x) / (T.a.x - T.b.x); return t > 0 && t < 1 ? T.floor + 1 : base; } const r = 320; if (x > Bq.x1 - r && x < Bq.x2 + r) { const t = x < Bq.x1 ? (x - (Bq.x1 - r)) / r : x > Bq.x2 ? ((Bq.x2 + r) - x) / r : 1; const s = t * t * (3 - 2 * t); return base + (Bq.deck + 0.4 - base) * s; } return base; };
Object.entries(W.ROADS).forEach(([name, pts]) => {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, 0, y)), false, 'catmullrom', 0.2), n = Math.round(curve.getLength() / 14), pos = [], uv = [], idx = [], width = name === 'coastal' ? 26 : 16;
  for (let i = 0; i <= n; i += 1) { const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), nx = -t.z, nz = t.x, y = roadHeight(p.x, p.z, name === 'coastal'); pos.push(p.x + nx * width / 2, y, p.z + nz * width / 2, p.x - nx * width / 2, y, p.z - nz * width / 2); uv.push(0, i * 14 / 40, 1, i * 14 / 40); if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    if (i % 3 === 0) streetLamps.push(V(p.x + nx * (width / 2 + 2), y + 11, p.z + nz * (width / 2 + 2)), V(p.x - nx * (width / 2 + 2), y + 11, p.z - nz * (width / 2 + 2)));
    if (rnd() < (name === 'coastal' ? 0.5 : 0.2)) { const lane = (rnd() - 0.5) * width * 0.7; (lane > 0 ? head : tail).push(V(p.x + nx * lane, y + 1.2, p.z + nz * lane)); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, roadMat); m.receiveShadow = true; scene.add(m);
});
{ const D = W.PLACES.downtown; for (let i = 0; i <= 8; i += 1) for (let y = D.y; y < D.y + D.h; y += 30) if (W.shore(D.x + i * 150, y) > 20) streetLamps.push(V(D.x + i * 150, 14, y)); for (let j = 0; j <= 6; j += 1) for (let x = D.x; x < D.x + D.w; x += 30) if (W.shore(x, D.y + j * 150) > 20) streetLamps.push(V(x, 14, D.y + j * 150)); }
blds.filter((b) => b.kind === 'villa').forEach((b) => { if (rnd() < 0.7) streetLamps.push(V(b.x + 8, W.elevation(b.x, b.y) + 5, b.y + 6)); });
points(streetLamps, 0xffc27a, 12); points(head, 0xfff4e0, 8); points(tail, 0xff4030, 8);
{ const T = W.PLACES.tunnel; [T.a, T.b].forEach((p, i) => { const dir = Math.atan2(T.a.y - T.b.y, T.a.x - T.b.x), out = i === 0 ? 1 : -1, px = p.x + Math.cos(dir) * 26 * out, pz = p.y + Math.sin(dir) * 26 * out; const g = new THREE.Group(); const fr = new THREE.Mesh(new THREE.BoxGeometry(10, T.h + 14, T.w + 20), concrete); const hole = new THREE.Mesh(new THREE.BoxGeometry(10.4, T.h, T.w), new THREE.MeshBasicMaterial({color: 0x120d08})); hole.position.y = -5; const strip = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.8, T.w - 2), new THREE.MeshBasicMaterial({color: 0xffc27a})); strip.position.y = T.h / 2 - 6; g.add(fr, hole, strip); g.position.set(px, T.floor + (T.h + 14) / 2 - 2, pz); g.rotation.y = -dir; scene.add(g); }); }

/* ---------- marina ---------- */
const hullMat = new THREE.MeshPhysicalMaterial({color: 0xf7f7f4, roughness: 0.25, clearcoat: 1}); const yachtLamps = [];
const hull = (len, beam, h) => { const g = new THREE.BoxGeometry(beam, h, len, 2, 1, 6); const p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const z = p.getZ(i) / (len / 2); const taper = z > 0 ? 1 - z * z * 0.92 : 1 - z * z * 0.18; p.setX(i, p.getX(i) * taper * (p.getY(i) < 0 ? 0.7 : 1)); } g.computeVertexNormals(); return g; };
const yacht = (x, z, len, rot, sail) => { const g = new THREE.Group(), beam = len * 0.22; const h = new THREE.Mesh(hull(len, beam, len * 0.1), hullMat); h.position.y = len * 0.04; g.add(h);
  if (sail) { const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, len * 1.25, 6), steel); mast.position.set(0, len * 0.7, len * 0.05); g.add(mast); const boom = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, len * 0.45), steel); boom.position.set(0, len * 0.16, -len * 0.16); g.add(boom); yachtLamps.push(V(x, len * 1.32, z)); }
  else { let w = beam * 0.8, l = len * 0.55, y = len * 0.09; for (let d = 0; d < (len > 40 ? 3 : 1); d += 1) { const c = new THREE.Mesh(new THREE.BoxGeometry(w, len * 0.045, l), hullMat); c.position.set(0, y + len * 0.022, -len * 0.06 - d * len * 0.03); g.add(c); const win = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, len * 0.02, l * 0.9), new THREE.MeshStandardMaterial({color: 0x101820, roughness: 0.1, metalness: 0.9, emissive: 0xffd9a0, emissiveIntensity: 0})); litMaterials.push(win.material); win.position.copy(c.position); g.add(win); y += len * 0.046; w *= 0.82; l *= 0.72; } yachtLamps.push(V(x, y + 3, z)); }
  g.position.set(x, 0.4, z); g.rotation.y = rot; g.traverse((m) => { m.castShadow = true; }); scene.add(g); };
for (let i = 0; i < 7; i += 1) { const z = 1960 + i * 86, shoreX = W.BAY.x + W.BAY.rx * Math.sqrt(Math.max(0, 1 - ((z - W.BAY.y) / W.BAY.ry) ** 2)), len = 190; add(new THREE.BoxGeometry(len, 1.4, 4.5), concrete, shoreX - len / 2 + 6, 1.1, z); for (let k = 0; k < 9; k += 1) for (const s of [-1, 1]) if (rnd() < 0.86) { const L = 12 + rnd() * 16; yacht(shoreX - 18 - k * 19, z + s * (L / 2 + 3.5), L, s > 0 ? Math.PI : 0, rnd() < 0.55); } }
[[2640, 2120, 62, 0.3], [2600, 2300, 78, -0.2], [2660, 2470, 54, 0.1], [2500, 2020, 46, 1.2]].forEach(([x, z, l, r]) => yacht(x, z, l, r, false));
{ const pts = []; for (let a = -0.9; a <= 0.9; a += 0.05) pts.push(V(2560 + Math.cos(a) * -90, 0, 2250 + Math.sin(a) * 420)); pts.forEach((p, i) => { if (Math.abs(i - pts.length / 2) > 3) add(new THREE.BoxGeometry(14, 5, 24), dark, p.x, 0.8, p.z).rotation.y = rnd(); }); }
points(yachtLamps, 0xfff0d0, 3.5);

/* ---------- gates ---------- */
const gateGroup = new THREE.Group(); scene.add(gateGroup); const line = W.racingLine(24);
const gateBlue = new THREE.MeshBasicMaterial({color: 0x4aa8ff}); const gateAmber = new THREE.MeshBasicMaterial({color: 0xffb454});
W.GATES.forEach((gt, i) => { const a = line[((i * 24 - 1) + line.length) % line.length], b = line[(i * 24 + 1) % line.length], dir = Math.atan2(b.x - a.x, b.y - a.y); const g = new THREE.Group(), m = i === 0 ? gateAmber : gateBlue, t = 2;
  [[0, gt.h / 2, gt.w, t], [0, -gt.h / 2, gt.w, t], [gt.w / 2, 0, t, gt.h], [-gt.w / 2, 0, t, gt.h]].forEach(([x, y, w, h]) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), m); bar.position.set(x, y, 0); g.add(bar); });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sy]) => { const pod = new THREE.Mesh(new THREE.BoxGeometry(5, 5, 5), steel); pod.position.set(sx * gt.w / 2, sy * gt.h / 2, 0); g.add(pod); });
  g.position.set(gt.x, gt.alt, gt.y); g.rotation.y = dir; gateGroup.add(g); });
const lineMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line.map((p) => V(p.x, p.alt, p.y)), true), 800, 3, 6, true), new THREE.MeshBasicMaterial({color: 0x4aa8ff, transparent: true, opacity: 0.85})); scene.add(lineMesh);

/* ---------- SF-01 Peregrine ---------- */
const weave = paint(64, 64, (ctx) => { ctx.fillStyle = '#14161a'; ctx.fillRect(0, 0, 64, 64); for (let i = 0; i < 8; i += 1) for (let j = 0; j < 8; j += 1) { const v = (i + j) % 2; const g = ctx.createLinearGradient(i * 8, j * 8, i * 8 + (v ? 8 : 0), j * 8 + (v ? 0 : 8)); g.addColorStop(0, '#1a1d22'); g.addColorStop(0.5, '#3a3f48'); g.addColorStop(1, '#1a1d22'); ctx.fillStyle = g; ctx.fillRect(i * 8 + 0.5, j * 8 + 0.5, 7, 7); } });
weave.repeat.set(10, 10);
const pearl = new THREE.MeshPhysicalMaterial({color: 0xf3f0e8, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.5, iridescenceIOR: 1.6, side: THREE.DoubleSide});
const carbon = new THREE.MeshPhysicalMaterial({map: weave, color: 0xbfc4cc, roughness: 0.42, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12, side: THREE.DoubleSide});
const blue = new THREE.MeshPhysicalMaterial({color: 0x0f5bff, roughness: 0.25, metalness: 0.4, clearcoat: 1, emissive: 0x0a3cff, emissiveIntensity: 0.25, side: THREE.DoubleSide});
const canopyMat = new THREE.MeshPhysicalMaterial({color: 0x0a1320, roughness: 0.04, metalness: 0.95, clearcoat: 1});
const jet = new THREE.Group(); const jetLit = [];
{
  const sec = [[5.0, 0.02, 0.02, -0.06], [4.5, 0.15, 0.13, -0.04], [3.6, 0.34, 0.31, 0.0], [2.4, 0.5, 0.47, 0.05], [1.0, 0.6, 0.55, 0.08], [-0.6, 0.66, 0.54, 0.08], [-2.2, 0.62, 0.5, 0.09], [-3.6, 0.48, 0.42, 0.1], [-4.5, 0.38, 0.37, 0.1]];
  const cols = [0, 1, 2, 3].map((k) => new THREE.CatmullRomCurve3(sec.map((s) => new THREE.Vector3(s[k], 0, 0)))); const at = (t) => cols.map((c) => c.getPoint(t).x);
  const loft = (a0, a1, scale, mat) => { const R = 60, Sg = 20, pos = [], idx = []; for (let i = 0; i <= R; i += 1) { const [z, hw, hh, yc] = at(i / R); for (let j = 0; j <= Sg; j += 1) { const a = a0 + (a1 - a0) * j / Sg, cx = Math.cos(a), sy = Math.sin(a), e = 2.4; const x = Math.sign(cx) * Math.abs(cx) ** (2 / e) * hw * scale, y = Math.sign(sy) * Math.abs(sy) ** (2 / e) * hh * scale + yc; pos.push(x, y, z); } } for (let i = 0; i < R; i += 1) for (let j = 0; j < Sg; j += 1) { const a = i * (Sg + 1) + j, b = a + 1, c = a + Sg + 1, d = c + 1; idx.push(a, b, c, b, d, c); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const uv = []; for (let i = 0; i <= R; i += 1) for (let j = 0; j <= Sg; j += 1) uv.push(i / R * 3, j / Sg); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const m = new THREE.Mesh(g, mat); m.castShadow = true; jet.add(m); };
  loft(-0.12, Math.PI + 0.12, 1, pearl); loft(Math.PI + 0.12, Math.PI * 2 - 0.12, 1, carbon);
  loft(-0.2, 0.06, 1.012, blue); loft(Math.PI - 0.06, Math.PI + 0.2, 1.012, blue); loft(Math.PI / 2 - 0.09, Math.PI / 2 + 0.09, 1.01, blue);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), canopyMat); canopy.scale.set(0.4, 0.4, 1.55); canopy.position.set(0, 0.42, 1.95); jet.add(canopy);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 32, Math.PI), carbon); frame.position.set(0, 0.42, 1.6); jet.add(frame);
  const plan = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z))); return s; };
  const plate = (pts, thick, mat, edge = carbon) => { const g = new THREE.ExtrudeGeometry(plan(pts), {depth: thick, bevelEnabled: true, bevelThickness: thick * 0.45, bevelSize: 0.07, bevelSegments: 3}); g.translate(0, 0, -thick / 2); g.rotateX(Math.PI / 2); const m = new THREE.Mesh(g, [mat, edge]); m.castShadow = true; return m; };
  [1, -1].forEach((s) => {
    const wing = new THREE.Group(); const main = plate([[0.5, 1.6], [1.55, -0.2], [3.3, -1.85], [3.3, -2.75], [0.5, -3.2]], 0.1, pearl); const tip = plate([[3.3, -1.85], [3.62, -2.15], [3.62, -2.8], [3.3, -2.75]], 0.1, blue, blue); const flap = plate([[1.0, -2.55], [3.2, -2.3], [3.2, -2.72], [1.0, -3.1]], 0.115, carbon);
    wing.add(main, tip, flap); wing.scale.x = s; wing.rotation.z = s * 0.045; wing.position.y = -0.02; jet.add(wing);
    const winglet = plate([[0, -2.0], [0.7, -2.62], [0.7, -2.98], [0, -2.84]], 0.06, blue, blue); winglet.position.set(s * 3.6, 0.14, 0); winglet.rotation.z = Math.PI / 2 - s * 0.28; jet.add(winglet);
    const fin = plate([[0, -2.5], [1.6, -3.9], [1.6, -4.55], [0, -4.3]], 0.07, pearl); const finTip = plate([[1.22, -3.57], [1.6, -3.9], [1.6, -4.55], [1.22, -4.51]], 0.085, blue, blue); const fg = new THREE.Group(); fg.add(fin, finTip); fg.scale.x = s; fg.rotation.z = s * 0.98; fg.position.set(s * 0.3, 0.32, 0); jet.add(fg);
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 3.4, 24, 1, true), pearl); pod.rotation.x = Math.PI / 2; pod.scale.set(0.8, 1, 1.1); pod.position.set(s * 0.76, 0.0, -0.5); pod.castShadow = true; jet.add(pod);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 10, 28), carbon); lip.scale.set(0.8, 1.1, 1); lip.position.set(s * 0.76, 0, 1.2); jet.add(lip);
    const duct = new THREE.Mesh(new THREE.CircleGeometry(0.29, 24), new THREE.MeshBasicMaterial({color: 0x05070a})); duct.scale.set(0.8, 1.1, 1); duct.position.set(s * 0.76, 0, 1.16); jet.add(duct);
    const strake = plate([[0, -3.0], [0.45, -3.7], [0.45, -4.2], [0, -4.1]], 0.05, carbon); strake.scale.x = s; strake.rotation.z = s * -0.75; strake.position.set(s * 0.28, -0.22, 0); jet.add(strake);
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({color: s > 0 ? 0xff2a1a : 0x2aff6a})); nav.position.set(s * 3.66, 0.02, -2.2); jet.add(nav);
  });
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.33, 0.6, 28, 1, true), new THREE.MeshStandardMaterial({color: 0x30333a, roughness: 0.3, metalness: 0.95, side: THREE.DoubleSide})); nozzle.rotation.x = Math.PI / 2; nozzle.position.set(0, 0.1, -4.75); jet.add(nozzle);
  const burner = new THREE.Mesh(new THREE.CircleGeometry(0.33, 24), new THREE.MeshBasicMaterial({color: 0x9fd0ff})); burner.rotation.y = Math.PI; burner.position.set(0, 0.1, -4.6); jet.add(burner);
  const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.7, 6), steel); pitot.rotation.x = Math.PI / 2; pitot.position.set(0, -0.06, 5.3); jet.add(pitot);
  const decal = paint(256, 128, (ctx) => { ctx.clearRect(0, 0, 256, 128); ctx.fillStyle = '#0f5bff'; ctx.font = '700 92px Arial'; ctx.textBaseline = 'middle'; ctx.fillText('01', 8, 66); ctx.fillStyle = '#20242b'; ctx.font = '700 22px Arial'; ctx.fillText('SF-01', 150, 44); ctx.font = '400 15px Arial'; ctx.fillText('PEREGRINE', 150, 70); }, false);
  const dm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshBasicMaterial({map: decal, transparent: true, polygonOffset: true, polygonOffsetFactor: -4})); dm.rotation.set(-Math.PI / 2, 0, Math.PI / 2); dm.position.set(1.7, 0.1, -1.6); jet.add(dm);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({map: glowTex, color: 0x8fc4ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false})); glow.scale.set(1.3, 1.3, 1); glow.position.set(0, 0.1, -4.9); jet.add(glow); jetLit.push(glow);
  const plume = new THREE.Mesh(new THREE.ConeGeometry(0.26, 4, 20, 1, true), new THREE.MeshBasicMaterial({color: 0x7fb8ff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide})); plume.rotation.x = -Math.PI / 2; plume.position.set(0, 0.1, -6.9); jet.add(plume); jetLit.push(plume);
}
const jetFill = new THREE.PointLight(0xdfe8ff, 0, 80, 1.2); jetFill.position.set(6, 9, -10); jet.add(jetFill); jetLit.push(jetFill);
scene.add(jet);

/* ---------- presets ---------- */
const sunDir = (el, az) => { const e = el * Math.PI / 180, a = az * Math.PI / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); }; // az 0 = north, 90 = east
const PRESETS = {
  day: {top: '#2a66b8', mid: '#7fb1e2', low: '#cfe1ee', glow: '#fff1d0', el: 46, az: 215, disc: 1, stars: 0, sunCol: '#fff3e0', sunI: 3.4, hemiSky: '#bcd6ff', hemiGround: '#8a7a66', hemiI: 1.1, fog: '#c3d6e6', fogD: 0.00007, exp: 0.62, win: 0.0, pts: 0, bloom: 0.08, sea: '#0e4a6b', cable: 0},
  sunset: {top: '#1d3470', mid: '#b5708a', low: '#ffb072', glow: '#ff9a4a', el: 4.5, az: 248, disc: 1, stars: 0, sunCol: '#ff9d5c', sunI: 3.0, hemiSky: '#8a8fd0', hemiGround: '#5a4038', hemiI: 0.7, fog: '#d9977a', fogD: 0.00011, exp: 0.7, win: 0.55, pts: 0.45, bloom: 0.25, sea: '#27324f', cable: 0.3},
  blue: {top: '#07112e', mid: '#1f3878', low: '#7e6f9c', glow: '#ff8a5a', el: 9, az: 255, disc: 0, stars: 0.5, sunCol: '#7f95e0', sunI: 0.55, hemiSky: '#5570c4', hemiGround: '#1c2238', hemiI: 1.5, fog: '#23356a', fogD: 0.0001, exp: 1.0, win: 1.0, pts: 1, bloom: 0.42, sea: '#0b1c3d', cable: 1},
  night: {top: '#02040e', mid: '#0a1430', low: '#222e5c', glow: '#1b2a55', el: 38, az: 150, disc: 0, stars: 1, sunCol: '#a9bcff', sunI: 0.22, hemiSky: '#1a2750', hemiGround: '#0a0c14', hemiI: 0.4, fog: '#0a1126', fogD: 0.00009, exp: 1.05, win: 1.3, pts: 1, bloom: 0.55, sea: '#0a1630', cable: 1.2},
  map: {top: '#7fb1e2', mid: '#cfe1ee', low: '#ffffff', glow: '#000000', el: 38, az: 315, disc: 0, stars: 0, sunCol: '#fff6e8', sunI: 3.0, hemiSky: '#d6e4ff', hemiGround: '#9a8a76', hemiI: 1.25, fog: '#ffffff', fogD: 0, exp: 0.55, win: 0, pts: 0, bloom: 0, sea: '#1a5878', cable: 0},
};
let envTarget = null;
const applyPreset = (name) => { const p = PRESETS[name]; skyUniforms.top.value.set(p.top); skyUniforms.mid.value.set(p.mid); skyUniforms.low.value.set(p.low); skyUniforms.glow.value.set(p.glow); const d = sunDir(p.el, p.az); skyUniforms.sun.value.copy(d); skyUniforms.disc.value = p.disc; skyUniforms.stars.value = p.stars;
  sun.color.set(p.sunCol); sun.intensity = p.sunI; hemi.color.set(p.hemiSky); hemi.groundColor.set(p.hemiGround); hemi.intensity = p.hemiI; scene.fog.color.set(p.fog); scene.fog.density = p.fogD; renderer.toneMappingExposure = p.exp;
  litMaterials.forEach((m) => { m.emissiveIntensity = p.win; }); pointSets.forEach((m) => { m.opacity = p.pts; m.visible = p.pts > 0; }); accent.color.set(0x6fb4ff).multiplyScalar(p.pts > 0 ? 1 : 0.25); accentWarm.color.set(0xffc98a).multiplyScalar(p.pts > 0 ? 1 : 0.3);
  stars.visible = p.stars > 0; stars.material.opacity = p.stars * 0.8; jetFill.intensity = ({day: 0, sunset: 30, blue: 90, night: 110, map: 0})[name]; signal.material.opacity = 0.25 + p.pts * 0.75; beam.material.opacity = 0.1 * p.pts; seaMaterial.color.set(p.sea); cableMat.emissiveIntensity = p.cable;
  if (envTarget) envTarget.dispose(); envTarget = pmrem.fromScene(skyScene, 0, 1, 500); scene.environment = envTarget.texture; scene.environmentIntensity = 1; return {p, d}; };

let composer = null, bloom = null, camera = null;
const setSize = (w, h) => { renderer.setSize(w, h, false); composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(w, h, {type: THREE.HalfFloatType, samples: 4})); };
const lookFrom = (cam, from, to, roll = 0) => { cam.position.copy(from); cam.up.set(0, 1, 0); cam.lookAt(to); cam.rotateZ(roll); };
const placeJet = (x, alt, y, heading, pitch = 0, bank = 0, scale = 1) => { jet.position.set(x, alt, y); jet.rotation.order = 'YXZ'; jet.rotation.set(-pitch, heading, bank); jet.scale.setScalar(scale); jet.visible = true; };

window.shoot = (o) => {
  const {p, d} = applyPreset(o.preset); setSize(o.w, o.h);
  gateGroup.visible = !!o.gates; lineMesh.visible = !!o.line; jet.visible = false; jetLit.forEach((m) => { m.visible = o.preset !== 'map'; });
  if (o.ortho) { const a = o.ortho; camera = new THREE.OrthographicCamera(a.x0, a.x1, -a.y0, -a.y1, 10, 6000); camera.position.set(0, 3000, 0); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0); }
  else { camera = new THREE.PerspectiveCamera(o.fov || 45, o.w / o.h, o.near || 2, 60000); lookFrom(camera, V(...o.from), V(...o.to), o.roll || 0); }
  if (o.jet) placeJet(...o.jet);
  const focus = o.focus ? V(...o.focus) : V(3000, 0, 2300); sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(d, 7000); const sr = o.shadow || 2600; Object.assign(sun.shadow.camera, {left: -sr, right: sr, top: sr, bottom: -sr}); sun.shadow.camera.updateProjectionMatrix(); sun.castShadow = p.sunI > 0.5;
  composer.addPass(new RenderPass(scene, camera)); if (p.bloom > 0) composer.addPass(new UnrealBloomPass(new THREE.Vector2(o.w, o.h), p.bloom, 0.6, 0.82)); composer.addPass(new OutputPass());
  composer.render(); composer.render();
  return canvas.toDataURL('image/png');
};

/* ---------- studio views of the jet ---------- */
window.studio = (o) => {
  const st = new THREE.Scene(); st.background = paint(512, 512, (ctx) => { const g = ctx.createRadialGradient(256, 290, 20, 256, 256, 380); g.addColorStop(0, '#3a4a78'); g.addColorStop(1, '#0c1226'); ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512); }, false); const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture; st.environment = env; st.environmentIntensity = 1.1;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(6, 10, 8); st.add(key); const rim = new THREE.DirectionalLight(0x6fa8ff, 1.6); rim.position.set(-8, 3, -8); st.add(rim); st.add(new THREE.HemisphereLight(0xdfe8ff, 0x20242c, 0.6));
  jetLit.forEach((m) => { m.visible = false; }); placeJet(0, 0, 0, 0); st.add(jet);
  renderer.toneMappingExposure = 0.85; setSize(o.w, o.h); let cam;
  if (o.ortho) { const s = o.ortho, a = o.w / o.h; cam = new THREE.OrthographicCamera(-s * a, s * a, s, -s, 0.1, 100); cam.position.set(...o.from); cam.up.set(...(o.up || [0, 1, 0])); cam.lookAt(...(o.to || [0, 0, 0])); }
  else { cam = new THREE.PerspectiveCamera(o.fov || 30, o.w / o.h, 0.1, 200); cam.position.set(...o.from); cam.lookAt(...(o.to || [0, 0, 0])); }
  composer.addPass(new RenderPass(st, cam)); composer.addPass(new OutputPass()); composer.render(); composer.render();
  const url = canvas.toDataURL('image/png'); scene.add(jet); env.dispose(); return url;
};
window.ready = true;
