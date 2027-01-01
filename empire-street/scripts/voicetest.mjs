// Friends talking to each other: what the room passes on, spoken to directly, and then two real browsers
// with a made-up microphone. Needs `npm run dev:rooms` and a dev server. Local servers only.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { helpers } from '../../cloudflare/empire-voice.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/', rooms = process.env.ROOMS || 'http://localhost:8794', shots = process.env.SHOTS;
if (!/^http:\/\/(localhost|127\.)/.test(rooms)) throw Error('This test only runs against a local server');
let failed = 0;
const step = async (name, fn) => { const t = Date.now(); try { await fn(); console.log('PASS', name, `(${((Date.now() - t) / 1000).toFixed(1)} s)`); } catch (e) { failed++; console.log('FAIL', name, '\n    ', String(e.message).split('\n').slice(0, 12).join('\n     ')); } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const open = [];
function join(path, map, name, token = randomUUID()) {
  return new Promise((done, no) => {
    const s = new WebSocket(rooms.replace(/^http/, 'ws') + path), me = { s, token, log: [], of: t => me.log.filter(m => m.type === t), say: m => s.send(JSON.stringify(m)) }; open.push(s);
    s.onopen = () => me.say({ type: 'hello', protocol: 1, map, token, profile: { name, gender: 'male', outfit: 'courier' } });
    s.onclose = e => no(Error(`${e.code} ${e.reason}`));
    s.onmessage = e => { const m = JSON.parse(e.data); me.log.push(m); if (m.type === 'welcome') { me.number = m.number; me.welcome = m; done(me); } };
  });
}
const fresh = async map => { const r = await (await fetch(rooms + '/api/empire/rooms?map=' + map, { method: 'POST' })).json(); assert.ok(r.code, JSON.stringify(r)); return '/api/empire/rooms/' + r.code; };

await step('a relay is asked for only when there is a key, and the talk works without one', async () => {
  const env = { TURN_KEY_ID: 'id', TURN_KEY_TOKEN: 'key' }, given = [{ urls: ['turn:a'], username: 'u', credential: 'c' }]; let asked;
  assert.match((await helpers({}, () => { throw Error('asked'); }))[0].urls[0], /^stun:/);
  assert.deepEqual(await helpers(env, async (to, how) => { asked = [to, how.headers.Authorization]; return { ok: true, json: async () => ({ iceServers: given }) }; }), given);
  assert.ok(asked[0].includes('/keys/id/') && asked[1] === 'Bearer key');
  assert.match((await helpers(env, async () => { throw Error('down'); }))[0].urls[0], /^stun:/);
  assert.match((await helpers(env, async () => ({ ok: false, json: async () => ({}) })))[0].urls[0], /^stun:/);
});
for (const map of ['valley', 'meet']) await step(`the room introduces friends to each other and nobody else (${map})`, async () => {
  const path = await fresh(map), [a, b, c] = [await join(path, map, 'Ada'), await join(path, map, 'Ben'), await join(path, map, 'Cleo')];
  a.say({ type: 'voice', on: true, mic: true }); await wait(300);
  assert.equal(a.of('voiceOn').length, 1); assert.ok(a.of('voiceOn')[0].ice.length); assert.equal(a.of('voice').length, 0);
  assert.deepEqual(b.of('voice').map(m => [m.number, m.on, m.mic, m.fresh]), [[a.number, true, true, true]]);
  a.say({ type: 'signal', to: b.number, data: { id: 'x' } }); c.say({ type: 'signal', to: a.number, data: { id: 'x' } }); await wait(200);
  assert.equal(b.of('signal').length + a.of('signal').length, 0, 'nothing is passed to or from somebody outside the talk');
  b.say({ type: 'voice', on: true, mic: false }); await wait(300);
  a.say({ type: 'signal', to: b.number, data: { id: 'x' } }); a.say({ type: 'signal', to: b.number, data: { id: 'y'.repeat(20000) } }); await wait(200);
  assert.deepEqual(b.of('signal').map(m => [m.from, m.data.id]), [[a.number, 'x']]); assert.equal(c.of('signal').length, 0);
  const d = await join(path, map, 'Dee'); assert.deepEqual(d.welcome.players.filter(p => p.voice).map(p => [p.number, p.voice.mic]).sort((x, y) => x[0] - y[0]), [[a.number, true], [b.number, false]]);
  a.say({ type: 'voice', on: true, mic: false }); await wait(200); assert.equal(a.of('voiceOn').length, 1, 'the microphone alone does not start it again'); assert.equal(b.of('voice').at(-1).fresh, false);
  for (const p of [b, c, d]) p.say({ type: 'report', number: a.number }); await wait(300);
  assert.equal(a.of('voiceOff').at(-1)?.why, 'hushed'); assert.equal(b.of('voice').at(-1).on, false);
  a.say({ type: 'voice', on: true, mic: true }); await wait(300); assert.equal(a.of('voiceOff').length, 2, 'and cannot come back in');
  b.say({ type: 'voice', on: false }); await wait(200); assert.deepEqual([c.of('voice').at(-1).number, c.of('voice').at(-1).on], [b.number, false]);
});
await step('eight can talk at once', async () => {
  const path = await fresh('meet'), all = []; for (let i = 0; i < 9; i++) all.push(await join(path, 'meet', 'Guest' + i));
  for (const p of all) { p.say({ type: 'voice', on: true, mic: true }); await wait(60); } await wait(300);
  assert.equal(all.filter(p => p.of('voiceOn').length).length, 8); assert.equal(all[8].of('voiceOff')[0]?.why, 'full');
});
await step('nobody can talk in a public city', async () => {
  const { city } = await (await fetch(rooms + '/api/empire/city')).json(), a = await join('/api/empire/city/' + city, 'meet', 'Ada'); a.say({ type: 'voice', on: true, mic: true }); await wait(300);
  assert.equal(a.of('voiceOn').length + a.of('voiceOff').length, 0);
});
for (const s of open) { s.onclose = null; s.close(); }

if (process.env.ONLY !== 'rooms') {
  const args = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'], errors = [];
  const browsers = await Promise.all([chromium.launch({ args }), chromium.launch({ args })]);
  try {
    const pages = await Promise.all(browsers.map(async (b, i) => { const c = await b.newContext(i ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: shots ? 2 : 1 } : { viewport: { width: 900, height: 560 } }), p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => /Voice/.test(m.text()) && errors.push(m.text())); return p; }));
    const [ada, ben] = pages, until = (p, fn, arg, ms = 25000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
    const enter = async (p, name) => { await p.locator('.room-go').waitFor({ timeout: 60000 }); await p.locator('[name=name]').fill(name); await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, 5); await p.locator('input[name=look][value="5"]').check({ force: true }); await p.locator('.room-go').click(); await ready(p); };
    const ready = async p => { await until(p, () => window.__valley?.room?.connected && window.__valley.frames.count > 1, undefined, 90000); await p.evaluate(() => { const { stage } = __valley; stage.paint = stage.render; stage.render = () => {}; }); };
    /** The city is painted only for a picture; two browsers painting all the time starve each other. */
    const snap = async (p, name) => { if (!shots) return; await p.evaluate(() => { const { stage } = __valley; stage.paint(16, 0.016); stage.paint(16, 0.016); }); await p.screenshot({ path: `${shots}/${name}.png` }); };
    /** Sound that has come in from the friend, in bytes, and how loud it is now. */
    const heard = p => p.evaluate(async () => { const [q] = [...__valley.room.voice.peers.values()]; if (!q) return { state: 'none', bytes: 0, level: 0 }; let bytes = 0, level = 0; for (const s of (await q.pc.getStats()).values()) if (s.type === 'inbound-rtp') { bytes = s.bytesReceived; level = s.audioLevel ?? 0; } return { state: q.pc.connectionState, bytes, level, muted: q.sound.muted, paused: q.sound.paused }; });
    const linked = p => until(p, () => [...__valley.room.voice.peers.values()].some(q => q.pc.connectionState === 'connected')), other = () => { const [n] = __valley.room.others().map(m => m.info.number); return __valley.room.voice.state(n).speaking; };
    await ada.goto(url + '?world=valley&online&quiet'); await enter(ada, 'Ada'); const code = await ada.evaluate(() => __valley.room.code);
    await ben.goto(url + '?quiet&room=' + code); await enter(ben, 'Ben');
    await step('one tap on the microphone and friends hear each other', async () => {
      await ada.locator('.vl-mic').click(); await until(ada, () => __valley.room.voice.on && __valley.room.voice.mic);
      await until(ben, () => document.querySelector('.vl-mic').classList.contains('call')); await snap(ben, 'voice-call');
      await ben.locator('.vl-mic').tap(); await Promise.all([linked(ada), linked(ben)]);
      await Promise.all([until(ada, other), until(ben, other)]); const x = await heard(ben); await wait(1500); const y = await heard(ben); assert.ok(y.bytes > x.bytes + 1000, JSON.stringify([x, y])); assert.equal(y.paused, false);
      await until(ben, () => document.querySelector('.vl-talk bdi')?.textContent === 'Ada'); await until(ben, () => document.querySelector('.vl-friend')?.dataset.voice === 'speaking');
      assert.equal(await ben.evaluate(() => __valley.shops.audio.talking), true); await snap(ada, 'voice-desk');
    });
    await step('nothing on a phone covers anything else', async () => {
      for (const [width, height] of [[667, 375], [740, 360], [932, 430], [956, 440], [844, 390]]) {
        await ben.setViewportSize({ width, height }); await until(ben, other); await wait(150);
        const bad = await ben.evaluate(() => { const list = ['.vl-place', '.vl-mini', '.vl-menu', '.room-wave', '.chat-open', '.vl-mic', '.vl-talk span', '.online-chip', '.vl-car', '.vl-bike', '.vl-pad button', '.goal', '.hud-top .pill'].flatMap(q => [...document.querySelectorAll(q)].map(e => ({ q, e, r: e.getBoundingClientRect() }))).filter(o => o.r.width && getComputedStyle(o.e).visibility !== 'hidden'), bad = [];
          if (!list.some(o => o.q === '.goal') || !list.some(o => o.q === '.vl-talk span')) bad.push('the goal and the name of the one talking have to be there'); for (const { q, r } of list) if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) bad.push(q + ' leaves the screen');
          list.forEach((a, i) => list.slice(i + 1).forEach(b => { if (!a.e.contains(b.e) && !b.e.contains(a.e) && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 1) bad.push(`${a.q} over ${b.q}`); })); return bad; });
        await snap(ben, `voice-${width}`); assert.deepEqual(bad, [], `${width}×${height}`);
      }
    });
    await step('the microphone off is silence, and on again is heard', async () => {
      await ada.keyboard.press('k'); await until(ada, () => !__valley.room.voice.mic); await until(ben, () => { const [m] = __valley.room.others(); return m.info.voice && !m.info.voice.mic && !__valley.room.voice.state(m.info.number).speaking; });
      await wait(600); for (let i = 0; i < 8; i++) { assert.ok((await heard(ben)).level < 0.001); await wait(150); }
      assert.equal(await ben.evaluate(() => document.querySelector('.vl-friend').dataset.voice), 'shut');
      await ada.locator('.vl-mic').click(); await until(ben, other);
    });
    await step('a muted friend is not heard', async () => {
      await ben.evaluate(() => __valley.room.details()); await wait(300); await snap(ben, 'voice-people'); await ben.locator('.roster-mute').click(); await until(ben, () => [...__valley.room.voice.peers.values()][0].sound.muted); assert.equal(await ben.evaluate(other), false);
      await ben.locator('.roster-mute').click(); await until(ben, () => ![...__valley.room.voice.peers.values()][0].sound.muted); await ben.evaluate(() => __valley.room.panel.close());
    });
    await step('back in the talk after the page starts again', async () => {
      await ben.reload(); const go = ben.locator('.room-go'); await Promise.race([go.waitFor({ timeout: 60000 }).then(() => go.click()).catch(() => {}), until(ben, () => window.__valley?.room?.connected, undefined, 60000)]); await ready(ben);
      await Promise.all([linked(ada), linked(ben)]); await Promise.all([until(ada, other), until(ben, other)]);
    });
    await step('without a microphone a friend can still listen', async () => {
      await ben.evaluate(() => { __valley.room.voice.leave(); navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('no', 'NotAllowedError'); }; });
      await until(ada, () => !__valley.room.voice.peers.size); await ben.locator('.vl-mic').tap(); await linked(ben); await until(ben, other);
      assert.equal(await ben.evaluate(() => __valley.room.voice.mic), false); await wait(500); assert.equal(await ada.evaluate(other), false);
    });
    await step('leaving the talk lets go of the microphone', async () => {
      const track = await ada.evaluateHandle(() => __valley.room.voice.track); await ada.evaluate(() => __valley.room.details()); await ada.locator('.room-voice button').click();
      assert.equal(await track.evaluate(t => t.readyState), 'ended'); await until(ben, () => !__valley.room.voice.peers.size); assert.equal(await ada.evaluate(() => __valley.shops.audio.talking), false);
      assert.equal(await ada.evaluate(() => sessionStorage.getItem('empire-street-voice')), null);
    });
    await step('no errors in the browsers', async () => assert.deepEqual(errors, []));
  } finally { await Promise.all(browsers.map(b => b.close())); }
}
console.log(failed ? `${failed} FAILED` : 'All passed'); process.exit(failed ? 1 : 0);
