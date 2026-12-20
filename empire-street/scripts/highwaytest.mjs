import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es);
  const stats=await page.evaluate(()=>{
    const g=window.__es;
    const traffic=g.stage.scene.children.filter(c=>c.name==='North Highway traffic');
    const start=traffic.map(c=>c.position.x);
    for(let i=0;i<900;i++)for(const x of [30,399])g.street.updateHighway(1/30,x);
    const delta=traffic.map((c,i)=>c.position.x-start[i]);
    return [traffic.length,delta.filter(d=>d>5).length,delta.filter(d=>d< -5).length];
  });
  console.log('Total, eastbound, westbound',stats);
  assert.ok(stats[1]>12&&stats[2]>12);
  await page.evaluate(()=>{
    const g=window.__es;
    g.flight.destination='Cedar Harbour';
    g.flight.land();
    g.flight.disembark();
    Object.assign(g.player,{x:g.flight.port.x+7,z:g.flight.port.z+5});
    g.stage.snapTo(g.player.x,g.player.z);
  });
  await page.waitForFunction(()=>!window.__es.flight.isle.getObjectByName('Terminal canopy').visible);
  await page.locator('.flight-view button').click();
  await page.waitForFunction(()=>window.__es.flight.phase==='leaving');
  assert.deepEqual(errors,[]);
  console.log('Terminal cutaway and return desk passed');
}finally{await browser.close()}
