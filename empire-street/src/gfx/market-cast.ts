import * as T from 'three';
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
    shader.vertexShader='attribute vec3 portrait; attribute vec4 emotion; varying vec4 mood; varying vec3 id; varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      id=portrait; mood=emotion; localPoint=position;
      float front=smoothstep(.07,.17,position.z);
      float cheek=1.-smoothstep(.02,.103,length(vec2(abs(position.x)-.109,position.y+.091)));
      transformed.z+=front*(.012*emotion.y*cheek+emotion.w*smoothstep(.145,.25,position.z));
      transformed.y+=front*.009*emotion.y*cheek;
    `);
    shader.fragmentShader='varying vec4 mood; varying vec3 id; varying vec3 localPoint;\n'+shader.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=localPoint.xy;
      vec2 feature=p;
      float eye=1.-smoothstep(.021,.051,length(vec2(abs(p.x)-.094,p.y*1.32)));
      float brow=(1.-smoothstep(.013,.041,abs(p.y-.076)))*smoothstep(.008,.046,abs(p.x));
      float corner=(1.-smoothstep(.016,.067,abs(p.y+.171)))*smoothstep(.012,.077,abs(p.x));
      feature.x-=.012*mood.x*eye;
      feature.y-=.021*mood.y*corner*(.88+1.8*p.x);
      feature.y-=.023*mood.z*brow*(.9-1.8*p.x);
      feature.y+=.005*mood.y*eye;
      vec2 uv=(vec2(id.x,887.-id.y)+feature*vec2(700.,799.))/vec2(1774.,887.);
      vec3 pigment=texture2D(map,uv).rgb;
      pigment*=1.+.17*eye;
      float glint=length(vec2(abs(feature.x-.008)-.094,feature.y-.008));
      pigment+=vec3(.45,.4,.34)*(1.-smoothstep(.002,.006+fwidth(p.x),glint))*eye;
      float lid=id.z*(1.-smoothstep(.028,.044,abs(p.y)))*(1.-smoothstep(.045,.061,abs(abs(p.x)-.094)));
      vec3 closed=texture2D(map,uv+vec2(0.,-.052)).rgb;
      closed*=.24+.76*smoothstep(.002,.008,abs(p.y+.011-2.7*pow(abs(abs(p.x)-.094),2.)));
      float blend=smoothstep(.078,.167,localPoint.z)*(1.-smoothstep(.129,.178,abs(p.x)))*(1.-smoothstep(.132,.19,p.y))*smoothstep(-.29,-.241,p.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(pigment,closed,lid)*1.17,blend);
    `).replace('#include <opaque_fragment>',`
      outgoingLight=mix(outgoingLight,diffuseColor.rgb,.32);
      #include <opaque_fragment>
    `);
  };
  shared=mat;return mat;
}
export function castHead(){
  const b=new Builder(),g=new T.SphereGeometry(1,32,24),p=g.attributes.position;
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
// Resting smile, brow attitude and nose projection for each portrait.
const traits=[
  [.24,.28,.009],[.56,-.15,-.008],[.36,.36,-.014],[-.21,-.32,.019],
  [.16,.14,.003],[.42,.39,-.007],[.33,.08,0],[.12,.26,-.01]
];
export function faceData(mesh:T.InstancedMesh,i:number,index:number,lid:number,time:number,focus:number,greeting:boolean){
  const [x,y]=centres[index];
  const [smile,brow,nose]=traits[index];
  const glance=Math.sin(time*1.26+.52*Math.sin(time*.9));
  const curious=T.MathUtils.smoothstep(Math.sin(time*1.64),.45,.98);
  mesh.geometry.attributes.emotion.setXYZW(i,
    Math.tanh(glance*3)*(.85-.68*focus),
    greeting?1:smile+.32*Math.sin(time*1.07)-.31*focus,
    greeting?.8:brow+.41*curious-.33*focus,nose);
  mesh.geometry.attributes.portrait.setXYZ(i,x,y,lid);
}
