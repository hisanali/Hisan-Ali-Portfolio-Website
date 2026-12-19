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

async function printStudioOutput(boards,mm,marks,save) {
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
      image.src = URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}));
      urls.push(image.src);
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
    '<output aria-live="polite"></output><div>RGB · 96 px per inch. Use actual size and no margins. For CMYK with trim boxes, use Vectenvo for Mac.</div>'+
    '<div class="gradFooter"><button value="svg">Print SVG</button><button value="pdf">Print / Save PDF</button></div>';
  const {range,bleed,marks} = form.elements, info = form.querySelector('output');
  range.value = String(boardIndex+1);
  function update() {
    try {
      const boards = printBoards(range.value);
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
      await printStudioOutput(boards,bleed.valueAsNumber,marks.checked,save);
    } catch(error){info.textContent=error.message}
    finally{form.ariaBusy='false'}
  };
  update();dialog('Print & PDF',form);
}
