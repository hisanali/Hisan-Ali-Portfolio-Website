import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {hull} from '../gfx/lily-landing';
import type {Player} from './actors';

// Six identical cycles per game day. Clients derive the launch position from
// the room clock and keep the actual rest anchors safely on the pier.
export class WillowCruise {
  private launch=new THREE.Group();
  private wake=new Builder();
  private foam:THREE.Mesh;
  docked=true;
  remaining=0;
  constructor(scene:THREE.Scene){
    const pier=new Builder();
    for(let i=0;i<19;i++)pier.box(2.55,.095,.31, i%2?0xb97e53:0xc28b61,811,-.15,-17-i*.32);
    for(const x of [809.73,812.27])for(const z of [-17.45,-20,-22.56]){
      pier.cyl(.09,.11,.75,0x6c4836,x,-.14,z);
      pier.cyl(.105,.105,.09,0xffd897,x,.61,z);
    }
    const motor=new Builder();
    motor.box(.45,.51,.38,0x25424b,0,.07,-1.56,{r:.07});
    motor.box(.45,.07,.39,0xf6b464,0,.43,-1.56);
    for(const side of [-1,1])for(let i=0;i<7;i++){
      this.wake.box(.09,.012,.42,0x9edddb,side*(.55+i*.18),.05,-1.5-i*.48,{ry:-side*.35});
    }
    this.foam=this.wake.mesh();
    this.launch.add(hull(),motor.mesh(),this.foam);
    scene.add(pier.mesh(),this.launch);
  }

  update(seconds:number,player:Player,friends:Player[]){
    const t=seconds%40;
    this.docked=t<14;
    this.remaining=Math.ceil((this.docked?14:40)-t);
    this.launch.visible=Math.hypot(player.x-811,player.z+45)<95;
    if(!this.launch.visible)return;
    const u=Math.max(0,(t-14)/26);
    // Ease into the circuit and settle parallel to the jetty at the end.
    const a=2*Math.PI*u-Math.sin(2*Math.PI*u)*.82;
    const rot=Math.atan2(17*Math.cos(a),-19*Math.sin(a));
    const pos=this.launch.position;
    pos.set(811+17*Math.sin(a),-.081+.012*Math.sin(seconds*2.3),-43.6+19*Math.cos(a));
    this.launch.rotation.y=rot;
    this.foam.visible=u>.07&&u<.92;
    const seat=(p:Player)=>{
      const s=p.restSpot;
      if(s?.kind!=='cruise')return;
      const side=s.x-811;
      p.rot=rot;
      p.cabin={x:pos.x+side*Math.cos(rot)-.08*Math.sin(rot),y:pos.y,
        z:pos.z-side*Math.sin(rot)-.08*Math.cos(rot)};
    };
    seat(player);
    friends.forEach(seat);
  }
}
