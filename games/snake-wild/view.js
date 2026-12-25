import * as THREE from 'three';
import { smooth } from './util.js';

/* ---------- Where a bite can really be seen from ---------- */
const V = new THREE.Vector3(), E = new THREE.Vector3(), D = new THREE.Vector3();

// Marks points over the bitten stretch of skin, then answers for any eye: what share of them faces it with nothing in the way.
export function bite(python, croc, at, terrain, around) {
  const p = python, pts = [], here = p.s[at], mid = (2.5 - around) * 1.257;
  for (const o of [-.62, -.46, -.32, -.16, 0, .16, .32, .46, .62]) {
    let j = at; const s = here + o * p.r[at] / .45; while (j > 2 && p.s[j] > s) j--; while (j < p.rings - 3 && p.s[j] < s) j++;
    const k = j * 3, tx = p.c[k + 3] - p.c[k - 3], ty = p.c[k + 4] - p.c[k - 2], tz = p.c[k + 5] - p.c[k - 1], l = Math.hypot(tx, tz) || 1, L = Math.hypot(l, ty), sx = -tz / l, sz = tx / l, ux = -tx * ty / l / L, uy = l / L, uz = -tz * ty / l / L;
    for (let i = 0; i < 9; i++) { const a = mid + (i / 8 - .5) * 2.4, c = Math.cos(a), q = Math.sin(a), nx = ux * c + sx * q, ny = uy * c, nz = uz * c + sz * q, r = p.r[j] * 1.02; pts.push({ x: p.c[k] + nx * r, y: p.c[k + 1] + ny * r, z: p.c[k + 2] + nz * r, nx, ny, nz, w: Math.exp(-(((a - mid) / .8) ** 2)) * (Math.abs(o) > .3 ? 1 : .4) }); }
  }
  const body = croc.box.map(([bone, w, y0, y1, z0, z1]) => ({ inv: new THREE.Matrix4().copy(croc.bones[bone].matrix).invert(), lo: [-w, y0, z0], hi: [w, y1, z1] }));
  for (const b of body) b.at = pts.map((q) => V.set(q.x, q.y, q.z).applyMatrix4(b.inv).toArray());
  const coils = []; for (let j = 0; j <= p.rings; j += 3) if (Math.abs(p.s[j] - here) > .9 + p.r[at]) coils.push(j);
  const total = pts.reduce((n, q) => n + q.w, 0);
  return (x, y, z) => {
    for (const b of body) b.eye = E.set(x, y, z).applyMatrix4(b.inv).toArray(b.eye || []);
    const near = coils.filter((j) => { const k = j * 3; return p.r[j] > .06 && (p.c[k] - x) ** 2 + (p.c[k + 2] - z) ** 2 < 40; }); let seen = 0;
    for (let n = 0; n < pts.length; n++) {
      const q = pts[n]; D.set(x - q.x, y - q.y, z - q.z); const l = D.length(), face = (D.x * q.nx + D.y * q.ny + D.z * q.nz) / l; if (face < .12) continue; let hidden = false;
      for (const b of body) { const o = b.at[n]; let t0 = 0, t1 = 1; for (let i = 0; i < 3 && t0 <= t1; i++) { const d = b.eye[i] - o[i] || 1e-9, a = (b.lo[i] - o[i]) / d, c = (b.hi[i] - o[i]) / d; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); } if (t0 <= t1) { hidden = true; break; } }
      if (hidden) continue;
      for (const j of near) { const k = j * 3, vx = p.c[k] - q.x, vy = p.c[k + 1] - q.y, vz = p.c[k + 2] - q.z, t = (vx * D.x + vy * D.y + vz * D.z) / l; if (t > 0 && t < l && vx * vx + vy * vy + vz * vz - t * t < p.r[j] ** 2) { hidden = true; break; } }
      if (!hidden) seen += q.w * smooth(.12, .5, face);
    }
    for (let t = .35; t <= 1.01; t += .13) { const X = pts[40].x + (x - pts[40].x) * t, Z = pts[40].z + (z - pts[40].z) * t, Y = pts[40].y + (y - pts[40].y) * t; if (terrain.groundHeight(X, Z) > Y - .1) seen *= .3; seen *= .15 + .85 * smooth(-.05, .5, terrain.still(X, Z)); }
    return seen / total;
  };
}
