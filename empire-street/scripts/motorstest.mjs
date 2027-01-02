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
  await host.evaluate(()=>{
    const g=window.__es;
    g.save.cash=12000000;
    g.travel('motors');
  });
  await host.getByRole('button',{name:'Pearl',exact:true}).click();
  await host.click('[data-purchase]');
  assert.equal(await host.evaluate(()=>window.__es.save.cash),12000000);
  await host.click('[data-purchase]');
  await guest.waitForFunction(()=>window.__es.save.home.built.rivaGTPaint0);
  assert.equal(await guest.evaluate(()=>window.__es.save.cash),8800000);
  await host.click('[data-paint="2"]');
  await host.click('[data-purchase]');
  await guest.waitForFunction(()=>window.__es.save.home.built.rivaGTPaint2);
  assert.equal(await guest.evaluate(()=>window.__es.save.cash),8800000);
  console.log('PASS shared purchase, single debit and free repaint');
  await host.click('.home-car-action');
  await host.waitForFunction(()=>window.__es.player.carSeat==='driver');
  const wheelVersion=()=>host.evaluate(()=>window.__es.homeCars.current().wheels.rims.instanceMatrix.version);
  const previous=await host.evaluate(()=>{
    const g=window.__es, view=g.save.settings.view;
    g.setView('chase');
    return view;
  });
  await host.keyboard.down('d');
  await host.waitForFunction(()=>{
    const a=window.__es.homeCars.current().wheels.rims.instanceMatrix.array;
    return a[2]===0 && a[18]===0 && a[34]>a[50] && a[50]>.15;
  });
  await host.keyboard.up('d');
  await host.waitForFunction(()=>window.__es.homeCars.current().wheels.rims.instanceMatrix.array[34]===0);
  await host.evaluate(view=>window.__es.setView(view),previous);
  console.log('PASS independent front steering and centering');
  const parkedVersion=await wheelVersion();
  await host.keyboard.down('s');
  await host.waitForFunction(()=>window.__es.player.z>54);
  await host.keyboard.up('s');
  assert.ok(await wheelVersion()>parkedVersion);
  console.log('PASS alloy wheels turn during test drive');
  await host.click('.home-car-action');
  await host.waitForFunction(()=>!window.__es.player.carSeat);
  await host.waitForFunction(()=>[...window.__es.homeCars.cars.values()].some(c=>c.bay==='rivaDemo'&&c.z===49&&!c.driving));
  assert.ok(await host.evaluate(()=>window.__es.player.z>53));
  console.log('PASS showroom return after test drive');
  await guest.evaluate(()=>{
    const g=window.__es;
    g.travel('solstice');
    Object.assign(g.player,{x:736,z:100.5});
    g.stage.snapTo(736,100.5);
  });
  await host.waitForFunction(()=>window.__es.room.friends.some(p=>Math.abs(p.x-736)<.3));
  await guest.click('.home-car-action');
  await guest.waitForFunction(()=>window.__es.player.carSeat==='driver');
  await host.waitForFunction(()=>[...window.__es.homeCars.cars.values()].some(c=>c.bay==='rivaGT'&&c.driving&&c.finish===0xba283c));
  console.log('PASS friend drives purchased car at Solstice');
  await host.evaluate(()=>{
    const g=window.__es;
    g.travel('solstice');
    Object.assign(g.player,{x:737.6,z:98});
    g.stage.snapTo(736,98);
    g.room.sendPose(true);
  });
  await host.click('.home-car-action');
  await host.waitForFunction(()=>window.__es.player.carSeat==='guest' && window.__es.player.seatIndex===1);
  await guest.evaluate(()=>window.__es.setView('chase'));
  await guest.keyboard.down('w');
  await host.waitForFunction(()=>{
    const g=window.__es,c=g.homeCars.current();
    return c && Math.abs(c.z-98)>2 && g.player.carSeat==='guest' &&
      Math.hypot(g.player.x-c.x,g.player.z-c.z)<.1;
  });
  await guest.keyboard.up('w');
  await host.evaluate(()=>window.__es.setView('chase'));
  await host.waitForTimeout(800);
  if(process.env.ES_SHOTS) await host.screenshot({path:process.env.ES_SHOTS+'/passenger.png'});
  await host.click('[data-open="settings"]');
  assert.equal(await host.locator('.sheet-body > :last-child').getAttribute('data-cash-code'),'');
  await host.fill('[data-cash-code] input','ES5K');
  await host.press('[data-cash-code] input','Enter');
  assert.equal(await host.innerText('[data-cash-code] output'),'Code applied.');
  console.log('PASS host rides beside guest');
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
