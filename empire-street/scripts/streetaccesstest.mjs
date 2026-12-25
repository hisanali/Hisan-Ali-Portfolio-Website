// Exercise open land with the actual player controls, plus the physical surfaces at the routes.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const browser = await webkit.launch();
try {
  const page = await browser.newPage({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(new URL('?world=street', process.env.ES_URL ?? 'http://localhost:5183/').href);
  await page.locator('.boot-play').click();
  await page.waitForFunction(() => window.__es?.running);
  const checks = await page.evaluate(() => {
    const g = window.__es, h = g.homeCars, p = g.player, results = [];
    g.running = false;
    g.persist = () => {};
    g.save.flags['@serve'] = true;
    g.street.update(0, 301);
    for (const name of ['carwash','petrol','cinema','gym']) g.sites.find(s => s.def.id === name).unlock('@buy', true);
    for (const id of ['plot','ground','garden','pool','garage','car']) g.home.build(id);
    g.rebuildCollision();
    h.render();
    const car = h.cars.get(1), yaw = g.stage.yaw, dt = 1/60;
    function stick(dx, dz) {
      g.input.x = dx*Math.cos(yaw) - dz*Math.sin(yaw);
      g.input.y = -dx*Math.sin(yaw) - dz*Math.cos(yaw);
    }
    function start(x, z, dx, dz, drive) {
      Object.assign(car, {x: drive ? x : -10, z: drive ? z : -7.8, rot: Math.atan2(dx,dz), driving: drive});
      h.speed = 0; h.reversing = h.parking = false;
      Object.assign(p, {x,z,vx:0,vz:0,waterPose:undefined,restSpot:undefined,carSeat:undefined});
    }
    // No repositioning between the points of a route. Slow before each turn like a driver would.
    function follow(name, points, drive) {
      const [[sx,sz],[tx,tz]] = points;
      start(sx,sz,tx-sx,tz-sz,drive);
      const actor = drive ? car : p;
      for (const [x,z] of points.slice(1)) {
        for (let i=0; i<(drive?1200:3000); i++) {
          const dx=x-actor.x, dz=z-actor.z, distance=Math.hypot(dx,dz);
          if (distance < (drive ? .44 : .16)) break;
          const power = drive ? Math.min(.48,Math.max(.13,distance*.17)) : 1;
          stick(dx/distance*power,dz/distance*power);
          g.movePlayer(dt);
        }
        if (Math.hypot(x-actor.x,z-actor.z) > (drive ? .48 : .19))
          throw Error(name+' stopped at '+JSON.stringify([actor.x,actor.z])+' approaching '+JSON.stringify([x,z]));
      }
      results.push(name);
    }
    for (const drive of [true,false]) for (const z of [29,53]) {
      follow((drive?'drive':'walk')+' Southside to East Bay via '+z,[[603,z],[640,z],[640,8.5],[660,8.5]],drive);
    }
    g.street.crossing(2,p);
    for(const drive of [false,true]){
      for(const x of [-34,46])follow('Market loop '+x+' '+drive,[[x-1,53],[x-1,65],[x,78],[6,78]],drive);
      follow('Sakura crossing '+drive,[[6,53],[6,90],[6,110]],drive);
    }
    const local=g.stage.scene.getObjectByName('Sakura local');
    const arms=g.stage.scene.getObjectByName('Sakura Crossing').children.filter(m=>m.name==='Sakura barrier');
    if(arms.length!==4)throw Error('missing crossing arm');
    for(let frame=0;frame<=26*30;frame++){
      const t=frame/30;
      g.street.crossing(t,p);
      for(const arm of arms){
        const positions=arm.geometry.getAttribute('position');
        const {sin,cos}=Math, angle=arm.rotation.z;
        let low=Infinity,high=-Infinity;
        for(let j=0;j<positions.count;j++){
          const y=arm.position.y+positions.getX(j)*sin(angle)+positions.getY(j)*cos(angle);
          low=Math.min(y,low);high=Math.max(y,high);
        }
        if(low<.8||high>4.8||(t>=6&&t<=13&&high>1)||(t<4&&high<4.5))
          throw Error('Sakura arm height '+[t,low,high]);
      }
    }
    results.push('all four barriers clear pavement and wires throughout the cycle');
    g.street.crossing(10,p);
    if(!local.visible||h.canDrive(6,96.12,0,1))throw Error('Sakura gate interlock');
    g.street.crossing(31.5,{x:6,z:99});
    g.street.crossing(36,p);
    if(local.visible)throw Error('train entered occupied crossing');
    g.street.crossing(62,p);
    if(!local.visible)throw Error('next train did not resume');
    g.street.crossing(70,p);
    const route = [[-36,6.8],[-64,6.8],[-89,6.8],[-110,6.8],[-137,6.8],[-149,6.8]];
    for (const drive of [true,false]) {
      follow((drive?'drive':'walk')+' up Pine Ridge',route,drive);
      if (drive && Math.abs(p.y-7.88)>.03) throw Error('car below ridge');
      follow((drive?'drive':'walk')+' back to town',[...route].reverse(),drive);
    }
    // Test fixed geometry without freezing an unrelated vehicle in the lane.
    for(const c of g.stage.scene.children)if(c.name==='North Highway traffic')c.visible=false;
    for(const drive of [true,false]){
      follow('corniche east '+drive,[[217,-28.4],[267,-28.4],[322,-28.4]],drive);
      follow('corniche west '+drive,[[322,-24.6],[267,-24.6],[217,-24.6]],drive);
    }
    for (const [label,x] of [['west',244.1],['central',267],['east',288.25]]) {
      for (const drive of [false,true]) {
        const mode = drive ? 'drive' : 'walk';
        follow(mode+' '+label+' beach, round trip',[[x,6.7],[x,-39],[x,-18],[x,6.7]],drive);
      }
    }
    for (const [label,startX,endX] of [['west',239,249],['east',305,296]])
      for (const drive of [false,true])
        follow((drive?'drive':'walk')+' along '+label+' shore',[[startX,-18],[endX,-18]],drive);
    follow('turn from eastbound traffic onto west beach approach',
      [[232.5,6.8],[239,6.8],[242.3,5.2],[244.1,2],[244.1,-16]],true);
    follow('turn from westbound traffic onto east beach approach',
      [[301,10.25],[294.5,10.25],[290.5,8.1],[288.25,4.8],[288.25,-16]],true);
    follow('drive-through window and rear alley',[[-2.8,6.8],[-2.8,-7.6],[-2.8,-17.5],[-12,-17.5]],true);
    for (const id of ['carwash','petrol']) {
      const site = g.sites.find(s => s.def.id === id);
      for (const lane of site.def.shell.lanes) {
        const x=site.x0+lane;
        follow(id+' lane '+lane,[[x,6.8],[x,-17]],true);
      }
    }
    follow('opposite sidewalk into garden',[[26,11.8],[26,16.4],[26,27.25]],true);
    for (const drive of [false,true]) follow(drive ? 'drive into Windward Kite Meadow' : 'walk to the kite cart',
      [[199.5,6.8],[199.5,16.4],[199.5,25.3],[199.5,30.5]],drive);
    follow('walk across the street and onto the Lily Landing pier',[[225.55,6.8],[225.55,16.4],[225.55,27],[225.55,31.28]],false);
    follow('drive to the Lily Landing bank',[[225.55,6.8],[225.55,16.4],[225.55,25.6]],true);
    follow('a car saved on the former lawn can drive back onto land',[[227.6,35.2],[237.6,35.2],[239.2,35.2]],true);
    g.street.update(0, 481);
    follow('walk through the International Hub along the sidewalk and onto the viewing terrace',[[465,1.7],[480.8,1.7],[480.8,-14.55]],false);
    follow('drive the airport drop-off along the near side of the road',[[469,6.8],[480.8,6.8],[496,6.8]],true);
    follow('walk from the cinema crossing to the portrait marks',[[250.95,6.8],[250.95,16.4],[250.95,33.6],[254.61,33.6]],false);
    follow('drive up beside the open-air camera studio',[[250.95,6.8],[250.95,16.4],[250.95,31.4]],true);
    follow('open lawn beyond old garden edge',[[91.8,28],[91.8,38],[96.5,38]],true);
    const shop = g.sites.find(s => s.def.id === 'coffee');
    const block = (name,x,z,rot=0) => {
      start(0,7,0,1,true);
      if (h.canDrive(x,z,rot,1)) throw Error(name+' accepted a car');
      results.push(name);
    };
    block('shop facade and interior',shop.x0 + shop.def.shell.door[0]+1,-2);
    block('shop rear base',shop.x0+5,-shop.depth-2);
    block('pool',-33,-8.8);
    block('Lily Landing open pond',227.6,35.2);
    block('Sunprint camera tripod',254.8,37);
    for(const drive of [false,true]){
      follow('west beach '+drive,[[110,-58],[150,-58],[190,-58]],drive);
      follow('east beach '+drive,[[312,-58],[345,-58],[380,-58]],drive);
    }
    block('west sea',145,-69);
    block('east sea',333,-69);
    block('open water',275,-69);
    block('family picnic',258.2,-63.1);
    block('beach bench',273.8,-63.5);
    const spare = [...h.cars.values()].find(c => c.owner!==1 && c.mesh.visible);
    block('other car',spare.x,spare.z);
    // The west end face is visible in the reported view. It must reach the ground beneath
    // the overhang, even on unopened lots and on the low rooftop terraces at the beach.
    let foundations = 0;
    for (const site of g.sites) {
      const group = site.shell.group;
      const hasUpperFloor = group.getObjectByName('apartment-windows') ||
        (site.def.district === 'beach' && site.owned);
      if (!hasUpperFloor) continue;
      let supported = false;
      group.traverse(obj => {
        const attr = obj.geometry?.attributes.position;
        if (!attr || supported) return;
        let foot=Infinity, head=-Infinity;
        for (let i=0; i<attr.count; i++) {
          if (Math.abs(attr.getX(i)+.3)>.008 || attr.getZ(i)>-site.depth-2.9) continue;
          foot=Math.min(foot,attr.getY(i)); head=Math.max(head,attr.getY(i));
        }
        supported = foot<=-.1 && head>=3.39;
      });
      if (!supported) throw Error('Unsupported upper storey at '+site.def.name);
      foundations++;
    }
    if (foundations < 10) throw Error('Upper-storey coverage missing: '+foundations);
    results.push(foundations+' grounded rear elevations');
    const paving = [];
    g.stage.scene.traverse(obj => { if (obj.name==='Interlocking garden paving') {
      obj.geometry.computeBoundingBox();
      paving.push({b:obj.geometry.boundingBox,canvas:obj.material.map.image});
    }});
    function paved(x,z) {
      return paving.some(({b,canvas}) => {
        if (x<b.min.x || x>=b.max.x || z<b.min.z || z>=b.max.z) return false;
        const u=(x-b.min.x)/(b.max.x-b.min.x), v=(z-b.min.z)/(b.max.z-b.min.z);
        return canvas.getContext('2d').getImageData(Math.floor(u*canvas.width),Math.floor(v*canvas.height),1,1).data[3]>127;
      });
    }
    for (const [x,z] of [[-14.2,18.6],[-14.2,21.4],[-9.4,22.4],[-7.6,22.4],[-14.6,23.25],[8.8,35.5],[75,36.25],[34,35],[56,35.6]])
      if (paved(x,z)) throw Error('Paving under a garden activity at '+[x,z]);
    for (const [x,z] of [[26,20.7],[26,26.35],[70,26.35],[-11.8,25.7],[15,27.25],[26,-1.15]])
      if (!paved(x,z)) throw Error('Missing interlock on path at '+[x,z]);
    const sand = g.stage.scene.getObjectByName('Playground sand');
    const triangles = sand.geometry, positions = triangles.attributes.position, indices = triangles.index;
    function onSand(x,z) {
      const cross = (a,b) => (positions.getX(b)-positions.getX(a))*(z-positions.getZ(a))
        - (positions.getZ(b)-positions.getZ(a))*(x-positions.getX(a));
      for (let i=0; i<indices.count; i+=3) {
        const [a,b,c] = [i,i+1,i+2].map(v => indices.getX(v));
        const sides = [cross(a,b),cross(b,c),cross(c,a)];
        if (sides.every(v => v<=0) || sides.every(v => v>=0)) return true;
      }
      return false;
    }
    for (const [x,z] of [[-14.2,18.6],[-14.2,21.4],[-9.4,22.4],[-7.6,22.4],[-14.6,23.25]]) {
      if (!onSand(x,z)) throw Error('Missing play sand at '+[x,z]);
    }
    for (const [x,z] of [[0,27.25],[71,27.25],[9,29],[26,29],[55,29],[70,29]])
      if (!paved(x,z)) throw Error('Pavers stop at the cycle lane: '+[x,z]);
    results.push('interlock on paths and cycle crossings, sand under play equipment and grass at activity areas');
    const land = g.stage.scene.getObjectByName('Beach approaches and alley shoulders');
    const surf = g.stage.scene.getObjectByName('Beach sand and surf');
    const join = mesh => {
      const {position, color} = mesh.geometry.attributes, edge = [];
      for (let i=0; i<position.count; i++) if (Math.abs(position.getZ(i)+63.8)<.001)
        edge.push([position.getX(i),position.getY(i),color.getX(i),color.getY(i),color.getZ(i)]);
      return edge.sort((a,b)=>a[0]-b[0]);
    };
    // Sample the highest triangle at the former square joins. A lower asphalt face
    // can let a triangular patch of sand show through even when movement still works.
    const ground=land.geometry, pos=ground.attributes.position, rgb=ground.attributes.color;
    function topMaterial(x,z,elevation=false) {
      let top=-Infinity, hex=-1;
      for (let i=0;i<ground.index.count;i+=3) {
        const a=ground.index.getX(i), b=ground.index.getX(i+1), c=ground.index.getX(i+2);
        const ax=pos.getX(a), az=pos.getZ(a), bx=pos.getX(b)-ax, bz=pos.getZ(b)-az;
        const cx=pos.getX(c)-ax, cz=pos.getZ(c)-az, area=bx*cz-bz*cx;
        if (Math.abs(area)<1e-8) continue;
        const u=((x-ax)*cz-(z-az)*cx)/area, v=(bx*(z-az)-bz*(x-ax))/area;
        if (u<0 || v<0 || u+v>1) continue;
        const y=(1-u-v)*pos.getY(a)+u*pos.getY(b)+v*pos.getY(c);
        if (y<=top) continue;
        top=y;
        const color=g.stage.sun.color.clone().fromBufferAttribute(rgb,a);
        if (!color.equals(g.stage.sun.color.clone().fromBufferAttribute(rgb,b)) ||
          !color.equals(g.stage.sun.color.clone().fromBufferAttribute(rgb,c)))
          throw Error('Terrain finish interpolates across a material boundary at '+[x,z]);
        hex=color.getHex();
      }
      return elevation ? top : hex;
    }
    for (const x of [230.5,233,234.43,235.57,237.6,305.3,306.5,307.8])
      for (const z of [-13.9,-15.75,-17.53,-18.55])
        if (topMaterial(x,z)!==0x6a7080) throw Error('Sand breaks through the service alley at '+[x,z]);
    const westSetts=new Set(),eastTimber=new Set();
    for (let z=-.68;z>-18.7;z-=.36) {
      westSetts.add(topMaterial(244.32,z)); eastTimber.add(topMaterial(288.54,z));
    }
    if (westSetts.size<5 || eastTimber.size<5 || westSetts.has(-1) || eastTimber.has(-1) ||
      [...westSetts].some(c=>eastTimber.has(c))) throw Error('Beach entries are missing their distinct finishes');
    for (const [x,z] of [[243.9,-9.5],[241,-15.9],[244.15,-18.75],[288.45,-12.2],[289.3,-17.45]]) {
      Object.assign(car,{x,z,driving:true}); h.render();
      if (Math.abs(car.mesh.position.y-topMaterial(x,z,true))>.024) throw Error('Wheels miss the ramp at '+[x,z]);
    }
    results.push('clear asphalt and distinct stone and timber finishes that support the wheels');
    const dry = join(land), wet = join(surf);
    if (dry.length<2 || wet.length<2 || Math.abs(dry[0][0]-wet[0][0])>.001 ||
      Math.abs(dry.at(-1)[0]-wet.at(-1)[0])>.001 ||
      [...dry,...wet].some(p => p.slice(1).some((v,i)=>Math.abs(v-wet[0][i+1])>.001)))
      throw Error('Dry sand and surf must share one edge with matching elevations and colours');
    results.push('both shore approaches join the wet sand without a gap or colour step');
    return results;
  });
  assert.deepEqual(errors, []);
  console.log('PASS', checks.join(', '));
} finally {
  await browser.close();
}
