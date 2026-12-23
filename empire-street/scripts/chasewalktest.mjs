import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({viewport:{width:1200,height:800}});
  await page.goto((process.env.ES_URL||'http://localhost:5183/')+'?floors=terrace');
  await page.waitForFunction(()=>window.__es?.shopFloors.buildings.size);
  await page.evaluate(()=>{
    const g=window.__es;
    g.running=false;
    g.setView('chase');
    Object.assign(g.player,{x:5,z:8,y:0,rot:Math.PI,vx:0,vz:0});
    g.stage.snapTo(5,8);
  });
  const step=()=>page.evaluate(()=>{
    const g=window.__es;
    for(let i=0;i<12;i++){g.input.update();g.movePlayer(1/60);g.stage.followBehind(g.player,1/60,g.playerObstacles(),g.homeCars);}
    return [g.player.x,g.player.z,g.player.rot];
  });
  const start=await step();
  await page.keyboard.down('d');
  // Kit walks at 2.02 m/s. Hold until the same half-metre checkpoint.
  await step();
  const turned=await step();
  assert.ok(turned[0]>start[0]+.5 && Math.abs(turned[1]-start[1])<.001);
  assert.notEqual(turned[2],start[2]);
  await page.keyboard.up('d');
  await page.keyboard.down('w');
  const walked=await step();
  assert.notDeepEqual(walked.slice(0,2),start.slice(0,2));
  await page.keyboard.up('w');
  assert.deepEqual(await step(),walked);
  await page.keyboard.down('a');
  await step();
  await page.keyboard.up('a');
  for(const shift of ['ShiftLeft','ShiftRight']){
    await page.keyboard.down('d');
    await step();
    const speed=()=>page.evaluate(()=>Math.hypot(window.__es.player.vx,window.__es.player.vz));
    await step();
    const walk=await speed();
    await page.keyboard.down(shift);
    await step();
    assert.ok(await speed()>walk*1.55);
    await page.keyboard.up(shift);
    await step();
    assert.ok(Math.abs(await speed()-walk)<.4);
    await page.keyboard.up('d');
    await step();
    assert.equal(await speed(),0);
  }
  console.log('PASS both Shift keys sprint, release to walk and stop');
  const result=await page.evaluate(()=>{
    const g=window.__es,p=g.player,s=g.stage,f=g.shopFloors,b=[...f.buildings.values()][0];
    g.running=false;
    g.setView('chase');
    const dt=1/60;
    const update=()=>{
      g.input.update();g.movePlayer(dt);
      s.followBehind(p,dt,f.cameraWalls()??g.playerObstacles(),g.homeCars);
    };
    Object.assign(p,{x:5,z:8,y:0,rot:Math.PI,vx:0,vz:0});
    s.snapTo(p.x,p.z);
    update();
    const angle=s.yaw;
    for(const key of ['d','a','w','s']){
      const x=p.x,z=p.z;
      g.input.keys.add(key);
      for(let i=0;i<104;i++){
        update();
        if(Math.abs(angle-s.yaw)>.001)throw Error('Held '+key+' turned camera');
      }
      const dx=p.x-x,dz=p.z-z;
      const distance=({d:dx,a:-dx,w:-dz,s:dz})[key];
      if(distance<2.8 || Math.abs(Math.hypot(dx,dz)-distance)>.001)throw Error('Wrong direction '+key+' '+[dx,dz]);
      g.input.keys.clear();
      for(let i=0;i<10;i++)update();
      if(Math.hypot(p.x-x-dx,p.z-z-dz)>.001)throw Error('Walk drift after release');
    }
    g.input.keys.add('w');g.input.keys.add('d');
    const x=p.x,z=p.z;
    for(let i=0;i<48;i++)update();
    if(Math.abs(p.x-x+p.z-z)>.01||p.x-x<.7)throw Error('Diagonal drift');
    g.input.keys.clear();g.input.keys.add('w');
    Object.assign(p,{x:b.x(0),z:-1,y:0,rot:Math.PI,vx:0,vz:0});
    s.snapTo(p.x,p.z);
    let dy=0,dyaw=0;
    for(let i=0;i<400;i++){
      const yaw=s.yaw,y=p.y;
      update();
      if(i)dyaw=Math.max(dyaw,Math.abs(s.yaw-yaw));
      dy=Math.max(dy,Math.abs(p.y-y));
      if(f.level===1)break;
    }
    g.input.keys.clear();
    for(let i=0;i<30;i++)update();
    g.render(dt,16);
    if(f.level!==1 || !s.behind || dy>.11 || dyaw>.02)throw Error('Stair camera '+[f.level,s.behind,dy,dyaw]);
    return [p.x,p.z,s.yaw,s.pitch];
  });
  await page.mouse.move(430,405);await page.mouse.down();await page.mouse.move(580,476,{steps:8});await page.mouse.up();
  const end=await page.evaluate(()=>{const g=window.__es;g.render(1/60,16);return [g.player.x,g.player.z,g.stage.yaw,g.stage.pitch]});
  assert.deepEqual(result.slice(0,2),end.slice(0,2));
  assert.ok(Math.abs(end[2]-result[2])>.75 && Math.abs(end[3]-result[3])>.03);
  console.log('PASS screen-relative WASD and release, continuous stair camera and mouse orbit');
  const jitter=await page.evaluate(()=>{
    const g=window.__es,s=g.stage,p=g.player;
    const measure=paced=>{
      g.intervals.fill(1/60);
      Object.assign(p,{x:5,z:8,y:0,rot:Math.PI,vx:0,vz:0});
      s.snapTo(5,8);
      const samples=[];
      for(let i=0;i<120;i++){
        const ms=i%2 ? 25 : 1000/120;
        const dt=paced?g.pacedDelta(ms):ms/1000;
        const z=s.camera.position.z;
        p.z-=4*dt;
        s.followBehind(p,dt,[{x0:4.8,x1:5.2,z0:8.2,z1:8.6}],g.homeCars);
        if(i>40)samples.push(z-s.camera.position.z);
      }
      return Math.max(...samples)-Math.min(...samples);
    };
    return [measure(false),measure(true)];
  });
  assert.ok(jitter[1]<jitter[0]*.3);
  console.log('PASS uneven-frame camera step spread',jitter);
  await page.goto((process.env.ES_URL||'http://localhost:5183/')+'?fleet=bus');
  await page.waitForSelector('.home-car-action:not([hidden])');
  await page.keyboard.press('f');
  await page.waitForFunction(()=>window.__es.player.carSeat==='driver',null,{timeout:2500});
  await page.keyboard.press('f');
  await page.waitForFunction(()=>!window.__es.player.carSeat,null,{timeout:2500});
  await page.evaluate(()=>{
    const g=window.__es,s=g.stage,p=g.player;
    g.running=false;
    const bus=[...g.homeCars.cars.values()].find(c=>c.bay==='bus'||c.label.textContent==='Bus');
    if(!bus)throw Error('Missing bus');
    const {x,z}=bus;
    Object.assign(p,{x,y:0,z:z-2.5});
    s.camera.position.set(x,2.5,z+3);
    g.homeCars.clearSightline();
    if(bus.mesh.visible)throw Error('Bus blocks camera');
    g.save.settings.bikeSpeed=100; // Exercise full-speed steering.
    s.render(16,1/60);
    if(!bus.mesh.visible)throw Error('Bus visibility lost');
    Object.assign(p,{x:6,z:8,rot:Math.PI/2,vx:0,vz:0});
    s.snapTo(p.x,p.z);
    g.render(1/60,16);
    if(!g.homeCars.button.hidden)throw Error('Expected open road');
  });
  await page.keyboard.press('f');
  await page.keyboard.down('w');
  const ride=()=>page.evaluate(()=>{
    const g=window.__es,p=g.player,s=g.stage;
    if(!p.cycling)throw Error('F failed to mount');
    for(let i=0;i<45;i++){
      g.input.update();
      p.move(1/60,Object.assign(g.input,{bikeSteering:g.input.keyboardTravel}),0,[],s.yaw,[],p.bikeSelected,g.save.settings.bikeSpeed/100);
      s.followBehind(p,1/60,[],g.homeCars);
    }
    return [p.rot,Math.hypot(p.vx,p.vz),s.yaw];
  });
  await ride();
  const cruise=await ride();
  assert.ok(cruise[1]>11);
  await page.keyboard.down('d');
  const curve=await ride();
  assert.ok(curve[0]<cruise[0]-.5);
  await page.keyboard.up('d');
  const straight=await ride();
  assert.ok(Math.abs(straight[0]-curve[0])<.1);
  assert.ok(Math.abs((await ride())[0]-straight[0])<.001);
  await page.keyboard.up('w');
  await page.keyboard.press('f');
  assert.ok(await page.evaluate(()=>!window.__es.player.cycling));
  const parked=await page.evaluate(()=>{
    const g=window.__es,b=g.parkedBike;
    if(!b||Math.hypot(g.player.x-b.x,g.player.z-b.z)<.4)throw Error('Bike not parked beside player');
    g.render(1/60,16);
    if(g.chars.meshes.get('bicycle').count!==1)throw Error('Parked bike missing');
    return [b.x,b.z];
  });
  await page.keyboard.press('f');
  assert.deepEqual(await page.evaluate(()=>{
    const g=window.__es;
    if(!g.player.cycling||g.parkedBike)throw Error('Bike did not remount');
    return [g.player.x,g.player.z];
  }),parked);
  console.log('PASS F bus entry/exit, camera obstruction and bicycle controls',cruise[1]);
  const phone=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
  await phone.goto((process.env.ES_URL||'http://localhost:5183/')+'?floors=terrace&behind');
  await phone.waitForFunction(()=>window.__es?.stage.behind);
  await phone.evaluate(()=>{
    const g=window.__es,s=g.stage,p=g.player,el=document.querySelector('#game');
    g.running=false;
    // Start on the open lane, beyond the parked car at (12,3.55).
    p.z=8.5;
    const touch=(type,id,x,y)=>el.dispatchEvent(new PointerEvent('pointer'+type,{bubbles:true,pointerType:'touch',pointerId:id,clientX:x,clientY:y,button:0}));
    const advance=()=>{
      g.input.update();g.movePlayer(1/60);
      s.followBehind(p,1/60,g.playerObstacles(),g.homeCars);
    };
    advance();
    const yaw=s.yaw,pitch=s.pitch,startX=p.x,startZ=p.z;
    touch('down',1,65,480);
    touch('move',1,118,480);
    for(let i=0;i<80;i++)advance();
    if((p.x-startX)*Math.cos(yaw)-(p.z-startZ)*Math.sin(yaw)<1.6)throw Error('Left thumb failed to walk right');
    if(Math.abs(s.yaw-yaw)>.001||Math.abs(s.pitch-pitch)>.001||g.input.x<.6)throw Error('Automatic camera swing');
    touch('down',2,248,430);touch('move',2,331,418);
    advance();
    if(Math.abs(s.yaw-yaw)<.4||g.input.x<.6)throw Error('Dual touch');
    const locked=s.yaw,x=p.x,z=p.z;
    touch('up',2,331,418);touch('move',1,65,425);
    for(let i=0;i<90;i++)advance();
    if(-(p.x-x)*Math.sin(locked)-(p.z-z)*Math.cos(locked)<1.5)throw Error('Forward drag failed after rotating');
    touch('up',1,65,425);
    for(let i=0;i<45;i++)advance();
    if(Math.hypot(p.vx,p.vz)>.01||Math.abs(s.yaw-locked)>.001||g.input.y!==0)throw Error('Release drift');
  });
  console.log('PASS mobile two-thumb movement, fixed pitch and no recenter on release');
} finally {await browser.close()}
