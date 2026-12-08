/* Harf demo app: lessons (trace, match, listen), XP, streak, league, stickers and a parent area.
   Everything runs in the page. Nothing is sent anywhere. */
(() => {
'use strict';
const { ART, mascot, avatar, qr, pic } = window.HarfArt;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => RM.matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const use = id => `<svg aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
const ic = id => `<svg class="ic" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
const starRow = (n, max = 3) => Array.from({ length: max }, (_, i) => use(i < n ? 'c-star' : 'c-star-off')).join('');
const arS = (t, extra = '') => `<span class="ar ${extra}" lang="ar" dir="rtl">${t}</span>`;

/* ---------------- content ---------------- */
const BODY = 'M238 128 C244 170 232 198 196 198 L104 198 C74 198 58 184 60 146';
const LETTERS = {
  alif: { g: 'ا', name: 'Alif', sound: 'a, as in “apple”', say: 'ألف', word: { ar: 'أرنب', tr: 'arnab', en: 'rabbit', art: 'rabbit' }, strokes: [{ d: 'M152 50 C147 104 147 150 150 198' }] },
  baa: { g: 'ب', name: 'Baa', sound: 'b, as in “ball”', say: 'باء', word: { ar: 'بطة', tr: 'batta', en: 'duck', art: 'duck' }, strokes: [{ d: BODY }, { dot: [150, 242] }] },
  taa: { g: 'ت', name: 'Taa', sound: 't, as in “tent”', say: 'تاء', word: { ar: 'تفاحة', tr: 'tuffaha', en: 'apple', art: 'apple' }, strokes: [{ d: BODY }, { dot: [170, 150] }, { dot: [130, 150] }] },
  thaa: { g: 'ث', name: 'Thaa', sound: 'th, as in “three”', say: 'ثاء', word: { ar: 'ثلاثة', tr: 'thalatha', en: 'three', art: 'n3' }, strokes: [{ d: BODY }, { dot: [170, 154] }, { dot: [130, 154] }, { dot: [150, 116] }] },
  noon: { g: 'ن', name: 'Noon', sound: 'n, as in “nest”', say: 'نون', word: { ar: 'نحلة', tr: 'nahla', en: 'bee', art: 'bee' }, strokes: [{ d: 'M230 116 C244 196 206 236 150 236 C96 236 58 204 68 136' }, { dot: [150, 146] }] }
};
const SOON = [['ج', 'Jeem'], ['ح', 'Haa'], ['خ', 'Khaa']];
const W = {
  animals: [['cat', 'قطة', 'qitta'], ['duck', 'بطة', 'batta'], ['camel', 'جمل', 'jamal'], ['fish', 'سمكة', 'samaka'], ['turtle', 'سلحفاة', 'sulhafa'], ['rabbit', 'أرنب', 'arnab'], ['bee', 'نحلة', 'nahla']],
  fruit: [['apple', 'تفاحة', 'tuffaha'], ['banana', 'موزة', 'mawza'], ['dates', 'تمر', 'tamr'], ['orange', 'برتقالة', 'burtuqala'], ['grapes', 'عنب', 'inab'], ['watermelon', 'بطيخ', 'battikh']],
  colours: [['red', 'أحمر', 'ahmar'], ['blue', 'أزرق', 'azraq'], ['green', 'أخضر', 'akhdar'], ['yellow', 'أصفر', 'asfar'], ['purple', 'بنفسجي', 'banafsaji']],
  numbers: [['one', 'واحد', 'wahid', 'n1'], ['two', 'اثنان', 'ithnan', 'n2'], ['three', 'ثلاثة', 'thalatha', 'n3'], ['four', 'أربعة', 'arbaa', 'n4'], ['five', 'خمسة', 'khamsa', 'n5']]
};
const items = set => W[set].map(([en, ar, tr, art]) => ({ k: art || en, en, ar, tr, art: art || en }));
const TOPICS = [['animals', 'Animals'], ['fruit', 'Fruit'], ['colours', 'Colours'], ['numbers', 'Numbers']];

const UNITS = [
  { n: 'Unit 1', title: 'First letters', ar: 'أ ب ت', c: 'var(--sky)', l: 'var(--sky-lip)', scen: [['palm', -128, 40, 108], ['camel', 318, 250, 104], ['cloud', -120, 400, 96], ['dhow', 316, 520, 100]] },
  { n: 'Unit 2', title: 'Words around me', ar: 'كلمات', c: 'var(--grass)', l: 'var(--grass-lip)', scen: [['fort', 318, 30, 110], ['turtle', -124, 230, 100], ['cloud', 322, 420, 92], ['palm', -126, 480, 104]] },
  { n: 'Unit 3', title: 'Short sentences', ar: 'جمل', locked: true }
];
const PATH = [
  { u: 0, t: 'trace', L: 'alif', title: 'Trace Alif' },
  { u: 0, t: 'match', set: 'animals', title: 'Animal match' },
  { u: 0, t: 'trace', L: 'baa', title: 'Trace Baa' },
  { u: 0, t: 'listen', set: 'animals', lang: 'ar', title: 'Listen: animals' },
  { u: 0, t: 'chest', title: 'Treasure chest' },
  { u: 0, t: 'trace', L: 'taa', title: 'Trace Taa' },
  { u: 1, t: 'match', set: 'fruit', title: 'Fruit match' },
  { u: 1, t: 'listen', set: 'colours', lang: 'ar', title: 'Listen: colours' },
  { u: 1, t: 'trace', L: 'thaa', title: 'Trace Thaa' },
  { u: 1, t: 'trace', L: 'noon', title: 'Trace Noon' },
  { u: 1, t: 'listen', set: 'numbers', lang: 'ar', title: 'Listen: numbers' },
  { u: 1, t: 'trophy', title: 'Unit 2 review' }
];
const TYPE = {
  trace: { ic: 'c-trace', label: 'Tracing', about: 'Trace the letter with your finger, then find it by its sound.' },
  match: { ic: 'c-match', label: 'Matching', about: 'Pair each picture with its word in Arabic and English.' },
  listen: { ic: 'c-listen', label: 'Listening', about: 'Listen to a word and tap the right picture. Five questions.' },
  chest: { ic: 'c-chest', label: 'Bonus', about: 'A treasure chest for reaching this far. Open it for bonus XP and a sticker.' },
  trophy: { ic: 'c-trophy', label: 'Review', about: 'A little bit of everything from this unit: trace, match and listen.' }
};
const KIDS = {
  layla: { n: 'Layla', age: 7, a: { c: '#FFB4A2', e: 'bunny', bg: '#FFE2DC' } },
  yousef: { n: 'Yousef', age: 5, a: { c: '#7CC8F8', e: 'bear', bg: '#D9EFFF' } }
};
const LEAGUE = [
  { n: 'Maryam', xp: 212, a: { c: '#F6A04D', e: 'cat', bg: '#FFF1C4' } },
  { n: 'Zayd', xp: 188, a: { c: '#7AD86B', e: 'frog', bg: '#DDF5D6' }, f: 1 },
  { n: 'Hessa', xp: 164, a: { c: '#C9B5FF', e: 'bunny', bg: '#EEE7FF' } },
  { n: 'Omar', xp: 131, a: { c: '#E7AE6E', e: 'horn', bg: '#FFF1C4' } },
  { n: 'Lina', xp: 120, a: { c: '#FF8FB1', e: 'cat', bg: '#FFE2EC' }, f: 1 },
  { n: 'Adam', xp: 74, a: { c: '#D98A43', e: 'tuft', bg: '#FFE9D2' }, f: 1 },
  { n: 'Reem', xp: 61, a: { c: '#7CC8F8', e: 'bunny', bg: '#D9EFFF' } },
  { n: 'Sami', xp: 47, a: { c: '#9FD993', e: 'bear', bg: '#E8F8E3' } },
  { n: 'Noor', xp: 30, a: { c: '#FFD23F', e: 'tuft', bg: '#FFF6D8' } }
];
const STK = [
  ['saqoor', 'Saqoor', 'صقر', 'Say hello to Saqoor'], ['camel', 'Camel', 'جمل', 'Finish your first lesson'], ['palm', 'Date palm', 'نخلة', 'Keep a 3-day streak'],
  ['fish', 'Fish', 'سمكة', 'Play a practice game'], ['turtle', 'Turtle', 'سلحفاة', 'Keep a 5-day streak'], ['star', 'Gold star', 'نجمة', 'Get 3 stars tracing a letter'],
  ['lantern', 'Lantern', 'فانوس', 'Match every pair with no mistakes'], ['dallah', 'Coffee pot', 'دلة', 'Get every answer right in a listening lesson'], ['oryx', 'Oryx', 'مها', 'Open the treasure chest'],
  ['moon', 'Moon', 'قمر', 'Reach your daily goal'], ['shell', 'Shell', 'صدفة', 'Play 3 practice games'], ['kite', 'Kite', 'طائرة ورقية', 'Cheer for a friend in the league'],
  ['rainbow', 'Rainbow', 'قوس قزح', 'Trace, match and listen in one day'], ['dhow', 'Dhow', 'سفينة', 'Earn 500 XP in total'], ['fort', 'Fort', 'قلعة', 'Finish Unit 1'], ['bee', 'Bee', 'نحلة', 'Finish Unit 2']
].map(([k, n, ar, how], i) => ({ k, n, ar, how, r: [-6, 4, -3, 7, -5, 3, 6, -4][i % 8] }));
const GOAL = 40;
const WEEK_SAMPLE = [14, 18, 9, 22, 16, 12, 20];
const YOUSEF = { min: [8, 10, 0, 12, 9, 6, 0], xp: 210, streak: 2, lessons: 9, acc: 81, letters: ['alif', 'baa'], words: 14 };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ---------------- state ---------------- */
const KEY = 'harf:v1';
const pad2 = n => String(n).padStart(2, '0');
const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); };
const freshToday = () => ({ day: dayStr(), xp: 0, min: 0, traces: 0, lessons: 0, types: {}, three: 0, q: {} });
const seed = () => ({
  v: 1, signed: false, kid: 'layla', xp: 340, weekXp: 85, streak: 4, lastDay: addDays(-1),
  active: [addDays(-6), addDays(-4), addDays(-3), addDays(-2), addDays(-1)], today: freshToday(),
  done: { 0: 3, 1: 2 }, stk: { saqoor: 1, camel: 1, palm: 1 }, seen: { saqoor: 1, camel: 1, palm: 1 },
  stats: { letters: { alif: 3 }, matched: 8, heard: 6, practice: 0, cheered: {} },
  settings: { sound: true, limit: 20, breaks: true, bedtime: true, bedAt: '19:30', days: [1, 1, 1, 1, 1, 0, 1], report: false },
  plan: 'free'
});
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
if (!S || S.v !== 1) S = seed();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage is optional */ } };
function rollDay() {
  const t = dayStr();
  if (S.today.day !== t) S.today = freshToday();
  if (S.lastDay !== t && S.lastDay !== addDays(-1)) S.streak = 0;
}
rollDay();
const kid = () => KIDS[S.kid] || KIDS.layla;
const level = () => ({ lv: Math.floor(S.xp / 100) + 1, into: S.xp % 100 });
const nodeUnlocked = i => i === 0 || S.done[i - 1] != null;
const currentNode = () => PATH.findIndex((_, i) => S.done[i] == null && nodeUnlocked(i));

/* ---------------- sound & speech ---------------- */
let AC = null;
function sfx(kind) {
  if (!S.settings.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const seq = { ok: [[660, .09], [990, .14]], bad: [[220, .12], [170, .18]], done: [[523, .1], [659, .1], [784, .1], [1046, .26]], tap: [[520, .05]], star: [[880, .08], [1320, .12]], chest: [[392, .08], [523, .08], [659, .08], [784, .08], [1046, .3]] }[kind] || [[440, .06]];
    let t = AC.currentTime;
    for (const [f, d] of seq) {
      const os = AC.createOscillator(), g = AC.createGain();
      os.type = kind === 'bad' ? 'square' : 'triangle';
      os.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(kind === 'bad' ? .05 : .12, t + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      os.connect(g).connect(AC.destination);
      os.start(t); os.stop(t + d + .02);
      t += d * .9;
    }
  } catch (e) { /* audio is optional */ }
}
const SP = { ok: 'speechSynthesis' in window, voices: [] };
function loadVoices() { try { SP.voices = speechSynthesis.getVoices() || []; } catch (e) { SP.voices = []; } }
if (SP.ok) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { /* old browsers */ } }
const voiceFor = lang => SP.voices.find(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
const canSpeak = lang => SP.ok && !!voiceFor(lang);
function speak(text, lang, slow, el) {
  if (!canSpeak(lang)) return false;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voiceFor(lang); u.lang = u.voice.lang; u.rate = slow ? .55 : .85; u.pitch = 1.1;
    if (el) { el.classList.add('talking'); u.onend = u.onerror = () => el.classList.remove('talking'); }
    speechSynthesis.speak(u);
    return true;
  } catch (e) { return false; }
}
const hush = () => { try { SP.ok && speechSynthesis.cancel(); } catch (e) { /* ignore */ } };

/* ---------------- confetti ---------------- */
const fx = $('#fx'); const fxc = fx.getContext && fx.getContext('2d');
let parts = [], fxOn = false;
function confetti(n = 140, ox, oy) {
  if (reduced() || !fxc) return;
  const r = $('#app').getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  fx.width = r.width * dpr; fx.height = r.height * dpr; fxc.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#36A9F4', '#FFC93C', '#5BC94B', '#FF6F5B', '#9B7BF4', '#fff'];
  const x0 = ox ?? r.width / 2, y0 = oy ?? r.height * .35;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
    parts.push({ x: x0, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: 6 + Math.random() * 7, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length], life: 90 + Math.random() * 50, round: Math.random() < .3 });
  }
  if (!fxOn) { fxOn = true; requestAnimationFrame(fxLoop); }
}
function fxLoop() {
  fxc.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts) {
    p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
    fxc.save(); fxc.globalAlpha = Math.min(1, p.life / 30); fxc.translate(p.x, p.y); fxc.rotate(p.r); fxc.fillStyle = p.c;
    if (p.round) { fxc.beginPath(); fxc.arc(0, 0, p.w / 2.4, 0, 7); fxc.fill(); } else fxc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    fxc.restore();
  }
  if (parts.length) requestAnimationFrame(fxLoop); else { fxOn = false; fxc.clearRect(0, 0, fx.width, fx.height); }
}

/* ---------------- toasts & mascot ---------------- */
function toast(msg, icon = 'c-star') {
  const t = document.createElement('div');
  t.className = 'toast'; t.innerHTML = `${use(icon)}<span>${msg}</span>`;
  $('#toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3400);
}
function react(el, mood, ms = 1100) {
  const m = el && (el.matches('.mascot') ? el : $('.mascot', el));
  if (!m) return;
  m.classList.remove('is-happy', 'is-oops', 'is-cheer', 'is-think', 'is-wave');
  void m.getBoundingClientRect();
  m.classList.add('is-' + mood);
  clearTimeout(m._t); if (ms) m._t = setTimeout(() => m.classList.remove('is-' + mood), ms);
}
const PRAISE = [['Great job!', 'أحسنت!'], ['Super!', 'ممتاز!'], ['You did it!', 'رائع!'], ['Brilliant!', 'جميل!']];

/* ---------------- layers: dialogs that trap focus ---------------- */
const stack = [];
const shellParts = () => [$('#top'), $('#nav'), $('#main'), $('#rail'), $('.tdb')].filter(Boolean);
function syncInert() {
  const top = stack[stack.length - 1];
  shellParts().forEach(el => { el.inert = !!top; });
  ['#welcome', '#lesson', '#sheet'].forEach(id => { const el = $(id); el.inert = !!top && top.el !== el && !el.hidden; });
}
function openLayer(el, opts = {}) {
  const prev = document.activeElement;
  el.hidden = false; void el.offsetWidth; el.classList.add('is-open');
  stack.push({ el, prev, opts });
  syncInert();
  const f = opts.focus ? $(opts.focus, el) : $('[data-autofocus]', el) || $('button, [href], input, select, [tabindex="0"]', el);
  setTimeout(() => f && f.focus({ preventScroll: true }), 60);
}
function closeLayer(el) {
  const i = stack.findIndex(s => s.el === el); if (i < 0) return;
  const [{ prev, opts }] = stack.splice(i, 1);
  el.classList.remove('is-open');
  setTimeout(() => { if (!el.classList.contains('is-open')) el.hidden = true; }, reduced() ? 0 : 420);
  syncInert();
  if (opts.onClose) opts.onClose();
  const target = opts.returnTo ? opts.returnTo() : prev;
  if (target && document.contains(target) && !target.closest('[inert]')) target.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  const top = stack[stack.length - 1]; if (!top) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (top.el.id === 'sheet') closeLayer(top.el);
    else if (top.el.id === 'lesson') askQuit();
    return;
  }
  if (e.key !== 'Tab') return;
  const f = $$('button:not([disabled]), [href], input:not([disabled]), select, [tabindex="0"]', top.el).filter(x => x.getClientRects().length && !x.closest('[hidden],[inert]'));
  if (!f.length) return;
  const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === a || !top.el.contains(document.activeElement))) { e.preventDefault(); z.focus(); }
  else if (!e.shiftKey && (document.activeElement === z || !top.el.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
});

const sheet = $('#sheet'), sheetPanel = $('#sheetPanel');
function openSheet(html, opts = {}) {
  sheetPanel.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="icon-btn sheet-x" data-close aria-label="Close">${ic('i-x')}</button>${html}`;
  if (!$('#sheetH', sheetPanel)) sheetPanel.removeAttribute('aria-labelledby'); else sheetPanel.setAttribute('aria-labelledby', 'sheetH');
  if (stack.some(s => s.el === sheet)) { const f = $('[data-autofocus]', sheetPanel) || $('button', sheetPanel); f && f.focus(); return; }
  openLayer(sheet, opts);
}
const closeSheet = () => closeLayer(sheet);

/* ---------------- tabs ---------------- */
const TABS = ['learn', 'practice', 'board', 'rewards', 'parents'];
const TITLES = { learn: 'Learn', practice: 'Practice', board: 'League', rewards: 'Rewards', parents: 'Parent area' };
let tab = 'learn';
function setTab(t, focus) {
  if (!TABS.includes(t)) t = 'learn';
  const from = TABS.indexOf(tab), to = TABS.indexOf(t);
  if (tab === 'parents' && t !== 'parents') lockParents();
  tab = t;
  $$('.nav-btn').forEach(b => b.dataset.tab === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  TABS.forEach(n => {
    const s = $('#t-' + n), on = n === t;
    s.hidden = !on;
    if (on) { s.classList.toggle('from-left', to < from); s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }
  });
  $('#topTitle').textContent = TITLES[t];
  $('#main').scrollTop = 0;
  try { history.replaceState(null, '', '#' + t); } catch (e) { /* file urls */ }
  if (t === 'rewards') { S.seen = { ...S.stk }; save(); renderNavDot(); setTimeout(renderRewards, 1600); }
  if (t === 'parents') $('#holdBtn').focus({ preventScroll: true });
  else if (focus) $('#t-' + t + ' h2').setAttribute('tabindex', '-1'), $('#t-' + t + ' h2').focus({ preventScroll: true });
}

/* ---------------- rendering ---------------- */
function renderTop() {
  $('#streakN').textContent = S.streak;
  $('#xpN').textContent = S.xp;
  $('#pStreak use').setAttribute('href', S.lastDay === dayStr() ? '#c-flame' : (S.streak ? '#c-flame' : '#c-flame-off'));
  $('#meBtn').innerHTML = avatar(kid().a);
  const sb = $('#soundBtn'); sb.setAttribute('aria-pressed', String(!!S.settings.sound)); $('use', sb).setAttribute('href', S.settings.sound ? '#i-vol' : '#i-mute');
  const g = Math.min(GOAL, S.today.xp);
  $('#goalBar i').style.width = (g / GOAL * 100) + '%'; $('#goalBar').setAttribute('aria-valuenow', g);
  $('#goalTxt').textContent = `${g}/${GOAL} XP`;
}
function bump(id) { const el = $(id); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

function helloText() {
  const c = currentNode(), k = kid().n;
  if (c < 0) return `Wow, ${k}! You finished every lesson. Practice to keep your streak!<small>${arS('ممتاز!')} Excellent!</small>`;
  const n = PATH[c];
  if (S.today.xp >= GOAL) return `Daily goal done, ${k}! Want one more?<small>Next: ${n.title}</small>`;
  return `Marhaba ${k}! Ready for “${n.title}”?<small>${arS('يلا!')} Let’s go: tap the glowing circle.</small>`;
}
function renderLearn() {
  $('#helloMascot').innerHTML = $('#helloMascot').innerHTML || mascot();
  $('#helloTxt').innerHTML = helloText();
  const cur = currentNode();
  let html = '';
  UNITS.forEach((u, ui) => {
    const nodes = PATH.map((p, i) => ({ ...p, i })).filter(p => p.u === ui);
    const done = nodes.filter(p => S.done[p.i] != null).length;
    if (u.locked) {
      const open = PATH.every((_, i) => S.done[i] != null);
      html += `<div class="unit ${open ? '' : 'locked'}"><div class="unit-b"><div><p class="u-n">${u.n}</p><h3>${u.title}</h3><p class="u-prog">${open ? 'Coming soon in the full app' : 'Finish Unit 2 to open'}</p></div>${arS(u.ar)}</div></div>`;
      return;
    }
    const H = 60 + (nodes.length - 1) * 118 + 70;
    const pos = nodes.map((p, k) => ({ x: Math.round(150 + 78 * Math.sin(k * .95 + ui * 1.6)), y: 50 + k * 118 }));
    let segs = '';
    for (let k = 1; k < pos.length; k++) {
      const a = pos[k - 1], b = pos[k], on = nodeUnlocked(nodes[k].i);
      const d = `M${a.x} ${a.y} C${a.x} ${a.y + 59} ${b.x} ${b.y - 59} ${b.x} ${b.y}`;
      segs += `<path class="seg ${on ? 'on' : ''}" d="${d}"/><path class="seg-d" d="${d}"/>`;
    }
    if (ui > 0) { const a = { x: 150, y: -40 }, b = pos[0]; segs = `<path class="seg ${nodeUnlocked(nodes[0].i) ? 'on' : ''}" d="M${a.x} ${a.y} C150 0 ${b.x} ${b.y - 40} ${b.x} ${b.y}"/>` + segs; }
    let nodesHtml = '';
    nodes.forEach((p, k) => {
      const { x, y } = pos[k], st = S.done[p.i], lk = !nodeUnlocked(p.i), isCur = p.i === cur;
      const inner = p.t === 'trace' ? `<span class="glyph" lang="ar">${LETTERS[p.L].g}</span>` : `<svg class="nico" aria-hidden="true"><use href="#${TYPE[p.t].ic}"/></svg>`;
      const label = `${p.title}. ${lk ? 'Locked' : st != null ? `Done, ${st} of 3 stars` : 'Ready to start'}`;
      nodesHtml += `<button class="node t-${p.t} ${lk ? 'is-locked' : ''} ${isCur ? 'is-current' : ''}" style="left:${x}px;top:${y}px" data-node="${p.i}" aria-label="${esc(label)}">${inner}${lk ? `<span class="lock">${ic('i-lock')}</span>` : ''}${st != null && p.t !== 'chest' ? `<span class="stars" aria-hidden="true">${starRow(st)}</span>` : ''}</button>`;
      if (isCur) {
        nodesHtml += `<span class="start-tag" style="left:${x}px;top:${y + 50}px" aria-hidden="true">${S.done[p.i] == null ? 'START' : 'AGAIN'}</span>`;
        const mx = x > 150 ? x - 128 : x + 40;
        nodesHtml += `<button class="map-mascot" style="left:${mx}px;top:${y - 50}px" data-act="poke" aria-label="Saqoor the falcon. Tap for a cheer">${mascot()}</button>`;
      }
    });
    const scen = (u.scen || []).map(([k, x, y, s]) => `<svg class="scenery" viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px" aria-hidden="true">${ART[k]}</svg>`).join('');
    html += `<div class="unit" style="--uc:${u.c};--ul:${u.l}"><div class="unit-b"><div><p class="u-n">${u.n}</p><h3>${u.title}</h3><p class="u-prog">${done} of ${nodes.length} done</p></div>${arS(u.ar)}</div>
      <div class="map" style="height:${H}px">${scen}<svg class="map-svg" width="300" height="${H}" viewBox="0 0 300 ${H}" aria-hidden="true">${segs}</svg>${nodesHtml}</div></div>`;
  });
  $('#units').innerHTML = html;
  $('#learnParent').innerHTML = parentCard();
}

function questList() {
  const t = S.today;
  return [
    { k: 'xp', ic: 'c-gem', n: `Earn ${GOAL} XP`, v: Math.min(GOAL, t.xp), max: GOAL, c: '' },
    { k: 'tr', ic: 'c-trace-q', n: 'Trace 2 letters', v: Math.min(2, t.traces), max: 2, c: 'sky' },
    { k: 'st', ic: 'c-star', n: 'Get 3 stars in a lesson', v: Math.min(1, t.three), max: 1, c: 'sun' }
  ];
}
function questsHtml() {
  return questList().map(q => `<div class="quest ${q.v >= q.max ? 'done' : ''}"><span class="q-ic">${q.ic === 'c-trace-q' ? `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#36A9F4"/><use href="#c-trace" x="4" y="4" width="24" height="24"/></svg>` : use(q.ic)}</span><div><b>${q.n}</b><div class="bar ${q.c}" role="progressbar" aria-label="${esc(q.n)}" aria-valuemin="0" aria-valuemax="${q.max}" aria-valuenow="${q.v}"><i style="width:${q.v / q.max * 100}%"></i></div></div><span class="q-n">${q.v >= q.max ? '+10 XP ✓' : `${q.v}/${q.max}`}</span></div>`).join('');
}

let mTopic = 'animals', lTopic = 'animals', lLang = 'ar';
function renderPractice() {
  $('#questsMain').innerHTML = questsHtml();
  $('#letterPick').innerHTML = Object.entries(LETTERS).map(([k, L]) => { const s = S.stats.letters[k] || 0; return `<button class="lt" data-trace="${k}" aria-label="Trace ${L.name}${s ? `, best ${s} stars` : ''}"><span lang="ar">${L.g}</span>${s ? `<span class="lt-s" aria-hidden="true">${starRow(s)}</span>` : ''}</button>`; }).join('')
    + SOON.map(([g, n]) => `<button class="lt" aria-disabled="true" data-soon="${n}" aria-label="${n}, coming in Unit 3"><span lang="ar">${g}</span></button>`).join('');
  $('#matchTopic').innerHTML = TOPICS.map(([k, n]) => `<button class="chip" data-mtopic="${k}" aria-pressed="${k === mTopic}">${n}</button>`).join('');
  $('#listenTopic').innerHTML = TOPICS.map(([k, n]) => `<button class="chip" data-ltopic="${k}" aria-pressed="${k === lTopic}">${n}</button>`).join('');
  $('#listenLang').innerHTML = [['ar', 'In Arabic'], ['en', 'In English']].map(([k, n]) => `<button class="chip" data-llang="${k}" aria-pressed="${k === lLang}">${n}</button>`).join('');
}

/* league */
const bumpXp = {}; let lbView = 'league', lastRank = null;
function leagueList(view = lbView) {
  const me = { n: kid().n, xp: S.weekXp, a: kid().a, me: true };
  const base = LEAGUE.filter(k => view === 'league' || k.f).map(k => ({ ...k, xp: k.xp + (bumpXp[k.n] || 0) }));
  return base.concat(me).sort((a, b) => b.xp - a.xp || (a.me ? -1 : 1));
}
function myRank() { return leagueList('league').findIndex(k => k.me) + 1; }
function renderBoard() {
  const L = leagueList();
  const pod = [L[1], L[0], L[2]].map((k, i) => k ? `<div class="pod p${[2, 1, 3][i]}"><span class="av">${avatar(k.a)}</span><b>${esc(k.n)}${k.me ? ' (you)' : ''}</b><small>${k.xp} XP</small><span class="step" aria-hidden="true">${[2, 1, 3][i]}</span></div>` : '<div></div>').join('');
  $('#podium').innerHTML = pod;
  $('#rows').innerHTML = L.map((k, i) => `<li class="row ${k.me ? 'me-row' : ''}"><span class="rk">${i + 1}</span><span class="av">${avatar(k.a)}</span><span><b>${esc(k.n)}${k.me ? ' (you)' : ''}</b><small>${k.me ? `${kid().age} years · Level ${level().lv}` : `Level ${Math.floor((k.xp + 180) / 100)}`}</small></span><span class="xp">${k.xp} XP</span>${k.me ? '<span aria-hidden="true"></span>' : `<button class="cheer" data-cheer="${esc(k.n)}" aria-pressed="${!!S.stats.cheered[k.n]}" aria-label="Cheer for ${esc(k.n)}">${ic('i-heart')}</button>`}</li>${lbView === 'league' && i === 2 ? '<li class="zone" aria-hidden="true">Move-up zone</li>' : ''}`).join('');
  const now = new Date(), end = new Date(now); end.setDate(now.getDate() + (7 - now.getDay())); end.setHours(0, 0, 0, 0);
  const ms = end - now, d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  $('#leagueTimer').textContent = d ? `${d}d ${h}h` : `${h}h ${m}m`;
}

/* rewards */
function renderRewards() {
  const got = STK.filter(s => S.stk[s.k]).length;
  $('#stkCount').textContent = `${got} of ${STK.length}`;
  $('#stickers').innerHTML = STK.map(s => S.stk[s.k]
    ? `<button class="stk has ${S.seen[s.k] ? '' : 'peel'}" style="--r:${s.r}deg" data-stk="${s.k}" aria-label="${s.n} sticker${S.seen[s.k] ? '' : ', new'}">${pic(s.k)}${S.seen[s.k] ? '' : '<span class="new" aria-hidden="true">NEW</span>'}</button>`
    : `<div class="stk no" role="img" aria-label="Locked sticker. ${esc(s.how)}">${pic(s.k)}<span class="q" aria-hidden="true">${esc(s.how)}</span></div>`).join('');
  const ach = [
    ['c-trace-b', 'Letter explorer', 'Trace 5 different letters', Object.keys(S.stats.letters).length, 5, 'sky'],
    ['c-match-b', 'Word collector', 'Match 30 words', S.stats.matched, 30, 'coral'],
    ['c-listen-b', 'Super listener', 'Hear and pick 25 words', S.stats.heard, 25, ''],
    ['c-flame', 'Streak star', 'Learn 7 days in a row', S.streak, 7, 'sun']
  ];
  const bg = { 'c-trace-b': ['var(--sky)', 'c-trace'], 'c-match-b': ['var(--coral)', 'c-match'], 'c-listen-b': ['var(--grass)', 'c-listen'] };
  $('#ach').innerHTML = ach.map(([icn, n, d, v, max, c]) => `<div class="quest ${v >= max ? 'done' : ''}"><span class="q-ic" ${bg[icn] ? `style="background:${bg[icn][0]}"` : ''}>${use(bg[icn] ? bg[icn][1] : icn)}</span><div><b>${n}</b><small style="display:block;font-size:12.5px;color:var(--muted)">${d}</small><div class="bar ${c}" role="progressbar" aria-label="${n}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.min(v, max)}"><i style="width:${Math.min(1, v / max) * 100}%"></i></div></div><span class="q-n">${Math.min(v, max)}/${max}</span></div>`).join('');
  const open = S.today.chestDay === dayStr();
  $('#chestCard').innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#c-chest"/></svg><div><h3>Daily chest</h3><p>${open ? 'Opened today. Come back tomorrow for another!' : 'A small surprise for learning today.'}</p></div><button class="btn sun sm" data-act="daily-chest" ${open ? 'disabled' : ''}>${open ? 'Opened' : 'Open'}</button>`;
}
function renderNavDot() { $('#rewDot').hidden = !STK.some(s => S.stk[s.k] && !S.seen[s.k]); }

/* rail and parent "get the app" card */
function parentCard() {
  return `<section class="parent-card" aria-label="Harf for parents"><svg class="pc-art" viewBox="0 0 100 100" aria-hidden="true">${ART.star}</svg><span class="pc-k">For parents</span><h3>Get the Harf app</h3><p>Ten playful minutes a day of Arabic and English, made with the teachers at Harf Learning Academy in Muscat. Phones, tablets and the web.</p><ul><li>${ic('i-check')}Ages 5 to 10, no ads ever</li><li>${ic('i-check')}Progress reports and time limits</li><li>${ic('i-check')}Works offline on the go</li></ul><div class="pc-row"><span class="pc-qr">${qr(11)}</span><p class="pc-price"><b>Free to start</b>Plus from 2.900 OMR a month</p></div><div class="pc-row"><button class="btn sun sm" data-act="get-app">Get the app</button><button class="btn ghost sm" data-go="parents">Parent area</button></div></section>`;
}
function weekStrip() {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() - 6 + i);
    const ds = dayStr(d), on = S.active.includes(ds) || (i === 6 && S.lastDay === ds);
    return `<span class="${on ? 'on' : ''} ${i === 6 ? 'today' : ''}"><i>${use(on ? 'c-flame' : 'c-flame-off')}</i>${DAYS[d.getDay()].slice(0, 2)}</span>`;
  }).join('');
}
function renderRail() {
  const { lv, into } = level(), g = Math.min(GOAL, S.today.xp), C = 2 * Math.PI * 36;
  $('#rail').innerHTML = `<div class="r-card"><div class="me"><span class="av">${avatar(kid().a)}</span><div><b>${kid().n}</b><small>Age ${kid().age} · Level ${lv} · ${S.xp} XP</small></div></div>
    <div class="lvl"><span>Lv ${lv}</span><div class="bar grape" role="progressbar" aria-label="Level progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${into}"><i style="width:${into}%"></i></div><span>Lv ${lv + 1}</span></div></div>
    <div class="r-card"><h3>${S.streak}-day streak</h3><div class="week" role="group" aria-label="Last seven days">${weekStrip()}</div></div>
    <div class="r-card"><h3>Daily goal</h3><div class="ring-row"><svg class="ring" viewBox="0 0 86 86" role="img" aria-label="${g} of ${GOAL} XP today"><circle class="rb" cx="43" cy="43" r="36"/><circle class="rf" cx="43" cy="43" r="36" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - g / GOAL)}" transform="rotate(-90 43 43)"/><text x="43" y="50" text-anchor="middle">${Math.round(g / GOAL * 100)}%</text></svg><p><b>${g} / ${GOAL} XP</b>${g >= GOAL ? 'Goal reached. Brilliant!' : 'About two lessons to go.'}</p></div></div>
    <div class="r-card"><h3>Quests</h3><div class="quests" style="margin-top:6px">${questsHtml()}</div></div>
    ${parentCard()}`;
}
function renderAll() { renderTop(); renderLearn(); renderPractice(); renderBoard(); renderRewards(); renderRail(); renderNavDot(); if (paOpen) renderParents(); }

/* ---------------- node & info sheets ---------------- */
function nodeSheet(i) {
  const p = PATH[i], T = TYPE[p.t], st = S.done[i], u = UNITS[p.u];
  const idx = PATH.filter(q => q.u === p.u).indexOf(p) + 1;
  const icon = p.t === 'trace' ? `<span class="glyph" lang="ar">${LETTERS[p.L].g}</span>` : use(T.ic);
  const col = { trace: ['var(--sky-2)', 'var(--sky-2-lip)'], match: ['var(--coral)', 'var(--coral-lip)'], listen: ['var(--grass)', 'var(--grass-lip)'], chest: ['var(--sun)', 'var(--sun-lip)'], trophy: ['var(--sun)', 'var(--sun-lip)'] }[p.t];
  if (p.t === 'chest') return chestSheet(i);
  const about = p.t === 'trace' ? `${T.about} ${LETTERS[p.L].name} sounds like ${LETTERS[p.L].sound}.` : T.about;
  openSheet(`<div class="sh-head"><span class="sh-ic" style="--nc:${col[0]};--nl:${col[1]}">${icon}</span><div><small>${u.n} · Lesson ${idx} · ${T.label}</small><h2 id="sheetH">${p.title}</h2></div></div>
    <p class="sh-body">${about}</p>
    <div class="sh-meta"><span>${use('c-gem')}${st != null ? 'Replay: +10 XP' : 'Up to 25 XP'}</span><span>${ic('i-clock')}About 2 minutes</span>${st != null ? `<span aria-label="Best: ${st} of 3 stars">${starRow(st)}</span>` : ''}</div>
    <div class="sh-actions"><button class="btn wide ${p.t === 'match' ? 'coral' : p.t === 'listen' ? '' : 'sky'}" data-start="${i}" data-autofocus>${st != null ? 'Play again' : 'Start lesson'}</button></div>`);
}
function chestSheet(i) {
  const opened = i != null ? S.done[i] != null : S.today.chestDay === dayStr();
  openSheet(`<div class="center"><h2 class="h-d" id="sheetH" style="font-size:28px">${i != null ? 'Treasure chest' : 'Daily chest'}</h2><p class="sh-body" style="margin-top:6px">${opened ? 'You already opened this one. More chests wait further along the path.' : 'You reached a treasure chest. What’s inside?'}</p>
    <svg id="chestArt" viewBox="0 0 120 110" style="width:170px;height:156px;margin:10px auto" aria-hidden="true"><ellipse cx="60" cy="102" rx="40" ry="6" fill="#1C2B4B" opacity=".12"/><g id="chestLid" style="transform-origin:16px 50px;transition:transform .6s var(--spring)"><path d="M14 52a22 22 0 0 1 22-22h48a22 22 0 0 1 22 22z" fill="#D9843E" stroke="#1C2B4B" stroke-width="3"/><path d="M36 30v22M84 30v22" stroke="#8C4F1E" stroke-width="3"/></g><path d="M14 52h92v38a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#B66A2C" stroke="#1C2B4B" stroke-width="3"/><path d="M14 52h92v8H14z" fill="#FFC93C" stroke="#1C2B4B" stroke-width="3"/><rect x="52" y="50" width="16" height="20" rx="4" fill="#FFC93C" stroke="#1C2B4B" stroke-width="3"/><path d="M36 60v38M84 60v38" stroke="#8C4F1E" stroke-width="3"/></svg>
    <div class="sh-actions"><button class="btn wide sun" data-open-chest="${i ?? 'daily'}" ${opened ? 'disabled' : ''} data-autofocus>${opened ? 'Already opened' : 'Open the chest'}</button></div></div>`);
}
function openChest(which, btn) {
  const lid = $('#chestLid'); if (lid) lid.style.transform = 'rotate(-38deg)';
  btn.disabled = true; sfx('chest');
  const r = $('#chestArt').getBoundingClientRect(), a = $('#app').getBoundingClientRect();
  confetti(110, r.left - a.left + r.width / 2, r.top - a.top + r.height / 2);
  const gain = which === 'daily' ? 10 : 20;
  if (which === 'daily') S.today.chestDay = dayStr(); else S.done[+which] = 3;
  addXp(gain);
  const fresh = checkStickers(which === 'daily' ? null : 'oryx');
  save();
  btn.outerHTML = `<div class="confirm" role="status"><b>+${gain} XP${fresh.length ? ` and a new sticker: ${fresh.map(s => s.n).join(', ')}!` : '!'}</b>${fresh.length ? 'Find it in your sticker book.' : 'Keep learning to find more.'}</div><button class="btn wide" data-close data-autofocus>Yay!</button>`;
  $('[data-close].btn', sheetPanel).focus();
  renderAll(); bump('#pXp');
}

function addXp(n) {
  S.xp += n; S.weekXp += n; S.today.xp += n;
}

/* ---------------- stickers & quests ---------------- */
function checkStickers(extra) {
  const st = S.stats, t = S.today, unitDone = u => PATH.every((p, i) => p.u !== u || S.done[i] != null);
  const rules = {
    camel: Object.keys(S.done).length > 0, palm: S.streak >= 3, fish: st.practice >= 1, turtle: S.streak >= 5,
    star: !!st.threeTrace, lantern: !!st.perfectMatch, dallah: !!st.perfectListen, oryx: extra === 'oryx' || S.done[4] != null,
    moon: t.xp >= GOAL, shell: st.practice >= 3, kite: Object.keys(st.cheered).length > 0,
    rainbow: t.types.trace && t.types.match && t.types.listen, dhow: S.xp >= 500, fort: unitDone(0), bee: unitDone(1)
  };
  const fresh = STK.filter(s => !S.stk[s.k] && rules[s.k]);
  fresh.forEach(s => { S.stk[s.k] = 1; });
  return fresh;
}
function checkQuests() {
  const got = [];
  questList().forEach(q => { if (q.v >= q.max && !S.today.q[q.k]) { S.today.q[q.k] = 1; got.push(q); } });
  got.forEach(() => addXp(10));
  return got;
}

/* ---------------- lesson player ---------------- */
const lesson = $('#lesson'), lBody = $('#lBody'), lFeed = $('#lFeed'), fbBtn = $('#fbBtn'), fbTxt = $('#fbTxt'), fbSkip = $('#fbSkip'), fbIc = $('#fbIc');
let LS = null;

function buildSteps(meta) {
  const p = meta;
  if (p.t === 'trace') {
    const others = shuffle(Object.keys(LETTERS).filter(k => k !== p.L)).slice(0, 2);
    return [traceStep(p.L, false), traceStep(p.L, true), listenStep({ kind: 'letter', target: p.L, opts: shuffle([p.L, ...others]) })];
  }
  if (p.t === 'match') {
    const all = shuffle(items(p.set));
    const steps = [matchStep(all.slice(0, 4), 'both')];
    if (!p.practice) steps.push(matchStep(shuffle(all).slice(0, 4), 'ar'));
    return steps;
  }
  if (p.t === 'listen') {
    const all = items(p.set);
    return shuffle(all).slice(0, p.practice ? 4 : 5).map(t => listenStep({ kind: 'word', target: t, opts: shuffle([t, ...shuffle(all.filter(x => x.k !== t.k)).slice(0, 3)]), lang: p.lang }));
  }
  if (p.t === 'trophy') {
    const fr = items('fruit'), an = items('animals');
    return [traceStep(Math.random() < .5 ? 'noon' : 'thaa', false), matchStep(shuffle(an).slice(0, 4), 'ar'),
      ...shuffle(fr).slice(0, 3).map(t => listenStep({ kind: 'word', target: t, opts: shuffle([t, ...shuffle(fr.filter(x => x.k !== t.k)).slice(0, 3)]), lang: 'en' }))];
  }
  return [];
}
function startLesson(meta) {
  hush();
  LS = { meta, steps: buildSteps(meta), i: 0, scores: [], kinds: [], xp: 0, t0: Date.now(), stats: { matched: 0, heard: 0, traces: [], threeTrace: false, perfectMatch: false }, finished: false };
  $('#lXp').textContent = '+0';
  if (!stack.some(s => s.el === lesson)) openLayer(lesson, { focus: '#lClose', returnTo: () => meta.node != null ? $(`[data-node="${meta.node}"]`) : $(meta.from || '#main') });
  showStep();
}
function setProg(v) { $('#lProg i').style.width = v + '%'; $('#lProg').setAttribute('aria-valuenow', Math.round(v)); }
function feed(state, title, detail, btn, onBtn) {
  lFeed.className = 'l-feed ' + (state || '');
  fbIc.innerHTML = state === 'ok' ? use('c-star') : state === 'bad' ? `<svg viewBox="0 0 24 24" aria-hidden="true" style="color:var(--coral-ink)" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>` : '';
  fbTxt.innerHTML = (title ? `<b>${title}</b>` : '') + (detail ? `<span>${detail}</span>` : '');
  fbBtn.textContent = btn || 'Continue';
  fbBtn.disabled = !onBtn; fbBtn.hidden = !onBtn;
  fbBtn.className = 'btn ' + (state === 'bad' ? 'coral' : '');
  fbBtn.onclick = onBtn || null;
}
function showStep() {
  const st = LS.steps[LS.i];
  setProg(LS.i / LS.steps.length * 100);
  lBody.scrollTop = 0; lBody.removeAttribute('tabindex'); lBody.removeAttribute('role'); lBody.removeAttribute('aria-label');
  lBody.innerHTML = `<div class="l-ask"><span>${mascot()}</span><div><h2 id="lAskH">${st.title}</h2><p>${st.sub}</p></div></div><div class="l-stage ${st.type === 'trace' ? 'wide' : ''}" id="lStage"></div>`;
  fbSkip.hidden = st.type !== 'trace';
  fbSkip.onclick = () => api.done(.35, false, 'Skipped for now', 'You can trace it again from Practice.');
  feed('', '', st.hint || '', 'Check', null);
  const api = {
    mascot: () => $('.l-ask', lBody),
    done(score, good, title, detail) {
      if (LS.answered) return; LS.answered = true;
      if (LS.quitting) { LS.quitting = false; fbSkip.textContent = 'Skip'; }
      LS.scores.push(score); LS.kinds.push(st.type);
      const add = Math.max(1, Math.round(score * 20 / LS.steps.length));
      LS.xp += add; $('#lXp').textContent = '+' + LS.xp;
      setProg((LS.i + 1) / LS.steps.length * 100);
      fbSkip.hidden = true;
      sfx(good ? 'ok' : 'bad'); react(api.mascot(), good ? 'happy' : 'oops');
      feed(good ? 'ok' : 'bad', title, detail, 'Continue', next);
      setTimeout(() => fbBtn.focus({ preventScroll: true }), 30);
    }
  };
  LS.answered = false;
  st.mount($('#lStage'), api);
}
function next() {
  hush();
  LS.i++;
  if (LS.i < LS.steps.length) showStep(); else results();
}
function askQuit() {
  if (!LS || LS.finished) { closeLesson(); return; }
  if (LS.quitting) return;
  const keep = { cls: lFeed.className, ic: fbIc.innerHTML, txt: fbTxt.innerHTML, bt: fbBtn.textContent, bc: fbBtn.className, bh: fbBtn.hidden, bo: fbBtn.onclick, bd: fbBtn.disabled, sh: fbSkip.hidden, so: fbSkip.onclick };
  LS.quitting = true;
  feed('bad', 'Leave this lesson?', 'Your progress in this lesson will be lost.', 'Leave', closeLesson);
  fbSkip.hidden = false; fbSkip.textContent = 'Keep learning';
  fbSkip.onclick = () => {
    LS.quitting = false; fbSkip.textContent = 'Skip';
    lFeed.className = keep.cls; fbIc.innerHTML = keep.ic; fbTxt.innerHTML = keep.txt; fbBtn.textContent = keep.bt; fbBtn.className = keep.bc; fbBtn.hidden = keep.bh; fbBtn.onclick = keep.bo; fbBtn.disabled = keep.bd; fbSkip.hidden = keep.sh; fbSkip.onclick = keep.so;
    const f = !fbBtn.hidden ? fbBtn : $('#lClose'); f.focus();
  };
  fbBtn.focus();
}
function closeLesson() {
  hush(); fbSkip.textContent = 'Skip';
  const wasDone = LS && LS.finished, meta = LS && LS.meta;
  if (wasDone) renderAll();
  closeLayer(lesson);
  LS = null;
  if (wasDone) {
    if (meta.node != null) {
      const c = currentNode();
      const el = $(`[data-node="${c >= 0 ? c : meta.node}"]`);
      if (el) { el.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); el.animate && !reduced() && el.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 650, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    }
    const r = myRank();
    if (lastRank && r < lastRank) setTimeout(() => toast(`You moved up to #${r} in the Sunflower League!`, 'c-board'), 700);
    lastRank = r;
  }
}

/* results: apply XP, streak, stickers */
function results() {
  const meta = LS.meta, n = LS.scores.length;
  const avg = n ? LS.scores.reduce((a, b) => a + b, 0) / n : 0;
  const stars = avg >= .88 ? 3 : avg >= .66 ? 2 : 1;
  const replay = meta.node != null && S.done[meta.node] != null;
  let xp = replay ? 10 : LS.xp + (meta.node != null ? 5 : 0);
  if (meta.practice) xp = Math.max(5, Math.round(LS.xp * .6));
  const mins = Math.max(1, Math.round((Date.now() - LS.t0) / 60000));
  const prevGoal = S.today.xp >= GOAL;
  addXp(xp);
  S.today.min += mins; S.today.lessons++;
  LS.kinds.forEach(k => { S.today.types[k] = 1; });
  S.today.traces += LS.stats.traces.length;
  LS.stats.traces.forEach(([k, s]) => { S.stats.letters[k] = Math.max(S.stats.letters[k] || 0, s); });
  S.stats.matched += LS.stats.matched; S.stats.heard += LS.stats.heard;
  if (LS.stats.threeTrace) S.stats.threeTrace = 1;
  if (LS.stats.perfectMatch) S.stats.perfectMatch = 1;
  const lis = LS.kinds.filter(k => k === 'listen').length;
  if (lis >= 4 && LS.scores.every((s, i) => LS.kinds[i] !== 'listen' || s === 1)) S.stats.perfectListen = 1;
  if (stars === 3) S.today.three = 1;
  if (meta.practice) S.stats.practice++;
  if (meta.node != null) S.done[meta.node] = Math.max(S.done[meta.node] || 0, stars);
  let streakUp = false;
  const t = dayStr();
  if (S.lastDay !== t) { S.streak = S.lastDay === addDays(-1) ? S.streak + 1 : 1; S.lastDay = t; streakUp = true; if (!S.active.includes(t)) S.active.push(t); S.active = S.active.slice(-14); }
  const quests = checkQuests();
  const fresh = checkStickers();
  save();
  LS.finished = true;
  const goalNow = S.today.xp >= GOAL && !prevGoal;
  const [en, ar] = stars === 3 ? ['Perfect lesson!', 'ممتاز!'] : stars === 2 ? ['Lesson complete!', 'أحسنت!'] : ['Good effort!', 'جيد!'];
  setProg(100); $('#lXp').textContent = '+' + (xp + quests.length * 10);
  lBody.tabIndex = 0; lBody.setAttribute('role', 'region'); lBody.setAttribute('aria-label', 'Lesson results');
  lBody.innerHTML = `<div class="done-scr">${mascot('is-cheer')}<p class="ar" lang="ar" dir="rtl" style="font-size:30px;color:var(--sky-d);line-height:1">${ar}</p><h2 id="lAskH">${en}</h2><p>${meta.title}${replay ? ' · replay' : ''}</p>
    <div class="big-stars" role="img" aria-label="${stars} of 3 stars">${[0, 1, 2].map(i => `<svg class="${i < stars ? 'in' : ''} s${i + 1}" style="animation-delay:${.25 + i * .28}s" aria-hidden="true"><use href="#${i < stars ? 'c-star' : 'c-star-off'}"/></svg>`).join('')}</div>
    <div class="res-tiles">
      <div class="res-t" style="--rc:var(--sky);--rt:var(--sky-d)"><small>XP</small><b>${use('c-gem')}+${xp + quests.length * 10}</b></div>
      <div class="res-t" style="--rc:var(--coral);--rt:var(--coral-ink)"><small>Streak</small><b>${use('c-flame')}${S.streak}</b></div>
      <div class="res-t" style="--rc:var(--grass);--rt:var(--grass-ink)"><small>Goal</small><b>${Math.min(GOAL, S.today.xp)}/${GOAL}</b></div>
    </div>
    ${streakUp ? `<p class="new-stk" style="background:var(--coral-l);box-shadow:inset 0 0 0 2px #FFC4B9">${use('c-flame')}<span><b>${S.streak}-day streak!</b><span>Come back tomorrow to make it ${S.streak + 1}.</span></span></p>` : ''}
    ${quests.map(q => `<p class="new-stk" style="background:var(--grass-l);box-shadow:inset 0 0 0 2px #B5E3A9">${use('c-gem')}<span><b>Quest done: ${q.n}</b><span>+10 bonus XP</span></span></p>`).join('')}
    ${fresh.map(s => `<p class="new-stk">${pic(s.k)}<span><b>New sticker: ${s.n}</b><span>${s.how}. It’s in your sticker book.</span></span></p>`).join('')}
  </div>`;
  feed('ok', stars === 3 ? 'Three stars!' : `${stars} star${stars > 1 ? 's' : ''}`, goalNow ? 'You reached your daily goal!' : `+${xp + quests.length * 10} XP earned`, 'Continue', closeLesson);
  sfx('done');
  if (!reduced()) [0, 1, 2].slice(0, stars).forEach(i => setTimeout(() => sfx('star'), 450 + i * 280));
  setTimeout(() => confetti(stars === 3 ? 180 : 110), 200);
  setTimeout(() => fbBtn.focus({ preventScroll: true }), 40);
  bump('#pXp'); if (streakUp) bump('#pStreak');
  renderTop();
}

/* ---- step: trace a letter ---- */
function traceStep(key, faint) {
  const Lt = LETTERS[key];
  return {
    type: 'trace',
    title: faint ? `Now trace ${Lt.name} with less help` : `Trace the letter ${Lt.name}`,
    sub: 'Start at the green dot and follow the road.',
    hint: `Stroke 1 of ${Lt.strokes.length}`,
    mount(stage, api) {
      const n = Lt.strokes.length;
      const guides = Lt.strokes.map((s, i) => s.d
        ? `<path class="road ${i === 0 ? 'act' : ''}" data-s="${i}" d="${s.d}"/><path class="mid" data-m="${i}" d="${s.d}"/>`
        : `<circle class="dotT ${i === 0 ? 'act' : ''}" data-s="${i}" cx="${s.dot[0]}" cy="${s.dot[1]}" r="15"/>`).join('');
      stage.innerHTML = `<div class="trace"><div class="t-info"><span class="t-glyph" lang="ar" aria-hidden="true">${Lt.g}</span><div><b>${Lt.name} ${arS(Lt.g)}</b><p>Sounds like ${Lt.sound}</p><p class="t-word">${pic(Lt.word.art)}${arS(Lt.word.ar)}<span>${Lt.word.tr} · ${Lt.word.en}</span></p></div><button class="say" data-say="${Lt.say}" data-lang="ar" aria-label="Hear the letter name">${ic('i-vol')}</button></div>
        <div><div class="pad-wrap"><svg class="pad ${faint ? 'faint' : ''}" viewBox="0 0 300 300" tabindex="0" role="application" aria-roledescription="tracing pad" aria-label="Tracing pad for the letter ${Lt.name}. Draw along the road from the green dot. Keyboard: press Enter to trace the next stroke." aria-describedby="tStep">
          <path class="gl" d="M20 60H280M20 250H280"/><path class="gl" d="M20 128H280" stroke-dasharray="6 8"/><path class="gl base" d="M20 198H280"/>
          <g id="tGuides">${guides}</g><g id="tMarks"></g><g id="tInk"></g></svg></div>
          <p class="t-step" id="tStep" aria-live="polite">Stroke 1 of ${n}: start at the green dot</p><div class="t-stars" id="tStars" aria-hidden="true"></div>
          <div class="t-ctl"><button class="btn ghost sm" data-t="hint">${ic('i-hand')}Show me</button><button class="btn ghost sm" data-t="clear">${ic('i-redo')}Start again</button></div></div></div>`;
      const pad = $('.pad', stage), marks = $('#tMarks', stage), inkG = $('#tInk', stage), stepTxt = $('#tStep', stage);
      const NS = 'http://www.w3.org/2000/svg';
      const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
      // sample guide paths & place start numbers and arrows
      const samples = Lt.strokes.map((s, i) => {
        if (!s.d) {
          const t = mk('text', { class: 'st-t', x: s.dot[0], y: s.dot[1] }); t.textContent = i + 1; t.setAttribute('fill', '#0A64A8');
          t.setAttribute('style', 'fill:var(--sky-d)'); marks.append(t); return null;
        }
        const pe = $(`[data-s="${i}"]`, stage), L = pe.getTotalLength(), pts = [];
        for (let k = 0; k <= 60; k++) { const q = pe.getPointAtLength(L * k / 60); pts.push([q.x, q.y]); }
        const a = pts[0], z = pts[60], y = pe.getPointAtLength(L - 10), ang = Math.atan2(z[1] - y.y, z[0] - y.x) * 180 / Math.PI;
        marks.append(mk('path', { class: 'arw', d: 'M-9 -9 L9 0 L-9 9 Z', transform: `translate(${z[0]} ${z[1]}) rotate(${ang})` }));
        marks.append(mk('circle', { class: 'st', cx: a[0], cy: a[1], r: 15 }));
        const t = mk('text', { class: 'st-t', x: a[0], y: a[1] }); t.textContent = i + 1; marks.append(t);
        return pts;
      });
      let cur = 0, pts = [], ink = null, pid = null, raf = 0, tries = Array(n).fill(0); const scores = [];
      const toPad = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 300, (e.clientY - r.top) / r.height * 300]; };
      const draw = () => { raf = 0; if (ink && pts.length) ink.setAttribute('d', 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')); };
      const setActive = () => {
        $$('[data-s]', stage).forEach(el => { const i = +el.dataset.s; el.classList.toggle('act', i === cur); el.classList.toggle('done', i < cur); });
        $$('[data-m]', stage).forEach(el => el.classList.toggle('done', +el.dataset.m < cur));
        if (cur < n) { const s = Lt.strokes[cur]; stepTxt.textContent = `Stroke ${cur + 1} of ${n}: ${s.d ? 'follow the road from the green dot' : 'tap the dot'}`; fbTxt.innerHTML = `<span>Stroke ${cur + 1} of ${n}</span>`; }
      };
      const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      function judge(userPts) {
        const s = Lt.strokes[cur];
        if (!s.d) {
          const d = dist(userPts[0], s.dot);
          if (d > 42) return { ok: false, msg: 'Tap right on the dot.' };
          return { ok: true, score: d <= 18 ? 1 : 1 - (d - 18) / 44 };
        }
        const G = samples[cur];
        let len = 0; for (let k = 1; k < userPts.length; k++) len += dist(userPts[k], userPts[k - 1]);
        if (userPts.length < 4 || len < 40) return { ok: false, msg: 'Draw a line along the road.' };
        // resample the child's line every ~4 units
        const U = [userPts[0]];
        for (let k = 1; k < userPts.length; k++) { const a = U[U.length - 1], b = userPts[k], d = dist(a, b); if (d >= 4) { const steps = Math.floor(d / 4); for (let j = 1; j <= steps; j++) U.push([a[0] + (b[0] - a[0]) * j / steps, a[1] + (b[1] - a[1]) * j / steps]); } }
        const near = p => { let m = 1e9, mi = 0; G.forEach((g, gi) => { const d = dist(p, g); if (d < m) { m = d; mi = gi; } }); return [m, mi]; };
        const cov = G.filter(g => U.some(u => dist(u, g) < 24)).length / G.length;
        const dev = U.map(u => near(u)[0]);
        const acc = dev.filter(d => d < 22).length / U.length;
        const md = dev.reduce((x, y) => x + y, 0) / dev.length;
        const i0 = near(U[0])[1], i1 = near(U[U.length - 1])[1];
        if (i0 > i1 && cov > .5) return { ok: false, msg: 'Nearly! Start at the green dot and go the other way.' };
        if (cov < .62 || acc < .5) return { ok: false, msg: cov < .62 ? 'Keep going all the way along the road.' : 'Try to stay on the road.' };
        const raw = .4 * cov + .3 * acc + .3 * clamp(1 - (md - 7) / 15, 0, 1);
        return { ok: true, score: clamp((raw - .5) / .4, .35, 1) };
      }
      function finishStroke(userPts) {
        const r = judge(userPts);
        if (!r.ok) {
          tries[cur]++;
          if (ink) { const e = ink; e.style.transition = 'opacity .35s'; e.style.opacity = '0'; setTimeout(() => e.remove(), 360); }
          pad.classList.remove('shake'); void pad.getBoundingClientRect(); pad.classList.add('shake');
          stepTxt.textContent = r.msg; sfx('bad'); react(api.mascot(), 'oops', 700);
          return;
        }
        if (ink) ink.classList.add('good');
        scores.push(r.score * Math.pow(.85, tries[cur]));
        cur++; sfx('tap');
        setActive();
        if (cur >= n) {
          const sc = scores.reduce((a, b) => a + b, 0) / n, stars = sc >= .85 ? 3 : sc >= .65 ? 2 : 1;
          LS.stats.traces.push([key, stars]); if (stars === 3) LS.stats.threeTrace = true;
          $('#tStars', stage).innerHTML = [0, 1, 2].map(i => `<svg aria-hidden="true" class="${i < stars ? 'in' : ''}" style="animation:starIn .5s ${i * .15}s var(--spring) both"><use href="#${i < stars ? 'c-star' : 'c-star-off'}"/></svg>`).join('');
          stepTxt.textContent = `Finished: ${stars} of 3 stars`;
          const pr = PRAISE[Math.random() * PRAISE.length | 0];
          api.done(stars === 3 ? 1 : stars === 2 ? .75 : .5, true, stars === 3 ? `${pr[0]} ${starTxt(stars)}` : stars === 2 ? `Great tracing! ${starTxt(stars)}` : `Good try! ${starTxt(stars)}`, stars === 3 ? `Beautiful ${Lt.name}. ${pr[1]}` : 'Slow and steady along the middle of the road gets 3 stars.');
        } else react(api.mascot(), 'happy', 700);
      }
      pad.addEventListener('pointerdown', e => {
        if (cur >= n || pid !== null || LS.answered) return;
        pid = e.pointerId; try { pad.setPointerCapture(pid); } catch (er) { /* ignore */ }
        pts = [toPad(e)];
        if (Lt.strokes[cur].d) { ink = mk('path', { class: 'ink' }); inkG.append(ink); draw(); }
        else { ink = mk('circle', { class: 'ink', cx: pts[0][0], cy: pts[0][1], r: 4 }); inkG.append(ink); }
      });
      pad.addEventListener('pointermove', e => {
        if (e.pointerId !== pid || !Lt.strokes[cur] || !Lt.strokes[cur].d) return;
        const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        (list.length ? list : [e]).forEach(ev => pts.push(toPad(ev)));
        if (!raf) raf = requestAnimationFrame(draw);
      }, { passive: true });
      const up = e => { if (e.pointerId !== pid) return; pid = null; draw(); finishStroke(pts); ink = null; };
      pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', e => { if (e.pointerId !== pid) return; pid = null; ink && ink.remove(); ink = null; });
      // keyboard: Enter or Space traces the next stroke along the guide
      pad.addEventListener('keydown', e => {
        if ((e.key !== 'Enter' && e.key !== ' ') || cur >= n || LS.answered) return;
        e.preventDefault();
        const s = Lt.strokes[cur];
        if (s.d) { pts = samples[cur].map(([x, y]) => [x + (Math.random() - .5) * 3, y + (Math.random() - .5) * 3]); ink = mk('path', { class: 'ink' }); inkG.append(ink); draw(); }
        else { pts = [[s.dot[0] + 2, s.dot[1] - 1]]; ink = mk('circle', { class: 'ink', cx: pts[0][0], cy: pts[0][1], r: 4 }); inkG.append(ink); }
        finishStroke(pts); ink = null;
      });
      let hintAnim = 0;
      stage.addEventListener('click', e => {
        const b = e.target.closest('[data-t]'); if (!b) return;
        if (b.dataset.t === 'clear') {
          cur = 0; scores.length = 0; tries = Array(n).fill(0); inkG.innerHTML = ''; $('#tStars', stage).innerHTML = ''; setActive(); sfx('tap');
        } else {
          cancelAnimationFrame(hintAnim);
          const s = Lt.strokes[cur]; if (!s) return;
          const ball = mk('circle', { class: 'hintball', r: 11 }); marks.append(ball);
          if (!s.d) { ball.setAttribute('cx', s.dot[0]); ball.setAttribute('cy', s.dot[1]); setTimeout(() => ball.remove(), 900); return; }
          const G = samples[cur];
          if (reduced()) { ball.setAttribute('cx', G[0][0]); ball.setAttribute('cy', G[0][1]); setTimeout(() => ball.remove(), 1200); stepTxt.textContent = 'Start where the yellow ball is and follow the arrow.'; return; }
          const t0 = performance.now(), D = 1400;
          const step = now => { const k = Math.min(1, (now - t0) / D), q = G[Math.round(k * 60)]; ball.setAttribute('cx', q[0]); ball.setAttribute('cy', q[1]); if (k < 1) hintAnim = requestAnimationFrame(step); else setTimeout(() => ball.remove(), 250); };
          hintAnim = requestAnimationFrame(step);
        }
      });
    }
  };
}
const starTxt = n => `${n} star${n > 1 ? 's' : ''}`;

/* ---- step: match pictures and words ---- */
function matchStep(set, mode) {
  return {
    type: 'match',
    title: mode === 'ar' ? 'Match the pictures to the Arabic words' : 'Match each picture to its word',
    sub: 'Tap a picture, then tap its word.',
    hint: 'Pick a picture or a word',
    mount(stage, api) {
      const left = shuffle(set), right = shuffle(set);
      stage.innerHTML = `<div class="match"><div class="mcol" role="group" aria-label="Pictures">${left.map(it => `<button class="mc" data-side="p" data-k="${it.k}" aria-pressed="false" aria-label="Picture: ${it.en}">${pic(it.art)}</button>`).join('')}</div>
        <div class="mcol" role="group" aria-label="Words">${right.map(it => `<button class="mc" data-side="w" data-k="${it.k}" aria-pressed="false"><span class="w">${arS(it.ar)}${mode === 'ar' ? `<small>${it.tr}</small>` : `<span class="en">${it.en}</span>`}</span></button>`).join('')}</div></div><p class="sr-only" id="mLive" aria-live="polite"></p>`;
      let sel = null, matched = 0, miss = 0;
      stage.addEventListener('click', e => {
        const b = e.target.closest('.mc'); if (!b || b.classList.contains('ok') || LS.answered) return;
        const it = set.find(x => x.k === b.dataset.k);
        if (b.dataset.side === 'w') speak(it.ar, 'ar');
        if (!sel || sel.dataset.side === b.dataset.side) {
          if (sel) sel.setAttribute('aria-pressed', 'false');
          if (sel === b) { sel = null; return; }
          sel = b; b.setAttribute('aria-pressed', 'true'); sfx('tap'); return;
        }
        const a = sel; sel = null; a.setAttribute('aria-pressed', 'false');
        if (a.dataset.k === b.dataset.k) {
          [a, b].forEach(x => { x.classList.add('ok'); x.setAttribute('aria-disabled', 'true'); });
          matched++; sfx('ok'); react(api.mascot(), 'happy', 700);
          $('#mLive', stage).textContent = `Matched: ${it.en}, ${it.tr}.`;
          if (!reduced()) { const r = b.getBoundingClientRect(), ar = $('#app').getBoundingClientRect(); confetti(24, r.left - ar.left + r.width / 2, r.top - ar.top + r.height / 2); }
          if (matched === set.length) {
            LS.stats.matched += set.length; if (!miss) LS.stats.perfectMatch = true;
            const score = clamp(1 - miss * .17, .35, 1);
            setTimeout(() => api.done(score, true, miss ? `All ${set.length} matched!` : 'Perfect matching!', miss ? `${miss} wrong ${miss > 1 ? 'tries' : 'try'}. You’re getting better!` : 'No mistakes at all. أحسنت!'), 350);
          }
        } else {
          miss++; sfx('bad'); react(api.mascot(), 'oops', 700);
          [a, b].forEach(x => { x.classList.remove('bad'); void x.offsetWidth; x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 600); });
          $('#mLive', stage).textContent = 'Not a match. Try again.';
        }
      });
    }
  };
}

/* ---- step: listen and pick ---- */
function listenStep({ kind, target, opts, lang = 'ar' }) {
  const isL = kind === 'letter';
  const T = isL ? LETTERS[target] : target;
  const sayText = isL ? T.say : (lang === 'ar' ? T.ar : T.en);
  const sayLang = isL ? 'ar' : lang;
  return {
    type: 'listen',
    title: isL ? 'Which letter do you hear?' : 'Tap what you hear',
    sub: isL ? 'Listen, then tap the letter.' : `Listen to the word in ${lang === 'ar' ? 'Arabic' : 'English'}, then tap the picture.`,
    hint: 'Choose an answer',
    mount(stage, api) {
      const voice = canSpeak(sayLang);
      const word = isL ? `<span class="en">${T.name}</span>${arS(T.g)}` : (lang === 'ar' ? `${arS(T.ar)}<span style="font-weight:600">${T.tr}</span>` : `<span class="en">${T.en}</span>`);
      stage.innerHTML = `<div class="listen"><div class="speak-row"><button class="spk" data-l="play" aria-label="Play the ${isL ? 'sound' : 'word'}">${ic('i-vol')}</button><button class="spk slow" data-l="slow" aria-label="Play it slowly">${ic('i-snail')}</button></div>
        <div class="reveal" id="rv">${voice ? `<button class="chip" data-l="show" aria-expanded="false">${ic('i-eye')}Can’t hear? Show the word</button>` : ''}<p class="word" ${voice ? 'hidden' : ''}>${word}</p>${voice ? '' : `<p class="note">No ${sayLang === 'ar' ? 'Arabic' : 'English'} voice on this device, so here is the word to read instead. With sound, Saqoor says it out loud.</p>`}</div>
        <div class="choices" role="group" aria-label="Answers">${opts.map(o => isL ? `<button class="choice" data-k="${o}" aria-label="${LETTERS[o].name}"><span class="glyph" lang="ar">${LETTERS[o].g}</span></button>` : `<button class="choice" data-k="${o.k}" aria-label="${o.en}">${pic(o.art)}</button>`).join('')}</div></div>`;
      const play = (slow, el) => { if (!speak(sayText, sayLang, slow, el)) { reveal(); } };
      const reveal = () => { const w = $('.word', stage); w.hidden = false; const c = $('[data-l=show]', stage); if (c) c.setAttribute('aria-expanded', 'true'); };
      if (voice) setTimeout(() => LS && !LS.answered && play(false, $('.spk', stage)), 350);
      stage.addEventListener('click', e => {
        const b = e.target.closest('[data-l],[data-k]'); if (!b) return;
        if (b.dataset.l === 'play' || b.dataset.l === 'slow') { play(b.dataset.l === 'slow', b); if (!voice) toast(`No ${sayLang === 'ar' ? 'Arabic' : 'English'} voice here. Read the word above!`, 'c-listen-t'); return; }
        if (b.dataset.l === 'show') { reveal(); b.remove(); return; }
        if (LS.answered) return;
        const k = b.dataset.k, right = k === (isL ? target : T.k);
        $$('.choice', stage).forEach(c => { c.disabled = true; if (c.dataset.k === (isL ? target : T.k)) c.classList.add('ok'); });
        if (!right) b.classList.add('bad'); else LS.stats.heard++;
        hush();
        const name = isL ? `${T.name} (${T.g})` : `${T.en} · ${T.ar}`;
        api.done(right ? 1 : 0, right, right ? PRAISE[Math.random() * PRAISE.length | 0][0] : 'Not quite', right ? `That’s ${name}.` : `The answer was ${name}.`);
      });
    }
  };
}

/* ---------------- parents ---------------- */
let paOpen = false, paKid = null, holdRaf = 0, holdT0 = 0, holding = false;
const ring = $('#holdRing'), holdBtn = $('#holdBtn'), RING = 452;
function holdStart(e) {
  if (holding || paOpen) return;
  if (e && e.type === 'pointerdown') { try { holdBtn.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } }
  holding = true; holdT0 = performance.now(); holdBtn.classList.add('is-holding');
  $('#holdHint').textContent = 'Keep holding…';
  const tick = now => {
    const k = Math.min(1, (now - holdT0) / 2000);
    ring.style.strokeDashoffset = RING * (1 - k);
    if (k >= 1) { holding = false; holdBtn.classList.remove('is-holding'); unlockParents(); return; }
    holdRaf = requestAnimationFrame(tick);
  };
  holdRaf = requestAnimationFrame(tick);
}
function holdEnd() {
  if (!holding) return;
  holding = false; cancelAnimationFrame(holdRaf); holdBtn.classList.remove('is-holding');
  ring.style.strokeDashoffset = RING;
  $('#holdHint').textContent = 'Let go too soon. Hold for two seconds.';
}
holdBtn.addEventListener('pointerdown', holdStart);
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => holdBtn.addEventListener(ev, holdEnd));
holdBtn.addEventListener('contextmenu', e => e.preventDefault());
holdBtn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); holdStart(); } else if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); });
holdBtn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') holdEnd(); });
holdBtn.addEventListener('click', e => e.preventDefault());

function unlockParents() {
  paOpen = true; paKid = S.kid; sfx('ok');
  $('#gate').hidden = true; $('#pa').hidden = false;
  renderParents();
  const h = $('#paH'); h && h.focus({ preventScroll: true });
}
function lockParents() {
  paOpen = false; $('#gate').hidden = false; $('#pa').hidden = true; ring.style.strokeDashoffset = RING;
  $('#holdHint').textContent = 'Keyboard: hold Space or Enter.';
}
let bill = 'month';
const PLANS = [
  { k: 'free', n: 'Free', m: 0, y: 0, f: ['3 lessons a day', 'Letters and first words', 'Weekly league'] },
  { k: 'plus', n: 'Harf Plus', m: 2.9, y: 24, f: ['Unlimited lessons', 'All 28 letters and 600 words', 'Offline packs', 'Monthly report from a teacher'], best: 1 },
  { k: 'family', n: 'Family', m: 3.9, y: 32, f: ['Everything in Plus', 'Up to 4 children', 'One parent area for all'] }
];
const omr = v => v.toFixed(3) + ' OMR';
function renderParents() {
  const live = paKid === S.kid, K = KIDS[paKid];
  const days7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const todayW = 6;
  const mins = days7.map((d, i) => live ? (i === 6 ? S.today.min : (S.active.includes(dayStr(d)) ? WEEK_SAMPLE[d.getDay()] : 0)) : (i === 6 ? 0 : YOUSEF.min[d.getDay()]));
  const dl = days7.map((d, i) => i === 6 ? 'Today' : DAYS[d.getDay()]);
  const total = mins.reduce((a, b) => a + b, 0), lim = S.settings.limit;
  const lessons = live ? 14 + S.today.lessons : YOUSEF.lessons;
  const acc = live ? Math.min(98, 84 + Math.round(S.stats.heard / 6)) : YOUSEF.acc;
  const max = Math.max(30, lim + 5, ...mins), H = 130, bw = 30, gap = 16, x0 = 34;
  const yOf = v => 16 + H - v / max * H;
  const bars = mins.map((v, i) => { const h = v / max * H, x = x0 + i * (bw + gap); return `<rect class="b ${i === todayW ? 't' : ''}" x="${x}" y="${16 + H - h}" width="${bw}" height="${Math.max(h, v ? 3 : 0)}" rx="8"/>${v ? `<text class="bl" x="${x + bw / 2}" y="${16 + H - h - 6}" text-anchor="middle">${v}</text>` : ''}<text x="${x + bw / 2}" y="${H + 36}" text-anchor="middle" ${i === todayW ? 'style="fill:var(--ink)"' : ''}>${dl[i]}</text>`; }).join('');
  const letters = Object.entries(LETTERS).map(([k, L]) => { const s = live ? (S.stats.letters[k] || 0) : (YOUSEF.letters.includes(k) ? 2 : 0); return `<span class="${s >= 2 ? 'm' : ''}" lang="ar">${L.g}<i lang="en">${s ? starTxt(s) : 'not yet'}</i></span>`; }).join('');
  const plan = PLANS.find(p => p.k === S.plan) || PLANS[0];
  $('#pa').innerHTML = `
  <div class="pa-top"><h2 id="paH" tabindex="-1">Parent area</h2><div class="kids" role="group" aria-label="Child">${Object.entries(KIDS).map(([k, v]) => `<button class="chip" data-pakid="${k}" aria-pressed="${k === paKid}">${avatar(v.a)}${v.n}</button>`).join('')}</div><button class="btn ghost sm" data-act="lock">${ic('i-lock')}Lock</button></div>
  ${live ? '' : `<p class="kind-note" style="margin-top:0;background:var(--sun-l);color:#5B4500">${K.n} is a sample child profile for this demo. Learn as ${kid().n} to see live numbers change here.</p>`}
  <div class="tiles">
    <div class="tile"><small>Last 7 days</small><b>${total} min</b><span>${live ? 'Updates as you play' : 'Sample data'}</span></div>
    <div class="tile"><small>Lessons</small><b>${lessons}</b><span>${live && S.today.lessons ? `+${S.today.lessons} today` : 'This month'}</span></div>
    <div class="tile"><small>Listening accuracy</small><b>${acc}%</b><span>Last 30 days</span></div>
    <div class="tile"><small>Streak</small><b>${live ? S.streak : YOUSEF.streak} days</b><span>${live ? 'Best: 9 days' : 'Best: 4 days'}</span></div>
  </div>
  <div class="pa-grid"><div style="display:grid;gap:16px">
    <section class="pcard" aria-labelledby="chH"><h3 id="chH">Minutes learning, last 7 days</h3><p>${K.n} · daily limit ${lim} minutes (dashed line)</p>
      <svg class="chart" viewBox="0 0 360 186" role="img" aria-label="Minutes per day, last 7 days: ${dl.map((d, i) => `${d} ${mins[i]}`).join(', ')}. Daily limit ${lim} minutes."><line x1="${x0 - 6}" x2="352" y1="${16 + H}" y2="${16 + H}" stroke="#D3E2F1" stroke-width="2"/><line class="lim" x1="${x0 - 6}" x2="352" y1="${yOf(lim)}" y2="${yOf(lim)}"/><text class="limt" x="0" y="${yOf(lim) + 4}">${lim}m</text>${bars}</svg></section>
    <section class="pcard" aria-labelledby="skH"><h3 id="skH">Skills</h3><p>Where ${K.n} is strong, and what comes next.</p>
      <div class="skills">
        <div class="skill"><b>Arabic letters <span>${live ? Object.keys(S.stats.letters).length : YOUSEF.letters.length} of 28</span></b><div class="bar sky" role="progressbar" aria-label="Arabic letters" aria-valuemin="0" aria-valuemax="28" aria-valuenow="${live ? Object.keys(S.stats.letters).length : 2}"><i style="width:${(live ? Object.keys(S.stats.letters).length : 2) / 28 * 100}%"></i></div></div>
        <div class="skill"><b>Words in two languages <span>${live ? S.stats.matched + S.stats.heard : YOUSEF.words} words</span></b><div class="bar coral" role="progressbar" aria-label="Words learned" aria-valuemin="0" aria-valuemax="120" aria-valuenow="${Math.min(120, live ? S.stats.matched + S.stats.heard : YOUSEF.words)}"><i style="width:${Math.min(100, (live ? S.stats.matched + S.stats.heard : YOUSEF.words) / 120 * 100)}%"></i></div></div>
        <div class="skill"><b>Listening <span>${acc}%</span></b><div class="bar" role="progressbar" aria-label="Listening accuracy" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${acc}"><i style="width:${acc}%"></i></div></div>
      </div>
      <div class="lmast" role="group" aria-label="Letters traced">${letters}</div></section>
  </div><div style="display:grid;gap:16px">
    <section class="pcard" aria-labelledby="stH"><h3 id="stH">Screen time</h3><p>Harf gently stops when time is up, with a goodbye from Saqoor.</p>
      <div class="range-wrap"><label for="limit">Daily limit <output id="limOut" for="limit">${lim} min</output></label><input type="range" id="limit" min="10" max="60" step="5" value="${lim}" style="--p:${(lim - 10) / 50 * 100}%"></div>
      <div class="setting"><div><b id="swBrk">Break reminders</b><small>A stretch break every 15 minutes</small></div><button class="sw" role="switch" aria-labelledby="swBrk" aria-checked="${S.settings.breaks}" data-sw="breaks"></button></div>
      <div class="setting"><div><b id="swBed">Bedtime lock</b><small>No lessons after this time</small></div><label class="sr-only" for="bedAt">Bedtime</label><select class="sel" id="bedAt">${['19:00', '19:30', '20:00', '20:30'].map(t => `<option ${t === S.settings.bedAt ? 'selected' : ''}>${t}</option>`).join('')}</select><button class="sw" role="switch" aria-labelledby="swBed" aria-checked="${S.settings.bedtime}" data-sw="bedtime"></button></div>
      <div class="setting"><div><b id="swSnd">Sound effects</b><small>Dings, stars and cheers</small></div><button class="sw" role="switch" aria-labelledby="swSnd" aria-checked="${S.settings.sound}" data-sw="sound"></button></div>
      <div class="setting" style="display:block"><b id="dLbl">Learning days</b><div class="days" role="group" aria-labelledby="dLbl">${DAYS.map((d, i) => `<button class="chip" data-day="${i}" aria-pressed="${!!S.settings.days[i]}">${d}</button>`).join('')}</div></div>
      <div class="setting"><div><b id="swRep">Weekly report</b><small>A short summary every Saturday</small></div><button class="sw" role="switch" aria-labelledby="swRep" aria-checked="${S.settings.report}" data-sw="report"></button></div>
      <button class="btn wide sky" data-act="save-settings" style="margin-top:8px">Save settings</button><div id="setOk"></div></section>
    <section class="pcard" aria-labelledby="plH"><h3 id="plH">Your plan</h3><p>You are on <b>${plan.n}</b>. Cancel any time. Prices in Omani rial.</p>
      <div class="plans-bill" role="group" aria-label="Billing"><button data-bill="month" aria-pressed="${bill === 'month'}">Monthly</button><button data-bill="year" aria-pressed="${bill === 'year'}">Yearly · save 31%</button></div>
      <div class="plans">${PLANS.map(p => `<div class="plan ${p.best ? 'best' : ''} ${p.k === S.plan ? 'current' : ''}">${p.best ? '<span class="tag">Most loved</span>' : ''}<h4>${p.n}</h4><p class="price">${p.m ? omr(bill === 'month' ? p.m : p.y) : '0 OMR'} <small>${p.m ? (bill === 'month' ? '/ month' : '/ year') : 'forever'}</small></p><ul>${p.f.map(f => `<li>${ic('i-check')}${f}</li>`).join('')}</ul><button class="btn sm ${p.best ? 'sun' : 'ghost'}" data-plan="${p.k}" ${p.k === S.plan ? 'aria-disabled="true"' : ''}>${p.k === S.plan ? 'Current plan' : p.m ? 'Try 7 days free' : 'Switch to Free'}</button></div>`).join('')}</div>
      <p class="fine">Demo prices for a fictional academy. No payment details are asked for anywhere in this demo.</p></section>
  </div></div>
  <p class="fine" style="text-align:center">Harf Learning Academy · Al Khuwair, Muscat (fictional address for this demo). The parent area locks again when you leave it.</p>`;
}
function planSheet(k) {
  const p = PLANS.find(x => x.k === k);
  const price = p.m ? omr(bill === 'month' ? p.m : p.y) + (bill === 'month' ? ' a month' : ' a year') : 'Free';
  openSheet(`<div class="sh-head"><span class="sh-ic" style="--nc:var(--sun);--nl:var(--sun-lip)">${use('c-star')}</span><div><small>Parent area · plan</small><h2 id="sheetH">${p.n}</h2></div></div>
    <p class="sh-body">${p.m ? `7 days free, then ${price}. We remind you two days before the trial ends.` : 'Go back to the free plan with 3 lessons a day.'}</p>
    <div class="sh-meta">${p.f.map(f => `<span>${ic('i-check')}${f}</span>`).join('')}</div>
    <div class="sh-actions" id="planAct"><button class="btn wide sun" data-confirm-plan="${k}" data-autofocus>${p.m ? 'Start free trial' : 'Switch to Free'}</button><button class="btn wide ghost" data-close>Not now</button></div>`);
}

/* ---------------- welcome / one-tap demo sign-in ---------------- */
let whoSel = S.kid;
function showWelcome() {
  $('#wMascot').innerHTML = mascot('is-wave');
  $('#who').innerHTML = Object.entries(KIDS).map(([k, v]) => `<button data-who="${k}" aria-pressed="${k === whoSel}">${avatar(v.a)}${v.n}<small>Age ${v.age}</small></button>`).join('');
  openLayer($('#welcome'), { focus: '#wGo' });
  setTimeout(() => react($('#wMascot'), 'wave', 1600), 500);
}
function signIn(goParents) {
  S.signed = true; S.kid = whoSel; save();
  closeLayer($('#welcome'));
  renderAll();
  lastRank = myRank();
  sfx('done');
  setTimeout(() => confetti(120), 150);
  toast(`Signed in as ${kid().n} with a demo account. Nothing is sent.`, 'c-gem');
  if (goParents) setTab('parents');
  else setTimeout(() => react($('#helloMascot'), 'happy'), 400);
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  if (e.target.matches('#sheet .scrim')) { closeSheet(); return; }
  const t = e.target.closest('button, a[data-go]'); if (!t) return;
  const d = t.dataset;
  if (t.closest('#sheet') && d.close !== undefined) { closeSheet(); return; }
  if (d.tab) { setTab(d.tab); sfx('tap'); return; }
  if (d.go) { e.preventDefault(); if (stack.some(s => s.el === sheet)) closeSheet(); setTab(d.go, true); return; }
  if (d.node) {
    const i = +d.node;
    if (!nodeUnlocked(i)) { t.classList.remove('wiggle'); void t.offsetWidth; t.classList.add('wiggle'); sfx('bad'); toast(`Locked. Finish “${PATH[i - 1].title}” first.`, 'c-star-off'); return; }
    sfx('tap'); nodeSheet(i); return;
  }
  if (d.start) { const i = +d.start, p = PATH[i]; closeSheet(); setTimeout(() => startLesson({ ...p, node: i }), 120); return; }
  if (d.openChest) { openChest(d.openChest, t); return; }
  if (d.trace) { sfx('tap'); startLesson({ t: 'trace', L: d.trace, title: `Practice: ${LETTERS[d.trace].name}`, practice: 1, from: `[data-trace="${d.trace}"]` }); return; }
  if (d.soon) { toast(`${d.soon} arrives in Unit 3.`, 'c-star-off'); return; }
  if (d.mtopic) { mTopic = d.mtopic; renderPractice(); $(`[data-mtopic="${mTopic}"]`).focus(); return; }
  if (d.ltopic) { lTopic = d.ltopic; renderPractice(); $(`[data-ltopic="${lTopic}"]`).focus(); return; }
  if (d.llang) { lLang = d.llang; renderPractice(); $(`[data-llang="${lLang}"]`).focus(); return; }
  if (d.cheer) {
    const n = d.cheer, on = !S.stats.cheered[n];
    if (on) S.stats.cheered[n] = 1; else delete S.stats.cheered[n];
    t.setAttribute('aria-pressed', String(on));
    if (on) {
      sfx('ok'); const fresh = checkStickers(); save();
      toast(`You cheered for ${esc(n)}! A live app would send a high-five. Demo: nothing is sent.`, 'c-board');
      if (fresh.length) { setTimeout(() => toast(`New sticker: ${fresh[0].n}!`, 'c-rewards'), 600); renderNavDot(); }
      if (!reduced()) t.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 400 });
    } else save();
    return;
  }
  if (d.stk) {
    const s = STK.find(x => x.k === d.stk); sfx('star');
    openSheet(`<div class="center"><svg class="big-stk" viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate(${s.r}deg)">${ART[s.k]}</svg><h2 class="h-d" id="sheetH" style="font-size:30px;margin-top:12px">${s.n}</h2><p class="ar" lang="ar" dir="rtl" style="font-size:30px;color:var(--sky-d)">${s.ar}</p><p class="sh-body" style="margin-top:6px">How you got it: ${s.how}.</p><div class="sh-actions" style="margin-top:16px"><button class="btn wide" data-say="${s.ar}" data-lang="ar">${ic('i-vol')}Hear it in Arabic</button></div></div>`);
    return;
  }
  if (d.say) {
    if (!speak(d.say, d.lang || 'ar', false, t)) toast('No Arabic voice on this device. Ask a grown-up to add one in settings.', 'c-listen-t');
    return;
  }
  if (d.who) { whoSel = d.who; $$('#who button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.who === whoSel))); sfx('tap'); return; }
  if (d.pakid) { paKid = d.pakid; renderParents(); $(`[data-pakid="${paKid}"]`).focus(); return; }
  if (d.sw) {
    const k = d.sw, v = t.getAttribute('aria-checked') !== 'true';
    t.setAttribute('aria-checked', String(v)); S.settings[k] = v;
    if (k === 'sound') { renderTop(); if (v) sfx('ok'); }
    save(); return;
  }
  if (d.day) { const i = +d.day; S.settings.days[i] = S.settings.days[i] ? 0 : 1; t.setAttribute('aria-pressed', String(!!S.settings.days[i])); return; }
  if (d.bill) { bill = d.bill; renderParents(); $(`[data-bill="${bill}"]`).focus(); return; }
  if (d.plan) { if (d.plan !== S.plan) planSheet(d.plan); return; }
  if (d.confirmPlan) {
    const p = PLANS.find(x => x.k === d.confirmPlan); S.plan = p.k; save();
    $('#planAct').innerHTML = `<div class="confirm" role="status"><b>${p.m ? 'Free trial started (demo)' : 'Switched to Free (demo)'}</b>A live app would confirm this through the app store you use and email you a receipt. Demo: nothing is sent and no payment is taken.</div><button class="btn wide" data-close data-autofocus>Done</button>`;
    $('#planAct .btn').focus(); confetti(80); renderParents(); return;
  }
  switch (d.act) {
    case 'poke': { react(t, Math.random() < .5 ? 'happy' : 'cheer'); sfx('ok'); const p = PRAISE[Math.random() * PRAISE.length | 0]; $('#helloTxt').innerHTML = `${p[0]} Tap a circle to learn!<small>${arS(p[1])}</small>`; break; }
    case 'get-app': toast('A live site would open the app download page here. Demo only.', 'c-learn'); break;
    case 'lock': lockParents(); holdBtn.focus(); break;
    case 'daily-chest': chestSheet(null); break;
    case 'save-settings': {
      S.settings.limit = +$('#limit').value; S.settings.bedAt = $('#bedAt').value; save(); renderParents();
      $('#setOk').innerHTML = `<div class="confirm" role="status"><b>Settings saved</b>A live app would sync these to ${KIDS[paKid].n}’s devices. Demo: nothing is sent.</div>`;
      sfx('ok'); break;
    }
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'limit') { const v = +e.target.value; $('#limOut').textContent = v + ' min'; e.target.style.setProperty('--p', (v - 10) / 50 * 100 + '%'); }
});
$('#helloMascot').addEventListener('click', () => { react($('#helloMascot'), 'happy'); sfx('ok'); const p = PRAISE[Math.random() * PRAISE.length | 0]; $('#helloTxt').innerHTML = `${p[0]} I’m Saqoor, your learning buddy.<small>${arS(p[1])}</small>`; });
$('#soundBtn').addEventListener('click', () => { S.settings.sound = !S.settings.sound; save(); renderTop(); if (S.settings.sound) sfx('ok'); toast(S.settings.sound ? 'Sound effects on' : 'Sound effects off', 'c-listen-t'); });
$('#lClose').addEventListener('click', askQuit);
$('#pStreak').addEventListener('click', () => openSheet(`<div class="center"><svg viewBox="0 0 32 32" style="width:96px;height:96px;margin:6px auto 0" aria-hidden="true"><use href="#c-flame"/></svg><h2 class="h-d" id="sheetH" style="font-size:30px">${S.streak}-day streak</h2><p class="sh-body" style="margin-top:4px">${S.lastDay === dayStr() ? 'You learned today. See you tomorrow!' : `Do one lesson today to make it ${S.streak + 1}.`}</p><div class="week" style="max-width:340px;margin:16px auto 0">${weekStrip()}</div><div class="sh-actions" style="margin-top:18px"><button class="btn wide" data-close data-autofocus>Got it</button></div></div>`));
$('#pXp').addEventListener('click', () => { const { lv, into } = level(); openSheet(`<div class="center"><svg viewBox="0 0 32 32" style="width:90px;height:90px;margin:6px auto 0" aria-hidden="true"><use href="#c-gem"/></svg><h2 class="h-d" id="sheetH" style="font-size:30px">${S.xp} XP · Level ${lv}</h2><p class="sh-body" style="margin-top:4px">${100 - into} XP to Level ${lv + 1}. This week: ${S.weekXp} XP.</p><div class="lvl" style="max-width:360px;margin:14px auto 0"><span>Lv ${lv}</span><div class="bar grape" role="progressbar" aria-label="Level progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${into}"><i style="width:${into}%"></i></div><span>Lv ${lv + 1}</span></div><div class="sh-actions" style="margin-top:18px"><button class="btn wide" data-close data-autofocus>Keep learning</button></div></div>`); });
$('#meBtn').addEventListener('click', () => { const { lv } = level(); openSheet(`<div class="sh-head"><span style="width:64px;height:64px;flex:none">${avatar(kid().a)}</span><div><small>Demo account</small><h2 id="sheetH">${kid().n}, age ${kid().age}</h2></div></div><p class="sh-body">Level ${lv} · ${S.xp} XP · ${STK.filter(s => S.stk[s.k]).length} stickers. Signed in with a one-tap demo account: no email, no password.</p><div class="sh-actions" style="margin-top:18px"><button class="btn wide sky" data-act="switch">Switch learner</button><button class="btn wide ghost" data-act="reset">Reset demo progress</button></div>`); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="switch"],[data-act="reset"]'); if (!b) return;
  if (b.dataset.act === 'reset') { try { localStorage.removeItem(KEY); } catch (er) { /* ignore */ } S = seed(); S.signed = true; save(); closeSheet(); renderAll(); setTab('learn'); toast('Demo progress reset.', 'c-refresh'); }
  else { closeSheet(); whoSel = S.kid === 'layla' ? 'yousef' : 'layla'; setTimeout(showWelcome, 200); }
});
$('#wGo').addEventListener('click', () => signIn(false));
$('#wParent').addEventListener('click', () => signIn(true));
$('#playMatch').addEventListener('click', () => { const T = TOPICS.find(x => x[0] === mTopic)[1]; startLesson({ t: 'match', set: mTopic, title: `Practice: ${T} match`, practice: 1, from: '#playMatch' }); });
$('#playListen').addEventListener('click', () => { const T = TOPICS.find(x => x[0] === lTopic)[1]; startLesson({ t: 'listen', set: lTopic, lang: lLang, title: `Practice: ${T} in ${lLang === 'ar' ? 'Arabic' : 'English'}`, practice: 1, from: '#playListen' }); });

/* leaderboard: tabs, refresh and pull-to-refresh */
function lbSet(v) {
  lbView = v;
  [['#lbTabL', 'league'], ['#lbTabF', 'friends']].forEach(([id, k]) => { const b = $(id); b.setAttribute('aria-selected', String(k === v)); b.tabIndex = k === v ? 0 : -1; });
  $('#lbPanel').setAttribute('aria-labelledby', v === 'league' ? 'lbTabL' : 'lbTabF');
  renderBoard();
}
$('#lbTabL').addEventListener('click', () => lbSet('league'));
$('#lbTabF').addEventListener('click', () => lbSet('friends'));
$('.seg-ctl').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') { e.preventDefault(); const v = lbView === 'league' ? 'friends' : 'league'; lbSet(e.key === 'Home' ? 'league' : e.key === 'End' ? 'friends' : v); $(lbView === 'league' ? '#lbTabL' : '#lbTabF').focus(); } });
function refreshBoard() {
  LEAGUE.forEach(k => { if (Math.random() < .5) bumpXp[k.n] = (bumpXp[k.n] || 0) + (Math.random() * 12 | 0) + 1; });
  renderBoard(); sfx('tap'); toast('League updated with this week’s latest XP.', 'c-board');
}
$('#refreshBoard').addEventListener('click', refreshBoard);
(() => {
  const main = $('#main'), ptr = $('#ptr'); let y0 = null, dy = 0;
  main.addEventListener('touchstart', e => { if (tab === 'board' && main.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  main.addEventListener('touchmove', e => {
    if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0);
    ptr.style.height = Math.min(70, dy * .5) + 'px'; ptr.style.transform = reduced() ? '' : `rotate(${dy * 2}deg)`;
  }, { passive: true });
  main.addEventListener('touchend', () => { if (y0 == null) return; if (dy > 110) refreshBoard(); y0 = null; ptr.style.transition = 'height .3s'; ptr.style.height = '0'; setTimeout(() => { ptr.style.transition = ''; }, 320); }, { passive: true });
})();

/* ---------------- boot ---------------- */
renderAll();
lastRank = myRank();
const h = (location.hash || '').slice(1);
setTab(TABS.includes(h) ? h : 'learn');
if (!S.signed) showWelcome();
setInterval(() => { if (tab === 'board') renderBoard(); }, 60000);
addEventListener('hashchange', () => { const x = location.hash.slice(1); if (TABS.includes(x) && x !== tab && !stack.length) setTab(x); });
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
})();
