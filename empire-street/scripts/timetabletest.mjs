import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const p=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.setDefaultTimeout(10000);
  await p.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await p.waitForFunction(()=>window.__es);
  async function travel(name){
    await p.click('[data-open=map]');
    await p.fill('.atlas-search input',name);
    await p.keyboard.press('Enter');
    await p.click('.place-info .buy');
  }
  await travel('Terminal 2');
  await p.evaluate(async()=>{
    const {bus}=await import('/src/core/state.ts');
    window.alerts=[];
    bus.on('toast',msg=>window.alerts.push(msg.text));
    const hub=window.__es.international,update=hub.update.bind(hub);
    window.testTime=24;
    hub.update=()=>update(window.testTime);
  });
  const list=p.locator('.t2-flights');
  const open=()=>p.getByText('Flights',{exact:true}).click();
  await open();
  for(const width of [320,390,1000]){
    await p.setViewportSize({width,height:width===320?568:844});
    await p.waitForFunction(w=>innerWidth===w,width);
    assert(await p.locator('.t2-panel').evaluate(el=>[el,el.querySelector('.t2-flights')].every(o=>{
      const r=o.getBoundingClientRect();
      return r.left>=0&&r.right<=innerWidth&&r.top>=0&&(o===el||o.scrollWidth<=o.clientWidth+1);
    })));
    await list.locator('button[aria-label]').first().click({trial:true});
    await list.getByText('Remind',{exact:true}).first().click({trial:true});
    if(process.argv[2])await p.screenshot({path:process.argv[2]+'/'+width+'.jpg'});
  }
  await list.getByText('Remind',{exact:true}).first().click();
  await list.getByText('Cancel',{exact:true}).click();
  await list.getByText('Remind',{exact:true}).first().click();
  for(let i=0;i<3;i++){
    if(i)await open();
    await list.locator('button[aria-label]').nth(i).click();
    await p.waitForFunction(x=>window.__es.international.focus.x===x,[492,535,581][i]);
    await p.getByText('Back to T2',{exact:true}).click();
  }
  await p.evaluate(()=>{
    const g=window.__es;
    g.player.x=10;
    for(const t of [73,73,74,93,93,94])g.international.update(window.testTime=t);
  });
  const alerts=await p.evaluate(()=>window.alerts.filter(x=>x.includes('Malé')));
  assert.equal(alerts.length,2);
  assert.match(alerts[0],/20s/);
  assert.match(alerts[1],/Boarding now/);
  assert.deepEqual(errors,[]);
  console.log('Timetable, reminders, gate views and one-time alerts passed');
}finally{await browser.close()}
