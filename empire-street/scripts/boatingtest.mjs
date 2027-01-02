import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  boatAction,
  boatPose,
  freshBoat,
  MOORING,
  moored,
  pondFraction,
  STROKE_MS,
  unseatBoat,
} from '../src/config/boating.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const boat = freshBoat();
let now = 4000;
assert(boatAction(boat, 'board', 3, now));
assert(boatAction(boat, 'board', 5, now));
assert(!boatAction(boat, 'board', 7, now));
assert(boatAction(boat, 'row', 3, now));
const alone = boat.to.z;
assert(boatAction(boat, 'row', 5, now, Math.PI));
assert(boat.to.z > alone + 0.6 && boat.to.rot === 0);
assert(!boatAction(boat, 'row', 3, now + STROKE_MS - 1));
assert(!boatAction(boat, 'leave', 5, now));
for (let i = 0; i < 60; i++) {
  now += STROKE_MS;
  assert(boatAction(boat, 'row', 3, now, i * 0.29));
  for (const t of [now, now + 380, now + 940, now + 1510]) {
    const p = boatPose(boat, t);
    assert(pondFraction(p.x, p.z) < 1);
  }
}
assert(unseatBoat(boat, 3, now));
assert.equal(boat.helm, 5);
assert(boatAction(boat, 'dock', 5, now));
assert(!boatAction(boat, 'leave', 5, boat.end - 1));
assert(moored(boat, boat.end));
assert.deepEqual(boatPose(boat, boat.end), MOORING);
assert(boatAction(boat, 'leave', 5, boat.end));
assert(boatAction(boat, 'board', 7, boat.end));

const url = process.env.ES_URL ?? 'http://127.0.0.1:5278/';
const browser = await webkit.launch(),
  errors = [];
const phone = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const button = (page, name) => page.getByRole('button', { name, exact: true });
const wait = (page, fn, arg) => page.waitForFunction(fn, arg, { timeout: 40000 });
async function enter(ctx, name, code) {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  const cookie = button(p, 'Essential only');
  if (await cookie.isVisible()) await cookie.click();
  if (!name) await p.locator('.boot-play').click();
  else {
    await p.locator('.boot-online').click();
    if (code) {
      await p.locator('[data-mode=join]').click();
      await p.locator('[name=code]').fill(code);
    }
    await p.locator('[name=name]').fill(name);
    const look = (name === 'Maya' ? 4 : 2) + (name === 'Maya' ? 1 : 0);
    await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator('label').filter({ has: p.locator(`[name=look][value="${look}"]`) }).click();
    await p.locator('.room-go').click();
  }
  await wait(p, () => window.__es?.running && window.__es.boating.available);
  return p;
}
async function visit(p) {
  await button(p, 'World map').click();
  await button(p, 'Visit Lily Landing').click();
  await wait(p, () => window.__es.boating.model?.group.visible && Math.abs(window.__es.player.x - 225.55) < 1);
}
async function both(p) {
  await wait(p, () => {
    const g = window.__es,
      b = g.boating;
    return b.state.seats.every((n, i) => {
      const actor = n === g.room.myNumber ? g.player : g.room.actorFor(n);
      return (
        n &&
        actor?.boatExit &&
        actor.sitting &&
        actor.boatGrip &&
        b.model.boat.localToWorld(b.model.oars[i].position.clone()).distanceTo(actor.boatGrip) < 0.04
      );
    });
  });
}
try {
  const soloCtx = await phone(),
    solo = await enter(soloCtx);
  await visit(solo);
  await button(solo, 'Board rowboat').click();
  await button(solo, 'Row').click();
  await wait(solo, () => window.__es.player.z > 32.1);
  await solo.keyboard.down('ArrowRight');
  try {
    await wait(solo, () => window.__es.boating.state.revision >= 4);
    await button(solo, 'Dock boat').click();
    await button(solo, 'Step ashore').waitFor();
    await solo.waitForTimeout(1150);
    assert(await button(solo, 'Step ashore').isVisible());
  } finally {
    await solo.keyboard.up('ArrowRight');
  }
  await button(solo, 'Step ashore').click();
  await wait(
    solo,
    () =>
      !window.__es.player.boatExit && !window.__es.player.sitting && Math.abs(window.__es.player.x - 225.55) < 0.8,
  );
  await soloCtx.close();
  console.log('PASS solo row, steer, dock while holding a direction, and step ashore');
  const hc = await phone(),
    fc = await phone(),
    sc = await phone();
  const h = await enter(hc, 'Alex'),
    code = await h.evaluate(() => window.__es.room.code),
    f = await enter(fc, 'Maya', code);
  const base = await h.evaluate(() => window.__es.save.cash);
  await Promise.all([visit(h), visit(f)]);
  await button(h, 'Board rowboat').click();
  await button(f, 'Join rowboat').click();
  await Promise.all([both(h), both(f)]);
  await wait(h, () => {
    const { boat, oars } = window.__es.boating.model;
    return oars.every((o) => o.localToWorld(o.position.clone().set(1.94, 0, 0)).y < boat.position.y + 0.015);
  });
  const s = await enter(sc, 'Jo', code);
  await visit(s);
  await both(s);
  assert(await button(s, 'Both seats taken').isDisabled());
  await Promise.all([button(h, 'Row').click(), button(f, 'Row').click()]);
  await wait(
    s,
    () => window.__es.boating.state.last.every((n) => n > 0) && window.__es.boating.model.boat.position.z > 32.7,
  );
  assert(await button(s, 'Boat on the pond').isDisabled());
  await h.keyboard.down('ArrowRight');
  try {
    await wait(f, () => Math.abs(window.__es.boating.state.to.rot) > 0.3);
  } finally {
    await h.keyboard.up('ArrowRight');
  }
  await button(f, 'Row').click();
  await both(s);
  if (process.env.ES_SHOT_DIR) await f.screenshot({ path: process.env.ES_SHOT_DIR + '/rowing-phone.png' });
  console.log('PASS three phones see both rowers, each oar in a hand, two active strokes and a steered boat');
  await h.close();
  await wait(f, () => {
    const g = window.__es;
    return (
      g?.running &&
      g.room?.connected &&
      g.boating.state.helm === g.room.myNumber &&
      g.boating.state.seats.filter(Boolean).length === 1 &&
      !!g.player.boatExit
    );
  });
  await button(f, 'Dock boat').click();
  await button(f, 'Step ashore').click();
  await wait(f, () => !window.__es.player.boatExit);
  await button(s, 'Board rowboat').click();
  await wait(s, () => !!window.__es.player.boatExit);
  await button(s, 'Row').click();
  const reopened = await enter(hc, 'Alex', code);
  assert.equal(await reopened.evaluate(() => window.__es.save.cash), base);
  await wait(reopened, () => {
    const p = window.__es.player;
    return !p.boatExit && Math.abs(p.x - 225.55) < 0.85 && Math.abs(p.z - 31.18) < 0.75;
  });
  assert(await button(reopened, 'Boat on the pond').isDisabled());
  await s.close();
  await button(reopened, 'Board rowboat').waitFor();
  assert(await button(reopened, 'Board rowboat').isEnabled());
  assert.deepEqual(errors, []);
  console.log(
    'PASS when the room creator leaves mid-ride, their friend keeps the boat, docks and frees it for the next player. The returning creator sees the original room balance.',
  );
} finally {
  await browser.close();
}
