import {Vector3,MathUtils} from '../evermile/vendor/three.module.js';
const {clamp,damp}=MathUtils;
const focus=new Vector3(),eye=new Vector3(),pan=new Vector3();
let previous='',span=0;
export function frameMatch(camera,ball,settings,state,dt){
  const portrait=camera.aspect<.86;
  if(state==='menu'){
    const t=performance.now()*.00022;
    eye.set(-1.03,.245+.04*Math.sin(t),33.5+.09*Math.cos(t));
    focus.set(0,.063,33.5+(portrait?0:.13*camera.aspect));
    previous=state;
  }else{
    const v=ball.owner?.vel||ball.v;
    const speed=Math.hypot(v.x,v.z);
    const field=settings.camera==='field';
    const wide=settings.camera==='coop',close=settings.camera==='touchline';
    const range=(field?6.6:wide?32:close?11:17)+(settings.zoom-.5)*(field?4:10);
    const desired=Math.max(field?4.6:8,range+clamp((speed-7)*.52,0,10)+
      (portrait?(field?4:10):0)+Math.min(6,ball.p.y*.8));
    const cut=previous==='menu'||!previous||focus.distanceTo(ball.p)>24;
    span=cut?desired:damp(span,desired,desired>span?5:2,dt);
    const target=ball.p.clone();
    target.x+=clamp(v.x*.18,-3,3);
    target.z+=clamp(v.z*.26,-4,4);
    target.y=(field?.79:.65)+Math.min(4,ball.p.y*.46);
    // Critically damped tracking, capped lag for fast passes.
    if(cut){focus.copy(target);pan.setScalar(0);}
    else{
      const w=9,h=Math.exp(-w*dt);
      const delta=focus.clone().sub(target),slope=pan.clone().addScaledVector(delta,w);
      focus.copy(target).addScaledVector(delta.addScaledVector(slope,dt),h);
      pan.addScaledVector(slope,-dt*w).multiplyScalar(h);
    }
    focus.z=clamp(focus.z,ball.p.z-span*.23,ball.p.z+span*.23);
    if(field){
      const rise=Math.max(0,span-7);
      eye.set(focus.x-span*.94,2.05+rise*.53,focus.z-span*.34);
    }else eye.set(focus.x-span,span*(close?.34:wide?.6:.46),focus.z-1.25);
    previous=state;
  }
  camera.position.copy(eye);camera.lookAt(focus);
}

// Close foreground for the low camera. One draw call, tapered grass with
// varied lean, shaded roots and sunlit tips.
export function sidelineGrass(T){
  const positions=[],colors=[];
  let seed=268;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<42000;i++){
    const x=random()*2.8-1.15,z=random()*3+32,h=.012+random()*.019;
    const shade=(.44+random()*.61)*(.32+.68*Math.min(1,Math.hypot(x+.05,z-33.45)*5));
    if(random()>Math.min(1,(1.65-x)*2,(z-32)*3,(35-z)*3))continue;
    positions.push(x,0,z-.002,x,0,z+.002,x+.009*random(),h,z+.013*random()-.004);
    for(const light of [.18,.26,1]){
      const c=shade*light;
      colors.push(c*.19,c*.38,c*.064);
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}
