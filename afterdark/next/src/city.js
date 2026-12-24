// The road map and who gathers where. Numbers only.
import { Net } from './net.js';
import { CROSS, BENCHES } from './ground.js';
import { streets, PIERS } from './map.js';
import { SPOTS, ROOMS, TERRACE_SEATS } from './lots.js';

export const SIGNALS = [-48, 44, 204];
export function city() {
  const n = new Net(), M = {}; streets(n, M); const c = M.roads.corniche;
  const X = CROSS.map(x => n.crossing(c, x + 270, SIGNALS.includes(x) ? 'signal' : 'zebra'));
  // sea walk, dipping behind the raised terrace, and the town pavement
  const sea = [-258, -200, -140, -95, -48, -30, -14, 6, 9, 37, 40, 44, 82, 122, 165, 204, 256], S = sea.map(x => n.spot(x, x === 9 || x === 37 ? 4.0 : CROSS.includes(x) ? 3.2 : x === 6 || x === 40 ? 2.6 : -1.6, { tight: x === 9 || x === 37 })); for (let i = 1; i < S.length; i++) n.link(S[i - 1], S[i]);
  const town = [-258, -190, -140, -100, -48, -10, 44, 84, 122, 160, 204, 256], T = town.map(x => n.spot(x, CROSS.includes(x) ? 14.2 : 15.9)); for (let i = 1; i < T.length; i++) n.link(T[i - 1], T[i]);
  CROSS.forEach((x, i) => { const a = n.spot(x, 4.5), b = n.spot(x, 12.5); n.link(S[sea.indexOf(x)], a); n.link(a, b, X[i]); n.link(b, T[town.indexOf(x)]); }); const K = M.corner; n.link(K.C4ne, S[0]); n.link(K.C4se, T[0]); n.link(S.at(-1), K.C5nw); n.link(T.at(-1), K.C5sw); return n;
}
const PI = Math.PI;
/** set pieces: chat on the promenade, benches, the café, people at work */
export function gather(people) {
  const talk = (x, z, n, o) => { const r = n > 2 ? .82 : .7, who = []; for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + x; who.push({ dx: Math.sin(a) * r, dz: Math.cos(a) * r, yaw: a + PI, act: 'talk' }); } people.scene(x, z, who, { chance: .75, from: 7, to: 1, ...o }); };
  for (const [x, z, n] of [[-232, -2.6, 2], [-178, -3, 3], [-122, 15.2, 2], [-88, 17, 4], [-61, -3.2, 2], [-3, -3.6, 3], [19, 16.6, 2], [52, -3.2, 2], [76, 15.8, 3], [93, -1, 2], [138, -2.8, 3], [176, 16.4, 2], [212, 16.2, 3], [236, -2.4, 2]]) talk(x, z, n);
  BENCHES.forEach(([x, z], i) => { const out = i % 3 !== 1, y = out ? PI : 0; people.scene(x, z, [{ dx: -.42, dz: 0, yaw: y, act: 'sit', bench: 1 }, { dx: .42, dz: 0, yaw: y, act: 'sit', maybe: .5, bench: 1 }], { chance: .42, from: 7, to: 24, bench: 1 }); });
  for (const [x, z, y, act] of [[-200, 16.8, PI, 'text'], [-150, -3.6, PI, 'call'], [-66, 16.9, PI, 'text'], [31, 16.9, PI, 'text'], [62, -4.2, PI, 'call'], [118, 16.7, PI, 'text'], [150, -3.9, PI, 'text']]) people.scene(x, z, [{ yaw: y, act, male: act === 'call' ? 1 : undefined }], { chance: .7 });
  const seats = SPOTS.filter(s => s.room === 'cafe' && s.do === 'sit'); seats.forEach((s, i) => { if (i % 3 === 2) return; people.scene(s.x, s.z, [{ yaw: s.yaw, act: 'table', spot: s }], { chance: .62, from: 7, to: 24 }); });
  for (const r of ROOMS) { const s = SPOTS.find(s => s.room === r.id && s.do === 'buy'); if (!s) continue; const x = s.x + Math.sin(s.yaw) * 1.45, z = s.z + Math.cos(s.yaw) * 1.45; people.scene(x, z, [{ yaw: s.yaw + PI, act: 'stand', male: 1, type: r.id === 'cafe' ? 2 : 0 }], { always: 1 }); }
  for (const [x, z, n] of [[-352, 14.6, 3], [-300, 2.4, 2], [-386, 30, 2], [-332.2, 60, 3], [-360, 145, 2], [-572, 2.2, 3], [-520, 14.4, 2], [310, 2.4, 3], [372, 14.6, 4], [430, 2.6, 2], [540, 14.6, 3], [600, 2.4, 2], [474, 70, 3], [560, 145, 3], [640, 156, 2], [-40, 435, 3], [30, 435.4, 4], [66, 449, 2], [774, 744, 2], [796, 748, 3], ...PIERS.map((p, i) => [p, -30 - i * 7, 2])]) talk(x, z, n);
  people.scene(-232, 27.6, [{ yaw: PI / 2, act: 'stand', male: 1, type: 5 }], { always: 1 });
}
