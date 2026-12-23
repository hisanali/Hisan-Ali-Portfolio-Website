import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.homeCars.cars.size);
  const result=await page.evaluate(()=>{
    const g=window.__es,f=g.homeCars,s=g.street;
    g.running=false;
    const [driver,other]=[...f.cars.values()].filter(c=>c.mesh.visible&&!['speedboat','yacht'].includes(c.bay));
    const rot=-Math.PI/2,z=10.25;
    Object.assign(driver,{x:-96,z,rot,bay:'garage',driving:true,fuel:100});
    Object.assign(other,{x:-108,z,rot,bay:'driveway'});
    g.input={keyboardTravel:true,x:0,y:1};
    g.stage.behind=true;
    const step=n=>{for(let i=0;i<n;i++)f.move(1/60)};
    step(160);
    const stopped=driver.x,speed=f.speed;
    step(120);
    const creep=driver.x-stopped;
    g.input.y=-1;
    step(30);
    const reverse=driver.x-stopped;
    g.input.y=1;
    step(100);
    other.z=6.8;
    step(100);
    const resumed=stopped-driver.x;
    // Hold a second queue behind a parked vehicle, then clear the lane.
    Object.assign(driver,{x:-104,z,rot,driving:false});
    s.traffic.forEach((t,i)=>{
      t.x=-93+i*11;t.velocity=6;
      Object.assign(t.bounds,{x0:t.x-1.85,x1:t.x+1.85});
    });
    const tick=n=>{for(let i=0;i<n;i++)s.update(1/30,-94,undefined,undefined,1)};
    tick(180);
    const queue=s.traffic.map(t=>t.x);
    tick(60);
    const drift=Math.max(...s.traffic.map((t,i)=>Math.abs(t.x-queue[i])));
    driver.z=6.8;
    tick(30);
    return {gap:stopped+108,speed,creep,reverse,resumed,queue,drift,restart:queue[0]-s.traffic[0].x};
  });
  console.log(result);
  assert.ok(result.gap>3.8&&result.gap<4.4);
  assert.equal(result.speed,0);
  assert.equal(result.creep,0);
  assert.ok(result.reverse>.2&&result.resumed>1);
  assert.ok(result.queue[0]>-100&&result.queue[0]<-98);
  assert.ok(result.queue.every((x,i)=>!i||x-result.queue[i-1]>5));
  assert.equal(result.drift,0);
  assert.ok(result.restart>1);
}finally{await browser.close()}
