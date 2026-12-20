import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPad (gen 7) landscape'],deviceScaleFactor:1});
  await page.goto((process.env.ES_URL || 'http://localhost:5183/')+'?fleet');
  await page.waitForFunction(()=>window.__es?.homeCars.cars.size>10);
  const results = await page.evaluate(async () => {
    const {ROAD} = await import('/src/config/road.ts');
    const {meshBody} = await import('/src/world/vehicle-contact.ts');
    const g = window.__es;
    g.running = false;
    const v = g.street.bakeryVisit;
    const bus = [...g.homeCars.cars.values()].find(c => c.bay === 'gardenBus');
    const passing = v.car.clone();
    passing.rotation.y = Math.PI/2;
    g.street.trackRoadVehicle(passing);
    return [null, -14, -22, -36].map(offset => {
      Object.assign(v,{lastTime:0,delayMs:0,cycle:-1,skip:false,taken:false,parked:false,leaving:false});
      v.car.visible = false;
      passing.visible = offset !== null;
      passing.position.set(v.bayX + offset,0,ROAD.eastbound);
      let busHits = 0;
      for (let now = 24000; now <= 46000; now += 40) {
        v.draw({draw(){}},70,true,false,now,g.vehicleBlocked,()=>true);
        const m = v.car, {x,z} = m.position;
        if (Math.abs(x-bus.x)<6 && g.homeCars.blocksVehicle(
          meshBody(m,x,z,m.rotation.y),undefined,undefined,m)) busHits++;
        const next = passing.position.x + .24;
        if (passing.visible && !g.vehicleBlocked(passing,next,ROAD.eastbound,Math.PI/2))
          passing.position.x = next;
      }
      return {offset,busHits,visitor:v.car.position.x,passing:passing.position.x,delay:v.delayMs};
    });
  });
  console.table(results);
  for (const r of results) {
    assert.equal(r.busHits,0);
    assert.ok(r.visitor > 100);
    if (r.offset === -14) assert.ok(r.delay > 0);
    if (r.offset !== null) assert.ok(r.passing > 90);
  }
} finally { await browser.close(); }
