// Al Ma'bela, first block, without a screen: the plan, the ground underfoot, the roads, the traffic and the trip.
// node --experimental-default-type=module --test tests/mabela.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { overlay } from './overlay.mjs';
overlay('mabela'); const at = f => import('../src/' + f);
const M = await at('mabela/map.js'), G = await at('mabela/ground.js'), P = await at('mabela/plan.js'), V = await at('mabela/venues.js'), L = await at('mabela/lots.js'), { START, HOME, PLACE } = await at('mabela/start.js'), { city, gather } = await at('mabela/city.js'), { BOARDS } = await at('mabela/signs.js').catch(() => ({})), { Traffic, gap } = await at('traffic.js'), { People } = await at('people.js'), { read } = await at('unpack.js'), { rng } = await at('build-rng.js');
const free = (x, z, r = .3) => { const [a, b] = G.collide(x, z, r); return Math.hypot(a - x, b - z) < .02; }, hyp = Math.hypot;
test('the block is the real one: Bella on its corner, the mapped streets and buildings round it', () => {
  assert.equal(PLACE, 'mabela'); assert.ok(P.PLOTS.length > 150, 'buildings ' + P.PLOTS.length); const b = P.byId.get(0) || P.byId.get('0'); assert.ok(hyp(b.x, b.z) < 2, 'Bella stands at the middle of the map'); assert.ok(G.WAYS.length > 25);
  const main = G.near(0, -27); assert.equal(main.s.k, 't', 'the main street passes in front'); assert.ok(main.d < 0);
});
test('every neighbour is a real shop, named once, on a building that exists; nothing is made up', async () => {
  const { REAL } = await at('mabela/real.js'), B = readFileSync(new URL('../src/mabela/names.js', import.meta.url), 'utf8').split('\n').map(l => l.split('|')).filter(l => l.length === 12 && !l[0].startsWith('//')).map(l => ({ key: l[11].replace(/\W+$/, '') })), all = REAL.flatMap(q => q.shops.map(s => ({ ...s, id: q.id }))), keys = new Set(B.map(b => b.key)); for (const s of all) { assert.ok(P.byId.get(s.id), `building ${s.id} of ${s.key}`); assert.ok(keys.has(s.key), 'no board for ' + s.key); }
  assert.equal(new Set(all.map(s => s.key)).size, all.length, 'a shop stands twice'); assert.deepEqual(B.filter(b => b.key !== 'hotel' && !all.some(s => s.key === b.key)).map(b => b.key), [], 'boards without a shop');
});
test('the mosque stands as photographed: turned from the street, closed walls, an open forecourt', () => {
  const { MOSQUE: q, masjid, STOP, BEDS } = P, inside = (e, n) => !free(...masjid(e, n)); for (const k of ['hall', 'stone', 'entry', 'side']) { const [a, c, d, f] = q[k]; assert.ok(inside(a + .2, (d + f) / 2) && inside(c - .2, (d + f) / 2), 'open wall: ' + k); }
  const [a, b] = [masjid(0, 0), masjid(0, 22.2)]; assert.ok(Math.abs(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 24.6) < 1, 'its angle to the street');
  for (const [x, z] of [[-115, 15], [-95, 8], [-90, -8], [-87, 6]]) assert.ok(free(x, z), `something stands on the forecourt at ${x},${z}`); assert.ok(!M.HEAPS.some(h => hyp(h[0] + 90, h[1]) < 14) && !M.SKIPS.some(h => hyp(h[0] + 95, h[1] - 8) < 12), 'rubble that no photograph shows'); assert.ok(G.near(...STOP).d > 1, 'the STOP sign is off the road'); for (const [e, n] of BEDS) assert.ok(G.near(...masjid(e, n)).d > 3);
});
test('terraces and steps in front of the shops: a way in, no car parked on them, off the road', async () => {
  const { FORE, TABLES, onFront } = await at('mabela/fore.js'), gate = { darbar: 0, gala: 0, mezza: .92, syrian: .6 }, cars = [...V.PARKED, ...V.YARDCARS, ...V.KERB];
  for (const [k, q] of Object.entries(FORE)) { for (const x of [q.x0, q.m, q.x1]) assert.ok(G.near(...q.w(x, -q.d)).d > .3, k + ' stands on the road'); }
  for (const [x, z, a] of cars) for (const v of [-2.3, -1.1, 0, 1.1, 2.3]) for (const u of [-.85, .85]) assert.ok(!onFront(x + Math.sin(a) * v + Math.cos(a) * u, z + Math.cos(a) * v - Math.sin(a) * u), `the car at ${x.toFixed(0)},${z.toFixed(0)} stands on a shop's front`);
  for (const [k, q] of Object.entries(FORE)) { if (k in gate) { const g = k === 'mezza' ? q.x1 - gate[k] : q.m + gate[k]; for (let z = -q.d - 1; z < -1.6; z += .1) { const p = q.w(g, z); assert.ok(free(...p, .27), `${k}: the way in is blocked at ${z.toFixed(1)}`); } const [x, z] = TABLES[k][0]; assert.ok(!free(...q.w(x, z)), k + ': you walk through a table'); assert.ok(!free(...q.w(q.x0, -q.d)), k + ': you walk through the fence'); } }
});
test('you, your car and everything you can use stand in the clear', () => {
  assert.ok(free(START[0], START[1]), 'start'); for (const [x, z] of [[HOME[0], HOME[1] - 2], [HOME[0], HOME[1] + 2]]) assert.ok(free(x, z, .9), 'car ' + [x, z]); const bad = V.PARKED.filter(([x, z, a]) => [-1.6, 0, 1.6].some(d => !free(x + Math.sin(a) * d, z + Math.cos(a) * d, .8))); assert.deepEqual(bad, [], 'parked cars in walls');
  const C = [...V.PARKED, [HOME[0], HOME[1], HOME[2], 'suv']]; for (let i = 0; i < C.length; i++) for (let j = 0; j < i; j++) assert.ok(hyp(C[i][0] - C[j][0], C[i][1] - C[j][1]) > 1.9, `parked cars ${C[i]} and ${C[j]}`);
});
test('lamps, trees and heaps are off the road and out of the walls', () => {
  const road = (x, z) => G.near(x, z).d; for (const [n, l] of [['post', M.POSTS], ['tree', M.TREES], ['heap', M.HEAPS]]) for (const q of l) { const x = q.x ?? q[0], z = q.z ?? q[1]; if (hyp(x + 112.4, z - 182.3) > 10) assert.ok(road(x, z) > .15, `${n} on the road at ${x}, ${z}: ${road(x, z)}`); assert.ok(!P.PLOTS.some(p => p.p && G.within(p.p, x, z)), `${n} inside a building at ${x}, ${z}`); }
});
test('you can walk from Bella to the mosque, the hotel, the shops and in at the showroom door', () => {
  const S = .5, seen = new Set(), q = [[Math.round(START[0] / S), Math.round(START[1] / S)]], k = (a, b) => a * 4096 + b; seen.add(k(...q[0])); for (const [a, b] of q) for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = (a + u) * S, z = (b + v) * S, i = k(a + u, b + v); if (seen.has(i) || Math.abs(x) > 200 || Math.abs(z) > 180 || !free(x, z, .27)) continue; seen.add(i); q.push([a + u, b + v]); }
  const to = (x, z, R = 2) => { for (let a = -R; a <= R; a += S) for (let b = -R; b <= R; b += S) if (seen.has(k(Math.round((x + a) / S), Math.round((z + b) / S)))) return true; return false; };
  for (const [n, x, z] of [['showroom', 0, -4], ['mosque gate', -38, 14], ['hotel', 24, 38], ['shop row', -50, 82], ['across the street', -18, -36], ['workshops', -182, 52]]) assert.ok(to(x, z), n);
});
test('the roads: lanes lie on tarmac, join up, and lead everywhere', () => {
  const n = city(); let off = 0, all = 0; for (const l of [...n.lanes, ...n.turns]) for (const p of l.p) { all++; if (G.near(p[0], p[1]).d > -.6) off++; } assert.ok(off / all < .012, `${off} of ${all} points off the tarmac`); const dead = n.lanes.filter(l => !l.next.length); assert.ok(dead.length <= 1, 'dead ends ' + dead.length); const st = new Set([n.lanes[0]]); for (const l of st) for (const t of l.next) st.add(t.b); assert.ok(st.size >= n.lanes.length - 4, `${st.size} of ${n.lanes.length} lanes reached`);
});
const kinds = ['sedan', 'hatch', 'suv', 'wagon', 'van', 'pickup', 'bus'], fleet = { types: kinds.map(n => n === 'bus' ? { name: n, zf: 3.2, zr: -2.9, wx: 1.1, lo: [-1.2, 0, -6], hi: [1.2, 3, 6], hw: 1.25, len: 12 } : { name: n, zf: 1.35, zr: -1.3, wx: .75, lo: [-.9, 0, -2.2], hi: [.9, 1.5, 2.2], hw: .9, len: 4.4 }), type(n) { return kinds.indexOf(n); } };
const packed = readFileSync(new URL('../assets/people.bin', import.meta.url)), cast = Object.fromEntries(read(new Uint8Array(packed[0] === 31 ? gunzipSync(packed) : packed)).head.cast.map(c => [c.name, c])), clip = { stride: 1, dur: 1 }, crowd = { cast, near: 15, clips: new Proxy({}, { get: () => clip }), add: p => ({ ...p, t: 0 }), remove() {}, play(p, c) { p.clip = c; } }, none = () => false;
for (const seed of [7, 2, 3, 9]) test('two minutes of traffic at three corners: no cars touch, nobody is clipped, people are about, run ' + seed, () => {
  const net = city(), r = rng(seed), rand = () => r(), T = new Traffic(net, fleet, 18, rand), Q = new People(net, crowd, 34, rand); gather(Q); let worst = 9, close = 9; const out = [];
  for (const [x, z] of [[0, -20], [-112, 165], [140, 60]]) { const P0 = { x, z, r: .26, v: 0, yaw: 0, foot: true }; for (const c of [...T.cars]) T.drop(c); Q.clear(); T.fill(P0, 14); Q.fill(P0, 14); let far = 0, d = 0, n = 0; for (let i = 0; i < 120 * 20; i++) { const dt = 1 / 20, cars = [...G.MOVING].filter(m => m.hl); net.lights(dt); T.clock = i * dt; T.stock(dt, P0, none); T.update(dt, [...Q.onRoad(), P0], 0); for (const c of T.cars.filter(c => c.gone)) T.drop(c); Q.stock(dt, P0, none, 17); Q.update(dt, P0, cars);
      for (let a = 0; a < T.cars.length; a++) { const A = T.cars[a]; d += A.v; n++; for (let b = 0; b < a; b++) { const B = T.cars[b]; if (hyp(A.x - B.x, A.z - B.z) > 14) continue; for (const o of [A.body.hl - .3, 0, .3 - A.body.hl]) worst = Math.min(worst, gap(B.body, A.body.x + Math.sin(A.yaw) * o, A.body.z + Math.cos(A.yaw) * o) - A.hw); } }
      for (const a of Q.list) if (a.kind === 'walk' && a.e.x && !a.held) for (const c of T.cars) if (c.v > 1.5) close = Math.min(close, gap(c.body, a.p.x, a.p.z)); }
    out.push(`${x},${z}: ${T.cars.length} cars at ${(d / n * 3.6).toFixed(0)} km/h, ${Q.list.length} people`); assert.ok(T.cars.length >= 4 && Q.list.length >= 8, out.at(-1)); }
  console.log(out.join('\n'), '\nclosest cars', worst.toFixed(2), 'closest to someone crossing', close.toFixed(2)); assert.ok(worst > .05); assert.ok(close > .1);
});
test('the drive to the other place takes time and petrol, fills up only when it must, and keeps the save', async () => {
  const { Game } = await at('game.js'); globalThis.document ||= { getElementById: () => null }; const { travel, SPOT } = await at('trip.js'), mem = {}, g = new Game({ get: k => mem[k] ?? null, set: (k, v) => mem[k] = v }); assert.deepEqual(Object.keys(SPOT), ['muttrah', 'mabela']);
  g.s.fuel = 46; g.s.money = 45; const day = g.s.day; assert.equal(travel(g, { hour: 23.5 }), 0); assert.equal(g.s.fuel, 39); assert.equal(g.s.day, day + 1); assert.ok(Math.abs(g.s.hour - .3) < 1e-6); assert.equal(g.s.money, 45); assert.equal(JSON.parse(mem.save).fuel, 39); g.s.fuel = 5; assert.ok(travel(g, { hour: 9 }) > 0); assert.ok(g.s.fuel > 30 && g.s.money < 45); g.s.fuel = 1; g.s.money = 0; travel(g, { hour: 9 }); assert.ok(g.s.fuel >= 4, 'never stranded');
});
