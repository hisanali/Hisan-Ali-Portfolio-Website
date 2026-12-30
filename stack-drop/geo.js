// Small mesh builder: boxes with worn edges, tubes and lattice steel, all gathered into one drawing.
import * as THREE from 'three';

// colour (linear), texture layer, roughness multiplier, metalness. Layers: 0 poured, 1 formed concrete, 2 paint, 3 rust, 4 boards, 5 earth
export const LOOK = {
  conc: [[0.46, 0.445, 0.42], 1, 1, 0], deck: [[0.50, 0.49, 0.465], 0, 1, 0], steel: [[0.34, 0.35, 0.37], 2, 1, 0.8], galv: [[0.56, 0.57, 0.58], 2, 0.95, 0.75],
  rust: [[0.34, 0.135, 0.055], 3, 0.9, 0.25], crane: [[0.80, 0.40, 0.022], 2, 0.95, 0], cable: [[0.05, 0.05, 0.055], 2, 1, 0.5], white: [[0.72, 0.72, 0.70], 2, 1, 0],
  dark: [[0.045, 0.05, 0.055], 2, 1.1, 0], orange: [[0.84, 0.17, 0.018], 2, 1.2, 0], red: [[0.58, 0.03, 0.02], 2, 1, 0], wood: [[0.46, 0.33, 0.20], 4, 1, 0], ply: [[0.50, 0.33, 0.17], 4, 0.8, 0],
  render: [[0.66, 0.62, 0.55], 0, 1, 0], bronze: [[0.14, 0.10, 0.07], 2, 0.8, 0.6],
  glass: [[0.05, 0.07, 0.08], 6, 0.05, 0], lamp: [[1, 0.8, 0.55], 7, 1, 0], beacon: [[1, 0.04, 0.02], 8, 1, 0], gold: [[1, 0.62, 0.16], 9, 1, 0],
};
const V3 = THREE.Vector3;

export class Build {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.m = []; this.i = []; this.mat = null; }
  vert(x, y, z, nx, ny, nz, u, v, k) {
    const L = LOOK[k];
    if (this.mat) { const q = this.mat.elements; const a = q[0] * x + q[4] * y + q[8] * z + q[12]; const b = q[1] * x + q[5] * y + q[9] * z + q[13]; const c = q[2] * x + q[6] * y + q[10] * z + q[14]; x = a; y = b; z = c; const d = q[0] * nx + q[4] * ny + q[8] * nz; const e = q[1] * nx + q[5] * ny + q[9] * nz; const f = q[2] * nx + q[6] * ny + q[10] * nz; nx = d; ny = e; nz = f; }
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(...L[0]); this.m.push(L[1], L[2], L[3], this.seed ?? 0);
    return this.p.length / 3 - 1;
  }
  quad(k, a, b, c, d, uv, n) {
    if (!n) { n = new V3().subVectors(b, a).cross(new V3().subVectors(d, a)).normalize(); }
    const N = Array.isArray(n) ? n : [n, n, n, n]; const P = [a, b, c, d];
    if (!uv) { // metres on the surface: v is up wherever the face has an up
      const f = N[0]; const up = Math.abs(f.y) > 0.9 ? new V3(0, 0, -1) : new V3(0, 1, 0); const r = new V3().crossVectors(up, f).normalize(); const w = new V3().crossVectors(f, r);
      uv = P.map((p) => [p.dot(r), p.dot(w)]);
    }
    const s = P.map((p, i) => this.vert(p.x, p.y, p.z, N[i].x, N[i].y, N[i].z, uv[i][0], uv[i][1], k));
    this.i.push(s[0], s[1], s[2], s[0], s[2], s[3]);
  }
  // A box whose edges are cut back by e and share smooth normals, so they catch the light like cast concrete.
  box(k, cx, cy, cz, w, h, d, e = 0, turn = 0) {
    const co = Math.cos(turn); const si = Math.sin(turn); const X = w / 2; const Y = h / 2; const Z = d / 2;
    const P = (x, y, z) => new V3(cx + x * co + z * si, cy + y, cz - x * si + z * co); const D = (x, y, z) => new V3(x * co + z * si, y, -x * si + z * co);
    const a = X - e; const b = Y - e; const c = Z - e;
    const face = (nx, ny, nz, q) => this.quad(k, ...q.map((v) => P(...v)), null, D(nx, ny, nz));
    face(1, 0, 0, [[X, -b, c], [X, -b, -c], [X, b, -c], [X, b, c]]); face(-1, 0, 0, [[-X, -b, -c], [-X, -b, c], [-X, b, c], [-X, b, -c]]);
    face(0, 1, 0, [[-a, Y, c], [a, Y, c], [a, Y, -c], [-a, Y, -c]]); face(0, -1, 0, [[-a, -Y, -c], [a, -Y, -c], [a, -Y, c], [-a, -Y, c]]);
    face(0, 0, 1, [[-a, -b, Z], [a, -b, Z], [a, b, Z], [-a, b, Z]]); face(0, 0, -1, [[a, -b, -Z], [-a, -b, -Z], [-a, b, -Z], [a, b, -Z]]);
    if (!e) return;
    const bev = (q, n0, n1) => { const A = D(...n0); const B = D(...n1); const pts = q.map((v) => P(...v)); const g = new V3().subVectors(pts[1], pts[0]).cross(new V3().subVectors(pts[3], pts[0])); const N = [A, A, B, B]; if (g.dot(A.clone().add(B)) < 0) { pts.reverse(); N.reverse(); } this.quad(k, ...pts, null, N); };
    for (const s of [-1, 1]) for (const t of [-1, 1]) {
      bev([[-a, s * Y, t * c], [a, s * Y, t * c], [a, s * b, t * Z], [-a, s * b, t * Z]], [0, s, 0], [0, 0, t]);
      bev([[s * a, t * Y, -c], [s * a, t * Y, c], [s * X, t * b, c], [s * X, t * b, -c]], [0, t, 0], [s, 0, 0]);
      bev([[s * X, -b, t * c], [s * X, b, t * c], [s * a, b, t * Z], [s * a, -b, t * Z]], [s, 0, 0], [0, 0, t]);
    }
  }
  rod(k, a, b, r = 0.03, n = 5) {
    const d = new V3().subVectors(b, a); const l = d.length(); if (l < 1e-5) return; d.divideScalar(l);
    const u = Math.abs(d.y) < 0.9 ? new V3(0, 1, 0).cross(d).normalize() : new V3(1, 0, 0).cross(d).normalize(); const w = new V3().crossVectors(d, u);
    const s = this.p.length / 3; const q = new V3();
    for (let j = 0; j <= n; j += 1) { const t = j / n * Math.PI * 2 + 0.785; q.copy(u).multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)); for (const e of [0, 1]) { const o = e ? b : a; this.vert(o.x + q.x * r, o.y + q.y * r, o.z + q.z * r, q.x, q.y, q.z, j / n * r * 6.28, e * l, k); } }
    for (let j = 0; j < n; j += 1) { const o = s + j * 2; this.i.push(o, o + 2, o + 3, o, o + 3, o + 1); }
  }
  lattice(k, p0, p1, w, h, step, r, up = new V3(0, 1, 0), rb = r * 0.6, tri = false, sides = 4) {
    const d = new V3().subVectors(p1, p0); const L = d.length(); d.normalize(); const s = new V3().crossVectors(d, up).normalize(); const u = new V3().crossVectors(s, d);
    const cs = tri ? [[-w / 2, 0], [w / 2, 0], [0, h]] : [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
    const at = (t, c) => p0.clone().addScaledVector(d, t).addScaledVector(s, c[0]).addScaledVector(u, c[1]); const n = Math.max(1, Math.round(L / step));
    cs.forEach((c) => this.rod(k, at(0, c), at(L, c), r, sides));
    for (let i = 0; i < n; i += 1) { const a = L * i / n; const b = L * (i + 1) / n; cs.forEach((c, j) => { const e = cs[(j + 1) % cs.length]; this.rod(k, at(a, c), at(a, e), rb, 4); if (i % 2) this.rod(k, at(a, c), at(b, e), rb, 4); else this.rod(k, at(a, e), at(b, c), rb, 4); }); }
  }
  done() {
    const g = new THREE.BufferGeometry(); const n = this.p.length / 3;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 4));
    g.setIndex(n > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1)); g.computeBoundingSphere();
    return g;
  }
}
export const v = (x, y, z) => new V3(x, y, z);
