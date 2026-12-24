// Pitches, formations, clubs. Pitch length runs along z, width along x; lengths in metres.
export const FORMATS = {
  5: { n: 5, len: 40, wid: 22, goal: { w: 3, h: 2 }, box: { d: 6, w: 9 }, small: null, spot: 6, circle: 3, wall: 5, offside: false, kickIn: true, minutes: 2, apron: 3.2, shape: [[0, 0], [-0.75, 0.5], [0.75, 0.5], [0, 1]], name: '5-a-side' },
  7: { n: 7, len: 62, wid: 42, goal: { w: 5, h: 2 }, box: { d: 10, w: 22 }, small: null, spot: 8, circle: 6, wall: 7, offside: false, kickIn: false, minutes: 2, apron: 4, shape: [[-0.5, 0.02], [0.5, 0.02], [-0.8, 0.5], [0, 0.42], [0.8, 0.5], [0, 1]], name: '7-a-side' },
  11: { n: 11, len: 105, wid: 68, goal: { w: 7.32, h: 2.44 }, box: { d: 16.5, w: 40.32 }, small: { d: 5.5, w: 18.32 }, spot: 11, circle: 9.15, wall: 9.15, offside: true, kickIn: false, minutes: 3, apron: 5.5, shape: [[-0.78, 0.06], [-0.27, 0], [0.27, 0], [0.78, 0.06], [-0.4, 0.42], [0, 0.32], [0.4, 0.42], [-0.76, 0.86], [0, 1], [0.76, 0.86]], name: '11-a-side' },
};
const NUM = { 5: [1, 4, 7, 11, 9], 7: [1, 4, 5, 7, 8, 11, 9], 11: [1, 2, 4, 5, 3, 8, 6, 10, 7, 9, 11] };
export const numbers = n => NUM[n];
export function pitch(size) {
  const f = FORMATS[size], L = f.len / 2, W = f.wid / 2, G = { x: 0, w: f.goal.w, h: f.goal.h, post: 0.06, depth: size === 11 ? 2 : 1.2 };
  return { ...f, size, L, W, goals: [{ ...G, z: L }, { ...G, z: -L }], field: { x: W + f.apron, back: -L - f.apron - 1, front: L + f.apron + 1 } };
}
// Fictional clubs. pattern: 0 plain, 1 stripes, 2 hoops, 3 sash, 4 halves, 5 chest band. Skill 0..1.
const club = (id, name, short, pattern, shirt, second, trim, shorts, socks, num, away, skill, squad) => ({ id, name, short, kit: { pattern, shirt, second, trim, shorts, socks, num }, away, skill, squad: squad.split(' ') });
export const CLUBS = [
  club('harbour', 'Harbour Town', 'HAR', 0, '#06686f', '#045057', '#f05c46', '#eceeec', '#06686f', '#f4f6f2', { pattern: 0, shirt: '#eceeec', second: '#dfe3e0', trim: '#06686f', shorts: '#06686f', socks: '#eceeec', num: '#0b3a40' }, 0.72, 'Okoro Lindqvist Marsh Tanaka Ferreira Haddad Novak Osei Reyes Calder Duarte'),
  club('cedar', 'Cedar Park', 'CED', 1, '#a3182b', '#f1efe9', '#1d1d22', '#1d1d22', '#a3182b', '#16161a', { pattern: 0, shirt: '#f3c64a', second: '#e7b536', trim: '#1d1d22', shorts: '#1d1d22', socks: '#f3c64a', num: '#1d1d22' }, 0.76, 'Brandt Mensah Kowal Silva Amrani Whitlock Petrov Diallo Moreau Castel Yilmaz'),
  club('quarry', 'Quarry United', 'QUA', 4, '#1c3f94', '#101d45', '#f2f2f0', '#f2f2f0', '#1c3f94', '#ffffff', { pattern: 0, shirt: '#f2f2f0', second: '#e2e4ea', trim: '#1c3f94', shorts: '#1c3f94', socks: '#f2f2f0', num: '#1c3f94' }, 0.66, 'Hale Adeyemi Rossi Bakker Zidane-Roy Kimura Vance Toure Aldana Fisk Mirza'),
  club('saltway', 'Saltway', 'SAL', 2, '#1f7a45', '#f4f4ef', '#0f3d24', '#f4f4ef', '#1f7a45', '#0f2417', { pattern: 0, shirt: '#2b2b33', second: '#23232a', trim: '#7ad19b', shorts: '#2b2b33', socks: '#2b2b33', num: '#c9f2d7' }, 0.62, 'Penrose Ibe Larsson Costa Rahman Dunne Vidal Sarr Keller Onuoha Frey'),
  club('lantern', 'Lantern Athletic', 'LAN', 3, '#f2a21b', '#1b1b1f', '#1b1b1f', '#1b1b1f', '#f2a21b', '#1b1b1f', { pattern: 3, shirt: '#e9e9e4', second: '#f2a21b', trim: '#1b1b1f', shorts: '#e9e9e4', socks: '#1b1b1f', num: '#1b1b1f' }, 0.7, 'Abara Holm Quill Santos Nakata Ferris Bello Lange Ortega Musa Winter'),
  club('highfield', 'Highfield Rovers', 'HIG', 5, '#7fb8e6', '#ffffff', '#12304e', '#12304e', '#7fb8e6', '#12304e', { pattern: 5, shirt: '#7a1f3d', second: '#e9b9c8', trim: '#ffffff', shorts: '#7a1f3d', socks: '#7a1f3d', num: '#ffffff' }, 0.8, 'Rowe Danso Eriksen Pinto Salah-Din Moss Janssen Traore Ricci Boateng Hart'),
  club('mill', 'Millbrook', 'MIL', 0, '#efefea', '#dcdcd6', '#5b2d8e', '#5b2d8e', '#efefea', '#5b2d8e', { pattern: 0, shirt: '#5b2d8e', second: '#4a2375', trim: '#efefea', shorts: '#efefea', socks: '#5b2d8e', num: '#ffffff' }, 0.58, 'Cobb Nwosu Berg Alves Farouk Doyle Ito Kante Marchetti Owusu Lund'),
  club('sol', 'Sol Bay', 'SOL', 1, '#1d1d24', '#e2572b', '#f7e3c4', '#1d1d24', '#e2572b', '#f7f2e8', { pattern: 0, shirt: '#f7e3c4', second: '#eed4ad', trim: '#e2572b', shorts: '#e2572b', socks: '#f7e3c4', num: '#1d1d24' }, 0.78, 'Vega Addo Strand Monteiro Hosseini Pike Sokolov Camara Esposito Asante Ruiz'),
];
export const KEEPER_KITS = [{ pattern: 0, shirt: '#c9dc2f', second: '#aebf22', trim: '#20232a', shorts: '#20232a', socks: '#c9dc2f', num: '#20232a' }, { pattern: 0, shirt: '#e8743b', second: '#cf6330', trim: '#20232a', shorts: '#e8743b', socks: '#e8743b', num: '#20232a' }];
const lum = h => { const n = parseInt(h.slice(1), 16), a = [n >> 16, n >> 8 & 255, n & 255]; return a; };
export const clash = (a, b) => { const p = lum(a), q = lum(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
// The away side changes when the shirts are too close to tell apart.
export function kits(home, away) { const h = home.kit, near = k => Math.min(clash(h.shirt, k.shirt), h.pattern ? clash(h.second, k.shirt) * 1.3 : 999); return [h, near(away.kit) < 150 && near(away.away) > near(away.kit) ? away.away : away.kit]; }
// Levels apply to the computer's side against a player. hold: how often your tackle beats them. win: extra on theirs. keep and reach: goalkeeper. bold: shooting. quick: how readily they pass when closed down.
export const LEVELS = { easy: { skill: 0.35, react: 1.45, press: 0.55, hold: 0.95, win: -0.05, keep: 1.35, reach: 0.92, bold: 1.15, quick: 1 }, medium: { skill: 0.62, react: 1.05, press: 0.85, hold: 0.62, win: 0.12, keep: 0.9, reach: 1.02, bold: 1.5, quick: 0.8 }, hard: { skill: 0.92, react: 0.8, press: 1, hold: 0.42, win: 0.28, keep: 0.6, reach: 1.15, bold: 1.8, quick: 0.65 } };
