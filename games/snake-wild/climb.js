import { limb, poolDistance, streamDistance, RANGE } from './terrain.js';
import { TAU, clamp, lerp, noise, smooth } from './util.js';

export const STEP = .05, PRESS = .7; // PRESS: how far the spine sits from what the belly lies on, in body radii
const mod = (a) => ((a % TAU) + TAU) % TAU, ANGLES = 72, LOW = -.4, RISE = .12, ROWS = 60;

// A trunk a python can go up, with one strong low branch. The bark is measured off the very mesh that is drawn.
class Perch {
  constructor(terrain, o, geometry, a) {
    this.terrain = terrain; this.o = o; this.x = o.x; this.z = o.z; this.a = a; this.ground = terrain.groundHeight(o.x, o.z) - .05; this.measure(geometry);
    this.top = this.ground + 3.55; const pts = this.spine = [], ca = Math.cos(a), sa = Math.sin(a), [cx, cz] = this.centre(this.top), hub = this.radius(a, this.top), seed = o.x * 3.1 + o.z;
    for (let s = 0; s <= 8.2; s += .12) { const bow = noise(s * .42, seed) * .30 * smooth(1, 4, s), t = s / 8.2, collar = .34 * Math.exp(-Math.max(0, s - hub * .8) / .34); pts.push({ s, x: cx + ca * s - sa * bow, z: cz + sa * s + ca * bow, y: this.top + s * .035 + noise(s * .5, seed + 9) * .12 * smooth(1, 3, s) - .5 * t * t - collar * .45, r: lerp(.27, .15, t) + collar - .10 * smooth(.86, 1, t) }); }
    this.hub = hub; this.reach = 8.2;
  }
  measure(geometry) {
    const p = geometry.attributes.position.array, sides = 27, rows = p.length / 3 / sides, o = this.o, sy = o.r * o.tall / Math.max(.8, o.r * .8), C = Math.cos(o.turn), Z = Math.sin(o.turn); this.R = new Float32Array(ROWS * ANGLES); this.C = new Float32Array(ROWS * 2);
    for (let j = 0; j < ROWS; j++) {
      const h = (LOW + j * RISE + .05) / sy; let i = 0; while (i < rows - 2 && p[(i + 1) * sides * 3 + 1] < h) i++; const lo = i * sides * 3, hi = lo + sides * 3, f = clamp((h - p[lo + 1]) / (p[hi + 1] - p[lo + 1])), ring = []; let mx = 0, mz = 0;
      for (let k = 0; k < sides - 1; k++) { const x = lerp(p[lo + k * 3], p[hi + k * 3], f) * o.r, z = lerp(p[lo + k * 3 + 2], p[hi + k * 3 + 2], f) * o.r, X = x * C + z * Z, Y = z * C - x * Z; ring.push([X, Y]); }
      { const q = lerp(this.lean(p, lo, sides, 0), this.lean(p, hi, sides, 0), f) * o.r, w = lerp(this.lean(p, lo, sides, 2), this.lean(p, hi, sides, 2), f) * o.r; mx = q * C + w * Z; mz = w * C - q * Z; } this.C[j * 2] = mx; this.C[j * 2 + 1] = mz;
      for (let k = 0; k < ANGLES; k++) { const a = k / ANGLES * TAU, ca = Math.cos(a), sa = Math.sin(a); let best = 0; for (let e = 0; e < ring.length; e++) { const [x0, z0] = ring[e], [x1, z1] = ring[(e + 1) % ring.length], ax = x0 - mx, az = z0 - mz, ex = x1 - x0, ez = z1 - z0, det = ca * ez - sa * ex; if (Math.abs(det) < 1e-7) continue; const t = (ax * ez - az * ex) / det, u = (ax * sa - az * ca) / det; if (t > 0 && u >= -1e-4 && u <= 1.0001) best = Math.max(best, t); } this.R[j * ANGLES + k] = best; }
    }
  }
  lean(p, at, sides, o) { let v = 0; for (let k = 0; k < sides - 1; k++) v += p[at + k * 3 + o]; return v / (sides - 1); }
  row(y) { return clamp((y - this.ground - LOW) / RISE, 0, ROWS - 1.001); }
  centre(y) { const j = this.row(y), i = j | 0, f = j - i, C = this.C; return [this.x + lerp(C[i * 2], C[i * 2 + 2], f), this.z + lerp(C[i * 2 + 1], C[i * 2 + 3], f)]; }
  radius(a, y, R = this.R) { const j = this.row(y), i = j | 0, f = j - i, k = mod(a) / TAU * ANGLES, m = (k | 0) % ANGLES, g = k - (k | 0), n = (m + 1) % ANGLES, at = i * ANGLES; return lerp(lerp(R[at + m], R[at + n], g), lerp(R[at + ANGLES + m], R[at + ANGLES + n], g), f); }
  // What a body this thick lies against: it bridges the furrows between the buttresses.
  wrapFor(g) {
    const R = this.R, E = new Float32Array(R.length), dj = Math.ceil(g * .5 / RISE); for (let j = 0; j < ROWS; j++) for (let k = 0; k < ANGLES; k++) { let v = 0; const r0 = R[j * ANGLES + k], dk = Math.ceil(g * 1.1 / Math.max(.3, r0) / TAU * ANGLES); for (let y = Math.max(0, j - dj); y <= Math.min(ROWS - 1, j + dj); y++) for (let q = -dk; q <= dk; q++) { const w = q / ANGLES * TAU; v = Math.max(v, R[y * ANGLES + (k + q + ANGLES) % ANGLES] * Math.cos(w) - (y !== j ? .03 : 0)); } E[j * ANGLES + k] = v; } return E;
  }
  // Nearest point of the branch's core: how far out it is, and the offset from it.
  branch(x, y, z, out) {
    const P = this.spine; let d2 = 1e9; for (let i = 2; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], ex = b.x - a.x, ey = b.y - a.y, ez = b.z - a.z, f = clamp(((x - a.x) * ex + (y - a.y) * ey + (z - a.z) * ez) / (ex * ex + ey * ey + ez * ez)), dx = x - a.x - ex * f, dy = y - a.y - ey * f, dz = z - a.z - ez * f, q = dx * dx + dy * dy + dz * dz; if (q < d2) { d2 = q; out.x = dx; out.y = dy; out.z = dz; out.r = lerp(a.r, b.r, f); out.s = lerp(a.s, b.s, f); } } out.d = Math.sqrt(d2) || 1e-4; return out;
  }
  at(s) { const k = clamp(s / .12, 0, this.spine.length - 1.001), i = k | 0, f = k - i, a = this.spine[i], b = this.spine[i + 1]; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), r: lerp(a.r, b.r, f) }; }

  // Draw a rough line, let it settle like a rope under tension, and keep it out of bark and earth all the while.
  settle(rough, g, up0, floors, passes = 70, fine = 12) {
    const T = this.terrain, E = this.env, keep = g * PRESS, pts = []; let left = 0;
    for (let i = 0; i < rough.length - 1; i++) { const [a, b] = [rough[i], rough[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); while (left <= l) { const f = left / (l || 1); pts.push(lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)); left += STEP * 1.4; } left -= l; }
    let n = pts.length / 3, p = Float64Array.from(pts), q = p.slice(); const o = {}, N = new Float64Array(n * 3), K = new Float32Array(n);
    const push = (i) => { const k = i * 3; let x = p[k], y = p[k + 1], z = p[k + 2];
      { const [cx, cz] = this.centre(y), dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz) || 1e-4, d = l - this.radius(Math.atan2(dz, dx), y, E) - keep; if (d < 0) { x -= dx / l * d; z -= dz / l * d; } }
      { this.branch(x, y, z, o); const d = o.d - o.r * 1.04 - keep; if (d < 0) { x -= o.x / o.d * d; y -= o.y / o.d * d; z -= o.z / o.d * d; } }
      const low = Math.max(T.groundHeight(x, z), Math.hypot(x - this.x, z - this.z) > 2.2 ? T.height(x, z) : -9) + keep + (floors ? floors(x, z) : 0); if (y < low) y = low; p[k] = x; p[k + 1] = y; p[k + 2] = z; };
    const relax = (count, w) => { for (let m = 0; m < count; m++) { q.set(p); for (let i = 2; i < n - 3; i++) { const k = i * 3, e = w * Math.min(1, (i - 1) / 6); for (let a = 0; a < 3; a++) p[k + a] = q[k + a] + ((q[k + a - 3] + q[k + a + 3]) / 2 - q[k + a]) * e; } for (let i = 2; i < n; i++) push(i); } };
    relax(passes, 1); relax(fine, .5);
    // Which way its back faces: away from whatever it rests on; hanging free, it simply carries on without twisting.
    const V = new Float64Array(n * 3), D = new Float64Array(n * 3), B = new Float64Array(n * 3);
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, k = i * 3, x = p[k], y = p[k + 1], z = p[k + 2], l = Math.hypot(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]) || 1; for (let j = 0; j < 3; j++) D[k + j] = (p[b + j] - p[a + j]) / l; let rx = 0, ry = 0, rz = 0, sure = 0; const add = (X, Y, Z, gap) => { const w = Math.exp(-Math.max(0, gap) / .06); rx += X * w; ry += Y * w; rz += Z * w; sure = Math.max(sure, w); };
      { const [cx, cz] = this.centre(y), dx = x - cx, dz = z - cz, m = Math.hypot(dx, dz) || 1; if (y < this.top + .2) add(dx / m, 0, dz / m, m - this.radius(Math.atan2(dz, dx), y, E) - keep); } this.branch(x, y, z, o); add(o.x / o.d, o.y / o.d, o.z / o.d, o.d - o.r * 1.04 - keep); add(0, 1, 0, y - T.groundHeight(x, z) - keep); const m = Math.hypot(rx, ry, rz) || 1; K[i] = sure; V[k] = rx / m; V[k + 1] = ry / m; V[k + 2] = rz / m; }
    // Read from both ends, so the turn of the back neither lags nor leads the wood it lies on.
    const sweep = (out, seen, from, to, e, u) => { let far = 0; const up = [...u]; for (let i = from; i !== to; i += e) { const k = i * 3, w = i === from && e > 0 ? 0 : .3 * K[i]; far = (far + 1) * (1 - K[i]); seen[i] = 1 / (1 + far); for (let j = 0; j < 3; j++) up[j] += (V[k + j] - up[j]) * w; const dot = up[0] * D[k] + up[1] * D[k + 1] + up[2] * D[k + 2]; let l = 0; for (let j = 0; j < 3; j++) { up[j] -= dot * D[k + j]; l += up[j] ** 2; } l = Math.sqrt(l) || 1; for (let j = 0; j < 3; j++) out[k + j] = up[j] /= l; } return up; };
    const sf = new Float32Array(n), sb = new Float32Array(n), tip = sweep(N, sf, 0, n, 1, up0); sweep(B, sb, n - 1, -1, -1, tip); for (let i = 0; i < n; i++) { const k = i * 3, w = sb[i] / (sb[i] + sf[i]) * smooth(0, 12, i); let l = 0; for (let j = 0; j < 3; j++) { N[k + j] = lerp(N[k + j], B[k + j], w); l += N[k + j] ** 2; } l = Math.sqrt(l) || 1; for (let j = 0; j < 3; j++) N[k + j] /= l; }
    // Even steps, stored as the line the belly touches.
    const R = { x: [], y: [], z: [], nx: [], ny: [], nz: [], k: [], n: 0 }; let need = 0; for (let i = 0; i < n - 1; i++) { const k = i * 3, l = Math.hypot(p[k + 3] - p[k], p[k + 4] - p[k + 1], p[k + 5] - p[k + 2]); while (need <= l) { const f = need / (l || 1), v = (A, j) => lerp(A[k + j], A[k + 3 + j], f), nx = v(N, 0), ny = v(N, 1), nz = v(N, 2), x = v(p, 0), y = v(p, 1), z = v(p, 2); R.nx.push(nx); R.ny.push(ny); R.nz.push(nz); R.x.push(x - nx * keep); R.y.push(y - ny * keep); R.z.push(z - nz * keep); R.k.push(lerp(K[i], K[i + 1], f)); R.n++; need += STEP; } need -= l; }
    return R;
  }

  // From where the head is, round the trunk and out along the branch, where it hangs its coils and lets its head down.
  up(from, heading, g, floors) {
    this.env = this.wrapFor(g); const T = this.terrain, keep = g * PRESS, y0 = from[1], [ox, oz] = this.centre(this.ground + .5); let wide = 0; for (let k = 0; k < 24; k++) wide = Math.max(wide, this.radius(k / 24 * TAU, this.ground + .45, this.env)); const gap = Math.hypot(from[0] - ox, from[2] - oz), Rc = Math.min(wide + keep, gap * .97), tight = Math.max(1, g * 2.3); let best = null, score = 1e9;
    for (const rho of [tight, tight * 1.6, tight * 2.4]) for (const s of [1, -1]) for (const d of [1, -1]) {
      const cx = from[0] - Math.sin(heading) * rho * s, cz = from[2] + Math.cos(heading) * rho * s, D = Math.hypot(ox - cx, oz - cz), v = (rho * s - Rc * d) / D; if (Math.abs(v) >= 1) continue; const phi = Math.atan2(oz - cz, ox - cx) + Math.asin(v), arc = mod(s * (phi - heading)), pts = [];
      for (let a = 0; a < arc; a += .08) { const h = heading + s * a; pts.push([cx + Math.sin(h) * s * rho, cz - Math.cos(h) * s * rho]); } const x = cx + Math.sin(phi) * s * rho, z = cz - Math.cos(phi) * s * rho, line = D * Math.sqrt(1 - v * v); for (let q = 0; q < line; q += .1) pts.push([x + Math.cos(phi) * q, z + Math.sin(phi) * q]);
      const join = Math.atan2(-d * Math.cos(phi), d * Math.sin(phi)); let turn = mod(d * (this.a - d * .5 - join)); if (turn < TAU * .9) turn += TAU; let bad = 0; for (const [px, pz] of pts) if (Math.hypot(px - ox, pz - oz) > Rc + .5) bad = Math.max(bad, g + .05 - T.still(px, pz)); const cost = arc * rho + line + turn * Rc * .8 + bad * 60; if (cost < score) { score = cost; best = { pts, join, turn, d, bad }; }
    }
    if (!best || best.bad > .3) return null; const out = best.pts.map(([x, z]) => [x, Math.max(T.height(x, z), T.groundHeight(x, z)) + keep, z]); out[0] = from.slice(); const { join, turn, d } = best, end = this.at(this.hub + keep), crest = end.y + end.r + keep + .05, base = out.at(-1)[1];
    for (let u = 0; u <= 1; u += .012) { const a = join + d * turn * u, f = (u < .3 ? u * u / .6 : u - .15) / .85, y = lerp(base, crest, f), [cx, cz] = this.centre(y), r = Math.max(this.radius(a, y, this.env) + keep, lerp(Rc, 0, smooth(0, .2, u))); out.push([cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]); }
    const ca = Math.cos(this.a), sa = Math.sin(this.a), put = (s, side, h) => { const b = this.at(s); out.push([b.x - sa * side, b.y + h, b.z + ca * side]); }, w = Math.max(1.15, g * 3.2); let side = d, s = this.hub + keep + .5; const over = (s, k = 1) => this.at(s).r + keep * k;
    put(s - .1, -side * .05, over(s)); s += Math.max(.35, g); put(s, 0, over(s)); s += g * .9;
    const drop = .95 + g * .9; for (let k = 0; k < 2; k++) { const q = over(s); put(s, side * q * .8, q * .55); put(s, side * q, -.15); for (let e = 0; e <= 10; e++) { const a = e / 10 * Math.PI; put(s + w / 2 - Math.cos(a) * w / 2, side * (q + .02), -drop - Math.sin(a) * w * .5 + w * .35); } s += w; put(s, side * over(s), -.15); put(s, side * over(s) * .8, over(s) * .55); put(s, 0, over(s)); side = -side; }
    const q = over(s), l = 1.0 + g * .5; put(s, side * q * .8, q * .55); put(s, side * (q + .02), -.2); put(s + .02, side * (q + .02), -l * .6); put(s + .05, side * (q + .14), -l); put(s + .1, side * (q + .5), -l - .34); put(s + .18, side * (q + 1.05), -l - .46); put(s + .3, side * (q + 1.55), -l - .5);
    this.side = side; return this.settle(out, g, [0, 1, 0], floors, 60);
  }
  // Head first over the side: it hangs down, reaches the ground, and curves away along it.
  down(from, way, up, g, want) {
    this.env ||= this.wrapFor(g); const T = this.terrain, keep = g * PRESS, face = Math.atan2(way[2], way[0]); let best = -9, pick = face; for (let k = 0; k < 32; k++) { const a = k / 32 * TAU; let c = 9; for (let q = .6; q < 5; q += .3) c = Math.min(c, T.still(from[0] + Math.cos(a) * q, from[2] + Math.sin(a) * q)); const v = Math.min(c - g, 1.2) * 2 + Math.cos(a - face) * .9 + (want == null ? 0 : Math.cos(a - want) * .8); if (v > best) { best = v; pick = a; } }
    const ca = Math.cos(pick), sa = Math.sin(pick), far = 1.5 + g * 1.4, X = from[0] + ca * far, Z = from[2] + sa * far, Y = T.height(X, Z) + keep, H = from[1] - Y, m0 = H * .9, m1 = far * 1.5, out = [];
    for (let u = 0; u <= 1; u += .02) { const v = u * u, w = v * u, a = 2 * w - 3 * v + 1, b = w - 2 * v + u, c = 3 * v - 2 * w, e = w - v; out.push([a * from[0] + b * way[0] * m0 + c * X + e * ca * m1, a * from[1] + b * way[1] * m0 + c * Y, a * from[2] + b * way[2] * m0 + c * Z + e * sa * m1]); }
    for (let q = .1; q < 1.6; q += .1) out.push([X + ca * q, T.height(X + ca * q, Z + sa * q) + keep, Z + sa * q]); return this.settle(out, g, up, null, 30);
  }
  // Down onto something below the branch, mouth first.
  lunge(from, way, up, g, to) { this.env ||= this.wrapFor(g); const out = [], dx = to[0] - from[0], dy = to[1] - from[1], dz = to[2] - from[2], l = Math.hypot(dx, dy, dz) || 1, m = l * .8; for (let u = 0; u <= 1.001; u += .05) { const v = u * u, w = v * u, b = w - 2 * v + u, c = 3 * v - 2 * w, e = w - v; out.push([from[0] + c * dx + b * way[0] * m + e * dx / l * m, from[1] + c * dy + b * way[1] * m + e * dy / l * m * .6, from[2] + c * dz + b * way[2] * m + e * dz / l * m]); } return this.settle(out, g, up, null, 8, 2); }
}

// Three trees, well apart, each with open ground round it and open air under its branch.
export function choosePerches(terrain, trunks) {
  const all = [...terrain.trees, ...terrain.solids], picks = [], list = [];
  for (const o of terrain.trees) {
    if (Math.hypot(o.x, o.z) > RANGE - 12 || o.r > 1.3 || poolDistance(o.x, o.z) < 7 || streamDistance(o.x, o.z) < 2.5) continue; const near = all.filter((s) => Math.hypot(s.x - o.x, s.z - o.z) - s.r < 18); let gap = 9; for (const s of near) { const d = Math.hypot(s.x - o.x, s.z - o.z); if (d > .01) gap = Math.min(gap, d - s.r - o.r * 1.4); } if (gap < 1.9) continue;
    let way = 0, best = -9; for (let k = 0; k < 48; k++) { const a = k / 48 * TAU; let c = 9; for (let d = 1.5; d <= 8.5; d += .4) for (const s of near) if (Math.hypot(s.x - o.x, s.z - o.z) > .01) c = Math.min(c, Math.hypot(s.x - o.x - Math.cos(a) * d, s.z - o.z - Math.sin(a) * d) - s.r); if (c > best) { best = c; way = a; } } if (best < 1.7) continue; list.push({ o, way, d: Math.hypot(o.x + 9, o.z - 5) - Math.min(best, 3) * 2 });
  }
  list.sort((a, b) => a.d - b.d); for (const c of list) if (picks.length < 3 && picks.every((p) => Math.hypot(p.x - c.o.x, p.z - c.o.z) > 17)) picks.push(new Perch(terrain, c.o, trunks[c.o.kind], c.way)); return picks;
}
export const branchShape = (p) => limb(p.spine.map((q) => ({ ...q })), 12, .5, .035);
