// Tannour: small geometry and texture toolkit shared by the room, the kitchen and the plates.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeBack = (t) => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------- canvas textures ---------- */
export function ctex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
  t.anisotropy = o.aniso || 8;
  return t;
}
// soft speckle and mottling, drawn as many faint blobs (tileable when wrap = true)
export function mottle(x, w, h, cols, n, rmin, rmax, a, seed, wrap = true) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const px = r() * w, py = r() * h, rr = rmin + r() * (rmax - rmin), c = cols[(r() * cols.length) | 0];
    const draw = (ox, oy) => {
      const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, rr);
      g.addColorStop(0, c.replace('A', (a * (0.4 + r() * 0.6)).toFixed(3))); g.addColorStop(1, c.replace('A', '0'));
      x.fillStyle = g; x.fillRect(px + ox - rr, py + oy - rr, rr * 2, rr * 2);
    };
    draw(0, 0);
    if (wrap) { if (px < rr) draw(w, 0); if (px > w - rr) draw(-w, 0); if (py < rr) draw(0, h); if (py > h - rr) draw(0, -h); }
  }
}
let _glow;
export function glowTex() {
  return _glow || (_glow = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.15, 'rgba(255,255,255,.6)');
    g.addColorStop(0.42, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }));
}
export function glow(color, size, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const s = new THREE.Sprite(m); s.scale.set(size, size, 1); s.userData.base = opacity; s.renderOrder = 5;
  return s;
}
let _blob;
export function blobTex() {
  return _blob || (_blob = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(0.45, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }, { srgb: false }));
}
// A soft dark contact shadow lying on a surface (a few mm above it, never flush).
export function blob(w, d, opacity = 0.6) {
  const m = new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 1; return mesh;
}
// An additive pool of light on a surface.
export function pool(w, d, color, opacity = 0.5) {
  const m = new THREE.MeshBasicMaterial({ map: glowTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 2; return mesh;
}

/* ---------- geometry ---------- */
// Box with rounded edges and corners, exact normals.
export function rbox(w, h, d, r = 0.02, k = 3, uvs = 1) {
  r = Math.max(0.0005, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, uv = g.attributes.uv, half = [w / 2, h / 2, d / 2];
  const place = (c, hf) => { const i = Math.round((c + 0.5) * n); if (i <= k) return -hf + r * (i / k); if (i >= n - k) return hf - r * ((n - i) / k); return 0; };
  for (let i = 0; i < p.count; i++) {
    const on = [nm.getX(i), nm.getY(i), nm.getZ(i)], c = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], v = [0, 0, 0];
    for (let a = 0; a < 3; a++) { v[a] = place(c[a], half[a]); const inner = half[a] - r; q[a] = clamp(v[a], -inner, inner); }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2];
    const l = Math.hypot(dx, dy, dz);
    if (l > 1e-7) { dx /= l; dy /= l; dz /= l; p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nm.setXYZ(i, dx, dy, dz); } else p.setXYZ(i, v[0], v[1], v[2]);
    // metric UVs from the final position (the grid is bunched into the corners, so grid UVs would stretch)
    const X = p.getX(i) + w / 2, Y = p.getY(i) + h / 2, Z = p.getZ(i) + d / 2;
    if (Math.abs(on[0]) > 0.5) uv.setXY(i, (on[0] > 0 ? d - Z : Z) * uvs, Y * uvs);
    else if (Math.abs(on[1]) > 0.5) uv.setXY(i, X * uvs, (on[1] > 0 ? d - Z : Z) * uvs);
    else uv.setXY(i, (on[2] > 0 ? X : w - X) * uvs, Y * uvs);
  }
  return g;
}
export function lathe(pts, seg = 40, phiStart = 0, phiLength = Math.PI * 2) {
  return new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0], q[1])), seg, phiStart, phiLength);
}
// smooth a 2D profile with a Catmull-Rom curve so lathes have no facets
export function smooth(pts, n = 48) {
  const c = new THREE.SplineCurve(pts.map((q) => new THREE.Vector2(q[0], q[1])));
  return c.getSpacedPoints(n).map((q) => [Math.max(0, q.x), q.y]);
}
export function tube(pts, r = 0.02, seg = 32, radial = 10, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(q[0], q[1], q[2])), closed, 'centripetal');
  return new THREE.TubeGeometry(c, seg, r, radial, closed);
}
// Tube whose radius follows rf(u) and whose cross-section is squashed by flat (0..1) in y.
// Rings are emitted in order along the curve, so setDrawRange draws it on like a pen stroke.
export function ribbon(points, rf, { radial = 12, flat = 1, seg = 96 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const fr = curve.computeFrenetFrames(seg, false), pos = [], nor = [], uv = [], idx = [];
  const P = new THREE.Vector3(), N = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), tmp = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg; curve.getPointAt(u, P);
    const T = fr.tangents[i]; side.crossVectors(T, up).normalize(); if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    const vup = tmp.crossVectors(side, T).normalize().clone();
    const r = rf(u);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      N.copy(side).multiplyScalar(ca).addScaledVector(vup, sa);
      pos.push(P.x + side.x * ca * r + vup.x * sa * r * flat, P.y + side.y * ca * r + vup.y * sa * r * flat, P.z + side.z * ca * r + vup.z * sa * r * flat);
      const nn = new THREE.Vector3(side.x * ca * flat + vup.x * sa, side.y * ca * flat + vup.y * sa, side.z * ca * flat + vup.z * sa).normalize();
      nor.push(nn.x, nn.y, nn.z); uv.push(u, j / radial);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.userData.perSeg = radial * 6; g.userData.seg = seg;
  return g;
}

export function merge(list) {
  let n = 0; const hasC = list.some((g) => g.attributes.color);
  const gs = list.map((g) => (g.index ? g.toNonIndexed() : g));
  gs.forEach((g) => { n += g.attributes.position.count; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = hasC ? new Float32Array(n * 3).fill(1) : null;
  let o = 0;
  gs.forEach((g) => {
    pos.set(g.attributes.position.array, o * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (col && g.attributes.color) col.set(g.attributes.color.array, o * 3);
    o += g.attributes.position.count;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}

// Collect geometry per material, then make one mesh per material (few draw calls).
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export class Batch {
  constructor() { this.map = new Map(); this.stack = []; this.cur = null; }
  push(pos, ry = 0) {
    _e.set(0, ry, 0, 'YXZ');
    const m = new THREE.Matrix4().compose(new THREE.Vector3(pos[0], pos[1], pos[2]), new THREE.Quaternion().setFromEuler(_e), new THREE.Vector3(1, 1, 1));
    this.stack.push(this.cur); this.cur = this.cur ? this.cur.clone().multiply(m) : m; return this;
  }
  pop() { this.cur = this.stack.pop() || null; return this; }
  add(geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    _e.set(rot[0], rot[1], rot[2], 'YXZ'); _q.setFromEuler(_e); _p.set(pos[0], pos[1], pos[2]);
    if (typeof scl === 'number') _s.set(scl, scl, scl); else _s.set(scl[0], scl[1], scl[2]);
    g.applyMatrix4(_m.compose(_p, _q, _s));
    if (this.cur) g.applyMatrix4(this.cur);
    if (!this.map.has(mat)) this.map.set(mat, []);
    this.map.get(mat).push(g);
    return this;
  }
  build(parent, o = {}) {
    const out = [];
    this.map.forEach((list, mat) => {
      const mesh = new THREE.Mesh(merge(list), mat);
      mesh.castShadow = !!o.cast && !mat.userData.noCast; mesh.receiveShadow = o.receive !== false;
      if (mat.userData.order) mesh.renderOrder = mat.userData.order;
      list.forEach((g) => g.dispose());
      parent.add(mesh); out.push(mesh);
    });
    this.map.clear();
    return out;
  }
}

// Re-group an extruded slab so its front face, back face and edges can take different materials.
export function splitFaces(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array;
  const buckets = [[], [], []];
  for (let t = 0; t < P.length / 9; t++) {
    const nz = (N[t * 9 + 2] + N[t * 9 + 5] + N[t * 9 + 8]) / 3;
    buckets[nz > 0.9 ? 0 : nz < -0.9 ? 1 : 2].push(t);
  }
  const pos = [], nor = [], uv = [], out = new THREE.BufferGeometry();
  let start = 0;
  buckets.forEach((b, gi) => {
    b.forEach((t) => { for (let k = 0; k < 3; k++) { const v = t * 3 + k; pos.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); nor.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]); uv.push(U[v * 2], U[v * 2 + 1]); } });
    out.addGroup(start, b.length * 3, gi); start += b.length * 3;
  });
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return out;
}

// A pointed (Omani) arch outline: rectangle up to spring height, then two arcs meeting at the apex.
export function archPath(path, hw, spring, apex, n = 16, y0 = 0, reverse = false) {
  const pts = [[-hw, y0], [hw, y0], [hw, spring]];
  const rise = apex - spring, R = (hw * hw + rise * rise) / (2 * hw);
  // right arc: centre at (hw - R, spring), from angle 0 up to the apex
  const aR = Math.atan2(rise, -(hw - R) + 0) ; // angle of apex seen from right centre (centre x = hw - R)
  for (let i = 1; i <= n; i++) { const a = (aR * i) / n; pts.push([hw - R + R * Math.cos(a), spring + R * Math.sin(a)]); }
  for (let i = n - 1; i >= 0; i--) { const a = (aR * i) / n; pts.push([-(hw - R + R * Math.cos(a)), spring + R * Math.sin(a)]); }
  const list = reverse ? pts.slice().reverse() : pts;
  list.forEach((q, i) => (i ? path.lineTo(q[0], q[1]) : path.moveTo(q[0], q[1])));
  path.closePath();
  return pts;
}
// height of that arch at x (for clipping and hole tests)
export function archTop(x, hw, spring, apex) {
  const rise = apex - spring, R = (hw * hw + rise * rise) / (2 * hw), ax = Math.abs(x);
  if (ax > hw) return -1;
  const cx = hw - R; // centre of the arc that forms this side
  return spring + Math.sqrt(Math.max(0, R * R - (ax - cx) * (ax - cx)));
}
