'use strict'
let reviewRange=null
function playheadPanel(){
 const key=(id,name,k)=>'<button type="button" class="mini" data-edge="'+id+'"><span>'+name+'</span><kbd>'+k+'</kbd></button>'
 return '<div class="group edgeTools"><div class="row"><b>Trim to playhead</b><i class="grow"></i><small id="edgeTrack"></small></div>'+
 '<div class="edgeGrid">'+key('head','Ripple in','Q')+key('tail','Ripple out','W')+
 key('liftHead','Trim in','⇧ Q')+key('liftTail','Trim out','⇧ W')+
 key('roll','Roll cut','E')+key('review','Play around','⇧ K')+'</div>'+
 '<div class="row edgeMove"><span>Nudge clip</span><i class="grow"></i>'+key('left','−1f','')+key('right','+1f','')+'</div></div>'
}
function bindPlayhead(root){
 for(const b of root.querySelectorAll('[data-edge]')){
  b.onclick=e=>edgeCommand(b.dataset.edge,e.shiftKey?5:1)
  if(['left','right'].includes(b.dataset.edge))b.title='Alt / Option + arrow · Hold Shift for five frames'
 }
 updateEdgePanel()
}
function updateEdgePanel(){
 const label=document.getElementById('edgeTrack')
 if(!label)return
 const point=Math.round(time*seqFPS())/seqFPS(),c=doc[lane]?.find(x=>x.start<point-1e-6&&x.end>point+1e-6)
 const caption=trackName(lane)+(doc.locked[lane]?' · Locked':c?' · '+Math.round((point-c.start)*seqFPS())+'f / '+Math.round((c.end-point)*seqFPS())+'f':' · At edge or gap')
 if(label.textContent===caption)return
 label.textContent=caption
 for(const b of label.closest('.edgeTools').querySelectorAll('button')){
  const cmd=b.dataset.edge
  b.disabled=cmd!=='review'&&(!!doc.locked[lane]||(!c&&!['left','right'].includes(cmd)))
 }
}
function editAtPlayhead(cmd,step){
 const row=doc[lane],point=Math.round(time*seqFPS())/seqFPS()
 if(doc.locked[lane])throw Error('Unlock '+trackName(lane)+' first.')
 if(cmd==='left'||cmd==='right'){
  const clip=selected(),delta=step*(cmd==='left'?-1:1)/seqFPS()
  if(!clip)throw Error('Select a clip to nudge.')
  const shift=c=>({...c,start:Math.abs(c.start+delta)<1e-7?0:c.start+delta,end:c.end+delta})
  const rows={[lane]:row.map(x=>x===clip?shift(x):x)}
  if(clip.link){
   const {t,c}=pairs(doc).get(clip.link).find(x=>x.t!==lane)
   rows[t]=doc[t].map(x=>x===c?shift(x):x)
  }
  return {next:planRows(rows),focus:idx,position:time}
 }
 const i=row.findIndex(c=>point>c.start+1e-6&&point<c.end-1e-6),clip=row[i]
 if(!clip)throw Error('Move inside a clip on '+trackName(lane)+'.')
 const head=cmd==='head'||cmd==='liftHead'||(cmd==='roll'&&point-clip.start<clip.end-point)
 if(cmd==='liftHead'||cmd==='liftTail'){
  const rows={}
  for(const {t,c} of clip.link?pairs(doc).get(clip.link):[{t:lane,c:clip}]){
   if(c.nest||!matched(c,clip))throw Error('Expand nested clips and match linked ranges first.')
   const start=head?point:c.start,end=head?c.end:point
   if(end-start<1/seqFPS()-1e-6)throw Error('Keep at least one frame.')
   rows[t]=doc[t].map(x=>x===c?fragment(c,start,end):x)
  }
  return {next:planRows(rows),focus:i,position:point}
 }
 const tool=cmd==='roll'?'Roll':'Ripple'
 const frames=(point-(head?clip.start:clip.end))*seqFPS()
 const plan=precisionPlan({row:lane,i,clip,edge:head?'in':'out',tool,frames})
 if(plan.blocked)throw Error(plan.blocked)
 return {next:plan.next,focus:i,position:head&&tool==='Ripple'?clip.start:point}
}
function edgeCommand(cmd,step=1){
 if(recording||delivering||drag||!editRows().includes(lane))return
 if(cmd==='review'){
  if(reviewRange)return stop()
  const center=time
  stop();seek(Math.max(0,center-1))
  reviewRange={center,end:Math.min(duration(),center+1)}
  play();return
 }
 try{
  const result=editAtPlayhead(cmd,step)
  stop();mark();doc=result.next;idx=result.focus;seek(result.position);draw()
 }catch(err){toast(err.message)}
}
function edgeShortcut(e){
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.isComposing||e.target.isContentEditable||recording||delivering)return false
 if(!['edit','audio'].includes(mode)||!editRows().includes(lane))return false
 const k=e.key.toLowerCase(),arrow=k==='arrowleft'||k==='arrowright'
 if(arrow&&e.shiftKey&&!e.altKey){
  e.preventDefault();stop();seek(time+(k==='arrowleft'?-5:5)/seqFPS());return true
 }
 const cmd=e.altKey?(arrow?(k==='arrowleft'?'left':'right'):null):
  (e.shiftKey?{q:'liftHead',w:'liftTail',k:'review'}:{q:'head',w:'tail',e:'roll'})[k]
 if(!cmd)return false
 e.preventDefault()
 if(!e.repeat||arrow)edgeCommand(cmd,e.shiftKey?5:1)
 return true
}
