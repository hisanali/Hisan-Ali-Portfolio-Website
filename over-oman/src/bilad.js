// Bilad Mall at the directory pin. No mall outline in the local OSM extract.
// The rotated plan, setbacks and rooftop plant are visual estimates.
const at=(u,d)=>[8-.9216*u-.3881*d,26-.3881*u+.9216*d];
const plan=d=>[[0,d],[74,d],[74,-17],[114,-17],[114,-101],[106,-110],
  [4,-110],[-6,-103],[-6,-8],[0,-8]].flatMap(([u,v])=>at(u,v));
export const bilad={x:218054.82,z:-242587.01,ring:plan(0),cars:[]};
// Parallel to the mapped aisles on OSM service way 1561990657.
const stalls=[];
for(const [x,z,n,step] of [[-44.2,19,20,1.03],[-34.1,25,19,.96],[-23,25,19,1.02],[-16,25,19,.94],[-2.5,29,17,.94],[4.5,33,16,1.03],[16.9,35,14,1.03]]){
  for(let j=0;j<n;j++){
    const a=x+j*step,b=z+j*2.56,id=stalls.length+7;
    stalls.push([a,b]);
    const dir=id%3?1:-1;
    if((id*19+j*j)%31<12)bilad.cars.push([bilad.x+a,bilad.z+b,.928*dir,-.372*dir,id]);
  }
}
export function modelBilad(s,front,solid){
  const {band,sign}=front(0);
  const ivory=24,white=11,dark=22,steel=29,copper=51,glass=48;
  // Keep the vehicle circulation under the projecting storey open.
  solid(ivory,0,5.32,plan(-19));
  solid(ivory,5.25,10.52,bilad.ring);
  s.groundPaint=[[18,[-57,10,-42,-9,7,9,19,25,39,68,33,77,-18,99]]];
  for(const [a,b] of stalls){
    const x=a-.515,z=b-1.28;
    solid(white,.022,.02,[x-2.3,z+.92,x+2.3,z-.92,x+2.33,z-.84,x-2.27,z+1]);
  }
  for(let i=1;i<bilad.ring.length/2;i++){
    const side=front(i);
    side.band(white,side.L/2,side.L,15.73,.42,.16,.38);
    if(i===3||i===7)for(let u=4;u<side.L-2;u+=8.5){
      side.band(20,u,.24,0,15.78,.16,.27);
    }
  }
  band(dark,37,74,5.19,.34,.35,19.6);
  band(17,37,72,0,4.96,-18.65,.5);
  for(let j=0;j<10;j++){
    const u=3+j*7.55;
    for(const d of [-.8,-11.3]){
      band(ivory,u,.84,0,5.3,d,.88);
      band(steel,u,1.02,0,.46,d+.07,1.02);
    }
    band(29,u,.16,.04,4.92,-18.49,.22);
    band(26,u,2.02,5.11,.09,-4.7,.24);
  }
  // Glazed doors beneath the long overhang and paired aisle lamps.
  for(const u of [27,42]){
    band(dark,u,6.9,.04,4.7,-18.12,.6);
    for(let j=-2;j<=2;j++){
      band(glass,u+j*1.24,1.16,.12,3.78,-17.94);
      band(steel,u+j*1.24,1.18,1.1,.09,-17.82);
    }
    band(26,u,6.3,4.02,.11,-17.7,.38);
  }
  for(const [a,b] of [[-37,26],[-7,58],[4,39],[15,67]]){
    s.p.push([1,0,dark,a,b,0,.102,7.6,.35,16]);
    for(const k of [-1,1]){
      for(let j=0;j<6;j++){
        const r=k*(.1+j*.21),y=7.48+.4*Math.sin(j*.29);
        solid(dark,y,.16,[a+r-.14,b-.06,a+r+.14,b-.06,a+r+.14,b+.06,a+r-.14,b+.06]);
      }
      s.p.push([1,0,26,a+1.16*k,b,7.81,.23,.11,.35,16]);
    }
  }
  // Glazed corner turns onto the east elevation. Horizontal transoms and
  // vertical fins sit outside the glass to retain relief during close passes.
  band(glass,10,20,5.54,7.16,.55,.68);
  const side=front(9);
  side.band(glass,side.L/2,side.L,5.54,7.16,.56,.69);
  for(let j=0;j<=10;j++)band(steel,j*2,.12,5.48,7.27,.72,.27);
  for(let y=5.58;y<12.8;y+=2.36){
    band(steel,10,20,y,.11,.75,.31);
    side.band(steel,side.L/2,side.L,y,.11,.73,.32);
  }
  band(46,10,20,12.68,3.12,.73,1.02);
  band(20,56,14,5.58,9.97,.52,.82);
  for(const [u,w] of [[34.5,29],[68.5,11]]){
    band(copper,u,w,5.55,10.08,.56,.85);
    for(let j=0;j<=w;j+=1.8)band(46,u-w/2+j,.21,5.55,10.1,.9,.45);
  }
  band(steel,37,74,15.61,.21,.88,1.12);
  band(steel,38,35,5.5,.35,3.32,3.51);
  for(let u=22;u<73;u+=2.6)band(steel,u,.08,15.74,1.96,-.25,.14);
  sign('BILAD MALL','#fff3d3',10,13.7,13.8,1.24,.84);
  sign('بلاد مول','#fff3d3',10,15.02,10.4,1.19,.84);
  sign('NESTO','#ce152d',68,17.1,11,2.56,.36);
  sign('HYPERMARKET','#008660',54.1,16.78,15.3,1.48,.36);
  sign('هايبر ماركت','#008660',36.6,16.8,13.8,1.58,.36);
  sign('نستو','#ce152d',24.5,17.04,9.4,2.5,.36);
  for(const [u,v,w,d] of [[35,-44,43,24],[77,-43,39,31],[14,-71,11,35],[90,-96,24,9]]){
    band(20,u,w,15.76,.48,v+d/2,d);
    band(white,u,w-.5,16.24,.08,v+d/2-.25,d-.5);
  }
  for(const start of [21,75])for(let j=0;j<3;j++)for(let k=0;k<6;k++){
    const u=start+j*4.25,d=-91+k*2.88;
    band(white,u,3.48,15.77,1.23,d,2.48);
    for(const offset of [-.78,.78])s.p.push([1,0,steel,...at(u+offset,d-1.24),16.99,.65,.1,.34,16]);
  }
}
