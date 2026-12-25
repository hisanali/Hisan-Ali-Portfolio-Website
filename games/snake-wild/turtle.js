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
  giant: { a: .172, f: .196, b: .218, y: .074, h: .136, p: 2.5, knob: .0100, lip: .020, saw: .013, U: .064, F: .058, eye: .0072, big: true }
};
const X = new THREE.Vector3(), FLOOR = .022; // the underside of the lower shell

// The plates: five down the middle, four to a side, and twenty-four small ones round the rim. Gives the distance to the nearest seam.
function plate(x, y, z, K) {
  const far = Math.hypot(x / K.a, z / (z > 0 ? K.f : K.b)), q = Math.atan2(far, clamp((y - K.y) / K.h)) * .63662, k = q / Math.max(.02, far); x = Math.abs(x) * k; z *= k; if (q > .84) { const n = Math.atan2(x, z) / Math.PI * 12, w = n - Math.floor(n); return Math.min(Math.min(w, 1 - w) * .036, (q - .84) * .16); }
  let a = 9, b = 9; for (let i = 0; i < 9; i++) { const mid = i < 5, d = Math.hypot((x - (mid ? 0 : .106)) * (mid ? 1 : .88), z - (mid ? .164 - i * .083 : .116 - (i - 5) * .083)); if (d < a) { b = a; a = d; } else b = Math.min(b, d); } return Math.min((b - a) * .5, (.84 - q) * .16);
}
function carapace(K) {
  const B = K.big, neck = blob([0, K.y - .012, K.f + .008], [B ? .068 : .056, B ? .038 : .032, .060]), holes = both((s) => [blob([s * K.a * .80, K.y - .022, .118], [.052, .034, .052]), blob([s * K.a * .78, K.y - .022, -.132], [.052, .034, .056]), ...(B ? [blob([s * .096, K.y - .020, .176], [.044, .036, .046])] : [])]).flat(), vent = blob([0, K.y - .020, -K.b], [.036, .026, .05]);
  const pocket = (x, y, z) => { let d = Math.min(neck(x, y, z), vent(x, y, z)); for (const h of holes) d = Math.min(d, h(x, y, z)); return d; };
  const top = (x, z, q) => K.y + K.h * Math.sqrt(Math.max(0, 1 - q ** K.p));
  const sdf = (x, y, z) => {
    const q = Math.hypot(x / K.a, z / (z > 0 ? K.f : K.b)), s = plate(x, y, z, K), swell = K.knob * smooth(0, K.big ? .032 : .012, s) - K.knob * .5; let d = Math.max((q - 1) * .15, (y - top(x, z, q) - swell) * .72, K.y - .012 - y);
    // The rim: a ledge of small plates, sawn at the edge and turned up a little over the neck and the hind legs.
    const n = Math.atan2(Math.abs(x), z) / Math.PI * 12, saw = K.saw * (.35 + .65 * smooth(.35, 1, Math.abs(z) / .2)) * Math.abs(Math.sin(n * Math.PI)) ** .6, rise = K.lip * (smooth(.09, .2, z) + .8 * smooth(-.10, -.21, z)), edge = Math.abs(y - (K.y - .004 - .016 * smooth(.9, 1.06, q) + rise * smooth(.88, 1.04, q))) - .0085 * lerp(1, .55, smooth(.92, 1.07, q)); if (q > .74) d = blend(d, Math.max(edge, (q - 1.035 - saw / .15) * .15), .010);
    // The lower shell is flat and narrower, held to the upper one by a bridge on each side.
    const under = Math.max(Math.abs(y - FLOOR - .010 - .05 * Math.max(0, Math.hypot(x * .8, z) - .10)) - .008, Math.hypot(Math.max(0, Math.abs(x) - .064), Math.max(0, Math.abs(z) - .110)) - .048), bridge = Math.max(Math.abs(z) - .066, Math.abs(Math.abs(x) - .112) - .034 + (K.y - y) * -.35, FLOOR + .004 - y, y - K.y); d = blend(d, Math.min(under, blend(under, bridge, .014)), .008);
    return Math.max(d, -pocket(x, y, z)) + noise(x * 46, z * 46 + y * 30) * (K.big ? .0011 : .0006);
  };
  const paint = (x, y, z) => { const rim = smooth(.001, .013, pocket(x, y, z)); if (rim < 1) { const c = shade(x, y, z), d = B ? [.036, .027, .019] : [.017, .015, .009]; return mix3(d, c, rim); } return shade(x, y, z); };
  const shade = (x, y, z) => { if (y < K.y - .022) { const m = noise(x * 24, z * 20); return K.big ? mix3([.20, .145, .085], [.09, .062, .036], smooth(-.1, .5, m)) : mix3([.50, .36, .13], [.055, .036, .016], smooth(.0, .35, m)); } return K.big ? mix3([.125, .092, .058], [.190, .150, .100], .5 + .5 * noise(x * 26, z * 26 + y * 9)) : mix3([.058, .050, .022], [.092, .072, .028], .5 + .5 * noise(x * 28, z * 28)); };
  return sculpt(sdf, paint, [-K.a * 1.2, .008, -K.b * 1.18], [K.a * 1.2, K.y + K.h + .02, K.f * 1.2], .0092);
}
// Neck, head and lower jaw in one skin, stretched out along +z.
function headAndNeck(K) {
  const N = NECK, B = K.big, base = blob([0, 0, .004], [.044, .036, .040]), tube = (x, y, z) => { const t = clamp(z / N), r = lerp(B ? .0345 : .0315, B ? .0255 : .0245, smooth(0, .75, t)) + .003 * smooth(.8, 1, t), sag = .004 * Math.sin(t * 3) * smooth(0, -.02, y), a = Math.atan2(x, y); const fold = (B ? .0021 : .0011) * Math.sin(z * 185 + Math.sin(a * 2 + z * 30) * 1.3 + noise(a * 1.7, z * 34) * 2.2) * smooth(N + .006, N - .03, z); return Math.max(Math.hypot(x, y * 1.05) - r - sag - fold, -z - .02, z - N - .02); };
  const skull = blob([0, .004, N + .030], [B ? .0315 : .0300, B ? .0265 : .0250, .042]), snout = blob([0, B ? .001 : .003, N + .060], [B ? .0225 : .0200, B ? .0205 : .0175, .026]), cheeks = both((s) => blob([s * .0185, -.006, N + .020], [.0150, .0165, .026])), brows = both((s) => blob([s * .0165, .0165, N + .047], [.0090, .0065, .018])), beak = blob([0, -.004, N + .080], [B ? .0125 : .0100, B ? .0120 : .0095, .0085], .3);
  const E = [.0205, .0095, N + .050], ear = [.0270, -.001, N + .010], line = (z) => -.0085 + .0042 * smooth(N + .036, N + .06, z) - .0030 * smooth(N + .068, N + .086, z);
  const sdf = (x, y, z) => {
    const ax = Math.abs(x); let d = blend(base(x, y, z), tube(x, y, z), .016); d = blend(d, skull(x, y, z), .014); d = blend(d, snout(x, y, z), .013); d = blend(d, beak(x, y, z), .006); for (const c of cheeks) d = blend(d, c(x, y, z), .010); for (const c of brows) d = blend(d, c(x, y, z), .008);
    // The eye sits in a deep ring of lids; the drum of the ear is a smooth round patch.
    const e = Math.hypot(ax - E[0], y - E[1], z - E[2]); d = blend(d, e - K.eye * 1.24, .004); d = Math.max(d, -(Math.hypot((ax - E[0] - K.eye * 1.05) * .9, (y - E[1]) * 1.25, z - E[2] - K.eye * .30) - K.eye * .92)); d += .0011 * bump(Math.hypot(y - ear[1], z - ear[2]), .0080, .0022) * smooth(.012, .02, ax);
    // Nostrils, and the cut of the mouth.
    d = Math.max(d, -(Math.hypot(ax - .0042, y - .0075, z - N - .0855) - .0021)); const m = Math.max(Math.abs(y - line(z)) - lerp(.0016, .0028, smooth(N + .042, N + .070, z)), N + .043 - z, ax - .0245); return Math.max(d, -m) + noise(x * 90, z * 80 + y * 90) * (B ? .0007 : .0003);
  };
  const paint = (x, y, z) => {
    const ax = Math.abs(x), n = noise(x * 60, z * 50 + y * 50), my = line(z), mouth = Math.abs(y - my); if (Math.hypot(ax - .0042, y - .0075, z - N - .0855) < .0034) return [.008, .006, .004]; if (z > N + .032 && mouth < .0034 && ax < lerp(.0165, .0050, smooth(N + .040, N + .082, z)) - .003) return [.24, .080, .066]; if (Math.hypot(ax - E[0], y - E[1], z - E[2]) < K.eye * 1.12) return [.022, .017, .011];
    let c = B ? mix3([.115, .094, .072], [.175, .145, .108], .5 + .5 * n) : mix3([.034, .040, .018], [.060, .064, .028], .5 + .5 * n); c = mix3(c, B ? [.21, .175, .125] : [.30, .27, .11], smooth(-.004, -.024, y) * (B ? .55 : .8)); const horn = smooth(N + .050, N + .068, z + Math.max(0, .010 - mouth) * .8) * smooth(.016, .006, mouth); c = mix3(c, B ? [.085, .062, .040] : [.21, .185, .075], horn * .85); return mix3(c, [.02, .015, .01], bump(y, my, .0016) * smooth(N + .020, N + .030, z) * .85);
  };
  const weigh = (x, y, z) => z > N + .031 && y < line(z) ? [4, 3, smooth(N + .052, N + .036, z)] : z > N - .024 ? [2, 3, smooth(N - .024, N + .014, z)] : z > MID - .034 ? [1, 2, smooth(MID - .034, MID + .034, z)] : [0, 1, smooth(-.030, .006, z) * .999 + .001];
  return [sculpt(sdf, paint, [-.054, -.046, -.040], [.054, .044, N + .098], B ? .0042 : .0044), weigh, E];
}
// A leg stretched out along +z with the top of the foot toward +y. The pond turtle's ends in a webbed paddle, the giant's in a blunt pillar with nails.
function leg(K, hind) {
  const L = K.U + K.F, B = K.big, r = B ? (t) => lerp(.0400, .0315, smooth(0, .55, t)) + .0065 * smooth(.62, 1, t) : (t) => lerp(.0330, .0175, smooth(0, .85, t)) + .0035 * bump(t, .46, .16), flat = B ? 1 : .80, root = blob([0, 0, -.004], [B ? .054 : .044, B ? .050 : .036, .044]), n = B ? 5 : hind ? 4 : 5, toes = [], out = bag(), plates = [];
  if (B) for (let i = 0; i < n; i++) { const a = lerp(-1.05, 1.05, i / (n - 1)); spike(out, [Math.sin(a) * .0300, Math.cos(a) * .0300, L + .0010], [Math.sin(a) * .0425, Math.cos(a) * .0440, L + .0135], .0092, 7, .62); }
  else for (let i = 0; i < n; i++) { const a = lerp(-.66, .66, i / (n - 1)), l = (hind ? .046 : .037) * (1 - .22 * Math.abs(a) ** 1.5), x = Math.sin(a), z = Math.cos(a); toes.push(capsule([x * .008, .001, L + .002], [x * l, -.002, L + z * l], .0062, .0040)); spike(out, [x * l * .96, .000, L + z * l * .96], [x * (l + .017), -.0055, L + z * (l + .017)], .0030, 5, .8); }
  if (B && !hind) for (let i = 0; i < 22; i++) { const row = i % 6, col = Math.floor(i / 6), t = .34 + row * .105, a = (col - 1.5 + (row % 2) * .5) * .56; plates.push([Math.sin(a), Math.cos(a), t * L, .0062 * (1 - .25 * Math.abs(a))]); }
  const web = blob([0, -.001, L + .018], [hind ? .034 : .027, .0042, hind ? .032 : .026]);
  const sdf = (x, y, z) => {
    const t = clamp(z / L), a = Math.atan2(x, y); let d = Math.hypot(x, y / flat) - r(t) - (B ? .0016 : .0009) * Math.sin(z * 210 + Math.sin(a * 2) * 1.6 + noise(a * 2, z * 40) * 2.4) * smooth(.98, .7, t); d = Math.max(d * (B ? 1 : .86), -z - .03, B ? z - L - .0135 : z - L - .006); d = blend(d, root(x, y, z), .014);
    if (B) for (const p of plates) { const u = p[0] * r(p[2] / L), v = p[1] * r(p[2] / L), q = Math.hypot(x - u, y - v, (z - p[2]) * .8 - .002); if (q < .02) d = blend(d, q - p[3], .0022); } else { for (const g of toes) d = blend(d, g(x, y, z), .0055); d = blend(d, web(x, y, z), .006); } return d + noise(x * 80, z * 70 + y * 80) * .0005;
  };
  const paint = (x, y, z) => { const n = noise(x * 55, z * 50 + y * 50); if (B) return mix3(mix3([.105, .084, .062], [.170, .138, .100], .5 + .5 * n), [.075, .054, .034], smooth(L * .8, L + .01, z) * .6); return mix3(mix3([.032, .038, .018], [.060, .062, .028], .5 + .5 * n), [.27, .24, .10], smooth(-.002, -.016, y) * .7); };
  return [sculpt(sdf, paint, [-.060, B ? -.058 : -.042, -.056], [.060, B ? .060 : .042, L + (B ? .02 : .058)], B ? .0064 : .0056), shape(out.p, out.n, out.ix)];
}
function build(kind) {
  const K = KINDS[kind], A = new Assembly(), B = K.big; A.add(carapace(K), 0, 4);
  // What is inside the shell and shows at its openings: loose, wrinkled skin.
  const inner = blob([0, K.y - .014, .000], [K.a * .93, .044, .190]); A.add(sculpt((x, y, z) => Math.max(inner(x, y, z), FLOOR + .008 - y) + .0022 * Math.sin(Math.atan2(x, z) * 60 + noise(x * 40, z * 40) * 3), (x, y, z) => B ? [.10, .078, .056] : [.040, .044, .021], [-K.a, .02, -.20], [K.a, K.y + .04, .20], .0125), 0, 2);
  const [head, weigh, E] = headAndNeck(K); A.add(head, 3, 6, { weigh });
  both((s) => { A.add(eyeball(K.eye, E, s, 1.10, .14), 3, 1); const lid = new THREE.SphereGeometry(K.eye * 1.05, 14, 10), c = new Float32Array(lid.attributes.position.count * 3).fill(0).map((_, i) => (B ? [.13, .105, .078] : [.050, .054, .024])[i % 3]); lid.setAttribute('color', new THREE.BufferAttribute(c, 3)); A.add(lid, s > 0 ? 19 : 20, 5); });
  for (let i = 0; i < 4; i++) { const [g, nails] = leg(K, i > 1), at = 5 + i * 3; A.add(g, at, 2, { weigh: (x, y, z) => z < K.U * .45 ? [0, at, smooth(-.036, .004, z)] : z < K.U + K.F * .55 ? [at, at + 1, smooth(K.U * .55, K.U + K.F * .5, z)] : [at + 1, at + 2, smooth(K.U + K.F * .55, K.U + K.F * .98, z)] }); A.add(nails, at + 2, 3, { color: () => B ? [.115, .090, .060] : [.060, .046, .028] }); }
  const T = B ? .062 : .095, R = B ? .0200 : .0150, tail = sculpt((x, y, z) => { const t = clamp(z / T); return Math.max(Math.hypot(x, y) - lerp(R, .0016, t ** .8) - .0009 * Math.sin(z * 330) * (1 - t), -z - .012, z - T) * .9; }, (x, y) => B ? [.13, .105, .078] : mix3([.045, .050, .022], [.24, .21, .09], smooth(0, -.012, y)), [-R - .006, -R - .006, -.018], [R + .006, R + .006, T + .006], .0050); A.add(tail, 17, 2, { weigh: (x, y, z) => [17, 18, smooth(T * .25, T * .65, z)] }); return A.done();
}

export const dryness = { value: 1 };
const skin = (kind, dry) => { const K = KINDS[kind], B = K.big ? 1 : 0, n = (v) => v.toFixed(4); return jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), { tag: kind, ...PASS, vertexHead: PASS.vertexHead + ' varying float vHigh;', vertex: PASS.vertex + ' vHigh = (modelMatrix * vec4(position, 1.)).y;', uniforms: { uDry: dry }, fragmentHead: PASS.fragmentHead + /* glsl */`
uniform float uDry; varying float vHigh; float tHide;
float tNoise(vec3 p) { p = mat3(.60, .64, -.48, -.80, .48, -.36, .0, .60, .80) * p; return aNoise(p) * .62 + aNoise(p.zxy * 2.1 + 5.) * .38; }
float tTile(vec2 q, float wander, float square, float around, float brick, inout float seed) { vec2 i = floor(q); float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 n = i + vec2(x, y); float row = around > 0. ? mod(n.y, around) : n.y, h = aHash(vec3(n.x, row, 3.)); vec2 c = n + .5 + vec2(brick * (mod(row, 2.) - .5), 0.) + wander * (vec2(h, fract(h * 57.3)) - .5) - q; float d = mix(length(c), max(abs(c.x), abs(c.y)), square); if (d < a) { b = a; a = d; seed = h; } else if (d < b) b = d; }
  return smoothstep(-.02, .42, b - a); }
// Pebbled scales in rows round the limbs; on the head they are larger, and fade out on the horn of the beak.
float tScales(vec3 p, out float seed) { seed = .5; float ring = atan(p.x, p.y) / 6.28318; if (vKind.x > 5.5 && p.z > ${n(NECK)}) { vec3 q = p + .004 * aNoise(p * 90.); float s = tTile(vec2(q.z * ${B ? '118.' : '170.'}, ring * ${B ? '15.' : '24.'}), .55, .15, ${B ? '15.' : '24.'}, .5, seed); return mix(s, .9, ${B ? 'smoothstep(.205, .222, p.z)' : '.78'}); } return tTile(vec2(p.z * ${B ? '135.' : '205.'}, ring * ${B ? '26.' : '34.'}), .5, .2, ${B ? '26.' : '34.'}, .5, seed); }
float plate(vec3 v, out vec2 home) {
  vec2 p = vec2(abs(v.x), v.z); float a = 9., b = 9., far = length(vec2(p.x / ${n(K.a)}, p.y / (p.y > 0. ? ${n(K.f)} : ${n(K.b)}))), q = atan(far, clamp((v.y - ${n(K.y)}) / ${n(K.h)}, 0., 1.)) * .63662; home = vec2(0.); p *= q / max(.02, far);
  if (q > .84) { float n = atan(p.x, p.y) / 3.14159 * 12.; home = vec2(floor(n), 9.); return min(min(fract(n), 1. - fract(n)) * .036, (q - .84) * .16); }
  for (int i = 0; i < 9; i++) { vec2 c = i < 5 ? vec2(0., .164 - float(i) * .083) : vec2(.106, .116 - float(i - 5) * .083); float d = length((p - c) * vec2(i < 5 ? 1. : .88, 1.)); if (d < a) { b = a; a = d; home = c; } else b = min(b, d); }
  return min((b - a) * .5, (.84 - q) * .16); }
float tTop(float red) { return smoothstep(${n(K.y - .020)}, ${n(K.y - .012)}, vRest.y) * smoothstep(.020, .036, red); }
// Every year leaves a ring on a plate, none quite the same width as the last.
float tRing(float s) { float w = s + .0030 * (aNoise(vRest * 46.) - .5) + .0012 * (aNoise(vRest * 130.) - .5); return .5 + .5 * sin(w * ${B ? '1750.' : '1900.'} + 1.8 * sin(w * 260.)); }`,
  rough: /* glsl */`
    tHide = 1.; float fine = aFine(190.);
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy), vein = aNoise(vec3(atan(e.y, e.x) * 9., r * 8., 2.)); vec3 iris = ${B ? 'mix(vec3(.030, .016, .008), vec3(.075, .040, .016), vein)' : 'mix(vec3(.34, .31, .05), vec3(.13, .15, .03), vein)'}; diffuseColor.rgb = mix(vec3(.003), iris, smoothstep(.33, .39, r)); ${B ? '' : 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.015), smoothstep(.13, .07, abs(e.y)) * step(r, .74));'} diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.020, .016, .010), max(smoothstep(.70, .80, r), step(e.z, 0.))); roughnessFactor = .03; }
    else if (vKind.x > 3.5 && vKind.x < 4.5) {
      vec2 home; float s = plate(vRest, home), top = tTop(vColor.r), ring = tRing(s), own = aNoise(vec3(home * 90., 3.)), blot = tNoise(vRest * 21.), grit = tNoise(vRest * 170.); vec3 c = diffuseColor.rgb;
      ${B ? `// Horn worn pale and smooth on the crown of each plate, dark in the furrows, dust in between and moss where the rain sits.
      c *= .80 + .42 * own; c = mix(c, vec3(.265, .215, .150), smoothstep(.016, .040, s) * (.35 + .4 * blot) * top); c *= mix(1., mix(.80, 1.08, ring * (.55 + .9 * tNoise(vRest * 30.))), top * aFine(150.) * smoothstep(.046, .030, s)); c *= mix(1., mix(.26, 1., smoothstep(.0002, .0042, s)), top); c = mix(c, vec3(.29, .225, .150), smoothstep(.45, .72, tNoise(vRest * 11. + 4.)) * .34 * top); c = mix(c, vec3(.062, .045, .028), smoothstep(.52, .70, tNoise(vRest * 24. + 8.)) * .55 * top);
      float mossy = smoothstep(.50, .70, tNoise(vRest * 13.) * .62 + tNoise(vRest * 47.) * .38 + .12 * smoothstep(.010, .001, s) - .05) * smoothstep(.10, .19, vRest.y) * top; c = mix(c, mix(vec3(.040, .070, .012), vec3(.110, .150, .030), grit), mossy * .82); c = mix(c, vec3(.085, .058, .034) * (.7 + .6 * grit), smoothstep(.085, .040, vRest.y + .02 * (blot - .5)) * .7); tHide = 1. - mossy; roughnessFactor = mix(mix(.66, .50, smoothstep(.02, .04, s)), .95, mossy) + .1 * grit;`
    : `// Dark horn with thin broken lines of yellow, a dull green film of algae, and dust dried on while it lies in the sun.
      float bar = home.y > 8. ? smoothstep(.0052, .0030, abs(s - .009)) : smoothstep(.30, .12, abs(fract((home.x > .05 ? vRest.z - home.y : length(vec2(vRest.x, vRest.z - home.y))) * 30. + .9 * (tNoise(vRest * 34.) - .5)) - .5)) * step(.004, s); c *= .75 + .5 * own; c = mix(c, vec3(.30, .235, .055), bar * (.18 + .42 * smoothstep(.35, .7, tNoise(vRest * 40. + 7.))) * top); c *= mix(1., mix(.88, 1.05, ring * (.4 + tNoise(vRest * 40.))), top * aFine(210.)); c *= mix(1., mix(.30, 1., smoothstep(.0002, .0020, s)), top);
      float film = smoothstep(.48, .72, blot * .7 + tNoise(vRest * 70.) * .3) * top; c = mix(c, vec3(.050, .072, .018) * (.7 + .6 * grit), film * .55); c = mix(c, vec3(.20, .165, .110), uDry * top * (.10 + .22 * smoothstep(.4, .7, tNoise(vRest * 17. + 9.)))); roughnessFactor = .40 + .16 * ring * top + .12 * film;`}
      c *= mix(1., .82 + .36 * grit, aFine(150.)); diffuseColor.rgb = c; }
    else if (vKind.x > 4.5 && vKind.x < 5.5) { diffuseColor.rgb *= .75 + .5 * aNoise(vRest * 500.); roughnessFactor = .6; }
    else if (vKind.x > 2.5 && vKind.x < 3.5) { diffuseColor.rgb *= .7 + .6 * aNoise(vRest * vec3(240., 240., 60.)); roughnessFactor = .42; }
    else { float seed; tHide = tScales(vRest, seed); vec3 c = diffuseColor.rgb; ${B ? '' : `
      // Fine yellow pinstripes run along the neck and the limbs, and a rusty patch lies behind the eye.
      float a = atan(vRest.x, vRest.y) / 6.28318, w = a * 13. + .5 + .30 * (aNoise(vRest * 24.) - .5) + smoothstep(.13, .20, vRest.z) * vRest.y * 26., k = floor(w), wide = .10 + .13 * fract(sin(k * 12.98) * 43.7), stripe = smoothstep(wide + .05, wide - .03, abs(fract(w) - .5)) * (vKind.x > 5.5 ? 1. : .55) * smoothstep(-.02, .03, vRest.z); c = mix(c, vec3(.36, .31, .055), stripe * .78 * step(.030, c.r));
      if (vKind.x > 5.5) { float rust = smoothstep(1.08, .92, .25 * (tNoise(vRest * 160.) - .5) + length(vec2((vRest.z - .148) / .017, (vRest.y - .0078) / .0048))) * step(.014, abs(vRest.x)); c = mix(c, vec3(.17, .020, .008), rust * .86); }`}
      c *= mix(1., mix(.42, .90 + .30 * seed, smoothstep(.0, .5, tHide)), fine); c *= .84 + .32 * aNoise(vRest * 95.); ${B ? 'c = mix(c, vec3(.24, .19, .13), smoothstep(.42, .75, aNoise(vRest * 26.)) * .30); if (vKind.x < 5.5) c = mix(c, vec3(.085, .058, .034), smoothstep(.55, .75, aNoise(vRest * 30. + 3.)) * smoothstep(.06, .12, vRest.z) * .7);' : ''} diffuseColor.rgb = c; roughnessFactor = ${B ? '.74' : 'mix(.36, .56, uDry)'} - .10 * tHide; }
    float wet = clamp(1. - uDry + smoothstep(.12, .0, vHigh + .24), 0., 1.); if (vKind.x < .5 || vKind.x > 1.5) { diffuseColor.rgb *= 1. - .40 * wet; roughnessFactor = mix(roughnessFactor, .14, wet * .85); }`,
  normal: /* glsl */`
    if (vKind.x > 3.5 && vKind.x < 4.5) { vec2 home; float s = plate(vRest, home), top = tTop(vColor.r); normal = aBump(normal, (smoothstep(.0, ${B ? '.0050' : '.0024'}, s) * ${B ? '.0040' : '.0016'} * aFine(60.) + tRing(s) * ${B ? '.00075 * smoothstep(.046, .030, s)' : '.00022'} * aFine(170.)) * top + aNoise(vRest * 210.) * ${B ? '(.0004 + .0022 * (1. - tHide))' : '.0002'} * aFine(160.)); }
    else if (vKind.x > 5.5 || (vKind.x > 1.5 && vKind.x < 2.5)) normal = aBump(normal, (tHide * ${B ? '.0016' : '.0008'} + aNoise(vRest * 260.) * .0003) * aFine(190.));`,
  end: 'if (vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .3);' }); };
define('turtle', () => ({ g: build('turtle'), m: skin('turtle', dryness), bones: BONES }));
define('giant', () => ({ g: build('giant'), m: skin('giant', { value: 1 }), bones: BONES }));

export class Turtle extends Creature {
  constructor(kind = 'turtle') { super(kind); this.K = KINDS[kind]; this.v = Array.from({ length: 6 }, () => new THREE.Vector3()); this.shut = 0; this.inv = new THREE.Matrix4(); this.nod = 0; }
  // Set a neck bone going from `p` by pitch and turn, `k` of its length; `back` is where it starts in the skin it was modelled in. Leaves `p` at its far end.
  bend(i, p, parent, pitch, yaw, k, back, length) { const m = this.bones[i].matrix; m.makeRotationFromEuler(this.e.set(-pitch, yaw, 0, 'YXZ')); this.t.extractRotation(parent); m.premultiply(this.t).setPosition(p); const e = m.elements; p.x += e[8] * length * k; p.y += e[9] * length * k; p.z += e[10] * length * k; m.multiply(this.t.makeScale(1, 1, k)).multiply(this.t.makeTranslation(0, 0, -back)); }
  // out: 0 drawn into the shell, 1 stretched; lift: neck down at -1, level at 0, up at 1; rise: 0 lying on its lower shell, 1 up on its legs; round: the curve of a log it lies on; feet: where the feet stand, if they are planted.
  pose({ out = 1, look = 0, lift = 0, stride = 0, walk = 0, swim = 0, rock = 0, splay = 0, rise = 1, round = 0, feet = null, gape = 0, shut = 0, wag = 0, tuck = 1 - out }) {
    const K = this.K, B = K.big, [shell] = this.f, [p, h, a, b, up, pole] = this.v, knee = this.j[0]; this.about(shell, this.none.makeTranslation(0, B ? lerp(-.020, .046, rise) : .004 * walk, 0), [0, .06, 0], 0, 0, rock + (B ? 0 : Math.sin(stride) * .05 * walk)); this.none.identity(); this.bones[0].matrix.copy(shell);
    // The neck folds back on itself as it is drawn in.
    const k = lerp(.40, 1, out), down = Math.max(0, -lift), high = Math.max(0, lift), one = lerp(0, .10 + high * .62 - down * .62, out), two = lerp(0, .05 + high * .50 - down * .72, out); p.set(0, K.y - .010, lerp(.052, .118, out)).applyMatrix4(shell); this.bend(1, p, shell, one, look * .35, k, 0, MID); this.bend(2, p, shell, two, look * .75, k, MID, NECK - MID); this.bend(3, p, shell, (one + two) * .10 - down * .62 + high * .04 + .02 - gape * -.10, look * 1.05, 1, NECK, 0);
    const skull = this.bones[3].matrix; this.about(this.bones[4].matrix, skull, [0, -.006, NECK + .030], gape * .66 - .105, 0, 0); for (const s of [1, -1]) this.bones[s > 0 ? 19 : 20].matrix.copy(skull).multiply(this.t.makeTranslation(s * .0205, .0095, NECK + .050)).multiply(this.t.makeScale(1, 1, 1).makeScale(lerp(.86, 1, shut), lerp(.86, 1, shut), lerp(.86, 1, shut)));
    for (let i = 0; i < 4; i++) {
      const s = i % 2 ? -1 : 1, front = i < 2, at = 5 + i * 3, z = front ? .108 : -.122; h.set(s * lerp(.076, .090, 1 - tuck), K.y - .016, z).applyMatrix4(shell);
      if (B) {
        if (feet) a.copy(feet[i]); else a.set(s * .128, .016, z + (front ? .012 : -.012)); b.set(s * (front ? .064 : .098), .016, front ? .190 : -.180); a.lerp(b, tuck); up.set(0, 0, 1).lerp(X.set(0, 1, 0), tuck); pole.set(s * lerp(.5, front ? .1 : .7, tuck), front ? lerp(.25, 1, tuck) : .25, front ? lerp(-.8, .35, tuck) : lerp(.9, .6, tuck)); this.reach(at, h, a, K.U, K.F, pole, knee); this.lay(at, h, knee, up); up.set(0, 0, 1); this.lay(at + 1, knee, a, up); b.copy(a); b.y -= .05; b.x += s * .004; this.lay(at + 2, a, b, up);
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
