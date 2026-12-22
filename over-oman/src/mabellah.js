import {adjacent} from './mabelah-detail.js';
import {block} from './mabellah-plans.js';
const ivory=24,stone=20,steel=29,trim=23,glass=17,grey=22,white=11;
// These rows follow the forecourts visible in the exterior photographs and
// overhead views. Coordinates use the same directed way edges as the facades.
const rows=[
  ['bella',1,3.92,6,0.3],['bella',2,3.94,6,4.7],['mb74',2,5.2,6,1.4],
  ['mb76',1,4.6,7,1.15],['mb77',0,3.45,7,1.1],['mb14',4,4.4,11,1.8]
];
export function localParking(showroom){
  const cars=[];
  for(const [key,i,d,n,start] of rows){
    const {ring,x,z}=key==='bella'?showroom:block[key];
    const j=i*2,k=(j+2)%ring.length,dx=ring[k]-ring[j],dz=ring[k+1]-ring[j+1],l=Math.hypot(dx,dz);
    for(let b=0;b<n;b++){
      if((key==='mb77'&&b===3)||(key==='mb14'&&b%4!==2))continue;
      const seed=key==='bella'?(i===1?[0,3,1,0,6,2]:[4,1,3,0,3,2])[b]:cars.length*19+j+b*7;
      if(key!=='bella'&&seed%7===2&&b%3===0)continue;
      const u=start+2.61*b+1.27,off=d+Math.sin(seed)*0.22,dir=key==='bella'?-1:seed%3?1:-1;
      cars.push([x+ring[j]+(dx*u+dz*off)/l,z+ring[j+1]+(dz*u-dx*off)/l,dir*dz/l,-dir*dx/l,seed]);
    }
  }
  // East shoulder and the parking strip opposite the hotel.
  for(const [x,z,n] of [[57,-4,4],[50,14,3]]){
    for(let i=0;i<n;i++){
      if(i===1&&n===5)continue;
      cars.push([216824.95+x-i*1.03,-241144.34+z+i*2.61,0.93,0.37,49+n*5+i*17]);
    }
  }
  return cars;
}

export function neighbourhood(s,front,solid){
  const p=block[s.id],hotel=s.id==='mb77',masjid=s.id==='mb14';
  const h=hotel?29.4:masjid?7.6:p.height||({mb73:8.2,mb74:7.7,mb76:7.25})[s.id];
  const material=masjid?ivory:hotel?white:s.id==='mb74'?24:stone;
  s.hero=0;
  s.groundPaint=[];
  s.a[0]=[0,0,1.5];
  solid(material,0,h,p.ring);
  function apron(i,depth){
    const {at,L}=front(i);
    s.groundPaint.push([17,[...at(0,0),...at(L,0),...at(L,depth),...at(0,depth)]]);
  }
  for(const [key,i,d,n,start] of rows){
    if(key!==s.id)continue;
    apron(i,d+(hotel?2.45:3.7));
    if(masjid||hotel){
      const {band}=front(i);
      for(let j=0;j<=n;j++)band(white,start+j*2.61,0.084,0.008,0.014,d+2.45,4.9);
    }
  }
  if(s.id==='mb76'){
    apron(0,11);
    // Shade tree on the corner and a continuous footway along the shopfronts.
    const {band,L}=front(1);
    band(20,L/2,L,0.003,0.116,1.61,1.72);
    for(let j=0;j<20;j++)band(j%2?24:20,j+0.55,0.986,0.008,0.136,1.68,0.19);
  }
  if(hotel){
    const {at,L,band}=front(0);
    s.groundPaint.push([17,[...at(-23,11.8),...at(L+7,11.8),...at(L+7,20.6),...at(-23,20.6)]]);
    for(let j=-7;j<11;j++)band(white,j*2.63,0.08,0.005,0.018,17.3,5);
  }
  adjacent(s,front,h);
  if(s.id==='mb73')apron(2,9);
  if(s.id==='shops10')apron(1,8);
  if(s.id==='shops9')apron(0,7);
  if(masjid){
    apron(2,10);apron(0,6);apron(5,7);
    const roof=front(4);
    roof.band(stone,11,6.6,h-0.45,1.38,-11,7.8);
    roof.band(ivory,11,6.8,h+0.88,0.14,-10.86,8.06);
    for(let j=0;j<3;j++)roof.band(steel,21+2*j,1.26,h-0.45,1.22,-4.5,1.22);
    // Al Shurah. Low stepped stone parapet and one tower near the north entry.
    for(let i=0;i<6;i++){
      const {band,L}=front(i);
      band(trim,L/2,L,1.95,0.18,0.12);
      band(stone,L/2,L,6.47,0.62,0.32,0.55);
      band(trim,L/2,L,6.43,0.085,0.44);
      const count=Math.round(L/4.5);
      for(let j=0;j<count;j++){
        const x=(j+0.5)*L/count;
        const door=(i===4&&j===3)||(i===2&&j===2);
        band(door?23:glass,x,2.06,door?0:2.2,door?4.54:2.34,0.105);
        for(const side of [-1,1])band(white,x+side*1.17,0.26,0,4.62,0.21);
        for(let a=0;a<7;a++){
          const w=2.2-a*0.28;
          band(glass,x,w,4.54+a*0.14,0.15,0.12);
          for(const side of [-1,1])band(white,x+side*(w/2+0.08),0.25,4.54+a*0.14,0.16,0.24);
        }
        for(let a=-1;a<=1;a++)band(steel,x+a*0.45,0.055,2.22,2.32,0.15);
      }
      for(let u=0.45;u<L;u+=0.8)band(ivory,u,0.36,h,0.31,0.08,0.46);
    }
    s.p.push([1,0,white,14,-9,0,1.38,25.5,0.36,3]);
    const {band}=front(4);
    for(let j=0;j<3;j++)band(stone,15.9,5.7,j*0.13+0.001,0.13,1.3-j*0.36,1.45-j*0.36);
    return;
  }
  for(let i=0;i<4;i++){
    const {band,L,at,sign}=front(i),mid=L/2;
    const main=s.id==='shops10'?i===1||i===0:hotel?i===0:s.id==='mb74'?i===2:s.id==='mb76'?i<2:i===0||i===1;
    const spans=Math.max(2,Math.round(L/(main?4.75:5.4)));
    const levels=Math.max(0,Math.round((h-4.6)/3.18));
    band(stone,mid,L,h-0.64,0.21,0.24,0.44);
    band(ivory,mid,L,h-0.27,0.23,0.33,0.55);
    for(let j=0;j<spans;j++){
      const pitch=L/spans,u=pitch*(j+0.5);
      if(main){
        band(grey,u,pitch-0.14,0,3.28,0.14,0.28);
        for(let k=-1;k<=1;k++)band(glass,u+k*(pitch-0.4)/3,(pitch-0.4)/3-0.07,0.13,2.85,0.21);
        band(j%3===0?steel:ivory,u,pitch-0.06,3.08,0.65,0.46,0.63);
        band(stone,u+pitch/2-0.12,0.23,0,3.78,0.41,0.7);
        band(steel,u,pitch-0.1,3.72,0.13,0.67,0.98);
      }
      for(let floor=0;floor<levels;floor++){
        const y=4.18+floor*(h-4.6)/levels;
        const w=hotel?1.48:main?1.76:1.22;
        band(stone,u,w+0.3,y,1.83,0.09);
        band(glass,u,w,y+0.13,1.5,0.14);
        band(ivory,u,0.07,y+0.13,1.5,0.19);
        band(ivory,u,w+0.42,y-0.03,0.16,0.32,0.42);
        if(hotel&&i!==0&&j===1)band(steel,u+1.32,0.72,y+0.15,0.57,0.43,0.47);
      }
    }
    if(s.id==='shops10'&&i===1){
      band(22,mid,L*0.76,3.02,1.12,0.58,0.68);
      sign('TAILOR SIGN','#ffffff',mid,3.69,L*0.55,0.71,0.62);
      sign('DIGITAL PRINTING','#ffffff',mid,3.25,L*0.47,0.33,0.62);
    }
    if(hotel&&main){
      // Five staggered perforated screens. Open cells expose the windows.
      for(const [f,y,top,w] of [[0.08,6.6,28.7,2.1],[0.2,3.8,19.8,1.75],[0.5,10.3,24.3,4.05],[0.8,3.8,19.8,1.75],[0.92,6.6,28.7,2.1]]){
        const u=f*L;
        band(glass,u,w,y,top-y,0.38,0.13);
        band(35,u,w,y,top-y,0.6,0.09);
        for(const side of [-1,1])band(ivory,u+side*w/2,0.16,y,top-y,0.66,0.67);
        for(const pos of [y,top])band(stone,u,w+0.45,pos,0.23,0.81,0.84);
      }
      for(let j=0;j<4;j++){
        const u=(j+0.5)*L/4,r=L/8;
        const points=[...at(u-r,0),3.8,...at(u+r,0),3.8,...at(u+r,5.6),3.8,...at(u-r,5.6),3.8,...at(u,2.8),4.83];
        s.p.push([3,0,22,0,0.55,0,0,points,[0,1,4,1,2,4,2,3,4,3,0,4]]);
        s.p.push([1,0,steel,...at(u-r,5.46),0,0.055,3.81,0,12]);
      }
      band(27,mid,1.65,0.035,0.045,5.62,5.8);
      for(const side of [-1,1])band(steel,mid+side*2.6,0.1,h,1.49,0.12);
      sign('AL BAYRAHAA HOTEL','#285775',mid,h+1.02,13.3,1.18,0.22);
    }
  }
  const {band,L,at}=front(0);
  band(ivory,L*0.63,4.2,h-0.42,hotel?3.1:1.94,-3.5,4.6);
  // Roof service runs and ventilation grilles, inside the parapet.
  const width=Math.hypot(p.ring[4]-p.ring[2],p.ring[5]-p.ring[3]);
  if(width<9)return;
  for(const offset of [1.3,1.54])band(steel,L/2,L-2.7,h-0.32,0.115,-offset,0.11);
  for(let j=0;j<(hotel?4:Math.max(1,Math.floor(L/8)));j++){
    const u=2.2+j*1.65;
    band(steel,u,1.34,h-0.42,0.93,-2,1.31);
    s.p.push([1,0,grey,...at(u,-2.66),h+0.5,0.44,0.07,0,12]);
  }
}
