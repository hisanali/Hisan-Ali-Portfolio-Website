import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import { signMesh } from '../gfx/labels';
import { NightBuilder } from '../gfx/night';
import { wheel as w, wheelPhase } from '../config/wheel';
import type { Player } from './actors';
import type { AABB } from './nav';

const navy=0x214054, cream=0xffeed0, gold=0xf9b243;
const colors=[0xe44d47,0x119b9d,0xffab32,0x5667ae,0xea7257,0x17836f,0xb65c88,0x3486af];
const step=2*Math.PI/w.count;

export class SunsetWheel {
  private rotor=new THREE.Group();
  private cars:THREE.Mesh[]=[];
  private group=new THREE.Group();
  boarding=0;
  constructor(scene:THREE.Scene, obstacles:AABB[]) {
    const base=new Builder(), rim=new Builder(), lamps=new NightBuilder();
    this.group.position.set(w.x,0,w.z);
    scene.add(this.group);
    base.box(19,.16,13,0xe1c299,0,-.145,2.5);
    for(let i=-8;i<=8;i++) base.box(.95,.025,4.1,i%2?0xc28b61:0xcf9a70,i,.016,3);
    for(let i=0;i<18;i++){
      const x=-17+2*i,z=-12-3*Math.sin(i*5);
      if(w.x+x>=-62)continue; // leave the Pine Ridge junction clear
      base.cyl(.18,.26,2.3,0x74563f,x,-.17,z);
      for(let j=0;j<3;j++) base.cyl(.08,1.7-j*.3,2.6,[0x22584c,0x34775b,0x549861][j],x,1+j*1.1+Math.sin(i),z,{seg:8});
      obstacles.push({x0:w.x+x-.22,x1:w.x+x+.22,z0:w.z+z-.22,z1:w.z+z+.22});
    }
    for(const side of [-1,1]){
      base.box(.16,2.9,.16,navy,side*2.45,0,4.7);
      base.box(.52,.52,.52,cream,side*2.45,2.87,4.7);
      base.cyl(.05,.44,.28,navy,side*2.45,3.39,4.7,{seg:4});
      lamps.halo(side*2.45,3.12,4.7,.55,0xffcc76,.8);
      for(let i=0;i<4;i++){
        const x=side*(3.15+i*1.48);
        base.box(1.38,.49,.82,navy,x,.04,4.66,{r:.08});
        for(const dx of [-.38,0,.38]){
          base.sphere(.41,0x37836b,x+dx,.68,4.66,{seg:8,rings:5});
          base.sphere(.15,i%2?gold:0xff8485,x+dx,.99,4.81,{seg:7});
        }
      }
      for(const z of [-3.5,-2.65]){
        base.box(.38,9.14,.39,navy,side*1.77,-.28,z,{rz:side*.41});
        base.box(1.13,.5,1.1,cream,side*3.55,0,z);
      }
      for(const r of [w.radius,w.radius-.48,1.22])
        rim.torus(r,.095,side>0?cream:navy,0,0,.55*side,{seg:64});
    }
    base.box(4.34,1.03,.21,navy,0,2.4,4.7,{r:.09});
    const sign=signMesh('SUNSET WHEEL','#193949','#ffe1a0',4.14,.9,'TWO SEATS PER CABIN');
    sign.position.set(0,2.92,4.82);
    this.group.add(sign,base.mesh(MAT.solid,true),lamps.build());
    this.rotor.position.set(0,w.hub,-1.62);
    this.group.add(this.rotor);
    for(let i=0;i<w.count;i++){
      const a=i*step, x=Math.sin(a)*w.radius, y=-Math.cos(a)*w.radius;
      for(const side of [-1,1]){
        rim.box(.104,w.radius,.105,cream,x/2,y/2-w.radius/2,side*.55,{rz:a});
        const f=a+step;
        rim.box(.068,2*w.radius*Math.sin(step/2),.068,gold,(x+w.radius*Math.sin(f))/2,
          (y-w.radius*Math.cos(f))/2-w.radius*Math.sin(step/2),side*.55,{rz:a+step/2-Math.PI/2});
      }
      rim.cyl(.12,.12,2.82,gold,x,y-1.41,.79,{rx:Math.PI/2});
      for(let j=0;j<5;j++){
        const f=a+j*step/5;
        rim.sphere(.118,j%2?gold:0xfff5cf,6.16*Math.sin(f),-6.16*Math.cos(f),.58,{seg:7});
      }
      const b=new Builder(), dye=colors[i];
      b.box(2.24,.23,1.35,dye,0,-1.68,0,{r:.085});
      b.box(2.08,.37,.62,navy,0,-1.45,-.19,{r:.075});
      b.box(2.05,.55,.12,dye,0,-1.12,-.48);
      b.box(2.2,.39,.095,dye,0,-1.48,.61,{r:.04});
      b.box(2.2,.072,.072,cream,0,-.84,.61);
      for(const side of [-1,1]){
        b.box(.086,1.58,.1,navy,side*1.04,-1.55,0);
        b.box(.09,.61,1.24,dye,side*1.04,-1.53,0);
        b.box(.06,.64,.06,cream,side*1.04,-1.48,.6);
      }
      b.box(2.35,.13,.6,dye,0,.29,-.33,{r:.06});
      b.box(2.28,.076,.59,cream,0,.215,-.33);
      const car=b.mesh(MAT.solid,true);
      this.group.add(car);
      this.cars.push(car);
    }
    rim.cyl(.88,.88,3.35,navy,0,-1.675,-.68,{rx:Math.PI/2});
    rim.cyl(.63,.63,.12,gold,0,-.06,1.03,{rx:Math.PI/2});
    this.rotor.add(rim.mesh(MAT.solid,true));
    obstacles.push({x0:w.x-7.7,x1:w.x+7.7,z0:w.z-4.1,z1:w.z+.83});
    for(const side of [-1,1]) obstacles.push({x0:w.x+(side<0?-8.4:2.3),x1:w.x+(side<0?-2.3:8.4),z0:w.z+4.2,z1:w.z+5.12});
  }
  update(seconds:number,player:Player,friends:Player[]) {
    const phase=wheelPhase(seconds);
    this.boarding=Math.round(phase)%w.count;
    this.group.visible=Math.abs(player.x-w.x)<65;
    this.rotor.rotation.z=-phase*step;
    for(let i=0;i<w.count;i++){
      const angle=(i-phase)*step;
      this.cars[i].position.set(w.radius*Math.sin(angle),w.hub-w.radius*Math.cos(angle),0);
    }
    this.place(player);
    for(const f of friends) this.place(f);
  }
  private place(p:Player) {
    const seat=p.restSpot;
    if(seat?.kind!=='wheel'){ p.cabin=undefined; return; }
    const car=this.cars[Number(seat.group.slice(6))];
    p.cabin={x:seat.x+car.position.x,y:car.position.y-1.52,z:w.z-.11};
  }
}
