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
  float l = dot(c, vec3(.3, .59, .11)), a = uv.x / 5. * 6.2831853, e = s - uMoult.x + .06 + sin(a * 3. + 1.) * .035 + sin(a * 7. + s) * .018 + (k.g - .5) * .05;
  mOld = uMoult.y * smoothstep(-.008, .008, e); // each scale lets go whole
  vec3 fresh = max(vec3(0.), mix(vec3(l), c, 1. + .22 * uMoult.z)) * (1. + .30 * uMoult.z);
  // The outer layer clouds over and lifts off what lies under it; the pattern only just shows through.
  vec3 old = mix(c * .62, mix(vec3(.060, .082, .048), vec3(.128, .150, .092), k.r) * (.8 + .4 * k.g) + l * .42, .58);
  old = mix(old, vec3(.40, .38, .28) * (.55 + .5 * k.r), step(.001, uMoult.x + 8.) * smoothstep(.34, .0, e) * .7); // loose just behind the edge
  return mix(fresh, old, mOld);
}`;

const NU = 150, CUFF = 30, LIP = 8, SIDE = 24, ROW = SIDE + 1, GATHER = 1.5, SLACK = .42;
// Creases in dry skin: long pleats, folds across, and fine crumpling. Repeats around the body so no seam shows.
const CREASE = /* glsl */`
uniform sampler2D uScale; uniform float uFade; varying vec2 vLoose; float mCrease = 0., mWindow = 0.;
float mHash(vec2 c) { c = fract(c * vec2(.1031, .1030)); c += dot(c, c.yx + 33.33); return fract((c.x + c.y) * c.y * 7.13); }
float mNoise(vec2 p, float per) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); float a = mod(i.x, per), b = mod(i.x + 1., per); return mix(mix(mHash(vec2(a, i.y)), mHash(vec2(b, i.y)), f.x), mix(mHash(vec2(a, i.y + 1.)), mHash(vec2(b, i.y + 1.)), f.x), f.y); }
float mFold(float n) { n = 1. - abs(n * 2. - 1.); return n * n * n; }
vec3 mBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); return normalize(abs(det) * n + sign(det) * (dFdx(up) * a + dFdy(up) * b)); }`;
// The old skin itself. It stays where its mouth caught on the ground and is drawn off inside out as the python crawls through it:
// the fold runs down the body at half the speed the body moves, gathering the thin skin into soft rolls behind it, and the empty sleeve crumples flat behind the tail.
export class Moult {
  constructor(python) {
    this.python = python; const g = new THREE.BufferGeometry(), n = NU + 1 + CUFF + LIP, index = [], dyn = (s) => { const a = new THREE.BufferAttribute(new Float32Array(n * ROW * s), s); a.setUsage(THREE.DynamicDrawUsage); return a; };
    g.setAttribute('position', dyn(3)); g.setAttribute('normal', dyn(3)); g.setAttribute('uv', dyn(2)); g.setAttribute('aLoose', dyn(2)); for (let i = 0; i < n - 1; i++) for (let k = 0; k < SIDE; k++) { const a = i * ROW + k; index.push(a, a + 1, a + ROW, a + 1, a + ROW + 1, a + ROW); } g.setIndex(index);
    this.fade = { value: 1 }; const tex = python.textures;
    this.mesh = new THREE.Mesh(g, jungle(new THREE.MeshStandardMaterial({ normalMap: tex.normal, normalScale: new THREE.Vector2(.62, .62), roughness: .4, transparent: true, side: THREE.DoubleSide }), {
      tag: 'moult', uniforms: { uScale: { value: tex.shade }, uFade: this.fade }, vertexHead: 'attribute vec2 aLoose; varying vec2 vLoose;', vertex: 'vLoose = aLoose;', fragmentHead: CREASE,
      // Paper-thin: every scale a clear window in a milky net, the broad belly plates a little thicker, whiter wherever it is creased or doubled over.
      color: /* glsl */`{ float x = vNormalMapUv.x / 5., s = vNormalMapUv.y * .62; vec4 k = texture2D(uScale, vNormalMapUv);
        float torn = mNoise(vec2(x * 9., 3.5), 9.) * .55 + mNoise(vec2(x * 34., s * 6.), 34.) * .22; if (s < torn) discard; // ragged where the lips split
        float rent = mNoise(vec2(x * 7., s * .55 + 11.), 7.) - .12 * mNoise(vec2(x * 40., s * 7.), 40.); if (rent > .865 && vLoose.x > .25) discard;
        float pleat = mFold(mNoise(vec2(x * 11. + sin(s * 1.7) * .25, s * .8), 11.)), across = mFold(mNoise(vec2(x * 5., s * 4.6), 5.)), fine = mFold(mNoise(vec2(x * 29., s * 7.5 + 5.), 29.));
        mCrease = pleat * (.30 + .75 * vLoose.x) + across * (.22 + .5 * vLoose.x + .8 * vLoose.y) + fine * (.22 + .5 * max(vLoose.x, vLoose.y));
        float d = abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, belly = smoothstep(.62, .8, d); mWindow = smoothstep(.12, .72, k.r);
        float ghost = smoothstep(.90, .97, k.g); // the pale flecks leave a mark in the skin
        diffuseColor.rgb = mix(vec3(.60, .49, .33), vec3(.36, .285, .165), mWindow) * (.82 + .36 * k.g) * (1. - .25 * vLoose.x * mNoise(vec2(x * 6., s * 1.3 + 20.), 6.)) + vec3(.17, .155, .115) * min(1., mCrease) + ghost * .06;
        diffuseColor.a = mix(.62, mix(.16, .30, belly), mWindow) + .40 * min(1., mCrease) + .16 * ghost + .10 * vLoose.y + .42 * vLoose.y * vLoose.y * vLoose.y; }`,
      normal: '#include <normal_fragment_maps>\nnormal = mBump(normal, mCrease * mix(.036, .085, vLoose.x) * mix(1., .25, smoothstep(.006, .03, length(fwidth(vNormalMapUv)) * .3)));',
      rough: 'roughnessFactor = mix(.62, .27, mWindow) + .12 * mNoise(vec2(vNormalMapUv.x * 4., vNormalMapUv.y * 3.), 20.);',
      // More solid seen edge on; daylight from behind glows through it.
      end: /* glsl */`{ float through = max(0., dot(-normal, directLight.direction)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, .98, .74) * directLight.color * through * .26; }
        diffuseColor.a = clamp(diffuseColor.a + .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5), 0., .97) * uFade;` }));
    // Thin skin throws a thin shadow.
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); depth.onBeforeCompile = (q) => { q.fragmentShader = q.fragmentShader.replace('void main() {', 'void main() { if (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) > .42) discard;'); }; depth.customProgramCacheKey = () => 'moult-depth'; this.mesh.customDepthMaterial = depth;
    this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; python.scene.add(this.mesh);
    this.at = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0, sx: 1, sz: 0, m: 0, r: 0, u: 0, flat: 0, press: 0, goal: 0, cuff: 0, still: false }));
    this.angle = Array.from({ length: ROW }, (_, k) => { const a = k % SIDE / SIDE * 6.2831853; return [Math.cos(a), Math.sin(a)]; }); this.crease = new Float32Array((NU + 1) * ROW * 2); this.reset();
  }
  reset() { this.phase = ''; this.dull = this.fresh = this.wait = 0; this.front = -9; this.mesh.visible = false; this.write(); }
  write() { moult.uMoult.value.set(this.front, this.dull, this.fresh, this.dull * smooth(-.45, -.75, this.front / this.python.headLength)); }
  get off() { return this.phase === 'off'; } // on its way off
  ripen() { this.phase = 'dull'; this.wait = 0; }
  begin() {
    const p = this.python; this.phase = 'off'; this.front = -1.5 * p.headLength; this.from = p.odometer; this.L = p.grown + 5; this.fade.value = 1; this.at.forEach((o) => { o.flat = o.press = o.goal = 0; o.still = o.laid = false; }); this.mesh.visible = false;
    for (let i = 0; i <= NU; i++) for (let k = 0; k < ROW; k++) { const u = i / NU * this.L, [c, s] = this.angle[k], j = (i * ROW + k) * 2; this.crease[j] = noise(u * 2.3 + 7, c * 1.7 + 9) * .55 + noise(u * 5.7, s * 2.6 + 3) * .45; this.crease[j + 1] = noise(u * 1.1 + 31, c * 2.4 + s * 1.3) * .6 + noise(u * 3.9 + 5, s * 3.1 - c) * .4; }
  }
  // Returns 'ripe' once the skin is loose enough to rub off, 'done' as the tail comes free.
  update(dt) {
    const p = this.python; let told = ''; this.fresh = Math.max(0, this.fresh - dt / 80);
    if (this.phase === 'dull') { const was = this.dull; this.dull = Math.min(1, this.dull + dt / 10); this.wait += dt; if (was < .7 && this.dull >= .7) told = 'ripe'; if (this.mesh.visible) { this.fade.value = Math.max(0, this.fade.value - dt / 6); if (!this.fade.value) this.mesh.visible = false; } }
    else if (this.phase === 'off') { const d = Math.max(0, p.odometer - this.from); this.from = Math.max(this.from, p.odometer); this.front += d * .5; this.fresh = 1; if (this.front >= p.length) { this.phase = 'left'; this.dull = 0; this.front = -9; this.end = p.length; told = 'done'; } }
    if (this.phase === 'off' || this.phase === 'left') this.lay(dt); this.write(); return told;
  }
  // The middle of the body at arc `s`.
  body(s, o) { const p = this.python, S = p.s, c = p.c; let a = 0, b = p.rings; while (b - a > 1) { const m = a + b >> 1; if (S[m] <= s) a = m; else b = m; } const f = clamp((s - S[a]) / (S[b] - S[a] || 1)), i = a * 3, j = b * 3, l = Math.hypot(c[i] - c[j], c[i + 2] - c[j + 2]); o.x = lerp(c[i], c[j], f); o.y = lerp(c[i + 1], c[j + 1], f); o.z = lerp(c[i + 2], c[j + 2], f); if (l > 1e-4) { o.sx = -(c[i + 2] - c[j + 2]) / l; o.sz = (c[i] - c[j]) / l; o.m = clamp((c[i + 1] - c[j + 1]) / l, -2, 2); } o.r = lerp(p.r[a], p.r[b], f); }
  // Where on the body the skin from `d` behind the fold lies: packed close at the fold, stretched out behind.
  over(f, d) { return f + d - SLACK * (1 - Math.exp(-d / SLACK)); }
  // The empty skin at arc `u`, between the two rows on either side of it.
  rest(u, o) { const v = clamp(u / this.L) * NU, i = Math.min(NU - 1, Math.floor(v)), f = v - i, a = this.at[i], b = this.at[i + 1].laid ? this.at[i + 1] : a; for (const k of ['x', 'y', 'z', 'sx', 'sz', 'm', 'r', 'flat', 'press']) o[k] = lerp(a[k], b[k], f); }
  lay(dt) {
    const p = this.python, T = p.terrain, off = this.phase === 'off', f = off ? this.front : this.end; if (f <= 0) return; this.mesh.visible = true; this.beat = (this.beat || 0) + 1; let busy = off;
    for (let i = 0; i <= NU; i++) {
      const o = this.at[i], u = o.u = i / NU * this.L; if (u > f) break;
      const b = this.over(f, f - u); o.still = o.laid && o.flat >= 1 && u < f - GATHER;
      if (off && b < p.length) { this.body(b, o); o.laid = true; o.flat = 0; o.r = Math.max(o.r * 1.06, p.radius(u) * .82) + .014; }
      else if (o.laid && o.flat < 1) { busy = true; o.still = false; o.flat = Math.min(1, o.flat + dt * .7); o.r = damp(o.r, p.radius(u) * .98, 1.6, dt); const g = T.height(o.x, o.z), low = Math.max(g, WATER - .03) + o.r * lerp(.74, .46, smooth(0, 1, o.flat)) * (1 - .96 * o.press); o.y = damp(o.y, low, 5, dt); if (o.flat >= 1) o.y = low; }
      else if (o.laid) busy = this.tread(o, i, dt) || busy;
    }
    for (let k = 0; k < CUFF; k++) {
      const o = this.at[NU + 1 + k], d = Math.min(GATHER, f) * (1 - k / (CUFF - 1)) ** 1.35, b = this.over(f, d); o.u = f - d; o.still = false; o.cuff = Math.exp(-d / .5);
      if (off && b < p.length) { this.body(b, o); o.flat = 0; o.r = Math.max(o.r * 1.06, p.radius(o.u) * .82) + .014; } else { this.rest(o.u, o); o.cuff *= 1 - .6 * o.flat; }
    }
    const last = this.at[NU + CUFF]; // the fold itself, rolled over and tucked under
    for (let k = 0; k < LIP; k++) { const o = this.at[NU + 1 + CUFF + k], t = (k + 1) / LIP * 3.5, h = last.r * .055 + .012; if (off) { this.body(Math.max(0, f - Math.sin(t) * h * 1.7), o); o.flat = 0; o.r = o.r + h * (1.05 + Math.cos(t)); } else { Object.assign(o, last); o.r *= 1 - .05 * k; } o.u = f; o.cuff = last.cuff; o.still = false; }
    if (busy || this.busy) this.skin(f, off); this.busy = busy;
  }
  // Whatever the python crawls over is pressed flat under it, and stays flat.
  tread(o, i, dt) {
    const p = this.python;
    if (o.goal < 1 && (i + this.beat) % 3 === 0) { const c = p.c; for (let k = 0; k <= p.rings; k += 3) { const x = c[k * 3] - o.x, z = c[k * 3 + 2] - o.z, w = p.r[k] + o.r * 1.15 + .12; if (x * x + z * z < w * w && c[k * 3 + 1] - o.y < o.r + p.r[k] + .3) { for (let j = -3; j <= 3; j++) { const q = this.at[i + j]; if (i + j >= 0 && i + j <= NU) q.goal = Math.max(q.goal, [1, .8, .45, .14][Math.abs(j)]); } break; } } }
    if (o.press >= o.goal) return false; const g = Math.max(this.python.terrain.height(o.x, o.z), WATER - .03); o.press = Math.min(o.goal, o.press + dt * 6); o.y = g + o.r * .46 * (1 - .96 * o.press); o.still = false; return true;
  }
  skin(f, off) {
    const g = this.mesh.geometry, P = g.attributes.position.array, M = g.attributes.normal.array, U = g.attributes.uv.array, A = g.attributes.aLoose.array, sec = this.python.section, T = this.python.terrain, n = this.at.length, C = this.crease, edge = Math.max(0, f - GATHER);
    let first = n; const spot = (i, o, u, v0) => {
      const flat = smooth(0, 1, o.flat), cuff = o.cuff, lip = i > NU + CUFF ? 1 : 0, mouth = smooth(.9, 0, u), j0 = Math.min(NU - 1, Math.floor(v0)), jf = v0 - j0;
      for (let k = 0; k < ROW; k++) {
        const q = sec[Math.round(k % SIDE / SIDE * (sec.length - 1))], [ca, sa] = this.angle[k], j = (j0 * ROW + k) * 2, cr = lerp(C[j], C[j + ROW * 2], jf), cs = lerp(C[j + 1], C[j + 1 + ROW * 2], jf);
        // Rolls gathered behind the fold, each one uneven around the body.
        const roll = cuff > .02 ? cuff * (.21 * (.5 + .5 * Math.sin(u * 19 + 3.2 * noise(u * .9 + ca * 1.1, sa * 1.1 + 5))) * (.55 + .45 * noise(ca * 2 + 3, sa * 2 + u * 1.6)) + .07 * (1 - lip)) : 0;
        const w = Math.max(1 - .4 * flat, 1 + cr * (.05 + .17 * flat) + roll + mouth * (.05 + .10 * cs)), sag = 1 - .75 * flat * Math.max(0, q.y) * Math.max(0, 1 - q.x * q.x * 1.3);
        const at = i * ROW + k, x = q.x * o.r * w * (1 + .06 * flat) + cs * o.r * .30 * flat, y = (q.y * o.r * lerp(1, .55, flat) * sag * w + (cs * .30 + cr * .22) * o.r * flat) * (1 - .96 * o.press), m = o.m * (1 - flat), h = 1 / Math.hypot(1, m), back = -m * h * y;
        const along = back + cr * o.r * .10 * flat, X = o.x + o.sx * x + o.sz * along, Z = o.z + o.sz * x - o.sx * along; P[at * 3] = X; P[at * 3 + 2] = Z; P[at * 3 + 1] = Math.max(o.y + y * h, T.height(X, Z) + .012 + (q.y > 0 ? .02 * flat : 0)); U[at * 2] = k / SIDE * 5; U[at * 2 + 1] = u / .62; A[at * 2] = flat; A[at * 2 + 1] = cuff;
      }
    };
    for (let i = 0; i < n; i++) { let o = this.at[i], u = o.u; if (i <= NU && (u > edge || !o.laid)) { o = this.at[NU + 1]; u = o.u; } else if (o.still && o.drawn) continue; first = Math.min(first, i); spot(i, o, u, clamp(u / this.L) * NU); this.at[i].drawn = this.at[i].still; }
    // Normals, only where something moved.
    for (let i = Math.max(0, first - 1); i < n; i++) { const a = Math.max(0, i - 1) * ROW, b = Math.min(n - 1, i + 1) * ROW; for (let k = 0; k < ROW; k++) { const l = (k ? k - 1 : SIDE - 1), r = (k < SIDE ? k + 1 : 1), c = i * ROW, x1 = P[(c + r) * 3] - P[(c + l) * 3], y1 = P[(c + r) * 3 + 1] - P[(c + l) * 3 + 1], z1 = P[(c + r) * 3 + 2] - P[(c + l) * 3 + 2], x2 = P[(b + k) * 3] - P[(a + k) * 3], y2 = P[(b + k) * 3 + 1] - P[(a + k) * 3 + 1], z2 = P[(b + k) * 3 + 2] - P[(a + k) * 3 + 2]; const nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2, m = Math.hypot(nx, ny, nz); if (m > 1e-9) { const w = (c + k) * 3; M[w] = nx / m; M[w + 1] = ny / m; M[w + 2] = nz / m; } } }
    for (const k in g.attributes) g.attributes[k].needsUpdate = true;
  }
}
