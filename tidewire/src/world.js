// Tidewire — Halcyon Reach world generation. Everything here is procedural:
// no external models, maps or textures are loaded.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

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
    const geo = mergeGeometries(this.g, false);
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

export function buildWorld(scene, opts = {}) {
  const rng = rng32(19860704);
  const pick = (a) => a[Math.floor(rng() * a.length)];
  const range = (a, b) => a + rng() * (b - a);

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
  // push a circle out of all boxes. p = {x,z}; returns {hit, nx, nz}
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
  function isLand(x, z) {
    if (x > -293 && x < 293 && z > -293 && z < SHORE_Z) return true;
    for (const p of piers) {
      if (Math.abs(x - p.x) < p.w / 2 + 0.4 && z >= SHORE_Z - 1 && z < p.z1 + 0.4) return true;
      if (p.plat && x > p.plat.x0 - 0.4 && x < p.plat.x1 + 0.4 && z > p.plat.z0 - 0.4 && z < p.plat.z1 + 0.4) return true;
    }
    if (x >= 290 && x < 404 && z > 151.6 && z < 168.4) return true;
    const dx = x - POI.island.x, dz = z - POI.island.z;
    return dx * dx + dz * dz < POI.island.r * POI.island.r;
  }

  // ---------- batches ----------
  const ground = new Batch(), bld = new Batch(), neon = new Batch(), far = new Batch();
  const mapBuildings = [], blocks = [], signs = [], reserved = [];
  const palms = [], lamps = [];

  function buildingGeo(w, h, d) {
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
    const ou = Math.floor(rng() * 8) / 8, ov = Math.floor(rng() * 8) / 8;
    for (let f = 0; f < 6; f++) {
      const len = f < 2 ? d : w;
      const nu = Math.max(1, Math.round(len / 3.2)) / 8, nv = Math.max(1, Math.round(h / 3.4)) / 8;
      for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        if (f === 2 || f === 3) uv.setXY(i, 0.004, 0.004);
        else uv.setXY(i, ou + uv.getX(i) * nu, ov + uv.getY(i) * nv);
      }
    }
    return g;
  }
  function addBuilding(x, z, w, d, h, color, o = {}) {
    bld.add(buildingGeo(w, h, d), color, x, h / 2, z);
    addCol(x - w / 2, z - d / 2, x + w / 2, z + d / 2, 'b');
    mapBuildings.push([x - w / 2, z - d / 2, w, d, o.mapColor || '#3d3357']);
    if (o.trim) {
      const c = o.trim === true ? pick(NEON) : o.trim, t = 0.28;
      neon.box(w + 0.3, t, t, c, x, h, z + d / 2); neon.box(w + 0.3, t, t, c, x, h, z - d / 2);
      neon.box(t, t, d + 0.3, c, x + w / 2, h, z); neon.box(t, t, d + 0.3, c, x - w / 2, h, z);
    }
    if (o.band) { neon.box(w + 0.2, 0.22, 0.22, o.band, x, 3.6, z + d / 2 + 0.05); }
    if (o.roof !== false && h > 9) {
      ground.box(Math.min(5, w * 0.3), 1.6, Math.min(4, d * 0.3), 0x3a3a48, x + range(-w / 5, w / 5), h, z + range(-d / 5, d / 5));
      if (h > 40) { ground.cyl(0.15, 0.2, 12, 0x555566, x, h, z, 5); neon.box(0.6, 0.6, 0.6, 0xff3040, x, h + 12, z); }
    }
  }
  function overlapsReserved(x0, z0, x1, z1) {
    return reserved.some((r) => x0 < r.x1 && x1 > r.x0 && z0 < r.z1 && z1 > r.z0);
  }

  // ---------- reserved story locations ----------
  reserved.push({ x0: -218, x1: -182, z0: 120, z1: 150 }); // bait shop hideout
  reserved.push({ x0: -60, x1: -20, z0: -200, z1: -168 }); // Wax Lagoon Records

  // ---------- city blocks ----------
  const signNames = [
    ['Motel Coral', 'script'], ['PELICAN ARCADE', 'block'], ['Soda Tide', 'script'], ["Kiki's Roller Rink", 'script'],
    ['HALCYON SAVINGS', 'block'], ['Luna Diner', 'script'], ['BAIT & BYTE', 'mono'], ['Club Undertow', 'script'],
    ['SUNDOWN VIDEO', 'block'], ['Hotel Marisma', 'script'], ['GULLWING MOTORS', 'block'], ['Lagoon Lanes', 'script'],
  ];
  let signIdx = 0;
  function districtOf(i, j) {
    if (j === 4) return 'strip';
    if (i <= 1) return 'cannery';
    if (j <= 1) return 'heights';
    return 'downtown';
  }
  for (let i = 0; i < NX - 1; i++) {
    for (let j = 0; j < NZ - 1; j++) {
      const x0 = XS[i] + RW, x1 = XS[i + 1] - RW, z0 = ZS[j] + RW, z1 = ZS[j + 1] - RW;
      let type = districtOf(i, j);
      if (i === 3 && j === 2) type = 'park';
      blocks.push({ x0, x1, z0, z1, type, i, j });
      const slab = type === 'park' ? 0x2f6b4f : type === 'cannery' ? 0x55505a : type === 'heights' ? 0x6d6a72 : 0x6b6478;
      ground.box(x1 - x0, 0.14, z1 - z0, slab, (x0 + x1) / 2, 0, (z0 + z1) / 2);
      if (type === 'park') {
        for (let k = 0; k < 16; k++) palms.push([range(x0 + 4, x1 - 4), range(z0 + 4, z1 - 4), range(7, 11)]);
        ground.cyl(7, 7.4, 0.7, 0x8d8aa0, (x0 + x1) / 2, 0.14, (z0 + z1) / 2, 18);
        neon.cyl(6.2, 6.2, 0.12, 0x00d9ff, (x0 + x1) / 2, 0.8, (z0 + z1) / 2, 18);
        ground.cyl(0.6, 1.2, 3.2, 0x8d8aa0, (x0 + x1) / 2, 0.14, (z0 + z1) / 2, 8);
        addCol((x0 + x1) / 2 - 6.5, (z0 + z1) / 2 - 6.5, (x0 + x1) / 2 + 6.5, (z0 + z1) / 2 + 6.5, 'p');
        continue;
      }
      const big = type === 'downtown' && rng() < 0.3;
      if (big) {
        const w = range(44, 54), d = range(44, 54), h = range(60, 95);
        addBuilding((x0 + x1) / 2, (z0 + z1) / 2, w, d, h, pick(PAL.downtown), { trim: true });
        addBuilding((x0 + x1) / 2, (z0 + z1) / 2, w * 0.6, d * 0.6, h + range(8, 18), pick(PAL.downtown), { trim: true });
        continue;
      }
      const wide = type === 'cannery' && rng() < 0.5;
      const cols = wide ? 1 : 2;
      for (let a = 0; a < cols; a++) {
        for (let b = 0; b < 2; b++) {
          const lw = (x1 - x0 - 8) / cols, ld = (z1 - z0 - 8) / 2;
          const cx = x0 + 4 + lw * (a + 0.5), cz = z0 + 4 + ld * (b + 0.5);
          let w = wide ? range(44, 54) : range(19, 26), d = range(18, 26), h;
          if (type === 'strip') h = range(8, 22);
          else if (type === 'cannery') h = range(7, 13);
          else if (type === 'heights') { h = range(5, 10); w = range(14, 22); d = range(14, 22); } else h = range(26, 70);
          // push facades toward the street for the waterfront strip
          const z = type === 'strip' && b === 1 ? z1 - 4 - d / 2 : cz;
          if (overlapsReserved(cx - w / 2, z - d / 2, cx + w / 2, z + d / 2)) continue;
          const o = { trim: (type === 'strip' || type === 'downtown') && rng() < 0.7 };
          if (type === 'strip' && b === 1) {
            o.band = pick(NEON); o.trim = true;
            const [name, style] = signNames[signIdx++ % signNames.length];
            signs.push({ text: name, style, x: cx, y: Math.min(h - 2.2, 7.5), z: z + d / 2 + 0.35, w: Math.min(w - 3, 15), ry: 0 });
          }
          if (type === 'heights' && rng() < 0.7) palms.push([cx + w / 2 + 2, cz + d / 2 + 1.5, range(6, 9)]);
          addBuilding(cx, z, w, d, h, pick(PAL[type]), o);
        }
      }
    }
  }
  // perimeter buildings hide the edge of the map
  for (let z = -272; z <= 136; z += 34) {
    addBuilding(-271, z, 30, 28, range(9, 26), pick(PAL.cannery), {});
    if (z < 126) addBuilding(271, z, 30, 28, range(12, 44), pick(z < -80 ? PAL.heights : PAL.downtown), { trim: rng() < 0.5 });
  }
  for (let x = -236; x <= 240; x += 34) addBuilding(x, -271, 28, 30, range(8, 30), pick(x < -80 ? PAL.cannery : PAL.heights), {});
  ground.box(44, 0.14, 448, 0x55505a, -270, 0, -68); ground.box(44, 0.14, 436, 0x6b6478, 270, 0, -74);
  ground.box(584, 0.14, 44, 0x6d6a72, 0, 0, -270);
  addCol(-300, -300, 300, -292); addCol(-300, -300, -292, SHORE_Z + 4); addCol(292, -300, 300, 151.5); addCol(292, 168.5, 300, SHORE_Z + 4);

  // base slab (asphalt) — the mainland
  ground.box(588, 1, 476, 0x1c1b25, 0, -1, -56);

  // ---------- story buildings ----------
  // Hideout: a shuttered bait shop with an antenna mast
  addBuilding(-200, 135, 30, 22, 6.5, 0x3f7f86, { trim: 0x00f0ff, band: 0xff2bd6, roof: false });
  signs.push({ text: 'CLOSED · Gone Fishin\u2019', style: 'mono', x: -200, y: 5.2, z: 146.4, w: 13, ry: 0 });
  ground.cyl(0.25, 0.5, 26, 0x777788, -226, 0.14, 138, 5); neon.box(0.7, 0.7, 0.7, 0xff3040, -226, 26, 138);
  addCol(-227, 137, -225, 139);
  for (let k = 0; k < 5; k++) { const s = range(1.2, 2); ground.box(s, s, s, pick([0x8a6a45, 0x6f5a3f]), -180 + range(-3, 3), 0.14, 128 + k * 3.6, rng()); }
  addCol(-184, 126, -176, 146);
  // Wax Lagoon Records
  addBuilding(-40, -184, 34, 24, 8, 0xff8fb8, { trim: 0xffe14d, band: 0x00f0ff, roof: false });
  signs.push({ text: 'Wax Lagoon Records', style: 'script', x: -40, y: 6.1, z: -171.6, w: 20, ry: 0 });
  ground.cyl(3.2, 3.2, 0.5, 0x15121f, -40, 8, -184, 24); neon.cyl(1, 1, 0.56, 0xffe14d, -40, 8, -184, 16);
  palms.push([-62, -171.5, 8], [-18, -171.5, 9]);

  // ---------- waterfront ----------
  ground.box(584, 0.16, 12, 0x9a6b4a, 0, 0, 174); // boardwalk
  for (let x = -288; x <= 288; x += 4) ground.box(0.12, 0.17, 12, 0x7d5539, x, 0, 174);
  for (let x = -280; x <= 280; x += 16) { if (Math.abs(x % 32) < 1) palms.push([x, 169.6, range(8.5, 12)]); }
  for (let k = 0; k < 26; k++) palms.push([range(-285, 285), range(183, 191), range(6, 10)]);
  for (const p of piers) {
    const len = p.z1 - 178;
    ground.box(p.w, 1.2, len, 0x8b6244, p.x, -1, 178 + len / 2);
    for (let z = 204; z < p.z1; z += 14) { ground.cyl(0.5, 0.5, 6, 0x4a3524, p.x - p.w / 2 + 0.6, -6, z, 6); ground.cyl(0.5, 0.5, 6, 0x4a3524, p.x + p.w / 2 - 0.6, -6, z, 6); }
    const railL = p.z1 - 201;
    for (const s of [-1, 1]) {
      ground.box(0.25, 1.0, railL, 0xe8e0d0, p.x + s * (p.w / 2 - 0.2), 0.2, 201 + railL / 2);
      neon.box(0.12, 0.12, railL, s < 0 ? 0xff2bd6 : 0x00f0ff, p.x + s * (p.w / 2 - 0.2), 1.25, 201 + railL / 2);
      addCol(p.x + s * (p.w / 2 - 0.2) - 0.3, 201, p.x + s * (p.w / 2 - 0.2) + 0.3, p.z1);
    }
    if (p.plat) {
      const q = p.plat, cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2;
      ground.box(q.x1 - q.x0, 1.2, q.z1 - q.z0, 0x8b6244, cx, -1, cz);
      addCol(q.x0 - 0.3, q.z1 - 0.3, q.x1 + 0.3, q.z1 + 0.3); addCol(q.x0 - 0.3, q.z0, q.x0 + 0.3, q.z1); addCol(q.x1 - 0.3, q.z0, q.x1 + 0.3, q.z1);
      addCol(q.x0, q.z0 - 0.3, p.x - p.w / 2, q.z0 + 0.3); addCol(p.x + p.w / 2, q.z0 - 0.3, q.x1, q.z0 + 0.3);
      neon.box(q.x1 - q.x0, 0.14, 0.14, 0xffe14d, cx, 1.2, q.z1); neon.box(0.14, 0.14, q.z1 - q.z0, 0xffe14d, q.x0, 1.2, cz); neon.box(0.14, 0.14, q.z1 - q.z0, 0xffe14d, q.x1, 1.2, cz);
    } else addCol(p.x - p.w / 2, p.z1 - 0.3, p.x + p.w / 2, p.z1 + 0.3);
  }
  // marina boats
  for (let k = 0; k < 7; k++) {
    const bx = 120 + (k % 2 ? 11 : -11), bz = 214 + k * 7.5;
    ground.box(3, 1.3, 8, pick([0xf4f1ea, 0x7fe0d4, 0xf6a5c0]), bx, -0.7, bz, 0.1);
    ground.cyl(0.08, 0.08, 9, 0xdddddd, bx, 0.5, bz, 5);
  }
  // cannery dock crates + crane
  for (let k = 0; k < 6; k++) { ground.box(5, 2.6, 2.6, pick([0xa8453a, 0x3f7f86, 0xc79a3a]), -204 + (k % 2) * 6.5, 0.2, 226 + Math.floor(k / 2) * 14, 0); }
  addCol(-207, 224, -194, 258);
  ground.box(1.2, 16, 1.2, 0xc79a3a, -193, 0.2, 276); ground.box(1, 1, 18, 0xc79a3a, -193, 15, 270); addCol(-194, 275, -192, 277);

  // causeway + island + lighthouse
  ground.box(112, 1, 16, 0x1c1b25, 348, -1, 160);
  for (let x = 300; x < 400; x += 16) ground.cyl(0.9, 0.9, 7, 0x3b3948, x, -8, 160, 8);
  for (const s of [-1, 1]) {
    ground.box(110, 0.9, 0.4, 0xd8d0c4, 347, 0, 160 + s * 7.8);
    neon.box(110, 0.12, 0.12, s < 0 ? 0x00f0ff : 0xff2bd6, 347, 1.0, 160 + s * 7.8);
    addCol(292, 160 + s * 8 - 0.5, 402, 160 + s * 8 + 0.5);
    ground.box(1.6, 8, 1.6, 0x2b2740, 300, 0, 160 + s * 9.4);
  }
  ground.box(2, 1.4, 20.4, 0x2b2740, 300, 8, 160);
  signs.push({ text: 'BEACON CAUSEWAY', style: 'block', x: 299, y: 10.6, z: 160, w: 16, ry: -Math.PI / 2 });
  const gateCol = addCol(296.6, 151, 297.6, 169, 'gate'); gateCol.on = false;
  ground.cyl(POI.island.r, POI.island.r + 3, 3, 0x5b5566, POI.island.x, -3, POI.island.z, 28);
  ground.cyl(POI.island.r - 5, POI.island.r - 2, 0.12, 0x2f6b4f, POI.island.x, 0, POI.island.z, 28);
  const LX = 452, LZ = 160;
  for (let k = 0; k < 5; k++) ground.cyl(4.4 - (k + 1) * 0.36, 4.4 - k * 0.36, 6.4, k % 2 ? 0xd9414f : 0xf4f1ea, LX, k * 6.4, LZ, 14);
  ground.cyl(3.6, 3.6, 0.4, 0x2b2740, LX, 32, LZ, 14);
  neon.cyl(1.7, 1.7, 2.6, 0xfff2b0, LX, 32.4, LZ, 10);
  ground.add(new THREE.ConeGeometry(2.8, 2.4, 12), 0xd9414f, LX, 36.2, LZ);
  ground.box(1.5, 2.6, 0.3, 0x2b2740, LX - 4.5, 0, LZ, Math.PI / 2);
  neon.box(0.2, 2.8, 1.9, 0x00f0ff, LX - 4.62, 0, LZ);
  addCol(LX - 4.4, LZ - 4.4, LX + 4.4, LZ + 4.4);
  addBuilding(446, 186, 12, 8, 4.5, 0x3f7f86, { roof: false, trim: 0xff2bd6 });
  signs.push({ text: 'TIDEWIRE 99.1 FM', style: 'block', x: 446, y: 6.6, z: 186, w: 12, ry: Math.PI });
  ground.cyl(0.2, 0.45, 30, 0x777788, 462, 0, 182, 5); neon.box(0.7, 0.7, 0.7, 0xff3040, 462, 30, 182); addCol(461, 181, 463, 183);
  palms.push([428, 140, 9], [420, 176, 8], [462, 150, 10], [436, 196, 8]);

  // distant ridge silhouettes (north / west / east)
  for (let k = 0; k < 26; k++) {
    const a = Math.PI * (0.92 + (k / 25) * 1.16), R = range(520, 700);
    far.add(new THREE.ConeGeometry(range(110, 190), range(70, 190), 5), k % 3 ? 0x1c1236 : 0x24163f, Math.cos(a) * R, 20, Math.sin(a) * R - 40, rng() * 3);
  }
  neon.box(3, 3, 3, 0xff3040, -90, 118, -560);

  // ---------- materials + static meshes ----------
  const winMap = canvasTex(256, 256, (g) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
    for (let cy = 0; cy < 8; cy++) for (let cx = 0; cx < 8; cx++) { g.fillStyle = '#1a1c2e'; g.fillRect(cx * 32 + 6, cy * 32 + 7, 20, 17); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(cx * 32, cy * 32 + 29, 32, 3); }
  }, { repeat: true });
  const winGlow = canvasTex(256, 256, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
    const r2 = rng32(77), cs = ['#ffd9a0', '#ffc878', '#ffe6bd', '#9fe8ff', '#ff9ad5'];
    for (let cy = 0; cy < 8; cy++) for (let cx = 0; cx < 8; cx++) {
      if (r2() > 0.4) continue;
      g.fillStyle = cs[Math.floor(r2() * r2() * cs.length)]; g.globalAlpha = 0.55 + r2() * 0.45;
      g.fillRect(cx * 32 + 6, cy * 32 + 7, 20, 17);
    }
    g.globalAlpha = 1;
  }, { repeat: true });
  const bldMesh = bld.build(new THREE.MeshLambertMaterial({ vertexColors: true, map: winMap, emissive: 0xffffff, emissiveMap: winGlow, emissiveIntensity: 0.95 }));
  const groundMesh = ground.build(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const neonMesh = neon.build(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  const farMesh = far.build(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  scene.add(bldMesh, groundMesh, neonMesh, farMesh);

  // roads
  const roadTex = canvasTex(128, 128, (g) => {
    g.fillStyle = '#24222e'; g.fillRect(0, 0, 128, 128);
    const r2 = rng32(5);
    for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(${r2() > 0.5 ? '255,255,255' : '0,0,0'},${r2() * 0.07})`; g.fillRect(r2() * 128, r2() * 128, 2, 2); }
    g.fillStyle = 'rgba(240,236,220,0.6)'; g.fillRect(5, 0, 2, 128); g.fillRect(121, 0, 2, 128);
    g.fillStyle = '#e8b93c'; g.fillRect(62, 8, 4, 56);
  }, { repeat: true });
  const crossTex = canvasTex(128, 128, (g) => {
    g.fillStyle = '#24222e'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(240,236,220,0.75)';
    for (let k = 0; k < 8; k++) { const a = 12 + k * 14; g.fillRect(a, 2, 7, 14); g.fillRect(a, 112, 7, 14); g.fillRect(2, a, 14, 7); g.fillRect(112, a, 14, 7); }
  });
  const roadGeos = [], crossGeos = [];
  function roadStrip(cx, cz, len, alongX) {
    const g = new THREE.PlaneGeometry(RW * 2, len); const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * len / 16);
    g.rotateX(-Math.PI / 2); if (alongX) g.rotateY(Math.PI / 2);
    g.translate(cx, 0.03, cz); roadGeos.push(g);
  }
  for (const x of XS) roadStrip(x, -40, 416, false);
  for (const z of ZS) roadStrip(z === 160 ? 76 : 0, z, z === 160 ? 648 : 496, true);
  for (const x of XS) for (const z of ZS) { const g = new THREE.PlaneGeometry(16, 16); g.rotateX(-Math.PI / 2); g.translate(x, 0.06, z); crossGeos.push(g); }
  const roadMat = (map) => new THREE.MeshLambertMaterial({ map, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const roads = new THREE.Mesh(mergeGeometries(roadGeos), roadMat(roadTex));
  const crosses = new THREE.Mesh(mergeGeometries(crossGeos), roadMat(crossTex));
  crosses.material.polygonOffsetFactor = -4; crosses.material.polygonOffsetUnits = -4;
  scene.add(roads, crosses);

  // beach (slopes into the sea)
  {
    const g = new THREE.PlaneGeometry(584, 44, 40, 4); g.rotateX(-Math.PI / 2); g.translate(0, 0, 202);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = (p.getZ(i) - 180) / 44; p.setY(i, 0.1 - t * 2.4 + Math.sin(p.getX(i) * 0.05) * 0.12 * t); }
    g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xe2bf94 })));
  }

  // neon signs
  const signMeshes = [];
  for (const s of signs) {
    const c1 = '#' + new THREE.Color(pick(NEON)).getHexString(), c2 = '#' + new THREE.Color(pick(NEON)).getHexString();
    const mat = new THREE.MeshBasicMaterial({ map: makeSignTexture(s.text, c1, c2, s.style), transparent: true, toneMapped: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.w * 160 / 512), mat);
    m.position.set(s.x, s.y, s.z); m.rotation.y = s.ry; scene.add(m); signMeshes.push(m);
  }

  // palms (instanced)
  {
    const trunk = new THREE.CylinderGeometry(0.2, 0.36, 1, 6); trunk.translate(0, 0.5, 0);
    const fr = [];
    for (let k = 0; k < 9; k++) {
      const pos = [], idx = [], N = 5, a = (k / 9) * Math.PI * 2 + (k % 2) * 0.2, droop = 1.6 + (k % 3) * 0.5;
      for (let s = 0; s <= N; s++) {
        const t = s / N, r = t * 3.8, y = Math.sin(t * 2.0) * 1.0 - t * t * droop, hw = 0.55 * (1 - t * 0.85) + 0.05;
        for (const side of [-1, 1]) { const lx = side * hw, lz = r; pos.push(lx * Math.cos(a) + lz * Math.sin(a), y, -lx * Math.sin(a) + lz * Math.cos(a)); }
        if (s < N) { const b = s * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); fr.push(g);
    }
    const fronds = mergeGeometries(fr);
    const tm = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: 0x7a5a48 }), palms.length);
    const fm = new THREE.InstancedMesh(fronds, new THREE.MeshLambertMaterial({ color: 0x23946c, side: THREE.DoubleSide }), palms.length);
    const d = new THREE.Object3D();
    palms.forEach(([x, z, h], i) => {
      d.position.set(x, 0, z); d.rotation.set(range(-0.07, 0.07), rng() * 6.28, range(-0.07, 0.07)); d.scale.set(1, h, 1); d.updateMatrix(); tm.setMatrixAt(i, d.matrix);
      d.position.set(x, h, z); d.scale.setScalar(range(0.85, 1.2)); d.updateMatrix(); fm.setMatrixAt(i, d.matrix);
    });
    tm.frustumCulled = fm.frustumCulled = false; scene.add(tm, fm);
  }

  // street lamps (instanced) with fake light pools
  {
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ - 1; j++) for (const o of [20, 60]) { const s = (i + j + o / 20) % 2 ? 1 : -1; lamps.push([XS[i] + s * 9, ZS[j] + o, s > 0 ? Math.PI : 0, 0xffd2a0]); }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX - 1; i++) for (const o of [20, 60]) {
      const s = (i + j + o / 20) % 2 ? 1 : -1, lum = j === NZ - 1;
      lamps.push([XS[i] + o, ZS[j] + s * 9, s > 0 ? Math.PI / 2 : -Math.PI / 2, lum ? (o === 20 ? 0xff5ad8 : 0x4fe8ff) : 0xffd2a0]);
    }
    for (let x = 310; x < 400; x += 30) lamps.push([x, 151.4, -Math.PI / 2, 0x4fe8ff]);
    const pole = new Batch(); pole.cyl(0.09, 0.13, 6.6, 0x2b2740, 0, 0, 0, 5); pole.box(2.0, 0.12, 0.12, 0x2b2740, 0.95, 6.5, 0);
    const pg = mergeGeometries(pole.g);
    const bulb = new THREE.BoxGeometry(0.7, 0.16, 0.36); bulb.translate(1.75, 6.42, 0);
    const poolG = new THREE.PlaneGeometry(11, 11); poolG.rotateX(-Math.PI / 2); poolG.translate(2.2, 0.2, 0);
    const poolTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.42)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    const pm = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ vertexColors: true }), lamps.length);
    const bm = new THREE.InstancedMesh(bulb, new THREE.MeshBasicMaterial({ toneMapped: false }), lamps.length);
    const lm = new THREE.InstancedMesh(poolG, new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.42 }), lamps.length);
    const d = new THREE.Object3D(), c = new THREE.Color();
    lamps.forEach(([x, z, ry, col], i) => { d.position.set(x, 0, z); d.rotation.set(0, ry, 0); d.updateMatrix(); pm.setMatrixAt(i, d.matrix); bm.setMatrixAt(i, d.matrix); lm.setMatrixAt(i, d.matrix); c.set(col); bm.setColorAt(i, c); lm.setColorAt(i, c); });
    pm.frustumCulled = bm.frustumCulled = lm.frustumCulled = false; lm.renderOrder = 2; scene.add(pm, bm, lm);
  }

  // ferris wheel on Pelican Pier
  const wheel = new THREE.Group();
  {
    const b = new Batch(), R = 17;
    b.add(new THREE.TorusGeometry(R, 0.22, 6, 40), 0xff2bd6); b.add(new THREE.TorusGeometry(R * 0.62, 0.16, 6, 32), 0x00f0ff);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; b.add(new THREE.BoxGeometry(R * 2, 0.12, 0.12), k % 2 ? 0xffe14d : 0x9d6bff, 0, 0, 0, 0, 0, a / 2); }
    const m = b.build(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); wheel.add(m);
    wheel.userData.cars = [];
    for (let k = 0; k < 12; k++) { const g = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 1.6), new THREE.MeshLambertMaterial({ color: NEON[k % 6], emissive: NEON[k % 6], emissiveIntensity: 0.35 })); wheel.add(g); wheel.userData.cars.push(g); g.userData.a = (k / 12) * Math.PI * 2; }
    wheel.position.set(-40, 21, 322); scene.add(wheel);
    const legs = new Batch(); for (const s of [-1, 1]) { legs.add(new THREE.BoxGeometry(0.5, 23, 0.5), 0xd8d0c4, -40 + s * 5, 10.5, 322, 0, 0, s * 0.24); }
    scene.add(legs.build(new THREE.MeshLambertMaterial({ vertexColors: true })));
    addCol(-47, 320.5, -33, 323.5);
  }

  // lighthouse beam
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 9, 150, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.geometry.rotateZ(Math.PI / 2); beam.geometry.translate(75, 0, 0);
  beam.position.set(LX, 33.7, LZ); scene.add(beam);

  // causeway gate boom
  const boom = new THREE.Group();
  { const b = new Batch(); for (let k = 0; k < 8; k++) b.box(0.35, 0.35, 2.1, k % 2 ? 0xf4f1ea : 0xd9414f, 0, 0, 1.05 + k * 2.1); boom.add(b.build(new THREE.MeshBasicMaterial({ vertexColors: true }))); boom.children[0].matrixAutoUpdate = true; }
  boom.position.set(297.1, 1.1, 151.4); boom.rotation.x = -1.35; scene.add(boom);
  let gateClosed = false;
  function setGate(closed) { gateClosed = closed; gateCol.on = closed; }

  // ---------- sky + ocean ----------
  const sunDir = new THREE.Vector3(-0.5, 0.075, 0.86).normalize();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sunDir: { value: sunDir }, time: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vDir; uniform vec3 sunDir; uniform float time;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      void main(){ vec3 d = normalize(vDir); float h = clamp(d.y, -0.1, 1.0);
        vec3 c0 = vec3(0.95,0.44,0.26), c1 = vec3(0.78,0.17,0.45), c2 = vec3(0.24,0.09,0.42), c3 = vec3(0.035,0.03,0.13);
        vec3 col = mix(c0, c1, smoothstep(0.0,0.10,h)); col = mix(col, c2, smoothstep(0.04,0.20,h)); col = mix(col, c3, smoothstep(0.14,0.5,h));
        float sd = dot(d, sunDir); float az = max(0.0, dot(normalize(d.xz), normalize(sunDir.xz)));
        col += vec3(1.0,0.45,0.25) * pow(az, 8.0) * (1.0 - smoothstep(0.0,0.3,h)) * 0.18;
        float disk = smoothstep(0.9915, 0.9925, sd);
        float bands = step(0.5, fract((d.y - sunDir.y) * 55.0 + 0.25)); float lower = step(d.y, sunDir.y + 0.012);
        disk *= mix(1.0, bands, lower);
        vec3 sunCol = mix(vec3(1.0,0.25,0.55), vec3(1.0,0.92,0.45), smoothstep(sunDir.y - 0.09, sunDir.y + 0.10, d.y));
        col = mix(col, sunCol, disk); col += vec3(1.0,0.4,0.5) * pow(max(sd,0.0), 60.0) * 0.18;
        vec2 sp = floor(d.xz / max(d.y, 0.05) * 90.0); float st = step(0.9965, hash(sp)) * smoothstep(0.22, 0.6, h);
        col += vec3(st) * (0.6 + 0.4 * sin(time * 2.0 + hash(sp + 3.0) * 30.0));
        gl_FragColor = vec4(col, 1.0); }`,
  }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3200, 1, 1), new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, sunDir: { value: sunDir }, camPos: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vW; uniform float time; uniform vec3 sunDir; uniform vec3 camPos;
      void main(){ vec2 p = vW.xz; float dist = length(vW - camPos);
        float w = sin(p.x*0.11 + time*1.1) * sin(p.y*0.23 - time*0.9) + 0.6*sin(p.x*0.37 - p.y*0.19 + time*1.7) + 0.35*sin(p.y*0.9 + p.x*0.05 + time*2.3);
        vec3 deep = vec3(0.035,0.03,0.14), mid = vec3(0.22,0.08,0.36), hot = vec3(1.0,0.45,0.42);
        vec3 col = mix(deep, mid, smoothstep(-1.0, 1.6, w));
        vec2 v = normalize(p - camPos.xz); float streak = pow(max(dot(v, normalize(sunDir.xz)), 0.0), 60.0);
        col += hot * streak * (0.3 + 0.7 * smoothstep(0.2, 1.4, w)) * 0.6;
        col += vec3(0.0,0.75,0.85) * smoothstep(1.25, 1.75, w) * 0.10;
        vec3 fogc = vec3(0.62,0.20,0.42); float f = 1.0 - exp(-dist * 0.0021);
        gl_FragColor = vec4(mix(col, fogc, f * 0.85), 1.0); }`,
  }));
  ocean.rotation.x = -Math.PI / 2; ocean.position.set(0, -0.55, 0); scene.add(ocean);

  // ---------- minimap ----------
  const MAP = { ox: 320, oz: 320, w: 840, h: 680 };
  function drawMap() {
    const c = document.createElement('canvas'); c.width = MAP.w; c.height = MAP.h; const g = c.getContext('2d');
    g.fillStyle = '#0d1030'; g.fillRect(0, 0, MAP.w, MAP.h);
    g.translate(MAP.ox, MAP.oz);
    g.fillStyle = '#d8b98e'; g.fillRect(-293, 168, 586, 36);
    g.fillStyle = '#2a2740'; g.fillRect(-293, -293, 586, 473);
    g.fillRect(290, 152, 114, 16);
    g.beginPath(); g.arc(POI.island.x, POI.island.z, POI.island.r, 0, 7); g.fill();
    g.fillStyle = '#8b6244'; for (const p of piers) { g.fillRect(p.x - p.w / 2, 178, p.w, p.z1 - 178); if (p.plat) g.fillRect(p.plat.x0, p.plat.z0, p.plat.x1 - p.plat.x0, p.plat.z1 - p.plat.z0); }
    for (const b of blocks) { g.fillStyle = b.type === 'park' ? '#1f6b4c' : '#3a3554'; g.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0); }
    g.fillStyle = '#5a4f80'; for (const b of mapBuildings) g.fillRect(b[0], b[1], b[2], b[3]);
    g.strokeStyle = '#ff5ad8'; g.lineWidth = 2; g.beginPath(); g.moveTo(-248, 160); g.lineTo(402, 160); g.stroke();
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
  function update(dt, cam) {
    t += dt;
    sky.position.copy(cam.position); sky.material.uniforms.time.value = t;
    ocean.material.uniforms.time.value = t; ocean.material.uniforms.camPos.value.copy(cam.position);
    ocean.position.x = cam.position.x; ocean.position.z = cam.position.z;
    wheel.rotation.z = t * 0.12;
    for (const g of wheel.userData.cars) { const a = g.userData.a; g.position.set(Math.cos(a) * 17, Math.sin(a) * 17 - 1.2, 0); g.rotation.z = -wheel.rotation.z; }
    beam.rotation.y = t * 0.55;
    const target = gateClosed ? 0 : -1.35; boom.rotation.x += (target - boom.rotation.x) * Math.min(1, dt * 4);
    if (signMeshes[3]) signMeshes[3].material.opacity = Math.sin(t * 23) > 0.92 || Math.sin(t * 3.1) > 0.97 ? 0.35 : 1;
  }

  return { resolveCircle, blocked, lineOfSight, isLand, setGate, update, drawMap, MAP, nodes, nearestNode, blocks, piers, sunDir, NEON };
}
