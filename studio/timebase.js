'use strict'
// Store edit positions in seconds. Existing motion curves retain their 30-tick clock.
const sequenceRates={'23.976':[24000,1001],24:[24,1],25:[25,1],'29.97':[30000,1001],30:[30,1],48:[48,1],50:[50,1],'59.94':[60000,1001],60:[60,1],100:[100,1],120:[120,1]}
function seqFPS(d=doc){
 const [n,b]=sequenceRates[d.rateLabel||30]
 return n/b
}
function frameCode(t){
 const hz=seqFPS(),base=Math.round(hz),f=Math.max(0,Math.floor(t*hz+1e-6)),s=Math.floor(f/base)
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(pad).join(':')+':'+String(f%base).padStart(base>=100?3:2,'0')
}
function frameShape(d=doc){
 const w=d.frameWidth||1920,h=d.frameHeight||1080
 return d.portrait?[h,w]:[w,h]
}
function checkFormat(d){
 if(d.rateLabel!==undefined&&(typeof d.rateLabel!=='string'||!Object.hasOwn(sequenceRates,d.rateLabel)))throw Error('Unsupported frame rate.')
 if(d.frameWidth===undefined&&d.frameHeight===undefined)return
 const {frameWidth:w,frameHeight:h}=d
 if(![w,h].every(x=>Number.isInteger(x)&&x>=128&&x<=4096&&x%2===0)||w<h||w*h>8847360||w>4*h)throw Error('Use even dimensions from 128 to 4096, up to 4096 × 2160 pixels and a maximum 4:1 ratio.')
}
function sequenceDialog(){
 stop()
 const [w,h]=frameShape(),presets=['1920x1080','1080x1920','1080x1080','1080x1350','1280x720','2560x1440','3840x2160','4096x2160']
 popup('Sequence Settings',`<form id="sequenceFormat">
 <fieldset><legend>General</legend><label>Editing mode <select id="sizePreset"><option value="">Custom</option>${presets.map(p=>'<option value="'+p+'">'+p.replace('x',' × ')+'</option>').join('')}</select></label>
 <label>Timebase<select id="seqRate">${Object.keys(sequenceRates).sort((a,b)=>a-b).map(r=>'<option value="'+r+'">'+r+' frames/second</option>').join('')}</select></label></fieldset>
 <fieldset><legend>Video</legend><label>Frame size <span><input aria-label="Width" type="number" required min="128" step="2" max="4096" value="${w}"> × <input aria-label="Height" type="number" required min="128" step="2" max="4096" value="${h}"></span></label>
 <label>Pixel aspect ratio <span>Square pixels (1.0)</span></label><label>Fields <span>Progressive scan</span></label><label>Display format <span>Non-drop-frame timecode</span></label></fieldset>
 <fieldset><legend>Audio</legend><label>Sample rate <span>48000 Hz · Stereo</span></label></fieldset>
 <p role="status">Changing the timebase keeps existing edit positions in seconds.</p>
 <div class="row"><i class="grow"></i><button type="button" class="mini" id="dismissFormat">Cancel</button><button class="primary">OK</button></div></form>`)
 const form=$('#sequenceFormat'),[x,y]=form.querySelectorAll('input'),preset=$('#sizePreset')
 $('#seqRate').value=doc.rateLabel||'30'
 const update=()=>{const p=x.value+'x'+y.value;preset.value=presets.includes(p)?p:''}
 update();x.oninput=y.oninput=update
 preset.onchange=()=>{if(preset.value)[x.value,y.value]=preset.value.split('x')}
 $('#dismissFormat').onclick=()=>dialog.close()
 form.onsubmit=e=>{
  e.preventDefault()
  const a=+x.value,b=+y.value,format={rateLabel:$('#seqRate').value,frameWidth:Math.max(a,b),frameHeight:Math.min(a,b),portrait:b>a}
  try{checkFormat(format)}catch(err){form.querySelector('p').textContent=err.message;return}
  mark();Object.assign(doc,format);dialog.close();seek(Math.round(time*seqFPS())/seqFPS());draw()
 }
}
function aspectLabel(){
 const [w,h]=frameShape()
 let a=w,b=h
 while(b)[a,b]=[b,a%b]
 return w/a+':'+h/a
}
