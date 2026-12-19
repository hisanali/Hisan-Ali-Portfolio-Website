'use strict'
const projects=(()=>{
 let folder=[],recent=[],split=Object.create(null)
 const media=()=>assets.get(selectedAsset)
 function filePicker(accept,folderMode,fn){
  const el=document.createElement('input')
  el.type='file';el.accept=accept;el.multiple=folderMode;el.webkitdirectory=folderMode
  el.onchange=()=>{if(el.files.length)fn([...el.files])}
  el.click()
 }
 function panel(title,files,fn){
  popup(title,'<div id="projectRows"></div>')
  for(const f of files){
   const b=document.createElement('button')
   b.textContent=f.webkitRelativePath||f.name;b.className='mini'
   b.onclick=()=>{dialog.close();fn(f)}
   $('#projectRows').append(b)
  }
 }
 function production(){
  filePicker('',true,files=>{
   const rows=files.filter(f=>/\.(studioport|web\.json)$/i.test(f.name))
   if(!rows.length)return toast('No portable or web projects found.')
   folder=rows;panel('Production folder',rows,loadProject)
  })
 }
 function browser(){
  filePicker('',true,files=>{
   const rows=files.filter(f=>/^(video|audio)\//.test(f.type))
   if(!rows.length)return toast('No audio or video files found.')
   panel('Media Browser',rows,importFile)
  })
 }
 function importFile(file){
  const dt=new DataTransfer()
  dt.items.add(file);$('#files').files=dt.files
  $('#files').dispatchEvent(new Event('change'))
 }
 function remember(f){recent=[f,...recent.filter(x=>x.name!==f.name)].slice(0,8)}
 function properties(){
  const a=media()
  const info=[selectedAsset,a.v?a.v.videoWidth+' × '+a.v.videoHeight:'Audio',tc(a.length),a.original?.type,a.original?Math.ceil(a.original.size/1024)+' KB':'Bundled media']
  popup('Media File Properties',info.filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join(''))
 }
 function manager(){
  const used=new Set(editRows().flatMap(t=>doc[t].flatMap(c=>[c.file,...(c.nest||[]).map(x=>x.file)])))
  popup('Project Manager','<p>'+esc(projectLabel())+' · '+tc(duration())+' · '+assets.size+' media files</p><div id="projectRows"></div><button class="mini" id="collect">Collect used media and project</button>')
  for(const [n,a] of assets){
   const row=document.createElement('p')
   row.textContent=n+' · '+(used.has(n)?'In sequence':'Unused')+(a.offline?' · Offline':'')
   $('#projectRows').append(row)
  }
  $('#collect').onclick=()=>{dialog.close();savePortable(projectLabel()+' collected','copy',used)}
 }
 function settings(){
  popup('Project Settings','<form id="config"><p>Sequence · '+(doc.rateLabel||30)+' fps</p><label>Project name <input required maxlength="80"></label><p><select><option>Landscape</option><option>Portrait</option></select></p><button class="primary">Apply</button></form>')
  $('#config input').value=projectLabel();$('#config select').selectedIndex=+!!doc.portrait
  $('#config').onsubmit=e=>{
   e.preventDefault();setProjectName($('#config input').value)
   const portrait=!!$('#config select').selectedIndex
   dialog.close();if(portrait!==!!doc.portrait)action('shape')
  }
 }
 function offline(){
  const a=media()
  if(!confirm('Disconnect '+selectedAsset+' from playback? The original file will stay on disk.'))return
  stop();a.offline=true;dirty=true
  a.v.pause();a.v.removeAttribute('src');a.v.load()
  if(sourceName===selectedAsset){sourceName='';$('#original').removeAttribute('src');$('#original').load()}
  a.src='';a.poster=null;draw();toast('Media offline. Use File → Link Media before export.')
 }
 function link(){
  const n=selectedAsset,a=media()
  filePicker('video/*',false,async ([file])=>{
   if(assets.get(n)!==a)return
   try{
    if(!(await Portable.sameMedia(a.original,file)))return toast('Select the matching original file.')
    if(assets.get(n)!==a)return
    if(a.src.startsWith('blob:'))URL.revokeObjectURL(a.src)
    a.original=file;a.offline=false;a.v.src=a.src=URL.createObjectURL(file)
    sourceName='';loadSource(n);draw();toast('Media linked.')
   }catch(e){toast(e.message)}
  })
 }
 function sourceMark(key){
  const v=$('#original')
  if(key==='in')sourceIn=0
  if(key==='out')sourceOut=v.duration
  if(key==='clip'){
   sourceIn=0;sourceOut=v.duration
   const c=selected()
   if(c?.file===sourceName&&!c.nest&&isVideo(lane)&&!c.speed&&c.offset<v.duration){
    sourceIn=c.offset;sourceOut=Math.min(v.duration,c.offset+c.end-c.start)
   }
  }
  $('#marks').textContent=tc(sourceIn)+' – '+tc(sourceOut)
 }
 function splitRows(jump){
  const v=$('#original'),key=sourceName
  return ['Video In','Video Out','Audio In','Audio Out'].map(label=>[label,()=>{
   if(jump){v.currentTime=split[key][label];return}
   split[key]??={}
   if(label==='Video In'||label==='Video Out'){
    const pos=v.currentTime
    if(label==='Video In'&&pos>=sourceOut||label==='Video Out'&&pos<sourceIn)return toast('In must precede Out.')
    $(label==='Video In'?'#markIn':'#markOut').click()
   }
   split[key][label]=v.currentTime
   toast(label+' · '+tc(v.currentTime))
  },'',jump&&!Number.isFinite(split[key]?.[label])])
 }
 function extra(g,render){
  const a=media(),video=!!(a?.local&&a.v),source=!!$('#original').duration
  g.File.push(null,['Open Production…',production],['Production Projects',()=>panel('Production folder',folder,loadProject),'',!folder.length],['Refresh All Projects…',production,'',!folder.length],['Production Settings…',()=>popup('Production Settings','<p>'+folder.length+' projects · local folder</p><button id="switchFolder" class="mini">Change folder…</button>')||($('#switchFolder').onclick=()=>{dialog.close();production()}),'',!folder.length],['Close Production',()=>{folder=[]},'',!folder.length],
   ['Save as Template…',()=>download(new Blob([JSON.stringify(doc)],{type:'application/json'}),projectLabel()+' template.web.json')],
   ['Project Settings…',settings],['Project Manager…',manager],null,
   ['Import from Media Browser…',browser],['Import Recent File',()=>panel('Import Recent File',recent,importFile),'',!recent.length],
   ['Media File Properties…',properties,'',!a],['Link Media…',link,'',!video],['Make Offline…',offline,'',!video||a.offline])
  if(window.studioDesktop)g.File.push(['Recover Timeline…','recover'])
  g.Markers.splice(2,0,['Mark Clip',()=>sourceMark('clip'),'',!source],['Clear In',()=>sourceMark('in'),'',!source],['Clear Out',()=>sourceMark('out'),'',!source],
   ['Mark Split',()=>render(splitRows(false)),'',!source,true],['Go to Split',()=>render(splitRows(true)),'',!source,true])
  const current=doc.markers?.find(m=>Math.abs(m.start-time)<.5/seqFPS())
  g.Markers.push(null,['Edit Marker…',()=>{
   popup('Edit Marker','<form id="markerEdit"><input maxlength="100" required><button class="primary">Apply</button></form>')
   $('#markerEdit input').value=current.name
   $('#markerEdit').onsubmit=e=>{
    e.preventDefault();const name=$('#markerEdit input').value.trim()
    if(name){mark();current.name=name;dialog.close();timeline()}
   }
  },'',!current])
  g.Clip.push(['Replace Shot…','replace','',!selected()||!isVideo(lane)||doc.locked[lane]],['Trim Back One Frame','trimback','',!selected()],['Trim Forward One Frame','trimnext','',!selected()])
  g.Sequence.push(['Previous Edit',()=>jumpEdit(-1)],['Next Edit',()=>jumpEdit(1)],['Smart Reel…','smartReel','',!assets.size],['Mute Playback','mute'])
  g.View.push(['Project Grid','grid'],['Project List','list'])
  g.Window.push(null,...['Project','Source','Timeline','Program','Properties'].map((name,i)=>['Focus '+name,()=>focusDesk(deskPanels[i]),'Shift+'+(i+1)]))
  return g
 }
 return {extra,remember,reset(){split=Object.create(null)}}
})()
