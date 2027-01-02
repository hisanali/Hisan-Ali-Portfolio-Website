// The rebuilt city: the shared road graph, the land beneath it, the towns on it, and getting about.
//   npm run dev, then npm run test:valley        (add a word to run one part: plan land town drive ride walk traffic transit carparks garage rescue shops floors home gardens park coast mountain airport rail port life air map screen save)
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/', only = process.argv.slice(2).filter(a => !a.startsWith('-'));
const PARTS = ['plan', 'falls', 'land', 'town', 'drive', 'ride', 'walk', 'traffic', 'transit', 'carparks', 'garage', 'rescue', 'shops', 'jams', 'blink', 'floors', 'home', 'visits', 'gardens', 'park', 'coast', 'mountain', 'airport', 'rail', 'port', 'life', 'air', 'map', 'screen', 'save', 'spawn'], odd = only.filter(a => !/^\dof\d$/.test(a) && !PARTS.includes(a));
// A name that matches nothing would otherwise run nothing, and pass.
assert.ok(!odd.length, `no such part: ${odd}; choose from ${PARTS.join(' ')}`);
// Each part has a browser of its own: one that has already drawn a dozen worlds in software stops loading new ones.
const browsers = new Set(), newPage = async (look = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); browsers.add(b);
  const page = await b.newPage({ viewport: { width: 480, height: 300 }, ...look }); page.on('close', () => { browsers.delete(b); b.close(); }); return page;
};
const problems = [], errors = [];
/** `floors 2of3` walks a third of the shops, so that three runs can share them out. */
const share = /^(\d)of(\d)$/.exec(only.find(o => /^\dof\d$/.test(o)) ?? '1of1'), parts = only.filter(o => !/^\dof\d$/.test(o));
const want = n => !parts.length || parts.includes(n);
const check = (ok, text) => { console.log(`${ok ? '  ok  ' : ' FAIL '} ${text}`); if (!ok) problems.push(text); };
const open = async (query = '', look) => {
  const page = await newPage(look);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' || /NaN/.test(m.text())) errors.push(m.text()); });
  await page.goto(new URL('?world=valley&fresh&day&quickdoors' + query, url).href, { timeout: 120000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  // The tests step the game themselves, so the drawn loop only idles.
  await page.evaluate(() => { const v = __valley; v.stop(); v.input.update = () => {}; v.persist = () => {}; });
  return page;
};
/** Page helpers: let time pass, stand somewhere, and walk by steering, as a thumb would, to a point in a shop's own frame. */
const steer = () => {
  const v = __valley; let go = null;
  v.input.update = () => { v.input.x = v.input.y = 0; if (!go) return; const Y = v.stage.yaw, [x, z] = go; v.input.x = x * Math.cos(Y) - z * Math.sin(Y); v.input.y = -x * Math.sin(Y) - z * Math.cos(Y); };
  window.sim = t => { for (let i = 0; i < t * 30; i++) v.advance(1 / 30); };
  window.put = (x, z) => { Object.assign(v.player, { x, z, vx: 0, vz: 0, sitting: false }); v.lastGood.x = x; v.lastGood.z = z; };
  window.walk = (lot, x, z, t = 9, near = 0.16, passing = false) => {
    const o = lot.place.toWorld({ x: 0, z: 0 });
    for (let i = 0; i < t * 30; i++) {
      const q = lot.place.toLocal(v.player), dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz); if (d < near) break;
      const w = lot.place.toWorld({ x: dx / d, z: dz / d }); go = [w.x - o.x, w.z - o.z]; v.advance(1 / 30); if (!passing && i % 10 === 0) v.draw(1 / 30, 33);
    }
    go = null; if (passing) return; sim(0.2); return +(v.player.y - lot.floor).toFixed(2);
  };
  // Find a way round the real walls and furniture on this floor, and walk it.
  window.find = (lot, x, z, near = 0.16) => {
    const S = 0.2, solids = v.scenery.solids, own = lot === v.shops.lots.home ? v.shops.home.obstacles() : [], free = window.free = (a, b) => { if (own.some(o => Math.hypot(a - Math.max(o.x0, Math.min(o.x1, a)), b - Math.max(o.z0, Math.min(o.z1, b))) < 0.39)) return false; const w = lot.place.toWorld({ x: a, z: b }); return !solids.push({ x: w.x, z: w.z }, 0.38); };
    const p = lot.place.toLocal(v.player), I = q => Math.round(q / S), key = (i, k) => i + ',' + k, from = new Map([[key(I(p.x), I(p.z)), null]]), queue = [[I(p.x), I(p.z)]]; let best = queue[0], gap = 99;
    for (let n = 0; n < queue.length && n < 12000; n++) { const c = queue[n], d = Math.hypot(c[0] * S - x, c[1] * S - z); if (d < gap) { gap = d; best = c; } if (d < S * 0.75 && free(c[0] * S, c[1] * S)) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const i = c[0] + a, k = c[1] + b; if (from.has(key(i, k)) || Math.hypot(i * S - p.x, k * S - p.z) > 26 || !free(i * S, k * S)) continue; from.set(key(i, k), c); queue.push([i, k]); } }
    const way = []; for (let c = best; c; c = from.get(key(...c))) way.unshift(c); for (let i = 3; i < way.length - 1; i += 3) walk(lot, way[i][0] * S, way[i][1] * S, 2, 0.24, true);
    return gap < 0.5 ? walk(lot, x, z, 4, near) : NaN;
  };
};

try {
  if (want('plan')) {
    console.log('Plan');
    const page = await open('&quiet');
    const r = await page.evaluate(() => {
      const { net } = __valley, out = { lanes: [], grades: [], ends: [], turns: [], dead: [], cut: [], cross: [], heights: [], kinds: {} };
      const roads = net.edges.filter(e => !e.foot);
      const wide = { avenue: 2.35, street: 1.9, lane: 1.9, road: 1.9 };
      for (const e of net.edges) {
        out.kinds[e.kind] = Math.round((out.kinds[e.kind] ?? 0) + e.length);
        // A 1.9 m vehicle in its lane clears both the kerb and the middle of the road.
        if (!e.foot && (e.spec.lane + 0.95 > e.hw + 0.02 || e.spec.lane - 0.95 < -0.02)) out.lanes.push(`${e.key} lane ${e.spec.lane} of ${e.hw}`);
        for (let i = 1; i < e.n; i++) { const g = Math.abs(e.y[i] - e.y[i - 1]) / e.step; if (g > e.spec.maxGrade + 0.002) { out.grades.push(`${e.key} ${g.toFixed(3)}`); break; } }
        for (const [id, s] of [[e.a, 0], [e.b, e.length]]) {
          const j = net.junctions.get(id), f = net.frame(e, s, 0);
          if (!j) { if (!net.landings.some(l => l.node === id)) out.ends.push(`${e.key}: nothing at ${id}`); continue; }
          if (Math.hypot(f.x - j.node[0], f.z - j.node[1]) > 0.6) out.ends.push(`${e.key} stops ${Math.hypot(f.x - j.node[0], f.z - j.node[1]).toFixed(1)} m from ${id}`);
          const m = net.frame(e, id === e.a ? e.t0 : e.t1, 0);
          if (Math.abs(m.y - j.y) > 0.03) out.heights.push(`${e.key} meets ${id} ${(m.y - j.y).toFixed(2)} m out`);
        }
      }
      // Every landing of a path on a road is level with that road.
      for (const l of net.landings) { const f = net.frame(l.edge, l.s, 0), j = net.junctions.get(l.node); if (j && Math.abs(j.y - f.y) > 0.6) out.heights.push(`${l.node} lands ${(j.y - f.y).toFixed(2)} m out`); }
      for (const e of net.edges) if (e.foot) for (let s = e.t0; s <= e.t1; s += 0.5) { const f = net.frame(e, s, 0), h = net.query(f.x, f.z, true); if (h && h.kerb < -0.1 && Math.abs(h.y - f.y) < 3) { out.cross.push(`${e.key} runs into ${h.edge?.key ?? h.junction.id}`); break; } }
      // Turns, swept with the longest vehicle allowed on that road.
      for (const j of net.junctions.values()) {
        if (j.foot) continue;
        const arms = j.arms.filter(a => !a.edge.foot);
        if (arms.length < 2) out.dead.push(j.id);
        if (arms.length > 1 && !(net.query(j.x, j.z, true)?.kerb < -0.5)) out.turns.push(`${j.id}: its middle is off the carriageway`);
        for (const from of arms) for (const to of arms) {
          if (from === to) continue;
          const t = __valley.traffic.turnFor(j, from, to), n = t.line.length / 2, half = from.edge.kind === 'lane' || to.edge.kind === 'lane' ? 1.86 : 2.6;
          let radius = Infinity, over = 0;
          for (let i = 1; i < n - 1; i++) {
            const [ax, az, bx, bz, cx, cz] = t.line.slice(i * 2 - 2, i * 2 + 4), a = Math.atan2(bx - ax, bz - az), b = Math.atan2(cx - bx, cz - bz), d = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)));
            radius = Math.min(radius, Math.hypot(cx - bx, cz - bz) / Math.max(1e-4, d));
            const s = Math.sin((a + b) / 2), c = Math.cos((a + b) / 2);
            for (const v of [-half * 0.75, 0, half * 0.75]) for (const u of [-0.9, 0.9]) { const h = net.query(bx + s * v + c * u, bz + c * v - s * u, true); over = Math.max(over, h ? h.kerb : 9); }
          }
          if (radius < 3 || over > 0.35) out.turns.push(`${j.id}: ${from.edge.key} to ${to.edge.key}, radius ${radius.toFixed(1)}, over the kerb ${over.toFixed(2)}`);
        }
      }
      // Two separate approaches: closing any one road never cuts off a junction.
      const nodes = [...net.junctions.values()].filter(j => !j.foot).map(j => j.id);
      for (const shut of roads) {
        const seen = new Set([nodes[0]]), q = [nodes[0]];
        while (q.length) { const id = q.pop(); for (const e of roads) if (e !== shut && (e.a === id || e.b === id)) { const o = e.a === id ? e.b : e.a; if (!seen.has(o)) { seen.add(o); q.push(o); } } }
        if (seen.size < nodes.length) out.cut.push(`${shut.key} cuts off ${nodes.filter(n => !seen.has(n))}`);
      }
      out.count = [roads.length, net.edges.length - roads.length, nodes.length, Math.round(net.edges.reduce((n, e) => n + e.length, 0))];
      out.bridges = net.edges.filter(e => e.span).map(e => `${e.name} (${e.span.style})`);
      return out;
    });
    console.log(`      ${r.count[0]} roads, ${r.count[1]} paths, ${r.count[2]} road junctions, ${r.count[3]} m in all`, JSON.stringify(r.kinds));
    console.log('      bridges:', r.bridges.join(', '));
    check(!r.lanes.length, `every lane holds a 1.9 m vehicle ${r.lanes}`);
    check(!r.grades.length, `every slope is within its limit ${r.grades}`);
    check(!r.ends.length, `every road and path ends at a junction or a landing ${r.ends}`);
    check(!r.heights.length, `every end is level with what it meets ${r.heights}`);
    check(!r.cross.length, `no path runs into a carriageway ${r.cross}`);
    check(!r.turns.length, `every junction turn is drivable\n        ${r.turns.join('\n        ')}`);
    check(!r.dead.length, `no road simply stops ${r.dead}`);
    check(!r.cut.length, `every junction has at least two separate approaches ${r.cut}`);
    await page.close();
  }

  if (want('falls')) {
    console.log('No sudden falls');
    for (const riding of [false, true]) {
      const page = await open('&quiet');
      // Walk or ride off every kind of road and path in every direction, through the game's own loop.
      const r = await page.evaluate(riding => {
        const v = __valley, { net, terrain, player: p, input } = v; v.stop(); v.persist = () => {}; input.update = () => {};
        let seed = riding ? 11 : 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, falls = [], wet = []; let far = 0;
        for (let run = 0; run < 2400; run++) {
          const e = net.edges[run % net.edges.length], f = net.frame(e, e.t0 + rnd() * (e.t1 - e.t0), 0);
          p.carSeat = 0; p.bikeSelected = riding; p.x = f.x; p.z = f.z; p.vx = p.vz = 0; v.sea.active = false; p.waterPose = undefined; v.lastGood.x = p.x; v.lastGood.z = p.z;
          let a = rnd() * Math.PI * 2; input.x = Math.sin(a); input.y = Math.cos(a); v.advance(1 / 30);
          for (let i = 0; i < 100; i++) {
            if (i === 50) { a += Math.PI * (0.5 + rnd()); input.x = Math.sin(a); input.y = Math.cos(a); }
            const { x, y, z } = p; v.advance(1 / 30); const d = Math.hypot(p.x - x, p.z - z); far += d;
            if (d < 2 && !v.sea.active && Math.abs(p.y - y) > 0.3 + 1.05 * d) falls.push([+(p.y - y).toFixed(2), +x.toFixed(1), +z.toFixed(1)]);
            if (z < 175 && terrain.depth(p.x, p.z) > 0.2 && !net.query(p.x, p.z)?.span) wet.push([+x.toFixed(1), +z.toFixed(1)]);
          }
        }
        return { far: Math.round(far), falls: falls.length, first: falls.slice(0, 5), wet: wet.length, firstWet: wet.slice(0, 5) };
      }, riding);
      check(r.far > 5000 && !r.falls && !r.wet, `nobody drops suddenly ${riding ? 'on a bicycle, or rides' : 'on foot, or walks'} into a stream ${JSON.stringify(r)}`);
      await page.close();
    }
  }
  if (want('land')) {
    console.log('Land');
    const page = await open('&quiet');
    const r = await page.evaluate(() => {
      const { net, terrain, scenery } = __valley, bad = []; let worst = -9, where = '', n = 0;
      for (const e of net.edges) for (let s = e.t0; s <= e.t1; s += 0.7) for (let l = -e.left; l <= e.right + 0.01; l += 0.45) {
        const f = net.frame(e, s, l), over = terrain.meshHeight(f.x, f.z) - f.y; n++;
        if (over > worst) { worst = over; where = `${e.key} at ${f.x.toFixed(0)}, ${f.z.toFixed(0)}`; }
      }
      for (const j of net.junctions.values()) for (let x = -j.radius; x <= j.radius; x += 0.5) for (let z = -j.radius; z <= j.radius; z += 0.5) {
        const h = net.query(j.x + x, j.z + z); if (h?.junction !== j || h.d > 0) continue;
        const over = terrain.meshHeight(j.x + x, j.z + z) - j.y; n++;
        if (over > worst) { worst = over; where = `junction ${j.id}`; }
      }
      // Nothing solid stands on a carriageway, a pavement's clear strip or a path.
      const seen = new Set();
      for (const e of net.edges) for (let s = e.t0 + 1; s <= e.t1 - 1; s += 1) {
        const c = net.frame(e, s, 0);
        for (const o of scenery.solids.near(c.x, c.z, 9)) {
          if (seen.has(o)) continue;
          for (let l = -e.hw + 0.1; l <= e.hw - 0.1; l += 0.5) {
            const x = c.x - c.tz * l - o.x, z = c.z + c.tx * l - o.z, u = x * o.c - z * o.s, v = x * o.s + z * o.c;
            if (Math.abs(u) < o.hw && Math.abs(v) < o.hd) { seen.add(o); bad.push(`${e.key} s${s | 0} (${c.x | 0},${c.z | 0}) ${o.hw.toFixed(1)}x${o.hd.toFixed(1)}`); break; }
          }
        }
      }
      // Nor does the edge of a business's plot, where its walls are.
      const near = [];
      for (const l of terrain.lots.plots) {
        let least = 9, at = ''; const r = l.rect, id = l.def?.id ?? 'home';
        for (let x = r.x0; x <= r.x1 + 0.01; x += 0.5) for (let z = r.z0; z <= r.z1 - 1.2; z += 0.5) {
          if (x > r.x0 + 0.4 && x < r.x1 - 0.4 && z > r.z0 + 0.4) continue;
          const p = l.place.toWorld({ x, z }), q = net.query(p.x, p.z); if (q && q.d < least) { least = q.d; at = `${id} ${q.d.toFixed(2)} m at ${p.x | 0},${p.z | 0}`; }
        }
        if (least < 0.25) near.push(at);
      }
      return { worst, where, n, bad, near };
    });
    check(!r.near.length, `every business stays inside its own plot, clear of the pavements ${r.near}`);
    check(r.worst < 0.01, `no land shows through any road, pavement or path: ${r.n} samples, closest ${(-r.worst * 100).toFixed(1)} cm below (${r.where})`);
    check(!r.bad.length, `nothing solid stands in a carriageway or path ${r.bad.slice(0, 12).join('; ')} ${r.bad.length}`);
    await page.close();
  }

  // One traveller, three ways. The line covers the network in both directions; no step may jump.
  if (want('town')) {
    console.log('Downtown and Old Town');
    const page = await open('&quiet');
    const r = await page.evaluate(async () => {
      const { PLAZAS, TOWNS } = await import('/src/valley/plan.ts'), { polyDistance } = await import('/src/valley/paving.ts'), { doorway } = await import('/src/valley/buildings.ts');
      const { net, terrain, scenery: s } = __valley, paving = terrain.paving, out = { proud: -9, thin: 9, n: 0, thinAt: '', proudAt: '', crowd: [], squares: [], doors: [], doorsTried: 0, stuck: [], floats: [], twins: [], kinds: 0 };
      const body = 0.3, step = 0.3, W = 1200, key = (i, j) => i * W + j, X = -190, Z = -60;
      const dry = (x, z) => !s.solids.near(x, z, 1).some(o => { const dx = x - o.x, dz = z - o.z, u = Math.abs(dx * o.c - dz * o.s) - o.hw, v = Math.abs(dx * o.s + dz * o.c) - o.hd; return Math.hypot(Math.max(0, u), Math.max(0, v)) < body && u < body && v < body; });
      for (const town of TOWNS) {
        const xs = town.poly.map(p => p[0]), zs = town.poly.map(p => p[1]);
        for (let x = Math.min(...xs) - 5; x < Math.max(...xs) + 5; x += 0.37) for (let z = Math.min(...zs) - 35; z < Math.max(...zs) + 5; z += 0.37) {
          const h = paving.height(x, z); if (h === undefined) continue;
          const hit = net.query(x, z), land = terrain.landHeight(x, z); out.n++;
          if (hit && hit.d < -0.02 && !hit.span) { const over = h - hit.y; if (over > out.proud) { out.proud = over; out.proudAt = x.toFixed(0) + ',' + z.toFixed(0); } }
          else if ((!hit || hit.d > 0.3) && h - land < out.thin) { out.thin = h - land; out.thinAt = x.toFixed(0) + ',' + z.toFixed(0); }
        }
      }
      // Walk outward from a pavement in each town over everything a person could stand on.
      const reached = new Set(), queue = [];
      for (const [x, z] of [[66, 47], [-120, 50.9], [240, 24]]) { const i = Math.round((x - X) / step), j = Math.round((z - Z) / step); reached.add(key(i, j)); queue.push([i, j]); }
      while (queue.length) {
        const [i, j] = queue.pop();
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = i + a, q = j + b, k = key(p, q); if (p < 0 || q < 0 || p > 1599 || q > W - 1 || reached.has(k)) continue; const x = X + p * step, z = Z + q * step; if (z > 176 || !dry(x, z)) continue; reached.add(k); queue.push([p, q]); }
      }
      const near = (x, z, r) => { const n = Math.ceil(r / step), i = Math.round((x - X) / step), j = Math.round((z - Z) / step); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) if (reached.has(key(i + a, j + b))) return true; return false; };
      for (const p of PLAZAS) {
        for (const o of s.lots) if (Math.hypot(o.x - p.cx, o.z - p.cz) > 3 && polyDistance(p.poly, o.x, o.z) < 1) out.crowd.push(p.key + ' ' + o.x.toFixed(0) + ',' + o.z.toFixed(0));
        let open = 0, got = 0;
        for (let x = p.cx - 30; x < p.cx + 30; x += 0.6) for (let z = p.cz - 30; z < p.cz + 30; z += 0.6) if (polyDistance(p.poly, x, z) < -0.5 && dry(x, z)) { open++; if (near(x, z, 0.3)) got++; }
        out.squares.push([p.key, open, got / open]);
      }
      const inTown = (x, z) => TOWNS.some(t => polyDistance(t.poly, x, z) < 0) || PLAZAS.some(p => polyDistance(p.poly, x, z) < 6);
      for (const { o, h, ry } of s.shops) { if (!inTown(o.x, o.z)) continue; out.doorsTried++; const u = doorway(h).x, v = h.d / 2 + (h.ground === 'arcade' ? 1.2 : 0.75), x = o.x + u * o.c + v * o.s, z = o.z - u * o.s + v * o.c; if (!near(x, z, 0.5)) out.doors.push(x.toFixed(0) + ',' + z.toFixed(0)); }
      // Some people belong on something: a swing, a rug, a boat, or a jetty with their legs over the edge.
      const aloft = new Set(['swing', 'seesaw', 'slide', 'row', 'ride', 'bathe', 'float']), on = new Set([...aloft, 'picnic', 'dig', 'fish', 'sun']);
      // Somebody at a bench or a stall stands right up to it, closer than anybody would walk past.
      const atWork = p => (p.doing === 'tend' || p.doing === 'browse') && !__valley.fleet[0].solids.near(p.x, p.z, 0.6).some(o => { const dx = p.x - o.x, dz = p.z - o.z; return Math.max(Math.abs(dx * o.c - dz * o.s) - o.hw, Math.abs(dx * o.s + dz * o.c) - o.hd) < 0.06; });
      for (const p of s.places) { if (p.raised) continue; const y = terrain.ground(p.x, p.z); if ((p.doing === 'bathe' || p.doing === 'float') ? y - p.y > 0.02 || terrain.water(p.x, p.z) < 0.7 : !aloft.has(p.doing) && Math.abs(y - p.y) > 0.16) out.floats.push(p.doing + ' ' + p.x.toFixed(0) + ',' + p.z.toFixed(0) + ' ' + (p.y - y).toFixed(2)); if (p.doing !== 'sit' && p.doing !== 'sell' && !on.has(p.doing) && !dry(p.x, p.z) && !atWork(p)) out.stuck.push(p.doing + ' ' + p.x.toFixed(1) + ',' + p.z.toFixed(1)); }
      // The same design never stands next door to itself.
      for (const a of s.shops) for (const b of s.shops) if (a !== b && a.kind === b.kind && a.h.style !== 'works' && a.h.style !== 'home' && inTown(a.o.x, a.o.z) && Math.hypot(a.o.x - b.o.x, a.o.z - b.o.z) < (a.h.w + b.h.w) / 2 + 2) out.twins.push(a.kind + ' ' + a.o.x.toFixed(0) + ',' + a.o.z.toFixed(0));
      out.kinds = new Set(s.shops.filter(q => inTown(q.o.x, q.o.z)).map(q => q.kind)).size;
      return out;
    });
    check(r.proud < 0, `no paving stands above a road, pavement or path: ${r.n} samples, closest ${(-r.proud * 100).toFixed(1)} cm below (${r.proudAt})`);
    check(r.thin > 0.002, `paving always covers the land: thinnest ${(r.thin * 100).toFixed(1)} cm (${r.thinAt})`);
    check(!r.crowd.length, `no building stands in a square ${r.crowd}`);
    for (const [name, n, got] of r.squares) check(n > 200 && got > 0.985, `${name} square is open to walk through: ${(got * 100).toFixed(1)}% of ${n} spots reached from the street`);
    check(r.doorsTried > 60 && !r.doors.length, `all ${r.doorsTried} front doors can be walked up to ${r.doors.join(' ')}`);
    check(!r.stuck.length, `nobody stands inside anything ${r.stuck.join('; ')}`);
    check(!r.floats.length, `everybody is on the ground ${r.floats.join('; ')}`);
    check(!r.twins.length && r.kinds >= 18, `${r.kinds} building designs, never the same one twice in a row ${r.twins}`);
    await page.close();
  }

  const travel = mode => page => page.evaluate(mode => {
    const v = __valley, { net, player: p, car } = v, dt = 1 / 30, drive = mode === 'drive';
    const edges = net.edges.filter(e => drive ? !e.foot : mode === 'ride' ? e.kind !== 'trail' : true);
    // A tour that uses every edge both ways: go on to an unused direction, else to the nearest one.
    const left = new Set(edges.flatMap(e => [e.key + '+', e.key + '-'])), tour = [];
    const jump = new Map();   // path landings join the road they meet
    for (const l of net.landings) { const e = l.edge; for (const [n, s] of [[e.a, 0], [e.b, e.length]]) { (jump.get(l.node) ?? jump.set(l.node, []).get(l.node)).push([n, e, l.s, s]); (jump.get(n) ?? jump.set(n, []).get(n)).push([l.node, e, s, l.s]); } }
    const exits = id => [...edges.filter(e => e.a === id).map(e => [e.b, e, 0, e.length]), ...edges.filter(e => e.b === id).map(e => [e.a, e, e.length, 0]), ...(drive ? [] : jump.get(id) ?? [])];
    let at = 'bridge', came = null;
    const whole = ([, e, a, b]) => a === 0 && b === e.length ? e.key + '+' : a === e.length && b === 0 ? e.key + '-' : '';
    while (left.size) {
      const q = [[at, came, []]], seen = new Set(); let found = null;
      while (q.length && !found) {
        const [id, last, way] = q.shift();
        for (const x of exits(id)) {
          if (x[1] === last && way.length + tour.length && !(net.junctions.get(id)?.arms.length < 2)) continue;
          const next = [...way, x]; if (left.has(whole(x))) { found = next; break; }
          const k = x[0] + '|' + x[1].key + x[2]; if (!seen.has(k)) { seen.add(k); q.push([x[0], x[1], next]); }
        }
      }
      if (!found) break;
      for (const x of found) { tour.push(x); left.delete(whole(x)); at = x[0]; came = x[1]; }
    }
    const line = [];
    for (const [n, [, e, a, b]] of tour.entries()) {
      // From one road into the next, a cyclist rides round the corner as a car does, not straight over the pavement.
      const [last, was, , end] = tour[n - 1] ?? [];
      if (mode === 'ride' && was && !was.foot && !e.foot && (end === 0 || end === was.length) && (a === 0 || a === e.length)) {
        const j = net.junctions.get(last), from = j.arms.find(q => q.edge === was && q.atStart === (end === 0)), to = j.arms.find(q => q.edge === e && q.atStart === (a === 0));
        if (from && to && from !== to) { const l = v.traffic.turnFor(j, from, to).line; for (let k = 2; k < l.length - 2; k += 4) line.push([l[k], l[k + 1], e.key, j.y]); }
      }
      const dir = Math.sign(b - a), lat = drive ? -dir * e.spec.lane : e.foot ? 0 : -dir * (mode === 'ride' && e.spec.bike ? e.hw - e.spec.bike / 2 : mode === 'ride' ? e.spec.lane : (dir > 0 ? (e.hw + e.left) / 2 : (e.hw + e.right) / 2));
      const from = Math.min(Math.max(a, e.t0), e.t1), to = Math.min(Math.max(b, e.t0), e.t1);
      for (let s = from; dir > 0 ? s < to : s > to; s += dir * 1.5) { const f = net.frame(e, s, lat); line.push([f.x, f.z, e.key, f.y]); }
    }
    const start = line[0], second = line[2];
    const rot = Math.atan2(second[0] - start[0], second[1] - start[1]);
    if (drive) { car.put(start[0], start[1], rot); car.driving = true; car.seat(p); } else { p.x = start[0]; p.z = start[1]; p.rot = rot; p.bikeSelected = mode === 'ride'; }
    p.y = v.terrain.ground(p.x, p.z); v.lastGood.x = p.x; v.lastGood.z = p.z; v.step = 0; v.car.x = drive ? v.car.x : 9999; if (!drive) v.car.box.x = 9999;
    v.port.rest = 1e9;   // the port's lorries stay away too, so that nothing but the city itself can be in the way
    v.vault.watch = () => {};   // the streets themselves must be clear; `npm run test:drive` tries the hop over a garden fence
    v.input.sprinting = mode === 'walk'; v.stage.setView('straight'); v.stage.behind = false;
    let i = 0, reached = 0, time = 0, far = 0, worst = 0, rise = 0, riseAt = '', stuck = 0, back = 0, backs = 0, calm = 0, off = 0, offAt = '', wet = 0, low = 0; const jams = [];
    const top = drive ? 11 : mode === 'ride' ? 16 : 5;
    while (i < line.length - 1 && time < 14000) {
      const reach = drive ? 3.4 + Math.max(0, car.speed) * 0.34 : mode === 'ride' ? 3.6 : 1.7;
      let n = 0; while (i < line.length - 1 && Math.hypot(line[i][0] - p.x, line[i][1] - p.z) < reach && n++ < 40) i++;
      const dx = line[i][0] - p.x, dz = line[i][1] - p.z, d = Math.hypot(dx, dz) || 1, yaw = v.stage.yaw;
      // Look ahead and ease off for bends, as a person would.
      const g = line[Math.min(line.length - 1, i + 7)], bend = Math.abs(Math.atan2(Math.sin(Math.atan2(g[0] - p.x, g[1] - p.z) - p.rot), Math.cos(Math.atan2(g[0] - p.x, g[1] - p.z) - p.rot)));
      const k = drive ? Math.max(0.34, 0.85 - bend * 0.8) * 11 / car.spec.top : mode === 'ride' ? Math.max(0.3, 0.6 - bend * 0.35) : 1;
      v.input.x = (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d * k; v.input.y = (-dx * Math.sin(yaw) - dz * Math.cos(yaw)) / d * k;
      v.input.braking = drive && car.speed > car.spec.top * k + 0.6;
      // Up against a post or a wall: back off a little and try again, as a person would. Nothing keeps a car on the road any more.
      if (drive && stuck > 0.7 && back <= 0 && Math.abs(car.speed) < 0.4) { back = 1.3; backs++; calm = 5; }
      calm -= dt;
      if (back > 0) { back -= dt; const a = Math.sin(p.rot), b = Math.cos(p.rot); v.input.x = -a * Math.cos(yaw) + b * Math.sin(yaw); v.input.y = a * Math.sin(yaw) + b * Math.cos(yaw); v.input.braking = false; }
      const x = p.x, z = p.z, y = p.y; v.advance(dt); time += dt;
      const move = Math.hypot(p.x - x, p.z - z); far += move; worst = Math.max(worst, move);
      if (Math.abs(p.y - y) > rise) { rise = Math.abs(p.y - y); riseAt = `${line[i][2]} (${p.x.toFixed(0)}, ${p.z.toFixed(0)})`; }
      const h = net.query(p.x, p.z, drive), out = h ? (drive ? h.kerb + 0.9 : h.d) : 9; if (out > off && calm <= 0) { off = out; offAt = `${line[i][2]} (${p.x.toFixed(0)}, ${p.z.toFixed(0)})`; }
      low = Math.min(low, p.y - v.terrain.ground(p.x, p.z));
      if (v.terrain.depth(p.x, p.z) > 0.3 && !h?.span) wet++;
      stuck = i === reached ? stuck + dt : 0; reached = i;   // no progress along the route, however much it wriggles
      if (stuck > (mode === 'walk' ? 22 : 6)) { jams.push(`${line[i][2]} (${p.x.toFixed(2)}, ${p.z.toFixed(2)}) rot ${p.rot.toFixed(3)}${drive ? `, ${car.speed.toFixed(2)} m/s, ${car.fits(car.x, car.z, car.rot, []) ? 'clear' : 'over'}` : ''}, wants (${line[i][0].toFixed(1)}, ${line[i][1].toFixed(1)})`); if (jams.length > 14) break;
        i = Math.min(line.length - 2, i + 8); const a = line[i], b = line[i + 1], r = Math.atan2(b[0] - a[0], b[1] - a[1]); if (drive) { car.put(a[0], a[1], r); car.seat(p); } else { p.x = a[0]; p.z = a[1]; p.y = v.terrain.ground(a[0], a[1]); p.vx = p.vz = 0; } v.lastGood.x = p.x; v.lastGood.z = p.z; stuck = 0; }
    }
    return { done: i >= line.length - 1, unreached: [...left], far: Math.round(far), time: Math.round(time), speed: far / time, step: worst, limit: top * dt * 1.15, rise, riseAt, off, offAt, wet, low, jams, backs, edges: edges.length, runs: tour.length };
  }, mode);
  for (const [mode, name, most] of [['drive', 'Driving', 5], ['ride', 'Cycling', 1.8], ['walk', 'Walking', 2.5]]) if (want(mode)) {
    console.log(name);
    const page = await open('&quiet'), r = await travel(mode)(page);
    console.log(`      ${r.far} m over ${r.edges} streets and paths in ${r.time} s of play, ${r.speed.toFixed(1)} m/s`);
    check(!r.unreached.length, `the tour covers every one in both directions ${r.unreached}`);
    // The test's own driver loses the road a few times, now that nothing holds a car on it, and is put back. `npm run test:drive` checks that a car itself is never held.
    check(r.done && r.jams.length <= (mode === 'drive' ? 4 : 0), `it gets all the way round without sticking${mode === 'drive' ? `, backing off something ${r.backs} times` : ''} ${r.jams.length ? r.jams.length + '\n        ' + r.jams.join('\n        ') : ''}`);
    check(r.step <= r.limit || r.jams.length > 0, `no step is a jump: longest ${r.step.toFixed(2)} m, limit ${r.limit.toFixed(2)}`);
    check(r.rise < 0.28, `height changes smoothly: most in a step ${r.rise.toFixed(2)} m at ${r.riseAt}`);
    check(r.off < most, `it stays on the road or path: farthest over ${r.off.toFixed(2)} m at ${r.offAt}`);
    check(r.wet === 0, `it never wades ${r.wet || ''}`);
    check(r.low > -0.52, `it never sinks into the ground: lowest ${r.low.toFixed(2)} m`);
    await page.close();
  }

  if (want('traffic')) {
    console.log('Traffic');
    const page = await open('&at=87,41');
    const r = await page.evaluate(() => {
      const v = __valley, { traffic, net } = v, dt = 1 / 30, hits = new Map(), jams = new Map(), off = new Map(); let jump = 0, spin = 0, far = 0, moving = 0, n = 0;
      const last = new Map(traffic.cars.map(c => [c, [c.x, c.z, c.rot]]));
      const axes = o => [[o.c, -o.s, o.hw], [o.s, o.c, o.hd]];
      const deep = (a, b) => { let least = 9; for (const [x, z] of [...axes(a), ...axes(b)]) { const span = o => axes(o).reduce((q, [u, w, h]) => q + Math.abs(u * x + w * z) * h, 0); least = Math.min(least, span(a) + span(b) - Math.abs((a.x - b.x) * x + (a.z - b.z) * z)); } return least; };
      const minutes = 12;
      for (let t = 0; t < minutes * 1800; t++) {
        // The whole city, with its buses, taxis, car parks and rescue service.
        v.advance(dt);
        traffic.cars.forEach((c, i) => {
          const l = last.get(c) ?? [c.x, c.z, c.rot]; last.set(c, [c.x, c.z, c.rot]); for (const k of last.keys()) if (!traffic.cars.includes(k)) last.delete(k); if (c.halted) return; let move = Math.hypot(c.x - l[0], c.z - l[1]); if (move > 0.5 && traffic.hidden(l[0], l[1]) && traffic.hidden(c.x, c.z)) return; jump = Math.max(jump, move); far += move; if (c.v > 0.3) moving++; n++;
          spin = Math.max(spin, Math.abs(Math.atan2(Math.sin(c.rot - l[2]), Math.cos(c.rot - l[2]))));
          // A taxi drawn in behind another at its rank is only waiting its turn.
          if (c.waited > 45 && !(c.role === 'taxi' && c.shift < -1.5)) jams.set(c.id, `${c.kind} ${c.id} on ${c.edge.key}, ${Math.round(c.waited)} s, ${c.x | 0},${c.z | 0}`);
          if (t % 6 === 0) {
            for (let k = i + 1; k < traffic.cars.length; k++) { const o = traffic.cars[k]; if (Math.abs(o.x - c.x) < 6 && Math.abs(o.z - c.z) < 6 && Math.abs(o.y - c.y) < 2) { const d = deep(c.box, o.box); if (d > 0.25) { const key = c.id + '-' + o.id, was = hits.get(key); if (!was || d > was.d) hits.set(key, { d, n: (was?.n ?? 0) + 1, at: `${c.kind} ${c.turn ? 'turning' : c.edge.key} and ${o.kind} ${o.turn ? 'turning' : o.edge.key} at ${c.x | 0},${c.z | 0}` }); else was.n++; } } }
            // Its corners, not its centre: the invisible seam between a road and a junction also counts as an edge.
            const b = c.box; let over = -9; for (const q of [-0.75, 0, 0.75]) for (const u of [-0.95, 0.95]) over = Math.max(over, net.query(c.x + b.s * b.hd * q + b.c * b.hw * u, c.z + b.c * b.hd * q - b.s * b.hw * u, true)?.kerb ?? 9);
            if (over > 0.4 && over > (off.get(c.id)?.over ?? 0)) off.set(c.id, { over, at: `${c.kind} ${over.toFixed(2)} m over at ${c.x.toFixed(0)},${c.z.toFixed(0)} ${c.turn ? 'turning at ' + c.turn.junction?.id : 'on ' + c.edge.key}` });
          }
        });
      }
      return { cars: traffic.cars.length, hits: [...hits.values()], jams: [...jams.values()], off: [...off.values()].map(o => o.at), jump, spin, minutes, speed: far / n / dt, moving: moving / n };
    });
    console.log(`      ${r.cars} vehicles for ${r.minutes} minutes, ${r.speed.toFixed(1)} m/s on average, moving ${(r.moving * 100).toFixed(0)}% of the time`);
    check(!r.hits.length, `no two vehicles overlap ${r.hits.map(h => `\n        ${h.d.toFixed(2)} m, ${h.n}x: ${h.at}`).slice(0, 14).join('')}`);
    check(r.jams.length < 3 && !r.jams.some(j => +j.match(/(\d+) s/)[1] > 90), `queues clear: at most a car or two waits more than 45 s ${r.jams}`);
    check(!r.off.length, `everybody stays on the carriageway ${r.off.slice(0, 12).map(o => '\n        ' + o).join('')}`);
    check(r.jump < 0.5 && r.spin < 0.2, `nobody sees a vehicle jump or snap round: ${r.jump.toFixed(2)} m, ${r.spin.toFixed(2)} rad`);
    await page.close();
  }

  if (want('transit')) {
    console.log('Buses and taxis');
    const page = await open('&at=20,60'); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, T = v.transit, K = v.scenery.kerbs, p = v.player, out = { missed: K.missed, stops: K.stops.length, ranks: K.ranks.length, unserved: [], wait: 0, slots: K.stops.filter(k => k.slots.length < 2).map(k => k.id) };
      const served = new Set(), blocked = [];
      for (const k of [...K.stops, ...K.ranks]) { const g = v.terrain.ground(k.board.x, k.board.z); if (!Number.isFinite(g) || v.scenery.solids.near(k.board.x, k.board.z, 0.5).some(o => Math.abs((k.board.x - o.x) * o.c - (k.board.z - o.z) * o.s) < o.hw && Math.abs((k.board.x - o.x) * o.s + (k.board.z - o.z) * o.c) < o.hd)) blocked.push(k.id); }
      for (let i = 0; i < 720; i++) { sim(0.5); for (const b of T.buses) { if (b.at) served.add(b.at.id); out.wait = Math.max(out.wait, b.car.waited); } }
      out.unserved = K.stops.filter(k => !served.has(k.id)).map(k => k.id); out.blocked = blocked; out.buses = T.buses.length;
      // Closing the game on the way must leave the player on foot, clear of everything and off the carriageway.
      const left = { asked: 0, bad: [] }, leave = how => {
        Object.getPrototypeOf(v).persist.call(v); const { x, z } = v.save, q = v.net.query(x, z, true), on = { x, z }; v.touching(on); left.asked++;
        if (Math.hypot(on.x - x, on.z - z) > 0.15 || !(q && q.kerb >= 0 || !q) || !Number.isFinite(v.terrain.ground(x, z)) || Math.hypot(x - p.x, z - p.z) > 60) left.bad.push(`${how} ${x.toFixed(1)},${z.toFixed(1)} ${q?.kerb.toFixed(2)}`);
      };
      // A ride: from the square to wherever the bus goes next but one.
      const stop = K.stops.find(k => k.id === 'square'); put(stop.board.x, stop.board.z);
      let n = 0; while (!/^Bus/.test(T.spot()?.label ?? '') && n++ < 700) sim(0.5);
      out.came = T.spot()?.label; v.useVehicle(); sim(0.5); out.where = T.where; out.cost = v.shops.save.money;
      n = 0; while (T.aboard?.bus?.at && n++ < 60) sim(0.5); sim(3); out.high = +(p.y - v.terrain.ground(p.x, p.z)).toFixed(1); v.useVehicle();
      n = 0; while (T.riding && n++ < 400) { sim(0.5); leave('bus'); } sim(1); out.off = !T.riding && !v.touching({ x: p.x, z: p.z }) && Math.abs(p.y - v.terrain.ground(p.x, p.z)) < 0.5; out.gone = Math.round(Math.hypot(p.x - stop.board.x, p.z - stop.board.z));
      // A taxi: one is called to a rank if none is there, and goes where the map is tapped.
      n = 0; let t; while (!(t = T.taxis.find(q => q.free && !q.fare && q.car.halted)) && n++ < 400) sim(0.5);
      put(t.rank.board.x, t.rank.board.z); sim(1); out.taxi = T.spot()?.label; v.useVehicle(); out.map = v.map.open; v.map.pick(-73, 75, 8); v.map.confirm(); sim(1); out.to = T.where;
      n = 0; while (T.riding && n++ < 800) { sim(0.5); leave('taxi'); } out.left = left; out.there = Math.round(Math.hypot(p.x + 73, p.z - 75)); out.cash = v.shops.save.money; out.free = v.touching({ x: p.x, z: p.z });
      return out;
    });
    check(!r.missed.length && r.stops >= 19 && r.ranks >= 6 && !r.blocked.length && !r.slots.length, `${r.stops} bus stops and ${r.ranks} taxi ranks all stand on clear pavement, with room to wait ${[r.missed, r.blocked, r.slots].flat()}`);
    check(!r.unserved.length && r.wait < 45, `${r.buses} buses call at every stop in 6 minutes, held up ${r.wait.toFixed(0)} s at most ${r.unserved}`);
    check(/^Bus/.test(r.came) && /^Bus \d to /.test(r.where) && r.high > 1 && r.off && r.gone > 40, `the player boards a bus, rides ${r.gone} m on the top deck and gets off on the pavement (${r.came}, ${r.where}, ${r.high} m up)`);
    check(r.taxi === 'Take taxi' && r.map && /Golden Crumb/.test(r.to) && r.there < 25 && !r.free, `a taxi takes the player to the place picked on the map, ${r.there} m from the door`);
    check(r.left.asked > 60 && !r.left.bad.length, `closing the game at any moment of a ride leaves the player on the pavement (${r.left.asked} tries) ${r.left.bad.slice(0, 4).join('; ')}`);
    check(r.cash === r.cost, 'rides cost nothing');
    await page.close();
  }

  if (want('carparks')) {
    console.log('Car parks');
    const page = await open('&at=34,40'); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, T = v.traffic, C = v.carparks, parks = v.terrain.lots.parks, ways = {}, hits = new Map(), out = { parks: parks.length, stuck: 0, n: 0, tight: [] };
      const axes = o => [[o.c, -o.s, o.hw], [o.s, o.c, o.hd]];
      const deep = (a, b) => { let least = 9; for (const [x, z] of [...axes(a), ...axes(b)]) { const span = o => axes(o).reduce((q, [u, w, h]) => q + Math.abs(u * x + w * z) * h, 0); least = Math.min(least, span(a) + span(b) - Math.abs((a.x - b.x) * x + (a.z - b.z) * z)); } return least; };
      const prev = C.state.map(q => q.way);
      for (let i = 0; i < 2400; i++) {
        sim(0.2); C.state.forEach((q, k) => { if (q.way && q.way !== prev[k]) { (ways[q.id] ??= {})[q.way] = (ways[q.id][q.way] ?? 0) + 1; } prev[k] = q.way; out.stuck = Math.max(out.stuck, q.stuck); });
        for (const c of T.parked) { if (c.role === 'rescue') continue; for (const o of [...T.cars, ...T.parked]) if (o !== c && Math.abs(o.y - c.y) < 2 && Math.hypot(o.x - c.x, o.z - c.z) < 7) { const d = deep(o.box, c.box); if (d > 0.12) hits.set([c.id, o.id].sort().join('-'), `${d.toFixed(2)} m, ${c.kind} and ${o.kind} at ${c.x.toFixed(0)},${c.z.toFixed(0)}`); } for (const w of v.scenery.solids.near(c.x, c.z, 4)) if (deep(w, c.box) > 0.05) hits.set('wall ' + c.id, `${c.kind} and a wall at ${c.x.toFixed(0)},${c.z.toFixed(0)}`); }
      }
      out.ways = ways; out.hits = [...hits.values()]; out.idle = parks.filter(q => !ways[q.id]?.out || !ways[q.id]?.pull).map(q => q.id); out.came = Object.values(ways).reduce((n, w) => n + (w.in ?? 0), 0);
      // The player's own car goes in, into a bay, and fits all the way.
      const car = v.fleet[0];
      for (const P of parks) { const pts = [...P.way.in, ...P.into(2)].map(q => P.place.toWorld(q)); car.x = pts[0].x; car.z = pts[0].z; for (let i = 0; i < pts.length; i++) { const n = pts[Math.min(pts.length - 1, i + 1)], b = pts[Math.max(0, i - 1)]; if (car.fits(pts[i].x, pts[i].z, Math.atan2(n.x - b.x, n.z - b.z), []) === false) out.tight.push(P.id); } }
      return out;
    });
    check(r.parks === 5 && !r.idle.length && r.came >= 3, `cars back out of their bays and drive away from all ${r.parks} car parks, and ${r.came} came in and parked ${r.idle}`);
    check(!r.hits.length && r.stuck < 12, `nothing touches a wall or another car on the way, and nobody is stuck (${r.stuck.toFixed(1)} s) ${r.hits}`);
    check(!r.tight.length, `the player's own car fits in and into a bay at each ${[...new Set(r.tight)]}`);
    await page.close();
  }

  if (want('garage')) {
    console.log('Skyline Parking');
    const page = await open('&at=232,20'); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, out = { legs: [], falls: [], camera: 0, jump: 0, lift: [], feet: [] };
      let was = null;
      const see = where => { const c = P.carSeat ? v.car : P, e = v.stage.camera.position; if (was && Math.abs(c.y - was) > 0.3) out.falls.push(`${where} ${was.toFixed(2)}>${c.y.toFixed(2)} at ${c.x.toFixed(1)},${c.z.toFixed(1)}`); was = c.y; };
      const look = y => { v.draw(1 / 30, 33); const e = v.stage.camera.position, inside = e.x > 216.3 && e.x < 244.7 && e.z > -23.7 && e.z < 13; if (y < 2 && !(e.x < 226.3 && e.z > -12) && (!inside || e.y > 4.4 || e.y < 0.95)) out.camera++; };
      const onFoot = (x, z, t = 12) => { const o = { place: { toWorld: q => q, toLocal: q => q }, floor: 0 }; for (let i = 0; i < t * 2; i++) { walk(o, x, z, 0.5, 0.2, true); see('foot'); if (Math.hypot(P.x - x, P.z - z) < 0.25) break; } const d = Math.hypot(P.x - x, P.z - z); return d < 0.5; };
      /** Drive by wheel and pedals along these points, and stop at the last. */
      const drive = (name, pts) => {
        const c = v.car, pedals = { steer: 0, gas: false, brake: false }, steering = v.input.update; Object.defineProperty(v.input, 'pedals', { get: () => pedals, set: () => {}, configurable: true }); let t = 0, n = 0, slow = 0; v.input.update = () => {}; was = c.y;
        for (; n < pts.length && t < 70; t += 1 / 30) {
          const [x, z] = pts[n], last = n === pts.length - 1, d = Math.hypot(x - c.x, z - c.z); if (d < (last ? 1 : 2.2)) { n++; continue; }
          const want = Math.atan2(x - c.x, z - c.z), err = Math.atan2(Math.sin(want - c.rot), Math.cos(want - c.rot));
          pedals.steer = Math.max(-1, Math.min(1, -err * 2)); const top = Math.abs(err) > 0.5 || last && d < 5 ? 2 : 5; pedals.gas = c.speed < top; pedals.brake = c.speed > top + 1.5;
          v.advance(1 / 30); see(name); if (Math.abs(c.speed) < 0.1) slow += 1 / 30; if (Math.round(t * 30) % 25 === 0) look(c.y);
        }
        pedals.gas = false; pedals.brake = true; pedals.steer = 0; for (let i = 0; i < 40 && c.speed > 0.05; i++) v.advance(1 / 30); delete v.input.pedals; v.input.pedals = undefined; v.input.update = steering;
        out.legs.push({ name, done: n === pts.length, x: +c.x.toFixed(1), y: +c.y.toFixed(2), z: +c.z.toFixed(1), slow: +slow.toFixed(1), t: +t.toFixed(0), hit: c.hits ?? 0 });
      };
      const c = v.fleet[0]; window.step = sim;
      const board = () => { v.getIn(c); for (let i = 0; i < 300 && (v.boarding || !P.carSeat); i++) v.advance(1 / 30); sim(0.3); };
      const off = () => { v.useVehicle(); for (let i = 0; i < 300 && (v.boarding || P.carSeat); i++) v.advance(1 / 30); sim(0.3); };
      c.stand(223.6, 23, Math.PI, 4.6); put(221.5, 24.5); sim(0.5); board(); out.seat = P.carSeat; Object.assign(c, { x: 223.6, z: 19, rot: Math.PI }); sim(0.1);
      const turn = [[223.6, 12], [223.6, 0], [223.6, -12], [226.5, -16], [232, -16.5], [235.3, -12]], lane = [235.3, 0];
      drive('down', [...turn, lane, [235.3, 6]]); out.below = +c.y.toFixed(2);
      off(); out.out = !P.carSeat; out.stood = +P.y.toFixed(2);
      // To the lift, by the doors towards the cars, and up to the street.
      const floors = [], ride = (i, name) => {
        was = P.y; const ok = onFoot(242.5, 9.2); sim(3); const inn = onFoot(242.5, 12.3); sim(0.3); const pick = v.garage.choices(P); if (!pick) { out.lift.push(`${name}: no choice at ${P.x.toFixed(1)},${P.z.toFixed(1)}`); return; }
        v.draw(1 / 30, 33); const label = pick[i].label, shown = v.carButton.textContent; (i ? v.toggleBike : v.useVehicle).call(v); let t = 0; for (; t < 25 && (v.garage.moving || t < 0.5); t += 1 / 30) { v.advance(1 / 30); see('lift'); }
        sim(2); floors.push(`${label}|${shown.trim()} ${P.y.toFixed(2)} in ${t.toFixed(0)}s ${ok && inn}`);
      };
      ride(0, 'below'); out.roofOut = onFoot(242.5, 8.6) && +P.y.toFixed(2);
      ride(0, 'roof'); out.streetOut = onFoot(242.5, 16.2) && +P.y.toFixed(2); out.floors = floors;
      // From the street beside the house nobody is moved to another floor.
      was = null; c.stand(223.6, 23, Math.PI, 4.6); put(221.5, 24.5); P.y = 4.6; sim(0.5); board(); Object.assign(c, { x: 218.7, z: 19, rot: Math.PI }); sim(0.1);
      drive('up', [[218.7, 12], [218.7, 0], [218.7, -12], [222, -17], [231, -17], [235.3, -12], lane, [235.3, 6]]);
      off(); out.roofStood = +P.y.toFixed(2); board();
      drive('round', [[235.3, 9], [233.5, 11.5]]);
      // And out again the way it came, down to the street.
      Object.assign(c, { x: 235.3, z: 2, rot: Math.PI, y: 9.3 }); sim(0.1); drive('out', [[235.3, -12], [231, -17], [222, -17], [218.7, -12], [218.7, 0], [218.7, 12], [218.7, 19]]);
      // A car that stands there can be taken, on each floor, driven out of its bay and left.
      off(); out.taken = {};
      for (const [name, y] of [['below', 0.9], ['roof', 9.3]]) {
        put(235.3, 2); P.y = y; was = null; sim(0.6); const here = v.traffic.parked.filter(o => o.x > 216 && o.x < 245 && Math.abs(o.y - y) < 0.5 && Math.hypot(o.x - 235, o.z) < 30), got = []; let tried = 0;
        for (const o of here.slice(0, 2)) {
          tried++; const s = Math.sin(o.rot), k = Math.cos(o.rot), w = o.box.hw + 0.7; put(o.x + k * w, o.z - s * w); P.y = y; sim(0.4); const label = v.carButton.textContent; v.useVehicle(); for (let i = 0; i < 360 && (v.boarding || !P.carSeat); i++) v.advance(1 / 30);
          if (!P.carSeat) { got.push(`not in ${o.x.toFixed(0)},${o.z.toFixed(0)} ${v.handyLabel}`); continue; }
          const m = v.car, z = m.z, x = m.x, out2 = Math.sin(m.rot) * (x < 235 ? 1 : -1) > 0;
          Object.defineProperty(v.input, 'pedals', { get: () => ({ steer: 0, gas: out2, brake: !out2 }), set: () => {}, configurable: true }); for (let i = 0; i < 60; i++) { v.advance(1 / 30); see('back'); } delete v.input.pedals; v.input.pedals = undefined;
          const moved = Math.hypot(m.x - x, m.z - z); for (let i = 0; i < 60; i++) v.advance(1 / 30); off(); got.push(moved > 2 && Math.abs(m.y - y) < 0.05 && Math.abs(P.y - y) < 0.05 ? 1 : `moved ${moved.toFixed(1)} y ${m.y.toFixed(1)} me ${P.y.toFixed(1)}`);
        }
        out.taken[name] = `${here.length} ${got}`;
      }
      // Left under the ground overnight.
      put(235.3, 2); P.y = 0.9; sim(0.3); Object.assign(c, { x: 242, z: -1.8, rot: Math.PI / 2, y: 0.9 }); delete v.persist; v.persist(); out.saved = [P.y, c.y];
      return out;
    });
    await page.goto(new URL('?world=valley&quiet&quickdoors&day', url).href, { timeout: 120000 }); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
    const back = await page.evaluate(() => { const v = __valley; v.stop(); for (let i = 0; i < 60; i++) v.advance(1 / 30); return { x: v.player.x, y: v.player.y, z: v.player.z, car: v.fleet[0].y }; });
    const leg = n => r.legs.find(l => l.name === n), ok = n => leg(n).done && leg(n).slow < 1;
    check(ok('down') && r.below === 0.9, `a car drives in, down the ramp and under the ground ${JSON.stringify(leg('down'))}`);
    check(ok('up') && leg('up').y === 9.3 && ok('round'), `and up the other ramp to the roof ${JSON.stringify(leg('up'))}`);
    check(ok('out') && leg('out').y < 4.9, `and out to the street again ${JSON.stringify(leg('out'))}`);
    check(!r.falls.length, `nobody falls or jumps from floor to floor ${r.falls.slice(0, 4)}`);
    check(!r.camera, `the camera stays below the ceiling and within the walls (${r.camera} times not)`);
    check(!r.lift.length && r.floors.length === 2 && r.floors.every(f => f.endsWith('true')) && r.roofOut === 9.3 && r.streetOut > 4.6, `the lift goes up from the cars to the roof, and down to the street ${r.floors} ${r.lift}`);
    check(/^[1-9]\d* 1,1$/.test(r.taken.below) && /^[1-9]\d* 1,1$/.test(r.taken.roof), `the cars that stand there can be taken, on both floors ${JSON.stringify(r.taken)}`);
    check(Math.abs(back.y - 0.9) < 0.05 && Math.abs(back.car - 0.9) < 0.05 && Math.hypot(back.x - 235.3, back.z - 2) < 0.6, `whoever stops under the ground is there again next time, and so is the car ${JSON.stringify(back)} left at ${r.saved}`);
    await page.close();
  }
  if (want('rescue')) {
    console.log('Valley Rescue');
    const page = await open('&at=87,41'); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, R = v.rescue, T = v.traffic, out = { trips: [], loud: 0, gave: 0, wait: 0, hits: [] }; R.running = false;
      for (const kind of ['truck', 'van', 'car']) {
        let u, n = 0; while (!(u = R.send(kind)) && n++ < 60) sim(1);
        const seen = []; if (!u) { out.trips.push(kind + ' was not sent'); continue; } let t = 0;
        while (t < 480 && !(seen.length > 1 && u.state === 'home')) { sim(0.25); t += 0.25; if (seen[seen.length - 1] !== u.state) seen.push(u.state); out.wait = Math.max(out.wait, u.car.waited, u.stuck); if (T.cars.some(c => c.yielding)) out.gave++; }
        for (const s of ['pull', 'going', 'busy', 'back', 'in', 'reverse', 'home']) if (!seen.includes(s)) out.trips.push(`${kind} never got to ${s} (${seen})`);
        const q = v.terrain.lots.rescue.place.toLocal(u.car); if (Math.abs(q.x) > 9 || q.z > -2) out.trips.push(`${kind} is not in its bay`);
      }
      out.answered = R.answered;
      // Then a busy day of it: a call every 25 seconds, several out at once, and the streets still flow.
      let jam = 0, worst = ''; for (let i = 0; i < 1600; i++) { sim(0.5); if (i % 50 === 0) R.send(); for (const c of T.cars) if (!c.halted && c.waited > jam) { jam = c.waited; worst = `${c.kind} on ${c.edge.key}`; } }
      out.jam = jam; out.worst = worst; out.more = R.answered - out.answered; return out;
    });
    check(!r.trips.length && r.answered === 3, `the engine, the ambulance and the patrol car each go out, attend, come back and reverse into their bays ${r.trips}`);
    check(r.gave > 10 && r.wait < 45, `drivers pull over for them; none was held up more than ${r.wait.toFixed(0)} s`);
    check(r.more >= 7 && r.jam < 90, `with a call every 25 seconds ${r.more} more are answered and nobody is shut in: ${r.jam.toFixed(0)} s at most, ${r.worst}`);
    await page.close();
  }

  if (want('shops')) {
    console.log('Shops');
    // From nothing: stand on the marked squares, pay, and open the first shop.
    let page = await open('&at=17,36.4&cash=100000'); await page.evaluate(steer);
    const first = await page.evaluate(() => {
      const v = __valley, s = v.shops.site('burger'), start = v.shops.save.cash, step = [];
      for (let i = 0; i < 12 && s.pads.length; i++) {
        const pad = s.pads.reduce((a, b) => a.def.cost <= b.def.cost ? a : b); if (pad.def.cost > v.shops.save.cash) break;
        const w = s.lot.place.toWorld(pad); put(w.x, w.z); sim(6); step.push(pad.id);
      }
      return { owned: s.owned, step, spent: start - v.shops.save.cash };
    });
    check(first.owned && first.step.length > 4 && first.spent > 0, `Patty Palace opens from nothing: ${first.step.length} squares paid for, $${Math.round(first.spent)}`);
    await page.close();
    // Every shop: in from the pavement by the front door, then trade.
    page = await open('&own=all'); await page.evaluate(steer);
    const ids = await page.evaluate(() => __valley.shops.lots.all.map(l => l.def.id));
    check(ids.length === 21, `${ids.length} businesses have a place in the city`);
    const shut = [], slow = [], apart = [], names = [];
    for (const id of ids) {
      const r = await page.evaluate(id => {
        const v = __valley, s = v.shops.site(id), lot = s.lot, d = s.def.shell.door, x = s.def.lotX + (d[0] + d[1]) / 2, w = lot.place.toWorld({ x, z: 2.6 });
        put(w.x, w.z); sim(0.3); walk(lot, x, -1.7, 6);
        const q = lot.place.toLocal(v.player), off = Math.hypot(q.x - x, q.z + 1.7), { stats } = s.save, served = stats.served; sim(100);
        return { off, people: s.customers.length, cars: s.cars.length, at: s.cars.map(c => `${c.state} ${c.x.toFixed(1)},${c.z.toFixed(1)} ${c.v.toFixed(1)}${c.merging ? ' merging' : ''}`).slice(0, 5), served: stats.served - served, kerb: v.net.query(lot.x, lot.z, true)?.kerb ?? 9 };
      }, id);
      names.push(`${id} ${r.served}`);
      if (r.off > 0.5) shut.push(`${id} ${r.off.toFixed(1)} m short`);
      if (!(r.served > 0)) slow.push(`${id}: ${JSON.stringify(r)}`);
      if (r.kerb < 3) apart.push(id);
    }
    console.log(`      served in 100 s: ${names.join(', ')}`);
    check(!shut.length, `every front door can be walked through ${shut}`);
    check(!slow.length, `every shop serves people ${slow}`);
    check(!apart.length, `no shop stands in a road ${apart}`);
    const tap = await page.evaluate(() => {
      const v = __valley, l = v.shops.site('cinema').lot; v.showMap(true); const shown = v.map.markers.filter(m => m.kind === 'shop').length;
      v.map.pick(l.x + 2, l.z, 10); v.map.confirm(); const g = v.guide.goal, f = v.shops.site('cinema').doorFront(); return { shown, name: g?.name, off: Math.hypot(g.x - f.x, g.z - f.z), open: v.map.open };
    });
    check(tap.shown === 21 && /Cinema/.test(tap.name) && tap.off < 0.1 && !tap.open, `the map shows every shop, and a tap on one gives the way there ${JSON.stringify(tap)}`);
    await page.close();
  }

  if (want('jams')) {
    console.log('Vehicles at the shops, over a long day');
    // Twelve minutes beside each shop that takes vehicles, with the roads full: nothing may stand for ever.
    const page = await open('&own=all'); await page.evaluate(steer);
    // Half way out onto the road, with somebody in front who never moves: it may not stand there for good.
    const shut = await page.evaluate(() => {
      const v = __valley, s = v.shops.site('warehouse'), a = s.lot.access, pace = a.pace, d = s.def.shell.door, w = s.lot.place.toWorld({ x: s.def.lotX + (d[0] + d[1]) / 2, z: -1.7 }), out = {};
      for (const seen of [true, false]) {
        put(w.x, w.z); let c, i = 0; a.unseen = () => !seen;
        for (; i < 1200 && !c; i++) { sim(0.2); c = s.cars.find(o => o.merging && o.from && Math.hypot(o.x - o.from.x, o.z - o.from.z) > 1.5 && o.route.length && !s.cars.some(q => q !== o && Math.hypot(q.x - o.from.x, q.z - o.from.z) < 9)); }
        if (!c) return { ...out, none: seen };
        const { from } = c; a.pace = () => 0; let back = 1e9, t = 0;
        for (; t < 45 && back > 0.05 && s.cars.includes(c); t += 0.2) { sim(0.2); back = Math.min(back, Math.hypot(c.x - from.x, c.z - from.z)); }
        a.pace = pace; const gone = !s.cars.includes(c); let left = 0; for (; left < 200 && s.cars.includes(c); left++) sim(1);
        out[seen ? 'seen' : 'unseen'] = { back: +back.toFixed(2), after: Math.round(t), gone, left };
      }
      delete a.unseen; delete a.pace; return out;
    });
    // With others close behind it there may be no room to back up all the way; what counts is that it gets out.
    check(shut.seen && !shut.seen.gone && shut.seen.left < 200 && shut.unseen?.gone && shut.unseen.after < 30, `shut in half way out, a lorry backs up and tries again, or leaves if nobody is there to see ${JSON.stringify(shut)}`);
    // Drawn in right behind the player's own car, with somebody close behind: it works its way out, and the one behind makes room.
    const boxed = await page.evaluate(() => {
      const v = __valley, B = v.car.box, T = v.traffic, e = v.net.edges.find(e => e.key === 'market-d'), out = [], go = n => { for (let i = 0; i < n; i++) { v.player.x = B.x + 12; v.player.z = B.z + 16; v.advance(1 / 20); } };
      const j = [...v.net.junctions.values()].find(j => j.arms.some(a => a.edge === e && a.atStart)), from = j.arms.find(a => a.edge === e && a.atStart), next = T.turnFor(j, from, j.arms.find(a => a.edge !== e && !a.edge.foot));
      for (const gap of [5.8, 5.4]) {
        const free = () => T.cars.filter(c => !c.turn && !c.siren && !c.halt); for (let k = 0; k < 90 && free().length < 3; k++) go(40);
        const [one, two] = free(); if (!two) { out.push('nobody about'); continue; }
        for (const c of T.cars) if (c !== one && c !== two && c.edge === e && !c.turn) c.s = e.t0 + 1;
        for (const [c, s, shift, length] of [[one, 31.5, -1.41, 2.75], [two, 31.5 - gap, 0, 1.9]]) { for (const [k, l] of T.hold) T.hold.set(k, l.filter(h => h.car !== c)); c.box.hd = length; Object.assign(c, { edge: e, dir: -1, s: e.t1 - s, shift, length, next, aim: 0, v: 0, waited: 0, round: 0, rev: 0, backed: 0, halted: false, errand: undefined, goal: undefined }); }
        let t = 0; for (; t < 260 && !one.turn && one.edge === e && e.t1 - one.s < 41; t++) go(20); out.push(t); go(200);
      }
      return out;
    });
    check(boxed.every(t => t < 240), `drawn in behind a parked car with a queue at its back, a van works its way out: ${boxed.join(' and ')} s`);
    for (const id of process.env.ES_SHOPS?.split(',') ?? ['carwash', 'petrol', 'warehouse', 'factory', 'furniture', 'burger', 'pizza']) {
      const r = { yard: 0, road: 0, served: 0, who: '' };
      for (let part = 0; part < 6; part++) {
        const q = await page.evaluate(id => {
          const v = __valley, s = v.shops.site(id), d = s.def.shell.door, w = s.lot.place.toWorld({ x: s.def.lotX + (d[0] + d[1]) / 2, z: -1.7 }), was = s.save.stats.served, still = window.__still ??= new Map(), out = { yard: 0, road: 0, served: 0, who: '' };
          put(w.x, w.z);
          for (let k = 0; k < 30; k++) {
            sim(4);
            for (const c of v.traffic.cars) out.road = Math.max(out.road, c.waited);
            for (const shop of v.shops.sites) for (const c of shop.cars) {
              const e = still.get(c) ?? { x: c.x, z: c.z, t: 0 }; still.set(c, e);
              // Waiting to be served, or behind somebody who is, is not a jam.
              if (Math.hypot(e.x - c.x, e.z - c.z) > 0.3 || c.atSlot || (c.state !== 'exit' && shop.cars.some(o => o !== c && o.service === c.service && o.atSlot))) { e.x = c.x; e.z = c.z; e.t = 0; } else if ((e.t += 4) > out.yard) { out.yard = e.t; out.who = `${shop.def.id} ${c.state} ${c.x.toFixed(1)},${c.z.toFixed(1)}${c.merging ? ' merging' : ''}`; }
            }
          }
          out.served = s.save.stats.served - was; return out;
        }, id);
        if (q.yard > r.yard) { r.yard = q.yard; r.who = q.who; } r.road = Math.max(r.road, q.road); r.served += q.served;
      }
      // The busiest yards take turns for up to two minutes or so; one that is locked never clears.
      check(r.yard < 180 && r.road < 120 && r.served > 25, `${id}: ${r.served} served in 12 minutes, longest wait ${r.yard} s in a yard (${r.who}) and ${Math.round(r.road)} s on the road`);
    }
    await page.close();
  }

  if (want('blink')) {
    console.log('Nothing blinks');
    const page = await open('', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, st = v.stage, V = st.camera.position.constructor, p = new V(), out = { met: 0, pops: 0, plain: 0, cars: 0, lamps: 0, gone: 0, who: new Set(), stale: !st.sun.shadow.autoUpdate };
      st.paint = () => {}; const inView = (x, y, z) => { p.set(x, y, z).project(st.camera); return p.z < 1 && Math.abs(p.x) < 0.9 && Math.abs(p.y) < 1.1; };
      const kinds = [...v.scenery.flock.kinds.values()].filter(g => g.nearMesh), held = m => { const a = m.instanceMatrix.array, s = new Set(); for (let i = 0; i < m.count; i++) s.add(a[i * 16 + 12].toFixed(1) + ',' + a[i * 16 + 14].toFixed(1)); return s; };
      const spots = [[v.shops.lots.all[0], 0.5], [v.shops.lots.all[9], 2.4], [v.shops.lots.all[17], 4]];
      for (const [lot, a] of spots) {
        const w = lot.place.toWorld({ x: 0, z: 3.2 }); v.jumpTo(w.x, w.z); for (let i = 0; i < 240; i++) v.advance(1 / 30);
        let there = new Map(), nearest = new Set(), cars = new Map();
        for (let i = 0; i < 540; i++) {
          v.input.x = Math.sin(a + i / 150); v.input.y = -Math.cos(a + i / 150); st.yaw = st.bearing = a + Math.sin(i / 40) * 1.2; v.advance(1 / 30); v.draw(1 / 30, 33); st.camera.updateMatrixWorld();
          const now = new Map(), life = v.life; for (const q of life.shown) now.set(q, q.there);
          const list = life.near.filter(q => q.d < life.far && q.at?.kind !== 'door').sort((m, n) => m.d - n.d), plain = new Set(); let room = life.most; for (const q of list) { if (room <= 0) break; room -= q.pal || q.child ? 2 : 1; plain.add(q); }
          if (i > 2) {
            for (const q of list) if (inView(q.x, life.floor(q) + 1, q.z) && q.viewedOnce === i - 1) { out.met++; if (Math.abs((now.get(q) ?? 0) - (there.get(q) ?? 0)) > 0.25) out.pops++; if (plain.has(q) !== nearest.has(q)) out.plain++; }
            for (const c of v.traffic.cars) if (c.mesh) { const was = cars.get(c), seen = inView(c.x, c.y + 0.8, c.z); if (was && seen && was.seen) { if (was.on !== c.mesh.visible && ++was.flips > 2) out.cars++; if (was.lit !== c.glow > 0) { if (i - was.at < 3) out.lamps++; was.at = i; } } cars.set(c, { on: c.mesh.visible, lit: c.glow > 0, seen, flips: was?.flips ?? 0, at: was?.at ?? -99 }); }
          }
          for (const q of list) if (inView(q.x, life.floor(q) + 1, q.z)) q.viewedOnce = i;
          there = now; nearest = plain;
          // Every tree, house and lamp whose middle is in the picture is really put there, however fast the camera turns.
          if (i % 9 === 0) for (const g of kinds) { const reach = Math.max(g.nearRange * v.scenery.flock.detail, g.far ? g.farRange * v.scenery.flock.wide : 0) - 6, near = held(g.nearMesh), far = g.farMesh ? held(g.farMesh) : near; for (const o of g.items) { const d = Math.hypot(o.x - v.player.x, o.z - v.player.z), k = Math.fround(o.x).toFixed(1) + ',' + Math.fround(o.z).toFixed(1); if (d < reach && inView(o.x, v.terrain.ground(o.x, o.z) + 1, o.z) && !near.has(k) && !far.has(k)) { out.gone++; out.who.add('kind ' + kinds.indexOf(g) + ' r' + g.radius.toFixed(1) + ' d' + d.toFixed(0) + ' ' + g.nearRange + '/' + g.farRange + '/' + g.items.length + ' ' + k); } } }
        }
      }
      out.who = [...out.who]; return out;
    });
    check(r.met > 2000 && r.pops === 0, `people in the picture come and go by degrees: ${r.pops} sudden in ${r.met} looks (${r.plain} if only the nearest were drawn)`);
    check(!r.cars && !r.lamps, `cars stay in the picture and brake lamps do not flicker: ${r.cars} and ${r.lamps} times`);
    check(!r.gone, `no tree, house or lamp in the picture is left out while the camera swings: ${r.gone} ${r.who}`);
    check(!r.stale, 'shadows are drawn afresh in every picture');
    await page.close();
  }

  if (want('floors')) {
    console.log('Upper floors');
    const page = await open('&own=all&floors=2'); await page.evaluate(steer);
    const ids = (await page.evaluate(() => __valley.shops.lots.all.map(l => l.def.id))).filter((_, i) => i % share[2] === share[1] - 1), bad = []; let sat = 0;
    for (const id of ids) {
      const r = await page.evaluate(id => {
        const v = __valley, s = v.shops.site(id), lot = s.lot, d = s.def.shell.door, w = lot.place.toWorld({ x: s.def.lotX + (d[0] + d[1]) / 2, z: 2 });
        put(w.x, w.z); sim(0.2); for (let i = 0; i < 3; i++) v.draw(1 / 30, 33);
        const f = v.shops.floors.get(s); if (!f) return { none: true };
        const b = [...f.buildings.values()][0], x0 = b.x(0), x1 = b.x(1), mid = x0 - 1.45, back = -b.landing - 0.6, out = {}; // both flights climb the same side wall; the way between them runs along the rail
        const q = lot.place.toWorld({ x: x0, z: -1.6 }); put(q.x, q.z); sim(0.2);
        out.one = walk(lot, x0, back); walk(lot, mid, back); const sits = () => !!v.shops.above?.diningSeat();
        for (const c of [...b.seats[1]].sort((p, q) => Math.abs(p.x - b.center) - Math.abs(q.x - b.center)).slice(0, 4)) { if (out.seat) break; walk(lot, b.center, back, 5); walk(lot, b.center, c.out[1], 5); if (sits()) { out.seat = true; break; } walk(lot, c.out[0], c.out[1], 3); out.seat = sits(); }
        if (out.seat) { v.useVehicle(); out.sat = !!v.player.sitting; sim(1); v.useVehicle(); out.stood = !v.player.sitting; }
        if (out.seat) walk(lot, b.center, -1.2, 6); walk(lot, mid, -1.2); walk(lot, x1, -1.2); out.two = walk(lot, x1, back); out.roof = v.shops.above?.storey;
        const e = v.player.shopExit; out.exit = e ? (v.net.query(e.x, e.z, true)?.kerb ?? 9) : -9;
        walk(lot, x1, -1.3); walk(lot, mid, -1.2); walk(lot, mid, back); walk(lot, x0, back); out.down = walk(lot, x0, -1.4); out.above = !!v.shops.above;
        return out;
      }, id);
      if (r.sat) sat++;
      if (r.none || Math.abs(r.one - 3.8) > 0.05 || Math.abs(r.two - 7.4) > 0.05 || r.roof !== 2 || Math.abs(r.down) > 0.1 || r.above || r.exit < 0 || (r.seat && !(r.sat && r.stood))) bad.push(`\n        ${id} ${JSON.stringify(r)}`);
    }
    check(!bad.length, `up to the first floor and the roof and down again in all ${ids.length} shops ${bad}`);
    check(sat > 5 / share[2], `people can sit down upstairs (${sat} shops)`);
    // Opened up from overhead, nothing flat and wide may be left hanging over the rooms.
    if (+share[1] === 1) {
    const over = await open('&own=all&view=over&quiet');
    const lids = await over.evaluate(() => {
      const v = __valley, V = v.stage.camera.position.constructor, P = [new V, new V, new V], out = []; v.stop();
      for (const s of v.shops.sites) {
        const l = s.lot; if (!l?.cutaway) continue;
        const w = s.place.toWorld({ x: s.x0 + s.width / 2, z: -s.depth / 2 }); Object.assign(v.player, { x: w.x, z: w.z }); v.stage.snapTo(w.x, w.z);
        for (let i = 0; i < 30; i++) v.draw(1 / 15, 33);
        const top = l.cutaway.top.value; let lid = 0;
        v.stage.scene.traverse(o => {
          if (!o.isMesh || o.isInstancedMesh || !o.visible || ![].concat(o.material)[0].userData.cutaway) return;
          const g = o.geometry; g.computeBoundingBox(); const b = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
          if (b.min.x > w.x || b.max.x < w.x || b.min.z > w.z || b.max.z < w.z) return;
          const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count;
          for (let i = 0; i < n; i += 3) {
            P.forEach((q, j) => q.fromBufferAttribute(p, ix ? ix.getX(i + j) : i + j).applyMatrix4(o.matrixWorld));
            const [A, B, C] = P, y = (A.y + B.y + C.y) / 3 - l.floor;
            if (y > 2 && y < top) lid = Math.max(lid, Math.abs((B.x - A.x) * (C.z - A.z) - (C.x - A.x) * (B.z - A.z)) / 2);
          }
        });
        if (top > 3.6 || lid > s.width * s.depth * 0.15) out.push(`${s.def.id} ${top.toFixed(2)} ${lid.toFixed(0)}`);
      }
      return { out, of: v.shops.sites.length };
    });
    check(!lids.out.length && lids.of > 18, `every shop opens up to the overhead view (${lids.of} shops) ${lids.out}`);
    await over.close();
    }
    await page.close();
  }

  if (want('home')) {
    console.log('The home');
    const page = await open(); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, h = v.shops.home, lot = v.shops.lots.home, save = v.shops.save, out = {};
      const stand = (x, z) => { const w = lot.place.toWorld({ x, z }); put(w.x, w.z); sim(0.2); };
      const q = () => lot.place.toLocal(v.player), up = () => { if (!h.inside()) stand(-20, -8); find(lot, -24.6, -5.2); walk(lot, -26.1, -5.2); const y = walk(lot, -26.1, -12.1); walk(lot, -24.7, -12.1); return y; }, down = () => { find(lot, -24.7, -12.1); walk(lot, -26.1, -12.1); const y = walk(lot, -26.1, -5.1); walk(lot, -24.6, -5.2); return y; };
      // Buy each piece by standing on its pad, in the order the pads come up.
      stand(-20, 1.5); const order = []; out.stuck = [];
      for (let i = 0; i < 20 && h.progress().built < h.progress().total; i++) {
        const pads = h.padList(), p = pads.find(o => !o.floor) ?? pads[0]; if (!p) break;
        save.cash = 1e12; const { x, z } = p;
        if (p.floor && h.level === 'ground') up(); if (!p.floor && h.level !== 'ground') down();
        if (p.floor || h.has('ground') && x < -13 && z < -4) { if (!h.inside()) stand(-20, -8); find(lot, x, z, 0.3); } else stand(x, z);
        for (let k = 0; k < 40 && !h.has(p.id); k++) { save.cash = 1e12; sim(0.25); }
        if (h.has(p.id)) order.push(p.id); else { out.stuck.push([p.id, h.level, +q().x.toFixed(1), +q().z.toFixed(1)]); break; }
      }
      out.built = order.length; out.total = h.progress().total; out.bonus = h.incomeMult(); out.hours = v.shops.offlineCapHours();
      if (out.stuck.length) return out;
      // In by the gate and the front door, up to bed and down again.
      if (h.level !== 'ground') down(); stand(-20, 1.6); walk(lot, -20, -3); out.door = walk(lot, -20, -6); out.inside = h.inside();
      out.up = up(); out.level = h.level; find(lot, -18.7, -10.6); find(lot, -18.7, -13.2); find(lot, -18.3, -17.4);
      const bed = h.spot(); out.bed = bed?.kind; if (bed) { v.useVehicle(); sim(1); out.lying = !!v.player.lying; const e = h.resting; out.saves = h.plot.surface(e.x, e.z); v.useVehicle(); sim(0.4); out.rose = !v.player.restSpot && h.level; }
      out.down = down(); out.ground = h.level;
      find(lot, -21.4, -16.8); const sofa = h.spot(); out.sofa = sofa?.kind; if (sofa) { v.useVehicle(); sim(0.5); out.sat = v.player.restSpot?.kind; v.useVehicle(); sim(0.3); out.stood = !v.player.restSpot; }
      // Out by the garden doors onto the terrace, and in again.
      find(lot, -21.75, -18.6); walk(lot, -21.75, -21.4); out.terrace = +q().z.toFixed(1); out.open = !h.inside(); walk(lot, -21.75, -18.4); out.back = h.inside();
      // Into the pool, across it, and out.
      stand(-28.2, -9); walk(lot, -31, -9, 1.2); sim(1); out.swim = v.player.waterPose; out.depth = +(v.player.y - lot.floor).toFixed(2); walk(lot, -39, -9, 6); sim(1); out.dry = !v.player.waterPose; out.deck = +(v.player.y - lot.floor).toFixed(2); out.at = +q().x.toFixed(1);
      // Drive a house car out of the garage, onto the road and back in.
      out.fleet = v.fleet.length; stand(-10, -2); sim(3); out.roof = h.garageRevealed === !v.stage.chase; walk(lot, -12, -5.2, 5);
      const car = v.fleet[1]; const w = lot.place.toWorld({ x: -11.6, z: -5.4 }); put(w.x, w.z); sim(2);
      out.near = v.nearCar === car; v.useVehicle(); out.drives = v.car === car && !!v.player.carSeat;
      const drive = (x, z, t, gas) => { const g = v.input.update; v.input.update = () => { const p = lot.place.toLocal(v.car); const Y = v.stage.chase ? v.car.rot + Math.PI : v.stage.yaw; const a = lot.place.toWorld({ x, z }); const dx = a.x - v.car.x, dz = a.z - v.car.z, d = Math.hypot(dx, dz) || 1; v.input.x = (dx * Math.cos(Y) - dz * Math.sin(Y)) / d * gas; v.input.y = (-dx * Math.sin(Y) - dz * Math.cos(Y)) / d * gas; if (Math.abs(p.z - z) < 0.6) v.input.x = v.input.y = 0; }; sim(t); v.input.update = g; sim(0.6); return lot.place.toLocal(v.car); };
      const a = drive(-10, 6, 8, 0.6); out.outside = +a.z.toFixed(1); out.road = +(v.net.query(v.car.x, v.car.z, true)?.kerb ?? 9).toFixed(1);
      // Back in nose first, park, and step out.
      const f = lot.place.toWorld({ x: -9.4, z: 1.2 }); v.car.put(f.x, f.z, lot.place.turn + Math.PI + 0.12); sim(1.5); out.parked = +drive(-10, -7.4, 6, 0.4).z.toFixed(1); v.useVehicle(); sim(0.5); out.out = !v.player.carSeat && q().z < -4.5;
      return out;
    });
    console.log('        ' + JSON.stringify(r));
    check(r.built === r.total && !r.stuck.length, `every piece of the home bought on its pad, ${r.built} of ${r.total} ${JSON.stringify(r.stuck)}`);
    check(r.inside && Math.abs(r.door - 0.05) < 0.1 && Math.abs(r.up - 3.3) < 0.12 && r.level === 'upper' && Math.abs(r.down) < 0.15 && r.ground === 'ground', 'in by the front door, up the stairs and down again');
    check(r.bed === 'bed' && r.lying && r.saves && r.rose === 'upper' && r.sofa === 'living' && r.sat === 'living' && r.stood, 'a bed to lie on and a sofa to sit on, and up again');
    check(r.terrace < -21 && r.open && r.back, 'out of the garden doors to the terrace, and in again');
    check(r.swim === 'swim' && r.depth < -0.3 && r.dry && Math.abs(r.deck) < 0.2, 'into the pool, across it and out');
    check(r.fleet === 3 && r.roof && r.near && r.drives && r.outside > 2.5 && r.road < 0 && r.parked < -6.2 && r.out, 'a house car drives out of the garage to the road, and back in; its roof lifts only from overhead');
    await page.close();
  }

  if (want('visits')) {
    console.log('Calling on the neighbours');
    const half = async k => {
      const page = await open(); await page.evaluate(steer);
      const r = await page.evaluate(k => {
        const v = __valley, V = v.visits, P = v.player, out = { total: V.count, seen: 0, shut: [], stuck: [], leftIn: [], jolts: [], lens: [], seats: [], bare: [], buttons: [], lines: {} };
        V.plans.forEach((p, i) => {
          if (i % 2 !== k) return; out.seen++;
          const lot = { place: p.place, floor: p.y }, a = p.place.toWorld({ x: p.door, z: p.foot + 0.8 }), here = () => p.place.toLocal(P); put(a.x, a.z); P.y = v.terrain.ground(a.x, a.z); sim(0.4);
          let y = P.y, jolt = 0, in_ = 0; const step = v.advance; v.advance = dt => { step.call(v, dt); jolt = Math.max(jolt, Math.abs(P.y - y)); y = P.y; };
          const filmed = i % 14 < 2, lens = () => { if (!filmed) return; v.draw(1 / 30, 33); const c = v.stage.camera.position, q = p.place.toLocal(c), s = p.shape; if (q.z < s.z1 && (q.x < s.x0 || q.x > s.x1 || q.z < s.z0 || c.y > p.y + 0.12 + s.high || c.y < p.y + 0.12)) out.lens.push(`${p.n}: ${q.x.toFixed(2)},${(c.y - p.y).toFixed(2)},${q.z.toFixed(2)}`); };
          if (filmed) { v.draw(0.3, 33); for (let n = 0; n < 12; n++) v.draw(0.1, 33); const plain = v.advance; let n = 0; v.advance = dt => { plain.call(v, dt); if (n++ % 2) v.draw(1 / 15, 33); if (V.inside && V.now.plan === p && here().z < p.face - 0.5) in_ += dt; if (in_ > 0.5 && n % 2) lens(); }; }
          walk(lot, p.door, p.face - 0.9, 9, 0.16, true); sim(0.1);
          if (!V.inside || V.now.plan !== p) { out.stuck.push(`${p.n} at ${here().z.toFixed(1)} of ${p.face.toFixed(1)}`); v.advance = step; return; }
          const room = V.now.room; out.lines[room.line] = 1; if (!room.seats.length || room.solid.length < 6) out.bare.push(p.n);
          if (filmed) { v.uiAt = 0; v.draw(1 / 30, 33); if (!v.bikeButton.hidden) out.buttons.push(p.n); } // the buttons are looked at six times a second of real time, and this walk is quicker
          walk(lot, p.door, p.face - 1.35, 3, 0.16, true); // as far in as the door needs to shut, in every house
          const far = here(); let shut = false; for (let i = 0; i < 60 && !shut; i++) { v.advance(1 / 30); shut = V.swing === 0; } if (!V.inside) out.leftIn.push(p.n);
          // Each seat is tried from where it was left free, by walking no further than a step.
          const q = V.now.perches[0]; v.advance = step; if (q) { put(q.x + Math.sin(q.ry) * 0.5, q.z + Math.cos(q.ry) * 0.5); sim(0.1); if (!v.seats.sit()) out.seats.push(p.n); else { sim(1); v.seats.stand(); sim(0.3); if (!V.inside) out.seats.push(`${p.n} stood outside`); } }
          const b = p.place.toWorld(far); put(b.x, b.z); sim(0.2); y = P.y; v.advance = dt => { step.call(v, dt); jolt = Math.max(jolt, Math.abs(P.y - y)); y = P.y; };
          walk(lot, p.door, p.foot + 0.7, 9, 0.2, true); sim(0.2); v.advance = step; if (V.inside || here().z < p.foot + 0.3) out.shut.push(`${p.n} at ${here().z.toFixed(1)}`); if (jolt > 0.14) out.jolts.push(`${p.n}: ${jolt.toFixed(2)}`);
        });
        out.hint = !!v.shops.save.flags['@doorHint']; out.lines = Object.keys(out.lines); return out;
      }, k); await page.close(); return r;
    };
    const two = await Promise.all([0, 1].map(half)), all = k => two.flatMap(r => r[k]), few = k => `${all(k).length} ${all(k).slice(0, 8)}`;
    check(two[0].total >= 105 && two[0].seen + two[1].seen === two[0].total, `${two[0].total} neighbours' houses can be entered`);
    check(!all('stuck').length, `every one is walked into from its garden ${few('stuck')}`);
    check(!all('leftIn').length, `nobody is pushed out when the door shuts ${few('leftIn')}`);
    check(!all('shut').length, `every one is walked out of again ${few('shut')}`);
    check(!all('jolts').length, `steps and doorsteps are even ${few('jolts')}`);
    check(!all('lens').length, `the lens stays in the room ${few('lens')}`);
    check(!all('seats').length, `seats can be sat on and left ${few('seats')}`);
    check(!all('bare').length, `every one is furnished ${few('bare')}`);
    check(!all('buttons').length, `no cycling is offered indoors ${few('buttons')}`);
    check(new Set(all('lines')).size === 10, `ten kinds of household live in them: ${new Set(all('lines')).size}`);
    check(two.every(r => r.hint), 'the first open door says it may be used');
  }
  if (want('gardens')) {
    console.log('Homes and gardens');
    const page = await open(); await page.evaluate(steer);
    const r = await page.evaluate(() => {
      const v = __valley, s = v.scenery, { net, terrain } = v, out = { road: [], gates: [], backs: [], drives: [], stuck: [], n: s.gardens.length, by: {}, kinds: {}, flats: 0, walked: 0 };
      const R = 0.38, clear = (x, z) => { const q = { x, z }; return !s.solids.push(q, R); };
      const at = (g, a, b) => ({ x: g.o.x + a * g.o.c + b * g.o.s, z: g.o.z - a * g.o.s + b * g.o.c });
      out.flats = s.shops.filter(l => l.h.style === 'flat').length;
      for (const g of s.gardens) {
        const name = g.road + ' ' + g.o.x.toFixed(0) + ',' + g.o.z.toFixed(0), by = out.by[g.road] ??= { n: 0, garages: 0, cars: 0, things: 0 };
        by.n++; by.garages += g.garage ? 1 : 0; by.cars += g.car ? 1 : 0; by.things += g.things.length; for (const t of g.things) out.kinds[t] = (out.kinds[t] ?? 0) + 1;
        // Nothing anyone owns may reach the road or its pavement: the plot, the garage and the parked car.
        for (let i = 0; i <= 20; i++) for (const [a, b] of [[g.u0, g.v0 + (g.v1 - g.v0) * i / 20], [g.u1, g.v0 + (g.v1 - g.v0) * i / 20], [g.u0 + (g.u1 - g.u0) * i / 20, g.v0], [g.u0 + (g.u1 - g.u0) * i / 20, g.v1]]) { const p = at(g, a, b), hit = net.query(p.x, p.z); if (hit && hit.d < 0) out.road.push(name); }
        for (const k of ['garage', 'car']) if (g[k]) for (const i of [-1, 1]) for (const j of [-1, 1]) { const o = g[k], x = o.x + i * o.hw * o.c + j * o.hd * o.s, z = o.z - i * o.hw * o.s + j * o.hd * o.c, hit = net.query(x, z); if (hit && hit.d < 0) out.road.push(name + ' ' + k); }
        // From the pavement, through the gate, to the door and round to the back garden, on foot.
        const step = 0.2, seen = new Map(), queue = [[g.gate.x, g.gate.z]], key = (x, z) => Math.round(x / step) + ',' + Math.round(z / step); seen.set(key(g.gate.x, g.gate.z), 1);
        for (let i = 0; i < queue.length && i < 26000; i++) { const [x, z] = queue[i]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a * step, Z = z + b * step, k = key(X, Z); if (seen.has(k)) continue; const dx = X - g.o.x, dz = Z - g.o.z, u = dx * g.o.c - dz * g.o.s, w = dx * g.o.s + dz * g.o.c; if (u < g.u0 || u > g.u1 || w < g.v0 || w > g.v1 + 0.9 || !clear(X, Z) || !terrain.canStep(x, z, X, Z)) continue; seen.set(k, 1); queue.push([X, Z]); } }
        const got = (x, z, r) => { for (let a = -r; a <= r; a += step) for (let b = -r; b <= r; b += step) if (seen.has(key(x + a, z + b))) return true; return false; };
        if (!got(g.gate.ix, g.gate.iz, 0.3)) out.gates.push(name);
        if (g.round && -g.h2 - g.v0 > 2.5) { let ok = 0; for (const p of queue) { const w = (p[0] - g.o.x) * g.o.s + (p[1] - g.o.z) * g.o.c; if (w < -g.h2 - 1) { ok = 1; break; } } out.deep = (out.deep ?? 0) + 1; if (!ok) out.backs.push(name + ' ' + [g.u0, g.u1, g.v0, g.v1, g.garage ? 'garage' : '', g.car ? 'car' : ''].map(n => +n ? (+n).toFixed(1) : n).join(' ')); }
        if (g.drive) { const o = g.drive, x = o.x + (o.hd + 0.6) * o.s, z = o.z + (o.hd + 0.6) * o.c; if (s.solids.near(x, z, 1.4).some(q => !q.tall && q.hw > 0.3 && Math.hypot(q.x - x, q.z - z) < 1)) out.drives.push(name); }
      }
      // And by the controls: in at the gate and out again, one house in each neighbourhood.
      const tried = new Set();
      for (const g of s.gardens) if (!tried.has(g.road)) {
        tried.add(g.road); const lot = { floor: 0, place: { toWorld: p => p, toLocal: p => ({ x: p.x, z: p.z }) } };
        put(g.gate.x, g.gate.z); sim(0.2); walk(lot, g.gate.ix, g.gate.iz, 5, 0.3); const a = Math.hypot(v.player.x - g.gate.ix, v.player.z - g.gate.iz); walk(lot, g.gate.x, g.gate.z, 5, 0.3);
        if (a < 0.5 && Math.hypot(v.player.x - g.gate.x, v.player.z - g.gate.z) < 0.5) out.walked++; else out.stuck.push(g.road + ' ' + a.toFixed(1));
      }
      out.roads = tried.size; return out;
    });
    console.log('        ' + JSON.stringify(r.by)); console.log('        ' + JSON.stringify(r.kinds));
    check(r.n >= 75 && r.flats >= 4 && Object.keys(r.kinds).length >= 12, `${r.n} homes with their own ground, ${r.flats} apartment houses, ${Object.keys(r.kinds).length} kinds of garden`);
    check(!r.road.length, `no garden, garage or parked car reaches a road or pavement ${[...new Set(r.road)].slice(0, 6)}`);
    check(!r.gates.length, `every gate opens on to a clear way to the door ${r.gates.slice(0, 8)}`);
    check(r.backs.length <= r.deep * 0.08, `${r.deep - r.backs.length} of ${r.deep} back gardens can be walked round to ${r.backs.slice(0, 8)}`);
    check(!r.drives.length, `every drive meets the street with nothing in the way ${r.drives.slice(0, 6)}`);
    check(r.walked === r.roads, `in at a gate and out again in ${r.walked} of ${r.roads} neighbourhoods ${r.stuck}`);
    await page.close();
  }

  if (want('park')) {
    console.log('Park and river');
    const page = await open('&quiet'); await page.evaluate(steer);
    const r = await page.evaluate(async () => {
      const { DECKS, POND, pondAt, bankAt } = await import('/src/valley/parkland.ts');
      const v = __valley, { net, terrain } = v, k = v.scenery.park, p = v.player, solids = v.scenery.solids, out = { missed: k.missed, seats: k.perches.length, badSeats: [], decks: [], wet: [], paths: [], leak: 0, blocked: [], cut: [] };
      const lot = { floor: 0, place: { toWorld: q => q, toLocal: q => ({ x: q.x, z: q.z }) } };
      // Every deck is reached on foot from its landward side, and holds the walker up.
      const { COAST_DECKS } = await import('/src/valley/coast.ts'), { UPLAND_DECKS } = await import('/src/valley/upland.ts');
      for (const d of DECKS.filter(d => !COAST_DECKS.includes(d) && !UPLAND_DECKS.includes(d) && !/^(rail-|ramp-|wharf|garage)/.test(d.key))) {
        const from = d.kind === 'stage' ? { x: d.x, z: d.z + d.hw + 1.6 } : { x: d.x - d.s * (d.hd + 1.4), z: d.z - d.c * (d.hd + 1.4) }, to = d.kind === 'stage' ? { x: d.x, z: d.z + 1.5 } : { x: d.x - d.s * d.hd * 0.55, z: d.z - d.c * d.hd * 0.55 };
        if (d.key === 'boathouse') { const e = [[d.x - 1.4, d.z + d.hw + 1.6], [d.x - 1.4, d.z - d.hw - 1.6]].map(([x, z]) => { put(x, z); sim(0.2); walk(lot, d.x - 1.4, d.z + Math.sign(z - d.z) * 3.4, 5, 0.4); return Math.abs(p.y - d.y) < 0.05; }); if (!e.some(Boolean)) out.decks.push(d.key); continue; }
        put(from.x, from.z); sim(0.2); walk(lot, to.x, to.z, 5, 0.4);
        if (Math.hypot(p.x - to.x, p.z - to.z) > 0.6 || Math.abs(p.y - d.y) > 0.05) out.decks.push(`${d.key} ${p.x.toFixed(1)},${p.z.toFixed(1)} y${(p.y - d.y).toFixed(2)}`);
      }
      const sunk = () => terrain.depth(p.x, p.z) > 0.5 && !((net.query(p.x, p.z)?.d ?? 9) <= 0);
      // Nobody can walk into the pond or the river.
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; put(POND.x + 15 * Math.cos(a), POND.z + 13 * Math.sin(a)); sim(0.1); walk(lot, POND.x + 2, POND.z, 4, 0.5); if (sunk()) out.wet.push('pond ' + i); }
      for (let z = -55; z < 150; z += 9) for (const s of [1, -1]) { const b = bankAt(z, s, 3), c = bankAt(z, s, -4); put(b.x, b.z); sim(0.1); walk(lot, c.x, c.z, 3, 0.5); if (sunk()) out.wet.push('river ' + z); }
      // The water stays in its banks.
      for (let x = POND.x - 14; x < POND.x + 14; x += 0.5) for (let z = POND.z - 12; z < POND.z + 12; z += 0.5) { const d = pondAt(x, z); if (d > 2 && d < 8 && terrain.meshHeight(x, z) < POND.level) out.leak++; }
      // Paths are clear for a walker with room to pass, along their whole length.
      const paths = net.edges.filter(e => e.foot && /river|park|willow|gate/.test(e.key));
      for (const e of paths) { out.paths.push(e.key); for (let s = e.t0 + 0.5; s < e.t1 - 0.5; s += 0.5) { const q = net.frame(e, s, 0); if (solids.push({ x: q.x, z: q.z }, 0.5)) out.blocked.push(`${e.key} ${q.x.toFixed(0)},${q.z.toFixed(0)}`); if (terrain.meshHeight(q.x, q.z) > q.y && !e.span) out.cut.push(e.key); } }
      // Every seat: walk up, sit, get up on clear ground.
      const say = {};
      for (const q of k.perches) {
        put(q.outX, q.outZ); sim(0.1); v.folk.shown.length = 0; v.life.sits = () => false; const moved = Math.hypot(p.x - q.outX, p.z - q.outZ); say[q.label] = (say[q.label] ?? 0) + 1;
        v.useVehicle(false); const sat = v.seats.sitting; sim(0.1); v.useVehicle(false); sim(0.1);
        if (!sat || v.seats.sitting || p.restSpot || moved > 0.3 || Math.hypot(p.x - q.outX, p.z - q.outZ) > 0.9) out.badSeats.push(`${q.label} ${q.x.toFixed(1)},${q.z.toFixed(1)}`);
      }
      out.say = say;
      // Pushing the stick gets up too, and a seat is remembered as the ground beside it.
      const q = k.perches[0]; put(q.outX, q.outZ); sim(0.1); v.folk.shown.length = 0; v.life.sits = () => false; v.useVehicle(false); const was = v.seats.sitting; walk(lot, q.outX + 1, q.outZ, 0.5); out.stick = was && !v.seats.sitting;
      // Games stop for the night and for rain; music and supper do not.
      const count = (x, z, night, wet) => { v.folk.draw(v.chars, 10, x, z, night, wet); return v.folk.shown.reduce((o, f) => (o[f.doing] = (o[f.doing] ?? 0) + 1, o), {}); };
      v.chars.begin(v.stage.camera); out.day = count(-3, -30, 0, false); out.dusk = count(-3, -30, 1, false); out.rain = count(-3, -30, 0, true); out.band = [[0, false], [1, false], [0, true]].map(([n, w]) => count(k.stage.x, k.stage.z, n, w).play); v.chars.end();
      return out;
    });
    console.log('        ' + JSON.stringify(r.say)); console.log('        ' + JSON.stringify({ day: r.day, night: r.dusk, rain: r.rain }));
    check(!r.missed.length, `everything in the park found its place ${r.missed}`);
    check(!r.decks.length, `every jetty, terrace and the bandstand can be walked on to ${r.decks}`);
    check(!r.wet.length, `nobody can walk into the pond or the river ${r.wet.slice(0, 6)}`);
    check(!r.leak, `the pond stays inside its banks ${r.leak || ''}`);
    check(r.paths.length >= 10 && !r.blocked.length && !r.cut.length, `${r.paths.length} park and river paths are clear from end to end ${[...new Set(r.blocked)].slice(0, 8)} ${[...new Set(r.cut)]}`);
    check(r.seats >= 90 && !r.badSeats.length, `${r.seats} seats can be sat in and left ${r.badSeats.slice(0, 6)}`);
    check(r.stick, 'moving off gets the player up');
    check(r.day.swing && r.day.slide && r.day.seesaw === 2, 'children play by day');
    check(!['swing', 'slide', 'seesaw', 'dig', 'kite'].some(d => r.dusk[d] || r.rain[d]) && r.band.every(n => n === 2), 'the playground empties at night and in the rain, and the band plays on');
    await page.close();
  }

  if (want('coast')) {
    console.log('Coast');
    const page = await open('&quiet'); await page.evaluate(steer);
    const r = await page.evaluate(async () => {
      const { PIER, QUAY, SPINES, FINGERS, LIGHT, LOOKOUT, CAFE, RAFT, MOLE, COAST_DECKS, FLOAT } = await import('/src/valley/coast.ts'), { deckAt } = await import('/src/valley/parkland.ts'), { coastZ } = await import('/src/valley/terrain.ts');
      const v = __valley, { net, terrain, sea } = v, c = v.scenery.coast, p = v.player, solids = v.scenery.solids;
      const out = { missed: c.missed, trips: [], tripsBad: [], wet: [], swims: 0, swimBad: [], limit: [], dives: 0, diveBad: [], lost: [], metres: 0, seats: c.perches.length, badSeats: [], roads: [], blocked: [], berths: [] };
      v.draw = () => {}; const began = performance.now(), took = out.took = [], lap = n => took.push(`${n} ${((performance.now() - began) / 1000).toFixed(0)}s`);
      const lot = { floor: 0, place: { toWorld: q => q, toLocal: q => ({ x: q.x, z: q.z }) } }, at = () => `${p.x.toFixed(1)},${p.z.toFixed(1)}`;
      const ashore = (x, z) => { sea.active = false; sea.jump = undefined; p.waterPose = undefined; put(x, z); p.y = terrain.ground(x, z); sim(0.1); };
      const drowned = () => !sea.active && terrain.water(p.x, p.z) > 0.5 && !deckAt(p.x, p.z, 0.02);
      // Everywhere built out over the water is reached on foot from the pavement, there and back, without a jump.
      const trip = (name, stops) => {
        ashore(...stops[0]);
        for (const way of [stops.slice(1), stops.slice(0, -1).reverse()]) for (const [x, z] of way) { walk(lot, x, z, 40, 0.5); if (Math.hypot(p.x - x, p.z - z) > 0.8 || sea.active) { out.tripsBad.push(`${name} at ${at()} going to ${x},${z}`); return; } }
        out.trips.push(name);
      };
      trip('pier', [[PIER.x, 187], [PIER.x, 199], [PIER.x, 249]]);
      for (const s of [-1, 1]) trip('pier steps ' + s, [[PIER.x + s * 9, 207], [PIER.x, 207], [PIER.x, 187]]);
      trip('beach café', [[CAFE.x, 189], [CAFE.x, 196.4]]);
      trip('lookout', [[LOOKOUT.x, 179], [LOOKOUT.x, 187], [LOOKOUT.x - 5.5, 191], [LOOKOUT.x - 5.5, 199]]);
      for (const x of SPINES) trip('pontoon ' + x, [[x, 177], [x, 190], [x, 206], [x, 242]]);
      for (const x of SPINES) for (const z of FINGERS) for (const s of [-1, 1]) trip(`finger ${x}:${z}:${s}`, [[x, z], [x + s * 5.8, z]]);
      trip('lighthouse', [[109, 176], ...MOLE.slice(0, -1), [LIGHT.x + 3.9, LIGHT.z - 0.8]]);
      lap('walks');
      // Pushing against any edge never drops a walker in the sea.
      for (const d of COAST_DECKS) for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6; if (solids.push({ x: d.x, z: d.z }, 0.3)) continue;
        ashore(d.x, d.z); walk(lot, d.x + 30 * Math.sin(a), d.z + 30 * Math.cos(a), 2.4, 0.5);
        if (drowned()) out.wet.push(`${d.key} ${at()}`);
      }
      lap('edges');
      // Wade in from the sand all along the beach, swim out, be turned back at the buoys, and walk out again.
      for (let x0 = -222; x0 < -46; x0 += 7) {
        // Between the parasols, as anybody would.
        const clear = x => [...Array(20)].every((_, i) => !solids.push({ x, z: coastZ(x) - 9 + i }, 0.5) && !deckAt(x, coastZ(x) - 9 + i, 1)), x = [0, 1, -1, 2, -2, 3, -3].map(o => x0 + o).find(clear); if (x === undefined) continue;
        const z0 = coastZ(x) - 9;
        ashore(x, z0); walk(lot, x, coastZ(x) + 14, 14, 1); out.swims++;
        if (!sea.active) { out.swimBad.push(`${x} never swam, ${at()}`); continue; }
        walk(lot, p.x, 300, 16, 1); if (!sea.active || p.z > coastZ(p.x) + 41 || p.z < coastZ(p.x) + 30 && !deckAt(p.x, p.z, 1)) out.limit.push(at());
        walk(lot, p.x, coastZ(p.x) - 8, 34, 1); if (sea.active || Math.abs(p.y - terrain.ground(p.x, p.z)) > 0.05) out.swimBad.push(`${x} never came out, ${at()}`);
      }
      lap('swims');
      // Beneath the pier and out at the other side.
      ashore(PIER.x - 12, coastZ(PIER.x) - 6); walk(lot, PIER.x - 12, 233, 20, 0.6); walk(lot, PIER.x + 12, 231, 20, 0.8); out.under = sea.active && Math.abs(p.x - PIER.x - 12) < 1.2;
      // Off every pontoon and the raft, and up again.
      const press = () => { v.useVehicle(false); sim(0.9); };
      for (const x of SPINES) for (const s of [-1, 1]) for (const z of [212, 220, 228, 236]) {
        ashore(x + s * 0.8, z); const spot = sea.spot(); if (!spot) continue; out.dives++; press();
        if (!sea.active || deckAt(p.x, p.z, 0.1)) { out.diveBad.push(`in ${x},${z} ${at()}`); continue; }
        press(); if (sea.active || Math.abs(p.y - FLOAT) > 0.06) out.diveBad.push(`out ${x},${z} ${at()} y${p.y.toFixed(2)}`);
      }
      ashore(RAFT.x, 208); walk(lot, RAFT.x, RAFT.z - 3.2, 22, 0.5); const near = sea.spot()?.label; press(); out.raft = near === 'Climb out' && !sea.active && Math.abs(p.y - FLOAT) < 0.06; walk(lot, RAFT.x + 1.7, RAFT.z, 2, 0.3); const off = sea.spot()?.label; press(); out.raftOff = off === 'Dive in' && sea.active;
      lap('dives');
      // A long wandering swim from each kind of place: always in water, always able to come away again.
      let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (const [x, z] of [[-157, 222], [-122, 236], [-60, 222], [60, 213], [73, 230], [99, 222], [30, 214], [150, 205], [-215, 215]]) {
        ashore(x, z); if (deckAt(x, z, 0.4)) { press(); } else { sea.active = true; p.waterPose = 'swim'; }
        for (let i = 0; i < 40; i++) {
          const a = rand() * 7, x0 = p.x, z0 = p.z; walk(lot, p.x + 12 * Math.sin(a), p.z + 12 * Math.cos(a), 3, 0.5); out.metres += Math.hypot(p.x - x0, p.z - z0);
          if (!Number.isFinite(p.x + p.y + p.z) || drowned() || (sea.active && deckAt(p.x, p.z, 0.1, d => d.kind !== 'pier' && d.kind !== 'steps'))) { out.lost.push(`${x},${z} → ${at()}`); break; }
        }
        // Whatever the corner, one of twelve directions leads out of it.
        const x1 = p.x, z1 = p.z; let free = 0; for (let i = 0; i < 12 && free < 1.5; i++) { walk(lot, x1 + 9 * Math.sin(i * 0.524), z1 + 9 * Math.cos(i * 0.524), 1.4, 0.3); free = Math.max(free, Math.hypot(p.x - x1, p.z - z1)); } if (free < 1.5) out.lost.push('stuck at ' + at());
      }
      lap('wander');
      // The game closed out at sea opens again on the shore.
      ashore(-180, coastZ(-180) - 6); walk(lot, -180, coastZ(-180) + 12, 14, 1); const swam = sea.active; Object.getPrototypeOf(v).persist.call(v); const s = v.save; out.saved = swam && terrain.water(s.x, s.z) < 0.55 && Math.hypot(s.x + 180, s.z - coastZ(-180)) < 12;
      ashore(0, 170); v.persist();
      // Seats, loungers, towels and fishing places.
      const say = {};
      for (const q of c.perches) {
        ashore(q.outX, q.outZ); v.folk.shown.length = 0; v.life.sits = () => false; const moved = Math.hypot(p.x - q.outX, p.z - q.outZ); say[q.label] = (say[q.label] ?? 0) + 1;
        v.useVehicle(false); const sat = v.seats.sitting; sim(0.1); v.useVehicle(false); sim(0.1);
        if (!sat || v.seats.sitting || sea.active || p.restSpot || moved > 0.3 || Math.hypot(p.x - q.outX, p.z - q.outZ) > 0.9) out.badSeats.push(`${q.label} ${q.x.toFixed(1)},${q.z.toFixed(1)} moved ${moved.toFixed(1)}${sat ? '' : ' no seat'}${sea.active ? ' swam' : ''}`);
      }
      out.say = say;
      lap('seats');
      // The coast road and the Beach Walk run clear and joined from one end to the other.
      const road = net.edges.filter(e => e.key.includes('corniche') || e.name === 'Beach Walk');
      for (const e of road) { out.roads.push(e.key); for (const lat of e.foot ? [0] : [-e.hw * 0.5, e.hw * 0.5]) for (let q = e.t0 + 0.5; q < e.t1 - 0.5; q += 0.5) { const f = net.frame(e, q, lat); if (solids.push({ x: f.x, z: f.z }, e.foot ? 0.5 : 1.1)) out.blocked.push(`${e.key} ${f.x.toFixed(0)},${f.z.toFixed(0)}`); } }
      const from = { x: -232, z: 150 }, to = { x: 184, z: 158 }, way = net.route(from.x, from.z, to.x, to.z), back = net.route(to.x, to.z, from.x, from.z); out.route = [way, back].map(w => Math.round(w?.length ?? 0));
      lap('roads');
      const count = (x, z, night, wet) => { v.folk.draw(v.chars, 10, x, z, night, wet); return v.folk.shown.reduce((o, f) => (o[f.doing] = (o[f.doing] ?? 0) + 1, o), {}); };
      v.chars.begin(v.stage.camera); out.day = count(-165, 205, 0, false); out.dusk = count(-165, 205, 1, false); out.rain = count(-165, 205, 0, true); out.fire = count(c.fires[0].x, c.fires[0].z, 1, false); out.marina = count(72, 200, 0, false); v.chars.end();
      return out;
    });
    console.log('        ' + JSON.stringify(r.say)); console.log('        ' + JSON.stringify({ day: r.day, night: r.dusk, rain: r.rain, fire: r.fire, marina: r.marina, route: r.route, took: r.took }));
    check(!r.missed.length, `everything by the sea found its place ${r.missed}`);
    check(r.trips.length > 20 && !r.tripsBad.length, `${r.trips.length} walks out over the water and back, to the pier head, every pontoon and the lighthouse ${r.tripsBad.slice(0, 5).join('; ')}`);
    check(!r.wet.length, `nobody can walk off an edge into the sea ${r.wet.slice(0, 6)}`);
    check(r.swims > 18 && !r.swimBad.length, `${r.swims} swims from the sand and back ${r.swimBad.slice(0, 5).join('; ')}`);
    check(!r.limit.length, `the buoys are as far as anybody swims ${r.limit.slice(0, 5)}`);
    check(r.under, 'the pier can be swum beneath');
    check(r.dives >= 8 && !r.diveBad.length, `${r.dives} dives from the pontoons and back up ${r.diveBad.slice(0, 5)}`);
    check(r.raft && r.raftOff, 'the raft can be climbed and dived from');
    check(r.metres > 1200 && !r.lost.length, `${Math.round(r.metres)} m of wandering swims, nobody lost or stuck ${r.lost}`);
    check(r.saved, 'a game closed out at sea opens again on the shore');
    check(r.seats >= 40 && !r.badSeats.length, `${r.seats} seats by the sea can be used and left ${r.badSeats.slice(0, 6).join('; ')}`);
    check(r.roads.length >= 6 && !r.blocked.length, `the coast road and the Beach Walk are clear, ${r.roads.length} stretches ${[...new Set(r.blocked)].slice(0, 8)}`);
    check(r.route.every(n => n > 1), 'the coast road joins the western cape to the port, both ways');
    check(r.day.sun && r.day.volley && !['sun', 'volley', 'bathe', 'float'].some(d => r.dusk[d] || r.rain[d]) && r.fire.sit > 1, 'the beach is busy by day, empty in the rain, and has its campfire at night');
    await page.close();
  }

  if (want('mountain')) {
    console.log('Mountain');
    const page = await open('&quiet'); await page.evaluate(steer);
    const r = await page.evaluate(async () => {
      const { GLADE, GREEN, OUTLOOK, HUT, UPLAND_DECKS } = await import('/src/valley/upland.ts'), { CLIMBS } = await import('/src/valley/uplands.ts'), { FALLS } = await import('/src/valley/falls.ts'), { deckAt } = await import('/src/valley/parkland.ts'), { riverAt } = await import('/src/valley/network.ts');
      const v = __valley, { net, terrain } = v, h = v.scenery.heights, p = v.player, solids = v.scenery.solids, draw = v.draw; v.draw = () => {};
      const out = { missed: h.missed, over: [], samples: 0, inWay: [], bends: h.bends.length, pass: [], rails: h.rails.length, walls: h.walls, open: [], trips: [], tripsBad: [], fell: [], badSeats: [], seats: h.perches.length, inside: [], routes: [], falls: FALLS.length };
      const lot = { floor: 0, place: { toWorld: q => q, toLocal: q => ({ x: q.x, z: q.z }) } }, at = () => `${p.x.toFixed(1)},${p.z.toFixed(1)}`;
      const stand = (x, z) => { put(x, z); p.y = terrain.ground(x, z); sim(0.1); };
      const inside = (o, x, z, gap = 0) => { const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + gap && Math.abs(dx * o.s + dz * o.c) < o.hd + gap; };
      // The whole width of every climbing road, half a metre at a time: no land above it, and nothing standing in it.
      for (const key of CLIMBS) { const e = net.edge(key); if (!e) { out.over.push('no ' + key); continue; }
        for (let s = e.t0; s <= e.t1; s += 0.5) for (let l = -e.left; l <= e.right + 0.01; l += 0.5) {
          const f = net.frame(e, s, l); out.samples++; if (terrain.meshHeight(f.x, f.z) > f.y - 0.005) out.over.push(`${key} ${f.x.toFixed(0)},${f.z.toFixed(0)}`);
          if (Math.abs(l) < e.hw && s > e.t0 + 1 && s < e.t1 - 1) for (const o of solids.near(f.x, f.z, 0.2)) if (inside(o, f.x, f.z)) out.inWay.push(`${key} ${f.x.toFixed(0)},${f.z.toFixed(0)}`);
        } }
      // Two cars meet in every bend: corners stay apart, on the road, and clear of rails and rock.
      const box = (e, s, lat, dir) => { const f = net.frame(e, s, lat), rot = Math.atan2(f.tx * dir, f.tz * dir), c = Math.cos(rot), q = Math.sin(rot); return [[-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1]].map(([a, b]) => ({ x: f.x + a * 0.95 * c + b * 2.2 * q, z: f.z - a * 0.95 * q + b * 2.2 * c })).map((k, i, all) => Object.assign(k, { f, c, q, all })); };
      const within = (k, b) => { const o = b[0], dx = k.x - o.f.x, dz = k.z - o.f.z; return Math.abs(dx * o.c - dz * o.q) < 1.05 && Math.abs(dx * o.q + dz * o.c) < 2.3; };
      for (const b of h.bends) { const e = net.edge(b.road), mid = net.nearest(b.x, b.z, true)?.s ?? 0; let s0 = 0, best = 99; for (let s = e.t0; s < e.t1; s += 0.5) { const f = net.frame(e, s), d = Math.hypot(f.x - b.x, f.z - b.z); if (d < best) { best = d; s0 = s; } } void mid;
        for (let s = s0 - 18; s <= s0 + 18; s += 1) { const A = box(e, s, -e.spec.lane, 1); for (let g = -5; g <= 5; g++) { const B = box(e, s + g, e.spec.lane, -1); if (A.some(k => within(k, B)) || B.some(k => within(k, A))) out.pass.push(`meet ${b.road} ${b.x.toFixed(0)},${b.z.toFixed(0)}`); }
          for (const k of [...A, ...box(e, s, e.spec.lane, -1)]) { const q = net.query(k.x, k.z, true); if (!q || q.kerb > 0.35) out.pass.push(`kerb ${b.road} ${k.x.toFixed(0)},${k.z.toFixed(0)} ${q?.kerb.toFixed(2)}`); if (solids.near(k.x, k.z, 0.2).some(o => inside(o, k.x, k.z))) out.pass.push(`hits ${b.road} ${k.x.toFixed(0)},${k.z.toFixed(0)}`); } } }
      // Is there a way, step by step, from here back to a road or path?
      const home = (x, z) => { const seen = new Set(['0,0']), q = [[0, 0]], G = 0.6; while (q.length && seen.size < 9000) { const [i, k] = q.shift(), x0 = x + i * G, z0 = z + k * G; if ((net.query(x0, z0)?.d ?? 9) < -0.2) return true; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const key = `${i + a},${k + b}`, x1 = x0 + a * G, z1 = z0 + b * G; if (seen.has(key) || !terrain.canStep(x0, z0, x1, z1) || solids.push({ x: x1, z: z1 }, 0.3)) continue; seen.add(key); q.push([i + a, k + b]); } } return false; };
      // Wherever the ground falls well away beside a climbing road there is a rail, a bridge or a house. A walker who
      // pushes straight at the edge is stopped, or finds ground that can be climbed back up.
      for (const key of CLIMBS) { const e = net.edge(key); for (let s = e.t0 + 4; s < e.t1 - 4; s += 7) for (const u of [-1, 1]) {
        const w = u > 0 ? e.right : e.left, a = net.frame(e, s, u * (w - 0.6)), b = net.frame(e, s, u * (w + 9)); if (solids.push({ x: a.x, z: a.z }, 0.3)) continue;
        stand(a.x, a.z); const y = p.y; walk(lot, b.x, b.z, 2.6, 0.5); const low = y - p.y, wet = terrain.depth(p.x, p.z) > 0.6 && !deckAt(p.x, p.z, 0.1) && !net.query(p.x, p.z)?.span; if (wet || low > 5.5 || (low > 1.2 && !home(p.x, p.z))) out.fell.push(`${key} ${a.x.toFixed(0)},${a.z.toFixed(0)} ${(y - p.y).toFixed(1)}`);
      } }
      // On foot to each place worth the climb, there and back.
      const trip = (name, stops) => { stand(...stops[0]); for (const way of [stops.slice(1), stops.slice(0, -1).reverse()]) for (const [x, z] of way) { walk(lot, x, z, 30, 0.5); if (Math.hypot(p.x - x, p.z - z) > 0.8) { out.tripsBad.push(`${name} at ${at()} going to ${x},${z}`); return; } } out.trips.push(name); };
      const stage = UPLAND_DECKS.find(d => d.key === 'falls-stand'), local = (o, u, w) => [o.x + u * Math.cos(o.ry) + w * Math.sin(o.ry), o.z - u * Math.sin(o.ry) + w * Math.cos(o.ry)];
      trip('lookout rail', [[OUTLOOK.x - 4.3, -286], [OUTLOOK.x - 4.3, -283], [OUTLOOK.x - 4.3, -273.5]]); trip('relief table', [[OUTLOOK.x, -286], [OUTLOOK.x, -283], [OUTLOOK.x, -278.4]]);
      trip('Cloud Hut window', [[HUT.x + 1.2, -293], [HUT.x + 1.2, HUT.z + 3.6]]); trip('falls stand', [[-1, -249.6], local(stage, -1.7, -1.5), local(stage, -1.7, 0.5)]);
      trip('campfire', [[GLADE.x, GLADE.z - 6], [h.fires[0].x + 0.3, h.fires[0].z - 3.2]]); trip('inn', [[GREEN.x, -116], [GREEN.inn.x - 1.6, -120.4]]); trip('chapel door', [[GREEN.x - 1, -121.6], [GREEN.chapel.x + 4.4, GREEN.chapel.z]]);
      for (const q of h.perches) { stand(q.outX, q.outZ); v.folk.shown.length = 0; v.life.sits = () => false; const moved = Math.hypot(p.x - q.outX, p.z - q.outZ); v.useVehicle(false); const sat = v.seats.sitting; sim(0.1); v.useVehicle(false); sim(0.1); if (!sat || v.seats.sitting || p.restSpot || moved > 0.3 || Math.hypot(p.x - q.outX, p.z - q.outZ) > 0.9) out.badSeats.push(`${q.label} ${q.x.toFixed(1)},${q.z.toFixed(1)} moved ${moved.toFixed(1)}${sat ? '' : ' no seat'}`); }
      // Every road and trail up here is joined to the city.
      for (const [name, x, z] of [['summit', -58, -289], ['falls bridge', 24, -270], ['falls basin', -2, -250], ['glade', -50, -156], ['village', 152, -146], ['chestnut', 124, -109]]) { const a = net.route(17, 36, x, z)?.length ?? 0, b = net.route(x, z, 17, 36)?.length ?? 0; if (!(a > 1 && b > 1)) out.routes.push(name); }
      // Animals wander for five minutes and flee from a walker without entering a road, the river or a trunk.
      const beasts = v.hills.beasts, wrong = new Set(); for (const q of h.herds) { for (let i = 0; i < 30 * 60; i++) { const a = i * 0.004; v.hills.update(i / 30, 1 / 30, q.x + 14 * Math.cos(a * 3) * Math.sin(a), q.z + 14 * Math.sin(a * 3) * Math.sin(a), 0, false); if (i % 15 === 0) for (const b of beasts) { const n = net.query(b.x, b.z); if ((n && n.d < 0.8) || riverAt(b.x, b.z).d < 0.8) wrong.add(`${b.herd.kind} ${b.x.toFixed(0)},${b.z.toFixed(0)}`); } } }
      out.beasts = beasts.length; out.wrong = [...wrong];
      // Nobody stands inside anything.
      for (const [x, z] of [[-58, -285], [2, -253], [-50, -152], [160, -121]]) { v.chars.begin(v.stage.camera); v.folk.draw(v.chars, 30, x, z, 0, false); v.chars.end(); out.people = (out.people ?? 0) + v.folk.shown.length; for (const f of v.folk.shown) if (!['sit', 'sing', 'play', 'sell', 'grill'].includes(f.doing) && solids.near(f.x, f.z, 0.2).some(o => inside(o, f.x, f.z, 0.05))) out.inside.push(`${f.doing} ${f.x.toFixed(1)},${f.z.toFixed(1)}`); }
      // From the top the real city is drawn: the houses that stand in its streets, as far as the sea.
      const see = (x, z, rot) => { stand(x, z); p.rot = rot; v.stage.setView('chase'); sim(1.5); for (let i = 0; i < 4; i++) draw.call(v, 1 / 30, 33); let houses = 0; v.scenery.group.traverse(o => { if (o.isInstancedMesh && o.visible && /^house|^office|^flat/.test(o.name)) houses += o.count; }); return { far: Math.round(v.stage.camera.far), fog: Math.round(v.stage.scene.fog.far), reach: v.scenery.flock.reach, houses, calls: v.stage.renderer.info.render.calls, tris: v.stage.renderer.info.render.triangles }; };
      out.town = see(17, 36.4, Math.PI); out.top = see(-58, -274, 0); out.lots = v.scenery.houses?.length ?? 0;
      return out;
    });
    const some = a => [...new Set(a)].slice(0, 8).join('; ');
    console.log('        ' + JSON.stringify({ rails: r.rails, walls: r.walls, people: r.people, animals: r.beasts, town: r.town, top: r.top }));
    check(!r.missed.length, `everything on the mountain found its place ${r.missed}`);
    check(!r.over.length, `no land shows through any mountain road, edge to edge: ${r.samples} samples ${some(r.over)}`);
    check(!r.inWay.length, `no tree, rock, wall or rail stands in one ${some(r.inWay)}`);
    check(r.bends >= 6 && !r.pass.length, `two cars can pass in each of ${r.bends} sharp bends ${some(r.pass)}`);
    check(!r.fell.length, `nobody walks off the edge of the road ${r.fell.length} ${some(r.fell)}`);
    check(r.trips.length >= 7 && !r.tripsBad.length, `${r.trips.length} walks to ${r.trips.join(', ')} ${some(r.tripsBad)}`);
    check(r.seats >= 25 && !r.badSeats.length, `${r.seats} seats can be used and left ${some(r.badSeats)}`);
    check(!r.routes.length, `every place up here is joined to the city, both ways ${r.routes}`);
    check(r.beasts > 15 && !r.wrong.length, `${r.beasts} animals keep off the roads and out of the river ${some(r.wrong)}`);
    check(!r.inside.length, `none of ${r.people} people stands inside anything ${some(r.inside)}`);
    check(r.top.far > 700 && r.top.fog > 900 && r.top.houses > r.town.houses && r.top.houses > 120, `the real city is seen from the top: ${r.top.houses} buildings drawn, ${r.top.tris} triangles`);
    await page.close();
  }

  /** Page helper: is there a way on foot from one place to another? A flood over a fine grid, by the player's own rules for steps and walls. */
  const ways = () => {
    const v = __valley, { terrain } = v, solids = v.scenery.solids, C = 0.4;
    window.way = (x0, z0, x1, z1, reach = 26) => {
      const key = (i, j) => i * 4096 + j, seen = new Map([[key(2048, 2048), 0]]), todo = [[2048, 2048]], at = (i, j) => [x0 + (i - 2048) * C, z0 + (j - 2048) * C];
      const lx = Math.min(x0, x1) - reach, hx = Math.max(x0, x1) + reach, lz = Math.min(z0, z1) - reach, hz = Math.max(z0, z1) + reach;
      for (let q = 0; q < todo.length; q++) {
        const [i, j] = todo[q], [x, z] = at(i, j), d = seen.get(key(i, j)); if (Math.hypot(x - x1, z - z1) < 0.6) return Math.round(d * C);
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const k = key(i + a, j + b), [nx, nz] = at(i + a, j + b); if (seen.has(k) || nx < lx || nx > hx || nz < lz || nz > hz) continue;
          if (!terrain.canStep(x, z, nx, nz) || terrain.depth(nx, nz) > 0.3 || solids.push({ x: nx, z: nz }, 0.34)) { seen.set(k, Infinity); continue; }
          seen.set(k, d + 1); todo.push([i + a, j + b]);
        }
      }
      return 0;
    };
    window.until = (f, max = 130) => { let t = 0; while (!f() && t < max) { v.advance(1 / 30); t += 1 / 30; } return t < max; };
  };

  if (want('airport')) {
    console.log('Airport');
    const page = await open('&own=all&cash=90000000000000&quiet'); await page.evaluate(steer); await page.evaluate(ways);
    const r = await page.evaluate(async () => {
      const { SKYLINE } = await import('/src/config/airfield.ts'), v = __valley, a = v.airport, h = a.holiday, p = v.player, out = {}, g = h.gate(), door = v.net.frame(v.net.edge('market-t'), v.net.edge('market-t').length - 8, 5);
      const wait = ms => new Promise(r => setTimeout(r, ms)), where = () => [p.x, p.z, p.y].map(n => +n.toFixed(1));
      out.gate = window.way(door.x, door.z, g.x, g.z, 60);
      // Planes keep to the sky: nothing solid of the valley is under a wheel once they have left the ground.
      const s = a.frame; let low = 9, turns = 0, last; put(g.x, g.z); sim(1);
      for (let t = 0; t < 130; t += 0.2) { for (let i = 0; i < 6; i++) { v.advance(1 / 30); if (last !== undefined) turns = Math.max(turns, Math.abs(Math.atan2(Math.sin(s.yaw - last), Math.cos(s.yaw - last)))); last = s.yaw; } const w = a.sky.localToWorld(a.focus.clone().set(s.x + SKYLINE.lotX, s.y, s.z)), y = w.y - v.terrain.ground(w.x, w.z); if (Math.abs(s.pitch) > 0.02 || y > 4) low = Math.min(low, y);  }
      Object.assign(out, { low: +low.toFixed(2), turns: +turns.toFixed(2) });
      put(g.x, g.z); sim(0.2); until(() => a.flight.t < 30); until(() => a.site.boardingOpen()); sim(1);
      const cash = v.shops.save.cash; out.board = h.act(); out.paid = cash - v.shops.save.cash; sim(1); out.exit = h.exit(); out.seat = where();
      until(() => a.flight.t < 30); until(() => a.flight.t > 17.3); await wait(700); sim(9); out.phase = h.phase; out.shore = where();
      out.classic = v.stage.land === undefined; v.input.x = -0.7; v.input.y = 0.7; v.input.update = () => {}; sim(3); v.input.x = v.input.y = 0; out.strolled = +Math.hypot(p.x - out.shore[0], p.z - out.shore[1]).toFixed(1);
      p.x = h.port.x + 7; p.z = h.port.z + 4.9; sim(0.2); out.back = h.act(); until(() => h.clock > 7.3, 12); await wait(700); until(() => h.phase === 'none', 40); sim(1); out.home = where(); out.end = h.phase; out.land = v.stage.land !== undefined; out.near = +Math.hypot(p.x - g.x, p.z - g.z).toFixed(1);
      return out;
    });
    check(r.gate > 0, `the gate can be reached on foot from Airport Road, ${r.gate} m`);
    check(r.low > -0.3 && r.turns < 0.15, `the plane flies clear of the ground and never snaps round (${r.low} m, ${r.turns} rad)`);
    check(r.board && r.paid > 0 && r.exit, `the player boards and pays, and would be back at the gate after a reload ${JSON.stringify([r.board, r.paid, r.exit])}`);
    check(r.phase === 'there' && r.classic && r.strolled > 3, `they land abroad and can walk about ${JSON.stringify([r.phase, r.strolled])}`);
    check(r.back && r.end === 'none' && r.land && r.near < 30, `and fly home to the airport ${JSON.stringify([r.end, r.home, r.near])}`);
    await page.close();
  }

  if (want('rail')) {
    console.log('Railway');
    const page = await open('&quiet'); await page.evaluate(steer); await page.evaluate(ways);
    const r = await page.evaluate(async () => {
      const v = __valley, R = v.railway, p = v.player, out = { trips: [], ways: [] };
      const spot = i => ({ x: [254.8, -280.4][i], z: [8, -10][i] });
      for (const i of [0, 1]) { const q = spot(i), e = v.net.nearest(q.x, q.z, true), f = v.net.frame(e.edge, e.s, 0), side = Math.hypot(v.net.frame(e.edge, e.s, 3).x - q.x, v.net.frame(e.edge, e.s, 3).z - q.z) < Math.hypot(f.x - q.x, f.z - q.z) ? 1 : -1, k = v.net.frame(e.edge, e.s, side * (e.edge.hw + 1)); out.ways.push([e.edge.key, window.way(k.x, k.z, q.x, q.z, 60)]); }
      for (let k = 0; k < 2; k++) {
        const i = until(() => R.train.doors > 0.5 && R.train.phase < 6 && R.train.at === k, 260) ? k : -1; const q = spot(k);
        put(q.x, q.z); p.y = v.terrain.ground(q.x, q.z); sim(0.1); const g = R.gate(k); put(g.x + 0.8, g.z); p.y = v.terrain.ground(p.x, p.z); sim(0.1);
        const label = R.spot()?.label; v.useVehicle(); const riding = R.riding, saved = R.exit(); let far = 0, dark = false, jump = 0, blind = 0, lost = 0, hidden = 0, high = 0, n = 0, was = R.train.at, bare = 0, x = p.x, z = p.z, y = p.y, lastDark = false;
        until(() => { const step = Math.hypot(p.x - x, p.y - y, p.z - z); if (R.train.at !== was) { was = R.train.at; if (R.sight.steam < 1) bare++; } else jump = Math.max(jump, step); if (n++ % 6 === 0) { v.draw(0.2, 33); const q = R.sight, t = R.tunnel; if (!q.train) lost++; if (R.dark) { blind++; if (!q.lined) lost++; const c = v.stage.camera.position; if (t.deep === 1 && (c.y > t.top + 0.01 || Math.abs(c.x - t.x) > t.wide + 0.01)) high++; } if (q.steam > 0.9) hidden++; } x = p.x; y = p.y; z = p.z; dark ||= R.dark; far = Math.max(far, step); return R.train.at === 1 - k && R.train.doors > 0.5; }, 200);
        v.useVehicle(); sim(0.4); out.trips.push({ i, label, riding, saved: !!saved, dark, inside: +(blind / 5).toFixed(1), hidden: +(hidden / 5).toFixed(1), lost, high, bare, jump: +jump.toFixed(2), off: !R.riding, onto: +Math.hypot(p.x - spot(1 - k).x, p.z - spot(1 - k).z).toFixed(1), sunk: +(p.y - v.terrain.ground(p.x, p.z)).toFixed(2), rest: !!p.restSpot });
      }
      out.missed = v.scenery.rail.missed;
      return out;
    });
    check(!r.missed.length, `everything at the stations found its place ${r.missed}`);
    check(r.ways.every(w => w[1] > 0), `both platforms can be reached on foot from the road ${JSON.stringify(r.ways)}`);
    check(r.trips.every(t => t.label === 'Board the train' && t.riding && t.saved), 'the player boards at either end');
    check(r.trips.every(t => t.dark && t.jump < 1.2), `the train runs smoothly all the way ${r.trips.map(t => t.jump)}`);
    check(r.trips.every(t => t.inside > 8 && !t.lost && !t.high), `the passenger sees the lining of the tunnel and their own train all the way through ${JSON.stringify(r.trips.map(t => [t.inside, t.lost, t.high]))}`);
    check(r.trips.every(t => !t.bare && t.hidden <= 1.2), `a short cloud of steam is all that hides the join ${r.trips.map(t => t.hidden)}`);
    check(r.trips.every(t => t.off && t.onto < 30 && Math.abs(t.sunk) < 0.1 && !t.rest), `and gets off on the other platform ${JSON.stringify(r.trips)}`);
    await page.close();
  }

  if (want('port')) {
    console.log('Port');
    const page = await open('&quiet&at=245,185,-1.57'); await page.evaluate(steer); await page.evaluate(ways);
    const r = await page.evaluate(async () => {
      const { solid } = await import('/src/valley/solids.ts'), { CRANE, BAY, PORT_DECKS } = await import('/src/valley/wharf.ts');
      const v = __valley, P = v.port, solids = v.scenery.solids, p = v.player, out = { missed: v.scenery.port.missed, hits: {}, ways: {}, calls: [], stuck: 0, lost: 0, low: 9, badSeats: [] }; let was, boxes = P.boxes, call;
      const e = v.net.edge('cargo');
      for (const [name, x, z] of [['quay', 240, 183], ['sea wall', 256, 191], ['warehouse', 247.4, 104], ['timber yard', 256, 135], ['joinery', 148, 121], ['cooperage', 146, 117]]) { const n = v.net.nearest(x, z, true), k = v.net.frame(n.edge, n.s, 0); out.ways[name] = window.way(k.x, k.z, x, z, 40); }
      for (const s of v.scenery.port.perches) if (Math.abs(s.y - v.terrain.ground(s.x, s.z)) > 1.2) out.badSeats.push([s.label, +s.x.toFixed(1), +s.z.toFixed(1)]);
      for (let i = 0; i < 700 * 30 && out.calls.length < 4; i++) {
        v.advance(1 / 30); const l = P.lorry, way = l?.way;
        if (l && way !== 'coming') { out.stuck = Math.max(out.stuck, l.stuck); if (i % 3 === 0 && solids.hits(solid(l.x, l.z, 1.1, 3, l.rot))) out.hits[way + ' ' + l.x.toFixed(0) + ',' + l.z.toFixed(0)] = 1; }
        // Boxes come and go only with lorries.
        if (P.boxes !== boxes && !(way !== was && (way === 'coming' || !way))) out.lost++; boxes = P.boxes;
        if (way === 'load' && was !== 'load') { call = { brings: l.brings, off: +Math.hypot(l.x - BAY.x, l.z - BAY.z).toFixed(2), before: P.slots.has('lorry') }; }
        if (way === 'out' && was === 'load') { call.after = P.slots.has('lorry'); }
        if (!way && was === 'pull') out.calls.push(call); was = way;
      }
      // Nobody has a box set down on them.
      p.x = v.lastGood.x = CRANE.x; p.z = v.lastGood.z = 188.7; let over = 0; for (let i = 0; i < 60 * 30; i++) { v.advance(1 / 30); if (Math.abs(p.x - CRANE.x) < 2.6 && Math.abs(p.z - 188.7) < 1.4 && !P.slots.has('pad')) { over++; const y = P.hook.position.y - (P.carried ? 2.2 : 0); if (Math.abs(P.hook.position.z - 188.7) < 0.5) out.low = Math.min(out.low, y - p.y); } }
      out.over = over; return out;
    });
    check(!r.missed.length, `everything at the port found its place ${r.missed}`);
    check(Object.values(r.ways).every(Boolean) && !r.badSeats.length, `the quay, the stores and the workshops can be walked to ${JSON.stringify(r.ways)} ${r.badSeats}`);
    check(r.calls.length === 4 && r.calls.every(c => c.off < 0.3 && c.before === c.brings && c.after !== c.brings), `lorries come by road, stop under the crane and leave ${JSON.stringify(r.calls)}`);
    check(!Object.keys(r.hits).length && r.stuck < 20, `their way through the port is clear ${Object.keys(r.hits)} (longest wait ${r.stuck.toFixed(0)} s)`);
    check(!r.lost, `no container appears or disappears (${r.lost})`);
    check(r.low > 1.7, `the crane never lowers a load onto the player (${r.low.toFixed(1)} m)`);
    await page.close();
  }

  if (want('life')) {
    console.log('People and their days');
    const page = await open(); await page.evaluate(steer);
    const w = await page.evaluate(() => {
      const L = __valley.life, W = L.walks, net = __valley.net, q = {}, out = { doors: 0, shut: 0, seats: 0, far: 0, routes: 0, lost: 0, wall: 0, road: 0, runs: 0, over: 0, odd: [] };
      for (const s of [...L.homes, ...L.shops, ...L.works]) { out.doors++; if (!L.way(s)) out.shut++; }
      for (const s of L.seats) { out.seats++; if (!L.way(s)) out.far++; }
      const places = [...L.homes, ...L.shops, ...L.works, ...L.seats].filter(s => s.reach); let seed = 7; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 300; i++) {
        const a = places[Math.floor(rand() * places.length)], near = places.filter(b => b !== a && Math.hypot(b.x - a.x, b.z - a.z) < 130), b = near[Math.floor(rand() * near.length)], way = W.route(a.reach, b.reach);
        if (!way) { out.lost++; continue; } out.routes++; out.over += way.over.length;
        for (let r = 2; r < way.length - 2; r += 0.5) {
          way.at(r, i % 2 ? 0 : -0.7, q); out.runs++; if (!W.open(q.x, q.z, 0.16)) { out.wall++; if (out.odd.length < 5) out.odd.push(`${q.x.toFixed(1)},${q.z.toFixed(1)}`); }
          const g = net.query(q.x, q.z, true); if (g && g.kerb < -0.12 && !way.over.some(o => r > o.from - 0.3 && r < o.to + 0.3)) out.road++;
        }
      }
      return out;
    });
    check(w.shut <= 3 && w.far < w.seats * 0.3, `${w.doors - w.shut} of ${w.doors} front doors and ${w.seats - w.far} of ${w.seats} seats have a way to them from the pavement`);
    check(!w.lost && w.routes === 300 && w.wall < w.runs * 0.002 && !w.road, `300 walks between them: none lost, ${w.over} crossings of a road, none off a crossing; ${w.wall} of ${w.runs} steps brush something (${w.odd})`);

    const day = await page.evaluate(() => {
      const v = __valley, L = v.life, T = v.traffic, rows = [], cars = T.cars.splice(0); let late = 0;
      for (let h = 0; h < 24; h++) {
        for (let t = 0; t < 10 * 5; t++) L.update(0.2, h + t / 50, false, 1e4, 1e4, undefined, false);
        const p = L.people, out = p.filter(r => r.at !== r.home), work = p.filter(r => r.work && r.at === r.work);
        rows.push({ h, out: out.length / p.length, work: work.length / p.filter(r => r.work).length, seat: p.filter(r => r.at?.kind === 'seat').length, square: p.filter(r => r.at?.watch).length });
      }
      const wet = () => { for (let t = 0; t < 300; t++) L.update(0.2, 11, true, 1e4, 1e4, undefined, false); return L.people.filter(r => r.at !== r.home && !r.work).length; }, dry = L.people.length;
      T.cars.push(...cars); return { rows, n: dry, rain: wet(), stay: late };
    });
    const at = h => day.rows[h], pc = v => `${Math.round(v * 100)}%`;
    check(day.n > 280 && at(3).out < 0.05 && at(12).out > 0.55 && at(20).out > 0.05 && at(20).out < 0.5, `${day.n} residents: out and about ${pc(at(3).out)} at three at night, ${pc(at(8).out)} at eight, ${pc(at(12).out)} at noon, ${pc(at(20).out)} at eight in the evening`);
    check(at(11).work > 0.62 && at(22).work < 0.02 && at(13).seat > 8 && at(20).square > 4, `${pc(at(11).work)} at work at eleven and ${pc(at(22).work)} at ten at night; ${at(13).seat} on benches over lunch, ${at(20).square} about the squares in the evening`);
    check(day.rain < day.n * 0.4, `rain keeps most of them in: ${day.rain} out at eleven on a wet day`);

    const street = async (hour, x, z, secs) => page.evaluate(([hour, x, z, secs]) => {
      const v = __valley, L = v.life, out = { most: 0, sum: 0, n: 0, car: 0, wall: 0, jump: 0, wait: 0, cross: 0, long: 0, road: 0 }, was = new Map(), idle = new Map();
      for (let i = 0; i < secs * 30; i++) {
        v.save.clock = v.shops.save.clock = hour / 24; put(x, z); v.advance(1 / 30); out.cross = Math.max(out.cross, L.crossing.length);
        const boxes = i % 5 ? [] : v.traffic.boxes(x, z, 60); let seen = 0;
        for (const r of L.near) {
          if (r.d < 55) seen++;
          const w = was.get(r.id); if (w && w.way === r.way && r.way && Math.hypot(w.x - r.x, w.z - r.z) > 0.3) out.jump++; was.set(r.id, { x: r.x, z: r.z, way: r.way });
          if (!r.way || r.d > 55) { idle.delete(r.id); continue; }
          const t = r.v < 0.05 && r.chat <= 0 ? (idle.get(r.id) ?? 0) + 1 / 30 : 0; idle.set(r.id, t); out.long = Math.max(out.long, t);
          if (i % 5) continue;
          if (r.run > 2 && r.way.length - r.run > 2 && !L.walks.open(r.x, r.z, 0.12)) out.wall++;
          const on = r.way.over.some(o => r.run > o.from - 0.4 && r.run < o.to + 0.4), g = v.net.query(r.x, r.z, true); if (!on && g && g.kerb < -0.25) out.road++;
          for (const c of boxes) { const dx = r.x - c.x, dz = r.z - c.z; if (Math.abs(dx * c.c - dz * c.s) < c.hw + 0.12 && Math.abs(dx * c.s + dz * c.c) < c.hd + 0.12) out.car++; }
        }
        out.sum += seen; out.n++; out.most = Math.max(out.most, seen);
      }
      return { ...out, mean: out.sum / out.n };
    }, [hour, x, z, secs]);
    for (const [name, hour, x, z, few] of [['Bakers\' Row at ten', 10, -79, 107, 6], ['Evening Square at noon', 12.4, 87, 41, 6], ['Evening Square at eight', 20, 87, 41, 4], ['Terrace Street at five', 17, 205, -80, 1]]) {
      const r = await street(hour, x, z, 75);
      check(r.mean >= few && !r.car && !r.jump && r.wall < 6 && !r.road, `${name}: ${r.mean.toFixed(1)} people in sight, up to ${r.cross} on a crossing at once; none in a car's way (${r.car}), jumping (${r.jump}), in a wall (${r.wall}) or down off the kerb (${r.road})`);
      check(r.long < 45, `  the longest anybody stands waiting is ${Math.round(r.long)} s`);
    }

    const meet = await page.evaluate(() => {
      const v = __valley, L = v.life, out = { met: 0, least: 9, passed: 0, waved: 0 };
      // Stand right in somebody's way, a few metres on, again and again.
      for (let k = 0; k < 14; k++) {
        v.save.clock = v.shops.save.clock = 10 / 24; put(-79, 107); sim(3);
        const r = L.near.filter(r => r.way && r.v > 0.7 && r.way.length - r.run > 12 && r.run > 3 && !r.way.crossing(r.run, 9) && !r.chat)[k % 4]; if (!r) continue;
        const q = r.way.at(r.run + 4.5, r.keep, {}), px = q.x, pz = q.z, goal = r.run + 8, way = r.way; let near = 9; if (Math.hypot(px - r.x, pz - r.z) < 3.8) continue; out.met++;
        for (let i = 0; i < 14 * 30 && r.way === way && r.run < goal; i++) { put(px, pz); v.advance(1 / 30); near = Math.min(near, Math.hypot(r.x - v.player.x, r.z - v.player.z)); if (r.wave > 0) out.waved++; }
        out.least = Math.min(out.least, near); if (r.way !== way || r.run >= goal) out.passed++;
      }
      return out;
    });
    check(meet.met > 7 && meet.passed >= meet.met - 2 && meet.least > 0.45, `${meet.passed} of ${meet.met} find their way round somebody standing in front of them, no closer than ${meet.least.toFixed(2)} m`);

    const kerb = await page.evaluate(() => {
      const v = __valley, T = v.traffic, e = v.net.edge('market-d'), s = e.t0 + 2.6, out = { cars: 0, stopped: 0, on: 0, who: new Set() }; v.life.update = () => { T.waiting.length = 0; T.waiting.push({ edge: e, s: e.t1 - 2.6, since: 2 }, { edge: e, s, since: 2 }); };
      put(40, 60); const seen = new Set();
      for (let i = 0; i < 90 * 30; i++) {
        v.advance(1 / 30); for (const c of T.cars) if (c.edge === e && !c.turn && !c.siren) { seen.add(c.id); { const z = c.dir > 0 ? e.t1 - 2.6 : s; const gap = (z - c.s) * c.dir - c.length; if (c.v < 0.1 && c.waited > 0.5 && gap > 0 && gap < 4) out.stopped = Math.max(out.stopped, 1); if (c.v < 0.05 && c.waited > 1 && c.waited < 12 && Math.abs(z - c.s) < c.length + 0.9) { out.on++; out.who.add(`${T.cars.some(o => o.siren && Math.hypot(o.x - c.x, o.z - c.z) < 60) ? 'with a call near, ' : ''}${T.hold.get(c.next.junction)?.some(h => h.car === c) ? 'its turn, ' : 'not its turn, '}${c.kind} ${c.id} ${(z - c.s).toFixed(1)} from the middle of it behind ${c.by?.edge ? `${c.by.kind} ${c.by.turn ? 'turning' : `${(c.by.s - c.s).toFixed(1)} m on`}` : typeof c.by}`); } } }
      }
      out.cars = seen.size; out.who = [...out.who].slice(0, 6); return out;
    });
    check(kerb.cars > 3 && kerb.stopped && kerb.on < 60, `drivers stop short of a crossing for whoever is waiting at it (${kerb.cars} came by, ${(kerb.on / 30).toFixed(1)} s spent queueing on top of one) ${kerb.on < 60 ? '' : kerb.who.join('; ')}`);
    await page.close();

    // Money comes in from a shop nobody is near as it does from one next door.
    const shop = await open('&own=all'); await shop.evaluate(steer);
    const far = await shop.evaluate(() => {
      const v = __valley, s = v.shops.site('bakery'), d = s.lot.place.toWorld({ x: s.def.lotX + 3, z: 4 }), st = s.save.stats, out = {};
      const run = (x, z) => { v.shops.save.clock = 0.4; put(x, z); sim(20); const a = st.revenue; sim(100); return st.revenue - a; };
      const boss = s.def.staff.find(q => q.role === 'manager'); s.save.unlocked[boss.id] = true; out.near = run(d.x, d.z); out.far = run(230, 40);
      delete s.save.unlocked[boss.id]; const till = () => s.services.reduce((n, q) => n + q.cash.amount, 0); run(230, 40); out.till = till(); out.live = s.live;
      const t0 = performance.now(); sim(10); out.ms = (performance.now() - t0) / 300; return out;
    });
    check(far.near > 0 && far.far > far.near * 0.3 && far.far < far.near * 3 && !far.live, `with a manager the bakery takes ${Math.round(far.near)} with the player outside and ${Math.round(far.far)} with the player at the airport`);
    check(far.till > 0, `without one its staff keep ${Math.round(far.till)} in the till for later (every shop open: ${far.ms.toFixed(1)} ms a step)`);
    await shop.close();
  }

  if (want('air')) {
    console.log('Weather, wind and light');
    // No fixed time of day here: each step of the test says what hour it is.
    const page = await open('&quiet&own=all'); await page.evaluate(steer);
    const r = await page.evaluate(async () => {
      const v = __valley, { air } = await import('/src/valley/air.ts'), out = { blow: {}, sound: {}, smoke: [], mist: {} }, heard = { crickets: 0 };
      Object.assign(v.audio, { weather: l => { heard.bed = { ...l }; }, crickets: () => { heard.crickets++; } });
      const set = (hour, sky) => { v.shops.save.clock = v.save.clock = hour / 24; v.weather = sky; };
      // Time passes for the weather while the clock stands still.
      const R = v.stage.renderer, real = R.render.bind(R); R.render = () => {};
      const pass = (s, hour, sky, step = 0.5) => { for (let i = 0; i < s / step; i++) { set(hour, sky); v.advance(1 / 30); set(hour, sky); v.draw(step, 33); }
        // Really drawn once for each kind of weather, so that a shader that doesn't compile is found.
        R.render = real; v.draw(0.03, 33); R.render = () => {}; };
      const lamp = () => { const l = v.stage.scene.getObjectByName('city smoke').geometry.getAttribute('position'), n = v.adrift.near; const per = l.count / v.adrift.count.flues; let low = 0, high = 0, n0 = 0; for (let i = 0; i < l.count; i++) { const f = n[Math.floor(i / per)]; if (!f || l.getY(i) < -20) continue; n0++; const d = l.getY(i) - f.y; if (d < -0.15) low++; high = Math.max(high, d); } return { puffs: n0, low, high: +high.toFixed(1) }; };
      put(87, 41);
      for (const sky of ['heat', 'sunny', 'cloudy', 'rain', 'squall']) { pass(30, 13, sky); let sum = 0; for (let i = 0; i < 60; i++) { pass(1, 13, sky); sum += air.wind.value; } out.blow[sky] = +(sum / 60).toFixed(2); out.sound[sky] = heard.bed.rain; if (sky === 'squall') out.wet = +air.wet.value.toFixed(2); }
      // Rain over and the sun low: a rainbow, for a while.
      pass(20, 17, 'rain'); const during = v.adrift.shown.bow; let bow = 0; for (let i = 0; i < 20; i++) { pass(2, 17, 'sunny'); if (v.adrift.shown.bow) bow++; } pass(120, 17, 'sunny'); out.bow = [during, bow > 0, v.adrift.shown.bow];
      for (const h of [2, 6.5, 13, 20]) { pass(60, h, 'sunny'); out.mist[h] = +(v.air.lying * 1000).toFixed(1); }
      // Chimneys on both sides of the river, at breakfast and at noon.
      for (const [x, z] of [[-196, -60], [38, 84], [161, -114]]) { put(x, z); pass(4, 7.3, 'sunny'); out.smoke.push(lamp()); }
      pass(3, 13, 'sunny'); out.noon = v.adrift.shown.smoke;
      // Leaves in the park, more of them in a wind; none on the beach.
      put(14, -34); pass(30, 13, 'heat', 0.1); const calm = v.adrift.shown.leaves; pass(30, 13, 'cloudy', 0.1); out.leaves = [calm, v.adrift.shown.leaves]; put(-150, 196); pass(2, 13, 'cloudy', 0.1); out.leaves.push(v.adrift.shown.leaves);
      put(14, -34); pass(3, 22, 'sunny'); const night = v.adrift.shown.flies, song = heard.crickets; pass(3, 13, 'sunny'); const noon = v.adrift.shown.flies; pass(20, 22, 'rain'); out.flies = [night, noon, v.adrift.shown.flies]; out.crickets = [song > 0, heard.crickets];
      // A quieter outside behind a shop's walls.
      put(87, 41); pass(20, 13, 'rain'); const open = heard.bed.rain; const site = v.shops.sites.find(s => s.def.id === 'electronics') ?? v.shops.sites[0], c = site.place.toWorld({ x: (site.x0 + site.x1) / 2, z: -2.2 }); put(c.x, c.z); v.player.y = site.floor ?? v.player.y; pass(3, 13, 'rain'); out.indoors = { within: v.shops.within?.def.id, open, in: heard.bed.rain, dry: air.dryHalf.value.x > 1 && Math.hypot(air.dry.value.x - c.x, air.dry.value.y - c.z) < 12 };
      // Snow settles in winter and thaws after it; nobody hears a cricket.
      put(87, 41); pass(4, 13, 'sunny'); const bare = air.snow.value; pass(60, 13, 'snow'); const white = air.snow.value; heard.crickets = 0; pass(6, 22, 'snow'); const quiet = heard.crickets; v.weather = undefined; pass(90, 13, 'sunny'); out.snow = [bare, +white.toFixed(2), +air.snow.value.toFixed(2), quiet];
      return out;
    });
    const b = r.blow; check(b.heat < b.sunny && b.sunny < b.cloudy && b.cloudy < b.rain && b.rain < b.squall, `it blows harder from heat to squall ${JSON.stringify(b)}`);
    check(r.wet > 0.7 && r.sound.squall > 0 && r.sound.rain > 0 && r.sound.sunny === 0, `rain wets the streets (${r.wet}) and is heard`);
    check(r.bow.join() === 'false,true,false', `a rainbow comes after the rain, not in it, and fades ${r.bow}`);
    check(r.mist[6.5] > r.mist[13] * 5 && r.mist[20] > r.mist[13] && r.mist[6.5] > r.mist[20], `mist lies over the low ground at dawn, thins by noon and comes back a little at dusk ${JSON.stringify(r.mist)}`);
    check(r.smoke.every(s => s.puffs > 20 && !s.low && s.high > 3 && s.high < 8) && r.noon === 0, `chimneys smoke upwards at breakfast on both sides of the city and not at noon ${JSON.stringify(r.smoke)}`);
    check(r.leaves[0] > 0 && r.leaves[1] > r.leaves[0] && r.leaves[2] === 0, `leaves fall in the park, more in a wind, and none on the beach ${r.leaves}`);
    check(r.flies[0] > 5 && !r.flies[1] && !r.flies[2] && r.crickets[0], `fireflies over the pond on a dry night only, with crickets ${r.flies}`);
    check(r.indoors.within && r.indoors.in < r.indoors.open * 0.5 && r.indoors.dry, `inside a shop the rain is muffled and the floor stays dry ${JSON.stringify(r.indoors)}`);
    check(r.snow[0] < 0.02 && r.snow[1] > 0.9 && r.snow[2] < 0.05 && r.snow[3] === 0, `snow settles and thaws ${r.snow}`);
    await page.close();
  }

  if (want('map')) {
    console.log('Map, friends and controls');
    const page = await open('&own=bakery,gym&friends&quiet&at=87,41,3.1', { viewport: { width: 960, height: 640 } });
    await page.evaluate(steer);
    // The sheet the maps are cut from is the city itself: every street, the river and the sea lie where they really are.
    const land = await page.evaluate(async () => {
      const v = __valley, { net } = v, sheet = v.map.sheet, g = sheet.getContext('2d'), bad = [], out = {}, { BOUNDS: B } = await import('/src/valley/plan.ts');
      const at = (x, z) => [...g.getImageData(Math.round((x - B.x0) * 3), Math.round((z - B.z0) * 3), 1, 1).data];
      for (const e of net.edges) if (!e.foot && !e.span) for (const q of [0.3, 0.5, 0.7]) { const f = net.frame(e, e.length * q, 0), c = at(f.x, f.z); if (!(c[0] > 235 && c[1] > 215)) bad.push(`${e.key} ${c}`); }
      out.bad = bad; const sea = at(69, 262), river = at(-42, 20); out.blue = [sea, river].every(c => c[2] > c[0] + 20);
      return out;
    });
    check(!land.bad.length && land.blue, `every street on the map lies where the street is, and water is water ${land.bad.slice(0, 5)}`);
    // Tapping: once shows what is there and the way, twice goes.
    await page.evaluate(() => { __valley.draw(0.02, 16); __valley.showMap(true); });
    await page.waitForFunction(() => document.elementFromPoint(innerWidth / 2, innerHeight / 2) === __valley.map.canvas, null, { polling: 50 }); // grown to the whole screen
    const cinema = await page.evaluate(() => { const v = __valley, l = v.shops.site('cinema').lot, r = v.map.canvas.getBoundingClientRect(), k = v.map.scale(); return [r.left + r.width / 2 + (l.x - v.map.x) * k, r.top + r.height / 2 + (l.z - v.map.z) * k]; });
    const card = () => page.evaluate(() => { const v = __valley, c = v.map.choice; return { open: v.map.open, name: c?.name, far: c?.far, s: c?.seconds, text: document.querySelector('.vl-card:not([hidden])')?.innerText ?? '', goal: v.guide.goal && { ...v.guide.goal } }; });
    await page.mouse.click(...cinema); const once = await card(); await page.mouse.click(...cinema); const twice = await card();
    const door = await page.evaluate(() => { const v = __valley, f = v.shops.site('cinema').doorFront(); return Math.hypot(v.guide.goal.x - f.x, v.guide.goal.z - f.z); });
    check(once.open && once.name === 'Starlight Cinema' && /Guide me there/.test(once.text) && !once.goal && !twice.open && twice.goal?.name === once.name && door < 0.5, `one tap shows the shop and the way there, a second sets off for its door (${once.name}, ${once.text.replace(/\n/g, ' | ')})`);
    const lists = await page.evaluate(() => {
      const v = __valley, out = { lost: [] }; v.showMap(true);
      for (const list of ['places', 'shops', 'friends']) {
        v.map.fill(list); const rows = [...v.map.root.querySelectorAll('[data-place]')]; out[list] = rows.length;
        for (const b of rows) { b.click(); const c = v.map.choice; if (!c?.line || !c.far && c.far !== 0 || !c.seconds || c.far > 1200) out.lost.push(`${b.dataset.place} ${c?.far}`); }
      }
      v.map.fill('places'); v.map.root.querySelector('[data-place]').click(); const foot = v.map.choice.seconds; v.player.bikeSelected = true; v.map.root.querySelector('[data-place]').click(); out.times = [foot, v.map.choice.seconds].map(Math.round); v.player.bikeSelected = false;
      v.map.root.querySelector('.vl-halt').click(); out.halted = !v.guide.goal && document.querySelector('.vl-guide').hidden; v.showMap(false); return out;
    });
    check(lists.places >= 8 && lists.shops === 22 && lists.friends === 3 && !lists.lost.length && lists.halted, `${lists.places} places, ${lists.shops} shops with the home and ${lists.friends} friends can be chosen, each with a way and a time ${lists.lost}`);
    check(lists.times[1] < lists.times[0] * 0.7, `the bicycle is quicker than walking: ${lists.times[1]} s against ${lists.times[0]} s`);
    // Up on the small map is up on the screen, however the view is turned; and it costs next to nothing.
    const mini = await page.evaluate(async () => {
      const v = __valley, m = v.mini, g = m.g, out = { off: [], ms: 0 }, f = v.friends.list[0], p = v.player; put(87, 47); v.strollers.ways.length = 0;
      for (const q of v.friends.list) { q.actor.x = 400; q.actor.z = 400; }
      f.actor.x = p.x + 18; f.actor.z = p.z - 24; const all = v.markers(), me = all.filter(q => q.kind === 'player'), him = all.filter(q => q.id === f.id);
      m.reach = 62;
      for (const yaw of [0, 0.9, 2.2, -1.4, Math.PI]) {
        m.wait = 0; m.draw(0.001, p.x, p.z, yaw, false, () => [...me, ...him]);
        const n = m.canvas.width, d = g.getImageData(0, 0, n, n).data, c = parseInt(f.color.slice(1), 16), rgb = [c >> 16, c >> 8 & 255, c & 255]; let sx = 0, sy = 0, count = 0;
        for (let i = 0; i < n * n; i++) if (rgb.every((w, j) => Math.abs(d[i * 4 + j] - w) < 10)) { sx += i % n; sy += Math.floor(i / n); count++; }
        // Where the friend stands on the screen, seen by a camera at that angle.
        const right = 18 * Math.cos(yaw) + 24 * Math.sin(yaw), down = 18 * Math.sin(yaw) - 24 * Math.cos(yaw), k = n / 2 / 62;
        const miss = Math.hypot(sx / count - n / 2 - right * k, sy / count - n / 2 - down * k); if (!(miss < 5) || count < 20) out.off.push(`${yaw}: ${miss.toFixed(1)} px, ${count}`);
      }
      const n0 = m.drawn, t0 = performance.now(); for (let i = 0; i < 300; i++) m.draw(1 / 60, p.x, p.z, i / 50, false, () => v.markers(), v.guide.line); g.getImageData(0, 0, 1, 1); out.ms = (performance.now() - t0) / 300; out.times = m.drawn - n0;
      m.toggle(false); out.hid = getComputedStyle(m.root).display === 'none' && localStorage.getItem('empire-valley-minimap') === 'off'; const n1 = m.drawn; m.draw(1, p.x, p.z, 0, false, () => []); out.idle = m.drawn === n1; m.toggle(true);
      m.root.click(); out.opens = v.map.open; v.showMap(false); return out;
    });
    check(!mini.off.length && mini.opens, `up on the small map is up on the screen from every side, and a tap opens the large one ${mini.off}`);
    check(mini.hid && mini.idle && mini.times < 90 && mini.ms < 3, `it can be put away, and redraws ${mini.times} times in 300 frames, ${mini.ms.toFixed(2)} ms a frame`);
    const pals = await page.evaluate(() => {
      const v = __valley, p = v.player, out = {}, [a, b] = v.friends.list; put(87, 47); v.guide.clear(); sim(0.5);
      const seat = (f, dx, dz) => { f.actor.x = p.x + dx; f.actor.z = p.z + dz; f.actor.y = v.terrain.ground(f.actor.x, f.actor.z); };
      const Y = v.stage.yaw, ahead = d => [-Math.sin(Y) * d, -Math.cos(Y) * d], side = d => [Math.cos(Y) * d, -Math.sin(Y) * d], look = () => { for (let i = 0; i < 4; i++) v.draw(1 / 30, 33); };
      const box = f => { const r = f.tag.getBoundingClientRect(); return { off: f.tag.classList.contains('off'), x: r.left + r.width / 2, y: r.top + r.height / 2, in: r.left > 0 && r.right < innerWidth && r.top > 0 && r.bottom < innerHeight, text: f.tag.innerText.replace(/\n/g, ' ') }; };
      seat(a, ...ahead(9)); seat(b, ...side(70)); look(); out.a = box(a); out.right = box(b); seat(b, ...side(-70)); look(); out.left = box(b); seat(b, ...ahead(-60)); look(); out.behind = box(b); out.w = innerWidth;
      // Following somebody who walks on: the way is worked out anew and the greeting comes where they are now.
      b.tag.click(); out.goal = v.guide.goal?.name; look(); const first = [...v.guide.line.slice(-3)]; seat(b, 40, 55); for (let i = 0; i < 12; i++) v.draw(0.1, 33); const l = v.guide.line, r = v.net.nearest(b.actor.x, b.actor.z, false); out.moved = Math.hypot(l[l.length - 3] - first[0], l[l.length - 1] - first[2]);
      Object.getPrototypeOf(v).persist.call(v); out.kept = v.save.goal; put(b.actor.x + 2, b.actor.z + 1); look(); out.met = document.querySelector('.vl-toast').textContent; out.done = !v.guide.goal;
      out.pin = v.markers().filter(m => m.kind === 'friend').length; v.friends.remove(b.id); out.left2 = v.friends.list.length + document.querySelectorAll('.vl-friend').length; return out;
    });
    check(!pals.a.off && pals.a.text === 'Robin' && pals.right.off && pals.right.x > pals.w * 0.6 && pals.left.x < pals.w * 0.4 && pals.behind.off && [pals.right, pals.left, pals.behind].every(q => q.in), `a friend in view has their name over them, one out of view a pointer on the right side of the screen (${pals.right.text})`);
    check(pals.goal === 'Sky' && pals.moved > 10 && !pals.kept && /found Sky/.test(pals.met) && pals.done && pals.pin === 3 && pals.left2 === 4, `the way to a friend keeps up with them and ends beside them (${pals.met})`);
    // The car and the bicycle have controls of their own. The overhead view never turns by itself; the one behind follows, and a drag looks round.
    const wheel = await page.evaluate(() => {
      const v = __valley, p = v.player, out = {}, old = v.input.update; v.guide.clear(); delete v.input.update;
      const shown = s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }, bits = () => [shown('.vl-pad'), shown('.vl-brake'), document.querySelector('.vl-horn').innerText.trim(), shown('.vl-speed')].join();
      const draw = n => { for (let i = 0; i < n; i++) v.draw(1 / 30, 33); }; sim(0.2); draw(8); out.foot = bits();
      const e = v.net.edge('corniche-m'), f = v.net.frame(e, 8, e.spec.lane); put(f.x, f.z); v.car.put(f.x, f.z, Math.atan2(f.tx, f.tz)); v.car.seat(p); v.car.driving = true;
      const key = (type, k) => window.dispatchEvent(new KeyboardEvent(type, { key: k, bubbles: true }));
      v.stage.setView('chase'); v.stage.behind = true; key('keydown', 'w'); sim(2.4); draw(8); out.car = bits(); out.fast = v.car.speed; out.read = document.querySelector('.vl-speed').textContent;
      key('keydown', 'n'); key('keyup', 'n'); out.horn = v.honked === v.time;
      const b = document.querySelector('.vl-brake'), touch = type => { const q = new PointerEvent(type, { pointerId: 1, bubbles: true }); b.setPointerCapture = () => {}; b.dispatchEvent(q); };
      touch('pointerdown'); const x = v.car.x, z = v.car.z; let t = 0; while (Math.abs(v.car.speed) > 0.1 && t < 6) { v.advance(1 / 30); t += 1 / 30; } out.stop = [+t.toFixed(1), +Math.hypot(v.car.x - x, v.car.z - z).toFixed(1)]; sim(1); out.held = Math.abs(v.car.speed) < 0.15; touch('pointerup'); key('keyup', 'w');
      // Round a corner: the overhead camera keeps its bearing, the one behind turns with the car.
      const round = view => { v.stage.setView(view === 'over' ? 'straight' : 'chase'); v.stage.behind = view === 'behind'; for (let i = 0; i < 10; i++) v.draw(1 / 30, 33); const y0 = v.stage.yaw, r0 = v.car.rot; for (let i = 0; i < 45; i++) { v.car.put(v.car.x, v.car.z, r0 + i / 45 * 1.2); v.car.seat(p); v.draw(1 / 30, 33); } draw(20); const d = v.stage.yaw - y0; return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))); };
      out.over = round('over'); out.behind = round('behind'); const y0 = v.stage.yaw; v.stage.orbit(80, 0); out.look = Math.abs(v.stage.yaw - y0);
      v.useVehicle(); sim(0.5); put(87, 47); p.bikeSelected = true; sim(0.4); draw(8); out.bike = bits(); out.bell = v.horn(); p.bikeSelected = false; sim(0.3); out.quiet = v.horn(); v.input.update = old; return out;
    });
    check(wheel.foot === 'false,false,,false' || /^false,false/.test(wheel.foot) && wheel.foot.endsWith('false'), `on foot there are no driving buttons (${wheel.foot})`);
    check(wheel.car === 'true,true,Horn,true' && wheel.fast > 5 && /km\/h/.test(wheel.read) && wheel.horn && wheel.bike === 'true,true,Bell,true' && wheel.bell && !wheel.quiet, `the car has a brake, horn and speed control (${wheel.read}), the bicycle a brake, bell and speed control ${wheel.car} ${wheel.bike} ${wheel.fast.toFixed(1)}`);
    check(wheel.stop[0] < 2.5 && wheel.stop[1] < 9 && wheel.held, `holding Brake stops the car in ${wheel.stop[1]} m and ${wheel.stop[0]} s, and holds it with the throttle down`);
    check(wheel.over < 0.001 && wheel.behind > 0.6 && wheel.look > 0.3, `the overhead view keeps its bearing round a corner, the one behind follows (${wheel.over.toFixed(4)}, ${wheel.behind.toFixed(2)}) and a drag turns it (${wheel.look.toFixed(2)})`);
    await page.close();
  }

  if (want('screen')) {
    console.log('Screen');
    const phone = { hasTouch: true, isMobile: true };
    for (const [name, look] of [['phone upright', { viewport: { width: 390, height: 844 }, ...phone }], ['small phone', { viewport: { width: 360, height: 640 }, ...phone }], ['phone on its side', { viewport: { width: 844, height: 390 }, ...phone }], ['tablet', { viewport: { width: 820, height: 1180 }, ...phone }], ['desktop', { viewport: { width: 1280, height: 720 } }]]) {
      const page = await open('&own=bakery,gym&friends&quiet&at=87,47,3.1', look); await page.evaluate(steer);
      const r = await page.evaluate(async () => {
        const v = __valley, out = { hit: [], small: [], out: [] }, W = innerWidth, H = innerHeight;
        const parts = ['.vl-place', '.vl-mini', '.vl-guide', '.goal.intro', '.vl-corner', '.vl-stick', '.vl-bike', '.vl-car', '.vl-horn', '.vl-brake', '.vl-helm', '.vl-stop', '.vl-gas', '.vl-speed', '.money'];
        const boxes = state => {
          const all = [...parts.flatMap(s => [...document.querySelectorAll(s)].map(e => [s, e])), ...v.friends.list.filter(f => f.tag.classList.contains('off')).map(f => [f.name, f.tag])].filter(([, e]) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map(([s, e]) => [s, e.getBoundingClientRect()]);
          for (const [s, a] of all) if (a.left < -1 || a.top < -1 || a.right > W + 1 || a.bottom > H + 1) out.out.push(`${state}: ${s}`);
          for (let i = 0; i < all.length; i++) for (let j = 0; j < i; j++) { const [s, a] = all[i], [t, b] = all[j], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 2 && h > 2) out.hit.push(`${state}: ${s} on ${t} (${w.toFixed(0)} by ${h.toFixed(0)})`); }
          for (const s of ['.vl-bike', '.vl-car', '.vl-horn', '.vl-brake', '.vl-corner button', '.vl-guide button']) for (const e of document.querySelectorAll(s)) { const q = e.getBoundingClientRect(); if (q.width && Math.min(q.width, q.height) < 36) out.small.push(`${state}: ${s} ${q.width.toFixed(0)}x${q.height.toFixed(0)}`); }
          return all.length;
        };
        const look = async () => { sim(0.2); for (let i = 0; i < 3; i++) v.draw(1 / 30, 33); await new Promise(q => setTimeout(q, 60)); };
        await look(); out.count = boxes('walking'); v.guide.to(-73, 75, 'Golden Crumb'); await look(); boxes('with directions');
        v.player.bikeSelected = true; await look(); boxes('cycling'); v.player.bikeSelected = false;
        const e = v.net.edge('market-d'), f = v.net.frame(e, 12, e.spec.lane); put(f.x, f.z); v.car.put(f.x, f.z, Math.atan2(f.tx, f.tz)); v.car.seat(v.player); v.car.driving = true; await look(); boxes('driving'); v.guide.clear(); await look(); boxes('driving about');
        // The open map: the card leaves the sheet in view and every button can be hit.
        v.showMap(true); v.map.pick(87, 41, 5); const q = s => v.map.root.querySelector(s).getBoundingClientRect(), c = q('canvas'), k = q('.vl-card'), go = q('.vl-go'), z = q('.vl-zoom');
        out.map = { share: +(c.width * c.height / W / H).toFixed(2), card: k.top >= c.top && k.bottom <= H + 1 && k.right <= W + 1 && k.left >= -1, go: go.height >= 44, clash: Math.min(k.right, z.right) - Math.max(k.left, z.left) > 2 && Math.min(k.bottom, z.bottom) - Math.max(k.top, z.top) > 2, tabs: q('.vl-tabs').height > 0 };
        return out;
      });
      check(r.count >= 5 && !r.hit.length && !r.out.length && !r.small.length, `${name}: nothing on the screen covers anything else, on foot, cycling or driving ${[...r.hit, ...r.out, ...r.small].slice(0, 6).join('; ')}`);
      check(r.map.share > 0.4 && r.map.card && r.map.go && !r.map.clash && r.map.tabs, `${name}: the map fills ${Math.round(r.map.share * 100)} % and its card is whole ${JSON.stringify(r.map)}`);
      await page.close();
    }
  }

  if (want('save')) {
    console.log('Saves');
    const page = await newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(new URL('?world=street', url).href, { timeout: 120000 }); await page.waitForFunction(() => document.querySelector('.boot-play')?.textContent === 'Play', null, { timeout: 120000 });
    const before = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
    check(!(await page.evaluate(() => !!window.__valley)), 'Maple Street still opens, at its own address');
    await page.goto(new URL('?world=valley&quiet&quickdoors&at=-108,36', url).href, { timeout: 120000 }); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
    const map = await page.evaluate(() => { const v = __valley, key = key => { window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); return v.map.open; }; return [key('m'), key('m'), key('m'), key('Escape'), v.input.enabled].join(); });
    check(map === 'true,false,true,false,true', `M opens and closes the city map, and so does Escape ${map}`);
    const at = await page.evaluate(() => { const v = __valley; v.stop(); v.player.bikeSelected = true; v.guide.to(8, 108, 'Quay Corner'); v.persist(); return [v.player.x, v.player.z]; });
    await page.goto(new URL('?world=valley&quiet&quickdoors', url).href, { timeout: 120000 }); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
    const back = await page.evaluate(() => { const v = __valley; return { x: v.player.x, z: v.player.z, bike: v.player.bikeSelected, goal: v.guide.goal?.name }; });
    check(Math.hypot(back.x - at[0], back.z - at[1]) < 0.5 && back.bike && back.goal === 'Quay Corner', `place, bicycle and destination come back ${JSON.stringify(back)}`);
    // The city keeps its own two entries, and both games share the device's choices of view and sound. Everything the original game had stored must be exactly as it was.
    const all = await page.evaluate(() => Object.entries(localStorage).sort()), own = ['empire-valley-shops', 'empire-valley-test', 'empire-street-prefs'];
    const after = JSON.stringify(all.filter(([k]) => !own.includes(k)));
    check(after === before, `the original game's storage is untouched ${after === before ? '' : JSON.stringify({ before: JSON.parse(before).map(([k, v]) => [k, v.length]), after: all.map(([k, v]) => [k, v.length]) })}`);
    await page.close();
  }
  if (want('spawn')) {
    console.log('Coming back to a safe place');
    const page = await open('&quiet'); await page.evaluate(steer);
    // Every 9 m across the whole map: rivers, sea, roads, walls, roofs, cliffs and beyond the edge.
    const r = await page.evaluate(() => {
      const v = __valley, p = v.player, bad = [], far = []; let n = 0, moved = 0;
      for (let x = -330; x <= 330; x += 9) for (let z = -330; z <= 330; z += 9) {
        Object.assign(p, { x, z, vx: 0, vz: 0, sitting: false }); v.safeSpot(); n++; const at = [p.x, p.z], d = Math.hypot(at[0] - x, at[1] - z); if (d > 0.1) moved++;
        const road = v.net.query(...at, true), wet = v.terrain.depth(...at);
        if (wet > 0.45 || road && road.kerb < 0 || !Number.isFinite(p.y)) bad.push(['stands', x, z, ...at]);
        // Somebody who can take two steps in one direction or another is not shut in.
        let free = 0; for (let k = 0; k < 8 && free < 1.5; k++) { const a = k * Math.PI / 4; p.x = at[0]; p.z = at[1]; for (let i = 0; i < 16; i++) { const q = { x: p.x + Math.sin(a) * 0.15, z: p.z + Math.cos(a) * 0.15 }; v.touching(q); if (!v.terrain.canStep(p.x, p.z, q.x, q.z)) break; p.x = q.x; p.z = q.z; } free = Math.max(free, Math.hypot(p.x - at[0], p.z - at[1])); }
        if (free < 1.2) bad.push(['shut in', x, z, +at[0].toFixed(1), +at[1].toFixed(1), +free.toFixed(1)]);
      }
      return { n, moved, bad: bad.slice(0, 12), count: bad.length };
    });
    check(!r.count, `${r.n} places all over the map are safe to come back to, ${r.moved} of them moved to the nearest clear ground ${JSON.stringify(r.bad)}`);
    await page.close();
    // The real thing: notes with a bad place, or no sense at all, in a browser that opens the city.
    const p2 = await newPage(); p2.on('pageerror', e => errors.push(e.message)); const u = new URL('?world=valley&quiet&quickdoors', url).href;
    await p2.goto(u, { timeout: 120000 }); await p2.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
    const load = async (note, reach) => {
      await p2.evaluate(note => { const v = __valley; v.stop(); v.persist = () => {}; v.shops.persist = () => {}; const old = JSON.parse(localStorage.getItem('empire-valley-test') ?? '{}'); localStorage.setItem('empire-valley-test', typeof note === 'string' ? note : JSON.stringify({ ...old, v: 1, ...note })); }, note);
      await p2.goto(u, { timeout: 120000 }); await p2.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
      const got = await p2.evaluate(() => { const v = __valley, p = v.player, c = v.car, r = v.net.query(p.x, p.z, true); return { x: +p.x.toFixed(1), z: +p.z.toFixed(1), wet: v.terrain.depth(p.x, p.z) > 0.45, road: !!r && r.kerb < 0, car: v.car.fits(c.x, c.z, c.rot, []), finite: [p.x, p.y, p.z, c.x, c.z].every(Number.isFinite) }; });
      const near = !reach || Math.hypot(got.x - reach[0], got.z - reach[1]) < reach[2];
      check(!got.wet && !got.road && got.car && got.finite && near, `${typeof note === 'string' ? 'a torn note' : JSON.stringify(note)} opens at ${got.x}, ${got.z} ${JSON.stringify(got)}`);
    };
    await load({ x: -42, z: 20 }, [-42, 20, 40]); await load({ x: 75, z: 56, car: { x: 87, z: 41, rot: 1 } }, [75, 56, 12]); await load({ x: 9999, z: -9999, car: { x: 9999, z: 0, rot: 0 } }); await load('{"v":1,"x":nu');
    await p2.close();
  }
  check(!errors.length, `no errors ${[...new Set(errors)].slice(0, 4)}`);
} finally { await Promise.all([...browsers].map(b => b.close())); }
assert.equal(problems.length, 0, `${problems.length} checks failed`);
console.log('The valley passes');
