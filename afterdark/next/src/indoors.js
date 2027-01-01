// Light and finishes for the rooms you can walk into. Daylight fades away from the windows, lamps pool on
// floors and walls, and corners darken, all worked out per pixel so no baked picture has to be downloaded.
import * as THREE from 'three';
import { ROOMS } from './lots.js';
import { OLD } from './oldplan.js';
import { DAY, LIT } from './world.js';

/** lamp grid of a room: how many across and how many deep */
export const grid = r => r.grid || [Math.max(2, Math.round((r.x1 - r.x0) / 3)), Math.max(2, Math.round((r.z1 - r.z0) / 3))];
const FINISH = {
  plaster: `diffuseColor.rgb*=.93+.10*n1; if(iN.y<-.5&&iK.w>1.5){ vec2 c=iW.xz/.6; float g=min(edge(c.x),edge(c.y)); diffuseColor.rgb*=1.-.35*g; diffuseColor.rgb*=.93+.12*tx(iW.xz*3.1).b; } else diffuseColor.rgb*=1.-.10*smoothstep(.5,.0,iW.y)*n2;`,
  plank: `float row=floor(iW.z/.145), off=ih(vec2(row,3.))*1.9, col=floor((iW.x+off)/1.7), to=ih(vec2(col,row)); float gr=tx(vec2(iW.x*.10+to*5.,iW.z*1.6+to)).r, fi=tx(vec2(iW.x*.22+to*3.,iW.z*7.)).r; diffuseColor.rgb*=(.66+.34*to)*(.70+.5*gr)*(.78+.40*fi); diffuseColor.rgb*=1.-.62*max(edge(iW.z/.145),edge2((iW.x+off)/1.7,fwidth(iW.x)/1.7)*.6); iR=(gr-.5)*.3;`,
  tile: `vec2 c=abs(iN.y)>.5?iW.xz/.6:vec2((abs(iN.x)>.5?iW.z:iW.x)/.15,iW.y/.075); if(abs(iN.y)<.5) c.x+=.5*mod(floor(c.y),2.); float to=ih(floor(c)); float vein=abs(iN.y)>.5?tx(iW.xz*.33+to*3.).r:.5; diffuseColor.rgb*=(.88+.16*to)*(.86+.28*vein); float g=max(edge2(c.x,abs(iN.y)>.5?fwidth(iW.x)/.6:fwidth(iW.x+iW.z)/.15),edge(c.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(abs(iN.y)>.5?.30:.62),g*.75); iR=.4*g+(to-.5)*.12;`,
  cloth: `vec2 q=abs(iN.y)>.6?iW.xz:abs(iN.x)>abs(iN.z)?iW.zy:iW.xy; float near=smoothstep(5.,.8,length(vViewPosition)); near*=1.-smoothstep(.5,1.8,max(length(dFdx(q)),length(dFdy(q)))*1150.); float wv=sin(q.x*1150.)*sin(q.y*1150.); diffuseColor.rgb*=(.86+.24*n1)*(1.+near*.13*wv)*(.92+.16*tx(q*2.7).b);`,
  none: '',
};
let U, was = '';
const fill = l => l.forEach((r, i) => { U.iB.value[i].set(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0); U.iD.value[i].set(r.h + (r.y || 0), ...grid(r), r.back ? 3 : { home: 0, old: 0, cafe: 1 }[r.kind] ?? 2); });
/** the shader knows four rooms at a time: the four nearest to `p` */
export function rooms(p) { if (!U) return; const l = (p.x < -150 ? [...ROOMS, ...OLD] : ROOMS).map(r => [Math.hypot((r.x0 + r.x1) / 2 - p.x, (r.z0 + r.z1) / 2 - p.z), r]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(q => q[1]), k = l.map(r => r.id).sort().join(); if (k !== was) { was = k; fill(l); } }
/** the same material, lit as a room */
export function inside(m, kind, dt) {
  if (!U) { const v = () => Array.from({ length: 4 }, () => new THREE.Vector4(9e9, 9e9, 1, 1)); U = { iB: { value: v() }, iD: { value: v() }, day: DAY, lit: LIT, idt: dt }; fill(ROOMS); }
  const c = m.clone(); c.userData = { ...m.userData };
  c.onBeforeCompile = s => {
    m.onBeforeCompile(s); Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 iW, iN;').replace('#include <project_vertex>', '#include <project_vertex>\niW=(modelMatrix*vec4(transformed,1.)).xyz; iN=mat3(modelMatrix)*objectNormal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 iW, iN; uniform vec4 iB[4], iD[4]; uniform float day, lit; uniform sampler2D idt; float iR=0.; vec4 iA, iK=vec4(3.,2.,2.,-1.);
      float ih(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } vec4 tx(vec2 p){ return texture2D(idt,p); }
      float edge2(float v,float f){ float d=.5-abs(fract(v)-.5), w=.007; return (1.-smoothstep(w,w+f,d))*w/(w+f*.6); } float edge(float v){ return edge2(v,fwidth(v)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n for(int i=0;i<4;i++){ vec2 q=iW.xz-iB[i].xy; if(q.x>-.02&&q.y>-.01&&q.x<iB[i].z+.02&&q.y<iB[i].w+.02){ iA=iB[i]; iK=iD[i]; } }
        if(iK.w>-.5){ float n1=tx(iW.xz*.11+iW.y*.17).r, n2=tx(iW.zx*.7+iW.y*.6).r; ${FINISH[kind]} }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+iR,.08,1.);' + (kind === 'tile' ? 'lensK=.75*max(0.,iN.y)*(1.-roughnessFactor);' : kind === 'plank' ? 'lensK=.45*max(0.,iN.y)*(1.-roughnessFactor);' : ''))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if(iK.w>-.5){ vec3 N=inverseTransformDirection(normal,viewMatrix); vec2 q=iW.xz-iA.xy, uv=.5-.5*cos(6.2832*q/iA.zw*iK.yz), e=iA.zw-q; float H=iK.x, h=iW.y/H, up=max(N.y,0.), dn=max(-N.y,0.), sd=1.-abs(N.y), p=uv.x*uv.y, sc=mix(uv.x,uv.y,N.x*N.x/(N.x*N.x+N.z*N.z+1e-4));
          float lamp=up*(.40+.42*p)+dn*(.40+.12*p)+sd*(.34+.44*sc*exp(-pow((h-.60)/.34,2.)));
          float bk=step(2.5,iK.w), sun=day*(exp(-max(mix(q.y,e.y,bk),0.)*.30)*(.16+.62*max(mix(-N.z,N.z,bk),0.)+.30*up+.16*sd)+.07);
          float ao=(1.-.42*exp(-max(q.x,0.)/.20)*(1.-abs(N.x)))*(1.-.42*exp(-max(e.x,0.)/.20)*(1.-abs(N.x)))*(1.-.42*exp(-max(e.y,0.)/.20)*(1.-abs(N.z)))*(1.-.42*exp(-max(iW.y,0.)/.16)*(1.-abs(N.y)))*(1.-.30*exp(-max(H-iW.y,0.)/.22)*(1.-abs(N.y)));
          vec3 tint=iK.w<.5?vec3(1.,.80,.58):iK.w<1.5?vec3(1.,.77,.52):vec3(.95,.98,1.); float on=iK.w<.5?mix(.42,.92,lit):iK.w<1.5?mix(.62,.95,lit):.92;
          reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*.12+diffuseColor.rgb*(tint*lamp*on+vec3(.92,.97,1.)*sun)*ao; reflectedLight.indirectSpecular*=.45*ao; reflectedLight.directDiffuse*=mix(.55,.04,smoothstep(7.,11.,length(vViewPosition))); }`);
  };
  c.customProgramCacheKey = () => 'in' + kind + m.customProgramCacheKey(); return c;
}
