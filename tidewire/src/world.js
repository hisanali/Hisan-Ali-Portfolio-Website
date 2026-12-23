// Tidewire — Halcyon Reach world: city layout, terrain, roads, sky, water, lighting and collisions.
// The layout is procedural; meshes come from tidewire/assets (see tools/blender).
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';

export const XS = [-240, -160, -80, 0, 80, 160, 240];
export const ZS = [-240, -160, -80, 0, 80, 160];
export const RW = 8; // road half width
export const NX = XS.length, NZ = ZS.length;
export const SHORE_Z = 198;

export const POI = {
  spawn: { x: -200, z: 150.4, h: 0 },
  carStart: { x: -192, z: 166.4, h: Math.PI / 2 },
  shopDoor: { x: -40, z: -169.6 },
  shopCar: { x: -30, z: -153.6, h: Math.PI / 2 },
  gate: { x: 306, z: 160 },
  lampDoor: { x: 443, z: 160 },
  island: { x: 440, z: 160, r: 46 },
};

export function rng32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NEON = [0xff2bd6, 0x00f0ff, 0xffe14d, 0xff6a3d, 0x7dff6a, 0x9d6bff];
const PAL = {
  strip: [0xf6a5c0, 0x7fe0d4, 0xffd28a, 0xb9a6ff, 0xfff1d6, 0x6ec6ff],
  cannery: [0x7a6a5f, 0x566573, 0x8c4f3f, 0x4b5d52],
  heights: [0xf2e3c6, 0xe8b7a0, 0xa8d5c2, 0xd9c2f0],
  downtown: [0x3b4a6b, 0x4a3f6b, 0x2f5d73, 0x5a4a5f, 0x6b5a7a],
};

function tint(geo, color) {
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}

const _m = new THREE.Matrix4(), _e = new THREE.Euler();
export class Batch {
  constructor() { this.g = []; }
  add(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    tint(geo, color);
    _m.makeRotationFromEuler(_e.set(rx, ry, rz));
    _m.setPosition(x, y, z);
    geo.applyMatrix4(_m);
    this.g.push(geo);
    return geo;
  }
  // box placed by the centre of its base
  box(w, h, d, color, x, y, z, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, ry); }
  cyl(r0, r1, h, color, x, y, z, seg = 10) { return this.add(new THREE.CylinderGeometry(r0, r1, h, seg), color, x, y + h / 2, z); }
  build(material) {
    const geo = mergeGeometries(this.g.map((g) => (g.index ? g.toNonIndexed() : g)), false);
    this.g.forEach((g) => g.dispose());
    const mesh = new THREE.Mesh(geo, material);
    mesh.matrixAutoUpdate = false;
    return mesh;
  }
}

function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}

export function makeSignTexture(text, color, color2, style = 'script') {
  return canvasTex(512, 160, (g, w, h) => {
    g.fillStyle = 'rgba(12,6,26,0.82)';
    g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 26); g.fill();
    g.lineJoin = 'round';
    g.shadowColor = color2; g.shadowBlur = 18; g.strokeStyle = color2; g.lineWidth = 5;
    g.beginPath(); g.roundRect(12, 12, w - 24, h - 24, 20); g.stroke();
    const font = style === 'script' ? 'italic 900 92px Georgia, "Times New Roman", serif'
      : style === 'block' ? '900 88px "Arial Black", Impact, Arial, sans-serif'
        : 'bold 84px "Courier New", monospace';
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    const mw = g.measureText(text).width;
    const s = Math.min(1, (w - 60) / mw);
    g.translate(w / 2, h / 2 + 4); g.scale(s, 1);
    g.shadowColor = color; g.shadowBlur = 26; g.strokeStyle = color; g.lineWidth = 7;
    g.strokeText(text, 0, 0); g.strokeText(text, 0, 0);
    g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 2.2;
    g.strokeText(text, 0, 0);
  });
}


const SIGN_COL = ['#ff4fd8', '#35e8ff', '#ffe14d', '#ff7a45', '#7dff8a', '#b08cff'];
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// value noise / fbm for terrain
function hash2(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  return mix(mix(hash2(xi, zi), hash2(xi + 1, zi), u), mix(hash2(xi, zi + 1), hash2(xi + 1, zi + 1), u), v);
}
function fbm(x, z) { let a = 0.5, s = 0; for (let i = 0; i < 5; i++) { s += a * vnoise(x, z); x = x * 2.03 + 11.3; z = z * 2.03 + 7.1; a *= 0.5; } return s; }
// coastline: land is north of coastZ(x)
function coastZ(x) {
  if (x > 293) return Math.max(-1200, 150 - (x - 293) * 1.7 + Math.sin(x * 0.011) * 30);
  if (x < -293) return 208 + Math.sin(x * 0.009) * 26 + (x + 293) * -0.05;
  return 224;
}
function hillH(x, z) {
  const dx = Math.max(0, Math.abs(x) - 300), dz = Math.max(0, -300 - z), d = Math.hypot(dx, dz);
  const shore = coastZ(x) - z;
  if (shore < 0) return -7;
  const ramp = smooth(0, 300, d) * smooth(0, 170, shore);
  const n = fbm(x * 0.0019 + 3.1, z * 0.0019 + 1.7);
  const ridge = 1 - Math.abs(fbm(x * 0.0011, z * 0.0011 + 9) * 2 - 1);
  return ramp * (18 + 210 * n * n + 110 * ridge * ridge) + smooth(0, 14, shore) * 1.2 - 1.2 + (d > 0 ? 0.25 : 0);
}

function worldUV(g, s) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / s, p.getZ(i) / s); return g; }
function flat(w, d, x, y, z, s) { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(x, y, z); return worldUV(g, s); }

export function buildWorld(scene, A, opts = {}) {
  const rng = rng32(19860704);
  const pick = (a) => a[Math.floor(rng() * a.length)];
  const range = (a, b) => a + rng() * (b - a);
  const low = !!opts.low;

  // ---------- collision ----------
  const CS = 32, cells = new Map(), colliders = [];
  let stamp = 0;
  function addCol(x0, z0, x1, z1, tag = '') {
    const c = { x0, z0, x1, z1, tag, on: true, s: 0 };
    colliders.push(c);
    for (let cx = Math.floor(x0 / CS); cx <= Math.floor(x1 / CS); cx++) {
      for (let cz = Math.floor(z0 / CS); cz <= Math.floor(z1 / CS); cz++) {
        const k = cx * 4096 + cz;
        let l = cells.get(k); if (!l) cells.set(k, (l = []));
        l.push(c);
      }
    }
    return c;
  }
  const res = { hit: false, nx: 0, nz: 0 };
  function resolveCircle(p, r) {
    res.hit = false; stamp++;
    for (let cx = Math.floor((p.x - r) / CS); cx <= Math.floor((p.x + r) / CS); cx++) {
      for (let cz = Math.floor((p.z - r) / CS); cz <= Math.floor((p.z + r) / CS); cz++) {
        const l = cells.get(cx * 4096 + cz); if (!l) continue;
        for (let i = 0; i < l.length; i++) {
          const c = l[i]; if (!c.on || c.s === stamp) continue; c.s = stamp;
          const qx = Math.max(c.x0, Math.min(c.x1, p.x)), qz = Math.max(c.z0, Math.min(c.z1, p.z));
          const dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          let nx, nz, pen;
          if (d2 > 1e-8) { const d = Math.sqrt(d2); nx = dx / d; nz = dz / d; pen = r - d; } else {
            const a = p.x - c.x0, b = c.x1 - p.x, t = p.z - c.z0, u = c.z1 - p.z, m = Math.min(a, b, t, u);
            if (m === a) { nx = -1; nz = 0; pen = a + r; } else if (m === b) { nx = 1; nz = 0; pen = b + r; } else if (m === t) { nx = 0; nz = -1; pen = t + r; } else { nx = 0; nz = 1; pen = u + r; }
          }
          p.x += nx * pen; p.z += nz * pen;
          res.hit = true; res.nx = nx; res.nz = nz;
        }
      }
    }
    return res;
  }
  function blocked(x, z) {
    const l = cells.get(Math.floor(x / CS) * 4096 + Math.floor(z / CS)); if (!l) return false;
    for (let i = 0; i < l.length; i++) { const c = l[i]; if (c.on && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return true; }
    return false;
  }
  function lineOfSight(ax, az, bx, bz) {
    const d = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.ceil(d / 5));
    for (let i = 1; i < n; i++) { const t = i / n; if (blocked(ax + (bx - ax) * t, az + (bz - az) * t)) return false; }
    return true;
  }

  const piers = [
    { x: -200, w: 22, z1: 286, name: 'Cannery Dock' },
    { x: -40, w: 18, z1: 296, name: 'Pelican Pier', plat: { x0: -62, x1: -18, z0: 296, z1: 338 } },
    { x: 120, w: 12, z1: 268, name: 'Gullwing Marina' },
  ];
  function onPier(x, z) {
    for (const p of piers) {
      if (Math.abs(x - p.x) < p.w / 2 + 0.4 && z >= SHORE_Z - 1 && z < p.z1 + 0.4) return true;
      if (p.plat && x > p.plat.x0 - 0.4 && x < p.plat.x1 + 0.4 && z > p.plat.z0 - 0.4 && z < p.plat.z1 + 0.4) return true;
    }
    return false;
  }
  function isLand(x, z) {
    if (x > -293 && x < 293 && z > -293 && z < SHORE_Z) return true;
    if (onPier(x, z)) return true;
    if (x >= 290 && x < 404 && z > 151.6 && z < 168.4) return true;
    const dx = x - POI.island.x, dz = z - POI.island.z;
    return dx * dx + dz * dz < POI.island.r * POI.island.r;
  }
  const blocks = [];
  // surface: 0 road, 1 pavement, 2 soft (sand / grass)
  function surface(x, z) {
    if (z > 180 && x > -293 && x < 293) return onPier(x, z) ? 1 : 2;
    if (x > 293) return (x < 404 && Math.abs(z - 160) < 8.5) ? 0 : 2;
    for (const b of blocks) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return b.type === 'park' ? 2 : 1;
    if (Math.abs(x) > 248 || z < -248) return 1;
    if (z > 168 && z <= 180) return 1;
    return 0;
  }
  function groundY(x, z) {
    if (z > 180 && x > -293 && x < 293) return onPier(x, z) ? 0.2 : 0.14 - smooth(180, 224, z) * 2.3;
    if (x > 293) return 0;
    const s = surface(x, z);
    return s === 0 ? 0 : 0.14;
  }

  // ---------- model helpers ----------
  const size = {};
  const _b = new THREE.Box3();
  function modelSize(name) {
    if (!size[name]) { A.models[name].scene.updateMatrixWorld(true); _b.setFromObject(A.models[name].scene); size[name] = { w: _b.max.x - _b.min.x, d: _b.max.z - _b.min.z, h: _b.max.y }; }
    return size[name];
  }
  const TINTS = [[1, 1, 1], [1, 0.94, 0.88], [0.9, 0.96, 1], [1, 0.98, 0.86], [0.93, 1, 0.95]];
  const tinted = new Map();
  function tintMat(mat, ti) {
    if (!ti) return mat;
    const k = mat.uuid + ti; let m = tinted.get(k);
    if (!m) { m = mat.clone(); m.color.setRGB(...TINTS[ti]); tinted.set(k, m); }
    return m;
  }
  const bldMats = new Set();
  const mapBuildings = [];
  function placeBuilding(name, x, z, ry, ti = 0, o = {}) {
    const s = modelSize(name), rot = Math.round(ry / (Math.PI / 2)) & 1, w = rot ? s.d : s.w, d = rot ? s.w : s.d;
    const lod = new THREE.LOD();
    const hi = A.models[name].scene.clone(true); let hiMat = null;
    hi.traverse((m) => { if (m.isMesh) { m.material = tintMat(m.material, ti); hiMat = m.material; bldMats.add(m.material); m.castShadow = true; m.receiveShadow = true; } });
    lod.addLevel(hi, 0);
    const lm = A.models[name + '_lod'];
    if (lm) { const lo = lm.scene.clone(true); lo.traverse((m) => { if (m.isMesh) { m.material = hiMat; m.receiveShadow = true; } }); lod.addLevel(lo, low ? 70 : 125); }
    lod.position.set(x, o.y || 0.1, z); lod.rotation.y = ry; lod.updateMatrix(); lod.matrixAutoUpdate = false;
    lod.traverse((m) => { m.matrixAutoUpdate = false; m.updateMatrix(); });
    scene.add(lod);
    if (!o.nocol) addCol(x - w * 0.46, z - d * 0.46, x + w * 0.46, z + d * 0.46, 'b');
    mapBuildings.push([x - w / 2, z - d / 2, w, d]);
    return { x, z, w, d, h: s.h, ry, name };
  }
  // one InstancedMesh per primitive of a model
  function instanced(name, mats, o = {}) {
    if (!mats.length) return null;
    const root = A.models[name].scene; root.updateMatrixWorld(true);
    const grp = new THREE.Group(), m4 = new THREE.Matrix4();
    root.traverse((m) => {
      if (!m.isMesh) return;
      const im = new THREE.InstancedMesh(m.geometry, o.mat ? o.mat(m.material) : m.material, mats.length);
      mats.forEach((mt, i) => im.setMatrixAt(i, m4.multiplyMatrices(mt, m.matrixWorld)));
      im.castShadow = o.cast !== false; im.receiveShadow = true; im.frustumCulled = false; grp.add(im);
    });
    scene.add(grp); return grp;
  }
  const _o = new THREE.Object3D();
  const mat4 = (x, y, z, ry = 0, s = 1) => { _o.position.set(x, y, z); _o.rotation.set(0, ry, 0); _o.scale.setScalar(s); _o.updateMatrix(); return _o.matrix.clone(); };

  // ---------- materials ----------
  const T = A.tex;
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const rep = (t, n) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(n, n); c.needsUpdate = true; return c; };
  const asphaltMat = std({ map: T.asphalt, roughness: 0.93, color: 0xb9b9b9 });
  const walkMat = std({ map: T.sidewalk, roughness: 0.9 });
  const lotMat = std({ map: T.asphalt, color: 0xd8d2c8, roughness: 0.95 });
  const grassMat = std({ map: T.grass, roughness: 1 });
  const sandMat = std({ map: T.sand, roughness: 1 });
  const vcol = std({ vertexColors: true, roughness: 0.85 });
  const woodTex = canvasTex(256, 256, (g) => {
    const r2 = rng32(9);
    for (let i = 0; i < 8; i++) { const v = 118 + r2() * 40; g.fillStyle = `rgb(${v + 30},${v},${v - 34})`; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = 'rgba(40,25,10,0.55)'; g.fillRect(i * 32, 0, 1.5, 256); }
    for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(${r2() > 0.5 ? 255 : 30},${r2() > 0.5 ? 230 : 20},200,${r2() * 0.06})`; g.fillRect(r2() * 256, r2() * 256, 1, 6 + r2() * 30); }
  }, { repeat: true });
  const woodMat = std({ map: woodTex, roughness: 0.85 });

  // ---------- ground: asphalt base, markings, blocks ----------
  const reserved = [{ x0: -218, x1: -182, z0: 120, z1: 152 }, { x0: -62, x1: -18, z0: -200, z1: -168 }];
  const overlaps = (list, x0, z0, x1, z1) => list.some((r) => x0 < r.x1 && x1 > r.x0 && z0 < r.z1 && z1 > r.z0);
  const add = (m, shadow = true) => { m.receiveShadow = shadow; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m); return m; };
  add(new THREE.Mesh(mergeGeometries([flat(588, 476, 0, 0, -56, 7), flat(114, 17, 347, 0, 160, 7)]), asphaltMat));

  const markTex = canvasTex(256, 1024, (g) => {
    const r2 = rng32(5);
    g.clearRect(0, 0, 256, 1024);
    g.fillStyle = 'rgba(235,232,220,0.82)'; g.fillRect(9, 0, 4, 1024); g.fillRect(243, 0, 4, 1024);
    g.fillStyle = 'rgba(236,184,52,0.88)'; g.fillRect(123, 0, 3.5, 1024); g.fillRect(130, 0, 3.5, 1024);
    for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(20,20,22,${0.05 + r2() * 0.12})`; g.beginPath(); g.ellipse(64 + (k % 2) * 128 + r2() * 30 - 15, r2() * 1024, 6 + r2() * 16, 20 + r2() * 60, 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(0,0,0,${r2() * 0.5})`; g.fillRect(r2() * 256, r2() * 1024, 2 + r2() * 5, 2 + r2() * 4); }
  });
  const crossTex = canvasTex(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256); g.fillStyle = 'rgba(235,232,220,0.8)';
    for (let k = 0; k < 9; k++) { const a = 30 + k * 23; g.fillRect(a, 4, 12, 26); g.fillRect(a, 226, 12, 26); g.fillRect(4, a, 26, 12); g.fillRect(226, a, 26, 12); }
    g.fillRect(34, 36, 188, 3); g.fillRect(34, 217, 188, 3); g.fillRect(36, 34, 3, 188); g.fillRect(217, 34, 3, 188);
  });
  const decal = (map, off) => new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -off, polygonOffsetUnits: -off });
  {
    const segs = [], cross = [];
    const strip = (cx, cz, len, alongX) => { const g = new THREE.PlaneGeometry(RW * 2, len); g.rotateX(-Math.PI / 2); if (alongX) g.rotateY(Math.PI / 2); g.translate(cx, 0.02, cz); segs.push(g); };
    for (const x of XS) for (let j = 0; j < NZ - 1; j++) strip(x, ZS[j] + 40, 64, false);
    for (const z of ZS) for (let i = 0; i < NX - 1; i++) strip(XS[i] + 40, z, 64, true);
    strip(346, 160, 110, true);
    for (const x of XS) for (const z of ZS) { const g = new THREE.PlaneGeometry(16, 16); g.rotateX(-Math.PI / 2); g.translate(x, 0.025, z); cross.push(g); }
    add(new THREE.Mesh(mergeGeometries(segs), decal(markTex, 2)));
    add(new THREE.Mesh(mergeGeometries(cross), decal(crossTex, 3)));
  }

  // ---------- city blocks ----------
  const SWK = 3.4;
  const LISTS = {
    stripS: ['b_arcade', 'b_diner', 'b_surf', 'b_shops', 'b_motel', 'b_hotel', 'b_shops'],
    strip: ['b_shops', 'b_apartment', 'b_motel', 'b_diner', 'b_bungalow'],
    downtown: ['b_tower', 'b_bank', 'b_hotel', 'b_apartment', 'b_shops', 'b_arcade', 'b_tower', 'b_apartment'],
    heights: ['b_bungalow', 'b_bungalow', 'b_bungalow', 'b_surf', 'b_shops', 'b_diner', 'b_gas', 'b_bungalow'],
    cannery: ['b_cannery', 'b_cannery', 'b_gas', 'b_shops', 'b_apartment', 'b_cannery', 'b_motel'],
  };
  const signNames = [
    ['Motel Coral', 'script'], ['PELICAN ARCADE', 'block'], ['Soda Tide', 'script'], ["Kiki's Roller Rink", 'script'],
    ['HALCYON SAVINGS', 'block'], ['Luna Diner', 'script'], ['BAIT & BYTE', 'mono'], ['Club Undertow', 'script'],
    ['SUNDOWN VIDEO', 'block'], ['Hotel Marisma', 'script'], ['GULLWING MOTORS', 'block'], ['Lagoon Lanes', 'script'],
  ];
  let signIdx = 0;
  const signs = [], palms = [[], [], []], lamps = [], glowSpots = [];
  const propM = { p_bench: [], p_bin: [], p_hydrant: [], p_meter: [], p_signal: [], p_umbrella_a: [], p_umbrella_b: [], p_boat_a: [], p_boat_b: [] };
  const addPalm = (x, z, s = 1, y) => { if (blocked(x, z)) return; palms[Math.floor(rng() * 3)].push(mat4(x, y === undefined ? groundY(x, z) : y, z, rng() * 6.28, s * range(0.8, 1.15))); addCol(x - 0.3, z - 0.3, x + 0.3, z + 0.3, 't'); };
  function districtOf(i, j) { if (j === 4) return 'strip'; if (i <= 1) return 'cannery'; if (j <= 1) return 'heights'; return 'downtown'; }
  const slabG = [], lawnG = [], lotG = [];
  function fillSide(b, side, list, placed) {
    const NS = side === 'S' || side === 'N';
    let c = (NS ? b.x0 : b.z0) + SWK + range(0.5, 3), last = null; const end = (NS ? b.x1 : b.z1) - SWK - 0.5;
    for (let guard = 0; guard < 30 && c < end - 7; guard++) {
      let name = pick(list); if (name === last) name = pick(list);
      let s = modelSize(name);
      if (c + s.w > end) { const fit = list.filter((n) => c + modelSize(n).w <= end); if (!fit.length) break; name = pick(fit); s = modelSize(name); }
      const ctr = c + s.w / 2, off = SWK + s.d / 2 + 0.3;
      const x = NS ? ctr : side === 'E' ? b.x1 - off : b.x0 + off, z = NS ? (side === 'S' ? b.z1 - off : b.z0 + off) : ctr;
      const ry = side === 'S' ? 0 : side === 'N' ? Math.PI : side === 'E' ? Math.PI / 2 : -Math.PI / 2;
      const w = NS ? s.w : s.d, d = NS ? s.d : s.w, r = { x0: x - w / 2 - 0.8, x1: x + w / 2 + 0.8, z0: z - d / 2 - 0.8, z1: z + d / 2 + 0.8 };
      if (overlaps(placed, r.x0, r.z0, r.x1, r.z1) || overlaps(reserved, r.x0, r.z0, r.x1, r.z1)) { c += 3; continue; }
      placed.push(r); last = name;
      const bd = placeBuilding(name, x, z, ry, Math.floor(rng() * TINTS.length));
      if (b.type === 'strip' && side === 'S' && name !== 'b_bungalow') {
        const [text, style] = signNames[signIdx++ % signNames.length];
        signs.push({ text, style, x, y: Math.min(bd.h + 0.9, 13), z: z + d / 2 - 0.6, w: Math.min(w - 1.5, 10), ry: 0 });
        glowSpots.push([x, z + d / 2 + 2.2, w * 0.8, signIdx]);
      }
      c += s.w + range(1.2, 4.5);
    }
  }
  for (let i = 0; i < NX - 1; i++) {
    for (let j = 0; j < NZ - 1; j++) {
      const x0 = XS[i] + RW, x1 = XS[i + 1] - RW, z0 = ZS[j] + RW, z1 = ZS[j + 1] - RW;
      let type = districtOf(i, j);
      if (i === 3 && j === 2) type = 'park';
      const b = { x0, x1, z0, z1, type, i, j }; blocks.push(b);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const slab = new THREE.BoxGeometry(x1 - x0, 0.3, z1 - z0); slab.translate(cx, -0.01, cz); slabG.push(worldUV(slab, 4.2));
      const inner = flat(x1 - x0 - SWK * 2, z1 - z0 - SWK * 2, cx, 0.152, cz, type === 'park' || type === 'heights' ? 9 : 8);
      (type === 'park' || type === 'heights' ? lawnG : lotG).push(inner);
      if (type === 'park') {
        for (let k = 0; k < 22; k++) addPalm(range(x0 + 6, x1 - 6), range(z0 + 6, z1 - 6));
        for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; propM.p_bench.push(mat4(cx + Math.sin(a) * 9, 0.15, cz + Math.cos(a) * 9, a + Math.PI)); }
        continue;
      }
      const placed = [];
      fillSide(b, 'S', type === 'strip' ? LISTS.stripS : LISTS[type], placed);
      fillSide(b, 'N', LISTS[type], placed);
      fillSide(b, 'E', LISTS[type], placed);
      fillSide(b, 'W', LISTS[type], placed);
      const np = type === 'heights' ? 9 : type === 'strip' ? 6 : 3;
      for (let k = 0; k < np; k++) { const px = range(x0 + 5, x1 - 5), pz = range(z0 + 5, z1 - 5); if (!overlaps(placed, px - 1.5, pz - 1.5, px + 1.5, pz + 1.5) && !overlaps(reserved, px - 2, pz - 2, px + 2, pz + 2)) addPalm(px, pz); }
      // street furniture on the pavement ring
      for (const [px, pz, ry] of [[x0 + 1.2, z0 + 14, Math.PI / 2], [x1 - 1.2, z1 - 14, -Math.PI / 2], [x0 + 20, z1 - 1.2, Math.PI], [x1 - 22, z0 + 1.2, 0]]) {
        const r = rng();
        if (r < 0.3) propM.p_hydrant.push(mat4(px, 0.14, pz, ry)); else if (r < 0.6) propM.p_bin.push(mat4(px, 0.14, pz, ry)); else if (r < 0.8 && type !== 'cannery') propM.p_bench.push(mat4(px, 0.14, pz, ry));
      }
      if (type === 'strip' || type === 'downtown') for (let k = 0; k < 5; k++) propM.p_meter.push(mat4(x0 + 8 + k * 11, 0.14, z1 - 0.7, 0, 0.56));
    }
  }
  // perimeter rows hide the edge of the map
  {
    const row = (list, from, to, fn) => { let c = from, last = null; while (c < to - 6) { let n = pick(list); if (n === last) n = pick(list); last = n; const s = modelSize(n); if (c + s.w > to) break; fn(n, c + s.w / 2, s); c += s.w + range(2, 7); } };
    row(LISTS.cannery, -288, 140, (n, c, s) => placeBuilding(n, -252.5 - s.d / 2, c, Math.PI / 2, Math.floor(rng() * 5)));
    row(['b_apartment', 'b_bungalow', 'b_shops', 'b_motel', 'b_tower', 'b_hotel'], -288, 128, (n, c, s) => placeBuilding(n, 252.5 + s.d / 2, c, -Math.PI / 2, Math.floor(rng() * 5)));
    row(['b_bungalow', 'b_apartment', 'b_shops', 'b_cannery', 'b_bungalow', 'b_gas'], -246, 246, (n, c, s) => placeBuilding(n, c, -252.5 - s.d / 2, 0, Math.floor(rng() * 5)));
    slabG.push(worldUV(new THREE.BoxGeometry(45, 0.3, 448).translate(-270.5, -0.01, -68), 4.2), worldUV(new THREE.BoxGeometry(45, 0.3, 436).translate(270.5, -0.01, -74), 4.2), worldUV(new THREE.BoxGeometry(586, 0.3, 45).translate(0, -0.01, -270.5), 4.2));
    addCol(-300, -300, 300, -292); addCol(-300, -300, -292, SHORE_Z + 4); addCol(292, -300, 300, 151.5); addCol(292, 168.5, 300, SHORE_Z + 4);
  }
  add(new THREE.Mesh(mergeGeometries(slabG), walkMat));
  add(new THREE.Mesh(mergeGeometries(lawnG), grassMat));
  add(new THREE.Mesh(mergeGeometries(lotG), lotMat));

  // ---------- story locations ----------
  const misc = new Batch();
  placeBuilding('b_surf', -200, 139.5, 0, 0);                       // the shuttered bait shop hideout
  signs.push({ text: 'CLOSED \u00b7 Gone Fishin\u2019', style: 'mono', x: -200, y: 6.4, z: 144.3, w: 6.5, ry: 0 });
  misc.cyl(0.12, 0.3, 24, 0x8a8f96, -212, 0.14, 132, 6); addCol(-212.5, 131.5, -211.5, 132.5);
  for (let k = 0; k < 5; k++) { const s = range(1.1, 1.8); misc.box(s, s, s, pick([0x8a6a45, 0x6f5a3f, 0x7b6a52]), -188 + range(-1.5, 1.5), 0.14, 128 + k * 3.2, rng()); }
  addCol(-190.5, 126, -185.5, 143);
  const shop = placeBuilding('b_records', -40, -176.2, 0, 0);       // Wax Lagoon Records
  signs.push({ text: 'Wax Lagoon Records', style: 'script', x: -40, y: 5.3, z: -170.3, w: 9, ry: 0 });
  glowSpots.push([-40, -167.5, 10, 0]);
  addPalm(-54, -171.5); addPalm(-26, -171.5);

  // ---------- waterfront ----------
  add(new THREE.Mesh(worldUV(new THREE.BoxGeometry(586, 0.3, 12).translate(0, 0.01, 174), 1.7), woodMat));
  for (let x = -280; x <= 280; x += 16) { if (Math.abs(x % 32) < 1) addPalm(x, 171.5, 1.1, 0.16); else if (Math.abs(x % 48) < 1) propM.p_bench.push(mat4(x, 0.16, 178.6, Math.PI)); }
  {
    // beach slopes into the sea
    const g = new THREE.PlaneGeometry(586, 60, 60, 8); g.rotateX(-Math.PI / 2); g.translate(0, 0, 210);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i), x = p.getX(i); p.setY(i, 0.14 - smooth(180, 224, z) * 2.3 - smooth(224, 240, z) * 3 + Math.sin(x * 0.05) * 0.1 * smooth(180, 200, z) + (vnoise(x * 0.2, z * 0.2) - 0.5) * 0.12); }
    g.computeVertexNormals(); add(new THREE.Mesh(worldUV(g, 6), sandMat));
    for (let k = 0; k < 34; k++) { const x = range(-285, 285), z = range(184, 195); if (!onPier(x, z) && !piers.some((q) => Math.abs(x - q.x) < q.w / 2 + 3)) (k % 2 ? propM.p_umbrella_a : propM.p_umbrella_b).push(mat4(x, groundY(x, z) - 0.03, z, rng() * 6.28)); }
    for (let k = 0; k < 16; k++) { const x = range(-285, 285), z = range(182, 189); if (!piers.some((q) => Math.abs(x - q.x) < q.w / 2 + 3)) addPalm(x, z, 0.9, groundY(x, z) - 0.1); }
  }
  for (const p of piers) {
    const len = p.z1 - 178;
    const deck = [worldUV(new THREE.BoxGeometry(p.w, 1.0, len).translate(p.x, -0.3, 178 + len / 2), 3)];
    for (let z = 204; z < p.z1; z += 12) { misc.cyl(0.42, 0.42, 7, 0x4a3a2c, p.x - p.w / 2 + 0.6, -7, z, 7); misc.cyl(0.42, 0.42, 7, 0x4a3a2c, p.x + p.w / 2 - 0.6, -7, z, 7); }
    const railL = p.z1 - 201;
    for (const s of [-1, 1]) {
      const rx = p.x + s * (p.w / 2 - 0.2);
      misc.box(0.12, 0.1, railL, 0xe9e4d8, rx, 1.15, 201 + railL / 2); misc.box(0.08, 0.06, railL, 0xe9e4d8, rx, 0.7, 201 + railL / 2);
      for (let z = 201; z <= p.z1; z += 3) misc.box(0.1, 1.0, 0.1, 0xe9e4d8, rx, 0.2, z);
      addCol(rx - 0.3, 201, rx + 0.3, p.z1);
    }
    if (p.plat) {
      const q = p.plat, cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2;
      deck.push(worldUV(new THREE.BoxGeometry(q.x1 - q.x0, 1.0, q.z1 - q.z0).translate(cx, -0.3, cz), 3));
      for (const [ax, az, bx, bz] of [[q.x0, q.z1, q.x1, q.z1], [q.x0, q.z0, q.x0, q.z1], [q.x1, q.z0, q.x1, q.z1], [q.x0, q.z0, p.x - p.w / 2, q.z0], [p.x + p.w / 2, q.z0, q.x1, q.z0]]) {
        misc.box(Math.abs(bx - ax) + 0.12, 0.1, Math.abs(bz - az) + 0.12, 0xe9e4d8, (ax + bx) / 2, 1.15, (az + bz) / 2);
        addCol(Math.min(ax, bx) - 0.3, Math.min(az, bz) - 0.3, Math.max(ax, bx) + 0.3, Math.max(az, bz) + 0.3);
      }
      for (let x = q.x0; x <= q.x1; x += 8) for (const z of [q.z0 + 4, q.z1 - 2]) misc.cyl(0.42, 0.42, 7, 0x4a3a2c, x, -7, z, 7);
    } else addCol(p.x - p.w / 2, p.z1 - 0.3, p.x + p.w / 2, p.z1 + 0.3);
    add(new THREE.Mesh(mergeGeometries(deck), woodMat)).castShadow = true;
  }
  for (let k = 0; k < 7; k++) (k % 3 ? propM.p_boat_a : propM.p_boat_b).push(mat4(120 + (k % 2 ? 11 : -11), -0.75, 214 + k * 7.5, (k % 2 ? 0.1 : -0.08) + Math.PI));
  for (let k = 0; k < 6; k++) misc.box(5, 2.5, 2.5, pick([0xa8453a, 0x3f7f86, 0xc79a3a]), -204 + (k % 2) * 6.5, 0.2, 226 + Math.floor(k / 2) * 14, 0);
  addCol(-207, 224, -194, 258);
  misc.box(1.2, 16, 1.2, 0xc79a3a, -193, 0.2, 276); misc.box(1, 1, 18, 0xc79a3a, -193, 15, 270); addCol(-194, 275, -192, 277);

  // ---------- causeway, island, lighthouse ----------
  for (let x = 300; x < 400; x += 16) misc.cyl(0.9, 0.9, 8, 0x8d8a84, x, -8.2, 160, 8);
  misc.box(112, 0.8, 17.4, 0x9a968e, 348, -0.86, 160);
  for (const s of [-1, 1]) {
    misc.box(110, 0.75, 0.35, 0xcfc9bd, 347, 0, 160 + s * 8.1); addCol(292, 160 + s * 8.2 - 0.5, 402, 160 + s * 8.2 + 0.5);
    misc.box(1.4, 8, 1.4, 0x6c7078, 300, 0, 160 + s * 9.6);
  }
  misc.box(1.6, 1.2, 20.6, 0x6c7078, 300, 8, 160);
  signs.push({ text: 'BEACON CAUSEWAY', style: 'block', x: 299.1, y: 10.4, z: 160, w: 15, ry: -Math.PI / 2 });
  const gateCol = addCol(296.6, 151, 297.6, 169, 'gate'); gateCol.on = false;
  {
    const R = POI.island.r, g = new THREE.CircleGeometry(R + 16, 48, 0, Math.PI * 2); g.rotateX(-Math.PI / 2);
    const g2 = new THREE.RingGeometry(0.01, R + 16, 48, 6); g2.rotateX(-Math.PI / 2);
    const p = g2.attributes.position;
    for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)); p.setY(i, -smooth(R - 6, R + 14, r) * 5 + (vnoise(p.getX(i) * 0.15, p.getZ(i) * 0.15) - 0.5) * 0.25 * smooth(4, R, r)); }
    g2.translate(POI.island.x, 0.02, POI.island.z); g2.computeVertexNormals();
    add(new THREE.Mesh(worldUV(g2, 9), grassMat));
    for (let k = 0; k < 40; k++) { const a = rng() * 6.28, r = R + range(-3, 5); misc.add(new THREE.DodecahedronGeometry(range(1, 2.6), 0), pick([0x6b6a66, 0x7d7a72, 0x5a5955]), POI.island.x + Math.cos(a) * r, -0.6, POI.island.z + Math.sin(a) * r, rng() * 3, rng()); }
  }
  const LX = 452, LZ = 160;
  placeBuilding('b_lighthouse', LX, LZ, Math.PI / 2, 0, { y: 0 });
  placeBuilding('b_radio', 446, 190, Math.PI, 0, { y: 0 });
  signs.push({ text: 'TIDEWIRE 99.1 FM', style: 'block', x: 446, y: 5.2, z: 181.3, w: 9, ry: Math.PI });
  for (const [x, z] of [[428, 138], [420, 178], [466, 146], [430, 200], [470, 172]]) addPalm(x, z, 1, 0);
  add(misc.build(vcol)).castShadow = true;

  // ---------- natural terrain around the bay ----------
  {
    const N = low ? 110 : 170, S = 3600, g = new THREE.PlaneGeometry(S, S, N, N); g.rotateX(-Math.PI / 2); g.translate(0, 0, -500);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    const hs = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let h = hillH(x, z); if (Math.abs(x) < 296 && z > -296 && z < 226) h = -1.5; hs[i] = h; p.setY(i, h); }
    g.computeVertexNormals(); const nrm = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const h = hs[i], sl = 1 - nrm.getY(i), n = vnoise(p.getX(i) * 0.01, p.getZ(i) * 0.01);
      c.setRGB(0.36 + n * 0.16, 0.44 + n * 0.14, 0.24 + n * 0.06);                       // scrub green
      c.lerp(_c2.setRGB(0.55, 0.50, 0.36), smooth(60, 170, h) * 0.7);                   // dry upper slopes
      c.lerp(_c2.setRGB(0.50, 0.47, 0.43), smooth(0.18, 0.42, sl));                     // rock on steep faces
      c.lerp(_c2.setRGB(0.86, 0.78, 0.6), 1 - smooth(0.2, 3.5, h));                     // sand at the shore
      col[i * 3] = c.r * 1.25; col[i * 3 + 1] = c.g * 1.25; col[i * 3 + 2] = c.b * 1.25;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    add(new THREE.Mesh(worldUV(g, 26), std({ map: T.grass, vertexColors: true, roughness: 1 })));
    // vegetation on the slopes
    const bush = mergeVertices(new THREE.IcosahedronGeometry(1, 2)), bp = bush.attributes.position;
    for (let i = 0; i < bp.count; i++) { const k = 1 + (hash2(bp.getX(i) * 9, bp.getY(i) * 7 + bp.getZ(i) * 3) - 0.5) * 0.5; bp.setXYZ(i, bp.getX(i) * k, bp.getY(i) * k * 0.8 + 0.4, bp.getZ(i) * k); }
    bush.computeVertexNormals();
    const nB = low ? 700 : 2400, bm = new THREE.InstancedMesh(bush, std({ color: 0x5d7a44, roughness: 1, map: rep(T.grass, 3) }), nB);
    let k = 0;
    for (let tries = 0; tries < nB * 8 && k < nB; tries++) {
      const x = range(-1400, 1400), z = range(-1500, 300), h = hillH(x, z);
      if (h < 2 || (Math.abs(x) < 300 && z > -300) || vnoise(x * 0.006, z * 0.006) < 0.42) continue;
      const s = range(3, 8); _o.position.set(x, h - 0.9, z); _o.rotation.set(0, rng() * 6.28, 0); _o.scale.set(s, s * range(0.7, 1.3), s); _o.updateMatrix(); bm.setMatrixAt(k, _o.matrix);
      bm.setColorAt(k, c.setRGB(range(0.7, 1.1), range(0.8, 1.15), range(0.6, 0.9))); k++;
    }
    bm.count = k; bm.frustumCulled = false; scene.add(bm);
    for (let q = 0; q < 70; q++) { const x = (rng() < 0.5 ? -1 : 1) * range(300, 520), z = range(-420, 150), h = hillH(x, z); if (h > 0.4) palms[q % 3].push(mat4(x, h - 0.2, z, rng() * 6.28, range(0.9, 1.4))); }
    for (let q = 0; q < 50; q++) { const x = range(-480, 480), z = range(-520, -300), h = hillH(x, z); if (h > 0.4) palms[q % 3].push(mat4(x, h - 0.2, z, rng() * 6.28, range(0.9, 1.4))); }
  }

  // ---------- street lights, signals, props ----------
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ - 1; j++) for (const o of [22, 58]) { const s = (i + j + (o > 40 ? 1 : 0)) % 2 ? 1 : -1; lamps.push([XS[i] + s * 9.2, ZS[j] + o, s > 0 ? -Math.PI / 2 : Math.PI / 2]); }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX - 1; i++) for (const o of [22, 58]) { const s = (i + j + (o > 40 ? 1 : 0)) % 2 ? 1 : -1; lamps.push([XS[i] + o, ZS[j] + s * 9.2, s > 0 ? Math.PI : 0]); }
  for (let x = 312; x < 400; x += 28) lamps.push([x, 151.2, 0]);
  for (const l of lamps) addCol(l[0] - 0.2, l[1] - 0.2, l[0] + 0.2, l[1] + 0.2, 't');
  for (const x of XS) for (const z of ZS) { if ((Math.abs(x) === 240 && Math.abs(z) === 240)) continue; propM.p_signal.push(mat4(x + 9.3, 0.14, z + 9.3, Math.PI / 2)); propM.p_signal.push(mat4(x - 9.3, 0.14, z - 9.3, -Math.PI / 2)); addCol(x + 9.1, z + 9.1, x + 9.5, z + 9.5, 't'); addCol(x - 9.5, z - 9.5, x - 9.1, z - 9.1, 't'); }
  const emis = [];
  const lampGlow = (m) => { if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0.05) { const c = m.clone(); c.userData.base = c.emissiveIntensity || 1; emis.push(c); return c; } return m; };
  instanced('p_lamp', lamps.map((l) => mat4(l[0], groundY(l[0], l[1]), l[1], l[2])), { mat: lampGlow });
  const frondMat = new THREE.MeshStandardMaterial({ map: T.frond, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8, color: 0xdfe8cf });
  const barkMat = std({ vertexColors: true, roughness: 1 });
  const palmMat = (m) => (m.name === 'frond' ? frondMat : m.name === 'bark' ? barkMat : m);
  ['p_palm_a', 'p_palm_b', 'p_palm_c'].forEach((n, i) => instanced(n, palms[i], { mat: palmMat }));
  for (const n in propM) instanced(n, propM[n], { mat: lampGlow, cast: !low });
  const nPalms = palms[0].length + palms[1].length + palms[2].length;

  // light pools under street lamps + shop-front glow (night only)
  const poolTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, color: 0xffc98a, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  {
    const pg = new THREE.PlaneGeometry(17, 17); pg.rotateX(-Math.PI / 2);
    const pm = new THREE.InstancedMesh(pg, poolMat, lamps.length + glowSpots.length), c = new THREE.Color();
    lamps.forEach((l, i) => { _o.position.set(l[0] + Math.sin(l[2]) * 2.1, groundY(l[0] + Math.sin(l[2]) * 4, l[1] + Math.cos(l[2]) * 4) + 0.05, l[1] + Math.cos(l[2]) * 2.1); _o.rotation.set(0, 0, 0); _o.scale.set(1, 1, 1); _o.updateMatrix(); pm.setMatrixAt(i, _o.matrix); pm.setColorAt(i, c.set(0xffffff)); });
    glowSpots.forEach((s, i) => { _o.position.set(s[0], 0.2, s[1]); _o.scale.set(s[2] / 11, 1, 0.55); _o.updateMatrix(); pm.setMatrixAt(lamps.length + i, _o.matrix); pm.setColorAt(lamps.length + i, c.set(SIGN_COL[s[3] % 6]).lerp(_c2.set(0xffffff), 0.35)); });
    pm.frustumCulled = false; pm.renderOrder = 2; scene.add(pm);
  }

  // signs (painted by day, glowing at night)
  const signMats = [];
  signs.forEach((s, i) => {
    const m = new THREE.MeshBasicMaterial({ map: makeSignTexture(s.text, SIGN_COL[i % 6], SIGN_COL[(i + 2) % 6], s.style), transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.w * 160 / 512), m);
    mesh.position.set(s.x, s.y, s.z); mesh.rotation.y = s.ry; scene.add(mesh); signMats.push(m);
  });

  // Ferris wheel on Pelican Pier
  const ferris = A.models.p_ferris.scene.clone(true), FH = 20, gond = [];
  let fwheel = null;
  ferris.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.material = lampGlow(m.material); } });
  ferris.children.slice().forEach((ch) => { if (ch.name === 'ferris_wheel') fwheel = ch; else if (ch.name.startsWith('gondola')) { gond.push(ch); ch.userData.y = ch.position.y - FH; ch.userData.z = ch.position.z; } });
  ferris.position.set(-40, 0.2, 322); ferris.rotation.y = Math.PI / 2; scene.add(ferris);
  addCol(-48.5, 320, -31.5, 324);

  // lighthouse beam + causeway gate boom
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 8, 150, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.geometry.rotateZ(Math.PI / 2); beam.geometry.translate(75, 0, 0); beam.position.set(LX + 0.3, 26.2, LZ); scene.add(beam);
  const boom = new THREE.Group();
  { const b = new Batch(); for (let k = 0; k < 8; k++) b.box(0.3, 0.3, 2.1, k % 2 ? 0xf4f1ea : 0xd9414f, 0, 0, 1.05 + k * 2.1); const m = b.build(std({ vertexColors: true })); m.castShadow = true; boom.add(m); const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.6), std({ color: 0x6c7078 })); post.position.set(0, -0.4, 0); boom.add(post); }
  boom.position.set(297.1, 1.1, 151.4); boom.rotation.x = -1.35; scene.add(boom);
  let gateClosed = false;
  function setGate(closed) { gateClosed = closed; gateCol.on = closed; }

  // ---------- sky, sun, water ----------
  const sky = new Sky(); sky.scale.setScalar(5000); sky.material.uniforms.mieDirectionalG.value = 0.82; scene.add(sky);
  const starGeo = new THREE.BufferGeometry();
  { const n = 1400, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rng() * 6.283, y = rng() * 0.95 + 0.03, r = Math.sqrt(1 - y * y); pos[i * 3] = Math.cos(a) * r * 2400; pos[i * 3 + 1] = y * 2400; pos[i * 3 + 2] = Math.sin(a) * r * 2400; } starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); }
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  stars.frustumCulled = false; scene.add(stars);
  const sunDir = new THREE.Vector3(0, 1, 0), lightDir = new THREE.Vector3();
  const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = !opts.noShadow;
  const SH = low ? 60 : 85; sun.shadow.mapSize.setScalar(low ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -SH, right: SH, top: SH, bottom: -SH, near: 1, far: 420 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.35;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xbfd9ff, 0x8a7a66, 1); scene.add(hemi);
  scene.fog = new THREE.FogExp2(0xb9d3ea, 0.0011);
  const env = { pmrem: null, rt: null, scene: new THREE.Scene(), at: -99 };
  const envSky = new Sky(); envSky.scale.setScalar(1000); env.scene.add(envSky);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1), new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, sunDir: { value: lightDir }, sunCol: { value: new THREE.Color() }, skyHor: { value: new THREE.Color() }, skyZen: { value: new THREE.Color() }, deep: { value: new THREE.Color() }, camPos: { value: new THREE.Vector3() }, fogCol: { value: new THREE.Color() }, fogD: { value: 0.0011 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vW; uniform float time, fogD; uniform vec3 sunDir, sunCol, skyHor, skyZen, deep, camPos, fogCol;
      vec2 wave(vec2 p, vec2 d, float k, float sp, float a){ float ph = dot(p, d) * k + time * sp; return d * (cos(ph) * k * a); }
      void main(){ vec2 p = vW.xz; float dist = length(vW - camPos); float fade = 1.0 / (1.0 + dist * 0.012);
        vec2 g = wave(p, vec2(0.8,0.6), 0.09, 0.9, 0.55) + wave(p, vec2(-0.5,0.86), 0.17, 1.2, 0.28) + wave(p, vec2(0.2,-0.98), 0.41, 1.9, 0.11)
               + (wave(p, vec2(0.95,-0.3), 1.3, 2.6, 0.035) + wave(p, vec2(-0.7,-0.7), 2.3, 3.4, 0.02) + wave(p, vec2(0.3,0.95), 3.7, 4.1, 0.012)) * (0.35 + fade);
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(camPos - vW); float F = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 R = reflect(-V, n); R.y = abs(R.y);
        vec3 sky = mix(skyHor, skyZen, pow(R.y, 0.45));
        float shallow = smoothstep(275.0, 212.0, vW.z) * step(abs(vW.x), 320.0) + (1.0 - smoothstep(48.0, 78.0, distance(vW.xz, vec2(440.0,160.0))));
        vec3 body = mix(deep, deep * 1.2 + vec3(0.02,0.30,0.30) * (sunCol * 0.25 + skyZen), clamp(shallow, 0.0, 1.0) * 0.75);
        vec3 col = mix(body, sky, F) + sunCol * pow(max(dot(R, sunDir), 0.0), 320.0) * 5.0 + sunCol * pow(max(dot(R, sunDir), 0.0), 24.0) * 0.12;
        float foam = smoothstep(0.55, 1.0, sin(vW.z * 0.9 + sin(vW.x * 0.08 + time * 0.6) * 2.2 - time * 1.1)) * smoothstep(232.0, 221.0, vW.z) * step(abs(vW.x), 296.0);
        col = mix(col, (skyZen + sunCol * 0.4) * 0.9 + 0.08, foam * 0.55);
        col = mix(col, fogCol, 1.0 - exp(-dist * fogD * 0.8));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  water.rotation.x = -Math.PI / 2; water.position.y = -0.62; water.frustumCulled = false; scene.add(water);

  // night lighting near the player: a few real lights snapped to the closest lamps
  const NL = low ? 2 : 4, nearLights = [];
  for (let i = 0; i < NL; i++) { const l = new THREE.PointLight(0xffc98a, 0, 34, 1.6); l.position.set(0, -50, 0); scene.add(l); nearLights.push(l); }
  let lightT = 0;

  const st = { hour: 17, night: 0, el: 0 };
  const cDay = new THREE.Color(), cA = new THREE.Color(), cB = new THREE.Color();
  function applyTime(renderer) {
    const h = ((st.hour % 24) + 24) % 24;
    const el = Math.sin(((h - 6) / 12) * Math.PI) * 1.08, az = ((12 - h) / 12) * Math.PI + 0.38;      // elevation in radians-ish
    st.el = el; const ce = Math.cos(el);
    sunDir.set(ce * Math.sin(az), Math.sin(el), ce * Math.cos(az)).normalize();
    const night = 1 - smooth(-0.14, 0.07, el), day = smooth(0.0, 0.42, el), golden = (1 - day) * (1 - night);
    st.night = night;
    const u = sky.material.uniforms;
    u.sunPosition.value.copy(sunDir); u.turbidity.value = 1.6 + golden * 6; u.rayleigh.value = 2.5 + golden * 1.0 - night * 1.5; u.mieCoefficient.value = 0.004 + golden * 0.006;
    stars.material.opacity = night * 0.9;
    // sun or moon
    if (night > 0.6) lightDir.set(0.42, 0.62, 0.66).normalize(); else lightDir.copy(sunDir).setY(Math.max(sunDir.y, 0.06)).normalize();
    cDay.setRGB(1, 0.96, 0.9); cA.setRGB(1, 0.62, 0.36);
    sun.color.copy(cA).lerp(cDay, day).lerp(cB.setRGB(0.55, 0.66, 1), night);
    sun.intensity = mix(mix(1.8, 4.0, day) * smooth(-0.03, 0.1, el), 0.42, night > 0.6 ? 1 : 0) * (night > 0.25 && night <= 0.6 ? 0.25 : 1);
    hemi.color.setRGB(0.75, 0.85, 1).lerp(cA.setRGB(1, 0.72, 0.6), golden * 0.7).lerp(cB.setRGB(0.24, 0.3, 0.5), night);
    hemi.groundColor.setRGB(0.5, 0.46, 0.4).lerp(cB.setRGB(0.1, 0.1, 0.14), night);
    hemi.intensity = mix(0.5, 0.62, night);
    scene.fog.color.setRGB(0.69, 0.80, 0.91).lerp(cA.setRGB(0.93, 0.66, 0.5), golden * 0.8).lerp(cB.setRGB(0.035, 0.05, 0.11), night);
    scene.fog.density = mix(0.00055, 0.0015, Math.max(golden * 0.7, night));
    const w = water.material.uniforms;
    w.sunCol.value.copy(sun.color).multiplyScalar(night > 0.6 ? 0.35 : smooth(-0.02, 0.15, el) * 1.3);
    w.skyHor.value.copy(scene.fog.color).multiplyScalar(mix(1.05, 0.9, night)); w.skyZen.value.setRGB(0.22, 0.44, 0.78).lerp(cA.setRGB(0.32, 0.3, 0.55), golden).lerp(cB.setRGB(0.012, 0.02, 0.06), night);
    w.deep.value.setRGB(0.02, 0.16, 0.24).lerp(cB.setRGB(0.004, 0.012, 0.03), night); w.fogCol.value.copy(scene.fog.color); w.fogD.value = scene.fog.density;
    // emissive city
    poolMat.opacity = night * 0.5;
    for (const m of emis) m.emissiveIntensity = m.userData.base * (0.05 + night * 2.2);
    for (const m of signMats) { m.color.setScalar(mix(0.85, 2.3, night)); }
    for (const m of bldMats) { if (!m.emissiveMap) { m.emissiveMap = m.map; m.emissive.setRGB(1, 0.86, 0.66); m.needsUpdate = true; } m.emissiveIntensity = night * 0.16; }
    beam.material.opacity = night * 0.12;
    st.exposure = mix(mix(0.7, 0.62, day), 0.85, night);
    st.bloom = mix(0.12, 0.5, night);
    st.envI = mix(0.2, 0.12, night);
    if (renderer && Math.abs(h - env.at) > 0.2) {
      env.at = h; if (!env.pmrem) env.pmrem = new THREE.PMREMGenerator(renderer);
      const e = envSky.material.uniforms; for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) e[k].value = u[k].value; e.sunPosition.value.copy(sunDir);
      const old = env.rt; env.rt = env.pmrem.fromScene(env.scene, 0, 1, 2000); scene.environment = env.rt.texture; if (old) old.dispose();
    }
    scene.environmentIntensity = st.envI;
  }
  function setTime(h, renderer) { st.hour = h; env.at = -99; applyTime(renderer); }

  // ---------- minimap ----------
  const MAP = { ox: 320, oz: 320, w: 840, h: 680 };
  function drawMap() {
    const c = document.createElement('canvas'); c.width = MAP.w; c.height = MAP.h; const g = c.getContext('2d');
    g.fillStyle = '#16324a'; g.fillRect(0, 0, MAP.w, MAP.h);
    g.translate(MAP.ox, MAP.oz);
    g.fillStyle = '#d9c7a0'; g.fillRect(-293, 168, 586, 40);
    g.fillStyle = '#3a3d44'; g.fillRect(-293, -293, 586, 473); g.fillRect(290, 152, 114, 16);
    g.fillStyle = '#5f7f4e'; g.beginPath(); g.arc(POI.island.x, POI.island.z, POI.island.r, 0, 7); g.fill();
    g.fillStyle = '#9a7650'; for (const p of piers) { g.fillRect(p.x - p.w / 2, 178, p.w, p.z1 - 178); if (p.plat) g.fillRect(p.plat.x0, p.plat.z0, p.plat.x1 - p.plat.x0, p.plat.z1 - p.plat.z0); }
    for (const b of blocks) { g.fillStyle = b.type === 'park' ? '#55824a' : b.type === 'heights' ? '#6d8659' : '#8a8a86'; g.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0); }
    g.fillStyle = '#d8d2c4'; for (const b of mapBuildings) g.fillRect(b[0], b[1], b[2], b[3]);
    g.fillStyle = '#fff2b0'; g.beginPath(); g.arc(LX, LZ, 5, 0, 7); g.fill();
    return c;
  }

  // ---------- road graph ----------
  const nodeId = (i, j) => j * NX + i;
  const nodes = [];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const nb = [];
    if (i > 0) nb.push(nodeId(i - 1, j)); if (i < NX - 1) nb.push(nodeId(i + 1, j));
    if (j > 0) nb.push(nodeId(i, j - 1)); if (j < NZ - 1) nb.push(nodeId(i, j + 1));
    nodes.push({ id: nodeId(i, j), i, j, x: XS[i], z: ZS[j], nb });
  }
  function nearestNode(x, z) {
    let bi = 0, bj = 0, bd = 1e9;
    for (let i = 0; i < NX; i++) { const d = Math.abs(XS[i] - x); if (d < bd) { bd = d; bi = i; } }
    bd = 1e9; for (let j = 0; j < NZ; j++) { const d = Math.abs(ZS[j] - z); if (d < bd) { bd = d; bj = j; } }
    return nodes[nodeId(bi, bj)];
  }

  let t = 0;
  function update(dt, cam, renderer, focus, timeRate = 0) {
    t += dt;
    if (timeRate) { st.hour = (st.hour + dt * timeRate) % 24; }
    applyTime(renderer);
    sky.position.copy(cam.position); stars.position.copy(cam.position);
    const w = water.material.uniforms; w.time.value = t; w.camPos.value.copy(cam.position);
    water.position.x = cam.position.x; water.position.z = cam.position.z;
    // shadow frustum follows the player, snapped to texels
    const fx = focus ? focus.x : cam.position.x, fz = focus ? focus.z : cam.position.z, snap = (SH * 2) / sun.shadow.mapSize.x * 4;
    sun.target.position.set(Math.round(fx / snap) * snap, 0, Math.round(fz / snap) * snap);
    sun.position.copy(sun.target.position).addScaledVector(lightDir, 200);
    if (fwheel) {
      const a = t * 0.11; fwheel.rotation.x = a; const ca = Math.cos(a), sa = Math.sin(a);
      for (const g of gond) { const y = g.userData.y, z = g.userData.z; g.position.y = FH + y * ca - z * sa; g.position.z = y * sa + z * ca; }
    }
    beam.rotation.y = t * 0.55;
    const target = gateClosed ? 0 : -1.35; boom.rotation.x += (target - boom.rotation.x) * Math.min(1, dt * 4);
    lightT -= dt;
    if (lightT <= 0) {
      lightT = 0.3;
      if (st.night > 0.15) {
        const near = lamps.map((l) => [(l[0] - fx) ** 2 + (l[1] - fz) ** 2, l]).sort((p, q) => p[0] - q[0]);
        nearLights.forEach((L, i) => { const l = near[i][1]; L.position.set(l[0] + Math.sin(l[2]) * 2.1, 7.6, l[1] + Math.cos(l[2]) * 2.1); L.intensity = st.night * 260; });
      } else nearLights.forEach((L) => { L.intensity = 0; });
    }
  }

  return { resolveCircle, blocked, lineOfSight, isLand, surface, groundY, setGate, update, setTime, drawMap, MAP, nodes, nearestNode, blocks, piers, lamps, st, sun, shop, stats: { buildings: mapBuildings.length, palms: nPalms, lamps: lamps.length } };
}
const _c2 = new THREE.Color();
