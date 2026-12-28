// Street trees: date palms and round-headed shade trees. Every one has its own height, lean and girth, worked out from where it stands, so the near tree and the picture of it far away agree.
import * as THREE from 'three';
import { still } from './cast.js';
import { rng } from './build-rng.js';
import { canvas } from './world.js';

const TAU = Math.PI * 2, V = THREE.Vector3;
/** how the tree at this spot grew */
export function grown(x, z) {
  const r = rng(Math.abs(Math.round(x * 31.7) * 71 + Math.round(z * 17.3) * 13) % 1e8 + 7), grove = x > -422 && x < -296 && z > 178, broad = !grove && r() < (z < 6 && z > -6 ? .3 : .5), young = r() < .2, a = r() * TAU, lean = (r() ** 2) * .15;
  return { broad, young, a, lean, turn: r() * TAU, form: Math.floor(r() * 3), h: broad ? young ? r.r(.5, .66) : r.r(.78, 1.42) : young ? r.r(2.3, 3.9) : r.r(5, 10.2), wide: broad ? r.r(.85, 1.25) : young ? r.r(.62, .85) : r.r(.88, 1.34), tall: r.r(.82, 1.15), bend: r() < .5 ? 1 : 0 };
}
const SHADE = [], LEAF = new WeakMap();
/** a leaf is lit the same from either side */
const even = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); };
const leafOf = m => { let q = LEAF.get(m); if (!q) { q = m.clone(); const f = m.onBeforeCompile; q.onBeforeCompile = (s, r) => { f.call(m, s, r); even(s); }; q.customProgramCacheKey = () => 'shade'; q.userData = m.userData; LEAF.set(m, q); } return q; };
/** three forms of one shade tree: a forked trunk and a head made of separate clumps, darker inside than out */
function shade(k) {
  if (SHADE[k]) return SHADE[k]; const r = rng(311 + k * 17), T = { p: [], n: [], u: [], c: [], i: [] }, L = { p: [], n: [], u: [], c: [], i: [] };
  const limb = (p, q, a, c) => { const m = 7, o = T.p.length / 3; for (const [P, R] of [[p, a], [q, c]]) for (let i = 0; i < m; i++) { const t = i / m * TAU; T.p.push(P[0] + Math.cos(t) * R, P[1], P[2] + Math.sin(t) * R); T.n.push(Math.cos(t), 0, Math.sin(t)); T.u.push(i / m, P[1]); const v = .48 + .16 * ((i * 5 % 7) / 7); T.c.push(v, v * .88, v * .74); } for (let i = 0; i < m; i++) { const j = (i + 1) % m; T.i.push(o + i, o + m + i, o + j, o + j, o + m + i, o + m + j); } };
  const fork = [r.r(-.25, .25), r.r(1.75, 2.2), r.r(-.25, .25)], n = 6 + k; limb([0, -.1, 0], fork, .17, .115);
  for (let i = 0; i < n; i++) { const top = i === 0, a = i * 2.4 + r() * .9, q = top ? .3 : r.r(.8, 1.65), C = [fork[0] + Math.cos(a) * q, fork[1] + (top ? 2.1 : r.r(.75, 1.7)), fork[2] + Math.sin(a) * q], R = r.r(.75, 1.15); limb(fork, [C[0], C[1] - .1, C[2]], .075, .022);
    for (let j = 0; j < 30; j++) { const t = r() * TAU, v = Math.acos(r.r(-.75, 1)), d = new V(Math.sin(v) * Math.cos(t), Math.cos(v) * .78, Math.sin(v) * Math.sin(t)), e = r.r(.55, 1.02), at = d.clone().multiplyScalar(R * e).add(new V(...C)), s = r.r(.3, .5), m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(r.r(-1.3, .4), r() * TAU, r() * TAU, 'YXZ')), o = L.p.length / 3, b = Math.sqrt((.42 + .62 * Math.max(0, e - .5) * 2) * (.82 + .3 * d.y) * r.r(.85, 1.1)); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = new V(x * s, y * s, 0).applyMatrix4(m).add(at); L.p.push(q.x, q.y, q.z); L.n.push(d.x, d.y + .35, d.z); L.u.push((x + 1) / 2, (y + 1) / 2); L.c.push(b * .66, b * .74, b * .50); } L.i.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  return SHADE[k] = [T, L].map(B => { const g = new THREE.BufferGeometry(); for (const [a, b, s] of [['position', 'p', 3], ['normal', 'n', 3], ['uv', 'u', 2], ['color', 'c', 3]]) g.setAttribute(a, new THREE.Float32BufferAttribute(B[b], s)); g.setIndex(B.i); return g; });
}
/** `parts` are the palm: its head, its trunks (straight and bent) and the material of its leaves */
export function plant(list, mats, { g, tg, lm }) {
  const out = new THREE.Group(), cell = new Map(); for (const q of list) { const t = grown(q[0], q[1]), k = `${Math.floor(q[0] / 90)} ${Math.floor(q[1] / 90)} ${t.broad ? 's' + t.form : t.bend}`; (cell.get(k) || cell.set(k, []).get(k)).push([q, t]); }
  const M = new THREE.Matrix4(), Qt = new THREE.Quaternion(), up = new V(0, 1, 0), one = n => new THREE.InstancedMesh(...n), set = o => { o.receiveShadow = o.castShadow = true; still(o); o.computeBoundingSphere(); out.add(o); };
  for (const L of cell.values()) { const f = L[0][1]; if (f.broad) { const [a, b] = shade(f.form), A = one([a, mats.plain, L.length]), B = one([b, leafOf(mats.spray), L.length]); L.forEach(([[x, z, y = 0], t], i) => { Qt.setFromAxisAngle(up, t.turn); M.compose(new V(x, y, z), Qt, new V(t.h * t.wide, t.h * t.tall, t.h * t.wide)); A.setMatrixAt(i, M); B.setMatrixAt(i, M); }); set(A); set(B); continue; }
    const A = one([g, leafOf(lm), L.length]), T = one([tg[f.bend], mats.plain, L.length]); L.forEach(([[x, z, y = 0], t], i) => { const tip = new THREE.Quaternion().setFromAxisAngle(new V(Math.cos(t.a), 0, Math.sin(t.a)), t.lean), k = t.young ? 1.15 : .8 + .045 * t.h; Qt.setFromAxisAngle(up, t.turn).premultiply(tip); T.setMatrixAt(i, M.compose(new V(x, y, z), Qt, new V(k, t.h, k))); const top = new V(t.bend * BEND * k, t.h, 0).applyQuaternion(Qt); A.setMatrixAt(i, M.compose(new V(x + top.x, y + top.y - .05, z + top.z), Qt.clone().multiply(new THREE.Quaternion().setFromAxisAngle(up, t.turn * 3)), new V(t.wide, t.wide * t.tall, t.wide))); }); set(T); set(A); }
  out.userData.mat = lm; return out;
}
export const BEND = .62;
const cross = (w, h) => { const g = new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), H = g.clone().rotateY(Math.PI / 2), n = g.attributes, m = H.attributes, o = new THREE.BufferGeometry(); for (const k of ['position', 'uv']) o.setAttribute(k, new THREE.Float32BufferAttribute([...n[k].array, ...m[k].array], n[k].itemSize)); o.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 24 }, (_, i) => i % 3 === 1 ? 1 : 0), 3)); o.setIndex([...g.index.array, ...[...H.index.array].map(v => v + 4)]); return o; };
/** trees far away: two crossed pictures each, one mesh a kind for the whole city */
export function farTrees(list) {
  const r = rng(3), palm = canvas(128, (g, s) => { g.clearRect(0, 0, s, s); g.strokeStyle = '#6a5236'; g.lineWidth = 4; g.beginPath(); g.moveTo(s / 2, s); g.quadraticCurveTo(s * .47, s * .6, s / 2, s * .3); g.stroke(); for (let i = 0; i < 22; i++) { const a = -.5 + i / 21 * (Math.PI + 1) + r.r(-.1, .1), l = s * r.r(.34, .46); g.strokeStyle = ['#53683a', '#657a47', '#475d35'][i % 3]; g.lineWidth = 5; g.beginPath(); g.moveTo(s / 2, s * .3); g.quadraticCurveTo(s / 2 + Math.cos(a) * l * .6, s * .3 - Math.sin(a) * l * .5 - 6, s / 2 + Math.cos(a) * l, s * .34 - Math.sin(a) * l * .35 + l * .28); g.stroke(); } }, true, false);
  const leafy = canvas(128, (g, s) => { g.clearRect(0, 0, s, s); g.strokeStyle = '#5f4f3e'; g.lineWidth = 6; g.beginPath(); g.moveTo(s / 2, s); g.lineTo(s * .49, s * .5); g.stroke(); for (let i = 0; i < 260; i++) { const k = i % 7, a = k * 2.4, d = k ? s * .22 : 0, x = s / 2 + Math.cos(a) * d + r.r(-1, 1) * s * .19, y = s * .33 + Math.sin(a) * d * .7 + r.r(-1, 1) * s * .15, v = 1 - i / 900 - y / s * .5; g.fillStyle = `rgb(${112 * v + 18 | 0},${134 * v + 16 | 0},${74 * v + 10 | 0})`; g.beginPath(); g.ellipse(x, y, r.r(3, 8), r.r(2, 6), r() * 3, 0, 7); g.fill(); } }, true, false);
  const out = new THREE.Group(), where = new Map(), kinds = [[palm, cross(6.4, 8.6), list.filter(q => !grown(q[0], q[1]).broad)], [leafy, cross(5.2, 5.4), list.filter(q => grown(q[0], q[1]).broad)]]; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new V(0, 1, 0);
  for (const [map, geo, l] of kinds) { const f = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ map, alphaTest: .35, side: THREE.DoubleSide, roughness: 1 }), l.length); f.frustumCulled = false; f.material.onBeforeCompile = even; f.material.customProgramCacheKey = () => 'far tree'; l.forEach((q, i) => where.set(q, [f, i])); out.add(f); }
  out.userData.show = (q, on) => { const [f, i] = where.get(q), t = grown(q[0], q[1]), k = on ? 1 : 0, y = t.broad ? t.h * t.tall : t.h / 6.1; f.setMatrixAt(i, M.compose(new V(q[0], on ? 0 : -20, q[1]), Q.setFromAxisAngle(up, t.turn), new V(k * t.wide * (t.broad ? t.h : 1), k * y, k * t.wide * (t.broad ? t.h : 1)))); f.instanceMatrix.needsUpdate = true; }; for (const q of list) out.userData.show(q, 1); return out;
}
