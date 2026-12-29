import * as T from 'three';
import {CAST_MARKS,FACE_SPREAD,FACE_VERTEX,faceFragment,skinLight} from './face';
import type {Mind} from './mood';
import {Builder} from './builder';
import type {Look} from './characters';

// Texture landmarks in pixels, measured at the eye line. Each instance
// supplies its own atlas centre, complexion and eyelid position.
const centres=[[233,196],[668,196],[1112,193],[1559,192],[234,647],[672,646],[1114,650],[1558,650]];
const skin=[0xd99762,0x88482e,0xf5b583,0xc98959,0xd98b5b,0x90492e,0xfbc39b,0xeaa477];
const hair=[0x43261b,0x291b1c,0xad5222,0x847671,0x47291e,0x291a1a,0xcf7830,0x241c1c];
export function castLook(index:number){
  return {portrait:index,skin:skin[index],hair:hair[index]};
}
export function faceIndex(l:Look){
  if(l.portrait!==undefined)return l.portrait;
  const style=l.hairStyle??0;
  const long=style>=1&&style<=3;
  if((l.skin>>16)<170)return long?5:1;
  if(l.hair===0x9aa0a8&&!long)return 3;
  if(l.skin>=0xf50000)return long?6:2;
  return long?(l.hair%2?4:7):0;
}
let ready=false;
export const castLoaded=()=>ready;
let resolve:()=>void;
export const castReady=new Promise<void>(done=>{resolve=done;});
let shared:T.MeshLambertMaterial|undefined;
export function castMaterial(){
  if(shared)return shared;
  const map=new T.TextureLoader().load(new URL('./market-faces.webp',import.meta.url).href,
    ()=>{ready=true;resolve();},undefined,()=>resolve());
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const mat=new T.MeshLambertMaterial({map});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec4 who, marks, bend; varying vec4 vWho, vMarks;\n'+FACE_VERTEX+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vWho=who; vMarks=marks; ${FACE_SPREAD}
      float front=smoothstep(.07,.17,position.z), smile=play.w;
      float cheek=1.-smoothstep(.02,.103,length(vec2(abs(position.x)-.109,position.y+.091)));
      transformed.z+=front*(.014*smile*cheek+who.z*smoothstep(.145,.25,position.z));
      transformed.y+=front*.010*smile*cheek;
      // The chin goes down with the jaw, and the lips push forward to say "oo".
      transformed.y-=smoothstep(-.02,.10,position.z)*.036*lips.x*(1.-smoothstep(-.245,-.18,position.y))*smoothstep(-.34,-.26,position.y);
      transformed.z+=front*.013*max(0.,lips.w)*(1.-smoothstep(.02,.075,length(vec2(position.x,position.y+.18))));
      // The neck keeps its foot in the collar however the head is turned.
      float foot=1.-smoothstep(-.42,-.29,position.y);
      transformed.xz*=1.-.22*foot; transformed.xyz+=bend.xyz*foot;
      // Nobody is the same on both sides.
      transformed.x+=front*.004*sin(who.w*6.3+position.y*17.); transformed.y+=front*.0035*sin(who.w*9.1)*sign(position.x)*smoothstep(.02,.09,abs(position.x));
    `);
    shader.fragmentShader='varying vec4 vWho, vMarks;\n'+shader.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\n'+faceFragment(CAST_MARKS)).replace('#include <map_fragment>','').replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=vFaceAt.xy;
      float blend=smoothstep(.078,.167,vFaceAt.z)*(1.-smoothstep(.129,.178,abs(p.x)))*(1.-smoothstep(.132,.19,p.y))*smoothstep(-.29,-.241,p.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,facePaint(p)*1.10,blend);
    `);
    skinLight(shader,.24);
  };
  shared=mat;return mat;
}
export function castHead(){
  const b=new Builder(),g=new T.SphereGeometry(1,40,34),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const bump=(cx:number,cy:number,w:number,h:number)=>Math.exp(-(((Math.abs(x)-cx)/w)**2+((y-cy)/h)**2));
    const jaw=T.MathUtils.smoothstep(-y,0,1);
    const nose=.051*bump(0,-.31,.23,.18)+.031*bump(0,-.14,.16,.35);
    p.setXYZ(i,x*.218*(1-.18*jaw),y*(y>0?.239:.286),
      z*.221+.033*jaw+(z>0?nose+.021*bump(.52,-.26,.31,.22)-.012*bump(.42,0,.29,.14):0));
  }
  g.computeVertexNormals();b.custom(g,0xffffff,0,0,0);
  for(const s of [-1,1])b.sphere(.05,0xffffff,s*.212,-.061,.012,{sx:.56,sy:1.27,sz:.61,seg:8,rings:6});
  b.cyl(.069,.086,.22,0xffffff,0,-.403,-.008,{seg:10});
  return b.geometry();
}
// How each face rests: smile, brow attitude and how far the nose projects.
const traits=[
  [.10,.16,.009],[.22,-.10,-.008],[.16,.20,-.014],[-.10,-.18,.019],
  [.08,.08,.003],[.18,.2,-.007],[.14,.05,0],[.05,.14,-.01]
];
// Where the painter put the eyes and the mouth: both irises, the line of the lips and half their width.
const marks=[
  [-.088,.091,-.187,.083],[-.095,.099,-.174,.085],[-.095,.095,-.182,.085],[-.096,.099,-.197,.080],
  [-.091,.097,-.181,.082],[-.097,.103,-.173,.085],[-.099,.101,-.177,.084],[-.101,.101,-.183,.080]
];
const at=(m:T.InstancedMesh,name:string)=>m.geometry.attributes[name] as T.InstancedBufferAttribute;
/** Puts an expression on a face: the first two for every head, the rest for the painted townspeople. */
export function express(mesh:T.InstancedMesh,i:number,m:Mind,index?:number,neck?:T.Vector3){
  const t=index===undefined?undefined:traits[index];
  at(mesh,'play').setXYZW(i,m.eyeX,m.eyeY,m.lid,m.smile+(t?.[0]??0)*(1-Math.min(1,Math.abs(m.smile))));
  at(mesh,'lips').setXYZW(i,m.jaw,m.up+(t?.[1]??0)*.6,m.inner,m.pucker);
  if(index===undefined)return;
  const c=centres[index];at(mesh,'who').setXYZW(i,c[0],c[1],t![2],m.seed);
  const k=marks[index];at(mesh,'marks').setXYZW(i,k[0],k[1],k[2],k[3]);
  at(mesh,'bend').setXYZW(i,neck?.x??0,neck?.y??0,neck?.z??0,0);
}
/** Room for the expressions of `n` faces. */
export function facial(mesh:T.InstancedMesh,n:number,painted:boolean){
  for(const name of painted?['play','lips','who','marks','bend']:['play','lips'])mesh.geometry.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(T.DynamicDrawUsage));
}
