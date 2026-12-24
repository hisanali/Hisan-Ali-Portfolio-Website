// Films scripted drives frame by frame, so motion can be studied whatever the machine's speed.
// node deskride/tests/film.cjs <outdir> <scene> [part/parts]   env: URL, SZ=1280x720, FPS=30, EVERY=1
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const lane = (z0, yaw0, th, o = '') => `const w=a=>((a+Math.PI)%(6.283185307)+6.283185307)%(6.283185307)-Math.PI,c=DR.phys;I.steer=Math.max(-1,Math.min(1,w(${yaw0}+(c.ch.p[2]-(${z0}))*Math.cos(${yaw0})*.07-c.yaw())*2.6));I.throttle=${th};I.brake=0;I.high=false;${o}`;
// follow a list of points on the floor or the way down
const way = (pts, th, o = '') => `const c=DR.phys,P=window.W||(window.W=${JSON.stringify(pts)}),dx=P[0][0]-c.ch.p[0],dz=P[0][1]-c.ch.p[2],w=a=>((a+Math.PI)%(6.283185307)+6.283185307)%(6.283185307)-Math.PI;if(P.length>1&&Math.hypot(dx,dz)<6)P.shift();I.steer=Math.max(-1,Math.min(1,w(Math.atan2(-dz,dx)-c.yaw())*2.6));I.throttle=t<.3?0:${th};I.brake=0;${o}`;
const S = { // start: runs once; drive: sets I each frame, t in seconds
  cap: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=1;', drive: lane(0, 0, 't<.4?0:.27') },
  capside: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=2;DR.c.orbit=1.45;DR.c.orbitP=.06;DR.c.zoom=.72', drive: lane(0, 0, 't<.4?0:.27') },
  capfront: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=2;DR.c.orbit=.12;DR.c.orbitP=.05;DR.c.zoom=.7', drive: lane(0, 0, 't<.4?0:.27') },
  course: { s: 8.5, start: 'DR.phys.place(-21,0,0);DR.c.mode=0;', drive: lane(0, 0, 't<.3?0:.6') },
  ramp: { s: 7, start: 'DR.phys.place(40.5,28,Math.PI);DR.c.mode=0;DR.c.ox=-.75;DR.c.oy=.05', drive: lane(28, Math.PI, 't<.3?0:.62', 'if(c.ch.p[0]<-17){I.throttle=0;I.brake=1}') },
  mouse: { s: 4.5, start: 'DR.phys.place(43,2.2,0);DR.c.mode=2;DR.c.orbit=.85;DR.c.orbitP=.12;', drive: lane(2.2, 0, 't<.3?0:.6', 'if(c.ch.p[0]>65){I.throttle=0;I.brake=1}') },
  roll: { s: 5, start: 'DR.phys.place(-14,14,0,9);for(const b of DR.phys.bodies){b.w[0]=11;b.v[1]=60;}DR.c.mode=0;', drive: 'I.throttle=I.steer=I.brake=0;if(Math.abs(t-3.2)<1e-6)DR.act.recover();' },
  turn: { s: 5, start: 'DR.phys.place(56,40.5,0);DR.c.mode=0;', drive: 'I.steer=t<.3?0:1;I.throttle=t<.3?0:.6;I.brake=0;' },
  keyboard: { s: 6.5, start: 'DR.phys.place(-3,3,Math.PI/2);DR.c.mode=0;DR.c.ox=-.5;', drive: `const c=DR.phys;I.brake=0;I.steer=Math.max(-1,Math.min(1,(1.5708-c.yaw()-(-3-c.ch.p[0])*.07)*2.6));I.throttle=t<.3?0:.55;if(c.ch.p[2]<-25){I.throttle=0;I.brake=1}` },
  keysclose: { s: 5, start: 'DR.phys.place(-3,-4,Math.PI/2);DR.c.mode=1;', drive: `const c=DR.phys;I.brake=0;I.steer=Math.max(-1,Math.min(1,(1.5708-c.yaw()-(-3-c.ch.p[0])*.07)*2.6));I.throttle=t<.3?0:.42;if(c.ch.p[2]<-23){I.throttle=0;I.brake=1}` },
  typing: { s: 6, start: 'DR.phys.place(-24,-24,0);DR.c.mode=0;DR.c.ox=-1.15;DR.c.oy=.12;DR.c.zoom=1.5', drive: lane(-24, 0, 't<.3?0:.6', 'if(c.ch.p[0]>8){I.throttle=0;I.brake=1}') },
  blocks: { s: 3.2, start: 'DR.phys.place(-56,-32,-Math.PI/2);DR.c.mode=2;DR.c.orbit=2.5;DR.c.orbitP=.2;DR.c.zoom=1.1;', drive: 'I.steer=0;I.throttle=t<.4||t>1.5?0:1;I.high=true;I.brake=t>1.5?1:0;' },
  seesaw: { s: 5.5, start: 'DR.phys.place(-50,38.5,Math.PI/2);DR.c.mode=2;DR.c.orbit=-.2;DR.c.orbitP=.1;DR.c.zoom=1.15', drive: `const c=DR.phys;I.brake=0;I.steer=Math.max(-1,Math.min(1,(1.5708-c.yaw()-(-50-c.ch.p[0])*.07)*2.6));I.throttle=t<.4?0:.6;if(c.ch.p[2]<-11){I.throttle=0;I.brake=1}` },
  lamp: { s: 4.5, start: 'DR.phys.place(-46.4,-6,Math.PI/2);DR.c.mode=0;DR.c.ox=.5;DR.c.oy=.1', drive: `const c=DR.phys;I.brake=0;I.steer=Math.max(-1,Math.min(1,(1.5708-c.yaw()-(-46.4-c.ch.p[0])*.07)*2.6));I.throttle=t<.3?0:.45;if(c.ch.p[2]<-19){I.throttle=0;I.brake=1}` },
  pen: { s: 3.2, start: 'DR.phys.place(-6,2,Math.PI/2);DR.c.mode=1;DR.c.oy=.06', drive: 'I.steer=0;I.brake=0;I.throttle=t<.3?0:.5;if(t>2.2){I.throttle=0;I.brake=1}' },
  pencil: { s: 3, start: 'DR.phys.place(0,8,Math.PI/2);DR.c.mode=2;DR.c.orbit=1.1;DR.c.orbitP=.3;DR.c.zoom=.8;DR.c.oy=-.05', drive: `if(t<1e-6){const P=DR.phys.loose,q=P.all.find(q=>q.name==='pencil');P.wake(q);const b=q.body;b.p[0]=0;b.p[1]=.45;b.p[2]=-5;b.q[0]=b.q[2]=0;b.q[1]=Math.sin(.15);b.q[3]=Math.cos(.15);b.v.fill(0);b.w.fill(0);b.update();P.place(q)}I.steer=I.brake=0;I.throttle=t<.3?0:.7;if(t>1.7){I.throttle=0;I.brake=1}` }, // shoved into the keyboard
  speaker: { s: 3, start: 'DR.phys.place(-36,-26,Math.PI/2);DR.c.mode=2;DR.c.orbit=-2.8;DR.c.orbitP=.2;DR.c.zoom=.9', drive: 'I.steer=0;I.brake=0;I.throttle=t<.3?0:.8' },
  mug: { s: 3.4, start: 'DR.phys.place(60,20,0.37);DR.c.mode=2;DR.c.orbit=-1.1;DR.c.orbitP=.12;', drive: 'I.steer=0;I.brake=0;I.throttle=t<.3?0:.8;if(t>2.05){I.throttle=0;I.brake=1}' },
  under: { s: 5, start: 'DR.phys.place(-34,-33,0);DR.c.mode=0;', drive: lane(-32, 0, 't<.2?0:.8') },
  lights: { s: 3, start: 'DR.phys.place(-14,3,0);DR.act.lights();DR.c.mode=2;DR.c.orbit=.6;DR.c.orbitP=.1', drive: lane(0, 0, 't<.3?0:.5') },
  // ---- phase 03, the room
  plank: { s: 7, room: 1, start: 'DR.phys.place(76,32,0);DR.c.mode=0;', drive: way([[110, 32], [186, 32], [205, 38]], 0.8) },
  switchback: { s: 8, room: 1, start: 'DR.phys.place(209,62,-1.57,0,-30);DR.c.mode=0;', drive: way([[209, 84], [203, 99], [190, 106], [158, 106], [120, 106], [80, 106]], 0.7) },
  drawers: { s: 7, room: 1, start: 'DR.phys.place(-41,52,-1.57);DR.c.mode=2;DR.c.orbit=.9;DR.c.orbitP=.12;DR.c.zoom=1.3', drive: way([[-41, 72], [-41, 98], [-41, 126], [-41, 185]], 0.6) },
  cave: { s: 7, room: 1, start: 'DR.phys.place(-10,30,1.2,0,-60);DR.truck.lit||DR.act.lights();DR.c.mode=0;', drive: way([[0, 0], [14, -14], [44, -26], [58, -20]], 0.6) },
  castor: { s: 5, room: 1, start: 'DR.phys.place(48,128,2.5,0,-60);DR.c.mode=0;', drive: way([[24, 112], [-20, 128]], 0.7) },
  rugedge: { s: 5, room: 1, start: 'DR.phys.place(45,170,-1.57,0,-60);DR.c.mode=1;', drive: way([[50, 200], [60, 230]], 0.55) },
  rug: { s: 5, room: 1, start: 'DR.phys.place(60,215,-1.2,0,-60);DR.c.mode=2;DR.c.orbit=2.4;DR.c.orbitP=.14;', drive: way([[75, 235], [100, 235]], 0.6) },
  fall: { s: 5, room: 1, start: 'DR.phys.place(-14,30,-1.57);DR.c.mode=0;', drive: 'I.steer=0;I.brake=0;I.high=true;I.throttle=t<.3?0:t<2.5?.8:0;if(Math.abs(t-3.7)<1e-6)DR.act.recover();' },
  // ---- phase 04, the shelf, the washing and shoes, the balcony
  shelf: { s: 8, room: 1, start: 'DR.phys.place(-124.6,222,1.57,1,-20);DR.c.mode=0;', drive: way([[-124.6, 180], [-124.6, 130], [-124.6, 92], [-126, 60]], 0.85) },
  dominoes: { s: 6, room: 1, start: 'DR.phys.place(-128,96,1.57,1,-20);DR.c.mode=2;DR.c.orbit=-.6;DR.c.orbitP=.2;DR.c.zoom=1.2', drive: way([[-142, 90], [-146, 78], [-146, 62]], 0.65, 'if(c.ch.p[2]<70){I.throttle=0;I.brake=1}') },
  washing: { s: 8, room: 1, start: 'DR.phys.place(-47,196,-1.57,1,-50);DR.c.mode=0;', drive: way([[-47, 232], [-47, 256], [-47, 296]], 0.6) },
  shoes: { s: 5, room: 1, start: 'DR.phys.place(-122,293,-.2,1,-50);DR.c.mode=2;DR.c.orbit=1.2;DR.c.orbitP=.16;DR.c.zoom=1.2', drive: way([[-108, 303], [-94, 306], [-76, 298]], 0.75) },
  door: { s: 7, room: 1, start: 'DR.phys.place(201,-14,1.57,1,-50);DR.c.mode=0;', drive: way([[201, -64], [201, -96], [214, -112], [214, -134]], 0.6) },
  boulders: { s: 11, room: 1, start: 'DR.phys.place(214,-138,1.57,1,-40);DR.c.mode=0;', drive: way([[211, -154], [200, -164], [186, -164], [172, -162], [158, -164], [146, -160]], 0.75) },
  rockclose: { s: 6, room: 1, start: 'DR.phys.place(186,-163,3.14,1,0);DR.c.mode=1;', drive: way([[172, -162], [158, -164], [146, -160]], 0.6) },
};
(async () => {
  const [out, name, part = '1/1'] = process.argv.slice(2), sc = S[name], [pi, pn] = part.split('/').map(Number), [w, h] = (process.env.SZ || '1280x720').split('x').map(Number), fps = +process.env.FPS || 30, every = +process.env.EVERY || 1; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.ready, { timeout: 60000 }); if (sc.room) await p.waitForFunction(() => document.body.dataset.yard, null, { timeout: 100000 }); await p.evaluate(async () => { DR.pause(true); await DR.ready; DR.draw(1); DR.draw(1); });
  const n = Math.round(sc.s * fps), sub = 60 / fps, log = []; await p.evaluate(`{const I={throttle:0,steer:0,brake:0,high:false};window.I=I;DR.input.update=()=>Object.assign(DR.input,I);DR.c.ox=DR.c.oy=0;${sc.start};DR.phys.loose.tidy();DR.phys.safe={x:-21,z:14,yaw:0};DR.c.head=DR.phys.yaw();DR.c.snap=true;DR.step(1);window.drive=t=>{${sc.drive}}}`);
  for (let i = 0; i < n; i++) { const mine = i % every === 0 && Math.floor(i / every) % pn === pi - 1; const r = await p.evaluate(([i, sub, mine, dt]) => { for (let k = 0; k < sub; k++) { drive((i * sub + k) / 60); DR.step(1); } if (!mine) return null; DR.draw(dt); const d = DR.phys, f = v => +v.toFixed(2); return { t: f((i + 1) * sub / 60), p: d.ch.p.map(f), v: f(d.speed()), coils: d.shocks.map(s => f(s.len)), on: d.wheels.map(w => w.on), slip: d.wheels.map(w => f(w.slip)), jpg: document.getElementById('view').toDataURL('image/jpeg', 0.93).slice(23) }; }, [i, sub, mine, every * pn * sub / 60]); if (r) { fs.writeFileSync(path.join(out, String(i / every).padStart(4, '0') + '.jpg'), Buffer.from(r.jpg, 'base64')); delete r.jpg; log.push(r); } }
  fs.writeFileSync(path.join(out, `log${pi}.json`), JSON.stringify(log)); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
