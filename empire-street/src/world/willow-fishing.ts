import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {bus} from '../core/state';
import {fishingSeats} from '../config/rest';
import type {OnlineRoom} from '../online/room';
import type {Player} from './actors';

type Score={number:number;count:number;best:number;total?:number;ready?:boolean};

function tackle(x:number,z:number){
  const group=new THREE.Group();
  const rod=new Builder();
  rod.box(.047,.047,3.44,0x454052,.22,1.21,-1.85,{rx:.36});
  rod.box(.08,.08,.62,0xcb8746,.22,.7,-.51,{rx:.36});
  rod.sphere(.12,0xd9b064,.22,.68,-.74,{sx:.65});
  rod.box(.016,1.79,.016,0xd1e4e2,.22,.045,-3.46);
  const float=new Builder();
  float.sphere(.115,0xff532b,0,0,0);
  float.cyl(.034,.034,.25,0xffedb2,0,0,0);
  const bobber=float.mesh();
  const ring=new THREE.Mesh(new THREE.RingGeometry(.94,1,24),new THREE.MeshBasicMaterial({color:0xb5efec}));
  ring.rotation.x=-Math.PI/2;
  ring.position.set(.22,.06,-3.46);
  const trout=new Builder();
  trout.sphere(.145,0x80b4a1,0,0,0,{sx:2,sz:.76});
  trout.sphere(.095,0xffbb76,0,-.063,0,{sx:2.3});
  for(const side of [-1,1]){
    trout.sphere(.082,0xce7953,-.3,side*.058,0,{sx:1.4,sz:.35,rz:-side*.5});
    trout.sphere(.026,0x203038,.19,.035,side*.079);
  }
  const fish=trout.mesh();
  fish.visible=false;
  group.position.set(x,-.12,z);
  group.add(rod.mesh(),bobber,ring,fish);
  group.visible=false;
  return {group,bobber,ring,fish};
}

// A room-clock bite window lets a friend see the float dip too. No economy
// transactions or persistent inventory are needed for a fishing session.
export class WillowFishing {
  private rods=fishingSeats.map(s=>tackle(s.x,s.z));
  private button=document.createElement('button');
  private caught=-1;
  private best=0;
  private total=0;
  private cycle=0;
  private bite=false;
  private board=document.createElement('output');
  private competing=false;
  private action='';
  private replay=false;
  constructor(scene:THREE.Scene,layer:HTMLElement,private room:OnlineRoom|null){
    this.board.className='bike-hop-off fishing-score';
    this.board.hidden=true;
    layer.append(this.board);
    const deck=new Builder();
    for(let i=0;i<13;i++)deck.box(4.15,.08,.31,i%2?0x996744:0xb78159,804,-.185,-19.08-i*.32);
    for(const seat of fishingSeats){
      deck.cyl(.33,.33,.4,0x275c60,seat.x,-.12,seat.z);
      deck.cyl(.39,.39,.08,0xf2cb91,seat.x,.28,seat.z);
    }
    for(const r of this.rods)scene.add(r.group);
    scene.add(deck.mesh());
    const b=this.button;
    b.className='bike-hop-off';
    b.style.bottom='calc(max(16px, env(safe-area-inset-bottom)) + 55px)';
    b.style.whiteSpace='nowrap';
    b.hidden=true;
    b.onclick=()=>{
      if(this.action){
        if(this.replay&&!b.hidden)this.room?.replayFishing();
        return;
      }
      if(b.hidden||!this.bite||this.caught===this.cycle)return;
      this.caught=this.cycle;
      if(this.competing&&this.room)this.room.reel(this.cycle);
      else this.record(12+Math.floor(Math.random()**2*62));
      b.disabled=true;
    };
    layer.append(b);
  }
  private record(length:number){
      const species=length>58?'Golden carp':length>35?'Trout':'Perch';
      const record=length>this.best;
      this.best=Math.max(this.best,length);
      this.total++;
      bus.emit('toast',{text:species+' · '+length+' cm'+(record?' · Personal best!':''),kind:'gold'});
  }
  receive(scores:Score[],landed?:{number:number;length:number}){
    const mine=scores.find(s=>s.number===this.room?.myNumber);
    const rival=scores.find(s=>s!==mine);
    this.action='';
    this.replay=false;
    this.competing=false;
    this.board.textContent='';
    if(!mine||!rival)return;
    if(landed?.number===mine.number)this.record(landed.length);
    this.competing=mine.count<3;
    const name=this.room?.nameFor(rival.number) || 'Friend';
    const done=mine.count===3&&rival.count===3;
    const title=done?(mine.best===rival.best?'Tie':mine.best>rival.best?'You won':name+' won'):'Longest fish wins';
    const line=(s:Score)=>s.count+'/3 · '+s.best+' cm';
    let team='';
    if(mine.total!==undefined && rival.total!==undefined){
      const total=mine.total+rival.total;
      const goal=total>=180?'Team goal reached':done?'Team goal missed':'Team goal';
      team=goal+' · '+total+'/180 cm\n';
      this.replay=done&&!mine.ready;
      if(done)this.action=mine.ready?'Waiting for friend…':rival.ready?'Accept rematch':'Play again';
      else if(mine.count===3)this.action='Waiting for last catch…';
    }
    this.board.textContent=team+title+'\nYou '+line(mine)+'   /   '+name+' '+line(rival);
  }
  update(seconds:number,player:Player,friends:Player[],enabled:boolean){
    const b=this.button;
    const mine=player.restSpot?.kind==='fishing'?player.restSpot:undefined;
    if(!mine&&this.board.textContent)this.receive([]);
    b.hidden=!mine||!enabled;
    this.board.hidden=b.hidden||!this.board.textContent;
    for(let i=0;i<this.rods.length;i++){
      const seat=fishingSeats[i],rod=this.rods[i],local=mine?.id===seat.id;
      rod.group.visible=local||friends.some(f=>f.restSpot?.id===seat.id);
      if(!rod.group.visible)continue;
      const t=seconds+i*3,cycle=Math.floor(t/8),phase=t%8;
      const bite=phase>=5.6;
      rod.bobber.position.set(.22,bite?-.025+.085*Math.sin(t*17):.085+.024*Math.sin(t*3),-3.46);
      // A brief breach marks the start of the bite for both players.
      const jump=(phase-5.6)/.85;
      rod.fish.visible=jump>=0&&jump<=1;
      if(rod.fish.visible){
        rod.fish.position.set(.22+(jump-.5)*1.25,-.13+3.2*jump*(1-jump),-3.8);
        rod.fish.rotation.z=Math.atan2(3.2*(1-2*jump),1.25);
      }
      rod.ring.visible=bite;
      rod.ring.scale.setScalar(.18+.48*((t*1.6)%1));
      if(!local)continue;
      this.cycle=cycle;
      this.bite=bite;
      const ready=this.action?this.replay:bite&&this.caught!==cycle;
      const label=this.action?this.action:ready?'Reel in!':this.total?'Caught '+this.total+' · Best '+this.best+' cm':'Watch the float…';
      if(b.textContent!==label)b.textContent=label;
      b.disabled=!ready;
      b.style.background=ready?'#187356':'#263841ed';
    }
  }
}
