import * as THREE from 'three';
import { Prey } from './critters.js';
import { Animal, Assembly, PASS, blend, blob, both, capsule, define, eyeball, foot, limb, sculpt } from './animals.js';
import { jungle } from './shading.js';
import { TAU, clamp, lerp, noise, smooth } from './util.js';

const vec = () => new THREE.Vector3(), mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], bump = (v, at, w) => Math.exp(-(((v - at) / w) ** 2));
const shape = (p, n, ix, c) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); if (c) g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g; };
// A tapering tube running back along -z.
function tail(z0, z1, rows, sides, r, y, flat = 1) {
  const p = [], n = [], ix = []; for (let i = 0; i <= rows; i++) { const t = i / rows, z = lerp(z0, z1, t), q = r(t), c = y(t), slope = (r(Math.min(1, t + .01)) - r(Math.max(0, t - .01))) / ((z0 - z1) * .02); for (let k = 0; k <= sides; k++) { const a = k / sides * TAU; p.push(Math.cos(a) * q, c + Math.sin(a) * q * flat, z); const l = Math.hypot(1, slope); n.push(Math.cos(a) / l, Math.sin(a) / l, slope / l); if (i < rows && k < sides) { const u = i * (sides + 1) + k, v = u + sides + 1; ix.push(u, v, u + 1, u + 1, v, v + 1); } } }
  return shape(p, n, ix);
}
// A thin cone from a to b, for claws, spines and bills.
function spike(out, a, b, r, sides = 5, flat = 1) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(); d.normalize(); const x = new THREE.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), y = d.clone().cross(x), base = out.p.length / 3;
  for (let i = 0; i <= 3; i++) for (let k = 0; k <= sides; k++) { const t = i / 3, w = k / sides * TAU, u = Math.cos(w), v = Math.sin(w) * flat, q = r * (1 - t) ** .8 + .0002; out.p.push(A.x + d.x * l * t + (x.x * u + y.x * v) * q, A.y + d.y * l * t + (x.y * u + y.y * v) * q, A.z + d.z * l * t + (x.z * u + y.z * v) * q); out.n.push(x.x * u + y.x * v, x.y * u + y.y * v, x.z * u + y.z * v); if (i < 3 && k < sides) { const o = base + i * (sides + 1) + k, w2 = o + sides + 1; out.ix.push(o, o + 1, w2, o + 1, w2 + 1, w2); } }
}
const bag = () => ({ p: [], n: [], ix: [], c: [] });

/* ---------- Lizard: a crested garden lizard, long legged and long tailed, fire red about the head. ---------- */
// Bones: 0 hips, 1 chest, 2 head, 3 throat, then per side (4 / 10): thigh, shank, foot, arm, forearm, hand, and 16..22 the tail.
const L = { thigh: .092, shank: .092, arm: .066, fore: .07, tail: 7, root: -.2, seg: .115 }, CREST = 26;
function lizard() {
  const A = new Assembly(), hips = blob([0, .064, -.13], [.044, .038, .1]), belly = blob([0, .062, -.02], [.06, .046, .13]), chest = blob([0, .068, .085], [.052, .047, .085]), neck = capsule([0, .076, .12], [0, .088, .2], .038, .033), skull = blob([0, .096, .235], [.043, .035, .06], .05), snout = capsule([0, .09, .262], [0, .078, .326], .03, .0135), jowl = both((s) => blob([s * .03, .079, .213], [.02, .024, .034])), brow = both((s) => blob([s * .027, .119, .25], [.013, .011, .032])), stub = capsule([0, .06, -.18], [0, .054, -.27], .03, .024);
  const sdf = (x, y, z) => { let d = blend(hips(x, y, z), belly(x, y, z), .06); d = blend(d, chest(x, y, z), .05); d = blend(d, stub(x, y, z), .03); d = blend(d, neck(x, y, z), .035); d = blend(d, skull(x, y, z), .025); d = blend(d, snout(x, y, z), .022); for (const e of jowl) d = blend(d, e(x, y, z), .014); for (const e of brow) d = blend(d, e(x, y, z), .010); const ax = Math.abs(x);
    d += .0035 * bump(y, .0755 + .012 * smooth(.29, .2, z), .0032) * smooth(.205, .225, z); d += .007 * Math.exp(-((Math.hypot(ax - .037, y - .094, z - .190) / .0095) ** 2)); d -= .003 * smooth(.012, .0, ax) * smooth(.075, .1, y) * smooth(-.2, .1, z); return d + noise(x * 60, z * 50 + y * 40) * .0009; };
  const olive = [.30, .20, .062], tan = [.52, .37, .15], dark = [.075, .042, .018], fire = [.66, .105, .018], cream = [.66, .55, .32];
  const back = (x, y, z) => {
    const ax = Math.abs(x), n = noise(x * 60 + 3, z * 46 + y * 30), up = smooth(.05, .09, y); let c = mix3(tan, olive, clamp(up * .7 + .2 + n * .35)); const bar = smooth(.25, .6, Math.sin(z * 58 + Math.abs(noise(z * 12, 4)) * 1.4 - ax * 16) + n * .4) * smooth(.052, .075, y) * smooth(.12, .0, z) * smooth(-.92, -.6, z); c = mix3(c, dark, bar * .72);
    c = mix3(c, cream, bump(ax, .034, .0062) * smooth(.06, .085, y) * smooth(.12, .06, z) * smooth(-.24, -.14, z) * .5); c = mix3(c, cream, smooth(.045, .024, y) * smooth(-.6, -.2, z)); return mix3(c, mix3(tan, olive, .3 + n * .4), smooth(-.35, -.7, z) * .5);
  };
  const paint = (x, y, z) => {
    const ax = Math.abs(x), n = noise(x * 50 + 9, z * 50 + y * 40); let c = back(x, y, z); c = mix3(c, mix3(fire, [.80, .22, .03], clamp(.4 + n)), smooth(.02, .17, z + n * .03) * smooth(.03, .06, y + smooth(.1, .2, z) * .05)); c = mix3(c, [.42, .05, .02], smooth(.105, .13, y) * smooth(.18, .24, z) * .5);
    c = mix3(c, dark, .9 * Math.exp(-((Math.hypot(ax - .036, (y - .080) * 1.1, z - .172) / .020) ** 2))); const dx = z - .252, dy = y - .1045, e = Math.hypot(dx, dy); if (ax > .02 && z > .2) c = mix3(c, dark, smooth(.35, .8, Math.sin(Math.atan2(dy, dx) * 8)) * smooth(.012, .017, e) * smooth(.040, .024, e) * .85);
    c = mix3(c, dark, bump(y, .0755 + .012 * smooth(.29, .2, z), .0022) * smooth(.21, .23, z) * .9); if (Math.hypot(ax - .037, y - .094, z - .190) < .0095) c = [.045, .012, .008]; if (Math.hypot(ax - .009, y - .088, z - .333) < .0042) c = [.01, .004, .002]; return c;
  };
  const weigh = (x, y, z) => z < -.2 ? [0, 16, smooth(-.2, -.27, z)] : z < .1 ? (z > .045 && y < .05 ? [1, 3, 0] : [0, 1, smooth(-.12, .07, z)]) : y < .072 && z < .25 && z > .13 ? [1, 2, smooth(.12, .2, z)] : [1, 2, smooth(.13, .21, z)];
  A.add(sculpt(sdf, paint, [-.08, .005, -.275], [.08, .15, .36], .0072), 0, 0, { weigh });
  A.add(sculpt(blob([0, .062, .185], [.021, .023, .05], .12), (x, y, z) => mix3(fire, [.86, .34, .07], .5 + .5 * noise(x * 80, z * 80)), [-.035, .03, .12], [.035, .095, .25], .0075), 3, 0); // the throat fan, hidden until it fills
  A.add(tail(-.235, L.root - L.seg * L.tail, 54, 12, (t) => lerp(.0245, .0016, t ** .72), () => .056), 0, 0, { color: (x, y, z) => back(x * .9, .056 + (y - .056) * 1.5, z), weigh: (x, y, z) => { const q = (L.root - z) / L.seg, i = Math.min(L.tail - 1, Math.floor(q)), f = smooth(.55, 1, q - i); return i < L.tail - 1 ? [16 + i, 17 + i, f * .5 + (q - i > .999 ? .5 : 0)] : [16 + i, 16 + i, 0]; } });
  both((s) => A.add(eyeball(.0135, [.0305, .1045, .252], s, 1.2, .16), 2, 1));
  const spines = bag(); for (let i = 0; i < CREST; i++) { const t = i / (CREST - 1), z = lerp(.205, -.17, t), h = lerp(.034, .007, t ** .55); let y = .14; while (sdf(0, y, z) > 0 && y > .06) y -= .0015; spike(spines, [0, y - .004, z], [0, y + h * .8, z - h * .75], .0052 * (1 - .4 * t), 4); }
  A.add(shape(spines.p, spines.n, spines.ix), 0, 3, { color: (x, y, z) => mix3([.78, .34, .10], [.30, .17, .06], smooth(.15, -.1, z)), weigh });
  const leg = (x, y, z, nx, ny) => { const n = noise(z * 60, x * 60); return mix3(mix3(mix3(tan, olive, .5 + n * .5), dark, smooth(.3, .8, Math.sin(z * 120 + n * 2)) * .55), cream, smooth(-.2, -.9, ny) * .7); }, fingers = (list, r) => { const claws = bag(); for (const [a, l] of list) spike(claws, [Math.sin(a) * l * .96, .0005, Math.cos(a) * l * .96], [Math.sin(a) * (l + .012), -.005, Math.cos(a) * (l + .012)], r * .8, 4); return [...foot(list, r, 0, .8), shape(claws.p, claws.n, claws.ix)]; };
  A.add(limb(L.thigh, [.022, .0275, .0235, .0145], .92, 11), [4, 10], 2, { color: leg }); A.add(limb(L.shank, [.0145, .0185, .0135, .0082], 1, 10), [5, 11], 2, { color: leg }); for (const g of fingers([[-.75, .034], [-.36, .05], [-.05, .066], [.24, .082], [.72, .046]], .0042)) A.add(g, [6, 12], 2, { color: leg }); A.add(limb(.022, [.0082, .009, .007], .7, 8), [6, 12], 2, { color: leg });
  A.add(limb(L.arm, [.0175, .0185, .012], 1, 10), [7, 13], 2, { color: leg }); A.add(limb(L.fore, [.0115, .0135, .0072], 1, 9), [8, 14], 2, { color: leg }); for (const g of fingers([[-.85, .03], [-.4, .04], [0, .045], [.4, .042], [.85, .03]], .0036)) A.add(g, [9, 15], 2, { color: leg }); A.add(limb(.014, [.0072, .008, .006], .7, 8), [9, 15], 2, { color: leg });
  return A.done();
}
const lizardSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), { tag: 'lizard', gulp: true, ...PASS, fragmentHead: PASS.fragmentHead + /* glsl */`
vec2 zAt() { return vKind.x < .5 ? vec2(atan(vRest.x, vRest.y - .06) * 8.6 * (1. + .4 * smoothstep(.16, .24, vRest.z)) + aNoise(vRest * 34.) * .5, vRest.z * 158. + aNoise(vRest * 30. + 5.) * .9) : vec2(atan(vRest.x, vRest.y) * 4.2, vRest.z * 220.); }
float zScale(vec2 p) { p.x += .5 * mod(floor(p.y), 2.); vec2 f = fract(p) - .5; return smoothstep(.5, .3, abs(f.x)) * (.62 - .5 * f.y) * smoothstep(-.5, -.34, f.y) + .38 * exp(-pow(f.x / .09, 2.)) * smoothstep(.45, -.3, f.y); }`,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy); vec3 iris = mix(vec3(.45, .15, .02), vec3(.13, .035, .008), aNoise(vec3(atan(e.y, e.x) * 7., r * 8., 1.))); diffuseColor.rgb = mix(vec3(.003), iris, smoothstep(.29, .33, r)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .42, .1), smoothstep(.06, .0, abs(r - .345)) * .8); vec2 q = vec2(atan(e.y, e.x) * 3.2, r * 9.); vec3 lid = mix(vec3(.50, .13, .03), vec3(.09, .03, .012), smoothstep(.2, .7, sin(q.x * 2.5))) * (.65 + .5 * aNoise(vec3(q * 2.5, 3.))); float shut = smoothstep(.60, .66, r); diffuseColor.rgb = mix(diffuseColor.rgb, lid, max(shut, step(e.z, 0.))); roughnessFactor = mix(.03, .6, shut); }
    else { float f = aFine(150.), s = vKind.x < 2.5 ? zScale(zAt()) : .7; diffuseColor.rgb *= mix(1., .60 + .62 * s, f) * (.85 + .3 * aNoise(vRest * 90.)); roughnessFactor = mix(.55, .40, s);
      if (uGulp.w > 0.) { vec3 gv = jWorld() - uGulpAt; float wet = smoothstep(1.1, .7, length(gv)) * smoothstep(.55, .2, -dot(gv, uGulp.xyz)) * uGulp.w; diffuseColor.rgb *= 1. - .35 * wet; roughnessFactor = mix(roughnessFactor, .18, wet); } }`,
  normal: 'if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5)) { float f = aFine(150.); if (f > 0.) normal = aBump(normal, zScale(zAt()) * .0016 * f); }',
  end: 'if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .35);' });
define('lizard', () => ({ g: lizard(), m: lizardSkin(), bones: 23 }));

// Shared by the animals here: a joint turned about a point of the one before it.
class Creature extends Animal {
  constructor(kind) { super(kind); this.j = Array.from({ length: 7 }, vec); this.f = Array.from({ length: 7 }, () => new THREE.Matrix4()); this.t = new THREE.Matrix4(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.none = new THREE.Matrix4(); }
  about(out, parent, p, x, y, z) { const t = this.t; out.makeRotationFromEuler(this.e.set(x, y, z, 'YXZ')).multiply(t.makeTranslation(-p[0], -p[1], -p[2])); return out.premultiply(t.makeTranslation(p[0], p[1], p[2])).premultiply(parent); }
}
const stepOf = (phase, reach, lift) => { const q = (phase / TAU % 1 + 1) % 1; return q < .5 ? [lerp(reach, -reach, q * 2), 0, 0] : [lerp(-reach, reach, smooth(0, 1, q * 2 - 1)), Math.sin((q * 2 - 1) * Math.PI) * lift, 1]; };
export class Lizard extends Creature {
  constructor() { super('lizard'); this.line = Array.from({ length: L.tail + 1 }, vec); this.S = [vec(), vec(), vec(), vec()]; }
  // stride: phase of the gait; run 0..1; rise: up on its arms; whip: the tail lashing; slack: held in a mouth, legs trailing.
  pose({ t = 0, stride = 0, run = 0, rise = 0, look = 0, nod = 0, fan = 0, turn = 0, breath = 0, whip = 0, slack = 0 }) {
    const [hip, chest, head, throat] = this.f, sway = Math.sin(stride) * .30 * run, up = .012 + .03 * run - .014 * (1 - run) * (1 - rise) + slack * .02, [h, a, b, pole] = this.j;
    this.about(hip, this.none.makeTranslation(0, up, 0), [0, .06, -.14], -.05 * run - rise * .16, sway, 0); this.about(chest, hip, [0, .064, -.02], breath - rise * .16, -sway * 1.7 + turn * .5, 0); this.about(head, chest, [0, .082, .15], rise * .10 - nod, sway * .9 + turn * .5 + look, look * -.15); this.about(throat, head, [0, .09, .2], 0, 0, 0); const full = .55 + fan * .95; throat.multiply(this.t.makeTranslation(0, .078 * (1 - full), 0)).multiply(this.none.makeScale(1, full, 1)); this.none.identity();
    this.bones[0].matrix.copy(hip); this.bones[1].matrix.copy(chest); this.bones[2].matrix.copy(head); this.bones[3].matrix.copy(throat);
    for (const s of [1, -1]) {
      const at = s > 0 ? 4 : 10, hind = stepOf(stride + (s > 0 ? 0 : Math.PI) + 1.57, .085, .035), fore = stepOf(stride + (s > 0 ? Math.PI : 0) + 1.57, .07, .03), kick = Math.sin(t * 25 + s * 1.4) * whip;
      h.set(s * .033, .058, -.135).applyMatrix4(hip); a.set(s * lerp(.112, .1, run), .012 + hind[1] * run, -.115 + hind[0] * run - .02 * (1 - run)); if (slack) { b.set(s * (.05 + .015 * kick), .045, -.27 + .04 * kick).applyMatrix4(hip); a.lerp(b, slack); } pole.set(s * .55, 1, .75 - slack); this.reach(at, h, a, L.thigh, L.shank, pole); b.set(a.x + s * .05, a.y - .004 - hind[1] * run * .35, a.z + .055); if (slack) b.lerp(pole.set(s * .05, .03, -.36).applyMatrix4(hip), slack); this.lay(at + 2, a, b);
      h.set(s * .036, .062, .105).applyMatrix4(chest); a.set(s * lerp(.102, .09, run), .010 + fore[1] * run, .135 + fore[0] * run); if (slack) { b.set(s * (.055 + .02 * kick), .035, .0 + .03 * kick).applyMatrix4(chest); a.lerp(b, slack); } pole.set(s * .9, .5, -.8); this.reach(at + 3, h, a, L.arm, L.fore, pole); b.set(a.x + s * .03, a.y - .003 - fore[1] * run * .4, a.z + .05); if (slack) b.lerp(pole.set(s * .06, .02, -.09).applyMatrix4(chest), slack); this.lay(at + 5, a, b);
    }
    // The tail: lies in a loose curve on the ground, lifts and swings when it runs, lashes when it is caught.
    const P = this.line, back = b.set(0, 0, -1).transformDirection(hip); P[0].set(0, .056, L.root).applyMatrix4(hip); let yaw = Math.atan2(back.x, -back.z), drop = Math.asin(clamp(back.y, -1, 1));
    for (let i = 1; i <= L.tail; i++) { const q = i / L.tail; yaw += (Math.sin(stride - i * .85) * .34 * run + (1 - run) * (1 - slack) * (.16 * Math.sin(i * .9 + 1 + this.curl) + turn * .1)) + Math.sin(t * 21 - i * 1.1) * .42 * whip; const low = .058 * (1 - q) ** 1.1 + .006, rest = lerp((low - P[i - 1].y) / L.seg, .10 * (1 - q * 1.4), run); drop = lerp(clamp(rest, -.5, .3), -.10 * i * .55 + Math.sin(t * 17 - i) * .25 * whip, slack); P[i].set(P[i - 1].x + Math.sin(yaw) * Math.cos(drop) * L.seg, P[i - 1].y + Math.sin(drop) * L.seg, P[i - 1].z - Math.cos(yaw) * Math.cos(drop) * L.seg); if (!slack) P[i].y = Math.max(P[i].y, low); }
    const [X, Y, Z, U] = this.S; U.set(0, 1, 0); for (let i = 0; i < L.tail; i++) { Z.subVectors(P[i], P[i + 1]).normalize(); X.crossVectors(U, Z).normalize(); Y.crossVectors(Z, X); this.bones[16 + i].matrix.makeBasis(X, Y, Z).setPosition(P[i]).multiply(this.t.makeTranslation(0, -.056, -(L.root - L.seg * i))); }
  }
  curl = Math.random() * 6;
}

/* ---------- Bird: a hooded pitta, a plump, bright bird of the forest floor. ---------- */
// Bones: 0 body, 1 head, 2 tail, then per side (3 / 9): shin, tarsus, foot, folded wing, arm, hand.
const B = { shin: .085, tarsus: .105, arm: .105, lean: .5 }, LC = Math.cos(B.lean), LS = Math.sin(B.lean);
const GREEN = [.045, .165, .045], TEAL = [.05, .27, .14], AZURE = [.05, .42, .66], RED = [.55, .02, .012], INK = [.012, .012, .014], RUST = [.24, .075, .018];
// One feather lying flat: root, direction, length and width, with its shaft raised a little.
function feather(o, root, dir, up, len, width, tint, curve = .1) {
  const D = new THREE.Vector3(...dir).normalize(), U = new THREE.Vector3(...up), S = U.clone().cross(D).normalize(), base = o.p.length / 3, rows = 5, N = S.clone().cross(D).multiplyScalar(-1); if (N.dot(U) < 0) N.negate();
  for (let i = 0; i <= rows; i++) { const t = i / rows, w = width * .5 * Math.min(1, .35 + t * 3) * (t > .6 ? Math.sqrt(Math.max(.02, 1 - ((t - .6) / .4) ** 2)) : 1), sag = -curve * len * t * t; for (const e of [-1, 0, 1]) { o.p.push(root[0] + D.x * len * t + S.x * w * e + U.x * (sag + (e ? 0 : .0022)), root[1] + D.y * len * t + S.y * w * e + U.y * (sag + (e ? 0 : .0022)), root[2] + D.z * len * t + S.z * w * e + U.z * (sag + (e ? 0 : .0022))); const n = N.clone().addScaledVector(S, e * .35).normalize(); o.n.push(n.x, n.y, n.z); o.c.push(...tint(t, e)); } if (i < rows) for (const e of [0, 1]) { const a = base + i * 3 + e; o.ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); } }
}
function bird() {
  const A = new Assembly(), body = blob([0, .2, -.005], [.079, .074, .145], B.lean), breast = blob([0, .218, .062], [.074, .08, .08], .3), belly = blob([0, .165, .0], [.062, .062, .085], .3), neck = capsule([0, .25, .085], [0, .312, .125], .058, .05), head = blob([0, .327, .14], [.05, .047, .06]), rump = capsule([0, .155, -.09], [0, .118, -.165], .046, .02), thigh = both((s) => blob([s * .036, .142, -.012], [.031, .045, .036]));
  const sdf = (x, y, z) => { let d = blend(body(x, y, z), breast(x, y, z), .05); d = blend(d, belly(x, y, z), .05); d = blend(d, rump(x, y, z), .05); d = blend(d, neck(x, y, z), .045); d = blend(d, head(x, y, z), .03); for (const e of thigh) d = blend(d, e(x, y, z), .025); return d + noise(x * 40, z * 40 + y * 30) * .0016; };
  const paint = (x, y, z) => {
    const n = noise(x * 60, z * 50 + y * 40) * .012, along = (y - .2) * LS + z * LC + n, deep = (y - .2) * LC - z * LS + n; let c = mix3(TEAL, GREEN, smooth(-.03, .035, deep)); c = mix3(c, AZURE, smooth(-.09, -.14, along) * smooth(-.02, .02, deep) * .85); c = mix3(c, RED, smooth(.03, .005, along - deep * .12) * smooth(-.012, -.034, deep)); c = mix3(c, INK, .85 * bump(along, .022, .02) * smooth(-.05, -.065, deep) * smooth(.045, .02, Math.abs(x)));
    c = mix3(c, INK, smooth(.103, .118, along + .03 * smooth(0, -.06, deep))); return mix3(c, RUST, smooth(.342, .352, y + n * .5 - .03 * smooth(.13, .18, z)) * smooth(.205, .17, z));
  };
  A.add(sculpt(sdf, paint, [-.12, .06, -.22], [.12, .40, .22], .0105), 0, 0, { weigh: (x, y, z) => { const l = (y - .2) * LS + z * LC; return l > .06 ? [0, 1, smooth(.07, .135, l)] : null; } });
  both((s) => A.add(eyeball(.0135, [.0405, .335, .165], s, 1.12, .06), 1, 1));
  const bill = bag(); spike(bill, [0, .326, .182], [0, .316, .262], .0125, 8, .95); spike(bill, [0, .317, .182], [0, .311, .25], .0095, 8, .7); A.add(shape(bill.p, bill.n, bill.ix), 1, 2, { color: () => [.022, .018, .018] });
  const shin = (x, y, z) => mix3(TEAL, [.34, .13, .10], smooth(.045, .062, z)), skin = () => [.36, .15, .115]; A.add(limb(B.shin, [.030, .027, .012, .0065], 1, 9), [3, 9], 0, { color: shin }); A.add(limb(B.tarsus, [.0066, .0056, .0062], 1, 8), [4, 10], 2, { color: skin });
  const toes = bag(); for (const [a, l] of [[-.5, .046], [0, .058], [.5, .046], [Math.PI, .036]]) spike(toes, [Math.sin(a) * l * .92, 0, Math.cos(a) * l * .92], [Math.sin(a) * (l + .012), -.004, Math.cos(a) * (l + .012)], .0032, 4); for (const g of [...foot([[-.5, .046], [0, .058], [.5, .046], [Math.PI, .036]], .0048, 0, .75), shape(toes.p, toes.n, toes.ix)]) A.add(g, [5, 11], 2, { color: skin });
  // The wing at rest lies along the side, its tips crossing over the rump.
  both((s) => { const fold = blob([s * .069, .208, -.012], [.020, .054, .115], .56), tip = capsule([s * .062, .165, -.075], [s * .030, .118, -.168], .021, .006); A.add(sculpt((x, y, z) => blend(fold(x, y, z), tip(x, y, z), .03), (x, y, z) => { const l = (y - .2) * LS + z * LC, d = (y - .2) * LC - z * LS, n = noise(y * 70, z * 60) * .008; let c = mix3(GREEN, [.03, .11, .045], .5 + n * 40); c = mix3(c, AZURE, smooth(.026, .034, l + n) * smooth(.085, .07, l) * smooth(.035, .018, d)); c = mix3(c, INK, smooth(-.055, -.075, l + n) * smooth(.012, -.004, d)); return mix3(c, [.72, .74, .72], bump(l, -.112, .009) * smooth(.012, -.004, d) * .8); }, [Math.min(s * .02, s * .1) - .012, .09, -.19], [Math.max(s * .02, s * .1) + .012, .28, .11], .0095), s > 0 ? 6 : 12, 4); });
  // The wing in use: long feathers in a fan from the hand, shorter ones along the arm, and the coverts over their roots.
  both((s) => {
    const arm = bag(), hand = bag(), up = [0, 1, 0], under = [0, -1, 0], dusk = (a, tip) => (t, e) => mix3(a, tip, smooth(.75, 1, t) * .6 + (e ? .12 : 0)), flight = (t, e) => mix3(mix3(INK, [.07, .075, .08], e ? .7 : 0), [.80, .82, .80], bump(t, .52, .16)), gap = [.028, .06, .045];
    for (let i = 0; i < 8; i++) { const q = i / 7; feather(arm, [s * lerp(.0, .115, q), -.002 - i * .0004, -.018], [s * lerp(-.18, .22, q), -.03, -1], up, .128 + .012 * q, .036, dusk([.03, .055, .05], [.03, .13, .10])); }
    for (let i = 0; i < 9; i++) { const q = i / 8, a = lerp(.24, 1.36, q ** .9); feather(hand, [s * lerp(.0, .068, q), -.002 - i * .0005, -.012 + .008 * q], [s * Math.sin(a), 0, -Math.cos(a)], up, lerp(.142, .172, Math.sin(q * 2.2)), .034, flight, .14); }
    for (let i = 0; i < 9; i++) { const q = i / 8; feather(arm, [s * lerp(-.01, .118, q), .006, -.002], [s * lerp(-.1, .15, q), -.05, -1], up, .072, .033, () => gap, .16); feather(arm, [s * lerp(-.01, .118, q), .010, .012], [s * lerp(-.1, .15, q), -.09, -1], up, .046, .03, (t) => mix3(AZURE, GREEN, smooth(1, .4, t) * .2), .2); feather(arm, [s * lerp(-.01, .118, q), -.008, .004], [s * .05, .03, -1], under, .062, .03, () => [.06, .065, .065], .1); }
    for (let i = 0; i < 6; i++) { const q = i / 5, a = lerp(.2, 1.0, q); feather(hand, [s * lerp(.0, .06, q), .007, .004], [s * Math.sin(a), -.05, -Math.cos(a)], up, .06, .028, () => [.02, .035, .03], .16); }
    // Closed, the same feathers lie one over the next along the side.
    const shut = bag(), skin = (l, d) => { const y = .2 + l * LS + d * LC, z = l * LC - d * LS; let x = .13; const f = blob([.069, .208, -.012], [.020, .054, .115], .56), tp = capsule([.062, .165, -.075], [.030, .118, -.168], .021, .006); while (x > .0 && blend(f(x, y, z), tp(x, y, z), .03) > 0) x -= .0012; return x > .004 ? x : null; };
    const laid = (l0, d0, l1, d1, width, high, tint) => { const rows = 9, base = shut.p.length / 3; let kept = .06; for (let i = 0; i <= rows; i++) { const q = i / rows, l = lerp(l0, l1, q), d = lerp(d0, d1, q), w = width * .5 * Math.min(1, .4 + q * 3) * (q > .7 ? Math.sqrt(Math.max(.03, 1 - ((q - .7) / .3) ** 2)) : 1); for (const e of [-1, 0, 1]) { const x = skin(l, d + e * w * .6) ?? kept - .002; if (!e) kept = x; const D = d + e * w; shut.p.push(s * (x + high + (e ? 0 : .0016)), .2 + l * LS + D * LC, l * LC - D * LS); const n = new THREE.Vector3(s, LC * (e * .3 + .15), -LS * (e * .3 + .15)).normalize(); shut.n.push(n.x, n.y, n.z); shut.c.push(...tint(q, e)); } if (i < rows) for (const e of [0, 1]) { const a = base + i * 3 + e; shut.ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); } } };
    const vary = (i, k) => 1 + .22 * Math.sin(i * 12.9 + k * 7.3), edged = (a, b) => (q, e) => mix3(a, b, .38 + .24 * (e < 0) - .10 * (e > 0) + .16 * q), G2 = [.050, .19, .058], sky = (q, e) => mix3([.035, .15, .06], mix3([.03, .30, .46], AZURE, .45 + .3 * (e < 0)), smooth(.22, .5, q) * smooth(1.05, .9, q));
    for (let i = 0; i < 5; i++) laid(-.045 - i * .006, -.022 + i * .004, -.150 - (4 - i) * .010, -.020 + i * .005, .020, .0012 + i * .0008, (q, e) => mix3(mix3(INK, [.10, .11, .12], e < 0 ? .8 : .1), [.70, .73, .72], bump(q, .42, .12) * .85));
    for (let i = 0; i < 8; i++) laid(-.012 - i * .001, -.030 + i * .0095, -.128 + i * .004, -.016 + i * .0062, .021, .005 + i * .0008, edged([.018, .05, .028], G2));
    for (let i = 0; i < 8; i++) laid(.034, -.034 + i * .0105, -.034 - .012 * vary(i, 1), -.030 + i * .0100, .018 * vary(i, 2), .012 + i * .0006, edged([.028, .10, .042], G2)); for (let i = 0; i < 11; i++) laid(.070, -.028 + i * .0065, .016 + .010 * vary(i, 3), -.031 + i * .0068, .0125 * vary(i, 4), .0165 + i * .0004, sky); for (let i = 0; i < 12; i++) laid(.094, -.020 + i * .0055, .052 + .008 * vary(i, 5), -.026 + i * .0060, .0115 * vary(i, 6), .0195 + i * .0003, edged([.045, .16, .055], G2));
    A.add(shape(shut.p, shut.n, shut.ix, shut.c), s > 0 ? 6 : 12, 3); const at = s > 0 ? 7 : 13; for (const [o, bone] of [[arm, at], [hand, at + 1]]) A.add(shape(o.p, o.n, o.ix, o.c), bone, 3);
    const bone = (len, r) => { const g = limb(len, r, .8, 8); g.rotateY(s * Math.PI / 2); g.translate(0, 0, .006); return g; }; A.add(bone(.112, [.019, .015, .011]), at, 0, { color: () => GREEN }); A.add(bone(.066, [.011, .008, .003]), at + 1, 0, { color: () => [.03, .10, .05] });
  });
  const fan = bag(); for (let i = 0; i < 8; i++) { const q = i / 7 * 2 - 1; feather(fan, [q * .014, .121 - Math.abs(q) * .004, -.155], [q * .22, -.36, -1], [0, 1, -.36], .078, .024, (t, e) => mix3(INK, [.04, .22, .30], smooth(.6, 1, t) * .8 + (e ? .1 : 0)), .05); } A.add(shape(fan.p, fan.n, fan.ix, fan.c), 2, 3);
  return A.done();
}
const birdSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .6 }), { tag: 'bird', gulp: true, ...PASS, fragmentHead: PASS.fragmentHead + /* glsl */`
vec2 pAt() { float up = (vRest.y - .2) * ${LS.toFixed(4)} + vRest.z * ${LC.toFixed(4)}, d = (vRest.y - .2) * ${LC.toFixed(4)} - vRest.z * ${LS.toFixed(4)}; float big = vKind.x > 3.5 ? .55 : 1.; vec2 w = vec2(aNoise(vRest * 40.), aNoise(vRest * 40. + 9.)) - .5; return vKind.x > 3.5 ? vec2(d * 46., up * 52.) + w : vec2(atan(vRest.x, d) * 8.2, up * 92.) + w * 1.7; }
float pBarb() { float up = (vRest.y - .2) * ${LS.toFixed(4)} + vRest.z * ${LC.toFixed(4)}, d = (vRest.y - .2) * ${LC.toFixed(4)} - vRest.z * ${LS.toFixed(4)}; vec3 q = vec3(vRest.x, d, up) + (aNoise(vRest * 55.) - .5) * .012; return aNoise(q * vec3(420., 420., 58.)) * .65 + aNoise(q * vec3(900., 900., 130.)) * .35; }
float pFeather(vec2 p, out vec2 f) { p.x += .5 * mod(floor(p.y), 2.); f = fract(p) - .5; float edge = f.y + .5 - 1.5 * f.x * f.x; return smoothstep(.0, .3, edge) * (.75 - .45 * f.y); }`,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy); diffuseColor.rgb = mix(vec3(.003), vec3(.09, .028, .010), smoothstep(.42, .48, r)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03, .026, .026), max(smoothstep(.80, .88, r), step(e.z, 0.))); roughnessFactor = .03; }
    else if (vKind.x < .5 || vKind.x > 3.5) { vec2 c; float f = aFine(80.), p = pFeather(pAt(), c), barb = pBarb(); diffuseColor.rgb *= mix(1., (.90 + .12 * p) * (.52 + .96 * barb), f) * (.84 + .32 * aNoise(vRest * 26.)); roughnessFactor = .52 + .2 * barb; float azure = smoothstep(.08, .3, vColor.b - vColor.r) * smoothstep(.0, .2, vColor.b - vColor.g); roughnessFactor = mix(roughnessFactor, .3, azure);
      if (uGulp.w > 0.) { vec3 gv = jWorld() - uGulpAt; float wet = smoothstep(1.1, .7, length(gv)) * smoothstep(.5, .16, -dot(gv, uGulp.xyz)) * uGulp.w; diffuseColor.rgb *= 1. - .4 * wet; roughnessFactor = mix(roughnessFactor, .25, wet); } }
    else if (vKind.x > 2.5) { diffuseColor.rgb *= (.84 + .32 * aNoise(vRest * vec3(170., 40., 170.))) * mix(1., .66 + .68 * pBarb(), aFine(90.)); roughnessFactor = .52; }
    else { float ring = abs(fract(vRest.z * 150.) - .5) * 2.; diffuseColor.rgb *= mix(1., .84 + .2 * smoothstep(.0, .3, ring), aFine(150.)); roughnessFactor = .36; }`,
  normal: 'if (vKind.x < .5 || vKind.x > 3.5) { float f = aFine(78.); vec2 c; if (f > 0.) normal = aBump(normal, (pFeather(pAt(), c) * .0004 + pBarb() * .0022) * f); }',
  end: 'if (vKind.x < .5 || vKind.x > 1.5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.3 + .6 * jSunlight) + aLift(diffuseColor.rgb, .6); } if (vKind.x > 2.5 && vKind.x < 3.5) reflectedLight.directDiffuse += diffuseColor.rgb * max(0., dot(-normal, directLight.direction)) * directLight.color * .25;' });
define('bird', () => ({ g: bird(), m: birdSkin(), bones: 15 }));

export class Bird extends Creature {
  constructor() { super('bird'); this.wing = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, LC, -LS), new THREE.Vector3(0, LS, LC)); this.q = new THREE.Matrix4(); }
  // bow: leaning to the ground; air: legs off the ground; open: wings 0..1; beat: phase of the wing stroke.
  pose({ bow = 0, look = 0, nod = 0, tilt = 0, air = 0, open = 0, beat = 0, power = 1, crouch = 0, flick = 0, breath = 0, trail = 0 }) {
    const [body, head, fan] = this.f, [h, a, b, pole] = this.j, q = this.q, t = this.t, low = -.05 * crouch - .035 * bow; this.about(body, this.none.makeTranslation(0, low, 0), [0, .15, -.01], bow * .92 + breath, 0, 0); this.none.identity(); this.about(head, body, [0, .262, .092], nod, look, tilt); this.about(fan, body, [0, .13, -.14], flick, 0, 0);
    this.bones[0].matrix.copy(body); this.bones[1].matrix.copy(head); this.bones[2].matrix.copy(fan); const flap = Math.sin(beat), rising = Math.cos(beat) > 0 ? 1 : 0, lift = Math.cos(beat);
    for (const s of [1, -1]) {
      const at = s > 0 ? 3 : 9; h.set(s * .036, .142, -.012).applyMatrix4(body); a.set(s * .036, .010 + .012, -.002 + .0); if (air) { b.set(s * .034, .075, -.03).applyMatrix4(body); a.lerp(b, air); if (trail) { b.set(s * .03, .09, -.17).applyMatrix4(body); a.lerp(b, trail); } } pole.set(s * .12, -.1, -1); this.reach(at, h, a, B.shin, B.tarsus, pole); b.set(a.x + s * .012, a.y - .004 - .03 * air, a.z + .05); if (trail) b.lerp(pole.set(a.x, a.y - .02, a.z - .05), trail); a.y -= .010; b.y -= .010; this.lay(at + 2, a, b);
      const shut = open > .35 ? .0001 : 1; this.bones[at + 3].matrix.copy(body); if (shut < 1) this.bones[at + 3].matrix.multiply(t.makeScale(shut, shut, shut));
      const grow = open > .02 ? lerp(.45, 1, smooth(0, .8, open)) : .0001, raise = (.22 + flap * .95 * power) * open + (1 - open) * .3, sweep = lerp(1.25, .10 + .30 * Math.max(0, lift) * power, open);
      const M = q.makeTranslation(s * .058, .245, .038).premultiply(body).multiply(this.wing).multiply(t.makeRotationZ(s * raise)).multiply(t.makeRotationY(s * sweep)).multiply(t.makeRotationX(-.32 * -lift * power * open)).multiply(t.makeScale(grow, grow, grow)); this.bones[at + 4].matrix.copy(M); void rising;
      this.bones[at + 5].matrix.copy(M).multiply(t.makeTranslation(s * B.arm, 0, 0)).multiply(t.makeRotationZ(s * (-.42 * Math.max(0, lift) * power + .20 * Math.max(0, -lift) * power))).multiply(t.makeRotationY(s * (.05 + .55 * Math.max(0, lift) * power + (1 - open) * .7)));
    }
  }
}

/* ---------- Turtle: a pond turtle with a low, polished shell. ---------- */
// Bones: 0 shell, 1 neck, 2 head, 3..6 legs (front right, front left, hind right, hind left), 7 tail.
function turtle() {
  const A = new Assembly(), dome = (x, y, z) => { const q = Math.hypot(x / .158, z / (z > 0 ? .205 : .218)), h = .055 + .108 * Math.sqrt(Math.max(0, 1 - q * q)) - .004 * bump(x, 0, .012), under = .030; const side = (q - 1) * .15, top = y - h, low = under - y; let d = Math.max(side, top * .75, low); if (q > .82) d = blend(d, Math.max(Math.abs(y - .054 - .012 * smooth(.9, 1.06, q)) - .009, (q - 1.06) * .15), .012); return d; }, col = [.05, .034, .016];
  A.add(sculpt((x, y, z) => dome(x, y, z) + noise(x * 40, z * 40) * .0012, (x, y, z) => { if (y < .05) { const m = noise(x * 26, z * 22); return mix3([.62, .43, .13], [.09, .05, .02], smooth(.1, .4, m)); } return mix3(col, [.11, .066, .022], .5 + .5 * noise(x * 30, z * 30)); }, [-.185, .01, -.25], [.185, .19, .235], .0105), 0, 4);
  const stripe = (x, y, z, nx, ny) => { const a = Math.atan2(nx, ny), n = noise(z * 30, a * 2) * .25; return mix3([.07, .075, .03], [.66, .52, .07], smooth(.62, .9, Math.sin(a * 7 + n) * .5 + .5) * .9); };
  const neck = limb(.115, [.036, .031, .028, .027], 1, 12); A.add(neck, 1, 2, { color: stripe });
  const skull = blob([0, .004, .035], [.034, .029, .05]), nose = blob([0, .002, .074], [.021, .019, .025]); A.add(sculpt((x, y, z) => { let d = blend(skull(x, y, z), nose(x, y, z), .02); d += .0026 * bump(y, -.007 + .004 * smooth(.03, .06, z), .0024) * smooth(.03, .045, z); return d; }, (x, y, z) => { const ax = Math.abs(x); if (Math.hypot(ax - .006, y - .008, z - .0975) < .0032) return [.01, .01, .005]; if (bump(y, -.007 + .004 * smooth(.03, .06, z), .0022) > .5 && z > .035) return [.02, .018, .008]; if (ax > .016 && Math.hypot(y - .006, (z + .002) * .42) < .0075) return [.72, .13, .02]; return mix3([.075, .085, .035], [.70, .56, .08], smooth(.45, .85, Math.sin(Math.atan2(ax, y + .004) * 8.5 + z * 9) * .5 + .5) * .85); }, [-.05, -.04, -.03], [.05, .045, .115], .006), 2, 2);
  both((s) => A.add(eyeball(.0088, [.0262, .0105, .060], s, 1.08, .16), 2, 1));
  const claws = (n, l, r) => { const o = bag(); for (let i = 0; i < n; i++) { const a = lerp(-.62, .62, i / (n - 1)); spike(o, [Math.sin(a) * l * .8, 0, Math.cos(a) * l * .8], [Math.sin(a) * (l + .018), -.007, Math.cos(a) * (l + .018)], r, 4); } return shape(o.p, o.n, o.ix); }, web = (len, w) => { const g = sculpt(blob([0, 0, len * .5], [w, .011, len * .62]), () => [0, 0, 0], [-w - .01, -.02, -len * .2], [w + .01, .02, len * 1.2], .009); return g; };
  for (const [bone, len, r] of [[3, .10, .030], [4, .10, .030], [5, .098, .033], [6, .098, .033]]) { A.add(limb(len, [r, r * 1.02, r * .84, r * .78], .72, 11), bone, 2, { color: stripe }); const f = web(.045, bone > 4 ? .031 : .027); f.translate(0, -.004, len - .008); A.add(f, bone, 2, { color: stripe }); const c = claws(bone > 4 ? 4 : 5, .044, .0034); c.translate(0, -.004, len - .008); A.add(c, bone, 3, { color: () => [.10, .075, .04] }); }
  A.add(limb(.085, [.017, .011, .003], 1, 8), 7, 2, { color: stripe }); return A.done();
}
export const dryness = { value: 1 };
const turtleSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), { tag: 'turtle', ...PASS, vertexHead: PASS.vertexHead + ' varying float vHigh;', vertex: PASS.vertex + ' vHigh = (modelMatrix * vec4(position, 1.)).y;', fragmentHead: PASS.fragmentHead + /* glsl */`
uniform float uDry; varying float vHigh;
// The plates: five down the middle, four to a side, and a ring of small ones round the rim. Returns the distance to the seam, and the plate's own centre.
float plate(vec2 p, out vec2 home) {
  p.x = abs(p.x); float a = 9., b = 9.; home = vec2(0.); float q = length(vec2(p.x / .158, p.y / (p.y > 0. ? .205 : .218)));
  if (q > .86) { float n = atan(p.x, p.y) / 3.14159 * 12.; home = vec2(floor(n), 9.); return min(min(fract(n), 1. - fract(n)) * .036, (q - .86) * .16); }
  for (int i = 0; i < 9; i++) { vec2 c = i < 5 ? vec2(0., .168 - float(i) * .083) : vec2(.108, .117 - float(i - 5) * .083); float d = length((p - c) * vec2(i < 5 ? 1. : .86, 1.)); if (d < a) { b = a; a = d; home = c; } else b = min(b, d); }
  return min((b - a) * .5, (.86 - q) * .16); }`,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float r = length(e.xy); diffuseColor.rgb = mix(vec3(.004), vec3(.55, .50, .08), smoothstep(.34, .40, r)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02), smoothstep(.10, .06, abs(e.y)) * step(r, .8)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05, .05, .02), max(smoothstep(.68, .75, r), step(e.z, 0.))); roughnessFactor = .04; }
    else if (vKind.x > 3.5) { vec2 home; float s = plate(vRest.xz, home), f = aFine(60.), top = smoothstep(.05, .058, vRest.y), ring = sin(s * 900. + aNoise(vRest * 60.) * 1.5) * .5 + .5; vec3 warm = mix(diffuseColor.rgb, vec3(.30, .17, .04), smoothstep(.55, .75, aNoise(vec3((vRest.xz - home) * 62., home.x * 40. + home.y * 9.))) * .75); diffuseColor.rgb = mix(diffuseColor.rgb, warm * mix(1., .82 + .3 * ring, f * smoothstep(.0, .012, s)), top); diffuseColor.rgb *= mix(1., mix(.32, 1., smoothstep(.0005, .0028, s)), top); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.055, .085, .018), smoothstep(.55, .8, aNoise(vRest * 24.)) * .5 * top); roughnessFactor = .36 + .2 * ring; }
    else { float g = aNoise(vRest * 260.); diffuseColor.rgb *= .72 + .5 * mix(.5, g, aFine(200.)); roughnessFactor = .5; }
    float wet = clamp(1. - uDry + smoothstep(.12, .0, vHigh + .24), 0., 1.); if (vKind.x < .5 || vKind.x > 1.5) { diffuseColor.rgb *= 1. - .38 * wet; roughnessFactor = mix(roughnessFactor + .12, .12, wet); }`,
  normal: 'if (vKind.x > 3.5) { vec2 home; float s = plate(vRest.xz, home); if (vRest.y > .05) normal = aBump(normal, (smoothstep(.0, .005, s) * .0035 + (sin(s * 900.) * .5 + .5) * .0005 * aFine(200.)) * aFine(30.)); } else if (vKind.x > 1.5) { vec3 p = vRest * 150.; normal = aBump(normal, aNoise(p) * .0024 * aFine(150.)); }',
  end: 'if (vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .3);', uniforms: { uDry: dryness } });
define('turtle', () => ({ g: turtle(), m: turtleSkin(), bones: 8 }));

export class Turtle extends Creature {
  constructor() { super('turtle'); }
  // out: neck and legs drawn in at 0, stretched at 1; walk and swim blend the gaits.
  pose({ t = 0, out = 1, look = 0, lift = 0, stride = 0, walk = 0, swim = 0, rock = 0, splay = 0 }) {
    const [shell, tail] = this.f, [h, a, b, up] = this.j; this.about(shell, this.none.makeTranslation(0, .008 * walk, 0), [0, .06, 0], rock, 0, Math.sin(stride) * .05 * walk); this.none.identity(); this.bones[0].matrix.copy(shell);
    h.set(0, .062, lerp(.075, .165, out)).applyMatrix4(shell); a.set(Math.sin(look * .6) * .1, .062 + lift * .075 * out, lerp(.18, .275, out)).applyMatrix4(shell); this.lay(1, h, a); const n = b.subVectors(a, h).normalize(); a.copy(h).addScaledVector(n, .107); b.set(a.x + Math.sin(look) * .1, a.y + lift * .012 - .008, a.z + Math.cos(look) * .1); this.lay(2, a, b);
    for (let i = 0; i < 4; i++) {
      const s = i % 2 ? -1 : 1, front = i < 2, beat = stride + (i === 0 || i === 3 ? 0 : Math.PI), g = stepOf(beat, .055, .03), k = Math.sin(beat), z = front ? .115 : -.125; h.set(s * lerp(.07, .105, out), .052, z).applyMatrix4(shell);
      a.set(s * (.16 + .02 * splay), .010 + g[1] * walk, z + (front ? .055 : -.045) + g[0] * walk).applyMatrix4(shell); if (!walk && !swim) a.y = Math.max(a.y, .006 - splay * .015); b.set(s * (.19 + (front ? .02 : .015) * k), .055 + .045 * Math.cos(beat) * (front ? 1 : .5), z + (front ? .02 : -.075) + .075 * k * (front ? 1 : .8)).applyMatrix4(shell); a.lerp(b, swim); b.set(s * .115, .05, z + (front ? .05 : -.035)).applyMatrix4(shell); a.lerp(b, (1 - out) * .85); up.set(0, 1, 0); this.lay(3 + i, h, a, up); if (out < 1) this.bones[3 + i].matrix.multiply(this.t.makeScale(1, 1, lerp(.62, 1, out)));
    }
    h.set(0, .05, -.185).applyMatrix4(shell); a.set(Math.sin(t * .9) * .03 + .03, .02, -.27).applyMatrix4(shell); this.lay(7, h, a); void tail;
  }
}

/* ---------- Leaves and feathers that come loose ---------- */
// They tumble, slide on the air, settle, and lie a while.
const LOOSE = 36;
export class Drift {
  constructor(scene, terrain) {
    this.scene = scene; this.terrain = terrain; const o = bag(); feather(o, [0, 0, -.5], [0, 0, 1], [0, 1, 0], 1, .34, (t, e) => (e ? [.86, .86, .86] : [1, 1, 1]), .22); const g = shape(o.p, o.n, o.ix, o.c); this.mesh = new THREE.InstancedMesh(g, jungle(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .7 }), { tag: 'drift' }), LOOSE); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.at = 0; this.bits = Array.from({ length: LOOSE }, () => ({ life: 0, p: vec(), v: vec(), r: new THREE.Euler(), s: 1 })); this.o = new THREE.Object3D(); const c = new THREE.Color(1, 1, 1); this.o.scale.setScalar(0); this.o.updateMatrix(); for (let i = 0; i < LOOSE; i++) { this.mesh.setColorAt(i, c); this.mesh.setMatrixAt(i, this.o.matrix); } this.c = c; this.mesh.visible = false; scene.add(this.mesh);
  }
  toss(x, y, z, color, size, vx, vy, vz, life = 12) { const i = this.at = (this.at + 1) % LOOSE, b = this.bits[i]; b.life = life; b.p.set(x, y, z); b.v.set(vx, vy, vz); b.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); b.s = size; b.down = false; b.w = Math.random() * 6; this.mesh.setColorAt(i, this.c.setRGB(...color)); this.mesh.instanceColor.needsUpdate = true; this.mesh.visible = true; }
  leaves(x, z, yaw) { const y = this.terrain.height(x, z) + .03, side = Math.random() < .5 ? 1 : -1; for (let i = 0; i < 2 + Math.random() * 2; i++) { const a = yaw + side * (1.1 + Math.random() * .9), v = .7 + Math.random() * .8, k = .6 + Math.random() * .6; this.toss(x, y, z, [.36 * k, .17 * k, .055 * k], .10 + Math.random() * .07, Math.cos(a) * v, 1 + Math.random() * .8, Math.sin(a) * v, 7); } }
  feathers(p, n, push = 1) { const tint = [GREEN, GREEN, TEAL, RED, AZURE, INK]; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (.4 + Math.random() * 1.1) * push; this.toss(p.x + Math.cos(a) * .1, p.y + Math.random() * .12, p.z + Math.sin(a) * .1, tint[(Math.random() * 6) | 0].map((c) => c * 1.5), .05 + Math.random() * .07, Math.cos(a) * v, .5 + Math.random() * 1.1, Math.sin(a) * v, 16); } }
  update(dt) {
    if (!this.mesh.visible) return; let any = false; const o = this.o;
    this.bits.forEach((b, i) => { if (b.life <= 0 && !b.shown) return; b.life -= dt; any = true; b.shown = b.life > 0;
      if (!b.down) { b.w += dt * 5; b.v.multiplyScalar(Math.exp(-dt * 2.6)); b.v.y -= dt * 2.6; b.p.addScaledVector(b.v, dt); b.p.x += Math.sin(b.w) * .32 * dt; b.p.z += Math.cos(b.w * .8) * .26 * dt; b.r.x += Math.cos(b.w) * 3 * dt; b.r.y += 1.3 * dt; b.r.z += Math.sin(b.w * 1.1) * 3 * dt; const h = Math.max(this.terrain.height(b.p.x, b.p.z), -.235) + .012; if (b.p.y < h) { b.p.y = h; b.down = true; b.tx = Math.round(b.r.x / Math.PI) * Math.PI; b.tz = Math.round(b.r.z / Math.PI) * Math.PI; } }
      else { const k = 1 - Math.exp(-dt * 12); b.r.x += (b.tx - b.r.x) * k; b.r.z += (b.tz - b.r.z) * k; }
      o.position.copy(b.p); o.rotation.copy(b.r); o.scale.setScalar(b.s * smooth(0, 1.2, b.life)); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); });
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.visible = any;
  }
  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.mesh.dispose(); }
}

/* ---------- How the new small animals live ---------- */
class Wary extends Prey {
  // Fear builds while the python is near enough to be noticed, and drains away when it keeps still.
  notice(dt, threat, range, rise = 1.1) {
    this.t += dt; const dx = this.x - (threat?.x ?? 1e6), dz = this.z - (threat?.z ?? 1e6), d = this.d = Math.hypot(dx, dz); this.away = Math.atan2(dz, dx); if (this.scare && (this.scare.t -= dt) <= 0) { this.away = Math.atan2(this.z - this.scare.z, this.x - this.scare.x); this.scare = null; this.frozen = 0; this.fear = 1; this.fled = this.away; return true; }
    if (this.frozen > 0) { this.frozen -= dt; this.hush -= dt; if (d < 1.5) this.frozen = 0; } this.still = this.frozen > 0 && this.hush <= 0; if (!threat) return false; const sense = range * threat.noise; this.fear = clamp(this.fear + dt * (d < sense ? rise + (1 - d / sense) * 2.4 : -.42)); if (d < 1.1) this.fear = 1; this.fled = null; return this.fear >= 1;
  }
  // The way that is open, nearest to the one it wants.
  way(want, allowed, r) { for (let i = 0; i < 13; i++) { const a = want + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .42; let free = true; for (const q of [.4, .75, 1]) { const x = this.x + Math.cos(a) * r * q, z = this.z + Math.sin(a) * r * q; if ((allowed && !allowed(x, z)) || this.terrain.clearance(x, z) < .3) { free = false; break; } } if (free) return a; } return null; }
  // Lies along the ground it is on, uphill, downhill or over a root.
  settle(dt, reach, k = 16) { const T = this.terrain, c = Math.cos(this.yaw) * reach, s = Math.sin(this.yaw) * reach, f = T.height(this.x + c, this.z + s), b = T.height(this.x - c, this.z - s), l = T.height(this.x - s * .5, this.z + c * .5), r = T.height(this.x + s * .5, this.z - c * .5), mid = T.height(this.x, this.z), w = 1 - Math.exp(-dt * k); this.pitch = lerp(this.pitch || 0, clamp(Math.atan2(b - f, reach * 2), -.7, .7), w); this.roll = lerp(this.roll || 0, clamp(Math.atan2(r - l, reach), -.5, .5), w); return Math.max(mid, (f + b) / 2 - .01); }
  put() { this.group.position.set(this.x, this.y, this.z); this.group.rotation.y = Math.PI / 2 - this.yaw; }
}

export class LizardPrey extends Wary {
  constructor(scene, terrain) { super(scene, terrain, 'lizard', new Lizard()); this.grow(1.22); this.rest = 2 + Math.random() * 3; this.stride = 0; this.bob = 0; this.burst = 0; }
  // Basks where there is something to lie on: the back of a root, if one is close by.
  place(x, z) { let best = null, d = 4.5; for (const r of this.terrain.roots || []) for (let i = 1; i < r.length - 1; i++) { const q = r[i], e = Math.hypot(q.x - x, q.z - z); if (e < d && q.r > .1 && this.terrain.clearance(q.x, q.z) > .35) { d = e; best = [q, r[i + 1], r[i - 1]]; } } if (best) { x = best[0].x; z = best[0].z; this.yaw = Math.atan2(best[1].z - best[2].z, best[1].x - best[2].x) + (Math.random() < .5 ? Math.PI : 0); } super.place(x, z); this.speed = this.burst = 0; this.settle(1, .22); }
  update(dt, threat, allowed) {
    const go = this.notice(dt, threat, 7.4, 1.3); this.said = '';
    if (go && this.burst <= 0 && !(this.pause > 0)) { this.goal = this.way((this.fled ?? this.away) + (Math.random() - .5) * 1.1, allowed, 3.4) ?? this.way(this.away, null, 2) ?? this.away; this.burst = .42 + Math.random() * .3; this.legs = (this.legs || 0) + 1; this.flee = 1; this.said = 'dash'; }
    this.pause = Math.max(0, (this.pause || 0) - dt); let want = 0;
    if (this.burst > 0) { this.burst -= dt; want = this.calm ? 4.2 : 9.4; if (this.burst <= 0) { this.calm = false; this.pause = .34 + Math.random() * .3; this.fear = this.d < 5 ? .82 : .45; this.flee = 0; this.rest = 2.5 + Math.random() * 4; } }
    else if (!this.still && !this.fear) { this.rest -= dt; if (this.rest <= 0) { this.rest = 3 + Math.random() * 6; if (Math.random() < .55) this.bob = 1.5; else { this.goal = this.way(Math.random() * TAU, allowed, 1.6); if (this.goal != null) { this.burst = .2 + Math.random() * .22; this.calm = true; } } } }
    this.speed = lerp(this.speed, want, 1 - Math.exp(-dt * (want ? 16 : 20))); if (want) { let off = Math.atan2(Math.sin(this.goal - this.yaw), Math.cos(this.goal - this.yaw)); if (allowed && !allowed(this.x + Math.cos(this.yaw) * .9, this.z + Math.sin(this.yaw) * .9) && Math.abs(off) < .3) { this.goal = this.way(this.goal, allowed, 2) ?? this.goal + 2; off = Math.sin(this.goal - this.yaw); } const turn = off * (1 - Math.exp(-dt * 16)); this.yaw += turn; this.bent = lerp(this.bent || 0, clamp(-turn / Math.max(dt, .001) * .05, -.6, .6), .3); } else this.bent = lerp(this.bent || 0, 0, 1 - Math.exp(-dt * 7));
    this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt; this.terrain.resolve(this, .3); this.stride += this.speed * dt * 13.6; const y = this.settle(dt, .22, this.speed > 1 ? 14 : 10); this.y = lerp(this.y, y, 1 - Math.exp(-dt * 22));
    // Between dashes it does push-ups, fills its throat, and watches with small jerks of the head.
    this.bob = Math.max(0, this.bob - dt); const push = this.bob > 0 ? Math.max(0, Math.sin((1.5 - this.bob) * 13)) * smooth(0, .25, this.bob) : 0, alert = smooth(.15, .6, this.fear), run = smooth(.3, 2.2, this.speed); this.glance = (this.glance || 0) - dt; if (this.glance < 0) { this.glance = .5 + Math.random() * 2.2; this.eye = (Math.random() - .5) * 1.1; } this.look = lerp(this.look || 0, this.still ? 0 : this.eye * (1 - run), 1 - Math.exp(-dt * 24)); this.up = lerp(this.up || 0, Math.max(push, alert * .75) * (this.still ? 0 : 1), 1 - Math.exp(-dt * 18));
    this.body.rotation.set(this.pitch, 0, this.roll); this.model.pose({ t: this.t, stride: this.stride, run, rise: this.up * (1 - run), look: this.look, nod: -.08 * push, fan: this.bob > 0 ? smooth(0, .3, this.bob) * smooth(1.5, 1.2, this.bob) : .18 * smooth(.2, .7, Math.sin(this.t * 6)), turn: this.bent, breath: Math.sin(this.t * 5) * .012 }); this.put();
  }
  mouthed(t, kick, k) { this.model.pose({ t, whip: k * (.25 + .75 * kick), slack: k, breath: Math.sin(t * 31) * .06 * kick, turn: Math.sin(t * 19) * .35 * kick }); }
}

export class BirdPrey extends Wary {
  constructor(scene, terrain, drift) { super(scene, terrain, 'bird', new Bird()); this.drift = drift; this.grow(1.3); this.do = 'watch'; this.wait = 1 + Math.random() * 2; this.beat = 0; this.open = 0; this.bow = 0; this.nod = 0; this.look = 0; this.face = 0; this.hops = 0; }
  get aloft() { return this.do === 'fly'; }
  // Where it can come down again: open ground some way off, with no trunk on the line.
  landing(allowed) { const T = this.terrain; for (let i = 0; i < 40; i++) { const a = (this.fled ?? this.away) + (Math.random() - .5) * (.6 + i * .07), d = 13 + Math.random() * 8, x = this.x + Math.cos(a) * d, z = this.z + Math.sin(a) * d; if (allowed && !allowed(x, z)) continue; let free = true; for (let q = 1; q < d && free; q += .7) if (T.clearance(this.x + Math.cos(a) * q, this.z + Math.sin(a) * q) < .75) free = false; if (free || i > 34) return { x, z, a, d }; } return null; }
  update(dt, threat, allowed) {
    this.said = ''; const busy = this.do === 'peck', go = this.notice(dt, this.aloft ? null : threat, busy ? 6.8 : 11.5, busy ? .7 : 1.05), ease = (v, to, k) => lerp(v, to, 1 - Math.exp(-dt * k)); let bow = 0, nod = 0, crouch = 0, air = 0, trail = 0, open = 0, tilt = 0, power = 1, flick = 0;
    if (go && !this.aloft && this.do !== 'spring') { this.do = 'spring'; this.clock = 0; this.land = this.landing(allowed); this.said = 'call'; if (!this.land) { this.land = { a: this.away, d: 9, x: this.x + Math.cos(this.away) * 9, z: this.z + Math.sin(this.away) * 9 }; } }
    if (this.do === 'spring') { this.clock += dt; crouch = Math.sin(clamp(this.clock / .12) * Math.PI) * .9; open = smooth(.05, .12, this.clock); this.beat += dt * 40; this.yaw += Math.atan2(Math.sin(this.land.a - this.yaw), Math.cos(this.land.a - this.yaw)) * (1 - Math.exp(-dt * 22)); if (this.clock > .12) { this.do = 'fly'; this.clock = 0; this.start = { x: this.x, y: this.y, z: this.z }; this.gone_ = 0; this.fear = 0; this.said = 'flush'; this.flap = 0; this.drift?.leaves(this.x, this.z, this.yaw); this.drift?.feathers({ x: this.x, y: this.y + .3, z: this.z }, 2, .6); } }
    else if (this.aloft) {
      // Up hard on whirring wings, a level dash, then a glide and a flutter down.
      const l = this.land; this.clock += dt; this.run = ease(this.run || 2, 7.8 * smooth(1.05, .8, this.gone_ / l.d) + 2.2, 5); this.gone_ += this.run * dt; const q = clamp(this.gone_ / l.d), ground = lerp(this.start.y, this.terrain.height(l.x, l.z), smooth(.2, .9, q)), rise = smooth(0, .38, q) * smooth(1, .55, q), was = this.y; this.x = lerp(this.start.x, l.x, q); this.z = lerp(this.start.z, l.z, q); this.y = Math.max(ground + 2.9 * rise ** .8, this.terrain.height(this.x, this.z)); this.climb = ease(this.climb || 0, (this.y - was) / Math.max(dt, .001) / 8, 12); const glide = smooth(.55, .62, q) * smooth(.86, .78, q); power = ease(this.power ?? 1, 1 - glide * .85, 12); this.power = power; this.beat += dt * lerp(82, 26, glide); this.flap -= dt; if (this.flap <= 0 && !glide) { this.flap = .085; this.said = this.said || 'flap'; }
      open = 1; air = 1; trail = smooth(.06, .2, q) * smooth(1, .9, q); bow = lerp(.42, -.12, smooth(.82, .98, q)) - this.climb * .45; nod = -bow * .6; flick = .25 * smooth(.85, 1, q); if (q >= 1) { this.do = 'watch'; this.wait = 1.6 + Math.random() * 2; this.open = .99; this.yaw = l.a; this.climb = this.run = 0; this.fear = .2; this.landed = .3; }
    } else {
      if (!this.still) this.wait -= dt; const alert = this.fear > .18; if (alert && this.do !== 'watch') { this.do = 'watch'; this.wait = 1 + Math.random(); } if (this.still) { this.do = 'watch'; crouch = 1; }
      if (this.do === 'watch') { if (this.wait <= 0 && !alert) { if (Math.random() < .62) { this.do = 'peck'; this.pecks = 3 + (Math.random() * 4 | 0); this.clock = 0; } else { this.do = 'hop'; this.hops = 2 + (Math.random() * 4 | 0); this.clock = 0; this.goal = this.way(this.yaw + (Math.random() - .5) * 2.6, allowed, 1.4) ?? this.yaw + 2; } this.wait = 2 + Math.random() * 3; } if (alert) nod = -.16; }
      else if (this.do === 'peck') { this.clock += dt; const T = .46, q = this.clock / T; bow = .92 * smooth(0, .3, q) * smooth(1, .72, q); nod = .62 * smooth(.1, .36, q) * smooth(.9, .6, q) + .18 * Math.sin(q * 26) * smooth(.3, .4, q) * smooth(.7, .6, q); tilt = .25 * Math.sin(q * 17) * smooth(.36, .45, q) * smooth(.75, .6, q); if (!this.hit && q > .42) { this.hit = true; this.said = 'peck'; this.drift?.leaves(this.x + Math.cos(this.yaw) * .3, this.z + Math.sin(this.yaw) * .3, this.yaw); } if (q >= 1) { this.clock = -.12 - Math.random() * .35; this.hit = false; if (--this.pecks <= 0) { this.do = 'watch'; this.wait = .9 + Math.random() * 2.2; } } }
      else if (this.do === 'hop') { this.clock += dt; const T = .19, q = clamp(this.clock / T); if (q < 1) { this.yaw += Math.atan2(Math.sin(this.goal - this.yaw), Math.cos(this.goal - this.yaw)) * (1 - Math.exp(-dt * 14)); const v = 1.9 * dt; this.x += Math.cos(this.yaw) * v; this.z += Math.sin(this.yaw) * v; this.terrain.resolve(this, .3); air = Math.sin(q * Math.PI) * .55; this.leap = Math.sin(q * Math.PI) * .09; bow = .12; } else { this.leap = 0; crouch = smooth(.3, 0, this.clock - T) * .45; if (this.clock > T + .07 + (this.hops % 3 ? 0 : .3)) { this.clock = 0; if (--this.hops <= 0) { this.do = 'watch'; this.wait = 1 + Math.random() * 2; } } } }
      this.y = ease(this.y, this.terrain.height(this.x, this.z), 20) + 0; if (this.do !== 'hop') this.leap = 0;
    }
    if (this.landed > 0) { this.landed -= dt; crouch = Math.max(crouch, Math.sin(clamp(this.landed / .3) * Math.PI) * .8); } this.high = this.aloft ? this.y - this.terrain.height(this.x, this.z) : 0;
    this.open = this.aloft ? 1 : ease(this.open, open, 16); if (this.open > .03 && !this.aloft && this.do !== 'spring') this.beat += dt * 50 * this.open; const fast = this.aloft ? 14 : this.do === 'peck' ? 30 : 16; this.bow = ease(this.bow, bow, fast); this.nod = ease(this.nod, nod, 30); this.duck = ease(this.duck || 0, crouch, 24);
    // A bird holds its gaze and changes it in one quick turn.
    this.glance = (this.glance || 0) - dt; if (this.glance < 0) { this.glance = .35 + Math.random() * 1.3; this.face = (Math.random() - .5) * 1.9; } this.look = ease(this.look, this.do === 'watch' && !this.still ? this.face : 0, 32); this.tip = ease(this.tip || 0, tilt + (this.do === 'watch' ? this.face * -.16 : 0), 22);
    this.body.position.y = (this.leap || 0) / this.size; this.model.pose({ bow: this.bow, nod: this.nod, look: this.look, tilt: this.tip, crouch: this.duck, air, trail, open: this.open, beat: this.beat, power: this.aloft || this.do === 'spring' ? power : .5, flick: flick + (this.do === 'watch' ? .12 * Math.max(0, Math.sin(this.t * 2.2)) ** 8 : 0), breath: Math.sin(this.t * 7) * .006 }); this.put();
  }
  startle(x, z, delay = 0) { if (!this.aloft) super.startle(x, z, delay); }
  mouthed(t, kick, k, u) {
    this.body.position.y = 0; if (!this.torn) { this.torn = true; this.drift?.feathers(this.group.position, 9); } if (kick > .25 && Math.random() < .16) this.drift?.feathers(this.group.position, 1, .6);
    this.model.pose({ bow: .5 * k, nod: .02 - .3 * k, air: k, trail: k, open: k * lerp(.72, .40, smooth(.2, .7, u)), beat: t * lerp(46, 20, u), power: .25 + .75 * kick, flick: .2 * Math.sin(t * 23) * kick });
  }
}
