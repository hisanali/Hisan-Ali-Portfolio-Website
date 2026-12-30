import { crown, rod } from './car-styles';
import { BOARDS, cityBus } from './coachwork';
import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { CAB_PAINT, carMesh, truckMesh, vanMesh } from './models';
import { pickupMesh } from './furniture-pickup';
import { signMesh } from './labels';
import { carGroundShadow } from './car-shadow';
import type { VehicleKind } from '../online/home-car';

function minibus(color:number) {
  const b=new Builder(); cityBus(b,color);
  const bus=b.mesh(MAT.solid,true);
  const route=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.2,.2);
  route.position.set(0,BOARDS.front.y,BOARDS.front.z); route.rotation.x=BOARDS.front.lean;
  const shadow=carGroundShadow();
  shadow.scale.set(1.18,1,1.45);
  const rear=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.0,.17);
  rear.position.set(0,BOARDS.rear.y,BOARDS.rear.z);
  rear.rotation.set(-BOARDS.rear.lean,Math.PI,0);
  bus.add(route,rear,shadow);
  return bus;
}

export function fleetMesh(kind:VehicleKind,color:number):THREE.Mesh {
  if(kind==='bus') return minibus(color);
  if(kind==='pickup') return pickupMesh(color);
  if(kind==='van') return vanMesh(color);
  if(kind==='truck') return truckMesh(color);
  if(kind!=='taxi') return carMesh(color,true);
  const taxi=carMesh(CAB_PAINT,true), b=new Builder(),trim=0x202933,CHROME=0xd8d1be;
  // A roof on slim pillars that lean in all round, so the driver and the fare can still be seen.
  const windshield=taxi.children.find(o=>o instanceof THREE.Mesh && o.material===MAT.glass)!;
  windshield.scale.set(1,1.92,1);
  windshield.position.set(0,1.355,.435); windshield.rotation.x=-.42;
  const panes=new Builder(), lean=.115, top=1.86;
  for(const side of [-1,1]){
    const low=side*.8, high=low-side*.12;
    rod(b,[low,.86,.67],[high,top,.21],.032,CAB_PAINT);
    rod(b,[low,.86,-.46],[high,top,-.44],.03,trim);
    rod(b,[low,.84,-1.42],[high,top,-1.02],.055,CAB_PAINT); rod(b,[low*1.0,.86,-1.3],[high,top,-.95],.02,CHROME);
    b.box(.06,.05,2.12,CHROME,side*.805,.85,-.38,{r:.022});
    b.box(.05,.05,1.32,CHROME,high,top-.02,-.4,{r:.02});
    panes.fin([[-1.36,0],[.65,0],[.2,1.0],[-.98,1.0]],.012,0xb1d8df,low,.87,0,{ry:-Math.PI/2,rx:side*lean});
    b.box(.021,.14,2.01,trim,side*.893,.565,-.24);
    for(let i=0;i<18;i++)for(let j=0;j<2;j++)if((i+j)%2===0)
      b.box(.024,.066,.109,0xffedbd,side*.894,.57+j*.066,-1.176+i*.11);
    for(const z of [-1.02,-.22])b.box(.04,.048,.19,trim,side*.875,.765,z,{r:.017});
  }
  panes.box(1.42,1.06,.019,0x95c1ce,0,.86,-1.2,{rx:.38});
  taxi.add(panes.mesh(MAT.glass,false));
  b.custom(crown(1.5,1.46,.13),CAB_PAINT,0,1.9,-.4); b.box(1.5,.06,1.46,CAB_PAINT,0,1.85,-.4,{r:.028});
  b.box(.81,.063,.34,trim,0,2.06,-.31,{r:.03});
  b.box(.74,.24,.25,0xffeeae,0,2.115,-.31,{r:.04});
  taxi.add(b.mesh(MAT.solid,true));
  for(const side of [-1,1]){
    const sign=signMesh('TAXI','#ffefac','#302924',.68,.21);
    sign.position.set(0,2.235,-.31+side*.13);
    sign.rotation.y=side<0?Math.PI:0;
    taxi.add(sign);
  }
  return taxi;
}
