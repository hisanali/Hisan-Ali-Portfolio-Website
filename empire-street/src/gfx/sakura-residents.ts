import * as THREE from 'three';
import {Builder} from './builder';

const skin=0xffd3b3, boots=0x412a29, trousers=0x343344;
const smooth=THREE.MathUtils.smoothstep;
type Point=[number,number,number];

// Project a painted expression onto the front of a tapered head. Two expressions share the same UVs.
function portrait(closed:boolean,short:boolean){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
  const c=canvas.getContext('2d')!;
  c.fillStyle=short?'#f0b797':'#ffd4b7';c.fillRect(0,0,512,512);
  const stroke=(path:string,tint:string,w:number)=>{
    c.lineCap='round';c.strokeStyle=tint;c.lineWidth=w;c.stroke(new Path2D(path));
  };
  function oval(x:number,y:number,w:number,h:number,color:string|CanvasGradient){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  for(const side of [-1,1]){
    c.save();c.translate(256,0);c.scale(side,1);
    const blush=c.createRadialGradient(129,326,0,129,326,79);
    blush.addColorStop(0,'#f8868088');blush.addColorStop(1,'#ed787400');oval(129,326,79,79,blush);
    stroke('M48 218 Q96 190 151 215','#613b35',8);
    if(closed)stroke('M51 282 Q103 309 151 272','#43252c',9);
    else{
      oval(99,277,49,short?28:37,'#fff5ea');
      const iris=c.createLinearGradient(0,240,0,315);
      iris.addColorStop(0,'#301d26');iris.addColorStop(.64,short?'#43595b':'#844337');iris.addColorStop(1,'#e59651');
      oval(94,276,31,short?29:38,iris);oval(94,271,16,24,'#2c1b27');
      stroke(short?'M46 265 Q101 225 147 260':'M46 267 Q88 209 150 256 L161 249','#35222b',10);
      oval(94-side*12,260,9,10,'white');oval(105,294,4,4,'#fff6ce');
    }
    c.restore();
  }
  stroke('M257 312 L252 330 L261 333','#d08b79',4);
  stroke('M220 375 Q256 397 292 375','#9b5352',5);
  stroke('M244 393 L269 393','#fff1d9',4);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

// Swept, tapered locks follow an ellipsoid crown before curving below the jaw.
function haircut(short:boolean){
  const vertices:number[]=[],colors:number[]=[],indices:number[]=[];
  const base=new THREE.Color(short?0x252435:0x502b2c);
  for(let lock=0;lock<52;lock++){
    const a=lock*Math.PI/26,fringe=Math.cos(a)>.65;
    const phase=Math.sin(lock*83.9);
    const length=fringe?.024+.024*(phase+1):short?.06+.016*phase:.275+.024*phase;
    const offset=vertices.length/3;
    for(let row=0;row<=17;row++)for(let col=0;col<5;col++){
      const t=row/17,c=col/2-1,phi=Math.min(1,t/.68)*(fringe?.98:1.51);
      const k=Math.max(0,(t-.68)/.32);
      const angle=a+.115*(1-t)+.104*c*(1-.97*k**3)+phase*.048*k;
      const swell=.194+.005*phase-.007*c*c+.008*Math.sin(t*5);
      const r=swell*Math.sin(phi)+k*(fringe?.012:short?-.024:.006);
      vertices.push(r*Math.sin(angle)+.021*(1-t),.233*Math.cos(phi)-length*k-.006*c*c,
        r*Math.cos(angle)-.016+.018*k);
      const shine=Math.exp(-(((t-.465+.021*phase)*22)**2));
      const tint=base.clone().multiplyScalar(.88+.21*phase+.19*(1-c*c)+.36*(1-t)+shine*.84);
      colors.push(tint.r,tint.g,tint.b);
      if(row&&col){
        const v=offset+row*5+col;
        indices.push(v-6,v-1,v,v-6,v,v-5);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  return new THREE.Mesh(geo,new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,shininess:22,specular:0x261a1a}));
}

function resident(short:boolean){
  const root=new THREE.Group(),torso=new THREE.Group(),head=new THREE.Group();
  root.add(torso);torso.add(head);head.position.y=1.544;
  const coat=short?0x315364:0xe5ad78,hair=short?0x262231:0x522f32,scarf=short?0xeda754:0xbc2135;
  const body=new Builder();
  body.lathe([[.001,.63],[.261,.63],[.25,.701],[.188,1],[.213,1.235],[.193,1.29],[.085,1.36],[.001,1.37]],coat,0,0,0,{sz:.71,seg:24});
  body.cyl(.075,.072,.153,skin,0,1.305,0);
  body.box(.009,.592,.013,short?0x253846:0xab7655,0,.655,.154,{rx:-.05});
  for(const side of [-1,1]){
    body.box(.086,.114,.03,coat,side*.153,.723,.133,{ry:side*.48,r:.012});
    body.box(.094,.025,.036,short?0x426779:0xf7c391,side*.152,.822,.134,{ry:side*.48});
  }
  for(let k=0;k<4;k++){
    const y=.743+k*.14,z=k===0?.168:k===1?.156:.15;
    if(short)body.sphere(.015,brass,0,y,z);
    else{
      for(const s of [-1,1]){
        body.sphere(.027,0x86523d,s*.084,y,z-.019,{sz:.57});
        body.box(.074,.009,.009,0x6b4735,s*.046,y,z+.002);
      }
      body.capsule(.011,.065,0x6a402d,0,y,z+.011,{rz:.98});
    }
  }
  for(let i=0;i<4;i++)body.torus(.143+.008*Math.sin(i),.042,scarf,0,1.291+i*.028,0,{rx:Math.PI*.5+.065*Math.sin(i*2),sy:.89,seg:24});
  torso.add(body.mesh());
  const faceGeo=new THREE.SphereGeometry(.166,36,28);
  const pos=faceGeo.attributes.position,uv=faceGeo.attributes.uv;
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i)/.166,x=pos.getX(i)/.166,z=pos.getZ(i)/.166;
    pos.setXYZ(i,.166*x*(.7+.3*smooth(y,-.95,0)),.202*y,.165*z+.025*Math.max(0,-y));
    uv.setXY(i,.5+.5*x,.5+.5*y);
  }
  faceGeo.computeVertexNormals();
  const eyes=[portrait(false,short),portrait(true,short)];
  const mat=new THREE.MeshStandardMaterial({map:eyes[0],roughness:.84,emissive:0x381a12,emissiveIntensity:.28});
  head.add(new THREE.Mesh(faceGeo,mat));
  const locks=new Builder();
  locks.dome(.17,hair,0,.006,-.014,1.18,{sy:1.21,seg:28});
  locks.sphere(.162,hair,0,short?.019:-.02,-.05,{sy:short?1.01:1.29,sz:.86,seg:24});
  head.add(haircut(short));
  for(const s of [-1,1])locks.sphere(.028,skin,s*.153,-.031,0,{sy:1.53});
  head.add(locks.mesh());
  const limbs=[-1,1].map(side=>{
    const leg=new THREE.Group(),knee=new THREE.Group(),arm=new THREE.Group(),elbow=new THREE.Group();
    leg.position.set(side*.097,.835,0);knee.position.y=-.38;arm.position.set(side*.206,1.242,0);elbow.position.y=-.285;
    const upper=new Builder(),lower=new Builder(),sleeve=new Builder(),fore=new Builder();
    upper.capsule(.081,.336,trousers,0,-.185,0);
    lower.cyl(.074,.054,.347,trousers,0,-.356,0);
    lower.cyl(.071,.074,.16,boots,0,-.403,0);
    lower.sphere(.079,boots,0,-.384,.035,{sz:1.68,sy:.66});
    lower.box(.151,.032,.24,0x271f27,0,-.446,.035,{r:.016});
    sleeve.capsule(.071,.244,coat,0,-.124,0);
    fore.capsule(.065,.185,coat,0,-.11,0);
    fore.cyl(.068,.065,.048,short?0x254152:0xc99462,0,-.244,0);
    fore.sphere(.043,skin,0,-.291,0,{sy:1.64,sz:.78});
    fore.sphere(.017,skin,-side*.036,-.281,.019,{sy:1.6});
    leg.add(upper.mesh(),knee);knee.add(lower.mesh());arm.add(sleeve.mesh(),elbow);elbow.add(fore.mesh());
    root.add(leg);torso.add(arm);
    return {side,leg,knee,arm,elbow};
  });
  const drink=new Builder();
  drink.cyl(.057,.042,.128,0x9c4034,0,0,0,{seg:18});
  drink.cyl(.061,.062,.014,0xffffe3,0,.128,0,{seg:18});
  drink.cyl(.055,.05,.048,0xf5cda4,0,.041,0);
  const cup=drink.mesh();if(!short)torso.add(cup);
  // Two cloth tails with folded cross sections and a travelling wind wave.
  const cloth=new THREE.PlaneGeometry(1,1,4,20);
  const fabric=new THREE.MeshLambertMaterial({color:scarf,side:THREE.DoubleSide});
  const ribbons=[0,1].map(i=>{const mesh=new THREE.Mesh(i?cloth.clone():cloth,fabric);mesh.frustumCulled=false;torso.add(mesh);return mesh.geometry;});
  const palm=new THREE.Vector3();
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.32,20),new THREE.MeshBasicMaterial({color:0x25182c,transparent:true,opacity:.21,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.scale.y=.53;shadow.position.y=.011;root.add(shadow);
  const fringe=new Builder();
  for(let k=0;k<8;k++)fringe.capsule(.004,.063,scarf,0,(k-3.5)*.016,0,{rz:Math.PI/2,seg:4,rings:1});
  const tassel=fringe.mesh(undefined,false);torso.add(tassel);
  function animate(t:number,pace:number,watch:number,wind:number){
    const stride=t*6.4,breath=Math.sin(t*2.5);
    torso.position.y=.004*breath+.023*pace*Math.abs(Math.cos(stride));
    torso.rotation.y=.075*pace*Math.cos(stride);
    head.rotation.y=watch*.58+.064*Math.sin(t*.93);head.rotation.x=.035*breath+(short?0:.16*(smooth(t%14,3,4.2)-smooth(t%14,5.7,6.7)));
    mat.map=eyes[(t+(short?.84:0))%3.72<.14?1:0];
    for(const {side,leg,knee,arm,elbow} of limbs){
      const swing=side*Math.sin(stride)*pace;
      leg.rotation.x=.41*swing;
      knee.rotation.x=.51*Math.max(0,-side*Math.cos(stride))*pace;
      leg.position.y=.831-(1-Math.cos(leg.rotation.x))*.38-(1-Math.cos(leg.rotation.x+knee.rotation.x))*.4+.054*knee.rotation.x;
      arm.rotation.x=side===-1&&!short?-.405:-.33*swing-.04;
      arm.rotation.z=side*(.096+.022*breath);
      if(side===-1&&!short){
        const lift=smooth(t%14,3,4.2)-smooth(t%14,5.7,6.7);
        arm.rotation.x=-.45-.28*lift;
        elbow.rotation.x=-1.52-.52*lift-.038*breath;
        elbow.rotation.z=.36+.16*lift;
        arm.rotation.z=-.055;
        palm.set(0,-.29,0);
        elbow.updateMatrix();arm.updateMatrix();
        cup.position.copy(palm.applyMatrix4(elbow.matrix).applyMatrix4(arm.matrix));
        cup.position.x+=.045;cup.position.y-=.028;
      }else elbow.rotation.x=-.23;
    }
    ribbons.forEach((geometry,i)=>{
      const p=geometry.attributes.position;
      for(let j=0;j<p.count;j++){
        const u=Math.floor(j/5)/20,v=(j%5)/4-.5,phase=t*4-u*5+i;
        const len=(short?.45:1)*(i?.69:1);
        const x=.1+u*len*(.78+.29*wind),y=1.326-u*len*(.49-.32*wind)+.074*u*Math.sin(phase);
        p.setXYZ(j,x,y+v*.134,-.097-.216*u+.038*Math.sin(phase)*u+.015*Math.cos(v*9));
      }
      if(!i){
        tassel.position.set(p.getX(102)+.017,p.getY(102)-.011,p.getZ(102));
        tassel.rotation.z=0;
      }
      p.needsUpdate=true;geometry.computeVertexNormals();
    });
  }
  return {root,animate};
}
const brass=0xe4bb7b;
export function sakuraResidents(parent:THREE.Group){
  const visitors=[resident(false),resident(true)];
  for(const [i,v] of visitors.entries()){
    v.root.name=i?'Hill commuter':'Sakura neighbour';parent.add(v.root);
    v.root.scale.setScalar(i?1.04:1);
  }
  return (time:number,t:number,train:boolean)=>{
    const wind=train?Math.exp(-((t-11)**2)/7):0;
    const [a,b]=visitors;
    a.root.position.set(-3.51,-.061,-6.35);
    a.root.rotation.y=.13;
    a.animate(time,0,train?Math.tanh(t-10)*Math.exp(-((t-10)**2)/13):0,wind);
    const phase=time*.286;
    b.root.position.set(3.70,-.061,-9.77+4.49*Math.sin(phase));
    b.root.rotation.y=Math.atan2(.085,Math.cos(phase));
    b.animate(time,Math.min(1,Math.abs(Math.cos(phase))*1.25),0,wind);
  };
}
