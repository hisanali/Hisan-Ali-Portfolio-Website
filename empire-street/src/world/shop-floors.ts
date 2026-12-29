import {lightWorkSurface} from '../gfx/night';
import {ShopDoor,ShopVisitor} from './shop-life';
import {diningDepth,seatGap,ShopBuilding, type Building, foot, levels, middle} from './shop-building';
import * as THREE from 'three';
import {lounge} from './shop-lounge';
import { Builder, MAT, disposeObject } from '../gfx/builder';
import { bench } from '../gfx/models';
import { CinemaFilm } from '../gfx/cinema-film';
import type { Game } from '../core/game';
import type { Site } from './site';
import { resolveCircle, type AABB } from './nav';
import type { UpgradeDef } from '../config/types';
import { roofCentre, upperStyle } from './shop-upper';

export const floorUpgrade:UpgradeDef = {
  id:'upperFloors', name:'Second floor', desc:'Upstairs lounge and dining terrace', icon:'chair',
  effect:'upperFloors', base:25000, growth:4,
};

/** The floor upgrade as one shop offers it: its second floor suits what it sells, and so does the roof above. */
export function floorUpgradeFor(id:string,level:number):UpgradeDef {
  const room=upperStyle(id);
  return level ? {...floorUpgrade,name:'Third floor',desc:room.roofName+' above the '+room.room}
    : {...floorUpgrade,desc:room.blurb};
}

/** What buying the next floor does, for the upgrade row. */
export function floorUpgradeEffect(id:string,level:number){
  const style=upperStyle(id),room=style.room;
  return level ? 'Open the roof: '+style.roofName.toLowerCase()+' above the '+room : 'Open an upstairs '+room+'. Take the stairs inside.';
}

// One cutaway per level, reused as the player visits different businesses.
function interior(garden:boolean,site:Site,building:Building) {
  const group=new THREE.Group(), b=new Builder();
  const green=0x28665d, stone=0xfce4c1;
  // The roof garden is decked in timber whatever the shop keeps on the floor below.
  const upper=building.upper, dining=garden||upper.kind==='dining';
  const wood=dining?0x976443:upper.floor[2];
  const boards=dining?[0xd4a27a,0xc79771]:[upper.floor[1],upper.floor[0]];
  const lip=new Builder();
  const {landing}=building;
  // The incoming stairwell is always on the left in room coordinates.
  for(let i=0;i<20;i++){
    const x=-3.8+i*.4;
    const plank=(from:number,to:number,part=b)=>{
      part.box(.4,.28,to-from,wood,x,-.31,(from+to)/2);
      part.box(.399,.03,to-from,boards[i%2],x,-.03,(from+to)/2);
    };
    if(i>=1&&i<=4){plank(-3.5,middle-landing);plank(middle-foot,3.5,lip);}
    else plank(-3.5,3.5);
  }
  const unit=building.side*building.scale;
  const mid=(site.x0+building.width/2-building.center)/unit;
  const half=building.width/(2*building.scale);
  const back=middle-site.depth;
  if(garden){
    const bulbs=new Builder();
    // The garden walk connects the landing to the shaded seating wings.
    if(site.depth>=10){
      for(let x=mid-half+1.32;x<mid+half-1;x+=.82){
        for(const dz of [-.36,.36])b.box(.78,.035,.68,stone,x,0,-4.39+dz,{r:.016});
      }
      for(let i=0;i<3;i++)b.box(1.22,.032,.59,stone,0,0,-3.19+i*.66);
      const count=Math.max(1,Math.floor((half*2-2)/3.4));
      for(let i=0;i<count;i++){
        const x=mid+(i-(count-1)/2)*3.43,z=back+1.63;
        b.box(2.92,.31,.84,wood,x,0,z,{r:.055});
        b.box(2.78,.18,.76,0xffe5b7,x,.31,z,{r:.06});
        b.box(2.91,.53,.17,green,x,.47,z-.35,{r:.05});
        for(const d of [-1,1]){
          b.box(.47,.44,.21,i%2?0xe9924c:0x48aa9c,x+d*.97,.5,z-.15,{rz:.13*d,r:.06});
          b.cyl(.047,.057,2.54,wood,x+d*1.5,0,z-.4);
        }
        for(let j=-4;j<=4;j++){
          const y=2.31+.015*j*j;
          b.box(.34,.026,.026,0x463937,x+j*.335,y,z-.4,{rz:.09*j});
          if(j%2)bulbs.sphere(.092,0xffda86,x+j*.335,y-.094,z-.4);
        }
      }
    }
    // Extend the walkable roof right to the parapet, around the stair opening.
    b.box(half*2,.19,Math.max(.01,site.depth-7.4),upper.ground[0],mid,-.19,(back-3.5)/2);
    b.box(half*2,.19,.4,wood,mid,-.19,3.7);
    for(const side of [-1,1]){
      const x=mid+side*half;
      const span=Math.abs(x-side*4);
      if(span>.02)b.box(span,.19,7,upper.ground[0],(x+side*4)/2,-.19,0);
      b.box(.17,.65,site.depth,stone,x-side*.09,0,middle-site.depth/2);
      b.box(.21,.09,site.depth,wood,x-side*.09,.65,middle-site.depth/2);
      if(span>3.7){
        const tx=side*(4+span*.53);
        for(let j=0;j<9;j++)b.box(.83,.034,.69,stone,tx,0,3.16-j*.78,{r:.014});
        for(const z of [-1.95,1.98]){
          const tree=x-side*1.39;
          if(!upper.hedge){
            // Bare roofs get a vent stack where a garden has a tree.
            b.box(.84,.7,.84,0x8f9aa5,tree,0,z);
            b.cyl(.3,.36,.5,0xc9d2da,tree,.7,z,{seg:10});
            b.cyl(.4,.3,.12,0x2c343d,tree,1.2,z,{seg:10});
            continue;
          }
          b.cyl(.56,.46,.45,stone,tree,0,z,{seg:10});
          b.cyl(.095,.16,1.19,wood,tree,.44,z);
          for(let j=0;j<6;j++)b.sphere(.46,j%2?green:0x639953,tree+.33*Math.sin(j),1.77+.14*Math.cos(j*2),z+.33*Math.cos(j),{seg:7});
          b.sphere(.59,0x6da755,tree,2.16,z,{seg:8});
        }
      }
      if(span>1.5)for(let i=1;i<site.depth-1;i++){
        b.box(.53,.43,.99,upper.hedge?stone:0xb9bdc0,x-side*.46,0,middle-i);
        if(upper.hedge)b.sphere(.4,i%2?green:0x669550,x-side*.46,.63,middle-i,{seg:7});
      }
    }
    for(const z of [back+.11,3.76]){
      b.box(half*2,.1,.13,wood,mid,.9,z);
      for(let i=0;i<half*2;i+=.48)b.box(.05,.9,.05,green,mid-half+i+.04,0,z);
    }
    for(const s of [-1,1])for(const z of [-1.64,1.74])bulbs.sphere(.16,0xffdc89,s*1.74,.98,z);
    group.add(bulbs.mesh(MAT.glow,false));
    b.box(4.24,.016,4.2,upper.ground[1],0,0,0);
  }
  else if(dining){
    for(const s of [-1,1]){
      b.box(1.58,.012,3.12,0x795331,s*1.31,.004,.36);
      b.box(1.48,.009,3.02,0xffd19a,s*1.31,.016,.36);
      b.box(1.38,.009,2.92,0x28564e,s*1.31,.025,.36);
    }
  }
  for(let i=0;i<=7;i++)b.box(.06,.84,.06,green,-2.17,0,middle-landing+i*(landing-foot)/7);
  b.box(.09,.09,landing-foot+.06,wood,-2.17,.81,middle-(landing+foot)/2);
  if(garden) {
    for(let i=0;i<Math.floor(half*2/.86);i++){
      const x=mid-half+.48+i*.86;
      b.box(.83,.45,.68,upper.hedge?stone:0xb9bdc0,x,0,back+.47);
      if(!upper.hedge)continue;
      b.sphere(.45,green,x,.62,back+.47,{seg:8});
      for(let j=0;j<4;j++) b.sphere(.12,j%2?0xff8767:0xffcf59,x+.28*Math.cos(j*2),.98,back+.5+.26*Math.sin(j*2),{seg:6});
    }
    // The same centrepiece the roof shows from the street.
    const shine=new Builder();
    b.push(0,.02,-.7);shine.push(0,.02,-.7);
    roofCentre(b,shine,upper,site.theme);
    b.pop();shine.pop();
    if(!shine.empty)group.add(shine.mesh(MAT.glow,false));
  } else {
    const dz=7.4-site.depth;
    const bar=new Builder(),barGroup=new THREE.Group();
    lounge(barGroup,bar,site);
    const barMesh=bar.mesh(MAT.solid,true);
    lightWorkSurface(barMesh,0,3,-1.9,6);
    barGroup.add(barMesh);
    barGroup.name='back-wall';
    barGroup.position.z=dz;
    group.add(barGroup);
  }
  if(garden)for(const side of [-1,1]){
    bench(b.push(side*1.68,.02,.33,-side*Math.PI/2)); b.pop();
    for(const z of [-1.64,1.74]){
      b.cyl(.18,.23,.23,stone,side*1.74,0,z);
      b.cyl(.078,.095,.67,green,side*1.74,.23,z);

    }
  }
  const edge=lip.mesh(MAT.solid,true);
  edge.name='stair-edge';
  const room=b.mesh(MAT.solid,true);
  lightWorkSurface(room,garden?mid:0,3,garden?middle-site.depth*.5:0,garden?half+5:9);
  lightWorkSurface(edge,0,3,0,garden?6:9);
  group.add(room,edge);
  return group;
}

export class ShopFloors {
  protected rooms:THREE.Group[]=[];
  protected site?:Site;
  protected buildings=new Map<Site,Building>();
  private doors=new Map<Site,ShopDoor>();
  private visitors=new Map<Site,ShopVisitor>();
  protected level=0;
  protected flight=-1;
  protected shown=0;
  protected rear:AABB[]=[];
  cameraWalls(){return this.site ? this.rear : undefined;}
  protected walls:AABB[]=[];
  protected elapsed=0;
  protected groundBlocks:AABB[]=[];
  keepClear(p:{x:number;z:number}){
    if(!this.site && this.groundBlocks.length)resolveCircle(p,.38,this.groundBlocks);
  }
  /** Whether owned shops get the street's own sliding doors. */
  protected doorways=true;
  constructor(protected game:Game) {}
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
      this.box.max.set(b.site.x0+b.width,b.count===2?levels[2]+2.8:levels[2]+.12,Math.max(end,b.front));
      if(this.ray.intersectBox(this.box,this.hit)&&this.ray.origin.distanceTo(this.hit)<length)b.cutUntil=this.elapsed+.22;
      if(this.elapsed<b.cutUntil){
        b.flights[0].visible=false;
        b.shell.visible=b.balcony.visible=false;
        if(b.flights[1])b.flights[1].visible=false;
      }
    }
  }
  exit() { return this.site?.doorFront(); }
  leaveForTravel(){
    if(!this.site)return;
    const p=this.game.player;
    this.flight=-1;
    this.level=0;
    this.showRoom(this.site,0);
    Object.assign(p,this.site.doorFront(),{sitting:false,vx:0,vz:0,y:0,shopExit:undefined});
    this.site=undefined;
  }
  protected raise(site:Site,count:number):Building{return new ShopBuilding(site,count);}
  protected showRoom(site:Site,level:number){
    this.shown=level;
    this.rear=[];
    for(const r of this.rooms) if(r) r.visible=false;
    if(!level)return;
    const b=this.buildings.get(site)!;
    let room=this.rooms[level];
    const key=[level,site.def.id,site.save.style,b.width,b.center,b.side].join('-');
    if(!room||room.name!==key){
      if(room){room.removeFromParent();disposeObject(room);}
      room=this.rooms[level]=interior(level===2,site,b);
      room.name=key;
      this.game.stage.scene.add(room);
    }
    const x=b.center,z=b.front+b.dir*middle;
    const back=b.front+b.dir*(site.depth-.3);
    this.rear=[{x0:site.x0,x1:site.x0+b.width,z0:back-.12,z1:back+.12}];
    room.position.set(x,levels[level],z);
    room.scale.set((level===1?-1:1)*b.side*b.scale,1,-b.dir);
    for(const child of room.getObjectByName('back-wall')?.children??[])if(child.name==='cinema-film'||child.name==='lounge-sign')
      child.scale.x=Math.sign(room.scale.x*room.scale.z);
    room.getObjectByName('stair-edge')!.visible=this.flight<0;
    room.visible=true;
    this.walls=[];
    const block=(a:number,c:number,d:number,e:number)=>{
      const xs=room.scale.x,zs=room.scale.z;
      this.walls.push({x0:x+Math.min(a*xs,c*xs),x1:x+Math.max(a*xs,c*xs),
        z0:z+Math.min(d*zs,e*zs),z1:z+Math.max(d*zs,e*zs)});
    };
    if(level===1){
      const left=site.x0+.18,right=site.x0+b.width-.18;
      const rail=(x0:number,x1:number,from:number,to:number)=>{
        const a=b.front+b.dir*from,c=b.front+b.dir*to;
        this.walls.push({x0,x1,z0:Math.min(a,c),z1:Math.max(a,c)});
      };
      rail(left-1,left,-1,site.depth+1);rail(right,right+1,-1,site.depth+1);
      rail(left-1,right+1,-1,.2);rail(left-1,right+1,site.depth-.42,site.depth+.6);
      rail(b.center-2.36*b.scale,b.center+2.36*b.scale,site.depth-1.17,site.depth);
      if(site.depth>=10 && b.width>=10){
        for(const side of [-1,1]){
          const sx=site.x0+b.width*.5+side*(b.width*.5-1.62);
          rail(sx-1.03,sx+1.03,site.depth-2.67,site.depth-.7);
        }
      }
      for(const tx of b.tables)rail(b.center+tx-b.upper.hx,b.center+tx+b.upper.hx,diningDepth-b.upper.hz,diningDepth+b.upper.hz);
      if(b.count===2) block(2.26,3.6,middle-b.landing,middle-foot);
    }else{
      const mid=(site.x0+b.width/2-x)/room.scale.x;
      const half=b.width/(2*b.scale), back=middle-site.depth;
      for(const side of [-1,1]){
        const edge=mid+side*half;
        const inset=Math.abs(edge)>5.5 ? .82:.17;
        block(edge-side*inset,edge+side,back-1,4.6);
      }
      block(mid-half,mid+half,back-1,back+(site.depth>=10?2.07:.87));
      for(const side of [-1,1]){
        const x=mid+side*half;
        if(Math.abs(x)>7.7)for(const z of [-1.95,1.98])
          block(x-side*1.39-.45,x-side*1.39+.45,z-.43,z+.43);
      }
      block(mid-half,mid+half,3.68,4.7);
      for(const s of [-1,1])block(s*1.68-.25,s*1.68+.25,-.42,1.08);
      block(-.84,.84,-1.5,.13);
    }
    block(-3.6,-2.15,middle-b.landing,middle-foot);
  }
  isDiner(p:{x:number;y:number;z:number}){
    if(Math.abs(p.y-levels[1])>.05)return false;
    for(const b of this.buildings.values()){
      if(b.upper.seats && Math.abs(Math.abs(b.depth(p.z)-diningDepth)-seatGap)<.05 && b.tables.some(x=>Math.abs(p.x-b.center-x)<.05))return true;
    }
    return false;
  }
  diningSeat(){
    if(!this.site || this.level!==1 || this.flight>=0)return;
    const b=this.buildings.get(this.site)!,g=this.game,p=g.player;
    // Nobody sits down among shelves, machines or racking.
    if(!b.upper.seats)return;
    const row=b.upper.seats==='row';
    let best=1.42,seat;

    for(const table of b.tables)for(const side of [-1,1]){
      if(Math.abs(table)>4 && side===1)continue;
      const x=b.center+table,z=b.front+b.dir*(diningDepth+side*seatGap);
      const distance=Math.hypot(x-p.x,z-p.z);
      if(distance>=best || g.room?.friends.some(f=>Math.hypot(f.x-x,f.z-z,f.y-levels[1])<.35))continue;
      best=distance;
      // Diners face each other across the table; a row of seats faces the screen or the board.
      seat={x,z,rot:(row?-1:side)*b.dir>0?Math.PI:0,sitting:true,vx:0,vz:0,stride:0};
    }
    return seat;
  }
  dine(){
    const p=this.game.player;
    if(p.sitting){
      p.sitting=false;
      const b=this.site&&this.buildings.get(this.site);
      // Step back from a table, but sideways out of a row: its console is right behind.
      if(b?.upper.seats==='row')p.x-=Math.sign(p.x-b.center||1)*.8;
      else p.z-=Math.cos(p.rot)*.79;
      return;
    }
    const seat=this.diningSeat();
    if(seat)Object.assign(p,seat);
  }
  move(dt:number,yaw=this.game.stage.yaw) {
    const g=this.game,p=g.player;
    if(this.site&&p.sitting){
      const taken=g.room?.friends.some(f=>f.sitting && Math.hypot(f.x-p.x,f.z-p.z,f.y-p.y)<.2 && g.room!.numberForActor(f)<g.room!.myNumber);
      if(!taken && Math.hypot(g.input.x,g.input.y)<.1)return true;
      this.dine();
    }
    const forward=-g.input.x*Math.sin(yaw)-g.input.y*Math.cos(yaw), side=Math.abs(g.input.x*Math.cos(yaw)-g.input.y*Math.sin(yaw));
    if(!this.site && (p.unavailable||p.sitting||p.kite||p.rearOccupied||p.cycling))return false;
    for(const b of this.buildings.values()){
      if(this.site && this.site!==b.site) continue;
      const {landing,foot}=b;
      const depth=b.depth(p.z);
      if(this.flight<0){
        if(depth<.42 || depth>landing+1.1 || Math.abs(forward)<Math.max(.35,side))continue;
        const up=forward*b.dir>0, i=up?this.level:this.level-1;
        if(i<0||i>=b.count||Math.abs(p.x-b.x(i))>1.04*b.scale)continue;
        if(up ? depth<foot-.78 || depth>foot+.24 : depth<landing-.22 || depth>landing+.78)continue;
        this.flight=i;
        this.site=b.site;
        p.shopExit={...b.site.doorFront(),y:0,stride:0};
        p.bikeSelected=p.cycling=false;
        p.vx=0;
      }
      const i=this.flight;
      const slope=(levels[i+1]-levels[i])/(landing-foot);
      // Limit speed along the incline and face the flight instead of oscillating
      // between the rail and the requested sideways direction.
      const speed=4.4/Math.hypot(1,slope);
      // Finish the last half-step onto the flat even if the player has
      // already turned across the landing, then return lateral control.
      const exit=depth>=landing-.06 ? b.dir : depth<=foot+.06 ? -b.dir : 0;
      // Turning away at either end steps off the stairs instead of holding on to them.
      const along=exit && side>Math.abs(forward)*1.25 ? exit*.8 : exit && Math.abs(forward)<.15 ? exit*.55 : forward;
      p.vz+=(along*speed-p.vz)*(1-Math.exp(-dt*15));
      p.z+=p.vz*dt;
      p.x+=(b.x(i)-p.x)*(1-Math.exp(-dt*10));
      if(Math.abs(p.vz)>.1){
        const delta=(p.vz<0?Math.PI:0)-p.rot;
        p.rot+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*12));
      }
      p.animate(dt,Math.min(1,Math.abs(p.vz)/speed),3.1);
      const at=b.depth(p.z);
      const t=THREE.MathUtils.clamp((at-foot)/(landing-foot),0,1);
      p.y=THREE.MathUtils.lerp(levels[i],levels[i+1],t);
      const show=i+(t>(this.shown===i ? .60 : .52)?1:0);
      if(show!==this.shown)this.showRoom(b.site,show);
      // Release onto flat ground even when the stick was let go or turned
      // sideways at the final tread. Keep the landing clear of the rail.
      if((at>=landing+.39 && along*b.dir>=0)||(at<=foot-.39 && along*b.dir<=0)){
        p.vz=0;
        this.level=at>=landing?i+1:i;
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
      const building=this.buildings.get(site)!;
      if(building.balcony.visible && Math.abs(g.player.x-building.center)<38)
        v.diners(chars,this.elapsed);
      if(Math.abs(v.x-g.player.x)>42)continue;
      // Only draw visitors on visible slabs or on a visible stair flight.
      const y=v.y;
      if(y>levels[1]+.001 && y<levels[2]-.001){
        if(!building.flights[1]?.visible)continue;
      }else if(y>=levels[2]-.001){
        if(!building.shell.visible && !(this.site===site && this.shown===2))continue;
      }else if(y>=levels[1]-.001){
        if(!building.balcony.visible)continue;
      }else if(y>0){
        if(!building.flights[0].visible)continue;
      }else if(this.site===site && this.shown>0)continue;
      v.draw(chars);
    }
  }
  update(seconds:number,dt=1/60,worldTime=seconds){
    this.elapsed+=dt;
    const g=this.game,p=g.player;
    this.groundBlocks.length=0;
    for(const site of g.sites){
      let door=this.doors.get(site);
      if(!site.owned && door){door.dispose();this.doors.delete(site);door=undefined;}
      if(site.owned && !door && this.doorways){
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
        b=this.raise(site,count);
        this.buildings.set(site,b);
        this.visitors.set(site,new ShopVisitor(b));
        g.stage.scene.add(b.group);
      }
      const visitor=this.visitors.get(site)!;
      visitor.update(worldTime);
      door?.update(g,dt,visitor);
      b.light(g.stage.night,worldTime);
      const under=p.y<4 && Math.abs(p.x-site.x0-b.width/2)<b.width/2+.35 && b.depth(p.z)>-.3 && b.depth(p.z)<site.depth+.4;
      if(under)b.deckCutUntil=this.elapsed+.2;
      b.balcony.visible=(this.site===site ? this.shown===1 : this.elapsed>=b.deckCutUntil);
      this.groundBlocks.push(b.footprint);
      const depth=b.depth(p.z);
      const inside=this.site===site || (p.x>site.x0-.25&&p.x<site.x0+b.width+.25&&depth>-.3&&depth<site.depth+.4);
      if(inside)b.cutUntil=this.elapsed+.22;
      b.shell.visible=!inside;
      if(b.takeaway)b.takeaway.visible=!!site.save.unlocked.takeaway;
      b.flights[0].visible=this.site!==site||this.shown<=1;
      if(b.flights[1]) b.flights[1].visible=b.shell.visible || (this.site===site&&(this.shown>0||this.flight===1));
    }
    const bar=this.shown===1 && this.site && this.rooms[1]?.getObjectByName('back-wall');
    if(bar && this.site){
      const b=this.buildings.get(this.site)!;
      bar.visible=b.depth(g.stage.camera.position.z)<this.site.depth-.4 || b.depth(p.z)<this.site.depth-4;
    }
    if(this.level===1&&this.flight<0) (this.rooms[1]?.getObjectByName('cinema-film') as CinemaFilm|undefined)?.update(seconds%48,0,true);
  }
}
