'use strict'
// Measure translation on independent textured tiles, rejecting local subject motion.
function frameDrift(a,b,w,h){
 const votes=[],r=Math.min(13,Math.floor(Math.min(w,h)/6))
 for(let row=0;row<5;row++)for(let col=0;col<6;col++){
  const x=Math.round(20+(w-41)*col/5),y=Math.round(20+(h-41)*row/4)
  const offsets=[],ref=[]
  let sum=0,sq=0
  for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2){
   const p=(y+j)*w+x+i,v=a[p]
   offsets.push(p);ref.push(v);sum+=v;sq+=v*v
  }
  const n=ref.length,energy=sq-sum*sum/n
  if(energy<36*n)continue
  for(let i=0;i<n;i++)ref[i]-=sum/n
  const score=(u,v)=>{
   const d=v*w+u
   let dot=0,s=0,q=0
   for(let i=0;i<n;i++){
    const value=b[offsets[i]+d]
    s+=value;q+=value*value;dot+=ref[i]*value
   }
   return dot/Math.sqrt(energy*Math.max(1,q-s*s/n))
  }
  let best=.76,dx=0,dy=0
  for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){
   const m=score(u,v)-.00012*(u*u+v*v)
   if(m>best){best=m;dx=u;dy=v}
  }
  if(best<=.76)continue
  const peak=score(dx,dy)
  const sub=(l,h)=>clamp((l-h)/(2*(l+h-2*peak)||1),-.5,.5)
  votes.push([dx+sub(score(dx-1,dy),score(dx+1,dy)),dy+sub(score(dx,dy-1),score(dx,dy+1))])
 }
 let group=[]
 for(const [x,y] of votes){
  const near=votes.filter(([u,v])=>(u-x)**2+(v-y)**2<2.25)
  if(near.length>group.length)group=near
 }
 if(group.length<Math.max(4,votes.length*.45))return null
 const mean=k=>group.reduce((s,p)=>s+p[k],0)/group.length
 return [mean(0)/w,mean(1)/h]
}

const stabCache=new WeakMap()
function stabilizationPlan(s){
 const memo=stabCache.get(s)
 if(memo&&memo.strength===s.strength&&memo.radius===s.radius&&memo.locked===s.locked)return memo
 const path=s.path,delta=[]
 let zoom=1
 for(let i=0;i<path.length;i++){
  const [,x,y,segment]=path[i]
  let u=0,v=0,total=0
  if(!s.locked){
   for(let j=Math.max(0,i-s.radius);j<=Math.min(path.length-1,i+s.radius);j++){
    if(path[j][3]!==segment)continue
    const weight=Math.exp(-2*((i-j)/s.radius)**2)
    u+=path[j][1]*weight;v+=path[j][2]*weight;total+=weight
   }
  }
  const dx=(x-u/(total||1))*s.strength/100,dy=(y-v/(total||1))*s.strength/100
  const need=1/Math.max(.01,1-2*Math.max(Math.abs(dx),Math.abs(dy)))
  zoom=Math.max(zoom,need)
  delta.push([dx,dy])
 }
 const plan={delta,zoom:Math.min(1.25,zoom),limited:zoom>1.25,strength:s.strength,radius:s.radius,locked:s.locked}
 stabCache.set(s,plan);return plan
}
function stabilizedDraw(g,pic,c,clock,x,y,w,h){
 const s=c.stabilizer
 if(!s?.enabled||s.file!==c.file||!s.strength)return g.drawImage(pic,x,y,w,h)
 const t=sourceAt(c,clock-c.start),path=s.path
 const {zoom,delta}=stabilizationPlan(s)
 let lo=0,hi=path.length-1
 while(lo+1<hi){
  const mid=(lo+hi)>>1
  if(path[mid][0]<=t)lo=mid;else hi=mid
 }
 const f=clamp((t-path[lo][0])/(path[hi][0]-path[lo][0]),0,1)
 const mix=path[lo][3]===path[hi][3]?f:Math.round(f)
 const size=1/zoom,pad=(1-size)/2
 const coord=k=>clamp(pad+delta[lo][k]*(1-mix)+delta[hi][k]*mix,0,2*pad)
 const sw=pic.videoWidth||pic.naturalWidth||pic.width,sh=pic.videoHeight||pic.naturalHeight||pic.height
 g.drawImage(pic,coord(0)*sw,coord(1)*sh,size*sw,size*sh,x,y,w,h)
}
function validateStabilizer(c){
 const s=c.stabilizer
 if(s===undefined)return
 if(!s||typeof s.file!=='string'||typeof s.enabled!=='boolean'||typeof s.locked!=='boolean'||!Number.isInteger(s.radius)||s.radius<2||s.radius>45||!Number.isInteger(s.strength)||s.strength<0||s.strength>100||
 !Array.isArray(s.path)||s.path.length<2||s.path.length>18000||!s.path.every((p,i)=>Array.isArray(p)&&p.length===4&&p.every(Number.isFinite)&&p[0]>=0&&(!i||p[0]>s.path[i-1][0])&&Number.isInteger(p[3])&&Math.max(Math.abs(p[1]),Math.abs(p[2]))<5000))throw Error('Invalid stabilization path')
}
let stabilizing=null
async function analyzeShake(c,panel){
 if(stabilizing){stabilizing.cancel=true;return}
 stop()
 const task=stabilizing={cancel:false},v=document.createElement('video')
 const button=panel.querySelector('#analyzeShake'),status=panel.querySelector('output')
 const state=JSON.stringify(c),count=Math.ceil((c.end-c.start)*30-1e-6)
 const stale=()=>task.cancel||!panel.isConnected||playing||recording||delivering||selected()!==c||doc.locked[lane]||state!==JSON.stringify(c)
 async function waitFor(test){
  const until=performance.now()+10000
  while(!test()){
   if(stale())throw Error('Analysis cancelled')
   if(performance.now()>until||v.error)throw Error('Could not decode video')
   await new Promise(ok=>setTimeout(ok,4))
  }
 }
 try{
  if(count<3||count>18000)throw Error('Use a clip from 3 frames to 10 minutes.')
  button.textContent='Cancel';status.textContent='Reading…'
  v.muted=true;v.src=assets.get(c.file).src
  await waitFor(()=>v.readyState>=1)
  const buffer=document.createElement('canvas'),ratio=v.videoWidth/v.videoHeight
  const w=buffer.width=Math.max(64,Math.round(320*Math.min(1,ratio))),h=buffer.height=Math.max(64,Math.round(320/Math.max(1,ratio)))
  const g=buffer.getContext('2d',{willReadFrequently:true})
  let prev=null,x=0,y=0,scene=0,hits=0
  const path=[]
  for(let n=0;n<count;n++){
   if(stale())throw Error('Analysis cancelled')
   const t=sourceAt(c,n/30),target=retimed(c)?clamp(t,0,Math.max(0,v.duration-1/30)):t%v.duration
   v.currentTime=Math.min(target+.0001,Math.max(0,v.duration-.0001))
   await waitFor(()=>!v.seeking&&v.readyState>=2)
   g.drawImage(v,0,0,w,h)
   const rgba=g.getImageData(0,0,w,h).data,gray=new Uint8Array(w*h)
   for(let i=0;i<gray.length;i++)gray[i]=(rgba[4*i]+2*rgba[4*i+1]+rgba[4*i+2])/4
   if(prev){
    const move=frameDrift(prev,gray,w,h)
    if(move){x+=move[0];y+=move[1];hits++}
    else{scene++;x=y=0}
   }
   path.push([t,x,y,scene]);prev=gray
   status.textContent=Math.round(100*(n+1)/count)+'%'
  }
  if(stale())throw Error('Analysis cancelled')
  if(hits<Math.max(2,count*.25))throw Error('Too few stable details. Try a shorter shot.')
  const next={strength:100,radius:12,locked:false,...c.stabilizer,file:c.file,path,enabled:true}
  validateStabilizer({stabilizer:next})
  mark();c.stabilizer=next;draw()
 }catch(e){toast(e.message)}
 finally{stabilizing=null;button.textContent=c.stabilizer?'Reanalyze':'Analyze';status.textContent=''}
}
function stabilizePanel(root,c){
 const panel=document.createElement('div'),s=c.stabilizer
 panel.className='group stabilize'
 const disabled=()=>doc.locked[lane]||delivering||recording||c!==selected()||!panel.isConnected
 panel.innerHTML='<div class="row"><b>Stabilization</b><i class="grow"></i><output></output><button id="analyzeShake">'+(s?'Reanalyze':'Analyze')+'</button></div>'
 root.prepend(panel)
 const q=sel=>panel.querySelector(sel)
 q('#analyzeShake').onclick=()=>{if(!disabled())return analyzeShake(c,panel)}
 if(!s){panel.insertAdjacentHTML('beforeend','<p>Reduce camera shake while preserving pans.</p>');return}
 panel.insertAdjacentHTML('beforeend','<div class="row"><select aria-label="Camera motion" id="steadyMode"><option>Smooth</option><option>Locked</option></select><i class="grow"></i><button id="shakeToggle"></button><button id="shakeRemove">Remove</button></div><label>Strength<input type="range" min="0" max="100" id="shakeStrength"><output></output></label><label>Smoothing<input type="range" min="2" max="45" id="shakeRadius"><output></output></label><p></p>')
 const update=()=>{
  const plan=stabilizationPlan(s)
  q('#steadyMode').selectedIndex=+s.locked
  q('#shakeToggle').textContent=s.enabled?'Bypass':'Enable'
  q('#shakeRadius').disabled=s.locked||!!doc.locked[lane]
  q('p').textContent=(s.enabled?'Auto zoom '+(plan.zoom*100).toFixed(1)+'%':'Bypassed')+' · '+s.path.length+' frames'+(plan.limited?' · Crop capped':'')
 }
 for(const [id,k,suffix] of [['#shakeStrength','strength','%'],['#shakeRadius','radius',' fr']]){
  const el=q(id);let first=true
  el.value=s[k];el.nextSibling.textContent=s[k]+suffix
  el.oninput=()=>{
   if(disabled())return
   if(first)mark();first=false
   s[k]=+el.value;el.nextSibling.textContent=s[k]+suffix;update();paint()
  }
  el.onchange=el.onblur=()=>first=true
 }
 q('#steadyMode').onchange=e=>{if(!disabled()){mark();s.locked=!!e.target.selectedIndex;update();paint()}}
 q('#shakeToggle').onclick=()=>{if(!disabled()){mark();s.enabled=!s.enabled;update();paint()}}
 q('#shakeRemove').onclick=()=>{if(!disabled()){mark();delete c.stabilizer;draw()}}
 update()
}
