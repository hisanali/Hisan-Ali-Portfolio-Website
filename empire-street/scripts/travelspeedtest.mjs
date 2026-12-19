import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit } = createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  page.setDefaultTimeout(6000);
  await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es);
  await page.click('[data-open=settings]');
  for(const [key,value] of [['bikeSpeed',60],['vehicleSpeed',80]]){
    await page.click('[data-act='+key+'][data-id="'+value+'"]');
    assert.equal(await page.evaluate(k=>window.__es.save.settings[k],key),value);
  }
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>window.__es.input.enabled);
  await page.evaluate(()=>{
    const g=window.__es;
    const rack=g.street.bikeRacks.find(r=>g.canCycleHere(r.x,r.z));
    Object.assign(g.player,{x:rack.x,z:rack.z+.6,y:0});
  });
  await page.keyboard.press('f');
  assert.equal(await page.evaluate(()=>window.__es.player.bikeSelected),false);
  await page.evaluate(()=>{window.__es.player.x+=3});
  await page.keyboard.press('f');
  await page.waitForFunction(()=>window.__es.player.cycling);
  await page.keyboard.press('f');
  await page.waitForFunction(()=>window.__es.parkedBike);
  await page.keyboard.press('f');
  await page.waitForFunction(()=>window.__es.player.cycling);
  console.log('Speed controls, street rack lock and personal bike remount passed');
} finally {await browser.close()}
