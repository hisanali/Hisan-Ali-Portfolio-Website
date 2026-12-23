import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto(new URL('?fleet=peak',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.running);
  const result=await page.evaluate(()=>{
    const scene=window.__es.stage.scene;
    const terrain=scene.getObjectByName('Pass hillside').geometry.attributes.position;
    const road=scene.getObjectByName('Pass asphalt').geometry;
    const p=road.attributes.position;
    let worst=-Infinity,at=[],samples=0;
    // Interpolate the actual two triangles in each terrain cell, not the
    // analytical height function. Test the whole asphalt including both edges.
    const stride=221;
    for(let i=0;i<road.index.count;i+=3){
      const a=road.index.getX(i),b=road.index.getX(i+1),c=road.index.getX(i+2);
      for(let j=0;j<=16;j++)for(let k=0;k<=16-j;k++){
        const read=axis=>(p[axis](a)*(16-j-k)+p[axis](b)*j+p[axis](c)*k)/16;
        const x=read('getX'),y=read('getY'),z=read('getZ');
        if(z> -44)continue;
        const u=(x+640)/2,v=(-44-z)/2;
        const du=u-Math.floor(u),dv=v-Math.floor(v);
        const n=Math.floor(v)*stride+Math.floor(u);
        const ground=terrain.getY(n)*(1-Math.max(du,dv))+terrain.getY(n+stride+1)*Math.min(du,dv)
          +terrain.getY(n+(du>dv?1:stride))*Math.abs(du-dv);
        if(ground-y>worst){worst=ground-y;at=[x,z]}
        samples++;
      }
    }
    return {samples,worst,at};
  });
  console.log(result);
  assert.ok(result.samples>100000 && result.worst<-.01);
}finally{await browser.close()}
