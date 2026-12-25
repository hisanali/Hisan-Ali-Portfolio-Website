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
    // Fireflies: many low over wet ground, a few resting on leaves. They fall in and out of step, and each lights what is close beneath it.
    const n = 260, rnd = random(77), p = new Float32Array(n * 4).map(() => rnd()); this.scale = { value: 40 }; this.glow = { value: 0 }; this.many = n; const FLY = `uniform float uTime, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; ${HEIGHT}
        vec4 fly(vec4 s) { float rest = step(.72, s.w), t = uTime * .42 + s.x * 40.; vec2 q = s.xz * 30. + (vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6) + .12 * vec2(sin(t * 5.3), cos(t * 4.7))) * (1. - rest); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          vec2 from = q - uAt.xz; float near = length(from); q += from / max(near, .01) * 1.5 * smoothstep(2.4, .4, near) * (1. - rest); float g = ground(q), wet = smoothstep(.55, .0, g), beat = uTime * .92 + sin(uTime * .11 + s.y * 6.3) * .55 * s.z + s.y * .16, f = fract(beat), on = smoothstep(.0, .10, f) * smoothstep(.78, .22, f);
          float a = uGlow * smoothstep(15., 11., near) * on * step(s.z, .55 + .45 * wet); return vec4(q.x, g + mix(.35 + s.y * s.y * 1.9 + .22 * sin(t * 1.7), .22 + s.y * .35, rest), q.y, a * mix(1., smoothstep(.5, 1.5, near), rest)); }`;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(p, 4)); const lit = { ...u, uScale: this.scale, uGlow: this.glow };
    this.fireflies = add(new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: lit, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec4 aSeed; uniform float uScale; varying float vA; ${FLY} void main() { vec4 a = fly(aSeed); vA = a.w; vec4 v = viewMatrix * vec4(a.xyz, 1.); gl_Position = a.w < .004 ? vec4(2., 2., 2., 1.) : projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,
      fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 95.) * 2.6 + exp(-d * d * 16.) * .7 + exp(-d * d * 4.) * .14 - .004; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }' })), 6);
    const px = new THREE.Vector2(); this.fireflies.onBeforeRender = (r, _, c) => { r.getDrawingBufferSize(px); this.scale.value = px.y * .066 / Math.tan((c.fov || 46) * .00873); };
    const plate = new THREE.PlaneGeometry(2, 2, 4, 4), pool = new THREE.InstancedBufferGeometry(); pool.index = plate.index; pool.setAttribute('position', plate.attributes.position); pool.setAttribute('aSeed', new THREE.InstancedBufferAttribute(p, 4)); pool.instanceCount = n;
    this.halos = add(new THREE.Mesh(pool, new THREE.ShaderMaterial({ uniforms: lit, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: `attribute vec4 aSeed; varying float vA; varying vec2 vQ; ${FLY} void main() { vec4 a = fly(aSeed); float up = a.y - ground(a.xz); vQ = position.xy; vec2 q = a.xz + position.xy * (.45 + up * .7); vA = a.w * .30 / (.35 + up * 1.6); gl_Position = a.w < .004 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(q.x, ground(q) + .035, q.y, 1.); }`,
      fragmentShader: 'varying float vA; varying vec2 vQ; void main() { float d = dot(vQ, vQ); if (d > 1.) discard; gl_FragColor = vec4(vec3(.42, .66, .12) * (exp(-d * 4.) - .018) * vA, 1.); }' })), 4);
    this.apply();
  }
  get name() { return ORDER[this.i]; }
  // Begin a scene under one sky, already settled: wet ground if it is raining, dry if not.
  open(i) { this.i = ((i % ORDER.length) + ORDER.length) % ORDER.length; this.t = 0; this.blend(this.i, this.i, 0); this.wet = this.now.rain ? 1 : 0; this.apply(); }
  tier(i) { this.fall = [.3, .6, 1][i]; const n = [110, 180, this.many][i]; this.fireflies.geometry.setDrawRange(0, n); this.halos.geometry.instanceCount = n; this.apply(); }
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
    this.glow.value = smooth(.45, 1, n.dusk); this.fireflies.visible = this.halos.visible = this.glow.value > 0 && !this.top; this.halos.visible &&= !this.sunken;
  }
}
