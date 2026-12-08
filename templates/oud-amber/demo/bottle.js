/* Oud & Amber hero: a faceted glass perfume bottle built from primitives, a gold cap,
   a liquid that fills and refills, drifting smoke and gold flecks. Drag to turn.
   Falls back to the SVG bottle in the page when WebGL is unavailable. */
import * as THREE from '/templates/lib/three.module.min.js';

const hero = document.getElementById('top');
const canvas = document.getElementById('hero-gl');
const stage = document.getElementById('stage');
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail() { hero.classList.remove('gl-on'); hero.classList.add('no-gl'); }

try { init(); } catch (_) { fail(); }

function init() {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL2 unavailable');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const CAMZ = 11;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  camera.position.set(0, 0, CAMZ);
  const HALF = Math.tan(THREE.MathUtils.degToRad(15));

  /* warm studio baked into an environment map */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: 0x0c0204, side: THREE.BackSide })));
  const panel = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  panel(10, 4, new THREE.Color(6, 4.3, 2.6), 0, 12, 2);
  panel(4, 11, new THREE.Color(5.2, 2.5, 1.0), -10, 1, 6);
  panel(3, 12, new THREE.Color(2.6, 0.9, 0.8), 11, 1, -3);
  panel(9, 2, new THREE.Color(1.3, 0.9, 0.7), 0, -4, 12);
  panel(0.45, 9, new THREE.Color(6, 5.2, 4.4), 6, 2, 9);
  panel(0.35, 9, new THREE.Color(4.2, 3, 2), -5, 2, 10);
  scene.environment = pmrem.fromScene(studio, 0.03).texture;
  pmrem.dispose();

  scene.add(new THREE.AmbientLight(0xffe2c8, 0.1));
  const key = new THREE.DirectionalLight(0xffd9b0, 0.85); key.position.set(-3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a6a, 1.0); rim.position.set(4, 2, -4); scene.add(rim);

  /* backdrop: an opaque amber glow the glass can refract */
  const bgU = {
    uC: { value: new THREE.Vector2() }, uS: { value: new THREE.Vector2(4, 4) }, uA: { value: new THREE.Vector3(1, 1, 1) }, uT: { value: 0 },
    c0: { value: new THREE.Color('#c96a2c') }, c1: { value: new THREE.Color('#8d2b1e') },
    c2: { value: new THREE.Color('#3d0d16') }, c3: { value: new THREE.Color('#16050a') },
  };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: bgU, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec2 uC; uniform vec2 uS; uniform vec3 uA; uniform float uT; uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec2 p = vP - uC;
        float r = length(p / uS);
        vec3 col = mix(c0, c1, smoothstep(0.0, 0.3, r));
        col = mix(col, c2, smoothstep(0.28, 0.66, r));
        col = mix(col, c3, smoothstep(0.6, 1.05, r));
        // an arched niche of light behind the bottle
        float a = uA.x, top = uA.z;
        float d = p.y > top ? length(vec2(p.x, p.y - top)) - a : max(abs(p.x) - a, -(p.y + uA.y));
        float inside = 1.0 - smoothstep(-0.01 * a, 0.01 * a, d);
        float vy = clamp((p.y + uA.y) / (top + a + uA.y), 0.0, 1.0);
        vec3 niche = mix(c2 * 1.1, c1 * 1.25, pow(clamp(1.0 - abs(vy - 0.5) * 1.5, 0.0, 1.0), 1.5));
        niche *= 0.7 + 0.3 * smoothstep(a, 0.0, abs(p.x));
        // mashrabiya lattice inside the niche: it bends through the glass
        vec2 q = p / (0.26 * a);
        float l1 = abs(fract(q.x + q.y) - 0.5), l2 = abs(fract(q.x - q.y) - 0.5);
        float lat = exp(-min(l1, l2) / 0.05);
        vec2 cq = fract(vec2(q.x + q.y, q.x - q.y) * 0.5) - 0.5;
        float star = exp(-length(cq) / 0.06);
        float fade = smoothstep(-uA.y, -uA.y + 0.9 * a, p.y) * (0.55 + 0.45 * smoothstep(a, 0.2 * a, abs(p.x)));
        niche += c0 * (lat * 0.7 + star * 0.9) * fade;
        col = mix(col, niche, inside * 0.85);
        vec3 goldc = vec3(1.0, 0.62, 0.28);
        col += goldc * exp(-abs(d) / (0.012 * a)) * 0.55;
        col += goldc * exp(-max(d, 0.0) / (0.28 * a)) * 0.08 * (1.0 - inside);
        float a2 = a * 1.12, top2 = top;
        float d2 = p.y > top2 ? length(vec2(p.x, p.y - top2)) - a2 : max(abs(p.x) - a2, -(p.y + uA.y));
        col += goldc * exp(-abs(d2) / (0.006 * a)) * 0.22;
        float shaft = 0.5 + 0.5 * sin(vP.x * 0.8 + vP.y * 0.3 + uT * 0.06);
        col += c0 * 0.04 * shaft * (1.0 - smoothstep(0.0, 1.1, r));
        col += (h(gl_FragCoord.xy) - 0.5) * 0.006;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  bg.position.z = -8;
  scene.add(bg);

  /* materials */
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.03, transmission: 1, thickness: 0.6, ior: 1.52, dispersion: 0.3,
    attenuationColor: new THREE.Color('#ffe3c4'), attenuationDistance: 2.4, clearcoat: 1, clearcoatRoughness: 0.02,
    specularIntensity: 1, envMapIntensity: 1.0, flatShading: true,
  });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe9b863, metalness: 1, roughness: 0.2, envMapIntensity: 1.35, flatShading: true });
  const goldSmooth = new THREE.MeshStandardMaterial({ color: 0xe9b863, metalness: 1, roughness: 0.25, envMapIntensity: 1.3 });
  const liqCol = new THREE.Color(window.oudAmber?.scents?.[window.oudAmber.current]?.col || '#c0621e');
  // The liquid tints whatever the glass refracts: a multiply layer drawn over the glass,
  // plus a faint additive glow, so the lattice behind still shows through in colour.
  const tintOf = (c) => c.clone().lerp(new THREE.Color('#ffffff'), 0.08);
  const glowOf = (c) => c.clone().multiplyScalar(0.16);
  const liquidMat = new THREE.MeshBasicMaterial({ color: tintOf(liqCol), vertexColors: true, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendEquation: THREE.AddEquation });
  const glowMat = new THREE.MeshBasicMaterial({ color: glowOf(liqCol), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const stone = new THREE.MeshPhysicalMaterial({ color: 0x3a0f18, roughness: 0.3, metalness: 0.08, clearcoat: 1, clearcoatRoughness: 0.14, envMapIntensity: 0.8 });

  /* scene graph: rig (placed & scaled to the stage) > content > turn (dragged) */
  const rig = new THREE.Group(); scene.add(rig);
  const content = new THREE.Group(); content.position.y = -0.32; rig.add(content);
  const turn = new THREE.Group(); content.add(turn);

  const chamfer = (w, h, c) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + c, -y); s.lineTo(x - c, -y); s.lineTo(x, -y + c); s.lineTo(x, y - c); s.lineTo(x - c, y); s.lineTo(-x + c, y); s.lineTo(-x, y - c); s.lineTo(-x, -y + c); s.closePath(); return s; };
  const bodyGeo = new THREE.ExtrudeGeometry(chamfer(1.5, 1.9, 0.26), { depth: 0.78, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.09, bevelSegments: 1, curveSegments: 1 });
  bodyGeo.translate(0, 0, -0.39);
  const body = new THREE.Mesh(bodyGeo, glass); turn.add(body);

  // liquid: unit-height block scaled to the fill level
  const ls = new THREE.Shape(); { const x = 0.64, c = 0.16; ls.moveTo(-x + c, 0); ls.lineTo(x - c, 0); ls.lineTo(x, c * 0.6); ls.lineTo(x, 1); ls.lineTo(-x, 1); ls.lineTo(-x, c * 0.6); ls.closePath(); }
  const liqGeo = new THREE.ExtrudeGeometry(ls, { depth: 0.58, bevelEnabled: false, curveSegments: 1 });
  liqGeo.translate(0, 0, -0.29);
  { // deeper colour at the bottom of the liquid, brighter near the surface
    const pos = liqGeo.attributes.position, cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const v = 0.5 + 0.5 * Math.min(1, Math.max(0, pos.getY(i))); cols[i * 3] = v; cols[i * 3 + 1] = v * v; cols[i * 3 + 2] = v * v; }
    liqGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  }
  const liquid = new THREE.Mesh(liqGeo, liquidMat); liquid.renderOrder = 3;
  const glow = new THREE.Mesh(liqGeo, glowMat); glow.renderOrder = 4; liquid.add(glow);
  const LIQ_BASE = -0.84, LIQ_MAX = 1.46, FULL = 0.86;
  liquid.position.y = LIQ_BASE; turn.add(liquid);
  // meniscus sheen on top of the liquid
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.56), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.14, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
  surf.renderOrder = 5; surf.rotation.x = -Math.PI / 2; turn.add(surf);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.22, 8), glass); neck.position.y = 1.14; neck.rotation.y = Math.PI / 8; turn.add(neck);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.07, 40), goldSmooth); collar.position.y = 1.235; turn.add(collar);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 8, 1), gold); cap.position.y = 1.52; cap.rotation.y = Math.PI / 8; turn.add(cap);
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.34, 0.09, 8, 1), gold); capTop.position.y = 1.815; capTop.rotation.y = Math.PI / 8; turn.add(capTop);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), new THREE.MeshPhysicalMaterial({ color: 0x9b1f35, roughness: 0.05, metalness: 0.1, clearcoat: 1, emissive: 0x3a0610, envMapIntensity: 2, flatShading: true }));
  gem.position.y = 1.9; gem.scale.y = 0.7; turn.add(gem);

  // gold-leaf label, drawn on a canvas
  const lc = document.createElement('canvas'); lc.width = 600; lc.height = 400;
  const labelTex = new THREE.CanvasTexture(lc);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  labelTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: labelTex, metalness: 0.72, roughness: 0.3, envMapIntensity: 1.25, transparent: true }));
  // transparent keeps the label out of the glass's refraction pass, so it is not seen twice
  label.position.set(0, -0.12, 0.484); label.renderOrder = 6; turn.add(label);
  function drawLabel(name) {
    const x = lc.getContext('2d'), W = 600, H = 400;
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#f4dc9e'); g.addColorStop(0.3, '#d2a352'); g.addColorStop(0.55, '#f7e3ad'); g.addColorStop(0.8, '#b98a3c'); g.addColorStop(1, '#eccb86');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 320; i++) { x.fillStyle = Math.random() < 0.6 ? `rgba(255,246,214,${Math.random() * 0.35})` : `rgba(120,70,20,${Math.random() * 0.18})`; x.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 14, 1 + Math.random() * 3); }
    x.strokeStyle = 'rgba(58,13,22,.6)'; x.lineWidth = 4; x.strokeRect(20, 20, W - 40, H - 40); x.lineWidth = 1.5; x.strokeRect(32, 32, W - 64, H - 64);
    x.fillStyle = '#3a0d16'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    if ('letterSpacing' in x) x.letterSpacing = '9px';
    x.font = '400 30px Marcellus, Georgia, serif'; x.fillText('OUD & AMBER', W / 2, 112);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    let fs = 128; x.font = `italic 400 ${fs}px "DM Serif Display", Georgia, serif`;
    while (x.measureText(name).width > W - 110 && fs > 40) { fs -= 6; x.font = `italic 400 ${fs}px "DM Serif Display", Georgia, serif`; }
    x.fillText(name, W / 2, 262);
    if ('letterSpacing' in x) x.letterSpacing = '4px';
    x.font = '400 20px Marcellus, Georgia, serif'; x.fillText('EAU DE PARFUM · 100 ML', W / 2, 330);
    labelTex.needsUpdate = true;
  }
  let labelName = window.oudAmber?.scents?.[window.oudAmber.current]?.name || 'Layl';
  drawLabel(labelName);
  if (document.fonts) document.fonts.ready.then(() => { drawLabel(labelName); kick(); });

  // plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.46, 0.3, 80), stone); plinth.position.y = -1.19; content.add(plinth);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.018, 8, 120), goldSmooth); ring.rotation.x = Math.PI / 2; ring.position.y = -1.04; content.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.012, 8, 120), goldSmooth); ring2.rotation.x = Math.PI / 2; ring2.position.y = -1.34; content.add(ring2);
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  { const x = sc.getContext('2d'); const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.032; content.add(shadow);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,170,90,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = -1.03; content.add(pool);

  /* smoke */
  const smokeTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    for (let i = 0; i < 46; i++) { const px = 128 + (Math.random() - 0.5) * 130, py = 128 + (Math.random() - 0.5) * 130, r = 18 + Math.random() * 62; const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
    x.globalCompositeOperation = 'destination-in';
    const m = x.createRadialGradient(128, 128, 30, 128, 128, 128); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = m; x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const TINTS = ['#f0cdbb', '#e2b3a4', '#f5d9b8', '#d9a3a0'];
  const smokes = Array.from({ length: 34 }, (_, i) => {
    const m = new THREE.SpriteMaterial({ map: smokeTex, color: TINTS[i % TINTS.length], transparent: true, depthWrite: false, opacity: 0 });
    const sp = new THREE.Sprite(m); sp.renderOrder = 2; scene.add(sp);
    return { sp, m, life: 0, dur: 1, vy: 0, x0: 0, sway: 0, ph: 0, s0: 1, s1: 3, a: 0.1, vr: 0 };
  });
  let VW = 4, VH = 3, BX = 0, BY = 0, SCALE = 1;
  function spawn(o, initial) {
    const z = -3.2 + Math.random() * 5.6;
    const k = (CAMZ - z) / CAMZ;
    const spread = VW * k;
    const near = Math.random() < 0.6;
    o.x0 = near ? BX + (Math.random() - 0.5) * 3.2 * SCALE : (Math.random() - 0.5) * 2 * spread;
    o.z = z; o.dur = 14 + Math.random() * 14; o.life = initial ? Math.random() * o.dur : 0;
    o.y0 = -VH * k - 1.2; o.vy = (2 * VH * k + 3) / o.dur;
    o.sway = 0.3 + Math.random() * 0.8; o.ph = Math.random() * 6.28;
    o.s0 = (1.4 + Math.random() * 1.6) * Math.max(0.7, SCALE); o.s1 = o.s0 * (2 + Math.random() * 1.6);
    o.a = (0.16 + Math.random() * 0.18) * (z > 0.5 ? 0.75 : 1);
    o.vr = (Math.random() - 0.5) * 0.12; o.m.rotation = Math.random() * 6.28;
  }

  /* gold flecks */
  const FN = 110;
  const fpos = new Float32Array(FN * 3), fcol = new Float32Array(FN * 3), fspd = new Float32Array(FN);
  const fleckGeo = new THREE.BufferGeometry();
  fleckGeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3));
  fleckGeo.setAttribute('color', new THREE.BufferAttribute(fcol, 3));
  const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  const flecks = new THREE.Points(fleckGeo, new THREE.PointsMaterial({ size: 0.07, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 }));
  flecks.frustumCulled = false; scene.add(flecks);
  const seedFlecks = () => {
    for (let i = 0; i < FN; i++) {
      const z = -2.5 + Math.random() * 4.5, k = (CAMZ - z) / CAMZ;
      fpos[i * 3] = BX + (Math.random() - 0.5) * 5 * SCALE + (Math.random() < 0.3 ? (Math.random() - 0.5) * VW * k : 0);
      fpos[i * 3 + 1] = (Math.random() - 0.5) * 2 * VH * k; fpos[i * 3 + 2] = z;
      const b = 0.35 + Math.random() * 0.65; fcol[i * 3] = b; fcol[i * 3 + 1] = b * 0.78; fcol[i * 3 + 2] = b * 0.45;
      fspd[i] = 0.04 + Math.random() * 0.12;
    }
    fleckGeo.attributes.position.needsUpdate = true; fleckGeo.attributes.color.needsUpdate = true;
  };

  /* layout: put the bottle in the stage box, wherever the CSS grid puts it */
  let W = 1, H = 1;
  function layout() {
    const r = hero.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, W < 700 ? 1.6 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    VH = HALF * CAMZ; VW = VH * camera.aspect;
    const s = stage.getBoundingClientRect();
    const cx = s.left - r.left + s.width / 2, cy = s.top - r.top + s.height * (W < 900 ? 0.45 : 0.47);
    BX = (cx / W * 2 - 1) * VW; BY = (1 - cy / H * 2) * VH;
    const wantH = (s.height * (W < 900 ? 0.76 : 0.8)) / H * 2 * VH, wantW = (s.width * 0.92) / W * 2 * VW;
    SCALE = Math.min(wantH / 3.45, wantW / 3.0);
    rig.position.set(BX, BY, 0); rig.scale.setScalar(SCALE);
    const d = CAMZ + 8, hb = HALF * d, wb = hb * camera.aspect;
    bg.scale.set(wb * 2.2, hb * 2.2, 1);
    const k = SCALE * d / CAMZ;
    bgU.uC.value.set(BX * d / CAMZ, (BY - 0.32 * SCALE) * d / CAMZ);
    bgU.uS.value.set(3.1 * k, 3.4 * k);
    bgU.uA.value.set(1.42 * k, 1.5 * k, 0.75 * k);
    flecks.material.size = 0.07 * Math.max(0.6, SCALE);
    seedFlecks();
    smokes.forEach((o) => spawn(o, true));
    if (!running) render();
  }

  /* interaction: drag to turn, buttons to nudge */
  let rotY = -0.55, vel = 0, dragging = false, lastX = 0, idle = 0, pid = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    dragging = true; pid = e.pointerId; lastX = e.clientX; vel = 0; idle = 0;
    try { stage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    stage.classList.add('is-drag'); kick();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pid) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    const d = dx * 0.011; rotY += d; vel = vel * 0.5 + (d / 0.016) * 0.5; idle = 0;
    if (!running) render();
  }, { passive: true });
  const end = () => { if (!dragging) return; dragging = false; stage.classList.remove('is-drag'); try { stage.releasePointerCapture(pid); } catch (_) { /* ignore */ } };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end); stage.addEventListener('lostpointercapture', end);
  stage.querySelectorAll('[data-turn]').forEach((b) => b.addEventListener('click', () => { vel += +b.dataset.turn * 3.4; idle = 0; kick(); }));

  /* liquid: fill on load, drain and refill on a scent change */
  let level = reduceQ.matches ? FULL : 0.04, levelT = FULL, pending = null;
  const colT = liqCol.clone();
  addEventListener('oa:scent', (e) => {
    const d = e.detail;
    if (reduceQ.matches) { colT.set(d.col); liquidMat.color.copy(tintOf(colT)); glowMat.color.copy(glowOf(colT)); labelName = d.name; drawLabel(labelName); render(); return; }
    pending = d; levelT = 0.05; kick();
  });

  /* loop */
  let running = false, visible = true, last = 0, t = 0;
  function update(dt) {
    const reduce = reduceQ.matches;
    t += dt; bgU.uT.value = t;
    // turning
    if (!dragging) {
      rotY += vel * dt; vel *= Math.pow(0.06, dt);
      idle += dt;
      if (!reduce && idle > 2.2) rotY += dt * 0.22 * Math.min(1, (idle - 2.2) / 2);
    }
    turn.rotation.y = rotY;
    turn.rotation.x = 0.06;
    content.position.y = -0.32 + (reduce ? 0 : Math.sin(t * 0.9) * 0.025);
    // liquid
    if (pending && level <= 0.08) { colT.set(pending.col); labelName = pending.name; drawLabel(labelName); pending = null; levelT = FULL; }
    const k = 1 - Math.pow(pending ? 0.12 : 0.35, dt);
    level += (levelT - level) * k;
    const lk = 1 - Math.pow(0.02, dt);
    liquidMat.color.lerp(tintOf(colT), lk); glowMat.color.lerp(glowOf(colT), lk);
    const hgt = 0.02 + level * LIQ_MAX;
    liquid.scale.y = hgt; surf.position.y = LIQ_BASE + hgt + 0.002;
    surf.visible = liquid.visible = level > 0.03;
    // smoke
    const sm = reduce ? 0.25 : 1;
    for (const o of smokes) {
      o.life += dt * sm;
      if (o.life >= o.dur) spawn(o, false);
      const f = o.life / o.dur;
      o.sp.position.set(o.x0 + Math.sin(o.ph + f * 5) * o.sway, o.y0 + o.vy * o.life, o.z);
      const sc = o.s0 + (o.s1 - o.s0) * f; o.sp.scale.set(sc, sc, 1);
      o.m.opacity = o.a * Math.sin(Math.PI * Math.min(1, f)) ** 1.5;
      o.m.rotation += o.vr * dt * sm;
    }
    // flecks drift upward
    if (!reduce) {
      for (let i = 0; i < FN; i++) { fpos[i * 3 + 1] += fspd[i] * dt; fpos[i * 3] += Math.sin(t * 0.5 + i) * 0.02 * dt; if (fpos[i * 3 + 1] > VH * 1.3) fpos[i * 3 + 1] = -VH * 1.3; }
      fleckGeo.attributes.position.needsUpdate = true;
      flecks.material.opacity = 0.75 + Math.sin(t * 1.7) * 0.15;
    }
  }
  function render() { renderer.render(scene, camera); }
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt); render();
    requestAnimationFrame(frame);
  }
  function kick() {
    const go = visible && !document.hidden;
    if (go && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!go) running = false;
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '60px 0px' }).observe(hero);
  document.addEventListener('visibilitychange', kick);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; fail(); });
  new ResizeObserver(layout).observe(hero);
  addEventListener('load', layout);


  layout();
  update(0.016);
  renderer.compile(scene, camera);
  render();
  hero.classList.add('gl-on');
  kick();
}
