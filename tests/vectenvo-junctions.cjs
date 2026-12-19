const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
try{
const page=await b.newPage();
await page.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
const result=await page.evaluate(cases=>{
 initGeometry();
 return cases.flatMap(input=>[false,true].map(reverse=>{
 const paths=input.map(pathData=>({node:{},shape:new VectorCore.CompoundPath({pathData,insert:false})}));
 if(reverse) paths.reverse().forEach(({shape})=>shape.reverse());
 const r=paintNetwork(paths);
 return [r.faces.length,r.edges.length,r.faces.reduce((a,f)=>a+f.shape.area,0)]}))
},[
["M0 0C100 100 200 100 300 0","M0 75H300"],
["M0 0C100 100 200 100 300 0","M0 74H300"],
["M0 0H100V100H0Z","M0 50H100","M50 0V100","M0 0L100 100","M0 100L100 0"],
["M0 0H100V100H0Z","M0 50H100","M0 50C33 50 67 50 100 50"],
["M0 0H100V100H0Z","M0 50H100","M50 50Q70 50 70 100"],
["M0 0H100V100H0Z","M0 50H100","M0 50.001H100"],
["M0 0H100V100H0Z","M25 25H75V75H25Z","M25 50H75"],
["M0 0H100V100H0Z","M25 25H75V75H25Z","M0 50H25"],
["M0 0H100V100H0Z","M0 50H100","M50 50Q60 50 75 0","M50 50Q60 50 75 100"],
["M0 0H100V100H0Z","M0 50H100","M50 50C60 50 80 50 75 0","M50 50C60 50 80 50 75 100"],
["M0 0H100V100H0Z","M0 50H100","M50 50C60 50 80 50 75 0","M50 50C60 50 80 50 70 0"]
]
);
const expected=[[0,4],[1,6],[8,16],[2,3],[3,6],[3,6],[3,4],[2,3],[4,8],[4,8],[4,8]];
result.forEach(([faces,edges,area],i)=>{
 const [f,e]=expected[Math.floor(i/2)];
 if(faces!==f || edges!==e || (i>=4 && Math.abs(area-10000)>0.0001))
   throw Error(JSON.stringify({i,faces,edges,area}));
});
console.log('22 oriented tangent, overlap, nested, narrow and shared-handle junction fixtures passed');
}finally{await b.close()}
})();
