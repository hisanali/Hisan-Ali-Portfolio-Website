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
      const doorMesh=f.doors.get(b.site);
      if(!doorMesh)throw Error('No sliding door');
      for(let i=0;i<20;i++)doorMesh.update(g,1/60);
      if(doorMesh.amount<.99)throw Error('Door did not open at '+b.site.def.id);
      b.light(1,12);
      if(!b.lit.visible||!b.people.visible)throw Error('Missing night scene');
      b.light(0,12);
      if(b.lit.visible||b.people.visible)throw Error('Night scene still visible in daylight');
      const v=f.visitors.get(b.site);
      const visited=new Set();
      for(let t=0;t<v.duration;t+=.1){
        v.update(t);
        if(v.y===5.4&&b.depth(v.z)<0)visited.add('balcony');
        if(v.y===9.6)visited.add('garden');
        if(v.y>0&&v.y<5.4)visited.add('stairs');
      }
      if(visited.size!==3)throw Error('Visitor missed stop at '+b.site.def.id);
      walk(door.x,1.13,0);walk(b.x(0),1.13,0);walk(b.x(0),5.7,1);
      walk(b.center,5.7,1);walk(b.center,-1.13,1);
      if(b.depth(p.z)>-.75)throw Error('Balcony blocked at '+b.site.def.id);
      for(let i=0;i<100;i++)doorMesh.update(g,1/60);
      if(doorMesh.amount>0)throw Error('Door stayed open at '+b.site.def.id);
      walk(b.center,1.1,1);walk(b.x(1),1.1,1);walk(b.x(1),5.7,2);
      walk(b.x(1),.93,1);walk(b.center,.93,1);walk(b.center,5.7,1);
      walk(b.x(0),5.7,1);walk(b.x(0),.92,0);
      if(p.shopExit||p.y!==0)throw Error('Failed to return to ground');
    }
    return [f.buildings.size,g.sites.length];
  });
  assert.equal(result[0],result[1]);
  console.log('PASS two flights up and down in',result[0],'shops');
} finally {await browser.close()}
