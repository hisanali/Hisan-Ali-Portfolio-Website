// Renders the concept stills into ../art. Usage: node src/render.cjs [name-filter] [scale]
// Needs: three, esbuild, sharp and playwright resolvable from NODE_PATH (see README).
const path = require('path'), fs = require('fs');
const {chromium} = require('playwright'); const esbuild = require('esbuild'); const sharp = require('sharp');
const root = path.resolve(__dirname, '..'), art = path.join(root, 'art'), tmp = process.env.SF_TMP || require('os').tmpdir();
const filter = process.argv[2] || '', SS = Number(process.argv[3] || 2);
const HERO = {from: [1972.5, 132.5, 3424.3], to: [2900, 10, 2560], fov: 46, gates: true, jet: [1990, 128, 3408, 2.32, 0.1, -0.42, 1]};
const SHOTS = [
  ...['day', 'sunset', 'blue', 'night'].map((preset) => ({name: `light-${preset}`, w: 1600, h: 900, preset, ...HERO})),
  {name: 'map-base', w: 2400, h: 1600, preset: 'map', ortho: {x0: 0, x1: 6000, y0: 0, y1: 4000}, shadow: 3600, focus: [3000, 0, 2000]},
  {name: 'story-1', w: 1600, h: 900, preset: 'blue', from: [2236, 5, 4420], to: [2215, 70, 2800], fov: 34, jet: [2228, 11, 4372, Math.PI, 0.03, 0.2, 1]},
  {name: 'story-2', w: 1600, h: 900, preset: 'blue', from: [2206, 34, 3352], to: [2200, 44, 2800], fov: 52, jet: [2200, 27, 3320, Math.PI, 0.03, -0.1, 1]},
  {name: 'story-3', w: 1600, h: 900, preset: 'blue', from: [2168, 9, 2872], to: [2198, 42, 2790], fov: 70, jet: [2183, 25, 2846, Math.PI, 0.02, 0.15, 1]},
  {name: 'story-4', w: 1600, h: 900, preset: 'blue', from: [2616, 108, 2412], to: [2900, 60, 2160], fov: 55, jet: [2640, 97, 2388, 2.25, 0.3, -0.25, 1]},
  {name: 'story-5', w: 1600, h: 900, preset: 'blue', from: [3351, 190.5, 2045.5], to: [3520, 196, 2052], fov: 62, roll: -0.5, jet: [3368, 190, 2043, 1.6, 0.02, -1.35, 1]},
  {name: 'story-6', w: 1600, h: 900, preset: 'blue', from: [3546, 226, 2110], to: [3760, 280, 2125], fov: 50, gates: true, jet: [3572, 224, 2118, 1.35, 0.1, -0.35, 1]},
];
const STUDIO = [
  {name: 'jet-top', ortho: 5.6, from: [0, 30, 0.2], to: [0, 0, 0.2], up: [1, 0, 0]},
  {name: 'jet-bottom', ortho: 5.6, from: [0, -30, 0.2], to: [0, 0, 0.2], up: [1, 0, 0]},
  {name: 'jet-side', ortho: 5.6, from: [30, 0.3, 0.2], to: [0, 0.3, 0.2]},
  {name: 'jet-front', ortho: 5.6, from: [0, 0.3, 30], to: [0, 0.3, 0]},
  {name: 'jet-rear', ortho: 5.6, from: [0, 0.3, -30], to: [0, 0.3, 0]},
  {name: 'jet-three-quarter', fov: 26, from: [11.5, 6.2, 15], to: [0, 0, 0.2]},
].map((s) => ({w: 1200, h: 800, ...s}));
(async () => {
  const out = path.join(tmp, 'sf-scene.js');
  await esbuild.build({entryPoints: [path.join(root, 'src/scene.js')], bundle: true, format: 'iife', outfile: out, nodePaths: (process.env.NODE_PATH || '').split(':'), logLevel: 'error'});
  const html = path.join(tmp, 'sf-scene.html'); fs.writeFileSync(html, '<canvas></canvas><script src="sf-scene.js"></script>');
  const browser = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const page = await browser.newPage(); page.on('console', (m) => { if (m.type() === 'error') console.log('page:', m.text()); }); page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto('file://' + html); await page.waitForFunction('window.ready', null, {timeout: 120000});
  const save = async (name, url, w, h) => { const b = Buffer.from(url.split(',')[1], 'base64'); await sharp(b).resize(w, h).jpeg({quality: 86, mozjpeg: true}).toFile(path.join(art, name + '.jpg')); console.log('wrote', name); };
  for (const s of SHOTS) if (s.name.includes(filter)) await save(s.name, await page.evaluate((o) => window.shoot(o), {...s, w: s.w * SS, h: s.h * SS}), s.w, s.h);
  for (const s of STUDIO) if (s.name.includes(filter)) await save(s.name, await page.evaluate((o) => window.studio(o), {...s, w: s.w * SS, h: s.h * SS}), s.w, s.h);
  await browser.close();
})();
