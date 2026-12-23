// Small geometry kit: build parts, tint them, merge them into single draw calls.
import * as THREE from '/templates/lib/three.module.min.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const v3 = V;
export function tube(points, radius, sides = 8, steps) {
  const c = points.length > 2 ? new THREE.CatmullRomCurve3(points) : new THREE.LineCurve3(points[0], points[1]);
  return new THREE.TubeGeometry(c, steps || (points.length > 2 ? points.length * 5 : 1), radius, sides, false);
}
// A limb: tapered, rounded at both ends.
export function limb(a, b, ra, rb, sides = 14) {
  const len = a.distanceTo(b), pts = []; for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(t) * ra, -Math.cos(t) * ra)); }
  for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(t) * rb, len + Math.sin(t) * rb)); }
  const g = new THREE.LatheGeometry(pts, sides); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); g.translate(a.x, a.y, a.z); return g;
}
export function merge(parts) {
  const P = [], N = [], C = [], U = []; const col = new THREE.Color();
  for (const [g0, color] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0; if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, uv = g.attributes.uv; if (color !== undefined) col.set(color);
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); c ? C.push(c.getX(i), c.getY(i), c.getZ(i)) : C.push(col.r, col.g, col.b); uv ? U.push(uv.getX(i), uv.getY(i)) : U.push(0, 0); }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); return o;
}
export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
