// Run with the local room worker and Vite. No saved room or account required.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({ channel: process.env.ES_BROWSER || undefined });
const errors = [];
async function join(name, code) {
  const page = await browser.newPage(code
    ? { viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true }
    : { viewport: {width: 750, height: 680} });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(new URL('?world=street', url).href);
  await page.click('.boot-online');
  if (code) {
    await page.click('[data-mode=join]');
    await page.fill('[name=code]', code);
  }
  await page.fill('[name=name]', name);
  await page.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, code ? 7 : 0); await page.locator(`input[name=look][value="${code ? 7 : 0}"]`).check({ force: true });
  await page.click('.room-go');
  await page.waitForFunction(() => window.__es?.room?.connected);
  return page;
}
try {
  const host=await join('Ali');
  const guest=await join('Mia',await host.evaluate(()=>window.__es.room.code));
  const clients=[host,guest];
  for(const page of clients){
    page.setDefaultTimeout(40000);
    await page.evaluate(()=>{
      const g=window.__es;
      g.room.airportSeconds=()=>4;
      g.travel('falls-express');g.stage.snapTo(-542,23);g.room.sendPose(true);
    });
    await page.getByRole('button',{name:/Board cable car/}).click();
    await page.waitForFunction(()=>window.__es.player.restSpot?.kind==='gondola');
  }
  for(const page of clients){
    await page.evaluate(()=>window.__es.room.airportSeconds=()=>20);
    await page.waitForFunction(()=>{
      const g=window.__es,c=g.player.cabin,f=g.room.friends[0]?.cabin;
      return c&&f&&c.y>34&&Math.abs(c.x-f.x)>.85&&Math.abs(c.x+493)<1;
    });
  }
  console.log('PASS separate seats in midair');
  await host.waitForTimeout(1200);
  if(process.env.ES_SHOTS)await host.screenshot({path:process.env.ES_SHOTS+'/ride123.jpg'});
  for(const page of clients){
    await page.getByRole('button',{name:'Return to station'}).click();
    await page.waitForFunction(()=>!window.__es.player.cabin&&Math.abs(window.__es.player.x+542)<1);
  }
  console.log('PASS return to station');
  await host.evaluate(()=>{
    const g=window.__es;g.setView('straight');Object.assign(g.player,{x:-539,z:30,rot:Math.PI/2});g.stage.snapTo(-539,30);
  });
  await host.keyboard.press('f');
  await host.waitForFunction(()=>window.__es.player.cycling);
  await host.keyboard.down('d');
  await host.waitForFunction(()=>window.__es.player.x> -497&&window.__es.player.y>26.47);
  if(process.env.ES_SHOTS)await host.screenshot({path:process.env.ES_SHOTS+'/bridge123.jpg'});
  await host.waitForFunction(()=>window.__es.player.x> -448);
  await host.keyboard.up('d');
  assert.ok(await host.evaluate(()=>window.__es.player.cycling));
  assert.deepEqual(errors,[]);
  console.log('PASS cycle across bridge');
  await host.keyboard.press('f');
  await host.waitForFunction(()=>!window.__es.player.cycling);
  await host.keyboard.down('Shift');
  await host.keyboard.down('a');
  await host.waitForFunction(()=>window.__es.player.x< -538,null,{timeout:48000});
  await host.keyboard.up('a');
  await host.keyboard.up('Shift');
  assert.deepEqual(errors,[]);
  console.log('PASS return on foot');
} finally {await browser.close()}
