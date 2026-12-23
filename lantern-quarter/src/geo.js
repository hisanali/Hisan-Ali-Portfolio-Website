// Merges thousands of small parts into a few chunked meshes per material.
import * as THREE from '../vendor/three.module.js';

const METRES = { sett: 4, plaster: 6, brick: 3, stone: 3, wood: 2, iron: 2, tile: 2, cloth: 0.5, plain: 1, metal: 1, glass: 1, sign: 1, window: 1 };
const CHUNK = 26;
const _c = new THREE.Color(), _v = new THREE.Vector3(), _n = new THREE.Vector3();

export class Kit {
  constructor() { this.b = new Map(); this.m = new THREE.Matrix4(); this.stack = []; this.tris = 0; }
  frame(x, y, z, yaw = 0) { this.m.makeRotationY(yaw).setPosition(x, y, z); return this; }
  push(x, y, z, yaw = 0, pitch = 0, roll = 0) {
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ')).setPosition(x, y, z)); return this;
  }
  pop() { this.m.copy(this.stack.pop()); return this; }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.m); }
  buf(mat) {
    const e = this.m.elements, k = mat + '|' + Math.floor(e[12] / CHUNK) + '|' + Math.floor(e[14] / CHUNK);
    let b = this.b.get(k); if (!b) this.b.set(k, b = { mat, p: [], n: [], u: [], c: [], w: [], i: [] });
    return b;
  }
  vert(b, x, y, z, nx, ny, nz, u, v, r, g, bl, w = 0) {
    _v.set(x, y, z).applyMatrix4(this.m); _n.set(nx, ny, nz).transformDirection(this.m);
    b.p.push(_v.x, _v.y, _v.z); b.n.push(_n.x, _n.y, _n.z); b.u.push(u, v); b.c.push(r, g, bl); b.w.push(w);
    return b.p.length / 3 - 1;
  }
  /** Planar quad a,b,c,d counter-clockwise; uv explicit or [u0,v0,u1,v1]; ao darkens the a-b edge. */
  quad(mat, a, b, c, d, uv, color = 0xffffff, ao = 1, aoTop = 1) {
    const B = this.buf(mat); _c.set(color);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const s = B.p.length / 3, { r, g, b: bl } = _c;
    this.vert(B, ...a, nx, ny, nz, uv[0], uv[1], r * ao, g * ao, bl * ao); this.vert(B, ...b, nx, ny, nz, uv[2], uv[1], r * ao, g * ao, bl * ao);
    this.vert(B, ...c, nx, ny, nz, uv[2], uv[3], r * aoTop, g * aoTop, bl * aoTop); this.vert(B, ...d, nx, ny, nz, uv[0], uv[3], r * aoTop, g * aoTop, bl * aoTop);
    B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); this.tris += 2;
  }
  /** Front-facing (+z) wall rectangle with metre UVs. */
  wall(mat, x0, y0, x1, y1, z, color, o = 0, ao = 1) {
    const k = 1 / METRES[mat];
    this.quad(mat, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [(x0 + o) * k, y0 * k, (x1 + o) * k, y1 * k], color, ao);
  }
  /** Box by min corner + size. skip: letters among l r b t d f (left right bottom top back front). swap: grain along x. */
  box(mat, x, y, z, w, h, d, color = 0xffffff, { skip = '', ao = 1, swap = false, o = 0 } = {}) {
    const k = 1 / METRES[mat], X = x + w, Y = y + h, Z = z + d;
    const q = (a, b, c, e, W, H, a0) => this.quad(mat, a, b, c, e, swap ? [o + H * k, 0, o, W * k] : [o, 0, o + W * k, H * k], color, a0);
    const Q = swap ? (a, b, c, e, W, H, a0) => this.quad(mat, b, c, e, a, [o, 0, o + H * k, W * k], color, 1) : q;
    if (!skip.includes('f')) Q([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z], w, h, ao);
    if (!skip.includes('d')) Q([X, y, z], [x, y, z], [x, Y, z], [X, Y, z], w, h, ao);
    if (!skip.includes('l')) Q([x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z], d, h, ao);
    if (!skip.includes('r')) Q([X, y, Z], [X, y, z], [X, Y, z], [X, Y, Z], d, h, ao);
    if (!skip.includes('t')) Q([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z], w, d, 1);
    if (!skip.includes('b')) Q([x, y, z], [X, y, z], [X, y, Z], [x, y, Z], w, d, 0.6);
  }
  /** Lathe: profile [[radius, y, shade?]...]. */
  lathe(mat, x, y, z, prof, seg = 10, color = 0xffffff, a0 = 0, a1 = Math.PI * 2, sq = 1) {
    const B = this.buf(mat), k = 1 / METRES[mat], s = B.p.length / 3; _c.set(color); let L = 0;
    prof.forEach((p, i) => {
      const q = prof[Math.max(0, i - 1)], t = prof[Math.min(prof.length - 1, i + 1)], dr = t[0] - q[0], dy = t[1] - q[1], l = Math.hypot(dr, dy) || 1;
      if (i) L += Math.hypot(p[0] - q[0], p[1] - q[1]); const h = p[2] ?? 1;
      for (let j = 0; j <= seg; j++) {
        const a = a0 + (a1 - a0) * j / seg, ca = Math.cos(a), sa = Math.sin(a);
        this.vert(B, x + p[0] * ca, y + p[1], z + p[0] * sa * sq, dy / l * ca, -dr / l, dy / l * sa, a * Math.max(p[0], 0.05) * k, L * k, _c.r * h, _c.g * h, _c.b * h);
      }
    });
    const w = seg + 1;
    for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < seg; j++) { const a = s + i * w + j; B.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); this.tris += 2; }
  }
  cyl(mat, x, y, z, r, h, seg = 8, color = 0xffffff, r2 = r, cap = true) {
    this.lathe(mat, x, y, z, cap ? [[r, 0], [r2, h], [r2 * 0.999, h], [0.001, h]] : [[r, 0], [r2, h]], seg, color);
  }
  /** Tube through local points. */
  tube(mat, pts, r, seg = 4, color = 0xffffff, wind = 0) {
    const B = this.buf(mat), s = B.p.length / 3; _c.set(color);
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
      let ux = Math.abs(ty) > 0.9 ? 1 : 0, uy = Math.abs(ty) > 0.9 ? 0 : 1, uz = 0;
      let vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux; const m = Math.hypot(vx, vy, vz); vx /= m; vy /= m; vz /= m;
      ux = vy * tz - vz * ty; uy = vz * tx - vx * tz; uz = vx * ty - vy * tx;
      for (let j = 0; j <= seg; j++) {
        const an = j / seg * Math.PI * 2, c = Math.cos(an), q = Math.sin(an), nx = ux * c + vx * q, ny = uy * c + vy * q, nz = uz * c + vz * q;
        this.vert(B, p[0] + nx * r, p[1] + ny * r, p[2] + nz * r, nx, ny, nz, j / seg, i, _c.r, _c.g, _c.b, wind * Math.sin(i / (pts.length - 1) * Math.PI));
      }
    });
    const w = seg + 1;
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < seg; j++) { const a = s + i * w + j; B.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); this.tris += 2; }
  }
  /** Parametric sheet f(u,v)->[x,y,z], colour fn(u,v)->hex, wind fn(u,v)->0..1 */
  sheet(mat, nu, nv, f, color, wind, su = 1, sv = 1) {
    const B = this.buf(mat), s = B.p.length / 3, k = 1 / METRES[mat], e = 1e-3, col = typeof color === 'function' ? color : () => color;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, p = f(u, v), a = f(u + e, v), b = f(u, v + e);
      const ux = a[0] - p[0], uy = a[1] - p[1], uz = a[2] - p[2], vx = b[0] - p[0], vy = b[1] - p[1], vz = b[2] - p[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
      _c.set(col(u, v));
      this.vert(B, ...p, nx / l, ny / l, nz / l, u * su * k, v * sv * k, _c.r, _c.g, _c.b, wind ? wind(u, v) : 0);
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j * w + i; B.i.push(a, a + 1, a + w + 1, a, a + w + 1, a + w); this.tris += 2; }
  }
  build(scene, mats, wind = []) {
    const out = [];
    for (const b of this.b.values()) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
      g.setAttribute('normal', new THREE.Int8BufferAttribute(b.n.map(v => Math.round(v * 127)), 3, true));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
      g.setAttribute('color', new THREE.Uint16BufferAttribute(b.c.map(v => Math.min(1, v) * 65535), 3, true));
      if (wind.includes(b.mat)) g.setAttribute('aWind', new THREE.Uint8BufferAttribute(b.w.map(v => Math.min(1, Math.max(0, v)) * 255), 1, true));
      g.setIndex(b.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.i, 1) : new THREE.Uint16BufferAttribute(b.i, 1));
      const m = new THREE.Mesh(g, mats[b.mat]); m.castShadow = b.mat !== 'window'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = b.mat;
      scene.add(m); out.push(m);
    }
    this.b.clear(); return out;
  }
}

/** Accumulates transforms, then becomes one InstancedMesh. */
export class Instances {
  constructor(geo, mat) { this.geo = geo; this.mat = mat; this.l = []; }
  add(pos, sx, sy = sx, sz = sx, color = 0xffffff, ry = 0, boost = 1) { this.l.push({ pos, s: [sx, sy, sz], c: new THREE.Color(color).multiplyScalar(boost), ry }); }
  build(scene, shadow = false) {
    if (!this.l.length) return null;
    const im = new THREE.InstancedMesh(this.geo, this.mat, this.l.length), o = new THREE.Object3D();
    this.l.forEach((e, i) => { o.position.copy(e.pos); o.scale.set(...e.s); o.rotation.set(0, e.ry, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, e.c); });
    im.castShadow = shadow; im.receiveShadow = shadow; im.computeBoundingSphere(); scene.add(im); return im;
  }
}
