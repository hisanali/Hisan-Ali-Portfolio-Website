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
const page = await (await browser.newContext({ viewport: { width: 480, height: 225 } })).newPage(); page.on('pageerror', e => console.log('PAGE', e.message.slice(0, 200)));
await page.goto(url + '?world=valley&fresh&quiet&weather=sunny&view=behind&sunset'); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 90000 });
await page.addStyleTag({ content: '#ui,.hud,.vl{visibility:hidden!important}' });
await page.evaluate(async () => {
  const v = __valley, { stage } = v, cam = stage.camera, fire = [-43.5, -262], turn = Math.PI, paint = stage.render; stage.render = () => {}; v.shops.held.clock = 0.86;
  // The player waits behind the photographer.
  v.jumpTo(fire[0], fire[1] - 14);
  const { camp } = await import('/scripts/title-camp.ts'), set = camp({ fire, turn, ground: (x, z) => v.terrain.ground(x, z), scene: stage.scene }), plain = Object.getPrototypeOf(cam).updateMatrixWorld; let shot = { eye: [0, 2, 7], aim: [0, 1, 0], fov: 40 };
  cam.updateMatrixWorld = function (force) { this.fov = shot.fov; this.near = 0.3; this.far = 1600; this.updateProjectionMatrix(); this.position.copy(set.eye(...shot.eye)); this.up.set(0, 1, 0); this.lookAt(set.eye(...shot.aim)); plain.call(this, force); };
  // Three of the people a player can be, each busy with something of their own.
  const { cast } = await import('/src/online/avatar.ts'), { mindOf } = await import('/src/gfx/mood.ts');
  // Heads up for the picture, and the cocoa between two sips.
  const { DEEDS } = await import('/src/gfx/people/deeds.ts'), sip = DEEDS.mug.hand; let calm = 0, low = 9; const probe = { at: [0, 0, 0], along: [0, 0, 0], thumb: [0, 0, 0], elbow: [0, 0, 0], tip: [0, 0, 0], face: [0, 0, 0], near: 0, aimed: false, fist: 0 };
  for (let t = 0; t < 20; t += .25) { sip(probe, false, t, 0); if (probe.near < low) { low = probe.near; calm = t; } }
  // A free hand lies on the knee.
  const toast = DEEDS.toast.hand, knee = h => { Object.assign(h, { at: [.115, .088, .30], along: [-.08, -.10, .99], thumb: [-.95, .10, 0], elbow: [.7, -.8, -.4], tip: [0, 0, 0], near: 0, aimed: false, fist: .1 }); };
  Object.assign(DEEDS.mug, { both: true, nod: () => -.04, gaze: 0, hand: (h, o) => { if (o) return knee(h); sip(h, o, calm, 0); h.at[0] = .11; h.at[1] = .27; h.at[2] = .33; } }); Object.assign(DEEDS.strum, { nod: () => -.06, gaze: 0 }); Object.assign(DEEDS.toast, { both: true, hand: (h, o, t, k) => o ? knee(h) : toast(h, o, t, k), nod: () => -.06, gaze: 0 });
  const looks = [2, 5, 1].map(i => ({ ...cast[i].look, bag: 0 })), end = v.chars.end.bind(v.chars);
  const sit = () => set.sitters.forEach((s, i) => v.chars.draw(s.x, s.y, s.z, s.rot, looks[i], { phase: 0, stride: 0, carrying: false, sitting: true, hop: 0, seat: s.seat, deed: s.deed }));
  v.chars.end = () => { sit(); end(); };
  for (let i = 0; i < 50; i++) { v.advance(1 / 30); v.draw(1 / 30, 33); if (i === 30) looks.forEach((l, k) => { const m = mindOf(l); for (const [n, q] of Object.entries({ lid: 0, up: .15, down: 0, ...set.sitters[k].face })) Object.defineProperty(m, n, { get: () => q, set() {} }); }); if (i % 10 === 0) await new Promise(r => setTimeout(r, 60)); }
  // No leaf drifts across a face.
  stage.scene.traverse(o => { if (o.name === 'leaves on the wind') o.visible = false; });
  window.photograph = async s => { shot = s; for (let i = 0; i < 3; i++) { v.draw(0.016, 16); stage.scene.traverse(o => { if (o.name === 'leaves on the wind') o.count = 0; }); paint.call(stage, 16, 0.016); await new Promise(r => setTimeout(r, 40)); } };
  await photograph(shot); 
});
for (const s of SHOTS.filter(s => !process.env.ONLY || process.env.ONLY.split(',').includes(s.name))) { await page.setViewportSize({ width: s.w, height: s.h }); await page.waitForTimeout(400); await page.evaluate(s => photograph(s), s); await page.screenshot({ path: `${out}/${s.name}.png`, timeout: 60000 }); }
await browser.close();
