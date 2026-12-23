import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
 const page=await browser.newPage({hasTouch:true,viewport:{width:950,height:650}});
 page.on('pageerror',e=>console.error(e.message));
 await page.goto(new URL('?fleet=loop',process.env.ES_URL||'http://localhost:5183/').href);
 await page.waitForFunction(()=>window.__es?.running,null,{timeout:90000});
 const result=await page.evaluate(()=>{
   const g=window.__es,p=g.player,f=g.homeCars;
   const blocked=[];
   const check=(x,z,a)=>{if(!f.canDrive(x,z,a,-1))blocked.push([+x.toFixed(1),+z.toFixed(1)])};
   // Ignore live traffic for the static clearance sweep.
   const traffic=g.street.blocksVehicle;
   g.street.blocksVehicle=()=>false;
   try{
     for(const [x,side] of [[-58,-1],[474.6,1]]){
       for(let z=7;z>=-19.9;z-=.25)check(x,z,Math.PI);
       for(let a=0;a<=Math.PI/2;a+=.035)check(x+side*6.6*(Math.cos(a)-1),-19.9-6.6*Math.sin(a),Math.PI+side*a);
     }
   }finally{g.street.blocksVehicle=traffic}
   const state=[p.x,p.z,p.rot];
   const step=(y,reversing,n)=>{for(let i=0;i<n;i++)p.move(1/60,{bikeSteering:true,x:0,y,reversing},0,[],0,[],true)};
   step(1,false,40);
   const forward=p.z;
   step(-1,false,60);
   const reverse=p.z;
   step(0,true,40);
   const hold=p.z;
   step(0,false,60);
   const stopped=Math.hypot(p.vx,p.vz);
   return {forward,reverse,hold,stopped,state,blocked};
 });
 console.log(result);
 assert(result.forward<result.state[1]&&result.reverse>result.forward&&result.hold>result.reverse&&result.stopped<.001);
 assert.equal(result.blocked.length,0);
}finally{await browser.close()}
