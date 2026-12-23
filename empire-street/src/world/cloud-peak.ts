import * as THREE from 'three';
import {bends,passes,rows,peakY,scenicRoad,ridgeHeight as h} from '../config/ridge';
import {Builder,MAT} from '../gfx/builder';
import {relief} from '../gfx/alpine-relief';
import {spruce} from '../gfx/understory';
import {signMesh} from '../gfx/labels';
import {BUSINESSES} from '../config/businesses';
import {NightBuilder,nightIntensity} from '../gfx/night';
import type {AABB} from './nav';

const stone=0x877e74,cream=0xffedc7,oak=0x865139,iron=0x283c44,teal=0x13605b,rust=0xb9472c;
const span=(x:number,z:number)=>Math.max(0,Math.min(1,(23-Math.abs(x+544))/5,(10-Math.abs(z+132))/4));
// Distance to the actual polylines, including the insides of all twelve turns.
function roadDistance(x:number,z:number){
  const road=scenicRoad();
  let best=32*32;
  for(let i=1;i<road.length;i++){
    const [a,b]=road[i-1],[c,d]=road[i];
    if(x<Math.min(a,c)-32||x>Math.max(a,c)+32||z<Math.min(b,d)-32||z>Math.max(b,d)+32)continue;
    const dx=c-a,dz=d-b;
    const t=THREE.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
    best=Math.min(best,(x-a-t*dx)**2+(z-b-t*dz)**2);
  }
  return Math.sqrt(best);
}
function hillside(scene:THREE.Scene){
  // Match the lane planes through the full shoulder. Steeper slopes start beyond the rail.
  const pos:number[]=[],rgb:number[]=[],indices:number[]=[];
  const color=new THREE.Color(),granite=new THREE.Color(stone),frost=new THREE.Color(0xe5ede6);
  const stride=221;
  for(let j=0;j<=95;j++)for(let i=0;i<stride;i++){
    const x=-640+2*i,z=-44-2*j,y=h(x,z);
    const steep=THREE.MathUtils.smoothstep(Math.abs(h(x,z+1)-h(x,z-1)),.42,2.3);
    const valley=span(x,z);
    color.set(y>70?0x809377:0x699453).lerp(granite,steep);
    color.lerp(frost,THREE.MathUtils.smoothstep(y+2.4*Math.sin(i*.34)+Math.cos(j),78,86)*.65*(1-steep));
    color.multiplyScalar(.94+.06*Math.cos(i*2.6+j*.7));
    pos.push(x,y-.14-12*valley-21*Math.max(0,(-226-z)/8),z);rgb.push(color.r,color.g,color.b);
    if(i&&j){const k=j*stride+i;indices.push(k-stride-1,k-stride,k,k-stride-1,k,k-1)}
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const ground=new THREE.Mesh(geo,MAT.solid);ground.name='Pass hillside';ground.receiveShadow=true;scene.add(ground);
}

export function buildPass(scene:THREE.Scene,obstacles:AABB[]){
  hillside(scene);
  const b=new Builder(),night=new NightBuilder();
  const block=(x:number,z:number,w:number,d:number)=>obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  function sign(name:string,sub:string,x:number,z:number,yaw:number,w=4,color='#135255'){
    const y=h(x,z);
    const panel=signMesh(name,color,'#fff2cf',w,w*.34,sub);
    panel.position.set(x,y+2.1,z);panel.rotation.y=yaw;scene.add(panel);
    for(const side of [-1,1])b.box(.14,2.36,.14,oak,x+Math.cos(yaw)*side*w*.36,y-.18,z-Math.sin(yaw)*side*w*.36);
  }
  sign('PINE PASS','6 BENDS   /   CLOUD PEAK',-253,-13,0,4.7);
  sign('SUNSET VALLEY','LAKE ROAD   /   CLOUD PEAK',-603,-11,0,4.6,'#923f2b');
  for(const {x,z,r,side,index,pass} of bends){
    const point=(a:number,d:number)=>({x:x+side*(r+d)*Math.sin(a),z:z+(r+d)*Math.cos(a)});
    for(let i=0;i<24;i++){
      const a=point(i*Math.PI/24,6.25),c=point((i+1)*Math.PI/24,6.25);
      const px=(a.x+c.x)/2,pz=(a.z+c.z)/2,y=h(px,pz);
      const yaw=-Math.atan2(c.z-a.z,c.x-a.x);
      b.box(.15,1.14,.15,iron,a.x,h(a.x,a.z)-.19,a.z);
      b.box(.19,.15,.19,i%2?cream:0xffaa28,a.x,h(a.x,a.z)+.8,a.z);
      b.box(Math.hypot(c.x-a.x,c.z-a.z)+.04,.29,.12,0xb3b9b3,px,y+.4,pz,{ry:yaw});
      block(a.x,a.z,.22,.22);
      if(i%4===2){
        b.push(px,y,pz,yaw);
        b.box(.95,.79,.11,cream,0,1,0);
        for(const s of [-1,1])for(const k of [-1,1])
          b.box(.48,.18,.025,rust,0,1.39+k*.15,s*.064,{rz:k*.65*side});
        b.pop();
      }
    }
    sign('BEND '+String(pass?13-index:index).padStart(2,'0'),pass?'SUNSET VALLEY':'PINE PASS',x-side*8,z+r-6.7,-side*Math.PI/2,3,pass?'#883d29':'#165b55');
    for(let k=-2;k<=2;k++){
      const px=x+side*(1+k*.95),pz=z+Math.sin(k)*1.35;
      b.sphere(1.55,stone,px,h(px,pz)-.44,pz,{seg:7,sy:1.38});
      if(k===0)spruce(b,px,h(px,pz),pz,1.25);
    }
  }
  // Soft silhouettes on the distant rim. Keep them outside both road corridors.
  for(let i=0;i<18;i++){
    const x=-432+Math.sin(i*2.79)*6,z=-75-i*6.1;
    const radius=Math.min(roadDistance(x,z)-7,10+Math.cos(i*2)*2);
    if(radius>3)relief(b,x,h(x,z)-6,z,radius,13+9*Math.sin(i*4)**2,radius,i%3===1);
  }
  // Terraced pine belts, roadside masonry and an open line of sight at each apex.
  for(let side=0;side<2;side++)for(let i=1;i<=6;i++){
    const xs=passes[side],z=rows[i],lo=Math.min(xs[i],xs[i-1]),hi=Math.max(xs[i],xs[i-1]);
    for(let x=lo+4;x<hi-3;x+=3){
      const a=h(x-1.5,z),c=h(x+1.5,z);
      const yaw=Math.atan((c-a)/3);
      const bridge=i===3&&side===1&&Math.abs(x+544)<24;
      b.box(Math.hypot(3,c-a),bridge?1.5:.55,.31,bridge?iron:stone,x,(a+c)/2-(bridge?1.45:.12),z+5.28,{rz:yaw});
      b.box(3.09,.13,.38,cream,x,(a+c)/2+.42,z+5.28,{rz:yaw});
      if(i<6&&!bridge){
        const pz=(rows[i]+rows[i-1])/2+Math.sin(x)*1.2;
        if(Math.cos(x*.75)>.12)spruce(b,x,h(x,pz)-.48,pz,.82+Math.cos(x)**2*.7);
        else b.sphere(1.6,0x76776a,x,h(x,pz)-.56,pz,{seg:7,sy:1.25});
      }
    }
  }
  for(const side of [-1,1])for(let i=0;i<12;i++){
    const x=side===1?-217:-636,z=-78-i*14;
    relief(b,x,h(x,z)-8,z,17,24+Math.sin(i*7)*9,20);
  }
  // Break up the stone cuts into irregular outcrops with taller pines below.
  for(let i=0;i<6;i++)for(const xs of passes){
    for(let j=0;j<16;j++){
      const x=Math.min(xs[i],xs[i+1])+7+j*(Math.abs(xs[i]-xs[i+1])-14)/15;
      const z=rows[i]-8.5-Math.sin(j*7)*.76;
      const base=h(x,rows[i]),rise=h(x,rows[i+1])-base;
      b.sphere(2.24,j%2?0x736e66:0x878071,x,base-.1,z,{seg:7,rings:5,sx:1.74,sy:.62+rise*.22,sz:.88});
      if(j%3===0)spruce(b,x,base-.1,z+1,1+Math.sin(j)**2*.5);
    }
  }
  // Break up the long summit cut with granite shelves and wind-shaped tree groups.
  for(let i=0;i<62;i++){
    const x=-584+5.1*i,z=-195+Math.sin(i*2.31)*1.3;
    if(roadDistance(x,z)<9)continue;
    const base=h(x,z);
    b.sphere(3.4,i%3?0x817e74:0x777a72,x,base-.8,z,
      {sx:1.23,sy:.85+.55*Math.cos(i)**2,sz:.83,seg:7,rings:5});
    if(i%4!==0&&roadDistance(x,z-2)>8)spruce(b,x,h(x,z-2)-.45,z-2,.84+.57*Math.sin(i)**2);
  }
  // An open-sided stone avalanche gallery with amber lamps on Pine Pass.
  for(let i=0;i<=6;i++){
    const x=-336+i*4,y=h(x,-108);
    for(const s of [-1,1]){
      b.box(.84,6.9,.8,stone,x,y-.3,-108+s*5.7);
      b.box(1.14,.48,1.1,cream,x,y+5.65,-108+s*5.7);
      block(x,-108+s*5.7,.84,.8);
    }
    const slope=Math.atan((h(x+2,-108)-h(x-2,-108))/4);
    b.box(4.13,.7,13,iron,x,y+6.12,-108,{rz:slope});
    b.box(4.13,.35,13.4,0x799052,x,y+6.81,-108,{rz:slope});
    night.halo(x,y+5.86,-108,1.7,0xffca83,.9);
    b.box(.39,.16,2,cream,x,y+5.93,-108);
  }
  // Viaduct across the stream, with a separate gorge below the road mesh.
  for(let i=-2;i<=2;i++){
    const x=-544+i*9,y=h(x,-132);
    for(const s of [-1,1]){
      b.box(1.17,12.65,1.16,stone,x,y-13,-132+s*3.86);
      b.box(.17,1,.17,iron,x,y,-132+s*5.1);
      b.box(9.2,.12,.16,iron,x,y+.9,-132+s*5.1,{rz:Math.atan((h(x+4,-132)-h(x-4,-132))/8)});
    }
  }
  for(const edge of [-1,1]){
    b.box(45,.65,.26,iron,-544,h(-544,-132)-.85,-132+edge*4.78,{rz:Math.atan((h(-522,-132)-h(-566,-132))/44)});
    for(let j=0;j<8;j++){
      const x=-565+j*6;
      if(edge>0)spruce(b,x,h(x,-122)-1.5,-120,1.44);
    }
  }
  const stream=new Builder();
  for(let i=0;i<8;i++)stream.box(.42,12,.33,i%2?0xc6f8f6:0x7acdda,-545+i*.4,h(-545,-132)-11,-138+Math.cos(i)*.25);

  b.box(21,.14,12,0x46929c,-544,h(-544,-132)-9,-132);
  // Timber cottages on the valley side, with chimney pots and warm windows.
  for(let i=0;i<5;i++){
    const x=-601+i*8,z=-40+Math.sin(i*2)*3,y=h(x,z);
    b.box(5.6,3.1,4.7,i%2?0xb16842:0xe6c391,x,y-.1,z);
    for(const s of [-1,1]){
      b.box(3.84,.23,5.6,iron,x+s*1.6,y+3.76,z,{rz:-s*.57});
      b.box(.97,1,.19,teal,x+s*1.63,y+1,z+2.38);
      b.box(.73,.74,.21,cream,x+s*1.63,y+1.13,z+2.4);
      night.halo(x+s*1.63,y+1.5,z+2.55,1,0xffb556);
    }
    b.box(1.11,2.2,.12,oak,x,y,z+2.36);b.box(.55,2,.61,stone,x+1.75,y+3,z);
    block(x,z,5.6,4.7);
  }
  // Broken granite shoulders at the two lower gateways, away from both carriageways.
  for(const x of [-244,-612])for(let i=-4;i<=4;i++){
    const px=x+i*3.8,z=-72+Math.sin(3*i);
    if(roadDistance(px,z)<12)continue;
    relief(b,px,h(px,-60)-1,z,6,8+4*Math.cos(i*4),5.4,false);
    if(roadDistance(px,-68)>8)spruce(b,px,h(px,-60)-.16,-68,1.05+.4*Math.cos(i)**2);
  }
  // Cascade on the uphill side of the viaduct. The lower run disappears
  // into the gorge, while the lip stays visible at driver eye height.
  for(let i=0;i<12;i++){
    const px=-550+i*1.1;
    b.sphere(3.8,i%2?0x726c64:0x6a7469,px,h(px,-132)+3,-141.5,
      {sy:1.8+.55*Math.cos(i*2),sz:.86,seg:7,rings:6});
  }
  for(let i=0;i<12;i++){
    const x=-546+i*.38;
    stream.box(.47,18+Math.cos(i*4)*.63,.46,i%3?0x8fcdde:0xcbf2e9,x,h(-544,-132)-9,-137.78+.19*Math.sin(i*4));
  }
  const falls=stream.mesh(MAT.solid,false);scene.add(falls);
  // Two canvas tents beside a warm stone fire circle above the final bend.
  for(const side of [-1,1]){
    const x=-369+side*4;
    b.fin([[-1.77,0],[1.77,0],[0,2.44]],4,side<0?rust:teal,x,peakY-.09,-217);
    b.fin([[-1,0],[1,0],[0,1.84]],.08,iron,x,peakY,-214.98);
    for(const k of [-1,1])b.box(.09,3,.11,cream,x+.86*k,peakY-.38,-214.91,{rz:k*.62});
    block(x,-217,3.6,4);
  }
  for(let i=0;i<13;i++)b.sphere(.21,stone,-369+.79*Math.cos(i*.49),peakY,-216+.79*Math.sin(i*.49),{seg:6});
  b.cyl(.07,.48,.78,0xff8731,-369,peakY,-216);
  night.halo(-369,peakY+.45,-216,2.1,0xff893d);
  const vista=overlook(scene,b,night,block,sign);
  b.addSpatialMeshes(scene,36);
  scene.add(night.build());
  return (t:number,x:number,z:number)=>{
    falls.position.y=.23*Math.sin(t*11);
    vista(t,x,z);
  };
}


function overlook(scene:THREE.Scene,b:Builder,night:NightBuilder,block:(x:number,z:number,w:number,d:number)=>void,
 sign:(name:string,sub:string,x:number,z:number,yaw:number,w?:number,color?:string)=>void){
  const y=peakY;
  sign('CLOUD PEAK','CITY OVERLOOK   /   SKY CAFÉ',-426,-213,0,6);
  sign('SUNSET VALLEY','DOWN TO FIR LAKE',-456,-215,Math.PI/2,5,'#91392a');
  sign('PINE PASS','DOWN TO EMPIRE STREET',-397,-215,-Math.PI/2,5);
  b.box(65,.15,15,0xb7a990,-426,y-.18,-218.5);
  b.box(27,.18,9,0x505666,-405,y-.19,-216);
  for(let i=0;i<9;i++)b.box(.11,.02,5,cream,-417+i*3,y,-217);
  for(let i=0;i<38;i++)b.box(.57,.08,11, i%2?0xad724a:0xc78a59,-437+i*.58,y-.068,-220.5);
  for(let i=0;i<=11;i++){
    const x=-437+2*i;
    b.box(.07,1.1,.07,iron,x,y,-225.7);
    b.box(.13,.06,.13,cream,x,y+1.1,-225.7);
    if(i%3===0)night.halo(x,y+1.18,-225.7,.43,0xffbb65);
  }
  b.box(22,.07,.12,oak,-426,y+1.05,-225.7);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(22,1,.04),new THREE.MeshBasicMaterial({color:0x6dd9ee,transparent:true,opacity:.21,depthWrite:false}));
  glass.position.set(-426,y+.51,-225.7);scene.add(glass);
  for(const x of [-433,-419]){
    b.box(2.32,.15,.68,oak,x,y+.46,-222);
    for(const k of [-1,1])b.box(.14,.51,.53,iron,x+k*.84,y,-222);
    for(let i=0;i<3;i++)b.box(2.32,.13,.1,oak,x,y+.68+i*.16,-221.68);
    block(x,-222,2.35,.66);
    b.cyl(.06,.16,1.28,iron,x+1.9,y,-224);
    b.cyl(.18,.09,.68,0xe9ac51,x+1.9,y+1.31,-224,{rx:1.76});
  }
  // Alpine garden frames the view without crossing the telescope or bench sightlines.
  for(const side of [-1,1]){
    const x=-426+side*10.4;
    for(const z of [-224,-217]){
      b.box(1.08,.44,2.5,oak,x,y,z);
      b.box(1.14,.1,2.56,iron,x,y+.41,z);
      for(let j=-3;j<=3;j++){
        b.sphere(.34,0x37654f,x,y+.55,z+j*.32,{seg:6});
        b.sphere(.14,j%2?0xdf885e:0xffefbc,x+.18*Math.sin(j),y+.82,z+j*.32,{seg:5});
      }
      block(x,z,1.08,2.5);
    }
    for(let j=0;j<4;j++){
      const px=x+side*(1.8+j*1.36);
      spruce(b,px,y-.3,-225+Math.sin(j),.73+.5*Math.cos(j)**2);
    }
  }
  // Timber café with serving hatch, pitched metal roof and sheltered tables.
  const cx=-450;
  block(cx,-220,10,7);
  b.box(10,3.55,7,oak,cx,y,-220);
  b.fin([[-5,0],[5,0],[0,2.55]],7,oak,cx,y+3.45,-220);
  for(let i=-4;i<=4;i++)b.box(.1,2.38-Math.abs(i)*.47,.15,0xbf8457,cx+i,y+3.51,-216.48);
  for(const s of [-1,1]){
    b.box(6.03,.3,8.8,teal,cx+s*2.65,y+4.67,-220,{rz:-s*.46});
    b.box(6.06,.17,.24,cream,cx+s*2.65,y+4.69,-215.55,{rz:-s*.46});
    for(let j=0;j<3;j++){
      b.box(1.35,2.29,.16,0x325365,cx+s*(1+j*1.46),y+.85,-216.48);
      b.box(1.37,.64,.19,cream,cx+s*(1+j*1.46),y+2.5,-216.47);
    }
    b.box(.24,3.8,.24,iron,cx+s*4.9,y,-216.24);
    night.halo(cx+4*s,y+2.9,-216.2,1.45,0xffbc6c);
  }
  b.box(9,.18,.78,0xe0a45b,cx,y+1,-216.14);
  for(let i=0;i<4;i++)b.cyl(.105,.079,.19,cream,cx+2+i*.36,y+1.18,-216);
  sign('SKY CAFÉ','COFFEE   /   BAKES',cx,-215.85,0,3.55,'#87402b');
  for(const x of [-442,-439]){
    b.cyl(.81,.78,.11,oak,x,y+.85,-220);
    b.cyl(.11,.38,.85,iron,x,y,-220);
    b.cyl(.038,.038,2.75,oak,x,y,-220);
    b.cyl(.18,1.58,.58,x===-442?rust:teal,x,y+2.56,-220,{seg:10});
    for(const k of [-1,1]){
      b.cyl(.39,.31,.14,oak,x,y+.44,-220+k*1.2);
      b.cyl(.085,.28,.45,iron,x,y,-220+k*1.2);
      b.cyl(.095,.07,.18,cream,x+.25,y+.96,-220+k*.52);
    }
    block(x,-220,1.5,1.5);
  }
  for(let i=0;i<30;i++){
    const x=-612+i*12;
    if(x>-464&&x< -358)continue;
    spruce(b,x,y-.35,-217-Math.sin(i)*2,.94+.55*Math.cos(i)**2);
    relief(b,x,y-4,-229,10,10+5*Math.sin(i),8);
  }

  // A distant scale model. Keep the skyline and its traffic out of nearby collision lists.
  const vista=new THREE.Group(),city=new Builder(),glow=new Builder();
  vista.position.set(-426,y-11,-290);
  const mapX=(x:number)=>(x-242)*.127;
  const windowColor=0xffca78;
  city.box(198,.38,95,0x387e9d,0,-.64,0);
  for(let i=0;i<140;i++){
    const x=79*Math.sin(5.3*i),z=16+(i*17%29);
    city.box(.6+Math.cos(i)**2*2,.025,.1,0x76bcc3,x,-.25,z);
  }

  for(let i=-14;i<=14;i++){
    const x=i*4.5;
    relief(city,x,-.69,35+Math.sin(i*.45)*4,9,2+Math.cos(i*5),9,false);
    for(let k=0;k<4;k++)spruce(city,x+k-1.9,1,36+Math.sin(i*.45)*4+Math.sin(i*3+k)*1.5,.32+.25*Math.cos(i+k)**2);
  }
  city.box(118,.38,31,0x6d9173,0,-.49,3);
  city.box(23,.22,5,0xe1bd80,1,-.38,-13);
  for(const z of [-6,1,8]){
    city.box(112,.085,1.34,0x455569,0,-.1,z);
    for(let i=-53;i<54;i+=1.7)glow.box(.11,.08,.08,windowColor,i,0,z+.69);
  }
  for(let x=-50;x<=51;x+=7)city.box(.86,.035,23,0x506573,x,-.079,2);
  for(const shop of BUSINESSES){
    const x=mapX(shop.lotX)+1,z=shop.side==='south'?3:-1;
    city.box(2,.81,1.47,cream,x,-.09,z);
    city.box(2.1,.14,1.55,shop.side==='south'?teal:rust,x,.73,z);
    glow.box(1.8,.23,1.51,windowColor,x,.31,z);
  }
  for(let i=0;i<126;i++){
    const x=(i%42)*2.53-52,z=[-9,-4,5.73][Math.floor(i/42)];
    if(x>25&&z<0||Math.abs(x)<9&&z===-9)continue;
    const size=(.72+Math.sin(i*72)**6*5.8)*(z>0?.45:1);
    const w=1.3+.65*Math.cos(i)**2;
    city.box(w,size,1.6,[0x485d78,0x8194a6,0xc8ad91,0x74859a][i%4],x,-.08,z);
    city.box(w+.09,.13,1.69,cream,x,size-.11,z);
    for(let j=.3;j<size-.12;j+=.51){
      city.box(w+.01,.19,1.62,0x385877,x,j,z);
      if(Math.sin(i+j)>0)glow.box(w*.68,.13,.03,windowColor,x,j,z+.82);
    }
  }
  city.box(24,.1,1.94,iron,37,-.08,-9);
  for(let i=0;i<31;i++)glow.box(.16,.08,.08,0xffe38a,25+i*.79,.03,-8.12);
  city.cyl(.34,.43,3.7,cream,32,0,-6.98);
  city.cyl(.94,.53,.94,iron,32,3.64,-6.98);
  city.torus(1.42,.083,cream,mapX(-69),1.67,3,{seg:24});
  for(let i=0;i<18;i++){
    const a=i*Math.PI/9;
    glow.box(.2,.2,.19,0xffaa55,mapX(-69)+1.45*Math.sin(a),1.62+1.45*Math.cos(a),3);
  }
  // Stagger the skyline in depth and soften the far crags with atmospheric colour.
  const distant=new Builder();
  for(let i=0;i<13;i++){
    const x=-90+i*15;
    relief(distant,x,-4,-39+3*Math.sin(i),20,14+15*Math.cos(i*2.13)**4,16);
  }
  const far=distant.mesh(new THREE.MeshLambertMaterial({vertexColors:true,fog:false}),false);
  const colors=far.geometry.getAttribute('color'),tone=new THREE.Color(),mist=new THREE.Color(0x95b7d4);
  for(let i=0;i<colors.count;i++){
    tone.fromBufferAttribute(colors,i).lerp(mist,.42);
    colors.setXYZ(i,tone.r,tone.g,tone.b);
  }
  vista.add(far);
  for(let i=0;i<19;i++){
    relief(city,-81+i*9,-3,-24-5*Math.cos(i),16,7+8*Math.sin(i*4.3)**4,13,i%3===0);
    relief(city,-78+i*9,-2,-17-3*Math.cos(i),10,4+5*Math.sin(i*7)**4,7,false);
  }
  // The waterfront has a curved strand, a planted quay and three piers.
  for(let i=0;i<84;i++){
    const x=i*1.32-55,z=17+1.9*Math.sin(i*.21);
    city.cyl(2.2,2.2,.22,0xe3bf84,x,-.28,z,{seg:12});
    city.cyl(1.65,1.85,.24,0x66884f,x,-.27,z-.56,{seg:12});
    if(i%5)city.sphere(.49,0x274f43,x,.26,14.7+.51*Math.sin(i),{seg:6});
    if(i%28===7)city.box(.55,.13,7,oak,x,-.1,20);
    if(i%3===1){
      city.box(1.4,.74,1.6,0xc0a282,x,-.09,11);
      city.box(1.55,.18,1.72,teal,x,.65,11);
      glow.box(1.2,.15,.03,windowColor,x,.22,11.82);
    }
  }
  const mat=new THREE.MeshLambertMaterial({vertexColors:true,fog:false});
  const lit=new THREE.MeshBasicMaterial({vertexColors:true,fog:false});
  vista.add(city.mesh(mat,false),glow.mesh(lit,false));
  const plane=new Builder();
  plane.cyl(.15,.19,3.18,cream,0,0,0,{rz:Math.PI/2});
  plane.box(.48,.1,3.15,cream,0,.02,0);
  plane.box(.51,.52,.09,rust,-1.28,0,0);
  const jet=plane.mesh(mat,false);vista.add(jet);
  const cars=Array.from({length:32},(_,i)=>{
    const mini=new Builder();
    mini.box(.53,.21,.28,[rust,cream,teal,0xffbc48][i%4],0,0,0);
    const mesh=mini.mesh(mat,false);vista.add(mesh);return mesh;
  });
  scene.add(vista);
  return (t:number,x:number,z:number)=>{
    vista.visible=z< -186&&Math.abs(x+426)<80;
    if(!vista.visible)return;
    const phase=t%51;
    jet.position.set(-48+phase*2,.37+Math.max(0,36-phase)*.25,-9);
    lit.color.setScalar(.33+nightIntensity.value*1.6);
    cars.forEach((car,i)=>car.position.set(((i*17+t*(1.5+i%3))%106-53)*(i%2?1:-1),.02,1+(i%2?.33:-.33)+(i%3-1)*7));
  };
}
