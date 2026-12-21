// © OpenStreetMap contributors, ODbL. Mall 458347497, deck 1570884439, lot 810514345.
export const mom={x:222499.68,z:-240642.47,ring:[-101.28, -98.63, 100.42, -97.18, 152.01, -43.1, 150.75, 99.39, 55.57, 98.52, 55.69, 58.36, 29.18, 57.99, 29.33, 40.23, -34.22, 39.7, -34.36, 57.38, -152.08, 56.41, -151.21, -47.81],cars:[],trees:[]};
const deck=[-154.76, 56.76, -154.75, 56.41, -152.08, 56.41, -34.37, 57.39, -34.22, 39.7, 29.33, 40.23, 29.17, 58.0, 55.69, 58.36, 55.57, 98.52, 55.53, 105.49, 55.48, 121.69, 55.47, 125.45, 55.43, 138.07, 55.4, 148.61, 4.58, 148.2, -85.21, 147.5, -155.36, 146.94, -155.29, 136.35, -155.18, 119.64, -155.07, 103.32, -154.95, 85.89, -154.83, 68.03];
const lot=[-202.86, 81.46, -195.67, 81.58, -195.62, 65.24, -194.12, 62.11, -191.44, 58.66, -188.13, 56.4, -154.76, 56.76, -154.84, 68.02, -154.95, 85.89, -155.07, 103.32, -155.18, 119.64, -155.29, 136.35, -155.36, 146.94, -85.21, 147.49, 4.57, 148.2, 55.4, 148.6, 55.43, 138.07, 55.47, 125.45, 162.53, 126.04, 167.45, 129.31, 173.37, 135.39, 173.53, 250.24, 170.31, 256.98, 163.31, 260.37, -143.13, 260.41, -173.98, 258.44, -184.97, 253.36, -192.68, 244.66, -196.62, 232.68, -197.01, 214.47, -204.82, 214.3];

// Local heights and occupancy are visual estimates. Keep a clear central
// approach between the surface bays and the raised entrance forecourt.
const bays=[],rise=4.6;
for(const [z,h,groups] of [
  ...[82,98,115,132].map(z=>[z,rise,[[-146,49],[11,15]]]),
  ...[162,179,197,215,234,250].map(z=>[z,0,[[-160,21],[-89,25],[18,21],[92,25]]])
]){
  for(const [a,n] of groups){
    if(h) bays.push([a,n,z,h]); // Surface markings already come from the map.
    for(let i=0;i<n;i++){
      const x=a+i*2.73,id=Math.round(z*13+i*17+x*3)+500,dir=id%3?1:-1;
      if((id*31+i*i*7)%37<(h?19:6))mom.cars.push([mom.x+x,mom.z+z,0,dir,id,h]);
    }
  }
}
for(const x of [-14,11,-94,84])for(let z=158;z<252;z+=17)
  mom.trees.push([mom.x+x,mom.z+z,'palm',.84]);

for(const x of [-10,7])for(const z of [83,99,116,132])
  mom.trees.push([mom.x+x,mom.z+z,'tree',.65,rise+.2]);
for(const x of [-30,-20,16,26])mom.trees.push([mom.x+x,mom.z+52,'palm',.82,rise]);
for(const x of [-136,-93,-38,32])mom.trees.push([mom.x+x,mom.z+70,'tree',.69,rise+.35]);

export function modelMall(s,solid){
  const white=11,trim=29,steel=22,glass=48,copper=51;
  function box(m,x,z,w,d,y,h){
    solid(m,y,h,[x-w/2,z-d/2,x+w/2,z-d/2,x+w/2,z+d/2,x-w/2,z+d/2]);
  }
  const post=(m,x,z,y,r,h)=>s.p.push([1,0,m,x,z,y,r,h,.35,16]);
  solid(white,0,19.8,mom.ring);
  s.groundPaint=[[18,lot]];
  solid(52,rise-.55,.55,deck);
  for(let z=64;z<=145;z+=16)for(let x=-151;x<55;x+=11){
    if(Math.abs(x)<10)continue;
    box(white,x,z,.83,.87,0,rise);
  }
  for(const [x,w] of [[-82,145],[32,46]]){
    box(white,x,147.4,w,1,3.42,2.12);
    box(steel,x,147.4,w,1.1,5.53,.12);
  }
  for(const x of [-154,55])box(white,x,x<0?102:123,.55,x<0?90:49,rise,.88);
  box(white,-2,147.4,20,1,3.42,2.12);
  box(steel,-2,147.4,20,1.1,5.53,.12);
  for(const x of [-148,-96,-44,41]){
    for(const z of [90,123]){
      post(steel,x,z,rise,.11,6.4);
      box(steel,x,z,2.6,.35,rise+6.27,.17);
      for(const k of [-1,1])box(26,x+k*.96,z,.58,.31,rise+6.17,.1);
    }
  }
  for(const z of [83,99,116,132]){
    for(const x of [-10,7]){
      box(white,x,z,2.1,5,rise,.19);
      box(22,x,z,1.77,4.68,rise+.18,.04);
      for(const k of [-1,1])post(26,x,z+k*1.89,rise+.21,.09,.66);
    }
    box(white,-2,z,.17,5.6,rise+.019,.024);
  }
  for(const [a,n,z,h] of bays){
    for(let i=0;i<=n;i++)box(white,a+(i-.5)*2.73,z,.09,5.2,h+.025,.023);
    box(white,a+(n-1)*1.365,z-2.6,n*2.73,.1,h+.025,.023);
  }
  // Recessed glass lobby set into the stepped south wall.
  box(white,-2,-27,140,96,19.8,8.6);
  box(white,-2,21.2,141,.9,28.23,.46);
  box(white,-108,-8,70,104,19.8,7.9);
  box(white,101,7,76,130,19.8,8.5);
  for(let x=-135;x<-77;x+=12)box(20,x,44.3,5,.65,19.8,7.94);
  for(const [x,z,w] of [[-93,57.6,117],[42,58.55,26],[103,100,94],[-2,40.5,63]]){
    box(trim,x,z,w,.89,10.44,.43);
    box(copper,x,z,w,.81,10.88,8.44);
    box(steel,x,z,w,.98,19.31,.47);
  }
  for(const x of [-34,29])box(copper,x,49,.91,17.8,10.8,8.7);
  for(const [x,z,w] of [[-92,57.6,117],[103,100,93]]){
    box(white,x,z,w,1.42,4.7,5.66);
    for(let u=x-w/2+2;u<x+w/2;u+=6.1)box(20,u,z+.73,.13,.15,4.74,5.56);
  }
  box(glass,-2,42,33,3.7,rise,13.04);
  box(glass,-2,45,17,4.8,rise,11.84);
  for(const [z,w] of [[43.89,32],[47.48,16]]){
    for(let i=0;i<=w;i+=2)box(steel,i-2-w/2,z,.105,.19,rise,12.06);
    for(let j=1;j<6;j++)box(trim,-2,z,w,.23,rise+j*2.03,.11);
  }
  box(steel,-2,46,20,6.6,16.65,.54);
  box(26,-2,49.2,18,.19,16.56,.09);
  for(const x of [-6,2]){
    box(22,x,47.66,5,.21,rise,4.27);
    for(const k of [-1,1]){
      box(17,x+k*1.19,47.81,2.29,.18,rise+.07,3.84);
      box(trim,x+k*.16,48,.072,.18,rise+.82,1.31);
    }
    box(26,x,47.97,4.85,.14,rise+4,.082);
  }
  for(const x of [-25,21]){
    box(glass,x,41.1,12.6,.5,rise,5.7);
    box(trim,x,42.2,13,3.1,10.15,.24);
  }
  for(let i=0;i<50;i++)box(i%2?20:11,-31+i*1.18,53.5,1.18,11.8,rise,.052);
  for(const x of [-30,-20,16,26]){
    post(steel,x,55,rise,.12,5.3);
    post(26,x,55,rise+5.2,.29,.37);
  }
  for(const x of [-136,-93,-38,32]){
    box(24,x,70,6,2.2,rise,.42);
    for(let i=-2;i<=2;i++)box(i%2?steel:white,x+i,71.14,.99,.11,rise,.3);
    for(const d of [-2.55,2.55]){
      post(steel,x+d,70,rise,.105,.96);
      post(26,x+d,70,rise+.95,.13,.16);
    }
  }
  for(const x of [-126,-106,-86,-66,-46,-26,-6,14,34,54]){
    box(24,x,-35,16,51,28.4,.21);
    for(const z of [-64,-5]){
      box(20,x,z,6,3.4,28.4,1.26);
      for(const t of [-1.4,1.4])post(steel,x+t,z,29.65,1,.14);
    }
  }
  s.signs.push(['Mall Of Muscat','#283741',-16,21.75,25.82,23,3.28,0],['مسقط مول','#283741',13,21.75,25.82,22,3.69,0]);
}
