import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL ?? 'http://127.0.0.1:5183/';
const b = (p, name) => p.getByRole('button', { name, exact: true });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 45000 });
const browser = await webkit.launch(),
  errors = [];
const phone = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
async function enter(context, name, code) {
  const p = await context.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|gl_invalid/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  if (await b(p, 'Essential only').isVisible()) await b(p, 'Essential only').click();
  await p.locator('.boot-online').click();
  if (code) {
    await p.locator('[data-mode=join]').click();
    await p.locator('[name=code]').fill(code);
  }
  await p.locator('[name=name]').fill(name);
  const look = (name === 'Maya' ? 4 : 2) + (name === 'Maya' ? 1 : 0);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator('label').filter({ has: p.locator(`[name=look][value="${look}"]`) }).click();
  await p.locator('.room-go').click();
  await wait(p, () => window.__es?.running && window.__es.room.connected && window.__es.airport.available);
  return p;
}
try{
 const host=await enter(await phone(),'Alex');
 const guest=await enter(await phone(),'Maya',await host.evaluate(()=>window.__es.room.code));
 const pages=[host,guest];
 const both=fn=>Promise.all(pages.map(fn));
 await both(async p=>{
   p.setDefaultTimeout(8000);
   await p.evaluate(()=>{
     const g=window.__es;
     window.testTime=73;
     g.room.airportSeconds=()=>window.testTime;
     g.travel('terminal-two');
   });
   await p.getByText('Flights',{exact:true}).click();
 });
 const button=p=>p.locator('.flight-join').nth(1);
 await button(host).click();
 await wait(guest,()=>document.querySelector('.t2-flights').textContent.includes('Alex'));
 await button(host).click();
 await wait(guest,()=>!document.querySelector('.t2-flights').textContent.includes('Alex'));
 await both(p=>button(p).click());
 await both((p,i)=>wait(p,n=>document.querySelector('.t2-flights').textContent.includes(n),i?'Alex':'Maya'));
 if(process.argv[2])await guest.screenshot({path:process.argv[2]+'/board.jpg'});
 await guest.evaluate(()=>window.__es.player.x=569);
 await wait(host,()=>!document.querySelector('.t2-flights').textContent.includes('Maya'));
 assert.equal(await host.evaluate(()=>window.__es.international.readySlot),1);
 assert.equal(await guest.evaluate(()=>window.__es.international.readySlot),undefined);
 await guest.evaluate(()=>window.__es.travel('terminal-two'));
 await guest.getByText('Flights',{exact:true}).click();
 await button(guest).click();
 await wait(host,()=>document.querySelector('.t2-flights').textContent.includes('Maya'));
 await both(p=>p.evaluate(()=>window.testTime=93));
 await both(p=>wait(p,()=>window.__es.flight.phase==='international'));
 await both(p=>p.evaluate(()=>window.testTime=136));
 await both(p=>wait(p,()=>window.__es.flight.phase==='landing'));
 await both(p=>p.evaluate(()=>window.__es.flight.clock=7.19));
 await both(p=>wait(p,()=>window.__es.flight.ashore));
 await both(p=>wait(p,()=>window.__es.room.friends.some(f=>Math.hypot(f.x-window.__es.player.x,f.z-window.__es.player.z)<3)));
 const positions=await both(p=>p.evaluate(()=>[window.__es.flight.destination,window.__es.player.x]));
 assert.deepEqual(positions.map(p=>p[0]),['Malé','Malé']);
 assert.notEqual(positions[0][1],positions[1][1]);
 assert.deepEqual(errors,[]);
 console.log('Two players opted in, boarded and arrived',positions);
}finally{await browser.close()}
