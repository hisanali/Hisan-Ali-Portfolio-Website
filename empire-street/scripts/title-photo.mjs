// Takes the start screen's photographs again: the road trip of title-camp.ts, put up at the mountain lookout.
// Needs `npm run dev`. Writes camp.png, camp-mid.png (tablets, small phones) and camp-tall.png into the folder given
// (default: the current one), and two close-ups, camp-look-*.png, to check hands and faces by eye.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] ?? '.', url = process.env.URL ?? 'http://localhost:5183/';
const SHOTS = [
  { name: 'camp', w: 1920, h: 900, eye: [-1, 1.8, 7], aim: [-1.75, 1.5, 0], fov: 39 },
  { name: 'camp-mid', w: 1600, h: 1000, eye: [-1, 1.8, 7], aim: [-2.3, 1.45, 0], fov: 49 },
  { name: 'camp-tall', w: 900, h: 1500, eye: [0, 1.9, 7], aim: [0.05, 2.5, 0], fov: 66 },
  { name: 'camp-look-left', w: 1000, h: 640, eye: [-0.9, 1.3, 6], aim: [-1.0, 0.75, 0], fov: 16 },
  { name: 'camp-look-right', w: 1000, h: 640, eye: [1.2, 1.3, 6], aim: [1.35, 0.75, 0], fov: 14 },
  { name: 'camp-look-above', w: 1000, h: 640, eye: [2.9, 2.3, 2.2], aim: [1.45, 0.7, 0], fov: 26 }, { name: 'camp-look-van', w: 1600, h: 800, eye: [-0.2, 1.7, 5], aim: [0.3, 1.35, -2], fov: 34 }];
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 480, height: 225 } })).newPage();
await page.goto(url + '?world=valley&fresh&quiet&weather=sunny&view=behind&sunset'); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 90000 });
await page.addStyleTag({ content: '#ui,.hud,.vl{visibility:hidden!important}' });
const held = await page.evaluate(async () => {
  const v = __valley, { stage } = v, cam = stage.camera, fire = [-43.5, -262], turn = Math.PI, paint = stage.render; stage.render = () => {}; v.shops.held.clock = 0.86;
  // The player waits behind the photographer.
  v.jumpTo(fire[0], fire[1] - 14);
  const { camp } = await import('/scripts/title-camp.ts'), set = camp({ fire, turn, ground: (x, z) => v.terrain.ground(x, z), scene: stage.scene }), plain = Object.getPrototypeOf(cam).updateMatrixWorld; let shot = { eye: [0, 2, 7], aim: [0, 1, 0], fov: 40 };
  cam.updateMatrixWorld = function (force) { this.fov = shot.fov; this.near = 0.3; this.far = 1600; this.updateProjectionMatrix(); this.position.copy(set.eye(...shot.eye)); this.up.set(0, 1, 0); this.lookAt(set.eye(...shot.aim)); plain.call(this, force); };
  const crew = [0, 5, 1].map((look, i) => v.friends.add('camper' + i, '', '#fff', look).actor), sit = () => crew.forEach((a, i) => { Object.assign(a, set.sitters[i]); a.sitting = true; }); crew[0].look = v.player.look; for (const a of crew) if (a.look && a.look.bag) a.look = { ...a.look, bag: 0 };
  for (let i = 0; i < 50; i++) { sit(); v.advance(1 / 30); if (i % 10 === 0) await new Promise(r => setTimeout(r, 60)); }
  // Bags are off the shoulders while sitting, and no leaf drifts across a face.
  v.chars.meshes.get('kitBag').material = Object.assign(v.chars.meshes.get('kitBag').material.clone(), { visible: false }); v.chars.meshes.get('kitBag').castShadow = false; stage.scene.traverse(o => { if (o.name === 'leaves on the wind') o.visible = false; });
  window.photograph = async s => { shot = s; for (let i = 0; i < 3; i++) { sit(); stage.scene.traverse(o => { if (o.name === 'leaves on the wind') o.count = 0; }); paint.call(stage, 16, 0.016); await new Promise(r => setTimeout(r, 40)); } };
  await photograph(shot); return Math.max(...set.equip(v.chars.meshes.get('grasp')));
});
if (held > 0.08) throw new Error(`a hand is ${held.toFixed(2)} m from what it should hold`);
for (const s of SHOTS) { await page.setViewportSize({ width: s.w, height: s.h }); await page.waitForTimeout(400); await page.evaluate(s => photograph(s), s); await page.screenshot({ path: `${out}/${s.name}.png`, timeout: 60000 }); }
await browser.close();
