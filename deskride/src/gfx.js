// Renderer, light, shared surface shading, and the macro lens (depth of field and grade).
import { BackSide, BoxGeometry, ClampToEdgeWrapping, Color, DataTexture, DepthTexture, DirectionalLight, HalfFloatType, HemisphereLight, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NoToneMapping, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RedFormat, RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, SphereGeometry, UnsignedByteType, UnsignedIntType, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget } from 'three';
import { DESK, LAMP } from './world.js';

export const PHONE = matchMedia('(pointer:coarse)').matches;
export const SUN = new Vector3(-0.42, 0.7, -0.6).normalize();
const white = new DataTexture(new Uint8Array([255]), 1, 1, RedFormat); white.needsUpdate = true;
export const U = { // shared by every surface: where the truck is (for its soft shade on the desk) and the props' baked shade
  uWh: { value: [0, 1, 2, 3].map(() => new Vector4(0, 50, 0, 1.35)) }, uBody: { value: new Matrix4() }, uAo: { value: white }, uLamp: { value: new Vector4(...LAMP.head, 0) }, uLampD: { value: new Vector3(...LAMP.aim).sub(new Vector3(...LAMP.head)).normalize() }, uDesk: { value: new Vector4(DESK.x0, DESK.z0, DESK.x1 - DESK.x0, DESK.z1 - DESK.z0) },
};
const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
export { NOISE };

// Standard material plus: local and world position, a little surface relief from a height function, and soft contact shade.
// o.color: GLSL that may change col, rough. o.bump: GLSL expression for height in cm, of q (local) and w (world). o.shade: extra ambient shade 0..1.
export function surface(props, o = {}) {
  const { clearcoat } = props, m = clearcoat ? new MeshPhysicalMaterial(props) : new MeshStandardMaterial(props), world = o.world !== false;
  if (+o.shade) o = { ...o, shade: 'uShade', uniforms: { ...o.uniforms, uShade: { value: +o.shade } } }; // a plain number becomes a setting, so such materials share one shader
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uniforms || {}); if (o.vertex) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + o.vertexPars).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + o.vertex);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL,vP,vG;varying vec2 vT;').replace('#include <project_vertex>', '#include <project_vertex>\nvL=position;{vec4 lp=vec4(transformed,1.);vec3 ln=objectNormal;\n#ifdef USE_INSTANCING\nlp=instanceMatrix*lp;ln=mat3(instanceMatrix)*ln;\n#endif\nvP=(modelMatrix*lp).xyz;vG=mat3(modelMatrix)*ln;}vT=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vL,vP,vG;varying vec2 vT;uniform vec4 uWh[4],uDesk,uLamp;uniform vec3 uLampD;uniform mat4 uBody;uniform sampler2D uAo;uniform float uShade;${NOISE}
${o.pars || ''}
float relief(vec3 q,vec3 w,vec2 t){return ${o.bump || '0.'};}
float shade(vec3 p,vec3 n){float a=1.;
${world ? `for(int i=0;i<4;i++){vec3 d=uWh[i].xyz-p;float l2=dot(d,d),r=uWh[i].w;a*=1.-.82*clamp(max(0.,dot(n,d)/sqrt(l2)+.25)*r*r/max(l2,r*r),0.,1.);}
vec3 q=(uBody*vec4(p,1.)).xyz;vec2 e=max(abs(q.xz)-vec2(5.2,1.9),0.);a*=1.-.72*exp(-dot(e,e)*.11)*max(0.,n.y*.7+.3)/(1.+max(0.,-q.y-3.2)*.35)*step(q.y,1.5);
if(p.y<.5)a*=mix(1.,texture2D(uAo,(p.xz-uDesk.xy)/uDesk.zw).r,max(0.,n.y));a*=mix(mix(.5,1.,smoothstep(0.,1.3,p.y)),1.,abs(n.y));` : ''}
${o.shade ? `a*=${o.shade};` : ''}return a;}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat rough=roughness;{vec3 col=diffuseColor.rgb;vec3 q=vL,w=vP;vec2 t=vT;${o.color || ''}\ndiffuseColor.rgb=col;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.bump ? `{float h=relief(vL,vP,vT);vec3 dx=dFdx(vP),dy=dFdy(vP);vec3 gn=normalize(vG);float hx=relief(vL+dFdx(vL),vP+dx,vT+dFdx(vT))-h,hy=relief(vL+dFdy(vL),vP+dy,vT+dFdy(vT))-h;vec3 r1=cross(dy,gn),r2=cross(gn,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 wn=normalize(abs(det)*gn-gr);normal=normalize((viewMatrix*vec4(wn,0.)).xyz)*(gl_FrontFacing?1.:-1.);}` : ''}`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n{float sh=shade(vP,normalize(vG));reflectedLight.indirectDiffuse*=sh;reflectedLight.indirectSpecular*=mix(sh,1.,.25);reflectedLight.directDiffuse*=mix(1.,sh,.35);
if(uLamp.w>.001){vec3 L=uLamp.xyz-vP;float d2=dot(L,L);L/=sqrt(d2);reflectedLight.directDiffuse+=uLamp.w*vec3(1.,.70,.40)*smoothstep(.70,.93,dot(-L,uLampD))*max(0.,dot(inverseTransformDirection(normal,viewMatrix),L))/d2*sh*diffuseColor.rgb;}
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=sh;
#endif
}`);
  };
  m.customProgramCacheKey = () => [world, o.color, o.bump, o.shade, o.vertex, o.pars].join('|'); m.name = props.name || ''; return m;
}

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
  return { sun, dome, follow(p) { t.copy(p); const a = Math.round(t.dot(right) / px) * px - t.dot(right), b = Math.round(t.dot(up) / px) * px - t.dot(up); t.addScaledVector(right, a).addScaledVector(up, b); sun.target.position.copy(t); sun.position.copy(t).addScaledVector(SUN, 60); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); } };
}

export class Lens {
  constructor() {
    this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new Scene(); this.u = { t: { value: null }, z: { value: null }, px: { value: new Vector2() }, nf: { value: new Vector2(0.6, 700) }, focus: { value: 24 }, blur: { value: 1 }, time: { value: 0 } };
    this.mat = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: this.u, defines: { TAPS: PHONE ? 20 : 34 }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: /* glsl */`
varying vec2 v;uniform sampler2D t,z;uniform vec2 px,nf;uniform float focus,blur,time;
float dist(vec2 u){float d=texture2D(z,u).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
float coc(float d){float s=d-focus;return s>0.?blur*clamp((s-7.)/(d*.9+14.),0.,1.):blur*.8*clamp((-s-focus*.34)/(d+2.),0.,.7);}
void main(){float d=dist(v),c=coc(d);vec3 s=min(texture2D(t,v).rgb,vec3(12.));float w=1.;
float R=max(c,.35*blur*step(.001,blur))*.021;float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*.9;
if(blur>0.)for(int i=0;i<TAPS;i++){float r=sqrt((float(i)+.5)/float(TAPS));a+=2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*R*px;float e=dist(u),k=coc(e);if(e>d)k=min(k,c*1.15);float m=smoothstep(r*R-.0011,r*R+.0004,k*.021);s+=min(texture2D(t,u).rgb,vec3(12.))*m;w+=m;}
s/=w;s*=.86;
s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14);s=clamp(s,0.,1.);
s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,1.09);vec2 q=v-.5;s*=1.-dot(q,q)*.42;
s=mix(s*12.92,1.055*pow(s,vec3(1./2.4))-.055,step(.0031308,s));s+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(41.7,289.1)))*45758.5)-.5)*.012;gl_FragColor=vec4(s,1.);}` });
    this.scene.add(new Mesh(new PlaneGeometry(2, 2), this.mat)); this.rt = null;
  }
  size(w, h, samples) { if (this.rt && this.rt.width === w && this.rt.height === h) return; if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); } const z = new DepthTexture(w, h, UnsignedIntType); this.rt = new WebGLRenderTarget(w, h, { type: HalfFloatType, samples, depthTexture: z, minFilter: LinearFilter, magFilter: LinearFilter }); this.u.t.value = this.rt.texture; this.u.z.value = z; this.u.px.value.set(Math.min(1, h / w), Math.min(1, w / h)); }
  render(r, scene, cam) { this.u.nf.value.set(cam.near, cam.far); r.setRenderTarget(this.rt); r.render(scene, cam); r.setRenderTarget(null); r.render(this.scene, this.cam); }
}
// Draws a procedural picture on the graphics card once and keeps it as a texture.
export function bake(renderer, w, h, body) {
  const rt = new WebGLRenderTarget(w, h, { type: UnsignedByteType, format: RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping }), s = new Scene(), m = new ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;' + NOISE + body }), q = new Mesh(new PlaneGeometry(2, 2), m); s.add(q);
  renderer.setRenderTarget(rt); renderer.render(s, new OrthographicCamera(-1, 1, 1, -1, 0, 1)); renderer.setRenderTarget(null); m.dispose(); q.geometry.dispose(); rt.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return rt.texture;
}
export { PerspectiveCamera, ClampToEdgeWrapping };
