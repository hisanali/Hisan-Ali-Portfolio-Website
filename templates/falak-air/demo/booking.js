// Falak Airways: flight search, fares, passengers, review and the boarding pass. Nothing leaves the page.
import { seatById, store } from '/templates/falak-air/demo/seats.js';
import { DEST } from '/templates/falak-air/demo/i18n.js';
import { $, $$, esc, reduced, ui, t, omr, cityName, onLang, dateFmt, toast } from '/templates/falak-air/demo/ui.js';

const MULT = { light: 1, classic: 1.22, flex: 1.5, business: 3.1 }, FARES = ['light', 'classic', 'flex', 'business'];
const day = (d, n = 0) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + n); return x; };
const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const mod = (a, n) => ((a % n) + n) % n;
const half = (v) => Math.round(v * 2) / 2;
const dur = (m) => t('flightTime', Math.floor(m / 60), m % 60);
const CAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
const ARC = '<svg viewBox="0 0 90 16" preserveAspectRatio="none" aria-hidden="true"><path d="M2 13Q45-6 88 13" stroke-dasharray="3 4"/></svg>';
const WORD = '<svg viewBox="0 0 132 22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6"><path d="M14.600 1.300H1.300v19.400M1.300 11h10.500"/><path d="M26.600 20.700 36.500 1.300l9.900 19.400"/><path d="M58.900 1.300v19.400h13"/><path d="M83.400 20.700 93.300 1.300l9.900 19.400"/><path d="M115.700 1.300v19.400M130.300 1.300 115.700 13.300M120 9.900l10.600 10.800"/></g></svg>';

export function flightsFor(dest, date, back) {
  const times = dest.n === 3 ? [445, 820, 1215] : [550, 1295], di = DEST.indexOf(dest), wk = [5, 6].includes(date.getDay()) ? 1.08 : 1;
  return times.map((tm, i) => {
    let dep = tm + di * 5;
    if (back) dep = Math.round(mod(dep + dest.mins + dest.tz * 60 + 85, 1440) / 5) * 5 % 1440;
    const abs = dep + dest.mins + (back ? -dest.tz : dest.tz) * 60;
    return { i, no: 'FLK ' + (dest.base + i * 2 + (back ? 1 : 0)), dep, arr: mod(abs, 1440), plus: Math.floor(abs / 1440), k: [1, 1.12, 0.94][i] * wk };
  });
}

export function initBooking({ openSeats3D, openSeatDialog }) {
  const main = $('#bk-main'), sum = $('#bk-sum'), steps = $$('#bk-steps li');
  const today = day(new Date()), maxDay = day(today, 330);
  const B = { step: 0, trip: 'return', to: 'DXB', dep: day(today, 10), ret: day(today, 16), pax: 1, cabin: 'economy', flight: null, fare: null, back: null, names: [{ first: '', last: '' }], email: '', phone: '', pay: 'card', ref: '' };
  const dest = () => DEST.find((d) => d.c === B.to);
  const outs = () => flightsFor(dest(), B.dep, false), backs = () => flightsFor(dest(), B.ret, true);
  const price = (f, fare) => half(dest().price * f.k * MULT[fare]);
  const paxTxt = () => t('paxN')[B.pax === 1 ? 0 : 1].replace('{0}', B.pax);
  const seatType = (s) => (s.cabin === 'business' ? t('kind.suite') : t('kind.' + s.kind) + (s.extra ? ', ' + t('extra') : ''));

  function seatState() {
    const s = store.selected && seatById(store.selected);
    if (!s) return { s: null, fee: 0, bad: null };
    if (!B.fare) return { s, fee: 0, bad: null };
    if (s.cabin === 'business' && B.fare !== 'business') return { s, fee: 0, bad: 'biz' };
    if (s.cabin === 'economy' && B.fare === 'business') return { s, fee: 0, bad: 'eco' };
    return { s, fee: B.fare === 'light' ? s.price : B.fare === 'classic' && s.extra ? 12 : 0, bad: null };
  }
  function totals() {
    if (B.flight == null || !B.fare) return null;
    const o = price(outs()[B.flight], B.fare);
    let per = o;
    if (B.trip === 'return') per = half((o + price(backs()[B.back == null ? 0 : B.back], B.fare)) * 0.95);
    const st = seatState(), fare = per * B.pax, seat = st.bad ? 0 : st.fee, tax = half((fare + seat) * 0.09);
    return { per, fare, seat, tax, total: fare + seat + tax };
  }

  /* ----- summary ----- */
  function renderSum() {
    const d = dest(), tt = totals(), st = seatState(), f = B.flight != null ? outs()[B.flight] : null;
    const dates = dateFmt(B.dep) + (B.trip === 'return' ? ' – ' + dateFmt(B.ret) : '');
    let seatBox;
    if (st.s) {
      seatBox = `<p><b>${esc(t('seatIs', st.s.id, seatType(st.s)))}</b>${st.bad ? '' : st.s.cabin === 'business' ? ' · ' + esc(t('included')) : B.fare ? ' · ' + (st.fee ? esc(omr(st.fee)) : esc(t('included'))) : ' · ' + esc(omr(st.s.price))}</p>
        ${st.bad ? `<p role="alert">${esc(st.bad === 'biz' ? t('mismatchBiz', st.s.id, t('fare.' + B.fare)) : t('mismatchEco', st.s.id))}</p>` : ''}
        <div class="row">${st.bad === 'biz' ? `<button class="btn" type="button" data-act="tobiz">${esc(t('switchBiz'))}</button>` : ''}<button class="btn" type="button" data-act="plan">${esc(st.bad ? t('chooseOther') : t('seatPlan'))}</button><button class="btn" type="button" data-act="see3d">${esc(t('see3d'))}</button></div>`;
    } else seatBox = `<p>${esc(t('noSeat'))}</p><div class="row"><button class="btn" type="button" data-act="plan">${esc(t('seatPlan'))}</button><button class="btn" type="button" data-act="pick3d">${esc(t('seat3d'))}</button></div>`;
    sum.innerHTML = `<h3>${esc(t('sumH'))}</h3>
      <p class="sum-route"><span>MCT</span>${ARC}<span>${d.c}</span></p><p class="sum-cities">${esc(t('resFor', t('muscat'), cityName(d)))}</p>
      <dl class="sum-list"><div><dt>${esc(t('dateL'))}</dt><dd>${esc(dates)}</dd></div><div><dt>${esc(t('paxL'))}</dt><dd>${esc(paxTxt())}</dd></div>
      ${f ? `<div><dt>${esc(t('flightL'))}</dt><dd dir="ltr">${f.no} · ${hm(f.dep)}</dd></div><div><dt>${esc(t('fareL'))}</dt><dd>${esc(t('fare.' + B.fare))}</dd></div>` : ''}</dl>
      <div class="sum-seat">${seatBox}</div>
      <p class="sum-total"><span>${esc(tt ? t('total') : t('fromP'))}</span><b>${esc(omr(tt ? tt.total : d.price))}</b></p>`;
  }
  sum.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'plan') openSeatDialog(a);
    else if (act === 'pick3d') openSeats3D(B.fare === 'business' || (!B.fare && B.cabin === 'business') ? 'business' : null);
    else if (act === 'see3d') openSeats3D(undefined, true);
    else if (act === 'tobiz') { B.fare = 'business'; render(); toast(t('fare.business')); }
  });

  /* ----- step 1: search ----- */
  let cal = null;
  function renderSearch() {
    main.innerHTML = `<form class="srch card" id="srch" novalidate>
      <div class="seg trip" role="group" aria-label="${esc(t('trip.return'))} / ${esc(t('trip.oneway'))}"><button type="button" data-trip="return" aria-pressed="${B.trip === 'return'}">${esc(t('trip.return'))}</button><button type="button" data-trip="oneway" aria-pressed="${B.trip === 'oneway'}">${esc(t('trip.oneway'))}</button></div>
      <div class="f f-from"><span class="lab" id="lab-from">${esc(t('from'))}</span><div class="ctl fixed" role="group" aria-labelledby="lab-from">${esc(t('muscat'))} <span>MCT</span></div></div>
      <div class="f f-to"><label for="s-to">${esc(t('to'))}</label><select id="s-to">${DEST.map((d) => `<option value="${d.c}"${d.c === B.to ? ' selected' : ''}>${esc(cityName(d))} (${d.c})</option>`).join('')}</select></div>
      <div class="f f-date"><span class="lab" id="lab-dep">${esc(t('depart'))}</span><button type="button" class="datebtn" id="d-dep" data-cal="dep" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="lab-dep d-dep"><span>${esc(dateFmt(B.dep))}</span>${CAL}</button></div>
      <div class="f f-date"><span class="lab" id="lab-ret">${esc(t('ret'))}</span><button type="button" class="datebtn" id="d-ret" data-cal="ret" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="lab-ret d-ret"${B.trip === 'oneway' ? ' disabled' : ''}><span>${B.trip === 'oneway' ? '—' : esc(dateFmt(B.ret))}</span>${CAL}</button></div>
      <div class="f f-pax"><span class="lab" id="lab-pax">${esc(t('pax'))}</span><div class="stepper" role="group" aria-labelledby="lab-pax"><button type="button" data-pax="-1" aria-label="${esc(t('fewer'))}"${B.pax <= 1 ? ' disabled' : ''}>−</button><output id="pax-out" aria-live="polite">${B.pax}</output><button type="button" data-pax="1" aria-label="${esc(t('more'))}"${B.pax >= 6 ? ' disabled' : ''}>+</button></div></div>
      <div class="f f-cabin"><label for="s-cabin">${esc(t('cabinL'))}</label><select id="s-cabin"><option value="economy"${B.cabin === 'economy' ? ' selected' : ''}>${esc(t('cabin.economy'))}</option><option value="business"${B.cabin === 'business' ? ' selected' : ''}>${esc(t('cabin.business'))}</option></select></div>
      <button class="btn btn-gold go" type="submit">${esc(t('search'))}</button>
      <div class="cal" id="cal" role="dialog" aria-modal="false" hidden></div></form>`;
    cal = null;
  }
  function openCal(which, btn) {
    const el = $('#cal'); if (!el) return;
    if (cal && cal.which === which) { closeCal(true); return; }
    closeCal(false);
    const min = which === 'ret' ? B.dep : today, cur = B[which];
    cal = { which, btn, min, focus: new Date(cur), month: new Date(cur.getFullYear(), cur.getMonth(), 1) };
    el.hidden = false; el.setAttribute('aria-label', t('calPick', t(which === 'dep' ? 'depart' : 'ret')));
    const fld = btn.parentElement, wide = innerWidth > 620;
    el.style.insetInlineStart = wide ? 'auto' : ''; el.style.top = wide ? fld.offsetTop + fld.offsetHeight + 'px' : '';
    el.style.left = wide ? Math.max(0, Math.min(fld.offsetLeft, el.parentElement.clientWidth - 334)) + 'px' : '';
    btn.setAttribute('aria-expanded', 'true');
    drawCal(true);
  }
  function closeCal(refocus) {
    if (!cal) return;
    const el = $('#cal'); if (el) el.hidden = true;
    cal.btn.setAttribute('aria-expanded', 'false');
    if (refocus) cal.btn.focus();
    cal = null;
  }
  function drawCal(focus) {
    const el = $('#cal'), m = cal.month, y = m.getFullYear(), mo = m.getMonth(), first = new Date(y, mo, 1).getDay(), n = new Date(y, mo + 1, 0).getDate();
    const names = [...Array(7)].map((_, i) => dateFmt(new Date(2026, 1, 1 + i), { weekday: 'short' }));
    const ok = (d) => d >= cal.min && d <= maxDay;
    let cells = '', dnum = 1 - first;
    for (let w = 0; w < 6 && dnum <= n; w++) {
      cells += '<tr>';
      for (let c = 0; c < 7; c++, dnum++) {
        if (dnum < 1 || dnum > n) { cells += '<td></td>'; continue; }
        const d = new Date(y, mo, dnum), sel = +d === +B[cal.which], foc = +d === +cal.focus;
        cells += `<td><button type="button" data-d="${dnum}" tabindex="${foc ? 0 : -1}" aria-label="${esc(dateFmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}" aria-pressed="${sel}"${ok(d) ? '' : ' aria-disabled="true"'} class="${+d === +today ? 'is-today' : ''}">${dnum}</button></td>`;
      }
      cells += '</tr>';
    }
    const prevOk = new Date(y, mo, 0) >= cal.min, nextOk = new Date(y, mo + 1, 1) <= maxDay;
    el.innerHTML = `<div class="cal-top"><button type="button" class="round" data-m="-1" aria-label="${esc(t('prevM'))}"${prevOk ? '' : ' disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><p id="cal-m" aria-live="polite">${esc(dateFmt(m, { month: 'long', year: 'numeric' }))}</p><button type="button" class="round" data-m="1" aria-label="${esc(t('nextM'))}"${nextOk ? '' : ' disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button></div>
      <table role="grid" aria-labelledby="cal-m"><thead><tr>${names.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${cells}</tbody></table><p class="cal-foot"><span>${esc(t('calHelp'))}</span></p>`;
    if (focus) { const b = $('td button[tabindex="0"]', el) || $('td button:not([aria-disabled])', el); if (b) b.focus(); }
  }
  function calMove(days, months) {
    let d = new Date(cal.focus);
    if (months) d = new Date(d.getFullYear(), d.getMonth() + months, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + months + 1, 0).getDate())); else d.setDate(d.getDate() + days);
    if (d < cal.min) d = new Date(cal.min); if (d > maxDay) d = new Date(maxDay);
    cal.focus = d; cal.month = new Date(d.getFullYear(), d.getMonth(), 1); drawCal(true);
  }
  function pickDate(d) {
    if (d < cal.min || d > maxDay) return;
    B[cal.which] = d;
    if (cal.which === 'dep' && B.ret <= B.dep) B.ret = day(B.dep, 6);
    const btn = cal.btn; closeCal(false);
    $('#d-dep span').textContent = dateFmt(B.dep); if (B.trip === 'return') $('#d-ret span').textContent = dateFmt(B.ret);
    btn.focus(); renderSum();
  }

  /* ----- step 2: flights and fares ----- */
  function renderResults() {
    const d = dest(), list = outs();
    main.innerHTML = `<div class="res-top"><p tabindex="-1" id="res-h">${esc(t('resFor', t('muscat'), cityName(d)))}<span>${esc(dateFmt(B.dep, { weekday: 'long', day: 'numeric', month: 'long' }))} · ${esc(paxTxt())} · ${esc(t('out'))}</span></p><button class="btn btn-ghost btn-sm" type="button" data-go="0">${esc(t('change'))}</button></div>
      <div class="flights">${list.map((f) => `<article class="flt" data-f="${f.i}"><div class="flt-top"><div class="flt-t"><b>${hm(f.dep)}</b><span>MCT</span></div><div class="flt-line"><span>${esc(dur(d.mins))}</span><i></i><span>${esc(t('nonstop'))}</span></div><div class="flt-t"><b>${hm(f.arr)}${f.plus ? '<sup>+1</sup>' : ''}</b><span>${d.c}</span></div><span class="flt-no">${f.no}</span></div>
        <div class="fares" role="group" aria-label="${esc(t('pickFare', f.no))}">${FARES.map((k) => `<button type="button" class="fare${k === 'business' ? ' is-biz' : ''}" data-fare="${k}" aria-pressed="false"><b>${esc(t('fare.' + k))}</b><span class="p">${esc(omr(price(f, k)))}</span><small>${esc(t('fareD.' + k))}</small></button>`).join('')}</div></article>`).join('')}</div>
      ${B.trip === 'return' ? `<div class="ret"><h3>${esc(t('retFlight'))} · ${esc(dateFmt(B.ret))}</h3><div class="ret-list" role="group" aria-label="${esc(t('retFlight'))}">${backs().map((f) => `<button type="button" data-back="${f.i}" aria-pressed="false"><b>${hm(f.dep)} → ${hm(f.arr)}${f.plus ? ' +1' : ''}</b><span dir="ltr">${f.no} · ${d.c} → MCT</span></button>`).join('')}</div><p class="small" style="margin-top:10px">${esc(t('retSame'))}</p></div>` : ''}
      <p class="note warn" id="res-err" role="alert" hidden></p>
      <div class="bk-nav"><button class="btn btn-ghost" type="button" data-go="0">${esc(t('backBtn'))}</button><button class="btn btn-ink" type="button" data-next="2">${esc(t('cont'))}</button></div>`;
    markPicks();
  }
  function markPicks() {
    for (const a of $$('.flt', main)) {
      const on = +a.dataset.f === B.flight; a.classList.toggle('is-picked', on);
      for (const b of $$('.fare', a)) b.setAttribute('aria-pressed', String(on && b.dataset.fare === B.fare));
    }
    for (const b of $$('[data-back]', main)) b.setAttribute('aria-pressed', String(+b.dataset.back === B.back));
  }

  /* ----- step 3: passengers ----- */
  function renderPax() {
    while (B.names.length < B.pax) B.names.push({ first: '', last: '' });
    B.names.length = B.pax;
    main.innerHTML = `<form id="paxf" novalidate>${B.names.map((n, i) => `<fieldset class="card pax" style="border:1px solid var(--line-d);margin:0 0 14px"><legend class="sr" style="font:400 1.2rem/1.2 var(--disp);padding:0 8px">${esc(t('paxH', i + 1))}</legend><div class="form-grid">
        <div class="f"><label for="p${i}f">${esc(t('first'))}</label><input id="p${i}f" data-n="${i}" data-k="first" autocomplete="${i ? 'off' : 'given-name'}" value="${esc(n.first)}" required></div>
        <div class="f"><label for="p${i}l">${esc(t('last'))}</label><input id="p${i}l" data-n="${i}" data-k="last" autocomplete="${i ? 'off' : 'family-name'}" value="${esc(n.last)}" required></div></div></fieldset>`).join('')}
      <fieldset class="card pax" style="border:1px solid var(--line-d);margin:0"><legend style="font:400 1.2rem/1.2 var(--disp);padding:0 8px">${esc(t('contact'))}</legend><div class="form-grid">
        <div class="f"><label for="b-email">${esc(t('email'))}</label><input id="b-email" type="email" autocomplete="email" inputmode="email" value="${esc(B.email)}" required></div>
        <div class="f"><label for="b-phone">${esc(t('phone'))}</label><input id="b-phone" type="tel" autocomplete="tel" inputmode="tel" value="${esc(B.phone)}"></div></div>
        <p class="note">${esc(t('noId'))}</p></fieldset>
      <p class="note warn" id="pax-err" role="alert" hidden></p>
      <div class="bk-nav"><button class="btn btn-ghost" type="button" data-go="1">${esc(t('backBtn'))}</button><button class="btn btn-ink" type="submit">${esc(t('cont'))}</button></div></form>`;
  }
  function fieldErr(inp, msg) {
    const f = inp.closest('.f'); let e = $('.err', f);
    if (!msg) { if (e) e.remove(); inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); return; }
    if (!e) { e = document.createElement('span'); e.className = 'err'; e.id = inp.id + '-e'; f.append(e); }
    e.textContent = msg; inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', e.id);
  }
  function checkPax() {
    let bad = null;
    for (const inp of $$('#paxf input[data-k]')) { const ok = inp.value.trim().length > 0; fieldErr(inp, ok ? '' : t('errName')); if (!ok && !bad) bad = inp; }
    const em = $('#b-email'), okE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
    fieldErr(em, okE ? '' : t('errEmail')); if (!okE && !bad) bad = em;
    if (bad) { bad.focus(); return false; }
    const st = seatState(), err = $('#pax-err');
    if (st.bad) { err.hidden = false; err.textContent = st.bad === 'biz' ? t('mismatchBiz', st.s.id, t('fare.' + B.fare)) : t('mismatchEco', st.s.id); sum.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' }); return false; }
    return true;
  }

  /* ----- step 4: review ----- */
  function renderReview() {
    const d = dest(), f = outs()[B.flight], r = B.trip === 'return' ? backs()[B.back] : null, tt = totals(), st = seatState();
    main.innerHTML = `<div class="rev"><div class="card"><h3 tabindex="-1" id="rev-h">${esc(t('review'))}</h3><dl class="rev-rows">
        <div><dt>${esc(t('out'))} · ${esc(dateFmt(B.dep))}</dt><dd class="m">${f.no} · MCT ${hm(f.dep)} → ${d.c} ${hm(f.arr)}${f.plus ? ' +1' : ''}</dd></div>
        ${r ? `<div><dt>${esc(t('ret'))} · ${esc(dateFmt(B.ret))}</dt><dd class="m">${r.no} · ${d.c} ${hm(r.dep)} → MCT ${hm(r.arr)}${r.plus ? ' +1' : ''}</dd></div>` : ''}
        <div><dt>${esc(t('paxL'))}</dt><dd>${B.names.map((n) => esc(n.first + ' ' + n.last)).join('<br>')}</dd></div>
        <div><dt>${esc(t('seatL'))}</dt><dd>${st.s ? esc(t('seatIs', st.s.id, seatType(st.s))) : esc(t('atCheckin'))}</dd></div>
        <div><dt>${esc(t('fare.' + B.fare))} × ${B.pax}</dt><dd class="m">${esc(omr(tt.fare))}</dd></div>
        ${st.s ? `<div><dt>${esc(t('seatFee', st.s.id))}</dt><dd class="m">${tt.seat ? esc(omr(tt.seat)) : esc(t('included'))}</dd></div>` : ''}
        <div><dt>${esc(t('taxes'))}</dt><dd class="m">${esc(omr(tt.tax))}</dd></div>
        <div class="tot"><dt>${esc(t('total'))}</dt><dd class="m">${esc(omr(tt.total))}</dd></div></dl></div>
      <div class="card"><fieldset class="pay"><legend>${esc(t('payH'))}</legend>${['card', 'shop', 'stars'].map((k) => `<label><input type="radio" name="pay" value="${k}"${B.pay === k ? ' checked' : ''}><span>${esc(t('pay.' + k)[0])}<small>${esc(t('pay.' + k)[1])}</small></span></label>`).join('')}</fieldset></div>
      <div class="bk-nav"><button class="btn btn-ghost" type="button" data-go="2">${esc(t('backBtn'))}</button><button class="btn btn-gold" type="button" data-confirm>${esc(t('confirm'))}</button></div></div>`;
  }

  /* ----- confirmation ----- */
  function renderDone() {
    const d = dest(), f = outs()[B.flight], st = seatState(), n = B.names[0], bizFare = B.fare === 'business';
    const name = (n.first + ' ' + n.last).trim(), board = hm(mod(f.dep - 40, 1440)), gate = 'B' + (2 + (f.i * 3 + DEST.indexOf(d)) % 7), seat = st.s && !st.bad ? st.s.id : '—';
    const date = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(B.dep).toUpperCase();
    const bp = t('bp');
    main.innerHTML = `<div class="done card"><h3 tabindex="-1" id="done-h">${esc(t('doneH', n.first.trim()))}</h3><p>${esc(t('doneP'))}</p>
      <div class="bp" role="img" aria-label="Boarding pass: ${esc(name)}, flight ${f.no}, Muscat to ${esc(d.en)}, ${date}, seat ${seat}, boarding ${board}, gate ${gate}, booking reference ${B.ref}">
        <div class="bp-main" aria-hidden="true"><div class="bp-head">${WORD}<span>${bp.pass}</span></div>
          <div class="bp-route"><div><b>MCT</b><small>Muscat</small></div><svg viewBox="0 0 120 26" preserveAspectRatio="none"><path d="M2 22Q60-14 118 22" stroke-dasharray="3 4"/></svg><div><b>${d.c}</b><small>${esc(d.en)}</small></div></div>
          <dl class="bp-grid"><div class="w2"><dt>${bp.name}</dt><dd>${esc(name.toUpperCase())}</dd></div><div><dt>${bp.flight}</dt><dd>${f.no}</dd></div><div><dt>${bp.date}</dt><dd>${date}</dd></div>
          <div><dt>${bp.board}</dt><dd>${board}</dd></div><div><dt>${bp.dep}</dt><dd>${hm(f.dep)}</dd></div><div><dt>${bp.gate}</dt><dd>${gate}</dd></div><div><dt>${bp.cabin}</dt><dd>${bizFare ? 'BUSINESS' : 'ECONOMY'}</dd></div></dl>
          <div class="bp-code"></div></div>
        <dl class="bp-stub" aria-hidden="true"><div class="big"><dt>${bp.seat}</dt><dd>${seat}</dd></div><div><dt>${bp.gate}</dt><dd>${gate}</dd></div><div><dt>${bp.ref}</dt><dd>${B.ref}</dd></div><div class="bp-code"></div></dl></div>
      <p><strong>${esc(t('liveH'))}</strong></p><ul class="live-list">${t('live').map((x) => `<li>${esc(x.replace('{0}', B.email))}</li>`).join('')}</ul>
      <p class="note">${esc(t('demo'))}</p>
      <div class="bk-nav"><button class="btn btn-ink" type="button" data-again>${esc(t('again'))}</button></div></div>`;
  }

  const RENDER = [renderSearch, renderResults, renderPax, renderReview, renderDone];
  function render() {
    RENDER[B.step]();
    steps.forEach((li, i) => { const cur = Math.min(B.step, 3) === i; if (cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('is-done', i < B.step); });
    renderSum();
  }
  function setStep(n, focus = true) {
    B.step = n; render();
    if (!focus) return;
    const h = $('#res-h, #rev-h, #done-h', main) || $('input, select, button', main) || main;
    $('#book').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
    h.focus({ preventScroll: true });
  }

  main.addEventListener('click', (e) => {
    const el = e.target.closest('button'); if (!el) { if (cal && !e.target.closest('#cal')) closeCal(false); return; }
    if (el.dataset.trip) { B.trip = el.dataset.trip; B.back = null; renderSearch(); renderSum(); $(`[data-trip="${B.trip}"]`, main).focus(); return; }
    if (el.dataset.cal) { openCal(el.dataset.cal, el); return; }
    if (el.dataset.pax) { B.pax = Math.max(1, Math.min(6, B.pax + +el.dataset.pax)); $('#pax-out').textContent = B.pax; $('[data-pax="-1"]', main).disabled = B.pax <= 1; $('[data-pax="1"]', main).disabled = B.pax >= 6; renderSum(); if (el.disabled) $('#pax-out').parentElement.querySelector('button:not([disabled])').focus(); return; }
    if (el.closest('#cal')) {
      if (el.dataset.m) { cal.month = new Date(cal.month.getFullYear(), cal.month.getMonth() + +el.dataset.m, 1); const f = new Date(cal.month); cal.focus = f < cal.min ? new Date(cal.min) : f > maxDay ? new Date(maxDay) : f; drawCal(false); const b = $(`[data-m="${el.dataset.m}"]`, $('#cal')); (b && !b.disabled ? b : $('td button[tabindex="0"]', $('#cal'))).focus(); } else if (el.dataset.d) pickDate(new Date(cal.month.getFullYear(), cal.month.getMonth(), +el.dataset.d));
      return;
    }
    if (cal) closeCal(false);
    if (el.dataset.fare) { B.flight = +el.closest('.flt').dataset.f; B.fare = el.dataset.fare; if (B.trip === 'return' && B.back == null) B.back = 0; markPicks(); renderSum(); $('#res-err').hidden = true; return; }
    if (el.dataset.back) { B.back = +el.dataset.back; markPicks(); renderSum(); return; }
    if (el.dataset.go) { setStep(+el.dataset.go); return; }
    if (el.dataset.next) {
      const err = $('#res-err');
      if (B.flight == null || !B.fare) { err.hidden = false; err.textContent = t('needFare'); $('.fare', main).focus(); return; }
      if (B.trip === 'return' && B.back == null) { err.hidden = false; err.textContent = t('needRet'); return; }
      setStep(2); return;
    }
    if ('confirm' in el.dataset) { const src = (B.names[0].first + B.email + B.to + B.flight).toUpperCase(); let h = 7; for (const c of src) h = (h * 31 + c.charCodeAt(0)) >>> 0; B.ref = [...Array(6)].map((_, i) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[(h >>> (i * 5)) & 31]).join(''); setStep(4); return; }
    if ('again' in el.dataset) { B.flight = B.fare = B.back = null; B.ref = ''; setStep(0); }
  });
  main.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'srch') { B.flight = B.fare = B.back = null; if (B.cabin === 'business') B.fare = null; setStep(1); } else if (e.target.id === 'paxf' && checkPax()) setStep(3);
  });
  main.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 's-to') { B.to = el.value; renderSum(); } else if (el.id === 's-cabin') B.cabin = el.value; else if (el.name === 'pay') B.pay = el.value;
  });
  main.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.k) { B.names[+el.dataset.n][el.dataset.k] = el.value; if (el.getAttribute('aria-invalid')) fieldErr(el, ''); } else if (el.id === 'b-email') { B.email = el.value.trim(); if (el.getAttribute('aria-invalid')) fieldErr(el, ''); } else if (el.id === 'b-phone') B.phone = el.value;
  });
  main.addEventListener('keydown', (e) => {
    if (!cal) return;
    if (e.key === 'Escape') { e.preventDefault(); closeCal(true); return; }
    if (!e.target.closest('#cal td')) return;
    const k = e.key, rtl = ui.lang === 'ar' ? -1 : 1;
    const mv = { ArrowLeft: [-1 * rtl, 0], ArrowRight: [1 * rtl, 0], ArrowUp: [-7, 0], ArrowDown: [7, 0], PageUp: [0, -1], PageDown: [0, 1], Home: [-cal.focus.getDay(), 0], End: [6 - cal.focus.getDay(), 0] }[k];
    if (mv) { e.preventDefault(); calMove(mv[0], mv[1]); }
  });
  document.addEventListener('pointerdown', (e) => { if (cal && !e.target.closest('#cal') && !e.target.closest('[data-cal]')) closeCal(false); });

  onLang(() => render());
  render();
  return {
    refresh: renderSum,
    prefill(code) { B.to = code; B.flight = B.fare = B.back = null; setStep(0, false); $('#book').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); const s = $('#s-to'); if (s) s.focus({ preventScroll: true }); },
    state: B
  };
}
