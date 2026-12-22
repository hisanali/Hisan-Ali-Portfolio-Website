'use strict';
// File permissions stay in this session. The document retains a portable preview.
const imageHandles=new Map();
const imageTypes=['image/png','image/jpeg','image/webp'];
function imageError(err){
 if(err.name!=='AbortError')$('hint').textContent=err.message||'Image unavailable. Relink the source file.';
}
function pickImage(target,linked){
 const input=document.createElement('input');input.type='file';input.accept=imageTypes.join(',');
 input.onchange=()=>placeRaster(input.files[0],target,linked);
 input.click();
}
async function chooseLinked(target=null,update=false){
 const doc=svg;
 if(!window.showOpenFilePicker)return pickImage(target,true);
 try{
  let handle=update&&imageHandles.get(target.dataset.linked);
  if(!handle){
   [handle]=await window.showOpenFilePicker({types:[{description:'Raster image',accept:{'image/png':['.png'],'image/jpeg':['.jpg','.jpeg'],'image/webp':['.webp']}}]});
  }
  const file=await handle.getFile();
  if(doc===svg)await placeRaster(file,target,true,handle);
 }catch(error){imageError(error)}
}
$('traceFile').onchange=e=>{
 const file=e.target.files[0];e.target.value='';if(file)placeRaster(file,null,false);
};
function setRasterURL(n,url){
 n.removeAttribute('href');
 n.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);
}
function cropRaster(n,img,rect){
 const [x,y,w,h]=rect;
 const old=JSON.parse(n.dataset.crop||'[0,0,1,1]');
 const width=n.width.baseVal.value/old[2],height=n.height.baseVal.value/old[3];
 let url=img.src;
 if(w!==1||h!==1){
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w*img.width));canvas.height=Math.max(1,Math.round(h*img.height));
  canvas.getContext('2d').drawImage(img,x*img.width,y*img.height,w*img.width,h*img.height,0,0,canvas.width,canvas.height);
  url=canvas.toDataURL('image/png');
  if(url==='data:,')throw Error('Image too large to crop.');
  n.dataset.original=img.src;n.dataset.crop=JSON.stringify(rect);
 }else{delete n.dataset.original;delete n.dataset.crop}
 attrs(n,{x:n.x.baseVal.value+(x-old[0])*width,y:n.y.baseVal.value+(y-old[1])*height,width:w*width,height:h*height});
 setRasterURL(n,url);
}
async function placeRaster(file,target,linked,handle){
 const doc=svg;
 try{
  if(!imageTypes.includes(file.type))throw Error('Choose a PNG, JPEG or WebP image.');
  const url=await new Promise((resolve,reject)=>{
   const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file);
  });
  const img=new Image();img.src=url;await img.decode();
  if(svg!==doc||target&&(!svg.contains(target)||layerBlocked(target)))return;
  setTool('select');
  const before=snapshot(),n=target||document.createElementNS(ns,'image');
  if(!target){
   const b=board(),k=Math.min(b.w*.85/img.width,b.h*.85/img.height,1);
   attrs(n,{x:b.x+(b.w-img.width*k)/2,y:b.y+(b.h-img.height*k)/2,width:img.width*k,height:img.height*k});
   appendToLayer(n);
  }
  cropRaster(n,img,JSON.parse(n.dataset.crop||'[0,0,1,1]'));
  delete n.dataset.pdfMesh;
  n.setAttribute('preserveAspectRatio','none');
  n.dataset.fileName=file.name;n.dataset.pixels=img.width+' × '+img.height;n.dataset.modified=file.lastModified;
  if(linked){
   n.dataset.linked=crypto.randomUUID();
   if(handle)imageHandles.set(n.dataset.linked,handle);
  }else delete n.dataset.linked;
  select(n);remember(before);
  if($('links').hidden)showPanel('properties');
 }catch(error){imageError(error)}
}
async function cropDialog(n){
 const img=new Image();img.src=n.dataset.original||n.href.baseVal;
 try{await img.decode()}catch(error){imageError(error);return}
 if(!svg.contains(n)||modal.open)return;
 const root=document.createElement('div');root.className='cropStudio';
 root.innerHTML='<canvas aria-label="Crop preview"></canvas><div class="gradModes"></div><output></output><div class="gradFooter"></div>';
 const [canvas,modes,status,footer]=root.children;
 const k=Math.min(1,960/img.width,740/img.height);
 canvas.width=Math.max(1,Math.round(img.width*k));canvas.height=Math.max(1,Math.round(img.height*k));
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 let rect=JSON.parse(n.dataset.crop||'[0,0,1,1]'),start;
 function draw(){
  const [x,y,w,h]=rect;
  ctx.clearRect(0,0,W,H);ctx.drawImage(img,0,0,W,H);
  ctx.fillStyle='#111927aa';ctx.beginPath();ctx.rect(0,0,W,H);ctx.rect(x*W,y*H,w*W,h*H);ctx.fill('evenodd');
  ctx.strokeStyle='white';ctx.lineWidth=2;ctx.strokeRect(x*W,y*H,w*W,h*H);
  status.textContent=Math.round(w*img.width)+' × '+Math.round(h*img.height)+' px · Drag to crop';
 }
 const point=e=>{const b=canvas.getBoundingClientRect();return [clamp((e.clientX-b.left)/b.width,0,1),clamp((e.clientY-b.top)/b.height,0,1)]};
 canvas.onpointerdown=e=>{start=point(e);canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return;
  const [a,b]=start,[x,y]=point(e),w=Math.abs(x-a),h=Math.abs(y-b);
  if(w*img.width>=1&&h*img.height>=1){rect=[Math.min(a,x),Math.min(b,y),w,h];draw()}
 };
 for(const [label,ratio] of [['Full',img.width/img.height],['1:1',1],['4:5',.8],['16:9',16/9]])modes.append(btn(label,()=>{
  const r=ratio*img.height/img.width,w=Math.min(1,r),h=Math.min(1,1/r);
  rect=label==='Full'?[0,0,1,1]:[(1-w)/2,(1-h)/2,w,h];draw();
 }));
 footer.append(btn('Cancel',()=>modal.close()),btn('Apply crop',()=>{
  const before=snapshot();
  try{cropRaster(n,img,rect);modal.close();select(n);remember(before)}catch(error){status.textContent=error.message}
 }));
 dialog('Crop Image',root);draw();
}
function renderLinks(){
 const panel=$('links'),actions=$('imageActions');
 const image=picked.length===1&&selected?.localName==='image'?selected:null;
 actions.hidden=!image;actions.replaceChildren();
 if(image?.dataset.pdfMesh)actions.append(btn('Edit Mesh…',()=>editPDFMesh(image)),btn('Edit on canvas',()=>canvasGradient(image)));
 else if(image)actions.append(btn('Crop Image…',()=>cropDialog(image)),btn('Links',()=>showPanel('links')));
 if(panel.hidden)return;
 const scroll=panel.scrollTop;
 const tools=document.createElement('div');tools.className='linkActions';
 tools.append(btn('Place linked…',()=>chooseLinked()),btn('Embed new…',()=>$('traceFile').click()));
 tools.append(btn('Embed all',()=>{
  const targets=[...svg.querySelectorAll('image[data-linked]')].filter(n=>!layerBlocked(n));
  if(!targets.length)return;
  const before=snapshot();for(const n of targets)delete n.dataset.linked;
  remember(before);renderLinks();
 }));
 panel.replaceChildren(tools);
 const images=[...svg.querySelectorAll('image')].filter(n=>!n.closest('defs,mask,pattern,clipPath'));
 if(!images.length)panel.append('Place a PNG, JPEG or WebP image.');
 for(const n of images){
  const linked=n.dataset.linked,locked=layerBlocked(n),row=document.createElement('div');
  row.className='linkItem';row.classList.toggle('current',n===image);
  const name=n.dataset.fileName||'Image',b=btn(name,()=>{clearIsolation();setTool('select');select(n)});
  const thumb=new Image();thumb.src=n.href.baseVal;thumb.alt='';b.prepend(thumb);b.disabled=locked;
  const note=document.createElement('small');
  note.textContent=(locked?'Locked or hidden':linked?imageHandles.has(linked)?'Linked':'Relink to update':'Embedded')+' · '+(n.dataset.pixels||'')+(n.dataset.crop?' · Cropped':'');
  if(!locked&&linked&&imageHandles.has(linked)){
   const check=async()=>{
    try{
     const file=await imageHandles.get(linked).getFile();
     if(file.lastModified!==+n.dataset.modified)note.textContent='Modified · Update available';
    }catch{note.textContent='Source unavailable · Relink to update'}
   };
   check();
  }
  const buttons=document.createElement('div');buttons.className='linkActions';
  if(!locked){
   if(n.dataset.pdfMesh)buttons.append(btn('Edit Mesh…',()=>editPDFMesh(n)));else buttons.append(btn('Relink…',()=>chooseLinked(n)),btn('Crop…',()=>cropDialog(n)));
   if(linked){
    if(imageHandles.has(linked))buttons.append(btn('Update',()=>chooseLinked(n,true)));
    buttons.append(btn('Embed',()=>{const before=snapshot();delete n.dataset.linked;remember(before)}));
   }else if(!n.dataset.pdfMesh)buttons.append(btn('Replace…',()=>pickImage(n,false)),btn('Unembed…',()=>unembedImage(n)));
  }
  row.append(b,note,buttons);panel.append(row);
 }
 panel.scrollTop=scroll;
}

window.addEventListener('focus',()=>{if(svg&&!$('links').hidden)renderLinks()});

async function unembedImage(n){
 const doc=svg,source=n.dataset.original||n.href.baseVal;
 if(layerBlocked(n)||n.dataset.linked||n.dataset.pdfMesh)return;
 try{
  const mime=/^data:(image\/(?:png|jpeg|webp));base64,/i.exec(source)?.[1].toLowerCase();
  if(!mime)throw Error('Only embedded PNG, JPEG and WebP originals can be extracted.');
  const ext=mime==='image/jpeg'?'jpg':mime.slice(6);
  const name=(n.dataset.fileName||'Image').replace(/\.[^.]+$/,'').replace(/[\\/:]/g,'_')+'.'+ext;
  if(!window.showSaveFilePicker){
   const a=document.createElement('a');a.download=name;a.href=source;a.click();
   $('hint').textContent='Original downloaded. Choose Relink to connect the saved file.';return;
  }
  const handle=await window.showSaveFilePicker({suggestedName:name,types:[{description:'Original image',accept:{[mime]:['.'+ext]}}]});
  const bytes=Uint8Array.from(atob(source.slice(source.indexOf(',')+1)),c=>c.charCodeAt(0));
  const stream=await handle.createWritable();
  try{await stream.write(bytes);await stream.close()}catch(e){await stream.abort().catch(()=>{});throw e}
  const file=await handle.getFile();
  if(doc!==svg||!svg.contains(n)||layerBlocked(n)||n.dataset.linked||source!==(n.dataset.original||n.href.baseVal))return;
  const before=snapshot();
  n.dataset.linked=crypto.randomUUID();imageHandles.set(n.dataset.linked,handle);
  n.dataset.fileName=file.name;n.dataset.modified=file.lastModified;
  remember(before);renderLinks();
 }catch(e){imageError(e)}
}
