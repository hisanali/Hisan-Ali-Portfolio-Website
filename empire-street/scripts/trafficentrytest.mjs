// Drive across the old activation boundaries and track the same cars before and after.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const browser = await webkit.launch();
try {
  for (const device of ['iPhone 13', 'iPad (gen 7) landscape']) {
    const page = await browser.newPage({ ...devices[device], deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text()); });
    await page.goto(new URL('?world=street', process.env.ES_URL ?? 'http://localhost:5183/').href);
    await page.locator('.boot-play').click();
    await page.waitForFunction(() => window.__es?.running);
    const result = await page.evaluate(() => {
      const g = window.__es, s = g.sites[0], street = g.street, p = g.player;
      g.running = false;
      g.persist = () => {};
      g.save.flags['@serve'] = true;
      g.save.cash = 1e8;
      g.stage.setView('right'); g.stage.setZoom(1.55,true);
      const radius = g.stage.trafficViewRadius;
      function check(ok, label) { if (!ok) throw Error(label); }
      check(Number.isFinite(radius) && radius >= 22, 'camera ground footprint');
      for (const id of ['grill1','takeaway','drive']) s.unlock(id,true);
      const svc = s.services.find(v => v.def.id === 'drive');
      const lane = s.x0-38;
      p.x = lane; p.z = 10.25;
      s.admitVisitor(svc,0);
      const first = svc.cars.at(-1);
      check(first && first.x <= p.x-radius, 'fresh arrival appeared ahead of the driver');
      const birth = first.x;
      for (let i=0; i<2100 && !first.atSlot; i++) s.updateCars(1/30);
      check(first.atSlot && first.x > birth+15, 'off-screen arrival did not drive to the window');

      // A host and a friend straddle both the shop and its normal entry point.
      s.setLive(false);
      svc.awayAges = [16];
      p.x = s.wx(svc.def.carSlots[0][0]); p.z = 10.25;
      const friendX = lane-19;
      g.room = {friends:[{x:friendX,z:10.25}]};
      s.setLive(true);
      const returning = svc.cars[0];
      check(returning && !returning.atSlot && returning.x < p.x-radius &&
        returning.x < friendX-Math.max(70,radius), 'restored car appeared in either player’s view');
      g.room = undefined;

      const oldPositions = street.traffic.map(t=>[t,t.x]);
      street.setPlough(oldPositions[1][1]);
      check(oldPositions.every(([t,x])=>t.x===x), 'plough relocated a visible car');
      street.setPlough(null);
      let wraps = 0;
      // A continuous trip in both directions, faster than the home car's top speed.
      for (const sign of [1,-1]) for (let i=0; i<480; i++) {
        p.x += sign*.50;
        const old = new Map(street.traffic.map(t=>[t,t.x]));
        street.update(1/30,p.x,p);
        for (const t of street.traffic) if (Math.abs(t.x-old.get(t)) > 1) {
          wraps++;
          check(Math.abs(t.x-p.x)>radius && Math.abs(old.get(t)-p.x)>radius, 'traffic recycled on camera');
        }
      }
      check(wraps>=4, 'drive did not reach the traffic boundaries');
      const v = street.gardenVisit, chars = {draw(){}}, bay = 70;
      const view = x => Math.abs(x-p.x)<radius;
      function reset() { v.lastTime=0; v.delayMs=0; v.cycle=-1; v.leaving=false; v.car.visible=false; }
      function draw(ms,open=true) { v.draw(chars,p.x,open,false,ms,undefined,view); }
      reset(); p.x=bay+44;
      draw(112000,false); draw(112010);
      check(!v.car.visible,'parking visitor appeared at the visible start of its route');
      p.x=bay+120; draw(112050);
      check(v.car.visible,'parking visitor did not enter off screen');
      const known = v.car.position.x;
      for (const offset of [66,63,61,59,57]) { p.x=bay+offset; draw(112120+(66-offset)*10); }
      check(v.car.visible && Math.abs(v.car.position.x-known)<2,'parking visitor changed at the former 60 m boundary');
      const beforeSleep = v.car.position.x;
      draw(155000);
      check(Math.abs(v.car.position.x-beforeSleep)<2, 'returning to the tab jumped a car forward');
      reset(); p.x=bay-43;
      draw(198940); const beforeExit=v.car.position.x;
      draw(199040);
      check(v.car.visible && v.car.position.x<beforeExit && beforeExit-v.car.position.x<1,
        'visitor vanished while the driver was beside the departing car');
      return {radius:Math.round(radius), wraps, shopApproach:Math.round(first.x-birth)};
    });
    assert.deepEqual(errors,[]);
    console.log('PASS',device,result);
    await page.close();
  }
} finally { await browser.close(); }
