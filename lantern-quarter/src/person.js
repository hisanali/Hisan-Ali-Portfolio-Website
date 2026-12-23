// People: skinned characters, motion-captured clips blended by speed, coats that swing, tints that vary.
import * as THREE from '../vendor/three.module.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { patch } from './gfx.js';

const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep, Q = THREE.Quaternion, V = THREE.Vector3;
export const MALE = ['bram', 'otto', 'milo', 'hugo', 'karl', 'emil', 'finn'], FEMALE = ['vera', 'nadia', 'tess', 'iris', 'june', 'lena'];
const COATABLE = new Set(['milo', 'hugo', 'emil', 'vera', 'tess', 'june', 'lena', 'iris']), sexOf = n => FEMALE.includes(n) ? 'f' : 'm';
export const APRON = ['bram', 'otto', 'emil', 'hugo', 'milo', 'iris', 'june', 'lena', 'vera', 'tess'];
const lib = { m: null, f: null, who: {} };

// alpha in the character sheets marks what may be dyed: 1 cloth, about 0.78 skin and hair, below 0.5 cut away
const DYE = {
  key: 'person', wrap: '0.42', pars: 'uniform vec3 uTint, uSkin;',
  color: `{ float cl = smoothstep(0.86,0.96,diffuseColor.a); diffuseColor.rgb *= mix(uSkin, uTint, cl); }`,
};
function dyed(src, tint = 0xffffff, skin = 0xffffff) {
  const m = new THREE.MeshStandardMaterial({ map: src.map, normalMap: src.normalMap, roughness: src.roughness, metalness: 0, alphaTest: 0.5 }); m.normalScale.copy(src.normalScale);
  return patch(m, { ...DYE, uniforms: { uTint: { value: new THREE.Color(tint) }, uSkin: { value: new THREE.Color(skin) } } });
}

// ---------------------------------------------------------------- loading
export async function loadPeople(step) {
  const L = new GLTFLoader(), url = n => new URL(`../assets/${n}.glb`, import.meta.url).href, all = ['clips-m', 'clips-f', 'wardrobe-m', 'wardrobe-f', 'courier', ...MALE, ...FEMALE]; let n = 0;
  const get = async k => { const g = await L.loadAsync(url(k)); step?.(++n / all.length); return g; }, G = Object.fromEntries(await Promise.all(all.map(async k => [k, await get(k)])));
  const meshes = g => { const o = {}; g.scene.traverse(m => { if (m.isSkinnedMesh) { const t = m.material.map; for (const x of [t, m.material.normalMap]) if (x) x.anisotropy = 4; o[m.name] = m; } }); return o; };
  for (const s of ['m', 'f']) {
    const w = meshes(G['wardrobe-' + s]), sk = w.coat0.skeleton, names = sk.bones.map(b => b.name), par = sk.bones.map(b => sk.bones.indexOf(b.parent));
    const rig = { names, par, inv: sk.boneInverses, at: Object.fromEntries(names.map((k, i) => [k, i])), rp: sk.bones.map(b => b.position.clone()), rq: new Float32Array(names.length * 4), core: names.findIndex(k => k.startsWith('Skirt')), wardrobe: w };
    sk.bones.forEach((b, i) => b.quaternion.toArray(rig.rq, i * 4)); rig.restW = sk.boneInverses.map(m => m.clone().invert()); rig.clips = {};
    for (const a of G['clips-' + s].animations) rig.clips[a.name] = readClip(a, rig);
    for (const k of ['stroll', 'walk', 'run']) rig.clips[k].off = footPhase(rig, rig.clips[k]);
    rig.leg = rig.rp[rig.at.Pelvis].y; lib[s] = rig;
  }
  for (const k of [...MALE, ...FEMALE]) lib.who[k] = meshes(G[k]);
  lib.courier = meshes(G.courier);
}
function readClip(a, rig) {
  const T = a.tracks[0].times, n = T.length, B = rig.core, q = new Float32Array(n * B * 4), p = new Float32Array(n * 3);
  for (let f = 0; f < n; f++) q.set(rig.rq.subarray(0, B * 4), f * B * 4);
  for (const t of a.tracks) { const [bone, prop] = t.name.split('.'), i = rig.at[bone]; if (i === undefined) continue; if (prop === 'position') p.set(t.values); else for (let f = 0; f < n; f++) for (let c = 0; c < 4; c++) q[(f * B + i) * 4 + c] = t.values[f * 4 + c]; }
  return { n, B, q, p, dur: T[n - 1], off: 0, name: a.name };
}
/** Where in the cycle the left foot reaches furthest forward, and how far a stride carries the body. */
function footPhase(rig, c) {
  const best = { at: 0 }, m = new THREE.Matrix4(), w = new THREE.Matrix4(), one = new V(1, 1, 1), chain = ['Pelvis', 'Spine', 'LThigh', 'LCalf', 'LFoot'].map(k => rig.at[k]); let lo = 9, hi = -9;
  for (let f = 0; f < c.n; f++) { w.identity(); for (const i of chain) w.multiply(m.compose(i === rig.at.Pelvis ? new V().fromArray(c.p, f * 3) : rig.rp[i], new Q().fromArray(c.q, (f * c.B + i) * 4), one)); const z = w.elements[14]; if (z > hi) { hi = z; best.at = f / (c.n - 1); } lo = Math.min(lo, z); }
  c.reach = hi - lo; return best.at;
}
/** Metres travelled in one full cycle, measured from the captured root motion. */
const STRIDE = { m: { stroll: 1.09, walk: 1.50, run: 2.36 }, f: { stroll: 1.30, walk: 1.60, run: 2.63 } };

// ---------------------------------------------------------------- props carried by hand
function basket(color) {
  const g = new THREE.Group(), wov = patch(new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.9 }), { key: 'prop' }), body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.125, 0.17, 16, 1, false), wov); body.scale.z = 0.72; body.position.y = -0.33;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 6, 20), wov); rim.rotation.x = Math.PI / 2; rim.scale.y = 0.72; rim.position.y = -0.245; const h = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.009, 6, 18, Math.PI), wov); h.position.y = -0.25; h.scale.y = 1.45; g.add(body, rim, h);
  const fm = patch(new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), { key: 'prop' }), s = new THREE.IcosahedronGeometry(0.052, 2); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? 0.045 + (i % 3) * 0.032 : 0, f = new THREE.Mesh(s, fm); f.position.set(Math.cos(a) * r * 1.1, -0.235 + (i % 2) * 0.03, Math.sin(a) * r * 0.75); g.add(f); }
  g.traverse(o => { o.castShadow = true; }); g.scale.setScalar(0.84); return g;
}

// ---------------------------------------------------------------- one person
const tq = new Q(), tq2 = new Q(), tv = new V(), tv2 = new V(), tm = new THREE.Matrix4(), X = new V(), Y = new V(), Z = new V(), UP = new V(0, 1, 0), acc = new Float32Array(80 * 4), accP = new V();
const SHARE = new Map(); // geometry variants with hidden triangles left out
function cut(m, coat, hat) { // triangles are ordered: hidden by a coat, always seen, hidden by a hat
  const k = m.uuid + (coat ? 'c' : '') + (hat ? 'h' : ''); if (SHARE.has(k)) return SHARE.get(k); const g = m.geometry, o = new THREE.BufferGeometry(); for (const a in g.attributes) o.setAttribute(a, g.attributes[a]); o.setIndex(g.index); const s = coat ? m.userData.coat * 3 : 0, e = g.index.count - (hat ? m.userData.hat * 3 : 0); o.setDrawRange(s, e - s); SHARE.set(k, o); return o;
}
const SKIRT = 8;
export class Person {
  constructor(o) {
    const hero = o.who === 'courier', sex = hero ? 'm' : sexOf(o.who), R = this.rig = lib[sex], swing = hero || o.coat || o.apron; this.o = o; this.sex = sex; this.swing = !!swing;
    const n = swing ? R.names.length : R.core, bones = this.bones = []; for (let i = 0; i < n; i++) { const b = new THREE.Bone(); b.name = R.names[i]; b.position.copy(R.rp[i]); b.quaternion.fromArray(R.rq, i * 4); bones.push(b); if (R.par[i] >= 0) bones[R.par[i]].add(b); }
    this.mesh = new THREE.Group(); this.mesh.add(bones[0]); this.skeleton = new THREE.Skeleton(bones, R.inv.slice(0, n)); this.near = []; this.far = []; this.both = []; const sphere = new THREE.Sphere(new V(0, 0.95, 0), 1.3);
    const wear = (geo, mat, list) => { const s = new THREE.SkinnedMesh(geo, mat); s.bind(this.skeleton, new THREE.Matrix4()); s.boundingSphere = sphere; s.castShadow = s.receiveShadow = true; this.mesh.add(s); list.push(s); return s; };
    if (hero) { const c = lib.courier; for (const k of ['body', 'coat']) wear(c[k].geometry, lib.heroMat?.[k] ?? ((lib.heroMat ??= {})[k] = dyed(c[k].material)), this.both); }
    else {
      const w = lib.who[o.who], coat = !!o.coat, hat = !!o.hat, m = dyed(w.lod0.material, o.tint ?? 0xffffff, o.skin ?? 0xffffff); wear(cut(w.lod0, coat, hat), m, this.near); wear(cut(w.lod1, coat, hat), m, this.far); const W = R.wardrobe;
      if (coat) { const c = dyed(W.coat0.material, o.coat, o.coat); wear(W.coat0.geometry, c, this.near); wear(W.coat1.geometry, c, this.far); }
      if (o.apron) wear(W.apron.geometry, dyed(W.apron.material, o.apron, o.apron), this.both); if (hat) wear(W[o.hat === 'cap' ? 'cap' : 'hat'].geometry, dyed(W.hat.material, ...[1, 1].map(() => new THREE.Color(o.hatColor ?? 0x6a5a4a).multiplyScalar(5))), this.both);
    }
    this.lod(0); const h = o.height || 1; this.h = h; this.mesh.scale.set(h * (o.girth || 1), h, h * (o.girth || 1));
    this.b = { hips: this.mount('Pelvis'), chest: this.mount('Spine2'), head: this.mount('Head') }; this.act = o.act || 'free'; this.t = Math.random() * 40; this.phase = Math.random(); this.speed = 0; this.turn = 0; this.look = 0; this._look = 0; this.reach = 0; this.lean = 0; this.stepped = false; this.wloc = 0; this.blink = 2; this.talking = 0; this.fade = 1; this.clip = null; this.prev = null;
    if (o.basket) { this.prop = basket(o.basket); this.mesh.add(this.prop); }
    this.sk = Array.from({ length: SKIRT }, () => [new V(), new V()]); this.skv = Array.from({ length: SKIRT }, () => [new V(), new V()]); this.W = R.names.slice(0, n).map(() => ({ p: new V(), q: new Q() })); this.fresh = true;
  }
  /** A group whose axes are the character's own (x left, y up, z forward), carried by a bone. */
  mount(bone) { const i = this.rig.at[bone], g = new THREE.Group(); g.quaternion.setFromRotationMatrix(this.rig.restW[i]).invert(); this.bones[i].add(g); return g; }
  lod(d) { const f = d > (this.isFar ? 8 : 9); if (f === this.isFar) return; this.isFar = f; for (const m of this.near) m.visible = !f; for (const m of this.far) m.visible = f; }
  shadow(on) { if (on === this.sh) return; this.sh = on; this.mesh.traverse(m => { if (m.isMesh) m.castShadow = on; }); }
  add(c, u, w) { // accumulate a sampled clip
    if (w < 1e-3) return; const f = clamp(u, 0, 1) * (c.n - 1), a = Math.min(c.n - 2, f | 0), k = f - a, B = c.B, q = c.q; let i = a * B * 4, j = i + B * 4; const e = B * 4;
    for (let o = 0; o < e; o += 4, i += 4, j += 4) { const x = q[i] + (q[j] - q[i]) * k, y = q[i + 1] + (q[j + 1] - q[i + 1]) * k, z = q[i + 2] + (q[j + 2] - q[i + 2]) * k, v = q[i + 3] + (q[j + 3] - q[i + 3]) * k, s = acc[o] * x + acc[o + 1] * y + acc[o + 2] * z + acc[o + 3] * v < 0 ? -w : w; acc[o] += x * s; acc[o + 1] += y * s; acc[o + 2] += z * s; acc[o + 3] += v * s; }
    const p = c.p; i = a * 3; accP.x += (p[i] + (p[i + 3] - p[i]) * k) * w; accP.y += (p[i + 1] + (p[i + 4] - p[i + 1]) * k) * w; accP.z += (p[i + 2] + (p[i + 5] - p[i + 2]) * k) * w;
  }
  idleClip() {
    const c = this.rig.clips, r = Math.random(); switch (this.act) { case 'work': return c.table; case 'talk': return r < 0.4 ? c.talk : r < 0.75 ? c.talk2 : c.listen; case 'listen': return r < 0.6 ? c.listen : c.idle; case 'browse': return r < 0.4 ? c.think : r < 0.8 ? c.lookabout : c.idle; case 'sit': return c.sit; default: return r < 0.7 ? c.idle : c.lookabout; }
  }
  /** speed m/s; turn rad/s; advances and writes the pose. */
  pose(dt, speed, turn = 0, grade = 0) {
    const R = this.rig, c = R.clips, S = STRIDE[this.sex], sp = this.speed = damp(this.speed, speed, 12, dt), v = sp / this.h; this.t += dt; this.turn = damp(this.turn, turn, 8, dt); acc.fill(0); accP.set(0, 0, 0);
    // ---- standing: pick clips and crossfade between takes
    if (!this.clip || this.lastAct !== this.act || this.ct > this.clip.dur * this.loops) { const nx = this.idleClip(); this.prev = this.clip; this.pt = this.ct || 0; this.clip = nx; this.ct = this.prev ? 0 : Math.random() * nx.dur; this.loops = nx.dur < 5 ? 2 : 1; this.fade = this.prev ? 0 : 1; this.lastAct = this.act; }
    this.ct += dt * (this.o.pace || 1); this.pt += dt; this.fade = Math.min(1, this.fade + dt / 0.55); const wl = this.wloc = smooth(v, 0.05, 0.62), ws = 1 - wl, k = this.fade * this.fade * (3 - 2 * this.fade);
    if (ws > 0) { const r = Math.min(1, this.reach); this.add(this.clip, (this.ct % this.clip.dur) / this.clip.dur, ws * k * (1 - r)); if (k < 1) this.add(this.prev, (this.pt % this.prev.dur) / this.prev.dur, ws * (1 - k) * (1 - r)); if (r > 0) this.add(c.take, 0.5 * r, ws * r); }
    // ---- moving: neighbours in speed, feet in phase
    if (wl > 0) {
      const a = S.stroll / c.stroll.dur, b = S.walk / c.walk.dur, d = S.run / c.run.dur, run = smooth(v, b * 1.25, d * 0.92), wk = smooth(v, a, b) * (1 - run), st = (1 - run) - wk, cyc = (S.stroll * st + S.walk * wk + S.run * run) * clamp(v / (a * st + b * wk + d * run), 0.62, 1.34) ** 0.55; // longer strides before faster ones
      const p0 = this.phase; this.phase = (this.phase + dt * v / cyc) % 1; const ph = this.phase; this.add(c.stroll, (ph + c.stroll.off) % 1, wl * st); this.add(c.walk, (ph + c.walk.off) % 1, wl * wk); this.add(c.run, (ph + c.run.off) % 1, wl * run); this.run = run;
      const hit = x => (p0 <= x && ph > x) || (ph < p0 && (x >= p0 || x < ph)); this.stepped = v > 0.4 && (hit(0.03) || hit(0.53));
    } else { this.stepped = false; this.run = 0; }
    const bn = this.bones, B = R.core; for (let i = 0; i < B; i++) { const o = i * 4, l = 1 / (Math.hypot(acc[o], acc[o + 1], acc[o + 2], acc[o + 3]) || 1); bn[i].quaternion.set(acc[o] * l, acc[o + 1] * l, acc[o + 2] * l, acc[o + 3] * l); }
    bn[0].position.copy(accP); if (grade > 0) bn[0].position.y -= grade * 0.05 * wl;
    // ---- body leans into speed, turns and hills; head follows what interests it
    this.lean = damp(this.lean, wl * (0.02 + grade * 0.16) + (this.run || 0) * 0.05, 6, dt); tq.setFromEuler(EU.set(this.lean, 0, clamp(-this.turn * 0.028 * wl, -0.12, 0.12))); bn[0].quaternion.premultiply(tq);
    this._look = damp(this._look, clamp(this.look, -1.15, 1.15), 5, dt); const A = R.at; if (Math.abs(this._look) > 0.01) { tq.identity(); for (const n of ['Pelvis', 'Spine', 'Spine1', 'Spine2']) tq.multiply(bn[A[n]].quaternion); for (const [n, f] of [['Neck', 0.4], ['Head', 0.6]]) { const q = bn[A[n]].quaternion; tq2.setFromAxisAngle(UP, this._look * f); Z.set(0, 0, 0); q.premultiply(tq).premultiply(tq2).premultiply(TQ3.copy(tq).invert()); tq.multiply(q); } }
    // ---- lids and jaw
    if (!this.isFar) { this.blink -= dt; if (this.blink < 0) this.blink = 1.8 + Math.random() * 4; const l = this.blink < 0.16 ? Math.sin(this.blink / 0.16 * Math.PI) : 0; for (const n of ['LEyeBlinkTop', 'REyeBlinkTop']) { const i = A[n]; if (i !== undefined) { tv.copy(R.rp[i]); const d = this.lid ??= new V(0, -1, 0).applyQuaternion(tq.setFromRotationMatrix(R.restW[A.Head]).invert()); bn[i].position.copy(tv).addScaledVector(d, l * 0.0085); } } this.talking = damp(this.talking, this.speak ? 1 : 0, 8, dt); if (this.talking > 0.02) { const j = bn[A.MJaw]; if (j) j.quaternion.multiply(tq.setFromAxisAngle(Z.set(0, 0, 1), -this.talking * 0.05 * (1 + Math.sin(this.t * 13) * Math.sin(this.t * 5.1)))); } }
    if (this.swing || this.prop) this.fk(); if (this.swing) this.skirt(Math.min(dt, 0.05), sp);
    if (this.prop) { const h = this.W[A.LHand]; this.prop.position.copy(h.p).add(tv.set(0, -0.055, 0.01).applyQuaternion(IDQ)); this.prop.rotation.set(Math.sin(this.phase * 12.566) * 0.05 * wl, 0.35, Math.sin(this.phase * 6.283) * 0.04 * wl); }
  }
  fk() { const R = this.rig, W = this.W, bn = this.bones; for (let i = 0; i < R.core; i++) { const p = R.par[i], w = W[i]; if (p < 0) { w.p.copy(bn[i].position); w.q.copy(bn[i].quaternion); } else { w.q.multiplyQuaternions(W[p].q, bn[i].quaternion); w.p.copy(bn[i].position).applyQuaternion(W[p].q).add(W[p].p); } } }
  /** Eight hanging chains round the hips: gravity and drag, pushed clear of the legs, eased towards their neighbours. */
  skirt(dt, sp) {
    const R = this.rig, W = this.W, A = R.at, pel = W[A.Pelvis], n0 = R.core, sit = this.act === 'sit', legs = [[A.LThigh, A.LCalf, 0.098, 0.074], [A.LCalf, A.LFoot, 0.074, 0.062], [A.RThigh, A.RCalf, 0.098, 0.074], [A.RCalf, A.RFoot, 0.074, 0.062]], pinv = PINV.copy(pel.q).multiply(tq2.setFromRotationMatrix(R.restW[A.Pelvis]).invert()); // pelvis turn since rest
    const hang = HANG.copy(pinv).slerp(IDQ, 0.55), base = R.restW[A.Pelvis].elements, L1 = R.L1 ??= Math.abs(R.restW[n0].elements[13] - R.restW[n0 + 1].elements[13]), L2 = R.L2 ??= this.sex === 'm' ? 0.30 : 0.30, flow = clamp(sp * 0.032, 0, 0.16), top = this.top ??= Array.from({ length: SKIRT }, () => new V());
    for (let k = 0; k < SKIRT; k++) {
      const a = R.restW[n0 + k * 2].elements, m = R.restW[n0 + k * 2 + 1].elements, ox = a[12], oz = a[14] - base[14]; top[k].set(ox, a[13] - base[13], oz).applyQuaternion(pinv).add(pel.p); const [p1, p2] = this.sk[k], [v1, v2] = this.skv[k];
      // where the cloth would hang by itself
      X.set(m[12] - a[12], m[13] - a[13], m[14] - a[14]).applyQuaternion(hang).add(top[k]); X.z -= flow * 0.55; Y.set((m[12] - a[12]) * 1.0, -L2, (m[14] - a[14]) * 1.0).applyQuaternion(hang).add(X); Y.z -= flow; Y.x += clamp(this.turn * 0.02, -0.07, 0.07); if (this.run) { Y.y += Math.abs(Math.sin(this.phase * 12.566)) * 0.03 * this.run; Y.z += Math.sin(this.phase * 12.566 + k) * 0.03 * this.run; } Y.x += Math.sin(this.t * 1.1 + k) * 0.004;
      if (this.fresh) { p1.copy(X); p2.copy(Y); v1.set(0, 0, 0); v2.set(0, 0, 0); }
      for (const [p, w, t, s] of [[p1, v1, X, 190], [p2, v2, Y, 110]]) { w.addScaledVector(tv.subVectors(t, p), s * dt).multiplyScalar(Math.exp(-13 * dt)); p.addScaledVector(w, dt); }
    }
    this.fresh = false;
    for (let it = 0; it < 3; it++) {
      for (let k = 0; k < SKIRT; k++) {
        const [p1, p2] = this.sk[k], ot = ODIR.set(R.restW[n0 + k * 2].elements[12], 0, R.restW[n0 + k * 2].elements[14] - base[14]).normalize();
        for (const [a, b, ra, rb] of legs) { push(p1, W[a].p, W[b].p, ra, rb, ot, 1); MID.lerpVectors(p1, p2, 0.5); X.copy(MID); if (push(MID, W[a].p, W[b].p, ra, rb, ot, 1)) { MID.sub(X); p1.add(MID); p2.addScaledVector(MID, 1.1); } push(p2, W[a].p, W[b].p, ra, rb, ot, 1); }
        if (sit) { p1.set(top[k].x * 1.05, top[k].y - 0.02 - (ot.z < 0 ? 0.12 : 0), top[k].z + (ot.z > -0.3 ? 0.26 : 0)); p2.set(p1.x * 1.1, p1.y - 0.22, p1.z + (ot.z > -0.3 ? 0.14 : 0)); }
        X.subVectors(p1, top[k]).setLength(L1); p1.addVectors(top[k], X); X.subVectors(p2, p1).setLength(L2); p2.addVectors(p1, X);
      }
      if (it < 2) for (let j = 0; j < 2; j++) for (let k = 0; k < SKIRT; k++) { // neighbours share the strain
        const p = this.sk[k][j], a = this.sk[(k + 1) % SKIRT][j], b = this.sk[(k + 7) % SKIRT][j], ta = top[(k + 1) % SKIRT], tb = top[(k + 7) % SKIRT]; X.addVectors(a, b).sub(ta).sub(tb).multiplyScalar(0.5).add(top[k]); p.lerp(X, 0.24);
      }
    }
    const pq = tq2.copy(pel.q).invert(); for (let k = 0; k < SKIRT; k++) {
      const [p1, p2] = this.sk[k], ba = this.bones[n0 + k * 2], bb = this.bones[n0 + k * 2 + 1], E = R.restW[n0 + k * 2].elements; ODIR.set(E[8], E[9], E[10]).applyQuaternion(pinv); // outward
      frame(top[k], p1, ODIR, TQ3); ba.quaternion.multiplyQuaternions(pq, TQ3); ba.position.copy(top[k]).sub(pel.p).applyQuaternion(pq); frame(p1, p2, ODIR, tq); bb.quaternion.copy(TQ3).invert().multiply(tq); bb.position.copy(tv.subVectors(p1, top[k])).applyQuaternion(TQ3.invert());
    }
  }
}
const EU = new THREE.Euler(), TQ3 = new Q(), IDQ = new Q(), PINV = new Q(), HANG = new Q(), ODIR = new V(), MID = new V();
/** Basis with y up the cloth and z outwards. */
function frame(a, b, out, q) { Y.subVectors(a, b).normalize(); X.crossVectors(Y, out).normalize(); Z.crossVectors(X, Y); return q.setFromRotationMatrix(tm.makeBasis(X, Y, Z)); }
function push(p, a, b, ra, rb, out) { // keep a cloth point outside a tapered limb, biased outwards
  tv.subVectors(b, a); const t = clamp(tv2.subVectors(p, a).dot(tv) / tv.lengthSq(), 0, 1), r = ra + (rb - ra) * t + 0.036; tv.multiplyScalar(t).add(a); tv2.subVectors(p, tv); const depth = tv2.dot(out), side2 = Math.max(0, tv2.lengthSq() - depth * depth), lim = r * r - side2; if (lim <= 0) return false; const need = Math.sqrt(lim); if (depth >= need) return false; p.addScaledVector(out, Math.min(0.5, need - depth)); return true;
}
export const PLAYER = { who: 'courier' };

// ---------------------------------------------------------------- casting
const TINTS = [0xffffff, 0xd8c8b0, 0xb8c4c8, 0xe0b098, 0xb4b89a, 0xc8b0bc, 0xa8a49c, 0xf0d8b0], COATS = [0x4a4e54, 0x5e4a3a, 0x3c4a5c, 0x6a3e34, 0x5a5c44, 0x8a7050, 0x3e3c3a, 0x74685a, 0x4c5a56], FELTS = [0x2c2622, 0x3e342a, 0x2a2e34, 0x4a3a2c, 0x35302e], SKINS = [0xffffff, 0xffffff, 0xf2e2d6, 0xd2beb0, 0xa8978a, 0x847468];
let deck = [];
export function randomLook(r, pool) {
  if (!deck.length) { deck = [...MALE, ...FEMALE, ...MALE.slice(0, 5), 'nadia', 'tess', 'iris']; for (let i = deck.length - 1; i > 0; i--) { const j = r.int(0, i); [deck[i], deck[j]] = [deck[j], deck[i]]; } }
  if (pool) { const i = deck.findIndex(n => pool.includes(n)); if (i >= 0) deck.push(...deck.splice(i, 1)); else deck.push(r.pick(pool)); }
  const who = deck.pop(), m = sexOf(who) === 'm', o = { who, tint: r.pick(TINTS), skin: r.pick(SKINS), height: r.range(0.95, 1.04), girth: r.range(0.97, 1.08), pace: r.range(0.9, 1.1) };
  if (COATABLE.has(who) && r.chance(0.62)) o.coat = r.pick(COATS); if (m ? r.chance(0.6) : who !== 'nadia' && who !== 'lena' && r.chance(0.22)) { o.hat = m && r.chance(0.45) ? 'cap' : 'felt'; o.hatColor = r.pick(FELTS); }
  return o;
}
