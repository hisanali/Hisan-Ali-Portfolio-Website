// Projected metres. OSM outlines and survey pins, with elevations, bay sizes
// and decorative features estimated from photographs. See waterfront.md.
function model(id,x,z,r,angle=0) {
  const s={id,x,z,r,hero:1,a:[[0,0,2]],p:[],signs:[]};
  const c=Math.cos(angle),b=Math.sin(angle);
  const at=(u,v)=>[u*c-v*b,u*b+v*c];
  const prism=(material,y,h,ring)=>s.p.push([0,0,material,y,h,.48,y>0?1:0,ring]);
  function box(m,u,v,w,d,y,h){
    const l=u-w/2,r=u+w/2,t=v-d/2,q=v+d/2;
    prism(m,y,h,[...at(l,t),...at(r,t),...at(r,q),...at(l,q)]);
  }
  const round=(m,u,v,y,r,h,profile=16)=>s.p.push([1,0,m,...at(u,v),y,r,h,.48,profile]);
  // Narrow stepped courses define real openings through the building.
  function arch(u,v,w,d,spring,rise,m,cap){
    const n=18;
    for(let i=0;i<n;i++){
      const f=i/n,width=w*.5*(1-Math.sqrt(1-f**1.45));
      if(width>.003)for(const side of [-1,1])box(m,u+side*(w-width)/2,v,width,d,spring+i*rise/n,rise/n+.004);
    }
    if(cap)box(m,u,v,w,d,spring+rise,cap);
  }
  function lancet(u,v,w,y,h,m,depth=.13){
    box(m,u,v,w,depth,y,h*.7);
    for(let i=0;i<7;i++)box(m,u,v,w*Math.sqrt(1-(i/7)**1.4),depth,y+h*(.7+.3*i/7),h*.3/7+.003);
  }
  return {s,at,box,round,prism,arch,lancet};
}
function gate(){
  const {s,box,arch,lancet,round,prism,at}=model('muscatgate',267933.18,-237524.33,55,-.54);
  // Two carriageways follow ways 1185253135 and 1185253137.
  box(40,0,0,2.4,15.9,0,10);
  for(const side of [-1,1]){
    arch(side*6.25,0,10.1,15.9,4.7,3.9,40,1.4);
    box(40,side*12.6,0,2.6,15.9,0,10);
    arch(side*15.1,0,2.4,15.9,2.8,1.6,40,5.6);
    box(40,side*17.45,0,2.3,15.9,0,10);
    round(40,side*18.45,0,-4,3.47,23.5,14);
    round(23,side*18.45,0,16.5,3.5,.17);
    round(22,side*18.45,0,18.5,.055,6);
    box(40,side*16.1,0,4.95,10.5,10,6.7);
    for(let j=0;j<16;j++){
      const t=j*Math.PI/8;
      box(40,side*18.45+3.12*Math.cos(t),3.12*Math.sin(t),.74,.74,19.32,.76);
    }
    // Stepped curtain walls and the stairs flanking the two portals.
    for(let i=0;i<14;i++){
      const start=20.28+i*1.42, z=i*.45;
      prism(40,0,9.3-i*.26,[...at(side*start,z-1.1),...at(side*(start+1.42),z-.65),
        ...at(side*(start+1.42),z+1.55),...at(side*start,z+1.1)]);
      box(40,side*(21+i*1.42),z+.22,.85,1.84,9.26-i*.26,.71);
      box(40,side*22.15,-12+i*.78,3.35,.81,0,.3+i*.25);
    }
    for(let j=-4;j<=4;j++){
      box(23,j*3.22,side*7.15,.92,.44,12.9,.3);
      box(40,j*3.22,side*7.15,1.16,.44,10,.28);
    }
    // Deep upper arcade on both approaches.
    for(let i=-4;i<=4;i++){
      const u=i*3.22;
      box(40,u,side*6,1,2.15,10,5.8);
      if(i<4)arch(u+1.61,side*6,2.22,2.15,13.05,1.55,40,1.2);
      lancet(u,side*8, .45,9.02,.73,44);
    }
    for(const x of [-13.3,13.3])box(40,x,side*6,3,2.15,10,5.8);
    for(let k=-14;k<=14;k++)box(40,k,side*6.9,.61,.56,16.78,.7);
    for(let i=-4;i<=3;i++)lancet(i*3.22+1.61,side*3.61,1.44,10.56,3.56,44);
    box(40,0,side*7.85,36,.4,9.8,.35);
    for(const j of [-1,1])box(40,j*12.58,side*8.07,2.78,.4,0,4.9);
  }
  box(40,0,0,29,7.15,10,5.8);
  box(40,0,0,31,14.6,15.8,1);
  box(23,0,0,31.2,14.82,15.78,.15);
  return s;
}
function museum(){
  const {s,box,prism,lancet}=model('baranda',265218.61,-238118.48,31,-.045);
  prism(36,0,9.4,[4.5,-13.5,4.9,-7.2,16.8,-7.9,18,10.3,-14.6,12.5,-15.3,-13.2]);
  box(36,-5.7,-13.68,19.4,1.1,0,9.65);
  box(36,10.7,-8.2,12.2,1.15,0,9.3);
  for(const [u,v,w] of [[-5.7,-14.25,19.4],[10.7,-8.79,12.2],[1,11.57,32]]){
    for(let j=0;j<Math.floor(w/2.3);j++){
      const x=u-w/2+1.4+j*2.3;
      for(const y of [1.05,5.52]){
        lancet(x,v,1.03,y,2,44);
        box(23,x,v,.055,.26,y,1.6);
        box(23,x,v,1,.26,y+.69,.065);
      }
    }
    box(36,u,v,w,.32,8.57,.21);
    for(let j=0;j<w-1;j+=1.15)box(36,u-w/2+j+.52,v,.42,.34,9.27,.58);
  }
  // The dark timber veranda projects from the east end.
  box(20,13,-10.65,7.2,4.4,0,4.7);
  box(44,13,-10.65,7.42,4.6,4.7,4);
  for(let i=0;i<2;i++)lancet(11.32+i*3.33,-12.9,2.36,0,4.21,44);
  for(let i=0;i<3;i++){
    const x=10.6+i*2.4;
    lancet(x,-13,1.87,5.1,3,17);
    for(let j=-2;j<=2;j++)box(44,x+j*.34,-13.1,.07,.11,5.08,2.49);
  }
  box(44,13,-10.65,8.24,5.32,8.63,.36);
  box(44,1,0,5,4,8.85,2.12);
  box(44,1,0,5.7,4.7,10.95,.23);
  return s;
}

function market(){
  const {s,prism,round}=model('fishmarket',265386.97,-238328.23,114);
  // Outside and harbour edges of the crescent from OSM way 668587843.
  const rails=[[-64,61,-49,56],[-65,40,-40,48],[-62,20,-35,35],[-53,1,-34,25],
    [-45,-9,-24,23],[-34,-21,-12,11],[-20,-29,-4,0],[-8,-33,8,1],
    [7,-36,22,4],[24,-36,37,6],[38,-32,50,8],[50,-27,64,10],[88,-5,79,10]];
  const end=rails.length-1;
  function pos(u,v){
    const i=Math.min(end-1,Math.floor(u)),f=u-i;
    const [x,z,X,Z]=rails[i].map((a,j)=>a+(rails[i+1][j]-a)*f);
    return [x+(X-x)*v,z+(Z-z)*v];
  }
  const height=(u,v)=>13+2.6*Math.sin(u*.72)+3.6*Math.sin(v*Math.PI)+1.2*Math.cos(u*.9+v*3);
  const patch=(a,b,l,r)=>[...pos(a,l),...pos(b,l),...pos(b,r),...pos(a,r)];
  // Shallow plinth, inset hall, colonnade and glass bays below the shading fins.
  for(let i=0;i<end;i++){
    prism(20,0,1.05,patch(i,i+1,.02,.98));
    prism(36,0,8.35,patch(i,i+1,.17,.8));
    const bays=i===11?7:4;
    for(let j=0;j<bays;j++){
      const a=i+j/bays,b=a+1/bays;
      for(const v of [.165,.805]){
        prism(17,.8,4.1,patch(a+.016,b-.016,v-.012,v+.012));
        prism(22,.83,4,patch((a+b)/2-.005,(a+b)/2+.005,v-.015,v+.015));
      }
      if(j%2===0)for(const v of [.09,.92]){
        const [x,z]=pos(a,v);
        round(36,x,z,-3,.23,height(a,v)+3);
      }
    }
  }
  // Two intersecting families of curved aluminium louvers. Each strip has a
  // top and vertical return so the canopy casts broken shade through the gaps.
  const verts=[],indices=[];
  function strip(n,fn,width,depth){
    for(let k=0;k<=n;k++){
      const [u,v]=fn(k/n),[x,z]=pos(u,v),h=height(u,v);
      const [X,Z]=pos(...fn((k===n?k-1:k+1)/n));
      const f=(k===n?-1:1)*width*.5/Math.max(.001,Math.hypot(X-x,Z-z));
      const dx=(Z-z)*f,dz=(x-X)*f,j=verts.length/3;
      verts.push(x-dx,z-dz,h,x+dx,z+dz,h,x,z,h-depth);
      if(k)for(let a=0;a<3;a++){
        const b=(a+1)%3;
        indices.push(j+a-3,j+b-3,j+a,j+a,j+b-3,j+b);
      }
    }
  }
  for(let i=0;i<=26;i++){
    const v=i/26;
    strip(72,t=>[t*end,v],i%5?.35:.56,.45);
  }
  for(let i=0;i<=96;i++){
    const u=i*end/96;
    strip(20,v=>[u+.55*Math.sin(Math.PI*v)*Math.sin(u*.7)*Math.min(1,end-u),v],i%4?.25:.54,.63);
  }
  s.p.push([3,0,41,0,20,.5,0,verts,indices]);
  // Forked support heads and a continuous white fascia along the street.
  for(let i=0;i<end;i++){
    prism(36,5.46,2.41,patch(i,i+1,.144,.17));
    for(const j of [0,.5]){
      const u=i+j;
      for(const side of [-1,1]){
        const v=side===1?.92:.09,h=height(u,v);
        for(let k=0;k<8;k++){
          const [x,z]=pos(u,v+side*k*.009);
          round(36,x,z,h-2.48+k*.3,.22,.44);
        }
      }
    }
  }
  s.signs.push(['MUTTRAH MARKET FOR FISH, FRUITS & VEGETABLES','#233e53',14,-31.12,6.55,15,1.05,Math.PI]);
  return s;
}

function censer(){
  const {s,round,box}=model('riyam',267174.87,-238222.12,42);
  s.a[0][2]=10;
  round(39,0,0,-16,17.3,16,19);
  round(40,0,0,-1,16,1.5);
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12;
    round(39,16.5*Math.cos(a),16.5*Math.sin(a),-14,2+.52*Math.cos(13*a),13+.62*Math.sin(5*a),17);
  }
  round(36,0,0,.48,10.4,.62);
  round(36,0,0,1,10,26,18);
  for(let j=0;j<12;j++){
    const t=j*Math.PI/6;
    round(36,8.55*Math.cos(t),8.55*Math.sin(t),17,.48,3.8);
  }
  for(let j=0;j<60;j++){
    const t=j*Math.PI/30;
    round(23,15.6*Math.cos(t),15.6*Math.sin(t),.45,.055,1.08);
    box(36,9.65*Math.cos(t),9.65*Math.sin(t),.39,.39,15.85,.56);
  }
  // Dark openings are separated by white piers and scalloped spandrels.
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    for(let i=-5;i<=5;i++){
      const t=a+i*Math.PI/72;
      const y=17.36+2.92*Math.sqrt(Math.abs(Math.sin(i*Math.PI/12)));
      round(36,8.33*Math.cos(t),8.33*Math.sin(t),y,.51,20.77-y);
    }
  }
  round(22,0,0,26.8,.095,3.3);
  return s;
}
export function addWaterfront(data){
  data.claims.push(267174.16,-238223.17);
  for(const [parent,index,create,claim] of [
    ['mutrah',69,market,[265389.23,-238327.62]],
    ['c66_-60',12,gate,[267933.13,-237524.34]],
    ['c66_-60',6,museum,[265220.04,-238119.27]],
    ['mutrah',2,censer,null]
  ]){
    const group=data.sites.find(s=>s.id===parent);
    const site=create(),a=group?.a[index];
    if(!a || Math.hypot(group.x+a[0]-site.x,group.z+a[1]-site.z)>(claim?2:32))continue;
    group.p=group.p.filter(p=>p[1]!==index);
    if(claim)data.claims.push(...claim);
    data.sites.push(site);
  }
}
