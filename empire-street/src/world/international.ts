import * as THREE from 'three';
import type {Game} from '../core/game';
import {Builder} from '../gfx/builder';
import {fitAirliner,planeMesh} from '../gfx/skyline-airliner';
import {signMesh} from '../gfx/labels';
import {nightLens} from '../gfx/night';
import {randomLook,type CharacterRenderer} from '../gfx/characters';

const schedule=[
  ['OC 718','Singapore','Oceanic widebody',0x166097],
  ['IS 302','Malé','Island turboprop',0xe48632],
  ['NX 805','Dubai','Executive jet',0x334451],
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
export function aircraft(index:number){
  const color=schedule[index][3],rotors:THREE.Mesh[]=[];
  if(index===0){
    const jet=planeMesh(color);
    const animate=fitAirliner(jet);
    return {jet,animate,height:.119};
  }
  const engines:THREE.Mesh[]=[];
  const b=new Builder(),prop=index===1,len=prop?8:6.2;
  b.sphere(1,0xf6f5ee,0,1.73,0,{sx:len,sy:1.04,sz:1.02,seg:26,rings:12});
  b.sphere(1,0x233f54,len*.69,2.04,0,{sx:len*.23,sy:.53,sz:.73,seg:12});
  b.box(2.2,2.59,.19,color,-len*.77,2,0,{rz:.38,r:.07});
  b.box(1.65,.14,5.5,color,-len*.8,prop?4.23:2.21,0);
  for(const s of [-1,1]){
    b.box(2.12,.18,prop?9:7,0xe2e7ea,prop?-.3:-1.3,prop?2.29:1.17,s*(prop?4.4:3.4),{ry:s*(prop?-.04:-.32),rx:-s*.056,r:.065});
    for(let j=-4;j<=4;j++){
      const x=j*.87;
      b.sphere(.137,0x23435c,x,1.9,s*Math.sqrt(.978-(x/len)**2),{sz:.48,sy:1.3,seg:8});
    }
    const ex=prop?.1:-3.5,ez=s*(prop?3.15:1.28);
    const pod=new Builder();
    pod.cyl(.49,.49,2.6,color,0,-1.3,0,{seg:16});
    pod.cyl(.4,.4,.09,0x243140,0,1.28,0,{seg:12});
    const engine=pod.mesh();engine.rotation.z=-Math.PI/2;engine.position.set(ex,prop?1.93:1.84,ez);
    if(prop){
      const blade=new Builder();
      for(let i=0;i<3;i++)blade.box(.065,.13,2.94,0x28333b,0,-.065,0,{rx:i*Math.PI/3});
      blade.sphere(.21,0xe2e7ea,.03,0,0);
      const rotor=blade.mesh();rotor.position.set(1.4,0,0);engine.add(rotor);rotors.push(rotor);
    }
    engines.push(engine);
  }
  const jet=b.mesh(),legs=new Builder();
  for(const [x,z] of [[len*.56,0],[-1.17,-1.22],[-1.17,1.22]]){
    legs.cyl(.055,.063,1.16,0x50606a,x,.26,z);
    legs.sphere(.32,0x212630,x,.32,z,{sz:.57,seg:10});
  }
  const gear=legs.mesh();
  jet.add(gear,...engines);
  return {jet,height:0,animate:(phase:number,_night:number)=>{
    gear.visible=phase>21||phase<15;
    for(const rotor of rotors)rotor.rotation.y=phase*11;
  }};
}

export class International {
  private group=new THREE.Group();
  private flights=stand.map((x,i)=>({
    ...aircraft(i),x,
    incoming:path([[563,-121],[594,-121],[604,-111],[594,-101],[x+11,-101],[x,-97],[x,-85]]),
    outgoing:path([[x,-85],[x,-98],[x-11,-103],[478,-103],[467,-112],[478,-121],[500,-121]])
  }));
  private panel=document.createElement('div');
  private status=document.createElement('span');
  private boardButton=document.createElement('button');
  private watch=document.createElement('button');
  private board=document.createElement('canvas');
  private texture:THREE.CanvasTexture;
  private previous='';
  private crowd=Array.from({length:10},()=>randomLook());
  watching=false;
  focus=new THREE.Vector3();
  constructor(private g:Game,layer:HTMLElement){
    const b=new Builder(),lights=new Builder(),blue=0x17384e;
    const box=(x:number,z:number,w:number,d:number)=>g.street.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
    b.box(184,.21,76,0x78838b,537,-.35,-100);
    b.box(178,.035,15,0x434955,537,-.17,-121);
    for(let x=452;x<624;x+=6){
      b.box(2.8,.012,.19,0xfff9e8,x,-.13,-121);
      for(const side of [-1,1])lights.sphere(.106,0xffebb1,x,-.02,-121+side*7.21,{seg:6});
    }
    for(const side of [-1,1]){
      b.box(176,.01,.19,0xfff8eb,537,-.13,-121+side*7);
      for(let i=-5;i<=5;i++)b.box(4,.012,.4,0xfff8eb,537+side*82,-.124,-121+i*1.08);
    }
    for(const [i,flight] of this.flights.entries()){
      // Painted service bays and belt loaders stay outside each wing sweep.
      const x=flight.x-13;
      for(let j=0;j<5;j++)b.box(.14,.012,3.4,0xf7e4a1,x+j,-.126,-74,{ry:-.35});
      const bay=signMesh('B'+(i+1),'#facd4c','#1a2934',2.45,1.18);
      bay.position.set(x,1.64,-72);bay.rotation.y=Math.PI;this.group.add(bay);
      b.box(.11,1.7,.11,blue,x,-.13,-72);
      for(let j=0;j<3;j++){
        const cx=x+j*1.88;
        b.box(1.77,.26,1.08,0xf7c854,cx,.21,-75.46);
        for(const side of [-1,1])b.sphere(.24,0x25313d,cx+side*.56,.12,-74.98,{sz:.6,seg:7});
        b.box(1.38,.69,.94,[0x8297ad,0xb55746,0x376974][j],cx,.46,-75.46,{r:.06});
      }
      this.group.add(flight.jet);
      b.box(.14,.01,15,0xf6b641,flight.x,-.131,-92);
      for(const side of [-1,1])b.box(.13,.01,24,0xfff4cf,flight.x+side*18,-.131,-84);
    }
    for(let i=0;i<20;i++){
      const x=454+i*8.8;
      b.box(.03,.005,40,0x6b7578,x,-.139,-86);
      for(let j=0;j<4;j++)b.box(8.77,.005,.033,0x656e75,x+4.39,-.139,-71-j*9);
    }
    for(let x=460;x<620;x+=4)b.box(2,.01,.13,0xf6bf51,x,-.129,-102);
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
    this.watch.onclick=()=>{this.watching=!this.watching};
    this.boardButton.textContent='Board free';
    this.boardButton.onclick=()=>{if(this.g.flight.boardInternational())this.watching=false};
    this.panel.append(this.status,this.boardButton,this.watch);layer.append(this.panel);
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
  update(seconds:number){
    const {player:p,stage}=this.g;
    this.group.visible=p.x>315&&p.z<120;
    const near=this.nearGate();
    this.panel.hidden=!near;
    if(!near)this.watching=false;
    if(!this.group.visible)return;
    const {index,t,departure,status}=internationalTime(seconds);
    if(near)this.boardButton.hidden=t<21||t>=departure;
    const label=schedule[index];
    const countdown=Math.ceil(departure-t);
    const line=label[0]+' · '+label[1]+' · '+status+(t>=21&&countdown>0?' '+countdown+'s':'');
    if(line!==this.previous){
      this.previous=line;this.status.textContent=line;
      const ctx=this.board.getContext('2d')!;
      ctx.fillStyle='#102535';ctx.fillRect(0,0,1024,320);
      ctx.fillStyle='#ffe497';ctx.font='bold 37px system-ui';ctx.fillText('INTERNATIONAL    /    FLIGHT INFORMATION',25,49);
      for(const [i,row] of schedule.entries()){
        const y=125+i*78;
        ctx.fillStyle=i===index?'#ffc265':'#e6f8fc';ctx.font='bold 34px system-ui';
        ctx.fillText(row[0],24,y);ctx.fillText(row[1],185,y);
        ctx.font='28px system-ui';ctx.fillText(row[2],404,y);
        ctx.fillText('B'+(i+1),680,y);ctx.fillText(i===index?status+(status==='Delayed'?' '+countdown+'s':''):'Parked',771,y);
      }
      this.texture.needsUpdate=true;
    }
    const button=this.watching?'Back to T2':'Watch runway';
    if(this.watch.textContent!==button)this.watch.textContent=button;
    for(const [i,f] of this.flights.entries()){
      const {jet,x}=f;
      let px=x,z=-85,y=0,yaw=-Math.PI/2,pitch=0,phase=35;
      if(i===index){
        const run=t-departure;
        if(t<7){
          px=347+20*t;z=-121;y=12*(1-t/7)**1.25;pitch=.045;phase=18+6*t/7;
        }else if(t<14){
          const u=(t-7)/7;px=487+76*u+64*u*(1-u);z=-121;yaw=0;pitch=.045*(1-ease(u,0,.23));phase=24+5*u;
        }else if(t<21||run>=0&&run<15){
          const arriving=t<21;
          const u=arriving?(t-14)/7:run/15;
          const curve=arriving?f.incoming:f.outgoing;
          const k=u*u*(3-2*u),pos=curve.getPointAt(k),dir=curve.getTangentAt(k);
          px=pos.x;z=pos.z;yaw=-Math.atan2(dir.z,dir.x);
          if(!arriving&&k<.15)yaw=-Math.PI/2-(Math.PI/2)*ease(k,0,.15);
          phase=arriving?29+6*k:10*k;
        }else if(run>=15){
          const u=run-15;px=500+2*u+1.29*u*u;z=-121;yaw=0;
          y=.46*Math.max(0,u-5)**2;pitch=.14*ease(u,4,6);phase=Math.min(18,10+u*.81);
        }
        if(t<7)yaw=0;
        this.focus.set(px,y+2,z);
      }
      // A departed aircraft stays away until its next scheduled approach.
      jet.visible=i!==index||t<departure+26;
      if(i===index && !jet.visible)this.focus.set(stand[(index+1)%3],2,-85);
      jet.position.set(px,y-.13+f.height,z);jet.rotation.set(0,yaw,pitch,'YXZ');
      f.animate(phase,stage.night);
    }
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
