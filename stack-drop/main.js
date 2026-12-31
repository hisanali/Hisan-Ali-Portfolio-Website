const $ = (id) => document.getElementById(id);
const fail = (text) => { document.body.classList.add('ready'); $('title').textContent = 'Stack Drop cannot start here'; $('text').textContent = text; $('go').hidden = $('mute').hidden = true; };

const boot = async () => {
  const [THREE, {SITE, newGame, NEXT}, light, {makeCity}, {makeSite, FH, HOVER, levelY}, {makeFx}, {makeSound}] = await Promise.all([import('three'), import('./rules.js'), import('./light.js'), import('./city.js'), import('./site.js'), import('./fx.js'), import('./sound.js')]);
  const {U} = light; const calm = matchMedia('(prefers-reduced-motion: reduce)'); const force = new URLSearchParams(location.search).get('q');
  let renderer; try { renderer = new THREE.WebGLRenderer({canvas: $('view'), antialias: true, powerPreference: 'high-performance'}); } catch { fail('This browser has no 3D graphics (WebGL 2). Try another browser or device.'); return; }
  const small = force ? force === 'low' : matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.info.autoReset = false;
  const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(34, 1, 0.5, 1800);
  const [L, , city] = await Promise.all([light.makeLight(renderer, scene, './data/'), light.loadTextures(renderer, './data/', small ? 512 : 1024), makeCity(scene, './data/', small)]);
  const site = makeSite(scene); const fx = makeFx(scene, site.inst); const sound = makeSound(); let crew = null;
  { const s = L.sun.shadow; s.mapSize.set(small ? 1536 : 3072, small ? 1536 : 3072); Object.assign(s.camera, {left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 160}); s.bias = -0.0004; s.normalBias = 0.035; s.radius = 2; }

  /* glow and film, where the device can carry it */
  let composer = null; let bloom = null;
  const film = async () => { const [{EffectComposer}, {RenderPass}, {UnrealBloomPass}, {OutputPass}] = await Promise.all(['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map((n) => import(`./vendor/postprocessing/${n}.js`))); const rt = new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType, samples: small ? 2 : 4}); composer = new EffectComposer(renderer, rt); composer.addPass(new RenderPass(scene, camera)); bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.32, 0.55, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass()); };
  if (force !== 'low') await film();

  /* saved on this device only, and only ever upwards */
  const KEY = 'stackdrop.site01'; let saved = {}; try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') saved = v; } catch { /* unreadable or blocked */ }
  const best = () => (Number.isFinite(saved.floors) ? saved.floors : 0);

  let game = newGame({wind: false}); let state = 'title'; let shift = 0; let pausedAt = 0; let last = 0; let nextAt = 0; let fall = null; let quality = 1; let slow = 0; let steady = 0;
  let hour = 0; let hourTo = 0; let shadeKey = ''; let spin = 0; let endT = 0; let record = false; let lastCall = 0;
  const clock = (stamp) => stamp / 1000 - shift; const now = () => clock(performance.now());
  // One day passes every 34 floors.
  const dayAt = (n) => { const k = Math.floor(n / 34); const m = n % 34; const pts = [[0, 0.06], [6, 0.3], [11, 0.94], [15, 1.12], [20, 1.95], [28, 2.02], [34, 3.06]]; let i = 0; while (i < pts.length - 2 && m >= pts[i + 1][0]) i += 1; const [a, x] = pts[i]; const [b, y] = pts[i + 1]; return k * 3 + x + (y - x) * (m - a) / (b - a); };

  const cam = {p: new THREE.Vector3(), to: new THREE.Vector3(), kick: 0, side: new THREE.Vector3(), punch: 0};
  const wave = {y: -99, a: 0}; const glow = {r: 0, a: 0}; const swayV = {v: 0, x: 0}; const loadV = new THREE.Vector3(); let prev = null;
  const T = new THREE.Vector3(); const V = new THREE.Vector3(); const AX = new THREE.Vector3();

  const top = () => game.floors[game.floors.length - 1];
  const tidy = () => { const f = top(); site.lift(f.w, f.d); };
  const showCall = (kind, word, more) => { const el = $('call'); el.className = kind; el.textContent = word; if (more) { const s = document.createElement('small'); s.textContent = more; el.append(s); } void el.offsetWidth; el.classList.add('on'); };
  const paint = (pop) => { $('height').textContent = game.height; $('unit').textContent = game.height === 1 ? 'floor' : 'floors'; $('points').textContent = `${game.points.toLocaleString('en')} points`; $('best').textContent = best() ? `best ${Math.max(best(), game.height)}` : ''; if (pop) { $('height').classList.remove('pop'); void $('height').offsetWidth; $('height').classList.add('pop'); } };

  /* the finished tower behind the title */
  const showTower = (n) => { site.reset(); const rnd = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; game = newGame({wind: false}); for (let i = 1; i <= n; i += 1) { const f = {x: Math.round((rnd(i) - 0.5) * 4) / 8, z: Math.round((rnd(i + 40) - 0.5) * 4) / 8, w: 12, d: 12, kind: rnd(i + 9) > 0.45 ? 'perfect' : 'good'}; game.floors.push(f); site.add(f, f.kind); } tidy(); hour = hourTo = 1.1; };

  const begin = () => {
    sound.start(); document.activeElement?.blur(); fx.clear(); game = newGame(); site.reset(); fall = null; wave.a = glow.a = 0; state = 'play'; record = false; hourTo = dayAt(0); if (hour > 3 || hour > hourTo + 0.5) hour = hourTo; swayV.x = swayV.v = 0;
    $('card').hidden = true; $('hud').hidden = false; $('call').className = ''; $('hint').classList.remove('off'); document.body.classList.remove('title'); paint(); next(now());
  };
  const next = (t) => { tidy(); game.spawn(t); site.guts.geo.fresh(top().w, top().d); prev = null; state = 'play'; };

  const end = () => { state = 'over'; const old = best(); if (game.height > old) { saved.floors = game.height; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* lasts for this visit */ } }
    const n = game.height; $('title').textContent = `${n} floor${n === 1 ? '' : 's'}`; const l = game.taps.at(-1); const ms = Math.round(Math.abs(l.ms)); $('text').textContent = n > old && n ? 'Your tallest tower yet.' : n >= old - 3 && n < old ? `${old - n + 1} more would have beaten your best.` : `The last floor was ${ms} ms ${l.ms > 0 ? 'late' : 'early'}.`; if (n > old && n) sound.best();
    const P = game.taps.filter((r) => r.kind === 'perfect').length; const F = [[game.points.toLocaleString('en'), 'points'], [P, 'perfect'], [Math.max(best(), n), 'best floors']]; $('facts').replaceChildren(...F.map(([v, k]) => { const d = document.createElement('div'); const a = document.createElement('dt'); const b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
    $('facts').hidden = false; $('go').textContent = 'Build again'; $('card').hidden = false; $('hud').hidden = true; $('go').focus({preventScroll: true}); };

  const tap = (stamp) => {
    if (state !== 'play' || !game.load) return; const p = performance.now(); const t = clock(stamp > 0 && stamp <= p && p - stamp < 1000 ? stamp : p); if (t < game.load.start) return;
    const r = game.drop(t); $('hint').classList.add('off'); sound.release();
    fall = {r, t, from: {...{x: r.x, z: r.z}, [r.axis]: r.pos}}; state = 'fall'; nextAt = t + NEXT;
  };
  const DROP = 0.16;
  const settle = () => {
    const {r, from} = fall; const y = levelY(r.n - 1); fall = null; site.load.visible = false; const still = calm.matches;
    if (r.kind === 'miss') { // it clips the edge and goes over
      const g = site.guts; const o = new THREE.Group(); const old = r.n > 1 ? game.floors[r.n - 1] : game.floors[0]; o.add(g.add(g.geo.bare(old.w, old.d))); o.position.set(from.x, y - 1, from.z); const s = Math.sign(r.off); V.set(r.axis === 'x' ? s * 4 : 0, -7, r.axis === 'z' ? s * 4 : 0); AX.set(r.axis === 'z' ? s : 0, 0, r.axis === 'x' ? -s : 0); fx.fall(o, V.clone(), 1.1, AX.clone()); sound.crash(); navigator.vibrate?.([30, 60, 120]); showCall('miss', 'Missed', ''); state = 'ending'; nextAt = now() + 1.9; if (!still) cam.kick = 0.7; paint(); return; }
    const hard = r.kind === 'perfect' ? 0.6 + Math.min(1, game.streak / 6) : r.kind === 'good' ? 0.6 : 0.9; site.add(top(), r.kind); const f = top(); fx.land(r, y, hard); sound.land(r.kind, game.streak); swayV.v -= 0.5 + hard * 0.5;
    if (!still) { cam.kick = 0.32 + hard * 0.42; cam.side.set(r.axis === 'x' ? r.dir : 0, 0, r.axis === 'z' ? r.dir : 0); cam.punch = r.kind === 'perfect' ? 1 : 0.35; }
    if (r.kind === 'perfect') { wave.y = y + FH; wave.a = Math.min(2.4, 0.7 + game.streak * 0.22); fx.ring(r, y, 1.2 + Math.min(2.4, game.streak * 0.3)); if (game.streak >= 3) { glow.r = 0; glow.a = Math.min(1.6, 0.35 + game.streak * 0.12); } fx.spark(r, y, 14 + Math.min(10, game.streak) * 7); if (game.streak >= 2) { crew?.cheer(game.streak); if (game.streak % 3 === 0) sound.cheer(Math.min(6, game.streak)); } navigator.vibrate?.([18, 30, 26]); showCall('perfect', game.streak > 1 ? `Perfect ×${game.streak}` : 'Perfect', r.grew ? `+${r.points}, the floor grows back` : `+${r.points}`); } else {
      const c = r.cut; const s = Math.sign(r.off); const g = site.guts; const G = g.geo.piece(c.w, c.d); const o = new THREE.Group(); o.add(g.add(G)); o.position.set(c.x, y, c.z); V.set(r.axis === 'x' ? s * 2.4 : 0, -1.5, r.axis === 'z' ? s * 2.4 : 0); AX.set(r.axis === 'z' ? s : 0, 0, r.axis === 'x' ? -s : 0); fx.fall(o, V.clone(), 1.5 + Math.random(), AX.clone(), () => G.dispose()); fx.grit({...c, nx: AX.z ? s : 0, nz: AX.x ? s : 0}, y + FH - 0.3, Math.round(14 + r.cut[r.axis === 'x' ? 'w' : 'd'] * 12)); sound.grind(Math.min(1, Math.abs(r.off) / 3)); navigator.vibrate?.(r.kind === 'good' ? 25 : 60); showCall(r.kind, r.kind === 'good' ? 'Good' : 'Trimmed', Math.abs(r.ms) > 400 ? '' : `${Math.round(Math.abs(r.ms))} ms ${r.ms > 0 ? 'late' : 'early'}`); }
    if (!record && best() && game.height > best()) { record = true; sound.best(); showCall('perfect', 'New best', `${game.height} floors`); }
    crew?.place(f.w, f.d); hourTo = dayAt(game.height); paint(true); state = 'gap';
  };

  const pause = () => { if (!['play', 'fall', 'gap'].includes(state)) return; pausedAt = performance.now(); pause.from = state; state = 'paused'; sound.hush(); $('title').textContent = 'Paused'; $('text').textContent = 'The crane waits exactly where it was.'; $('facts').hidden = true; $('go').textContent = 'Carry on'; $('card').hidden = false; $('go').focus({preventScroll: true}); };
  const resume = () => { shift += (performance.now() - pausedAt) / 1000; state = pause.from; sound.wake(); sound.start(); document.activeElement?.blur(); $('card').hidden = true; };
  $('go').addEventListener('click', () => (state === 'paused' ? resume() : (state === 'title' || state === 'over') && begin())); $('pause').addEventListener('click', pause); $('sound').addEventListener('change', (e) => sound.toggle(e.target.checked));
  $('view').addEventListener('pointerdown', (e) => { if (e.isPrimary && e.button === 0) tap(e.timeStamp); });
  addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'KeyP') { if (state === 'paused') resume(); else pause(); return; } if (e.code !== 'Space' && e.code !== 'Enter') return; if (['play', 'fall', 'gap'].includes(state) && document.activeElement !== $('pause')) { e.preventDefault(); if (!e.repeat) tap(e.timeStamp); } else if (state === 'ending' || e.repeat) e.preventDefault(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  const resize = () => { const w = innerWidth; const h = innerHeight; const r = Math.min(devicePixelRatio || 1, small ? 2 : 1.75) * quality; renderer.setPixelRatio(r); renderer.setSize(w, h, false); composer?.setPixelRatio(r); composer?.setSize(w, h); camera.aspect = w / h; };
  addEventListener('resize', resize);

  /* where the camera wants to be */
  const frameCam = (dt, t, snap) => {
    const a = camera.aspect; const f = top(); const n = game.height; const y = levelY(game.floors.length - 1); let fov; let dist; let el; let az; let aim; let shiftX = 0; const tall = a < 0.9;
    if (state === 'title' || state === 'over') { spin += dt * (calm.matches ? 0 : 0.045); const H = Math.max(18, y); fov = tall ? 46 : 36; el = 0.13; az = (state === 'title' ? 1.02 : Math.PI / 4) + Math.sin(spin) * 0.3; dist = Math.max(H * (tall ? 2.1 : 1.95), 46); if (state === 'over') dist = Math.min(150, Math.max(50, H * 1.45)); aim = T.set(0, state === 'over' ? Math.max(y - dist * 0.12, H * 0.62) : H * (tall ? 0.52 : 0.8), 0); shiftX = tall ? 0 : 0.2; }
    else { fov = tall ? 47 : 35; const half = Math.atan(Math.tan(fov * Math.PI / 360) * a); dist = Math.min(72, Math.max(41, 13.4 / Math.tan(half))); el = 0.32; az = Math.PI / 4; aim = T.set(f.x * 0.7, y + (tall ? 2.4 : 1), f.z * 0.7); if (state === 'ending') aim.y -= 4; }
    const e = snap ? 1 : 1 - Math.exp(-dt * (state === 'title' || state === 'over' || state === 'ending' ? 1.6 : 6.5)); cam.to.lerp(aim, e); cam.el = snap ? el : cam.el + (el - cam.el) * e; cam.d = snap ? dist : cam.d + (dist - cam.d) * e; cam.az = snap ? az : cam.az + (az - cam.az) * e; cam.f = snap ? fov : cam.f + (fov - cam.f) * e; cam.sx = snap ? shiftX : cam.sx + (shiftX - cam.sx) * e;
    cam.kick *= Math.exp(-dt * 9); cam.punch *= Math.exp(-dt * 7); camera.fov = cam.f - cam.punch * 1.5; const k = cam.kick; camera.position.set(cam.to.x + Math.sin(cam.az) * Math.cos(cam.el) * cam.d, cam.to.y + Math.sin(cam.el) * cam.d, cam.to.z + Math.cos(cam.az) * Math.cos(cam.el) * cam.d); if (camera.position.y < 3) camera.position.y = 3;
    // In play the view tips up a little, so the skyline stays in the picture.
    V.copy(cam.to); if (!['title', 'over'].includes(state)) V.y += cam.d * 0.10; camera.lookAt(V); camera.position.addScaledVector(cam.side, k * 0.25); camera.position.y -= k * 0.55; camera.rotateZ(Math.sin(t * 61) * k * 0.006); camera.rotateX(Math.sin(t * 47) * k * 0.007 - k * 0.006);
    camera.updateProjectionMatrix(); if (cam.sx) { camera.projectionMatrix.elements[8] -= cam.sx; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); }
  };

  const draw = (dt, t) => {
    U.uTime.value = t % 1000;
    hour += (hourTo - hour) * Math.min(1, dt * 1.1); if (Math.abs(hourTo - hour) < 0.002) hour = hourTo; const moved = L.set(hour); renderer.toneMappingExposure = L.exposure() * 1.0; if (bloom) bloom.strength = 0.16 + 0.26 * U.uNight.value;
    /* the load */
    const f = top(); const n = game.floors.length; const yTop = levelY(n - 1); let hang = {x: 0, z: 0}; const G = game.load; const active = G && (state === 'play' || state === 'paused');
    if (active) { const p = game.at(t); const e = Math.max(0, t - G.start); site.load.position.set(f.x, yTop + HOVER + 5 * Math.exp(-e * 9), f.z); site.load.position[G.axis] = p; const o = G.axis === 'x' ? 'z' : 'x'; const v = prev === null ? 0 : (p - prev) / Math.max(dt, 0.001); prev = p; loadV[G.axis] += (v - loadV[G.axis]) * Math.min(1, dt * 10); loadV[o] = 0; const lean = Math.max(-0.05, Math.min(0.05, loadV[G.axis] * 0.0024)); site.load.rotation.set(G.axis === 'z' ? lean : 0, 0, G.axis === 'x' ? -lean : 0); hang = {x: site.load.position.x - (G.axis === 'x' ? loadV.x * 0.05 : 0), z: site.load.position.z - (G.axis === 'z' ? loadV.z * 0.05 : 0)}; const s = site.load.position; site.guides(yTop + 0.06, f, s.x, s.z, G.w, G.d); U.uLoad.value.set(s.x, s.z, G.w / 2, G.d / 2); U.uLoadY.value = s.y; sound.live(Math.abs(loadV[G.axis]), game.wind.push(t)); }
    else if (fall) { const k = Math.min(1, (t - fall.t) / DROP); const y = levelY(fall.r.n - 1); site.load.position.set(fall.from.x, y + HOVER * (1 - k * k), fall.from.z); site.load.rotation.set(0, 0, 0); hang = fall.from; U.uLoadY.value = site.load.position.y; }
    else { U.uLoadY.value = 999; hang = {x: site.load.position.x, z: site.load.position.z}; if (state === 'title' || state === 'over') { hang = {x: 3, z: -2}; site.load.position.set(3, yTop + 6, -2); } }
    site.showGuides(!!active && state !== 'paused'); const slack = fall ? 0 : active ? 0 : Math.min(5, Math.max(0, (t - (nextAt - NEXT) - DROP) * 14)); const cy = yTop + 21; cam.crane = cam.crane === undefined || Math.abs(cy - cam.crane) > 12 ? cy : cam.crane + (cy - cam.crane) * Math.min(1, dt * 5); site.crane(hang.x, hang.z, cam.crane, slack, site.load.visible);
    site.raise(f.x, yTop, f.z, Math.min(1, dt * 7)); swayV.v += (-swayV.x * 520 - swayV.v * 17) * dt; swayV.x += swayV.v * dt;
    if (wave.a > 0.01) { wave.y -= dt * 46; wave.a *= Math.exp(-dt * 0.9); if (wave.y < -5) wave.a = 0; } U.uWave.value.set(wave.y, wave.a); glow.r += dt * 170; glow.a *= Math.exp(-dt * 1.5); U.uCity.value.set(glow.r, glow.a);
    crew?.step(dt, t); fx.step(dt, L.sun.color); if (state !== 'paused') city.step(dt); frameCam(dt, t);
    /* sun and shadows */
    const s = L.sun; s.target.position.set(f.x, Math.max(6, yTop - 6), f.z); s.position.copy(s.target.position).addScaledVector(U.uSunDir.value, 80); const key = `${n},${hour.toFixed(2)}`; if (key !== shadeKey || moved && Math.abs(hourTo - hour) < 0.01) { shadeKey = key; city.shade(renderer, yTop, f.w, f.d); }
    renderer.info.reset(); if (composer) composer.render(); else renderer.render(scene, camera);
  };

  const step = (stamp) => {
    const raw = (stamp - last) / 1000; last = stamp; if (state === 'paused') return; const dt = Math.min(0.05, Math.max(0, raw)); const t = clock(stamp);
    if (!force) { slow = raw > 0.022 && raw < 0.2 ? slow + raw : Math.max(0, slow - raw * 1.5); if (slow > 1.4) { slow = 0; if (quality > 0.62) quality -= 0.13; else if (composer) { composer = bloom = null; quality = 0.75; } else if (quality > 0.5) quality -= 0.12; resize(); } }
    if (state === 'fall' && t - fall.t >= DROP) settle(); if (state === 'gap' && t >= nextAt) next(t); if (state === 'ending' && t >= nextAt) end();
    draw(dt, t); steady += 1;
  };
  showTower(16); resize(); frameCam(0, 0, true); L.set(hour);
  const loop = (stamp) => { requestAnimationFrame(loop); step(stamp); if (steady === 2)  { document.body.classList.add('ready'); $('go').disabled = false; $('go').textContent = 'Start building'; window.dispatchEvent(new Event('ready')); } };
  requestAnimationFrame(loop);
  import('./crew.js').then((m) => m.loadCrew(site.hang)).then((c) => { crew = c; c.place(top().w, top().d); }).catch((e) => console.warn('crew', e.message));
  // For checks only.
  window.stackDrop = {peek: () => ({state, t: now(), game, hour, drawn: site.load.position, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, quality, crew: !!crew}), tapAt: (t) => tap((t + shift) * 1000), show: (n, h) => { showTower(n); if (h !== undefined) hour = hourTo = h; }, jump(n, list = []) { begin(); game.load = null; for (let i = 1; i <= n; i += 1) { const f = {x: 0, z: 0, w: 12, d: 12, kind: 'perfect', ...list[i]}; game.floors.push(f); site.add(f, f.kind); } game.height = n; hour = hourTo = dayAt(n); crew?.place(top().w, top().d); paint(); next(now()); frameCam(0, 0, true); site.raise(top().x, levelY(n), top().z, 1); }, cam, camera, site, U, L, set: (h) => { hour = hourTo = h; }, freeze(v) { force || (slow = 0); return v; }};
};
boot().catch((e) => { console.error(e); fail('Part of the game did not arrive. Check your connection and reload.'); });
