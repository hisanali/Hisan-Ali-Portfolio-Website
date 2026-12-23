import {tyreSandHeight,BEACH_ACCESSES} from './beach';
import * as THREE from 'three';
import type { Game } from '../core/game';
import { Builder, MAT } from '../gfx/builder';
import { LAMPS } from '../gfx/night';
import { vehicleKind, type HomeCarState } from '../online/home-car';
import { PETROL } from '../config/petrol';
import { CARWASH } from '../config/carwash';

export interface DriveState extends HomeCarState { lights:number }
const LEFT=1, RIGHT=2, BRAKE=4, REVERSE=8, WASH=16;
function service(c:HomeCarState) {
  // Include the curb apron so long vehicles can stop outside occupied bays.
  if(c.z < -9.6 || c.z > 4.65) return '';
  if(c.x>=PETROL.lotX-13 && c.x<=PETROL.lotX-1.5) return 'Fuel';
  if(c.x>=CARWASH.lotX-9 && c.x<=CARWASH.lotX-1.5) return 'Wash';
  return '';
}

export class Dashboard {
  el=document.createElement('div');
  private car?:DriveState;
  private manual=0;
  private auto=0;
  private hold=0;
  private lastHorn=-1000;
  private lastLights=-1;
  private elapsed=0;
  private meter:HTMLElement;
  private action:HTMLButtonElement;
  private arrows:HTMLButtonElement[];
  constructor(private game:Game,layer:HTMLElement){
    this.el.hidden=true;
    this.el.className='drive-panel';
    this.el.innerHTML='<output></output><button title="Left indicator (Z)">←</button><button title="Horn (B)">Horn</button><button title="Right indicator (X)">→</button><button hidden></button>';
    this.meter=this.el.querySelector('output')!;
    const [left,horn,right,action]=this.el.querySelectorAll('button');
    this.arrows=[left,right];
    this.action=action;
    left.onclick=()=>this.indicate(LEFT);
    right.onclick=()=>this.indicate(RIGHT);
    horn.onclick=()=>this.honk();
    action.onclick=()=>{if(this.car && (this.car.fuel??1)<=0 && !service(this.car)) this.car.fuel=.3;};
    layer.append(this.el);
  }
  key(key:string){
    if(!this.car || !this.game.input.enabled) return;
    if(key==='b') this.honk();
    if(key==='z'||key==='x') this.indicate(key==='z'?LEFT:RIGHT);
  }
  private indicate(side:number){
    this.manual=this.manual===side?0:side;
    this.hold=6;
  }
  private honk(){
    const now=performance.now();
    if(!this.car || !this.game.input.enabled || now-this.lastHorn<600) return;
    this.lastHorn=now;
    this.game.audio.unlock();
    this.game.audio.horn();
    this.sync(this.car,true);
  }
  sync(c:DriveState,horn=false,final=false){
    this.game.room?.driveStatus(c.lights,c.fuel??1,c.dirt??0,horn,final);
    this.lastLights=c.lights;
    this.elapsed=0;
  }
  show(c?:DriveState){
    if(this.car===c)return;
    this.el.hidden=!c;
    this.car=c;
    this.hold=this.manual=this.auto=0;
    this.lastLights=-1;
  }
  tick(c:DriveState,dt:number,travel:number,speed:number,turn:number,braking:boolean){
    this.show(c);
    this.hold-=dt;
    if(this.hold<=0) this.manual=this.auto=0;
    if(!this.manual && Math.abs(turn)>.35){
      this.auto=turn>0?RIGHT:LEFT;
      this.hold=.85;
    }
    const side=this.manual||this.auto;
    c.lights=side | (braking?BRAKE:0) | (speed<-.05?REVERSE:0);
    c.fuel=Math.max(0,(c.fuel??1)-travel/1600);
    const sand=tyreSandHeight(c.x,c.z)!==undefined &&
      !BEACH_ACCESSES.some(a=>Math.abs(a.x-c.x)<a.halfWidth);
    c.dirt=THREE.MathUtils.clamp((c.dirt??0)+travel*(sand?1/650:-1/215),0,1);
    const station=service(c);
    const stopped=Math.abs(speed)<.12;
    if(stopped && station==='Fuel') c.fuel=Math.min(1,c.fuel+dt*.28);
    if(stopped && station==='Wash' && c.dirt>0){
      c.lights|=WASH;
      c.dirt=Math.max(0,c.dirt-dt*.29);
    }
    const label=station ? !stopped ? 'Stop · '+station :
      station==='Fuel' ? c.fuel===1?'Tank full':'Filling…' :
      c.dirt===0?'Clean':'Washing…' : c.fuel===0?'Use reserve':'';
    if(this.action.textContent!==label){
      this.action.textContent=label;
      this.action.hidden=!label;
      this.action.disabled=!!station;
    }
    const value='Fuel '+Math.ceil(c.fuel*100)+'%';
    if(this.meter.textContent!==value) this.meter.textContent=value;
    this.meter.classList.toggle('low',c.fuel<.2);
    this.arrows.forEach((button,i)=>button.classList.toggle('lit',side===i+1));
    this.elapsed+=dt;
    if(this.elapsed>=1 || (this.elapsed>=.1 && this.lastLights!==c.lights)) this.sync(c);
  }
}

// Reuse geometry across parked cars. Only lit lenses and accumulated mud are drawn.
const cache=new Map<string,THREE.Group>();
export function fittings(c:HomeCarState){
  const k=vehicleKind(c.bay), kind=k==='taxi'?'car':k;
  const cached=cache.get(kind);
  if(cached) return cached.clone();
  const l=LAMPS[kind], group=new THREE.Group();
  for(const side of [1,-1]){
    const b=new Builder();
    b.box(.14,.115,.045,0xffa014,side*(l.tx+.14),l.ty,l.back-.04);
    b.box(.14,.115,.045,0xffa014,side*(l.hx+.14),l.y,l.front+.04);
    group.add(b.mesh(MAT.glow,false));
  }
  for(const reverse of [false,true]){
    const b=new Builder();
    for(const s of [-1,1]) b.box(.18,.105,.044,reverse?0xf4ffff:0xff2418,s*(l.tx-(reverse ? .17 : 0)),l.ty,l.back-.04);
    group.add(b.mesh(MAT.glow,false));
  }
  const foam=new Builder();
  for(let i=0;i<28;i++) foam.sphere(.065+.045*Math.sin(i*7),i%2?0xd2f6ff:0xffffff,Math.sin(i*13)*.86,.43+(i%6)*.16,Math.cos(i)*1.6);
  group.add(foam.mesh(MAT.glow,false));
  for(let j=0;j<3;j++){
    const mud=new Builder();
    // Fine sand collects along the lower bumper lip.
    for(let i=0;i<36;i++){
      const width=.018+.028*(1+Math.sin(i*71+j));
      mud.box(width,.012+.009*Math.cos(i*7),.006,0xb59c78,
        .68*Math.sin(i*19+j),.30+j*.035+.014*Math.sin(i*5),l.back-.008);
    }
    group.add(mud.mesh(new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.26,depthWrite:false}),false));
  }
  cache.set(kind,group);
  return group.clone();
}
export function drawFittings(group:THREE.Group,c:DriveState,time:number){
  const bits=c.driving?c.lights:0;
  group.visible=!!bits || (c.dirt??0)>.08;
  if(!group.visible)return;
  group.children.forEach((m,i)=>{
    m.visible=i>=5 ? (c.dirt??0)>.08+(i-5)*.32 : !!(bits & (1<<i)) && (i>=2 || time% .76<.4);
    if(i===4 && m.visible)m.position.y=.35+.33*Math.sin(time*8);
  });
}
