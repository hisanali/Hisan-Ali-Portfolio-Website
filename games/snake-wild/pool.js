import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MURK, POOL, jungle, shared } from './shading.js';
import { WATER, mossColor, MOSS_HEAD, mossUniforms, poolDistance } from './terrain.js';
import { surface } from './water.js';
import { TAU, clamp, lerp, noise, random, smooth } from './util.js';

const BUBBLES = 70, SPECKS = 170;

// A ribbon leaf standing up from the floor, tapering and curling at the tip.
function blade(rnd, length, width, lean) {
  const n = 7, pos = [], nor = [], col = [], index = [], turn = rnd() * TAU, c = Math.cos(turn), s = Math.sin(turn), curl = rnd.range(-.5, .9), base = rnd.range(0, .09), at = rnd() * TAU;
  for (let i = 0; i <= n; i++) { const t = i / n, w = width * Math.sin(Math.min(1, t * 3 + .35) * Math.PI / 2) * Math.sqrt(1 - t * t * .96), out = base + lean * t * t * length, y = length * t * (1 - lean * t * .3), a = curl * t;
    for (const e of [-1, 0, 1]) { const x = Math.cos(at) * out + c * e * w * Math.cos(a), z = Math.sin(at) * out + s * e * w * Math.cos(a); pos.push(x, y + e * w * Math.sin(a) * .5 + (e ? 0 : -.12 * w), z); nor.push(-s * .5 + e * c * .4, .75, c * .5 + e * s * .4); const k = lerp(.55, 1.15, t) * (e ? 1 : .8); col.push(k, k, k * .9); }
    if (i < n) for (let e = 0; e < 2; e++) { const q = i * 3 + e; index.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); return g;
}
export const tuft = (rnd, count, length, width, lean) => mergeGeometries(Array.from({ length: count }, () => blade(rnd, length * rnd.range(.55, 1.1), width * rnd.range(.8, 1.2), lean * rnd.range(.3, 1.3))));

function padGeometry() {
  const n = 40, rings = 5, pos = [], uv = [], index = [], cut = .16;
  for (let i = 0; i <= rings; i++) for (let j = 0; j <= n; j++) { const r = i / rings, a = cut + j / n * (TAU - cut * 2), edge = 1 + .025 * Math.sin(a * 7) * r; pos.push(Math.cos(a) * r * edge, .03 * r ** 6 + .012 * Math.sin(a * 5) * r * r, Math.sin(a) * r * edge); uv.push(.5 + Math.cos(a) * r * .5, .5 + Math.sin(a) * r * .5); if (i < rings && j < n) { const k = i * (n + 1) + j; index.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); return g;
}
function padTexture() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), rnd = random(31); c.width = c.height = 256; const f = g.createRadialGradient(128, 128, 6, 128, 128, 128); f.addColorStop(0, '#9fb552'); f.addColorStop(.2, '#5f8a34'); f.addColorStop(.86, '#3f6d28'); f.addColorStop(1, '#7a6a34'); g.fillStyle = f; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) { g.fillStyle = rnd() < .5 ? `rgba(24,52,16,${rnd() * .22})` : `rgba(160,190,90,${rnd() * .16})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, rnd.range(2, 15), rnd.range(1, 7), rnd() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(176,200,110,.55)'; for (let i = 0; i < 17; i++) { const a = i / 17 * TAU; g.lineWidth = 2; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84); g.stroke(); g.lineWidth = 1; for (const e of [-.14, .14]) { g.beginPath(); g.moveTo(128 + Math.cos(a) * 72, 128 + Math.sin(a) * 72); g.lineTo(128 + Math.cos(a + e) * 122, 128 + Math.sin(a + e) * 122); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function lily() {
  const parts = []; for (const [n, len, up, w] of [[9, .30, .35, .085], [8, .25, .8, .075], [6, .18, 1.25, .06]]) for (let i = 0; i < n; i++) {
    const a = i / n * TAU + len * 9, g = new THREE.PlaneGeometry(1, 1, 2, 5), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const e = p.getX(k) * 2, t = p.getY(k) + .5, wide = w * Math.sin(Math.min(1, t * 1.5 + .12) * Math.PI / 2) * Math.sqrt(Math.max(0, 1 - t ** 4)), out = Math.cos(up * (1 - t * .35)) * len * t, y = Math.sin(up * (1 - t * .35)) * len * t + e * e * .02; p.setXYZ(k, Math.cos(a) * out - Math.sin(a) * e * wide, y + .03, Math.sin(a) * out + Math.cos(a) * e * wide); }
    g.computeVertexNormals(); const c = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { const t = clamp(Math.hypot(p.getX(k), p.getZ(k)) / len); c.set([1, lerp(.78, .97, t), lerp(.72, .93, t)], k * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); parts.push(g); }
  const y = new THREE.SphereGeometry(.05, 10, 8); y.translate(0, .1, 0); y.deleteAttribute('uv'); y.setAttribute('color', new THREE.BufferAttribute(new Float32Array(y.attributes.position.count * 3).map((_, i) => [1, .66, .06][i % 3]), 3)); parts.push(y); return mergeGeometries(parts);
}

// The clear pool: its skin seen from above and from below, what grows and lies in it, and the life of the light inside.
export class Pool {
  constructor(scene, terrain, { tex, props }, water) {
    this.terrain = terrain; this.group = new THREE.Group(); scene.add(this.group); const rnd = random(204), g = this.group;
    const inside = (a, d) => ({ x: POOL.x + Math.cos(a) * d, z: POOL.z + Math.sin(a) * d });
    // Surface disc. Seen from above it is ordinary water; from below it is a mirror with a round window to the sky.
    const disc = (rings, sides, r) => { const pos = [], flow = [], index = []; for (let i = 0; i <= rings; i++) for (let j = 0; j <= sides; j++) { const p = inside(j / sides * TAU, r * i / rings); pos.push(p.x, WATER, p.z); flow.push(p.x, p.z, 0); if (i < rings && j < sides) { const k = i * (sides + 1) + j; index.push(k, k + 1, k + sides + 1, k + 1, k + sides + 2, k + sides + 1); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); q.setIndex(index); return q; };
    const skin = disc(8, 48, POOL.r + 1.9); this.top = new THREE.Mesh(skin, surface(water.waves, true)); this.top.renderOrder = 2; this.top.receiveShadow = true;
    this.under = new THREE.Mesh(skin, new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, uniforms: { ...shared, uWaves: { value: water.waves } },
      vertexShader: 'varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${MURK}
        vec3 pond(vec2 p) { vec2 u = (p - uPondAt.xy) / uPondAt.z; return max(abs(u.x), abs(u.y)) < .48 ? texture2D(uPond, u + .5).xyw : vec3(0.); }
        void main() { vec2 f = vW.xz; vec3 a = texture2D(uWaves, f * .15 - vec2(.004, .012) * uTime).xyz * 2. - 1., b = texture2D(uWaves, f.yx * .33 - vec2(.026, -.01) * uTime).yxz * 2. - 1., c = texture2D(uWaves, f * .83 + vec2(.03, -.07) * uTime).xyz * 2. - 1., w = pond(f);
          vec2 s = a.xy * .13 + b.xy * .10 + c.xy * (.045 + .08 * uRain) + w.xy * 1.2; vec3 n = normalize(vec3(-s.x, 1., -s.y)), v = vW - cameraPosition; float dist = length(v); v /= dist; float up = dot(v, n);
          // Inside the window the forest shows through, brightest at the rim; beyond it the surface mirrors the pool.
          float open = smoothstep(.61, .72, up); vec3 out_ = refract(v, -n, 1.33); float gap = texture2D(uGobo, (f + out_.xz / max(.25, out_.y) * 6.) / 38.).r;
          vec3 sky = mix(vec3(.14, .27, .13), vec3(1.1, 1.25, 1.), smoothstep(.12, .7, gap)), mirror = mix(vec3(.022, .085, .072), vec3(.13, .30, .23), smoothstep(-.12, .30, dot(s, vec2(.7, .7)) + .10 * (1. - up)));
          float rim = smoothstep(.60, .66, up) * smoothstep(.78, .67, up); vec3 col = mix(mirror, sky, open) + rim * vec3(.20, .26, .20) + w.z * vec3(.5, .6, .52) * .6;
          gl_FragColor = vec4(jMurk(col, dist * .8, 1., .9), mix(1., .62, open * (1. - rim))); 
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }));
    this.under.renderOrder = 2; this.under.visible = false; g.add(this.top, this.under);

    // Water grass on the shelf, in drifts, with the middle left open to swim in.
    const place = (mesh, i, x, y, z, s, turn, tall = 1) => { this.o.position.set(x, y, z); this.o.rotation.set(0, turn, 0); this.o.scale.set(s, s * tall, s); this.o.updateMatrix(); mesh.setMatrixAt(i, this.o.matrix); }; this.o = new THREE.Object3D();
    const plant = (geometry, tint, count, tag, sway, spots) => { const m = new THREE.InstancedMesh(geometry, jungle(new THREE.MeshLambertMaterial({ color: tint, vertexColors: true, side: THREE.DoubleSide }), { tag, sway, leaf: .8, normal: 'normal = normalize(vNormal);' }), count); m.receiveShadow = true; let n = 0; for (let k = 0; k < count * 12 && n < count; k++) { const s = spots(k); if (s) place(m, n++, s.x, s.y, s.z, s.s, rnd() * TAU, s.tall); } m.count = m.userData.full = n; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); g.add(m); return m; };
    const bed = (p) => terrain.groundHeight(p.x, p.z);
    this.plants = [
      plant(tuft(rnd, 11, 1.05, .034, .5), 0x4f8a2c, 90, 'eelgrass', .07, () => { const p = inside(rnd() * TAU, rnd.range(2.4, POOL.r - .7)), y = bed(p), depth = WATER - y; if (depth < .55 || noise(p.x * .5 + 3, p.z * .5) < .04) return null; return { ...p, y: y - .03, s: rnd.range(.7, 1.15) * smooth(.4, 1.6, depth), tall: 1.05 }; }),
      plant(tuft(rnd, 14, .42, .05, 1.1), 0x6c7f2e, 70, 'rosette', .05, () => { const p = inside(rnd() * TAU, Math.sqrt(rnd()) * (POOL.r - .6)), y = bed(p); return WATER - y < .4 || noise(p.x * .4 + 40, p.z * .4) < .02 ? null : { ...p, y: y - .02, s: rnd.range(.6, 1.1) }; }),
      plant(tuft(rnd, 9, 1.5, .03, .28), 0x5d8f33, 60, 'reed', .035, () => { const a = rnd() * TAU, p = inside(a, POOL.r + rnd.range(-1.1, .7)), y = bed(p); return y > WATER + .1 || y < WATER - .55 || noise(Math.cos(a) * 2.2 + 9, Math.sin(a) * 2.2) < .08 ? null : { ...p, y: y - .05, s: rnd.range(.7, 1.15) }; })
    ];
    // Round stones on the floor and along the shelf; low enough for the python to lie across.
    this.stones = [0, 2, 4].map((kind) => { const r = props[`rock${kind}`], box = new THREE.Box3().setFromBufferAttribute(r.attributes.position), size = box.getSize(new THREE.Vector3()), k = 2 / Math.max(size.x, size.z), n = 34, m = new THREE.InstancedMesh(r, jungle(new THREE.MeshStandardMaterial({ map: tex.rock_d, normalMap: tex.rock_n, roughness: .9, color: 0xc9c2b0 }), { tag: 'rock-pool', uniforms: mossUniforms(tex), fragmentHead: MOSS_HEAD.replace('varying vec2 vJ;', ''), color: mossColor('-.42') }), n); m.receiveShadow = m.castShadow = true;
      for (let i = 0; i < n; i++) { const p = inside(rnd() * TAU, (i % 3 ? POOL.r + rnd.range(-.9, .35) : Math.sqrt(rnd.range(.06, 1)) * POOL.r)), s = rnd.range(.12, .34) * (rnd() < .25 ? 1.5 : 1); place(m, i, p.x, bed(p) - size.y * k * s * .30, p.z, k * s, rnd() * TAU, .7); } m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); g.add(m); return m; });
    // Lily pads rest in the quiet arc away from the stream, and dip as ripples pass.
    const spots = this.pads = []; for (let i = 0; i < 400 && spots.length < 15; i++) { const a = -.5 + rnd.range(-.95, .95), r = rnd.range(.34, .66), p = inside(a, POOL.r - rnd.range(.7, 2.4)); if (WATER - bed(p) > .22 && poolDistance(p.x, p.z) < -r && spots.every((o) => Math.hypot(o.x - p.x, o.z - p.z) > (o.r + r) * .96)) spots.push({ ...p, r, turn: rnd() * TAU, dx: 0, dz: 0 }); }
    this.lily = new THREE.InstancedMesh(padGeometry(), jungle(new THREE.MeshStandardMaterial({ map: padTexture(), side: THREE.DoubleSide, roughness: .5 }), { tag: 'pad', leaf: .7 }), spots.length); this.lily.castShadow = this.lily.receiveShadow = true; this.lily.frustumCulled = false; this.lily.renderOrder = 3; g.add(this.lily);
    this.bloom = new THREE.InstancedMesh(lily(), jungle(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .6 }), { tag: 'lily', leaf: .3 }), 3); this.bloom.castShadow = true; this.bloom.frustumCulled = false; g.add(this.bloom);

    // Slanting light, drifting specks and rising bubbles are only drawn while the camera is under the surface.
    const u = { uTime: shared.uTime, uGobo: shared.uGobo, uSun: shared.uSun }, sun = shared.uSun.value; this.beams = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }',
      fragmentShader: 'uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }' }), 22);
    const m = new THREE.Matrix4(); for (let i = 0; i < 22; i++) { const p = inside(rnd() * TAU, Math.sqrt(rnd()) * (POOL.r - 1.6)); m.makeScale(rnd.range(.25, .9), 1, 1); m.setPosition(p.x + sun.x * 0, WATER - .01, p.z); this.beams.setMatrixAt(i, m); } this.beams.frustumCulled = false; this.beams.renderOrder = 4; this.beams.visible = false; g.add(this.beams);
    const dust = new Float32Array(SPECKS * 3); for (let i = 0; i < SPECKS; i++) { const p = inside(rnd() * TAU, Math.sqrt(rnd()) * (POOL.r - .5)); dust.set([p.x, WATER - rnd.range(.05, 2.9), p.z], i * 3); }
    const dots = (p, size, frag, count) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage)); q.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage)); const o = new THREE.Points(q, new THREE.ShaderMaterial({ uniforms: { uScale: water.scale, uTime: shared.uTime }, transparent: true, depthWrite: false, vertexShader: 'attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }', fragmentShader: `varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${frag} }` })); o.frustumCulled = false; o.renderOrder = 5; o.visible = false; g.add(o); o.userData.count = count; return o; };
    this.specks = dots(dust, new Float32Array(SPECKS).map(() => rnd.range(.006, .016)), 'gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));');
    this.air = new Float32Array(BUBBLES * 3); this.fat = new Float32Array(BUBBLES); this.next = 0; this.bubbles = dots(this.air, this.fat, 'float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));');
    this.below = 0;
  }
  tier(i) { this.plants.forEach((p) => { p.count = Math.round(p.userData.full * [.45, .75, 1][i]); }); this.stones.forEach((s) => { s.count = [16, 25, 34][i]; }); this.beams.count = [0, 12, 22][i]; this.specks.geometry.setDrawRange(0, [50, 100, SPECKS][i]); }
  bubble(x, y, z, size) { const i = this.next = (this.next + 1) % BUBBLES; this.air.set([x, y, z], i * 3); this.fat[i] = size; this.live = true; }
  update(dt, python, camera) {
    const near = Math.hypot(camera.position.x - POOL.x, camera.position.z - POOL.z) < 70; this.group.visible = near; if (!near) return;
    const below = this.below = camera.position.y < WATER ? 1 : 0; this.top.visible = !below; this.under.visible = this.specks.visible = this.beams.visible = !!below;
    // Pads slide a little out of the way of a passing body and come back.
    const pond = shared.uTime.value, o = this.o; o.rotation.order = 'YXZ'; this.pads.forEach((p, i) => {
      let px = 0, pz = 0; if (python.c) for (let k = 0; k <= python.rings; k += 6) { const dx = p.x + p.dx - python.c[k * 3], dz = p.z + p.dz - python.c[k * 3 + 2], d = Math.hypot(dx, dz), need = p.r + python.r[k]; if (d < need && python.y[k] > WATER - .5) { px += dx / (d || 1) * (need - d); pz += dz / (d || 1) * (need - d); } }
      const e = 1 - Math.exp(-(px || pz ? 9 : .5) * dt); p.dx += (px || pz ? clamp(px, -.4, .4) * e * 2 : -p.dx * e); p.dz += (px || pz ? clamp(pz, -.4, .4) * e * 2 : -p.dz * e); const l = Math.hypot(p.dx, p.dz); if (l > 1.1) { p.dx *= 1.1 / l; p.dz *= 1.1 / l; }
      o.position.set(p.x + p.dx, WATER + .022 + .008 * Math.sin(pond * 1.3 + i), p.z + p.dz); o.rotation.set(.012 * Math.sin(pond * 1.1 + i * 2) + p.dz * .06, p.turn + p.dx * .3, .012 * Math.cos(pond * .9 + i * 3) - p.dx * .06); o.scale.setScalar(p.r); o.updateMatrix(); this.lily.setMatrixAt(i, o.matrix);
      if (i % 5 === 1 && i / 5 < 3) { o.position.x += Math.cos(p.turn) * p.r * 1.02; o.position.z -= Math.sin(p.turn) * p.r * 1.02; o.scale.setScalar(.95); o.updateMatrix(); this.bloom.setMatrixAt(i / 5 | 0, o.matrix); } }); this.lily.instanceMatrix.needsUpdate = this.bloom.instanceMatrix.needsUpdate = true; o.rotation.order = 'XYZ';
    // Air slips from the nostrils in small runs.
    if (python.sunk > .35) { this.puff = (this.puff ?? .4) - dt; if (this.puff < 0) { const n = python.snout; this.bubble(n.x + (Math.random() - .5) * .1, python.head.position.y + .05, n.z + (Math.random() - .5) * .1, .018 + Math.random() * .04); this.run = (this.run || 0) - 1; this.puff = this.run > 0 ? .07 + Math.random() * .08 : (this.run = 3 + Math.random() * 6 | 0, .7 + Math.random() * 1.3); } }
    if (python.sunk > .3 !== !!this.down) { this.down = !this.down; const n = python.snout; if (this.down) for (let i = 0; i < 22; i++) this.bubble(n.x + (Math.random() - .5) * .9, WATER - .1 - Math.random() * .9, n.z + (Math.random() - .5) * .9, .02 + Math.random() ** 3 * .08); }
    this.bubbles.visible = !!this.live; if (!this.live) return; let live = false; for (let i = 0; i < BUBBLES; i++) { if (!this.fat[i]) continue; const y = this.air[i * 3 + 1] += (.55 + this.fat[i] * 9) * dt; this.air[i * 3] += Math.sin(y * 9 + i) * .12 * dt; if (y > WATER - .02) this.fat[i] = 0; else live = true; } this.live = live; const a = this.bubbles.geometry.attributes; a.position.needsUpdate = a.aSize.needsUpdate = true;
  }
}
