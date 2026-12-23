import * as THREE from 'three';
import {Builder} from './builder';

// Keep the original neck pivot and hat clearance. Taper the jaw beneath
// the cheekbones and shape a continuous bridge down to the tip of the nose.
export function puppetHead(){
  const b=new Builder();
  b.sphere(.24,0xffffff,0,0,0,{seg:28,rings:20});
  const face=b.geometry(),p=face.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const jaw=THREE.MathUtils.smoothstep(-y,0,.232);
    const nose=Math.exp(-x*x*1000-(y+.046)**2*230);
    const cheek=Math.exp(-((Math.abs(x)-.115)**2)*370-(y+.06)**2*450);
    p.setXYZ(i,x*(.966-.24*jaw),y*1.04,z+(z>0?.049*nose+.015*cheek+.022*jaw:0));
  }
  face.computeVertexNormals();
  b.cyl(.062,.074,.123,0xe3ccc0,0,-.293,0,{seg:10});
  for(const s of [-1,1]){
    b.sphere(.052,0xffe3d8,s*.223,-.02,0,{sx:.58,sy:1.1,seg:8,rings:6});
    b.sphere(.03,0xe39b87,s*.23,-.02,.029,{sx:.53,seg:7,rings:5});
  }
  return {face, trim:b.geometry()};
}

// Transparent pigments over the instance skin colour keep the porcelain
// whites and eye reflections independent of the complexion.
function paint(asleep:boolean,variant:number){
  const c=document.createElement('canvas');c.width=c.height=512;
  const g=c.getContext('2d')!;
  const oval=(x:number,y:number,w:number,h:number,color:string|CanvasGradient)=>{
    g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
  };
  function line(d:string,color:string,w:number){
    g.lineCap='round';g.strokeStyle=color;g.lineWidth=w;g.stroke(new Path2D(d));
  }
  for(const s of [-1,1]){
    g.save();g.translate(256,0);g.scale(s,1);
    const blush=g.createRadialGradient(130,311,2,130,311,70);
    blush.addColorStop(0,'#dc554567');blush.addColorStop(1,'#ec664600');
    oval(130,311,72,64,blush);
    for(let i=0;i<7;i++)oval(82+i*10,302+10*Math.sin(i*8+s),1.6+i%3,2.3,'#76291c77');
    g.translate(variant===1?5:0,s*2);
    line(variant===2?'M49 192 Q91 177 133 198':'M52 191 Q88 166 132 191','#402729',variant===1?7:11);
    if(asleep)line('M42 248 Q86 279 133 242','#39202a',8);
    else{
      const h=variant===2?32:41;
      oval(87,244,50,h+5,'#7d40376b');
      oval(87,248,48,h,'#fff7e9');
      const iris=g.createLinearGradient(0,213,0,286);
      iris.addColorStop(0,'#201a21');iris.addColorStop(.56,['#68402d','#285456','#523034'][variant]);iris.addColorStop(1,'#d08f48');
      oval(83,248,32,h,iris);oval(83,243,20,h*.72,'#201921');
      line(variant===2?'M40 236 Q80 193 135 236':'M39 233 Q81 179 135 233','#321e22',8);
      oval(83-s*12,231,9,10,'white');oval(92,264,4,4,'#ffedcb');
    }
    g.restore();
  }
  oval(256,298,19,14,'#df775c55');
  line('M245 308 Q255 315 267 308','#7f392d77',4);
  line(variant===1?'M210 362 Q258 393 302 360':'M218 365 Q254 385 296 359','#792f30',6);
  line('M240 385 Q258 389 272 383','#ffe0c27a',4);
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

const finishes=new Map<string,THREE.MeshLambertMaterial>();
export function puppetFinish(kind:string){
  const existing=finishes.get(kind);if(existing)return existing;
  const fabric=kind==='cloth';
  const m=new THREE.MeshLambertMaterial({vertexColors:true});
  if(!fabric)m.map=paint(kind==='sleepingHead',kind==='hazelHead'?1:kind==='umberHead'?2:0);
  m.customProgramCacheKey=()=>fabric?'woven':'painted';
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 puppetPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npuppetPos=position;');
    shader.fragmentShader='varying vec3 puppetPos;\n'+shader.fragmentShader.replace('#include <map_fragment>','')
      .replace('#include <color_fragment>','#include <color_fragment>\n'+(fabric?`
        vec2 thread=vec2(puppetPos.x+puppetPos.z,puppetPos.y)*670.;
        float detail=1.-smoothstep(1.,4.,max(fwidth(thread.x),fwidth(thread.y)));
        diffuseColor.rgb*=.94+detail*.145*sin(thread.x+sin(thread.y))*cos(thread.y);
      `:`
        vec4 pigment=texture2D(map,puppetPos.xy*2.+.5);
        diffuseColor.rgb=mix(diffuseColor.rgb,pigment.rgb,pigment.a*smoothstep(.08,.15,puppetPos.z));
      `));
  };
  finishes.set(kind,m);return m;
}
