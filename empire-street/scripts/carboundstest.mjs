import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage();
  await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.homeCars.cars.size);
  const checks=await page.evaluate(async()=>{
    const {shorelineDepth}=await import('/src/world/beach.ts');
    const g=window.__es, fleet=g.homeCars;
    const c=[...fleet.cars.values()].find(v=>v.mesh.visible && v.bay!=='yacht' && v.bay!=='speedboat');
    const test=(x,z,rot=Math.PI/2)=>fleet.canDrive(x,z,rot,c.owner);
    const results={
      waterfront:!test(865,80), pier:!test(865,56), palm:!test(863,118),
      lane:test(859,80), lake:!test(811,-46), footbridge:!test(-493,30),
      beach:!test(271,-shorelineDepth(271),0), inland:test(271,-23.5,0), streetTree:!test(76.4,-5),
    };
    Object.assign(c,{x:865,z:80,rot:Math.PI/2});
    results.reverse=test(864.95,80);
    results.deeper=!test(865.05,80);
    Object.assign(c,{x:-320,z:-36});
    fleet.render();
    results.hill=c.mesh.position.y>12;
    return results;
  });
  console.log(checks);
  for(const [key,pass] of Object.entries(checks))assert.ok(pass,key);
} finally {await browser.close()}
