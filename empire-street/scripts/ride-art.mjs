// Paints the pictures for the night bus ride that plays while the city opens, from the game's own houses,
// trees, lamps and bus. Run the dev server, then: node scripts/ride-art.mjs [http://localhost:5183]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url)('playwright');
const base = process.argv[2] ?? 'http://localhost:5183', out = process.argv[3] ?? new URL('../public/ride', import.meta.url).pathname;
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', e => console.log(e.message));
await page.goto(base + '/?world=none&bot0');
const art = await page.evaluate(async () => {
  const THREE = await import('/node_modules/three/build/three.module.js').catch(() => null) ?? await import('three');
  const [{ groundwork }, { MAT, Builder }, { openBus }, { setNight }, grade] = await Promise.all(['valley/groundwork', 'gfx/builder', 'valley/transit-kit', 'gfx/night', 'gfx/color-grade'].map(m => import('/src/' + m + '.ts')));
  const T = THREE, { wallMaterial, leafMaterial, nightLens } = await import('/src/valley/flock.ts').then(async f => ({ ...f, nightLens: (await import('/src/gfx/night.ts')).nightLens }));
  const { kinds } = (await groundwork()).scenery.flock;
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  Object.values(grade).filter(f => typeof f === 'function').forEach(f => { try { f(renderer); } catch { /* not this one */ } });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const pictures = {};
  const shoot = (name, scene, { x0, x1, y0, y1, ppm, tilt = 0.2, quality = 0.82 }) => {
    const w = Math.round((x1 - x0) * ppm), h = Math.round((y1 - y0) * ppm);
    renderer.setPixelRatio(1); renderer.setSize(w * 2, h * 2, false); renderer.setClearColor(0, 0);
    const cam = new T.OrthographicCamera((x0 - x1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, (y0 - y1) / 2, 1, 200), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    cam.position.set(mx, my + Math.sin(tilt) * 80, Math.cos(tilt) * 80); cam.lookAt(mx, my, 0); renderer.render(scene, cam);
    // Drawn at twice the size and reduced, for clean edges.
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(renderer.domElement, 0, 0, w, h);
    pictures[name] = c.toDataURL('image/webp', quality);
  };
  const solid = c => new T.MeshStandardMaterial({ color: c, roughness: 1 });
  const evening = (sun = 0.9, hemi = 1.25) => {
    const s = new T.Scene(); s.add(new T.HemisphereLight(0x8d9be8, 0x4a3f5c, hemi));
    const l = new T.DirectionalLight(0x9fb2ff, sun); l.position.set(-14, 22, 26); s.add(l); return s;
  };
  setNight(1, 1);
  // ---- the street: a tile that joins onto itself ---------------------------------------------------
  const W = 48, street = evening(), put = (name, x, z, ry = 0, k = 1, tint) => {
    const g = kinds.get(name); if (!g) throw Error(name);
    for (const at of [x - W, x, x + W]) for (const [geo, mat] of [[g.near, g.leaf ? leafMaterial : wallMaterial], [g.lit, nightLens]]) if (geo) {
      const m = new T.InstancedMesh(geo, mat, 1); m.setMatrixAt(0, new T.Matrix4().compose(new T.Vector3(at, 0, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry), new T.Vector3(k, k, k)));
      if (tint) m.setColorAt(0, new T.Color(tint)); m.frustumCulled = false; street.add(m);
    }
  };
  const row = [[13, 7.4], [36, 6], [10, 5.4], [32, 6.2], null, [37, 7], [15, 6.2], [35, 5.6]]; let x = 0.3, gaps = [];
  for (const h of row) { if (!h) { gaps.push(x + 1.6); x += 3.2; continue; } put('house' + h[0], x + h[1] / 2, -6.2); x += h[1] + 0.1; }
  window.__used = x;
  put('oak1', gaps[0], -7, 0.4, 1.25); put('hedge', gaps[0], -3.2);
  for (const at of [3, 19, 35]) put('lamp', at, -0.62, Math.PI);
  for (const at of [11, 27, 43]) put('street' + (at % 4), at, -0.75, at, 0.92);
  put('bench', 23, -1.1); put('bench', 38.4, -1.1); put('bin', 24.4, -1); 
  const flat = (w, d, y, z, c) => { const m = new T.Mesh(new T.BoxGeometry(w, 0.4, d), solid(c)); m.position.set(W / 2, y - 0.2, z); street.add(m); };
  flat(W * 3, 3.2, 0, -1.3, 0xa8977f); flat(W * 3, 12, -0.13, 6.3, 0x4d4d5e); flat(W * 3, 0.16, 0.01, 0.3, 0xcdbf9f);
  for (let i = 0; i < W * 3; i += 3) { const m = new T.Mesh(new T.PlaneGeometry(1.5, 0.12), solid(0xd8d0bb)); m.rotation.x = -Math.PI / 2; m.position.set(i - W, -0.12, 4.6); street.add(m); }
  for (let i = 0; i < W * 3; i += 1.2) { const m = new T.Mesh(new T.PlaneGeometry(0.03, 2.9), solid(0x8b7c68)); m.rotation.x = -Math.PI / 2; m.position.set(i - W, 0.006, -1.3); street.add(m); }
  for (const at of [3, 19, 35]) for (const d of [-W, 0, W]) { const l = new T.PointLight(0xffc26e, 42, 13, 1.7); l.position.set(at + d, 3.1, 0.5); street.add(l); }
  shoot('street', street, { x0: 0, x1: W, y0: -1.75, y1: 14, ppm: 50, quality: 0.8 });
  // ---- the bus -------------------------------------------------------------------------------------
  const stop = evening(1.5, 1.7), bus = openBus(0xb8482f, 'EMPIRE STREET'); bus.rotation.y = Math.PI / 2; stop.add(bus);
  const lamp = new T.PointLight(0xffd08a, 26, 12, 1.6); lamp.position.set(1, 4.6, 3.4); stop.add(lamp);
  shoot('bus', stop, { x0: -2.85, x1: 2.85, y0: -0.25, y1: 3.05, ppm: 110, tilt: 0.1, quality: 0.9 });
  // ---- a hedge close by, going past in front --------------------------------------------------------
  const HL = 36, verge = evening(0.35, 0.55), rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(31);
  for (let i = 0; i < 16; i++) { const at = (i + 0.5) * HL / 16, k = 1.05 + rnd() * 0.3, bush = rnd() < 0.3, g = kinds.get(bush ? 'bush' : 'hedge'); for (const d of [-HL, 0, HL]) { const m = new T.InstancedMesh(g.near, wallMaterial, 1); m.setMatrixAt(0, new T.Matrix4().makeScale(k * 1.1, k, k).setPosition(at + d, bush ? 0.1 : 0, 0)); m.setColorAt(0, new T.Color(0x7f86b8)); m.frustumCulled = false; verge.add(m); } }
  shoot('hedge', verge, { x0: 0, x1: HL, y0: 0, y1: 1.7, ppm: 50, tilt: 0.1, quality: 0.8 });
  // ---- hills with the wood on them and a few lights ------------------------------------------------
  const HW = 60, hills = evening(0.5, 0.9), rand = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
  const wave = (x, a, p) => a * (Math.sin(x / HW * Math.PI * 2 + p) + 0.55 * Math.sin(x / HW * Math.PI * 4 + p * 2.3) + 0.25 * Math.sin(x / HW * Math.PI * 10 + p));
  const ridge = (y, a, p, z, c) => { const s = new T.Shape(); s.moveTo(-HW, -20); for (let i = -HW; i <= HW * 2; i += 0.5) s.lineTo(i, y + wave(i, a, p)); s.lineTo(HW * 2, -20); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: c })); m.position.z = z; hills.add(m); };
  const peak = (x, h, w) => { for (const d of [-HW, 0, HW]) for (const [k, c, z] of [[1, 0x333f7c, -30], [0.3, 0x8c98cf, -29.9]]) { const s = new T.Shape(), top = 2 + h; const at = [[-1, 0], [-0.62, 0.42], [-0.4, 0.56], [-0.15, 0.86], [0, 1], [0.2, 0.8], [0.34, 0.7], [0.66, 0.3], [1, 0]]; if (k === 1) at.forEach(([u, v], i) => s[i ? 'lineTo' : 'moveTo'](u * w, 2 + v * h)); else [[-0.2, 0.8], [0, 1], [0.24, 0.77], [0.13, 0.8], [0.05, 0.72], [-0.05, 0.81], [-0.12, 0.72]].forEach(([u, v], i) => s[i ? 'lineTo' : 'moveTo'](u * w, 2 + v * h)); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: c })); m.position.set(x + d, 0, z); hills.add(m); } };
  peak(12, 9, 13); peak(24, 6.5, 10); peak(45, 7.8, 12);
  ridge(4.2, 1, 1.2, -20, 0x2b3569); ridge(2.6, 0.9, 3.4, -10, 0x222b58);
  const wood = (y, a, p, z, n, k, c) => { for (let i = 0; i < n; i++) { const x = rand() * HW, name = rand() < 0.6 ? 'spruce' + Math.floor(rand() * 3) : 'oak' + Math.floor(rand() * 4), s = k * (0.7 + rand() * 0.6); for (const d of [-HW, 0, HW]) { const m = new T.Mesh(kinds.get(name).far, new T.MeshBasicMaterial({ color: c })); m.scale.setScalar(s); m.position.set(x + d, y + wave(x, a, p) - 0.25, z + 0.5); hills.add(m); } } };
  wood(4.2, 1, 1.2, -20, 70, 0.34, 0x27305f); wood(2.6, 0.9, 3.4, -10, 80, 0.5, 0x1d254e);
  for (let i = 0; i < 26; i++) { const x = rand() * HW, on = rand() < 0.5, m = new T.Mesh(new T.PlaneGeometry(0.16, 0.2), new T.MeshBasicMaterial({ color: 0xffcf7a })); m.position.set(x, on ? 3.2 + wave(x, 1, 1.2) : 1.5 + wave(x, 0.9, 3.4), -5); hills.add(m); }
  shoot('hills', hills, { x0: 0, x1: HW, y0: 0, y1: 12, ppm: 26, tilt: 0, quality: 0.82 });
  return { pictures, used: x };
});
mkdirSync(out, { recursive: true });
for (const [name, url] of Object.entries(art.pictures)) { const b = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(`${out}/${name}.webp`, b); console.log(name, (b.length / 1024 | 0) + ' kB'); }
console.log('row ends at', art.used.toFixed(1), 'm');
await browser.close();
