import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.homeCars.cars.size,null,{timeout:90000});
  const trip=await page.evaluate(async()=>{
    const g=window.__es,f=g.homeCars;
    g.running=false;
    const {scenicRoad,ridgeHeight}=await import('/src/config/ridge.ts');
    const path=scenicRoad(),points=[];
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[a,b]=path[i],n=Math.ceil(Math.hypot(x-a,z-b));
      for(let k=0;k<n;k++)points.push([x+(a-x)*k/n,z+(b-z)*k/n]);
    }
    const driver=[...f.cars.values()].find(c=>c.mesh.visible&&!['speedboat','yacht'].includes(c.bay));
    Object.assign(driver,{x:points[0][0],z:points[0][1],rot:Math.PI,bay:'garage',driving:true,fuel:100});
    g.input={keyboardTravel:true,x:0,y:1};
    g.stage.behind=true;
    const stage=g.stage;
    stage.setView('straight');
    stage.snapTo(driver.x,driver.z);
    let framed=0,errorSq=0;
    let maxY=0,jump=0,peak=false,i=0,frame=0,stopped=0;
    // Look a few metres ahead and steer with the regular chase controls.
    for(;frame<14000&&i<points.length;frame++){
      const p=points[i],d=Math.hypot(p[0]-driver.x,p[1]-driver.z);
      if(d<4.5){i++;frame--;continue;}
      const delta=Math.atan2(p[0]-driver.x,p[1]-driver.z)-driver.rot;
      const error=Math.atan2(Math.sin(delta),Math.cos(delta));
      g.input.x=Math.abs(error)<.02?0:-Math.sign(error);
      const prev=g.player.y;
      f.move(1/30);
      // Replay the overhead rig independently of the steering controls.
      stage.behind=false;
      stage.follow(driver.x,driver.z,1/30,g.player.y);
      stage.behind=true;
      if(driver.z < -60 && Math.abs(g.player.y-prev)>.01){
        const grade=ridgeHeight(stage.focus.x,stage.focus.z)-ridgeHeight(driver.x,driver.z);
        errorSq+=(stage.focusY-g.player.y-grade)**2;
        framed++;
      }
      if(frame>0)jump=Math.max(jump,Math.abs(g.player.y-prev));
      maxY=Math.max(maxY,g.player.y);
      if(Math.abs(driver.x+426)<3&&driver.z< -200)peak=true;
      stopped=Math.abs(f.speed)<.01?stopped+1:0;
      if(stopped>20)break;
    }
    return {roadError:Math.sqrt(errorSq/framed),maxY,peak,jump,seconds:frame/30,completed:i===points.length,x:driver.x,z:driver.z,goal:points[i]};
  });
  console.log(trip);
  assert.ok(trip.roadError<.16, "Camera should follow the grade ahead on both passes");
  assert.ok(trip.completed&&trip.peak&&trip.maxY>=84&&trip.jump<.22&&Math.abs(trip.x+612)<5);
}finally{await browser.close()}
