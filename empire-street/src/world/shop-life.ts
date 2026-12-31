import {storefront} from '../gfx/shop-architecture';
import * as THREE from 'three';
import {Builder,MAT,disposeObject} from '../gfx/builder';
import {randomLook,type CharacterRenderer,type Look,type Pose} from '../gfx/characters';
import type {DeedName} from '../gfx/people/deeds';
import type {Game} from '../core/game';
import type {Site} from './site';
import {diningDepth,seatGap,levels,middle,type Building} from './shop-building';

/** What people do on the floors where nobody sits, by the kind of room. */
const UPSTAIRS:Partial<Record<string,readonly DeedName[]>>={
  market:['browse','show'],boutique:['browse','show'],showroom:['tap','browse'],fitness:['curl'],arcade:['play'],workshop:['polish','note'],storage:['note','browse'],
};

/** What guests on the upper floors have in their hands, by what the shop below sells. Elsewhere they choose for themselves. */
const FARE:Partial<Record<string,readonly DeedName[]>>={
  burger:['burger','sip','burger','phone'],noodles:['noodles','mug','noodles'],pizza:['slice','sip','slice','phone'],bakery:['croissant','mug','donut'],
  coffee:['mug','book','sip','news'],boba:['boba','boba','phone'],icecream:['cone','cone','phone'],cinema:['popcorn','boba','popcorn'],hotel:['book','mug','news'],airport:['news','phone','sip','book'],
};
/** Independent of cutaway meshes, so both sides of the doorway stay open during a crossing. */
export class ShopDoor {
  group=new THREE.Group();
  private facade?:THREE.Group;
  private rearSign?:THREE.Object3D;
  private facadeLayout?:Site['obstacles'];
  private amount=0;
  private hold=0;
  private half:number;
  private x:number;
  private z:number;
  constructor(private site:Site){
    const [a,b]=site.def.shell.door;
    this.half=(b-a)/2;
    this.x=site.doorFront().x;
    this.z=site.toWorld({x:site.x0,z:-.14}).z;
    this.group.position.set(this.x,0,this.z);
    for(const side of [-1,1]){
      const frame=new Builder(),w=this.half-.025;
      for(const edge of [-1,1]){
        frame.box(.05,2.325,.07,0x253f46,edge*(w-.05)/2,.125,0);
        frame.box(w,.075,.08,site.theme.wallTrim,0,edge===1?2.45:.05,0);
      }
      frame.box(w-.10,.115,.075,site.theme.accent,0,.91,0);
      frame.box(.044,.38,.14,0xe9cf8f,-side*(w/2-.115),1.12,0);
      const leaf=frame.mesh(MAT.solid,false);
      const pane=new THREE.Mesh(new THREE.BoxGeometry(w-.07,2.36,.026),MAT.glass);
      pane.position.y=1.28;
      leaf.add(pane);
      leaf.position.x=side*this.half/2;
      this.group.add(leaf);
    }
  }
  update(g:Game,dt:number,visitor?:ShopVisitor){
    this.group.visible=Math.abs(g.player.x-this.x)<55;
    if(!this.group.visible){
      if(!visitor && this.rearSign)this.rearSign.visible=true;
      return;
    }
    const site=this.site;
    const streetView=!visitor && g.stage.behind && (g.player.z-this.z)*(site.south?-1:1)>.55;
    if(this.facade && (visitor || this.facadeLayout!==site.obstacles)){
      disposeObject(this.facade);
      this.facade=undefined;
    }
    if(streetView&&!this.facade){
      const b=new Builder(),lights=new Builder(),panes=new Builder();
      const facade=this.facade=new THREE.Group();
      this.facadeLayout=site.obstacles;
      this.rearSign=site.group.getObjectByName('shop-sign-'+site.def.id);
      facade.position.set(site.x0+site.width/2-this.x,0,site.south?-.14:.14);
      facade.scale.z=site.south?-1:1;
      facade.add(storefront(b,lights,panes,site,0,false),b.mesh(MAT.solid,true));
      if(!panes.empty)facade.add(panes.mesh(MAT.glass,false));
      if(!lights.empty)facade.add(lights.mesh(MAT.glow,false));
      this.group.add(facade);
    }
    if(this.facade){
      this.facade.visible=streetView;
      if(this.rearSign)this.rearSign.visible=!streetView;
    }
    const near=(p:{x:number;z:number;y:number})=>p.y<1 && Math.abs(p.x-this.x)<this.half+.42 && Math.abs(p.z-this.z)<1.85;
    const open=near(g.player)||g.room?.friends.some(near)||(visitor&&near(visitor))||
      this.site.occupied(this.x-this.half-.3,this.x+this.half+.3,this.z-1.55,this.z+1.55,false);
    this.hold=open ? .55 : Math.max(0,this.hold-dt);
    this.amount=THREE.MathUtils.clamp(this.amount+(this.hold?5:-2.4)*dt,0,1);
    const shift=this.half*.5+(this.half+.06)*THREE.MathUtils.smoothstep(this.amount,0,1);
    this.group.children[0].position.x=-shift;
    this.group.children[1].position.x=shift;
  }
  dispose(){this.group.removeFromParent();disposeObject(this.group);}
}

type Stop={x:number;y:number;z:number;time:number};
/** Sightseeing customers use the shop's navigation grid. Their visits don't award extra sales. */
export class ShopVisitor {
  x=0;y=0;z=0;
  private stops:Stop[]=[];
  private look:Look;
  private rot=0;
  private pose:Pose={phase:0,stride:0,carrying:false,sitting:false,hop:0};
  private duration=0;
  constructor(private b:Building){
    const site=b.site, door=site.doorFront();
    this.look={skin:site.x0%3?0xbe7952:0xffc195,hair:0x392520,shirt:site.theme.accent2,pants:0x324861,hat:'none',hatColor:0xdeb155,scale:.94,hairStyle:site.x0%3};
    const add=(x:number,y:number,z:number,wait=0)=>{
      const prev=this.stops[this.stops.length-1];
      if(prev)this.duration+=wait||Math.hypot(x-prev.x,y-prev.y,z-prev.z)/(prev.y===y?1.8:1.52);
      this.stops.push({x,y,z,time:this.duration});
    };
    const step=(x:number,level:number,d:number,wait=0)=>add(x,levels[level],b.front+d*b.dir,wait);
    const a=b.x(0),c=b.x(1),m=b.center,{landing,foot}=b;
    step(door.x,0,-1.65);
    const path=site.findPath(door.x,door.z,a,b.front+b.dir*b.approach);
    for(let i=0;i<path.length;i+=2)add(path[i],0,path[i+1]);
    step(a,0,foot);step(a,1,landing);step(a,1,landing+.56);step(m,1,landing+.56);
    step(m,1,middle);step(m,1,middle,3);
    const lounge=this.stops.length;
    step(m,1,1.04);
    if(b.count===2){
      step(c,1,1.04);step(c,1,foot);step(c,2,landing);step(c,2,landing+.56);
      step(c,2,landing+.56,4);
      step(c,2,landing);step(c,1,foot);step(c,1,1.04);step(m,1,1.04);
    }
    step(m,1,.82);step(m,1,.82,5);step(m,1,1.04);
    for(let i=lounge-2;i>=0;i--){const s=this.stops[i];add(s.x,s.y,s.z);}
  }
  update(seconds:number){
    const t=(seconds+this.b.site.x0*2.3)%this.duration;
    let i=1;
    while(i<this.stops.length-1 && this.stops[i].time<=t)i++;
    const a=this.stops[i-1],b=this.stops[i],k=(t-a.time)/Math.max(.0001,b.time-a.time);
    this.x=a.x+(b.x-a.x)*k;this.y=a.y+(b.y-a.y)*k;this.z=a.z+(b.z-a.z)*k;
    const moving=a.x!==b.x||a.z!==b.z;
    this.rot=moving?Math.atan2(b.x-a.x,b.z-a.z):this.b.depth(this.z)<0?(this.b.dir===1?Math.PI:0):Math.PI;
    this.pose.phase=t*8;
    this.pose.stride=moving ? .84 : 0;
  }
  /** The people up there stay the same people for as long as the floor stands. */
  private company:Look[]=[];
  private guest(i:number){return this.company[i]??=randomLook();}
  diners(chars:CharacterRenderer,time:number){
    const room=this.b.upper,fare=FARE[this.b.site.def.id];
    if(this.b.guests){
      this.b.guests.forEach((g,i)=>chars.draw(g.x,levels[1],this.b.front+this.b.dir*g.depth,g.rot,this.guest(i),
        {phase:time*3+i,stride:0,sitting:true,seat:g.seat,carrying:false,hop:0,deed:fare?.[i%fare.length]}));
      return;
    }
    this.b.tables.forEach((x,i)=>{
      if(Math.abs(x)<4)return;
      const look=this.guest(i);
      // Guests sit where there are seats: facing their table, or the screen at the back of a
      // row. Anywhere else they stand at the far end of the fitting, busy with what it is for.
      if(room.seats)chars.draw(this.b.center+x,levels[1],this.b.front+this.b.dir*(diningDepth+seatGap),
        (room.seats==='row'?-1:1)*this.b.dir>0?Math.PI:0,look,
        {phase:time*3+x,stride:0,sitting:true,carrying:false,hop:0,deed:fare?.[i%fare.length]});
      else{
        const does=UPSTAIRS[room.kind]??['browse'];
        chars.draw(this.b.center+x,levels[1],this.b.front+this.b.dir*(diningDepth+room.hz+.46),
          this.b.dir>0?Math.PI:0,look,{phase:time*1.6+x,stride:0,sitting:false,carrying:false,hop:0,deed:does[i%does.length]});
      }
    });
  }
  draw(chars:CharacterRenderer){
    chars.draw(this.x,this.y,this.z,this.rot,this.look,this.pose);
  }
}
