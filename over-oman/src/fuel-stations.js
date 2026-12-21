import {fuelPlans} from './fuel-plans.js';

const brands={
  oom:['Oman Oil','نفط عمان',55,58,'#006ab0'],
  maha:['Al Maha','المها',57,61,'#ba1822'],
  shell:['Shell','شل',56,57,'#b9141b']
};
const id=p=>'fuel-'+p.id;
const key=p=>brands[p.brand][0]+' · '+(p.near?.[0]||'Oman');
const counts=new Map();
for(const p of fuelPlans)counts.set(key(p),(counts.get(key(p))||0)+1);
export const fuelPlaces=fuelPlans.map(p=>{
  const [lat,lon]=p.pin,area=p.near?.[0]||'';
  const suffix=counts.get(key(p))>1?' · '+lat.toFixed(4)+', '+lon.toFixed(4):'';
  return {id:id(p),name:key(p)+suffix,lat,lon,rank:3,kind:'landmark',searchOnly:true,
    ar:brands[p.brand][1]+' '+(p.near?.[1]||''),aliases:'petrol pump fuel station gas station محطة وقود بنزين '+
      (p.shop?.name||'')+(/mabelah/i.test(area)?' Mabela Mabellah المعبيلة':'')+(p.id===35840488?' Ruwi روي':''),
    bearing:(Math.atan2(p.axis[1],p.axis[0])*180/Math.PI+360)%360};
});

export const stationParking=fuelPlans.filter(p=>p.cars.length).map(p=>{
  const [c,b]=p.axis;
  return {x:p.x,z:p.z,cars:p.cars.map(([u,v],j)=>{
    const dir=(p.id+j)%2?1:-1;
    return [p.x+u*c-v*b,p.z+u*b+v*c,-dir*b,dir*c,p.id+j*11];
  })};
});

// Only replace the specific canopy or shop from the source map. Geometry
// is constructed on approach so distant sites cost no mesh or sign textures.
export function addFuelStations(data){
  const old=new Map();
  for(const p of fuelPlans)for(const q of [p,p.shop]){
    if(!q)continue;
    data.claims.push(q.x,q.z);
    for(const [name,i] of q.replace){
      if(!old.has(name))old.set(name,new Set());
      old.get(name).add(i);
    }
    data.sites.push({id:id(q),x:q.x,z:q.z,r:48,fuel:p,shop:q!==p});
  }
  for(const s of data.sites)if(old.has(s.id))s.p=s.p.filter(part=>!old.get(s.id).has(part[1]));
}

function edges(r){
  const out=[];
  for(let i=0;i<r.length;i+=2){
    const j=(i+2)%r.length,x=r[i],z=r[i+1],dx=r[j]-x,dz=r[j+1]-z,L=Math.hypot(dx,dz);
    if(L<.05)continue;
    out.push({x:x+dx/2,z:z+dz/2,c:dx/L,b:dz/L,L});
  }
  return out;
}
function frame(s,a,x,z,c,b){
  const at=(u,v)=>[x+c*u-b*v,z+b*u+c*v];
  const box=(m,u,v,w,d,y,h)=>s.p.push([0,a,m,y,h,.33,y>0?1:0,
    [...at(u-w/2,v-d/2),...at(u+w/2,v-d/2),...at(u+w/2,v+d/2),...at(u-w/2,v+d/2)]]);
  function sign(text,color,u,v,y,w,h){
    s.signs.push([text,color,...at(u,v),y,w,h,Math.atan2(b,-c)]);
  }
  return {at,box,sign};
}

function shop(s,p){
  const q=p.shop;
  s.p.push([0,0,24,0,4.85,.4,0,q.ring]);
  const faces=edges(q.ring).filter(e=>e.L>4);
  const score=e=>((p.x-q.x-e.x)*e.b-(p.z-q.z-e.z)*e.c)/Math.hypot(p.x-q.x-e.x,p.z-q.z-e.z);
  const e=faces.sort((a,b)=>score(b)-score(a))[0];
  if(!e)return;
  const {box,sign}=frame(s,0,e.x,e.z,e.c,e.b);
  const fascia=q.name==='SPAR'?58:q.name==='Shell Select'?56:55;
  const n=Math.max(4,Math.round(e.L/1.55)),pitch=(e.L-.75)/n;
  for(let j=0;j<n;j++){
    const u=(j+.5-n/2)*pitch;
    box(54,u,-.085,pitch-.07,.19,.14,2.94);
    box(29,u,-.19,pitch-.07,.055,1.14,.08);
  }
  box(fascia,0,-.33,e.L,.8,3.14,1.21);
  box(61,0,-.68,e.L,1.55,4.34,.18);
  box(26,0,-.96,e.L*.84,.12,4.26,.08);
  sign(q.name,fascia===56?'#ab1517':'#ffffff',0,-.77,3.76,Math.min(e.L*.8,6.9),.92);
  for(const dir of [-1,1])box(29,dir*.25,-.26,.052,.09,.8,.72);
}

// A loop hanging from the pump head, returning to the nozzle cradle.
function hose(s,a,at,dir){
  const v=[],f=[];
  for(let j=0;j<=16;j++){
    const t=j/16,u=dir*(.46+.32*Math.sin(t*Math.PI)),y=1.83-.6*t-1.08*Math.sin(t*Math.PI);
    // A small tube stays visible when viewed along the dispenser face.
    const tangent=Math.atan2(-.6-1.08*Math.PI*Math.cos(t*Math.PI),dir*.32*Math.PI*Math.cos(t*Math.PI));
    for(let k=0;k<6;k++){
      const r=k*Math.PI/3,d=.026*Math.cos(r);
      v.push(...at(u-d*Math.sin(tangent),.87+t*.33+.026*Math.sin(r)),y+d*Math.cos(tangent));
      const i=j*6+k,next=j*6+(k+1)%6;
      if(j)f.push(i-6,next-6,i,i,next-6,next);
    }
  }
  s.p.push([3,a,59,0,2,.4,0,v,f]);
}

export function buildStation(s){
  const p=s.fuel,[name,ar,main,accent,color]=brands[p.brand];
  s.a=[[0,0,0]];s.p=[];s.signs=[];
  if(s.shop){shop(s,p);return;}
  const [c,b]=p.axis;
  s.groundPaint=[[18,p.apron]];
  for(const [m,y,h] of [[61,5.14,.72],[main,5.84,.12],[accent,5.95,.055],[62,6,.055]])
    s.p.push([0,0,m,y,h,.35,1,p.ring]);
  const faces=edges(p.ring).sort((a,b)=>b.L-a.L);
  let labels=0;
  for(const e of faces){
    const {box,sign}=frame(s,0,e.x,e.z,e.c,e.b);
    const w=Math.min(5.1,e.L*.53);
    const label=e.L>6&&labels<3;
    const margin=label?w+.32:0;
    box(main,margin/2,-.018,e.L-margin,.08,5.26,p.brand==='oom' ? .19 : .5);
    box(accent,margin/2,-.03,e.L-margin,.092,5.18,.085);
    if(label){
      sign(labels%2?ar:name,color,(w-e.L)/2+.16,-.085,5.56,w,.53);
      labels++;
    }
  }
  for(const [u,v] of p.pumps){
    const x=c*u-b*v,z=b*u+c*v,a=s.a.push([x,z,0])-1;
    const {at,box}=frame(s,a,x,z,c,b);
    const roof=frame(s,0,x,z,c,b);
    // Support anchored to the shared roof. Its buried end tracks the slope.
    roof.box(61,0,-.43,.53,.56,0,5.18);
    roof.box(main,0,-.43,.58,.61,3.44,1.27);
    roof.box(61,0,-.43,.84,.81,4.69,.49);
    for(const k of [-1,1])roof.box(26,k*1.25,0,.36,1.11,5.07,.086);
    box(20,0,0,1.42,4.1,0,.17);
    for(const end of [-1,1]){
      s.p.push([1,a,20,...at(0,end*2.04),-.15,.71,.32,.4,16]);
      box(56,0,end*2.05,1.39,.072,.09,.08);
    }
    box(main,0,.94,.96,.61,.16,.85);
    box(61,0,.94,1.02,.64,1,.88);
    box(main,0,.94,1.12,.71,1.87,.17);
    for(const side of [-1,1]){
      box(59,side*.515,.94,.035,.51,1.12,.56);
      box(60,side*.54,.94,.022,.37,1.44,.16);
      for(const h of [1.24,1.3,1.36])box(61,side*.546,.91,.014,.18,.025+h,.021);
      box(58,side*.56,1.16,.075,.085,1.12,.27);
      hose(s,a,at,side);
      for(const end of [-1,1]){
        const xy=at(side*.51,end*1.83);
        s.p.push([1,a,56,...xy,.15,.064,.77,.4,16],[1,a,59,...xy,.62,.068,.13,.4,16]);
      }
    }
  }
}
