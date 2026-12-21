// © OpenStreetMap contributors (ODbL). Mall way 980196507, deck 1568643366.
export const salGrand={x:-190157.86,z:490045.49,cars:[],trees:[],ring:[151.52, 66.27, 154.33, -55.13, 152.33, -56.33, 108.02, -57.86, 103.43, -54.95, 99.82, -54.38, 92.88, -55.64, 83.57, -55.91, 70.93, -56.05, 59.96, -56.61, 46.9, -54.95, 43.85, -55.22, 38.29, -57.31, 32.32, -59.39, 26.34, -60.36, 24.12, -60.92, 18.43, -61.89, 15.79, -61.61, 13.15, -60.36, 9.81, -57.72, 6.06, -57.72, 1.48, -59.25, -6.72, -60.22, -14.91, -58.97, -22.27, -58.41, -30.6, -60.78, -38.11, -60.64, -45.61, -60.22, -47.56, -60.22, -55.33, -63.56, -57.83, -63.97, -149.5, -66.19, -151.27, -65.08, -154.59, 58.76, -66.63, 60.13, -66.29, 46.02, 81.79, 49.67, 81.46, 63.36]};
const way1568643366=[-67.47, 94.13, 65.12, 97.39, 69.0, 97.49, 80.61, 97.78, 80.65, 96.04, 80.88, 87.02, 81.25, 71.52, 81.46, 63.35, 81.79, 49.67, -66.29, 46.02, -66.63, 60.12, -66.81, 67.03, -67.23, 84.14, -67.4, 90.88];
const way1568643364=[80.76, 101.65, 80.63, 108.59, 143.58, 109.81, 143.71, 102.87];
const way1568643365=[-105.13, 97.2, -105.27, 104.26, 50.93, 107.34, 51.07, 100.3];
const way1570180221=[81.45, 63.35, 81.24, 71.52, 80.87, 87.02, 80.64, 96.03, 80.6, 97.78, 149.96, 99.28, 151.52, 66.27];
const way1570180222=[-154.59, 58.76, -155.1, 91.45, -67.47, 94.13, -67.4, 90.88, -67.23, 84.14, -66.81, 67.02, -66.63, 60.12];

// Heights, bay occupancy and planting estimated from photographs. Local +z is south.
const {x,z,ring}=salGrand,deck=4.7;
for(const u of [-133,-110,-85,-62,-44,-29,-18,22,36,53,74,97,119,139])
  salGrand.trees.push([x+u,z-74+u*.023,'palm',1.06+(u%5)*.04]);
for(const [start,n,rows,lift] of [[-150,28,[69,87],0],[86,22,[69,87],0],[-61,49,[55,67,75,86],deck]]){
  for(const row of rows)for(let j=0;j<n;j++){
    const id=500+start+row*13+j*17,d=id%2?1:-1;
    if(id%11>4)continue;
    const u=start+2.8*j;
    salGrand.cars.push([x+u,z+row+u*.024,-.024*d,d,id,lift]);
  }
}

function oval(x,z,a,b){
  const r=[];
  for(let j=0;j<48;j++){
    const t=j*Math.PI/24;
    r.push(x+a*Math.cos(t),z+b*Math.sin(t));
  }
  return r;
}

// A flared open steel canopy. The ribs and hoop bands leave the glass visible.
function canopy(s){
  const v=[],f=[];
  function quad(a,b,c,d){
    const i=v.length/3;
    v.push(...a,...b,...c,...d);
    f.push(i,i+1,i+2,i,i+2,i+3);
  }
  function p(t,h,offset=0){
    const r=2.12+6.65*(h/12)**2+offset;
    return [7+Math.cos(t)*r,-70+Math.sin(t)*r,h];
  }
  for(let j=0;j<52;j++){
    const t=j*Math.PI/26,n=(j+1)*Math.PI/26;
    for(let k=0;k<12;k++){
      const a=.078/(2.12+6.65*(k/12)**2);
      quad(p(t-a,k),p(t+a,k),p(t+a,k+1),p(t-a,k+1));
    }
    for(const h of [.2,3,6,8.5,10.4,11.95])quad(p(t,h,.05),p(n,h,.05),p(n,h+.13,.05),p(t,h+.13,.05));
  }
  s.p.push([3,0,29,0,12.1,.36,0,v,f]);
}

export function modelSalalah(s,solid){
  const box=(m,u,v,w,d,y,h)=>solid(m,y,h,[u-w/2,v-d/2,u+w/2,v-d/2,u+w/2,v+d/2,u-w/2,v+d/2]);
  const sign=(text,color,u,v,y,w,h)=>s.signs.push([text,color,u,v,y,w,h,Math.PI]);
  // Source way runs clockwise in geographic coordinates. Reverse the
  // local x/z contour so wall normals face the street.
  solid(53,0,16.9,Array.from({length:ring.length/2},(_,i)=>ring.slice(i*2,i*2+2)).reverse().flat());
  s.groundPaint=[way1568643364,way1568643365,way1570180221,way1570180222].map(r=>[18,r]);
  s.groundPaint.push([17,[-149,-66,150,-56,150,-75,-149,-82]]);
  // Follow the changes of curvature along Ar Rubat Street with overlapping
  // rounded wings, stepping the upper glazing back under each roof lip.
  for(const [u,v,a,b] of [[-65,-52,20,15],[-29,-49,31,18],[-9,-51,10,14],[32,-48,20,17],[64,-43,30,17],[95,-42,19,16]]){
    const shell=oval(u,v,a,b);
    solid(53,0,15.18,shell);
    solid(54,15.16,5.21,oval(u,v,a-.38,b-.42));
    solid(53,20.36,3.37,shell);
    for(const h of [15.07,19.38,20.36,23.64])solid(22,h,.14,oval(u,v,a+.14,b+.14));
  }
  box(54,7,-61.32,16.3,2.28,0,15.24);
  for(let j=-2;j<=2;j++){
    box(17,7+j*2.53,-62.66,2.36,.21,0,4.56);
    box(29,7+j*2.53,-62.81,2.37,.15,1.31,.11);
  }
  box(26,7,-62.81,13,.22,4.65,.12);
  canopy(s);
  // Low pedestrian rails and stepped approaches either side of the canopy.
  for(const dir of [-1,1]){
    for(let j=0;j<3;j++)box(20,7+dir*16,-66.2+j*.42,10,.46,0,.14*(j+1));
    for(let j=0;j<13;j++)box(29,7+dir*(4+j*1.95),-74,.082,.085,0,1.04);
    for(const h of [.53,1])box(29,7+dir*15.7,-74,23.55,.094,h,.072);
  }
  for(const u of [-122,-76,-36,48,86,133]){
    const v=-77+u*.023;
    box(22,u,v,.18,.18,0,6.9);
    box(23,u,v,.4,.4,0,.75);
    box(22,u+.57,v,1.29,.14,6.74,.14);
    box(22,u+1.1,v,.54,.54,6.49,.19);
    box(26,u+1.1,v,.36,.36,6.14,.36);
  }
  for(const u of [-54,-46,-18,22,40,52,70,84,101]){
    const v=u<0?-66.1:u<46?-62.7:-58.1;
    box(17,u,v,3.62,2.48,0,4.39);
    box(29,u,v-1.29,.12,.17,0,4.39);
  }
  sign('SALALAH GRAND MALL','#fffae7',36,-65.63,13.86,32,2.25);
  sign('جراند مول صلالة','#fff9e9',-21,-67.52,13.85,27,2.61);
  // LuLu occupies the west end of the complex.
  box(24,-115,-3,72,111,16.84,3.1);
  box(54,-143,-58,19,18,5.8,12.64);
  box(11,-143,-58,19.4,18.35,18.42,1.62);
  box(24,-105,-65.9,55,2.57,8.1,6.41);
  box(17,-109,-65.35,44,3.54,0,5.44);
  sign('LuLu','#00724e',-92,-67.29,11.92,14,3.24);
  sign('لولو','#00724e',-113,-67.29,11.92,13,3.43);
  sign('HYPERMARKET','#174e36',-103,-67.29,9.42,23,1.2);
  for(let j=0;j<10;j++)box(29,-129+j*4.4,-67.2,.14,.24,0,5.42);
  for(const u of [-131,-110,-90]){
    box(22,u,-67.5,5,.48,0,4.32);
    for(const dir of [-1,1])box(54,u+dir*1.16,-67.82,2.21,.23,.12,3.96);
  }
  // Oval skylight and the rounded rooftop volumes behind the north elevation.
  for(const [u,v,a,b] of [[5,-20,13,20],[36,-21,12,12],[62,-21,12,12],[33,6,14,10],[56,7,15,11]]){
    solid(20,16.42,1.53,oval(u,v,a,b));
    solid(u===5?54:11,17.94,.47,oval(u,v,a-.85,b-.85));
  }
  for(const [u,v,r] of [[-29,-49,12],[32,-48,10]]){
    solid(53,23.7,2.15,oval(u,v,r,r*.82));
    solid(22,25.79,.15,oval(u,v,r+.36,r*.82+.36));
    solid(20,25.92,.11,oval(u,v,r-.22,r*.82-.22));
  }
  for(let j=-3;j<=3;j++)box(29,5+j*3,-20,.18,36*Math.sqrt(1-j*j/16),18.4,.16);
  for(const [u,v,w,d] of [[-116,5,63,88],[123,2,44,85],[7,33,125,11]]){
    box(20,u,v,w,d,16.44,.75);
    for(let j=0;j<w;j+=4)box(11,u-w/2+j,v,.27,d,17.18,.18);
  }
  // The centre deck is open at ground level. Two blue shade rows sit above.
  solid(52,deck-.55,.55,way1568643366);
  for(let u=-63;u<80;u+=9){
    for(const v of [53,72,91])box(11,u,v+u*.024,.7,.7,0,deck);
  }
  for(const v of [60,81])for(let j=0;j<15;j++){
    const u=-58+j*9.28,t=v+u*.024;
    box(29,u,t,.22,.26,deck,3.01);
    box(54,u,t,9.22,11.4,deck+2.95,.17);
    for(const a of [-4.56,0])box(11,u+a,t,.13,11.53,deck+3.12,.1);
  }
  for(let j=0;j<16;j++)box(11,-62+j*9.2,95.64+j*.224,9.28,.46,deck-.69,1.39);
}
