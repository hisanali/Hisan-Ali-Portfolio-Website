// Which real shop stands where. Every line was placed from the shop's own map pin, and dressed from customers' photographs of its front where one exists.
// A front that is not in this list is not named: it gets a shutter, or dusty glass, under a blank faded panel, because nothing is known of it.
// building, the way the wall looks, then [position along the wall in block metres, board, bays, { f frame, p pier colour, k kind of opening, up board height, over a second board upstairs, clad }]
/** one switch: set to false and every neighbour's panel goes blank, Bella's and the hotel's stay */
export const NAMED = true;
const T = `300 z+|1 steel|6 core|11 tiles|16 royal;300 x-|-45 palace;301 z+|42 citylock|32 omda|26 aksu
6 z+|-24 marble|-18 sanad 2|-10 zerah;6 x-|-66 falak|-51 barka 1 f=b02a2a;6 x+|-76 tailor;9 x+|-73 dar;9 z-|17 altarzah;9 x-|-72 ocare;8 z+|51 pattern|59 glass|67 batra;11 z+|83.6 rokn 2
2 z-|30 golden 1 k=half;4 z-|38 mawaleh 2|48 sawafi;4 z+|42 vivid;4 x+|1 zameel;1 z+|-2 laundry;302 z+|37 shine|45 pristine;303 x-|29 pak;304 z-|65 fozan;305 z-|91 jazeera
306 z-|55 asadi|73 acc|90 umair;307 z+|85 used;17 *|108 dosari;15 z-|130 jannat;15 z+|121 alrahi 2|132 buildcore;314 x-|66 shari 2;317 x+|21.6 handbread|27.2 lahmeh;7 x+|42 nuts|51 ghazal 1 p=e2761c;7 z+|-50 fajar;311 z-|-20 ls|-8 noh 1 k=bay
12 z+|-74 meat 1;14 z-|-62 amri|-56 fish;26 z+|115 madina|123 afzal|131 pangulf;26 z-|131 solar 1 p=1f7d3c|148 syrian;40 z-|163 keys;40 z+|167 hassan;46 z-|146 crystal 1 k=half;46 z+|135 hudhud;30 *|68 masry
16 z-|35 nizar|22 bahja;16 z+|28 bahri;312 z+|-14 racing;70 x+|133 darbar 2 p=c9cbcb|146 mezza;313 z-|145 maalam 1 k=bay|139 sawda 1 k=roller;44 z+|-160.7 kitchen 2 p=d9b23a|-173 tilal
21 x+|21 dynamic|15 matabikh;308 x+|4.5 total|-2 mamlkah 2 p=e0a81c;34 c-|-174 capital;34 z-|-165 veto 1 k=bay|-160 badr|-155 stoneman;56 x+|14 namal 2|0 murjan 2|-7 elite;101 z+|-251 awami
35 x-|24 touch 1 k=bay;318 x-|-53 khalid 1 k=bay;38 x-|59 arauto 3 k=bay|45.5 amer 2 k=bay;310 x+|59 bakery|54.5 autoglass;31 x+|82 sham 1 k=bay;41 x+|106 zarafi 1 k=bay;55 z+|-136 itifaq 1 k=bay,p=e08a1e|-152 usedac;52 x-|121 zaina|108 gala 2 p=8a2a28;23 z+|-40 ultra 3 k=bay
29 x-|134 volt 1 k=bay;316 z-|-52 redline;60 z-|-29 iron 4 k=bay,p=1c1d1f|-8 mopar 2 k=bay;60 x-|215 gm 1 k=bay;66 z-|-80 refai 1 k=bay;66 x-|226 irfan 1 k=half|232 gear 1 k=half;131 x-|142 alfateh;88 z-|224.8 sport`;
export const REAL = T.split(/[;\n]/).map(s => { const [h, ...l] = s.split('|'), [id, dir] = h.split(' '); return { id: +id, dir, shops: l.map(q => { let [at, key, n = 1, o = ''] = q.split(' '); if (/=/.test(n)) [n, o] = [1, n]; return { at: +at, key, n: +n, ...Object.fromEntries(o.split(',').filter(Boolean).map(x => { const [k, v] = x.split('='); return [k, k === 'p' || k === 'f' ? parseInt(v, 16) : v]; })) }; }) }; });
const DIR = { 'x+': [1, 0], 'x-': [-1, 0], 'z+': [0, 1], 'z-': [0, -1], 'c-': [-.7071, -.7071] }, along = (e, dir) => dir[0] === 'x' ? e.m[1] : e.m[0];
/** the wall of a building that looks the given way, the one nearest to a place along it */
export const wallOf = (L, dir, at) => { if (dir === '*') return L.front; const [x, z] = DIR[dir]; let best = null, bs = 1e9; for (const e of L.edges) { if (e.len < 5 || e.n[0] * x + e.n[1] * z < .8) continue; const s = Math.max(0, Math.abs(along(e, dir) - at) - e.len / 2) - e.len * .01; if (s < bs) { bs = s; best = e; } } return best; };
/** walls that carry a real shop, whether or not our map knows a street before them */
export const realWalls = L => new Set(REAL.filter(q => q.id === L.id).flatMap(q => q.shops.map(s => wallOf(L, q.dir, s.at))));
/** wall colour of each building seen in a photograph */
export const SEEN = { 35: 0xd8d0c3, 318: 0xcdbfa9, 319: 0xcfc3b2, 300: 0xd9ccb2, 301: 0xcfc6b4, 302: 0xd8d2c4, 303: 0xd6c8ac, 305: 0x8a6b62, 307: 0xe0dccf, 311: 0xc99a62, 312: 0xe2d4b4, 313: 0xd2bd92, 6: 0xb9b7b1, 9: 0xb5aea2, 11: 0xcdbd9e, 14: 0xdcc6a2, 16: 0xdedad0, 21: 0xc9c4b8, 23: 0xc6c1b4, 26: 0xdcc3a0, 8: 0xc8cac6, 2: 0xc2bdb1, 4: 0xc6c1b5, 29: 0xd9d2c2, 30: 0xceb48c, 34: 0xdcd9d3, 38: 0xd6cdb6, 40: 0xd5c4a2, 44: 0xe2dbcd, 46: 0xd8c9a8, 52: 0xe3d5b3, 56: 0xe6e3dc, 60: 0x8d8b86, 66: 0xcfc6b2, 70: 0xe3e0d8, 101: 0xd5d3cd, 308: 0xe0dacb, 12: 0xe9e7e1, 55: 0xd9d2c0, 310: 0xb9b0a0, 7: 0xd8caac, 317: 0xe6dac4, 407: 0xe2d9c3, 437: 0xe2d8c2, 447: 0xd6cdbb };
