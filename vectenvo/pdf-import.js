'use strict';
// PDF.js 6.5.438 packs each painted path into a single draw buffer.
// Reject the entire vector page on unknown operators to avoid partial artwork.
async function recoverPDFPaths(list,viewport,x,ops,page) {
  let s={matrix:new DOMMatrix(viewport.transform),fill:'#000000',stroke:'#000000',width:1,ca:1,CA:1,cap:0,join:0,miter:10};
  const stack=[], paths=[], names=Object.fromEntries(Object.entries(ops).map(([name,id])=>[id,name]));
  const node=(tag,values={})=>{const n=document.createElementNS(ns,tag);attrs(n,values);return n};
  const offset=new DOMMatrix().translate(x,0);
  const defs=node('defs');
  const id=()=> 'pdf-'+crypto.randomUUID();
  const world=()=>offset.multiply(s.matrix);
  const resource=key=>new Promise(resolve=>{
    const timer=setTimeout(()=>resolve(null),5000);
    (key.startsWith('g_')?page.commonObjs:page.objs).get(key,v=>{clearTimeout(timer);resolve(v)});
  });
  function draw(data) {
    let d='';
    for(let j=0;j<data.length;) {
      const op=data[j++],count=[2,2,6,4,0][op];
      if(count===undefined || j+count>data.length)return;
      d+='MLCQZ'[op]+data.slice(j,j+count).join(' ');j+=count;
    }
    return d;
  }
  const groups=[];
  let count=0;
  function append(n) {
    if(++count>20000)throw Error('Too many PDF objects');
    if(groups.length)groups.at(-1).append(n);
    else paths.push(n);
  }
  function addClip(d,rule,matrix) {
    s.clips=[...(s.clips||[]),{d,rule,matrix}];
    if(s.clips.length>32)throw Error('Too many nested clips');
  }
  function clipBox(box,matrix) {
    const [l,t,r,b]=box;
    addClip('M'+l+' '+t+'H'+r+'V'+b+'H'+l+'Z','nonzero',matrix);
  }
  function emit(n,matrix) {
    if(s.blend)n.style.mixBlendMode=s.blend;
    n.setAttribute('transform',matrix.toString());
    let wrapped=false;
    for(const item of s.clips||[]) {
      if(wrapped) {
        const wrapper=node('g');
        wrapper.append(n);n=wrapper;matrix=new DOMMatrix();
      }
      wrapped=true;
      const clip=node('clipPath',{id:id()});
      clip.append(node('path',{d:item.d,'clip-rule':item.rule,transform:matrix.inverse().multiply(item.matrix).toString()}));
      defs.append(clip);n.setAttribute('clip-path','url(#'+clip.id+')');
    }
    append(n);
  }
  const faces=new Map();
  let textItems,ti=0;
  if(list.fnArray.includes(ops.showText)) {
    const text=await page.getTextContent();
    textItems=text.items.filter(item=>item.str);
    if(textItems.length!==list.fnArray.filter(op=>op===ops.showText).length)return;
    for(const item of textItems)item.family=text.styles[item.fontName]?.fontFamily;
  }
  for(let i=0;i<list.fnArray.length;i++) {
    const a=list.argsArray[i];
    switch(names[list.fnArray[i]]) {
      case 'beginGroup': {
        const group=a[0];
        if(group.smask||group.knockout||group.hasSoftMask||!group.isolated)return;
        stack.push({...s});
        const layer=node('g',{opacity:s.ca,style:'isolation:isolate'});
        if(s.blend)layer.style.mixBlendMode=s.blend;
        s.blend=null;append(layer);groups.push(layer);
        s.ca=s.CA=1;
        if(group.bbox)clipBox(group.bbox,group.matrix?world().multiply(new DOMMatrix(group.matrix)):world());
        break;
      }
      case 'endGroup':
        if(!groups.length||!stack.length)return;
        groups.pop();s=stack.pop();break;
      case 'paintFormXObjectBegin':
        stack.push({...s});
        if(a[0])s.matrix=s.matrix.multiply(new DOMMatrix(a[0]));
        if(a[1])clipBox(a[1],world());
        break;
      case 'paintFormXObjectEnd':
        if(!stack.length)return;
        s=stack.pop();break;
      case 'save': stack.push({...s});break;
      case 'restore': if(!stack.length)return; s=stack.pop();break;
      case 'transform': s.matrix=s.matrix.multiply(new DOMMatrix(a));break;
      case 'setFillRGBColor': s.fill=a[0];break;
      case 'setStrokeRGBColor': s.stroke=a[0];break;
      case 'setLineWidth': s.width=a[0];break;
      case 'setLineCap': s.cap=a[0];break;
      case 'setLineJoin': s.join=a[0];break;
      case 'setMiterLimit': s.miter=a[0];break;
      case 'setGState':
        for(const [key,value] of a[0]) {
          if(key==='SMask' && value===false)continue;
          if(key==='BM' && ['source-over','multiply','screen','overlay','darken','lighten','difference','exclusion'].includes(value)){
            s.blend=value==='source-over'?null:value;continue;
          }
          if(!['ca','CA'].includes(key) || !Number.isFinite(value))return;
          s[key]=value;
        }
        break;
      case 'dependency': case 'beginText': case 'endText': case 'setFont':
      case 'setTextMatrix': case 'moveText': case 'setLeading': case 'nextLine':break;
      case 'showText': {
        const item=textItems[ti++];
        if(item.dir!=='ltr'||a[0].filter(g=>typeof g==='object').map(g=>g.unicode).join('')!==item.str)return;
        const t=new DOMMatrix(item.transform),size=Math.hypot(t.c,t.d);
        if(!size)return;
        const n=node('text',{x:0,y:0,fill:s.fill,'fill-opacity':s.ca,'font-size':size,'font-family':item.family||'sans-serif'});
        const font=await resource(item.fontName);
        const face=(font?.name||'').replace(/^[A-Z]{6}\+/,'');
        const family=face.split(/[-,]/)[0];
        if(/^[a-zA-Z0-9 ]+$/.test(family)) {
          const fallback=family==='Times'?'Times New Roman, serif':family==='Courier'?'Courier New, monospace':item.family;
          n.setAttribute('font-family',family+', '+(fallback||'sans-serif'));
        }
        if(/bold|black|heavy/i.test(face))n.setAttribute('font-weight','700');
        if(/italic|oblique/i.test(face))n.setAttribute('font-style','italic');
        if(font?.data){
          if(!faces.has(item.fontName))faces.set(item.fontName,{bytes:font.data,glyphs:[],nodes:[]});
          const f=faces.get(item.fontName);
          for(const glyph of a[0])if(typeof glyph==='object')f.glyphs.push(glyph);
          f.nodes.push(n);
        }
        // PDF.js measures the run in page units. The text matrix already
        // applies horizontal scaling, so store the advance in local units.
        const advance=item.width*size/Math.hypot(t.a,t.b);
        if(Number.isFinite(advance)&&advance>0)attrs(n,{textLength:advance,lengthAdjust:'spacingAndGlyphs','data-pdf-advance':'true'});
        n.textContent=item.str;
        emit(n,offset.multiply(new DOMMatrix(viewport.transform)).multiply(t).scale(1/size,-1/size));
        break;
      }
      case 'paintImageXObject': case 'paintInlineImageXObject': {
        const img=typeof a[0]==='string'?await resource(a[0]):a[0];
        if(!img || img.width*img.height>32000000)return;
        const canvas=document.createElement('canvas');
        canvas.width=img.width;canvas.height=img.height;
        const ctx=canvas.getContext('2d');
        if(img.bitmap)ctx.drawImage(img.bitmap,0,0);
        else if(img.kind===2||img.kind===3) {
          const pixels=ctx.createImageData(img.width,img.height);
          if(img.kind===3)pixels.data.set(img.data);
          else for(let j=0,k=0;j<img.data.length;){pixels.data[k++]=img.data[j++];pixels.data[k++]=img.data[j++];pixels.data[k++]=img.data[j++];pixels.data[k++]=255}
          ctx.putImageData(pixels,0,0);
        } else return;
        const href=canvas.toDataURL();
        if(href==='data:,')return;
        emit(node('image',{href,width:img.width,height:img.height,opacity:s.ca,'data-pixels':img.width+' × '+img.height}),
          world().translate(0,1).scale(1/img.width,-1/img.height));
        canvas.width=canvas.height=0;break;
      }
      case 'shadingFill': {
        const ir=await resource(a[0]);
        if(ir?.[0]==='Mesh'){
          const mesh=pdfMeshImage(ir,world());
          if(!mesh)return;
          const model=meshModel(ir);if(model)mesh['data-pdf-mesh']=JSON.stringify(model);
          emit(node('image',{...mesh,opacity:s.ca}),world());break;
        }
        if(ir?.[0]!=='RadialAxial'||ir[2])return;
        const [,type,,stops,[x1,y1],[x2,y2],,r]=ir;
        const g=type==='axial'?node('linearGradient',{x1,y1,x2,y2}):node('radialGradient',{fx:x1,fy:y1,fr:ir[6]||0,cx:x2,cy:y2,r});
        attrs(g,{id:id(),gradientUnits:'userSpaceOnUse',gradientTransform:world().toString()});
        for(const [position,color] of stops)g.append(node('stop',{offset:position,'stop-color':color}));
        defs.append(g);
        emit(node('rect',{x,y:0,width:viewport.width,height:viewport.height,fill:'url(#'+g.id+')',opacity:s.ca}),new DOMMatrix());
        break;
      }
      case 'clip': case 'eoClip': {
        const rule=list.fnArray[i]===ops.eoClip?'evenodd':'nonzero';
        const next=list.argsArray[++i],r=next?.[1]?.[0];
        if(list.fnArray[i]!==ops.constructPath || next[0]!==ops.endPath || !r)return;
        if(r.length===13 && r[0]===0 && r[3]===1 && r[6]===1 && r[9]===1 && r[12]===4 &&
           r[2]===r[5] && r[4]===r[7] && r[8]===r[11] && r[10]===r[1] && !s.matrix.b && !s.matrix.c) {
          const p=s.matrix.transformPoint({x:r[1],y:r[2]}),q=s.matrix.transformPoint({x:r[7],y:r[8]});
          if(Math.min(p.x,q.x)<=0 && Math.min(p.y,q.y)<=0 && Math.max(p.x,q.x)>=viewport.width && Math.max(p.y,q.y)>=viewport.height)break;
        }
        const d=draw(r);
        if(!d)return;
        addClip(d,rule,world());
        break;
      }
      case 'setDash': s.dash=a[0].join(' ');s.phase=a[1];break;
      case 'constructPath': {
        const kind=names[a[0]],data=a[1]?.[0];
        if(!data || !/^(eoFill|fill|stroke|closeStroke|fillStroke|eoFillStroke|closeFillStroke|closeEOFillStroke)$/.test(kind))return;
        const fill=/fill/i.test(kind),stroke=/stroke/i.test(kind);
        if(stroke && !s.width)return;
        let d=draw(data);if(!d)return;
        if(kind.startsWith('close'))d+='Z';
        const path=document.createElementNS(ns,'path');
        attrs(path,{d,fill:fill&&s.ca?s.fill:'none',stroke:stroke&&s.CA?s.stroke:'none',
          transform:new DOMMatrix().translate(x,0).multiply(s.matrix).toString(),
          'fill-rule':/eo/i.test(kind)?'evenodd':'nonzero','stroke-width':s.width,
          'stroke-linecap':['butt','round','square'][s.cap],'stroke-linejoin':['miter','round','bevel'][s.join],
          'stroke-miterlimit':s.miter});
        if(fill && s.ca>0 && s.ca<1)path.setAttribute('fill-opacity',s.ca);
        if(stroke && s.CA>0 && s.CA<1)path.setAttribute('stroke-opacity',s.CA);
        if(s.dash)attrs(path,{'stroke-dasharray':s.dash,'stroke-dashoffset':s.phase});
        emit(path,world());
        if(paths.length>20000)return;
        break;
      }
      default:return;
    }
  }
  if(groups.length)return;
  for(const f of faces.values()){
    const bytes=pdfUnicodeFace(f.bytes,f.glyphs);
    if(!bytes)continue;
    const family=id();
    let encoded='';
    for(let i=0;i<bytes.length;i+=8192)encoded+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const style=node('style');
    const first=f.nodes[0];
    style.textContent='@font-face{font-family:'+family+';font-weight:'+(first.getAttribute('font-weight')||400)+';font-style:'+(first.getAttribute('font-style')||'normal')+';src:url(data:font/ttf;base64,'+btoa(encoded)+')}';
    defs.append(style);
    for(const n of f.nodes)n.setAttribute('font-family',family+', '+n.getAttribute('font-family'));
  }
  return paths.length?(defs.childElementCount?[...paths,defs]:paths):null;
}

async function readPDFArtwork(file,range,flatten) {
  if(file.size>100*1024*1024)throw Error('Choose a file under 100 MB.');
  const data=new Uint8Array(await file.arrayBuffer());
  if(!new TextDecoder().decode(data.subarray(0,1024)).includes('%PDF-'))
    throw Error('Choose a PDF or save the AI file with Create PDF Compatible File enabled.');
  const lib=await import('./pdfjs-6.5.438/pdf.js');
  lib.GlobalWorkerOptions.workerSrc=new URL('./pdfjs-6.5.438/pdf.worker.js',location.href).href;
  const task=lib.getDocument({data,fontExtraProperties:true,isEvalSupported:false,enableXfa:false});
  try {
    const doc=await task.promise;
    const match=range.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/);
    const first=range.trim()==='*'?1:Number(match?.[1]), last=range.trim()==='*'?doc.numPages:Number(match?.[2]||first);
    if(!first || first>last || last>doc.numPages || last-first>=100)
      throw Error('Choose up to 100 consecutive pages from 1 to '+doc.numPages+'.');
    const root=document.createElementNS(ns,'svg'), layout=defaultLayout(),images=[];
    layout.boards=[];
    let x=0,budget=64000000;
    for(let i=first;i<=last;i++) {
      const page=await doc.getPage(i), viewport=page.getViewport({scale:96/72});
      const {width:w,height:h}=viewport;
      if(!(w>0&&h>0&&w<=50000&&h<=50000))throw Error('Unsupported page dimensions.');
      const paths=!flatten && await recoverPDFPaths(await page.getOperatorList(),viewport,x,lib.OPS,page).catch(()=>null);
      if(paths)for(const path of paths)root.append(path);
      else {
        const canvas=document.createElement('canvas'), view=page.getViewport({scale:2});
        const width=Math.ceil(view.width),height=Math.ceil(view.height);
        budget-=width*height;
        if(budget<0 || Math.max(width,height)>16384)throw Error('Image limit reached. Import a smaller page range.');
        canvas.width=width;canvas.height=height;
        await page.render({canvas,viewport:view}).promise;
        const img=document.createElementNS(ns,'image');
        const url=canvas.toDataURL();
        if(url==='data:,')throw Error('Cannot render page '+i);
        attrs(img,{x,y:0,width:w,height:h,href:url,'data-pixels':width+' × '+height});
        root.append(img);images.push(i);
        canvas.width=canvas.height=0;
      }
      layout.boards.push({name:'Page '+i+(paths?' · Editable':' · Image'),x,y:0,w,h});
      x+=w+layout.gap;page.cleanup();
    }
    const height=Math.max(...layout.boards.map(b=>b.h)),width=x-layout.gap;
    attrs(root,{width,height,viewBox:'0 0 '+width+' '+height});
    return {images,source:JSON.stringify({sheetData:layout,source:new XMLSerializer().serializeToString(root)})};
  } finally {await task.destroy()}
}

function pdfImportDialog() {
  const form=document.createElement('form');
  form.style.cssText='display:grid;gap:12px';
  form.innerHTML='<input type="file" required accept=".pdf,.ai,.eps,.dcs" aria-label="PDF or AI file">'+
    '<label>Pages · * for all, or 2–5<input name="pages" value="*" required></label>'+
    '<label><input type="checkbox" name="flat" style="width:auto"> Render all pages as images</label>'+
    '<div>Opens the PDF copy in compatible AI files. Simple text uses substitute fonts. Unsupported pages open as single images.</div>'+
    '<output aria-live="polite"></output><div class="gradFooter"><button>Open document</button></div>';
  form.onsubmit=async e=>{
    e.preventDefault();
    const file=form.querySelector('input').files[0],button=form.querySelector('button'),note=form.querySelector('output');
    if(button.disabled)return;
    button.disabled=true;note.textContent='Reading pages…';
    try {
      const result=(await file.slice(0,4).text())==="%!PS"?await readLegacy(file):await readPDFArtwork(file,form.elements.pages.value,form.elements.flat.checked);
      if(!form.isConnected || !modal.open)return;
      if(project.disabled || drag || strokeGesture)throw Error('Finish the current edit first.');
      await openDoc();
      mount(result.source);docs[current].name=file.name;
      saved='';fitBoards(true);storeDoc();syncWorkspace();
      $('hint').textContent=result.images.length?'Image pages: '+result.images.join(', '):'Imported editable artwork';
    } catch(err){note.textContent=err.message}
    finally{button.disabled=false}
  };
  dialog('Open PDF or AI',form);
}

// PDF.js remaps glyphs to private code points. Build a Unicode cmap for the
// observed one-to-one BMP glyphs while keeping the text itself editable.
function pdfUnicodeFace(bytes,glyphs) {
  if(!bytes || bytes.length>8000000)return;
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const u16=p=>view.getUint16(p),u32=p=>view.getUint32(p);
  let record,head,table;
  for(let i=12;i<12+16*u16(4);i+=16) {
    if(u32(i)===0x636d6170)record=i;
    if(u32(i)===0x68656164)head=u32(i+8);
  }
  if(!record||!head)return;
  const cmap=u32(record+8);
  for(let i=0;i<u16(cmap+2);i++){
    const at=cmap+u32(cmap+8+i*8);
    if(u16(at)===4)table=at;
  }
  if(!table)return;
  const n=u16(table+6)/2,entries=new Map();
  for(const g of glyphs) {
    if(!g?.unicode||g.unicode.length!==1||g.fontChar?.length!==1)return;
    const code=g.unicode.charCodeAt(0),mapped=g.fontChar.charCodeAt(0);
    let lo=0,hi=n;
    while(lo<hi) {
      const mid=(lo+hi)>>1;
      if(u16(table+14+2*mid)<mapped)lo=mid+1;else hi=mid;
    }
    if(lo>=n)return;
    const start=table+16+2*n+2*lo,delta=u16(start+2*n),range=start+4*n;
    if(mapped<u16(start))return;
    const raw=u16(range)?u16(range+u16(range)+2*(mapped-u16(start))):mapped;
    const gid=(raw+delta)&65535;
    if(!gid||code===65535||(entries.has(code)&&entries.get(code)!==gid))return;
    entries.set(code,gid);
  }
  if(!entries.size||entries.size>4000)return;
  entries.set(65535,0);
  const count=entries.size,length=16+8*count,base=(bytes.length+3)&~3;
  const out=new Uint8Array(base+12+length);out.set(bytes);
  const data=new DataView(out.buffer),put=(p,v)=>data.setUint16(p,v);
  const log=Math.floor(Math.log2(count)),search=2<<log;
  put(base+2,1);put(base+4,3);put(base+6,1);data.setUint32(base+8,12);
  const sub=base+12;
  [4,length,0,count*2,search,log,count*2-search].forEach((v,i)=>put(sub+2*i,v));
  let i=0;
  for(const [code,gid] of [...entries].sort((a,b)=>a[0]-b[0])){
    put(sub+14+2*i,code);put(sub+16+2*count+2*i,code);
    put(sub+16+4*count+2*i,gid-code);i++;
  }
  function checksum(start){
    let sum=0;
    for(let pos=start;pos<out.length;pos+=4)sum=(sum+data.getUint32(pos))>>>0;
    return sum;
  }
  data.setUint32(record+4,checksum(base));data.setUint32(record+8,base);data.setUint32(record+12,length+12);
  data.setUint32(head+8,0);data.setUint32(head+8,0xb1b0afba-checksum(0));
  return out;
}

// Keep the mesh separate from neighboring paths. Interpolate each PDF.js
// triangle in its own coordinate system before applying the page transform.
function pdfMeshImage(ir,matrix) {
  const [,,p,c,count,[x,y,right,bottom],bbox,background]=ir;
  if(bbox||background||count>120000||count%3||!(right>x&&bottom>y))return;
  const scale=Math.min(2048/Math.max(right-x,bottom-y),2*Math.max(Math.hypot(matrix.a,matrix.b),Math.hypot(matrix.c,matrix.d)));
  const canvas=document.createElement('canvas');
  const w=canvas.width=Math.ceil((right-x)*scale),h=canvas.height=Math.ceil((bottom-y)*scale);
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(w,h);
  const X=i=>(p[i*2]-x)*w/(right-x),Y=i=>(p[i*2+1]-y)*h/(bottom-y);
  let budget=40000000;
  for(let i=0;i<count;i+=3) {
    const a=X(i),b=Y(i),u=X(i+1)-a,v=Y(i+1)-b,r=X(i+2)-a,s=Y(i+2)-b,det=u*s-v*r;
    if(!det)continue;
    const l=Math.max(0,Math.floor(a+Math.min(0,u,r))),t=Math.max(0,Math.floor(b+Math.min(0,v,s)));
    const hi=Math.min(w,Math.ceil(a+Math.max(0,u,r))),end=Math.min(h,Math.ceil(b+Math.max(0,v,s)));
    budget-=(hi-l)*(end-t);if(budget<0)return;
    for(let j=t;j<end;j++)for(let k=l;k<hi;k++){
      const dx=k+.5-a,dy=j+.5-b,m=(dx*s-dy*r)/det,n=(dy*u-dx*v)/det;
      if(m<-.000001||n<-.000001||m+n>1.000001)continue;
      const at=4*(j*w+k);
      for(let ch=0;ch<3;ch++){
        const offset=4*i+ch;
        pixels.data[at+ch]=(1-m-n)*c[offset]+m*c[offset+4]+n*c[offset+8];
      }
      pixels.data[at+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  return {x,y,width:right-x,height:bottom-y,href:canvas.toDataURL(),preserveAspectRatio:'none','data-pixels':w+' × '+h,'data-file-name':'PDF mesh.png'};
}
