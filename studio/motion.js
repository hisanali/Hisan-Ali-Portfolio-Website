'use strict'
const motionFields={x:['Pan X',-100,100,0],y:['Pan Y',-100,100,0],zoom:['Zoom',25,400,100],angle:['Rotation',-180,180,0],alpha:['Opacity',0,100,100],speed:['Speed',25,400,100]}
// Invert the time coordinate before evaluating progress. Three-point Gauss
// quadrature integrates the degree-five polynomial y(t) x'(t) exactly.
const defaultHandles=[.42,0,.58,1]
function bezierProgress(x,h,area=false){
 const [a,b,c,d]=h
 const axis=(t,p,q)=>t*(3*p+t*(3*q-6*p+t*(1+3*p-3*q)))
 let lo=0,hi=1
 if(x>0&&x<1)for(let i=0;i<32;i++){
  const mid=(lo+hi)/2
  if(axis(mid,a,c)<x)lo=mid
  else hi=mid
 }
 const t=x<=0?0:x>=1?1:(lo+hi)/2
 if(!area)return Math.max(0,Math.min(1,axis(t,b,d)))
 const sample=u=>axis(u,b,d)*(3*a+u*(6*c-12*a+u*(3+9*a-9*c)))
 const m=t/2,r=m*Math.sqrt(.6)
 return m*(5*sample(m-r)+8*sample(m)+5*sample(m+r))/9
}
const curves={
 Linear:[x=>x,x=>x*x/2],
 'Ease in':[x=>x*x,x=>x**3/3],
 'Ease out':[x=>2*x-x*x,x=>x*x-x**3/3],
 Smooth:[x=>x*x*(3-2*x),x=>x**3-.5*x**4],
 Hold:[()=>0,()=>0],
 'Bézier':[(x,h)=>bezierProgress(x,h),(x,h)=>bezierProgress(x,h,true)]
}
const neutral={x:0,y:0,zoom:100,angle:0,alpha:100,speed:100,ease:'Smooth'}
function propertyCurve(key,k){return key.overrides?.[k]||key}
function validCurve(a){
 return a&&typeof a.ease==='string'&&Object.hasOwn(curves,a.ease)&&
 ((a.ease!=='Bézier'&&a.handles===undefined)||(Array.isArray(a.handles)&&a.handles.length===4&&a.handles.every(v=>Number.isFinite(v)&&v>=0&&v<=1)))
}
function motionAt(c,n){
 const keys=c.anim||[]
 if(!keys.length)return neutral
 const i=keys.findIndex(k=>k.n>n)
 if(i<0)return keys.at(-1)
 if(!i)return keys[0]
 const a=keys[i-1],b=keys[i],u=curves[a.ease][0]((n-a.n)/(b.n-a.n),a.handles)
 const result={ease:a.ease}
 if(a.handles)result.handles=a.handles.slice()
 if(a.overrides)result.overrides=a.overrides
 for(const k in motionFields){
  const rule=propertyCurve(a,k)
  const t=rule===a?u:curves[rule.ease][0]((n-a.n)/(b.n-a.n),rule.handles)
  result[k]=a[k]+(b[k]-a[k])*t
 }
 return result
}
// Integrate the speed curve analytically so random seeks match continuous playback.
function sourceAt(c,elapsed){
 const keys=c.speedKeys||c.anim||[],offset=c.offset||0
 if(!keys.length)return offset+elapsed
 function integral(n){
  let sum=(Math.min(n,keys[0].n)-keys[0].n)*keys[0].speed
  for(let i=1;i<keys.length;i++){
   const a=keys[i-1],b=keys[i],span=b.n-a.n
   if(n<=a.n)break
   const u=Math.min(1,(n-a.n)/span),rule=propertyCurve(a,'speed')
   sum+=span*(a.speed*u+(b.speed-a.speed)*curves[rule.ease][1](u,rule.handles))
  }
  return sum+Math.max(0,n-keys.at(-1).n)*keys.at(-1).speed
 }
 return offset+(integral(elapsed*30)-integral(0))/3000
}
function retimed(c){return (c.speedKeys||c.anim)?.some(k=>k.speed!==100)}
function validateMotion(c){
 validateStabilizer(c)
 if(c.speedKeys!==undefined){
  const keys=c.speedKeys
  if(!Array.isArray(keys)||!keys.length||keys.length>5000||keys.some((k,i)=>!k||!Number.isFinite(k.n)||Math.abs(k.n)>108001||(i&&k.n<=keys[i-1].n)||!Number.isFinite(k.speed)||k.speed<25||k.speed>400||!validCurve(k)||k.overrides!==undefined))throw Error('Invalid speed ramp')
 }
 if(c.sourceFps!==undefined&&!flowRates.includes(c.sourceFps)||c.interpolation!==undefined&&!flowModes.includes(c.interpolation))throw Error('Invalid interpolation')
 if(c.shutter!==undefined&&(!Number.isInteger(c.shutter)||c.shutter<0||c.shutter>360))throw Error('Invalid shutter')
 if(c.anim===undefined)return
 if(!Array.isArray(c.anim)||c.anim.length>5000)throw Error('Invalid motion keys')
 c.anim.forEach((a,i)=>{
  if(!a||typeof a!=='object'||Array.isArray(a)||!Number.isFinite(a.n)||Math.abs(a.n)>108001||i&&a.n<=c.anim[i-1].n||!Object.hasOwn(curves,a.ease))throw Error('Invalid timing')
  if(!validCurve(a))throw Error('Invalid curve handles')
  if(a.overrides!==undefined&&(!a.overrides||typeof a.overrides!=='object'||Array.isArray(a.overrides)||
    Object.entries(a.overrides).some(([k,rule])=>!Object.hasOwn(motionFields,k)||!validCurve(rule))))throw Error('Invalid property curve')
  for(const k in motionFields){
   const [,lo,hi]=motionFields[k]
   if(!Number.isFinite(a[k])||a[k]<lo||a[k]>hi)throw Error('Invalid motion')
  }
 })
}
function drawMotion(c,pic,w,h,r,x,y,sw,sh,ctx,clock,mask=false){
 const n=(clock-c.start)*30,count=c.shutter&&c.anim?.length>1?6:1
 const state=motionAt(c,n)
 ctx.clearRect(0,0,w,h);if(!mask&&!transparentLayer){ctx.fillStyle='black';ctx.fillRect(0,0,w,h)}
 ctx.globalCompositeOperation='lighter'
 for(let i=0;i<count;i++){
  const a=count===1?state:motionAt(c,n-i*c.shutter/180/(count-1))
  ctx.save()
  ctx.translate(w*(.5+a.x/100)+x,h*(.5+a.y/100)+y)
  ctx.rotate(a.angle*Math.PI/180)
  ctx.scale(a.zoom/100,a.zoom/100)
  ctx.globalAlpha=mask||transparentLayer?1/count:a.alpha/100/count
  stabilizedDraw(ctx,pic,c,clock,-sw*r/2,-sh*r/2,sw*r,sh*r)
  ctx.restore()
 }
}
let keyClipboard=null
let refreshMotion=()=>{}
function motionPanel(root,c){
 const panel=document.createElement('details')
 panel.className='group animator'
 panel.open=!!c.anim?.length||sessionStorage.getItem('studio.motion')==='open'
 panel.ontoggle=()=>{if(panel.isConnected)sessionStorage.setItem('studio.motion',panel.open?'open':'closed')}
 panel.innerHTML='<summary>Motion &amp; speed</summary><canvas width="520" height="100" aria-label="Speed curve and playhead"></canvas><div class="row"><button class="mini" data-step="-1">‹</button><button class="mini" id="keyframe">Add key</button><button class="mini" data-step="1">›</button><button class="mini" id="clearMotion">Reset</button></div>'+
 Object.entries({...motionFields,shutter:['Blur °',0,360]}).map(([k,[title,lo,hi]])=>'<label><span>'+title+'</span><input data-motion="'+k+'" aria-label="'+title+'" type="range" min="'+lo+'" max="'+hi+'"><output></output></label>').join('')+
 '<label><span>Shared ease</span><select data-motion="ease" aria-label="Outgoing easing">'+Object.keys(curves).map(k=>'<option>'+k+'</option>').join('')+'</select></label><p>Adjust a value to set a key. Easing runs to the next key. Speed changes video only. Blur uses the shutter angle for animated transforms.</p><small></small>'
 panel.querySelector('canvas').insertAdjacentHTML('afterend','<div class="row keytools"><button class="mini" data-shift="-1">−1f</button><button class="mini" data-shift="1">+1f</button><button class="mini" id="copyPose">Copy key</button><button class="mini" id="pastePose">Paste</button></div>')
 root.prepend(panel)
 const graph=panel.querySelector('canvas'),g=graph.getContext('2d')
 const end=Math.max(0,Math.ceil((c.end-c.start)*30-1e-6)-1),frame=()=>clamp(fxFrame(c),0,end)
 const inputs=[...panel.querySelectorAll('[data-motion]')]
 const xpos=n=>8+504*n/Math.max(1,end),ypos=v=>{
  const [,min,max]=motionFields[graphProperty]
  return 92-84*(v-min)/(max-min)
 }
 const locked=()=>doc.locked[lane]||delivering||recording||selected()!==c
 if(c.speedKeys&&graphProperty==='speed')graphProperty='zoom'
 const renderCurve=motionEditor(panel,c,frame,locked,update)
 if(c.speedKeys){
  panel.querySelector('#graphProperty option[value="speed"]').remove()
  panel.querySelector('[data-motion="speed"]').parentElement.hidden=true
  panel.querySelector('summary').textContent='Motion'
 }
 const group=motionGroup(panel,c,end,frame,locked,update,jump)
 let cache=''
 refreshMotion=()=>{
  if(!panel.isConnected||!panel.open)return
  const n=frame(),keys=c.anim||[],a=motionAt(c,n)
  if(cache===n+'')return
  cache=n+''
  const key=keys.find(k=>Math.abs(k.n-n)<.00001)
  panel.querySelector('#keyframe').textContent=key?'Remove key':'Add key'
  panel.querySelectorAll('button').forEach(b=>b.disabled=!!locked())
  for(const input of inputs){
   const k=input.dataset.motion
   input.disabled=!!locked()||(k==='speed'&&!!c.speedKeys)
   if(k==='ease')input.value=a.ease
   else{
    input.value=k==='shutter'?c.shutter||0:Math.round(a[k])
    input.nextElementSibling.textContent=input.value+(k==='angle'||k==='shutter'?'°':'%')
   }
  }
  group.refresh();renderCurve()
  graph.setAttribute('aria-label',motionFields[graphProperty][0]+' curve and playhead')
  g.fillStyle='#15171b';g.fillRect(0,0,520,100)
  g.fillStyle='#404754';g.fillRect(8,ypos(neutral[graphProperty]),504,2)
  g.beginPath()
  for(let i=0;i<=126;i++)g.lineTo(8+i*4,ypos(motionAt(c,end*i/126)[graphProperty]))
  g.strokeStyle='#72c6ff';g.lineWidth=3;g.stroke()
  for(const k of keys)if(k.n>=0&&k.n<=end){
   const r=group.has(k.n)?8:5
   g.fillStyle=r===8?'#53f1cc':'#f6ce79';g.fillRect(xpos(k.n)-r,ypos(k[graphProperty])-r,2*r,2*r)
  }
  g.fillStyle='#fff';g.fillRect(xpos(n)-1,0,2,100)
  panel.querySelector('small').textContent='Frame '+n+' / '+end+(sourceAt(c,c.end-c.start)>assets.get(c.file).length&&retimed(c)?' · End frame held':'')
 }
 function update(){
  cache='';sync(true);paint();refreshMotion()
 }
 function write(k,value){
  const n=frame(),a={...motionAt(c,n),n}
  if(k)a[k]=value
  if(k==='ease'){
   if(value==='Bézier')a.handles=defaultHandles.slice()
   else delete a.handles
  }
  c.anim=[...(c.anim||[]).filter(b=>Math.abs(b.n-n)>.00001),a].sort((a,b)=>a.n-b.n)
 }
 for(const el of inputs){
  let active=false
  el.oninput=()=>{
   if(locked())return
   if(!active){stop();mark();active=true}
   const k=el.dataset.motion
   if(k==='shutter')c.shutter=+el.value
   else write(k,k==='ease'?el.value:+el.value)
   update()
  }
  el.onchange=el.onblur=()=>active=false
 }
 panel.querySelector('#keyframe').onclick=()=>{
  if(locked())return
  stop();mark()
  const keys=c.anim||[],n=frame()
  if(keys.some(k=>Math.abs(k.n-n)<.00001))c.anim=keys.filter(k=>Math.abs(k.n-n)>.00001)
  else write()
  update()
 }
 panel.querySelector('#clearMotion').onclick=()=>{
  if(locked())return
  stop();mark();delete c.anim;delete c.shutter;update()
 }
 function jump(n){stop();seek(c.start+clamp(n,0,end)/30)}
 for(const b of panel.querySelectorAll('[data-step]'))b.onclick=()=>{
  const dir=+b.dataset.step,keys=(c.anim||[]).filter(k=>dir*(k.n-frame())>.00001)
  jump((dir>0?keys[0]:keys.at(-1))?.n??(dir>0?end:0))
 }
 function moveKey(from,to){
  if(locked()||from===to)return
  if(group.has(from))return group.move(to-from)
  const key=c.anim?.find(k=>closeTime(k.n,from))
  if(!key)return toast('Select a key first.')
  if(to<0||to>end||c.anim.some(k=>closeTime(k.n,to)))return toast('Choose a free frame in this clip.')
  stop();mark();key.n=to;c.anim.sort((a,b)=>a.n-b.n);jump(to);update()
 }
 for(const b of panel.querySelectorAll('[data-shift]'))b.onclick=()=>group.size()?group.move(+b.dataset.shift):moveKey(frame(),frame()+Number(b.dataset.shift))
 panel.querySelector('#copyPose').onclick=()=>{keyClipboard={...motionAt(c,frame())};toast('Motion values copied')}
 panel.querySelector('#pastePose').onclick=()=>{
  if(locked()||!keyClipboard)return toast('Copy a key first.')
  const n=frame()
  stop();mark();c.anim=[...(c.anim||[]).filter(k=>!closeTime(k.n,n)),{...keyClipboard,n}].sort((a,b)=>a.n-b.n);update()
 }
 const frameAt=e=>clamp(Math.round(((e.clientX-graph.getBoundingClientRect().left)/graph.clientWidth*520-8)/504*end),0,end)
 let origin=null
 graph.onpointerdown=e=>{
  if(delivering||e.button)return
  const x=(e.clientX-graph.getBoundingClientRect().left)*520/graph.clientWidth
  const key=(c.anim||[]).filter(k=>k.n>=0&&k.n<=end).sort((a,b)=>Math.abs(xpos(a.n)-x)-Math.abs(xpos(b.n)-x))[0]
  origin=key&&Math.abs(xpos(key.n)-x)<12?key.n:null
  graph.setPointerCapture(e.pointerId)
 }
 graph.onpointermove=e=>{
  if(graph.hasPointerCapture(e.pointerId)&&origin!==null)panel.querySelector('small').textContent='Move key to frame '+frameAt(e)
 }
 graph.onpointerup=e=>{
  if(!graph.hasPointerCapture(e.pointerId))return
  const n=frameAt(e)
  if(e.shiftKey&&origin!==null){group.toggle(origin);jump(origin)}
  else if(origin===null||Math.abs(n-origin)<.5){if(origin!==null&&!group.has(origin))group.clear();jump(origin??n)}
  else moveKey(origin,n)
  origin=null;cache='';refreshMotion()
 }
 graph.title='Shift-click keys to select a group. Drag to retime. Click empty space to seek.'
 panel.addEventListener('toggle',refreshMotion)
 refreshMotion()
}
