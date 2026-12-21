// Angles and depths inferred from the exterior views. Local u runs right
// to left as viewed from the street. The mall and LuLu share an entrance style.
const stone=20,cream=24,glass=17,metal=29,white=11,dark=22;
export function retail(s,front,solid,ring){
  const lulu=s.id==='lulu', nesto=s.id==='nesto';
  const height=nesto?10.4:lulu?16.8:19.4;
  solid(cream,0,height,ring);
  s.groundPaint=[];
  for(const i of nesto?[1]:lulu?[0]:[4,6,16]){
    const {at,band,sign,L}=front(i),mid=L/2;
    const apron=nesto?11.5:lulu?4.4:8.8;
    s.groundPaint.push([17,[...at(0,0),...at(L,0),...at(L,apron),...at(0,apron)]]);
    if(nesto){
      // Edges of OSM parking 1575170108 on either side of way 35840486.
      for(const z of [-45,-27]){
        for(let j=0;j<=20;j++){
          const x=-42+j*2.7;
          solid(white,0.01,0.025,[x,z,x+0.09,z,x+0.09,z-4.7*Math.sign(z+36),x,z-4.7*Math.sign(z+36)]);
        }
      }
    }
    function column(u,d,r,y,h,style,profile=12){
      s.p.push([1,0,style,...at(u,d),y,r,h,0,profile]);
    }
    function doors(u,w,d){
      band(dark,u,w+0.7,0.01,4.7,d-0.16,0.6);
      for(let j=0;j<6;j++){
        const x=u+w*((j+0.5)/6-0.5);
        band(glass,x,w/6-0.08,0.08,3.94,d);
        band(metal,x, w/6-0.08,1.25,0.09,d+0.04);
      }
      band(metal,u,w+0.6,4.16,0.23,d+1.65,2.1);
      band(26,u,w-0.25,4.08,0.05,d+1.48,0.08);
    }
    function support(x,w){
      for(let offset=-w/2;offset<=w/2;offset+=3.2)band(metal,x+offset,0.075,height-0.4,3.05,-0.22);
      band(metal,x,w,height+0.33,0.085,-0.15);
    }
    if(nesto){
      support(mid,51);
      // Way 3708 roofscape. Equipment groupings estimated from the aerial
      // view, with the west half kept clear and the mapped perimeter intact.
      const roof=(m,u,v,w,d,y,h)=>band(m,u,w,height+y,h,-v+d/2,d);
      for(const v of [.16,29.84])roof(white,mid,v,L,.26,0,.56);
      for(const u of [.16,L-.16,mid])roof(cream,u,15,.26,29.65,0,.58);
      for(const v of [10,19])roof(stone,mid,v,L-.6,.095,0,.035);
      for(const u of [10,20,42,52])roof(stone,u,15,.08,29,0,.03);
      roof(cream,28,27.2,5.25,4.8,0,2.3);
      roof(white,28,27.2,5.52,5.08,2.3,.14);
      for(const [x,v,count,dx,dv] of [[2,1.4,9,1.15,0],[33,1.55,14,1.24,0],[39,4.3,7,1.24,0],[54,18,7,0,1.25],[58,18,7,0,1.25]]){
        roof(metal,x+dx*(count-1)/2,v+dv*(count-1)/2,dx*count+1,dv*count+1,0,.21);
        for(let j=0;j<count;j++){
          const u=x+j*dx,t=v+j*dv;
          roof(white,u,t,1,1,.2,.81);
          column(u,-t,.36,height+1,.07,dark,16);
          column(u,-t,.1,height+1.06,.06,metal,16);
        }
      }
      for(const [u,v,w,d] of [[48,8,3,5],[55,8,6,2],[37,5,2,3]]){
        roof(cream,u,v,w,d,0,1.5);
        roof(white,u,v,w+.18,d+.18,1.5,.12);
        for(let j=0;j<5;j++)roof(metal,u,v-d/2,w*.86,.1,.28+j*.22,.08);
      }
      // Aisle opening at the east end. Keep the entrance walk unobstructed.
      for(const z of [-45,-27])for(let j=0;j<20;j++){
        const u=-42+(j+.5)*2.7;
        solid(stone,0,.14,[u-.82,z,u+.82,z,u+.82,z+.21,u-.82,z+.21]);
      }
      // Ivory cladding, fluted central screen, red wing, two dark portal bays.
      for(let j=0;j<25;j++){
        const u=mid+(j-12)*0.68;
        band([31,stone,32,cream,metal][j%5],u,0.64,0.35,9.85,0.56+(j%3)*0.11,0.9);
        band(metal,u,0.66,4.52,0.075,0.88);
      }
      band(21,L*0.15,L*0.28,4.6,5.68,0.55,0.7);
      for(const u of [L*0.17,L*0.68,L*0.875]){
        for(const side of [-1,1]) band(metal,u+3.1*side,0.42,0,10.55,0.97,1.1);
        band(metal,u,6.55,10.1,0.45,0.97,1.1);
        doors(u,5.6,0.6);
      }
      for(let j=0;j<11;j++) band(metal,L*0.23+j*0.49,0.085,4.7,5.5,0.82,0.32);
      sign('NESTO','#ce152d',L*0.802,11.44,9.6,2.5,0.86);
      sign('H Y P E R M A R K E T','#007675',L*0.626,11.16,11.5,1.54,0.86);
      sign('نستو','#ce152d',L*0.18,11.45,9.2,2.55,0.86);
      sign('هايبر ماركت','#007675',L*0.35,11.15,11,1.66,0.86);
      for(const side of [-1,1]) column(mid+side*0.42,0.45,0.5,10,2.3,side>0?21:31);
      continue;
    }
    if(lulu){support(mid+27,25);support(mid-27,25);}
    const count=Math.floor(L/8),pitch=L/count;
    for(let j=0;j<count;j++){
      const u=(j+0.5)*pitch;
      if(i!==6 && Math.abs(u-mid)<(lulu?12:17)) continue;
      const w=pitch*0.68;
      band(dark,u,w,0.4,height-2.2,0.3,0.44);
      band(glass,u,w-0.42,0.5,height-2.7,0.42);
      for(const side of [-1,1]){
        const x=u+side*(w/2+0.33);
        band(stone,x,0.67,0,height-1.25,0.92,1.2);
        band(cream,x,0.95,height-2.3,0.65,1.09,1.15);
        band(metal,u+side*w*0.32,0.105,0.54,height-2.7,0.54);
      }
      for(let y=1;y<height-2;y+=2.1)band(metal,u,w, y,0.07,0.56);
      // Round tracery above each tall window.
      for(let k=0;k<28;k++){
        const a=k*Math.PI/14;
        const x=u+1.46*Math.cos(a),y=height-4.38+1.46*Math.sin(a);
        band(cream,x,0.31,y,0.31,0.65,0.16);
      }
    }
    band(stone,mid,L,height-1.46,0.78,1.22,1.42);
    band(white,mid,L,height-0.65,0.39,1.5,1.8);
    if(i===6) continue;
    if(!lulu){
      // Main mall entry. Stepped cornices, corner lanterns, central arched light.
      for(const side of [-1,1]){
        const x=mid+side*14.6;
        band(cream,x,6.8,0,24.5,3.65,7.2);
        band(glass,x,1.24,0.2,17.8,3.79);
        for(const y of [17.95,18.68,19.35,24.38]) band(white,x,7.55,y,0.32,4.07,8);
        for(const off of [-1.43,1.43]) {
          band(dark,x+off,1.44,19.98,3.78,3.78);
          for(let k=0;k<6;k++) band(metal,x+off,1.5,20.25+0.59*k,0.09,3.91);
        }
        s.p.push([1,0,metal,...at(x,0),24.62,3.23,1.84,0,11]);
      }
      band(glass,mid,22.5,0.01,18.7,1.34,1.6);
      for(let k=-6;k<=6;k++)band(metal,mid+k*1.7,0.1,0.1,18.55,1.49);
      for(let k=1;k<8;k++)band(metal,mid,22.5,k*2.3,0.095,1.51);
      band(cream,mid,5.5,12,8,1.73,2.5);
      band(glass,mid,3.5,12,8,1.85);
      for(const [r,d,style] of [[2.75,1.73,cream],[1.75,1.85,glass]]){
        const pts=[];
        for(let j=0;j<=28;j++){
          const a=Math.PI*j/28;
          pts.push(...at(mid+r*Math.cos(a),d),20+r*Math.sin(a));
        }
        const triangles=[];
        for(let j=1;j<28;j++)triangles.push(0,j,j+1);
        s.p.push([3,0,style,0,0.42,0,0,pts,triangles]);
      }
      band(cream,mid,22.6,11.4,2.8,4.4,4.55);
      band(white,mid,23.1,14.2,0.38,4.68,4.94);
      sign('OMAN AVENUES MALL','#72244f',mid,12.84,17.4,1.9,4.52);
      for(const x of [-6.8,0,6.8])doors(mid+x,6.03,1.79);
    }else{
      // Portico with a curved fascia, shallow cap and projecting colonnade.
      const arc=[];
      for(let j=0;j<=32;j++){
        const a=Math.PI*j/32;
        arc.push(...at(mid+11.5*Math.cos(a),4.1*Math.sin(a)));
      }
      solid(stone,height-1.2,2.8,arc);
      solid(cream,height+1.6,0.36,arc);
      s.p.push([1,0,stone,...at(mid,-4.25),height+1.96,8.28,2.55,0,11]);
      band(glass,mid,21.5,0.1,height-1.3,1.25,1.42);
      for(let j=-8;j<=8;j++) band(metal,mid+j*1.26,0.085,0.15,height-1.35,1.39);
      for(let y=2.4;y<height-1.2;y+=2.4)band(metal,mid,21.6,y,0.08,1.42);
      for(const x of [-10,-3.35,3.35,10]){
        column(mid+x,1.96,0.46,0,height-1.2,cream);
        column(mid+x,1.96,0.68,height-2.06,0.86,stone);
        column(mid+x,1.96,0.62,0,0.78,stone);
      }
      doors(mid,5.65,1.68);
      sign('OMAN AVENUES MALL','#713b39',mid,height+0.19,19.7,1.82,4.17);
      if(lulu){
        sign('LuLu','#00a34d',mid+27,height+3.42,11.3,3.95,0.68);
        sign('H Y P E R M A R K E T','#008548',mid+27,height+0.83,25,1.97,0.68);
        sign('اللولو','#00a34d',mid-27,height+3.42,12.3,3.95,0.68);
        sign('هايبر ماركت','#008548',mid-27,height+0.83,23,2.18,0.68);
      }
    }
    for(let j=0;j<Math.floor(L/1.2);j++){
      const x=j*1.2+0.6;
      if(Math.abs(x-mid)>4) band(j%2?33:22,x,1.19,0.005,0.17,apron,0.21);
    }
  }
}
