// Geometry kit: small builders, and a bin that merges everything of one material into one draw.
import { BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, CylinderGeometry, Euler, ExtrudeGeometry, LatheGeometry, Matrix4, Mesh, Path, Quaternion, Shape, TubeGeometry, Vector2, Vector3 } from 'three';

const V = (x, y, z) => new Vector3(x, y, z);
export function rbox(w, h, d, r = 0.05, n = 3) { // box with rounded edges; n odd, 1 for plain corners
  if (n === 1) return new BoxGeometry(w, h, d);
  const g = new BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, m = g.attributes.normal, e = 0.5 / n, v = V(), b = V(w / 2 - r, h / 2 - r, d / 2 - r), s = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); s.set(Math.sign(v.x), Math.sign(v.y), Math.sign(v.z)); v.x -= s.x * e; v.y -= s.y * e; v.z -= s.z * e; v.normalize(); m.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, b.x * s.x + v.x * r, b.y * s.y + v.y * r, b.z * s.z + v.z * r); }
  return g;
}
export const cyl = (r, h, n = 14, r2 = r) => new CylinderGeometry(r2, r, h, n);
export const lathe = (pts, n = 32) => new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), n);
export function tube(pts, r, n = 8, per = 5, closed = false, tension = 0.5) { const c = new CatmullRomCurve3(pts.map(p => V(...p)), closed, 'catmullrom', tension); return new TubeGeometry(c, (pts.length - 1) * per, r, n, closed); }
export function rod(a, b, r, n = 8) { const A = V(...a), B = V(...b), g = new CylinderGeometry(r, r, A.distanceTo(B), n); return g.applyQuaternion(new Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize())).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); }
export function plate(pts, t, bevel = 0.04, holes = [], seg = 2) { // flat shape in xy with softened edges, centred on z
  const s = new Shape(pts.map(p => new Vector2(p[0], p[1]))); for (const h of holes) s.holes.push(new Path(h.map(p => new Vector2(p[0], p[1]))));
  return new ExtrudeGeometry(s, { depth: Math.max(1e-3, t - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: seg, curveSegments: 12 }).translate(0, 0, -t / 2 + bevel);
}
export const ring = (r, n, a0 = 0, sx = 1) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2; return [Math.cos(a) * r * sx, Math.sin(a) * r]; });
export function deform(g, f) { const p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
export function crown(g, f) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + f(p.getX(i), p.getZ(i))); return g; } // gentle lift that keeps the edge shading

const M = new Matrix4(), Q = new Quaternion(), E = new Euler();
export class Bin {
  constructor() { this.m = new Map(); }
  add(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { if (rx || ry || rz || s !== 1) g.applyMatrix4(M.compose(V(0, 0, 0), Q.setFromEuler(E.set(rx, ry, rz)), V(s, s, s))); g.translate(x, y, z); let l = this.m.get(mat); if (!l) this.m.set(mat, l = []); l.push(g); return this; }
  // the same part on both sides of the truck: f(side) with side -1 (left) and 1 (right)
  pair(f) { f(-1); f(1); return this; }
  build(parent, { cast = true, receive = true } = {}) { const out = []; for (const [mat, l] of this.m) { const m = new Mesh(merge(l), mat); m.castShadow = cast && !mat.transparent; m.receiveShadow = receive && !mat.transparent; if (mat.transparent) m.renderOrder = 2; m.name = mat.name; parent.add(m); out.push(m); } this.m.clear(); return out; }
}
export function merge(list) {
  let n = 0, k = 0; for (const g of list) { n += g.attributes.position.count; k += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), I = n > 65535 ? new Uint32Array(k) : new Uint16Array(k); let a = 0, b = 0;
  for (const g of list) { const p = g.attributes.position, c = p.count; P.set(p.array, a * 3); N.set(g.attributes.normal.array, a * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, a * 2); if (g.index) { const x = g.index.array; for (let i = 0; i < x.length; i++) I[b + i] = x[i] + a; b += x.length; } else { for (let i = 0; i < c; i++) I[b + i] = a + i; b += c; } a += c; g.dispose(); }
  const o = new BufferGeometry(); o.setAttribute('position', new BufferAttribute(P, 3)); o.setAttribute('normal', new BufferAttribute(N, 3)); o.setAttribute('uv', new BufferAttribute(U, 2)); o.setIndex(new BufferAttribute(I, 1)); return o;
}
export const mirrorZ = g => { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { p.setZ(i, -p.getZ(i)); n.setZ(i, -n.getZ(i)); } if (g.index) { const x = g.index.array; for (let i = 0; i < x.length; i += 3) { const t = x[i]; x[i] = x[i + 1]; x[i + 1] = t; } } else for (const a of Object.values(g.attributes)) { const s = a.itemSize, r = a.array; for (let i = 0; i < a.count; i += 3) for (let k = 0; k < s; k++) { const t = r[i * s + k]; r[i * s + k] = r[(i + 1) * s + k]; r[(i + 1) * s + k] = t; } } return g; };
