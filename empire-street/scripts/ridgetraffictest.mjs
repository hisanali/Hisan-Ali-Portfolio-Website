import {createRequire} from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPad (gen 7) landscape'],deviceScaleFactor:1});
  await page.goto(new URL('?world=street', process.env.ES_URL ?? 'http://localhost:5183/').href);
  await page.locator('.boot-play').click();
  await page.waitForFunction(()=>window.__es?.running);
  console.log(await page.evaluate(()=>{
    const g=window.__es, s=g.sites[0], p=g.player;
    g.running=false;
    g.persist=()=>{};
    g.save.flags['@serve']=true;
    g.save.cash=1e8;
    for(const id of ['grill1','takeaway','drive']) s.unlock(id,true);
    const svc=s.services.find(v=>v.def.id==='drive');
    p.x=-73; p.z=1;
    g.room={friends:[{x:-107,z:0}]};
    s.admitVisitor(svc,0);
    const car=svc.cars.at(-1);
    let samples=0;
    for(let i=0;i<1800 && !car.atSlot;i++){
      g.street.updateHighway(1/30,500,undefined,[p]);
      s.updateCars(1/30);
      if(car.x>=-80 || car.x<=-136) continue;
      const t=(-80-car.x)/56;
      if(Math.abs(car.mesh.position.y-(8*t*t*(3-2*t)-.12))>.001 ||
          Math.abs(Math.tan(car.mesh.rotation.z)+48*t*(1-t)/56)>.004) throw Error('Incorrect hill pose '+[car.x,car.mesh.position.y,car.mesh.rotation.z]);
      samples++;
    }
    if(samples<200 || !car.atSlot) throw Error('Incomplete hill approach '+car.x);
    svc.cars.splice(svc.cars.indexOf(car),1);
    car.state='exit';
    s.setCarRoute(car,s.exitRoute(car));
    let turned=false;
    for(let i=0;i<1800 && !car.dead;i++){
      g.street.updateHighway(1/30,500,undefined,[p]);
      s.updateCars(1/30);
      if(car.x < -55 || car.z < -33) throw Error('Left paved route');
      if(car.z < -31 && car.x>-43) turned=true;
    }
    if(!turned || !car.dead) throw Error('Incomplete highway return '+[car.x,car.z]);
    return {samples,turned};
  }));
} finally {await browser.close()}
