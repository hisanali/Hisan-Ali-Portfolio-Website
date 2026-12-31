// Gathers thousands of small faces into a few meshes. Everything goes through one placement matrix, so a building can face any way.
import * as THREE from 'three';
import { still } from './cast.js';
import { paneUV, paneCol } from './surface.js';
const V = THREE.Vector3, N0 = new V(), C0 = new THREE.Color(), T0 = new V(), A0 = new V(), B0 = new V();
export { rng } from './build-rng.js';
export const place = (x, y, z, ry = 0, s = 1) => new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), ry), Array.isArray(s) ? new V(...s) : new V(s, s, s));
const QUAD = [[0, 0], [1, 0], [1, 1], [0, 1]];
/** bars, frames and wires thinner than your little finger go in meshes of their own, and only those near the eye are drawn */
/* '~' on a material's name: drawn close to; '+': a little further, for spindles, slats and the like */
const SMALL = m => m.endsWith('~') || m.endsWith('+'), FINE = new Set(), BALL = new THREE.Sphere(); const thin = (a, b, c) => a + b + c - Math.max(a, b, c) - Math.min(a, b, c) < .056, BOLD = { setts: 1, neon: 1, glow: 1, pane: 1, win: 1, paint: 1, pave: 1, road: 1, sand: 1, glass: 1, tint: 1 };
export const far = (o, d) => { o.userData.reach = d; FINE.add(o); };
export const trim = (eye, reach, shade = 0) => { for (const o of FINE) { if (!o.parent) { FINE.delete(o); continue; } const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); BALL.copy(g.boundingSphere); if (o.parent.matrixWorld) BALL.applyMatrix4(o.matrixWorld); const d = BALL.center.distanceTo(eye) - BALL.radius; o.visible = d < (o.userData.reach || reach); if (shade && (o.userData.cs ??= o.castShadow)) o.castShadow = d < shade; } };
export class Build {
  constructor() { this.b = {}; this.M = null; this.R = null; }
  /** draw everything from here on in this frame; null for world space */
  at(m) { this.M = m; this.R = m ? new THREE.Matrix3().getNormalMatrix(m) : null; return this; }
  bin(m) { return this.b[m] ||= { p: [], n: [], u: [], c: [], i: [] }; }
  /** corners as plain [x,y,z], anticlockwise from the front */
  quad(m, a, b, c, d, col = 0xffffff, uv) {
    const B = this.bin(m), k = B.p.length / 3, P = [a, b, c, d]; N0.crossVectors(A0.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]), B0.set(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize(); const many = Array.isArray(col); if (!many) C0.set(col); const ax = Math.abs(N0.x), ay = Math.abs(N0.y);
    const n = this.R ? T0.copy(N0).applyMatrix3(this.R).normalize() : N0, nx = n.x, ny = n.y, nz = n.z; for (let i = 0; i < 4; i++) { const v = P[i]; if (many) C0.set(col[i]); if (uv) B.u.push(...(uv === 1 ? QUAD : uv)[i]); else if (ay > .7) B.u.push(v[0], -v[2]); else if (ax > .7) B.u.push(v[2], v[1]); else B.u.push(v[0], v[1]); if (this.M) { A0.set(v[0], v[1], v[2]).applyMatrix4(this.M); B.p.push(A0.x, A0.y, A0.z); } else B.p.push(v[0], v[1], v[2]); B.n.push(nx, ny, nz); B.c.push(C0.r, C0.g, C0.b); }
    B.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  /** skip: letters of faces nobody can see: t b n(-z) s(+z) e(+x) w(-x) */
  box(m, x0, x1, y0, y1, z0, z1, col, skip = '') {
    if (this.edge != null && Math.abs(z1) < .02 && (x0 < -.001 || x1 > this.edge + .001)) skip = skip.replace('s', ''); // trim that sticks out past a building's corner is seen from the alley too
    if (!BOLD[m] && !SMALL(m) && thin(x1 - x0, y1 - y0, z1 - z0)) m += '~';
    const q = (s, a, b, c, d) => { if (!skip.includes(s)) this.quad(m, a, b, c, d, col); };
    q('t', [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); q('b', [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); q('s', [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); q('n', [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); q('e', [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); q('w', [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
  }
  flat(m, x0, x1, z0, z1, y, col, uv) { this.quad(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], col, uv); }
  /** a face looking towards -z */
  face(m, x0, x1, y0, y1, z, col, uv) { this.quad(m, [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], col, uv); }
  /** a window looking towards -z with a room behind it. type: 0 dark, 1 lit home, 2 shop, 3 hall */
  pane(x0, x1, y0, y1, z, type, n, sells) { const c = paneUV(x1 - x0, y1 - y0); this.face('pane', x0, x1, y0, y1, z, paneCol(type, n, sells), [c(1, 0), c(0, 0), c(0, 1), c(1, 1)]); }
  geo(m, g, col = 0xffffff, mat) {
    if (mat) g.applyMatrix4(mat); if (this.M) g.applyMatrix4(this.M); const B = this.bin(m), k = B.p.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; C0.set(col);
    for (let i = 0; i < P.count; i++) { B.p.push(P.getX(i), P.getY(i), P.getZ(i)); B.n.push(N.getX(i), N.getY(i), N.getZ(i)); B.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); B.c.push(C0.r, C0.g, C0.b); } if (g.index) for (const i of g.index.array) B.i.push(k + i); else for (let i = 0; i < P.count; i++) B.i.push(k + i);
  }
  cyl(m, x, y, z, r0, r1, h, n, col) { if (!BOLD[m] && !SMALL(m) && Math.max(r0, r1) < .028) m += '~'; this.geo(m, new THREE.CylinderGeometry(r1, r0, h, n, 1), col, place(x, y + h / 2, z)); }
  /** keep the slender parts with the rest: for things that are cloned or move */
  whole() { for (const k of Object.keys(this.b)) if (SMALL(k)) { const A = this.b[k], B = this.bin(k.slice(0, -1)), o = B.p.length / 3; for (const q of 'pnuc') for (const v of A[q]) B[q].push(v); for (const i of A.i) B.i.push(i + o); delete this.b[k]; } return this; }
  /** one mesh per material, cut into pieces `cell` metres long so what is behind you costs nothing */
  done(parent, mats, { cast = true, cell = 0, moves = 0 } = {}) {
    const wide = cell;
    const made = []; for (const [name, B] of Object.entries(this.b)) {
      const fine = SMALL(name), m = fine ? name.slice(0, -1) : name; if (fine) cell = Math.min(cell || 50, 50); else cell = wide;
      const bins = new Map(); if (cell) for (let t = 0; t < B.i.length; t += 3) { const v = B.i[t] * 3, k = Math.floor(B.p[v] / cell) * 1000 + Math.floor(B.p[v + 2] / cell); let q = bins.get(k); if (!q) bins.set(k, q = []); q.push(B.i[t], B.i[t + 1], B.i[t + 2]); } else bins.set(0, B.i);
      for (const ix of bins.values()) {
        const g = new THREE.BufferGeometry(); let p = B.p, n = B.n, u = B.u, c = B.c, id = ix; if (bins.size > 1) { const map = new Map(); p = []; n = []; u = []; c = []; id = ix.map(v => { let k = map.get(v); if (k === undefined) { k = map.size; map.set(v, k); p.push(B.p[v * 3], B.p[v * 3 + 1], B.p[v * 3 + 2]); n.push(B.n[v * 3], B.n[v * 3 + 1], B.n[v * 3 + 2]); u.push(B.u[v * 2], B.u[v * 2 + 1]); c.push(B.c[v * 3], B.c[v * 3 + 1], B.c[v * 3 + 2]); } return k; }); }
        const cnt = p.length / 3, nn = new Int8Array(cnt * 3), cc = new Uint8Array(cnt * 3); for (let i = 0; i < cnt * 3; i++) { nn[i] = Math.round(n[i] * 127); cc[i] = Math.round(Math.sqrt(Math.min(1, c[i])) * 255); } // colour kept as a square root, undone in the shader
        g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3, true)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('color', new THREE.BufferAttribute(cc, 3, true)); g.setIndex(id);
        const o = new THREE.Mesh(g, mats[m]); o.receiveShadow = true; if (!moves) still(o, fine); o.castShadow = cast && !mats[m].userData.noCast; o.matrixAutoUpdate = false; parent.add(o); made.push(o); if (fine) { o.userData.fine = 1; if (name.endsWith('+')) o.userData.reach = 62; FINE.add(o); }
      }
    } this.b = {}; return made;
  }
}
/** join small still meshes that share a material and a neighbourhood, one join at a time; `skip` holds the ones something else keeps a hand on */
export function* fuse(parent, mats, cell, skip) {
  const own = new Set(Object.values(mats)), sets = new Map(); for (const o of parent.children) { const g = o.geometry; if (!o.isMesh || o.isInstancedMesh || !own.has(o.material) || skip.has(o) || o.userData.fine || !g.index || o.children.length || !g.attributes.color || !(g.attributes.normal.array instanceof Int8Array)) continue; g.computeBoundingSphere(); const c = g.boundingSphere; if (c.radius > cell) continue; const k = [o.material.uuid, o.castShadow, o.receiveShadow, Math.floor(c.center.x / cell), Math.floor(c.center.z / cell)].join(); let s = sets.get(k); if (!s) sets.set(k, s = []); s.push(o); }
  for (const s of sets.values()) { if (s.length < 2) continue; const nv = s.reduce((a, o) => a + o.geometry.attributes.position.count, 0), ni = s.reduce((a, o) => a + o.geometry.index.count, 0), g = new THREE.BufferGeometry(), ix = new (nv > 65535 ? Uint32Array : Uint16Array)(ni); for (const [k, T, n, norm] of [['position', Float32Array, 3], ['normal', Int8Array, 3, 1], ['uv', Float32Array, 2], ['color', Uint8Array, 3, 1]]) { const a = new T(nv * n); let at = 0; for (const o of s) { a.set(o.geometry.attributes[k].array, at); at += o.geometry.attributes[k].array.length; } g.setAttribute(k, new THREE.BufferAttribute(a, n, !!norm)); } let at = 0, v = 0; for (const o of s) { const q = o.geometry.index.array; for (let i = 0; i < q.length; i++) ix[at++] = q[i] + v; v += o.geometry.attributes.position.count; } g.setIndex(new THREE.BufferAttribute(ix, 1)); const m = new THREE.Mesh(g, s[0].material); m.castShadow = s[0].castShadow; m.receiveShadow = s[0].receiveShadow; still(m); m.matrixAutoUpdate = false; parent.add(m); for (const o of s) { parent.remove(o); o.geometry.dispose(); } yield; }
}
