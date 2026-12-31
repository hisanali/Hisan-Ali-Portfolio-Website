// From a solid to triangles: a net of small quads drawn over the surface, pulled exactly onto it, then thinned out.
import { MeshoptSimplifier } from 'meshoptimizer';

/** `box` = [x0, y0, z0, x1, y1, z1], `h` = how fine. Gives positions, outward normals and triangles. */
export function skinOver(f, box, h, loose = 1.6) {
  const nx = Math.ceil((box[3] - box[0]) / h) + 1, ny = Math.ceil((box[4] - box[1]) / h) + 1, nz = Math.ceil((box[5] - box[2]) / h) + 1, at = (i, j, k) => i + nx * (j + ny * k);
  const d = new Float32Array(nx * ny * nz).fill(1e9), B = 8, reach = B * h * Math.sqrt(3) / 2;
  // Only the blocks the surface passes through are looked at closely.
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const m = f(box[0] + (i + B / 2) * h, box[1] + (j + B / 2) * h, box[2] + (k + B / 2) * h), skip = Math.abs(m) > reach * loose + h;
    for (let c = k; c < Math.min(nz, k + B); c++) for (let b = j; b < Math.min(ny, j + B); b++) for (let a = i; a < Math.min(nx, i + B); a++) d[at(a, b, c)] = skip ? m : f(box[0] + a * h, box[1] + b * h, box[2] + c * h);
  }
  const cell = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = [], edges = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], v = new Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = at(i, j, k); let mask = 0;
    for (let c = 0; c < 8; c++) { v[c] = d[o + (c & 1) + (c & 2 ? nx : 0) + (c & 4 ? nx * ny : 0)]; if (v[c] < 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of edges) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    cell[o] = pos.length / 3; pos.push(box[0] + (i + x / n) * h, box[1] + (j + y / n) * h, box[2] + (k + z / n) * h);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = at(i, j, k), a = d[o] < 0, put = (b, u, w) => { if (b === a) return; const q = [cell[o], cell[o - u], cell[o - u - w], cell[o - w]]; if (q.includes(-1)) return; if (a) tri.push(q[0], q[1], q[2], q[0], q[2], q[3]); else tri.push(q[0], q[2], q[1], q[0], q[3], q[2]); };
    put(d[o + 1] < 0, nx, nx * ny); put(d[o + nx] < 0, nx * ny, 1); put(d[o + nx * ny] < 0, 1, nx);
  }
  const P = new Float32Array(pos), g = [0, 0, 0];
  for (let i = 0; i < P.length; i += 3) for (let n = 0; n < 3; n++) { const e = f(P[i], P[i + 1], P[i + 2]); slope(f, P[i], P[i + 1], P[i + 2], h * 0.3, g); const m = Math.max(0.3, Math.hypot(...g)), s = Math.max(-h * 0.6, Math.min(h * 0.6, e / m)) / Math.max(1e-6, Math.hypot(...g)); P[i] -= g[0] * s; P[i + 1] -= g[1] * s; P[i + 2] -= g[2] * s; }
  return { pos: P, tri: new Uint32Array(tri), nor: normals(f, P, h * 0.4) };
}
export function slope(f, x, y, z, e, out) { out[0] = (f(x + e, y, z) - f(x - e, y, z)) / (2 * e); out[1] = (f(x, y + e, z) - f(x, y - e, z)) / (2 * e); out[2] = (f(x, y, z + e) - f(x, y, z - e)) / (2 * e); return out; }
export function normals(f, P, e) { const N = new Float32Array(P.length), g = [0, 0, 0]; for (let i = 0; i < P.length; i += 3) { slope(f, P[i], P[i + 1], P[i + 2], e, g); const l = Math.hypot(...g) || 1; N[i] = g[0] / l; N[i + 1] = g[1] / l; N[i + 2] = g[2] / l; } return N; }

/** Down to about `count` triangles, keeping what matters to the eye. `extra` holds more values per point worth keeping crisp, with a weight each. */
export async function thin(mesh, count, { error = 0.02, normal = 0.6, extra, weights = [], lock } = {}) {
  await MeshoptSimplifier.ready;
  const n = mesh.pos.length / 3, w = 3 + weights.length, at = new Float32Array(n * w);
  for (let i = 0; i < n; i++) { at.set(mesh.nor.subarray(i * 3, i * 3 + 3), i * w); for (let k = 0; k < weights.length; k++) at[i * w + 3 + k] = extra[i * weights.length + k]; }
  const [tri] = MeshoptSimplifier.simplifyWithAttributes(mesh.tri, mesh.pos, 3, at, w, [normal, normal, normal, ...weights], lock ?? null, count * 3, error, []);
  return pack({ ...mesh, tri });
}
/** Drops the points no triangle uses. */
export function pack(mesh) {
  const n = mesh.pos.length / 3, to = new Int32Array(n).fill(-1), from = [], tri = new Uint32Array(mesh.tri.length);
  mesh.tri.forEach((v, i) => { if (to[v] < 0) { to[v] = from.length; from.push(v); } tri[i] = to[v]; });
  const out = { tri, from }; for (const [k, a] of Object.entries(mesh)) if (ArrayBuffer.isView(a) && k !== 'tri') { const s = a.length / n, b = new a.constructor(from.length * s); from.forEach((v, i) => { for (let c = 0; c < s; c++) b[i * s + c] = a[v * s + c]; }); out[k] = b; }
  return out;
}
/** Only the triangles whose every corner passes. */
export const only = (mesh, keep) => { const t = []; for (let i = 0; i < mesh.tri.length; i += 3) if (keep(mesh.tri[i]) && keep(mesh.tri[i + 1]) && keep(mesh.tri[i + 2])) t.push(mesh.tri[i], mesh.tri[i + 1], mesh.tri[i + 2]); return pack({ ...mesh, tri: new Uint32Array(t) }); };
