// The people of Clock Square: the coffee man who draws from his urn and pours at the table, two who sit there, the flower seller tying up the last of the day, and a few going by.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot } from './hands.js';
import { join, mesh, rod } from './wares.js';
import { breather, mount } from './keep.js';
import { drink, host, table } from './host.js';
import { rng } from './layout.js';
import { randomLook } from './person.js';
import { petalsOf } from './produce.js';

const PI = Math.PI, V = THREE.Vector3, Q = THREE.Quaternion, a = new V(), b = new V(), wait = (d, o) => ({ d, ...o });
/** The coffee stall: x along its counter, z out to the square; every place below is on that plan. */
export const COFFEE = { x: 9.6, z: 65.2, yaw: -PI / 2, w: 4.2, d: 5.0, urn: [1.75, -4.30], r: 0.20, tap: [1.75, 1.015, -4.10], home: [1.65, -3.60], bar: { x0: 0.55, x1: 3.05, z0: -3.31, z1: -2.79, y: 1.03 }, table: [1.95, -1.35], chest: [-4.76, -4.12] };
const at = (x, z) => [COFFEE.x - z, COFFEE.z + x], [TX, TZ] = COFFEE.table;
const PLACE = {
  at, here: v => [v.z - COFFEE.z, COFFEE.x - v.x], y: 0, w: COFFEE.w, d: COFFEE.d, face: { bar: -PI / 2, cask: PI / 2, gap: 0 }, tap: COFFEE.tap, dir: [0, 1], bar: COFFEE.bar.y, home: COFFEE.home, brew: true,
  out: [[3.46, -3.62, 'bar'], [3.46, -2.25, 'bar']], to: [[2.75, -2.12, 'bar'], [TX - 0.08, TZ - 0.615, 'bar']], back: [[2.75, -2.12, 'gap'], [3.46, -2.25, 'cask'], [3.46, -3.62, 'cask']], inside: v => v.x < COFFEE.x + 2.8,
};
/** The flower stall: its middle, and where along the counter the seller stands. */
export const FLOWERS = { x: -12.0, z: 67.0, yaw: PI / 2, stand: 0, jars: [0.508, 0], stock: [-0.44, 0.50, -0.34] };

export function squareFolk(crowd, city) {
  const H = crowd.habits, r = rng(8803), G = table(), look = (as, o) => ({ ...randomLook(r, [as]), coat: 0, ...o }), add = (o, x, z, yaw) => { const p = crowd.add(o, x, z, yaw); p.fixed = p.solid = true; return p; };
  G.brew = true;
  const sit = (as, x, yaw, o) => { const w = at(x, TZ), p = add(look(as, { act: 'sit', height: 0.97, ...o }), w[0], w[1], yaw); p.d = 99; return p; }, A = sit('karl', TX - 0.78, 0, { hat: 'cap' }), B = sit('tess', TX + 0.78, PI);
  const steam = S => { S.A.after = dt => { if (S.p.d > 9 || !S.p.mesh.visible) return; for (const [i, m] of G.mugs.entries()) if (m && m.level > 0.25 && Math.random() < dt * 2.2) { b.set(0, 0.07, 0).add(m.position); H.sp.set((Math.random() - 0.5) * 0.03, 0.13, (Math.random() - 0.5) * 0.03); H.puffs.add(b, H.sp, 1.3, 0.012, 0.07, 0.035); } }; };
  steam(H.give(A, s => drink(H, s, G, 0, B))); H.give(B, s => drink(H, s, G, 1, A));
  const h = at(...COFFEE.home), K = add(look('otto', { apron: 0xa09882, act: 'listen', hat: 'cap' }), h[0], h[1], -PI / 2); H.give(K, s => host(H, s, G, PLACE));
  // the urn is always near the boil
  const lid = at(COFFEE.urn[0], COFFEE.urn[1]), F = city.square.flowers, s = Math.sin(FLOWERS.yaw), c = Math.cos(FLOWERS.yaw), on = (x, z) => [FLOWERS.x + x * c + z * s, FLOWERS.z - x * s + z * c];
  const f = on(FLOWERS.stand, -0.55), L = add(look('lena', { apron: 0x4a5a3a, act: 'listen' }), f[0], f[1], FLOWERS.yaw); H.give(L, s => bunches(H, s, F.hues)); const g = on(-0.62, 1.42), C = add({ ...randomLook(r, ['vera']), coat: 0x3a4450, act: 'browse' }, g[0], g[1], FLOWERS.yaw + PI - 0.12); L.buyer = C;
  crowd.lay({ ka: [0, 64.6, 1.1], kb: [-6.6, 69.2, 0.9], kc: [-6.8, 81.2, 0.9], kd: [0.4, 84.4, 1.1], ke: [4.4, 78.6, 0.6], kf: [5.6, 69.6, 0.9], kg: [-13.6, 76, 0.9], kh: [-25.8, 76, 1.3] }, [['ka', 'kb'], ['kb', 'kc'], ['kc', 'kd'], ['kd', 'ke'], ['ke', 'kf'], ['kf', 'ka'], ['kb', 'kg'], ['kc', 'kg'], ['kg', 'kh']]);
  const walk = [['ka', 'kb', -3, 67], ['kg', 'kh', -20, 76.6], ['kd', 'kc', -3.4, 83.2], ['kf', 'ke', 5.2, 73]].map(([m, n, x, z]) => { const p = crowd.add(randomLook(r), x, z, 0); Object.assign(p, { solid: true, walk: r.range(0.95, 1.3), vx: 0, vz: 0, pause: 0, stuck: 0 }); crowd.route(p, m, n); return p; });
  let t = 0; return crowd.square = { G, A, B, K, L, C, walk, update(dt, cam) { if ((t -= dt) > 0 || Math.hypot(cam.x - lid[0], cam.z - lid[1]) > 26) return; t = 0.32; b.set(lid[0] + (Math.random() - 0.5) * 0.05, 1.93, lid[1] + (Math.random() - 0.5) * 0.05); H.sp.set(-0.02, 0.24, (Math.random() - 0.5) * 0.05); H.puffs.add(b, H.sp, 2.0, 0.03, 0.20, 0.06); } };
}

// ---------------------------------------------------------------- the flower seller
const LONG = 0.30, FOOT = -0.115, dyed = {};
/** One cut flower, its stalk along y, the head at the top; the fist closes round it at the origin. */
const stem = (c, i) => mesh(dyed[c + '/' + i % 3] ??= (() => {
  const k = i % 3, y = LONG + FOOT, w = 0.006 * (k - 1), s = rod([[0, FOOT + 0.012 * k, 0], [w, 0.02, 0.002], [w * 0.6, 0.11, -0.001], [0, y, 0]], u => 0.0021 - 0.0005 * u, [0x4e6e30, 0x6a8a40, 0.4], 6, 12), bloom = petalsOf(c, 0.105).rotateY(k * 1.3).translate(0, y, 0);
  bloom.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bloom.attributes.position.count * 2), 2));
  const leaf = (h, t, l) => { const g = new THREE.PlaneGeometry(0.018, l, 2, 5).translate(0, l / 2, 0), p = g.attributes.position, col = new Float32Array(p.count * 3), C = new THREE.Color(), D = new THREE.Color(0x6a8a44); for (let n = 0; n < p.count; n++) { const v = p.getY(n) / l, x = p.getX(n); p.setX(n, x * Math.sin(PI * Math.min(1, v * 0.9 + 0.08))); p.setZ(n, 0.018 * v * v + Math.abs(x) * 0.35); C.set(0x35502a).lerp(D, 1 - Math.abs(x) / 0.009).toArray(col, n * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.rotateX(0.75).rotateY(t).translate(w * 0.6, h, 0); g.computeVertexNormals(); return g; };
  return join([s, bloom, leaf(0.075, k * 2 + 0.5, 0.062), leaf(0.105, k * 2 + 3.4, 0.052)]);
})(), 'matte', true);
/** Where the k-th of a bunch stands in the fist: the stalks cross at the hand and lean out from there. */
const NB = 7, seat = k => { const t = k * 2.399 + 0.6, R = k ? Math.sqrt((k + 0.6) / NB) : 0, x = Math.cos(t), z = Math.sin(t); return { p: new V(x * 0.006 * R, 0.006 * (k % 3) - 0.014 * R, z * 0.006 * R), q: new Q().setFromAxisAngle(a.set(z, 0, -x), 0.46 * R).clone() }; };
/** Takes them out of the buckets one at a time, sets each into the bunch in the left hand, and stands the bunch in a jar on the counter; then goes over what is standing there. */
function* bunches(H, S, hues) {
  const A = S.A, r = S.r, p = S.p, O = [0.070, 1.17, 0.36], px = FLOWERS.stand, ST = FLOWERS.stock, src = [...hues.filter(h => h[2] < 0.3 && h[0] < px && h[0] > px - 0.45).map(h => ({ c: h[3], at: [h[0] - px, h[1] + 0.372, h[2] + 0.55] })), { c: 0xd87a8a, at: [ST[0] - px, ST[1] + 0.50, ST[2] + 0.55] }], jars = FLOWERS.jars.map(x => [x - px, 1.036, 0.60]);
  const fist = (o, w = 0, curl = 0.86) => hand(o, [-0.5, 0.10, 0.8], [-0.30, 0.9, -0.22], curl, 0.011), nip = (v, curl = 0.62) => hand(v, [0.62, 0.22, 0.75], [-0.12, 0.92, -0.24], curl, 0.005), GRIP = 0.082, done = []; let n = 0;
  const bunch = i => { const g = H.thing(S, new THREE.Group()); g.kids = Array.from({ length: NB }, (_, k) => { const s = src[(k * 2 + (k >> 2) + i) % 3 ? 1 : 0], m = stem(s.c, k + i), e = seat(k); m.position.copy(e.p); m.quaternion.copy(e.q); m.src = s; m.at = e; m.visible = false; g.add(m); return m; }); g.gone = true; g.visible = false; return g; }, all = jars.map((_, i) => bunch(i));
  const carried = H.thing(S, new THREE.Group()); carried.gone = true; carried.visible = false; const show = (o, on) => { o.gone = !on; o.visible = on; };
  const IM = new THREE.Matrix4(), pose = (g, m) => { IM.copy(A.m).invert(); b.copy(m.at.p).applyQuaternion(g.quaternion).add(g.position).applyMatrix4(IM); return { p: b.toArray(), q: A.mq.clone().invert().multiply(g.quaternion).multiply(m.at.q) }; }; // where that one stands, from the seller
  const eyes = () => { const y = H.you; return y && Math.hypot(y.x - p.pos.x, y.z - p.pos.z) < 4 ? new V(y.x, y.y + 1.5, y.z) : null; };
  for (;;) {
    if (n < all.length) {
      const g = all[n], J = jars[n]; let first = true; const HOLD = rot(0.10, 0, 0.06);
      for (const m of g.kids) {
        const B = m.src.at, tilt = rot(-0.10, r.range(-0.5, 0.5), B[0] < 0 ? 0.10 : -0.10), head = [B[0] + r.range(-0.03, 0.03), B[1] + r.range(-0.012, 0.012), B[2] - r.range(0.02, 0.055)], foot = a.set(0, -(LONG + FOOT), 0).applyQuaternion(tilt), base = [head[0] + foot.x, head[1] + foot.y, head[2] + foot.z], t = a.set(0, GRIP, 0).applyQuaternion(tilt), hold = [base[0] + t.x, base[1] + t.y, base[2] + t.z];
        yield { d: 0.75, R: nip([hold[0] - 0.03, hold[1] + 0.05, hold[2] - 0.05], 0.25), L: first ? null : fist(O), look: head, lean: 0.08, twist: B[2] < 0.4 ? -0.16 : -0.05 }; yield { d: 0.3, R: nip(hold), arc: 0 };
        carried.clear(); const c = stem(m.src.c, g.kids.indexOf(m) + n); carried.add(c); mount(A, 'R', carried, nip(hold), base, tilt); show(carried, true);
        yield { d: 0.5, arc: 0, R: A.bring('R', [base[0], base[1] + 0.17, base[2] - 0.03], tilt, 0.62, 0.005), look: () => carried.position.clone() };
        if (first) { // the first goes into the left hand by itself
          const q0 = HOLD.clone().multiply(m.at.q), v = a.copy(m.at.p).applyQuaternion(HOLD), P = [O[0] + v.x, O[1] + v.y, O[2] + v.z]; yield { d: 0.9, L: fist([O[0] + 0.03, O[1] - 0.01, O[2] - 0.03], 0, 0.3), R: A.bring('R', P, q0, 0.62, 0.005), look: O, twist: 0, lean: 0.04 }; yield { d: 0.35, L: fist(O), arc: 0 }; mount(A, 'L', g, fist(O), O, HOLD); show(g, true); first = false; yield wait(0.06);
        } else {
          const to = k => () => { const w = pose(g, m), u = a.set(0, 1, 0).applyQuaternion(w.q); return A.bring('R', [w.p[0] + u.x * k, w.p[1] + u.y * k, w.p[2] + u.z * k - k * 0.25], w.q, 0.62, 0.005); };
          yield { d: 0.85, R: to(0.13), ramp: 0.85, look: () => g.position.clone().add(b.set(0, 0.14, 0)), twist: 0, lean: 0.03, nod: 0.05 }; yield { d: 0.5, R: to(0), ramp: 0.5, arc: 0 }; yield { d: 0.12, R: to(0), ramp: 0.05 };
        }
        m.visible = true; show(carried, false); A.drop('R'); const w = pose(g, m), k = a.set(0, GRIP, 0).applyQuaternion(w.q); yield { d: 0.28, arc: 0, R: nip([w.p[0] + k.x - 0.045, w.p[1] + k.y + 0.02, w.p[2] + k.z - 0.02], 0.3) }; H.noise(S, 'leaf', 0.03, 1.2);
        if (g.kids.indexOf(m) === 3 && r.chance(0.7)) { const y = eyes(); if (y) { yield { d: 0.3, look: y, nod: 0.12 }; yield wait(0.8, { look: eyes() ?? undefined, nod: 0 }); } else { p.speak = true; yield wait(r.range(1, 2), { look: H.face(p.buyer) }); p.speak = false; } }
      }
      yield { d: 0.8, L: A.bring('L', [O[0], O[1] + 0.09, O[2] + 0.02], rot(0.05, 0.4, 0.04), 0.86, 0.011), R: null, look: () => g.position.clone().add(b.set(0, 0.16, 0)), nod: 0.02, lean: 0 }; yield wait(0.7, { tilt: 0.06 });
      const stand = [J[0], J[1] - FOOT + 0.012, J[2]]; yield { d: 0.9, L: A.bring('L', [stand[0], stand[1] + 0.13, stand[2] - 0.02], rot(), 0.86, 0.011), look: stand, tilt: 0, lean: 0.10, twist: J[0] < 0 ? -0.14 : 0.10 }; yield { d: 0.6, arc: 0, L: A.bring('L', stand, rot(), 0.86, 0.011) }; A.drop('L'); H.lay(S, g, stand); H.noise(S, 'drip', 0.05, 1.1);
      yield { d: 0.3, arc: 0, L: fist([stand[0] + 0.03, stand[1] + 0.01, stand[2] - 0.05], 0, 0.3) }; yield { d: 0.6, L: null, lean: 0, twist: 0, look: null }; done.push(g); n++; yield* breather(H, S, {}); continue;
    }
    // ---- nothing left to make up: a touch here and there, and a word with whoever is looking
    for (let i = r.int(1, 3); i--;) { const j = r.int(0, jars.length - 1), J = jars[j], x = r.range(-0.03, 0.03), T = v => hand([J[0] - 0.055 + x, J[1] + 0.27 + v, J[2] - 0.03], [0.62, 0.05, 0.78], [-0.12, 0.96, -0.2], 0.42, 0.006); yield { d: 0.8, R: T(0.04), look: [J[0], J[1] + 0.28, J[2]], lean: 0.08, twist: J[0] > 0 ? 0.16 : 0 }; yield { d: 0.45, R: T(0), arc: 0 }; yield { d: 0.6, R: T(0.02), arc: 0 }; }
    yield { d: 0.7, R: null, lean: 0, twist: 0 }; yield* breather(H, S, {}); yield wait(r.range(1, 3));
    if (!p.mesh.visible) { n = 0; for (const g of done.splice(0)) { show(g, false); for (const m of g.kids) m.visible = false; } } // sold while nobody was looking
  }
}
