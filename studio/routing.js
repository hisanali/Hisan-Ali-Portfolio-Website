// Routing belongs to the editing session, separate from project history.
const routing={picture:'video',sound:'a',targets:new Set(['video']),large:new Set()}
function trackHeaders(){
 const tracks=tracksOf(),names=tracks.map(trackName)
 if(routing.picture&&!tracks.includes(routing.picture))routing.picture='video'
 if(routing.sound&&!tracks.includes(routing.sound))routing.sound='a'
 for(const set of [routing.targets,routing.large])for(const t of set)if(!tracks.includes(t))set.delete(t)
 $('#tracks').style.setProperty('--lane-h',Math.max(218,39+tracks.length*26)+'px')
 const control=(type,t,label,title,on)=>'<button data-route="'+type+'" data-row="'+t+'" aria-pressed="'+on+'" title="'+title+'" aria-label="'+title+'">'+label+'</button>'
 const rows=tracks.map((t,i)=>{
  const name=names[i],kind=isVideo(t)?'picture':'sound'
  const patch=i<2?'<span class="patch-space"></span>':control(kind,t,isVideo(t)?'V1':'A1','Patch source '+kind+' to '+name,routing[kind]===t)
  return '<div class="tracklabel" data-id="'+t+'">'+patch+'<button data-do="lock" data-track="'+t+'" title="Lock '+name+'" aria-pressed="'+!!doc.locked[t]+'">'+icon(doc.locked[t]?'lock':'lock-open')+'</button>'+
   control('targets',t,name,'Target '+name,routing.targets.has(t))+
   '<button data-do="output" data-track="'+t+'" title="Toggle '+name+' output" aria-pressed="'+!!doc.off[t]+'">'+icon(!soundIDs.includes(t)?(doc.off[t]?'eye-off':'eye'):(doc.off[t]?'volume-x':'volume-2'))+'</button>'+
   control('large',t,routing.large.has(t)?'−':'+','Expand '+name,routing.large.has(t))+'</div>'
 })
 $('#tracklabels').innerHTML='<div id="timecode">'+tc(time)+'</div>'+rows.join('')
 const template='var(--ruler) '+tracks.map((t,i)=>'minmax(21px,'+(routing.large.has(t)?2.7:(t==='video'?1.25:i===0?.7:i===1?.8:1))+'fr)').join(' ')
 $('#tracklabels').style.gridTemplateRows=$('#lanes').style.gridTemplateRows=template
}
document.querySelector('#tracklabels').addEventListener('click',e=>{
 const b=e.target.closest('[data-route]')
 if(!b)return
 const {route,row}=b.dataset,setting=routing[route]
 if(setting instanceof Set){
  if(e.shiftKey){setting.clear();setting.add(row)}
  else if(setting.has(row))setting.delete(row)
  else setting.add(row)
 }else routing[route]=setting===row?null:row
 trackHeaders()
})
function jumpEdit(direction){
 const edges=tracksOf().filter(t=>routing.targets.has(t)).flatMap(t=>doc[t].flatMap(c=>[c.start,c.end]))
 const next=edges.filter(n=>(n-time)*direction>1/60).sort((a,b)=>(a-b)*direction)[0]
 if(next===undefined)return toast('No further edit on targeted tracks.')
 stop();seek(next)
}
function addEdit(all){
 if(recording||delivering)return
 const point=Math.round(time*seqFPS())/seqFPS(),changes={}
 for(const t of tracksOf()){
  if(doc.locked[t]||(!all&&!routing.targets.has(t)))continue
  const c=at(t)
  if(!c||point<=c.start+1e-6||point>=c.end-1e-6)continue

  if(c.link){
   if(changes[t])continue
   try{Object.assign(changes,splitLinked(t,point))}catch(e){return toast(e.message)}
   continue
  }
  const parts=editRows().includes(t)?[fragment(c,c.start,point),fragment(c,point,c.end)]:[{...c,end:point},{...c,start:point}]
  changes[t]=doc[t].flatMap(x=>x===c?parts:[x])
 }
 if(!Object.keys(changes).length)return toast('Move inside an unlocked, targeted clip.')
 try{
  const next=planRows(changes)
  stop();mark();doc=next
  if(changes[lane])idx=doc[lane].findIndex(c=>c.start===point)
  seek(point);draw()
 }catch(err){toast(err.message)}
}
document.querySelector('#tracklabels').addEventListener('contextmenu',e=>{
 const t=e.target.closest('.tracklabel')?.dataset.id
 if(!t||recording||delivering)return
 e.preventDefault()
 const tracks=tracksOf()
 const choices=['Target only this track','Target all tracks','Clear targets','Lock other tracks','Unlock all tracks','Reset track heights','Add video track','Add audio track','Delete empty '+trackName(t)]
 popup('Track controls',choices.map((label,i)=>'<button class="mini track-choice" data-choice="'+i+'">'+label+'</button>').join(''))
 dialog.querySelectorAll('.track-choice').forEach(b=>b.onclick=()=>{
  const op=Number(b.dataset.choice)
  if(op>=6){dialog.close();return changeTrack(['picture','sound','remove'][op-6],t)}
  if(op<3)routing.targets=new Set(op===0?[t]:op===1?tracks:[])
  else if(op===5)routing.large.clear()
  else{
   mark()
   for(const row of tracks)doc.locked[row]=op===3&&row!==t
  }
  dialog.close();draw()
 })
})
