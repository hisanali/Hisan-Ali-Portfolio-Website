import * as THREE from 'three';
import { Assembly, PASS, blend, blob, capsule, eyeball, foot, limb, sculpting } from './animals.js';
import { POOL, jungle } from './shading.js';
import { WATER, poolDistance } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

/* ---------- The animal: one skin from snout to tail tip, nose along +z, belly down. ---------- */
// Modelled five and a half units long, then scaled to a grown animal: two heads longer than a young python and twice as broad. Joints along the spine: snout, skull, neck, mid-back, hips, tail …
const K = 1.8, TAIL = 9, Z = [2.24, 1.18, .72, 0, -.72, ...Array.from({ length: TAIL }, (_, i) => -.72 - .275 * (i + 1))], J = Z.length, JAW = J - 1, LEGS = J, BONES = J + 12, OPEN = .22, YAWN = .48, HINGE = [0, -.075, 1.2];
// Boxes round the head and back in each bone's own space, for asking what the animal stands in front of: bone, half width, bottom, top, back, front.
const BOXES = [[0, .245, -.05, .19, 1.10, 1.62], [0, .18, -.05, .11, 1.62, 2.24], [JAW, .24, -.22, -.04, 1.10, 1.50], [JAW, .165, -.19, -.02, 1.50, 2.18], [1, .30, -.26, .24, .72, 1.18], [2, .42, -.30, .29, 0, .72], [3, .45, -.30, .29, -.72, 0]].map(([b, w, lo, hi, z0, z1]) => { const y = b === JAW ? HINGE[1] : 0, z = b === JAW ? HINGE[2] : Z[b + 1]; return [b, w * K, (lo - y) * K, (hi - y) * K, (z0 - z) * K, (z1 - z) * K]; });
// z, half width, top, bottom
const BIG = K / 1.12; // against the size its manners were first tuned for
const BODY = [[-3.21, .008, .03, -.02], [-2.9, .024, .11, -.06], [-2.4, .050, .160, -.10], [-1.9, .094, .180, -.130], [-1.5, .14, .182, -.155], [-1.1, .205, .205, -.20], [-.8, .275, .235, -.245], [-.45, .355, .262, -.285], [0, .465, .300, -.315], [.4, .45, .290, -.31], [.75, .365, .258, -.285], [1.0, .300, .226, -.248], [1.2, .255, .205, -.215], [1.34, .16, .15, -.15]];
const SKULL0 = [[1.1, .225, .200, -.06], [1.3, .250, .182, -.055], [1.45, .238, .164, -.052], [1.6, .210, .130, -.05], [1.76, .184, .100, -.05], [1.9, .184, .082, -.05], [2.0, .166, .074, -.05], [2.10, .156, .076, -.05], [2.18, .130, .054, -.048], [2.24, .07, .012, -.04]];
const LOWER0 = [[1.08, .235, -.060, -.225], [1.3, .242, -.040, -.225], [1.5, .208, -.026, -.200], [1.75, .160, -.020, -.180], [2.0, .142, -.020, -.160], [2.10, .128, -.022, -.146], [2.19, .06, -.035, -.105]];
const at = (rows, z, o) => { let i = 0; while (i < rows.length - 2 && z > rows[i + 1][0]) i++; const a = rows[i], b = rows[i + 1], t = smooth(a[0], b[0], z) * .5 + clamp((z - a[0]) / (b[0] - a[0])) * .5; o.w = lerp(a[1], b[1], t); o.t = lerp(a[2], b[2], t); o.b = lerp(a[3], b[3], t); return o; };
const wave = (z) => .013 * Math.sin((z - 1.50) * 13.5) * smooth(1.36, 1.5, z) * smooth(2.2, 2.08, z), dense = (rows, k) => { const out = [], lo = rows[0][0], hi = rows.at(-1)[0], n = Math.ceil((hi - lo) / .035); for (let i = 0; i <= n; i++) { const z = lerp(lo, hi, i / n), o = at(rows, z, {}); if (k) o.t += wave(z); else o.b += wave(z); out.push([z, o.w, o.t, o.b]); } return out; }; // the jaws meet in a wave, not a ruled line
const loft = (rows, p) => { const o = {}, lo = rows[0][0], hi = rows.at(-1)[0]; return (x, y, z) => { at(rows, clamp(z, lo, hi), o); const h = (o.t - o.b) / 2, k = ((Math.abs(x) / o.w) ** p + (Math.abs(y - (o.t + o.b) / 2) / h) ** p) ** (1 / p), d = (k - 1) * Math.min(o.w, h), out = Math.max(lo - z, z - hi); return out > 0 ? Math.max(d, out) : Math.max(d, out * .8 - .004); }; };
const SKULL = dense(SKULL0, 0), LOWER = dense(LOWER0, 1);
const trunk = loft(BODY, 2.25), skull = loft(SKULL, 2.7), lower = loft(LOWER, 2.5), CO = Math.cos(OPEN), SO = Math.sin(OPEN);
const shut = (y, z) => { const u = y - HINGE[1], v = z - HINGE[2]; return [CO * u + SO * v + HINGE[1], -SO * u + CO * v + HINGE[2]]; }; // from the open jaw it is modelled with back to the closed one
const agape = (y, z) => { const u = y - HINGE[1], v = z - HINGE[2]; return [CO * u - SO * v + HINGE[1], SO * u + CO * v + HINGE[2]]; };
const brow = blob([.128, .172, 1.455], [.070, .058, .104]), table = blob([.128, .168, 1.26], [.052, .036, .16]), ridge = capsule([.118, .176, 1.53], [.070, .092, 1.86], .026, .012), snout = blob([.046, .074, 2.12], [.050, .036, .062]), jowl = blob([.198, -.110, 1.225], [.092, .120, .20]), cheek = blob([.10, -.115, 1.19], [.125, .15, .135]), shoulder = blob([.31, -.07, .52], [.13, .16, .20]), haunch = blob([.245, -.05, -.60], [.15, .185, .27]);
function shape(x, y, z) {
  const ax = Math.abs(x); let d = trunk(x, y, z); if (z < 1) { if (z > .1) d = blend(d, shoulder(ax, y, z), .09); else if (z < -.1 && z > -1.2) d = blend(d, haunch(ax, y, z), .09); if (z < .85) return d; }
  let u = blend(skull(x, y, z), brow(ax, y, z), .03); u = blend(u, table(ax, y, z), .035); u = blend(u, ridge(ax, y, z), .03); u = blend(u, snout(ax, y, z), .045); u += .012 * Math.exp(-(((y - .118 - .10 * (z - 1.3)) / .011) ** 2)) * smooth(1.18, 1.23, z) * smooth(1.40, 1.35, z) * smooth(.12, .17, ax); // and the slit of the ear
  const [jy, jz] = shut(y, z), l = blend(lower(x, jy, jz), jowl(ax, jy, jz), .04);
  const near = smooth(1.42, 1.2, z); u = blend(blend(u, l, .012 + .05 * near), cheek(ax, y, z), .05); return blend(d, u, .09);
}
const hue = { back: [.066, .072, .028], flank: [.132, .124, .050], dark: [.016, .016, .008], horn: [.250, .215, .110], belly: [.33, .27, .135], gum: [.56, .27, .13], tongue: [.60, .27, .165], throat: [.085, .022, .014] }, mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function paint(x, y, z) {
  const ax = Math.abs(x), o = at(BODY, clamp(z, -3.2, 1.2), {}), n = noise(x * 7 + 3, z * 7 + y * 6), m = noise(x * 19, z * 19 + y * 15); let c = mix3(hue.back, hue.flank, smooth(.4, -.35, y / Math.max(.05, o.t)) * .8 + .2 * n);
  const band = z < .9 ? smooth(.22, .62, Math.sin(z * (z < -.7 ? 10.4 : 8.2) + noise(z * 3, ax * 5) * 1.1) + n * .35) * smooth(-.75, .25, y / Math.max(.05, -o.b)) : 0; c = mix3(c, hue.dark, clamp(band * .72 + smooth(.35, .6, m) * .32)); // broken bars, strongest on the tail
  if (z < 1.12) return mix3(c, hue.belly, smooth(-.42, -.82, y / Math.max(.03, -o.b) + m * .12) * (.55 + .45 * smooth(-2.6, -1, z)));
  const [jy, jz] = shut(y, z), low = lower(x, jy, jz) < skull(x, y, z); c = mix3(mix3(hue.back, hue.flank, .35 + .3 * noise(x * 26, z * 20 + y * 24)), hue.dark, .18 + .34 * smooth(.05, .5, noise(x * 34 + 9, z * 22 + y * 30))); const s = at(low ? LOWER : SKULL, clamp(low ? jz : z, 1.1, 2.2), {}); if (low) c = mix3(c, hue.belly, smooth(s.b + .030, s.b + .002, jy + m * .010) * .62);
  const edge = low ? s.t - jy : y - s.b; if (z > 1.2) c = mix3(c, mix3(hue.throat, hue.gum, smooth(1.33, 1.60, z)), smooth(.034, .014, Math.abs(edge)) * smooth(s.w * .84, s.w * .76, ax) * (low ? 1 : smooth(2.20, 2.14, z)));
  if (ax > .1) c = mix3(c, hue.dark, .85 * Math.exp(-(((y - .118 - .10 * (z - 1.3)) / .012) ** 2)) * smooth(1.18, 1.23, z) * smooth(1.40, 1.35, z)); return c;
}
// Joints share their weight, so the hide bends instead of breaking.
const bones = (z) => { for (let j = 1; j < J - 1; j++) { const w = j < 4 ? .15 : .13; if (z > Z[j] + w) return [j - 1, 0, 0]; if (z > Z[j] - w) return [j - 1, j, smooth(Z[j] + w, Z[j] - w, z)]; } return [J - 2, 0, 0]; };
function* build(fine) {
  const A = new Assembly(), scale = (w) => lerp(lerp(.34, 1, smooth(-7.2, -3.1, w)), .5, smooth(.55, 1.5, w)), table = []; let z = 0; // finer cells toward the head and the tail tip
  for (let w = 0; w < 5; w += .01) { table.push([w, z]); z += scale(w) * .01; } z = 0; for (let w = 0; w > -9; w -= .01) { if (w) table.unshift([w, z]); z -= scale(w) * .01; }
  const real = (w) => { const q = clamp((w - table[0][0]) / .01, 0, table.length - 1.001), i = q | 0; return lerp(table[i][1], table[i + 1][1], q - i); }, end = (v) => table.find((t) => t[1] > v)[0], cell = .05;
  const g = yield* sculpting((x, y, w) => { const s = scale(w); return shape(x * s, y * s, real(w)) / s; }, (x, y, w) => { const s = scale(w); return paint(x * s, y * s, real(w)); }, [-.66, -.86, end(-3.3)], [.66, .52, end(2.32)], cell), P = g.attributes.position, N = g.attributes.normal, v = new THREE.Vector3(), low = [];
  for (let i = 0; i < P.count; i++) { if (!(i & 255)) yield; const w = P.getZ(i), s = scale(w), x = P.getX(i) * s, y = P.getY(i) * s, q = real(w), e = .008; P.setXYZ(i, x, y, q); v.set(shape(x + e, y, q) - shape(x - e, y, q), shape(x, y + e, q) - shape(x, y - e, q), shape(x, y, q + e) - shape(x, y, q - e)).normalize(); N.setXYZ(i, v.x, v.y, v.z); }
  const jawed = (x, y, z) => { if (z < 1.12) return 0; const [jy, jz] = shut(y, z); return lower(x, jy, jz) < skull(x, y, z) + .01 * smooth(1.3, 1.2, z) ? smooth(1.13, 1.30, z) : 0; };
  yield; A.add(g, 0, 0, { weigh: (x, y, z) => { const j = jawed(x, y, z); return j ? [0, JAW, j] : bones(z); } });
  // Keeled plates in rows down the back, meeting in two crests on the tail and then in one.
  const plate = (x, y, z, w, l, h, tilt, blade) => { const p = [], ix = [], M = fine ? 10 : 8, put = (a, b, c) => p.push(x + (a * Math.cos(tilt) + b * Math.sin(tilt)), y + (b * Math.cos(tilt) - a * Math.sin(tilt)), z + c); for (const [k, u, v] of [[0, 1, -.35], [1, .78, .42]]) for (let i = 0; i < M; i++) { const t = i / M * TAU, sq = (v) => Math.sign(v) * Math.abs(v) ** (blade > .4 ? 1 : .62), c = sq(Math.cos(t)), q = sq(Math.sin(t)); put(c * w * u, h * v * (k ? 1 - .35 * Math.abs(c) : 1), q * l * u - (k ? h * blade * .5 : 0)); } put(0, h * .86, l * .42 - h * blade * .55); put(0, h, -l * .30 - h * blade * .8);
    for (let i = 0; i < M; i++) { const n = (i + 1) % M; ix.push(i, i + M, n, n, i + M, n + M); const f = Math.sin((i + .5) / M * TAU) > 0 ? 2 * M : 2 * M + 1; ix.push(i + M, f, n + M); } ix.push(M, 2 * M + 1, 2 * M, M + M / 2, 2 * M, 2 * M + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const q = bones(z), tone = .85 + .3 * Math.random(); A.add(g, 0, 4, { color: (a, b, c) => { const d = clamp(((b - y) * Math.cos(tilt) + (a - x) * Math.sin(tilt)) / h); return mix3(mix3(paint(a, y, z), hue.dark, .30), hue.horn, d * d * d * .40).map((u) => u * tone); }, weigh: () => q[2] ? q : [q[0], q[0], 0] }); };
  const top = (x, z) => { let y = .4; for (let k = 0; k < 40 && shape(x, y, z) > 0; k++) y -= .012; return y; };
  const slope = (x, z) => Math.atan(-(top(x + .02, z) - top(x - .02, z)) / .04);
  for (const e of [1, -1]) { yield; for (const [x, z, w] of [[.07, .98, .042], [.16, .95, .036], [.065, .86, .046], [.155, .84, .040], [.24, .82, .034]]) plate(e * x, top(x, z), z, w, .050, .034, slope(e * x, z), .3); // the shield on the neck
    for (let r = 0; r < 14; r++) { yield; const z = .66 - r * .100, o = at(BODY, z, {}), k = o.w / .465; for (let n = 0; n < 4; n++) { if (n === 3 && (r < 2 || r > 9)) continue; const x = e * (.052 + n * .104) * k; plate(x, top(x, z), z, .050 * k, .050, .040 - n * .004, slope(x, z), .25); } }
    for (let r = 0; r < 11; r++) { yield; const z = -.76 - r * .092, o = at(BODY, z, {}), x = e * lerp(.125, .022, smooth(-.7, -1.7, z)); plate(x, top(x, z), z, .030, .052, lerp(.05, .135, r / 10), slope(x, z) * .6, .5); if (r < 7) { const x2 = e * o.w * .30 * (1 - r * .1); if (r < 4) plate(x2 * .55, top(x2 * .55, z), z, .030, .05, .024, 0, .3); } } }
  for (let r = 0; r < 16; r++) { const z = -1.79 - r * .089; plate(0, top(0, z), z, .017 + .012 * smooth(-3, -1.7, z), .054, .150 * smooth(-3.6, -2.2, z) + .012, 0, .55); }
  // A curved horn: teeth and claws. It grows along +y and leans toward +z.
  const horn = (l, r, bend, sides = 9) => { const p = [], ix = [], R = 6; for (let i = 0; i <= R; i++) { const t = i / R, w = r * Math.sqrt(1 - t) * (1 - .18 * t) * (i === R ? 0 : 1); for (let k = 0; k <= sides; k++) { const a = k / sides * TAU; p.push(Math.cos(a) * w, l * t, Math.sin(a) * w + bend * l * t * t); } } for (let i = 0; i < R; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k, b = a + sides + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  // The margin of a jaw, from its corner round the tip of the snout: s 0 to 1 is one side, 1 the middle of the front.
  const margin = (low) => { const rows = low ? LOWER : SKULL, B = 2.105, back = 1.33, len = B - back, front = low ? .085 : .125, F = .82, P = low ? 2.5 : 2.7, drop = 1 - (1 - F ** P) ** (1 / P), W = at(rows, B, {}).w * F, whole = len + .20; return (s) => { const q = s * whole, o = {}; let x, z; if (q < len) { z = back + q; x = at(rows, z, o).w * F; } else { const a = (q - len) / .20 * Math.PI / 2; x = W * Math.cos(a); z = B + front * Math.sin(a); } at(rows, z, o); const d = drop * (o.t - o.b) / 2 + (low ? .001 : .003); return [x, low ? o.t - d : o.b + d, z]; }; };
  // Presses a point along the surface's own slope until it stands `d` off the hide.
  const press = (q, d) => { for (let k = 0; k < 4; k++) { const [x, y, z] = q, f = shape(x, y, z), e = .006, gx = shape(x + e, y, z) - shape(x - e, y, z), gy = shape(x, y + e, z) - shape(x, y - e, z), gz = shape(x, y, z + e) - shape(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1, m = clamp(d - f, -.02, .02) / l; q = [x + gx * m, y + gy * m, z + gz * m]; } return q; };
  const jawFrame = (low, [x, y, z]) => { if (!low) return [x, y, z]; const [a, b] = agape(y, z); return [x, a, b]; };
  const TEETH = 17, spot = (i, low) => (i + (low ? .98 : .55)) / (TEETH + .1), size = (i, low) => low ? ([12, 13].includes(i) ? 1.08 : [4, 5].includes(i) ? 1.2 : .72 + .26 * Math.abs(Math.sin(i * 2.7))) : ([3, 4].includes(i) ? 1.3 : [8, 9].includes(i) ? 1.6 : i === 13 ? 1.35 : .74 + .28 * Math.abs(Math.sin(i * 2.3)));
  for (const low of [false, true]) {
    yield; const path = margin(low), n = 70, sides = 6, p = [], ix = [], col = [];
    // Skin rolls over the edge of the jaw and swells round the root of every tooth.
    for (let i = 0; i <= 2 * n; i++) { if (!(i & 3)) yield; const s = i <= n ? i / n : 2 - i / n, e = i <= n ? 1 : -1, [x, y, z] = path(s), [x2, , z2] = path(Math.min(1, s + .004)), [x1, , z1] = path(Math.max(0, s - .004)); let nx = z2 - z1, nz = x1 - x2; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; let swell = 0; for (let k = 0; k < TEETH; k++) swell = Math.max(swell, Math.exp(-(((s - spot(k, low)) / .017) ** 2)) * size(k, low)); const fade = smooth(-.02, .10, s);
      for (let k = 0; k <= sides; k++) { const a = k / sides * TAU, u = Math.cos(a) * .017, v = Math.sin(a) * .021, gum = smooth(-.15, -.8, Math.cos(a)), q = press(jawFrame(low, [e * (x + nx * u), y + v, z + nz * u]), -.004 + (.012 + .005 * swell) * fade * smooth(-.35, .75, Math.cos(a - (low ? .6 : -.6)))); p.push(...q); col.push(...mix3(mix3(paint(...q), mix3(hue.flank, hue.dark, .4), .6), hue.gum, gum)); } }
    for (let i = 0; i < 2 * n; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k, b = a + sides + 1; ix.push(...(low ? [a, a + 1, b, a + 1, b + 1, b] : [a, a + 1, b, a + 1, b + 1, b])); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
    { const N = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(), e = .010; for (let i = 0; i < N.count; i++) { const [x, y, z] = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]]; a.set(shape(x + e, y, z) - shape(x - e, y, z), shape(x, y + e, z) - shape(x, y - e, z), shape(x, y, z + e) - shape(x, y, z - e)).normalize(); b.fromBufferAttribute(N, i); a.addScaledVector(b, .7 * clamp(a.dot(b) * 2)).normalize(); N.setXYZ(i, a.x, a.y, a.z); } } // lit as part of the hide it lies on
    A.add(g, low ? JAW : 0, 0);
    // Teeth rooted in it, uneven the way they are; the lower ones close inside the upper lip.
    for (const e of [1, -1]) for (let i = 0; i < TEETH; i++) { const s = spot(i, low); if (s > .985) continue; const [x, y, z] = path(s), [x2, , z2] = path(Math.min(1, s + .01)), dx = z2 - z, dz = x - x2, a = Math.atan2(e * dx, dz), k = size(i, low), l = .047 * k + .010, t = horn(l, .0118 * Math.sqrt(k), low ? .10 : -.16); if (low) t.rotateX(-.06); else { t.rotateX(Math.PI); t.rotateX(-.20); } t.rotateY(a); t.translate(e * x, y + (low ? .002 : -.002), z); if (low) { t.translate(0, -HINGE[1], -HINGE[2]); t.rotateX(OPEN); t.translate(...HINGE); }
      const [rx, ry, rz] = jawFrame(low, [e * x, y, z]); A.add(t, low ? JAW : 0, 3, { color: (a, b, c) => mix3([.30, .17, .055], [.70, .60, .38], smooth(.012, .040, Math.hypot(a - rx, b - ry, c - rz))) }); }
    // The lining: ribbed palate above, and below it the broad tongue tied down along its whole length.
    const NX = 12, NZ = 22, lp = [], lc = [], li = [];
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1, z = lerp(1.27, low ? 2.165 : 2.205, j / NZ), w = at(low ? LOWER : SKULL, z, {}).w * .82 * Math.sqrt(1 - .75 * smooth(2.08, 2.24, z)), x = u * w, zo = low ? agape(-.03, z)[1] : z; let y = HINGE[1] + .02 - Math.tan(OPEN / 2) * (zo - HINGE[2]); for (let k = 0; k < 90 && shape(x, y, zo) > -.001; k++) y += low ? -.004 : .004;
      const a = Math.abs(u), tongue = low ? smooth(.70, .48, a + .5 * smooth(1.80, 1.98, z)) * smooth(1.24, 1.42, z) : 0, rib = low ? 0 : .003 * Math.sin(z * 95 + a * 2.5) * smooth(.8, .4, a), dome = low ? tongue * (.030 - .010 * a * a - .007 * Math.exp(-((u / .07) ** 2))) : 0; lp.push(x, y + (low ? .005 + dome : -.005 + rib), zo);
      let c = low ? mix3(hue.gum, hue.tongue, tongue) : mix3(hue.gum, [.50, .23, .13], smooth(.5, .1, a)); c = mix3(c, [.36, .12, .07], low ? .75 * Math.exp(-(((a + .5 * smooth(1.80, 1.98, z) - .62) / .07) ** 2)) * smooth(1.3, 1.45, z) : .5 * smooth(.4, 1, Math.sin(z * 95 + a * 2.5)) * smooth(.8, .4, a)); lc.push(...mix3(hue.throat, c, smooth(1.33, 1.64, z))); }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; li.push(...(low ? [a, b, a + 1, a + 1, b, b + 1] : [a, a + 1, b, a + 1, b + 1, b])); }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); m.setAttribute('color', new THREE.Float32BufferAttribute(lc, 3)); m.setIndex(li); m.computeVertexNormals(); A.add(m, 0, 6, { weigh: (x, y, z) => low ? [0, JAW, smooth(1.13, 1.30, z)] : null });
  }
  // Eyes sunk in their lids: an almond opening, a thick rim and folds of skin behind it.
  const EYE = [.158, .184, 1.470], ER = .043;
  for (const e of [1, -1]) { yield; A.add(eyeball(ER, EYE, e, 1.16, .12), 0, 1);
    const p = [], c = [], ix = [], N = fine ? 56 : 24, rings = [[0, .985, .9], [.02, 1.08, .8], [.10, 1.19, .35], [.24, 1.17, .05], [.36, 1.21, .10], [.52, 1.15, 0], [.9, 1.08, 0], [1.5, .9, 0]];
    for (const [d, q, dark] of rings) for (let i = 0; i <= N; i++) { const f = i / N * TAU, cx = Math.cos(f), sy = Math.sin(f), rim = 1 / Math.hypot(cx / 1.02, sy / (sy > 0 ? .46 : .56)), th = rim + d, R = ER * q * (d ? 1 + .10 * Math.max(0, sy) : 1); p.push(Math.cos(f) * Math.sin(th) * R, Math.sin(f) * Math.sin(th) * R, Math.cos(th) * R); c.push(...mix3(paint(e * .13, .16 + .02 * sy, 1.5 + .05 * cx), hue.dark, dark)); }
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); g.rotateX(-.12); g.rotateY(e * 1.16); g.translate(e * EYE[0], EYE[1], EYE[2]); A.add(g, 0, 0);
    // Nostrils: the hide swells gently into a rim round a dark crescent, pressed on so there is no edge to see.
    const at0 = press([e * .047, .13, 2.112], 0), n1 = press(at0, .02), up = new THREE.Vector3(n1[0] - at0[0], n1[1] - at0[1], n1[2] - at0[2]).normalize(), fore = new THREE.Vector3(Math.sin(e * .55), 0, Math.cos(e * .55)); fore.addScaledVector(up, -fore.dot(up)).normalize(); const side = new THREE.Vector3().crossVectors(up, fore);
    const patch = (from, to, high, kind, tone) => { const p = [], c = [], ix = [], R = kind ? 5 : 16, M = 40; for (let k = 0; k <= R; k++) for (let i = 0; i <= M; i++) { const f = i / M * TAU, t = lerp(from, to, k / R), u = Math.cos(f) * t * lerp(.55, .92, smooth(.3, 1, t)) * .044 + e * .006 * Math.sin(f) ** 2 * (1 - t), v = Math.sin(f) * t * .046, q = press([0, 1, 2].map((a) => at0[a] + side.getComponent(a) * u + fore.getComponent(a) * v), high(t)); p.push(...q); c.push(...tone(q, t)); }
      for (let k = 0; k < R; k++) for (let i = 0; i < M; i++) { const a = k * (M + 1) + i, b = a + M + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); A.add(g, 0, kind); };
    patch(.30, 1, (t) => .0085 * smooth(.30, .46, t) * smooth(1, .46, t) + .0016 - .0040 * smooth(.86, 1, t), 0, (q, t) => mix3([.006, .005, .003], paint(...q), smooth(.32, .47, t)));
    patch(.001, .36, () => .0018, 5, () => [.004, .003, .002]); }
  // Legs, each part in the frame of its own bone.
  const hide = (x, y, z, nx, ny) => mix3(mix3(hue.back, hue.flank, .5 + .5 * noise(x * 20, z * 14)), hue.belly, smooth(-.35, -.9, ny) * .5), claw = (toes, r, bone) => { for (const [a, l] of toes) { const g = horn(.066, r * .72, -.30, 8); g.rotateX(Math.PI / 2 + .12); g.translate(0, r * .30, l - .008); g.rotateY(a); A.add(g, bone, 3, { color: () => [.030, .025, .018] }); } };
  const fore = [[-.9, .135], [-.42, .175], [0, .19], [.42, .175], [.85, .14]], hind = [[-.55, .20], [-.16, .25], [.22, .255], [.62, .21]];
  for (const [i, o] of [[0, 0], [1, 0], [2, 1], [3, 1]]) { yield; const b = LEGS + i * 3, [ra, rb, a, c, toes, r] = o ? [[.145, .150, .118, .080], [.084, .082, .062, .044], HIND[0], HIND[1], hind, .021] : [[.110, .115, .092, .064], [.066, .068, .052, .038], FORE[0], FORE[1], fore, .019]; A.add(limb(a, ra, .92, 12), b, 2, { color: hide }); A.add(limb(c, rb, .92, 11), b + 1, 2, { color: hide }); A.add(limb(o ? .13 : .10, o ? [.046, .052, .050, .034] : [.040, .046, .044, .030], .62, 12), b + 2, 2.2, { color: hide }); for (const g of foot(toes, r, o ? 1 : .3, .9)) A.add(g, b + 2, 2.2, { color: hide }); claw(toes, r, b + 2); }
  yield; const out = A.done(); out.scale(K, K, K); return out;
}
const FORE = [.29, .27], HIND = [.36, .33]; // upper and lower leg
const skin = (dry, blink, gore) => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, envMapIntensity: .9 }), { tag: 'croc', ...PASS, uniforms: { uDry: dry, uBlink: blink, uGore: gore },
  fragmentHead: PASS.fragmentHead + /* glsl */`
uniform float uDry, uGore; float cHide;
uniform float uBlink;
// One tiling: q in cells, how far centres wander, how square they are, and after how many rows it closes on itself.
float cTile(vec2 q, float wander, float square, float around, float brick, inout float seed) { vec2 i = floor(q); float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 n = i + vec2(x, y); float row = around > 0. ? mod(n.y, around) : n.y, h = aHash(vec3(n.x, row, 3.)); vec2 c = n + .5 + vec2(brick * (mod(row, 2.) - .5), 0.) + wander * (vec2(h, fract(h * 57.3)) - .5) - q; float d = mix(length(c), max(abs(c.x), abs(c.y)), square); if (d < a) { b = a; a = d; seed = h; } else if (d < b) b = d; }
  return smoothstep(-.02, .42, b - a); }
// Small and round on the flanks, square on the belly, blocks along the tail, cracked hide drawn over the bone of the head.
float cScales(vec3 p, out float seed) { seed = .5; float s2 = .5;
  if (vKind.x > 2.1) return cTile(vec2(p.z, p.x) * vec2(44., 40.), .3, .5, 0., .5, seed);
  if (vKind.x > 1.5) return cTile(vec2(p.z * 24., atan(p.y, p.x) / 6.28318 * 14.), .45, .35, 14., .5, seed);
  float low = smoothstep(.10, -.04, p.y), head = smoothstep(1.10 + .10 * low, 1.30 + .24 * low, p.z + .07 * (aNoise(p * 16.) - .5)), belly = smoothstep(-.13, -.21, p.y) * (1. - head), tail = smoothstep(-.80, -1.0, p.z) * (1. - belly), side = 1. - max(belly, tail), h = 0.; vec3 w = p + .045 * (vec3(aNoise(p * 9.), aNoise(p * 9. + 7.), aNoise(p * 9. + 19.)) - .5);
  if (head < 1.) { if (side > 0.) { h += side * cTile(vec2(w.z * 21., atan(w.x, w.y) * 7.6), .42, .1, 0., .5, s2); seed = s2; } if (belly > 0.) { h += belly * cTile(vec2(p.z, p.x) * 14., .08, .8, 0., .5, s2); seed = mix(seed, s2, belly); } if (tail > 0.) { h += tail * cTile(vec2(p.z * 11., p.y * 15.), .06, .85, 0., 0., s2); seed = mix(seed, s2, tail); } }
  if (head > 0.) { vec3 q = p * vec3(1., 1., .62) + .03 * aNoise(p * 14.); float c1 = abs(aNoise(q * 21.) - .5), c2 = abs(aNoise(q * 43. + 5.) - .5), c3 = abs(aNoise(q * 88. + 11.) - .5), jaw = smoothstep(-.07, -.13, p.y); float k = .30 * smoothstep(0., .08, c1) + .36 * mix(.8, smoothstep(0., .12, c2), aFine(80.)) + .34 * mix(.8, smoothstep(0., .16, c3), aFine(170.)); h = mix(h, k, head); seed = mix(seed, .30 + .5 * aNoise(p * 12.) , head); }
  return h; }`,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), slit = length(e.xy * vec2(3.6, .92)), vein = aNoise(vec3(atan(e.y, e.x) * 8., iris * 7., 4.)); vec3 gold = mix(vec3(.30, .19, .025), vec3(.10, .10, .014), vein) * (.6 + .6 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .50, slit)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .005), smoothstep(.80, .92, iris) + step(e.z, 0.)); float skinned = smoothstep(uBlink * 2.3 - 1.15, uBlink * 2.3 - 1.28, e.x) * step(.01, uBlink); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .15, .10) * (.8 + .4 * vein), skinned * .86); roughnessFactor = .05; cHide = 0.; }
    else if (vKind.x > 5.5) { float grain = aNoise(vRest * 150.), wet = aNoise(vRest * 24.); cHide = grain * .5 + wet * .5; diffuseColor.rgb *= .80 + .24 * grain + .18 * wet; float thread = smoothstep(.05, .0, abs(aNoise(vRest * vec3(34., 20., 13.)) - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, .52, .48), thread * .22); roughnessFactor = .24 + .22 * wet; }
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${K}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15 * K).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,
  normal: /* glsl */`if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }` });

let kit, work; const V = () => new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
// How deep each joint rides below or above the line of the back while it floats: nostrils and eyes just clear.
const FLOAT = [.27, .235, .12, 0, -.02, ...Array.from({ length: TAIL }, (_, i) => -.03 - .022 * i)];
const BOT = Z.map((z, i) => i ? -at(BODY, Math.min(z, 1.1), {}).b : .13), LIFT = [1.25, 1.2, 1.05, 1, .92, .62, .36, .18, .07, 0, 0, 0, 0, 0];

export const SHAKE = 14.5; // how fast it worries what it holds: something that heavy cannot be quick
export class Crocodile {
  // It takes about a second to model, so it is done a few milliseconds at a time while nothing else needs them; true once finished.
  static warm(fine, ms) { if (kit) return true; work ||= build(fine); const end = performance.now() + ms; let q; do q = work.next(); while (!q.done && performance.now() < end); if (q.done) Crocodile.finish(q.value); return q.done; }
  static prepare(fine) { Crocodile.warm(fine, 1e9); }
  static finish(g) { kit = { g, spare: [] }; work = null; }
  // Each has a hide of its own (one can be wet and bloody while another bakes dry), kept for the next run.
  static hide() { const dry = { value: 0 }, blink = { value: 0 }, gore = { value: 0 }; return kit.spare.pop() || { dry, blink, gore, m: skin(dry, blink, gore) }; }
  constructor(scene, terrain, fine, size = 1) {
    this.scene = scene; this.terrain = terrain; Crocodile.prepare(fine); const own = this.own = Crocodile.hide(); this.dry = own.dry; this.blink = own.blink; this.gore = own.gore; this.size = size; this.K = K * size; this.big = BIG * size; this.lid = 3;
    this.group = new THREE.Group(); this.bones = Array.from({ length: BONES }, () => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; this.group.add(b); return b; }); const m = this.mesh = new THREE.SkinnedMesh(kit.g, own.m); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.group.add(m);
    const back = Array.from({ length: BONES }, (_, i) => i < J - 1 ? new THREE.Matrix4().makeTranslation(0, 0, -Z[i + 1] * K) : new THREE.Matrix4()); back[JAW].makeTranslation(-HINGE[0] * K, -HINGE[1] * K, -HINGE[2] * K); this.skeleton = new THREE.Skeleton(this.bones, back); m.bind(this.skeleton, new THREE.Matrix4()); this.group.visible = false; scene.add(this.group);
    this.box = BOXES; this.p = Z.map(V); this.level = new Float32Array(J).fill(-9); this.tail = new Float32Array(TAIL); this.yaws = new Float32Array(J); this.lift = new Float32Array(J);
    this.c = new Float32Array(J * 3); this.y = new Float32Array(J); this.r = Float32Array.from(Z, (z, i) => this.K * (i ? lerp(at(BODY, Math.min(z, 1.1), {}).w, .30, .15) : .10)); this.rings = J - 1; this.w = Float32Array.from(Z, (z, i) => this.K * (i ? i < 2 ? .27 : at(BODY, Math.min(z, 1.1), {}).w + .02 : .15)); this.h = Float32Array.from(Z, (z, i) => { const o = at(BODY, Math.min(z, 1.1), {}); return this.K * (i ? i < 2 ? .19 : (o.t - o.b) / 2 + .02 : .09); }); this.grip = null; this.press = { x: 0, y: 0, z: 0 }; // what the water and the python feel of it
    this.legs = [[1, 0], [-1, 0], [1, 1], [-1, 1]].map(([side, hind], i) => ({ i, side, hind, z: (hind ? -.62 : .56) * this.K, out: (hind ? .60 : .58) * this.K, at: V(), from: V(), to: V(), foot: V(), q: 1, off: [0, .5, .56, .06][i], len: (hind ? HIND : FORE).map((l) => l * this.K) })); this.u = Array.from({ length: 8 }, V); this.m = new THREE.Matrix4();
    this.place(0, 0, 0);
  }
  dispose() { this.scene.remove(this.group); this.skeleton.dispose(); this.gore.value = 0; kit.spare.push(this.own); }
  place(x, z, yaw, level = -9) {
    this.x = x; this.z = z; this.yaw = yaw; this.speed = this.turn = this.look = this.nod = this.gape = this.stand = this.cycle = this.wave = this.flex = this.roll = this.swim = this.thrash = 0; this.tail.fill(yaw); this.level.fill(level); this.goal = level; this.t = Math.random() * 9; this.shake = this.twist = 0; this.fresh = true; this.dry.value = level > -9 ? 0 : 1;
    this.move(1e-4); for (const l of this.legs) { this.home(l, l.at, 0); l.q = 1; } this.fresh = false; this.move(1e-4);
  }
  get head() { return this.p[0]; }
  // The place between the jaws, `far` ahead of their hinge, where a body lies when they shut on it.
  maw(far, out) { far /= this.size; const a = this.wide / 2, c = Math.cos(a), s = Math.sin(a), up = .035 * K; return out.set(0, HINGE[1] * K - s * far + c * up, (HINGE[2] - Z[1]) * K + c * far + s * up).applyMatrix4(this.bones[0].matrix); }
  // How wide the jaws stand apart round a body `r` thick lying `far` ahead of their hinge.
  round(r, far) { return 2 * Math.asin(Math.min(.8, (r + .012 * this.K) / far)) / YAWN; }
  // The inside of the mouth over a point on the ground plan: how far in front of the hinge, and where tongue and palate stand there.
  mouth(x, z, out) {
    const h = this.hinge, c = Math.cos(this.yaws[0]), s = Math.sin(this.yaws[0]), f = ((x - h.x) * c + (z - h.z) * s) - Math.max(0, this.speed) * .02, q = Math.abs((z - h.z) * c - (x - h.x) * s), S = this.K, e = Math.cos(this.slope), t = f / (e * S); if (t < 0 || t > 1.4) return null; const w = at(LOWER0, Math.min(t + HINGE[2], 2.1), out).w; if (q > w * S) return null;
    out.far = f; out.past = Math.max(0, t - .98) * e * S; out.floor = h.y + (f - out.past) * Math.tan(this.slope) + .05 * S * e; out.roof = h.y + f * Math.tan(Math.min(1.3, this.slope + this.wide)) + .02 * S; return out;
  }
  // Both jaws as they stand, the neck and the front of the trunk, each as a tapering bar.
  solid() {
    const L = this.bars ||= Array.from({ length: 5 }, () => ({})), h = this.hinge, S = this.K, x = Math.cos(this.yaws[0]), z = Math.sin(this.yaws[0]), p = this.p;
    [[0, -.055, .27, .17, .10, .06], [this.wide, .10, .27, .17, .15, .08]].forEach(([a, up, wa, wb, ha, hb], i) => { const e = this.slope + a, c = Math.cos(e), s = Math.sin(e), o = L[i]; o.jaw = true; o.ax = h.x - x * s * up * S; o.az = h.z - z * s * up * S; o.ay = h.y + c * up * S; o.bx = o.ax + x * c * S; o.bz = o.az + z * c * S; o.by = o.ay + s * S * 1; o.wa = wa * S; o.wb = wb * S; o.ha = ha * S; o.hb = hb * S; });
    for (let j = 1; j < 4; j++) { const o = L[j + 1], a = p[j], b = p[j + 1]; o.ax = a.x; o.ay = a.y; o.az = a.z; o.bx = b.x; o.by = b.y; o.bz = b.z; o.wa = this.w[j]; o.wb = this.w[j + 1]; o.ha = this.h[j]; o.hb = this.h[j + 1]; }
    return L;
  }
  // With its belly on the ground it is part of the ground: how high its back, neck, tail and legs stand at a point, or -99 beside it.
  get grounded() { return this.swim < .5; }
  crown(x, z) {
    const p = this.p, B = this.bounds(); if (x < B[0] || x > B[1] || z < B[2] || z > B[3]) return -99; let top = -99, a, b, ex, ez, f, d, w;
    for (let i = 1; i < J - 1; i++) { a = p[i]; b = p[i + 1]; w = Math.max(this.w[i], this.w[i + 1]); if (x < Math.min(a.x, b.x) - w || x > Math.max(a.x, b.x) + w || z < Math.min(a.z, b.z) - w || z > Math.max(a.z, b.z) + w) continue; ex = b.x - a.x; ez = b.z - a.z; f = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-6)); d = Math.hypot(x - a.x - ex * f, z - a.z - ez * f); w = lerp(this.w[i], this.w[i + 1], f); if (d < w) top = Math.max(top, lerp(a.y, b.y, f) + lerp(this.h[i], this.h[i + 1], f) * Math.sqrt(1 - (d / w) ** 2)); }
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw); w = .17 * this.K; for (const l of this.legs) { ex = l.foot.x; ez = l.foot.z; if (Math.abs(x - ex) + Math.abs(z - ez) > 1.6 * this.K) continue; const hx = this.x + c * l.z + s * l.side * .3 * this.K, hz = this.z + s * l.z - c * l.side * .3 * this.K; ex -= hx; ez -= hz; f = clamp(((x - hx) * ex + (z - hz) * ez) / (ex * ex + ez * ez + 1e-6)); d = Math.hypot(x - hx - ex * f, z - hz - ez * f); if (d < w) top = Math.max(top, lerp(p[l.hind ? 4 : 3].y, l.foot.y, f) + .13 * this.K * Math.sqrt(1 - (d / w) ** 2)); }
    return top;
  }
  // The square of ground it covers, worked out once for each place it has been in.
  bounds() { const B = this.box4 ||= [0, 0, 0, 0], p = this.p, key = p[0].x + p[4].z * 3 + p[J - 1].x * 7; if (key !== this.boxAt) { this.boxAt = key; B[0] = B[2] = 1e9; B[1] = B[3] = -1e9; const add = (x, z, w) => { B[0] = Math.min(B[0], x - w); B[1] = Math.max(B[1], x + w); B[2] = Math.min(B[2], z - w); B[3] = Math.max(B[3], z + w); }; p.forEach((o, i) => add(o.x, o.z, this.w[Math.min(i, this.w.length - 1)])); for (const l of this.legs) add(l.foot.x, l.foot.z, .17 * this.K); } return B; }
  // How high its middle lies at the nearest part of the spine: what is above this goes over it, what is below goes under.
  axis(x, z) { let d = 1e9, y = -99; for (const o of this.p) { const e = (o.x - x) ** 2 + (o.z - z) ** 2; if (e < d) { d = e; y = o.y; } } return y; }
  // Carried bodily by whatever its jaws hold on to.
  carry(x, y, z, dt) { this.x += x; this.z += z; const k = Math.min(1, dt * 4); for (let i = 0; i < J; i++) { const o = this.p[i]; o.x += x; o.y += y; o.z += z; this.level[i] += y * k; this.c[i * 3] = o.x; this.c[i * 3 + 1] = this.y[i] = o.y; this.c[i * 3 + 2] = o.z; } for (const b of this.bones) { const e = b.matrix.elements; e[12] += x; e[13] += y; e[14] += z; } this.hinge.x += x; this.hinge.y += y; this.hinge.z += z; if (this.swim > .9) for (const l of this.legs) { l.at.x += x; l.at.z += z; } }
  // The ground under the hide at a joint: its middle and both sides, and how far it leans.
  floor(x, z, yaw, w) { const T = this.terrain, s = Math.sin(yaw), c = Math.cos(yaw), a = T.height(x - s * w, z + c * w), b = T.height(x + s * w, z - c * w), m = T.height(x, z); this.leaning = (b - a) / (2 * w); return Math.max(m, (a + b) / 2); }
  home(l, out, ahead) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), z = l.z + ahead; out.set(this.x + c * z - s * l.out * -l.side, 0, this.z + s * z + c * l.out * -l.side); out.y = this.terrain.height(out.x, out.z) + .045 * this.K; return out; }
  // speed, turn, stand (0 on its belly, 1 the high walk), goal (depth its back line seeks in water), look, nod and gape are set by whoever is steering.
  move(dt) {
    this.t += dt; const p = this.p, t = this.t, go = Math.abs(this.speed); this.yaw = wrap(this.yaw + this.turn * dt); this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt;
    // The bend travels: shoulders lead, the hips answer, the tail follows the line they took.
    const wet = this.swim, step = Math.sin(this.cycle * TAU) * smooth(.05, .5, go) * (1 - wet); this.flex = damp(this.flex, clamp(this.turn * .20, -.24, .24), 5, dt); this.wave += dt * (1.5 + go * (wet > .5 ? 2.3 : 0)) * wet;
    const Y = this.yaws, push = wet * (.045 + .13 * smooth(.2, 2.5, go) + .05 * this.thrash); Y[3] = this.yaw - this.flex * .6 - step * .11; Y[2] = this.yaw + this.flex * .6 + step * .11; const shake = this.shake * Math.sin(t * SHAKE) * .46; Y[1] = Y[2] + this.look * .45 - step * .10 + shake * .4 - push * .35 * Math.sin(this.wave); Y[0] = Y[1] + this.look * .55 - step * .06 + shake * .6;
    let lead = Y[3]; for (let i = 0; i < TAIL; i++) { const rate = go / (.275 * this.K) * .8 + 1.5 + wet * 1.2; this.tail[i] += wrap(lead - this.tail[i]) * (1 - Math.exp(-rate * dt)); this.tail[i] = wrap(lead + clamp(wrap(this.tail[i] - lead), -.42, .42)); lead = this.tail[i]; }
    const sweep = (i) => push * (i + 1) * .42 * Math.sin(this.wave - i * .52) + step * .05 * (i + 1) * Math.cos(i * .5) + .012 * i * Math.sin(t * .5 - i * .4) * (1 - wet); for (let i = 0; i < TAIL; i++) Y[4 + i] = this.tail[i] + sweep(i);
    // Heights: water carries it until the bed or the bank is nearer than the depth it wants. Depth passes back along the body.
    { const q = this.quick || .7; this.level[0] += clamp((this.goal - this.level[0]) * 2.2, -q, q) * dt; } for (let i = 1; i < J; i++) { const rate = 1.6 + go / (.3 * this.K); this.level[i] = lerp(this.level[i], this.level[i - 1], 1 - Math.exp(-rate * dt)); }
    const top = this.goal > WATER - .75 * this.big ? 1 : 0; this.rise = damp(this.rise ?? top, top, 2.5, dt); let roll = 0, held = 0; this.sway = damp(this.sway || 0, this.stand, 4, dt);
    const sit = (i, yaw) => { const o = p[i], w = (i < 5 ? .26 : .10) * this.K, g = this.floor(o.x, o.z, yaw, w), base = g + (BOT[i] - (i > 1 && i < 6 ? .022 : 0) + LIFT[i] * .20 * this.sway + (i ? 0 : .03 + .10 * this.nod)) * this.K; if (i === 2 || i === 3 || i === 4) roll += clamp(this.leaning, -.5, .5) / 3; const f = this.level[i] + FLOAT[i] * this.K * this.rise + .012 * Math.sin(t * 1.15 + i * .35) * wet, d = base - f, soft = .10 * this.big; if (i === 3) held = f - base; o.y = d > soft ? base : d < -soft ? f : f + (d + soft) ** 2 / (4 * soft); return o; };
    const x0 = this.x, z0 = this.z; p[3].set(x0, 0, z0); sit(3, this.yaw); for (let i = 2; i >= 0; i--) { const L = (Z[i] - Z[i + 1]) * this.K, a = Y[i]; p[i].set(p[i + 1].x + Math.cos(a) * L, 0, p[i + 1].z + Math.sin(a) * L); sit(i, a); const h = p[i].y - p[i + 1].y, l = Math.sqrt(Math.max(L * L * .3, L * L - h * h)); p[i].x = p[i + 1].x + Math.cos(a) * l; p[i].z = p[i + 1].z + Math.sin(a) * l; }
    for (let i = 4; i < J; i++) { const L = (Z[i - 1] - Z[i]) * this.K, a = Y[i - 1]; p[i].set(p[i - 1].x - Math.cos(a) * L, 0, p[i - 1].z - Math.sin(a) * L); sit(i, a); const h = p[i].y - p[i - 1].y, l = Math.sqrt(Math.max(L * L * .3, L * L - h * h)); p[i].x = p[i - 1].x - Math.cos(a) * l; p[i].z = p[i - 1].z - Math.sin(a) * l; }
    // No joint may dip between its neighbours by more than a spine allows.
    for (let k = 0; k < 3; k++) for (let i = 1; i < J - 1; i++) { const m = (p[i - 1].y + p[i + 1].y) / 2, e = (i < 5 ? .035 : .06) * this.big; if (p[i].y < m - e) p[i].y = m - e; else if (p[i].y > m + e) { const d = (p[i].y - m - e) * .5; p[i - 1].y += d; p[i + 1].y += d; } }
    this.swim = damp(this.swim, smooth(.03 * this.big, .30 * this.big, held), 5, dt); this.held = held; if (this.fresh) this.swim = held > .2 ? 1 : 0; this.roll = damp(this.roll, clamp(roll, -.35, .35) * (1 - this.swim), 6, dt); this.dry.value = damp(this.dry.value, p[3].y > WATER + .15 ? 1 : 0, p[3].y > WATER + .15 ? .05 : 3, dt);
    // The third eyelid sweeps back across the eye now and then, and guards it in a bite.
    this.lid -= dt; if (this.lid < -.42) this.lid = 3 + Math.random() * 6; this.blink.value = this.shake > .1 ? 1 : this.lid < 0 ? Math.sin(-this.lid / .42 * Math.PI) : 0;
    this.lay(dt);
  }
  frame(b, from, to, up) { const [, , , , , X, Yy, Zz] = this.u; Zz.subVectors(to, from).normalize(); X.crossVectors(up, Zz); if (X.lengthSq() < 1e-6) X.set(1, 0, 0); X.normalize(); Yy.crossVectors(Zz, X); const k = this.size; return b.makeBasis(X.multiplyScalar(k), Yy.multiplyScalar(k), Zz.multiplyScalar(k)); }
  lay(dt) {
    const p = this.p, up = this.u[4]; for (let i = 0; i < J - 1; i++) { const a = -this.yaws[i], s = this.roll * (i === 2 || i === 3 ? 1 : i === 1 || i === 4 ? .6 : i > 4 ? Math.max(0, .5 - (i - 4) * .12) : .15) + this.twist * [1, .8, .4, .12][Math.min(3, i)] * (i < 4 ? 1 : 0); up.set(Math.sin(a) * s * -1, 1, Math.cos(a) * s * -1).normalize(); this.frame(this.bones[i].matrix, p[i + 1], p[i], up).setPosition(p[i + 1]); }
    // The head lifts as the jaws part.
    // With the ground close under its chin it is all upper jaw that moves: the lower one stops where it touches.
    const m = this.m, H = this.bones[0].matrix, S = this.K, G = this.hinge ||= V(), a0 = this.yaws[0], rise = Math.asin(clamp((p[0].y - p[1].y) / ((Z[0] - Z[1]) * S), -1, 1)); this.wide = this.gape * YAWN; let lift = this.gape * .30; G.set(0, HINGE[1] * K, (HINGE[2] - Z[1]) * K).applyMatrix4(H);
    { const d = .84 * S, x = G.x + Math.cos(a0) * d, z = G.z + Math.sin(a0) * d, need = Math.asin(clamp((this.terrain.groundHeight(x, z) + .02 + .085 * S - G.y) / d, -.6, .6)) - rise + this.wide; lift = clamp(need, lift, this.wide + .30); }
    H.multiply(m.makeRotationX(-lift)); G.set(0, HINGE[1] * K, (HINGE[2] - Z[1]) * K).applyMatrix4(H); this.slope = rise + lift - this.wide; this.bones[JAW].matrix.copy(H).multiply(m.makeTranslation(0, HINGE[1] * K, (HINGE[2] - Z[1]) * K)).multiply(m.makeRotationX(this.wide - OPEN));
    this.walk(dt); const air = 1 + .014 * Math.sin(this.t * 1.15); for (const i of [2, 3]) this.bones[i].matrix.scale(up.set(air, 1 + (air - 1) * .6, 1)); // breath
    for (let i = 0; i < J; i++) { this.c[i * 3] = p[i].x; this.c[i * 3 + 1] = this.y[i] = p[i].y; this.c[i * 3 + 2] = p[i].z; }
  }
  // Feet stay exactly where they are set down until the gait lifts them; in the water they fold back along the body.
  walk(dt) {
    const T = this.terrain, DUTY = .64, STRIDE = .80 * this.K, dir = this.speed < 0 ? -1 : 1, move = Math.abs(this.speed) + Math.abs(this.turn) * .55, was = this.cycle, wet = this.swim; this.cycle += move * dt / STRIDE; const [h, knee, a, pole, up] = this.u, fx = Math.cos(this.yaw), fz = Math.sin(this.yaw); let busy = this.legs.reduce((n, l) => n + (l.q < 1), 0);
    for (const l of this.legs) {
      const f0 = (was + l.off) % 1, f1 = (this.cycle + l.off) % 1; this.home(l, l.to, dir * Math.min(1, Math.abs(this.speed) / .25) * STRIDE * DUTY * .46); const far = Math.hypot(l.at.x - l.to.x, l.at.z - l.to.z);
      if (wet > .9) { this.home(l, l.at, 0); l.q = 1; } else if (l.q >= 1 && ((f0 < DUTY && f1 >= DUTY && far > .05) || far > STRIDE * .95 || (move < .05 && far > .16 * this.K && !busy))) { l.q = 0; l.from.copy(l.at); busy++; }
      if (l.q < 1) { l.q = Math.min(1, l.q + Math.max(move * dt / STRIDE / (1 - DUTY), dt * 2)); const q = smooth(0, 1, l.q); l.at.lerpVectors(l.from, l.to, q); l.at.y = Math.max(lerp(l.from.y, l.to.y, q) + Math.sin(l.q * Math.PI) * .13 * this.K, T.height(l.at.x, l.at.z) + .045 * this.K); if (l.q === 1) l.at.copy(l.to); }
      const bone = this.bones[l.hind ? 3 : 2].matrix, base = Z[l.hind ? 4 : 3] * K, s = l.side; h.set(s * (l.hind ? .255 : .31) * K, -.09 * K, (l.hind ? -.60 : .54) * K - base).applyMatrix4(bone);
      const paddle = Math.sin(this.wave * .8 + l.i * 1.9) * .05 * K; a.set(s * (l.hind ? .42 : .50) * K, (-.22 + (l.hind ? .02 : 0)) * K + paddle, (l.hind ? -1.10 : .10) * K - base).applyMatrix4(bone); const w = smooth(.05, .95, wet); a.lerpVectors(l.at, a, w); const g = T.height(a.x, a.z) + .045 * this.K; if (a.y < g) a.y = g; l.foot.copy(a);
      pole.set(-fz * -s * 1 + fx * (l.hind ? .75 : -.8), (.08 + .5 * this.sway) * (1 - w) + .1, fx * -s * 1 + fz * (l.hind ? .75 : -.8)); this.reach(LEGS + l.i * 3, h, a, l.len[0], l.len[1], pole, knee);
      const turnout = s * (l.hind ? .42 : .30), dx = Math.cos(this.yaw - turnout), dz = Math.sin(this.yaw - turnout), e = .18 * this.K; up.set(a.x + dx * e, 0, a.z + dz * e); up.y = lerp(T.height(up.x, up.z) + .03 * this.K, a.y, l.q < 1 ? .3 : 0) - (l.q < 1 ? Math.sin(l.q * Math.PI) * .07 : 0); if (w > 0) { pole.subVectors(a, knee).normalize().multiplyScalar(e).add(a); up.lerp(pole, w); }
      this.frame(this.bones[LEGS + l.i * 3 + 2].matrix, a, up, UP).setPosition(a);
    }
  }
  reach(i, from, to, a, b, pole, knee) {
    const T = this.v0 ||= V(), S = this.v1 ||= V(); T.subVectors(to, from); let d = T.length(); const max = (a + b) * .998; if (d > max) { to.copy(from).addScaledVector(T, max / d); d = max; } T.normalize(); const q = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1); S.copy(pole).addScaledVector(T, -pole.dot(T)).normalize(); knee.copy(from).addScaledVector(T, a * q).addScaledVector(S, a * Math.sqrt(1 - q * q));
    this.frame(this.bones[i].matrix, from, knee, UP).setPosition(from); this.frame(this.bones[i + 1].matrix, knee, to, UP).setPosition(knee);
  }
}
