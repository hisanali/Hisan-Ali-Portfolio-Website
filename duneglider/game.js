import * as THREE from '/templates/lib/three.module.min.js';
import { buildTerrain, clamp, lerp, smooth, WIND } from './js/terrain.js?v=1';
import { GATES, GATE_WIDTH, gates, launch, makeAir, oasis, target } from './js/course.js?v=1';
import { Flight } from './js/flight.js?v=2';
import { autopilot } from './js/pilot.js?v=1';
import { makeSky, sunDir, SUNLIGHT } from './js/sky.js?v=1';
import { makeSand } from './js/sand.js?v=1';
import { makeGlider } from './js/glider.js?v=2';
import { loadPerson } from '/templates/lib/person.js?v=1';
import { makeProps } from './js/props.js?v=1';
import { makeAirborne } from './js/air.js?v=1';
import { Sound } from './js/sound.js?v=1';

const $ = s => document.querySelector(s), body = document.body, params = new URLSearchParams(location.search);
const touch = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = touch || Math.min(screen.width, screen.height) < 700 || (navigator.hardwareConcurrency || 8) <= 4;
const quality = (params.get('q') || (small ? 'low' : 'high')) === 'low' ? { high: false, res: 1536, rings: 128, cell: 4096 / 1536, prop: 1024, ratio: 1.6 } : { high: true, res: 2048, rings: 192, cell: 2, prop: 2048, ratio: 2 };
const show = (el, on) => { $(el).hidden = !on; };

function fail(message) { $('#load-text').textContent = message; body.dataset.state = 'failed'; }
const canvas = $('#scene'); let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { fail('This game needs WebGL 2. Try a current version of Chrome, Safari, Firefox or Edge.'); }
if (renderer) run().catch(e => { console.error(e); fail('The desert could not load. Refresh the page to try again.'); });

async function run() {
  const progress = p => { $('#load-bar').style.transform = `scaleX(${p})`; };
  const person = loadPerson().catch(() => loadPerson()).catch(e => { console.error(e); return null; });
  const terrain = await buildTerrain(quality.res, progress);
  const breathe = () => new Promise(r => setTimeout(r));

  // ---------- Picture ----------
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.7;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xffffff, 1, 2);
  const camera = new THREE.PerspectiveCamera(58, 1, 0.4, 14000);
  const sky = makeSky(); scene.add(sky);
  { const pm = new THREE.PMREMGenerator(renderer), s = new THREE.Scene(); s.add(makeSky(true)); scene.environment = pm.fromScene(s, 0.02).texture; pm.dispose(); }
  const sun = new THREE.DirectionalLight(SUNLIGHT, Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(quality.high ? 2048 : 1024); sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 60 }); scene.add(sun, sun.target);
  progress(0.82); await breathe();

  // Stock materials learn about dune shade: one number for the wing, a lookup for things that stand still.
  const sand = makeSand(terrain, quality); scene.add(sand); progress(0.9); await breathe();
  const wingLit = { value: 1 };
  const tune = (still, m, extra) => { m.onBeforeCompile = s => {
    s.uniforms.uLit = wingLit; s.uniforms.uH = sand.uniforms.uH; s.uniforms.uB = sand.uniforms.uB;
    s.fragmentShader = (still ? 'uniform highp sampler2D uH; uniform sampler2D uB;\n' : 'uniform float uLit;\n') + s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= shade;'));
    s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      ${still ? `float shade; { const int R = ${terrain.res}; ivec2 p = ivec2(floor(vHaze.xz * ${(1 / terrain.cell).toFixed(6)} + .5)); p = ((p % R) + R) % R; float top = texelFetch(uH, p, 0).r + textureLod(uB, vHaze.xz / 4096. + ${(0.5 / terrain.res).toFixed(8)}, 0.).b; shade = smoothstep(-1.2, 1.2, vHaze.y - top); }` : 'float shade = uLit;'}`);
    if (extra) extra(s);
  }; m.customProgramCacheKey = () => (still ? 'still' : 'wing') + (extra ? extra.toString().length : ''); return m; };
  const glider = makeGlider((m, x) => tune(false, m, x)); scene.add(glider); { const data = await person; if (data) glider.board(data); }
  const props = makeProps(scene, terrain, (m, x) => tune(true, m, x), quality), airborne = makeAirborne(scene, terrain, quality);
  progress(0.96); await breathe();

  // Silhouettes seen from the sun, projected on the sand by the ground shader.
  const cast = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, vertexShader: '#include <common>\n#include <skinning_pars_vertex>\nvoid main(){ vec3 transformed = position;\n#include <skinbase_vertex>\n#include <skinning_vertex>\nvec4 p = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\ngl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: 'void main(){ gl_FragColor = vec4(1., gl_FragCoord.z, 0., 1.); }' });
  function caster(size, layer, half, depth, key) {
    const rt = new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, generateMipmaps: false }), cam = new THREE.OrthographicCamera(-half, half, half, -half, 0, depth * 2); cam.layers.set(layer);
    sand.uniforms[`u${key}Map`].value = rt.texture; const m = sand.uniforms[`u${key}Mat`].value, bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    return (x, y, z) => { cam.position.set(x, y, z).addScaledVector(sunDir, depth); cam.lookAt(x, y, z); cam.updateMatrixWorld(); m.multiplyMatrices(bias, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      const old = scene.overrideMaterial, env = renderer.shadowMap.enabled; scene.overrideMaterial = cast; renderer.shadowMap.enabled = false; renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); scene.overrideMaterial = old; renderer.shadowMap.enabled = env; };
  }
  const castGlider = caster(quality.high ? 512 : 384, 1, 6.6, 20, 'Glider'), castProps = caster(quality.prop, 2, 210, 900, 'Prop'), propAt = new THREE.Vector3(1e9, 0, 0);

  let ratio = Math.min(devicePixelRatio || 1, quality.ratio); if (params.has('ratio')) ratio = +params.get('ratio');
  function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  // ---------- Game ----------
  const flight = new Flight(terrain, makeAir(terrain)), sound = new Sound(), stick = { x: 0, y: 0 };
  let state = 'title', next = 0, hits = 0, results = [], checkpoint = null, resumed = false, tipsSeen = new Set(), overAt = 0, clock = 0;
  const store = 'duneglider-best'; let best = null; try { best = JSON.parse(localStorage.getItem(store)); } catch { /* start fresh */ }
  const setState = s => { state = s; body.dataset.state = s; show('#title', s === 'title'); show('#paused', s === 'paused'); show('#result', s === 'over'); show('#hud', s === 'fly' || s === 'paused'); if (s !== 'fly') $('#marker').hidden = true; };
  const focus = el => { if (!touch) $(el).focus({ preventScroll: true, focusVisible: false }); };

  function place(from = null) {
    if (from === null) flight.reset({ x: launch.x, y: launch.y + 12, z: launch.z, heading: launch.heading, speed: 19 });
    else { const g = gates[from - 1], to = gates[from] || target; flight.reset({ x: g.x, y: g.y + 12, z: g.z, heading: Math.atan2(to.z - g.z, to.x - g.x), speed: 23 }); }
    next = from || 0; props.setGate(next); airborne.clear(); rig.snap = true; accumulator = 0; overAt = 0; stick.x = stick.y = 0; drag.id = null; $('#stick').hidden = true; Object.assign(look, { id: null, yaw: 0, pitch: 0, idle: 9 }); hint('');
  }
  function begin(from = null) {
    if (from === null) { hits = 0; results = []; checkpoint = null; resumed = false; tipsSeen.clear(); } else { hits = checkpoint.hits; results = checkpoint.results.slice(); resumed = true; }
    const t = from === null ? 0 : checkpoint.time; place(from); flight.time = t; sound.start(); setState('fly'); drawHud(); canvas.focus({ preventScroll: true });
    if (from === null) tip('start', touch ? 'Drag sideways to bank, down to dive, up to climb.' : 'Dive for speed, then climb to trade it for height.', 5200);
  }
  function pause() { if (state === 'fly') { setState('paused'); focus('#resume'); } else if (state === 'paused') { setState('fly'); canvas.focus({ preventScroll: true }); } }
  function title() { place(); setState('title'); drawBest(); focus('#launch'); }

  let hintTimer; function hint(text, ms = 4200) { clearTimeout(hintTimer); const h = $('#hint'); if (text) h.textContent = text; h.classList.toggle('on', !!text); if (text) hintTimer = setTimeout(() => h.classList.remove('on'), ms); }
  function tip(key, text, ms) { if (tipsSeen.has(key)) return; tipsSeen.add(key); hint(text, ms); }
  const timeText = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const stars = n => Array.from({ length: 3 }, (_, i) => `<i class="${i < n ? 'won' : ''}"></i>`).join('');
  function drawBest() { show('#best', !!best); if (best) { $('#best-stars').innerHTML = stars(best.stars); $('#best-gates').textContent = `${best.gates}/${GATES}`; $('#best-time').textContent = best.time ? timeText(best.time) : '–'; } }

  function finish() {
    const crashed = flight.mode === 'crash', d = Math.hypot(flight.x - target.x, flight.z - target.z), home = !crashed && d < 170, onMark = home && d < 25;
    const score = home ? 1 + (hits >= 14) + onMark : 0;
    $('#result-title').textContent = home ? (onMark ? 'On the mark' : 'Oasis reached') : crashed ? 'Into the sand' : 'Down safely';
    $('#result-text').textContent = home ? (score === 3 ? 'A clean course and a landing inside the rings.' : hits < 14 ? 'Fly 14 gates or more for the next star.' : 'Stop inside the outer ring for the last star.')
      : crashed ? (flight.why === 'stunt' ? 'Too low for that. Climb higher before you loop or roll.' : flight.why === 'wing' ? 'A wingtip caught the dune. Level out before you get low.' : 'Too steep, too fast. Pull up sooner and let the speed bleed off.') : 'Short of the oasis. Stay over the sunlit windward slopes, where the air rises.';
    $('#result-stars').innerHTML = stars(score); $('#result-gates').textContent = `${hits}/${GATES}`; $('#result-time').textContent = timeText(flight.time);
    $('#result-land').textContent = home ? `${Math.round(d)} m` : '–';
    const record = { gates: hits, stars: score, time: home ? Math.round(flight.time) : 0 }, value = r => r ? r.stars * 1e6 + r.gates * 1e4 + (r.time ? 9e3 - r.time : 0) : -1;
    const isBest = !resumed && value(record) > value(best) && (hits > 0 || home); if (isBest) { best = record; try { localStorage.setItem(store, JSON.stringify(best)); } catch { /* not saved */ } }
    show('#result-best', isBest); const cp = checkpoint && !home; show('#from-gate', cp); if (cp) $('#from-gate-n').textContent = checkpoint.gate;
    if (home) sound.finish(); setState('over'); focus('#again');
  }

  function checkGate(px, pz) {
    const g = gates[next]; if (!g) return;
    const before = (px - g.x) * g.dir.x + (pz - g.z) * g.dir.z, after = (flight.x - g.x) * g.dir.x + (flight.z - g.z) * g.dir.z; if (before >= 0 || after < 0) return;
    const off = Math.abs(-(flight.x - g.x) * g.dir.z + (flight.z - g.z) * g.dir.x); if (off > 420) return;
    const through = off < GATE_WIDTH / 2 + 1 && flight.y < g.top + 4; results.push(through); next++;
    if (state !== 'fly') { if (state === 'title') props.setGate(next); return; }
    if (through) { hits++; sound.gate(hits - 1); pulse('good'); } else { sound.miss(); pulse('bad'); hint(off < GATE_WIDTH / 2 + 1 ? 'Too high. Fly between the pylons.' : 'Missed it. On to the next one.', 2400); }
    if (next % 6 === 0 && next < GATES) checkpoint = { gate: next, hits, results: results.slice(), time: flight.time };
    if (next === GATES) hint('Last leg. Glide down to the rings by the palms.', 6000);
    props.setGate(next); drawHud();
  }
  let pulseTimer; function pulse(kind) { const c = $('#count'); c.dataset.pulse = kind; clearTimeout(pulseTimer); pulseTimer = setTimeout(() => { c.dataset.pulse = ''; }, 600); }

  // ---------- Controls ----------
  const keys = new Set(), map = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'd', KeyW: 'd', ArrowDown: 'u', KeyS: 'u' };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (map[e.code]) { keys.add(map[e.code]); if (state === 'fly') e.preventDefault(); }
    if (e.repeat) return;
    if (e.code === 'KeyR' && state !== 'title') begin();
    else if (state === 'fly' && e.code === 'Space' && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) { e.preventDefault(); stunt('loop'); }
    else if (state === 'fly' && (e.code === 'KeyQ' || e.code === 'KeyE')) stunt('roll', e.code === 'KeyQ' ? -1 : 1);
    else if (e.code === 'KeyP' || e.code === 'Escape') pause();
    else if (e.code === 'KeyM') toggleSound();
    else if ((e.code === 'Space' || e.code === 'Enter') && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) { if (state === 'title' || (state === 'over' && performance.now() - overAt > 350)) { e.preventDefault(); begin(); } else if (state === 'paused') pause(); }
  });
  addEventListener('keyup', e => keys.delete(map[e.code]));
  function stunt(kind, dir) { if (state !== 'fly' || flight.mode !== 'air') return; if (!flight.stunt(kind, dir)) hint('Too slow. Dive for speed first.', 2400); }
  $('#btn-loop').onclick = () => stunt('loop'); $('#btn-roll').onclick = () => stunt('roll', stick.x < -0.1 ? -1 : 1);
  // One thumb anywhere: the first touch is the centre of the stick. A second finger, or the mouse, looks around.
  const look = { id: null, x: 0, y: 0, yaw: 0, pitch: 0, idle: 9 }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const drag = { id: null, x: 0, y: 0, dx: 0, dy: 0 }, REACH = 74;
  canvas.addEventListener('pointerdown', e => { if (state !== 'fly') return; if (e.pointerType === 'mouse' || drag.id !== null) { if (look.id === null) { look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } } return; } drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; drag.dx = drag.dy = 0; try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } const s = $('#stick'); s.hidden = false; s.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; $('#knob').style.transform = ''; });
  canvas.addEventListener('pointermove', e => { if (e.pointerId === look.id) { look.yaw = wrap(look.yaw + (e.clientX - look.x) * 0.0058); look.pitch = clamp(look.pitch + (e.clientY - look.y) * 0.0042, -0.6, 1.2); look.x = e.clientX; look.y = e.clientY; look.idle = 0; } if (e.pointerId !== drag.id) return; let dx = e.clientX - drag.x, dy = e.clientY - drag.y; const l = Math.hypot(dx, dy); if (l > REACH) { dx *= REACH / l; dy *= REACH / l; } drag.dx = dx / REACH; drag.dy = dy / REACH; $('#knob').style.transform = `translate(${dx}px, ${dy}px)`; });
  const release = e => { if (e.pointerId === look.id) look.id = null; if (e.pointerId === drag.id) { drag.id = null; $('#stick').hidden = true; } };
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release); canvas.addEventListener('contextmenu', e => e.preventDefault());
  const soften = v => Math.sign(v) * Math.pow(Math.abs(v), 1.35);
  function readStick() {
    if (drag.id !== null) { stick.x = soften(drag.dx); stick.y = soften(-drag.dy); return; }
    stick.x = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0); stick.y = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0);
    if (stick.x && Math.abs(flight.phi) < 0.02) stick.x *= 0.9;
  }
  const drop = () => { keys.clear(); if (state === 'fly') pause(); };
  addEventListener('blur', () => keys.clear()); document.addEventListener('visibilitychange', () => { if (document.hidden) { drop(); sound.ctx?.suspend(); } else sound.ctx?.resume(); });

  function toggleSound() { const on = sound.toggle(); $('#btn-sound').setAttribute('aria-pressed', String(on)); body.classList.toggle('muted', !on); }
  body.classList.toggle('muted', !sound.on); $('#btn-sound').setAttribute('aria-pressed', String(sound.on));
  $('#btn-sound').onclick = () => { sound.start(); toggleSound(); }; $('#btn-pause').onclick = pause; $('#resume').onclick = pause;
  $('#launch').onclick = $('#again').onclick = $('#restart').onclick = () => begin(); $('#from-gate').onclick = () => begin(checkpoint.gate);
  $('#to-title').onclick = $('#quit').onclick = title;
  if (!document.fullscreenEnabled) $('#btn-full').hidden = true; else $('#btn-full').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); };

  // ---------- Camera ----------
  const rig = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), look: new THREE.Vector3(), heading: 0, pitch: 0, roll: 0, fov: 58, snap: true, shake: 0, trick: 0 };
  const want = new THREE.Vector3(), aim = new THREE.Vector3(), ahead = new THREE.Vector3();
  function moveCamera(dt) {
    const f = flight, k = r => rig.snap ? 1 : 1 - Math.exp(-dt * r), tall = innerHeight > innerWidth;
    const turn = Math.atan2(Math.sin(f.psi - rig.heading), Math.cos(f.psi - rig.heading)); rig.heading += turn * k(3.2);
    rig.trick += ((f.trick ? 1 : 0) - rig.trick) * k(3); if (look.id === null && (look.idle += dt) > 5) { const e = Math.exp(-dt * 1.5); look.yaw *= e; look.pitch *= e; }
    const climb = f.trick ? 0 : f.mode === 'air' ? Math.atan2(f.vy, Math.max(6, f.ground)) : 0; rig.pitch += (climb - rig.pitch) * k(2.4);
    let yaw = rig.heading, back = tall ? 12.5 : 10.2, up = 3.1, lift = 1.5;
    if (state === 'title') { const t = clock * 0.09; yaw += Math.PI * 0.86 + Math.sin(t) * 0.75; back = tall ? 17 : 13.5; up = 1.2 + Math.sin(t * 0.7 + 0.6) * 1.5; lift = tall ? -3.8 : 0.3; }
    else if (state === 'over' || f.mode === 'landed') { const t = clock - (rig.stop ??= clock); yaw += 0.5 + t * 0.09; back = 11.5; up = 3.4; lift = tall ? -2.4 : 0; }
    if (state === 'fly' && f.mode !== 'landed') rig.stop = undefined;
    let around = 1, rise = 0; if (state === 'fly' || state === 'paused') { yaw += look.yaw + rig.trick * 0.5; back += rig.trick * 6; around = Math.max(0, Math.cos(look.yaw * 0.5)); rise = look.pitch; }
    const c = Math.cos(yaw), s = Math.sin(yaw), p = state === 'title' ? 0 : rig.pitch * Math.cos(look.yaw), side = !tall && state !== 'fly' && state !== 'paused' ? -4 : 0;
    { const tilt = clamp(rise - p * 0.75, -1.35, 1.35), flat = Math.cos(tilt) * back; want.set(f.x - c * flat, f.y + up * Math.cos(rise) + Math.sin(tilt) * back, f.z - s * flat); }
    const floor = Math.max(terrain.height(want.x, want.z), terrain.height((want.x + f.x) / 2, (want.z + f.z) / 2) - 0.4) + 1.3; if (want.y < floor) want.y = floor;
    // The rig travels with the glider, so the spring only smooths changes, never lags behind the speed.
    if (rig.snap) { rig.pos.copy(want); rig.vel.set(f.vx, f.vy, f.vz); } else {
      const w = state === 'title' ? 2.2 : 6.5; rig.pos.x += f.vx * dt * (f.mode === 'air' ? 1 : 0.9); rig.pos.y += f.vy * dt * 0.8; rig.pos.z += f.vz * dt * (f.mode === 'air' ? 1 : 0.9); rig.pos.lerp(want, 1 - Math.exp(-dt * w)); }
    if (rig.pos.y < terrain.height(rig.pos.x, rig.pos.z) + 0.9) rig.pos.y = terrain.height(rig.pos.x, rig.pos.z) + 0.9;
    const lead = state === 'title' || state === 'over' ? 0 : 7 * around * (1 - rig.trick) * Math.cos(rise);
    aim.set(f.x + c * lead - s * side, f.y + lift + Math.sin(p) * lead, f.z + s * lead + c * side);
    ahead.subVectors(aim, rig.pos).normalize(); camera.position.copy(rig.pos);
    if (!calm && state === 'fly') { const j = smooth(26, 38, f.v) * 0.022 + f.stalled * 0.03 + (rig.shake *= Math.exp(-dt * 5)); camera.position.x += Math.sin(f.time * 47) * j; camera.position.y += Math.sin(f.time * 61 + 1) * j; }
    aim.copy(camera.position).addScaledVector(ahead, 20); camera.up.set(0, 1, 0); camera.lookAt(aim);
    rig.roll += ((state === 'title' || f.mode !== 'air' || f.trick ? 0 : f.phi * 0.34 * Math.cos(look.yaw)) - rig.roll) * k(4); camera.rotateZ(-rig.roll);
    const fov = (tall ? 66 : 56) + (state === 'title' ? -6 : smooth(15, 38, f.v) * 15); rig.fov += (fov - rig.fov) * k(2.5); if (Math.abs(camera.fov - rig.fov) > 0.02) { camera.fov = rig.fov; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld(); rig.snap = false;
  }

  // ---------- Readouts ----------
  const num = $('#speed'), alt = $('#height'), needle = $('#lift-bar'), marker = $('#marker'), shown = {};
  const text = (el, id, v) => { if (shown[id] !== v) el.textContent = shown[id] = v; };
  function drawHud() { text($('#gate-now'), 'g', String(hits)); $('#dots').innerHTML = gates.map((_, i) => `<i class="${i < next ? (results[i] ? 'hit' : 'miss') : i === next ? 'now' : ''}"></i>`).join(''); }
  const proj = new THREE.Vector3();
  function hud() {
    text(num, 's', String(Math.round(flight.ground * 3.6))); text(alt, 'h', String(Math.max(0, Math.round(flight.agl)))); needle.style.transform = `scaleY(${clamp(flight.vario / 6, -1, 1)})`; needle.classList.toggle('up', flight.vario > 0);
    const g = gates[next], x = g ? g.x : target.x, z = g ? g.z : target.z, y = g ? g.top + 3.5 : terrain.height(x, z) + 9, d = Math.hypot(x - flight.x, z - flight.z);
    proj.set(x, y, z).applyMatrix4(camera.matrixWorldInverse); const behind = proj.z > -1; proj.applyMatrix4(camera.projectionMatrix); let px = (proj.x * 0.5 + 0.5) * innerWidth, py = (0.5 - proj.y * 0.5) * innerHeight;
    const m = 34, topEdge = 96, off = behind || px < m || px > innerWidth - m || py < topEdge - 30 || py > innerHeight - 110;
    if (behind) { px = proj.x > 0 ? 0 : innerWidth; py = innerHeight * 0.45; } px = clamp(px, m, innerWidth - m); py = clamp(py, topEdge, innerHeight - 130);
    marker.hidden = flight.mode === 'landed' || flight.mode === 'crash'; marker.style.transform = `translate(${px}px, ${py}px)`; const ang = off ? (px < innerWidth * 0.3 ? 90 : px > innerWidth * 0.7 ? -90 : 0) : 0; $('#arrow').style.transform = `rotate(${ang}deg)`; text($('#marker-d'), 'd', String(Math.round(d / 5) * 5));
  }

  // ---------- Loop ----------
  const STEP = 1 / 120, prev = { x: 0, y: 0, z: 0, psi: 0, phi: 0, theta: 0 }, view = Object.create(flight); const auto = params.has('auto'); let accumulator = 0, lit = 1;
  function simulate(dt) {
    accumulator += Math.min(dt, 0.1);
    while (accumulator >= STEP) {
      accumulator -= STEP; const px = flight.x, pz = flight.z; for (const k in prev) prev[k] = flight[k];
      if (state === 'title' || auto) autopilot(flight, next, stick); else readStick();
      flight.step(STEP, state === 'over' ? { x: 0, y: 0 } : stick); checkGate(px, pz);
      if (flight.touch) { const t = flight.touch; if (state === 'fly') { sound.thud(t.crash ? 1 : 0.2 + t.impact * 0.1); rig.shake = t.crash ? 0.5 : t.impact * 0.03; } airborne.burst(flight, t.crash ? 1 : clamp(0.12 + t.impact * 0.1, 0, 0.7)); }
    }
    if (flight.skid > 0.05 && flight.ground > 1.5) airborne.spray(flight, flight.skid * Math.min(1, dt * 60));
    if (state === 'fly') {
      if (flight.time > 14 && flight.v > 22 && flight.agl > 15 && !tipsSeen.has('stunt')) tip('stunt', touch ? 'Fast enough to loop. Tap Loop or Roll.' : 'Fast enough to loop. Press Space, or Q and E to roll.', 4600);
      if (flight.vario > 2.6 && flight.stickY < 0.4 && flight.time > 7) tip('lift', 'Rising air. Let the slope carry you up.', 3600);
      if (flight.stalled > 0.5) tip('stall', 'Too slow. Ease off and let the nose drop.', 3200);
      if (next === GATES && Math.hypot(flight.x - target.x, flight.z - target.z) < 260) tip('flare', touch ? 'Level the wing, then drag up just above the sand.' : 'Level the wing, then pull up just above the sand.', 5200);
      if ((flight.mode === 'landed' || flight.mode === 'crash') && !overAt) overAt = performance.now();
      if (overAt && performance.now() - overAt > (flight.mode === 'crash' ? 750 : 900)) { overAt = performance.now(); finish(); }
    } else if (state === 'title' && (next >= GATES || flight.mode !== 'air')) place();
    if (state === 'fly' && flight.mode !== 'landed' && flight.mode !== 'crash') overAt = 0;
  }
  function draw(dt) {
    const a = accumulator / STEP; // smooth between physics steps
    for (const k in prev) view[k] = Math.abs(flight[k] - prev[k]) > 5 ? flight[k] : lerp(prev[k], flight[k], a);
    const shade = terrain.shade(flight.x, flight.z); lit += (smooth(-1.5, 1.5, flight.y - shade) - lit) * Math.min(1, dt * 10); wingLit.value = lit;
    glider.pose(view, dt); glider.updateMatrixWorld();
    sun.target.position.set(view.x, view.y - 0.6, view.z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 30);
    sky.position.copy(camera.position); sky.material.uniforms.uTime.value = clock; sand.update(camera, clock); props.update(clock);
    airborne.update(dt, clock, camera.position, ahead, renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360)));
    castGlider(view.x, view.y - 0.5, view.z); sand.uniforms.uGliderBlur.value = clamp(0.004 + flight.agl * 0.0011, 0.004, 0.05);
    aim.set(camera.position.x + ahead.x * 110, terrain.height(camera.position.x, camera.position.z), camera.position.z + ahead.z * 110); if (propAt.distanceTo(aim) > 35) { propAt.copy(aim); castProps(aim.x, aim.y, aim.z); }
    renderer.render(scene, camera);
  }
  let last = performance.now(), slow = 0, frames = 0;
  function frame(now) {
    requestAnimationFrame(frame); const raw = (now - last) / 1000, dt = clamp(raw, 0.001, 0.1); last = now;
    if (params.has('hold')) return;
    tick(state === 'paused' ? 0 : dt);
    // Trade pixels for smoothness if the device is struggling.
    if (state === 'fly' && raw < 0.5 && !params.has('ratio')) { slow += raw; if (++frames === 50) { const ms = slow * 20; if (ms > 24 && ratio > 0.75) { ratio = Math.max(0.75, ratio * 0.82); resize(); } slow = frames = 0; } }
  }
  function tick(dt) { if (dt) { clock += dt; simulate(dt); moveCamera(dt); } sound.update(flight, dt, state === 'fly'); if (state === 'fly') hud(); draw(dt || 0.001); }

  place(); drawBest(); moveCamera(0.016); renderer.compile(scene, camera); tick(0.016);
  progress(1); setState('title'); body.classList.add('ready'); focus('#launch');
  if (params.has('debug')) window.dune = { flight, gates, target, oasis, launch, begin, tick, sim: dt => { clock += dt; simulate(dt); moveCamera(dt); }, camera, renderer, scene, terrain, get state() { return state; }, get next() { return next; }, get hits() { return hits; }, set next(v) { next = v; }, place, setState, rig, glider, THREE, finish, sound, stick };
  requestAnimationFrame(t => { last = t; frame(t); });
}
