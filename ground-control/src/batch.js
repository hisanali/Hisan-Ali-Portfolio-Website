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
  get triangles() { return this.p.length / 9; }
  mesh(material, { shadow = true, receive = true } = {}) {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    const m = new Mesh(g, material); m.castShadow = shadow; m.receiveShadow = receive; m.matrixAutoUpdate = false; return m;
  }
}

// Grey-box palette. Deliberately neutral: Phase 01 judges scale and layout, not art.
export const G = {
  concrete: 0xb9bab4, joint: 0x9d9e98, asphalt: 0x62676c, kerb: 0xc9cac4, wall: 0xd8d5cb, wallDark: 0xa9a79e, floor: 0xcfcabb, ceiling: 0xe6e3da,
  steel: 0x8e979d, dark: 0x3b4247, white: 0xf2f2ee, yellow: 0xf2c230, red: 0xd8402f, green: 0x2f9d57, teal: 0x0f7c82, hi: 0xff7a1a,
  aircraft: 0xf4f4f0, aircraftDark: 0xc9ccce, glass: 0x8fc4d4, roof: 0xf1f0ea, sand: 0xd9c69a, sea: 0x2f8ea3, rock: 0x9a8469, wood: 0xb98b4f
};
