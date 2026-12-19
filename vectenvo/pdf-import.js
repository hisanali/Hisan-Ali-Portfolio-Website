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
        append(layer);groups.push(layer);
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
  form.innerHTML='<input type="file" required accept=".pdf,.ai" aria-label="PDF or AI file">'+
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
      const result=await readPDFArtwork(file,form.elements.pages.value,form.elements.flat.checked);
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
