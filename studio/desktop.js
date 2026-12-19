let saving=null,pendingSave=null
window.studioDesktop?.onSave(state=>{
 if(state==='completed'&&pendingSave){
  const {file,kind,name}=pendingSave
  rememberProject(file,kind!=='copy')
  if(kind==='as')setProjectName(name)
  if(kind!=='copy'&&saving===JSON.stringify(doc))dirty=false
 }
 pendingSave=null
 saving=null
 toast(state==='completed'?'Portable project saved.':'Project was not saved.')
})
async function savePortable(label=projectLabel(),kind="save",used=null){
 if(saving||opening)return toast('Finish the current save first.')
 try{
  stop()
  if([...assets.values()].some(a=>a.offline))return toast('Link offline media before saving a portable project.')
  const copy=structuredClone(doc),files=new Map()
  for(const [name,a] of assets)if(a.local&&!a.offline&&(!used||used.has(name)))files.set(name,{file:a.original,kind:a.v?'video':'audio'})
  toast('Preparing portable project…')
  saving=JSON.stringify(copy)
  const name=label.replace(/[\\/:*?"<>|]/g,'-')
  const blob=await Portable.pack(copy,files)
  if(window.studioDesktop)pendingSave={file:new File([blob],name+'.studioport'),kind,name}
  download(blob,name+'.studioport')
  if(!window.studioDesktop){
   const saved=new File([blob],name+'.studioport')
   rememberProject(saved,kind!=='copy')
   if(kind==='as')setProjectName(name)
  }
  if(!window.studioDesktop){
   if(kind!=='copy'&&saving===JSON.stringify(doc))dirty=false
   saving=null
   toast('Download requested. Check your browser downloads.')
  }else toast('Choose where to save your project and media.')
 }catch(e){saving=null;toast(e.message)}
}
async function readVideo(file){
 const url=URL.createObjectURL(file),v=document.createElement('video')
 try{
  v.muted=true;v.playsInline=true
  await new Promise((ok,bad)=>{v.onloadeddata=ok;v.onerror=()=>bad(Error('Cannot decode '+file.name));v.src=url})
  if(!Number.isFinite(v.duration)||!v.videoWidth)throw Error('Invalid video '+file.name)
  // Wait for a decoded interior frame before making the Project thumbnail.
  if(v.duration>.1)await new Promise(resolve=>{
   const done=()=>{clearTimeout(timer);v.removeEventListener('seeked',done);resolve()}
   const timer=setTimeout(done,1000)
   v.addEventListener('seeked',done)
   v.currentTime=Math.min(.35,v.duration/3)
  })
  const c=document.createElement('canvas');c.width=300;c.height=169;c.getContext('2d').drawImage(v,0,0,300,169)
  v.onloadeddata=v.onerror=null
  addVideo(file.name,url,c.toDataURL('image/jpeg'),v)
  Object.assign(assets.get(file.name),{local:true,original:file,length:v.duration})
 }catch(e){v.removeAttribute('src');v.load();URL.revokeObjectURL(url);throw e}
}
// Timeline JSON references original files by name. Ask before reading any local media.
function locateMedia(names){
 return new Promise((resolve,reject)=>{
  const found=new Map()
  popup('Locate original media','<p>This timeline needs the original files. Select them by filename.</p><p id="needed" style="overflow-wrap:anywhere"></p><input hidden type="file" multiple id="relinkFiles"><button class="mini" id="locate">Choose files</button>')
  const list=()=>{const left=names.filter(n=>!found.has(n));$('#needed').textContent=left.slice(0,4).join(', ')+(left.length>4?' and '+(left.length-4)+' more':'')}
  list()
  dialog.addEventListener('close',()=>found.size===names.length?resolve(found):reject(Error('Opening cancelled. Original media is required.')),{once:true})
  $('#locate').onclick=()=>$('#relinkFiles').click()
  $('#relinkFiles').onchange=e=>{
   for(const file of e.target.files)if(names.includes(file.name))found.set(file.name,file)
   e.target.value=''
   if(found.size===names.length)dialog.close()
   else list()
  }
 })
}
let opening=false
async function loadProject(file){
 if(opening||saving||recording||delivering)return toast('Finish the current operation first.')
 if(dirty&&!confirm('Open another project and discard unsaved changes?'))return
 const status=$('#startStatus'),start=!$('#welcome').hidden
 const previous={doc,time,lane,idx,mode,selectedAsset}
 const oldNames=new Set(assets.keys())
 const ui=start?$$('#welcome button'):$$('body>main,body>header,body>footer')
 opening=true
 for(const el of ui)el.inert=true
 status.textContent='Opening '+file.name+'…'
 try{
  stop()
  const portable=/\.studioport$/i.test(file.name)
  const {project:d,files}=portable?await Portable.unpack(file):{project:JSON.parse(await file.text()),files:new Map()}
  if(!d||!['video','title','sub','a','b'].every(k=>Array.isArray(d[k])))throw Error('Choose a Cinenvo project (.studioport or .web.json).')
  const used=new Set(files.keys())
  for(const t of editRows(d))for(const clip of d[t]){
   used.add(clip.file)
   for(const part of clip.nest||[])used.add(part.file)
  }
  for(const [name,{file,kind}] of files){
   if(assets.has(name)){
    const old=assets.get(name)
    if((old.v?'video':'audio')===kind&&await Portable.sameMedia(old.original,file))continue
    throw Error('Different media with the same name. Open in a new window.')
   }
   if(kind==='video')await readVideo(file)
   else await importSound(file)
  }
  loadExamples(used)
  const missing=[...used].filter(name=>name&&!assets.has(name))
  if(missing.length){
   const originals=await locateMedia(missing)
   for(const [name,source] of originals){
    if(soundRows(d).some(t=>d[t].some(c=>c.file===name)))await importSound(source)
    else await readVideo(source)
   }
  }
  validateProject(d)
  await prepareOverlays(d)
  if(usesPerson(d))await preparePerson()
  doc=d;lane='video';idx=0;seek(0);switchMode('edit')
  for(const name of oldNames)if(!used.has(name))releaseAsset(name)
  selectedAsset=doc.video[0]?.file||assets.keys().next().value||''
  sourceName='';$('#original').removeAttribute('src');$('#original').load()
  $('#srcTitle').textContent='Source: (no clips)'
  $('#find').value=''
  refreshAngles();loadSource(selectedAsset)
  setProjectName(file.name.replace(/\.(studioport|web\.json|json)$/i,''))
  undo=[];redo=[];dirty=false;jobs.length=0
  draw();showEditor();projects.reset();rememberProject(file,true);toast('Project opened')
 }catch(e){
  ;({doc,time,lane,idx,mode,selectedAsset}=previous)
  for(const name of [...assets.keys()])if(!oldNames.has(name))releaseAsset(name)
  const message=e instanceof SyntaxError?'Invalid project file. Choose a Cinenvo project.':e.message||'Unable to open project'
  status.textContent=message
  if(!start)toast(message)
  draw()
 }finally{opening=false;for(const el of ui)el.inert=false}
}
function releaseAsset(name){
 const a=assets.get(name),el=a.v||a.audio
 el.pause()
 if(el.src.startsWith('blob:'))URL.revokeObjectURL(el.src)
 if(a.audio&&a.local)delete waves[name]
 assets.delete(name)
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
