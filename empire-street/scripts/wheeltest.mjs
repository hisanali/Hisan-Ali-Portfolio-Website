// Every vehicle in the city: each wheel turns on its own hub and stays there at full lock, nothing but
// wheel turns with it, and the brake lamps and indicators sit on the vehicle, on the side it signals.
//   node scripts/wheeltest.mjs          (against `npm run dev`; ES_URL to choose another address)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.ES_URL ?? 'http://localhost:5490/', browser = await chromium.launch(), page = await browser.newPage();
await page.goto(new URL('robots.txt', base).href);
const rows = await page.evaluate(async () => {
  const C = await import('/src/gfx/car-styles.ts'), F = await import('/src/gfx/city-fleet.ts'), M = await import('/src/gfx/models.ts'), K = await import('/src/valley/rescue-kit.ts'), Q = await import('/src/valley/transit-kit.ts');
  const R = await import('/src/valley/rolling.ts'), B = await import('/src/gfx/builder.ts'), N = await import('/src/gfx/night.ts');
  const all = [...C.CAR_STYLES.map(k => [k, () => C.styleMesh(k, 0x3f6fb5)]), ...['car', 'taxi', 'bus', 'truck', 'van', 'pickup'].map(k => [k, () => F.fleetMesh(k, 0x3f6fb5)]), ['saloon', () => M.carMesh(0xe76f51)], ['scooter', () => M.scooterMesh(0x2f9e8f)], ['flatbed', () => M.flatbedMesh(0x3f6fb5)], ['engine', () => K.fireEngine()], ['ambulance', () => K.ambulance()], ['patrol', () => K.patrolCar()], ['open bus', () => Q.openBus(0x2f7f7a, '1')]];
  const plain = ['car', 'taxi', 'saloon', 'patrol'], lamp = { flatbed: 'truck', ambulance: 'van', 'open bus': 'bus' };
  return all.map(([name, make]) => {
    const raw = make(), marks = raw.geometry.userData.wheels ?? [], m = B.finished(B.crafted('body', () => raw)); m.geometry.computeBoundingBox(); const box = m.geometry.boundingBox.clone(), tris = m.geometry.index.count;
    if (!m.userData.style && !plain.includes(name)) m.userData.lampKind ??= lamp[name] ?? name;
    const roll = R.rollingOf(m); roll.turn(0.7, 0.6); m.updateMatrixWorld(true);
    let reach = 0, side = 0, moved = 0; const hubs = roll.axles.flatMap(a => a.hub ?? []).length;
    m.getObjectByName('wheels')?.traverse(o => {
      if (!o.isMesh || o.name === 'under-car') return; const g = o.geometry, ix = g.index, P = g.attributes.position; moved += ix.count;
      for (let i = 0; i < ix.count; i++) {
        const v = o.position.clone().set(P.getX(ix.getX(i)), P.getY(ix.getX(i)), P.getZ(ix.getX(i))).applyMatrix4(o.matrixWorld); let best = Infinity, w0;
        for (const w of marks) { const d = Math.hypot(v.x - w.x, v.y - w.r, v.z - w.z); if (d < best) { best = d; w0 = w; } }
        if (w0) { reach = Math.max(reach, best / Math.hypot(w0.r, 0.2)); side = Math.max(side, -v.y); }
      }
    });
    const shell = m.geometry.index.count; const out = [];
    // The lamps that light up are triangles of the body itself: a pair of brake lamps, and an indicator at both ends of the side it signals.
    for (const s of [1, -1]) {
      N.setCarSignals(m, true, 1, s); const glass = m.children.filter(o => o.name === 'lamp-glass' && o.visible); if (glass.length !== 2) { out.push(9); continue; }
      const [turn, stop] = glass.map(o => { const P = o.geometry.attributes.position, I = o.geometry.index, q = []; for (let i = 0; i < I.count; i++) { const k = I.getX(i); q.push([P.getX(k), P.getY(k), P.getZ(k)]); } return q; });
      for (const q of [turn, stop]) { if (!q.length) out.push(8); for (const [x, y, z] of q) out.push(Math.max(box.min.x - x, x - box.max.x, box.min.z - z, z - box.max.z, box.min.y - y, y - box.max.y, 0)); }
      if (turn.some(p => p[0] * s < 0)) out.push(7); if (!turn.some(p => p[2] > 0.3) || !turn.some(p => p[2] < -0.3)) out.push(6); if (stop.some(p => p[2] > 0)) out.push(5);
    }
    return { name, wheels: marks.length, moved: moved / 3, kept: (shell + moved) === tris, reach: +reach.toFixed(2), below: +side.toFixed(3), lamps: +Math.max(...out).toFixed(3), hubs };
  });
});
// And in the running town: a car that turns at a junction or in and out of a car park signalled the side it went to.
const town = await browser.newPage(); await town.goto(new URL('?world=valley&fresh&day' + (process.env.BOXED ? '#boxed' : ''), base).href); await town.waitForFunction(() => window.__valley?.frames?.count > 1, null, { timeout: 90000 });
// A closed vehicle keeps its roof and its windscreen while its door stands open.
const roofs = await town.evaluate(async () => {
  const D = await import('/src/valley/driving.ts'), V = await import('/src/valley/vehicles.ts'), v = __valley, out = []; v.stop();
  for (const k of V.DRIVE_KINDS) {
    const c = new D.PlayerCar(v.net ?? v.network, v.terrain, v.solids, 0x4f86b8, k), d = c.spec.door; if (!d || c.spec.open) continue;
    if (location.hash === '#boxed') { d.cab.y1 = d.cab.roof?.y ?? d.cab.y1; delete d.cab.roof; } // how the fault looked, to try this check on
    // Looked at from ahead and from above: the first thing met must be the same with the door open as shut.
    const m = c.mesh, R = c.spec.door.cab, mid = (R.roof ? R.roof.z0 + R.roof.z1 : R.z0 + R.z1) / 2, y = d.belt + 0.2, meet = (o, k, t) => { // along -z (k 2) or down (k 1), through x = t
      const g = m.geometry, P = g.attributes.position, I = g.index, n = I ? I.count : P.count, h = 3 - k; let far = -9;
      for (let i = 0; i < n; i += 3) { const q = [0, 1, 2].map(j => { const e = I ? I.getX(i + j) : i + j; return [P.getX(e), P.getY(e), P.getZ(e)]; }), [A, B, C] = q, area = (B[0] - A[0]) * (C[h] - A[h]) - (C[0] - A[0]) * (B[h] - A[h]); if (Math.abs(area) < 1e-9) continue;
        const u = ((B[0] - t) * (C[h] - o) - (C[0] - t) * (B[h] - o)) / area, w = ((C[0] - t) * (A[h] - o) - (A[0] - t) * (C[h] - o)) / area, e = 1 - u - w; if (u < -1e-6 || w < -1e-6 || e < -1e-6) continue; far = Math.max(far, u * A[k] + w * B[k] + e * C[k]); }
      return far; }, look = () => [0.21, -0.21].flatMap(t => [meet(y, 2, t), meet(mid, 1, t)]);
    const shut = look(); c.setDoor(d.side, 1); const open = look(); c.setDoor(d.side, 0); out.push({ k, moved: +Math.max(...shut.map((q, i) => Math.abs(q - open[i]))).toFixed(2) });
  } return out;
});
const turns = await town.evaluate(() => {
  const v = __valley, T = v.traffic, on = new Map(), n = { right: 0, wrong: 0, none: 0 }, bays = { right: 0, wrong: 0 }, was = new Map(); v.stop(); v.stage.render = () => {};
  const veer = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
  for (let i = 0; i < 4200; i++) {
    v.advance(1 / 60);
    for (const c of T.cars) if (c.turn && Math.abs(c.turn.bend) > 0.5) { if (!on.has(c)) on.set(c, { rot: c.rot, blink: c.blink }); } else if (!c.turn && on.has(c)) { const q = on.get(c), d = veer(c.rot, q.rot); on.delete(c); if (Math.abs(d) > 0.5) n[!q.blink ? 'none' : Math.sign(d) === q.blink ? 'right' : 'wrong']++; }
for (const c of T.parked) { const q = was.get(c); if (q && c.blink !== q.blink) { const d = veer(c.rot, q.rot); was.delete(c); if (q.blink && Math.abs(d) > 0.5) bays[Math.sign(d) === q.blink ? 'right' : 'wrong']++; } if (!was.has(c)) was.set(c, { rot: c.rot, blink: c.blink }); }
  }
  return { n, bays };
});
await browser.close(); let bad = turns.n.right < 10 || turns.n.wrong || turns.n.none > 1 || turns.bays.wrong ? 1 : 0; const bare = roofs.filter(r => r.moved > 0.03); console.log(bare.length ? 'FAIL' : 'ok  ', `${roofs.length} closed vehicles keep their roof and windscreen with the door open`, JSON.stringify(bare)); console.log(bad ? 'FAIL' : 'ok  ', 'indicators against the way they turned', JSON.stringify(turns));
if (bare.length) bad++;
for (const r of rows) { const ok = r.wheels >= 2 && r.moved > 0 && r.kept && r.reach < 1.06 && r.below < 0.03 && r.lamps < 0.09; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', JSON.stringify(r)); }
console.log(bad ? `WHEEL TEST FAILED (${bad})` : 'WHEEL TEST PASSED'); process.exit(bad ? 1 : 0);
