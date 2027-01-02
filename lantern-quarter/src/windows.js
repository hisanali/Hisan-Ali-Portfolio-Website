// House windows: every pane looks into a small furnished room worked out in the shader (no pictures, no figures).
// uv is in metres from the lower left corner; colour carries seed, lamp level and width.
export const HOUSE = {
  key: 'house',
  pars: /* glsl */`
float gFrame, gCurtain; vec3 gRoom;
float hh(float n){ return fract(sin(n*91.345)*47453.5453); }
vec3 houseRoom(vec2 p, vec2 sz, float seed, float lamp, vec3 V){
  float D = 2.4+hh(seed+1.0)*1.4; vec3 lo = vec3(-0.7-hh(seed+2.0), -0.86, -D), hi = vec3(sz.x+0.7+hh(seed+3.0), sz.y+0.42, 0.0), q = vec3(p,0.0);
  vec3 a = (mix(lo,hi,step(0.0,V))-q)/(V+vec3(1e-5)); float t = min(min(a.x,a.y),a.z); vec3 h = q+V*t, n; vec3 c;
  float pal = hh(seed+4.0); vec3 wall = pal<0.25?vec3(0.44,0.36,0.25):pal<0.5?vec3(0.26,0.33,0.28):pal<0.75?vec3(0.42,0.27,0.21):vec3(0.30,0.33,0.38);
  if (t==a.y) { n = vec3(0,-sign(V.y),0); c = V.y<0.0 ? vec3(0.24,0.15,0.09)*(0.75+0.35*hh(floor(h.x*7.0))) : vec3(0.48,0.44,0.37)*(0.55+0.45*step(0.14,abs(fract(h.z*1.4)-0.5)*2.0)); }
  else if (t==a.x) { n = vec3(-sign(V.x),0,0); c = wall*0.92; if (h.y<0.05) c *= 0.55; }
  else { n = vec3(0,0,1); c = wall; if (h.y<0.05) c *= 0.55;
    float bx = h.x-sz.x*0.5+(hh(seed+5.0)-0.5)*0.9;
    if (hh(seed+6.0)<0.6) { float s = h.y-0.2; if (abs(bx)<0.62 && s>0.0 && s<1.05) { float r = floor(s/0.35), y = fract(s/0.35)*0.35, k = floor(bx*24.0+r*7.0), b = hh(k+seed*50.0); c = vec3(0.16,0.09,0.05); if (y<0.12+b*0.15 && b>0.12) c = mix(vec3(0.42,0.12,0.08), mix(vec3(0.12,0.24,0.20),vec3(0.55,0.42,0.22),hh(k+3.0)), hh(k+9.0))*(0.6+0.4*smoothstep(0.0,0.2,abs(fract(bx*24.0)-0.5)*2.0)); if (y>0.315) c = vec3(0.26,0.15,0.08); } }
    else { vec2 f = abs(vec2(bx,h.y-0.95))-vec2(0.30,0.24); float e = max(f.x,f.y); if (e<0.0) c = e>-0.045 ? vec3(0.34,0.22,0.09) : mix(vec3(0.30,0.34,0.36),vec3(0.16,0.20,0.12),smoothstep(-0.02,0.03,h.y-0.93+0.05*sin(bx*13.0+seed*9.0))); } }
  vec3 L = vec3(sz.x*(0.25+0.5*hh(seed+7.0)), sz.y*0.80, -D*0.52), d = L-h; float d2 = dot(d,d); float e = max(dot(n,d)/sqrt(d2),0.0)/(d2+0.22);
  float ao = smoothstep(-0.05,0.5,min(min(h.x-lo.x,hi.x-h.x),h.y-lo.y))*0.5+0.5;
  vec3 tint = mix(vec3(1.0,0.60,0.27),vec3(1.0,0.76,0.48),hh(seed+8.0)); vec3 col = c*(lamp*tint*(e*1.7+0.16)*ao + vec3(0.012,0.017,0.027)*(1.4+h.z*0.3));
  // the lamp itself: a shade on a cord, or a globe
  float tl = (L.z)/min(V.z,-1e-4); vec3 g = q+V*tl; if (tl<t) { vec2 o = g.xy-L.xy; float sh = 0.09-o.y*0.75; if (abs(o.x)<0.006 && o.y>0.1) col *= 0.25; else if (o.y<0.13 && o.y>-0.03 && abs(o.x)<max(sh,0.02)*1.35) col = mix(vec3(0.05,0.035,0.03), tint*1.15, lamp*smoothstep(0.14,-0.03,o.y))*(1.0-0.45*pow(abs(o.x)/(sh*1.35+0.01),2.0)); else col += lamp*tint*0.10*exp(-dot(o,o)*22.0); }
  // curtains just behind the glass, with folds; sometimes a half-drawn blind
  float tc = -0.10/min(V.z,-1e-4); vec2 k = q.xy+V.xy*tc; float w0 = sz.x*(0.13+0.16*hh(seed+9.0)), s = min(k.x,sz.x-k.x), hem = 0.03*sin(k.y*2.2+seed*20.0)+0.10*smoothstep(sz.y,0.0,k.y)*sin(k.y/sz.y*3.1416);
  vec3 cc = mix(vec3(0.50,0.42,0.30),mix(vec3(0.36,0.13,0.09),vec3(0.17,0.25,0.24),hh(seed+11.0)),step(0.45,hh(seed+10.0))); float px = length(vec2(dFdx(p.x),dFdy(p.x)))+length(vec2(dFdx(p.y),dFdy(p.y))); float fold = 0.55+0.45*sin(s*62.0+sin(k.y*3.0+seed*7.0)*1.3)*smoothstep(2.6,0.9,px*62.0); /* folds and slats melt together before they get finer than a pixel */
  gCurtain = 0.0; if (s<w0-hem) { gCurtain = 1.0; col = cc*(lamp*tint*0.30*(0.35+0.65*fold)*(0.7+0.3*smoothstep(0.0,sz.y,k.y))+vec3(0.030,0.037,0.052)*fold); }
  else if (hh(seed+12.0)<0.22 && k.y>sz.y*(0.45+0.35*hh(seed+13.0))) { gCurtain = 1.0; col = vec3(0.55,0.46,0.33)*(lamp*tint*0.42*(0.93+0.07*sin(k.y*150.0)*smoothstep(2.4,0.8,px*150.0))+vec3(0.04,0.045,0.06)); }
  return col;
}`,
  color: /* glsl */`{ vec2 q = vMapUv; float o = floor(q.x/8.0+1e-3); q.x -= o*8.0; vec2 sz = vec2(vColor.b*4.0, o/20.0); float seed = floor(vColor.r*512.0+0.5)/512.0*37.0; /* steadied: the hash magnifies the last bit of interpolation into two rooms at once */ 
    vec3 N = inverseTransformDirection(normalize(vNormal), viewMatrix), R = normalize(vec3(N.z,0.0,-N.x)), V = normalize(vWP-cameraPosition); vec3 v = vec3(dot(V,R),V.y,min(dot(V,N),-0.02));
    float nx = sz.x>1.3?3.0:2.0; vec2 e = min(q,sz-q); float bx = abs(fract(q.x/sz.x*nx-0.5+0.5)-0.0); bx = min(bx,1.0-bx)*sz.x/nx; float tr = abs(q.y-sz.y*0.64); float fw = min(min(min(e.x,e.y)-0.045, bx-0.016), tr-0.019); if (sz.y>1.1) fw = min(fw, abs(q.y-sz.y*0.32)-0.010);
    float aa = fwidth(q.x)+fwidth(q.y); gFrame = 1.0-smoothstep(-aa*0.5,aa*0.5,fw); vec3 paint = mix(vec3(0.20,0.15,0.11),mix(vec3(0.13,0.17,0.16),vec3(0.30,0.27,0.21),hh(seed+21.0)),step(0.4,hh(seed+20.0)));
    gRoom = houseRoom(q, sz, seed, vColor.g, v)*(1.0-gFrame); diffuseColor.rgb = mix(vec3(0.012), paint*(0.75+0.25*smoothstep(0.0,0.02,-fw)), gFrame); totalEmissiveRadiance = gRoom*0.92; }`,
  rough: 'roughnessFactor = mix(0.09, 0.7, gFrame);',
  lit: '{ float sp = max(reflectedLight.directSpecular.b, reflectedLight.directSpecular.r); reflectedLight.directSpecular *= (min(sp,0.05)+max(sp-0.05,0.0)/(1.0+9.0*max(sp-0.05,0.0)))/max(sp,1e-4); float si = max(reflectedLight.indirectSpecular.b, reflectedLight.indirectSpecular.r); reflectedLight.indirectSpecular *= (min(si,0.10)+max(si-0.10,0.0)/(1.0+5.0*max(si-0.10,0.0)))/max(si,1e-4); }', // old glass is never a mirror for the whole moon
  normal: '{ vec2 w = vec2(sin(vWP.y*3.1+vColor.r*40.0)+sin(vWP.x*2.3+vWP.z*2.7), sin(vWP.y*2.3+vColor.r*20.0)); normal = normalize(nonPerturbedNormal+vec3(w*0.010,0.0)); }',
};
