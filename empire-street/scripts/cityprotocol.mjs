// The shared city's server, spoken to directly: npm run dev:rooms, then npm run test:cityprotocol.
// Twenty people walk in at once, move, talk, hand things over and leave. Only the local server is used.
import { randomUUID } from 'node:crypto';
const BASE = process.env.ROOMS ?? 'http://localhost:8794', WS = BASE.replace(/^http/, 'ws');
if (!/^http:\/\/(localhost|127\.)/.test(BASE)) throw Error('This test only runs against a local server');
let failed = 0; const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const profile = name => ({ name, gender: 'male', outfit: 'courier' });
const pose = (x, z) => ({ x, y: 0, z, rot: 0, stride: 0 });
function join(path, name, more = {}) {
  return new Promise((done, no) => {
    const s = new WebSocket(WS + path), me = { s, log: [], bytes: 0, token: more.token ?? randomUUID(), of: t => me.log.filter(m => m.type === t), say: m => s.send(JSON.stringify(m)) };
    s.onopen = () => me.say({ type: 'hello', protocol: 1, map: 'meet', profile: profile(name), ...more, token: me.token });
    s.onclose = e => { me.closed = e.code; no(Object.assign(Error(e.reason), { code: e.code })); };
    s.onmessage = e => { me.bytes += e.data.length; const m = JSON.parse(e.data); me.log.push(m); if (m.type === 'welcome') { me.welcome = m; me.number = m.number; done(me); } };
  });
}
const refused = p => p.then(() => 0, e => e.code);

const found = await (await fetch(BASE + '/api/empire/city')).json(), city = `/api/empire/city/${found.city}`;
check(found.size === 20 && found.city > 0, `a city with room: number ${found.city}, ${found.here} of ${found.size}`);
const all = []; for (let i = 0; i < found.size - found.here; i++) all.push(await join(city, `Guest ${i + 1}`));
const [a, b, c] = all, last = all.at(-1);
check(new Set(all.map(p => p.number)).size === all.length && last.welcome.players.length === 20 && !a.welcome.host && a.welcome.open, `${all.length} people in, everybody with a number of their own`);
check(Math.abs(a.welcome.now - Date.now()) < 2000 && a.welcome.world === null, 'the city tells the time and holds no business');
check(await refused(join(city, 'One more')) === 4012, 'the twenty-first is told it is full');
const next = await (await fetch(BASE + '/api/empire/city')).json();
check(next.city !== found.city && next.here < 20, `and is sent on to city ${next.city}`);

// Everybody walks for three seconds.
for (const p of all) { p.bytes = 0; p.log.length = 0; }
await Promise.all(all.map(async (p, i) => { await wait(i * 4); for (let t = 0; t < 35; t++) { p.say({ type: 'pose', pose: pose(i * 2, t * 0.3) }); await wait(85); } }));
await wait(250);
const beats = a.of('poses'), seen = new Set(beats.flatMap(m => m.list.map(q => q.number)));
check(seen.size >= 19 && beats.length > 20 && beats.length < 45, `everybody is seen moving, ${beats.length} messages for ${35 * all.length} steps`);
check(a.bytes / 3.2 < 60_000, `${Math.round(a.bytes / 3.2 / 1000)} kB a second for each player with the city full and everybody moving`);

a.say({ type: 'say', phrase: 0 }); a.say({ type: 'say', emoji: 1 }); a.say({ type: 'say', text: 'anything I like' }); await wait(200);
check(b.of('said').length === 2 && b.of('said')[0].phrase === 0 && a.of('said').length === 2, 'ready-made words and emoji arrive; typed words do not in a public city');
for (let i = 0; i < 12; i++) b.say({ type: 'say', phrase: 1 }); await wait(200);
check(b.of('unsaid').some(m => m.why === 'pace'), `somebody who won't stop is slowed down (${a.of('said').filter(m => m.number === b.number).length} got through)`);
b.say({ type: 'pose', pose: pose(0, 11) }); a.say({ type: 'pose', pose: pose(0, 10) }); await wait(200);
a.say({ type: 'give', to: b.number, product: 'burger', kind: 'burger' }); a.say({ type: 'give', to: last.number, product: 'burger', kind: 'burger' }); a.say({ type: 'give', to: b.number, product: 'burger', kind: 'nonsense' }); await wait(200);
check(b.of('give').length === 1 && a.of('given').map(m => m.ok).join() === 'true,false,false', 'food goes to somebody close by, and nothing that does not exist');
a.say({ type: 'valley', state: { cars: [], carry: [['burger', 'burger']] } }); await wait(150);
check(b.of('valley').at(-1)?.state.carry?.[0][0] === 'burger', 'what somebody carries is seen');
a.say({ type: 'reaction', id: 'wave', pose: pose(0, 10) }); await wait(100); b.say({ type: 'reaction', id: 'wave', pose: pose(0, 11), replyTo: a.number }); await wait(150);
check(c.of('reactionPair').length === 1, 'waving back is seen by everybody');

for (const p of [b, c, all[3], all[4], all[5]]) p.say({ type: 'report', number: a.number }); await wait(250);
check(a.of('hushed').length === 1 && b.of('renamed')[0]?.name === `Guest ${a.number}`, 'after several reports somebody is quiet and nameless');
const said = b.of('said').length; await wait(100); a.say({ type: 'say', phrase: 0 }); await wait(150);
check(b.of('said').length === said, 'and can not be heard');

check(await refused(join(city, 'Twice', { token: c.token })) === 4009, 'the same person in a second window is asked first');
const again = await join(city, 'Back', { token: c.token, resume: true }); await wait(100);
check(again.number === c.number && c.closed === 4001, 'coming back after a lost connection keeps the place');
const taken = await join(city, 'Moved', { token: b.token, takeover: true }); await wait(100);
check(taken.number === b.number && b.closed === 4011, 'moving to another window closes the first');
last.s.send('x'.repeat(200_000)); all[6].s.send('not json'); all[7].say({ type: 'pose', pose: { x: 1e9, y: 0, z: 0, rot: 0, stride: 0 } }); all[8].say({ type: 'save', world: {} }); await wait(200);
check(!again.closed && !again.of('poses').some(m => m.list.some(q => q.pose.x > 1e6)), 'nonsense is not passed on');
for (const p of [...all, again, taken]) p.s.close(1000); await wait(400);
check((await (await fetch(BASE + '/api/empire/city')).json()).city === found.city, 'when they leave there is room again');

// A private city: a code, and typed words.
const made = await (await fetch(BASE + '/api/empire/rooms?map=meet', { method: 'POST' })).json(), code = made.code ?? made.room, room = '/api/empire/rooms/' + code;
const info = await (await fetch(BASE + room)).json();
check(!!code && info.map === 'meet', `a private city opens with a code (${code})`);
const h = await join(room, 'Ann'), g = await join(room, 'Ben');
check(h.welcome.map === 'meet' && !h.welcome.open && g.welcome.players.length === 2, 'friends with the code are together, and nobody else');
h.say({ type: 'say', text: '  Hello   there ' }); h.say({ type: 'say', text: '' }); await wait(150);
check(g.of('said').length === 1 && g.of('said')[0].text === 'Hello there', 'they can type to each other');
h.s.close(1000); g.s.close(1000);
console.log(failed ? `${failed} failed` : 'All passed'); process.exit(failed ? 1 : 0);
