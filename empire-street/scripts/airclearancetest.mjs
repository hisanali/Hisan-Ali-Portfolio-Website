import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
 const page=await browser.newPage();
 await page.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
 await page.waitForFunction(()=>window.__es);
 const result=await page.evaluate(async()=>{
   const {locateAirliner}=await import('/src/gfx/airport-route.ts');
   const {skylineFlight,SKYLINE}=await import('/src/config/airfield.ts');
   const g=window.__es,hub=g.international;
   g.running=false;
   const site=g.sites.find(s=>s.def.departures);
   g.save.lifetime=1e17;g.save.cash=1e15;
   if(!site.owned)site.unlock('@buy');
   g.travel('airport');
   const names=new Set(),frame={};
   // Test the actual mesh extremities at each phase of both taxi patterns.
   const jet=hub.flights[0].jet;
   const pos=jet.geometry.attributes.position;
   const points=new Map();
   for(let i=0;i<pos.count;i++){
     const x=pos.getX(i)*jet.scale.x,z=pos.getZ(i)*jet.scale.z;
     const key=Math.round(x*3)+','+Math.round(z*3);
     points.set(key,[x,z]);
   }
   const buildings=[
    ['Terminal',485,525,-14.6,0],['Bridge',521,524,-18.7,-14],
    ['West blocks',310,446,-46.5,-37],['Hangar',565,589,-97,-81],
    ['Tower',548,554,-91,-85],['East towers',412,468,-109,-90],
   ];
   function verify(x,z,angle,t){
     const c=Math.cos(angle),s=Math.sin(angle);
     for(const [name,left,right,back,front] of buildings){
       if(x<left-22||x>right+22||z<back-22||z>front+22)continue;
       for(const [px,pz] of points.values()){
         const a=x+c*px+s*pz,b=z+c*pz-s*px;
         if(a>left&&a<right&&b>back&&b<front)throw Error(name+' '+[a,b,t]);
       }
     }
   }
   for(let j=0;j<1500;j++){
     const f=skylineFlight(j/10);
     locateAirliner(f.t,frame);
     site.placePlane(frame,f.t,f.destination);
     names.add(site.plane.name);
     if(site.plane.name!==f.aircraft)throw Error('Wrong plane at gate');
     verify(SKYLINE.lotX+frame.x,frame.z,frame.yaw,f.t);
   }
   Object.assign(g.player,{x:579,z:-4});
   let gap=Infinity;
   for(let j=0;j<2880;j++){
     hub.update(j/10);
     const active=hub.flights.filter(f=>f.jet.visible);
     for(const [i,{jet}] of active.entries()){
       names.add(jet.name);
       verify(jet.position.x,jet.position.z,jet.rotation.y,j/10);
       for(const other of active.slice(i+1))gap=Math.min(gap,jet.position.distanceTo(other.jet.position));
     }
   }
   return {names:[...names],gap,points:points.size};
 });
 console.log(result);
 assert.equal(result.names.length,6);
 assert(result.gap>33);
}finally{await browser.close()}
