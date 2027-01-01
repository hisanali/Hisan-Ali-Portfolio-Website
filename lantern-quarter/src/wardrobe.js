// His clothes, up in the room over the bank: four outfits on hangers by the wall, two hats on the shelf above them, and a screen to change
// behind. What hangs there is what he puts on. Nothing is swapped where it can be seen: he carries one outfit in and brings the other out.
import * as THREE from '../vendor/three.module.js';
import { garment, HEADS, hats, loadLooks, LOOKS } from './person.js';
import { WARD } from './loft.js';
import { store } from './store.js';

const V = THREE.Vector3, Q = THREE.Quaternion, clamp = THREE.MathUtils.clamp, wrap = t => Math.atan2(Math.sin(t), Math.cos(t)), ease = k => k * k * (3 - 2 * k), step = (a, b, v) => ease(clamp((v - a) / (b - a), 0, 1)), UP = new V(0, 1, 0), EAST = Math.PI / 2;
const NECK = 0.052, STAND = 9.03, HATZ = -1.56, REACH = 8.92; // how far under the hook he takes hold; where he stands to it, and to the shelf
const IN = [[8.55, -2.70], [8.475, -3.55], [8.68, -4.0], [9.07, -4.03]], a = new V(), b = new V(), c = new V(), q = new Q(), q2 = new Q(), M = new THREE.Matrix4(), N = new THREE.Matrix4();

/** A wooden hanger with a wire hook, and the trousers of the suit folded over its bar. */
export function hanger(neck, { wood, metal, cloth }, trousers) {
  const G = new THREE.Group(), add = (g, m, col) => { const C = new THREE.Color(col), n = g.attributes.position.count, k = new Float32Array(n * 3); for (let i = 0; i < n; i++) C.toArray(k, i * 3); g.setAttribute('color', new THREE.BufferAttribute(k, 3)); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; G.add(o); }, curve = (p, r, n, m, col) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v => new V(...v))), n, r, 10), m, col), y = neck - 0.035;
  curve([[0, y, 0], [0, -0.060, 0], [0.002, -0.034, 0], [0.016, -0.018, 0], [0.022, 0.001, 0], [0.014, 0.018, 0], [-0.003, 0.022, 0], [-0.017, 0.013, 0], [-0.021, -0.002, 0]], 0.0017, 40, metal, 0x8a8a86); add(new THREE.SphereGeometry(0.0026, 8, 6).translate(-0.021, -0.002, 0), metal, 0x8a8a86);
  curve([[-0.185, y - 0.085, 0.004], [-0.12, y - 0.045, 0], [-0.05, y - 0.012, 0], [0, y, 0], [0.05, y - 0.012, 0], [0.12, y - 0.045, 0], [0.185, y - 0.085, 0.004]], 0.009, 36, wood, 0x8a6a48); curve([[-0.172, y - 0.080, 0.002], [-0.168, y - 0.115, 0], [0, y - 0.118, 0], [0.168, y - 0.115, 0], [0.172, y - 0.080, 0.002]], 0.0055, 40, wood, 0x7c5e40);
  if (trousers) { // over the bar, both legs together, pressed along the crease
    const nu = 28, nv = 60, P = [], U = [], I = [], top = y - 0.111, L = 0.58; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const s = (j / nv - 0.5) * 2 * L, k = i / nu * Math.PI * 2, w = 0.106 + 0.012 * Math.abs(s) / L, fold = Math.sign(Math.cos(k)) * Math.pow(Math.abs(Math.cos(k)), 0.35), t = 0.0065 * Math.sin(k), r = 0.013, h = Math.abs(s) < r * 1.57 ? Math.cos(s / r) * r : -(Math.abs(s) - r * 1.57), z = Math.abs(s) < r * 1.57 ? Math.sin(s / r) * r : Math.sign(s) * (r + 0.004 * Math.sin(s * 9)), up = Math.abs(s) < r * 1.57 ? Math.cos(s / r) : 0, out = Math.abs(s) < r * 1.57 ? Math.sin(s / r) : Math.sign(s);
      P.push(fold * w + 0.002 * Math.sin(s * 17), top + h + t * up, z + t * out); U.push(i / nu * 0.5, s * 2); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const o = j * (nu + 1) + i; I.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); add(g, cloth, trousers); }
  return G;
}

export class Wardrobe {
  constructor(scene, room, hero, mats, doors, sound) {
    this.hero = hero; this.doors = doors; this.sound = sound; this.F = room.frame; this.back = this.F.clone().invert(); this.turn = Math.atan2(this.F.elements[8], this.F.elements[10]); this.G = new THREE.Group(); this.G.visible = false; scene.add(this.G); this.mats = mats;
    this.on = LOOKS.slice(1).map(l => l.id); this.worn = LOOKS[0].id; this.head = 'felt'; this.hand = { k: 0, at: new V(), dir: new V(1, 0, 0), lean: 0, twist: 0, nod: 0, short: 0 }; this.w = 0; this.fade = 0; this.eyeP = new V(); this.eyeT = new V(); this.swing = { x: 0, z: 0, vx: 0, vz: 0, was: new V(), v: new V() };
  }
  /** Brings the clothes in, once he is anywhere near them or has some of them on. */
  load(renderer, camera, scene) {
    return this.loading ??= loadLooks().then(async () => {
      this.things = {}; for (const l of LOOKS) { const g = garment(l.id), n = g.children[0].geometry.neck; g.add(hanger(n, this.mats, l.legs)); this.G.add(g); this.things[l.id] = g; g.wall = Math.min(...g.children.slice(0, 1).map(m => m.geometry.boundingBox?.min.z ?? 0)); }
      this.hats = hats(); for (const k of ['felt', 'cap']) { const m = this.hats[k], P = m.geometry.attributes.position; m.geometry.computeBoundingBox(); const B = m.geometry.boundingBox, mid = B.getCenter(new V()); let r = null; for (let i = 0; i < P.count; i++) if (Math.abs(P.getZ(i) - mid.z) < 0.035 && (!r || P.getX(i) < r.x)) r = new V().fromBufferAttribute(P, i); m.mid = mid; m.low = B.min.y - mid.y; m.grip = r.sub(mid); m.grip.x += 0.014; m.matrixAutoUpdate = false; this.G.add(m); }
      const [id, hat] = (store.get('lq.wear') || '').split('/'), l = LOOKS.find(o => o.id === id); if (l && (hat === '' || HEADS.some(h => h.id === hat))) this.settle(id, hat); this.rest(); this.built = true;
      if (renderer) { const was = this.G.visible; this.G.visible = true; await renderer.compileAsync(this.G, camera, scene).catch(() => { }); this.G.visible = was; }
    }).catch(() => { this.loading = null; });
  }
  /** Straight into these clothes, and the others on their pegs. */
  settle(id, hat) { if (id !== this.worn) { this.on[this.on.indexOf(id)] = this.worn; this.worn = id; } this.head = hat; this.hero.dress(id, hat); if (this.built) this.rest(); }
  peg(i, o = a) { return o.set(WARD.x, WARD.y - 0.012, WARD.pegs[i]); }
  shelf(k, o, r) { const m = this.hats[k]; o.set(WARD.shelf.x, WARD.shelf.y - m.low, WARD.shelf[k]); r?.identity(); return o; }
  /** Everything where it is kept: the outfits not worn on the pegs, the hats not worn on the shelf. */
  rest() {
    for (const l of LOOKS) { const g = this.things[l.id], i = this.on.indexOf(l.id); g.visible = i >= 0; if (i < 0) continue; g.position.copy(this.peg(i)).applyMatrix4(this.F); g.quaternion.setFromAxisAngle(UP, this.turn - EAST); }
    for (const k of ['felt', 'cap']) { const m = this.hats[k]; m.visible = this.head !== k; this.shelf(k, a, q); this.lay(m, a.applyMatrix4(this.F), q.setFromAxisAngle(UP, this.turn)); }
  }
  lay(m, p, r) { m.matrix.compose(p, r, b.set(1, 1, 1)).multiply(M.makeTranslation(-m.mid.x, -m.mid.y, -m.mid.z)); m.matrixWorldNeedsUpdate = true; }
  local(p) { return c.copy(p).applyMatrix4(this.back); }
  get busy() { return !!this.job; }
  /** What E does by the pegs. */
  near(p, yaw) { if (!this.built || this.job || this.doors.job) return null; const l = this.local(p); if (p.y < 1 && this.hero.mesh.position.y < 1 || l.x < 8.15 || l.x > 9.7 || l.z > -0.35 || l.z < -2.6 || Math.cos(yaw - this.turn - EAST) < 0.1) return null; const d = this.doors.list.find(o => o.room.id === 'lodge'); if (d && d.a > 0.02) return null; return this.act ??= { verb: 'Clothes', text: () => 'Change his clothes', use: () => this.open?.() }; }
  /** An outfit, or a hat, by its place in the list. */
  choose(kind, id) { if (!this.built || this.job) return false; if (kind === 'look' ? id === this.worn : id === this.head) return false; const w = kind === 'look' ? { id, hat: this.head } : { id: this.worn, hat: id }; this.want = w; this.hero.stock(w.id, w.hat); if (kind === 'hat') this.hero.stock(this.worn, ''); this.kind = kind; this.job = (kind === 'look' ? this.change(id) : this.crown(id)); this.lead = null; this.hero.hold = this.hand; this.hand.k = 0; this.cut = 0; this.stuck = 0; return true; }
  skip() { if (this.job && !this.cut) this.cut = 1; }

  // ---- the movements themselves, a frame at a time
  *walk(to, face, soon = 0) { // along these points; `soon`: begin whatever comes next that far from the end
    for (let i = 0; i < to.length; i++) { const last = i === to.length - 1, [x, z] = to[i]; for (;;) { const p = this.local(this.pl.pos), dx = x - p.x, dz = z - p.z, e = Math.hypot(dx, dz), turn = last && face !== null && e < 0.30 ? face : Math.atan2(dx, dz), off = Math.abs(wrap(turn + this.turn - this.pl.yaw)); if (last ? e < Math.max(0.035, soon) && (face === null || off < 0.35 || soon) : e < 0.20) break; const v = Math.min(1.55, last ? e * 5 + 0.05 : 9) / (e || 1); this.go(dx * v, dz * v, turn); this.stuck += this.dt; if (this.stuck > 9) this.skip(); yield; } }
  }
  go(vx, vz, yaw) { a.set(vx, 0, vz).transformDirection(this.F).multiplyScalar(Math.hypot(vx, vz)); this.lead = { vx: a.x, vz: a.z, yaw: yaw + this.turn }; }
  stay(yaw) { this.lead = { vx: 0, vz: 0, yaw: yaw + this.turn }; }
  *over(t, f, yaw = null, at = null) { for (let k = 0; k < 1;) { k = Math.min(1, k + this.dt / t); if (at) { const p = this.local(this.pl.pos), ex = at[0] - p.x, ez = at[1] - p.z; this.go(ex * 5, ez * 5, yaw); } else if (yaw !== null) this.stay(yaw); f(ease(k), k); yield; } }
  *change(id) {
    const i = this.on.indexOf(id), z = WARD.pegs[i], old = this.worn, H = this.hand, at = [STAND, z - 0.13], rustle = (v, r) => this.sound.play('page', v, { rate: r });
    yield* this.walk([at], EAST, 0.10); this.reach = { peg: i, k: 0 };
    yield* this.over(0.42, k => { H.k = k; H.nod = 0.22 * k; H.lean = 0.10 * k; }, EAST, at);
    this.held = id; this.swing.fresh = true; this.sound.play('handle', 0.35, { rate: 1.5 }); this.on[i] = null; // up off the peg, and back to his side
    yield* this.over(0.55, k => { this.reach.k = k; H.nod = 0.22 * (1 - k); H.lean = 0.10 * (1 - k); }, EAST, [at[0] - 0.22, at[1]]); rustle(0.22, 0.62);
    yield* this.walk(IN, EAST, 0.05);
    for (const [t, v, r] of [[0.35, 0.30, 0.55], [0.40, 0.24, 0.7], [0.30, 0.30, 0.5]]) { rustle(v, r); yield* this.over(t, () => { }, EAST, IN[3]); }
    this.hero.dress(id, this.head); this.worn = id; this.held = old; this.swing.fresh = true; rustle(0.2, 0.6);
    yield* this.walk([...IN.slice(0, 3).reverse(), [at[0] - 0.22, at[1]]], EAST, 0.06);
    yield* this.over(0.55, k => { this.reach.k = 1 - k; H.nod = 0.22 * k; H.lean = 0.10 * k; }, EAST, at);
    this.held = null; this.on[i] = old; this.rest(); this.sound.play('handle', 0.35, { rate: 1.35 });
    yield* this.over(0.40, k => { H.k = 1 - k; H.nod = 0.22 * (1 - k); H.lean = 0.10 * (1 - k); }, EAST);
  }
  *crown(id) {
    const H = this.hand, by = k => [REACH, WARD.shelf[k] - 0.21]; let at = by(this.head || id); yield* this.walk([at], EAST, 0.10); const off = this.head;
    if (off) { // his own hat first
      this.hat = { k: off, u: 1 }; yield* this.over(0.42, k => { H.k = k; }, EAST, at); this.hero.dress(this.worn, ''); this.head = ''; this.hat.on = true; yield* this.over(0.72, k => { this.hat.u = 1 - k; H.lean = 0.10 * k; H.nod = 0.12 * k; }, EAST, at); this.hat.on = false; this.rest(); this.sound.play('page', 0.12, { rate: 0.5 });
    }
    if (id) {
      at = by(id);
      if (off) { const from = off; yield* this.over(0.50, k => { this.hat = { k: id, u: 0, from, s: k }; H.k = 1 - 0.25 * Math.sin(Math.PI * k); }, EAST, at); this.hat = { k: id, u: 0 }; } else { this.hat = { k: id, u: 0 }; yield* this.over(0.42, k => { H.k = k; H.lean = 0.10 * k; H.nod = 0.12 * k; }, EAST, at); }
      this.hat.on = true; yield* this.over(0.78, k => { this.hat.u = k; H.lean = 0.10 * (1 - k); H.nod = 0.12 * (1 - k); }, EAST, at); this.hero.dress(this.worn, id); this.head = id; this.hat.on = false; this.rest();
    }
    const l = H.lean, n = H.nod; yield* this.over(0.40, k => { H.k = 1 - k; H.lean = l * (1 - k); H.nod = n * (1 - k); }, EAST);
  }

  /** Steers him while he is about it. */
  drive(dt, pl) {
    if (!this.job) return null; this.dt = dt; this.pl = pl; this.lead = null; if (this.cut) { this.cut += dt; this.fade = Math.min(1, this.fade + dt / 0.16); if (this.fade >= 1 && this.cut > 1.2) { this.end(pl, true); return null; } }
    if (this.job.next().done) { this.end(pl); return null; } return this.lead ?? { vx: 0, vz: 0, yaw: pl.yaw };
  }
  end(pl, hard) {
    if (hard) { this.settle(this.want.id, this.want.hat); const i = this.on.indexOf(null); if (i >= 0) this.on[i] = LOOKS.find(l => l.id !== this.worn && !this.on.includes(l.id)).id; a.set(STAND - 0.1, 0, HATZ).applyMatrix4(this.F); pl.pos.x = a.x; pl.pos.z = a.z; pl.vel.set(0, 0, 0); pl.yaw = this.turn + EAST; for (const o of this.hero.cloths) o.fresh = true; }
    this.job = this.held = this.reach = this.hat = null; this.cut = 0; const H = this.hand; H.brim = false; H.k = H.lean = H.nod = H.twist = 0; this.hero.hold = this.doors.hand; this.rest(); store.set('lq.wear', this.worn + '/' + this.head); this.done?.();
  }
  reset() { if (this.job) { this.job = null; this.settle(this.want.id, this.want.hat); const i = this.on.indexOf(null); if (i >= 0) this.on[i] = LOOKS.find(l => l.id !== this.worn && !this.on.includes(l.id)).id; this.job = this.held = this.reach = this.hat = null; this.hand.k = 0; this.hero.hold = this.doors.hand; this.rest(); } this.w = this.fade = this.cut = 0; }
  /** Where his hand goes this frame, set once he stands where he will stand and before the arm is worked out. */
  aim(dt, pl) {
    if (!this.job) return; const H = this.hand, y = pl.yaw; q.setFromAxisAngle(UP, y);
    if (this.reach) { const k = this.reach.k, to = b.set(-0.335 + 0.125 * step(-2.55, -3.15, this.local(this.hero.mesh.position).z), 1.405, 0.40).applyQuaternion(q).add(this.hero.mesh.position), from = this.peg(this.reach.peg).applyMatrix4(this.F); from.y -= NECK; H.at.lerpVectors(from, to, k); H.at.y += 0.05 * Math.sin(Math.PI * Math.min(1, k * 1.6)) * (k < 0.625 ? 1 : 0); H.dir.set(0, 0, 1).applyQuaternion(q); }
    else if (this.hat) { const h = this.hat; this.brim(h, a, q); H.at.copy(this.hats[h.k].grip).applyQuaternion(q).add(a); H.dir.set(1, 0, 0).applyQuaternion(q); if (h.from) { const g = { k: h.from, u: 0 }; this.brim(g, a, q); a.add(c.copy(this.hats[h.from].grip).applyQuaternion(q)); H.at.lerpVectors(a, H.at, h.s); H.at.addScaledVector(H.dir, -0.05 * Math.sin(Math.PI * h.s)); }
      { const B = this.hero.bones[this.hero.rig.at.RUpperArm].matrixWorld; b.subVectors(H.at, c.setFromMatrixPosition(B)).normalize(); H.dir.multiplyScalar(0.35).addScaledVector(b, 0.8).normalize(); } } /* the hand goes on up the line of the arm: fingers over the brim, wrist straight */
    H.brim = !!this.hat;
  }
  /** The hat between the shelf, u = 0, and his head, u = 1. */
  brim(h, p, r) {
    const m = this.hats[h.k], R = this.hero.rig, B = this.hero.bones[R.at.Head]; this.shelf(h.k, p).applyMatrix4(this.F); r.setFromAxisAngle(UP, this.turn); if (h.u <= 0) return; N.copy(B.matrixWorld).multiply(M.copy(R.restW[R.at.Head]).invert()); const e = N, k = h.u; b.copy(m.mid).applyMatrix4(e); q2.setFromRotationMatrix(M.extractRotation(e)); p.lerp(b, k); r.slerp(q2, k);
    p.y += 0.15 * Math.sin(Math.PI * Math.pow(k, 1.5)); // over the brow and down on to it, not through it
  }
  /** What he carries goes where the hand has got to. */
  after(dt) {
    if (!this.built) return; const H = this.hand, S = this.swing, pos = this.hero.mesh.position; this.G.visible = this.G.position.distanceTo(pos) >= 0 && a.set(8, 0, -2).applyMatrix4(this.F).distanceTo(pos) < 16; if (!this.job) return;
    if (this.held) { const g = this.things[this.held]; for (const l of LOOKS) if (l.id !== this.held && !this.on.includes(l.id)) this.things[l.id].visible = false; g.visible = true;
      if (S.fresh) { S.was.copy(H.at); S.v.set(0, 0, 0); S.x = S.z = S.vx = S.vz = 0; S.fresh = false; } const vx = (H.at.x - S.was.x) / Math.max(dt, 1e-3), vz = (H.at.z - S.was.z) / Math.max(dt, 1e-3), ax = clamp((vx - S.v.x) / Math.max(dt, 1e-3), -12, 12), az = clamp((vz - S.v.z) / Math.max(dt, 1e-3), -12, 12); S.v.set(vx, 0, vz); S.was.copy(H.at); for (const [o, w, acc] of [['x', 'vx', ax], ['z', 'vz', az]]) { S[w] += (-S[o] * 26 - S[w] * 5 - acc * 0.55) * dt; S[o] = clamp(S[o] + S[w] * dt, -0.30, 0.30); }
      const k = this.reach.k, n = Math.min(1, k * 1.15); q.setFromAxisAngle(UP, this.hero.mesh.rotation.y + Math.PI + ease(n) * EAST); if (k <= 0) q.setFromAxisAngle(UP, this.turn - EAST); q2.setFromUnitVectors(a.set(0, -1, 0), b.set(S.x * k, -1, S.z * k).normalize()); g.quaternion.copy(q2).multiply(q); g.position.copy(H.at).add(a.set(0, NECK, 0).applyQuaternion(q2)); }
    if (this.hat?.on) { const m = this.hats[this.hat.k]; m.visible = true; this.brim(this.hat, c, q); this.lay(m, c.clone(), q); }
  }
  /** The eye stands back in the room while he changes, and swings round so the screen is always between. Laid over the usual view, so it comes and goes softly. */
  eye(dt, camera, narrow) {
    this.w = clamp(this.w + dt / (this.job ? 0.7 : -0.7), 0, 1); if (!this.job && this.fade > 0) this.fade = Math.max(0, this.fade - dt / 0.3); if (this.w <= 0) return 0; const l = this.local(this.hero.mesh.position), s = step(-2.1, -3.5, l.z), hat = this.kind === 'hat';
    this.eyeP.set(6.75, 1.56, -1.15).lerp(a.set(8.72, 1.52, -0.74), s); this.eyeT.set(8.95, 1.12, -1.5).lerp(a.set(9.0, 1.02, -3.6), s); if (hat) { this.eyeP.set(7.35, 1.66, -0.80); this.eyeT.set(9.10, 1.56, -1.55); } if (narrow) this.eyeP.addScaledVector(b.subVectors(this.eyeP, this.eyeT).setY(0).normalize(), s > 0.5 ? 0 : 0.5); this.eyeP.applyMatrix4(this.F); this.eyeT.applyMatrix4(this.F);
    M.lookAt(this.eyeP, this.eyeT, UP); q.setFromRotationMatrix(M); const k = ease(this.w); camera.position.lerp(this.eyeP, k); { const p = this.hero.mesh.position, dx = camera.position.x - p.x, dz = camera.position.z - p.z, d = Math.hypot(dx, dz) || 1e-3, need = 0.72 - d; /* round him, never through him */ if (need > 0 && k < 1) { b.subVectors(this.eyeP, p).setY(0).normalize(); const s = dx * b.z - dz * b.x < 0 ? -1 : 1, w = need / 0.72; let X = dx / d + s * b.z * w, Z = dz / d - s * b.x * w; const l = Math.hypot(X, Z) || 1; camera.position.x = p.x + X / l * 0.72; camera.position.z = p.z + Z / l * 0.72; } } camera.quaternion.slerp(q, k); return k;
  }
}
