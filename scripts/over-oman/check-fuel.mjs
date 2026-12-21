// Run with node scripts/over-oman/check-fuel.mjs
import assert from 'node:assert/strict';
import {fuelPlans} from '../../over-oman/src/fuel-plans.js';
import {addFuelStations,buildStation,fuelPlaces,stationParking} from '../../over-oman/src/fuel-stations.js';

function inside(x,z,r){
  let hit=false;
  for(let j=r.length-2,i=0;i<r.length;j=i,i+=2){
    if((r[i+1]>z)!==(r[j+1]>z) &&
        x<r[i]+(z-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1])) hit=!hit;
  }
  return hit;
}

const data={sites:[],claims:[]};
addFuelStations(data);
assert.equal(new Set(data.sites.map(s=>s.id)).size,data.sites.length);
assert.equal(new Set(fuelPlaces.map(s=>s.name)).size,fuelPlans.length);
assert(fuelPlaces.every(p=>p.searchOnly));
for(const s of data.sites){
  buildStation(s);
  for(const part of s.p){
    assert(s.a[part[1]],s.id);
    assert(part.flat().every(Number.isFinite),s.id);
    if(part[0]===3)assert(part[8].every(i=>i>=0&&i*3<part[7].length),s.id);
  }
}
for(const p of fuelPlans){
  const [c,b]=p.axis;
  assert(p.pumps.length>0);
  for(const [u,v] of p.pumps){
    for(const i of [-.72,.72])for(const j of [-2.74,2.74])
      assert(inside((u+i)*c-(v+j)*b,(u+i)*b+(v+j)*c,p.ring),String(p.id));
  }
  for(const [u,v] of p.cars)
    for(const [i,j] of p.pumps)assert(Math.abs(u-i)>=2.39||Math.abs(v-j)>=5.39,String(p.id));
}
console.log(fuelPlans.length,'canopies,',data.sites.length-fuelPlans.length,'shops,',
  fuelPlans.reduce((n,p)=>n+p.pumps.length,0),'dispensers,',stationParking.reduce((n,p)=>n+p.cars.length,0),'cars');
