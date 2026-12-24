// Turns a vehicle's plain shapes (shape.js) into surfaces and moving parts. Shared by every RC but the crawler, and
// fetched only with one of them. Everything from three and the kit is handed in, so nothing is downloaded twice.
import { loft } from './shape.js';
const { PI, sin, cos, abs, hypot, min, max, asin, sqrt } = Math, H = PI / 2;
export const LINE = 'float ln(float d,float w){return smoothstep(w+max(fwidth(d),.004),w,abs(d));}float bx(vec2 p,vec2 a,vec2 b,float r){vec2 c=(a+b)*.5,h=(b-a)*.5-r,d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}float ed(float d){return smoothstep(max(fwidth(d),.004),0.,d);}';

export function rig(L, spec, look) {
  L.LINE = LINE; const { Truck, aim, stretch, bolt, surface, Bin, cyl, lathe, merge, plate, rbox, ring, rod, tube, BufferAttribute, BufferGeometry, DoubleSide, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, canvasTex, PHONE, scene, phys } = L, { G } = spec;
  // a sheet of points f(i, j) with their normals, each triangle turned to face the way its normals do
  function grid(nu, nv, f) {
    const P = [], N = [], T = [], I = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = f(i / nu, j / nv, i, j); P.push(q[0], q[1], q[2]); N.push(q[3], q[4], q[5]); T.push(q[6] ?? i / nu, q[7] ?? j / nv); }
    const tri = (a, b, c) => { const p = k => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]], A = p(a), B = p(b), C = p(c), u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (hypot(...n) < 1e-7) return; let d = 0; for (const k of [a, b, c]) d += n[0] * N[k * 3] + n[1] * N[k * 3 + 1] + n[2] * N[k * 3 + 2]; d < 0 ? I.push(a, c, b) : I.push(a, b, c); };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; tri(a, b, a + 1); tri(b, b + 1, a + 1); }
    const g = new BufferGeometry(); for (const [n, a, s] of [['position', P, 3], ['normal', N, 3], ['uv', T, 2]]) g.setAttribute(n, new BufferAttribute(new Float32Array(a), s)); g.setIndex(I); return g;
  }
  const slope = (f, x, y, z) => { const e = 0.012, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
  const root = (f, a, b) => { for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; };
  // where a skin lies at station x, going from its lower edge (t = 0) over the shoulder to the middle (t = 1)
  const across = (f, x, lo, hi, w, t) => { const c = cos(t * H), s = sin(t * H), k = root(k => f(x, lo + (hi - lo) * s * k, w * c * k), 0, 1.8); return [x, lo + (hi - lo) * s * k, w * c * k]; };
  const flip = p => { p[2] = -p[2]; p[5] = -p[5]; return p; };
  // both sides of a skin f between stations, trimmed by the end faces
  function wrapped(f, xs, low, high, wide, rows, front, rear, skew = 1) {
    const col = xs.map(x => Array.from({ length: rows + 1 }, (_, j) => { const t = (j / rows) ** skew; let X = x, p; for (let i = 0; i < 6; i++) { const lo = low(X), hi = max(high(X), lo + 0.02); p = across(f, X, lo, hi, wide(X, lo), t); const n = min(max(x, rear(p[1], p[2])), front(p[1], p[2])); if (abs(n - X) < 1e-4) break; X = n; } return [...p, ...slope(f, ...p)]; }));
    return [1, -1].map(s => grid(xs.length - 1, rows, (u, v, i, j) => { const p = [...col[i][j], col[i][j][0], col[i][j][1]]; return s < 0 ? flip(p) : p; }));
  }
  const stations = (a, b, step, arches = []) => { const l = []; for (let x = a; x < b; x += step) l.push(x); l.push(b); for (const c of arches) { for (let k = 0; k <= 22; k++) l.push(c.x - c.r * cos(k / 22 * PI)); l.push(c.x - c.r - 0.004, c.x + c.r + 0.004); } l.sort((p, q) => p - q); return l.filter((x, i) => !i || x - l[i - 1] > 0.003); };
  const kit = {
    grid, slope, wrapped, stations, L,
    // a car body: [skin of the lower half, glasshouse, dark lining of the arches and floor]
    car(C, o = {}) {
      const { P } = C, { arch, front, rear, sill } = P, X0 = min(...[0, 1, 2, 3].map(z => rear(P.waist, z))) - 0.4, X1 = front(P.waist, 0) + 0.5, wide = (x, y) => C.wide(x, y), arches = [arch, { ...arch, x: -arch.x }];
      const xs = stations(X0, X1, PHONE ? 0.42 : 0.3, arches), top = x => C.deck(x, 0), skin = wrapped(C.side, xs, C.low, top, wide, o.rows ? PHONE ? o.rows * 0.6 | 0 : o.rows : PHONE ? 16 : 22, front, rear), lining = [];
      const lower = [...skin]; // closed at both ends by the faces the ends are cut to
      for (const [x, cut, d] of [[X1, front, 1], [X0, rear, -1]]) { const n = PHONE ? 16 : 24, rim = Array.from({ length: n + 1 }, (_, j) => { let X = x, p; for (let i = 0; i < 12; i++) { X = cut(p ? p[1] : P.waist, p ? p[2] : 0); const lo = C.low(X); p = across(C.side, X, lo, top(X), wide(X, lo), j / n); } return p; }), yc = (rim[0][1] + rim[n][1]) / 2, yl = rim[0][1];
        for (const s of [1, -1]) lower.push(grid(8, n + 6, (u, v, i, j) => { const e = j <= n ? rim[n - j] : [0, yl, rim[0][2] * (1 - (j - n) / 6)], y = yc + (e[1] - yc) * u, z = e[2] * u, a = 0.02, p = [cut(y, z), y, z, d, -d * (cut(y + a, z) - cut(y - a, z)) / 2 / a, -d * (cut(y, z + a) - cut(y, z - a)) / 2 / a, 0, y]; const l = hypot(p[3], p[4], p[5]); p[3] /= l; p[4] /= l; p[5] /= l; return s < 0 ? flip(p) : p; })); }
      for (const c of arches) { const at = asin(max(-1, min(1, (sill(c.x) - c.y) / c.r))), bay = o.bay ?? 0.8; for (const s of [1, -1]) lining.push(grid(26, 5, (u, v) => { const a = at + (PI - 2 * at) * u, x = c.x + cos(a) * c.r, y = c.y + sin(a) * c.r, p = [x, y, bay + (wide(x, y) - 0.03 - bay) * v, -cos(a), -sin(a), 0]; return s < 0 ? flip(p) : p; })); }
      for (const [a, b] of [[-arch.x + arch.r, arch.x - arch.r], [arch.x + arch.r, front(sill(9), 0) - 0.03], [rear(sill(-9), 0) + 0.03, -arch.x - arch.r]]) lining.push(grid(8, 8, (u, v) => { const x = a + (b - a) * u, y = sill(x) + 0.01; return [min(max(x, rear(y, v * 6 - 3)), front(y, v * 6 - 3)), y, (wide(x, y) - 0.04) * (v * 2 - 1), 0, -1, 0]; }));
      const g = P.glass, lo = g.belt - 0.35, hs = []; let a = -20, b = 20; while (C.roof(a, 0) < lo + 0.03) a += 0.05; while (C.roof(b, 0) < lo + 0.03) b -= 0.05;
      const house = wrapped(C.top, stations(a, b, PHONE ? 0.24 : 0.16), () => lo, x => C.roof(x, 0), (x, y) => C.lean(y, x), PHONE ? 14 : 20, () => 99, () => -99);
      return { lower: merge(lower), house: merge(house), lining: merge(lining) };
    },
    // a tapering body on its own
    loft(l, n = 30, m = 28) {
      const S = loft(l.secs, l.r), out = [], f = (x, y, z) => S.skin(x, y, z), at = (x, a) => { const w = S.w(x), h = (S.t(x) - S.b(x)) / 2, y = (S.t(x) + S.b(x)) / 2, k = root(k => f(x, y + sin(a) * h * k, cos(a) * w * k), 0, 1.5); return [x, y + sin(a) * h * k, cos(a) * w * k]; };
      out.push(grid(n, m, (u, v) => { const p = at(S.x0 + (S.x1 - S.x0) * u, v * 2 * PI + 0.01); return [...p, ...slope(f, ...p), p[0], p[1]]; }));
      for (const [x, d] of [[S.x0, -1], [S.x1, 1]]) out.push(grid(4, m, (u, v) => { const p = at(x, v * 2 * PI + 0.01), y = (S.t(x) + S.b(x)) / 2; return [x, y + (p[1] - y) * u, p[2] * u, d, 0, 0, x, y]; }));
      return merge(out);
    },
    // a rounded patch lying on an end face: lamps, grilles, plates
    patch(face, d, y0, y1, z0, z1, off, pow = 5) { const cy = (y0 + y1) / 2, cz = (z0 + z1) / 2; return grid(8, 32, (u, v) => { const a = v * 2 * PI, c = cos(a), s = sin(a), k = (abs(c) ** pow + abs(s) ** pow) ** (-1 / pow) * u, y = cy + s * k * (y1 - y0) / 2, z = cz + c * k * (z1 - z0) / 2, e = 0.02, n = [d, -d * (face(y + e, z) - face(y - e, z)) / 2 / e, -d * (face(y, z + e) - face(y, z - e)) / 2 / e], l = hypot(...n); return [face(y, z) + n[0] / l * off, y + n[1] / l * off, z + n[2] / l * off, n[0] / l, n[1] / l, n[2] / l, 0.5 + c * k / 2, 0.5 + s * k / 2]; }); },
    // a picture laid on the side of a skin
    sticker(f, x0, x1, y0, y1, side, draw, px = 512, off = 0.016) { const g = grid(10, 8, (u, v) => { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * v, z = root(z => f(x, y, z), 0, 6), n = slope(f, x, y, z); return [x + n[0] * off, y + n[1] * off, (z + n[2] * off) * side, n[0], n[1], n[2] * side, side > 0 ? u : 1 - u, v]; }); return kit.print(g, px, Math.round(px * (y1 - y0) / (x1 - x0)), draw); },
    onTop(f, x0, x1, z0, z1, draw, px = 512, off = 0.016) { const g = grid(8, 8, (u, v) => { const x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * v, y = root(y => f(x, y, z), 2, 14), n = slope(f, x, y, z); return [x + n[0] * off, y + n[1] * off, z + n[2] * off, ...n, v, u]; }); return kit.print(g, px, Math.round(px * (x1 - x0) / (z1 - z0)), draw); }, // reads from behind, as the driver sees it
    print(g, w, h, draw) { const m = new Mesh(g, new MeshStandardMaterial({ map: canvasTex(w, h, draw), transparent: true, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, depthWrite: false })); m.receiveShadow = true; m.renderOrder = 1; truck.body.add(m); return m; },
    // the listed boxes and tubes, each side of the car
    parts(b, m, { boxes = [], tubes = [] }) {
      for (const [k, x0, x1, y0, y1, z0, z1, r] of boxes) { const g = z => b.add(m[k], rbox(x1 - x0, y1 - y0, z0 ? z1 - z0 : 2 * z1, r, r > 0.09 ? 5 : 3), (x0 + x1) / 2, (y0 + y1) / 2, z); if (z0) b.pair(s => g(s * (z0 + z1) / 2)); else g(0); }
      for (const [k, r, P] of tubes) { const one = s => { const Q = P.map(([x, y, z]) => [x, y, z * s]); for (let i = 1; i < Q.length; i++) b.add(m[k], rod(Q[i - 1], Q[i], r, 12)); for (const q of Q) b.add(m[k], new SphereGeometry(r, 12, 8), ...q); }; one(1); if (!P.some(p => p[2] < 0) && P.some(p => p[2] > 0.05)) one(-1); }
    },
    // someone to drive it, belted in. h is the hip point
    driver(b, m, x, y, z, suit, helmet, s = 1) {
      const B = (k, w, h, d, r, X, Y, Z = 0, rz = 0) => b.add(m[k], rbox(w * s, h * s, d * s, r * s, 5), x + X * s, y + Y * s, z + Z * s, 0, 0, rz); B(suit, 0.62, 1.15, 1.02, 0.26, -0.12, 0.62, 0, 0.14); B(suit, 0.95, 0.36, 0.42, 0.16, 0.5, 0.12, 0.27, 0.1); B(suit, 0.95, 0.36, 0.42, 0.16, 0.5, 0.12, -0.27, 0.1);
      for (const q of [-1, 1]) { b.add(m[suit], rod([x - 0.05 * s, y + 0.98 * s, z + q * 0.55 * s], [x + 0.38 * s, y + 0.55 * s, z + q * 0.55 * s], 0.15 * s, 10)); b.add(m[suit], rod([x + 0.38 * s, y + 0.55 * s, z + q * 0.55 * s], [x + 0.95 * s, y + 0.8 * s, z + q * 0.32 * s], 0.12 * s, 10)); b.add(m.gloss, new SphereGeometry(0.14 * s, 10, 8), x + 0.98 * s, y + 0.82 * s, z + q * 0.32 * s); B('gloss', 0.05, 0.9, 0.12, 0.02, 0.2, 0.68, q * 0.24, 0.14); }
      const hx = x - 0.12 * s, hy = y + 1.62 * s; b.add(m[helmet], new SphereGeometry(0.46 * s, 24, 18), hx, hy, z); b.add(m[helmet], rbox(0.55 * s, 0.3 * s, 0.56 * s, 0.13 * s, 5), hx + 0.2 * s, hy - 0.22 * s, z); b.add(m.gloss, new SphereGeometry(0.47 * s, 20, 10, -0.95, 1.9, 1.12, 0.55).rotateY(H), hx + 0.012, hy + 0.02, z);
      b.add(m.gloss, new TorusGeometry(0.34 * s, 0.05 * s, 8, 24).rotateY(-H), x + 1.08 * s, y + 0.84 * s, z, 0, 0, 0.4);
    },
    seat(b, m, x, y, z, s = 1) { b.add(m.seat, rbox(1.0 * s, 0.3 * s, 1.15 * s, 0.13, 5), x + 0.35 * s, y - 0.12 * s, z).add(m.seat, rbox(0.3 * s, 1.75 * s, 1.15 * s, 0.13, 5), x - 0.5 * s, y + 0.75 * s, z, 0, 0, 0.16); for (const q of [-1, 1]) b.add(m.seat, rbox(0.42 * s, 0.5 * s, 0.16 * s, 0.07, 5), x - 0.38 * s, y + 1.25 * s, z + q * 0.56 * s, 0, 0, 0.16); },
    // a tyre and its rim, built from the size the physics uses; +z is outboard
    wheel(m, { rim, half = G.W / 2, tread, spokes, lip = 'steel', cap = 'dark', face = 0.35 }) {
      const R = G.R - 0.09, W = half, r = rim, n = PHONE ? 52 : 72, body = [[r + 0.02, -W * 0.8], [r + 0.1, -W * 0.94], [(r + R) / 2, -W], [R * 0.93, -W * 0.96], [R * 0.985, -W * 0.82], [R, -W * 0.45], [R, 0], [R, W * 0.45], [R * 0.985, W * 0.82], [R * 0.93, W * 0.96], [(r + R) / 2, W], [r + 0.1, W * 0.94], [r + 0.02, W * 0.8]];
      const parts = [lathe(body, n).rotateX(H)], block = (w, h, d, q, z, a, twist = 0, lean = 0, e = 0.03) => { const g = rbox(w, h, d, e); g.rotateY(twist); g.rotateX(lean); g.translate(0, q, z); g.rotateZ(a); parts.push(g); }; tread(block, R, W); for (const s of [-1, 1]) parts.push(new TorusGeometry(r + 0.17, 0.016, 6, 48).translate(0, 0, s * W * 0.965));
      const b = new Bin(), q = r / 1.3, V = [[r + 0.02, -W * 0.86], [r + 0.08, -W * 0.8], [r - 0.02, -W * 0.66], [r - 0.08, -W * 0.2], [r - 0.08, W * 0.4], [r, W * 0.7], [r + 0.05, W * 0.8]]; b.add(m.wheel, lathe([...V].reverse(), 40).rotateX(H)); b.add(m.wheel, lathe(V.map(([a, z]) => [a - 0.03, z]), 40).rotateX(H)); b.add(m[lip], lathe([[r - 0.04, W * 0.76], [r - 0.03, W * 0.86], [r + 0.07, W * 0.9], [r + 0.12, W * 0.84], [r + 0.08, W * 0.76]].reverse(), 48).rotateX(H));
      spokes(b, m, r - 0.05, W * face); b.add(m[cap], cyl(0.22 * q, 0.14, 24).rotateX(H), 0, 0, W * face + 0.1); b.add(m.dark, cyl(0.12 * q, 0.2, 6).rotateX(H), 0, 0, W * face + 0.14); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; b.add(m.dark, bolt(0.045 * q, 0.05).rotateX(H), cos(a) * 0.36 * q, sin(a) * 0.36 * q, W * face + 0.07); }
      b.add(m.dark, plate(ring(r * 0.78, 36), 0.05, 0.01, [ring(r * 0.34, 18)]), 0, 0, -W * 0.3); return { tyre: merge(parts), rim: b };
    },
  };
  let truck; class Rig extends Truck {
    materials() { return { ...super.materials(), ...look.materials(surface, L) }; }
    wheelParts(m) { return look.wheel(m, kit); }
    get lamps() { return look.lamps; }
    extras() { }
    buildBody(m) { truck = this; this.squash = new Matrix4().makeScale(1, 3.85 / G.cg[1], 1); const b = new Bin(); look.body(b, m, kit, this); b.build(this.body); }
    buildFrame(m) { const b = new Bin(); look.frame?.(b, m, kit); b.build(this.body); }
    buildAxles(m) { if (!spec.hubs) return look.axles(m, kit, this);
      const y0 = spec.arm.lower[0][1] - G.axleY, y1 = spec.arm.upper[0][1] - G.axleY, zl = spec.arm.lower[0][2] - G.wheelZ, zu = spec.arm.upper[0][2] - G.wheelZ, tx = spec.arm.toe[0][0] - G.wheelX, ty = spec.arm.toe[0][1] - G.axleY, tz = spec.arm.toe[0][2] - G.wheelZ;
      this.axles = this.phys.ax.map((ax, i) => { const g = new Group(), b = new Bin(), e = i >> 1, s = e ? -1 : 1, z = i & 1 ? 1 : -1; this.root.add(g); b.add(m.housing, rbox(0.44, y1 - y0, 0.22, 0.08), 0, (y0 + y1) / 2, z * (min(zl, zu) + 0.12)).add(m.dark, cyl(0.24, 0.5, 18).rotateX(H), 0, 0, z * (zu + 0.2)).add(m.dark, new SphereGeometry(0.13, 12, 8), 0, y0, z * zl).add(m.dark, new SphereGeometry(0.13, 12, 8), 0, y1, z * zu).add(m.housing, rod([0, ty * 0.6, z * (zl + 0.15)], [s * tx, ty, z * tz], 0.075)); b.build(g); return g; }); }
    buildLinks(m) {
      if (!spec.hubs) return look.links(m, kit, this); const p = this.phys, w = spec.bar[0];
      this.links = p.links.map(l => { const g = new Group(), b = new Bin(), r = l.kind === 'toe' ? 0.06 : w; b.add(l.kind === 'toe' ? m.steel : m.arm, cyl(r, l.len, 12), 0, l.len / 2, 0).add(m.dark, new SphereGeometry(r * 1.25, 12, 8), 0, l.len, 0); b.build(g); this.root.add(g); return g; });
      this.webs = p.arms.map(f => { const n = hypot(...f.L[0].A.map((v, i) => v - (f.L[0].C[i] + f.L[1].C[i]) / 2)), W = spec.arm[f.L[0].kind][2], t = w * 0.9, b = new Bin(), g = new Group(), A = [[-n / 2 + n * 0.62, -W * 0.62], [n / 2 - 0.12, -W], [n / 2 - 0.12, W], [-n / 2 + n * 0.62, W * 0.62]]; b.add(m.arm, plate(A, t, 0.02).rotateX(H)); b.add(m.arm, plate([[-n / 2 + 0.1, -0.05], [-n / 2 + n * 0.3, -W * 0.3], [-n / 2 + n * 0.3, W * 0.3], [-n / 2 + 0.1, 0.05]], t, 0.02).rotateX(H)); b.build(g); this.root.add(g); return { g, f }; });
      const k = spec.lens, S = 1 / k; this.coils = p.shocks.map(() => coil(m, k, this.root)); this.half = p.ax.map((ax, i) => { const g = new Group(), b = new Bin(), z = i & 1 ? 1 : -1, s = i >> 1 ? -1 : 1; b.add(m.dark, cyl(0.075, 1, 12), 0, 0.5, 0); const [r] = b.build(g); g.userData.rod = r; const e = new Group(); for (const [q, o] of [[g, 0.08], [e, -0.08]]) { b.add(m.rubber, lathe([[0.001, -0.02], [0.2, 0], [0.19, 0.08], [0.15, 0.13], [0.17, 0.18], [0.11, 0.24], [0.08, 0.28]], 16)); b.build(q); } e.scale.y = -1; g.add(e); g.userData.end = e; this.root.add(g); return { g, ax, a: [0, 0, z * (spec.arm.upper[0][2] - G.wheelZ)], c: [s * G.wheelX - G.cg[0], (spec.diff ?? G.axleY) - G.cg[1], z * (spec.arm.lower[1][2] - 0.1)] }; });
      this.follow = p => { for (const { g, f } of this.webs) { p.lie(f); const M = MX.set(f.fwd[0], f.up[0], f.a[0], f.c[0], f.fwd[1], f.up[1], f.a[1], f.c[1], f.fwd[2], f.up[2], f.a[2], f.c[2], 0, 0, 0, 1); M.decompose(g.position, g.quaternion, g.scale); } for (const h of this.half) stretch(h.g, h.ax.out(h.a, h.A ??= [0, 0, 0]), p.ch.out(h.c, h.C ??= [0, 0, 0])); };
    }
  }
  const MX = new Matrix4();
  // a coilover at scale k. The spring is redrawn as it works, so the rest can be fixed lengths
  function coil(m, k, at) {
    const g = new Group(), low = new Group(), up = new Group(), b = new Bin(); g.scale.setScalar(k);
    b.add(m.gloss, cyl(0.15, 0.2, 14).rotateX(H)).add(m.gold, cyl(0.075, 1.7, 12), 0, 0.95, 0).add(m.black, cyl(0.36, 0.08, 24), 0, 0.26, 0).add(m.black, cyl(0.17, 0.26, 14), 0, 0.17, 0); b.build(low);
    b.add(m.gloss, cyl(0.15, 0.2, 14).rotateX(H)).add(m.dark, cyl(0.21, 1.25, 20), 0, -0.86, 0).add(m.spring, cyl(0.24, 0.2, 20), 0, -0.24, 0).add(m.spring, cyl(0.37, 0.08, 24), 0, -0.4, 0); b.build(up);
    const T = 6, A = 96, C = 7, geo = tube(Array.from({ length: A }, (_, i) => { const a = i / (A - 1) * T * PI * 2; return [cos(a) * 0.3, 0, sin(a) * 0.3]; }), 0.048, C, 1), q = geo.attributes.position, h = new Float32Array(q.count), o = new Float32Array(q.count); for (let i = 0; i < q.count; i++) { const k = Math.floor(i / (C + 1)) / (A - 1); h[i] = min(1, max(0, (k - 0.07) / 0.86)); o[i] = q.getY(i); }
    const spring = new Mesh(geo, m.spring); spring.castShadow = true; spring.frustumCulled = false; g.add(low, up, spring); at.add(g); return { g, up, spring, h, o, L: 0, k };
  }
  kit.coil = coil; return new Rig(scene, phys);
}
