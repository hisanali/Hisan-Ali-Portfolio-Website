/* Sahra Retreat: the scroll film. A desert of linear dunes built from a displaced plane,
   a shader sky that runs from sunset to night, two star layers (with a Milky Way band),
   glowing tents and a lantern path to the camp. The camera glides down a dune corridor as
   you scroll. Renders only while the film is on screen and the tab is visible. */
import * as THREE from '/templates/lib/three.module.min.js';

// ---------- noise ----------
const hash = (x, y) => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const noise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y, o = 4) => { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x * f, y * f); n += a; a *= .5; f *= 2.03; } return s / n; };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (() => { let s = 7; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296; })();

// ---------- the desert ----------
const pathX = (z) => 13 * Math.sin(z * 0.011 + 0.4) + 6 * Math.sin(z * 0.027);
const CAMP_Z = -262, CAMP_X = pathX(CAMP_Z) + 4;

function duneH(x, z) {
  const w = fbm(x * 0.006 + 2, z * 0.004 + 5);
  const dx = x - pathX(z), d = Math.abs(dx);
  // ridges run alongside the corridor, which sits in an interdune trough; they wander more further out
  const u = (dx + ((w - 0.5) * 90 + Math.sin(z * 0.008) * 16) * sm(30, 150, d)) / 78 + 0.04;
  const f = u - Math.floor(u);
  const tri = f < 0.64 ? f / 0.64 : (1 - f) / 0.36;          // gentle windward side, steep slip face
  const shape = Math.pow(tri, 1.55);
  const amp = (13 + w * 16 + 7 * noise(x * 0.011, z * 0.019)) * (0.5 + 0.5 * sm(18, 90, d));
  let h = shape * amp;
  h += 1.8 * Math.pow(1 - Math.abs(Math.sin(z * 0.06 + x * 0.025 + fbm(x * 0.03, z * 0.03) * 3)), 2.2) * (0.35 + shape * 0.65);
  h += (noise(x * 0.35, z * 0.12) - 0.5) * 0.35;           // ripples
  const corr = sm(5, 26, d);
  h = h * corr + (1 - corr) * (1.1 + noise(x * 0.08, z * 0.08) * 0.9);
  const dc = Math.hypot(x - CAMP_X, (z - CAMP_Z) * 1.2);
  const cf = sm(16, 36, dc);
  return h * cf + (1 - cf) * 1.0;
}

// ---------- time-of-day keys (progress 0..1) ----------
const KEYS = [
  { p: 0,    el: 7,   zen: '#3b4790', hor: '#f6ad7a', glow: '#ffae6a', sun: '#ffe2b8', sunI: 2.7, hs: '#f0b48c', hg: '#6e3c2a', hi: 1.25, fog: '#e9a07a', stars: 0,   camp: 0,   moon: 0,   exp: 1.0 },
  { p: .26,  el: 0.3, zen: '#2c2e6c', hor: '#f2865a', glow: '#ff7a45', sun: '#ffb070', sunI: 1.7, hs: '#d8836c', hg: '#4b2a2c', hi: 1.0,  fog: '#d97b5e', stars: 0,   camp: .08, moon: 0,   exp: 1.0 },
  { p: .46,  el: -5,  zen: '#191a4c', hor: '#93607f', glow: '#c0617a', sun: '#c06a6a', sunI: .18, hs: '#5f5290', hg: '#2a1f3a', hi: .85,  fog: '#6a4f7a', stars: .35, camp: .45, moon: .15, exp: 1.05 },
  { p: .68,  el: -13, zen: '#0a0b2b', hor: '#2a2b62', glow: '#3b3070', sun: '#000000', sunI: 0,   hs: '#3a4486', hg: '#141026', hi: .62,  fog: '#232552', stars: 1,   camp: .9,  moon: .4,  exp: 1.15 },
  { p: 1,    el: -20, zen: '#05061b', hor: '#1d1f4d', glow: '#232055', sun: '#000000', sunI: 0,   hs: '#313a7a', hg: '#0e0b1e', hi: .58,  fog: '#1a1c48', stars: 1,   camp: 1,   moon: .45, exp: 1.2 },
];
const COLS = ['zen', 'hor', 'glow', 'sun', 'hs', 'hg', 'fog'];
KEYS.forEach((k) => COLS.forEach((c) => (k[c] = new THREE.Color(k[c]))));
const look = { el: 0, sunI: 0, hi: 0, stars: 0, camp: 0, moon: 0, exp: 1 };
COLS.forEach((c) => (look[c] = new THREE.Color()));
function sampleKeys(p) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = sm(0, 1, (p - a.p) / (b.p - a.p));
  for (const k of ['el', 'sunI', 'hi', 'stars', 'camp', 'moon', 'exp']) look[k] = lerp(a[k], b[k], t);
  for (const c of COLS) look[c].copy(a[c]).lerp(b[c], t);
  return look;
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,244,214,1)'); r.addColorStop(.18, 'rgba(255,200,120,.85)'); r.addColorStop(.5, 'rgba(255,150,70,.22)'); r.addColorStop(1, 'rgba(255,120,50,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function startFilm({ canvas, reduce = false, onReady, onFail }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('no gl');
  } catch (_) { onFail && onFail(); return null; }

  const small = Math.min(innerWidth, innerHeight) < 700 || innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xe9a07a, 90, 470);
  const camera = new THREE.PerspectiveCamera(small ? 58 : 48, 1, 0.5, 2400);

  // terrain
  const W = 420, D = 640, Z0 = -170;
  const geo = new THREE.PlaneGeometry(W, D, small ? 120 : 200, small ? 180 : 300);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cT = new THREE.Color('#a4552f'), cB = new THREE.Color('#d0814c'), cC = new THREE.Color('#ebb47e'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i) + Z0;
    const h = duneH(x, z);
    pos.setXYZ(i, x, h, z);
    c.copy(cT).lerp(cB, sm(0, 9, h)).lerp(cC, sm(13, 30, h));
    const n = (noise(x * 0.2, z * 0.2) - .5) * 0.06;
    colors[i * 3] = c.r + n; colors[i * 3 + 1] = c.g + n; colors[i * 3 + 2] = c.b + n;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const terrain = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  scene.add(terrain);

  // lights
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  const moon = new THREE.DirectionalLight(0x9fb0ff, 0);
  moon.position.set(-0.6, 0.7, 0.35);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
  scene.add(sun, sun.target, moon, hemi);
  const fire = new THREE.PointLight(0xff8f45, 0, 46, 1.6);
  fire.position.set(CAMP_X, 4, CAMP_Z + 4);
  scene.add(fire);

  // sky dome
  const skyU = {
    uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uSun: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3() }, uSunA: { value: 1 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 uZen,uHor,uGlow,uSun,uSunDir;uniform float uSunA;varying vec3 vDir;
      void main(){vec3 d=normalize(vDir);float h=d.y;
        float t=pow(smoothstep(-.04,.62,h),.6);vec3 col=mix(uHor,uZen,t);
        float s=max(dot(d,normalize(uSunDir)),0.);float band=exp(-abs(h-.015)*10.);
        col+=uGlow*(pow(s,5.)*.5+pow(s,36.)*.55)*(.35+.65*band);col+=uGlow*band*.1;
        col=mix(col,uSun*1.6,smoothstep(.99935,.99968,s)*uSunA);col+=uSun*pow(s,700.)*uSunA*.9;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -2;
  scene.add(sky);

  // stars + milky way
  const starU = { uTime: { value: 0 }, uNight: { value: 0 }, uPR: { value: renderer.getPixelRatio() } };
  const starMat = new THREE.ShaderMaterial({
    uniforms: starU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: `attribute float aSize;attribute float aPh;attribute vec3 aCol;uniform float uTime,uNight,uPR;varying float vA;varying vec3 vC;
      void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
        float tw=.72+.28*sin(uTime*(.8+aPh*2.2)+aPh*40.);vec3 wp=normalize((modelMatrix*vec4(position,0.)).xyz);
        vA=uNight*tw*smoothstep(-.01,.16,wp.y);vC=aCol;gl_PointSize=aSize*uPR;}`,
    fragmentShader: `varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);a=smoothstep(.5,.18,d);gl_FragColor=vec4(vC,min(1.,a*vA));}`,
  });
  const mkStars = (n, place, size, tint) => {
    const p = new Float32Array(n * 3), s = new Float32Array(n), ph = new Float32Array(n), col = new Float32Array(n * 3);
    const v = new THREE.Vector3(), cc = new THREE.Color();
    for (let i = 0; i < n; i++) {
      place(v); v.normalize().multiplyScalar(1200);
      p.set([v.x, v.y, v.z], i * 3); s[i] = size(); ph[i] = rnd();
      cc.set(tint()); col.set([cc.r, cc.g, cc.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(s, 1));
    g.setAttribute('aPh', new THREE.BufferAttribute(ph, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    return new THREE.Points(g, starMat);
  };
  const tints = ['#ffffff', '#fff4e0', '#dfe6ff', '#ffe2c4', '#cfd9ff'];
  const stars = new THREE.Group();
  stars.add(mkStars(small ? 2600 : 4200, (v) => v.set(rnd() * 2 - 1, rnd() * 1.05 - .05, rnd() * 2 - 1), () => 2.6 + Math.pow(rnd(), 6) * 7, () => tints[(rnd() * tints.length) | 0]));
  const axis = new THREE.Vector3(0.35, 0.55, 0.76).normalize(), b1 = new THREE.Vector3(1, 0, 0).cross(axis).normalize(), b2 = axis.clone().cross(b1);
  stars.add(mkStars(small ? 1800 : 3400, (v) => {
    const a = rnd() * Math.PI * 2, off = (rnd() + rnd() + rnd() - 1.5) * 0.16;
    v.copy(b1).multiplyScalar(Math.cos(a)).addScaledVector(b2, Math.sin(a)).addScaledVector(axis, off);
  }, () => 1.1 + rnd() * 1.8, () => (rnd() < .5 ? '#c9c4ff' : '#f2dcc8')));
  stars.renderOrder = -1;
  scene.add(stars);

  // camp: glowing tents, lanterns, fire
  const tentMat = new THREE.MeshLambertMaterial({ color: '#e8d2b0', emissive: '#ff9f4a', emissiveIntensity: 0 });
  const camp = new THREE.Group();
  const cone = new THREE.ConeGeometry(2.4, 3.4, 10, 1, true), dome = new THREE.SphereGeometry(2.7, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI * 0.95 + (i / 10) * Math.PI * 0.9;
    const r = 15 + (i % 2) * 5;
    const x = CAMP_X + Math.cos(a) * r, z = CAMP_Z + Math.sin(a) * r * 0.75;
    const m = new THREE.Mesh(i % 3 === 1 ? dome : cone, tentMat);
    m.position.set(x, duneH(x, z) + (i % 3 === 1 ? 0 : 1.7), z);
    camp.add(m);
    const edge=new THREE.MeshBasicMaterial({color:0x47271f});
    const seam=new THREE.LineBasicMaterial({color:0x894627});
    const ground=duneH(x,z);
    const radius=i%3===1?2.7:2.4;
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6;
      const pts=[];
      for(let j=0;j<=10;j++){
        const t=j/10;
        const r=radius*(i%3===1?Math.sin(t*Math.PI/2):t)+.025;
        const h=i%3===1?2.7*Math.cos(t*Math.PI/2):3.4*(1-t);
        pts.push(new THREE.Vector3(x+r*Math.cos(a),ground+h,z+r*Math.sin(a)));
      }
      camp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),seam));
    }
    const entry=new THREE.Mesh(new THREE.BoxGeometry(1.25,1.78,1.48),edge);
    entry.position.set(x,ground+.89,z+radius-.58);
    camp.add(entry);
    const door=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.62),new THREE.MeshBasicMaterial({color:0xffbc63}));
    door.position.set(x,ground+.81,z+radius+.17);
    camp.add(door);
  }
  const majlis = new THREE.Mesh(new THREE.BoxGeometry(10, 2.2, 4), tentMat);
  majlis.position.set(CAMP_X + 2, 2.1, CAMP_Z - 12);
  camp.add(majlis);
  const timber=new THREE.MeshBasicMaterial({color:0x351e1c});
  for(let i=0;i<=8;i++){
    const beam=new THREE.Mesh(new THREE.BoxGeometry(.16,2.4,.2),timber);
    beam.position.set(CAMP_X-3+i*1.25,2.2,CAMP_Z-9.95);
    camp.add(beam);
  }
  const awning=new THREE.Mesh(new THREE.BoxGeometry(11,.18,5),timber);
  awning.position.set(CAMP_X+2,3.35,CAMP_Z-12);
  camp.add(awning);
  const stone=new THREE.DodecahedronGeometry(.25);
  const rock=new THREE.MeshLambertMaterial({color:0x644033});
  for(let i=0;i<18;i++){
    const m=new THREE.Mesh(stone,rock);
    const a=i*Math.PI/9;
    m.position.set(CAMP_X+Math.cos(a)*1.12,1.11,CAMP_Z+4+Math.sin(a)*1.12);
    m.rotation.set(i,i*3,i*7);
    camp.add(m);
  }
  scene.add(camp);

  const glowTex = glowTexture();
  const lampPos = [];
  for (let z = -175; z > CAMP_Z + 12; z -= 6.5) {
    const x = pathX(z);
    lampPos.push(x - 5.5, duneH(x - 5.5, z) + 0.8, z, x + 5.5, duneH(x + 5.5, z) + 0.8, z - 3.2);
  }
  for (let i = 0; i < 11; i++) { const a = -Math.PI * 0.95 + (i / 10) * Math.PI * 0.9, r = 15 + (i % 2) * 5; const x = CAMP_X + Math.cos(a) * (r - 3.6), z = CAMP_Z + Math.sin(a) * (r - 3.6) * .75; lampPos.push(x, duneH(x, z) + 1, z); }
  const lampGeo = new THREE.BufferGeometry();
  lampGeo.setAttribute('position', new THREE.Float32BufferAttribute(lampPos, 3));
  const lampMat = new THREE.PointsMaterial({ map: glowTex, size: 2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false });
  const lamps = new THREE.Points(lampGeo, lampMat);
  scene.add(lamps);
  const fireGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false }));
  fireGlow.position.set(CAMP_X, 1.6, CAMP_Z + 4); fireGlow.scale.set(6, 6, 1);
  scene.add(fireGlow);

  // Place the lamps on low posts. A pool of light follows each dune slope.
  const brass = new THREE.MeshLambertMaterial({color:0x452519});
  const post = new THREE.CylinderGeometry(.09,.12,.84,8);
  const lantern = new THREE.CylinderGeometry(.12,.12,.32,8);
  const wick = new THREE.MeshBasicMaterial({color:0xffcf78});
  const halo = new THREE.SpriteMaterial({map:glowTex,color:0xff9a38,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
  for(let j=0;j<lampPos.length;j+=3){
    const [x,y,z]=lampPos.slice(j,j+3);
    const base=new THREE.Mesh(post,brass),light=new THREE.Mesh(lantern,wick);
    base.position.set(x,y-.48,z);light.position.set(x,y,z);
    const pool=new THREE.Sprite(halo);
    pool.position.set(x,y-.72,z);pool.scale.set(4,.9,1);
    camp.add(base,light,pool);
  }
  const flames=Array.from({length:19},(_,i)=>{
    const flame=new THREE.Mesh(new THREE.ConeGeometry(.24,1,7),new THREE.MeshBasicMaterial({color:i%2?0xff9824:0xffe792}));
    flame.position.set(CAMP_X+.48*Math.sin(i*4),1,CAMP_Z+4+.42*Math.cos(i*4));
    camp.add(flame);
    return flame;
  });
  // A bank over the western crest, descent along the valley, then a low dolly into camp.
  const route = new THREE.CatmullRomCurve3([
    [-18,37,35],[-29,29,-12],[-15,13,-56],[9,8,-103],
    [4,12,-149],[-9,17,-190],[-6,9,-221],[-9,4,-241],[CAMP_X+1,2.8,CAMP_Z+13]
  ].map(([x,y,z])=>new THREE.Vector3(x,y,z)));
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
  function cameraAt(p,time){
    const u=p*(1.16-.16*p);
    route.getPoint(u,camPos);
    const {x,z}=camPos;
    camPos.y=Math.max(camPos.y,duneH(x,z)+2.5);
    const skyLift=sm(.43,.65,p)*(1-sm(.67,.86,p));
    const approach=sm(.73,1,p);
    camTgt.set(lerp(pathX(z-65),CAMP_X,approach),
      lerp(camPos.y-12+24*skyLift+11*sm(.68,.83,p),2.45,approach),lerp(z-65,CAMP_Z+4,approach));
    flames.forEach((m,i)=>{
      m.scale.y=.55+.46*Math.sin(time*12+i*5)+.35*Math.cos(time*5+i)*Math.cos(time*5+i);
      m.position.y=1+m.scale.y/2;
      m.rotation.z=.23*Math.sin(time*6+i);
    });
    halo.opacity=sm(.35,.75,p)*.65;
  }

  // apply time-of-day + camera
  const sunDir = new THREE.Vector3();
  const SUN_AZ = 0.29;
  function apply(p, time) {
    const L = sampleKeys(p);
    const el = THREE.MathUtils.degToRad(L.el);
    sunDir.set(Math.sin(SUN_AZ) * Math.cos(el), Math.sin(el), -Math.cos(SUN_AZ) * Math.cos(el));
    skyU.uZen.value.copy(L.zen); skyU.uHor.value.copy(L.hor); skyU.uGlow.value.copy(L.glow); skyU.uSun.value.copy(L.sun);
    skyU.uSunDir.value.copy(sunDir); skyU.uSunA.value = sm(-2.5, 0.5, L.el);
    scene.fog.color.copy(L.fog);
    sun.color.copy(L.sun); sun.intensity = L.sunI; sun.position.copy(sunDir).multiplyScalar(100);
    hemi.color.copy(L.hs); hemi.groundColor.copy(L.hg); hemi.intensity = L.hi;
    moon.intensity = L.moon;
    renderer.toneMappingExposure = L.exp;
    starU.uNight.value = L.stars; starU.uTime.value = time;
    stars.rotation.y = p * 0.12 + (reduce ? 0 : time * 0.0025);
    const flick = reduce ? 1 : 0.9 + 0.1 * Math.sin(time * 9) * Math.sin(time * 5.3);
    tentMat.emissiveIntensity = L.camp * 0.24;
    lampMat.opacity = L.camp; lampMat.size = small ? 2.4 : 2.0;
    fireGlow.material.opacity = L.camp * flick;
    fire.intensity = L.camp * 17 * flick;
    cameraAt(reduce ? 0.34 : p, time);
    camera.position.copy(camPos); camera.lookAt(camTgt);
    sky.position.copy(camera.position); stars.position.copy(camera.position);
  }

  // sizing
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 62 : (small ? 56 : 48);
    camera.updateProjectionMatrix();
    dirty = true;
  }
  let dirty = true;
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  // loop
  let target = 0, cur = 0, running = false, visible = true, raf = 0, last = performance.now(), t0 = last, failed = false;
  function frame(now) {
    raf = 0;
    if (!running || failed) return;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 3.2);
    const moving = Math.abs(target - cur) > 0.0002;
    cur += (target - cur) * k;
    if (!reduce || moving || dirty) {
      apply(cur, (now - t0) / 1000);
      renderer.render(scene, camera);
      dirty = false;
    }
    if (!reduce || Math.abs(target - cur) > 0.0002) raf = requestAnimationFrame(frame);
  }
  function kick() { if (running && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function update() { running = visible && !document.hidden && !failed; if (running) kick(); }
  document.addEventListener('visibilitychange', update);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); failed = true; onFail && onFail(); });

  resize();
  apply(0, 0);
  renderer.render(scene, camera);
  onReady && onReady();
  update();

  return {
    renderFrame(p) {
      apply(p, p * 12);
      renderer.render(scene, camera);
    },
    setProgress(p) { target = Math.min(1, Math.max(0, p)); dirty = true; kick(); },
    setVisible(v) { visible = v; update(); },
    setReduce(r) { reduce = r; dirty = true; kick(); },
  };
}
