'use strict'
const flowRates=[23.976,24,25,29.97,30,48,50,59.94,60,90,100,120,240]
const flowModes=['Sample','Frame blend','Optical flow']
const speedProfiles={
 'Quarter speed':[[0,25]],'Half speed':[[0,50]],
 'Speed dip':[[0,100],[.2,100],[.45,25],[.6,25],[.85,100],[1,100]],
 'Fast exit':[[0,50],[.65,50],[1,250]],
 'Slow landing':[[0,200],[.45,100],[.8,25],[1,25]],'Reset speed':[[0,100]]
}
function speedPanel(root,c){
 const p=document.createElement('details')
 p.className='group animator';p.open=!!c.interpolation||!!c.sourceFps||!!retimed(c)
 const options=list=>list.map(v=>'<option>'+v+'</option>').join('')
 p.innerHTML='<summary>Time interpolation</summary><label>Speed ramp<select id="rampPreset"><option value="">Choose preset…</option>'+options(Object.keys(speedProfiles))+'</select></label><label>Source fps<select id="flowRate">'+options(flowRates)+'</select></label><label>Method<select id="flowMode">'+options(flowModes)+'</select></label><p>Match source fps. Check paused frames here or export MP4. Playback uses sampling. Speed keeps clip length and original audio timing.</p>'
 root.prepend(p)
 const [profile,rate,method]=p.querySelectorAll('select')
 rate.value=c.sourceFps||30;method.value=c.interpolation||'Sample'
 for(const el of [profile,rate,method]){
  el.disabled=!!doc.locked[lane]
  el.onchange=()=>{
   if(doc.locked[lane]||delivering||recording||selected()!==c||!el.value)return
   const end=Math.max(0,Math.ceil((c.end-c.start)*30-1e-6)-1)
   let keys
   if(el===profile){
    const points=new Map(speedProfiles[el.value].map(([f,v])=>[Math.round(f*end),v]))
    const ramp={anim:[...points].map(([n,speed])=>({...neutral,n,speed}))}
    const frames=new Set((c.anim||[]).map(k=>k.n))
    if(points.size>1||!frames.size)for(const n of points.keys())frames.add(n)
    if(frames.size>5000){profile.value='';return}
    keys=[...frames].sort((a,b)=>a-b).map(n=>({...motionAt(c,n),n,speed:motionAt(ramp,n).speed}))
   }
   stop();mark()
   if(keys)c.anim=keys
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
