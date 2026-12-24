import * as THREE from 'three';
import { jungle, shared } from './shading.js';
import { WATER } from './terrain.js';
import { TAU, clamp, damp, lerp, smooth } from './util.js';

// Three bites can show at once: where along the body, where around it, how thick it is there, and how fresh.
export const WOUNDS = 3;
export const wounds = { uWound: { value: Array.from({ length: WOUNDS }, () => new THREE.Vector4()) }, uHurt: { value: Array.from({ length: WOUNDS }, () => new THREE.Vector4()) } };
// Two rows of tooth marks where the jaws closed across the back, dragged a little along the body by the shaking.
export const woundHead = /* glsl */`
uniform vec4 uWound[${WOUNDS}], uHurt[${WOUNDS}]; float wUp, wGloss;
float wHash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
vec3 jWounds(vec3 skin, float around, float s) {
  wUp = 0.; wGloss = 0.;
  for (int n = 0; n < ${WOUNDS}; n++) {
    vec4 w = uWound[n], h = uHurt[n]; if (w.z <= 0. || abs(s - w.x) > 1.15) continue; // h: open, clotted, healed, blood lying on the skin
    float z = s - w.x, x = (around - w.y) * w.z * 1.257, down = abs(around - 2.5) * w.z * 1.257, e = w.z / .45, hole = 0., torn = 0., red = 0., film = 0.; vec2 seed = vec2(w.x * 7.3, w.y * 3.1);
    for (int k = 0; k < 2; k++) {
      float side = k == 0 ? -1. : 1., row = z - side * (.235 + .05 * x * x) * e, step_ = .155 * e, c = floor(x / step_ + .5);
      for (int j = -1; j <= 1; j++) {
        float id = c + float(j), a = wHash(vec2(id, side * 5.) + seed), b = wHash(vec2(id * 1.7 + 3., side) + seed); if (abs(id * step_) > .62 * e || a < .2) continue;
        vec2 q = vec2(x - (id + (a - .5) * .7) * step_, row - (b - .5) * .13 * e); float big = mix(.011, .027, b * b) * e * (1. - .35 * smoothstep(.2, .62, abs(id * step_) / e)), drag = (.4 + 3.2 * a * a * a) * big * 1.8;
        q.y -= clamp(q.y, a > .5 ? 0. : -drag, a > .5 ? drag : 0.); q += (wNoise(vec2(x, z) * 46. / e + seed) - .5) * .016 * e; float d = length(q) / big;
        hole = max(hole, smoothstep(1., .62, d)); torn = max(torn, smoothstep(1.75, 1.05, d)); red = max(red, smoothstep(9., 1., d));
      }
      // What runs from each hole goes down the flank and thins out.
      if (abs(row) < .09 * e) for (int j = -4; j <= 4; j++) {
        float id = c + float(j), a = wHash(vec2(id, side * 5.) + seed); if (abs(id * step_) > .62 * e || a < .2) continue;
        float under = down - abs((id * step_) / (w.z * 1.257) + w.y - 2.5) * w.z * 1.257, len = (.10 + .44 * a) * e, thin = clamp(1. - under / len, 0., 1.), wob = (wNoise(vec2(under * 9., id * 4.) + seed) - .5) * .06 * e;
        film = max(film, smoothstep(.030 * e, .010 * e, abs(row + wob) / (.35 + .65 * thin)) * smoothstep(-.01, .03, under) * smoothstep(0., .3, thin));
      }
    }
    float grain = wNoise(vec2(x, z) * 22. + seed), fine = wNoise(vec2(x, z) * 75. + seed), smear = smoothstep(.42, .80, grain * .6 + red * .55) * smoothstep(1.05 * e, .3 * e, length(vec2(x * .8, z)));
    film = max(film * .95, smear) * h.w; float open = 1. - h.z; vec3 fresh = mix(vec3(.17, .003, .003), vec3(.055, .004, .003), h.y);
    skin = mix(skin, skin * vec3(.50, .34, .36) + vec3(.012, .0, .0), red * .85 * open); // bruised
    film = clamp(film, 0., 1.); skin = mix(skin * mix(vec3(1.), vec3(.55, .02, .02), min(1., film * 2.2)), mix(fresh, vec3(.10, .003, .003), fine) * (.7 + .5 * grain), smoothstep(.25, .95, film) * .95); // thin blood stains what is under it, thick blood hides it
    vec3 flesh = mix(vec3(.34, .060, .050), vec3(.13, .030, .022), h.y) * (.75 + .5 * fine); skin = mix(skin, flesh, clamp(torn - hole * .6, 0., 1.) * open * .92);
    skin = mix(skin, mix(vec3(.055, .003, .002), vec3(.035, .008, .004), h.y), hole * open);
    skin = mix(skin, vec3(.42, .46, .30) * (.8 + .3 * fine), torn * h.z * .55); // a pale scar where new scales have closed over
    wUp += ((torn - hole * 1.9) * .012 + film * .003) * mix(1., .25, h.z) * e; wGloss = max(wGloss, max(film, torn) * (1. - h.y) * open);
  }
  return skin;
}
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); return normalize(abs(det) * n + g); }`;

const PUFFS = 72, SPOTS = 46, DROPS = 26, UP = new THREE.Vector3(0, 1, 0);
const CLOUD = /* glsl */`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`;

// What a bite leaves around it: a haze that hangs and thins in water, drops and spots on land.
export class Blood {
  constructor(scene, terrain, water) {
    this.scene = scene; this.terrain = terrain; this.water = water; this.list = []; this.group = new THREE.Group(); scene.add(this.group); this.o = new THREE.Object3D();
    const quad = new THREE.PlaneGeometry(1, 1), inst = (g, n, m) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = n; o.visible = false; this.group.add(o); return o; };
    // Each wisp: where it is, how wide, how dense, and its own pattern.
    this.puffs = Array.from({ length: PUFFS }, () => ({ life: 0 })); this.at = 0; const g = quad.clone(); this.look = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aLook', this.look);
    this.haze = inst(g, PUFFS, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime },
      vertexShader: 'attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }',
      fragmentShader: `varying vec2 vP; varying vec3 vL; varying float vD, vY; ${CLOUD}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vP * 1.5 + vL.y * 37.; float t = vL.z * .16; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float f = n2(p * 1.6 + w * 2.6) * .55 + n2(p * 3.7 + w * 3.4 - t) * .3 + n2(p * 8.1 + w * 2.) * .15;
          float a = smoothstep(.30, .74, f + (1. - r) * .30 - .06) * smoothstep(1., .25, r) * vL.x * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${WATER.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.36, .012, .010), vec3(.13, .006, .008), clamp(f * 1.3 - .2 + a * .4, 0., 1.)) * mix(1., .62, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); this.haze.renderOrder = 1.6;
    // Spots soak into whatever they land on and darken as they dry.
    const s = new THREE.PlaneGeometry(1, 1); s.rotateX(-Math.PI / 2); this.spotLook = new THREE.InstancedBufferAttribute(new Float32Array(SPOTS * 2), 2).setUsage(THREE.DynamicDrawUsage); s.setAttribute('aSpot', this.spotLook); this.spots = Array.from({ length: SPOTS }, () => ({ life: 0 })); this.spot = 0;
    this.stain = inst(s, SPOTS, jungle(new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .3, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { tag: 'stain', vertexHead: 'attribute vec2 aSpot; varying vec2 vSpot, vP;', vertex: 'vSpot = aSpot; vP = uv * 2. - 1.;', fragmentHead: `varying vec2 vSpot, vP; ${CLOUD}`,
      color: '{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.20, .006, .004), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }' })); this.stain.receiveShadow = true; this.stain.renderOrder = 1;
    this.drops = Array.from({ length: DROPS }, () => ({ on: false })); this.drop = 0; this.fall = inst(new THREE.SphereGeometry(1, 7, 5), DROPS, new THREE.MeshStandardMaterial({ color: 0x5a0806, roughness: .12 }));
  }
  dispose() { this.scene.remove(this.group); for (const m of [this.haze, this.stain, this.fall]) { m.geometry.dispose(); m.material.dispose(); m.dispose(); } wounds.uWound.value.forEach((v) => v.set(0, 0, 0, 0)); }
  // A new wound at arc `s`, opened from the side `side` (which way round the body the jaws came).
  open(s, side, r, power) { if (this.list.length === WOUNDS) this.list.shift(); const w = { s, around: 2.5 + side * .55, r, power, t: 0, film: 0, next: 0 }; this.list.push(w); return w; }
  puff(x, y, z, size, dense, life, vx = 0, vy = 0, vz = 0) { const p = this.puffs[this.at = (this.at + 1) % PUFFS]; Object.assign(p, { x, y, z, size, dense, life, t: 0, vx, vy, vz, id: Math.random() }); }
  mark(x, z, size) { const T = this.terrain; if (T.height(x, z) < WATER + .02) return; Object.assign(this.spots[this.spot = (this.spot + 1) % SPOTS], { x, z, size, life: 70, t: 0, id: Math.random() }); }
  drip(x, y, z, vx = 0, vy = 0, vz = 0, size = .014 + Math.random() * .012) { Object.assign(this.drops[this.drop = (this.drop + 1) % DROPS], { x, y, z, vx, vy, vz, size, on: true }); }
  // The moment the teeth go in.
  burst(x, y, z, r) {
    const R = () => (Math.random() - .5) * 2; if (y < WATER + .1) for (let i = 0; i < 15; i++) this.puff(x + R() * r * .9, Math.min(WATER - .12, y + R() * r * .8), z + R() * r * .9, .16 + Math.random() * .2, .5 + Math.random() * .25, 6 + Math.random() * 4, R() * .5, R() * .22, R() * .5);
    if (y > WATER - r * .6) for (let i = 0; i < 9; i++) this.drip(x + R() * r * .6, y + r * .5, z + R() * r * .6, R() * 1.5, .5 + Math.random() * 1.3, R() * 1.5);
  }
  update(dt, python) {
    const c = python.c, S = python.s, r = python.r, N = python.rings, W = wounds.uWound.value, H = wounds.uHurt.value;
    for (let n = 0; n < WOUNDS; n++) {
      const w = this.list[n]; if (!w) { W[n].z = 0; continue; } w.t += dt * (1 + 5 * python.moult.fresh); let k = 1; while (k < N - 1 && S[k] < w.s) k++;
      const a = (k - 1) * 3, b = k * 3, e = (k + 1) * 3, y = c[b + 1], wet = y < WATER - r[k] * .2, bleed = smooth(26, 5, w.t) * w.power, l = Math.hypot(c[a] - c[e], c[a + 2] - c[e + 2]) || 1, sd = Math.sign(w.around - 2.5), ox = -(c[a + 2] - c[e + 2]) / l * sd, oz = (c[a] - c[e]) / l * sd;
      w.film = damp(w.film, wet ? .16 * bleed : Math.max(w.film * .985, bleed), wet ? 1.6 : bleed > .05 ? .55 : .02, dt); // water washes it clean as fast as it runs
      W[n].set(w.s, w.around, w.r, 1); H[n].set(bleed, smooth(12, 45, w.t), smooth(70, 170, w.t), w.film);
      if (bleed > .04 && (w.next -= dt) < 0) {
        const j = () => (Math.random() - .5) * r[k], x = c[b] + ox * r[k] * .55 + j(), z = c[b + 2] + oz * r[k] * .55 + j();
        if (wet) { w.next = lerp(.75, .16, bleed) * (.7 + Math.random() * .6); this.puff(x, Math.min(WATER - .1, y + r[k] * .5), z, .10 + .12 * Math.random(), .32 + .36 * bleed, 4 + 3.5 * bleed, ox * .12 + j() * .2, .05 + Math.random() * .08, oz * .12 + j() * .2); }
        else { w.next = lerp(2.4, .28, bleed) * (.6 + Math.random() * .8); this.drip(c[b] + ox * r[k] * .92, y - r[k] * .2, c[b + 2] + oz * r[k] * .92); }
      }
    }
    // Wisps slow, widen and thin until nothing is left.
    let live = 0; const o = this.o, L = this.look.array; o.rotation.set(0, 0, 0); this.puffs.forEach((p, i) => {
      if (p.life <= 0) { o.position.set(0, -50, 0); o.scale.setScalar(1e-4); o.updateMatrix(); this.haze.setMatrixAt(i, o.matrix); L[i * 3] = 0; return; } live++; p.t += dt; const q = p.t / p.life, slow = Math.exp(-1.5 * dt), T = this.terrain; p.vx *= slow; p.vy *= slow; p.vz *= slow; const t = shared.uTime.value * .5;
      p.x += (p.vx + Math.sin(t + p.id * 40 + p.z) * .035) * dt; p.y += (p.vy + Math.sin(t * 1.3 + p.id * 70) * .018) * dt; p.z += (p.vz + Math.cos(t * .8 + p.id * 50 + p.x) * .035) * dt; const size = p.size * (1 + 2.5 * Math.sqrt(q)); p.y = clamp(p.y, T.groundHeight(p.x, p.z) + .08, WATER - .05);
      o.position.set(p.x, p.y, p.z); o.scale.setScalar(size * 1.7); o.updateMatrix(); this.haze.setMatrixAt(i, o.matrix); L[i * 3] = p.dense * smooth(0, .05, q) * (1 - smooth(.12, 1, q)); L[i * 3 + 1] = p.id; L[i * 3 + 2] = p.t; if (q >= 1) p.life = 0; });
    this.haze.visible = live > 0; if (live) { this.look.needsUpdate = this.haze.instanceMatrix.needsUpdate = true; }
    live = 0; this.drops.forEach((d, i) => { if (d.on) { d.vy -= 9.2 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const g = this.terrain.height(d.x, d.z); if (d.y < Math.max(g, WATER)) { d.on = false; if (g < WATER) { this.puff(d.x, WATER - .07, d.z, .05 + d.size * 2, .5, 3.5); this.water.pond.poke(d.x, d.z, .16, -.010); } else this.mark(d.x, d.z, d.size * lerp(6, 11, Math.random())); } }
      if (d.on) { live++; o.position.set(d.x, d.y, d.z); o.scale.set(d.size, d.size * (1 + Math.min(1.2, Math.abs(d.vy) * .25)), d.size); } else { o.position.set(0, -50, 0); o.scale.setScalar(1e-4); } o.updateMatrix(); this.fall.setMatrixAt(i, o.matrix); }); if (this.fall.visible || live) this.fall.instanceMatrix.needsUpdate = true; this.fall.visible = live > 0;
    live = 0; const A = this.spotLook.array, T = this.terrain, nrm = this.nrm ||= new THREE.Vector3(); this.spots.forEach((p, i) => { if (p.life <= 0) { o.position.set(0, -50, 0); o.scale.setScalar(1e-4); o.quaternion.identity(); o.updateMatrix(); this.stain.setMatrixAt(i, o.matrix); return; } live++; p.t += dt; if (p.t > p.life) p.life = 0; A[i * 2] = (1 - smooth(.55, 1, p.t / 70)) * lerp(1, .72, smooth(0, 14, p.t)); A[i * 2 + 1] = p.id;
      const e = .12; nrm.set(T.height(p.x - e, p.z) - T.height(p.x + e, p.z), e * 2, T.height(p.x, p.z - e) - T.height(p.x, p.z + e)).normalize(); o.quaternion.setFromUnitVectors(UP, nrm); o.position.set(p.x, T.height(p.x, p.z) + .022, p.z); o.scale.setScalar(p.size * 1.6 * lerp(.5, 1, smooth(0, .5, p.t))); o.updateMatrix(); this.stain.setMatrixAt(i, o.matrix); });
    if (this.stain.visible || live) { this.spotLook.needsUpdate = this.stain.instanceMatrix.needsUpdate = true; } this.stain.visible = live > 0; o.quaternion.identity();
  }
}
