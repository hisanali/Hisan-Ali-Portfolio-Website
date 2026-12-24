// Films scripted drives frame by frame, so motion can be studied whatever the machine's speed.
// node deskride/tests/film.cjs <outdir> <scene> [part/parts]   env: URL, SZ=1280x720, FPS=30, EVERY=1
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const lane = (z0, yaw0, th, o = '') => `const w=a=>((a+Math.PI)%(6.283185307)+6.283185307)%(6.283185307)-Math.PI,c=DR.phys;I.steer=Math.max(-1,Math.min(1,w(${yaw0}+(c.ch.p[2]-(${z0}))*Math.cos(${yaw0})*.07-c.yaw())*2.6));I.throttle=${th};I.brake=0;I.high=false;${o}`;
const S = { // start: runs once; drive: sets I each frame, t in seconds
  cap: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=1;', drive: lane(0, 0, 't<.4?0:.27') },
  capside: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=2;DR.c.orbit=1.45;DR.c.orbitP=.06;DR.c.zoom=.72', drive: lane(0, 0, 't<.4?0:.27') },
  capfront: { s: 3.2, start: 'DR.phys.place(-10.5,0,0);DR.c.mode=2;DR.c.orbit=.12;DR.c.orbitP=.05;DR.c.zoom=.7', drive: lane(0, 0, 't<.4?0:.27') },
  course: { s: 8.5, start: 'DR.phys.place(-21,0,0);DR.c.mode=0;', drive: lane(0, 0, 't<.3?0:.6') },
  ramp: { s: 7, start: 'DR.phys.place(40.5,28,Math.PI);DR.c.mode=0;DR.c.ox=-.75;DR.c.oy=.05', drive: lane(28, Math.PI, 't<.3?0:.62', 'if(c.ch.p[0]<-17){I.throttle=0;I.brake=1}') },
  mouse: { s: 4.5, start: 'DR.phys.place(43,2.2,0);DR.c.mode=2;DR.c.orbit=.85;DR.c.orbitP=.12;', drive: lane(2.2, 0, 't<.3?0:.6', 'if(c.ch.p[0]>65){I.throttle=0;I.brake=1}') },
  roll: { s: 5, start: 'DR.phys.place(-14,14,0,9);for(const b of DR.phys.bodies){b.w[0]=11;b.v[1]=60;}DR.c.mode=0;', drive: 'I.throttle=I.steer=I.brake=0;if(Math.abs(t-3.2)<1e-6)DR.act.recover();' },
  turn: { s: 5, start: 'DR.phys.place(56,40.5,0);DR.c.mode=0;', drive: 'I.steer=t<.3?0:1;I.throttle=t<.3?0:.6;I.brake=0;' },
  lights: { s: 3, start: 'DR.phys.place(-14,3,0);DR.act.lights();DR.c.mode=2;DR.c.orbit=.6;DR.c.orbitP=.1', drive: lane(0, 0, 't<.3?0:.5') },
};
(async () => {
  const [out, name, part = '1/1'] = process.argv.slice(2), sc = S[name], [pi, pn] = part.split('/').map(Number), [w, h] = (process.env.SZ || '1280x720').split('x').map(Number), fps = +process.env.FPS || 30, every = +process.env.EVERY || 1; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.ready, { timeout: 60000 }); await p.evaluate(async () => { DR.pause(true); await DR.ready; });
  const n = Math.round(sc.s * fps), sub = 60 / fps, log = []; await p.evaluate(`{const I={throttle:0,steer:0,brake:0,high:false};window.I=I;DR.input.update=()=>Object.assign(DR.input,I);DR.c.ox=DR.c.oy=0;${sc.start};DR.phys.safe={x:-21,z:14,yaw:0};DR.c.head=DR.phys.yaw();DR.c.snap=true;DR.step(1);window.drive=t=>{${sc.drive}}}`);
  for (let i = 0; i < n; i++) { const mine = i % every === 0 && Math.floor(i / every) % pn === pi - 1; const r = await p.evaluate(([i, sub, mine]) => { for (let k = 0; k < sub; k++) { drive((i * sub + k) / 60); DR.step(1); } if (!mine) return null; DR.draw(0); const d = DR.phys, f = v => +v.toFixed(2); return { t: f((i + 1) * sub / 60), p: d.ch.p.map(f), v: f(d.speed()), coils: d.shocks.map(s => f(s.len)), on: d.wheels.map(w => w.on), slip: d.wheels.map(w => f(w.slip)), jpg: document.getElementById('view').toDataURL('image/jpeg', 0.93).slice(23) }; }, [i, sub, mine]); if (r) { fs.writeFileSync(path.join(out, String(i / every).padStart(4, '0') + '.jpg'), Buffer.from(r.jpg, 'base64')); delete r.jpg; log.push(r); } }
  fs.writeFileSync(path.join(out, `log${pi}.json`), JSON.stringify(log)); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
