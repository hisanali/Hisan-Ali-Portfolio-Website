// Tannour: plates, food and glasses, built from the shared plate data (window.TT.DISH).
// Every piece knows how to drop into place, so a plate can assemble itself.
import { THREE, clamp, lerp, rng, ctex, mottle, lathe, smooth, ribbon, merge, easeOut, blob } from '/templates/tannour-table/demo/kit.js';

export const WELL = 0.0115; // height of the plate's flat centre above the counter
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const col = (h) => new THREE.Color(h);

/* ---------- materials (cached) ---------- */
const MATS = new Map();
function mat(key, make) { if (!MATS.has(key)) MATS.set(key, make()); return MATS.get(key); }
const food = (c, o = {}) => mat('f' + c + JSON.stringify(o), () => new THREE.MeshPhysicalMaterial({
  color: col(c), roughness: o.r ?? 0.42, clearcoat: o.cc ?? 0.6, clearcoatRoughness: o.ccr ?? 0.18, sheen: o.sheen ?? 0, sheenColor: col(o.sheenC || '#ffffff'),
  vertexColors: !!o.vc, side: o.ds ? THREE.DoubleSide : THREE.FrontSide, map: o.map || null, emissive: col(o.em || '#000000'), emissiveIntensity: o.emI ?? 1,
}));

/* ---------- noise ---------- */
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), L(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v),
    L(L(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u), L(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u), v), w);
}
const fbm = (x, y, z) => vnoise(x, y, z) * 0.55 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.15;
function paint(g, f) { // vertex colours from a function of position
  const p = g.attributes.position, c = new Float32Array(p.count * 3), t = new THREE.Color();
  for (let i = 0; i < p.count; i++) { f(p.getX(i), p.getY(i), p.getZ(i), t); c[i * 3] = t.r; c[i * 3 + 1] = t.g; c[i * 3 + 2] = t.b; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
const mixC = (a, b, k, out) => out.copy(a).lerp(b, clamp(k));

/* ---------- plates ---------- */
function planarUV(g, size) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / size + 0.5, p.getZ(i) / size + 0.5); return g; }
const PLATE_PROFILE = {
  flat: [[0, 0.0045], [0.05, 0.0045], [0.064, 0.004], [0.066, -0.0008], [0.072, -0.0008], [0.075, 0.004], [0.1, 0.008], [0.128, 0.0135], [0.1385, 0.0175], [0.1405, 0.0205], [0.1385, 0.0232], [0.128, 0.021], [0.105, 0.0158], [0.088, 0.0122], [0.06, WELL], [0, WELL]],
  bowl: [[0, 0.004], [0.04, 0.004], [0.05, 0.003], [0.052, -0.0008], [0.058, -0.0008], [0.06, 0.004], [0.09, 0.012], [0.118, 0.026], [0.128, 0.034], [0.1305, 0.037], [0.1285, 0.039], [0.117, 0.031], [0.09, 0.019], [0.062, WELL + 0.0015], [0.04, WELL], [0, WELL]],
};
function plateGeo(kind) {
  const pr = PLATE_PROFILE[kind === 'bowl' ? 'bowl' : 'flat'];
  // keep the hard corners of the foot, smooth the rest
  const g = lathe(pr, 96);
  return planarUV(g, 0.3);
}
function plateTex(kind) {
  return ctex(512, 512, (x, w) => {
    const c = w / 2, R = (r) => (r / 0.15) * c;
    if (kind === 'speckle') {
      x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, w);
      mottle(x, w, w, ['rgba(214,196,168,A)', 'rgba(255,250,240,A)'], 90, 20, 70, 0.5, 11, false);
      const r = rng(4); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${70 + r() * 40},${48 + r() * 20},${30},${0.35 + r() * 0.5})`; x.beginPath(); x.arc(r() * w, r() * w, 0.5 + r() * 1.3, 0, 7); x.fill(); }
      const g = x.createRadialGradient(c, c, R(0.118), c, c, R(0.141)); g.addColorStop(0, 'rgba(92,52,30,0)'); g.addColorStop(0.45, 'rgba(92,52,30,.85)'); g.addColorStop(1, 'rgba(70,38,22,1)');
      x.fillStyle = g; x.fillRect(0, 0, w, w);
    } else if (kind === 'char') {
      x.fillStyle = '#2b2826'; x.fillRect(0, 0, w, w);
      mottle(x, w, w, ['rgba(70,64,58,A)', 'rgba(20,18,17,A)'], 120, 14, 60, 0.6, 21, false);
      const r = rng(9); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(200,180,150,${0.08 + r() * 0.2})`; x.beginPath(); x.arc(r() * w, r() * w, 0.4 + r() * 1, 0, 7); x.fill(); }
      const g = x.createRadialGradient(c, c, R(0.128), c, c, R(0.142)); g.addColorStop(0, 'rgba(150,100,70,0)'); g.addColorStop(0.6, 'rgba(150,100,70,.7)'); g.addColorStop(1, 'rgba(176,126,88,1)');
      x.fillStyle = g; x.fillRect(0, 0, w, w);
    } else {
      const g = x.createRadialGradient(c, c, 0, c, c, R(0.13)); g.addColorStop(0, '#3f6e62'); g.addColorStop(0.45, '#6f9d8d'); g.addColorStop(0.9, '#a9c8b8'); g.addColorStop(1, '#cfe0d4');
      x.fillStyle = g; x.fillRect(0, 0, w, w);
      mottle(x, w, w, ['rgba(40,80,70,A)', 'rgba(220,235,226,A)'], 70, 10, 50, 0.25, 31, false);
    }
  });
}
const PLATES = {};
export function plate(kind) {
  if (PLATES[kind]) return PLATES[kind];
  const m = new THREE.MeshPhysicalMaterial({ map: plateTex(kind), roughness: kind === 'char' ? 0.55 : 0.3, clearcoat: kind === 'char' ? 0.35 : 0.9, clearcoatRoughness: 0.12 });
  const mesh = new THREE.Mesh(plateGeo(kind), m); mesh.receiveShadow = true;
  const g = new THREE.Group(); g.add(mesh);
  const sh = blob(0.36, 0.36, 0.55); sh.position.y = 0.0012; g.add(sh);
  return (PLATES[kind] = g);
}

/* ---------- pieces ---------- */
const sphere = (r = 1, a = 32, b = 20) => new THREE.SphereGeometry(r, a, b);
function leafGeo(len, wid, kind) {
  const s = new THREE.Shape();
  if (kind === 'petal') { s.moveTo(0, 0); s.bezierCurveTo(wid * 0.9, len * 0.15, wid * 0.8, len * 0.95, 0, len); s.bezierCurveTo(-wid * 0.8, len * 0.95, -wid * 0.9, len * 0.15, 0, 0); }
  else { s.moveTo(0, 0); s.bezierCurveTo(wid * 0.7, len * 0.25, wid * 0.55, len * 0.75, 0, len); s.bezierCurveTo(-wid * 0.55, len * 0.75, -wid * 0.7, len * 0.25, 0, 0); }
  const g = new THREE.ShapeGeometry(s, 10); g.rotateX(-Math.PI / 2); g.translate(0, 0, len / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, (x * x) * (kind === 'petal' ? 6 : 9) + Math.sin((z / len) * Math.PI) * len * 0.12); }
  g.computeVertexNormals();
  const c = col(kind === 'petal' ? '#ffffff' : '#ffffff'), cc = new THREE.Color();
  return paint(g, (x, y, z, t) => { const v = Math.abs(x) < wid * 0.06 ? 0.82 : 1; t.copy(c).multiplyScalar(v * (0.86 + 0.14 * (z / len + 0.5))); });
}
function crumbs(n, r, s, seed, snow) {
  const R = rng(seed), list = [];
  for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2, d = Math.sqrt(R()) * r, sz = s * (0.6 + R() * 0.8);
    const g = snow ? sphere(1, 7, 5) : new THREE.IcosahedronGeometry(1, 0);
    g.scale(sz * (0.8 + R() * 0.5), sz * (snow ? 0.6 : 0.7 + R() * 0.4), sz * (0.8 + R() * 0.5));
    g.rotateY(R() * 6); g.rotateX(R() * 0.6);
    g.translate(Math.cos(a) * d, sz * 0.4, Math.sin(a) * d); g.userData = { x: Math.cos(a) * d, z: Math.sin(a) * d };
    list.push(g);
  }
  return list;
}

// footprints let garnish sit on top of the bigger pieces instead of floating or sinking
function footprints(parts) {
  const fp = [];
  parts.forEach((q) => {
    const c = Math.cos(q.rot || 0), s = Math.sin(q.rot || 0);
    switch (q.t) {
      case 'bread': fp.push({ k: 'c', x: q.x, z: q.z, R: q.r, h: 0.0105 }); break;
      case 'pool': fp.push({ k: 'c', x: q.x, z: q.z, R: Math.min(q.rx, q.rz), h: 0.0014 }); break;
      case 'slice': fp.push({ k: 'c', x: q.x, z: q.z, R: q.w * 0.55, h: 0.0075 + (q.lift || 0) * 0.0028 }); break;
      case 'prawn': fp.push({ k: 'c', x: q.x, z: q.z, R: 0.026, h: 0.011 }); break;
      case 'carrot': fp.push({ k: 'seg', x0: q.x - c * q.l / 2, z0: q.z + s * q.l / 2, x1: q.x + c * q.l / 2, z1: q.z - s * q.l / 2, R: q.r, h: q.r * 1.85 }); break;
      case 'lamb': fp.push({ k: 'c', x: q.x, z: q.z, R: q.d * 0.55, h: q.h }); break;
      case 'cauli': fp.push({ k: 'c', x: q.x, z: q.z, R: 0.034, h: 0.036 }); break;
      case 'aub': fp.push({ k: 'c', x: q.x, z: q.z, R: 0.028, h: 0.021 }); break;
      case 'halwa': fp.push({ k: 'c', x: q.x, z: q.z, R: q.r, h: q.h }); break;
      default:
    }
  });
  return (x, z) => {
    let h = 0;
    fp.forEach((f) => {
      let d;
      if (f.k === 'seg') { const vx = f.x1 - f.x0, vz = f.z1 - f.z0, t = clamp(((x - f.x0) * vx + (z - f.z0) * vz) / (vx * vx + vz * vz)); d = Math.hypot(x - f.x0 - vx * t, z - f.z0 - vz * t); } else d = Math.hypot(x - f.x, z - f.z);
      if (d < f.R) h = Math.max(h, f.h * Math.sqrt(1 - (d / f.R) ** 2) * (f.k === 'seg' ? 1 : 0.92) + (f.k === 'c' && f.h > 0.02 ? f.h * 0.06 : 0));
    });
    return h;
  };
}

const ORDER = { pool: 0, swirl: 1, bread: 2, slice: 2, prawn: 2, carrot: 2, lamb: 2, cauli: 2, aub: 2, tom: 2, halwa: 2, date: 2, cup: 2, quen: 3, crisp: 3, dot: 4, ring: 4, seed: 5, crumb: 5, petal: 6, leaf: 6 };

function piece(q, hAt, seed) {
  const R = rng(seed), y0 = WELL;
  let geo, m, pos = V3(q.x || 0, y0, q.z || 0), rotY = -(q.rot || 0), kind = 'drop', extra = null;
  switch (q.t) {
    case 'swirl': {
      const pts = [];
      for (let i = 0; i <= 40; i++) { const u = i / 40, a = lerp(q.a0, q.a1, u), r = lerp(q.r0, q.r1, u); pts.push(V3(q.cx + Math.cos(a) * r, 0, q.cz + Math.sin(a) * r)); }
      geo = ribbon(pts, (u) => (q.w / 2) * Math.pow(Math.sin(Math.PI * clamp(u * 0.92 + 0.04)), 0.45) * (0.75 + 0.25 * Math.sin(u * 9)), { flat: 0.42, seg: 120, radial: 10 });
      m = food(q.c, { r: 0.18, cc: 1, ccr: 0.06 }); pos = V3(0, y0 + 0.0002, 0); rotY = 0; kind = 'draw'; break;
    }
    case 'dot': geo = sphere(q.r, 20, 12); geo.scale(1, 0.55, 1); m = food(q.c, { r: 0.15, cc: 1, ccr: 0.05 }); pos.y = y0 + hAt(q.x, q.z) * 0.9; break;
    case 'pool': geo = sphere(1, 48, 16); geo.scale(q.rx, 0.0024, q.rz); m = food(q.c, { r: 0.12, cc: q.gloss ?? 1, ccr: 0.05 }); m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; pos.y = y0 - 0.0009; break;
    case 'quen': {
      geo = sphere(1, 36, 20); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * q.l / 2, (y > 0 ? y : y * 0.35) * q.h, z * q.w / 2 * (1 - 0.18 * Math.abs(x)) + y * x * q.w * 0.06); }
      geo.computeVertexNormals(); m = food(q.c, { r: 0.35, cc: q.gloss ?? 0.4, ccr: 0.3, sheen: 0.4 }); pos.y = y0 + hAt(q.x, q.z) - 0.001; break;
    }
    case 'leaf': case 'petal': {
      const L = (q.t === 'leaf' ? 0.017 : 0.014) * (q.s || 1);
      geo = leafGeo(L, L * (q.t === 'leaf' ? 0.5 : 0.62), q.t);
      m = food(q.c, { r: 0.45, cc: 0.3, ds: true, vc: true, sheen: 0.3, sheenC: '#e8ffd8' });
      pos.y = y0 + hAt(q.x, q.z) + 0.0012; extra = { tilt: (R() - 0.5) * 0.4 }; break;
    }
    case 'ring': geo = new THREE.TorusGeometry(q.r, q.r * 0.3, 10, 28); geo.rotateX(Math.PI / 2); geo.scale(1, 0.7, 1); m = food(q.c, { r: 0.3, cc: 0.8 }); pos.y = y0 + hAt(q.x, q.z) + q.r * 0.18; break;
    case 'crumb': {
      const list = crumbs(q.n, q.r, q.s, seed, q.snow);
      list.forEach((g) => { const h = q.top != null ? q.top : hAt(q.x + g.userData.x, q.z + g.userData.z); g.translate(0, h - q.s * 0.15, 0); });
      geo = merge(list); m = food(q.c, { r: q.snow ? 0.6 : 0.5, cc: q.snow ? 0 : 0.2, sheen: q.snow ? 0.6 : 0 }); rotY = 0; break;
    }
    case 'seed': {
      const list = []; const Rr = rng(seed + 3);
      for (let i = 0; i < q.n; i++) {
        const a = Rr() * 6.28, d = Math.sqrt(Rr()) * q.r, g = sphere(0.0034, 12, 8); g.scale(1, 0.8, 1.3); g.rotateY(Rr() * 6);
        const x = Math.cos(a) * d, z = Math.sin(a) * d; g.translate(x, 0.0024 + hAt(q.x + x, q.z + z), z); list.push(g);
      }
      geo = merge(list); m = food(q.c, { r: 0.08, cc: 1, ccr: 0.02, em: '#3a0006' }); rotY = 0; break;
    }
    case 'bread': {
      const r = q.r, prof = smooth([[0, 0.0005], [r * 0.6, 0.0004], [r * 0.97, 0.0018], [r, 0.0055], [r * 0.95, 0.0102], [r * 0.82, 0.0096], [r * 0.45, 0.0084], [0, 0.0086]], 30);
      geo = lathe(prof, 72); geo = geo.toNonIndexed();
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > 0.004) { const n = fbm(x * 90, 0, z * 90); p.setY(i, y + Math.pow(n, 2.2) * 0.006); } }
      geo.computeVertexNormals();
      const a = col('#e7b468'), b = col('#b46a2c'), ch = col('#3a1d0e');
      paint(geo, (x, y, z, t) => { const n = fbm(x * 70 + 3, 1, z * 70), bl = fbm(x * 160, 4, z * 160); mixC(a, b, n * 1.3 - 0.2 + (y > 0.011 ? 0.4 : 0), t); if (bl > 0.66 && y > 0.008) t.lerp(ch, clamp((bl - 0.66) * 6)); });
      m = food('#ffffff', { vc: true, r: 0.62, cc: 0.15, sheen: 0.5, sheenC: '#ffd9a0' }); pos.y = y0 - 0.0004;
      // za'atar specks on top
      const R2 = rng(77), list = [];
      for (let i = 0; i < 60; i++) { const a2 = R2() * 6.28, d = Math.sqrt(R2()) * r * 0.78, g = new THREE.IcosahedronGeometry(0.0011 + R2() * 0.0007, 0); const x = Math.cos(a2) * d, z = Math.sin(a2) * d; g.translate(x, 0.0098 + Math.pow(fbm(x * 90, 0, z * 90), 2.2) * 0.006, z); list.push(g); }
      extra = { add: new THREE.Mesh(merge(list), food('#55602a', { r: 0.6, cc: 0 })) }; break;
    }
    case 'slice': {
      geo = (new THREE.BoxGeometry(1, 1, 1, 24, 2, 8)); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), v = p.getY(i), w = p.getZ(i);
        const zz = w * q.w, xx = u * q.l, top = 0.0068 * (1 - Math.pow(Math.abs(u * 2), 6)) * (1 - Math.pow(Math.abs(w * 2), 4));
        const yy = v > 0 ? top : 0, bend = 0.0035 * Math.cos(u * Math.PI);
        // round the plan into a leaf-like slice
        const k = Math.sqrt(Math.max(0.02, 1 - Math.pow(u * 2, 4)));
        p.setXYZ(i, xx, yy + bend + (q.lift || 0) * 0.0026, zz * k);
      }
      geo.computeVertexNormals();
      const wht = col('#f8e6da'), pnk = col('#e9a08e'), skin = col('#8a96a0');
      paint(geo, (x, y, z, t) => { const e = z / q.w + 0.5; mixC(wht, pnk, Math.pow(1 - e, 2) * 1.2, t); if (e > 0.88) t.lerp(skin, 0.7); });
      m = food('#ffffff', { vc: true, r: 0.25, cc: 1, ccr: 0.08, sheen: 0.5, sheenC: '#ffe6e0' }); pos.y = y0 - 0.0012; extra = { tilt: 0.05 * ((q.lift || 0) - 1.5) }; break;
    }
    case 'carrot': {
      const L = q.l, r = q.r, prof = [];
      for (let i = 0; i <= 26; i++) { const u = i / 26, rr = r * (u < 0.08 ? Math.sqrt(u / 0.08) * 0.92 : Math.pow(1 - (u - 0.08) / 0.92, 0.75) * (1 - 0.05 * Math.sin(u * 30))); prof.push([Math.max(0.0002, rr), u * L]); }
      prof[0][0] = 0; prof[prof.length - 1][0] = 0;
      geo = lathe(prof, 28); geo.translate(0, -L / 2, 0); geo.rotateZ(-Math.PI / 2);
      const o = col('#e3601a'), dk = col('#9a2f08'), ch = col('#2a1206');
      paint(geo, (x, y, z, t) => { const ang = Math.atan2(z, y), st = vnoise(ang * 3, x * 60, 0); mixC(o, dk, st * 0.9 + (y > r * 0.4 ? 0.25 : 0), t); const c2 = fbm(x * 120, ang * 2, 5); if (y > 0 && c2 > 0.6) t.lerp(ch, clamp((c2 - 0.6) * 5)); });
      m = food('#ffffff', { vc: true, r: 0.3, cc: 1, ccr: 0.1 }); pos.y = y0 + r * 0.82;
      const top = new THREE.CylinderGeometry(r * 0.25, r * 0.32, 0.008, 10); top.rotateZ(Math.PI / 2); top.translate(-L / 2 - 0.002, 0, 0);
      extra = { add: new THREE.Mesh(top, food('#4f7a2a', { r: 0.5, cc: 0.2 })) }; break;
    }
    case 'prawn': {
      const s = q.s || 1, pts = [];
      for (let i = 0; i <= 24; i++) { const a = lerp(-0.3, 3.75, i / 24), rr = 0.017 * s * (1 - 0.18 * i / 24); pts.push(V3(Math.cos(a) * rr, 0, Math.sin(a) * rr)); }
      geo = ribbon(pts, (u) => 0.0082 * s * (1 - 0.62 * u) * (1 + 0.07 * Math.cos(u * Math.PI * 12)) * Math.pow(clamp(u * 12), 0.4), { flat: 0.8, seg: 80, radial: 14 });
      const w = col('#fbe3cf'), o = col('#ef6a2c'), r2 = col('#c8361a'), ch = col('#3b1a0c');
      paint(geo, (x, y, z, t) => { const ang = Math.atan2(z, x), st = 0.5 + 0.5 * Math.cos(ang * 7.5); mixC(w, o, 0.35 + st * 0.65, t); if (y > 0.003) t.lerp(r2, 0.35); const c2 = fbm(x * 200, y * 200, z * 200); if (c2 > 0.66 && y > 0.002) t.lerp(ch, clamp((c2 - 0.66) * 4)); });
      m = food('#ffffff', { vc: true, r: 0.22, cc: 1, ccr: 0.06 }); pos.y = y0 + 0.0042 * s;
      const tail = leafGeo(0.014 * s, 0.012 * s, 'petal'); tail.rotateY(-Math.PI / 2 - 0.4); const a = 3.75, rr = 0.017 * s * 0.82;
      tail.translate(Math.cos(a) * rr, -0.002, Math.sin(a) * rr);
      extra = { add: new THREE.Mesh(tail, food('#d9441c', { vc: true, r: 0.3, cc: 0.8, ds: true })) }; break;
    }
    case 'lamb': {
      geo = (new THREE.BoxGeometry(1, 1, 1, 20, 8, 14)).toNonIndexed(); const p = geo.attributes.position;
      const W = q.w, D = q.d, H = q.h, rr = 0.011;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i) * W, y = (p.getY(i) + 0.5) * H, z = p.getZ(i) * D;
        // soften: pull corners in, dome the top, add a pulled-meat texture
        const fx = Math.abs(x) / (W / 2), fz = Math.abs(z) / (D / 2), edge = Math.max(fx, fz);
        const round = Math.pow(clamp((edge - 0.65) / 0.35), 2);
        y = y * (1 - 0.22 * round) * (1 + 0.08 * (1 - fx * fx));
        x *= 1 - 0.06 * Math.pow(clamp(y / H), 3); z *= 1 - 0.08 * Math.pow(clamp(y / H), 3);
        const n = fbm(x * 140, y * 60, z * 140); y += (y > H * 0.6 ? (n - 0.5) * 0.004 : 0); x += (n - 0.5) * 0.0018 * (1 - fx < 0.1 ? 1 : 0.3);
        p.setXYZ(i, x, y, z);
      }
      geo.computeVertexNormals(); void rr;
      const bark = col('#4a1a08'), glz = col('#7a2e0e'), meat = col('#9a5a3a'), pink = col('#b8705a');
      paint(geo, (x, y, z, t) => { const n = fbm(x * 220, y * 90, z * 220); if (y > H * 0.72) mixC(bark, glz, n * 1.4 - 0.2, t); else { mixC(meat, pink, n, t); t.lerp(bark, clamp((y / H - 0.5) * 2) * 0.5); } });
      m = food('#ffffff', { vc: true, r: 0.36, cc: 0.9, ccr: 0.15 }); pos.y = y0 - 0.001; break;
    }
    case 'crisp': {
      const s = new THREE.Shape(), Rn = rng(seed + 9);
      for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI * 2, r = q.r * (0.82 + Rn() * 0.18); if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      geo = new THREE.ExtrudeGeometry(s, { depth: 0.0016, bevelEnabled: true, bevelSize: 0.0006, bevelThickness: 0.0006, bevelSegments: 2, curveSegments: 4 });
      const gd = col('#f0b648'), dk = col('#b0641a');
      paint(geo, (x, y, z, t) => mixC(gd, dk, fbm(x * 260, y * 260, z * 260) * 1.1 - 0.15, t));
      geo.rotateX(-1.05); m = food('#ffffff', { vc: true, r: 0.5, cc: 0.3 }); pos.y = y0 + q.r * 0.8; break;
    }
    case 'cauli': {
      const list = [], Rn = rng(seed + 5), cream = col('#f1e3c4'), brown = col('#b06a28'), char = col('#3c2010');
      for (let i = 0; i < 46; i++) {
        const a = Rn() * 6.28, e = Math.acos(1 - Rn() * 0.95), rr = 0.024;
        const x = Math.sin(e) * Math.cos(a) * rr, z = Math.sin(e) * Math.sin(a) * rr, y = Math.cos(e) * rr * 0.95 + 0.006;
        const g = sphere(0.0075 + Rn() * 0.004, 14, 10); g.translate(x, y, z);
        const k = Math.cos(e);
        paint(g, (px, py, pz, t) => { const n = fbm(px * 300, py * 300, pz * 300); mixC(cream, brown, k * 1.1 + n * 0.6 - 0.45, t); if (n > 0.62 && k > 0.5) t.lerp(char, clamp((n - 0.62) * 5)); });
        list.push(g);
      }
      const st = new THREE.CylinderGeometry(0.012, 0.016, 0.012, 16); st.translate(0, 0.004, 0); paint(st, (x, y, z, t) => t.copy(cream)); list.push(st);
      geo = merge(list); m = food('#ffffff', { vc: true, r: 0.45, cc: 0.6, ccr: 0.2 }); pos.y = y0 - 0.002; break;
    }
    case 'aub': {
      geo = sphere(1, 40, 20, 0); const p = geo.attributes.position; // keep the lower half, flatten the cut
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) p.setY(i, 0); }
      geo.scale(0.05, 0.022, 0.027); geo.computeVertexNormals();
      const skin = col('#2c0f26'), sk2 = col('#4a1a3c'), flesh = col('#c88a4a'), char = col('#3a1a0c');
      paint(geo, (x, y, z, t) => { if (y > -0.0004) { const sc = Math.min(Math.abs(Math.sin((x + z) * 360)), Math.abs(Math.sin((x - z) * 360))); mixC(flesh, char, fbm(x * 200, 0, z * 200) * 1.2 - 0.3, t); if (sc < 0.12) t.lerp(char, 0.6); } else mixC(skin, sk2, fbm(x * 90, y * 90, z * 90), t); });
      m = food('#ffffff', { vc: true, r: 0.3, cc: 1, ccr: 0.12 }); pos.y = y0 + 0.0195;
      const cap = new THREE.ConeGeometry(0.009, 0.014, 6); cap.rotateZ(Math.PI / 2); cap.translate(-0.054, -0.006, 0);
      extra = { add: new THREE.Mesh(cap, food('#556b2a', { r: 0.6, cc: 0.2 })) }; break;
    }
    case 'tom': {
      const r = q.s / 2, w = 1.3;
      const skin = new THREE.SphereGeometry(r, 18, 14, -w / 2, w, 0, Math.PI);
      const c1 = new THREE.CircleGeometry(r, 18, -Math.PI / 2, Math.PI), c2 = c1.clone();
      c1.rotateY(Math.PI - w / 2); c2.rotateY(Math.PI + w / 2);
      // a sphere wedge: skin plus two cut faces
      const base = col(q.c), lite = base.clone().lerp(col('#ffe0b0'), 0.35), seedC = col('#f4e2a0');
      paint(skin, (x, y, z, t) => t.copy(base).multiplyScalar(0.9 + 0.1 * fbm(x * 200, y * 200, z * 200)));
      const cut = (g) => paint(g, (x, y, z, t) => { const d = Math.hypot(x, y, z) / r, rad = Math.atan2(y, Math.hypot(x, z)); t.copy(d > 0.82 ? base : lite); if (d > 0.35 && d < 0.75 && Math.sin(rad * 9) > 0.55) t.lerp(seedC, 0.7); });
      cut(c1); cut(c2);
      geo = merge([skin, c1, c2]); geo.rotateZ(Math.PI / 2); geo.rotateX(0.5);
      m = food('#ffffff', { vc: true, r: 0.18, cc: 1, ccr: 0.04, ds: true }); pos.y = y0 + r * 0.55; break;
    }
    case 'halwa': {
      const prof = smooth([[0, 0], [q.r * 0.96, 0], [q.r, q.h * 0.12], [q.r * 1.02, q.h * 0.7], [q.r * 0.93, q.h * 0.98], [q.r * 0.6, q.h * 1.03], [0, q.h * 1.04]], 30);
      geo = lathe(prof, 64);
      m = food(q.c, { r: 0.12, cc: 1, ccr: 0.03, em: '#3a0c02', sheen: 0.3, sheenC: '#ff9a40' }); pos.y = y0 - 0.0008; break;
    }
    case 'date': {
      const s = q.s || 1; geo = sphere(1, 36, 22); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const wr = 1 + 0.05 * (fbm(x * 3, y * 9, z * 9) - 0.5) + 0.025 * Math.sin(Math.atan2(y, z) * 9 + x * 4); p.setXYZ(i, x * 0.017 * s * wr, y * 0.0085 * s * wr, z * 0.0085 * s * wr); }
      geo.computeVertexNormals();
      const a = col('#5a2410'), b = col('#2c0f06');
      paint(geo, (x, y, z, t) => mixC(a, b, fbm(x * 300, y * 300, z * 300) * 1.2 - 0.2 + (y < 0 ? 0.3 : 0), t));
      m = food('#ffffff', { vc: true, r: 0.24, cc: 1, ccr: 0.12 }); pos.y = y0 + 0.0072 * s;
      const f = sphere(1, 20, 12); f.scale(0.0115 * s, 0.0042 * s, 0.0036 * s); f.translate(0, 0.0072 * s, 0);
      extra = { add: new THREE.Mesh(f, food(q.fill || '#efe2c4', { r: 0.4, cc: 0.5 })) }; break;
    }
    case 'cup': {
      const prof = [[0, 0], [0.016, 0], [0.0175, 0.002], [0.023, 0.016], [0.0272, 0.031], [0.0279, 0.0325], [0.0262, 0.0322], [0.0216, 0.016], [0.016, 0.0036], [0, 0.0034]];
      geo = lathe(prof, 56); m = mat('porcelain', () => new THREE.MeshPhysicalMaterial({ color: col('#f6f1e8'), roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 }));
      pos.y = y0 - 0.0006; rotY = 0;
      const brew = lathe([[0, 0.0034], [0.0163, 0.0036], [0.0226, 0.0175], [0.0236, 0.0225], [0, 0.0225]], 48);
      const rim = new THREE.TorusGeometry(0.0276, 0.0007, 6, 64); rim.rotateX(Math.PI / 2); rim.translate(0, 0.0322, 0);
      const g2 = new THREE.Group(); g2.add(new THREE.Mesh(brew, food('#9a6428', { r: 0.08, cc: 1, ccr: 0.02 }))); g2.add(new THREE.Mesh(rim, mat('brassFine', () => new THREE.MeshStandardMaterial({ color: col('#d9b06a'), metalness: 0.7, roughness: 0.32 }))));
      extra = { add: g2 }; break;
    }
    default: return null;
  }
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = false; mesh.receiveShadow = false;
  const obj = new THREE.Group(); obj.add(mesh);
  if (extra && extra.add) obj.add(extra.add);
  if (extra && extra.tilt) mesh.rotation.x = extra.tilt;
  obj.position.copy(pos); obj.rotation.y = rotY;
  if (kind === 'draw') { geo.setDrawRange(0, 0); }
  return { obj, mesh, kind, base: pos.clone(), rotY, ord: ORDER[q.t] ?? 3, t: q.t };
}

/* ---------- a whole plate ---------- */
export function buildDish(key) {
  const D = window.TT.DISH[key];
  const group = new THREE.Group(), food = new THREE.Group();
  group.add(plate(D.plate).clone()); group.add(food);
  const hAt = footprints(D.parts);
  const parts = D.parts.map((q, i) => piece(q, hAt, 100 + i * 7)).filter(Boolean);
  // assemble in a natural order: sauce, the main piece, then the garnish
  parts.sort((a, b) => a.ord - b.ord);
  parts.forEach((p, i) => { p.i = i; food.add(p.obj); });
  const N = parts.length;
  let lastA = -1;
  function setA(A) {
    if (Math.abs(A - lastA) < 1e-5) return false; lastA = A;
    parts.forEach((p) => {
      const d = (p.i / Math.max(1, N - 1)) * 0.62, t = clamp((A - d) / 0.38);
      if (p.kind === 'draw') {
        const g = p.mesh.geometry, segs = Math.round(easeOut(t) * g.userData.seg);
        g.setDrawRange(0, segs * g.userData.perSeg); p.obj.visible = segs > 0;
        if (p.obj.children[1]) p.obj.children[1].visible = segs > 0; return;
      }
      p.obj.visible = t > 0;
      const e = easeOut(t), fall = p.t === 'leaf' || p.t === 'petal' ? 0.11 : 0.075;
      p.obj.position.set(p.base.x, p.base.y + (1 - e) * fall, p.base.z);
      p.obj.rotation.y = p.rotY + (1 - e) * (p.t === 'leaf' || p.t === 'petal' ? 2.4 : 0.6);
      const s = t <= 0 ? 0.0001 : 0.6 + 0.4 * e + Math.sin(t * Math.PI) * 0.06;
      p.obj.scale.setScalar(s);
    });
    return true;
  }
  setA(1);
  function dispose() { parts.forEach((p) => p.obj.traverse((o) => { if (o.geometry && o !== null) o.geometry.dispose(); })); }
  return { group, setA, dispose, key };
}

/* ---------- pairing glass ---------- */
const glassMat = () => mat('glass', () => new THREE.MeshPhysicalMaterial({ color: col('#ffffff'), roughness: 0.02, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 2.6, clearcoat: 1, clearcoatRoughness: 0.02, specularIntensity: 1, side: THREE.DoubleSide }));
const GLASS = {
  water: { out: [[0, 0], [0.03, 0], [0.0315, 0.004], [0.034, 0.088], [0.0348, 0.0905]], inner: (h) => [[0, 0.0062], [0.0285, 0.0064], [0.0308, 0.012], [0.0318 + h * 0.002, h]], fill: 0.062 },
  tumbler: { out: [[0, 0], [0.028, 0], [0.0295, 0.004], [0.0305, 0.03], [0.034, 0.096], [0.0348, 0.0985]], inner: (h) => [[0, 0.007], [0.0265, 0.0072], [0.0282, 0.012], [0.029 + (h - 0.03) * 0.055, h]], fill: 0.07 },
  tea: { out: [[0, 0], [0.019, 0], [0.0198, 0.004], [0.0172, 0.032], [0.0205, 0.068], [0.0232, 0.08], [0.0238, 0.082]], inner: (h) => [[0, 0.005], [0.0172, 0.0052], [0.0158, 0.03], [0.0158 + (h - 0.03) * 0.09, h]], fill: 0.066, saucer: true },
  coupe: { out: [[0, 0], [0.032, 0], [0.033, 0.0025], [0.006, 0.006], [0.0042, 0.012], [0.0042, 0.085], [0.012, 0.094], [0.036, 0.106], [0.05, 0.124], [0.0508, 0.126]], inner: (h) => [[0, 0.096], [0.012, 0.0965], [0.034, 0.107], [0.034 + (h - 0.107) * 0.75, h]], fill: 0.118 },
};
export function buildGlass(kind, colour) {
  const G = GLASS[kind], g = new THREE.Group();
  // the outer surface is drawn as one closed shell: outside up to the rim and back down the inside
  const out = G.out, rim = out[out.length - 1], back = [];
  const innerTop = G.inner(rim[1] - 0.0012);
  for (let i = innerTop.length - 1; i >= 0; i--) back.push(innerTop[i]);
  const shell = lathe(out.concat([[rim[0] - 0.0016, rim[1]]], back.map((q) => [q[0], q[1]])), 64);
  const glass = new THREE.Mesh(shell, glassMat()); glass.renderOrder = 6;
  const lq = G.inner(G.fill).map((q) => [Math.max(0, q[0] - 0.0012), q[1] + 0.0004]);
  lq.push([0, G.fill]);
  const water = kind === 'water', liquidM = new THREE.MeshPhysicalMaterial({ color: col(colour), roughness: water ? 0.02 : 0.06, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: water ? 0.16 : 0.9, emissive: col(colour).multiplyScalar(water ? 0 : 0.12), depthWrite: !water, envMapIntensity: water ? 2 : 1 });
  const liquid = new THREE.Mesh(lathe(lq, 48), liquidM); liquid.renderOrder = 4;
  g.add(liquid, glass);
  const sh = blob(0.085, 0.085, 0.32); sh.position.y = 0.0012; g.add(sh);
  if (G.saucer) {
    const s = new THREE.Mesh(lathe([[0, 0.0005], [0.04, 0.0005], [0.047, 0.004], [0.048, 0.0055], [0.044, 0.0035], [0, 0.0028]], 56), mat('brassFine', () => new THREE.MeshStandardMaterial({ color: col('#d9b06a'), metalness: 0.7, roughness: 0.32 })));
    g.add(s); [glass, liquid].forEach((o) => { o.position.y = 0.0028; });
  }
  g.userData.liquid = liquidM;
  return g;
}
