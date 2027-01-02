// Merges thousands of small parts into a few chunked meshes per material.
import * as THREE from '../vendor/three.module.js';

/** Middles of the planks in the wood sheet, in metres: a board up to 16 cm wide laid there shows no seam. */
export const CLEAN = [0.105, 0.305, 0.505, 0.705, 0.90, 1.105, 1.31, 1.51, 1.71];
export const METRES = { sett: 4, plaster: 6, brick: 3, stone: 3, wood: 2, iron: 2, tile: 2, cloth: 0.5, blade: 1, paddy: 1, soil: 2, earth: 4, bush: 1, plain: 1, metal: 1, glass: 1, sign: 1, window: 1, gloss: 1, enamel: 1, brass: 1, goods: 1, shade: 1, leaf: 1, turf: 2, roof: 1, hull: 2, canvas: 0.5, gilt: 1, shipname: 1, timber: 2, fresh: 2, aged: 2, rope: 0.17, meat: 1, ticket: 1, bark: 1.2, drystone: 2.4, limewash: 4, frond: 1, leather: 1, hide: 1, still: 1, flame: 1 };
const CHUNK = 26;
const _c = new THREE.Color(), _v = new THREE.Vector3(), _n = new THREE.Vector3();

/** A folded or pinched face can leave a zero normal or a missing uv; either one turns into a white flare once normalised. */
export function tidy(b) {
  const n = b.n, u = b.u; for (let i = 0; i < n.length; i += 3) if (!(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2] > 0.01)) { n[i] = 0; n[i + 1] = 1; n[i + 2] = 0; }
  for (let i = 0; i < u.length; i++) if (!Number.isFinite(u[i])) u[i] = 0;
}
/** Sharp corners in a pipe or rod eased into the curve a bender would leave. */
function bend(P, R) {
  const o = [P[0]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; for (let i = 1; i < P.length - 1; i++) { const p = P[i], a = sub(P[i - 1], p), b = sub(P[i + 1], p), la = Math.hypot(...a) || 1, lb = Math.hypot(...b) || 1, c = -(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / la / lb; if (c > 0.95) { o.push(p); continue; }
    const t = Math.min(R * Math.min(2.2, 0.4 + (1 - c) * 1.6), la * 0.46, lb * 0.46), A = p.map((v, k) => v + a[k] / la * t), C = p.map((v, k) => v + b[k] / lb * t), n = 6; for (let j = 0; j <= n; j++) { const u = j / n, m = 1 - u; o.push(p.map((v, k) => A[k] * m * m + v * 2 * u * m + C[k] * u * u)); } }
  o.push(P.at(-1)); return o;
}
/** Smooth path and radii through a few stations, each [x, y, z, half-width, half-height]. */
export function flow(S, n = 5) {
  const pts = [], rad = [], at = i => S[Math.min(S.length - 1, Math.max(0, i))]; for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < n + (i === S.length - 2 ? 1 : 0); j++) { const t = j / n, v = [0, 1, 2, 3, 4].map(k => { const a = at(i - 1)[k], b = at(i)[k], c = at(i + 1)[k], d = at(i + 2)[k]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }); pts.push(v.slice(0, 3)); rad.push([Math.max(0.0008, v[3]), Math.max(0.0008, v[4])]); }
  return [pts, rad];
}
export class Kit {
  constructor() { this.b = new Map(); this.m = new THREE.Matrix4(); this.stack = []; this.tris = 0; this.mute = false; this.tag = null; }
  frame(x, y, z, yaw = 0) { this.m.makeRotationY(yaw).setPosition(x, y, z); return this; }
  push(x, y, z, yaw = 0, pitch = 0, roll = 0) {
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ')).setPosition(x, y, z)); return this;
  }
  pop() { this.m.copy(this.stack.pop()); return this; }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.m); }
  buf(mat) {
    if (this.mute) return { p: [], n: [], u: [], c: [], w: [], i: [] }; // rehearsed, not built
    const e = this.m.elements, k = this.tag !== null ? mat + '|' + this.tag : mat + '|' + Math.floor(e[12] / CHUNK) + '|' + Math.floor(e[14] / CHUNK);
    let b = this.b.get(k); if (!b) this.b.set(k, b = { mat, tag: this.tag, p: [], n: [], u: [], c: [], w: [], i: [] });
    return b;
  }
  vert(b, x, y, z, nx, ny, nz, u, v, r, g, bl, w = 0) {
    _v.set(x, y, z).applyMatrix4(this.m); _n.set(nx, ny, nz).transformDirection(this.m);
    b.p.push(_v.x, _v.y, _v.z); b.n.push(_n.x, _n.y, _n.z); b.u.push(u, v); b.c.push(r, g, bl); b.w.push(w);
    return b.p.length / 3 - 1;
  }
  /** Planar quad a,b,c,d counter-clockwise; uv explicit or [u0,v0,u1,v1]; ao darkens the a-b edge. */
  quad(mat, a, b, c, d, uv, color = 0xffffff, ao = 1, aoTop = 1) {
    const B = this.buf(mat); _c.set(color);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const s = B.p.length / 3, { r, g, b: bl } = _c;
    this.vert(B, ...a, nx, ny, nz, uv[0], uv[1], r * ao, g * ao, bl * ao); this.vert(B, ...b, nx, ny, nz, uv[2], uv[1], r * ao, g * ao, bl * ao);
    this.vert(B, ...c, nx, ny, nz, uv[2], uv[3], r * aoTop, g * aoTop, bl * aoTop); this.vert(B, ...d, nx, ny, nz, uv[0], uv[3], r * aoTop, g * aoTop, bl * aoTop);
    B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); this.tris += 2;
  }
  /** Front-facing (+z) wall rectangle with metre UVs. */
  wall(mat, x0, y0, x1, y1, z, color, o = 0, ao = 1) {
    const k = 1 / METRES[mat];
    this.quad(mat, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [(x0 + o) * k, y0 * k, (x1 + o) * k, y1 * k], color, ao);
  }
  /** Box by min corner + size. skip: letters among l r b t d f (left right bottom top back front). swap: grain along x. */
  box(mat, x, y, z, w, h, d, color = 0xffffff, { skip = '', ao = 1, swap = false, o = 0, e: v = 0, clean = false, fine = 1 } = {}) { // o: which board of the texture, e: how far along it a swapped one begins, clean: one piece of wood with no joint in it, fine: less than 1 for a surface worked smooth
    const k = fine / METRES[mat], one = v => clean ? Math.min(v * k, 0.08) : v * k, X = x + w, Y = y + h, Z = z + d;
    const q = (a, b, c, e, W, H, a0) => this.quad(mat, a, b, c, e, swap ? [o + H * k, 0, o, W * k] : [o, 0, o + one(W), H * k], color, a0);
    const Q = swap ? (a, b, c, e, W, H, a0) => this.quad(mat, b, c, e, a, [o, v, o + one(H), v + W * k], color, 1) : q;
    if (!skip.includes('f')) Q([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z], w, h, ao);
    if (!skip.includes('d')) Q([X, y, z], [x, y, z], [x, Y, z], [X, Y, z], w, h, ao);
    if (!skip.includes('l')) Q([x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z], d, h, ao);
    if (!skip.includes('r')) Q([X, y, Z], [X, y, z], [X, Y, z], [X, Y, Z], d, h, ao);
    if (!skip.includes('t')) Q([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z], w, d, 1);
    if (!skip.includes('b')) Q([x, y, z], [X, y, z], [X, y, Z], [x, y, Z], w, d, 0.6);
  }
  /** Lathe: profile [[radius, y, shade?]...]. */
  lathe(mat, x, y, z, prof, seg = 10, color = 0xffffff, a0 = 0, a1 = Math.PI * 2, sq = 1) {
    const B = this.buf(mat), k = 1 / METRES[mat], N = prof.length - 1, rm = Math.max(...prof.map(p => p[0])); _c.set(color); if (seg >= 9 && a1 - a0 > 6) seg = Math.max(seg, rm > 0.3 ? 24 : rm > 0.12 ? 16 : seg);
    const D = []; for (let i = 0; i < N; i++) { const r = prof[i + 1][0] - prof[i][0], h = prof[i + 1][1] - prof[i][1], l = Math.hypot(r, h) || 1; D.push([r / l, h / l, l]); }
    // the outline is cut into runs wherever it turns a hard corner or goes from upright to lying flat, so edges stay crisp and the grain never shears
    const flat = i => Math.abs(D[i][1]) < 0.45, turn = i => D[i - 1][0] * D[i][0] + D[i - 1][1] * D[i][1]; let L = 0;
    for (let i = 0; i < N;) {
      let j = i + 1; while (j < N && flat(j) === flat(i) && turn(j) > 0.62) j++;
      const F = flat(i), R = Math.max(0.03, prof.slice(i, j + 1).reduce((s, p) => s + p[0], 0) / (j - i + 1)), s = B.p.length / 3, w = seg + 1;
      for (let e = i; e <= j; e++) {
        const p = prof[e], a = e > i || (e && turn(e) > 0.62) ? D[e - 1] : D[e], b = e < j || (e < N && turn(e) > 0.62) ? D[e] : D[e - 1], dr = a[0] + b[0], dy = a[1] + b[1], l = Math.hypot(dr, dy) || 1, h = p[2] ?? 1; if (e > i) L += D[e - 1][2];
        for (let q = 0; q <= seg; q++) { const an = a0 + (a1 - a0) * q / seg, ca = Math.cos(an), sa = Math.sin(an), X = p[0] * ca, Z = p[0] * sa * sq; this.vert(B, x + X, y + p[1], z + Z, dy / l * ca, -dr / l, dy / l * sa, F ? X * k : an * R * k, F ? Z * k : L * k, _c.r * h, _c.g * h, _c.b * h); }
      }
      for (let e = 0; e < j - i; e++) for (let q = 0; q < seg; q++) { const a = s + e * w + q; B.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); this.tris += 2; }
      i = j;
    }
  }
  /** Something thrown on a wheel: the same outline as a lathe, drawn as one flowing line, with the faint rings a potter's fingers leave. */
  turned(mat, x, y, z, prof, seg = 24, color = 0xffffff, cut = 4, band = null) {
    const P = [], at = i => prof[Math.max(0, Math.min(prof.length - 1, i))];
    for (let i = 0; i < prof.length - 1; i++) for (let s = 0; s < cut; s++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], k = q => Math.max(1e-4, Math.sqrt(Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]))), t0 = k([a, b]), t1 = k([b, c]), t2 = k([c, d]), t = s / cut, h = j => { const m1 = (c[j] - b[j]) + t1 * ((b[j] - a[j]) / t0 - (c[j] - a[j]) / (t0 + t1)), m2 = (c[j] - b[j]) + t1 * ((d[j] - c[j]) / t2 - (d[j] - b[j]) / (t1 + t2)); return (2 * t ** 3 - 3 * t * t + 1) * b[j] + (t ** 3 - 2 * t * t + t) * m1 + (-2 * t ** 3 + 3 * t * t) * c[j] + (t ** 3 - t * t) * m2; }; P.push([Math.max(0.0005, h(0)), h(1), ((b[2] ?? 1) + ((c[2] ?? 1) - (b[2] ?? 1)) * t) * (1 + 0.035 * Math.sin((i * cut + s) * 2.1))]); }
    P.push(at(prof.length - 1)); this.lathe(mat, x, y, z, P, seg, color); if (band) this.lathe(mat, x, y, z, P.slice(band[0] * cut, band[1] * cut + 1).map(p => [p[0] + 0.0007, p[1], p[2]]), seg, band[2]);
  }
  cyl(mat, x, y, z, r, h, seg = 8, color = 0xffffff, r2 = r, cap = true) {
    this.lathe(mat, x, y, z, cap ? [[0.001, 0], [r * 0.999, 0], [r, 0], [r2, h], [r2 * 0.999, h], [0.001, h]] : [[r, 0], [r2, h]], seg, color);
  }
  /** A round of joined boards with a turned edge, its foot at y: grain straight across the top and along the rim, never a seam cut short by the edge. */
  disc(mat, x, y, z, r, h, color, pick = 0) {
    const b = 0.007, R = r - b, m = Math.max(1, Math.ceil(2 * R / 0.165)), c = new THREE.Color(color);
    for (const s of [1, 0]) for (let i = 0; i < m; i++) { const a = -R + 2 * R * i / m, w = 2 * R / m; this.sheet(mat, 6, 1, (u, v) => { const X = a + w * (s ? u : 1 - u), Z = Math.sqrt(Math.max(0, R * R - X * X)); return [x + X, y + (s ? h : 0), z + Z - 2 * Z * v]; }, c.clone().multiplyScalar((s ? 1 : 0.5) * (0.94 + 0.12 * ((i * 0.618 + pick * 0.3) % 1))).getHex(), null, w * 0.94, 2 * R, CLEAN[(pick + i) % CLEAN.length] - w * 0.47, pick * 0.31); }
    this.sheet(mat, 8, 32, (u, v) => { const t = u * 8, a = -v * Math.PI * 2, k = t <= 3 ? t / 3 * Math.PI / 2 : t >= 5 ? Math.PI / 2 + (t - 5) / 3 * Math.PI / 2 : Math.PI / 2, rr = R + b * Math.sin(k), yy = t <= 3 ? h - b + b * Math.cos(k) : t >= 5 ? b + b * Math.cos(k) : h - b + (2 * b - h) * (t - 3) / 2; return [x + Math.cos(a) * rr, y + yy, z + Math.sin(a) * rr]; }, c.clone().multiplyScalar(0.86).getHex(), null, h + 0.012, 1, CLEAN[pick % CLEAN.length] - h / 2, pick * 0.17);
  }
  /** Box with softened edges, centred on x and z, standing on y. */
  rbox(mat, x, y, z, w, h, d, r = 0.008, color = 0xffffff, ao = 1, o = 0) {
    const B = this.buf(mat), s = B.p.length / 3, H = [w / 2, h / 2, d / 2], k = 1 / METRES[mat], id = (a, i, j, l) => s + ((i * 4 + j * 2 + l) * 3) + a; _c.set(color); const { r: R, g: G, b: L } = _c; r = Math.min(r, w * 0.45, h * 0.45, d * 0.45);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let l = 0; l < 2; l++) { const S = [i * 2 - 1, j * 2 - 1, l * 2 - 1], m = j ? 1 : ao; for (let a = 0; a < 3; a++) { const p = S.map((q, b) => q * (H[b] - (b === a ? 0 : r))), n = S.map((q, b) => q * (b === a ? 1 : 0.32)), g = Math.hypot(...n), U = a === 0 ? p[2] : p[0], V = a === 1 ? p[2] : p[1]; this.vert(B, x + p[0], y + H[1] + p[1], z + p[2], n[0] / g, n[1] / g, n[2] / g, o ? (Math.abs((w > d ? p[2] : p[0])) + (a === 1 ? 0 : 0.004)) * Math.sign(w > d ? p[2] : p[0]) * k + o * k : w > h ? V * k : U * k, o ? (w > d ? p[0] : p[2]) * k + o * 0.37 : w > h ? U * k : V * k, R * m, G * m, L * m); } }
    const P = v => [B.p[v * 3], B.p[v * 3 + 1], B.p[v * 3 + 2]], C = this.world(x, y + H[1], z), T = (a, b, c) => { const p = P(a), q = P(b), t = P(c), u = [0, 1, 2].map(i => q[i] - p[i]), v = [0, 1, 2].map(i => t[i] - p[i]), o = [p[0] - C.x, p[1] - C.y, p[2] - C.z]; (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2] > 0 ? B.i.push(a, b, c) : B.i.push(a, c, b); this.tris++; }, F = (a, b, c, e) => { T(a, b, c); T(a, c, e); };
    if (this.mute) return;
    for (const q of [0, 1]) { F(id(0, q, 0, 0), id(0, q, 1, 0), id(0, q, 1, 1), id(0, q, 0, 1)); F(id(1, 0, q, 0), id(1, 1, q, 0), id(1, 1, q, 1), id(1, 0, q, 1)); F(id(2, 0, 0, q), id(2, 1, 0, q), id(2, 1, 1, q), id(2, 0, 1, q));
      for (const t of [0, 1]) { F(id(0, q, t, 0), id(0, q, t, 1), id(1, q, t, 1), id(1, q, t, 0)); F(id(1, 0, q, t), id(1, 1, q, t), id(2, 1, q, t), id(2, 0, q, t)); F(id(0, q, 0, t), id(0, q, 1, t), id(2, q, 1, t), id(2, q, 0, t)); for (const v of [0, 1]) T(id(0, q, t, v), id(1, q, t, v), id(2, q, t, v)); } }
  }
  /** Merge a ready-made, vertex-coloured geometry. */
  geo(mat, g, x, y, z, s, color = 0xffffff, rot) {
    this.push(x, y, z, rot?.[1] || 0, rot?.[0] || 0, rot?.[2] || 0); const B = this.buf(mat), o = B.p.length / 3, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, t = g.attributes.uv; _c.set(color); const { r, g: gr, b } = _c, S = Array.isArray(s) ? s : [s, s, s];
    for (let i = 0; i < p.count; i++) this.vert(B, p.getX(i) * S[0], p.getY(i) * S[1], p.getZ(i) * S[2], n.getX(i), n.getY(i), n.getZ(i), t ? t.getX(i) : 0, t ? t.getY(i) : 0, r * (c ? c.getX(i) : 1), gr * (c ? c.getY(i) : 1), b * (c ? c.getZ(i) : 1));
    if (g.index) for (let i = 0; i < g.index.count; i++) B.i.push(o + g.index.getX(i)); else for (let i = 0; i < p.count; i++) B.i.push(o + i); this.tris += (g.index ? g.index.count : p.count) / 3; this.pop();
  }
  /** Tube through local points. */
  tube(mat, pts, r, seg = 4, color = 0xffffff, wind = 0) {
    if (r >= 0.009 && pts.length > 2 && pts.length < 9) pts = bend(pts, Math.max(r * 4.5, 0.045)); if (mat === 'metal' && r >= 0.012) seg = Math.max(seg, r > 0.028 ? 10 : 7);
    this.loft(mat, pts, pts.map(() => [r, r]), seg, color, wind, r >= 0.012);
  }
  /** A run of oval sections along a path: rad[i] is [half-width sideways, half-height]. up: which way is height at the start. */
  loft(mat, pts, rad, seg = 10, color = 0xffffff, wind = 0, ends = true, up = null) {
    const B = this.buf(mat), s = B.p.length / 3, n = pts.length, w = seg + 1, k = 1 / (METRES[mat] || 1); _c.set(color); let L = 0, N = null;
    const T = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1; return d.map(v => v / l); });
    pts.forEach((p, i) => {
      const t = T[i]; if (!N) N = up || (Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]); const d = N[0] * t[0] + N[1] * t[1] + N[2] * t[2]; N = [N[0] - t[0] * d, N[1] - t[1] * d, N[2] - t[2] * d]; const m = Math.hypot(...N) || 1; N = N.map(v => v / m); // carried along the path, so it never spins
      const S = [t[1] * N[2] - t[2] * N[1], t[2] * N[0] - t[0] * N[2], t[0] * N[1] - t[1] * N[0]], [a, b] = rad[i]; if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], p[2] - pts[i - 1][2]);
      for (let j = 0; j <= seg; j++) { const an = j / seg * Math.PI * 2, c = Math.cos(an), q = Math.sin(an), l = Math.hypot(c * a, q * b) || 1, e = c * a / l, f = q * b / l; this.vert(B, p[0] + N[0] * c * b + S[0] * q * a, p[1] + N[1] * c * b + S[1] * q * a, p[2] + N[2] * c * b + S[2] * q * a, N[0] * e + S[0] * f, N[1] * e + S[1] * f, N[2] * e + S[2] * f, j / seg * Math.max(a, b) * 6.3 * k, L * k, _c.r, _c.g, _c.b, wind * Math.sin(i / (n - 1) * Math.PI)); }
    });
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = s + i * w + j; B.i.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); this.tris += 2; }
    if (!ends || this.mute) return;
    for (const [i, q] of [[0, -1], [n - 1, 1]]) { const v = B.p.length / 3; _v.set(...T[i]).multiplyScalar(q).transformDirection(this.m); for (let j = 0; j < seg; j++) { const e = (s + i * w + j) * 3; B.p.push(B.p[e], B.p[e + 1], B.p[e + 2]); B.n.push(_v.x, _v.y, _v.z); B.u.push(Math.cos(j / seg * 6.283) * rad[i][0] * k, Math.sin(j / seg * 6.283) * rad[i][1] * k); B.c.push(_c.r, _c.g, _c.b); B.w.push(0); if (B.f) B.f.push(this.fin[1], this.fin[2], this.fin[3]); } for (let j = 1; j < seg - 1; j++) i ? B.i.push(v, v + j, v + j + 1) : B.i.push(v, v + j + 1, v + j); this.tris += seg - 2; }
  }
  /** Parametric sheet f(u,v)->[x,y,z], colour fn(u,v)->hex, wind fn(u,v)->0..1 */
  sheet(mat, nu, nv, f, color, wind, su = 1, sv = 1, ou = 0, ov = 0) {
    const B = this.buf(mat), s = B.p.length / 3, k = 1 / METRES[mat], e = 1e-3, col = typeof color === 'function' ? color : () => color;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, p = f(u, v), a = f(u + e, v), b = f(u, v + e);
      const ux = a[0] - p[0], uy = a[1] - p[1], uz = a[2] - p[2], vx = b[0] - p[0], vy = b[1] - p[1], vz = b[2] - p[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
      _c.set(col(u, v));
      this.vert(B, ...p, nx / l, ny / l, nz / l, (ou + u * su) * k, (ov + v * sv) * k, _c.r, _c.g, _c.b, wind ? wind(u, v) : 0);
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j * w + i; B.i.push(a, a + 1, a + w + 1, a, a + w + 1, a + w); this.tris += 2; }
  }
  build(scene, mats, wind = []) {
    const out = [];
    for (const b of this.b.values()) {
      const g = new THREE.BufferGeometry();
      tidy(b); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
      g.setAttribute('normal', new THREE.Int8BufferAttribute(b.n.map(v => Math.round(v * 127)), 3, true));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
      g.setAttribute('color', new THREE.Uint16BufferAttribute(b.c.map(v => Math.min(1, v) * 65535), 3, true));
      if (wind.includes(b.mat)) g.setAttribute('aWind', new THREE.Uint8BufferAttribute(b.w.map(v => Math.min(1, Math.max(0, v)) * 255), 1, true));
      g.setIndex(b.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.i, 1) : new THREE.Uint16BufferAttribute(b.i, 1));
      const m = new THREE.Mesh(g, mats[b.mat]); m.castShadow = b.mat !== 'window'; m.receiveShadow = true; m.userData.tag = b.tag; m.matrixAutoUpdate = false; m.name = b.mat;
      scene.add(m); out.push(m);
    }
    this.b.clear(); return out;
  }
}

/** Accumulates transforms, then becomes one InstancedMesh. */
export class Instances {
  constructor(geo, mat) { this.geo = geo; this.mat = mat; this.l = []; }
  add(pos, sx, sy = sx, sz = sx, color = 0xffffff, ry = 0, boost = 1) { this.l.push({ pos, s: [sx, sy, sz], c: new THREE.Color(color).multiplyScalar(boost), ry }); }
  /** One InstancedMesh per cell of a coarse grid, so whole streets can be culled. */
  buildCells(scene, size, shadow) {
    const m = new Map(); for (const e of this.l) { const k = Math.floor(e.pos.x / size) + '|' + Math.floor((e.pos.z + 8) / size); if (!m.has(k)) m.set(k, []); m.get(k).push(e); }
    return [...m.values()].map(l => { const i = new Instances(this.geo, this.mat); i.l = l; return i.build(scene, shadow); });
  }
  build(scene, shadow = false) {
    if (!this.l.length) return null;
    const im = new THREE.InstancedMesh(this.geo, this.mat, this.l.length), o = new THREE.Object3D();
    this.l.forEach((e, i) => { o.position.copy(e.pos); o.scale.set(...e.s); Array.isArray(e.ry) ? o.rotation.set(...e.ry, 'YXZ') : o.rotation.set(0, e.ry, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, e.c); });
    im.castShadow = shadow; im.receiveShadow = shadow; im.computeBoundingSphere(); scene.add(im); return im;
  }
}

/** One big still mesh cut into tiles that share its vertices, so that a lamp or the eye asks only for the tiles it can see. */
export function chop(m, size, least = 12000) {
  const ix = m.geometry.index, P = m.geometry.attributes.position; if (!ix || ix.count / 3 < least) return [m];
  const T = new Map(), I = ix.array, p = P.array; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, k = Math.floor((p[a] + p[b] + p[c]) / 3 / size) + '|' + Math.floor((p[a + 2] + p[b + 2] + p[c + 2]) / 3 / size); let l = T.get(k); if (!l) T.set(k, l = []); l.push(I[i], I[i + 1], I[i + 2]); }
  if (T.size < 2) return [m]; const out = [];
  for (const l of T.values()) {
    const g = new THREE.BufferGeometry(); for (const n in m.geometry.attributes) g.setAttribute(n, m.geometry.attributes[n]); g.setIndex(new THREE.BufferAttribute(new I.constructor(l), 1));
    const B = g.boundingBox = new THREE.Box3(), v = new THREE.Vector3(); for (const i of l) B.expandByPoint(v.fromArray(p, i * 3)); const S = g.boundingSphere = B.getBoundingSphere(new THREE.Sphere()); let r = 0; for (const i of l) r = Math.max(r, S.center.distanceToSquared(v.fromArray(p, i * 3))); S.radius = Math.sqrt(r);
    const o = new THREE.Mesh(g, m.material); o.castShadow = m.castShadow; o.receiveShadow = m.receiveShadow; o.matrixAutoUpdate = false; o.name = m.name; o.renderOrder = m.renderOrder; o.visible = m.visible; o.userData = { ...m.userData }; m.parent.add(o); out.push(o);
  }
  m.parent.remove(m); return out;
}
