// Everything that stands on the sand: race pylons, the oasis, scrub, and birds that mark the thermals.
import * as THREE from '/templates/lib/three.module.min.js';
import { limb, merge, tube, v3, canvasTexture } from './shapes.js?v=1';
import { WIND, random, smooth } from './terrain.js?v=1';
import { PYLON, WATER, gates, oasis, pond, target, thermals, launch } from './course.js?v=1';
import { ATMOSPHERE, SUNLIGHT } from './sky.js?v=1';

export function makeProps(scene, terrain, tuneMaterial, quality) {
  const rnd = random(77), H = terrain.height, solid = [];
  const put = o => { scene.add(o); o.traverse(c => { if (c.isMesh) c.layers.enable(2); }); solid.push(o); return o; };
  const dummy = new THREE.Object3D(), up = v3(0, 1, 0);

  // Inflatable race pylons, tethered, slightly slack in the wind.
  const pylonGeo = new THREE.CylinderGeometry(0.62, 2.1, PYLON, 28, 26, true); pylonGeo.translate(0, PYLON / 2, 0);
  { const cap = new THREE.SphereGeometry(0.62, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2); cap.translate(0, PYLON, 0); const p = pylonGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), pinch = 1 - 0.035 * Math.pow(Math.abs(Math.cos(y / PYLON * Math.PI * 8)), 8); p.setX(i, p.getX(i) * pinch); p.setZ(i, p.getZ(i) * pinch); } pylonGeo.computeVertexNormals(); pylonGeo.userData.cap = cap; }
  const stripes = canvasTexture(256, 1024, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f1ebde' : '#c42a1c'; c.fillRect(0, i * h / 8, w, h / 8 + 1); c.fillStyle = 'rgba(40,20,12,.35)'; c.fillRect(0, i * h / 8, w, 2); }
    for (let x = 0; x < 6; x++) { c.fillStyle = 'rgba(40,20,12,.16)'; c.fillRect(x * w / 6, 0, 2, h); } const g = c.createLinearGradient(0, h, 0, h * 0.86); g.addColorStop(0, 'rgba(170,110,60,.6)'); g.addColorStop(1, 'rgba(170,110,60,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const time = { value: 0 }, sway = s => { s.uniforms.uTime = time; s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    { float k = position.y / ${PYLON}.; float ph = instanceMatrix[3].x * .3; transformed.xz += k * k * vec2(${WIND.x.toFixed(3)}, ${WIND.z.toFixed(3)}) * (.7 + .28 * sin(uTime * 1.7 + ph) + .12 * sin(uTime * 4.1 + ph)); }`); };
  const pylonMat = tuneMaterial(new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.48, side: THREE.DoubleSide }), sway);
  const capMat = tuneMaterial(new THREE.MeshStandardMaterial({ color: '#c42a1c', roughness: 0.48 }), sway);
  const pylons = new THREE.InstancedMesh(pylonGeo, pylonMat, gates.length * 2), caps = new THREE.InstancedMesh(pylonGeo.userData.cap, capMat, gates.length * 2);
  gates.forEach((g, i) => g.posts.forEach((p, k) => { dummy.position.set(p.x, H(p.x, p.z) - 0.8, p.z); dummy.rotation.set(0, i, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); pylons.setMatrixAt(i * 2 + k, dummy.matrix); caps.setMatrixAt(i * 2 + k, dummy.matrix); }));
  const setGate = next => { const c = new THREE.Color(); gates.forEach((g, i) => { i < next ? c.setRGB(0.6, 0.56, 0.54) : i === next ? c.setRGB(1.25, 1.2, 1.15) : c.setRGB(1, 1, 1); for (let k = 0; k < 2; k++) { pylons.setColorAt(i * 2 + k, c); caps.setColorAt(i * 2 + k, c); } }); pylons.instanceColor.needsUpdate = caps.instanceColor.needsUpdate = true; };
  setGate(0); pylons.frustumCulled = caps.frustumCulled = false; put(pylons); put(caps);

  // Date palms
  function palm(seed) {
    const r = random(seed), h = 7.5 + r() * 4.5, lean = (r() - 0.5) * 2.2, pts = [0, 0.3, 0.65, 1].map(t => v3(lean * t * t, h * t, 0.4 * Math.sin(t * 3) * r())), parts = [];
    const trunk = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 44, 0.2, 10); { const p = trunk.attributes.position; const col = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const ring = Math.floor(i / 11), t = ring / 44, c = pts[0].clone().set(lean * t * t, 0, 0), k = (1.25 - 0.4 * t) * (ring % 2 ? 1.12 : 0.93); p.setX(i, c.x + (p.getX(i) - c.x) * k); const s = ring % 2 ? 0.27 : 0.16; col.set([s * 1.05, s * 0.8, s * 0.55], i * 3); } trunk.setAttribute('color', new THREE.BufferAttribute(col, 3)); trunk.computeVertexNormals(); }
    parts.push([trunk]); const top = pts[3];
    const count = quality.high ? 34 : 24;
    for (let f = 0; f < count; f++) {
      const a = f * 2.39996, age = f / count, len = 3.1 + r() * 0.8, el = 1.25 - age * 1.75, P = [], C = [], base = new THREE.Color().setHSL(0.21 - age * 0.06, 0.42 - age * 0.05, 0.2 + r() * 0.07); if (age > 0.9) base.set('#8a6a3c');
      const at = t => { const d = len * t, drop = d * d * (0.09 + age * 0.05); return v3(Math.cos(a) * d * Math.cos(el) * (1 - t * 0.12), Math.sin(el) * d - drop, Math.sin(a) * d * Math.cos(el) * (1 - t * 0.12)).add(top); };
      const side = v3(-Math.sin(a), 0, Math.cos(a)), n = quality.high ? 20 : 13;
      for (let k = 1; k < n; k++) { const t = k / n, p = at(t), q = at(Math.min(1, t + 0.045)), dir = at(Math.min(1, t + 0.12)).sub(p).normalize(), l = 0.72 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.14)) + 0.08;
        for (const m of [1, -1]) { const e = p.clone().addScaledVector(side, m * l * 0.8).addScaledVector(dir, l * 0.62); e.y -= l * (0.1 + 0.28 * r()) - 0.1; P.push(p.x, p.y, p.z, q.x, q.y, q.z, e.x, e.y, e.z); const b = 0.8 + r() * 0.4; for (let z = 0; z < 3; z++) C.push(base.r * b, base.g * b, base.b * b); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); { const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) if (nn.getY(i) < 0) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i)); } parts.push([g]);
      parts.push([tube([0, 0.35, 0.7, 1].map(at), 0.022, 4, 6), '#7f8a48']);
    }
    for (let k = 0; k < 4; k++) { const a = k * 1.7 + r(), b = new THREE.SphereGeometry(0.2, 8, 6); b.scale(1, 1.7, 1); b.translate(top.x + Math.cos(a) * 0.45, top.y - 0.55, top.z + Math.sin(a) * 0.45); parts.push([b, '#8c4a1c']); }
    return merge(parts);
  }
  const leaf = tuneMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide }));
  const kinds = [palm(1), palm(5), palm(9)], spots = [];
  for (let tries = 0; spots.length < 46 && tries < 900; tries++) {
    const a = rnd() * 6.283, d = pond.r * 1.12 + Math.pow(rnd(), 1.8) * 46, x = pond.x + Math.cos(a) * d, z = pond.z + Math.sin(a) * d;
    if (H(x, z) < WATER + 0.35 || Math.hypot(x - target.x, z - target.z) < 48 || spots.some(s => Math.hypot(s.x - x, s.z - z) < 3.4)) continue; spots.push({ x, z });
  }
  // Keep the glide path clear of trunks.
  const clear = spots.filter(s => { const dx = s.x - target.x, dz = s.z - target.z, along = dx * oasis.dir.x + dz * oasis.dir.z, off = Math.abs(-dx * oasis.dir.z + dz * oasis.dir.x); return !(off < 16 && along < 60); });
  kinds.forEach((g, k) => { const list = clear.filter((_, i) => i % 3 === k), m = new THREE.InstancedMesh(g, leaf, list.length); list.forEach((s, i) => { dummy.position.set(s.x, H(s.x, s.z) - 0.15, s.z); dummy.rotation.set(0, rnd() * 6.28, 0); dummy.scale.setScalar(0.85 + rnd() * 0.35); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); }); m.computeBoundingSphere(); put(m); });

  // Water: sky mirrored in small wind ripples, clear at the edge.
  const water = new THREE.Mesh(new THREE.CircleGeometry(pond.r * 1.7, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, uniforms: { uTime: time, uH: { value: null }, uSunE: { value: SUNLIGHT } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vW; uniform float uTime; uniform vec3 uSunE; ${ATMOSPHERE}
      void main(){ vec3 V = normalize(cameraPosition - vW); vec2 p = vW.xz; float t = uTime;
        vec2 s = vec2(0.); float a = .035, k = .9; vec2 d = vec2(.96, .26); for (int i = 0; i < 6; i++) { s += d * cos(dot(p, d) * k + t * sqrt(k) * 2.1 + float(i)) * a; d = mat2(.62, .78, -.78, .62) * d; k *= 1.75; a *= .74; }
        s *= smoothstep(260., 20., distance(cameraPosition, vW)) * .8 + .2;
        vec3 n = normalize(vec3(-s.x, 1., -s.y)), r = reflect(-V, n); r.y = abs(r.y);
        float f = .03 + .97 * pow(1. - max(dot(n, V), 0.), 5.), deep = smoothstep(${(pond.r * 1.2).toFixed(1)}, ${(pond.r * 0.55).toFixed(1)}, length(p - vec2(${pond.x.toFixed(2)}, ${pond.z.toFixed(2)})));
        // Palms along the bank darken the reflection near the horizon.
        vec3 refl = mix(skyColor(r), vec3(.10, .11, .05), smoothstep(.22, .06, r.y) * .55);
        vec3 c = mix(mix(vec3(.24, .23, .13), vec3(.025, .10, .105), deep), refl, f) + uSunE * 5. * pow(max(dot(r, SUN), 0.), 420.);
        gl_FragColor = vec4(applyHaze(c, vW, cameraPosition), mix(.55, .96, max(deep, f)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  water.position.set(pond.x, WATER, pond.z); scene.add(water);

  // Two black goat-hair tents beside the landing ground
  function tent() {
    const parts = [], W = 7.5, D = 4.2, n = 18, P = [], I = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= 10; j++) { const u = i / n * 2 - 1, v = j / 5 - 1, poles = Math.pow(Math.abs(Math.cos(u * Math.PI * 1.5)), 1.5), y = 2.35 * (1 - Math.pow(Math.abs(v), 1.15) * 0.62) - 0.28 * (1 - poles) - 0.35 * u * u; P.push(u * W / 2 * (1 + 0.06 * v * v), y, v * D / 2 * (1 - 0.05 * (1 - poles))); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 10; j++) { const a = i * 11 + j; I.push(a, a + 1, a + 11, a + 1, a + 12, a + 11); }
    const cloth = new THREE.BufferGeometry(); cloth.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); cloth.setIndex(I); cloth.computeVertexNormals();
    { const c = new Float32Array(P.length); for (let i = 0; i < P.length / 3; i++) { const z = Math.abs(P[i * 3 + 2]), b = z > 1.5 && z < 1.72 ? 0.42 : 0.045; c.set([b, b * 0.88, b * 0.74], i * 3); } cloth.setAttribute('color', new THREE.BufferAttribute(c, 3)); } parts.push([cloth]);
    const back = new THREE.PlaneGeometry(W, 1.1); back.translate(0, 0.5, -D / 2); parts.push([back, '#2a211b']); const rug = new THREE.BoxGeometry(W * 0.8, 0.06, D * 0.6); rug.translate(0, 0.08, 0.2); parts.push([rug, '#7a2318']);
    for (let i = 0; i < 4; i++) for (const s of [-1, 0, 1]) { const x = (i / 1.5 - 1) * W / 2 * 0.98; parts.push([tube([v3(x, 0, s * D / 2), v3(x, s ? 1 : 2.3, s * D / 2)], 0.035, 6), '#6b4a2c']); if (s) parts.push([tube([v3(x, 0.95, s * D / 2), v3(x * 1.05, 0, s * D / 2 * 1.9)], 0.012, 4), '#a58f6b']); }
    for (const [x, c] of [[-1.6, '#b34a26'], [0.2, '#d9b36a'], [1.7, '#5e2a22']]) { const q = limb(v3(x - 0.45, 0.25, -0.8), v3(x + 0.45, 0.25, -0.8), 0.18, 0.18, 10); parts.push([q, c]); } return merge(parts);
  }
  const tentGeo = tent(), side = { x: -oasis.dir.z, z: oasis.dir.x };
  for (const [a, b, r] of [[28, 44, 0.3], [42, 40, -0.25]]) { const m = new THREE.Mesh(tentGeo, leaf), x = target.x + oasis.dir.x * a + side.x * b * -1, z = target.z + oasis.dir.z * a + side.z * b * -1; m.position.set(x, H(x, z), z); m.rotation.y = Math.atan2(side.x, side.z) + r; put(m); }

  // Windsock at the landing ground
  const sock = new THREE.Group(); { const x = target.x + side.x * 32, z = target.z + side.z * 32; sock.position.set(x, H(x, z), z);
    const pole = new THREE.Mesh(merge([[tube([v3(0, 0, 0), v3(0, 7, 0)], 0.05, 8), '#d8d4ca']]), leaf), cone = []; for (let i = 0; i < 5; i++) { const g = new THREE.CylinderGeometry(0.42 - i * 0.055, 0.42 - (i + 1) * 0.055, 0.62, 16, 1, true); g.rotateZ(Math.PI / 2); g.translate(0.31 + i * 0.62, 0, 0); cone.push([g, i % 2 ? '#f1ebde' : '#c42a1c']); }
    const c = new THREE.Mesh(merge(cone), leaf); c.position.y = 6.8; c.rotation.y = -Math.atan2(WIND.z, WIND.x); sock.add(pole, c); sock.cone = c; put(sock); }

  // Dry grass and saltbush in the hollows, where the water table lets them live
  function tussock(seed, tall) { const r = random(seed), P = [], C = [], n = quality.high ? 64 : 36; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.pow(r(), 0.7) * 0.35, l = tall * (0.5 + r() * 0.6), lean = 0.25 + r() * 0.75, x = Math.cos(a) * d, z = Math.sin(a) * d, w = 0.018 + r() * 0.015, ex = x + Math.cos(a) * l * lean, ez = z + Math.sin(a) * l * lean, ey = l * Math.sqrt(Math.max(0.1, 1 - lean * lean * 0.8)); const mx = (x + ex) / 2 - Math.cos(a) * 0.06, mz = (z + ez) / 2 - Math.sin(a) * 0.06, my = ey * 0.62, sx = -Math.sin(a) * w, sz = Math.cos(a) * w;
      P.push(x - sx, 0, z - sz, x + sx, 0, z + sz, mx, my, mz, mx - sx, my, mz - sz, mx + sx, my, mz + sz, ex, ey, ez); const g = r(), c = [0.30 + g * 0.16, 0.27 + g * 0.1, 0.12 + g * 0.04]; for (let k = 0; k < 6; k++) { const s = k < 2 ? 0.5 : 1; C.push(c[0] * s, c[1] * s, c[2] * s); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); const N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) { N[i] = 0.9; N[i - 1] = P[i - 1] * 0.6; N[i + 1] = P[i + 1] * 0.6; } g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g; }
  const route = [launch, ...gates, oasis], plants = [[], []], sl = {};
  for (let i = 0; i < (quality.high ? 9000 : 6000) && plants[0].length + plants[1].length < (quality.high ? 1500 : 800); i++) {
    const k = Math.floor(rnd() * (route.length - 1)), t = rnd(), a = route[k], b = route[k + 1], x = a.x + (b.x - a.x) * t + (rnd() - 0.5) * 300, z = a.z + (b.z - a.z) * t + (rnd() - 0.5) * 300, h = H(x, z);
    const low = h - (H(x + 45, z) + H(x - 45, z) + H(x, z + 45) + H(x, z - 45)) / 4; terrain.slope(x, z, 3, sl); if (low > -2.5 || Math.hypot(sl.x, sl.z) > 0.24 || h < WATER + 0.3 || Math.hypot(x - target.x, z - target.z) < 34) continue;
    const c = 1 + Math.floor(rnd() * 5); for (let q = 0; q < c; q++) { const px = x + (rnd() - 0.5) * 9, pz = z + (rnd() - 0.5) * 9; plants[rnd() < 0.7 ? 0 : 1].push({ x: px, z: pz, s: 0.7 + rnd() * 1.3 }); }
  }
  for (let i = 0; i < 260; i++) { const a = rnd() * 6.283, d = pond.r * (0.92 + rnd() * 0.45), x = pond.x + Math.cos(a) * d, z = pond.z + Math.sin(a) * d, h = H(x, z); if (h > WATER - 0.1 && h < WATER + 0.9) plants[1].push({ x, z, s: 1.1 + rnd() * 1.1 }); }
  [tussock(3, 0.75), tussock(8, 1.2)].forEach((g, k) => { const m = new THREE.InstancedMesh(g, leaf, plants[k].length); plants[k].forEach((s, i) => { dummy.position.set(s.x, H(s.x, s.z) - 0.04, s.z); dummy.rotation.set(0, rnd() * 6.28, 0); dummy.scale.setScalar(s.s); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); }); m.frustumCulled = false; put(m); });

  // Vultures circle where the air is going up.
  const birdGeo = new THREE.BufferGeometry(); birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([0.7, 0, 0, -0.55, 0.02, 0.12, -0.55, 0.02, -0.12, 0.3, 0, 0, -0.25, 0, 0, 0.12, 0.12, 0.75, 0.12, 0.12, 0.75, -0.25, 0, 0, -0.32, 0.14, 0.75, 0.12, 0.12, 0.75, -0.32, 0.14, 0.75, -0.12, 0.3, 1.45, 0.3, 0, 0, 0.12, 0.12, -0.75, -0.25, 0, 0, 0.12, 0.12, -0.75, -0.32, 0.14, -0.75, -0.25, 0, 0, 0.12, 0.12, -0.75, -0.12, 0.3, -1.45, -0.32, 0.14, -0.75], 3)); birdGeo.computeVertexNormals();
  const flock = thermals.flatMap(t => Array.from({ length: 5 }, (_, i) => ({ t, r: 14 + rnd() * 24, h: 42 + i * 13 + rnd() * 10, p: rnd() * 6.28, w: 0.32 + rnd() * 0.16 }))), birds = new THREE.InstancedMesh(birdGeo, tuneMaterial(new THREE.MeshStandardMaterial({ color: '#2b221c', roughness: 0.9, side: THREE.DoubleSide })), flock.length); birds.frustumCulled = false; scene.add(birds);

  return {
    solid, setGate, time,
    update(t) {
      time.value = t; sock.cone.rotation.z = -0.22 + Math.sin(t * 1.9) * 0.07; sock.cone.rotation.y = -Math.atan2(WIND.z, WIND.x) + Math.sin(t * 0.7) * 0.16;
      flock.forEach((b, i) => { const a = b.p + t * b.w, h = b.h + Math.sin(t * 0.2 + b.p) * 4, lean = h * 0.12; dummy.position.set(b.t.x + WIND.x * lean + Math.cos(a) * b.r, b.t.y + h, b.t.z + WIND.z * lean + Math.sin(a) * b.r); dummy.rotation.set(0.42, -(a + Math.PI / 2), 0.04, 'YXZ'); dummy.scale.set(1, 1 + 0.5 * Math.max(0, Math.sin(t * 5 + b.p * 9)) * smooth(0.7, 1, Math.sin(t * 0.35 + b.p * 3)), 1); dummy.updateMatrix(); birds.setMatrixAt(i, dummy.matrix); }); birds.instanceMatrix.needsUpdate = true;
    },
  };
}
