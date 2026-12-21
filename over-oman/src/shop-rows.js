// Row extents estimated from aerial imagery relative to the Bella facade.
// Start along facade, length, setback, depth, height, floors, bays, tenant.
// Unidentified tenants have no brand signs. Leave the Nizwa access road open.
const rows={"jaalan":[
  [-8,8,0,19.6,6.15,1,2,"pizza"],
  [-23,15,0.1,19.6,6.02,1,3],
  [-37,14,0.45,19.6,6.02,1,3],
  [-48,11,0.45,19.6,6.02,1,2]],
"nizwa":[
  [-23,23,0.7,18,6.5,1,4],
  [27.5,13.7,0,18,6.8,1,4,"ooredoo"],
  [41.2,17,0,18,7.5,1,3]],
"barka":[
  [15,18,0,17,9.05,2,3],
  [33,17,0.2,17,9.05,2,3]],
"ibri":[
  [-24,24,0,20,9.8,2,4],
  [16,9,0,20,9.8,2,2]],
"salalah":[
  [24,13,0.1,17,6.65,1,2]],
"sohar":[],"sur":[]};

export function shopRow(s,plan,F){
  const {at,band,sign}=F;
  for(const [u,w,back,d,h,floors,bays,tenant] of rows[plan.id]||[]){
    const c=u+w/2,face=-back,two=floors===2;
    const paint=tenant==='pizza'?22:tenant==='ooredoo'?21:two?20:24;
    band(36,c,w,0,h,face-1.15,d-1.15);
    band(20,c,w,0,.2,face+.9,d+.9);
    band(36,c,w,h-.08,.28,face+.08,.32);
    band(36,c,w,h-.08,.28,face-d+.29,.3);
    for(const side of [-1,1])band(36,c+side*(w/2-.12),.24,0,h+.21,face+.05,d+.05);
    band(paint,c,w,3.23,two?1.26:h-3.19,face+.23,1.42);
    band(29,c,w,3.18,.1,face+.52,1.72);
    if(two)band(36,c,w,4.48,h-4.48,face,1.22);
    for(let j=0;j<bays;j++){
      const pitch=w/bays,x=u+pitch*(j+.5);
      band(24,x-pitch/2+.16,.32,.2,3.04,face+.1,1.4);
      band(17,x, pitch-.33,.2,2.99,face-.34,.78);
      for(const dir of [-1,1]){
        band(29,x+dir*.59,.064,.2,2.93,face-.22,.16);
        band(23,x+dir*.12,.034,1.18,.61,face-.19,.2);
      }
      band(29,x,pitch-.28,2.7,.074,face-.24,.15);
      if(two){
        band(17,x,pitch*.55,5.19,2.45,face+.04,.18);
        band(29,x,.08,5.19,2.45,face+.11,.14);
        band(24,x,pitch*.63,5.05,.15,face+.26,.33);
      }
      if(j%2===0){
        band(20,x,1.44,h-.05,.84,face-d*.56,.95);
        band(22,x,1.27,h+.11,.47,face-d*.56+.02,.08);
      }
    }
    if(tenant==='pizza'){
      band(21,c+w*.34,1.62,4.76,1.04,face+.29,.1);
      sign('Pizza','#ffffff',c+w*.34,5.49,1.33,.49,face+.31);
      sign('Modo','#ffffff',c+w*.34,5.03,1.33,.49,face+.31);
      sign('بيتزا مودو','#ffffff',c-w*.12,5.34,w*.64,1.02,face+.28);
      sign("OMAN’S OWN PIZZA",'#ffc24e',c+w*.23,4.19,w*.43,.36,face+.28);
      sign('بيتزا عمان الخاصة','#ffc24e',c-w*.23,4.19,w*.39,.41,face+.28);
      for(let i=0;i<3;i++){
        band(21,u+.9+i*.73,.68,.49,1.89,face-.12,.32);
        band(26,u+.9+i*.73,.6,2.39,.11,face-.05,.31);
      }
      band(21,c,w*.84,3.5,.075,face+.28,.06);
    }else if(tenant==='ooredoo')sign('ooredoo','#ffffff',c,4.84,8,1.64,face+.28);
    const reach=plan.id==='jaalan'?12:8;
    s.groundPaint.push([17,[...at(u,face),...at(u+w,face),...at(u+w,reach),...at(u,reach)]]);
  }
}

// Occupancy is illustrative. Only use spaces clear of the mapped lanes.
const parking={
  barka:[[5.6,1,11.96,14.7]],
  ibri:[[6.7,-17,-11.52,-8.78,-3.3,2.18,4.92,10.4,15.88,18.62]],
  jaalan:[[5.3,-16,-13.26,-7.78,-2.3,.44,11.9],[5.7,-41,-38.26,-32.78,-27.3]],
  nizwa:[[6.4,-19.26,-13.78,-11.04,-5.56,-.08,2.66],[6.2,28.74,34.22,36.96,42.44,47.92,50.66]],
  salalah:[[6,.74,3.48,8.96,14.44,17.18,22.66,28.14]],
  sohar:[[6.3,1,11.96,14.7]],
  sur:[[6.3,-2,3.48,6.22,11.7,19.92,25.4,30.88,33.62]]
};
export function showroomParking(plan){
  const [a,b,c,d]=plan.ring,L=Math.hypot(c-a,d-b),tx=(c-a)/L,tz=(d-b)/L;
  const cars=[];
  for(const [v,...positions] of parking[plan.id]||[]){
    for(const u of positions){
      const seed=Math.abs(Math.round(u*13)+plan.id.length),dir=seed%3?1:-1;
      cars.push([plan.x+a+u*tx+v*tz,plan.z+b+u*tz-v*tx,dir*tz,-dir*tx,seed]);
    }
  }
  return {x:plan.x,z:plan.z,cars};
}
