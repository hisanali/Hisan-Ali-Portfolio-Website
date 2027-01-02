import {survey5} from './ground.js';
// The land of Al Ma'bela in one sheet. A map of distances, worked out from the real streets and forecourts, tells every spot whether it is tarmac, paving, oil-dark yard or bare gravel, so edges stay sharp from any height.
import * as THREE from 'three';
import { CODE, F, RISE } from '../surface.js';
import { WAYS } from './ground.js';
import { PADS } from './map.js';

// the sheet's corner, how far it reaches along the street and how deep
const X0 = -1660, Z0 = -350, WIDE = 3180, SIZE = 1630;
/** what is left of the real streets past the inland end of the sheet: laid as plain strips, as the far roads are */
export const BEYOND = () => WAYS.filter(w => !w.bare && w.p.some(q => q[1] > Z0 + SIZE)).map(w => { const e = Z0 + SIZE - 1, l = []; w.p.forEach((q, i) => { const o = w.p[i - 1]; if (o && (o[1] > e) !== (q[1] > e)) { const u = (e - o[1]) / (q[1] - o[1]); l.push(o[0] + (q[0] - o[0]) * u, e); } if (q[1] > e) l.push(...q); }); return [w.k, l]; });
/** red: metres in from the edge of the tarmac (-3 to 6). green: how far inside a paved piece. blue: which paving */
export const across = n => Math.round(n * WIDE / SIZE);
export function survey(h) {
  const n = across(h), N = n * h, k = h / SIZE, kx = n / WIDE, D = new Float32Array(N).fill(-3), P = new Float32Array(N), T = new Uint8Array(N), px = v => Math.max(0, Math.min(n - 1, Math.floor((v - X0) * kx))), pz = v => Math.max(0, Math.min(h - 1, Math.floor((v - Z0) * k))), at = i => (i + .5) / kx + X0, az_ = j => (j + .5) / k + Z0;
  for (const w of WAYS) if (!w.bare) for (let s = 1; s < w.p.length; s++) { const [ax, az] = w.p[s - 1], [bx, bz] = w.p[s], dx = bx - ax, dz = bz - az, q = dx * dx + dz * dz || 1, m = w.w + 3;
    for (let j = pz(Math.min(az, bz) - m), J = pz(Math.max(az, bz) + m); j <= J; j++) for (let i = px(Math.min(ax, bx) - m), I = px(Math.max(ax, bx) + m), z = az_(j); i <= I; i++) { const x = at(i), t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / q)), ex = x - ax - dx * t, ez = z - az - dz * t, d = w.w - Math.sqrt(ex * ex + ez * ez), o = j * n + i; if (d > D[o]) D[o] = d; } }
  for (const { p, tone } of PADS) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, a = 0; p.forEach(([x, z], i) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); const [u, v] = p[(i + 1) % p.length]; a += x * v - u * z; }); const E = p.map(([x, z], i) => { const [u, v] = p[(i + 1) % p.length], l = Math.hypot(u - x, v - z) || 1, s = Math.sign(a) || 1; return [x, z, -(v - z) / l * s, (u - x) / l * s]; }), c = Math.round(tone * 255);
    for (let j = pz(z0 - 1), J = pz(z1 + 1); j <= J; j++) for (let i = px(x0 - 1), I = px(x1 + 1); i <= I; i++) { const x = at(i), z = az_(j); let d = 9; for (const [ex, ez, nx, nz] of E) d = Math.min(d, (x - ex) * nx + (z - ez) * nz); const g = Math.max(0, Math.min(1, .5 + d / 2)), o = j * n + i; if (g > P[o]) { P[o] = g; T[o] = c; } } }
  const o = new Uint8Array(N * 4); for (let i = 0; i < N; i++) { o[i * 4] = Math.max(0, Math.min(255, (D[i] + 3) / 9 * 255)); o[i * 4 + 1] = P[i] * 255; o[i * 4 + 2] = T[i]; o[i * 4 + 3] = 255; } const zero = q => { o[q * 4] = o[q * 4 + 1] = 0; }; for (let i = 0; i < n; i++) { zero(i); zero((h - 1) * n + i); } for (let j = 0; j < h; j++) { zero(j * n); zero(j * n + n - 1); } return o;
}
// younger, cleaner render than the old quarter's: keep the foot dust, calm the stains
CODE.wall = CODE.wall.replace('(.84+.30*n1)', '(.93+.13*n1)').replace('.42*texture2D', '.20*texture2D'); CODE.stone = CODE.stone.replace('(.84+.30*n1)', '(.92+.15*n1)').replace('.42*texture2D', '.22*texture2D');
RISE.wall = [.10, 1.3, .09, .37, .14]; CODE.wall = CODE.wall.replace('(.92+.16*n2)', '(.97+.06*n2)');
F.desert = 6; RISE.desert = [.62, 1.1, 0, 1, .1];
const STONES = CODE.sand.slice(CODE.sand.indexOf('if(ds<38.)'), CODE.sand.indexOf('diffuseColor.rgb*=mix(vec3(1.),t,land)'));
CODE.desert = `
  vec2 mu=(vW.xz-vec2(${X0}.,${Z0}.))/vec2(${WIDE}.,${SIZE}.); vec4 mk=texture2D(mask,mu); { ivec2 mz=textureSize(mask,0); mk.b=texelFetch(mask,clamp(ivec2(mu*vec2(mz)),ivec2(0),mz-1),0).b; } /* the kind of paving is a code: never blended between two pieces */ if(any(lessThan(mu,vec2(0.)))||any(greaterThan(mu,vec2(1.)))) mk=vec4(0.); float ds=length(vViewPosition), fw=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));
  float b1=texture2D(dt,vW.xz*.0071+.13).r, b2=texture2D(dt,vW.zx*.029).r, b3=texture2D(dt,vW.xz*.127).r, a2=texture2D(dt,m*2.3).b, crk=texture2D(dt,m*.13+.37).g, near1=smoothstep(30.,4.,ds);
  float ed=mk.r*9.-3., pad=smoothstep(.5-max(.03,fw*.5),.5+max(.03,fw*.5),mk.g), way=ed+(b3-.5)*.9*(1.-pad)+(gr-.5)*.22*(1.-pad), tar=smoothstep(-.03-fw,.03+fw,way);
  // open ground: pale gravel plain, packed darker where it is driven and walked on, sand blown thin over it
  float rp=mix(texture2D(dt,m*.17).r,texture2D(dt,m.yx*.61+.4).r,.45), pan=max(smoothstep(.42,.64,b1*.55+b2*.33+b3*.17),smoothstep(-3.,-.2,ed+(b2-.5)*2.)*.8); vec3 t=mix(vec3(.92,.92,1.00),vec3(.66,.66,.74),pan)*(.76+.48*b2)*(.90+.2*b3)*(.86+.28*rp); t=mix(t,vec3(1.02,1.02,1.12),smoothstep(.66,.86,b1*.4+(1.-b2)*.6)*.45);
  if(max(tar,pad)<.99){ ${STONES} }
  vec3 land=diffuseColor.rgb*t*(.86+.26*n1)*(.88+.24*gr), dust=vec3(.40,.335,.255)*(.8+.4*gr);
  // paving: small interlocking blocks, a sand joint round each, tyre-dark where cars stand
  { float dirt=step(.8,mk.b), conc=step(.6,mk.b)*(1.-dirt), red=step(.2,mk.b)*step(mk.b,.4), mx=step(.4,mk.b)*step(mk.b,.6), brn=step(.335,mk.b)*step(mk.b,.4), hx=step(.145,mk.b)*step(mk.b,.2); vec2 sb=vW.xz/vec2(.2,.1); if(brn>.5){ vec2 tz=abs(fract(vW.zx*vec2(10.,10.))-.5)-.25; sb=vW.xz/vec2(.225,.1125)+vec2(tz.x*.34,tz.y*.62); } float rw=floor(sb.y), cl=floor(sb.x-.5*mod(rw,2.)); vec2 f=abs(fract(vec2(sb.x-.5*mod(rw,2.),sb.y))-.5), h=RH(vec2(cl,rw)); float cls=1.-smoothstep(.10,.5,max(fwidth(sb.x),fwidth(sb.y))), jn=max(smoothstep(.455,.49,f.x),smoothstep(.41,.48,f.y))*cls; if(hx>.5){ vec2 hp=vW.xz/.24, hs=vec2(1.,1.7320508), ha=mod(hp,hs)-hs*.5, hb=mod(hp-hs*.5,hs)-hs*.5, hg=dot(ha,ha)<dot(hb,hb)?ha:hb; h=RH(floor((hp-hg)*2.+.5)); vec2 q=abs(hg); jn=smoothstep(.455,.49,max(q.x,dot(q,vec2(.5,.8660254))))*cls; }
    vec3 grey=vec3(.300,.285,.262), rd=mix(vec3(.285,.140,.100),vec3(.350,.262,.208),brn), c=mix(mix(grey,vec3(.46,.44,.40),hx),rd,max(red,mx*max(step(abs(fract(vW.x/4.8)-.5),.042),step(abs(fract(vW.z/4.8)-.5),.042)))); c*=mix(1.,.80+.42*h.x,cls); c*=mix(vec3(1.),vec3(1.05,.99,.90),h.y*cls); c=mix(c,dust*.72,jn*.75);
    vec2 sl=vW.xz/2.6; vec2 sf=abs(fract(sl)-.5); vec3 cc=vec3(.41,.385,.345)*(.90+.18*RH(floor(sl)).x)*(1.-.5*smoothstep(.494,.499,max(sf.x,sf.y))*near1); c=mix(c,cc,conc); c=mix(c,vec3(.205,.165,.125)*(.7+.6*b3)*(.8+.4*gr),dirt);
    c*=(.78+.40*n1)*(.88+.22*n2)*(.92+.16*gr); c*=1.-.40*smoothstep(.52,.78,texture2D(dt,vW.xz*.083+.21).r)*(.5+.5*b3); c=mix(c,dust,smoothstep(.55,.85,b2*.6+b3*.45)*.42); c*=1.-.35*smoothstep(.90,.96,texture2D(dt,m*.31+.7).b); land=mix(land,c,pad); roughSwing=mix(0.,(n2-.5)*.2-.12,pad); }
  // tarmac: sun-bleached and polished in the wheel tracks, patched, cracked, sand lying along both edges
  { float trk=smoothstep(.55,.0,abs(ed-1.55+(b3-.5)*.3))+smoothstep(.55,.0,abs(ed-3.35+(b3-.5)*.3)), pt=smoothstep(.70,.73,texture2D(dt,floor(vW.xz/vec2(3.7,1.9)+.3)*.219).r)*step(.8,ed)*step(.52,b1); vec3 c=vec3(.098,.095,.090)*(.78+.42*n1)*(.88+.24*n2)*mix(1.,.50+1.0*mix(gr,a2,.5),.35+.65*near1); c*=1.-.20*trk*(.6+.8*b2); c=mix(c,vec3(.060,.059,.058)*(.7+.6*a2),pt*.55); c*=1.-.6*crk*smoothstep(.45,.7,n1);
    float lie=smoothstep(1.7*b2+.35,-.1,way)*(1.-.55*pad)+.34*smoothstep(.55,.8,b2*.6+b3*.4)*(1.-.7*min(1.,trk)); c=mix(c,dust,clamp(lie,0.,1.)*.85); land=mix(land,c,tar); roughSwing=mix(roughSwing,(gr-.5)*.25-.14*trk-.08*smoothstep(.6,.8,n1),tar); }
  diffuseColor.rgb=land;`;
export function terrain(W, tier) {
  const n = tier ? 2112 : 1600, t = new THREE.DataTexture(survey(n), across(n), n); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = tier ? 8 : 4; t.needsUpdate = true;
  const m = W.m.ground = W.M({ map: W.m.sand.map, roughness: 1 }, { wet: 1, d: 'desert', noCast: 1 }), was = m.onBeforeCompile, mask = { value: t }; m.onBeforeCompile = s => { was.call(m, s); s.uniforms.mask = mask; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D mask;'); }; m.customProgramCacheKey = () => 'desert' + tier;
  const g = new THREE.PlaneGeometry(survey5?10600:4800, survey5?10600:4800, 48, 48).rotateX(-Math.PI / 2), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i), -P.getZ(i)); g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(P.count * 3).fill(255), 3, true));
  const o = W.land = new THREE.Mesh(g, m); o.receiveShadow = true; o.matrixAutoUpdate = false; W.scene.add(o); return o;
}
