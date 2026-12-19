'use strict'
let compareView='After',bypassColour=false,curveChannel=0
const makeGrade=()=>({wheels:[[0,0],[0,0],[0,0]],curves:Array.from({length:4},()=>[[0,0],[255,255]]),mix:100})
function parseCube(text,name){
 let size=0,values=[],lo=[0,0,0],hi=[1,1,1]
 for(const line of text.split(/\r?\n/)){
  const raw=line.split('#')[0].trim()
  if(!raw)continue
  const [tag,...args]=raw.split(/\s+/)
  if(tag==='TITLE')continue
  if(tag==='LUT_3D_SIZE'){
   if(size||args.length!==1||!Number.isInteger(+args[0])||+args[0]<2||+args[0]>65)throw Error('Use a 3D .cube between 2 and 65 points per axis.')
   size=+args[0];continue
  }
  const domain=tag==='DOMAIN_MIN'||tag==='DOMAIN_MAX'
  const row=(domain?args:[tag,...args]).map(Number)
  if(row.length!==3||!row.every(Number.isFinite))throw Error('Expected RGB triples in a 3D .cube file.')
  if(domain){if(tag==='DOMAIN_MIN')lo=row;else hi=row;continue}
  if(!size||values.length>=size**3*3)throw Error('Check the .cube dimensions.')
  values.push(...row.map(x=>Math.round(255*clamp(x,0,1))))
 }
 if(!size||values.length!==size**3*3||lo.some((x,i)=>x>=hi[i]))throw Error('Incomplete LUT or invalid domain.')
 let bytes=''
 for(let i=0;i<values.length;i+=8192)bytes+=String.fromCharCode(...values.slice(i,i+8192))
 return {name,size,lo,hi,data:btoa(bytes)}
}
function validateGrade(g){
 if(g===undefined)return
 checkExtendedGrade(g)
 const valid=(v,n)=>Array.isArray(v)&&v.length===n
 if(!valid(g.wheels,3)||!g.wheels.every(p=>valid(p,2)&&p.every(Number.isFinite)&&Math.hypot(...p)<=1.001)||
 !valid(g.curves,4)||!g.curves.every(points=>Array.isArray(points)&&points.length>=2&&points.length<=256&&points.every((p,i)=>valid(p,2)&&p.every(x=>Number.isInteger(x)&&x>=0&&x<=255)&&(!i||points[i-1][0]<p[0]))&&points[0][0]===0&&points.at(-1)[0]===255)||
 !Number.isFinite(g.mix)||g.mix<0||g.mix>100)throw Error('Invalid colour controls')
 if(g.lut!==undefined){
  const {size,name,data,lo,hi}=g.lut
  if(typeof name!=='string'||!Number.isInteger(size)||size<2||size>65||typeof data!=='string'||data.length>1100000||atob(data).length!==3*size**3||!valid(lo,3)||!valid(hi,3)||!hi.every(Number.isFinite)||!lo.every((x,i)=>Number.isFinite(x)&&x<hi[i]))throw Error('Invalid LUT')
 }
}
function curveTable(points){
 const out=new Uint8ClampedArray(256)
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[u,v]=points[i]
  for(let j=x;j<=u;j++)out[j]=y+(v-y)*(j-x)/(u-x)
 }
 return out
}
const cubes=new WeakMap()
function cubeTable(lut){
 if(cubes.has(lut))return cubes.get(lut)
 const n=lut.size,table={bytes:Uint8Array.from(atob(lut.data),s=>s.charCodeAt(0)),index:[],frac:[]}
 for(let k=0;k<3;k++){
  const ix=table.index[k]=new Uint32Array(256),f=table.frac[k]=new Float32Array(256)
  for(let i=0;i<256;i++){
   const t=clamp((i/255-lut.lo[k])/(lut.hi[k]-lut.lo[k]),0,1)*(n-1),j=Math.min(n-2,Math.floor(t))
   ix[i]=j*3*n**k;f[i]=t-j
  }
 }
 cubes.set(lut,table);return table
}
// Avoid a canvas readback for grades with no visible operations.
function neutralGrade(g){
 return !g.secondary&&!g.match&&!(g.lut&&g.mix)&&
  !g.tones?.some(Boolean)&&g.wheels.every(([x,y])=>!x&&!y)&&
  g.curves.every(points=>points.length===2&&points[0][1]===0&&points[1][1]===255)
}
// Controls can change in place. Cache only small tables, never pixel buffers.
const gradeCache=new WeakMap()
function gradeTables(g){
 const key=JSON.stringify([g.curves,g.smooth,g.wheels,g.tones])
 const entry=gradeCache.get(g)
 if(entry?.key===key)return entry.tables
 const [master,...rgb]=g.curves.map(g.smooth?smoothCurve:curveTable)
 const tables=rgb.map((channel,k)=>{
  const t=new Uint8ClampedArray(512)
  for(let i=0;i<512;i++)t[i]=channel[master[clamp(i-128,0,255)]]
  const hue=g.wheels.map(([x,y])=>64*(x*Math.cos(k*2*Math.PI/3)+y*Math.sin(k*2*Math.PI/3)))
  const shift=new Uint16Array(256)
  for(let i=0;i<256;i++){
   const a=i/255
   const tone=g.tones||[0,0,0]
   shift[i]=clamp(128+Math.round((hue[0]+tone[0])*(1-a)**2+4*(hue[1]+tone[1])*a*(1-a)+(hue[2]+tone[2])*a*a),0,256)
  }
  return {t,shift}
 })
 gradeCache.set(g,{key,tables})
 return tables
}
function applyGrade(c,w,h,target=ctx){
 const g=c.grade||((matchCapture?.c===c)&&makeGrade())
 if(bypassColour)return
 const capture=matchCapture?.c===c?matchCapture:null
 if(!g||neutralGrade(g)){capture?.take();return}
 const im=target.getImageData(0,0,w,h),d=im.data
 const original=g.intensity<100?d.slice():null
 const tables=gradeTables(g)
 const [r,bg,b]=tables
 for(let i=0;i<d.length;i+=4){
  const y=(54*d[i]+183*d[i+1]+19*d[i+2])>>8
  d[i]=r.t[d[i]+r.shift[y]];d[i+1]=bg.t[d[i+1]+bg.shift[y]];d[i+2]=b.t[d[i+2]+b.shift[y]]
 }
 if(picker?.c===c&&mode==="colour"&&!delivering&&!recording){target.putImageData(im,0,0);return}
 const matte=matteClip===c&&mode==='colour'&&!delivering&&!recording
 if(g.secondary)secondaryPixels(d,g.secondary,matte)
 if(!matte&&g.lut&&g.mix){
  const {bytes:v,index:[ri,gi,bi],frac:[rf,gf,bf]}=cubeTable(g.lut)
  const m=g.mix/100,j=g.lut.size*3,k=j*g.lut.size
  for(let i=0;i<d.length;i+=4){
   const x=d[i],y=d[i+1],z=d[i+2],a=rf[x],b=gf[y],f=bf[z],base=ri[x]+gi[y]+bi[z]
   for(let q=0;q<3;q++){
    const p=base+q,s=p+k
    const l=(v[p]*(1-a)+v[p+3]*a)*(1-b)+(v[p+j]*(1-a)+v[p+j+3]*a)*b
    const u=(v[s]*(1-a)+v[s+3]*a)*(1-b)+(v[s+j]*(1-a)+v[s+j+3]*a)*b
    d[i+q]=d[i+q]*(1-m)+m*(l*(1-f)+u*f)
   }
  }
 }
 if(!matte&&original){
  const amount=g.intensity/100
  for(let i=0;i<d.length;i++)d[i]=original[i]+amount*(d[i]-original[i])
 }
 if(!matte&&g.match&&(!capture||capture.reference))matchPixels(d,g.match)
 target.putImageData(im,0,0)
 capture?.take()
}
const beforeCanvas=document.createElement('canvas')
function gradedPicture(c,pic,w,h){
 const view=mode==='colour'&&!delivering&&!recording?compareView:'After'
 if(view!=='After'){
  bypassColour=true
  try{composite(c,pic,w,h)}finally{bypassColour=false}
  if(view==='Before')return
  copyPicture(beforeCanvas,w,h)
 }
 composite(c,pic,w,h)
 if(view==='Split'){
  ctx.drawImage(beforeCanvas,0,0,w/2,h,0,0,w/2,h)
  ctx.fillStyle='#fff';ctx.fillRect(w/2-1,0,2,h)
 }
}
function gradeEditor(root,c){
 matteClip=null;picker=null
 let grade=structuredClone(c.grade||makeGrade())
 const panel=document.createElement('div')
 panel.className='grade'
 panel.innerHTML='<div class="group"><div class="gradeTabs">'+['Before','Split','After'].map(x=>'<button class="mini" data-view="'+x+'">'+x+'</button>').join('')+'</div></div><div class="group"><div class="row"><b>Colour wheels</b><i class="grow"></i><button class="mini" id="zeroW">Reset</button></div><div class="wheels">'+['Shadows','Midtones','Highlights'].map(label=>'<div><canvas width="180" height="180" aria-label="'+label+'" title="Drag to tint • Double-click to reset"></canvas>'+label+'</div>').join('')+'</div></div><div class="group"><div class="row"><b>RGB curves</b><i class="grow"></i><button class="mini" id="zeroC">Reset curve</button></div><div class="gradeTabs">'+['RGB','R','G','B'].map((s,i)=>'<button class="mini" data-channel="'+i+'">'+s+'</button>').join('')+'</div><canvas id="graphRGB" width="512" height="280" aria-label="Colour curve" title="Drag to add or move • Right-click to remove"></canvas></div><div class="group"><div class="row"><b>3D LUT</b><i class="grow"></i><button class="mini" id="loadCube">Load .cube</button><button class="mini" id="dropCube">Remove</button></div><input hidden type="file" accept=".cube" id="cubeFile"><p id="lutName"></p><label><span>Strength</span><input type="range" id="lutMix" min="0" max="100"><output></output></label></div>'
 root.prepend(panel)
 const wheels=Array.from(panel.querySelectorAll('.wheels canvas')),graph=panel.querySelector('#graphRGB')
 const disabled=()=>doc.locked[lane]||delivering||c!==selected()||!panel.isConnected
 const local=s=>panel.querySelector(s)
 const extended=advancedPanel(panel,c,grade,apply,disabled)
 function render(){
  extended()
  panel.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('lit',b.dataset.view===compareView))
  panel.querySelectorAll('[data-channel]').forEach(b=>b.classList.toggle('lit',+b.dataset.channel===curveChannel))
  wheels.forEach((el,i)=>{
   const g=el.getContext('2d'),[x,y]=grade.wheels[i]
   g.clearRect(0,0,180,180)
   const hue=g.createConicGradient(0,90,90)
   for(let n=0;n<=6;n++)hue.addColorStop(n/6,'hsl('+n*60+' 83% 56%)')
   g.beginPath();g.arc(90,90,81,0,7);g.fillStyle=hue;g.fill()
   const fade=g.createRadialGradient(90,90,0,90,90,81)
   fade.addColorStop(0,'#36393e');fade.addColorStop(1,'#36393e00');g.fillStyle=fade;g.fill()
   g.beginPath();g.arc(90+x*81,90+y*81,8,0,7);g.fillStyle='#111';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke()
  })
  const g=graph.getContext('2d')
  g.fillStyle='#131519';g.fillRect(0,0,512,280)
  g.strokeStyle='#333740';g.lineWidth=2;g.beginPath()
  for(let i=1;i<=3;i++){g.moveTo(128*i,0);g.lineTo(128*i,280);g.moveTo(0,70*i);g.lineTo(512,70*i)}
  g.moveTo(8,272);g.lineTo(504,8);g.stroke()
  g.strokeStyle=['#e4e8f2','#ff7575','#6ce6af','#70bcff'][curveChannel];g.lineWidth=3
  const points=grade.curves[curveChannel].map(([x,y])=>[8+x*496/255,272-y*264/255])
  g.beginPath()
 if(grade.smooth)smoothCurve(grade.curves[curveChannel]).forEach((y,x)=>g.lineTo(8+x*496/255,272-y*264/255))
 else for(const p of points)g.lineTo(...p)
 g.stroke()
  for(const p of points){g.beginPath();g.arc(...p,6,0,7);g.fill();g.stroke()}
  local('#lutName').textContent=grade.lut?.name||'No LUT applied'
  local('#lutMix').value=grade.mix;local('#lutMix + output').textContent=grade.mix+'%'
  local('#lutMix').disabled=local('#dropCube').disabled=!!disabled()||!grade.lut
 }
 function apply(first=true){
  if(disabled())return
  if(first){stop();mark()}
  const {lut,...settings}=grade
  c.grade=structuredClone(settings)
  if(lut)c.grade.lut=lut
  if(compareView==='Before')compareView='After'
  render();paint()
 }
 panel.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{compareView=b.dataset.view;render();paint()})
 panel.querySelectorAll('[data-channel]').forEach(b=>b.onclick=()=>{curveChannel=+b.dataset.channel;render()})
 function drag(el,fn){
  el.onpointerdown=e=>{
   if(e.button!==0||disabled())return
   e.preventDefault();el.setPointerCapture(e.pointerId)
   const move=(ev,first)=>{
    const r=el.getBoundingClientRect()
    fn((ev.clientX-r.left)/r.width,(ev.clientY-r.top)/r.height,first);apply(first)
   }
   move(e,true)
   el.onpointermove=ev=>{if(el.hasPointerCapture(ev.pointerId))move(ev,false)}
  }
 }
 wheels.forEach((el,i)=>{
  drag(el,(x,y)=>{x=(x-.5)/.45;y=(y-.5)/.45;const r=Math.max(1,Math.hypot(x,y));grade.wheels[i]=[x/r,y/r]})
  el.ondblclick=()=>{grade.wheels[i]=[0,0];apply()}
 })
 // Keep a draft separate from the last committed state until mark() has run.
 let active=0
 drag(graph,(u,v,first)=>{
  const p=grade.curves[curveChannel],x=clamp(Math.round((u*512-8)*255/496),0,255),y=clamp(Math.round((272-v*280)*255/264),0,255)
  if(first){
   active=p.findIndex(a=>Math.abs(a[0]-x)<6)
   if(active<0){active=p.findIndex(a=>a[0]>x);p.splice(active,0,[x,y])}
  }
  if(active>0&&active<p.length-1)p[active][0]=clamp(x,p[active-1][0]+1,p[active+1][0]-1)
  p[active][1]=y
 })
 graph.oncontextmenu=e=>{
  e.preventDefault()
  const p=grade.curves[curveChannel],i=p.findIndex(a=>Math.abs((e.offsetX/graph.clientWidth*512-8)*255/496-a[0])<9)
  if(i>0&&i<p.length-1){p.splice(i,1);apply()}
 }
 local('#zeroW').onclick=()=>{grade.wheels=makeGrade().wheels;delete grade.tones;apply()}
 local('#zeroC').onclick=()=>{grade.curves[curveChannel]=[[0,0],[255,255]];apply()}
 local('#loadCube').onclick=()=>{if(!disabled())local('#cubeFile').click()}
 local('#cubeFile').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   if(f.size>20*1024*1024)throw Error('Choose a .cube under 20 MB.')
   const lut=parseCube(await f.text(),f.name)
   if(disabled())return
   grade.lut=lut;grade.mix=100;apply()
  }catch(err){toast(err.message)}
  e.target.value=''
 }
 local('#dropCube').onclick=()=>{delete grade.lut;apply()}
 let sliding=false
 local('#lutMix').oninput=e=>{grade.mix=+e.target.value;apply(!sliding);sliding=true}
 local('#lutMix').onchange=()=>sliding=false
 render()
}
const probe=document.createElement('canvas')
probe.width=240;probe.height=135
const probeCtx=probe.getContext('2d',{willReadFrequently:true})
let lastProbe=0
function scopes(){
 if(mode!=='colour'||delivering||recording||playing&&performance.now()-lastProbe<100)return
 lastProbe=performance.now()
 const wave=$('#lumaScope').getContext('2d'),vec=$('#vectorScope').getContext('2d')
 probeCtx.drawImage(canvas,0,0,240,135)
 const pixels=probeCtx.getImageData(0,0,240,135).data
 wave.fillStyle=vec.fillStyle='#101317';wave.fillRect(0,0,540,310);vec.fillRect(0,0,420,420)
 wave.font=vec.font='17px system-ui'
 for(let i=0;i<=4;i++){
  wave.fillStyle='#38414b';wave.fillRect(48,16+68*i,480,1)
  wave.fillStyle='#aeb8c8';wave.fillText(100-25*i,6,22+68*i)
 }
 vec.strokeStyle='#404750';vec.lineWidth=1.6
 for(const r of [60,120,180]){vec.beginPath();vec.arc(210,210,r,0,7);vec.stroke()}
 vec.beginPath();vec.moveTo(210,30);vec.lineTo(210,390);vec.moveTo(30,210);vec.lineTo(390,210);vec.stroke()
 for(const [name,r,g,b] of [['R',1,0,0],['Y',1,1,0],['G',0,1,0],['C',0,1,1],['B',0,0,1],['M',1,0,1]]){
  const y=.2126*r+.7152*g+.0722*b
  vec.fillStyle='rgb('+[r*175+80,g*175+80,b*175+80]+')'
  vec.fillText(name,204+(b-y)*182,216-(r-y)*214)
 }
 const a=wave.getImageData(0,0,540,310),b=vec.getImageData(0,0,420,420)
 for(let i=0;i<pixels.length;i+=4){
  const r=pixels[i],g=pixels[i+1],bl=pixels[i+2],y=.2126*r+.7152*g+.0722*bl
  const at=4*(48+2*((i/4)%240)+540*Math.round(288-y*272/255))
  const pos=4*(210+Math.round((bl-y)*.71)+420*(210-Math.round((r-y)*.84)))
  a.data[at]+=18;a.data[at+1]+=54;a.data[at+2]+=42
  b.data[pos]+=12+r*.25;b.data[pos+1]+=12+g*.25;b.data[pos+2]+=12+bl*.25
 }
 wave.putImageData(a,0,0);vec.putImageData(b,0,0);extraScopes(pixels)
}
for(const button of document.querySelectorAll('.scopeToggle')){
 button.onclick=()=>{document.body.classList.toggle('scopeOnly');paint()}
}
