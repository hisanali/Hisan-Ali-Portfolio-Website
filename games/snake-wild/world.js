import * as THREE from 'three';
import { SUN, Trail, WORLD, canopyTexture, jungle, shared } from './shading.js';
import { Terrain, WATER, buildGround, buildRing, buildRoots, poolDistance, streamX } from './terrain.js';
import { Water } from './water.js';
import { Pool } from './pool.js';
import { Places } from './places.js';
import { Flora, loadAssets } from './flora.js';
import { Weather } from './weather.js';
import { Crocodile } from './crocodile.js';
import { Python } from './python.js';
import { TAU, clamp, damp, fbm, lerp, noise, random, smooth } from './util.js';

export const TIERS = [
  { name: 'low', dpr: .8, shadow: 1024, grass: .34, plants: .55, reach: .72, rings: 190, motes: 60 },
  { name: 'medium', dpr: 1.15, shadow: 1536, grass: .62, plants: .8, reach: .86, rings: 240, motes: 140 },
  { name: 'high', dpr: 1.7, shadow: 2048, grass: 1, plants: 1, reach: 1, rings: 300, motes: 240 }
];

function environment(renderer) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), rnd = random(8); c.width = 512; c.height = 256;
  const f = g.createLinearGradient(0, 0, 0, 256); f.addColorStop(0, '#8fae86'); f.addColorStop(.35, '#4e6b45'); f.addColorStop(.52, '#26361f'); f.addColorStop(1, '#17130b'); g.fillStyle = f; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 420; i++) { const y = Math.pow(rnd(), 1.2) * 130, r = rnd.range(3, 15); g.fillStyle = rnd() < .36 ? `rgba(240,250,220,${rnd.range(.3, .95)})` : `rgba(18,38,12,${rnd.range(.3, .7)})`; g.beginPath(); g.ellipse(rnd() * 512, y, r, r * .6, rnd() * 3, 0, TAU); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.PMREMGenerator(renderer), out = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); return out;
}

class Butterflies {
  constructor(scene, count = 12) {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128;
    const wing = (path, a) => { g.beginPath(); path(); g.closePath(); g.fillStyle = '#0b0c12'; g.fill(); g.save(); g.clip(); const f = g.createRadialGradient(10, 62, 4, 30, 62, a); f.addColorStop(0, '#0d3f9e'); f.addColorStop(.45, '#1f7df2'); f.addColorStop(.72, '#46b4ff'); f.addColorStop(.86, '#0c1c44'); f.addColorStop(1, '#08090d'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(6,14,40,.5)'; g.lineWidth = 1.4; for (let i = -4; i < 6; i++) { g.beginPath(); g.moveTo(4, 62); g.lineTo(124, 62 + i * 20); g.stroke(); } g.restore(); };
    wing(() => { g.moveTo(2, 62); g.bezierCurveTo(30, 6, 96, -4, 122, 12); g.bezierCurveTo(124, 40, 84, 66, 2, 68); }, 108); wing(() => { g.moveTo(2, 62); g.bezierCurveTo(60, 60, 104, 66, 96, 98); g.bezierCurveTo(74, 128, 26, 118, 2, 70); }, 88);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.BufferGeometry(), v = [], u = [], ix = [];
    for (const e of [-1, 1]) { const at = v.length / 3; v.push(0, 0, .5, e, 0, .5, 0, 0, -.5, e, 0, -.5); u.push(0, 1, 1, 1, 0, 0, 1, 0); ix.push(at, at + 2, at + 1, at + 1, at + 2, at + 3); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); geo.setIndex(ix); geo.computeVertexNormals();
    const phase = new Float32Array(count); geo.setAttribute('aFlap', new THREE.InstancedBufferAttribute(phase, 1).setUsage(THREE.DynamicDrawUsage)); this.phase = phase;
    const mat = jungle(new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, alphaTest: .5, roughness: .3, emissive: 0x0a2a66, emissiveMap: map, emissiveIntensity: .9 }), { tag: 'butterfly', vertexHead: 'attribute float aFlap;', vertex: 'transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);' });
    this.mesh = new THREE.InstancedMesh(geo, mat, count); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.customDepthMaterial = mat.userData.depth; scene.add(this.mesh);
    const rnd = random(6); this.list = Array.from({ length: count }, () => ({ a: rnd() * TAU, x: rnd.range(-22, 22), z: rnd.range(-14, 14), y: rnd.range(1, 2.6), t: rnd() * 50, flap: 0 }));
  }
  // Anything sudden sends the near ones off in a burst, each its own way.
  startle(x, z, r) { this.list.forEach((b, i) => { const d = Math.hypot(b.x - x, b.z - z); if (d < r && !(b.rush > .5)) { b.rush = 1.1 + (i % 5) * .16; b.a = Math.atan2(b.z - z, b.x - x) + (Math.random() - .5) * 1.5; } }); }
  update(dt, focus, terrain) {
    const m = new THREE.Object3D(), out = 1 - smooth(.1, .7, this.rest || 0); m.rotation.order = 'YXZ'; // they shelter from rain and roost at dusk
    this.list.forEach((b, i) => {
      b.t += dt; b.rush = Math.max(0, (b.rush || 0) - dt); const dash = smooth(0, .7, b.rush), glide = smooth(.2, .7, noise(b.t * .6, i)) * (1 - dash); b.flap += dt * lerp(lerp(19, 3, glide), 34, dash); this.phase[i] = lerp(Math.sin(b.flap) * 1.15 + .3, .32, glide * .8);
      b.a += noise(b.t * .55, i * 7) * dt * 3.4; const far = Math.hypot(b.x - focus.x, b.z - focus.z); if (far > 15) b.a += Math.sin(Math.atan2(focus.z - b.z, focus.x - b.x) - b.a) * dt * 2.4; if (far > 36) { b.x = focus.x + Math.cos(i * 2.4) * 24; b.z = focus.z + Math.sin(i * 2.4) * 24; }
      const pace = dt * lerp(2.1, 5.6, dash); b.x += Math.cos(b.a) * pace; b.z += Math.sin(b.a) * pace; const y = dash * 1.1 + Math.max(terrain.groundHeight(b.x, b.z), WATER) + 1.5 + noise(b.t * .4, i * 3) * 1.2 + Math.sin(b.flap) * .05;
      b.y = damp(b.y, y, 3, dt); m.position.set(b.x, b.y, b.z); m.rotation.set(-.2, Math.PI / 2 - b.a, 0); m.scale.setScalar(Math.max(.0001, (.28 + (i % 4) * .04) * out)); m.updateMatrix(); this.mesh.setMatrixAt(i, m.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.geometry.attributes.aFlap.needsUpdate = true;
  }
}

// Leaves let go of the canopy, rock down through the light, and settle; on the stream they ride the current.
class Drift {
  constructor(scene, { material, shapes }) {
    this.sets = [0, 3].map((k) => { const m = new THREE.InstancedMesh(shapes[k], jungle(new THREE.MeshLambertMaterial({ map: material.map, side: THREE.DoubleSide, alphaTest: .4 }), { tag: 'drift', color: 'diffuseColor.rgb *= vec3(1.2, 1.2, .95);' }), 11); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; scene.add(m); return m; });
    this.list = Array.from({ length: 22 }, (_, i) => ({ state: 'wait', t: i * .8, i })); this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ';
  }
  update(dt, focus, terrain, water) {
    const o = this.o; for (const l of this.list) {
      l.t -= dt; let grow = 1;
      if (l.state === 'wait') { if (l.t <= 0) { const a = Math.random() * TAU, d = 2 + Math.sqrt(Math.random()) * 13; l.x = focus.x + Math.cos(a) * d; l.z = focus.z + Math.sin(a) * d; l.y = 7 + Math.random() * 3; l.a = Math.random() * TAU; l.p = Math.random() * TAU; l.size = .26 + Math.random() * .24; l.rate = 2.1 + Math.random() * .9; l.state = 'fall'; l.born = 0; } grow = 0; }
      else if (l.state === 'fall') {
        l.p += dt * l.rate; l.born += dt; grow = smooth(0, .5, l.born); const c = Math.cos(l.p); l.x += (Math.cos(l.a) * c * 1.25 + .28) * dt; l.z += (Math.sin(l.a) * c * 1.25 + .19) * dt; l.y -= (.55 + .75 * c * c) * dt; l.a += dt * .35; l.tip = Math.sin(l.p) * .75;
        const g = terrain.height(l.x, l.z), wet = g < WATER - .03, floor = Math.max(g, WATER) + .03; if (l.y <= floor) { l.y = floor; l.state = wet ? 'float' : 'rest'; l.t = 14 + Math.random() * 12; if (wet) water.ripple(l.x, l.z, .22); }
      } else {
        l.tip = damp(l.tip, 0, 5, dt); grow = smooth(0, 1.5, l.t);
        if (l.state === 'float' && poolDistance(l.x, l.z) < 1) { l.a += dt * .05; l.y = WATER + .02; } else if (l.state === 'float') { const off = l.x - streamX(l.z); l.z += .42 * dt; l.x = streamX(l.z) + off * (1 - dt * .05) + Math.sin(l.p += dt) * .03 * dt; l.a += dt * .22; l.y = WATER + .025 + Math.sin(l.p * 1.7) * .008; if (terrain.height(l.x, l.z) > WATER) l.state = 'rest'; }
        if (l.t <= 0) { l.state = 'wait'; l.t = Math.random() * 5; }
      }
      if (grow) { o.position.set(l.x, l.y, l.z); o.rotation.set(l.tip || 0, -l.a, (l.tip || 0) * .4); } o.scale.setScalar(Math.max(.0001, grow * (l.size || 0))); o.updateMatrix(); this.sets[l.i % 2].setMatrixAt(l.i >> 1, o.matrix);
    }
    for (const m of this.sets) m.instanceMatrix.needsUpdate = true;
  }
}

// A break of sun over the nearest hiding place, shown only while a hawk is about.
class Beacon {
  constructor(scene) {
    const g = new THREE.CylinderGeometry(.92, 1, 1, 40, 1, true); g.translate(0, .5, 0); this.uniforms = { uShow: { value: 0 }, uTime: shared.uTime };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }' }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.visible = false; this.show = 0; scene.add(this.mesh);
  }
  update(dt, at, terrain) { // at: { x, z, r, level } or null
    const u = shared.uCover.value; if (at) { this.mesh.position.set(at.x, terrain.groundHeight(at.x, at.z) - .1, at.z); this.mesh.scale.set(at.r, 11, at.r); u.x = at.x; u.y = at.z; u.z = at.r; }
    this.show = damp(this.show, at ? at.level : 0, 5, dt); if (this.show < .01) this.show = 0; u.w = this.show; this.uniforms.uShow.value = this.show * (.8 + .2 * Math.sin(shared.uTime.value * 4.2)); this.mesh.visible = this.show > 0;
  }
}

function air(scene) {
  const n = 240, rnd = random(14), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = rnd() * 26; p[i * 3 + 1] = rnd.range(.2, 7); p[i * 3 + 2] = rnd() * 26; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const u = { uTime: shared.uTime, uGobo: shared.uGobo, uSun: shared.uSun, uAt: { value: new THREE.Vector3() }, uScale: { value: 1 }, uShow: { value: 1 }, uTint: { value: new THREE.Color(1, .95, .7) } };
  const motes = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,
    fragmentShader: 'varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }' }));
  motes.frustumCulled = false; scene.add(motes);
  const sg = new THREE.PlaneGeometry(1, 1), shafts = new THREE.InstancedMesh(sg, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,
    fragmentShader: 'uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }' }), 40);
  const m = new THREE.Matrix4(); for (let i = 0; i < 40; i++) { m.makeScale(rnd.range(.8, 2.8), 1, 1); m.setPosition(rnd.range(-50, 50), 0, rnd.range(-50, 50)); shafts.setMatrixAt(i, m); } shafts.frustumCulled = false; shafts.renderOrder = 4; scene.add(shafts);
  return { motes, shafts, at: u.uAt.value, scale: u.uScale, show: u.uShow, tint: u.uTint.value };
}

export class World {
  constructor(canvas, tier) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.22; this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x4a6446); this.scene.fog = new THREE.FogExp2(0x4a6446, .02);
    this.camera = new THREE.PerspectiveCamera(46, 1, .3, 170); this.focus = new THREE.Vector3(); this.tier = tier; this.quality = TIERS[tier]; this.time = 0;
  }
  async load(base, onProgress) {
    const { scene, renderer } = this; shared.uGobo.value = canopyTexture();
    let waiting = true; const spare = () => { if (waiting && !Crocodile.warm(this.tier > 1, 12)) setTimeout(spare, 4); }; setTimeout(spare); // the wait for files is put to use
    try { this.assets = await loadAssets(base, onProgress); } finally { waiting = false; } const { tex } = this.assets;
    scene.environment = environment(renderer); scene.environmentIntensity = .62;
    this.sun = new THREE.DirectionalLight(0xffe7b4, 5.4); this.sun.castShadow = true; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .035; scene.add(this.sun, this.sun.target);
    const sky = new THREE.HemisphereLight(0xb9d6b4, 0x4a4426, 2.3); scene.add(sky); this.weather = new Weather(scene, this.sun, sky);
    this.terrain = new Terrain(); this.trail = new Trail();
    const ground = buildGround(this.terrain, tex); scene.add(ground, buildRoots(this.terrain, tex)); this.ring = buildRing(this.terrain, tex); scene.add(this.ring);
    this.places = new Places(scene, this.terrain, this.assets); this.flora = new Flora(scene, this.terrain, this.assets, this.places.cave.parts); this.water = new Water(scene); this.places.fill(this.water); this.pool = new Pool(scene, this.terrain, this.assets, this.water);
    this.python = new Python(scene, this.terrain, this.trail); this.butterflies = new Butterflies(scene); this.air = air(scene); this.drift = new Drift(scene, this.flora.litter); this.beacon = new Beacon(scene); this.shelter = null;
    this.setTier(this.tier, true);
  }
  warm(ms) { return Crocodile.warm(this.tier > 1, ms); }
  setTier(i, force) {
    i = clamp(i, 0, 2); if (i === this.tier && !force) return; this.tier = this.scene.userData.tier = i; const q = this.quality = TIERS[i]; if (this.flora) this.flora.x = 1e9;
    this.sun.shadow.mapSize.set(q.shadow, q.shadow); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.python.build(q.rings); this.weather.tier(i); this.pool.tier(i); this.places.tier(i); this.air.motes.geometry.setDrawRange(0, q.motes); this.flora.x = 1e9; this.resize();
  }
  resize(w = this.w, h = this.h) {
    if (!w || !h) return; this.w = w; this.h = h; this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality.dpr)); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.air.scale.value = this.renderer.domElement.height * .05; this.water.scale.value = this.renderer.domElement.height * 1.2; this.places.fall.scale.value = this.renderer.domElement.height * 1.2; this.weather.scale.value = this.renderer.domElement.height * .05; this.weather.uniforms.uPixel.value = 1.1 / this.renderer.domElement.height;
  }
  // The sun's shadow volume follows the action and snaps to texels so shadows never crawl.
  light(x, z, span) {
    const s = this.sun, c = s.shadow.camera; if (c.right !== span) { c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = 90; c.updateProjectionMatrix(); }
    const k = span * 2 / this.quality.shadow, dir = SUN, right = new THREE.Vector3(0, 0, 1).cross(dir).normalize(), up = dir.clone().cross(right), p = new THREE.Vector3(x, 0, z), a = Math.round(p.dot(right) / k) * k, b = Math.round(p.dot(up) / k) * k;
    s.target.position.copy(right).multiplyScalar(a).addScaledVector(up, b); s.position.copy(s.target.position).addScaledVector(dir, 48); s.shadow.camera.up.copy(up);
  }
  update(dt, focus, span) {
    this.time += dt; shared.uTime.value = this.time; this.focus.copy(focus); const w = this.weather, n = w.now; w.update(dt, focus, !this.center); this.air.show.value = n.shafts; this.air.tint.setRGB(.98, .93, .65).lerp(n.sun, .45); this.butterflies.rest = Math.max(n.rain, n.dusk); this.trail.update(dt); this.water.update(dt, this.python, this.terrain, this.guest); this.butterflies.update(dt, focus, this.terrain); this.drift.update(dt, focus, this.terrain, this.water); this.beacon.update(dt, this.shelter, this.terrain); this.pool.update(dt, this.python, this.camera); this.places.update(dt, focus, n); this.air.at.copy(focus); this.light(focus.x, focus.z, span); this.camera.updateMatrixWorld(); this.flora.update(focus.x, focus.z, this.quality, this.camera);
  }
  render() {
    this.camera.updateMatrixWorld(); shared.uFocus.value.copy(this.sight || this.focus).applyMatrix4(this.camera.matrixWorldInverse); this.renderer.render(this.scene, this.camera);
  }
}
