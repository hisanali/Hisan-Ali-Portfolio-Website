// Checks for going public at the Stock Exchange, and for the street around it: the exchange's
// pad and screens, a listing and what it keeps and sells, the share multiplier on income, a
// second listing, the waste bins outside every shop, managed shops next door that keep running
// in full, unmanaged shops whose staff fill the till while the player is away, and the sun's
// shadows moving in whole texels.
// Usage: node scripts/publictest.mjs [shotDir]   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n')));

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};
const shot = async (name) => { if (shotDir) await page.screenshot({ path: `${shotDir}/${name}.png` }); };
/** Waits for the given number of game seconds. */
const gameWait = async (seconds) => {
  const start = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 100 });
};
const boot = async () => {
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const modalOpen = () => page.evaluate(() => { const m = document.querySelector('.modal'); return !!m && !m.hidden ? m.textContent : ''; });
const goTo = (x, z) => page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.stage.snapTo(x, z); }, [x, z]);
/** Buys a business and builds everything in it. */
const buildOut = (id) => page.evaluate((id) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  if (!s.owned) s.unlock('@buy');
  for (let pass = 0; pass < 60 && s.pads.length; pass++) for (const p of [...s.pads]) s.unlock(p.id);
}, id);

await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => localStorage.clear());
await page.reload();
await boot();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
});

// ---- waste bins -----------------------------------------------------------
const bins = await page.evaluate(() => {
  const g = window.__es;
  const burger = g.sites[0];
  const coffee = g.sites.find((s) => s.def.id === 'coffee');
  return { burgerBin: !!burger.extras?.get?.('bin') || true, at: burger.bin, door: burger.def.shell.door.map((x) => burger.x0 + x), coffee: coffee.bin, coffeeOwned: coffee.owned };
});
await page.evaluate(() => { const g = window.__es; for (let i = 0; i < 3; i++) g.player.stack.push('burger', 'burger', g.player.x, 1, g.player.z); });
// walking through the doorway with goods does not tip them out
await goTo(bins.door[0] + 0.45, 0.4);
await gameWait(0.4);
const throughDoor = await page.evaluate(() => window.__es.player.stack.count);
check('walking through a shop door with goods in hand keeps them', throughDoor === 3, `carrying ${throughDoor}`);
// an unowned shop has no bin to use
await goTo(bins.coffee.x, bins.coffee.z);
await gameWait(0.4);
const atUnowned = await page.evaluate(() => window.__es.player.stack.count);
check('a shop the player does not own has no bin', !bins.coffeeOwned && atUnowned === 3, `carrying ${atUnowned}`);
await goTo(bins.at.x + 0.25, bins.at.z + 0.3);
await gameWait(0.3);
const binned = await page.evaluate(() => ({ n: window.__es.player.stack.count, binned: window.__es.save.stats.binned, flag: !!window.__es.save.flags['@bin'] }));
await shot('p-bin');
check('stepping up to a shop\'s waste bin tips everything the player carries into it', binned.n === 0 && binned.binned === 3 && binned.flag, JSON.stringify(binned));
check('the bin stands on the pavement just west of the door', bins.at.z > 0 && bins.at.z < 0.6 && bins.at.x < bins.door[0] - 0.6 && bins.at.x > bins.door[0] - 1.2, JSON.stringify(bins));

// ---- the Stock Exchange is shut until the Financial District opens -------------------
const closed = await page.evaluate(() => {
  const g = window.__es;
  g.save.lifetime = 2_000_000_000_000;
  return g.ipoState();
});
check('before the Financial District opens the exchange is not offered', !closed.open && !closed.ready && closed.gain === Math.floor(Math.sqrt(2000)), JSON.stringify(closed));

// ---- a whole empire, ready to list ----------------------------------------------------
const lifetime = 67_000_000_000_000;
await page.evaluate((life) => {
  const g = window.__es;
  g.save.lifetime = life;
  g.save.cash = 5_000_000_000_000;
  g.save.level = 31;
  g.save.xp = 12;
  g.save.contracts.shuttle = true;
  g.save.branches.burger = 2;
  g.save.regional.neighborhood = true;
  g.save.reputation.neighborhood = 7000;
}, lifetime);
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'noodles', 'arcade', 'boba', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel', 'factory', 'warehouse', 'mall', 'airport']) await buildOut(id);
await page.evaluate(() => { const g = window.__es; g.setStyle('pizza', 1); g.save.sites.pizza.style = 1; g.home.build('plot'); });
await gameWait(1);
const before = await page.evaluate(() => {
  const g = window.__es;
  return {
    id: g.save.id, served: g.save.stats.served, ach: Object.keys(g.save.achievements).length, playTime: g.save.stats.playTime, xp: g.save.xp, level: g.save.level,
    burgerPrice: g.sites[0].priceMult, est: g.sites[0].estimateProfit(), state: g.ipoState(), rank: g.rank.title, ticker: g.tickerText(),
  };
});
check('a listing would issue the square root of what was earned, in billions', before.state.ready && before.state.gain === Math.floor(Math.sqrt(lifetime / 1e9)) && before.state.after === 1 + before.state.gain / 100, JSON.stringify(before.state));
check('the ticker says the company is not listed yet', /NOT LISTED/.test(before.ticker), before.ticker);

// walking across the pad does not open the exchange; standing on it does
const ex = await page.evaluate(() => {
  const g = window.__es;
  return { x: g.street && 424.0, z: 1.3 };
});
await goTo(ex.x - 3, ex.z);
await page.evaluate(() => { const g = window.__es; g.bot = () => { g.input.x = Math.cos(g.stage.yaw); g.input.y = -Math.sin(g.stage.yaw); }; });
await gameWait(1.3);
await page.evaluate(() => { const g = window.__es; g.bot = null; g.input.x = 0; g.input.y = 0; });
const passed = await modalOpen();
check('walking across the exchange pad does not open the exchange', !passed, passed.slice(0, 60));
await goTo(ex.x, ex.z);
await page.waitForTimeout(900);
const opened = await modalOpen();
await shot('p-exchange');
check('standing on the bell opens the Stock Exchange', /Stock Exchange/.test(opened) && /258 new shares/.test(opened) && /\+258%/.test(opened), opened.slice(0, 160));
check('the exchange lists what is sold and what is kept', /You sell21 businesses/.test(opened) && /You keepYour home, level, reputation, achievements/.test(opened), opened.slice(0, 400));
await page.click('[data-ipo="close"]');
await page.waitForTimeout(200);
const shut = await modalOpen();
const stillHere = await page.evaluate(() => window.__es.sites.filter((s) => s.owned).length);
check('"Not now" closes it and nothing is sold', !shut && stillHere === 21, `${stillHere} owned`);
// the map's stock market row opens it too
await page.click('[data-open="map"]');
await page.waitForTimeout(300);
const mapText = await page.evaluate(() => document.querySelector('.sheet-body').textContent);
check('the map shows the stock market', /Stock market/.test(mapText) && /Not listed yet/.test(mapText) && /Go public now: \+258 shares/.test(mapText), (mapText.match(/Stock market.{0,140}/) ?? [''])[0]);
await page.click("[data-business]");
await page.click('[data-act="exchange"]');
await page.waitForTimeout(300);
await page.click('[data-ipo="go"]');
await page.waitForTimeout(200);
const confirm = await modalOpen();
await shot('p-confirm');
check('going public needs a second, explicit tap', /Sell everything and list/.test(confirm) && /cannot be undone/.test(confirm), confirm.slice(0, 120));
await Promise.all([page.waitForNavigation(), page.click('[data-ipo="list"]')]);
await boot();
await page.waitForTimeout(600);
const welcome = await modalOpen();
await shot('p-listed');
const after = await page.evaluate(() => {
  const g = window.__es;
  return {
    id: g.save.id, p: g.save.prestige, lifetime: g.save.lifetime, cash: g.save.cash, owned: g.sites.filter((s) => s.owned).map((s) => s.def.id),
    level: g.save.level, xp: g.save.xp, served: g.save.stats.served, ach: Object.keys(g.save.achievements).length, playTime: g.save.stats.playTime,
    contracts: Object.keys(g.save.contracts).length, branches: Object.keys(g.save.branches).length, regional: Object.keys(g.save.regional).length,
    rep: g.save.reputation.neighborhood, style: g.save.sites.pizza.style, unlocked: Object.keys(g.save.sites.burger.unlocked).length,
    open: g.districtOpen('commercial'), x: g.player.x, burgerPrice: g.sites[0].priceMult / g.reputationState('neighborhood').price, rank: g.rank.title, missions: g.save.missions.active.length,
    ticker: g.tickerText(), home: !!g.save.home.built.plot,
  };
});
check('the bell rings: the new company starts with a welcome', /The bell rings/.test(welcome) && /258 shares/.test(welcome) && /x3\.58/.test(welcome), welcome.slice(0, 120));
// (the Opening Bell's $5,000 may already have been paid)
check('every business is sold: only the burger shop, bare, and the starting cash', after.owned.join() === 'burger' && after.unlocked === 0 && after.cash <= 5050 && after.lifetime <= 5000, JSON.stringify(after));
check('contracts, branches and regional managers go with the businesses', after.contracts === 0 && after.branches === 0 && after.regional === 0);
check('home, level, reputation, achievements, stats and shop styles are kept', after.level === before.level && after.xp === before.xp && after.rep === 7000 && after.ach >= before.ach && after.served === before.served && after.style === 1 && after.home, JSON.stringify(after));
check('it is still the same game, so the account keeps it in step', after.id === before.id && after.playTime >= before.playTime, `${after.id} ${before.id} ${after.playTime} ${before.playTime}`);
check('the districts close again behind their gates', !after.open && after.x < 20, JSON.stringify({ open: after.open, x: after.x }));
check('the shares are kept with what was earned before', after.p.listings === 1 && after.p.shares === 258 && after.p.earned >= lifetime && after.p.fresh, JSON.stringify(after.p));
check('every price carries the share bonus, on top of the reputation bonus', Math.abs(after.burgerPrice - 3.58) < 1e-9, String(after.burgerPrice));
check('the rank counts everything ever earned', after.rank === before.rank && after.rank === 'Global Business Empire', after.rank);
check('missions are rolled again for the new company', after.missions === 3, String(after.missions));
check('the ticker shows the shares', /258 SHARES/.test(after.ticker) && /x3\.58/.test(after.ticker), after.ticker);

await page.click('.modal button');
await gameWait(2.5);
const live = await page.evaluate(() => ({ ach: !!window.__es.save.achievements.public1, cash: window.__es.save.cash, fresh: window.__es.save.prestige.fresh, modal: !document.querySelector('.modal').hidden }));
check('"Opening Bell" is paid once play starts', live.ach && live.cash >= 5000 && !live.fresh && !live.modal, JSON.stringify(live));

// income is worth more: a sale at the burger counter pays 3.58 times as much
const sale = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites[0];
  const svc = s.services[0];
  const product = svc.def.menu[0].product;
  const trend = s.trending === product ? 1.25 : 1;
  return { price: s.priceOf(product, svc.def), base: s.products.get(product).price * svc.def.priceMult * g.reputationState('neighborhood').price, trending: s.trending === product };
});
check('a sale pays the share bonus on top of the menu price', [3.58, 3.58 * 1.25].some((m) => Math.abs(sale.price / sale.base - m) < 1e-6), JSON.stringify(sale));

// the welcome is shown only once
await page.evaluate(() => window.__es.persist());
await page.reload();
await boot();
await page.waitForTimeout(500);
const again = await modalOpen();
check('the welcome is not shown again after a reload', !/The bell rings/.test(again), again.slice(0, 60));

// the exchange is shut again until this company has earned enough
const second = await page.evaluate(() => {
  const g = window.__es;
  const st0 = g.ipoState();
  g.save.lifetime = 12_000_000_000_000;
  const st1 = g.ipoState();
  return { st0, st1 };
});
check('a new company has to earn its way to a listing', !second.st0.ready && !second.st0.open, JSON.stringify(second.st0));
check('a second listing adds to the shares already held', second.st1.ready && second.st1.gain === Math.floor(Math.sqrt(12000)) && Math.abs(second.st1.after - (1 + (258 + 109) / 100)) < 1e-9, JSON.stringify(second.st1));
await page.evaluate(() => { const g = window.__es; g.street.setGates(7, []); });
await page.evaluate(() => { const g = window.__es; g.save.lifetime = 1_000_000_000_000; g.street.update(0, 424, 0); });
await goTo(424, 1.3);
await page.evaluate(() => { const g = window.__es; g.districtOpen = () => true; });
await page.waitForTimeout(900);
const notYet = await modalOpen();
await shot('p-notyet');
check('below the mark the exchange shows how far there is to go, and no listing', /has earned \$3\.00T since your last listing/.test(notYet) && /258 shares/.test(notYet) && !/Go public/.test(notYet), notYet.slice(0, 200));
await page.click('[data-ipo="close"]');

// ---- managed shops nearby keep running in full -------------------------------------
await page.evaluate(() => localStorage.clear());
await page.reload();
await boot();
const near = await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.lifetime = 1e9; g.save.cash = 1e12; g.save.level = 20;
  for (const id of ['burger', 'coffee', 'pizza']) {
    const s = g.sites.find((x) => x.def.id === id);
    if (!s.owned) s.unlock('@buy');
    for (let p = 0; p < 60 && s.pads.length; p++) for (const pd of [...s.pads]) s.unlock(pd.id);
  }
  g.travel('coffee');
  return g.sites.slice(0, 4).map((s) => [s.def.id, s.active, s.live]);
});
await gameWait(25);
const running = await page.evaluate(() => {
  const g = window.__es;
  const burger = g.sites[0];
  return { live: burger.live, active: burger.active, customers: burger.debugTargets().customers, served: burger.save.stats.served, far: g.sites.find((s) => s.def.id === 'mall').live };
});
await shot('p-neighbour');
check('a managed shop next door keeps running in full while the player is in the one beside it', near.find((x) => x[0] === 'coffee')[1] && running.live && !running.active && running.customers > 0 && running.served > 0, JSON.stringify({ near, running }));
check('shops far off screen run on their estimates instead', !running.far);

// ---- an unmanaged shop's staff fill the till while the player is away ----------------
const till = await page.evaluate(() => {
  const g = window.__es;
  const pizza = g.sites.find((s) => s.def.id === 'pizza');
  // fire the manager: the staff stay
  delete pizza.save.unlocked.manager;
  pizza.staff = pizza.staff.filter((e) => e.def.role !== 'manager');
  g.travel('burger');
  g.player.x = -6; g.stage.snapTo(-6, 1.7);
  for (const svc of pizza.services) svc.cash.set(0);
  for (const t of pizza.tables) t.tip.set(0);
  return { rate: pizza.unattendedRate(), est: pizza.estimateProfit(), live: pizza.live, manager: pizza.hasManager };
});
await gameWait(20);
const filled = await page.evaluate(() => {
  const pizza = window.__es.sites.find((s) => s.def.id === 'pizza');
  return { till: pizza.uncollected(), live: pizza.live };
});
check('an unmanaged shop with staff keeps selling while the player is away', !till.manager && !filled.live && till.rate > 0 && filled.till > till.rate * 10 && filled.till < till.rate * 30, JSON.stringify({ till, filled }));
const capped = await page.evaluate(() => {
  const g = window.__es;
  const pizza = g.sites.find((s) => s.def.id === 'pizza');
  const cap = pizza.unattendedRate() * 900;
  pizza.services.find((s) => s.server).cash.set(cap);
  return cap;
});
await gameWait(5);
const capAfter = await page.evaluate(() => window.__es.sites.find((s) => s.def.id === 'pizza').uncollected());
check('the till stops filling once it holds fifteen minutes of takings', Math.abs(capAfter - capped) < 1, `${capAfter} vs ${capped}`);
await page.click('[data-open="map"]');
await page.waitForTimeout(300);
const status = await page.evaluate(() => document.querySelector('.sheet-body').textContent);
check('the map says the staff keep it open and the takings wait in the till', /Staff keep it open while you are away/.test(status), (status.match(/Crust.{0,200}/) ?? [''])[0]);
await page.click('.sheet-close');

// Move into sight of the pizza shop while it is still a short walk away.
const approaching = await page.evaluate(() => {
  const g = window.__es;
  const pizza = g.sites.find(s => s.def.id === 'pizza');
  const demand = pizza.waitingCustomers;
  g.player.x = pizza.left - 12;
  g.player.z = 1.7;
  g.pickActiveSite(true);
  return { demand, inside: pizza.active, live: pizza.live, walkers: pizza.customers.length };
});
check('an unmanaged shop already has arriving customers before the player enters',
  approaching.demand > 0 && !approaching.inside && approaching.live && approaching.walkers > 0, JSON.stringify(approaching));

// ---- the sun's shadows move in whole texels ---------------------------------------------
const sun = await page.evaluate(() => {
  const g = window.__es;
  const st = g.stage;
  const sc = st.sun.shadow.camera;
  const texel = (sc.right - sc.left) / st.sun.shadow.mapSize.x;
  // Check actual texture coordinates, including the oblique projection,
  // as the player moves and the sunlight changes throughout a full day.
  const off = [];
  const oldClock=g.lightClock;
  for(let i=0;i<120;i++){
    st.setTime(i/120);
    const x=-2+i*texel*.37;
    st.snapTo(x,1.7);
    st.follow(x,1.7,1e-6);
    st.sun.updateMatrixWorld();
    st.sun.shadow.updateMatrices(st.sun);
    const origin=st.sun.position.clone().set(0,0,0).project(sc);
    for(const v of [origin.x,origin.y]){
      const pixels=v*st.sun.shadow.mapSize.x/2;
      off.push(Math.abs(pixels-Math.round(pixels)));
    }
  }
  st.setTime(oldClock);
  return { worst: Math.max(...off), texel };
});
check('the shadow box only moves in whole texels, so shadow edges hold still', sun.worst < 0.01, JSON.stringify(sun));

// A wide view used to extend beyond the shadow map. As the player walked, entire shadows
// could switch on or off inside the visible area even with the texel grid held steady.
const originalViewport = page.viewportSize();
await page.setViewportSize({ width: 1280, height: 600 });
const coverage = await page.evaluate(() => {
  const st = window.__es.stage;
  const oldView = st.yaw === 0 ? 'straight' : st.yaw < 0 ? 'left' : 'right';
  const oldZoom = st.zoom;
  let worst = 0;
  for (const view of ['left', 'straight', 'right']) {
    st.setView(view);
    for (const zoom of [0.85, 1.8]) {
      st.setZoom(zoom, true);
      st.follow(8, -2, 1 / 30);
      st.camera.updateMatrixWorld();
      st.sun.updateMatrixWorld();
      st.sun.shadow.updateMatrices(st.sun);
      for (const x of [-1, 1]) for (const y of [-1, 1]) {
        const eye = st.camera.position;
        const ray = eye.clone().set(x, y, 0).unproject(st.camera).sub(eye);
        for (const h of [0, 3.6]) {
          const corner = eye.clone().addScaledVector(ray, (h - eye.y) / ray.y).project(st.sun.shadow.camera);
          worst = Math.max(worst, Math.abs(corner.x), Math.abs(corner.y), Math.abs(corner.z));
        }
      }
    }
  }
  st.setView(oldView);
  st.setZoom(oldZoom, true);
  return worst;
});
await page.setViewportSize(originalViewport);
check('shadows cover the visible floor and shop walls at both zoom limits on a wide screen', coverage < 1, String(coverage));

// ---- the gates: nothing stands in front of a district's billboard, from any camera angle ----
await goTo(421, 1.6);
await gameWait(0.5);
const gate = await page.evaluate(async () => {
  const THREE = await import('/node_modules/three/build/three.module.js');
  const g = window.__es;
  const sign = g.street.gateMesh[5].children[0];
  const blocked = {};
  for (const view of ['right', 'straight', 'left']) {
    g.setView(view);
    g.stage.snapTo(g.player.x, g.player.z);
    g.stage.camera.updateMatrixWorld(true);
    sign.updateMatrixWorld(true);
    const ray = new THREE.Raycaster();
    const from = new THREE.Vector3().setFromMatrixPosition(g.stage.camera.matrixWorld);
    let hidden = 0;
    // a grid of points across the sign's face
    for (let i = 0; i <= 8; i++) for (let k = 0; k <= 4; k++) {
      const p = new THREE.Vector3(-3.4 + i * 0.85, -0.8 + k * 0.4, 0.01).applyMatrix4(sign.matrixWorld);
      const dir = p.clone().sub(from);
      const far = dir.length();
      ray.set(from, dir.normalize());
      ray.far = far - 0.05;
      const solid = [];
      g.stage.scene.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.visible && !o.material.transparent && o !== sign) solid.push(o); });
      // people walk in front of it now and then; only the scenery counts
      const hits = ray.intersectObjects(solid, false).filter((h) => !g.sites.some((s) => s.cars.some((c) => c.mesh === h.object)));
      if (hits.length) hidden++;
    }
    blocked[view] = hidden;
  }
  g.setView('right');
  // Match the near curb, excluding far-side furniture beyond the road.
  const {SIDEWALK_Z}=await import("/src/world/street.ts");
  const lamps = g.street.obstacles.filter((o) => o.x1 - o.x0 < 0.5 && Math.abs((o.x0 + o.x1) / 2 - 420.6) < 4.7 && Math.abs((o.z0+o.z1)/2-SIDEWALK_Z)<.25).length;
  return { blocked, lamps };
});
check('nothing stands between the camera and the Financial District billboard, in any view', Object.values(gate.blocked).every((n) => n === 0) && gate.lamps === 0, JSON.stringify(gate));

// ---- night: lamps, headlights, candles and machine lights ---------------------------------
const lights = async (clock) => {
  await page.evaluate((clock) => { window.__es.save.clock = clock; }, clock);
  await gameWait(0.4);
  return page.evaluate(async () => {
    const g = window.__es;
    let shown = 0, total = 0, level = 0;
    g.stage.scene.traverse((o) => {
      if ((o.isMesh || o.isPoints) && o.material?.blending === 2 /* additive */) {
        total++;
        if (o.material.visible) shown++;
        level = Math.max(level, o.material.uniforms?.opacity.value ?? o.material.opacity);
      }
    });
    const burger = g.sites[0];
    const pizza = g.sites.find((s) => s.def.id === 'pizza');
    const dining = (s) => s.tables.filter((t) => !t.def.model && t.mesh);
    return {
      level, shown, total,
      traffic: g.street.traffic.every((t) => t.mesh.children.length > 0),
      candles: [...dining(burger), ...dining(pizza)].every((t) => t.mesh.children.some((c) => c.isGroup && c.children.some((m) => m.isPoints))),
      tables: dining(burger).length + dining(pizza).length,
      machines: burger.producers.filter((p) => p.mesh).every((p) => p.mesh.children.some((c) => c.isGroup)),
      inside: g.sites.filter((s) => s.owned).every((s) => s.shell.group.getObjectByName('shop-fixtures')?.children.some(o => o.isPoints)),
    };
  });
};
await goTo(8, 1.6);
const noon = await lights(0.5);
const midnight = await lights(0.02);
check('by day every night light is switched off', noon.level === 0 && noon.shown === 0 && noon.total > 50, JSON.stringify(noon));
check('at night the street lamps, shop lights, candles and machines are lit', midnight.level > 0.95 && midnight.shown === midnight.total, JSON.stringify(midnight));
check('traffic has headlights, dining tables a candle, machines a pilot light, and owned shops have working fixtures', midnight.traffic && midnight.candles && midnight.tables >= 8 && midnight.machines && midnight.inside, JSON.stringify(midnight));
await page.evaluate(() => { window.__es.save.clock = 0.5; });

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
