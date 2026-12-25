import * as THREE from 'three';
import { CAVE, LEVEL, SUN, heightUv, shared } from './shading.js';
import { clamp, damp, lerp, random, smooth } from './util.js';

// The day as a loop of skies. A round opens under the next one and drifts slowly into the one after it.
const col = (h) => new THREE.Color(h);
const SKIES = {
  clear: { sun: col(0xffe7b4), power: 5.4, dir: [-.42, 1, .34], sky: col(0xb9d6b4), earth: col(0x4a4426), fill: 2.3, env: .62, haze: col(0x4a6446), fog: 1, dapple: 1, expose: 1, rain: 0, mist: 0, dusk: 0, shafts: 1 },
  rain: { sun: col(0xdce8e6), power: 2.5, dir: [-.3, 1, .3], sky: col(0xb6cbc8), earth: col(0x3d4030), fill: 3.2, env: .95, haze: col(0x53665f), fog: 1.3, dapple: .5, expose: 1.02, rain: 1, mist: .22, dusk: 0, shafts: .06 },
  dusk: { sun: col(0xffb070), power: 5.2, dir: [.86, 1, .5], sky: col(0xa3abc8), earth: col(0x4a3c30), fill: 2.15, env: .5, haze: col(0x62564e), fog: 1.12, dapple: 1, expose: 1.02, rain: 0, mist: .15, dusk: 1, shafts: 1.5 },
  mist: { sun: col(0xffd9a4), power: 4.3, dir: [-.74, 1, -.3], sky: col(0xc3d3cf), earth: col(0x474530), fill: 2.35, env: .6, haze: col(0x829388), fog: 1.42, dapple: .9, expose: 1, rain: 0, mist: 1, dusk: 0, shafts: 1.7 }
};
const ORDER = ['clear', 'rain', 'dusk', 'mist'], STAY = 62, TURN = 26;
const HEIGHT = `float ground(vec2 p) { return max(texture2D(uHeight, ${heightUv('p')}).r, ${LEVEL}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;

function quads(count, seed) {
  const g = new THREE.InstancedBufferGeometry(), rnd = random(seed), s = new Float32Array(count * 4); for (let i = 0; i < s.length; i++) s[i] = rnd();
  for (let i = 0; i < count; i++) s[i * 4 + 3] = (i + .5) / count; // ranked, so light rain simply draws fewer of them
  g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(s, 4)); return g;
}

export class Weather {
  constructor(scene, sun, hemi) {
    this.scene = scene; this.sun = sun; this.hemi = hemi; this.now = { ...SKIES.clear, dir: [...SKIES.clear.dir] }; for (const k of ['sun', 'sky', 'earth', 'haze']) this.now[k] = SKIES.clear[k].clone();
    this.i = 0; this.t = 0; this.wet = 0; this.calm = false; this.fall = 1;
    const u = this.uniforms = { uTime: shared.uTime, uHeight: shared.uHeight, uRain: shared.uRain, uSoak: shared.uSoak, uAt: { value: new THREE.Vector3() }, uBox: { value: 26 }, uTint: { value: new THREE.Color(1, 1, 1) }, uPixel: { value: .001 }, uBig: { value: 1 } };
    const add = (mesh, order) => { mesh.frustumCulled = false; mesh.renderOrder = order; mesh.visible = false; scene.add(mesh); return mesh; };
    // Streaks fall through a box that travels with the view. When the shower is over a few keep dripping from the canopy.
    this.streaks = add(new THREE.Mesh(quads(1500, 31), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${HEIGHT}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y) * step(${CAVE.r.toFixed(1)}, length(q - vec2(${CAVE.x.toFixed(1)}, ${CAVE.z.toFixed(1)})));
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,
      fragmentShader: 'uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }' })), 6);
    // Where drops land: a spreading ring on the ground, or the little crown thrown up beside it.
    this.splashes = add(new THREE.Mesh(quads(460, 47), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${HEIGHT}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain || length(q - vec2(${CAVE.x.toFixed(1)}, ${CAVE.z.toFixed(1)})) < ${(CAVE.r+1).toFixed(1)}) gl_Position = vec4(2., 2., 2., 1.); }`,
      fragmentShader: `uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }` })), 3);
    const n = 46, rnd = random(77), p = new Float32Array(n * 3).map(() => rnd()), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.scale = { value: 40 }; this.glow = { value: 0 };
    this.fireflies = add(new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...u, uScale: this.scale, uGlow: this.glow }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${HEIGHT}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,
      fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }' })), 6);
    this.apply();
  }
  get name() { return ORDER[this.i]; }
  // Begin a scene under one sky, already settled: wet ground if it is raining, dry if not.
  open(i) { this.i = ((i % ORDER.length) + ORDER.length) % ORDER.length; this.t = 0; this.blend(this.i, this.i, 0); this.wet = this.now.rain ? 1 : 0; this.apply(); }
  tier(i) { this.fall = [.3, .6, 1][i]; this.apply(); }
  blend(a, b, k) {
    const A = SKIES[ORDER[a]], B = SKIES[ORDER[b]], n = this.now; for (const key in A) { const v = A[key]; if (v.isColor) n[key].lerpColors(v, B[key], k); else if (key === 'dir') for (let i = 0; i < 3; i++) n.dir[i] = lerp(v[i], B.dir[i], k); else n[key] = lerp(v, B[key], k); }
    // Showers start and stop inside the change of light rather than fading across all of it.
    n.rain = A.rain ? 1 - smooth(0, .55, k) * (1 - B.rain) : B.rain * smooth(.35, 1, k);
  }
  update(dt, focus, top) {
    this.t += dt; const k = clamp((this.t - STAY) / TURN); this.blend(this.i, (this.i + 1) % ORDER.length, k * k * (3 - 2 * k)); if (k >= 1) { this.i = (this.i + 1) % ORDER.length; this.t = 0; }
    this.wet = this.now.rain > this.wet ? damp(this.wet, this.now.rain, .22, dt) : damp(this.wet, this.now.rain, .03, dt); if (this.wet < .01 && !this.now.rain) this.wet = 0;
    this.top = !!top; this.uniforms.uAt.value.set(focus.x, 0, focus.z); this.uniforms.uBox.value = top ? 44 : 26; this.uniforms.uBig.value = top ? 2.4 : 1; this.apply();
  }
  apply() {
    const n = this.now, s = shared; this.sun.color.copy(n.sun); this.sun.intensity = n.power; this.hemi.color.copy(n.sky); this.hemi.groundColor.copy(n.earth); this.hemi.intensity = n.fill; this.scene.environmentIntensity = n.env;
    this.scene.background.copy(n.haze); this.scene.fog.color.copy(n.haze); SUN.set(...n.dir).normalize(); s.uRain.value = n.rain; s.uSoak.value = this.wet; s.uMist.value = n.mist * (this.top ? .3 : 1);
    this.uniforms.uTint.value.set(.82, .9, .9).lerp(n.sky, .3); const few = this.fall * (this.calm ? .3 : 1);
    this.streaks.geometry.instanceCount = 1500 * few | 0; this.splashes.geometry.instanceCount = 460 * few | 0; this.streaks.visible = !this.sunken && (n.rain > 0 || this.wet > .12); this.splashes.visible = !this.sunken && n.rain > 0;
    this.glow.value = smooth(.45, 1, n.dusk); this.fireflies.visible = this.glow.value > 0 && !this.top;
  }
}
