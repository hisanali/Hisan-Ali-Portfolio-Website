// Al Ghubrah block on 18 November Street around the Bella Gobra showroom.
// Footprints are the mapped OpenStreetMap outlines. Facades follow two dated
// street photographs (Bella, Nov 2026; KFC, Apr 2024) and the satellite view.
// Heights above the ground floor, bay counts and the parts no photograph
// shows are estimates. See scripts/over-oman/muscat-sites.md for the sources.
// Coordinates below are metres from the Gobra plan origin, +x east, +z south.
import { plans } from './muscat-plans.js?v=2';

const G=plans.gobra;
const WHITE=11, GLASS=17, GREY=18, STONE=20, GRAPHITE=22;
const STEEL=29, YELLOW=33, PLASTER=36, RED=57, PANEL=61, WOOD=66, TINTED=67;
const INK='#f3efe6';

// Rings run clockwise on the map so every edge faces outward.
const kfcRing=[-56.6,-89.3,-30.2,-87.2,-37.8,-76.2,-59.8,-76.2];     // tile 8949
const westRing=[-85.0,-100.7,-59.4,-100.2,-64.0,-76.3,-84.6,-75.9];  // tile 8961
const oceanRing=[-82.3,-14.4,-72.4,-14.3,-68.0,-8.7,-68.3,31.7,-82.6,31.6]; // tile 8972
const local=(ring,ox,oz)=>ring.map((v,i)=>+(v-(i%2?oz:ox)).toFixed(2));

export const gobraBlock={
  gobraKfc:{x:G.x-52,z:G.z-80,r:54,ring:local(kfcRing,-52,-80)},
  gobraOcean:{x:G.x-75.3,z:G.z+8.7,r:40,ring:local(oceanRing,-75.3,8.7)},
  gobraMedian:{x:G.x-26,z:G.z-50,r:76,ring:[-70,-3,70,-3,70,3,-70,3]}
};
// Base boxes replaced by these models: tiles 8949, 8961 and 8972.
export const gobraClaims=[G.x-44.99,G.z-81.66,G.x-72.5,G.z-88.05,G.x-75.27,G.z+8.77];

// Occupancy is illustrative; positions follow the cars in the satellite view.
// x, z, heading x, heading z, colour seed.
export const gobraCars=[
  [-3.9,-20.3,-.079,.997,4],[4.7,-19.7,-.079,.997,13],
  [-55.6,-72.2,1,0,6],[-55.6,-69.4,1,0,21],[-55.6,-63.8,1,0,9],
  [-22.4,-66,0,-1,17],[-19.6,-66,0,-1,2],[-14,-66,0,-1,30]
].map(([x,z,...car])=>[G.x+x,G.z+z,...car]);

// Offset each edge inwards by its own distance and rejoin the corners.
function inset(ring,d){
  const n=ring.length/2,lines=[],out=[];
  for(let i=0;i<n;i++){
    const j=(i+1)%n,x=ring[2*i],z=ring[2*i+1],dx=ring[2*j]-x,dz=ring[2*j+1]-z,L=Math.hypot(dx,dz);
    const k=Array.isArray(d)?d[i]:d;
    lines.push([x-dz/L*k,z+dx/L*k,dx/L,dz/L]);
  }
  for(let i=0;i<n;i++){
    const a=lines[(i+n-1)%n],b=lines[i],det=a[2]*b[3]-a[3]*b[2];
    const t=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/det;
    out.push(a[0]+a[2]*t,a[1]+a[3]*t);
  }
  return out;
}

function kit(s,solid,ox,oz){
  const P=points=>points.map((v,i)=>v-(i%2?oz:ox));
  const poly=(style,y,h,points,tint)=>{
    solid(style,y,h,P(points));
    if(tint!==undefined)s.p[s.p.length-1][5]=tint;
  };
  // u runs along the edge; +d is outward, to the left of the direction of travel.
  const edge=(x,z,X,Z)=>{
    const dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
    const at=(u,d)=>[x+(u*dx+d*dz)/L,z+(u*dz-d*dx)/L];
    const band=(style,u,w,y,h,d,thick=.2,tint)=>poly(style,y,h,
      [...at(u-w/2,d),...at(u+w/2,d),...at(u+w/2,d-thick),...at(u-w/2,d-thick)],tint);
    const sign=(text,colour,u,y,w,h,d)=>{
      const [a,b]=at(u,d);
      s.signs.push([text,colour,a-ox,b-oz,y,w,h,Math.atan2(dz,-dx)]);
    };
    return {at,band,sign,L};
  };
  const side=(ring,i)=>{
    const n=ring.length/2,j=(i+1)%n;
    return edge(ring[2*i],ring[2*i+1],ring[2*j],ring[2*j+1]);
  };
  // Painted kerbstones, alternating black and yellow, laid to the left of a polyline.
  const kerb=(line,width=.16,height=.17,piece=1.02)=>{
    let k=0;
    for(let i=0;i+3<line.length;i+=2){
      const E=edge(line[i],line[i+1],line[i+2],line[i+3]),n=Math.max(1,Math.round(E.L/piece));
      for(let j=0;j<n;j++,k++)E.band(k%2?GRAPHITE:YELLOW,(j+.5)*E.L/n,E.L/n,.001,height,width,width);
    }
  };
  // Thin road paint: a curved arrow turning clockwise on the map from a0 to a1.
  const arrow=(cx,cz,r,a0,a1,width=.42)=>{
    const outer=[],inner=[],steps=14,rad=Math.PI/180;
    for(let i=0;i<=steps;i++){
      const a=(a0+(a1-a0)*i/steps)*rad,c=Math.cos(a),q=Math.sin(a);
      outer.push(cx+(r+width/2)*c,cz+(r+width/2)*q);
      inner.unshift(cx+(r-width/2)*c,cz+(r-width/2)*q);
    }
    poly(WHITE,.012,.012,[...outer,...inner]);
    const a=a1*rad,b=(a1+width*2.9/r/rad)*rad;
    poly(WHITE,.012,.012,[cx+(r+width*1.35)*Math.cos(a),cz+(r+width*1.35)*Math.sin(a),
      cx+r*Math.cos(b),cz+r*Math.sin(b),cx+(r-width*1.35)*Math.cos(a),cz+(r-width*1.35)*Math.sin(a)]);
  };
  const line=(x0,z0,x1,z1,w=.11)=>edge(x0,z0,x1,z1).band(WHITE,Math.hypot(x1-x0,z1-z0)/2,Math.hypot(x1-x0,z1-z0),.012,.012,w/2,w);
  return {P,poly,edge,side,kerb,arrow,line};
}

// A plain mapped block with glazed ground-floor bays on the listed faces.
// Fascias stay blank unless a tenant is confirmed.
function shopBlock(K,ring,height,tint,faces){
  K.poly(0,0,height,ring,tint);
  for(const [i,bays,from=0,to=1] of faces){
    const {band,L}=K.side(ring,i),a=L*from,w=L*(to-from),pitch=w/bays;
    band(GRAPHITE,a+w/2,w,3.05,.82,.3,.34);
    band(PLASTER,a+w/2,w,3.87,.12,.36,.4);
    band(GRAPHITE,a+w/2,w,0,.2,.1,.14);
    for(let j=0;j<bays;j++){
      const c=a+pitch*(j+.5);
      band(GLASS,c,pitch-.34,.2,2.85,.14,.2);
      band(STEEL,c,.06,.2,2.85,.2,.08);
      band(STEEL,c,pitch-.34,2.42,.06,.2,.08);
    }
  }
}

function kfc(s,solid){
  const K=kit(s,solid,-52,-80),{P,poly,edge,side,kerb,arrow,line}=K;
  // Ground floor set back under the upper storeys; photographed overhang.
  poly(WHITE,0,4.3,inset(kfcRing,[.05,1.25,1.75,.05]));
  poly(WHITE,4.16,.16,inset(kfcRing,-.06));
  poly(0,4.3,13.2,kfcRing,.1);
  poly(WHITE,17.5,.32,inset(kfcRing,-.1));
  poly(GREY,17.5,.36,inset(kfcRing,.32));

  const S=side(kfcRing,2),{band,sign,at,L}=S,wall=-1.75;
  band(GRAPHITE,L/2,L,0,.32,wall+.07,.1);
  band(WOOD,L/2,L,.32,3.86,wall+.06,.1);
  // Red fins at the east corner.
  for(let k=0;k<6;k++)band(RED,.62+k*.245,.11,.3,3.86,wall+.36,.32);
  band(RED,1.23,1.66,.3,.12,wall+.36,.32);
  // Long dark shopfront with the door towards the fins.
  band(TINTED,8.05,10.5,.36,2.94,wall+.12,.09);
  band(STEEL,8.05,10.62,3.3,.07,wall+.16,.12);
  band(STEEL,8.05,10.62,.3,.07,wall+.16,.12);
  band(STEEL,8.05,10.5,2.5,.05,wall+.15,.06);
  for(let j=0;j<=7;j++)band(STEEL,2.8+j*1.5,.06,.36,2.94,wall+.15,.06);
  band(STEEL,3.55,.05,1.2,.9,wall+.2,.05);
  sign('دجاج كنتاكي',INK,4.35,3.74,2.7,.56,wall+.13);
  sign('KFC',INK,14.75,3.72,2.5,.9,wall+.13);
  // White badge with red bars. The portrait is left out on purpose.
  band(PANEL,17.35,2.3,1.12,2.7,wall+.15,.1);
  for(const dir of [-1,1])band(RED,17.35+dir*.74,.36,2.4,1.28,wall+.19,.05);
  band(GRAPHITE,17.35,.3,2.2,.5,wall+.19,.05);
  // Upper wall: three dark banner panels, no lettering reproduced.
  for(const [u,w] of [[4.3,6.6],[11.3,5.6],[17.9,6.2]])band(GRAPHITE,u,w,5.0,3.2,.07,.08);

  // Raised footway with black and yellow kerbstones.
  const a=at(-.7,.85),b=at(L+.6,.85),c=at(L+.6,wall),d=at(-.7,wall);
  poly(STONE,.001,.16,[...a,...b,...c,...d]);
  kerb([...at(-.7,wall+.9),...a,...b]);
  // Entrance rail beside the fins.
  for(const q of [-.55,.2,.78])band(STEEL,2.3,.045,.16,.96,q,.045);
  band(STEEL,2.3,.045,1.1,.045,.8,1.38);
  band(STEEL,2.3,.045,.62,.03,.8,1.38);

  // Carhop side: blank timber wall along the diagonal street.
  const D=side(kfcRing,1);
  D.band(GRAPHITE,D.L/2,D.L,0,.32,-1.18,.1);
  D.band(WOOD,D.L/2,D.L,.32,3.86,-1.19,.1);
  poly(STONE,.001,.16,[...D.at(0,.2),...D.at(D.L+.9,.2),...D.at(D.L+.9,-1.25),...D.at(0,-1.25)]);
  kerb([...D.at(0,.2),...D.at(D.L+.9,.2)]);

  // Order posts. Each sign faces the cars arriving from the forecourt.
  const post=(x,z,number,island)=>{
    const F=edge(x+.18,z+1.05,x-.18,z-1.05),m=F.L/2;
    if(island){
      const ring=[...F.at(m-1.45,.62),...F.at(m+1.45,.62),...F.at(m+1.45,-.62),...F.at(m-1.45,-.62)];
      poly(STONE,.001,.16,inset(ring,.14));
      kerb([...ring,ring[0],ring[1]],.15,.17,.86);
    }
    F.band(STEEL,m,.5,.16,1.84,.22,.44);
    F.band(GRAPHITE,m,.36,1.05,.62,.24,.03);
    F.band(STEEL,m,.1,2.0,.56,.05,.1);
    F.band(GREY,m-.5,1.72,2.5,.42,.09,.16);
    F.band(RED,m-.5,1.76,2.92,.07,.1,.18);
    F.band(RED,m+.16,.32,2.55,.32,.1,.02);
    F.sign('CARHOP','#ffffff',m-.68,2.71,1.2,.3,.105);
    F.band(GRAPHITE,m,.32,2.12,.32,.1,.05);
    F.sign(String(number),'#ffffff',m,2.28,.26,.27,.115);
    return F;
  };
  post(-38.9,-75.85,1,false);
  const F=post(-35.05,-73.55,2,true),m=F.L/2;
  // Red exit sign on the second island.
  F.band(RED,m+.95,.72,.16,1.5,.14,.28);
  F.band(PANEL,m+.95,.5,.62,.42,.15,.02);
  F.sign('Exit','#b4141a',m+.95,.83,.42,.2,.165);

  // Forecourt paint: turning arrows and the west parking column.
  arrow(-48,-68.5,3.2,150,278);
  arrow(-43.7,-66.6,3.0,158,284);
  for(const z of [-73.6,-70.8,-68,-65.2,-62.4])line(-58.2,z,-53.1,z);

  s.groundPaint=[
    [25,P([-63,-61.7,-38.2,-61.7,-30.6,-76.2,-24.9,-87.4,-30.2,-87.2,-37.8,-76.2,-63,-76.2])],
    [24,P([-39.63,-73.21,-33.66,-81.85,-28.55,-78.32,-34.52,-69.68])]
  ];

  // Western neighbour, tile 8961. No tenant is confirmed, so no shop signs.
  shopBlock(K,westRing,11,.42,[[2,5]]);
}

function ocean(s,solid){
  const K=kit(s,solid,-75.3,8.7);
  shopBlock(K,oceanRing,24,.38,[[0,3],[1,2],[2,7,0,.62]]);
  // Name from the map label at the user's pin. Lettering style is not from a photograph.
  const N=K.side(oceanRing,0);
  N.sign('OCEAN RESTAURANT & COFFEE SHOP',INK,N.L*.63,3.46,N.L*.66,.36,.31);
  N.sign('مطعم المحيط',INK,N.L*.15,3.46,N.L*.25,.44,.31);
}

// Kerbed central reservation between the two mapped carriageways. Its width
// follows the gap left by the traffic lanes; ends are closed inside the block.
function median(s,solid){
  const K=kit(s,solid,-26,-50);
  const spine=[[-94,-48.5,1.9],[-70.55,-48.33,2.05],[-38.33,-49.05,1.4],[0,-50.54,1.1],[30,-51.7,.95],[42,-52.7,1.2]];
  const north=[],south=[];
  for(const [x,z,w] of spine){north.push(x,z-w);south.unshift(x,z+w);}
  const ring=[-96.2,-48.5,...north,44,-52.85,...south];
  K.poly(GREY,.001,.2,ring);
  K.poly(STONE,.201,.012,inset(ring,.2));
}

// Additions to the existing Gobra site: details on the west neighbour seen in the Bella photograph.
export function gobraExtras(s,solid){
  const K=kit(s,solid,0,0);
  // Outdoor AC units on the side wall next to Bella, tile 8947.
  const E=K.edge(-11.9,-12.46,-14.1,15.35);
  for(const [u,y] of [[2.3,3.35],[4.2,3.9],[6.4,3.5]]){
    E.band(PANEL,u,.82,y,.56,.33,.3);
    E.band(GRAPHITE,u,.44,y+.06,.44,.345,.02);
  }
}

export function modelGobraBlock(s,solid){
  if(s.id==='gobraKfc')kfc(s,solid);
  else if(s.id==='gobraOcean')ocean(s,solid);
  else median(s,solid);
}
