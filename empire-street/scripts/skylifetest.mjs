import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage({viewport:{width:844,height:390}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto((process.env.ES_URL??'http://localhost:5183/')+'?floors');
  await page.waitForFunction(()=>window.__es?.running);
  const result=await page.evaluate(()=>{
    const game=window.__es,stage=game.stage;
    game.running=false;
    const mesh=stage.scene.getObjectByName('Coastal and city birds');
    const sample=(time,night=0,rain=false)=>{
      game.street.birds(time,811,-40,night,rain);
      return mesh.visible?Array.from(mesh.geometry.attributes.position.array.slice(0,mesh.geometry.drawRange.count*3)):[];
    };
    const a=sample(3),b=sample(3.04);
    if(!a.length||a.some(v=>!Number.isFinite(v))||a.every((v,i)=>v===b[i]))throw Error('No wing movement');
    if(sample(3,1).length||sample(3,0,true).length)throw Error('Weather visibility');
    const obstacles=game.street.obstacles.filter(o=>o.x1>774&&o.x0<845&&o.z0< -15&&o.z1> -79);
    for(const radius of [31.28,32.67])for(let i=0;i<720;i++){
      const angle=i*Math.PI/360,x=811+radius*Math.sin(angle),z=-46+(radius-2)*Math.cos(angle);
      if(obstacles.some(o=>x>o.x0-.25&&x<o.x1+.25&&z>o.z0-.25&&z<o.z1+.25))
        throw Error('Lake path obstructed at '+x+', '+z);
    }
    const shade=stage.snow.uniforms.uSkyDrift.value;
    stage.setQuality('high');stage.setWeather('sunny',.1,true);stage.setTime(.5);
    const wind=shade.z,day=shade.w;
    stage.setWeather('sunny',.1);stage.setTime(.5);
    if(shade.z<=wind||!day)throw Error('No drift');
    stage.setTime(0);
    if(shade.w!==0)throw Error('Cloud shadows active at night');
    stage.setQuality('low');stage.setTime(.5);
    if(shade.w!==0)throw Error('Low quality still samples cloud shade');
    return 'PASS wing movement, rain, night, both lake paths and cloud drift';
  });
  assert.deepEqual(errors,[]);
  console.log(result);
}finally{await browser.close()}
