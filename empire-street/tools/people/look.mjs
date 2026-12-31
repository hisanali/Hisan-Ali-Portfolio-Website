// Pictures of a mesh from several sides, in clay or in its colours: node tools/people/look.mjs <mesh.json> <picture.png> [views]
import { readFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const need = createRequire(execSync('npm root -g').toString().trim() + '/'), { chromium } = need('playwright');
/** `parts`: [{ pos, nor, tri, col?, tint?, rough? }]; `views`: [[turn, tilt, x, y, z, size], ...] in the mesh's own units. */
export async function picture(parts, views, file, { size = 420, across = views.length, light = 1, port = 5490 } = {}) {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const page = await browser.newPage({ viewport: { width: size * across, height: size * Math.ceil(views.length / across) } }), b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
    page.on('pageerror', e => console.log('page', e.message)); await page.goto(`http://localhost:${port}/ride/none.html`).catch(() => {}); await page.setContent('<style>body{margin:0}canvas{display:block}</style>');
    await page.evaluate(async ({ parts, views, size, across, light, base }) => {
      const THREE = await import(base + '/node_modules/three/build/three.module.js'), raw = (s, T) => { const b = Uint8Array.from(atob(s), c => c.charCodeAt(0)); return new T(b.buffer); };
      const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }), rows = Math.ceil(views.length / across); r.setSize(size * across, size * rows); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; document.body.append(r.domElement);
      const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8d969c); scene.add(new THREE.HemisphereLight(0xdfeaff, 0x8a7a6a, 1.5 * light));
      for (const p of parts) {
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(raw(p.pos, Float32Array), 3)); g.setAttribute('normal', new THREE.BufferAttribute(raw(p.nor, Float32Array), 3)); g.setIndex(new THREE.BufferAttribute(raw(p.tri, Uint32Array), 1)); if (p.col) g.setAttribute('color', new THREE.BufferAttribute(raw(p.col, Float32Array), 3));
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: p.tint ?? 0xc9b8a8, vertexColors: !!p.col, roughness: p.rough ?? 0.62, side: p.both ? THREE.DoubleSide : THREE.FrontSide, wireframe: !!p.wire })); m.castShadow = m.receiveShadow = true; scene.add(m);
      }
      r.setScissorTest(true);
      views.forEach(([turn, tilt, x, y, z, s], i) => {
        const at = new THREE.Vector3(x, y, z), dir = new THREE.Vector3(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt)), far = s * 4.6, cam = new THREE.PerspectiveCamera(12.4, 1, s * 0.2, s * 12); cam.position.copy(at).addScaledVector(dir, far); cam.lookAt(at);
        const sun = new THREE.DirectionalLight(0xfff0dd, 3 * light), side = new THREE.Vector3(Math.cos(turn), 0, -Math.sin(turn)); sun.position.copy(at).addScaledVector(dir, s * 2).addScaledVector(side, -s * 1.7).add(new THREE.Vector3(0, s * 2.2, 0)); sun.target.position.copy(at); sun.castShadow = true; const c = sun.shadow.camera; c.left = c.bottom = -s; c.right = c.top = s; c.near = s * 0.1; c.far = s * 8; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = s * 0.004; sun.shadow.radius = 4;
        const rim = new THREE.DirectionalLight(0xbfd4ff, 1.1 * light); rim.position.copy(at).addScaledVector(dir, -s * 2).addScaledVector(side, s * 2).add(new THREE.Vector3(0, s, 0)); rim.target.position.copy(at); scene.add(sun, sun.target, rim, rim.target);
        const col = i % across, row = Math.floor(i / across); r.setViewport(col * size, (rows - 1 - row) * size, size, size); r.setScissor(col * size, (rows - 1 - row) * size, size, size); r.render(scene, cam); scene.remove(sun, sun.target, rim, rim.target); sun.dispose(); });
    }, { parts: parts.map(p => ({ ...p, pos: b64(p.pos), nor: b64(p.nor), tri: b64(p.tri), col: p.col && b64(p.col) })), views, size, across, light, base: `http://localhost:${port}` });
    await page.screenshot({ path: file });
  } finally { await browser.close(); }
}
