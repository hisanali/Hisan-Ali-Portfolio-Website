// Cars standing nose-in on the forecourts, and the few things a visitor can do outdoors.
import { COURTS, PLOTS } from './plan.js';
import { survey5, near, collide, post, within } from './ground.js';
import { onFront, WRECKS, NOSEIN } from './fore.js';
import { STANDING } from './inland.js';
import { TREES, POSTS, SKIPS } from './map.js';
import { HOME } from './start.js';
import { rng } from '../build-rng.js';
const PI = Math.PI, hyp = Math.hypot;
/** boys play on the empty plot across the street every evening */
export const VENUES = { pitch: { x: -96, z: -73, a: PI / 2, w: 21, d: 12 } }, GOAL = { w: 9, l: 17, g: 1.6, h: 2 };
export const spotAt = (k, x, z) => { const v = VENUES[k], c = Math.cos(v.a), s = Math.sin(v.a); return [v.x + x * c + z * s, v.z - x * s + z * c]; };
export const inVenue = (x, z) => Math.abs(x - VENUES.pitch.x) < 21 && Math.abs(z - VENUES.pitch.z) < 13;
for (const s of [-1, 1]) for (const g of [-1.6, 1.6]) post(...spotAt('pitch', g, s * 17), .07, 'goal');
export const COUNTERS = [], RESTS = [], SHOPS = {}, BOARDS = [], seller = () => null;
/** outside Bella, kinds and colours in the order they stand in the corner photograph: nose-in along both glass fronts, the way to the door left free */
const WHT = [.86, .87, .87], SIL = [.62, .64, .66], NAVY = [.075, .085, .115], INK = [.028, .030, .034], STEEL = [.27, .34, .44];
export const PARKED = [[9.0, -14.6, .02, 'pickup', INK], [6.1, -14.4, -.03, 'suv', WHT], [3.9 + .05, -20 + 5.5, .02, 'sedan', NAVY], [-7.3, -14.6, .05, 'sedan', INK], [-10.4, -15.0, .34, 'suv', WHT], [-14.3, -9.2, PI / 2 - .05, 'sedan', WHT], [-14.2, -6.2, PI / 2 + .02, 'sedan', STEEL], [-14.4, -3.2, PI / 2 - .02, 'sedan', WHT], [-14.3, -.4, PI / 2 + .04, 'suv', WHT], [-14.2, 5.4, PI / 2, 'sedan', SIL], [-14.4, 8.3, PI / 2 + .03, 'sedan', WHT],
  // Service street, clear of the restaurant landing and the hotel drive.
  [-6.55,37.34,PI/2+.075,'suv',WHT],
  [2.9,37.41,PI, 'sedan', INK], [6.1,37.42,PI+.08, 'sedan', SIL],
  [-14.5,16.3,PI/2+.13,'sedan', WHT], [-14.5,20,PI/2,'sedan',SIL],
  // the four nose-in under the hotel's sun sails
  [15.9, 37.7, PI + .05, 'suv', WHT], [19.1, 37.9, PI - .04, 'suv', INK], [28.3, 37.7, PI + .06, 'suv', SIL], [31.4, 37.8, PI + .22, 'sedan', [.05, .25, .33]]];
// Forecourts on the western approach, clear of the gate openings.
PARKED.push([-1526.7,674,.5*PI,"sedan",WHT],[-1526.7,677,.5*PI,"sedan",INK],[-1526.7,680,.5*PI,"suv",WHT],[-1526.7,702,.5*PI,"sedan",WHT],[-1526.7,705,.5*PI,"sedan",[.28,.03,.04]],[-1526.7,708,.5*PI,"sedan",NAVY]);
PARKED.push([-1525,636,PI/2,'sedan',WHT],[-1525,639,PI/2,'suv',INK],[-1525,645,PI/2,'sedan',SIL],[-1525,648,PI/2,'suv',INK],[-1525,655,PI/2,'sedan',NAVY],[-1525,661,PI/2,'suv',WHT],
  [-1494,642,-PI/2,'sedan',SIL],[-1494,646,-PI/2,'suv',INK],
  [-837,-62,3.06,'sedan',WHT],[-826,-62,3.12,'sedan',[.45,.025,.015]],[-811,-62,2.8,'suv',INK],[-803,-62,2.9,'sedan',SIL]);
PARKED.push([-1151,118,.68,'suv',INK],[-1175,88,-.8,'sedan',WHT],[-1178,85,-.8,'sedan',SIL],
  [-1411,304,.72,'sedan',WHT],[-1415,307,.72,'sedan',WHT],[-1442,337,.74,'hatch',SIL],[-1439,334,.74,'suv',INK]);
PARKED.push([-1071,-21,-2.22,'sedan',SIL],[-1049,-39,-2.37,'sedan',INK],
  [-1046,-42,-2.35,'pickup',WHT],[-1298,197,-2.45,'sedan',INK],
  [-1305,203,.94,'sedan',WHT]);
PARKED.push([-1497,881,-Math.PI/2,"pickup",[.88,.51,.04]],[-1497,871,-Math.PI/2,"sedan",SIL],[-1533,906,-Math.PI/2,"suv",[.84,.45,.04]],[-1534,913,-Math.PI/2,"sedan",WHT]);
PARKED.push([-191.5,-52,1.54,'sedan',WHT],[-191.5,-55.3,1.55,'suv',INK],[-191.5,-59,1.56,'sedan',SIL]);
// Parking row beneath the palms, facing the ceramic shops.
PARKED.push([-153.85,-18.24,.06,'sedan',WHT],[-159.39,-17.91,.05,'sedan',[.36,.045,.037]],[-162.16,-17.77,.06,'sedan',INK]);
PARKED.push([-960,-71,.045,"sedan",[.32,.04,.035]],[-976,-63,1.45,"sedan",SIL],
  [-1332,226,.67,"sedan",WHT],[-1334.5,228,.67,"sedan",[.29,.03,.036]],[-1130.8,39.5,.66,"sedan",INK]);
PARKED.push([-431,-58,.06,'sedan',WHT],[-422,-58,-.08,'suv',INK],[-375,-58,.04,'suv',WHT]);
PARKED.push([-919,-32,.8,'sedan',[.45,.032,.028]],[-856,-34,.92,'sedan',SIL]);
PARKED.push([-1000,-18,.91,'suv',SIL],[-1013,-8,.87,'sedan',INK]);
PARKED.push([-1086,-16,.77,'suv',WHT],[-1090,4,.77,'suv',NAVY],[-1031,5,.77,'sedan',INK]);
PARKED.push([-1158,56,.89,'suv',WHT],[-1165,67,.89,'sedan',WHT]);
PARKED.push([-1199,102,.95,'sedan',WHT],[-1202,104,.95,'pickup',WHT],
  [-1205,106,.95,'hatch',STEEL],[-1208,108,.95,'sedan',SIL],[-1223,119,.76,'sedan',SIL]);
PARKED.push([-1252,155,.84,'sedan',WHT],[-1250,153,.84,'suv',SIL],[-1294,193,.74,'suv',INK],[-1291,190,.74,'sedan',WHT]);
PARKED.push([-1380,283,.686,'sedan',WHT],[-1361,260,.78,'sedan',SIL],
  [-1358,257,.78,'sedan',WHT],[-1355,254,.78,'sedan',INK],[-1352,251,.78,'sedan',[.33,.04,.03]]);
export const KERB = [], YARDCARS = [];
{ const cars = [[...HOME], ...PARKED]; const fits = (x, z, a) => { const s = Math.sin(a), c = Math.cos(a); for (const v of [-2.3, -1.1, 0, 1.1, 2.3]) for (const u of [-.85, .85]) { const X = x + s * v + c * u, Z = z + c * v - s * u; if (near(X, Z).d < .25 || onFront(X, Z) || PLOTS.some(L => hyp(L.x - X, L.z - Z) < L.r && within(L.p, X, Z))) return 0; } const q = collide(x, z, 1.0); if (hyp(q[0] - x, q[1] - z) > .01) return 0; for (const t of [...TREES, ...POSTS, ...SKIPS]) if (hyp(t[0] - x, t[1] - z) < 2.1) return 0; return cars.every(([X,Z,A])=>{
    const dx=X-x,dz=Z-z;
    if(dx*dx+dz*dz>30)return true;
    // Project both parked footprints onto the axes of each vehicle.
    const u=Math.abs(Math.sin(A-a)),v=Math.abs(Math.cos(A-a));
    return [a,A].some(t=>Math.abs(dx*Math.cos(t)-dz*Math.sin(t))>1.02*(1+v)+2.32*u ||
      Math.abs(dx*Math.sin(t)+dz*Math.cos(t))>2.32*(1+v)+1.02*u);
  }); };
  for (const { L, e, d } of COURTS) { if (L.id>=1600 && L.id<1700) continue; const r = rng(L.seed + Math.round(e.len * 9)), work = L.kind === 'work' || L.kind === 'yard', full = L.id>=1900 ? (L.kind==='shed'?.085:.18) : work ? .34 : L.x > -140 && L.x < 160 && Math.abs(L.z) < 130 ? .56 : .38, in_ = Math.atan2(-e.n[0], -e.n[1]), pitch = 2.75; if (d < 4.4) { if (d > 2.4 && e.rd > 2.9) for (let u = 3 + r() * 3; u < e.len - 3; u += r.r(5.8, 11)) { if (r() > full) continue; const v = e.rd - 1.35, x = e.a[0] + (e.b[0] - e.a[0]) * u / e.len + e.n[0] * v, z = e.a[1] + (e.b[1] - e.a[1]) * u / e.len + e.n[1] * v, a = in_ + PI / 2 + (r() < .3 ? PI : 0) + r.r(-.03, .03); if (fits(x, z, a)) { cars.push([x, z, a]); KERB.push([x, z, a, r.pick(['sedan', 'suv', 'hatch', 'sedan', 'pickup'])]); } } continue; }
    for (let u = 1.7; u < e.len - 1.2; u += pitch) { if (r() > full) continue; const v = Math.max(3.7, Math.min(d - 2.5, 4.1)) + r.r(-.3, .35), w = u + r.r(-.16, .16), a = in_ + (r() < .16 ? PI : 0) + r.r(-.06, .06), x = e.a[0] + (e.b[0] - e.a[0]) * w / e.len + e.n[0] * v, z = e.a[1] + (e.b[1] - e.a[1]) * w / e.len + e.n[1] * v; if (!fits(x, z, a)) continue; cars.push([x, z, a]); YARDCARS.push([x, z, a, r.pick(work ? ['pickup', 'pickup', 'sedan', 'van', 'suv', 'hatch', 'wagon'] : ['suv', 'sedan', 'sedan', 'suv', 'hatch', 'pickup', 'sedan', 'wagon'])]); } }
  // Keep the brick apron outside World Point and Tempered Glass clear.
  for (let i = YARDCARS.length - 1; i >= 0; i--) {
    const [x,z] = YARDCARS[i];
    if(x>-170&&x<-151&&z>-16&&z<-10){YARDCARS.splice(i,1);continue;}
    // Leave space for the cafe tables and the stone display racks.
    if (x > -319 && x < -308 && z > -16 && z < -8) { YARDCARS.splice(i,1); continue; }
    if (x > 42.6 && x < 48.7 && z > 23.4 && z < 30) YARDCARS.splice(i,1);
  }
  YARDCARS.push(...WRECKS, ...NOSEIN, ...STANDING); }

// Building 15: cars across the long axis of the paved forecourt.
for(const [x,z,type,paint] of [[344,46,'sedan',WHT],[347,46,'sedan',SIL],[353,46,'sedan',WHT],
  [344,64,'suv',WHT],[347.4,64,'sedan',STEEL],[351,64,'sedan',SIL],[356,64,'sedan',INK]])
  YARDCARS.push([x,z,z<50?3.16:.03,type,paint]);

// Madina Ceramic side parking. Keep the open forecourt and slab displays clear.
for (const [z, yaw, type, paint] of [[17,1.52,'sedan',NAVY],[20.3,1.59,'suv',INK],[23.6,1.51,'sedan',SIL],[30,1.62,'pickup',WHT]])
  YARDCARS.push([139,z,yaw,type,paint]);

// Nose-in parking with a break for the central mall entrance.
for (const [x,z,yaw,types] of [
  [379,6,.02,['pickup','sedan']],
  [441,6,.1,['sedan']],
  [525,9,.06,['suv','sedan']],
  [549,13,3.1,['sedan','wagon']],
  [601,13.4,.09,['pickup']],
  [633,18,-.05,['hatch','van']],
  [698,12,.08,['suv','sedan']],
  [1407,18,.02,['pickup','sedan','suv','sedan']],
  [1433,18,3.16,['suv','sedan','pickup','sedan','suv']],
  [1084,6,.08,['sedan','suv','sedan']],
  [1099,6,-.18,['pickup','wagon']],
  [1034,-16,3.08,['van']], [1064,-17,3.1,['sedan']],
  [1156,6,.04,['sedan','pickup','suv']],
  [1261,11,-.02,['pickup','sedan']],
  [1198,7,.06,['sedan','hatch']],
  [1217,7.5,.05,['van','suv']],
  [1280,11,.05,['sedan','pickup']],
  [1315,11,.03,['pickup','suv']],
  [1330,11,.02,['sedan','wagon']],
  [1110,-14,3.09,['suv','sedan','sedan']],
  [1284,-9,3.16,['van','pickup']],
  [1307,-9,3.18,['sedan','suv']],
  [562,-35,1.47,['van']],
  [732,3,1.57,['pickup']],
  [796,4,1.56,['van']],
  [911,5,1.55,['suv']],
  [1354,-28,3.2,['sedan','suv','pickup','hatch']],
  [1371,-29,3.12,['suv','sedan','suv','sedan','pickup']],
  [1355,-40,.03,['sedan','pickup','suv','sedan']],
  [1371,-40,.07,['suv','sedan','sedan','pickup','suv']],
  [1407,-25,3.1,['suv','hatch','sedan','suv']]
]) types.forEach((type,i)=>YARDCARS.push([x+i*3.12,z,yaw+i*.012,type,[WHT,SIL,INK,WHT,STEEL][i]]));

// Forecourt in front of Sadaf and New World, June 2024. Gaps for both entrances.
if(survey5)for(const i of [0,1,3,4,5,8]){
  YARDCARS.push([1449.43+i*2.86,2558.36-i*.05,Math.PI+.02,i===4?'suv':'sedan',[WHT,SIL,INK,WHT,STEEL,SIL][i%6]]);
}

// June 2024 dealership forecourts. Leave the service lanes and pedestrian starts open.
if(survey5){
  for(const [i,z] of [1013,1016,1019,1025,1028,1031].entries())
    YARDCARS.push([1530.6+.055*(z-1010),z,-Math.PI/2-.055,i===1||i===4?'suv':'sedan',[WHT,INK,SIL,WHT,STEEL,WHT][i]]);
  for(const [i,x] of [1451,1454,1464,1467,1471,1477,1480].entries())
    YARDCARS.push([x,1110-(x-1460)*.052,Math.PI+.052,i===2?'suv':'sedan',[SIL,WHT,WHT,SIL,INK,WHT,STEEL][i]]);
}

// Forecourt occupancy approximated from the photographed parking rows.
// Along-wall offsets leave gaps for the entrances. Check the actual collision map
// before adding vehicles so lane and player access survive survey revisions.
if(survey5){
  const offsets={
    230:[4,9,14,29,33,39],139:[4,10,19,26],137:[3,6,12,19],
    80:[2,5.3,8.4,12.1,16,23],44:[12,21],222:[3,8,21,25,30],
    39:[2,5,16,20],165:[3,7,14],167:[44,48,55],500:[17],
    456:[10,17,23,37],457:[21,24,31,39],415:[31,47],511:[1.8,21],
    88:[21,35,46],206:[35,40],207:[22],109:[20,25,34,39],
    356:[30],355:[14,18,24],119:[5,28],385:[30,42],
    371:[5,9,27,34],87:[20],350:[31,39,45],192:[11,26,30],
    57:[33,45,52],27:[20,30,42],
    419:[10,17,21,24.5],418:[2,5.3],434:[1.7,5,12,15.4],
    436:[14,17,20.4],438:[26,29.3,36,40,43],460:[4,9,13,17],461:[2,6,10,13],
    362:[14,21,29],359:[5,13,19],485:[9,13],486:[2],
    30:[2,5.4,9,17,20.5,24],42:[12,29,35,39,44,52],
    158:[42,48],407:[4,9,26,34],61:[4,13,30]
  };
  for(const [id,j,k] of survey5.labels){
    if(!offsets[id])continue;
    const p=survey5.buildings[j][1],[a,b]=p[k],[c,d]=p[(k+1)%p.length];
    const length=hyp(c-a,d-b),dx=(c-a)/length,dz=(d-b)/length;
    for(const [n,t] of offsets[id].entries()){
      const depth=id===230?9:id===42?13.5:id===30?8:id===407||id===158?9:5.4;
      const x=a+t*dx+depth*dz,z=b+t*dz-depth*dx;
      if(hyp(x-HOME[0],z-HOME[1])<6||YARDCARS.some(([u,v])=>hyp(x-u,z-v)<2.95))continue;
      if([-1.65,0,1.65].some(r=>{
        const X=x+r*dz,Z=z-r*dx,[u,v]=collide(X,Z,1.13);
        return near(X,Z).d<1.15||hyp(u-X,v-Z)>.001;
      }))continue;
      YARDCARS.push([x,z,Math.atan2(-dz,dx)+(n%4===2?PI:0),(id===42||id===158)&&n===0?'pickup':n%4===1?'suv':'sedan',[WHT,SIL,INK,STEEL,WHT,NAVY][n]]);
    }
  }
}
