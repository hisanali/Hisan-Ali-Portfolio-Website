import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAVE, FALL, SUN, SWAMP, jungle, shared } from './shading.js';
import { MOSS_HEAD, RANGE, WATER, barkMaterial, cliffTop, denDistance, limb, mossColor, mossUniforms, streamX, swampDistance } from './terrain.js';
import { tuft } from './pool.js';
import { surface } from './water.js';
import { TAU, clamp, fbm, lerp, noise, random, smooth } from './util.js';

const grid = (w, h, at) => {
  const pos = [], uv = [], index = [];
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { const p = at(i / w, j / h); pos.push(p[0], p[1], p[2]); uv.push(p[3] ?? i / w, p[4] ?? j / h); if (i < w && j < h) { const k = j * (w + 1) + i; if (!p[5]) index.push(k, k + w + 1, k + 1, k + 1, k + w + 1, k + w + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); return g;
};

// ---- The waterfall: a bay of broken rock, the water coming over it, and the spray it throws.
// Knuckles of harder rock standing out of the face, which the water strikes on its way down: place along the face, height, half width, half height, reach.
const KNUCKLES = [[-1.0, 4.3, .75, .6, .7], [1.45, 3.0, .85, .65, .85], [-1.75, 2.0, .8, .6, .95], [.25, 1.3, .7, .5, .8]];
// How much water comes over the brow at each place: one full chute, a thinner one beside it, and trickles between.
const flowAt = (s) => clamp(Math.exp(-(((s + .75) / .95) ** 4)) + .62 * Math.exp(-(((s - 1.55) / .5) ** 4)) + .22 * noise(s * 3.1 + 4, 2) * smooth(2.6, 1.9, Math.abs(s)));
const brow = (s) => lerp(cliffTop(s), FALL.top - .16 + .5 * Math.exp(-(((s - .66) / .34) ** 4)) + .10 * noise(s * 1.7, 8), smooth(3.7, 2.5, Math.abs(s)));
const reach = (s, h) => { // how far the rock stands out at a height
  const lip = smooth(2.9, 1.7, Math.abs(s)), ledge = Math.floor(h * 1.1 + noise(s * .3, 4) * 1.4) * .16, bulge = (noise(s * .9, h * .9) * .5 + noise(s * 2.3 + 9, h * 2.6) * .22) * (1 - lip * .5); let d = -.15 + bulge - ledge * .7 - h * .07;
  for (const [x, y, w, t, o] of KNUCKLES) { const q = 1 - ((s - x) / w) ** 2 - ((h - y) / t) ** 2; if (q > 0) d += o * Math.sqrt(q) * (.86 + .3 * noise(s * 4, h * 4)); } return d;
};
class Fall {
  constructor(scene, terrain, tex, waves) {
    const g = this.group = new THREE.Group(); scene.add(g); this.near = 0;
    // The rock face behind the boulders: ledges and clefts, wet and dark close to the water.
    const face = grid(190, 46, (u, v) => {
      const c = u * 2 - 1, s = 28.5 * Math.sign(c) * Math.abs(c) ** 1.7, up = Math.min(1, v * 1.35), in2 = Math.max(0, v - .74) / .26, top = brow(s), h = -1.9 + up * (top + 1.9), a = terrain.facing(s, reach(s, Math.max(0, h)) - in2 * 4);
      return [a.x, h + (up >= 1 ? -.25 * in2 + noise(s, in2 * 3) * .12 * (1 - smooth(2.9, 2, Math.abs(s))) : 0) + (v === 0 ? -.4 : 0), a.z, s * .35, h * .35];
    });
    const rock = jungle(new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide }), { tag: 'rock-face', uniforms: { ...mossUniforms(tex), uRock: { value: tex.rock_d } }, fragmentHead: MOSS_HEAD + 'uniform sampler2D uRock; vec3 jPatch(vec2 q, vec2 c, vec2 h) { return texture2D(uRock, c + h * (abs(fract(q) * 2. - 1.) * 2. - 1.)).rgb; }', color: /* glsl */`{ vec3 w = jWorld(); vec2 q = vec2(w.x + w.z * .6, w.y); float a = jCloud(q * .7), b = jCloud(q * 2.6 + 7.), seam = smoothstep(.07, .0, abs(jCloud(q * vec2(.9, 2.2) + 3.) - .5)); vec2 k = q * .23 + vec2(b, a) * .05;
        diffuseColor.rgb = mix(jPatch(k, vec2(.425, .50), vec2(.045, .07)), jPatch(k.yx * 1.3 + .4, vec2(.485, .235), vec2(.035, .045)), smoothstep(.35, .65, a)) * (.62 + .6 * b) * (1. - .6 * seam);
        float wet = smoothstep(6.5, 2., length(w.xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)}))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.33))) * vec3(.92, 1., .94), .45 * wet) * (1. - .62 * wet); }` + mossColor('.12'), rough: `roughnessFactor = mix(.85, .36, smoothstep(6.5, 2., length(jWorld().xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)}))));`,
      normal: '{ vec3 w = jWorld(); vec2 q = vec2(w.x + w.z * .6, w.y) * 3.; float a = jCloud(q), b = jCloud(q + vec2(.3, 0.)), c = jCloud(q + vec2(0., .3)); normal = normalize(normal + (viewMatrix * vec4(a - b, a - c, 0., 0.)).xyz * .9); }' });
    const m = new THREE.Mesh(face, rock); m.receiveShadow = m.castShadow = true; g.add(m);

    // The water: each thread of it is let go at the brow and followed down, thrown out and broken wherever it meets rock. `T` is its time in the air, so the pattern drops at the speed water does.
    const u = this.uniforms = { uTime: shared.uTime, uWaves: { value: waves }, uLight: { value: new THREE.Color(1, 1, 1) }, uHawk: shared.uHawk }, struck = [], landing = [];
    const wallAt = (s, y) => { let d = -9; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) d = Math.max(d, reach(s + i * .16, Math.max(0, y + j * .2))); return d + .10; }; // clear of every corner of the rock nearby
    const thread = (s, push) => {
      const path = []; let y = brow(s) + .03 + .10 * flowAt(s), top = y, d = wallAt(s, brow(s)), vy = .35, vd = push * (.5 + .5 * flowAt(s)), hit = 0, T = 0; const dt = .012;
      while (y > WATER - .06 && T < 4) { path.push([y, d, T, hit]); vy = Math.min(vy + 9 * dt, 9.5); y -= vy * dt; d += vd * dt; hit *= .965; const wall = wallAt(s, y); if (d < wall) { const blow = (wall - d) * vy; d = wall; if (blow > .06 && T > .12) { hit = Math.min(1, hit + blow * 1.8); vy *= .72; vd = Math.max(vd, .55 + .5 * hit); if (hit > .5) struck.push([s, y, d]); } else vd = Math.max(vd, .25); } T += dt; }
      path.push([WATER - .06, d, T, hit]); landing.push([s, d]); return { path, top };
    };
    const sheet = (push, lift, cols, rows) => {
      const threads = [], flow = [], S = (a) => (a - .5) * 5.4; for (let i = 0; i <= cols; i++) threads.push(thread(S(i / cols), push));
      const smoothed = threads.map((t, i) => t.path.map((p, k) => { let d = 0, n = 0, h = 0; for (let o = -2; o <= 2; o++) { const q = threads[clamp(i + o, 0, cols)].path, e = q[Math.min(k, q.length - 1)]; d += e[1]; h += e[3]; n++; } return [p[0], Math.max(p[1], d / n), p[2], h / n]; }));
      if (!lift) this.gouts(smoothed, S, terrain, u);
      const g = grid(cols, rows, (a, v) => { const i = Math.round(a * cols), s = S(a), t = smoothed[i], pre = v < .1 ? 1 - v / .1 : 0, run = Math.max(0, v - .1) / .9, e = t[Math.round(run * (t.length - 1))], p = terrain.facing(s * (1 + .10 * run), e[1] + lift * smooth(0, .2, run) - pre * 3.2); flow.push(flowAt(s), e[3], clamp((e[0] - WATER) / (FALL.top - WATER)), pre); return [p.x, e[0] - pre * .03, p.z, s, e[2] - pre * 1.1]; });
      g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 4)); return g; };
    const water = (front) => new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'attribute vec4 aFlow; varying vec4 vF; varying vec2 vUv; void main() { vUv = uv; vF = aFlow; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */`uniform float uTime; uniform sampler2D uWaves; uniform vec3 uLight; varying vec2 vUv; varying vec4 vF;
        float h1(float n) { return fract(sin(n * 91.7 + 4.1) * 4375.5); }
        // Falling water gathers into clumps: a ragged heavy head going first, and a thinning tail drawn out behind it.
        float clump(float x, float t, float lanes, float rate) { x *= lanes; float i = floor(x), f = fract(x) - .5, p = fract(t * rate * (.85 + .3 * h1(i)) + h1(i + 7.)), w = mix(.16, .5, p); return smoothstep(w, w * .25, abs(f + (h1(i + 3.) - .5) * .3)) * smoothstep(.05, .85, p) * smoothstep(1., .88, p); }
        void main() { float x = vUv.x, T = vUv.y, t = T - uTime, low = 1. - vF.z, hit = vF.y, still = vF.w;
          float bend = (texture2D(uWaves, vec2(x * .22, t * .23)).g - .5) * .30 * low, sway = (texture2D(uWaves, vec2(x * .11 + .4, uTime * .021)).r - .5) * .34 * low; x += bend + sway;
          float a = texture2D(uWaves, vec2(x * .31, t * .26)).r, b = texture2D(uWaves, vec2(x * .83, t * .47 + .3)).g, c = texture2D(uWaves, vec2(x * 2.1, t * .62)).r, e = texture2D(uWaves, vec2(x * 1.7, t * 1.9)).g;
          float k1 = clump(x + b * .12, t, 2.3, 1.55), k2 = clump(x + .37 + a * .10, t + .4, 4.7, 2.1), k3 = clump(x + c * .05, t + .9, 9.5, 2.9), body = a * .40 + b * .30 + c * .30;
          float flow = clamp(vF.x + (a - .5) * .55 * (.4 + low), 0., 1.2), lit = clamp(.86 + (texture2D(uWaves, vec2(x * .83 + .06, t * .47 + .3)).g - b) * 1.5, .56, 1.06);
          float g1 = texture2D(uWaves, vec2(x * 1.35 + b * .10, t * 2.6)).r, g2 = texture2D(uWaves, vec2(x * 3.1 + a * .12, t * 5.2 + .4)).g, g3 = texture2D(uWaves, vec2(x * 6.3, t * 9.7 + .2)).r, grain = g1 * .42 + g2 * .34 + g3 * .24, rag = smoothstep(.36, .62, grain + (.10 + .10 * low) * (body - .4)), fall = smoothstep(.02, .30, T);
          float froth = smoothstep(.42, .70, body + hit * .42 + low * .10 + (e - .5) * .5 * max(hit, low * .7)), thick = ${front ? 'max(k1 * .95, k2 * .8) * (.35 + .8 * c) + k3 * .30' : 'froth * .50 + k1 * .46 + k2 * .30 + hit * .34'};
          float glass = smoothstep(.12, .0, T) * (1. - hit), white = clamp(mix(thick * mix(1., .34 + .86 * rag, fall), .10 + .25 * smoothstep(.55, .75, c), glass), 0., 1.);
          vec3 col = mix(vec3(.13, .19, .165), vec3(.90, .95, .94) * lit * (.70 + .62 * smoothstep(.34, .66, grain)), white);
          float al = ${front ? 'thick * smoothstep(.25, .75, flow) * smoothstep(.03, .25, T)' : 'smoothstep(.06, .62, flow * (.72 + .55 * body)) * mix(.16 + .84 * white, .5, glass) * mix(1., smoothstep(.0, .5, flow * .8 + rag - .25), fall)'} * (1. - still * still); al *= 1. - .5 * smoothstep(.06, .0, vF.z);
          gl_FragColor = vec4(col * uLight, clamp(al, 0., .96));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` });
    for (const [push, lift, o] of [[.9, 0, 2], [1.35, .10, 3]]) { const q = new THREE.Mesh(sheet(push, lift, 72, 80), water(o > 2)); q.frustumCulled = false; q.renderOrder = o; g.add(q); }
    // Where it lands: boiling foam that spreads, breaks up and is carried off down the stream.
    const foot = terrain.facing(0, .75), boil = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; vec3 p = position; float d = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
      fragmentShader: /* glsl */`uniform float uTime; uniform sampler2D uWaves; uniform vec3 uLight; varying vec2 vP; void main() { float d = length(vP * vec2(.86, 1.)), r = d * .32 - uTime * .11, a = atan(vP.y, vP.x);
          float n = texture2D(uWaves, vP * .31 - normalize(vP + .001) * uTime * .07).r, m = texture2D(uWaves, vP * .83 - normalize(vP + .001) * uTime * .16).g, k = texture2D(uWaves, vP * 2.3 + vec2(0., -uTime * .3)).r;
          float froth = smoothstep(.40, .66, n * .45 + m * .35 + k * .25 + .34 * smoothstep(2.9, .5, d) - .09), ring = .5 + .5 * sin(d * 5.5 - uTime * 5.); float al = froth * smoothstep(4.4, 1.5, d) * .90 + .10 * ring * smoothstep(4.3, 2., d);
          gl_FragColor = vec4(vec3(.84, .90, .87) * (.62 + .5 * k) * uLight, clamp(al, 0., .92));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); boil.position.set(foot.x, WATER + .018, foot.z); boil.renderOrder = 3; g.add(boil); this.foot = foot;
    // Spray: churning white where the water strikes, drops flung off the rocks and the basin, and a slow veil of mist over all of it.
    const n = 420, rnd = random(61), seed = new Float32Array(n * 4).map(() => rnd()), from = new Float32Array(n * 4), out2 = terrain.facing(0, 1), in3 = terrain.facing(0, 0), away = new THREE.Vector3(out2.x - in3.x, 0, out2.z - in3.z).normalize(), feet = landing.filter(([s]) => flowAt(s) > .3);
    for (let i = 0; i < n; i++) { const k = rnd(), kind = k < .24 ? 0 : k < .64 ? 2 : 1, high = kind === 1 && rnd() < .45 && struck.length, [s, y, d] = high ? struck[rnd() * struck.length | 0] : ((f) => [f[0], WATER, f[1]])(feet[rnd() * feet.length | 0]), p = terrain.facing(s * 1.08, d + (kind === 2 ? rnd.range(-.05, .3) : 0)); from.set([p.x, y, p.z, kind], i * 4); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); q.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4)); q.setAttribute('aFrom', new THREE.BufferAttribute(from, 4)); this.scale = { value: 700 };
    this.mist = new THREE.Points(q, new THREE.ShaderMaterial({ uniforms: { ...u, uScale: this.scale, uAway: { value: away } }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */`attribute vec4 aSeed, aFrom; uniform float uTime, uScale; uniform vec3 uAway; varying float vA, vKind, vSpin; void main() { float kind = aFrom.w, rate = kind < .5 ? .10 : kind < 1.5 ? .95 : 1.3, k = uTime * rate * (.7 + .6 * aSeed.x) + aSeed.y, life = fract(k), a = (aSeed.z + floor(k) * .37) * 6.283; vec3 p = aFrom.xyz, side = vec3(-uAway.z, 0., uAway.x); float size; vKind = kind; vSpin = a;
          if (kind < .5) { float r = .3 + 4.6 * life * (.4 + aSeed.x); p += side * cos(a) * r + uAway * (abs(sin(a)) * r * .8 + .4) + vec3(0., .25 + 2.8 * life * (.4 + aSeed.w * 1.3), 0.); size = 1.6 + 3.8 * life; vA = .13 * smoothstep(0., .2, life) * smoothstep(1., .35, life); }
          else if (kind < 1.5) { float t = life * .95; p += side * cos(a) * (.4 + 1.3 * aSeed.x) * t + uAway * (.5 + 1.9 * aSeed.w) * t + vec3(0., .04 + (.7 + 2.6 * aSeed.x * aSeed.x) * t - 4.6 * t * t, 0.); size = .025 + .045 * aSeed.w; vA = .8 * smoothstep(1., .8, life) * step(${(WATER).toFixed(2)}, p.y); }
          else { p += side * cos(a) * .35 * life + uAway * .55 * life + vec3(0., .02 + (.35 + 1.05 * aSeed.x * aSeed.x) * sin(life * 2.9), 0.); size = (.5 + .75 * aSeed.w) * (.5 + .9 * life); vA = .5 * smoothstep(0., .15, life) * smoothstep(1., .4, life); }
          vec4 v = viewMatrix * vec4(p, 1.); vA *= kind < .5 ? smoothstep(1., 4.5, -v.z) : smoothstep(.4, 1.6, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = min(size * uScale / -v.z, 620.); }`,
      fragmentShader: /* glsl */`uniform sampler2D uWaves; uniform float uTime; varying float vA, vKind, vSpin; uniform vec3 uLight; void main() { vec2 q = gl_PointCoord - .5; float d = length(q), al = vA, lit = 1.;
          if (vKind < .5) al *= exp(-d * d * 13.) * smoothstep(.5, .36, d); else if (vKind < 1.5) al *= smoothstep(.5, .1, d);
          else { float n = texture2D(uWaves, q * .22 + vSpin).r * .65 + texture2D(uWaves, q * .55 + vSpin * 1.7).g * .35; al *= smoothstep(.38, .95, n + .50 - d * 1.2) * smoothstep(.5, .2, d); lit = .78 + .4 * (n - .4) - q.y * .3; }
          gl_FragColor = vec4(vec3(.88, .94, .91) * lit * uLight, al);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); this.mist.frustumCulled = false; this.mist.renderOrder = 5; g.add(this.mist);
  }
  // The body of the fall: ragged gouts of water, each let go at the brow and followed down the same way as the sheet, gathering speed, stretching and coming apart.
  gouts(threads, S, terrain, u) {
    const H = 72, W = threads.length, data = new Float32Array(W * H * 4), rnd = random(47), n = 760, seed = new Float32Array(n * 4), high = Math.max(...threads.filter((_, i) => flowAt(S(i / (W - 1))) > .25).map((t) => t[t.length - 1][2]));
    for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const t = threads[i], e = t[Math.min(t.length - 1, Math.round(j / (H - 1) * high / .012))], p = terrain.facing(S(i / (W - 1)) * (1 + .10 * clamp(e[2] / 1.1)), e[1]); data.set([p.x, e[0], p.z, e[3]], (j * W + i) * 4); }
    const path = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.FloatType); path.needsUpdate = true;
    for (let i = 0; i < n; i++) { let a; do a = rnd(); while (rnd() > flowAt(S(a)) * 1.05 - .1); seed.set([a, rnd(), rnd(), rnd()], i * 4); }
    const q = new THREE.InstancedBufferGeometry(), out = terrain.facing(0, 1), back = terrain.facing(0, 0); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); q.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); q.instanceCount = n;
    this.gout = new THREE.Mesh(q, new THREE.ShaderMaterial({ uniforms: { ...u, uPath: { value: path }, uOut: { value: new THREE.Vector3(out.x - back.x, 0, out.z - back.z).normalize() } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */`attribute vec4 aSeed; uniform float uTime; uniform sampler2D uPath; uniform vec3 uOut; varying vec2 vQ; varying vec4 vK; varying float vY;
        vec4 at(float a, float T) { vec2 g = vec2(a * ${W - 1}., clamp(T / ${high.toFixed(3)}, 0., 1.) * ${H - 1}.), i = min(floor(g), vec2(${W - 2}., ${H - 2}.)), f = g - i; ivec2 k = ivec2(i); return mix(mix(texelFetch(uPath, k, 0), texelFetch(uPath, k + ivec2(1, 0), 0), f.x), mix(texelFetch(uPath, k + ivec2(0, 1), 0), texelFetch(uPath, k + ivec2(1, 1), 0), f.x), f.y); }
        void main() { float span = ${high.toFixed(3)}, beat = uTime / span + aSeed.y, n = floor(beat), T = fract(beat) * span, r = fract(sin(n * 12.9898 + aSeed.z * 78.233) * 4375.5453), a = clamp(aSeed.x + (r - .5) * .05, 0., 1.);
          vec4 e = at(a, T), e0 = at(a, max(0., T - .05)); vec3 v = (e.xyz - e0.xyz) / .05, side = vec3(-uOut.z, 0., uOut.x), away = normalize(cameraPosition - e.xyz); float loose = min(T * T, 1.1), big = .5 + aSeed.w * r * 1.3;
          vec3 p = e.xyz + uOut * (.05 + (.04 + .20 * r) * loose + .16 * e.w * aSeed.z) + side * (aSeed.z - .5) * (.26 * loose + .16 * e.w);
          vec3 along = normalize(v + vec3(0., -.6, 0.)), across = normalize(cross(along, away)); float len = (.10 + .055 * length(v)) * big, wide = (.06 + .085 * T + .03 * e.w) * big;
          p += across * position.x * wide + along * position.y * len; vY = p.y; vQ = position.xy; vK = vec4(smoothstep(.05, .3, T) * smoothstep(${(-.05).toFixed(2)}, .35, e.y - ${(WATER).toFixed(2)}), r * 9. + aSeed.z * 5., e.w, r); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader: /* glsl */`uniform sampler2D uWaves; uniform vec3 uLight; varying vec2 vQ; varying vec4 vK; varying float vY; void main() { vec2 q = vQ; float d = length(vec2(q.x * (1. + .45 * q.y * -1.), q.y)); vec2 k = vec2(q.x * .34, q.y * .17) + vK.y; float n = texture2D(uWaves, k).r * .4 + texture2D(uWaves, k * 2.7).g * .35 + texture2D(uWaves, k * 6.1).r * .25;
          float al = smoothstep(.10, .36, n * 1.5 - .02 - d * .95) * smoothstep(1., .72, d) * vK.x * (.24 + .42 * vK.w) * (1. - .35 * vK.z) * smoothstep(${(WATER - .02).toFixed(2)}, ${(WATER + .3).toFixed(2)}, vY); gl_FragColor = vec4(vec3(.90, .95, .94) * (.44 + 1.05 * (n - .12) + .22 * vK.w - .10 * q.x) * uLight, clamp(al, 0., .9));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); this.gout.frustumCulled = false; this.gout.renderOrder = 4; this.group.add(this.gout);
  }
  update(dt, x, z, now, water) {
    const d = Math.hypot(x - this.foot.x, z - this.foot.z); this.group.visible = d < 78; this.mist.visible = d < 42; this.gout.visible = d < 55; if (d > 78) return;
    this.uniforms.uLight.value.copy(now.sun).lerp(new THREE.Color(1, 1, 1), .55).multiplyScalar(.95 * (now.level ?? 1));
    if (d < 11 && (this.near -= dt) < 0) { this.near = .05; const a = Math.random() * TAU, r = Math.random() * 1.9; water.pond.poke(this.foot.x + Math.cos(a) * r, this.foot.z + Math.sin(a) * r * .6, .34, -.045, .22); } // the basin is never still
  }
}

// ---- The swamp: slack brown water between banks of mud, with reeds, bulrushes and drifting weed.
class Swamp {
  constructor(scene, terrain, waves) {
    const g = this.group = new THREE.Group(); scene.add(g); const rnd = random(512), X0 = SWAMP.x - SWAMP.a - 3, X1 = SWAMP.x + SWAMP.a + 3, Z0 = 54, Z1 = SWAMP.z + SWAMP.b + 3, nx = 60, nz = 40, pos = [], flow = [], nor = [], index = []; let run = 0; for (let i = 0; i < 400; i++) { const z = lerp(-100, Z0, i / 400); run += Math.hypot(.385, streamX(z) - streamX(z - .385)); }
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = lerp(X0, X1, i / nx), z = lerp(Z0, Z1, j / nz), k = j * (nx + 1) + i, e = z - Z0; pos.push(x, WATER, z); nor.push(0, 1, 0); flow.push(x - streamX(Math.min(z, 62)), run + e + .06 * e * e, 0); if (i < nx && j < nz && swampDistance(x + .35, z + .35) < 2.6) index.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2); }
    const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); s.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); s.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 3)); s.setIndex(index);
    const m = new THREE.Mesh(s, surface(waves, false, true)); m.receiveShadow = true; m.renderOrder = 2; g.add(m);
    // Clumps stand on the edges of the mud, thick in some places and missing in others.
    const o = new THREE.Object3D(), plant = (geometry, tint, count, tag, sway, spot) => { const q = new THREE.InstancedMesh(geometry, jungle(new THREE.MeshLambertMaterial({ color: tint, vertexColors: true, side: THREE.DoubleSide }), { tag, sway, leaf: .8, cut: true, normal: 'normal = normalize(vNormal);' }), count); q.receiveShadow = q.castShadow = true; let n = 0; for (let i = 0; i < count * 30 && n < count; i++) { const p = spot(); if (!p) continue; o.position.set(p.x, p.y, p.z); o.rotation.set(0, rnd() * TAU, 0); o.scale.setScalar(p.s); o.updateMatrix(); q.setMatrixAt(n++, o.matrix); } q.count = n; q.instanceMatrix.needsUpdate = true; q.computeBoundingSphere(); g.add(q); return q; };
    const spot = (lo, hi, k, big) => () => { const a = rnd() * TAU, d = Math.sqrt(rnd()) * 1.12, x = SWAMP.x + Math.cos(a) * SWAMP.a * d, z = SWAMP.z + Math.sin(a) * SWAMP.b * d, y = terrain.groundHeight(x, z); if (y > hi || y < lo || noise(x * .22 + k, z * .22) < .02 || denDistance(x, z) < .6 || Math.hypot(x, z) > RANGE + 4 || terrain.still(x, z) < -.3 || (z < 60 && Math.abs(x - streamX(z)) < 3)) return null; return { x, z, y: y - .05, s: rnd.range(.75, 1.2) * big }; };
    const rush = tuft(rnd, 9, 1.9, .026, .22); { // bulrushes: leaves with two or three brown heads standing over them
      const heads = []; for (let i = 0; i < 3; i++) { const a = rnd() * TAU, r = rnd.range(.04, .16), h = rnd.range(1.35, 1.8), lean = rnd.range(.02, .12), stem = new THREE.CylinderGeometry(.008, .012, h, 5, 1), head = new THREE.CapsuleGeometry(.032, .17, 3, 7), tip = new THREE.CylinderGeometry(.002, .006, .14, 4, 1); stem.translate(0, h / 2, 0); head.translate(0, h, 0); tip.translate(0, h + .17, 0);
        for (const [q, c] of [[stem, [.8, .95, .5]], [head, [.62, .22, .10]], [tip, [.9, .8, .4]]]) { q.deleteAttribute('uv'); q.rotateZ(lean); q.rotateY(a); q.translate(Math.cos(a) * r, 0, Math.sin(a) * r); q.setAttribute('color', new THREE.BufferAttribute(new Float32Array(q.attributes.position.count * 3).map((_, i) => c[i % 3]), 3)); heads.push(q); } }
      this.rushes = plant(mergeGeometries([rush, ...heads]), 0x7f9a45, 120, 'reed', .035, spot(WATER - .30, WATER + .14, 3, 1)); }
    this.reeds = [plant(tuft(rnd, 13, 1.25, .024, .42), 0x6b8a34, 210, 'reed', .035, spot(WATER - .34, WATER + .18, 21, 1)), plant(tuft(rnd, 12, .55, .03, .9), 0x7a8436, 130, 'reed', .035, spot(WATER - .1, WATER + .3, 40, 1))];
    this.full = [this.rushes, ...this.reeds].map((q) => q.count);
  }
  tier(i) { [this.rushes, ...this.reeds].forEach((q, k) => { q.count = Math.ceil(this.full[k] * [.5, .8, 1][i]); }); }
  update(x, z) { this.group.visible = Math.hypot(x - SWAMP.x, z - SWAMP.z) < 78; }
}

// ---- The great fig: its trunk stands on a cage of its own roots, with a room inside.
class Cave {
  constructor(scene, terrain, tex) {
    const g = this.group = new THREE.Group(); scene.add(g); const rnd = random(88), { x: X, z: Z, r: R, floor: F, dome: D, door, gap, tall } = CAVE, bark = (amount, tag, side) => { const m = barkMaterial(tex, amount, true, tag); if (side) m.side = THREE.DoubleSide; return m; };
    const off = (a) => { let d = a - door; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; }, open = (a, y) => { const k = Math.abs(off(a)) / gap; return k < 1 && y < F + tall * Math.sqrt(1 - k * k); };
    // The room's wall and roof: roots grown together, ridged where each one runs.
    const wall = (a, v) => { const th = v * Math.PI / 2, ridge = .20 * Math.pow(Math.abs(Math.sin(a * 11 + noise(v * 3, a * 2) * 1.6)), .7) + .16 * noise(Math.cos(a) * 4 + v * 5, Math.sin(a) * 4), k = 1 + (ridge - .06) * (1 - v * .5) / R * 1.9, q = Math.cos(th); return [X + Math.cos(a) * R * q * k, F - .5 * (v === 0 ? 1 : 0) + Math.sin(th) * D * k, Z + Math.sin(a) * R * q * k]; };
    const W = 168, H = 32, shell = grid(W, H, (u, v) => { const a = u * TAU, p = wall(a, v), hole = open(a + TAU / W / 2, p[1] + .1); return [...p, u * 18, v * 3.4, hole]; }); this.shell = new THREE.Mesh(shell, bark('.02', 'fig-wall', true)); this.shell.castShadow = this.shell.receiveShadow = true; g.add(this.shell);
    // Buttress roots pour off the trunk, over the roof and into the ground; two of them frame the door.
    const roots = [], solid = []; const flow = (a0, wind, r, far, low) => { const pts = []; for (let i = 0; i <= 26; i++) { const t = i / 26, v = 1 - t * 1.0, a = a0 + wind * Math.sin(t * 2.2) + noise(t * 4, a0 * 5) * .05, lift = r * 1.05; let rad, y;
        if (t < .72) { const th = lerp(1.32, .10, t / .72), k = 1 + (lift + .12) / R; rad = R * Math.cos(th) * k; y = F + Math.sin(th) * (D + lift); if (t < .2) { rad = lerp(1.6, rad, t / .2); y = lerp(F + D + 2.6, y, smooth(0, .2, t)); } } else { const q = (t - .72) / .28; rad = R * (1 + lift / R) + q * far; y = lerp(F + Math.sin(.10) * (D + lift), 0, Math.min(1, q * 1.6)); }
        const x = X + Math.cos(a) * rad, z = Z + Math.sin(a) * rad, ground = terrain.groundHeight(x, z), rr = r * lerp(1.15, .5, t) * (t > .9 ? lerp(1, .3, (t - .9) / .1) : 1); if (t >= .72) y = Math.max(ground - rr * lerp(-.2, .35, (t - .72) / .28), y); pts.push({ x, y, z, r: rr }); } roots.push(limb(pts, 9, .4, .16)); return pts; };
    for (let i = 0; i < 24; i++) { const a = door + gap + .12 + (i + .5 + rnd.range(-.3, .3)) / 24 * (TAU - gap * 2 - .24); flow(a, rnd.range(-.10, .10), rnd.range(.22, .55), rnd.range(.8, 4.2)); }
    for (const e of [-1, 1]) { flow(door + e * (gap + .06), 0, .5, 2.2); flow(door + e * (gap + .22), e * .05, .42, 3); }
    { const pts = []; for (let i = -2; i <= 26; i++) { const w = clamp(i / 24) * Math.PI, e = -Math.cos(w), a = door + e * gap * .99, y = F + tall * Math.sin(w) + .06 - (i < 0 ? -i * .35 : i > 24 ? (i - 24) * .35 : 0), th = Math.asin(clamp((y - F) / D)), rad = R * Math.cos(th) + .16; pts.push({ x: X + Math.cos(a) * rad, y, z: Z + Math.sin(a) * rad, r: .32 + .07 * noise(i * .6, 3) }); } roots.push(limb(pts, 9, .4, .18)); } // the lintel
    this.roots = new THREE.Mesh(mergeGeometries(roots), bark('.10', 'fig')); this.roots.castShadow = this.roots.receiveShadow = true; g.add(this.roots);
    // The trunk itself, fused from many stems.
    const trunk = grid(48, 22, (u, v) => { const a = u * TAU, h = v * 24, flare = Math.exp(-h / 1.5) * 2.4, r = 1.75 - v * .5 + flare + .34 * Math.pow(Math.abs(Math.sin(a * 5 + noise(h * .25, 8) * 2)), .6) + .16 * noise(Math.cos(a) * 3, h * .5 + Math.sin(a) * 3); return [X + Math.cos(a) * r + noise(h * .1, 1) * 1.4 * v, F + D * .86 + h, Z + Math.sin(a) * r + noise(h * .1, 7) * 1.4 * v, u * 8, h * .33]; }); const stem = new THREE.Mesh(trunk, bark('.0', 'fig', true)); stem.castShadow = true; g.add(stem);
    // Fine rootlets hang from the roof inside, and curtains of them over the door.
    const threads = []; for (let i = 0; i < 46; i++) { const over = i > 35, a = over ? door + rnd.range(-.8, .8) * gap : rnd() * TAU, q = over ? .985 : Math.sqrt(rnd.range(.04, .72)), th = Math.acos(q); let x = X + Math.cos(a) * R * q, z = Z + Math.sin(a) * R * q; const thick = rnd.range(.008, .019), e = off(a) / gap, top = over ? F + tall * Math.sqrt(1 - e * e * .92) + .05 : F + Math.sin(th) * D - .05, len = over ? rnd.range(.3, .95) : rnd.range(.4, 1.7), pts = []; for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push({ x: x + noise(t * 3, i) * .09, y: top - len * t, z: z + noise(t * 3, i + 50) * .09, r: thick * (1.1 - t * .8) }); } threads.push(limb(pts, 5, 1)); }
    const hang = new THREE.Mesh(mergeGeometries(threads), bark('-.9', 'fig-thread')); hang.receiveShadow = true; g.add(hang);
    // Light that finds a way in: one shaft through the roof, and the glow of the door hanging in the damp air.
    const len = 5.4, up = SUN.clone(), foot = new THREE.Vector3(CAVE.sx, F, CAVE.sz), cone = new THREE.CylinderGeometry(.52, .95, len, 20, 1, true); cone.translate(0, len / 2, 0); this.show = { value: 1 }; this.tint = { value: new THREE.Color(1, .93, .7) };
    this.shaft = new THREE.Mesh(cone, new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime, uShow: this.show, uTint: this.tint }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; varying vec3 vN, vV; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying vec3 vN, vV, vW; void main() { float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.6), s = .7 + .3 * sin(vW.x * 6. + vW.y * 1.3 + uTime * .35) * sin(vW.z * 5. - vW.y * .9 - uTime * .22); gl_FragColor = vec4(uTint * e * s * uShow * .16 * smoothstep(0., .25, vUv.y) * smoothstep(1., .7, vUv.y), 1.); }' }));
    this.shaft.position.copy(foot); this.shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up); this.shaft.renderOrder = 4; g.add(this.shaft);
    // Whatever stands on the ground here is something to go round.
    this.parts = [this.shell, this.roots].map((m) => ({ geometry: m.geometry, matrix: new THREE.Matrix4(), low: false, wide: true }));
  }
  update(x, z, now) { this.group.visible = Math.hypot(x - CAVE.x, z - CAVE.z) < 82; this.show.value = now.shafts; }
}

export class Places {
  constructor(scene, terrain, { tex }) { this.scene = scene; this.terrain = terrain; this.cave = new Cave(scene, terrain, tex); this.tex = tex; }
  // The water needs the waves, which are made after the ground is settled.
  fill(water) { this.fall = new Fall(this.scene, this.terrain, this.tex, water.waves); this.swamp = new Swamp(this.scene, this.terrain, water.waves); this.water = water; }
  tier(i) { this.swamp.tier(i); this.fall.mist.geometry.setDrawRange(0, [200, 310, 420][i]); this.fall.gout.geometry.instanceCount = [280, 500, 760][i]; }
  update(dt, focus, now) { this.fall.update(dt, focus.x, focus.z, now, this.water); this.swamp.update(focus.x, focus.z); this.cave.update(focus.x, focus.z, now); }
}
