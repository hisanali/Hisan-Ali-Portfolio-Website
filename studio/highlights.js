'use strict'
// Work on 64 × 36 samples. Retain one coarse colour signature per frame.
function reelFrame(pixels){
 const gray=new Float32Array(64*36),signature=new Float32Array(8*6*3)
 let edge=0,clipped=0
 for(let i=0;i<gray.length;i++){
  const x=i%64,y=i>>6,k=4*i,b=3*((y/6|0)*8+(x>>3))
  const l=gray[i]=.299*pixels[k]+.587*pixels[k+1]+.114*pixels[k+2]
  if(l<12||l>244)clipped++
  if(x)edge+=Math.abs(l-gray[i-1])
  if(y)edge+=Math.abs(l-gray[i-64])
  for(let j=0;j<3;j++)signature[b+j]+=pixels[k+j]/48
 }
 return {gray,signature,detail:edge/(gray.length*2),exposure:1-clipped/gray.length}
}
function reelDistance(a,b){
 let sum=0
 for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i])
 return sum/a.length
}
function rateTake(frames){
 const [a,b,c]=frames
 const first=reelDistance(a.gray,b.gray),last=reelDistance(b.gray,c.gray)
 const motion=(first+last)/2
 const quality=frames.reduce((s,f)=>s+f.exposure*(.35+.65*Math.min(1,f.detail/13)),0)/3
 const movement=Math.min(1,motion/14)*Math.min(1,40/(motion||1))
 const score=quality*(.65+.35*movement)/(1+Math.abs(first-last)/80)
 return {score,motion,prints:frames.map(f=>f.signature)}
}
function rankShots(shots){
 const unique=[]
 for(const s of shots.slice().sort((a,b)=>b.score-a.score)){
  const match=unique.find(x=>s.prints.every((f,i)=>reelDistance(f,x.prints[i])<7))
  s.duplicate=match?.name
  s.keep=!match
  if(!match)unique.push(s)
 }
 return shots
}
function reelDestination(d){
 const top=pictureIDs.findLastIndex(t=>d[t]?.length)
 return pictureIDs.find((t,i)=>i>top&&!d.locked[t]&&!d.off[t]&&!pictureIDs.some(k=>d[k]?.some(c=>c.trackMatte?.track===t)))
}
const reelOrigins=new WeakMap()
// Reserve a clear, low-motion ending before arranging the middle by energy.
function storyPicks(picks,limit){
 const energy=s=>Math.min(1,s.motion/32)
 const hook=s=>s.score+.3*energy(s)
 const finish=s=>s.score-.55*energy(s)
 const pool=picks.slice().sort((a,b)=>hook(b)-hook(a))
 if(limit<2||pool.length<2)return pool.slice(0,limit)
 const first=pool.shift()
 pool.sort((a,b)=>finish(b)-finish(a))
 const last=pool.shift()
 const middle=pool.sort((a,b)=>b.score-a.score).slice(0,limit-2)
 middle.sort((a,b)=>energy(a)-energy(b)||a.motion-b.motion)
 return [first,...middle,last]
}
function shapeStory(clips){
 if(clips.length<2)return
 const end=clips.at(-1),prev=clips.at(-2)
 if(!end.anim)return
 const frames=Math.floor(Math.min(.5,(prev.end-prev.start)*.45,(end.end-end.start)*.45)*seqFPS())
 for(const key of ['transition','frames','alignment','cutPower','cutBlur','cutAngle'])delete end[key]
 if(frames>=4)Object.assign(end,{transition:'Cross dissolve',alignment:'Center',frames})
 const zoom=Math.max(...end.anim.map(k=>k.zoom))-100
 end.anim.forEach((key,i)=>Object.assign(key,{speed:100,x:0,y:0,zoom:100+zoom*(1-i/(end.anim.length-1))}))
}
function reelSequence(shots,points,stride,seconds,order){
 let picks=shots.filter(s=>s.keep)
 if(order==='story'){
  const maximum=points?Math.max(0,Math.floor((points.length-1)/stride)):picks.length
  picks=storyPicks(picks,maximum)
 }
 if(order==='score')picks.sort((a,b)=>b.score-a.score)
 const clips=[]
 for(const s of picks){
  const i=clips.length,start=points?points[i*stride]:i*seconds,end=points?points[(i+1)*stride]:(i+1)*seconds
  if(end===undefined||end>86400)break
  if(s.length-(s.from||0)<end-start-1e-6)continue
  const fps=typeof seqFPS==='function'?seqFPS():30
  const offset=Math.min(s.offset,Math.floor((s.length-end+start+1e-6)*fps)/fps)
  const clip=shot(s.name,start,end,Math.max(s.from||0,offset))
  reelOrigins.set(clip,s)
  clips.push(clip)
 }
 return clips
}
function reelWait(v,event,signal){
 return new Promise((resolve,reject)=>{
  const finish=err=>{
   clearTimeout(timer)
   v.removeEventListener(event,ready);v.removeEventListener('error',fail)
   signal.removeEventListener('abort',fail)
   if(err)reject(Error('Media unavailable'));else resolve()
  }
  const ready=()=>finish(),fail=()=>finish(true),timer=setTimeout(fail,8000)
  v.addEventListener(event,ready);v.addEventListener('error',fail)
  signal.addEventListener('abort',fail)
  if(signal.aborted)fail()
 })
}
async function scanShot(name,asset,seconds,signal){
 const v=document.createElement('video'),canvas=document.createElement('canvas')
 v.muted=true;v.preload='auto';v.playsInline=true
 canvas.width=64;canvas.height=36
 const g=canvas.getContext('2d',{willReadFrequently:true})
 try{
  if(!asset.src)throw Error('Offline')
  const ready=reelWait(v,'loadeddata',signal)
  v.src=asset.src;await ready
  const length=v.duration
  if(!Number.isFinite(length)||length<seconds-1e-6)throw Error('Too short')
  const count=Math.min(9,1+Math.ceil(Math.max(0,length-seconds)/seconds))
  let best
  for(let i=0;i<count;i++){
   const offset=Math.floor((length-seconds)*30*i/Math.max(1,count-1))/30
   const samples=[]
   let thumb
   for(const part of [.12,.5,.88]){
    const done=reelWait(v,'seeked',signal)
    v.currentTime=offset+part*seconds;await done
    g.drawImage(v,0,0,64,36)
    samples.push(reelFrame(g.getImageData(0,0,64,36).data))
    if(part===.5){
     const pic=document.createElement('canvas')
     pic.width=224;pic.height=126;pic.getContext('2d').drawImage(v,0,0,224,126)
     thumb=pic.toDataURL('image/jpeg',.82)
    }
   }
   const result=rateTake(samples)
   if(!best||result.score>best.score)best={...result,name,offset,length,thumb}
  }
  return best
 }finally{v.removeAttribute('src');v.load()}
}
// Look for a sustained change, discounting motion within a shot and one-frame flashes.
function sceneEdges(frames,threshold=26){
 const dist=(a,b)=>reelDistance(a.signature,b.signature)
 const cuts=[]
 for(let i=1;i<frames.length;i++){
  const a=frames[i-1],b=frames[i],before=frames[i-2]||a,after=frames[i+1]||b
  const jump=dist(a,b),motion=Math.min(dist(before,a),dist(b,after))
  if(jump<Math.max(threshold,motion*2.4+6))continue
  if(Math.min(dist(before,b),dist(a,after),dist(before,after))<jump*.55)continue
  cuts.push(i)
 }
 return cuts
}
async function scanScenes(name,asset,seconds,signal,report){
 if(!asset.src)throw Error('Offline')
 const v=document.createElement('video'),canvas=document.createElement('canvas')
 v.muted=true;v.playsInline=true;v.preload='auto'
 canvas.width=64;canvas.height=36
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 const fps=seqFPS()
 async function sample(t){
  if(signal.aborted)throw Error('Cancelled')
  if(Math.abs(v.currentTime-t)>.000001){
   const wait=reelWait(v,'seeked',signal)
   v.currentTime=t;await wait
  }
  ctx.drawImage(v,0,0,64,36)
  return {...reelFrame(ctx.getImageData(0,0,64,36).data),t}
 }
 try{
  const ready=reelWait(v,'loadeddata',signal)
  v.src=asset.src;await ready
  const length=v.duration
  if(!Number.isFinite(length)||length<seconds-1e-6)return []
  const count=Math.min(1800,Math.max(3,Math.ceil(length*5))),frames=[]
  for(let i=0;i<count;i++){
   if(i%10===0)report(Math.floor(100*i/count))
   frames.push(await sample(i*length/count))
  }
  const boundaries=[0]
  for(const i of sceneEdges(frames)){
   const a=frames[i-1],b=frames[i]
   let low=a.t,high=b.t
   while(high-low>0.4/fps){
    const mid=await sample((low+high)/2)
    if(reelDistance(a.signature,mid.signature)<reelDistance(b.signature,mid.signature))low=mid.t
    else high=mid.t
   }
   const cut=Math.round(high*fps)/fps
   if(cut>boundaries.at(-1)&&cut<length)boundaries.push(cut)
  }
  boundaries.push(length)
  const picks=[]
  for(let i=1;i<boundaries.length;i++){
   const from=boundaries[i-1],to=boundaries[i]
   if(to-from<seconds-1e-6)continue
   let best
   const n=Math.min(12,1+Math.ceil(Math.max(0,to-from-seconds)*2/seconds))
   for(let k=0;k<n;k++){
    const offset=from+Math.floor((to-from-seconds+1e-6)*fps*k/Math.max(1,n-1))/fps
    const samples=[]
    for(const part of [.12,.5,.88]){
     const t=offset+seconds*part,f=frames[Math.min(count-1,Math.round(t*count/length))]
     samples.push(f.t>=from&&f.t<to&&Math.abs(f.t-t)<seconds*.16?f:await sample(t))
    }
    const take=rateTake(samples)
    if(!best||take.score>best.score)best={...take,name,offset,length:to,from,scene:i}
   }
   await sample(best.offset+seconds/2)
   const pic=document.createElement('canvas')
   pic.width=224;pic.height=126;pic.getContext('2d').drawImage(v,0,0,224,126)
   best.thumb=pic.toDataURL('image/jpeg',.8)
   picks.push(best)
  }
  return picks
 }finally{v.removeAttribute('src');v.load()}
}
function smartReel(){
 if(recording||delivering||drag)return
 stop()
 const filter=$('#find').value.toLowerCase()
 const videos=[...assets].filter(([name,a])=>a.v&&name.toLowerCase().includes(filter))
 const local=videos.filter(([,a])=>a.local)
 const music=soundRows().flatMap(t=>doc[t].filter(c=>c.beats&&!doc.off[t]))
 popup('Smart reel','<div id="smartReel"><div class="reelTools"><label>Source<select id="reelPool"></select></label><label>Timing<select id="reelTiming"></select></label><label>Order<select id="reelOrder"><option value="score">Strongest first</option><option value="bin">Project order</option><option value="story">Story arc</option></select></label><button id="scanReel">Find highlights</button></div><div class="reelTools"><label>Style<select id="reelStyle"><option>Straight cuts</option><option>Cinematic</option><option>Kinetic</option><option>Drift</option></select></label><label>Intensity<select id="reelAmount"><option value="60">Subtle</option><option selected value="100">Balanced</option><option value="135">Strong</option></select></label><label>People<select id="reelPeople"><option>Off</option><option>Reframe</option><option>Cutout</option></select></label><label>Transition audio<select id="reelCues"><option>Off</option><option>Subtle</option><option>Punchy</option></select></label></div><label><input type="checkbox" id="sceneScan"> Detect scenes · one highlight per scene</label><div id="reelStatus" role="status"></div><progress hidden></progress><div id="reelList"></div><div class="row"><span id="reelCount"></span><i class="grow"></i><button id="buildReel">Create reel</button></div></div>')
 const root=$('#smartReel'),pool=$('#reelPool'),timing=$('#reelTiming'),order=$('#reelOrder'),scan=$('#scanReel'),list=$('#reelList'),build=$('#buildReel'),status=$('#reelStatus'),progress=root.querySelector('progress')
 if(local.length)pool.add(new Option('Imported · '+local.length,'local'))
 pool.add(new Option('All visible · '+videos.length,'all'))
 for(const [i,c] of music.entries())for(const n of [2,1,4])timing.add(new Option(c.file+' · '+n+(n===1?' beat':' beats'),i+'-'+n))
 for(const [i,c] of music.entries())timing.add(new Option(c.file+' · 3 + 1 beats',i+'-0'))
 for(const n of [1.5,1,2,3])timing.add(new Option(n+(n===1?' second per shot':' seconds per shot'),String(n)))
 const scenes=$('#sceneScan')
 let results=[],controller=null,skipped=0
 const choices=()=>pool.value==='local'?local:videos
 function settings(){
  if(!timing.value.includes('-'))return {seconds:Number(timing.value)}
  const [i,stride]=timing.value.split('-').map(Number)
  if(!stride)return {points:reelAccentPoints(beatPoints(music[i],true)),stride:1,seconds:180/music[i].beats.bpm}
  return {points:beatPoints(music[i],true),stride,seconds:stride*60/music[i].beats.bpm}
 }
 const style=$('#reelStyle'),amount=$('#reelAmount')
 const people=$('#reelPeople'),cues=$('#reelCues')
 style.onchange=amount.onchange=cues.onchange=count
 function plan(){
  const {points,stride,seconds}=settings()
  const result=styleReel(reelSequence(results,points,stride,seconds,order.value),results,style.value,+amount.value)
  if(order.value==='story')shapeStory(result)
  if(cues.selectedIndex)for(const c of result)if(c.transition){
   if(order.value==='story'&&c===result.at(-1))continue
   c.cutSound=c.transition==='Crash zoom'?'Low hit':c.transition==='Whip pan'?'Air sweep':'Shimmer'
   c.cutDb=cues.selectedIndex===1?-18:-10
  }
  return result
 }
 function count(){
  const clips=plan(),dest=reelDestination(doc)
  cues.disabled=amount.disabled=style.selectedIndex===0
  const selected=new Map(clips.map(c=>[reelOrigins.get(c),c]))
  const story=order.value==='story'
  const rows=Array.from(list.children)
  const positions=new Map(clips.map((c,i)=>[c,i]))
  if(story){
   const index=row=>positions.get(selected.get(row.take))??Infinity
   rows.sort((a,b)=>index(a)-index(b))
   for(const row of rows)list.append(row)
  }
  for(const row of rows){
   const c=selected.get(row.take)
   const i=positions.get(c)
   const role=!story||!c?'':i===0?'Hook':i===clips.length-1?'Ending':i===clips.length-2?'Peak':'Build'
   row.querySelector('strong').textContent=(role?String(i+1)+' · '+role+' · ':'')+row.take.name
   row.querySelector('em').textContent=c?.anim?' · '+[c.transition,c.cutSound,c.anim[0].speed!==100?'Speed ramp':'',c.anim[0].x?'Pan':c.anim[0].y?'Tilt':c.anim[0].zoom===100?'Push in':'Pull out'].filter(Boolean).join(' · '):''
  }
  build.disabled=!!controller||!dest||clips.length<2
  build.textContent=dest?'Create reel on '+trackName(dest):'No free video track'
  $('#reelCount').textContent=clips.length+' shots · '+(clips.length?(clips.at(-1).end-clips[0].start).toFixed(2):0)+' s'
 }
 function render(){
  list.replaceChildren()
  const sorted=results.slice()
  if(order.value==='score')sorted.sort((a,b)=>b.score-a.score)
  for(const s of sorted){
   const row=document.createElement('label')
   row.take=s
   row.innerHTML='<input type="checkbox"><img alt=""><span><strong></strong><small></small></span><span class="reelMotion"></span>'
   const check=row.firstChild
   check.checked=s.keep;check.onchange=()=>{s.keep=check.checked;count()}
   row.querySelector('img').src=s.thumb
   row.querySelector('strong').textContent=s.name
   row.querySelector('small').textContent=(s.scene?'Scene '+s.scene+' · ':'')+'In '+tc(s.offset)+(s.duplicate?' · Similar to '+s.duplicate:'')
   row.querySelector('small').append(document.createElement('em'))
   row.lastChild.textContent=s.motion<3?'Still':s.motion<12?'Gentle':s.motion<35?'Active':'Fast'
   list.append(row)
  }
  status.textContent=order.value==='story'?'Action first, rising motion, then a calmer ending. Review the order before creating the reel.':results.length?results.filter(s=>s.duplicate).length+' similar · '+skipped+' short or unreadable · Check shots to include.':'No usable shots. Try a shorter duration.'
  count()
 }
 function reset(){
  results=[];list.replaceChildren();scan.disabled=!choices().length
  status.textContent=scenes.checked?'Detect hard cuts locally. Short scenes are skipped.':'One take per video. Original tracks stay in place.'
  count()
 }
 scenes.onchange=()=>{if(scenes.checked){style.value='Cinematic';if(order.value!=='story')order.value='bin'}reset()}
 pool.onchange=timing.onchange=reset;order.onchange=()=>{if(order.value==='story'&&!style.selectedIndex)style.value='Cinematic';render()}
 dialog.addEventListener('close',()=>controller?.abort(),{once:true})
 scan.onclick=async()=>{
  if(controller){controller.abort();return}
  reset();controller=new AbortController()
  const queue=choices(),{seconds}=settings(),signal=controller.signal,found=[]
  scenes.disabled=pool.disabled=timing.disabled=order.disabled=true;scan.textContent='Cancel'
  progress.hidden=false;progress.max=queue.length;progress.value=0
  let cursor=0;skipped=0
  async function worker(){
   while(cursor<queue.length&&!signal.aborted){
    const index=cursor++,[name,a]=queue[index]
    status.textContent='Analyzing '+(index+1)+' of '+queue.length+' · '+name
    try{
     found[index]=scenes.checked?await scanScenes(name,a,seconds,signal,p=>{status.textContent='Scanning '+name+' · '+p+'%'}):[await scanShot(name,a,seconds,signal)]
     if(!found[index].length)skipped++
    }catch{skipped++}
    progress.value++
   }
  }
  await Promise.all([worker(),worker()])
  controller=null
  if(!dialog.open||!root.isConnected)return
  progress.hidden=true;scan.textContent='Scan again';scenes.disabled=pool.disabled=timing.disabled=order.disabled=false
  if(signal.aborted)return reset()
  results=rankShots(found.flat());render()
 }
 build.onclick=async()=>{
  const clips=plan(),dest=reelDestination(doc)
  if(controller||recording||delivering||!dest||clips.length<2)return
  let tracked=0,isolated=0
  if(people.selectedIndex){
   controller=new AbortController()
   const {signal}=controller,controls=[...root.querySelectorAll('select')]
   const cancelled=()=>signal.aborted||!dialog.open||!root.isConnected
   for(const el of controls)el.disabled=true
   list.inert=build.disabled=true
   progress.hidden=false;progress.max=clips.length;progress.value=0
   scan.textContent='Cancel';status.textContent='Preparing local person model…'
   try{
    await preparePerson()
    for(const [i,c] of clips.entries()){
     if(cancelled())return
     status.textContent='Tracking '+(i+1)+' / '+clips.length+' · '+c.file
     await trackReelPerson(c,people.value==='Cutout',signal)
     if(c.focusPath)tracked++
     if(c.cutout)isolated++
     progress.value=i+1
    }
    if(cancelled()||recording||delivering||dest!==reelDestination(doc))return
   }catch(e){status.textContent='Tracking failed · '+e.message;return}
   finally{
    controller=null
    if(root.isConnected&&dialog.open){
     for(const el of controls)el.disabled=false
     list.inert=false;progress.hidden=true;scan.textContent='Scan again'
     if(signal.aborted)status.textContent='Tracking cancelled · timeline unchanged'
     count()
    }
   }
  }
  stop();mark();doc[dest]=clips;dialog.close()
  mode='edit';choose(dest,0,false);seek(clips[0].start)
  toast(clips.length+' highlights on '+trackName(dest)+(people.selectedIndex?' · '+tracked+' tracked'+(people.selectedIndex===2?' · '+isolated+' cutouts':''):'')+' · Undo to remove')
 }
 reset()
}

function styleReel(clips,shots,style,intensity){
 const profile={
  Cinematic:['Amber',6,20,12],
  Kinetic:['Vivid',12,45,7],
  Drift:['Faded film',4,0,15]
 }[style]
 if(!profile)return clips
 const [look,travel,ramp,frames]=profile
 const byName=new Map(shots.map(s=>[s.name,s])),available=new Set(shots)
 const takeFor=c=>available.has(reelOrigins.get(c))?reelOrigins.get(c):byName.get(c.file)
 const scale=intensity/100
 return clips.map((clip,i)=>{
  const c={...clip,look,mix:Math.round(24*scale)}
  reelOrigins.set(c,takeFor(clip))
  const current=takeFor(clip),duration=c.end-c.start
  const amount=travel*scale*Math.min(1,duration)*(current.motion>=35?.25:current.motion>=12?.6:1)
  const delta=duration>=.5&&current.motion<35?Math.round(ramp*scale):0
  // The two symmetric smooth segments each average 100% source speed.
  c.anim=[0,.5,1].map(t=>({
   n:t*duration*30,alpha:100,angle:0,ease:'Smooth',
   speed:100+(t===.5?-delta:delta),
   x:i%4===1?(t-.5)*amount*.7:0,y:i%4===3?(.5-t)*amount*.65:0,
   zoom:100+amount*[t,1,1-t,1][i%4]
  }))
  const prev=clips[i-1]
  if(!prev||i%2===0)return c
  const length=Math.min(frames,Math.floor(Math.min(duration,prev.end-prev.start)*14))
  const prior=takeFor(prev)
  if(length<4||Math.max(prior.motion,current.motion)>=35)return c
  const gap=reelDistance(prior.prints[2],current.prints[0])
  c.transition=style==='Drift'||gap<10?'Cross dissolve':
   style==='Cinematic'?'Light sweep':current.motion>prior.motion?'Whip pan':'Crash zoom'
  c.frames=length;c.alignment='Center'
  if(c.transition!=='Cross dissolve'){
   c.cutPower=Math.round(55*scale);c.cutBlur=Math.round(32*scale);c.cutAngle=i%4===1?0:180
  }
  return c
 })
}

async function trackReelPerson(c,cut,signal){
 const v=document.createElement('video')
 v.muted=true
 try{
  const ready=reelWait(v,'loadeddata',signal)
  v.src=assets.get(c.file).src
  await ready
  const path=[],last=Math.max(0,Math.ceil((c.end-c.start)*30-1e-6)-1)
  let samples=0
  for(let n=0;;n=Math.min(last,n+6)){
   signal.throwIfAborted()
   const done=reelWait(v,'seeked',signal)
   v.currentTime=clamp(sourceAt(c,n/30)+.0001,0,Math.max(0,v.duration-.0001))
   await done
   const point=personFrame(v)
   if(point)path.push({n,...point})
   samples++
   if(n===last)break
  }
  if(path.length>=2&&path.length>=samples*.75)c.focusPath=smoothFocus(path)
  if(cut&&c.focusPath&&path.length===samples)c.cutout={...cutDefaults(),mode:'Person',under:false,soft:18}
 }finally{v.removeAttribute('src');v.load()}
}
function reelAccentPoints(points){
 return points.filter((_,j)=>j%4===0||j%4===3)
}

// Scan only the selected timeline range. Refine candidates on the sequence
// frame grid and reject transient flashes before offering edits.
async function timelineCuts(c,src,fps,signal,progress){
 const v=document.createElement('video'),canvas=document.createElement('canvas')
 canvas.width=64;canvas.height=36
 const g=canvas.getContext('2d',{willReadFrequently:true})
 v.muted=true;v.preload='auto';v.playsInline=true
 const count=Math.floor((c.end-c.start)*fps+1e-5)
 async function read(n){
  if(signal.aborted)throw Error('Cancelled')
  const ready=reelWait(v,'seeked',signal)
  v.currentTime=(c.offset||0)+(n+.1)/fps
  await ready
  g.drawImage(v,0,0,64,36)
  return {n,signature:reelFrame(g.getImageData(0,0,64,36).data).signature}
 }
 const distance=(a,b)=>reelDistance(a.signature,b.signature)
 try{
  const ready=reelWait(v,'loadeddata',signal)
  v.src=src;await ready
  if(!Number.isFinite(v.duration)||(c.offset||0)+count/fps>v.duration+.001)throw Error('Trim the clip to one continuous source range.')
  const stride=Math.max(1,Math.round(fps/6)),frames=[],cuts=[]
  for(let n=0;n<count;n+=stride){
   if(frames.length%6===0)progress(Math.floor(80*n/count))
   frames.push(await read(n))
  }
  if(count&&frames.at(-1).n!==count-1)frames.push(await read(count-1))
  const candidates=sceneEdges(frames,16)
  for(const [j,i] of candidates.entries()){
   progress(80+Math.floor(20*j/candidates.length))
   const a=frames[i-1],b=frames[i]
   let lo=a,hi=b
   while(hi.n-lo.n>1){
    const mid=await read(Math.floor((lo.n+hi.n)/2))
    if(distance(a,mid)<distance(b,mid))lo=mid
    else hi=mid
   }
   const score=distance(lo,hi)
   if(score<Math.max(16,distance(a,b)*.55))continue
   const left=await read(Math.max(0,lo.n-2)),right=await read(Math.min(count-1,hi.n+2))
   if(distance(left,right)<score*.55)continue
   const after=await read(hi.n),picture=canvas.toDataURL()
   await read(lo.n)
   cuts.push({start:c.start+after.n/fps,score,before:canvas.toDataURL(),picture})
  }
  return cuts
 }finally{v.removeAttribute('src');v.load()}
}
function scenePlan(t,c,points,markers){
 if(!points.length||doc.locked[t]||!doc[t].includes(c))throw Error('Select cuts on an unlocked clip.')
 const boundaries=[c.start,...points,c.end]
 if(boundaries.some((n,i)=>!Number.isFinite(n)||i&&n-boundaries[i-1]<1/seqFPS()-1e-6))throw Error('Cuts must be at least a frame apart.')
 if(markers){
  const list=[...(doc.markers||[])]
  for(const [i,start] of points.entries())if(!list.some(m=>Math.abs(m.start-start)<.5/seqFPS()))list.push({name:'Scene '+(i+2),start,end:start})
  if(list.length===(doc.markers||[]).length)throw Error('These cuts already have markers.')
  return {...doc,markers:list.sort((a,b)=>a.start-b.start)}
 }
 const group=c.link?pairs(doc).get(c.link):[{t,c}]
 const links=c.link?[c.link,...points.map(()=>crypto.randomUUID())]:null
 const rows={}
 for(const {t:row,c:clip} of group){
  if(!matched(c,clip)||doc.locked[row])throw Error('Align and unlock both linked clips, or use markers.')
  const pieces=boundaries.slice(1).map((end,i)=>{
   const part=fragment(structuredClone(clip),boundaries[i],end)
   if(links)part.link=links[i]
   return part
  })
  rows[row]=doc[row].flatMap(x=>x===clip?pieces:[x])
 }
 return planRows(rows)
}
function sceneEditDialog(){
 const c=selected(),t=lane,asset=assets.get(c?.file)
 if(!c||!isVideo(t)||doc.locked[t]||recording||delivering)return
 if(c.nest||retimed(c)||!asset?.src||asset.offline)return toast('Select an online, normal-speed video clip.')
 stop()
 const project=doc,original=snap(),fps=seqFPS(),controller=new AbortController()
 popup('Scene Edit Detection',`<p>Find hard cuts in the selected clip. Review each pair before applying.</p>
 <p id="sceneStatus" role="status">Reading source…</p>
 <label>Sensitivity <select id="sceneLevel"><option value="36">Low</option><option value="26" selected>Normal</option><option value="16">High</option></select></label>
 <div id="scenePairs" style="max-height:40vh;overflow:auto;margin:12px 0"></div>
 <div class="row"><button id="sceneCancel" class="mini">Cancel</button><button id="sceneMarks" class="mini" disabled>Add markers</button><button id="sceneSplit" class="mini" disabled>Split clips</button></div>`)
 const status=$('#sceneStatus'),list=$('#scenePairs'),level=$('#sceneLevel'),marks=$('#sceneMarks'),split=$('#sceneSplit')
 dialog.addEventListener('close',()=>controller.abort(),{once:true})
 $('#sceneCancel').onclick=()=>{controller.abort();dialog.close()}
 let cuts=[]
 const chosen=()=>cuts.filter(x=>x.score>=+level.value&&x.checked)
 function refresh(){
  const n=chosen().length
  marks.disabled=split.disabled=!n
  status.textContent=n+' selected · '+cuts.filter(x=>x.score>=+level.value).length+' suggested'
  for(const x of cuts)x.row.hidden=x.score<+level.value
 }
 level.disabled=true
 timelineCuts(c,asset.src,fps,controller.signal,p=>status.textContent='Analyzing · '+p+'%').then(found=>{
  if(!status.isConnected||controller.signal.aborted)return
  cuts=found
  for(const x of cuts){
   const row=x.row=document.createElement('div')
   row.innerHTML='<label style="display:flex;align-items:center;gap:8px;padding:5px;cursor:pointer"><input type="checkbox" checked><img alt="Before"><img alt="After"><span></span></label>'
   const [a,b]=row.querySelectorAll('img')
   a.src=x.before;b.src=x.picture
   row.querySelector('span').textContent=tc(x.start)
   x.checked=true
   row.querySelector('input').onchange=e=>{x.checked=e.target.checked;refresh()}
   list.append(row)
  }
  level.disabled=false;level.onchange=refresh;refresh()
 }).catch(e=>status.textContent=e.message)
 function apply(markers){
  try{
   if(project!==doc||original!==snap()||recording||delivering||selected()!==c)throw Error('Selection or project changed. Scan again.')
   const next=scenePlan(t,c,chosen().map(x=>x.start),markers)
   validateProject(next)
   stop();mark();doc=next;dialog.close();draw()
  }catch(e){status.textContent=e.message}
 }
 marks.onclick=()=>apply(true);split.onclick=()=>apply(false)
}
