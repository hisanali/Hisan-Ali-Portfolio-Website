// Saat Atelier: small geometry and texture toolkit for the watch film. Units are millimetres.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------- canvas textures ---------- */
export function ctex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.userData.redraw = (fn = draw) => { const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); fn(x, w, h); t.needsUpdate = true; };
  t.userData.redraw();
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
  if (o.wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = o.aniso || 8;
  return t;
}
let _glow;
export function glowTex() {
  return _glow || (_glow = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,.5)');
    g.addColorStop(0.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }));
}
export function glow(color, size, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
}

/* ---------- geometry ---------- */
// Revolve a profile of [r, z, hard] points around the Z axis. Walk the profile with the outside
// on your right. Hard points split the normals (a crisp edge); others are smooth.
export function revolve(pts, seg = 96, o = {}) {
  const a0 = o.a0 || 0, a1 = o.a1 == null ? Math.PI * 2 : o.a1;
  const rows = [], segN = (i) => {
    const a = pts[i], b = pts[i + 1]; const nr = b[1] - a[1], nz = -(b[0] - a[0]), l = Math.hypot(nr, nz) || 1;
    return [nr / l, nz / l];
  };
  let len = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i > 0) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const pv = i > 0 ? segN(i - 1) : null, nx = i < pts.length - 1 ? segN(i) : null;
    if (!pv) rows.push({ r: p[0], z: p[1], n: nx, v: len });
    else if (!nx) rows.push({ r: p[0], z: p[1], n: pv, v: len });
    else if (p[2]) { rows.push({ r: p[0], z: p[1], n: pv, v: len, brk: 1 }); rows.push({ r: p[0], z: p[1], n: nx, v: len }); }
    else { const x = pv[0] + nx[0], y = pv[1] + nx[1], l = Math.hypot(x, y) || 1; rows.push({ r: p[0], z: p[1], n: [x / l, y / l], v: len }); }
  }
  const cols = seg + 1, P = [], N = [], U = [], I = [];
  rows.forEach((rw) => {
    for (let j = 0; j < cols; j++) {
      const t = a0 + (a1 - a0) * (j / seg), c = Math.cos(t), s = Math.sin(t);
      P.push(rw.r * c, rw.r * s, rw.z); N.push(rw.n[0] * c, rw.n[0] * s, rw.n[1]);
      U.push(j / seg, o.uvR ? rw.r : rw.v);
    }
  });
  for (let i = 0; i < rows.length - 1; i++) {
    if (rows[i].brk) continue;
    for (let j = 0; j < seg; j++) {
      const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
      I.push(a, b, d, a, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  fixWinding(g);
  return g;
}
// Make every triangle wind so its face agrees with the stored normals.
export function fixWinding(g) {
  const I = g.index.array, P = g.attributes.position.array, N = g.attributes.normal.array;
  const v = (k) => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]];
  for (let t = 0; t < I.length; t += 3) {
    const a = v(I[t]), b = v(I[t + 1]), c = v(I[t + 2]);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    const fx = uy * wz - uz * wy, fy = uz * wx - ux * wz, fz = ux * wy - uy * wx;
    const k = I[t];
    const nx = N[k * 3] + N[I[t + 1] * 3] + N[I[t + 2] * 3], ny = N[k * 3 + 1] + N[I[t + 1] * 3 + 1] + N[I[t + 2] * 3 + 1], nz = N[k * 3 + 2] + N[I[t + 1] * 3 + 2] + N[I[t + 2] * 3 + 2];
    if (fx * nx + fy * ny + fz * nz < 0) { const s = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = s; }
  }
  return g;
}

// Box with rounded edges and exact normals.
export function rbox(w, h, d, r = 0.2, k = 3) {
  r = Math.max(0.001, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, half = [w / 2, h / 2, d / 2];
  const place = (c, hf) => { const i = Math.round((c + 0.5) * n); if (i <= k) return -hf + r * (i / k); if (i >= n - k) return hf - r * ((n - i) / k); return 0; };
  for (let i = 0; i < p.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], v = [0, 0, 0];
    for (let a = 0; a < 3; a++) { v[a] = place(c[a], half[a]); const inner = half[a] - r; q[a] = clamp(v[a], -inner, inner); }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2];
    const l = Math.hypot(dx, dy, dz);
    if (l > 1e-7) { dx /= l; dy /= l; dz /= l; p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nm.setXYZ(i, dx, dy, dz); } else p.setXYZ(i, v[0], v[1], v[2]);
  }
  return g;
}

// Closed smooth outline through points (centripetal Catmull-Rom), as a THREE.Shape or Path.
export function smoothPath(pts, n = 12, PathT = THREE.Shape) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], 0)), true, 'centripetal');
  const sp = c.getSpacedPoints(pts.length * n);
  sp.pop();
  const s = new PathT();
  sp.forEach((p, i) => (i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y)));
  s.closePath();
  return s;
}
export function circlePath(x, y, r, n = 48, PathT = THREE.Path, cw = false) {
  const s = new PathT();
  for (let i = 0; i <= n; i++) { const a = (cw ? -1 : 1) * (i / n) * Math.PI * 2; const px = x + r * Math.cos(a), py = y + r * Math.sin(a); i ? s.lineTo(px, py) : s.moveTo(px, py); }
  return s;
}
// Extrude a shape along +Z from z0, with a small polished bevel. Groups: 0 = faces, 1 = sides and bevel.
export function extrude(shape, z0, depth, bevel = 0.06, curve = 18) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: curve,
  });
  g.translate(0, 0, z0 + bevel);
  return g;
}

// A watch wheel: real teeth with rounded (ogival) tips, a rim, crossings (spokes) and a hub.
export function gearShape(teeth, rp, o = {}) {
  const m = (2 * rp) / teeth, ra = rp + m * (o.add || 0.95), rd = rp - m * (o.ded || 1.25);
  const s = new THREE.Shape(), step = (Math.PI * 2) / teeth, tw = o.tw || 0.46;
  let first = true;
  const pt = (r, a) => { const x = r * Math.cos(a), y = r * Math.sin(a); if (first) { s.moveTo(x, y); first = false; } else s.lineTo(x, y); };
  for (let i = 0; i < teeth; i++) {
    const a = i * step, h = (step * tw) / 2;
    pt(rd, a - step / 2 + 0.0001);
    pt(rd, a - h * 1.08);
    // flank and rounded tip
    const k = 6;
    for (let j = 0; j <= k; j++) {
      const t = j / k, ang = a - h + (2 * h) * t;
      const bulge = Math.sin(Math.PI * t);
      const rr = lerp(rp - m * 0.1, ra, Math.pow(bulge, o.club ? 0.35 : 0.6));
      pt(j === 0 || j === k ? rp - m * 0.25 : rr, ang + (o.club ? step * 0.18 * t : 0));
    }
    pt(rd, a + h * 1.08);
  }
  s.closePath();
  const spokes = o.spokes || 0;
  if (spokes) {
    const rin = o.rim != null ? o.rim : rd - Math.max(0.35, m * 1.3), hub = o.hub || Math.max(0.6, rp * 0.18);
    const sw = o.sw || Math.max(0.18, rp * 0.07);
    for (let i = 0; i < spokes; i++) {
      const a0 = (i / spokes) * Math.PI * 2 + (o.rot || 0), a1 = ((i + 1) / spokes) * Math.PI * 2 + (o.rot || 0);
      const hole = new THREE.Path(), n = 28, pts = [];
      const g0 = sw / rin, g1 = sw / hub;
      for (let j = 0; j <= n; j++) pts.push([rin, lerp(a0 + g0, a1 - g0, j / n)]);
      for (let j = 0; j <= n; j++) pts.push([hub + sw * 0.6, lerp(a1 - g1 * 1.2, a0 + g1 * 1.2, j / n)]);
      // soften the corners
      const P = pts.map(([r, a]) => [r * Math.cos(a), r * Math.sin(a)]);
      const sp = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(p[0], p[1], 0)), true, 'centripetal').getSpacedPoints(90);
      sp.pop();
      sp.forEach((p, k) => (k ? hole.lineTo(p.x, p.y) : hole.moveTo(p.x, p.y)));
      hole.closePath();
      s.holes.push(hole);
    }
  }
  if (o.bore) s.holes.push(circlePath(0, 0, o.bore, 24));
  return s;
}

// Merge geometries into one non-indexed geometry (keeps position, normal, uv).
export function merge(list) {
  let n = 0;
  const gs = list.map((g) => (g.index ? g.toNonIndexed() : g));
  gs.forEach((g) => { n += g.attributes.position.count; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  gs.forEach((g) => {
    pos.set(g.attributes.position.array, o * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    o += g.attributes.position.count;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
export function place(g, pos = [0, 0, 0], rot = [0, 0, 0], scl = 1) {
  _e.set(rot[0], rot[1], rot[2], 'XYZ'); _q.setFromEuler(_e);
  if (typeof scl === 'number') _s.set(scl, scl, scl); else _s.set(scl[0], scl[1], scl[2]);
  return g.applyMatrix4(_m.compose(_v.set(pos[0], pos[1], pos[2]), _q, _s));
}
