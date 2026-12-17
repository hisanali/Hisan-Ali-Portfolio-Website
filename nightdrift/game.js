import { THREE, Q, qualityField, beamMaterial, beamCone, $, makeWorld, addSky, sunLight, pbr, canvasTexture, loadModel, shadowed, loadingUI, Particles, Sound, ui, seg, clamp, lerp, mulberry } from '/games/world-shared.js?v=5';

const KEY = 'nightdrift';
const load = loadingUI('Night Drift');
const { renderer, scene, camera, composer } = makeWorld($('#scene'), { fov: 62, far: 900, bloom: 0.55, threshold: 0.8, radius: 0.55, exposure: 1.0, grade: { uVignette: 0.42, uGrain: 0.03, uContrast: 1.08, uTint: new THREE.Vector3(0.94, 0.99, 1.08) } });
const U = ui(KEY), snd = new Sound(KEY);
$('#credit').textContent = 'Car models: Generic Passenger Car Pack by Comrade1280 (CC BY 4.0). Road texture: Poly Haven (CC0).';

// ---------- Night sky, rain-wet lighting ----------
scene.fog = new THREE.FogExp2(0x070a16, 0.0036);
const skyInfo = addSky(renderer, scene, { elevation: -6, azimuth: 200, turbidity: 12, rayleigh: 0.3, mie: 0.02, intensity: 0.35 });
scene.background = new THREE.Color(0x070a16);
scene.add(new THREE.HemisphereLight(0x2a3a6a, 0x0b0a12, 0.22));
const moon = sunLight(scene, { color: 0x9fb4ff, intensity: 0.9, size: 140, mapSize: 2048, far: 500 }); moon.position.set(-80, 120, -40);

// ---------- Track ----------
const rnd = mulberry(77);
const ctrl = [[0, 0], [90, 20], [150, 90], [120, 170], [40, 190], [-30, 150], [-110, 170], [-170, 100], [-150, 20], [-80, -30]].map(([x, z]) => new THREE.Vector3(x, 0, z));
const curve = new THREE.CatmullRomCurve3(ctrl, true, 'catmullrom', 0.6);
const ROAD_W = 13, SEG = 520;
const roadMat = pbr('asphalt_03', { repeat: 1, roughness: 0.55, normalScale: 0.9, color: 0xc8ccd8 }); roadMat.map.repeat.set(3, 1.2); roadMat.normalMap.repeat.set(3, 1.2);
// Wet asphalt: a roughness map with standing puddles (smooth, mirror-like) in the low spots and tyre lines.
const puddleTex = canvasTexture(512, (c, s) => {
  c.fillStyle = 'rgb(120,120,120)'; c.fillRect(0, 0, s, s); const r = mulberry(19);
  const img = c.getImageData(0, 0, s, s); for (let i = 0; i < img.data.length; i += 4) { const n = (r() - 0.5) * 40; img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; } c.putImageData(img, 0, 0);
  c.filter = 'blur(6px)'; for (let k = 0; k < 26; k++) { const x = r() * s, y = r() * s, w = 20 + r() * 90, h = 10 + r() * 50; c.fillStyle = `rgba(12,12,12,${0.6 + r() * 0.4})`; c.beginPath(); c.ellipse(x, y, w, h, r() * 3, 0, 7); c.fill(); }
  c.filter = 'blur(10px)'; c.fillStyle = 'rgba(40,40,40,.55)'; for (const x of [0.28, 0.4, 0.6, 0.72]) c.fillRect(x * s - 10, 0, 20, s);
}, { srgb: false }); puddleTex.repeat.set(1, 0.25);
roadMat.roughnessMap = puddleTex; roadMat.roughness = 1; roadMat.metalness = 0; roadMat.envMapIntensity = 1.8; roadMat.normalScale.set(0.6, 0.6);
const kerbTex = canvasTexture(128, (c, s) => { c.fillStyle = '#8f8d88'; c.fillRect(0, 0, s, s); const img = c.getImageData(0, 0, s, s); for (let i = 0; i < img.data.length; i += 4) { const n = (Math.random() - 0.5) * 30; img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; } c.putImageData(img, 0, 0); c.fillStyle = 'rgba(40,40,40,.6)'; c.fillRect(0, 0, s, 2); }, { repeat: 1 });
// Paving slabs for the sidewalks.
const paveTex = canvasTexture(256, (c, s) => { c.fillStyle = '#6f6c66'; c.fillRect(0, 0, s, s); const img = c.getImageData(0, 0, s, s); for (let i = 0; i < img.data.length; i += 4) { const n = (Math.random() - 0.5) * 22; img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; } c.putImageData(img, 0, 0); c.strokeStyle = 'rgba(25,25,25,.7)'; c.lineWidth = 3; for (let k = 0; k <= 4; k++) { c.beginPath(); c.moveTo(0, k * s / 4); c.lineTo(s, k * s / 4); c.stroke(); c.beginPath(); c.moveTo(k * s / 2, 0); c.lineTo(k * s / 2, s); c.stroke(); } }, { repeat: 1 });
function buildRoad() {
  const pos = [], uv = [], idx = [], kpos = [], kuv = [], kidx = [], spos = [], suv = [];
  const pts = curve.getSpacedPoints(SEG); const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= SEG; i++) {
    const p = pts[i], t = curve.getTangentAt(i / SEG).normalize(), n = new THREE.Vector3().crossVectors(up, t).normalize();
    const l = p.clone().addScaledVector(n, ROAD_W / 2), r = p.clone().addScaledVector(n, -ROAD_W / 2);
    pos.push(l.x, 0.02, l.z, r.x, 0.02, r.z); uv.push(0, i * 0.35, 1, i * 0.35);
    for (const [a, b] of [[l, l.clone().addScaledVector(n, 0.35)], [r, r.clone().addScaledVector(n, -0.35)]]) { kpos.push(a.x, 0.15, a.z, b.x, 0.15, b.z); kuv.push(0, i * 0.8, 1, i * 0.8); }
    for (const [a, b] of [[l.clone().addScaledVector(n, 0.35), l.clone().addScaledVector(n, 3.9)], [r.clone().addScaledVector(n, -0.35), r.clone().addScaledVector(n, -3.9)]]) { spos.push(a.x, 0.15, a.z, b.x, 0.15, b.z); suv.push(0, i * 0.45, 1.6, i * 0.45); }
    if (i < SEG) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); for (const o of [0, 2]) { const k = i * 4 + o; kidx.push(k, k + 1, k + 4, k + 1, k + 5, k + 4); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const road = new THREE.Mesh(g, roadMat); road.receiveShadow = true; scene.add(road);
  const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.Float32BufferAttribute(kpos, 3)); kg.setAttribute('uv', new THREE.Float32BufferAttribute(kuv, 2)); kg.setIndex(kidx); kg.computeVertexNormals();
  const kerb = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.55 })); kerb.receiveShadow = true; scene.add(kerb);
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(spos, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(suv, 2)); sg.setIndex(kidx); sg.computeVertexNormals();
  const walk = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.45, envMapIntensity: 1.5 })); walk.receiveShadow = true; scene.add(walk);
  // Centre line dashes and edge lines.
  const dash = canvasTexture(64, (c, s) => { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, s, s); c.fillStyle = '#e8e2c8'; c.fillRect(s * 0.47, 0, s * 0.06, s * 0.5); c.fillRect(0, 0, s * 0.03, s); c.fillRect(s * 0.97, 0, s * 0.03, s); });
  const lineMat = new THREE.MeshStandardMaterial({ map: dash, transparent: true, roughness: 0.5, emissive: 0xe8e2c8, emissiveMap: dash, emissiveIntensity: 0.03, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const lines = new THREE.Mesh(g.clone(), lineMat); lines.position.y = 0.01; scene.add(lines);
}
buildRoad();
const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), pbr('asphalt_03', { repeat: 90, roughness: 0.95, color: 0x3a3d48 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; ground.receiveShadow = true; scene.add(ground);

// ---------- Lamps, signs, buildings ----------
const lampPositions = [];
const lampGeo = new THREE.CylinderGeometry(0.09, 0.14, 7, 10), lampMat = new THREE.MeshStandardMaterial({ color: 0x2b2f3a, roughness: 0.6, metalness: 0.7 });
const headGeo = new THREE.BoxGeometry(0.5, 0.14, 0.9), headMat = new THREE.MeshStandardMaterial({ color: 0xfff1c8, emissive: 0xffc98a, emissiveIntensity: 2.4 });
const lampGroup = new THREE.Group(); scene.add(lampGroup); const lampBeam = beamMaterial(0xffc98a, 0.11);
for (let i = 0; i < 48; i++) {
  const t = i / 48, p = curve.getPointAt(t), tg = curve.getTangentAt(t), n = new THREE.Vector3(0, 1, 0).cross(tg).normalize(); const side = i % 2 ? 1 : -1;
  const base = p.clone().addScaledVector(n, side * (ROAD_W / 2 + 1.2));
  const pole = new THREE.Mesh(lampGeo, lampMat); pole.position.set(base.x, 3.65, base.z); pole.castShadow = true; lampGroup.add(pole);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 2.2), lampMat); arm.position.set(base.x, 6.9, base.z); arm.lookAt(p.x, 6.9, p.z); arm.translateZ(-1.0); lampGroup.add(arm);
  const head = new THREE.Mesh(headGeo, headMat); head.position.copy(arm.position); head.lookAt(p.x, 6.9, p.z); head.translateZ(-1.0); head.position.y = 6.8; lampGroup.add(head);
  lampPositions.push(new THREE.Vector3(head.position.x, 6.5, head.position.z));
  const cone = beamCone(3.6, 6.7, lampBeam); cone.position.set(head.position.x, 6.7, head.position.z); cone.rotation.x = Math.PI / 2; lampGroup.add(cone);
}
// A pool of real point lights that jumps to the lamps nearest the player.
const lightPool = Array.from({ length: Q.detail >= 1 ? 12 : 8 }, () => { const l = new THREE.PointLight(0xffd9a0, 40, 34, 1.8); scene.add(l); return l; });
const signTex = (text, bg, fg) => canvasTexture(512, (c, s) => { c.fillStyle = bg; c.fillRect(0, 0, s, s / 4); c.fillStyle = fg; c.font = '600 64px Geist, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, s / 2, s / 8); });
const signs = [['PHARMACY', '#1f7a3a', '#f4f4f4'], ['CAFÉ', '#3a2a20', '#f2d7a6'], ['HOTEL', '#14203a', '#f0e6c8'], ['BANK', '#0f3d6e', '#ffffff'], ['BAKERY', '#7a2e1f', '#fbe9d0'], ['SUPERMARKET', '#c8102e', '#ffffff']];
let buildings = [];
async function placeCity() {
  const kit = await loadModel('/evermile/assets/models/city-kit.glb?v=maps2'); const parts = kit.scene.children.slice();
  const byKind = k => parts.filter(p => p.userData?.kind === k);
  const pts = curve.getSpacedPoints(96); const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 96; i++) {
    const p = pts[i], t = curve.getTangentAt(i / 96), n = new THREE.Vector3().crossVectors(up, t).normalize();
    for (const side of [1, -1]) {
      if (rnd() < 0.45) continue;
      const pool = rnd() < 0.3 ? byKind('tower') : rnd() < 0.5 ? byKind('block') : byKind('low'); const src = pool[Math.floor(rnd() * pool.length)]; if (!src) continue;
      const w = src.userData.w || 10, d = src.userData.d || 10;
      const dist = ROAD_W / 2 + 6 + Math.max(w, d) / 2 + rnd() * 10;
      const pos = p.clone().addScaledVector(n, side * dist);
      if (buildings.some(b => b.pos.distanceTo(pos) < (b.r + Math.max(w, d) / 2) * 0.9)) continue;
      if (curve.getPoints(200).some(q => q.distanceTo(pos) < dist - 1 && q.distanceTo(p) > 12)) continue;
      const m = src.clone(); m.position.copy(pos); m.rotation.y = Math.atan2(-n.x * side, -n.z * side); shadowed(m, true, true);
      m.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.envMapIntensity = 0.25; o.material.color.multiplyScalar(0.55); } });
      scene.add(m); buildings.push({ pos, r: Math.max(w, d) / 2 });
      if (rnd() < 0.25) { const [txt, bg, fg] = signs[Math.floor(rnd() * signs.length)]; const tx = signTex(txt, bg, fg); tx.repeat.set(1, 0.25); tx.offset.set(0, 0.75); const sign = new THREE.Mesh(new THREE.BoxGeometry(8, 2, 0.3), new THREE.MeshStandardMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.55, roughness: 0.5 })); sign.position.copy(pos).addScaledVector(n, -side * (Math.max(w, d) / 2 + 0.2)); sign.position.y = 4.2 + rnd() * 2; sign.lookAt(p.x, sign.position.y, p.z); scene.add(sign); }
    }
  }
}

// ---------- Rain ----------
const RAIN = Math.round(6000 * Q.detail), RAIN_R = 55, DROP = 0.75;
const rainPos = new Float32Array(RAIN * 6);
for (let i = 0; i < RAIN; i++) { const x = (Math.random() - 0.5) * RAIN_R * 2, y = Math.random() * 30, z = (Math.random() - 0.5) * RAIN_R * 2; rainPos.set([x, y, z, x + 0.08, y - DROP, z + 0.03], i * 6); }
const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xb8c4dc, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending })); rain.frustumCulled = false; scene.add(rain);
const particles = new Particles(scene, 500, 0xffffff, 0.5);

// ---------- Cars ----------
const cars = []; let player = null; const headBeam = beamMaterial(0xfff1d8, 0.07);
const STYLES = ['hatch', 'sedan', 'suv', 'wagon'];
async function makeCar(style, hex, isPlayer) {
  const tails = [];
  const g = await loadModel(`/evermile/assets/models/road-${style}.glb?v=supplied7`); const model = g.scene; shadowed(model, true, false);
  model.traverse(o => { if (o.isMesh && o.material) { o.material = o.material.clone(); o.material.envMapIntensity = 1.4; if (/paint/i.test(o.material.name)) { o.material = new THREE.MeshPhysicalMaterial({ name: 'BodyPaint', color: hex, map: o.material.map || null, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.4 }); } else if (/glass/i.test(o.material.name)) { o.material = new THREE.MeshPhysicalMaterial({ color: 0x0b0e14, metalness: 0.2, roughness: 0.03, clearcoat: 1, envMapIntensity: 1.6 }); } if (/TailLens/i.test(o.material.name)) { o.material.emissive.set(0xff1a10); o.material.emissiveIntensity = 0.6; tails.push(o.material); } if (/HeadLens/i.test(o.material.name)) { o.material.emissive.set(0xfff4dc); o.material.emissiveIntensity = 2.2; } } });
  const wheels = []; model.traverse(o => { if (/^Wheel_[FR][LR]$/.test(o.name)) wheels.push(o); });
  const box = new THREE.Box3().setFromObject(model); const len = box.max.z - box.min.z, wid = box.max.x - box.min.x;
  const root = new THREE.Group(); root.add(model); scene.add(root);
  const car = { root, model, wheels, style, isPlayer, pos: new THREE.Vector3(), vel: new THREE.Vector3(), heading: 0, speed: 0, steer: 0, throttle: 0, brake: 0, hand: false, slip: 0, t: 0, lap: 0, next: 0, laneOff: 0, len, wid, finished: false, lapTimes: [], lapStart: 0, tails, steerS: 0, yawRate: 0 };
  for (const name of ['HeadL', 'HeadR']) { const a = model.getObjectByName(name); if (!a) continue; const b = beamCone(2.2, 16, headBeam); b.position.copy(a.position); b.rotation.x = -0.05; model.add(b); }
  if (isPlayer) { for (const name of ['HeadL', 'HeadR']) { const a = model.getObjectByName(name); if (!a) continue; const s = new THREE.SpotLight(0xfff4d6, 90, 70, 0.52, 0.5, 1.6); s.position.copy(a.position); s.target.position.set(a.position.x, a.position.y - 0.6, a.position.z + 30); model.add(s); model.add(s.target); s.castShadow = false; } }
  return car;
}
function placeOnTrack(car, t, lane = 0) { const p = curve.getPointAt(t), tg = curve.getTangentAt(t), n = new THREE.Vector3(0, 1, 0).cross(tg).normalize(); car.pos.copy(p).addScaledVector(n, lane); car.heading = Math.atan2(tg.x, tg.z); car.vel.set(0, 0, 0); car.speed = 0; car.t = t; car.next = Math.floor(t * CHECKS) + 1; }
const CHECKS = 24;

// ---------- State ----------
const S = { mode: 'menu', time: 0, laps: 3, drift: 0, driftRun: 0, best: 0, started: 0, diff: 'normal', raceTime: 0, pos: 1, shake: 0 };
const DIFF = { easy: 0.86, normal: 1.0, hard: 1.1 };
const input = { left: false, right: false, up: false, down: false, hand: false, px: null };
function hud() { if (!player) return; U.setHud([['Lap', `${clamp(player.lap + 1, 1, S.laps)} / ${S.laps}`], ['Pos', S.pos + ' / ' + cars.length], ['Speed', Math.round(Math.abs(player.speed) * 3.6) + ' km/h', 'speed'], ['Drift', Math.round(S.drift), 'drift']]); }

// ---------- Input ----------
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') input.left = true; if (k === 'arrowright' || k === 'd') input.right = true; if (k === 'arrowup' || k === 'w') input.up = true; if (k === 'arrowdown' || k === 's') input.down = true; if (k === ' ') { input.hand = true; e.preventDefault(); } if (k === 'p' || k === 'escape') togglePause(); if (k === 'enter' && S.mode === 'menu') start(); });
window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') input.left = false; if (k === 'arrowright' || k === 'd') input.right = false; if (k === 'arrowup' || k === 'w') input.up = false; if (k === 'arrowdown' || k === 's') input.down = false; if (k === ' ') input.hand = false; });
const touch = $('#touch'); touch.innerHTML = '<button data-k="left" aria-label="Steer left"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M19 3 3 12 19 21Z"/></svg></button><button data-k="hand" class="wide" aria-label="Handbrake">DRIFT</button><button data-k="down" aria-label="Brake"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M3 5 12 21 21 5Z"/></svg></button><button data-k="right" aria-label="Steer right"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg></button>';
touch.querySelectorAll('button').forEach(b => { const k = b.dataset.k; const on = e => { e.preventDefault(); input[k] = true; }; const off = e => { e.preventDefault(); input[k] = false; }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off); });
$('#btn-sound').addEventListener('click', () => snd.toggle());
$('#btn-menu').addEventListener('click', () => { if (S.mode === 'playing' || S.mode === 'paused') endGame('Race abandoned', 'You returned to the menu.'); });
function togglePause() { if (S.mode === 'playing') { S.mode = 'paused'; U.showBanner('Paused', 99999); } else if (S.mode === 'paused') { S.mode = 'playing'; U.showBanner('', 0); } }

// ---------- Menu ----------
const card = $('#start-card');
card.innerHTML = `<p class="lede">Three laps through a rain-soaked city against three rivals. Hold the handbrake into a corner, steer through the slide and the drift points pile up.</p>
<ul class="facts"><li><b>3</b> laps</li><li>Drift scoring</li><li>Real grip & braking</li><li>Best: <b id="best-lbl">${U.best.get()}</b></li></ul>
<div class="field"><span>Rivals</span><div class="seg" id="seg-diff"></div></div>
<div class="field"><span>Your paint</span><div class="seg" id="seg-paint"></div></div>
<div id="gfx"></div>
<button class="primary" id="play" type="button"><span>Start the race<small>W/↑ throttle · A/D steer · Space handbrake · on mobile, throttle is automatic</small></span><span aria-hidden="true">→</span></button>
<p class="note">Drift points count while the car slides at speed. Finishing position adds a bonus; hitting barriers costs you.</p>`;
qualityField($('#gfx'));
const getDiff = seg($('#seg-diff'), [{ value: 'easy', label: 'Relaxed' }, { value: 'normal', label: 'Normal' }, { value: 'hard', label: 'Ruthless' }], 'normal');
const getPaint = seg($('#seg-paint'), [{ value: '0xff2d78', label: 'Magenta' }, { value: '0x18c8ff', label: 'Cyan' }, { value: '0xffd166', label: 'Gold' }, { value: '0xf4f4f4', label: 'Pearl' }], '0xff2d78');
$('#play').addEventListener('click', start);
$('#again').addEventListener('click', () => { $('#result').hidden = true; start(); });
$('#to-menu').addEventListener('click', () => { $('#result').hidden = true; $('#start').hidden = false; $('#best-lbl').textContent = U.best.get(); S.mode = 'menu'; U.setHud(null); touch.classList.remove('on'); });
let ready = false;
async function init() {
  load.set('Building the city');
  await placeCity().catch(e => console.warn('city', e));
  load.set('Capturing reflections');
  { rain.visible = false; const pm = new THREE.PMREMGenerator(renderer); const env = pm.fromScene(scene, 0.015, 0.5, 700, { size: Q.detail >= 1 ? 512 : 256, position: new THREE.Vector3(-10, 4, 85) }); scene.environment = env.texture; scene.environmentIntensity = 0.9; pm.dispose(); rain.visible = true; }
  load.set('Rolling out the cars');
  player = await makeCar('hatch', 0xff2d78, true); cars.push(player);
  const rivals = [['sedan', 0x2b6cff], ['suv', 0xe8e8e8], ['wagon', 0xffa726]];
  for (const [st, hex] of rivals) cars.push(await makeCar(st, hex, false));
  cars.forEach((c, i) => placeOnTrack(c, 0.985 - i * 0.012, (i % 2 ? 3 : -3)));
  ready = true; load.done(); document.body.classList.add('is-ready');
}
function start() {
  if (!ready) return; snd.ensure(); S.diff = getDiff(); const paint = Number(getPaint());
  player.model.traverse(o => { if (o.isMesh && /paint/i.test(o.material.name)) o.material.color.set(paint); });
  cars.forEach((c, i) => { placeOnTrack(c, 0.985 - i * 0.012, (i % 2 ? 3 : -3)); c.lap = -1; c.finished = false; c.lapTimes = []; c.laneOff = (i % 2 ? 1.8 : -1.8); });
  Object.assign(S, { drift: 0, driftRun: 0, raceTime: 0, pos: cars.length, shake: 0 }); S.mode = 'countdown'; $('#start').hidden = true; touch.classList.add('on'); hud();
  let n = 3; const tick = () => { if (n > 0) { U.showBanner(String(n), 800); snd.play(440, 0.15, 'sine', 0.1); n--; setTimeout(tick, 900); } else { U.showBanner('Go!', 700); snd.play(880, 0.3, 'sine', 0.12); S.mode = 'playing'; player.lapStart = S.raceTime; } }; tick();
}
function endGame(title, reason, finishedPos) {
  S.mode = 'over'; const bonus = finishedPos ? [0, 1500, 800, 400, 100][finishedPos] : 0; const score = Math.round(S.drift) + bonus;
  const best = U.best.get(); const isBest = score > best; if (isBest) U.best.set(score);
  const bestLap = player.lapTimes.length ? Math.min(...player.lapTimes) : 0;
  $('#result-label').textContent = isBest ? 'New best' : finishedPos ? 'Race complete' : 'Race over'; $('#result-title').textContent = title; $('#result-reason').textContent = reason;
  $('#result-stats').innerHTML = `<div><small>Score</small><b>${score}</b></div><div><small>Drift</small><b>${Math.round(S.drift)}</b></div><div><small>Best lap</small><b>${bestLap ? bestLap.toFixed(1) + 's' : '—'}</b></div>`;
  $('#result').hidden = false; U.setHud(null); touch.classList.remove('on');
}

// ---------- Physics ----------
const tmpF = new THREE.Vector3(), tmpR = new THREE.Vector3();
// Steering convention: ctrl.steer = +1 is RIGHT. The camera looks along the car's forward axis, so
// a right turn lowers the heading angle (forward = (sin h, 0, cos h)).
const WHEELBASE = 2.6, GRIP_LAT = 8.5; // wet tarmac: about 0.85 g of cornering grip
function drive(car, dt, ctrl) {
  const fwd = tmpF.set(Math.sin(car.heading), 0, Math.cos(car.heading));
  const left = tmpR.set(fwd.z, 0, -fwd.x);
  let vF = car.vel.dot(fwd), vS = car.vel.dot(left);
  const maxSpeed = 46 * (car.isPlayer ? 1 : DIFF[S.diff]);
  // Steering wheel takes a moment to turn, like a real rack.
  car.steerS += (ctrl.steer - car.steerS) * Math.min(1, dt * (Math.abs(ctrl.steer) > Math.abs(car.steerS) ? 6 : 9));
  // Engine pulls hard at low speed and fades toward top speed; brakes stop you, then reverse.
  let accel = 0;
  if (ctrl.throttle > 0) accel += ctrl.throttle * 10 * Math.max(0, 1 - vF / maxSpeed);
  if (ctrl.brake > 0) accel += vF > 0.5 ? -ctrl.brake * 13 : -ctrl.brake * 4 * Math.max(0, 1 + vF / 8);
  if (ctrl.hand) accel -= Math.sign(vF) * 3;
  accel -= 0.0024 * vF * Math.abs(vF) + 0.12 * vF;
  vF += accel * dt;
  // Bicycle model: yaw rate = v·tan(δ)/L, with the lock reduced at speed and capped by tyre grip.
  const lock = 0.6 / (1 + vF * vF / 260);
  let yaw = vF * Math.tan(car.steerS * lock) / WHEELBASE;
  const yawCap = (ctrl.hand ? GRIP_LAT * 1.8 : GRIP_LAT) / Math.max(4, Math.abs(vF));
  yaw = clamp(yaw, -yawCap, yawCap);
  car.yawRate = lerp(car.yawRate, yaw, Math.min(1, dt * 8));
  car.heading -= car.yawRate * dt;
  // Tyres scrub off sideways speed; the handbrake lets the rear step out.
  vS *= Math.exp(-(ctrl.hand ? 1.1 : 6.5) * dt);
  const fwd2 = new THREE.Vector3(Math.sin(car.heading), 0, Math.cos(car.heading)), left2 = new THREE.Vector3(fwd2.z, 0, -fwd2.x);
  // Velocity keeps most of its old direction as the body rotates; that slip angle is the drift.
  car.vel.copy(fwd).multiplyScalar(clamp(vF, -10, maxSpeed)).addScaledVector(left, vS);
  const lat = car.vel.dot(left2);
  car.speed = car.vel.dot(fwd2); car.slip = Math.abs(lat); car.steer = car.steerS;
  car.pos.addScaledVector(car.vel, dt);
  car.pos.addScaledVector(car.vel, dt);
  // Keep on the road corridor: nearest curve point.
  const near = nearestT(car); const p = curve.getPointAt(near), tg = curve.getTangentAt(near), n = new THREE.Vector3(0, 1, 0).cross(tg).normalize();
  const off = car.pos.clone().sub(p).dot(n); const limit = ROAD_W / 2 + 0.9 - car.wid / 2;
  if (Math.abs(off) > limit) {
    // Barrier: push back onto the road and cancel the velocity into the wall. A glancing scrape costs a little speed;
    // a square hit costs a lot.
    car.pos.addScaledVector(n, (limit * Math.sign(off)) - off); const vn = car.vel.dot(n) * Math.sign(off);
    if (vn > 0) { car.vel.addScaledVector(n, -car.vel.dot(n) * 1.25); const hard = vn > 4; car.vel.multiplyScalar(hard ? 0.82 : 0.985);
      if (car.isPlayer && hard) { S.shake = 0.5; S.drift = Math.max(0, S.drift - 40); U.doFlash(); snd.play(90, 0.2, 'square', 0.12, -40); particles.burst(car.pos.x, 0.8, car.pos.z, 20, 0xffc27a, 5, 0.5); } } }
  car.t = near;
  // Checkpoints and laps.
  const seg = Math.floor(near * CHECKS); if (seg === car.next % CHECKS) { car.next++; if (seg === 0) { car.lap++; if (car.isPlayer) { const lt = S.raceTime - player.lapStart; if (car.lap >= 1) player.lapTimes.push(lt); player.lapStart = S.raceTime; if (car.lap >= 1) U.showBanner(car.lap >= S.laps ? 'Finish!' : `Lap ${car.lap + 1}`, 900); } if (car.lap >= S.laps && !car.finished) { car.finished = true; car.finishPos = cars.filter(c => c.finished).length; } } }
  car.root.position.copy(car.pos); car.root.rotation.y = car.heading;
  car.model.rotation.z = lerp(car.model.rotation.z, clamp(car.yawRate * car.speed * 0.006, -0.06, 0.06), 0.15); car.model.rotation.x = lerp(car.model.rotation.x, clamp(-accel * 0.004, -0.04, 0.04), 0.12);
  for (const t of car.tails) t.emissiveIntensity = ctrl.brake > 0 || ctrl.hand ? 3.5 : 0.6;
  for (const w of car.wheels) { w.rotation.x += car.speed * dt / 0.33; if (w.name[6] === 'F') w.rotation.y = -car.steerS * 0.45; }
}
function nearestT(car) { let best = car.t, bd = Infinity; for (let k = -6; k <= 10; k++) { const t = ((car.t + k * 0.0025) % 1 + 1) % 1; const d = curve.getPointAt(t).distanceToSquared(car.pos); if (d < bd) { bd = d; best = t; } } return best; }
const TRACK_LEN = curve.getLength();
function aiControl(car) {
  const ahead = (car.t + 9 / TRACK_LEN + Math.max(0, car.speed) * 0.35 / TRACK_LEN) % 1; const p = curve.getPointAt(ahead), tg = curve.getTangentAt(ahead), n = new THREE.Vector3(0, 1, 0).cross(tg).normalize();
  const target = p.clone().addScaledVector(n, car.laneOff); const to = target.sub(car.pos); const desired = Math.atan2(to.x, to.z); let diff = desired - car.heading; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  // Tightest bend in the next ~70 m sets the safe speed: v = sqrt(a_lat * r).
  let vSafe = 46 * DIFF[S.diff];
  // Corner speed from curvature, then the speed we can still brake down from over the distance to it.
  for (let d = 0; d <= 160; d += 8) { const t0 = (car.t + d / TRACK_LEN) % 1, t1 = (car.t + (d + 8) / TRACK_LEN) % 1; const ang = curve.getTangentAt(t0).angleTo(curve.getTangentAt(t1)); if (ang > 1e-3) { const vc = Math.sqrt(GRIP_LAT * 0.72 * DIFF[S.diff] * (8 / ang)); vSafe = Math.min(vSafe, Math.sqrt(vc * vc + 2 * 9 * d)); } }
  const fast = car.speed > vSafe + 1.5; // Pure pursuit: the arc through the look-ahead point gives the exact wheel angle to ask for.
  const Ld = Math.max(4, to.length()), k = 2 * Math.sin(diff) / Ld, v = Math.max(1, car.speed), lock = 0.6 / (1 + v * v / 260);
  let throttle = car.speed < vSafe ? 1 : 0, brake = fast ? 1 : 0, steer = clamp(-Math.atan(k * WHEELBASE) / lock, -1, 1);
  for (const o of cars) if (o !== car) { const d = o.pos.clone().sub(car.pos); if (d.length() < 9 && d.dot(new THREE.Vector3(Math.sin(car.heading), 0, Math.cos(car.heading))) > 0) { steer = clamp(steer + (d.dot(n) > 0 ? 0.3 : -0.3), -1, 1); throttle *= 0.6; } }
  return { steer, throttle, brake, hand: false };
}

// ---------- Loop ----------
const clock = new THREE.Clock(); const camPos = new THREE.Vector3(0, 6, -12);
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, clock.getDelta()); S.time += dt;
  if (!ready) return;
  const racing = S.mode === 'playing';
  if (racing) S.raceTime += dt;
  if (S.mode === 'playing' || S.mode === 'countdown' || S.mode === 'over') {
    for (const car of cars) {
      let ctrl; if (car.isPlayer) { const coarse = matchMedia('(pointer:coarse)').matches; ctrl = { steer: (input.right ? 1 : 0) - (input.left ? 1 : 0), throttle: racing ? (input.up || (coarse && !input.down) ? 1 : 0) : 0, brake: input.down ? 1 : 0, hand: input.hand }; } else ctrl = racing ? aiControl(car) : { steer: 0, throttle: 0, brake: 0, hand: false };
      if (car.finished && !car.isPlayer) ctrl.throttle = 0.4;
      drive(car, dt, ctrl);
      if (Math.abs(car.speed) > 18 && Math.random() < 0.35) particles.burst(car.pos.x - Math.sin(car.heading) * 2.2, 0.3, car.pos.z - Math.cos(car.heading) * 2.2, 1, 0x9aa6b8, 1.5, 0.5);
      if (car.slip > 2.5 && Math.abs(car.speed) > 8) { particles.burst(car.pos.x, 0.25, car.pos.z, 2, 0xc9d4e8, 1.2, 0.6); if (car.isPlayer && racing) { S.drift += car.slip * dt * 6; S.driftRun += car.slip * dt * 6; } } else if (car.isPlayer && S.driftRun > 0) { if (S.driftRun > 120) U.toast(`Drift +${Math.round(S.driftRun)}`); S.driftRun = 0; }
    }
    // Position: laps then track progress.
    const order = cars.slice().sort((a, b) => (b.lap + b.t) - (a.lap + a.t)); S.pos = order.indexOf(player) + 1;
    if (racing && Math.floor(S.time * 4) % 2 === 0) hud();
    if (racing && player.finished) { const pos = player.finishPos; endGame(pos === 1 ? 'You win the night' : `Finished ${['', '1st', '2nd', '3rd', '4th'][pos]}`, `${Math.round(S.drift)} drift points over three laps.`, pos); }
    if (racing && S.raceTime > 420) endGame('Time over', 'Seven minutes is long enough for one race.');
  }
  // Lights follow the car.
  const sorted = lampPositions.map(p => ({ p, d: p.distanceToSquared(player.pos) })).sort((a, b) => a.d - b.d);
  lightPool.forEach((l, i) => { l.position.copy(sorted[i].p); });
  moon.position.set(player.pos.x - 80, 120, player.pos.z - 40); moon.target.position.copy(player.pos);
  // Rain follows the player and falls.
  for (let i = 0; i < RAIN; i++) { const o = i * 6; let y = rainPos[o + 1] - dt * 16; let x = rainPos[o] - dt * 1.6, z = rainPos[o + 2];
    if (y < 0 || Math.abs(x - player.pos.x) > RAIN_R || Math.abs(z - player.pos.z) > RAIN_R) { y = 18 + Math.random() * 12; x = player.pos.x + (Math.random() - 0.5) * RAIN_R * 2; z = player.pos.z + (Math.random() - 0.5) * RAIN_R * 2; }
    rainPos[o] = x; rainPos[o + 1] = y; rainPos[o + 2] = z; rainPos[o + 3] = x + 0.08; rainPos[o + 4] = y - DROP; rainPos[o + 5] = z + 0.03; }
  rainGeo.attributes.position.needsUpdate = true;
  particles.update(dt, 0.92);
  // Chase camera.
  const back = new THREE.Vector3(Math.sin(player.heading), 0, Math.cos(player.heading)).multiplyScalar(-11 - Math.abs(player.speed) * 0.08);
  const want = player.pos.clone().add(back); want.y = 4.6 + Math.abs(player.speed) * 0.02;
  camPos.lerp(want, 1 - Math.pow(0.002, dt)); const sx = (Math.random() - 0.5) * S.shake; S.shake = Math.max(0, S.shake - dt * 2);
  camera.position.copy(camPos).add(new THREE.Vector3(sx, sx * 0.5, 0)); camera.lookAt(player.pos.x, player.pos.y + 1.2, player.pos.z);
  camera.fov = lerp(camera.fov, 62 + Math.abs(player.speed) * 0.35, 0.1); camera.updateProjectionMatrix();
  composer.render();
}
init(); loop();
