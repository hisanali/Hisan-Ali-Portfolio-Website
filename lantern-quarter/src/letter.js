// The second errand: a letter for a house where nobody has lived for thirty years, and the bell on the way there that nobody rings.
import * as THREE from '../vendor/three.module.js';
import { BELL, HOUSE, house } from './chapel.js';
import { SELLER } from './drowned.js';
import { basis } from './doors.js';
import { setLamp, U } from './gfx.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, a = new V(), b = new V(), c = new V(), M = new THREE.Matrix4(), N = new THREE.Matrix4(), q = new Q(), clamp = (x, l, h) => Math.max(l, Math.min(h, x)), ease = t => t * t * (3 - 2 * t), ONE = new V(1, 1, 1);

/** A ton of bronze on two pins. It is swung, not posed: the wheel, the rope and the clapper all follow from its angle, and it sounds when the clapper meets it. */
export class Bell {
  constructor(D, statics) { const of = n => statics.filter(m => m.userData.tag === n); this.m = { bell: of('drbell'), clap: of('drclap'), line: of('drline'), rope: of('drrope') }; this.a = 0; this.v = 0; this.c = 0; this.w = 0; this.x = 0; this.xv = 0; this.on = 0; this.hits = 0; this.pose(); }
  /** Set it going for so many strokes. */
  ring(n) { this.on = n; if (Math.abs(this.v) < 0.05) this.v = 0.30; }
  pose() {
    const B = BELL, put = (l, m) => { for (const o of l) { o.matrix.copy(m); o.matrixWorldNeedsUpdate = true; } }; M.makeRotationZ(this.a).setPosition(B.x, B.y, B.z); put(this.m.bell, M); a.set(0, B.clap, 0).applyMatrix4(M); put(this.m.clap, N.makeRotationZ(this.c).setPosition(a));
    const y = B.sally + B.R * this.a, len = B.y - B.sally, X = B.x + B.R, Z = B.z + B.wheel; q.setFromAxisAngle(c.set(0, 0, 1), this.x); put(this.m.line, N.compose(a.set(X, B.y, Z), q, b.set(1, (B.y - y) / len, 1))); a.set(Math.sin(this.x) * (B.y - y), -Math.cos(this.x) * (B.y - y), 0).add(b.set(X, B.y, Z)); q.setFromAxisAngle(c, this.x * 1.6); put(this.m.rope, N.compose(a, q, ONE));
  }
  step(dt, hit) {
    if (!this.on && Math.abs(this.v) + Math.abs(this.a) < 0.004) { this.a = this.v = 0; this.c *= 0.98; return; }
    const n = Math.ceil(dt * 240), h = dt / n, G = 9.8, W = PI * 1.04; for (let i = 0; i < n; i++) {
      const E = 0.5 * this.v * this.v + W * W * (1 - Math.cos(this.a)), top = W * W * (1 - Math.cos(0.95)), push = this.on > 0 ? clamp((top - E) * 0.9, 0, 1.5) * Math.sign(this.v) : -0.34 * this.v; const acc = -W * W * Math.sin(this.a) + push - 0.02 * this.v; this.v += acc * h; this.a += this.v * h;
      const L = 0.70; this.w += (-G / L * Math.sin(this.c) + acc * Math.cos(this.a - this.c) * 0.20 - 0.12 * this.w) * h; this.c += this.w * h; const r = this.c - this.a, s = Math.sign(r); if (Math.abs(r) > 0.465) { const rel = (this.w - this.v) * s; this.c = this.a + 0.465 * s; if (rel > 0) { this.w = this.v - 0.18 * rel * s; if (rel > 0.55) { this.hits++; if (this.on > 0) this.on--; hit?.(clamp(rel / 1.7, 0.2, 1)); } } }
      this.xv += (-2.6 * this.x - 0.5 * this.xv + 0.020 * this.v) * h; this.x += this.xv * h;
    }
  }
}

/** What is said. */
const SAY = [
  { name: 'The candle seller', say: ['You carry letters. Good. This one came down on the evening boat, and nobody here will take it.', 'It is for the sexton’s house, out past the chapel. Nobody has lived there for thirty years.', 'But tonight there is a light in the window. Put it on the table, courier, and do not wait about.'], last: 'Take the letter' },
  { name: 'The answer', say: ['“Thank you. It is a long time since anyone wrote.”', '“Tell them the bell still turns sweetly. I see to it every night.”', '“Please leave the lamp. I am not done reading.”'], last: 'Take it' },
  { name: 'The candle seller', say: ['An answer? Give it here…', 'That is my father’s hand. He rang that bell for forty years.', 'We buried him thirty years ago this winter. Take a candle for the way home, courier. Take two.'], last: 'Goodnight' },
];
const GOAL = [
  { text: 'Speak to the candle seller', hint: 'Candle Corner, over the planks from the stairs' },
  { text: 'Take the letter to the sexton’s house', hint: 'Down Chapel Lane, through the gate, and out past the bell tower' },
  { text: 'Leave the letter on the table', hint: 'The door is open' },
  { text: 'Wait', hint: '' },
  { text: 'There is something on the table', hint: 'The letter has been opened' },
  { text: 'Take the answer to the candle seller', hint: 'Back the way you came' },
];
const TS = SELLER.T + 0.0005, LETTER = { at: new V(SELLER.x - 0.735, TS, SELLER.z - 0.44), yaw: -PI / 2 + 0.16 }, TABLE = { at: house(...HOUSE.letter, HOUSE.T + 0.0005), yaw: PI / 2 + 0.10 }, SHEET = { at: house(HOUSE.letter[0] + 0.06, HOUSE.letter[1] + 0.02, HOUSE.T + 0.004), yaw: PI / 2 - 0.12 };
const STAND = { seller: [SELLER.x - 1.18, SELLER.z - 0.40, PI / 2], door: [HOUSE.x + 0.18, HOUSE.z - 3.04, -PI / 2], table: [HOUSE.x + HOUSE.letter[1] + 0.51, HOUSE.z - HOUSE.letter[0] + 0.04, -PI / 2] };

export class Letter {
  constructor(city, sound, hero, crowd) {
    this.D = city.drowned; this.F = this.D.flames; this.sound = sound; this.hero = hero; const of = n => city.statics.filter(m => m.userData.tag === n); this.bell = new Bell(this.D, city.statics); this.m = { door: of('drdoor'), shut: of('drlet'), torn: of('dropen'), sheet: of('drsheet'), wet: of('drwet') }; this.hand = { k: 0, at: new V(), dir: new V(1, 0, 0), lean: 0, twist: 0, nod: 0 };
    this.seller = { name: SAY[0].name, at: [SELLER.x - 0.9, SELLER.z], use: () => this.speak(this.step === 5 ? 2 : 0), text: () => 'Speak to the candle seller', verb: 'Speak' }; this.sellerAt = [SELLER.x, SELLER.z]; this.knock = { verb: 'Knock', text: () => 'Knock at the door', use: () => this.begin('knock') }; this.lay = { verb: 'Leave it', text: () => 'Leave the letter on the table', use: () => this.begin('lay') }; this.read = { verb: 'Read', text: () => 'Read what is there', use: () => this.speak(1) };
    // what a lamp does to an old net curtain, seen from the water; its chimney; and the steam off a cup
    { const [x, y, w, h] = HOUSE.win, v = 'varying vec2 u; varying float d; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(position,1.0); d=length(p.xyz); gl_Position=projectionMatrix*p; }', add = (g, f, side = THREE.FrontSide) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { k: { value: 1 }, uTime: U.uTime }, vertexShader: v, fragmentShader: f })); m.layers.enable(2); m.visible = false; city.drowned.flames.scene.add(m); return m; };
      this.net = add(new THREE.PlaneGeometry(w - 0.01, h - 0.01), 'uniform float k,uTime; varying vec2 u; varying float d; void main(){ vec2 q=u-vec2(0.30,0.30); float g=exp(-dot(q,q)*3.6); float f=0.90+0.10*sin(u.x*75.0+sin(u.y*5.0)*1.4); float n=0.95+0.05*sin(uTime*9.0)*sin(uTime*5.3); gl_FragColor=vec4(vec3(1.0,0.56,0.22)*(0.20+0.95*g)*f*n*k*exp(-d*0.018),1.0); }'); this.net.position.copy(house(x + w / 2, -0.43, y + h / 2)); this.net.rotation.y = PI / 2;
      this.glass = add(new THREE.LatheGeometry([[0.027, 0], [0.030, 0.02], [0.044, 0.06], [0.036, 0.105], [0.024, 0.15], [0.024, 0.205]].map(p => new THREE.Vector2(...p)), 24), 'uniform float k; varying vec2 u; varying float d; void main(){ float e=abs(fract(u.x*2.0)-0.5); gl_FragColor=vec4(vec3(1.0,0.72,0.40)*(0.05+0.10*k*(1.0-u.y)+0.07*smoothstep(0.42,0.5,e)),1.0); }', THREE.DoubleSide); this.glass.position.copy(house(...HOUSE.lamp, HOUSE.T + 0.193));
      this.steam = add(new THREE.PlaneGeometry(0.13, 0.30), 'uniform float k,uTime; varying vec2 u; varying float d; float w(vec2 p){ return 0.5+0.5*sin(p.x*9.0+sin(p.y*7.0-uTime*1.7)*1.6+uTime*0.4)*sin(p.y*11.0-uTime*2.6+sin(p.x*5.0+uTime*0.7)*1.5); } void main(){ float x=(u.x-0.5+0.10*u.y*sin(u.y*8.0-uTime*1.3))*2.0; float a=exp(-x*x*(9.0-5.0*u.y))*smoothstep(0.0,0.12,u.y)*pow(max(1.0-u.y,0.0),1.4)*w(u); gl_FragColor=vec4(vec3(1.0,0.86,0.68)*a*0.22*k,1.0); }', THREE.DoubleSide); this.steam.position.copy(this.D.house.cup).y += 0.13; }
    this.pos = new V(); this.cool = 12; this.reset();
  }
  reset() { this.step = 0; this.time = 0; this.act = null; this.t = 0; this.held = 0; this.what = 'shut'; this.door = 0; this.want = 0; this.wait = 0; this.gutter = 1; this.done = false; this.hand.k = 0; this.hand.lean = this.hand.twist = this.hand.nod = 0; this.state = null; this.lamp(1); this.show('shut', true); this.show('torn', false); this.show('sheet', false); this.show('wet', false); this.put('shut', LETTER); this.put('torn', TABLE); this.put('sheet', SHEET); this.swing(); for (const o of this.D.altar || []) this.F.set(o, 1); }
  /** Is it this errand, rather than the lamp's, that the screen should be about? */
  get goal() { return this.done ? null : GOAL[this.step]; }
  get busy() { return !!this.act || this.state !== null && this.state !== 'open'; }
  get target() { return this.step === 0 || this.step === 5 ? this.sellerAt : this.step === 1 ? [HOUSE.x + 0.2, HOUSE.z - 3.0] : [TABLE.at.x, TABLE.at.z]; }
  show(k, v) { this.vis = this.vis || {}; this.vis[k] = v; for (const o of this.m[k]) o.visible = v; }
  put(k, p) { M.makeRotationY(p.yaw).setPosition(p.at); this.set(k, M); }
  set(k, m) { for (const o of this.m[k]) { o.matrix.copy(m); o.matrixWorldNeedsUpdate = true; } }
  lamp(v, now) { const H = this.D.house; if (H.lamp.flame) this.F.set(H.lamp, v, now); this.glow = v; }
  swing() { M.copy(this.D.house.leaf).multiply(N.makeRotationY(1.42 * ease(this.door))); this.set('door', M); }
  speak(i) { this.onSpeak(SAY[i], () => { if (i === 0) this.begin('take'); else if (i === 1) this.begin('fetch'); else { this.done = true; this.onDone(this.time); } }); }
  begin(w) { this.act = w; this.t = 0; this.n = 0; this.from = null; }
  near(p) {
    if (this.act || this.done) return null; const d = (x, z) => Math.hypot(p.x - x, p.z - z), s = this.step; if ((s === 0 || s === 5) && d(this.seller.at[0], this.seller.at[1]) < 1.7) return this.seller; if (s === 1 && this.want === 0 && d(STAND.door[0], STAND.door[1]) < 1.3) return this.knock;
    if ((s === 2 || s === 4) && d(STAND.table[0], STAND.table[1]) < 1.0 && p.x < HOUSE.x - 1.2) return s === 2 ? this.lay : this.read; return null;
  }
  /** While the hand is busy the feet are too: step up to the place and face it. */
  drive(dt, pl) {
    if (!this.act) return null; const s = STAND[this.act === 'take' ? 'seller' : this.act === 'knock' ? 'door' : 'table'], x = s[0] - pl.pos.x, z = s[1] - pl.pos.z, d = Math.hypot(x, z), v = Math.min(1.5, d * 5), go = this.t < 0.02 && d > 0.05; this.close = !go && Math.abs(Math.atan2(Math.sin(s[2] - pl.yaw), Math.cos(s[2] - pl.yaw))) < 0.12; this.late = (this.late || 0) + dt; if (this.late > 2.5) this.close = true; if (this.close) this.late = 0; return { vx: d > 1e-3 ? x / d * v : 0, vz: d > 1e-3 ? z / d * v : 0, yaw: d > 0.35 ? Math.atan2(x, z) : s[2] };
  }
  /** Keep a walker out of the leaf, wherever it has got to. */
  push(p, r) { if (p.x > HOUSE.x + 1 || p.x < HOUSE.x - 2.2 || p.z > HOUSE.z - 1.6 || p.z < HOUSE.z - 4.6) return; const e = this.D.house.leaf.elements, w = 0.892, g = 1.42 * ease(this.door), hx = e[12], hz = e[14], ax = Math.sin(g) * -1, az = -Math.cos(g), t = clamp((p.x - hx) * ax + (p.z - hz) * az, 0, w), X = hx + ax * t, Z = hz + az * t, dx = p.x - X, dz = p.z - Z, d = Math.hypot(dx, dz) || 1e-4; if (d < r) { p.x += dx / d * (r - d); p.z += dz / d * (r - d); } }
  /** The hand's place in the coat, over the heart. */
  coat(pl, o, dir) { const s = Math.sin(pl.yaw), k = Math.cos(pl.yaw); o.set(pl.pos.x + s * 0.175 + k * 0.045, pl.y + 1.235, pl.pos.z + k * 0.175 - s * 0.045); dir.set(k * 0.86 - s * 0.42, 0.10, -s * 0.86 - k * 0.42).normalize(); return o; }
  /** The letter between finger and thumb. */
  grip(k) {
    const p = this.hero, W = p.W, i = p.rig.at; basis(M, a.subVectors(W[i.RFinger2].p, W[i.RHand].p), b.subVectors(W[i.RFinger1].p, W[i.RFinger4].p)); q.setFromRotationMatrix(M); c.copy(W[i.RFinger12].p).add(W[i.RFinger02].p).multiplyScalar(0.5).addScaledVector(a.set(1, 0, 0).applyQuaternion(q), 0.028); c.multiply(p.mesh.scale).applyQuaternion(p.mesh.quaternion).add(p.mesh.position); q.premultiply(p.mesh.quaternion);
    q.multiply(TURN); this.pose = this.pose || { p: new V(), q: new Q() }; const from = this.from; if (from) { const u = ease(clamp(k, 0, 1)); c.lerpVectors(from.p, c, u); q.copy(from.q.clone().slerp(q, u)); } return M.compose(c, q, ONE);
  }
  update(dt, pl, camera, shown, on) {
    { const f = this.D.house.lamp.flame.level; for (const m of [this.net, this.glass, this.steam]) { m.visible = on; m.material.uniforms.k.value = f; } this.net.visible = on && f > 0.01; this.steam.rotation.y = Math.atan2(camera.position.x - this.steam.position.x, camera.position.z - this.steam.position.z); }
    if (!on || !dt) return; for (const k in this.vis) for (const o of this.m[k]) o.visible = this.vis[k]; const S = this.sound, x = pl.pos.x, z = pl.pos.z; if (this.step > 0 && !this.done) this.time += dt;
    // ---- the bell: once as one comes down the nave, and then whenever it likes
    { const d = Math.hypot(x - BELL.x, z - BELL.z); if (!this.bell.on && this.step !== 3 && (this.cool -= dt) < 0 && (x < -104 && x > -117 && z > -137 || d < 26 && x < -90 && this.bell.hits > 0)) { this.bell.ring(4 + (Math.random() * 3 | 0)); this.cool = 75 + Math.random() * 60; } this.bell.step(dt, v => { S?.toll(v, d, x < -118 || x > -97); if (!this.rung) S?.startle(d); this.rung = true; }); if (!this.bell.on) this.rung = false; this.bell.pose(); }
    // ---- the door
    if (this.door !== this.want) { this.door = this.want > this.door ? Math.min(1, this.door + dt / 2.6) : Math.max(0, this.door - dt / 0.42); if (this.door === 0) S?.thud(0.86); this.swing(); }
    const G = this.D.house.glow; if (G.level !== this.glow && Math.abs(G.level - this.D.house.lamp.flame.level) > 0.16 || this.D.house.lamp.flame.level === this.glow && G.level !== this.glow) setLamp(G, this.D.house.lamp.flame.level);
    { const f = this.hero.gear.flame, v = this.gutter > 0.08; if (f && f.visible !== v) f.visible = this.hero.gear.shine.visible = v; }
    if (this.act) this.work(dt, pl); else { const h = this.hand; h.k = Math.max(0, h.k - dt / 0.45); for (const k of ['lean', 'twist', 'nod']) h[k] *= Math.exp(-5 * dt); }
    this.haunt(dt, pl, shown);
  }
  work(dt, pl) {
    const h = this.hand, w = this.act, S = this.sound; if (!this.close) return; const t0 = this.t, t = this.t += dt, at = u => t0 < u && t >= u, to = (k, v, r = 6) => { h[k] += (v - h[k]) * (1 - Math.exp(-r * dt)); };
    if (w === 'knock') { // three times, with the knuckles
      const e = this.D.house.leaf.elements, s = [0.75, 1.10, 1.45], hit = Math.max(0, ...s.map(u => 1 - Math.abs(t - u) / 0.13)); h.k = t < 1.8 ? Math.min(1, t / 0.55) : Math.max(0, 1 - (t - 1.8) / 0.5); h.at.set(e[12] + 0.118 - 0.075 * ease(hit), 1.40, e[14] - 0.45); h.dir.set(-1, 0.25, 0).normalize(); to('lean', 0.05); to('twist', 0.14); for (const u of s) if (at(u)) S?.play('knock', 0.7, { rate: 0.92 + 0.05 * u, wet: 1.4 }); if (t > 2.4) { this.act = null; this.state = 'listen'; this.wait = 1.9; } return;
    }
    const P = w === 'take' ? LETTER : w === 'lay' ? TABLE : SHEET, k = w === 'fetch' ? 'sheet' : 'shut', D = [Math.sin(pl.yaw), Math.cos(pl.yaw)], near = 0.062, over = (o, y) => { o.set(P.at.x - D[0] * near, P.at.y + 0.012 + y, P.at.z - D[1] * near); return b.set(D[0] * 0.86, -0.50, D[1] * 0.86).normalize(); }, coat = new V(), cd = new V(); this.coat(pl, coat, cd);
    if (w === 'lay') {
      h.k = t < 2.35 ? Math.min(1, t / 0.6) : Math.max(0, 1 - (t - 2.35) / 0.55); const u = ease(clamp((t - 0.85) / 0.95, 0, 1)); over(h.at, 0.10 * Math.sin(u * PI) + 0.004); h.dir.lerpVectors(cd, b, u).normalize(); h.at.lerpVectors(coat, h.at, u); h.at.x += D[0] * 0.10 * Math.sin(u * PI); h.at.z += D[1] * 0.10 * Math.sin(u * PI); to('lean', u > 0.15 && t < 2.36 ? 0.60 : 0, 7); to('nod', t < 2.4 ? 0.30 : 0, 5); if (at(0.72)) { this.show('shut', true); S?.page(); }
      if (t > 0.7 && t < 1.95) { this.from = null; this.set('shut', this.grip(1)); this.last = this.last || new THREE.Matrix4(); this.last.copy(M); } else if (t >= 1.95) { const u2 = ease(clamp((t - 1.95) / 0.22, 0, 1)); const p = new V(), r = new Q(), s = new V(), p2 = new V(), r2 = new Q(); this.last.decompose(p, r, s); M.makeRotationY(P.yaw).setPosition(P.at); M.decompose(p2, r2, s); p.lerp(p2, u2); r.slerp(r2, u2); this.set('shut', M.compose(p, r, ONE)); if (at(1.96)) S?.play('page', 0.25, { rate: 1.3 }); }
      if (t > 2.95) { this.act = null; this.step = 3; this.state = 'quiet'; this.wait = 2.2; this.onStep(); } return;
    }
    // pick it up from the table and put it away inside the coat
    h.k = t < 2.45 ? Math.min(1, t / 0.75) : Math.max(0, 1 - (t - 2.45) / 0.55); const u = ease(clamp((t - 1.05) / 1.05, 0, 1)); over(h.at, 0.10 * Math.sin(u * PI)); h.dir.lerpVectors(b, cd, u).normalize(); h.at.lerp(coat, u); h.at.x += D[0] * 0.05 * Math.sin(u * PI); h.at.z += D[1] * 0.05 * Math.sin(u * PI); to('lean', u < 0.40 ? 0.46 : 0, u < 0.40 ? 6 : 3.4); to('nod', t < 2.3 ? 0.30 : 0, 5); if (at(0.92)) S?.page();
    if (t > 0.86 && t < 2.32) { if (!this.from) { M.makeRotationY(P.yaw).setPosition(P.at); this.from = { p: new V().setFromMatrixPosition(M), q: new Q().setFromRotationMatrix(M) }; } this.set(k, this.grip((t - 0.86) / 0.40)); } else if (t >= 2.32 && this.vis[k]) this.show(k, false);
    if (t > 3.05) { this.act = null; this.from = null; this.step = w === 'take' ? 1 : 5; if (w === 'fetch') for (const o of this.D.altar || []) this.F.set(o, 0); this.onStep(); }
  }
  haunt(dt, pl, shown) {
    const S = this.sound, s = this.state; if (!s) return; this.wait -= dt; const inside = pl.pos.x < HOUSE.x - 0.9, next = (n, w) => { this.state = n; this.wait = w; }, at = [HOUSE.x - 0.5, HOUSE.z - 3];
    if (s === 'listen') { if (this.wait < 0) { S?.latch(0, 0.8); this.want = 1; S?.play('creak', 0.6, { rate: 0.5, at: 0.15 }); next('open', 0); this.step = 2; this.onStep(); } }
    else if (s === 'open') { /* it stays so until the letter lies on the table */ }
    else if (s === 'quiet') { if (this.wait < 0) { this.bell.ring(7); this.hits = this.bell.hits; next('toll', 0); } }
    else if (s === 'toll') { const n = this.bell.hits - this.hits; if (n >= 2 && this.want === 1) { this.want = 0; S?.play('creak', 0.4, { rate: 0.9 }); } if (n >= 3 && this.glow === 1) { this.lamp(0); S?.play('drip', 0.3, { rate: 0.5 }); } if (n >= 7) next('dark', 3.4); }
    else if (s === 'dark') { if (this.wait < 1.7 && this.gutter > 0.03) { this.gutter = Math.max(0.03, this.gutter - dt * 2.4); if (this.gutter <= 0.03) { this.show('shut', false); this.show('torn', true); this.show('sheet', true); this.show('wet', true); this.put('sheet', SHEET); S?.play('page', 0.5, { rate: 0.7 }); } } for (const u of [3.0, 2.5, 2.0]) if (this.wait < u && this.wait + dt >= u) S?.take('floor', 8, 0.5, { pos: at, rate: 0.7, wet: 1.6 }); if (this.wait < 0) { this.lamp(1); next('back', 1.2); } }
    else if (s === 'back') { this.gutter = Math.min(1, this.gutter + dt * 0.9); if (this.wait < 0) { this.gutter = 1; this.want = 1; S?.latch(0, 0.8); S?.play('creak', 0.5, { rate: 0.55 }); this.step = 4; this.onStep(); next(null, 0); } }
    void inside; void shown;
  }
}
/** The envelope lies along its long side; in the hand that side runs across the fingers. */
const TURN = new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V(0, 1, 0), new V(0, 0, 1), new V(1, 0, 0)));
