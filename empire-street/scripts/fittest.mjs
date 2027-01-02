// Clothes fit the people in them. Every outfit is put through every pose and drawn from all round in flat colours,
// one for each piece worn. Wherever a little of something worn beneath stands out through what is worn over it, that
// is a fault. Needs the game as it is worked on (npm run dev). `first` or `second`: half of the outfits each;
// `mid` or `far`: the simpler shapes for people further off. FIT_SHOTS=<folder> saves close pictures of the worst.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright-core')); }
const BASE = process.env.BASE_URL ?? process.env.ES_URL ?? 'http://localhost:5183/', words = process.argv.slice(2), shots = process.env.FIT_SHOTS ?? '';
const half = words.includes('first') ? 0 : words.includes('second') ? 1 : -1, level = words.includes('mid') ? 1 : words.includes('far') ? 2 : 0, only = (process.env.FIT_ONLY ?? '').split(',').filter(Boolean), poseOnly = (process.env.FIT_POSES ?? '').split(',').filter(Boolean);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
let failed = 0; const check = (ok, text) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); };
await page.goto(BASE + '?world=valley&fresh&quiet&day&weather=sunny', { timeout: 120_000 });
await page.waitForFunction(() => window.__valley?.frames?.count > 1, undefined, { timeout: 100_000 });
const found = await page.evaluate(async ({ half, level, only, poseOnly, shots }) => {
  const v = window.__valley, R = v.stage.renderer; v.stop(); window.requestAnimationFrame = () => 0;
  const T = await import('/node_modules/.vite/deps/three.js'), C = await import('/src/gfx/characters.ts'), K = await import('/src/gfx/people/pack.ts'), P = await import('/src/gfx/people/paint.ts'); await K.fetchPeople();
  const W = 260, H = 520, scene = new T.Scene(), crowd = new C.CharacterRenderer(scene); crowd.prepare();
  const light = new T.DirectionalLight(0xffffff, 2.6); light.position.set(3, 6, 5); scene.add(new T.HemisphereLight(0xffffff, 0x887766, 2.2), light);
  // ---- who wears what ----
  const base = { ...C.PLAYER_LOOK }, mk = o => ({ ...base, woodland: false, kit: false, costume: undefined, hat: 'none', bag: 0, ...o }), looks = {
    kit: { ...base, kit: true }, plain: mk({ skirt: 0, sleeves: false }), skirt: mk({ skirt: 0xd64f6f, shirt: 0xf7b84b, portrait: 5 }), skirtSleeves: mk({ skirt: 0x41506b, sleeves: true, shirt: 0xffffff, attire: 'knit', portrait: 6 }), shorts: mk({ shorts: true }), apron: mk({ apron: 0x2f6b57, shirt: 0xffffff }),
    cook: mk({ attire: 'cook', hat: 'chef', hatColor: 0xffffff, shirt: 0xffffff, apron: 0xffffff }), utility: mk({ attire: 'utility', shirt: 0xff8c42 }), cashier: mk({ attire: 'cashier', apron: 0x2f6b57, shirt: 0xffffff, hat: 'cap' }), tie: mk({ hat: 'tie', hatColor: 0x8c2f39, shirt: 0xffffff }), player: { ...base }, eveningSkirt: mk({ costume: 'midnight', skirt: 0x222233, portrait: 7 }) };
  ['courier', 'varsity', 'bistro', 'midnight', 'rambler'].forEach((c, i) => { looks[c] = mk({ costume: c, portrait: i }); });
  const chance = Math.random; for (let i = 0; i < 12; i++) { let s = (i + 1) * 7919 + 13; Math.random = () => (s = s * 16807 % 2147483647) / 2147483647; looks['passer-by ' + (i + 1)] = C.randomLook(); } Math.random = chance;
  // ---- what they do ----
  const still = { phase: 0, stride: 0 }, seat = { ...still, sitting: true, seat: .45 }, poses = { stands: still, carries: { phase: .8, stride: .6, carrying: true }, tray: { ...still, mealTray: true }, basket: { phase: 0, stride: .5, groceryBasket: true }, waves: { ...still, wave: 1 }, umbrella: { phase: 1, stride: .6, umbrella: true }, wipes: { ...still, wiping: true }, strums: { ...still, gesture: 'strum' }, claps: { ...still, gesture: 'clap' }, inspects: { ...still, gesture: 'inspect' }, hops: { ...still, hop: 1 },
    sits: seat, settled: { ...seat, settled: true }, reclines: { ...still, sitting: true, recline: true, seat: .4 }, onGround: { ...still, sitting: true, groundSit: true }, drives: { ...still, carSeat: 'driver', carSlot: 0 }, rides: { ...still, riding: true }, cycles: { ...still, pedal: .6, wheel: 1, steer: 0 }, cyclesOn: { ...still, pedal: 2.7, wheel: 1, steer: .2 }, dog: { phase: 1, stride: .7, dog: true } };
  for (const p of [0, 1.05, 2.1, 3.15, 4.2, 5.25]) { poses['walks ' + p] = { phase: p, stride: 1 }; poses['runs ' + p] = { phase: p, stride: 1, run: 1 }; }
  const LAYERS = [[/^(head|arm|leg)/, 0], [/^blouse/, 1], [/^(sneaker|boot|swim)/, 1.5], [/^(trousers|shorts)/, 2], [/^(skirt|longSkirt)/, 2.2], [/^(tee|shirt|knit|hoodie|chef)/, 3], [/^(vest|overshirt|varsity|parka|overcoat)/, 4], [/^(apron|bib|waistApron)/, 5], [/^(scarf|tie)/, 6], [/^backpack/, 7], [/^(cap|beanie|chefHat|sunhat|beret|swimcap)/, 8]], over = n => LAYERS.find(([r]) => r.test(n))?.[1] ?? -1;
  // ---- flat colours ----
  const ids = ['', 'thing'], flat = new Map(), thing = new T.MeshBasicMaterial({ color: new T.Color(1, 0, 0), toneMapped: false }), rt = new T.WebGLRenderTarget(W, H, { type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), buf = new Float32Array(W * H * 4);
  const flatOf = o => { let f = flat.get(o); if (f) return f; const was = o.material; if (!o.name.startsWith('people-')) f = { was, m: thing }; else { const m = was.clone(), name = o.name.slice(7).replace(/-\d$/, ''); let id = ids.indexOf(name); if (id < 0) id = ids.push(name) - 1; m.defines = was.defines; m.onBeforeCompile = (s, r) => { was.onBeforeCompile(s, r); s.uniforms.uId = { value: id }; s.fragmentShader = 'uniform float uId; varying vec3 vViewPosition, vRest; flat in vec3 vCover; void main() { ' + P.hidden(Object.keys(was.defines)[0].toLowerCase()) + ' gl_FragColor = vec4(uId, vViewPosition.z, vRest.y, 1.); }'; }; m.customProgramCacheKey = () => was.customProgramCacheKey() + 'flat'; f = { was, m }; } flat.set(o, f); return f; };
  const meshes = on => scene.traverse(o => { if (o.isMesh) o.material = on ? flatOf(o).m : flatOf(o).was; });
  const cam = new T.PerspectiveCamera(20, W / H, .5, 30), views = []; for (let i = 0; i < 6; i++) views.push([i * Math.PI / 3 + .2, 1.25]); views.push([.5, 4.4], [3.4, 4.4]);
  const eye = far => { if (!far) return undefined; const c = new T.PerspectiveCamera(50, 1, .1, 200); c.position.set(0, 1.5, far); c.updateMatrixWorld(); return c; }, seen = eye([0, 15, 40][level]);
  const look = (k, wide = 1) => { const [a, y] = views[k], d = 6.2, r = Math.sqrt(d * d - (y - .95) ** 2); cam.position.set(Math.sin(a) * r, y, Math.cos(a) * r); cam.lookAt(0, .95, 0); cam.fov = 20 / wide; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
  const act = (l, p) => { for (let i = 0; i < 16; i++) { crowd.begin(seen, 1 / 30); crowd.draw(0, 0, 0, 0, l, { carrying: false, sitting: false, hop: 0, ...p, phase: p.phase + (p.stride ? (i - 15) * .2 : 0) }); crowd.end(); } };
  const label = new Int32Array(W * H), queue = new Int32Array(W * H), out = []; let pictures = 0, pieces = new Set();
  const names = Object.keys(looks).filter((n, i) => (half < 0 || i % 2 === half) && (!only.length || only.includes(n))), started = performance.now();
  for (const name of names) for (const [pose, p] of Object.entries(poses)) {
    if (poseOnly.length && !poseOnly.some(q => pose.startsWith(q))) continue; act(looks[name], p); meshes(true);
    for (let k = 0; k < views.length; k++) {
      look(k); R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.render(scene, cam); R.readRenderTargetPixels(rt, 0, 0, W, H, buf); pictures++; label.fill(0);
      for (let s = 0; s < W * H; s++) {
        const id = buf[s * 4]; if (id < 2 || label[s]) continue; let head = 0, tail = 0, border = 0, high = 0; const beside = new Map(); queue[tail++] = s; label[s] = 1; let x0 = W, x1 = 0, y0 = H, y1 = 0; pieces.add(id);
        while (head < tail) { const q = queue[head++], x = q % W, y = q / W | 0, z = buf[q * 4 + 1]; high += buf[q * 4 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          for (let d = 0; d < 4; d++) { const nx = x + (d === 0 ? 1 : d === 1 ? -1 : 0), ny = y + (d === 2 ? 1 : d === 3 ? -1 : 0); if (nx < 0 || ny < 0 || nx >= W || ny >= H) { border++; continue; } const n = ny * W + nx, other = buf[n * 4]; if (other === id) { if (!label[n]) { label[n] = 1; queue[tail++] = n; } continue; } border++; if (other < 2) continue; const e = beside.get(other) ?? [0, 0]; e[0]++; if (Math.abs(buf[n * 4 + 1] - z) < .009) e[1]++; beside.set(other, e); } }
        if (tail < 2 || tail > 2600) continue; const mine = over(ids[id]); if (mine < 0) continue;
        // Out through the cloth: nearly all round it lies the same piece worn over it, at the same depth.
        // A sleeve where it comes out of the arm hole of a vest is meant to be seen.
        const sleeve = ids[id] === 'tee' && high / tail > 1.14;
        for (const [o, [, touch]] of beside) if (over(ids[o]) > mine && touch > border * .62 && !(sleeve && ids[o] === 'vest')) out.push({ name, pose, view: k, inner: ids[id], outer: ids[o], size: tail, box: [x0, y0, x1, y1] });
      }
    }
    meshes(false); R.setRenderTarget(null);
  }
  const took = performance.now() - started; out.sort((a, b) => b.size - a.size);
  // ---- close pictures of the worst, one for each pair of pieces ----
  let picture = ''; if (shots && out.length) {
    const done = new Set(), list = out.filter(o => { const k = o.inner + o.outer + o.name; if (done.has(k)) return false; done.add(k); return true; }).slice(0, 15), cv = document.createElement('canvas'), Q = 300; cv.width = Q * 5; cv.height = Q * Math.ceil(list.length / 5); const cx = cv.getContext('2d'); scene.background = new T.Color(0x7d9aa8); R.setPixelRatio(1); R.setSize(Q, Q, false);
    list.forEach((o, i) => { act(looks[o.name], poses[o.pose]); look(o.view); const span = Math.max(46, (o.box[2] - o.box[0]) * 1.8, (o.box[3] - o.box[1]) * 1.8), x = (o.box[0] + o.box[2]) / 2 - span / 2, y = H - (o.box[1] + o.box[3]) / 2 - span / 2; cam.setViewOffset(W, H, x, y, span, span); R.setRenderTarget(null); R.render(scene, cam); cam.clearViewOffset(); cx.drawImage(R.domElement, i % 5 * Q, (i / 5 | 0) * Q); cx.fillStyle = '#000'; cx.font = '12px sans-serif'; cx.fillText(`${o.name}, ${o.pose}: ${o.inner} through ${o.outer}, ${o.size}`, i % 5 * Q + 4, (i / 5 | 0) * Q + 14); });
    picture = cv.toDataURL('image/jpeg', .9);
  }
  return { out, picture, pictures, took, names, poses: Object.keys(poses).length, pieces: [...pieces].map(i => ids[i]) };
}, { half, level, only, poseOnly, shots });
await browser.close();
if (shots && found.picture) writeFileSync(`${shots}/fit${words.join('-') ? '-' + words.join('-') : ''}.jpg`, Buffer.from(found.picture.split(',')[1], 'base64'));
console.log(`     ${found.names.length} outfits, ${found.poses} poses, ${found.pictures} pictures in ${(found.took / 1000).toFixed(0)} s; pieces seen: ${found.pieces.sort().join(' ')}`);
const pairs = new Map(); for (const o of found.out) { const k = `${o.inner} through ${o.outer}`, e = pairs.get(k) ?? { n: 0, size: 0, worst: o, who: new Set(), poses: new Set() }; e.n++; e.size += o.size; e.who.add(o.name); e.poses.add(o.pose); if (o.size > e.worst.size) e.worst = o; pairs.set(k, e); }
// One point of the picture is about four millimetres across; single points are left out as the grain of the drawing.
// The simpler shapes are only used from 7 and from 17 metres: what counts is how large a patch is from there.
const limit = [7, 8, 60][level];
for (const [k, e] of [...pairs].sort((a, b) => b[1].size - a[1].size)) check(e.worst.size < limit, `${k}: seen ${e.n} times, worst ${e.worst.size} points on ${e.worst.name} (${e.worst.pose}, side ${e.worst.view}); outfits ${[...e.who].slice(0, 6).join(', ')}; poses ${[...e.poses].slice(0, 7).join(', ')}`);
check(!pairs.size || [...pairs.values()].every(e => e.worst.size < limit), 'nothing worn beneath stands out through what is worn over it');
check(errors.length === 0, `no page errors (${errors.slice(0, 3).join(' | ')})`);
console.log(failed ? `${failed} checks failed` : 'all good'); process.exit(failed ? 1 : 0);
