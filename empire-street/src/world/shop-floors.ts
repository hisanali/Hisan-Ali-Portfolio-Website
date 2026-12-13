import {lightWorkSurface} from '../gfx/night';
import {ShopDoor,ShopVisitor} from './shop-life';
import {ShopBuilding, foot, landing, levels, middle} from './shop-building';
import * as THREE from 'three';
import {lounge} from './shop-lounge';
import { Builder, MAT, disposeObject } from '../gfx/builder';
import { bench } from '../gfx/models';
import { CinemaFilm } from '../gfx/cinema-film';
import type { Game } from '../core/game';
import type { Site } from './site';
import { resolveCircle, type AABB } from './nav';
import type { UpgradeDef } from '../config/types';

export const floorUpgrade:UpgradeDef = {
  id:'upperFloors', name:'Second floor', desc:'Upstairs lounge and balcony', icon:'chair',
  effect:'upperFloors', base:25000, growth:4,
};

// One cutaway per level, reused as the player visits different businesses.
function interior(garden:boolean,site:Site) {
  const group=new THREE.Group(), b=new Builder();
  const wood=0x976443, green=0x28665d, stone=0xfce4c1;
  const lip=new Builder();
  // The incoming stairwell is always on the left in room coordinates.
  for(let i=0;i<20;i++){
    const x=-3.8+i*.4;
    const plank=(from:number,to:number,part=b)=>{
      part.box(.4,.28,to-from,wood,x,-.31,(from+to)/2);
      part.box(.399,.03,to-from,i%2?0xc79771:0xd4a27a,x,-.03,(from+to)/2);
    };
    if(i>=1&&i<=4){plank(-3.5,middle-landing);plank(middle-foot,3.5,lip);}
    else plank(-3.5,3.5);
  }
  b.box(4.24,.016,4.2,garden?0x75a563:site.theme.wallTrim,0,0,0);
  for(let i=0;i<6;i++)b.box(.06,.84,.06,green,-2.17,0,-1.1+i*.7);
  b.box(.09,.09,3.64,wood,-2.17,.81,.65);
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
    lounge(group,b,site);
  }
  for(const side of [-1,1]){
    for(let i=-3;i<=3;i++) b.box(.1,1,.1,wood,side*3.92,0,i);
    b.box(.15,.1,7,stone,side*3.92,.96,0);

    if(garden){bench(b.push(side*1.68,.02,.33,-side*Math.PI/2)); b.pop();}
    (side<0?lip:b).box(3,.25,.14,green,side*2.5,0,3.42);
  }
  const edge=lip.mesh(MAT.solid,true);
  edge.name='stair-edge';
  const room=b.mesh(MAT.solid,true);
  lightWorkSurface(room,0,3,0,garden?6:9);
  lightWorkSurface(edge,0,3,0,garden?6:9);
  group.add(room,edge);
  return group;
}

export class ShopFloors {
  private rooms:THREE.Group[]=[];
  private site?:Site;
  private buildings=new Map<Site,ShopBuilding>();
  private doors=new Map<Site,ShopDoor>();
  private visitors=new Map<Site,ShopVisitor>();
  private level=0;
  private flight=-1;
  private stairYaw=0;
  private targetPoint=new THREE.Vector3();
  private target=new THREE.Vector3();
  private walls:AABB[]=[];
  private waitForTurn=0;
  private groundBlocks:AABB[]=[];
  keepClear(p:{x:number;z:number}){
    if(!this.site && this.groundBlocks.length)resolveCircle(p,.38,this.groundBlocks);
  }
  constructor(private game:Game) {}
  private ray=new THREE.Ray();
  private box=new THREE.Box3();
  private hit=new THREE.Vector3();
  // Cut away a neighbouring building only when it blocks the line of sight.
  visibility(){
    const {player:p,stage}=this.game;
    this.ray.origin.set(p.x,p.y+1,p.z);
    this.ray.direction.subVectors(stage.camera.position,this.ray.origin);
    const length=this.ray.direction.length();
    this.ray.direction.normalize();
    for(const b of this.buildings.values()){
      if(!b.shell.visible || Math.abs(b.center-p.x)>b.width+length)continue;
      const end=b.front+b.dir*b.site.depth;
      this.box.min.set(b.site.x0,0,Math.min(end,b.front));
      this.box.max.set(b.site.x0+b.width,b.count===2?12.4:9.72,Math.max(end,b.front));
      if(this.ray.intersectBox(this.box,this.hit)&&this.ray.origin.distanceTo(this.hit)<length)b.shell.visible=false;
    }
  }
  get reversed(){return !!this.site?.south;}
  focus() {
    const p=this.game.player;
    if(this.flight>=0) return this.target.set(p.x,p.y,p.z);
    const room=this.rooms[this.level].position;
    const b=this.buildings.get(this.site!)!;
    if(this.level===1 && b.depth(p.z)<2){
      const mix=THREE.MathUtils.smoothstep(2-b.depth(p.z),0,2.5);
      return this.target.copy(room).lerp(this.targetPoint.set(p.x,p.y,p.z-b.dir*2.8),mix);
    }
    return room;
  }
  exit() { return this.site?.doorFront(); }
  leaveForTravel(){
    if(!this.site)return;
    const p=this.game.player;
    this.flight=-1;
    this.level=this.waitForTurn=0;
    this.showRoom(this.site,0);
    Object.assign(p,this.site.doorFront(),{vx:0,vz:0,y:0,shopExit:undefined});
    this.site=undefined;
  }
  private showRoom(site:Site,level:number){
    for(const r of this.rooms) if(r) r.visible=false;
    if(!level)return;
    const b=this.buildings.get(site)!;
    let room=this.rooms[level];
    const key=level===2?'garden':site.def.id+'-'+site.save.style;
    if(!room||room.name!==key){
      if(room){room.removeFromParent();disposeObject(room);}
      room=this.rooms[level]=interior(level===2,site);
      room.name=key;
      this.game.stage.scene.add(room);
    }
    const x=b.center,z=b.front+b.dir*middle;
    room.position.set(x,levels[level],z);
    room.scale.set((level===1?-1:1)*b.side*b.scale,1,-b.dir);
    for(const child of room.children)if(child.name==='cinema-film'||child.name==='lounge-sign')
      child.scale.x=Math.sign(room.scale.x*room.scale.z);
    room.getObjectByName('stair-edge')!.visible=this.flight<0;
    room.visible=true;
    this.walls=[];
    const block=(a:number,c:number,d:number,e:number)=>{
      const xs=room.scale.x,zs=room.scale.z;
      this.walls.push({x0:x+Math.min(a*xs,c*xs),x1:x+Math.max(a*xs,c*xs),
        z0:z+Math.min(d*zs,e*zs),z1:z+Math.max(d*zs,e*zs)});
    };
    block(-6,-3.88,-6,6); block(3.88,6,-6,6);
    block(-6,6,-6,level===1?-3:-2.55);
    if(level===1){
      block(-6,-.98,3.36,4.08);block(.98,6,3.36,4.08);
      block(-6,-1.33,4.08,6);block(1.33,6,4.08,6);
      block(-6,6,5.63,8);
    }else block(-6,6,3.36,6);
    block(-3.6,-2.15,-1.13,2.43);
    if(level===1 && b.count===2) block(2.26,3.6,-1.13,2.43);
    for(const s of [-1,1]){
      block(s*1.68-.25,s*1.68+.25,-.42,1.08);
      if(level===1&&['burger','pizza','noodles','coffee','boba','icecream','bakery','cinema','hotel'].includes(site.def.id))
        block(s*1.03-.29,s*1.03+.29,.04,.64);

    }
    if(level===2) block(-.84,.84,-1.5,.13);
  }
  move(dt:number) {
    const g=this.game,p=g.player;
    // When the cutaway faces the opposite way, a held key must not immediately send the player back down.
    if(this.waitForTurn){
      if(this.waitForTurn*g.input.y>.1) return true;
      this.waitForTurn=0;
    }
    const yaw=this.flight>=0?this.stairYaw:g.stage.walkYaw(g.input.x,g.input.y);
    const forward=-g.input.x*Math.sin(yaw)-g.input.y*Math.cos(yaw);
    if(!this.site && (p.unavailable||p.sitting||p.kite||p.rearOccupied||p.cycling))return false;
    for(const b of this.buildings.values()){
      if(this.site && this.site!==b.site) continue;
      const depth=b.depth(p.z);
      if(this.flight<0){
        if(depth<.42 || depth>landing+1.1 || Math.abs(forward)<.35)continue;
        const up=forward*b.dir>0, i=up?this.level:this.level-1;
        if(i<0||i>=b.count||Math.abs(p.x-b.x(i))>.71*b.scale)continue;
        if(up ? depth<foot-.56 || depth>foot+.24 : depth<landing-.22 || depth>landing+.56)continue;
        this.flight=i;
        this.stairYaw=yaw;
        this.site=b.site;
        p.shopExit={...b.site.doorFront(),y:0,stride:0};
        p.bikeSelected=p.cycling=false;
        p.vx=p.vz=0;
        this.showRoom(b.site,i+1);
      }
      const i=this.flight;
      if(Math.abs(forward)<.02 && Math.abs(g.input.x)+Math.abs(g.input.y)<.02) this.stairYaw=g.stage.yaw;
      p.move(dt,g.input,g.save.playerUp.playerSpeed??0,[],yaw);
      p.x=THREE.MathUtils.lerp(p.x-p.vx*dt,b.x(i),1-Math.exp(-dt*18));
      p.vx=0;
      const at=b.depth(p.z);
      const t=THREE.MathUtils.clamp((at-foot)/(landing-foot),0,1);
      p.y=THREE.MathUtils.lerp(levels[i],levels[i+1],t);
      if((at>=landing+.39 && forward*b.dir>0)||(at<=foot-.42 && forward*b.dir<0)){
        this.level=at>=landing?i+1:i;
        if(Math.cos(yaw-g.stage.yaw)<0){
          this.waitForTurn=Math.sign(g.input.y);
          p.vx=p.vz=0;
        }
        this.flight=-1;
        this.showRoom(b.site,this.level);
        if(!this.level){this.site=undefined;p.shopExit=undefined;}
      }
      return true;
    }
    if(!this.site)return false;
    p.move(dt,g.input,g.save.playerUp.playerSpeed??0,this.walls,yaw);
    return true;
  }
  drawVisitors(chars:import('../gfx/characters').CharacterRenderer){
    const g=this.game;
    for(const [site,v] of this.visitors){
      if(Math.abs(v.x-g.player.x)>42)continue;
      if(this.site===site && this.flight<0 && Math.abs(v.y-g.player.y)>2.5)continue;
      if(this.site!==site && v.y>2 && !this.buildings.get(site)?.shell.visible)continue;
      v.draw(chars);
    }
  }
  update(seconds:number,dt=1/60,worldTime=seconds){
    const g=this.game,p=g.player;
    this.groundBlocks.length=0;
    for(const site of g.sites){
      let door=this.doors.get(site);
      if(!site.owned && door){door.dispose();this.doors.delete(site);door=undefined;}
      if(site.owned && !door){
        door=new ShopDoor(site);
        this.doors.set(site,door);
        g.stage.scene.add(door.group);
      }
      const count=site.owned?Math.min(2,site.upgradeLevel('upperFloors')):0;
      let b=this.buildings.get(site);
      if(b&&(b.count!==count||b.width!==site.width||b.style!==site.save.style || (b.layout!==site.obstacles && this.site!==site))){
        b.dispose();this.buildings.delete(site);this.visitors.delete(site);b=undefined;
      }
      if(!count){door?.update(g,dt);continue;}
      if(!b){
        b=new ShopBuilding(site,count);
        this.buildings.set(site,b);
        this.visitors.set(site,new ShopVisitor(b));
        g.stage.scene.add(b.group);
      }
      const visitor=this.visitors.get(site)!;
      visitor.update(worldTime);
      door?.update(g,dt,visitor);
      b.light(g.stage.night,worldTime);
      b.balcony.visible=this.site!==site||this.level<2;
      this.groundBlocks.push(b.footprint);
      const depth=b.depth(p.z);
      const inside=this.site===site || (p.x>site.x0-.25&&p.x<site.x0+b.width+.25&&depth>-.3&&depth<site.depth+.4);
      b.shell.visible=!inside;
      b.flights[0].visible=this.site!==site||this.level<=1||this.flight===0;
      if(b.flights[1]) b.flights[1].visible=this.site===site&&(this.level>0||this.flight===1);
    }
    if(this.level===1&&this.flight<0) (this.rooms[1].getObjectByName('cinema-film') as CinemaFilm|undefined)?.update(seconds%48,0,true);
  }
}
