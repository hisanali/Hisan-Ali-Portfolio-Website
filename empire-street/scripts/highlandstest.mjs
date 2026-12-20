import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage({viewport:{width:768,height:460}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto((process.env.ES_URL||'http://localhost:5183/')+'?fleet=weather&weather=rain');
  await page.waitForFunction(()=>window.__es?.street.raining,null,{timeout:90000});
  const result=await page.evaluate(async()=>{
    const g=window.__es;
    g.running=false;
    const {scenicRoad,highlands}=await import('/src/config/ridge.ts');
    const {vehicleBody}=await import('/src/online/home-car.ts');
    const {boxBody,blocksMove}=await import('/src/world/vehicle-contact.ts');
    const pts=scenicRoad();
    const barriers=g.roadObstacles().map(boxBody);
    let distance=0,hits=0;
    for(let i=1;i<pts.length;i++){
      const [a,b]=pts[i-1],[x,z]=pts[i],length=Math.hypot(x-a,z-b);
      distance+=length;
      for(let d=0;d<length;d+=.45){
        const car=vehicleBody({x:a+(x-a)*d/length,z:b+(z-b)*d/length,rot:Math.atan2(x-a,z-b)});
        if(barriers.some(o=>blocksMove(car,o)))hits++;
      }
    }
    const places=[];
    for(const id of [...Object.keys(highlands),'burger']){
      g.travel(id);
      g.home.update(.02,0);
      places.push([id,g.player.x,g.player.y,g.player.z]);
    }
    const seen=[];
    const chars={draw:(...args)=>seen.push(args[5])};
    g.walkers.draw(chars,.01,0,0);
    const rain=seen.some(p=>p.umbrella);
    const resident=g.cityLife.residents[0];
    const locations=[68,75,100,179,212].map(t=>{
      resident.draw(chars,t/240,t,.016,true,()=>false);
      return Math.round(resident.car.position.x);
    });
    const p=g.sites[0].doorFront();
    const draw=(clock,x)=>g.cityLife.draw(chars,g.sites,{x,z:p.z},clock,10,2,()=>false);
    draw(.01,p.x+10);
    const shutter=g.cityLife.shutters.get(g.sites[0]);
    const closed=shutter?.visible;
    draw(.01,p.x);
    return {distance,hits,places,rain,locations,closed,open:!shutter?.visible};
  });
  console.log(result);
  assert.ok(result.distance>600);
  assert.equal(result.hits,0);
  assert.ok(result.places.some(([id,x,y])=>id==='bell-vale' && x===-486 && y===26));
  assert.ok(result.places.slice(0,3).every(p=>p[1]<-208&&p[2]>8));
  assert.ok(Math.abs(result.places.find(([id])=>id==='burger')[2])<.2);
  assert.ok(result.rain && result.closed && result.open);
  assert.deepEqual(result.locations.slice(2),[-533,-562,-591]);
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
