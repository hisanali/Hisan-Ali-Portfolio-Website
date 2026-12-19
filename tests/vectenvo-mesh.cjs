const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 const stream=(s,meta='')=>'<< '+meta+' /Length '+s.length+' >>\nstream\n'+s+'\nendstream';
 const font=process.env.FONT?require('fs').readFileSync(process.env.FONT).toString('latin1'):null;
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 /MediaBox [0 0 300 150] >>',
 '<< /Type /Page /Parent 2 0 R /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> /XObject << /I 6 0 R >> /Shading << /G 7 0 R >> /ExtGState << /Blend << /BM /Multiply >> >> >> >>',
 stream('q /G sh Q q /Blend gs 125 0 0 80 70 15 cm /I Do Q BT /F1 24 Tf 1 0 0 1 20 110 Tm (Prism) Tj ET'),
 font?'<< /Type /Font /Subtype /TrueType /BaseFont /ABCDEF+ArialMT /Encoding /WinAnsiEncoding /FontDescriptor 9 0 R >>':'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
 stream(String.fromCharCode(0,150,255,255,0,90),'/Type /XObject /Subtype /Image /Width 2 /Height 1 /ColorSpace /DeviceRGB /BitsPerComponent 8 /SMask 8 0 R'),
 stream(String.fromCharCode(0,0,255,20,90,255,0,255,240,10,0,255,80,0,230,255,255,0,250,255),'/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 8 /BitsPerComponent 8 /VerticesPerRow 2 /Decode [20 130 15 95 0 1 0 1 0 1]'),
 stream(String.fromCharCode(64,220),'/Type /XObject /Subtype /Image /Width 2 /Height 1 /ColorSpace /DeviceGray /BitsPerComponent 8')];
 if(font)objects.push('<< /Type /FontDescriptor /FontName /ABCDEF+ArialMT /Flags 32 /FontBBox [-665 -325 2000 1040] /ItalicAngle 0 /Ascent 905 /Descent -212 /CapHeight 716 /StemV 80 /FontFile2 10 0 R >>',stream(font,'/Length1 '+font.length));
 if(process.env.MASK){
   objects[3]=stream('q /G sh Q q /Blend gs 125 0 0 80 70 15 cm /I Do Q BT /F1 24 Tf 1 0 0 1 20 110 Tm (Caf\\216) Tj ET');
   objects[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /MacRomanEncoding >>';
   objects[7]=stream(String.fromCharCode(60,60),'/Type /XObject /Subtype /Image /Width 2 /Height 2 /ColorSpace /DeviceGray /BitsPerComponent 4 /Decode [1 0]');
 }
 let pdf='%PDF-1.4\n',refs='';
 objects.forEach((obj,i)=>{refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 pdf+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n'+refs+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';
 if(process.env.FIXTURE)require('fs').writeFileSync(process.env.FIXTURE,pdf,'latin1');
 await p.evaluate(()=>pdfImportDialog());
 await p.setInputFiles('#modal input[type=file]',{name:'Prism.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf,'latin1')});
 await p.click('#modal form button');
 await p.waitForFunction(()=>!modal.open,null,{timeout:15000});
 const check=async()=>p.evaluate(async()=>{
   const t=svg.querySelector('text'),images=svg.querySelectorAll('image');
   if(!t)return [svg.innerHTML.slice(0,80)];
   const face=t.getAttribute('font-family').split(',')[0];
   const faces=await document.fonts.load('24px '+face,'Prism');
   const img=new Image();img.src=images[1].getAttribute('href');await img.decode();
   const ctx=document.createElement('canvas').getContext('2d');ctx.drawImage(img,0,0);
   const data=ctx.getImageData(0,0,2,1).data;
   return [t.textContent,images.length,images[1].style.mixBlendMode,data[3],data[7],faces.length];
 });
 const expected=process.env.MASK?['Café',2,'multiply',204,51,0]:['Prism',2,'multiply',64,220,font?1:0];
 assert.deepEqual(await check(),expected);
 assert.ok(Number(await p.locator('#paper text').getAttribute('textLength'))>0);
 const mesh=p.locator('#paper image[data-pdf-mesh]');
 const before=await mesh.getAttribute('href');
 const box=await mesh.boundingBox();
 await p.mouse.dblclick(box.x+box.width*.15,box.y+box.height*.5);
 const dot=p.getByRole('button',{name:'Mesh point 1',exact:true});
 const point=await dot.boundingBox();
 await p.mouse.move(point.x+6,point.y+6);await p.mouse.down();
 await p.mouse.move(point.x+46,point.y-32,{steps:6});await p.mouse.up();
 await p.getByLabel('Point color').fill('#00ff88');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.getByRole('button',{name:'Apply mesh'}).click();
 const changed=await mesh.getAttribute('href');
 assert.notEqual(changed,before);
 const model=JSON.parse(await mesh.getAttribute('data-pdf-mesh'));
 assert.ok(model.points[0][0]>20);
 assert.deepEqual(model.points[0].slice(2),[0,255,136]);
 await p.click('#undo');assert.equal(await mesh.getAttribute('href'),before);
 await p.click('#redo');assert.equal(await mesh.getAttribute('href'),changed);
 await p.evaluate(()=>mount(snapshot()));
 assert.deepEqual(await check(),expected);
 assert.equal(await mesh.getAttribute('href'),changed);
 await p.evaluate(()=>select(svg.querySelector('image[data-pdf-mesh]')));
 await p.locator('#imageActions').getByRole('button',{name:'Edit Mesh…'}).click();
 await p.getByLabel('Point color').fill('#123456');
 await p.locator('#modal').getByRole('button',{name:'Cancel'}).click();
 assert.equal(await mesh.getAttribute('href'),changed);
 await p.locator('#imageActions').getByRole('button',{name:'Edit on canvas'}).click();
 const add=async()=>{
  await p.getByRole('button',{name:'Insert point',exact:true}).click();
  await p.mouse.click(box.x+box.width*.32,box.y+box.height*.68);
  assert.equal(await p.locator('.gradientHandles circle').count(),5);
 };
 await add();await p.getByRole('button',{name:'Remove point',exact:true}).click();
 assert.equal(await p.locator('.gradientHandles circle').count(),4);
 await add();
 await p.locator('[data-point="1"]').click();
 const control=await p.locator('.gradientHandles [data-edge]').first().boundingBox();
 await p.mouse.move(control.x+5,control.y+5);await p.mouse.down();
 await p.mouse.move(control.x+18,control.y+15,{steps:4});await p.mouse.up();
 await p.locator('#modal').getByRole('button',{name:'Done'}).click();
 assert.ok(JSON.parse(await mesh.getAttribute('data-pdf-mesh')).bends);
 assert.ok(changed!==await mesh.getAttribute('href'));
 await p.click('#undo');assert.ok(changed===await mesh.getAttribute('href'));
 assert.deepEqual(errors,[]);console.log('Mesh editing, cancel, history, Multiply, alpha, text and reload passed',font?'with embedded TrueType':'');
 }finally{await browser.close()}
})();
