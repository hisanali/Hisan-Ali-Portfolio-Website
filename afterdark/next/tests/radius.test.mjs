import {readFileSync} from 'node:fs';
import {overlay} from './overlay.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
overlay('mabela');
const d=globalThis.mabelaSurvey=JSON.parse(readFileSync(new URL('../assets/mabela-5km.json',import.meta.url)));
const {collide,near,solid,indexSurvey,mappedBumps,height}=await import('../src/mabela/ground.js');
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
