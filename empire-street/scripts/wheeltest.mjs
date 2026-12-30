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
    let reach = 0, side = 0, moved = 0; const hubs = roll.axles.flatMap(a => a.hubs ?? []).length;
    m.getObjectByName('wheels')?.traverse(o => {
      if (!o.isMesh) return; const g = o.geometry, ix = g.index, P = g.attributes.position; moved += ix.count;
      for (let i = 0; i < ix.count; i++) {
        const v = o.position.clone().set(P.getX(ix.getX(i)), P.getY(ix.getX(i)), P.getZ(ix.getX(i))).applyMatrix4(o.matrixWorld); let best = Infinity, w0;
        for (const w of marks) { const d = Math.hypot(v.x - w.x, v.y - w.r, v.z - w.z); if (d < best) { best = d; w0 = w; } }
        if (w0) { reach = Math.max(reach, best / Math.hypot(w0.r, 0.2)); side = Math.max(side, -v.y); }
      }
    });
    const shell = m.geometry.index.count; const out = [];
    for (const s of [1, -1]) { N.setCarSignals(m, true, 1, s); m.updateMatrixWorld(true); const L = m.userData.signals; for (const k of ['turn', 'stop']) { const g = L[k].geometry; g.computeBoundingBox(); const b = g.boundingBox.clone().applyMatrix4(L[k].matrix.compose(L[k].position, L[k].quaternion, L[k].scale)); const gap = Math.max(b.min.x < box.min.x ? box.min.x - b.min.x : 0, b.max.x - box.max.x, b.max.z - box.max.z, box.min.z - b.min.z, b.max.y - box.max.y); out.push(gap); if (k === 'turn' && Math.sign((b.min.x + b.max.x) / 2) !== s) out.push(9); } }
    return { name, wheels: marks.length, moved: moved / 3, kept: (shell + moved) === tris, reach: +reach.toFixed(2), below: +side.toFixed(3), lamps: +Math.max(...out).toFixed(3), hubs };
  });
});
await browser.close(); let bad = 0;
for (const r of rows) { const ok = r.wheels >= 2 && r.moved > 0 && r.kept && r.reach < 1.06 && r.below < 0.03 && r.lamps < 0.09; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', JSON.stringify(r)); }
console.log(bad ? `WHEEL TEST FAILED (${bad})` : 'WHEEL TEST PASSED'); process.exit(bad ? 1 : 0);
