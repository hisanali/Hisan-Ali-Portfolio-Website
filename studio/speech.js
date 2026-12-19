'use strict'
let speechTask=null,speechLang='auto',speechPick=''
function timedSpeech(rows,start,end){
 const out=[]
 for(const row of rows){
  const text=row.text.trim(),last=out.at(-1)
  const a=Math.max(start,last?.end||0,start+row.offsets.from/1000),b=Math.min(end,start+row.offsets.to/1000)
  if(!text||!(b-a>=.05)||/^\[.*\]$/.test(text))continue
  const starts=speechStarts(row,start,a,b)
  if(last&&a-last.end<.25&&text.length<11&&last.text.length+text.length<=44&&!/[.!?]$/.test(last.text)){
   if(last.wordStarts&&starts)last.wordStarts.push(...starts);else delete last.wordStarts
   last.text+=' '+text;last.end=b
  }else{const cue=base(text,a,b,true);if(starts)cue.wordStarts=starts;out.push(cue)}
 }
 for(const c of out)if(c.wordStarts)c.wordStarts=c.wordStarts.map(t=>(t-c.start)/(c.end-c.start))
 return out
}
function speechPanel(root){
 const api=window.studioDesktop
 if(!api?.transcribe)return
 const list=[...soundRows(),...pictureRows()].flatMap(t=>doc[t].flatMap((c,i)=>c.nest||!assets.has(c.file)?[]:[{t,c,id:t+'-'+i}]))
 const p=document.createElement('div');p.className='group speech'
 root.prepend(p)
 p.innerHTML='<b>Transcribe clip</b><div class="row"><select aria-label="Speech source" id="speechSource"></select></div><div class="row"><select aria-label="Spoken language" id="speechLang"></select><button class="mini" id="recognize">Transcribe</button></div><small role="status"></small><div class="cues"></div><div class="row" id="acceptSpeech"></div>'
 const q=s=>p.querySelector(s),source=q('#speechSource'),language=q('#speechLang'),go=q('#recognize'),status=q('small')
 for(const {t,c,id} of list)source.add(new Option(trackName(t)+'  ·  '+tc(c.start)+'  '+c.file,id))
 source.value=list.find(v=>v.id===speechPick)?.id||list.find(v=>v.c.start<=time&&v.c.end>time)?.id||list[0]?.id||''
 source.onchange=()=>speechPick=source.value
 for(const [id,name] of Object.entries({auto:'Detect language',en:'English',ml:'Malayalam',ar:'Arabic',hi:'Hindi',ta:'Tamil'}))language.add(new Option(name,id))
 language.value=speechLang;language.onchange=()=>speechLang=language.value
 const locked=()=>doc.locked.sub||recording||delivering
 function update(){
  if(!p.isConnected)return
  const task=speechTask
  source.disabled=language.disabled=!!task
  if(task){source.value=task.id;language.value=task.lang}
  go.textContent=task?(task.rows?'Discard':'Cancel'):'Transcribe'
  go.disabled=!task&&(!list.length||!!locked())
  status.textContent=task?.message||'Offline • Original clip audio • Up to 10 minutes'
  q('.cues').replaceChildren();q('#acceptSpeech').replaceChildren()
  if(!task?.rows)return
  for(const cue of task.rows){
   const item=document.createElement('button')
   item.textContent=tc(cue.start)+'   '+cue.text;item.dir='auto'
   item.onclick=()=>{stop();seek(cue.start)}
   q('.cues').append(item)
  }
  const style=document.createElement('select')
  style.id='captionLook';style.setAttribute('aria-label','Caption style')
  for(const name of ['Karaoke','Highlight','Punch','Plain'])style.add(new Option(name,name))
  q('.cues').append(style)
  status.textContent=task.rows.filter(c=>c.wordStarts).length+' of '+task.rows.length+' cues with speech timing · Others use length'
  const apply=document.createElement('button');apply.className='mini';apply.id='applySpeech'
  const overlap=c=>c.start<task.end&&c.end>task.start
  const count=doc.sub.filter(overlap).length
  apply.textContent=count?'Replace '+count+' overlapping cue'+(count===1?'':'s'):'Create captions'
  apply.disabled=!!locked()
  apply.onclick=()=>{
   if(task!==speechTask||locked())return
   if(!task.valid())return toast('Clip changed. Discard and transcribe again.')
   stop();mark()
   for(const cue of task.rows)captionLook(cue,style.value)
   doc.sub=doc.sub.filter(c=>!overlap(c)).concat(task.rows).sort((a,b)=>a.start-b.start)
   speechTask=null;choose('sub',doc.sub.indexOf(task.rows[0]))
  }
  q('#acceptSpeech').append(apply)
 }
 go.onclick=async()=>{
  if(speechTask){
   const old=speechTask;speechTask=null
   if(!old.rows)await api.cancelSpeech()
   update();return
  }
  if(locked()||!source.value)return
  const {t,c,id}=list.find(v=>v.id===source.value),asset=assets.get(c.file)
  if(c.end-c.start>600||retimed(c))return toast('Use an unretimed clip up to 10 minutes long.')
  stop();speechPick=id
  const signature=JSON.stringify(c)
  const task=speechTask={id,start:c.start,end:c.end,lang:language.value,message:'Reading audio…',valid:()=>doc[t]?.includes(c)&&assets.get(c.file)===asset&&JSON.stringify(c)===signature}
  task.refresh=update;update()
  try{
   const data=asset.original||await (await fetch(asset.audio?.src||asset.src)).blob()
   const ctx=new OfflineAudioContext(1,1,16000)
   const buf=await ctx.decodeAudioData(await data.arrayBuffer())
   if(task!==speechTask)return
   const offset=Math.round((c.offset||0)*16000)%buf.length
   const pcm=new Int16Array(Math.round((c.end-c.start)*16000)),channels=Array.from({length:buf.numberOfChannels},(_,i)=>buf.getChannelData(i))
   let peak=0
   for(let i=0;i<pcm.length;i++){
    for(const ch of channels)pcm[i]+=Math.round(clamp(ch[(offset+i)%buf.length],-1,1)*32760/channels.length)
    peak=Math.max(peak,Math.abs(pcm[i]))
   }
   if(peak<20)throw Error('This clip is silent.')
   task.message='Transcribing locally…';task.refresh()
   const rows=await api.transcribe(pcm,task.lang)
   if(task!==speechTask)return
   task.rows=timedSpeech(rows,c.start,c.end)
   if(!task.rows.length)throw Error('No speech found.')
   task.message=task.rows.length+' cues • Review before applying'
   task.refresh()
  }catch(e){
   if(task!==speechTask)return
   speechTask=null;task.refresh();toast(e.message.includes('decode')?'No readable audio in this clip.':e.message)
  }
 }
 if(speechTask)speechTask.refresh=update
 update()
}

function speechStarts(row,start,a,b){
 const words=[]
 for(const t of row.tokens||[]){
  if(!t.text.trim()||/^\[_.*\]$/.test(t.text))continue
  if(!words.length||/^\s/.test(t.text))words.push({text:t.text.trim(),at:start+t.offsets.from/1000})
  else words.at(-1).text+=t.text
 }
 if(!words.length||words.map(w=>w.text).join(' ')!==row.text.trim().replace(/\s+/g,' '))return
 const times=words.map(w=>Math.max(a,w.at))
 if(times.every((t,i)=>Number.isFinite(t)&&t<b&&(!i||t>times[i-1])))return times
}
function captionLook(c,style){
 if(style==='Plain')return
 const pop=style==='Punch',karaoke=style==='Karaoke'
 c.kinetic={mode:pop?'Pop':karaoke?'Karaoke':'Highlight',accent:pop?'#67f3da':'#ffda48',weighted:true,speech:!!c.wordStarts}
 c.size=pop?78:64;c.y=80;c.style=pop?'Cinema':'Subtitle'
}
