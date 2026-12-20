import { randomLook, staffLook, type CharacterRenderer, type Pose } from '../gfx/characters';
import { aircraft } from './international';
import {openWater} from '../gfx/open-water';
import * as THREE from 'three';
import { AIRLINER, SKYLINE_DOCK, skylineFlight } from '../config/airfield';
import { formatCash } from '../config/economy';
import { bus } from '../core/state';
import type { Game } from '../core/game';
import { Builder, MAT, disposeObject } from '../gfx/builder';
import { signMesh } from '../gfx/labels';
import { fitAirliner, planeMesh } from '../gfx/skyline-airliner';
import { floweringTree, palm, tree } from '../gfx/trees';
import type { AABB } from './nav';
import type { Site } from './site';

// Holiday flights. During a boarding call the player can walk to the gate, buy a seat and
// fly out on the scheduled plane. The camera rides along for the taxi and the take-off, the
// plane lands on a small island, and the player walks about there until they fly home.

/** Where the island lies: far enough south that the city is over the horizon. */
export const ISLE = { x: 200, z: 300, a: 46, b: 21.5 };
/** Where the plane stops on the island's strip, and where its door and the foot of its steps are. */
const STAND = { x: -12, z: -12 };
const DOOR = { x: STAND.x + AIRLINER.doorX * AIRLINER.lengthScale, z: STAND.z + AIRLINER.doorSide * AIRLINER.spanScale };
const STEPS = 3.9;
const LANDING = 7.2, LEAVING = 7.6, CLIMB_OUT = 17.2;

interface Look { sand: number; grass: number; sea: number; shallows: number; roof: number; wall: number; plants: 'palm' | 'blossom' | 'pine'; tag: [string, string] }
const LOOKS: Record<string, Look> = {
  'Seabrook Bay': { sand: 0xf2dfb2, grass: 0x8cc267, sea: 0x3aa7c9, shallows: 0x7fd6e0, roof: 0xd9793b, wall: 0xfff3dc, plants: 'palm', tag: ['#1f5a73', '#fff3dc'] },
  'Juniper Isle': { sand: 0xf7ecd0, grass: 0x6fb07a, sea: 0x2fb5b0, shallows: 0x8fe6d6, roof: 0xc9a35a, wall: 0xf6e7c8, plants: 'blossom', tag: ['#2c6b4f', '#fff6da'] },
  'Cedar Harbour': { sand: 0xd6cdbb, grass: 0x5f9a5c, sea: 0x3b83b8, shallows: 0x7fb7d6, roof: 0x9a3f35, wall: 0xe9eef0, plants: 'pine', tag: ['#7a2f28', '#fdf3e2'] },
};
export const DESTINATIONS = Object.keys(LOOKS);
// T2 stopovers share the island terminal layout and stay outside the holiday rewards.
LOOKS.Singapore = {...LOOKS['Juniper Isle'], grass:0x529266, roof:0x216b72, plants:'palm'};
LOOKS['Malé'] = {...LOOKS['Seabrook Bay'], sea:0x159ca9, shallows:0x76e3db, roof:0x995843};
LOOKS.Dubai = {...LOOKS['Seabrook Bay'], grass:0xcbb784, roof:0xbf923e, wall:0xffecd5};

// One shared footprint keeps the two crossing paths open on every island.
const columns = [-11,-5].flatMap(x=>[1.5,6].map(z=>({x,z})));
function arrivalCourt(b:Builder, glow:Builder, name:string, look:Look){
  const garden=name==='Singapore', pier=name==='Malé', souk=name==='Dubai';
  if(pier){
    for(let i=0;i<24;i++) b.box(7.4,.038,.273,i%3===0?0xc69368:0xb68057,-8,.036,.45+i*.285);
  }else{
    b.box(7.4,.026,6.8,souk?0xe2c59b:0xeadfc7,-8,.035,3.75);
    for(let k=0;k<3;k++) b.cyl(1.37-k*.29,1.37-k*.29,.005,k===1?0xffe7b8:look.roof,-8,.062+k*.006,3.75,{seg:8});
  }
  for(const {x,z} of columns){
    b.cyl(.57,.46,.43,pier?0x715033:0xf2dcc0,x,.07,z,{seg:8});
    if(garden){
      b.cyl(.18,.33,3.25,0x68465f,x,.48,z,{seg:9});
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5, dx=Math.cos(a),dz=Math.sin(a);
        b.cyl(.048,.07,2.25,0xab5784,x+dx*.77,2.68,z+dz*.77,{rz:-.54,ry:-a,seg:6});
        b.sphere(.5,i%2?0x428c62:0x73a956,x+dx*1.12,4.65,z+dz*1.12,{sy:.52,seg:7});
        glow.sphere(.085,0xffb2db,x+dx*1.27,4.41,z+dz*1.27,{seg:6});
      }
      b.cyl(1.26,.22,.97,0x754568,x,3.65,z,{seg:10});
    }else if(pier||souk){
      b.cyl(.14,.21,2.85,pier?0x845935:0xfbf0cf,x,.48,z,{seg:8});
      for(const y of [.5,2.8,3.15])b.cyl(.23,.23,.1,pier?0xd8bb84:0xb7853d,x,y,z);
      glow.cyl(.135,.135,.38,0xffdd8d,x,2.29,z,{seg:8});
    }else{
      b.sphere(.5,look.grass,x,.68,z,{sy:.75,seg:8});
      for(const d of [-.24,0,.24])b.sphere(.12,look.roof,x+d,1-Math.abs(d)*.44,z,{seg:6});
    }
  }
  if(pier){
    for(const x of [-11,-5])b.box(.25,.2,5.3,0x77482e,x,3.27,3.75);
    // Keep a skylight over the crossing so the overhead camera sees the player.
    for(let i=0;i<16;i++){
      const z=1.24+i*.335;
      if(i===0||i===15)b.box(6.8,.15,.19,0xaa7044,-8,3.47,z);
      else for(const x of [-10.35,-5.65])b.box(2.1,.15,.12,0xaa7044,x,3.47,z);
    }
    for(const x of [-10.35,-5.65])for(let i=0;i<10;i++){
      const t=i/9;
      b.box(1.85,.05,.53,i%5===0?0xfff7dd:0x219d9f,x,3.62-.63*Math.sin(t*Math.PI),1.5+t*4.5,{rx:.41*Math.cos(t*Math.PI)});
    }
  }
  if(souk){
    for(const x of [-11,-5]){
      b.box(.53,.36,5.24,0xd9ae72,x,3.24,3.75);
      b.box(.68,.1,5.4,0x976235,x,3.6,3.75);
      for(let i=0;i<10;i++)b.box(.43,.16,.23,0xf2d29a,x,3.7,1.4+i*.52);
    }
    for(const z of [1.5,6]){
      b.box(6,.24,.34,0xb58247,-8,3.32,z);
      for(const d of [-1,1])for(let i=0;i<6;i++){
        const w=1.72-i*.265;
        b.box(w,.135,.31,0xecc789,-8+d*(3-w/2),3.19-i*.13,z);
      }
      b.cyl(.03,.03,.45,0x563834,-8,2.87,z);
      glow.sphere(.24,0xffbd55,-8,2.68,z,{sy:1.45,seg:8});
      b.cyl(.05,.26,.16,0xb07838,-8,2.9,z,{seg:8});
    }
  }
}

/** Everything standing on the island that a person walks round, in island coordinates. */
const SOLIDS: [number, number, number, number][] = [
  ...columns.map(({x,z}):[number,number,number,number]=>[x-.54,x+.54,z-.54,z+.54]),
  [STAND.x - 19, STAND.x + 21, STAND.z - 1.7, STAND.z + 1.7], // the aircraft
  [DOOR.x - 0.75, DOOR.x - 0.55, DOOR.z, DOOR.z + STEPS], [DOOR.x + 0.55, DOOR.x + 0.75, DOOR.z, DOOR.z + STEPS], // rails of the steps
  [4,4.2,1,7],[20,20.2,1,7],[4,10,1,1.2],[14,20,1,1.2],
  [4,10,6.8,7],[14,20,6.8,7],[5,9,3,4],[15,19,4,5],
  [25,28,1,4], // terminal, baggage counter and control tower
  [-19.2, -13.8, 5.0, 6.6], // beach bar
  [17.3, 18.7, 11.3, 12.7], // camp fire
];

function lounger(b: Builder, x: number, z: number, towel: number, ry: number) {
  b.push(x, 0, z, ry);
  b.box(0.62, 0.08, 1.4, 0xfdfaf2, 0, 0.24, 0.1, { r: 0.03 });
  b.box(0.62, 0.08, 0.66, 0xfdfaf2, 0, 0.4, -0.78, { rx: -0.6, r: 0.03 });
  b.box(0.4, 0.03, 1.2, towel, 0, 0.32, 0.12);
  for (const s of [-1, 1]) for (const dz of [-0.5, 0.66]) b.box(0.05, 0.24, 0.05, 0xb9a98a, s * 0.26, 0, dz);
  b.pop();
}

function buildIsle(name: string): THREE.Group {
  const look = LOOKS[name] ?? LOOKS['Juniper Isle'];
  const group = new THREE.Group(), b = new Builder(), glow = new Builder();
  const dark = 0x2c343d, wood = 0x8a5a3a;
  // Sea, shallows, beach and the green middle.
  const ocean=openWater(group,'island',0,-.094,0,230,230);
  ocean.material.color.setHex(look.sea).multiplyScalar(.7);
  b.cyl(1, 1, 0.05, look.shallows, 0, -0.16, 0, { seg: 40, sx: 58, sz: 32 });
  b.cyl(1, 1.03, 0.11, look.sand, 0, -0.11, 0, { seg: 44, sx: 50, sz: 25 });
  b.cyl(1, 1, 0.03, look.grass, 3, 0, -5, { seg: 36, sx: 40, sz: 14 });
  // The landing strip along the back of the island, with a hardstanding by the steps.
  // Raised causeway extends beyond both headlands. Keep the approach clear.
  b.box(154,.48,12,0x777e83,0,-.45,STAND.z);
  b.box(153,.025,10,0x444d57,0,.03,STAND.z);
  for(let x=-68;x<=68;x+=4)b.box(2,.012,.15,0xfffbeb,x,.055,STAND.z);
  for(const side of [-1,1]){
    b.box(151,.01,.12,0xf6fbfc,0,.056,STAND.z+side*4.74);
    for(let x=-76;x<=76;x+=4)
      glow.sphere(.105,Math.abs(x)>72?0x66ffbc:0xffeda5,x,.13,STAND.z+side*5.1,{seg:6});
    for(let k=1;k<=5;k++)for(const end of [-1,1])
      b.box(3,.012,.38,0xffffff,72*end,.055,STAND.z+side*k*.76);
    for(const d of [56,59])b.box(1.65,.012,.65,0xffffff,-d,.055,STAND.z+side*2.45);
  }
  b.box(34,.021,7.9,0x8d999c,8,.03,-3);
  b.box(2.6,.013,8,0xd3cabc,DOOR.x,.053,-3);
  for(let k=0;k<12;k++)b.box(.58,.012,1.55,0xfff6df,DOOR.x+k*1.16,.056,-1);
  const stairs=new Builder();
  // Mobile steps roll into place after the engines slow down.
  const steps = 9, rise = SKYLINE_DOCK.floorY / steps, run = STEPS / steps;
  for (let i = 0; i < steps; i++) stairs.box(1.1, rise * (steps - i), run + 0.01, i % 2 ? 0xdfe4e8 : 0xcfd6dc, DOOR.x, 0, DOOR.z + (i + 0.5) * run);
  for (const s of [-1, 1]) {
    stairs.box(0.06, 0.06, Math.hypot(STEPS, SKYLINE_DOCK.floorY), 0xf2c230, DOOR.x + s * 0.6, SKYLINE_DOCK.floorY / 2 + 0.86, DOOR.z + STEPS / 2, { rx: Math.atan2(SKYLINE_DOCK.floorY, STEPS) });
    for (let i = 0; i <= 3; i++) stairs.box(0.05, 0.9, 0.05, 0xf2c230, DOOR.x + s * 0.6, SKYLINE_DOCK.floorY * (1 - i / 3), DOOR.z + i * STEPS / 3);
    stairs.cyl(0.22, 0.22, 0.14, dark, DOOR.x + s * 0.66, 0.02, DOOR.z + 0.6, { rz: Math.PI / 2, seg: 10 });
  }
  const ramp=stairs.mesh();ramp.name='Mobile stairs';group.add(ramp);
  // Open central passage from the apron to the resort.
  const frame=0x25455b, glass=0x5794aa;
  b.box(16.2,.055,6,0xe6ddc8,12.1,.03,4);
  for(const x of [4.1,20.1])b.box(.2,3.8,6,look.wall,x,.04,4);
  const roof=new Builder(),front=new Builder(),frontLights=new Builder();
  for(const z of [1.1,6.9]){
    const wall=z>4?front:b;
    for(const x of [7,17]){
      wall.box(6,.65,.2,look.wall,x,.04,z);
      wall.box(6,2.45,.15,glass,x,.69,z);
      for(let i=-3;i<=3;i++)wall.box(.075,3.15,.22,frame,x+i,.04,z);
    }
    wall.box(16.2,.74,.24,frame,12.1,3.12,z);
    (z>4?frontLights:glow).box(16,.055,.27,0xffdc85,12.1,3.15,z);
    const sign=signMesh(z>4?'DEPARTURES   /   01':'ARRIVALS   /   '+name.toUpperCase(),look.tag[0],look.tag[1],8,.62);
    sign.position.set(12,3.51,z+(z>4?.15:-.15));if(z<4)sign.rotation.y=Math.PI;group.add(sign);
    if(z>4)sign.name='Departures sign';
  }
  const facade=front.mesh();facade.add(frontLights.mesh(MAT.glow,false));
  for(let i=0;i<9;i++){
    const x=4+i*2;
    roof.box(1.997,.18,8,look.roof,x,3.9+.025*(i-4)**2,4);
    roof.box(.12,.21,8.3,look.wall,x,3.9+.025*(i-4)**2,4);
  }
  b.box(4,.95,1,frame,7,.08,3.5);
  b.box(4.1,.09,1.1,look.roof,7,1.03,3.5);
  for(let i=0;i<4;i++){
    b.box(.62,.5,.4,[0xdb7355,0x42ada2,0xf1bf59,0x4184b9][i],5.7+i*.84,1.13,3.5,{r:.06});
    b.box(.72,.48,.69,frame,15.6+i*.85,.09,4.5);
    b.box(.72,.62,.13,glass,15.6+i*.85,.5,4.8);
  }
  const desk=signMesh('FLY HOME',look.tag[0],'#ffffff',3,.54);
  desk.position.set(7,1.82,3.97);group.add(desk);
  for(const x of [5.6,8.4])b.box(.055,.8,.055,frame,x,1.05,3.92);
  // Octagonal tower with wraparound glazing and a rooftop beacon.
  b.cyl(1.12,1.55,6.2,look.wall,26.5,0,2.5,{seg:8});
  b.cyl(2.27,1.12,.84,frame,26.5,6.2,2.5,{seg:8});
  b.cyl(2.1,1.86,1.5,glass,26.5,7,2.5,{seg:8});
  b.cyl(2.35,2.35,.31,look.roof,26.5,8.5,2.5,{seg:8});
  b.cyl(.05,.07,1.85,frame,26.5,8.8,2.5);
  glow.sphere(.18,0xff4739,26.5,10.7,2.5);
  b.cyl(0.03, 0.04, 2.6, 0xf4f7fa, 11.4, 0.03, -3.6);
  b.cyl(0.07, 0.22, 0.9, 0xff7a2f, 11.85, 2.5, -3.6, { rz: Math.PI / 2, seg: 8 });
  arrivalCourt(b,glow,name,look);
  // Beach bar under thatch, with stools and lanterns.
  b.box(5.0, 1.05, 1.2, wood, -16.5, 0, 5.8, { r: 0.04 });
  b.box(5.3, 0.1, 1.5, 0xe9c68f, -16.5, 1.05, 5.8, { r: 0.03 });
  for (const x of [-18.9, -14.1]) for (const z of [5.1, 6.5]) b.box(0.14, 2.7, 0.14, wood, x, 0, z);
  for (const s of [-1, 1]) b.box(5.9, 0.16, 1.7, look.roof, -16.5, 2.86, 5.8 + s * 0.66, { rx: s * 0.5 });
  for (let k = 0; k < 5; k++) {
    b.cyl(0.07, 0.05, 0.3, [0x57c785, 0xf28a2e, 0x4c8df6, 0xe24a3b, 0xffc23d][k], -18.3 + k * 0.9, 1.15, 5.6, { seg: 8 });
    if (k < 4) { b.cyl(0.2, 0.2, 0.06, 0xe9c68f, -17.9 + k * 0.95, 0.72, 7.5, { seg: 10 }); b.cyl(0.04, 0.06, 0.72, dark, -17.9 + k * 0.95, 0, 7.5); }
  }
  for (const x of [-19.3, -13.7]) { b.cyl(0.04, 0.05, 1.6, wood, x, 0, 7.6); glow.sphere(0.13, 0xffc45a, x, 1.7, 7.6, { seg: 6 }); }
  // Loungers under parasols along the water.
  const towels = [0x3fa7c4, 0xffc23d, 0xff7663, 0x57c785];
  for (let k = 0; k < 4; k++) {
    const x = -7 + k * 6.4, z = 13.4 + (k % 2) * 1.2;
    b.cyl(0.03, 0.03, 2.1, 0xf3efe6, x, 0, z);
    b.cyl(0.06, 1.2, 0.36, k % 2 ? 0xfdfaf2 : look.roof, x, 1.86, z, { seg: 8 });
    lounger(b, x - 0.8, z + 0.5, towels[k], Math.PI + 0.1);
    lounger(b, x + 0.8, z + 0.5, towels[(k + 1) % 4], Math.PI - 0.1);
  }
  // Camp fire, logs to sit on, a beach ball and boards stuck in the sand.
  b.push(0,0,4);glow.push(0,0,4);
  for (let k = 0; k < 8; k++) b.sphere(0.17, 0x8f9aa5, 18 + 0.55 * Math.cos(k * 0.785), 0.06, 8 + 0.55 * Math.sin(k * 0.785), { seg: 6, sy: 0.7 });
  for (let k = 0; k < 3; k++) b.cyl(0.07, 0.07, 0.8, 0x6b422b, 18, 0.2, 8, { rz: 1.0, ry: k * 2.1 });
  glow.cyl(0.02, 0.24, 0.6, 0xff9b3d, 18, 0.2, 8, { seg: 7 });
  glow.cyl(0.02, 0.13, 0.42, 0xffe08a, 18.05, 0.22, 8.02, { seg: 6 });
  for (const [x, z, ry] of [[16.2, 8.2, 0.2], [19.6, 7.2, -0.4], [18.2, 9.9, 1.5]]) b.cyl(0.2, 0.2, 1.5, 0x8a5a3a, x, 0.2, z, { rz: Math.PI / 2, ry, seg: 8 });
  b.pop();glow.pop();
  b.sphere(0.3, 0xfdfaf2, 3.4, 0.3, 10.2, { seg: 10 });
  b.sphere(0.305, 0xe24a3b, 3.4, 0.3, 10.2, { seg: 10, sx: 0.4 });
  for (let k = 0; k < 3; k++) b.box(0.5, 2.1, 0.07, [0xff7663, 0x3fa7c4, 0xffc23d][k], 24 + k * 0.8, 0, 3.6, { rx: -0.14, r: 0.03 });
  // A rowing boat pulled up on the sand and a jetty out over the water.
  b.box(1.3, 0.4, 3.2, 0xfdfaf2, -27, 0, 12.5, { ry: 0.5, r: 0.12 });
  b.box(1.0, 0.1, 2.8, look.roof, -27, 0.34, 12.5, { ry: 0.5 });
  for (let k = 0; k < 9; k++) b.box(1.8, 0.08, 0.9, k % 2 ? 0xb98f66 : 0xa87f58, 30, 0.02, 17.5 + k * 0.95);
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) b.cyl(0.09, 0.09, 1.2, 0x6b422b, 30 + s * 0.9, -0.7, 17.5 + k * 1.9, { seg: 6 });
  // Planting round the edges, well clear of the strip.
  const spots: [number, number, number][] = [[-34, 2, 1.2], [-30, 8, 1], [-22, 12, 1.1], [-12, 9, 0.9], [-2, 6, 1.15],  [22, 12, 1.2], [29, 6, 1], [36, 0, 1.1], [34, 9, 0.9],
    [-38, -3, 1], [-24, 3, 1.1], [14, 14, 1], [-13, 15, 1.05], [38, -5, 1.2], [-41, 4, 0.9], [8.5, 9.5, 0.85], [31, -2, 1.1]];
  spots.forEach(([x, z, s], i) => {
    b.push(x, 0, z, i * 1.9, s * 1.25);
    if (look.plants === 'pine') tree(b, 1.05, i, 'park');
    else if (look.plants === 'blossom' && i % 3 === 0) floweringTree(b, 0.9, i);
    else palm(b, 1, ((i % 5) - 2) * 0.1);
    b.pop();
  });
  for (let k = 0; k < 26; k++) {
    const a = k * 2.4, r = 0.55 + (k % 5) * 0.08, x = 43 * r * Math.cos(a), z = 19 * r * Math.sin(a) + 3;
    if (z < 0 || (x>2 && x<29 && z<9)) continue;
    b.sphere(0.34, k % 2 ? 0x4c9a4f : 0x2f7a43, x, 0.2, z, { seg: 6, sy: 0.8 });
    if (k % 3 === 0) b.sphere(0.12, [0xff7663, 0xffc23d, 0xf4f7fa][k % 3 === 0 ? (k / 3) % 3 : 0], x + 0.2, 0.42, z + 0.1, { seg: 6 });
  }
  const ground = b.mesh(MAT.solid, true);
  group.add(ground, glow.mesh(MAT.glow, false));
  const board = signMesh(name.toUpperCase(), look.tag[0], look.tag[1], 7.2, 1.14);
  board.position.set(12,4.98,3.9);
  const back = new Builder().box(7.4, 1.18, 0.08, dark, 0, -.58, -0.05, { r: 0.03 });
  board.add(back.mesh(MAT.solid, false));
  const canopy=roof.mesh();
  canopy.name='Terminal canopy';canopy.add(board,facade,group.getObjectByName('Departures sign')!);group.add(canopy);
  group.position.set(ISLE.x, 0, ISLE.z);
  return group;
}

function shadeOf(colour: number) {
  const c = new THREE.Color(colour).multiplyScalar(0.8);
  return c.getHex();
}

type Phase = 'international' | 'none' | 'seated' | 'out' | 'landing' | 'there' | 'leaving';

export class HolidayFlight {
  private readonly host=staffLook({shirt:0xf9eed9,pants:0x263643,hat:'tie'},3);
  private readonly vendor=staffLook({shirt:0x146f79,pants:0x374450,hat:'cap',hatColor:0xf5bc54},5);
  private readonly guests=Array.from({length:6},()=>randomLook());

  drawVisitors(chars:CharacterRenderer,t:number){
    if(!this.isle?.visible)return;
    const {x,z}=ISLE;
    const idle:Pose={phase:t*2,stride:0,carrying:false,sitting:false,hop:0};
    const p=this.game.player;
    const nearby=this.ashore && Math.hypot(p.x-x+1.4,p.z-z-2)<4;
    chars.draw(x-1.4,.03,z+2,nearby?Math.atan2(p.x-x+1.4,p.z-z-2):-2.4,this.host,
      {...idle,wave:nearby&&t%4<1.5?1:0});
    // Walk along the outside of the four columns. Face the tangent through turns.
    for(let i=0;i<3;i++){
      const a=.32*t+i*2.09;
      const dx=-5.2*Math.sin(a),dz=4.2*Math.cos(a);
      chars.draw(x-8+5.2*Math.cos(a),.035,z+3.75+4.2*Math.sin(a),Math.atan2(dx,dz),this.guests[i],
        {...idle,phase:t*6.4+i,stride:Math.hypot(dx,dz)/5.2});
    }
    // Serve the two occupied stools, leaving a clear aisle to the beach.
    const a=t*.65;
    chars.draw(x-16.5+1.38*Math.sin(a),0,z+4.46,0,this.vendor,
      {...idle,phase:t*5,stride:.5*Math.abs(Math.cos(a)),gesture:Math.abs(Math.cos(a))<.35?'pour':undefined});
    for(const i of [0,1]){
      const guest=this.guests[3+i];
      chars.draw(x-17.9+i*2.85,.78-.36*guest.scale,z+7.5,Math.PI+(i?1:-1)*.32,guest,
        {...idle,sitting:true,phase:t*2+i,picnicSnack:true});
    }
    chars.draw(x+7,.09,z+2.36,0,this.guests[5],{...idle,gesture:'inspect'});
  }

  phase: Phase = 'none';
  /** What the camera follows while the player is in the air. */
  readonly focus = new THREE.Vector3();
  /** Island obstacles, in world coordinates, for the player's collision list. */
  readonly obstacles: AABB[] = SOLIDS.map(([x0, x1, z0, z1]) => ({ x0: ISLE.x + x0, x1: ISLE.x + x1, z0: ISLE.z + z0, z1: ISLE.z + z1 }));
  destination = '';
  private panel = document.createElement('div');
  private status = document.createElement('span');
  private button = document.createElement('button');
  private veil = document.createElement('div');
  private isle?: THREE.Group;
  private jet?: THREE.Mesh;
  private animateJet?: ReturnType<typeof fitAirliner>;
  private stairs?: THREE.Object3D;
  private clock = 0;
  private lastT = 0;
  private fading = false;
  private shownRiding = false;
  constructor(private game: Game, private site: Site, layer: HTMLElement) {
    this.panel.className = 'airport-view flight-view';
    this.panel.hidden = true;
    this.button.type = 'button';
    this.button.onclick = () => this.press();
    this.status.setAttribute('role', 'status');
    this.panel.append(this.button, this.status);
    this.veil.className = 'flight-veil';
    layer.append(this.panel, this.veil);
  }
  /** In a seat: the camera follows the aircraft and the player cannot walk. */
  private stairOffset=0;
  private route?: {index:number; takeoff:number};
  private get standX(){
    return this.route?.index===1 ? DOOR.x-4.5 : this.route?.index===2 ? DOOR.x-3.5 : STAND.x;
  }
  boardInternational(){
    const g=this.game, route=g.international.boarding(this.seconds);
    if(!route||this.away||this.fading)return false;
    this.route=route;
    this.destination=route.destination;
    this.phase='international';
    const p=g.player;
    p.aboard=true;
    p.sitting=false;
    p.vx=p.vz=0;
    this.focus.copy(g.international.focus);
    g.relocated(this.focus.x,this.focus.z);
    g.audio.tap();
    return true;
  }
  get riding() { return this.phase==='international' || this.phase === 'seated' || this.phase === 'out' || this.phase === 'landing' || this.phase === 'leaving'; }
  get away() { return this.phase !== 'none'; }
  /** Whether the player stands on the island. */
  get ashore() { return this.phase === 'there'; }
  /** The gate at home, where the game reopens if it is closed mid-holiday. */
  exit() { return this.away ? this.gate() : undefined; }
  private gate() {
    if(this.route)return {x:579,z:-4};
    const dep = this.site.def.departures!;
    return { x: this.site.x0 + dep.door[0], z: dep.door[1] + 1.25 };
  }
  fare() { return Math.max(1, Math.round(this.site.fareOf())); }
  /** Standing at the gate, free to board. */
  private atGate() {
    const p = this.game.player, g = this.gate();
    return this.site.owned && !p.unavailable && !p.cycling && Math.abs(p.y) < 0.2 && Math.abs(p.x - g.x) < 3.2 && p.z < g.z + 2.6 && p.z > -this.site.depth - 0.2;
  }
  private atDepartureDesk() {
    const p=this.game.player;
    return Math.hypot(p.x-ISLE.x-7,p.z-ISLE.z-4.8)<1.9;
  }
  private atSteps() {
    const p = this.game.player;
    return Math.hypot(p.x - ISLE.x - DOOR.x, p.z - ISLE.z - DOOR.z - STEPS - 0.9) < 3.2;
  }
  private press() {
    const g = this.game, p = g.player;
    if (!g.input.enabled || this.fading) return;
    if (this.phase === 'none') {
      if (!this.atGate() || !this.site.boardingOpen() || !g.spend(this.fare())) return;
      this.destination = skylineFlight(this.seconds).destination;
      p.aboard = true;
      p.vx = p.vz = 0;
      p.sitting = false;
      this.phase = 'seated';
      g.audio.tap();
      g.floats.show(p.x, 1.9, p.z, 'Boarding · ' + this.destination, 'good');
    } else if (this.phase === 'there' && (this.atSteps() || this.atDepartureDesk())) {
      p.aboard = true;
      p.vx = p.vz = 0;
      this.phase = 'leaving';
      this.clock = 0;
      g.audio.tap();
    }
  }
  private seconds = 0;
  /** Called every drawn frame, after the airport has placed its aircraft. */
  update(seconds: number, dt: number) {
    const g = this.game, p = g.player;
    this.seconds = seconds;
    const flight = skylineFlight(seconds), t = flight.t, f = g.airport.frame;
    if(this.phase==='international' && this.route){
      if(seconds>=this.route.takeoff+23)this.fade(()=>this.land());
      else this.focus.copy(g.international.focus);
    } else if (this.phase === 'seated' || this.phase === 'out') {
      this.focus.set(this.site.x0 + f.x, f.y + 1.2, f.z);
      if (this.phase === 'seated' && t < this.lastT) this.phase = 'out';
      if (this.phase === 'out' && t >= CLIMB_OUT && t < 30) this.fade(() => this.land());
      // A flight that somehow never climbs out puts the player back at the gate.
      if (this.phase === 'out' && t >= 30 && !this.fading) this.home();
    } else if (this.phase === 'landing') {
      this.clock += dt;
      const u=Math.min(1,this.clock/LANDING), smooth=THREE.MathUtils.smoothstep;
      // Constant approach speed through the flare, then brake on the runway.
      const t=Math.min(1,u/.54), roll=Math.max(0,(u-.54)/.46);
      const air=1-t;
      const x=this.standX-42*(1-roll)**2-42*2*.54/.46*air;
      const pitch=.026+.043*smooth(t,.68,1)-.069*smooth(roll,0,.32);
      this.placeJet(x,11*air*(1-smooth(t,.74,1)*.76)+1.66*pitch,pitch);
      this.animateJet?.(18+6*t+11*roll,g.stage.night);
      if(this.stairs)this.stairs.position.z=this.stairOffset+6*(1-smooth(u,.86,1));
      if(u>=1)this.disembark();
    } else if (this.phase === 'leaving') {
      this.clock+=dt;
      const u=Math.min(1,this.clock/LEAVING), run=Math.max(0,(u-.13)/.87);
      const pitch=.15*THREE.MathUtils.smoothstep(run,.52,.7);
      this.placeJet(this.standX+151*run*run,1.66*pitch+88*Math.max(0,run-.60)**2,pitch);
      if(this.stairs)this.stairs.position.z=this.stairOffset+6*THREE.MathUtils.smoothstep(u,0,.13);
      this.animateJet?.(run<.6?run*22:13.2+(run-.6)*14,g.stage.night);
      if (u >= 0.94) this.fade(() => this.home());
    } else if (this.phase === 'there') {
      // The water's edge: an ellipse a little inside the sand.
      const dx = (p.x - ISLE.x) / ISLE.a, dz = (p.z - ISLE.z - 0.5) / ISLE.b, d = Math.hypot(dx, dz);
      if (d > 1) { p.x = ISLE.x + dx / d * ISLE.a; p.z = ISLE.z + 0.5 + dz / d * ISLE.b; }
      if (Math.hypot(p.x - ISLE.x, p.z - ISLE.z) > 140) this.leave();
    }
    this.lastT = t;
    if(this.isle){
      this.isle.visible=this.away && this.phase!=='international' && this.phase!=='seated' && this.phase!=='out';
      if(this.isle.visible){
        const inside=p.x>ISLE.x+3 && p.x<ISLE.x+21 && p.z>ISLE.z-.65 && p.z<ISLE.z+8;
        this.isle.getObjectByName('Terminal canopy')!.visible=this.phase!=='there'||!inside;
      }
    }
    if (this.shownRiding !== this.riding) {
      this.shownRiding = this.riding;
      document.body.classList.toggle('flight-riding', this.riding);
    }
    // The prompt: board at the gate, fly home from the steps, and a line of status in the air.
    let label = '', note = '', enabled = true;
    if (this.phase === 'none' && this.atGate()) {
      if (this.site.boardingOpen()) label = `Board flight to ${flight.destination} · ${formatCash(this.fare())}`;
      else { label = `Boarding opens in ${Math.max(1, Math.ceil(this.site.departureCountdown() - 12))}s`; enabled = false; }
    } else if (this.phase === 'there' && (this.atSteps() || this.atDepartureDesk())) label = 'Fly home';
    else if (this.phase === 'seated') note = `${flight.code} to ${this.destination} · doors close in ${Math.ceil(this.site.departureCountdown())}s`;
    else if (this.phase === 'out') note = `${flight.code} to ${this.destination} · ${t < 2 ? 'Doors closed' : t < 10 ? 'Taxiing out' : 'Taking off'}`;
    else if(this.phase==='international' && this.route){
      const left=Math.ceil(this.route.takeoff-seconds);
      note=this.destination+' · '+(left>0?'Doors close in '+left+'s':left>-15?'Taxiing out':'Taking off');
    }
    else if (this.phase === 'landing') note = `Landing at ${this.destination}`;
    else if (this.phase === 'leaving') note = 'Flying home';
    const hidden = (!label && !note) || !g.input.enabled;
    if (this.panel.hidden !== hidden) this.panel.hidden = hidden;
    if (hidden) return;
    this.button.hidden = !label;
    this.button.disabled = !enabled;
    if (label && this.button.textContent !== label) this.button.textContent = label;
    this.status.hidden = !note;
    if (note && this.status.textContent !== note) this.status.textContent = note;
  }
  private placeJet(x: number, y: number, pitch: number) {
    if (!this.jet) return;
    this.jet.position.set(x,y+.055+(this.route?.index ? 0 : .09*AIRLINER.heightScale),STAND.z);
    this.jet.rotation.set(0, 0, pitch);
    this.focus.set(ISLE.x + x + 4, y + 1.2, ISLE.z + STAND.z + 2);
  }
  private fade(then: () => void) {
    if (this.fading) return;
    this.fading = true;
    this.veil.classList.add('on');
    window.setTimeout(() => {
      then();
      this.veil.classList.remove('on');
      this.fading = false;
    }, 520);
  }
  private land() {
    const g = this.game, p = g.player, name = this.destination;
    if (!this.isle || this.isle.name !== name) {
      if (this.isle) { this.isle.removeFromParent(); disposeObject(this.isle); }
      this.isle = buildIsle(name);
      this.isle.name = name;
      if(this.route){
        const model=aircraft(this.route.index);
        this.jet=model.jet;
        this.animateJet=model.animate;
      }else{
        this.jet=planeMesh(this.site.def.theme.accent);
        this.animateJet=fitAirliner(this.jet);
      }
      this.stairs=this.isle.getObjectByName('Mobile stairs');
      this.stairOffset=0;
      if(this.route?.index && this.stairs){
        this.stairs.scale.y=.64;
        // Extend toward the narrower cabin, keeping the bottom step fixed.
        this.stairs.scale.z=1+(DOOR.z-STAND.z-.84)/STEPS;
        this.stairOffset=(DOOR.z+STEPS)*(1-this.stairs.scale.z);
      }
      this.isle.add(this.jet);
      g.stage.scene.add(this.isle);
    }
    p.x = ISLE.x + DOOR.x;
    p.z = ISLE.z + DOOR.z + STEPS + 0.9;
    p.y = 0;
    this.phase = 'landing';
    this.clock = 0;
    this.placeJet(this.standX-42-84*.54/.46,11.043,.026);
    if(this.stairs)this.stairs.position.z=this.stairOffset+6;
    g.relocated(this.focus.x, this.focus.z);
  }
  private disembark() {
    const g = this.game, p = g.player, key = '@stamp:' + this.destination;
    this.placeJet(this.standX, 0, 0);
    if(this.stairs)this.stairs.position.z=this.stairOffset;
    p.aboard = false;
    p.rot = 0;
    this.phase = 'there';
    g.relocated(p.x, p.z);
    if(this.route){
      bus.emit('toast',{text:'Welcome to '+this.destination+' Airport',kind:'blue'});
      return;
    }
    const first = !g.save.flags[key];
    g.save.flags[key] = true;
    const stamps = DESTINATIONS.filter((d) => g.save.flags['@stamp:' + d]).length;
    if (first) {
      const gift = this.fare() * 12;
      g.addCash(gift, p.x, p.z);
      bus.emit('toast', { text: `Passport stamped: ${this.destination} (${stamps} of ${DESTINATIONS.length}) · holiday bonus +${formatCash(gift)}`, kind: 'gold' });
    } else bus.emit('toast', { text: `Welcome back to ${this.destination}. Walk to the aircraft steps to fly home.`, kind: 'blue' });
    bus.emit('change');
  }
  /** Back at the gate at home. */
  private home() {
    const g = this.game, p = g.player, at = this.gate();
    const back = this.phase === 'leaving';
    p.aboard = false;
    p.x = at.x;
    p.z = at.z;
    p.y = 0;
    p.rot = Math.PI;
    this.route=undefined;
    this.phase = 'none';
    g.relocated(p.x, p.z);
    if (back) bus.emit('toast', { text: 'Welcome home to Skyline International.', kind: 'blue' });
  }
  /** The map takes the player straight home from the island. */
  leave() {
    if (this.phase === 'there') { this.phase = 'none'; this.route=undefined; }
  }
  dispose() {
    this.panel.remove();
    this.veil.remove();
    if (this.isle) { this.isle.removeFromParent(); disposeObject(this.isle); }
    document.body.classList.remove('flight-riding');
  }
}
