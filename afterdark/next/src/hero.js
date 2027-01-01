import * as THREE from 'three';
import { open } from './unpack.js';
import { extras, share, soften } from './joints.js';
import { qmul, qrot } from './math.js';
import { NAMES, REST, RUN, BAR, turns, round, shape } from './fingers.js';

const base = 'assets/';
export async function loadHero() { const p = await open(base + 'hero.bin'); return p; }
export const texture = (name, srgb, aniso = 4, flip = 'flipY') => new Promise((ok, no) => new THREE.ImageBitmapLoader().setOptions({ imageOrientation: flip, premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).load(base + name, b => {
  const t = new THREE.Texture(b); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; ok(t);
}, undefined, no));
/** The first look: 1K colour. Folds and pores arrive a moment later, 2K once the player is already moving. */
export const firstTextures = () => Promise.all([texture('body-1024.webp', 1), texture('head-1024.webp', 1), texture('hair-512.webp', 1)]);

function geometry(p) {
  const h = p.head, n = h.v, P = p.i16(n, 3), N = p.i8(n, 3), U = p.i16(n, 2), J = p.i8(n, 4), W = p.i8(n, 4), kind = p.raw(n), code = p.raw(h.i * 2);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4), ix = new Uint16Array(h.i);
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 3; c++) { pos[i * 3 + c] = h.lo[c] + (P[i * 3 + c] & 65535) / 65535 * (h.hi[c] - h.lo[c]); nor[i * 3 + c] = (N[i * 3 + c] << 24 >> 24) / 127; }
    for (let c = 0; c < 2; c++) uv[i * 2 + c] = (U[i * 2 + c] & 65535) / 65535;
    for (let c = 0; c < 4; c++) { si[i * 4 + c] = J[i * 4 + c]; sw[i * 4 + c] = W[i * 4 + c]; }
  }
  for (let i = 0, hw = 0; i < h.i; i++) { const c = code[i * 2] | code[i * 2 + 1] << 8, t = hw - c; ix[i] = t; if (!c) hw++; }
  weld(pos, nor, kind, n); return { pos, nor, uv, si, sw, kind: Float32Array.from(kind), ix, groups: h.groups };
}
/** Texture seams split the skin into neighbours that sit a hair apart; pull each pair onto one point and one normal so no light shows through. */
function weld(pos, nor, kind, n) {
  const C = .004, T = .0012, grid = new Map(), key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + (z + 512), cell = i => [0, 1, 2].map(c => Math.floor(pos[i * 3 + c] / C)), done = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (kind[i] < 4) { const k = key(...cell(i)); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
  for (let i = 0; i < n; i++) if (kind[i] < 4 && !done[i]) {
    const [x, y, z] = cell(i), set = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const j of grid.get(key(x + a, y + b, z + c)) || []) if (kind[j] === kind[i] && !done[j] && Math.hypot(pos[j * 3] - pos[i * 3], pos[j * 3 + 1] - pos[i * 3 + 1], pos[j * 3 + 2] - pos[i * 3 + 2]) < T && nor[j * 3] * nor[i * 3] + nor[j * 3 + 1] * nor[i * 3 + 1] + nor[j * 3 + 2] * nor[i * 3 + 2] > .3) set.push(j);
    if (set.length < 2) continue; const p = [0, 0, 0], m = [0, 0, 0]; for (const j of set) for (let c = 0; c < 3; c++) { p[c] += pos[j * 3 + c] / set.length; m[c] += nor[j * 3 + c]; } const l = Math.hypot(...m) || 1; for (const j of set) { done[j] = 1; for (let c = 0; c < 3; c++) { pos[j * 3 + c] = p[c]; nor[j * 3 + c] = m[c] / l; } }
  }
}
function buffer(d) {
  const g = new THREE.BufferGeometry(), a = (n, x, s, norm) => g.setAttribute(n, new THREE.BufferAttribute(x, s, norm));
  a('position', d.pos, 3); a('normal', d.nor, 3); a('uv', d.uv, 2); a('skinIndex', d.si, 4); a('skinWeight', d.sw, 4, true); a('kind', d.kind, 1); g.setIndex(new THREE.BufferAttribute(d.ix, 1));
  let o = 0; d.groups.forEach((c, i) => { g.addGroup(o, c, i); o += c; }); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.6); return g;
}
/** Curved point-normal triangles: four for every one, made on the device, so a rounder body costs no download. */
export function refine(d, part) {
  const n = d.pos.length / 3, key = new Map(), wn = new Float32Array(n * 3), id = new Int32Array(n), sum = [];
  for (let i = 0; i < n; i++) { const k = `${Math.round(d.pos[i * 3] * 2e4)},${Math.round(d.pos[i * 3 + 1] * 2e4)},${Math.round(d.pos[i * 3 + 2] * 2e4)}`; let j = key.get(k); if (j === undefined) { j = sum.length; key.set(k, j); sum.push([0, 0, 0]); } id[i] = j; for (let c = 0; c < 3; c++) sum[j][c] += d.nor[i * 3 + c]; }
  for (let i = 0; i < n; i++) { const s = sum[id[i]], l = Math.hypot(...s) || 1; for (let c = 0; c < 3; c++) wn[i * 3 + c] = s[c] / l; }
  const pos = Array.from(d.pos), nor = Array.from(d.nor), uv = Array.from(d.uv), si = Array.from(d.si), sw = Array.from(d.sw), kind = Array.from(d.kind), out = [], mids = new Map(); let count = n;
  const curved = part ? d.groups[0] : d.groups[0] + d.groups[1], groups = part ? null : [d.groups[0] * 4, d.groups[1] * 4, d.groups[2]];
  const mid = (a, b) => {
    if (a > b) [a, b] = [b, a]; const k = a * 65536 + b, was = mids.get(k); if (was !== undefined) return was;
    let da = 0, db = 0; const e = [0, 1, 2].map(c => d.pos[b * 3 + c] - d.pos[a * 3 + c]); for (let c = 0; c < 3; c++) { da += e[c] * wn[a * 3 + c]; db -= e[c] * wn[b * 3 + c]; }
    const hard = kind[a] === 5 || kind[a] === 6 ? 0 : 1, m = [], L = Math.hypot(...e);
    const lim = .16 * L; da = Math.max(-lim, Math.min(lim, da)); db = Math.max(-lim, Math.min(lim, db));
    for (let c = 0; c < 3; c++) { pos.push((d.pos[a * 3 + c] + d.pos[b * 3 + c]) / 2 - hard * (da * wn[a * 3 + c] + db * wn[b * 3 + c]) / 8); m.push(d.nor[a * 3 + c] + d.nor[b * 3 + c]); }
    const l = Math.hypot(...m) || 1; nor.push(m[0] / l, m[1] / l, m[2] / l); uv.push((d.uv[a * 2] + d.uv[b * 2]) / 2, (d.uv[a * 2 + 1] + d.uv[b * 2 + 1]) / 2); kind.push(d.kind[a]);
    const w = {}; for (const v of [a, b]) for (let c = 0; c < 4; c++) if (d.sw[v * 4 + c]) w[d.si[v * 4 + c]] = (w[d.si[v * 4 + c]] || 0) + d.sw[v * 4 + c];
    const t = Object.entries(w).sort((x, y) => y[1] - x[1] || x[0] - y[0]).slice(0, 4), s = t.reduce((q, x) => q + x[1], 0); let left = 255; const r = t.map(x => { const q = Math.round(x[1] / s * 255); left -= q; return q; }); r[0] += left;
    for (let c = 0; c < 4; c++) { si.push(t[c] ? +t[c][0] : 0); sw.push(r[c] || 0); }
    mids.set(k, count); return count++;
  };
  for (let i = 0; i < curved; i += 3) { const a = d.ix[i], b = d.ix[i + 1], c = d.ix[i + 2], on = (p, q) => !part || part[p] && part[q], x = on(a, b) ? mid(a, b) : -1, y = on(b, c) ? mid(b, c) : -1, z = on(c, a) ? mid(c, a) : -1; // an edge is halved on both of its sides or on neither, so no crack opens beside the finer part
    if (x >= 0 && y >= 0 && z >= 0) out.push(a, x, z, x, b, y, z, y, c, x, y, z); else if (x >= 0) out.push(a, x, c, x, b, c); else if (y >= 0) out.push(b, y, a, y, c, a); else if (z >= 0) out.push(c, z, b, z, a, b); else out.push(a, b, c); }
  const front = out.length; for (let i = curved; i < d.ix.length; i++) out.push(d.ix[i]);
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), si: new Uint8Array(si), sw: new Uint8Array(sw), kind: new Float32Array(kind), ix: new Uint32Array(out), groups: groups || [front, d.groups[1], d.groups[2]] };
}

/** Round off the cornered tips and joints of the fingers: smooth, then swell back by as much, so nothing gets thinner. */
function supple(d, F) {
  const n = d.kind.length, end = d.groups[0], key = new Map(), id = new Int32Array(n), P = [], w = []; for (let i = 0; i < n; i++) { const k = `${Math.round(d.pos[i * 3] * 2e4)},${Math.round(d.pos[i * 3 + 1] * 2e4)},${Math.round(d.pos[i * 3 + 2] * 2e4)}`; let j = key.get(k); if (j === undefined) { j = P.length; key.set(k, j); P.push([d.pos[i * 3], d.pos[i * 3 + 1], d.pos[i * 3 + 2]]); let q = 0; for (let c = 0; c < 4; c++) q += F[d.si[i * 4 + c]] * d.sw[i * 4 + c]; w.push(Math.max(0, Math.min(1, (q - 130) / 100))); } id[i] = j; }
  const N = P.map(() => null), T = []; for (let i = 0; i < end; i += 3) { const t = [id[d.ix[i]], id[d.ix[i + 1]], id[d.ix[i + 2]]]; if (!(w[t[0]] || w[t[1]] || w[t[2]])) continue; T.push(t); for (let c = 0; c < 3; c++) { const a = t[c], b = t[(c + 1) % 3]; if (a !== b) { (N[a] ||= new Set()).add(b); (N[b] ||= new Set()).add(a); } } }
  for (const l of [.5, -.52, .5, -.52, .5, -.52]) { const M = P.map((p, i) => { if (!w[i] || !N[i]) return p; const m = [0, 0, 0]; for (const j of N[i]) for (let c = 0; c < 3; c++) m[c] += P[j][c]; return p.map((x, c) => x + l * w[i] * (m[c] / N[i].size - x)); }); for (let i = 0; i < P.length; i++) P[i] = M[i]; }
  const G = P.map(() => [0, 0, 0]); for (const [a, b, c] of T) { const e = P[b].map((x, i) => x - P[a][i]), f = P[c].map((x, i) => x - P[a][i]), q = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; for (const v of [a, b, c]) for (let i = 0; i < 3; i++) G[v][i] += q[i]; }
  for (let i = 0; i < n; i++) { const j = id[i], k = w[j]; if (!k || !N[j]) continue; const l = Math.hypot(...G[j]) || 1, m = [0, 1, 2].map(c => d.nor[i * 3 + c] * (1 - k) + G[j][c] / l * k), h = Math.hypot(...m) || 1; for (let c = 0; c < 3; c++) { d.pos[i * 3 + c] = P[j][c]; d.nor[i * 3 + c] = m[c] / h; } }
  return d;
}

const LIT = `
  #if NUM_DIR_LIGHTS > 0
  { vec3 sunD = directionalLights[ 0 ].direction, sunC = directionalLights[ 0 ].color; float nl = dot( normal, sunD ), rim = pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 4. );
    if ( isSkin > .5 ) { float wr = smoothstep( -.32, .3, nl ) * .20 - max( nl, 0. ) * .10; reflectedLight.directDiffuse += max( wr, 0. ) * sunC * vec3( .50, .22, .14 ) * diffuseColor.rgb; }
    else if ( isCloth > .5 ) reflectedLight.indirectDiffuse += rim * diffuseColor.rgb * ( .35 + .25 * sunC ); }
  #endif`;
const WEAR = { top: { value: new THREE.Vector4(1, 1, 1, 0) }, leg: { value: new THREE.Vector4(1, 1, 1, 0) } };
function tune(m, body) {
  m.onBeforeCompile = s => {
    s.uniforms.wTop = WEAR.top; s.uniforms.wLeg = WEAR.leg;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind; varying float vKind; varying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvKind = kind; vP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vKind; varying vec3 vP; uniform vec4 wTop, wLeg; float isSkin, isCloth;
      float hs( float n ) { return fract( sin( n * 91.17 ) * 4375.85 ); } float strand( float x, float y ) { float i = floor( x ), f = x - i, a = hs( i + floor( y ) * 17. ), b = hs( i + 1. + floor( y ) * 17. ); return mix( a, b, f * f * ( 3. - 2. * f ) ); }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float k = floor( vKind + .5 ), lum = dot( diffuseColor.rgb, vec3( .33 ) ); isSkin = float( k == 3. ); isCloth = float( k < 1.5 || k == 5. );
        if ( k < .5 && wTop.a > 0. ) diffuseColor.rgb = wTop.rgb * clamp( lum / wTop.a, .35, 1.5 ); else if ( k == 1. && wLeg.a > 0. ) diffuseColor.rgb = wLeg.rgb * clamp( lum / wLeg.a, .35, 1.5 );
        ${body ? `roughnessFactor = k < .5 ? .84 : k < 1.5 ? .88 : k < 2.5 ? .58 : k < 3.5 ? .56 : .9;
        if ( isCloth > .5 ) { vec2 w = vMapUv * ( k < .5 ? 620. : 760. ); float fade = 1. - smoothstep( .25, .8, max( fwidth( w.x ), fwidth( w.y ) ) ); vec2 t = sin( w * 6.2831 ); diffuseColor.rgb *= 1. + fade * ( k < .5 ? .07 * t.x * t.y : .10 * sin( ( w.x + w.y ) * 6.2831 ) ); }`
        : `roughnessFactor = k == 4. ? .07 : k == 6. ? .5 : mix( .78, .50, smoothstep( .015, .09, lum ) ); float hair = ( 1. - smoothstep( .012, .05, lum ) ) * float( k == 3. ); isSkin *= 1. - hair;
        if ( hair > .01 ) { vec3 c = vP - vec3( 0., 1.62, .0 ); float an = atan( c.x, -c.z ) + .02 * sin( c.y * 60. ), up = 1. - smoothstep( .06, .15, c.y ), y = c.y * 26. + hs( floor( an * 60. ) ), fy = fract( y ); float s1 = mix( strand( an * 210., y ), strand( an * 210., y + 1. ), fy * fy ), s2 = strand( an * 74. + 9., y * .4 ); float fd = 1. - smoothstep( .4, 1.6, fwidth( an * 210. ) ); s1 = mix( .5, s1, fd ); diffuseColor.rgb = mix( diffuseColor.rgb, ( diffuseColor.rgb * .8 + vec3( .0075, .0058, .0048 ) ) * ( .30 + 1.5 * s1 * ( .55 + .9 * s2 ) ), hair ); roughnessFactor = mix( roughnessFactor, .42 + .4 * s1, hair ); }`}`)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>' + LIT);
  }; m.customProgramCacheKey = () => 'hero' + body; return m;
}

const SETS = {}, q1 = new THREE.Quaternion(), ZED = new THREE.Vector3(0, 0, 1);
export class Hero {
  constructor(pack, [body, head, hair]) {
    const h = pack.head; this.rig = h; this.data = geometry(pack); const X = this.extra = extras(h.bones, h.par, h.pos, h.rot), W = []; h.bones.forEach((_, i) => { const p = W[h.par[i]]; W[i] = p ? [qmul(p[0], h.rot[i]), qrot(p[0], h.pos[i]).map((v, c) => v + p[1][c])] : [h.rot[i], h.pos[i]]; }); soften(this.data.pos, this.data.si, this.data.sw, this.data.ix, ['L', 'R'].map(s => W[h.bones.indexOf(s + 'UpperArm')][1])); share(h.bones, X, this.data.pos, this.data.si, this.data.sw, W);
    this.mats = [tune(new THREE.MeshStandardMaterial({ map: body, metalness: 0 }), 1), tune(new THREE.MeshStandardMaterial({ map: head, metalness: 0 }), 0), new THREE.MeshStandardMaterial({ map: hair, alphaTest: .32, alphaToCoverage: true, side: THREE.DoubleSide, color: new THREE.Color(1.7, 1.45, 1.25), roughness: .5, metalness: 0 })];
    this.bones = h.bones.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.position.fromArray(h.pos[i]); b.quaternion.fromArray(h.rot[i]); return b; });
    this.root = new THREE.Group(); h.par.forEach((p, i) => (p < 0 ? this.root : this.bones[p]).add(this.bones[i]));
    const real = this.bones; this.more = X.names.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.position.fromArray(X.pos[i]); real[X.par[i]].add(b); return b; }); this.joints(); this.bones = [...real, ...this.more]; this.fing = NAMES.map(n => real[h.bones.indexOf(n)]);
    this.root.updateMatrixWorld(true); this.skeleton = new THREE.Skeleton(this.bones);
    this.mesh = new THREE.SkinnedMesh(buffer(this.data), this.mats); this.mesh.bind(this.skeleton, new THREE.Matrix4()); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.root.add(this.mesh);
    this.at = Object.fromEntries(h.bones.map((n, i) => [n, i])); this.rest = h.rot.map(q => new THREE.Quaternion(...q)); this.blink = 2; this.eye = [0, 0, 0, 0]; this.eyeT = 1; this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.hands = null;
    // a lid's own axis that swings its edge down over the eye
    this.lid = Object.fromEntries(['L', 'R'].map(s => { const w = new THREE.Quaternion(); this.bones[this.at[s + 'EyeBlinkTop']].getWorldQuaternion(w); return [s, new THREE.Vector3(1, 0, 0).applyQuaternion(w.invert())]; }));
    this.eyeAx = Object.fromEntries(['L', 'R'].map(s => { const w = new THREE.Quaternion(); this.bones[this.at[s + 'Eye']].getWorldQuaternion(w).invert(); return [s, [new THREE.Vector3(0, 1, 0).applyQuaternion(w), new THREE.Vector3(1, 0, 0).applyQuaternion(w)]]; }));
  }
  /** clothing colours, or none for the cloth as photographed */
  wear(top, leg) { const c = new THREE.Color(); for (const [u, v, r] of [[WEAR.top, top, .50], [WEAR.leg, leg, .035]]) { if (v) { c.set(v); u.value.set(c.r, c.g, c.b, r); } else u.value.w = 0; } }
  async folds() { const [b, h] = await Promise.all([texture('body-n-1024.webp'), texture('head-n-1024.webp')]); this.normals(b, h); }
  normals(b, h) { this.mats[0].normalMap = b; this.mats[1].normalMap = h; this.mats[0].normalScale.set(1, 1); this.mats[1].normalScale.set(.9, .9); this.mats.forEach(m => { m.needsUpdate = true; }); }
  round() { const once = refine(this.data), F = this.bones.map(b => /Finger/.test(b.name) ? 1 : 0), n = once.kind.length, part = new Uint8Array(n); // fingers are seen from very close on a wheel or a cup: round them twice
    for (let i = 0; i < n; i++) { let w = 0; for (let c = 0; c < 4; c++) w += F[once.si[i * 4 + c]] * once.sw[i * 4 + c]; part[i] = w > 90 ? 1 : 0; } const g = buffer(supple(refine(once, part), F)), old = this.mesh.geometry; this.mesh.geometry = g; old.dispose(); this.fine = true; }
  async sharp(aniso) {
    const [b, h] = await Promise.all([texture('body-2048.webp', 1, aniso), texture('head-2048.webp', 1, aniso)]); [this.mats[0].map, b].forEach((t, i) => i || t.dispose()); this.mats[1].map.dispose(); this.mats[0].map = b; this.mats[1].map = h;
    const [bn, hn] = await Promise.all([texture('body-n-2048.webp', 0, aniso), texture('head-n-2048.webp', 0, aniso)]); this.mats[0].normalMap?.dispose(); this.mats[1].normalMap?.dispose(); this.normals(bn, hn); this.crisp = true;
  }
  /** put the in-between bones where the real ones ask for them */
  joints() { const B = this.bones; this.extra.set(i => B[i].quaternion.toArray(), (i, q) => this.more[i - this.extra.n0].quaternion.fromArray(q)); }
  /** copy the mover's pose on, then hands, eyes and lids */
  pose(mv, motion, dt) {
    if (!this.map) this.map = mv.B.map(b => this.bones[this.at[b]]);
    for (let i = 0; i < mv.n; i++) this.map[i].quaternion.fromArray(mv.lq[i]); this.map[0].position.fromArray(mv.wp[0]);
    // each hand has its own business: hanging, running, on a wheel, round a cup
    const v = mv.speed, run = mv.grip === undefined ? Math.max(0, Math.min(1, (v - 1.5) / 1.6)) : 0, e = 1 - Math.exp(-dt * 9), t = this.age = (this.age || 0) + dt; for (const [j, s] of [[0, -1], [1, 1]]) {
      const g = mv.grip ?? 0, held = j && this.holding ? this.holding : null, key = held ? 'h' + held : g > 1.25 ? 'bar' : run > .02 ? 'run' : 'rest', Q = key === 'run' ? null : SETS[key + j] ||= turns(held ? shape(held) : g > 1.25 ? round(BAR) : REST, s); const A = SETS['rest' + j] ||= turns(REST, s), B = SETS['run' + j] ||= turns(RUN, s);
      for (let i = 0; i < 15; i++) { const b = this.fing[j * 15 + i]; if (Q) this.q.fromArray(Q[i]); else this.q.fromArray(A[i]).slerp(q1.fromArray(B[i]), run); if (!held && i % 3 < 2) this.q.multiply(q1.setFromAxisAngle(ZED, .035 * Math.sin(t * (.5 + i * .043) + i * 1.7 + j * 2))); b.quaternion.slerp(this.q, e); }
    }
    this.joints();
    if ((this.blink -= dt) < -.18) this.blink = 1.2 + Math.random() * 3.8; const s = -this.blink, lid = s < 0 ? 0 : s < .06 ? s / .06 : 1 - (s - .06) / .12;
    if ((this.eyeT -= dt) < 0) { this.eyeT = .5 + Math.random() * 2.2; this.eye[2] = (Math.random() - .5) * .30; this.eye[3] = (Math.random() - .5) * .10; } for (let i = 0; i < 2; i++) this.eye[i] += (this.eye[i + 2] - this.eye[i]) * (1 - Math.exp(-dt * 30));
    for (const S of ['L', 'R']) {
      const i = this.at[S + 'EyeBlinkTop'], j = this.at[S + 'Eye']; this.bones[i].quaternion.copy(this.rest[i]).multiply(this.q.setFromAxisAngle(this.lid[S], .05 + Math.max(0, lid) * .48));
      this.bones[j].quaternion.copy(this.rest[j]).multiply(this.q.setFromAxisAngle(this.eyeAx[S][0], this.eye[0])).multiply(this.q.setFromAxisAngle(this.eyeAx[S][1], this.eye[1]));
    }
  }
}
