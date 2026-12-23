import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto(new URL('?fleet=rescue',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.running);
  const result=await page.evaluate(()=>{
    const g=window.__es,s=g.street;
    g.running=false;
    const van=s.traffic.find(t=>t.mesh===s.ambulance.mesh);
    function sample(dx,dz,night=1,speed=5){
      let sound=null;
      g.audio.siren=(volume,approaching)=>{sound={volume,approaching}};
      g.stage.night=night;
      van.velocity=speed;
      const rider={x:van.x-dx,z:van.mesh.position.z+dz};
      s.update(1/60,rider.x,rider,[],1);
      return sound;
    }
    return {
      far:sample(0,45),day:sample(6,4,0),stopped:sample(6,4,1,0),
      approaching:sample(20,4),close:sample(3,4),leaving:sample(-14,4)
    };
  });
  console.log(result);
  for(const key of ['far','day','stopped'])assert.equal(result[key],null);
  assert.equal(result.approaching.approaching,true);
  assert.equal(result.leaving.approaching,false);
  assert.ok(result.close.volume>result.approaching.volume);
  assert.ok(result.close.volume>result.leaving.volume);
}finally{await browser.close()}
