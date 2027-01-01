// July 2024 service street. Local x runs from the glass shop back toward the hotel.
import { kit, wall, cut } from './row2.js';
import { show } from './near.js';
import { fill } from './lettering.js';

const rects = {wrap:[0,0,2000,238],badge:[0,248,450,346],hair:[460,248,580,228],
  glass:[1050,248,580,228],target:[460,490,580,212],rent:[1050,490,220,185],
  styles:[1640,248,270,710],flag:[10,720,320,180],vinyl:[460,730,700,124]};
const red='#ae2231',white='#fff9e9',ink='#19191c';
const pair=(ar,en)=>(g,w,h)=>{
  fill(g,ar,'sG',w/2,h*.32,w*.92,h*.39,white);
  fill(g,en,'sA',w/2,h*.73,w*.94,h*.32,white);
};
const art={
  wrap(g){
    for(const [x,title,line] of [[485,'بالمركبات','PPF, NANO-CERAMIC AND PAINT CORRECTION'],[1515,'العناية','نانو سيراميك وتصحيح الطلاء']]){
      fill(g,title,'sG',x,91,574,126,red);
      g.fillStyle=white;g.fillRect(x-304,171,608,48);
      fill(g,line,x<500?'sA':'sG',x,194,590,36,red);
    }
    fill(g,'DESTINY GLOBAL SPC','sA',118,21,215,20,ink);
  },
  badge(g){
    g.translate(225,173);g.rotate(-.13);
    g.fillStyle=white;g.strokeStyle='#777879';g.lineWidth=12;
    g.beginPath();g.arc(0,0,159,0,Math.PI*2);g.fill();g.stroke();
    g.fillStyle=ink;g.fillRect(-211,-8,422,85);g.fillRect(-160,73,320,66);
    g.strokeStyle=red;g.beginPath();g.moveTo(-188,-63);g.bezierCurveTo(-62,-72,-67,-185,97,-69);g.lineTo(195,-40);g.lineTo(-162,-42);g.stroke();
    for(const x of [-117,121]){g.fillStyle=red;g.beginPath();g.arc(x,-35,30,0,7);g.fill();}
    fill(g,'PRISTINE','sA',0,34,390,70,white);
    fill(g,'WRAPS CO','sA',0,90,266,33,white);
    fill(g,'CAR DETAILING','sA',0,120,218,21,white);
  },
  hair(g,w,h){pair('محل حلاقة','BARBER SHOP')(g,w,h);fill(g,'WORLD POINT','sA',96,18,150,20,white);},
  glass(g){fill(g,'TEMPERED GLASS','sA',290,128,546,90,'#ff5645');fill(g,'SALES OF INSULATED GLASS','sA',160,207,274,18,'#d78868');},
  target:pair('الهدف للنقليات العامة','TARGET LINE GENERAL TRANSPORT'),
  rent(g){fill(g,'للإيجار','sG',110,48,206,58,red);fill(g,'For Rent','sA',110,119,198,49,ink);},
  vinyl(g){fill(g,'TEMPERED GLASS','sA',350,62,660,73,red);},
  flag(g){for(const [i,c] of [white,red,'#19764c'].entries()){g.fillStyle=c;g.fillRect(0,i*60,320,60);}g.fillStyle=red;g.fillRect(0,0,84,180);},
  styles(g,w,h){
    g.fillStyle=white;g.fillRect(0,0,w,h);
    fill(g,'✂','sA',135,50,220,68,ink);fill(g,'BARBER','sA',135,113,248,56,ink);
    for(let i=0;i<8;i++){
      const x=68+134*(i%2),y=215+139*Math.floor(i/2);
      g.fillStyle=['#b4a698','#dbcbb6','#564745','#998170'][i%4];g.fillRect(x-65,y-68,130,136);
      g.fillStyle=ink;g.beginPath();g.ellipse(x,y+68,60,37,0,0,7);g.fill();
      g.fillStyle=i%3?'#b47654':'#d99e78';g.beginPath();g.ellipse(x,y,35,48,.15,0,7);g.fill();
      g.fillStyle=ink;g.beginPath();g.ellipse(x,y-29,39,18+i*2,-.22,0,7);g.fill();
      if(i%3){g.beginPath();g.arc(x,y+15,34,0,Math.PI);g.fill();}
      g.fillRect(x-17,y-2,28,5);
    }
  }
};
const {materials,sign,print}=kit(rects,{wrap:'#ceb280',hair:red,glass:ink,target:red,rent:white},art,{},'wrapRow');
export function wrapsMaterials(W){
  materials(W);
  W.lamplit.push([W.m.wrapRow,.55],[W.m.wrapRowup,.72]);
}
export function wraps(b,L,q,far){
  const bays=[[.32,2.73],[3.35,5.81],[6.72,9.98],[11.26,14.16]];
  const windows=[1.58,4.55,9.97,11.35,13.65];
  wall(b,L,q.len,[...bays.map(([a,e])=>cut(a,e,0,2.97)),...windows.map(x=>({
    x0:x-.48,x1:x+.48,y0:4.65,y1:6.06,nx:3,ny:4,d:.16,f:0x24232a}))],0xeeeae0,far);
  for(const [i,[a,e]] of bays.entries()){
    show(b,a,e,2.97,far,i>1?{in:'cars',n:6,bars:0xeeeae7,rail:2.55}:{in:i?'signs':'glass',n:3,at:1});
  }
  sign(b,'wrap',6.11,14.79,2.92,4.03,.2,0xd4b884,far);
  sign(b,'hair',3.32,5.86,2.98,4,.24,0xb62e34,far);
  sign(b,'glass',.26,2.79,2.98,4,.27,0x19191c,far);
  sign(b,'target',12.22,14.66,6.74,7.65,.09,0xa53036,far);
  sign(b,'rent',7.25,8.01,6.91,7.55,.055,0xeee7da,far);
  for(const [a,e] of [[6.11,6.72],[9.98,11.26],[14.16,14.79]])b.box('board',a,e,0,2.92,-.11,0,0xd4b884,'s');
  const decal=(key,a,e,y,t,z=-.083)=>print(b,'wrapRowup',key,e,a,y,t,z);
  decal('badge',9.47,11.77,2.56,4.36,-.28);
  if(far)return;
  for(const a of [3.36,4.99])decal('styles',a,a+.81,.07,2.19);
  decal('vinyl',.95,2.13,1.71,1.93);
  for(const x of [.64,2.38])decal('flag',x-.16,x+.16,1.76,1.96);
  for(const [a,e] of bays.slice(2))b.box('metal',a,e,.38,.44,-.055,.02,0xf3f1eb,'s');
  for(const x of [.06,2.86,12.55,14.66])b.box('render',x,x+.13,4.04,6.69,-.12,0,0xefece3,'s');
  b.box('metal',2.91,3.26,.02,.56,-.23,0,0xccc5b6,'s');
  b.box('board',.01,.3,1.84,2.06,-.04,0,0x214478,'s');
}
