// Al Qurum Complex, way 119122399, © OpenStreetMap contributors (ODbL).
export const quplaza={x:258606.51,z:-237242.37,cars:[],trees:[],ring:[
  -32.75,19.67,
  -72.53,-39.48,
  -70.02,-41.17,
  -70.84,-42.4,
  -68.11,-44.24,
  -69.37,-46.13,
  -48.68,-60.04,
  -50.2,-62.29,
  -47.96,-63.79,
  -48.69,-64.87,
  -45.18,-67.23,
  -44.26,-65.85,
  -40.79,-68.18,
  -39.42,-66.15,
  -18.16,-80.46,
  -17.46,-79.43,
  -15.97,-80.43,
  -14.15,-77.73,
  -12.43,-78.89,
  17.38,-34.54,
  19.3,-35.83,
  24.92,-27.46,
  23.3,-26.38,
  40.48,-0.84,
  44.87,-3.79,
  76.68,43.51,
  33.01,72.87,
  18.57,51.4,
  16.82,52.58,
  12.56,46.26,
  14.25,45.13,
  -12.18,5.84
]};

// Edge indices follow the survey. The forecourt and the side parking strips
// have different setbacks. Leave openings for the entrance and side crossings.
const {ring,x,z}=quplaza;
for(const [i,d,positions] of [[5,6,[3,6,12,15,21]],[13,6,[4,10,13,16,22]],
  [18,16,[5,8,11,17,20,26,35,38,44]],[24,7,[7,10,16,28,31,40,46]],[30,7,[4,7,13,24,27,34]]]){
  const j=i*2,dx=ring[j+2]-ring[j],dz=ring[j+3]-ring[j+1],L=Math.hypot(dx,dz);
  const point=(u,v)=>[x+ring[j]+(u*dx+v*dz)/L,z+ring[j+1]+(u*dz-v*dx)/L];
  for(const u of positions){
    const dir=u%3?1:-1;
    quplaza.cars.push([...point(u,d),dir*dz/L,-dir*dx/L,i*19+u]);
  }
}
for(const [u,v] of [[-78,-36],[-65,-15],[-57,-5],[-45,12],[-30,-77],[-56,-61]])
  quplaza.trees.push([x+u,z+v,'tree',.76]);

// Continuous curved arch soffits with a second, slightly proud moulding.
function arch(s,at,c,w,spring,top,depth){
  const verts=[],faces=[];
  function strip(a,b){
    const k=verts.length/3;
    verts.push(...a,...b);
    if(k)faces.push(k-2,k-1,k,k,k-1,k+1);
  }
  for(let part=0;part<3;part++){
    verts.length=faces.length=0;
    for(let j=-16;j<=16;j++){
      const t=j/16,u=c+t*w*.5;
      const y=spring+w*.5*Math.sqrt(2.25-(Math.abs(t)+.5)**2);
      const edge=[...at(u,depth),y];
      if(part===0)strip(edge,[...at(u,depth),top]);
      if(part===1)strip([...at(u,.06),y],edge);
      if(part===2)strip([...at(u,depth+.075),y],[...at(u,depth+.075),y+.16]);
    }
    s.p.push([3,0,part===2?24:11,0,top,.38,0,verts.slice(),faces.slice()]);
  }
}
export function modelQurum(s,front,solid){
  // The projecting porch (vertices 7 through 12) is built separately below.
  solid(11,0,10.7,[...ring.slice(0,14),...ring.slice(26)]);
  s.groundPaint=[];
  for(const [i,count] of [[0,12],[5,5],[13,5],[18,10],[22,6],[24,10],[25,9],[26,5],[30,8],[31,4]]){
    const {L,at,band,sign}=front(i),w=L/count,main=i===5||i===13;
    const post=(u,d,y,r,h,m)=>s.p.push([1,0,m,...at(u,d),y,r,h,.26,16]);
    const depth=main?2.85:2.25;
    s.groundPaint.push([17,[...at(0,0),...at(L,0),...at(L,depth),...at(0,depth)]]);
    for(let j=0;j<count;j++){
      const u=w*(j+.5);
      arch(s,at,u,w,3.7,7.05,1.04);
      if(i===18||i===22||i===24){
        band(17,u,w-.31,.08,3.54,.16);
        band(29,u,.095,.09,3.51,.31);
        band(22,u,w-.3,3.46,.55,.32);
      }
      if(main){
        // Round window panels on the north facade.
        const v=[...at(u,.18),2.56],f=[];
        for(let k=0;k<=24;k++){
          const t=k*Math.PI/12;
          v.push(...at(u+1.37*Math.cos(t),.18),2.56+1.37*Math.sin(t));
          if(k)f.push(0,k,k+1);
        }
        s.p.push([3,0,17,0,4,.46,0,v,f]);
      }
    }
    for(let j=0;j<=count;j++){
      const u=j*w;
      post(u,.84,0,.36,.47,24);
      post(u,.84,.45,.25,3.04,11);
      post(u,.84,3.47,.34,.21,24);
      post(u,.84,3.67,.44,.19,11);
    }
    band(11,L/2,L,7,3.72,1.07,1.26);
    band(24,L/2,L,7.06,.17,1.19,1.37);
    for(let j=.32;j<L;j+=.96)band(11,j,.56,10.68,.53,1.02,.56);
    if(main||i===18){
      for(let j=0;j<Math.floor(L);j++){
        if((i===18&&j<5)||j>Math.floor(L)-3)continue;
        band(j%2?22:10,j+.5,1,0,.135,depth,.19);
      }
    }
    if(main){
      sign(i===13?'AL QURUM COMPLEX':'مجمع القرم','#193860',L/2,11.85,19.6,1.64,1.24);
      if(i===13){
        sign('LuLu','#007347',18,9.12,9.2,2.09,1.22);
        sign('لولو','#007347',7,9.12,8,2.05,1.22);
        sign('HYPERMARKET','#125743',18,7.79,8.26,.56,1.22);
      }
    }
    if(i===0||i===18)post(i===0?L:0,.25,0,1.32,10.72,11);
  }
  // Long ridged roof and rooftop service banks, aligned to the east wall.
  const roof=front(18);
  function roofBand(m,a,b,w,d,y,h){roof.band(m,a+72,w,y,h,b-34+d/2,d);}
  for(const [a,b,w,d] of [[12,6,124,28],[-24,-21,44,22]]){
    roofBand(18,a,b,w,d,10.25,.55);
    for(let j=0;j<d;j+=1.1)roofBand(11,a,b-d/2+j,w,.115,10.79,.09);
    roofBand(11,a,b,w,.54,10.85,.28);
  }
  for(const [a,b,n] of [[-67,-28,8],[-67,2,8],[29,28,14],[29,34,13]]){
    for(let j=0;j<n;j++){
      const u=a+j*3.22;
      roofBand(11,u,b,2.69,3.94,10.25,1.24);
      for(const t of [-.86,.86])s.p.push([1,0,29,...roof.at(u+72,b+t-34),11.46,.69,.13,.2,16]);
    }
  }
  // Raised portal between the two wings, on the same bearing as the north arcade.
  const {L,band,at,sign}=front(5),u=L+5.61;
  for(const side of [-1,1]){
    band(11,u+side*4,3.7,0,12.62,4.41,6.9);
    band(24,u+side*4.05,1.11,1.55,7.8,4.52,.26);
  }
  band(22,u,4.55,0,8.84,3.86,1.08);
  band(17,u,3.8,.06,4.91,3.96,.19);
  band(29,u,.095,.07,4.92,4.12);
  arch(s,at,u,4.51,6.04,9.2,4.57);
  band(11,u,5.06,8.59,4.02,4.43,6.85);
  band(24,u,12.04,12.55,.19,4.58,7.1);
  band(23,u,4.3,5.1,.32,4.09,.22);
  for(const k of [-1,1])band(23,u+k*.22,.064,1.04,1.07,4.19,.21);
  s.groundPaint.push([17,[...at(u-5,2.5),...at(u+5,2.5),...at(u+5,8),...at(u-5,8)]]);
  sign('AQC','#193860',u,13.48,3.81,1.53,4.61);
}
