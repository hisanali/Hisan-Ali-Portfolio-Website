/* Sahra Retreat: booking panel. Accessible date-range calendar with availability per tent,
   guests, tent type, add-ons, a live OMR price breakdown and a three-step request that ends
   in a confirmation. Demo: nothing is sent. */
(() => {
  'use strict';
  const S = window.Sahra; if (!S) return;
  const { $, $$, clamp } = S;
  const host = $('[data-book]'); if (!host) return;
  const DAY = 86400000;

  const BT = {
    en: {
      steps: ['Your stay', 'Your details', 'Review'], dates: 'Dates', prev: 'Previous month', next: 'Next month', guests: 'Guests',
      adults: 'Adults', adultsS: 'Age 12 and over', kids: 'Children', kidsS: 'Age 2 to 11', less: (w) => `Fewer ${w}`, more: (w) => `More ${w}`,
      tent: 'Tent or villa', extras: 'Add experiences', exps: 'Experiences', spa: 'Spa', included: 'Included', perP: 'per guest', perV: 'per 4×4',
      legendA: 'Available', legendF: 'Few left', legendS: 'Sold out', left: (n) => `${n} left`, full: 'Full',
      pickIn: 'Choose your check-in date.', pickOut: 'Now choose your check-out date.', range: (a, b, n) => `<b>${a}</b> to <b>${b}</b> · ${n}`,
      ok: (n, t) => `Available: ${n} in the ${t}.`, few: (n, t) => `Only ${n} ${t} left on some of your nights. Book soon.`,
      sold: (d, t) => `The ${t} is sold out on ${d}.`, short: (d, l, u, t) => `Only ${l} ${t} left on ${d}, and your group needs ${u}.`, tryT: 'Available for your dates:', shift: 'Or try other dates.',
      unitsNote: (u, t, g) => `${u} × ${t} for ${g} guests`, cont: 'Continue', back: 'Back', toDetails: 'Continue to your details', toReview: 'Review request',
      name: 'Full name', email: 'Email', phone: 'Phone', optional: '(optional)', arrival: 'Getting here', self: 'Self-drive 4×4', selfS: 'We meet you at the edge of the sands and lead you in.',
      transfer: 'Return transfer from Muscat', transferS: (p) => `${p} per 4×4, both ways`, notes: 'Anything we should know?', notesPh: 'Celebrations, allergies, arrival time…',
      eName: 'Please tell us your name.', eEmail: 'Please enter an email address like name@example.com.',
      review: 'Check your request', rDates: 'Dates', rGuests: 'Guests', rTent: 'Stay', rExtras: 'Extras', rArr: 'Arrival', rName: 'Name', rEmail: 'Email', rTotal: 'Total',
      none: 'None yet', request: 'Request booking', doneH: 'Request received', ref: 'Reference',
      doneP: 'On a live site this is what happens next:', d1: (t) => `We hold your ${t} for 24 hours while we check the dates.`, d2: (e) => `A confirmation email goes to ${e}, with a secure link to pay the deposit.`,
      d3: 'Two days before you arrive, we send the meeting point pin and what to pack.', demo: 'Demo: nothing is sent.', again: 'Start a new booking',
      sumH: 'Your stay', stayG: 'Stay', expG: 'Extras', nightsX: (n, t, u) => `${n} × ${t}${u > 1 ? ` × ${u}` : ''}`, weekend: 'Weekend nights (+15%)',
      transferL: 'Return transfer', subtotal: 'Subtotal', vat: 'VAT (5%)', total: 'Total', sideNote: 'Demo prices in Omani rials. Nothing is charged here.', noDates: 'Pick your dates to see the price.',
      guestsN: (a, k) => `${a} adult${a === 1 ? '' : 's'}${k ? `, ${k} child${k === 1 ? '' : 'ren'}` : ''}`, nights: (n) => `${n} night${n === 1 ? '' : 's'}`,
      dayLbl: (d, st) => `${d}${st ? ', ' + st : ''}`, sIn: 'check-in', sOut: 'check-out', sMid: 'in your stay', sSold: 'sold out', sPast: 'not available', maxN: 'Stays are up to 14 nights online. Message us for longer.',
      calHint: 'Use the arrow keys to move between days, Enter to choose. Page Up and Page Down change month.', switchTo: (t) => `Switch to ${t}`,
    },
    ar: {
      steps: ['إقامتك', 'بياناتك', 'المراجعة'], dates: 'التواريخ', prev: 'الشهر السابق', next: 'الشهر التالي', guests: 'الضيوف',
      adults: 'البالغون', adultsS: '12 سنة فأكثر', kids: 'الأطفال', kidsS: 'من 2 إلى 11 سنة', less: (w) => `تقليل ${w}`, more: (w) => `زيادة ${w}`,
      tent: 'الخيمة أو الفيلا', extras: 'أضف تجارب', exps: 'التجارب', spa: 'السبا', included: 'مشمولة', perP: 'للضيف', perV: 'لكل سيارة',
      legendA: 'متاح', legendF: 'أماكن قليلة', legendS: 'محجوز بالكامل', left: (n) => `باقي ${n}`, full: 'ممتلئ',
      pickIn: 'اختر تاريخ الوصول.', pickOut: 'الآن اختر تاريخ المغادرة.', range: (a, b, n) => `<b>${a}</b> إلى <b>${b}</b> · ${n}`,
      ok: (n, t) => `متاح: ${n} في ${t}.`, few: (n, t) => `باقي ${n} فقط من ${t} في بعض لياليك. احجز قريبًا.`,
      sold: (d, t) => `${t} محجوزة بالكامل يوم ${d}.`, short: (d, l, u, t) => `باقي ${l} فقط من ${t} يوم ${d}، ومجموعتك تحتاج ${u}.`, tryT: 'متاح لتواريخك:', shift: 'أو جرّب تواريخ أخرى.',
      unitsNote: (u, t, g) => `${u} × ${t} لعدد ${g} ضيوف`, cont: 'متابعة', back: 'رجوع', toDetails: 'تابع إلى بياناتك', toReview: 'راجع الطلب',
      name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف', optional: '(اختياري)', arrival: 'الوصول', self: 'قيادة ذاتية بسيارة دفع رباعي', selfS: 'نلتقي بك عند طرف الرمال ونرشدك إلى المخيم.',
      transfer: 'توصيل ذهابًا وإيابًا من مسقط', transferS: (p) => `${p} لكل سيارة، ذهابًا وإيابًا`, notes: 'هل هناك ما يجب أن نعرفه؟', notesPh: 'مناسبات، حساسية، وقت الوصول…',
      eName: 'يرجى كتابة اسمك.', eEmail: 'يرجى إدخال بريد إلكتروني مثل name@example.com.',
      review: 'راجع طلبك', rDates: 'التواريخ', rGuests: 'الضيوف', rTent: 'الإقامة', rExtras: 'الإضافات', rArr: 'الوصول', rName: 'الاسم', rEmail: 'البريد', rTotal: 'الإجمالي',
      none: 'لا شيء بعد', request: 'اطلب الحجز', doneH: 'تم استلام طلبك', ref: 'رقم المرجع',
      doneP: 'في الموقع الحقيقي، هذا ما يحدث بعد ذلك:', d1: (t) => `نحجز لك ${t} لمدة 24 ساعة أثناء التحقق من التواريخ.`, d2: (e) => `يصل بريد تأكيد إلى ${e} مع رابط آمن لدفع العربون.`,
      d3: 'قبل وصولك بيومين نرسل لك موقع نقطة اللقاء وقائمة بما تحمله.', demo: 'عرض تجريبي: لا يتم إرسال أي شيء.', again: 'ابدأ حجزًا جديدًا',
      sumH: 'إقامتك', stayG: 'الإقامة', expG: 'الإضافات', nightsX: (n, t, u) => `${n} × ${t}${u > 1 ? ` × ${u}` : ''}`, weekend: 'ليالي نهاية الأسبوع (+15%)',
      transferL: 'التوصيل ذهابًا وإيابًا', subtotal: 'المجموع الفرعي', vat: 'ضريبة القيمة المضافة (5%)', total: 'الإجمالي', sideNote: 'أسعار تجريبية بالريال العُماني. لا يُخصم أي مبلغ هنا.', noDates: 'اختر تواريخك لرؤية السعر.',
      guestsN: (a, k) => `${a} ${a === 1 ? 'بالغ' : 'بالغين'}${k ? `، ${k} ${k === 1 ? 'طفل' : 'أطفال'}` : ''}`, nights: (n) => `${n} ${n === 1 ? 'ليلة' : n === 2 ? 'ليلتان' : 'ليالٍ'}`,
      dayLbl: (d, st) => `${d}${st ? '، ' + st : ''}`, sIn: 'الوصول', sOut: 'المغادرة', sMid: 'ضمن إقامتك', sSold: 'محجوز بالكامل', sPast: 'غير متاح', maxN: 'الحجز عبر الموقع حتى 14 ليلة. راسلنا للإقامات الأطول.',
      calHint: 'استخدم الأسهم للتنقل بين الأيام، وEnter للاختيار. Page Up وPage Down لتغيير الشهر.', switchTo: (t) => `انتقل إلى ${t}`,
    },
  };
  const t = (k, ...a) => { const v = BT[S.state.lang][k] ?? BT.en[k]; return typeof v === 'function' ? v(...a) : v; };
  const loc = () => (S.state.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB');
  const dOf = (n) => new Date(n * DAY);
  const fmt = (n, o) => new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(dOf(n));
  const fmtShort = (n) => fmt(n, { weekday: 'short', day: 'numeric', month: 'short' });
  const fmtLong = (n) => fmt(n, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const wd = (n) => (n + 4) % 7;                     // 0 = Sunday
  const now = new Date();
  const TODAY = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY);
  const MAXD = TODAY + 365;

  // ---------- availability + prices ----------
  const hash = (n) => { let h = Math.imul(n ^ 0x5bd1e995, 2654435761); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const isWeekendNight = (n) => wd(n) === 4 || wd(n) === 5;      // Thursday and Friday nights
  const isPeak = (n) => { const d = dOf(n), m = d.getUTCMonth(), day = d.getUTCDate(); return (m === 11 && day >= 18) || (m === 0 && day <= 4); };
  function leftOn(n, tentId) {
    const i = S.TENTS.findIndex((x) => x.id === tentId), tent = S.TENTS[i];
    const demand = 0.2 + (isWeekendNight(n) ? 0.35 : 0) + (isPeak(n) ? 0.3 : 0);
    const f = clamp(hash(n * 13 + i * 101) * 0.8 + demand * 0.62, 0, 1);
    return tent.inv - Math.floor(tent.inv * f);
  }
  const nightRate = (n, tent) => tent.rate + (isWeekendNight(n) ? Math.round(tent.rate * 0.15) : 0);

  // ---------- state ----------
  const B = { start: null, end: null, adults: 2, kids: 0, step: 1, name: '', email: '', phone: '', arrival: 'self', notes: '', ref: '' };
  (() => { for (let n = TODAY + 10; n < TODAY + 120; n++) { if (wd(n) === 4 && leftOn(n, 'dome') > 0 && leftOn(n + 1, 'dome') > 0) { B.start = n; B.end = n + 2; return; } } B.start = TODAY + 14; B.end = TODAY + 16; })();
  let month = monthOf(B.start), focusDay = B.start;
  function monthOf(n) { const d = dOf(n); return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) / DAY); }
  const addMonths = (m, k) => { const d = dOf(m); return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k, 1) / DAY); };
  const guests = () => B.adults + B.kids;
  const unitsFor = (tent) => Math.ceil(guests() / tent.sleeps);

  function check(tentId) {
    const tent = S.tent(tentId);
    if (B.start == null || B.end == null) return { state: 'pick' };
    const u = unitsFor(tent); let minLeft = 99;
    for (let n = B.start; n < B.end; n++) {
      const l = leftOn(n, tent.id);
      if (l === 0) return { state: 'no', kind: 'sold', day: n };
      if (l < u) return { state: 'no', kind: 'short', day: n, left: l, units: u };
      minLeft = Math.min(minLeft, l);
    }
    return { state: minLeft - u <= 1 ? 'few' : 'ok', minLeft };
  }

  S.quote = () => {
    const tent = S.tent(), q = { nights: 0, units: unitsFor(tent), lines: [], extras: [], total: 0 };
    if (B.start == null || B.end == null) return q;
    q.nights = B.end - B.start;
    let base = 0, wk = 0;
    for (let n = B.start; n < B.end; n++) { base += tent.rate; wk += nightRate(n, tent) - tent.rate; }
    q.lines.push([t('nightsX', S.T('nightsN', q.nights), S.L(tent.name), q.units), base * q.units]);
    if (wk) q.lines.push([t('weekend'), wk * q.units]);
    const veh = Math.ceil(guests() / 4), incl = tent.includes || [];
    S.addons().filter((a) => S.state.addons.has(a.id)).forEach((a) => {
      const inc = incl.includes(a.id);
      const cost = inc ? 0 : a.per === 'vehicle' ? a.price * veh : a.price * guests();
      q.extras.push([`${S.L(a.name)}${inc ? '' : a.per === 'vehicle' ? ` × ${veh}` : ` × ${guests()}`}`, cost, inc]);
    });
    if (B.arrival === 'transfer') q.extras.push([`${t('transferL')} × ${veh}`, 140 * veh]);
    q.sub = [...q.lines, ...q.extras].reduce((s, l) => s + l[1], 0);
    q.vat = Math.round(q.sub * 0.05 * 1000) / 1000;
    q.total = q.sub + q.vat;
    return q;
  };

  // ---------- markup ----------
  const IC = {
    l: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>', r: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>', warn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>', check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  };
  function shell() {
    host.innerHTML = `
      <div class="panel bk-main">
        <ol class="steps" data-steps>${t('steps').map((s, i) => `<li data-si="${i + 1}"><span>${s}</span></li>`).join('')}</ol>
        <div data-step="1">
          <fieldset class="fs"><legend>${t('dates')}</legend>
            <div class="cal" data-cal></div>
            <div class="legend" aria-hidden="true"><span><i></i>${t('legendA')}</span><span><i class="f"></i>${t('legendF')}</span><span><i class="s"></i>${t('legendS')}</span></div>
            <p class="range-sum" data-range aria-live="polite"></p>
          </fieldset>
          <fieldset class="fs"><legend>${t('guests')}</legend>
            <div class="two">
              <div class="stepper"><div class="t"><b id="ad-l">${t('adults')}</b><small>${t('adultsS')}</small></div><div class="c"><button type="button" data-g="adults:-1" aria-label="${t('less', t('adults'))}">−</button><output data-out="adults" aria-labelledby="ad-l" aria-live="polite">${B.adults}</output><button type="button" data-g="adults:1" aria-label="${t('more', t('adults'))}">+</button></div></div>
              <div class="stepper"><div class="t"><b id="kd-l">${t('kids')}</b><small>${t('kidsS')}</small></div><div class="c"><button type="button" data-g="kids:-1" aria-label="${t('less', t('kids'))}">−</button><output data-out="kids" aria-labelledby="kd-l" aria-live="polite">${B.kids}</output><button type="button" data-g="kids:1" aria-label="${t('more', t('kids'))}">+</button></div></div>
            </div>
          </fieldset>
          <fieldset class="fs"><legend>${t('tent')}</legend><div class="opts" data-tents></div><p class="range-sum" data-units></p></fieldset>
          <fieldset class="fs"><legend>${t('extras')}</legend><div class="opts" data-extras></div></fieldset>
          <div data-status role="status"></div>
          <div class="nav-row"><span class="note" data-mini-total></span><button class="btn btn-sun" type="button" data-go="2">${t('toDetails')}<svg class="ar" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>
        </div>
        <div data-step="2" hidden>
          <h3 class="sr" tabindex="-1" data-sh="2">${t('steps')[1]}</h3>
          <form data-form novalidate>
            <div class="two">
              <div class="field"><label for="bk-name">${t('name')}</label><input id="bk-name" name="name" autocomplete="name" required aria-describedby="e-name"><span class="err" id="e-name"></span></div>
              <div class="field"><label for="bk-email">${t('email')}</label><input id="bk-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="e-email" dir="ltr"><span class="err" id="e-email"></span></div>
            </div>
            <div class="field"><label for="bk-phone">${t('phone')} <small>${t('optional')}</small></label><input id="bk-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr"></div>
            <fieldset class="fs" style="margin-bottom:16px"><legend>${t('arrival')}</legend><div class="opts">
              <label class="opt"><input type="radio" name="arrival" value="self"><span class="bx"></span><span class="tx"><b>${t('self')}</b><small>${t('selfS')}</small></span></label>
              <label class="opt"><input type="radio" name="arrival" value="transfer"><span class="bx"></span><span class="tx"><b>${t('transfer')}</b><small>${t('transferS', S.money(140))}</small></span></label>
            </div></fieldset>
            <div class="field"><label for="bk-notes">${t('notes')} <small>${t('optional')}</small></label><textarea id="bk-notes" name="notes" placeholder="${t('notesPh')}"></textarea></div>
            <div class="nav-row"><button class="btn btn-ghost" type="button" data-go="1">${t('back')}</button><button class="btn btn-sun" type="submit">${t('toReview')}<svg class="ar" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>
          </form>
        </div>
        <div data-step="3" hidden>
          <h3 class="sr" tabindex="-1" data-sh="3">${t('review')}</h3>
          <p class="lbl" aria-hidden="true">${t('review')}</p>
          <dl class="review" data-review></dl>
          <div class="nav-row"><button class="btn btn-ghost" type="button" data-go="2">${t('back')}</button><button class="btn btn-sun" type="button" data-send>${t('request')}<svg class="ar" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>
        </div>
        <div data-step="4" hidden>
          <div class="done-card">
            <svg class="seal" viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="42" fill="none" stroke="#f3a86f" stroke-width="1.5"/><circle cx="44" cy="40" r="12" fill="#f3a86f"/><path d="M14 60c8-8 18-11 30-11s22 3 30 11" fill="none" stroke="#f7f0e3" stroke-width="2"/><circle cx="62" cy="20" r="1.6" fill="#f7f0e3"/><circle cx="70" cy="28" r="1.1" fill="#f7f0e3"/></svg>
            <h3 tabindex="-1" data-sh="4">${t('doneH')}</h3>
            <p class="ref" data-ref></p>
            <p style="margin-top:20px;color:var(--mute)">${t('doneP')}</p>
            <ul data-done-list></ul>
            <p class="demo-note">${IC.info.replace('aria-hidden', 'width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2" aria-hidden')}${t('demo')}</p>
            <div style="margin-top:24px"><button class="btn btn-ghost" type="button" data-again>${t('again')}</button></div>
          </div>
        </div>
      </div>
      <div class="panel bk-side" role="group" aria-labelledby="sum-h">
        <h3 id="sum-h">${t('sumH')}</h3>
        <div class="tent-mini" data-mini></div>
        <ul class="lines" data-lines></ul>
        <div class="total"><span>${t('total')}</span><b data-total aria-live="polite"></b></div>
        <p class="side-note">${t('sideNote')}</p>
      </div>`;
    const f = $('[data-form]', host);
    f.name.value = B.name; f.email.value = B.email; f.phone.value = B.phone; f.notes.value = B.notes;
    $$('input[name=arrival]', f).forEach((r) => (r.checked = r.value === B.arrival));
    renderCal(); renderTents(); renderExtras(); refresh(); showStep(B.step, false);
  }

  // ---------- calendar ----------
  function dayState(n) {
    const past = n < TODAY || n > MAXD;
    const l = past ? 0 : leftOn(n, S.state.tent);
    return { past, left: l, sold: !past && l === 0, few: !past && l > 0 && l <= 2 };
  }
  function renderCal(focusAfter) {
    const cal = $('[data-cal]', host);
    const first = month, d0 = dOf(first), dim = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 0)).getUTCDate();
    const lead = wd(first);
    const sunday = first - lead;
    const heads = Array.from({ length: 7 }, (_, i) => `<th scope="col" abbr="${fmt(sunday + i, { weekday: 'long' })}">${fmt(sunday + i, { weekday: S.state.lang === 'ar' ? 'narrow' : 'short' })}</th>`).join('');
    let rows = '', cells = '';
    const tent = S.tent();
    for (let i = 0; i < lead; i++) cells += '<td></td>';
    for (let k = 0; k < dim; k++) {
      const n = first + k, st = dayState(n);
      const isS = n === B.start, isE = n === B.end, inR = B.start != null && B.end != null && n > B.start && n < B.end;
      const cls = ['day', st.past && 'past', st.sold && 'sold', isS && 'start', isE && 'end', inR && 'in', n === TODAY && 'today'].filter(Boolean).join(' ');
      const tag = st.past ? '' : st.sold ? t('full') : st.few ? t('left', st.left) : '';
      const stateWords = [isS && t('sIn'), isE && t('sOut'), inR && t('sMid'), st.sold && t('sSold'), st.past && t('sPast'), !st.past && !st.sold && (st.few ? t('left', st.left) : ''), !st.past && S.money(nightRate(n, tent))].filter(Boolean).join(', ');
      cells += `<td><button type="button" class="${cls}" data-n="${n}" tabindex="${n === focusDay ? 0 : -1}" aria-pressed="${isS || isE}" ${st.past ? 'aria-disabled="true"' : ''} aria-label="${t('dayLbl', fmtLong(n), stateWords)}"><span>${dOf(n).getUTCDate()}</span>${tag ? `<small>${tag}</small>` : ''}</button></td>`;
      if ((lead + k + 1) % 7 === 0) { rows += `<tr>${cells}</tr>`; cells = ''; }
    }
    if (cells) rows += `<tr>${cells}${'<td></td>'.repeat(7 - ((lead + dim) % 7 || 7))}</tr>`;
    const prevOk = addMonths(month, -1) >= monthOf(TODAY), nextOk = addMonths(month, 1) <= monthOf(MAXD);
    cal.innerHTML = `<div class="cal-hd"><button type="button" data-m="-1" aria-label="${t('prev')}" ${prevOk ? '' : 'disabled'}>${IC.l}</button><h3 id="cal-h" aria-live="polite">${fmt(first, { month: 'long', year: 'numeric' })}</h3><button type="button" data-m="1" aria-label="${t('next')}" ${nextOk ? '' : 'disabled'}>${IC.r}</button></div>
      <table aria-labelledby="cal-h" aria-describedby="cal-hint"><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table><p class="sr" id="cal-hint">${t('calHint')}</p>`;
    if (focusAfter) { const b = $(`[data-n="${focusDay}"]`, cal); if (b) b.focus(); }
  }
  function pick(n) {
    if (n < TODAY || n > MAXD) return;
    if (B.start == null || B.end != null || n <= B.start) { B.start = n; B.end = null; }
    else { B.end = n - B.start > 14 ? B.start + 14 : n; if (n - B.start > 14) S.toast(t('maxN')); }
    focusDay = n; renderCal(true); refresh();
  }
  host.addEventListener('click', (e) => {
    const d = e.target.closest('.day'); if (d) { pick(+d.dataset.n); return; }
    const m = e.target.closest('[data-m]');
    if (m) { month = addMonths(month, +m.dataset.m); focusDay = clamp(Math.max(month, TODAY), month, month + 27); renderCal(); return; }
    const g = e.target.closest('[data-g]');
    if (g) { const [k, v] = g.dataset.g.split(':'); B[k] = clamp(B[k] + +v, k === 'adults' ? 1 : 0, k === 'adults' ? 10 : 6); refresh(); return; }
    const sw = e.target.closest('[data-switch]');
    if (sw) { S.state.tent = sw.dataset.switch; S.emit('change'); return; }
    const go = e.target.closest('[data-go]');
    if (go) { const to = +go.dataset.go; if (to === 2 && !canContinue()) return; showStep(to, true); return; }
    if (e.target.closest('[data-send]')) { B.ref = 'SR-' + Math.random().toString(36).slice(2, 7).toUpperCase(); showStep(4, true); return; }
    if (e.target.closest('[data-again]')) { B.step = 1; B.ref = ''; showStep(1, true); }
  });
  host.addEventListener('keydown', (e) => {
    const d = e.target.closest('.day'); if (!d) return;
    const n = +d.dataset.n, rtl = document.documentElement.dir === 'rtl';
    let to = null;
    switch (e.key) {
      case 'ArrowRight': to = n + (rtl ? -1 : 1); break;
      case 'ArrowLeft': to = n + (rtl ? 1 : -1); break;
      case 'ArrowDown': to = n + 7; break;
      case 'ArrowUp': to = n - 7; break;
      case 'Home': to = n - wd(n); break;
      case 'End': to = n + (6 - wd(n)); break;
      case 'PageUp': case 'PageDown': { const dd = dOf(n); const k = e.key === 'PageUp' ? -1 : 1; const tgt = new Date(Date.UTC(dd.getUTCFullYear(), dd.getUTCMonth() + k, 1)); const dimT = new Date(Date.UTC(tgt.getUTCFullYear(), tgt.getUTCMonth() + 1, 0)).getUTCDate(); to = Math.floor(Date.UTC(tgt.getUTCFullYear(), tgt.getUTCMonth(), Math.min(dd.getUTCDate(), dimT)) / DAY); break; }
      case 'Enter': case ' ': e.preventDefault(); pick(n); return;
      default: return;
    }
    e.preventDefault();
    to = clamp(to, TODAY, MAXD);
    focusDay = to;
    if (monthOf(to) !== month) { month = monthOf(to); renderCal(true); }
    else { $$('.day', host).forEach((b) => (b.tabIndex = +b.dataset.n === to ? 0 : -1)); $(`[data-n="${to}"]`, host).focus(); }
  });

  // ---------- tents + extras ----------
  function renderTents() {
    $('[data-tents]', host).innerHTML = S.TENTS.map((x) => `<label class="opt"><input type="radio" name="bk-tent" value="${x.id}" ${x.id === S.state.tent ? 'checked' : ''}><span class="bx"></span><span class="tx"><b>${S.L(x.name)}</b><small>${S.T('sqm', x.size)} · ${S.T('upTo', x.sleeps)}</small></span><span class="pr">${S.money(x.rate)}</span></label>`).join('');
  }
  function renderExtras() {
    const incl = S.tent().includes || [];
    const row = (a) => `<label class="opt"><input type="checkbox" name="bk-x" value="${a.id}" data-x ${S.state.addons.has(a.id) ? 'checked' : ''}><span class="bx">${IC.check}</span><span class="tx"><b>${S.L(a.name)}</b><small>${a.kind === 'spa' ? t('spa') + ' · ' : ''}${a.per === 'vehicle' ? t('perV') : t('perP')}</small></span><span class="pr${incl.includes(a.id) ? ' inc' : ''}">${incl.includes(a.id) ? t('included') : S.money(a.price)}</span></label>`;
    $('[data-extras]', host).innerHTML = S.addons().map(row).join('');
  }
  host.addEventListener('change', (e) => {
    const el = e.target;
    if (el.name === 'bk-tent') { S.state.tent = el.value; S.emit('change'); }
    else if (el.matches('[data-x]')) S.toggleAddon(el.value, el.checked);
    else if (el.name === 'arrival') { B.arrival = el.value; refresh(); }
  });
  host.addEventListener('input', (e) => { const el = e.target; if (el.form && el.name in B) B[el.name] = el.value; });

  // ---------- status + summary ----------
  function canContinue() { const c = check(S.state.tent); if (c.state === 'pick' || c.state === 'no') { const st = $('[data-status]', host); st.scrollIntoView({ block: 'center', behavior: S.reduce() ? 'auto' : 'smooth' }); return false; } return true; }
  function refresh() {
    const tent = S.tent(), c = check(tent.id), st = $('[data-status]', host);
    $$('[data-out]', host).forEach((o) => (o.textContent = B[o.dataset.out]));
    $$('[data-g]', host).forEach((b) => { const [k, v] = b.dataset.g.split(':'); const lim = +v < 0 ? (k === 'adults' ? 1 : 0) : (k === 'adults' ? 10 : 6); b.disabled = B[k] === lim; });
    const rs = $('[data-range]', host);
    rs.innerHTML = B.start == null ? t('pickIn') : B.end == null ? `<b>${fmtShort(B.start)}</b> → ${t('pickOut')}` : t('range', fmtShort(B.start), fmtShort(B.end), t('nights', B.end - B.start));
    const u = unitsFor(tent);
    $('[data-units]', host).textContent = u > 1 ? t('unitsNote', u, S.L(tent.name), guests()) : '';
    let html = '';
    if (c.state === 'pick') html = `<p class="status few">${IC.info}<span>${B.start == null ? t('pickIn') : t('pickOut')}</span></p>`;
    else if (c.state === 'ok') html = `<p class="status ok">${IC.ok}<span>${t('ok', t('nights', B.end - B.start), S.L(tent.name))}</span></p>`;
    else if (c.state === 'few') html = `<p class="status few">${IC.warn}<span>${t('few', c.minLeft, S.L(tent.name))}</span></p>`;
    else {
      const alts = S.TENTS.filter((x) => x.id !== tent.id && ['ok', 'few'].includes(check(x.id).state));
      html = `<div class="status no">${IC.warn}<div>${c.kind === 'sold' ? t('sold', fmtShort(c.day), S.L(tent.name)) : t('short', fmtShort(c.day), c.left, c.units, S.L(tent.name))}<br>${alts.length ? `${t('tryT')} ${alts.map((x) => `<button type="button" data-switch="${x.id}">${t('switchTo', S.L(x.name))}</button>`).join(' · ')}` : ''} ${t('shift')}</div></div>`;
    }
    st.innerHTML = html;
    const go = $('[data-go="2"]', host); go.setAttribute('aria-disabled', String(c.state === 'pick' || c.state === 'no'));
    summary();
  }
  function summary() {
    const tent = S.tent(), q = S.quote();
    $('[data-mini]', host).innerHTML = `<img width="76" height="60" style="object-fit:cover;border-radius:8px" alt="" src="sands/${tent.id}.webp"><div><b>${S.L(tent.name)}</b><small>${B.start != null && B.end != null ? `${fmtShort(B.start)} – ${fmtShort(B.end)}` : t('noDates')}<br>${t('guestsN', B.adults, B.kids)}</small></div>`;
    const li = (l) => `<li><span>${l[0]}</span><span>${l[2] ? t('included') : S.money(l[1], 3)}</span></li>`;
    $('[data-lines]', host).innerHTML = q.nights ? `<li class="grp">${t('stayG')}</li>${q.lines.map(li).join('')}${q.extras.length ? `<li class="grp">${t('expG')}</li>${q.extras.map(li).join('')}` : ''}<li class="sub"><span>${t('subtotal')}</span><span>${S.money(q.sub, 3)}</span></li><li><span>${t('vat')}</span><span>${S.money(q.vat, 3)}</span></li>` : `<li><span>${t('noDates')}</span><span></span></li>`;
    $('[data-total]', host).textContent = q.nights ? S.money(q.total, 3) : '—';
    const mt = $('[data-mini-total]', host); if (mt) mt.textContent = q.nights ? `${t('total')}: ${S.money(q.total, 3)}` : '';
    S.emit('quote');
  }

  // ---------- steps ----------
  function validate() {
    const f = $('[data-form]', host); let first = null;
    const set = (el, msg) => { el.setAttribute('aria-invalid', String(!!msg)); $('#' + el.getAttribute('aria-describedby'), host).textContent = msg || ''; if (msg && !first) first = el; };
    set(f.name, f.name.value.trim().length < 2 ? t('eName') : '');
    set(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? '' : t('eEmail'));
    if (first) first.focus();
    return !first;
  }
  host.addEventListener('submit', (e) => { e.preventDefault(); if (validate()) showStep(3, true); });
  function showStep(n, focus) {
    B.step = n;
    $$('[data-step]', host).forEach((s) => (s.hidden = +s.dataset.step !== n));
    $$('[data-si]', host).forEach((li) => { const i = +li.dataset.si; li.classList.toggle('done', i < n); if (i === Math.min(n, 3) && n < 4) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    if (n === 3) {
      const q = S.quote(), tent = S.tent();
      const ex = q.extras.map((l) => l[0]).join(', ') || t('none');
      const rows = [[t('rDates'), `${fmtShort(B.start)} – ${fmtShort(B.end)} · ${t('nights', q.nights)}`], [t('rGuests'), t('guestsN', B.adults, B.kids)], [t('rTent'), `${S.L(tent.name)}${q.units > 1 ? ` × ${q.units}` : ''}`], [t('rExtras'), ex], [t('rArr'), B.arrival === 'transfer' ? t('transfer') : t('self')], [t('rName'), B.name], [t('rEmail'), B.email], [t('rTotal'), S.money(q.total, 3)]];
      const dl = $('[data-review]', host); dl.innerHTML = rows.map(() => '<div><dt></dt><dd></dd></div>').join('');
      $$('div', dl).forEach((d, i) => { d.firstChild.textContent = rows[i][0]; d.lastChild.textContent = rows[i][1]; });
    }
    if (n === 4) {
      $('[data-ref]', host).textContent = `${t('ref')} ${B.ref}`;
      const ul = $('[data-done-list]', host); ul.innerHTML = [t('d1', S.L(S.tent().name)), t('d2', B.email || 'you'), t('d3')].map(() => `<li>${IC.check}<span></span></li>`).join('');
      [t('d1', S.L(S.tent().name)), t('d2', B.email), t('d3')].forEach((s, i) => ($$('li span', ul)[i].textContent = s));
    }
    if (focus) {
      const h = n === 1 ? $('[data-steps]', host) : $(`[data-sh="${n}"]`, host);
      const top = host.getBoundingClientRect().top + scrollY - 90;
      scrollTo({ top, behavior: S.reduce() ? 'auto' : 'smooth' });
      if (n === 1) { const b = $(`[data-n="${focusDay}"]`, host) || $('.day:not([aria-disabled=true])', host); if (b) b.focus({ preventScroll: true }); }
      else if (h) h.focus({ preventScroll: true });
    }
  }

  S.on('change', () => {
    const ae = document.activeElement;
    const sel = ae && host.contains(ae) && ae.matches('input') ? `input[name="${ae.name}"][value="${ae.value}"]` : null;
    renderCal(); renderTents(); renderExtras(); refresh();
    if (sel) { const el = $(sel, host); if (el) el.focus(); }
  });
  S.on('lang', shell);
  shell();
})();
