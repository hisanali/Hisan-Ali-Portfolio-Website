import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit,chromium,devices}=createRequire(import.meta.url)('playwright');
// ES_BROWSER=chromium runs the same walk where WebKit is not installed.
const browser=process.env.ES_BROWSER==='chromium'
  ? await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
  : await webkit.launch();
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
        for(let i=0;i<1200;i++){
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
  // Each kind of business gets its own upstairs room: only restaurants keep the dining hall.
  const rooms=await page.evaluate(()=>{
    const g=window.__es,f=g.shopFloors,p=g.player,out={};
    for(const b of f.buildings.values()){
      const s=b.site,id=s.def.id,room=b.upper;
      f.site=s;f.level=1;f.flight=-1;f.showRoom(s,1);
      p.shopExit={...s.doorFront(),y:0,stride:0};
      p.x=b.center+b.tables[0]+.1;p.z=b.front+b.dir*2.2;p.y=3.8;p.sitting=false;
      let sat=false,stood=false;
      if(f.diningSeat()){
        f.dine();sat=p.sitting;
        f.dine();g.input.x=g.input.y=0;
        for(let i=0;i<30;i++)f.move(1/60);
        stood=!p.sitting&&f.level===1&&p.y===3.8;
      }
      f.leaveForTravel();
      out[id]={kind:room.kind,facade:room.facade,open:room.open,roof:room.roof,south:!!s.south,x:s.x0,seats:room.seats,name:room.room,sat,stood,sign:!!b.roomSign};
    }
    return out;
  });
  const dining=['burger','coffee','pizza','bakery','noodles','boba','icecream'];
  const expect={supermarket:'market',fashion:'boutique',mall:'boutique',electronics:'showroom',furniture:'showroom',cinema:'screening',
    gym:'fitness',arcade:'arcade',hotel:'suite',carwash:'workshop',petrol:'workshop',factory:'workshop',warehouse:'storage',airport:'terminal'};
  const openFronts=['loggia','terrace','glazed','industrial','marquee'];
  for(const [id,r] of Object.entries(rooms)){
    if(dining.includes(id))assert.equal(r.kind,'dining',id+' keeps its dining hall');
    else{
      assert.equal(r.kind,expect[id],id+' upstairs room');
      assert.notEqual(r.facade,'loggia',id+' must not reuse the restaurant loggia');
    }
    // Every front but the arched loggia names its room; a front is either open to the street or walled in.
    assert.equal(r.sign,r.facade!=='loggia',id+' room plate');
    assert.equal(r.open,openFronts.includes(r.facade),id+' open or closed front');
    // You can only sit where the room has seats, and you always get back up.
    assert.equal(r.sat,!!r.seats,id+' seating');
    if(r.seats)assert.ok(r.stood,id+' stand up');
  }
  // The street must not read as one building repeated: many fronts and roofs, open and closed storeys,
  // and no two neighbours on the same side of the road with the same front.
  const all=Object.values(rooms);
  assert.ok(new Set(all.map(r=>r.facade)).size>=11,'at least eleven different fronts');
  assert.ok(new Set(all.map(r=>r.roof)).size>=9,'at least nine different roofs');
  assert.ok(new Set(dining.map(id=>rooms[id].facade)).size>=4,'restaurants do not share one front');
  assert.ok(all.filter(r=>!r.open).length>=9,'many second floors are closed in');
  assert.ok(all.filter(r=>r.open).length>=6,'some second floors stay open');
  for(const south of [false,true]){
    const row=Object.entries(rooms).filter(([,r])=>r.south===south).sort((a,b)=>a[1].x-b[1].x);
    for(let i=1;i<row.length;i++){
      assert.notEqual(row[i][1].facade,row[i-1][1].facade,row[i-1][0]+' and '+row[i][0]+' are neighbours with the same front');
      assert.ok(row[i][1].roof!==row[i-1][1].roof,row[i-1][0]+' and '+row[i][0]+' are neighbours with the same roof');
    }
  }
  assert.equal(Object.keys(rooms).length,dining.length+Object.keys(expect).length);
  assert.ok(new Set(Object.values(rooms).map(r=>r.name)).size>=11,'upstairs rooms are named for the business');
  console.log('PASS upstairs rooms match the business in',Object.keys(rooms).length,'shops;',new Set(all.map(r=>r.facade)).size,'fronts,',new Set(all.map(r=>r.roof)).size,'roofs,',all.filter(r=>!r.open).length,'closed in');
} finally {await browser.close()}
