// Follow every hand in town for a minute of play and name what its owner was doing when it jumped.
// ES_URL=http://localhost:5176/ node scripts/handtest.mjs [x,z] [seconds]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [, , at = '0,0', secs = '60'] = process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:400,height:240}});p.on('pageerror',e=>console.log(e.message));
await p.goto((process.env.ES_URL||'http://localhost:5176/')+'?world=valley&fresh&day&quiet&weather=sunny&view=behind&at='+at);await p.waitForFunction(()=>window.__valley?.frames?.count>1,null,{timeout:90000});
const said=await p.evaluate(async(secs)=>{const v=window.__valley,c=v.chars,file=q=>import(performance.getEntriesByType('resource').map(e=>e.name).find(n=>q.test(n))),{places}=await file(/people\/rig\.ts/),{LEFT,RIGHT}=await file(/people\/frame\.ts/);v.stop();v.stage.render=()=>{};const D=c.draw,W=c.wear;let who=null,f=0,n=0,k=0,rt=null;const last=new Map(),kinds={};const T0=performance.now();
c.draw=function(x,y,z,ry,look,pose,...r){who=look;n={};rt=[x,y,z,ry,pose];const o=D.call(this,x,y,z,ry,look,pose,...r);who=null;return o;};
c.wear=function(...r){if(who)for(const[i,side]of[LEFT,RIGHT].entries()){const name=i?'right':'left',o=(side+4)*3,cs=Math.cos(rt[3]),sn=Math.sin(rt[3]),dx=places[o]-rt[0],dz=places[o+2]-rt[2],P=[dx*cs-dz*sn,places[o+1]-rt[1],dx*sn+dz*cs];
 let a=last.get(who);if(!a)last.set(who,a={});const w=a[i],ps=rt[4];const st=Object.entries(ps).filter(([q,v])=>v!==undefined&&v!==false&&v!==0&&!['phase','lookAt'].includes(q)).map(([q,v])=>q+(typeof v==='number'?':'+v.toFixed(2):typeof v==='string'?':'+v:'')).join(' ');
 if(w&&w.f===f-1&&w.v){const d=Math.hypot(P[0]-w.p[0]-w.v[0],P[1]-w.p[1]-w.v[1],P[2]-w.p[2]-w.v[2]);k++;if(d>.06){const key=name+'<'+w.n+' | '+st.replace(/-?\d\.\d+/g,'#')+' || was '+w.s.replace(/-?\d\.\d+/g,'#');const q=kinds[key]??={c:0,m:0,e:f};q.c++;q.m=Math.max(q.m,d);}}
 a[i]={f,p:P,n:name,s:st,v:w&&w.f===f-1?[P[0]-w.p[0],P[1]-w.p[1],P[2]-w.p[2]]:null};}return W.call(this,...r);};
while(f<secs*60&&performance.now()-T0<55000){f++;v.advance(1/60);v.draw(1/60,16);}
return f+' frames, '+k+' hand steps\n'+Object.entries(kinds).sort((a,b)=>b[1].m-a[1].m).slice(0,7).map(([q,w])=>w.c+'x '+w.m.toFixed(2)+'m @'+w.e+' '+q.slice(0,330)).join('\n');},+secs);console.log(said);await b.close();const [head,...jumps]=said.split('\n').filter(Boolean);if(!(parseInt(head.split(', ')[1])>1000)||jumps.length){console.log('FAIL');process.exit(1);}console.log('PASS no hand jumps')})();
