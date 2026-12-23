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
      s.setView('straight');
      s.setZoom(1.28,true);
      const samples=[];
      for(const fps of [30,60,120]){
        let x=0,z=0;
        s.snapTo(x,z);
        const step=(vx,vz)=>{
          x+=vx/fps;z+=vz/fps;
          s.follow(x,z,1/fps,0);
          return s.focus.x-x;
        };
        for(let i=0;i<fps;i++)step(18,0);
        const lead=s.focus.x-x;
        const firstShift=(lead-step(-18,0))/lead;
        let peak=firstShift,prev=s.focus.x-x;
        for(let i=1;i<fps;i++){
          const next=step(-18,0);
          if(next>prev+.0001||next< -lead*1.02)throw Error('Reversal overshoot');
          peak=Math.max(peak,(prev-next)/lead);
          prev=next;
        }
        // Follow a tight 180-degree bend at constant speed.
        for(let i=0;i<=2*fps;i++){
          const a=Math.PI*i/(2*fps);
          step(-18*Math.cos(a),18*Math.sin(a));
        }
        const exit=(s.focus.x-x)/lead;
        for(let i=0;i<fps;i++)step(0,0);
        samples.push({fps,firstShift,peak,exit,rest:Math.hypot(s.focus.x-x,s.focus.z-z)/lead});
      }
      return samples;
    });
    console.log(width,result);
    for(const r of result){
      assert.ok(r.exit>.85 && r.rest<.05);
      assert.ok(r.firstShift<.1 && r.peak*r.fps<8);
    }
  }
}finally{await browser.close()}
