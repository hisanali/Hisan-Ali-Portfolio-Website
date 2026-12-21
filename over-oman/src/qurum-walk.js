// South shore of Qurum Natural Park. Railing follows the lake outline.
// Lamp spacing, widths and planting are estimated from the promenade views.
export function lakeside(s,solid,ring){
  // The mapped centrelines alone leave grass between the two paved walks.
  // Expand the photographed section landward, leaving a narrow planting bed.
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,x=ring[i],z=ring[i+1],X=ring[j],Z=ring[j+1];
    if(Math.min(z,Z)<59||Math.max(Math.abs(x),Math.abs(X))>78)continue;
    for(const [start,end] of [[.3,8.6],[10.6,21.2]]){
      s.groundPaint.push([18,[x,z+start,X,Z+start,X,Z+end,x,z+end]]);
    }
  }
  function segment(x,z,X,Z){
    const dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
    const at=(u,d)=>[x+(u*dx-d*dz)/L,z+(u*dz+d*dx)/L];
    const n=Math.ceil(L/2.25),w=L/n;
    for(let i=0;i<n;i++){
      const start=i*w,mid=start+w/2;
      if(Math.abs(at(mid,0)[0]+14.7)<2.7)continue;
      const a=s.a.push([...at(mid,.68),.2])-1;
      function bar(u,d,width,depth,y,h,m){
        const l=u-width/2,r=u+width/2;
        solid(m,y,h,[...at(l,d),...at(r,d),...at(r,d+depth),...at(l,d+depth)],a);
      }
      bar(start,.5,.24,.27,0,1.06,36);
      bar(mid,.55,w,.15,.17,.12,36);
      bar(mid,.55,w,.15,.54,.08,36);
      bar(mid,.51,w,.21,.93,.11,36);
      for(const dir of [-1,1])bar(mid+dir*w*.17,.56,.092,.12,.23,.76,36);
    }
  }
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length;
    const x=ring[i],z=ring[i+1],X=ring[j],Z=ring[j+1];
    if(Math.min(z,Z)<59||Math.max(Math.abs(x),Math.abs(X))>78)continue;
    if(x<X)segment(x,z,X,Z);else segment(X,Z,x,z);
  }
  for(const [x,z] of [[-63,77],[-39,82],[-16,83],[7,83],[30,81],[53,75]]){
    const a=s.a.push([x,z,.22])-1;
    const shaft=(style,u,y,r,h)=>s.p.push([1,a,style,x+u,z,y,r,h,.4,16]);
    shaft(20,0,-1,.34,1.6);
    shaft(22,0,.6,.17,.74);
    shaft(22,0,1.32,.088,3.97);
    shaft(23,0,5.28,.125,.2);
    for(const side of [-1,1]){
      for(let k=0;k<6;k++){
        const u=x+side*(.09+k*.16),y=4.74+.23*Math.sin(Math.PI*k/5);
        solid(22,y,.112,[u-.1,z-.06,u+.1,z-.06,u+.1,z+.06,u-.1,z+.06],a);
      }
      shaft(22,.89*side,4.46,.049,.33);
      shaft(22,.89*side,4.36,.24,.11);
      shaft(26,.89*side,4.21,.154,.17);
    }
  }
}
