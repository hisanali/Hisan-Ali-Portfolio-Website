import * as THREE from 'three';
import { WORLD, heightUv, jungle, shared } from './shading.js';
import { WATER, poolDistance, streamHalf, streamX } from './terrain.js';
import { TAU, clamp, damp, random, smooth } from './util.js';

const N = 144, CELL = .13, SIZE = N * CELL, STEP = 1 / 60, FLOW = .42, DROPS = 420;

function waterNormals() {
  const n = 256, c = document.createElement('canvas'), g = c.getContext('2d'), im = g.createImageData(n, n), h = new Float32Array(n * n), rnd = random(2), waves = Array.from({ length: 34 }, () => [Math.round(rnd.range(-9, 9)), Math.round(rnd.range(-9, 9)), rnd() * TAU]);
  c.width = c.height = n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (const w of waves) v += Math.sin((x * w[0] + y * w[1]) / n * TAU + w[2]) / (2 + Math.hypot(w[0], w[1])); h[y * n + x] = v; }
  const at = (x, y) => h[(y + n) % n * n + (x + n) % n];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4, a = (at(x - 1, y) - at(x + 1, y)) * 5, b = (at(x, y - 1) - at(x, y + 1)) * 5, l = 1 / Math.hypot(a, b, 1); im.data[i] = 127 + a * l * 127; im.data[i + 1] = 127 + b * l * 127; im.data[i + 2] = 127 + l * 127; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// What the eye sees of open water. The stream runs; the pool only breathes.
export function surface(waves, still = false, swamp = false) {
  const go = (v) => (still ? v * .16 : v).toFixed(4);
  return jungle(new THREE.MeshStandardMaterial({ color: 0x2c3a24, transparent: true, roughness: .06, metalness: 0, envMapIntensity: 1.25, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }), {
      tag: still ? 'pool' : swamp ? 'water-swamp' : 'water', uniforms: { uWaves: { value: waves } },
      vertexHead: 'attribute vec3 aFlow; varying vec3 vW, vFlow;', vertex: 'vW = position; vFlow = aFlow;',
      fragmentHead: 'uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam, jWeed;',
      color: /* glsl */`{ float h = texture2D(uHeight, ${heightUv('vW.xz')}).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
        if (jDepth < .003) discard;
        vec2 f = vFlow.xy; float n = texture2D(uWaves, f * .23 - vec2(0., uTime * ${go(.097)})).r, m = texture2D(uWaves, f.yx * .61 - vec2(uTime * ${go(.29)}, 0.)).g;
        float lace = smoothstep(.5, .72, n * .6 + m * .5), pond = jPond(vW.xz).z;
        jFoam = smoothstep(.10, .0, jDepth + (n - .5) * .16) * (.06 + ${still ? '.18' : swamp ? '(.6 - .54 * smoothstep(55., 60., vW.z))' : '.6'} * lace) + pond * (.12 + .75 * lace) * ${still ? '.22' : '.40'};${' if (pond > .25) { float froth = texture2D(uWaves, f * 1.35 + m * .05).r * .55 + texture2D(uWaves, f.yx * 2.9).g * .45; jFoam += smoothstep(.25, .9, pond) * (.10 + .55 * smoothstep(.50, .72, froth)); }'}
        ${swamp ? 'jFoam *= mix(1., smoothstep(0., .20, jDepth), smoothstep(54., 58., vW.z));' : ''}
        diffuseColor.rgb = mix(${still ? 'vec3(.020, .075, .062)' : 'vec3(.050, .070, .036)'}, vec3(.60, .64, .52), clamp(jFoam, 0., 1.));
        diffuseColor.a = clamp(smoothstep(0., ${swamp ? 'mix(.05, .17, smoothstep(54., 58., vW.z))' : '.05'}, jDepth) * mix(.05, .2, smoothstep(.1, .8, jDepth)) + jFoam * .8, 0., .9);
        ${swamp ? `{ // Green weed, thousands of tiny round leaves, lies on the slack water and is parted by whatever swims through.
          float open = smoothstep(56.5, 61., vW.z), raft = smoothstep(.50, .64, jCloud(vW.xz * .33 + vec2(uTime * .006, 4.)) + (jCloud(vW.xz * 2.1) - .5) * .30) * open * (1. - smoothstep(.02, .22, pond)) * smoothstep(.01, .06, jDepth); float leaf = 0., shade = 0.;
          if (raft > 0.) for (int k = 0; k < 4; k++) { float g = float(k) * 1.13 + .4; vec2 q = mat2(cos(g), -sin(g), sin(g), cos(g)) * (vW.xz + (vec2(jCloud(vW.xz * 1.7), jCloud(vW.xz * 1.7 + 9.)) - .5) * .22) * (12. + float(k) * 3.7) + float(k) * 5.3 + jPond(vW.xz).xy * .6, c = floor(q); vec2 r = fract(q) - .5 - (vec2(jHash(c), jHash(c + 9.1)) - .5) * .5; float d = length(r) * (.85 + .6 * jHash(c + 1.7)), on = step(jHash(c + 3.3), raft * .62) * smoothstep(.40, .30, d); if (on > leaf) { leaf = on; shade = (.55 + .65 * jHash(c + 6.)) * (.7 + .13 * float(k)) * (1. - .35 * smoothstep(.1, .4, d)); } }
          float far = smoothstep(5., 13., length(cameraPosition - vW)); leaf = mix(leaf, raft * .82, far); shade = mix(shade, .85, far);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.135, .215, .035) * shade, leaf); diffuseColor.a = max(diffuseColor.a, leaf * .96); jWeed = leaf; }` : ''}
        // Even straight from above, the flank of a wave catches or loses the sky.
        float lit = dot(jPond(vW.xz).xy * 1.5 + (uRain > 0. ? jRings(vW.xz) * uRain * .38 : vec2(0.)), vec2(.75, .62)); diffuseColor.rgb = mix(diffuseColor.rgb, lit > 0. ? vec3(.50, .60, .44) : vec3(.01, .02, .012), min(abs(lit), .5) * (1. - jFoam)); diffuseColor.a = max(diffuseColor.a, min(abs(lit), .5) * smoothstep(0., .1, jDepth)); }`,
      normal: /* glsl */`{ vec2 f = vFlow.xy; vec3 a = texture2D(uWaves, f * .15 - vec2(${go(.008)}, ${go(.063)}) * uTime).xyz * 2. - 1., b = texture2D(uWaves, f.yx * .33 - vec2(${go(.165)}, ${go(-.02)}) * uTime).yxz * 2. - 1., c = texture2D(uWaves, f * .83 - vec2(0., ${go(.45)}) * uTime).xyz * 2. - 1.;
        // The current runs quicker and rougher over the shallows, and gusts ruffle the open water.
        float quick = smoothstep(.55, .08, jDepth), gust = jGust(vW.xz);
        vec2 s = a.xy * .15 + b.xy * (.10 + .06 * gust) + c.xy * (.035 + .08 * quick + .05 * gust); s = vec2(s.x, s.y - vFlow.z * s.x)${still ? ' * .62' : ''}; s += jPond(vW.xz).xy * ${still ? '.8' : '1.35'}; if (uRain > 0.) s += jRings(vW.xz) * uRain * .42;
        normal = normalize((viewMatrix * vec4(-s.x, 1., -s.y, 0.)).xyz); }`,
      // Light bounced off the surface is added whole; only what comes up through the water is see-through.
      end: /* glsl */`{ float a = diffuseColor.a, edge = smoothstep(0., ${swamp ? 'mix(.09, .24, smoothstep(54., 58., vW.z))' : '.09'}, jDepth), fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 5.) * .85 * edge;${swamp ? ' edge *= 1. - .9 * jWeed; fr *= 1. - .9 * jWeed;' : ''}
        reflectedLight.directDiffuse *= a; reflectedLight.indirectDiffuse *= a; reflectedLight.directSpecular *= edge; reflectedLight.indirectSpecular *= edge * jHawk(vW.xz);
        diffuseColor.a = 1. - (1. - a) * (1. - fr);
        #ifdef USE_FOG
          diffuseColor.a = mix(diffuseColor.a, 1., 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
        #endif
      }`
    });
}

// A patch of real water around the python: a height field that the body, falling leaves and splashes push on.
// Waves spread from whatever disturbs them, bounce off the banks and die away.
class Pond {
  constructor() {
    const n = N * N; this.h = new Float32Array(n); this.v = new Float32Array(n); this.foam = new Float32Array(n); this.body = new Float32Array(n); this.last = new Float32Array(n); this.wet = new Uint8Array(n); this.cells = new Int32Array(0);
    this.data = new Uint16Array(n * 4); this.texture = new THREE.DataTexture(this.data, N, N, THREE.RGBAFormat, THREE.HalfFloatType); this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter; this.texture.needsUpdate = true;
    this.x = this.z = 1e6; this.rem = 0; this.energy = 0; this.seed = 0; shared.uPond.value = this.texture;
  }
  cell(x, z) { const i = Math.round((x - this.x) / CELL + N / 2 - .5), j = Math.round((z - this.z) / CELL + N / 2 - .5); return i < 1 || j < 1 || i > N - 2 || j > N - 2 ? -1 : j * N + i; }
  // Follow the python in whole cells, so standing waves stay where they are on the stream.
  follow(x, z, terrain) {
    const nx = Math.round(x / CELL) * CELL, nz = Math.round(z / CELL) * CELL; if (Math.abs(nx - this.x) < 2 && Math.abs(nz - this.z) < 2) return;
    const di = Math.round((nx - this.x) / CELL), dj = Math.round((nz - this.z) / CELL);
    for (const k of ['h', 'v', 'foam', 'last']) { const from = this[k], to = new Float32Array(N * N); for (let j = Math.max(0, -dj); j < Math.min(N, N - dj); j++) for (let i = Math.max(0, -di); i < Math.min(N, N - di); i++) to[j * N + i] = from[(j + dj) * N + i + di]; this[k] = to; }
    this.x = nx; this.z = nz; const cells = []; this.wet.fill(0);
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const at = j * N + i; if (terrain.height(nx + (i + .5 - N / 2) * CELL, nz + (j + .5 - N / 2) * CELL) < WATER - .015) { this.wet[at] = 1; cells.push(at); } else this.h[at] = this.v[at] = this.foam[at] = 0; }
    this.cells = Int32Array.from(cells); shared.uPondAt.value.set(nx, nz, SIZE); this.energy = Math.max(this.energy, .001);
  }
  poke(x, z, radius, push, foam = 0) {
    const c = this.cell(x, z), r = Math.ceil(radius / CELL); if (c < 0) return; const ci = c % N, cj = c / N | 0;
    for (let j = Math.max(1, cj - r); j <= Math.min(N - 2, cj + r); j++) for (let i = Math.max(1, ci - r); i <= Math.min(N - 2, ci + r); i++) { const d = Math.hypot(i - ci, j - cj) * CELL / radius, at = j * N + i; if (d < 1 && this.wet[at]) { const w = (1 - d * d) ** 2; this.h[at] += push * w; this.foam[at] = Math.min(1, this.foam[at] + foam * w); } } this.energy = 1;
  }
  // Where the body sits it holds water aside; moving it pushes a bow wave ahead and draws a hollow behind.
  hold(python, guest) {
    const b = this.body; b.fill(0); let any = false; if (!python.c) return;
    for (const { c, y, r, rings: M } of guest?.group.visible ? [python, guest] : [python]) for (let k = 0; k <= M; k++) {
      const over = y[k] - WATER, R = r[k]; if (over > R || over < -R * 2.2) continue; const mid = this.cell(c[k * 3], c[k * 3 + 2]); if (mid < 0 || !this.wet[mid]) continue; any = true;
      const w = Math.sqrt(Math.max(.05, 1 - Math.min(1, Math.max(0, over) / R) ** 2)) * R + .07, q = Math.ceil(w / CELL), ci = mid % N, cj = mid / N | 0, x = c[k * 3], z = c[k * 3 + 2];
      for (let j = Math.max(1, cj - q); j <= Math.min(N - 2, cj + q); j++) for (let i = Math.max(1, ci - q); i <= Math.min(N - 2, ci + q); i++) { const dx = this.x + (i + .5 - N / 2) * CELL - x, dz = this.z + (j + .5 - N / 2) * CELL - z, d = Math.sqrt(dx * dx + dz * dz) / w; if (d < 1) { const v = (1 - d * d) * R, at = j * N + i; if (v > b[at]) b[at] = v; } }
    }
    if (any) this.energy = 1; const { h, foam, last, cells } = this;
    for (let q = 0; q < cells.length; q++) { const at = cells[q], d = b[at] - last[at]; if (d) { h[at] += d * .42; foam[at] = Math.min(1, foam[at] + Math.max(0, Math.abs(d) - .004) * 4); } last[at] = b[at]; }
  }
  update(dt, python, terrain, guest) {
    this.follow(python.pos.x, python.pos.z, terrain); const n = this.cells.length; if (!n) return; this.hold(python, guest);
    if ((this.seed += dt) > .35) { this.seed = 0; const at = this.cells[Math.random() * n | 0]; this.h[at] += (Math.random() - .5) * .012; } // the current is never quite still
    if (this.energy < .0002) return; const { h, v, foam, wet, cells, data } = this, half = THREE.DataUtils.toHalfFloat, k = 2.1 * 2.1 / (CELL * CELL) * STEP;
    this.rem = Math.min(this.rem + dt, STEP * 3); const drift = poolDistance(python.pos.x, python.pos.z) < 3 ? 0 : FLOW / CELL * STEP * smooth(66, 56, python.pos.z); // the pool stands still
    while (this.rem >= STEP) {
      this.rem -= STEP; let e = 0;
      for (let q = 0; q < n; q++) { const i = cells[q], c = h[i]; v[i] = (v[i] + ((wet[i - 1] ? h[i - 1] : c) + (wet[i + 1] ? h[i + 1] : c) + (wet[i - N] ? h[i - N] : c) + (wet[i + N] ? h[i + N] : c) - 4 * c) * k) * .984; }
      for (let q = n - 1; q >= 0; q--) { const i = cells[q]; h[i] = (h[i] + v[i] * STEP) * .996; const f = foam[i] + (foam[i - N] - foam[i]) * drift; foam[i] = f * .9835; const a = Math.abs(h[i]) + f * .02; if (a > e) e = a; } this.energy = e;
    }
    for (let q = 0; q < n; q++) { const i = cells[q], c = h[i], o = i * 4, x = (wet[i + 1] ? h[i + 1] : c) - (wet[i - 1] ? h[i - 1] : c), z = (wet[i + N] ? h[i + N] : c) - (wet[i - N] ? h[i - N] : c); data[o] = half(clamp(x / (2 * CELL), -1.2, 1.2)); data[o + 1] = half(clamp(z / (2 * CELL), -1.2, 1.2)); data[o + 2] = half(c); data[o + 3] = half(foam[i]); }
    this.texture.needsUpdate = true;
  }
}

export class Water {
  constructor(scene) {
    const pos = [], flow = [], index = [], rows = 210, cols = 10, from = -77, to = 54; let run = 0; for (let i = 0; i < 400; i++) { const z = -100 + (from + 100) * i / 400; run += Math.hypot((from + 100) / 400, streamX(z) - streamX(z - (from + 100) / 400)); }
    for (let i = 0; i <= rows; i++) { const dz = (to - from) / rows, z = from + i * dz; run += Math.hypot(dz, streamX(z) - streamX(z - dz)); for (let j = 0; j <= cols; j++) { const o = (j / cols * 2 - 1) * (streamHalf(z) + 2.6); pos.push(streamX(z) + o, WATER, z); flow.push(o, run, (streamX(z + .5) - streamX(z - .5))); } }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = i * (cols + 1) + j; index.push(a, a + cols + 1, a + 1, a + 1, a + cols + 1, a + cols + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 3)); g.setIndex(index); g.computeVertexNormals();
    this.waves = waterNormals(); this.mesh = new THREE.Mesh(g, surface(this.waves));
    this.mesh.receiveShadow = true; this.mesh.renderOrder = 2; this.pond = new Pond(); scene.add(this.mesh); this.inside = 0; this.trail = 0;
    // Drops thrown up by the body, and running off it as it climbs out.
    const d = this.drops = new THREE.BufferGeometry(); this.p = new Float32Array(DROPS * 3); this.vel = new Float32Array(DROPS * 3); this.size = new Float32Array(DROPS); this.at = 0;
    d.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); d.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage)); this.scale = { value: 700 };
    this.spray = new THREE.Points(d, new THREE.ShaderMaterial({ uniforms: { uScale: this.scale }, transparent: true, depthWrite: false, vertexShader: 'attribute float aSize; uniform float uScale; varying float vBig, vSeed; void main() { vBig = step(.2, aSize); vSeed = aSize * 91.7; vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }',
      fragmentShader: `varying float vBig, vSeed; float sH(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard;
        if (vBig > .5) { float c = cos(vSeed), s = sin(vSeed), a = 0.; vec2 p = mat2(c, s, -s, c) * q; for (int k = 0; k < 3; k++) { float n = 5. + 5. * float(k); vec2 g = p * n * vec2(1., .72) + vSeed + float(k) * 3.7, i = floor(g), r = fract(g) - .5; float h = sH(i), w = sH(i + 17.); r += (vec2(h, w) - .5) * .5; a = max(a, step(.42 + d * .9, w) * smoothstep(.34 * h + .06, .10 * h, length(r)) * (.95 - .18 * float(k))); }
          a = max(a, .20 * smoothstep(.5, .1, d)); if (a < .02) discard; gl_FragColor = vec4(vec3(.74, .82, .76), a * smoothstep(.5, .3, d) * .85); return; }
        float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.46, .57, .48), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }` }));
    this.spray.frustumCulled = false; this.spray.renderOrder = 3; this.spray.visible = false; scene.add(this.spray);
  }
  drop(x, y, z, vx, vy, vz, size) { const i = this.at = (this.at + 1) % DROPS; this.p.set([x, y, z], i * 3); this.vel.set([vx, vy, vz], i * 3); this.size[i] = size; this.spray.visible = true; }
  ripple(x, z, strength) { this.pond.poke(x, z, .26, -.05 * strength); }
  splash(x, z, power, heading) {
    this.pond.poke(x, z, .55, -.10 * power, .5 * power); const n = Math.round(9 + power * 13 + Math.max(0, power - 1.2) * 70), big = 1 + Math.max(0, power - 1.2) * .5;
    for (let i = 0; i < n; i++) { const a = heading + (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * 1.2), v = (.7 + Math.random() * 1.5) * power; this.drop(x + Math.cos(a) * .2, WATER + .03, z + Math.sin(a) * .2, Math.cos(a) * v, 1.1 + Math.random() * 2 * power, Math.sin(a) * v, (.012 + Math.random() ** 2 * .030) * big); }
    if (power > 1.2) for (let i = 0; i < 8 + power * 7; i++) { const a = heading + (Math.random() < .5 ? -1 : 1) * (.2 + Math.random() * 1.4), v = (.3 + Math.random() * 1.1) * power; this.drop(x + Math.cos(a) * .3, WATER + .05, z + Math.sin(a) * .3, Math.cos(a) * v, 1.2 + Math.random() * 1.5 * power, Math.sin(a) * v, .28 + Math.random() * .42); } // torn sheets of spray
  }
  update(dt, python, terrain, guest) {
    this.pond.update(dt, python, terrain, guest); const q = python.snout, dived = python.sunk > .3, wet = terrain.height(q.x, q.z) < WATER - .1 && python.y[0] < WATER + .5, was = this.inside;
    if (dived !== !!this.dived) { this.dived = dived; this.splash(q.x, q.z, dived ? .75 : .5, python.headYaw); } this.inside = wet ? 1 : 0;
    if (wet !== !!was && python.speed > .8) this.splash(q.x, q.z, clamp(python.speed / 7, .3, 1.15) * (wet ? 1 : .55), python.headYaw);
    if (wet && !dived && python.speed > 4.6 && (this.trail -= dt) < 0) { this.trail = .07; const e = Math.random() < .5 ? -1 : 1, a = python.headYaw + e * 1.1; this.drop(q.x, WATER + .02, q.z, Math.cos(a) * 1.1, .8 + Math.random() * .8, Math.sin(a) * 1.1, .010 + Math.random() * .012); }
    if (!wet && python.wetness > .35 && python.speed > .3 && Math.random() < dt * 14 * python.wetness) { const k = Math.min(python.rings - 1, 2 + Math.random() * 40 | 0), c = python.c; if (c[k * 3 + 1] > WATER + .2) this.drop(c[k * 3], c[k * 3 + 1] - python.r[k] * .8, c[k * 3 + 2], 0, 0, 0, .010 + Math.random() * .008); }
    if (!this.spray.visible) return; let live = 0; const { p, vel, size } = this;
    for (let i = 0; i < DROPS; i++) { if (!size[i]) continue; const o = i * 3; live++; vel[o + 1] -= 9.2 * dt; for (let a = 0; a < 3; a++) p[o + a] += vel[o + a] * dt; const g = terrain.height(p[o], p[o + 2]); if (p[o + 1] < Math.max(g, WATER)) { if (g < WATER) this.pond.poke(p[o], p[o + 2], .16, -.012); size[i] = 0; } }
    this.drops.attributes.position.needsUpdate = this.drops.attributes.aSize.needsUpdate = true; this.spray.visible = live > 0;
  }
}
