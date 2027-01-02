// Keep the shop register, detailed fronts and walkable forecourts in agreement.
import test from 'node:test';
import assert from 'node:assert/strict';
import { overlay } from './overlay.mjs';
overlay('mabela');
const { Build } = await import('../src/build.js');
const { byId } = await import('../src/mabela/plan.js');
const { BOARDS } = await import('../src/mabela/signs.js');
const { design } = await import('../src/mabela/houses.js');
const { row } = await import('../src/mabela/row2.js');
const { FORE, onFront } = await import('../src/mabela/fore.js');
const { collide, solid } = await import('../src/mabela/ground.js');
const { YARDCARS } = await import('../src/mabela/venues.js');

test('six bays in each block line up with the street-facing shops from Bella northwards', () => {
  for (const [id, floors, keys] of [
    [2, 2, ['natural', 'golden', 'mawaleh', 'ceramic', 'decor', 'sawafi']],
    [4, 3, ['sama', 'sama', 'interlock', 'interlock', 'topkapi', 'topkapi']]
  ]) {
    const lot = byId.get(id);
    assert.equal(lot.floors, floors);
    const wall = design(lot).E.find(q => q.e.n[1] < -.9);
    const doors = wall.holes.filter(h => h.real);
    assert.deepEqual(doors.map(h => BOARDS[h.S].key), keys);
    for (const [i, h] of doors.entries()) {
      assert.ok(Math.abs((h.x0 + h.x1) / 2 - (i + .5) * wall.len / 6) < .001);
    }
  }
});

test('stairs, stone racks and doors are solid, with a clear path to the showroom', () => {
  for (const [key, x, z] of [['golden', 3.4, -.6], ['mawaleh', 9.6, -1.62],
    ['sawafi', 17.3, -1.45], ['sawafi', 19.53, -1.45], ['topkapi', 14.22, -1.27]]) {
    const [X, Z] = FORE[key].w(x, z);
    assert.ok(solid(X, .42, Z), key);
    assert.ok(onFront(X, Z), key);
  }
  for (let z = -18.25; z < -11.27; z += .05) {
    const x = 32.64;
    assert.deepEqual(collide(x, z, .31), [x, z]);
    assert.equal(solid(x, 1.5, z), false);
    for (const [cx, cz] of YARDCARS) assert.ok(Math.hypot(cx - x, cz - z) > 2.6);
  }
  // Former Golden and Pearl displays were in front of today's decor and Sama windows.
  for (const [key, x, z] of [['golden', 13.67, -.77], ['sama', 4.65, -1.9]]) {
    const [X, Z] = FORE[key].w(x, z);
    assert.equal(solid(X, .4, Z), false);
  }
});

test('fronts switch between close and distant geometry with complete sign panels', () => {
  // The corner has a return, Bassit signs the alley, Glass Solutions has a blade, and
  // Darabzin uses this sheet alongside its neighbours on the original sheet.
  for (const [id, distant, near] of [[2, 6, 8], [4, 4, 4], [8, 4, 6], [301, 1, 1]]) {
    for (const far of [false, true]) {
      const builder = new Build();
      row(builder, byId.get(id), far);
      const signs = builder.b[far ? 'next' : 'nextup'];
      assert.equal(signs.p.length / 12, far ? distant : near);
      assert.ok(signs.u.every(uv => uv > 0 && uv < 1));
      for (const bin of Object.values(builder.b)) {
        assert.ok(bin.p.every(Number.isFinite) && bin.n.every(Number.isFinite), 'bad vertex on ' + id);
        assert.ok(bin.i.every(i => i >= 0 && i * 3 < bin.p.length));
      }
    }
  }
});

test('the junction is a west turn with open ground on the east and clear access to Jazeera', async () => {
  const { WAYS, COURTS } = await import('../src/mabela/plan.js');
  const paths = WAYS.filter(w => w.p.some(([x, z]) => x === 102.1 && z === -23.9));
  assert.deepEqual(paths.map(w => w.k).sort(), ['r','t','t']);
  assert.ok(paths.find(w => w.k === 'r').p.some(([, z]) => z < -100));
  assert.equal(byId.has(304) || byId.has(305), false);
  for (const [id, floors] of [[15,7],[26,6],[320,2],[27,1],[307,1]]) assert.equal(byId.get(id).floors, floors);
  for (const id of [26,320]) assert.ok(COURTS.some(c => c.L.id === id && c.mat === 'brown' && c.d > 20));
  for (const [x, z] of [[97.8,-35.4],[68.29,2.04],[84.47,-12.81],[92,-4],[78,12]]) {
    assert.deepEqual(collide(x,z,.32), [x,z]);
    assert.equal(solid(x,1.2,z), false);
  }
  for (const [k, x, z] of [['madina',4,-2],['nooraei',4.1,-1],['roknSteps',13,-1.2],['windscreens',6,-.8],['bassit',22,-.45]]) {
    const [a, b] = FORE[k].w(x, z);
    assert.ok(onFront(a, b) && solid(a,.4,b), k);
  }
});

test('junction signs and their distant versions include each shop and the window vinyl', async () => {
  const { row: draw } = await import('../src/mabela/near2.js');
  for (const [id, boards, decals] of [[11,1,0],[15,3,0],[26,2,2],[307,1,0],[320,2,2]]) {
    for (const far of [false, true]) {
      const b = new Build();
      draw(b, byId.get(id), far);
      const ink = b.b[far ? 'junction' : 'junctionup'];
      assert.equal(ink.p.length / 12, boards + (far ? decals : 0), 'panel count on ' + id);
      assert.ok(ink.u.every(v => v >= 0 && v <= 1));
      if (!far && id === 15) assert.equal(b.b.nighup.p.length / 12, 1, 'Madina');
      if (!far && decals) assert.equal(b.b.junction.p.length / 12, decals);
      for (const bin of Object.values(b.b)) {
        assert.ok(bin.p.every(Number.isFinite) && bin.n.every(Number.isFinite));
        assert.ok(bin.i.every(i => i >= 0 && i * 3 < bin.p.length));
      }
    }
  }
});

test('Bella back street has one two-storey corner and a walkable restaurant terrace', async () => {
  const { height } = await import('../src/mabela/ground.js');
  const { REAL } = await import('../src/mabela/real.js');
  assert.equal(byId.get(1).floors, 2);
  assert.equal(byId.has(303), false);
  const names = id => REAL.filter(q => q.id === id).flatMap(q => q.shops.map(s => s.key)).sort();
  assert.deepEqual(names(1), ['doorsBella','laundry','pak','rearBarber']);
  assert.deepEqual(names(3), ['afia','vivid']);
  for (const [x,y] of [[-19.58,0],[-19.27,.18],[-19,.36],[-13,.36]]) {
    assert.equal(height(x,29.85),y);
    assert.deepEqual(collide(x,29.85,.31),[x,29.85]);
  }
  assert.deepEqual(collide(-19.58,22.42,.31),[-19.58,22.42]);
  assert.ok(solid(-19,1,31.6));
});

test('Pristine Wraps shares a two-storey row with the barber and glass shop', async () => {
  const { REAL } = await import('../src/mabela/real.js');
  assert.equal(byId.get(302).floors, 2);
  assert.deepEqual(REAL.find(q => q.id === 302).shops.map(s => s.key).sort(), ['pristine','tempered','worldPoint']);
  assert.deepEqual(collide(41,33,.31),[41,33]);
});

test('Halban continues past Umarjaan to Al Safa with both lanes clear', async () => {
  const { northRoad } = await import('../src/mabela/safa-plan.js');
  const { surface, inland } = await import('../src/mabela/ground.js');
  const p = [298.5,-21.1,...northRoad];
  for(let i=2;i<p.length;i+=2){
    for(let x=p[i-2];x<Math.min(1480,p[i]);x+=.75){
      const centre=p[i-1]+(x-p[i-2])*(p[i+1]-p[i-1])/(p[i]-p[i-2]);
      for(const z of [centre-2.5,centre+2.5]){
        assert.ok(inland(x,z,1));
        assert.equal(surface(x,z),'road');
        assert.deepEqual(collide(x,z,1.1),[x,z]);
      }
    }
  }
  for(const [x,z] of [[313,-13],[317,-13],[1090,-10],[1426,11]])assert.deepEqual(collide(x,z,1.2),[x,z]);
  assert.ok(solid(1090,1,-22) && solid(1426,1,27));
});

test('Halban showroom groups and construction yards remain solid while the side lanes stay open', async () => {
  const { northTrucks } = await import('../src/mabela/safa-plan.js');
  const { near } = await import('../src/mabela/ground.js');
  for (const [x,z] of [[420,-37],[443,-35],[494,-40],[648,-31],[692,-30],[781,-29],[935,-28],[974,-25],[1207,15],[1335,20],[435,13]]) {
    assert.ok(solid(x,1,z), 'Missing frontage at '+[x,z]);
  }
  for(const [owner,,x,z,len] of northTrucks){
    assert.ok(byId.has(owner));
    assert.ok(solid(x,1,z));
    for(const dx of [-len/2,0,len/2])assert.ok(near(x+dx,z).d>1.2, 'Truck over road at '+x);
  }
  for(const [x,z] of [[365,-10],[479,-34],[626,-29],[712,-35],[1051,33],[1074,26],[1073,10],[1398,10]])assert.deepEqual(collide(x,z,1),[x,z]);
});

test('Bella approach towers, Mabela Gate and Ansar Gallery are part of the playable street', async () => {
  const { apronWalls } = await import('../src/mabela/halban-apron.js');
  const { northWalls } = await import('../src/mabela/halban-north.js');
  for(const id of [72,78,97,109]){
    assert.equal(typeof apronWalls[id],'function');
    assert.equal(byId.get(id).floors,id===72?3:9);
  }
  for(const id of [1731,1733,1734,1739,1760,1761]){
    const lot=byId.get(id);
    assert.ok(solid(lot.x,1,lot.z));
    assert.equal(typeof northWalls[id],'function');
  }
  for(const [x,z] of [[215,-15],[219,-15],[418,1],[497,5],[575,35]])assert.deepEqual(collide(x,z,1),[x,z]);
});

test('Halban to the workshops and back toward Masairah stays paved and clear',async()=>{
  const {surface,inland}=await import('../src/mabela/ground.js');
  function check(x,z){
    assert.ok(inland(x,z,1.2));
    assert.equal(surface(x,z),'road');
    assert.deepEqual(collide(x,z,1.2),[x,z]);
  }
  for(let z=-2;z<=68;z+=.5)check(1174.5,z);
  for(let x=1050;x<=1250;x+=.5)check(x,68);
});

test('east workshop doors can be approached from the service lane',async()=>{
  const {inland}=await import('../src/mabela/ground.js');
  for(const [id,x] of [[1771,1132],[1772,1156],[1773,1182],[1774,1205]]){
    assert.ok(byId.has(id));
    for(let z=68;z<=79;z+=.5){
      assert.ok(inland(x,z,.32));
      assert.deepEqual(collide(x,z,.32),[x,z]);
    }
    assert.notDeepEqual(collide(x,82.1,.32),[x,82.1]);
  }
  assert.equal(inland(1100,79),false);
  assert.equal(inland(1182,-79),false);
});

test('both turns by the Alhelou and Epics row are paved and clear',async()=>{
  const {inland,surface}=await import('../src/mabela/ground.js');
  for(const [x,a,b] of [[1227,68,108],[1275,1,68]]){
    for(let z=a;z<=b;z+=.5){
      assert.ok(inland(x,z,1.2));
      assert.equal(surface(x,z),'road');
      assert.deepEqual(collide(x,z,1.2),[x,z]);
    }
  }
  assert.equal(collide(1215.2,96,.5)[1],96);
  assert.equal(collide(1238.8,96,.5)[1],96);
});

test('the cross street continues past the former boundary to the next junction',async()=>{
  const {inland,surface}=await import('../src/mabela/ground.js');
  for(let z=87;z<=199;z+=.5)for(const x of [1226,1227,1228]){
    assert.ok(inland(x,z,1.1));
    assert.equal(surface(x,z),'road');
    assert.deepEqual(collide(x,z,1.1),[x,z]);
  }
  assert.equal(inland(1227,213),false);
});

test('the new road at the Garage Berlin junction is clear in both directions',async()=>{
  const {surface,inland}=await import('../src/mabela/ground.js');
  for(let x=1180;x<=1278;x+=.5){
    assert.ok(inland(x,198,1.2));
    assert.equal(surface(x,198),'road');
    assert.deepEqual(collide(x,198,1.2),[x,198]);
  }
  for(const [x,z] of [[-41,46],[-41,63],[1121,-15],[1227,143],[1398,36],[1426,18]])
    assert.deepEqual(collide(x,z,.3),[x,z]);
});

test('Bella showroom to Road 14 stays on continuous playable asphalt',async()=>{
  const {deliveryRoute:p}=await import('../src/mabela/warehouse-data.js');
  const {surface,inland}=await import('../src/mabela/ground.js');
  let distance=0;
  for(let i=1;i<p.length;i++){
    const [a,b]=p[i-1],[c,d]=p[i],len=Math.hypot(a-c,b-d);
    distance+=len;
    for(let j=0;j<=Math.ceil(len);j++){
      const t=Math.min(1,j/len),x=a+(c-a)*t,z=b+(d-b)*t;
      assert.ok(inland(x,z,1.1));
      assert.equal(surface(x,z),'road');
      const [u,v]=collide(x,z,1.1);
      assert.ok(Math.hypot(x-u,z-v)<.01,`obstruction at ${x},${z}`);
    }
  }
  assert.ok(distance>2750&&distance<2820);
  assert.ok(byId.get(2000).edges.some(e=>e.n[0]>.9&&e.len>12));
});

test('every guided alternative stays paved and clear through each turn',async()=>{
  const {itineraries}=await import('../src/mabela/drives.js');
  const {surface,inland,height,mappedBumps}=await import('../src/mabela/ground.js');
  for(const [name,[,line,cues]] of Object.entries(itineraries)){
    for(const [index] of cues)assert.ok(index>0&&index<line.length-1);
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[c,d]=line[i],n=Math.ceil(Math.hypot(c-a,d-b));
      assert.ok(n>0);
      for(let j=0;j<=n;j++){
        const x=a+(c-a)*j/n,z=b+(d-b)*j/n,[u,v]=collide(x,z,1.1);
        assert.ok(inland(x,z,1.1)&&surface(x,z)==='road'&&Math.hypot(x-u,z-v)<.01, name+' '+x+','+z);
      }
    }
  }
  for(const [x,z,u,v] of mappedBumps){
    assert.equal(height(x,z),.075);
    assert.equal(height(x+2*u,z+2*v),0);
  }
});

test('warehouse paving, shop fronts and roundabout follow the mapped layout',async()=>{
  const {PADS}=await import('../src/mabela/map.js');
  const {within,EMAAR}=await import('../src/mabela/ground.js');
  const {deliveryWalls}=await import('../src/mabela/delivery-fronts.js');
  assert.ok(PADS.some(({p})=>within(p,-1536,922)));
  for(const id of Object.keys(deliveryWalls)){
    const lot=byId.get(Number(id));
    const dir={3273:[0,1,16],56:[0,-1,23],76:[0,-1,23],133:[0,-1,50],3900:[-1,0,27]}[id];
    const [nx,nz,width]=dir||[0,1,20];
    const face=lot.edges.find(e=>e.n[0]*nx+e.n[1]*nz>.95&&e.len>=width);
    assert.ok(face,'missing street elevation '+id);
    if(dir)assert.ok(deliveryWalls[id][1](face),'wrong elevation selected '+id);
  }
  const {x,z,r}=EMAAR;
  const [a,b]=collide(x+r-1,z,1);
  assert.ok(Math.hypot(a-x,b-z)>=r+.99);
});

test('western compounds stay distinct and Road 14 has buildings on both sides',async()=>{
  const {PLOTS,residentialYards}=await import('../src/mabela/plan.js');
  const {within}=await import('../src/mabela/ground.js');
  assert.equal(new Set(PLOTS.map(l=>l.id)).size,PLOTS.length);
  assert.ok(residentialYards.length>=250);
  for(const {L,sides} of residentialYards){
    assert.equal(L.kind,'twin');
    const front=sides.filter(s=>s.front);
    assert.equal(front.length,1);
    const [{gate,door,len}]=front;
    const [first,last]=[2099,2224,2229,2311,2306,2407].includes(L.id)?[door,gate]:[gate,door];
    assert.ok(0<first[0]&&first[0]<first[1]&&first[1]<last[0]&&last[0]<last[1]&&last[1]<len);
    assert.ok(sides.every(s=>s.n.every(Number.isFinite)));
  }
  for(const [x,z] of [[-1440,700],[-1590,780],[-866,303]]){
    assert.ok(PLOTS.some(l=>within(l.p,x,z)),`missing building ${x},${z}`);
  }
});

test('western street furniture stays off the carriageway and the car clears the observed humps',async()=>{
  const {Drive}=await import('../src/drive.js');
  const {near,mappedBumps}=await import('../src/mabela/ground.js');
  const {binSites,warning,separators,arkanWarnings}=await import('../src/mabela/west-street.js');
  for(const [x,z] of [...binSites,warning,...separators,...arkanWarnings])assert.ok(near(x,z).d>.45,`roadside clearance ${x},${z}`);
  for(const where of [-292.5,-411,-1510.38]){
    const [x,z,u,v]=mappedBumps.find(([a])=>a===where);
    const d=new Drive();
    d.reset(x-7*u,z-7*v,Math.atan2(u,v));
    d.u=8;
    let lift=0,pitch=0;
    for(let i=0;i<120;i++){
      d.update(1/60,{gas:0,brake:0,hand:false,steer:0});
      lift=Math.max(lift,d.y);
      pitch=Math.max(pitch,Math.abs(d.pitch));
    }
    assert.ok(lift>.025&&lift<.15&&pitch>.01);
    assert.ok((d.x-x)*u+(d.z-z)*v>5);
  }
});

test('west route keeps open plots clear and the Road 14 arcade recessed',()=>{
  for(const id of [725,3282,3283,3286,3287,2001,2003,2004,2005,2006,2007,2008,2009,2501,2517,3677])
    assert.equal(byId.has(id),false,'extra building '+id);
  assert.ok(byId.get(3212).x < -1539);
  assert.ok(byId.has(3701));
  for(let x=-1506;x<-1485;x++)assert.equal(solid(x,1,922),false,'truck court '+x);
  assert.ok(solid(-1489.8,1,808.06));
  assert.equal(solid(-1489.8,1,810),false);
});

test('unfinished building opposite the hardware corner keeps its fence off the lane',()=>{
  const site=byId.get(3270);
  assert.equal(site.floors,7);
  assert.ok(solid(-130,1,-34.5));
  assert.equal(solid(-130,1,-29),false);
});

test('Arkan gravel lot stays open between the showroom and the return wing',()=>{
  assert.ok(!byId.has(318)&&!byId.has(319));
  assert.ok(byId.has(3912));
  for(let z=-45;z>=-72;z--)assert.equal(solid(-203,1,z),false);
  for(const [x,z] of [[-206.5,-36.6],[-195.5,-22.2]])assert.notDeepEqual(collide(x+.1,z,.35),[x+.1,z]);
});

test('showroom display stands and U rails stop pedestrians but leave an entrance',()=>{
  for(const [x,z] of [[-171.1,-10.5],[-163.3,-11],[-284.9,-39.6],[-283.6,-42.6]])
    assert.ok(solid(x,.4,z));
  assert.equal(solid(-289.94,.4,-39.6),false);
});

test('residential entrances face the delivery road and the container matches its new footprint',async()=>{
  const {YARDS,residentialYards}=await import('../src/mabela/plan.js');
  for(const id of [806,826,2306,3042,3058,3059]){
    const yard=[...YARDS,...residentialYards].find(y=>y.id===id);
    const side=yard.sides.find(s=>s.gate);
    assert.ok(side.n[1]>.5&&side.n[0]>-.1,id);
    assert.ok(side.gate[1]<side.len&&side.door[1]<side.len);
  }
  assert.ok(solid(-1123,1,39));
  assert.equal(solid(-1134,1,48),false);
});

test('cars leave the Arkan side lane and warehouse parking spaces clear',async()=>{
  const {PARKED}=await import('../src/mabela/venues.js');
  const {near}=await import('../src/mabela/ground.js');
  const cars=PARKED.filter(([x,z])=>x>-210&&x<-178&&z<-43&&z>-75);
  assert.equal(cars.length,3);
  for(const [x,z] of cars)assert.ok(near(x,z).d>2.4);
  assert.ok(!YARDCARS.some(([x,z])=>Math.abs(x+1526.7)<4.4&&Math.abs(z-708)<1.85));
});

test('Al Maha frontage keeps the fuel lane open and models the raised utility entry',async()=>{
  const {near}=await import('../src/mabela/ground.js');
  assert.deepEqual([407,424,429].map(id=>byId.get(id).floors),[2,3,1]);
  assert.ok(solid(-359,1.5,-58));
  assert.ok(solid(-440,.4,-44));
  for(let x=-360.7;x<=-357.3;x+=.25){
    assert.ok(near(x,-56).d>2);
    assert.equal(solid(x,1.5,-49),false);
  }
});

test('Brilliant Homes utility steps stop short of the carriageway',async()=>{
  const {near}=await import('../src/mabela/ground.js');
  assert.equal(byId.get(612).floors,3);
  assert.ok(solid(-590,.1,-47));
  assert.ok(near(-590,-46.54).d>1);
  assert.equal(solid(-590,1,-39),false);
});

test('three-bay showroom leaves the rear lane and front parking clear',()=>{
  assert.equal(byId.get(699).floors,1);
  assert.equal(byId.get(622).floors,5);
  assert.ok(solid(-622,1.5,-75));
  for(const z of [-87,-63,-55])assert.equal(solid(-622,1.5,z),false);
});

test('utility frontage and Al Maha marker leave the road clear',async()=>{
  const {near}=await import('../src/mabela/ground.js');
  const plot=byId.get(800);
  assert.ok(Math.abs(plot.area-7.2*4.2)<.01);
  assert.ok(solid(-717,1,-30.4));
  assert.ok(near(-722,-34.24).d>2);
  assert.equal(solid(-722,1,-39),false);
});

test('palm court entrances face the road with open space between walls and houses',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  for(const id of [2099,3614,2381,3615]){
    const side=residentialYards.find(y=>y.id===id).sides.find(s=>s.front);
    assert.ok(side.n[1]<-.95);
    assert.ok(Math.min(...byId.get(id).p.map(p=>p[1]))-side.a[1]>7);
  }
  assert.ok(!byId.has(2396));
  const {infill}=await import("../src/mabela/housing.js");
  for(const [id] of infill)assert.ok(byId.has(id),String(id));
});

test('bend parking is open beneath the shades, clear of the road and solid at the posts',async()=>{
  const {near}=await import('../src/mabela/ground.js');
  const {shadeFeet}=await import('../src/mabela/bend.js');
  for(const [x,z] of shadeFeet){
    assert.ok(near(x,z).d>1);
    const [cx,cz]=collide(x,z,.27,undefined,.8);
    assert.ok(Math.hypot(cx-x,cz-z)>.27);
  }
  for(const [x,z] of [[-1000,-18],[-1013,-8],[-1047.5,-40.5]])assert.equal(solid(x,1,z),false);
  assert.ok(solid(-1010,1,-62));
  assert.ok(solid(-1003.5,.4,-69));
  for(const id of [2263,3090])assert.ok(byId.get(id).front.n[1]>.6);
});

test('date court has open parking and the container palms follow the road',async()=>{
  const {containerPalms}=await import('../src/mabela/west-street.js');
  const {near}=await import('../src/mabela/ground.js');
  for(const id of [2471,2478,2421,2428])assert.ok(!byId.has(id));
  for(const [x,z] of containerPalms)assert.ok(near(x,z).d>10);
  for(const [x,z] of [[-1086,-16],[-1090,4]])assert.equal(solid(x,1,z),false);
});

test('villa row has a solid garage, clear shade bays and separate compound entrances',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  assert.equal(byId.get(2223).floors,1);
  assert.ok(solid(-1162,1,46));
  for(const [x,z] of [[-1158,56],[-1165,67]])assert.equal(solid(x,1,z),false);
  assert.equal(residentialYards.find(y=>y.id===2225).sides.filter(s=>s.gate).length,2);
});

test('garden forecourt stays open and surveyed gravel banks are placed once',async()=>{
  const {HEAPS}=await import('../src/mabela/map.js');
  for(const id of [2449,2458])assert.ok(!byId.has(id));
  for(const [x,z] of [[-1220,110],[-1225,115]])assert.equal(solid(x,1,z),false);
  for(const seed of [1215,1216,1217,1218])assert.equal(HEAPS.filter(h=>h[4]===seed).length,1);
});

test('twin villa approach keeps the gravel access and side road clear',async()=>{
  const {HEAPS,SKIPS}=await import('../src/mabela/map.js');
  const {near}=await import('../src/mabela/ground.js');
  const banks=HEAPS.filter(h=>[1311,1312,1313].includes(h[4]));
  assert.equal(banks.length,3);
  for(const [x,z,r] of banks)assert.ok(near(x,z).d>r);
  assert.ok(SKIPS.some(([x,z,,,style])=>style==='rust'&&near(x,z).d>1));
  for(const [x,z] of [[-1278,161],[-1271,168],[-1264,175]])assert.equal(solid(x,1,z),false);
});

test('double porch has a continuous front and the truck leaves the gravel lane clear',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  const {near}=await import('../src/mabela/ground.js');
  const side=residentialYards.find(y=>y.id===2306).sides.find(s=>s.front);
  assert.ok(side.len>27&&side.gate[0]>side.len-6);
  for(const i of [-4,0,4]){
    const x=-1309+i*Math.SQRT1_2,z=211-i*Math.SQRT1_2;
    assert.ok(solid(x,1,z)&&near(x,z).d>1.2);
  }
  assert.equal(solid(-1339,1,236),false);
});

test('long carport leaves its parking bay and gravel access clear',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  const {near}=await import('../src/mabela/ground.js');
  const front=residentialYards.find(y=>y.id===2224).sides.find(s=>s.front);
  assert.ok(front.len>40&&front.n.every(v=>v>.5));
  for(const [x,z] of [[-1375,279],[-1380,283],[-1369,262]]){
    assert.deepEqual(collide(x,z,.5),[x,z]);
    assert.ok(near(x,z).d>1);
  }
});

test('low villas flank an open gravel lot and a clear paved driveway',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  assert.ok(!byId.has(2433));
  for(const id of [2280,2330]){
    assert.equal(byId.get(id).floors,1);
    const front=residentialYards.find(y=>y.id===id).sides.find(s=>s.front);
    assert.ok(front.n.every(v=>v>.5));
  }
  for(const [x,z] of [[-1413,297],[-1429,311],[-1428,315]])
    assert.deepEqual(collide(x,z,.8),[x,z]);
});

test('paired villa gates sit at opposite ends and both shade bays stay usable',async()=>{
  const {residentialYards}=await import('../src/mabela/plan.js');
  for(const id of [2206,2407]){
    const front=residentialYards.find(y=>y.id===id).sides.find(s=>s.front);
    assert.equal(front.gate[0]<front.door[0],id===2206);
    const [x,z]=byId.get(id).p[0];
    const a=x+(8.39*7.5-8.79*3.4)/Math.hypot(8.79,8.39);
    const b=z+(8.79*7.5+8.39*3.4)/Math.hypot(8.79,8.39);
    assert.deepEqual(collide(a,b,.85),[a,b]);
  }
});

test('compound boundaries stay outside paved lanes and do not cross nearby homes',async()=>{
  const {YARDS,residentialYards,PLOTS}=await import('../src/mabela/plan.js');
  const {near,within}=await import('../src/mabela/ground.js');
  const {drives}=await import('../src/mabela/drives.js');
  const {toSeg}=await import('../src/mabela/ground.js');
  const all=[...YARDS,...residentialYards];
  const route=drives.west;
  const onRoute=p=>route.some((b,i)=>i&&toSeg(...p,route[i-1],b)[0]<50);
  const nearby=all.filter(y=>y.sides.some(s=>onRoute(s.a)));
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  function crosses(a,b,p){
    return p.some((c,j)=>{
      const d=p[(j+1)%p.length];
      return cross(a,b,c)*cross(a,b,d)<-1e-7&&cross(c,d,a)*cross(c,d,b)<-1e-7;
    });
  }
  for(const y of all)for(const {a,b,len} of y.sides){
    for(let i=0,n=Math.ceil(len*2);i<=n;i++){
      const t=i/n;
      assert.ok(near(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,'',true).d>=0,'road at '+y.id);
    }
  }
  for(const l of PLOTS.filter(l=>l.p.some(onRoute))){
    for(const [i,a] of l.p.entries())
      assert.ok(!crosses(a,l.p[(i+1)%l.p.length],l.p),'self-intersection '+l.id);
  }
  for(const y of nearby){
    const perimeter=y.sides.map(s=>s.a);
    for(const p of y.L.p)assert.ok(within(perimeter,...p),'outside '+y.id);
    for(const {a,b} of y.sides){
      for(const l of PLOTS)if(Math.abs(l.x-a[0])<100&&Math.abs(l.z-a[1])<100)
        assert.ok(!crosses(a,b,l.p),'wall '+y.id+' crosses house '+l.id);
      for(const other of nearby)if(y.id<other.id)
        assert.ok(!crosses(a,b,other.sides.map(s=>s.a)),'walls '+y.id+' and '+other.id);
    }
  }
});

test('the two construction fences block entry but leave the forecourt clear', async () => {
  await import('../src/mabela/map.js');
  for(const [x,z] of [[-525,-19.4],[-503,-19.6]]){
    assert.ok(solid(x,1.2,z));
    assert.equal(solid(x,1.2,z-2),false);
  }
});
