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
  host.setDefaultTimeout(12000);guest.setDefaultTimeout(12000);
  const visit=async(page,x,z)=>page.evaluate(([x,z])=>{
    const g=window.__es;g.travel('marina');Object.assign(g.player,{x,z});g.stage.snapTo(x,z);g.room.sendPose(true);
  },[x,z]);
  await host.evaluate(()=>window.__es.save.cash=12000000);
  await visit(host,872,57);
  await host.click('button.motor-sales');
  await host.getByText('Confirm yacht purchase',{exact:false}).click();
  await guest.waitForFunction(()=>window.__es.save.home.built.yacht);
  assert.equal(await guest.evaluate(()=>window.__es.save.cash),4500000);
  console.log('PASS shared yacht purchase');
  await visit(host,867,61);
  await visit(guest,869,61);
  await host.getByText('Dine by the water',{exact:true}).click();
  await guest.getByText('Dine by the water',{exact:true}).click();
  await host.waitForFunction(()=>window.__es.player.sitting&&window.__es.room.friends.some(f=>f.sitting));
  console.log('PASS shared dining');
  for(const page of [host,guest])await page.getByRole('button',{name:'Stand up',exact:true}).click();
  await visit(host,875.65,59);
  await host.getByText('Pilot yacht',{exact:true}).click();
  await host.waitForFunction(()=>window.__es.player.carSeat==='driver');
  await visit(guest,875.65,59);
  await guest.click('.home-car-action');
  await guest.waitForFunction(()=>window.__es.player.carSeat==='guest');
  await host.evaluate(()=>window.__es.setView('chase'));
  await host.keyboard.down('w');
  await guest.waitForFunction(()=>window.__es.player.x>882);
  await host.keyboard.up('w');
  console.log('PASS yacht driver and passenger move together');
  await host.keyboard.press('f');
  await host.waitForTimeout(900);
  assert.equal(await host.evaluate(()=>window.__es.player.carSeat),'driver');
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
