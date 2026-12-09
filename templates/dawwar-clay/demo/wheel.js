/* Dawwar: the potter's wheel in 3D.
   Draws whatever window.DawwarPot and window.Dawwar (the page state) say: the wet clay turning on the
   wheel, the wobble before a collapse, the firing, the glazed pot. It changes nothing itself; app.js
   owns the state. Without WebGL it reports that and app.js draws the flat version instead. */
import * as THREE from '/templates/lib/three.module.min.js';

const pot = window.DawwarPot;
const state = window.Dawwar;
const canvas = document.getElementById('gl');
const stage = document.getElementById('stage');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CM = 0.1; // one scene unit is 10 cm

const report = (ok) => { state.gl = ok; document.documentElement.classList.toggle('no-gl', !ok); window.dispatchEvent(new CustomEvent('dawwar:gl', { detail: ok })); };

let renderer;
try {
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('no WebGL');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
} catch (error) { renderer = null; }

if (!renderer) report(false);
else {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const WALL_COLOUR = new THREE.Color('#1d1815');
  scene.background = WALL_COLOUR;
  scene.fog = new THREE.Fog(WALL_COLOUR, 12, 22);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  /* the room the glaze reflects: a window, a lamp and a warm wall, drawn once */
  {
    const room = new THREE.Scene();
    room.background = new THREE.Color('#15110f');
    const panel = (colour, power, w, h, x, y, z) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(power), side: THREE.DoubleSide }));
      mesh.position.set(x, y, z); mesh.lookAt(0, 0, 0); room.add(mesh);
    };
    panel('#fff1dc', 9, 5, 7, -8, 4, 3);
    panel('#ffd9a8', 14, 3, 3, 1, 9, 1);
    panel('#a9c4ff', 3.2, 3, 6, 8, 2, -3);
    panel('#ff9d5c', 1.6, 12, 3, 0, -1, 9);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(room, 0.03).texture;
    scene.environmentIntensity = 0.85;
    pmrem.dispose();
  }

  /* light */
  scene.add(new THREE.HemisphereLight('#ffe6cc', '#241812', 0.55));
  const key = new THREE.SpotLight('#ffd9ae', 210, 26, 0.52, 0.7, 1.7);
  key.position.set(-3.4, 6.6, 4.2);
  key.target.position.set(0, 0.8, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  key.shadow.radius = 5;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#9db9ff', 1.1);
  rim.position.set(4.5, 3.2, -4);
  scene.add(rim);
  const kiln = new THREE.PointLight('#ff6a1e', 0, 14, 1.6);
  kiln.position.set(0, 1.3, 2.4);
  scene.add(kiln);

  const mat = (colour, rough = 0.8, metal = 0) => new THREE.MeshStandardMaterial({ color: colour, roughness: rough, metalness: metal });
  const add = (mesh, x = 0, y = 0, z = 0, shadow = true) => { mesh.position.set(x, y, z); mesh.castShadow = shadow; mesh.receiveShadow = true; scene.add(mesh); return mesh; };

  /* the studio: floor, plaster wall, shelves of finished pots, the wheel */
  const FLOOR_Y = -1.42;
  add(new THREE.Mesh(new THREE.PlaneGeometry(40, 24), mat('#2b231e', 0.62)), 0, FLOOR_Y, 0, false).rotation.x = -Math.PI / 2;
  add(new THREE.Mesh(new THREE.PlaneGeometry(40, 14), mat('#3a2e27', 0.95)), 0, 4, -3.6, false);
  const wood = mat('#6b4428', 0.7);
  [[2.6, -1], [2.6, 1], [1.05, -1], [1.05, 1]].forEach(([y, side]) => {
    add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.09, 0.62), wood), side * 3.2, y, -3.25);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.5), mat('#1b1512', 0.5, 0.6)), side * 2.05, y - 0.2, -3.3);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.5), mat('#1b1512', 0.5, 0.6)), side * 4.4, y - 0.2, -3.3);
  });
  const body = mat('#e9dfcf', 0.42);
  add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.68, 1.12, 48), body), 0, FLOOR_Y + 0.62, 0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(1.74, 1.62, 0.1, 48), mat('#b9ad9b', 0.5)), 0, FLOOR_Y + 0.05, 0);
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.84, 1.72, 0.5, 64, 1, true), new THREE.MeshStandardMaterial({ color: '#3b3f47', roughness: 0.45, side: THREE.DoubleSide }));
  add(pan, 0, -0.18, 0);
  add(new THREE.Mesh(new THREE.RingGeometry(1.3, 1.75, 64), mat('#33363d', 0.5)), 0, -0.42, 0, false).rotation.x = -Math.PI / 2;
  add(new THREE.Mesh(new THREE.TorusGeometry(1.84, 0.035, 10, 64), mat('#4a4f59', 0.4)), 0, 0.07, 0).rotation.x = Math.PI / 2;
  // a water bowl, a sponge and a rib on a stool, as on any wheel
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.55, 0.06, 32), wood), -2.75, -0.36, 1.1);
  [[-0.4, -0.35], [0.4, -0.35], [0, 0.42]].forEach(([x, z]) => add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 1.06, 8), mat('#1b1512', 0.5, 0.6)), -2.75 + x, FLOOR_Y + 0.53, 1.1 + z));
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.26, 0.26, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#d9d2c4', roughness: 0.3, side: THREE.DoubleSide })), -2.82, -0.2, 1.05);
  add(new THREE.Mesh(new THREE.CircleGeometry(0.33, 32), new THREE.MeshStandardMaterial({ color: '#6d5a4c', roughness: 0.08, metalness: 0.2 })), -2.82, -0.13, 1.05, false).rotation.x = -Math.PI / 2;
  add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.18), mat('#e2b84c', 1)), -2.4, -0.28, 1.36).rotation.y = 0.5;

  /* the wheel head and everything that turns with it */
  const spin = new THREE.Group();
  scene.add(spin);
  const headTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#b7b2ab'; g.fillRect(0, 0, 512, 512);
    for (let r = 12; r < 256; r += 9) { g.strokeStyle = `rgba(${r % 2 ? 60 : 255},${r % 2 ? 56 : 255},${r % 2 ? 52 : 255},.${10 + (r * 7) % 16})`; g.lineWidth = 1 + (r % 3); g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); }
    // dried slip thrown outward
    for (let i = 0; i < 90; i += 1) { const a = i * 2.4, d = 70 + ((i * 53) % 170); g.fillStyle = `rgba(122,98,84,.${20 + (i * 13) % 50})`; g.beginPath(); g.ellipse(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 3 + (i % 7) * 2.4, 2 + (i % 4), a, 0, 7); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.09, 64), [mat('#8f8a84', 0.35, 0.85), new THREE.MeshStandardMaterial({ map: headTex, roughness: 0.4, metalness: 0.7 }), mat('#8f8a84', 0.35, 0.85)]);
  head.position.y = -0.045; head.receiveShadow = true; head.castShadow = true;
  spin.add(head);

  /* throwing lines: the ridges fingers leave in turning clay */
  const ridges = (() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#808080'; g.fillRect(0, 0, 64, 512);
    for (let y = 0; y < 512; y += 1) { const v = 128 + Math.sin(y * 0.55) * 26 + Math.sin(y * 0.171 + 1) * 34 + Math.sin(y * 1.9) * 9; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, 64, 1); }
    for (let i = 0; i < 40; i += 1) { g.fillStyle = `rgba(${i % 2 ? 0 : 255},${i % 2 ? 0 : 255},${i % 2 ? 0 : 255},.08)`; g.fillRect((i * 37) % 64, (i * 97) % 512, 20, 2); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 2.4); return t;
  })();

  const clay = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.28, clearcoatRoughness: 0.45, bumpMap: ridges, bumpScale: 0.75, emissive: '#ff5a14', emissiveIntensity: 0, side: THREE.DoubleSide });
  const SEG = 96, STEPS = 60;
  const ring = (rings, x) => {
    // smooth curve through the rings
    const n = rings.length - 1, f = Math.max(0, Math.min(n, x * n)), i = Math.min(n - 1, Math.floor(f)), u = f - i;
    const p0 = rings[Math.max(0, i - 1)], p1 = rings[i], p2 = rings[i + 1], p3 = rings[Math.min(n, i + 2)];
    return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
  };
  /* turn a pot (rings + height) into a lathe: up the outside, over the lip, down the inside */
  const build = (rings, tall, flop = 0) => {
    const pts = [new THREE.Vector2(0, 0)], part = [0];
    const h = tall * (1 - 0.66 * flop) * CM, wall = pot.WALL * CM, floor = Math.min(pot.FLOOR * CM, h * 0.5);
    const rad = (t) => ring(rings, t) * (1 + 0.42 * flop * Math.sin(t * 2.4 + 0.5)) * CM;
    const sag = (t) => Math.max(t * 0.02 + 0.002, t * h - flop * 0.6 * Math.max(0, rad(t) - rad(0))); // a collapsed wall droops where it flared
    for (let s = 0; s <= STEPS; s += 1) { const t = s / STEPS; pts.push(new THREE.Vector2(rad(t), sag(t))); part.push(0); }
    const top = rad(1);
    for (let a = 1; a <= 4; a += 1) { const k = (a / 5) * Math.PI; pts.push(new THREE.Vector2(top - wall / 2 + Math.cos(k) * wall / 2, sag(1) + Math.sin(k) * wall / 2)); part.push(1); }
    for (let s = STEPS; s >= 0; s -= 1) { const t = s / STEPS, y = sag(t) ; if (t * h < floor) break; pts.push(new THREE.Vector2(Math.max(0.012, rad(t) - wall), Math.max(floor, y - (flop ? wall * 0.6 : 0)))); part.push(2); }
    pts.push(new THREE.Vector2(Math.max(0.012, rad(floor / (h || 1)) - wall), floor)); part.push(2);
    pts.push(new THREE.Vector2(0, floor)); part.push(2);
    const geo = new THREE.LatheGeometry(pts, SEG);
    geo.userData = { part, count: pts.length, h };
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3));
    return geo;
  };
  const tmp = new THREE.Color(), A = new THREE.Color(), B = new THREE.Color(), C = new THREE.Color();
  const WET = new THREE.Color('#8a6d5b'), WET_DARK = new THREE.Color('#6f564a');
  /* colour every point: wet clay, or a glaze poured over the lip and dipped to a wavy line */
  const paint = (geo, glaze) => {
    const { part, count, h } = geo.userData, pos = geo.attributes.position, col = geo.attributes.color;
    if (glaze) { A.set(glaze.top); B.set(glaze.body); C.set(glaze.edge); }
    for (let i = 0; i < pos.count; i += 1) {
      const j = i % count, y = pos.getY(i), angle = Math.floor(i / count) / SEG * Math.PI * 2;
      if (!glaze) tmp.copy(WET).lerp(WET_DARK, 0.5 + 0.5 * Math.sin(y * 31 + angle * 2));
      else {
        const line = h * glaze.dip + h * (0.022 * Math.sin(angle * 3 + 1) + 0.014 * Math.sin(angle * 7) + 0.03 * Math.max(0, Math.sin(angle * 5 + 2)) ** 6);
        const over = part[j] !== 0 || y > line;
        if (!over) tmp.copy(B);
        else {
          tmp.copy(A);
          const pool = part[j] === 0 ? Math.max(0, 1 - (y - line) / (h * 0.05)) : 0; // glaze runs and gathers at the dip line
          const lip = part[j] === 1 ? 1 : Math.max(0, 1 - (h - y) / (h * 0.035)); // and breaks thin over the rim
          tmp.lerp(C, Math.min(1, pool * 0.55 + lip * 0.8));
          if (part[j] === 2) tmp.multiplyScalar(0.82);
        }
      }
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    col.needsUpdate = true;
  };

  const tiltBox = new THREE.Group();
  spin.add(tiltBox);
  const vessel = new THREE.Mesh(build(pot.r, pot.h), clay);
  vessel.castShadow = true; vessel.receiveShadow = true;
  tiltBox.add(vessel);
  paint(vessel.geometry, null);

  // where the hand is: a thin bright band around the clay
  const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 96), new THREE.MeshBasicMaterial({ color: '#ffe9c9', transparent: true, opacity: 0 }));
  band.rotation.x = Math.PI / 2;
  spin.add(band);

  /* finished pots on the shelves, made from the same shapes and glazes */
  const shelfMat = (gloss) => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 1 - gloss * 0.86, clearcoat: gloss, clearcoatRoughness: 0.12, side: THREE.DoubleSide });
  [['vase', 'cobalt', -4.1, 2.65, 0.8], ['bowl', 'celadon', -3.05, 2.65, 0.74], ['cup', 'saffron', -2.15, 2.65, 0.86], ['jar', 'tenmoku', 2.3, 2.65, 0.8], ['bottle', 'turquoise', 3.3, 2.65, 0.74], ['cup', 'shino', 4.1, 2.65, 0.86],
    ['bowl', 'shino', -3.9, 1.1, 0.7], ['bottle', 'celadon', -2.6, 1.1, 0.66], ['jar', 'saffron', 2.7, 1.1, 0.7], ['vase', 'turquoise', 3.9, 1.1, 0.62]].forEach(([shape, glazeId, x, y, size]) => {
    const s = pot.SHAPES[shape], glaze = pot.GLAZES.find((g) => g.id === glazeId);
    const saved = pot.copy(); pot.load(shape);
    const geo = build(pot.r, s.h); paint(geo, glaze);
    pot.restore(saved); pot.shape = 'cylinder';
    const mesh = new THREE.Mesh(geo, shelfMat(glaze.gloss));
    mesh.scale.setScalar(size);
    add(mesh, x, y, -3.22);
  });
  pot.version = 0;

  /* size and camera */
  let W = 0, H = 0, aspect = 1;
  const resize = () => {
    const box = stage.getBoundingClientRect();
    if (!box.width || !box.height) return;
    W = box.width; H = box.height; aspect = W / H;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 1.5 : 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = aspect; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  const eye = { x: 0, y: 2.5, z: 9, ty: 0.9 };
  const look = new THREE.Vector3();
  let mouseX = 0, mouseY = 0;
  addEventListener('pointermove', (event) => { if (event.pointerType !== 'mouse') return; mouseX = event.clientX / innerWidth - 0.5; mouseY = event.clientY / innerHeight - 0.5; }, { passive: true });

  /* where on the clay a screen point is: height 0..1 and distance from the centre line in cm */
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(), hit = new THREE.Vector3(), ndc = new THREE.Vector2(), normal = new THREE.Vector3();
  state.pick = (clientX, clientY) => {
    const box = canvas.getBoundingClientRect();
    ndc.set(((clientX - box.left) / box.width) * 2 - 1, -((clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    normal.set(camera.position.x, 0, camera.position.z).normalize();
    plane.setFromNormalAndCoplanarPoint(normal, look.set(0, 0, 0));
    if (!ray.ray.intersectPlane(plane, hit)) return null;
    const radius = Math.hypot(hit.x, hit.z) / CM, y = hit.y / CM;
    return { t: y / pot.h, y, radius };
  };

  let seen = true, last = performance.now(), turn = 0, speed = 0, built = -1, builtFlop = -1, builtLook = '', wobble = 0, hot = 0;
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { rootMargin: '80px' }).observe(stage);

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (!seen || document.hidden || !W) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const fired = state.stage === 'fired', flopped = state.stage === 'flopped';

    // the wheel: fast for wet clay, a slow turn to show a finished pot, stopped when it has collapsed
    const want = still ? 0 : flopped ? 0 : fired || state.stage === 'firing' ? 0.55 : 4.6;
    speed += (want - speed) * (1 - Math.exp(-dt * 2.2));
    turn += speed * dt;
    spin.rotation.y = turn;
    ridges.offset.x = 0;

    // shape and colour, only when something changed
    const lookKey = (state.fireT >= 0.5 || fired ? state.glaze : 'wet');
    if (built !== pot.version || builtFlop !== state.flop) {
      vessel.geometry.dispose();
      vessel.geometry = build(pot.r, pot.h, state.flop);
      built = pot.version; builtFlop = state.flop; builtLook = '';
    }
    if (builtLook !== lookKey) {
      const glaze = lookKey === 'wet' ? null : pot.GLAZES.find((g) => g.id === lookKey);
      paint(vessel.geometry, glaze);
      clay.roughness = glaze ? 1 - glaze.gloss * 0.9 : 0.4;
      clay.clearcoat = glaze ? glaze.gloss : 0.28;
      clay.clearcoatRoughness = glaze ? 0.08 : 0.45;
      clay.bumpScale = glaze ? 0.3 : 0.75;
      builtLook = lookKey;
    }

    // close to collapse the pot runs off-centre
    const danger = state.stage === 'wet' ? Math.max(0, state.risk - 0.7) / 0.3 : 0;
    wobble += (Math.min(1, danger) - wobble) * (1 - Math.exp(-dt * 5));
    tiltBox.rotation.z = still ? 0 : wobble * 0.07 + state.flop * 0.16;
    tiltBox.position.x = still ? 0 : wobble * 0.05;

    // the kiln
    hot = state.stage === 'firing' ? Math.sin(Math.PI * state.fireT) ** 0.7 : hot * Math.exp(-dt * 4);
    clay.emissiveIntensity = hot * 2.4;
    kiln.intensity = hot * 260;
    key.intensity = 210 * (1 - hot * 0.7);

    // the hand
    const b = state.brush;
    band.material.opacity += ((b.on && state.stage === 'wet' ? 0.85 : 0) - band.material.opacity) * (1 - Math.exp(-dt * 12));
    if (b.on) { const t = Math.max(0, Math.min(1, b.t)); band.position.y = t * pot.h * CM; band.scale.setScalar(pot.radiusAt(t) * CM + 0.02); }

    // camera: stands back for a tall pot, comes in to look at a finished one
    const tall = pot.h * (1 - 0.66 * state.flop) * CM, narrow = Math.max(1, 0.92 / aspect);
    const dist = (fired ? 6.6 + tall * 0.8 : 8.3 + tall * 0.45) * narrow;
    const ease = 1 - Math.exp(-dt * 2.4);
    eye.z += (dist - eye.z) * ease;
    eye.ty += ((fired ? tall * 0.5 + 0.1 : tall * 0.42 + 0.35) - eye.ty) * ease;
    eye.y += ((fired ? eye.ty + 1.15 : eye.ty + 1.7) - eye.y) * ease;
    eye.x += ((still ? 0 : mouseX * 0.7) - eye.x) * ease;
    camera.position.set(eye.x, eye.y - (still ? 0 : mouseY * 0.25), eye.z);
    camera.lookAt(0, eye.ty, 0);

    renderer.render(scene, camera);
  };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); report(false); });
  report(true);
  requestAnimationFrame(frame);
}
