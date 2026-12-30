import * as THREE from 'three';
import { jungle } from './shading.js';
import { TAU, clamp, lerp, noise, smooth } from './util.js';

export const capsule = (a, b, ra, rb = ra) => (x, y, z) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - lerp(ra, rb, t); };
export const blob = (c, r, tilt = 0) => (x, y, z) => { y -= c[1]; z -= c[2]; const cs = Math.cos(tilt), sn = Math.sin(tilt), yy = cs * y - sn * z, zz = sn * y + cs * z; x -= c[0]; const k = Math.hypot(x / r[0], yy / r[1], zz / r[2]), g = Math.hypot(x / r[0] ** 2, yy / r[1] ** 2, zz / r[2] ** 2); return g > 1e-6 ? k * (k - 1) / g : -Math.min(...r); };
export const blend = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
export const both = (f) => [f(1), f(-1)];
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// Sculpts a smooth creature from a distance field (surface nets) with colours painted from position.
export function sculpt(...a) { const work = sculpting(...a); let q; do q = work.next(); while (!q.done); return q.value; }
// The same in small pieces, for anything big enough to be felt.
export function* sculpting(sdf, paint, lo, hi, cell) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell) + 1), at = (i, j, k) => (k * n[1] + j) * n[0] + i, f = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) { yield; for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) f[at(i, j, k)] = sdf(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell); }
  const id = new Int32Array(f.length).fill(-1), pos = [], col = [], nor = [], index = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    if (!i && !(j & 7)) yield;
    let sx = 0, sy = 0, sz = 0, c = 0;
    const edge = (a, b) => { const u = f[at(i + a[0], j + a[1], k + a[2])], v = f[at(i + b[0], j + b[1], k + b[2])]; if ((u < 0) === (v < 0)) return; const t = u / (u - v); sx += lerp(a[0], b[0], t); sy += lerp(a[1], b[1], t); sz += lerp(a[2], b[2], t); c++; };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { edge([0, a, b], [1, a, b]); edge([a, 0, b], [a, 1, b]); edge([a, b, 0], [a, b, 1]); }
    if (!c) continue;
    const x = lo[0] + (i + sx / c) * cell, y = lo[1] + (j + sy / c) * cell, z = lo[2] + (k + sz / c) * cell, e = cell * .6;
    id[at(i, j, k)] = pos.length / 3; pos.push(x, y, z); col.push(...paint(x, y, z));
    const g = new THREE.Vector3(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize(); nor.push(g.x, g.y, g.z);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? index.push(a, c, b, a, d, c) : index.push(a, b, c, a, c, d); };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const s = f[at(i, j, k)] < 0;
    if (s !== f[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== f[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== f[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); return g;
}

// The same on a grid that is finer where the detail is. Each axis is a list of [where, spacing there].
export function graded(sdf, paint, ...axes) {
  const line = (knots) => { const out = []; let v = knots[0][0], i = 0; const last = knots[knots.length - 1][0]; while (v < last) { out.push(v); while (i < knots.length - 2 && v >= knots[i + 1][0]) i++; const [a, p] = knots[i], [b, q] = knots[i + 1]; v += lerp(p, q, clamp((v - a) / (b - a))); } out.push(last, last + knots[knots.length - 1][1]); return out; }, [X, Y, Z] = axes.map(line), at = (L, u) => { const i = Math.max(0, Math.min(L.length - 2, Math.floor(u))); return lerp(L[i], L[i + 1], u - i); };
  const g = sculpt((x, y, z) => sdf(at(X, x), at(Y, y), at(Z, z)), (x, y, z) => paint(at(X, x), at(Y, y), at(Z, z)), [0, 0, 0], [X.length - 1, Y.length - 1, Z.length - 1], 1), P = g.attributes.position, N = g.attributes.normal, n = new THREE.Vector3();
  for (let i = 0; i < P.count; i++) { const x = at(X, P.getX(i)), y = at(Y, P.getY(i)), z = at(Z, P.getZ(i)), k = Math.max(0, Math.min(Y.length - 2, Math.floor(P.getY(i)))), j = Math.max(0, Math.min(Z.length - 2, Math.floor(P.getZ(i)))), e = Math.min(Y[k + 1] - Y[k], Z[j + 1] - Z[j]) * .6; n.set(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize(); P.setXYZ(i, x, y, z); N.setXYZ(i, n.x, n.y, n.z); }
  return g;
}
// Eyelids: a rim that opens in an almond over the ball and sinks away into the face. `wide` and `high` are half the opening, as angles.
export function lids(r, at, side, turnOut, up, { wide, high, slant = 0, rim, skin, heavy = .12, reach = 1.75, deep = .30 }) {
  const p = [], c = [], ix = [], U = 28, rows = [[1.015, 0, 0], [1.05, .03, 0], [1.02 + heavy, .14, .25], [1.02 + heavy * .9, .30, .8], [1, .52, 1], [0, 0, 1]];
  for (let j = 0; j < rows.length; j++) for (let i = 0; i <= U; i++) { const a = i / U * TAU, ca = Math.cos(a), sa = Math.sin(a), w = wide, h = high * Math.sqrt(Math.abs(sa)) * (sa > 0 ? 1 : .82), x = ca * w, y = Math.sign(sa) * Math.abs(sa) ** .5 * h * (1 - .25 * ca * ca), [k, more, t] = rows[j]; let q = [];
    if (k) { const l = Math.hypot(x, y) || 1, X = x + x / l * more, Y = y + y / l * more, m = Math.hypot(X, Y), s = Math.sin(m) / m; q = [X * s * r * k, Y * s * r * k, Math.cos(m) * r * k]; } else q = [ca * r * reach, sa * r * reach, r * deep];
    const cs = Math.cos(slant), sn = Math.sin(slant); p.push((q[0] * cs - q[1] * sn) * side, q[0] * sn + q[1] * cs, q[2]); c.push(...rim.map((v, n) => lerp(v, skin[n], t))); if (j < rows.length - 1 && i < U) { const u = j * (U + 1) + i, v = u + U + 1; side > 0 ? ix.push(u, v, u + 1, u + 1, v, v + 1) : ix.push(u, u + 1, v, u + 1, v + 1, v); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); g.rotateX(-up); g.rotateY(side * turnOut); g.translate(side * at[0], at[1], at[2]); return g;
}

// Collects parts into one skinned geometry, so a whole animal is a single draw. Each part is modelled in the frame of its own bone.
export class Assembly {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.b = []; this.w = []; this.i = [[], [], []]; }
  add(g, bones, kind, { color, weigh, fur, lean, layers = 0 } = {}) {
    const P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color, ix = g.index?.array || Array.from({ length: P.count }, (_, i) => i);
    for (const bone of [].concat(bones)) for (let l = 0; l <= layers; l++) {
      const base = this.p.length / 3, h = layers ? l / layers : 0;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i), f = fur && l ? fur(x, y, z, i) * h : 0, q = lean?.(i);
        if (q) this.p.push(x + (nx + q[0] * h) * f, y + (ny + q[1] * h) * f, z + (nz + q[2] * h) * f); else this.p.push(x + nx * f, y + (ny - .25 * h) * f, z + (nz - .9 * h) * f); this.n.push(nx, ny, nz); this.c.push(...(color ? color(x, y, z, nx, ny, nz, i) : [C.getX(i), C.getY(i), C.getZ(i)])); this.k.push(typeof kind === 'function' ? kind(i) : kind, h);
        const w = weigh?.(x, y, z, i); if (w) { this.b.push(w[0], w[1], 0, 0); this.w.push(1 - w[2], w[2], 0, 0); } else { this.b.push(bone, 0, 0, 0); this.w.push(1, 0, 0, 0); }
      }
      const rank = !l ? 0 : l % (layers > 6 ? 3 : 2) ? 2 : 1, out = this.i[rank]; // the skin, then a thin coat, then the rest of the fur
      if (l && fur) for (let i = 0; i < ix.length; i += 3) { if (fur(P.getX(ix[i]), P.getY(ix[i]), P.getZ(ix[i]), ix[i]) > .002) out.push(base + ix[i], base + ix[i + 1], base + ix[i + 2]); }
      else for (const i of ix) out.push(base + i);
    }
    return this;
  }
  done() { const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n); g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('aKind', f(this.k, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.b, 4)); g.setAttribute('skinWeight', f(this.w, 4)); g.setIndex(this.i.flat()); const [a, b, c] = this.i.map((q) => q.length); g.userData.coats = [a, a + b, a + b + c]; return g; }
}
// A limb segment along +z: radii at points along its length, slightly flattened if asked.
export function limb(length, radii, flat = 1, sides = 9) {
  const p = [], n = [], ix = [], rows = sides > 8 ? 10 : 4, R = (t) => { const q = clamp(t) * (radii.length - 1), i = Math.min(radii.length - 2, q | 0), f = q - i; return lerp(radii[i], radii[i + 1], f * f * (3 - 2 * f)); };
  const put = (z, r, slope) => { for (let k = 0; k <= sides; k++) { const a = k / sides * TAU; p.push(Math.cos(a) * r, Math.sin(a) * r * flat, z); n.push(Math.cos(a), Math.sin(a) / flat, slope); } };
  for (const e of [1, .7, .35]) put(-radii[0] * e * .95, radii[0] * Math.sqrt(1 - e * e), -e * 1.6); for (let i = 0; i <= rows; i++) put(length * i / rows, R(i / rows), (R(i / rows - .05) - R(i / rows + .05)) / (length * .1)); const e1 = radii[radii.length - 1]; for (const e of [.35, .7, 1]) put(length + e1 * e * .95, e1 * Math.sqrt(1 - e * e), e * 1.6);
  const total = rows + 7; for (let i = 0; i < total - 1; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k, b = a + sides + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); g.normalizeNormals(); return g;
}
// Toes fanned from the ankle, with webbing between them when the animal has it.
export function foot(toes, r, web, disc) {
  const out = []; for (const [a, l, z = 0] of toes) { const g = limb(l, [r * 1.15, r, r * .8, r * disc], .8, 6); g.rotateX(.05); g.rotateY(a); g.translate(Math.sin(a) * z, 0, z); out.push(g); }
  if (web) { const p = [], n = [], ix = []; for (let i = 0; i < toes.length - 1; i++) { const [a, l] = toes[i], [b, m] = toes[i + 1], base = p.length / 3, c = (a + b) / 2, mid = Math.min(l, m) * web * .82; for (const y of [.002, -.002]) for (const [q, d] of [[0, 0], [a, l * web], [c, mid], [b, m * web]]) { p.push(Math.sin(q) * d, y, Math.cos(q) * d); n.push(0, Math.sign(y), 0); } ix.push(base, base + 1, base + 2, base, base + 2, base + 3, base + 4, base + 6, base + 5, base + 4, base + 7, base + 6); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); out.push(g); }
  return out;
}
// Eyes carry their own surface direction as colour, so the shader can draw iris and pupil.
export function eyeball(r, at, side, turnOut, up) { const g = new THREE.SphereGeometry(r, 18, 14), n = g.attributes.normal, c = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) { c[i * 3] = n.getX(i) * side * .5 + .5; c[i * 3 + 1] = n.getY(i) * .5 + .5; c[i * 3 + 2] = n.getZ(i) * .5 + .5; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.rotateX(-up); g.rotateY(side * turnOut); g.translate(side * at[0], at[1], at[2]); return g; }

const NOISE = /* glsl */`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`;
export const PASS = { vertexHead: 'attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;', vertex: 'vRest = position; vKind = aKind;', fragmentHead: NOISE };

/* ---------- Frog: a leaf-litter frog, copper above, dark-masked, cream below, with barred legs. ---------- */
// Bones: 0 body, 1 throat, 2 eyes, then per side (3 / 9): thigh, shank, tarsus, foot … arm, forearm, hand.
const THIGH = .275, SHANK = .28, TARSUS = .145, ARM = .115, FOREARM = .13;
function frog() {
  const A = new Assembly(), rear = blob([0, -.004, .05], [.118, .092, .165], -.05), chest = blob([0, -.008, .22], [.142, .1, .155]), head = blob([0, .018, .345], [.132, .07, .135], .1), nose = blob([0, .012, .438], [.078, .046, .066], .16), jaw = blob([0, -.022, .36], [.118, .046, .125]);
  const lids = both((s) => blob([s * .086, .068, .342], [.0505, .0465, .053])), rump = both((s) => blob([s * .07, -.005, -.03], [.062, .06, .085]));
  const sdf = (x, y, z) => {
    let d = blend(rear(x, y, z), chest(x, y, z), .09); d = blend(d, head(x, y, z), .06); d = blend(d, nose(x, y, z), .05); d = blend(d, jaw(x, y, z), .035); for (const e of lids) d = blend(d, e(x, y, z), .022); for (const e of rump) d = blend(d, e(x, y, z), .04);
    const ax = Math.abs(x); d -= .0055 * Math.exp(-(((ax - .098 - .02 * Math.sin(z * 9)) / .011) ** 2)) * smooth(.02, .05, y) * smooth(-.06, 0, z) * smooth(.3, .26, z); // the fold along each side of the back
    d += .006 * Math.exp(-(((y + .006 - .02 * smooth(.42, .27, z)) / .006) ** 2)) * smooth(.24, .29, z); // mouth
    d -= .004 * Math.exp(-(((Math.hypot(ax - .132, (y - .016), (z - .262)) - .02) / .006) ** 2)); return d + noise(x * 34, z * 34 + y * 20) * .0016;
  };
  const copper = [.60, .165, .016], tan = [.70, .285, .04], dark = [.05, .018, .008], cream = [.62, .52, .32], flank = [.36, .10, .016];
  const paint = (x, y, z) => {
    const ax = Math.abs(x), n = noise(x * 30 + 7, z * 30 + y * 22), ridge = .098 + .02 * Math.sin(z * 9); let c = mix3(copper, tan, clamp(.35 + n * .45 + noise(x * 9, z * 9) * .4)); c = mix3(c, flank, smooth(ridge - .004, ridge + .018, ax) * smooth(.3, .26, z) * smooth(.085, .06, y));
    c = mix3(c, [.72, .40, .09], Math.exp(-(((ax - ridge) / .010) ** 2)) * smooth(.02, .045, y) * smooth(-.06, 0, z) * smooth(.3, .27, z));
    const low = smooth(.0, -.045, y + n * .012); c = mix3(c, cream, low); c = mix3(c, [.3, .16, .06], low * smooth(.25, .5, noise(x * 26, z * 26)) * .5);
    const mouth = -.006 + .02 * smooth(.42, .27, z), mask = Math.exp(-(((y - mouth - .036 + .05 * smooth(.32, .2, z)) / .02) ** 2)) * smooth(.17, .21, z) * smooth(.47, .44, z) * smooth(.06, .085, ax + smooth(.38, .45, z) * .05); c = mix3(c, dark, mask * .92);
    c = mix3(c, [.74, .60, .33], Math.exp(-(((y - mouth - .011) / .008) ** 2)) * smooth(.2, .25, z)); c = mix3(c, dark, Math.exp(-(((y - mouth) / .0045) ** 2)) * smooth(.25, .3, z));
    if (Math.hypot(ax - .132, y - .016, z - .262) < .019) c = [.33, .13, .035]; if (Math.hypot(ax - .03, y - .042, z - .478) < .009) c = [.015, .006, .003]; return c;
  };
  A.add(sculpt(sdf, paint, [-.18, -.14, -.16], [.18, .15, .53], .0125), 0, 0, { weigh: (x, y, z) => { const w = smooth(.0, -.05, y) * smooth(.16, .25, z) * smooth(.46, .38, z) * smooth(.13, .06, Math.abs(x)); return w > .01 ? [0, 1, w] : null; } });
  both((s) => A.add(eyeball(.0405, [.0985, .0735, .354], s, 1.02, .22), 2, 1));
  const barred = (x, y, z, nx, ny) => mix3(mix3(copper, tan, .5 + .5 * noise(z * 30, x * 40)), cream, smooth(-.1, -.75, ny)), pale = () => [.60, .30, .07], hind = [[-.62, .1], [-.3, .15], [0, .19], [.3, .215], [.58, .165]], hand = [[-.75, .07], [-.25, .088], [.25, .092], [.75, .075]];
  A.add(limb(THIGH, [.056, .072, .066, .034], .9, 12), [3, 10], 2, { color: barred }); A.add(limb(SHANK, [.032, .05, .043, .021], .92, 11), [4, 11], 2, { color: barred }); A.add(limb(TARSUS, [.021, .0185, .017], .85), [5, 12], 2, { color: barred }); for (const g of foot(hind, .0082, .74, 1.15)) A.add(g, [6, 13], 3, { color: pale });
  A.add(limb(ARM, [.036, .038, .025], 1, 10), [7, 14], 2, { color: barred }); A.add(limb(FOREARM, [.024, .031, .025, .0165], .95, 10), [8, 15], 2, { color: barred }); for (const g of foot(hand, .0085, 0, 1.3)) A.add(g, [9, 16], 3, { color: pale });
  return A.done();
}
const frogSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3, envMapIntensity: 1.1 }), { tag: 'frog', gulp: true, ...PASS,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,
  normal: /* glsl */`if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }`,
  end: 'if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);' });

/* ---------- Rat: a brown forest rat with real layers of fur. ---------- */
// Bones: 0 hips, 1 chest, 2 head, 3 ears, then per side (4 / 10): thigh, shank, foot, arm, forearm, hand.
const R_THIGH = .115, R_SHANK = .125, R_ARM = .085, R_FORE = .1;
export const RAT = { chest: [0, .185, -.02], head: [0, .2, .2] };
function rat() {
  const A = new Assembly(), hips = blob([0, .185, -.19], [.128, .137, .205], .05), chest = blob([0, .172, .06], [.1, .108, .19], -.05), neck = capsule([0, .185, .12], [0, .2, .26], .085, .07), skull = blob([0, .206, .285], [.073, .07, .11], .12), muzzle = capsule([0, .194, .33], [0, .172, .452], .05, .0225), cheeks = both((s) => blob([s * .034, .172, .345], [.036, .034, .06])), brow = both((s) => blob([s * .045, .232, .305], [.024, .02, .035])), back = blob([0, .215, -.09], [.095, .098, .2]);
  const sdf = (x, y, z) => { let d = blend(hips(x, y, z), chest(x, y, z), .1); d = blend(d, back(x, y, z), .06); d = blend(d, neck(x, y, z), .05); d = blend(d, skull(x, y, z), .04); d = blend(d, muzzle(x, y, z), .035); for (const e of cheeks) d = blend(d, e(x, y, z), .02); for (const e of brow) d = blend(d, e(x, y, z), .015); d += .006 * Math.exp(-(((y - .156) / .005) ** 2)) * smooth(.36, .40, z); return d + noise(x * 30, z * 24 + y * 26) * .0022; };
  const coat = (x, y, z, low) => { const n = noise(x * 34, z * 22 + y * 30), dorsal = smooth(.08, .0, Math.abs(x)) * smooth(.24, .3, y); return mix3(mix3([.27, .148, .068], [.12, .06, .027], clamp(dorsal * .75 + .22 + n * .3)), [.52, .42, .30], low); };
  const paint = (x, y, z) => { if (z > .462 && y > .158) return [.85, .34, .29]; if (z > .37 && Math.abs(y - .156) < .0035) return [.17, .085, .055]; if (Math.hypot(Math.abs(x) - .052, y - .222, z - .33) < .021) return [.03, .014, .008]; return coat(x, y, z, Math.max(smooth(.13, .075, y), smooth(.17, .15, y) * smooth(.28, .34, z))); };
  const length = (x, y, z) => z > .452 ? 0 : lerp(.031, .0075, smooth(.13, .37, z)) * (1 - .3 * smooth(.12, .07, y)) * (Math.hypot(Math.abs(x) - .054, y - .222, z - .332) < .025 ? 0 : 1);
  const weigh = (x, y, z) => z < .1 ? [0, 1, smooth(-.14, .06, z)] : [1, 2, smooth(.12, .25, z)]; // bones bend through the loins and the neck
  A.add(sculpt(sdf, paint, [-.17, .02, -.45], [.17, .35, .5], .0175), 0, 0, { weigh, fur: length, layers: 9 });
  both((s) => A.add(eyeball(.0225, [.0545, .224, .332], s, 1.15, .2), 2, 1));
  // Ears: thin, cupped, nearly bare, with light coming through.
  both((s) => { const p = [], n = [], ix = [], c = [], U = 8, V = 14; for (const f of [1, -1]) { const base = p.length / 3; for (let i = 0; i <= U; i++) for (let k = 0; k < V; k++) { const r = i / U, a = k / V * TAU, x = Math.cos(a) * r * .043, y = Math.sin(a) * r * .053 + .042, cup = .03 * r * r * (1 + .3 * Math.cos(a)); p.push(x, y, cup + f * .0015); n.push(-Math.cos(a) * r * .9 * f, -Math.sin(a) * r * .9 * f, f); c.push(...mix3([.40, .165, .125], [.17, .082, .05], (f < 0 ? .75 : 0) + .25 * smooth(.75, 1, r))); if (i < U) { const q = base + i * V + k, w = base + i * V + (k + 1) % V; f > 0 ? ix.push(q, q + V, w, w, q + V, w + V) : ix.push(q, w, q + V, w, w + V, q + V); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.normalizeNormals(); g.rotateX(-.32); g.rotateZ(-s * .42); g.rotateY(s * .72); g.translate(s * .046, .245, .232); A.add(g, 3, 2); });
  // Whiskers.
  both((s) => { for (let i = 0; i < 9; i++) { const row = i % 3, l = .1 + .05 * ((i * 7) % 5) / 4, a = .55 + (i % 4) * .24, up = (row - 1) * .3, p = [], n = [], ix = []; for (let q = 0; q <= 6; q++) { const t = q / 6, r = l * t, x = s * (.022 + Math.sin(a) * r), y = .176 + row * .008 + Math.sin(up) * r - t * t * .022, z = .43 - row * .008 - i * .002 + Math.cos(a) * r * .5 - t * t * .03, w = lerp(.0014, .0004, t); p.push(x, y + w, z, x, y - w, z); n.push(0, 1, 0, 0, 1, 0); if (q < 6) { const b = q * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b, b + 2, b + 1, b + 1, b + 2, b + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); A.add(g, 2, 3, { color: () => [.5, .44, .36] }); } });
  const legs = (x, y, z, nx, ny) => coat(x + .3, .19, z, smooth(-.1, -.8, ny) * .6), fuzz = (len, k) => (x, y, z) => k * smooth(len * 1.12, len * .55, z), skin = () => [.47, .215, .165];
  A.add(limb(R_THIGH, [.066, .076, .062, .036], .95, 12), [4, 10], 0, { color: legs, fur: fuzz(R_THIGH * 1.4, .022), layers: 6 }); A.add(limb(R_SHANK, [.036, .033, .02, .0135], 1, 9), [5, 11], 0, { color: legs, fur: fuzz(R_SHANK, .011), layers: 4 });
  A.add(limb(R_ARM, [.044, .041, .027], 1, 10), [7, 13], 0, { color: legs, fur: fuzz(R_ARM * 1.4, .016), layers: 5 }); A.add(limb(R_FORE, [.0255, .0215, .012], 1, 8), [8, 14], 0, { color: legs, fur: fuzz(R_FORE, .009), layers: 4 });
  A.add(limb(.068, [.0135, .0165, .017], .62, 8), [6, 12], 2, { color: skin }); for (const g of foot([[-.42, .035], [-.2, .046], [0, .05], [.2, .046], [.42, .035]], .0062, 0, .7)) { g.translate(0, -.001, .066); A.add(g, [6, 12], 2, { color: skin }); }
  A.add(limb(.022, [.012, .0145, .013], .7, 8), [9, 15], 2, { color: skin }); for (const g of foot([[-.5, .028], [-.17, .036], [.17, .036], [.5, .028]], .0056, 0, .7)) { g.translate(0, -.001, .02); A.add(g, [9, 15], 2, { color: skin }); }
  return A.done();
}
const ratSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), { tag: 'rat', gulp: true, ...PASS,
  // Every layer keeps only the hairs still growing at that height; hairs lie back along the body.
  rough: /* glsl */`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      tall *= 1. - uSoak * (.30 + .35 * (1. - clump)); if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; diffuseColor.rgb *= 1. - uSoak * .45 * smoothstep(.55, .25, clump); // soaked fur parts into dark points
      // Fur that has been in the mouth clings together, dark and wet, and the bite has drawn a little blood.
      if (uGulp.w > 0.) { vec3 gv = jWorld() - uGulpAt; float far = -dot(gv, uGulp.xyz), near = smoothstep(1.4, 1., length(gv)) * uGulp.w, wet = near * smoothstep(.92, .62, far + clump * .14); diffuseColor.rgb *= 1. - .52 * wet; roughnessFactor = mix(roughnessFactor, .24, wet);
        float bite = near * smoothstep(.62, .78, aNoise(vRest * vec3(26., 26., 17.)) + .55 * exp(-pow((vRest.z - .13) / .075, 2.)) - .34) * smoothstep(.10, .2, vRest.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .004, .003), bite * .8); roughnessFactor = mix(roughnessFactor, .2, bite); } }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,
  normal: 'if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));',
  end: /* glsl */`if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y * (1. - .8 * uSoak); } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);` });
const tailSkin = () => jungle(new THREE.MeshStandardMaterial({ color: 0x9c6a58, roughness: .62 }), { tag: 'tail', gulp: true, fragmentHead: NOISE.replace('varying vec3 vRest; varying vec2 vKind;', 'varying vec2 vRing; vec3 vRest;'), vertexHead: 'attribute vec2 aRing; varying vec2 vRing;', vertex: 'vRing = aRing;',
  rough: 'vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));' });

const kits = {}, makers = {}; export const define = (kind, make) => { makers[kind] = make; };
export const kit = (kind) => kits[kind] ||= makers[kind]();
define('frog', () => ({ g: frog(), m: frogSkin(), bones: 17 })); define('rat', () => ({ g: rat(), m: ratSkin(), bones: 16, tail: tailSkin() }));
 const vec = () => new THREE.Vector3(), X = vec(), Y = vec(), Z = vec(), UP = new THREE.Vector3(0, 1, 0), T = vec(), K = vec();

export class Animal {
  constructor(kind) {
    const k = this.kit = kit(kind); this.root = new THREE.Group(); this.bones = Array.from({ length: k.bones }, () => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; this.root.add(b); return b; });
    const m = this.mesh = new THREE.SkinnedMesh(k.g, k.m); m.castShadow = m.receiveShadow = true; m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .2, 0), 1.3); this.root.add(m);
    // Full fur only close by on capable devices; the shadow needs none of it.
    const coats = k.g.userData.coats, wear = (n) => k.g.setDrawRange(0, coats[n]); m.onBeforeShadow = () => wear(0); m.onBeforeRender = (_, scene, camera) => { const e = m.matrixWorld.elements, d = Math.hypot(camera.position.x - e[12], camera.position.y - e[13], camera.position.z - e[14]) * Math.tan((camera.fov || 46) * .00873); wear(scene.userData.tier > 0 && d < 3.4 ? 2 : 1); };
    this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())); m.bind(this.skeleton, new THREE.Matrix4());
  }
  // Lay a bone from one joint toward another, keeping its own length.
  lay(i, from, to, up = UP) { Z.subVectors(to, from).normalize(); X.crossVectors(up, Z); if (X.lengthSq() < 1e-6) X.set(1, 0, 0); X.normalize(); Y.crossVectors(Z, X); this.bones[i].matrix.makeBasis(X, Y, Z).setPosition(from); }
  // Two bones reaching for a point, bending toward the given side.
  reach(i, from, to, a, b, pole, knee = K) { T.subVectors(to, from); let d = T.length(); const max = (a + b) * .995; if (d > max) { to.copy(from).addScaledVector(T, max / d); d = max; } T.normalize(); const q = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), side = X.copy(pole).addScaledVector(T, -pole.dot(T)).normalize(); knee.copy(from).addScaledVector(T, a * q).addScaledVector(side, a * Math.sqrt(1 - q * q)); this.lay(i, from, knee); this.lay(i + 1, knee, to); }
  dispose() { this.skeleton.dispose(); }
}

const FROG = { // hind joints relative to the hip: folded, and at full stretch
  sit: [[.185, .045, .2], [.075, -.075, -.03], [.165, -.107, .075], [.21, -.11, .26]], out: [[.075, -.03, -.264], [.03, -.055, -.54], [.04, -.075, -.685], [.075, -.12, -.88]] };
export class Frog extends Animal {
  constructor() { super('frog'); this.m = new THREE.Matrix4(); this.j = Array.from({ length: 6 }, vec); }
  // air: null on the ground, else 0..1 through the leap.
  pose({ air = null, crouch = 0, throat = 0, blink = 0, look = 0, shift = 0 }) {
    const f = air == null ? 0 : smooth(0, .13, air) * (1 - smooth(.62, .97, air)), reachOut = air == null ? 0 : smooth(.42, .75, air), up = air == null ? 0 : smooth(0, .15, air) * (1 - smooth(.9, 1, air)), pitch = lerp(.47 - crouch * .2, .08, f), y = lerp(.122 - crouch * .03, .16, f), m = this.m.makeRotationX(-pitch); m.setPosition(0, y, -.17);
    const [h, a, b, c, e, g] = this.j, turn = new THREE.Matrix4().makeRotationY(look); this.bones[0].matrix.copy(m).multiply(turn); this.bones[1].matrix.copy(this.bones[0].matrix).multiply(turn.makeTranslation(0, -.016 * throat, .003 * throat)); this.bones[2].matrix.copy(this.bones[0].matrix).multiply(turn.makeTranslation(0, -.036 * blink, 0));
    for (const s of [1, -1]) {
      const at = s > 0 ? 3 : 10, P = (k, o) => { const p = FROG.sit[k], q = FROG.out[k]; return o.set(s * lerp(p[0], q[0], f), lerp(p[1], q[1], f) - (f ? 0 : y - .122), lerp(p[2], q[2], f)); };
      h.set(s * .062, -.012, .0).applyMatrix4(m); const go = (o, k, from, len) => { P(k, o); o.x += s * .062; o.y += lerp(.122, y, f); o.z -= .17; T.subVectors(o, from).normalize(); o.copy(from).addScaledVector(T, len); };
      go(a, 0, h, THIGH); go(b, 1, a, SHANK); if (!f) b.y = Math.max(b.y, .03); go(c, 2, b, TARSUS); if (!f) c.y = .014; go(e, 3, c, .2); if (!f) e.y = .010; this.lay(at, h, a); this.lay(at + 1, a, b); this.lay(at + 2, b, c); this.lay(at + 3, c, e);
      h.set(s * .098, -.045, .225).applyMatrix4(m); a.set(s * (.168 + .01 * shift * s), .018, .125); b.set(h.x + s * .035, h.y - .075, h.z - .17); c.set(h.x + s * .03, h.y - .13, h.z + .16); b.lerp(c, reachOut); a.lerp(b, up); g.set(s * .75, .1, -.8); this.reach(at + 4, h, a, ARM, FOREARM, g); e.copy(a); e.x += s * .03; e.z += .1; if (up) { T.subVectors(a, K).normalize(); e.lerp(b.copy(a).addScaledVector(T, .1), up); } this.lay(at + 6, a, e);
    }
  }
}

const TAIL = 22, AROUND = 7;
export class Rat extends Animal {
  constructor() {
    super('rat'); this.j = Array.from({ length: 5 }, vec); this.hip = new THREE.Matrix4(); this.chest = new THREE.Matrix4(); this.head = new THREE.Matrix4(); this.t = new THREE.Matrix4(); this.e = new THREE.Euler();
    const g = new THREE.BufferGeometry(), ix = [], ring = []; for (let i = 0; i < TAIL; i++) for (let k = 0; k <= AROUND; k++) { ring.push(k / AROUND, i / (TAIL - 1)); if (i < TAIL - 1 && k < AROUND) { const a = i * (AROUND + 1) + k, b = a + AROUND + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } }
    for (const n of ['position', 'normal']) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(TAIL * (AROUND + 1) * 3), 3)); g.setAttribute('aRing', new THREE.Float32BufferAttribute(ring, 2)); g.setIndex(ix); this.tail = new THREE.Mesh(g, this.kit.tail); this.tail.frustumCulled = false; this.tail.castShadow = this.tail.receiveShadow = true; this.root.add(this.tail);
  }
  about(out, parent, p, x, y, z) { out.makeRotationFromEuler(this.e.set(x, y, z, 'YXZ')).multiply(this.t.makeTranslation(-p[0], -p[1], -p[2])); out.premultiply(this.t.makeTranslation(p[0], p[1], p[2])).premultiply(parent); return out; }
  // stride: phase of the gait; run 0..1; upright 0..1; wash: paws to the face.
  pose({ t, stride, run, gallop, upright, wash, lookY, sniff, turn: bend, breath }) {
    const wave = Math.sin(stride) * gallop, one = this.t.identity().clone(), hop = (Math.abs(Math.sin(stride * .5 + .6)) * .045 * gallop + .006 * Math.sin(stride * 2) * run * (1 - gallop)); this.about(this.hip, one.makeTranslation(0, hop - .02 * upright, 0), [0, .16, -.2], -upright * .62 + wave * .16, 0, Math.sin(stride) * .05 * run * (1 - gallop));
    this.about(this.chest, this.hip, RAT.chest, -upright * .42 - wave * .3 + breath, bend * .5, 0); this.about(this.head, this.chest, RAT.head, upright * .72 + wave * .16 + sniff + wash * .4, lookY + bend * .4, lookY * -.25);
    this.bones[0].matrix.copy(this.hip); this.bones[1].matrix.copy(this.chest); this.bones[2].matrix.copy(this.head); this.bones[3].matrix.copy(this.head);
    const [h, a, b, c, pole] = this.j, step = (phase) => { const q = (phase / TAU % 1 + 1) % 1; return q < .5 ? [lerp(.095, -.095, q * 2), 0, 0] : [lerp(-.095, .095, smooth(0, 1, q * 2 - 1)), Math.sin((q * 2 - 1) * Math.PI) * lerp(.035, .06, gallop), 1]; };
    for (const s of [1, -1]) {
      const at = s > 0 ? 4 : 10, side = s > 0 ? 0 : 1, hind = step(stride + lerp(side * Math.PI, side * .5, gallop)), fore = step(stride + lerp((1 - side) * Math.PI, 2.7 + side * .8, gallop));
      h.set(s * .078, .165, -.2).applyMatrix4(this.hip); a.set(s * .088, .034 + hind[1] * run, -.235 + hind[0] * run + upright * .05); if (hind[2]) a.y += .02 * run; pole.set(s * .25, .25, 1); this.reach(at, h, a, R_THIGH, R_SHANK, pole); b.set(a.x + s * .012, .009 + hind[1] * run * .9, a.z + .1); if (hind[2]) b.y -= hind[1] * run * .5; this.lay(at + 2, a, b);
      h.set(s * .062, .15, .115).applyMatrix4(this.chest); a.set(s * .06, .022 + fore[1] * run, .155 + fore[0] * run); c.set(s * .035, h.y - .055, h.z + .105); a.lerp(c, smooth(.12, .5, upright)); if (wash > .01) { c.set(s * (.036 + .012 * Math.sin(t * 17)), .19 + .022 * Math.sin(t * 17 + s * .5), .425).applyMatrix4(this.head); a.lerp(c, wash); } pole.set(s * .3, -.1, -1); this.reach(at + 3, h, a, R_ARM, R_FORE, pole); b.set(a.x, a.y - .015 - .04 * upright, a.z + .05 * (1 - wash * .6)); if (fore[2]) b.y -= .035 * run; this.lay(at + 5, a, b);
    }
    // The tail leaves the rump, drops, and drags in loose curves that answer the turning of the body.
    const root = a.set(0, .15, -.375).applyMatrix4(this.hip), at = (q, o) => o.set(root.x + (Math.sin(q * 5.2 - t * 1.3 - stride * .35) * .09 * q - bend * .5 * q * q) , lerp(root.y, .022 + .05 * gallop * Math.sin(q * 6 - stride), smooth(0, .34, q)), root.z - q * .74);
    this.whip(at);
  }
  whip(at) {
    const [h, , b, c] = this.w ||= Array.from({ length: 4 }, vec), P = this.tail.geometry.attributes.position, N = this.tail.geometry.attributes.normal;
    for (let i = 0; i < TAIL; i++) { const q = i / (TAIL - 1), r = lerp(.0215, .0045, q ** .8); at(q, b); at(Math.min(1, q + .03), c); at(Math.max(0, q - .03), h); Z.subVectors(c, h).normalize(); X.crossVectors(UP, Z).normalize(); Y.crossVectors(Z, X); for (let k = 0; k <= AROUND; k++) { const w = k / AROUND * TAU, u = Math.cos(w), v = Math.sin(w), n = i * (AROUND + 1) + k; N.setXYZ(n, X.x * u + Y.x * v, X.y * u + Y.y * v, X.z * u + Y.z * v); P.setXYZ(n, b.x + N.getX(n) * r, b.y + N.getY(n) * r, b.z + N.getZ(n) * r); } } P.needsUpdate = N.needsUpdate = true;
  }
  // Where every bone is at this moment, in the world, so that a grip can carry on from it.
  grab(group) { group.updateMatrixWorld(true); const m = new THREE.Matrix4(), s = group.scale.x; return this.bones.map((b) => { const o = { p: vec(), q: new THREE.Quaternion(), s: vec() }; m.multiplyMatrices(group.matrixWorld, b.matrix).decompose(o.p, o.q, o.s); o.p.divideScalar(s); return o; }); }
  // Held by the head: the spine follows the line it is drawn along, the legs kick and then trail, and the tail lashes and falls slack.
  hold({ from, k, group, O, size, track, up, eaten, fight, limp, t, ground, clear }) {
    const o = this.h ||= { p: vec(), f: vec(), x: vec(), y: vec(), m: new THREE.Matrix4(), a: vec(), b: vec(), c: vec(), pole: vec(), h: vec(), q: new THREE.Quaternion(), u: vec(), one: new THREE.Vector3(1, 1, 1), g: vec() }, low = (ground - O.y) / size, GRIPPED = .30;
    group.position.copy(O); group.rotation.set(0, 0, 0); group.scale.setScalar(size); group.children[0].rotation.set(0, 0, 0);
    // A frame on that line, `z` along the resting animal; twist rolls it, sway bends it aside.
    const frame = (out, z, y, twist, sx = 0, sy = 0) => { const q = (GRIPPED - z) * size - eaten; track(q, o.p, o.f); o.u.copy(up).applyAxisAngle(o.f, twist); o.x.crossVectors(o.u, o.f).normalize(); o.y.crossVectors(o.f, o.x); out.makeBasis(o.x, o.y, o.f); o.p.divideScalar(size); o.p.addScaledVector(o.x, sx).addScaledVector(o.y, sy); out.setPosition(o.p); out.multiply(this.t.makeTranslation(0, -y, -z)); return out; };
    const w = fight * Math.sin(t * 23), v = fight * Math.sin(t * 17 + 1), breath = .006 * Math.sin(t * 15) * (1 - limp);
    frame(this.head, .285, .20, w * .10); frame(this.chest, .02, .165, v * .16, w * .012, breath); frame(this.hip, -.2, .16, w * .3 + limp * .25, v * .03, w * .02);
    const go = (i, m) => { this.bones[i].matrix.copy(m); }; go(0, this.hip); go(1, this.chest); go(2, this.head); go(3, this.head);
    const along = (m, x, y, z, out) => out.set(x, y, z).applyMatrix4(m), floor = (p, h) => { if (p.y < low + h) p.y = low + h; return p; };
    for (const s of [1, -1]) {
      const at = s > 0 ? 4 : 10, beat = Math.sin(t * 27 + s * 1.3) * fight, reach = lerp(.5 + .5 * beat, .72, limp), { a, b, h, pole } = o;
      along(this.hip, s * .078, .165, -.2, h); along(this.hip, s * (.075 + .02 * beat), .115 - .03 * limp - .035 * beat, -.27 - .15 * reach, a); floor(a, .02); pole.set(s * .25, -.9, .5).transformDirection(this.hip); this.reach(at, h, a, R_THIGH, R_SHANK, pole); along(this.hip, s * .085, .08 - .05 * beat - .02 * limp, -.38 - .15 * reach, b); floor(b, .012); this.lay(at + 2, a, b);
      along(this.chest, s * .062, .15, .115, h); along(this.chest, s * (.07 + .008 * beat), .075 + .02 * beat, .045 - .07 * reach, a); floor(a, .02); pole.set(s * .4, -.8, .3).transformDirection(this.chest); this.reach(at + 3, h, a, R_ARM, R_FORE, pole); along(this.chest, s * .066, .055 + .02 * beat, -.01 - .07 * reach, b); floor(b, .012); this.lay(at + 5, a, b);
    }
    if (k < 1) for (let i = 0; i < 16; i++) { const m = this.bones[i].matrix; m.decompose(o.a, o.q, o.b); o.a.addScaledVector(o.g.copy(O).divideScalar(size), 1).lerp(from[i].p, 1 - k).sub(o.g); o.q.slerp(from[i].q, 1 - k); m.compose(o.a, o.q, o.one); }
    const root = o.c.set(0, .15, -.375).applyMatrix4(this.bones[0].matrix), back = o.a.set(0, -.1, -1).transformDirection(this.bones[0].matrix), side = o.b.set(1, 0, 0).transformDirection(this.bones[0].matrix), rise = o.pole.set(0, 1, 0).transformDirection(this.bones[0].matrix);
    // Once the hips are in, the tail follows them round the lips.
    const inside = -((GRIPPED + .375) * size - eaten); this.whip((q, out) => { const d = q * .74; if (inside > -.25 && !(k < 1)) { track(d * size - inside, out, o.h); out.divideScalar(size); const free = Math.max(0, d - Math.max(0, inside) / size); out.y -= .55 * free * smooth(0, .3, free); out.addScaledVector(side, Math.sin(q * 5 + t * 2) * .02 * free); } else { out.copy(root).addScaledVector(back, d * (1 - .3 * q * limp)); const l = Math.sin(q * 5.5 - t * 15) * .16 * fight * q + Math.sin(q * 4.4 + .6) * .07 * q; out.addScaledVector(side, l).addScaledVector(rise, Math.cos(q * 4.5 - t * 11) * .10 * fight * q); out.y -= q * q * (.10 + .5 * limp); } if (clear && q > .12) { out.multiplyScalar(size).add(O); clear(out); out.sub(O).divideScalar(size); } if (out.y < low + .014) out.y = low + .014; });
  }
  dispose() { super.dispose(); this.tail.geometry.dispose(); }
}
