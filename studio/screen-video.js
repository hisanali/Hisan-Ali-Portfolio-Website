'use strict'
const screenPlayers=new Map()
function validateScreen(c){
 for(const [key,,lo,hi] of screenLightFields)if(c[key]!==undefined&&(!Number.isFinite(c[key])||c[key]<lo||c[key]>hi))throw Error("Invalid screen lighting")
 if(c.pinBlend!==undefined&&!pinModes.has(c.pinBlend))throw Error('Invalid screen blend')
 for(const v of [c.pinReflection,c.pinMix])if(v!==undefined&&(!Number.isFinite(v)||v<0||v>100))throw Error('Invalid screen intensity')
 if(c.frontExtras!==undefined&&(!Array.isArray(c.frontExtras)||c.frontExtras.length>7||!c.pinFront||c.frontExtras.some(m=>!m||!Array.isArray(m.pinFront))))throw Error('Invalid foreground stack')
 for(const item of [c,...(c.frontExtras||[])]){
  const poly=item.frontPath
  if(poly!==undefined&&(!item.pinFront||!Array.isArray(poly)||poly.length<3||poly.length>128||poly.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>1))))throw Error('Invalid foreground path')
 validatePathKeys(item)
 const keys=item.pinFront
 if(keys!==undefined&&(!Array.isArray(keys)||!keys.length||keys.length>108001||keys.some((k,i)=>!k||!Number.isInteger(k.n)||k.n<0||k.n>108000||i&&keys[i-1].n>=k.n||k.expand!==undefined&&(!Number.isFinite(k.expand)||Math.abs(k.expand)>64)||k.angle!==undefined&&(!Number.isFinite(k.angle)||Math.abs(k.angle)>36000)||frontFields.some(([field,,min])=>!Number.isFinite(k[field])||k[field]<min||k[field]>100))))throw Error('Invalid foreground keyframes')
 }
 if(c.pinFeather!==undefined&&(!Number.isInteger(c.pinFeather)||c.pinFeather<0||c.pinFeather>96))throw Error('Invalid edge feather')
 const s=c.screenVideo
 if(s!==undefined&&(!s||typeof s.file!=='string'||!assets.get(s.file)?.v||!Number.isFinite(s.offset)||s.offset<0||s.offset>=36000||typeof s.loop!=='boolean'))throw Error('Invalid screen video')
}
function screenClock(c,t,duration){
 const raw=Math.max(0,t-c.start)+c.screenVideo.offset
 const loop=c.screenVideo.loop
 const remainder=raw%duration
 return {target:loop?(duration-remainder<1e-8?0:remainder):Math.min(raw,Math.max(0,duration-.001)),hold:!loop&&raw>=duration}
}
function syncScreens(force=false){
 const active=new Set()
 if(!doc.off.title)for(const c of doc.title){
  if(!c.screenVideo||!c.corners||time<c.start||time>=c.end)continue
  const url=assets.get(c.screenVideo.file)?.src
  if(!url){if(delivering)throw Error('Missing screen video');continue}
  active.add(c)
  let v=screenPlayers.get(c)
  if(!v){
   v=document.createElement('video');v.muted=true;v.playsInline=true
   screenPlayers.set(c,v)
   v.onloadedmetadata=()=>{if(!delivering&&screenPlayers.get(c)===v)syncScreens(true)}
   v.onseeked=v.onloadeddata=()=>{if(!delivering&&!playing&&screenPlayers.get(c)===v)paint()}
  }
  if(v.getAttribute('src')!==url){v.pause();v.src=url;continue}
  if(!v.readyState||!Number.isFinite(v.duration)||v.duration<=0)continue
  const {target,hold}=screenClock(c,time,v.duration)
  v.loop=c.screenVideo.loop
  // Media time is quantized. Seek just inside a frame instead of rounding
  // fractional 30 fps boundaries down to the previous decoded sample.
  const seekTo=Math.min(target+.0001,Math.max(0,v.duration-.0001))
  if(Math.abs(v.currentTime-seekTo)>(force?.00001:.06))v.currentTime=seekTo
  if(playing&&!hold&&(!delivering||recording)){if(v.paused)v.play().catch(()=>{})}
  else v.pause()
 }
 for(const [c,v] of screenPlayers)if(!active.has(c)){
  screenPlayers.delete(c);v.pause();v.removeAttribute('src');v.load()
 }
}
async function waitScreens(cancelled){
 const until=performance.now()+12000
 syncScreens(true)
 for(const v of screenPlayers.values()){
  const wait=async condition=>{
   while(!condition()){
    if(cancelled())throw Error('Cancelled')
    if(v.error||performance.now()>until)throw Error('Screen video unavailable at '+tc(time))
    await new Promise(resolve=>setTimeout(resolve,5))
   }
  }
  await wait(()=>v.readyState>=1&&Number.isFinite(v.duration)&&v.duration>0)
  syncScreens(true)
  await wait(()=>!v.seeking&&v.readyState>=2)
 }
}
function screenControls(body,c,blocked){
 const box=document.createElement('div')
 box.className='group pinControls'
 box.innerHTML='<b>Screen source</b><div class="row"><select id="pinSource" aria-label="Screen source" style="flex:1;min-width:0"></select></div>'+
 (c.screenVideo?'<div class="row"><label>Start (s) <input id="pinOffset" type="number" min="0" max="35999" step="0.01" style="width:72px"></label><label><input type="checkbox" id="pinLoop"> Loop</label></div><small class="muted">Video only · '+(c.screenVideo.loop?'Loop playback':'Hold last frame')+'</small>':'')+
 '<div class="row">Feather <input id="pinFeather" aria-label="Edge feather" style="min-width:0;flex:1" type="range" min="0" max="96" value="'+(c.pinFeather||0)+'"><output>'+(c.pinFeather||0)+' px</output></div>'
 body.append(box)
 const menu=$('#pinSource')
 menu.add(new Option('Still image',''))
 for(const [name,a] of assets)if(a.v)menu.add(new Option(name,name))
 menu.value=c.screenVideo?.file||''
 const edit=fn=>{if(blocked()||followJob)return;stop();mark();fn();cornerModes.set(c,true);draw()}
 menu.onchange=()=>edit(()=>{
  if(menu.value)c.screenVideo={file:menu.value,offset:0,loop:false}
  else delete c.screenVideo
 })
 if(c.screenVideo){
  const offset=$('#pinOffset'),loop=$('#pinLoop')
  offset.value=c.screenVideo.offset;loop.checked=c.screenVideo.loop
  offset.onchange=()=>edit(()=>c.screenVideo.offset=clamp(+offset.value||0,0,35999))
  loop.onchange=()=>edit(()=>c.screenVideo.loop=loop.checked)
 }else{
  overlayControls(body,c,blocked)
  body.querySelector('input[aria-label="Overlay width"]')?.parentElement.remove()
 }
 if(c.corners)glassControls(body,c,blocked,edit)
 const feather=$('#pinFeather')
 let moving=false
 feather.oninput=()=>{
  if(blocked()||followJob)return
  if(!moving){stop();mark();moving=true}
  c.pinFeather=+feather.value;feather.nextSibling.textContent=feather.value+' px';paint()
 }
 feather.onchange=feather.onblur=()=>moving=false
}

const pinModes=new Map([['source-over','Normal'],['screen','Screen'],['multiply','Multiply'],['overlay','Overlay'],['soft-light','Soft Light'],['lighten','Lighten']])
const frontFields=[['x','Center X',0],['y','Center Y',0],['width','Width',1],['height','Height',1],['soft','Softness',0]]
function foregroundAt(c,t,item=activeFront(c)){
 const keys=item.pinFront
 if(!keys)return null
 const n=Math.round((t-c.start)*30)
 let lo=0,hi=keys.length
 while(lo<hi){
  const mid=(lo+hi)>>1
  if(keys[mid].n<n)lo=mid+1
  else hi=mid
 }
 if(!lo||lo===keys.length)return keys[lo?lo-1:0]
 const a=keys[lo-1],b=keys[lo],k={n},f=(n-a.n)/(b.n-a.n)
 k.expand=(a.expand||0)*(1-f)+(b.expand||0)*f
 k.angle=(a.angle||0)*(1-f)+(b.angle||0)*f
 for(const [field] of frontFields)k[field]=a[field]+(b[field]-a[field])*f
 return k
}
function setForeground(c,t,patch){
 const n=Math.round((t-c.start)*30)
 const key={x:50,y:50,width:18,height:32,soft:20,...foregroundAt(c,t),...patch,n}
 const item=activeFront(c)
 item.pinFront=[...(item.pinFront||[]).filter(k=>k.n!==n),key].sort((a,b)=>a.n-b.n)
}
function foregroundAlpha(k,x,y,w=1,h=1){
 let u=200*x-2*k.x,v=200*y-2*k.y
 if(k.angle){
  const a=u*k.cos+v*k.sin*h/w
  v=v*k.cos-u*k.sin*w/h;u=a
 }
 const dx=u/k.width,dy=v/k.height
 const d=dx*dx+dy*dy
 if(d>=1)return 1
 if(!k.soft)return 0
 const fade=Math.max(0,1-(1-Math.sqrt(d))*100/k.soft)
 return fade*fade*(3-2*fade)
}
function frontGuide(c,w,h){
 if(traceGuide(c,w,h))return
 const k=foregroundAt(c,time)
 if(!k||!$('#frontPlace'))return
 for(const [field] of frontFields){
  const input=$('#front'+field)
  input.value=Math.round(k[field]);input.nextSibling.textContent=input.value+'%'
 }
 $('#frontCount').textContent=activeFront(c).pinFront.length+' keys'
 const item=activeFront(c),path=pathAt(item,Math.round((time-c.start)*30))
 const vertices=$('#frontVertices')?.checked
 const edge=$('#frontExpand')
 edge.value=Math.round(k.expand||0);edge.nextSibling.textContent=edge.value+' px'
 const angle=$('#frontAngle')
 angle.value=displayAngle(k.angle);angle.nextSibling.textContent=angle.value+'°'
 if(path)$('#pathCount').textContent=(item.pathKeys?.length||0)+' path keys'
 if((!vertices&&!$('#frontPlace').checked)||time<c.start||time>=c.end)return
 ctx.save();ctx.strokeStyle='#ffbe62';ctx.lineWidth=2;ctx.setLineDash([7,4])
 frontOutline(ctx,k,path,w,h);ctx.stroke()
 if(vertices&&path){
  const r=5/Math.min(canvas.clientWidth/w,canvas.clientHeight/h)
  ctx.setLineDash([]);ctx.fillStyle='#192533'
  const chosen=+$('#frontNode').value
  const anchor=path[chosen]
  if(anchor){
   const xy=frontXY(k,anchor,w,h)
   ctx.strokeStyle='#6bc9ff'
   for(const side of [2,4]){
    const [u,v]=frontXY(k,frontControl(anchor,side),w,h)
    if(Math.hypot(u-xy[0],v-xy[1])<r)continue
    ctx.beginPath();ctx.moveTo(...xy);ctx.lineTo(u,v);ctx.stroke()
    ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.fill();ctx.stroke()
   }
  }
  ctx.strokeStyle='#ffbe62'
  for(const pt of path){
   ctx.fillStyle=pt===anchor?'#ffbe62':'#192533' 
   const [x,y]=frontXY(k,pt,w,h)
   ctx.fillRect(x-r,y-r,r*2,r*2);ctx.strokeRect(x-r,y-r,r*2,r*2)
  }
 }
 ctx.restore()
}
function glassControls(body,c,blocked,edit){
 const box=document.createElement('div')
 box.className='group pinControls glassPanel'
 box.innerHTML='<b>Compositing</b><select aria-label="Screen blend" id="pinBlend"></select>'
 body.append(box)
 const blend=$('#pinBlend')
 for(const [id,name] of pinModes)blend.add(new Option(name,id))
 blend.value=c.pinBlend||'source-over'
 blend.onchange=()=>edit(()=>c.pinBlend=blend.value)
 const outside=()=>time<c.start||time>=c.end
 function slider(id,name,min,value,change){
  const row=document.createElement('label')
  row.innerHTML=name+'<input type="range" min="'+min+'" max="100" id="'+id+'"><output></output>'
  box.append(row)
  const el=row.querySelector('input')
  el.value=value;el.nextSibling.textContent=el.value+'%'
  let moving=false
  el.oninput=()=>{
   if(blocked()||followJob||id.startsWith('front')&&outside()){paint();return}
   const nextValue=+el.value
   if(!moving){stop();mark();moving=true}
   change(nextValue);el.value=nextValue;el.nextSibling.textContent=el.value+'%';paint()
  }
  el.onblur=el.onchange=()=>moving=false
 }
 slider('pinMix','Opacity',0,c.pinMix??100,v=>c.pinMix=v)
 slider('pinReflection','Reflections',0,c.pinReflection||0,v=>c.pinReflection=v)
 screenLightControls(box,c,blocked,edit)
 const k=foregroundAt(c,time)
 const item=activeFront(c)
 frontTools(box,c,edit,blocked)
 if(!k)return
 box.insertAdjacentHTML('beforeend','<div class="row"><label><input type="checkbox" id="frontPlace"> Click to position</label><span id="frontCount"></span></div>')
 $('#frontPlace').onchange=()=>{pinDraft.points=[];if($('#frontVertices'))$('#frontVertices').checked=false;paint()}
 if(item.frontPath)pathTools(box,c,item,blocked)
 slider('frontAngle','Rotation',-180,displayAngle(k.angle),v=>{
  const a=foregroundAt(c,time).angle||0
  setForeground(c,time,{angle:360*Math.round((a-v)/360)+v})
 })
 $('#frontAngle').max=180;$('#frontAngle').value=displayAngle(k.angle)
 slider('frontExpand','Expansion',-64,k.expand||0,v=>setForeground(c,time,{expand:v}))
 $('#frontExpand').max=64
 for(const [field,name,min] of frontFields)slider('front'+field,name,min,k[field],v=>setForeground(c,time,{[field]:v}))
 box.insertAdjacentHTML('beforeend','<div class="row"><button id="frontPrev">Previous</button><button id="frontDelete">Delete key</button><button id="frontNext">Next</button></div>')
 for(const dir of [-1,1])$('#front'+(dir<0?'Prev':'Next')).onclick=()=>{
  const keys=dir<0?item.pinFront.slice().reverse():item.pinFront
  const key=keys.find(p=>dir*(p.n-Math.round((time-c.start)*30))>0)
  if(key){stop();seek(c.start+key.n/30)}
 }
 $('#frontDelete').onclick=()=>{
  const keys=item.pinFront.filter(p=>p.n!==Math.round((time-c.start)*30))
  if(keys.length===item.pinFront.length)return toast('No key at this frame.')
  edit(()=>{if(keys.length)item.pinFront=keys;else removeFront(c)})
 }
}

const frontSelection=new WeakMap(),positionOnly=new WeakSet()
function frontStack(c){return c.pinFront?[c,...(c.frontExtras||[])]:[]}
function activeFront(c){return c.frontExtras?.[frontSelection.get(c)-1]||c}
function removeFront(c){
 const item=activeFront(c)
 if(item===c){
  const next=c.frontExtras?.shift()
  delete c.pinFront;delete c.frontPath;delete c.pathKeys
  if(next){if(next.pathKeys)c.pathKeys=next.pathKeys;c.pinFront=next.pinFront;if(next.frontPath)c.frontPath=next.frontPath}
 }else c.frontExtras.splice(c.frontExtras.indexOf(item),1)
 if(!c.frontExtras?.length)delete c.frontExtras
 frontSelection.delete(c)
}
function addFront(c,t,points){
 const count=frontStack(c).length
 if(count>=8)throw Error('Eight masks per screen')
 const item=count?{}:c
 const patch={}
 if(points){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
  if(w<.01||h<.01)throw Error('Draw a larger outline')
  Object.assign(patch,{x:100*(x+w/2),y:100*(y+h/2),width:100*w,height:100*h,soft:5})
  item.frontPath=points.map(([u,v])=>[(u-x)/w,(v-y)/h])
 }
 if(count)(c.frontExtras??=[]).push(item)
 frontSelection.set(c,count)
 setForeground(c,t,patch)
}
function frontOutline(g,k,path,w,h){
 g.beginPath()
 if(path){
  g.moveTo(...frontXY(k,path[0],w,h))
  for(let i=0;i<path.length;i++){
   const a=path[i],b=path[(i+1)%path.length]
   if(a[4]||a[5]||b[2]||b[3])g.bezierCurveTo(...frontXY(k,frontControl(a,4),w,h),...frontXY(k,frontControl(b,2),w,h),...frontXY(k,b,w,h))
   else g.lineTo(...frontXY(k,b,w,h))
  }
  g.closePath()
 }else g.ellipse(k.x*w/100,k.y*h/100,k.width*w/200,k.height*h/200,(k.angle||0)*Math.PI/180,0,Math.PI*2)
}
function traceGuide(c,w,h){
 const pts=pinDraft.trace
 if(!pts)return false
 ctx.save();ctx.strokeStyle='#ffbc55';ctx.lineWidth=3;ctx.beginPath()
 for(const [x,y] of pts)ctx.lineTo(x*w,y*h)
 ctx.closePath();ctx.stroke();ctx.restore()
 return true
}
function startOutline(e){
 const draft=pinDraft
 if(!draft?.trace||e.button!==0||!$('#frontFinish')||mode!=='graphics'||graphicPage!==2||playing||recording||delivering||followJob||doc.locked.title||selected()!==draft.c)return
 const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/canvas.width,r.height/canvas.height)
 const pts=draft.trace
 function sample(ev){
  if(draft!==pinDraft||pts!==draft.trace||ev.pointerId!==e.pointerId)return
  const x=.5+(ev.clientX-r.left-r.width/2)/scale/canvas.width,y=.5+(ev.clientY-r.top-r.height/2)/scale/canvas.height
  if(x<0||x>1||y<0||y>1)return
  const p=pts.at(-1)
  if(p&&Math.hypot((x-p[0])*canvas.width,(y-p[1])*canvas.height)*scale<4)return
  if(pts.length===128)pts.splice(0,128,...pts.filter((_,i)=>!(i%2)))
  pts.push([x,y]);paint()
 }
 e.preventDefault();e.stopImmediatePropagation()
 canvas.setPointerCapture(e.pointerId);sample(e)
 const move=ev=>{
  for(const point of ev.getCoalescedEvents?.()||[])sample(point)
  sample(ev)
 }
 canvas.addEventListener('pointermove',move)
 canvas.addEventListener('pointerup',sample)
 canvas.addEventListener('lostpointercapture',()=>{canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',sample)},{once:true})
}
function frontTools(box,c,edit,blocked){
 const stack=frontStack(c),item=activeFront(c)
 box.insertAdjacentHTML('beforeend','<div class="row"><b>Foreground</b><button id="frontToggle">+ Ellipse</button><button id="frontDraw">+ Polygon</button></div><div id="frontActions"></div>')
 const actions=$('#frontActions')
 const ready=()=>!blocked()&&!followJob&&!playing&&time>=c.start&&time<c.end
 const add=pts=>{
  if(!ready())return toast('Pause over the graphic first.')
  if(stack.length>=8)return toast('Eight masks per screen.')
  if(pts){
   const span=i=>Math.max(...pts.map(p=>p[i]))-Math.min(...pts.map(p=>p[i]))
   if(pts.length<3||span(0)<.01||span(1)<.01)return toast('Draw a wider outline with at least three points.')
  }
  edit(()=>addFront(c,time,pts))
 }
 $('#frontToggle').onclick=()=>add()
 canvas.removeEventListener('pointerdown',startOutline,true)
 canvas.addEventListener('pointerdown',startOutline,true)
 $('#frontDraw').onclick=()=>{
  if(!ready())return toast('Pause over the graphic first.')
  if(stack.length>=8)return toast('Eight masks per screen.')
  pinDraft.points=[];pinDraft.trace=[]
  actions.innerHTML='<div class="row"><button id="frontFinish">Apply outline</button><button id="frontUndo">Undo point</button><button id="frontCancel">Cancel</button></div><small>Drag or click around the object in Program.</small>'
  $('#frontFinish').onclick=()=>add(pinDraft.trace)
  $('#frontUndo').onclick=()=>{pinDraft.trace.pop();paint()}
  $('#frontCancel').onclick=()=>{showGraphics();paint()}
  paint()
 }
 if(!stack.length)return
 actions.innerHTML='<div class="row"><select aria-label="Foreground mask" id="frontList"></select><button id="frontRemove">Remove</button></div><div class="row"><button id="frontBack" aria-label="Track backward" data-direction="back">Track</button><span id="frontProgress"></span><button id="frontForward" aria-label="Track forward" data-direction="forward">Track</button></div>'
 actions.insertAdjacentHTML('beforeend','<label><input id="frontPose" type="checkbox" checked> Track scale and rotation</label>')
 $('#frontPose').checked=!positionOnly.has(item)
 $('#frontPose').onchange=()=>{if($('#frontPose').checked)positionOnly.delete(item);else positionOnly.add(item)}
 const list=$('#frontList')
 stack.forEach((m,i)=>list.add(new Option((i+1)+' · '+(m.frontPath?'Polygon':'Ellipse'),i,false,m===item)))
 list.onchange=()=>{if(!followJob){frontSelection.set(c,+list.value);showGraphics()}}
 $('#frontRemove').onclick=()=>edit(()=>removeFront(c))
 for(const dir of [-1,1]){
  const btn=$(dir<0?'#frontBack':'#frontForward')
  btn.onclick=()=>followTitle(c,$('#frontProgress'),btn,dir,false,foregroundAt(c,time))
 }
}
// Track translation by consensus among textured, round-trip checked patches.
function trackFront(prev,next,w,h,[x,y],k,path,reference){
 const votes=[],anchors=[]
 for(const u of [0,-.25,.25])for(const v of [0,-.25,.25]){
  if(path){
   let inside=false
   for(let i=0,j=path.length-1;i<path.length;j=i++){
    const [a,b]=path[i],[d,e]=path[j]
    if((b>v+.5)!==(e>v+.5)&&u+.5<a+(d-a)*(v+.5-b)/(e-b))inside=!inside
   }
   if(!inside)continue
  }
  const a=Math.round((x+u*k.width/100)*w),b=Math.round((y+v*k.height/100)*h)
  if(a<9||b<9||a>=w-9||b>=h-9)continue
  // Compare the original patch at the predicted location to bound drift.
  const ox=Math.round((k.x+u*k.width)*w/100),oy=Math.round((k.y+v*k.height)*h/100)
  if(ox>=9&&oy>=9&&ox<w-9&&oy<h-9){
   const anchor=patchMatch(reference,next,w,h,a,b,[ox,oy])
   if(anchor){
    const check=patchMatch(next,reference,w,h,ox,oy,[anchor.x,anchor.y])
    if(check&&Math.hypot(check.x-ox,check.y-oy)<=1.5){
     anchors.push([anchor.x-ox,anchor.y-oy]);continue
    }
   }
  }
  const hit=patchMatch(prev,next,w,h,a,b)
  if(!hit)continue
  const back=patchMatch(next,prev,w,h,hit.x,hit.y)
  if(back&&Math.hypot(a-back.x,b-back.y)<=1.5)votes.push([hit.x-a,hit.y-b])
 }
 if(anchors.length){votes.splice(0,votes.length,...anchors);x=k.x/100;y=k.y/100}
 if(!votes.length)return null
 const group=votes.map(([a,b])=>votes.filter(([u,v])=>Math.hypot(a-u,b-v)<=2)).sort((a,b)=>b.length-a.length)[0]
 if(group.length<=votes.length/2)return null
 const median=i=>group.map(p=>p[i]).sort((a,b)=>a-b)[group.length>>1]
 const point=[x+median(0)/w,y+median(1)/h]
 return point.some(v=>v<0||v>1)?null:[point]
}

function displayAngle(a=0){return Math.round(((a+180)%360+360)%360-180)}
function frontXY(k,[u,v],w,h){
 const r=(k.angle||0)*Math.PI/180,a=Math.cos(r),b=Math.sin(r)
 const x=(u-.5)*k.width*w/100,y=(v-.5)*k.height*h/100
 return [k.x*w/100+a*x-b*y,k.y*h/100+b*x+a*y]
}
function localVertex(k,x,y,w,h){
 const r=(k.angle||0)*Math.PI/180,a=Math.cos(r),b=Math.sin(r)
 x-=k.x*w/100;y-=k.y*h/100
 return [.5+100*(a*x+b*y)/(w*k.width),.5+100*(a*y-b*x)/(h*k.height)].map(v=>Math.max(-4,Math.min(5,v)))
}
function validatePathKeys(item){
 const keys=item.pathKeys
 if(keys===undefined)return
 if(!item.frontPath||!Array.isArray(keys)||keys.length>108001||keys.some((k,i)=>!k||!Number.isInteger(k.n)||k.n<0||k.n>108000||i&&k.n<=keys[i-1].n||!Array.isArray(k.path)||k.path.length!==item.frontPath.length||k.path.some(p=>!Array.isArray(p)||![2,6].includes(p.length)||p.some((x,i)=>!Number.isFinite(x)||x< -4||x>(i<2?5:4)))))throw Error('Invalid mask path keys')
}
function pathAt(item,n){
 const keys=item.pathKeys
 if(!keys?.length)return item.frontPath
 let i=0,j=keys.length
 while(i<j){const mid=(i+j)>>1;if(keys[mid].n<n)i=mid+1;else j=mid}
 if(!i||i===keys.length||keys[i].n===n)return keys[Math.min(i,keys.length-1)].path
 const a=keys[i-1],b=keys[i],t=(n-a.n)/(b.n-a.n)
 return a.path.map((pt,index)=>{
  const to=b.path[index]
  return Array.from({length:Math.max(pt.length,to.length)},(_,d)=>(pt[d]||0)*(1-t)+(to[d]||0)*t)
 })
}
function putFrontPath(item,n,path){
 item.pathKeys=[...(item.pathKeys||[]).filter(k=>k.n!==n),{n,path}].sort((a,b)=>a.n-b.n)
}
function pathTools(box,c,item,blocked){
 box.insertAdjacentHTML('beforeend','<div class="row"><label><input type="checkbox" id="frontVertices"> Edit vertices</label><span id="pathCount"></span></div><div class="row"><button id="pathPrev" aria-label="Previous keyframe" data-direction="back"></button><button id="pathAdd">Add path key</button><button id="pathDelete">Delete</button><button id="pathNext" aria-label="Next keyframe" data-direction="forward"></button></div>')
 const frame=()=>Math.round((time-c.start)*30)
 const ready=()=>!blocked()&&!followJob&&!playing&&time>=c.start&&time<c.end
 const toggle=$('#frontVertices')
 box.insertAdjacentHTML('beforeend','<div class="row" id="frontCurve"><select id="frontNode" aria-label="Active vertex"></select><button id="frontSmooth">Smooth</button><button id="frontCorner">Corner</button><label title="Mirror both handles. Hold Alt or Option to adjust one side."><input type="checkbox" checked id="frontLink"> Link</label></div>')
 const node=$('#frontNode')
 item.frontPath.forEach((_,i)=>node.add(new Option('Point '+(i+1),i)))
 node.onchange=()=>{toggle.checked=true;toggle.onchange()}
 for(const smooth of [true,false])$(smooth?'#frontSmooth':'#frontCorner').onclick=()=>{
  if(!ready())return
  const n=frame(),path=pathAt(item,n)
  mark()
  if(!item.pathKeys?.length&&n>0)putFrontPath(item,0,item.frontPath)
  putFrontPath(item,n,frontTangent(path,+node.value,smooth))
  node.onchange()
 }
 toggle.onchange=()=>{pinDraft.points=[];$('#frontPlace').checked=false;paint()}
 for(const dir of [1,-1]){
  const btn=$(dir>0?'#pathNext':'#pathPrev')
  btn.title=dir>0?'Next path key':'Previous path key'
  btn.onclick=()=>{
   const keys=item.pathKeys||[]
   const found=(dir>0?keys:keys.slice().reverse()).find(k=>(k.n-frame())*dir>0)
   if(found){stop();seek(c.start+found.n/30)}
  }
 }
 $('#pathAdd').onclick=()=>{if(ready()){mark();putFrontPath(item,frame(),pathAt(item,frame()));paint()}}
 $('#pathDelete').onclick=()=>{
  if(!ready()||!item.pathKeys?.some(p=>p.n===frame()))return
  mark();item.pathKeys=item.pathKeys.filter(p=>p.n!==frame());paint()
 }
 canvas.removeEventListener('pointerdown',vertexStart,true)
 canvas.addEventListener('pointerdown',vertexStart,true)
}
function vertexStart(e){
 const c=selected(),toggle=$('#frontVertices')
 if(!toggle?.checked||e.button!==0||!c||pinDraft?.c!==c||pinDraft.trace||mode!=='graphics'||graphicPage!==2)return
 e.preventDefault();e.stopImmediatePropagation()
 const t=time,item=activeFront(c),n=Math.round((t-c.start)*30)
 const ready=()=>toggle.isConnected&&toggle.checked&&c===selected()&&time===t&&!doc.locked.title&&!playing&&!recording&&!delivering&&!followJob&&t>=c.start&&t<c.end
 if(!ready())return
 const k=foregroundAt(c,t),path=pathAt(item,n),w=canvas.width,h=canvas.height
 const r=canvas.getBoundingClientRect(),s=Math.min(r.width/w,r.height/h)
 const point=ev=>[w/2+(ev.clientX-r.left-r.width/2)/s,h/2+(ev.clientY-r.top-r.height/2)/s]
 const [x,y]=point(e)
 let best=12/s,index=-1,dirty=false,handle=0
 path.forEach((p,i)=>{
  const [u,v]=frontXY(k,p,w,h),d=Math.hypot(u-x,v-y)
  if(d<best){index=i;best=d}
 })
 const node=$('#frontNode'),chosen=+node.value
 for(const side of [2,4]){
  const anchor=path[chosen]
  if(!anchor[side]&&!anchor[side+1])continue
  const [u,v]=frontXY(k,frontControl(anchor,side),w,h),d=Math.hypot(u-x,v-y)
  if(d<best){index=chosen;handle=side;best=d}
 }
 if(index<0)return
 node.value=index;paint()
 const move=ev=>{
  if(!ready()||ev.pointerId!==e.pointerId)return
  const [u,v]=point(ev)
  if(!dirty){
   if(Math.hypot(u-x,v-y)*s<1)return
   mark();dirty=true
   if(!item.pathKeys?.length&&n>0)putFrontPath(item,0,item.frontPath)
  }
  const updated=path.slice()
  const local=localVertex(k,u,v,w,h)
  updated[index]=frontMove(path[index],local,handle,$('#frontLink').checked&&!ev.altKey)
  putFrontPath(item,n,updated);paint()
 }
 canvas.setPointerCapture(e.pointerId)
 for(const event of ['pointermove','pointerup'])canvas.addEventListener(event,move)
 canvas.addEventListener('lostpointercapture',()=>{
  for(const event of ['pointermove','pointerup'])canvas.removeEventListener(event,move)
 },{once:true})
}

// Opposite pairs provide independent estimates of the similarity transform.
function trackPose(ref,prev,next,w,h,start,current,path){
 const estimates=[]
 function inside([x,y]){
  if(!path)return true
  let ok=false
  for(let i=0,j=path.length-1;i<path.length;j=i++){
   const [a,b]=path[i],[d,e]=path[j]
   if((b>y)!==(e>y)&&x<a+(d-a)*(y-b)/(e-b))ok=!ok
  }
  return ok
 }
 const normalized=(k,pair)=>pair.map(p=>{const [x,y]=frontXY(k,p,w,h);return [x/w,y/h]})
 const pose=pts=>followPose(...pts.map(([x,y])=>[x*w,y*h]))
 for(const [u,v] of [[.24,0],[0,.24],[.19,.19],[.19,-.19]]){
  const pair=[[.5-u,.5-v],[.5+u,.5+v]]
  if(!pair.every(inside))continue
  const origin=normalized(start,pair),before=normalized(current,pair)
  if(pose(before).d<14)continue
  const step=matchPins(prev,next,w,h,before)
  if(!step)continue
  const after=anchorPins(ref,next,w,h,origin,step,true)||step
  const a=pose(origin),b=pose(after),scale=b.d/a.d
  const relative=b.r-a.r+((start.angle||0)-(current.angle||0))*Math.PI/180
  const angle=(current.angle||0)+Math.atan2(Math.sin(relative),Math.cos(relative))*180/Math.PI
  const x=50*(after[0][0]+after[1][0]),y=50*(after[0][1]+after[1][1])
  estimates.push({x,y,angle,scale})
 }
 if(estimates.length<2)return null
 const median=f=>{const vs=estimates.map(p=>p[f]).sort((a,b)=>a-b);return (vs[vs.length>>1]+vs[(vs.length-1)>>1])/2}
 const x=median('x'),y=median('y'),angle=median('angle'),scale=median('scale')
 const width=start.width*scale,height=start.height*scale
 if(![x,y,width,height,angle].every(Number.isFinite)||Math.min(x,y)<0||Math.min(width,height)<1||Math.max(x,y,width,height)>100||Math.abs(angle)>36000)return null
 if(estimates.filter(p=>Math.abs(p.angle-angle)<4&&Math.abs(p.scale-scale)<.07&&Math.hypot((p.x-x)*w/100,(p.y-y)*h/100)<3).length<2)return null
 return {...current,x,y,width,height,angle}
}

// Keyed nodes use local x/y followed by incoming and outgoing tangent offsets.
// Two-number nodes from older projects are straight corners.
function frontControl(p,i){return [p[0]+(p[i]||0),p[1]+(p[i+1]||0)]}
function frontMove(p,local,side,linked){
 if(!side)return [...local,...p.slice(2)]
 const out=Array.from({length:6},(_,i)=>p[i]||0)
 for(let j=0;j<2;j++){
  const offset=Math.max(-4,Math.min(4,local[j]-p[j]))
  out[side+j]=offset
  if(linked)out[6-side+j]=-offset
 }
 return out
}
function frontTangent(path,i,smooth){
 const updated=path.slice(),p=path[i],a=path[(i+path.length-1)%path.length],b=path[(i+1)%path.length]
 const dx=(b[0]-a[0])/6,dy=(b[1]-a[1])/6
 updated[i]=smooth?[p[0],p[1],-dx,-dy,dx,dy]:p.slice(0,2)
 return updated
}
function frontSamples(path){
 if(!path||path.every(p=>p.length===2))return path
 const points=[]
 path.forEach((p,i)=>{
  const q=path[(i+1)%path.length],a=frontControl(p,4),b=frontControl(q,2)
  points.push(p.slice(0,2))
  if(!(p[4]||p[5]||q[2]||q[3]))return
  for(let j=1;j<12;j++){
   const t=j/12,s=1-t
   points.push([0,1].map(d=>s*s*s*p[d]+3*s*s*t*a[d]+3*s*t*t*b[d]+t*t*t*q[d]))
  }
 })
 return points
}

const screenLightFields=[
 ['pinShutter','Shutter',0,360,0,'°'],
 ['pinShade','Shading',-100,100,0,'%'],
 ['castOpacity','Shadow',0,100,0,'%'],
 ['castX','Offset X',-96,96,8,' px'],
 ['castY','Offset Y',-96,96,12,' px'],
 ['castBlur','Softness',0,64,10,' px']
]
function screenLightControls(box,c,blocked,edit){
 const panel=document.createElement('details')
 panel.className='pinLight'
 panel.open=!!(c.pinShutter||c.pinShade||c.castOpacity)
 panel.innerHTML='<summary>Motion &amp; lighting</summary>'
 box.append(panel)
 for(const [key,name,min,max,initial,unit] of screenLightFields){
  const label=document.createElement('label')
  label.innerHTML=name+'<input type="range" id="'+key+'" min="'+min+'" max="'+max+'"><output></output>'
  panel.append(label)
  const el=label.querySelector('input')
  const show=()=>{el.value=c[key]??initial;el.nextSibling.textContent=el.value+unit}
  show()
  let changing=false
  el.oninput=()=>{
   if(blocked()||followJob){show();return}
   if(!changing){stop();mark();changing=true}
   c[key]=+el.value;show();paint()
  }
  el.onchange=el.onblur=()=>changing=false
 }
 const reset=document.createElement('button')
 reset.textContent='Reset motion & lighting'
 reset.onclick=()=>edit(()=>{for(const [key] of screenLightFields)delete c[key]})
 panel.append(reset)
}
