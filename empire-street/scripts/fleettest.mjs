import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
  await page.goto((process.env.ES_URL || 'http://localhost:5183/')+'?fleet');
  await page.waitForFunction(()=>window.__es?.homeCars.cars.size>10);
  for (const view of ['straight','chase']) {
  const results=await page.evaluate(view=>{
    const g=window.__es,h=g.homeCars,p=g.player;
    g.running=false;
    g.setView(view);
    g.render(1/60,16);
    if(g.stage.behind !== (view==='chase')) throw Error('Camera failed to switch');
    const results=[];
    for(const c of h.cars.values()){
      if(!c.mesh.visible || !c.bay || c.bay.endsWith('Visitor') || ['speedboat','yacht'].includes(c.bay)) continue;
      const {x,z,rot}=c;
      Object.assign(p,{x,z:z-2,rot,y:0});
      h.render();
      if(h.button.hidden || h.target!==c) throw Error('Cannot select '+c.bay);
      h.button.click();
      if(h.current()!==c) throw Error('Cannot enter '+c.bay);
      const move=(dx,frames)=>{
        g.input.x=view==='chase'?0:Math.sin(rot)*dx;
        g.input.y=view==='chase'?dx:-Math.cos(rot)*dx;
        for(let i=0;i<frames;i++)h.move(1/60);
      };
      move(.5,34);
      move(0,30);
      const forward=Math.hypot(c.x-x,c.z-z);
      const end=c.x,endZ=c.z;
      move(-.5,32);
      move(0,30);
      const reverse=Math.hypot(c.x-end,c.z-endZ);
      h.render();h.button.click();
      results.push({id:c.bay,forward,reverse,exit:!p.carSeat && Math.hypot(p.x-c.x,p.z-c.z)>1.2});
      Object.assign(c,{x,z,rot});
    }
    for(const [visit,id,time] of [[g.street.gardenVisit,'gardenVisitor',31000],[g.street.bakeryVisit,'bakeryVisitor',95000]]){
      const c=[...h.cars.values()].find(car=>car.bay===id);
      visit.lastTime=0; visit.delayMs=0;visit.leaving=false;visit.skip=false;
      visit.draw(g.chars,c.x,true,false,time);
      Object.assign(p,{x:c.x-1.6,z:c.z-1.6,y:0});
      h.render();
      if(!visit.parked || visit.car.visible || !c.mesh.visible || h.target!==c) throw Error('Failed visitor handoff: '+id);
      h.button.click();
      h.render();
      if(!visit.taken || h.current()!==c) throw Error('Failed to enter '+id);
      h.button.click();
      if(p.carSeat) throw Error('Failed to exit '+id);
    }
    return results;
  },view);
  console.log(view,'PASS both visitor cars, checked',results.length,'curbside vehicles');
  assert(results.length>=20 && results.every(r=>r.forward>.4 && r.reverse>.4 && r.exit));
  }
  await page.goto((process.env.ES_URL || 'http://localhost:5183/')+'?fleet=van');
  await page.waitForSelector('.home-car-action:not([hidden])');
  await page.keyboard.press('e');
  await page.waitForFunction(()=>window.__es.player.carSeat==='driver');
  await page.evaluate(()=>{
    const g=window.__es, h=g.homeCars, c=h.current(), input=g.input;
    g.running=false;
    const frame=()=>{ input.update(); h.move(1/60); };
    const x=c.x,z=c.z;
    input.keys.add('d');
    for(let i=0;i<20;i++) frame();
    if(Math.hypot(c.x-x,c.z-z)>.001) throw Error('Steering moved a parked van');
    // Measure turning on the open road, away from the curb collision limit.
    c.z=8;
    input.keys.clear();
    input.keys.add('w');
    for(let i=0;i<20;i++) frame();
    input.keys.add('d');
    const initial=c.rot;
    frame();
    if(Math.abs(c.rot-initial)>.012) throw Error('Turn started too abruptly');
    for(let i=0;i<10;i++) frame();
    if(Math.abs(c.rot-initial)<.08) throw Error('Steering did not engage');
    input.keys.delete('d');
    for(let i=0;i<20;i++) frame();
    const after=c.rot;
    for(let i=0;i<10;i++) frame();
    if(Math.abs(c.rot-after)>.002) throw Error('Steering drift');
    if(!(c.fuel<1))throw Error('Travel did not use fuel');
    if(c.dirt!==0)throw Error('Clean asphalt left dirt on the van');
    input.keys.clear();
    input.keys.add('s');
    frame();
    if(!(c.lights&4))throw Error('Brake');
    for(let i=0;i<80;i++)frame();
    if(!(c.lights&8))throw Error('Reverse');
    input.keys.clear();
    Object.assign(c,{x:135,z:3.55,dirt:.85,fuel:.42});
    h.speed=0;
    frame();
    if(!(c.lights&16))throw Error('Wash not started');
    for(let i=0;i<220;i++)frame();
    if(c.dirt!==0 || c.fuel!==.42)throw Error('Wash result');
    c.x=173;
    for(let i=0;i<220;i++)frame();
    if(c.fuel!==1)throw Error('Petrol pump');
    const street=g.street,s=street.signals.find(s=>s.x===0);
    const approaching=street.traffic.find(t=>t.x>0 && t.x<25)??street.traffic[0];
    approaching.x=9;
    for(let i=0;i<150;i++)street.update(1/60,0,undefined,[],17);
    if(Math.abs(approaching.x-4.55)>.03)throw Error('Missed red stop line '+approaching.x);
    if(!s.stop || !s.lenses[2].visible)throw Error('Red');
    for(let i=0;i<25;i++)street.update(1/60,0,undefined,[],0);
    if(approaching.x>=4.5)throw Error('Traffic failed to resume');
    if(s.stop || !s.lenses[0].visible)throw Error('Green');
  });
  console.log('PASS steering, brake and reverse lamps, fuel, wash, traffic stop and release');
} finally {await browser.close()}
