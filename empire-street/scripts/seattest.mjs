// People sit on their seats, not in them: under everybody who sits down there is a seat at the height they sit at,
// and nothing solid rises through them. Outdoors, in every shop and upstairs, and at home.
// node scripts/seattest.mjs [out | shops 1/2 | home]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const what = process.argv[2] ?? 'all', part = process.argv[3] ?? '1/1', base = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0, seen = 0;
const say = list => { for (const r of list) { seen++; if (r.ok) continue; bad++; console.log(`FAIL ${r.name}: sits at ${r.seat.toFixed(2)}, surfaces ${r.hits.join(' ') || 'none'}`); } };
try {
  const page = await browser.newPage({ viewport: { width: 160, height: 90 } });
  page.on('pageerror', e => { bad++; console.log(e.message); });
  await page.goto(new URL('?world=valley&fresh&day&quiet&own=all&floors=2&home&quickdoors&weather=sunny', base).href, { timeout: 120000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  await page.evaluate(async () => {
    const v = window.__valley; v.stop(); v.persist = () => {}; v.input.update = () => { v.input.x = v.input.y = 0; };
    const T = await import(performance.getEntriesByType('resource').map(e => e.name).find(n => /deps\/three\.js/.test(n)));
    const ray = new T.Raycaster(); ray.camera = v.stage.camera; const down = new T.Vector3(0, -1, 0);
    /** What lies under the hips of somebody sitting there, from the shoulders down, as heights above their feet. */
    window.under = (name, x, y, z, ry, seat, root = v.stage.scene) => {
      root.updateMatrixWorld(); root.traverse(o => { if (o.isInstancedMesh) o.boundingSphere = null; }); const shown = o => !o || (o.visible && shown(o.parent)), hits = [], people = new Set(v.chars.meshes.values());
      // The hips and a little either side, so that a ray cannot slip between two slats.
      for (const f of [-0.05, 0, 0.03, 0.07, 0.11]) { ray.set(new T.Vector3(x + Math.sin(ry) * f, y + 1.1, z + Math.cos(ry) * f), down); ray.far = 1.3; for (const h of ray.intersectObject(root, true)) if (h.face && !h.object.isSprite && !people.has(h.object) && shown(h.object)) hits.push(+(h.point.y - y).toFixed(2)); }
      hits.sort((a, b) => b - a);
      return { name, seat, hits: [...new Set(hits)].slice(0, 6), ok: hits.some(h => Math.abs(h - seat) <= 0.05) && !hits.some(h => h > seat + 0.07 && h < seat + 0.45) };
    };
    window.to = (x, z, n = 12) => { Object.assign(v.player, { x, z, vx: 0, vz: 0 }); v.lastGood.x = x; v.lastGood.z = z; for (let i = 0; i < n; i++) v.advance(1 / 30); v.draw(1 / 30, 33); };
  });
  if (what === 'all' || what === 'out') {
    const r = await page.evaluate(() => {
      const v = window.__valley, all = [...v.seats.cells.values()].flat();
      // Rugs, grass and swings are not at a height of their own.
      const look = s => under(`${s.label} (${s.x.toFixed(1)}, ${s.z.toFixed(1)})`, s.x, s.y, s.z, s.ry, s.seat);
      // Some places are only put together once somebody is near.
      return all.filter(s => s.seat && !s.recline).map(s => { const r = look(s); if (r.ok) return r; to(s.outX, s.outZ, 3); return look(s); });
    });
    say(r);
  }
  if (what === 'all' || what === 'shops') {
    const [k, n] = part.split('/').map(Number), ids = (await page.evaluate(() => __valley.shops.sites.map(s => s.def.id))).filter((_, i) => i % n === k - 1);
    for (const id of ids) say(await page.evaluate(id => {
      const v = window.__valley, s = v.shops.sites.find(q => q.def.id === id), l = s.lot, [d0, d1] = s.def.shell.door, d = l.place.toWorld({ x: s.def.lotX + (d0 + d1) / 2, z: 2.2 }), out = [];
      to(d.x, d.z); for (let i = 0; i < 60 && !v.shops.floors.get(s)?.tower; i++) for (let j = 0; j < 2; j++) v.advance(1 / 30);
      const tower = v.shops.floors.get(s).tower; tower.fill(); tower.balcony.visible = tower.roof.visible = true; l.onRoof(true);
      tower.seats.forEach((list, i) => list.forEach((q, j) => { const w = l.place.toWorld(q); out.push(under(`${id} floor ${i} seat ${j}`, w.x, l.floor + [0, 3.8, 7.415][i], w.z, q.rot + l.place.turn, q.high)); }));
      // Both chairs at every table downstairs and out on the pavement, taken or not.
      for (const t of s.def.stations) if (t.type === 'table' && (!t.model || t.model === 'patio')) for (const k of [-1, 1]) { const w = l.place.toWorld({ x: s.def.lotX + t.x + k * 1.02, z: t.z }); out.push(under(`${id} ${t.id} chair ${k}`, w.x, l.floor, w.z, -k * Math.PI / 2 + l.place.turn, 0.362)); }
      // Everybody already sitting downstairs.
      for (let i = 0; i < 1500 && s.customers.filter(c => c.sitting).length < 2; i++) v.advance(1 / 30);
      for (const c of s.customers) if (c.sitting) { const w = l.place.toWorld(c); out.push(under(`${id} customer`, w.x, l.floor + c.y, w.z, c.rot + l.place.turn, c.seatHigh)); }
      return out;
    }, id));
  }
  if (what === 'all' || what === 'home') say(await page.evaluate(async () => {
    const v = window.__valley, house = v.shops.home, { HOUSE_SEATS } = await import('/src/config/rest.ts'), { lodgeSofa, lodgeDinner } = await import('/src/config/home-city.ts'), { place, floor } = house.plot, g = house.gate;
    to(g.x, g.z, 20); const c = place.toWorld({ x: -20, z: -4 }); to(c.x, c.z, 20);
    return [...lodgeSofa, ...lodgeDinner].map(q => { const w = place.toWorld(q); return under(`home ${q.id}`, w.x, floor + 0.05, w.z, q.rot + place.turn, HOUSE_SEATS[q.kind]); });
  }));
} finally { await browser.close(); }
console.log(`${seen} seats, ${bad} wrong`);
assert.equal(bad, 0);
