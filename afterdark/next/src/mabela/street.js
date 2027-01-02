// Al Ma'bela as it stands when you arrive: the land, Bella's showroom, and the light copy of everything else.
import { facings } from './mosque.js';
import * as THREE from 'three';
import { Build } from '../build.js';
import { rooms } from '../indoors.js';
import { WIND } from '../props.js';
import './rooms.js';
import { signSheet } from './signs.js';
import { terrain } from './ground-draw.js';
import { materials, outside } from './bella.js';
import { rowMaterials } from './row.js';
import { nextMaterials } from './row2.js';
import { wayMaterials } from './row3.js';
import { duneMaterials } from './row4.js';
import { westMaterials } from './row5.js';
import { autoMaterials } from './row6.js';
import { duoMaterials } from './row7.js';
import { halbMaterials } from './row8.js';
import { brilMaterials } from './row9.js';
import { nearMaterials } from './near.js';
import { nighMaterials } from './near2.js';
import { noonMaterials } from './near3.js';
import { duskMaterials } from './row10.js';
import { gravelMaterials } from './row11.js';
import { brilliant } from './brilliant.js';
import { indoorMaterials } from './lamplit.js';
import { HUSH } from '../world.js';
import { showroom } from './showroom.js';
import { skyline } from './districts.js';

export function core(W) { HUSH.value = .22; W.m.front = W.m.glass.clone(); W.m.front.color.set(0x2a3335); W.m.front.userData.noCast = 1; W.scene.add(W.town = new THREE.Group()); materials(W); rowMaterials(W); nextMaterials(W); wayMaterials(W); duneMaterials(W); westMaterials(W); autoMaterials(W); duoMaterials(W); halbMaterials(W); brilMaterials(W); nearMaterials(W); indoorMaterials(W); nighMaterials(W); noonMaterials(W); duskMaterials(W); gravelMaterials(W); for (const n of ['west', 'auto', 'duo', 'halb', 'bril', 'near', 'nigh', 'noon', 'dusk', 'grav']) W.lamplit.push([W.m[n], 1.5], [W.m[n + 'up'], 1.5]); facings(W); terrain(W, W.tier); if (W.seaMesh) W.seaMesh.visible = false; }
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return (s - Math.floor(s)) * Math.PI * 2; };
/** gradient noise, about -.7 to .7 */
const vn = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, g = (a, b) => { const h = hash(i + a, j + b); return Math.cos(h) * (u - a) + Math.sin(h) * (v - b); }, s = u * u * u * (u * (u * 6 - 15) + 10), t = v * v * v * (v * (v * 6 - 15) + 10); return (g(0, 0) * (1 - s) + g(1, 0) * s) * (1 - t) + (g(0, 1) * (1 - s) + g(1, 1) * s) * t; };
const ridged = (x, z, n = 5) => { const wx = x + vn(x * .7 + 9, z * .7) * .9, wz = z + vn(x * .7, z * .7 + 5) * .9; let a = .5, f = 1, s = 0, p = 1; for (let i = 0; i < n; i++) { const q = vn(wx * f + i * 7.3, wz * f - i * 3.1) * 1.5, r = 1 - Math.sqrt(q * q + .004); s += r * r * a * p; p = .25 + r * .75; a *= .47; f *= 2.13; } return s; };
/** low bare hills on the skyline, turned to face the town */
function hills(W, cx, cz, ry, w, d, h, nx, nz, sd, col, edge) {
  const g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2), P = g.attributes.position, U = g.attributes.uv, C = new Uint8Array(P.count * 3), e = (v, k) => { const q = Math.min(1, Math.max(0, (1 - Math.abs(v)) / k)); return q * q * (3 - 2 * q); };
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), k = e(x / w * 2, edge) * e(z / d * 2, edge * 1.6); P.setY(i, (ridged(x / 210 + sd, z / 170 - sd, 6) * .85 + .1) * k * h - 3); U.setXY(i, x + z * .35, z * .5); } g.computeVertexNormals(); const N = g.attributes.normal, c = new THREE.Color(col); for (let i = 0; i < P.count; i++) [c.r, c.g, c.b].forEach((v, j) => { C[i * 3 + j] = 255 * Math.sqrt(Math.min(1, v * (.7 + .34 * N.getY(i)))); });
  g.setAttribute('color', new THREE.BufferAttribute(C, 3, true)); const m = new THREE.Mesh(g, W.m.rock); m.position.set(cx, 0, cz); m.rotation.y = ry; m.updateMatrix(); m.matrixAutoUpdate = false; W.town.add(m);
}
const LIVE = [];
export function* dressing(W, tier) {
  W.m.sign.map = signSheet(W.tier); W.signs = W.m.sign.map.done; W.m.sign.emissiveMap = W.m.sign.map; W.m.sign.needsUpdate = true; yield; const b = new Build(); yield* outside(b); b.at(null); b.done(W.town, W.m, { cell: 200 }); yield; showroom(W, LIVE); yield; brilliant(W, LIVE); yield; W.marks(); yield* skyline(W);
  // the mountains stand to the south, which here is mostly down the main street towards -x
  if(globalThis.mabelaSurvey)return; // The original backdrop crosses playable roads.
  hills(W, -2350, 640, 1.2, 2700, 420, 118, tier ? 150 : 90, 20, 8.4, 0x978a80, .3); yield; hills(W, -1250, 1890, .55, 1500, 300, 62, tier ? 90 : 50, 14, 5.1, 0x9a8d80, .5); yield;
}
export function* goods() { yield; }
export function animate(W, dt, people) {
  const P = people[0]; rooms(P); WIND.value += dt;
  for (const g of W.rooms || []) { const d = Math.hypot(P.x - g.userData.at[0], P.z - g.userData.at[1]), q = W.tier || d < 15; g.visible = d < 190; if (g.userData.cast !== q) { g.userData.cast = q; g.traverse(o => { if (o.isMesh && (o.userData.cs ??= o.castShadow)) o.castShadow = !!q; }); } }
  for (const d of LIVE) { let n = W.eye ? Math.hypot(W.eye.x - d.x, W.eye.z - d.z) + .7 : 9; for (const p of d.own ? [P] : people) n = Math.min(n, Math.hypot(p.x - d.x, p.z - d.z)); const goal = n < 2.1 ? 1 : 0; if (d.k !== goal || !d.done) { d.k += Math.sign(goal - d.k) * Math.min(Math.abs(goal - d.k), dt * 1.9); d.set(d.k * d.k * (3 - 2 * d.k)); d.done = d.k === goal; } }
}
