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
  await p.evaluate(()=>{
    const g=window.__es;
    for(const obj of [g.international,g.flight]){
      const update=obj.update.bind(obj);
      obj.update=(_,dt)=>update(window.testTime,dt);
    }
    window.testTime=12;
  });
  const board=p.getByText('Board free',{exact:true});
  await board.waitFor({state:'hidden'});
  const phase=state=>p.waitForFunction(s=>window.__es.flight.phase===s,state);
  const arrivals=new Set();
  for(const [i,name] of ['Singapore','Malé','Dubai'].entries()){
    const depart=i*72+(i===1?40:32);
    await p.evaluate(t=>window.testTime=t,depart-4);
    await board.click();
    await phase('international');
    await p.evaluate(t=>window.testTime=t,depart+23.5);
    await phase('landing');
    await p.evaluate(()=>window.__es.flight.clock=7.19);
    await phase('there');
    arrivals.add(await p.evaluate(()=>{const f=window.__es.flight;return f.isle.position.toArray().join(',')}));
    assert.equal(arrivals.size,i+1);
    assert.deepEqual(await p.evaluate(()=>{
      const g=window.__es;
      return [g.flight.destination,g.player.aboard,!!g.save.flags['@stamp:'+g.flight.destination]];
    }),[name,false,false]);
    // Sample a complete lap, including turns around the columns.
    await p.waitForFunction(()=>document.querySelector('.goal').hidden);
    const stats=await p.evaluate(()=>{
      const {flight}=window.__es;
      let count=0, moving=0, clearance=Infinity;
      const chars={draw(x,y,z,yaw,look,pose){
        count++;
        if(!pose.stride||x<flight.port.x-14)return;
        moving++;
        for(const box of flight.obstacles){
          const dx=Math.max(0,box.x0-x,x-box.x1),dz=Math.max(0,box.z0-z,z-box.z1);
          clearance=Math.min(clearance,Math.hypot(dx,dz));
        }
      }};
      for(let k=0;k<200;k++)flight.drawVisitors(chars,k/10);
      return {count,moving,clearance};
    });
    assert.equal(stats.count,1600);
    assert.equal(stats.moving,600);
    assert.ok(stats.clearance>.2,JSON.stringify(stats));
    const start=await p.evaluate(i=>{
      const g=window.__es,p=g.player,start=[p.x,p.z];
      p.x=g.flight.port.x-(i===1?16:16.95);p.z=g.flight.port.z+8.4;
      g.relocated(p.x,p.z);
      return start;
    },i);
    await p.getByText('Sit for free juice',{exact:true}).click();
    await p.waitForFunction(()=>window.__es.player.sitting && window.__es.flight.isle.getObjectByName('Island juice').visible);
    await p.getByText('Your juice is ready',{exact:true}).waitFor();
    if(i===1){
      await p.keyboard.down('s');
      await p.waitForFunction(()=>!window.__es.player.sitting);
      await p.keyboard.up('s');
    }else await p.locator('.flight-view').getByText('Stand up',{exact:true}).click();
    assert.deepEqual(await p.evaluate(()=>{
      const g=window.__es;
      return [g.player.sitting,g.player.y,g.flight.isle.getObjectByName('Island juice').visible];
    }),[false,0,false]);
    await p.evaluate(([x,z])=>{
      const g=window.__es;
      Object.assign(g.player,{x,z});g.relocated(x,z);
    },start);
    await p.getByText('Fly home',{exact:true}).click();
    await phase('leaving');
    await p.evaluate(()=>window.__es.flight.clock=7.5);
    await phase('none');
    assert.deepEqual(await p.evaluate(()=>{
      const {x,z,aboard}=window.__es.player;
      return [x,z,aboard];
    }),[579,-4,false]);
    console.log(name,'round trip passed');
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
