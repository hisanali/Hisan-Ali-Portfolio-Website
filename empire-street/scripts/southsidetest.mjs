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
  await p.getByText('Watch runway',{exact:true}).click();
  await p.waitForFunction(()=>window.__es.international.watching);
  const result=await p.evaluate(()=>{
    const g=window.__es,hub=g.international;
    const statuses=new Set(),models=new Set();
    for(let j=0;j<72*12*4;j++){
      hub.update(j/4);
      const present=hub.flights.filter(f=>f.jet.visible);
      if(present.length<2||present.some(f=>!Number.isFinite(f.jet.position.x)))throw new Error('missing plane');
      const [id,,status]=hub.status.textContent.split(' · ');
      statuses.add(status.split(' ')[0]);models.add(id);
    }
    return {statuses:[...statuses],models:[...models]};
  });
  console.log(result);
  assert.equal(result.models.length,3);
  for(const state of ['Delayed','Landing','Departing'])assert.ok(result.statuses.includes(state));
  await p.getByText('Back to T2',{exact:true}).click();
  await travel('Southside Football');
  await p.waitForFunction(()=>Math.abs(window.__es.player.x-315)<1);
  const kicked=await p.evaluate(()=>{
    const g=window.__es,s=g.southside,ball=s.balls[0];
    Object.assign(g.player,{x:315,z:39.37,vz:4});
    s.draw(g.chars,0,.016);
    return ball.vz;
  });
  assert.ok(kicked>0);
  await p.evaluate(()=>{const g=window.__es;Object.assign(g.player,{x:295,z:42});g.stage.snapTo(295,42)});
  await p.waitForFunction(()=>!window.__es.southside.roofs[0].visible&&window.__es.southside.samples.has(0));
  assert.deepEqual(errors,[]);
  console.log('Terminal, court and shop passed');
}finally{await browser.close()}
