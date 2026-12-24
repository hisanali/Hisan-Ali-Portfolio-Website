// The real sole against the real ground: every shoe vertex, skinned like the renderer does it.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { read } from '../src/unpack.js';
import { qmul, qrot, qconj } from '../src/math.js';
import { height, STAIR } from '../src/ground.js';
const p = read(new Uint8Array(gunzipSync(readFileSync(new URL('../assets/hero.bin', import.meta.url))))), h = p.head, n = h.v, P = p.i16(n, 3); p.i8(n, 3); p.i16(n, 2); const J = p.i8(n, 4), W = p.i8(n, 4), K = p.raw(n);
const wq = [], wp = []; h.bones.forEach((_, i) => { const q = h.par[i]; if (q < 0) { wq[i] = h.rot[i]; wp[i] = h.pos[i]; } else { wq[i] = qmul(wq[q], h.rot[i]); wp[i] = qrot(wq[q], h.pos[i]).map((v, k) => v + wp[q][k]); } });
export const verts = []; for (let i = 0; i < n; i++) if (K[i] === 2) { const v = [0, 1, 2].map(c => h.lo[c] + (P[i * 3 + c] & 65535) / 65535 * (h.hi[c] - h.lo[c])), b = []; for (let c = 0; c < 4; c++) if (W[i * 4 + c] & 255) { const j = J[i * 4 + c] & 255; b.push([h.bones[j], (W[i * 4 + c] & 255) / 255, qrot(qconj(wq[j]), v.map((a, k) => a - wp[j][k]))]); } verts.push({ side: v[0] > 0 ? 0 : 1, b, v }); }
/** deepest point of each shoe inside the ground, and how high the lowest point sits, in cm */
export function shoes(m) {
  const deep = [0, 0], low = [99, 99];
  for (const { side, b } of verts) {
    const v = [0, 0, 0]; for (const [name, w, o] of b) { const j = m.ix[name], q = qrot(m.wq[j], o); for (let k = 0; k < 3; k++) v[k] += w * (q[k] + m.wp[j][k]); }
    const g = height(v[0], v[2]); let d = g - v[1]; low[side] = Math.min(low[side], -d); if (d > .02) for (const e of [.01, .02, .03, .05]) for (const s of [-e, e]) if (height(v[0] + s, v[2]) < v[1] + .012 || height(v[0], v[2] + s) < v[1] + .012) d = Math.min(d, e); // grazing the face of a step counts by how far in it is
    deep[side] = Math.max(deep[side], d);
  }
  return { deep: deep.map(v => v * 100), low: low.map(v => v * 100) };
}
