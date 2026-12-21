// Existing mapped outer rings, with approximate internal ranges and heights
// from aerial and ground views. Local metres east and south of the lm2 pin.
// Each range starts at one wall and extends to its right in map coordinates.
const plans={
  jabrin:{
    court:0.3, wall:5, tint:.34,
    towers:[[.7,-38.4,6,19],[-2.5,18.5,7.1,18],[-41,29,3.4,7],[29.7,31,3,8]],
    ranges:[[-22,2,0,-32,14,17],[0,-32,21,-18,12,15],[-12,8,9,-25,10,13],
      [21,-21,44,-6,8,9],[44,-6,40,5,11,9],[32,20,27,30,7,9],[-24,32,1,45,6,5]],
    gate:[33,20,30,27,7,10]
  },
  bahla:{
    court:3, wall:9, tint:.41,
    towers:[[-68,6,3.6,14],[49,-49,4.6,16],[14,-60,3.1,13],[22,0,3.4,22],[-44,32,3,13]],
    ranges:[[-65,5,-48,-12,9,13],[-48,-12,-18,-34,8,14],[-20,-33,9,-51,7,11],
      [-53,19,-42,4,7,15],[-42,4,-22,13,9,14],[-30,21,-16,25,9,13],[-14,28,0,34,11,16],
      [-9,40,-34,30,6,11],[-22,-9,-9,-22,5,13],[-9,-22,5,-12,5,14],[5,-12,10,7,5,12],
      [11,-36,17,-52,8,12],[25,-52,45,-47,6,10],[25,-43,37,-41,5,16],[38,-41,36,-23,5,15],
      [36,-23,22,-25,5,17],[22,-25,25,-43,4,16],[28,-14,51,-14,8,10],
      [21,0,44,6,8,21],[48,3,31,51,8,18],[33,54,5,47,10,17],[4,45,20,4,7,20],
      [27,8,37,11,6,15],[20,34,32,38,7,15],[9,37,18,13,5,22]],
    gate:[-64,2,-57,-5,6,11]
  },
  nakhal:{
    court:5,wall:10,tint:.16,
    towers:[[-60,-2,4.7,15],[-21,20,5.1,19],[49,.4,4.8,16],[34,-20,3.1,14],[-42,17,3,12]],
    ranges:[[-31,-29,-6,-29,10,20],[-6,-39,0,-39,11,22],[-4,-29,10,-29,9,17],
      [-35,-14,-10,-15,7,14],[-17,16,-15,-5,6,17],[-9,10,30,-4,9,15],
      [1,4,34,-8,6,18],[21,-13,33,-17,7,14],[35,-18,47,-17,11,14],[-2,9,6,7,7,21]],
    gate:[25,-19,34,-20,6,13]
  },
  rustaq:{
    court:1,wall:8,tint:.68,
    towers:[[-21,-18,5,17],[22,40,8.4,23],[-11,35,3.6,11],[0,-19,5,19]],
    ranges:[[-14,-45,-7,-49,19,13],[-5,-48,16,-41,8,14],[16,-41,14,-21,8,12],
      [-7,-34,2,-31,11,15],[-12,-9,20,0,7,16],[20,0,17,16,9,13],
      [17,17,17,36,6,17],[17,36,-1,36,6,17],[-1,36,-1,15,6,15],[0,15,17,16,6,16],
      [-14,-1,-8,30,4,11],[-35,25,-24,13,4,9]],
    gate:[20,-4,20,3,7,12]
  },
  sur:{
    court:.35,wall:7.5,tint:.58,
    towers:[[-17.5,-23,4,12],[21,-9,4.3,13],[11,29.5,4.1,12],[-28.6,19,4,12]],
    ranges:[[-20,-26,-11,-24,9,12],[-12,-17,12,-10,6,7],[-13,-12,-6,-10,5,6]],
    gate:[-3,-22,4,-20,7,9]
  },
  ayjah:{
    court:.25,wall:7.5,tint:.42,towers:[],
    ranges:[[-12.8,-9.2,-8.1,-18,9,13],[0,-14,10,-10,8,10],[-8,-10,16,3,6,9],
      [17,-2,14,4,7,12],[5.9,24.4,-22.3,10.1,5,9],[-19,9,-10,-7,4,8],[13,11,6,24,5,8]],
    gate:[-7,-17,0,-14,6,11]
  }
};

export function refineForts(data){
  for(const s of data.sites){
    const plan=plans[s.id];
    if(!plan)continue;
    const outer=s.p.find(p=>p[0]===0 && p[1]===0 && p[2]===2)?.[7];
    if(!outer)continue;
    s.p=s.p.filter(p=>p[1]!==0);
    const prism=(style,h,ring,y=0)=>s.p.push([0,0,style,y,h,plan.tint,y?1:0,ring]);
    prism(35,plan.court,outer);
    function range(x,z,X,Z,w,h,style=32,y=0){
      const len=Math.hypot(X-x,Z-z),dx=(z-Z)*w/len,dz=(X-x)*w/len;
      prism(style,h,[x,z,X,Z,X+dx,Z+dz,x+dx,z+dz],y);
    }
    for(let i=0;i<outer.length;i+=2){
      const j=(i+2)%outer.length;
      range(outer[i],outer[i+1],outer[j],outer[j+1],1.55,plan.wall);
    }
    for(const row of plan.ranges)range(...row);
    for(const [x,z,r,h] of plan.towers)s.p.push([1,0,33,x,z,-5,r,h+5,plan.tint,14]);
    range(...plan.gate);
    const [x,z,X,Z]=plan.gate,L=Math.hypot(X-x,Z-z);
    const point=(u,d)=>[(x+X)/2+((X-x)*u+(Z-z)*d)/L,(z+Z)/2+((Z-z)*u-(X-x)*d)/L];
    // Recessed timber double door, stepped arch, jambs and outer threshold.
    const trim=(u,w,d,t,y,h,style)=>range(...point(u-w/2,d),...point(u+w/2,d),t,h,style,y);
    trim(0,3.2,.13,.18,0,3.5,34);
    for(let i=0;i<10;i++)trim(0,3.2*Math.sqrt(1-(i/10)**2),.13,.2,3.49+i*.12,.13,34);
    for(const u of [-1.8,1.8])trim(u,.4,.42,.45,0,3.7,25);
    for(let i=0;i<4;i++)trim(0,4.6,2.6-i*.6,.66,0,.14*(i+1),25);
  }
}
