'use strict'
// Keep file references in this tab only. An anchor download cannot confirm a disk write.
let lastDocument=null
const sessionFiles=[]
function rememberProject(file,current){
 if(current)lastDocument=file
 const i=sessionFiles.indexOf(file)
 if(i>=0)sessionFiles.splice(i,1)
 sessionFiles.unshift(file)
 sessionFiles.length=Math.min(4,sessionFiles.length)
}
window.drawSequenceMarkers=len=>{
 for(const m of doc.markers||[]){
  if(m.start>=len)continue
  const el=document.createElement('i')
  el.className='cuePin';el.title=m.name+' · '+tc(m.start)
  el.style.left=100*m.start/len+'%';el.style.width=100*(Math.min(m.end,len)-m.start)/len+'%'
  el.onpointerdown=e=>e.stopPropagation()
  el.onclick=e=>{e.stopPropagation();seek(m.start)}
  $('#ruler').append(el)
 }
}
;(()=>{
 const bar=$('#commands'),menu=document.createElement('div')
 menu.id='cmdList';menu.popover='auto';menu.setAttribute('role','menu')
 document.body.append(menu)
 bar.hidden=!$('#welcome').hidden
 new MutationObserver(()=>{bar.hidden=!$('#welcome').hidden}).observe($('#welcome'),{attributes:true,attributeFilter:['hidden']})
 if(location.hash==='#new'){history.replaceState(null,'',location.pathname+location.search);$('#startNew').click()}
 const busy=()=>opening||saving||recording||delivering
 function requestName(title,value,done){
  popup(title,'<form id="cmdName" class="row"><input required maxlength="100" aria-label="Name" class="grow"><button class="primary">OK</button></form>')
  const field=$('#cmdName input')
  field.value=value;field.select()
  $('#cmdName').onsubmit=e=>{e.preventDefault();const v=field.value.trim();if(v){dialog.close();done(v)}}
 }
 function saveNamed(copy){
  requestName(copy?'Save a Copy':'Save As',projectLabel()+(copy?' copy':''),v=>savePortable(v.replace(/\.studioport$/i,''),copy?'copy':'as'))
 }
 function cue(range){
  const clip=selected(),start=range?clip.start:time,end=range?clip.end:time
  requestName(range?'Mark selected range':'Add Marker','Marker '+((doc.markers?.length||0)+1),name=>{
   mark();(doc.markers??=[]).push({name,start,end});doc.markers.sort((a,b)=>a.start-b.start);timeline()
  })
 }
 function remove(m){mark();doc.markers=m?doc.markers.filter(x=>x!==m):[];timeline()}
 const src=$('#original')
 function groups(){
  const c=selected(),free=c&&!doc.locked[lane],source=!!src.duration,marks=doc.markers||[]
  const here=marks.find(m=>Math.abs(m.start-time)<.5/seqFPS())
  const prev=marks.filter(m=>m.start<time-.0167).pop(),next=marks.find(m=>m.start>time+.0167)
  const key=/Mac/.test(navigator.platform)?'⌘':'Ctrl+'
  return projects.extra({
   File:[['New Project…',()=>window.studioDesktop?window.studioDesktop.newProject():window.open(location.href.split('#')[0]+'#new','_blank','noopener')],['Open Project…','load',key+'O'],['Open Recent · this tab',()=>render(sessionFiles.map(f=>[f.name,()=>loadProject(f)])), '',!sessionFiles.length],['Close Project',()=>$('#homeProject').click()],null,
   ['Save','save',key+'S'],['Save As…',()=>saveNamed(false),key+'Shift+S'],['Save a Copy…',()=>saveNamed(true)],['Revert',()=>loadProject(lastDocument),'',!lastDocument],null,
   ['Import Media…','import',key+'I'],['Import Captions…','readsrt'],['Export…','export',key+'M']],
   Edit:[['Undo','undo',key+'Z',!undo.length],['Redo','redo',key+'Shift+Z',!redo.length],null,['Delete','delete','',!free],['Ripple Delete','ripple','',!free||!isVideo(lane)]],
   Clip:[['Insert','insert',',',!source],['Overwrite','overwrite','.',!source],['Link Audio…','links','',!free||!isVideo(lane)],['Scene Edit Detection…',sceneEditDialog,'',!free||!isVideo(lane)],['Reset Clip','reset','',!free||!isVideo(lane)]],
   Sequence:[['Sequence Settings…',sequenceDialog],null,['Play / Stop','play','Space'],['Add Edit',()=>addEdit(false),key+'K'],['Add Edit to All Tracks',()=>addEdit(true)],['Edit Camera Cuts…',cameraEditDialog,'',mode!=='multicam'||doc.locked.video],['Adjustment Layers…','layers'],['Toggle Orientation','shape']],
   Markers:[['Mark In',()=>$('#markIn').click(),'I',!source],['Mark Out',()=>$('#markOut').click(),'O',!source],['Go to In',()=>src.currentTime=sourceIn,'Shift+I',!source],['Go to Out',()=>src.currentTime=Math.max(0,sourceOut-1/seqFPS()),'Shift+O',!source],['Clear In and Out',()=>$('#clearMarks').click(),'',!source],null,
   ['Add Marker…',()=>cue(false),'M'],['Mark Selection…',()=>cue(true),'',!c],['Previous Marker',()=>seek(prev.start),'',!prev],['Next Marker',()=>seek(next.start),'',!next],['Delete Marker',()=>remove(here),'',!here],['Clear All Markers',()=>remove(),' ',!marks.length],...marks.map(m=>[m.name,()=>seek(m.start),tc(m.start)])],
   'Graphics and Titles':[['New Title','add'],['New Caption','addsub'],['Graphics','graphics'],['Captions','captions']],
   View:[['Zoom In',()=>zoomSequence(zoom+.5)],['Zoom Out',()=>zoomSequence(zoom-.5)],['Safe Guides','guides'],['Maximize Preview','full']],
   Window:modes.map(m=>[m,m.toLowerCase()]),
   Help:[['Keyboard Shortcuts…','help']]
  },render)
 }
 window.studioDesktop?.onCommand((group,label)=>{
  if(busy()||dialog.open)return
  if(!$('#welcome').hidden){
   if(label==='Open Project…')$('#startOpen').click()
   return
  }
  const row=groups()[group]?.find(r=>r&&r[0]===label)
  if(!row||row[3])return toast('Command unavailable for this selection.')
  if(row[4]||label.startsWith('Open Recent')){
   const b=[...bar.children].find(b=>b.textContent===group)
   b.click()
  }
  if(typeof row[1]==='string')action(row[1]);else row[1]()
 })
 let anchor
 function render(rows){
  menu.replaceChildren()
  for(const row of rows){
   if(!row){menu.append(document.createElement('hr'));continue}
   const [label,run,shortcut,disabled,submenu]=row,b=document.createElement('button')
   b.textContent=label;b.title=label;b.disabled=!!disabled;b.setAttribute('role','menuitem')
   if(shortcut){const k=document.createElement('small');k.textContent=shortcut;b.append(k)}
   b.onclick=()=>{if(!submenu&&label!=='Open Recent · this tab')menu.hidePopover();if(!busy())typeof run==='string'?action(run):run()}
   menu.append(b)
  }
 }
 for(const name of Object.keys(groups())){
  const b=document.createElement('button');b.textContent=name;bar.append(b);b.setAttribute('aria-haspopup','menu')
  b.onclick=()=>{
   if(busy())return
   anchor=b;render(groups()[name])
   const box=b.getBoundingClientRect()
   menu.style.top=box.bottom+'px';menu.style.left=Math.max(0,Math.min(box.left,innerWidth-284))+'px'
   menu.showPopover();b.setAttribute('aria-expanded','true')
  }
 }
 menu.addEventListener('beforetoggle',e=>{if(e.newState==='closed')anchor?.setAttribute('aria-expanded','false')})
 window.addEventListener('keydown',e=>{
  if(bar.hidden||busy()||dialog.open||e.isComposing||e.target.closest('input,textarea,select,[contenteditable=true]'))return
  const k=e.key.toLowerCase(),mod=e.metaKey||e.ctrlKey
  if(menu.matches(':popover-open')){
   const opts=[...menu.querySelectorAll('button:enabled')]
   if(k==='arrowdown'||k==='arrowup'){
    e.preventDefault();const i=opts.indexOf(document.activeElement)
    opts[(i+(k==='arrowdown'?1:i<0?0:-1)+opts.length)%opts.length]?.focus()
   }
   e.stopImmediatePropagation();return
  }
  const run=mod?({i:()=>action('import'),m:()=>action('export'),s:e.shiftKey?()=>saveNamed(false):null})[k]:!e.altKey&&({m:()=>cue(false),i:e.shiftKey&&src.duration?()=>src.currentTime=sourceIn:null,o:e.shiftKey&&src.duration?()=>src.currentTime=Math.max(0,sourceOut-1/seqFPS()):null})[k]
  if(run){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)run()}
 },true)
})()
