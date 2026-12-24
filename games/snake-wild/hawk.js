import * as THREE from 'three';
import { Assembly, PASS, blend, blob, both, capsule, eyeball, limb, sculpt } from './animals.js';
import { jungle, shared } from './shading.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

// A forest hawk built the way a bird is: a feathered body on a skeleton, and wings and tail made of separate feathers that slide over
// one another as the arm opens, beats and folds. One unit in here is SIZE units in the world; +z is forward.
export const SIZE = 1.3;
const HUMERUS = .44, ULNA = .54, HAND = .36, TIB = .38, TARSUS = .33, CROWN = [0, .13, .70];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
// Bones: 0 body, 1 head, 2 lower beak, then for each side: 3 wing bones, tibia, tarsus and four toes of two bones.
const SIDE = 13, WING = 3, LEG = 6, TOE = 8, BONES = 3 + SIDE * 2;
const TOES = [[0, .17, .105], [-.62, .125, .115], [.62, .14, .095], [Math.PI, .115, .13]]; // angle, length, claw

const BROWN = [.074, .038, .018], RUST = [.140, .068, .026], CREAM = [.56, .43, .27], YELLOW = [.82, .47, .035];
function claw(length, r) { // a hooked cone, curving down as it goes
  const p = [], n = [], ix = [], rows = 9, S = 8, turn = 1.45, R = length / turn; for (let i = 0; i <= rows; i++) { const t = i / rows, a = t * turn, w = r * (1 - t) ** .8 + .0012, cy = -R * (1 - Math.cos(a)), cz = R * Math.sin(a); for (let k = 0; k <= S; k++) { const q = k / S * TAU, x = Math.cos(q), y = Math.sin(q); p.push(x * w * .72, cy + y * w * Math.cos(a), cz + y * w * Math.sin(a)); n.push(x, y * Math.cos(a), y * Math.sin(a)); if (i < rows && k < S) { const b = i * (S + 1) + k; ix.push(b, b + 1, b + S + 1, b + 1, b + S + 2, b + S + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
}
function bird() {
  const A = new Assembly(), parts = [[blob([0, .01, 0], [.225, .205, .50], .04), 0], [blob([0, -.045, .20], [.205, .195, .30], .25), .12], [blob([0, .02, -.46], [.135, .10, .28]), .12], [capsule([0, .04, .36], [0, .105, .62], .165, .118), .12], [blob(CROWN, [.108, .100, .132]), .06], [capsule([0, .118, .74], [0, .110, .806], .078, .046), .05]];
  const cheeks = both((s) => blob([s * .058, .085, .735], [.05, .052, .075])), brows = both((s) => blob([s * .069, .176, .765], [.026, .0155, .062], .20)), sockets = both((s) => blob([s * .108, .138, .772], [.030, .029, .036])), hips = both((s) => blob([s * .115, -.10, -.10], [.10, .13, .17]));
  const sdf = (x, y, z) => { let d = parts[0][0](x, y, z); for (let i = 1; i < parts.length; i++) d = blend(d, parts[i][0](x, y, z), parts[i][1]); for (const h of hips) d = blend(d, h(x, y, z), .08); if (z > .55) { for (const c of cheeks) d = blend(d, c(x, y, z), .03); for (const s of sockets) d = -blend(-d, s(x, y, z), .012); for (const b of brows) d = blend(d, b(x, y, z), .012); } return d; };
  const paint = (x, y, z) => {
    const n = noise(x * 13 + 5, z * 13 + y * 9), low = smooth(.06, -.07, y + n * .03 - .10 * smooth(.35, .7, z)); let c = mix3(mix3(BROWN, RUST, clamp(.25 + n * .5)), CREAM, low);
    if (z > .5) { const h = smooth(.5, .66, z), ax = Math.abs(x); c = mix3(c, mix3([.17, .086, .034], [.30, .17, .07], clamp(.4 + n)), h * (1 - low * .6)); c = mix3(c, CREAM, h * smooth(.05, .02, y)); const line = Math.exp(-(((y - .125 + (.77 - z) * .25) / .022) ** 2)) * smooth(.79, .75, z) * smooth(.06, .085, ax); c = mix3(c, [.05, .024, .012], line * h); if (Math.hypot(ax - .1, y - .138, (z - .772) * .8) < .031) c = [.42, .24, .03]; }
    return c;
  };
  A.add(sculpt(sdf, paint, [-.27, -.29, -.78], [.27, .27, .93], .0165), 0, 0, { weigh: (x, y, z) => { const w = smooth(.40, .63, z); return w > .004 ? [0, 1, w] : null; } });
  both((s) => A.add(eyeball(.0262, [.0865, .1385, .775], s, 1.02, .05), 1, 1));
  // The beak: a yellow cere, then dark horn hooking well below the lower half.
  const flat = 1.45, top = [capsule([0, .124, .795], [0, .122, .862], .050, .043), capsule([0, .122, .862], [0, .104, .912], .043, .030), capsule([0, .104, .912], [0, .066, .943], .030, .015), capsule([0, .066, .943], [0, .030, .938], .015, .0035)], nostril = both((s) => blob([s * .030, .130, .858], [.010, .0065, .010]));
  const upper = (x, y, z) => { let d = 1; for (const t of top) d = blend(d, t(x * flat, y, z), .012); for (const h of nostril) d = Math.max(d, -h(x, y, z)); return Math.max(d, (.086 + smooth(.90, .93, z) * -.06 - y) * .8); };
  const horn = (x, y, z) => { const n = noise(x * 60, z * 40 + y * 30); if (Math.hypot(Math.abs(x) - .030, y - .130, z - .858) < .0085) return [.03, .015, .006]; return mix3(mix3(YELLOW, [.70, .36, .02], clamp(n)), mix3([.14, .125, .12], [.018, .016, .017], smooth(.875, .93, z)), smooth(.880, .890, z + (y - .12) * .25)); };
  A.add(sculpt(upper, horn, [-.05, .02, .76], [.05, .185, .97], .0062), 1, 3);
  const under = [capsule([0, .086, .775], [0, .080, .855], .036, .029), capsule([0, .080, .855], [0, .073, .905], .029, .010)], lower = (x, y, z) => Math.max(blend(under[0](x * 1.25, y, z), under[1](x * 1.25, y, z), .01), y - .086); { const g = sculpt(lower, (x, y, z) => y > .083 ? [.38, .10, .07] : horn(x, y, z + .01), [-.05, .03, .72], [.05, .1, .93], .0062); g.translate(0, -.088, -.775); A.add(g, 2, 3); }
  const S = [0, SIDE], at = (b) => S.map((o) => o + b), dark = (x, y, z, nx, ny) => mix3(RUST, CREAM, smooth(-.1, -.7, ny) * .8), trousers = (x, y, z) => mix3([.44, .27, .13], CREAM, .35 + .3 * noise(z * 20, x * 30)), yellow = (x, y, z) => mix3(YELLOW, [.62, .33, .02], .5 + .5 * noise(x * 50 + z * 70, y * 50));
  A.add(limb(HUMERUS, [.088, .080, .058], .66, 12), at(WING), 4, { color: dark }); A.add(limb(ULNA, [.058, .052, .038], .62, 11), at(WING + 1), 4, { color: dark }); A.add(limb(HAND, [.038, .031, .012], .6, 9), at(WING + 2), 4, { color: dark });
  A.add(limb(TIB, [.112, .118, .078, .040, .030], .95, 14), at(LEG), 4, { color: trousers }); A.add(limb(TARSUS, [.034, .027, .0255, .033], .92, 10), at(LEG + 1), 2, { color: yellow });
  TOES.forEach(([, l, c], i) => { const h = l * .52, r = i === 0 ? .0205 : .0225; A.add(limb(h, [r * 1.12, r, r * .96], .86, 9), at(TOE + i * 2), 2, { color: yellow }); A.add(limb(l - h, [r * .98, r * 1.02, r * .86], .84, 9), at(TOE + i * 2 + 1), 2, { color: yellow }); const g = claw(c, r * .82); g.translate(0, .003, l - h + r * .25); A.add(g, at(TOE + i * 2 + 1), 3, { color: (x, y, z) => mix3([.05, .042, .04], [.012, .01, .01], smooth(l - h, l - h + c * .6, z)) }); });
  return A.done();
}
const hide = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), { tag: 'hawk', ...PASS, uniforms: { uLid: LID }, fragmentHead: PASS.fragmentHead + /* glsl */`
uniform float uLid; float hEdge, hUp;
// Body feathers lie in rows like roof tiles, each tip over the roots behind it.
void hCoat(vec3 p, bool legs, out vec2 f, out float id) {
  float a = atan(p.x, legs ? -p.y : p.y) / 6.2831853, u = legs ? p.z * 21. : -(p.z < .42 ? p.z * 12.5 : 5.25 + (p.z - .42) * 27.), n = legs ? 15. : 25.; a += (aNoise(p * 31.) - .5) * .006; u += (aNoise(p * 23. + 4.) - .5) * .22;
  float j = floor(u) - 1.; for (int k = 0; k < 2; k++) { float c = a * n + mod(j, 2.) * .5; f = vec2((fract(c) - .5) * 2., (u - j) * .5); id = aHash(vec3(mod(floor(c), n), j, 3.)); float q = max(0., (f.y - .52) / (.45 + .06 * id)), w = 1.12 * sqrt(max(0., 1. - q * q)); hEdge = w - abs(f.x); if (hEdge > 0.) break; j += 1.; }
}`,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy), v = aNoise(vec3(atan(e.y, e.x) * 12., r * 5., 1.)); diffuseColor.rgb = mix(vec3(.003), mix(vec3(.95, .42, .012), vec3(1., .66, .06), v) * (.6 + .5 * smoothstep(.75, .4, r)), smoothstep(.36, .395, r)); diffuseColor.rgb *= smoothstep(.80, .70, r) * step(0., e.z); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .36, .28), step(1. - uLid * 2., e.y)); roughnessFactor = .05; }
    else if (vKind.x > 1.5 && vKind.x < 2.5) { vec2 s = vec2(atan(vRest.x, vRest.y) * 1.3, vRest.z * 62.); float row = abs(fract(s.y) - .5) * 2., f = aFine(90.); hUp = smoothstep(.98, .72, row) * f; diffuseColor.rgb *= mix(1., mix(.42, 1.08, smoothstep(.98, .78, row)), f) * (.85 + .3 * aNoise(vRest * 70.)); roughnessFactor = .5; }
    else if (vKind.x > 2.5 && vKind.x < 3.5) { diffuseColor.rgb *= .9 + .2 * aNoise(vRest * vec3(60., 60., 25.)); roughnessFactor = .24; }
    else { vec2 f; float id; hCoat(vRest, vKind.x > 3.5, f, id); float pale = smoothstep(.10, .26, diffuseColor.g), near = aFine(46.); vec3 c = diffuseColor.rgb * (.80 + .4 * id);
      float shaft = smoothstep(.13, .03, abs(f.x) + .05 * f.y), rim = smoothstep(.34, .06, hEdge) * smoothstep(.45, .8, f.y), barb = aNoise(vec3(f.x * 9. + f.y * 14. * sign(f.x + .001), abs(f.x) * 30. - f.y * 34., id * 40.));
      vec3 back = mix(c * (.70 + .55 * barb * near), c * 1.5 + vec3(.045, .022, .008), rim * .55); back = mix(back, c * .35, shaft * .6 * near);
      float bars = smoothstep(.10, .34, sin((f.y * 2. - abs(f.x) * .22) * 7.5 + 1.2 + id)); vec3 front = mix(c, vec3(.115, .052, .02), bars * .86 * smoothstep(.95, .55, abs(f.x))); front *= .82 + .3 * barb * near;
      diffuseColor.rgb = mix(back, front, pale); diffuseColor.rgb *= mix(1., mix(.66, 1., smoothstep(0., .22, hEdge)), near); hUp = min(1., hEdge * 2.6) * (.45 + f.y * .9) + barb * .10; roughnessFactor = .78; }`,
  normal: /* glsl */`{ float f = aFine(60.); if (f > 0. && vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, hUp * .0035 * f); else if (f > 0. && (vKind.x < .5 || vKind.x > 3.5)) normal = aBump(normal, hUp * .0052 * f); }`,
  end: 'if (vKind.x < .5 || vKind.x > 3.5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.); reflectedLight.indirectDiffuse += diffuseColor.rgb * (.22 + rim * .9 * (.4 + jSunlight)); }' });
const LID = { value: 0 }, LOAD = { value: 0 };

// One feather, unrolled: x across, z from quill to tip. Its outline, its curve and its markings all come from its kind: 0 covert, 1 secondary, 2 primary, 3 tail.
function vane() { const X = 4, Z = 9, p = [], uv = [], n = [], ix = []; for (let j = 0; j <= Z; j++) for (let i = 0; i <= X; i++) { const t = 1 - (1 - j / Z) ** 1.35; p.push(i / X * 2 - 1, 0, t); n.push(0, 1, 0); uv.push(i / X, t); if (i < X && j < Z) { const a = j * (X + 1) + i; ix.push(a, a + X + 1, a + 1, a + 1, a + X + 1, a + X + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; }
const OUTLINE = /* glsl */`attribute vec4 aVane; attribute vec4 aTone; varying vec4 vTone; varying vec3 vVane; uniform float uLoad;
float fWide(float t, float side) { float tip = aVane.z < .5 ? .62 : aVane.z < 2.5 ? .80 : .86, w = smoothstep(-.10, .16, t) * (t > tip ? sqrt(max(0., 1. - pow((t - tip) / (1.001 - tip), 2.))) : 1.); if (aVane.z > 1.5 && aVane.z < 2.5) w *= mix(1., side * aVane.w > 0. ? .40 : .56, smoothstep(.42, .66, t) * aTone.z) * (side * aVane.w > 0. ? .62 : 1.); return max(w, .035 * step(t, .995)); }`;
const plume = () => jungle(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .74, side: THREE.DoubleSide }), { tag: 'feather', uniforms: { uLoad: LOAD }, vertexHead: OUTLINE,
  vertexNormal: 'objectNormal = normalize(vec3(position.x * .42, 1., -uLoad * aTone.w * position.z * 1.2));',
  vertex: /* glsl */`{ float t = position.z, w = fWide(t, position.x); vVane = vec3(position.x, t, aVane.y); vTone = vec4(aTone.xy, aVane.z, aVane.w); transformed = vec3(position.x * w * aVane.x, -position.x * position.x * w * aVane.x * .20 - t * t * aVane.y * .045 * (1. - aTone.w) + uLoad * aTone.w * t * t * aVane.y * .55, t * aVane.y); }`,
  fragmentHead: 'varying vec4 vTone; varying vec3 vVane; float fEdge;',
  color: /* glsl */`{ float x = vVane.x, t = vVane.y, kind = vTone.z, id = vTone.y, soft = max(fwidth(t), 1e-4); bool under = !gl_FrontFacing; vec3 c = vTone.x > 1.5 ? vec3(.50, .37, .22) : mix(vec3(.056, .029, .015), vec3(.120, .060, .025), vTone.x);
    float wave = t + abs(x) * .035 * (id - .3) + .012 * sin(x * 7. + id * 20.), dark = 0.;
    if (kind > 2.5) { dark = smoothstep(.07 - soft, .07 + soft, .135 - abs(fract(wave * 3.6 + .18) - .5) * .5) ; c = under ? vec3(.46, .35, .22)  : vec3(.17, .095, .044); dark = max(dark * .9, smoothstep(.83, .85, wave) * smoothstep(.965, .95, wave)); c = mix(c, vec3(.62, .50, .34), smoothstep(.955, .975, wave)); }
    else if (kind > .5) { float n = kind > 1.5 ? 6.5 : 5.; dark = smoothstep(.30 - soft * n * 3., .30 + soft * n * 3., sin(wave * n * 6.283 + id * 1.4)) * (under ? .74 : .62); if (under) c = vec3(.54, .43, .285); dark = max(dark, smoothstep(kind > 1.5 ? .58 : .86, kind > 1.5 ? .74 : .89, wave) * .93); }
    else if (vTone.x > 1.5) dark = smoothstep(.2, .6, sin(wave * 15. + id * 3.)) * .72;
    c = mix(c, vec3(.034, .017, .009), dark);
    if (kind < .5 && vTone.x < 1.5) c = mix(c, vec3(.27, .145, .060), smoothstep(.74, 1., max(abs(x) * .82, t)) * .62);
    // Barbs run off the shaft at a slant and part here and there.
    float fine = smoothstep(1.2, .2, fwidth(t) * vVane.z * 420.), b = sin((t * vVane.z * 1.0 - abs(x) * .055) * 620.) * .5 + .5, clump = sin((t * vVane.z - abs(x) * .05) * 140. + id * 9.) * .5 + .5; c *= mix(.92, .74 + .34 * b, fine) * (.86 + .2 * clump);
    float shaft = smoothstep(.055, .02, abs(x) - .02 * (1. - t)); c = mix(c, under ? vec3(.62, .54, .42) : vec3(.10, .062, .036), shaft * .8); c *= .72 + .28 * smoothstep(0., .22, t); fEdge = shaft; diffuseColor.rgb = c * (.86 + .28 * id); }`,
  rough: 'roughnessFactor = mix(.72, .42, fEdge);',
  end: /* glsl */`reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.25, .95, .6) * max(0., dot(-normal, directLight.direction)) * directLight.color * .16; reflectedLight.indirectDiffuse += diffuseColor.rgb * .2;` });

// Where every feather is rooted. u runs along the arm: 0..1 upper arm, 1..2 forearm, 2..3 hand; `lead` slides its root from the bone to the leading edge.
function layout() {
  const list = [], add = (o) => list.push({ lift: 0, tilt: 0, lead: 0, back: 0, bend: 0, ...o });
  for (const s of [1, -1]) {
    for (let i = 0; i < 10; i++) add({ s, row: 'primary', u: 2 + i / 9 * .98, out: (i / 9) ** .85, l: [.80, .85, .91, .97, 1.03, 1.07, 1.06, 1.0, .88, .68][i], w: .088 - i * .0022, kind: 2, tone: .25, slot: smooth(2, 6, i), lift: -.0055 * i, tilt: .10, bend: .5 + .5 * i / 9 });
    for (let i = 0; i < 15; i++) { const q = i / 14; add({ s, row: 'second', u: .35 + q * 1.62, l: lerp(.70, .78, Math.sin(q * 2.2)) + .04 * q, w: .083, kind: 1, tone: .4, lift: -.004 * i + .028, tilt: .10, bend: .28, fan: q }); }
    const cover = (n, u0, u1, l, w, lead, lift, tone, back = 0) => { for (let i = 0; i < n; i++) { const q = i / (n - 1); add({ s, row: 'cover', u: lerp(u0, u1, q), l: l * (1 - .28 * smooth(.72, 1, q)) * lerp(.93, 1.08, (i * .618) % 1), w: w * (1 - .3 * smooth(.75, 1, q)), kind: 0, tone: Math.min(tone > 1 ? 2 : 1, tone + ((i * .37) % 1) * .35), lead, lift: lift - .0005 * i * Math.sign(lift), tilt: .08, back, bend: .06, fan: q, under: lift < 0 }); } };
    cover(22, .06, 2.9, .40, .074, -.05, .030, .15); cover(23, .03, 2.82, .29, .064, .22, .041, .3); cover(24, 0, 2.75, .215, .054, .50, .048, .42); cover(24, 0, 2.65, .165, .047, .78, .044, .55); cover(24, 0, 2.5, .115, .040, 1.03, .024, .7);
    cover(20, .04, 2.85, .36, .074, -.03, -.030, 2); cover(20, 0, 2.75, .24, .064, .35, -.040, 2); cover(20, 0, 2.6, .17, .054, .75, -.034, 2);
    for (let i = 0; i < 9; i++) add({ s, row: 'scapular', p: [s * (.05 + (i % 3) * .052), .175 - (i % 3) * .022, .24 - i * .055], yaw: s * (.10 + (i % 3) * .14), pitch: -.10, roll: -s * (.25 + (i % 3) * .28), l: .30 + i * .014, w: .068, kind: 0, tone: .2 + (i % 4) * .15 });
  }
  for (let i = 0; i < 12; i++) { const q = i - 5.5; add({ row: 'tail', q: q / 5.5, l: .84 - Math.abs(q) * .012, w: .082, kind: 3, tone: .3, lift: -Math.abs(q) * .0055, bend: .22 }); }
  for (let i = 0; i < 14; i++) { const q = i % 7 - 3, up = i < 7 ? 1 : -1; add({ row: 'rump', q: q / 3, up, l: up > 0 ? .34 : .38, w: .07, kind: 0, tone: up > 0 ? .5 : 2, lift: up * (.030 - Math.abs(q) * .006) }); }
  return list;
}
let kit = null;

export class Hawk {
  constructor(scene) {
    const k = kit ||= { body: bird(), hide: hide(), vane: vane(), plume: plume(), list: layout() }; this.scene = scene; this.list = k.list; this.group = new THREE.Group(); this.group.scale.setScalar(SIZE); this.group.visible = false; scene.add(this.group);
    this.bones = Array.from({ length: BONES }, () => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; this.group.add(b); return b; }); const m = this.mesh = new THREE.SkinnedMesh(k.body, k.hide); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.group.add(m); this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())); m.bind(this.skeleton, new THREE.Matrix4());
    const sheet = (n, size, tone) => { const g = k.vane.clone(); g.setAttribute('aVane', new THREE.InstancedBufferAttribute(size, 4)); g.setAttribute('aTone', new THREE.InstancedBufferAttribute(tone, 4)); const f = new THREE.InstancedMesh(g, k.plume, n); f.castShadow = f.receiveShadow = true; f.customDepthMaterial = k.plume.userData.depth; f.frustumCulled = false; return f; };
    const size = [], tone = []; k.list.forEach((f, i) => { size.push(f.w, f.l, f.kind, f.s || 1); tone.push(f.tone, (i * .618) % 1, f.slot || 0, f.bend); }); this.feathers = sheet(k.list.length, new Float32Array(size), new Float32Array(tone)); this.group.add(this.feathers);
    const N = 7; this.loose = Array.from({ length: N }, () => ({ t: 99 })); this.fluff = sheet(N, new Float32Array(this.loose.flatMap((_, i) => [.036, .15 + (i % 3) * .045, 0, 1])), new Float32Array(this.loose.flatMap((_, i) => [i % 3 ? .9 : 2, i / N, 0, 0]))); this.fluff.visible = false; this.fluff.receiveShadow = false; scene.add(this.fluff);
    this.at = V(); this.v = V(); this.phase = 0; this.power = 0; this.t = 0; this.pitch = this.roll = this.yaw = 0; this.o = { spread: 1, raise: .2, tail: .2, legs: 0, jaw: 0, tuck: 0 }; this.look = null; this.feet = null; this.tmp = Array.from({ length: 24 }, () => V()); this.m = new THREE.Matrix4(); this.inv = new THREE.Matrix4();
  }
  dispose() { this.scene.remove(this.group, this.fluff); this.skeleton.dispose(); for (const f of [this.feathers, this.fluff]) { f.geometry.dispose(); f.dispose(); } }
  lay(i, from, to, up) { const [X, Y, Z] = this.tmp; Z.subVectors(to, from).normalize(); X.crossVectors(up, Z); if (X.lengthSq() < 1e-7) X.set(1, 0, 0); X.normalize(); Y.crossVectors(Z, X); this.bones[i].matrix.makeBasis(X, Y, Z).setPosition(from); }

  // Everything below works from a handful of numbers: spread (0 stooping, 1 full stretch), raise (how high the wings are held), power and phase of the beat,
  // tail (0 shut, 1 a full fan), legs (0 tucked under the tail, 1 thrown forward), jaw, and where it looks or stands.
  pose(dt) {
    this.t += dt; const o = this.o, g = this.group, T = this.tmp; g.position.copy(this.at); g.rotation.set(-this.pitch, Math.PI / 2 - this.yaw, this.roll, 'YXZ'); g.updateMatrixWorld(true); this.inv.copy(g.matrixWorld).invert();
    const f = this.phase, down = Math.sin(f), P = this.power, up = Math.max(0, -down), breath = Math.sin(this.t * 5) * .004;
    this.bones[0].matrix.makeScale(1 + breath, 1 + breath, 1);
    // The head stays level and on its target while the body works beneath it.
    const neck = T[3].set(0, .075, .50), to = T[4]; if (this.look) to.copy(this.look).applyMatrix4(this.inv).sub(neck); else to.set(0, Math.sin(-this.pitch) * 2, 2); const hy = clamp(Math.atan2(to.x, Math.max(.05, to.z)), -1.1, 1.1), hp = clamp(Math.atan2(to.y, Math.hypot(to.x, to.z)), -1.25, .7); this.hy = damp(this.hy ?? hy, hy, 14, dt || 1); this.hp = damp(this.hp ?? hp, hp, 14, dt || 1);
    const H = this.bones[1].matrix.makeTranslation(neck.x, neck.y, neck.z).multiply(this.m.makeRotationY(this.hy)).multiply(this.m.makeRotationX(-this.hp * .92)).multiply(this.m.makeRotationZ(-this.roll * .7)).multiply(this.m.makeTranslation(-neck.x, -neck.y, -neck.z)); this.bones[2].matrix.copy(H).multiply(this.m.makeTranslation(0, .088, .775)).multiply(this.m.makeRotationX(o.jaw * .5));
    this.blink = (this.blink ?? 2) - dt; if (this.blink < -.16) this.blink = 1.5 + Math.random() * 3; LID.value = this.blink < 0 ? Math.sin(-this.blink / .16 * Math.PI) : 0; LOAD.value = damp(LOAD.value, .05 + P * .24 * down + (1 - P) * .10 * o.spread + o.raise * .06, 30, dt || 1);
    let n = 0; const M = this.m, X = T[5], Y = T[6], Z = T[7], root = T[8], put = (at, dir, nor, roll, lift) => { Z.copy(dir).normalize(); X.crossVectors(nor, Z).normalize(); Y.crossVectors(Z, X); if (roll) { const c = Math.cos(roll), s = Math.sin(roll); T[9].copy(X); X.multiplyScalar(c).addScaledVector(Y, s); Y.multiplyScalar(c).addScaledVector(T[9], -s); } M.makeBasis(X, Y, Z).setPosition(T[10].copy(at).addScaledVector(nor, lift)); this.feathers.setMatrixAt(n++, M); };
    const fold = 1 - clamp(o.spread * (1 - up * P * .42)), twist = o.twist || 0, wings = [1, -1].map((s) => {
      const lag = (d, k, a) => clamp(o.raise * k + Math.cos(f - d) * P * a + s * (o.bank || 0), -.75, 1.35), e = [lag(0, 1, .62), lag(.55, .55, .72), lag(1.05, .35 + .25 * o.raise, .80)], a = [lerp(-.40, -1.22, fold), lerp(.44, 1.12, fold), lerp(-.10, -1.40, fold)], tw = twist - P * .22 * down + P * .28 * up, J = [V(s * .155, .095, .27)], L = [HUMERUS, ULNA, HAND], O = [], F = V(0, Math.sin(tw), Math.cos(tw)), N = [];
      for (let i = 0; i < 3; i++) { O.push(V(s * Math.cos(e[i]), Math.sin(e[i]), 0)); N.push(V().crossVectors(F, O[i]).multiplyScalar(s).normalize()); J.push(J[i].clone().addScaledVector(O[i], Math.cos(a[i]) * L[i]).addScaledVector(F, Math.sin(a[i]) * L[i])); }
      for (let i = 0; i < 3; i++) this.lay(3 + (s > 0 ? 0 : SIDE) + i, J[i], J[i + 1], N[i]); return { s, a, J, O, F, N, wrist: J[2] };
    });
    const nor = T[11], O = T[12], dir = T[13], bone = T[14], front = T[15];
    for (const q of this.list) {
      if (q.u != null) {
        const w = wings[q.s > 0 ? 0 : 1], i = Math.min(2, q.u | 0), t = q.u - i; bone.lerpVectors(w.J[i], w.J[i + 1], t); const b = i + (t - .5), i0 = clamp(Math.floor(b), 0, 2), i1 = Math.min(2, i0 + 1), k = smooth(0, 1, clamp(b - i0)); O.lerpVectors(w.O[i0], w.O[i1], k).normalize(); nor.lerpVectors(w.N[i0], w.N[i1], k).normalize();
        const edge = i < 2 ? front.lerpVectors(w.J[0], w.wrist, q.u / 2).addScaledVector(w.F, .055) : front.copy(bone).addScaledVector(w.F, .055 * (1 - t * .8)); root.lerpVectors(bone, edge, q.lead);
        const inner = -Math.PI / 2 - .06 + .30 * smooth(.6, 2, q.u) * (1 - fold), outer = w.a[2] - .20; let a = q.u <= 2 ? inner : lerp(inner, outer, q.row === 'primary' ? q.out : smooth(2, 3.1, q.u) * .8); dir.copy(O).multiplyScalar(Math.cos(a)).addScaledVector(w.F, Math.sin(a)); if (q.under) dir.addScaledVector(nor, -.035); else if (q.row === 'cover') dir.addScaledVector(nor, -.045 - .10 * smooth(.7, 1.03, q.lead)); else dir.addScaledVector(nor, -.03);
        const thick = i === 0 ? lerp(1.5, 1.1, t) : i === 1 ? lerp(1.1, .75, t) : lerp(.75, .4, t); put(root, dir, q.under ? nor.negate() : nor, q.s * q.tilt * (q.under ? -1 : 1), q.under ? -q.lift * thick : q.lift > .01 ? q.lift * thick : q.lift);
      } else if (q.row === 'scapular') { dir.set(-Math.sin(q.yaw) * -1, q.pitch, -Math.cos(q.yaw)); nor.set(-Math.sin(q.roll), Math.cos(q.roll), 0); root.fromArray(q.p); put(root, dir, nor, 0, .006); }
      else { const wide = lerp(.10, .92, o.tail), a = q.q * (q.row === 'tail' ? wide : wide * .8 + .1), lift = (o.lift || 0) + (q.up < 0 ? -.03 : q.up > 0 ? -.03 : 0); dir.set(Math.sin(a), Math.sin(lift) - Math.abs(q.q) * .03, -Math.cos(a) * Math.cos(lift)); nor.set(-q.q * .12, 1, Math.sin(lift)).multiplyScalar(q.up < 0 ? -1 : 1); root.set(q.q * .055, .022, -.60 + (q.up ? .05 : 0)); put(root, dir, nor, q.row === 'tail' ? -Math.sign(q.q) * .05 : 0, q.up < 0 ? -q.lift : q.lift); }
    }
    this.feathers.instanceMatrix.needsUpdate = true; this.stand(); this.skeleton.update();
  }
  // Legs: tucked back under the tail in flight, swung forward for the strike, and once `feet` are given, holding on exactly there.
  stand() {
    const o = this.o, T = this.tmp, hip = T[3], ank = T[4], knee = T[16], sole = T[17], fwd = T[18], nor = T[19], pole = T[20], a = T[21], b = T[22], c = T[23], k = o.legs;
    for (const s of [1, -1]) {
      const base = 3 + (s > 0 ? 0 : SIDE), foot = this.feet?.[s > 0 ? 0 : 1], hold = foot ? this.grasp : 0; hip.set(s * .115, -.10, -.10 + .04 * k);
      sole.set(s * lerp(.10, .16, k), lerp(-.235, -.50, k), lerp(-.62, .50, k)); fwd.set(s * .08 * k, lerp(-.15, .62, k), lerp(-1, .78, k)).normalize(); nor.set(0, lerp(-.99, .78, k), lerp(.15, -.62, k)).normalize(); nor.addScaledVector(fwd, -nor.dot(fwd)).normalize();
      if (hold) { a.set(foot.x, foot.y, foot.z).applyMatrix4(this.inv); sole.lerp(a, hold); a.set(foot.nx, foot.ny, foot.nz).transformDirection(this.inv); nor.lerp(a, hold).normalize(); a.set(foot.fx, foot.fy, foot.fz).transformDirection(this.inv); fwd.lerp(a, hold); fwd.addScaledVector(nor, -fwd.dot(nor)).normalize(); }
      ank.copy(sole).addScaledVector(nor, .034); a.subVectors(ank, hip); let d = a.length(); const max = (TIB + TARSUS) * .985; if (d > max) { ank.copy(hip).addScaledVector(a, max / d); sole.copy(ank).addScaledVector(nor, -.034); d = max; } a.normalize(); const q = clamp((TIB * TIB + d * d - TARSUS * TARSUS) / (2 * TIB * d), -1, 1); pole.set(s * .12, k > .5 || hold ? -.35 : .45, k > .5 || hold ? -1 : .9); pole.addScaledVector(a, -pole.dot(a)).normalize(); knee.copy(hip).addScaledVector(a, TIB * q).addScaledVector(pole, TIB * Math.sqrt(1 - q * q));
      a.set(0, .2, 1); this.lay(base + LEG - WING, hip, knee, a); this.lay(base + LEG - WING + 1, knee, ank, fwd); const side = b.crossVectors(nor, fwd), r = foot && hold ? foot.r / SIZE : 0, curl = hold ? 0 : lerp(1.15, o.open || 0, k);
      TOES.forEach(([turn, l], i) => {
        const h = l * .52, dir = c.copy(fwd).multiplyScalar(Math.cos(turn)).addScaledVector(side, Math.sin(turn)).normalize(), P0 = a.copy(ank).addScaledVector(nor, -.012), P1 = T[9], P2 = T[10], bend = curl * .8 - .10; P1.copy(P0).addScaledVector(dir, Math.cos(bend) * h).addScaledVector(nor, -Math.sin(bend) * h); P2.copy(P1).addScaledVector(dir, Math.cos(bend * 2.1 + .12) * (l - h)).addScaledVector(nor, -Math.sin(bend * 2.1 + .12) * (l - h));
        if (r) { // round the body it stands on: every joint rests on the skin
          const ax = T[5].set(foot.ax, 0, foot.az).transformDirection(this.inv), cx = T[6].copy(sole).addScaledVector(nor, -r), rest = (p) => { const e = T[7].subVectors(p, cx), al = e.dot(ax); e.addScaledVector(ax, -al); e.setLength(r + .022); p.copy(cx).addScaledVector(ax, al).add(e); }; T[8].copy(P0).addScaledVector(dir, h); rest(T[8]); P1.lerp(T[8], hold); T[8].copy(P1).addScaledVector(T[11].subVectors(P1, P0).normalize(), l - h); rest(T[8]); P2.lerp(T[8], hold); const n0 = T[12].subVectors(P1, cx).addScaledVector(ax, -T[12].dot(ax)).normalize(); this.lay(base + TOE - WING + i * 2, P0, P1, n0); this.lay(base + TOE - WING + i * 2 + 1, P1, P2, n0); return;
        } T[12].copy(nor); this.lay(base + TOE - WING + i * 2, P0, P1, T[12]); this.lay(base + TOE - WING + i * 2 + 1, P1, P2, T[12]);
      });
    }
  }
  // Small feathers knocked loose rock down on the air and stay where they land for a while.
  shed(x, y, z) { this.loose.forEach((f, i) => { f.t = 0; f.x = x + (Math.random() - .5) * 1.4; f.y = y + .5 + Math.random() * 1.1; f.z = z + (Math.random() - .5) * 1.4; f.a = Math.random() * TAU; f.vx = (Math.random() - .5) * 2.4; f.vz = (Math.random() - .5) * 2.4; f.p = Math.random() * TAU; f.size = .8 + Math.random() * .5; }); this.fluff.visible = true; }
  drift(dt, ground) {
    if (!this.fluff.visible) return; const e = this.euler ||= new THREE.Euler(0, 0, 0, 'YXZ'), q = this.quat ||= new THREE.Quaternion(), p = this.tmp[0], s = this.tmp[1]; let on = false;
    this.loose.forEach((f, i) => { f.t += dt; const g = ground(f.x, f.z) + .035, fly = f.y > g + .002; if (fly) { const w = Math.sin(f.t * 3.6 + f.p); f.vx *= Math.exp(-dt * 1.6); f.vz *= Math.exp(-dt * 1.6); f.x += (f.vx + Math.cos(f.a) * w * .6) * dt; f.z += (f.vz + Math.sin(f.a) * w * .6) * dt; f.y = Math.max(g, f.y - (.42 + .25 * Math.abs(w)) * dt); f.a += w * dt * 1.2; } const life = smooth(16, 13, f.t); if (life > 0) on = true; const k = fly ? 1 : 0; f.k = damp(f.k ?? 1, k, 8, dt); e.set(f.k * .5 * Math.sin(f.t * 3.6 + f.p), f.a, f.k * .7 * Math.cos(f.t * 3.1 + f.p)); this.fluff.setMatrixAt(i, this.m.compose(p.set(f.x, f.y, f.z), q.setFromEuler(e), s.setScalar(Math.max(1e-4, f.size * life)))); });
    this.fluff.instanceMatrix.needsUpdate = true; this.fluff.visible = on;
  }
}

// How it hunts. The shadow sweeps in and circles tighter; then it folds its wings and stoops, throws them wide to brake, and takes hold with both feet,
// unless the python is hidden by then: in that case it sheers off over the leaves.
const STOOP = 1, HOLD = .74;
export class Raid {
  constructor(mode) { this.mode = mode; this.hawk = new Hawk(mode.world.scene); this.feet = [{}, {}]; this.goal = V(); this.a = V(); this.b = V(); this.c = V(); this.free = V(); this.beat = 0; }
  dispose() { this.hawk.dispose(); }
  // The highest stretch of the forward body: where the feet will come down, and how the skin lies there.
  seat(find) {
    const p = this.mode.python, N = p.rings, h = this.mode.danger; if (find) { let best = -9; for (let i = 0; i <= N; i++) { const q = p.s[i] / p.length; if (q < .14 || q > .5) continue; const v = p.c[i * 3 + 1] + p.r[i] - Math.abs(q - .25) * .8; if (v > best) { best = v; h.s = p.s[i] / p.length; } } }
    let i = 2; while (i < N - 2 && p.s[i] < h.s * p.length) i++; return i;
  }
  plant(i, way) {
    const p = this.mode.python, c = p.c; let ax = c[(i - 2) * 3] - c[(i + 2) * 3], az = c[(i - 2) * 3 + 2] - c[(i + 2) * 3 + 2]; const l = Math.hypot(ax, az) || 1; ax /= l; az /= l; let fx = Math.cos(way), fz = Math.sin(way); const across = Math.sign(fx * -az + fz * ax) || 1; fx = lerp(fx, -az * across, .75); fz = lerp(fz, ax * across, .75); { const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n; } const along = Math.sign(fx * -az + fz * ax) || 1; // one foot either side of the middle, along the body
    this.feet.forEach((f, k) => { let j = i; const off = (k ? -1 : 1) * along * .17 * SIZE, step = off > 0 ? -1 : 1; let d = 0; while (d < Math.abs(off) && j > 1 && j < p.rings - 1) { d += Math.hypot(c[j * 3] - c[(j + step) * 3], c[j * 3 + 2] - c[(j + step) * 3 + 2]); j += step; } Object.assign(f, { r: p.r[j], x: c[j * 3], y: c[j * 3 + 1] + p.r[j], z: c[j * 3 + 2], nx: 0, ny: 1, nz: 0, fx, fy: 0, fz, ax, az, ring: j }); });
    const [a, b] = this.feet; this.goal.set((a.x + b.x) / 2 - fx * .10, Math.max(a.y, b.y) + .90, (a.z + b.z) / 2 - fz * .10);
  }
  // The clearest way through the trunks. Coming in, it also wants to land across the body, and to be seen doing it. `from` is a point, `r` how far to look.
  lane(x, z, r, want, turn, body) { const T = this.mode.terrain, seen = this.mode.view ?? want; let best = -1e9, pick = want; for (let k = 0; k < 28; k++) { const a = want + (k % 2 ? 1 : -1) * Math.ceil(k / 2) / 28 * TAU; let c = 3; for (let d = .8; d <= r; d += .8) c = Math.min(c, T.clearance(x + Math.cos(a) * d, z + Math.sin(a) * d) - .5); const v = Math.min(c, 2.4) * 1.5 - Math.abs(wrap(a - want)) * turn - (body == null ? 0 : Math.abs(Math.cos(a - body)) * 2 + Math.max(0, .15 - Math.cos(a - seen)) * 1.6); if (v > best) { best = v; pick = a; } } return pick; }
  update(dt) {
    const m = this.mode, h = m.danger, w = this.hawk, p = m.python.pos, o = w.o, u = shared.uHawk.value, s = shared.uSun.value, sound = m.sound; h.t -= m.grip && h.state === 'away' ? 0 : dt; h.age = (h.age || 0) + dt; w.drift(dt, (x, z) => Math.max(m.terrain.height(x, z), -.22));
    if (h.state === 'away') { u.w = Math.max(0, u.w - dt * 1.5); if (!m.over && h.t <= 0) { h.state = 'circling'; h.t = h.total = Math.max(5.4, 7.4 - m.time * .008); h.a = Math.random() * TAU; h.age = 0; sound.cry(p.x + Math.cos(h.a) * 16, p.z + Math.sin(h.a) * 16); m.tell('hawk', 'warn'); } return; }
    w.group.visible = w.fluff.visible || true; const was = this.a.copy(w.at); let flap = 0, alt = 15;
    if (h.state === 'circling') {
      const q = 1 - h.t / h.total, r = lerp(13, 1.7, smooth(0, .95, q)); h.a += dt * lerp(.55, 1.5, q); const x = p.x + Math.cos(h.a) * r, z = p.z + Math.sin(h.a) * r; h.x = damp(h.x ?? x, x, 6, dt); h.z = damp(h.z ?? z, z, 6, dt); w.at.set(h.x + s.x / s.y * alt, alt, h.z + s.z / s.y * alt); w.yaw = h.a + Math.PI / 2; w.pitch = .02; w.roll = lerp(.18, .42, q); w.look = this.b.set(p.x, 0, p.z); w.feet = null; flap = smooth(.15, .5, noise(m.time * .7, 6)) * .6; Object.assign(o, { spread: 1, raise: .16, tail: .55, legs: 0, jaw: h.age < 1.1 ? .8 : 0, twist: 0 }); u.w = Math.min(.86, u.w + dt); m.exposed = lerp(m.exposed ?? 1, 1 - m.cover, 1 - Math.exp(-4 * dt));
      if (h.t <= 0) { if (m.cover > .5) this.miss(); else { h.state = 'diving'; h.t = STOOP; h.from = w.at.clone(); const i = this.seat(true), c = m.python.c; h.way = this.lane(c[i * 3], c[i * 3 + 2], 9, m.view ?? h.a, .1, Math.atan2(c[i * 3 + 5] - c[i * 3 - 1], c[i * 3 + 3] - c[i * 3 - 3])); sound.cry(h.x, h.z); sound.stoop?.(p.x, p.z); } }
    } else if (h.state === 'diving') {
      const q = clamp(1 - h.t / STOOP), k = q * (1.35 - .35 * q * q), way = h.way + Math.PI, flare = smooth(.60, .84, q); this.plant(this.seat(), way); const E = this.goal, C = this.b.set(E.x + Math.cos(h.way) * 8, E.y + 6.2, E.z + Math.sin(h.way) * 8), f = h.from, e = 1 - k; w.at.set(e * e * f.x + 2 * k * e * C.x + k * k * E.x, e * e * f.y + 2 * k * e * C.y + k * k * E.y, e * e * f.z + 2 * k * e * C.z + k * k * E.z);
      const vx = w.at.x - was.x, vy = w.at.y - was.y, vz = w.at.z - was.z, vh = Math.hypot(vx, vz); if (dt) { w.yaw += wrap(lerp(0, 1, q > .5 ? 1 : 0) ? way - w.yaw : Math.atan2(vz, vx) - w.yaw) * (1 - Math.exp(-9 * dt)); w.pitch = damp(w.pitch, lerp(Math.atan2(vy, vh), .66, flare), lerp(9, 16, flare), dt); } w.roll = damp(w.roll, 0, 7, dt); w.look = this.c.set(E.x, E.y - .9, E.z);
      const near = m.terrain.clearance(E.x, E.z); Object.assign(o, { spread: lerp(lerp(1, .12, smooth(0, .22, q)), lerp(.55, 1, smooth(.5, 2.4, near)), flare), raise: lerp(lerp(.16, .02, smooth(0, .2, q)), 1.0, flare), tail: lerp(.55 * (1 - smooth(0, .2, q)), 1, flare), legs: smooth(.56, .82, q), open: -.32, jaw: smooth(.7, .9, q) * .7, twist: flare * .35 }); flap = flare * .25; if (q < .6) w.phase = .3; else if (q - dt / STOOP < .6) sound.wing?.(p.x, p.z, 1.3);
      const safe = m.cover > .5 || m.over; w.feet = this.feet; w.grasp = safe ? 0 : smooth(.90, 1, q); u.w = .9;
      if (safe && q > .66) this.miss(true); else if (h.t <= 0) { h.state = 'holding'; h.t = HOLD; m.struck = .5; m.jolt = .5; m.energy -= 50; sound.thud(); this.hurt(); w.shed(E.x, E.y, E.z); m.tell('hawk', 'hit'); }
    } else if (h.state === 'holding') { // both feet stay exactly where they took hold; the body rides above them on beating wings
      const q = 1 - h.t / HOLD, way = h.way + Math.PI; this.plant(this.seat(), way); const E = this.goal; w.feet = this.feet; w.grasp = 1; flap = .62; const pull = Math.sin(q * 17), side = Math.sin(q * 11 + 1); w.at.set(E.x - Math.sin(way) * side * .05, E.y + .05 * pull * (1 - q) + q * q * .10, E.z + Math.cos(way) * side * .05); w.yaw += wrap(way - w.yaw) * (1 - Math.exp(-14 * dt)); w.pitch = damp(w.pitch, .42 + .08 * pull, 14, dt); w.roll = damp(w.roll, side * .12, 10, dt); w.look = this.c.set(E.x + Math.cos(way) * .5, E.y - .95, E.z + Math.sin(way) * .5); Object.assign(o, { raise: .66, tail: .85, legs: 1, jaw: .75, twist: .1, spread: lerp(.6, 1, smooth(.5, 2.4, m.terrain.clearance(E.x, E.z))) }); u.w = .9;
      if (h.t <= 0) { this.free.set(Math.cos(way) * 1.5, 2.6, Math.sin(way) * 1.5); this.go(3.4, way); }
    } else {
      const q = h.age, v = this.free, turn = clamp(wrap(h.out - w.yaw), -1, 1), fast = lerp(2.5, 9.5, smooth(0, 1.7, q)); w.yaw += turn * (1 - Math.exp(-2.6 * dt)); const vx = Math.cos(w.yaw) * fast, vz = Math.sin(w.yaw) * fast, k = 1 - Math.exp(-3.4 * dt); v.x += (vx - v.x) * k; v.z += (vz - v.z) * k; v.y += ((h.high ? .2 : 4.8) - v.y) * k; w.at.addScaledVector(v, dt); const floor = m.terrain.groundHeight(w.at.x, w.at.z) + 2.5; if (!h.high && w.at.y < floor && h.sheer) { w.at.y = damp(w.at.y, floor, 10, dt); v.y = Math.max(v.y, 1); }
      flap = h.high ? .1 : lerp(.95, .6, smooth(.4, 1.8, q)); w.pitch = damp(w.pitch, h.high ? .02 : lerp(.55, .26, smooth(.2, 1.4, q)), 6, dt); w.roll = damp(w.roll, -turn * .55, 5, dt); w.look = null; w.grasp = damp(w.grasp || 0, 0, 40, dt); if (w.grasp < .03) w.feet = null; Object.assign(o, { spread: 1, raise: .14, tail: lerp(.8, .25, smooth(0, 1, q)), legs: 1 - smooth(.15, 1, q), open: .5, jaw: q < .5 ? .5 : 0, twist: 0 }); u.w = Math.max(0, .85 * (1 - smooth(1, 3, q)));
      if (h.t <= 0) { w.group.visible = false; u.w = 0; m.danger = { state: 'away', t: Math.max(15, 30 - m.time * .05) * (.8 + Math.random() * .4) }; m.tell('hawk', 'clear'); return; }
    }
    // Wingbeats: slow and shallow aloft, deep and quick near the ground. The body sinks a little as the wings rise.
    w.power = damp(w.power, flap, 9, dt); const rate = w.at.y > 11 ? 2.6 : 3.5, before = w.phase; w.phase += dt * rate * TAU * smooth(.02, .15, w.power + (h.state === 'diving' ? 0 : .1)); if (Math.floor(before / TAU) !== Math.floor(w.phase / TAU) && w.power > .3) sound.wing?.(w.at.x, w.at.z, w.power); const bob = -.09 * w.power * Math.cos(w.phase - .5); w.at.y += bob; w.pose(dt); w.at.y -= bob;
    const low = smooth(1.2, 5, w.at.y); u.x = w.at.x - s.x / s.y * w.at.y; u.y = w.at.z - s.z / s.y * w.at.y; u.z = Math.PI / 2 - w.yaw; u.w *= lerp(.45, 1, low); shared.uWing.value.set(o.spread, o.tail, lerp(3.05, 3.6, low), lerp(.02, .06, low));
  }
  go(t, way, high) { const h = this.mode.danger, w = this.hawk; h.state = 'leaving'; h.t = t; h.age = 0; h.high = high; h.out = high ? way : this.lane(w.at.x, w.at.z, 11, way, .7); }
  miss(low) { const m = this.mode, h = m.danger, w = this.hawk; if (!m.over) { m.score += 15; m.evaded++; m.tell('score'); m.tell('hawk', 'safe'); } if (low) { const f = this.goal, d = this.b.subVectors(f, w.at); d.y *= .35; this.free.copy(d.setLength(7.5)); h.sheer = true; this.go(3, h.way + Math.PI); } else { this.free.set(Math.cos(w.yaw) * 7, 0, Math.sin(w.yaw) * 7); this.go(2.8, w.yaw, true); } }
  // Eight claws go in: small deep holes that bleed, not a tear.
  hurt() { const m = this.mode, B = m.crocs.blood; for (const f of this.feet) { B.spurt(f.x, f.y, f.z, Math.cos(m.danger.way) * -.6, Math.sin(m.danger.way) * -.6, 7); B.mark(f.x + (Math.random() - .5) * .9, f.z + (Math.random() - .5) * .9, .05 + Math.random() * .05); } B.open(m.python.s[this.feet[0].ring] * .5 + m.python.s[this.feet[1].ring] * .5, .04, .30, .6, -1); }
}
