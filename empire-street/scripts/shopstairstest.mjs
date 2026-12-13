import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
  await page.goto((process.env.ES_URL||'http://localhost:5183/')+'?floors');
  await page.waitForFunction(()=>window.__es?.shopFloors.buildings.size);
  for(const expanded of [false,true]){
  const result=await page.evaluate(expanded=>{
    const g=window.__es,f=g.shopFloors,p=g.player;
    g.running=false;
    for(const site of g.sites){
      site.save.owned=true;
      site.save.upgrades.upperFloors=2;
      if(expanded){
        for(const station of site.def.stations)site.save.unlocked[station.id]=true;
        if(site.def.shell.expand)site.save.unlocked[site.def.shell.expand.id]=true;
      }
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
      // A cutaway must never leave customers floating above the ground.
      const visible=b.shell.visible;
      const upper=b.balcony.visible;
      b.shell.visible=b.balcony.visible=false;
      b.flights.forEach(m=>m.visible=false);
      const draw=v.draw;
      let airborne=false;
      v.draw=()=>{if(v.y>.001)airborne=true;};
      const oldX=p.x;
      p.x=b.center;
      for(let t=0;t<v.duration;t+=.2){
        v.update(t);
        f.drawVisitors({draw(){}});
      }
      if(airborne)throw Error('Visitor drawn without support at '+b.site.def.id);
      p.x=oldX;
      v.draw=draw;
      b.shell.visible=visible;b.balcony.visible=upper;
      b.flights[0].visible=true;
      const visited=new Set();
      for(let t=0;t<v.duration;t+=.1){
        v.update(t);
        if(v.y===3.8&&b.depth(v.z)<1)visited.add('dining hall');
        if(v.y===7.4)visited.add('garden');
        if(v.y>0&&v.y<3.8)visited.add('stairs');
      }
      if(visited.size!==3)throw Error('Visitor missed stop at '+b.site.def.id);
      if(Math.abs(door.x-b.x(0))<2.55)throw Error('Stair intrudes into entrance at '+b.site.def.id);
      if(b.site.def.id==='burger' && b.x(0)<b.site.x0+5)throw Error('Stairs in pickup queue');
      walk(door.x,b.approach,0);walk(b.x(0),b.approach,0);
      if(Math.abs(p.x-b.x(0))>.16)throw Error('Blocked stair approach at '+b.site.def.id);
      if(b.site.def.id==='burger'&&!expanded){
        // Approach off centre, then turn sideways on the last tread in each direction.
        walk(b.x(0)-b.side*.85,b.approach,0);
        for(const up of [true,false]){
          for(let i=0;i<180 && (up?p.y<3.77:p.y>.03);i++)frame(0,up?-b.dir:b.dir);
          for(let i=0;i<24;i++)frame(-b.side,0);
          if(f.flight!==-1||f.level!==(up?1:0))throw Error('Trapped at stair exit');
          walk(b.x(0),up?b.landing+.56:b.approach,up?1:0);
        }
      }
      walk(b.x(0),b.landing+.56,1);
      walk(b.center,b.landing+.56,1);walk(b.center,.94,1);
      if(b.depth(p.z)>1.2 || b.depth(p.z)<.5)throw Error('Dining aisle blocked at '+b.site.def.id);
      for(let i=0;i<100;i++)doorMesh.update(g,1/60);
      if(doorMesh.amount>0)throw Error('Door stayed open at '+b.site.def.id);
      walk(b.center,1.1,1);walk(b.x(1),1.1,1);walk(b.x(1),b.landing+.56,2);
      walk(b.x(1),.93,1);walk(b.center,.93,1);walk(b.center,b.landing+.56,1);
      walk(b.x(0),b.landing+.56,1);walk(b.x(0),.92,0);
      if(p.shopExit||p.y!==0)throw Error('Failed to return to ground');
    }
    return [f.buildings.size,g.sites.length];
  },expanded);
  assert.equal(result[0],result[1]);
  console.log('PASS two flights up and down in',result[0],expanded?'expanded shops':'shops');
  }
} finally {await browser.close()}
