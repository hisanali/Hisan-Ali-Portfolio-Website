'use strict'
const soundStyles=['Off','Air sweep','Low hit','Shimmer','Whip','Sub drop','Reverse swell','Glass bell','Camera shutter','Digital glitch','Wood tap','Radar ping','Jet pass']
const cinemaCuts=['Whip pan','Crash zoom','Barrel roll','Light sweep',...opticalCuts]
const cinemaTiming={
 Smooth:[1/3,0,2/3,1],Linear:[0,0,1,1],'Ease in':[.55,0,1,1],'Ease out':[0,0,.45,1],Snap:[.8,0,.2,1]
}
function checkCinema(c){
 if(c.cutTrack!==undefined&&!(/^[a-h]$/.test(c.cutTrack)&&typeof c.cutTrack==="string"))throw Error("Invalid audio track")
 if(c.cutFade!==undefined&&!["Off","Equal power","Linear"].includes(c.cutFade))throw Error("Invalid crossfade")
 if(c.cutSound!==undefined&&!soundStyles.includes(c.cutSound))throw Error("Invalid transition sound")
 if(c.cutDb!==undefined&&(!Number.isInteger(c.cutDb)||c.cutDb< -48||c.cutDb>0))throw Error("Invalid sound level")
 if(c.alignment!==undefined&&!["Start","Center","End"].includes(c.alignment))throw Error("Invalid transition alignment")
 if(c.cutCurve!==undefined&&(!Array.isArray(c.cutCurve)||c.cutCurve.length!==4||c.cutCurve.some(v=>!Number.isFinite(v)||v<0||v>1)))throw Error('Invalid transition curve')
 for(const [key,lo,hi] of [['cutAngle',-180,180],['cutBlur',0,100],['cutPower',0,100]]){
  if(c[key]!==undefined&&(!Number.isInteger(c[key])||c[key]<lo||c[key]>hi))throw Error('Invalid transition control')
 }
}
function cutProgress(x,curve){
 if(x<=0||x>=1)return Math.min(1,Math.max(0,x))
 if(!curve)return x*x*(3-2*x)
 const cubic=(t,a,b)=>t*(3*(1-t)*((1-t)*a+t*b)+t*t)
 let lo=0,hi=1
 for(let i=0;i<22;i++){
  const t=(lo+hi)/2
  if(cubic(t,curve[0],curve[2])<x)lo=t
  else hi=t
 }
 return cubic((lo+hi)/2,curve[1],curve[3])
}
// Accumulate opaque samples with normalized weights. Inverse-transform
// viewport corners to compute the minimum overscan for each camera pose.
let cinemaBuffer
function drawCinema(g,c,a,b,w,h,t){
 if(opticalCuts.includes(c.transition))return opticalTransition(g,c,a,b,w,h,t)
 if(t<=0||t>=1){g.drawImage(t<=0?a:b,0,0);return}
 cinemaBuffer??=document.createElement('canvas')
 if(cinemaBuffer.width!==w)cinemaBuffer.width=w
 if(cinemaBuffer.height!==h)cinemaBuffer.height=h
 const pad=cinemaBuffer.getContext('2d')
 const theta=(c.cutAngle??0)*Math.PI/180,dx=Math.cos(theta),dy=Math.sin(theta)
 const pulse=Math.sin(Math.PI*t)**2,power=(c.cutPower??70)/100
 const blur=(c.cutBlur??55)*.001*Math.min(w,h)*pulse
 const count=blur<.5?1:Math.min(21,3+2*Math.ceil(blur/8))
 const mix=c.transition==='Light sweep'?t:cutProgress((t-.31)/.38)
 const roll=c.transition==='Barrel roll'?pulse*power*.68:0
 const zoom=c.transition==='Crash zoom'?pulse*power*1.35:0
 const travel=c.transition==='Whip pan'?power*.34*Math.min(w,h):0
 pad.clearRect(0,0,w,h)
 pad.save();pad.globalCompositeOperation='lighter'
 for(let layer=0;layer<2;layer++){
  const alpha=layer?mix:1-mix
  if(!alpha)continue
  for(let i=0;i<count;i++){
   const u=count===1?0:2*i/(count-1)-1
   const center=travel*(layer?t-1:t),d=center+blur*u
   const x=dx*d,y=dy*d
   const rotation=roll*(layer?-1:1)
   const cs=Math.cos(rotation),sn=Math.sin(rotation)
   const sx=(Math.abs(cs)*w+Math.abs(sn)*h+2*Math.abs(cs*dx+sn*dy)*(Math.abs(center)+blur))/w
   const sy=(Math.abs(sn)*w+Math.abs(cs)*h+2*Math.abs(cs*dy-sn*dx)*(Math.abs(center)+blur))/h
   const scale=Math.max(sx,sy)+zoom+2/Math.min(w,h)
   pad.save();pad.globalAlpha=alpha/count
   pad.translate(w/2+x,h/2+y);pad.rotate(rotation);pad.scale(scale,scale)
   pad.drawImage(layer?b:a,-w/2,-h/2);pad.restore()
  }
 }
 pad.restore()
 g.save()
 g.drawImage(cinemaBuffer,0,0)
 if(c.transition==='Light sweep'){
  const span=(Math.abs(dx)*w+Math.abs(dy)*h)/2
  const center=span*(t*2-1)*1.6,r=span*.62
  const grad=g.createLinearGradient(w/2+dx*(center-r),h/2+dy*(center-r),w/2+dx*(center+r),h/2+dy*(center+r))
  grad.addColorStop(0,'#ef411000');grad.addColorStop(.35,'#ff723780')
  grad.addColorStop(.51,'#fff6cc');grad.addColorStop(.62,'#ffbc6990');grad.addColorStop(1,'#ff623000')
  g.globalCompositeOperation='screen';g.globalAlpha*=power*pulse;g.fillStyle=grad;g.fillRect(0,0,w,h)
 }
 g.restore()
}
function cinemaControls(root,c,prev){
 const host=root.querySelector('[data-look="transition"]').closest('.finish')
 const box=document.createElement('div')
 box.className='cinemaControls'
 box.innerHTML='<label><span>Timing</span><select id="cutTiming" aria-label="Transition timing">'+Object.keys(cinemaTiming).map(k=>'<option>'+k+'</option>').join('')+'<option disabled>Custom</option></select></label><canvas id="cutGraph" width="560" height="200" aria-label="Transition timing. Drag the two handles."></canvas><div id="cameraCut"></div><button id="cutDefault" class="mini">Reset timing and motion</button>'
 host.querySelector('[data-look="frames"]').parentElement.after(box)
 const graph=box.querySelector('canvas'),g=graph.getContext('2d'),timing=box.querySelector('select'),camera=box.querySelector('#cameraCut')
 const blocked=()=>!prev||!c.transition||delivering||recording||doc.locked[lane]||selected()!==c
 const refresh=()=>{
  box.hidden=!prev||!c.transition
  camera.hidden=!cinemaCuts.includes(c.transition)
  const values=c.cutCurve||cinemaTiming.Smooth
  timing.value=Object.keys(cinemaTiming).find(k=>cinemaTiming[k].every((v,i)=>v===values[i]))||'Custom'
  for(const el of box.querySelectorAll('button,input,select'))el.disabled=!!blocked()
  g.fillStyle='#151516';g.fillRect(0,0,560,200);g.lineWidth=2;g.strokeStyle='#303236'
  for(let i=0;i<=4;i++){g.beginPath();g.moveTo(20+i*130,20);g.lineTo(20+i*130,180);g.moveTo(20,20+40*i);g.lineTo(540,20+40*i);g.stroke()}
  const [x,y,u,v]=values.map((a,i)=>i%2?180-160*a:20+520*a)
  g.strokeStyle='#848a94';g.beginPath();g.moveTo(20,180);g.lineTo(x,y);g.moveTo(540,20);g.lineTo(u,v);g.stroke()
  g.strokeStyle='#4aabff';g.lineWidth=4;g.beginPath();g.moveTo(20,180);g.bezierCurveTo(x,y,u,v,540,20);g.stroke()
  for(const [a,b] of [[x,y],[u,v]]){g.beginPath();g.arc(a,b,9,0,Math.PI*2);g.fillStyle='#ebf4ff';g.fill()}
  for(const input of camera.querySelectorAll('input')){
   input.value=c[input.id]??input.defaultValue
   input.nextSibling.textContent=input.value+(input.id==='cutAngle'?'°':'%')
  }
 }
 const preview=()=>{
  refresh()
  if(time<c.start||time>=Math.min(c.end,c.start+(c.frames??15)/30))seek(c.start+Math.min((c.frames??15)/60,(c.end-c.start)/2))
  else paint()
 }
 const begin=()=>{stop();mark()}
 timing.onchange=()=>{
  if(blocked())return
  begin();c.cutCurve=cinemaTiming[timing.value].slice();preview()
 }
 graph.onpointerdown=e=>{
  if(blocked()||e.button!==0)return
  const r=graph.getBoundingClientRect()
  const pos=ev=>[clamp(((ev.clientX-r.left)*560/r.width-20)/520,0,1),clamp((180-(ev.clientY-r.top)*200/r.height)/160,0,1)]
  const start=c.cutCurve||cinemaTiming.Smooth,[x,y]=pos(e)
  const dist=i=>Math.hypot((x-start[i])*r.width,(y-start[i+1])*r.height)
  const i=dist(0)<dist(2)?0:2
  let moving=false
  graph.setPointerCapture(e.pointerId)
  graph.onpointermove=ev=>{
   if(ev.pointerId!==e.pointerId||blocked())return
   if(!moving){begin();moving=true;c.cutCurve=start.slice()}
   ;[c.cutCurve[i],c.cutCurve[i+1]]=pos(ev)
   preview()
  }
  graph.onlostpointercapture=()=>graph.onpointermove=null
 }
 for(const [key,label,min,max,value] of [['cutPower','Strength',0,100,70],['cutAngle','Direction',-180,180,0],['cutBlur','Motion blur',0,100,55]]){
  const row=document.createElement('label')
  row.innerHTML='<span>'+label+'</span><input type="range" id="'+key+'" min="'+min+'" max="'+max+'" value="'+value+'"><output></output>'
  camera.append(row)
  const input=row.querySelector('input')
  let moving=false
  input.oninput=()=>{
   if(blocked())return
   if(!moving){begin();moving=true}
   c[key]=+input.value;preview()
  }
  input.onblur=input.onchange=()=>moving=false
 }
 box.querySelector('button').onclick=()=>{
  if(blocked())return
  begin();for(const key of ['cutCurve','cutPower','cutBlur','cutAngle'])delete c[key];preview()
 }
 refresh()
 return refresh
}
