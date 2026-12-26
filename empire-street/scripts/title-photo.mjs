// Takes the start screen's photographs again: the campsite of title-camp.ts, put up in Lantern Glade.
// Needs `npm run dev`. Writes camp.png, camp-mid.png (tablets, small phones) and camp-tall.png into the folder given (default: the current one).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const only = process.env.ONLY, out = process.argv[2] ?? '.', url = process.env.URL ?? 'http://localhost:5183/';
const SHOTS = [{ name: 'camp', w: 1920, h: 900, eye: [-0.7, 1.35, 5.7], aim: [-1.8, 1.7, 0], fov: 44 }, { name: 'camp-mid', w: 1600, h: 1000, eye: [-0.95, 1.4, 6], aim: [-1.85, 1.55, 0], fov: 53 }, { name: 'camp-tall', w: 900, h: 1500, eye: [-0.3, 1.5, 5.9], aim: [0.02, 1.0, 0], fov: 72 }];
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all(SHOTS.filter(s => !only || s.name === only).map(async s => {
  const page = await (await browser.newContext({ viewport: { width: s.w, height: s.h } })).newPage();
  await page.goto(url + '?world=valley&fresh&quiet&weather=sunny&view=behind&night'); await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 90000 });
  await page.addStyleTag({ content: '#ui,.hud,.vl{visibility:hidden!important}' });
  await page.evaluate(async s => {
    const v = __valley, { stage } = v, cam = stage.camera, me = v.player, fire = [-56.1, -164.3], turn = -0.7, paint = stage.render; stage.render = () => {}; v.jumpTo(...fire);
    const { camp } = await import('/scripts/title-camp.ts'), set = camp({ fire, turn, ground: (x, z) => v.terrain.ground(x, z), scene: stage.scene }), eye = set.eye(...s.eye), aim = set.eye(...s.aim), plain = Object.getPrototypeOf(cam).updateMatrixWorld;
    cam.updateMatrixWorld = function (force) { this.fov = s.fov; this.near = 0.3; this.far = 1400; this.updateProjectionMatrix(); this.position.copy(eye); this.up.set(0, 1, 0); this.lookAt(aim); plain.call(this, force); };
    const crew = [me, ...[5, 3].map((look, i) => v.friends.add('camper' + i, '', '#fff', look).actor)], sit = () => crew.forEach((a, i) => { Object.assign(a, set.seats[i]); a.sitting = true; });
    for (let i = 0; i < 90; i++) { sit(); v.advance(1 / 30); if (i % 10 === 0) await new Promise(r => setTimeout(r, 60)); }
    await new Promise(r => setTimeout(r, 2500)); stage.render = paint; for (let i = 0; i < 3; i++) { sit(); stage.render(16, 0.016); await new Promise(r => setTimeout(r, 30)); }
  }, s);
  await page.waitForTimeout(1200); await page.screenshot({ path: `${out}/${s.name}.png`, timeout: 60000 });
}));
await browser.close();
