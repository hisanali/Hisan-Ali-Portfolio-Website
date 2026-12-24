import * as THREE from 'three';
import { jungle } from './shading.js';
import { WATER } from './terrain.js';
import { clamp, damp, lerp, noise, smooth } from './util.js';

// Shedding. `uMoult`: how far along the body the old skin has been turned back, how dull it is, how bright the new skin is, how cloudy the eyes are.
export const moult = { uMoult: { value: new THREE.Vector4(-9, 0, 0, 0) } };
export const moultHead = /* glsl */`
uniform vec4 uMoult; float mOld = 0.;
vec3 jMoult(vec3 c, float s, vec2 uv, vec4 k) {
  if (uMoult.y <= 0. && uMoult.z <= 0.) return c;
  float l = dot(c, vec3(.3, .59, .11)), a = uv.x / 5. * 6.2831853, e = s - uMoult.x + sin(a * 3. + 1.) * .035 + sin(a * 7. + s) * .018 + (k.g - .5) * .05;
  mOld = uMoult.y * smoothstep(-.008, .008, e); // each scale lets go whole
  vec3 fresh = max(vec3(0.), mix(vec3(l), c, 1. + .22 * uMoult.z)) * (1. + .30 * uMoult.z);
  // The outer layer clouds over and lifts off what lies under it; the pattern only just shows through.
  vec3 old = mix(c * .62, mix(vec3(.060, .082, .048), vec3(.128, .150, .092), k.r) * (.8 + .4 * k.g) + l * .34, .66);
  old = mix(old, vec3(.40, .38, .28) * (.55 + .5 * k.r), step(.001, uMoult.x + 8.) * smoothstep(.34, .0, e) * .7); // loose just behind the edge
  return mix(fresh, old, mOld);
}`;

const NU = 120, LIP = 7, SIDE = 18, ROW = SIDE + 1;
// The old skin itself. It stays where its mouth caught on the ground and is drawn off inside out as the python crawls through it:
// the fold runs down the body at half the speed the body moves, and the empty sleeve sinks flat behind the tail.
export class Moult {
  constructor(python) {
    this.python = python; const g = new THREE.BufferGeometry(), n = NU + 1 + LIP, index = [], dyn = (s) => { const a = new THREE.BufferAttribute(new Float32Array(n * ROW * s), s); a.setUsage(THREE.DynamicDrawUsage); return a; };
    g.setAttribute('position', dyn(3)); g.setAttribute('normal', dyn(3)); g.setAttribute('uv', dyn(2)); for (let i = 0; i < n - 1; i++) for (let k = 0; k < SIDE; k++) { const a = i * ROW + k; index.push(a, a + 1, a + ROW, a + 1, a + ROW + 1, a + ROW); } g.setIndex(index);
    this.fade = { value: 1 }; const tex = python.textures;
    this.mesh = new THREE.Mesh(g, jungle(new THREE.MeshStandardMaterial({ normalMap: tex.normal, normalScale: new THREE.Vector2(.5, .5), roughness: .46, transparent: true, side: THREE.DoubleSide }), {
      tag: 'moult', uniforms: { uScale: { value: tex.shade }, uFade: this.fade }, fragmentHead: 'uniform sampler2D uScale; uniform float uFade;',
      // Paper-thin: each scale a clear window, the folds between them milky, more solid where it is seen edge on.
      color: /* glsl */`{ vec4 k = texture2D(uScale, vNormalMapUv); float d = abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5; diffuseColor.rgb = mix(vec3(.64, .56, .37), mix(vec3(.33, .29, .15), vec3(.54, .45, .26), smoothstep(.4, .75, d)), smoothstep(.1, .8, k.r)) * (.86 + .28 * k.g); diffuseColor.a = mix(.90, .52, smoothstep(.05, .7, k.r)); }`,
      end: 'diffuseColor.a = min(1., diffuseColor.a + .5 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.)) * uFade;' }));
    this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; python.scene.add(this.mesh);
    this.at = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0, sx: 1, sz: 0, r: 0, flat: 0, on: false })); this.reset();
  }
  reset() { this.phase = ''; this.dull = this.fresh = this.wait = 0; this.front = -9; this.mesh.visible = false; this.write(); }
  write() { moult.uMoult.value.set(this.front, this.dull, this.fresh, this.dull * smooth(-.45, -.75, this.front / this.python.headLength)); }
  get off() { return this.phase === 'off'; } // on its way off
  ripen() { this.phase = 'dull'; this.wait = 0; }
  begin() { const p = this.python; this.phase = 'off'; this.front = -1.5 * p.headLength; this.from = p.odometer; this.L = p.grown + 5; this.fade.value = 1; this.at.forEach((o) => { o.on = false; o.flat = 0; }); this.mesh.visible = false; }
  // Returns 'ripe' once the skin is loose enough to rub off, 'done' as the tail comes free.
  update(dt) {
    const p = this.python; let told = ''; this.fresh = Math.max(0, this.fresh - dt / 80);
    if (this.phase === 'dull') { const was = this.dull; this.dull = Math.min(1, this.dull + dt / 10); this.wait += dt; if (was < .7 && this.dull >= .7) told = 'ripe'; if (this.mesh.visible) { this.fade.value = Math.max(0, this.fade.value - dt / 6); if (!this.fade.value) this.mesh.visible = false; } }
    else if (this.phase === 'off') { const d = Math.max(0, p.odometer - this.from); this.from = Math.max(this.from, p.odometer); this.front += d * .5; this.fresh = 1; if (this.front >= p.length) { this.phase = 'left'; this.dull = 0; this.front = -9; this.end = p.length; told = 'done'; } }
    if (this.phase === 'off' || this.phase === 'left') this.lay(dt); this.write(); return told;
  }
  // The middle of the body at arc `s`.
  body(s, o) { const p = this.python, S = p.s, c = p.c; let a = 0, b = p.rings; while (b - a > 1) { const m = a + b >> 1; if (S[m] <= s) a = m; else b = m; } const f = clamp((s - S[a]) / (S[b] - S[a] || 1)), i = a * 3, j = b * 3, l = Math.hypot(c[i] - c[j], c[i + 2] - c[j + 2]); o.x = lerp(c[i], c[j], f); o.y = lerp(c[i + 1], c[j + 1], f); o.z = lerp(c[i + 2], c[j + 2], f); if (l > 1e-4) { o.sx = -(c[i + 2] - c[j + 2]) / l; o.sz = (c[i] - c[j]) / l; } o.r = lerp(p.r[a], p.r[b], f); }
  lay(dt) {
    const p = this.python, T = p.terrain, f = this.phase === 'off' ? this.front : this.end; if (f <= 0) return; this.mesh.visible = true; let busy = this.phase === 'off';
    for (let i = 0; i <= NU; i++) {
      const o = this.at[i], u = i / NU * this.L; if (u > f && o.on !== 'fold') o.on = 'fold';
      if (u > f) { this.body(Math.min(f, p.length), o); if (this.phase === 'left') { const q = this.at[Math.floor(f / this.L * NU)]; Object.assign(o, { x: q.x, y: q.y, z: q.z, sx: q.sx, sz: q.sz, flat: q.flat, r: .01 }); } continue; }
      const b = 2 * f - u; o.u = u;
      if (this.phase === 'off' && b < p.length) { this.body(b, o); o.on = true; o.r = Math.max(o.r * 1.05, p.radius(u) * .8) + .012; }
      else { if (o.flat < 1) { busy = true; o.flat = Math.min(1, o.flat + dt * .8); } o.r = damp(o.r, p.radius(u) * .96, 1.6, dt); const g = T.height(o.x, o.z), low = Math.max(g, WATER - .03) + o.r * lerp(.74, .40, smooth(0, 1, o.flat)); o.y = damp(o.y, low, 5, dt); }
    }
    for (let k = 0; k < LIP; k++) { const o = this.at[NU + 1 + k]; if (this.phase === 'left') { Object.assign(o, this.at[NU]); continue; } this.body(Math.max(0, f + .03 - k * .02), o); o.on = 'lip'; o.flat = 0; o.r = o.r * (1.05 + .13 * Math.sin(k / (LIP - 1) * Math.PI) - .06 * k / (LIP - 1)) + .012 * (1 - k / (LIP - 1)); }
    if (busy || this.busy) this.skin(f); this.busy = busy;
  }
  skin(f) {
    const g = this.mesh.geometry, P = g.attributes.position.array, U = g.attributes.uv.array, sec = this.python.section, T = this.python.terrain, n = this.at.length;
    for (let i = 0; i < n; i++) {
      const o = this.at[i], u = i > NU ? f - (i - NU) * .02 : Math.min(f, i / NU * this.L), flat = smooth(0, 1, o.flat), torn = i <= NU ? smooth(.5, 0, u) : 0;
      for (let k = 0; k < ROW; k++) {
        const q = sec[Math.round(k % SIDE / SIDE * (sec.length - 1))], a = k % SIDE / SIDE * 6.2831853, cr = noise(u * 3.1 + 7, Math.cos(a) * 1.7 + 9) * .5 + noise(u * 8.3, Math.sin(a) * 2.6 + 3) * .35, w = 1 + cr * (.05 + .20 * flat) + torn * (.05 + .09 * noise(k * .9, 4)); // creased once there is nothing inside it
        const at = i * ROW + k, x = q.x * o.r * w * (1 + .16 * flat), y = q.y * o.r * lerp(1.01, .50, flat) * (1 + cr * .9 * flat) * w;
        const X = o.x + o.sx * x + torn * o.sz * noise(k * .8, 8) * -.07, Z = o.z + o.sz * x + torn * o.sx * noise(k * .8, 8) * .07; P[at * 3] = X; P[at * 3 + 2] = Z; P[at * 3 + 1] = Math.max(o.y + y, T.height(X, Z) + .012); U[at * 2] = k / SIDE * 5; U[at * 2 + 1] = u / .62;
      }
    }
    g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; g.computeVertexNormals(); const M = g.attributes.normal.array; for (let i = 0; i < n; i++) { const a = i * ROW * 3, b = a + SIDE * 3; for (let j = 0; j < 3; j++) M[a + j] = M[b + j] = (M[a + j] + M[b + j]) / 2; } g.attributes.normal.needsUpdate = true;
  }
}
