import * as THREE from '../vendor/three.module.js';
import { Kit } from './geo.js';
import { patch, U } from './gfx.js';
import { rng } from './layout.js';
import { CLEARING, CROSS, landY, wood } from './land.js';
import { way } from './hollow.js';

/** What is a little wrong with Hollow Wood. Never two things at once, never close, and long spells of nothing between. */
const V = THREE.Vector3, PI = Math.PI, a = new V(), b = new V(), c = new V(), clamp = (v, l, h) => Math.max(l, Math.min(h, v)), ease = t => t * t * (3 - 2 * t);
const BOLE = [0.26, 0.22, 0.10, 0.42, 0.42, 0.30, 0.28, 0.36]; // half a trunk's width at breast height, by kind; the leaning ones after that
const NEAR = 21, SLOT = 2; // how close the far lantern lets anybody come; whose place among the carried lights it borrows

/** A roe deer's head, looking along +z from between its eyes. */
function deer() {
  const K = new Kit(); K.tag = 0; K.frame(0, 0, 0); const D = 0x3c3026, P = 0x3a2f26;
  K.loft('hide', [[0, 0.020, -0.105], [0, 0.030, -0.060], [0, 0.016, -0.005], [0, -0.012, 0.045], [0, -0.034, 0.090], [0, -0.046, 0.122], [0, -0.050, 0.136]], [[0.046, 0.050], [0.062, 0.066], [0.060, 0.062], [0.043, 0.047], [0.030, 0.034], [0.025, 0.026], [0.012, 0.013]], 16, D, 0, true);
  K.loft('hide', [[0, -0.045, 0.118], [0, -0.043, 0.138], [0, -0.046, 0.143]], [[0.020, 0.018], [0.017, 0.014], [0.004, 0.004]], 10, 0x0c0a09, 0, true); // the wet black nose
  K.loft('hide', [[0, 0.022, -0.060], [0, -0.012, -0.090], [0, -0.055, -0.100]], [[0.046, 0.056], [0.050, 0.056], [0.046, 0.050]], 16, D, 0, true); // the poll
  for (const s of [1, -1]) { // ears, held out and a little forward: a leaf with its edges rolled in
    const E = (u, v) => { const t = v, w = 0.034 * Math.sin(PI * Math.pow(t, 0.62)) ** 0.8 + 0.004 * (1 - t), k = u * 2 - 1; return [s * (0.040 + 0.105 * t + k * w * 0.45), 0.066 + 0.098 * t - k * w * 0.55 * 0.6, -0.066 - 0.012 * t + 0.020 * k * k * (1 - t * 0.6)]; };
    K.sheet('hide', 6, 10, (u, v) => E(s > 0 ? u : 1 - u, v), P); K.sheet('hide', 6, 10, (u, v) => { const p = E(s > 0 ? 1 - u : u, v); return [p[0], p[1], p[2] - 0.004]; }, D); }
  return K;
}
/** Its neck, going back along +x to the shoulders behind the tree. */
function neck() { const K = new Kit(); K.tag = 0; K.frame(0, 0, 0); K.loft('hide', [[-0.012, 0.030, 0], [0.004, -0.030, 0], [0.050, -0.100, 0], [0.130, -0.185, 0], [0.250, -0.275, 0], [0.400, -0.350, 0], [0.560, -0.400, 0]], [[0.030, 0.030], [0.050, 0.050], [0.054, 0.060], [0.062, 0.076], [0.080, 0.105], [0.110, 0.150], [0.130, 0.180]], 18, 0x2f2c27, 0, true); return K; }
const EYE = { x: 0.054, y: 0.028, z: 0.012, out: 0.62 }; // set to the sides, and looking out sideways more than ahead

export class Haunt {
  /** dread: the walkers of the drowned streets, one of whom is lent for the lantern. */
  constructor(scene, dread, sound) { this.fr = new THREE.Frustum(); this.pm = new THREE.Matrix4(); this.sph = new THREE.Sphere();
    this.dread = dread; this.sound = sound; this.r = rng(4711); this.n = this.miss = 0; this.t = 7; this.live = null; this.w = dread.w[2]; this.eye = new V(); this.fwd = new V(); this.T = null; this.steps = { q: [], last: new V(), n: 0, still: 0 };
    const m = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), { key: 'hide' }); this.head = new THREE.Group(); deer().build(this.head, { hide: m }); this.head.visible = false; this.neck = new THREE.Group(); neck().build(this.neck, { hide: m }); this.neck.visible = false; scene.add(this.neck); this.head.traverse(o => { if (o.isMesh) o.castShadow = false; }); scene.add(this.head);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iE', this.iE = new THREE.InstancedBufferAttribute(new Float32Array(8), 4)); g.instanceCount = 2; this.lid = { value: 1 }; this.px = { value: 900 };
    this.shine = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uLid: this.lid, uPx: this.px },
      vertexShader: 'attribute vec4 iE; uniform float uPx; varying vec2 vQ; varying float vK; void main(){ vec4 v=viewMatrix*vec4(iE.xyz,1.0); float d=-v.z, one=2.0*d/(uPx*projectionMatrix[1][1]), r=max(0.0085,one*1.15); vK=iE.w*(0.0085/r)*(0.0085/r)*0.6+iE.w*0.4; vQ=position.xy*4.0; v.xyz*=(d-0.03)/d; v.xy+=position.xy*r*4.0; gl_Position=projectionMatrix*v; }', // never so small that it flickers between two dots of the screen
      fragmentShader: 'uniform float uLid; varying vec2 vQ; varying float vK; void main(){ vec2 q=vec2(vQ.x,vQ.y/max(uLid,0.06)); float r=length(q), g=length(vQ); float a=smoothstep(1.15,0.75,r)*step(0.07,uLid)*1.5+0.10*exp(-g*g*0.55)*uLid; gl_FragColor=vec4(mix(vec3(0.62,0.92,0.50),vec3(1.0,0.86,0.52),smoothstep(0.0,1.1,r))*a*vK,1.0); }' })); this.shine.frustumCulled = false; this.shine.renderOrder = 5; this.shine.visible = false; scene.add(this.shine);
  }
  reset() { this.end(); this.t = 7; this.n = 0; this.steps.n = 0; this.steps.q.length = 0; }
  /** Whatever is going on is over, at once: for a new game, or when the wood is left behind. */
  end() { const L = this.live; if (L?.kind === 'lamp') { this.flame(true); this.dread.away(this.w); U.uCarry.value[SLOT].w = 0; } this.head.visible = this.neck.visible = this.shine.visible = false; this.live = null; }
  trees(land) { if (!this.T && land.grove) { this.T = []; land.grove.k.forEach((k, i) => { k.l.forEach((t, j) => { if (wood(t[0], t[2]) > 0.1) this.T.push([t[0], t[2], i < 8 ? BOLE[i] * t[4] : 0.34, k, j, i]); }); }); } return this.T; }
  /** Is it in the picture? (as it was last drawn) */
  shown(p, r) { this.sph.center.copy(p); this.sph.radius = r; return this.fr.intersectsSphere(this.sph); }
  /** How far a trunk really reaches, to either side and away from one, between two heights over the ground: they are none of them straight. */
  girth(t, y0, y1, rx, rz, x, z) {
    const k = t[3], M = k.M[t[4]], m = k.sets[0].find(q => !q.material.alphaTest); if (!m) return null; const P = m.geometry.attributes.position, g = M.elements[13]; let lo = 1e9, hi = -1e9, far = -1e9;
    const I = m.geometry.index, n = I ? I.count : P.count, at = (i, o) => o.fromBufferAttribute(P, I ? I.getX(i) : i).applyMatrix4(M), put = (p, q, y) => { const h = Math.abs(q.y - p.y) < 1e-6 ? 0 : (y - p.y) / (q.y - p.y), X = p.x + (q.x - p.x) * h - t[0], Z = p.z + (q.z - p.z) * h - t[1], u = X * rx + Z * rz; lo = Math.min(lo, u); hi = Math.max(hi, u); far = Math.max(far, X * x + Z * z); }; y0 += g; y1 += g;
    for (let i = 0; i < n; i += 3) for (let e = 0; e < 3; e++) { const p = at(i + e, a), q = at(i + (e + 1) % 3, b), l = Math.min(p.y, q.y), h = Math.max(p.y, q.y); if (h < y0 || l > y1) continue; put(p, q, Math.max(l, y0)); put(p, q, Math.min(h, y1)); }
    return hi - lo > 0.72 && hi - lo < 1.7 ? { lo, hi, far } : null;
  }
  /** Nothing but air between two places? near: the trunks that could matter. */
  sees(near, x0, z0, x1, z1, k = 0.75) { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz) || 1; for (const t of near) { const u = ((t[0] - x0) * dx + (t[1] - z0) * dz) / l; if (u > 0.3 && u < l - 0.3 && Math.abs((t[0] - x0) * dz - (t[1] - z0) * dx) / l < t[2] * k) return false; } return true; }
  road(x, z) { let m = 1e9; for (let i = 0; i < way.length; i += 3) m = Math.min(m, (way[i].x - x) ** 2 + (way[i].z - z) ** 2); return Math.sqrt(m); }
  away(x, z) { return Math.min(Math.hypot(x - CLEARING.x, z - CLEARING.z), Math.hypot(x - CROSS.x, z - CROSS.z)); }

  // ---- a lantern a long way off among the trunks, that goes out when one comes near
  lamp(pl, land) {
    if (this.away(pl.x, pl.z) < 30) return false; const E = this.eye, r = this.r, own = Math.atan2(pl.x - E.x, pl.z - E.z), near = this.trees(land).filter(t => Math.abs(t[0] - E.x) < 62 && Math.abs(t[1] - E.z) < 62), f = Math.atan2(this.fwd.x, this.fwd.z);
    for (let n = 0; n < 24; n++) { const h = f + r.range(-0.5, 0.5), d = r.range(29, 39), L = r.range(13, 19), y = h + PI / 2 * (r.chance(0.5) ? 1 : -1) + r.range(-0.45, 0.45), x = E.x + Math.sin(h) * d - Math.sin(y) * L / 2, z = E.z + Math.cos(h) * d - Math.cos(y) * L / 2, X = x + Math.sin(y) * L, Z = z + Math.cos(y) * L;
      let ok = true, seen = 0, first = 0; for (let i = 0; i <= 14 && ok; i++) { const u = i / 14, px = x + (X - x) * u, pz = z + (Z - z) * u; ok = wood(px, pz) > 0.35 && this.road(px, pz) > 8 && this.away(px, pz) > 22 && Math.hypot(px - pl.x, pz - pl.z) > NEAR + 4 && Math.hypot(px - E.x, pz - E.z) < 54; if (ok && this.sees(near, E.x, E.z, px, pz) && Math.abs(Math.sin(Math.atan2(px - E.x, pz - E.z) - own)) > 0.15) { seen++; if (!i) first = 1; } }
      if (!ok || seen < (n < 14 ? 8 : 6) || first && n < 14) continue; for (const t of near) { const u = clamp((t[0] - x) * Math.sin(y) + (t[1] - z) * Math.cos(y), 0, L); if (Math.hypot(x + Math.sin(y) * u - t[0], z + Math.cos(y) * u - t[1]) < t[2] + 0.62) { ok = false; break; } } if (!ok) continue;
      const w = this.w, p = w.p; this.dread.put(w, 0, 1, { armed: true, v: 0.8 }); w.on = false; /* lent: the drowned streets do not count this one as theirs */ p.pos.set(x, landY(x, z), z); p.yaw = y; p.mesh.position.copy(p.pos); p.mesh.rotation.y = y; w.S.goal = { x: X, z: Z, yaw: y, v: 0.8 }; w.S.v = 0; this.flame(false); this.live = { kind: 'lamp', t: 0, k: 0, out: 0, near }; return true; }
    return false;
  }
  flame(on) { this.w.lamp.traverse(o => { if (o.isMesh && (o.material.isMeshBasicMaterial || o.material.isShaderMaterial)) o.visible = on; }); }
  /** With the light gone, round behind the nearest trunk that can be walked to. */
  hide(L, w) {
    const p = w.p.pos, E = this.eye; let best = 1e9, G = null;
    for (const t of L.near) { const D = Math.hypot(t[0] - p.x, t[1] - p.z); if (t[2] < 0.24 || D > 11 || D > best) continue; const l = Math.hypot(t[0] - E.x, t[1] - E.z), k = t[2] + 0.75, X = t[0] + (t[0] - E.x) / l * k, Z = t[1] + (t[1] - E.z) / l * k, m = Math.hypot(X - p.x, Z - p.z); if (m < 0.3) continue;
      const ux = (X - p.x) / m, uz = (Z - p.z) / m; if (L.near.some(q => { const u = clamp((q[0] - p.x) * ux + (q[1] - p.z) * uz, 0, m); return Math.hypot(p.x + ux * u - q[0], p.z + uz * u - q[1]) < q[2] + 0.42; })) continue; best = D; G = { x: X, z: Z, yaw: Math.atan2(ux, uz), v: 1.0 }; }
    if (G) w.S.goal = G;
  }
  carry(dt, pl) {
    const L = this.live, w = this.w, p = w.p, d = Math.hypot(pl.x - p.pos.x, pl.z - p.pos.z), g = w.S.goal, left = g ? Math.hypot(g.x - p.pos.x, g.z - p.pos.z) : 0; L.t += dt; if (!L.out && (d < NEAR || L.t > 3 && left < 1.4 || L.t > 40 || this.away(pl.x, pl.z) < 27)) { L.out = 1e-3; this.hide(L, w); }
    if (L.out) { L.out += dt; const u = L.out / 1.5; L.k = Math.min(L.k, u < 0.35 ? 1 - 0.55 * ease(u / 0.35) : u < 0.55 ? 0.45 + 0.30 * Math.sin((u - 0.35) * 15.7) : Math.max(0, 0.45 * (1 - (u - 0.55) / 0.45))); /* it dips, flares once, and is gone */ } else L.k = Math.min(1, L.k + dt * 0.45);
    const lit = L.k > 0.02; if (lit !== L.lit) { L.lit = lit; this.flame(lit); } const f = L.k * (0.92 + 0.08 * Math.sin(L.t * 11) * Math.sin(L.t * 4.7)); a.set(0, -0.150, 0).applyQuaternion(w.lamp.quaternion).add(w.lamp.position); const C = U.uCarry.value[SLOT]; if (w.held) C.set(a.x, a.y, a.z, 1.5 * f); else C.w = 0; const h = w.halo.geometry.attributes.iP, q = w.halo.geometry.attributes.iC; h.setXYZW(0, a.x, a.y, a.z, 0.5 + 0.9 * L.k); h.needsUpdate = true; q.setXYZ(0, 0.23 * f, 0.100 * f, 0.030 * f); q.needsUpdate = true; w.halo.visible = lit && !!w.held;
    // whoever it was is only taken away once it is quite dark there, and a trunk or one's back is between
    if (!lit && L.out > 2) { b.set(p.pos.x, p.pos.y + 1, p.pos.z); if (!this.shown(b, 1.4) || !this.sees(L.near, this.eye.x, this.eye.z, p.pos.x, p.pos.z, 0.6) || d > 46 || L.out > 30) { q.setXYZ(0, 0.16, 0.088, 0.0352); this.flame(true); this.dread.away(w); C.w = 0; this.live = null; } }
  }

  // ---- eyes at the edge of one's own light, that look, and turn away
  eyes(pl, land, camera) {
    if (this.away(pl.x, pl.z) < 13) return false; const E = this.eye, r = this.r, near = this.trees(land).filter(t => Math.abs(t[0] - E.x) < 18 && Math.abs(t[1] - E.z) < 18), F = this.fwd, S = [];
    for (const t of near) { if (t[2] < 0.3) continue; const dx = t[0] - E.x, dz = t[1] - E.z, d = Math.hypot(dx, dz), D = Math.hypot(t[0] - pl.x, t[1] - pl.z); if (D < 8 || D > 14 || d > 17 || (dx * F.x + dz * F.z) / d < 0.80 || this.road(t[0], t[1]) < 3.6 || this.away(t[0], t[1]) < 11) continue; S.push([t, dx / d, dz / d, D]); }
    while (S.length) { const [t, x, z] = S.splice(r.int(0, S.length - 1), 1)[0]; for (const s of r.chance(0.5) ? [1, -1] : [-1, 1]) { const rx = -z * s, rz = x * s, G = this.girth(t, 0.78, 1.32, rx, rz, x, z); if (!G) continue; const mid = Math.max(0, G.hi - 0.36), w = G.hi + 0.15, back = G.far + 0.16, o = near.filter(q => q !== t), hx = t[0] + rx * w + x * back, hz = t[1] + rz * w + z * back; if (!this.sees(o, E.x, E.z, hx, hz, 1.25) || !this.sees(o, pl.x, pl.z, hx, hz, 1.1) || o.some(q => Math.hypot(q[0] - hx, q[1] - hz) < q[2] + 0.5)) continue;
      const y = landY(hx, hz) + r.range(1.02, 1.20); this.live = { kind: 'eyes', t: 0, x: t[0] + rx * mid + x * back, z: t[1] + rz * mid + z * back, y, rx, rz, out: w - mid, gone: 0, stay: r.range(3.2, 5.5), seen: 0, blink: r.range(1.2, 2.2), side: s, bear: Math.atan2(x, z), wob: r.range(0, 9) }; return true; } }
    return false;
  }
  peer(dt, pl, camera, lamp, up) {
    const L = this.live, H = this.head, d = Math.hypot(pl.x - L.x, pl.z - L.z); L.t += dt; const bear = Math.atan2(L.x - this.eye.x, L.z - this.eye.z), off = Math.abs(Math.atan2(Math.sin(bear - L.bear), Math.cos(bear - L.bear))); b.set(L.x + L.rx * L.out, L.y, L.z + L.rz * L.out); if (this.shown(b, 0.05)) L.seen += dt;
    if (!L.gone && (d < 6.8 || off > 0.16 || L.seen > L.stay || L.t > 12)) { L.gone = 1e-3; this.sound?.eerie('rustle' + this.r.int(0, 1), 0.60, { bus: this.sound.street, pos: [L.x, L.z], at: 0.35, rate: 0.95, wet: 0.6 }); }
    if (L.gone) L.gone += dt; const come = ease(clamp(L.t / 1.1, 0, 1)), turn = ease(clamp(L.gone / 0.42, 0, 1)), go = ease(clamp((L.gone - 0.18) / 0.55, 0, 1)), k = come * (1 - go), o = L.out * k, N = this.neck; if (L.gone > 0.8) { H.visible = N.visible = this.shine.visible = false; this.live = null; return; }
    const y = L.y - 0.05 * (1 - come) + 0.006 * Math.sin(L.t * 1.3 + L.wob); H.position.set(L.x + L.rx * o, y, L.z + L.rz * o); const at = Math.atan2(lamp.x - H.position.x, lamp.z - H.position.z), side = Math.atan2(L.rx, L.rz), rel = Math.atan2(Math.sin(side - at), Math.cos(side - at)); // first it looks past one, then round
    const look = ease(clamp((L.t - 0.7) / 0.7, 0, 1)); H.rotation.set(0.05 - 0.10 * turn, at + rel * 0.55 * (1 - look) - Math.sign(rel) * 2.0 * turn + 0.05 * Math.sin(L.t * 0.7 + L.wob), 0.06 * Math.sin(L.t * 0.45 + L.wob), 'YXZ'); H.visible = N.visible = true; H.updateMatrixWorld(); N.position.set(0, -0.035, -0.080).applyMatrix4(H.matrixWorld); N.rotation.y = Math.atan2(L.rz, -L.rx); N.scale.x = 0.62 + 0.38 * clamp(o / L.out, 0, 1);
    L.blink -= dt; if (L.blink < -0.17) L.blink = this.r.range(1.4, 3.2); this.lid.value = L.blink < 0 ? Math.abs(L.blink + 0.085) / 0.085 : 1; let any = 0;
    for (const [i, s] of [[0, 1], [1, -1]]) { a.set(s * EYE.x, EYE.y, EYE.z).applyMatrix4(H.matrixWorld); c.set(s * Math.sin(EYE.out), 0, Math.cos(EYE.out)).transformDirection(H.matrixWorld); b.copy(lamp).sub(a); const l = b.length(), e = clamp((c.dot(b) / l - 0.50) / 0.28, 0, 1), w = e * up * clamp((17 - l) / 5, 0, 1) * 0.72; any = Math.max(any, w); this.iE.setXYZW(i, a.x + c.x * 0.006, a.y, a.z + c.z * 0.006, w); }
    this.iE.needsUpdate = true; this.shine.visible = any > 0.01; this.px.value = this.high || 900;
  }

  // ---- steps behind, a little after one's own, that go on for one more
  tread(dt, pl, stepped, v) {
    const s = this.steps, L = this.live; if (v > 0.6) { const l = Math.hypot(pl.x - s.last.x, pl.z - s.last.z); if (l > 0.3) { s.dx = (pl.x - s.last.x) / l; s.dz = (pl.z - s.last.z) / l; s.last.set(pl.x, 0, pl.z); } }
    if (L?.kind === 'steps') { if (stepped && s.n > 0) { s.q.push(0.30 + this.r() * 0.05); s.n--; } s.still = v < 0.25 ? s.still + dt : 0; if (!L.halt && s.still > 0.10) { L.halt = true; s.q.length = 0; s.q.push(0.30, 0.86); s.n = 0; } if (this.fwd.x * s.dx + this.fwd.z * s.dz < -0.2) { s.n = 0; s.q.length = Math.min(s.q.length, 1); } /* look round, and there is nobody */ if (!s.n && !s.q.length) this.live = null; }
    for (let i = s.q.length; i--;) if ((s.q[i] -= dt) < 0) { s.q.splice(i, 1); this.heard = (this.heard || 0) + 1; this.sound?.take('earth', 5, 0.95, { bus: this.sound.street, pos: [pl.x - (s.dx || 0) * 3.4, pl.z - (s.dz || 0) * 3.4], rate: 0.80 + this.r() * 0.08, wet: 0.7 }, true); }
  }
  /** o: v (how fast he goes), stepped, foot (is he walking, not riding), lamp, up (is his lantern held up), wild, high (dots down the screen) */
  update(dt, pl, camera, land, on, o) {
    if (!on || o.wild < 0.02 || !land.done) { if (this.live) this.end(); this.steps.q.length = 0; return; } this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); this.eye.setFromMatrixPosition(camera.matrixWorld); const e = camera.matrixWorld.elements, l = Math.hypot(e[8], e[10]) || 1; this.fwd.set(-e[8] / l, 0, -e[10] / l); this.high = o.high;
    const L = this.live; if (L?.kind === 'lamp') this.carry(dt, pl); else if (L?.kind === 'eyes') this.peer(dt, pl, camera, o.lamp, o.up); if (o.foot) this.tread(dt, pl, o.stepped, o.v); else if (L?.kind === 'steps') { this.live = null; this.steps.q.length = 0; }
    if (this.live) { if (this.sound) this.sound.stir = Math.max(this.sound.stir ?? 0, 3); return; } if (L) { this.t = this.r.range(15, 32); return; } if (o.wild < 0.7 || (this.t -= dt) > 0) return;
    const first = ['lamp', 'eyes', 'steps'], k = this.n < 3 ? first[this.n] : this.r.pick(['lamp', 'lamp', 'eyes', 'eyes', 'steps']); if (this.begin(k, pl, land, camera, o)) { this.n++; this.miss = 0; } else { this.t = 1.2; if (++this.miss > 4) { this.miss = 0; for (const q of first) if (this.begin(q, pl, land, camera, o)) { this.n++; break; } } }
  }
  begin(k, pl, land, camera, o) { if (k === 'lamp') return this.lamp(pl, land); if (k === 'eyes') return o.up > 0.6 && o.v < 6 && this.eyes(pl, land, camera); if (!o.foot || o.v < 1) return false; this.steps.n = this.r.int(9, 15); this.steps.q.length = 0; this.steps.still = 0; this.live = { kind: 'steps' }; return true; }
}
