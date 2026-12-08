/* Typing Trainer: touch typing lessons with a finger-coloured keyboard. Progress stays in localStorage. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const FN = ['left pinky', 'left ring finger', 'left middle finger', 'left index finger', 'right index finger', 'right middle finger', 'right ring finger', 'right pinky', 'thumb'];
  const FS = ['L pinky', 'L ring', 'L middle', 'L index', 'R index', 'R middle', 'R ring', 'R pinky'];
  const FING = {};
  [['`1qaz', 0], ['2wsx', 1], ['3edc', 2], ['45rtfgvb', 3], ['67yuhjnm', 4], ['8ik,', 5], ['9ol.', 6], ["0-=p[]\;'/", 7], [' ', 8]].forEach(([s, f]) => [...s].forEach((c) => { FING[c] = f; }));
  const ROWS = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', { l: 'back', w: 2, f: 7 }],
    [{ l: 'tab', w: 1.5, f: 0 }, ...'qwertyuiop[]', { k: '\\', w: 1.5 }],
    [{ l: 'caps', w: 1.75, f: 0 }, ...'asdfghjkl;', "'", { l: 'enter', w: 2.25, f: 7 }],
    [{ l: 'shift', id: 'ShiftL', w: 2.25, f: 0 }, ...'zxcvbnm,./', { l: 'shift', id: 'ShiftR', w: 2.75, f: 7 }],
    [{ sp: 1, w: 4 }, { k: ' ', l: 'space', w: 6.25 }, { sp: 1, w: 4.75 }]
  ];
  function buildKb(el) {
    const map = {};
    ROWS.forEach((r) => {
      const row = document.createElement('div'); row.className = 'tt-kr';
      r.forEach((k) => {
        if (typeof k === 'string') k = { k };
        const d = document.createElement('div'); d.className = 'tt-k'; d.style.flex = `${k.w || 1} 1 0`;
        if (k.sp) d.classList.add('is-sp');
        else {
          const f = k.f !== undefined ? k.f : FING[k.k]; d.style.setProperty('--f', `var(--f${f})`);
          d.textContent = k.l !== undefined ? k.l : k.k; if (k.l !== undefined) d.classList.add('is-sm');
          if (k.k === 'f' || k.k === 'j') d.classList.add('is-bump');
          if (k.k) map[k.k] = d; if (k.id) map[k.id] = d;
        }
        row.appendChild(d);
      });
      el.appendChild(row);
    });
    return map;
  }
  function buildFingers(el) {
    FS.forEach((n, i) => { const s = document.createElement('i'); s.textContent = n; s.style.setProperty('--f', `var(--f${i})`); if (i === 4) s.className = 'is-gap'; el.appendChild(s); });
    return [...el.children];
  }
  const KEYS = buildKb($('ttKb')), FEL = buildFingers($('ttFingers'));
  buildKb($('ttKb2')); buildFingers($('ttFingers2'));

  const WORDS = [...new Set(('a as ask all add sad dad lad fall hall half had has gas lag shall dash flash glass salad flask alas lass salsa gash hash saga the and for are but not you with his they she her have this from one word what were when your said there use each which how their will other about out many then them these some would make like him into time look two more write see number way could people than first water been call who oil its now find long down day did get come made may part over new sound take only little work know place year live back give most very after thing our just name good man think say great where help through much before line right too mean old any same tell boy follow came want show also around form three small set put end does another well large must big even such because turn here why went men read need land different home us move try kind hand picture again change off play spell air away animal house point page letter mother answer found study still learn should world high every near food between own below country plant last school father keep tree never start city earth eye light thought head under story saw left few while along might close something seem next hard open example begin life always those both paper together got group often run important until children side feet car mile night walk white sea began grow took river four carry state once book hear stop without second later miss idea enough eat face watch far real almost let above girl sometimes mountain cut young talk soon list song being leave family type quick lazy jazz zero size zone box mix exit fix six cave five verb numb bank').split(' '))];
  const NAMES = 'Ali Sara Omar Muscat Oman Monday April Dubai Nile Asia Friday June Kenya Paris Tokyo Venus Hana Yusuf Zara Rome Egypt Lima Bali Cairo Delhi Texas Wales Quito Iowa Ghana Jordan Uganda'.split(' ');
  const SENT = ['The quick brown fox jumps over the lazy dog.', 'Keep your eyes on the screen, not on your hands.', 'Slow and correct today is fast and correct next month.', 'Each finger has a home, and it returns there after every key.', 'Good work takes time, so type with a calm and steady beat.', 'A small mistake is a signal to slow down, not to stop.', 'Pack my box with five dozen liquor jugs.', 'Type the word, check the screen, and move on to the next.', 'Five minutes of careful practice beats an hour of rushing.', 'Find the bumps on the two index keys before you begin.', 'Most people can learn this in a day and master it in a month.', 'Write the plan, send the report, and close the laptop on time.'];

  const LESSONS = [
    { g: 'Home row', name: 'F and J', keys: 'fj', note: 'Index fingers on the two keys with bumps. Press, then rest back on the key.' },
    { name: 'D and K', keys: 'dk', note: 'Middle fingers. Keep the index fingers resting on F and J while you press.' },
    { name: 'S and L', keys: 'sl', note: 'Ring fingers. They are weaker, so press slowly and evenly.' },
    { name: 'A and ;', keys: 'a;', note: 'Pinkies. Do not let the whole hand lift when the pinky presses.' },
    { name: 'G and H', keys: 'gh', note: 'Index fingers reach one key inward, then come straight back to F and J.' },
    { name: 'Home row words', review: 1, note: 'Real words from the home row. Aim for 95% before leaving this row.' },
    { g: 'Top row', name: 'E and I', keys: 'ei', note: 'Middle fingers reach up and slightly left. Return to D and K each time.' },
    { name: 'R and U', keys: 'ru', note: 'Index fingers reach up from F and J.' },
    { name: 'T and Y', keys: 'ty', note: 'Index fingers again, reaching up and inward. The longest reach on this row.' },
    { name: 'W and O', keys: 'wo', note: 'Ring fingers reach up from S and L.' },
    { name: 'Q and P', keys: 'qp', note: 'Pinkies reach up. Keep the other fingers touching home.' },
    { name: 'Top row words', review: 1, note: 'Two rows together. Slow is fine. Looking down is not.' },
    { g: 'Bottom row', name: 'V and M', keys: 'vm', note: 'Index fingers curl down. V is down-right of F, M is down-right of J.' },
    { name: 'B and N', keys: 'bn', note: 'Index fingers reach down and inward. B belongs to the left index.' },
    { name: 'C and comma', keys: 'c,', note: 'Middle fingers curl down. A space follows every comma.' },
    { name: 'X and full stop', keys: 'x.', note: 'Ring fingers curl down.' },
    { name: 'Z and /', keys: 'z/', note: 'Pinkies curl down. The last two keys.' },
    { name: 'All letters', review: 1, note: 'Every letter is now unlocked. Pass this at 95% and the keyboard is yours.' },
    { g: 'Putting it together', name: 'Capitals', type: 'shift', note: 'Hold Shift with the pinky of the opposite hand, press the letter, release both.' },
    { name: 'Sentences', type: 'sent', note: 'Full sentences with capitals, commas and full stops. Keep an even beat.' },
    { name: 'Number row', type: 'num', note: 'Optional for day one. Each number uses the same finger as the letters below it.' },
    { g: 'Daily tools', name: 'Weak keys drill', type: 'weak', id: 'weak', note: 'Built from the keys you miss most.' },
    { name: '1-minute test', type: 'test', id: 'test', note: 'Type for 60 seconds. This is the only place where speed is the point.' }
  ];
  { let known = ''; LESSONS.forEach((l, i) => { if (l.keys) known += l.keys; l.known = known; l.id = l.id || `l${i + 1}`; l.num = l.type === 'weak' || l.type === 'test' ? '' : i + 1; }); }

  const rnd = (n) => Math.floor(Math.random() * n), pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wordsFrom = (known, must) => WORDS.filter((w) => [...w].every((c) => known.includes(c)) && (!must || [...must].some((c) => w.includes(c))));
  function chunks(focus, known, n) {
    const out = [];
    for (let i = 0; i < n; i++) { let s = ''; const len = 2 + rnd(3); for (let j = 0; j < len; j++) s += Math.random() < .55 ? pick([...focus]) : pick([...known]); out.push(s); }
    return out;
  }
  function gen(l) {
    if (l.type === 'sent') return shuffle(SENT).slice(0, 2).join(' ');
    if (l.type === 'test') return shuffle(SENT).slice(0, 9).join(' ');
    if (l.type === 'shift') return `Fj Jf Dk Kd Sl Ls ${shuffle(NAMES).slice(0, 13).join(' ')}`;
    if (l.type === 'num') { const a = ['12 34 56 78 90']; for (let i = 0; i < 12; i++) a.push(String(rnd(9990) + 10)); return a.join(' '); }
    if (l.type === 'weak') {
      const wk = weakKeys().map((x) => x.k).filter((k) => k !== ' '); const all = 'abcdefghijklmnopqrstuvwxyz';
      if (!wk.length) return shuffle(WORDS).slice(0, 22).join(' ');
      const letters = wk.filter((k) => all.includes(k)).join('');
      const ws = letters ? shuffle(wordsFrom(all, letters)).slice(0, 14) : [];
      return [...chunks(wk.join(''), 'asdfjkl', 8), ...ws].join(' ');
    }
    if (l.review) return shuffle(wordsFrom(l.known)).slice(0, 22).join(' ');
    const [a, b] = l.keys, parts = [`${a}${a}${a} ${b}${b}${b} ${a}${b} ${b}${a} ${a}${a}${b}${b} ${a}${b}${a}${b}`];
    parts.push(chunks(l.keys, l.known.replace(/[;,./]/g, '') || l.keys, 9).join(' '));
    let ws = shuffle(wordsFrom(l.known, l.keys)).slice(0, 10);
    if (ws.length < 5) ws = ws.concat(shuffle(wordsFrom(l.known)).slice(0, 8 - ws.length));
    if (l.keys.includes(',')) ws = ws.map((w, i) => (i % 3 === 1 ? `${w},` : w));
    if (l.keys.includes('.')) ws = ws.map((w, i) => (i % 3 === 2 ? `${w}.` : w));
    if (ws.length) parts.push(ws.join(' '));
    return parts.join(' ');
  }

  const STORE_KEY = 'ha-typing-trainer-v1';
  let store = { best: {}, keys: {}, hist: [], opt: { kb: true, dim: false } };
  try { const s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); if (s && s.best) store = Object.assign(store, s); } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ } };
  function weakKeys() {
    return Object.entries(store.keys).map(([k, v]) => ({ k, n: v.h + v.m, r: v.m / (v.h + v.m || 1) })).filter((x) => x.n >= 8 && x.r > .05).sort((a, b) => b.r - a.r).slice(0, 5);
  }

  const stage = $('ttStage');
  let cur = 0, text = '', pos = 0, wrong = 0, t0 = 0, done = false, spans = [], errs = new Set(), lastPass = false;
  const focusStage = () => stage.focus({ preventScroll: true });

  function renderLessons() {
    const el = $('ttLessons'); el.innerHTML = '';
    LESSONS.forEach((l, i) => {
      if (l.g) { const h = document.createElement('p'); h.className = 'tt-group'; h.textContent = l.g; el.appendChild(h); }
      const b = document.createElement('button'), best = store.best[l.id];
      b.type = 'button'; b.setAttribute('aria-pressed', i === cur);
      const passed = best && best.acc >= 95 && l.type !== 'test' && l.type !== 'weak';
      b.innerHTML = `<span class="tt-n">${passed ? '<span class="tt-ok">✓</span>' : l.num}</span><span>${l.name}</span><span class="tt-b">${best ? (l.type === 'test' ? `${best.wpm} wpm` : `${best.acc}%`) : ''}</span>`;
      b.addEventListener('click', () => { start(i); focusStage(); });
      el.appendChild(b);
    });
  }
  function start(i) {
    cur = i; const l = LESSONS[i]; text = gen(l); pos = 0; wrong = 0; t0 = 0; done = false; errs = new Set();
    $('ttTitle').textContent = (l.num ? `${l.num}. ` : '') + l.name;
    let note = l.note;
    if (l.type === 'weak') { const wk = weakKeys(); note = wk.length ? `Built from the keys you miss most: ${wk.map((x) => (x.k === ' ' ? 'space' : x.k.toUpperCase())).join(' ')}.` : 'No weak keys recorded yet, so this round uses common words. Finish a few lessons first.'; }
    $('ttNote').textContent = note;
    const box = $('ttText'); box.innerHTML = ''; spans = []; box.hidden = false; $('ttResult').hidden = true;
    let w = null;
    [...text].forEach((c) => {
      if (!w) { w = document.createElement('span'); w.className = 'tt-w'; box.appendChild(w); }
      const s = document.createElement('span'); s.className = 'tt-c'; s.textContent = c === ' ' ? ' ' : c; w.appendChild(s); spans.push(s);
      if (c === ' ') w = null;
    });
    renderLessons(); paint(); stats();
    const list = $('ttLessons'), on = list.querySelector('button[aria-pressed="true"]');
    if (on) { const top = on.offsetTop - list.offsetTop; if (top < list.scrollTop || top + on.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = Math.max(0, top - 60); }
  }
  function paint() {
    spans.forEach((s, i) => { s.className = `tt-c${i < pos ? ' is-done' : ''}${errs.has(i) ? ' is-err' : ''}${i === pos && !done ? ' is-cur' : ''}`; });
    Object.values(KEYS).forEach((k) => k.classList.remove('is-next')); FEL.forEach((f) => f.classList.remove('is-on'));
    if (done || pos >= text.length) { $('ttSay').textContent = ''; return; }
    const c = text[pos], low = c.toLowerCase(), f = FING[low];
    if (KEYS[low]) KEYS[low].classList.add('is-next');
    if (f < 8) FEL[f].classList.add('is-on');
    let say;
    if (c === ' ') say = 'Space with either thumb';
    else if (c !== low) { const left = f <= 3; KEYS[left ? 'ShiftR' : 'ShiftL'].classList.add('is-next'); FEL[left ? 7 : 0].classList.add('is-on'); say = `Hold ${left ? 'right' : 'left'} Shift with your ${left ? 'right' : 'left'} pinky, press ${c} with your ${FN[f]}`; }
    else say = `${c === ';' ? 'Semicolon' : c === ',' ? 'Comma' : c === '.' ? 'Full stop' : c === '/' ? 'Slash' : c.toUpperCase()} with your ${FN[f]}`;
    $('ttSay').textContent = say;
  }
  function calc() {
    const secs = t0 ? (Date.now() - t0) / 1000 : 0;
    return { secs, wpm: secs > 1 ? Math.round(pos / 5 / (secs / 60)) : 0, acc: pos + wrong ? Math.round(pos / (pos + wrong) * 100) : 100 };
  }
  function stats() {
    const c = calc(); $('ttWpm').textContent = c.wpm; $('ttAcc').textContent = `${c.acc}%`;
    const s = Math.floor(c.secs); $('ttTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  function finish() {
    done = true; const c = calc(), l = LESSONS[cur]; stats();
    const b = store.best[l.id] || { wpm: 0, acc: 0, runs: 0 };
    const isTest = l.type === 'test';
    if (isTest) { if (c.acc >= 90 && c.wpm > b.wpm) { b.wpm = c.wpm; b.acc = c.acc; } else if (!b.runs) b.acc = c.acc; }
    else if (c.acc > b.acc || (c.acc === b.acc && c.wpm > b.wpm)) { b.acc = c.acc; b.wpm = c.wpm; }
    b.runs++; store.best[l.id] = b;
    store.hist.push({ t: Date.now(), id: l.id, wpm: c.wpm, acc: c.acc }); if (store.hist.length > 200) store.hist.shift(); save();
    lastPass = c.acc >= 95; const hasNext = cur < LESSONS.length - 1 && !isTest && l.type !== 'weak';
    const verdict = isTest ? (c.acc >= 95 ? 'That is your score for today. Run it again tomorrow.' : 'Speed without accuracy does not count yet. Slow down until you reach 95%.')
      : lastPass ? (hasNext ? 'Passed. Move to the next lesson.' : 'Clean round. Run it again or switch drills.')
        : 'Below 95%. Repeat this one more slowly, and give every key a full beat.';
    $('ttResult').innerHTML = `<div class="tt-result-row"><div><b class="${lastPass ? 'is-pass' : 'is-fail'}">${c.acc}%</b><span>Accuracy</span></div><div><b>${c.wpm}</b><span>Words per minute</span></div><div><b>${wrong}</b><span>Wrong keys</span></div></div><p>${verdict}</p><div class="tt-actions"><button type="button" id="ttAgain" class="tk-btn tk-btn-sm ${lastPass && hasNext ? 'tk-btn-soft' : 'tk-btn-primary'}">Repeat</button>${hasNext ? `<button type="button" id="ttNext" class="tk-btn tk-btn-sm ${lastPass ? 'tk-btn-primary' : 'tk-btn-soft'}">Next lesson</button>` : ''}<small>Enter does the highlighted one</small></div>`;
    $('ttText').hidden = true; $('ttResult').hidden = false;
    $('ttAgain').addEventListener('click', () => { start(cur); focusStage(); });
    if (hasNext) $('ttNext').addEventListener('click', () => { start(cur + 1); focusStage(); });
    paint(); renderLessons();
  }
  function warn(msg) { $('ttWarn').textContent = msg || ''; $('ttWarn').hidden = !msg; }

  stage.addEventListener('keydown', (e) => {
    if (e.target !== stage || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { start(cur); return; }
    if (done) { if (e.key === 'Enter') { e.preventDefault(); start(lastPass && $('ttNext') ? cur + 1 : cur); } return; }
    if (e.key.length !== 1) return;
    e.preventDefault();
    if (e.key.charCodeAt(0) > 126) { warn('Your keyboard is not set to English. Switch the input language, then carry on.'); return; }
    warn(e.getModifierState && e.getModifierState('CapsLock') ? 'Caps Lock is on. Turn it off and use Shift for capitals.' : '');
    const exp = text[pos], kk = exp.toLowerCase(); store.keys[kk] = store.keys[kk] || { h: 0, m: 0 };
    if (!t0) t0 = Date.now();
    if (e.key === exp) {
      store.keys[kk].h++; pos++;
      if (pos >= text.length) { finish(); return; }
      paint();
    } else {
      wrong++; if (!errs.has(pos)) store.keys[kk].m++; errs.add(pos);
      const s = spans[pos]; s.classList.add('is-err', 'is-miss'); setTimeout(() => s.classList.remove('is-miss'), 180);
      const el = KEYS[e.key.toLowerCase()]; if (el) { el.classList.add('is-bad'); setTimeout(() => el.classList.remove('is-bad'), 220); }
    }
    stats();
  });
  setInterval(() => {
    if (done || !t0) return; stats();
    if (LESSONS[cur].type === 'test' && Date.now() - t0 >= 60000) finish();
  }, 250);

  function applyOpt() { $('ttKb').hidden = !store.opt.kb; $('ttKb').classList.toggle('is-dim', !!store.opt.dim); $('ttOptKb').checked = store.opt.kb; $('ttOptDim').checked = store.opt.dim; }
  $('ttOptKb').addEventListener('change', (e) => { store.opt.kb = e.target.checked; save(); applyOpt(); focusStage(); });
  $('ttOptDim').addEventListener('change', (e) => { store.opt.dim = e.target.checked; save(); applyOpt(); focusStage(); });

  function renderProgress() {
    const core = LESSONS.filter((l) => l.num), passed = core.filter((l) => store.best[l.id] && store.best[l.id].acc >= 95).length;
    const t = store.best.test, runs = store.hist.length;
    const avg = runs ? Math.round(store.hist.slice(-10).reduce((s, h) => s + h.acc, 0) / Math.min(10, runs)) : 0;
    $('ttTiles').innerHTML = `<div class="tt-tile"><b>${passed}/${core.length}</b><span>Lessons passed at 95%</span></div><div class="tt-tile"><b>${t && t.wpm ? t.wpm : '–'}</b><span>Best 1-minute test, WPM</span></div><div class="tt-tile"><b>${runs ? `${avg}%` : '–'}</b><span>Accuracy, last 10 rounds</span></div><div class="tt-tile"><b>${runs}</b><span>Rounds typed</span></div>`;
    const h = store.hist.slice(-40), max = Math.max(10, ...h.map((x) => x.wpm));
    $('ttChart').innerHTML = h.map((x) => `<div class="${x.acc >= 95 ? 'is-good' : ''}" style="height:${Math.max(3, x.wpm / max * 100)}%" title="${x.wpm} WPM, ${x.acc}%"></div>`).join('');
    $('ttChartNote').textContent = h.length ? `The chart scale tops out at ${max} WPM. Green rounds were at 95% accuracy or better.` : 'No rounds yet. Finish a lesson and it shows up here.';
    const wk = weakKeys();
    $('ttChips').innerHTML = wk.length ? wk.map((x) => `<span>${x.k === ' ' ? 'space' : x.k.toUpperCase()} · ${Math.round(x.r * 100)}% missed</span>`).join('') : '<span class="tt-muted" style="background:none;box-shadow:none;padding:0;font:inherit">Nothing stands out yet.</span>';
  }
  function showTab(name) {
    $('ttPractice').hidden = name !== 'practice'; $('ttProgress').hidden = name !== 'progress';
    document.querySelectorAll('[data-tt-tab]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ttTab === name));
    if (name === 'progress') renderProgress();
  }
  document.querySelectorAll('[data-tt-tab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.ttTab)));
  $('ttGoWeak').addEventListener('click', () => { showTab('practice'); start(LESSONS.findIndex((l) => l.type === 'weak')); focusStage(); });
  let armed = false;
  $('ttReset').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!armed) { armed = true; btn.textContent = 'Click again to erase everything'; setTimeout(() => { armed = false; btn.textContent = 'Erase my progress'; }, 4000); return; }
    store = { best: {}, keys: {}, hist: [], opt: store.opt }; save(); armed = false; btn.textContent = 'Erase my progress'; renderProgress(); renderLessons();
  });

  $('ttNew').addEventListener('click', () => { start(cur); focusStage(); });
  const studio = document.querySelector('.tt .tk-studio'), fullBtn = $('ttFull');
  if (fullBtn && studio && document.fullscreenEnabled && studio.requestFullscreen) {
    fullBtn.hidden = false;
    fullBtn.addEventListener('click', () => {
      const p = document.fullscreenElement ? document.exitFullscreen() : studio.requestFullscreen();
      if (p && p.catch) p.catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => {
      const on = document.fullscreenElement === studio;
      fullBtn.setAttribute('aria-pressed', on);
      fullBtn.querySelector('span').textContent = on ? 'Exit full screen' : 'Full screen';
      if (!$('ttPractice').hidden) focusStage();
    });
  }

  applyOpt();
  let first = LESSONS.findIndex((l) => l.num && !(store.best[l.id] && store.best[l.id].acc >= 95));
  if (first < 0) first = 0;
  start(first);
})();
