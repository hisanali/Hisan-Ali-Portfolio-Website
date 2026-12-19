'use strict';
function printBoards(range) {
  const boards = sheetData.boards;
  if (range.trim() === '*') return boards;
  const ids = new Set();
  for (const part of range.split(',')) {
    const m = part.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/);
    const first = Number(m?.[1]), last = Number(m?.[2] || first);
    if (!first || last < first || last > boards.length)
      throw Error('Use artboard numbers from 1 to ' + boards.length + ', or * for all.');
    for (let i = first; i <= last; i++) ids.add(i - 1);
  }
  return Array.from(ids, i => boards[i]);
}

function printSheet(b, mm, marks) {
  const bleed = mm * 96 / 25.4, pad = marks ? 32 : 0;
  const region = {x:b.x-bleed,y:b.y-bleed,w:b.w+2*bleed,h:b.h+2*bleed};
  const w = region.w + 2*pad, h = region.h + 2*pad;
  const art = new DOMParser().parseFromString(serializeScene(region,true),'image/svg+xml').documentElement;
  if (art.localName !== 'svg') throw Error('Could not serialize this artboard.');
  attrs(art,{x:pad,y:pad,overflow:'hidden'});
  const root = document.createElementNS(ns,'svg');
  attrs(root,{width:w,height:h,viewBox:[0,0,w,h].join(' ')});
  root.append(art);
  if (marks) {
    const path = document.createElementNS(ns,'path'), inset = bleed + pad;
    let d = '';
    for (const x of [inset,w-inset]) d += 'M'+x+' 5v22M'+x+' '+(h-5)+'v-22';
    for (const y of [inset,h-inset]) d += 'M5 '+y+'h22M'+(w-5)+' '+y+'h-22';
    attrs(path,{d,stroke:'black','stroke-width':1/3,fill:'none'});
    root.append(path);
  }
  return {w,h,source:new XMLSerializer().serializeToString(root)};
}

async function printStudioOutput(boards,mm,marks,save,mode='vector') {
  const raster=!save && mode!=='vector';
  let total=0;
  const pages = boards.map(b=>printSheet(b,mm,marks));
  if (save) {
    const url = URL.createObjectURL(new Blob([pages[0].source],{type:'image/svg+xml'}));
    download(url,'svg');
    setTimeout(()=>URL.revokeObjectURL(url),5000);
    return;
  }
  const container = document.createElement('div'), style = document.createElement('style');
  container.id = 'printSheets';
  container.hidden = true;
  const urls = [];
  function cleanup() {
    container.remove();style.remove();
    urls.forEach(url=>URL.revokeObjectURL(url));
    window.removeEventListener('afterprint',cleanup);
  }
  try {
    let css = 'html,body{background:white!important;margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;display:block!important}body>*{display:none!important}#printSheets{display:block!important}#printSheets img{display:block;max-width:none;break-after:page;print-color-adjust:exact}#printSheets img:last-child{break-after:auto}';
    for (const [i,{w,h,source}] of pages.entries()) {
      const image = new Image();
      let content=source;
      if(raster) {
        const width=Math.ceil(w*300/96),height=Math.ceil(h*300/96);
        total+=width*height;
        if(Math.max(width,height)>16384 || total>64000000)
          throw Error('Raster limit exceeded. Print fewer pages or use vector output.');
        const root=new DOMParser().parseFromString(source,'image/svg+xml').documentElement;
        attrs(root,{width,height});
        content=new XMLSerializer().serializeToString(root);
      }
      image.src = URL.createObjectURL(new Blob([content],{type:'image/svg+xml'}));
      urls.push(image.src);
      if(raster) {
        image.src=await flattenPrintImage(image,mode==='gray');
        urls.push(image.src);
      }
      image.style.cssText = 'page:board'+i+';width:'+w+'px;height:'+h+'px';
      css += '@page board'+i+'{size:'+w+'px '+h+'px;margin:0}';
      container.append(image);
    }
    style.media = 'print';style.textContent = css;
    document.head.append(style);document.body.append(container);
    await Promise.all(Array.from(container.children,img=>img.decode()));
    window.addEventListener('afterprint',cleanup);
    modal.close();
    window.print();
  } catch (error) {cleanup();throw error}
}

function printStudio() {
  const form = document.createElement('form');
  form.style.cssText='display:grid;gap:12px';
  form.innerHTML = '<label>Artboards · * for all, or 1, 3–5<input name="range" required></label>'+
    '<label>Bleed per side (mm)<input name="bleed" type="number" min="0" max="100" step="any" value="0" required></label>'+
    '<label><input type="checkbox" name="marks" style="width:auto"> Crop marks</label>'+
    '<label>PDF output <select name="mode"><option value="vector">RGB · Preserve vectors</option><option value="rgb">sRGB · Rasterize at 300 ppi</option><option value="gray">Grayscale proof · 300 ppi</option></select></label>'+
    '<strong>Preflight</strong><div id="printWarnings" style="max-height:110px;overflow:auto;white-space:pre-line"></div>'+
    '<output aria-live="polite"></output><div>RGB · 96 px per inch. Use actual size and no margins. For CMYK with trim boxes, use Vectenvo for Mac.</div>'+
    '<div class="gradFooter"><button value="svg">Print SVG</button><button value="pdf">Print / Save PDF</button></div>';
  const items=printInventory(), warnings=form.querySelector('#printWarnings');
  const {range,bleed,marks,mode} = form.elements, info = form.querySelector('output');
  range.value = String(boardIndex+1);
  function update() {
    warnings.textContent="";
    try {
      const boards = printBoards(range.value);
      warnings.textContent=printWarnings(items,boards,bleed.valueAsNumber,marks.checked).join('\n') || 'No warnings in these checks';
      form.querySelector('button').disabled = boards.length !== 1;
      info.textContent = boards.length+' page(s) · First trim '+[boards[0].w,boards[0].h].map(px=>(px*25.4/96).toFixed(2)).join(' × ')+' mm';
    } catch(e) {info.textContent=e.message}
  }
  form.oninput=update;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(form.ariaBusy==='true')return;
    form.ariaBusy='true';
    try {
      const boards=printBoards(range.value), save=e.submitter?.value==='svg';
      if(save && boards.length!==1)throw Error('Select one artboard for SVG.');
      await printStudioOutput(boards,bleed.valueAsNumber,marks.checked,save,mode.value);
    } catch(error){info.textContent=error.message}
    finally{form.ariaBusy='false'}
  };
  update();dialog('Print & PDF',form);
}

function printInventory() {
  const base = svg.getScreenCTM().inverse(), items = [];
  for (const n of svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon,text,image,use')) {
    if (n.closest('defs,mask,clipPath,pattern,symbol') || !n.getClientRects().length) continue;
    const style = getComputedStyle(n);
    if (style.visibility !== 'visible' || +style.opacity === 0) continue;
    const matrix = base.multiply(n.getScreenCTM()), box = n.getBBox();
    const corners = [box.x,box.x+box.width].flatMap(x=>[box.y,box.y+box.height].map(y=>new DOMPoint(x,y).matrixTransform(matrix)));
    const xs = corners.map(p=>p.x), ys = corners.map(p=>p.y), issues = [];
    const sx = Math.hypot(matrix.a,matrix.b), sy = Math.hypot(matrix.c,matrix.d);
    const stroke = parseFloat(style.strokeWidth)*Math.min(sx,sy)*.75;
    if (style.stroke!=='none' && stroke>0 && stroke<.25) issues.push('Stroke below 0.25 pt');
    if (n.dataset.overset) issues.push('Overset text');
    if (n.localName==='image') {
      if (n.dataset.linked) issues.push('Linked preview');
      const pixels = n.dataset.pixels?.match(/\d+/g);
      if (!pixels || pixels.length!==2) issues.push('Unknown image resolution');
      else {
        const crop = JSON.parse(n.dataset.crop || '[0,0,1,1]');
        if (Math.min(pixels[0]*crop[2]*96/(box.width*sx),pixels[1]*crop[3]*96/(box.height*sy))<299.5)
          issues.push('Image below 300 ppi');
      }
    }
    items.push({left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys),issues});
  }
  return items;
}

function printWarnings(items,boards,mm,marks) {
  const bleed = mm*96/25.4, warnings = [];
  if (!bleed) warnings.push('No bleed');
  for (const b of boards) {
    const counts = new Map(), left=b.x-bleed, top=b.y-bleed, right=b.x+b.w+bleed, bottom=b.y+b.h+bleed;
    const add = msg=>counts.set(msg,(counts.get(msg)||0)+1);
    if (Math.max(b.w,b.h)+2*bleed+(marks?64:0)>19200) add('Over 200 inches · possible clipping');
    const hits = items.filter(i=>i.right>=left && i.left<=right && i.bottom>=top && i.top<=bottom);
    if (!hits.length) add('No artwork detected');
    else if (bleed && (hits.every(i=>i.left>left)||hits.every(i=>i.right<right)||hits.every(i=>i.top>top)||hits.every(i=>i.bottom<bottom)))
      add('Artwork bounds stop short of bleed');
    for (const i of hits) i.issues.forEach(add);
    for (const [msg,count] of counts) warnings.push('Artboard '+(sheetData.boards.indexOf(b)+1)+' · '+msg+(count>1?' × '+count:''));
  }
  return warnings;
}

async function flattenPrintImage(img,gray) {
  await img.decode();
  const canvas=document.createElement('canvas');
  canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
  const ctx=canvas.getContext('2d',{alpha:false,colorSpace:'srgb'});
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(img,0,0);
  if(gray) {
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height), d=pixels.data;
    for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
    ctx.putImageData(pixels,0,0);
  }
  const blob=await new Promise(resolve=>canvas.toBlob(resolve));
  if(!blob)throw Error('Could not rasterize page.');
  canvas.width=canvas.height=0;
  return URL.createObjectURL(blob);
}
