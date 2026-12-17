let saving=null
window.studioDesktop?.onSave(state=>{
 if(state==='completed'&&saving===JSON.stringify(doc))dirty=false
 saving=null
 toast(state==='completed'?'Portable project saved.':'Project was not saved.')
})
async function savePortable(){
 if(saving)return toast('Finish the current save first.')
 try{
  stop()
  const copy=structuredClone(doc),files=new Map()
  for(const [name,a] of assets)if(a.local)files.set(name,{file:a.original,kind:a.v?'video':'audio'})
  toast('Preparing portable project…')
  saving=JSON.stringify(copy)
  download(await Portable.pack(copy,files),'Edit.studioport')
  toast('Choose where to save your project and media.')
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
async function loadProject(file){
 const added=[]
 try{
  stop()
  const portable=/\.studioport$/i.test(file.name)
  const {project:d,files}=portable?await Portable.unpack(file):{project:JSON.parse(await file.text()),files:new Map()}

  for(const [name,{file,kind}] of files){
   if(assets.has(name)){
    const old=assets.get(name)
    if((old.v?'video':'audio')===kind&&await Portable.sameMedia(old.original,file))continue
    throw Error('Different media with the same name. Open in a new window.')
   }
   if(kind==='video')await readVideo(file)
   else await importSound(file)
   added.push(name)
  }
  validateProject(d)
  await prepareOverlays(d)
  if(usesPerson(d))await preparePerson()
  mark();doc=d;lane='video';idx=0;seek(0);switchMode('edit')
  $('#project').textContent=file.name.replace(/\.(studioport|web.json|json)$/i,'')
  toast('Project opened')
 }catch(e){
  for(const name of added){
   const a=assets.get(name)
   URL.revokeObjectURL((a.v||a.audio).src)
   if(a.audio)delete waves[name]
   assets.delete(name)
  }
  selectedAsset='Summit';bin();toast(e.message||'Unable to open project')
 }
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
