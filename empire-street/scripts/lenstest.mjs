// The view from behind, indoors and beside buildings: the camera never stands in a wall, a floor or a
// ceiling, always has the player in sight, walls never sink, and the picture never lurches.
// node scripts/lenstest.mjs [shop ids or home, comma separated]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const ids = (process.argv[2] ?? 'burger,gym,home').split(','), base = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0;
try {
  const page = await browser.newPage({ viewport: { width: 200, height: 100 } });
  page.on('pageerror', e => { bad++; console.log(e.message); });
  await page.goto(new URL('?world=valley&fresh&day&quiet&own=all&floors=2&home&quickdoors&weather=sunny&view=behind', base).href, { timeout: 120000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  for (const id of ids) {
    const r = await page.evaluate(id => {
      const v = window.__valley; v.stop(); v.persist = () => {}; v.shops.held.clock = 0.5;
      const home = id === 'home', site = v.shops.sites.find(s => s.def.id === id), l = home ? v.shops.home.plot : site.lot, p = v.player, cam = v.stage.camera;
      const o = l.place.toWorld({ x: 0, z: 0 }); let go = null;
      v.input.update = () => { v.input.x = v.input.y = 0; if (!go) return; const Y = v.stage.yaw, [x, z] = go; v.input.x = x * Math.cos(Y) - z * Math.sin(Y); v.input.y = -x * Math.sin(Y) - z * Math.cos(Y); };
      const out = { frames: 0, wall: [], jump: [], cut: 0, worst: 0, hidden: 0 }; let last, name = '';
      const check = () => {
        out.frames++;
        const q = l.place.toLocal(p), c = l.place.toLocal(cam.position), cy = cam.position.y - l.floor, py = p.y - l.floor, say = `${name} player ${[q.x, py, q.z].map(n => n.toFixed(1))} lens ${[c.x, cy, c.z].map(n => n.toFixed(2))}`;
        for (const h of v.shops.hollows(p.x, p.z, 8)) {
          const w = (b, g) => c.x > b.x0 - g && c.x < b.x1 + g && c.z > b.z0 - g && c.z < b.z1 + g, a = l.place.toLocal(cam.position);
          if (h.place !== l.place || cy > h.storeys.at(-1)[1] + 0.3) continue;
          // Between the inner and the outer face of a wall, away from any door.
          if (w(h.hull, 0) && !w(h.room, 0) && !h.doors.some(d => (d.along === 'x' ? a.x > d.a && a.x < d.b && Math.abs(a.z - d.face) < 0.6 : a.z > d.a && a.z < d.b && Math.abs(a.x - d.face) < 0.6))) out.wall.push(say);
          // In a flight of stairs.
          for (const f of h.stairs ?? []) if (w(f.box, 0)) { const k = ((f.along === 'x' ? c.x : c.z) - f.foot) / (f.landing - f.foot), top = h.storeys[f.storey + 1]?.[0] ?? h.storeys[f.storey][1], s = h.storeys[f.storey][0] + (top - h.storeys[f.storey][0]) * k; if (cy < s + 0.02 && cy > (f.solid ? h.storeys[f.storey][0] : s - 0.4)) out.wall.push('stairs ' + say); }
        }
        if (l.cutaway && Object.values(l.cutaway.low ?? {}).some(n => typeof n === 'number' && n < 2)) out.cut++;
        // Hardest is a quick spin with the back flat to a wall: from there to the open street in half a turn is 0.89 m a frame.
        // How far off and how high the lens is, from one frame to the next, while turning right round in two seconds.
        const rel = [Math.hypot(cam.position.x - p.x, cam.position.z - p.z), cam.position.y - p.y], d = last ? Math.hypot(...rel.map((n, i) => n - last[i])) : 0;
        if (d > out.worst) out.worst = d; if (d > 0.95) out.jump.push(d.toFixed(2) + ' ' + say);
        last = rel;
      };
      const step = (n, turn = 0) => { for (let i = 0; i < n; i++) { v.stage.yaw += turn; v.stage.bearing = v.stage.yaw; v.advance(1 / 30); v.draw(1 / 30, 33); check(); } };
      const put = (x, z, a = 0) => { const w = l.place.toWorld({ x, z }); Object.assign(p, { x: w.x, z: w.z, vx: 0, vz: 0 }); v.lastGood.x = w.x; v.lastGood.z = w.z; v.stage.yaw = v.stage.bearing = a + l.place.turn; go = null; for (let i = 0; i < 20; i++) { v.advance(1 / 30); v.draw(1 / 30, 33); } last = undefined; };
      const walk = (x, z, most = 130, turn = 0) => { for (let i = 0; i < most; i++) { const q = l.place.toLocal(p), dx = x - q.x, dz = z - q.z, n = Math.hypot(dx, dz); if (n < 0.25) break; const a = l.place.toWorld({ x: dx / n, z: dz / n }); go = [a.x - o.x, a.z - o.z]; step(1, turn); } go = null; };
      if (home) {
        name = 'in'; put(-20, 1.5); walk(-20, -6); name = 'round'; step(60, Math.PI / 30);
        name = 'great room'; put(-20.6, -13.6, Math.PI); walk(-20.6, -18.2); step(60, Math.PI / 30); name = 'terrace'; walk(-21.75, -18.4); walk(-21.75, -21.4); step(60, Math.PI / 30); name = 'back in'; walk(-21.75, -18.2);
        name = 'up'; put(-26.1, -5.2, Math.PI); walk(-26.1, -12.1); name = 'top'; step(60, Math.PI / 30); name = 'gallery'; walk(-24.7, -12.1); walk(-20.6, -11.9); walk(-18.7, -11); name = 'bedroom'; walk(-18.7, -13.6); step(60, Math.PI / 30); name = 'out'; walk(-18.7, -10.6);
        name = 'bathroom'; walk(-18.2, -8.9); walk(-15.4, -8.9); step(60, Math.PI / 30);
        name = 'down'; put(-26.1, -12.1, 0); walk(-26.1, -5.2); name = 'down, looking back'; put(-26.1, -12.1, Math.PI); walk(-26.1, -5.2);
      } else {
        const X = site.def.lotX, m = X + (site.def.shell.door[0] + site.def.shell.door[1]) / 2, f = v.shops.floors.get(site)?.stairs(2) ?? [];
        name = 'in'; put(m, 3); walk(m, -2.5); name = 'round'; step(60, Math.PI / 30); name = 'out'; walk(m, 2.6);
        name = 'corner'; put(X + 0.8, -1.2); step(60, Math.PI / 30); name = 'outside'; put(X - 0.8, -3, Math.PI / 2); step(60, Math.PI / 30);
        if (v.shops.floors.get(site)?.stairs(2).length || f.length) {
          const t = v.shops.floors.get(site).stairs(2)[0], x = (t.box.x0 + t.box.x1) / 2;
          name = 'up'; put(x, t.foot + 1); walk(x, t.landing - 0.7); name = 'top'; step(60, Math.PI / 30);
          name = 'down'; put(x, t.landing - 0.7, Math.PI); walk(x, t.foot + 1.2); name = 'down, looking back'; put(x, t.landing - 0.7, 0); walk(x, t.foot + 1.2);
        }
      }
      return out;
    }, id);
    const some = a => a.length ? `${a.length}\n    ${a.filter((_, i) => i % Math.ceil(a.length / 6) === 0).join('\n    ')}` : '0';
    console.log(`${id}: ${r.frames} frames, longest step ${r.worst.toFixed(2)} m\n  in a wall or the stairs: ${some(r.wall)}\n  jumps: ${some(r.jump)}\n  walls cut: ${r.cut}`);
    if (r.wall.length || r.jump.length || r.cut) bad++;
  }
} finally { await browser.close(); }
assert.equal(bad, 0, 'The view from behind has faults');
console.log('The camera keeps to the rooms.');
