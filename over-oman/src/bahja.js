// Markaz Al Bahja, OpenStreetMap way 225248523, © OSM contributors (ODbL).
// The long southeast frontage runs east to west. Offsets from the exterior
// panorama are visual estimates, including occupancy and planting.
export const bahja={x:232726.08,z:-237125.32,ring:[
  95.62,-10,-33.83,56.94,-99.12,20.28,-46.34,-77.78,-34.4,-71.11,
  -24.11,-88.06,12.02,-69.19,9.52,-63.91,93.13,-16.4
],cars:[],trees:[]};
const [x,z,X,Z]=bahja.ring,len=Math.hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len;
const world=(u,d)=>[bahja.x+x+dx*u+dz*d,bahja.z+z+dz*u-dx*d];
const gates=[40,106],stalls=[];
for(let j=0;j<45;j++){
  const u=12+j*2.72;
  if(gates.some(c=>Math.abs(c-u)<6)||Math.abs(u-73)<4)continue;
  stalls.push(u);
  const dir=j%3?1:-1;
  if(j%7!==1)bahja.cars.push([...world(u,11.9),dir*dz,-dir*dx,j*17]);
}
for(const u of [9,32,48,70,76,98,114,137]){
  bahja.trees.push([...world(u,7.2),'tree',.56]);
  if(u===9||u===137||u===70)bahja.trees.push([...world(u,16.1),'palm',.91]);
}

export function modelBahja(s,front,solid){
  const {at,band,sign,L}=front(0);
  const plaster=24,white=11,frame=49,ochre=46,bronze=23,iron=22;
  const shaft=(u,d,y,r,h,m)=>s.p.push([1,0,m,...at(u,d),y,r,h,.35,16]);
  solid(plaster,0,13.7,bahja.ring);
  // Three circular rooflights and the raised strips between them.
  for(const [a,b,r] of [[-71,12,6.4],[-33,0,12.3],[34,-18,7.5]]){
    for(const [y,radius,h,m,shape] of [[13.65,r,.74,20,16],[14.36,r*.97,r*.19,white,11],[14.31+r*.19,r*.18,.23,29,16]])
      s.p.push([1,0,m,a,b,y,radius,h,.3,shape]);
  }
  for(const [a,b,c,e] of [[-63,10,-47,6],[-19,-4,24,-15],[-29,14,-25,31],[-28,-14,-20,-34]]){
    const length=Math.hypot(c-a,e-b),ox=(b-e)/length,oz=(c-a)/length;
    const point=(u,t)=>[a+(c-a)*u+t*ox,b+(e-b)*u+t*oz];
    for(const [offset,width,y,h,m] of [[0,3.8,13.68,.62,20],[0,3.31,14.3,.08,48],[-2,.11,14.38,.12,white],[2,.11,14.38,.12,white]]){
      const l=offset-width,r=offset+width;
      solid(m,y,h,[...point(0,l),...point(1,l),...point(1,r),...point(0,r)]);
    }
  }
  for(let i=0;i<bahja.ring.length/2;i++){
    const side=front(i);
    side.band(white,side.L/2,side.L,13.55,.66,.42,.58);
    side.band(ochre,side.L/2,side.L,13.21,.21,.32,.48);
    if(i>0)for(let u=1;u<side.L;u+=6.6)side.band(white,u,.46,0,13.22,.28,.42);
  }
  s.groundPaint=[[23,[...at(3,0),...at(L-3,0),...at(L-8,16),...at(9,16)]]];
  for(const u of stalls)band(white,u-1.31,.088,.013,.02,14.34,4.92);
  // Blind panels and recessed pointed heads.
  function panel(u,w,d,y,h,m){
    band(white,u,w,y,h,d,.29);
    band(m,u,w-.43,y+.18,h*.76,d+.05,.14);
    for(let i=0;i<10;i++){
      const r=i/10;
      band(m,u,(w-.43)*Math.sqrt(1-r**1.3),y+h*(.76+.019*i),h*.02,d+.05,.14);
    }
  }
  for(let u=2;u<L-1;u+=3.12){
    if(gates.some(c=>Math.abs(u-c)<18)||Math.abs(u-73)<10)continue;
    panel(u,2.48,.31,5.2,7.38,20);
    band(white,u,3.13,4.85,.22,.46,.53);
  }
  for(const c of gates){
    band(ochre,c,12.5,0,18.1,2.25,2.48);
    for(const [y,w,h] of [[16,12.9,.25],[17.65,13.2,.29],[18,13.7,.32]])band(white,c,w,y,h,2.82,3.17);
    // A dark glass lobby behind a freestanding pointed arch.
    band(iron,c,8.6,0,10.1,2.43,.3);
    for(let j=-2;j<=2;j++){
      band(17,c+j*1.4,1.33,.1,4.98,2.62,.26);
      band(bronze,c+j*1.4,1.38,1.26,.08,2.69);
    }
    band(bronze,c,7.2,5.08,.47,2.82,.37);
    for(let j=-3;j<=2;j++)band(iron,c+(j+.5)*1.4,.095,.08,4.98,2.74,.17);
    for(const side of [-1,1]){
      band(bronze,c+side*.23,.054,.97,.85,2.87,.16);
      band(frame,c+side*3.96,.71,.02,6.46,2.89,.53);
      for(let j=0;j<15;j++){
        const w=3.6*(1-Math.sqrt(1-(j/15)**1.3));
        if(w>.01)band(frame,c+side*(3.61-w/2),w,5.51+j*.17,.19,2.89,.52);
      }
    }
    band(frame,c,8.42,8.02,2.15,2.89,.52);
    band(ochre,c,11.8,13.88,2.32,5.3,3.3);
    shaft(c,3.62,9.6,.065,4.6,iron);
    shaft(c,3.62,9.02,.48,.69,26);
    for(const k of [-1,1]){
      shaft(c+k*4.45,4.88,0,.67,2.5,frame);
      shaft(c+k*4.45,4.88,2.5,.41,7.9,white);
      for(let j=0;j<4;j++)shaft(c+k*4.45,4.88,9.77+j*.22,.48+j*.14,.23,bronze);
      for(let j=0;j<23;j++){
        const gap=4.18*Math.sqrt(1-(j/23)**1.24);
        band(ochre,c+k*(5.9+gap)/2,5.9-gap,10.49+j*.15,.16,5.3,3.2);
        band(white,c+k*gap,.44,10.49+j*.15,.16,5.43,.2);
      }
      const u=c+k*10.5;
      band(frame,u,10.4,0,14.3,5.57,5.74);
      panel(u,6.33,5.84,1.08,10.8,50);
      for(const a of [-1,1])band(white,u+a*.99,.22,1.1,7.74,6.05,.29);
      band(white,u,6.23,8.79,.37,6.05,.31);
      band(white,u,10.51,14.25,.18,5.68,5.9);
    }
    for(let j=-2;j<=2;j++)for(let t=0;t<5;t++)shaft(c+j*2,12,t*.23,.081,.23,t%2?white:frame);
  }
  for(const u of [68.5,77.5]){
    band(plaster,u,8.97,0,15.84,1.95,2.2);
    panel(u,6.3,2.16,0,10.8,50);
    for(const k of [-1,1])band(white,u+k,.21,0,7.6,2.35,.24);
    band(white,u,6.32,.45,1.65,2.38,.23);
  }
  for(let u=58;u<=88;u+=3)band(iron,u,.09,13.74,4.1,.28);
  sign('MARKAZ AL BAHJA','#b83632',81.6,17.18,16.4,2.18,2.28);
  sign('مركز البهجة','#b83632',64.1,17.25,16.45,2.49,2.28);
  for(const u of [22,59,87,124]){
    shaft(u,7,0,.12,4.28,iron);
    for(const k of [-1,1]){
      band(iron,u+k*.49,1.05,4.03,.1,7.08,.14);
      shaft(u+k*.94,7,3.71,.22,.31,26);
      shaft(u+k*.94,7,4,.31,.12,iron);
    }
  }
}
