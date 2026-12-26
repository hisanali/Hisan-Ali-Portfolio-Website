// Renderer, light, shared surface shading, and the macro lens (depth of field and grade).
import { BackSide, BoxGeometry, ClampToEdgeWrapping, Color, DataTexture, DepthTexture, DirectionalLight, HalfFloatType, HemisphereLight, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NoToneMapping, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, ShaderChunk, RedFormat, RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, SphereGeometry, UnsignedByteType, UnsignedIntType, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget } from 'three';
import { DESK, LAMP } from './world.js';

export const PHONE = matchMedia('(pointer:coarse)').matches;
// The room's back wall is mostly window. Three tall ones, [x0, x1], from y0 to y1; bars every so often. The floor's sunlight is cut to their shape.
export const WINDOW = { z: -58.6, y0: 20, y1: 252, x: [[-150, -72], [-59, 19], [32, 110]], bar: [39, 46.4] };
export const SUN = new Vector3(-0.42, 0.7, -0.6).normalize();
const white = new DataTexture(new Uint8Array([255]), 1, 1, RedFormat); white.needsUpdate = true; const bright = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); bright.needsUpdate = true;
export const U = { // shared by every surface: where the truck is (for its soft shade on the desk) and the props' baked shade
  uWh: { value: [0, 1, 2, 3].map(() => new Vector4(0, 50, 0, 1.35)) }, uBody: { value: new Matrix4() }, uAo: { value: white }, uLamp: { value: new Vector4(...LAMP.head, 0) }, uLampD: { value: new Vector3(...LAMP.aim).sub(new Vector3(...LAMP.head)).normalize() }, uFloor: { value: bright }, uEye: { value: new Vector4(0, 0, 0, 0) }, uDesk: { value: new Vector4(DESK.x0, DESK.z0, DESK.x1 - DESK.x0, DESK.z1 - DESK.z0) },
};
const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
// Down in the room: which part of the sun gets in through the windows and past the desk, how much of the ceiling the desk hides, and the computer's glow.
const DOWN = /* glsl */`
float slab(vec2 a,vec2 c,vec2 h,float s){vec2 d=smoothstep(-s,s,h-abs(a-c));return d.x*d.y;}
float sunIn(vec3 p){if(p.z<-58.6)return 1.;vec3 L=vec3(${SUN.x},${SUN.y},${SUN.z});float t=(${WINDOW.z}-p.z)/L.z;vec2 w=p.xy+L.xy*t;float s=.18+t*.0055,o=0.;
o=slab(w,vec2(-111.,136.),vec2(39.,116.),s)+slab(w,vec2(-20.,136.),vec2(39.,116.),s)+slab(w,vec2(71.,136.),vec2(39.,116.),s)+slab(w,vec2(155.,28.),vec2(21.,98.),s)+slab(w,vec2(201.5,28.),vec2(21.,98.),s);float r=mod(w.x+20.+45.5,91.)-45.5;
o*=mix(smoothstep(1.5-s,1.5+s,abs(r))*smoothstep(1.4-s,1.4+s,abs(mod(w.y+3.2,46.4)-23.2)),1.,step(120.,w.x));
if(p.y<-3.1){float k=(-3.2-p.y)/L.y;vec2 q=p.xz+L.xz*k;o*=1.-slab(q,uDesk.xy+uDesk.zw*.5,uDesk.zw*.5,.12+k*.006);}return o;}
float cave(vec3 p){float h=max(.4,-3.2-p.y);vec2 a=p.xz-uDesk.xy,b=a-uDesk.zw;vec2 s=a/sqrt(a*a+h*h)-b/sqrt(b*b+h*h);return smoothstep(.06,.40,.25*s.x*s.y);}
float down(vec3 p){return smoothstep(-3.,-8.,p.y);}`;
export { NOISE, DOWN };

// Standard material plus: local and world position, the way a surface faces on the thing itself (vN) and in the room (vG), a little surface relief from a height function, and soft contact shade.
// o.color: GLSL that may change col, rough. o.bump: GLSL expression for height in cm, of q (local) and w (world). o.shade: extra ambient shade 0..1.
// Building a shader is the slow part of starting up, and most surfaces differ by a line or two. So surfaces of the same sort made
// together share one shader that holds all their lines, and each says which are its own (uKind). A sort closes once it has been built.
const sorts = new Map(), LINES = 10;
function join(o, sort) { let g = sorts.get(sort); if (!g || g.shut || g.kinds.length >= LINES) sorts.set(sort, g = { kinds: [], uniforms: {}, id: null, shut: false }); const id = [o.color, o.bump, o.shade].join('|'); let k = g.kinds.findIndex(q => q.id === id); if (k < 0) k = g.kinds.push({ id, color: o.color || '', bump: o.bump, shade: o.shade }) - 1; g.uniforms = { ...o.uniforms, ...g.uniforms }; return [g, k]; }
const pick = (kinds, f) => kinds.length === 1 ? f(kinds[0]) : kinds.map((q, i) => [i, f(q)]).filter(q => q[1]).map(([i, c]) => `if(uKind==${i}){${c}}`).join('else ');
export function surface(props, o = {}) {
  const { clearcoat } = props, room = o.room ? '1.' : 'down(vP)', m = clearcoat ? new MeshPhysicalMaterial(props) : new MeshStandardMaterial(props), world = o.world !== false;
  if (+o.shade) o = { ...o, shade: 'uShade', uniforms: { ...o.uniforms, uShade: { value: +o.shade } } }; // a plain number becomes a setting, so such materials share one shader
  const [g, kind] = join(o, [!!clearcoat, room, world, props.side, !!props.map, o.vertex, o.pars, /discard/.test(o.color)].join('|')); let kinds; const own = { uKind: { value: kind } };
  m.onBeforeCompile = s => {
    kinds = g.kinds; const bumpy = kinds.some(q => q.bump); Object.assign(s.uniforms, U, g.uniforms, o.uniforms || {}, own); if (o.vertex) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + o.vertexPars).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + o.vertex);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL,vP,vG,vN;varying vec2 vT;').replace('#include <project_vertex>', '#include <project_vertex>\nvL=position;vN=objectNormal;{vec4 lp=vec4(transformed,1.);vec3 ln=objectNormal;\n#ifdef USE_INSTANCING\nlp=instanceMatrix*lp;ln=mat3(instanceMatrix)*ln;\n#endif\nvP=(modelMatrix*lp).xyz;vG=mat3(modelMatrix)*ln;}vT=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vL,vP,vG,vN;varying vec2 vT;uniform int uKind;uniform vec4 uWh[4],uDesk,uLamp,uEye;uniform sampler2D uFloor;uniform vec3 uLampD;uniform mat4 uBody;uniform sampler2D uAo;uniform float uShade;${NOISE}${DOWN}
${o.pars || ''}
float relief(vec3 q,vec3 w,vec2 t){${pick(kinds, q => q.bump ? `return ${q.bump};` : '')}\nreturn 0.;}
float shade(vec3 p,vec3 n){float a=1.;
${world ? `for(int i=0;i<4;i++){vec3 d=uWh[i].xyz-p;float l2=dot(d,d),r=uWh[i].w;a*=1.-.82*clamp(max(0.,dot(n,d)/sqrt(l2)+.25)*r*r/max(l2,r*r),0.,1.);}
vec3 q=(uBody*vec4(p,1.)).xyz;vec2 e=max(abs(q.xz)-vec2(5.2,1.9),0.);a*=1.-.72*exp(-dot(e,e)*.11)*max(0.,n.y*.7+.3)/(1.+max(0.,-q.y-3.2)*.35)*step(q.y,1.5);
if(p.y<.5&&p.y>-1.)a*=mix(1.,texture2D(uAo,(p.xz-uDesk.xy)/uDesk.zw).r,max(0.,n.y));if(p.y<-73.4&&p.z>-58.)a*=mix(1.,texture2D(uFloor,(p.xz-vec2(-160.,-58.))/vec2(400.,388.)).r,max(0.,n.y));a*=mix(mix(.5,1.,smoothstep(0.,1.3,${o.room ? 'p.y+74.' : 'p.y<-1.?p.y+74.:p.y'})),1.,abs(n.y));` : ''}
${pick(kinds, q => q.shade ? `a*=${q.shade};` : '')}return a;}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat rough=roughness,coat=1.;{vec3 col=diffuseColor.rgb;vec3 q=vL,w=vP;vec2 t=vT;${pick(kinds, q => q.color)}\ndiffuseColor.rgb=col;}`)
      .replace('#include <lights_fragment_begin>', LIT(room, world))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=.62*coat;material.specularColor*=.3*coat;\n#endif') // under lacquer the colour itself hardly shines, and a shut line not at all
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${bumpy ? `{float h=relief(vL,vP,vT);vec3 dx=dFdx(vP),dy=dFdy(vP);vec3 gn=normalize(vG);float hx=relief(vL+dFdx(vL),vP+dx,vT+dFdx(vT))-h,hy=relief(vL+dFdy(vL),vP+dy,vT+dFdy(vT))-h;vec3 r1=cross(dy,gn),r2=cross(gn,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 wn=normalize(abs(det)*gn-gr);normal=normalize((viewMatrix*vec4(wn,0.)).xyz)*(gl_FrontFacing?1.:-1.);}` : ''}`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\nfloat lit=dot(gl_FragColor.rgb,vec3(1.));if(!(lit<1e4))gl_FragColor.rgb=diffuseColor.rgb*.4;else if(lit>16.)gl_FragColor.rgb*=16./lit;') // a sliver of a triangle can divide by zero; the sun on lacquer is only capped
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect/=1.+2.4*max(clearcoatSpecularIndirect.r,clearcoatSpecularIndirect.b); // the window shows in the lacquer without bleaching the colour under it
#endif
{float sh=shade(vP,normalize(vG)),dn=${room};if(dn>0.){vec3 gn=normalize(vG);float cv=cave(vP)*step(vP.y,-3.2);sh*=mix(1.,1.-cv*(${o.room ? '.81' : '.52'}+.10*gn.y),dn);reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(2.5));reflectedLight.indirectSpecular*=mix(1.,1.-.8*cv,dn);
vec3 G=vec3(${GLOW})-vP;float g2=dot(G,G);reflectedLight.directDiffuse+=dn*cv*vec3(1.,.36,.08)*260.*max(0.,.35+.65*dot(gn,G)/sqrt(g2))*step(vP.x,64.3)/(g2+60.)*diffuseColor.rgb;}reflectedLight.indirectDiffuse*=sh;reflectedLight.indirectSpecular*=mix(sh,1.,.25);reflectedLight.directDiffuse*=mix(1.,sh,.35);
if(uLamp.w>.001){vec3 L=uLamp.xyz-vP;float d2=dot(L,L);L/=sqrt(d2);reflectedLight.directDiffuse+=uLamp.w*vec3(1.,.70,.40)*smoothstep(.70,.93,dot(-L,uLampD))*max(0.,dot(inverseTransformDirection(normal,viewMatrix),L))/d2*sh*diffuseColor.rgb;}
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=sh;
#endif
}`);
  };
  m.customProgramCacheKey = () => { g.shut = true; return g.id ??= [world, o.room, o.vertex, o.pars, ...g.kinds.map(q => q.id)].join('|'); }; m.name = props.name || ''; return m;
}

const GLOW = '57.,-50.,-26.'; // in front of the computer's glass side
const LIT = (room, world) => ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', `$&float dn0=${room};if(dn0>0.){float si=sunIn(vP);${world ? 'if(vP.y<-73.4&&vP.z>-58.){vec2 fe=vP.xz-uEye.xy;si*=mix(1.,texture2D(uFloor,(vP.xz-vec2(-160.,-58.))/vec2(400.,388.)).g,smoothstep(300.,480.,dot(fe,fe)));}' : ''}directLight.color*=mix(1.,si,dn0);}`);
export function makeRenderer(canvas) {
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: 'high-performance' });
  r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.info.autoReset = false; return r;
}

// The room beyond the desk, already out of focus: a warm window wall, shelves, lamps far away.
const ROOM = /* glsl */`
vec3 room(vec3 d){float a=atan(d.z,d.x),y=d.y;vec3 c=mix(vec3(.34,.24,.17),vec3(.60,.49,.38),smoothstep(-.12,.65,y));c=mix(c,vec3(.13,.085,.06),smoothstep(.03,-.3,y));
float w=smoothstep(.42,.24,abs(a+2.1))*smoothstep(.02,.16,y)*smoothstep(1.05,.8,y);float w2=smoothstep(.27,.13,abs(a+.62))*smoothstep(.01,.12,y)*smoothstep(.62,.46,y);
c+=vec3(3.6,2.9,2.15)*w+vec3(1.55,1.22,.86)*w2;
float s=smoothstep(.62,.42,abs(a-.55));c=mix(c,vec3(.22,.14,.09)+.10*sin(a*46.)*vec3(.9,.55,.35),s*smoothstep(.45,.33,y)*smoothstep(-.06,.03,y)*.8);
c+=vec3(2.2,1.25,.55)*smoothstep(.10,.035,length(vec2(a-1.25,(y-.2)*1.1)))+vec3(.5,.28,.12)*smoothstep(.5,.0,length(vec2(a-1.25,y-.2)));
float e=smoothstep(.95,.75,abs(a-2.55));float bk=floor((a-1.6)*29.);float ht=.10+.075*h21(vec2(bk,floor((y+.05)*4.6)));vec3 bc=mix(vec3(.30,.10,.05),vec3(.12,.20,.20),h21(vec2(bk,floor((y+.05)*4.6)+9.)))*(.35+.9*h21(vec2(bk,3.)));
c=mix(c,vec3(.17,.10,.062),e*smoothstep(-.09,-.06,y)*smoothstep(.62,.59,y));c=mix(c,bc,e*step(-.05,y)*smoothstep(.56,.54,y)*step(fract((y+.05)*4.6)*.217,ht)*smoothstep(.02,.1,fract((a-1.6)*29.)));
c+=vec3(2.6,1.5,.68)*smoothstep(.085,.04,length(vec2(a+1.12,y-.24)))+vec3(.42,.24,.11)*smoothstep(.6,.0,length(vec2(a+1.12,y-.24)));
float pl=length(vec2((a+2.95)*.9,y-.2));c=mix(c,vec3(.060,.075,.036)*(.5+1.5*fbm(vec2(a*16.,y*18.))),smoothstep(.09,-.05,pl-.10-.16*fbm(vec2(a*7.,y*8.))));return c;}`;
export function makeLight(scene, renderer) {
  const mat = new ShaderMaterial({ side: BackSide, depthWrite: false, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;' + NOISE + ROOM + 'void main(){gl_FragColor=vec4(room(normalize(d)),1.);}' });
  const env = new Scene(), dome = new Mesh(new SphereGeometry(300, 32, 20), mat); env.add(dome);
  const top = new Mesh(new BoxGeometry(150, 2, 110), new MeshBasicMaterial({ color: new Color(4.2, 3.7, 3.0) })); top.position.set(-30, 190, -40); env.add(top); // a broad soft ceiling glow, for reflections along the paint
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.012, 1, 600).texture; pm.dispose(); env.remove(top); dome.renderOrder = -1; dome.frustumCulled = false; scene.add(dome); scene.environmentIntensity = 0.62;
  const sun = new DirectionalLight(0xffe2bf, 4.2), n = PHONE ? 2048 : 3072; sun.castShadow = true; sun.shadow.mapSize.set(n, n); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 110 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = PHONE ? 2 : 3.2; scene.add(sun, sun.target);
  scene.add(new HemisphereLight(0xfff0dc, 0xa8754a, 0.55));
  const right = new Vector3(0, 1, 0).cross(SUN).normalize(), up = SUN.clone().cross(right), t = new Vector3(), px = 50 / n;
  return { sun, dome, follow(p) { t.copy(p); U.uEye.value.set(p.x, p.z, 0, 0); const low = p.y < -1; if (low !== this.low) { this.low = low; const k = sun.shadow.camera; k.far = low ? 190 : 110; k.updateProjectionMatrix(); sun.shadow.bias = low ? -0.00024 : -0.0004; } const a = Math.round(t.dot(right) / px) * px - t.dot(right), b = Math.round(t.dot(up) / px) * px - t.dot(up); t.addScaledVector(right, a).addScaledVector(up, b); sun.target.position.copy(t); sun.position.copy(t).addScaledVector(SUN, low ? 95 : 60); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); } };
}

export class Lens {
  constructor() {
    this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new Scene(); this.u = { t: { value: null }, z: { value: null }, px: { value: new Vector2() }, nf: { value: new Vector2(0.6, 700) }, focus: { value: 24 }, blur: { value: 1 }, time: { value: 0 }, gain: { value: 0.86 }, taps: { value: PHONE ? 20 : 34 } }; this.taps = this.u.taps.value;
    this.mat = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: this.u, defines: { TAPS: PHONE ? 20 : 34 }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: /* glsl */`
varying vec2 v;uniform sampler2D t,z;uniform vec2 px,nf;uniform float focus,blur,time,gain,taps;
float dist(vec2 u){float d=texture2D(z,u).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
float coc(float d){float s=d-focus;return s>0.?blur*clamp((s-14.)/(d*1.1+34.),0.,1.):blur*.8*clamp((-s-focus*.4)/(d+2.),0.,.7);}
void main(){float d=dist(v),c=coc(d);vec3 s=min(texture2D(t,v).rgb,vec3(12.));float w=1.;
float R=max(c,.35*blur*step(.001,blur))*.0115;float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*.9;
if(blur>0.)for(int i=0;i<TAPS;i++){if(float(i)>=taps)break;float r=sqrt((float(i)+.5)/taps);a+=2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*R*px;float e=dist(u),k=coc(e);if(e>d)k=min(k,c*1.15);float m=smoothstep(r*R-.0011,r*R+.0004,k*.0115);s+=min(texture2D(t,u).rgb,vec3(12.))*m;w+=m;}
s/=w;s*=gain;
s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14);s=clamp(s,0.,1.);
s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,1.09);vec2 q=v-.5;s*=1.-dot(q,q)*.42;
s=mix(s*12.92,1.055*pow(s,vec3(1./2.4))-.055,step(.0031308,s));s+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(41.7,289.1)))*45758.5)-.5)*.012;gl_FragColor=vec4(s,1.);}` });
    this.scene.add(new Mesh(new PlaneGeometry(2, 2), this.mat)); this.rt = null;
  }
  size(w, h, samples) { if (this.rt && this.rt.width === w && this.rt.height === h) return; if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); } const z = new DepthTexture(w, h, UnsignedIntType); this.rt = new WebGLRenderTarget(w, h, { type: HalfFloatType, samples, depthTexture: z, minFilter: LinearFilter, magFilter: LinearFilter }); this.u.t.value = this.rt.texture; this.u.z.value = z; this.u.px.value.set(Math.min(1, h / w), Math.min(1, w / h)); }
  render(r, scene, cam) { this.u.nf.value.set(cam.near, cam.far); r.setRenderTarget(this.rt); r.render(scene, cam); r.setRenderTarget(null); r.render(this.scene, this.cam); }
}
// Baked shade arrives while you drive: it comes up over a second and a half, never all at once.
export function fade(u, d, w, h, format) {
  const old = u.value.image.data, from = old.length === d.length ? old.slice() : null, a = new Uint8Array(d.length), t = new DataTexture(a, w, h, format), N = 24; let n = 0;
  const step = () => { const k = n / N; for (let i = 0; i < a.length; i++) { const f = from ? from[i] : 255; a[i] = f + (d[i] - f) * k + 0.5; } t.needsUpdate = true; if (n++ < N) setTimeout(() => { if (u.value === t) step(); }, 60); };
  t.minFilter = t.magFilter = LinearFilter; t.unpackAlignment = 1; step(); u.value = t;
}
// Draws a procedural picture on the graphics card once and keeps it as a texture.
export function bake(renderer, w, h, body) {
  const rt = new WebGLRenderTarget(w, h, { type: UnsignedByteType, format: RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping }), s = new Scene(), m = new ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;' + NOISE + body }), q = new Mesh(new PlaneGeometry(2, 2), m); s.add(q);
  renderer.setRenderTarget(rt); renderer.render(s, new OrthographicCamera(-1, 1, 1, -1, 0, 1)); renderer.setRenderTarget(null); m.dispose(); q.geometry.dispose(); rt.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return rt.texture;
}
export { PerspectiveCamera, ClampToEdgeWrapping };
