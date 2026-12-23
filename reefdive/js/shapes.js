import * as THREE from '/templates/lib/three.module.min.js';
// Collects parts into one coloured mesh.
export class Shape {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  add(geo, color = 0xffffff, at = null, shade = null) {
    const g = geo.index ? geo : geo, pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, base = this.p.length / 3, m = at || new THREE.Matrix4(), nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3(), c = new THREE.Color(color), k = new THREE.Color();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); k.copy(c); if (shade) shade(v, k, i); v.applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(k.r, k.g, k.b); uv ? this.u.push(uv.getX(i), uv.getY(i)) : this.u.push(0, 0); }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(base + g.index.getX(i)); else for (let i = 0; i < pos.count; i++) this.i.push(base + i); return this;
  }
  // Tapered tube along points; radius and colour are functions of 0..1.
  tube(points, radius, sides, color, cap = true) {
    const n = points.length, base = this.p.length / 3, t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), k = new THREE.Color(), q = new THREE.Vector3(); let up = null;
    for (let i = 0; i < n; i++) { t.subVectors(points[Math.min(n - 1, i + 1)], points[Math.max(0, i - 1)]).normalize(); if (!up) up = Math.abs(t.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0); a.crossVectors(up, t).normalize(); b.crossVectors(t, a); up.copy(b); const w = i / (n - 1), r = radius(w); color(w, k); for (let s = 0; s <= sides; s++) { const g = s / sides * Math.PI * 2; q.copy(a).multiplyScalar(Math.cos(g)).addScaledVector(b, Math.sin(g)); this.p.push(points[i].x + q.x * r, points[i].y + q.y * r, points[i].z + q.z * r); this.n.push(q.x, q.y, q.z); this.c.push(k.r, k.g, k.b); this.u.push(s / sides, w); } }
    for (let i = 0; i < n - 1; i++) for (let s = 0; s < sides; s++) { const o = base + i * (sides + 1) + s, e = o + sides + 1; this.i.push(o, o + 1, e, o + 1, e + 1, e); }
    if (cap) { const o = this.p.length / 3, e = points[n - 1], r = radius(1); this.p.push(e.x + t.x * r * 0.8, e.y + t.y * r * 0.8, e.z + t.z * r * 0.8); this.n.push(t.x, t.y, t.z); color(1, k); this.c.push(k.r, k.g, k.b); this.u.push(0.5, 1); for (let s = 0; s < sides; s++) this.i.push(o - (sides + 1) + s, o - sides + s, o); } return this;
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); return g; }
}
export const place = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
