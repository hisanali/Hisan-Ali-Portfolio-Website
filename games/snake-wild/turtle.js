import * as THREE from 'three';
import { Assembly, PASS, blend, blob, both, capsule, define, eyeball, sculpt } from './animals.js';
import { Creature, bag, bump, mix3, shape, spike, stepOf } from './wildlife.js';
import { jungle } from './shading.js';
import { TAU, clamp, lerp, noise, smooth } from './util.js';

/* ---------- Turtles: one of the ponds, and a giant that walks the forest floor. ---------- */
// Bones: 0 shell, 1 and 2 neck, 3 head, 4 jaw, then for each leg (5, 8, 11, 14: front right, front left, hind right, hind left) upper, lower, foot, 17 and 18 the tail, 19 and 20 the eyelids.
const BONES = 21, MID = .068, NECK = .136;
const KINDS = {
  turtle: { a: .160, f: .200, b: .222, y: .062, h: .100, p: 2.1, knob: .0026, lip: .012, saw: .007, U: .054, F: .050, eye: .0080 },
  giant: { a: .172, f: .196, b: .218, y: .074, h: .140, p: 2.3, knob: .0170, lip: .022, saw: .005, U: .064, F: .058, eye: .0072, big: true }
};
const SHORT = .82, EYE = (K) => K.big ? [.0226, .0108, NECK + .043 * SHORT] : [.0205, .0095, NECK + .050]; // the giant's face is short and blunt
const X = new THREE.Vector3(), FLOOR = .022; // the underside of the lower shell

// The plates: five down the middle, four to a side, and twenty-four small ones round the rim. Gives the distance to the nearest seam.
function plate(x, y, z, K) {
  const far = Math.hypot(x / K.a, z / (z > 0 ? K.f : K.b)), q = Math.atan2(far, clamp((y - K.y) / K.h)) * .63662, k = q / Math.max(.02, far); x = Math.abs(x) * k; z *= k; if (q > .84) { const n = Math.atan2(x, z) / Math.PI * 12, w = n - Math.floor(n); return Math.min(Math.min(w, 1 - w) * .036, (q - .84) * .16); }
  let a = 9, b = 9; for (let i = 0; i < 9; i++) { const mid = i < 5, d = Math.hypot((x - (mid ? 0 : .106)) * (mid ? 1 : .88), z - (mid ? .164 - i * .083 : .116 - (i - 5) * .083)); if (d < a) { b = a; a = d; } else b = Math.min(b, d); } return Math.min((b - a) * .5, (.84 - q) * .16);
}
function carapace(K) {
  const B = K.big, neck = blob([0, K.y - .012, K.f + .008], [B ? .068 : .056, B ? .038 : .032, .060]), holes = both((s) => [blob([s * K.a * .80, K.y - .022, .118], [B ? .060 : .052, B ? .033 : .034, B ? .056 : .052]), blob([s * K.a * .78, K.y - .022, -.132], [B ? .060 : .052, B ? .033 : .034, B ? .058 : .056]), ...(B ? [blob([s * .096, K.y - .020, .176], [.044, .036, .046])] : [])]).flat(), vent = blob([0, K.y - .020, -K.b], [.036, .026, .05]);
  const pocket = (x, y, z) => { let d = Math.min(neck(x, y, z), vent(x, y, z)); for (const h of holes) d = B ? blend(d, h(x, y, z), .026) : Math.min(d, h(x, y, z)); return B ? d + 4 * Math.max(0, .042 - y) : d; };
  const top = (x, z, q) => K.y + K.h * Math.sqrt(Math.max(0, 1 - q ** K.p));
  const sdf = (x, y, z) => {
    const q = Math.hypot(x / K.a, z / (z > 0 ? K.f : K.b)), s = plate(x, y, z, K), swell = K.knob * (B ? .45 * smooth(0, .013, s) + .55 * smooth(0, .046, s) : smooth(0, .012, s)) - K.knob * .5; let d = Math.max((q - 1) * .15, (y - top(x, z, q) - swell) * .72, K.y - .012 - y);
    // The rim: a ledge of small plates, sawn at the edge and turned up a little over the neck and the hind legs.
    const n = Math.atan2(Math.abs(x), z) / Math.PI * 12, saw = K.saw * (.35 + .65 * smooth(.35, 1, Math.abs(z) / .2)) * Math.abs(Math.sin(n * Math.PI)) ** .6, rise = K.lip * (smooth(.09, .2, z) + .8 * smooth(-.10, -.21, z)), edge = Math.abs(y - (K.y - .004 - .016 * smooth(.9, 1.06, q) + rise * smooth(.88, 1.04, q))) - .0085 * lerp(1, .55, smooth(.92, 1.07, q)); if (q > .74) d = blend(d, Math.max(edge, (q - 1.035 - saw / .15) * .15), .010);
    // The lower shell is flat and narrower, held to the upper one by a bridge on each side.
    const under = Math.max(Math.abs(y - FLOOR - .010 - .05 * Math.max(0, Math.hypot(x * .8, z) - .10)) - .008, Math.hypot(Math.max(0, Math.abs(x) - .064), Math.max(0, Math.abs(z) - (B ? .094 : .110))) - .048), bridge = Math.max(Math.abs(z) - .066, Math.abs(Math.abs(x) - .112) - .034 + (K.y - y) * -.35, FLOOR + .004 - y, y - K.y); d = blend(d, Math.min(under, blend(under, bridge, .014)), .008);
    return Math.max(d, -pocket(x, y, z)) + noise(x * 46, z * 46 + y * 30) * (K.big ? .0011 : .0006);
  };
  const paint = (x, y, z) => { const rim = smooth(.001, .013, pocket(x, y, z)); if (rim < 1) { const c = shade(x, y, z), d = B ? [.036, .027, .019] : [.017, .015, .009]; return mix3(d, c, rim); } return shade(x, y, z); };
  const shade = (x, y, z) => { if (y < K.y - .022) { const m = noise(x * 24, z * 20); return K.big ? mix3([.20, .145, .085], [.09, .062, .036], smooth(-.1, .5, m)) : mix3([.50, .36, .13], [.055, .036, .016], smooth(.0, .35, m)); } return K.big ? mix3([.125, .092, .058], [.190, .150, .100], .5 + .5 * noise(x * 26, z * 26 + y * 9)) : mix3([.044, .040, .018], [.070, .057, .022], .5 + .5 * noise(x * 28, z * 28)); };
  return sculpt(sdf, paint, [-K.a * 1.2, .008, -K.b * 1.18], [K.a * 1.2, K.y + K.h + .02, K.f * 1.2], B ? .0080 : .0092);
}
// Neck, head and lower jaw in one skin, stretched out along +z.
function headAndNeck(K) {
  const N = NECK, B = K.big, base = blob([0, 0, .004], [.044, .036, .040]), tube = (x, y, z) => { const t = clamp(z / N), r = lerp(B ? .0335 : .0315, B ? .0225 : .0245, smooth(0, .75, t)) + .003 * smooth(.8, 1, t), sag = .004 * Math.sin(t * 3) * smooth(0, -.02, y), a = Math.atan2(x, y); const fold = (B ? .0027 : .0012) * Math.sin(z * (B ? 150 : 185) + Math.sin(a * 2 + z * 30) * 1.3 + noise(a * 1.7, z * 34) * 2.2) * smooth(N + .006, N - .03, z); return Math.max(Math.hypot(x, y * 1.05) - r - sag - fold, -z - .02, z - N - .02); };
  const skull = blob([0, .004, N + .030], [B ? .0325 : .0300, B ? .0295 : .0250, .042]), snout = blob([0, B ? .001 : .003, N + .060], [B ? .0230 : .0200, B ? .0235 : .0175, .026]), cheeks = both((s) => blob([s * .0185, -.006, N + .020], [.0150, .0165, .026])), brows = both((s) => blob([s * .0165, .0165, N + .047], [.0090, .0065, .018])), beak = blob([0, -.004, N + .080], [B ? .0160 : .0100, B ? .0175 : .0095, .0085], .3);
  const E = B ? [.0226, .0108, N + .043] : EYE(K), ear = [.0270, -.001, N + .010], line = (z) => -.0085 + .0042 * smooth(N + .036, N + .06, z) - .0030 * smooth(N + .068, N + .086, z);
  const sdf = (x, y, z) => {
    if (B && z > N) z = N + (z - N) / SHORT; const ax = Math.abs(x); let d = blend(base(x, y, z), tube(x, y, z), .016); d = blend(d, skull(x, y, z), .014); d = blend(d, snout(x, y, z), .013); d = blend(d, beak(x, y, z), .006); for (const c of cheeks) d = blend(d, c(x, y, z), .010); for (const c of brows) d = blend(d, c(x, y, z), .008);
    // The eye sits in a deep ring of lids; the drum of the ear is a smooth round patch.
    const e = Math.hypot(ax - E[0], y - E[1], z - E[2]); d = blend(d, e - K.eye * 1.02, .004); d = Math.max(d, B ? -(Math.hypot(ax - E[0] - K.eye * .80, y - E[1] - K.eye * .13, (z - E[2]) * SHORT - K.eye * .40) - K.eye * 1.16) : -(Math.hypot((ax - E[0] - K.eye * 1.05) * .9, (y - E[1]) * 1.25, z - E[2] - K.eye * .30) - K.eye * .92)); d += .0011 * bump(Math.hypot(y - ear[1], z - ear[2]), .0080, .0022) * smooth(.012, .02, ax);
    // Nostrils, and the cut of the mouth.
    d = Math.max(d, -(Math.hypot(ax - .0042, y - .0075, z - N - .0855) - .0021)); const m = Math.max(Math.abs(y - line(z)) - (B ? .0021 * smooth(N + .040, N + .058, z) : lerp(.0016, .0028, smooth(N + .042, N + .070, z))), N + .043 - z, ax - (B ? .045 : .0245)); return Math.max(d, -m) + noise(x * 90, z * 80 + y * 90) * (B ? .0007 : .0003);
  };
  const paint = (x, y, z) => {
    if (B && z > N) z = N + (z - N) / SHORT; const ax = Math.abs(x), n = noise(x * 60, z * 50 + y * 50), my = line(z), mouth = Math.abs(y - my); if (Math.hypot(ax - .0042, y - .0075, z - N - .0855) < .0034) return [.008, .006, .004]; if (z > N + .032 && mouth < .0034 && ax < (B ? lerp(.0235, .0050, smooth(N + .044, N + .082, z)) : lerp(.0165, .0050, smooth(N + .040, N + .082, z)) - .003)) return mix3([.050, .018, .015], [.17, .062, .052], smooth(N + .050, N + .064, z)); if (Math.hypot(ax - E[0], y - E[1], z - E[2]) < K.eye * 1.12) return [.022, .017, .011];
    let c = B ? mix3([.070, .055, .040], [.112, .088, .062], .5 + .5 * n) : mix3([.034, .040, .018], [.060, .064, .028], .5 + .5 * n); c = mix3(c, B ? [.135, .106, .072] : [.30, .27, .11], smooth(-.004, -.024, y) * (B ? .55 : .8)); const horn = smooth(N + .050, N + .068, z + Math.max(0, .010 - mouth) * .8) * smooth(.016, .006, mouth); c = mix3(c, B ? [.038, .028, .019] : [.21, .185, .075], horn * .85); return mix3(c, [.02, .015, .01], bump(y, my, B ? .0026 : .0016) * smooth(N + .020, N + .030, z) * .85);
  };
  const far = (z) => B && z > N ? N + (z - N) / SHORT : z, weigh = (x, y, z) => far(z) > N + .031 && y < line(far(z)) ? [4, 3, smooth(N + .062, N + .043, far(z))] : z > N - .024 ? [2, 3, smooth(N - .024, N + .014, z)] : z > MID - .034 ? [1, 2, smooth(MID - .034, MID + .034, z)] : [0, 1, smooth(-.030, .006, z) * .999 + .001];
  return [sculpt(sdf, paint, [-.054, -.046, -.040], [.054, .044, N + .098], B ? .0029 : .0038), weigh, EYE(K)];
}
// The skin round an eye: two heavy, creased lids that leave an almond open between them and run out into the cheek.
function lids(K, E, s) {
  const out = bag(), R = K.eye, A = new THREE.Vector3(s * Math.sin(1.10) * Math.cos(.14), Math.sin(.14), Math.cos(1.10) * Math.cos(.14)), U = new THREE.Vector3(0, 1, 0).addScaledVector(A, -A.y).normalize(), S = new THREE.Vector3().crossVectors(U, A), n = 40, m = 9;
  for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) {
    const a = i / n * TAU, c = Math.cos(a), u = Math.sin(a), open = 1 / Math.hypot(c / .98, u / (u > 0 ? .56 : .66)), v = j / m, th = lerp(open, 1.95, v ** 1.25), fold = .055 * Math.sin(v * 15 + .6 * Math.sin(a * 3)) * smooth(.12, .3, v) * smooth(1, .5, v), r = R * (1.045 + .145 * smooth(0, .16, v) + fold + (u > 0 ? .10 * bump(v, .3, .2) * u : 0));
    const p = new THREE.Vector3().addScaledVector(A, Math.cos(th) * r).addScaledVector(S, Math.sin(th) * c * r).addScaledVector(U, Math.sin(th) * u * r); out.p.push(E[0] * s + p.x, E[1] + p.y, E[2] + p.z);
    if (j < m) { const k = (i + 1) % n, q = [j * n + i, j * n + k, (j + 1) * n + i, (j + 1) * n + k]; s > 0 ? out.ix.push(q[0], q[2], q[1], q[1], q[2], q[3]) : out.ix.push(q[0], q[1], q[2], q[1], q[3], q[2]); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out.p, 3)); g.setIndex(out.ix); g.computeVertexNormals(); const N = g.attributes.normal, P = g.attributes.position; let way = 0; for (let i = 0; i < P.count; i++) way += (P.getX(i) - E[0] * s) * N.getX(i) + (P.getY(i) - E[1]) * N.getY(i) + (P.getZ(i) - E[2]) * N.getZ(i); if (way < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); }
  const col = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const rim = Math.floor(i / n) < 2, c = K.big ? (rim ? [.030, .022, .016] : [.080, .063, .045]) : (rim ? [.014, .014, .007] : [.046, .050, .022]); col.set(c, i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
}
// A leg stretched out along +z with the top of the foot toward +y. The pond turtle's ends in a webbed paddle, the giant's in a blunt pillar with nails.
function leg(K, hind) {
  const L = K.U + K.F, B = K.big, r = B ? (t) => lerp(.0450, .0390, smooth(0, .60, t)) + .0050 * smooth(.66, 1, t) : (t) => lerp(.0330, .0175, smooth(0, .85, t)) + .0035 * bump(t, .46, .16), flat = B ? 1 : .80, root = blob([0, 0, -.004], [B ? .056 : .044, B ? .042 : .036, B ? .042 : .044]), n = B ? 5 : hind ? 4 : 5, toes = [], out = bag(), plates = [];
  if (B) for (let i = 0; i < n; i++) { const a = lerp(-1.05, 1.05, i / (n - 1)); spike(out, [Math.sin(a) * .0370, Math.cos(a) * .0370, L + .0010], [Math.sin(a) * .0500, Math.cos(a) * .0520, L + .0105], .0112, 8, .58); }
  else for (let i = 0; i < n; i++) { const a = lerp(-.66, .66, i / (n - 1)), l = (hind ? .046 : .037) * (1 - .22 * Math.abs(a) ** 1.5), x = Math.sin(a), z = Math.cos(a); toes.push(capsule([x * .008, .001, L + .002], [x * l, -.002, L + z * l], .0062, .0040)); spike(out, [x * l * .96, .000, L + z * l * .96], [x * (l + .017), -.0055, L + z * (l + .017)], .0030, 5, .8); }
  if (B && !hind) for (let i = 0; i < 22; i++) { const row = i % 6, col = Math.floor(i / 6), t = .34 + row * .105, a = (col - 1.5 + (row % 2) * .5) * .56; plates.push([Math.sin(a), Math.cos(a), t * L, .0078 * (1 - .25 * Math.abs(a))]); }
  const web = blob([0, -.001, L + .018], [hind ? .034 : .027, .0042, hind ? .032 : .026]);
  const sdf = (x, y, z) => {
    const t = clamp(z / L), a = Math.atan2(x, y); let d = Math.hypot(x, y / flat) - r(t) - (B ? .0016 : .0009) * Math.sin(z * 210 + Math.sin(a * 2) * 1.6 + noise(a * 2, z * 40) * 2.4) * smooth(.98, .7, t); d = Math.max(d * (B ? 1 : .86), -z - .03, B ? z - L - .0135 : z - L - .006); d = blend(d, root(x, y, z), .014);
    if (B) for (const p of plates) { const u = p[0] * r(p[2] / L), v = p[1] * r(p[2] / L), q = Math.hypot(x - u, y - v, (z - p[2]) * .8 - .002); if (q < .02) d = blend(d, q - p[3], .0022); } else { for (const g of toes) d = blend(d, g(x, y, z), .0055); d = blend(d, web(x, y, z), .006); } return d + noise(x * 80, z * 70 + y * 80) * .0005;
  };
  const paint = (x, y, z) => { const n = noise(x * 55, z * 50 + y * 50); if (B) return mix3(mix3([.060, .047, .034], [.102, .079, .055], .5 + .5 * n), [.044, .031, .020], smooth(L * .8, L + .01, z) * .6); return mix3(mix3([.032, .038, .018], [.060, .062, .028], .5 + .5 * n), [.27, .24, .10], smooth(-.002, -.016, y) * .7); };
  return [sculpt(sdf, paint, [B ? -.070 : -.060, B ? -.066 : -.042, -.062], [B ? .070 : .060, B ? .068 : .042, L + (B ? .02 : .058)], B ? .0064 : .0056), shape(out.p, out.n, out.ix)];
}
function build(kind) {
  const K = KINDS[kind], A = new Assembly(), B = K.big; A.add(carapace(K), 0, 4);
  // What is inside the shell and shows at its openings: loose, wrinkled skin.
  const middle = blob([0, K.y - .014, -.004], B ? [K.a * .84, .040, .165] : [K.a * .86, .040, .176]), folds = B ? both((s) => [blob([s * .070, K.y - .019, .112], [.056, .034, .050]), blob([s * .072, K.y - .019, -.128], [.056, .034, .050])]).flat() : [], inner = (x, y, z) => { let d = middle(x, y, z); for (const f of folds) d = blend(d, f(x, y, z), .020); return d; }; A.add(sculpt((x, y, z) => Math.max(inner(x, y, z), FLOOR + .008 - y) + (B ? .0020 * Math.sin(y * 260 + noise(x * 22, z * 22) * 5) : .0022 * Math.sin(Math.atan2(x, z) * 60 + noise(x * 40, z * 40) * 3)), (x, y, z) => B ? [.040, .031, .022] : [.020, .021, .010], [-K.a, .02, -.20], [K.a, K.y + .04, .20], B ? .0090 : .0125), 0, B ? 2.3 : 2);
  const [head, weigh, E] = headAndNeck(K); A.add(head, 3, 6, { weigh });
  both((s) => { A.add(eyeball(K.eye, E, s, 1.10, .14), 3, 1); A.add(lids(K, E, s), 3, 5); const lid = new THREE.SphereGeometry(K.eye * 1.05, 14, 10), c = new Float32Array(lid.attributes.position.count * 3).fill(0).map((_, i) => (B ? [.080, .063, .045] : [.050, .054, .024])[i % 3]); lid.setAttribute('color', new THREE.BufferAttribute(c, 3)); A.add(lid, s > 0 ? 19 : 20, 5); });
  for (let i = 0; i < 4; i++) { const [g, nails] = leg(K, i > 1), at = 5 + i * 3; A.add(g, at, 2, { weigh: (x, y, z) => z < K.U * .45 ? B ? [at, at, 1] : [0, at, smooth(-.036, .004, z)] : z < K.U + K.F * .55 ? [at, at + 1, smooth(K.U * .55, K.U + K.F * .5, z)] : [at + 1, at + 2, smooth(K.U + K.F * .55, K.U + K.F * .98, z)] }); A.add(nails, at + 2, 3, { color: () => B ? [.060, .046, .031] : [.040, .031, .020] }); }
  const T = B ? .062 : .095, R = B ? .0200 : .0150, tail = sculpt((x, y, z) => { const t = clamp(z / T); return Math.max(Math.hypot(x, y) - lerp(R, .0016, t ** .8) - .0009 * Math.sin(z * 330) * (1 - t), -z - .012, z - T) * .9; }, (x, y) => B ? [.070, .055, .040] : mix3([.045, .050, .022], [.24, .21, .09], smooth(0, -.012, y)), [-R - .006, -R - .006, -.018], [R + .006, R + .006, T + .006], .0050); A.add(tail, 17, 2, { weigh: (x, y, z) => [17, 18, smooth(T * .25, T * .65, z)] }); return A.done();
}

export const dryness = { value: 1 };
const skin = (kind, dry) => { const K = KINDS[kind], B = K.big ? 1 : 0, n = (v) => v.toFixed(4); return jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), { tag: kind, ...PASS, vertexHead: PASS.vertexHead + ' varying float vHigh;', vertex: PASS.vertex + ' vHigh = (modelMatrix * vec4(position, 1.)).y;', uniforms: { uDry: dry }, fragmentHead: PASS.fragmentHead + /* glsl */`
uniform float uDry; varying float vHigh; float tHide, tWorn;
vec2 tOff; float tNoise(vec3 p) { p = mat3(.60, .64, -.48, -.80, .48, -.36, .0, .60, .80) * p; return aNoise(p) * .62 + aNoise(p.zxy * 2.1 + 5.) * .38; }
float tTile(vec2 q, float wander, float square, float around, float brick, inout float seed) { vec2 i = floor(q); float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 n = i + vec2(x, y); float row = around > 0. ? mod(n.y, around) : n.y, h = aHash(vec3(n.x, row, 3.)); vec2 c = n + .5 + vec2(brick * (mod(row, 2.) - .5), 0.) + wander * (vec2(h, fract(h * 57.3)) - .5) - q; float d = mix(length(c), max(abs(c.x), abs(c.y)), square); if (d < a) { b = a; a = d; seed = h; } else if (d < b) b = d; }
  return smoothstep(-.02, .42, b - a); }
// Hide. Horny scales that thicken toward the hand, fine grain where the skin has to stretch, and creases that cross it. Gives the relief; 'seed' is the shade of a scale and 'gap' how deep in a crease a point lies.
float tCrease(vec3 p, float ring) { float a = ring * 6.28318, w = p.z * ${B ? '58.' : '70.'} + .9 * (aNoise(vec3(sin(a) * 1.6, cos(a) * 1.6, p.z * 26.)) - .5) + .25 * aNoise(vec3(sin(a) * 6., cos(a) * 6., p.z * 90.)), k = floor(w), v = abs(fract(w) - .5), deep = smoothstep(.30, .62, aNoise(vec3(sin(a) * 1.9 + k * 3.7, cos(a) * 1.9, k * 5.1))); return smoothstep(.085, .0, v) * deep; }
// Plates of the face, laid out in space so that they run over the nose without a pole.
float tPlates(vec3 q, inout float seed) { vec3 i = floor(q), f = q - i; float a = 9., b = 9.; for (int z = -1; z < 2; z++) for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec3 n = vec3(x, y, z), k = i + n; float h = aHash(k + 11.); vec3 d = n + .5 + .8 * (vec3(h, fract(h * 57.3), fract(h * 113.7)) - .5) - f; float l = length(d); if (l < a) { b = a; a = l; seed = h; } else if (l < b) b = l; } return smoothstep(-.02, .42, b - a); }
float tScales(vec3 p, out float seed, out float gap) { float ring = atan(p.x, p.y) / 6.28318, s1 = .5, s2 = .5, face = vKind.x > 5.5 ? smoothstep(${n(NECK - .012)}, ${n(NECK + .022)}, p.z) : 0., neck = vKind.x > 5.5 ? 1. - face : 0., limb = vKind.x > 5.5 ? 0. : 1.; vec3 q = p + .0022 * (vec3(aNoise(p * 130.), aNoise(p * 130. + 7.), aNoise(p * 130. + 3.)) - .5);
  float grain = tTile(vec2(q.z * ${B ? '330.' : '360.'}, ring * ${B ? '62.' : '64.'}), .7, .1, ${B ? '62.' : '64.'}, .5, s2), arm = limb * smoothstep(${B ? '.030, .075' : '.040, .080'}, p.z + .010 * (aNoise(p * 60.) - .5)), big = max(face, arm), large = grain;
  if (face > 0.) { large = tPlates(q * ${B ? 'mix(150., 185., smoothstep(.012, -.012, p.y))' : '165.'}, s1); float horn = smoothstep(${n(B ? NECK + .054 * SHORT : NECK + .056)}, ${n(B ? NECK + .070 * SHORT : NECK + .074)}, p.z + .003 * aNoise(p * 160.)) * smoothstep(.012, .002, p.y); large = mix(large, .72 + .16 * aNoise(p * vec3(380., 90., 380.)), horn); s1 = mix(s1, .5, horn); }
  else if (big > 0.) large = tTile(vec2(q.z * ${B ? '112.' : '170.'}, ring * ${B ? '20.' : '26.'}), .72, .12, ${B ? '20.' : '26.'}, .5, s1);
  float k = smoothstep(.35, .65, big); seed = mix(s2, s1, k); float lines = tCrease(p, ring) * (1. - .7 * k) * smoothstep(.0, .02, p.z), body = mix(.25 + .75 * grain, large * (.90 + .10 * grain), k); gap = max(lines, (1. - smoothstep(.0, .34, body)) * mix(.45, .75, k)); return body * (1. - .75 * lines); }
float plate(vec3 v, out vec2 home) {
  vec2 p = vec2(abs(v.x), v.z); float a = 9., b = 9., far = length(vec2(p.x / ${n(K.a)}, p.y / (p.y > 0. ? ${n(K.f)} : ${n(K.b)}))), q = atan(far, clamp((v.y - ${n(K.y)}) / ${n(K.h)}, 0., 1.)) * .63662; home = vec2(0.); p *= q / max(.02, far);
  if (q > .84) { float n = atan(p.x, p.y) / 3.14159 * 12.; home = vec2(floor(n), 9.); tOff = vec2(fract(n) - .5, q - 1.); return min(min(fract(n), 1. - fract(n)) * .036, (q - .84) * .16); }
  for (int i = 0; i < 9; i++) { vec2 c = i < 5 ? vec2(0., .164 - float(i) * .083) : vec2(.106, .116 - float(i - 5) * .083); float d = length((p - c) * vec2(i < 5 ? 1. : .88, 1.)); if (d < a) { b = a; a = d; home = c; } else b = min(b, d); }
  tOff = p - home; return min((b - a) * .5, (.84 - q) * .16); }
float tTop(float red) { return smoothstep(${n(K.y - .020)}, ${n(K.y - .012)}, vRest.y) * smoothstep(.020, .036, red); }
// Every year leaves a ring on a plate, none quite the same width as the last.
float tRing(float s) { float w = s + .0030 * (aNoise(vRest * 46.) - .5) + .0012 * (aNoise(vRest * 130.) - .5); ${B ? 'float f = fract(w * 250. + .30 * sin(w * 420.)); return smoothstep(0., .22, f) * smoothstep(1., .55, f) * (.55 + .45 * aNoise(vRest * 75.));' : 'return .5 + .5 * sin(w * 1900. + 1.8 * sin(w * 260.));'} }`,
  rough: /* glsl */`
    tHide = 1.; tWorn = 0.; float fine = aFine(190.);
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy), vein = aNoise(vec3(atan(e.y, e.x) * 9., r * 8., 2.)); vec3 iris = ${B ? 'mix(vec3(.030, .016, .008), vec3(.075, .040, .016), vein)' : 'mix(vec3(.34, .31, .05), vec3(.13, .15, .03), vein)'}; diffuseColor.rgb = mix(vec3(.003), iris, smoothstep(.33, .39, r)); ${B ? '' : 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.015), smoothstep(.13, .07, abs(e.y)) * step(r, .74));'} diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.020, .016, .010), max(smoothstep(.70, .80, r), step(e.z, 0.))); roughnessFactor = .03; }
    else if (vKind.x > 3.5 && vKind.x < 4.5) {
      vec2 home; float s = plate(vRest, home), top = tTop(vColor.r), ring = tRing(s), own = aNoise(vec3(home * 90., 3.)), blot = tNoise(vRest * 21.), grit = tNoise(vRest * 170.); vec3 c = diffuseColor.rgb;
      ${B ? `// Horn: amber where a plate first grew, darkening ring by ring to nearly black at its margin, with dark rays running out from the middle; scuffed on the crown, earth in the furrows.
      float rim = step(8., home.y), t = s * mix(1., 2.1, rim) + .009 * (tNoise(vRest * 34.) - .5), edge = smoothstep(.040, .008, s), pits = smoothstep(.66, .88, aNoise(vRest * 620.)), scar = smoothstep(.94, 1., 1. - abs(2. * aNoise(vec3(vRest.x * 26. + vRest.z * 60., vRest.y * 30., vRest.z * 9. - vRest.x * 40.)) - 1.)) * smoothstep(.45, .65, tNoise(vRest * 19. + 11.)), crack = smoothstep(.96, 1., 1. - abs(2. * aNoise(vec3(vRest.x * 70. - vRest.z * 20., vRest.y * 14., vRest.z * 60.)) - 1.)) * smoothstep(.58, .72, aNoise(vRest * 17. + 2.)) * edge; tWorn = pits * .5 + crack + scar * .12;
      float turn = atan(tOff.y, tOff.x), ray = smoothstep(.46, .72, aNoise(vec3(cos(turn) * 4.2 + home.x * 60., sin(turn) * 4.2 + home.y * 60., 2.)) * .8 + .2 * aNoise(vec3(cos(turn) * 13., sin(turn) * 13., home.y * 40.)));
      vec3 amber = mix(vec3(.175, .098, .038), vec3(.275, .172, .076), tNoise(vRest * 26. + 3.)) * (.70 + .60 * own), dark = vec3(.034, .023, .014); c = mix(dark, amber, smoothstep(.006, .034, t) * (1. - .70 * ray * smoothstep(.046, .020, t)));
      c *= mix(1., mix(.70, 1.12, ring), top * (1. - .75 * rim) * smoothstep(.044, .030, s) * aFine(130.)); c = mix(c, vec3(.165, .122, .078), smoothstep(.52, .80, blot) * smoothstep(.020, .040, s) * .35 * top); c = mix(c, vec3(.21, .160, .105), scar * .10 * top); c *= 1. - .55 * crack * top - .30 * pits * top * aFine(260.);
      c = mix(c, vec3(.040, .028, .017) * (.7 + .6 * grit), smoothstep(.0085, .0010, s) * .85 * top); c *= mix(1., mix(.30, 1., smoothstep(.0002, .0022, s)), top); c = mix(c, vec3(.058, .040, .024), smoothstep(.52, .74, tNoise(vRest * 24. + 8.)) * .45 * top);
      float mossy = smoothstep(.62, .78, tNoise(vRest * 13.) * .56 + tNoise(vRest * 47.) * .30 + grit * .10 + .16 * smoothstep(.010, .001, s) - .02) * smoothstep(.10, .19, vRest.y) * top; c = mix(c, mix(vec3(.022, .034, .010), vec3(.060, .078, .024), grit), mossy * .7);
      c = mix(c, vec3(.062, .042, .025) * (.7 + .6 * grit), smoothstep(.090, .040, vRest.y + .02 * (blot - .5)) * .7); c *= mix(.42, 1., max(smoothstep(${n(K.y - .030)}, ${n(K.y + .012)}, vRest.y), smoothstep(.050, .038, vRest.y) * .75)); tHide = 1. - mossy; roughnessFactor = mix(mix(.66, .40, smoothstep(.010, .036, s)), .96, mossy) + .14 * grit;`
    : `// Dark horn with thin broken lines of yellow, a dull green film of algae, and dust dried on while it lies in the sun.
      float bar = home.y > 8. ? smoothstep(.0052, .0030, abs(s - .009)) : smoothstep(.30, .12, abs(fract((home.x > .05 ? vRest.z - home.y : length(vec2(vRest.x, vRest.z - home.y))) * 30. + .9 * (tNoise(vRest * 34.) - .5)) - .5)) * step(.004, s); c *= .75 + .5 * own; c = mix(c, vec3(.29, .225, .045), bar * (.08 + .52 * smoothstep(.35, .7, tNoise(vRest * 40. + 7.))) * top); c *= mix(1., mix(.95, 1.03, ring), top * aFine(210.)); c *= mix(1., mix(.30, 1., smoothstep(.0002, .0020, s)), top);
      float film = smoothstep(.48, .72, blot * .7 + tNoise(vRest * 70.) * .3) * top; c = mix(c, vec3(.050, .072, .018) * (.7 + .6 * grit), film * .40); c = mix(c, vec3(.12, .100, .064), uDry * top * (.03 + .11 * smoothstep(.4, .7, tNoise(vRest * 17. + 9.)))); roughnessFactor = .36 + .12 * blot + .18 * film;`}
      c *= mix(1., .82 + .36 * grit, aFine(150.)); diffuseColor.rgb = c; }
    else if (vKind.x > 4.5 && vKind.x < 5.5) { diffuseColor.rgb *= .75 + .5 * aNoise(vRest * 500.); roughnessFactor = .6; }
    else if (vKind.x > 2.5 && vKind.x < 3.5) { diffuseColor.rgb *= .7 + .6 * aNoise(vRest * vec3(240., 240., 60.)); roughnessFactor = .42; }
${B ? `    else if (vKind.x > 2.2 && vKind.x < 2.5) { // loose skin where the limbs and the neck come out: small grains, drawn into deep folds
      float seed = 0., grain = tPlates(vRest * 210. + .5 * aNoise(vRest * 90.), seed), w = vRest.y * 105. + 2.6 * aNoise(vRest * vec3(24., 9., 24.)) + 1.2 * aNoise(vRest * 60.), fold = smoothstep(.0, .30, abs(fract(w) - .5)); tHide = (.35 + .65 * grain) * mix(.35, 1., fold); vec3 c = mix(vec3(.052, .041, .030), vec3(.092, .072, .051), tNoise(vRest * 30.)); c *= mix(1., mix(.50, 1.05 + .2 * seed, grain), fine); c *= mix(.42, 1., fold); diffuseColor.rgb = c; roughnessFactor = .72; }\n` : ''}    else { float seed, gap, flesh = vKind.x > 5.5 ? smoothstep(1.55, 2.1, vColor.r / max(.001, vColor.g)) : 0.; tHide = mix(tScales(vRest, seed, gap), .6, flesh); gap *= 1. - flesh; vec3 c = diffuseColor.rgb, raw = c * (.80 + .4 * aNoise(vRest * 240.)); ${B ? '' : `
      // Fine yellow pinstripes run along the neck and the limbs, and a rusty patch lies behind the eye.
      float a = atan(vRest.x, vRest.y) / 6.28318, legs = step(vKind.x, 5.5), w = a * mix(13., 7., legs) + .5 + (.30 + .9 * legs) * (aNoise(vRest * 24.) - .5) + smoothstep(.13, .20, vRest.z) * vRest.y * 26., k = floor(w), wide = .08 + .12 * fract(sin(k * 12.98) * 43.7), stripe = smoothstep(wide + .06, wide - .03, abs(fract(w) - .5)) * mix(1., .70 * smoothstep(.35, .6, aNoise(vec3(k * 7., 1., vRest.z * 38.))), legs) * smoothstep(-.02, .03, vRest.z); c = mix(c, vec3(.36, .31, .055), stripe * .78 * step(.030, c.r));
      if (vKind.x > 5.5) { float rust = smoothstep(1.08, .92, .25 * (tNoise(vRest * 160.) - .5) + length(vec2((vRest.z - .148) / .017, (vRest.y - .0078) / .0048))) * step(.014, abs(vRest.x)); c = mix(c, vec3(.17, .020, .008), rust * .86); }`}
      ${B ? `// Grey-brown and dusty: every scale worn pale on its crown, grime left in the creases, mud on the feet.
      float wear = smoothstep(.45, .95, tHide), patchy = tNoise(vRest * 34.); c *= .82 + .36 * patchy; c = mix(c, vec3(.150, .118, .082), wear * (.12 + .34 * seed)); c *= mix(1., vKind.x > 5.5 ? .56 : .42, gap * fine); c *= .90 + .20 * aNoise(vRest * 620.); if (vKind.x < 5.5) c = mix(c, vec3(.062, .041, .024) * (.8 + .4 * patchy), smoothstep(.45, .72, patchy + .35 * smoothstep(.07, .125, vRest.z) - .12) * smoothstep(.05, .115, vRest.z) * .75);`
      : 'c *= mix(1., mix(.62, .92 + .20 * seed, smoothstep(.0, .5, tHide)), fine); c *= .84 + .32 * aNoise(vRest * 95.);'}
      if (vKind.x > 5.5) c *= mix(1., .12, smoothstep(.0024, .0013, length(vec2(abs(vRest.x) - .0046, (vRest.y - .0078) * 1.3))) * smoothstep(${n(B ? NECK + .070 * SHORT : NECK + .074)}, ${n(B ? NECK + .076 * SHORT : NECK + .080)}, vRest.z));
      c *= mix(${B ? '.6' : '.34'}, 1., smoothstep(-.012, ${B ? '.060' : '.026'}, vRest.z)); diffuseColor.rgb = c; roughnessFactor = ${B ? '.80 - .22 * smoothstep(.4, .9, tHide)' : 'mix(.30, .50, uDry) - .10 * tHide'}; diffuseColor.rgb = mix(diffuseColor.rgb, raw, flesh); roughnessFactor = mix(roughnessFactor, .28, flesh); }
    float wet = clamp(1. - uDry + smoothstep(.12, .0, vHigh + .24), 0., 1.); if (vKind.x < .5 || vKind.x > 1.5) { diffuseColor.rgb *= 1. - .40 * wet; roughnessFactor = mix(roughnessFactor, .14, wet * .85); }`,
  normal: /* glsl */`
    if (vKind.x > 3.5 && vKind.x < 4.5) { vec2 home; float s = plate(vRest, home), top = tTop(vColor.r); normal = aBump(normal, (smoothstep(.0, ${B ? '.0050' : '.0024'}, s) * ${B ? '.0040' : '.0016'} * aFine(60.) + tRing(s) * ${B ? '.0016 * (1. - .8 * jDamp) * smoothstep(.042, .010, s)' : '.00008'} * aFine(170.)) * top ${B ? '- tWorn * .0009 * top * aFine(200.)' : ''} + aNoise(vRest * 210.) * ${B ? '(.0004 + .0022 * (1. - tHide))' : '.0002'} * aFine(160.)); }
    else if (vKind.x > 5.5 || (vKind.x > 1.5 && vKind.x < 2.5)) normal = aBump(normal, (tHide * ${B ? '.0021' : '.0007'} + aNoise(vRest * 420.) * .0003) * aFine(170.)); else if (vKind.x > 4.5 && vKind.x < 5.5) normal = aBump(normal, (aNoise(vRest * 420.) * .0004 + aNoise(vRest * vec3(160., 620., 160.)) * .0006) * aFine(260.));`,
  end: 'if (vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, ' + (B ? '.14' : '.3') + ');' }); };
define('turtle', () => ({ g: build('turtle'), m: skin('turtle', dryness), bones: BONES }));
define('giant', () => ({ g: build('giant'), m: skin('giant', { value: 1 }), bones: BONES }));

export class Turtle extends Creature {
  constructor(kind = 'turtle') { super(kind); this.K = KINDS[kind]; this.v = Array.from({ length: 6 }, () => new THREE.Vector3()); this.shut = 0; this.inv = new THREE.Matrix4(); this.nod = 0; }
  // Set a neck bone going from `p` by pitch and turn, `k` of its length; `back` is where it starts in the skin it was modelled in. Leaves `p` at its far end.
  bend(i, p, parent, pitch, yaw, k, back, length) { const m = this.bones[i].matrix; m.makeRotationFromEuler(this.e.set(-pitch, yaw, 0, 'YXZ')); this.t.extractRotation(parent); m.premultiply(this.t).setPosition(p); const e = m.elements; p.x += e[8] * length * k; p.y += e[9] * length * k; p.z += e[10] * length * k; m.multiply(this.t.makeScale(1, 1, k)).multiply(this.t.makeTranslation(0, 0, -back)); }
  // out: 0 drawn into the shell, 1 stretched; lift: neck down at -1, level at 0, up at 1; rise: 0 lying on its lower shell, 1 up on its legs; round: the curve of a log it lies on; feet: where the feet stand, if they are planted.
  pose({ out = 1, look = 0, lift = 0, stride = 0, walk = 0, swim = 0, rock = 0, splay = 0, rise = 1, round = 0, feet = null, gape = 0, shut = 0, wag = 0, tuck = 1 - out }) {
    const K = this.K, B = K.big, [shell] = this.f, [p, h, a, b, up, pole] = this.v, knee = this.j[0]; this.about(shell, this.none.makeTranslation(0, B ? lerp(-.020, .053, rise) : .004 * walk, 0), [0, .06, 0], 0, 0, rock + (B ? 0 : Math.sin(stride) * .05 * walk)); this.none.identity(); this.bones[0].matrix.copy(shell);
    // The neck folds back on itself as it is drawn in.
    const k = lerp(.40, 1, out), down = Math.max(0, -lift), high = Math.max(0, lift), one = lerp(0, .10 + high * .62 - down * .62, out), two = lerp(0, .05 + high * .50 - down * .72, out); p.set(0, K.y - .010, lerp(.052, .118, out)).applyMatrix4(shell); this.bend(1, p, shell, one, look * .35, k, 0, MID); this.bend(2, p, shell, two, look * .75, k, MID, NECK - MID); this.bend(3, p, shell, (one + two) * .10 - down * .62 + high * .04 + .02 - gape * -.10, look * 1.05, 1, NECK, 0);
    const skull = this.bones[3].matrix; this.about(this.bones[4].matrix, skull, [0, -.006, NECK + .030], gape * .66 - (B ? .165 : .105), 0, 0); for (const s of [1, -1]) this.bones[s > 0 ? 19 : 20].matrix.copy(skull).multiply(this.t.makeTranslation(s * EYE(K)[0], EYE(K)[1], EYE(K)[2])).multiply(this.t.makeScale(1, 1, 1).makeScale(lerp(.86, 1, shut), lerp(.86, 1, shut), lerp(.86, 1, shut)));
    for (let i = 0; i < 4; i++) {
      const s = i % 2 ? -1 : 1, front = i < 2, at = 5 + i * 3, z = front ? .108 : -.122; h.set(s * (B ? .074 : lerp(.076, .090, 1 - tuck)), K.y - (B ? .029 : .016), z * (B ? .94 : 1)).applyMatrix4(shell);
      if (B) {
        if (feet) a.copy(feet[i]); else a.set(s * .128, .016, z + (front ? .012 : -.012)); b.set(s * (front ? .064 : .098), .016, front ? .190 : -.180); a.lerp(b, tuck); up.set(0, 0, 1).lerp(X.set(0, 1, 0), tuck); pole.set(s * lerp(front ? .12 : .4, front ? .1 : .7, tuck), front ? lerp(.05, 1, tuck) : .15, front ? lerp(-1, .35, tuck) : lerp(.9, .6, tuck)); this.reach(at, h, a, K.U, K.F, pole, knee); this.lay(at, h, knee, up); up.set(0, 0, 1); this.lay(at + 1, knee, a, up); b.copy(a); b.y -= .05; b.x += s * .004; this.lay(at + 2, a, b, up);
      } else {
        const beat = stride + (i === 0 || i === 3 ? 0 : Math.PI), g = stepOf(beat, .050, .026), wave = Math.sin(beat), curve = (x) => round ? Math.sqrt(Math.max(.002, round * round - x * x)) - round + FLOOR + .010 : .014, x = s * lerp(.150, front ? .162 : .148, splay), zz = z + (front ? .050 + .014 * splay : -.046 - .026 * splay);
        a.set(x, lerp(.014, Math.max(curve(x), -.075), splay), zz + g[0] * walk); a.y += g[1] * walk; b.set(s * (.166 + (front ? .016 : .010) * wave), K.y - .010 + .042 * Math.cos(beat) * (front ? 1 : .55), z + (front ? .026 : -.070) + .064 * wave * (front ? 1 : .85)); a.lerp(b, swim).applyMatrix4(shell); b.set(s * .112, K.y - .024, z + (front ? .040 : -.040)).applyMatrix4(shell); a.lerp(b, tuck);
        pole.set(s * .5, 1, front ? -.7 : .8); this.reach(at, h, a, K.U, K.F, pole, knee); up.set(s * .25, 1, 0); this.lay(at, h, knee, up); this.lay(at + 1, knee, a, up); // the hand lies the way the ground goes, or trails the stroke
        const foot = lerp(front ? .85 : -.55, front ? .35 : -.9, splay * .8), fall = lerp(-.12, round ? -.05 - .85 * Math.abs(x) / round * .9 : -.1, splay); b.set(a.x + s * .055, a.y + .055 * fall - g[1] * walk * .6, a.z + .055 * foot); pole.set(a.x + s * .035, a.y - .012 * Math.cos(beat + .9), a.z + (front ? -.030 : -.055) * (.35 + .65 * Math.max(-.4, -wave))); b.lerp(pole, swim); this.lay(at + 2, a, b, up);
      }
      this.bones[at + 1].matrix.multiply(this.t.makeTranslation(0, 0, -K.U)); this.bones[at + 2].matrix.multiply(this.t.makeTranslation(0, 0, -K.U - K.F));
    }
    // The tail hangs to one side and curls when it is tucked away.
    const T = B ? .062 : .095; h.set(0, K.y - .020, -K.b * .84).applyMatrix4(shell); a.set(Math.sin(wag) * .02 + .012 + tuck * .05, K.y - .020 - T * .30, -K.b * .84 - T * .42).applyMatrix4(shell); this.lay(17, h, a); b.subVectors(a, h).normalize(); a.copy(h).addScaledVector(b, T * .45); b.set(a.x + Math.sin(wag - .8) * .02 + .014 + tuck * .05, a.y - T * .16, a.z - T * .5); this.lay(18, a, b); this.bones[18].matrix.multiply(this.t.makeTranslation(0, 0, -T * .45));
  }
}
