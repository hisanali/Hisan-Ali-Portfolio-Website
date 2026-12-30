// The horses. One body, sculpted for this game; every step is worked out while it is taken: a hoof that carries weight stays where it was put down, and the joints above it fold the way a horse's do.
import * as THREE from '../vendor/three.module.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { clone } from '../vendor/SkeletonUtils.js';
import { patch } from './gfx.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4, { clamp, damp, lerp, smoothstep: smooth } = THREE.MathUtils, { sin, cos, atan2, hypot, PI, max, min, abs, sqrt } = Math, TAU = PI * 2, RAD = PI / 180;
const frac = x => x - Math.floor(x), wave = (x, p = 0) => sin(TAU * (x + p));
let lib = null;

export async function loadHorse() {
  const L = new GLTFLoader(); L.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'plain-images' }; });
  const T = new THREE.TextureLoader(), pic = n => T.loadAsync(new URL(`../assets/horse-${n}.webp`, import.meta.url).href), [g, greyC, greyH] = await Promise.all([L.loadAsync(new URL('../assets/horse.glb', import.meta.url).href), pic('grey'), pic('grey-mane')]), scene = g.scene, m = {};
  scene.updateMatrixWorld(true); scene.traverse(o => { if (o.isSkinnedMesh) { m[o.name] = o; for (const t of [o.material.map, o.material.normalMap]) if (t) t.anisotropy = 8; } });
  const coat = m.horse.material, hair = m.hair.material, eye = m.eyes.material;
  const C = new THREE.MeshStandardMaterial({ map: coat.map, normalMap: coat.normalMap, roughness: 0.74, color: new THREE.Color(0.80, 1.06, 1.12) /* lamplight reddens it enough */ }), H = new THREE.MeshStandardMaterial({ map: hair.map, roughness: 0.56, alphaTest: 0.42, side: THREE.DoubleSide }), E = new THREE.MeshStandardMaterial({ map: eye.map, roughness: 0.07 });
  const short = m => patch(m, { key: 'coat', edge: true, wrap: '0.30', lit: 'float gz = smoothstep(0.05, 0.45, dot(normal, normalize(vViewPosition))); reflectedLight.directSpecular = min(reflectedLight.directSpecular*gz*0.7, vec3(0.16)); reflectedLight.indirectSpecular *= 0.35 + 0.65*gz; // short hair does not flash at its edges' }), long = m => patch(m, { key: 'mane', wrap: '0.45' }); short(C); long(H); patch(E, { key: 'eye' });
  const twin = (m, t, skin) => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = m.map.wrapS; t.wrapT = m.map.wrapT; const n = new THREE.MeshStandardMaterial({ map: t, normalMap: m.normalMap, roughness: m.roughness, alphaTest: m.alphaTest, side: m.side }); return skin(n), n; }, coats = { bay: [C, H], grey: [twin(C, greyC, short), twin(H, greyH, long)] };
  for (const k of ['horse', 'horse1']) m[k].material = C; for (const k of ['hair', 'hair1']) m[k].material = H; m.eyes.material = E;
  // behind the elbow the hide lies still over the ribs, there where the girth goes: the foreleg does not drag it along
  for (const k of ['horse', 'horse1']) { const g = m[k].geometry.attributes, B = m[k].skeleton.bones.map(b => b.name), c = B.indexOf('Chest'); for (let i = 0; i < g.position.count; i++) { const z = g.position.getZ(i); if (z > 0.37 || z < -0.3 || g.position.getY(i) < 0.70) continue; const f = smooth(z, 0.205, 0.37); let off = 0, at = -1, low = 0; for (let j = 0; j < 4; j++) { const n = g.skinIndex.getComponent(i, j), w = g.skinWeight.getComponent(i, j); if (/^(Scap|Hum|Rad)/.test(B[n])) { off += w * (1 - f); g.skinWeight.setComponent(i, j, w * f); } if (n === c && w > 0) at = j; if (g.skinWeight.getComponent(i, j) < g.skinWeight.getComponent(i, low)) low = j; } if (off) { if (at < 0) { at = low; off += g.skinWeight.getComponent(i, at); g.skinIndex.setComponent(i, at, c); g.skinWeight.setComponent(i, at, 0); } g.skinWeight.setComponent(i, at, g.skinWeight.getComponent(i, at) + off); } } }
  const bones = m.horse.skeleton.bones, inv = m.horse.skeleton.boneInverses, rest = {}; bones.forEach((b, i) => { const w = inv[i].clone().invert(), p = new V(), q = new Q(), s = new V(); w.decompose(p, q, s); rest[b.name] = { p, q, iq: q.clone().invert(), l: b.quaternion.clone(), lp: b.position.clone() }; });
  return lib = { scene, rest, coats };
}

// ---------------------------------------------------------------- how it goes
/** hz: strides a second at speed v; beats: when each hoof lands (left hind, left fore, right hind, right fore); duty: how much of the stride it stays down; lift: how high the hoof is carried. */
const GAITS = [
  { v: 0.0, hz: 0.52, duty: 0.70, beats: [0, 0.25, 0.5, 0.75], lift: [0.05, 0.05], bob: 0.004, nod: 1.5, rock: 0, roll: 0.8 },
  { v: 1.55, hz: 0.88, duty: 0.63, beats: [0, 0.25, 0.5, 0.75], lift: [0.085, 0.10], bob: 0.010, nod: 4.5, rock: 0.5, roll: 2.4 },
  { v: 2.35, hz: 1.24, duty: 0.50, beats: [0, 0.46, 0.5, 0.96], lift: [0.11, 0.13], bob: 0.020, nod: 1.2, rock: 0.3, roll: 1.6 },
  { v: 3.6, hz: 1.42, duty: 0.42, beats: [0, 0.5, 0.5, 1.0], lift: [0.15, 0.19], bob: 0.034, nod: 0.6, rock: 0.2, roll: 1.2 },
  { v: 5.6, hz: 1.66, duty: 0.335, beats: [-0.28, 0.08, 0.5, 0.74], lift: [0.20, 0.24], bob: 0.045, nod: 5.0, rock: 3.6, roll: 1.0 },
  { v: 10.5, hz: 2.26, duty: 0.205, beats: [-0.38, 0.04, 0.5, 0.91], lift: [0.27, 0.30], bob: 0.050, nod: 6.0, rock: 3.0, roll: 0.8 },
];
const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => lerp(x, b[i], t)) : lerp(a, b, t);
function gaitAt(v) { let i = 0; while (i < GAITS.length - 2 && v > GAITS[i + 1].v) i++; const a = GAITS[i], b = GAITS[i + 1], t = clamp((v - a.v) / (b.v - a.v), 0, 1), o = {}; for (const k in a) o[k] = mix(a[k], b[k], t); return o; }

// joints of the legs at rest, (z, y) in metres
const FORE = { scap: [0.40, 1.47], sho: [0.635, 1.09], elb: [0.415, 0.95], kne: [0.466, 0.515], fet: [0.459, 0.232], cof: [0.522, 0.098], toe: [0.632, 0], x: 0.126, px: 0.13 };
const HIND = { hip: [-0.60, 1.23], sti: [-0.405, 0.945], hok: [-0.735, 0.575], fet: [-0.718, 0.232], cof: [-0.653, 0.098], toe: [-0.543, 0], x: 0.126, px: 0.125 };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], len = a => hypot(a[0], a[1]);
/** A turn in the plane of the leg. Above nought the nose goes down, and a leg swings back. */
const rot = (v, a) => { const c = cos(a), s = sin(a); return [v[0] * c + v[1] * s, v[1] * c - v[0] * s]; }, ang = v => atan2(v[0], v[1]);
const norm = a => a - TAU * Math.round(a / TAU);

const X = new V(1, 0, 0), Yv = new V(0, 1, 0), Zv = new V(0, 0, 1), q0 = new Q(), q1 = new Q(), v0 = new V(), v1 = new V(), m0 = new M4(), m1 = new M4();

export class Horse {
  constructor(o = {}) {
    this.group = new THREE.Group(); const s = clone(lib.scene); this.group.add(s); this.b = {}; this.m = {}; s.traverse(k => { if (k.isBone) this.b[k.name] = k; else if (k.isSkinnedMesh) { this.m[k.name] = k; if (o.coat && k.name !== 'eyes') k.material = lib.coats[o.coat][k.name.startsWith('hair') ? 1 : 0]; k.frustumCulled = false; k.castShadow = k.name !== 'eyes'; k.receiveShadow = true; } });
    this.root = s; this.pos = this.group.position; this.yaw = o.yaw ?? 0; this.v = 0; this.turn = 0; this.side = 0; /* sideways, to its left: between shafts it has to step across */ this.want = 0; this.ph = o.seed ?? 0; this.t = (o.seed ?? 0) * 37; this.seed = o.seed ?? 0; this.moving = 0; this.y = 0; this.pitch = 0; this.roll = 0; this.sway = 0; this.lean = 0;
    this.look = { yaw: 0, pitch: 0 }; this.lookTo = null; this.legs = ['L', 'R'].flatMap(q => [{ q, hind: true }, { q, hind: false }]).map((l, i) => ({ ...l, i, R: l.hind ? HIND : FORE, sx: l.q === 'L' ? 1 : -1, down: true, at: new V(), from: new V(), pitch: 0, yaw: 0, s: 0, load: 1, set: false }));
    this.ear = [0, 0]; this.earTo = [0, 0]; this.earT = 0; this.tail = Array.from({ length: 5 }, () => ({ x: 0, z: 0, vx: 0, vz: 0 })); this.swish = 0; this.swishT = 3 + this.seed * 5; this.restLeg = 0; this.restT = 4 + this.seed * 9; this.restSide = this.seed > 0.5 ? 1 : -1; this.was = {}; this.off = false; this.ez = 0; this.lod(0); this.wasV = 0; this.surge = 0;
  }
  lod(k) { if (this.k === k) return; this.k = k; for (const n in this.m) this.m[n].visible = n === 'eyes' ? !k : n.endsWith('1') === !!k; }
  /** Turn a bone from its rest: q is given in the horse's own axes (x to its left, y up, z ahead). */
  set(n, q) { const r = lib.rest[n], b = this.b[n]; b.quaternion.copy(r.l).multiply(q1.copy(r.iq).multiply(q).multiply(r.q)); }
  e(n, x, y = 0, z = 0) { this.set(n, q0.setFromAxisAngle(Yv, y).multiply(qa.setFromAxisAngle(X, x)).multiply(qb.setFromAxisAngle(Zv, z))); }
  place(x, z, yaw, ground) { this.pos.set(x, ground(x, z), z); this.yaw = yaw; for (const l of this.legs) l.set = false; }
  world(x, z, out) { const c = cos(this.yaw), s = sin(this.yaw); return out.set(this.pos.x + x * c + z * s, 0, this.pos.z - x * s + z * c); }

  /** want: metres a second; steer: radians a second. */
  update(dt, ground) {
    this.t += dt; const t = this.t; this.v += clamp(this.want - this.v, -3.2 * dt, 2.6 * dt); if (abs(this.v) < 0.02 && !this.want) this.v = 0; const v = this.v, acc = dt ? (v - this.wasV) / dt : 0; this.wasV = v; this.surge = damp(this.surge, acc, 4, dt);
    this.yaw += this.turn * dt; const c = cos(this.yaw), s = sin(this.yaw); const sd = this.side; this.pos.x += (s * v + c * sd) * dt; this.pos.z += (c * v - s * sd) * dt;
    const pace = hypot(v, sd), walking = pace > 0.05 || abs(this.turn) > 0.05, eff = max(pace, abs(this.turn) * 0.75), G = gaitAt(eff), up = this.legs.some(l => !l.down); this.moving = damp(this.moving, walking ? 1 : 0, 5, dt); const mv = this.moving * smooth(eff, 0, 1.2);
    if (walking || up) this.ph += dt * G.hz; const S = v / G.hz, SX = sd / G.hz, SA = hypot(S, SX);
    // each hoof: down, or on its way to where it is needed next
    for (const l of this.legs) {
      const R = l.R, beat = G.beats[[0, 1, 2, 3][l.i]], ph = frac(this.ph - beat), D = G.duty, home = this.world(R.x * l.sx * lerp(1, 0.62, smooth(v, 2, 9)), R.toe[0], v0), ahead = S * D * 0.5 + (l.hind ? 0.02 - 0.06 * smooth(v, 4, 10) : -0.03 + 0.09 * smooth(v, 2, 10)) * mv;
      if (!l.set) { l.at.copy(home); l.at.y = ground(home.x, home.z); l.set = true; l.down = true; l.pitch = 0; l.s = 1; l.yaw = this.yaw; }
      const mis = hypot(home.x - l.at.x, home.z - l.at.z);
      if (l.down) {
        l.age = (l.age ?? 0) + dt; const go = walking ? l.age > 0.07 && (ph >= D && ph < D + 0.75 * (1 - D) || mis > min(SA * D * 0.5 + 0.16, 0.66)) /* a leg is never left where it cannot reach */ : mis > 0.05 && !up && l.i === this.legs.reduce((b, k) => { const h = this.world(k.R.x * k.sx, k.R.toe[0], v1), d = hypot(h.x - k.at.x, h.z - k.at.z); return d > b[1] ? [k.i, d] : b; }, [0, 0])[0];
        const p = walking ? ph / D : 0.5, k = smooth(eff, 0.2, 1.5); l.s = p; l.load = sin(PI * clamp(p, 0, 1)) ** 0.7; l.lift = 0; l.pitch = p < 0.10 ? lerp(-0.07, 0, p / 0.10) * k : smooth(p, 0.74, 1.0) ** 1.4 * lerp(0.35, 0.95, k) * (walking ? 1 : 0);
        if (go) { l.down = false; l.from.copy(l.at); l.p0 = max(l.pitch, l.eff ?? 0); l.u = 0; l.y0 = l.yaw; l.dur = (1 - D) / G.hz; l.age = 0; } l.w = l.w ?? new V(); l.w.copy(l.at);
      }
      if (!l.down) {
        l.dur = walking ? (1 - D) / G.hz : max(l.dur, 0.42); l.u = min(1, l.u + dt / l.dur); const u = l.u, left = (1 - u) * l.dur; l.s = u; l.load = 0;
        // where the shoulder or hip will be when it lands
        const ya = this.yaw + this.turn * left, ca = cos(ya), sa = sin(ya), zf = R.toe[0] + ahead, xf = R.x * l.sx * lerp(1, 0.62, smooth(v, 2, 9)) + (sd ? SX * D * 0.5 : this.turn * ahead * 0.3), gx = this.pos.x + ((s + sa) / 2 * v + (c + ca) / 2 * sd) * left + xf * ca + zf * sa, gz = this.pos.z + ((c + ca) / 2 * v - (s + sa) / 2 * sd) * left - xf * sa + zf * ca;
        const f = u * u * (3 - 2 * u) * 0.55 + (1 - (1 - u) ** 1.6) * 0.45 * u + u * 0.45 * (1 - u), h = l.hind ? G.lift[0] : G.lift[1]; l.w = l.w ?? new V(); l.w.set(lerp(l.from.x, gx, f), 0, lerp(l.from.z, gz, f)); const g0 = ground(l.w.x, l.w.z);
        l.lift = h * (sin(PI * u ** 0.72) ** 1.15 * 0.92 + 0.08 * sin(PI * u)) * lerp(0.6, 1, smooth(eff, 0, 1)); l.w.y = max(g0, lerp(l.from.y, g0, smooth(u, 0, 0.5))) + l.lift; const k = smooth(eff, 0.2, 1.5);
        l.pitch = lerp(l.p0, lerp(0.5, 1.75, k) * (l.hind ? 0.72 : 1), smooth(u, 0, 0.24)) * (1 - smooth(u, 0.26, 0.86)) - 0.07 * k * smooth(u, 0.6, 1); l.yaw = l.y0 + norm(ya - l.y0) * smooth(u, 0, 1);
        if (u >= 1) { l.down = true; l.at.set(gx, ground(gx, gz), gz); l.w.copy(l.at); l.lift = 0; l.landed = true; }
      }
    }
    this.pose(dt, ground, G, mv, eff);
  }

  pose(dt, ground, G, mv, eff) {
    const B = this.b, R = lib.rest, t = this.t, P = this.ph, c = cos(this.yaw), s = sin(this.yaw), v = this.v, L = this.legs, run = smooth(eff, 4.2, 6), trot = smooth(eff, 1.9, 2.6) * (1 - run), walk = mv * (1 - trot) * (1 - run);
    // the ground under the body
    const gf = (ground(this.pos.x + s * 0.5, this.pos.z + c * 0.5)), gb = ground(this.pos.x - s * 0.6, this.pos.z - c * 0.6); this.y = this.y0 === undefined ? this.y0 = (gf * 0.55 + gb * 0.45) : damp(this.y, gf * 0.55 + gb * 0.45, 9, dt); this.pitch = damp(this.pitch, -atan2(gf - gb, 1.1) * 0.8, 6, dt);
    // at ease it hangs its weight on three legs, and changes about
    const idle = 1 - this.moving; this.restT -= dt; if (this.restT < 0) { this.restT = 9 + 14 * frac(sin(t * 12.9) * 43758.5); this.restTo = this.restTo ? 0 : 1; if (this.restTo) this.restSide *= -1; } this.restLeg = damp(this.restLeg, idle > 0.95 ? this.restTo ?? 0 : 0, 1.6, dt); const rl = this.restLeg;
    const air = trot * -cos(TAU * (P * 2 - 0.42)) * G.bob + walk * -cos(TAU * (P * 2 - 0.10)) * G.bob + run * sin(TAU * (P + 0.08)) * G.bob, crouch = -0.004 - 0.010 * mv - 0.035 * trot - 0.055 * run, rock = (run * sin(TAU * (P - 0.52)) * G.rock + walk * wave(P * 2, 0.1) * G.rock) * RAD, breath = sin(t * TAU / lerp(4.6, 1.1, smooth(eff, 1, 6)));
    this.lean = damp(this.lean, clamp(this.turn * v * 0.075, -0.22, 0.22), 4, dt); this.sway = damp(this.sway, idle * (0.010 * sin(t * 0.42 + this.seed * 9)) + rl * -this.restSide * 0.022, 3, dt); this.pos.y = this.y;
    const bend = clamp(this.turn * 0.16, -0.22, 0.22), hipDrop = G.roll * RAD * mv * wave(P, 0.05);
    B.Body.position.copy(R.Body.lp).add(v0.set(this.sway + walk * 0.012 * wave(P, 0.12), air + crouch - rl * 0.008, 0)); this.e('Body', this.pitch + rock - clamp(this.surge * 0.010, -0.05, 0.05), 0, -this.lean * 0.9 + hipDrop * -0.25);
    this.e('Hip', run * 6.5 * RAD * sin(TAU * (P - 0.80)), -bend * 0.6 + walk * 0.045 * wave(P, 0.30), hipDrop + rl * this.restSide * -0.055); this.e('Chest', run * -2.5 * RAD * sin(TAU * (P - 0.80)), bend * 0.5 - walk * 0.030 * wave(P, 0.55), -hipDrop * 0.4);
    const bs = 1 + 0.012 * breath * lerp(1, 1.5, run); B.Belly.scale.set(1 + 0.6 * (bs - 1), 1, bs); B.Belly.scale.x = bs;
    // neck and head: nodding at a walk, still at a trot, reaching and gathering at a gallop
    const LK = this.look, to = this.lookTo ?? { yaw: idle * (0.30 * sin(t * 0.23 + this.seed * 20) + 0.16 * sin(t * 0.61)), pitch: idle * (0.10 + 0.10 * sin(t * 0.17 + this.seed * 7)) }; LK.yaw = damp(LK.yaw, to.yaw + bend * 1.6, 2.2, dt); LK.pitch = damp(LK.pitch, to.pitch + 0.06 * walk - 0.03 * trot + 0.30 * run * smooth(v, 4, 10), 2, dt);
    const nod = (walk * G.nod * cos(TAU * (P * 2 - 0.22)) + run * G.nod * sin(TAU * (P - 0.62)) + trot * G.nod * cos(TAU * P * 2)) * RAD, un = -(this.pitch * 0.7 + rock * 0.8), y = LK.yaw, p = LK.pitch;
    this.e('Neck1', p * 0.55 + nod * 0.6 + un * 0.5, y * 0.26); this.e('Neck2', p * 0.30 + nod * 0.3 + un * 0.3, y * 0.30); this.e('Neck3', p * 0.05 - nod * 0.1, y * 0.26); this.e('Head', -p * 0.42 - nod * 0.55 + 0.05 * trot, y * 0.18, y * 0.10);
    this.e('Jaw', max(0, sin(t * 0.37 + this.seed * 5) - 0.86) * 0.5 * idle * (0.5 + 0.5 * sin(t * 7.5)));
    // ears each listen for themselves; they go back a little at speed
    this.earT -= dt; if (this.earT < 0) { this.earT = 0.5 + 2.6 * frac(sin(t * 78.2) * 9631.7); const k = frac(sin(t * 3.7) * 7919) < 0.5 ? 0 : 1; this.earTo[k] = frac(sin(t * 9.1) * 1299.7) < 0.45 ? 0 : (frac(sin(t * 5.3) * 641.3) * 2 - 0.5); } for (const k of [0, 1]) { this.ear[k] = damp(this.ear[k], this.earTo[k] * (1 - 0.6 * run), 11, dt); this.e('Ear' + 'LR'[k], -0.12 * this.ear[k] - 0.38 * run, (k ? -1 : 1) * (0.55 * this.ear[k] + 0.12), (k ? 1 : -1) * 0.05); }
    // the tail hangs, swings with the quarters, streams at speed, and swishes at flies
    this.swishT -= dt; if (this.swishT < 0) { this.swishT = 3.5 + 8 * frac(sin(t * 4.4) * 311.7); this.swish = (frac(sin(t * 8.3) * 91.7) < 0.5 ? -1 : 1); this.sw = 0; } this.sw = (this.sw ?? 9) + dt; const fl = this.sw < 1.25 ? this.swish * sin(this.sw / 1.25 * TAU) * (1 - this.sw / 1.6) * 0.62 * (1 - run) : 0, stream = 0.16 * smooth(v, 1, 3.5) + 0.62 * smooth(v, 3.5, 9);
    this.tail.forEach((k, i) => { const w = [0.35, 0.5, 0.75, 1, 1.1][i], tx = (stream * [0.62, 0.52, 0.28, 0.05, -0.12][i] + 0.05 * wave(P * (run ? 1 : 2), 0.1 - i * 0.12) * mv * w), tz = fl * [0.55, 0.42, 0.30, 0.22, 0.14][i] + walk * 0.05 * wave(P, 0.1 - i * 0.09) * w + 0.012 * sin(t * 0.9 - i * 0.7) * w - bend * 0.25; const st = 95 - i * 13, dm = 10 - i * 0.9; k.vx += ((tx - k.x) * st - k.vx * dm) * dt; k.vz += ((tz - k.z) * st - k.vz * dm) * dt; k.x += k.vx * dt; k.z += k.vz * dt; this.e('Tail' + (i + 1), k.x, 0, k.z); });
    // the legs, last of all, reach from wherever the body now is to where the hooves are
    this.group.rotation.y = this.yaw; this.group.updateMatrixWorld(true); m0.copy(this.group.matrixWorld).invert();
    for (const n of ['Hip', 'Chest']) { const F = this['f' + n] ??= { inv: new M4(), pit: 0 }; m1.multiplyMatrices(m0, B[n].matrixWorld).multiply(mR.compose(R[n].p, R[n].q, ONE).invert()); F.inv.copy(m1).invert(); v1.set(0, 0, 1).transformDirection(m1); F.pit = -Math.asin(clamp(v1.y, -1, 1)); }
    for (const l of L) this.leg(l, rl);
  }

  leg(l, rl) {
    this.off = !l.down && l.held; l.held = l.down; this.ez = l.down ? 0 : 1 - smooth(l.s, 0, 0.42);
    const F = l.hind ? this.fHip : this.fChest, R = l.R, q = l.q; v0.copy(l.w); let pit = l.pitch; v0.applyMatrix4(m0);
    if (l.hind && rl > 0.001 && l.sx === this.restSide) { v0.z += 0.09 * rl; v0.y += 0.0; pit += 0.62 * rl; } // a hind leg at rest stands on its toe
    v0.applyMatrix4(F.inv); const top = l.hind ? HIND.hip : FORE.scap, dx = v0.x - R.px * l.sx, dy = v0.y - top[1], side = atan2(dx, -dy) - atan2((R.x - R.px) * l.sx, top[1]), h = -hypot(dx, dy) + top[1], T = [v0.z, h]; pit -= F.pit;
    // toe, coffin joint, fetlock: under weight the fetlock sinks; in the air it folds
    const air = l.down ? 0 : sin(PI * min(1, l.s * 1.02)), sink = l.down ? 0.30 * l.load * smooth(max(this.v, abs(this.turn)), 0.1, 6) + 0.05 * l.load * this.moving : 0, fold = l.down ? 0.25 : 0.25 + 0.47 * smooth(l.s, 0, 0.30), past = pit0 => pit0 * fold - sink + 0.10 * air;
    let cof, fet, pas; const foot = () => { pas = past(pit); cof = add(T, rot(sub(R.cof, R.toe), pit)); fet = add(cof, rot(sub(R.fet, R.cof), pas)); }; foot();
    if (l.hind) {
      { const far = 1.122; for (let i = 0, d; i < 16 && (d = len(sub(fet, R.hip))) > far && pit < 1.3; i++) { pit += (d - far) * 5; foot(); } }
      const a = sub(R.sti, R.hip), b = sub(R.hok, R.sti), k = sub(R.fet, R.hok), to = sub(fet, R.hip), want = len(to); let lo = -0.62, hi = 1.15; // stifle and hock can only bend together
      const end = u => add(add(a, rot(b, u)), rot(k, u - u * 1.04)); for (let i = 0; i < 18; i++) { const u = (lo + hi) / 2; if (len(end(u)) > want) lo = u; else hi = u; } const u = (lo + hi) / 2, base = norm(ang(to) - ang(end(u)));
      l.eff = pit + F.pit; this.put('Fem' + q, base, side); this.put('Tib' + q, u); this.put('HCan' + q, -u * 1.04); this.put('HPas' + q, pas - base - u + u * 1.04); this.put('HHoof' + q, pit - pas);
    } else {
      const a = sub(R.elb, R.sho), b = sub(R.kne, R.elb), k = sub(R.fet, R.kne), full = len(add(b, k)), far = (len(a) + full) * 0.988; let sc, sho; const blade = () => { sc = -norm(atan2(fet[0] - R.fet[0], R.scap[1] - fet[1])) * 0.46; sho = add(R.scap, rot(sub(R.sho, R.scap), sc)); return len(sub(fet, sho)); };
      for (let i = 0, d = blade(); i < 12 && d > far && pit < 1.3 && fet[0] < sho[0]; i++) { pit += (d - far) * 5; foot(); d = blade(); } l.eff = pit + F.pit; // a leg left far behind comes up on its toe
      { const d = blade(); if (d > far) { const u = sub(fet, sho), o = [u[0] * (far / d - 1), u[1] * (far / d - 1)]; fet = add(fet, o); cof = add(cof, o); } }
      const bend = l.down ? 0.0 : (sin(PI * clamp(l.s * 1.10, 0, 1) ** 0.86) ** 1.35) * lerp(0.35, 1.22, smooth(this.v, 0, 1.6)) * lerp(1, 1.22, smooth(this.v, 2, 9)); let kn = bend, D = len(add(b, rot(k, kn))); const to = sub(fet, sho), d = len(to), r = len(a);
      D = min(full, max(D, sqrt(d * d + r * r - 2 * d * r * cos(0.42)))); /* the elbow never locks straight */  if (d < D - r + 0.02) D = d + r - 0.02; if (d < abs(r - D) + 0.004) D = r + d; { const l1 = len(b), l2 = len(k), i0 = PI - Math.acos(clamp((l1 * l1 + l2 * l2 - full * full) / (2 * l1 * l2), -1, 1)); kn = PI - Math.acos(clamp((l1 * l1 + l2 * l2 - D * D) / (2 * l1 * l2), -1, 1)) - i0; kn = max(0, kn); D = len(add(b, rot(k, kn))); }
      const A = Math.acos(clamp((d * d + r * r - D * D) / (2 * d * r), -1, 1)), dir = ang(to), hum = norm(dir + A - ang(a)), elb = add(sho, rot(a, hum)), ab = norm(ang(sub(fet, elb)) - ang(add(b, rot(k, kn)))); l.dbg = [hum, kn, ab, d - r - D];
      this.put('Scap' + q, sc, side); this.put('Hum' + q, hum - sc); this.put('Rad' + q, ab - hum); this.put('Can' + q, kn); this.put('Pas' + q, pas - ab - kn); this.put('Hoof' + q, pit - pas);
    }
  }
  /** As a hoof leaves the ground the joints carry on from where they were, and find the swing within a few steps of the clock. */
  put(n, a, side = 0) { const o = this.was[n] ??= { a, d: 0 }; if (this.off) o.d = norm(o.a - a); a += o.d * this.ez; o.a = a; q0.setFromAxisAngle(X, a); if (side) q0.premultiply(qa.setFromAxisAngle(Zv, side)); this.set(n, q0); }
}
const qa = new Q(), qb = new Q(), mR = new M4(), ONE = new V(1, 1, 1);
