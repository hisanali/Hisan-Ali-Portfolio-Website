import {loungeChair, loungeTable} from '../gfx/home-design';
import {lightWorkSurface} from '../gfx/night';
import * as THREE from 'three';
import { itemGeometry } from '../gfx/items';
import type { ItemKind } from '../config/types';
import { signMesh } from '../gfx/labels';
import { SIGN_ASPECT, shopSign } from '../gfx/shop-signs';
import { Builder, MAT, disposeObject, shade } from '../gfx/builder';
import type { Site } from './site';
import { roofCentre, roofFeature, upperCorner, upperFacade, upperMeal, upperSpot, upperStyle, type UpperStyle } from './shop-upper';
import { loungeName } from './shop-lounge';

export const diningDepth=3.54, seatGap=.84;
export const levels=[0,3.8,7.4];
export const foot=2.32, middle=3.9;

function stairs(rise:number,accent:number,landing:number){
  const b=new Builder(), count=Math.ceil(rise/.28), tread=(landing-foot)/count;
  for(let i=0;i<count;i++){
    const z=-foot-(i+.5)*tread, y=(i+1)*rise/count;
    b.box(1.28,.31,tread,0x82553e,0,y-.34,z);
    b.box(1.32,.045,tread+.012,0xe9bc85,0,y-.045,z);
    for(const s of [-1,1]){
      if(i%3===0) b.box(.046,.78,.046,accent,s*.63,y,z);

    }
  }
  for(const s of [-1,1]) b.box(.075,.076,Math.hypot(rise,landing-foot),accent,s*.63,rise*.5+.73,-(landing+foot)*.5,{rx:Math.atan2(rise,landing-foot)});
  // Recessed oak stringers tie the floating tread ends together.
  for(const s of [-1,1])b.box(.105,.19,Math.hypot(rise,landing-foot),0x603929,s*.54,rise*.5-.22,-(landing+foot)*.5,{rx:Math.atan2(rise,landing-foot)});
  b.box(1.32,.045,.38,accent,0,.008,-foot+.2);
  for(const s of [-1,1]) b.box(.4,.015,.065,0xffedb2,s*.14,.054,-foot+.2,{ry:-s*.55});
  return b.mesh(MAT.solid,true);
}

export class ShopBuilding {
  group=new THREE.Group();
  shell:THREE.Mesh;
  balcony:THREE.Mesh;
  tables:number[]=[];
  cutUntil=0;
  deckCutUntil=0;
  private lit:THREE.Mesh;
  private people:THREE.Mesh;
  private glassLight=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});
  sign:THREE.Mesh;
  /** What this shop keeps upstairs: a dining hall, a market hall, a departure lounge and so on. */
  readonly upper:UpperStyle;
  /** The name of the upstairs room on the front of its storey; dining halls have none. */
  roomSign?:THREE.Mesh;
  private extras:THREE.Mesh[]=[];
  takeaway?:THREE.Mesh;
  flights:THREE.Mesh[]=[];
  readonly landing:number;
  readonly approach:number;
  footprint:import('./nav').AABB;
  front:number;
  dir:number;
  center:number;
  side:number;
  scale:number;
  constructor(public site:Site,public count:number,public width=site.width,public style=site.save.style,public layout=site.obstacles){
    this.front=site.toWorld({x:site.x0,z:0}).z;
    this.dir=site.south?1:-1;
    const room=this.upper=upperStyle(site.def.id);
    const maxLanding=Math.min(6.5,site.depth-2.15);
    let landing=maxLanding, preferredApproach=1.79;
    this.center=site.x0+site.def.shell.w/2;
    this.scale=Math.min(1,(site.def.shell.w-.4)/8);
    // Fit the stairs against a free side wall, keeping the entrance aisle, pads
    // and working equipment clear. The entire upper room follows the stairwell.
    const obstacles=site.worldObstacles;
    const doorX=site.doorFront().x;
    const pads=site.pads.map(p=>site.toWorld(p));
    this.side=-1;
    let best=Infinity;
    for(const side of [-1,1]){
      for(const approach of [1.79,1.37])for(let inset=0;inset<=(width-8*this.scale)+.01;inset+=.25){
        const center=site.x0+width/2+side*(width/2-4*this.scale-inset);
        const x=center+side*2.95*this.scale;
        const gap=Math.abs(x-doorX);
        let end=maxLanding;
        let cost=(approach===1.79?0:25)+3*inset+Math.max(0,3.45-gap)*240+Math.max(0,gap-12)*.4;
        // Reserve the pickup queue and a turning circle beside its counter,
        // even before the takeaway station has been purchased.
        if(site.def.id==='burger' && x<site.x0+5)cost+=1200;
        if(gap<2.55)cost+=900;
        for(const o of obstacles){
          const a=(o.z0-this.front)*this.dir,b=(o.z1-this.front)*this.dir;
          const near=Math.min(a,b),far=Math.max(a,b);
          if(far<approach-.38||near>maxLanding+.06)continue;
          if(near<foot && far>.25 && o.x0<x+1.1 && o.x1>x-1.1)cost+=100;
          if(o.x0<x+.68 && o.x1>x-.68 && far>foot-.06){
            if(near>=5.77)end=Math.min(end,near-.07);
            else cost+=5000;
          }
          if(Math.min(a,b)<approach+.38 && Math.max(a,b)>approach-.38 && o.x1>Math.min(x,doorX)-.38 && o.x0<Math.max(x,doorX)+.38)cost+=1800;
        }
        cost+=(maxLanding-end)*45;
        for(const pad of pads)if(Math.abs(pad.x-x)<1.5&&this.depth(pad.z)<end+1)cost+=30;
        if(cost<best){best=cost;preferredApproach=approach;landing=end;this.center=center;this.side=side;}
      }
    }
    this.approach=preferredApproach;
    this.landing=landing;
    this.footprint={x0:this.x(0)-.64,x1:this.x(0)+.64,
      z0:Math.min(this.front+this.dir*foot,this.front+this.dir*landing),
      z1:Math.max(this.front+this.dir*foot,this.front+this.dir*landing)};
    site.stairRoute(this.footprint);
    const b=new Builder(), t=site.theme, depth=site.depth;
    const accent=t.wallTrim, cream=0xffedce;
    const cx=site.x0+width/2-this.center;
    const floor=levels[1], roof=levels[2], bronze=0x263f3e, brass=0xd4a153;
    const cedar=0x74432c;
    const oldSign=site.group.getObjectByName('shop-sign-'+site.def.id);
    if(oldSign)oldSign.visible=false;
    // Continuous lintel closes the space above the door and service openings.
    // Split each slab around its actual flight so visitors can emerge
    // through a stairwell when the outside of the building is visible.
    const slab=(w:number,h:number,d:number,color:number,x:number,y:number,z:number,i:number)=>{
      if(i>=count){b.box(w,h,d,color,x,y,z);return;}
      const stair=this.x(i)-this.center, gap=.705*this.scale;
      const left=x-w/2,right=x+w/2,front=z+d/2,back=z-d/2;
      const panel=(a:number,c:number,u:number,v:number)=>{
        if(c>a && v>u)b.box(c-a,h,v-u,color,(a+c)/2,y,(u+v)/2);
      };
      panel(left,right,-foot,front);panel(left,right,back,-landing);
      panel(left,stair-gap,-landing,-foot);panel(stair+gap,right,-landing,-foot);
    };
    b.box(width,.73,.46,bronze,cx,2.72,-.09);
    b.box(width+.18,.09,.67,brass,cx,2.69,.01);
    slab(width+.38,.17,depth+.44,cream,cx,floor-.36,-depth/2+.08,0);
    slab(width+.24,.15,depth+.22,cedar,cx,floor-.19,-depth/2+.045,0);
    slab(8*this.scale,.04,7,room.kind==='dining'?0xc69261:room.floor[0],0,floor-.04,-3.9,0);
    for(const side of [-1,1]){
      const edge=cx+side*(width/2-.22);
      b.box(.42,3.45,.48,cream,edge,0,.015);
      b.box(.26,2.49,.08,cedar,edge,.22,.28);
      b.box(.52,.28,.62,bronze,edge,0,.02);
      b.box(.31,3.45,.29,accent,edge,0,-depth+.18);
    }
    // The restaurant is an open storey inside the footprint. The back wall
    // and rear windows stay behind the stair landing.
    const lights=new Builder(),figures=new Builder();
    const bays=Math.max(3,Math.floor(width/2.6)),pitch=width/bays;
    // Work in floor-local coordinates for the furniture and the rear wall.
    const rear=depth-.27;
    b.box(width,3.24,depth-rear,t.wall,cx,floor,-(depth+rear)/2);
    for(let i=0;i<bays;i++){
      const x=cx-width/2+(i+.5)*pitch;
      b.box(pitch-.26,2.55,.19,accent,x,floor+0.49,-rear);
      b.box(pitch-.42,2.43,.07,0x345764,x,floor+0.59,-rear+.13);
      if(i%3!==1){
        lights.box(pitch-.51,2.32,.02,0xffd592,x,floor+0.64,-rear+.2);
        figures.sphere(.15,0x5c4141,x-.25,floor+1.87,-rear+.24,{seg:8,sz:.06});
        figures.cyl(.17,.22,.73,0x513937,x-.25,floor+0.99,-rear+.24,{sz:.06});
      }
      b.box(.08,2.5,.09,cream,x,floor+0.56,-rear+.27);
      b.box(pitch-.36,.08,.08,cream,x,floor+2.38,-rear+.31);
    }
    const deck=new Builder(),spots=new Builder();
    const half=width/2;
    const meal:ItemKind=upperMeal(site.def.id);
    const [boardA,boardB]=room.floor;
    // In cutaway view the central floor comes from the stair room, with
    // matching permanent floorboards only in the wider side wings.
    for(const side of [-1,1]){
      const edge=cx+side*half, start=side*4*this.scale;
      const span=Math.abs(edge-start);
      if(span>.02)for(let i=0;i<14;i++)
        deck.box(span,.19,.493,i%2?boardA:boardB,(edge+start)/2,floor-0.19,-.65-i*.5);
    }
    deck.box(width,.2,.4,room.kind==='dining'?0x995939:room.floor[2],cx,floor-0.2,-.2);
    // Continue the same floor to the full depth of the plot, beyond both landings.
    if(depth>7.4){
      deck.box(width,.19,depth-7.4,room.kind==='dining'?0xbb875e:shade(boardA,-.06),cx,floor-0.19,-(depth+7.4)/2);
      for(let i=7.68;i<depth-.02;i+=.39)deck.box(width-.06,.008,.017,room.kind==='dining'?0x966345:room.floor[2],cx,floor+0.001,-i);
    }
    for(const side of [-1,1]){
      const end=cx+side*(half-.085);
      deck.box(.16,.46,depth-.22,0xe7d7ba,end,floor,-depth*.5);
      deck.box(.19,.065,depth-.2,0x75452e,end,floor+0.46,-depth*.5);
      if(depth>7.5)deck.box(.11,.1,depth-7.3,0x794430,end,floor+0.92,-(depth+7.3)/2);
    }
    if(depth>=11){
      const runner=Math.min(4,width-5);
      const dining=room.kind==='dining';
      deck.box(runner,.018,1.86,dining?0x905239:shade(room.mat[1],-.2),cx,floor+0.011,-8.6);
      deck.box(runner-.14,.013,1.72,dining?0xf4cf86:room.mat[0],cx,floor+0.029,-8.6);
      deck.box(runner-.24,.012,1.62,dining?0x214e47:room.mat[1],cx,floor+0.042,-8.6);
      for(let i=-2;i<=2;i++)deck.box(.32,.009,.32,dining?0xc79a5d:room.mat[0],cx+i*.56,floor+0.054,-8.6,{ry:.785});
    }
    // A separate lounge along the far wall keeps the central route to the bar open.
    if(depth>=10 && width>=10){
      for(const side of [-1,1]){
        const x=cx+side*(half-1.62),z=2.1-depth;
        if(room.kind==='dining'){
          deck.box(2.54,.026,3.14,0x2a665d,x,floor,z);
          deck.box(2.32,.013,2.92,0xd5b377,x,floor+0.026,z);
          deck.box(2.23,.012,2.83,0x386e62,x,floor+0.039,z);
          loungeChair(deck,x-.51,floor+0.05,z-.89,.35);
          loungeChair(deck,x+.51,floor+0.05,z-.89,-.35);
          loungeTable(deck.push(x,floor+0.05,z+.1),0,0);deck.pop();
          deck.cyl(.25,.16,.52,cream,x-side*.99,floor,z-.94);
          for(let j=0;j<7;j++)deck.sphere(.2,j%2?0x286342:0x609253,x-side*.99+.16*Math.sin(j),floor+0.85,z-.94+.17*Math.cos(j),{sy:2.3,seg:7});
          continue;
        }
        // Every other kind of room puts its own fittings in the rear corners.
        deck.box(2.54,.026,3.14,shade(room.mat[1],-.2),x,floor,z);
        deck.box(2.32,.013,2.92,room.mat[0],x,floor+0.026,z);
        deck.box(2.23,.012,2.83,room.mat[1],x,floor+0.039,z);
        deck.push(x,floor,z);spots.push(x,floor,z);
        upperCorner(deck,spots,site.def.id,room,t,side);
        deck.pop();spots.pop();
      }
    }
    if(room.open){
      deck.box(width,.10,.12,brass,cx,floor+0.91,-.16);
      const rails=Math.ceil(width/.48);
      for(let i=0;i<=rails;i++)deck.box(.042,.92,.045,0x314447,cx-half+.09+i*(width-.18)/rails,floor,-.16);
    }else{
      // A closed-in room shows the stub of its front wall once the shell is cut away.
      deck.box(width-.36,.46,.16,0xe7d7ba,cx,floor,-.1);
      deck.box(width-.36,.065,.19,0x75452e,cx,floor+0.46,-.1);
    }
    for(const side of [-1,1]){
      const end=cx+side*(half-.09);
      if(room.open){
        deck.box(.11,.1,7.2,0x794430,end,floor+0.92,-3.65);
        for(let i=0;i<15;i++)deck.box(.045,.91,.045,0x314447,end,floor,-.24-i*.47);
      }
      for(let j=0;j<2;j++){
        const x=end-side*.4,z=-1.45-j*4.7;
        deck.cyl(.36,.26,.61,0xe6b58b,x,floor,z);
        for(let k=0;k<7;k++) deck.sphere(.21,k%2?0x488a53:0x275f48,x+.24*Math.sin(k),floor+0.74,z+.23*Math.cos(k),{sy:1.9,seg:6});
      }
      // Pair of chairs per table, with an uninterrupted central aisle.
      for(let n=0;n<5;n++){
        const tx=side*(n===0?1.31*this.scale:5.12+(n-1)*2.42);
        if(Math.abs(tx-cx)>half-1.02)break;
        this.tables.push(tx);
        if(room.kind!=='dining'){
          // A mat marks each fitting's place on the floor.
          const mw=room.hx*2+.42,md=room.seats?2.9:room.hz*2+.42;
          deck.push(tx,floor,-diningDepth);spots.push(tx,floor,-diningDepth);
          deck.box(mw,.012,md,shade(room.mat[1],-.2),0,.004,0);
          deck.box(mw-.1,.009,md-.1,room.mat[0],0,.016,0);
          deck.box(mw-.2,.009,md-.2,room.mat[1],0,.025,0);
          deck.push(0,.034,0);spots.push(0,.034,0);
          upperSpot(deck,spots,site.def.id,room,t,this.tables.length-1,seatGap);
          deck.pop();spots.pop();deck.pop();spots.pop();
          continue;
        }
        deck.push(tx,0,-diningDepth,Math.PI/2);
        spots.push(tx,0,-diningDepth,Math.PI/2);
        deck.cyl(.26,.29,.08,0x253f44,0,floor,0);
        deck.cyl(.064,.07,.67,0x253f44,0,floor+0.08,0);
        deck.cyl(.61,.6,.09,cream,0,floor+0.72,0,{seg:18});
        for(const d of [-1,1]){
          const chair=d*seatGap;
          loungeChair(deck,chair,floor+0.01,0,-d*Math.PI/2);
          deck.box(.072,.31,.58,0x27675e,chair+d*.25,floor+0.5,0,{r:.035});
          deck.cyl(.19,.16,.038,0xfffaf0,d*.31,floor+0.81,0);
          deck.custom(itemGeometry(meal),null,d*.31,floor+0.85,0,{sx:.76,sy:.76,sz:.76});
          deck.cyl(.068,.054,.19,t.accent,d*.27,floor+0.81,-.31);
        }
        deck.cyl(.092,.13,.045,0xae7842,0,floor+0.81,.31);
        deck.cyl(.025,.032,.26,0xb78c4d,0,floor+0.85,.31);
        spots.cyl(.087,.148,.16,0xffda8e,0,floor+1.1,.31);
        deck.cyl(.095,.095,.024,0x83563a,0,floor+1.26,.31);
        deck.pop();spots.pop();
      }
    }
    // Shell-only lights and panes of the storey front.
    const frontGlow=new Builder(),frontGlass=new Builder();
    if(room.facade!=='loggia')upperFacade(b,frontGlow,frontGlass,deck,room,t,{cx,half,floor,roof,depth,lights,crown:!site.south});
    // Open loggia with a continuous stone arch over each bay.
    const spans=room.facade==='loggia'?Math.max(2,Math.round(width/4.6)):-1,bay=(width-.46)/Math.max(1,spans);
    for(let i=0;i<=spans;i++){
      const pier=cx-half+.23+i*bay;
      b.box(.44,3.27,.53,cream,pier,floor,-.08);
      b.box(.52,.34,.59,0xbd8356,pier,floor,-.08);
      b.box(.55,.14,.61,brass,pier,floor+2.07,-.08);
      for(let j=-1;j<=1;j++)b.box(.056,1.7,.05,cedar,pier+j*.105,floor+.36,.207);
      if(i===spans)continue;
      const x=pier+bay/2, r=bay/2-.215;
      const arch:[number,number][]=[[-r,3.28],[r,3.28]];
      for(let j=0;j<=24;j++){
        const angle=j*Math.PI/24;
        arch.push([r*Math.cos(angle),2.14+.86*Math.sin(angle)]);
      }
      b.fin(arch,.43,cream,x,floor,-.07);
      b.cyl(.025,.025,.58,bronze,x,roof-.92,-.88);
      b.cyl(.1,.32,.20,brass,x,roof-1.11,-.88);
      spots.sphere(.17,0xffdc94,x,roof-1.16,-.88);
      for(const side of [-1,1]){
        const px=x+side*(r-.44);
        deck.box(.91,.31,.38,cedar,px,floor+.48,.055);
        deck.box(.96,.05,.415,brass,px,floor+.78,.055);
        for(let j=-2;j<=2;j++){
          deck.sphere(.16,j%2?0x33704c:0x57934b,px+j*.18,floor+.85,.08,{seg:6});
          if(j%2)deck.sphere(.087,j>0?0xffac55:0xff7663,px+j*.18,floor+.98,.17,{seg:6});
          if(j===side)for(let k=0;k<4;k++)deck.sphere(.093,0x3b874f,px+j*.18+.06*Math.sin(k),floor+.8-k*.124,.276,{seg:6});
        }
      }
    }
    slab(width+.58,.12,depth+.58,cedar,cx,roof-.39,-depth/2,1);
    b.box(width+.61,.045,.09,brass,cx,roof-.32,.304);
    const signWidth=Math.min(4.2,width*.54);
    const signX=Math.min(cx+half-signWidth/2-.19,Math.max(cx-half+signWidth/2+.19,site.doorFront().x-this.center));
    const signY=3.18;
    this.balcony=deck.mesh(MAT.solid,true);
    this.balcony.add(spots.mesh(MAT.glow,false));
    this.group.add(this.balcony);
    this.lit=lights.mesh(this.glassLight,false);
    this.people=figures.mesh(MAT.glow,false);
    lightWorkSurface(this.balcony,cx,floor+2.2,-depth*.47,half+5);
    slab(width+.3,count===2 ? .12 : .26,depth+.26,accent,cx,roof-0.27,-depth/2,1);
    if(count===1){
      // Nobody walks on this roof yet, but it is already laid out for what the shop keeps up there.
      if(room.hedge)for(const side of [-1,1]){
        const x=cx+side*(half-.91);
        b.box(.8,.37,depth-1.4,cream,x,roof+0.11,-depth/2);
        for(let j=1;j<depth-1;j++) b.sphere(.51,j%2?0x508a59:0x35654a,x,roof+0.53,-j-.4,{seg:7});
      }
      b.box(Math.min(width-2.4,5.2),.03,4.4,room.ground[0],cx,roof+0.11,-depth*.52);
      for(const part of [b,frontGlow,frontGlass])part.push(cx,roof+.14,-depth*.52);
      roofFeature(b,frontGlow,frontGlass,room,t);
      for(const part of [b,frontGlow,frontGlass])part.pop();
    }
    slab(width+.36,count===2 ? .07:.12,depth+.32,cream,cx,count===2?roof-.15:roof-.01,-depth/2,1);
    if(count===2){
      // The rooftop visitor and the visible grass use the same elevation.
      for(const part of [b,frontGlow,frontGlass])part.push(0,-.19,0);
      slab(width-.2,.08,depth-.2,room.ground[0],cx,roof+0.11,-depth/2,1);
      for(const z of [-.26,-depth+.26]){
        b.box(width,.09,.11,accent,cx,roof+1.05,z);
        for(let i=0;i<=bays*2;i++) b.box(.06,.94,.06,accent,cx-width/2+.15+i*(width-.3)/(bays*2),roof+0.11,z);
      }
      for(const s of [-1,1]){
        const x=cx+s*(width/2-.96);
        b.box(.82,room.hedge?.63:.3,depth-1.36,room.hedge?cream:0xb9bdc0,x,roof+0.17,-depth/2);
        if(room.hedge)for(let j=1;j<depth-1;j++) b.sphere(.56,j%2?0x588d49:0x397046,x,roof+0.89,-j-.4,{seg:7});
        else for(let j=2;j<depth-1;j+=3){
          b.box(.5,.5,.5,0x8f9aa5,x,roof+0.47,-j-.4);
          b.cyl(.2,.2,.05,0x2c343d,x,roof+0.97,-j-.4,{seg:10});
        }
      }
      if(depth>=9.5){
        for(const part of [b,frontGlow])part.push(cx,roof+0.19,-depth*.62);
        roofCentre(b,frontGlow,room,t);
        for(const part of [b,frontGlow])part.pop();
      }
      for(const part of [b,frontGlow,frontGlass])part.push(cx,roof+0.19,-3.5);
      roofFeature(b,frontGlow,frontGlass,room,t);
      for(const part of [b,frontGlow,frontGlass])part.pop();
      for(const part of [b,frontGlow,frontGlass])part.pop();
    }
    const door=site.doorFront().x-this.center;
    // Glazed ground-floor bays flank the real walk-through opening.
    const openings=[[door-1.22,door+1.22],...(site.def.shell.frontWindows??[]).map(([a,b])=>{
      const local=(x:number)=>site.toWorld({x:site.x0+x,z:0}).x-this.center;
      return [Math.min(local(a),local(b))-.11,Math.max(local(a),local(b))+.11];
    })].sort((a,b)=>a[0]-b[0]);
    let edge=cx-width/2+.22;
    for(const [right,end] of [...openings,[cx+width/2-.22,cx+width/2]]){
      const left=edge;
      edge=Math.max(edge,end);
      const span=right-left;
      if(span<.5)continue;
      const panes=Math.ceil(span/2.35);
      for(let i=0;i<panes;i++){
        const x=left+(i+.5)*span/panes;
        const w=span/panes;
        b.box(w,.54,.18,bronze,x,.05,-.3);
        b.box(w,2.17,.13,0x365262,x,.56,-.26);
        b.box(w-.1,.51,.046,0x669294,x,2.15,-.166);
        b.box(w,.073,.11,brass,x,2.1,-.134);
        for(const s of [-1,1])b.box(.045,2.69,.14,bronze,x+s*(w/2-.025),.04,-.09);
      }
    }
    for(const [left,right] of openings){
      for(const x of [left,right])b.box(.12,2.71,.2,cedar,x,.02,-.1);
      b.box(right-left,.21,.33,bronze,(left+right)/2,2.52,-.12);
    }
    if(site.def.id==='burger'){
      const plate=signMesh('TAKEAWAY','#193732','#ffe5aa',2.25,.39);
      plate.position.set(site.x0+2.5-this.center,3.09,.248);
      this.takeaway=plate;
      const backing=new Builder().box(2.38,.51,.13,brass,0,-.255,-.1,{r:.045});
      plate.add(backing.mesh(MAT.solid,false));
    }
    this.sign=shopSign(site.def.id,t.sign,'',t.signBg,t.signFg,signWidth,signWidth/SIGN_ASPECT,true);
    this.sign.position.set(signX,signY,.475);
    if(site.south)this.sign.scale.z=-1;
    if(site.south)this.sign.rotation.y=Math.PI;
    this.shell=b.mesh(MAT.solid,true);
    this.shell.add(this.lit,this.people);
    this.shell.add(this.sign);
    for(const [part,material] of [[frontGlow,MAT.glow],[frontGlass,MAT.glass]] as const){
      if(part.empty)continue;
      const mesh=part.mesh(material,false);
      this.extras.push(mesh);
      this.shell.add(mesh);
    }
    if(room.facade!=='loggia'){
      // The room's name hangs on the balcony rail, where the street camera reads it
      // under the roof's overhang.
      const w=Math.min(4.4,width*.42),h=w*.115;
      const plate=signMesh(loungeName(site.def.id).toUpperCase(),t.signBg,t.signFg,w,h);
      // A front with balconies or bay windows carries it lower and further out, clear of them.
      if(room.facade==='masonry')plate.position.set(cx,floor+.3,.82);
      else plate.position.set(cx,floor+.5,.33);
      const board=new Builder().box(w+.18,h+.14,.07,0x263f3e,0,-(h+.14)/2,-.05,{r:.03}).box(w+.26,.05,.1,brass,0,(h+.14)/2-.02,-.05);
      plate.add(board.mesh(MAT.solid,false));
      if(site.south){plate.scale.z=-1;plate.rotation.y=Math.PI;}
      this.roomSign=plate;
      this.shell.add(plate);
    }
    if(this.takeaway)this.shell.add(this.takeaway);
    this.group.add(this.shell);
    this.group.position.set(this.center,0,this.front);
    this.group.scale.z=-this.dir;
    for(let i=0;i<count;i++){
      const mesh=stairs(levels[i+1]-levels[i],accent,landing);
      mesh.position.set(this.x(i)-this.center,levels[i],0);
      mesh.scale.x=this.scale;
      this.group.add(mesh);
      this.flights.push(mesh);
    }
  }
  x(i:number){return this.center+(i?-1:1)*this.side*2.95*this.scale;}
  depth(z:number){return (z-this.front)*this.dir;}
  light(night:number,time:number){
    this.glassLight.opacity=THREE.MathUtils.smoothstep(night,.12,.87)*.94;
    this.lit.visible=this.glassLight.opacity>.015;
    this.people.visible=this.glassLight.opacity>.35;
    this.people.position.x=.135*Math.sin(time*.83+this.site.x0);
  }
  dispose(){
    this.glassLight.dispose();
    this.lit.geometry.dispose();
    this.people.geometry.dispose();
    this.balcony.geometry.dispose();
    (this.balcony.children[0] as THREE.Mesh).geometry.dispose();
    this.site.stairRoute();
    this.group.removeFromParent();
    if(this.takeaway){
      disposeObject(this.takeaway);
    }
    disposeObject(this.sign);
    if(this.roomSign)disposeObject(this.roomSign);
    for(const m of this.extras)m.geometry.dispose();
    const legacy=this.site.group.getObjectByName('shop-sign-'+this.site.def.id);
    if(legacy)legacy.visible=true;
    for(const m of [this.shell,...this.flights])m.geometry.dispose();
  }
}
