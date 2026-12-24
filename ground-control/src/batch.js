// Grey-box geometry writer. Every static block in a chunk goes into one mesh with vertex colours,
// so a whole chunk costs one draw call.
import { BufferGeometry, Float32BufferAttribute, Mesh, Color } from 'three';

const tmp = new Color();
export class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; }
  tri(a, b, c, col) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    tmp.set(col);
    for (const v of [a, b, c]) { this.p.push(v[0], v[1], v[2]); this.n.push(nx, ny, nz); this.c.push(tmp.r, tmp.g, tmp.b); }
  }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  // Eight corners: bottom ring then top ring, each counter-clockwise seen from above.
  hull(q, col) {
    this.quad(q[4], q[5], q[6], q[7], col); this.quad(q[3], q[2], q[1], q[0], col);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(q[i], q[j], q[j + 4], q[i + 4], col); }
  }
  box(x0, y0, z0, x1, y1, z1, col) {
    this.hull([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], col); return this;
  }
  // Oriented box between two points, w wide and h tall (a and b are the centres of its end faces).
  beam(a, b, w, h, col) {
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l * w / 2, sz = dx / l * w / 2, k = h / 2;
    this.hull([[a[0] + sx, a[1] - k, a[2] + sz], [b[0] + sx, b[1] - k, b[2] + sz], [b[0] - sx, b[1] - k, b[2] - sz], [a[0] - sx, a[1] - k, a[2] - sz],
      [a[0] + sx, a[1] + k, a[2] + sz], [b[0] + sx, b[1] + k, b[2] + sz], [b[0] - sx, b[1] + k, b[2] - sz], [a[0] - sx, a[1] + k, a[2] - sz]], col); return this;
  }
  // Painted line on the ground between two points.
  line(xa, za, xb, zb, w, col, y = 0.02, dash = 0, gap = 0) {
    const l = Math.hypot(xb - xa, zb - za); if (!l) return this;
    const ux = (xb - xa) / l, uz = (zb - za) / l, sx = -uz * w / 2, sz = ux * w / 2;
    const seg = (s, e) => { const ax = xa + ux * s, az = za + uz * s, bx = xa + ux * e, bz = za + uz * e;
      this.quad([ax + sx, y, az + sz], [bx + sx, y, bz + sz], [bx - sx, y, bz - sz], [ax - sx, y, az - sz], col); };
    if (!dash) seg(0, l); else for (let s = 0; s < l; s += dash + gap) seg(s, Math.min(l, s + dash));
    return this;
  }
  flat(x0, z0, x1, z1, col, y = 0.02) { this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], col); return this; }
  outline(x0, z0, x1, z1, w, col, y = 0.02) { return this.line(x0, z0, x1, z0, w, col, y).line(x1, z0, x1, z1, w, col, y).line(x1, z1, x0, z1, w, col, y).line(x0, z1, x0, z0, w, col, y); }
  // Convex outline in plan, extruded from y0 to y1. Points in either winding.
  prism(pts, y0, y1, col) {
    let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const q = area < 0 ? pts : [...pts].reverse(); // counter-clockwise seen from above
    for (let i = 1; i < q.length - 1; i++) { this.tri([q[0][0], y1, q[0][1]], [q[i][0], y1, q[i][1]], [q[i + 1][0], y1, q[i + 1][1]], col); this.tri([q[0][0], y0, q[0][1]], [q[i + 1][0], y0, q[i + 1][1]], [q[i][0], y0, q[i][1]], col); }
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], col); }
    return this;
  }
  cyl(cx, cz, r, y0, y1, col, seg = 12) {
    const pts = Array.from({ length: seg }, (_, i) => [cx + Math.cos(i / seg * 2 * Math.PI) * r, cz + Math.sin(i / seg * 2 * Math.PI) * r]);
    return this.prism(pts, y0, y1, col);
  }
  // Round body along Z through a list of stations [z, centreY, radius].
  tube(x, stations, col, seg = 14) {
    const ring = s => Array.from({ length: seg }, (_, i) => { const a = i / seg * 2 * Math.PI; return [x + Math.cos(a) * s[2], s[1] + Math.sin(a) * s[2], s[0]]; });
    let prev = ring(stations[0]);
    const cap = (r, s, flip) => { for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, c = [x, s[1], s[0]]; flip ? this.tri(c, r[j], r[i], col) : this.tri(c, r[i], r[j], col); } };
    const dir = stations[1][0] > stations[0][0];
    cap(prev, stations[0], dir);
    for (let k = 1; k < stations.length; k++) { const cur = ring(stations[k]);
      for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; dir ? this.quad(prev[i], prev[j], cur[j], cur[i], col) : this.quad(prev[j], prev[i], cur[i], cur[j], col); }
      prev = cur; }
    cap(prev, stations[stations.length - 1], !dir);
    return this;
  }
  // Smooth skin over a list of rings (each the same number of [x, y, z] points, closed loops). Winding is worked
  // out so the skin faces outward. col is a colour or a function (ring, point) => colour.
  loft(rings, col, { capA = false, capB = false } = {}) {
    const R = rings.length, N = rings[0].length, C = typeof col === 'function' ? col : () => col;
    const at = (k, i) => rings[Math.max(0, Math.min(R - 1, k))][(i + N) % N];
    const nrm = (k, i) => { const a = at(k, i - 1), b = at(k, i + 1), c = at(k - 1, i), d = at(k + 1, i);
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2];
      const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; };
    const mid = Math.min(R - 1, Math.max(1, R >> 1)) - (R > 2 ? 0 : 1), ring = rings[Math.max(0, mid)], ctr = [0, 0, 0]; for (const q of ring) { ctr[0] += q[0] / N; ctr[1] += q[1] / N; ctr[2] += q[2] / N; }
    let sign = 0; for (let i = 0; i < N && !sign; i++) { const n = nrm(Math.max(0, mid), i), q = ring[i], d = n[0] * (q[0] - ctr[0]) + n[1] * (q[1] - ctr[1]) + n[2] * (q[2] - ctr[2]); if (Math.abs(d) > 1e-6) sign = d > 0 ? 1 : -1; }
    sign = sign || 1;
    const v = (k, i) => { const q = at(k, i), n = nrm(k, i); tmp.set(C(k, (i + N) % N)); this.p.push(q[0], q[1], q[2]); this.n.push(n[0] * sign, n[1] * sign, n[2] * sign); this.c.push(tmp.r, tmp.g, tmp.b); };
    for (let k = 0; k < R - 1; k++) for (let i = 0; i < N; i++) {
      if (sign > 0) { v(k, i); v(k, i + 1); v(k + 1, i + 1); v(k, i); v(k + 1, i + 1); v(k + 1, i); }
      else { v(k, i); v(k + 1, i + 1); v(k, i + 1); v(k, i); v(k + 1, i); v(k + 1, i + 1); } }
    const cap = (r, other, c) => { const m = [0, 0, 0], o = [0, 0, 0]; for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) { m[j] += r[i][j] / N; o[j] += other[i][j] / N; }
      const dir = [m[0] - o[0], m[1] - o[1], m[2] - o[2]];
      for (let i = 0; i < N; i++) { const a = r[i], b = r[(i + 1) % N], ux = a[0] - m[0], uy = a[1] - m[1], uz = a[2] - m[2], vx = b[0] - m[0], vy = b[1] - m[1], vz = b[2] - m[2];
        const f = (uy * vz - uz * vy) * dir[0] + (uz * vx - ux * vz) * dir[1] + (ux * vy - uy * vx) * dir[2]; f >= 0 ? this.tri(m, a, b, c) : this.tri(m, b, a, c); } };
    if (capA !== false) cap(rings[0], rings[1], capA === true ? C(0, 0) : capA); if (capB !== false) cap(rings[R - 1], rings[R - 2], capB === true ? C(R - 1, 0) : capB);
    return this;
  }
  // A wheel or drum with its axle along X.
  wheel(x, y, z, r, w, col = 0x1d2023, hub = 0xb9bec2, seg = 20) {
    const ring = (px, pr) => Array.from({ length: seg }, (_, i) => { const a = i / seg * 2 * Math.PI; return [px, y + Math.sin(a) * pr, z + Math.cos(a) * pr]; }), h = w / 2;
    // tyre: rounded shoulders, a sidewall and a bead; then a dished rim with a centre cap on each face
    this.loft([ring(x - h + 0.01, r * 0.62), ring(x - h, r * 0.8), ring(x - h + w * 0.1, r * 0.95), ring(x - h + w * 0.24, r), ring(x + h - w * 0.24, r), ring(x + h - w * 0.1, r * 0.95), ring(x + h, r * 0.8), ring(x + h - 0.01, r * 0.62)], col, {});
    this.loft([ring(x - h - 0.004, r * 0.6), ring(x + h + 0.004, r * 0.6)], hub, { capA: true, capB: true });       // rim
    this.loft([ring(x - h - 0.02, r * 0.2), ring(x + h + 0.02, r * 0.2)], 0x6c757b, { capA: true, capB: true });    // centre cap
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * Math.PI, by = y + Math.sin(a) * r * 0.4, bz = z + Math.cos(a) * r * 0.4, f = x + s * (h + 0.004);
      this.box(Math.min(f, f + s * 0.012), by - 0.014, bz - 0.014, Math.max(f, f + s * 0.012), by + 0.014, bz + 0.014, 0x4a5257); }
    return this;
  }
  get triangles() { return this.p.length / 9; }
  mesh(material, { shadow = true, receive = true } = {}) {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    const m = new Mesh(g, material); m.castShadow = shadow; m.receiveShadow = receive; m.matrixAutoUpdate = false; return m;
  }
}

// Rings for loft(): circles and ellipses facing along Z, Y or X.
export const ringZ = (x, y, z, rx, ry = rx, seg = 16) => Array.from({ length: seg }, (_, i) => { const a = i / seg * 2 * Math.PI; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry, z]; });
export const ringY = (x, y, z, rx, rz = rx, seg = 16) => Array.from({ length: seg }, (_, i) => { const a = i / seg * 2 * Math.PI; return [x + Math.cos(a) * rx, y, z + Math.sin(a) * rz]; });
// Rounded rectangles as loft rings, for moulded bodywork: rrZ lies in the XY plane at depth z, rrY in the XZ plane at
// height y. Each corner is an arc, with a point just beyond each end so the flats between them shade flat.
const rr = (a0, b0, a1, b1, r, seg, put) => { const out = [], e = Math.min(0.02, r * 0.4), C = [[a1 - r, b1 - r, 0], [a0 + r, b1 - r, 1], [a0 + r, b0 + r, 2], [a1 - r, b0 + r, 3]];
  for (const [ca, cb, q] of C) { const t0 = q * Math.PI / 2, d0 = [-Math.sin(t0), Math.cos(t0)], t1 = t0 + Math.PI / 2, d1 = [-Math.sin(t1), Math.cos(t1)];
    out.push(put(ca + Math.cos(t0) * r - d0[0] * e, cb + Math.sin(t0) * r - d0[1] * e));
    for (let i = 0; i <= seg; i++) { const t = t0 + i / seg * Math.PI / 2; out.push(put(ca + Math.cos(t) * r, cb + Math.sin(t) * r)); }
    out.push(put(ca + Math.cos(t1) * r + d1[0] * e, cb + Math.sin(t1) * r + d1[1] * e)); }
  return out; };
export const rrZ = (x0, y0, x1, y1, z, r = 0.06, seg = 4) => rr(x0, y0, x1, y1, r, seg, (a, b) => [a, b, z]);
export const rrY = (x0, z0, x1, z1, y, r = 0.06, seg = 4) => rr(x0, z0, x1, z1, r, seg, (a, b) => [a, y, b]);
// A set of batches, one per material, that ends up as one mesh each.
export class Kit {
  constructor() { for (const k of ['matte', 'gloss', 'metal', 'paint', 'glass', 'glow']) this[k] = new Batch(); }
  get triangles() { return ['matte', 'gloss', 'metal', 'paint', 'glass', 'glow'].reduce((a, k) => a + this[k].triangles, 0); }
  meshes(materials, { shadow = true, auto = false } = {}) { const out = []; for (const k of ['matte', 'gloss', 'metal', 'paint', 'glass', 'glow']) if (this[k].p.length) { const lit = k === 'matte' || k === 'gloss' || k === 'metal';
    const m = this[k].mesh(materials[k], { shadow: shadow && lit, receive: lit || k === 'paint' }); m.matrixAutoUpdate = auto; if (k === 'glass') m.renderOrder = 2; out.push(m); } return out; }
}

// Palette for Phase 03. Colours follow the design sheets: Noor teal, warm stone, apron greys.
export const G = {
  concrete: 0xa9a79f, joint: 0x8f8e88, asphalt: 0x4c5054, kerb: 0xc3c1b8, wall: 0xdcd3c0, wallDark: 0xa39b8a, floor: 0xc9c2b0, ceiling: 0xe8e4d9, bronze: 0x8a6a3c, tyre: 0x1d2023, skin: 0xb98a66, navy: 0x1f2c3d, silver: 0xd9dde0, lamp: 0xfff3d6, lampRed: 0xff3b2a, lampGreen: 0x35e06a,
  steel: 0x8e979d, dark: 0x3b4247, white: 0xf2f2ee, yellow: 0xf2c230, red: 0xd8402f, green: 0x2f9d57, teal: 0x0f7c82, hi: 0xff7a1a,
  aircraft: 0xf4f4f0, aircraftDark: 0xc9ccce, glass: 0x8fc4d4, roof: 0xf1f0ea, sand: 0xd9c69a, sea: 0x2f8ea3, rock: 0x9a8469, wood: 0xb98b4f
};
