import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
  await page.goto((process.env.ES_URL||'http://localhost:5183/')+'?floors');
  await page.waitForFunction(()=>window.__es?.shopFloors.buildings.size);
  const result=await page.evaluate(()=>{
    const g=window.__es,f=g.shopFloors,p=g.player;
    g.running=false;
    for(const site of g.sites){
      site.save.owned=true;
      site.save.upgrades.upperFloors=2;
      site.rebuildShell();
    }
    g.rebuildCollision();
    f.update(0);
    for(const b of f.buildings.values()){
      const door=b.site.doorFront();
      Object.assign(p,door,{y:0,vx:0,vz:0});
      function frame(x,y){
        g.input.x=x;g.input.y=y;
        const prev=p.y;
        g.movePlayer(1/60);
        if(Math.abs(p.y-prev)>.2)throw Error('Height jumped at '+b.site.def.id);
      }
      function walk(x,depth,level){
        const z=b.front+b.dir*depth;
        for(let i=0;i<420;i++){
          const dx=x-p.x,dz=p.z-z;
          if(Math.hypot(dx,dz)<.07)break;
          frame(Math.sign(dx)*Math.min(1,Math.abs(dx)*3),Math.sign(dz)*Math.min(1,Math.abs(dz)*3));
        }
        for(let i=0;i<25;i++)frame(0,0);
        if(f.level!==level||f.flight>=0)throw Error(b.site.def.id+' expected landing '+level+' at '+[x,z]+' got '+[p.x,p.y,p.z]);
      }
      walk(door.x,1.13,0);walk(b.x(0),1.13,0);walk(b.x(0),5.7,1);
      walk(b.center,5.7,1);walk(b.center,1.1,1);walk(b.x(1),1.1,1);walk(b.x(1),5.7,2);
      walk(b.x(1),.93,1);walk(b.center,.93,1);walk(b.center,5.7,1);
      walk(b.x(0),5.7,1);walk(b.x(0),.92,0);
      if(p.shopExit||p.y!==0)throw Error('Failed to return to ground');
    }
    return [f.buildings.size,g.sites.length];
  });
  assert.equal(result[0],result[1]);
  console.log('PASS two flights up and down in',result[0],'shops');
} finally {await browser.close()}
