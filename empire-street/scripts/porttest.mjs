import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
 const p=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[],centres=new Set();
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(new URL('?floors=flats',process.env.ES_URL||'http://localhost:5183/').href);
 await p.waitForFunction(()=>window.__es);
 const names=['Singapore','Malé','Dubai','Seabrook Bay','Juniper Isle','Cedar Harbour'];
 for(const [i,name] of names.entries()){
   const [pos,aircraft]=await p.evaluate(({i,name})=>{
     const g=window.__es,f=g.flight;
     g.running=false;
     g.player.aboard=true;
     f.destination=name;
     f.route=i<3?{index:i,takeoff:0}:undefined;
     f.land();
     f.clock=4.7;
     f.update(40,.01);
     g.stage.snapTo(f.focus.x,f.focus.z);
     for(let n=0;n<45;n++)g.stage.follow(f.focus.x,f.focus.z,1/30,f.focus.y,'scope');
     g.render(.016,16);
     return [f.isle.position.toArray().join(','),f.jet.name];
   },{i,name});
   assert.equal(aircraft,['Meridian','Lagoon','Sirocco','Mariner','Azalea','Summit'][i]);
   centres.add(pos);
   assert.equal(centres.size,i+1);
   if(process.argv[2])await p.screenshot({path:process.argv[2]+'/'+i+'.jpg'});
   assert.deepEqual(await p.evaluate(()=>{
     const g=window.__es,f=g.flight,p=g.player;
     f.disembark();
     const {x,z,a,b}=f.port;
     const gate=f.atSteps();
     const wall=f.obstacles.some(r=>r.x0<=x+4.1&&r.x1>=x+4.1&&r.z0<=z+3&&r.z1>=z+3);
     p.x=x+7;p.z=z+4.8;
     const desk=f.atDepartureDesk();
     p.x=x;p.z=z+40;
     f.update(40,.016);
     const shore=Math.abs(p.z-z-.5-b)<.001;
     f.home();
     return [gate,desk,wall,shore,p.aboard];
   }),[true,true,true,true,false]);
   console.log(name,pos,'passed');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
