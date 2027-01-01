// Bella service street, July 2024. Dimensions estimated from the mapped
// corner. x increases to the viewer's left on each street-facing wall.
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { ac, pipe } from '../fittings.js';
import { chair } from './houses.js';
import { plate, rod, sub } from './row.js';
import { kit, wall, cut, spots } from './row2.js';
import { show } from './near.js';
import { fill } from './lettering.js';
import { turf } from './outside.js';

const cream = 0xeeeae0, pale = '#fffcf3', green = '#369771';
const S = {
  meal:[0,0,920,144], wash:[928,0,480,144], dark:[1416,0,620,144],
  doors:[0,152,580,196], vivid:[588,152,664,142], health:[1260,152,780,142],
  hotel:[0,360,1024,130], screen:[1032,302,222,222], menu:[1260,302,776,400],
  now:[1520,946,290,76], list:[0,506,204,320], poster:[218,506,552,310], stone:[780,540,470,230],
  dishes:[0,836,1500,180], notice:[1510,725,530,215]
};
const bases = { meal:'#cfceca', wash:'#e9e6e1', dark:'#18191c', doors:'#aaa8a4', vivid:'#131419', health:pale, hotel:'#eee7d9' };
const pair = (ar,en,a,e) => (g,w,h) => {
  fill(g,ar,'sG',w*.5,h*.28,w*.93,h*.4,a);
  fill(g,en,'sA',w*.5,h*.74,w*.93,h*.35,e);
};
const lettering = {
  meal(g,w,h) {
    fill(g,'Restaurant','sO',w*.25,h*.54,w*.46,h*.55,green);
    fill(g,'مطعم','sG',w*.74,h*.5,w*.44,h*.62,green);
  },
  wash:pair('كي الملابس','LAUNDRY','#c39098','#c39098'),
  dark(g,w,h) {
    fill(g,'BARBER','sA',w*.19,h*.57,w*.316,h*.216,'#343335');
    fill(g,'حلاقة','sG',w*.82,h*.54,w*.27,h*.34,'#343335');
    fill(g,'MODERN PROJECTS','sA',w*.2,h*.83,w*.35,h*.09,'#cccac5');
    fill(g,'مشاريع','sG',w*.86,h*.17,w*.19,h*.12,pale);
    fill(g,'الحديثة','sG',w*.86,h*.81,w*.2,h*.12,pale);
    g.strokeStyle='#444448'; g.lineWidth=4;
    for(const r of [45,53]) { g.beginPath();g.arc(w/2,h/2,r,0,Math.PI*2);g.stroke(); }
  },
  doors:pair('للأبواب والنوافذ والمطابخ','DOORS & WINDOWS & KITCHEN','#ef9b28',pale),
  vivid:pair('سبا حيوي للقدم و الرأس','VIVID FOOT & HEAD SPA',pale,'#ce4262'),
  health(g,w,h) {
    fill(g,'مركز العافية للطب التقليدي','sG',w*.584,h*.32,w*.78,h*.36,'#275237');
    fill(g,'AL AFIA TRADITIONAL MEDICINE CENTER','sA',w*.584,h*.735,w*.79,h*.29,'#275237');
    g.lineWidth=7;g.strokeStyle='#b2984c';g.beginPath();g.arc(73,71,55,0,7);g.stroke();
    g.fillStyle='#72a448';
    for(const dir of [-1,1]){
      g.beginPath();g.ellipse(73+dir*15,71,9,30,dir*.61,0,7);g.fill();
    }
  },
  hotel(g,w,h) {
    fill(g,'AL-BAYRAHAA','sA',w*.225,h*.26,w*.33,h*.31,'#2f372a');
    fill(g,'HOTEL APARTMENTS','sA',w*.225,h*.73,w*.42,h*.35,'#b85c3e');
    fill(g,'البيرحاء','sG',w*.74,h*.25,w*.25,h*.33,'#2f372a');
    fill(g,'شقق فندقية','sG',w*.74,h*.71,w*.4,h*.42,'#b85c3e');
    g.fillStyle='#c4713d';g.beginPath();g.arc(w*.48,h*.52,39,0,7);g.fill();
  }
};
function dishes(g,w,h,n) {
  const r=rng(704);
  for(let i=0;i<n;i++){
    const a=i*w/n, u=w/n;
    g.fillStyle=['#743721','#302520','#be6135','#453028'][i%4];g.fillRect(a,0,u-2,h);
    g.save();g.translate(a+u*.5,h*.48);g.scale(u,h);
    for(const [size,c] of [[.448,'#e6ded0'],[.399,'#fff4d0'],[.37,'#d19a54']]){
      g.fillStyle=c;g.beginPath();g.arc(0,0,size,0,7);g.fill();
    }
    for(let k=0;k<460;k++){
      const a=r()*6.28,d=.335*Math.sqrt(r());
      g.fillStyle=r.pick(['#edd69e','#c57537','#a64d23','#f4e0a6','#854125','#78863d']);
      g.beginPath();g.ellipse(Math.cos(a)*d,Math.sin(a)*d,.012,.029,a,0,7);g.fill();
    }
    g.restore();
  }
}
const decals={
  dishes:(g,w,h)=>dishes(g,w,h,8),
  menu(g,w,h){
    dishes(g,w,h,2);
    const r=rng(555);
    for(let i=0;i<85;i++){
      g.fillStyle=r.pick(['#894324','#b2542b','#77441c','#612814','#cf7424']);
      g.beginPath();g.ellipse(r.r(84,316),r.r(103,261),r.r(13,36),r.r(8,18),r()*3,0,7);g.fill();
    }
    for(let i=0;i<17;i++){
      g.fillStyle=r.pick(['#46883a','#4f6828','#ea3d20','#f4f0e5']);
      g.beginPath();g.arc(r.r(490,664),r.r(102,238),r.r(6,18),0,7);g.fill();
    }
    g.fillStyle='#aa341d';g.fillRect(0,h*.8,w*.72,h*.2);},
  stone(g,w,h){
    const r=rng(73);g.fillStyle='#b8a38a';g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=23)for(let x=-r()*84;x<w;){
      const l=r.r(32,120);g.fillStyle=r.pick(['#b59874','#dfccae','#a68b6d','#c3a88b','#e4d6c2']);g.fillRect(x,y,l-2,21);x+=l;
    }
  },
  screen(g,w,h){
    g.fillStyle='#776e60';g.fillRect(0,0,w,h);g.strokeStyle='#e6e0d2';g.lineWidth=3;
    for(let x=0;x<=w;x+=22)for(let y=0;y<=h;y+=22){
      g.save();g.translate(x,y);g.strokeRect(-8,-8,16,16);g.rotate(Math.PI/4);g.strokeRect(-8,-8,16,16);g.restore();
    }
  },
  now(g,w,h){
    fill(g,'مفتوح الآن','sG',w*.5,h*.24,w*.94,h*.42,pale);
    fill(g,'NOW OPEN','sA',w*.5,h*.75,w*.96,h*.31,pale);
  },
  list(g,w,h){
    g.fillStyle=pale;g.fillRect(0,0,w,h);g.strokeStyle='#9d354a';g.lineWidth=5;g.strokeRect(5,5,w-10,h-10);
    g.fillStyle='#907f84';for(let y=26;y<h-12;y+=11)for(let x=13;x<w-10;x+=60)g.fillRect(x,y,51,3);
  },
  poster(g,w,h){
    const r=rng(234);g.fillStyle=pale;g.fillRect(0,0,w,h);
    for(let x=48;x<486;x+=55)for(let y=22;y<290;y+=34){
      g.fillStyle=r.pick(['#15aabb','#c55970','#ece074','#80b541','#386495','#d57928']);g.fillRect(x,y,54,33);
    }
  },
  notice(g,w,h){g.fillStyle=pale;g.fillRect(0,0,w,h);g.fillStyle='#286294';g.fillRect(195,148,335,67);g.fillStyle='#866843';g.fillRect(75,52,349,16);}
};
const {materials,sign,print}=kit(S,bases,lettering,decals,'bellaBack');
export function rearMaterials(W){
  materials(W);
  W.lamplit.push([W.m.bellaBack,.66],[W.m.bellaBackup,.76]);
}
const sticker=(b,n,a,e,y,t,z=-.061)=>print(b,'bellaBack',n,e,a,y,t,z);
const windowAt=(x,w,y=5.15,h=1.75,nx=3)=>({x0:x-w/2,x1:x+w/2,y0:y,y1:y+h,nx,ny:1,f:0xf5f0e5,d:.21});
const fascia=(b,key,a,e,y,t,c,far,d=.5)=>{
  sign(b,key,a,e,y,t,d,c,far,{off:.046});
  if(!far){
    const x=(a+e)/2;
    spots(b,[a+.53,x,e-.53],y,-d*.49);
    b.box('metal',x-.26,x+.26,t,t+.29,-d,-d+.07,0x343535,'');
    b.face('plain',x-.208,x+.208,t+.04,t+.25,-d-.006,0xe9e7d7);
  }
};
export function hotelShops(b){
  sign(b,'health',16.49,19.86,2.82,3.47,.14,0xf3ecdb,false,{off:.014});
  sign(b,'vivid',13.35,16.46,2.82,3.47,.14,0x17181b,false,{off:.014});
  sign(b,'hotel',6.73,13.33,2.82,3.47,.14,0xeee7d9,false,{off:.018});
  sticker(b,'now',14.55,15.26,1.65,2.08,.114);
  for(const x of [6.57,13.5])plate(b,x,1.8,-.02);
  for(const x of [8.21,11.79]){
    b.cyl('metal',x,.08,-.46,.014,.014,1.11,8,0x9c8568);
    sub(b,place(x,1.34,-.46),()=> {
      for(let i=0;i<18;i++){
        const u=i*.04-.36,v=Math.sqrt(Math.max(0,.13-u*u));
        b.box('board',u,u+.041,-v,v,-.02,.02,0xe5c68a,'');
      }
    });
  }
}
export function backStreet(b,L,q,far){
  const bays=[[.48,4.25],[4.96,7.28],[12.61,19.61]];
  wall(b,L,q.len,[...bays.map(([a,e])=>cut(a,e,0,3.18)),windowAt(3.18,.56,5.84,.85,1),windowAt(6.08,1.6),windowAt(14.61,1.6),windowAt(17.58,.58,5.84,.85,1)],cream,far);
  for(const [i,[a,e]] of bays.entries())show(b,a,e,3.18,far,i===1?{bars:cream,n:3,rail:2.83}:{in:i?'cafe':'glass',n:4,at:1,two:true});
  fascia(b,'dark',.02,4.49,3.02,4.65,0x191a20,far,.7);
  fascia(b,'wash',4.51,8.16,3.22,4.62,0xe6e2de,far);
  fascia(b,'meal',12.13,20.12,3.22,4.62,0xd3d0ca,far);
  for(const [a,e] of [[0,8.19],[12.11,20.1]])b.box('render',a,e,8.6,9.18,-.06,.32,cream,'');
  for(const x of [8.6,10.75])sticker(b,'screen',x,x+1.2,5.06,6.44);
  if(far)return;
  for(const [a,e] of [[.02,.48],[4.24,4.53]])b.box('board',a,e,0,3.03,-.16,0,0x19191d,'');
  sticker(b,'stone',7.28,8.14,.04,3.18);
  sticker(b,'list',6.57,7.12,1.47,2.36);
  sticker(b,'menu',12.66,16.29,1.06,3.06);
  sticker(b,'menu',16.69,18.47,1.48,3.06);
  sticker(b,'dishes',12.66,18.47,.43,1.03);
  for(const x of [16.35,18.5])b.box('stone',x,x+.22,.12,3.19,-.15,.03,0xb89d7f,'s');
  const r=rng(82); for(const x of [10.43,11.54])ac(b,x,3.21,r);
  for(const x of [11.05,12.02])pipe(b,x,.08,8.72,0xdad7ca);
  plate(b,7.99,1.62,-.074);
  for(const x of [4.9,6.12,7.34,13,15.5,18.5])b.box('plain',x,x+.016,4.6,8.59,-.019,0,0xc9c7c2,'s');
}

export function backCorner(b,L,q,far){
  const openings=[[.66,3.76],[4.42,7.71],[8.16,10.23],[11.02,13.8],[15,19.38]];
  const windows=[1.98,6.09,13.24,17.29].map(x=>windowAt(x,2.6,5.05,1.98,4));
  wall(b,L,q.len,[...openings.map(([a,e])=>cut(a,e,0,3.12)),...windows,windowAt(9.18,1.02,4.12,3.64,1),windowAt(20.2,.61,5.92,.8,1)],cream,far);
  for(const [i,[a,e]] of openings.entries())show(b,a,e,3.12,far,{n:i===2?2:4,at:1,two:i===0,in:i<2?'cafe':i===2?undefined:'glass'});
  for(const x of [1.98,6.09,13.24,17.29])b.box('metal',x-1.3,x+1.3,5.45,5.5,-.03,.16,cream,'');
  for(const [a,e] of [[0,8.17],[10.14,20.91]]){
    b.box('render',a,e,3.6,4.93,-.34,0,cream,'s');
    b.box('stone',a,e,4.89,5.01,-.47,.03,0xe7dfd0,'');
    b.box('render',a,e,8.56,9.18,-.15,.35,cream,'');
  }
  for(const x of [8.07,9.94])b.box('render',x,x+.24,3.26,9.94,-.27,.03,cream,'s');
  b.box('render',8.07,10.18,7.8,9.95,-.2,.75,cream,'');
  sticker(b,'notice',8.25,10,8.22,9.24,-.22);
  fascia(b,'meal',-.02,8.12,3.22,4.61,0xd3d0ca,far,.62);
  fascia(b,'doors',17.42,20.91,3.19,4.83,0xa4a5a4,far,.6);
  b.box('stone',.12,9.65,0,.36,-8.2,0,0xc5ae92,'b');
  b.box('stone',3.3,5.1,0,.18,-8.54,-8.19,0xd3bfa6,'b');
  if(far)return;
  for(const [a,e] of [[.01,.66],[3.77,4.42],[7.72,8.13]])sticker(b,'stone',a,e,.02,3.17);
  sticker(b,'dishes',.28,7.91,2.71,3.14);
  sticker(b,'menu',4.45,7.67,1.51,2.66);
  sticker(b,'poster',11.22,13.57,1.19,2.56);
  for(const x of [8.05,10.6,14.43,19.6])plate(b,x,1.84,-.088);
  // Adjacent Omani and Pakistani flag stickers inside the entrance.
  for(const [y,c] of [[1.84,0x16663e],[2.28,0xc63731]])b.box('plain',1.07,1.89,y,y+.42,-.053,-.039,c,'s');
  b.box('plain',1.71,1.89,1.84,2.26,-.06,-.052,0xf5f4eb,'s');
  for(const [y,c] of [[2.28,0x21804b],[2.56,0xffffff]])b.box('plain',1.07,1.7,y,y+.14,-.06,-.052,c,'s');
  for(const [a,e] of [[.12,3.3],[5.1,9.65]]){
    b.box('stone',a,e,.36,.98,-8.2,-7.95,0xa28a71,'');
    sticker(b,'stone',a,e,.04,.97,-8.21);
    b.box('stone',a-.02,e+.02,.98,1.04,-8.24,-7.91,0xeee6d8,'');
  }
  for(const x of [.14,9.42])b.box('stone',x,x+.2,.36,.88,-8.1,-.26,0xb3987b,'');
  turf(b,.36,2.97,-7.95,-.6,rng(411),.38,0x577733);
  for(let i=0;i<6;i++){
    const z=-1.23-i*1.17;
    b.box('fabric',.49,1.49,.39,.52,z-.47,z+.47,0xab5834,'');
    for(let k=0;k<5;k++)b.box('fabric',.48,1.49,.52,.532,z-.4+k*.19,z-.32+k*.19,k%2?0x402c29:0xd9a664,'');
  }
  for(const x of [.33,3.25,5.18,9.45]){
    rod(b,'metal',[x,.4,-8.04],[x,3.35,-8.04],.029,0x474542);
    for(let i=0;i<14;i++){
      const y=j=>3.35-.43*Math.sin(j*Math.PI/14);
      rod(b,'plain',[x,y(i),-8.04+i*.56],[x,y(i+1),-8.04+(i+1)*.56],.011,0x373530);
      if(i%2)b.cyl('glow',x,y(i)-.1,-8.04+i*.56,.042,.035,.085,8,0xffdd99);
    }
  }
  for(const z of [-3.2,-6.15]){
    b.cyl('metal',7,.36,z,.041,.041,.72,10,0x72716e);
    b.box('plain',6.44,7.56,1.08,1.13,z-.37,z+.37,0xe9e6da,'');
    sub(b,place(0,.36,0),()=>{for(const s of [-1,1])chair(b,7+s*.94,z,s*Math.PI/2,0x58504a);});
  }
  b.box('metal',9.7,10.71,.02,1.61,-2.06,-.53,0x674436,'');
  sticker(b,'stone',9.72,10.69,.67,1.59,-2.07);
  for(const y of [.13,.87])b.face('plain',9.81,10.6,y,y+.47,-2.08,0x291d17);
}
