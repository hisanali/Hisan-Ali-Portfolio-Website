import {corner} from './mabelah-detail.js';
import {shopRow} from './shop-rows.js?v=24';
// Modelled from Gobra storefront and Mabellah corner / side / evening photos.
// Coordinates are metres along the mapped edge, measured from its first corner.
// The frame and interior run behind the cladding so the view through each bay
// changes with the observer. Dimensions beyond the footprint are estimates.
const IVORY=24, RED=21, GREY=22, BRASS=23, WHITE=11;
const TILE=25, LIGHT=26, TURF=27, INTERIOR=28, STEEL=29;

import {regionalBella} from './bella-regional.js?v=24';
export function showroom(s,front,solid,plan) {
  s.windows=[];
  s.groundPaint=[];
  // The paving is visible in the exterior views. Stop short of the road,
  // letting the existing mapped road layer retain priority at its edge.
  for(const i of plan?[]:s.id==='gobra'?[0]:[1,2]){
    const {at,L}=front(i),reach=s.id==='gobra'?16:9;
    s.groundPaint.push([17,[...at(-0.65,0),...at(L+0.65,0),...at(L+0.65,reach),...at(-0.65,reach)]]);
  }
  if(s.id==='mabellah'){
    const {at,L}=front(1);
    s.groundPaint.push([17,[...at(L,0),...at(L+9,0),...at(L+9,9),...at(L,9)]]);
  }
  function facade(i) {
    const {at,band,sign,L}=front(i);
    function window(u,w,y,h,d,depth,lit=true) {
      const back=d-depth;
      band(INTERIOR,u,w,y,h,back,0.14);
      for(const side of [-1,1]){
        band(GREY,u+side*w/2,0.07,y,h,d,depth);
        band(STEEL,u+side*(w/2-0.06),0.04,y,h,d-0.1,0.05);
      }
      band(TILE,u,w,y,0.09,d,depth);
      band(GREY,u,w,y+h-0.1,0.10,d,depth);
      if(lit){
        const count=Math.max(2,Math.round(w/1.4));
        for(let j=0;j<count;j++){
          const x=u-w/2+(j+0.5)*w/count;
          band(LIGHT,x,0.23,y+h-0.145,0.05,d-0.30,0.15);
          const central=s.id==='gobra' && Math.abs(u-L/2)<0.2;
          if(central && y<1) continue; // leave the entry doors clear
          if(central){
            if(j===1) s.p.push([1,0,WHITE,...at(u,back+0.94),y+0.11,0.85,0.65,0,13,i]);
            continue;
          }
          const pattern=(Math.floor(u*3)+j+i+Math.round(y))%4;
          if(pattern===0) continue;
          if(pattern===1){
            band(BRASS,x,0.045,y+0.16,h*0.72,back+0.24,0.06);
            band(STEEL,x,0.28,y+h*0.72,0.042,back+0.54,0.36);
          }else{
            band(pattern===2?TILE:GREY,x,0.77,y+0.1,0.65,back+0.76,0.54);
            band(WHITE,x,0.83,y+0.75,0.06,back+0.79,0.61);
            s.p.push([1,0,WHITE,...at(x,back+0.49),y+0.8,0.31,0.18,0,13,i]);
            band(STEEL,x,0.032,y+0.82,0.32,back+0.29,0.04);
          }
        }
      }
      const [x,z]=at(u,d-0.15),[a,b]=at(u,d+0.85);
      s.windows.push([x,z,y+h/2,w-0.04,h-0.08,Math.atan2(a-x,b-z)]);
      const panes=Math.max(1,Math.round(w/1.45));
      for(let j=1;j<panes;j++) band(STEEL,u+w*(j/panes-0.5),0.03,y,h,d-0.115,0.04);
    }
    function labels(u,w,y,d,items) {
      const pitch=w/items.length;
      items.forEach(([en,ar],j)=>{
        const x=u+w/2-pitch*(j+0.5);
        for(const [name,offset] of [[ar,0.35],[en,0]]){
          band(GREY,x,pitch*0.87,y+offset-0.115,0.26,d,0.055);
          sign(name,'#fff',x,y+offset,pitch*0.80,0.24,d+0.018);
        }
      });
    }
    return {at,band,sign,L,window,labels};
  }
  const categories=[['CERAMICS','سيراميك'],['SHOWERS','دشات'],['SANITARY','صحية'],['FAUCETS','خلاطات'],['SINKS','مغاسل']];
  // Wording on the Gobra plaques, read from the November 2026 street photograph.
  const gobraLabels=[['CERAMICS','سيراميك'],['SHOWERS','دشاش'],['SANITARY','صحي'],['FAUCETS','حنفيات'],['SINKS','مغسلة']];
  if(plan){
    const F=facade(0);
    const labels=plan.id==='jaalan'?[categories[0],categories[1],categories[3],categories[4],categories[2]]:categories;
    s.groundPaint.push(regionalBella(plan,F,labels));
    shopRow(s,plan,F);
    return;
  }
  if(s.id==='gobra'){
    const {at,band,sign,L,window,labels}=facade(0);
    const c=L/2;
    s.a[0]=[1.13,-14.28,0.85];
    band(IVORY,c,L,0,8.35,-2.2,26.45);
    band(TILE,c,L,0,0.37,0.05,2.26);
    for(const side of [-1,1]) band(IVORY,c+side*(c-0.21),0.42,0,8.26,0.07,2.36);
    for(const u of [L/3,L*2/3]) band(IVORY,u,0.34,0,7.12,0.03,2.31);
    for(let j=0;j<3;j++){
      const u=(j+0.5)*L/3;
      window(u,3.85,0.37,2.62,-0.08,1.94);
      window(u,3.85,3.89,2.31,-0.10,1.91);
    }
    band(IVORY,c,L,2.98,0.93,0.12,2.45);
    band(IVORY,c,L+0.5,6.18,1.82,0.51,2.81);
    band(GREY,c,L+0.5,6.15,0.045,0.48,0.71);
    band(IVORY,c,L,7.95,0.65,-0.36,2.2);
    band(GREY,c,L+0.10,8.60,0.15,-0.27,2.4);
    band(IVORY,c,4.15,7.98,1.42,-0.19,4.25);
    band(GREY,c,4.5,9.40,0.18,-0.05,4.55);
    band(GREY,c,0.36,8.15,0.24,-0.16,0.05);
    labels(c*1.66,3.64,3.25,0.17,gobraLabels.slice(0,2));
    labels(c,1.8,3.25,0.17,[gobraLabels[2]]);
    labels(c*0.34,3.64,3.25,0.17,gobraLabels.slice(3));
    sign('Bella','#1356ac',L*0.845,7.21,3.45,1.03,0.56);
    sign('bathing luxury','#162443',L*0.845,6.62,2.13,0.30,0.56);
    sign('بيلا','#1356ac',L*0.155,7.23,3.35,1.07,0.56);
    sign('حمامات فاخرة','#162443',L*0.155,6.62,2.45,0.36,0.56);
    // Three tilted tiles beside the Arabic name.
    for(const [u,y] of [[4.0,7.5],[3.55,7.5],[3.55,7.05]]) band(30,u,0.4,y,0.4,0.6,0.08);
    sign('WATER STUDIO','#1356ac',c,6.8,3.64,0.51,0.56);
    band(30,c,0.75,7.46,0.13,0.60,0.10);
    band(30,c-0.28,0.17,7.16,0.51,0.61,0.11);
    band(30,c-0.06,0.59,7.65,0.09,0.61,0.11);
    for(const side of [-1,1]) band(STEEL,c+side*0.13,0.045,1.24,0.8,-0.11,0.15);
    // Three full-width nosings, green landing and metal handrails.
    for(let i=0;i<3;i++){
      for(const [left,right] of [[-0.27,c-2.74],[c-1.76,L+0.27]]){
        const u=(left+right)/2,w=right-left;
        band(WHITE,u,w,i*0.12+0.001,0.129,1.5-i*0.34,1.65-i*0.34);
        band(TURF,u,w,0.13+i*0.12,0.014,1.51-i*0.34,1.63-i*0.34);
      }
    }
    // Sloped access beside the steps. Local x,z,elevation and indexed triangles.
    s.p.push([3,0,GREY,0,0.42,0,0,[...at(c-2.74,0.0),0.42,...at(c-1.76,0.0),0.42,
      ...at(c-1.76,2.55),0.005,...at(c-2.74,2.55),0.005],[0,1,2,0,2,3]]);
    for(const u of [c-2.74,c-1.76]){
      for(const d of [0.22,1.45]) band(STEEL,u,0.045,0.1,1.05,d,0.045);
      band(STEEL,u,0.045,1.15,0.045,1.46,1.29);
    }
  } else {
    corner(s,front,facade);
  }
}
