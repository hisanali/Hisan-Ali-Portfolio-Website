// Verify the garden hangouts and room-authoritative minigames on two separate mobile clients.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await webkit.launch();
const errors = [];
const context = async (opts) => {
  const ctx = await browser.newContext({ ...opts, ...devices['iPhone 13'], deviceScaleFactor: 1 });
  ctx.on('page', (page) => {
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /shader|GL_INVALID/i.test(msg.text())) errors.push(msg.text());
    });
  });
  return ctx;
};
const timeout = { timeout: 30000 };
const wait = (page, fn, arg) => page.waitForFunction(fn, arg, timeout);
const open = async (ctx) => {
  const p = await ctx.newPage();
  await p.goto(url);
  const consent = p.getByRole('button', { name: 'Essential only', exact: true });
  if (await consent.isVisible()) await consent.click();
  await p.locator('.boot-online').click();
  return p;
};
const outfit = async (p, name, gender, look) => {
  await p.locator('[name=name]').fill(name);
  await p
    .locator('label')
    .filter({ has: p.locator('[name=gender][value=' + gender + ']') })
    .click();
  await p
    .locator('label')
    .filter({ has: p.locator('[name=outfit][value=' + look + ']') })
    .click();
};
const enter = async (p, code) => {
  if (code) {
    await p.locator('[data-mode=join]').click();
    await p.locator('[name=code]').fill(code);
  }
  await p.locator('.room-go').click();
  await wait(p, () => window.__es?.room?.connected);
};

async function place(page, x, z) {
  await page.evaluate(
    ([x, z]) => {
      const g = window.__es;
      Object.assign(g.player, { x, z, y: 0, vx: 0, vz: 0 });
      g.setView('straight');
      g.stage.snapTo(x, z);
      g.room.sendPose(true);
    },
    [x, z],
  );
}
const action = (page, name) => page.getByRole('button', { name, exact: true }).click();
const shot = async (page, name) => {
  if (process.env.ES_SHOT_DIR)
    await page.screenshot({ animations: 'disabled', path: process.env.ES_SHOT_DIR + '/' + name + '.png' });
};

try {
  const hostContext = await context({}),
    guestContext = await context({});
  const host = await open(hostContext);
  await outfit(host, 'Alex', 'male', 'courier');
  await enter(host);
  const code = await host.evaluate(() => window.__es.room.code);
  let guest = await open(guestContext);
  await outfit(guest, 'Maya', 'female', 'midnight');
  await enter(guest, code);

  await host.evaluate(() => {
    window.__es.save.clock = 0.47;
    window.__es.save.stats.playTime = 200;
  });
  for (const [name, x, z] of [
    ['Sit at noodle table', 20, 22.5],
    ['Sit at tea table', 53.5, 25],
    ['Use swing', -8.5, 22.4],
    ['Sit by the fountain', 81, 25.6],
  ]) {
    await place(host, x - 0.82, z + 0.48);
    await place(guest, x + 0.82, z + 0.48);
    await action(host, name);
    await action(guest, name);
    await wait(host, () => window.__es.player.sitting && window.__es.room.friends[0].sitting);
    await wait(guest, () => window.__es.player.sitting && window.__es.room.friends[0].sitting);
    const d = await host.evaluate(() => {
      const g = window.__es;
      return Math.hypot(g.player.x - g.room.friends[0].x, g.player.z - g.room.friends[0].z);
    });
    assert(d > 0.4, 'separate seats');
    if (name.includes('fountain')) await host.evaluate(() => (window.__es.save.clock = 0.94));
    await host.waitForTimeout(550);
    await shot(host, name);
    await action(host, 'Stand up');
    await action(guest, 'Stand up');
    console.log('PASS', name);
  }
  for (const [name, x] of [
    ['Play ring toss', 34],
    ['Play checkers', 42],
  ]) {
    await place(host, x - 0.5, 33.4);
    await place(guest, x + 0.5, 33.4);
    for (const p of [host, guest]) {
      await action(p, name);
      await action(p, 'Join game');
    }
    if (x === 34) {
      for (let i = 0; i < 6; i++) await action(i % 2 ? guest : host, 'Throw ring');
      await host.getByRole('button', { name: 'Play again' }).waitFor();
      await guest.getByRole('button', { name: 'Play again' }).waitFor();
      assert.equal(
        await host
          .locator('.garden-match strong')
          .textContent()
          .then((v) => v.replace(/You|Maya/g, 'P')),
        await guest
          .locator('.garden-match strong')
          .textContent()
          .then((v) => v.replace(/Alex|You/g, 'P')),
      );
      await action(host, 'Play again');
      await host.getByRole('button', { name: 'Throw ring' }).waitFor();
    } else {
      await host.locator('.garden-board button').nth(6).click();
      await host.locator('.garden-board .target').first().click();
      await guest.getByText('Your turn', { exact: true }).waitFor();
      await guest.locator('.garden-board button').nth(25).click();
      await guest.locator('.garden-board .target').first().click();
      await host.getByText('Your turn', { exact: true }).waitFor();
      await shot(host, 'checkers');
    }
    await action(host, 'Close');
    await guest.getByRole('button', { name: 'Join game' }).waitFor();
    await action(guest, 'Close');
    console.log('PASS', name, 'shared turns and close');
  }
  assert(!(await host.locator('.room-status').textContent()).includes('failed'));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
