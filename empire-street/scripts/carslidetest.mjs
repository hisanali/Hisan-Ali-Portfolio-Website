// Real cars do not slide: follow the back wheels of every vehicle in town, then stand in front of one.
// ES_URL=http://localhost:5176/ node scripts/carslidetest.mjs [town|stand] [seconds] [x,z]
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [, , part = 'town', secs = '90', at = '0,0'] = process.argv;
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 480, height: 300 } }); const errors = []; p.on('pageerror', e => errors.push(e.message));
await p.goto(`${process.env.ES_URL || 'http://localhost:5176/'}?world=valley&fresh&day&weather=sunny&at=${at}`);
await p.waitForFunction(() => window.__valley?.frames?.count > 1, null, { timeout: 90000 });
const r = await p.evaluate(({ part, secs, shoot }) => {
  const v = window.__valley, T = v.traffic, P = v.player, was = new Map(), bad = [], out = { frames: 0, metres: 0, slid: 0, still: 0, worst: 0, turned: 0, story: [], shots: [] }; v.stop();
  const R = v.stage.render, t0 = performance.now(); v.stage.render = () => {};
  let mine, spot, shots = 0, clearAt = 0, waited = 0;
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  for (let f = 0; f < secs * 60 && performance.now() - t0 < 60000; f++) {
    out.frames++;
    if (spot) { P.x = spot.x; P.z = spot.z; P.vx = P.vz = 0; }
    v.advance(1 / 60);
    for (const c of T.cars) {
      const w = c.length * .62, x = c.x - Math.sin(c.rot) * w, z = c.z - Math.cos(c.rot) * w, o = was.get(c.id); was.set(c.id, { x, z, rot: c.rot });
      if (!o || f < 60) continue; const dx = x - o.x, dz = z - o.z, far = Math.hypot(dx, dz); if (far > 1.5) continue;
      const m = (c.rot + o.rot) / 2 + (Math.abs(c.rot - o.rot) > 3 ? Math.PI : 0), side = Math.abs(dx * Math.cos(m) - dz * Math.sin(m)); out.metres += far; out.slid += side; if (c.v < .1 && !c.rev) out.still += side;
      const turn = Math.abs(wrap(c.rot - o.rot)); if (far < .001 && turn > .001) out.turned += turn;
      if (side > .008 && side > far * .25) { out.worst = Math.max(out.worst, side * 60); if (bad.length < 400) bad.push(`${c.kind}${c.id} ${(side * 60).toFixed(2)} m/s across at v ${c.v.toFixed(2)} shift ${c.shift.toFixed(2)} aim ${c.aim.toFixed(2)} ${c.turn ? 'turn ' : ''}${c.squeeze ? 'squeeze ' : ''}${c.siren ? 'siren ' : ''}${c.drift ? 'drift ' : ''}${c.halt ? 'halt ' : ''}${c.round ? 'round' : ''}`); }
    }
    if (part === 'stand') {
      if (!mine && f > 120) { mine = T.cars.find(c => !c.turn && c.kind === 'car' && !c.siren && !c.halt && c.v > 3 && (c.dir > 0 ? c.edge.t1 - c.s : c.s - c.edge.t0) > 30 && (c.dir > 0 ? c.s - c.edge.t0 : c.edge.t1 - c.s) > 14 && !T.cars.some(o => o !== c && Math.hypot(o.x - c.x, o.z - c.z) < 16));
        if (mine) { spot = { x: mine.x + Math.sin(mine.rot) * 9, z: mine.z + Math.cos(mine.rot) * 9 }; clearAt = f; } }
      if (mine) { const s = Math.sin(mine.rot), k = Math.cos(mine.rot), a = (spot.x - mine.x) * s + (spot.z - mine.z) * k, side = (spot.x - mine.x) * k - (spot.z - mine.z) * s, t = (f - clearAt) / 60;
        if (Math.abs(side) < mine.box.hw + .1 && Math.abs(a) < mine.box.hd + .1) out.hit = (out.hit ?? 0) + 1;
        if (mine.v < .1 && !out.passed) waited++;
        if ((f - clearAt) % 60 === 0 && out.story.length < 40) out.story.push(`${t}s ahead ${a.toFixed(1)} v ${(mine.v - (mine.rev ?? 0)).toFixed(1)} shift ${mine.shift.toFixed(2)} rot ${(wrap(mine.rot - mine.line) * 57).toFixed(0)}`);
        if (shoot && (f - clearAt) % 45 === 0 && t > 4 && shots < 16) { shots++; v.stage.render = function () { const c = v.stage.camera; c.position.set(spot.x - s * 6 + 7 * k, P.y + 9, spot.z - k * 6 - 7 * s); c.lookAt(spot.x - s * 2, P.y, spot.z - k * 2); c.updateMatrixWorld(); v.stage.renderer.render(v.stage.scene, c); }; v.draw(1 / 60, 16); out.shots.push(v.stage.renderer.domElement.toDataURL('image/jpeg', .8)); v.stage.render = () => {}; }
        if (a < -5 && !out.passed) { out.passed = t; } if (out.passed && t > out.passed + 4) break; }
    }
  }
  const kinds = {}; for (const q of bad) { const k = q.replace(/-?\d+\.\d+/g, '#').replace(/\d+/, ''); (kinds[k] ??= { n: 0, q }).n++; }
  out.waited = waited / 60; out.bad = Object.values(kinds).sort((a, b) => b.n - a.n).slice(0, 8).map(k => k.n + 'x ' + k.q); out.stuck = T.cars.filter(c => c.waited > 40 && !c.halted).length; return out;
}, { part, secs: +secs, shoot: !!process.env.SHOTS });
if (process.env.SHOTS) { const q = await b.newPage({ viewport: { width: 1280, height: 800 } }); await q.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(4,320px)">' + r.shots.map(u => `<img src="${u}" width=320>`).join('')); await q.screenshot({ path: process.env.SHOTS }); }
delete r.shots; await b.close();
console.log(`${r.frames} frames, ${r.metres.toFixed(0)} m driven; back wheels slid ${r.slid.toFixed(2)} m, ${r.still.toFixed(2)} m of it standing, worst ${r.worst.toFixed(2)} m/s; turned on the spot ${r.turned.toFixed(2)}; stuck ${r.stuck}`);
for (const q of r.bad) console.log('  ' + q); if (part === 'stand') console.log(r.story.join('\n'), '\npassed', r.passed, 'touched', r.hit ?? 0, 'stood', r.waited);
if (errors.length) console.log('errors', errors.slice(0, 3));
const ok = !errors.length && r.metres > 100 && r.slid < r.metres * .012 && r.worst < 1 && (part !== 'stand' || r.passed && !r.hit); console.log(ok ? 'PASS' : 'FAIL'); process.exit(ok ? 0 : 1);
