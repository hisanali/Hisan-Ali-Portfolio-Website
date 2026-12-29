import * as THREE from 'three';
import { Assembly, PASS, blend, blob, both, capsule, define, limb, sculpt } from './animals.js';
import { jungle } from './shading.js';
import { RANGE, WATER, denDistance, waterDistance } from './terrain.js';
import { TAU, clamp, lerp, noise, smooth, wrap } from './util.js';
import { Creature, Wary, bag, bump, mix3, shape, spike, stepOf } from './wildlife.js';

/* ---------- Forest crab: a dark shell, orange legs and red claws, never far from the water. ---------- */
// Faces +z and walks to the side. Bones: 0 body, 1 2 eyes, then per side (3 / 6) arm, claw, finger; then per side (9 / 17) four legs of two parts.
const MERUS = .200, SHIN = .305, ARM = .125, ROWS = [[.075, .400, .225], [.022, .465, .075], [-.032, .445, -.095], [-.082, .345, -.245]], STALK = [.068, .176, .128];
const shellAt = (x, y, z) => { const ax = Math.abs(x); return bump(ax, .052 + .30 * Math.max(0, z - .02), .009) * smooth(-.09, -.05, z) * smooth(.12, .07, z) + bump(z, -.045 + ax * .5, .009) * smooth(.105, .08, ax) + .7 * bump(z, .062 + ax * .25, .008) * smooth(.05, .075, ax) * smooth(.17, .13, ax) + .5 * bump(x, 0, .007) * smooth(.06, .09, z); };
function crab() {
  const A = new Assembly(), dome = blob([0, .148, .030], [.205, .066, .125]), back = blob([0, .145, -.055], [.140, .060, .098]), belly = blob([0, .108, -.005], [.135, .046, .115]), lobes = both((s) => blob([s * .090, .176, .058], [.062, .030, .050])), sockets = both((s) => blob([s * .072, .172, .150], [.030, .020, .026])), mouth = both((s) => blob([s * .021, .110, .118], [.0205, .034, .020])), front = capsule([-.045, .158, .148], [.045, .158, .148], .017), teeth = both((s) => [[.170, .100], [.192, .068], [.202, .034]].map(([x, z]) => capsule([s * (x - .014), .152, z - .006], [s * (x + .013), .156, z + .014], .013, .003)));
  const sdf = (x, y, z) => { let d = blend(blend(dome(x, y, z), back(x, y, z), .05), belly(x, y, z), .022); for (const l of lobes) d = blend(d, l(x, y, z), .022); d = blend(d, front(x, y, z), .014); for (const m of mouth) d = blend(d, m(x, y, z), .006); for (const s of sockets) d = -blend(-d, s(x, y, z), .008); for (const s of teeth) for (const q of s) d = blend(d, q(x, y, z), .008); return d + (y > .14 ? .0048 * shellAt(x, y, z) : 0) + noise(x * 40, z * 40 + y * 30) * .0014; };
  const shell = [.075, .042, .022], warm = [.215, .100, .034], orange = [.265, .088, .024], red = [.235, .050, .019], pale = [.36, .24, .14];
  A.add(sculpt(sdf, (x, y, z) => { const n = noise(x * 26, z * 26), ax = Math.abs(x); let c = mix3(shell, warm, clamp(smooth(.10, .20, Math.hypot(ax, z * 1.2)) * .75 + n * .45)); c = mix3(c, [.030, .017, .011], clamp(shellAt(x, y, z)) * .6 * smooth(.14, .16, y)); return mix3(c, mix3(pale, orange, .25 + n * .4), smooth(.136, .116, y + n * .006)); }, [-.24, .04, -.18], [.24, .24, .20], .0105), 0, 0);
  // Stalked eyes.
  both((s) => { const g = limb(.044, [.0105, .0090, .0095], 1, 8); g.rotateX(-1.05); g.rotateY(s * .75); g.translate(s * STALK[0], STALK[1], STALK[2]); A.add(g, s > 0 ? 1 : 2, 2, { color: () => [.26, .10, .035] }); const e = new THREE.SphereGeometry(.0165, 14, 10), a = Math.cos(1.05) * .050; e.scale(.92, 1.12, .92); e.translate(s * (STALK[0] + Math.sin(.75) * a), STALK[1] + Math.sin(1.05) * .050, STALK[2] + Math.cos(.75) * a); A.add(e, s > 0 ? 1 : 2, 1, { color: () => [.02, .015, .012] }); });
  // Claws: a deep hand with one fixed finger, and a finger that closes on it, both toothed inside.
  const joint = (l) => (x, y, z, nx, ny) => { const n = noise(z * 60, x * 60 + ny); return mix3(mix3(red, orange, .3 + n * .5), pale, smooth(.012, .0, Math.min(z, l - z)) * .55 + smooth(-.4, -1, ny) * .35); };
  A.add(limb(ARM, [.024, .031, .034, .029], 1.15, 10), [3, 6], 2, { color: joint(ARM) });
  const hand = blob([0, 0, .078], [.040, .056, .074]), wrist = blob([0, .004, .010], [.030, .034, .028]), fixed = capsule([0, -.026, .115], [0, -.018, .185], .024, .013), tip = capsule([0, -.018, .185], [0, -.001, .222], .013, .0035), claws = (x, y, z) => mix3(mix3(red, orange, noise(x * 40, z * 30 + y * 30) * .6), mix3([.62, .42, .25], [.09, .035, .02], smooth(.205, .222, z)), smooth(.150, .200, z));
  A.add(sculpt((x, y, z) => { let d = blend(blend(hand(x, y, z), wrist(x, y, z), .010), blend(fixed(x, y, z), tip(x, y, z), .010), .018); d += .004 * bump(z, .030, .005); return d - .004 * Math.max(0, Math.sin(z * 330)) * smooth(-.012, -.004, y) * smooth(.135, .145, z) + noise(x * 50, z * 50 + y * 40) * .0012; }, claws, [-.055, -.075, -.03], [.055, .075, .235], .0088), [4, 7], 2);
  const upper = capsule([0, .004, -.004], [0, .022, .052], .022, .017), over = capsule([0, .022, .052], [0, .002, .108], .017, .004); A.add(sculpt((x, y, z) => blend(upper(x, y, z), over(x, y, z), .014) - .003 * Math.max(0, Math.sin(z * 330)) * smooth(.004, -.004, y) * smooth(.03, .04, z), (x, y, z) => claws(x, y, z + .112), [-.03, -.03, -.035], [.03, .05, .12], .0078), [5, 8], 2);
  // Walking legs: broad, flat upper parts, and long pointed feet with a few stiff hairs.
  const upperLeg = (x, y, z, nx, ny) => mix3(mix3(orange, warm, clamp(noise(z * 40, x * 50) * .8 + smooth(.4, 1, ny) * .35)), pale, smooth(.012, .0, Math.min(z, MERUS - z)) * .5), lowerLeg = (x, y, z) => mix3(mix3(orange, warm, noise(z * 40, x * 50) * .7), mix3([.10, .045, .022], pale, bump(z, .172, .010) * .8), Math.max(smooth(.19, .28, z), bump(z, .172, .012) * .7)), legs = [9, 11, 13, 15, 17, 19, 21, 23];
  A.add(limb(MERUS, [.0165, .0215, .0225, .0190, .0150], 1.5, 9), legs, 2, { color: upperLeg }); A.add(limb(SHIN, [.0165, .0215, .0170, .0205, .0185, .0128, .0112, .0082, .0055, .0030, .0012], 1.25, 8), legs.map((b) => b + 1), 2, { color: lowerLeg });
  { const h = bag(); for (let i = 0; i < 12; i++) { const z = .10 + i * .0145, s = i % 2 ? 1 : -1; spike(h, [s * .006, .010, z], [s * .013, .024, z + .016], .0011, 3); } A.add(shape(h.p, h.n, h.ix), legs.map((b) => b + 1), 3, { color: () => [.10, .05, .025] }); }
  return A.done();
}
const crabSkin = () => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, envMapIntensity: 1.1 }), { tag: 'crab', gulp: true, ...PASS,
  rough: /* glsl */`
    if (vKind.x > .5 && vKind.x < 1.5) { float g = aNoise(vRest * vec3(120., 40., 120.)); diffuseColor.rgb = mix(vec3(.012, .009, .007), vec3(.07, .045, .02), smoothstep(.45, .8, g) * .7); roughnessFactor = .06; }
    else { float n = aNoise(vRest * 210.), m = aNoise(vRest * 62.), f = aFine(210.); diffuseColor.rgb *= mix(1., .66 + .6 * n, f) * (.72 + .5 * m); roughnessFactor = mix(.52, .34, m) - .06 * n; if (uGulp.w > 0.) { vec3 gv = jWorld() - uGulpAt; float wet = smoothstep(1.1, .7, length(gv)) * smoothstep(.55, .2, -dot(gv, uGulp.xyz)) * uGulp.w; diffuseColor.rgb *= 1. - .3 * wet; roughnessFactor = mix(roughnessFactor, .16, wet); } }`,
  normal: 'if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5)) { float f = aFine(150.); if (f > 0.) normal = aBump(normal, (smoothstep(.62, .95, aNoise(vRest * 170.)) * .0008 + aNoise(vRest * 60.) * .0010) * f); }',
  end: 'if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .35);' });
define('crab', () => ({ g: crab(), m: crabSkin(), bones: 25 }));

const v = () => new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), X = v(), Y = v(), Z = v(), frame = (m, from, to, up) => { Z.subVectors(to, from).normalize(); X.crossVectors(up, Z).normalize(); Y.crossVectors(Z, X); return m.makeBasis(X, Y, Z).setPosition(from); };
export class Crab extends Creature {
  constructor() { super('crab'); this.P = Array.from({ length: 5 }, v); this.mesh.boundingSphere.set(new THREE.Vector3(0, .12, 0), .75); }
  // stride and dir: the walk, to its left or right; raise: claws up; feed: per claw, down to the ground 0 and up to the mouth 1; open: per claw; slack: hanging in a mouth.
  pose({ t = 0, stride = 0, dir = 1, walk = 0, raise = 0, feed = [0, 0], fed = 0, open = [.1, .1], look = 0, tuck = 0, slack = 0, kick = 0, ground = null }) {
    const [a, b, c, d, e] = this.P, B = this.bones, [body] = this.f, up = lerp(-.034, .016, Math.max(walk, raise)) + Math.abs(Math.sin(stride * 2)) * .006 * walk + Math.sin(t * 2.3) * .0025 * (1 - walk); this.about(body, this.none.makeTranslation(0, up * (1 - slack), 0), [0, .11, 0], -raise * .26, 0, dir * .05 * walk); this.none.identity(); B[0].matrix.copy(body);
    for (const s of [1, -1]) { const k = s > 0 ? 0 : 1, fold = Math.max(tuck, slack) * 1.15; this.about(B[1 + k].matrix, body, [s * STALK[0], STALK[1], STALK[2]], .10 * Math.sin(t * 1.7 + k * 2) - look * .2 * s, s * .12 * Math.sin(t * 1.1 + k) + look * .35, -s * fold);
      // The claw: hanging folded before the mouth, picking at the ground, or thrown wide.
      const at = 3 + k * 3; a.set(s * .128, .122, .108).applyMatrix4(body); b.set(s * .205, .108, .195); c.set(s * .035, .075, .300); d.set(s * .175, lerp(.075, .105, feed[k]), .215); e.set(s * lerp(.075, .020, feed[k]), lerp(.018, .108, feed[k]), lerp(.375, .215, feed[k])); b.lerp(d, fed); c.lerp(e, fed); d.set(s * .235, .185, .165); e.set(s * .275, .400, .285); b.lerp(d, raise); c.lerp(e, raise); b.applyMatrix4(body); c.applyMatrix4(body); if (slack) { d.set(s * (.155 + .02 * kick * Math.sin(t * 21 + s)), .09, .20).applyMatrix4(body); e.set(s * .03, .08, .30 + .03 * kick * Math.sin(t * 17)).applyMatrix4(body); b.lerp(d, slack); c.lerp(e, slack); }
      Z.subVectors(b, a).setLength(ARM); b.copy(a).add(Z); frame(B[at].matrix, a, b, UP); d.set(-s * .25, 1, -.2 - raise * .6); frame(B[at + 1].matrix, b, c, d); this.about(B[at + 2].matrix, B[at + 1].matrix, [0, 0, 0], 0, 0, 0); B[at + 2].matrix.multiply(this.t.makeRotationX(-open[k] * .75).setPosition(0, .024, .112));
      for (let i = 0; i < 4; i++) { const [z, x, fz] = ROWS[i], g = 9 + k * 8 + i * 2, [go, lift] = stepOf(stride + ((i + k) % 2 ? Math.PI : 0) + i * .22, .075, .055); a.set(s * .148, .116, z).applyMatrix4(body); b.set(s * (x - .02 * raise) + dir * go * walk, lift * walk, fz); if (ground) b.y += ground(b.x, b.z); d.set(s * .42, 1, z * 2.2);
        if (slack) { const w = Math.sin(t * 23 + i * 1.7 + s) * kick; c.set(s * (.135 + .04 * w), .075 + .03 * w, z - .385).applyMatrix4(body); b.lerp(c, slack); d.lerp(e.set(s * .55, .65, -.3), slack); } this.reach(g, a, b, MERUS, SHIN, d); } }
  }
}
export const shore = (T, x, z) => { const d = waterDistance(x, z); return d < 2.9 && Math.hypot(x, z) < RANGE - 3 && T.height(x, z) > WATER - .13 && denDistance(x, z) > .8; };
export class CrabPrey extends Wary {
  constructor(scene, terrain) { super(scene, terrain, 'crab', new Crab()); this.grow(1.2); this.stride = 0; this.dir = 1; this.rest = 1 + Math.random() * 3; this.burst = 0; this.raise = this.fed = this.look = this.walk = 0; this.home = (x, z) => shore(terrain, x, z) && terrain.clearance(x, z) > .5; this.pose = { ground: (x, z) => this.under(x, z), feed: [0, 0], open: [0, 0] }; }
  place(x, z) { super.place(x, z); this.speed = this.burst = 0; this.settle(1, .3); }
  // How far the ground under one foot lies above or below the plane it stands on.
  under(x, z) { const S = this.size, c = Math.cos(this.yaw), s = Math.sin(this.yaw); return clamp((this.terrain.height(this.x + S * (x * s + z * c), this.z + S * (z * s - x * c)) - this.y) / S + Math.sin(this.pitch) * z - Math.sin(this.roll) * x, -.11, .11); }
  // Sideways, whichever side needs the smaller turn.
  toward(goal) { this.goal = goal; this.dir = Math.abs(wrap(goal + Math.PI / 2 - this.yaw)) < Math.abs(wrap(goal - Math.PI / 2 - this.yaw)) ? 1 : -1; }
  update(dt, threat) {
    const go = this.notice(dt, threat, 6.4, 1.2); this.said = '';
    if (go && this.burst <= 0 && !(this.pause > 0)) { const g = this.way((this.fled ?? this.away) + (Math.random() - .5) * .9, this.home, 2.6) ?? this.way(this.away, this.home, 1.1) ?? this.way(this.away, this.home, .55) ?? this.away; this.toward(g); this.burst = .55 + Math.random() * .4; this.calm = false; this.flee = 1; this.said = 'scuttle'; }
    this.pause = Math.max(0, (this.pause || 0) - dt); let want = 0;
    if (this.burst > 0) { this.burst -= dt; want = this.calm ? .85 : 5.6; if (this.burst <= 0) { if (!this.calm) { this.pause = .5 + Math.random() * .4; this.fear = this.d < 4.5 ? .8 : .4; } this.flee = 0; this.rest = 3 + Math.random() * 6; } }
    else if (!this.still && this.fear < .2) { this.rest -= dt; if (this.rest <= 0) { const g = this.way(Math.random() * TAU, this.home, 1.1); this.rest = 2; if (g != null) { this.toward(g); this.burst = .7 + Math.random() * 1.1; this.calm = true; } } }
    // With the python near it turns to face it and throws its claws up.
    const brave = this.burst <= 0 && this.fear > .22 && !this.still && threat ? 1 : 0, ease = (k) => 1 - Math.exp(-dt * k); this.speed = lerp(this.speed, want, ease(want ? 13 : 17)); let turn = 0; if (want) { const ahead = this.goal; if (!this.home(this.x + Math.cos(ahead) * .7, this.z + Math.sin(ahead) * .7)) { const g = this.way(ahead, this.home, 1.6); if (g != null && Math.abs(wrap(g - ahead)) > .1) this.toward(g); else if (this.calm) this.burst = 0; } turn = wrap(this.goal + this.dir * Math.PI / 2 - this.yaw) * ease(this.calm ? 5 : 12); } else if (brave) turn = clamp(wrap(this.away + Math.PI - this.yaw), -3 * dt, 3 * dt); this.yaw += turn;
    const course = this.yaw - this.dir * Math.PI / 2; this.x += Math.cos(course) * this.speed * dt; this.z += Math.sin(course) * this.speed * dt; this.terrain.resolve(this, .42); this.stride += (this.speed * dt + Math.abs(turn) * .42) * Math.PI / (2 * .075 * this.size); const y = this.settle(dt, .34, 12); this.y = lerp(this.y, y, ease(20));
    this.walk = lerp(this.walk, Math.max(smooth(.05, .5, this.speed), smooth(.2, 1, Math.abs(turn) / Math.max(dt, .001))), ease(14)); this.raise = lerp(this.raise, brave * smooth(.22, .6, this.fear), ease(9)); this.fed = lerp(this.fed, this.speed < .3 && !brave && !this.still && Math.sin(this.t * .31 + this.size) > -.6 ? 1 : 0, ease(4)); this.look = lerp(this.look, Math.sin(this.t * .7) * .6, ease(3));
    const P = this.pose, bite = (k) => { const q = (this.t * .62 + k * .5) % 1; P.feed[k] = smooth(.22, .42, q) * smooth(.80, .62, q); P.open[k] = lerp(lerp(.12, (q < .16 ? .55 : .12) + (q > .44 && q < .6 ? .25 * Math.abs(Math.sin(q * 60)) : 0), this.fed), .85 + .12 * Math.sin(this.t * 3 + k), this.raise); }; bite(0); bite(1);
    this.body.rotation.set(this.pitch, 0, this.roll); this.model.pose({ t: this.t, stride: this.stride, dir: this.dir, walk: this.walk, raise: this.raise, feed: P.feed, fed: this.fed * (1 - this.raise), open: P.open, look: this.look, tuck: this.still ? 1 : 0, ground: P.ground }); this.put();
  }
  mouthed(t, kick, k) { this.model.pose({ t, slack: k, kick, open: [.5 * kick, .3 * kick], tuck: k }); }
}
