// Coat skirts and aprons as real cloth. A coarse sheet of particles is simulated in world space (so speed, turns and
// stops reach it as inertia), collides with the wearer's legs, and carries the detailed mesh through a B-spline surface.
import * as THREE from '../vendor/three.module.js';
import { DRAPE, LAP } from './drape.js';

const V = THREE.Vector3, clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep, TAU = Math.PI * 2;
const G = 9.81;

/** Air movement at a place and time: a steady river breeze with passing gusts. */
export function windAt(x, z, t, out) {
  const g = Math.max(0, Math.sin(t * 0.43 + x * 0.06 - z * 0.04) * 0.7 + Math.sin(t * 0.97 + z * 0.11) * 0.45), f = Math.sin(t * 5.3 + x * 0.9 + z * 0.7) * 0.25 + Math.sin(t * 8.9 + x * 1.7) * 0.12;
  const s = (0.45 + g * g * 2.6) * WIND.k; return out.set(s * (0.93 + f * 0.3), s * f * 0.35, s * (0.35 + f));
}
export const WIND = { k: 1 };
const LAID = { 1452: [44, 11], 2880: [60, 16] }; // the sheets DRAPE and LAP were written down on
/** Those shapes read off for a sheet of any other fineness. */
function finer(L, cols, rows) {
  const [C, R] = LAID[L.length], o = new Float32Array(cols * rows * 3); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const u = c / (cols - 1) * (C - 1), v = r / (rows - 1) * (R - 1), i = Math.min(C - 2, u | 0), j = Math.min(R - 2, v | 0), a = u - i, b = v - j; for (let k = 0; k < 3; k++) { const at = (x, y) => L[(y * C + x) * 3 + k]; o[(r * cols + c) * 3 + k] = ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b) / 1000; } }
  return o;
}
const FOLD = [[1, 1.2], [2, 1.6]];

/** Three taps of a quadratic B-spline: index of the middle knot, weights and slopes. */
function taps(g, n, w) { const c = clamp(Math.round(g), 0, n - 1), t = g - c; w[0] = 0.5 * (0.5 - t) ** 2; w[1] = 0.75 - t * t; w[2] = 0.5 * (0.5 + t) ** 2; w[3] = t - 0.5; w[4] = -2 * t; w[5] = t + 0.5; return c; }

/**
 * Read a skinned garment, find the part that hangs (vertices bound to the Skirt joints) and lay a regular sheet through it.
 * `core` is the first Skirt joint. Returns what every wearer of this garment shares.
 */
export function readCloth(geo, core, cols, rows, like, flare = 0, ring) { // ring: how far each vertex hangs, for a garment that goes all the way round, slit at the sides (27 columns) unless it is `closed`; its sheet closes on itself behind
  if (like) ({ cols, rows } = like); // a simpler cut of the same garment hangs on the same sheet
  const P = geo.attributes.position, N = geo.attributes.normal, J = geo.attributes.skinIndex, W = geo.attributes.skinWeight, n = P.count, sk = new Float32Array(n), ix = geo.index.array;
  if (ring) sk.set(ring); else for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) if (J.getComponent(i, k) >= core) { sk[i] += W.getComponent(i, k); J.setComponent(i, k, 0); } // the pelvis carries it until the cloth takes over
  // weld, then unwrap the angle round the hips along the surface, so an overlapping front stays two layers
  const id = new Map(), weld = new Int32Array(n), pos = [], adj = []; for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 1e4)},${Math.round(P.getY(i) * 1e4)},${Math.round(P.getZ(i) * 1e4)}`; let w = id.get(k); if (w === undefined) { id.set(k, w = pos.length); pos.push([P.getX(i), P.getY(i), P.getZ(i)]); adj.push([]); } weld[i] = w; }
  for (let i = 0; i < ix.length; i += 3) { const a = ix[i], b = ix[i + 1], c = ix[i + 2]; if (sk[a] > 0.01 && sk[b] > 0.01 && sk[c] > 0.01) for (const [p, q] of [[a, b], [b, c], [c, a]]) { adj[weld[p]].push(weld[q]); adj[weld[q]].push(weld[p]); } }
  const th = pos.map(p => Math.atan2(p[0], p[2])), un = new Float32Array(pos.length).fill(NaN); let main = [];
  for (let s = 0; s < pos.length; s++) { if (!adj[s].length || un[s] === un[s]) continue; un[s] = th[s]; const q = [s]; for (let h = 0; h < q.length; h++) for (const c of adj[q[h]]) if (un[c] !== un[c]) { let d = th[c] - th[q[h]]; d -= Math.round(d / TAU) * TAU; un[c] = un[q[h]] + d; q.push(c); } if (q.length > main.length) main = q; }
  if (ring) { const on = new Set(); for (let i = 0; i < n; i++) if (sk[i] > 0.01) on.add(weld[i]); main = [...on]; for (const i of main) un[i] = th[i]; }
  let u0 = Infinity, u1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const i of main) { u0 = Math.min(u0, un[i]); u1 = Math.max(u1, un[i]); y0 = Math.min(y0, pos[i][1]); y1 = Math.max(y1, pos[i][1]); }
  const inMain = new Uint8Array(pos.length); for (const i of main) inMain[i] = 1; if (ring) { u1 = Math.PI + TAU / (cols - 3); u0 = -u1; } if (like) ({ u0, u1, y0, y1 } = like); const span = u1 - u0;
  const uv = i => { let u = un[weld[i]]; if (u !== u) u = th[weld[i]]; if (!inMain[weld[i]]) { while (u < u0) u += TAU; while (u > u1 && u - TAU >= u0) u -= TAU; } return [clamp((u - u0) / span, 0, 1), clamp((y1 - P.getY(i)) / (y1 - y0), 0, 1)]; };
  let rest = like?.cut; // the sheet as modelled; every version of the garment binds to that
  if (!rest) { // knots: local mean of the draped mesh, holes filled along the row
    rest = new Float32Array(cols * rows * 3); const wt = new Float32Array(cols * rows), S = 0.55;
    for (const i of main) for (let e = ring ? -1 : 0; e <= (ring ? 1 : 0); e++) { const gu = (un[i] + e * TAU - u0) / span * (cols - 1), gv = (y1 - pos[i][1]) / (y1 - y0) * (rows - 1); for (let r = Math.max(0, Math.floor(gv - 1)); r <= Math.min(rows - 1, gv + 2); r++) for (let c = Math.max(0, Math.floor(gu - 1)); c <= Math.min(cols - 1, gu + 2); c++) { const d = ((c - gu) ** 2 + (r - gv) ** 2) / (S * S); if (d > 6) continue; const w = Math.exp(-d), k = r * cols + c; wt[k] += w; for (let a = 0; a < 3; a++) rest[k * 3 + a] += pos[i][a] * w; } }
    for (let k = 0; k < wt.length; k++) for (let a = 0; a < 3; a++) rest[k * 3 + a] /= wt[k] || 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = r * cols + c; rest[k * 3 + 1] = y1 - r / (rows - 1) * (y1 - y0); if (wt[k] < 1e-3) { const o = r ? k - cols : k + 1; rest[k * 3] = rest[o * 3]; rest[k * 3 + 2] = rest[o * 3 + 2]; } }
  }
  // bind every hanging vertex: (u, v, weight) and its offset and normal in the sheet's own frame
  const A = new Float32Array(n * 3), O = new Float32Array(n * 3), M = new Float32Array(n * 3), wu = new Float32Array(6), wv = new Float32Array(6), p = new V(), du = new V(), dv = new V(), nn = new V(), bb = new V(), q = new V(); let inward = 0;
  for (let i = 0; i < n; i++) {
    if (sk[i] < 0.004) continue; const [u, v] = uv(i), cu = taps(u * (cols - 1), cols, wu), cv = taps(v * (rows - 1), rows, wv); p.set(0, 0, 0); du.set(0, 0, 0); dv.set(0, 0, 0);
    for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) { const k = (clamp(cv + b - 1, 0, rows - 1) * cols + clamp(cu + a - 1, 0, cols - 1)) * 3; q.set(rest[k], rest[k + 1], rest[k + 2]); p.addScaledVector(q, wu[a] * wv[b]); du.addScaledVector(q, wu[a + 3] * wv[b]); dv.addScaledVector(q, wu[a] * wv[b + 3]); }
    nn.crossVectors(dv, du).normalize(); du.normalize(); bb.crossVectors(nn, du); q.fromBufferAttribute(P, i).sub(p); O.set([q.dot(du), q.dot(bb), q.dot(nn)], i * 3); inward = Math.min(inward, inMain[weld[i]] ? q.dot(nn) : 0); q.fromBufferAttribute(N, i); M.set([q.dot(du), q.dot(bb), q.dot(nn)], i * 3); A.set([u, v, sk[i]], i * 3);
  }
  geo.setAttribute('aCloth', new THREE.BufferAttribute(A, 3)); geo.setAttribute('aOff', new THREE.BufferAttribute(O, 3)); geo.setAttribute('aNor', new THREE.BufferAttribute(M, 3));
  if (like) return like; const cut = rest.slice();
  // cut on the flare: more cloth toward the hem, hanging in soft flutes, so the legs move inside the skirt and not against it
  if (flare) for (let r = 2; r < rows; r++) { let X = 0, Z = 0; for (let c = 0; c < cols; c++) { X += rest[(r * cols + c) * 3] / cols; Z += rest[(r * cols + c) * 3 + 2] / cols; }
    const d = (r - 1) / (rows - 2), out = flare * d ** 1.15; for (let c = 0; c < cols; c++) { const k = (r * cols + c) * 3, a = u0 + c / (cols - 1) * span, back = 0.5 - 0.5 * Math.cos(a), x = rest[k] - X, z = rest[k + 2] - Z, l = Math.hypot(x, z) || 1, g = out * (0.62 + 0.38 * back) + Math.cos(a * 7) * 0.011 * d * (0.35 + 0.65 * back) * (flare > 0 ? 1 : 0); rest[k] += x / l * g; rest[k + 2] += z / l * g; } }
  // which end of the wrap lies outside where the front overlaps
  const lap = []; if (!ring && span > TAU + 0.05) for (let c = 0; c < cols; c++) { const a = u0 + c / (cols - 1) * span + TAU; if (a > u1) break; const g = (a - u0) / span * (cols - 1); lap.push([c, Math.min(cols - 2, g | 0), g - Math.min(cols - 2, g | 0)]); }
  let outer = 0; for (const [c, d] of lap) { const k = ((rows >> 1) * cols + c) * 3, j = ((rows >> 1) * cols + d) * 3; outer += Math.hypot(rest[k], rest[k + 2]) - Math.hypot(rest[j], rest[j + 2]); }
  // the flap beneath, thread by thread: [its column, where that lies on the flap above, share, how far it is held]; the hold fades out past the upper edge
  const under = []; if (outer) for (let j = 0; j < cols; j++) { const c = outer > 0 ? cols - 1 - j : j, g = (c / (cols - 1) * span - TAU * Math.sign(outer)) / span * (cols - 1), past = outer > 0 ? -g : g - (cols - 1); if (past > 2.5) break; const e = clamp(g, 0, cols - 1), k = Math.min(cols - 2, e | 0); under.push([c, k, e - k, past > 0 ? 1 - past / 2.5 : 1, past > 0]); }
  // front and back: each thread of the front, the thread straight behind it, and how near the one may come to the other
  const far = []; if (!ring && span > 5) for (let c = 0; c < cols; c++) { let a = u0 + c / (cols - 1) * span; a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) > 1.45) continue; let b = (a < 0 ? -Math.PI : Math.PI) - a; if (b > u1) b -= TAU; if (b < u0) b += TAU; const g = clamp((b - u0) / span * (cols - 1), 0, cols - 1.001), d = g | 0; for (let r = 3; r < rows; r++) { const k = r * cols + c, j = r * cols + d, w = rest[k * 3 + 2] - rest[j * 3 + 2] * (1 - g + d) - rest[j * 3 + 5] * (g - d); if (w > 0.04) far.push([k, j, g - d, Math.min(0.10, w * 0.4)]); } }
  // distance constraints: warp, weft, shear, bend
  const slit = (a, b) => ring && !ring.closed && Math.min(a, b) / cols > 2 && [a % cols, b % cols].map(c => (c > cols - 8) + (c > 6)).reduce((x, y) => x - y); // front and back are not sewn together below the hips
  const C = [], add = (a, b, k, slack = 1) => slit(a, b) || C.push([a, b, Math.hypot(rest[a * 3] - rest[b * 3], rest[a * 3 + 1] - rest[b * 3 + 1], rest[a * 3 + 2] - rest[b * 3 + 2]) * slack, k]);
  for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) { const k = r * cols + c; add(k - cols, k, 1); if (c) add(k - 1, k, 0.9, 1.05 + (ring?.closed ? 0.12 : ring ? 0 : 0.05) * r / rows); if (c) add(k - cols - 1, k, 0.24, 1.02); if (c < cols - 1) add(k - cols + 1, k, 0.24, 1.02); const edge = !ring && Math.min(c, cols - 1 - c) < cols * 0.12, hem = r > rows - 3; if (r > 1) add(k - 2 * cols, k, edge ? 0.7 : 0.45); if (r > 3 && !edge) add(k - 4 * cols, k, 0.30); /* its own weight keeps wool straight up and down; across, it folds as it likes */ if (c > 1) add(k - 2, k, edge ? 0.3 : hem ? 0.14 : 0.035, 1.03); if (edge && r > 3) add(k - 4 * cols, k, 0.4); if (c > 3 && !ring && (edge || c - 4 < cols * 0.12)) add(k - 4, k, 0.22, 1.02); } // the facings and the turned-up hem are double cloth, so corners swing whole and do not dog-ear
  if (ring) for (let r = 2; r < rows; r++) for (let c = 0; c < 3; c++) { const k = r * cols + c; C.push([k, k + cols - 3, 0, 1]); }
  const face = new Float32Array(cols * rows * 3); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const at = (R, C) => q.fromArray(rest, (clamp(R, 0, rows - 1) * cols + clamp(C, 0, cols - 1)) * 3).clone(); du.copy(at(r, c + 1)).sub(at(r, c - 1)); dv.copy(at(r + 1, c)).sub(at(r - 1, c)); nn.crossVectors(dv, du).normalize().toArray(face, (r * cols + c) * 3); }
  const tuck = Float32Array.from({ length: cols }, (_, c) => { const a = u0 + c / (cols - 1) * span; return smooth(Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), 0.80, 1.20); }); // the sides and the back, which one sits on
  const side = Float32Array.from({ length: cols }, (_, c) => { const a = u0 + c / (cols - 1) * span; return smooth(Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), 0.25, 0.60); });
  return { cols, rows, far, tuck, side, face, cut, u0, u1, y0, y1, rest, lap, under, outer: Math.sign(outer), inward, ca: Int32Array.from(C.flatMap(c => [c[0], c[1]])), cl: Float32Array.from(C.map(c => c[2])), ck: Float32Array.from(C.map(c => c[3])), drop: (y1 - y0) / (rows - 1) };
}

export const CLOTH_VERT = {
  pars: /* glsl */`
    uniform highp sampler2D uCloth; attribute vec3 aCloth, aOff, aNor; vec3 clP, clN; float clW, clF;
    void clothRead(){ clF = 0.0; clW = aCloth.z; if (clW < 0.004) return; ivec2 sz = textureSize(uCloth,0); vec2 g = aCloth.xy*vec2(sz-1), c = floor(g+0.5), t = g-c;
      vec3 wx = vec3(0.5*(0.5-t.x)*(0.5-t.x),0.75-t.x*t.x,0.5*(0.5+t.x)*(0.5+t.x)), wy = vec3(0.5*(0.5-t.y)*(0.5-t.y),0.75-t.y*t.y,0.5*(0.5+t.y)*(0.5+t.y)), dx = vec3(t.x-0.5,-2.0*t.x,t.x+0.5), dy = vec3(t.y-0.5,-2.0*t.y,t.y+0.5);
      vec3 p = vec3(0.0), du = vec3(0.0), dv = vec3(0.0); for (int b=0;b<3;b++) for (int a=0;a<3;a++){ vec4 q4 = texelFetch(uCloth, clamp(ivec2(c)+ivec2(a-1,b-1), ivec2(0), sz-1), 0); vec3 q = q4.xyz; clF += q4.w*wx[a]*wy[b]; p += q*wx[a]*wy[b]; du += q*dx[a]*wy[b]; dv += q*wx[a]*dy[b]; }
      vec3 n = normalize(cross(dv,du)); du = normalize(du); vec3 b = cross(n,du); clP = p + du*aOff.x + b*aOff.y + n*aOff.z; clN = normalize(du*aNor.x + b*aNor.y + n*aNor.z); }`,
  normal: 'clothRead(); if (clW > 0.004) objectNormal = normalize(mix(objectNormal, clN, clW));',
  position: 'if (clW > 0.004) transformed = mix(transformed, clP, clW);',
};
/** Put the sheet into any skinned material's vertex shader (shaded or depth only). */
export function clothe(mat, tex, before) {
  mat.onBeforeCompile = (s, r) => {
    before?.(s, r); s.uniforms.uCloth = { value: tex }; let v = s.vertexShader.replace('#include <common>', `#include <common>\n#define CLOTHED\n${CLOTH_VERT.pars}`);
    if (v.includes('#include <skinnormal_vertex>')) v = v.replace('#include <skinnormal_vertex>', `#include <skinnormal_vertex>\n${CLOTH_VERT.normal}`); else v = v.replace('#include <skinning_vertex>', '#include <skinning_vertex>\nclothRead();');
    s.vertexShader = v.replace('#include <skinning_vertex>', `#include <skinning_vertex>\n${CLOTH_VERT.position}`);
  };
  const key = mat.customProgramCacheKey; mat.customProgramCacheKey = () => 'cloth' + (before ? key.call(mat) : ''); return mat;
}

const a3 = new V(), b3 = new V(), w3 = new V(), inv = new THREE.Matrix4(), m0 = new THREE.Matrix4(), mm = new THREE.Matrix4();
export const stats = { sheets: 0, ms: 0 };
/** One worn sheet. Limbs are tapered capsules given each frame in the wearer's own space. */
export class Cloth {
  constructor(D, limbs) {
    this.D = D; const n = this.n = D.cols * D.rows; this.x = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.nor = new Float32Array(n * 3); this.t0 = new Float32Array(n * 3); this.t1 = new Float32Array(n * 3); this.fc = new Float32Array(n * 3); this.gap = 0.55; this.swing = 0.62; this.k0 = 18; this.k1 = 1.6; this.k2 = 320; this.k3 = 4; this.k4 = 300; this.hush = 0.92; this.cling = 0.45; this.full = 0.12; this.slip = 0.05; this.snug = 0; /* on a horse; snug: smoothed down, as one does on sitting */
    this.L0 = new Float32Array(limbs * 6 + 6); this.L1 = new Float32Array(limbs * 6 + 6); this.load = 0; /* girth of whatever hangs from the hand beside the skirt: its ends come last in the list */ this.lr = new Float32Array(limbs * 2); this.limbs = limbs; this.data = new Float32Array(n * 4); this.tex = new THREE.DataTexture(this.data, D.cols, D.rows, THREE.RGBAFormat, THREE.FloatType); this.fresh = true; this.at = new V(); this.drag = 2; this.rub = 0.35; this.sub = 5; this.more = null; this.open = 0;
  }
  /** On horseback: the horse's own body under the skirts, as capsules in the world, and the front let fall open. */
  astride(more, k = 0) { this.more = more; this.open = more ? k : 0; }
  /** On a bench: m, its place in the world (left, up, ahead); top, back and front of what one sits on; k, how far one has sat down. The coat then lies as it was laid: over the knees, down on the cushion beside them, and sat on behind. */
  bench(m, top, back, front, k) { if (!m || k <= 0) { this.sit = null; return; } const s = this.sit ??= { i: new THREE.Matrix4(), m: new THREE.Matrix4() }; s.m.copy(m); s.i.copy(m).invert(); s.top = top; s.back = back; s.front = front; s.k = k; }
  /** The same skirt spread for riding, or laid for a bench, and which way its panels then face. */
  parted(way, L) {
    const D = this.D; if (D[way]) return D[way]; const { cols, rows } = D, good = LAID[L.length], R = good ? finer(L, cols, rows) : D.rest.slice(), F = D.face.slice(), p = new V(), q = new V(), at = (r, c, o) => o.fromArray(R, (clamp(r, 0, rows - 1) * cols + clamp(c, 0, cols - 1)) * 3);
    if (good) for (let r = 2; r < rows; r++) for (let c = 0; c < cols; c++) { at(r + 1, c, p).sub(at(r - 1, c, q)); const e = p.clone(); at(r, c + 1, p).sub(at(r, c - 1, q)); e.cross(p).normalize().toArray(F, (r * cols + c) * 3); }
    return D[way] = { rest: R, face: F };
  }
  /** The buttoned front. The flap above goes where wind and legs send it; the one beneath follows just inside, with a little play, so the two never change places. */
  wrap(need) {
    const { cols, rows, under } = this.D, x = this.x, o = this.o, fc = this.fc; for (let r = 2; r < rows; r++) { let X = 0, Y = 0, Z = 0; for (const [c, k, t, hold, past] of under) {
      const A = (r * cols + c) * 3; if (!past) {
        const R = r * cols, a = (R + Math.max(0, k - 1)) * 3, b = (R + Math.min(cols - 1, k + 2)) * 3, u = (R - cols + k) * 3, w = ((r < rows - 1 ? R + cols : R) + k) * 3, B = (R + k) * 3, ax = x[b] - x[a], ay = x[b + 1] - x[a + 1], az = x[b + 2] - x[a + 2], bx = x[w] - x[u], by = x[w + 1] - x[u + 1], bz = x[w + 2] - x[u + 2];
        let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax; const q = 1 / (Math.hypot(nx, ny, nz) || 1); nx *= q; ny *= q; nz *= q; if (nx * fc[B] + ny * fc[B + 1] + nz * fc[B + 2] < 0.2) { nx = fc[B]; ny = fc[B + 1]; nz = fc[B + 2]; } // a fold is no guide to which side is out
        const ex = x[A] - x[B] * (1 - t) - x[B + 3] * t, ey = x[A + 1] - x[B + 1] * (1 - t) - x[B + 4] * t, ez = x[A + 2] - x[B + 2] * (1 - t) - x[B + 5] * t, g = ex * nx + ey * ny + ez * nz, G1 = clamp(g, -need * 1.8, -need), tx = ex - nx * g, ty = ey - ny * g, tz = ez - nz * g, tl = Math.hypot(tx, ty, tz) || 1, m = Math.min(1, need * 1.2 / tl);
        X = tx * m + nx * G1 - ex; Y = ty * m + ny * G1 - ey; Z = tz * m + nz * G1 - ez;
      }
      x[A] += X * hold; x[A + 1] += Y * hold; x[A + 2] += Z * hold; o[A] += X * hold * 0.7; o[A + 1] += Y * hold * 0.7; o[A + 2] += Z * hold * 0.7;
    } }
  }
  /** How deep each point lies in a fold: below the middle of its neighbours (+) or out on a ridge (-). The light reads it, since a hollow in wool is dark whatever lamp is near. */
  fold() {
    const { cols, rows } = this.D, x = this.x, f = this.fc, d = this.data; for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) { let s = 0; const k = (r * cols + c) * 3; for (const [w, g] of FOLD) { const a = (r * cols + Math.max(0, c - w)) * 3, b = (r * cols + Math.min(cols - 1, c + w)) * 3, X = (x[a] + x[b]) / 2 - x[k], Y = (x[a + 1] + x[b + 1]) / 2 - x[k + 1], Z = (x[a + 2] + x[b + 2]) / 2 - x[k + 2], e = Math.hypot(x[a] - x[b], x[a + 1] - x[b + 1], x[a + 2] - x[b + 2]) || 1; s += g * (X * f[k] + Y * f[k + 1] + Z * f[k + 2]) / e; } d[k / 3 * 4 + 3] = clamp(s, -1, 1); }
  }
  /** group: the wearer's object; pel: matrix carrying rest space to the posed pelvis; limb(i, a, b) writes a capsule's ends and returns nothing. */
  step(dt, time, group, pel, limb) {
    const D = this.D, { cols, rows, side } = D, x = this.x, v = this.v, o = this.o, n = this.n; let rest = D.rest, face = D.face; const sit = this.sit, fit = sit ? sit.k : Math.min(1, this.open); if (fit > 0) { const p = sit ? this.parted('seat', LAP) : this.parted('ride', DRAPE), k = fit, w = this.mix ??= { rest: new Float32Array(n * 3), face: new Float32Array(n * 3) }; if (w.k !== k || w.p !== p) { w.k = k; w.p = p; for (let i = 0; i < n * 3; i++) { w.rest[i] = rest[i] + (p.rest[i] - rest[i]) * k; w.face[i] = face[i] + (p.face[i] - face[i]) * k; } } ({ rest, face } = w); } group.updateMatrix(); const M = group.matrix; mm.multiplyMatrices(M, pel);
    const e = mm.elements, put = (k, out, q) => { const X = rest[k * 3], Y = rest[k * 3 + 1], Z = rest[k * 3 + 2]; out[q] = e[0] * X + e[4] * Y + e[8] * Z + e[12]; out[q + 1] = e[1] * X + e[5] * Y + e[9] * Z + e[13]; out[q + 2] = e[2] * X + e[6] * Y + e[10] * Z + e[14]; };
    if (this.at.distanceToSquared(group.position) > 2.2) this.fresh = true; this.at.copy(group.position);
    const S = group.scale.y; this.t0.set(this.t1); this.L0.set(this.L1); for (let k = 0; k < n; k++) { put(k, this.t1, k * 3); const X = face[k * 3], Y = face[k * 3 + 1], Z = face[k * 3 + 2], q = 1 / S; this.fc[k * 3] = (e[0] * X + e[4] * Y + e[8] * Z) * q; this.fc[k * 3 + 1] = (e[1] * X + e[5] * Y + e[9] * Z) * q; this.fc[k * 3 + 2] = (e[2] * X + e[6] * Y + e[10] * Z) * q; }
    for (let i = 0; i < this.limbs + (this.load ? 1 : 0); i++) { limb(i, a3, b3); a3.applyMatrix4(M); b3.applyMatrix4(M); a3.toArray(this.L1, i * 6); b3.toArray(this.L1, i * 6 + 3); }
    const more = this.more, wide = this.open, many = more ? more.length : 0; if (more) { const Z = this.Z1 ??= new Float32Array(48), Y = this.Z0 ??= new Float32Array(48), was = this.many === many; Y.set(Z); more.forEach((m, i) => { m.a.toArray(Z, i * 6); m.b.toArray(Z, i * 6 + 3); }); if (!was || this.fresh) Y.set(Z); } this.many = many;
    if (this.fresh) { this.t0.set(this.t1); this.L0.set(this.L1); for (let k = 0; k < n; k++) put(k, x, k * 3); v.fill(0); this.fresh = false; }
    if (sit && this.was) { // sat on, the coat goes where the cart goes: carried whole, and only what is left over sways
      const q = 0.96 * fit; m0.copy(this.was).invert().premultiply(M); const c = m0.elements; for (let i = 0; i < n * 3; i += 3) { const X = x[i], Y = x[i + 1], Z = x[i + 2]; x[i] += (c[0] * X + c[4] * Y + c[8] * Z + c[12] - X) * q; x[i + 1] += (c[1] * X + c[5] * Y + c[9] * Z + c[13] - Y) * q; x[i + 2] += (c[2] * X + c[6] * Y + c[10] * Z + c[14] - Z) * q; }
      for (let i = 0; i < n * 3; i++) this.t0[i] += (this.t1[i] - this.t0[i]) * q; for (let i = 0; i < this.limbs * 6; i++) this.L0[i] += (this.L1[i] - this.L0[i]) * q;
    } if (sit) (this.was ??= new THREE.Matrix4()).copy(M); else this.was = null;
    dt = Math.min(dt, 0.1); const sub = clamp(Math.ceil(dt * 60 * this.sub * (this.ease ?? 1) - 0.01), 2, 16), h = dt / sub, ih = 1 / h, { ca, cl, ck, lap, outer } = D, nc = cl.length, L = this.L0, Lb = this.L1, lr = this.lr, damp = Math.exp(-1.5 * h), nor = this.nor, relax = Math.min(1, h * 480);
    windAt(group.position.x, group.position.z, time, w3); const wx = w3.x, wy = w3.y, wz = w3.z, kd = this.drag, kt = this.rub;
    for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) { const k = r * cols + c, l = (c ? k - 1 : k) * 3, m = (c < cols - 1 ? k + 1 : k) * 3, u = (k - cols) * 3, d = (r < rows - 1 ? k + cols : k) * 3, ax = x[m] - x[l], ay = x[m + 1] - x[l + 1], az = x[m + 2] - x[l + 2], bx = x[d] - x[u], by = x[d + 1] - x[u + 1], bz = x[d + 2] - x[u + 2]; let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax; const q = 1 / (Math.hypot(nx, ny, nz) || 1); nor[k * 3] = nx * q; nor[k * 3 + 1] = ny * q; nor[k * 3 + 2] = nz * q; }
    const two = cols * 2, four = cols * 4, limp = 1 - 0.9 * fit, ample = 1 + this.full * fit, slide = sit ? 0.10 + (this.cling - 0.10) * this.snug : 0.10; // over a lap wool bends where the knees are, and lies there by its own weight
    const first = cols * 2; // two rows ride on the hips under the belt
    for (let s = 1; s <= sub; s++) {
      const f = s / sub, T0 = this.t0, T1 = this.t1, fc = this.fc; for (let k = 0; k < first * 3; k++) x[k] = this.t0[k] + (this.t1[k] - this.t0[k]) * f;
      for (let i = first * 3; i < n * 3; i += 3) {
        const dr = ((i / 3 / cols | 0) - 1) / (rows - 2), ks = (this.k0 + (this.k1 - this.k0) * Math.sqrt(dr)) * (1 - fit) + (sit ? this.k2 + (this.k3 + (this.k4 - this.k3) * D.tuck[i / 3 % cols] - this.k2) * smooth(dr, 0.02, 0.3) * this.snug : this.k2 * (1 - 0.35 * dr)) * fit, tx = T0[i] + (T1[i] - T0[i]) * f - x[i], ty = T0[i + 1] + (T1[i + 1] - T0[i + 1]) * f - x[i + 1], tz = T0[i + 2] + (T1[i + 2] - T0[i + 2]) * f - x[i + 2]; // tailoring: interlined wool wants its cut shape back, most of all near the belt
        const rx = v[i] - wx, ry = v[i + 1] - wy, rz = v[i + 2] - wz, nn = rx * nor[i] + ry * nor[i + 1] + rz * nor[i + 2], p = -kd * nn * (0.45 + 0.35 * Math.abs(nn)); // pressure drag across the cloth, light friction along it
        let ax = nor[i] * p - rx * kt, ay = nor[i + 1] * p - ry * kt, az = nor[i + 2] * p - rz * kt; const al = Math.hypot(ax, ay, az); if (al > 34) { const q = 34 / al; ax *= q; ay *= q; az *= q; }
        v[i] = (v[i] + (ax + tx * ks) * h) * damp; v[i + 1] = (v[i + 1] + (ay + ty * ks - G * dr) * h) * damp; v[i + 2] = (v[i + 2] + (az + tz * ks) * h) * damp; o[i] = x[i]; o[i + 1] = x[i + 1]; o[i + 2] = x[i + 2]; x[i] += v[i] * h; x[i + 1] += v[i + 1] * h; x[i + 2] += v[i + 2] * h;
      }
      for (let it = 0; it < 2; it++) {
        for (let c = 0; c < nc; c++) { const a = ca[c * 2], b = ca[c * 2 + 1], A = a * 3, B = b * 3; if (b < first) continue; const dx = x[B] - x[A], dy = x[B + 1] - x[A + 1], dz = x[B + 2] - x[A + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, wa = a < first ? 0 : 0.5, q = (d - cl[c] * S * (b - a === 1 ? ample : 1)) / d * ck[c] * (ck[c] < 0.5 ? relax : 1) * (b - a === two || b - a === four ? limp : 1), qa = q * wa, qb = q * (wa ? 0.5 : 1); x[A] += dx * qa; x[A + 1] += dy * qa; x[A + 2] += dz * qa; x[B] -= dx * qb; x[B + 1] -= dy * qb; x[B + 2] -= dz * qb; }
        // the wrap-over front keeps its layers in order
        if (outer && wide < 0.5) for (let r = 2; r < rows; r++) for (const [c, d, t] of lap) { const A = (r * cols + c) * 3, B = (r * cols + d) * 3, E = B + 3, dx = x[A] - (x[B] * (1 - t) + x[E] * t), dy = x[A + 1] - (x[B + 1] * (1 - t) + x[E + 1] * t), dz = x[A + 2] - (x[B + 2] * (1 - t) + x[E + 2] * t), nx = nor[A], ny = nor[A + 1], nz = nor[A + 2], g = (dx * nx + dy * ny + dz * nz) * outer; if (dx * dx + dy * dy + dz * dz > 0.02) continue; const need = 0.012 - g; if (need > 0) { const q = need * 0.5 * outer; x[A] += nx * q; x[A + 1] += ny * q; x[A + 2] += nz * q; x[B] -= nx * q; x[B + 1] -= ny * q; x[B + 2] -= nz * q; x[E] -= nx * q * t; x[E + 1] -= ny * q * t; x[E + 2] -= nz * q * t; } }
        if (fit < 0.3) { const m = M.elements, fx = m[8] / S, fy = m[9] / S, fz = m[10] / S; for (const [c, d, t, w] of D.far) { // the front never blows through the back
          const A = c * 3, B = d * 3, E = B + 3, g = w * S - (x[A] - x[B] * (1 - t) - x[E] * t) * fx - (x[A + 1] - x[B + 1] * (1 - t) - x[E + 1] * t) * fy - (x[A + 2] - x[B + 2] * (1 - t) - x[E + 2] * t) * fz; if (g <= 0) continue; const q = Math.min(g, 0.05) * 0.5; x[A] += fx * q; x[A + 1] += fy * q; x[A + 2] += fz * q; for (const e of [B, E]) { x[e] -= fx * q; x[e + 1] -= fy * q; x[e + 2] -= fz * q; }
        } }
        for (let i = first * 3; i < n * 3; i += 3) { // it swings only so far, and never turns inside out
          const dr = ((i / 3 / cols | 0) - 1) / (rows - 2); let dx = x[i] - (T0[i] + (T1[i] - T0[i]) * f), dy = x[i + 1] - (T0[i + 1] + (T1[i + 1] - T0[i + 1]) * f), dz = x[i + 2] - (T0[i + 2] + (T1[i + 2] - T0[i + 2]) * f); const lim = (0.05 + (this.swing * (1 - fit) + 0.17 * fit) * dr) * (1 - (sit ? this.hush * D.tuck[i / 3 % cols] : 0.85) * this.snug * fit) * S, d = dx * dx + dy * dy + dz * dz;
          if (d > lim * lim) { const q = lim / Math.sqrt(d) - 1; x[i] += dx * q; x[i + 1] += dy * q; x[i + 2] += dz * q; dx *= 1 + q; dy *= 1 + q; dz *= 1 + q; } const g = dx * fc[i] + dy * fc[i + 1] + dz * fc[i + 2] + 0.02 + (sit ? 0.13 - 0.125 * side[i / 3 % cols] : 0.13) * dr; if (g < 0) { x[i] -= fc[i] * g; x[i + 1] -= fc[i + 1] * g; x[i + 2] -= fc[i + 2] * g; }
        }
        if (this.load) { // a lantern or a basket presses the cloth in, toward the wearer
          const j = this.limbs * 6, p0 = L[j] + (Lb[j] - L[j]) * f, p1 = L[j + 1] + (Lb[j + 1] - L[j + 1]) * f, p2 = L[j + 2] + (Lb[j + 2] - L[j + 2]) * f, d0 = L[j + 3] + (Lb[j + 3] - L[j + 3]) * f - p0, d1 = L[j + 4] + (Lb[j + 4] - L[j + 4]) * f - p1, d2 = L[j + 5] + (Lb[j + 5] - L[j + 5]) * f - p2, dd = 1 / (d0 * d0 + d1 * d1 + d2 * d2), R2 = (this.load * S) ** 2; let ix = M.elements[12] - p0, iz = M.elements[14] - p2; const il = 1 / (Math.hypot(ix, iz) || 1); ix *= il; iz *= il;
          for (let i = first * 3; i < n * 3; i += 3) { let qx = x[i] - p0, qy = x[i + 1] - p1, qz = x[i + 2] - p2; let t = (qx * d0 + qy * d1 + qz * d2) * dd; t = t < 0 ? 0 : t > 1 ? 1 : t; qx -= d0 * t; qy -= d1 * t; qz -= d2 * t; const r2 = qx * qx + qy * qy + qz * qz; if (r2 >= R2) continue; const dn = qx * ix + qz * iz, k = Math.min(0.05, Math.sqrt(R2 - r2 + dn * dn) - dn); x[i] += ix * k; x[i + 2] += iz * k; o[i] += (x[i] - o[i]) * 0.3; o[i + 2] += (x[i + 2] - o[i + 2]) * 0.3; }
        }
        for (let l = 0; l < many; l++) { // the horse: simply up and out of it
          const j = l * 6, A = this.Z0, B = this.Z1, p0 = A[j] + (B[j] - A[j]) * f, p1 = A[j + 1] + (B[j + 1] - A[j + 1]) * f, p2 = A[j + 2] + (B[j + 2] - A[j + 2]) * f, d0 = A[j + 3] + (B[j + 3] - A[j + 3]) * f - p0, d1 = A[j + 4] + (B[j + 4] - A[j + 4]) * f - p1, d2 = A[j + 5] + (B[j + 5] - A[j + 5]) * f - p2, dd = 1 / (d0 * d0 + d1 * d1 + d2 * d2), R = more[l].r, sl = this.slip;
          for (let i = first * 3; i < n * 3; i += 3) { let qx = x[i] - p0, qy = x[i + 1] - p1, qz = x[i + 2] - p2, t = (qx * d0 + qy * d1 + qz * d2) * dd; t = t < 0 ? 0 : t > 1 ? 1 : t; qx -= d0 * t; qy -= d1 * t; qz -= d2 * t; const r2 = qx * qx + qy * qy + qz * qz; if (r2 >= R * R) continue; const m = Math.sqrt(r2) || 1e-6, k = Math.min(0.08, R - m) / m; x[i] += qx * k; x[i + 1] += qy * k; x[i + 2] += qz * k; o[i] += (x[i] - o[i]) * sl; o[i + 1] += (x[i + 1] - o[i + 1]) * sl; o[i + 2] += (x[i + 2] - o[i + 2]) * sl; }
        }
        if (sit && sit.k > 0.3) { // the bench: over it, or down in front of it
          const a = sit.i.elements, b = sit.m.elements, top = sit.top - 0.032 /* the cushion gives */, z0 = sit.back - 0.03, z1 = sit.front; for (let i = first * 3; i < n * 3; i += 3) { const wx = x[i], wy = x[i + 1], wz = x[i + 2], y = a[1] * wx + a[5] * wy + a[9] * wz + a[13]; if (y >= top + 0.24 || y < top - 0.45) continue; const z = a[2] * wx + a[6] * wy + a[10] * wz + a[14]; if (z < z0 && z > z0 - 0.12 && y > top - 0.03) { const d = z0 - z; x[i] += b[8] * d; x[i + 1] += b[9] * d; x[i + 2] += b[10] * d; continue; } /* its back rail */ if (y >= top) continue; if (z < z0 || z > z1) continue; const X = a[0] * wx + a[4] * wy + a[8] * wz + a[12]; if (X > 0.6 || X < -0.6) continue; const up = top - y, on = z1 - z, j = up < on + 0.02 ? 4 : 8, d = Math.min(0.05, j === 4 ? up : on); x[i] += b[j] * d; x[i + 1] += b[j + 1] * d; x[i + 2] += b[j + 2] * d; o[i] += (x[i] - o[i]) * 0.3; o[i + 1] += (x[i + 1] - o[i + 1]) * 0.3; o[i + 2] += (x[i + 2] - o[i + 2]) * 0.3; }
        }
        for (let l = 0; l < this.limbs; l++) { // tapered capsules, swept between frames; cloth on the wrong side is led out the way it faces
          const j = l * 6, p0 = L[j] + (Lb[j] - L[j]) * f, p1 = L[j + 1] + (Lb[j + 1] - L[j + 1]) * f, p2 = L[j + 2] + (Lb[j + 2] - L[j + 2]) * f, d0 = L[j + 3] + (Lb[j + 3] - L[j + 3]) * f - p0, d1 = L[j + 4] + (Lb[j + 4] - L[j + 4]) * f - p1, d2 = L[j + 5] + (Lb[j + 5] - L[j + 5]) * f - p2, dd = 1 / (d0 * d0 + d1 * d1 + d2 * d2), ra = lr[l * 2] * S, rb = lr[l * 2 + 1] * S;
          for (let i = first * 3; i < n * 3; i += 3) {
            let qx = x[i] - p0, qy = x[i + 1] - p1, qz = x[i + 2] - p2; let t = (qx * d0 + qy * d1 + qz * d2) * dd; t = t < 0 ? 0 : t > 1 ? 1 : t; qx -= d0 * t; qy -= d1 * t; qz -= d2 * t; const r2 = qx * qx + qy * qy + qz * qz, R = ra + (rb - ra) * t + 0.014 * wide * S; let ex, ey, ez;
            const nx = fc[i], ny = fc[i + 1], nz = fc[i + 2], dn = qx * nx + qy * ny + qz * nz;
            if (dn > 0) { if (r2 >= R * R) continue; const m = Math.sqrt(r2) || 1e-6, k = (R - m) / m; ex = qx * k; ey = qy * k; ez = qz * k; } // simply too close
            else { const g = R * R - r2 + dn * dn; if (g <= 0) continue; const k = Math.sqrt(g) - dn; if (k > this.gap) continue; const m = Math.min(k, 0.09); ex = nx * m; ey = ny * m; ez = nz * m; } // the leg has got ahead of the cloth: carry it out the way this panel faces
            x[i] += ex; x[i + 1] += ey; x[i + 2] += ez; o[i] += (x[i] - o[i]) * slide; o[i + 1] += (x[i + 1] - o[i + 1]) * slide; o[i + 2] += (x[i + 2] - o[i + 2]) * slide; // wool on wool
          }
        }
      }
      if (outer && wide < 0.5) this.wrap(0.016 * S);
      for (let i = first * 3; i < n * 3; i++) { const q = (x[i] - o[i]) * ih; v[i] = q > 14 ? 14 : q < -14 ? -14 : q; }
    }
    // back to the wearer's space for the vertex shader
    inv.copy(M).invert(); const m = inv.elements, out = this.data; this.fold(); for (let k = 0; k < n; k++) { const i = k * 3, X = x[i], Y = x[i + 1], Z = x[i + 2], q = k * 4; out[q] = m[0] * X + m[4] * Y + m[8] * Z + m[12]; out[q + 1] = m[1] * X + m[5] * Y + m[9] * Z + m[13]; out[q + 2] = m[2] * X + m[6] * Y + m[10] * Z + m[14]; } this.tex.needsUpdate = true;
  }
}
