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
  await wait(p, () => window.__es?.running && window.__es.room.connected);
  return p;
}
try{
 const host=await enter(await phone(),'Alex');
 const guest=await enter(await phone(),'Maya',await host.evaluate(()=>window.__es.room.code));
 const pages=[host,guest];
 const both=fn=>Promise.all(pages.map(fn));
 await both((p,i)=>p.evaluate(async i=>{
   const g=window.__es;
   const {fishingSeats}=await import('/src/config/rest.ts');
   const spot=fishingSeats[i];
   Object.assign(g.player,{x:spot.x,z:spot.exitZ});
   g.relocated(spot.x,spot.exitZ);
   g.room.requestRest(spot);
 },i));
 const score=p=>p.locator('.fishing-score');
 await both(p=>score(p).getByText('Team goal',{exact:false}).or(p.getByText(/Team goal · 0\/180/)).first().waitFor({timeout:9000}));
 await both(async p=>{
   for(let i=0;i<3;i++)await b(p,'Reel in!').click({timeout:14000});
 });
 await b(host,'Play again').click();
 await b(guest,'Accept rematch').waitFor();
 const results=await both(p=>score(p).textContent());
 const totals=results.map(s=>s.match(/(\d+)\/180/)[1]);
 assert.equal(totals[0],totals[1]);
 assert.ok(+totals[0]>=72 && +totals[0]<=438);
 await b(guest,'Accept rematch').click();
 await both(p=>wait(p,()=>document.querySelector('.fishing-score').textContent.includes('0/180 cm')&&!document.querySelector('.fishing-score').textContent.includes('3/3')));
 await guest.evaluate(()=>window.__es.room.requestRest());
 await score(host).waitFor({state:'hidden',timeout:5000});
 assert.deepEqual(errors,[]);
 console.log('Six catches, shared score, rematch and exit passed',totals);
}finally{await browser.close()}
