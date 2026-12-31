// The city, the yard, trees and moving traffic.
import * as THREE from 'three';
import {U, cityMaterial, plainMaterial} from './light.js';

const unpack = async (url) => {
  const {gzip} = await (await fetch(url)).json(); const bytes = Uint8Array.from(atob(gzip), (c) => c.charCodeAt(0)); const b = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(b).getUint32(0, true); let o = 4; const take = (T, k) => { const a = new T(b.slice(o, o + k * T.BYTES_PER_ELEMENT)); o += k * T.BYTES_PER_ELEMENT; return a; };
  const P = take(Int16Array, n * 12); const Q = take(Int16Array, n * 8); const K = take(Uint8Array, n); const C = take(Uint8Array, n * 3); const S = take(Uint8Array, n); const N = take(Int8Array, n * 3);
  const p = new Float32Array(n * 12); const u = new Float32Array(n * 8); const k = new Float32Array(n * 8); const c = new Float32Array(n * 12); const m = new Int8Array(n * 16); const I = new Uint32Array(n * 6);
  for (let i = 0; i < P.length; i += 1) p[i] = P[i] / 75; for (let i = 0; i < Q.length; i += 1) u[i] = Q[i] / 100;
  for (let i = 0; i < n; i += 1) { for (let j = 0; j < 4; j += 1) { const v = i * 4 + j; k[v * 2] = K[i]; k[v * 2 + 1] = S[i]; for (let e = 0; e < 3; e += 1) { c[v * 3 + e] = (C[i * 3 + e] / 255) ** 2; m[v * 4 + e] = N[i * 3 + e]; } } I.set([0, 1, 2, 0, 2, 3].map((x) => x + i * 4), i * 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('aKind', new THREE.BufferAttribute(k, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('normal', new THREE.BufferAttribute(m, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1));
  return g;
};
const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export const makeCity = async (scene, base, small) => {
  const [a, b, trees] = await Promise.all([unpack(`${base}city.json`), unpack(`${base}yard.json`), fetch(`${base}trees.json`).then((r) => r.json())]);
  { const p = b.attributes.position; for (let i = 0; i < p.count; i += 4) { let x = 0; let z = 0; let y = 0; for (let j = 0; j < 4; j += 1) { x += p.getX(i + j) / 4; z += p.getZ(i + j) / 4; y = Math.max(y, p.getY(i + j)); } if (y > 25 || (y > 3.6 && x > 8 && x < 28 && z > 8 && z < 20.5)) for (let j = 0; j < 4; j += 1) p.setXYZ(i + j, 0, 0, 0); } } // the pump's arm would stand in front of the camera
  const mat = cityMaterial(); const city = new THREE.Mesh(a, mat); const yard = new THREE.Mesh(b, mat); mat.side = THREE.DoubleSide; [city, yard].forEach((m) => { m.frustumCulled = false; scene.add(m); });

  /* one sun shadow for everything on the ground */
  const size = small ? 2048 : 4096; const rt = new THREE.WebGLRenderTarget(size, size, {depthTexture: new THREE.DepthTexture(size, size, THREE.UnsignedIntType), colorSpace: THREE.NoColorSpace});
  rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.NearestFilter; const cam = new THREE.OrthographicCamera(-190, 190, 190, -190, 1, 900); const depth = new THREE.MeshBasicMaterial({colorWrite: false, side: THREE.DoubleSide}); const world = new THREE.Scene(); const c2 = new THREE.Mesh(a, depth); const y2 = new THREE.Mesh(b, depth);
  const tower = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), depth); const mast = new THREE.Mesh(tower.geometry, depth); const jib = new THREE.Mesh(tower.geometry, depth); [c2, y2, tower, mast, jib].forEach((m) => { m.frustumCulled = false; world.add(m); });
  U.uShade.value = rt.depthTexture;
  const shade = (renderer, top, w, d) => {
    tower.scale.set(w, top, d); tower.position.set(0, top / 2, 0); mast.scale.set(1.2, top + 18, 1.2); mast.position.set(-20, (top + 18) / 2, 0); jib.scale.set(54, 1, 1); jib.position.set(-7, top + 18, 0);
    const s = U.uSunDir.value; cam.position.set(-20, 0, -20).addScaledVector(s, 450); cam.lookAt(-20, 0, -20); cam.updateMatrixWorld(); U.uShadeM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(world, cam); renderer.setRenderTarget(null);
  };

  /* trees: a trunk and leaf sprays, normals pointing outward so the crown shades as one round thing */
  const R = rng(9); const leaf = document.createElement('canvas'); leaf.width = leaf.height = 128; { const x = leaf.getContext('2d'); for (let i = 0; i < 150; i += 1) { const r = Math.sqrt(R()) * 52; const t = R() * 6.28; x.save(); x.translate(64 + Math.cos(t) * r, 64 + Math.sin(t) * r); x.rotate(R() * 6.28); const g = 120 + R() * 110; x.fillStyle = `rgb(${g * 0.62},${g},${g * 0.34})`; x.beginPath(); x.ellipse(0, 0, 8, 3.8, 0, 0, 6.3); x.fill(); x.restore(); } }
  const lt = new THREE.CanvasTexture(leaf); lt.colorSpace = THREE.SRGBColorSpace;
  { const P = []; const N = []; const T = []; const I = []; const v = new THREE.Vector3(); const o = new THREE.Vector3(); const q = new THREE.Quaternion(); const e = new THREE.Euler(); const cards = small ? 26 : 44;
    for (let i = 0; i < cards; i += 1) { const t = R() * 6.28; const y = R() * 2 - 1; const r = 1.9 * (0.62 + 0.38 * R()); o.set(Math.cos(t) * Math.sqrt(1 - y * y) * r, 5.6 + y * r * 0.85, Math.sin(t) * Math.sqrt(1 - y * y) * r); q.setFromEuler(e.set(R() * 6, R() * 6, R() * 6)); const s = P.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v.set(x * 0.95, z * 0.95, 0).applyQuaternion(q).add(o); P.push(v.x, v.y, v.z); v.sub(new THREE.Vector3(0, 5.2, 0)).normalize(); N.push(v.x, v.y + 0.35, v.z); T.push((x + 1) / 2, (z + 1) / 2); } I.push(s, s + 1, s + 2, s, s + 2, s + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I);
    const crown = new THREE.InstancedMesh(g, plainMaterial({map: lt, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.9, color: 0x9fb07a}, 'leaf'), trees.length); const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.16, 5, 6).translate(0, 2.5, 0), plainMaterial({color: 0x4a3b2c, roughness: 1}, 'trunk'), trees.length); const M = new THREE.Matrix4();
    trees.forEach(([x, z], i) => { const s = 0.85 + R() * 0.4; M.compose(v.set(x, 0, z), q.setFromEuler(e.set(0, R() * 6, 0)), o.set(s, s, s)); crown.setMatrixAt(i, M); trunk.setMatrixAt(i, M); crown.setColorAt(i, new THREE.Color().setHSL(0.22 + R() * 0.05, 0.25, 0.72 + R() * 0.25)); });
    crown.frustumCulled = trunk.frustumCulled = false; scene.add(crown, trunk); }

  /* cars: one shape, shaped like a saloon, with glass, wheels and lamps painted by height and place */
  const prof = [[-2.25, 0.32], [-2.3, 0.62], [-2.18, 0.9], [-1.55, 0.98], [-1.0, 1.42], [0.45, 1.45], [1.2, 1.0], [2.1, 0.84], [2.3, 0.6], [2.25, 0.32]];
  const g = new THREE.BufferGeometry(); { const P = []; const I = []; const half = (y) => (y > 1.0 ? 0.88 - (y - 1.0) * 0.5 : 0.9); const n = prof.length; const V = (z, y, s) => [s * half(y), y, z];
    for (let i = 0; i < n; i += 1) { const [z0, y0] = prof[i]; const [z1, y1] = prof[(i + 1) % n]; const s = P.length / 3; P.push(...V(z0, y0, 1), ...V(z0, y0, -1), ...V(z1, y1, -1), ...V(z1, y1, 1)); I.push(s, s + 2, s + 1, s, s + 3, s + 2); }
    for (const sd of [1, -1]) { const s = P.length / 3; prof.forEach(([z, y]) => P.push(...V(z, y, sd))); const low = [[0, 9, 8], [0, 8, 1], [1, 8, 7], [1, 7, 2], [2, 7, 6], [2, 6, 3], [3, 6, 5], [3, 5, 4]]; low.forEach(([p, q, r]) => (sd > 0 ? I.push(s + p, s + q, s + r) : I.push(s + p, s + r, s + q))); }
    for (const z of [-1.4, 1.4]) for (const sd of [-1, 1]) { const s = P.length / 3; for (let k = 0; k < 10; k += 1) { const t = k / 10 * 6.283; P.push(sd * 0.92, 0.33 + Math.sin(t) * 0.33, z + Math.cos(t) * 0.33); } for (let k = 1; k < 9; k += 1) (sd > 0 ? I.push(s, s + k + 1, s + k) : I.push(s, s + k, s + k + 1)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); g.copy(f); }
  const cm = plainMaterial({roughness: 0.32, metalness: 0.25, side: THREE.DoubleSide}, 'car', (sh) => {
    sh.vertexShader = sh.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position;');
    sh.fragmentShader = sh.fragmentShader.replace('varying vec3 vW;', 'varying vec3 vW; varying vec3 vL;').replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness; vec3 carGlow = vec3(0.0); { float ax = abs(vL.x); float gl = step(1.0, vL.y) * step(vL.y, 1.38) * (1.0 - step(abs(abs(vL.z + 0.2) - 0.08), 0.05) * step(0.6, ax)); float wheel = step(0.905, ax); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.025, 0.03), max(gl, wheel)); roughnessFactor = mix(roughnessFactor, 0.06, gl); roughnessFactor = mix(roughnessFactor, 0.9, wheel); float lamp = step(0.45, ax) * step(0.55, vL.y) * step(vL.y, 0.8); float front = lamp * step(2.18, vL.z), back = lamp * step(vL.z, -2.2); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8), front); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.01, 0.01), back); carGlow = vec3(1.0, 0.92, 0.75) * front * uNight * 14.0 + vec3(1.0, 0.03, 0.01) * back * (0.1 + uNight * 4.0); }`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += carGlow;'); });
  const lanes = []; for (const x of [-46, 42, 128, -134]) for (const o of [-5.6, -1.9, 1.9, 5.6]) lanes.push({v: true, c: x + o, d: o > 0 ? -1 : 1}); for (const z of [37, -41, -119, 115]) for (const o of [-5.6, -1.9, 1.9, 5.6]) lanes.push({v: false, c: z + o, d: o > 0 ? 1 : -1});
  const list = []; lanes.forEach((L) => { let t = -300 + R() * 20; const speed = 7 + R() * 4; while (t < 300) { list.push({L, t, speed}); t += [8, 9, 12, 18, 26, 40][Math.floor(R() * 6)] * (small ? 1.7 : 1); } });
  const cars = new THREE.InstancedMesh(g, cm, list.length); cars.frustumCulled = false; const pal = [0xc9c9c6, 0xdedcd6, 0x14161a, 0x55585c, 0x8a8d90, 0x1d2f4e, 0x7a1512, 0xa58e6b]; list.forEach((_, i) => cars.setColorAt(i, new THREE.Color(pal[Math.floor(R() * pal.length)]))); scene.add(cars);
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(3.4, 11).rotateX(-Math.PI / 2).translate(0, 0.09, 8), new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {n: U.uNight}, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 u; uniform float n; void main() { float a = smoothstep(0.0, 0.25, 1.0 - u.y) * smoothstep(0.5, 0.0, abs(u.x - 0.5)) * exp(-(u.y) * 0.3) * (1.0 - u.y * 0.0); a *= smoothstep(1.0, 0.55, 1.0 - u.y); gl_FragColor = vec4(vec3(0.42, 0.36, 0.26) * a * n * 0.55, 1.0); }'}), list.length); pools.frustumCulled = false; scene.add(pools);
  const M = new THREE.Matrix4(); const q = new THREE.Quaternion(); const Y = new THREE.Vector3(0, 1, 0); const p = new THREE.Vector3(); const one = new THREE.Vector3(1, 1, 1); let seen = 0;
  const step = (dt) => { seen += dt; if (seen < 1 / 40) return; const e = seen; seen = 0; list.forEach((c, i) => { c.t += c.speed * c.L.d * e; if (c.t > 300) c.t -= 600; if (c.t < -300) c.t += 600; p.set(c.L.v ? c.L.c : c.t, 0.03, c.L.v ? c.t : c.L.c); q.setFromAxisAngle(Y, c.L.v ? (c.L.d > 0 ? 0 : Math.PI) : c.L.d * Math.PI / 2); M.compose(p, q, one); cars.setMatrixAt(i, M); pools.setMatrixAt(i, M); }); cars.instanceMatrix.needsUpdate = pools.instanceMatrix.needsUpdate = true; pools.visible = U.uNight.value > 0.02; };
  step(1);
  return {shade, step};
};
