// Manara Heights: small geometry + texture toolkit shared by the exterior and the apartment.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------- textures ---------- */
export function ctex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
  t.anisotropy = o.aniso || 8;
  return t;
}
let _glow;
export function glowTex() {
  return _glow || (_glow = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)');
    g.addColorStop(0.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }));
}
export function glow(color, size, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const s = new THREE.Sprite(m); s.scale.set(size, size, 1); s.userData.base = opacity;
  return s;
}
export function grey1px(v) {
  const d = new Uint8Array([v, v, v, 255]);
  const t = new THREE.DataTexture(d, 1, 1); t.needsUpdate = true; return t;
}

/* ---------- geometry ---------- */
// Box with rounded edges and corners. Normals are exact, so shading is clean from every angle.
export function rbox(w, h, d, r = 0.03, k = 3, uvs = 1) {
  r = Math.max(0.001, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, uv = g.attributes.uv, half = [w / 2, h / 2, d / 2];
  const place = (c, hf) => {
    const i = Math.round((c + 0.5) * n);
    if (i <= k) return -hf + r * (i / k);
    if (i >= n - k) return hf - r * ((n - i) / k);
    return 0; // only one middle span when n = 2k+1 (both ends of it are fillet edges)
  };
  for (let i = 0; i < p.count; i++) {
    const on = [nm.getX(i), nm.getY(i), nm.getZ(i)];
    const c = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], v = [0, 0, 0];
    for (let a = 0; a < 3; a++) {
      v[a] = place(c[a], half[a]);
      const inner = half[a] - r;
      q[a] = clamp(v[a], -inner, inner);
    }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2];
    const l = Math.hypot(dx, dy, dz);
    if (l > 1e-7) {
      dx /= l; dy /= l; dz /= l;
      p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nm.setXYZ(i, dx, dy, dz);
    } else p.setXYZ(i, v[0], v[1], v[2]);
    const su = Math.abs(on[0]) > 0.5 ? d : w, sv = Math.abs(on[1]) > 0.5 ? d : h;
    uv.setXY(i, uv.getX(i) * su * uvs, uv.getY(i) * sv * uvs);
  }
  return g;
}

export function lathe(pts, seg = 28) {
  return new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg);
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

// Collect geometry per material, then build one mesh per material (few draw calls).
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export class Batch {
  constructor() { this.map = new Map(); this.stack = []; this.cur = null; }
  // nest a placed, turned group: push([x,y,z], ry) ... pop()
  push(pos, ry = 0) {
    _e.set(0, ry, 0, 'YXZ'); const m = new THREE.Matrix4().compose(new THREE.Vector3(pos[0], pos[1], pos[2]), new THREE.Quaternion().setFromEuler(_e), new THREE.Vector3(1, 1, 1));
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
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    return g;
  }
}

// Rounded-rectangle outline in plan (x, z). Returns segments with outward normals; the front flat (+z) can be split.
export function rrect(hx, hz, r, cz = 0, n = 8, splits = []) {
  const segs = [], add = (a, b, na, nb, tag) => segs.push({ a, b, na, nb: nb || na, tag });
  const arc = (cx, czz, a0) => {
    for (let i = 0; i < n; i++) {
      const t0 = a0 + (Math.PI / 2) * (i / n), t1 = a0 + (Math.PI / 2) * ((i + 1) / n);
      add([cx + r * Math.cos(t0), czz + r * Math.sin(t0)], [cx + r * Math.cos(t1), czz + r * Math.sin(t1)], [Math.cos(t0), Math.sin(t0)], [Math.cos(t1), Math.sin(t1)], 'arc');
    }
  };
  const xs = [hx - r, ...splits.filter((s) => s < hx - r && s > -hx + r).sort((a, b) => b - a), -hx + r];
  for (let i = 0; i < xs.length - 1; i++) add([xs[i], cz + hz], [xs[i + 1], cz + hz], [0, 1], null, 'front');
  arc(-hx + r, cz + hz - r, Math.PI / 2);
  add([-hx, cz + hz - r], [-hx, cz - hz + r], [-1, 0], null, 'left');
  arc(-hx + r, cz - hz + r, Math.PI);
  add([-hx + r, cz - hz], [hx - r, cz - hz], [0, -1], null, 'back');
  arc(hx - r, cz - hz + r, Math.PI * 1.5);
  add([hx, cz - hz + r], [hx, cz + hz - r], [1, 0], null, 'right');
  arc(hx - r, cz + hz - r, 0);
  return segs;
}
// Vertical walls along an outline. keep(seg) can drop segments (openings). inward flips the faces.
export function prism(G, segs, y0, y1, keep, inward = false) {
  segs.forEach((s) => {
    if (keep && !keep(s)) return;
    const a0 = [s.a[0], y0, s.a[1]], b0 = [s.b[0], y0, s.b[1]], a1 = [s.a[0], y1, s.a[1]], b1 = [s.b[0], y1, s.b[1]];
    const k = inward ? -1 : 1, na = [s.na[0] * k, 0, s.na[1] * k], nb = [s.nb[0] * k, 0, s.nb[1] * k];
    const len = Math.hypot(s.a[0] - s.b[0], s.a[1] - s.b[1]);
    if (inward) G.quad(a0, b0, b1, a1, na, nb, nb, na, [0, 0], [len, 0], [len, y1 - y0], [0, y1 - y0]);
    else G.quad(b0, a0, a1, b1, nb, na, na, nb, [0, 0], [len, 0], [len, y1 - y0], [0, y1 - y0]);
  });
}
// Horizontal cap of a convex outline (fan). up = +y face, else -y.
export function cap(G, segs, y, up = true, cz = 0) {
  const c = [0, y, cz], n = [0, up ? 1 : -1, 0];
  segs.forEach((s) => {
    const a = [s.a[0], y, s.a[1]], b = [s.b[0], y, s.b[1]];
    const uc = [0, cz], ua = [s.a[0], s.a[1]], ub = [s.b[0], s.b[1]];
    if (up) G.tri(c, b, a, n, n, n, uc, ub, ua); else G.tri(c, a, b, n, n, n, uc, ua, ub);
  });
}
// Flat ring between two outlines with the same segment count.
export function ring(G, outer, inner, y, up = true) {
  const n = [0, up ? 1 : -1, 0];
  outer.forEach((s, i) => {
    const t = inner[i], a = [s.a[0], y, s.a[1]], b = [s.b[0], y, s.b[1]], c = [t.b[0], y, t.b[1]], d = [t.a[0], y, t.a[1]];
    if (up) G.quad(a, d, c, b, n); else G.quad(a, b, c, d, n);
  });
}
