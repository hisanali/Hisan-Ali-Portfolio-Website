// The same builder with cheaper bevels. A town has thousands of sills, boards and door frames: cutting
// their edges once, and letting the normals round them off, looks the same for well under half the triangles.

import * as THREE from 'three';
import { Builder, type PartOpts } from '../gfx/builder';

const SIDES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// Each corner of the box has three vertices, one lying on each face that meets there.
const corner = (sx: number, sy: number, sz: number, axis: number) => ((sx > 0 ? 1 : 0) + (sy > 0 ? 2 : 0) + (sz > 0 ? 4 : 0)) * 3 + axis;
const INDEX: number[] = [];
{
  const at: number[][] = [];
  for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) at.push([0, 1, 2].map(k => ((c >> k) & 1 ? 1 : -1) * (k === a ? 1 : 0.8)));
  const tri = (a: number, b: number, c: number) => {
    const [p, q, r] = [at[a], at[b], at[c]], u = q.map((v, i) => v - p[i]), w = r.map((v, i) => v - p[i]);
    const out = (u[1] * w[2] - u[2] * w[1]) * p[0] + (u[2] * w[0] - u[0] * w[2]) * p[1] + (u[0] * w[1] - u[1] * w[0]) * p[2];
    if (out > 0) INDEX.push(a, b, c); else INDEX.push(a, c, b);
  };
  const quad = (a: number, b: number, c: number, d: number) => { tri(a, b, c); tri(a, c, d); };
  for (const n of SIDES) {
    const axis = n.findIndex(Boolean), s = n[axis], q = (i: number, j: number) => { const v = [0, 0, 0]; v[axis] = s; v[(axis + 1) % 3] = i; v[(axis + 2) % 3] = j; return corner(v[0], v[1], v[2], axis); };
    quad(q(-1, -1), q(1, -1), q(1, 1), q(-1, 1));
  }
  for (let axis = 0; axis < 3; axis++) for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const a = (axis + 1) % 3, b = (axis + 2) % 3, v = (s: number, on: number) => { const p = [0, 0, 0]; p[axis] = s; p[a] = i; p[b] = j; return corner(p[0], p[1], p[2], on); };
    quad(v(-1, a), v(1, a), v(1, b), v(-1, b));
  }
  for (let c = 0; c < 8; c++) tri(c * 3, c * 3 + 1, c * 3 + 2);
}

function chamfered(w: number, h: number, d: number, r: number) {
  const pos = new Float32Array(72), nor = new Float32Array(72), half = [w / 2, h / 2, d / 2];
  for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) for (let k = 0; k < 3; k++) {
    const s = (c >> k) & 1 ? 1 : -1, i = (c * 3 + a) * 3 + k;
    pos[i] = s * (half[k] - (k === a ? 0 : r)); nor[i] = k === a ? s * 0.986 : s * 0.118;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(INDEX.slice());
  return g;
}

export class Lean extends Builder {
  override box(w: number, h: number, d: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    const r = o?.r ?? 0, least = Math.min(w, h, d);
    if (!r || r > 0.07) return super.box(w, h, d, color, x, y, z, o);
    if (least < 0.07) return super.box(w, h, d, color, x, y, z, { ...o, r: 0 });
    return this.custom(chamfered(w, h, d, Math.min(r, least / 2.4)), color, x, y + h / 2, z, o);
  }
}
