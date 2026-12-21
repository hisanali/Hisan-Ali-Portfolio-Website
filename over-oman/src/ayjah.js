// Approximate roof groups interpreted from the neighbourhood aerial view.
// Centre east/south, span, depth, heading in degrees, storeys. The road and
// castle layers remain authoritative. These are not surveyed parcel outlines.
const homes=[
 [-3.0, -47.0, 12.8, 19.2, 16, 2],
 [16.0, -42.0, 9.0, 17.0, 20, 1],
 [24.0, -38.0, 8.1, 9.9, 20, 1],
 [36.0, -36.0, 12.0, 12.0, 17, 1],
 [47.0, -32.0, 10.8, 20.7, 17, 2],
 [39.5, -46.5, 11.4, 8.5, 17, 1],
 [39.0, 4.0, 16.0, 24.0, 19, 2],
 [51.0, 7.0, 7.0, 26.0, 19, 1],
 [32.0, 36.0, 15.0, 13.0, 27, 2],
 [19.5, 44.5, 7.6, 11.9, 27, 1],
 [8.0, 45.0, 11.7, 10.8, 27, 2],
 [5.0, 57.0, 14.0, 8.0, 27, 1],
 [-20.0, 44.0, 17.0, 17.0, 18, 1],
 [-15.5, 58.5, 8.5, 6.8, 18, 1],
 [-44.5, -9.0, 13.3, 18.1, 31, 2],
 [-61.0, -15.0, 17.0, 18.0, 24, 1],
 [-75.0, -21.0, 12.3, 15.2, 24, 2],
 [-33.0, -34.0, 11.0, 19.0, 26, 2],
 [-62.0, -36.0, 26.0, 12.0, 22, 2],
 [-50.0, -56.0, 11.0, 16.0, 20, 1],
 [-75.0, -56.0, 15.3, 15.3, 18, 1],
 [-32.0, -64.0, 8.8, 16.8, 16, 2],
 [-59, -77, 10.2, 6.6, 13, 2],
 [-33.0, -99.0, 27.0, 23.0, 13, 2],
 [-61.0, -103.0, 21.6, 24.3, 13, 1],
 [-61.0, -132.0, 24.0, 19.0, 15, 2],
 [7.5, -74.0, 20.9, 14.2, 17, 2],
 [25.0, -69.0, 13.0, 20.0, 19, 2],
 [5, -88, 7.8, 7.2, 14, 1],
 [16.5, -105.0, 19.9, 13.3, 14, 1],
 [45, -110, 11.4, 15.0, 6, 2],
 [70.0, -105.0, 21.0, 17.0, 9, 1],
 [-46.0, 49.0, 20.0, 16.0, 18, 1],
 [-49.0, 65.0, 12.0, 15.0, 18, 2],
 [-34.0, 71.0, 15.0, 17.0, 18, 2],
 [-20, 71, 9.1, 11.0, 18, 1],
 [-63.0, 84.0, 15.3, 18.0, 16, 2],
 [-48, 90, 12.0, 15.0, 16, 1],
 [4.0, 71.0, 24.0, 15.0, 26, 2],
 [30.0, 63.0, 16.0, 13.0, 26, 1],
 [-15.0, 100.0, 14.0, 20.0, 51, 2],
 [-30.0, 112.0, 17.0, 14.0, 51, 1],
 [-47.0, 125.0, 14.0, 22.0, 49, 2],
 [-115.0, 49.0, 30.0, 16.0, 19, 1],
 [-123.0, 81.5, 20.9, 29.4, 12, 2],
 [-119, 117, 22.5, 13.5, 13, 1],
 [-91.0, 90.0, 13.0, 22.0, 8, 1]
];
function quarter(){
  const s={id:'ayjah-lanes',x:366982,z:-119020.7,r:210,hero:0,a:[],p:[]};
  homes.forEach(([x,z,w,d,deg,f],i)=>{
    const a=s.a.push([x,z,1.6])-1,t=deg*Math.PI/180,c=Math.cos(t),b=Math.sin(t);
    const at=(u,v)=>[x+c*u-b*v,z+b*u+c*v];
    const h=f*3.45+.75+(i%4)*.15;
    function box(st,u,v,W,D,y,H){
      const l=u-W/2,r=u+W/2,n=v-D/2,m=v+D/2;
      s.p.push([0,a,st,y,H,(i*.37)%1,y>0?1:0,[...at(l,n),...at(r,n),...at(r,m),...at(l,m)]]);
    }
    box(38,0,0,w,d,0,h);
    box(36,0,0,w+.21,d+.21,h-.64,.15);
    for(const side of [-1,1]){
      const depth=side*d/2;
      for(let j=0;j<f;j++){
        const count=Math.max(1,Math.round(w/3.8));
        for(let k=0;k<count;k++){
          const u=(k+.5-count/2)*w/count;
          if(!j && Math.abs(u)<1.8)continue;
          const y=1.15+j*3.45;
          box(36,u,depth,1.66,.2,y-.14,1.93);
          box(17,u,depth+side*.115,1.39,.08,y,1.66);
          box(22,u,depth+side*.18,.064,.08,y,1.66);
          box(36,u,depth+side*.13,1.88,.46,y+1.67,.14);
        }
      }
    }
    if(w>9 && d>10){
      box(36,w*.23,-d*.24,4,3.6,h-.5,2.55);
      box(22,w*.23,-d*.24,4.25,3.85,h+2.05,.13);
      s.p.push([1,a,11,-w*.21*c+d*.22*b+x,-w*.21*b-d*.22*c+z,h-.45,.76,1.3,.2,16]);
    }
    // Front facing the nearer street, inset doors with projected lintels.
    const side=z<-25?1:-1;
    const v=side*d/2;
    box(34,0,v,1.5,.18,0,2.54);
    box(36,0,v+side*.42,2.4,1.04,2.54,.19);
    for(const dir of [-1,1])box(36,.86*dir,v,.21,.43,0,2.55);
    for(const side of [-1,1]){
      const count=Math.floor(d/4);
      for(let j=0;j<f;j++)for(let k=0;k<count;k++){
        const z=(k+.5-count/2)*d/count,y=1.12+j*3.45;
        box(36,side*w/2,z,.18,1.54,y-.12,1.93);
        box(17,side*(w/2+.11),z,.1,1.26,y,1.63);
        box(36,side*(w/2+.14),z,.45,1.77,y+1.63,.15);
      }
    }
    if(f===2 && w>10){
      box(36,0,v+side*.47,w*.52,1.14,3.43,.19);
      box(22,0,v+side*.98,w*.5,.09,4.45,.08);
      for(let j=-4;j<=4;j++)box(22,j*w*.06,v+side*.98,.055,.06,3.62,.84);
    }
  });
  return s;
}
function lighthouse(){
  // OSM node 1027297217. Gallery, paving and wall dimensions estimated.
  const s={id:'ayjahlight',x:366617.52,z:-119449.25,r:39,hero:1,a:[[0,0,3]],p:[]};
  const polar=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];
  function arc(style,y,h,r,depth,start,sweep,n){
    const points=[];
    for(let i=0;i<=n;i++)points.push(...polar(r,start+sweep*i/n));
    for(let i=n;i>=0;i--)points.push(...polar(r-depth,start+sweep*i/n));
    s.p.push([0,0,style,y,h,.2,y?1:0,points]);
  }
  // The low-resolution sea mask cuts through this point. Follow the
  // OSM coastline around the tip, stopping short of the residential road.
  const edge=[-6.4,-65.8,-3,-47.1,-7.5,-31,-15.2,-23.3,-25.5,-9.1,-30.8,11.8,-16.9,25.4,-23.4,44.8,-20.2,46.8,-15.6,46.9,8.9,40.1,14.5,40.5,17,36.3,49.1,27.2,49.7,22.6,60.7,12.8,68,11.7];
  const rim=[66,3,52,-7,41,-12,22,-20,6,-34,3,-60];
  s.p.push([0,0,39,0,.75,.3,0,[...edge,...rim]]);
  for(let i=0;i<edge.length-2;i+=2){
    const x=edge[i],z=edge[i+1],dx=edge[i+2]-x,dz=edge[i+3]-z;
    const count=Math.ceil(Math.hypot(dx,dz)/1.6);
    for(let j=0;j<count;j++){
      const q=Math.sin((i+j)*27.4);
      s.p.push([1,0,39,x+dx*j/count,z+dz*j/count,-1,1.5+.6*q,1.8+.38*q,.45+.3*q,17]);
    }
  }
  s.p.push([1,0,36,0,0,-4,2.72,21,.2,15]);
  s.p.push([1,0,35,0,0,-3,9.6,3.94,.2,16]);
  arc(36,0,2.11,9.6,.65,-.12,5.59,54);
  arc(36,0,1.45,15,.53,-.14,5.55,64);
  for(const side of [-1,1]){
    const at=(u,v)=>[u*.91+v*.414,-u*.414+v*.91];
    const d=side*2.3;
    s.p.push([0,0,36,0,1.59,.4,0,[...at(8.9,d-.24),...at(43,d-.24),...at(43,d+.24),...at(8.9,d+.24)]]);
  }
  s.p.push([0,0,35,0,.83,.3,0,[7.3,-6,38.2,-20.3,40,-16.3,9.1,-2]]);
  for(let j=0;j<8;j++){
    const t=j*Math.PI/4;
    for(let i=0;i<10;i++){
      const w=.25*Math.sqrt(1-(i/10)**2);
      arc(37,14.48+.095*i,.102,2.41,.16,t-w,w*2,6);
    }
    arc(37,12.34,2.15,2.41,.16,t-.25,.5,6);
    arc(34,6.35,1.32,2.62,.2,t-.09,.18,4);
    for(let i=-1;i<=1;i++)arc(36,12.3,2.19,2.45,.09,t+i*.128-.012,.024,1);
  }
  for(let i=0;i<52;i++){
    const t=i*Math.PI/26;
    for(const h of [11.48,15.63])arc(23,h,.48,2.81,.18,t,t+.059,1);
  }
  arc(34,.4,2.6,2.82,.3,-.66,.52,6);
  return s;
}
export function addAyjah(data){
  data.sites.push(quarter(),lighthouse());
}
