// Muttrah promenade, OSM way 200154446, © OpenStreetMap contributors (ODbL).
// Local metres east and south. Sea edge follows increasing x.
export const origin=[265614.52,-237845.44];
export const bank=[[-272.1, -340.35], [-238.19, -260.25], [-213.64, -214.58], [-195.96, -185.0], [-167.06, -144.23], [-144.11, -115.27], [-123.63, -91.78], [-106.11, -74.15], [-94.07, -64.9], [-81.56, -55.78], [-66.5, -47.16], [-48.99, -38.21], [-34.17, -32.26], [-16.42, -27.24], [1.74, -24.06], [16.74, -22.54], [22.66, -21.94], [50.96, -21.65], [70.59, -23.92], [86.02, -27.07], [101.43, -30.62], [117.67, -36.16], [136.59, -45.08], [156.55, -57.23], [170.17, -65.48], [180.84, -70.86], [196.63, -76.57], [214.08, -81.13], [231.98, -83.16], [246.38, -83.27], [263.77, -82.39], [281.48, -78.87], [297.96, -74.03], [310.48, -68.26], [336.62, -54.66], [348.33, -49.69], [358.02, -47.47], [369.49, -46.72], [380.32, -46.9]];
export const inner=[[381.45, -41.52], [371.79, -40.89], [362.75, -41.33], [354.26, -42.32], [345.98, -44.51], [335.06, -48.69], [298.18, -66.56], [279.62, -72.8], [262.71, -75.82], [246.59, -76.35], [232.03, -76.07], [215.75, -74.13], [198.43, -69.84], [183.46, -64.1], [172.5, -58.59], [160.45, -51.05], [139.09, -37.02], [122.66, -29.12], [104.62, -22.08], [103.37, -24.96], [87.27, -20.04], [71.48, -17.22], [52.85, -15.27], [22.6, -15.27], [16.6, -15.86], [1.29, -17.36], [-16.74, -21.24], [-26.42, -24.21], [-28.04, -21.6], [-37.31, -24.2], [-45.04, -27.35], [-44.01, -30.17], [-51.01, -32.86], [-68.14, -41.35], [-82.74, -50.0], [-96.16, -59.53], [-108.82, -69.36], [-128.34, -89.18], [-147.12, -110.78], [-150.44, -109.28], [-161.86, -123.6], [-160.08, -125.84], [-171.4, -141.18], [-199.27, -180.67], [-218.34, -211.67], [-230.26, -233.56], [-232.2, -232.67], [-242.81, -256.14], [-274.47, -330.66], [-277.41, -338.23]];

// Match height sampling and rendering at the narrow quay. The old mask
// smooths the vertical wall into a broad sandy slope. Fade inland and at ends.
function smooth(lo,hi,x){
  const t=Math.min(1,Math.max(0,(x-lo)/(hi-lo)));
  return t*t*(3-2*t);
}
export function quayHeight(x,z,h){
  x-=origin[0];z-=origin[1];
  if(x<-273||x>381||z>100||z<-500)return h;
  let i=1;
  while(i<bank.length-1 && bank[i][0]<x)i++;
  const [a,b]=bank[i-1],[c,d]=bank[i],k=(d-b)/(c-a);
  const gap=(z-b-(x-a)*k)/Math.hypot(1,k);
  const apron=29*(1-smooth(34,62,Math.abs(x)));
  const w=smooth(-272,-235,x)*(1-smooth(343,380,x))*smooth(-122,-66,gap)*(1-smooth(36+apron,79+apron,gap));
  return h+(1.85*smooth(-11,3,gap)-h)*w;
}
// Branching lookup only inside the harbour bounds. Keep the way data in
// one place for the CPU, vertex and fragment paths.
function lookup(i,j){
  if(j-i===1){
    const [a,b]=bank[i],[c,d]=bank[j],k=(d-b)/(c-a);
    return `return (p.y-(${b.toFixed(4)})-(p.x-(${a.toFixed(4)}))*${k.toFixed(7)})*${(1/Math.hypot(1,k)).toFixed(7)};`;
  }
  const m=(i+j)>>1;
  return `if(p.x<=${bank[m][0].toFixed(4)}){${lookup(i,m)}}else{${lookup(m,j)}}`;
}
export const quayGLSL=`
float bankGap(vec2 p){${lookup(0,bank.length-1)}}
vec2 quay(vec2 world){
  vec2 p=world-vec2(265614.52,-237845.44);
  if(p.x < -273. || p.x>381. || p.y>100. || p.y< -500.)return vec2(0.);
  float g=bankGap(p);
  float apron=29.*(1.-smoothstep(34.,62.,abs(p.x)));
  float w=smoothstep(-272.,-235.,p.x)*(1.-smoothstep(343.,380.,p.x))*smoothstep(-122.,-66.,g)*(1.-smoothstep(36.+apron,79.+apron,g));
  return vec2(g,w);
}`;
