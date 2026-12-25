// Draws a street full of people. Bodies, heads and headwear are shared pieces put together as each person needs (see looks.js); every person's 22 bones go into one row of a small texture, so forty people cost two dozen draws.
import * as THREE from 'three';
import { BEHIND } from './mirrors.js';
import { seats } from './seated.js';

const NB = 22, W = NB * 3, F = new Float32Array(16);
/** clips as flat quaternions and hip positions */
export function clipsOf(pack, motion) {
  const o = {}; for (const [k, c] of Object.entries(pack.head.clips)) { const w = NB * 4 + 3, d = pack.i16(c.n, w), q = new Float32Array(c.n * NB * 4), p = new Float32Array(c.n * 3); for (let f = 0; f < c.n; f++) { for (let i = 0; i < NB * 4; i++) q[f * NB * 4 + i] = d[f * w + i] / 32767; for (let i = 0; i < 3; i++) p[f * 3 + i] = d[f * w + NB * 4 + i] / 1e4; } o[k] = { n: c.n, dur: c.dur, stride: c.stride || 0, q, p }; }
  if (motion) for (const k of ['jog', 'walk']) { const c = motion.clips[k]; if (c) o[k === 'jog' ? 'jog' : 'hWalk'] = { n: c.n, dur: (c.n - 1) / 30, stride: c.stride, q: c.q, p: c.pel }; } return o;
}
function geometry(p, c) {
  const P = p.i16(c.v, 3), N = p.i8(c.v, 3), U = p.i16(c.v, 2), J = p.i8(c.v, 4), w = p.i8(c.v, 4), K = p.i8(c.v, 1), Z = p.i8(c.v, 1), l0 = p.i16(c.i0, 1), l1 = p.i16(c.i1, 1), pos = new Float32Array(c.v * 3);
  for (let i = 0; i < c.v * 3; i++) pos[i] = c.lo[i % 3] + (P[i] & 65535) / 65535 * (c.hi[i % 3] - c.lo[i % 3]); const at = { position: new THREE.BufferAttribute(pos, 3), normal: new THREE.BufferAttribute(Int8Array.from(N, v => v << 24 >> 24), 3, true), uv: new THREE.BufferAttribute(Uint16Array.from(U, v => v & 65535), 2, true), si: new THREE.BufferAttribute(Uint8Array.from(J), 4), sw: new THREE.BufferAttribute(Uint8Array.from(w, v => v & 255), 4, true), mask: new THREE.BufferAttribute(Uint8Array.from({ length: c.v * 4 }, (_, i) => i % 4 === 0 ? K[i >> 2] & 255 : i % 4 === 1 ? ((Z[i >> 2] & 255) % 170 ? 255 : 0) : i % 4 === 2 ? ((Z[i >> 2] & 255) >= 170 ? 255 : 0) : 0), 4, true) };
  return [l0, l1].map(l => { const g = new THREE.InstancedBufferGeometry(); for (const [k, a] of Object.entries(at)) g.setAttribute(k, a); g.setIndex(new THREE.BufferAttribute(Uint16Array.from(l, v => v & 65535), 1)); g.instanceCount = 0; return g; });
}
const HEAD = `#include <common>
uniform highp sampler2D bones; attribute vec4 si; attribute vec4 sw; attribute vec3 row;
mat4 bone( float i ) { int x = int( i ) * 3, y = int( row.x ); vec4 a = texelFetch( bones, ivec2( x, y ), 0 ), b = texelFetch( bones, ivec2( x + 1, y ), 0 ), c = texelFetch( bones, ivec2( x + 2, y ), 0 ); return mat4( a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1. ); }`;
const SKIN = 'mat4 sk = bone( si.x ) * sw.x + bone( si.y ) * sw.y + bone( si.z ) * sw.z + bone( si.w ) * sw.w;';

// each person's own build and features, worked on the shared body before the bones move it. mask: dyed cloth, bare skin, the part of a covered head whose face can be swapped
const OWN = `attribute vec4 mask; attribute vec3 dye; attribute vec3 tone; attribute vec4 face; attribute vec4 form; varying vec3 vDye; varying vec3 vTone; varying vec2 vMask; varying float vShade;
float on( float a, float b ) { vec4 k = step( vec4( a - .5 ), si ) * step( si, vec4( b + .5 ) ); return dot( k, sw ); }
// how far a full figure stands out at each height: most at the navel, easing up into the chest; below it the cloth hangs down from there to the hem (-form.w), it does not tuck back in
float full( float y ) { return smoothstep( - form.w - .12, 1.03, y ) * smoothstep( 1.52, 1.07, y ); }
float trunk() { return on( 0., 3. ) + on( 14., 21. ); }
vec3 lean( vec3 n, vec3 p ) { n.y -= n.z * form.x * trunk() * smoothstep( -.03, .10, p.z ) * ( full( p.y + .02 ) - full( p.y - .02 ) ) / .04; return n; }
vec3 own( vec3 p ) {
  float h = on( 5., 5. ); vec3 r = p - vec3( 0., face.w, .02 );
  float low = smoothstep( .015, -.085, r.y ) * smoothstep( -.09, .01, r.z ); r.x *= 1. + h * ( face.x * low - face.z * .35 ); if ( r.y < 0. ) r.y *= 1. + h * face.z;
  r.z += h * face.y * smoothstep( .026, .004, abs( r.x ) ) * smoothstep( -.068, -.042, r.y ) * smoothstep( .008, -.022, r.y ) * smoothstep( .03, .06, r.z );
  if ( form.w > .5 ) { r.y = min( r.y, .086 + ( r.y - .086 ) * .15 ); float q = length( vec2( r.x / .092, ( r.z + .001 ) / .112 ) ), e = max( 0., q - 1. ), hold = smoothstep( -.055, .012, r.y ) * h; if ( e > 0. ) r.xz *= mix( 1., ( 1. + e * ( r.y > .012 ? 0. : .3 ) ) / q, hold ); }
  p = r + vec3( 0., face.w, .02 );
  float m = trunk(), t = m * full( p.y ); p.z += form.x * t * ( smoothstep( -.06, .10, p.z ) - .22 * smoothstep( 0., -.09, p.z ) ); p.x *= 1. + m * form.y * smoothstep( .1, .6, p.y ) * smoothstep( 1.5, 1.32, p.y ) + form.x * t * 1.2; return p; }`;
const HEM = { robe: .1, kameez: .5, shirt: .86, polo: .86, abaya: .1, dress: .2, cardigan: .84, jacket: .84 }; // where each garment ends
export class Crowd {
  constructor(scene, pack, clips, map, max, tier) {
    const H = pack.head; this.par = H.par; this.pos = H.pos; this.clips = clips; Object.assign(clips, seats(clips, H.par, H.pos)); this.max = max; this.free = Array.from({ length: max }, (_, i) => max - 1 - i); this.people = []; this.near = tier ? 15 : 8; this.frame = 0;
    this.inv = H.rest.map(r => { const m = new THREE.Matrix4().compose(new THREE.Vector3(r[4], r[5], r[6]), new THREE.Quaternion(r[0], r[1], r[2], r[3]).normalize(), new THREE.Vector3(1, 1, 1)).invert(); return Float32Array.from(m.elements); });
    this.data = new Float32Array(W * max * 4); const t = this.tex = new THREE.DataTexture(this.data, W, max, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; this.world = Array.from({ length: max }, () => new Float32Array(NB * 7)); this.lq = new Float32Array(NB * 4);
    const bones = { value: t }, m = this.mat = new THREE.MeshStandardMaterial({ map, roughness: .86, metalness: 0, alphaTest: .4, side: THREE.DoubleSide });
    m.onBeforeCompile = s => { s.uniforms.bones = bones; s.vertexShader = s.vertexShader.replace('#include <common>', HEAD + OWN).replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv += row.yz * step( .5, mask.z );').replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${SKIN} objectNormal = mat3( sk ) * normalize( lean( objectNormal, position ) ); vDye = dye; vTone = tone; vMask = mask.xy; vShade = form.z;`).replace('#include <begin_vertex>', 'vec3 transformed = ( sk * vec4( own( position ), 1. ) ).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDye; varying vec3 vTone; varying vec2 vMask; varying float vShade;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix( diffuseColor.rgb, dot( diffuseColor.rgb, vec3( .2126, .7152, .0722 ) ) * vDye, vMask.x ) * mix( vec3( 1. ), vTone, vMask.y );').replace('#include <opaque_fragment>', 'outgoingLight *= vShade;\n#include <opaque_fragment>').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal *= faceDirection;'); }; m.customProgramCacheKey = () => 'crowd';
    const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .4, side: THREE.DoubleSide }); d.onBeforeCompile = s => { s.uniforms.bones = bones; s.vertexShader = s.vertexShader.replace('#include <common>', HEAD).replace('#include <begin_vertex>', `${SKIN} vec3 transformed = ( sk * vec4( position, 1. ) ).xyz;`); }; d.customProgramCacheKey = () => 'crowdD';
    this.cast = {}; this.parts = H.cast.map(c => { const o = this.cast[c.name] = { ...c, lod: geometry(pack, c).map((g, l) => { const A = {}; for (const [k, n] of [['row', 3], ['dye', 3], ['tone', 3], ['face', 4], ['form', 4]]) g.setAttribute(k, A[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(THREE.DynamicDrawUsage)); const o = new THREE.Mesh(g, m); o.customDepthMaterial = d; o.frustumCulled = false; o.castShadow = c.kind !== 'cap' || !l; o.receiveShadow = !l; o.visible = false; o.matrixAutoUpdate = false; scene.add(o); return { g, A, o, n: 0 }; }) }; return o; });
    const mk = (g, c, r) => { const o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: r }), max); o.frustumCulled = false; o.count = 0; scene.add(o); return o; }; this.props = { phone: mk(new THREE.BoxGeometry(.072, .15, .009), 0x15171a, .25), cup: mk(new THREE.CylinderGeometry(.04, .03, .1, 10), 0xf3efe6, .5) }; this.fr = new THREE.Frustum(); this.pv = new THREE.Matrix4(); this.ball = new THREE.Sphere(new THREE.Vector3(), 1.15); this.mm = new THREE.Matrix4();
  }
  /** p: {as: a look, x, y, z, yaw, scale}; play() then sets what the body does */
  add(p) { if (!this.free.length) return null; p.row = this.free.pop(); p.t = Math.random(); p.clip ||= p.male === false ? 'fStand' : 'mStand'; p.fade = 1; p.rate = 1; p.scale ||= 1; this.wear(p); this.people.push(p); return p; }
  /** the pieces somebody is made of, with what each instance needs to know */
  wear(p) { const L = p.as, C = this.cast, g = L.clothGain, eye = L.male ? 1.686 : 1.613, alt = L.alt ? C[L.head].alt[L.alt - 1] : null, F = [...L.face, eye], none = [0, 0]; p.parts = [{ c: C[L.body], dye: L.dye.map(v => v * g), tone: L.hand, face: [0, 0, 0, eye], form: [...L.form, 1, -HEM[L.body]], uv: none }, { c: C[L.head], dye: L.hat, tone: L.skin, face: F, form: [0, 0, 1, L.cap ? 1 : 0], uv: alt ? [alt.du, alt.dv] : none }]; if (L.cap) p.parts.push({ c: C[L.cap], dye: L.hat, tone: ONES, face: F, form: [0, 0, 1, 0], uv: none }); }
  remove(p) { const i = this.people.indexOf(p); if (i >= 0) { this.people.splice(i, 1); this.free.push(p.row); } }
  play(p, clip, fade = .3, at) { if (p.clip === clip) return; p.was = p.clip; p.wasT = p.t; p.wasRate = p.rate; p.fade = 0; p.fadeT = fade; p.clip = clip; p.t = at === undefined ? this.clips[clip].stride && this.clips[p.was].stride ? p.t : Math.random() : at; }
  update(dt, camera) {
    this.frame++; this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const c = camera.position; for (const t of this.parts) for (const l of t.lod) l.n = 0; let ph = 0, cu = 0;
    for (const p of this.people) {
      const C = this.clips[p.clip]; p.t += dt * p.rate / C.dur; p.t -= Math.floor(p.t); if (p.fade < 1) { p.fade = Math.min(1, p.fade + dt / p.fadeT); const Q = this.clips[p.was]; p.wasT += dt * p.wasRate / Q.dur; p.wasT -= Math.floor(p.wasT); }
      const d = Math.hypot(p.x - c.x, p.z - c.z); p.far = d; this.ball.center.set(p.x, p.y + .9, p.z); const seen = this.fr.intersectsSphere(this.ball) || BEHIND.see(p.x, p.z); if (!seen && d > 9 || d > 190) { p.seen = 0; continue; } // someone just out of sight can still throw a shadow into it
      if (!p.seen || d < 26 || (this.frame + p.row) % (d < 60 ? 2 : 4) === 0) this.pose(p); p.seen = 1; for (const q of p.parts) { const l = q.c.lod[d < this.near ? 0 : 1], n = l.n++, A = l.A; A.row.setXYZ(n, p.row, q.uv[0], q.uv[1]); A.dye.array.set(q.dye, n * 3); A.tone.array.set(q.tone, n * 3); A.face.array.set(q.face, n * 4); A.form.array.set(q.form, n * 4); if (p.shade) A.form.array[n * 4 + 2] = p.shade; } if (d < 30) { if (p.hold === 'phone') this.grip(this.props.phone, ph++, p); else if (p.hold === 'cup') this.grip(this.props.cup, cu++, p); }
    }
    for (const t of this.parts) for (const l of t.lod) { l.o.visible = l.n > 0; l.g.instanceCount = l.n; if (l.n) for (const k in l.A) l.A[k].needsUpdate = true; } this.props.phone.count = ph; this.props.cup.count = cu; this.props.phone.instanceMatrix.needsUpdate = this.props.cup.instanceMatrix.needsUpdate = true; this.tex.needsUpdate = true;
  }
  grip(o, i, p) { const w = this.world[p.row], k = (p.left ? 9 : 13) * 7, m = this.mm.compose(P1.set(w[k + 4], w[k + 5], w[k + 6]), Q1.set(w[k], w[k + 1], w[k + 2], w[k + 3]), ONE); o.setMatrixAt(i, m.multiply(o === this.props.phone ? PHONE : CUP)); }
  sample(C, t, out, hip, w) { // w: weight of what is already in out
    const f = t * (C.n - 1), a = Math.floor(f), b = Math.min(C.n - 1, a + 1), u = f - a, q = C.q, A = a * NB * 4, B = b * NB * 4; for (let i = 0; i < NB * 4; i += 4) {
      let s = q[A + i] * q[B + i] + q[A + i + 1] * q[B + i + 1] + q[A + i + 2] * q[B + i + 2] + q[A + i + 3] * q[B + i + 3] < 0 ? -u : u; const r = 1 - u; let x = q[A + i] * r + q[B + i] * s, y = q[A + i + 1] * r + q[B + i + 1] * s, z = q[A + i + 2] * r + q[B + i + 2] * s, v = q[A + i + 3] * r + q[B + i + 3] * s;
      if (w) { const g = x * out[i] + y * out[i + 1] + z * out[i + 2] + v * out[i + 3] < 0 ? -w : w, h = 1 - w; x = x * h + out[i] * g; y = y * h + out[i + 1] * g; z = z * h + out[i + 2] * g; v = v * h + out[i + 3] * g; } const l = 1 / Math.sqrt(x * x + y * y + z * z + v * v); out[i] = x * l; out[i + 1] = y * l; out[i + 2] = z * l; out[i + 3] = v * l; }
    for (let i = 0; i < 3; i++) { const v = C.p[a * 3 + i] * (1 - u) + C.p[b * 3 + i] * u; hip[i] = w ? hip[i] * w + v * (1 - w) : v; }
  }
  pose(p) {
    const L = this.lq, h = HIP; if (p.fade < 1) { this.sample(this.clips[p.was], p.wasT, L, h, 0); const e = p.fade; this.sample(this.clips[p.clip], p.t, L, h, 1 - e * e * (3 - 2 * e)); } else this.sample(this.clips[p.clip], p.t, L, h, 0);
    if (p.look) { const only = p.clip.endsWith('Drive'), g = p.look * (only ? .6 : .3), s = Math.sin(g), c = Math.cos(g); for (const i of only ? [5] : [4, 5]) /* the arms hang from the lower one, and a driver's stay on the wheel */ turn(L, i * 4, s, c); }
    const w = this.world[p.row], B = p.q, s0 = Math.sin(p.yaw / 2), c0 = Math.cos(p.yaw / 2), S = p.scale, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), D = this.data; for (let i = 0; i < NB; i++) {
      const k = i * 7, l = i * 4; let ax, ay, az, aw, px, py, pz; if (!i) { ax = B ? B[0] : 0; ay = B ? B[1] : s0; az = B ? B[2] : 0; aw = B ? B[3] : c0; const x = h[0] * S, z = h[2] * S; px = p.x + x * cy + z * sy; py = p.y + h[1] * S + (p.lift || 0); pz = p.z - x * sy + z * cy; } else { const j = this.par[i] * 7; ax = w[j]; ay = w[j + 1]; az = w[j + 2]; aw = w[j + 3]; const o = this.pos[i], x = o[0] * S, y = o[1] * S, z = o[2] * S, a = 2 * (ay * z - az * y), b = 2 * (az * x - ax * z), c = 2 * (ax * y - ay * x); px = w[j + 4] + x + aw * a + ay * c - az * b; py = w[j + 5] + y + aw * b + az * a - ax * c; pz = w[j + 6] + z + aw * c + ax * b - ay * a; }
      const bx = L[l], by = L[l + 1], bz = L[l + 2], bw = L[l + 3], x = aw * bx + ax * bw + ay * bz - az * by, y = aw * by - ax * bz + ay * bw + az * bx, z = aw * bz + ax * by - ay * bx + az * bw, v = aw * bw - ax * bx - ay * by - az * bz; w[k] = x; w[k + 1] = y; w[k + 2] = z; w[k + 3] = v; w[k + 4] = px; w[k + 5] = py; w[k + 6] = pz;
      const m0 = (1 - 2 * (y * y + z * z)) * S, m1 = 2 * (x * y + z * v) * S, m2 = 2 * (x * z - y * v) * S, m4 = 2 * (x * y - z * v) * S, m5 = (1 - 2 * (x * x + z * z)) * S, m6 = 2 * (y * z + x * v) * S, m8 = 2 * (x * z + y * v) * S, m9 = 2 * (y * z - x * v) * S, m10 = (1 - 2 * (x * x + y * y)) * S, I = this.inv[i], o = (p.row * W + i * 3) * 4;
      for (let c = 0; c < 4; c++) { const a = I[c * 4], b = I[c * 4 + 1], g = I[c * 4 + 2], t = c === 3 ? 1 : 0; D[o + c] = m0 * a + m4 * b + m8 * g + px * t; D[o + 4 + c] = m1 * a + m5 * b + m9 * g + py * t; D[o + 8 + c] = m2 * a + m6 * b + m10 * g + pz * t; }
    }
  }
}
const HIP = [0, 0, 0], ONES = [1, 1, 1], P1 = new THREE.Vector3(), Q1 = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1);
export const PHONE = new THREE.Matrix4().makeTranslation(.09, -.03, 0), CUP = new THREE.Matrix4().makeTranslation(.09, -.04, 0);
/** turn a neck bone about its own length, which runs along local x */
function turn(L, i, s, c) { const x = L[i], y = L[i + 1], z = L[i + 2], w = L[i + 3]; L[i] = w * s + x * c; L[i + 1] = y * c + z * s; L[i + 2] = z * c - y * s; L[i + 3] = w * c - x * s; }
