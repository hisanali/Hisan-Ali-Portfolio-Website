// Bodywork as plain functions, so that the shape you see and the shape that touches things are one and the same.
// No pictures here: rig.js turns these into surfaces. Layout frame: x forward, y up, z right, floor at 0; both sides alike.
const { abs, min, max, sqrt, sign } = Math, hyp = (a, b) => sqrt(a * a + b * b), ss = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// A smooth line through points that never overshoots them
export function curve(pts) {
  const P = [...pts].sort((a, b) => a[0] - b[0]), n = P.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  for (let i = 0; i < n; i++) { const a = d[i - 1] ?? d[0], b = d[i] ?? d[n - 2]; m.push(a * b <= 0 ? 0 : 2 * a * b / (a + b)); }
  return x => { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (x > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, u = 1 - t; return P[i][1] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + P[i + 1][1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; };
}
export const round = (a, b, r) => { const p = a + r, q = b + r; return p > 0 && q > 0 ? hyp(p, q) - r : max(p, q) - r; };
// A car body: a lower half with wheel arches, and a glasshouse on it.
export function car(P) {
  { const f = P.glass.roof, [a, b] = P.glass.ends; P = { ...P, glass: { ...P.glass, roof: x => x < a ? f(a) - 4 * (a - x) : x > b ? f(b) - 4 * (x - b) : f(x) } }; } // it comes down past its last points and never runs on
  const { arch, flare, fade, r } = P, G = P.glass;
  const swell = P.swell ?? ((x, y) => { let f = 0; for (const cx of [arch.x, -arch.x]) { const q = max(0, hyp(x - cx, y - arch.y) - arch.r); f = max(f, 1 - ss(0, fade, q)); } return flare * f; });
  const wide = (x, y) => P.plan(x) - P.belly * (y - P.waist) ** 2 + swell(x, y), crown = typeof P.crown === 'function' ? P.crown : () => P.crown, deck = (x, z) => P.deck(x) - crown(x) * (z / 3) ** 2; // a crown below nothing leaves the wings standing proud of the bonnet
  const tilt = f => x => { const k = (f(x + 0.05) - f(x - 0.05)) / 0.1; return 1 / sqrt(1 + k * k); }, kd = tilt(P.deck);
  const low = x => { let y = P.sill(x); for (const cx of [arch.x, -arch.x]) { const q = arch.r ** 2 - (x - cx) ** 2; if (q > 0) y = max(y, arch.y + sqrt(q)); } return y; };
  const blend = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; }, swells = (d, x, y, z) => { for (const [x0, x1, Y, Z, R, k] of P.pods ?? []) d = blend(d, sqrt(max(x0 - x, 0, x - x1) ** 2 + (y - Y) ** 2 + (z - Z) ** 2) - R, k); return d; }; // pods: long swellings that run into the skin, such as a wing round its lamp
  const side = (x, y, z) => swells(round(z - wide(x, y), (y - deck(x, z)) * kd(x), r), x, y, z); // just the skin round the sides and over the top
  const body = (x, y, z) => { let d = max(P.soft ? -blend(-side(x, y, z), P.front(y, z) - x, 0.01 + P.soft * ss(P.nose, P.nose + 0.4, x)) : max(side(x, y, z), x - P.front(y, z)), P.rear(y, z) - x, P.sill(x) - y); for (const cx of [arch.x, -arch.x]) d = max(d, arch.r - hyp(x - cx, y - arch.y)); return d; };
  const lean = (y, x = 0) => G.w - G.lean * (y - G.belt) - (G.taper ? G.taper * max(0, G.mid - x) ** 2 : 0), roof = (x, z) => { const b = (z / 3) ** 2; return G.roof(x > G.mid ? x + G.bow[0] * b : x - G.bow[1] * b) - G.crown * b; }, kr = tilt(G.roof);
  const top = (x, y, z) => round((z - lean(y, x)) / sqrt(1 + G.lean ** 2), (y - roof(x, z)) * kr(x), G.r), house = (x, y, z) => max(top(x, y, z), G.belt - 0.4 - y);
  return { P, wide, deck, low, side, body, lean, roof, top, house, solid: (x, y, z) => min(body(x, y, z), house(x, y, z)) };
}
// A bumper: a band standing t proud of one end of a car, from the wheel arch at x0 right round to the other. Its face(y, z) is where x is.
export function bumper(C, e, y0, y1, x0, t, r = 0.1) {
  const end = e > 0 ? C.P.front : (y, z) => -C.P.rear(y, z), yc = (y0 + y1) / 2, h = (y1 - y0) / 2, plan = (X, z) => { const a = (X - end(yc, z) - t) * 0.92, b = z - C.wide(X * e, yc) - 0.05, k = 0.5, q = max(k - abs(a - b), 0) / k; return max(a, b) + q * q * k / 4; };
  const solid = (x, y, z) => max(round(plan(x * e, abs(z)), abs(y - yc) - h, r), x0 - x * e), out = (z, c = 0) => { let a = x0, b = 11; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (plan(m, abs(z)) < c) a = m; else b = m; } return a; };
  return { e, yc, h, r, x0, plan, solid, face: (y, z) => e * out(z, -max(0, r - sqrt(max(0, r * r - max(0, abs(y - yc) - h + r) ** 2)))) };
}
// A tapering box with rounded edges, through sections [x, bottom, top, half width]
export function loft(secs, r = 0.2) {
  const [b, t, w] = [1, 2, 3].map(i => curve(secs.map(s => [s[0], s[i]]))), x0 = min(...secs.map(s => s[0])), x1 = max(...secs.map(s => s[0]));
  const skin = (x, y, z) => { const m = (b(x) + t(x)) / 2; return round(abs(z) - w(x), abs(y - m) - (t(x) - b(x)) / 2, min(r, (t(x) - b(x)) / 2, w(x))); };
  return { b, t, w, x0, x1, r, skin, solid: (x, y, z) => max(skin(x, y, z), x - x1, x0 - x) };
}
// A flat plate cut to an outline [x, y], standing on edge from z0 to z1 (and on the other side of the car too)
export const slab = (P, z0, z1) => (x, y, z) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], e = P[j][0] - a, f = P[j][1] - b, u = x - a, v = y - b, t = min(1, max(0, (u * e + v * f) / (e * e + f * f))); d = min(d, (u - e * t) ** 2 + (v - f * t) ** 2); const p = y >= b, q = y < P[j][1], r = e * v > f * u; if (p && q && r || !p && !q && !r) s = -s; } return round(s * sqrt(d), abs(abs(z) - (z0 + z1) / 2) - (z1 - z0) / 2, 0); };
export { ss, sign };
// A whole vehicle as one solid: bodywork, tapering parts, boxes and tubes, all listed for one side and there on both.
//   boxes [material, x0, x1, y0, y1, z0, z1, edge radius]   z0 = 0 runs right across
//   more  the same, for things drawn some other way: lamps, mirrors, the driver
//   tubes [material, radius, points]                        round-ended, straight from point to point
//   bars  the same, for round things drawn some other way
//   skins whole shapes of their own, each a plain function
//   lofts { mat, secs, r, z }                               z sets a pair of them off to the sides
export function solidOf({ cars = [], lofts = [], boxes = [], more = [], tubes = [], bars = [], skins = [], cg }) {
  const B = [...boxes, ...more].map(([, a, b, c, d, e, f]) => [(a + b) / 2, (b - a) / 2 - 0.05, (c + d) / 2, (d - c) / 2 - 0.05, e ? (e + f) / 2 : 0, (e ? (f - e) / 2 : f) - 0.05]);
  const T = [...tubes, ...bars].flatMap(([, r, P]) => P.slice(1).map((q, i) => { const p = P[i], a = p[2] * q[2] < 0 ? [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0] : p, e = q[2] < 0 ? p : q, d = [e[0] - a[0], e[1] - a[1], e[2] - a[2]]; return [r, a, d, d[0] ** 2 + d[1] ** 2 + d[2] ** 2]; }));
  const L = lofts.map(l => [loft(l.secs, l.r), l.z || 0]);
  const shell = (s, x, y, z) => { // about the centre of mass
    x += cg[0]; y += cg[1]; z = abs(z); let d = 99;
    for (const c of cars) d = min(d, c.solid(x, y, z)); for (const f of skins) d = min(d, f(x, y, z)); for (const [l, o] of L) d = min(d, l.solid(x, y, z - o));
    for (const b of B) { const p = abs(x - b[0]) - b[1], q = abs(y - b[2]) - b[3], r = abs(z - b[4]) - b[5], e = (p > 0 || q > 0 || r > 0 ? sqrt(max(p, 0) ** 2 + max(q, 0) ** 2 + max(r, 0) ** 2) : max(p, q, r)) - 0.05; if (e < d) d = e; }
    for (const [r, a, v, n] of T) { const X = x - a[0], Y = y - a[1], Z = z - a[2], t = min(1, max(0, (X * v[0] + Y * v[1] + Z * v[2]) / n)), e = sqrt((X - v[0] * t) ** 2 + (Y - v[1] * t) ** 2 + (Z - v[2] * t) ** 2) - r; if (e < d) d = e; }
    return d;
  };
  // corners and thin tubes, which a grid of points would miss
  const points = () => [...B.flatMap(([x, a, y, b, z, c]) => [1, -1].flatMap(i => [1, -1].flatMap(j => (z ? [1, -1] : [1]).flatMap(k => [1, -1].map(m => [[x + i * (a + 0.02), y + j * (b + 0.02), m * (z + k * (c + 0.02))]]))))),
    ...T.flatMap(([r, a, v, n]) => { const l = sqrt(n), m = max(1, Math.round(l / 0.45)), u = v.map(q => q / l), p = abs(u[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0], k = p[0] * u[0] + p[1] * u[1], e = p.map((q, i) => q - k * u[i]), E = sqrt(e[0] ** 2 + e[1] ** 2 + e[2] ** 2), f = e.map(q => q / E), g = [u[1] * f[2] - u[2] * f[1], u[2] * f[0] - u[0] * f[2], u[0] * f[1] - u[1] * f[0]]; return Array.from({ length: m + 1 }, (_, i) => a.map((q, j) => q + v[j] * i / m)).flatMap(q => [1, -1].map(s => [[f, 1], [f, -1], [g, 1], [g, -1]].map(([d, o]) => [q[0] + d[0] * r * o, q[1] + d[1] * r * o, s * (q[2] + d[2] * r * o)]))); })]
    .map(P => P.map(p => [p[0] - cg[0], p[1] - cg[1], p[2]]).filter(p => shell(0, ...p) > -0.04)).filter(P => P.length);
  return { shell, points };
}
// An upright: the block between the ball joints and a stub into the wheel. e is the end, z tells left from right.
export const hub = (y0, y1, z0, z1) => (s, x, y, z) => { z *= s.z ?? 1; const p = abs(x) - 0.26, q = abs(y - (y0 + y1) / 2) - (y1 - y0) / 2, r = abs(z - (z0 + z1) / 2) - (z1 - z0) / 2; return sqrt(max(p, 0) ** 2 + max(q, 0) ** 2 + max(r, 0) ** 2) + min(max(p, q, r), 0) - 0.06; };
