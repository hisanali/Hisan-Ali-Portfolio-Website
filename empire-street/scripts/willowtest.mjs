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
  const host = await join('Ali');
  const guest = await join('Mia', await host.evaluate(() => window.__es.room.code));
  const players = [host, guest];
  for (const [i, page] of players.entries()) {
    await page.evaluate(() => window.__es.travel('willow'));
    await page.waitForFunction(() => window.__es.player.x === 811);
    await page.evaluate(x => { window.__es.player.x = x; }, 814.6 + i * .8);
    // Wait until the other browser sees the new pose before requesting a seat.
    await players[1-i].waitForFunction(() => window.__es.room.friends.some(f => Math.abs(f.x-815)<1));
    await page.getByRole('button', {name:'Sit by the lake'}).click();
    await page.waitForFunction(() => window.__es.player.restSpot?.kind === 'lake');
  }
  const ids = await Promise.all(players.map(p => p.evaluate(() => window.__es.player.restSpot.id)));
  assert.notEqual(ids[0], ids[1]);
  for (const page of players) {
    await page.getByRole('button', {name:'Stand up'}).click();
    await page.waitForFunction(() => !window.__es.player.restSpot);
  }
  for (const page of players) {
    await page.evaluate(() => {
      const g=window.__es;
      g.room.airportSeconds=()=>5;
      Object.assign(g.player,{x:811,z:-21});
    });
  }
  for (const page of players) {
    await page.waitForFunction(()=>window.__es.room.friends.some(f=>Math.abs(f.z+21)<1));
    await page.getByRole('button',{name:/Board cruise/}).click();
    await page.waitForFunction(()=>window.__es.player.restSpot?.kind==='cruise');
  }
  for (const page of players) {
    await page.evaluate(()=>{ window.__es.room.airportSeconds=()=>27; });
    await page.waitForFunction(()=>window.__es.player.cabin?.z < -60 && window.__es.room.friends[0].cabin?.z < -60);
    const spacing=await page.evaluate(()=>{
      const a=window.__es.player.cabin,b=window.__es.room.friends[0].cabin;
      return Math.hypot(a.x-b.x,a.z-b.z);
    });
    assert.ok(Math.abs(spacing-.78)<.01);
  }
  for (const page of players) {
    await page.getByRole('button',{name:'Return to pier'}).click();
    await page.waitForFunction(()=>!window.__es.player.restSpot && Math.abs(window.__es.player.z+19.16)<.1);
  }
  console.log('PASS shared cruise and return to pier');
  for(const [i,page] of players.entries()){
    await page.evaluate(i=>{
      const g=window.__es;
      g.room.airportSeconds=()=>1;
      Object.assign(g.player,{x:803.05+i*1.9,z:-21});
      g.stage.snapTo(g.player.x,g.player.z);
    },i);
  }
  for(const page of players){
    await page.waitForFunction(()=>window.__es.room.friends.some(f=>Math.abs(f.x-804)<1.1));
    await page.getByRole('button',{name:'Fish together'}).click();
    await page.waitForFunction(()=>window.__es.player.restSpot?.kind==='fishing');
    assert.ok(await page.getByRole('button',{name:/Watch the float/}).isDisabled());
  }
  for(const page of players){
    await page.evaluate(()=>{
      const g=window.__es;
      const biteTime=g.player.restSpot.id==='angler-west'?6:3;
      g.room.airportSeconds=()=>biteTime;
    });
    await page.getByRole('button',{name:'Reel in!'}).click();
    await page.getByRole('button',{name:/Caught 1/}).waitFor();
    assert.ok(await page.getByRole('button',{name:/Caught 1/}).isDisabled());
  }
  for(const page of players)await page.getByText(/Longest fish wins/).waitFor();
  for(let round=2;round<=3;round++){
    // Advance the simulated bite clock after the room's catch cooldown.
    await new Promise(resolve=>setTimeout(resolve,3200));
    for(const page of players){
      await page.evaluate(round=>{
        const g=window.__es;
        const t=8*(round-1)+(g.player.restSpot.id==='angler-west'?6:3);
        g.room.airportSeconds=()=>t;
      },round);
      await page.getByRole('button',{name:'Reel in!'}).click();
      await page.getByRole('button',{name:new RegExp('Caught '+round)}).waitFor();
    }
  }
  for(const page of players)await page.locator('.fishing-score').filter({hasText:/won|Tie/}).waitFor();
  const results=await Promise.all(players.map(p=>p.locator('.fishing-score').innerText()));
  const scores=results.map(t=>t.match(/3\/3 · \d+ cm/g)?.sort());
  assert.equal(scores[0]?.length,2);
  assert.deepEqual(scores[0],scores[1]);
  assert.equal(results.filter(t=>t.startsWith('You won')).length,results[0].startsWith('Tie')?0:1);
  console.log('PASS both anglers agree on the result after three catches each');
  if(process.env.ES_SHOTS)await host.screenshot({path:process.env.ES_SHOTS+'/anglers.jpg'});
  for(const page of players){
    await page.getByRole('button',{name:'Stop fishing'}).click();
    await guest.locator('.fishing-score').waitFor({state:'hidden'});
    await page.waitForFunction(()=>!window.__es.player.restSpot);
  }
  console.log('PASS shared fishing, separate catches and one catch per bite');
  assert.deepEqual(errors, []);
  console.log('PASS two players can sit side by side at Willow Lake and leave independently');
} finally {
  await browser.close();
}
