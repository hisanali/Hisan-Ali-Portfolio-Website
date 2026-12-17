'use strict'
const maskChannels={
 width:['Width',4,150,55,'%'],height:['Height',4,150,58,'%'],
 rotation:['Rotation',-360,360,0,'°'],expansion:['Expansion',-180,180,0,'px'],
 feather:['Feather',0,90,36,'px'],opacity:['Opacity',0,100,100,'%']
}
function maskValue(f,k,n){
 const list=f.channels?.[k]
 if(!list?.length)return f[k]??maskChannels[k][3]
 let lo=0,hi=list.length
 while(lo<hi){const m=(lo+hi)>>1;if(list[m].n<=n)lo=m+1;else hi=m}
 if(!lo)return list[0].v
 const a=list[lo-1],b=list[lo]
 if(!b||a.ease==='Hold')return a.v
 const t=(n-a.n)/(b.n-a.n),p=a.ease==='Smooth'?t*t*(3-2*t):t
 return a.v+(b.v-a.v)*p
}
function maskFrame(f,n){
 const state={...f,...(f.pathKeys?.length?pathFrame(f,n):{})}
 for(const k in maskChannels)state[k]=maskValue(f,k,n)
 return state
}
function validateMaskMotion(f){
 const valid=(k,v)=>Number.isFinite(v)&&v>=maskChannels[k][1]&&v<=maskChannels[k][2]
 for(const k in maskChannels)if(f[k]!==undefined&&!valid(k,f[k]))throw Error('Invalid mask value')
 if(f.channels===undefined)return
 if(!f.channels||typeof f.channels!=='object'||Array.isArray(f.channels))throw Error('Invalid mask animation')
 for(const [k,list] of Object.entries(f.channels)){
  if(!Object.hasOwn(maskChannels,k)||!Array.isArray(list)||list.length>5000||list.some((p,i)=>!p||!Number.isInteger(p.n)||Math.abs(p.n)>108001||(i&&p.n<=list[i-1].n)||!valid(k,p.v)||!['Linear','Smooth','Hold'].includes(p.ease)))throw Error('Invalid mask keys')
 }
}
function shiftMaskMotion(f,delta){
 for(const keys of [f.pathKeys||[],...Object.values(f.channels||{})])for(const key of keys)key.n-=delta
}
// Expand the hard path first, then feather its resulting alpha. Negative stroke
// removes only the inner half of the boundary, including concave polygon edges.
let maskHard
function drawMaskAlpha(m,f,w,h,pos){
 const unit=Math.max(w,h)/1280,d=f.expansion*unit
 m.clearRect(0,0,w,h);m.save()
 m.filter=f.feather?'blur('+f.feather*unit+'px)':'none'
 if(!d){fxPath(m,f,w,h,pos);m.fill()}
 else{
  maskHard??=document.createElement('canvas')
  const pad=Math.ceil(3*f.feather*unit)+2
  if(maskHard.width!==w+2*pad||maskHard.height!==h+2*pad){
   maskHard.width=w+2*pad;maskHard.height=h+2*pad
  }
  const g=maskHard.getContext('2d')
  g.clearRect(0,0,maskHard.width,maskHard.height);g.save();g.translate(pad,pad)
  fxPath(g,f,w,h,pos);g.fill();g.lineJoin='round';g.lineWidth=2*Math.abs(d)
  if(d<0)g.globalCompositeOperation='destination-out'
  g.stroke();g.restore()
  m.drawImage(maskHard,-pad,-pad)
 }
 m.restore()
}
let refreshMaskMotion=()=>{}
function maskMotionPanel(root,c,f){
 const container=root.querySelector('.maskMotion')
 const blocked=()=>doc.locked[lane]||selected()!==c||recording||delivering
 const end=Math.max(0,Math.ceil((c.end-c.start)*30-1e-6)-1)
 const frame=()=>clamp(fxFrame(c),0,end)
 container.innerHTML='<div class="row"><b>Mask controls</b><i class="grow"></i><span id="maskClock"></span></div>'+
 Object.entries(maskChannels).map(([k,[name,min,max]])=>'<div class="maskLine" data-prop="'+k+'"><button class="mini" aria-label="Toggle '+name+' key" title="Add or remove a key">◇</button><span>'+name+'</span><input type="range" aria-label="Mask '+name+'" min="'+min+'" max="'+max+'"><output></output></div>').join('')+
 '<div class="row maskNav"><button class="mini" title="Previous mask key">‹</button><button class="mini" title="Next mask key">›</button><select title="Easing from the current or preceding key to the next" aria-label="Mask key easing"><option>Linear</option><option>Smooth</option><option>Hold</option></select><button class="mini" title="Clear animation for the selected property and keep its current value">Clear track</button></div>'
 const rows=[...container.querySelectorAll('.maskLine')],menu=container.querySelector('select')
 const [prev,next,clear]=container.querySelectorAll('.maskNav button')
 let active=Object.keys(f.channels||{}).find(k=>f.channels[k].length)||'feather',last=''
 const list=()=>f.channels?.[active]||[]
 const current=()=>list().filter(p=>p.n<=frame()).at(-1)||list()[0]
 function refresh(force=false){
  if(!container.isConnected)return
  const n=frame(),id=n+active+!!blocked()
  if(!force&&id===last)return
  last=id
  for(const row of rows){
   const k=row.dataset.prop,keys=f.channels?.[k]||[],key=keys.some(p=>p.n===n)
   row.classList.toggle('current',k===active)
   const b=row.querySelector('button'),slider=row.querySelector('input')
   b.textContent=key?'◆':'◇';b.setAttribute('aria-pressed',String(key))
   b.classList.toggle('animated',keys.length>0)
   b.disabled=slider.disabled=!!blocked()
   slider.value=Math.round(maskValue(f,k,n))
   row.querySelector('output').textContent=slider.value+maskChannels[k][4]
  }
  container.querySelector('#maskClock').textContent='F'+n+' · '+list().length+' keys'
  menu.value=current()?.ease||'Linear'
  menu.disabled=clear.disabled=!!blocked()||!list().length
  prev.disabled=!list().some(k=>k.n<n&&k.n>=0)
  next.disabled=!list().some(k=>k.n>n&&k.n<=end)
 }
 function begin(){
  stop();mark();c.fx=f
  root.querySelector('.muted').textContent=trackName(lane)
  root.querySelector('#setmask').textContent='Set key'
 }
 function finish(){refresh(true);paint()}
 function put(value,remove=false){
  const n=frame(),ease=current()?.ease||'Linear',keys=list().filter(k=>k.n!==n)
  if(!remove)keys.push({n,v:value,ease})
  f.channels??={}
  if(keys.length)f.channels[active]=keys.sort((a,b)=>a.n-b.n)
  else {delete f.channels[active];f[active]=value}
 }
 for(const row of rows){
  const k=row.dataset.prop,slider=row.querySelector('input')
  row.onpointerdown=()=>{active=k;refresh(true)}
  row.querySelector('button').onclick=()=>{
   if(blocked())return
   active=k
   const remove=list().some(p=>p.n===frame())
   if(!remove&&list().length>=5000)return toast('Mask key limit reached.')
   begin();put(maskValue(f,k,frame()),remove);finish()
  }
  let editing=false
  slider.oninput=()=>{
   if(blocked())return
   active=k
   const v=+slider.value
   if(list().length>=5000&&!list().some(p=>p.n===frame()))return refresh(true)
   if(!editing){begin();editing=true}
   if(list().length)put(v);else f[k]=v
   finish()
  }
  slider.onchange=slider.onblur=()=>editing=false
 }
 menu.onchange=()=>{
  if(blocked()||!current())return
  const ease=menu.value;begin();current().ease=ease;finish()
 }
 clear.onclick=()=>{
  if(blocked()||!list().length)return
  begin();f[active]=maskValue(f,active,frame());delete f.channels[active];finish()
 }
 for(const [b,dir] of [[prev,-1],[next,1]])b.onclick=()=>{
  const keys=list().filter(p=>p.n>=0&&p.n<=end&&(p.n-frame())*dir>0)
  const key=dir>0?keys[0]:keys.at(-1)
  if(key){stop();seek(c.start+key.n/30)}
 }
 refreshMaskMotion=refresh;refresh(true)
}
