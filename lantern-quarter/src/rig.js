// Fixes overhead lines to real walls. A line asks for a rough end point; the rig looks for flat, solid wall near it, checks that
// the sagging line and whatever hangs from it clear everything already built, and models the fixing the line is made fast to.
const WALL = new Set(['plaster', 'brick', 'stone', 'wood', 'iron']), EPS = 1e-7;
const DY = [0, -0.25, 0.25, -0.5, 0.5, -0.8, 0.8, -1.2, 1.2, -1.7, 1.7], LAT = [0, -0.3, 0.3, -0.6, 0.6, -1, 1, -1.5, 1.5, -2.2, 2.2, -3, 3];
const TRY = []; for (const dy of DY) for (const l of LAT) TRY.push([dy, l, Math.abs(dy) + Math.abs(l) * 0.8]); TRY.sort((a, b) => a[2] - b[2]);

export class Rig {
  constructor(K, floor = 2.6) { this.K = K; this.floor = floor; this.seen = new Map(); this.cells = new Map(); this.t = []; this.m = []; this.used = []; this.missed = []; }
  key(x, y, z) { return (x + 200) * 1048576 + (y + 20) * 1024 + (z + 200); }
  /** Take in whatever has been built since the last look; only what stands above head height matters. */
  refresh() {
    for (const b of this.K.b.values()) {
      const from = this.seen.get(b) || 0, p = b.p, I = b.i; this.seen.set(b, I.length);
      for (let i = from; i < I.length; i += 3) {
        const a = I[i] * 3, c = I[i + 1] * 3, d = I[i + 2] * 3; if (p[a + 1] < this.floor && p[c + 1] < this.floor && p[d + 1] < this.floor) continue;
        const n = this.t.length; this.t.push([p[a], p[a + 1], p[a + 2], p[c], p[c + 1], p[c + 2], p[d], p[d + 1], p[d + 2]]); this.m.push(b.mat); const T = this.t[n], lo = [], hi = [];
        for (let k = 0; k < 3; k++) { lo[k] = Math.floor(Math.min(T[k], T[k + 3], T[k + 6]) - 0.01); hi[k] = Math.floor(Math.max(T[k], T[k + 3], T[k + 6]) + 0.01); }
        for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = this.key(x, y, z), l = this.cells.get(k); l ? l.push(n) : this.cells.set(k, [n]); }
      }
    }
    return this;
  }
  /** Something hung that is not in the batch, such as a paper lantern: kept as an eight-sided lump so later lines go round it. */
  lump(x, y, z, r, h) {
    const e = [[r, 0], [0, r], [-r, 0], [0, -r]]; for (let i = 0; i < 4; i++) for (const s of [-h, h]) { const [a, b] = e[i], [c, d] = e[(i + 1) % 4], n = this.t.length; this.t.push([x + a, y, z + b, x + c, y, z + d, x, y + s, z]); this.m.push('paper');
      for (let X = Math.floor(x + Math.min(a, c, 0)); X <= Math.floor(x + Math.max(a, c, 0)); X++) for (let Y = Math.floor(y + Math.min(0, s)); Y <= Math.floor(y + Math.max(0, s)); Y++) for (let Z = Math.floor(z + Math.min(b, d, 0)); Z <= Math.floor(z + Math.max(b, d, 0)); Z++) { const k = this.key(X, Y, Z), l = this.cells.get(k); l ? l.push(n) : this.cells.set(k, [n]); } }
  }
  /** First thing on the segment from o to e: { t, mat, n, face } or null. face < 0 when it is met from its front. */
  hit(o, e) {
    const d = [e[0] - o[0], e[1] - o[1], e[2] - o[2]], L = Math.hypot(...d); let best = null, bt = 1;
    const N = Math.max(1, Math.ceil(L));
    for (let s = 0; s < N; s++) {
      const a = s / N, b = (s + 1) / N; if (a > bt) break; const lo = [], hi = [];
      for (let k = 0; k < 3; k++) { const u = o[k] + d[k] * a, v = o[k] + d[k] * b; lo[k] = Math.floor(Math.min(u, v)); hi[k] = Math.floor(Math.max(u, v)); }
      for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) {
        const l = this.cells.get(this.key(x, y, z)); if (l) for (const i of l) {
          const T = this.t[i], ax = T[3] - T[0], ay = T[4] - T[1], az = T[5] - T[2], bx = T[6] - T[0], by = T[7] - T[1], bz = T[8] - T[2];
          const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (Math.abs(det) < EPS) continue;
          const sx = o[0] - T[0], sy = o[1] - T[1], sz = o[2] - T[2], u = (sx * px + sy * py + sz * pz) / det; if (u < -1e-4 || u > 1.0001) continue;
          const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det; if (v < -1e-4 || u + v > 1.0001) continue;
          const t = (bx * qx + by * qy + bz * qz) / det; if (t < 0 || t >= bt) continue;
          const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, nl = Math.hypot(nx, ny, nz) || 1; bt = t; best = { t, mat: this.m[i], n: [nx / nl, ny / nl, nz / nl], face: (nx * d[0] + ny * d[1] + nz * d[2]) / nl / L };
        }
      }
    }
    return best;
  }
  /** Flat wall straight ahead of o along the level direction d: the point on its face, or null. pad: half-size that must be flat. */
  face(o, d, reach, pad = 0.07) {
    const at = (u, v) => { const s = [o[0] - d[2] * u, o[1] + v, o[2] + d[0] * u], h = this.hit(s, [s[0] + d[0] * reach, s[1], s[2] + d[2] * reach]); return h && h.face < -0.97 && WALL.has(h.mat) ? h.t * reach : -9; };
    const t = at(0, 0); if (t < 0.12) return null; for (const [u, v] of [[-pad, -pad], [pad, -pad], [pad, pad], [-pad, pad]]) if (Math.abs(at(u, v) - t) > 0.008) return null;
    return [o[0] + d[0] * t, o[1], o[2] + d[2] * t];
  }
  /** Good places near a to make a line fast, best first. dirs: level unit directions towards the wall. */
  spots(a, dirs, { n = 10, inset = 1.5, reach = 4, low = 3.5 } = {}) {
    const out = []; for (const [dy, l, c] of TRY) dirs.forEach((d, k) => {
      if (out.length >= n || a[1] + dy < low) return; const o = [a[0] - d[0] * inset - d[2] * l, a[1] + dy, a[2] - d[2] * inset + d[0] * l], p = this.face(o, d, reach); if (!p) return;
      if (this.used.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 0.16)) return; out.push({ p, d, c: c + k * 0.9 });
    }); return out.sort((x, y) => x.c - y.c);
  }
  /** Does a run of points, and the same run hang metres lower, stay clear? The ends are let off, they touch by design. */
  clear(pts, hang = 0, wide = 0) {
    const N = pts.length - 1, dx = pts[N][0] - pts[0][0], dz = pts[N][2] - pts[0][2], L = Math.hypot(dx, dz) || 1; for (const h of hang ? [0, hang * 0.5, hang] : [0]) for (const w of wide && h ? [0, -wide, wide] : [0]) for (let i = 0; i < N; i++) {
      const a = pts[i].slice(), b = pts[i + 1].slice(); if (!i) for (let k = 0; k < 3; k++) a[k] += (b[k] - a[k]) * 0.12; if (i === N - 1) for (let k = 0; k < 3; k++) b[k] += (a[k] - b[k]) * 0.12;
      a[1] -= h; b[1] -= h; a[0] -= dz / L * w; b[0] -= dz / L * w; a[2] += dx / L * w; b[2] += dx / L * w; if (this.hit(a, b)) return false; } return true;
  }
  /** Both ends for a line. A fixed end is passed in tie.a / tie.b. Returns { a, b } with the points the line runs between, or null. */
  span(a, b, cat, { tie = {}, hang = 0, wide = 0, off = 0.075, n = 10, dirs = null, ...o } = {}) {
    const major = (dx, dz) => { const x = [Math.sign(dx) || 1, 0, 0], z = [0, 0, Math.sign(dz) || 1]; return Math.abs(dx) > Math.abs(dz) ? [x, z] : [z, x]; };
    const side = (p, q, t) => t ? [{ q: p, c: 0 }] : this.spots(p, dirs || major(p[0] - q[0], p[2] - q[2]), { n, ...o }).map(s => ({ ...s, q: [s.p[0] - s.d[0] * off, s.p[1], s.p[2] - s.d[2] * off] }));
    const A = side(a, b, tie.a), B = side(b, a, tie.b), P = []; for (const s of A) for (const t of B) P.push([s, t, s.c + t.c]); P.sort((x, y) => x[2] - y[2]);
    for (const [s, t] of P) if (this.clear(cat(s.q, t.q), hang, wide)) { if (s.p) this.used.push(s.p); if (t.p) this.used.push(t.p); return { a: s, b: t }; }
    this.missed.push([a, b, A.length, B.length]); return null;
  }
  /** The ironwork in the wall: a plate with a porcelain reel for a live wire, or with an eye for a cord. The line meets it off metres out. */
  fixing(s, reel, off = 0.075) {
    if (!s.p) return; const K = this.K, iron = 0x2a2724; K.frame(...s.p, Math.atan2(-s.d[0], -s.d[2]));
    K.box('metal', -0.035, -0.065, -0.004, 0.07, 0.13, 0.014, iron, { skip: 'd' });
    if (reel) { K.tube('metal', [[0, -0.045, 0], [0, -0.045, off], [0, -0.012, off]], 0.007, 4, iron); K.lathe('glass', 0, -0.02, off, [[0.012, 0], [0.026, 0.004], [0.026, 0.014], [0.014, 0.02], [0.026, 0.028], [0.024, 0.04], [0.001, 0.046]], 8, 0xc9c4b4); }
    else { const p = []; for (let i = 0; i <= 7; i++) { const a = i / 7 * Math.PI * 2 - Math.PI / 2; p.push([Math.sin(a) * 0.014, Math.cos(a + Math.PI / 2) * -0.014, off - 0.0 + Math.cos(a) * 0.014]); } K.tube('metal', [[0, 0, 0], [0, 0, off - 0.012]], 0.006, 4, iron); K.tube('metal', p, 0.004, 4, iron); }
  }
}
