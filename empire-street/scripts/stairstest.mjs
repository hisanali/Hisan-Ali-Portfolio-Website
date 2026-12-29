// The way up in every shop: from the door to the stairs, up, round to the next flight, up to the roof
// and all the way down again, walked with the stick, with room to spare the whole way.
// node scripts/stairstest.mjs [shop ids, or a part such as 1/3]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const pick = process.argv[2] ?? '', base = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
/** Half the width that has to be clear along the whole of the way; the player is 0.38 across the shoulders. */
const CLEAR = 0.55;
let bad = 0;
try {
  const page = await browser.newPage({ viewport: { width: 160, height: 90 } });
  page.on('pageerror', e => { bad++; console.log(e.message); });
  await page.goto(new URL('?world=valley&fresh&day&quiet&own=all&floors=2&quickdoors&weather=sunny&view=behind', base).href, { timeout: 120000 });
  await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 120000 });
  let ids = await page.evaluate(() => { __valley.stop(); return __valley.shops.sites.map(s => s.def.id); });
  if (pick.includes('/')) { const [k, n] = pick.split('/').map(Number); ids = ids.filter((_, i) => i % n === k - 1); } else if (pick) ids = pick.split(',');
  for (const id of ids) {
    const r = await page.evaluate(id => {
      const v = window.__valley, s = v.shops.sites.find(q => q.def.id === id), l = s.lot, p = v.player, X = s.def.lotX, W = s.width, D = s.depth, [d0, d1] = s.def.shell.door, mid = X + (d0 + d1) / 2;
      v.persist = () => {}; v.shops.held.clock = 0.5;
      const o = l.place.toWorld({ x: 0, z: 0 }); let go = null;
      v.input.update = () => { v.input.x = v.input.y = 0; if (!go) return; const Y = v.stage.yaw, [x, z] = go; v.input.x = x * Math.cos(Y) - z * Math.sin(Y); v.input.y = -x * Math.sin(Y) - z * Math.cos(Y); };
      const step = n => { for (let i = 0; i < n; i++) v.advance(1 / 30); };
      const put = (x, z) => { const w = l.place.toWorld({ x, z }); Object.assign(p, { x: w.x, z: w.z, vx: 0, vz: 0 }); v.lastGood.x = w.x; v.lastGood.z = w.z; v.stage.yaw = v.stage.bearing = l.place.turn; go = null; step(12); };
      put(mid, 2.4); v.draw(1 / 30, 33);
      for (let i = 0; i < 60 && !v.shops.floors.get(s)?.tower; i++) step(2);
      const f = v.shops.floors.get(s), b = f.tower; b.fill();
      const own = { x0: b.footprint.x0, x1: X + W, z0: -b.landing, z1: -b.foot }, x = b.x(0), G = 0.1, nx = Math.ceil((W + 2) / G), nz = Math.ceil((D + 4) / G);
      // The widest way between two points, found by always going on from the roomiest place reached so far.
      const way = (boxes, from, to) => {
        const gap = (px, pz) => { let m = 1.5; for (const q of boxes) m = Math.min(m, Math.hypot(Math.max(q.x0 - px, 0, px - q.x1), Math.max(q.z0 - pz, 0, pz - q.z1))); return m; };
        const pos = n => [X - 1 + (n % nx + 0.5) * G, -D - 1 + (Math.floor(n / nx) + 0.5) * G], cell = ([px, pz]) => Math.floor((px - X + 1) / G) + nx * Math.floor((pz + D + 1) / G);
        const cl = Array.from({ length: nx * nz }, (_, n) => gap(...pos(n))), a = cell(from), z = cell(to), solve = (least) => {
          const seen = new Int32Array(nx * nz).fill(-2); seen[a] = -1; const q = [a]; for (let i = 0; i < q.length; i++) { const n = q[i]; if (n === z) break; const c = n % nx; for (const m of [c ? n - 1 : -1, c < nx - 1 ? n + 1 : -1, n - nx, n + nx]) if (m >= 0 && m < nx * nz && seen[m] === -2 && (cl[m] >= least || m === z)) { seen[m] = n; q.push(m); } }
          if (seen[z] === -2) return null; const out = []; for (let n = z; n >= 0; n = seen[n]) out.push(pos(n)); return out.reverse();
        };
        let best = 0, path = null; for (let r = 0.1; r <= 1; r += 0.05) { const t = solve(r); if (!t) break; best = r; path = t; } return { best, path };
      };
      const out = { id, notes: [], clear: [] }, y = () => p.y - l.floor;
      const follow = (path, name) => {
        for (let i = 0, k = 0; i < path.length && k < 900; k++) { const q = l.place.toLocal(p); while (i < path.length && Math.hypot(path[i][0] - q.x, path[i][1] - q.z) < 0.32) i++; if (i >= path.length) break; const dx = path[i][0] - q.x, dz = path[i][1] - q.z, n = Math.hypot(dx, dz), a = l.place.toWorld({ x: dx / n, z: dz / n }); go = [a.x - o.x, a.z - o.z]; step(1); }
        go = null; const q = l.place.toLocal(p), e = path.at(-1), off = Math.hypot(e[0] - q.x, e[1] - q.z); if (off > 0.4) out.notes.push(`${name} (flight ${f.flight}, storey ${f.level}): stopped ${off.toFixed(1)} m short at ${(q.x - X).toFixed(1)}, ${q.z.toFixed(1)}`);
      };
      const climb = (dir, want, name) => { for (let k = 0; k < 160 && Math.abs(y() - want) > 0.02 || k < 12; k++) { const a = l.place.toWorld({ x: 0, z: dir }); go = [a.x - o.x, a.z - o.z]; step(1); if (k > 158) break; } for (let k = 0; k < 40 && f.flight >= 0; k++) step(1); go = null; step(3); if (Math.abs(y() - want) > 0.05) out.notes.push(`${name}: at height ${y().toFixed(2)}, not ${want.toFixed(2)}`); };
      const ground = [...s.obstacles.filter(q => !(Math.abs(q.x0 - own.x0) < 0.01 && Math.abs(q.z0 - own.z0) < 0.01)), own], low = -(b.foot - 0.62), top = -(b.landing + 0.62);
      // Doors are narrower than a clear lane, so it is measured from just inside.
      const legs = { 'to the stairs': way(ground, [mid, -1], [x, low]), 'round to the second flight': way(b.blocks[1], [x, top], [x, low]), 'out on to the roof': way(b.blocks[2], [x, top], [x - 1.4, -b.landing + 1.5]) };
      for (const [k, q] of Object.entries(legs)) out.clear.push([k, q.best]);
      // Not just a way round: the straight line from the door to the first step has to be empty.
      const lane = ground.slice(0, -1).filter(q => q.x1 > X + 0.01 && q.x0 < X + W - 0.01 && !(q.z1 > -0.001 && q.z0 > -0.36)); let straight = 1.5;
      for (let i = 0; i <= 100; i++) { const t = i / 100, px = mid + (x - mid) * t, pz = -0.8 + (low + 0.8) * t; for (const q of lane) straight = Math.min(straight, Math.hypot(Math.max(q.x0 - px, 0, px - q.x1), Math.max(q.z0 - pz, 0, pz - q.z1))); }
      if (straight < 0.5) out.notes.push(`something stands ${straight.toFixed(2)} m from the straight way to the stairs`); out.clear.push(['straight from the door', straight]);
      const inside = s.obstacles.filter(q => q.x1 > own.x0 + 0.05 && q.x0 < own.x1 - 0.05 && q.z1 > own.z0 + 0.05 && q.z0 < own.z1 - 0.05 && !(Math.abs(q.x0 - own.x0) < 0.01 && Math.abs(q.z0 - own.z0) < 0.01)); if (inside.length) out.notes.push(`${inside.length} things stand in the stairs`);
      const [a, c, d] = Object.values(legs); if (!a.path || !c.path || !d.path) { out.notes.push('no way through'); return out; }
      const H = [0, 0, 0];
      follow([[mid, -1], ...a.path], 'to the stairs'); climb(-1, 3.8, 'up');
      H[1] = y(); follow(c.path, 'round to the second flight'); climb(-1, 7.4, 'up to the roof'); H[2] = y(); follow(d.path, 'out on to the roof'); follow([...d.path].reverse(), 'back to the stairs'); climb(1, H[1], 'down from the roof'); follow([...c.path].reverse(), 'back round'); climb(1, 0, 'down'); follow([...a.path].reverse(), 'back to the door');
      out.heights = H.map(n => +n.toFixed(2)); return out;
    }, id);
    const tight = r.clear.filter(([k, w]) => w < (k[0] === 's' ? 0.5 : CLEAR - 0.01)); bad += tight.length + r.notes.length;
    console.log(`${tight.length + r.notes.length ? 'FAIL' : 'pass'} ${id}: clear to either side ${r.clear.map(([k, w]) => `${k} ${w.toFixed(2)}`).join(', ')}; heights ${r.heights}${r.notes.length ? ' | ' + r.notes.join(' | ') : ''}`);
  }
} finally { await browser.close(); }
assert.equal(bad, 0, `${bad} problems on the way up`);
