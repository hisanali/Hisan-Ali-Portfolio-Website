// Husn Al Noor: small geometry, noise and texture helpers shared by the fort, the gallery and the collection.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------- tileable value noise (period in lattice cells) ---------- */
export function noise2(seed) {
  const N = 256, perm = new Uint8Array(N * 2), val = new Float32Array(N), r = rng(seed);
  for (let i = 0; i < N; i++) { perm[i] = i; val[i] = r(); }
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
  for (let i = 0; i < N; i++) perm[N + i] = perm[i];
  const h = (x, y) => val[perm[(perm[x & 255] + y) & 511] & 255];
  const n = (x, y, p) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const x0 = ((xi % p) + p) % p, y0 = ((yi % p) + p) % p, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
    const a = h(x0, y0), b = h(x1, y0), c = h(x0, y1), d = h(x1, y1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  // u, v in 0..1 over the tile; base = lattice cells over the tile
  n.fbm = (u, v, base, oct = 4, gain = 0.5) => {
    let s = 0, a = 1, t = 0, p = base;
    for (let o = 0; o < oct; o++) { s += n(u * p, v * p, p) * a; t += a; a *= gain; p *= 2; }
    return s / t;
  };
  return n;
}

/* ---------- textures ---------- */
export function ctex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h, c);
  const t = new THREE.CanvasTexture(c);
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat !== false) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = o.aniso || 8;
  return t;
}
// fill a canvas from a per-pixel function returning [r,g,b] or [r,g,b,a] (0..255)
export function pix(x, w, h, f) {
  const im = x.createImageData(w, h), d = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const c = f(i / w, j / h, i, j), k = (j * w + i) * 4;
    d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = c.length > 3 ? c[3] : 255;
  }
  x.putImageData(im, 0, 0);
}
let _glow;
export function glowTex() {
  return _glow || (_glow = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,.6)');
    g.addColorStop(0.4, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }, { repeat: false }));
}
export function glow(color, size, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const s = new THREE.Sprite(m); s.scale.set(size, size, 1); s.userData.base = opacity;
  return s;
}

/* ---------- geometry ---------- */
// Box with rounded edges and corners; exact normals so it shades cleanly from every angle.
export function rbox(w, h, d, r = 0.03, k = 3) {
  r = Math.max(0.001, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, uv = g.attributes.uv, half = [w / 2, h / 2, d / 2];
  const place = (c, hf) => { const i = Math.round((c + 0.5) * n); if (i <= k) return -hf + r * (i / k); if (i >= n - k) return hf - r * ((n - i) / k); return 0; };
  for (let i = 0; i < p.count; i++) {
    const on = [nm.getX(i), nm.getY(i), nm.getZ(i)], c = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], v = [0, 0, 0];
    for (let a = 0; a < 3; a++) { v[a] = place(c[a], half[a]); const inner = half[a] - r; q[a] = clamp(v[a], -inner, inner); }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2];
    const l = Math.hypot(dx, dy, dz);
    if (l > 1e-7) { dx /= l; dy /= l; dz /= l; p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nm.setXYZ(i, dx, dy, dz); } else p.setXYZ(i, v[0], v[1], v[2]);
    // world-scale uvs: the face's two in-plane axes
    const ax = Math.abs(on[0]) > 0.5 ? [2, 1] : Math.abs(on[1]) > 0.5 ? [0, 2] : [0, 1];
    uv.setXY(i, p.getComponent(i, ax[0]), p.getComponent(i, ax[1]));
  }
  return g;
}
// Lathe with world-scale uvs (u = arc length at the mean radius, v = distance along the profile).
export function lathe(pts, seg = 32, a0 = 0, a1 = Math.PI * 2) {
  const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(Math.max(p[0], 0), p[1])), seg, a0, a1 - a0);
  const uv = g.attributes.uv, n = pts.length, len = [0];
  for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const rm = pts.reduce((s, p) => s + p[0], 0) / n;
  for (let i = 0; i <= seg; i++) for (let j = 0; j < n; j++) { const k = i * n + j; uv.setXY(k, (i / seg) * (a1 - a0) * rm, len[j]); }
  return g;
}
export function tube(pts, r = 0.02, seg = 24, radial = 8, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), closed, 'centripetal');
  return new THREE.TubeGeometry(c, seg, r, radial, closed);
}

export function merge(list) {
  let n = 0;
  const gs = list.map((g) => (g.index ? g.toNonIndexed() : g));
  gs.forEach((g) => { n += g.attributes.position.count; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  const hasC = gs.some((g) => g.attributes.color), col = hasC ? new Float32Array(n * 3).fill(1) : null;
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

// Collect geometry per material, then build one mesh per material (few draw calls).
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export class Batch {
  constructor() { this.map = new Map(); this.stack = []; this.cur = null; }
  push(pos, ry = 0, rx = 0, rz = 0) {
    _e.set(rx, ry, rz, 'YXZ');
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
      mesh.castShadow = !!o.cast && !mat.userData.noCast; mesh.receiveShadow = !!o.receive && !mat.userData.noReceive;
      if (mat.userData.order) mesh.renderOrder = mat.userData.order;
      mesh.name = mat.name || 'batch';
      list.forEach((g) => g.dispose());
      parent.add(mesh); out.push(mesh);
    });
    this.map.clear();
    return out;
  }
}

// Free-form geometry accumulator.
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; }
  tri(a, b, c, na, nb, nc, ua = [0, 0], ub = [0, 0], uc = [0, 0]) {
    this.p.push(...a, ...b, ...c); this.n.push(...na, ...(nb || na), ...(nc || na)); this.u.push(...ua, ...ub, ...uc);
  }
  quad(a, b, c, d, na, nb, nc, nd, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1]) {
    nb = nb || na; nc = nc || na; nd = nd || na;
    this.tri(a, b, c, na, nb, nc, ua, ub, uc); this.tri(a, c, d, na, nc, nd, ua, uc, ud);
  }
  get empty() { return this.p.length === 0; }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    return g;
  }
}

/*
  Round tower wall with real openings. Outer face follows rOut(y), inner face rIn(y) (0 = solid, no inner face).
  angles: sorted list (radians) that must include every opening edge; ys: sorted heights incl. every opening edge.
  holes: [{a0, a1, y0, y1}]. Returns separate geometries for the outside, the inside and the reveals.
*/
export function shell({ cx = 0, cz = 0, angles, ys, rOut, rIn, holes = [], top = true, bottom = false }) {
  const O = new Geo(), I = new Geo(), R = new Geo();
  const na = angles.length, ny = ys.length;
  const P = (a, y, r) => [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r];
  const inHole = (a, y) => holes.some((h) => a > h.a0 && a < h.a1 && y > h.y0 && y < h.y1);
  const slope = (y0, y1, f) => (f(y0) - f(y1)) / (y1 - y0); // outward lean of the normal
  for (let j = 0; j < ny - 1; j++) {
    const y0 = ys[j], y1 = ys[j + 1], ym = (y0 + y1) / 2;
    const so = slope(y0, y1, rOut), si = rIn ? slope(y0, y1, rIn) : 0;
    for (let i = 0; i < na - 1; i++) {
      const a0 = angles[i], a1 = angles[i + 1], am = (a0 + a1) / 2;
      if (inHole(am, ym)) continue;
      const nrm = (a, s, k) => { const l = Math.hypot(1, s); return [Math.cos(a) * k / l, s * k / l, Math.sin(a) * k / l]; };
      const ua = (a, r) => a * r;
      const ro0 = rOut(y0), ro1 = rOut(y1);
      O.quad(P(a0, y0, ro0), P(a0, y1, ro1), P(a1, y1, ro1), P(a1, y0, ro0), nrm(a0, so, 1), nrm(a0, so, 1), nrm(a1, so, 1), nrm(a1, so, 1),
        [ua(a0, ro0), y0], [ua(a0, ro1), y1], [ua(a1, ro1), y1], [ua(a1, ro0), y0]);
      if (rIn) {
        const ri0 = rIn(y0), ri1 = rIn(y1);
        I.quad(P(a0, y0, ri0), P(a1, y0, ri0), P(a1, y1, ri1), P(a0, y1, ri1), nrm(a0, -si, -1), nrm(a1, -si, -1), nrm(a1, -si, -1), nrm(a0, -si, -1),
          [-ua(a0, ri0), y0], [-ua(a1, ri0), y0], [-ua(a1, ri1), y1], [-ua(a0, ri1), y1]);
      }
    }
  }
  if (rIn) {
    holes.forEach((h) => {
      for (let j = 0; j < ny - 1; j++) {
        const y0 = ys[j], y1 = ys[j + 1]; if (y0 < h.y0 - 1e-6 || y1 > h.y1 + 1e-6) continue;
        // left reveal faces +angle, right reveal faces -angle
        [[h.a0, 1], [h.a1, -1]].forEach(([a, k]) => {
          const t = [-Math.sin(a) * k, 0, Math.cos(a) * k];
          const q = [P(a, y0, rIn(y0)), P(a, y0, rOut(y0)), P(a, y1, rOut(y1)), P(a, y1, rIn(y1))];
          if (k > 0) R.quad(q[0], q[1], q[2], q[3], t, t, t, t, [0, y0], [1.5, y0], [1.5, y1], [0, y1]);
          else R.quad(q[1], q[0], q[3], q[2], t, t, t, t, [1.5, y0], [0, y0], [0, y1], [1.5, y1]);
        });
      }
      for (let i = 0; i < na - 1; i++) {
        const a0 = angles[i], a1 = angles[i + 1]; if (a0 < h.a0 - 1e-9 || a1 > h.a1 + 1e-9) continue;
        const s = (y, up) => {
          const q = [P(a0, y, rIn(y)), P(a1, y, rIn(y)), P(a1, y, rOut(y)), P(a0, y, rOut(y))], n = [0, up ? 1 : -1, 0];
          if (up) R.quad(q[0], q[1], q[2], q[3], n); else R.quad(q[0], q[3], q[2], q[1], n);
        };
        s(h.y0, true); s(h.y1, false);
      }
    });
  }
  const ring = (y, up, rA, rB) => {
    const n = [0, up ? 1 : -1, 0];
    for (let i = 0; i < na - 1; i++) {
      const a0 = angles[i], a1 = angles[i + 1];
      const q = [P(a0, y, rA), P(a1, y, rA), P(a1, y, rB), P(a0, y, rB)];
      const uv = q.map((v) => [v[0], v[2]]);
      if (rA < 1e-4) { if (up) O.tri(q[2], q[3], q[0], n, n, n, uv[2], uv[3], uv[0]); else O.tri(q[3], q[2], q[0], n, n, n, uv[3], uv[2], uv[0]); continue; }
      if (up) O.quad(q[0], q[1], q[2], q[3], n, n, n, n, uv[0], uv[1], uv[2], uv[3]); else O.quad(q[0], q[3], q[2], q[1], n, n, n, n, uv[0], uv[3], uv[2], uv[1]);
    }
  };
  const yT = ys[ny - 1], yB = ys[0];
  if (top) ring(yT, true, rIn ? rIn(yT) : 0, rOut(yT));
  if (bottom) ring(yB, false, rIn ? rIn(yB) : 0, rOut(yB));
  return { outer: O, inner: I, reveal: R, ring };
}
export function angleList(n, extra = []) {
  const a = []; for (let i = 0; i <= n; i++) a.push((i / n) * Math.PI * 2);
  extra.forEach((e) => { const v = ((e % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); if (!a.some((x) => Math.abs(x - v) < 1e-6)) a.push(v); });
  return a.sort((x, y) => x - y);
}
// Disc (optionally with rectangular holes, given in x/z) on a shared angle list, as a Shape for extrusion.
export function discShape(r, angles, holes = []) {
  const s = new THREE.Shape();
  if (Math.abs(angles[angles.length - 1] - angles[0] - Math.PI * 2) < 1e-6) angles = angles.slice(0, -1);
  angles.forEach((a, i) => { const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i === 0) s.moveTo(x, y); else s.lineTo(x, y); });
  holes.forEach(([x0, z0, x1, z1]) => { const h = new THREE.Path(); h.moveTo(x0, z0); h.lineTo(x0, z1); h.lineTo(x1, z1); h.lineTo(x1, z0); h.closePath(); s.holes.push(h); });
  return s;
}

/* ---------- materials ---------- */
// Adds world position to a standard material and lets callers patch the colour in world space
// (ground dust at the foot of walls, a second, larger sampling of the map to break up tiling).
export function worldMat(params, opts = {}) {
  const m = new THREE.MeshStandardMaterial(params);
  const key = opts.key || 'w';
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (sh) => {
    if (opts.uniforms) Object.assign(sh.uniforms, opts.uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;\n#ifdef USE_INSTANCING\nvWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;\n#endif');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + (opts.head || ''))
      .replace('#include <map_fragment>', opts.map || `#include <map_fragment>
#ifdef USE_MAP
  vec3 big = texture2D(map, vMapUv * 0.173 + vec2(0.37, 0.11)).rgb;
  diffuseColor.rgb *= 0.82 + 0.36 * dot(big, vec3(0.333));
#endif`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (opts.color || ''));
    if (opts.emissive) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + opts.emissive);
  };
  return m;
}
