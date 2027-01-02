// node stack-drop/tests/run.mjs 60 mix | 60 all | 2 end   (needs Playwright). Plays many floors with driven time; then a miss, the end card, a pause and a restart
import {open} from './see.mjs'; const [,,floors,mode='mix']=process.argv; const {p,close}=await open(320,200,'low');
await p.waitForFunction(()=>window.stackDrop?.peek().crew,null,{timeout:30000});
if(mode!=='end')await p.evaluate(()=>{for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=()=>{};});
await p.evaluate(()=>{window.__c=performance.now();performance.now=()=>window.__c;window.__cb=[];window.requestAnimationFrame=c=>{window.__cb.push(c);return 1;};window.tick=d=>{window.__c+=d;const l=window.__cb;window.__cb=[];l.forEach(c=>c(window.__c));};});await p.waitForTimeout(500);
await p.evaluate(()=>{tick(16);document.querySelector('#go').click();
 window.cross=()=>{const P=stackDrop.peek(),L=P.game.load,T=P.game.floors[L.n-1][L.axis];let t=Math.max(P.t+.02,L.start+.05);const f=x=>P.game.at(x)-T;while(f(t)*f(t+.01)>0)t+=.01;let a=t,c=t+.01;const s=Math.sign(f(a));for(let i=0;i<30;i++){const m=(a+c)/2;if(f(m)*s>0)a=m;else c=m;}return a;};
 window.go=ms=>{let g=0;while(stackDrop.peek().state!=='play'&&g++<60)tick(45);const at=cross()+ms/1000;const d=(at-stackDrop.peek().t)*1000;if(d>0)tick(d);stackDrop.tapAt(at);const r=stackDrop.peek().game.taps.at(-1);tick(170);return [r.kind,r.ms];};});
const res={};let worst=0;const mem=[];
for(let i=0;i<+floors;i++){const ms=mode==='mix'&&i%6===4?45:(i%5-2)*4;const [k,m]=await p.evaluate(ms=>go(ms),ms);res[k]=(res[k]||0)+1;if(k==='perfect')worst=Math.max(worst,Math.abs(m-ms));if(i%25===24)mem.push(await p.evaluate(()=>{const {geometries,textures,calls,triangles,hour}=stackDrop.peek();return[geometries,textures,calls,triangles,+hour.toFixed(2)].join('/');}));}
console.log(mode,JSON.stringify(res),'judging error ms',worst.toFixed(3),mem.join('  '));
// thin floor, then a miss
if(mode==='end'){await p.evaluate(()=>{stackDrop.jump(6,{6:{w:3,d:12}});});const k=[];for(let i=0;i<4;i++){k.push((await p.evaluate(()=>go(i=700))) [0]);if(k.at(-1)==='miss')break;}
 await p.evaluate(()=>{for(let i=0;i<70&&stackDrop.peek().state!=='over';i++)tick(48);});console.log(k,await p.evaluate(()=>[stackDrop.peek().state,document.querySelector('#title').textContent,document.querySelector('#text').textContent,document.querySelector('#facts').innerText.replace(/\n/g,' '),localStorage.getItem('stackdrop.site01')]));
 await p.setViewportSize({width:900,height:520});await p.evaluate(()=>{for(let i=0;i<25;i++)tick(50);});await p.screenshot({path:'/tmp/stack-drop-over.png'});
 await p.evaluate(()=>{document.querySelector('#go').click();tick(300);});const a=await p.evaluate(()=>{const P=stackDrop.peek();const x=P.game.at(P.t);document.querySelector('#pause').click();tick(5000);const s=stackDrop.peek().state;document.querySelector('#go').click();const Q=stackDrop.peek();return [P.state,s,Q.state,Math.abs(x-Q.game.at(Q.t))];});console.log('pause',a);}
await close();
