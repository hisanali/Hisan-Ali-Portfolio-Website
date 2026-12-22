// Al Shurah, J3XV+M8P. The six-point mapped outline encloses the grounds.
// Roof offsets and orientation estimated from the satellite view. Street-facing
// details follow the Dec 2019 exterior by Ben Domains on Google Maps.
const plaster=36, white=61, brick=63, trim=64, screen=65, dark=59, glass=17;
const point=(x,z)=>[.9968*x+.08*z,-.08*x+.9968*z];
const grid=(x,z,w,d)=>[...point(x,z),...point(x+w,z),...point(x+w,z+d),...point(x,z+d)];

export function alShurah(s,front,solid){
  const box=(mat,x,z,w,d,y,h)=>solid(mat,y,h,grid(x,z,w,d));
  const round=(mat,x,z,y,r,h,kind=16)=>s.p.push([1,0,mat,...point(x,z),y,r,h,0,kind]);
  const arches=[],rails=[];
  // Rotated prayer hall, projecting vestibule and rear service rooms.
  box(plaster,-22.7,-14.6,23.6,22.2,0,7.84);
  box(plaster,-12.45,-23.3,13.35,8.7,0,6.45);
  box(plaster,-17,7.55,17.9,6.7,0,4.5);
  box(plaster,.88,8.7,9.7,4.1,0,3.9);
  box(plaster,-24,-9.6,1.36,8.8,0,6.52);
  box(screen,-24.55,-7.2,.61,4.1,0,6.04);
  // The small commercial frontage runs parallel to the parking, independently of the hall.
  const edge=front(4);
  edge.band(plaster,25.9,14.6,0,4.43,-.4,5.8);
  for(let i=0;i<3;i++){
    const u=21.16+i*4.72;
    edge.band(glass,u,4.17,.14,2.95,-.29,.26);
    edge.band(29,u,.07,.14,2.95,-.24,.1);
    edge.band(i===1?60:22,u,4.57,3.08,.95,-.03,.45);
  }
  edge.sign('مخبز يدوي','#ffffff',21.16,3.54,3.58,.67,.02);
  edge.sign('ملحمة','#ffffff',25.88,3.54,2.44,.62,.02);
  round(plaster,13.4,-6.9,.03,2.85,3.23,12);
  round(20,13.4,-6.9,3.26,3.13,.23);
  const court=[...point(.95,-15),...point(22,-7),...point(10,13),...point(1,12)];
  s.groundPaint.push([18,court],[18,grid(-26,-25,13.55,10.4)],[18,grid(-16,-27,17,4)]);
  const face=(x,z,dx,dz,L)=>{
    const pos=(u,d)=>[x+dx*u+dz*d,z+dz*u-dx*d];
    const band=(m,u,w,y,h,d,t)=>solid(m,y,h,[
      ...point(...pos(u-w/2,d)),...point(...pos(u+w/2,d)),
      ...point(...pos(u+w/2,d-t)),...point(...pos(u-w/2,d-t))]);
    function cornice(y){
      band(trim,L/2,L,y-.88,.72,.065,.1);
      band(20,L/2,L+.24,y-.18,.14,.16,.26);
      band(white,L/2,L+.38,y-.05,.11,.22,.32);
      const n=Math.round(L/.48);
      for(let j=0;j<n;j++) arches.push([pos,(j+.5)*L/n,y+.05,.4,.36,.22,.12,.22,plaster]);
    }
    function window(u){
      band(brick,u,2.56,.015,2.44,.075,.12);
      band(white,u,2.68,2.41,.11,.175,.22);
      for(const [w,h,d,m] of [[2.61,2.03,.075,23],[2.39,1.95,.095,20],[2.15,1.86,.11,white],[1.98,1.79,.13,glass]])
        arches.push([pos,u,2.51,w,h,w*.36,d,.054,m]);
      for(const du of [-.36,.36])band(white,u+du,.065,2.5,1.75,.18,.07);
      band(white,u,2.1,4.18,.08,.18,.075);
    }
    return {band,cornice,window};
  };
  face(-12.45,-14.6,1,0,13.35).cornice(7.84);
  const north=face(-22.7,-14.6,1,0,10.25);
  north.cornice(7.84);
  north.window(2.9);north.window(7.65);
  north.band(30,.83,.86,2.78,.34,.09,.13);
  const west=face(-22.7,7.6,0,-1,22.2);
  west.cornice(7.84);
  face(-24,-.8,0,-1,8.8).cornice(6.52);
  const rear=face(.9,7.6,-1,0,23.6);
  const east=face(.9,-14.6,0,1,22.2);
  rear.cornice(7.84);east.cornice(7.84);
  for(const u of [3,8,13,18])east.window(u);
  const entry=face(-12.45,-23.3,1,0,13.35);
  const side=face(-12.45,-14.6,0,-1,8.7);
  entry.cornice(6.45);side.cornice(6.45);
  face(.9,-23.3,0,1,8.7).cornice(6.45);
  entry.band(brick,6.675,13.35,.01,5.56,.035,.1);
  for(const u of [2.5,7.24]){
    entry.band(23,u,1.7,1.04,2.92,.13,.12);
    entry.band(44,u,1.41,1.04,2.79,.17,.09);
    entry.band(23,u+.48,.055,2,.47,.24,.1);
  }
  arches.push([(u,d)=>[u-12.45,-23.3-d],5,1.51,1.36,1.95,.59,.16,.14,glass]);
  for(const u of [2,5.15]){
    side.band(23,u,1.33,1,3.14,.11,.13);
    side.band(44,u,1.06,1,3.04,.14,.14);
  }
  // Raised porch, steps at either end, graded return and tubular rails.
  box(brick,-13,-25.1,12.65,1.8,.01,1.04);
  box(20,-13,-25.12,12.68,1.86,1.05,.08);
  box(brick,-14.14,-24.9,1.74,7.3,.01,1.1);
  for(let i=0;i<7;i++){
    box(20,-4.93,-27.42+i*.33,3.02,.34,.005,.16*(i+1));
    box(20,-14.14,-17.6+i*.32,1.75,.33,.005,.16*(7-i));
  }
  function rail(x,z,X,Z,y,Y){
    const n=Math.ceil(Math.hypot(X-x,Z-z)/1.24);
    for(let i=0;i<=n;i++)round(dark,x+(X-x)*i/n,z+(Z-z)*i/n,y+(Y-y)*i/n,.039,1.05,12);
    for(let j=0;j<4;j++)rails.push([x,z,X,Z,y+.31+j*.24,Y+.31+j*.24,j===3?.042:.022]);
  }
  for(const x of [-14.14,-12.47]){
    rail(x,-24.9,x,-17.6,1.11,1.11);rail(x,-17.6,x,-15.36,1.11,.1);
  }
  for(const x of [-4.93,-1.91])rail(x,-27.42,x,-25.1,.1,1.13);
  rail(-14.14,-25.1,-4.93,-25.1,1.13,1.13);
  const ramp=[...point(-14,-26.6),1.13,...point(-5,-26.6),.04,...point(-5,-25.1),.04,...point(-14,-25.1),1.13];
  s.p.push([3,0,20,0,1.13,0,0,ramp,[0,1,2,0,2,3]]);
  // Close the sloped edge down to the forecourt.
  s.p.push([3,0,brick,0,1.13,0,0,[...point(-14,-26.6),1.13,...point(-5,-26.6),.04,
    ...point(-5,-26.6),-.18,...point(-14,-26.6),-.18],[0,1,2,0,2,3]]);
  box(brick,-14.14,-26.59,1.15,1.72,.005,1.11);
  rail(-14,-26.6,-5,-26.6,1.13,.04);
  // One slender minaret. Fluted octagonal stages, balcony and open lantern.
  const x=-9.9,z=-18.6;
  box(plaster,x-1.57,z-1.57,3.14,3.14,6.32,2.17);
  for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]]){
    const pos=(u,d)=>[x+dx*u+dz*d,z+dz*u-dx*d];
    arches.push([pos,0,6.56,1.29,1.03,.53,1.62,.09,20]);
    arches.push([pos,0,6.56,1.03,.93,.46,1.65,.07,plaster]);
    arches.push([pos,0,6.59,.29,.71,.15,1.68,.05,29]);
  }
  round(plaster,x,z,8.44,1,12.64,20);
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,c=Math.cos(a),sn=Math.sin(a);
    const radial=(u,d)=>[x-sn*u+c*d,z+c*u+sn*d];
    for(const [r,y,h] of [[.97,9.63,1.98],[.87,14.02,2.27]]){
      arches.push([radial,0,y,.43,h,.26,r,.05,20]);
      round(white,x+c*r,z+sn*r,y-.15,.044,h+.42,12);
    }
    round(white,x+c*1.12,z+sn*1.12,12.98,.085,.58,12);
    round(white,x+c*.53,z+sn*.53,17.67,.074,1.33,12);
    if(i%2===0)round(dark,x+c*.96,z+sn*.96,17.39,.103,.26,12);
  }
  for(const y of [8.53,9.33,12.23,12.87,17.19,19.12])round(20,x,z,y,y===8.53?1.87:y===19.12?.76:1.1,.1);
  round(white,x,z,19.22,.74,.63,11);
  round(23,x,z,19.78,.048,.99);
  for(const y of [19.95,20.19,20.42])round(23,x,z,y,.098,.14,11);
  for(const u of [-3.2,-6.2,-9.2])round(white,u,-11.3,7.42,.62,1.09);
  // Batch curved reveals and sloping handrails into the landmark shadow mesh.
  s.detail=m=>{
    function quad(mat,a,b,c,d){
      const [ax,ay,az]=a,[bx,by,bz]=b,[cx,cy,cz]=c;
      const nx=(by-ay)*(cz-az)-(bz-az)*(cy-ay),ny=(bz-az)*(cx-ax)-(bx-ax)*(cz-az),nz=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      const len=Math.hypot(nx,ny,nz)||1,k=m.pos.length/3;
      for(const [X,Y,Z] of [a,b,c,d])m.v(X,Y,Z,nx/len,ny/len,nz/len,X,Y,1,mat,.4,0);
      m.idx.push(k,k+1,k+2,k,k+2,k+3);
    }
    const xyz=([a,b],y)=>{const [X,Z]=point(a,b);return [X,y,Z]};
    for(const [pos,u,y,w,h,r,d,t,mat] of arches){
      const v=(i,back,low)=>xyz(pos(u+w*i,d-back*t),y+(low?0:h+r*Math.sqrt(1-2*Math.abs(i))));
      const n=w<1?4:16;
      for(let j=0;j<n;j++){
        const l=j/n-.5,b=(j+1)/n-.5;
        quad(mat,v(l,0,1),v(l,0,0),v(b,0,0),v(b,0,1));
        quad(mat,v(l,0,0),v(l,1,0),v(b,1,0),v(b,0,0));
        if(w<1)quad(mat,v(b,1,1),v(b,1,0),v(l,1,0),v(l,1,1));
      }
      for(const a of [-.5,.5])quad(mat,v(a,0,1),v(a,1,1),v(a,1,0),v(a,0,0));
    }
    for(const [x,z,X,Z,y,Y,r] of rails){
      const L=Math.hypot(X-x,Z-z);
      const v=(i,j)=>xyz([(i?X:x)+Math.cos(j)*r*(Z-z)/L,(i?Z:z)-Math.cos(j)*r*(X-x)/L],(i?Y:y)+r*Math.sin(j));
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,b=(j+1)*Math.PI/3;
        quad(dark,v(0,a),v(0,b),v(1,b),v(1,a));
      }
    }
  };
}
