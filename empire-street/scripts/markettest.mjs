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
  for (const page of [host,guest]){
    await page.evaluate(side=>{
      const g=window.__es;
      g.travel('lantern-yard');g.setView('straight');
      Object.assign(g.player,{x:757+side,z:132.4});g.stage.snapTo(757,132.4);g.room.sendPose(true);
    },page===host?-1:1);
    await page.getByRole('button',{name:'Enjoy skewers'}).click();
  }
  await host.waitForFunction(()=>{
    const g=window.__es,f=g.room.friends[0];
    return g.player.sitting && f?.sitting && Math.abs(f.x-g.player.x)>1.7;
  });
  console.log('PASS two players share a grill table');
  await host.getByRole('button',{name:'Stand up'}).click();
  await host.evaluate(()=>{
    const g=window.__es;
    Object.assign(g.player,{x:732,z:128,rot:Math.PI/2});g.stage.snapTo(732,128);
  });
  await host.keyboard.press('f');
  await host.waitForFunction(()=>window.__es.player.cycling);
  await host.keyboard.down('d');
  await host.waitForFunction(()=>window.__es.player.x>768);
  await host.keyboard.up('d');
  assert.ok(await host.evaluate(()=>window.__es.player.cycling));
  assert.deepEqual(errors,[]);
  console.log('PASS cycle through Lantern Yard');
} finally {await browser.close()}
