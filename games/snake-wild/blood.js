import * as THREE from 'three';
import { jungle, shared } from './shading.js';
import { WATER } from './terrain.js';
import { TAU, clamp, damp, lerp, smooth } from './util.js';

// Three bites can show at once: where along the body, where around it, how thick it is there, and how fresh.
export const WOUNDS = 3;
export const wounds = { uWound: { value: Array.from({ length: WOUNDS }, () => new THREE.Vector4()) }, uHurt: { value: Array.from({ length: WOUNDS }, () => new THREE.Vector4()) }, uRows: { value: new Array(WOUNDS).fill(.3) } };
// Teeth go in along two rows, then the shaking drags some of them through the skin. Scales come away whole, the flesh under them shows, and blood fills the grooves before it runs.
export const woundHead = /* glsl */`
uniform vec4 uWound[${WOUNDS}], uHurt[${WOUNDS}]; uniform float uRows[${WOUNDS}]; float wUp, wGloss, wFlat, wEdge;
float wHash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
// The middle of the scale a point lies on, in the same tiling the scale texture is made from.
vec2 wScale(vec2 uv) { vec2 g = uv * 8., mid = g; float best = -9.;
  for (int k = 0; k < 2; k++) { float o = float(k) * .5; vec2 c = floor(g - o) + .5 + o, d = (g - c) * 2., q = abs(d); float v = 1. - pow(clamp(pow(pow(q.x, 1.25) + pow(q.y, 1.25), .8) / 1.03, 0., 1.), 3.2) + max(0., .05 - q.x * .3) * 1.2 - d.y * .2; if (v > best) { best = v; mid = c; } }
  return mid / 8.; }
// How far inside a tear a point is; below zero, how far outside. x runs round the body, y along it; rows is how far to either side the teeth stood.
float wTear(vec2 p, vec2 seed, float grow, float rows) {
  p += (vec2(wNoise(p * 9. + seed), wNoise(p * 9. + seed + 31.)) - .5) * .040 + (vec2(wNoise(p * 31. + seed), wNoise(p * 31. + seed + 17.)) - .5) * .018; float best = -9.;
  for (int k = 0; k < 2; k++) { if (rows < 0.) { float f = k == 0 ? -.33 : .33; for (int j = 0; j < 4; j++) { float a = wHash(vec2(float(j) + 3., f * 9.) + seed); vec2 q = p - (j == 3 ? vec2(.24, f) : vec2(-.25 + .05 * abs(float(j) - 1.), f + (float(j) - 1.) * .15)); float t = clamp(-q.x * (j == 3 ? 1. : -1.) / .07, 0., 1.); best = max(best, mix(.020, .031, a) * (1. - .75 * t) - length(q - vec2((j == 3 ? -1. : 1.) * t * .07 * grow, 0.))); } continue; } // claws: three in front, one behind, for each foot
    float side = k == 0 ? -1. : 1., c = floor(p.x / .128 + .5); // one hole for every tooth, and from most of them a rip the way the head was thrown
    for (int j = -1; j <= 1; j++) { float id = c + float(j), a = wHash(vec2(id + 9., side * 5.) + seed), b = wHash(vec2(id * 1.7 + 3., side) + seed), d = wHash(vec2(id * 2.3, side * 3.) + seed); if (abs(id) > 5. || a < .06) continue;
      vec2 from = vec2((id + (a - .5) * .42) * .128, side * rows * (1. - .16 * (id / 5.)) + (b - .5) * .045), way = vec2((a - .5) * .10, (d > .42 ? side : -side) * (.03 + .30 * b * b * b + .05 * a)) * grow; float big = mix(.013, .032, d * d) * (1. - .35 * abs(id) / 5.), t = clamp(dot(p - from, way) / dot(way, way), 0., 1.);
      best = max(best, big * (1. - .82 * t) - length(p - from - way * t)); } }
  return best; }
vec3 jWounds(vec3 skin, vec2 uv) {
  wUp = 0.; wGloss = 0.; wFlat = 0.; wEdge = 0.; float s = uv.y * .62; vec4 tile = texture2D(uScale, uv); vec2 mid = wScale(uv);
  for (int n = 0; n < ${WOUNDS}; n++) {
    vec4 w = uWound[n], h = uHurt[n]; if (w.z <= 0. || abs(s - w.x) > 1.05) continue; // w: along, around, girth, how long it has run. h: open, clotted, healed, blood lying on the skin
    float e = w.z / .45, turnup = w.z * 1.257 / e; vec2 seed = vec2(w.x * 7.3, w.y * 3.1);
    vec2 p = vec2((uv.x - w.y) * turnup, (s - w.x) / e), m = vec2((mid.x - w.y) * turnup, (mid.y * .62 - w.x) / e); float grow = min(1., .35 + w.w * 6.);
    float rows = uRows[n], cut = wTear(p, seed, grow, rows), base = wTear(m, seed, grow, rows), id = tile.g, high = tile.r, groove = 1. - smoothstep(.10, .62, high), open = 1. - h.z;
    float bare = step(-.012 - .030 * id, base) * smoothstep(.03, .30, high), slit = smoothstep(-.003, .004, cut), deep = smoothstep(.008, .030, cut), raw = max(bare, slit), loose = smoothstep(-.11, -.045, base) * (1. - bare) * step(.45, id);
    float grain = wNoise(p * 24. + seed), fine = wNoise(p * 85. + seed), fibre = wNoise(vec2(p.x * 95., p.y * 13.) + seed + 3. * grain), near = smoothstep(-.30, -.01, cut);
    // Blood: heaviest at the edges, along the grooves further out, and running down the flank in a few threads that find their way between the scales.
    float out_ = sign(w.y - 2.5) * (uv.x - 2.5), down = abs(uv.x - 2.5) * turnup, lane = .062, wob = (wNoise(vec2(down * 5., p.y * 1.5) + seed) - .5) * .085 + (id - .5) * .010 * (1. - high), c = floor((p.y + wob) / lane + .5), run = 0.;
    if (w.w > .02 && down > .06) for (int j = -1; j <= 1; j++) { float k = c + float(j), a = wHash(vec2(k, 41.) + seed), b = wHash(vec2(k, 53.) + seed); if (abs(k * lane) > .62 || a < .30) continue; float top = (out_ > 0. ? .16 + .62 * b : .04 + .20 * b), y0 = (k + (b - .5) * .5) * lane; if (wTear(vec2((out_ > 0. ? 1. : -1.) * sign(w.y - 2.5) * top - (w.y - 2.5) * turnup, y0), seed, grow, rows) < -.05) continue; // it only runs from where it is torn
      float len = (.10 + .75 * a * a * a) * w.w, t = (down - top) / max(.02, len); if (t < 0. || t > 1.) continue; float x = abs(p.y + wob - y0), half_ = mix(.021, .0055, pow(t, .7)) * (.55 + .7 * b) + .0055 * smoothstep(.90, .97, t); run = max(run, smoothstep(half_ * 1.5, half_ * .45, x) * smoothstep(1., .985, t) * mix(1., .72, t)); }
    float soak = near * near * .78 + .34 * (grain - .5) * smoothstep(-.42, -.05, cut) + run * 1.15 + .50 * smoothstep(rows + .30, rows - .04, abs(p.y)) * smoothstep(.95, .30, abs(p.x)) * smoothstep(.30, .72, wNoise(p * 7.5 + seed) * .7 + grain * .3) + .30 * smoothstep(-.02, .0, cut), film = smoothstep(.34, .66, soak + (groove - .42) * .52 * smoothstep(-.55, -.08, max(cut, run - .55))) * h.w;
    vec3 blood = mix(mix(vec3(.215, .0045, .0035), vec3(.085, .0022, .0020), smoothstep(.55, 1.1, near * near * h.w * .9 + .30 * groove)), vec3(.036, .0045, .0030), h.y) * (.82 + .30 * grain);
    // Bruised, dulled scales round about; the loose ones stand up and darken at the root.
    skin = mix(skin, skin * vec3(.46, .38, .34), smoothstep(-.16, .0, cut) * .75 * open); skin *= 1. - .45 * loose * (1. - high) * open;
    vec3 flesh = mix(mix(vec3(.255, .034, .026), vec3(.40, .115, .080), smoothstep(.55, .85, fibre)), vec3(.120, .010, .009), smoothstep(.35, .75, grain)); flesh = mix(flesh, vec3(.034, .0022, .0020), deep * .92); flesh = mix(flesh, vec3(.52, .36, .27), smoothstep(.004, -.002, abs(cut) - .002) * step(.45, fine) * .35 * (1. - h.w * .7)); // a pale edge of torn skin
    flesh = mix(flesh, vec3(.062, .013, .008) * (.6 + .8 * fine), h.y * .85); skin = mix(skin, flesh, raw * open);
    film *= mix(1., .80 - .35 * smoothstep(.5, .8, fibre) * (1. - deep), raw); skin = mix(skin, skin * vec3(.62, .05, .045), min(1., film * 1.6)); skin = mix(skin, blood, smoothstep(.30, .95, film) * .94);
    skin = mix(skin, vec3(.36, .39, .24) * (.75 + .3 * fine) * (.5 + .5 * high), raw * h.z * .6); // a pale scar where new scales have closed over
    if (abs(fwidth(bare) + fwidth(loose * .5)) > .12) wEdge = 1.; wUp += (-raw * .0085 * (.8 + .4 * fibre) - deep * .016 + smoothstep(-.030, -.004, cut) * (1. - slit) * .006 + loose * high * .007 + film * .0022) * mix(1., .2, h.z) * e; wFlat = max(wFlat, max(raw * .9, film * .35) * open); wGloss = max(wGloss, max(film, raw * .85) * (1. - .8 * h.y) * open);
  }
  return skin;
}
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); g *= min(1., 1.1 * abs(det) / max(length(g), 1e-9)); return normalize(abs(det) * n + g); }`;

const PUFFS = 128, SPOTS = 96, DROPS = 72, UP = new THREE.Vector3(0, 1, 0);
const CLOUD = /* glsl */`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`;

// What a bite leaves around it: a haze that hangs and thins in water, drops and spots on land.
export class Blood {
  constructor(scene, terrain, water) {
    this.scene = scene; this.most = scene.userData.tier === 0 ? .5 : scene.userData.tier === 1 ? .75 : 1; this.terrain = terrain; this.water = water; this.list = []; this.group = new THREE.Group(); scene.add(this.group); this.o = new THREE.Object3D();
    const quad = new THREE.PlaneGeometry(1, 1), inst = (g, n, m) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = n; o.visible = false; this.group.add(o); return o; };
    // Each wisp: where it is, how wide, how dense, and its own pattern.
    this.puffs = Array.from({ length: PUFFS }, () => ({ life: 0 })); this.at = 0; const g = quad.clone(); this.look = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aLook', this.look);
    this.haze = inst(g, PUFFS, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime },
      vertexShader: 'attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vW = transpose(mat3(viewMatrix)) * c.xyz + cameraPosition; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }',
      fragmentShader: `varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; ${CLOUD}
        void main() { float r = length(vP); if (r > 1. || vW.y > ${WATER.toFixed(3)}) discard; vec2 p = vec2(vW.x + vW.z * .7, vW.y * 1.15 + (vW.z - vW.x) * .3) * 2.1 + vP * .35 + vL.y * .9; float t = vL.z * .11; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float rib = 1. - abs(n2(p * 2.3 + w * 4.2 + 5.) * 2. - 1.), f = n2(p * 1.4 + w * 2.8) * .50 + rib * rib * .34 + n2(p * 6.1 + w * 3. - t) * .16;
          float a = smoothstep(.36, .88, f + (1. - r) * .26 - .03 - min(.10, vL.z * .018)) * smoothstep(1., .1, r) * vL.x * smoothstep(0., .22, ${WATER.toFixed(3)} - vW.y) * (cameraPosition.y < 0. ? .36 : 1.25) * smoothstep(.7, 2.6, vD); if (a < .004) discard;
          float deep = clamp(${WATER.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.230, .0085, .007), vec3(.070, .003, .003), clamp(f * .9 - .15 + a * .75, 0., 1.)) * mix(1.1, .55, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); this.haze.renderOrder = 1.6;
    // Spots soak into whatever they land on and darken as they dry.
    const s = new THREE.PlaneGeometry(1, 1); s.rotateX(-Math.PI / 2); this.spotLook = new THREE.InstancedBufferAttribute(new Float32Array(SPOTS * 2), 2).setUsage(THREE.DynamicDrawUsage); s.setAttribute('aSpot', this.spotLook); this.spots = Array.from({ length: SPOTS }, () => ({ life: 0 })); this.spot = 0;
    this.stain = inst(s, SPOTS, jungle(new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .3, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { tag: 'stain', vertexHead: 'attribute vec2 aSpot; varying vec2 vSpot, vP;', vertex: 'vSpot = aSpot; vP = uv * 2. - 1.;', fragmentHead: `varying vec2 vSpot, vP; ${CLOUD}`,
      color: '{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.115, .0035, .0025), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }' })); this.stain.receiveShadow = true; this.stain.renderOrder = 1;
    this.drops = Array.from({ length: DROPS }, () => ({ on: false })); this.drop = 0; this.fall = inst(new THREE.SphereGeometry(1, 7, 5), DROPS, new THREE.MeshStandardMaterial({ color: 0x5a0806, roughness: .12 }));
  }
  dispose() { this.scene.remove(this.group); for (const m of [this.haze, this.stain, this.fall]) { m.geometry.dispose(); m.material.dispose(); m.dispose(); } wounds.uWound.value.forEach((v) => v.set(0, 0, 0, 0)); }
  // A new wound at arc `s`, opened from the side `side` (-1 or 1, which flank).
  // Rows below zero are the marks of two clawed feet instead of teeth.
  open(s, side, r, power, rows = .3) { if (this.list.length === WOUNDS) this.list.shift(); const w = { s, around: 2.5 + side * .55, r, power, rows: rows < 0 ? -1 : clamp(rows * .45 / r, .16, .5), t: 0, film: 0, next: 0, run: 0 }; this.list.push(w); return w; }
  puff(x, y, z, size, dense, life, vx = 0, vy = 0, vz = 0) { const p = this.puffs[this.at = (this.at + 1) % PUFFS]; Object.assign(p, { x, y, z, size, dense, life, t: 0, vx, vy, vz, id: Math.random() }); }
  mark(x, z, size, way = 0, long = 1) { const T = this.terrain; if (T.height(x, z) < WATER + .02) return; Object.assign(this.spots[this.spot = (this.spot + 1) % SPOTS], { x, z, size, way, long, life: 70, t: 0, id: Math.random() }); }
  drip(x, y, z, vx = 0, vy = 0, vz = 0, size = .014 + Math.random() * .012) { Object.assign(this.drops[this.drop = (this.drop + 1) % DROPS], { x, y, z, vx, vy, vz, size, on: true }); }
  // The moment the teeth go in: a dark cloud under water, and above it a spray that lands where it was thrown.
  burst(x, y, z, r) {
    const R = () => (Math.random() - .5) * 2; if (y < WATER + .1) for (let i = 0; i < 30 * this.most; i++) { const a = Math.random() * TAU, v = .2 + Math.random() * 1.9; this.puff(x + R() * r * .6, Math.min(WATER - .1, y + R() * r * .7), z + R() * r * .6, .26 + Math.random() * .60, .44 + Math.random() * .34, 8 + Math.random() * 6, Math.cos(a) * v, R() * .75 + .1, Math.sin(a) * v); }
    if (y > WATER - r * .9) this.spurt(x, Math.max(y + r * .5, WATER + .05), z, 0, 0, 18);
  }
  // Drops thrown off by a jerk of the head, mostly the way it went.
  spurt(x, y, z, dx, dz, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = Math.random() * 1.5; this.drip(x + Math.cos(a) * .12, y, z + Math.sin(a) * .12, Math.cos(a) * v + dx * (.5 + Math.random()), .7 + Math.random() * 2, Math.sin(a) * v + dz * (.5 + Math.random()), .005 + .012 * Math.random() ** 2); } }
  // The jaws worrying at it: every jerk pushes out more, to one side and then the other.
  jerk(x, y, z, dx, dz, r) {
    const R = () => (Math.random() - .5) * 2; if (y < WATER + .1) for (let i = 0; i < 8 * this.most; i++) this.puff(x + R() * r * .7, Math.min(WATER - .08, y + R() * r * .6), z + R() * r * .7, .24 + Math.random() * .50, .34 + Math.random() * .30, 8 + Math.random() * 5, dx * (.4 + Math.random() * 2) + R() * .6, .05 + R() * .4, dz * (.4 + Math.random() * 2) + R() * .6);
    if (y > WATER - r * .9) this.spurt(x, Math.max(y + r * .3, WATER + .05), z, dx * 1.3, dz * 1.3, 16);
    if (y > WATER) for (let i = 0; i < 3; i++) this.mark(x + dx * Math.random() * .9 + R() * .25, z + dz * Math.random() * .9 + R() * .25, .12 + Math.random() * .22, Math.atan2(dz, dx) + R() * .3, 1.6 + Math.random() * 1.6);
  }
  update(dt, python) {
    const c = python.c, S = python.s, r = python.r, N = python.rings, W = wounds.uWound.value, H = wounds.uHurt.value;
    for (let n = 0; n < WOUNDS; n++) {
      const w = this.list[n]; if (w) w.t += dt * (1 + 5 * python.moult.fresh); if (!w || w.t < 0) { W[n].z = 0; continue; } let k = 1; while (k < N - 1 && S[k] < w.s) k++;
      const a = (k - 1) * 3, b = k * 3, e = (k + 1) * 3, y = c[b + 1], wet = y < WATER - r[k] * .2, bleed = smooth(26, 5, w.t) * w.power, l = Math.hypot(c[a] - c[e], c[a + 2] - c[e + 2]) || 1, sd = Math.sign(w.around - 2.5), ox = -(c[a + 2] - c[e + 2]) / l * sd, oz = (c[a] - c[e]) / l * sd;
      w.film = damp(w.film, wet ? .16 * bleed : Math.max(w.film * .985, bleed), wet ? 1.6 : bleed > .05 ? .55 : .02, dt); // water washes it clean as fast as it runs
      w.run = damp(w.run, wet ? .3 : 1, wet ? .3 : .45, dt); W[n].set(w.s, w.around, w.r, w.run); wounds.uRows.value[n] = w.rows; H[n].set(bleed, smooth(12, 45, w.t), smooth(70, 170, w.t), w.film);
      if (bleed > .04) {
        const j = () => (Math.random() - .5) * r[k], x = c[b] + ox * r[k] * .55 + j(), z = c[b + 2] + oz * r[k] * .55 + j(), hx = w.x === undefined ? 0 : c[b] - w.x, hz = w.x === undefined ? 0 : c[b + 2] - w.z, moved = Math.hypot(hx, hz); w.next -= dt;
        if (wet) { // moving, it leaves an unbroken trail; still, the cloud builds round it
          const gap = lerp(.42, .24, bleed) / this.most, n = Math.min(4, moved / gap | 0); if (w.x === undefined || moved > 1.5) { w.x = c[b]; w.z = c[b + 2]; }
          for (let q = 1; q <= n; q++) this.puff(w.x + hx * q / n + ox * r[k] * .6 + j() * .5, Math.min(WATER - .1, y + r[k] * .4 + j() * .4), w.z + hz * q / n + oz * r[k] * .6 + j() * .5, .15 + .11 * Math.random(), .34 + .40 * bleed, 5 + 4 * bleed, ox * .14 + hx * .5 + j() * .2, .03 + Math.random() * .07, oz * .14 + hz * .5 + j() * .2);
          if (n) { w.x = c[b]; w.z = c[b + 2]; w.next = .3; } else if (w.next < 0) { w.next = lerp(.9, .24, bleed) * (.7 + Math.random() * .6) / this.most; this.puff(x, Math.min(WATER - .1, y + r[k] * .5), z, .12 + .12 * Math.random(), .34 + .38 * bleed, 5 + 4 * bleed, ox * .12 + j() * .2, .05 + Math.random() * .08, oz * .12 + j() * .2); }
        } else {
          w.x = undefined; if (w.next < 0) { w.next = lerp(2.4, .22, bleed) * (.6 + Math.random() * .8); this.drip(c[b] + ox * r[k] * .92, y - r[k] * .2, c[b + 2] + oz * r[k] * .92); }
          // Crawling, the wet flank wipes itself along the ground.
          if ((w.way = (w.way || 0) + python.speed * dt) > .42 && w.t < 14) { w.way = 0; if (Math.random() < bleed) this.mark(c[b] + ox * r[k] * .7, c[b + 2] + oz * r[k] * .7, .05 + .09 * Math.random() * bleed, Math.atan2(c[a + 2] - c[e + 2], c[a] - c[e]), 2 + Math.random() * 3); }
        }
      }
    }
    // Wisps slow, widen and thin until nothing is left.
    let live = 0; const o = this.o, L = this.look.array; o.rotation.set(0, 0, 0); this.puffs.forEach((p, i) => {
      if (p.life <= 0) { o.position.set(0, -50, 0); o.scale.setScalar(1e-4); o.updateMatrix(); this.haze.setMatrixAt(i, o.matrix); L[i * 3] = 0; return; } live++; p.t += dt; const q = p.t / p.life, slow = Math.exp(-1.5 * dt), T = this.terrain; p.vx *= slow; p.vy *= slow; p.vz *= slow; const t = shared.uTime.value * .5;
      p.x += (p.vx + Math.sin(t + p.id * 40 + p.z) * .035) * dt; p.y += (p.vy + Math.sin(t * 1.3 + p.id * 70) * .018) * dt; p.z += (p.vz + Math.cos(t * .8 + p.id * 50 + p.x) * .035) * dt; const size = p.size * (1 + 2.9 * Math.sqrt(q)); p.y = clamp(p.y, T.groundHeight(p.x, p.z) + .08, WATER - .05);
      o.position.set(p.x, p.y, p.z); o.scale.setScalar(size * 1.7); o.updateMatrix(); this.haze.setMatrixAt(i, o.matrix); L[i * 3] = p.dense * smooth(0, .03, q) * (1 - smooth(.18, 1, q)) ** 1.3; L[i * 3 + 1] = p.id; L[i * 3 + 2] = p.t; if (q >= 1) p.life = 0; });
    this.haze.visible = live > 0; if (live) { this.look.needsUpdate = this.haze.instanceMatrix.needsUpdate = true; }
    live = 0; this.drops.forEach((d, i) => { if (d.on) { d.vy -= 9.2 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const g = this.terrain.height(d.x, d.z); if (d.y < Math.max(g, WATER)) { d.on = false; if (g < WATER) { this.puff(d.x, WATER - .07, d.z, .05 + d.size * 2, .5, 3.5); this.water.pond.poke(d.x, d.z, .16, -.010); } else this.mark(d.x, d.z, d.size * lerp(6, 11, Math.random())); } }
      if (d.on) { live++; o.position.set(d.x, d.y, d.z); const v = Math.hypot(d.vx, d.vy, d.vz) || 1; o.quaternion.setFromUnitVectors(UP, (this.dir ||= new THREE.Vector3()).set(d.vx / v, d.vy / v, d.vz / v)); const long = 1 + Math.min(3, v * .7); o.scale.set(d.size * .8, d.size * long, d.size * .8); } else { o.position.set(0, -50, 0); o.quaternion.identity(); o.scale.setScalar(1e-4); } o.updateMatrix(); this.fall.setMatrixAt(i, o.matrix); }); if (this.fall.visible || live) this.fall.instanceMatrix.needsUpdate = true; this.fall.visible = live > 0;
    o.quaternion.identity(); live = 0; const A = this.spotLook.array, T = this.terrain, nrm = this.nrm ||= new THREE.Vector3(); this.spots.forEach((p, i) => { if (p.life <= 0) { o.position.set(0, -50, 0); o.scale.setScalar(1e-4); o.quaternion.identity(); o.updateMatrix(); this.stain.setMatrixAt(i, o.matrix); return; } live++; p.t += dt; if (p.t > p.life) p.life = 0; A[i * 2] = (1 - smooth(.55, 1, p.t / 70)) * lerp(1, .72, smooth(0, 14, p.t)); A[i * 2 + 1] = p.id;
      const e = .12; nrm.set(T.height(p.x - e, p.z) - T.height(p.x + e, p.z), e * 2, T.height(p.x, p.z - e) - T.height(p.x, p.z + e)).normalize(); o.quaternion.setFromUnitVectors(UP, nrm).multiply((this.spin ||= new THREE.Quaternion()).setFromAxisAngle(UP, -p.way)); o.position.set(p.x, T.height(p.x, p.z) + .022, p.z); o.scale.setScalar(p.size * 1.6 * lerp(.5, 1, smooth(0, .5, p.t))); o.scale.x *= p.long; o.updateMatrix(); this.stain.setMatrixAt(i, o.matrix); });
    if (this.stain.visible || live) { this.spotLook.needsUpdate = this.stain.instanceMatrix.needsUpdate = true; } this.stain.visible = live > 0; o.quaternion.identity();
  }
}
