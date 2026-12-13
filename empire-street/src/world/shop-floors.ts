import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import { bench, plant } from '../gfx/models';
import { CinemaFilm } from '../gfx/cinema-film';
import type { Game } from '../core/game';
import type { Site } from './site';
import type { AABB } from './nav';
import type { UpgradeDef } from '../config/types';

export const floorUpgrade:UpgradeDef = {
  id:'upperFloors', name:'Second floor', desc:'Cinema lounge', icon:'chair',
  effect:'upperFloors', base:25000, growth:4,
};

// One cutaway per level, reused as the player visits different businesses.
function interior(garden:boolean) {
  const group=new THREE.Group(), b=new Builder();
  const wood=0x976443, green=0x28665d, stone=0xfce4c1;
  b.box(8,.32,7,wood,0,-.35,0);
  for(let i=0;i<20;i++) b.box(.395,.03,6.99,i%2?0xc79771:0xd4a27a,-3.8+i*.4,-.03,0);
  b.box(5.4,.016,4.2,garden?0x75a563:0x8c4049,0,0,0);
  if(garden) {
    for(let i=0;i<9;i++){
      const x=(i-4)*.86;
      b.box(.83,.45,.68,stone,x,0,-3.03);
      b.sphere(.45,green,x,.62,-3.03,{seg:8});
      for(let j=0;j<4;j++) b.sphere(.12,j%2?0xff8767:0xffcf59,x+.28*Math.cos(j*2),.98,-3+.26*Math.sin(j*2),{seg:6});
    }
    b.cyl(.88,.94,.36,stone,0,.02,-.7,{seg:18});
    b.cyl(.77,.77,.025,0x43b9c1,0,.38,-.7,{seg:18});
    b.cyl(.16,.26,.64,wood,0,.4,-.7);
    b.cyl(.55,.17,.22,stone,0,1.04,-.7);
    b.sphere(.19,0xe9ab45,0,1.42,-.7);
  } else {
    b.box(8,2.9,.18,green,0,0,-3.4);
    for(let i=-8;i<=8;i++) b.box(.13,2.84,.08,wood,i*.46,0,-3.27);
    b.box(4.7,1.87,.14,0x233144,0,.65,-3.14);
    const tv=new CinemaFilm(4.5);
    tv.scale.y=.8;
    tv.position.set(0,1.59,-3.045);
    group.add(tv);
  }
  for(const side of [-1,1]){
    for(let i=-3;i<=3;i++) b.box(.1,1,.1,wood,side*3.92,0,i);
    b.box(.15,.1,7,stone,side*3.92,.96,0);
    for(const z of [-2.3,2.6]) { plant(b.push(side*3.32,0,z),1.5); b.pop(); }
    bench(b.push(side*2.22,.02,0,-side*Math.PI/2)); b.pop();
    b.box(3,.25,.14,green,side*2.5,0,3.42);
  }
  group.add(b.mesh(MAT.solid,true));
  return group;
}

export class ShopFloors {
  private rooms:THREE.Group[]=[];
  private site?:Site;
  private controls=document.createElement('div');
  private walls:AABB[]=[];
  private last='';
  constructor(private game:Game, layer:HTMLElement) {
    this.controls.className='shop-lift';
    this.controls.hidden=true;
    layer.append(this.controls);
  }
  focus() { return this.rooms.find(room=>room?.visible)?.position; }
  exit() { return this.site?.doorFront(); }
  go(level:number) {
    if(level && !this.game.input.enabled) return;
    const p=this.game.player, site=this.site ?? this.near();
    if(!site || level>Math.min(2,site.upgradeLevel('upperFloors'))) return;
    for(const room of this.rooms) if(room) room.visible=false;
    p.vx=p.vz=0;
    p.bikeSelected=p.cycling=false;
    this.site=level ? site : undefined;
    p.shopExit=level ? {...site.doorFront(),y:0,stride:0} : undefined;
    if(!level) {
      Object.assign(p,site.doorFront(),{y:0});
      return;
    }
    let room=this.rooms[level];
    if(!room) {
      room=this.rooms[level]=interior(level===2);
      this.game.stage.scene.add(room);
    }
    const x=site.x0+site.def.shell.w/2, z=site.doorFront().z+(site.south?1:-1)*6.25;
    const y=level===1?5.4:9.6;
    room.position.set(x,y,z);
    room.visible=true;
    Object.assign(p,{x,y,z:z+2.55,rot:Math.PI});
    this.walls=[];
    const block=(a:number,b:number,c:number,d:number)=>this.walls.push({x0:x+a,x1:x+b,z0:z+c,z1:z+d});
    block(-6,-3.8,-6,6); block(3.8,6,-6,6);
    block(-6,6,-6,level===1?-3:-2.45); block(-6,6,3.28,6);
    for(const s of [-1,1]){
      block(s*2.22-.28,s*2.22+.28,-.82,.82);
      for(const dz of [-2.3,2.6]) block(s*3.32-.38,s*3.32+.38,dz-.36,dz+.36);
    }
    if(level===2) block(-.86,.86,-1.56,.16);
  }
  private near(){
    const p=this.game.player;
    if(p.unavailable || p.rearOccupied || p.kite || p.sitting || p.stack.count || Math.abs(p.y)>.3) return;
    return this.game.sites.find(site=>{
      if(!site.owned || !site.upgradeLevel('upperFloors')) return false;
      const d=site.doorFront();
      return Math.hypot(d.x-p.x,d.z-p.z)<2.1;
    });
  }
  move(dt:number) {
    if(!this.site) return false;
    const g=this.game;
    g.player.move(dt,g.input,g.save.playerUp.playerSpeed??0,this.walls,g.stage.yaw);
    return true;
  }
  update(seconds:number){
    const g=this.game;
    const site=this.site ?? this.near();
    this.controls.hidden=!site || !g.input.enabled;
    if(!site) return;
    const current=this.site ? (g.player.y>8?2:1) : 0;
    if(current===1) (this.rooms[1].children[0] as CinemaFilm).update(seconds%48,0,true);
    const max=Math.min(2,site.upgradeLevel('upperFloors')), key=current+'-'+max;
    if(this.last===key) return;
    this.last=key;
    this.controls.replaceChildren();
    for(let i=0;i<=max;i++){
      if(i===current) continue;
      const btn=document.createElement('button');
      btn.textContent=['↓ Ground','2 · Lounge','3 · Garden'][i];
      btn.onclick=()=>this.go(i);
      this.controls.append(btn);
    }
  }
}
