'use strict'
const controls={
 low:['Low · 120 Hz',-15,15,0,'dB'],mid:['Mid · 1 kHz',-15,15,0,'dB'],high:['High · 6 kHz',-15,15,0,'dB'],
 hp:['Low cut',0,250,0,'Hz'],gate:['Noise gate',-80,-20,-80,'dB'],
 threshold:['Threshold',-60,0,-18,'dB'],ratio:['Ratio',1,12,1,':1'],
 fadeIn:['Fade in',0,10,0,'s'],fadeOut:['Fade out',0,10,0,'s'],
 duck:['Duck by',0,30,0,'dB'],trigger:['Trigger',-60,-6,-32,'dB']
}
const neutralMix=Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,v[3]]))
function checkMix(d){
 checkConsole(d)
 for(const t of soundRows(d))for(const c of d[t]){
  if(c.beats!==undefined&&(!c.beats||!Number.isFinite(c.beats.bpm)||c.beats.bpm<40||c.beats.bpm>240||!Number.isFinite(c.beats.anchor)||Math.abs(c.beats.anchor)>1e7))throw Error("Invalid beat grid")
  if(c.level<0||c.level>100||otherSound(d,t,c.file))throw Error('Invalid soundtrack')
  if(c.mixFX!==undefined)for(const [k,v] of Object.entries(c.mixFX)){
   if(!Object.hasOwn(controls,k)||!Number.isFinite(v)||v<controls[k][1]||v>controls[k][2])throw Error('Invalid audio settings')
  }
 }
}
function mixerPanel(c){
 const values={...neutralMix,...c.mixFX}
 const row=k=>{
  const [label,min,max,,unit]=controls[k]
  return '<label><span>'+label+'</span><input type="range" aria-label="'+label+'" data-audio="'+k+'" min="'+min+'" max="'+max+'" step="'+(k.startsWith('fade')?.1:1)+'" value="'+values[k]+'"><output>'+mixLabel(k,values[k])+'</output></label>'
 }
 const section=(heading,keys,note='')=>'<div class="group mixgroup"><b>'+heading+'</b>'+keys.map(row).join('')+(note?'<p>'+note+'</p>':'')+'</div>'
 return '<div class="group"><b>Dialogue</b><div class="row"><select aria-label="Voice processing" id="voicePreset"><option value="">Apply preset…</option><option>Interview</option><option>Outdoor voice</option><option>Soft narration</option><option>Reset dialogue</option></select></div></div>'+section('Fades' ,['fadeIn','fadeOut'])+section('Equalizer',['low','mid','high'])+
 section('Clean up',['hp','gate'],'The gate reduces quiet gaps. Set it below the softest words.')+
 section('Compressor',['threshold','ratio'])+section('Auto ducking',['duck','trigger'],'Lower this track while '+(lane==='a'?'A2':'A1')+' exceeds the trigger. Set this on music.')
}
function mixLabel(k,v){
 if((['hp','duck'].includes(k)&&!v)||(k==='gate'&&v===-80)||(k==='ratio'&&v===1))return 'Off'
 return v+controls[k][4]
}
function bindMixer(root,c){
 const preset=root.querySelector('#voicePreset')
 preset.disabled=!!doc.locked[lane]
 preset.onchange=()=>{
  if(!preset.value||delivering||recording||doc.locked[lane]||selected()!==c)return
  const [hp,gate,low,mid,high,threshold,ratio]=[[80,-54,-2,2,1,-21,3],[125,-45,-4,3,0,-24,4],[65,-62,1,1,2,-25,2],[0,-80,0,0,0,-18,1]][preset.selectedIndex-1]
  mark();c.mixFX={...c.mixFX,hp,gate,low,mid,high,threshold,ratio};draw()
 }
 for(const input of root.querySelectorAll('[data-audio]')){
  input.disabled=!!doc.locked[lane]
  let editing=false
  input.oninput=()=>{
   if(delivering||doc.locked[lane]||c!==selected())return
   if(!editing){mark();editing=true}
   const k=input.dataset.audio,v=+input.value
   c.mixFX={...c.mixFX,[k]:v}
   input.nextElementSibling.textContent=mixLabel(k,v)
   sync()
  }
  input.onchange=input.onblur=()=>editing=false
 }
}
function patchSound(a){
 if(!ac||a.rack)return
 const r=a.rack={samples:new Float32Array(1024)}
 let last=ac.createMediaElementSource(a.audio)
 function add(node){last.connect(node);last=node;return node}
 function filter(type,freq){
  const n=add(ac.createBiquadFilter());n.type=type;n.frequency.value=freq;return n
 }
 r.hp=filter('highpass',0);r.hp.Q.value=0
 r.low=filter('lowshelf',120);r.mid=filter('peaking',1000);r.high=filter('highshelf',6000)
 r.comp=add(ac.createDynamicsCompressor());r.comp.ratio.value=1;r.comp.knee.value=6;r.comp.attack.value=.005;r.comp.release.value=.18
 r.input=add(ac.createAnalyser());r.input.fftSize=1024
 r.envelope=add(ac.createGain())
 r.output=add(ac.createAnalyser());r.output.fftSize=1024
 // Route the active clip to its current track in mixSound.
}
function readDb(node,buf,peak=false){
 node.getFloatTimeDomainData(buf)
 let val=0
 for(const x of buf)val=peak?Math.max(val,Math.abs(x)):val+x*x
 return 20*Math.log10(Math.max(.00001,peak?val:Math.sqrt(val/buf.length)))
}
function fadeGain(c,t,m){
 return Math.max(0,Math.min(1,m.fadeIn?(t-c.start)/m.fadeIn:1,m.fadeOut?(c.end-t)/m.fadeOut:1))
}
function mixSound(force,plan){
 if(!ac)return
 liveConsole.refresh()
 syncCues(plan.sounds,force)
 const active=[]
 for(const t of soundRows())for(const c of plan.rows[t]){
  if(time<c.start||time>=c.end)continue
  const r=audioPlayer(c)?.rack
  if(!r||muted||doc.off[t])continue
  if(r.route!==t){
   r.output.disconnect();r.output.connect(liveConsole.nodes[t].input);r.route=t
  }
  if(!audible(t)||!audible(strip(t).route))continue
  const m={...neutralMix,...c.mixFX}
  for(const k of ['low','mid','high'])if(r[k].gain.value!==m[k])r[k].gain.value=m[k]
  r.hp.frequency.value=m.hp;r.comp.threshold.value=m.threshold;r.comp.ratio.value=m.ratio
  const f=fadeGain(c,time,m)*overlapGain(c,time)*c.level/100
  const db=readDb(r.input,r.samples)
  active.push({t,r,m,f,db,trigger:db+20*Math.log10(f||.00001)})
 }
 for(const {t,r,m,f,db} of active){
  const quiet=m.gate>-80&&db<m.gate
  const duck=m.duck&&active.some(x=>x.t===(t==='a'?'b':'a')&&x.trigger>=m.trigger)
  const target=f*(quiet?.04:1)*(duck?10**(-m.duck/20):1)
  const gain=r.envelope.gain
  if(force||target!==r.target){
   gain.cancelScheduledValues(ac.currentTime)
   if(force)gain.setValueAtTime(target,ac.currentTime)
   else gain.setTargetAtTime(target,ac.currentTime,duck?.025:quiet?.06:r.ducked?.15:.008)
   r.target=target
  }
  r.ducked=!!duck
 }
}
function meterValue(c){
 const r=assets.get(c?.file)?.rack
 return r?clamp(100+readDb(r.output,r.samples,true)*100/60,0,100):0
}
async function importSound(f){
 if(assets.has(f.name)||Object.hasOwn(waves,f.name))throw Error('Filename already imported')
 const decoder=new OfflineAudioContext(1,1,24000)
 const buffer=await decoder.decodeAudioData(await f.arrayBuffer())
 if(!buffer.duration||buffer.duration>3600)throw Error('Choose audio up to one hour')
 const data=buffer.getChannelData(0),peaks=new Array(1000).fill(0)
 for(let i=0;i<data.length;i++){
  const j=Math.floor(i*1000/data.length)
  peaks[j]=Math.max(peaks[j],Math.round(100*Math.abs(data[i])))
 }
 const url=URL.createObjectURL(f),audio=new Audio()
 audio.preload='auto'
 try{await new Promise((ok,bad)=>{audio.onloadeddata=ok;audio.onerror=()=>bad(Error('Unsupported audio'));audio.src=url})}
 catch(err){URL.revokeObjectURL(url);throw err}
 const a={audio,length:audio.duration,local:true,original:f}
 patchSound(a);assets.set(f.name,a);Object.defineProperty(waves,f.name,{value:peaks,enumerable:true,configurable:true})
 selectedAsset=f.name;bin();inspect();toast('Audio added. Drag to an audio track to replace its soundtrack.')
}
async function voiceTake(){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Microphone recording is unavailable in this browser.')
 stop()
 popup('Record voice','<p id="recState">Waiting for microphone access…</p><div class="row"><button id="keepTake" class="mini" disabled>Save to Project</button><button id="discardTake" class="mini">Discard</button></div>')
 const state=$('#recState'),keep=$('#keepTake'),discard=$('#discardTake')
 let stream,rec,timer,save=false
 const cleanup=()=>{clearInterval(timer);stream?.getTracks().forEach(t=>t.stop())}
 const close=()=>{
  if(rec?.state==='recording')rec.stop()
  cleanup()
 }
 discard.onclick=()=>dialog.close()
 dialog.addEventListener('close',close,{once:true})
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(!dialog.open||!state.isConnected)return cleanup()
  const parts=[]
  rec=new MediaRecorder(stream)
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
  rec.onerror=()=>{save=false;cleanup();dialog.close();toast('Recording interrupted.')}
  rec.onstop=async()=>{
   cleanup()
   if(!save)return
   const ext=rec.mimeType.includes('mp4')?'m4a':rec.mimeType.includes('ogg')?'ogg':'webm'
   const take=new File(parts,'Voice-'+Date.now()+'.'+ext,{type:rec.mimeType})
   try{
    await importSound(take)
    const a=document.createElement('a')
    a.href=assets.get(take.name).audio.src;a.download=take.name;a.click()
    toast('Voice added to Project. Keep the downloaded recording for relinking.')
   }catch{toast('Could not read the take. Try a longer recording.')}
  }
  rec.start()
  const start=performance.now()
  state.textContent='Recording…'
  timer=setInterval(()=>{
   const elapsed=(performance.now()-start)/1000
   state.textContent='Recording · '+tc(elapsed);keep.disabled=elapsed<.5
   if(elapsed>=3600)keep.click()
  },200)
  keep.onclick=()=>{save=true;dialog.close()}
 }catch{cleanup();if(state.isConnected){state.textContent='Microphone unavailable. Check browser permissions.';discard.textContent='Close'}}
}
