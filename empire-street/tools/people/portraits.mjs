// Takes the small pictures of the people a player can be, from the very models the game draws.
// Run it against `npm run dev` whenever the people change:  ES_URL=http://localhost:5183/ node tools/people/portraits.mjs [ids]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/x.js')('playwright');
const ids = process.argv[2] ?? '0,1,2,3,4,5,6,7,8,9,10,11,12,13', w = 232, h = 232, out = new URL('../../public/faces', import.meta.url).pathname, turns = (process.env.YAW ?? '.24').split(',');
try {const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:500,height:500}});p.on('pageerror',e=>console.log('PAGE',e.message.slice(0,200)));
await p.goto((process.env.ES_URL??'http://localhost:5183/')+'?world=valley&fresh&quiet&day&weather=sunny');await p.waitForFunction(()=>window.__valley?.frames.count>1,null,{timeout:100000});
const r=await p.evaluate(async({ids,W,H,yaw})=>{const v=__valley,g=v.stage,R=g.renderer;v.stop();const T=await import('/node_modules/.vite/deps/three.js'),C=await import('/src/gfx/characters.ts'),K=await import('/src/gfx/people/pack.ts'),A=await import('/src/online/avatar.ts'),M=await import('/src/gfx/mood.ts');await K.fetchPeople();
const out={};const k=2;
for(const id of ids){const sc=new T.Scene();sc.environment=g.scene.environment;sc.environmentIntensity=.5;sc.add(new T.HemisphereLight(0xfff6e8,0x9a8472,1.7));const L=new T.DirectionalLight(0xfff0da,2.7);L.position.set(-2.2,3.6,4);sc.add(L);const F=new T.DirectionalLight(0xbfe0ff,1.5);F.position.set(3,3,-3);sc.add(F);
const ch=new C.CharacterRenderer(sc);ch.prepare();const look={...A.cast[id].look};const cam=new T.PerspectiveCamera(16,W/H,.1,50);const aim=(x,y,tall)=>{cam.position.set(x,y+.03,tall/.2811);cam.lookAt(x,y,0);cam.updateMatrixWorld()};aim(0,1.2,1.4);
let n=0;const live=()=>{ch.begin(undefined,1/60);ch.draw(0,0,0,yaw,look,{phase:0,stride:0,carrying:false,sitting:false,hop:0,deedKey:0});ch.end()};for(;n<70;n++)live();
// Eyes open, on whoever is choosing, with a small smile.
const mind=M.mindOf(look);if(mind)for(const [k,q] of Object.entries({eyeX:-yaw*.8,eyeY:0,lid:0,smile:.62,yaw:-yaw*.6,down:0,up:.12,tilt:.05}))Object.defineProperty(mind,k,{get:()=>q,set(){}});
for(;n<100;n++)live();
R.setPixelRatio(1);R.setSize(W*k,H*k,false);R.setRenderTarget(null);
const shot=c=>{sc.background=new T.Color(c);R.render(sc,cam);const q=document.createElement('canvas');q.width=W*k;q.height=H*k;const x=q.getContext('2d');x.drawImage(R.domElement,0,0);return x.getImageData(0,0,W*k,H*k)};
const cut=()=>{const a=shot(0x000000),w=shot(0xffffff),wp=w.data[0]||255;for(let i=0;i<a.data.length;i+=4){const al=Math.max(0,Math.min(1,1-Math.max(w.data[i]-a.data[i],w.data[i+1]-a.data[i+1],w.data[i+2]-a.data[i+2])/wp));for(let j=0;j<3;j++)a.data[i+j]=al>.004?Math.min(255,a.data[i+j]/al):0;a.data[i+3]=al*255}return a};
// Once from afar to find the top of the head, then close up on it.
let a=cut(),top=0;while(!a.data.slice(top*W*k*4,(top+1)*W*k*4).some((c,i)=>i%4===3&&c>40))top++;const crown=1.2+.7-1.4*top/(H*k),tall=id===9?.92:.78;let l=0,m=0;for(let y=top;y<top+H*k*.16;y++)for(let x=0;x<W*k;x++)if(a.data[(y*W*k+x)*4+3]>90){l+=x;m++}aim((l/m/(W*k)-.5)*1.4,crown+.035-tall/2,tall);a=cut();
const q=document.createElement('canvas');q.width=W*k;q.height=H*k;q.getContext('2d').putImageData(a,0,0);const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(q,0,0,W,H);out[id]=o.toDataURL('image/webp',.88)}
return out},{ids:ids.split(',').map(Number),W:+w,H:+h,yaw:+turns[0]});
fs.mkdirSync(out,{recursive:true});for(const i in r)fs.writeFileSync(`${out}/${i}.webp`,Buffer.from(r[i].split(',')[1],'base64'));await b.close();
} catch (e) { console.error(String(e).slice(0, 500)); process.exit(1); }
