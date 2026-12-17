// STUDIO01 | little-endian uint32 manifest length | UTF-8 JSON | media bytes
const Portable=(()=>{
 const magic='STUDIO01',maxHeader=16*1024*1024,chunk=8*1024*1024
 async function hashes(blob){
  const result=[]
  for(let offset=0;offset<blob.size;offset+=chunk){
   const data=await blob.slice(offset,offset+chunk).arrayBuffer()
   const digest=await crypto.subtle.digest('SHA-256',data)
   result.push(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''))
  }
  return result
 }
 function checkName(name){
  if(typeof name!=='string'||!name||/[\\/\x00-\x1f]/.test(name)||['.','..','__proto__','constructor','prototype'].includes(name))throw Error('Invalid media name')
 }
 async function pack(project,files){
  const media=[],parts=[]
  for(const [name,{file,kind}] of files){
   checkName(name)
   if(!file?.size||!['audio','video'].includes(kind))throw Error('Missing media '+name)
   media.push({name,kind,type:file.type,size:file.size,hashes:await hashes(file)})
   parts.push(file)
  }
  const json=new TextEncoder().encode(JSON.stringify({project,media}))
  if(json.length>maxHeader)throw Error('Project manifest is too large')
  const length=new DataView(new ArrayBuffer(4))
  length.setUint32(0,json.length,true)
  return new Blob([magic,length,json,...parts],{type:'application/octet-stream'})
 }
 async function unpack(blob){
  const head=await blob.slice(0,12).arrayBuffer()
  if(head.byteLength!==12||new TextDecoder().decode(head.slice(0,8))!==magic)throw Error('Unknown portable project')
  const size=new DataView(head).getUint32(8,true)
  let offset=12+size
  if(size>maxHeader||offset>blob.size)throw Error('Invalid manifest size')
  const {project,media}=JSON.parse(await blob.slice(12,offset).text())
  if(!project||!Array.isArray(media)||media.length>10000)throw Error('Invalid manifest')
  const files=new Map()
  for(const m of media){
   checkName(m.name)
   if(files.has(m.name)||!['video','audio'].includes(m.kind)||!Number.isSafeInteger(m.size)||m.size<=0||m.size>blob.size-offset)throw Error('Invalid media entry')
   const file=new File([blob.slice(offset,offset+m.size)],m.name,{type:m.type})
   if(JSON.stringify(await hashes(file))!==JSON.stringify(m.hashes))throw Error('Damaged media: '+m.name)
   files.set(m.name,{file,kind:m.kind})
   offset+=m.size
  }
  if(offset!==blob.size)throw Error('Unexpected project data')
  return {project,files}
 }
 async function sameMedia(a,b){
  if(!a||a.size!==b.size)return false
  return JSON.stringify(await hashes(a))===JSON.stringify(await hashes(b))
 }
 return {pack,unpack,sameMedia,hashes}
})()
if(typeof module!=='undefined')module.exports=Portable
