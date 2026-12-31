import {corniche} from './corniche';
import {roadSurface} from '../gfx/surfaces';
import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {carMesh,CAR_COLORS} from '../gfx/models';
import {setCarSignals,vehicleLamps,nightLens} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import type {Street} from './street';

// The two carriageways connect to the existing beach service road at the headlands.
const routes=[[-56,467.9]];
const middle=-26.5;
type Point={x:number;z:number};
type Blocked=(mesh:THREE.Mesh,x:number,z:number,rot:number)=>boolean;

export function northHighway(scene:THREE.Scene,street:Street,blocked:Blocked,wet:{value:number}){
  const b=new Builder(),lights=new Builder();
  const paint=0xeee8d8;
  const lanes:{residential:boolean;start:number;end:number;length:number;r:number;at:(d:number)=>Point & {rot:number};cars:{mesh:THREE.Mesh;d:number;speed:number}[]}[]=[];
  corniche(scene,street);
  for(const [left,right] of routes){
    const mid=(left+right)/2,w=right-left;
    const asphalt=roadSurface(w,0,15.15,wet,[1.95,5.675,9.475,13.2]);
    asphalt.position.set(mid,-.12,middle);scene.add(asphalt);
    for(let x=left+1.5;x<right;x+=1.5)b.box(.024,.008,3.9,0xb1a698,x,-.085,-36.06);
    b.box(w,.092,4,0xd3c7b7,mid,-.18,-36.06);
    for(let x=left+1.5;x<right;x+=3){
      b.box(2.96,.084,.27,0xe8dbbd,x,-.119,-34.12);
      if(x+1.5<right&&Math.round((x-left)/3)%6===0){
        b.box(.91,.024,.25,0x37434b,x,-.113,-33.82);
        for(let j=-3;j<=3;j++)b.box(.036,.017,.22,0x829193,x+j*.12,-.088,-33.82);
      }
    }
    for(const side of [-1,1]){
      b.box(w,.009,.11,paint,mid,-.115,middle+side*7.31);
      for(let x=left+12;x<right-12;x+=6){
        b.box(2.9,.009,.105,paint,x,-.114,middle+side*3.76);
        b.box(5.98,.01,.105,0xf3bc54,x,-.114,middle+side*.19);
      }
    }
    for(let x=left+14;x<right-12;x+=24){
      if(x>227&&x<309)continue;
      b.cyl(.062,.105,5.1,0x354350,x,-.1,-34.65,{seg:7});
      b.box(.12,.11,2.65,0x354350,x,4.91,-33.4);
      lights.box(.34,.09,1.05,0xffe8b5,x,4.82,-32.4);
      b.cyl(.14,.19,.53,0x36404b,x,-.09,-34.65,{seg:7});
      b.cyl(.15,.15,.075,0xc49a5d,x,.41,-34.65,{seg:7});
      const flag=x<60?0x256c61:x<227?0xbf5640:0x3c5387;
      b.box(.92,.057,.075,0x354350,x+.41,4.23,-34.65);
      b.box(.64,1.41,.055,flag,x+.47,2.81,-34.65);
      b.box(.34,.34,.071,0xffdd9f,x+.47,3.45,-34.65,{rz:.785});
      b.box(.63,.071,.08,0xffdd9f,x+.47,2.9,-34.65);
      street.obstacles.push({x0:x-.15,x1:x+.15,z0:-34.8,z1:-34.5});
      if(x+8<right-12){
        for(const s of [-1,1]){
          b.box(1.9,.012,.15,paint,x+8,-.115,middle+s*5.45);
          for(const k of [-1,1])b.box(.13,.012,1.14,paint,x+8-s*.55,-.112,middle+s*5.45+k*.36,{ry:k*s*.79});
        }
      }
    }
    // Continuous grade across the alley, gate plaza and dropped kerb.
    for(const [x,side] of [[-58,-1],[474.6,1]]){
      const bend=6.6, half=2.22;
      const sample=(d:number,offset:number,lift:number)=>{
        const angle=Math.max(0,-d/bend);
        const px=x+side*((bend+offset)*Math.cos(angle)-bend);
        const z=middle+bend+(d<0?-(bend+offset)*Math.sin(angle):d);
        const h=.037-.149*(1-THREE.MathUtils.smoothstep(z,-15.4,-13)+THREE.MathUtils.smoothstep(z,2.12,2.62));
        return [px,h+lift,z];
      };
      function ribbon(a:number,c:number,lo:number,hi:number,color:number,lift:number){
        const vertices:number[]=[];
        const count=Math.ceil((c-a)/.12);
        for(let j=0;j<=count;j++){
          const d=a+(c-a)*j/count;
          vertices.push(...sample(d,lo,lift),...sample(d,hi,lift));
        }
        const indices:number[]=[];
        for(let i=0;i<count*2;i+=2){
          if(side>0)indices.push(i,i+2,i+1,i+1,i+2,i+3);
          else indices.push(i,i+1,i+2,i+1,i+3,i+2);
        }
        const g=new THREE.BufferGeometry();
        g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
        g.setIndex(indices);g.computeVertexNormals();
        b.custom(g,color,0,0,0);
      }
      const start=-bend*Math.PI/2;
      ribbon(start,23,-half,half,0x434d59,0);
      for(const edge of [-2.08,2.08])ribbon(start,22,edge-.05,edge+.05,paint,.009);
      for(let d=start;d<21;d+=3.4)ribbon(d,d+1.62,-.052,.052,0xffc563,.012);
      for(let i=-3;i<=3;i++)ribbon(19.8,21.05,i*.54-.15,i*.54+.15,paint,.017);
    }
    for(const x of [left+25,right-25]){
      for(let i=0;i<18;i++)b.box(2.45,.012,.36,paint,x,-.099,-33.55+i*.81);
    }
  }
  // Southern residential loops use the same braking and turning rules at a lower speed.
  for(const [left,right,z,r] of [...routes.flatMap(([a,b])=>[[a,b,middle,1.9],[a,b,middle,5.62]]),
      [-54,620,53,1.97],[270,620,29,1.97]]){
      const residential=z>0;
      const start=left+8,end=right-8,span=end-start,arc=Math.PI*r;
      const length=2*(span+arc);
      // Cars turn back at the ends instead of respawning in front of drivers.
      const at=(d:number)=>{
        d%=length;
        if(d<span)return {x:start+d,z:z-r,rot:Math.PI/2};
        if(d<span+arc){
          const a=(d-span)/r;
          return {x:end+r*Math.sin(a),z:z-r*Math.cos(a),rot:Math.PI/2-a};
        }
        if(d<2*span+arc)return {x:end-(d-span-arc),z:z+r,rot:-Math.PI/2};
        const a=(d-2*span-arc)/r;
        return {x:start-r*Math.sin(a),z:z+r*Math.cos(a),rot:-Math.PI/2-a};
      };
      const count=Math.floor(length/(residential?55:31));
      const cars=Array.from({length:count},(_,i)=>{
        const d=(i+.18+(r>3?.51:0))*length/count,p=at(d);
        const mesh=carMesh(CAR_COLORS[(i+(r>3?3:0))%CAR_COLORS.length]);
        mesh.name=residential?'Southside traffic':'North Highway traffic';
        mesh.position.set(p.x,-.12,p.z);mesh.rotation.y=p.rot;
        mesh.add(vehicleLamps('car',.01,mesh));
        scene.add(mesh);street.trackRoadVehicle(mesh);
        return {mesh,d,speed:0};
      });
      lanes.push({cars,at,length,start,end,r,residential});
    }
    b.addSpatialMeshes(scene,48,false);
  scene.add(lights.mesh(nightLens,false));
  return (dt:number,playerX:number,player?:Point,friends?:readonly Point[])=>{
    for(const {cars,at,length,start,end,r,residential} of lanes){
      if ((playerX<start-120 || playerX>end+120) &&
          !friends?.some(p=>p.x>=start-120 && p.x<=end+120)) continue;
      for(let i=0;i<cars.length;i++){
        const car=cars[i],mesh=car.mesh,p=mesh.position;
        const gap=(length+cars[(i+1)%cars.length].d-car.d)%length;
        const ahead=at(car.d+Math.min(7,1.6+car.speed*car.speed/20));
        const near=at(car.d+(car.speed===0?1.35:.74)+car.speed*dt);
        const crossing=(q:Point)=>Math.hypot(q.x-ahead.x,q.z-ahead.z)<2.75;
        const slow=Math.min(p.x-start,end-p.x)<9;
        const stop=gap<(car.speed===0?6.7:5.6)||!!(player&&crossing(player))||friends?.some(crossing)||blocked(mesh,ahead.x,ahead.z,ahead.rot);
        const cruise=slow?3:residential?5.6:r>3?8:10;
        const target=stop?0:Math.min(cruise,Math.sqrt(16*Math.max(0,gap-5.6)));
        car.speed+=THREE.MathUtils.clamp(target-car.speed,-11*dt,3*dt);
        const distance=(car.d+car.speed*dt)%length;
        const next=at(distance);
        if(blocked(mesh,near.x,near.z,near.rot)||blocked(mesh,next.x,next.z,next.rot))car.speed=0;
        else{
          car.d=distance;mesh.position.set(next.x,-.12,next.z);mesh.rotation.y=next.rot;
        }
        setCarSignals(mesh,false,car.speed>target||car.speed===0?1:0);
      }
    }
  };
}

const names=['NORTH BOOKS','FORM STUDIO','CLOVER FLORIST','NIGHT OWL','MOTO WORKS','HONEY & OAT','VINYL CLUB','ARCADE 8'];
export function shopfront(scene:THREE.Scene,b:Builder,x:number,w:number,i:number,inset:number){
  const accent=[0xa84437,0x196962,0x315780,0x77424b][i%4];
  b.box(w,.13,.84,accent,x,2.66,-37.56);
  b.box(w,.64,.24,accent,x,2.01,-37.78);
  for(const s of [-1,1]){
    b.box(w*.34,1.78,.15,0x284553,x+s*w*.305,.1,-37.88);
    b.box(.09,1.9,.17,0xe4d7c5,x+s*w*.31,.02,-37.86);
    b.box(w*.33,.26,.18,0xa0c7cb,x+s*w*.305,1.49,-37.85);
  }
  b.box(w*.235,1.96,.16,0x192d3c,x,-.06,-37.85);
  b.box(.065,1.94,.19,0xffde9a,x,-.06,-37.83);
  const shop=i%names.length;
  for(const s of [-1,1]){
    const cx=x+s*w*.305;
    b.box(.12,2.03,.23,0xe7d4b7,x+s*(w/2-.075),-.07,-37.82);
    b.box(w*.34,.15,.21,0x89543c,cx,.12,-37.77);
    b.box(w*.33,.062,.26,0xe8c790,cx,.68,-37.74);
    // Display silhouettes differ by trade, even from a moving car.
    if(shop===2||shop===5){
      for(let j=-1;j<=1;j++){
        const px=cx+j*w*.096;
        b.cyl(.13,.09,.22,0xbf7754,px,.74,-37.72,{seg:6});
        b.sphere(.19,shop===2?0x719d5e:0xffc769,px,1,-37.72,{sy:shop===2?1.3:.66,seg:6,rings:3});
      }
    }else if(shop===0||shop===1){
      for(let j=-3;j<=3;j++)b.box(w*.032,.28+.18*Math.cos(j+i)**2,.14,[0xe3b65d,0x90b9ae,0xc7654f][(j+3)%3],cx+j*w*.04,.75,-37.71);
    }else{
      b.box(w*.2,.54,.14,0x182b37,cx,.78,-37.71);
      b.box(w*.18,.43,.038,shop===7?0xa47ce5:0x6799a9,cx,.84,-37.624);
    }
  }
  if(shop===2||shop===5||shop===0){
    for(let j=-4;j<=4;j++)b.box(w/9-.01,.085,.83,j%2?accent:0xffebc4,x+j*w/9,1.85,-37.42,{rx:.29});
  }else{
    b.box(w*.34,.15,.91,accent,x,1.91,-37.43);
    b.box(w*.34,.042,.055,0xf7daa5,x,1.94,-36.95);
  }
  const sign=signMesh(names[i%names.length],'#'+accent.toString(16),'#fff6db',Math.min(4.1,w*.88),.57);
  sign.position.set(x,2.31,-37.4-inset);scene.add(sign);
}
