// Adjust positions against the authored map (including its solid gates and walls).
import {readFileSync,writeFileSync} from 'node:fs';
import {overlay} from '../../tests/overlay.mjs';
overlay('mabela');
const path='assets/mabela-5km.json';
const d=globalThis.mabelaSurvey=JSON.parse(readFileSync(path,'utf8'));
const {collide,indexSurvey,near}=await import('../../src/mabela/ground.js');
await import('../../src/mabela/map.js');
indexSurvey();
function clear(x,z,a){
  for(const [t,r] of [[-2,1.25],[0,1.28],[2,1.25],[3.9,.45]]){
    const X=x+t*Math.sin(a),Z=z+t*Math.cos(a);
    if(Math.hypot(X,Z)>4998||near(X,Z).d>-.4)return false;
    const [u,v]=collide(X,Z,r);
    if(Math.hypot(u-X,v-Z)>.001)return false;
  }
  return true;
}
let moved=0;
for(const [i,[x,z,a]] of d.entries.entries()){
  if(clear(x,z,a))continue;
  const options=[];
  for(let t=-25;t<=25;t++)for(let k=-14;k<=14;k++){
    const X=x+t*Math.sin(a)+k*Math.cos(a),Z=z+t*Math.cos(a)-k*Math.sin(a);
    const s=near(X,Z).s;
    if(!s)continue;
    const A=Math.atan2(s.b[0]-s.a[0],s.b[1]-s.a[1]);
    if(clear(X,Z,A))options.push([X,Z,A,t*t+k*k]);
  }
  if(!options.length)throw new Error('No usable start for '+i);
  d.entries[i]=options.sort((a,b)=>a[3]-b[3])[0].slice(0,3);
  moved++;
}
console.log('Adjusted',moved,'of',d.entries.length,'starting locations');
// Index road samples for every unnamed footprint without adding thousands
// of fictitious businesses to the directory.
const grid=new Map(),at=(x,z)=>Math.floor(x/80)*1024+Math.floor(z/80);
for(const [,p] of [...d.ways,...d.roads])for(let i=1;i<p.length;i++){
  const [a,b]=p[i-1],[u,v]=p[i],len=Math.hypot(u-a,v-b);
  const yaw=+Math.atan2(u-a,v-b).toFixed(4);
  for(let s=.5,n=Math.ceil(len/10);s<n;s++){
    const x=+(a+(u-a)*s/n).toFixed(1),z=+(b+(v-b)*s/n).toFixed(1);
    if(!clear(x,z,yaw))continue;
    const k=at(x,z);
    if(!grid.has(k))grid.set(k,[]);
    grid.get(k).push([x,z,yaw]);
  }
}
// Reuse collision-tested car and player positions for the sightline pass.
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify([...grid.values()].flat()));
const nearStart=([,p])=>{
  const x=p.reduce((v,q)=>v+q[0]/p.length,0),z=p.reduce((v,q)=>v+q[1]/p.length,0);
  const k=at(x,z);
  let best,dist=Infinity;
  for(let r=0;r<125&&dist>Math.max(0,r-1)*80;r++){
    for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
      if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;
      for(const point of grid.get(k+a*1024+b)||[]){
        const score=Math.hypot(point[0]-x,point[1]-z);
        if(score<dist){best=point;dist=score}
      }
    }
  }
  if(!best)throw Error('Empty survey network');
  return best;
};
d.access=[...d.buildings,...d.core].map(nearStart);
console.log('Road approaches',d.access.length);
writeFileSync(path,JSON.stringify(d));
