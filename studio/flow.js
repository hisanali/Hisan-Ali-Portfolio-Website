'use strict'
const flowRates=[23.976,24,25,29.97,30,48,50,59.94,60,90,100,120,240]
const flowModes=['Sample','Frame blend','Optical flow']
const speedProfiles={
 'Punch in':[[0,100],[.28,50],[.5,300],[.72,50],[1,100]],'Double pulse':[[0,50],[.25,200],[.5,50],[.75,200],[1,50]],
 'Quarter speed':[[0,25]],'Half speed':[[0,50]],
 'Speed dip':[[0,100],[.2,100],[.45,25],[.6,25],[.85,100],[1,100]],
 'Fast exit':[[0,50],[.65,50],[1,250]],
 'Slow landing':[[0,200],[.45,100],[.8,25],[1,25]],'Reset speed':[[0,100]]
}
function speedPanel(root,c){
 const p=document.createElement('details')
 p.className='group animator';p.open=!!c.speedKeys||!!c.interpolation||!!c.sourceFps||!!retimed(c)
 const options=list=>list.map(v=>'<option>'+v+'</option>').join('')
 p.innerHTML='<summary>Time remapping</summary><label>Speed ramp<select id="rampPreset"><option value="">Choose preset…</option>'+options(Object.keys(speedProfiles))+'</select></label><label>Source fps<select id="flowRate">'+options(flowRates)+'</select></label><label>Method<select id="flowMode">'+options(flowModes)+'</select></label><p>Match source fps. Check paused frames here or export MP4. Playback uses sampling. Speed keeps clip length and original audio timing.</p>'
 root.prepend(p)
 const [profile,rate,method]=p.querySelectorAll('select')
 rampEditor(p,c)
 rate.value=c.sourceFps||30;method.value=c.interpolation||'Sample'
 for(const el of [profile,rate,method]){
  el.disabled=!!doc.locked[lane]
  el.onchange=()=>{
   if(doc.locked[lane]||delivering||recording||selected()!==c||!el.value)return
   stop();mark()
   if(el===profile){
    const fps=seqFPS(),end=Math.max(0,Math.ceil((c.end-c.start)*fps-1e-6)-1)
    const points=new Map(speedProfiles[el.value].map(([f,v])=>[Math.round(f*end)*30/fps,v]))
    c.speedKeys=[...points].map(([n,speed])=>({n,speed,ease:'Smooth'}))
   }
   c.sourceFps=+rate.value;c.interpolation=method.value
   draw();seek(time)
  }
 }
}
// Global consensus supplies the prior for low-texture tiles. Refine independently
// where the local match beats the camera vector, then interpolate the field.
function flowField(a,b,w,h){
 const [x,y]=frameDrift(a,b,w,h)||[0,0],dx=Math.round(x*w),dy=Math.round(y*h)
 const cols=Math.ceil(w/8)+1,rows=Math.ceil(h/8)+1,v=new Float32Array(cols*rows*2)
 let error=0
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const base=clamp(j*8,18,h-19)*w+clamp(i*8,18,w-19)
  let best=Infinity,mx=dx,my=dy
  function test(u,t){
   let e=6*(Math.abs(u-dx)+Math.abs(t-dy))
   const d=t*w+u
   for(let r=-4;r<=4;r+=2){
    for(let s=-4;s<=4;s+=2){const k=base+r*w+s;e+=Math.abs(a[k]-b[k+d])}
    if(e>=best)return
   }
   best=e;mx=u;my=t
  }
  test(dx,dy)
  if(best>32){
   for(let r=-10;r<=10;r+=2)for(let s=-10;s<=10;s+=2)test(s,r)
   const u=mx,t=my
   for(let r=t-1;r<=t+1;r++)for(let s=u-1;s<=u+1;s++)test(s,r)
  }
  const k=2*(j*cols+i);v[k]=mx;v[k+1]=my;error+=best
 }
 return error>cols*rows*25*28?null:{v,cols}
}
function synthFrame(a,b,f,optical){
 const {width:w,height:h}=a,small=document.createElement('canvas')
 const W=small.width=Math.max(64,Math.round(w*320/Math.max(w,h))),H=small.height=Math.max(64,Math.round(h*320/Math.max(w,h)))
 const g=small.getContext('2d',{willReadFrequently:true})
 function gray(pic){
  g.drawImage(pic,0,0,W,H)
  const data=g.getImageData(0,0,W,H).data,l=new Uint8Array(W*H)
  for(let i=0;i<l.length;i++)l[i]=(data[4*i]+2*data[4*i+1]+data[4*i+2])>>2
  return l
 }
 const field=optical&&flowField(gray(a),gray(b),W,H)
 if(optical&&!field)return f<.5?a:b
 const out=document.createElement('canvas');out.width=w;out.height=h
 const ctx=out.getContext('2d')
 if(!field){ctx.drawImage(a,0,0);ctx.globalAlpha=f;ctx.drawImage(b,0,0);return out}
 const {v,cols}=field,A=a.getContext('2d').getImageData(0,0,w,h).data,B=b.getContext('2d').getImageData(0,0,w,h).data
 const image=ctx.createImageData(w,h),dst=image.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x*W/(8*w),t=y*H/(8*h),k=2*(Math.floor(t)*cols+Math.floor(u)),s=u%1,r=t%1
  const vector=i=>(v[i]*(1-s)+v[i+2]*s)*(1-r)+(v[i+cols*2]*(1-s)+v[i+cols*2+2]*s)*r
  const dx=vector(k)*w/W,dy=vector(k+1)*h/H
  const index=m=>4*(clamp(Math.round(y+m*dy),0,h-1)*w+clamp(Math.round(x+m*dx),0,w-1))
  const ia=index(-f),ib=index(1-f),p=4*(y*w+x)
  for(let z=0;z<3;z++)dst[p+z]=A[ia+z]*(1-f)+B[ib+z]*f
  dst[p+3]=255
 }
 ctx.putImageData(image,0,0);return out
}
let flowOverride=null,flowPreview=null
function flowDecoder(){
 let v,src,cache=new Map()
 return async(c,abort)=>{
  if(!c?.interpolation||c.interpolation==='Sample')return null
  const fps=c.sourceFps||30,url=assets.get(c.file).src
  const wait=async fn=>{
   const until=performance.now()+12000
   while(!fn()){
    if(abort()||v.error||performance.now()>until)throw Error('Interpolation interrupted')
    await new Promise(resolve=>setTimeout(resolve,5))
   }
  }
  if(src!==url){cache.clear();src=url;v=document.createElement('video');v.muted=true;v.src=url}
  await wait(()=>v.readyState>=1)
  const raw=sourceAt(c,time-c.start),pos=(retimed(c)?Math.max(0,raw):raw%v.duration)*fps,n=Math.floor(pos),f=pos-n
  // Seek inside the frame even at exact boundaries. A timestamp rounded
  // down to the previous microsecond can otherwise repeat a source frame.
  const last=Math.max(0,Math.ceil(v.duration*fps-.001)-1)
  if(n>=last||f<.00001)return decode(Math.min(n,last))
  if(f>.99999)return decode(n+1)
  async function decode(i){
   const key=i/fps
   if(cache.has(key))return cache.get(key)
   v.currentTime=Math.min(v.duration-.00001,(i+.2)/fps)
   await wait(()=>!v.seeking&&v.readyState>=2)
   const pic=document.createElement('canvas')
   pic.width=v.videoWidth;pic.height=v.videoHeight
   pic.getContext('2d',{willReadFrequently:true}).drawImage(v,0,0)
   if(cache.size>=2)cache.delete(cache.keys().next().value)
   cache.set(key,pic);return pic
  }
  const a=await decode(n),b=await decode(n+1)
  if(abort())return null
  return synthFrame(a,b,f,c.interpolation==='Optical flow')
 }
}
function flowPicture(c){
 if(delivering)return flowOverride
 if(playing||recording||mode!=='effects'||!c.interpolation||c.interpolation==='Sample'){flowPreview=null;return null}
 const key=[time,sourceAt(c,time-c.start),c.sourceFps,c.interpolation].join('/')
 if(flowPreview?.clip===c&&flowPreview.key===key)return flowPreview.pic
 const ticket=flowPreview={clip:c,key}
 const stale=()=>flowPreview!==ticket||playing||recording||delivering||mode!=='effects'||activeShot()!==c
 setTimeout(async()=>{
  if(stale())return
  try{ticket.pic=await flowDecoder()(c,stale);if(ticket.pic&&!stale())paint()}
  catch(e){if(!stale())console.warn(e)}
 },90)
 return null
}

// Keep legacy 30-unit motion coordinates, but snap new points to sequence frames.
function velocityAt(c,n){
 const a=c.speedKeys
 if(!a)return motionAt(c,n).speed
 let lo=0,hi=a.length
 while(lo<hi){const mid=(lo+hi)>>1;if(a[mid].n<=n)lo=mid+1;else hi=mid}
 if(!lo)return a[0].speed
 const l=a[lo-1],r=a[lo]
 return r?l.speed+(r.speed-l.speed)*curves[l.ease][0]((n-l.n)/(r.n-l.n),l.handles):l.speed
}
let refreshRamp=()=>{}
function rampEditor(panel,c){
 const box=document.createElement('div')
 box.id='speedRamp'
 box.innerHTML='<div class="row"><b>Velocity</b><i class="grow"></i><output></output></div><canvas width="560" height="200" style="height:auto;cursor:crosshair;touch-action:none" aria-label="Clip velocity curve"></canvas><div class="row"><button class="mini">Previous</button><button class="mini">Add key</button><button class="mini">Next</button></div><label>Speed<input aria-label="Ramp speed" type="range" min="25" max="400"><output></output></label><label>Outgoing<select aria-label="Speed interpolation">'+Object.keys(curves).map(e=>'<option>'+e+'</option>').join('')+'</select></label><small></small><p>Click to add. Drag for time and speed. Shift-drag to hold time.</p>'
 panel.querySelector('#rampPreset').closest('label').after(box)
 for(const label of box.querySelectorAll('label'))label.style.cssText='display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:6px;align-items:center;margin:6px 0'
 box.querySelector('small').style.display='block'
 box.querySelector('input').style.minWidth='0'
 const cv=box.querySelector('canvas'),g=cv.getContext('2d'),slider=box.querySelector('input'),ease=box.querySelector('select')
 const [prev,add,next]=box.querySelectorAll('button')
 const step=30/seqFPS(),end=Math.max(0,Math.ceil((c.end-c.start)*30/step-1e-6)-1)*step
 const x=n=>52+490*n/(end||1),y=v=>104-42*Math.log2(v/100)
 const now=()=>clamp(Math.round((time-c.start)*30/step)*step,0,end)
 const keys=()=>c.speedKeys||(c.anim||[]).map(k=>{
  const rule=propertyCurve(k,'speed')
  return {n:k.n,speed:k.speed,ease:rule.ease,...(rule.handles?{handles:rule.handles.slice()}:{})}
 })
 const locked=()=>selected()!==c||doc.locked[lane]||delivering||recording
 const snap=(a,n)=>a.find(k=>Math.abs(k.n-n)<step*.49999)
 const visible=a=>a.filter(k=>k.n>=-1e-6&&k.n<=end+1e-6)
 let drag=null,editing=false,last=''
 function refresh(){
  if(!panel.open||!panel.isConnected)return
  const n=now(),stamp=n+'|'+!!locked()
  if(last===stamp)return
  last=stamp
  const a=visible(keys()),hit=snap(a,n)
  const speed=Math.round(velocityAt(c,n))
  box.querySelector('output').textContent='Frame '+Math.round(n/step)
  slider.value=speed;slider.nextElementSibling.textContent=speed+'%'
  slider.disabled=add.disabled=!!locked()||(!hit&&keys().length>=5000)
  add.textContent=hit?'Remove':'Add key'
  ease.disabled=!!locked()||!hit;ease.value=hit?.ease||'Smooth'
  prev.disabled=!!locked()||!a.some(k=>k.n<n-step/2)
  next.disabled=!!locked()||!a.some(k=>k.n>n+step/2)
  g.fillStyle='#111316';g.fillRect(0,0,560,200);g.font='16px sans-serif'
  for(const v of [25,50,100,200,400]){
   g.fillStyle=v===100?'#626976':'#30343a';g.fillRect(49,y(v),503,1)
   g.fillStyle='#b8bdc4';g.fillText(v+'%',3,y(v)+5)
  }
  g.beginPath()
  for(let i=0;i<=245;i++)g.lineTo(52+2*i,y(velocityAt(c,end*i/245)))
  g.strokeStyle='#64b5ff';g.lineWidth=3;g.stroke()
  g.fillStyle='#399aff';g.fillRect(x(n)-1,0,2,200)
  for(const k of a){
   g.save();g.translate(x(k.n),y(k.speed));g.rotate(Math.PI/4)
   g.fillStyle=k===hit?'#ffd269':'#ddd';g.fillRect(-7,-7,14,14);g.restore()
  }
  const used=sourceAt(c,c.end-c.start)
  box.querySelector('small').textContent='Source out '+used.toFixed(2)+' s'+(retimed(c)&&used>assets.get(c.file).length?' · End frame held':'')
 }
 refreshRamp=refresh;panel.addEventListener('toggle',refresh)
 function jump(n){stop();last='';seek(c.start+n/30);refresh()}
 function commit(a,n){
  c.speedKeys=a.length?a.sort((u,v)=>u.n-v.n):[{n:0,speed:100,ease:'Smooth'}]
  jump(n)
 }
 function finish(){
  const scroll=panel.parentElement.scrollTop
  draw()
  const fresh=document.querySelector('#speedRamp')
  if(fresh){fresh.closest('details').open=true;fresh.closest('details').parentElement.scrollTop=scroll;refreshRamp()}
 }
 prev.onclick=()=>{if(!locked())jump(visible(keys()).filter(k=>k.n<now()-step/2).at(-1)?.n??0)}
 next.onclick=()=>{if(!locked())jump(visible(keys()).find(k=>k.n>now()+step/2)?.n??end)}
 function write(change,remove=false){
  const a=keys(),n=now(),hit=snap(a,n),rest=a.filter(k=>k!==hit)
  if(!remove)rest.push({...hit||{n,speed:velocityAt(c,n),ease:'Smooth'},...change})
  commit(rest,n)
 }
 add.onclick=()=>{if(!locked()){stop();mark();write({},!!snap(keys(),now()));finish()}}
 ease.onchange=()=>{if(!locked()){stop();mark();write({ease:ease.value,handles:ease.value==='Bézier'?defaultHandles.slice():undefined});finish()}}
 slider.oninput=()=>{if(!locked()){if(!editing){stop();mark();editing=true}write({speed:+slider.value})}}
 slider.onchange=slider.onblur=()=>{if(editing){editing=false;finish()}}
 function point(e){
  const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*560/r.width,py=(e.clientY-r.top)*200/r.height
  return {px,py,n:clamp(Math.round((px-52)/490*end/step)*step,0,end),speed:clamp(Math.round(100*2**((104-py)/42)),25,400)}
 }
 cv.onpointerdown=e=>{
  if(locked()||drag||e.button!==0)return
  const a=keys(),p=point(e),dist=k=>Math.hypot(x(k.n)-p.px,y(k.speed)-p.py)
  const near=visible(a).sort((u,v)=>dist(u)-dist(v))[0]
  const hit=near&&dist(near)<19?near:snap(a,p.n)
  if(!hit&&a.length>=5000)return
  stop();cv.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,rest:a.filter(k=>k!==hit),key:hit||{n:p.n,speed:p.speed,ease:'Smooth'},start:e.clientX,top:e.clientY}
  if(hit)jump(hit.n)
  else{mark();drag.changed=true;commit([...a,drag.key],p.n)}
 }
 cv.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||locked())return
  if(!drag.changed&&Math.hypot(e.clientX-drag.start,e.clientY-drag.top)<3)return
  const p=point(e),n=e.shiftKey?drag.key.n:p.n
  if(snap(drag.rest,n))return
  if(!drag.changed){mark();drag.changed=true}
  commit([...drag.rest,{...drag.key,n,speed:p.speed}],n)
 }
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return
  const changed=drag.changed;drag=null
  if(changed){if(e.type==='pointerup')finish();else restore(undo,redo)}
 }
 refresh()
}
