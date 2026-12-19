'use strict'
// The browser knows media filenames only. Resolve them locally during conform.
const exchangeRates={48:[48,1],100:[100,1],120:[120,1],'23.976':[24000,1001],'24':[24,1],'25':[25,1],'29.97':[30000,1001],'30':[30,1],'50':[50,1],'59.94':[60000,1001],'60':[60,1]}
function handoff(project,format,title,label='30'){
 if(format==='edl')label='30'
 const [num,den]=exchangeRates[label],rate=num/den,base=Math.round(rate)
 const frame=t=>Math.round(t*rate)
 const stamp=f=>[Math.floor(f/base/3600),Math.floor(f/base/60)%60,Math.floor(f/base)%60,f%base].map(x=>String(x).padStart(2,'0')).join(':')
 const scope=format==='edl'?['video']:editRows(project)
 const tracksOut=[],refs=new Map(),changes=new Set()
 if(rate!==30)changes.add('Edit points rounded to the nearest output frame. Verify sync after relinking.')
 const line=t=>String(t).replace(/[\x00-\x1f\x7f]+/g,' ')
 if(project.title.length||project.sub.length)changes.add('Titles and captions omitted. Export captions separately as SRT.')
 if(format==='edl')changes.add('V1 only. Audio and frame dimensions omitted.')
 else changes.add('Edit points and source names only. Audio levels reset. Relink originals by filename.')
 for(const key of scope){
  if(project.off[key]){changes.add('Disabled tracks omitted.');continue}
  const lane=isVideo(key)?pictureIDs.indexOf(key)+1:-soundIDs.indexOf(key)-1,items=[]
  let cursor=0
  for(const c of (project[key]||[]).flatMap(unfold)){
   if(c.anim?.length)changes.add('Transform keys and speed ramps omitted. Render video for accurate timing.')
   const asset=assets.get(c.file)
   if(!asset)throw Error('Missing media')
   const name=asset.local?c.file:c.file+(lane>0?'.mp4':'.m4a')
   if(name!==line(name)||!name.trim()||name.trim()!==name||/[\/\\]/.test(name))throw Error('Check source filenames')
   if(refs.has(name)&&refs.get(name).source!==c.file)throw Error('Two media files have the same name')
   const length=Math.round(asset.length*rate)
   if(!Number.isSafeInteger(length)||length<1)throw Error('Wait for media to load')
   const ref=refs.get(name)||{name,id:refs.size+1,length,source:c.file,video:lane>0}
   refs.set(name,ref)
   let at=frame(c.start),end=frame(c.end),start=frame((c.offset||0)%asset.length)%length
   if(at<cursor||start<0||end<=at||end>=86400*base)throw Error('Check overlapping clips or duration')
   if(c.fx||lane>0&&['scale','brightness','contrast','saturation'].some(k=>c[k]!==100))changes.add(stamp(at)+'   '+name+'   •   Effects, colour or scale omitted.')
   while(at<end){
    const n=Math.min(end-at,length-start)
    items.push({at,n,start,ref,lane})
    if(items.length>10000)throw Error('Too many events')
    at+=n;start=0
    if(at<end)changes.add('Looped sources split into individual edits.')
   }
   cursor=end
  }
  if(items.length)tracksOut.push({lane,items})
 }
 const clips=tracksOut.flatMap(t=>t.items)
 if(!clips.length)throw Error('No enabled media for this format')
 const last=Math.max(...clips.map(c=>c.at+c.n))
 const summary=clips.length+' edits · '+stamp(last)+' · '+label+' fps NDF'
 const report=[line(title),summary,format.toUpperCase(),'','Originals are not embedded. Keep the source files.',...changes].join('\n')
 const url=r=>'file:///Media/'+encodeURIComponent(r.name)
 let output
 if(format==='edl'){
  if(clips.length>999)throw Error('Maximum 999 EDL events')
  const lines=['TITLE: '+line(title),'FCM: NON-DROP FRAME','']
  clips.forEach(({at,start,n,ref},i)=>lines.push(pad(i+1,3)+'  R'+pad(ref.id,7)+' V     C        '+[start,start+n,at,at+n].map(stamp).join(' '),'* FROM CLIP NAME: '+ref.name,''))
  output=lines.join('\r\n')+'\r\n'
 }else if(format==='otio'){
  const rt=value=>({OTIO_SCHEMA:'RationalTime.1',rate,value})
  const range=(f,n)=>({OTIO_SCHEMA:'TimeRange.1',start_time:rt(f),duration:rt(n)})
  const obj=(OTIO_SCHEMA,name,props)=>({OTIO_SCHEMA,name,source_range:null,effects:[],markers:[],metadata:{},enabled:true,...props})
  const ts=tracksOut.map(({lane,items})=>{
   const children=[]
   let p=0
   for(const {at,start,n,ref} of items){
    if(at>p)children.push(obj('Gap.1','',{source_range:range(0,at-p)}))
    const media={OTIO_SCHEMA:'ExternalReference.1',target_url:url(ref),metadata:{},available_range:range(0,ref.length)}
    children.push(obj('Clip.2',ref.name,{source_range:range(start,n),media_references:{DEFAULT_MEDIA:media},active_media_reference_key:'DEFAULT_MEDIA'}))
    p=at+n
   }
   return obj('Track.1',lane>0?'V'+lane:'A'+(-lane),{kind:lane>0?'Video':'Audio',metadata:{studio:{lane}},children})
  })
  output=JSON.stringify({OTIO_SCHEMA:'Timeline.1',name:title,global_start_time:rt(0),metadata:{studio:{wide:!project.portrait}},tracks:obj('Stack.1','tracks',{children:ts})},null,2)
 }else{
  const el=(tag,attrs,content='')=>'<'+tag+Object.entries(attrs).map(([k,v])=>' '+k+'="'+esc(v)+'"').join('')+(content?'>'+content+'</'+tag+'>':'/>')
  const f=n=>(n*den)+'/'+num+'s'
  let resources=el('format',{id:'f0',width:project.portrait?720:1280,height:project.portrait?1280:720,frameDuration:f(1)})
  for(const r of refs.values()){
   const v=assets.get(r.source).v
   const props=r.video?{hasVideo:1}:{hasAudio:1}
   if(v?.videoWidth&&v.videoHeight){
    props.format='f'+r.id
    resources+=el('format',{id:props.format,width:v.videoWidth,height:v.videoHeight,...(!assets.get(r.source).local?{frameDuration:'1/30s'}:{})})
   }
   resources+=el('asset',{id:'r'+r.id,name:r.name,src:url(r),start:'0s',duration:f(r.length),...props})
  }
  const clip=(c,offset,kids='')=>el('asset-clip',{ref:'r'+c.ref.id,name:c.ref.name,start:f(c.start),duration:f(c.n),offset:f(offset),srcEnable:c.lane>0?'video':'audio',...c.lane!==1?{lane:c.lane===2?1:c.lane}:{}},kids)
  let spine='',p=0,i=0
  const connected=clips.filter(c=>c.lane!==1).sort((a,b)=>a.at-b.at)
  function append(end,c){
   if(end<=p)return
   let kids=''
   while(i<connected.length&&connected[i].at<end){const a=connected[i++];kids+=clip(a,a.at-p+(c?.start||0))}
   spine+=c?clip(c,p,kids):el('gap',{start:'0s',offset:f(p),duration:f(end-p)},kids)
   p=end
  }
  for(const c of clips.filter(c=>c.lane===1)){append(c.at);append(c.at+c.n,c)}
  append(last)
  output='<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE fcpxml>\n'+el('fcpxml',{version:'1.7'},el('resources',{},resources)+el('project',{name:title},el('sequence',{format:'f0',duration:f(last),tcStart:'0s',tcFormat:'NDF'},el('spine',{},spine))))
 }
 return {output,report,summary}
}
