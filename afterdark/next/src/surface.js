// Close-up detail for the big surfaces, worked out while drawing: no picture to download.
import * as THREE from 'three';
import { rng } from './build-rng.js';

/** three tiling patterns in one picture. red: soft clouds, green: cracks, blue: small stones */
export function grain() {
  const s = 512, c = document.createElement('canvas'), r = rng(31), g = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = s; g.fillStyle = '#808080'; g.fillRect(0, 0, s, s); const wrap = (x, y, l, f) => { for (const a of [0, s, -s]) for (const b of [0, s, -s]) if (x + a > -l && x + a < s + l && y + b > -l && y + b < s + l) f(x + a, y + b); };
  for (let i = 0; i < 5200; i++) { const v = 60 + r() * 180 | 0, x = r() * s, y = r() * s, q = .8 + r() * 2.6, a = r() * 3, k = .55 + r() * .45; g.fillStyle = `rgb(${v},${v},${v})`; wrap(x, y, 4, (X, Y) => { g.beginPath(); g.ellipse(X, Y, q, q * k, a, 0, 7); g.fill(); }); }
  const chips = g.getImageData(0, 0, s, s); g.fillStyle = '#000'; g.fillRect(0, 0, s, s); g.strokeStyle = '#fff'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { let a = r() * 6.3, x = r() * s, y = r() * s; for (let k = 0; k < 46; k++) { a += r() * 1.3 - .65; const l = 3 + r() * 6, X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = .5 + r() * 1.1 * (1 - k / 46); wrap(0, 0, 1e9, (p, q) => { g.beginPath(); g.moveTo(x + p, y + q); g.lineTo(X + p, Y + q); g.stroke(); }); x = X; y = Y; if (r() < .06) a += r() < .5 ? 1.2 : -1.2; } }
  const cr = g.getImageData(0, 0, s, s), oct = [4, 8, 16, 32, 64].map(n => [n, Float32Array.from({ length: n * n }, () => r())]), D = chips.data, e = t => t * t * (3 - 2 * t); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { let v = 0, a = .5; for (const [n, L] of oct) { const u = x / s * n, w = y / s * n, i = u | 0, j = w | 0, fu = e(u - i), fw = e(w - j), i1 = (i + 1) % n, j1 = (j + 1) % n; v += a * ((L[j * n + i] * (1 - fu) + L[j * n + i1] * fu) * (1 - fw) + (L[j1 * n + i] * (1 - fu) + L[j1 * n + i1] * fu) * fw); a *= .5; } const k = (y * s + x) * 4; D[k] = Math.max(0, Math.min(255, (v / .97 - .5) * 420 + 128)); D[k + 1] = cr.data[k]; }
  g.putImageData(chips, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
const F = {
  // plaster and stone: uneven colour, hairline cracks, splashed dirt at the foot, weed where the sea reaches
  wall: 5, stone: 5, road: 4.5, pave: 3.2, sand: 4,
};
const CODE = {
  wall: `float up=abs(vN2.y), foot=smoothstep(.35+.8*n1,0.,vW.y)*step(-.25,vW.y)*(1.-smoothstep(.5,.8,up)); diffuseColor.rgb*=(.84+.30*n1)*(.92+.16*n2)*(.94+.12*gr); diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.53,.45),foot*(.35+.45*n2)); diffuseColor.rgb*=1.-.42*texture2D(dt,m*.19).g*smoothstep(.5,.75,n1);`,
  road: `float a2=texture2D(dt,m*2.3).b, fade=smoothstep(26.,4.,length(vViewPosition)); diffuseColor.rgb*=(.80+.36*n1)*(.90+.20*n2)*mix(1.,.62+.72*mix(gr,a2,.45),.35+.65*fade); diffuseColor.rgb*=1.-.5*texture2D(dt,m*.13+.37).g*smoothstep(.45,.7,n1); roughSwing=(gr-.5)*.25-.10*smoothstep(.6,.8,n1);`,
  pave: `diffuseColor.rgb*=(.80+.36*n1)*(.90+.20*n2)*(.90+.20*gr); float gum=smoothstep(.90,.96,texture2D(dt,m*.31+.7).b)*smoothstep(.55,.75,n1); diffuseColor.rgb*=1.-.35*gum; roughSwing=(n2-.5)*.22;`,
  sand: `float rp=texture2D(dt,vec2(m.x*.09+n1*.3,m.y*.55)).r, lit2=smoothstep(.3,.7,texture2D(dt,m*.021).r); diffuseColor.rgb*=(.86+.28*rp)*(.90+.18*lit2); float dampen=smoothstep(-.92,-1.34,vW.y+(n1-.5)*.16); diffuseColor.rgb*=(.86+.26*n1)*(.88+.24*gr); diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.47,.45),dampen); roughSwing=-.72*dampen;`,
};
CODE.stone = CODE.wall + ` { float weed=smoothstep(-.35-.5*n1,-1.25,vW.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.040,.022)*(.5+n2),weed*.88); roughSwing=-.45*weed; }`;
/** adds the detail to a material's program; `kind` is one of the names above */
export function detail(s, kind, dt) {
  s.uniforms.dt = dt; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vN2;').replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz; vN2=mat3(modelMatrix)*objectNormal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vN2; uniform sampler2D dt; float roughSwing=0.;').replace('#include <map_fragment>', `#include <map_fragment>\n{ vec2 m=vMapUv*${F[kind].toFixed(1)}; float n1=texture2D(dt,m*.047).r, n2=texture2D(dt,m*.29+.31).r, gr=texture2D(dt,m*1.05).b; ${CODE[kind]} }`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+roughSwing,.05,1.);');
}
/** glass with a room behind it. Every pane carries its own size and character in its texture coordinates; see `paneUV`. */
export function room(s, u, grid) {
  Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=uv;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; uniform float day, lit; float hs(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }').replace('#include <emissivemap_fragment>', `{
    ${grid ? 'vec2 S=vec2(1.6,3.7), K=floor(vP/S), A=vP/S-K, q0=vP; float r1=hs(K+floor(vColor.r*40.)), ty=step(.74,hs(floor(K/vec2(3.,1.))+7.));' : 'vec2 K=floor(vP*.5), A=clamp(vP-2.*K-.5,0.,1.), S=K*.1, C=floor(sqrt(vColor.rg)*255.+.5), q0=(vP-2.*K-.5)*S; float ty=floor(sqrt(vColor.b)*3.2+.05), r1=hs(C*.0137+.37);'}
    float r2=fract(r1*57.31), r3=fract(r1*913.7); vec2 p=A*S; vec3 e1=dFdx(vViewPosition), e2=dFdy(vViewPosition), n=normalize(vNormal), a1=cross(e2,n), a2=cross(n,e1); float dt=dot(e1,a1); vec2 s1=dFdx(q0), s2=dFdy(q0); vec3 T=(a1*s1.x+a2*s2.x)/dt, B=(a1*s1.y+a2*s2.y)/dt, V=normalize(vViewPosition), d=vec3(dot(V,T),dot(V,B),max(.04,dot(V,n)));
    float far=length(vViewPosition), near=smoothstep(70.,18.,far), Z=2.4+r1*1.8; bool shop=ty>1.5&&ty<2.5; vec2 lo=vec2(-.5,S.y>2.05?-.05:-.85), hi=S+vec2(.5,.35);
    vec3 g=1./(abs(d)+1e-4); float tx=(d.x>0.?hi.x-p.x:p.x-lo.x)*g.x, tyy=(d.y>0.?hi.y-p.y:p.y-lo.y)*g.y, tz=Z*g.z, t=min(tz,min(tx,tyy)); vec3 h=vec3(p,0.)+d*t;
    vec3 paint=r2<.3?vec3(.62,.54,.42):r2<.6?vec3(.66,.63,.57):r2<.8?vec3(.46,.52,.50):vec3(.60,.44,.34), c=paint; float lamp=1.;
    if(t==tyy){ c=d.y>0.?vec3(.72):mix(vec3(.26,.17,.10),vec3(.42,.36,.30),step(.5,r3)); if(d.y>0.) lamp=1.+2.6*smoothstep(.34,.06,length(h.xz-vec2(S.x*.5,Z*.45))); } else if(t==tx) c*=.78; else { vec2 w=vec2((h.x-lo.x)/(hi.x-lo.x),h.y); if(w.x>.18+r3*.2&&w.x<.46+r3*.3&&w.y>.45&&w.y<1.15+r1*.4) c=mix(vec3(.20,.13,.08),vec3(.30,.36,.38),r3); if(w.x>.62&&w.y<.15+r2*.5) c*=.35; }
    float deep=exp(-h.z*.62); vec3 warm=mix(vec3(1.,.66,.34),vec3(1.,.86,.66),r3); float on=ty<.5?.02:shop?.35+.65*lit:ty<1.5?lit:.10+.3*lit; vec3 L=c*(day*.34*deep+warm*on*.85*lamp*(.55+.45*deep));
    if(shop){ float t1=1.25*g.z; vec2 q=p+d.xy*t1; float row=floor(q.y/.36), cell=floor(q.x/.105+row*3.7), hh=hs(vec2(cell,row)+C*.31), fy=fract(q.y/.36), fx=fract(q.x/.105+row*3.7); if(t1<t&&q.y<S.y*.86&&q.x>-.3&&q.x<S.x+.3&&fract(q.x/2.1+r1)>.10){ vec3 k=hh<.2?vec3(.62,.12,.08):hh<.4?vec3(.70,.50,.14):hh<.55?vec3(.12,.30,.20):hh<.7?vec3(.12,.22,.42):hh<.86?vec3(.72,.68,.58):vec3(.30,.12,.26); float top=.42+.40*fract(hh*37.); k=fy<.07?vec3(.55,.50,.42):fy<top&&fx>.08&&fx<.92?k*(.75+.35*sin(fx*3.14)):vec3(.05,.045,.04); k=mix(vec3(.26,.20,.16),k,near); L=k*(day*.26+warm*on*1.05); } }
    else if(ty<1.5){ float t0=.13*g.z; vec2 q=p+d.xy*t0; float e=min(q.x,S.x-q.x)/S.x, o=.05+.42*r2*r2, fold=mix(.86,.70+.30*sin(q.x*46.+sin(q.x*11.+r1*9.)*1.6),near); vec3 cl=r3<.35?vec3(.70,.64,.54):r3<.6?vec3(.52,.42,.30):r3<.8?vec3(.34,.42,.44):vec3(.48,.24,.18), CL=cl*fold*(day*.40+warm*on*.62); if(r1<.22){ float bl=S.y*(.25+.6*r3); if(q.y>S.y-bl){ float f=fract(q.y/.05); L=vec3(.66,.62,.54)*mix(.8,.55+.55*f,near)*(day*.38+warm*on*.5); } } else { if(r1>.66) L=mix(L,vec3(.72,.70,.66)*fold*(day*.36+warm*on*.7),.62); if(e<o) L=CL; } }
    vec2 b=min(p,S-p); L*=.35+.65*smoothstep(0.,.09,b.x)*smoothstep(-.02,.16,S.y-p.y); L+=vec3(.010,.009,.008)*day*smoothstep(.35,0.,p.y); diffuseColor.rgb=vec3(.012); totalEmissiveRadiance=L${grid ? '*mix(vec3(1.),vColor.rgb*2.2,.55)' : ''}; }`);
}
/** corner coordinates for `room`: the size in tenths of a metre, with the place inside the pane as the fraction */
export const paneUV = (w, h) => { const a = 2 * Math.min(99, Math.round(w * 10)) + .5, b = 2 * Math.min(99, Math.round(h * 10)) + .5; return (u, v) => [a + u, b + v]; };
/** and its colour: what is behind it (0 dark, 1 lit home, 2 shop, 3 hall) and a number to vary it by */
export const paneCol = (type, n) => ((60 + (n * 37 & 127)) << 16) | ((70 + (n * 53 & 127)) << 8) | type * 85;
