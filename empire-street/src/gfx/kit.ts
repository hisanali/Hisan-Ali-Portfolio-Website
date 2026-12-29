import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from 'three';
import {Builder} from './builder';
import {drape,limb} from './tailoring';
import {FACE_VERTEX,FACE_SPREAD,KIT_MARKS,faceFragment,skinLight} from './face';

export const kitParts=['kitSkin','kitLocks','kitJacket','kitBag','kitScarf','kitCollar','kitUpper','kitLower','kitPalm','kitThigh','kitShin','kitBoot','kitHip','kitNote'] as const;
export type KitPart=typeof kitParts[number];
export const isKit=(s:string):s is KitPart=>kitParts.includes(s as KitPart);

type Point=[number,number,number];
const tan=0xc38237, folded=0xa76527,thread=0xf3c77c,ink=0x2c2525,leather=0x753d27,edge=0xab623b,metal=0xdb9944,knit=0x31424a,skin=0xd58f65;
const smooth=T.MathUtils.smoothstep;
export function cord(b:Builder,pts:Point[],r:number,col:number,tip=1,n=10){
  const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
  const g=new T.TubeGeometry(curve,n,r,5,false);
  if(tip!==1){
    const p=g.attributes.position;
    for(let i=0;i<=n;i++){
      const t=i/n,a=curve.getPointAt(t),k=1-(1-tip)*t**2;
      for(let j=i*6;j<i*6+6;j++)p.setXYZ(j,a.x+(p.getX(j)-a.x)*k,a.y+(p.getY(j)-a.y)*k,a.z+(p.getZ(j)-a.z)*k);
    }
  }
  b.custom(g,col,0,0,0);
}

/** One hand, open and hanging: a palm, four fingers of their own lengths with knuckles, and a thumb. It is curled as it is drawn. */
export function handShape(b:Builder,skin:number,size=1,fine=true){
  const ball=fine?{seg:7,rings:5}:{seg:5,rings:3},turns=fine?6:4;
  const k=size,at=(y:number)=>-.176+(y+.176)*k;
  limb(b,[[at(-.232),0,0],[at(-.229),.010*k,.026*k],[at(-.219),.0145*k,.035*k],[at(-.203),.0185*k,.0355*k],[at(-.188),.021*k,.031*k],[-.172,.0235,.0275],[-.146,.027,.029]],skin,fine?.012:.02,fine?16:10);
  const long=[.061,.068,.063,.049],wide=[.0095,.0098,.0094,.0083];
  for(let i=0;i<4;i++){
    const z=(.0262-i*.0174)*k,out=(1.2-i)*.0035*k,r=wide[i]*k,y=at(-.214),l=long[i]*k;
    cord(b,[[0,y,z],[0,y-l*.5,z+out*.6],[0,y-l,z+out]],r,skin,.80,turns);
    b.sphere(r*1.09,skin,0,y-l*.46,z+out*.55,ball);b.sphere(r*.82,skin,0,y-l,z+out,ball);
  }
  cord(b,[[0,at(-.182),.017*k],[0,at(-.203),.041*k],[0,at(-.234),.053*k]],.0135*k,skin,.78,turns);b.sphere(.0106*k,skin,0,at(-.234),.053*k,ball);
}

// Model the skull as horizontal elliptical sections from chin to crown.
// Coordinates in the artwork are measured along the tilted eye line.
function portrait(){
  const profile=[
    [-.168,.003,.006,.078],[-.16,.034,.037,.064],[-.141,.055,.066,.043],
    [-.098,.087,.095,.016],[-.049,.107,.115,.004],[0,.11,.122,0],
    [.06,.113,.123,-.004],[.105,.098,.105,-.009],[.138,.066,.078,-.018],[.155,.002,.003,-.021]
  ];
  const points=[],uv=[],faces=[],colors=[];
  const rows=78,N=96;
  for(let j=0;j<=rows;j++){
    const y=-.168+.323*j/rows;
    const k=Math.max(1,profile.findIndex(v=>v[0]>=y-1e-6));
    const a=profile[k-1],b=profile[k],f=(y-a[0])/(b[0]-a[0]);
    const at=(i:number)=>a[i]+(b[i]-a[i])*f;
    for(let i=0;i<=N;i++){
      const theta=Math.PI*(2*i/N-1),u=Math.cos(theta),x=at(1)*Math.sin(theta);
      const hill=(cx:number,cy:number,w:number,h:number)=>Math.exp(-(((Math.abs(x)-cx)/w)**2+((y-cy)/h)**2));
      const nose=.029*hill(0,-.058,.018,.017)+.019*hill(0,-.027,.015,.046)+.009*hill(.012,-.064,.013,.011);
      const shape=nose+.011*hill(.061,-.034,.037,.024)-.009*hill(.054,.0,.044,.026)
        +.009*hill(.052,.027,.045,.014)+.009*hill(0,-.108,.042,.01)+.006*hill(0,-.119,.036,.009);
      const z=at(3)+u*at(2)+shape*smooth(u,.1,.55);
      points.push(x,y,z);
      const dx=x*1710+(z-.117)*185-3+hill(.053,0,.041,.025)*15,dy=-y*1720-7*hill(.054,0,.038,.027);
      uv.push((536+.969*dx+.245*dy)/1536,1-(317-.245*dx+.969*dy)/1024);
      colors.push(1,1,1,smooth(u,.46,.72)*(1-smooth(x,.065,.085)*smooth(y,-.045,-.014))*smooth(y,-.163,-.145)*(1-smooth(y,.046,.078)));
      const v=j*(N+1)+i;
      if(i<N&&j<rows)faces.push(v,v+1,v+N+1,v+1,v+N+2,v+N+1);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,4));
  g.setIndex(faces);g.computeVertexNormals();
  // Ears and neck are the same skin as the face, so they take the light with it.
  const more:T.BufferGeometry[]=[g];
  const flesh=(shape:T.BufferGeometry,shade=1)=>{
    const s=shape,n=s.attributes.position.count;
    s.setAttribute('color',new T.Float32BufferAttribute(Array.from({length:n*4},(_,i)=>i%4===3?0:i%4===0?1:shade),4));
    s.setAttribute('uv',new T.Float32BufferAttribute(new Array(n*2).fill(.5),2));more.push(s);
  };
  for(const s of [-1,1]){
    const place=new T.Matrix4().makeRotationFromEuler(new T.Euler(.16,s*-.62,-s*.13)).setPosition(s*.111,-.036,.006);
    const bowl=new T.SphereGeometry(1,16,12).scale(.011,.033,.022).applyMatrix4(place);bowl.computeVertexNormals();flesh(bowl,.93);
    const rim=new T.CatmullRomCurve3(([[0,-.004,.018],[.005,.012,.021],[.007,.030,.012],[.008,.036,-.006],[.007,.024,-.022],[.006,.002,-.024],[.004,-.020,-.014],[.002,-.034,.003],[0,-.030,.014]] as Point[]).map(([x,y,z])=>new T.Vector3(s*x,y,z)));
    flesh(new T.TubeGeometry(rim,30,.0062,8,false).applyMatrix4(place));
    const fold=new T.CatmullRomCurve3(([[.006,.018,-.008],[.010,.006,-.012],[.010,-.010,-.008],[.008,-.016,.004]] as Point[]).map(([x,y,z])=>new T.Vector3(s*x,y,z)));
    flesh(new T.TubeGeometry(fold,12,.0042,6,false).applyMatrix4(place),.97);
    flesh(new T.SphereGeometry(.0095,10,8).scale(.7,1.1,.9).translate(s*.003,-.031,.006).applyMatrix4(place));
  }
  flesh(new T.CylinderGeometry(.049,.057,.17,20,4,true).translate(0,-.222,-.008));
  return mergeGeometries(more)!;
}

function curls(b:Builder){
  let seed=521;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const shades=[0x33201c,0x432a1c,0x573321,0x512a19,0x38201c];
  b.sphere(.135,0x301b15,0,.048,-.049,{sx:1.05,sy:1.12,sz:1.08,seg:24,rings:16});
  function lock(path:Point[],r:number,col:number){
    cord(b,path,r,col,.04,16);
    for(let i=0;i<6;i++){
      const a=i*2.4,d=r*(.81+rand()*.42);
      const strand:Point[]=path.map(([x,y,z],k)=>{
        const offset=d*(1-.7*(k/(path.length-1))**2);
        return [x+offset*Math.cos(a),y+offset*Math.sin(a),z+offset*Math.cos(a+.9)];
      });
      cord(b,strand,i===0?.00065:.0022,i%3===0?0x6b3a22:shades[i%5],.08,13);
    }
  }
  for(let j=0;j<27;j++){
    const a=1.22+j*.148,h=rand()*.055;
    const pt=(t:number,d:number,y:number):Point=>[d*Math.sin(t),y,d*Math.cos(t)-.026];
    lock([[-.026,.16,-.03],pt(a-.21,.123,.123+h),pt(a+.08,.146,.057+h),
      pt(a-.06,.152,.008),pt(a+.18,.125,-.065+h),pt(a+.28,.162,-.061+h)],.022+rand()*.008,shades[j%5]);
  }
  for(const s of [-1,1])for(let j=0;j<7;j++){
    const y=j*.008,z=.104-j*.018;
    lock([[.012,.13,z-.04],[s*.048,.188+y,z-.01],[s*.101,.166+y,z],
      [s*.133,.114+y,z+.012],[s*(.164+y*.63),.116-y,z],[s*.144,.068-y*.56,z+.001],[s*(.16+y*.52),.045-y*.51,z-.01],[s*(.18+y*.44),.071-y*.66,z-.022]],.024,shades[j%5]);
  }
  for(let i=0;i<6;i++){
    const h=i*.008;
    lock([[.053,.14,.037],[.017,.188+h,.075],[-.049,.158+h,.121],
      [-.081,.105+h,.127],[-.147,.082+h,.097],[-.168,.112+h,.047]],.021,shades[i%5]);
  }
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const y=.013*i;
    lock([[.078*s,.16,.05-y],[.153*s,.163+y,.052-y],[.182*s,.104+y,.073-y],
      [.164*s,.064+y,.077-y],[.125*s,.04+y,.077-y],[.146*s,.015+y,.069-y],[.17*s,.037+y,.066-y]],.016,shades[i]);
  }
  for(let i=0;i<26;i++){
    const a=i*2.4,dx=.032*Math.cos(a),dy=.026*Math.sin(a);
    cord(b,[[.06,.144,.05],[-.015,.222+dy,.103],[-.116+dx,.186+dy,.119],
      [-.174+dx,.092+dy,.093],[-.185+dx,.125+dy,.056]],.0011,shades[i%5],.05,18);
  }
  lock([[.024,.179,.069],[-.018,.151,.12],[.008,.102,.136],[-.007,.069,.131],[-.04,.055,.124]],.012,0x45271a);
}

function jacket(b:Builder){
  drape(b,[[-.057,0,0],[-.056,.163,.112],[.019,.167,.116],[.34,.157,.119],[.456,.11,.086],[.46,.061,.065]],knit);
  for(let i=0;i<5;i++)b.cyl(.169,.168,.009,i%2?0x29363d:knit,0,-.05+i*.01,0,{sz:.7,seg:24});
  // Separate folded fronts leave a V over the ribbed sweater.
  const rows=[[0,.196,.14,.18],[.022,.203,.143,.14],[.086,.188,.135,.015],[.21,.17,.132,0],[.305,.184,.138,.018],[.394,.201,.128,.31],[.452,.153,.108,.61],[.477,.071,.067,.77]];
  const p=[],idx=[];
  for(const [y,w,d,gap] of rows)for(let i=0;i<=40;i++){
    const a=gap+(2*Math.PI-2*gap)*i/40;
    const r=1+.022*Math.sin(9*a+y*17);
    p.push(w*r*Math.sin(a),y+.003*Math.sin(a*6),d*r*Math.cos(a));
    const k=p.length/3-1;
    if(k>=41&&i<40)idx.push(k-41,k-40,k,k,k-40,k+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();b.custom(g,tan,0,0,0);
  for(const s of [-1,1]){
    cord(b,rows.map(([y,w,d,gap])=>[s*w*Math.sin(gap),y,d*Math.cos(gap)]),.005,folded);
    b.sphere(.071,tan,s*.18,.379,0,{sx:1.02,sy:.99,sz:1.14,seg:14,rings:8});
    const lapel=new T.BufferGeometry();
    lapel.setAttribute('position',new T.Float32BufferAttribute([
      s*.011,.313,.155,s*.127,.427,.138,s*.195,.385,.095,
      s*.118,.486,.072,s*.054,.469,.111
    ],3));
    lapel.setIndex([0,1,4,1,2,3,1,3,4]);lapel.computeVertexNormals();
    b.custom(lapel,0xe39c48,0,0,0);
    cord(b,[[s*.011,.313,.155],[s*.127,.427,.138],[s*.195,.385,.095]],.005,folded);
    for(let i=0;i<8;i++)b.box(.003,.009,.003,thread,s*(.02+.013*i),.336+.012*i,.154-.002*i,{rz:-s*.76});
    b.box(.097,.093,.026,0xba7630,s*.105,.064,.118,{ry:s*.56,r:.011});
    b.box(.111,.042,.03,tan,s*.105,.138,.134,{ry:s*.52,rz:-s*.12,r:.009});
    b.sphere(.009,metal,s*.103,.153,.151);
    for(let j=0;j<10;j++)b.box(.005,.0017,.003,thread,s*(.055+.009*j),.147-j*.001,.177-j*.005);
  }
  for(let i=0;i<3;i++){
    b.sphere(.017,0x4b2d1f,.012,.092+i*.097,.143,{sz:.43,seg:12});
    b.torus(.013,.002,metal,.012,.092+i*.097,.15);
  }
}

function satchel(b:Builder){
  // The flat strap crosses from the right shoulder to the left hip.
  const path:Point[]=[[-.235,.008,.082],[-.162,.137,.135],[-.02,.284,.186],[.095,.408,.172],[.152,.474,.066],[.147,.470,-.055],[-.02,.288,-.155],[-.194,.115,-.129],[-.24,.014,-.075]];
  const spline=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)));
  const p:number[]=[],idx:number[]=[];
  for(let j=0;j<=48;j++){
    const centre=spline.getPointAt(j/48),dir=spline.getTangentAt(j/48);
    const edgeDir=new T.Vector3(1,0,0).addScaledVector(dir,-dir.x).normalize();
    for(const sign of [-1,1])p.push(...centre.clone().addScaledVector(edgeDir,.032*sign).toArray());
    const k=j*2;
    if(j)idx.push(k-2,k-1,k,k,k-1,k+1);
  }
  const strap=new T.BufferGeometry();
  strap.setAttribute('position',new T.Float32BufferAttribute(p,3));strap.setIndex(idx);strap.computeVertexNormals();
  b.custom(strap,leather,0,0,0);
  for(const sign of [0,1]){
    const side:Point[]=Array.from({length:49},(_,j)=>[p[j*6+3*sign],p[j*6+3*sign+1],p[j*6+3*sign+2]]);
    cord(b,side,.0035,edge,1,48);
  }
  b.push(-.254,-.154,-.012,.57);
  b.box(.121,.207,.246,leather,0,0,0,{r:.025});
  for(const z of [-.115,.115]){
    cord(b,[[.034,.184,z],[.044,.033,z],[-.005,.009,z],[-.045,.029,z],[-.055,.183,z]],.004,edge);
  }
  b.box(.047,.113,.255,edge,-.048,.104,0,{r:.018});
  b.box(.023,.137,.038,0x53291b,-.073,.043,0,{r:.006});
  b.box(.027,.027,.045,metal,-.076,.079,0);
  for(const z of [-.11,.11])for(let j=0;j<8;j++)
    b.box(.004,.008,.003,thread,-.072,.112+j*.012,z);
  b.pop();
}

function scarf(b:Builder){
  b.cyl(.077,.094,.122,knit,0,.432,0,{seg:24});
  // One long scarf wound round three times: each turn sags, thickens and thins as wool does.
  for(let i=0;i<3;i++){
    const loop=new T.CatmullRomCurve3(Array.from({length:14},(_,j)=>{const a=j/14*Math.PI*2,r=.108+i*.006+.004*Math.sin(a*2+i*2);
      return new T.Vector3(r*1.04*Math.sin(a),.502-i*.027+.010*Math.sin(a*3+i*1.7)-.020*Math.cos(a)*(1+.25*i),r*.98*Math.cos(a)+.004);}),true);
    const g=new T.TubeGeometry(loop,56,.027,12,true),p=g.attributes.position;
    for(let j=0;j<=56;j++){const c=loop.getPointAt(j%56/56),k=1+.10*Math.sin(j*.67+i*2)+.05*Math.sin(j*1.9);
      for(let m=0;m<13;m++){const n=j*13+m;p.setXYZ(n,c.x+(p.getX(n)-c.x)*k,c.y+(p.getY(n)-c.y)*k*.92,c.z+(p.getZ(n)-c.z)*k);}}
    g.computeVertexNormals();b.custom(g,i===1?0xe3b583:0x9b4329,0,0,0);
  }
}
// Continuous woven ribbon with a shallow fold at each selvedge.
function scarfTail(b:Builder){
  for(let band=0;band<9;band++){
    const p:number[]=[],faces:number[]=[];
    for(let row=0;row<=4;row++)for(let col=0;col<=8;col++){
      const t=(band+row/4)/9,u=col/8-.5;
      p.push(.063+.124*t+.095*u,.475-.305*t+.032*u,-.117-.171*t+.013*Math.cos(u*6+t*7));
      const i=p.length/3-1;
      if(row&&col)faces.push(i-10,i-1,i,i-10,i,i-9);
    }
    const strip=new T.BufferGeometry();
    strip.setAttribute('position',new T.Float32BufferAttribute(p,3));strip.setIndex(faces);strip.computeVertexNormals();
    b.custom(strip,band%2?0xe6bc89:0x9c4526,0,0,0);
  }
  for(let i=0;i<11;i++){
    const u=i/10-.5;
    cord(b,[[.187+.095*u,.17+.032*u,-.288+.013*Math.cos(u*6+7)],
      [.199+.096*u,.148+.032*u,-.299],[.206+.104*u,.128+.032*u+.008*Math.sin(i),-.31]],.0036,0x9b4329,.65,4);
  }
}
export const kitClothMotion={value:new T.Vector2()};
export function kitGeometry(part:KitPart){
  const b=new Builder();
  switch(part){
    case 'kitSkin':return portrait();
    case 'kitLocks':curls(b);break;
    case 'kitJacket':jacket(b);break;
    case 'kitCollar':scarf(b);break;
    case 'kitScarf':scarfTail(b);break;
    case 'kitBag':satchel(b);break;
    case 'kitHip':
      // The seat of the trousers, wide enough to run into the top of both legs.
      limb(b,[[-.132,0,0],[-.126,.07,.058],[-.104,.140,.086],[-.06,.180,.099],[0,.180,.101],[.06,.170,.098],[.12,.166,.094]],0x514541);
      break;
    case 'kitUpper':
      limb(b,[[-.222,.067,.066],[-.19,.065,.067],[-.12,.063,.069],[-.02,.074,.079],[.024,.070,.070],[.052,.051,.048],[.068,0,0]],tan);
      break;
    case 'kitLower':
      limb(b,[[-.16,.046,.045],[-.13,.050,.050],[-.105,.058,.060],[-.088,.055,.058],[-.05,.058,.060],[0,.0565,.058],[.012,.054,.055]],tan);
      b.cyl(.057,.055,.043,folded,0,-.156,0,{seg:14});
      for(let j=0;j<2;j++)b.torus(.0555,.0055,0xbd7f31,0,-.112+j*.022,0,{rx:1.49+j*.09,ry:.14*j,seg:18,rings:6});
      b.cyl(.041,.039,.039,knit,0,-.182,0);
      b.cyl(.056,.056,.003,thread,0,-.15,0);
      break;
    case 'kitPalm':
      handShape(b,skin,.94);
      break;
    case 'kitThigh':
      limb(b,[[-.262,.0485,.0515],[-.22,.0505,.0555],[-.133,.056,.061],[-.045,.068,.073],[.018,.071,.076],[.047,.05,.055],[.056,0,0]],0x514541,.012);
      break;
    case 'kitShin':
      limb(b,[[-.172,.041,.039],[-.141,.044,.043],[-.11,.043,.042],[-.051,.048,.051],[0,.0485,.0515],[.009,.047,.049]],0x514541,.012);
      b.cyl(.051,.049,.029,0x64524a,0,-.164,0,{seg:14});
      b.cyl(.051,.05,.004,0x302a27,0,-.138,0,{seg:14});
      b.cyl(.03,.032,.067,0xad5026,0,-.215,0);
      break;
    case 'kitBoot':
      b.cyl(.041,.052,.073,leather,0,-.263,0,{seg:14});
      b.cyl(.046,.043,.011,edge,0,-.201,0,{seg:14});
      for(const s of [-1,1])cord(b,[[0,-.213,.052],[s*.04,-.2,.041],[s*.049,-.215,.051],[0,-.215,.055],[s*.039,-.244,.082]],.003,0xd9ad75);
      b.sphere(.058,0x643520,0,-.258,.046,{sz:1.8,sy:.55,seg:16,rings:8});
      b.slab([[-.051,-.057],[.051,-.057],[.061,.109],[.037,.15],[0,.16],[-.043,.143],[-.06,.116]],.018,ink,0,-.30,0);
      for(let j=0;j<5;j++)b.box(.05,.005,.008,0xbd8955,0,-.207-j*.008,.041+j*.014,{rz:j%2?.17:-.17});
      break;
    case 'kitNote':
      b.push(0,-.244,.017);
      b.box(.102,.15,.005,0xffe5bb,0,-.148,0,{rz:.045});
      cord(b,[[-.049,-.005,.004],[0,-.073,.004],[.05,0,.004]],.0015,0xcd9a66);
      b.sphere(.016,0x983719,0,-.073,.005,{sz:.35});b.pop();
  }
  return b.geometry();
}

const finishes=new Map<string,T.MeshLambertMaterial>();
export function kitMaterial(name:KitPart,kind?:'weave'){
  const mode=kind??(name==='kitJacket'||name==='kitUpper'||name==='kitLower'?'felt':name==='kitScarf'?'scarf':name==='kitLocks'?'hair':name==='kitSkin'?'skin':name==='kitThigh'||name==='kitShin'||name==='kitHip'?'check':'wool');
  const cached=finishes.get(mode);if(cached)return cached;
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  if(mode==='skin'){
    const map=new T.TextureLoader().load(new URL('./kit-portrait.webp',import.meta.url).href);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;m.map=map;
  }
  m.customProgramCacheKey=()=>mode;
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 clothPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclothPos=position;');
    shader.fragmentShader='varying vec3 clothPos;\n'+shader.fragmentShader.replace('#include <map_fragment>','')
    .replace('#include <color_fragment>',mode==='skin'?`
      diffuseColor.rgb=mix(vec3(.63,.265,.135),facePaint(vFaceAt.xy)*1.04,vColor.a);
    `:`
      #include <color_fragment>
      vec2 p=vec2(clothPos.x+clothPos.z*.78,clothPos.y);
      float fade=1.-smoothstep(.002,.013,length(fwidth(clothPos)));
      float speck=fract(sin(dot(floor(p*670.),vec2(87.39,34.91)))*1278.55);
      diffuseColor.rgb*=1.+fade*(speck-.5)*.49;
      ${mode==='check'?`
      vec2 grid=abs(fract(p*21.)-.5);
      diffuseColor.rgb+=vec3(.12,.069,.029)*(1.-smoothstep(.008,.053,min(grid.x,grid.y)))*fade;`:''}
    `);
    if(mode==='weave')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      // Knitted wool: columns of stitches close to, soft folds from farther off, and a little fuzz against the light.
      float fuzz=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);
      outgoingLight*=.94+.10*sin(clothPos.y*31.+2.2*sin(clothPos.x*13.+clothPos.z*9.))*smoothstep(-.2,.3,.3-abs(clothPos.y));
      outgoingLight+=diffuseColor.rgb*(.08+.36*fuzz)*vec3(1.06,.97,.9);
      #include <opaque_fragment>
    `).replace('float speck=','float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,.80)*.95; vec2 st=vec2(atan(clothPos.x,clothPos.z*1.3)*22.6,p.y*96.); float purl=abs(fract(st.x)-.5); diffuseColor.rgb*=1.+fade*.20*(cos((st.y+purl*1.1)*6.2832)*.5-smoothstep(.36,.5,purl)); float speck=').replace('(speck-.5)*.49','(speck-.5)*.24');
    if(mode==='felt')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.8);
      outgoingLight+=diffuseColor.rgb*(.12+.43*nap)*vec3(1.1,.94,.84);
      #include <opaque_fragment>
    `);
    if(mode==='scarf'){
      shader.uniforms.clothMotion=kitClothMotion;
      shader.vertexShader='uniform vec2 clothMotion;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float t=clamp((.475-position.y)*3.1,0.,1.);
        float wave=sin(clothMotion.x-5.*t)*t*t;
        transformed.z+=wave*.048*(.24+clothMotion.y);
        transformed.x+=t*t*.031*cos(clothMotion.x*.5-3.*t)*clothMotion.y;
      `);
    }
    if(mode==='skin'){
      shader.vertexShader=FACE_VERTEX+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        ${FACE_SPREAD}
        // The jaw drops and the cheeks rise with what the paint on them does.
        float front=smoothstep(.0,.06,position.z);
        transformed.y-=front*.020*lips.x*(1.-smoothstep(-.150,-.112,position.y));
        float cheek=1.-smoothstep(.01,.055,length(vec2(abs(position.x-.008)-.055,position.y+.066)));
        transformed.z+=front*.006*max(0.,play.w)*cheek; transformed.y+=front*.004*play.w*cheek;`);
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\n'+faceFragment(KIT_MARKS));
      skinLight(shader,.34);
    }
    if(mode==='hair')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float rim=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=vec3(.085,.036,.014)*pow(rim,3.);
      #include <opaque_fragment>
    `);

  };
  if(mode==='skin')m.emissive.setRGB(.008,.003,.001);
  finishes.set(mode,m);return m;
}
