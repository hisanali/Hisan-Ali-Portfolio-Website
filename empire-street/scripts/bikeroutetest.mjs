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
  for (const page of [host,guest]) {
    page.setDefaultTimeout(15000);
    await page.evaluate(()=>{
      const g=window.__es;
      g.travel('cedar-pass');
      Object.assign(g.player,{x:-368,z:-12,rot:Math.PI/2});
      g.stage.snapTo(-368,-12);g.setView('straight');g.room.sendPose(true);
    });
  }
  await host.keyboard.press('f');
  await host.waitForFunction(()=>window.__es.player.cycling);
  await guest.getByRole('button',{name:'Ride with Ali',exact:true}).click();
  await host.waitForFunction(()=>window.__es.player.rearOccupied);
  await host.keyboard.down('d');
  await host.waitForFunction(()=>window.__es.player.x> -359);
  await host.keyboard.up('d');
  assert.ok(await guest.evaluate(()=>window.__es.player.passenger));
  console.log('PASS passenger stays on at Cedar Pass');
  await host.keyboard.press('f');
  await host.waitForFunction(()=>!window.__es.player.cycling);
  await guest.waitForFunction(()=>!window.__es.player.passenger);
  for(const [x,z] of [[-500,-60],[760,-65],[-244,1]]){
    await host.evaluate(([x,z])=>{
      const g=window.__es;
      Object.assign(g.player,{x,z,y:x<0?26:0,rot:Math.PI});g.stage.snapTo(x,z);
    },[x,z]);
    await host.keyboard.press('f');
    await host.waitForFunction(()=>window.__es.player.cycling);
    await host.keyboard.down('w');
    await host.waitForFunction(z=>window.__es.player.z<z-3,z);
    await host.keyboard.up('w');
    assert.ok(await host.evaluate(()=>window.__es.player.cycling));
    await host.keyboard.press('f');
    await host.waitForFunction(()=>!window.__es.player.cycling);
    console.log('PASS ride and dismount',x,z);
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
