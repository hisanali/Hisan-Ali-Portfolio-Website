const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
try{
const page=await b.newPage();
await page.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
const results = await page.evaluate(()=>{
 initGeometry();
 const box='M0 0H100V100H0Z';
 return [
 [[box,'M0 50H100','M0 50.000005H100']],
 [[box,'M0 50H100','M0 50.00002H100']],
 [['M0 0H100V100H0V0.000005'],0],
 [['M0 0H100V100H0V0.000005'],0.000006],
 [[box,'M0 50C25 0 75 100 100 50','M100 50C75 100 25 0 0 50']],
 [[box,'M0 50C25 0 75 100 100 50','M0 50C12.5 25 31.25 37.5 50 50']],
 [[box,'M0 50C25 0 75 100 100 50','M0 50C12.5 25 31.25 37.5 50 50C68.75 62.5 87.5 75 100 50']],
 [[box,'M0 50C25 0 75 100 100 50','M50 50C31.25 37.5 12.5 25 0 50']],
 [['M0 0H100V100H0V0.000005'],0.0000049],
 ].flatMap(([input,gap])=>[false,true].map(reverse=>{
 const paths=input.map((pathData,i)=>({node:{dataset:{ink:i===1?'none':'#123456',weight:1}},shape:new VectorCore.CompoundPath({pathData,insert:false})}));
 if(reverse) paths.forEach(p=>p.shape.reverse());
 const r=paintNetwork(paths,gap);
 if(input.length===3 && input[2].startsWith('M100') && r.edges.some(e=>e.node.dataset.ink==='none' && e.shape.length>100)) throw Error('Hidden duplicate stroke');
 return [r.faces.length,r.edges.length,r.connections.length,r.faces.map(f=>f.shape.area)]}))
});
const expected=[[3,6,0],[3,6,0],[0,1,0],[1,1,1],[2,3,0],[2,4,0],[2,3,0],[2,4,0],[0,1,0]];
results.forEach((row,i)=>{
 const [f,e,g]=expected[Math.floor(i/2)];
 if(row[0]!==f || row[1]!==e || row[2]!==g || (f && Math.abs(row[3].reduce((a,b)=>a+b,0)-10000)>1e-5)) throw Error(JSON.stringify({i,row}));
});
console.log('18 fine gaps, thresholds, narrow regions and coincident cubic checks passed');
}finally{await b.close()}
})();
