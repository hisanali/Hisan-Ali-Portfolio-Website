// Falak Airways: dusk sky, sun, stars and the sea of clouds. Everything is drawn in shaders.
import { THREE, canvasTex, rng } from '/templates/falak-air/demo/gfx-util.js';

export const SUN = new THREE.Vector3(-0.86, 0.085, -0.5).normalize();
export const DECK_Y = -90;

const SKY_GLSL = /* glsl */`
uniform vec3 uSun;
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*vnoise(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
vec3 skyBase(vec3 d){
  float h=d.y;
  float az=dot(normalize(d.xz+vec2(1e-5)),normalize(uSun.xz))*.5+.5;
  float w3=pow(az,3.), w7=pow(az,7.);
  vec3 hor=mix(vec3(.40,.19,.24),vec3(1.35,.50,.12),w7);
  hor=mix(vec3(.16,.12,.27),hor,.35+.65*w3);
  vec3 mid=mix(vec3(.085,.07,.25),vec3(.66,.22,.27),w7);
  vec3 up2=vec3(.024,.042,.165), zen=vec3(.006,.011,.05);
  float t=clamp(h,0.,1.);
  vec3 c=mix(hor,mid,smoothstep(0.,.075,t));
  c=mix(c,up2,smoothstep(.045,.24,t));
  c=mix(c,zen,smoothstep(.2,.7,t));
  return c;
}
vec3 skyHaze(vec3 d){ vec3 e=normalize(vec3(d.x,0.012,d.z)); return skyBase(e); }
`;

function puffAtlas() {
  return canvasTex(512, 512, (c) => {
    const r = rng(7);
    c.fillStyle = '#000'; c.fillRect(0, 0, 512, 512);
    for (let q = 0; q < 4; q++) {
      const ox = (q % 2) * 256 + 128, oy = (q >> 1) * 256 + 128;
      for (let i = 0; i < 26; i++) {
        const a = r() * Math.PI * 2, d = Math.pow(r(), 0.8) * 48, s = 24 + r() * 38;
        const x = ox + Math.cos(a) * d * 1.15, y = oy + Math.sin(a) * d * 0.7 + 8;
        const g = c.createRadialGradient(x, y, 0, x, y, s), gv = Math.floor(70 + r() * 185);
        g.addColorStop(0, `rgba(255,${gv},0,.5)`); g.addColorStop(0.5, `rgba(255,${gv},0,.26)`); g.addColorStop(1, `rgba(255,${gv},0,0)`);
        c.fillStyle = g; c.beginPath(); c.arc(x, y, s, 0, Math.PI * 2); c.fill();
      }
    }
  }, { srgb: false });
}

export function createSky({ mobile = false } = {}) {
  const U = {
    uSun: { value: SUN.clone() }, uTime: { value: 0 }, uDrift: { value: 0 }, uEnv: { value: 0 },
    uCam: { value: new THREE.Vector3() }, uSunV: { value: new THREE.Vector2(1, 0) }, uMap: { value: puffAtlas() }
  };
  const defs = { OCT: mobile ? 4 : 5 };

  const domeMat = new THREE.ShaderMaterial({
    uniforms: U, defines: defs, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=modelViewMatrix*vec4(position,0.);gl_Position=projectionMatrix*vec4(p.xyz,1.);}`,
    fragmentShader: `precision highp float;varying vec3 vD;uniform float uTime,uEnv;${SKY_GLSL}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){
  vec3 d=normalize(vD);
  vec3 c=skyBase(d);
  if(d.y<0.){ c=mix(skyHaze(d),vec3(.05,.07,.17),smoothstep(0.,-.35,d.y)*(1.-uEnv*.6)); }
  float s=max(dot(d,uSun),0.);
  c+=vec3(1.25,.55,.2)*pow(s,10.)*.32+vec3(1.5,.8,.38)*pow(s,90.)*.9+vec3(1.6,1.1,.6)*pow(s,900.)*2.4;
  c+=vec3(1.,.6,.28)*smoothstep(.99988,.99996,s)*mix(60.,22.,uEnv);
  // thin high cirrus near the sunset
  float az=atan(d.z,d.x);
  float ci=fbm(vec2(az*7.,d.y*46.+az*1.5))*fbm(vec2(az*3.+4.,d.y*9.));
  ci=smoothstep(.2,.42,ci)*smoothstep(.02,.1,d.y)*smoothstep(.42,.16,d.y);
  c+=ci*mix(vec3(.10,.10,.22),vec3(.95,.42,.26),pow(max(dot(normalize(d.xz),normalize(uSun.xz))*.5+.5,0.),2.))*.55;
  // stars high up, away from the glow
  vec3 q=d*170.;vec3 ip=floor(q);vec3 fp=fract(q)-.5;float r=h3(ip);
  float st=smoothstep(.17,0.,length(fp))*step(.972,r);
  st*=(.55+.45*sin(uTime*1.7+r*90.))*smoothstep(.16,.6,d.y)*(1.-pow(s,3.));
  c+=vec3(.9,.95,1.2)*st*1.6*(1.-uEnv);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(hash21(gl_FragCoord.xy)-.5)/200.*(1.-uEnv);
}`
  });

  const deckMat = new THREE.ShaderMaterial({
    uniforms: U, defines: defs, depthWrite: false,
    vertexShader: `varying vec3 vP;varying vec3 vMV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vMV=mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision highp float;varying vec3 vP;varying vec3 vMV;uniform float uDrift;uniform vec3 uCam;${SKY_GLSL}
float field(vec2 p){return fbm(p*.0011)*.74+fbm(p*.0047+3.7)*.26;}
void main(){
  float vDist=length(vMV);
  vec2 p=vP.xz-vec2(0.,uDrift);
  vec2 sh=normalize(uSun.xz);
  float n=field(p), n2=field(p+sh*90.);
  float lit=clamp((n-n2)*16.+.4,0.,1.);
  float dens=smoothstep(.34,.6,n);
  vec3 dir=normalize(vP-uCam);
  float az=dot(normalize(dir.xz),sh)*.5+.5, sf=pow(az,2.5);
  vec3 shade=vec3(.03,.042,.14), sun=mix(vec3(.5,.3,.4),vec3(1.2,.5,.2),sf), top=mix(vec3(.2,.17,.34),vec3(.5,.27,.34),sf);
  vec3 c=mix(shade,mix(top,sun,lit),lit*.9+.05);
  c*=.45+.8*dens;
  c=mix(vec3(.01,.018,.065),c,smoothstep(.26,.5,n));
  float hz=1.-exp(-vDist/15000.);
  c+=vec3(1.3,.5,.18)*pow(az,6.)*.3*dens;
  c=mix(c,skyHaze(dir),hz*hz*(3.-2.*hz));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
  });

  const deckGeo = new THREE.PlaneGeometry(90000, 90000).rotateX(-Math.PI / 2).translate(0, DECK_Y, 0);

  // cumulus towers and puffs rising out of the deck
  const N = mobile ? 200 : 320, L = 5200, HALF = L / 2;
  const r = rng(11), base = new Float32Array(N * 4), rnd = new Float32Array(N * 4);
  let k = 0;
  while (k < N) {
    const far = r() < 0.42;
    let cx = (r() - 0.5) * (far ? 7000 : 2600), cz = (r() - 0.5) * L;
    const clear = far ? 800 : 70;
    if (Math.abs(cx) < clear) cx = Math.sign(cx || 1) * (clear + Math.abs(cx));
    const tower = far ? 0.6 + r() * 1.5 : r() * 0.9, cnt = 4 + Math.floor(r() * 6);
    for (let i = 0; i < cnt && k < N; i++, k++) {
      const up = i / cnt, s = (far ? 330 : 150) * (1.25 - up * 0.6) * (0.7 + r() * 0.6);
      base[k * 4] = cx + (r() - 0.5) * s * 1.5;
      base[k * 4 + 1] = DECK_Y - s * 0.12 + up * tower * (far ? 110 : 26);
      base[k * 4 + 2] = cz + (r() - 0.5) * s * 1.5;
      base[k * 4 + 3] = s;
      rnd[k * 4] = (r() - 0.5) * 0.5; rnd[k * 4 + 1] = Math.floor(r() * 4); rnd[k * 4 + 2] = r() < 0.5 ? -1 : 1; rnd[k * 4 + 3] = 0.8 + r() * 0.4;
    }
  }
  const puffGeo = new THREE.InstancedBufferGeometry();
  puffGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  puffGeo.setIndex([0, 1, 2, 0, 2, 3]);
  const aOff = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
  const aRnd = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
  puffGeo.setAttribute('aOff', aOff); puffGeo.setAttribute('aRnd', aRnd);
  puffGeo.instanceCount = N;
  const puffMat = new THREE.ShaderMaterial({
    uniforms: U, defines: defs, transparent: true, depthWrite: false, premultipliedAlpha: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec4 aOff;attribute vec4 aRnd;varying vec2 vQ;varying vec2 vUv;varying float vDist;varying vec3 vW;varying float vB;
void main(){
  vec4 mv=modelViewMatrix*vec4(aOff.xyz,1.);
  float c=cos(aRnd.x),s=sin(aRnd.x);vec2 q=position.xy;
  vQ=q;vec2 rq=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
  mv.xy+=rq*aOff.w*.5;vDist=length(mv.xyz);vW=aOff.xyz;vB=aRnd.w;
  vec2 t=vec2(q.x*aRnd.z,q.y)*.5+.5;
  vUv=(t+vec2(mod(aRnd.y,2.),floor(aRnd.y*.5)))*.5;
  gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision highp float;varying vec2 vQ;varying vec2 vUv;varying float vDist;varying vec3 vW;varying float vB;
uniform sampler2D uMap;uniform vec2 uSunV;uniform vec3 uCam;uniform float uDrift;${SKY_GLSL}
void main(){
  vec4 tx=texture2D(uMap,vUv);
  vec2 np=vQ*2.4+vW.xz*.013;
  float nz=vnoise(np)*.6+vnoise(np*2.3+7.)*.4;
  float a=smoothstep(.16,.66,tx.r*(.5+nz));
  float lit=clamp(.4+dot(vQ,uSunV)*.8+vQ.y*.2+(tx.g/max(tx.r,.05)-.6)*.8+(nz-.5)*.7,0.,1.);
  vec3 dir=normalize(vW-uCam);
  float az=dot(normalize(dir.xz),normalize(uSun.xz))*.5+.5, sf=pow(az,2.5);
  vec3 shade=vec3(.035,.05,.16), sun=mix(vec3(.52,.32,.42),vec3(1.25,.52,.22),sf), top=mix(vec3(.2,.18,.35),vec3(.5,.28,.36),sf);
  vec3 c=mix(shade,mix(top,sun,lit),lit)*vB;
  float hz=1.-exp(-vDist/15000.);
  c=mix(c,skyHaze(dir),hz*hz*(3.-2.*hz));
  a*=smoothstep(60.,220.,vDist)*(1.-smoothstep(${(HALF - 500).toFixed(1)},${HALF.toFixed(1)},abs(vW.z)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor=vec4(gl_FragColor.rgb*a,a);
}`
  });

  const order = new Uint16Array(N), depth = new Float32Array(N), zs = new Float32Array(N);
  for (let i = 0; i < N; i++) order[i] = i;
  const cmp = (a, b) => depth[b] - depth[a];
  const fwd = new THREE.Vector3(), cl = new THREE.Vector3(), qi = new THREE.Quaternion();
  let drift = 0;

  function addTo(scene) {
    const g = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), domeMat);
    dome.frustumCulled = false; dome.renderOrder = -10;
    const deck = new THREE.Mesh(deckGeo, deckMat); deck.frustumCulled = false; deck.renderOrder = -9;
    const puffs = new THREE.Mesh(puffGeo, puffMat); puffs.frustumCulled = false; puffs.renderOrder = -8;
    g.add(dome, deck, puffs);
    scene.add(g);
    return g;
  }

  return {
    U, addTo,
    tick(dt) { U.uTime.value += dt; drift += dt * 34; U.uDrift.value = drift; },
    // call right before rendering a scene: sorts the puffs for this camera and sets view uniforms
    prepare(camera, group) {
      qi.copy(group.quaternion).invert();
      cl.copy(camera.position).applyQuaternion(qi);
      U.uCam.value.copy(cl);
      camera.getWorldDirection(fwd).applyQuaternion(qi);
      for (let i = 0; i < N; i++) {
        let z = base[i * 4 + 2] + drift;
        z = ((z + HALF) % L + L) % L - HALF;
        zs[i] = z;
        depth[i] = (base[i * 4] - cl.x) * fwd.x + (base[i * 4 + 1] - cl.y) * fwd.y + (z - cl.z) * fwd.z;
      }
      order.sort(cmp);
      const A = aOff.array, R = aRnd.array;
      for (let j = 0; j < N; j++) {
        const i = order[j];
        A[j * 4] = base[i * 4]; A[j * 4 + 1] = base[i * 4 + 1]; A[j * 4 + 2] = zs[i]; A[j * 4 + 3] = base[i * 4 + 3];
        R[j * 4] = rnd[i * 4]; R[j * 4 + 1] = rnd[i * 4 + 1]; R[j * 4 + 2] = rnd[i * 4 + 2]; R[j * 4 + 3] = rnd[i * 4 + 3];
      }
      aOff.needsUpdate = true; aRnd.needsUpdate = true;
      // sun direction as seen on screen, to light the sunward side of every puff
      const sv = fwd.copy(SUN).applyQuaternion(group.quaternion).transformDirection(camera.matrixWorldInverse);
      const l = Math.hypot(sv.x, sv.y) || 1, w = Math.min(1, l * 1.6);
      U.uSunV.value.set(sv.x / l * w, sv.y / l * w);
    },
    // a tiny scene of just the sky, used to bake reflections
    envScene() {
      const s = new THREE.Scene();
      const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), domeMat); dome.frustumCulled = false;
      const deck = new THREE.Mesh(deckGeo, deckMat); deck.frustumCulled = false;
      s.add(dome, deck);
      return s;
    }
  };
}
