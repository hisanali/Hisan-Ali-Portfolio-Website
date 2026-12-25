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
class Fall {
  constructor(scene, terrain, tex, waves) {
    const g = this.group = new THREE.Group(); scene.add(g); this.near = 0;
    // The rock face behind the boulders: ledges and clefts, wet and dark close to the water.
    const face = grid(120, 26, (u, v) => {
      const s = (u - .5) * 57, up = Math.min(1, v * 1.35), in2 = Math.max(0, v - .74) / .26, top = cliffTop(s) * (Math.abs(s) < 3 ? .96 : 1), h = up * top, lip = smooth(2.9, 1.7, Math.abs(s));
      const ledge = Math.floor(h * 1.1 + noise(s * .3, 4) * 1.4) * .16, bulge = (noise(s * .9, h * .9) * .5 + noise(s * 2.3 + 9, h * 2.6) * .22) * (1 - lip * .5), d = -.15 + bulge - ledge * .7 - h * .07 - in2 * 4, a = terrain.facing(s, d);
      return [a.x, -1.9 + (h + 1.9) * 1 + (up >= 1 ? -.25 * in2 + noise(s, in2 * 3) * .12 : 0) + (v === 0 ? -.4 : 0), a.z, s * .35, h * .35];
    });
    const rock = jungle(new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide }), { tag: 'rock-face', uniforms: { ...mossUniforms(tex), uRock: { value: tex.rock_d } }, fragmentHead: MOSS_HEAD + 'uniform sampler2D uRock; vec3 jPatch(vec2 q, vec2 c, vec2 h) { return texture2D(uRock, c + h * (abs(fract(q) * 2. - 1.) * 2. - 1.)).rgb; }', color: /* glsl */`{ vec3 w = jWorld(); vec2 q = vec2(w.x + w.z * .6, w.y); float a = jCloud(q * .7), b = jCloud(q * 2.6 + 7.), seam = smoothstep(.07, .0, abs(jCloud(q * vec2(.9, 2.2) + 3.) - .5)); vec2 k = q * .23 + vec2(b, a) * .05;
        diffuseColor.rgb = mix(jPatch(k, vec2(.425, .50), vec2(.045, .07)), jPatch(k.yx * 1.3 + .4, vec2(.485, .235), vec2(.035, .045)), smoothstep(.35, .65, a)) * (.62 + .6 * b) * (1. - .6 * seam);
        float wet = smoothstep(6.5, 2., length(w.xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)}))); diffuseColor.rgb *= 1. - .5 * wet; }` + mossColor('.12'), rough: `roughnessFactor = mix(.85, .24, smoothstep(6.5, 2., length(jWorld().xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)}))));`,
      normal: '{ vec3 w = jWorld(); vec2 q = vec2(w.x + w.z * .6, w.y) * 3.; float a = jCloud(q), b = jCloud(q + vec2(.3, 0.)), c = jCloud(q + vec2(0., .3)); normal = normalize(normal + (viewMatrix * vec4(a - b, a - c, 0., 0.)).xyz * .9); }' });
    const m = new THREE.Mesh(face, rock); m.receiveShadow = m.castShadow = true; g.add(m);

    // The water: a broad back sheet, and torn strands in front of it. Everything falls at the speed water does.
    const u = this.uniforms = { uTime: shared.uTime, uWaves: { value: waves }, uLight: { value: new THREE.Color(1, 1, 1) }, uHawk: shared.uHawk };
    const sheet = (front, wide, cols) => grid(cols, 40, (a, v) => {
      const e = a - .5, run = Math.max(0, v - .14) / .86, pre = 1 - Math.min(1, v / .14), t = Math.sqrt(run), edge = Math.abs(e) * 2, spread = 1 + .16 * run + noise(e * 6 + front * 7, run * 2) * .10;
      const s = e * wide * spread, out = -.55 + front + 1.25 * t * (1 - .3 * edge * edge) + noise(e * 7, 3 + front) * .22 * run, p = terrain.facing(s, out - pre * 3.4 - .25); return [p.x, lerp(FALL.top - .02 - .10 * edge, WATER - .05, run) + pre * .06, p.z, a, v]; });
    const water = (front) => new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; varying vec3 vW; varying float vD; void main() { vUv = uv; vW = position; vec4 v = viewMatrix * vec4(position, 1.); vD = -v.z; gl_Position = projectionMatrix * v; }',
      fragmentShader: /* glsl */`uniform float uTime; uniform sampler2D uWaves; uniform vec3 uLight; varying vec2 vUv; varying vec3 vW; varying float vD;
        void main() { float run = max(0., vUv.y - .14) / .86, t = sqrt(run + .015), x = vUv.x * ${front ? '3.1' : '2.3'}; // time of fall, so the streaks stretch as they speed up
          float bend = texture2D(uWaves, vec2(x * .3, t * .5 - uTime * .22)).g * .10;
          float a = texture2D(uWaves, vec2(x * .55 + bend, t * .34 - uTime * .30)).r, b = texture2D(uWaves, vec2(x * 1.3 - bend, t * .62 - uTime * .54 + .3)).g, c = texture2D(uWaves, vec2(x * 3.4 + bend, t * .40 - uTime * .35)).r, e = texture2D(uWaves, vec2(x * 2.2, t * 2.1 - uTime * 1.83)).g;
          float rope = texture2D(uWaves, vec2(x * .8 + bend * .6, .37 + uTime * .013)).r, strands = a * .34 + b * .26 + c * .22 + rope * .30 + (e - .5) * .34 * run, torn = smoothstep(${front ? '.58, .80' : '.36, .74'}, strands + .06 * run), side = smoothstep(0., .10, vUv.x + (b - .5) * .10) * smoothstep(1., .90, vUv.x + (a - .5) * .10);
          float glass = ${front ? '0.' : 'smoothstep(.34, .0, run)'}, white = mix(.14 + .80 * torn, .12, glass), foot = smoothstep(.80, 1., run);
          vec3 col = mix(vec3(.07, .11, .08), vec3(.72, .79, .75), clamp(white * (.55 + .6 * strands) + foot * .3, 0., 1.)); float al = side * mix(${front ? 'torn * .70' : '.40 + .50 * torn'}, ${front ? 'torn * .3' : '.62'}, glass) * smoothstep(0., .05, vUv.y); al *= 1. - .55 * smoothstep(.93, 1., run) * (1. - a);
          gl_FragColor = vec4(col * uLight, clamp(al, 0., .94));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` });
    for (const [f, w, o] of [[0, 4.3, 2], [.32, 3.7, 3]]) { const q = new THREE.Mesh(sheet(f, w, 26), water(f > 0)); q.renderOrder = o; g.add(q); }
    // Where it lands: boiling foam that spreads, breaks up and is carried off down the stream.
    const foot = terrain.facing(0, .75), boil = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; vec3 p = position; float d = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
      fragmentShader: /* glsl */`uniform float uTime; uniform sampler2D uWaves; uniform vec3 uLight; varying vec2 vP; void main() { float d = length(vP * vec2(.86, 1.)), r = d * .32 - uTime * .11, a = atan(vP.y, vP.x);
          float n = texture2D(uWaves, vP * .31 - normalize(vP + .001) * uTime * .07).r, m = texture2D(uWaves, vP * .83 - normalize(vP + .001) * uTime * .16).g, k = texture2D(uWaves, vP * 2.3 + vec2(0., -uTime * .3)).r;
          float froth = smoothstep(.40, .66, n * .45 + m * .35 + k * .25 + .30 * smoothstep(2.4, .3, d) - .09), ring = .5 + .5 * sin(d * 5.5 - uTime * 5.); float al = froth * smoothstep(4.3, 1.2, d) * .86 + .10 * ring * smoothstep(4.3, 2., d);
          gl_FragColor = vec4(vec3(.66, .72, .67) * (.75 + .35 * k) * uLight, clamp(al, 0., .92));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); boil.position.set(foot.x, WATER + .018, foot.z); boil.renderOrder = 3; g.add(boil); this.foot = foot;
    // Spray: a drifting veil of mist, and bright drops hopping off the rocks.
    const n = 150, rnd = random(61), seed = new Float32Array(n * 4).map(() => rnd()), q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); q.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4)); this.scale = { value: 700 };
    this.mist = new THREE.Points(q, new THREE.ShaderMaterial({ uniforms: { ...u, uScale: this.scale, uFoot: { value: new THREE.Vector3(foot.x, WATER, foot.z) } }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */`attribute vec4 aSeed; uniform float uTime, uScale; uniform vec3 uFoot; varying float vA, vDrop; void main() { vDrop = step(.55, aSeed.w); float life = fract(uTime * mix(.10, .75, vDrop) * (.7 + .6 * aSeed.x) + aSeed.y), a = aSeed.z * 6.283 + aSeed.x * 40.; vec3 p; float size;
          if (vDrop > .5) { float v = 1.2 + 2.2 * aSeed.x, t = life * .95; vec2 o = vec2(cos(a), sin(a)); p = uFoot + vec3(o.x * (.7 + v * t * .55), .05 + (1.6 + 2.2 * aSeed.y) * t - 4.6 * t * t, o.y * (.5 + v * t * .55)); size = .035 + .05 * aSeed.x; vA = .75 * smoothstep(1., .8, life) * step(0., p.y - uFoot.y); }
          else { float r = .5 + 5.2 * life * (.4 + aSeed.x); p = uFoot + vec3(cos(a) * r + sin(uTime * .3 + a) * .3, .25 + 2.6 * life * (.4 + aSeed.w * 1.6), sin(a) * r * .8 + 1.4 * life); size = 1.5 + 3.4 * life; vA = .105 * smoothstep(0., .2, life) * smoothstep(1., .35, life); }
          vec4 v = viewMatrix * vec4(p, 1.); vA *= smoothstep(1., 4.5, -v.z) + vDrop * .2; gl_Position = projectionMatrix * v; gl_PointSize = min(size * uScale / -v.z, 620.); }`,
      fragmentShader: 'varying float vA, vDrop; uniform vec3 uLight; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(.82, .88, .84) * uLight, vA * (vDrop > .5 ? smoothstep(.5, .1, d) : exp(-d * d * 13.) * smoothstep(.5, .36, d))); }' })); this.mist.frustumCulled = false; this.mist.renderOrder = 5; g.add(this.mist);
  }
  update(dt, x, z, now, water) {
    const d = Math.hypot(x - this.foot.x, z - this.foot.z); this.group.visible = d < 78; this.mist.visible = d < 42; if (d > 78) return;
    this.uniforms.uLight.value.copy(now.sun).lerp(new THREE.Color(1, 1, 1), .55).multiplyScalar(.95 * (now.level ?? 1));
    if (d < 11 && (this.near -= dt) < 0) { this.near = .05; const a = Math.random() * TAU, r = Math.random() * 1.5; water.pond.poke(this.foot.x + Math.cos(a) * r, this.foot.z + Math.sin(a) * r * .6, .34, -.045, .22); } // the basin is never still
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
  tier(i) { this.swamp.tier(i); this.fall.mist.geometry.setDrawRange(0, [70, 110, 150][i]); }
  update(dt, focus, now) { this.fall.update(dt, focus.x, focus.z, now, this.water); this.swamp.update(focus.x, focus.z); this.cave.update(focus.x, focus.z, now); }
}
