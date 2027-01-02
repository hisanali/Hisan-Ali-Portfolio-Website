// Overture Places 2026-12-16.0. Positions select nearby frontage bays.
// Shop widths, finishes and bilingual layouts are interpretations, not photographs.
import {ac} from '../fittings.js';
import {kit,wall,cut} from './row2.js';
import {fill} from './lettering.js';
import {show} from './near.js';

const register={
  karak:['RASHAD KARAK TEA','مقهى شاي كرك رشاد',0x733521,0xf6b944,'cafe'],
  jawhara:['JAWHARA AL SHAREEJA','جوهرة الشريجة للتجارة',0x184760,0x90cdd1],
  jeep:['JEEP WORLD','عالم الجيب',0x242827,0xe2b552,'cars'],
  royalWorld:['ROYAL WORLD TRADING','رويال وورلد للتجارة',0x233d66,0xcfb476],
  wardat:['WARDAT AL ANDALUS','وردة الأندلس للتجارة',0x245649,0xede0bd],
};
const boxes={},bg={},art={};
for(const [i,[key,[en,ar,c]]] of Object.entries(register).entries()){
  boxes[key]=[0,i*197,2038,190];
  bg[key]='#'+c.toString(16);
  art[key]=(g,w,h)=>{
    fill(g,en,'sA',w*.254,h*.51,w*.45,h*.48,'#fff9e9');
    fill(g,ar,'sG',w*.75,h*.48,w*.43,h*.59,'#fff9e9');
    g.fillStyle='#e5c486';g.fillRect(w*.5,h*.21,w*.002,h*.58);
  };
}
const sheet=kit(boxes,bg,art,{},'deliverySigns',.5);
export function deliveryMaterials(W){
  sheet.materials(W);
  streetSheet.materials(W);
  W.lamplit.push([W.m.deliverySigns,.52],[W.m.deliverySignsup,.68]);
}

const layouts={
  2615:[[46,8,'karak'],[18,12,'jawhara']],
  2056:[[7.4,12,'jeep']],
  2264:[[11,14,'royalWorld']],
  2087:[[8.5,13,'wardat']]
};
export const deliveryWalls={};
for(const [id,shops] of Object.entries(layouts)){
  deliveryWalls[id]=(b,L,q,far)=>{
    const w=q.len;
    if(q.e.n[1]<.95||w<20){wall(b,L,w,[],0xc7c5be,far);return;}
    const bays=shops.map(([x,size,key])=>[x-size/2,x+size/2,key]);
    wall(b,L,w,bays.map(([a,c])=>cut(a,c,0,3.38)),0xd6d3c9,far);
    for(const [a,c,key] of bays){
      const [,,colour,accent,stock]=register[key],mid=(a+c)/2;
      for(const [l,r] of [[a,mid-.08],[mid+.08,c]])show(b,l,r,3.38,far,{in:stock,n:4});
      for(const x of [a,mid,c])b.box('metal',x-.10,x+.10,0,3.42,-.18,.05,colour,'s');
      sheet.sign(b,key,a-.22,c+.22,3.54,5.05,.46,colour,far);
      b.box('metal',a-.25,c+.25,3.37,3.55,-1.18,0,colour,'s');
      b.box('board',a-.25,c+.25,3.4,3.5,-1.21,-1.18,accent,'s');
      if(far)continue;
      for(let x=a+.6;x<c;x+=2.1)b.box('neon',x-.26,x+.26,3.32,3.38,-.91,-.78,0xffe6bb,'s');
      ac(b,a+.8,5.54);
      for(const x of [a+.3,c-.3])b.box('metal',x-.04,x+.04,3.56,5.33,-.14,-.04,colour,'s');
      if(key==='karak'){
        b.box('metal',a+.18,mid-.22,.94,1.04,-.6,0,0xad804d,'s');
        for(const x of [a+.45,mid-.46])b.box('metal',x-.05,x+.05,.12,.94,-.47,-.36,0x4e3525,'s');
      }
      b.box('stone',a-.22,c+.22,0,.09,-.8,0,0xbab3a6,'s');
    }
    if(far)return;
    for(let x=.25;x<w;x+=.34)b.box('metal',x,x+.035,5.14,L.h,-.04,0,0xb1b2ac,'s');
    for(let x=1;x<w-3;x+=6){
      if(bays.some(([a,c])=>x+3>a-.4&&x<c+.4))continue;
      const finish=[0x787f81,0xada69b,0xa09c8c,0x667784][(x+L.id)%4];
      b.face('metal',x,x+3,0,3.48,-.06,finish);
      for(const u of [x,x+3])b.box('metal',u-.06,u+.06,0,3.48,-.15,0,0x686861,'s');
      b.box('metal',x+1.3,x+1.7,.76,.82,-.18,-.1,0x393939,'s');
      for(let y=.15;y<3.48;y+=.18)b.box('metal',x,x+3,y,y+.022,-.095,-.065,0x646762,'s');
      b.box('metal',x-.1,x+3.1,3.48,3.72,-.31,0,0x686861,'s');
    }
  };
}

// Street View sequence. Each list reads left to right from across the road.
const strip={
  abuZaki:['ABU ZAKI TRADING','أبو زكي للتجارة','ebe9e0','202f83'],
  rakCeramics:['RAK CERAMICS','سيراميك رأس الخيمة','242631','f1f1ef'],
  saleKitchen:['20%    Big Discount    70%','تنزيلات','e5bf61','992f25'],
  sommur:['AL SOMMUR LAND','أرض السمر','171619','f3bd4c'],
  bdoor:['AL BDOOR CERAMICS','البدور للسيراميك','171619','ffd277'],
  upvc:['CERAMICS & SANITARY   UPVC','السيراميك والأدوات الصحية','a6292a','fffafa'],
  arkan:['ARKAN DOORS','أركان للأبواب','8d2924','fff4eb'],
  kitchens:['AL FALAH KITCHENS','الفلاح للمطابخ','343438','e4b94b'],
  marbleSale:['CERAMICS & MARBLE','السيراميك والرخام','302e32','ecc880'],
  sas:['SAS DOORS','أبواب ساس','af2925','ffffff'],
  tile:['TILES & MARBLE','بلاط ورخام','eeece4','32714b'],
  prime:['MARBLE & GRANITE','رخام وجرانيت','aba6a0','733932'],
  material:['BUILDING MATERIALS','مواد البناء','edeae0','794931'],
  asya:['ASYA UPVC','أبواب ونوافذ','b2322a','fff5f1'],
  sanitary:['SANITARY, DOORS & WINDOWS','الأدوات الصحية والأبواب والنوافذ','342f2a','f6c261'],
  ceramic:['SALE OF CERAMICS & BUILDING MATERIALS','بيع السيراميك ومواد البناء','2e2826','ffffff'],
  trade:['SALE OF BUILDING MATERIAL','بيع مواد البناء','1d355b','f1aa47'],
  kerb:['SALE OF TILES, INTERLOCK & KERBSTONE','بيع البلاط والانترلوك والحجر','222120','eac165'],
  stones:['MARBLE, GRANITE & STONES','الرخام والجرانيت والأحجار','222324','e3bb7b'],
  coffee:['COFFEE SHOP','مقهى','282525','f6ba5b'],
  interlock:['SALE OF INTERLOCKS','بيع الانترلوك','c35c2b','ffeed7'],
  modern:['MA','MA','e9e6dc','272622'],
  cheetah:['CHEETAH CAR','شيتا','383834','98d65e'],
  repair:['VEHICLE REPAIR & PAINTING','إصلاح وصباغة المركبات','19325a','f4c066']
};
const coords={},colors={},graphics={};
for(const [i,[key,[en,ar,bg,ink]]] of Object.entries(strip).entries()){
  coords[key]=[i%3*682,Math.floor(i/3)*128,678,124];
  colors[key]='#'+bg;
  graphics[key]=(g,w,h)=>{
    if(key==='modern'){fill(g,en,'sA',w*.5,h*.52,w*.7,h*.72,'#'+ink);return;}
    fill(g,ar,'sG',w*.5,h*.26,w*.92,h*.41,'#'+ink);
    fill(g,en,'sA',w*.5,h*.75,w*.94,h*.38,'#'+(key==='kitchens'?'d14133':ink));
  };
}
export const streetSheet=kit(coords,colors,graphics,{},'westShop');
for(const [id,dir,names] of [
  [3273,1,['marbleSale','kitchens','arkan']],
  [56,-1,['sas','tile','prime','material']],
  [76,-1,['asya','sanitary','ceramic']],
  [133,-1,['trade','kerb','stones','marbleSale',null,'coffee','interlock','modern']],
  [3900,0,['cheetah','cheetah','cheetah','cheetah','cheetah']]
]){
  deliveryWalls[id]=[(b,L,q,far)=>{
    const w=q.len,garage=id===3900,step=w/names.length,openings=[];
    for(let i=0;i<names.length;i++){
      const a=i*step;
      openings.push(cut(a+.21,a+step-.21,0,3.28));
      if(L.h>7)openings.push(cut(a+step*.27,a+step*.73,5.94,7.27));
    }
    wall(b,L,w,openings,garage?0xe4c99f:0xf0ece4,far);
    for(let i=0;i<names.length;i++){
      const key=names[names.length-1-i],a=i*step,e=a+step;
      if(!key||key==='trade'||(garage&&i!==2)){
        b.face('metal',a+.19,e-.19,0,3.31,-.04,0xb6a387);
        if(!far)for(let y=.05;y<3.3;y+=.11)b.face('dark',a+.19,e-.19,y,y+.014,-.047,0x776852);
      }else if(garage)b.face('dark',a+.2,e-.2,0,3.28,-.032,0x252627);
      else show(b,a+.22,e-.22,3.28,far,{n:4});
      if(L.h>7)b.pane(a+step*.27,a+step*.73,5.94,7.27,-.055,0,i+2);
      if(key&&(!garage||i%2===0)){
        streetSheet.sign(b,key,a+.02,e-.02,3.36,5.32,.37,parseInt(strip[key][2],16),far);
        b.at(q.M);
      }else if(garage)b.box('board',a,e,3.36,5.32,-.37,0,0x383834);
      if(key==='coffee'){
        b.flat('pave',a,e,-4.4,0,.056,0x577036);
        for(const x of [a+1.38,e-1.38]){
          b.cyl('metal',x,.04,-2.3,.08,.08,.74,9,0x242523);
          b.cyl('wood',x,.78,-2.3,.47,.47,.06,14,0xa68158);
          for(const side of [-1,1]){
            const t=x+side*.77;
            b.box('wood',t-.21,t+.21,.47,.54,-2.52,-2.08,0x986439);
            for(const z of [-2.49,-2.13])for(const dx of [-.17,.17])
              b.box('metal',t+dx-.02,t+dx+.02,.04,side*dx>0?.94:.48,z-.02,z+.02,0x282728);
            b.box('wood',t+side*.17-.03,t+side*.17+.03,.75,.93,-2.5,-2.1,0x9d7045);
          }
        }
      }
      if(!far&&['stones','marbleSale','tile','kerb','ceramic'].includes(key))
        for(let j=0;j<5;j++){
          const x=a+.36+j*.47;
          b.box('stone',x,x+.43,.01,.6+(j%3)*.21,-1.2-j*.08,-1.06-j*.08,[0x94877b,0xcdbfae,0x535155,0xe4dfdc,0xa9927b][j]);
        }
    }
    if(id===56){
      for(let i=0;i<names.length;i++){
        const m=(i+.5)*step;
        for(let j=-3;j<=3;j++)b.box('metal',m+j*.42-.023,m+j*.42+.023,5.94,7.27,-.1,-.06,0xf1ede3);
        for(let j=1;j<4;j++)b.box('metal',m-step*.23,m+step*.23,5.94+j*.33,5.98+j*.33,-.11,-.06,0xf1ede3);
      }
    }
    if(garage){
      for(const x of [1,w-1])b.box('wall',x-.25,x+.25,0,9.45,-.26,0,0xd7bb95);
      streetSheet.sign(b,'repair',.08,5.5,2.73,4.03,1.07,0x19325a,far);
    }
  },e=>dir?e.n[1]*dir>.94&&e.len>14:e.n[0]<-.94&&e.len>24];
}
