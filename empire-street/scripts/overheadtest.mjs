import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto(new URL('?fleet=rescue',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.running);
  for(const [width,height] of [[390,844],[1366,768]]){
    await page.setViewportSize({width,height});
    const result=await page.evaluate(()=>{
      const g=window.__es,s=g.stage;
      g.running=false;
      let worst=0,rest=0,checks=0;
      for(const view of ['straight','left','right'])for(const zoom of [.85,1.28,1.8]){
        s.setView(view);s.setZoom(zoom,true);
        let x=0,z=0,y=0;
        s.snapTo(x,z);
        for(const [vx,vz] of [[0,0],[0,6],[0,-6],[18,0],[-18,0],[0,24],[0,-24],[0,0]]){
          for(let i=0;i<90;i++){
            x+=vx/60;z+=vz/60;y+=vx*.14/60;
            s.follow(x,z,1/60,y);
            s.camera.updateMatrixWorld();
            const pos=s.focus.clone().set(x,y+.6,z).project(s.camera);
            const offset=Math.max(Math.abs(pos.x),Math.abs(pos.y))*.5;
            worst=Math.max(worst,offset);
            if(i===89){
              if(!vx&&!vz)rest=Math.max(rest,offset);
              else {
                const ahead=s.focus.clone().set(x+vx,y+.6,z+vz).project(s.camera);
                if(pos.x*(ahead.x-pos.x)+pos.y*(ahead.y-pos.y)>=0)throw Error('wrong direction '+view);
              }
            }
            checks++;
          }
        }
      }
      return {worst,rest,checks,aspect:s.camera.aspect};
    });
    console.log(result);
    assert.ok(Math.abs(result.aspect-width/height)<.01);
    assert.ok(result.worst<.2 && result.rest<.01);
  }
}finally{await browser.close()}
