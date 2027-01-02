import {readFileSync} from 'node:fs';
import {overlay} from './overlay.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
overlay('mabela');
const d=globalThis.mabelaSurvey=JSON.parse(readFileSync(new URL('../assets/mabela-5km.json',import.meta.url)));
const {surface,collide,near,solid,indexSurvey,mappedBumps,height}=await import('../src/mabela/ground.js');
await import('../src/mabela/map.js');
indexSurvey();
test('all survey listings start on a clear road with space for the car and player',()=>{
  assert.equal(d.entries.length,d.places.length);
  for(const [i,[x,z,h]] of d.entries.entries()){
    for(const [t,r] of [[-2,1.25],[0,1.28],[2,1.25],[3.9,.45]]){
      const X=x+t*Math.sin(h),Z=z+t*Math.cos(h);
      assert.ok(Math.hypot(X,Z)<5000 && near(X,Z).d<0&&!solid(X,1,Z),String(i));
      const [a,b]=collide(X,Z,r);
      assert.ok(Math.hypot(a-X,b-Z)<.002,String(i));
    }
  }
});
test('each survey sign faces its road start',()=>{
  for(const [i,j,k] of d.labels){
    const p=d.buildings[j][1],[x,z]=p[k],[a,b]=p[(k+1)%p.length],[X,Z]=d.entries[i];
    assert.ok((b-z)*(X-x)-(a-x)*(Z-z)>0,d.places[i][2]);
  }
});
test('survey coverage reaches all quadrants and stops at five kilometres',()=>{
  for(const x of [-1,1])for(const z of [-1,1]){
    const [a,b]=collide(x*4500,z*4500);
    assert.ok(Math.hypot(a,b)<=5000.01);
    assert.ok(d.buildings.some(([,[[u,v]]])=>x*u>1800&&z*v>1800));
  }
  for(const [x,z] of mappedBumps)assert.ok(height(x,z)>.05);
});

test('every footprint has an unobstructed road approach within the survey',()=>{
  assert.equal(d.access.length,d.core.length+d.buildings.length);
  for(const [x,z,a] of d.access){
    assert.ok(Math.hypot(x,z)<5000);
    for(const t of [-2,0,2,3.9]){
      const X=x+Math.sin(a)*t,Z=z+Math.cos(a)*t;
      assert.ok(near(X,Z).d<0&&!solid(X,1,Z));
    }
  }
});

test('street review covers each candidate and fits the sign texture',async()=>{
  const {field}=await import('../assets/mabela-fronts.js');
  assert.deepEqual(new Set(Object.keys(field).map(Number)),new Set(d.labels.map(row=>row[0])));
  let slots=0;
  for(const [i,j,k] of d.labels){
    const record=field[i];
    if(!record.signs.length){assert.ok(record.note);continue}
    assert.ok(record.date&&record.height>3.8);
    assert.ok(!d.elevations[j][3].includes(k));
    for(const [name,,bg,ink] of record.signs){
      assert.ok(name);
      assert.match(bg+ink,/^[a-f0-9]{12}$/i);
      slots++;
    }
  }
  assert.ok(slots>0&&slots+1<=192);
});
test('entrances avoid enclosed edges across the radius',()=>{
  assert.equal(d.buildings.length,d.elevations.length);
  d.elevations.forEach(([h,,door,blocked],i)=>{
    assert.ok(h>=0&&door>=-1&&door<d.buildings[i][1].length&&!blocked.includes(door));
  });
});

test('alternate aim points are on the selected footprint and never marked obstructed',()=>{
  const limited=new Set(d.obstructed.access);
  for(const [key,[x,z]] of Object.entries(d.aims)){
    const i=Number(key),p=(d.buildings[i]||d.core[i-d.buildings.length])[1];
    assert.ok(!limited.has(i));
    assert.ok(p.some(([a,b],j)=>{
      const [u,v]=p[(j+1)%p.length];
      return Math.hypot((a+u)/2-x,(b+v)/2-z)<.01;
    }),key);
  }
});

test('shared workshop runs fit their walls, do not overlap and aim inside each unit',async()=>{
  const {field,wallTarget}=await import('../assets/mabela-fronts.js');
  const used=new Map();
  for(const [id,j,k] of d.labels){
    const {start,end}=field[id];
    if(end==null)continue;
    const p=d.buildings[j][1],[x,z]=p[k],[u,v]=p[(k+1)%p.length];
    assert.ok(start>=0&&start<end&&end<=Math.hypot(u-x,v-z),String(id));
    const [a,b]=wallTarget(id,p,k);
    assert.ok(Math.abs(Math.hypot(a-x,b-z)-(start+end)/2)<.001);
    const key=j+':'+k,spans=used.get(key)||[];
    assert.ok(spans.every(([l,r])=>end<=l||start>=r));
    spans.push([start,end]);used.set(key,spans);
  }
});

test('mapped dirt and asphalt give different driving surfaces',()=>{
  assert.equal(surface(71.5,400.15),'earth');
  assert.equal(surface(-537.9,-4876.05),'road'); // paved side road at the junction
  assert.equal(surface(-615.1,-4744.3),'road');
});
test('mapped concrete barriers stop movement',()=>{
  const blocks=d.utility.items.filter(([kind])=>kind==='block');
  assert.ok(blocks.length);
  for(const [,x,z] of blocks){
    const [a,b]=collide(x+.1,z,.27);
    assert.ok(Math.hypot(a-x,b-z)>.8);
  }
});
