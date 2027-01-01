// Halban north, July 2024. Signs listed left to right as seen from the street. Local wall x runs right to left.
// The few short generic labels describe visible trades. No invented contacts.
import { kit, cut, wall, spots } from './row2.js';
import { fill } from './lettering.js';
import { show, side } from './near.js';

const signs = {
  doors:['DOORS & WINDOWS','الأبواب والنوافذ','222326','fff9eb','glass'],
  prestige:['PRESTIGE KITCHEN & CUPBOARDS','المهيبة للمطابخ والخزائن','333437','efac58','furn'],
  sale:['SALE OF DOORS','بيع الأبواب','232022','e2a244','furn'],
  best:['BEST DOORS COLLECTION','','222230','e3b571','furn'],
  natural:['NATURAL MARBLE & GRANITE','الرخام الطبيعي والجرانيت','231f21','e4b271'],
  store:['BUILDING MATERIALS','مواد البناء','262629','f0e6d4'],
  jaz:['JAZIRAT ALBALAT','جزيرة البلاط','ebe9e4','a33f35'],
  kam:['Al Kamyani Ceramic','الكمياني للسيراميك','d9dadb','983c38'],
  gulf:['GULF CERAMIC','الخليج للسيراميك','70503a','fff6e3'],
  blue:['SALE OF CERAMIC, DOOR & WINDOWS','سيراميك','242953','f5f3eb'],
  alma:['ALMA','ألما','bf3432','fffbeb','signs'],
  amal:['BUILDING MATERIALS & THERMAL','مواد البناء والعزل','b3322e','ffdf9a'],
  reem:['AL REEM','SPARE PART','29282b','ee5345','cars'],
  rovelo:['ROVELO','TIRE','262624','add75a','cars'],
  shelf:['MOUNTON','SHELF','222229','bbdc52','cars'],
  rocky:['ROCKY PLANETS TRADING','الكواكب الصخرية للتجارة','222f56','fff7de','cars'],
  panorama:['PANORAMA CERAMIC','بانوراما سيراميك','1d1d22','fffcf2'],
  makan:['AL MAKAN TURKISH DOORS','المكان للأبواب التركية','d7d0c7','a5312f','furn'],
  landmark:['LANDMARK CERAMICS','سيراميك','17171d','ffffff'],
  royal:['Royal Marble Business','','b89269','fff4db'],
  glass:['INSTALLATION OF GLASS','بيع و تركيب الزجاج ومنتجات الديكور','202124','ffc267','glass'],
  supply:['SALE OF BUILDING MATERIALS','بيع مواد البناء','ebebe8','6d9e3e'],
  ship:['الاستيراد والتصدير','شحن ونقل المركبات','403f40','f9dd9d','cars'],
  decor:['INTERIOR DESIGN & DECOR','أعمال تنفيذ التصميم الداخلي','29282b','f3efdf','furn'],
  dot:['DOT','','ecebe9','314992','cars'],
  spa:['Syara · SPA','','d2cfca','159c9f','glass'],
  tools:['GOLDEN TOOLS INTERNATIONAL','المعدات الذهبية العالمية','28232a','f4ac33','signs'],
  shihab:['Install & Repair Vehicle Accessories','أبو شهاب لخدمات السيارات','16171a','ed5831','cars'],
  restaurant:['RESTAURANT','مطعم','263579','ffffff','cafe'],
  light:['LIGHT STONE','لايت ستون للحجر الصناعي','bf4d2b','fff7e5'],
  future:['FUTURE','حجارة المستقبل','eeeae4','212328'],
  marble:['MARBLE & GRANITE','الرخام و الجرانيت','19191c','f6e4bd'],
  accessories:['CAR ACCESSORIES','زينة واكسسوارات المركبات','922f25','f4c55c','cars'],
  steel:['STAINLESS STEEL','ألواح الزجاج والأبواب والنوافذ','242328','fffaf3','glass'],
  granite:['MARBLE & GRANITE','الرخام والجرانيت','edebdf','35549d'],
  floor:['ألواح الأرضيات','للتصميم الأرضي','18181a','ffffff','furn'],
  wash:['CAR WASH & POLISH','تنظيف وتلميع السيارات','232323','f2d79f','cars'],
  oil:['OIL CHANGE','تغيير الزيت','ffb337','316132','cars'],
  clean:['CLEANING & POLISHING','تنظيف وتلميع','282726','efc16f','cars'],
  battery:['CAR ACCESSORIES & BATTERY','بيع زينة واكسسوارات المركبات','242633','f9faf9','cars'],
  plus:['MAX PLUS','','eae7df','19191b','cars'],
  sanad:['Sanad Services Center','مركز سند للخدمات','ebe8e0','352f26','signs'],
  tea:['TeaTakia','تيه تاكيا','201f20','f1ebdb','cafe'],
  dream:['DREAM KITCHEN','مطبخ الأحلام','968266','ffcf55','furn'],
  lucky:['LUCKY HOME','الأبواب سيراميك والرخام','171416','f2b336'],
  polish:['CAR CLEANING & POLISHING','تنظيف وتلميع السيارات','ece6dc','b03a2e','cars'],
  hotel:['Hotel Apartments','الشقق الفندقية','e4d9bd','295139','glass'],
  rock:['ROCK WALL','حائط الصخر','493128','f2ca6c'],
  mayar:['ALMAYAR','الميار','414143','f8f6ee'],
  decoration:['DECORATION WORKS','أعمال الديكور','cbaf79','38336c','furn'],
  top:['TOP STONE','الحجر الصناعي','eee1c6','b14d2d'],
  golden:['Golden Stone','الحجر الذهبي','1d1b1c','eec55d'],
  laundry:['AL FAKHER LAUNDRY','مغسلة الفاخر','60838a','fff4d7','glass'],
  upholstery:['CAR ACCESSORIES & UPHOLSTERY','زينة واكسسوارات السيارات وتنجيد المقاعد','19191c','f2b44a','cars'],
  board:['SIGN BOARDS','لوحات النيون','201f22','f28145','signs'],
  factory:['STONE FACTORY','','3e3833','f7edda'],
  wheels:['ALTENZO','GOODTRIP','224287','f5f5ff','cars'],
  site:['MABELAH GATE','بوابة المعبيلة','f0e9d5','ab4035'],
};
const layout = {
  1700:'doors',1701:'sale best natural store',1702:'prestige',1703:'jaz',1705:'kam',
  1708:'gulf',1709:'blue alma alma amal',1710:'shelf reem rovelo -',1711:'rocky',
  1712:'- - - - -',1716:'panorama',1717:'makan landmark',1719:'royal',
  1720:'glass supply ship decor',1721:'dot',1722:'spa spa tools shihab shihab',
  1603:'marble light light future',1604:'- restaurant -',
  1605:'accessories granite steel floor accessories',1606:'wash oil accessories clean battery oil',
  1607:'factory store',1609:'accessories oil marble sanad sanad tea dream dream lucky',
  1611:'accessories - polish polish accessories oil marble',
  1612:'sanad - - laundry upholstery',1613:'hotel marble - rock',
  1614:'marble decor -',1625:'- - board',1615:'golden - - -',1622:'- mayar decoration marble',
  1623:'top',1624:'factory -',1627:'plus'
};
const atlas={}, bases={}, art={};
const wide=new Set(['gulf','jaz','kam','rocky','panorama','top']);
const subtitles={rocky:['SALE TYRES & ACCESSORIES','بيع الإطارات ولوازمها'],
  panorama:['CERAMICS, BUILDING MATERIALS, SANITARY WARE, SWIMMING POOL SUPPLIES','سيراميك، مواد بناء، أدوات صحية، مستلزمات مسابح'],
  kam:['Retail Of Building Materials','تجارة مواد البناء'],alma:['SUPERMARKET','سوبرماركت']};
for(const [i,key] of Object.keys(signs).entries()){
  const [en,ar,bg,fg]=signs[key];
  atlas[key]=[i%5*408,Math.floor(i/5)*84,402,80];
  bases[key]='#'+bg;
  art[key]=(g,w,h)=>{
    const c='#'+fg;
    if(!ar){fill(g,en,key==='royal'?'sO':'sA',201,40,378,54,c);return;}
    if(wide.has(key)||key==='alma'){
      const sub=subtitles[key];
      fill(g,en,'sA',100,sub?26:40,186,sub?36:48,c);
      fill(g,ar,'sG',302,sub?26:40,186,sub?38:48,c);
      if(sub){
        const ink=key==='alma'?'#ffcf50':key==='kam'?'#263b81':c;
        fill(g,sub[0],'sA',100,62,185,21,ink);
        fill(g,sub[1],'sG',302,62,185,21,ink);
      }
    }else{
      fill(g,ar,'sG',201,20,378,33,c);
      fill(g,en,key==='ship'?'sG':'sA',201,59,376,30,c);
    }
  };
}
const {materials,sign,print}=kit(atlas,bases,art,{},'halbanNorth');
export function northMaterials(W){
  materials(W);
  W.lamplit.push([W.m.halbanNorth,.64],[W.m.halbanNorthup,.78]);
}

const colours=[0xece7dc,0xeee9de,0xe0d2bc,0xd6c5ad,0xebe2d1];
const plaster=L=>L.id===1623?0xf3e2c2:colours[L.id%5];
const levels=L=>Array.from({length:L.floors-1},(_,i)=>5.48+i*3.4);
const backing=(b,L,q,far)=>side(plaster(L),{up:levels(L)})(b,L,q,far);
const frontage=(b,L,q,far)=>{
  const n=q.len, slots=(L.id===1720&&q.e.n[0]<-.9?'marble - -':layout[L.id]).split(' ').reverse(), unit=n/slots.length, cuts=[], runs=[];
  const stone=L.id===1623, wallColour=plaster(L);
  for(let i=0;i<slots.length;){
    const key=slots[i], start=i++;
    while(i<slots.length&&slots[i]===key)i++;
    const a=start*unit,e=i*unit;
    const count=Math.max(1,Math.round((e-a)/(stone?5:5.5)));
    for(let j=0;j<count;j++){
      const x=a+(e-a)*j/count+.26,t=a+(e-a)*(j+1)/count-.26;
      cuts.push(cut(x,t,0,3.12));
      runs.push({x,t,key,j});
    }
  }
  for(const y of levels(L)){
    const m=Math.max(1,Math.round(n/3.83));
    for(let i=0;i<m;i++){
      const x=n*(i+.5)/m,half=L.floors===2?1.34:.64;
      cuts.push({x0:x-half,x1:x+half,y0:y,y1:y+1.64,nx:2,ny:1,f:0xe4dfd3,d:.18});
    }
  }
  wall(b,L,n,cuts,wallColour,far);
  for(const {x,t,key,j} of runs){
    const trade=signs[key]?.[4]||'slabs';
    const blank=key==='-'||L.id===1604;
    if(L.id===1712){
      b.face('wall',x,t,0,3.12,0,0xe2dbc9);
      b.face('dark',x,t,.96,2.37,-.03,0x44413a);
      for(let i=1;i<3;i++){const a=x+(t-x)*i/3;b.box('metal',a,a+.05,.96,2.37,-.07,0,0xeae3d9,'s');}
      b.face('wall',x,t,2.67,3.11,-.03,0xb79880);
    }else if(blank){
      b.box('metal',x,t,0,3.12,-.03,.02,0xd8d3c8,'s');
      if(!far)for(let y=.1;y<3.12;y+=.16)b.face('metal',x,t,y,y+.016,-.038,0x999890);
    }else{
      show(b,x,t,3.12,far,{n:4,at:1,two:true,in:trade});
      if(!far&&key==='rocky'&&j%2===0)print(b,'halbanNorth','wheels',t-.12,x+.12,1.88,2.94,-.1);
      if(!far&&trade==='slabs'&&j===0&&t-x>3.6){
        for(let k=0;k<3;k++)b.box('stone',x+.06+k*.29,x+.7+k*.29,0,1.02-k*.14,-.27-k*.08,-.19-k*.08,[0xc9b492,0x777574,0xe7e3d6][k],'s');
      }
    }
  }
  for(let i=0;i<slots.length;){
    const key=slots[i],start=i++;
    while(i<slots.length&&slots[i]===key)i++;
    if(key==='-')continue;
    let a=start*unit+.02,e=i*unit-.02;
    const small=key==='restaurant';
    if(small){const mid=(a+e)/2;a=mid-1.6;e=mid+1.6;}
    if(stone){a+=5;e-=5;}
    const top=stone?6.87:key==='royal'?6.5:small?4.12:Math.min(L.h-.15,4.55+(start%3)*.16);
    sign(b,key,a,e,stone?5.94:3.12,top,.39,parseInt(signs[key][2],16),far,{off:.027});
    if(far)continue;
    for(let p=a+1;p<e;p+=3.7){
      b.box('metal',p-.13,p+.13,top,top+.11,-.53,-.14,0x333435,'s');
      spots(b,[p],3.11,-.26);
    }
  }
  if(far)return;
  if(L.id===1708||L.id===1711||L.id===1716||L.id===1717){
    const trim=L.id===1708?0x28282a:L.id===1711?0x253156:0xe5dccc;
    for(const {x,t} of runs){
      b.box('board',x-.25,x,0,3.12,-.21,0,trim,'s');
      b.box('board',t,t+.25,0,3.12,-.21,0,trim,'s');
    }
    if(L.id===1711)b.box('board',0,n,2.81,3.12,-.23,0,trim,'s');
  }
  if(stone){
    b.box('stone',0,n,4.92,5.19,-.64,0,0xf0dfba,'s');
    for(let x=.12;x<n;x+=.48)b.box('stone',x,x+.18,4.67,4.92,-.51,0,0xd4b992,'s');
    for(const x of [2.4,n-2.4]){
      for(let i=0;i<22;i++)b.box('stone',x-2.35+i*.102,x+2.35-i*.102,5.18+i*.085,5.27+i*.085,-.44,0,0xe6d2ae,'s');
      for(const p of [x-2.22,x+2.22])b.box('stone',p-.18,p+.18,0,5,-.4,0,0xf1dfbe,'s');
    }
  }
  if(L.id===1603||L.id===1613)for(const y of levels(L)){
    for(const x of [n*.25,n*.75]){
      b.box('render',x-1.52,x+1.52,y-.78,y-.58,-1.06,0,wallColour,'s');
      b.box('metal',x-1.5,x+1.5,y+.25,y+.32,-1.06,-1,0x423d38,'s');
      for(let u=-1.47;u<1.5;u+=.2)b.box('metal',x+u,x+u+.035,y-.58,y+.25,-1.06,-1,0x574e42,'s');
    }
  }
  if(L.id===1719||L.id===1708)for(let x=.25;x<n;x+=.3)b.face('metal',x,x+.015,3.15,L.id===1719?6.45:4.49,-.394,0x574233);
};

// The steel sheds have open bays and short masonry infill. Keep the actual
// panel fence low enough to see the storage yards behind it.
function works(b,L,q,far){
  const n=q.len, frame=L.id>=1732, beam=frame?0x854732:0xbdb7a8;
  if(L.id===1737||L.id===1738){
    b.face('wall',0,n,0,2,0,0xcfc3ab);
    if(!far)for(let x=.05;x<n;x+=.45)b.box('metal',x,x+.036,0,2,-.04,.01,0xaba18e,'s');
    if(q.e.n[1]<-.9)sign(b,'site',n*.5-3,n*.5+3,.1,1.95,.08,0xefe9d9,far);
    return;
  }
  const k=Math.ceil(n/6);
  // Recess the dark rear plane so the steel uprights read in silhouette.
  b.face('wall',0,n,0,L.h,far?.05:2.6,0x645e55);
  if(!far)for(let x=0;x<n;x+=4.8){
    b.box('metal',x,x+.16,L.h-.42,L.h,-.13,2.6,beam,'s');
    b.box('render',x,x+.16,0,L.h,2.36,2.58,0xada392,'s');
  }
  b.box('render',0,n,frame?.1:3.35,frame?1.23:L.h,-.04,0,0xa69e90,'s');
  b.box('metal',0,n,L.h-.25,L.h,-.29,0,beam,'s');
  for(let i=0;i<=k;i++){
    const x=n*i/k;
    b.box('metal',x-.11,x+.11,0,L.h,-.28,0,beam,'s');
    if(!far&&frame)b.box('metal',x-.13,x+.13,0,1.54,-.32,0,0xb7ae9f,'s');
  }
}
function scaffold(b,L,q,far){
  const n=q.len;
  b.face('wall',0,n,0,L.h,0,0x938778);
  for(let y=2.8;y<L.h;y+=3.4)b.box('render',0,n,y,y+.22,-.2,0,0xbeb5a4,'s');
  b.box('metal',0,n,0,2.03,-.46,0,0xe3ddd1,'s');
  if(far)return;
  for(let x=.16;x<n;x+=1.62){
    b.box('metal',x,x+.044,0,L.h,-.44,-.39,0x50483d,'s');
    if(x+1.62<n) b.face('wall',x,x+1.62,4+Math.sin(x),L.h-.25,-.28,0x567f68);
  }
  for(let y=2.12;y<L.h;y+=1.62)b.box('metal',0,n,y,y+.045,-.43,-.39,0x706453,'s');
}
export const northWalls={};
for(const id of Object.keys(layout))northWalls[id]=(b,L,q,far)=>{
  const front=L.z<0?q.e.n[1]>.9:q.e.n[1]<-.9;
  (front || (L.id===1720 && q.e.n[0]<-.9) ? frontage : backing)(b,L,q,far);
};
northWalls[1707]=scaffold;
for(const id of [1730,1731,1732,1733,1734,1735,1737,1738,1739,1740])northWalls[id]=works;
