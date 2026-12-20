import {bus} from '../core/state';
import {fleet} from '../config/airfield';
import * as THREE from 'three';
import type {Game} from '../core/game';
import {Builder} from '../gfx/builder';
import {fitAirliner,planeMesh} from '../gfx/skyline-airliner';
import {signMesh} from '../gfx/labels';
import {nightLens} from '../gfx/night';
import {randomLook,type CharacterRenderer} from '../gfx/characters';

const schedule=[
  ['OC 718','Singapore'],
  ['IS 302','Malé'],
  ['NX 805','Dubai'],
] as const;
const path=(points:number[][])=>new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)));
const ease=THREE.MathUtils.smoothstep;
const stand=[492,535,581];
const slots=72;
export function internationalTime(seconds:number){
  const cycle=Math.floor(seconds/slots),t=seconds-cycle*slots;
  const index=(cycle+(t<21?2:0))%3,delay=cycle%4===1?8:cycle%4===3?5:0;
  const departure=32+delay;
  const status=t<7?'Landing':t<21?'Taxiing in':t<32?'At stand':t<departure?'Delayed':t<departure+15?'Taxiing out':t<departure+24?'Departing':'Airborne';
  return {index,t,departure,status};
}
// Each route repeats every three slots, including any delay before pushback.
export function nextSlot(seconds:number,index:number){
  const cycle=Math.floor(seconds/slots);
  const start=(cycle+(index-cycle%3+3)%3)*slots;
  return seconds>=start+internationalTime(start).departure ? start+3*slots : start;
}
function aircraft(index:number){
  const destination=schedule[index][1];
  const jet=planeMesh(fleet[destination].color);
  return {jet,animate:fitAirliner(jet,destination),height:.119};
}

export class International {
  private group=new THREE.Group();
  private flights=stand.map((x,i)=>({
    ...aircraft(i),x,
    incoming:path([[563,-194],[594,-194],[610,-180],[594,-171],[x+14,-171],[x,-153],[x,-135]]),
    outgoing:path([[x,-135],[x,-151],[x-14,-171],[466,-171],[451,-181],[478,-194],[500,-194]])
  }));
  private panel=document.createElement('div');
  private status=document.createElement('span');
  private boardButton=document.createElement('button');
  private watch=document.createElement('button');
  private board=document.createElement('canvas');
  private texture:THREE.CanvasTexture;
  private previous='';
  private boardState='';
  private crowd=Array.from({length:10},()=>randomLook());
  watching=false;
  focus=new THREE.Vector3();
  private list=document.createElement('div');
  private toggle=document.createElement('button');
  private rows=schedule.map(()=>({
    time:document.createElement('small'),
    alert:document.createElement('button'),
    join:document.createElement('button'),
    friends:document.createElement('small'),
  }));
  readySlot?:number;
  private gate=-1;
  private reminder?:{index:number;start:number;warned:boolean};
  private seconds=0;
  private lastSecond=-1;
  invalidateRoster(){this.lastSecond=-1;}

  private showList(open:boolean){
    this.list.hidden=!open;
    this.toggle.textContent=open?'Close':'Flights';
    this.toggle.setAttribute('aria-expanded',String(open));
    this.status.hidden=open;
    this.lastSecond=-1;
    if(open)this.updateList();
  }

  private makeList(){
    this.panel.classList.add('t2-panel');
    this.list.className='t2-flights';
    const heading=document.createElement('strong');
    heading.textContent='Terminal 2 departures';
    this.list.append(heading);
    this.toggle.onclick=()=>this.showList(this.list.hidden);
    this.showList(false);
    schedule.forEach(([code,destination],i)=>{
      const row=document.createElement('div'),title=document.createElement('div');
      const {time,alert,join,friends}=this.rows[i];
      const gate=document.createElement('button');
      gate.textContent='B'+(i+1);
      gate.setAttribute('aria-label','Watch gate '+gate.textContent+' for '+destination);
      gate.onclick=()=>{
        this.gate=i;
        this.watching=true;
        this.showList(false);
      };
      title.textContent=destination;
      const detail=document.createElement('small');
      detail.textContent=code+' · '+fleet[destination].name;
      title.append(detail,time);
      alert.onclick=()=>{
        const start=nextSlot(this.seconds,i);
        this.reminder=this.reminder?.index===i?undefined:{index:i,start,warned:false};
        this.lastSecond=-1;
        if(this.reminder)this.checkReminder();
        this.updateList();
      };
      if(this.g.room?.groupFlights){
        join.className='flight-join';
        join.onclick=()=>{
          if(!this.nearGate()||!this.g.room?.connected)return;
          const slot=nextSlot(this.seconds,i)/slots;
          this.readySlot=this.readySlot===slot?undefined:slot;
          this.lastSecond=-1;
          this.updateList();
        };
        friends.className='flight-friends';
        title.append(friends);
        row.append(gate,title,alert,join);
      }else row.append(gate,title,alert);
      this.list.append(row);
    });
    if(this.g.room?.groupFlights){
      const hint=document.createElement('p');
      hint.textContent='Choose Ready to board automatically. Stay at Terminal 2 until boarding opens. Leaving cancels your spot.';
      this.list.append(hint);
    }
    this.panel.append(this.list,this.toggle);
  }

  private checkReminder(){
    const r=this.reminder;
    if(!r)return;
    const left=r.start+21-this.seconds;
    const closes=r.start+internationalTime(r.start).departure;
    const place=schedule[r.index][1]+' · Gate B'+(r.index+1);
    if(this.seconds>=closes||left>slots*3+21){
      this.reminder=undefined;
    }else if(left<=0){
      bus.emit('toast',{text:place+' · Boarding now at T2',kind:'gold'});
      this.reminder=undefined;
    }else if(left<=20&&!r.warned){
      r.warned=true;
      bus.emit('toast',{text:place+' · Boarding in '+Math.ceil(left)+'s',kind:'blue'});
    }
  }

  private updateList(){
    const second=Math.floor(this.seconds);
    if(this.list.hidden||this.lastSecond===second)return;
    this.lastSecond=second;
    this.rows.forEach(({time,alert,join,friends},i)=>{
      const start=nextSlot(this.seconds,i), departure=internationalTime(start).departure;
      const left=start+21-second;
      time.textContent=left>0?'Boards in '+Math.floor(left/60)+'m '+left%60+'s':
        (second>=start+32?'Delayed · ':'Boarding · ')+(start+departure-second)+'s left';
      const active=this.reminder?.index===i;
      alert.disabled=left<=0;
      alert.textContent=left<=0?'Open':active?'Cancel':'Remind';
      alert.setAttribute('aria-pressed',String(active));
      const room=this.g.room;
      if(room?.groupFlights){
        const slot=start/slots,ready=this.readySlot===slot;
        const names=room.readyFriends(slot);
        if(ready)names.unshift('You');
        friends.textContent=names.length?'Ready · '+names.join(', '):'';
        friends.hidden=!names.length;
        join.disabled=left<=0||!room.connected;
        join.textContent=left<=0?'Open':ready?'Undo':'Ready';
        join.setAttribute('aria-pressed',String(ready));
        alert.hidden=left<=0;
      }
    });
  }
  constructor(private g:Game,layer:HTMLElement){
    const b=new Builder(),lights=new Builder(),blue=0x17384e;
    const box=(x:number,z:number,w:number,d:number)=>g.street.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
    b.box(212,.21,136,0x78838b,537,-.35,-174);
    b.box(178,.035,15,0x434955,537,-.17,-194);
    for(let x=452;x<624;x+=6){
      b.box(2.8,.012,.19,0xfff9e8,x,-.13,-194);
      for(const side of [-1,1])lights.sphere(.106,0xffebb1,x,-.02,-194+side*7.21,{seg:6});
    }
    for(const side of [-1,1]){
      b.box(176,.01,.19,0xfff8eb,537,-.13,-194+side*7);
      for(let i=-5;i<=5;i++)b.box(4,.012,.4,0xfff8eb,537+side*82,-.124,-194+i*1.08);
    }
    for(const [i,flight] of this.flights.entries()){
      // Painted service bays and belt loaders stay outside each wing sweep.
      const x=flight.x-13;
      for(let j=0;j<5;j++)b.box(.14,.012,3.4,0xf7e4a1,x+j,-.126,-115,{ry:-.35});
      const bay=signMesh('B'+(i+1),'#facd4c','#1a2934',2.45,1.18);
      bay.position.set(x,1.64,-114);bay.rotation.y=Math.PI;this.group.add(bay);
      b.box(.11,1.7,.11,blue,x,-.13,-114);
      for(let j=0;j<3;j++){
        const cx=x+j*1.88;
        b.box(1.77,.26,1.08,0xf7c854,cx,.21,-116.46);
        for(const side of [-1,1])b.sphere(.24,0x25313d,cx+side*.56,.12,-115.98,{sz:.6,seg:7});
        b.box(1.38,.69,.94,[0x8297ad,0xb55746,0x376974][j],cx,.46,-116.46,{r:.06});
      }
      this.group.add(flight.jet);
      b.box(.14,.01,15,0xf6b641,flight.x,-.131,-142);
      for(const side of [-1,1])b.box(.13,.01,24,0xfff4cf,flight.x+side*18,-.131,-135);
    }
    for(let i=0;i<20;i++){
      const x=454+i*8.8;
      b.box(.03,.005,40,0x6b7578,x,-.139,-143);
      for(let j=0;j<4;j++)b.box(8.77,.005,.033,0x656e75,x+4.39,-.139,-128-j*9);
    }
    for(let x=460;x<620;x+=4)b.box(2,.01,.13,0xf6bf51,x,-.129,-171);
    // Remote stands across the runway, clear of both wing and tail sweeps.
    for(const [i,dest] of ['Seabrook Bay','Juniper Isle','Cedar Harbour'].entries()){
      const x=490+i*48;
      const parked=planeMesh(fleet[dest].color);
      fitAirliner(parked,dest)(35,0);
      parked.rotation.y=Math.PI/2;
      parked.position.set(x,-.011,-228);
      this.group.add(parked);
      for(const side of [-1,1])b.box(.13,.012,27,0xfff4cf,x+side*18,-.13,-228);
    }
    // Open observation concourse between the car park and the boulevard.
    b.box(64,.12,13,0xc7cbd0,582,-.16,-6.6);
    for(const x of [559,599]){
      b.box(17,5.9,11,blue,x,-.04,-7);
      box(x,-7,17,11);
      for(let i=-4;i<=4;i++){
        b.box(1.72,4.2,.14,0x639bb3,x+i*1.85,.34,-1.48);
        b.box(1.72,.62,.16,0x9dced8,x+i*1.85,3.72,-1.46);
      }
      b.box(18,.33,13,0xf2efe6,x,5.85,-6.8);
      lights.box(17,.07,.2,0xffdfa3,x,4.71,-1.41);
    }
    const sign=signMesh('SKYLINE   INTERNATIONAL','#17384e','#fff9ed',15,1.06);
    sign.position.set(559,5.26,-1.34);this.group.add(sign);
    const gates=signMesh('TERMINAL  2    /    B1 – B3','#17384e','#fff9ed',14,1.06);
    gates.position.set(599,5.26,-1.34);this.group.add(gates);
    for(let x=568;x<591;x+=1.6)b.box(.023,.006,12.8,0xa5a6aa,x,-.038,-6.6);
    for(let z=-12;z<0;z+=1.6)b.box(23,.006,.023,0xa5a6aa,579,-.039,z);
    for(const x of [572.5,585.5]){
      for(let j=0;j<4;j++){
        b.box(.83,.48,.75,blue,x,-.03,-2.8-j);
        b.box(.14,.64,.78,0x588094,x+Math.sign(x-579)*.37,.4,-2.8-j);
      }
      box(x,-4.3,1,4);
    }
    b.box(12,4.6,.41,blue,579,0,-10);
    box(579,-10,12,.5);
    this.board.width=1024;this.board.height=320;
    this.texture=new THREE.CanvasTexture(this.board);this.texture.colorSpace=THREE.SRGBColorSpace;
    const screen=new THREE.Mesh(new THREE.PlaneGeometry(11.6,3.63),new THREE.MeshBasicMaterial({map:this.texture}));
    screen.position.set(579,2.57,-9.77);this.group.add(screen);
    for(const x of [570,588]){
      b.box(2,.55,4.8,blue,x,0,-6);
      box(x,-6,2,4.8);
      for(let j=0;j<3;j++)b.sphere(.76,0x4d8758,x,.67,-7.56+1.56*j,{seg:7});
    }
    b.addSpatialMeshes(this.group,42);this.group.add(lights.mesh(nightLens,false));
    g.stage.scene.add(this.group);
    this.panel.className='airport-view';this.panel.hidden=true;
    this.watch.onclick=()=>{this.gate=-1;this.watching=!this.watching;this.showList(false)};
    this.boardButton.textContent='Board free';
    this.boardButton.onclick=()=>{if(this.g.flight.boardInternational())this.watching=false};
    this.panel.append(this.status,this.boardButton,this.watch);this.makeList();layer.append(this.panel);
  }
  private nearGate(){
    const p=this.g.player;
    return Math.abs(p.x-579)<6&&p.z<1&&p.z>-10&&!p.unavailable&&!p.cycling&&this.g.input.enabled;
  }
  boarding(seconds:number){
    const {index,t,departure}=internationalTime(seconds);
    if(!this.nearGate()||t<21||t>=departure)return;
    return {index,destination:schedule[index][1],takeoff:seconds-t+departure};
  }
  // Called after the flight clock has advanced so even the first open frame is valid.
  boardGroup(){
    if(this.readySlot===undefined)return;
    const start=this.readySlot*slots;
    if(!this.g.room?.connected || !this.nearGate() || this.seconds<start-3*slots ||
       this.seconds>=start+internationalTime(start).departure){
      this.readySlot=undefined;
      return;
    }
    if(this.seconds>=start+21 && this.g.flight.boardInternational()){
      this.readySlot=undefined;
      this.watching=false;
      this.showList(false);
    }
  }
  update(seconds:number){
    const {player:p,stage}=this.g;
    this.seconds=seconds;
    this.checkReminder();
    this.group.visible=p.x>315&&p.z<120;
    const near=this.nearGate();
    this.panel.hidden=!near;
    if(!near){
      this.watching=false;
      this.gate=-1;
      if(!this.list.hidden)this.showList(false);
    }
    this.status.hidden=!this.list.hidden;
    this.updateList();
    if(!this.group.visible)return;
    const {index,t,departure,status}=internationalTime(seconds);
    if(near)this.boardButton.hidden=t<21||t>=departure;
    const label=schedule[index];
    const countdown=Math.ceil(departure-t);
    const selected=this.gate>=0?schedule[this.gate]:undefined;
    const line=selected?'Gate B'+(this.gate+1)+' · '+selected[1]+' · '+fleet[selected[1]].name:label[0]+' '+fleet[label[1]].name+' · '+label[1]+' · '+status+(t>=21&&countdown>0?' '+countdown+'s':'');
    if(line!==this.previous){
      this.previous=line;this.status.textContent=line;
    }
    const boardState=index+status+(status==='Delayed'?countdown:'');
    if(this.boardState!==boardState){
      this.boardState=boardState;
      const ctx=this.board.getContext('2d')!;
      ctx.fillStyle='#102535';ctx.fillRect(0,0,1024,320);
      ctx.fillStyle='#ffe497';ctx.font='bold 37px system-ui';ctx.fillText('INTERNATIONAL    /    FLIGHT INFORMATION',25,49);
      for(const [i,row] of schedule.entries()){
        const y=125+i*78;
        ctx.fillStyle=i===index?'#ffc265':'#e6f8fc';ctx.font='bold 34px system-ui';
        ctx.fillText(row[0],24,y);ctx.fillText(row[1],185,y);
        ctx.font='28px system-ui';ctx.fillText(fleet[row[1]].name,404,y);
        ctx.fillText('B'+(i+1),680,y);ctx.fillText(i===index?status+(status==='Delayed'?' '+countdown+'s':''):'Parked',771,y);
      }
      this.texture.needsUpdate=true;
    }
    const button=this.watching?'Back to T2':'Watch runway';
    if(this.watch.textContent!==button)this.watch.textContent=button;
    for(const [i,f] of this.flights.entries()){
      const {jet,x}=f;
      let px=x,z=-135,y=0,yaw=-Math.PI/2,pitch=0,phase=35;
      if(i===index){
        const run=t-departure;
        if(t<7){
          px=347+20*t;z=-194;y=12*(1-t/7)**1.25;pitch=.045;phase=18+6*t/7;
        }else if(t<14){
          const u=(t-7)/7;px=487+76*u+64*u*(1-u);z=-194;yaw=0;pitch=.045*(1-ease(u,0,.23));phase=24+5*u;
        }else if(t<21||run>=0&&run<15){
          const arriving=t<21;
          const u=arriving?(t-14)/7:run/15;
          const curve=arriving?f.incoming:f.outgoing;
          const k=u*u*(3-2*u),pos=curve.getPointAt(k),dir=curve.getTangentAt(k);
          px=pos.x;z=pos.z;yaw=-Math.atan2(dir.z,dir.x);
          // Back out straight before turning onto the parallel taxiway.
          if(!arriving&&u<.34)yaw+=Math.PI*(1-ease(u,.06,.34));
          phase=arriving?29+6*k:10*k;
        }else if(run>=15){
          const u=run-15;px=500+2*u+1.29*u*u;z=-194;yaw=0;
          y=.46*Math.max(0,u-5)**2;pitch=.14*ease(u,4,6);phase=Math.min(18,10+u*.81);
        }
        if(t<7)yaw=0;
        this.focus.set(px,y+2,z);
      }
      // A departed aircraft stays away until its next scheduled approach.
      jet.visible=i!==index||t<departure+26;
      if(i===index && !jet.visible)this.focus.set(490+i*48,2,-228);
      jet.position.set(px,y-.13+f.height,z);jet.rotation.set(0,yaw,pitch,'YXZ');
      if(jet.visible)f.animate(phase,stage.night);
    }
    if(this.watching&&this.gate>=0)this.focus.set(stand[this.gate],2,-135);
  }
  draw(chars:CharacterRenderer,t:number){
    if(Math.abs(this.g.player.x-579)>48)return;
    for(const [i,look] of this.crowd.entries()){
      const walking=i>4,a=t*.26+i*1.38;
      chars.draw(walking?579+17*Math.sin(a):575+i*2,0,walking?-.46+i%2*.83:-7.4+i%2,walking?Math.sign(Math.cos(a))*Math.PI/2:Math.PI,look,
        {phase:t*7+i,stride:walking?Math.abs(Math.cos(a)):0,hop:0,sitting:false,carrying:false});
    }
  }
}
