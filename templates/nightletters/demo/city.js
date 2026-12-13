import * as T from '../../lib/three.module.min.js';
const $=s=>document.querySelector(s),view=$('#view'),ctx=view.getContext('2d');
const scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.3,1400);
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
scene.fog=new T.FogExp2(0xa76683,.0021);
let seed=1892;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function sheet(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const cube=new T.BoxGeometry(),materials=new Map();
function block(x,y,z,w,h,d,color){
 if(!materials.has(color))materials.set(color,new T.MeshBasicMaterial({color}));
 const m=new T.Mesh(cube,materials.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);scene.add(m);return m
}
function facade(n){
 const c=sheet(256,512),g=c.getContext('2d');g.fillStyle=['#17182c','#232139','#252139','#151729'][n%4];g.fillRect(0,0,256,512);
 for(let i=0;i<12;i++)for(let j=0;j<23;j++){
 const x=i*21+5,y=j*22+6,on=rand()<.34;
 g.fillStyle=on?['#efae71','#ffdb97','#d38463','#a2b5cc','#fbba88'][Math.floor(rand()*5)]:'#36344c';
 g.fillRect(x,y,12,11);g.fillStyle='#1c172799';g.fillRect(x+5,y,1,11);g.fillRect(x,y,12,rand()*7);
 if(on){g.fillStyle='#ffbd5514';g.fillRect(x-3,y-3,18,17)}
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:tex})
}
const buildings=Array.from({length:10},(_,i)=>facade(i));
function tower(x,z,w,h,d){
 const face=buildings[Math.floor(rand()*buildings.length)];
 const m=block(x,h/2,z,w,h,d,0x181829);m.material=[buildings[0],buildings[3],materials.get(0x181829),face,face,face];
 block(x,h+.5,z,w+1,1,d+1,0x222137);block(x,h+2,z,w*.56,4,d*.6,0x25223a);
 if(rand()<.45){block(x,h+7,z,.48,12,.48,0x22203a);block(x,h+13,z,.86,.86,.86,0xff5941)}
}
for(let row=0;row<12;row++)for(let col=-10;col<=10;col++){
 if(Math.abs(col)<2&&row<6)continue;
 const height=12+rand()**2*85+row*2;tower(col*34+rand()*5,-row*35-18,20+rand()*11,height,23)
}
block(0,-2,-195,920,4,510,0x15152c);
for(let i=-75;i<=75;i++)block(i*5,2,11,1,1,.8,0xffb66e);
const hotel=block(0,26,-6,105,52,26,0x1b1829);
const sign=sheet(1344,576),sg=sign.getContext('2d'),texture=new T.CanvasTexture(sign);texture.colorSpace=T.SRGBColorSpace;
hotel.material=[buildings[2],buildings[2],materials.get(0x181829),buildings[1],new T.MeshBasicMaterial({map:texture}),buildings[1]];
for(const x of [-49,49]){block(x,27,7.3,1.2,55,1,0x412d40);block(x,27,8,.22,53,.2,0xf5b36c)}
for(let i=0;i<3;i++)block(0,53+i*2,-6,107-i*11,2,27-i*3,0x242037);
for(let i=0;i<16;i++)block(i*6-45,59,-8,4,3,7,0x383042);
const train=new T.Group();scene.add(train);
for(let j=0;j<6;j++){
 const car=block(j*17,0,0,16,3.4,3,0xa84539);train.add(car);
 for(let k=0;k<7;k++){const win=block(j*17-6+k*2,.4,1.55,1.55,1.3,.12,0xffdb90);train.add(win)}
}
block(0,5,15,850,.8,5,0x171727);
for(let x=-300;x<=300;x+=18)block(x,2,15,1.3,5,2,0x19172b);
const params=new URLSearchParams(location.hash.slice(1)),words=$('#words');
const clean=s=>s.toUpperCase().replace(/[^A-Z0-9 !?.-]/g,'').slice(0,12);
words.value=clean(params.get('say')||'HELLO');
const chips=[...document.querySelectorAll('[data-colour]')];
let colour=chips.find(c=>c.dataset.colour===params.get('ink'))?.dataset.colour||chips[0].dataset.colour;
const mask=sheet(84,36),mg=mask.getContext('2d');
function light(){
 const text=clean(words.value)||'HELLO';mg.clearRect(0,0,84,36);mg.fillStyle='white';mg.textAlign='center';mg.textBaseline='middle';mg.font='bold 22px Arial';mg.fillText(text,42,18,73);
 const pixels=mg.getImageData(0,0,84,36).data;
 sg.fillStyle='#141328';sg.fillRect(0,0,1344,576);
 for(let y=0;y<36;y++)for(let x=0;x<84;x++){
 const on=pixels[(y*84+x)*4+3]>95;
 sg.shadowColor=colour;sg.shadowBlur=on?14:0;sg.fillStyle=on?colour:(y<5||y>30)&&Math.sin(x*49+y*21)>.72?'#bd825c':'#302c43';
 sg.fillRect(x*16+3,y*16+2,10,12)
 }
 texture.needsUpdate=true;chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.colour===colour)))
}
chips.forEach(c=>{c.style.background=c.dataset.colour;c.onclick=()=>{colour=c.dataset.colour;light()}});
words.oninput=()=>{words.value=clean(words.value);light()};light();
const stars=Array.from({length:310},()=>[rand(),rand()*.55,rand()]);
const fireworks=[];
function burst(x,y){
 const hue=rand()*70+5;
 for(let i=0;i<100;i++){const a=rand()*6.28,s=rand()*.14;fireworks.push({x,y,dx:Math.sin(a)*s,dy:Math.cos(a)*s,age:0,hue})}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let auto=false,paused=reduced.matches,time=0,last=0,look=0,tilt=0,drag=null,journey=0;
function resize(){
 const scale=Math.min(devicePixelRatio,1.5);view.width=Math.round(innerWidth*scale);view.height=Math.round(innerHeight*scale);renderer.setSize(view.width,view.height,false);cam.aspect=view.width/view.height;cam.updateProjectionMatrix()
}
resize();addEventListener('resize',resize);
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,look,tilt]};
view.onpointermove=e=>{if(drag){look=Math.max(-.7,Math.min(.7,drag[2]+(e.clientX-drag[0])/innerWidth));tilt=Math.max(-.23,Math.min(.23,drag[3]+(e.clientY-drag[1])/innerHeight))}};
view.onlostpointercapture=()=>drag=null;
function navigate(i){auto=false;look=tilt=0;scrollTo({top:i*$('#harbour').offsetHeight,behavior:reduced.matches?'instant':'smooth'})}
$('#fly').onclick=()=>{if(reduced.matches){navigate(3);return}auto=true;paused=false;journey=performance.now();sync()};
for(const event of ['wheel','touchstart','keydown'])addEventListener(event,()=>auto=false,{passive:true});
$('#skip').onclick=$('#edit').onclick=()=>navigate(3);$('#again').onclick=()=>navigate(0);
$('form').onsubmit=e=>{e.preventDefault();navigate(4);setTimeout(()=>burst(.77,.21),700)};
$('#spark').onclick=()=>{burst(.25,.22);burst(.74,.29)};
function sync(){$('#motion').textContent=paused?'Resume':'Pause flight'}
$('#motion').onclick=()=>{auto=false;paused=!paused;sync()};sync();
$('#save').onclick=()=>view.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Night-Letters.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)});
$('#copy').onclick=async()=>{const link=location.href.split('#')[0]+'#'+new URLSearchParams({say:words.value,ink:colour});try{await navigator.clipboard.writeText(link);$('output').textContent='Link copied'}catch{prompt('Copy your postcard link',link)}};
const clamp=n=>Math.max(0,Math.min(1,n));
function frame(now){
 requestAnimationFrame(frame);if(now-last<30)return;
 const dt=Math.min(.08,(now-last)/1000);last=now;if(!paused)time+=dt;
 const page=$('#harbour').offsetHeight;
 if(auto){const n=clamp((now-journey)/12500);scrollTo(0,page*3*n*n*(3-2*n));if(n===1)auto=false}
 const p=Math.max(0,Math.min(4,scrollY/page)),i=Math.min(3,Math.floor(p)),f=p-i,u=f*f*(3-2*f),w=view.width,h=view.height,mobile=w<h;
 $('progress').value=p/4;
 const far=Math.max(165,129/cam.aspect),keys=[[mobile?4:47,37,far*1.22,mobile?0:-28,mobile?65:37],[-28,14,far*.77,0,30],[32,119,76,0,39],[0,31,far*.95,0,mobile?4:9],[-8,26,far,0,29]];
 const [x,y,z,tx,ty]=keys[i].map((v,j)=>v+(keys[i+1][j]-v)*u);
 cam.position.set(x+Math.sin(time*.22)*3,y+Math.cos(time*.3)*1.1,z);cam.lookAt(tx+look*z,ty+tilt*z,0);
 train.position.set((time*17)%620-355,7.2,15);
 renderer.render(scene,cam);
 const sky=ctx.createLinearGradient(0,0,0,h*.78);sky.addColorStop(0,'#080d29');sky.addColorStop(.34,'#523c79');sky.addColorStop(.62,'#de7581');sky.addColorStop(.84,'#ffb477');sky.addColorStop(1,'#382142');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 for(const [a,b,s] of stars){ctx.fillStyle='rgba(255,235,197,'+(.45+s*.3*Math.sin(time+a*50))+')';ctx.fillRect(a*w,b*h,s*2,s*2)}
 const moonX=w*(mobile?.74:.72)-look*w*.32,moonY=h*(.255+.04*Math.sin(p*2)+tilt),radius=Math.min(w,h)*.115;
 ctx.save();ctx.shadowColor='#ffb87d';ctx.shadowBlur=radius*.65;ctx.fillStyle='#ffdbac';ctx.beginPath();ctx.arc(moonX,moonY,radius,0,Math.PI*2);ctx.fill();ctx.restore();
 for(let j=fireworks.length-1;j>=0;j--){const a=fireworks[j];a.age+=dt;const t=a.age;if(t>1.7){fireworks.splice(j,1);continue}ctx.fillStyle='hsla('+a.hue+',100%,76%,'+(1-t/1.7)+')';ctx.fillRect(a.x*w+a.dx*t*h,(a.y+a.dy*t+.055*t*t)*h,3,3)}
 ctx.drawImage(renderer.domElement,0,0);
 const point=new T.Vector3(0,0,13).project(cam),water=Math.round((1-point.y)*h/2);
 if(water>0&&water<h){
 ctx.fillStyle='#14152c';ctx.fillRect(0,water,w,h-water);
 ctx.globalAlpha=.52;
 for(let j=0;j<h-water;j+=3){const src=water-j-3;if(src<0)break;const dx=(Math.sin(j*.64+time*2)+Math.sin(j*3.1+time))*Math.min(22,j*.15);ctx.drawImage(view,0,src,w,3,dx-24,water+j,w+48,3)}
 ctx.globalAlpha=1;
 }
 const shade=ctx.createLinearGradient(0,0,w,0);shade.addColorStop(0,'rgba(7,9,26,'+(.58*clamp(1-p))+')');shade.addColorStop(.65,'transparent');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
}
if(params.has('say'))scrollTo(0,4*$('#harbour').offsetHeight);requestAnimationFrame(frame)
