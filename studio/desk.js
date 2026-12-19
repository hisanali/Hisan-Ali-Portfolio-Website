let snapping=true,razorActive=false,sourceName='',sourceIn=0,sourceOut=0
function sourceRange(name){
 return name===sourceName&&sourceOut>sourceIn?{start:sourceIn,end:sourceOut}:null
}
function loadSource(name){
 const v=$('#original')
 if(!assets.get(name)?.v)return
 if(sourceName!==name){
  sourceName=name;sourceIn=0;sourceOut=0
  $('#srcTitle').textContent='Source: '+name
  v.src=assets.get(name).src
  $('#marks').textContent='Full clip'
 }
}
function initDesk(){
 const v=$('#original')
 $('#snapMode').onclick=()=>{snapping=!snapping;buttons()}
 $('#selectMode').onclick=()=>{setTrimTool('');razorActive=false;buttons()}
 $('#razor').onclick=()=>{setTrimTool('');razorActive=true;buttons()}
 $('#programScrub').oninput=e=>{const target=+e.target.value*duration();if(playing)stop();scheduleScrub(target)}
 $('#programScrub').onchange=flushScrub
 $('#srcScrub').oninput=e=>{if(v.duration)v.currentTime=e.target.value*v.duration}
 v.onloadedmetadata=()=>{sourceOut=v.duration;$('#srcEnd').textContent=tc(sourceOut)}
 v.ontimeupdate=()=>{$('#srcNow').textContent=tc(v.currentTime);$('#srcScrub').value=v.currentTime/(v.duration||1)}
 v.onplay=()=>{$('#srcPlay').innerHTML=icon('pause')}
 v.onpause=()=>{$('#srcPlay').innerHTML=icon('play')}
 $('#srcPlay').onclick=()=>{if(!v.src)return;stop();v.paused?v.play().catch(()=>toast('Source unavailable')):v.pause()}
 $('#srcBack').onclick=()=>{if(v.src){v.pause();v.currentTime=Math.max(0,v.currentTime-1/seqFPS())}}
 $('#srcForward').onclick=()=>{if(v.src){v.pause();v.currentTime+=1/seqFPS()}}
 for(const k of ['markIn','markOut','clearMarks'])$('#'+k).onclick=()=>{
  if(!v.duration)return toast('Select a Project video first.')
  const f=Math.floor(v.currentTime*seqFPS())/seqFPS()
  if(k==='markIn') {if(f>=sourceOut)return toast('Mark In before Out.');sourceIn=f}
  if(k==='markOut'){if(f<sourceIn)return toast('Mark Out after In.');sourceOut=Math.min(v.duration,f+1/seqFPS())}
  if(k==='clearMarks'){sourceIn=0;sourceOut=v.duration}
  $('#marks').textContent=k==='clearMarks'?'Full clip':tc(sourceIn)+' – '+tc(sourceOut)
 }
 surface.addEventListener('pointermove',e=>{
  if(drag)return
  const cut=e.target.closest('.clip')
  if(cut)cut.style.cursor=razorActive?'crosshair':edgeAt(cut,e)?'ew-resize':'grab'
 })
 for(const panel of $$('main section'))panel.onpointerdown=()=>{
  $('main section.focus')?.classList.remove('focus');panel.classList.add('focus')
 }
 $('#timeline').classList.add('focus')
 loadSource(selectedAsset)
}
function edgeAt(el,e){
 const r=el.getBoundingClientRect(),w=Math.min(8,r.width*.24)
 return e.clientX-r.left<w?'in':r.right-e.clientX<w?'out':null
}
function snapFrame(value,scale,exclude,length=0){
 let dist=7/scale,result=value
 const edges=[...beatEdges(exclude),0,Math.round(time*seqFPS())/seqFPS(),...tracksOf().flatMap(t=>doc[t].filter(c=>c!==exclude&&(!exclude.link||c.link!==exclude.link)).flatMap(c=>[c.start,c.end]))]
 for(const edge of edges)for(const f of [edge,edge-length]){
  const d=Math.abs(value-f)
  if(f>=0&&d<dist){result=f;dist=d}
 }
 return result
}
function trimPlan(g,e){
 const row=g.row,c=g.clip,head=g.edge==='in'
 if(c!==doc[row][g.i]||doc.locked[row])return
 const r=surface.getBoundingClientRect(),scale=r.width/duration()
 const edge=head?c.start:c.end
 let value=Math.round((edge+(e.clientX-g.x)/scale)*seqFPS())/seqFPS()
 if(snapping&&!e.shiftKey)value=snapFrame(value,scale,c)
 const list=doc[row],prev=list[g.i-1],next=list[g.i+1]
 const asset=assets.get(c.file),offset=c.offset||0
 const limit=c.nest?c.start+c.nest.at(-1).end-offset:asset&&!c.anim?.length?c.start+asset.length-offset:86400
 value=head?clamp(value,Math.max(prev?.end||0,asset?c.start-offset:0),c.end-1/seqFPS()):
  clamp(value,c.start+1/seqFPS(),Math.min(next?.start??86400,Math.max(c.end,limit)))
 if(Math.abs(value-edge)<1e-7)return
 const a=head?value:c.start,b=head?c.end:value
 const moving=asset?fragment(c,a,b):{...c,start:a,end:b}
 if(head&&asset&&!c.anim?.length)moving.offset=Math.max(0,offset+a-c.start)
 const result=list.slice();result[g.i]=moving
 const rows={[row]:result}
 if(c.link){
  for(const t of editRows())if(t!==row){
   const partner=doc[t].find(x=>x.link===c.link)
   if(!partner)continue
   if(Math.abs(partner.start-c.start)>1e-6||Math.abs(partner.end-c.end)>1e-6||a<partner.start-(partner.offset||0)-1e-6||b>Math.max(partner.end,partner.start+assets.get(partner.file).length-(partner.offset||0))+1e-6)return {blocked:'Unlink to trim different ranges'}
   rows[t]=doc[t].map(x=>x===partner?fragment(x,a,b):x)
  }
 }
 try{return {next:planRows(rows),result,moving,changed:[{c:moving,i:g.i}],verb:head?'Trim In':'Trim Out'}}
 catch(err){return {blocked:err.message}}
}
