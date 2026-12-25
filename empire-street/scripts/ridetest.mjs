// The way in: the bus ride shows at once, its line fills in as the city is really built, nothing is left over it
// afterwards, a form that fails comes back, and still pictures are shown to those who ask for less movement.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url)('playwright');
const url = process.env.ES_URL ?? 'http://localhost:5183/', errors = [], ok = (name, good, why = '') => { console.log((good ? 'ok   ' : 'FAIL ') + name + (good ? '' : ' ' + why)); if (!good) process.exitCode = 1; };
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const open = async (extra = {}) => {
  const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, ...extra });
  await context.addInitScript(() => {
    localStorage.setItem('hisan-cookie-choice', 'x'); sessionStorage.setItem('es-turned', '1'); window.__line = [];
    new MutationObserver(() => { const b = document.querySelector('.r-line b'), n = Number(/scaleX\((.*)\)/.exec(b?.style.transform ?? '')?.[1]); if (Number.isFinite(n) && n !== window.__line.at(-1)) window.__line.push(n); }).observe(document, { subtree: true, attributes: true, childList: true });
  });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message)); await page.goto(url); await page.waitForSelector('[data-t=alone]'); return page;
};
{
  const page = await open(); await page.locator('[data-t=alone]').tap();
  await page.waitForSelector('.ride .r-you'); ok('the ride is on the screen', await page.locator('.ride').isVisible());
  await page.waitForFunction(() => window.__valley?.frames.count > 1, undefined, { timeout: 60000 });
  const line = await page.evaluate(() => window.__line);
  ok('the line only goes forward and gets to the end', line.length > 4 && line.every((v, i) => !i || v >= line[i - 1]) && line.at(-1) === 1, JSON.stringify(line));
  await page.waitForSelector('#boot', { state: 'detached', timeout: 15000 }); ok('nothing is left over the game', true);
  ok('the tune carries on', await page.evaluate(() => window.__valley.shops.audio.ctx?.state === 'running'));
  await page.context().close();
}
{
  const page = await open({ reducedMotion: 'reduce' }); await page.route('**/api/empire/rooms**', r => r.fulfill({ status: 503, body: '{}' }));
  await page.route('**/api/empire/**', r => r.fulfill({ status: 503, body: '{}' }));
  await page.locator('[data-t=friends]').tap(); await page.locator('input[name=name]').fill('Mira'); await page.locator('.room-go').tap();
  await page.waitForFunction(() => /room service/.test(document.querySelector('.room-error')?.textContent ?? ''), undefined, { timeout: 20000 });
  ok('a room that cannot be reached leaves the form in place', await page.locator('.room-go').isEnabled() && await page.locator('.ride-over').count() === 0);
  await page.goto(url + '?world=valley'); await page.waitForSelector('.ride');
  ok('no movement for those who ask for less', await page.evaluate(() => getComputedStyle(document.querySelector('.r-street')).animationName === 'none' && getComputedStyle(document.querySelector('.r-bus')).animationName === 'none'));
}
ok('no errors on the page', !errors.length, errors.join(' | ')); await browser.close();
