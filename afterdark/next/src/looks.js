// What somebody looks like: a body, a head, something on the head, and the small differences of build, face, skin and cloth that make each one a person of their own.
const pick = (r, a) => a[Math.floor(r() * a.length)], span = (r, a, b) => a + r() * (b - a);
const WHITE = [1, 1, 1], COTTON = [1, .985, .945], ROBE = [COTTON, COTTON, COTTON, COTTON, [.95, .93, .88], [.88, .85, .78], [.72, .79, .88], [.62, .55, .44], [.80, .86, .82], [.46, .50, .55], [.86, .78, .80]];
const KAMEEZ = [[.92, .90, .84], [.66, .58, .46], [.42, .45, .48], [.50, .62, .76], [.36, .30, .24], [.22, .27, .36], [.62, .68, .60], [.80, .74, .62]];
const SHIRT = [[.62, .74, .92], [.95, .95, .95], [.90, .62, .55], [.30, .38, .52], [.72, .72, .66], [.45, .16, .15], [.34, .46, .36], [.12, .13, .15], [.88, .80, .58]];
const SCARF = [[.95, .88, .76], [.78, .30, .20], [.16, .46, .44], [.88, .56, .20], [.86, .80, .68], [.42, .16, .34], [.30, .48, .24], [.66, .20, .26], [.20, .26, .46]];
const DRESS = [[.50, .06, .08], [.04, .30, .22], [.30, .08, .36], [.05, .26, .38], [.62, .30, .06], [.40, .05, .20], [.10, .12, .34], [.30, .34, .10]];
const ABAYA = [WHITE, WHITE, WHITE, [1.15, 1.25, 1.9], [2.1, 1.45, 1.2], [2, 2, 2.05]];
const KUMMA = [WHITE, WHITE, [1, .93, .80], [.86, .92, .98], [.95, .84, .78], [.84, .92, .82]], MUSSAR = [WHITE, [1, .8, .62], [.72, .82, 1], [.98, .66, .60], [.80, .92, .74], [.86, .74, .92]];
// heads and how far each may be darkened: the lighter ones pass for people from all round this sea
const LOCAL = { bearded: [.72, 1.12], goatee: [.70, 1.15], stubble: [.78, 1.35], young: [.66, 1.10], dark: [.8, 1.5], tan: [.50, .82], slim: [.42, .78], grey: [.55, .85], old: [.55, .8], bald: [.42, .62] }, FAIR = { bald: [.8, 1], old: [.85, 1.05], grey: [.85, 1], tan: [.8, 1], slim: [.7, .95], young: [.8, 1.15], dark: [.9, 1.4], stubble: [.9, 1.3] };
const CAPPED = { bearded: 1, goatee: 1 }; // these two were modelled with something on, and need it
/** in the old quarter and at the souq most people wear what their parents wore */
const OLD_MEN = { robe: .66, kameez: .15, shirt: .11, polo: .08 }, OLD_WOMEN = { abaya: .60, dress: .30, cardigan: .05, jacket: .05 };
export const MEN = { robe: .46, kameez: .20, shirt: .19, polo: .15 }, WOMEN = { abaya: .50, dress: .28, cardigan: .12, jacket: .10 }, SPORT = { polo: 1, shirt: 1, cardigan: 1, jacket: 1 };
const choose = (r, o) => { let s = 0; for (const k in o) s += o[k]; s *= r(); for (const k in o) if ((s -= o[k]) <= 0) return k; return Object.keys(o)[0]; };
/** want: {male, body}; near: looks of the people round about, whose faces and clothes are avoided */
export function look(r, cast, want = {}, near = []) {
  const male = want.male ?? (want.body ? want.body in MEN : r() < .62), body = want.body || (() => { let b; for (let i = 0; i < 4; i++) { b = choose(r, want.local ? male ? OLD_MEN : OLD_WOMEN : male ? MEN : WOMEN); if (near.filter(l => l.body === b).length < (want.local ? 7 : 3) || r() < .3) break; } return b; })();
  let options, set; if (male) { set = body === 'robe' || body === 'kameez' ? LOCAL : r() < .6 ? LOCAL : FAIR; options = Object.keys(set).filter(h => (body === 'robe' || body === 'kameez' || !CAPPED[h]) && !(body === 'robe' && h === 'bald')).map(h => [h, 0]); } else options = body === 'abaya' ? [0, 1, 2].map(i => ['hood', i]) : body === 'dress' ? [0, 1, 2].map(i => ['scarf', i]) : body === 'cardigan' ? [['bun', 0]] : [['bob', 0]];
  const uses = ([h, i]) => near.reduce((n, l) => n + (l.head === h && l.alt === i), 0), low = Math.min(...options.map(uses)), [head, alt] = pick(r, options.filter(o => uses(o) === low));
  const cap = !male ? null : body === 'robe' ? CAPPED[head] || r() < .94 || want.local ? r() < .62 ? 'kumma' : 'mussar' : null : body === 'kameez' && (CAPPED[head] || r() < .35) ? r() < .8 ? 'kumma' : 'mussar' : null;
  const fresh = (a, k) => { let c; for (let i = 0; i < 5; i++) { c = pick(r, a); if (c === WHITE || c === COTTON || !near.some(l => l[k] === c)) break; } return c; };
  const dye = body === 'robe' ? fresh(ROBE, 'dye') : body === 'kameez' ? fresh(KAMEEZ, 'dye') : body === 'abaya' ? pick(r, ABAYA) : body === 'dress' ? fresh(DRESS, 'dye') : fresh(SHIRT, 'dye'), hat = cap ? fresh(cap === 'kumma' ? KUMMA : MUSSAR, 'hat') : body === 'abaya' ? dye : fresh(SCARF, 'hat');
  const B = cast[body], H = cast[head], own = alt ? H.alt[alt - 1].tone : H.tone, [d0, d1] = male ? set[head] : body === 'abaya' || body === 'dress' ? [.45, .95] : [.7, 1], d = span(r, d0, d1), warm = span(r, -.05, .05), skin = [d * (1 + warm), d * (1 - .12 * (1 - Math.min(1, d))), d * (1 - warm - .2 * (1 - Math.min(1, d)))], hand = own.map((v, i) => v * skin[i] / B.tone[i]);
  const age = head === 'grey' || head === 'old' || head === 'bald' ? 1 : 0, stout = Math.min(1, r() ** 2.4 * .85 + age * .18 + span(r, 0, .12)), big = male ? 1 : .55;
  const L = { male, body, head, alt, cap, dye, hat, skin, hand, clothGain: body === 'abaya' ? 1 : (body === 'robe' ? .62 : .5) / B.lum, scale: male ? span(r, .945, 1.045) : span(r, .925, 1.02), face: [span(r, -.085, .085) + stout * .03, span(r, -.006, .009) * big, span(r, -.07, .07) * big], form: [stout * .056 * big, stout * .045 + span(r, -.035, .03)] };
  // the thread at a neck and cuff goes with the cloth; the cap or the shawl on the head is one nobody near has on
  // (chosen from their own build, not by the dice that place the crowd)
  // some elders carry a silver khanjar on its belt
  let seed = L.scale * 977 % 1; const mine = () => seed = (seed * 131.7 + .37) % 1; L.braid = body === 'robe' ? dye === COTTON ? pick(mine, [0, 0, 0, 0, 1, 1, 2, 3]) : pick(mine, [0, 1, 1, 4]) : body === 'abaya' ? pick(mine, [5, 5, 6]) : body === 'dress' ? pick(mine, [7, 7, 4, 3]) : 0; if (body === 'robe') L.khanjar = mine() < (head === 'grey' || head === 'old' ? want.local ? .45 : .2 : want.local && head === 'bearded' ? .12 : 0); L.kind = cap ? pick(mine, [0, 1, 2, 3, 4, 5, 6, 7].filter(k => near.length > 6 || !near.some(l => l.cap === cap && l.kind === k))) ?? 0 : 0;
  return L;
}
