// Al Ma'bela field notes. Key = location in the January 2027 survey.
// Month identifies the panorama, not the date a business opened or closed.
// Each sign lists the visible lettering in screen order, left to right.
// The shop bay divisions, materials, translated descriptions and heights are estimates.
const jun='2024-06',jul='2024-07',aug='2022-08';
const row=(date,height,style,signs,note='')=>({date,height,style,signs,note});
const hidden=(date,note)=>({date,note,signs:[]});
const missing=()=>hidden(null,'No Street View panorama at this approach');
export const field={
  41:row(jun,6.5,'honda',[
    ['HONDA','','c9cbcb','ab242b'],
    ['SERVICE & PARTS','خدمة وقطع الغيار','edeae1','202029']
  ],'Service depot, return fascia, freestanding pylon and white canopy. Kapsen across the side drive.'),
  306:row(jun,8.4,'toyota',[
    ['TOYOTA','سعود بهوان للسيارات','d9d8d3','a72c32'],
    ['Service','الخدمة','d9d8d3','343434']
  ],'Silver panels and red flags. Service bay on the recessed right wing.'),
  197:hidden(jul,'Blue glazing across the street. Pin falls behind another building'),
  516:row(jul,4.6,'shutter',[['DEXOL','ديكسول','183c80','eeeeef','AUTOMATIC TRANSMISSION SPECIALISTS']]),
  205:hidden(jul,'Corrugated fence and upper vents on this side'),
  304:hidden(jul,'Service doors and utility vents'),
  71:hidden(jul,'Upholstery row visible beyond the mapped footprint'),
  50:row(jul,4.9,'shutter',[
    ['ABRAJ','أبراج','51443a','c37b61'],['HOUSEHOLD ITEMS','بيع الأدوات المنزلية','392e28','f9ce80'],
    ['AL ZAEEM','الزعيم','594935','efb960','SALE OF SPARE PARTS'],['BARKA','بركاء','242325','ffc447']]),
  67:row(jul,7.9,'redglass',[['NOOR ASADI GLASS & ALUMINIUM','نور أسادي للزجاج والألمنيوم','a84d42','e5a392']]),
  49:row(jul,5.5,'shutter',[['YAHYA','يحيى','a12426','ffcc6e','GENESIS     HYUNDAI     KIA']]),
  302:hidden(jul,'Blank silver panels and service door'),
  448:row(jul,15.8,'blue',[
    ['CAR CARE','','f5f4ed','1d378d'],['SALE OF SPARE PARTS','','222223','fbebbd'],
    ['SELLING USED SPARE PARTS','بيع قطع الغيار المستعملة','302823','ffae45','FOR VEHICLES']]),
  75:row(jul,5.1,'shutter',[
    ['AUTO ELECTRICIAN','إصلاح كهرباء السيارات','1b3475','f2f1ea'],['COMPUTER DIAGNOSTICS','فحص السيارات بالكمبيوتر','20242a','f9c053'],
    ['GROCERIES','محلات البقالة','201e20','ffcf45']]),
  216:row(aug,13.6,'danube',[['DANUBE HOME','','f4f0e6','932227']]),
  450:hidden(aug,'Open truck yard and boundary wall in the foreground'),
  73:row(jul,8.6,'arcade',[['CARPENTRY WORKSHOP','ورشة نجارة','efebe0','267146'],['STEEL WORKSHOP','ورشة حدادة','f6eddf','384887']]),
  217:hidden(jul,'Panorama faces a blank compound wall'),
  145:row(jul,11.9,'garage',[['COFFEE SHOP','مقهى','58362c','fff5d6'],['EQUIPMENT REPAIR','إصلاح المعدات','213c77','f1ebda'],['GROCERIES','مواد غذائية','25282b','fbc34b','SALE OF FRESH VEGETABLES']]),
  23:hidden(jul,'Oblique view along a parking aisle'),
  193:row(jul,11.2,'cafe',[['حلويات','', '373539','f4ece1'],['3BRO','','eceae7','892f26','RESTAURANT & GRILLS']]),
  390:hidden('2018-08','Indoor image'),
  375:row(jul,6.9,'motor',[
    ['SERVICE','الخدمات','202225','f4f4ef'],['GENUINE PARTS','قطع غيار أصلية','202225','f4f4ef'],
    ['MITSUBISHI MOTORS','','202125','ffffff'],['FUSO','','f4f3ed','c4302b']]),
  376:hidden(jul,'Parts counter included on the Mitsubishi fascia'),
  121:row(jul,12.1,'garage',[['AUTO ELECTRICAL REPAIR','إصلاح وصيانة السيارات','212425','ffca52']]),
  151:row(jul,10,'bank',[['Bank Nizwa','بنك نزوى','492c55','ffffff'],['TOYS','ألعاب الأطفال','868226','ffffff']]),
  176:hidden(jul,'Side entrance and air conditioners. Toys on the other wall'),
  372:hidden('2024-12','Indoor electrical display'),
  245:hidden(jun,'Open roofed parking. No market fascia visible'),
  250:hidden(jun,'Wall and speed hump sign'),
  562:row(jun,8.4,'gold',[['Golden Ice','جولدن آيس','e9e8df','214989']]),
  85:hidden(jun,'Walled residential frontage'),
  8:row(jun,8.4,'market',[['Al Marwa Hypermarket','المروة هايبر ماركت','efebdf','ae3f2d']]),
  204:hidden('2017-05','Indoor café'),
  480:row(jun,5.1,'cafe',[['RFC','','953733','ffffff']]),
  291:hidden(jul,'Side wall of the filling station'),
  267:row(jun,12.8,'safa',[['AL SAFA','الصفا','ededdf','b34138','HYPERMARKET']]),
  524:missing(),
  177:hidden(jul,'Upper apartments and unfinished shell in front'),
  83:row(jun,11.8,'store',[['BARBER SHOP','صالون حلاقة','222127','ffc84c'],['COLD STORE','برادات','424450','ffcf57','GIFTS & TOYS']]),
  82:hidden(jun,'Cold Store and barber share the row'),
  211:row(jun,4.8,'salon',[['The Final Cut','','202021','f9f6ed'],['AC SERVICES','بيع مكيفات الهواء وتركيبها','b44b27','ffffff'],['TRAVEL & TOURISM','السفر والسياحة','f5f1ed','9f322a']]),
  462:row(jun,9.2,'cafe',[['النجم التركي','','363437','ffffff'],["Domino’s",'دومينوز','535357','ffffff']]),
  428:hidden(jun,'Different row across the junction'),
  43:row(jun,11.2,'cafe',[['COFFEE','قهوة','443126','fff3e8'],['SALE OF DRINKING WATER','بيع مياه الشرب','162f7a','ffffff'],['SALE OF FRESH CHICKEN','بيع الدواجن الطازجة','ece9dd','c45421'],['BAKERY','مخبز','603826','ffcf66']]),
  426:row(jun,15.6,'mall',[['Livo','','edeae4','de6428'],['Olympia','أولمبيا','303033','ffffff'],['SWEETS PALACE & BAKERY','قصر الحلويات','803d31','fff3cc']]),
  3:hidden(jun,'See Olympia row. Chick Hut not visible'),
  2:row(jun,15.6,'cafe',[['SADAF','مطعم الصدف','faf6ec','973d3a','INTERNATIONAL RESTAURANT']]),
  1:row(jun,15.6,'cafe',[['New World','العالم الجديد','201d1f','e15d48','TURKISH FOODS RESTAURANT COFFEE SHOP']]),
  74:missing(),
  437:hidden('2017-05','Junction and ATM. No clear fascia'),
  54:row(jun,5.6,'shop',[['LADIES TAILORING & ABAYAT','خياطة نسائية وعبايات','efe8de','173984'],['FRESH','','922928','f5efba']]),
  556:hidden(jun,'White villas with black and brass gates'),
  202:hidden(null,'Indoor image'),
  433:hidden(jun,'Single-storey house with green trim'),
  392:hidden(jun,'Tiled compound wall and arches'),
  213:hidden(jun,'Fruit shop visible beside the café'),
  214:row(jun,4.45,'stripe',[['NYAMA CHOMA','','25262a','efc656'],['SELLING VEGETABLES FRUITS & DATES','خضروات وفواكه وتمور','242327','ffd164'],['LAUNDRY','مغسلة','ece9dc','982a27']]),
  212:hidden(jun,'Rear wall. Food Stuff faces the mosque entrance'),
  183:hidden(jul,'Stone-clad campus. No street shop at this entrance'),
  189:hidden(jul,'Campus wall and speed hump'),
  113:missing(),
  195:hidden(jul,'Long band windows and perimeter wall'),
  395:missing(),
  364:hidden('2023-07','View down the street. Sign unreadable'),
  174:hidden(null,'Close-up at the door'),
  107:hidden(null,'Indoor view'),
  262:row(jun,8.8,'gift',[['Basmah Gift & Accessories','بسمة للهدايا والإكسسوارات','f5f3ee','173b77','WHOLESALE OF GIFTS & ACCESSORIES']]),
  157:missing(),
  552:hidden(jun,'Parking aisle with tall apartment buildings'),
  203:hidden(jul,'Dark drive-through wall with a red surround'),
  466:hidden(jun,'Residential side wall'),
  467:hidden(jun,'Palm and villa gate'),
  81:row(jun,8.5,'shop',[['HAYA SHOPPING','الحياة للتسوق','355736','f7ce57']]),
  318:hidden(jun,'Fuel pumps. The shop is across the forecourt'),
  319:hidden(jun,'Same panorama as Shell Select'),
  550:hidden(jun,'Dark panes in pale cladding without a fascia'),
  554:hidden(jun,'Across the junction. No readable café sign'),
  553:row(jun,8.2,'cafe',[['ALSEDRAH REEF','ريف السدرة','1c2522','8dbc54'],['COFFEE','مقهى','322621','e8c588'],['RESTAURANT','مطعم','444144','ed5a42','OMANI FOOD']]),
  547:row(jun,4.6,'stripe',[['مشاوي شاورما بيتزا','','222327','fdda59','فطائر عصائر'],['KINGS BARBER','الملوك للحلاقة','171717','adcf52'],['KARAK TEA','شاي كرك','edeae1','bd4325']])
};

// Visible wall runs. start and end are metres along the outside edge.
// Listings point towards an observed row, sometimes under a different trading name.
// Keep separate units on a shared wall within their own measured span.
const run=(height,start,end,style,signs,note='',date=jul)=>({
  ...row(date,height,style,signs,note),start,end
});
Object.assign(field,{
  80:run(5,1,24,'roller',[
    ['AUTO ELECTRICIAN','كهربائي سيارات','343332','ffffef'],
    ['USED SPARE PARTS','قطع غيار مستعملة','f0ece3','88382e'],
    ['MAXIMUM SPEED','السرعة القصوى','272730','f6dc70','AUTO ELECTRICIAN & AC REPAIR'],
    ['AUTO ELECTRICAL REPAIR','','293e87','f9d56d']]),
  44:run(5.6,0,16,'paints',[
    ['BEST WISHES LLC','الأماني الجميلة','f5f2e9','b13931','WHOLESALE OF PAINTS    AUTO PAINTS    VEHICLE PAINTING']]),
  222:run(10.8,0,32.9,'reflective',[],
    'Dark blue curtain wall with stone centre and a recessed grille. Upper lettering not confirmed.'),
  39:run(10.6,0,21.9,'hyper',[
    ['AL FAYHA','الفيحاء','f5f3eb','255837','HYPERMARKET']]),
  165:run(5,2,17.55,'roller',[
    ['AL MANAR','المنار','272626','e4d5a9'],['AUTO GLASS','لزجاج السيارات','222228','e09831']]),
  167:run(4.8,44,58,'openBay',[
    ['AL ASSAF','العساف','f7f6f2','324c90','AUTO REPAIR AND USED SPARE PARTS']]),
  500:run(11.5,0,18.6,'shops',[
    ['CARPENTRY WORKSHOP','ورشة نجارة','eabe68','433c77'],['GROCERY','بقالة','f5f0e6','437344']]),
  456:run(15,8,40,'roller',[
    ['SPARKZONE','سبارك زون','57544e','ece7df'],['SPARKZONE','سبارك زون','57544e','ece7df'],
    ['EASY WAY FIRST','','363436','ecce66','SALE OF WORKSHOP EQUIPMENT']]),
  457:run(11.8,19,44,'shops',[
    ['COFFEE SHOP','مقهى','923625','ffda79'],['GROCERY STORE','بقالة','a64f22','fdda6a'],['TOP COLOURS','','f0e7db','963e36']]),
  415:run(12,35,44,'tyreBay',[['SALE OF TYRE','للإطارات','a53029','f2eee6']]),
  511:run(6,0,19,'openBay',[
    ['ALUMINIUM WORKSHOP','','242529','ebd692'],['AUTOTRONIX','','222227','f3f0ee','GARAGE']]),
  88:run(8.1,24,53,'roller',[
    ['FISCO','','e6e3dc','385389'],['REPAIR & ALIGNMENT','إصلاح الإطارات','1f3972','eee19a'],
    ['KITCHENS','مطابخ','d5d0bb','a23e39']]),
  206:run(7.7,32,41,'openBay',[['AL MAZEN','','ecebe9','3a448a','REPAIR & AUTO ELECTRICIAN CAR AXLE']]),
  207:run(7.7,22,31.8,'openBay',[['AUTO RADIATORS','إصلاح السيارات','a2382b','f4eada','AUTO MECHANIC REPAIR    AUTO EXHAUST REPAIR']]),
  109:run(9.2,21,41,'shops',[
    ['AL MADINA','المدينة','e2d9c9','973e36'],['PALACE KITCHEN','قصر المطبخ','302528','f8c474']]),
  356:run(8.1,27,36.7,'shops',[['BARBER SHOP','محل حلاقة','342c23','fff0b5']]),
  355:run(8.1,10,26.9,'roller',[
    ['STEEL WORKSHOP','ورشة حدادة','b13225','f3dec1'],['BARBER SHOP','محل حلاقة','ede7dc','262945']]),
  119:run(8.3,4,31.6,'openBay',[
    ['PAINTS','دهانات','6b312b','ece1ca'],['INSTALLATION OF GLASS PANELS','تركيب الألواح الزجاجية','30281f','e9cc73'],
    ['CARPENTRY WORKSHOP','ورشة نجارة','383831','f2dc66'],['CARPENTRY WORKSHOP','ورشة نجارة','efefed','944331']]),
  385:run(10,29,46,'shops',[
    ['GRILL','مشاوي','242324','fbefdb'],['SWEET SHAWARMA','شاورما','45302d','ffeddb']]),
  371:run(7.1,4,36,'service',[
    ['JETOUR','','333539','f5f2e9','SERVICE CENTER'],['TYREPLUS','تاير بلس','699c41','ffffff'],['MICHELIN','','253a8a','ffffff']]),
  87:run(5,1,22,'roller',[
    ['STEEL WORKSHOP','ورشة حدادة','c5c3bb','a0392c'],['ALUMINIUM WORKSHOP','ورشة ألمنيوم','262428','f1ebe0','UPVC']]),
  350:run(8.5,30,53,'shops',[
    ['AUTO SPARE PARTS','قطع الغيار','252632','ffdb68'],['RESTAURANT','مطعم','253930','92c274']]),
  192:run(12,6,32,'openBay',[
    ['Unimoni','','343371','ffffff'],['CARS & VEHICLES REPAIRING','إصلاح المركبات','b63935','fff8ef'],['SADAF','صدف','ece4dd','973f37']]),
  57:run(8,32,54,'openBay',[
    ['CAR AXLE & BRAKE REPAIR','إصلاح محاور وفرامل','293e70','ffffff'],['SPARE PARTS','قطع غيار','f3f2eb','38365f']]),
  418:run(14,0.2,7.5,'shops',[["DRY CLEANING", "الغسيل الجاف", "efefee", "333474"]],'',jun),
  419:run(14,7.5,28.5,'shops',[["AL SALAMA PHARMACY", "صيدلية السلامة", "f8f6ed", "27533f"]],'',jun),
  126:run(14,4,14,'shops',[["COLD STORE", "خضروات", "e1e1da", "31803d", "THE GREEN MANGO TRADING"]],'',jun),
  436:run(14,0.2,17.5,'shops',[["BARBER SHOP", "محل حلاقة", "253985", "ffffff"], ["COMPUTER REPAIR", "إصلاح الحواسيب", "262224", "f9b446"], ["COFFEE SHOP", "مقهى", "211c20", "ffd24d"]],'',jun),
  438:run(14,25,45,'shops',[["OMAN CLOUD", "عمان كلاود", "243cae", "ffffff"], ["RENTING CARS", "تأجير السيارات", "25252b", "f9bd42"], ["CHOCOLATE & FLOWER", "شوكولاتة وزهور", "f1eee8", "4e4b4c"], ["BARBER SHOP", "محل حلاقة", "221f22", "ebc542"]],'',jun),
  439:run(14,11,19.8,'shops',[["SHAWARMA", "شاورما", "38383a", "e4a56c"], ["OPTICAL", "نظارات", "e9e7df", "314894"]],'',jun),
  460:run(11.1,5,20.5,'shops',[["THE BLOOM BOX", "", "28222a", "dabed2", "FLOWERS • GIFTS • CHOCOLATES"], ["AJMAL", "أجمل", "553435", "ffffff"]],'',jun),
  461:run(14,0.2,11,'shops',[["WE CLEAN", "الغسيل الجاف", "242331", "ebedf3", "DRY CLEANING"], ["ITALIAN BARRISTA CAFE", "", "463426", "f6efe3"]],'',jun),
  434:run(11.1,0.1,17.3,'shops',[["AL SALAMA POLYCLINIC", "مجمع السلامة الطبي", "f6f6f4", "af3f41", "24 HOURS"], ["VISA MEDICAL", "فحص العمالة الوافدة", "74b9bb", "ffffff"]],'',jun),
  542:run(14,0.2,26,'shops',[["MUROOJ SHOPPING CENTER", "المروج للتسوق", "efeee9", "ac3a38"]],'',jun),
  137:run(26,0.2,23,'shops',[["AL SABAHI SWEETS", "حلويات الصباحي", "262426", "ffffff"]],'',jun),
  470:run(8.4,0.2,6,'shops',[["LAND CAPITAL INVESTMENT LLC", "أرض العاصمة للاستثمار", "ffffff", "293671"]],'',jun),
  366:run(10.8,0.2,17,'shops',[["COMPUTER", "الحاسب الآلي", "efefe9", "a63931"], ["ELECTRONICS", "الإلكترونيات", "4c3931", "ddbe77"], ["GOLD & JEWELLERY", "الذهب والمجوهرات", "553a31", "d9b975"]],'','2023-07'),
  0:run(5.4,0.2,21.6,'shops',[["BLEND", "شاورما وأكثر", "20282b", "ffffff"]],'',jun),
  115:run(8,0.15,8.8,'shops',[["ROYAL KITCHENS", "المطابخ", "283769", "ffffff"]],'',jun),
  230:run(11,0.2,44.4,'shops',[["AL QOOT HYPERMARKET", "القوت هايبر ماركت", "e6dac0", "b74220"]],'',jun),
  139:run(14,2,31,'shops',[["WASHING & IRONING", "غسيل وكي الملابس", "252529", "ffffff"], ["SUPER MARKET", "سوبر ماركت", "251d1c", "efcc84"]],'',jun),
  473:run(15,12,21,'shops',[["DIGITAL PRINTING", "الطباعة الرقمية", "202023", "ffdf8e"], ["LAUNDRY & DRY CLEANING", "الغسيل الجاف والبخار", "255a39", "ffffff"]],'',jun),
  551:run(20,0.1,9,'shops',[["Thai Food", "مأكولات تايلندية", "221e25", "ffffff"]],'',jun),
  361:run(11.1,2,20,'wash',[
    ['CAR CLEANING & POLISHING','تنظيف وتلميع السيارات','241f24','ffda65'],['BARBER SHOP','محل حلاقة','252128','ffcb48'],['CAR CLEANING & POLISHING','تنظيف وتلميع السيارات','ede7da','b76535']],'Barber glazing between two open bays',jun),
  362:run(10.9,16,35,'shops',[
    ['FRESH & FROZEN MEAT','بيع اللحوم والدواجن','243468','ffda63'],['LAUNDRY','كي الملابس','26252a','f4f3f1'],['AUTO CARE','العناية بالسيارات','252429','ffffff','MOTOR VEHICLE ACCESSORIES']],'Closed shutter between laundry and accessories',jun),
  485:run(11.1,6,12,'shops',[['RESTAURANT','مطعم','222024','ffc453']],'Food photographs on the lower panes',jun),
  486:run(11.1,.1,6,'shops',[['COFFEE SHOP','مقهى','e5e0d7','993d39']],'Corner beside the vacant lot',jun),
  52:run(4.85,.1,22,'shops',[
    ['COFFEE SHOP','مقهى','dedbd2','3e803a'],['MANUAL BAKERY','مخبز يدوي','eeeeeb','3a6034'],['MANUAL BAKERY','مخبز يدوي','982e32','ffe49a'],['PREPARATION OF SWEETS','إعداد حلويات','ded6c8','963c32']],'Two separate bakery signs',jun),
  359:run(14.1,10,22.4,'shops',[['RAWABI','','b4a599','6e3031','Restaurant, Cafe & Grill']],'Partial English name only',jun),
  30:run(11.6,.2,14,'shops',[
    ['AL MADINA','المدينة','eeeae3','ae2927','Genuine Parts   •   قطع غيار أصلية']]),
  42:run(8.2,33,59.8,'shops',[
    ['AL ARABIYA GROUP','المجموعة العربية','504f53','ec8667','AUTO PARTS']]),
  348:run(8.7,40,56,'shops',[
    ['NEW PARTS OF MOTOR VEHICLES','بيع قطع الغيار الجديدة','eeeee9','57669c'],['BARBER SHOP','محل حلاقة','807971','fff1d4']]),
  158:run(8.45,38,52,'openBay',[
    ['UPVC','يو بي في سي','ece9d9','426338'],['ALUMINIUM','ألمنيوم','e6decd','884e40']]),
  407:run(8.45,1,36,'openBay',[
    ['BUILDING MATERIALS','مواد البناء','e6e0ca','434169'],['CARPENTRY WORKSHOP','ورشة نجارة','aa4332','fff4db'],
    ['AXLE REPAIR','إصلاح المحاور','49732f','fff6d4'],['SPARE PARTS AND ACCESSORIES','قطع الغيار والإكسسوارات','24492e','ffc740']]),
  61:run(8.7,20,27,'shops',[
    ['Brothers','','ac4828','fff5e1','Off Road']],'Orange panel also visible from the adjoining street in July 2024'),
  27:run(9,22,41,'shops',[
    ['BRAKE REPAIR','إصلاح محاور وفرامل','e7e1d8','953c34'],['GENUINE PARTS','قطع غيار أصلية','283773','f5f1e5']])
});

// The camera should look at the photographed unit within a multi-tenant block.
export function wallTarget(i,p,k){
  const [x,z]=p[k],[a,b]=p[(k+1)%p.length],row=field[i];
  const t=row?.end?(row.start+row.end)/(2*Math.hypot(a-x,b-z)):.5;
  return [x+(a-x)*t,z+(b-z)*t];
}
