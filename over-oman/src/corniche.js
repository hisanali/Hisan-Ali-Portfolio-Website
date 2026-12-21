import {bank,inner,origin} from './corniche-plan.js';
const stone=46,rose=47,bronze=23,iron=22,bulb=26,cream=36;
const lengths=[0];
for(let i=1;i<bank.length;i++){
  lengths.push(lengths[i-1]+Math.hypot(bank[i][0]-bank[i-1][0],bank[i][1]-bank[i-1][1]));
}
// Station measured along the mapped edge, offset positive towards Al Bahri Road.
function station(d){
  let i=1;
  while(i<bank.length-1&&lengths[i]<d)i++;
  const [x,z]=bank[i-1],[X,Z]=bank[i],l=lengths[i]-lengths[i-1];
  const c=(X-x)/l,b=(Z-z)/l;
  return [x+(d-lengths[i-1])*c,z+(d-lengths[i-1])*b,c,b];
}
function site(id,r){
  return {id,x:origin[0],z:origin[1],r,hero:1,a:[],p:[],signs:[],groundPaint:[]};
}
function frame(s,x,z,c=1,b=0){
  const anchor=s.a.push([x,z,.15])-1;
  const at=(u,v)=>[x+u*c-v*b,z+u*b+v*c];
  function box(m,u,v,w,d,y,h){
    const l=u-w/2,r=u+w/2,t=v-d/2,q=v+d/2;
    s.p.push([0,anchor,m,y,h,.43,y>0?1:0,[...at(l,t),...at(r,t),...at(r,q),...at(l,q)]]);
  }
  function round(m,u,v,y,r,h,kind=12){
    s.p.push([1,anchor,m,...at(u,v),y,r,h,.35,kind]);
  }
  return {at,box,round,anchor};
}

function promenade(){
  const s=site('corniche',482);
  s.groundPaint.push([22,[...bank.flat(),...inner.flat()]]);
  // The wall follows each change of direction, with granular height sampling.
  for(let i=1;i<lengths.length;i++){
    const length=lengths[i]-lengths[i-1],n=Math.ceil(length/4.6),w=length/n;
    for(let j=0;j<n;j++){
      const {box}=frame(s,...station(lengths[i-1]+(j+.5)*w));
      box(stone,0,.15,w+.055,.46,0,.86);
      box(47,0,.15,w+.09,.53,.85,.095);
      if(j%2===0)box(stone,-w/2,.15,.38,.57,0,1.06);
    }
  }
  // Shelters by the quay and on the fort approach.
  const shelters=[104,478,571];
  for(const d of shelters){
    const {box,round}=frame(s,...station(d));
    box(stone,0,1.82,4.9,3.6,0,.2);
    for(const x of [-2.08,2.08])for(const z of [.54,3.04]){
      box(rose,x,z,.46,.46,.19,.59);
      round(stone,x,z,.74,.17,2.33);
      box(rose,x,z,.47,.47,2.9,.29);
    }
    box(rose,0,1.8,5.04,3.74,3.13,.34);
    box(bronze,0,1.8,5.23,3.91,3.46,.12);
    round(bronze,0,1.8,3.53,1.92,1.64,11);
    round(23,0,1.8,5.08,.075,.53,16);
    box(stone,0,.82,3.58,.52,.19,.39);
  }
  for(let d=12;d<830;d+=19){
    if(shelters.some(a=>Math.abs(a-d)<5))continue;
    const {box}=frame(s,...station(d));
    for(const u of [-.87,.87])box(20,u,1.04,.23,.63,0,.48);
    box(36,0,1.04,2.32,.59,.46,.13);
    box(36,0,.79,2.32,.15,.56,.41);
  }
  for(let d=15;d<830;d+=27){
    const {round,box}=frame(s,...station(d));
    const v=4.25;
    round(iron,0,v,-.38,.24,.83,16);
    round(bronze,0,v,.42,.26,.09,16);
    round(iron,0,v,.5,.127,.95,16);
    round(iron,0,v,1.39,.076,5.08);
    round(bronze,0,v,6.4,.09,.4,16);
    for(const dir of [-1,1]){
      for(let j=0;j<8;j++){
        const y=5.95+.23*Math.sin(j*Math.PI/7);
        box(iron,dir*(.08+j*.145),v,.175,.078,y,.11);
      }
      const u=dir*1.1;
      round(iron,u,v,5.52,.047,.5);
      round(iron,u,v,5.47,.31,.13,16);
      round(bulb,u,v,5.17,.21,.31,16);
      round(iron,u,v,5.13,.22,.065,16);
    }
  }
  return s;
}
function souq(){
  const s=site('mutrahsouq',49);
  const {box,round,at}=frame(s,.43,17.15,.989,.148);
  market(s);
  // Raised, open-sided entry aligned with the mapped split staircase.
  box(rose,0,0,8.65,8.56,0,2.38);
  box(cream,0,0,8.8,8.72,2.37,.16);
  for(const side of [-1,1]){
    for(const end of [-1,1]){
      box(rose,3.59*side,3.59*end,1.48,1.48,2.52,6.95);
      box(cream,2.89*side,4.29*end,.3,.25,2.52,3.01);
      box(cream,4.29*side,2.89*end,.25,.3,2.52,3.01);
      for(let j=0;j<22;j++){
        const y=5.52+j*.12,w=2.88*(1-Math.sqrt(1-(j/22)**1.42)),u=2.87-w/2;
        if(w>.01){
          box(rose,u*side,3.91*end,w,.83,y,.124);
          box(rose,3.91*side,u*end,.83,w,y,.124);
        }
        box(cream,(2.86-w)*side,4.3*end,.39,.24,y,.13);
        box(cream,4.3*side,(2.86-w)*end,.24,.39,y,.13);
      }
      round(23,4.15*side,4.15*end,9.46,.062,.56,16);
    }
    box(rose,0,3.89*side,8.62,.88,8.03,1.42);
    box(rose,3.89*side,0,.88,8.62,8.03,1.42);
    for(let j=0;j<12;j++){
      const u=side*(1.04+j*.31),y=2.14-j*.166;
      box(rose,u,-5.22,.32,2.31,0,y);
      box(cream,u,-5.22,.325,2.34,y,.042);
      box(cream,u,-6.33,.31,.13,y,.94);
    }
    // White openwork parapet along the return ramp.
    for(let i=0;i<21;i++){
      const v=-4.3+i*.48;
      box(cream,side*4.51,v,.13,.13,2.32,.94);
    }
    box(cream,side*4.51,.49,.21,9.99,3.21,.13);
    box(rose,side*4.46,.49,1.24,9.99,0,2.35);
  }
  box(rose,0,-5.16,1.8,2.32,0,2.38);
  box(cream,0,-5.16,1.8,2.32,2.37,.13);
  box(rose,0,0,8.5,8.5,9.32,.18);
  round(48,0,0,9.46,3.49,2.84,11);
  round(bronze,0,0,12.22,.075,.52,16);
  s.signs.push(['MUTRAH  SOUQ','#172330',...at(0,-4.37),8.81,5.76,.76,Math.PI-.148]);
  s.signs.push(['سوق مطرح','#172330',...at(4.37,0),8.81,4.9,.81,Math.PI/2-.148]);
  // Covered passage continuing inland from the gate.
  box(25,0,12,6.2,15.7,0,2.24);
  for(let j=0;j<6;j++)for(const side of [-1,1]){
    box(rose,2.9*side,4.53+j*2.95,.44,.44,2.2,4.08);
    box(26,2.64*side,4.53+j*2.95,.22,.25,5.87,.25);
  }
  box(44,0,12,6.3,15.8,6.2,.21);
  s.groundPaint.push([22,[...at(-12,-6.67),...at(13,-6.67),...at(13,12),...at(-12,12)]]);
  return s;
}
export function addCorniche(data){
  data.sites.push(promenade(),souq(),harbour());
}

// Estimated bays on either side of the covered souq walk. Leave business names
// off individual units where the tenancy is uncertain.
function market(s){
  for(const [x,z,n,h,angle] of [[-9,23,3,8.5,.16],[14,23,4,9,.08],[27,23,4,12,-.06],[11,36,5,8,.08],[-10,36,4,7.7,.15]]){
    const {box}=frame(s,x,z,Math.cos(angle),Math.sin(angle));
    const w=n*3.4;
    box(11,0,1,w,11,0,h);
    box(4,0,-6.5,w,.4,0,4.6);
    box(cream,0,-5.55,w+.24,2.55,4.52,.24);
    box(cream,0,-4.53,w+.16,.35,h-.29,.31);
    box(11,0,-4.36,w,.25,h,.58);
    for(let j=0;j<n;j++){
      const u=(j+.5)*3.4-w/2;
      box(17,u,-4.61,3.06,.25,0,3.42);
      box(3,u,-4.78,2.78,.12,.17,2.58);
      box(bronze,u,-4.89,.08,.15,.18,2.6);
      box(j%2?bronze:rose,u,-4.85,3.15,.29,2.95,.63);
      for(let y=5.14;y<h-1.8;y+=3.2){
        box(17,u,-4.58,1.6,.19,y,1.91);
        for(const k of [-1,1])box(bronze,u+k*.99,-4.64,.35,.21,y,1.91);
        box(cream,u,-4.73,2.51,.53,y-.13,.14);
        box(cream,u,-4.69,.09,.18,y,1.9);
      }
    }
  }
}

// Two illustrative moorings in the basin. Build the flare of the hull
// in horizontal strakes, each with a pointed bow and a narrow transom.
function harbour(){
  const s=site('mutrahboats',260);
  for(const [x,z,k] of [[82,-145,.83],[159,-175,1.15]]){
    const {anchor,at,box,round}=frame(s,x,z,.8944,-.4472);
    const outline=[[-10,-1.6],[-6,-2.56],[1,-2.8],[6,-2.14],[9,-1.18],[11,0],[9,1.18],[6,2.14],[1,2.8],[-6,2.56],[-10,1.6]];
    for(let j=0;j<5;j++){
      const r=k*(.8+.05*j);
      s.p.push([0,anchor,[17,23,23,36,23][j],j*.39,.41,.4,j?1:0,outline.flatMap(([u,v])=>at(r*u,r*v))]);
    }
    box(cream,-3*k,0,6*k,3.4*k,1.96,1.21);
    box(17,-3*k,0,5.8*k,3.47*k,2.38,.69);
    for(let i=-6;i<=0;i++)box(cream,i*k,0,.11,3.52*k,2.36,.8);
    box(cream,-3*k,0,7*k,4*k,3.13,.18);
    round(bronze,2*k,0,1.95,.106,9*k,16);
    box(bronze,2*k,0,5*k,.12,1.91+7*k,.13);
    for(const side of [-1,1]){
      for(let i=-8;i<6;i+=2)round(bronze,i*k,side*2*k,1.95,.047,.67);
      box(cream,-2*k,side*2*k,12.2*k,.085,2.59,.085);
    }
  }
  return s;
}
