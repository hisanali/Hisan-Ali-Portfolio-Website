import {place as mosqueFrame} from '../build.js';
import { deliveryWalls, deliveryMaterials, streetSheet } from './delivery-fronts.js';
// Halban north, July 2024. Signs listed left to right as seen from the street. Local wall x runs right to left.
// The few short generic labels describe visible trades. No invented contacts.
import { kit, cut, wall, spots } from './row2.js';
import { word, solid, MARK } from './letters.js';
import { fill } from './lettering.js';
import { show, side } from './near.js';

// The parallel service street has its own shop sequence, read looking west.
const rearRows={
  1770:'neon goldenLegend openBay heaters solarKit',
  1606:'openBay fire fire fire four four',
  1627:'motor',
  1609:'paints newParts khan wiring - kapci kapci electrician electrician alhelou alhelou alhelou alhelou alhelou'
};
const signs = {
  yardBarber:['BARBER SHOP','محل حلاقة','edeae0','195232','glass'],
  yardWash:['CAR WASH & POLISHING','غسيل وتلميع السيارات','e5e3df','bd3828','cars'],
  yardFood:['RESTAURANT','مطعم','f4f3ec','18663d','cafe'],
  groceryCorner:['GROCERY','بقالة','222324','ffc44a','signs'],
  upholsteryEast:['تنجيد السيارات','','222325','f7ac37','cars'],
  motorsEast:['AUTO ELECTRICIAN','إصلاح كهرباء السيارات','e8e3d8','72382f','cars'],
  wellStone:['أحجار الوليد','','291f1c','ffd04c'],
  marbleTiles:['MARBLES, GRANITES & TILES','الرخام والجرانيت والسيراميك','201e1a','fff1df'],
  stoneSide:['FUTURE','حجارة المستقبل','f6f1e8','282328'],

  turnWheel:['WHEELS REPAIRING – TURNING','إطارات وإصلاح العجلات المعدنية','575455','f5c460'],
  gearbox:['إصلاح المحاور والتروس','','242327','ffbe48'],
  glassRepair:['إصلاح زجاج السيارات','','d99938','493b39'],
  brakesUsed:['إصلاح محاور وفرامل السيارات','بيع قطع الغيار المستعملة','353537','efb153'],
  starClean:['STAR CLEANING & POLISHING CARS','النجم','cc5326','fff2cf'],
  keyCut:['المحترفون للمفاتيح','','272523','f4b835'],
  engineer:['ENGINEER','','242873','eee9db'],
  berlin:['Garage Berlin','كراج برلين','19191c','68bb78','cars'],
  gearAuto:['GEAR AUTO','جير أوتوماتيك','29262b','ffeed9','cars'],
  crossComputer:['فحص وبرمجة بالكمبيوتر','وإصلاح كهرباء السيارات','262529','eee7da'],
  coolAuto:['تكييفات','','e2ddd3','a55853','cars'],
  eastParts:['SPARE PARTS','قطع الغيار','ded9ce','66483d'],
  rimRepair:['RIM REPAIRING CENTER','تصليح رنجات السيارات','4b4943','f2eee3'],
  steering:['إصلاح محاور وفرامل','وكهرباء السيارات','232429','fcf8ef'],
  sunroof:['إصلاح فتحة سقف السيارات','','e0dbd2','7a3433'],
  shajiYard:['SHAJI','شاجي','eee8dd','276044'],

  kapci:['KAPCI PAINTS TRADING EST.','كابسي لتجارة الأصباغ','e3dfd5','334772'],
  electrician:['AUTO ELECTRICIAN','كهربائي السيارات','d5d3cb','773336'],
  alhelou:['ALHELOU','الحلو','d1cdc1','19398d','cars'],
  signage:['Sign Board Making','تركيب لوحات','282627','e44e3c','signs'],
  epics:['EPICS GARAGE','كهربائي سيارات وقطع غيار','1d1d24','fafafa'],
  blackPolish:['CAR POLISHING','تنظيف وتلميع السيارات','202025','ffbf41'],
  usedParts:['USED AUTO SPARE PARTS','بيع قطع الغيار المستعملة','e3dfd6','6d3833'],
  acRepair:['AUTO ELECTRICIAN & CAR A/C','إصلاح كهرباء السيارات','252327','f6ba50'],
  hubs:['ELECTRICAL REPAIR HUBS','كهربائي وإصلاح محاور','282625','fffbe4'],
  bearings:['REPAIR & MAINTENANCE OF BEARINGS','إصلاح وصيانة المحامل','f1ecdf','ad531a'],
  spareBlack:['AUTO SPARE PARTS','قطع الغيار','222224','ffbe48'],
  autoBlack:['AUTO ELECTRICIAN','كهربائي السيارات','222224','ffbe48'],
  axle:['بيع قطع الغيار المستعملة','إصلاح محاور وفرامل السيارات','202126','ffbe48'],
  clutch:['BRAKE & CLUTCH REPAIR','إصلاح وصيانة الفرامل','222126','f5a73b'],
  noor:['الأبواب الأوتوماتيكية','','928e85','ffd253'],
  noorGlass:['Noor doors','','e3ded3','82352a'],
  teu:['TEU FORKLIFT','المبيعات','dedad4','99283c'],
  surMach:['SUR','صور','312e29','fff4da'],
  heavy:['Service & Maintenance','الخدمة والصيانة','65605a','f9f4e6'],
  brakes:['إصلاح محاور و فرامل السيارات','','272526','ffffff'],
  futureLight:['FUTURE LIGHTS','أضواء المستقبل','eee9df','ae4838'],
  dent:['DENTING PAINTING AND MECHANIC REPAIR','سمكرة وصبغ وإصلاح ميكانيك المركبات','353438','ffffff'],
  usedSale:['SALE OF USED PARTS','بيع قطع الغيار المستعملة','353438','fa5857'],
  washBlack:['CAR WASH & POLISH','تنظيف وتلميع السيارات','353438','ffffff'],
  shaji:['SHAJI AUTO PAINTS TRAD.','شاجي لتجارة أصباغ السيارات','e7e5db','253045'],
  seam:['SEAM TYRE','إطارات سيام','efede7','b92327'],
  quickService:['QUICK SERVICE CENTRE','مركز الخدمة السريعة','191e28','fffef4','cars'],
  neon:['3D SIGN BOARD','لوحات النيون','534e49','f8d393','signs'],
  goldenLegend:['GOLDEN LEGEND','الأسطورة الذهبية','173e36','ffe064','cars'],
  heaters:['HEATERS','سخانات صناعية','b12e23','ffcf61','glass'],
  solarKit:['معدات الطاقة الشمسية','','056a49','ffdc71','glass'],
  fire:['INTEGRATED SOLUTIONS','الحلول المتكاملة','ebe6de','225496','glass'],
  four:['4X4 STORE','بيع زينة واكسسوارات المركبات','19191f','ed455c','cars'],
  motor:['ELECTRICAL REPAIRS OF MOTOR VEHICLES','إصلاح كهرباء المركبات','273c87','ef7063','cars'],
  paints:['WHOLESALE OF PAINTS','البيع بالجملة للطلاء وملحقاته','18191a','fffdf6','glass'],
  newParts:['SPARE PARTS (NEW)','قطع غيار جديدة','282421','ffbf3c','cars'],
  khan:['KHAN TRADING • SPARE PARTS','قطع غيار','e2dcd0','722838','cars'],
  wiring:['إصلاح محركات السيارات وكهرباء المركبات','','242324','ffc443','cars'],
  brands:['GMC   •   MOPAR','CHEVROLET   GM','eee8dd','213e80','cars'],
  darkOil:['OIL CHANGE','تغيير زيوت','272634','78bd5b','cars'],
  darkAuto:['CAR ACCESSORIES','زينة واكسسوارات المركبات','26272c','f6ac46','cars'],
  makanGate:['AL MAKAN DOORS & WINDOWS','المكان للأبواب والنوافذ','864e32','ffedc3','furn'],
  marbleStair:['MARBLE STAIR','','333232','eee0b7'],
  cargo:['ZMC EXPRESS CARGO','','1f3858','ffffff','signs'],
  inspection:['فحص السيارات','','32383e','ffefc9','cars'],
  lulu:['LuLu Exchange','لولو للصرافة','215194','ffffff','signs'],
  irfan:['IRFAN AUTO DETAILING','','222630','eeeeec','cars'],
  legend:['مركز الأسطورة لزينة السيارات','','252934','eaca79','cars'],
  mazmoun:['MAZMOUN TIRE & WHEEL','المضمون الأول للإطارات','12272c','ffe03e','cars'],
  sadween:['SADWEEN','سادوين','535358','4489f0','cars'],
  horizon:['ALJAZEERA HORIZON','آفاق الجزيرة','233953','f3f1dc','cars'],
  saWash:['SA CAR WASH & POLISH','','233137','f7f8fc','cars'],
  luxury:['LUXURYO-WASH','','1b273b','eeeeea','cars'],
  gallery:['ANSAR GALLERY','أنصار جاليري','eae8e1','b52486','furn'],
  city:['مركز المدينة للسيراميك','','26292f','faf5da'],
  adore:['ADORE INTERIORS','','38383a','d0ae79','furn'],
  silver:['SILVER STRUCTURE INTERNATIONAL','','303743','eeeef5'],
  computer:['النقطة العمياء لفحص وبرمجة السيارات','','212a33','efefef','cars'],
  azzi:['AUTO AZZI LLC','','22252c','f8f4e8','cars'],
  cafe9:['G9 CAFE','','211f1c','f2d6a3','cafe'],
  home:['MAMLKAH HOME','','292726','d7b983','furn'],
  chicken:['JUST DELICIOUS FRIED CHICKEN','','8e2722','faf8ee','cafe'],
  openNow:['OPEN NOW','مفتوح الآن','b72d3d','ffffff'],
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
  depotKfc:['KFC','','332e30','ffffff'],
  depotBank:['bank muscat','بنك مسقط','382938','ffffff'],
  marwa:['AL MARWA HYPER MARKET','المروة هايبر ماركت','b84c36','ffffff'],
  warith:['AL WARITH MOSQUE','مسجد الوارث','eddab8','49392b'],
  depotEn:['Bella','WAREHOUSE','186374','ffffff'],
  depotAr:['بيلا','مستودع بضائع','186374','ffffff'],
  precisionTune:['Precision Tune Auto Care','بريسيجن تيون أوتو كير','f6bf39','482339'],
  baraka:['NASAYIM BARAKA','نسائم بركة للتجارة','383632','eed45e'],
  enginesService:['ENGINES AUTO SERVICE CENTER','مركز صيانة السيارات','242124','e9c982'],
  millenniumBalance:['MILLENNIUM WHEEL BALANCE','ميزان ميلينيوم','322e2e','ed7945'],
  site:['MABELAH GATE','بوابة المعبيلة','f0e9d5','ab4035'],
};
const layout = {
  1782:'brakes groceryCorner upholsteryEast - autoBlack -',
  1783:'spareBlack bearings axle axle motorsEast motorsEast',

  1726:'signage epics epics blackPolish usedParts acRepair darkOil',
  1776:'clutch clutch brakes usedParts - - axle axle autoBlack spareBlack bearings hubs',
  1730:'- - cargo',1731:'marbleStair makanGate makanGate',1732:'inspection -',
  1733:'legend - irfan lulu',1734:'- mazmoun mazmoun',1739:'horizon sadween sadween',
  1735:'saWash -',1768:'- luxury',1761:'adore city',1762:'silver',1763:'computer',
  1764:'azzi',1765:'cafe9',1766:'home',1767:'chicken',
  1701:'sale best natural store',1702:'prestige',1703:'jaz',1705:'kam',
  1708:'gulf',1709:'blue alma alma amal',1710:'shelf reem rovelo -',1711:'rocky',
  1712:'- - - - -',1716:'panorama',1717:'makan landmark',1719:'royal',
  1720:'glass supply ship decor',1721:'dot',1722:'spa spa tools shihab shihab',
  1603:'marbleTiles light light future',1604:'- restaurant -',
  1605:'accessories floor steel granite darkAuto',1606:'darkOil battery clean darkAuto oil wash',
  1607:'factory store',1609:'accessories oil marble sanad sanad tea dream dream lucky',
  1611:'accessories - polish polish accessories oil marble',
  1612:'sanad - - laundry upholstery',1613:'hotel marble - rock',
  1614:'marble decor -',1625:'- - board',1615:'- - marble decor wellStone golden golden',1622:'- mayar decoration marble',
  1623:'top',1624:'factory -',1627:'plus'
};
const atlas={}, bases={}, art={};
const wide=new Set(['surMach','seam','shaji','quickService','sadween','mazmoun','gulf','jaz','kam','rocky','panorama','top']);
const subtitles={
  sadween:['CAR ACCESSORIES & UPHOLSTERY','زينة وتنجيد السيارات'],
  mazmoun:['WHEEL ALIGNMENT & BRAKE REPAIR','إصلاح ميزان ومحاور وفرامل'],
  rocky:['SALE TYRES & ACCESSORIES','بيع الإطارات ولوازمها'],
  panorama:['CERAMICS, BUILDING MATERIALS, SANITARY WARE, SWIMMING POOL SUPPLIES','سيراميك، مواد بناء، أدوات صحية، مستلزمات مسابح'],
  kam:['Retail Of Building Materials','تجارة مواد البناء'],alma:['SUPERMARKET','سوبرماركت']};
for(const [i,key] of Object.keys(signs).entries()){
  const [en,ar,bg,fg]=signs[key];
  if(i>=160) throw new Error("Halban sign sheet full");
  atlas[key]=[i%8*256,Math.floor(i/8)*51,251,48];
  bases[key]='#'+bg;
  art[key]=(g,w,h)=>{
    g.scale(w/402,h/80);
    const c='#'+fg;
    if(key==='depotEn'||key==='depotAr'){
      const arabic=key==='depotAr';
      if(arabic)fill(g,en,'sG',218,26,215,40,c);
      fill(g,ar,arabic?'sG':'sA',201,62,301,22,c);
      g.fillStyle=c;
      if(arabic)for(let i=0;i<3;i++)g.fillRect(48+(i%2)*24,7+19*(i>>1),20,16);
      return;
    }
    if(key==='alhelou'){
      fill(g,en,'sA',89,29,161,41,c);
      fill(g,ar,'sG',317,27,150,42,c);
      fill(g,'AUTO ELECTRICIAN       ENTERPRISE GLOBAL UNITED L.L.C       AUTO SPARE PARTS','sA',201,65,388,17,'#253968');
      g.strokeStyle='#737573';g.lineWidth=3;g.beginPath();g.arc(202,28,22,0,Math.PI*2);
      for(let i=0;i<3;i++){const a=i*2*Math.PI/3;g.moveTo(202,28);g.lineTo(202+21*Math.sin(a),28-21*Math.cos(a));}
      g.stroke();return;
    }
    if(key==='epics'){
      fill(g,'AUTO ELECTRICIAN','sA',68,41,122,25,'#f13c34');
      fill(g,'AUTO SPARE PARTS','sA',334,41,122,25,'#f13c34');
      fill(g,'EPICS','sA',201,29,101,24,c);
      fill(g,'GARAGE','sA',201,53,84,15,c);
      g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(139,14);g.lineTo(201,4);g.lineTo(263,14);g.lineTo(251,60);g.lineTo(201,77);g.lineTo(151,60);g.closePath();g.stroke();return;
    }
    if(!ar){fill(g,en,key==='royal'?'sO':/[ء-ي]/.test(en)?'sG':'sA',201,40,378,54,c);return;}
    if(wide.has(key)||key==='alma'){
      const sub=subtitles[key];
      fill(g,en,'sA',100,sub?26:40,186,sub?36:48,c);
      fill(g,ar,'sG',302,sub?26:40,186,sub?38:48,c);
      if(sub){
        const ink=key==='sadween'||key==='mazmoun'?'#fffdf5':key==='alma'?'#ffcf50':key==='kam'?'#263b81':c;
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
  materials(W);deliveryMaterials(W);
  W.lamplit.push([W.m.halbanNorth,.64],[W.m.halbanNorthup,.78]);
}

const colours=[0xece7dc,0xeee9de,0xe0d2bc,0xd6c5ad,0xebe2d1];
const plaster=L=>L.id===1623?0xf3e2c2:colours[L.id%5];
const levels=L=>Array.from({length:L.floors-1},(_,i)=>5.48+i*3.4);
const backing=(b,L,q,far)=>side(plaster(L),{up:levels(L)})(b,L,q,far);
const frontage=(b,L,q,far,row=layout[L.id])=>{
  const n=q.len, slots=(L.id===1720&&q.e.n[0]<-.9?'marble - -':row).split(' ').reverse(), unit=n/slots.length, cuts=[], runs=[];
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
    const trade=signs[key]?.[4]||(key==='openBay'?'glass':'slabs');
    const blank=['-','newParts','wiring','kapci','electrician'].includes(key)||L.id===1604
      ||L.id===1776||(crossRows[L.id]&&Math.abs(q.e.n[0])>.9&&!['berlin','gearAuto','coolAuto','quickService','keyCut','crossComputer'].includes(key))||(L.id===1726&&key!=='signage')||(key==='alhelou'&&j===2);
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
      if(!far&&key==='khan')for(const a of [x,t-(t-x)/4]){
        print(b,'halbanNorth','brands',a+(t-x)/4-.04,a+.04,.33,2.64,-.09);
      }
      if(!far&&key==='fire'){
        b.box('board',x+.04,t-.04,.17,2.92,-.08,0,0xe3ddcd,'s');
        for(let k=0;k<4;k++){
          const u=x+(k+.5)*(t-x)/4;
          b.box('board',u-.18,u+.18,.84,1.8,-.11,-.08,0xbb3629,'s');
          b.box('metal',u-.05,u+.05,1.8,1.97,-.12,-.08,0x514941,'s');
          b.box('metal',u-.19,u+.09,1.95,2,-.12,-.08,0x302d29,'s');
          b.box('board',u-.14,u+.14,1.19,1.47,-.13,-.11,0xf2e4cf,'s');
        }
      }
      if(!far&&key==='rocky'&&j%2===0)print(b,'halbanNorth','wheels',t-.12,x+.12,1.88,2.94,-.1);
      if(!far&&trade==='slabs'&&j===0&&t-x>3.6){
        for(let k=0;k<3;k++)b.box('stone',x+.06+k*.29,x+.7+k*.29,0,1.02-k*.14,-.27-k*.08,-.19-k*.08,[0xc9b492,0x777574,0xe7e3d6][k],'s');
      }
    }
  }
  for(let i=0;i<slots.length;){
    const key=slots[i],start=i++;
    while(i<slots.length&&slots[i]===key)i++;
    if(key==='-'||key==='openBay')continue;
    let a=start*unit+.02,e=i*unit-.02;
    const small=key==='restaurant';
    if(small){const mid=(a+e)/2;a=mid-1.6;e=mid+1.6;}
    if(stone){a+=5;e-=5;}
    const top=key==='alhelou'?5.84:key==='epics'?5.49:stone?6.87:key==='royal'?6.5:small?4.12:Math.min(L.h-.15,4.55+(start%3)*.16);
    sign(b,key,a,e,stone?5.94:3.12,top,.39,parseInt(signs[key][2],16),far,{off:.027});
    if(far)continue;
    if(key==='keyCut'){
      const mid=(a+e)/2;
      b.box('board',a,e,top,top+.82,-.38,0,0x272523,'s');
      b.box('metal',mid-.82,mid+.56,top+.35,top+.5,-.46,-.39,0xeeb741,'s');
      b.box('metal',mid-.99,mid-.62,top+.22,top+.63,-.46,-.39,0xeeb741,'s');
      for(const u of [.2,.45])b.box('metal',mid+u,mid+u+.11,top+.19,top+.4,-.46,-.39,0xeeb741,'s');
    }
    if(key==='alhelou'){
      for(let x=a+1;x<e;x+=2.4)b.box('metal',x,x+.025,3.13,top,-.392,-.389,0x88877f,'s');
      for(const x of [a+.4,e-.4]){
        b.box('metal',x-.035,x+.035,0,5.5,-1.33,-1.26,0x635d55,'s');
        b.box('board',x+.04,x+.68,2.44,5.46,-1.34,-1.29,0xeee9dd,'s');
        for(let i=0;i<5;i++)b.face('board',x+.16,x+.56,2.83+i*.46,3.12+i*.46,-1.36,0xb84743);
      }
    }
    if(key==='epics'||key==='alhelou'){
      const trim=key==='epics'?0x535059:0xc3c3bf;
      for(const x of [a+.04,e-.29])b.box('board',x,x+.25,0,3.12,-.24,0,trim,'s');
      b.box('metal',a,e,top,top+.075,-.46,0,key==='epics'?0xbd2926:0x8a8981,'s');
      if(key==='alhelou')for(let x=a+.4;x<a+6;x+=1.35){
        for(let y=.44;y<2.9;y+=.51){
          b.box('metal',x,x+1.21,y,y+.11,.12,.27,0xe6e1d3,'s');
          b.box('metal',x,x+.1,y,y+.24,.12,.27,0xd9d6cb,'s');
        }
      }
    }
    if(key==='signage')for(let k=0;k<3;k++)for(let j=0;j<4;j++){
      const u=a+.36+k*.69,y=.38+j*.56;
      b.box('board',u,u+.64,y,y+.49,-.1,0,[0x285e93,0xc94431,0xdba731,0x3f7757][(k+j)%4],'s');
      b.face('metal',u+.07,u+.56,y+.2,y+.26,-.105,0xffffff);
    }
    for(let p=a+1;p<e;p+=3.7){
      b.box('metal',p-.13,p+.13,top,top+.11,-.53,-.14,0x333435,'s');
      spots(b,[p],3.11,-.26);
    }
  }
  if(far)return;
  if([1731,1733,1734,1739].includes(L.id)){
    const base=L.id===1731?0x865338:L.id===1733?0x275994:L.id===1734?0x193834:0x50525a;
    for(const {x,t,key} of runs){
      for(const u of [x-.19,t+.19])b.box('board',u-.17,u+.17,0,3.12,-.21,0,base,'s');
      if(key==='mazmoun'||key==='sadween'){
        // Rim display behind each shop window.
        for(let i=0;i<3;i++)for(let j=0;j<3;j++){
          const u=x+.41+i*.66,y=.47+.7*j;
          b.box('metal',u-.33,u+.33,y-.345,y+.345,.17,.24,0x131b22,'s');
          for(let h=0;h<12;h++){
            const a=h*Math.PI/6,dx=.23*Math.sin(a),dy=.23*Math.cos(a);
            b.box('metal',u+dx-.053,u+dx+.053,y+dy-.055,y+dy+.055,.11,.16,0xb6c0c9,'s');
          }
          b.box('metal',u-.075,u+.075,y-.075,y+.075,.1,.16,0xe3e3df,'s');
        }
      }
    }
    if(L.id===1739)for(let i=0;i<34;i++){
      const x=.35+i*.72,y=5.19-.43*Math.sin(i*Math.PI/33);
      b.box('glow',x,x+.061,y,y+.072,-.53,-.47,0xffdda0,'s');
    }
  }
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
  if(L.id===1603){
    for(let i=0;i<5;i++)b.box('stone',0,n,i*.105,(i+1)*.105,-2.4+i*.38,0,0xb7ab9c,'s');
    for(const x of [.2,n-.2]){
      for(let i=0;i<5;i++){
        const z=-2.29+i*.39,y=.1+i*.105;
        b.box('metal',x-.035,x+.035,y,y+.78,z,z+.07,0x283333,'s');
        b.box('metal',x-.055,x+.055,y+.74,y+.81,z-.14,z+.28,0x283333,'s');
      }
    }
    for(const x of [7.55,8,22.35,28.85]){
      b.box('metal',x-.36,x+.36,2.47,3.05,-.48,0,0xd8d4c4,'s');
      for(let y=2.56;y<3;y+=.063)b.face('metal',x-.27,x+.27,y,y+.036,-.49,0x535352);
    }
  }
  if(L.id===1615){
    for(const x of [0,n-3.8])for(let y=4.95;y<L.h-.4;y+=1.29)
      b.box('board',x,x+3.8,y,y+.63,-.12,0,0x8c7665,'s');
    for(const x of [1.5,3.9,6.1]){
      for(let k=0;k<5;k++){
        const w=[.63,.42,.24,.48,.19][k];
        b.box('stone',x-w,x+w,k*.34,(k+1)*.34,-2-w,-2+w,0xe1c9ac,'s');
      }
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
function rearFront(b,L,q,far){
  frontage(b,L,q,far,rearRows[L.id]);
  if(far)return;
  for(let i=0;i<3;i++)b.box('stone',0,q.len,i*.08,(i+1)*.08,-1.25+i*.34,0,0x928b80,'s');
}
export const northWalls={ ...deliveryWalls,
  1770:(b,L,q,far)=>(q.e.n[1]>.9?rearFront:backing)(b,L,q,far)
};
for(const id of Object.keys(layout))northWalls[id]=(b,L,q,far)=>{
  if(L.id===1603&&q.e.n[0]>.9){
    backing(b,L,q,far);
    sign(b,'stoneSide',q.len-6,q.len,3.12,4.66,.38,0xf6f1e8,far);
    return;
  }
  if(L.id===1609&&q.e.n[0]>.9){
    backing(b,L,q,far);
    sign(b,'alhelou',q.len-7,q.len,3.12,5.84,.39,0xd1cdc1,far);
    return;
  }
  if(L.id===1726&&q.e.n[1]>.9)return frontage(b,L,q,far);
  if(L.id===1726)return backing(b,L,q,far);
  if(L.id===1776&&q.e.n[0]<-.9)return frontage(b,L,q,far,crossRows[1776]);
  if(rearRows[L.id]&&q.e.n[1]>.9)return rearFront(b,L,q,far);
  const front=L.z<0?q.e.n[1]>.9:q.e.n[1]<-.9;
  if(L.id===1731&&q.e.n[0]<-.9){
    backing(b,L,q,far);
    sign(b,'makanGate',q.len-12,q.len,3.08,4.68,.48,0x70462e,far);
    return;
  }
  (front || (L.id===1720 && q.e.n[0]<-.9) ? frontage : backing)(b,L,q,far);
};
northWalls[1707]=scaffold;
for(const id of [1737,1738,1740])northWalls[id]=works;


// Ansar's two glazed levels and the red end panel are visible in its
// Maps listing. The lettering within individual panes is not legible.
northWalls[1760]=(b,L,q,far)=>{
  if(q.e.n[1]<.9)return backing(b,L,q,far);
  const windows=[];
  for(const [a,e] of [[.55,10.7],[11.5,16.8],[17.6,26.8]]){
    windows.push(cut(a,e,0,3.38),{x0:a,x1:e,y0:4.96,y1:8.06,nx:Math.round((e-a)/1.65),ny:1,f:0x38434a});
    show(b,a,e,3.38,far,{in:'furn',n:6,at:2,two:true});
  }
  wall(b,L,q.len,windows,0x858c8f,far);
  sign(b,'gallery',4,24,8.11,9.73,.39,0xeeeae5,far);
  b.box('board',27.3,q.len,0,9.75,-.3,0,0xa6313e,'s');
  sign(b,'openNow',27.4,31.9,2.75,4.66,.36,0xaa3442,far);
  for(const x of [2.3,19.4]){
    b.box('board',x,x+5.72,3.58,4.6,-.35,0,0x7aa331,'s');
    print(b,'halbanNorthup','gallery',x+5.66,x+.06,3.68,4.51,-.37);
  }
  if(!far)spots(b,[3,7,12,15,20,25],3.34,-.32);
};

// East side of the service road. Local x starts at the north end.
function workshopEast(b,L,q,far){
  if(L.id===1774&&q.e.n[0]>.9)return frontage(b,L,q,far,crossRows[1774]);
  if(q.e.n[1]>-.9)return backing(b,L,q,far);
  const n=q.len, charcoal=0x303036;
  const board=(key,a,e,y,h,d=.36)=>sign(b,key,a,e,y,y+h,d,parseInt(signs[key][2],16),far);
  if(L.id===1774){
    frontage(b,L,q,far,'quickService quickService quickService');
    return;
  }
  if(L.id===1773){
    wall(b,L,n,[],0xe9e6da,far);
    b.box('metal',0,n,3.3,6.45,-.06,0,0xd7d9d2,'s');
    b.box('metal',12,19,0,3.78,-.18,0,0x777f84,'s');
    for(const x of [12,15.5,19])b.box('metal',x-.06,x+.06,0,3.83,-.23,0,0x323843,'s');
    for(let y=.15;y<3.9;y+=.61)b.box('metal',12,19,y,y+.06,-.24,0,0x404751,'s');
    board('shaji',17.6,25,4.42,1.25);
    board('seam',.05,12,3.05,1.35);
    if(far)return;
    for(let x=.1;x<n;x+=.28)b.box('metal',x,x+.023,3.3,6.45,-.092,-.06,0xadafa8,'s');
    for(let x=12;x<19;x+=.13)b.box('metal',x,x+.025,.05,2.35,-.26,-.22,0x404751,'s');
    for(const x of [4,10,22,24]){
      b.box('metal',x,x+1.07,2.15,2.92,-.48,0,0xc9c8ba,'s');
      for(let y=2.24;y<2.87;y+=.068)b.box('metal',x+.11,x+.95,y,y+.026,-.51,-.48,0x615f59,'s');
    }
    return;
  }
  const machinery=L.id===1771;
  const bays=machinery?['noor','noor','teu','surMach','surMach','heavy']:['brakes','futureLight','washBlack','usedSale','dent'];
  const w=n/bays.length;
  wall(b,L,n,bays.map((_,i)=>cut(i*w+.14,(i+1)*w-.14,0,3.25)),0xe9dfcd,far);
  bays.forEach((key,i)=>{
    const a=i*w,e=a+w;
    if(['heavy','brakes','teu','noor'].includes(key)){
      b.box('metal',a+.12,e-.12,0,3.25,-.05,.01,0xd6d2c7,'s');
      if(key==='noor'){
        b.box('metal',a+w/2-.03,a+w/2+.03,0,3.25,-.1,0,0x666663,'s');
        print(b,'halbanNorth','noorGlass',e-.72,a+.72,1.63,2.2,-.13);
      }else if(!far)for(let y=.12;y<3.25;y+=.12)b.face('metal',a+.13,e-.13,y,y+.022,-.065,0x8e897e);
    }else show(b,a+.14,e-.14,3.25,far,{n:4,at:1,two:true,in:'cars'});
    if(!machinery&&i>=2){
      b.box('board',a,e,3.25,5.81,-.21,0,charcoal,'s');
      b.face('dark',a+.07,e-.07,3.3,4.74,-.23,0x272731);
      if(!far)for(let y=4.8;y<5.8;y+=.16)b.box('metal',a,e,y,y+.086,-.32,-.21,0x171719,'s');
    }else{
      b.box('board',a+.13,e-.13,3.28,5.35,-.07,0,0xe1ded6,'s');
      if(!far&&key==='noor'){
        for(let k=0;k<10;k++){
          const x=a+.22+k*.36;
          b.box('metal',x,x+.3,3.38,5.23,-.11,0,k%2?0x78848a:0xa9b1af,'s');
          b.face('dark',x+.04,x+.25,4.87,5.18,-.13,0x36424a);
        }
      }else if(!far&&key==='teu'){
        b.box('board',a+.9,a+2.9,3.85,4.48,-.11,0,0xb43731,'s');
        for(const x of [a+1.06,a+2.44])b.face('dark',x,x+.41,3.56,4,-.14,0x27252b);
        for(const x of [a+.94,a+1.98,a+3])b.face('metal',x,x+.12,3.96,5.04,-.12,0x2c3138);
        b.face('metal',a+.9,a+2.1,5,5.1,-.12,0x2c3138);
        b.face('metal',a+3,a+3.83,3.89,3.98,-.12,0x2c3138);
      }else if(!far&&key==='futureLight'){
        for(let k=0;k<6;k++)for(let j=0;j<3;j++){
          const x=a+.32+k*.63,y=3.54+j*.54;
          b.face('metal',x,x+.52,y,y+.29,-.12,0x354664);
          b.face('board',x+.06,x+.43,y+.06,y+.18,-.13,k%2?0xb84b37:0xa4bdcc);
        }
      }
      else if(!far)for(let j=0;j<4;j++){
        const x=a+.35+j*w*.22;
        b.box('metal',x,x+.68,3.56,5.07,-.11,0,0x87959d,'s');
        for(let k=0;k<3;k++)b.face('dark',x+.08,x+.6,3.67+k*.47,3.98+k*.47,-.13,0x384453);
      }
    }
    if(bays[i-1]!==key)board(key,a,bays[i+1]===key?e+w:e,5.53,1.45);
    if(!far)spots(b,[(a+e)/2],3.24,-.44);
  });
}
for(const id of [1771,1772,1773,1774])northWalls[id]=workshopEast;

// Looking north, the side of the apartment row runs west to east.
// The opposing row is read in the opposite direction.
const crossRows={
  1776:'hubs hubs - glassRepair gearbox turnWheel turnWheel brakesUsed brakesUsed autoBlack acRepair',
  1774:'engineer engineer starClean keyCut - usedParts quickService quickService',
  1777:'hubs gearAuto spareBlack usedParts coolAuto crossComputer crossComputer - eastParts autoBlack -',
  1778:'autoBlack brakesUsed brakesUsed',
  1779:'rimRepair rimRepair gearbox usedParts',
  1780:'sunroof steering'
};
for(const id of [1777,1778,1779,1780])northWalls[id]=(b,L,q,far)=>{
  if((id===1777?-1:1)*q.e.n[0]<.9)return backing(b,L,q,far);
  frontage(b,L,q,far,crossRows[id]);
  if(id===1777){
    // Dark steel support frame under the independent projecting garage board.
    for(const x of [q.len+.18,q.len+3.71]){
      b.box('metal',x,x+.065,0,3.54,-.56,-.49,0x212822,'s');
      for(let i=0;i<12;i++){
        const z=-.54+i*.04;
        b.box('metal',x,x+.065,2.46+i*.08,2.58+i*.08,z,z+.065,0x303832,'s');
      }
    }
    if(!far)for(let i=0;i<11;i++){
      const x=(i+.5)*q.len/11;
      for(const y of [5.48,8.88,12.28]){
        if(y+1.75>L.h)continue;
        b.box('render',x-.95,x+.95,y-.14,y,-.32,0,0xfff9ee,'s');
      }
    }
    sign(b,'berlin',q.len+.05,q.len+3.95,3.47,4.95,.62,0x19191c,far);

  }
};
northWalls[1781]=(b,L,q,far)=>{
  wall(b,L,q.len,[],0x284785,far);
  if(q.e.n[0]<.9)return;
  b.box('metal',0,q.len,0,2.2,-.08,0,0x274687,'s');
  if(!far)for(let x=.1;x<q.len;x+=.13)b.box('metal',x,x+.023,0,2.2,-.11,-.08,0x4466ac,'s');
  for(const x of [0,q.len/2,q.len-.09])b.box('metal',x,x+.09,0,2.26,-.14,0,0x233867,'s');
  sign(b,'shajiYard',.6,q.len-.6,2.31,3.19,.15,0xeee8dd,far);
  for(const x of [.65,q.len-.7])b.box('metal',x,x+.05,2.13,2.4,-.07,0,0x373d42,'s');
};

// The barber and car wash share plot 7 with the seat maker.
export function yardFront(b,far){
  const shops=[['yardBarber',5.66,9.41],['yardWash',17.84,26.86],['yardFood',27.14,32]];
  for(const [key,a,e] of shops)sign(b,key,a,e,3.06,5.92,.34,parseInt(signs[key][2],16),far);
  if(far)return;
  const green=0x175837;
  b.box('board',6.02,7.63,.15,2.64,-.12,-.05,green,'s');
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const x=6.43+i*.76,y=.61+j*.73;
    b.face('board',x-.34,x+.34,y-.32,y+.32,-.13,[0xc6d7b5,0x8ba9c3,0xd19a85][(i+j)%3]);
    b.face('board',x-.17,x+.17,y-.17,y+.17,-.14,0xc48362);
    b.face('board',x-.21,x+.21,y+.08,y+.24,-.15,0x382722);
  }
  for(const x of [27.45,29.4,31.35])b.box('metal',x,x+.055,0,.98,-2.18,-2.12,0x3e3934,'s');
  for(const y of [.18,.93])b.box('metal',27.45,31.4,y,y+.055,-2.18,-2.12,0x3e3934,'s');
}

// Bella archive, Warehouse frontage. Local x increases toward the English board.
northWalls[2000]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xd9d7cf,far);
  if(q.e.n[0]<.9||w<12)return;
  const m=w/2,a=m-8,c=m-.4;
  for(const [l,r] of [[0,a],[c,w]]){
    b.box('render',l,r,0,3.12,-.91,0,0xf4f0e9,'s');
    b.box('stone',l,r,3.12,3.22,-.98,0,0xe2ded7,'s');
  }
  b.box('metal',a,c,0,2.52,-.65,0,0x604338,'s');
  sign(b,'depotAr',m-6,m+.5,4.03,6.53,.48,0x165d71,far);
  b.at(q.M);
  sign(b,'depotEn',m+5,m+11.5,3.86,6.26,.48,0x165d71,far);
  word(b,'Bella',m+10.39,4.96,-.57,1.00,.08,0xffffff,'letter','plain',0xb4c6cc,{sx:1.15,skew:.2});
  for(const mark of [MARK.tl,MARK.tr,MARK.br])
    solid(b,mark,m+6.95,5.29,-.57,.011,.08,0xffffff,'letter','plain',0xb4c6cc,{skew:.26});
  if(far)return;
  for(let x=.1;x<w;x+=.22)b.box('metal',x,x+.034,2.55,L.h,-.066,0,0xb8b9b5,'s');
  for(let y=.13;y<2.53;y+=.19)b.box('metal',a,c,y,y+.025,-.68,-.64,0x392924,'s');
  for(const x of [a,(a+c)/2,c])b.box('metal',x-.04,x+.04,0,2.55,-.71,-.63,0x47322b,'s');
  b.box('metal',c+.53,c+1.7,.45,2.03,-1.08,-.9,0xbdbba8,'s');
  for(let i=0;i<6;i++)b.box('metal',c+.7,c+1.48,1.42+i*.07,1.45+i*.07,-1.1,-1.08,0x696759,'s');
  b.box('metal',m+3.6,m+4.8,3.23,4,-.9,-.13,0xd7d3c8,'s');
  b.face('dark',m+3.72,m+4.32,3.31,3.91,-.91,0x4c5051);
  for(let i=0;i<9;i++)b.box('metal',m+3.74+i*.07,m+3.76+i*.07,3.31,3.91,-.93,-.91,0xc4c7bc,'s');
};

// KFC from Places. Bank Muscat on OSM way 386744002, not the offset place point.
for(const id of [1900,2084])northWalls[id]=(b,L,q,far)=>{
  const bank=id===2084,w=q.len;
  wall(b,L,w,q.e.n[1]<=-.9||q.e.n[0]<=-.9?[cut(.52,w-.52,0,3.25)]:[],bank?0xd6caba:0xf2eee4,far);
  if(q.e.n[1]>-.9&&q.e.n[0]>-.9)return;
  show(b,.52,w-.52,3.25,far);
  if(bank)return sign(b,'depotBank',.12,w-.12,3.28,4.97,.34,0x382938,far);
  // June 2024 Al Imar St. The raised red end is on the viewer's right.
  b.face('metal',0,w,3.24,5.8,-.08,0x332e30);
  sign(b,'depotKfc',3.8,w-.5,3.55,5.52,.34,0x332e30,far);
  b.box('metal',0,w,3.2,3.42,-.5,0,0xad222b,'s');
  b.box('metal',0,3.5,.06,6.35,-.61,0,0xb92b30,'s');
  b.box('metal',.25,3.25,5.98,6.1,-.65,-.6,0xd85449);
  for(let x=3.6;x<w;x+=1.45)b.box('metal',x,x+.07,.05,3.22,-.18,0,0x242327);

};

// OSM 550378331 and 550378330. Facade details are estimates.
northWalls[2024]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,q.e.n[1]<-.9?Array.from({length:4},(_,i)=>cut(i*w/4+.24,(i+1)*w/4-.24,0,3.55)):[],0xe6d9bf,far);
  if(q.e.n[1]>-.9)return;
  for(let i=0;i<4;i++){
    const a=i*w/4;
    show(b,a+.24,a+w/4-.24,3.55,far);
  }
  // Continuous block paving across the access lane and two rows of marked bays.
  b.flat('pave',-6,w+5,-35,0,.068,0xc5b09b);
  for(let z=-7;z>=-32;z-=2.75)for(const x of [-5,w-1]){
    b.flat('paint',x,x+5.35,z,z+.094,.078,0xede6d5);
  }
  b.face('wall',0,w,3.55,8.1,-.06,0xb54833);
  b.face('dark',.88,w-.88,4.36,6.48,-.09,0x8e9798);
  for(let x=1;x<w-1;x+=1.46)b.box('metal',x,x+.06,4.36,6.5,-.15,-.08,0xd3cebf);
  sign(b,'marwa',.15,w-.15,6.56,8.04,.32,0xb84c36,far);
  sign(b,'marwa',.15,w-.15,3.1,4.25,.34,0xb84c36,far);
  for(const x of [0,w-.7])for(let y=.25;y<7.9;y+=.42)b.box('metal',x,x+.7,y,y+.09,-.24,0,0xd07656);
};
northWalls[2036]=(b,L,q,far)=>{
  const w=q.len,cream=0xeee0c9,trim=0xb69872;
  wall(b,L,w,[],cream,far);
  b.box('stone',0,w,7.15,7.53,-.21,0,trim,'s');
  const count=Math.floor(w/4)|1;
  for(let i=0;i<count;i++){
    if(i===(count>>1))continue;
    const x=(i+.5)*w/count;
    b.face('stone',x-.91,x+.91,1.29,4.93,-.07,trim);
    b.face('dark',x-.73,x+.73,1.5,4.72,-.09,0x314749);
    if(!far)for(const u of [-.38,0,.38])b.box('stone',x+u-.04,x+u+.04,1.5,4.72,-.14,-.09,cream,'s');
  }
  if(q.e.n[1]<=-.9){
    const m=w/2;
    b.face('dark',m-1.8,m+1.8,0,4.3,-.09,0x563626);
    for(const x of [m-2.1,m+2.1])b.cyl('stone',x,0,-.6,.34,.34,4.6,10,cream);
    sign(b,'warith',m-4,m+4,4.46,6.12,1.03,0xeddab8,far);
  }
  if(q.e.n[0]<.9)return;
  b.at(mosqueFrame(-1223,0,1241));
  // Al Warith, June 2024. Square shaft below the gallery, round lantern above.
  const sand=0xd6bb91;
  b.box('stone',3.28,6.72,7,14.3,4.28,7.72,sand);
  for(const [y,r] of [[8.2,1.84],[13.75,1.87],[14,2.02],[14.25,2.2],[15.23,2.18]])
    b.box('stone',5-r,5+r,y,y+.19,6-r,6+r,trim);
  for(const side of [-1,1]){
    for(let i=-2;i<=2;i++){
      const u=i*1.02,v=side*2.05;
      b.box('stone',5+u-.075,5+u+.075,14.4,15.26,6+v-.075,6+v+.075,cream);
      b.box('stone',5+v-.075,5+v+.075,14.4,15.26,6+u-.075,6+u+.075,cream);
    }
    if(!far)for(const u of [-.82,0,.82]){
      const v=side*1.72;
      b.box('dark',5+u-.13,5+u+.13,8.83,13.1,6+v-.02,6+v+.02,0x56432e);
      b.box('dark',5+v-.02,5+v+.02,8.83,13.1,6+u-.13,6+u+.13,0x56432e);
    }
  }
  for(const [y,r,t,h,c] of [[14.4,1.12,1.12,4.9,sand],[19.3,1.44,1.44,.32,trim],[22.65,1.21,.18,1,trim],[23.65,.07,.03,.83,trim]])
    b.cyl('stone',5,y,6,r,t,h,16,c);
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;
    b.cyl('stone',5+.92*Math.cos(angle),19.62,6+.92*Math.sin(angle),.19,.19,3.04,8,sand);
  }
};

// Road 14, street panoramas at 23.634712 / 58.094414 and 23.634389 / 58.095271.
// Facades use the measured plot widths. Openings and finish colours are estimates.
northWalls[3213]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xeadcc6,far);
  if(q.e.n[0]>-.95)return;
  for(const y of [4.4,5.95,6.3]) b.box('stone',0,w,y,y+.105,-.035,0,0xb8a995);
  b.box('wall',0,w,3.29,3.6,-.87,0,0xefe3cf);
  for(let i=0;i<5;i++){
    const x=w*(i+.5)/5;
    b.face('plain',x-2.23,x+2.23,0,3.1,-.06,i===0?0x211e1c:0x303830);
    b.face('plain',x+2.88,x+3.64,0,2.55,-.055,0x282622);
    if(!far&&i)for(let y=.14;y<3.1;y+=.14)b.face('metal',x-2.23,x+2.23,y,y+.016,-.074,0x50534a);
    if(i>0&&i<4){
      b.box('stone',x-1.24,x+1.24,4.83,6.84,-.12,0,0xfff0d8);
      b.face('plain',x-1.13,x+1.13,4.95,6.73,-.14,0x28365c);
      for(const a of [-.55,.55])b.box('metal',x+a,x+a+.055,4.95,6.73,-.16,-.14,0xcebc97);
    }
  }
  b.flat('pave',0,w,-14,0,.035,0xc9bfaa);
  for(let i=0;i<w-1;i+=1.1)for(let j=0;j<13;j++){
    const a=i+j%2*.51;
    b.flat('pave',a,a+.48,-14+j*1.06,-12.97+j*1.06,.039,0xa79f94);
  }
};
for(const id of [3678,3212])northWalls[id]=(b,L,q,far)=>{
  const w=q.len,garage=id===3678,office=id===3212;
  wall(b,L,w,office&&q.e.n[0]>.95?[cut(w/2-2.3,w/2+2.3,0,3.2)]:[],office?0xdedbd2:0xf8f6ef,far);
  if(q.e.n[0]*(office?1:-1)<.95)return;
  const n=garage?4:office?3:6;
  for(let i=0;i<n;i++){
    const a=i*w/n+.19,e=(i+1)*w/n-.19;
    if(office&&i===1)continue;
    b.face('plain',a,e,0,3.2,-.055,garage?0x302c29:office?0x45484a:0x979387);
    for(const x of [a-.16,e])b.box('wall',x,x+.16,0,3.28,-.84,0,0xf1eee6);
    if(garage||office){
      b.pane(a+.42,e-.42,5.13,6.92,-.08,0,i+3);
      b.box('metal',(a+e)/2-.04,(a+e)/2+.04,5.13,6.92,-.12,0,0xdddacf);
    }
    if(office)for(let y=.16;y<3.1;y+=.16)b.face('metal',a,e,y,y+.024,-.082,0x94908e);
  }
  b.box('wall',0,w,3.2,3.46,-.93,0,0xf4efe6);
  if(garage){
    sign(b,'precisionTune',.1,w-.1,3.46,4.58,.94,0xf6bf39,far);
    b.at(q.M);
    sign(b,'precisionTune',w*.36,w*.64,5.62,7.86,.28,0xf6bf39,far);
  }
  if(office){
    b.box('wall',0,w,3.39,7.13,-.31,0,0x393838);
    sign(b,'baraka',2,w-2,5.19,6.84,.4,0x393838,far);
    b.at(q.M);
    show(b,w/2-2.3,w/2+2.3,3.2,far);
  }
};

// The two long aerial rectangles alongside the flagpoles are open carports.
export function roadParking(b){
  for(const [a,e] of [[672.5,687.7],[697.6,712.6]]){
    b.box('metal',-1530,-1523.8,2.82,3.06,a,e,0xdbc597);
    b.box('wall',-1531,-1530.6,0,2.68,a,e,0xd1bd93);
    for(let z=a+.13;z<e;z+=2.98){
      b.box('metal',-1529.7,-1529.59,0,2.85,z,z+.11,0x493933);
      b.box('metal',-1529.7,-1524,2.67,2.84,z,z+.11,0x544039);
      b.flat('paint',-1529.5,-1523.5,z,z+.09,.043,0xf5cb62);
    }
    for(let z=a;z<e;z+=.16)b.box('metal',-1523.85,-1523.76,2.62,3.06,z,z+.11,0xd5c09c);
  }
  b.flat('pave',-1531,-1522,672,713,.033,0x877f75);
  for(const z of [687.7,697.3]){
    b.box('wall',-1531,-1530,0,2.84,z,z+.44,0xe2d6b8);
    b.box('stone',-1531.1,-1529.9,2.84,2.96,z-.12,z+.56,0xf2eadb);
  }
  for(let z=688.2;z<697.3;z+=.18)b.box('metal',-1530.51,-1530.46,0,2.14,z,z+.033,0x574e40);
  for(const y of [.2,1.5,2])b.box('metal',-1530.48,-1530.39,y,y+.075,688,697.4,0xbda470);
  for(const z of [686,688])b.cyl('metal',-1531.4,0,z,.077,.05,9,10,0xcbc7c2);
  for(const [i,c] of [0x207047,0xbb232d,0xfffafa].entries())
    b.box('plain',-1531.45,-1531.4,7.72+i*.4,8.12+i*.4,686,688.25,c);
  b.box('plain',-1531.47,-1531.38,7.72,8.92,686,686.59,0xbb232d);
}

// Workshop beyond the gap beside the warehouse office.
northWalls[3203]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xf2f0ea,far);
  if(q.e.n[0]<.94)return;
  for(let i=0;i<6;i++){
    const x=i*w/6;
    b.pane(x+.4,x+w/6-.4,5.39,7.3,-.04,0,i+1);
    b.box('wall',x+.25,x+w/6-.25,0,3.43,-.22,0,i<2?0x353034:0x686762);
    if(!far)for(let y=.1;y<3.4;y+=.14)b.face('metal',x+.25,x+w/6-.25,y,y+.022,-.24,0x949098);
  }
  sign(b,'millenniumBalance',0,w*.35,3.43,5.17,.42,0x322e2e,far);
  b.at(q.M);
  sign(b,'enginesService',w*.35,w,3.43,5.17,.42,0x242124,far);
};

// The street-facing side of these compounds is opposite the lot access.
// The arched bays and compound gates face the main road.
for(const id of [2225,2261])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,c=w/2,rose=id===2225&&w>18,col=rose?0xefe0d8:0xfff7e9;
  wall(b,L,w,[],col,far);
  b.box('stone',-.08,w+.08,7.84,8.16,-.19,0,0xd6c8ba);
  for(const x of [c-w*.31,c+w*.31,c]){
    const middle=x===c;
    if(middle&&!rose&&id===2225){
      for(const a of [-2.3,-1.8,1.55,2.05])b.box('wall',c+a,c+a+.25,0,8.4,-.45,0,0xe4d4bd);
      b.box('stone',c-2.6,c+2.6,8.32,8.65,-.53,0,0xe4d4bd);
    }
    if(middle&&rose){
      b.box('wall',x-2.26,x+2.26,0,8.53,-.24,0,0xd3b5a5);
      b.box('stone',x-2.37,x+2.37,8.48,8.65,-.42,0,0xfce9dd);
    }
    for(const y of [1.15,4.61]){
      if(id===2261&&middle!==(y<2))continue;
      const door=middle&&y<2,r=door?.93:1.08,t=door?2.25:y+1.47;
      const dark=door?0x49392c:0x475158;
      b.box('plain',x-r,x+r,door?0:y,t,-.34,0,dark);
      if(middle||!rose){
        for(let i=-12;i<=12;i++){
          const u=i/12;
          b.face('plain',x+(u-.043)*r,x+(u+.043)*r,t-.01,t+.04+Math.sqrt(1-u*u)*.7,-.35,dark);
        }
      }
      if(!door)for(let i=-2;i<=2;i++)b.box('metal',x+i*.51-.024,x+i*.51+.024,y,t,-.37,-.34,0xe7e1d3);
      b.box('stone',x-r-.1,x+r+.1,door?0:y-.09,door?.09:y,-.46,0,0xdbcec0);
    }
    if(rose&&middle)for(const a of [x-1.86,x+1.53])b.box('wall',a,a+.33,0,7.98,-.53,0,0xfce9d4);
  }
},e=>e.n[0]<-.5&&e.n[1]<-.5&&e.len>12];

import {villaRow} from './west-street.js';
northWalls[845]=[(b,L,q)=>villaRow(b,q.len),e=>e.n[1]>.95&&e.len>36];

// Distinct residential elevations beside the palm court, looking ESE.
for(const id of [3614,2381,3615])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,m=w/2,raw=id===3614,cream=id===2381;
  const col=raw?0xbab4a7:cream?0xf3deba:0xfcfaf3;
  wall(b,L,w,[],col,far);
  const trim=raw?0x504b43:cream?0xc7a278:0xc4b095;
  const slab=(a,e,y,t,d,c)=>b.box('wall',a,e,y,t,-d,0,c);
  for(const x of [w*.24,w*.76]){
    const half=w*.19;
    slab(x-half,x+half,3.47,8.31,.45,col);
    slab(x-half-.1,x+half+.1,8.21,8.38,.65,trim);
    slab(x-half-.08,x+half+.08,3.48,3.64,.68,trim);
    for(const y of [1,4.49]){
      const a=x-half*.72,e=x+half*.72,t=y+(raw?2.57:1.81);
      b.pane(a,e,y,t,-.49,0,5);
      for(let i=0;i<=4;i++){
        const u=a+i*(e-a)/4;
        slab(u-.032,u+.032,y,t,.53,0xece9dc);
      }
      if(!raw)slab(a,e,t-.47,t-.42,.54,0xf2efe4);
    }
  }
  slab(m-.86,m+.86,0,2.72,.17,0x433c36);
  if(id===3615){
    slab(m-.31,m+.31,0,8.57,.79,0xbdb9b0);
    for(const x of [.43,w-.43])slab(x-.32,x+.32,3.48,8.17,.78,0x9e8872);
    for(const x of [w*.24,w*.76])slab(x-2.46,x+2.46,5.68,5.76,.58,0xf1eee5);
  }
  if(cream)for(let i=-1;i<=1;i++){
    const a=m+i*.86;
    b.pane(a-.32,a+.32,4.55,6.44,-.04,0,3);
    slab(a-.37,a+.37,6.61,6.79,.29,trim);
  }
  if(raw){
    slab(m-1.18,m+1.18,4.02,6.7,.13,0x2d2b28);
    for(let i=0;i<5;i++)slab(m-1.12+i*.45,m-.69+i*.45,.12,2.47,.26,0xb59367);
  }
},e=>e.n[1]<-.94&&e.len>10];

import { arcades } from './arcade.js';
for(const id of [3223,3224])northWalls[id]=(b,L,q,far)=>{
  const w=q.len,n=arcades[id].bays,c=0xfaf8ef;
  wall(b,L,w,[],c,far);
  if(q.e.n[0]>-.95)return;
  b.box('wall',0,w,3.5,L.h,-4,0,c);
  b.flat('pave',0,w,-4,0,.025,0xb2aba0);
  for(let i=0;i<=n;i++){
    const x=i*w/n;
    b.box('wall',Math.max(0,x-.12),Math.min(w,x+.12),0,3.51,-4,-3.56,c);
    if(i===n)break;
    const a=x+.12,e=x+w/n-.12;
    b.face('plain',a,e,0,3.5,-.04,0x635f57);
    if(id===3224){
      if(i===1||i===5)b.pane(a+.8,e-.8,5,6.65,-4.04,0,3);
      if(i<4){
        b.pane(a,e,.1,3.45,-3.96,0,i+2);
        b.box('metal',(a+e)/2-.035,(a+e)/2+.035,0,3.5,-4,-3.94,c);
      }
    }
  }
};

for(const id of [2206,2407])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,tan=id===2206,c=tan?0xe4ceb0:0xf1f1ed;
  const trim=tan?0xb59773:0x9da6ad,ink=tan?0x564236:0x515960;
  wall(b,L,w,[],c,far);
  const panel=tan?w*.24:w*.76,outer=w-panel;
  b.box('stone',panel-1.8,panel+1.8,0,7.95,-.37,0,ink);
  if(!far){
    const stone=tan?[0x967860,0x715948,0xb49c85,0x846a54]:[0x757673,0x62605c,0x999589,0x847b70];
    for(let j=0;j<22;j++)for(let i=0;i<6;i++){
      const a=panel-1.8+i*.6,y=2.39+j*.25;
      b.face('stone',a,a+.58,y,y+.234,-.39,stone[(i*3+j*j+i*j)%4]);
    }
  }
  for(const x of [panel,w/2,outer]){
    const d=x===panel?.44:.19;
    if(x===outer)b.box('wall',x-1.52,x+1.52,0,7.96,-.14,0,tan?0x99775b:0xd4d9db);
    for(const y of [1.05,4.98]){
      const door=y<2&&x===w/2,r=x===panel?1.16:.94;
      b.box('stone',x-r-.12,x+r+.12,door?0:y-.1,y+1.94,-d,0,c);
      b.box('plain',x-r,x+r,door?0:y,y+1.84,-d-.04,0,door?0x362c26:0x505357);
      if(door)continue;
      for(let i=-2;i<=2;i++)b.box('metal',x+i*r/2-.033,x+i*r/2+.033,y,y+1.84,-d-.08,-d-.04,0xf4f1e6);
      for(let i=0;i<=4;i++)b.box('metal',x-r,x+r,y+i*.46-.025,y+i*.46+.025,-d-.09,-d-.04,c);
    }
  }
  for(const x of [.22,w-.22])b.box('wall',x-.21,x+.21,0,9.24,-.49,0,trim);
  b.box('stone',-.16,w+.16,7.91,8.16,-.52,0,trim);
  b.box('wall',panel-1.94,panel+1.94,8.8,10.25,-.06,3.5,c);
  b.box('stone',panel-2,panel+2,10.18,10.38,-.17,3.6,trim);
  for(const x of [w*.34,w*.66])for(const u of [-.36,0,.36])
    b.box('stone',x+u-.09,x+u+.09,8.14,9.28,-.55,0,trim);
  for(const y of [8.34,8.68,9.04])b.box('metal',0,w,y,y+.069,-.46,-.35,ink);
  if(tan){
    b.box('stone',outer-1.56,outer+1.56,4.06,4.29,-1.08,0,c);
    for(let j=0;j<5;j++)b.box('metal',outer-1.5,outer+1.5,4.32+j*.21,4.43+j*.21,-1.04,-.96,ink);
  }else for(let i=0;i<4;i++)b.box('stone',outer-1.53,outer+1.53,3.2+i*.32,3.33+i*.32,-.28,0,trim);
  b.flat('pave',-.32,w+.32,-17,-4.24,.044,tan?0xcac2b1:0xd9bca8);
  if(!tan)b.flat('plain',w-5,w,-9,-4.3,.057,0x87955c);
  if(tan)for(const x of [.56,w-1]){
    b.flat('plain',x-.53,x+.53,-16.53,-15.47,.058,0x947456);
    b.cyl('plain',x,.05,-16,.046,.023,1.34,7,0x72533d);
    for(let i=0;i<5;i++)b.cyl('plain',x+.16*Math.cos(i*2),1.02+i*.1,-16+.15*Math.sin(i*2),.18,.08,.35,6,i%2?0x858347:0x637136);
  }
  const m=3.4;
  for(const x of [m-2.6,m+2.6])for(const z of [-10,-5])b.cyl('metal',x,0,z,.065,.065,2.85,8,0xe2d6c1);
  const corners=[[m-2.8,2.85,-4.8],[m+2.8,2.85,-4.8],[m+2.8,2.85,-10.2],[m-2.8,2.85,-10.2]];
  for(let i=0;i<4;i++)b.quad('fabric',corners[i],corners[(i+1)%4],[m,3.76,-7.5],[m,3.76,-7.5],0xe8c791);
},e=>e.n.every(v=>v>.5)];

// Unfinished frame opposite Mamlkah, as photographed in July 2024.
northWalls[3270]=(b,L,q,far)=>{
  const w=q.len,front=q.e.n[1]>.95,concrete=0xada99d,block=0x99958b;
  const n=front?6:Math.ceil(w/5);
  b.face('plain',0,w,0,L.h,0,0x39352f);
  for(let f=0;f<7;f++){
    const y=f*3.5;
    b.box('render',0,w,y,y+.28,-.85,0,concrete);
    for(let i=0;i<n;i++){
      const a=i*w/n,e=(i+1)*w/n;
      b.box('render',a,a+.36,y,y+3.5,-.78,0,concrete);
      if(f===0||f===2||f===6)continue;
      const low=f===1?1.64:1.15;
      b.box('stone',a+.36,e,y+.28,y+low,-.73,0,block);
      if(f>=3){
        b.box('stone',a+.36,a+1.42,y+low,y+3.5,-.73,0,block);
        b.box('stone',e-1.1,e,y+low,y+3.5,-.73,0,block);
        b.box('stone',a+1.42,e-1.1,y+2.8,y+3.5,-.73,0,block);
      }
    }
  }
  b.box('render',0,w,24.2,24.5,-1,0,concrete);
  if(!front)return;
  for(let x=0;x<w;x+=.8)b.box('metal',x,x+.06,21,24.34,-.87,-.8,0x896a50);
  for(let i=0;i<34;i++){
    const x=i*1.1;
    b.box('metal',x,x+1.075,0,2.24+.04*Math.sin(i),-8.5,-8.39,0xe3dfd6);
    if(!far)for(let j=0;j<6;j++)b.box('metal',x+j*.18,x+j*.18+.026,0,2.21,-8.53,-8.5,0xc5c0b6);
    if(i%2===0)b.box('metal',x,x+.07,0,2.39,-8.59,-8.53,0x907455);
  }
};

// White commercial wing behind the red Arkan corner, facing the gravel parking lot.
northWalls[3912]=(b,L,q,far)=>{
  const w=q.len,c=0xf1ede3;
  wall(b,L,w,[],c,far);
  if(q.e.n[0]<.95)return;
  for(const u of [.1,.3,.7,.9]){
    const x=w*u;
    b.face('plain',x-1.6,x+1.6,.08,3.38,-.035,0x4a4943);
    b.face('glass',x-1.6,x+1.6,.08,3.38,-.06,0xb9b7aa);
    b.box('metal',x-.04,x+.04,.1,3.4,-.1,0,c);
    b.box('board',x-1.65,x+1.65,3.65,4.86,-.24,0,0x34302a);
  }
  for(const x of [w*.4,w*.6])b.box('render',x-.16,x+.16,0,7,-.52,0,0x484747);
  b.box('render',w*.4,w*.6,6.6,7,-.52,0,0x484747);
};

for(const id of [3804,3272])northWalls[id]=(b,L,q,far)=>{
  const w=q.len,rak=id===3272,c=0xf3f1e8;
  wall(b,L,w,[],c,far);
  if(q.e.n[0]>.95||(!rak&&q.e.n[0]<-.95)){
    // The return faces the gap between the two showrooms.
    for(const [y,t] of rak?[[.4,3.38],[5.12,7.92]]:[[2.13,2.87]]){
      for(let j=0;j<3;j++){
        const x=q.e.n[0]>0?w-5.15-j*4.95:.83+j*4.95;
        b.face('plain',x,x+4.32,y,t,-.036,rak?0x293344:0x57615d);
        b.face('glass',x,x+4.32,y,t,-.06,0xabb3bd);
        for(let k=1;k<4;k++)b.face('metal',x+k*1.08,x+k*1.08+.035,y,t,-.09,0x242832);
      }
    }
    if(!far&&!rak&&q.e.n[0]>.95){
      for(let j=0;j<4;j++){
        const y=j*.22;
        for(const x of [w-2.6,w-1.45])b.box('wood',x,x+.1,y,y+.21,-1.13,-.09,0x856547);
        for(let i=0;i<5;i++)b.box('wood',w-2.68,w-1.27,y+.18,y+.22,-1.14+i*.22,-.97+i*.22,0xb69568);
      }
    }
    if(rak)b.box('metal',w-.27,w,0,L.h,-.22,0,0x242732);
    return;
  }
  if(q.e.n[1]<.95)return;
  const n=rak?3:4,t=rak?8.5:3.64;
  for(let i=0;i<n;i++){
    const a=i*w/n+.41,e=(i+1)*w/n-.41;
    b.face('plain',a,e,.1,t,-.035,rak?0x26303a:0x464945);
    b.face('glass',a,e,.1,t,-.07,0x9da9af);
    for(let x=a;x<=e;x+=(e-a)/3)b.box('metal',x,x+.04,.1,t,-.13,0,0x2d3136);
    const mid=(a+e)/2;
    if(rak){
      for(let y=3.31;y<t;y+=1.68)b.box('metal',a,e,y,y+.041,-.12,-.075,0x242932);
      for(let j=1;j<4;j++)b.face('plain',a+(e-a)*j/4-.009,a+(e-a)*j/4+.009,t,L.h,-.021,0x989590);
    }
    if(!far&&rak&&i===2)streetSheet.print(b,'westShopup','medallion',mid+.78,mid-.78,1.52,3.08,-.19);
    if(!far&&!rak&&i===2)streetSheet.print(b,'westShopup','offer20',mid+.34,mid-.34,1.51,2.45,-.17);
    if(i===1&&rak){
      b.box('metal',mid-1.52,mid+1.52,3.26,3.35,-.23,0,0x22272b);
      for(const d of [-1.5,0,1.5])b.box('metal',mid+d-.04,mid+d+.04,.3,3.26,-.23,0,0x25292d);
      for(const d of [-.14,.14])b.box('metal',mid+d-.02,mid+d+.02,1.08,2.1,-.31,-.21,0xaaa798);
    }
    if(rak)for(let y=1.5;y<t;y+=1.5)b.face('plain',a,e,y,y+.04,-.14,0x171925);
  }
  streetSheet.sign(b,rak?'rakCeramics':'abuZaki',.1,w-.1,t+.12,L.h-.21,.26,rak?0x242631:0xebe9e0,far);
  b.at(q.M);
  if(rak){
    for(let i=0;i<3;i++)b.box('stone',w*.34,w*.66,0,.36-.11*i,-.45-i*.32,0,0x504f50);
    for(const x of [.1,w-.3])b.box('metal',x,x+.2,0,L.h,-.24,0,0x22252b);
  }else for(let i=0;i<9;i++){
    const x=.7+i*1.26;
    if(i===4)continue;
    for(const a of [x-.32,x+.32]){
      b.cyl('metal',a,0,-1,.046,.046,.61,8,0x222226);
      b.cyl('metal',a,.38,-1,.048,.048,.16,8,0xe8b62f);
    }
    b.box('metal',x-.35,x+.35,.58,.67,-1.05,-.95,0x242424);
  }
};

// Distinct road elevations, including the two low houses with raised roof sections.
for(const id of [806,826,2306,3042,3058,3059])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,m=w/2,c=id===826?0xe7d6c2:0xf6f3ed;
  wall(b,L,w,[],c,far);
  const band=(x,r,a,e,d,col)=>b.box('render',x-r,x+r,a,e,-d,0,col);
  if(id===3059){
    // The dark recessed loggia has five arched openings.
    band(w*.29,w*.242,4.22,7.18,.64,0x353236);
    for(let j=0;j<5;j++){
      const x=w*(.105+j*.092),r=w*.037;
      b.face('plain',x-r,x+r,4.5,6.04,-.67,0xbfb5a3);
      for(let k=-9;k<=9;k++){
        const a=x+r*k/9;
        b.face('plain',a-r/17,a+r/17,6.03,6.05+.49*Math.sqrt(1-(k/9)**2),-.68,0xbfb5a3);
      }
    }
    band(w*.76,w*.19,3.8,7.39,.43,0xe7e4da);
    for(let i=0;i<3;i++)band(w*(.636+i*.124),w*.052,4.04,6.63,.47,0x45434a);
    band(w*.76,w*.2,6.7,6.86,.92,0xf3efe8);
    return;
  }
  if(id===806){
    band(m,.84,0,7.63,.52,c);
    band(m,.31,1.4,6.76,.57,0x726f66);
    for(let i=0;i<5;i++)band(m,.28,3+i*.47,3.06+i*.47,.59,c);
  }else if(id===2306){
    // Two deep porches and four pairs of narrow arched windows.
    for(const x of [w*.25,w*.75]){
      band(x,3.65,0,4.56,.28,x>m?0xded4c6:0xf3efe9);
      band(x,3.76,4.52,4.71,.43,0xd5c9ba);
      for(const a of [x-3.32,x+3.32])band(a,.18,0,4.6,.55,0xe7dfd3);
      for(const a of [x,x-4.58,x+4.58]){
        const door=a===x,r=door?1.69:.76,t=door?2.42:2.88;
        band(a,r+.1,door?0:1.02,t,.49,0xe5dfd6);
        band(a,r,door?0:1.1,t,.51,door?0x443c36:0x6d7371);
        for(let j=-16;j<=16;j++){
          const u=j/16,k=a+r*u,h=t+.02+Math.sqrt(1-u*u)*(door?.96:.44);
          b.face('plain',k-r/31,k+r/31,t,h,-.52,door?0x443c36:0x6d7371);
          b.face('stone',k-r/31,k+r/31,h,h+.12,-.54,0xd7cec1);
        }
        if(door){
          band(a,.83,0,2.36,.55,0x524238);
          band(a,.025,0,2.36,.56,0x2d2825);
        }else{
          for(const u of [-.4,0,.4])band(a+u,.035,1.1,3,.56,c);
          for(let j=0;j<6;j++)band(a,1.14-j*.12,3.53+j*.066,3.6+j*.066,.61,0xb87964);
        }
      }
    }
    band(m,3.1,4.5,6.47,.1,c);
    band(m,3.16,6.4,6.57,.24,0xd8cec2);
    return;
  }else if(id===826||id===3042){
    const trim=id===826?0x92684d:0x8d9093;
    for(const x of [w*.22,w*.78])band(x,w*.16,3.5,8.17,.36,trim);
    band(m,w*.11,4.38,7.15,.24,trim);
    if(id===826){
      for(const x of [w*.22,w*.78])band(x,w*.132,3.92,7.79,.38,c);
      for(const u of [-.55,0,.55])band(m+u,.065,4.84,6.69,.31,0xe7cdaa);
    }
  }
  for(const x of [w*.23,w*.77]){
    for(const y of L.floors===1?[1.22]:[1.22,4.8]){
      const r=Math.min(1.17,w*.17);
      band(x,r+.1,y-.1,y+1.76,.4,0xdcd7ce);
      b.pane(x-r,x+r,y,y+1.62,-.43,0,4);
      for(let j=-1;j<=1;j++)band(x+j*r/2,.026,y,y+1.62,.46,c);
      band(x,r,y+.81,y+.86,.47,c);

    }
  }
},e=>e.n[1]>.5&&e.n[0]>-.1&&e.len>(id===3058||id===3059?5:9)];

// July 2024 Street View, west side of Halban just beyond Al Maha.
for(const id of [407,424,429])northWalls[id]=(b,L,q,far)=>{
  const w=q.len,choice=id===424,white=0xeeeae0,blue=0x15488c;
  wall(b,L,w,[],choice?0xe2cfb3:white,far);
  const panel=(x,y,width,h,c,d=.07)=>b.face('plain',x-width/2,x+width/2,y,y+h,-d,c);
  if(q.e.n[1]<.95){
    if(id===429&&q.e.n[0]>.95)for(let i=0;i<4;i++)panel(w/2+i*.55-.82,2.5,.23,.74,0x34383c);
    return;
  }
  if(id===429){
    const m=w/2;
    panel(m,.84,1.97,2.32,0x494c50);
    for(let i=-2;i<=2;i++)panel(m+i*.33,1.25,.09,1.68,0x17191b,.09);
    panel(m-1.4,2.3,.5,.31,white,.1);
    panel(m-1.4,1.95,.36,.2,0x252525,.1);
    for(let i=0;i<5;i++){
      const y=.84-i*.168,z=-.63-i*.27;
      b.box('stone',m-1.13,m+1.13,0,y,z,0,0xaaa69e);
      for(const x of [m-1.06,m+1.06]){
        b.box('metal',x,x+.04,y,y+.86,z,z+.04,0x212425);
        b.box('metal',x,x+.04,y+.82,y+.86,z,i?z+.28:0,0x212425);
      }
    }
    return;
  }
  const board=(key,a,e,y,t,c)=>{
    streetSheet.sign(b,key,a,e,y,t,.36,c,far);
    b.at(q.M);
  };
  const n=choice?4:5;
  for(let i=0;i<n;i++){
    const a=i*w/n,e=(i+1)*w/n,m=(a+e)/2;
    panel(m,.22,e-a-.23,3.13,0x34414a,.04);
    if(!far)for(let j=0;j<4;j++){
      const x=a+(j+.5)*(e-a)/4;
      panel(x,.28,(e-a)/4-.12,1.78,[0x807c71,0x47515a,0x525c60,0x998d79][j],.05);
      panel(x,2.84,.48,.035,0xebeee5,.05);
    }
    b.face('glass',a+.12,e-.12,.24,3.35,-.06,0x81949e);
    b.box('metal',a,a+.19,0,3.45,-.21,0,choice?blue:white);
    for(let j=1;j<=3;j++)panel(a+(e-a)*j/4,.24,.055,3.1,white,.11);
    panel(m,2.62,e-a-.24,.08,white,.12);
    if(!far){
      panel(m,1.25,e-a-.32,.064,0xdddcd7,.13);
      for(const x of [m-.1,m+.1])panel(x,.94,.03,.58,0xd6d5cc,.15);
      if(choice&&(i===0||i===3))for(let j=0;j<5;j++){
        const x=m-1.65+j*.61;
        b.box('stone',x,x+.58,.14,1.47-j*.06,-.82,-.63,[0xb3aca2,white,0x7f7971,0xc9bda8,0x515155][j]);
      }
    }
    if(choice){
      panel(m,4.75,3.22,5.97,0xc4a785);
      for(let j=0;j<20;j++)panel(m,10.7+j*.066,3.22*Math.sqrt(1-(j/20)**1.4),.07,0xc4a785);
      for(const y of [5.17,8.54])for(const x of [m-.67,m+.67]){
        panel(x,y,1.24,2.1,white,.1);
        for(let j=0;j<2;j++)for(let k=0;k<3;k++)panel(x-.28+j*.56,y+.1+k*.65,.49,.57,0x536371,.13);
      }
      if(i)for(const y of [5.17,8.54])panel(a,y,.54,2.14,0x736e67);
    }else{
      panel(m,3.35,e-a,1.24,[0x152846,white,0xc7c6be,0x99202a,white][i]);
      if(i===0||i===3)board(i?'barberWest':'paversWest',a+.02,e-.02,3.35,4.59,i?0x99202a:0x122b51);
    }
  }
  if(choice){
    board('choice',0,w,3.33,4.73,blue);
    for(let j=0;j<4;j++)b.box('stone',w*.32,w*.68,0,.34-j*.085,-.44-j*.29,0,0xb4aca2);
  }else{
    for(const x of [w*.18,w*.5,w*.82]){
      panel(x,5.15,4.58,2.91,0x525e67);
      b.face('glass',x-2.17,x+2.17,5.27,7.94,-.12,0x747f86);
      for(let i=-1;i<=1;i++)panel(x+i*1.08,5.26,.045,2.7,0x474c52,.16);
    }
    board('allied',.18,w*.62,8.13,9.54,0x202126);
  }
};

// July 2024, west side beyond Brilliant Homes.
northWalls[609]=(b,L,q,far)=>{
  const w=q.len,m=w/2;
  wall(b,L,w,[],0xdccca8,far);
  if(q.e.n[1]<.95&&q.e.n[0]>-.95)return;
  const front=q.e.n[1]>.95;
  for(let i=-1;i<=1;i++){
    const x=(front?2.22:m)+i*.36;
    b.face('plain',x,x+.12,i?1.42:1.17,i?2.6:2.84,-.06,0x61573e);
  }
  if(!front)return;
  for(const x of [m-1.08,m+.02]){
    b.box('metal',x,x+1.06,.38,2.72,-.09,0,0x434048);
    for(let i=0;i<6;i++)b.face('plain',x+.31+i*.073,x+.35+i*.073,.84,2.21,-.11,0x090b0e);
  }
  b.face('plain',m-1.64,m-1.26,2.05,2.61,-.11,0xf1eee6);
  for(let i=0;i<3;i++)b.box('stone',m-1.65,m+1.65,0,.38-.125*i,-.56-i*.32,0,0xcabda4);
};

northWalls[612]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xd9c49f,far);
  if(q.e.n[1]<.95)return;
  for(const x of [.12,.29,.44,.56,.71,.88]){
    const m=w*x;
    b.face('plain',m-.78,m+.78,8.85,10.52,-.04,0xece3ce);
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
      const a=m-.66+j*.46,y=8.96+k*.51;
      b.face('plain',a,a+.4,y,y+.45,-.07,0x535958);
    }
  }
  for(const a of [1,w-4])b.face('plain',a,a+3,5.12,7.42,-.08,0x656263);
  for(const [a,e,key] of [[0,4.2,'blockWest'],[4.25,8.71,'ceramicWest'],[8.76,w,'kitchenWest']]){
    streetSheet.sign(b,key,a,e,3.13,5.06,.47,key==="kitchenWest"?0xa03d36:0x4c3732,far);
    b.at(q.M);
    b.face('plain',a,e,.1,3.15,-.05,0x34383b);
    for(let x=a+.15;x<e-.2;x+=1.35){
      b.box('metal',x,x+.07,0,3.14,-.16,0,0xaaa9a0);
      b.face('glass',x+.07,Math.min(x+1.35,e),.12,3.1,-.09,0x99aaaf);
    }
    b.box('stone',a,a+.32,0,3.16,-.38,0,0x9c8071);
  }
};

// West of Lava Ceramics. The blank fascia above the three bays is intentional.
northWalls[699]=(b,L,q,far)=>{
  wall(b,L,q.len,[],0xf3f1ed,far);
  if(q.e.n[1]<.94)return;
  for(let i=0;i<3;i++){
    const a=i*q.len/3+.27,e=(i+1)*q.len/3-.27;
    b.face('plain',a,e,.22,4.31,-.055,0x202326);
    for(let j=0;j<6;j++){
      const x=a+.09+j*(e-a-.14)/6,r=x+(e-a-.14)/6-.055;
      b.face('plain',x,r,.32,2.8,-.08,j===2||j===3?0x485456:0x657171);
      b.face('glass',x,r,.32,2.8,-.1,0x97a7ac);
      for(let k=0;k<3;k++)b.face('plain',x,r,2.88+k*.45,3.27+k*.45,-.08,0x424749);
    }
    if(!far)for(const d of [-.11,.11]){
      const x=(a+e)/2+d;
      b.box('metal',x,x+.026,1,1.92,-.18,-.11,0xbdb9ac);
    }
  }
  b.box('stone',0,q.len,0,.19,-.69,0,0xafa99f);
};

northWalls[622]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xe5d3b2,far);
  if(q.e.n[1]<.95||w<12)return;
  const face=(x,y,r,h,d,c)=>b.face('plain',x-r,x+r,y,y+h,-d,c);
  for(const [x,y] of [[.08,7.2],[.5,10.48],[.92,7.2]]){
    const r=x===.5?1.91:1.27;
    b.box('wall',x*w-r,x*w+r,y,y+6.5,-.22,0,0x88634c);
    face(x*w,y,r+.08,.17,.26,0x664531);
  }
  for(let i=0;i<4;i++){
    const y=5.17+i*3.24;
    for(const f of [.08,.22,.43,.57,.78,.92]){
      const x=f*w;
      face(x,y,.72,1.56,.25,0x674f40);
      face(x,y+.09,.63,1.38,.27,0x485057);
      if(!far)for(let j=1;j<5;j++){
        face(x-.63+j*.252,y+.09,.018,1.38,.29,0xece5d9);
        face(x,y+.09+j*.276,.63,.032,.29,0xece5d9);
      }
    }
    for(const x of [.32*w,.68*w]){
      face(x,y-.47,.55,2.13,.09,0x332d29);
      for(let j=0;j<10;j++)face(x,y+1.65+j*.038,.55*Math.sqrt(1-(j/10)**2),.043,.09,0x332d29);
    }
  }
  for(const [a,e,key,col] of [[0,.16,'barber622',0x262322],[.16,.33,'mirror622',0x453730],[.33,.66,'windows622',0xeee8df],[.66,.84,null,0xe9e7dd],[.84,1,'marble622',0x6d3926]]){
    const l=w*a,r=w*e;
    if(key){streetSheet.sign(b,key,l,r,3.2,4.59,.44,col,far);b.at(q.M);}
    else b.box('metal',l,r,3.2,4.59,-.44,0,col);
    face((l+r)/2,.13,(r-l)/2-.1,3.07,.08,0x343739);
    for(let x=l+.19;x<r-.24;x+=.97){
      const end=Math.min(x+.92,r-.12);
      b.face('glass',x,end,.16,3.1,-.15,0xa5b5be);
      b.box('metal',x,x+.045,.12,3.16,-.2,0,0xbab7af);
    }
    if(!far){
      const x=l+.25;
      b.box('metal',x,x+.86,4.7,5.28,-.48,0,0xc7c3b7);
      face(x+.33,4.78,.22,.41,.49,0x434442);
    }
  }
};

northWalls[800]=(b,L,q,far)=>{
  const w=q.len;
  wall(b,L,w,[],0xefece1,far);
  if(q.e.n[1]<-.95||q.e.n[0]<-.95){
    for(const m of w>6?[1.85,w-1.85]:[1.05]){
      for(let i=-1;i<=1;i++)b.face('plain',m+i*.37,m+i*.37+.105,1.66,2.61,-.045,0x46433b);
    }
    if(w>6){
      b.face('plain',w-.93,w-.63,1.53,1.7,-.05,0x444e70);
      for(let i=0;i<32;i++)b.face('plain',i*w/32,(i+1)*w/32,0,.12+.18*Math.sin(i*.19)**2,-.05,0xbfb7a3);
    }else b.box('metal',2.35,3.86,.25,2.55,-.09,0,0x373634);
  }
};

northWalls[801]=(b,L,q,far)=>{
  const w=q.len,c=0xf2efe9,m=w*.43;
  wall(b,L,w,[],c,far);
  b.box('render',-.05,w+.05,L.h-.21,L.h,-.23,0,0xc8c3b9);
  if(q.e.n[1]<.95)return;
  b.box('render',m-1.28,m+1.28,L.h-.9,L.h+2.89,-.22,2.4,c);
  b.box('stone',m-1.43,m+1.43,L.h+2.87,L.h+3.04,-.35,2.5,0xc7c3b9);
  for(const [x,y,r,h] of [[m,6.95,.51,2.83],[m,3.64,.55,1.89],[w*.7,4.28,.92,1.83]]){
    b.box('render',x-r-.13,x+r+.13,y-.11,y+h+.11,-.32,0,0xd3cdc2);
    b.face('plain',x-r,x+r,y,y+h,-.34,0x667e75);
    for(const u of [-.35,.35])b.face('plain',x+r*u,x+r*u+.045,y,y+h,-.36,c);
    b.face('plain',x-r,x+r,y+h*.64,y+h*.64+.05,-.36,c);
  }
  b.box('metal',m-2.8,m-2.73,.1,6.9,-.14,0,0x89847a);
  b.box('metal',m-2.42,m-1.83,5.64,6.1,-.14,0,0x434440);
};

// Villa and rooftop equipment on the outside of the residential bend.
northWalls[3041]=(b,L,q,far)=>{
  wall(b,L,q.len,[],0xe9d9bc,far);
  if(q.e.n[1]<.95)return;
  for(const x of [2.1,3.5,8.3,9.7])b.face('plain',x,x+.85,2.38,2.78,-.06,0x4e584c);
  b.box('stone',0,q.len,4.33,4.52,-.18,0,0xc9ae85);
  for(const x of [5.84,6.37])b.box('metal',x,x+.04,1.7,4.99,-.24,-.15,0x776b59);
  for(let y=1.93;y<5;y+=.28)b.box('metal',5.84,6.41,y,y+.027,-.24,-.2,0x776b59);
};
northWalls[2212]=[(b,L,q,far)=>{
  wall(b,L,q.len,[],0xd8c49a,far);
  for(const x of [1.1,4.96])for(const y of [1.18,4.52]){
    b.face('plain',x,x+1.26,y,y+1.25,-.08,0x62655c);
    for(let i=1;i<5;i++)b.face('plain',x+i*.25,x+i*.25+.035,y,y+1.26,-.1,0xdad6c7);
  }
  for(const x of [1.12,5.7]){
    b.box('metal',x,x+.073,L.h,L.h+3.85,2,2.08,0x595952);
    for(let j=0;j<2;j++)b.box('metal',x-.12+j*.31,x+.03+j*.31,L.h+2.22,L.h+3.58,1.85,2,0xaaa79d);
  }
},e=>e.n[1]>.95&&e.len>7];

// Paired pergolas beside the fenced play area. The long face turns with the road.
northWalls[2268]=[(b,L,q,far)=>{
  const w=q.len,m=w/2,stone=w>12,white=0xf3eee2,timber=0x64402b;
  wall(b,L,w,[],stone?0xb39a7d:white,far);
  if(stone&&!far){
    const tones=[0xbfa78b,0x98846f,0xaf9981,0xc3af97,0xad9276];
    for(let i=0;i<25;i++){
      const y=i*.32;
      for(let j=0;j<26;j++){
        const a=j*.65-(i%2)*.32;
        if(a<0||a+.63>w)continue;
        b.face('plain',a,a+.63,y,y+.304,-.026,tones[(j*j+3*i+j*i)%5]);
      }
    }
  }
  for(const x of [w*.16,m,w*.84]){
    const r=w*.095;
    for(const y of [1.05,4.76]){
      b.box('render',x-r-.15,x+r+.15,y-.14,y+1.99,-.14,0,stone?0xb6a38b:0xd1c9bc);
      b.face('plain',x-r,x+r,y,y+1.88,-.16,0x52605c);
      for(let i=1;i<4;i++){
        const u=x-r+i*r*.5;
        b.face('plain',u,u+.045,y,y+1.88,-.18,white);
        b.face('plain',x-r,x+r,y+i*.46,y+i*.46+.04,-.19,white);
      }
    }
  }
  const r=w*.185;
  b.box('stone',m-r,m+r,3.74,3.94,-1.54,0,white);
  for(const x of [m-r,m+r-.15])b.box('wood',x,x+.15,3.94,7.2,-1.34,-1.19,timber);
  b.box('wood',m-r-.15,m+r+.15,6.94,7.12,-1.42,-1.21,timber);
  for(let x=m-r;x<m+r;x+=.45)b.box('wood',x,x+.1,7.1,7.24,-1.68,0,timber);
  for(let x=m-r;x<m+r;x+=.16)b.box('metal',x,x+.026,3.94,4.9,-1.47,-1.42,0x383737);
  b.box('metal',m-r,m+r,4.88,4.95,-1.5,-1.4,0x383737);
  b.box('render',m-w*.29,m+w*.29,8,8.58,-.21,0,white);
},e=>e.n[1]<-.75&&e.len>8];

// July 2024, next four frontages on the diagonal leg.
for(const id of [2365,2228,2389,2248])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,stone=id===2389,pink=id===2228&&w>15,white=0xf1eee4;
  const paint=stone?0xc7b9a6:pink?0xe1b99a:id===2228?0xead8bc:white;
  wall(b,L,w,[],paint,far);
  const block=(x,r,y,t,d,c)=>b.box('render',x-r,x+r,y,t,-d,0,c);
  const window=(x,r,y,h,arch=false)=>{
    block(x,r+.13,y-.1,y+h+.12,.37,white);
    b.face('plain',x-r,x+r,y,y+h,-.4,0x49535a);
    if(arch)for(let j=-10;j<=10;j++){
      const a=x+j*r/10;
      b.face('plain',a-.051*r,a+.051*r,y+h-.02,y+h+.03+.56*Math.sqrt(1-(j/10)**2),-.42,0x49535a);
    }
    for(const u of [-.34,.34])block(x+r*u,.027,y,y+h,.44,white);
    block(x,r,y+h*.68,y+h*.68+.046,.45,white);
  };
  block(w/2,w/2+.06,7.93,8.16,.29,pink?0xc19479:white);
  if(stone){
    if(!far)for(let i=0;i<30;i++)for(let j=0;j<16;j++){
      const a=(j+(.5*(i%2)))*w/16;
      if(a>w-.4)continue;
      b.face('plain',a,Math.min(w,a+w/16-.015),i*.26,i*.26+.245,-.05,[0xd8cdbc,0xb5aa9c,0xc7bfb1][(j*i+j+i)%3]);
    }
    for(const x of [w*.17,w*.5,w*.83]){
      block(x,1.28,3.88,7.31,.12,0x685f53);
      block(x,1.18,4.01,7.19,.16,0xddd5c8);
      for(const y of [1.1,4.56])window(x,.85,y,1.73,true);
      for(let u=x-1;u<x+1;u+=.16)block(u,.022,4.1,4.91,.55,0x302c27);
      block(x,1.06,4.91,4.97,.58,0x302c27);
    }
  }else if(pink){
    block(w/2,2.3,0,7.03,.25,0xd5a987);
    for(const y of [1,4.62]){
      for(const x of [w*.18,w*.82])window(x,.8,y,1.47);
      window(w*.5,1.32,y,1.98);
      block(w/2,2.34,y+2.02,y+2.24,.73,0xb47460);
    }
  }else if(id===2365){
    block(w*.51,w*.118,0,7.75,.25,0x8f6449);
    block(w*.94,.26,0,8.59,.33,0x965733);
    for(const y of [1.08,4.44])for(const x of [w*.22,w*.77])window(x,1.68,y,1.96);
    for(let x=w*.61;x<w*.94;x+=.33)block(x,.056,6.99,7.13,1.26,0x664637);
    block(w*.76,w*.18,6.9,7.05,1.2,0x694734);
    block(w/2,w*.44,3.73,3.91,.84,white);
  }else{
    const m=w/2;
    block(m,1.55,0,8.18,.31,id===2228?0xbc9a75:0xe6dfd1);
    if(id===2248&&w<17){
      block(w*.75,w*.21,0,10.97,.32,white);
      block(w*.75,w*.23,10.96,11.18,.53,0xe2dcca);
      block(w*.67,.68,4.3,5.8,.37,0x504b40);
      window(w*.22,1.04,4.22,1.7,true);
    }else{
      for(const y of [1,4.44])for(const x of [w*.19,w*.81])window(x,1.06,y,1.71,id===2248);
      window(m,.62,4.38,1.98,true);
    }
  }
},e=>e.len>8&&e.n.every(v=>id===2389?v>.5:v<-.5)];

// West side, stone cottage, shuttered villa and paired rose balconies.
for(const id of [2223,6991,2273])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,m=w/2,cream=0xf5e8d1,glass=0x35434a;
  wall(b,L,w,[],id===2273?0xe2a08d:id===2223?0xc9bda7:cream,far);
  function trim(x,r,y,t,d,col,mat='stone'){
    b.box(mat,x-r,x+r,y,t,-d,0,col);
  }
  function opening(x,r,y,t,arch=false){
    trim(x,r+.12,y-.12,t+.12,.22,cream);
    trim(x,r,y,t,.25,glass,'plain');
    if(arch)for(let i=-12;i<=12;i++){
      const a=x+i*r/12,h=t+.72*Math.sqrt(1-(i/12)**2);
      b.face('plain',a-r/23,a+r/23,t-.01,h+.02,-.26,glass);
      b.face('stone',a-r/23,a+r/23,h+.02,h+.17,-.27,cream);
    }
    if(!far&&y>0){
      for(let i=-1;i<=1;i++)trim(x+i*r/2,.028,y,t,.29,cream,'metal');
      trim(x,r,y+.55,y+.6,.3,cream,'metal');
    }
  }
  if(id===2223){
    trim(m,1.55,4.4,5.45,.17,cream);
    opening(m,.88,0,2.7,true);
    for(const x of [m-2.86,m+2.86])opening(x,.9,1,2.65,true);
    return;
  }
  if(id===6991){
    for(const x of [.52,w-.52])trim(x,.53,0,8.35,.58,x<m?0xa69380:0x874939);
    for(const x of [w*.26,w*.74]){
      trim(x,2.97,4,7.94,.15,0xba977a);
      opening(x,2.52,4.54,7.18);
      trim(x,2.95,4,4.22,.57,cream);
      trim(x,2.95,7.74,8,.57,cream);
      trim(x,2.57,5.08,5.14,.42,glass,'metal');
      trim(x,2.39,0,3.25,.21,0xdacdb6,'metal');
      if(!far)for(let i=1;i<22;i++)trim(x,2.38,i*.145,i*.145+.016,.23,0xb9ab96,'metal');
    }
    return;
  }
  for(const x of [m/2,m*1.5]){
    trim(x,2.12,8,8.62,.24,0xd48c78);
    trim(x,2.22,8.6,8.74,.32,0x844a42);
    for(const a of [x-3.48,x+3.48]){
      for(const y of [1,4.7])opening(a,.89,y,y+1.95);
      if(!far)for(let j=0;j<13;j++)trim(a,1.24,4.31+j*.21,4.39+j*.21,.1,0xb57969);
    }
    opening(x,1,0,2.73,true);
    opening(x,1.89,4.25,6.48,true);
    for(const a of [x-2.1,x+2.1])trim(a,.19,4,7.92,1.16,cream);
    for(const y of [4,7.76])trim(x,2.47,y,y+.25,1.26,cream);
    for(let i=-9;i<=9;i++)b.box('metal',x+i*.2-.026,x+i*.2+.026,4.24,5.17,-1.16,-1.1,glass);
    b.box('metal',x-2,x+2,5.14,5.22,-1.2,-1.07,glass);
  }
},e=>e.n.every(v=>v>.5)&&e.len>8];

// Garden court. The tan house is one storey with a raised stair enclosure.
for(const id of [2355,2347,2402])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,tan=id===2355,stone=id===2402;
  const paint=tan?0xcab393:stone?0xb69066:0xeeeade;
  const edge=tan?0x704f39:stone?0x947452:0xd2cabc;
  wall(b,L,w,[],paint,far);
  const h=tan?4.7:8.1;
  b.box('stone',-.12,w+.12,h-.28,h+.05,-.32,0,edge);
  if(!tan)b.box('stone',0,w,3.9,4.1,-.16,0,edge);
  if(stone){
    b.box('stone',0,w*.47,8,10.86,-.05,4,paint);
    b.box('plain',.72,w*.42,8.46,10.13,-.09,0,0x282728);
    b.box('stone',-.12,w*.48,10.75,11,-.26,4,edge);
    if(!far)for(let j=1;j<25;j++)b.face('stone',0,w,j*.31,j*.31+.012,-.024,edge);
  }
  for(const x of [w*.16,w*.5,w*.84])for(const y of tan?[1.4]:[1.1,4.82]){
    const r=tan?.55:stone&&x===w*.5?1.72:w*.084;
    const t=y+(tan?1.32:2.05);
    b.box('stone',x-r-.1,x+r+.1,y-.1,t+.1,-.15,0,edge);
    b.box('plain',x-r,x+r,y,t,-.19,0,stone?0x262425:0x59544a);
    for(const a of stone?[x]:[x-r/2,x,x+r/2])
      b.box('metal',a-.03,a+.03,y,t,-.22,-.19,stone?0x18181a:0xe0dbcc);
    if(tan)for(let i=-9;i<=9;i++){
      const u=i/9;
      b.face('plain',x+r*u-.033,x+r*u+.033,t,t+.02+.49*Math.sqrt(1-u*u),-.2,0x554537);
    }
  }
},e=>e.n.every(v=>v>.48)&&e.len>8];

// Twin square balconies and adjoining stone-trimmed residence.
for(const id of [2298,2220])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,pair=id===2298,cream=0xefe6d4,trim=pair?0xd4d0c8:0xc6b296;
  wall(b,L,w,[],pair?cream:0xe1c9a4,far);
  b.box('stone',0,w,7.96,8.18,-.22,0,trim);
  for(const x of pair?[w*.21,w*.79]:[w*.18,w*.5,w*.82]){
    const r=pair?2.08:2.4;
    for(const y of [1,4.73]){
      b.box('stone',x-1.26,x+1.26,y-.13,y+2.09,-.13,0,trim);
      b.box('plain',x-1.1,x+1.1,y,y+1.98,-.17,0,0x53616a);
      for(const a of [-.55,0,.55])b.box('metal',x+a-.03,x+a+.03,y,y+2,-.2,0,cream);
    }
    if(!pair)for(let i=0;i<19;i++)for(const s of [-1,1])
      b.box('stone',x+s*1.65-.38,x+s*1.65+.38,4+i*.2,4.19+i*.2,-.23,0,[0xaf9275,0xbfa98e,0xd2bfa6][(i+s+1)%3]);
    if(!pair&&x!==w*.18)continue;
    if(pair){
      b.box('wall',x-r+.59,x+r-.59,4.5,7.51,-.14,0,0xb9a787);
      b.box('plain',x-.85,x+.85,4.54,6.66,-.25,-.14,0x656663);
      b.box('metal',x-.035,x+.035,4.54,6.66,-.28,-.25,cream);
      const side=x<w/2?1:-1;
      for(let i=0;i<11;i++){
        const u=x+side*(r-.32);
        b.box('metal',u-.15,u+.15,4.94+i*.19,5.01+i*.19,-1.53,-1.5,0x766956);
      }
    }
    for(const y of [3.95,7.5])b.box('wall',x-r,x+r,y,y+.57,-1.52,0,trim);
    for(const u of [x-r,x+r-.61])b.box('wall',u,u+.61,4,7.7,-1.5,0,trim);
    b.box('metal',x-r,x+r,5.38,5.46,-1.47,-1.4,0x373433);
    if(!far)for(let u=x-r+.63;u<x+r-.6;u+=.16)b.box('metal',u,u+.026,4.5,5.4,-1.45,-1.41,0x353439);
  }
},e=>e.n.every(v=>v>.5)&&e.len>12];

// Gravel court at 1.46–1.50 km. The two wings have different elevations.
for(const id of [3701,2224])northWalls[id]=[(b,L,q,far)=>{
  const w=q.len,m=w/2,low=id===2224&&w<15,white=id===3701;
  const c=white?0xf4f0e9:low?0xd8bd8b:0xf3e4cf;
  wall(b,L,w,[],c,far);
  const trim=white?0xb8b3aa:0xd4c0a5;
  b.box('stone',-.08,w+.08,7.95,8.18,-.22,0,trim);
  if(white)for(const x of [.62,.98,w-.98,w-.62])b.box('metal',x-.05,x+.05,.1,8,-.18,0,0x423e37);
  if(low)b.box('wall',m-1.66,m+1.66,0,8.76,-.85,0,c);
  if(!white&&!low){
    b.box('wall',w*.12,w*.87,8,9.48,-.07,3,c);
    b.box('stone',w*.11,w*.88,9.42,9.61,-.26,3,trim);
    b.box('stone',0,w,7.18,7.3,-.2,0,trim);
  }
  for(const x of white?[w*.28,w*.72]:[m,w*.18,w*.82]){
    for(const y of [1.05,4.58]){
      if(low&&x===m&&y<2)continue;
      const t=y+1.72,r=low?.65:.91,d=low&&x===m?1:.25;
      const bottom=low&&x===m?2.64:y;
      b.box('stone',x-r-.1,x+r+.1,bottom-.12,t+.13,-d+.05,0,trim);
      b.box('plain',x-r,x+r,bottom,t,-d,0,0x545456);
      for(let u=-1;u<=1;u++)b.box('metal',x+u*r/2-.03,x+u*r/2+.03,bottom,t,-d-.04,-d,c);
      for(let v=bottom+.46;v<t;v+=.46)b.box('metal',x-r,x+r,v,v+.04,-d-.05,-d,c);
      if(!low&&!white&&x===m&&y>4){
        b.box('stone',x-1.1,x+1.1,4.25,4.43,-.6,0,trim);
        b.box('metal',x-1,x+1,5.14,5.2,-.56,-.5,0x393637);
        for(let i=-7;i<=7;i++)b.box('metal',x+i*.14-.02,x+i*.14+.02,4.43,5.18,-.56,-.5,0x393637);
      }
    }
  }
},e=>e.n.every(v=>v>.5)&&e.len>9];

// White villa and sand-coloured house on either side of the vacant lot.
for(const id of [2330,2280])northWalls[id]=[(b,L,q,far)=>{
  const white=id===2330,w=q.len,m=w/2,c=white?0xf7f1e8:0xe1d0b6;
  wall(b,L,w,[],c,far);
  b.box('stone',-.11,w+.11,4.49,4.74,-.23,0,white?0xe1dacf:0xc2ac90);
  b.box('wall',m-1.52,m+1.52,4.65,5.66,.05,3,c);
  b.box('stone',m-1.62,m+1.62,5.62,5.77,-.03,3.1,0xd2bfaa);
  if(!white)b.cyl('metal',m,5.76,1.45,.64,.63,.69,16,0xb69968);
  for(const x of [w*.2,w*.8]){
    const porch=!white&&x<m,r=porch?1.94:w*.115;
    b.box('stone',x-r-.12,x+r+.12,.94,2.94,-.14,0,0xd9cbbc);
    b.box('plain',x-r,x+r,porch?.1:1.08,2.81,-.19,0,porch?0x493a30:0x53616a);
    if(!porch){
      for(let i=-2;i<=2;i++)b.box('metal',x+r*i/3-.035,x+r*i/3+.035,1.08,2.82,-.24,-.19,c);
      for(const y of [1.58,2.14])b.box('metal',x-r,x+r,y,y+.055,-.25,-.19,c);
    }
  }
  b.box('plain',m-1.04,m+1.04,0,2.66,-.28,0,0x392c25);
  for(let i=-14;i<=14;i++){
    const x=m+i*.074,h=2.68+.69*Math.sqrt(1-(i/14)**2);
    b.face('plain',x-.039,x+.039,2.65,h,-.29,0x392c25);
    b.face('stone',x-.039,x+.039,h,h+.13,-.3,0xd6c8b5);
  }
  for(const x of [.24,w-.24])b.box('wall',x-.16,x+.16,0,4.81,-.25,0,c);
},e=>e.n.every(v=>v>.5)&&e.len>9];

// July 2024 opposite Brilliant Homes. Two sections of the same open concrete frame.
for(const id of [3256,3673])northWalls[id]=(b,L,q,far)=>{
  const w=q.len,n=Math.round(w/4.4),road=q.e.n[1]<-.95;
  b.face('plain',0,w,0,L.h,0,0x443b33);
  for(const y of [0,3.93,7.97])b.box('render',0,w,y,y+.49,-.48,0,0xb6ab97);
  for(let i=0;i<=n;i++){
    const x=.17+(w-.34)*i/n;
    b.box('render',x-.17,x+.17,0,8.43,-.5,0,0xb6ab97);
    if(i===n)continue;
    if(!far)for(const u of [.74,1.63,2.68]){
      b.box('wood',x+u,x+u+.063,.42,7.98,-.19,0,0x946d4c);
    }
    if(i%2===0){
      b.box('stone',x,x+w/n,8.45,9.08,-.39,0,0x908b7f);
      if(!far)for(let k=0;k<3;k++)b.box('metal',x+k*.11,x+k*.11+.025,8.43,9.55,-.31,-.28,0x684a34);
    }
    if(i===1)for(let j=0;j<5;j++)
      b.box('stone',x+.42,x+2.32,4.42+j*.22,4.62+j*.22,-.36,0,0x958e81);
  }
  if(!road)return;
  const count=Math.ceil(w/1.14);
  for(let j=0;j<count;j++){
    const x=j*w/count,end=(j+1)*w/count,h=2.29+.055*Math.sin(j*5);
    b.box('metal',x,end-.019,0,h,-1.64,-1.56,j%3?0xe0dace:0xc8c3b9);
    if(!far)for(let u=x+.12;u<end;u+=.2)b.box('metal',u,u+.022,0,h,-1.66,-1.64,0xb3ac9c);
    if(j%3===0)b.box('wood',x,x+.07,0,2.4,-1.73,-1.64,0x79583d);
  }
  if(id===3673){
    b.box('board',3,9,.48,2.52,-1.8,-1.69,0xe6c677);
    // Schematic elevation on the project board. Small print is unreadable.
    b.face('plain',3.24,5.54,.75,2.23,-1.81,0xabc0c9);
    b.face('plain',3.38,5.39,.75,1.89,-1.82,0xe6ded0);
    for(const y of [.83,1.39])for(let j=0;j<4;j++)
      b.face('plain',3.49+j*.47,3.79+j*.47,y,y+.37,-1.83,0x596369);
  }
};
