function renderSize(p,vertical){
 const [w,h]=frameShape()
 if(p===-1)return [w,h]
 const short=Math.min(p,Math.floor(4096*Math.min(w,h)/Math.max(w,h)/2)*2)
 const long=Math.round(short*Math.max(w,h)/Math.min(w,h)/2)*2
 return vertical?[short,long]:[long,short]
}
let outputSize=0
async function mixOffline(frames,cancelled,preCeiling=false){
 const samples=Math.round(frames*48000/seqFPS()),pcm=new Float32Array(samples*2)
 if(muted)return pcm
 const context=new OfflineAudioContext(2,samples,48000),cache=new Map(),rows=[]
 const graph=makeConsole(context,[context.destination],false,preCeiling)
 const plan=audioPlan()
 for(const event of plan.sounds)soundCue(context,graph,event,event.start)
 for(const lane of soundRows())if(audible(lane)&&audible(strip(lane).route))for(const clip of plan.rows[lane]){
  if(cancelled())throw Error('Cancelled')
  const a=assets.get(clip.file)
  if(!cache.has(a)){
   const data=a.original?await a.original.arrayBuffer():await (await fetch(a.audio.src)).arrayBuffer()
   cache.set(a,await context.decodeAudioData(data))
  }
  const audio=cache.get(a),source=context.createBufferSource()
  source.buffer=audio;source.loop=true
  const m={...neutralMix,...clip.mixFX}
  let last=source
  function link(node){last.connect(node);last=node;return node}
  for(const [type,freq,gain] of [['highpass',m.hp,0],['lowshelf',120,m.low],['peaking',1000,m.mid],['highshelf',6000,m.high]]){
   const f=link(context.createBiquadFilter());f.type=type;f.frequency.value=freq;f.gain.value=gain
   if(type==='highpass')f.Q.value=0
  }
  const comp=link(context.createDynamicsCompressor())
  comp.threshold.value=m.threshold;comp.ratio.value=m.ratio;comp.knee.value=6;comp.attack.value=.005;comp.release.value=.18
  for(const f of [clip.inFade,clip.outFade]){
   if(!f)continue
   const param=link(context.createGain()).gain
   const curve=Float32Array.from({length:129},(_,i)=>overlapGain(f===clip.inFade?{inFade:f}:{outFade:f},f.start+(f.end-f.start)*i/128))
   param.value=curve[0]
   param.setValueCurveAtTime(curve,f.start,f.end-f.start)
  }
  const envelope=link(context.createGain());envelope.connect(graph.nodes[lane].input)
  rows.push({clip,lane,m,gain:envelope.gain,audio})
  source.start(clip.start,(clip.offset||0)%audio.duration,clip.end-clip.start)
 }
 if(!rows.length&&!plan.sounds.length)return pcm
 for(let f=0;f<frames;f++){
  const t=f/seqFPS(),live=rows.filter(({clip:c})=>c.start<=t&&c.end>t)
  for(const r of live){
   const {clip:c,audio,m}=r
   r.level=fadeGain(c,t,m)*c.level/100
   const data=audio.getChannelData(0),i=Math.floor((t-c.start+(c.offset||0))*audio.sampleRate)
   let sum=0
   for(let j=0;j<1024;j++)sum+=data[(i+j)%data.length]**2
   r.db=10*Math.log10(sum/1024+1e-12)
  }
  for(const r of live){
   const other=live.find(x=>x.lane===(r.lane==='a'?'b':'a'))
   const duck=other&&other.db+20*Math.log10(other.level||.00001)>=r.m.trigger
   const target=r.level*(r.db<r.m.gate&&r.m.gate>-80?.04:1)*(duck?10**(-r.m.duck/20):1)
   r.gain.linearRampToValueAtTime(target,t)
  }
 }
 const audio=await context.startRendering(),l=audio.getChannelData(0),r=audio.getChannelData(1)
 for(let i=0;i<samples;i++){pcm[i*2]=l[i];pcm[i*2+1]=r[i]}
 return pcm
}
async function exportFrames(job,cancelled){
 const frames=Math.ceil(contentLength()*seqFPS()-1e-7)
 if(!frames)throw Error('Add a clip before exporting.')
 if(frames>600*seqFPS()+1)throw Error('MP4 supports up to 10 minutes per export. Choose WebM for longer edits.')
 const [width,height]=renderSize(job.size,doc.portrait)
 const api=window.studioDesktop
 const codec=await api.start({fps:doc.rateLabel||"30",width,height,frames,rate:job.rate,auto:job.auto,name:job.filename.slice(0,-4)})
 if(!codec)throw Error('Save cancelled')
 try{
  $('#modal p').textContent=job.filename+' · '+codec+' · Mixing audio'
  const pcm=await mixOffline(frames,cancelled),interpolate=flowDecoder()
  // Overlap one immutable frame write with the next seek and interpolation.
  let pending=Promise.resolve(),writeError
  for(let f=0;f<frames;f++){
   if(cancelled())throw Error('Cancelled')
   time=f/seqFPS()
   const lane=outputTrack(),c=activeShot(lane)
   if(c&&!doc.off[lane]){
    const v=assets.get(c.file).v
    const wait=async test=>{
     const limit=performance.now()+15000
     while(!test()){
      if(cancelled()||performance.now()>limit)throw Error('Source unavailable at '+tc(time))
      await new Promise(ok=>setTimeout(ok,4))
     }
    }
    await wait(()=>v.readyState>=1)
    const raw=sourceAt(c,time-c.start)
    const target=retimed(c)?clamp(raw,0,Math.max(0,v.duration-1/seqFPS())):raw%v.duration
    // Seek inside the sample so frame-boundary rounding matches screen inserts.
    v.currentTime=Math.min(target+.0001,Math.max(0,v.duration-.0001))
    syncTail(true)
    await wait(()=>!v.seeking&&v.readyState>=2&&blendReady())
   }
   await Promise.all([waitLayers(cancelled),waitScreens(cancelled)])
   const interpolated=c&&!doc.off[lane]?await interpolate(c,cancelled):null
   await pending
   if(writeError)throw writeError
   if(cancelled())throw Error('Cancelled')
   // Do not yield between paint and readback. A preview callback can
   // otherwise repaint the live canvas while the previous write drains.
   flowOverride=interpolated
   try{
    paint()
    pending=api.frame(ctx.getImageData(0,0,width,height).data).catch(error=>{writeError=error})
   }finally{flowOverride=null}
   $('progress').value=(f+1)/frames
   $('#modal p').textContent=job.filename+' · '+codec+' · '+(f+1)+' / '+frames
  }
  if(cancelled())throw Error('Cancelled')
  await pending
  if(writeError)throw writeError
  if(cancelled())throw Error('Cancelled')
  $('#cancel').disabled=true
  const saved=await api.finish(pcm)
  job.summary=width+' × '+height+' · '+codec+' · '+saved
  job.saved=true
 }finally{await api.cancel()}
}
