// Exercise two independent devices against the real room Worker and the real 3D game.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/';
const browser = await chromium.launch({
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const errors = [];
const context = async (opts) => {
  const ctx = await browser.newContext(opts);
  ctx.on('page', (page) => page.on('pageerror', (err) => errors.push(err.message)));
  return ctx;
};
const timeout = { timeout: 30000 };
const wait = (page, fn, arg) => page.waitForFunction(fn, arg, timeout);
const checkRoster = async (page, code, names) => {
  assert.equal(await page.getByRole('button', { name: 'Room ' + code + ', open room details' }).innerText(), code);
  const roster = page.locator('.online-roster');
  await wait(page, count => document.querySelector('.online-roster')?.children.length === count, names.length);
  assert.deepEqual(await roster.locator('li').allTextContents(), names);
  assert.equal(await roster.evaluate(el => getComputedStyle(el).listStyleType), 'none');
};
const open = async (ctx) => {
  const p = await ctx.newPage();
  await p.goto(new URL('?world=street', url).href);
  await p.locator('.boot-online').click();
  return p;
};
const outfit = async (p, name, gender, look) => {
  await p.locator('[name=name]').fill(name);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, ['', 'courier', 'varsity', '', '', 'bistro', '', 'midnight'].indexOf(look)); await p.locator(`input[name=look][value="${['', 'courier', 'varsity', '', '', 'bistro', '', 'midnight'].indexOf(look)}"]`).check({ force: true });
};
const enter = async (p, code) => {
  if (code) {
    await p.locator('[data-mode=join]').click();
    await p.locator('[name=code]').fill(code);
  }
  await p.locator('.room-go').click();
  await wait(p, () => window.__es?.room?.connected);
};
const moveTo = async (p, where) => {
  await p.evaluate((where) => {
    const g = window.__es;
    const at = where === 'grill' ? g.sites[0].pads[0] : g.sites[0].goalTarget(where);
    g.player.x = at.x;
    g.player.z = at.z;
  }, where);
};
try {
  const a = await context({ viewport: { width: 750, height: 680 } }),
    b = await context({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const alice = await open(a);
  await outfit(alice, 'Ali', 'male', 'courier');
  await enter(alice);
  const code = await alice.evaluate(() => window.__es.room.code);
  await checkRoster(alice, code, ['Ali']);
  console.log('Testing room', code);
  const bob = await open(b);
  await outfit(bob, 'Mia', 'female', 'midnight');
  if (process.env.ES_SHOTS) await bob.screenshot({ path: process.env.ES_SHOTS + '/wardrobe.png' });
  await enter(bob, code);
  await wait(alice, () => window.__es.room.friends.length === 1);
  await wait(bob, () => window.__es.room.friends.length === 1);
  for (const p of [alice, bob]) await checkRoster(p, code, ['Ali', 'Mia']);
  const markerStyle = el => {
    const style = getComputedStyle(el, '::before');
    return [style.backgroundColor, style.transform];
  };
  const rosterRows = bob.locator('.online-roster li');
  for (const [index, selector] of ['.friend-name', '.self-name'].entries()) {
    assert.deepEqual(await rosterRows.nth(index).evaluate(markerStyle), await bob.locator(selector).evaluate(markerStyle));
  }
  assert.equal(await bob.locator('.online-room').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
  const roomButton = bob.getByRole('button', { name: 'Room ' + code + ', open room details' });
  await roomButton.tap();
  assert.equal(await bob.locator('.room-details[open] .invite-code strong').innerText(), code);
  assert.deepEqual(await bob.locator('.room-details[open] li').allTextContents(), ['Ali', 'Mia (you)']);
  await bob.locator('.room-details button[aria-label="Close"]').tap();
  assert.equal(await bob.locator('.friend-name').innerText(), 'Ali');
  assert.equal(await bob.getByRole('button', { name: 'Choose a reaction for Mia' }).innerText(), '');
  assert.equal(await bob.locator('.self-name').evaluate(el => getComputedStyle(el, '::after').content), '""');
  assert.equal(await bob.locator('.player-reaction:visible').count(), 0);
  const looks = await bob.evaluate(() => [window.__es.player.look, window.__es.room.friends[0].look]);
  assert.notEqual(looks[0].shirt, looks[1].shirt);
  assert.notEqual(looks[0].hairStyle, looks[1].hairStyle);
  const x = await bob.evaluate(() => window.__es.player.x);
  await bob.keyboard.down('d');
  await wait(bob, (initial) => window.__es.player.x > initial + 1, x);
  await bob.keyboard.up('d');
  await wait(alice, (initial) => window.__es.room.friends[0].x > initial + 1, x);
  console.log('PASS two identities, outfits, labels and live movement');
  const actorPoint = (p) => p.evaluate(() => {
    const { player, stage } = window.__es;
    const v = stage.camera.position.clone().set(player.x, player.y + 0.85, player.z).project(stage.camera);
    return { x: (1 + v.x) * stage.width / 2, y: (1 - v.y) * stage.height / 2 };
  });
  const clickActor = async (p, touch = false) => {
    const { x, y } = await actorPoint(p);
    if (touch) await p.touchscreen.tap(x, y);
    else await p.mouse.click(x, y);
    await p.getByRole('group', { name: 'Choose a reaction' }).waitFor();
  };
  const { x: ax, y: ay } = await actorPoint(alice);
  await alice.mouse.move(ax, ay);
  await alice.mouse.down();
  await alice.mouse.move(ax + 50, ay, { steps: 5 });
  await alice.mouse.up();
  assert.equal(await alice.locator('#reaction-picker').isVisible(), false);
  await clickActor(alice);
  await alice.getByRole('button', { name: 'Wave', exact: true }).click();
  for (const p of [alice, bob]) await p.getByRole('img', { name: 'Ali · Wave' }).waitFor();
  await clickActor(bob, true);
  if (process.env.ES_SHOTS) await bob.screenshot({ path: process.env.ES_SHOTS + '/reaction-picker.png' });
  assert.deepEqual(await bob.locator('#reaction-picker button').allTextContents(), ['👋', '👍', '❤️', '😂', '😮', '🎉', '🫂Hug', '🤝Hold hands']);
  await bob.getByRole('button', { name: 'Love', exact: true }).tap();
  for (const p of [alice, bob]) {
    const love = p.getByRole('img', { name: 'Mia · Love' });
    await love.waitFor();
    assert.equal(await love.textContent(), '❤️');
  }
  if (process.env.ES_SHOTS) await alice.screenshot({ path: process.env.ES_SHOTS + '/room-reactions.png' });
  for (const p of [alice, bob]) await p.getByRole('img', { name: 'Mia · Love' }).waitFor({ state: 'hidden' });
  console.log('PASS desktop and touch avatar reactions reach both devices and expire, dragging keeps movement');
  // Both browsers see the same nearby replies, including when the guest initiates.
  const stand = async (page, x) => page.evaluate(x => {
    const g = window.__es; g.player.x = x; g.player.z = 1.8; g.stage.snapTo(x, 1.8);
    g.room.sendPose(true);
  }, x);
  await stand(alice, 8); await stand(bob, 9.8);
  await wait(alice, () => Math.abs(window.__es.room.friends[0].x - 9.8) < .15);
  await wait(bob, () => Math.abs(window.__es.room.friends[0].x - 8) < .15);
  const react = async (page, id) => {
    await page.locator('.self-name').click();
    await page.locator('#reaction-picker').getByRole('button', { name: id, exact: true }).click();
  };
  await react(bob, 'Love');
  await alice.getByRole('button', {name:'Send a heart back to Mia'}).click();
  for (const p of [alice, bob]) await p.getByRole('img', {name:'Mia and Ali shared hearts'}).waitFor();
  if (process.env.ES_SHOTS) await bob.screenshot({path:process.env.ES_SHOTS + '/paired-hearts.png'});
  await react(alice, 'Wave');
  await bob.getByRole('button', {name:'Wave back to Ali'}).tap();
  for (const p of [alice, bob]) await p.getByRole('img', {name:'Ali and Mia waved back'}).waitFor();
  await bob.getByRole('img', {name:'Ali and Mia waved back'}).waitFor({state:'hidden'});
  await stand(bob, 14);
  await wait(alice, () => window.__es.room.friends[0].x > 13.7);
  await react(alice, 'Love'); await react(bob, 'Love');
  await wait(alice, () => document.querySelector('.friend-name')?.parentElement.querySelector('.player-reaction')?.textContent === '❤️');
  assert.equal(await bob.locator('.reaction-reply:visible').count(), 0);
  await bob.getByRole('img', {name:'Mia · Love'}).waitFor();
  assert.equal(await alice.locator('.paired-reaction:visible').count(), 0);
  assert.equal(await bob.locator('.paired-reaction:visible').count(), 0);
  console.log('PASS mutual hearts and wave replies on both screens, with a proximity check');

  // Start with a mixed stack. A guest can hand off exactly its top product and the host can return it.
  await alice.evaluate(() => {
    const g = window.__es, guest = g.room.friends[0];
    guest.stack.push('coffee', 'coffee', guest.x, 1, guest.z);
    guest.stack.push('burger', 'burger', guest.x, 1.2, guest.z);
    g.persist(true);
  });
  await wait(bob, () => window.__es.player.stack.count === 2);
  await bob.getByRole('button', {name:'Pass food to Ali'}).tap();
  await bob.getByText('Move closer to pass food.', {exact:true}).waitFor();
  await stand(bob, 9.8);
  await wait(alice, () => Math.abs(window.__es.room.friends[0].x - 9.8) < .15);
  await bob.evaluate(() => {
    const r = window.__es.room;
    r.entry.socket.addEventListener('message', ({data}) => {
      const m = JSON.parse(data);
      if (m.type === 'save' && m.pass) window.lastPass = {
        from:m.pass.from, to:m.pass.to, moving:!!r.members.get(m.pass.to)?.actor.stack.items.at(-1)?.pass,
        stacks:[m.players[1].carry, m.players[2].carry],
      };
    });
  });
  await bob.getByRole('button', {name:'Pass food to Ali'}).tap();
  await wait(bob, () => window.lastPass?.from === 2);
  const checkpoint = await bob.evaluate(() => window.lastPass);
  assert.deepEqual(checkpoint, {from:2, to:1, moving:true, stacks:[[['burger','burger']],[['coffee','coffee']]]});
  const friendBody = await alice.evaluate(() => {
    const g=window.__es, actor=g.room.friends[0];
    const v=g.stage.camera.position.clone().set(actor.x,actor.y+.85,actor.z).project(g.stage.camera);
    return {x:(1+v.x)*g.stage.width/2,y:(1-v.y)*g.stage.height/2};
  });
  await alice.mouse.click(friendBody.x, friendBody.y);
  await wait(bob, () => window.lastPass?.from === 1);
  assert.deepEqual((await bob.evaluate(() => window.lastPass)).stacks,[[],[['coffee','coffee'],['burger','burger']]]);
  await alice.getByRole('button',{name:'Pass food to Mia'}).click();
  await alice.getByText('Carry food on top of your stack to pass it.',{exact:true}).waitFor();
  await alice.evaluate(() => {
    const g=window.__es, guest=g.room.friends[0];
    while(guest.stack.count < guest.capacity(g.save.playerUp.playerCarry ?? 0)) guest.stack.push('burger','burger',guest.x,1,guest.z);
    g.player.stack.push('coffee','coffee',g.player.x,1,g.player.z); g.persist(true);
  });
  await alice.getByRole('button',{name:'Pass food to Mia'}).click();
  await alice.getByText('Their hands are full.',{exact:true}).waitFor();
  assert.equal(await alice.evaluate(() => window.__es.player.stack.count),1);
  await alice.evaluate(() => {
    const g=window.__es; g.player.stack.clear(); g.room.friends[0].stack.clear(); g.persist(true);
  });
  console.log('PASS guest and host taps move one top food, animate it and persist both stacks; empty, full and distant passes leave inventory intact');
  await moveTo(bob, 'grill');
  for (const p of [alice, bob]) await wait(p, () => window.__es.sites[0].save.unlocked.grill1);
  console.log('PASS guest built the grill on both devices');
  await alice.evaluate(() => {
    window.__es.timeScale = 3;
  });
  await moveTo(bob, '@carry');
  await wait(bob, () => window.__es.player.stack.count >= 4);
  await moveTo(bob, '@stock');
  await wait(
    alice,
    () => window.__es.sites[0].services[0].stock.get('burger').count > 0 || window.__es.save.flags['@stock'],
  );
  await wait(alice, () => window.__es.sites[0].services[0].cash.amount > 0);
  await wait(bob, () => window.__es.sites[0].services[0].cash.amount > 0);
  console.log('PASS guest carried burgers, stocked and served a shared customer');
  const gotoCash = (g) => {
    const c = g.sites[0].services[0].cash;
    g.player.x = c.x;
    g.player.z = c.z;
  };
  // A guest pickup must reach their HUD and till together on the live pickup message.
  // Waiting only for a checkpoint also passed when the guest's balance lagged behind.
  await bob.evaluate(() => {
    const g = window.__es;
    g.room.entry.socket.addEventListener('message', ({data}) => {
      const m = JSON.parse(data);
      if (m.type !== 'cash') return;
      const service = g.sites[0].services[0];
      const pickup = m.pickups.filter(p => p.player === g.room.entry.welcome.number &&
        p.site === g.sites[0].def.id && p.station === service.def.id).pop();
      if (pickup) window.liveCashApplied = g.save.cash === m.balance && service.cash.amount === pickup.remaining;
    });
  });
  await bob.evaluate('(' + gotoCash + ')(window.__es)');
  await wait(bob, () => window.liveCashApplied === true);
  console.log('PASS guest cash pickup updates the shared balance and till before the next checkpoint');
  await wait(alice, () => window.__es.save.flags['@cash']);
  await wait(bob, () => window.__es.save.lifetime > 0);
  const life = await bob.evaluate(() => window.__es.save.lifetime);
  await bob.evaluate(() => {
    const g = window.__es;
    g.room.entry.socket.addEventListener('message', ({ data }) => {
      const m = JSON.parse(data);
      if (m.type === 'scene' && m.scene.chars.some(c => c[5].reach > 0.25 && c[4].attire === 'cashier' && c[4].apron)) window.sawStaffReach = true;
      if (m.type === 'handover' && m.item === 'burger' && g.flights.list.some(f => f.active && f.hand && f.kind === 'burger')) window.sawFoodPass = true;
      if (g.room.held.size > 0) window.sawCarriedItem = true;
    });
  });
  const sales = await alice.evaluate(() => {
    const g = window.__es, s = g.sites[0];
    s.unlock('table1');
    s.unlock('cashier');
    s.services[0].stock.get('burger').setCount(16);
    return s.services[0].sales;
  });
  await wait(bob, () => window.sawStaffReach && window.sawFoodPass && window.sawCarriedItem);
  await wait(alice, n => window.__es.sites[0].services[0].sales > n, sales);
  console.log('PASS staffed food handover, customer carrying the order, and completed sale across both devices');
  // Empty windows must run themselves, even with no food runner hired.
  await bob.evaluate(() => {
    window.carryingClerks = new Set();
    window.streetLife = new Set();
    window.__es.room.entry.socket.addEventListener('message', ({ data }) => {
      const packet = JSON.parse(data);
      if (packet.type === 'handover' && (packet.item === 'paperbag' || packet.item === 'wastebag')) {
        if (window.__es.flights.list.some(f => f.active && f.kind === packet.item)) window.streetLife.add(packet.item);
      }
      if (packet.type !== 'scene') return;
      for (const car of packet.scene.cars) {
        if (car.indicator) window.streetLife.add('signal');
        if (car.brakes > 0.9) window.streetLife.add('stop');
      }
      for (const [, , z, , look, pose] of packet.scene.chars) {
        if (pose.wiping && look.attire === 'utility') window.streetLife.add('wipe');
        if (pose.heldItem === 'wastebag' && pose.stride > 0.2) window.streetLife.add('carriedWaste');
        if (pose.mealTray && pose.sitting && z > 0) window.streetLife.add('patio');
      }
      for (const [, , , , look, pose] of packet.scene.chars) {
        if (look.shirt === 0xffc23d && look.apron && pose.heldItem === 'burger' && pose.stride > 0.2)
          window.carryingClerks.add(look.hatColor);
      }
    });
  });
  await alice.evaluate(() => {
    const site = window.__es.sites[0];
    for (const id of ['grill2', 'takeaway', 'drive', 'takeawayClerk', 'driveClerk']) site.unlock(id);
    for (const grill of site.producers.filter(p => p.mesh)) grill.out.setCount(5);
  });
  await wait(bob, () => window.carryingClerks.has(0xe8503a) && window.carryingClerks.has(0x2f3542));
  await alice.waitForFunction(() => ['takeaway', 'drive'].every(id =>
    window.__es.sites[0].services.find(s => s.def.id === id).sales > 0), null, { timeout: 70000 });
  console.log('PASS both window clerks fetch burgers, visibly carry them on the guest screen, and complete sales');
  await alice.evaluate(() => {
    const s = window.__es.sites[0];
    s.unlock('cleaner');
    const counter = s.services[0];
    counter.def.dineChance = 1;
    counter.stock.get('burger').setCount(16);
    // Exercise an outdoor table after every indoor seat has filled or needs clearing.
    s.tables.find(t => t.def.id === 'table1').trash.setCount(1);
    counter.spawnTimer = 0;
  });
  await bob.waitForFunction(() => ['paperbag', 'signal', 'stop', 'patio', 'wipe', 'carriedWaste', 'wastebag'].every(k => window.streetLife.has(k)), null, { timeout: 80000 });
  console.log('PASS guest sees the takeaway slide, car signals and brakes, outdoor dining, wiping and the bin trip');
  if (process.env.ES_SHOTS) await bob.screenshot({ path: process.env.ES_SHOTS + '/street.png' });
  assert.equal(await alice.evaluate(() => localStorage.getItem('empire-street-save')), null);
  await alice.close();
  await wait(bob, () => window.__es?.room?.host && window.__es.room.connected);
  await checkRoster(bob, code, ['Mia']);
  assert.ok(await bob.evaluate(() => window.__es.save.sites.burger.unlocked.grill1));
  console.log('PASS guest takes over when original host closes');
  await bob.evaluate(() => {
    window.__es.timeScale = 3;
  });
  await moveTo(bob, '@carry');
  await wait(bob, () => window.__es.player.stack.count >= 2);
  const carried = await bob.evaluate(() => {
    const g = window.__es;
    g.player.x = 11;
    g.player.z = 2;
    g.persist(true, true);
    return g.player.stack.count;
  });
  const returningDevice = await b.storageState();
  await b.close();
  const reopened = await open(a);
  await enter(reopened, code);
  assert.ok(
    await reopened.evaluate(
      (n) => window.__es.save.lifetime >= n && window.__es.sites[0].save.unlocked.grill1,
      life,
    ),
  );
  assert.equal(await reopened.getByRole('button', { name: 'Choose a reaction for Ali' }).textContent(), '');
  const c = await context({ viewport: { width: 390, height: 844 } }),
    fresh = await open(c);
  await outfit(fresh, 'Noor', 'female', 'varsity');
  await enter(fresh, code);
  assert.ok(await fresh.evaluate(() => window.__es.sites[0].save.unlocked.grill1));
  assert.equal(await fresh.evaluate(() => window.__es.player.look.shirt), 0x235254);
  const bAgain = await context({ storageState: returningDevice });
  const again = await open(bAgain);
  await enter(again, code);
  for (const p of [reopened, fresh, again]) await checkRoster(p, code, ['Ali', 'Mia', 'Noor']);
  await reopened.locator('.online-chip').click();
  await fresh.close();
  await checkRoster(reopened, code, ['Ali', 'Mia']);
  assert.deepEqual(await reopened.locator('.room-details[open] li').allTextContents(), ['Ali (you)', 'Mia']);
  await reopened.locator('.room-details button[aria-label="Close"]').click();
  console.log('PASS online roster stays in order across join, leave and rejoin');
  assert.ok(
    await again.evaluate((carry) => {
      const g = window.__es;
      return (
        g.room.entry.welcome.number === 2 &&
        g.player.stack.count === carry &&
        Math.abs(g.player.x - 11) < 0.2 &&
        Math.abs(g.player.z - 2) < 0.2
      );
    }, carried),
  );
  console.log('PASS returning device restored its inventory and position');
  const isolated = await open(await context({}));
  await outfit(isolated, 'Ali', 'male', 'bistro');
  await isolated.locator('[data-mode=join]').click();
  await isolated.locator('[name=code]').fill('AAAAAA');
  await isolated.locator('.room-go').click();
  await isolated.getByText('Room not found.', { exact: false }).waitFor();
  await isolated.locator('[data-mode=create]').click();
  await enter(isolated);
  assert.ok(
    await isolated.evaluate(
      (code) =>
        window.__es.room.code !== code &&
        !window.__es.sites[0].isUnlocked('grill1') &&
        window.__es.save.lifetime === 0,
      code,
    ),
  );
  console.log('PASS invalid invitation and separate room progress');
  console.log('PASS room restoration after every tab closed, returning identity and fresh-device entry');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
