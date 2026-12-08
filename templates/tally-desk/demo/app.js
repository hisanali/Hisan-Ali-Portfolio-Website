/* Tally Desk demo: live invoice builder, Arabic/English header and hero, feature snippets,
   time-saved calculator, pricing finder, integrations, changelog, quotes, FAQ, trial and demo booking.
   Everything happens in the page. Nothing is sent anywhere. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const omr = (n) => (Math.round(n * 1000) / 1000).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* storage is optional */ } }
  };

  /* tween a number shown in an element */
  const tweens = new WeakMap();
  function tween(el, to, fmt, ms = 600) {
    const from = tweens.get(el) ?? to;
    tweens.set(el, to);
    if (reduce || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1 && tweens.get(el) === to) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- language (header + hero) ---------- */
  const AR = {
    brand: 'تالي ديسك',
    'nav.product': 'المنتج', 'nav.features': 'المزايا', 'nav.pricing': 'الأسعار', 'nav.integrations': 'التكاملات', 'nav.faq': 'الأسئلة',
    'nav.trial': 'ابدأ التجربة المجانية', 'nav.menu': 'القائمة', 'nav.close': 'إغلاق', 'lang.group': 'اللغة',
    'hero.label': 'الفواتير والمحاسبة · مسقط', 'hero.newb': 'جديد', 'hero.new': 'فواتير عربية بتنسيق من اليمين إلى اليسار',
    'hero.h1': '<span>فواتير تُرسَل<i>.</i></span><span class="l2">ودفاتر مرتّبة<i>.</i></span>',
    'hero.lede': 'تالي ديسك تطبيق بسيط للفواتير والمحاسبة للأعمال الصغيرة في عُمان. أرسل فاتورة شاملة ضريبة القيمة المضافة في أقل من دقيقة، واعرف من دفع، وحافظ على دفاترك مرتّبة دون الحاجة إلى محاسب طوال الوقت.',
    'hero.cta1': 'ابدأ التجربة المجانية', 'hero.cta2': 'احجز عرضًا توضيحيًا',
    fact1: 'تجربة مجانية لمدة 14 يومًا', fact2: 'دون بطاقة دفع', fact3: 'ضريبة 5% مدمجة', fact4: 'فواتير بالعربية والإنجليزية',
    'hero.arnote': 'في هذا العرض التجريبي، تشمل النسخة العربية الشريط العلوي والقسم الأول فقط.',
    'app.cap': 'عرض حي · عدّل ما تشاء', 'app.cap2': 'مسودة ← مُرسلة ← مدفوعة', 'app.aria': 'عرض تفاعلي لإنشاء فاتورة',
    'side.home': 'نظرة عامة', 'side.inv': 'الفواتير', 'side.cli': 'العملاء', 'side.exp': 'المصروفات', 'side.rep': 'التقارير',
    'app.invoice': 'فاتورة', 'app.views': 'عرض الفاتورة', 'app.edit': 'تحرير', 'app.preview': 'معاينة', 'app.statusl': 'حالة الفاتورة',
    'st.draft': 'مسودة', 'st.sent': 'مُرسلة', 'st.paid': 'مدفوعة',
    'app.billto': 'إلى العميل', 'app.due': 'موعد الدفع', 'due.0': 'عند الاستلام', 'due.7': 'خلال 7 أيام', 'due.14': 'خلال 14 يومًا', 'due.30': 'خلال 30 يومًا',
    'th.item': 'البند', 'th.qty': 'الكمية', 'th.rate': 'السعر', 'th.amt': 'المبلغ',
    'app.add': 'إضافة بند', 'app.sub': 'المجموع الفرعي', 'app.vat': 'ضريبة القيمة المضافة 5%', 'app.total': 'الإجمالي', cur: 'ر.ع.',
    'hint.draft': 'عدّل البنود ثم أرسل الفاتورة.', 'act.reset': 'إعادة ضبط'
  };
  const T = {
    en: {
      status: { draft: 'Draft', sent: 'Sent', paid: 'Paid' },
      main: { draft: 'Send invoice', sent: 'Mark as paid', paid: 'New invoice' },
      hint: { draft: 'Edit the lines, then send.', sent: 'Sent. Fields are locked until payment.', paid: 'Paid in full. Start the next one.' },
      tSent: (c) => `Invoice emailed to ${c}. Demo: nothing is sent.`,
      tPaid: 'Payment recorded. The books are updated.',
      tNew: 'New draft started.',
      tReset: 'Sample invoice restored.',
      tNeed: 'Add a line with a description and a price first.',
      tMax: 'Six lines is plenty for this demo.',
      desc: 'Item description', qty: 'Quantity', rate: 'Rate in OMR', rm: 'Remove line', inc: 'Increase quantity', dec: 'Decrease quantity', ph: 'Describe the work',
      line: (n) => `Line ${n}`,
      total: (t, s) => `Total OMR ${t}. Status ${s}.`,
      p: { inv: 'Invoice', from: 'From', to: 'Billed to', issued: 'Issued', due: 'Due', desc: 'Description', qty: 'Qty', amt: 'Amount', sub: 'Subtotal', vat: 'VAT 5%', novat: 'No VAT', total: 'Total due', paid: 'Paid', thanks: 'Thank you for your business. Payment by transfer to the account on your statement.', sentR: (d) => `Sent · awaiting payment by ${d}`, recv: 'On receipt' },
      cur: 'OMR', locale: 'en-GB'
    },
    ar: {
      status: { draft: 'مسودة', sent: 'مُرسلة', paid: 'مدفوعة' },
      main: { draft: 'إرسال الفاتورة', sent: 'تسجيل الدفع', paid: 'فاتورة جديدة' },
      hint: { draft: 'عدّل البنود ثم أرسل الفاتورة.', sent: 'أُرسلت. الحقول مقفلة حتى الدفع.', paid: 'دُفعت بالكامل. ابدأ الفاتورة التالية.' },
      tSent: (c) => `أُرسلت الفاتورة إلى ${c}. عرض تجريبي: لم يُرسل شيء.`,
      tPaid: 'تم تسجيل الدفع وتحديث الدفاتر.',
      tNew: 'بدأت مسودة جديدة.',
      tReset: 'أُعيدت الفاتورة النموذجية.',
      tNeed: 'أضف بندًا بوصف وسعر أولًا.',
      tMax: 'ستة بنود تكفي لهذا العرض.',
      desc: 'وصف البند', qty: 'الكمية', rate: 'السعر بالريال العُماني', rm: 'حذف البند', inc: 'زيادة الكمية', dec: 'إنقاص الكمية', ph: 'صف العمل',
      line: (n) => `البند ${n}`,
      total: (t, s) => `الإجمالي ${t} ر.ع. الحالة: ${s}.`,
      p: { inv: 'فاتورة', from: 'من', to: 'إلى', issued: 'تاريخ الإصدار', due: 'الاستحقاق', desc: 'الوصف', qty: 'الكمية', amt: 'المبلغ', sub: 'المجموع الفرعي', vat: 'ضريبة 5%', novat: 'دون ضريبة', total: 'المبلغ المستحق', paid: 'مدفوعة', thanks: 'شكرًا لتعاملكم معنا. الدفع بالتحويل إلى الحساب المذكور في كشفكم.', sentR: (d) => `مُرسلة · بانتظار الدفع قبل ${d}`, recv: 'عند الاستلام' },
      cur: 'ر.ع.', locale: 'ar-OM-u-nu-latn'
    }
  };
  let lang = 'en';
  const scopes = [$('.top'), $('#hero')];
  const EN = new Map();
  $$('[data-i18n]').forEach((el) => EN.set(el, el.textContent));
  const ENhtml = new Map();
  $$('[data-i18n-html]').forEach((el) => ENhtml.set(el, el.innerHTML));
  const ENaria = new Map();
  $$('[data-i18n-aria]').forEach((el) => ENaria.set(el, el.getAttribute('aria-label')));
  const burger = $('.burger'), nav = $('#nav');

  function setLang(l, save = true) {
    lang = l;
    scopes.forEach((s) => { s.setAttribute('lang', l); s.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr'); });
    $$('[data-i18n]').forEach((el) => { el.textContent = l === 'ar' ? (AR[el.dataset.i18n] ?? EN.get(el)) : EN.get(el); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = l === 'ar' ? (AR[el.dataset.i18nHtml] ?? ENhtml.get(el)) : ENhtml.get(el); });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', l === 'ar' ? (AR[el.dataset.i18nAria] ?? ENaria.get(el)) : ENaria.get(el)));
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    $('.burger b').textContent = burger.getAttribute('aria-expanded') === 'true' ? (l === 'ar' ? AR['nav.close'] : 'Close') : (l === 'ar' ? AR['nav.menu'] : 'Menu');
    if (save) store.set('tally-lang', l);
    renderLines(); renderStatus(); renderTotals(true); renderPaper();
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- header ---------- */
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    $('.burger b').textContent = open ? (lang === 'ar' ? AR['nav.close'] : 'Close') : (lang === 'ar' ? AR['nav.menu'] : 'Menu');
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && nav.classList.contains('is-open')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width:1041px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- invoice app ---------- */
  const CLIENTS = ['Qurum Corner Café', 'Bawshar Auto Works', 'Seeb Florals', 'Al Khoud Print Studio'];
  const CLIENT_AREA = ['Qurum, Muscat', 'Bawshar, Muscat', 'Seeb, Muscat', 'Al Khoud, Muscat'];
  const SAMPLE = () => [
    { d: 'Website care plan, November', q: 1, r: 45 },
    { d: 'Logo refresh', q: 1, r: 120 },
    { d: 'Printed menus, A4', q: 40, r: 0.35 }
  ];
  const S = { no: 42, client: 0, due: 14, vat: true, status: 'draft', lines: SAMPLE() };
  let uid = 0;
  S.lines.forEach((l) => { l.id = ++uid; });
  const app = $('#app'), linesEl = $('#lines'), toastEl = $('#toast'), live = $('#appLive');
  const t = () => T[lang];
  const sums = () => {
    const sub = r3(S.lines.reduce((a, l) => a + (Number(l.q) || 0) * (Number(l.r) || 0), 0));
    const vat = S.vat ? r3(sub * 0.05) : 0;
    return { sub, vat, tot: r3(sub + vat) };
  };
  const locked = () => S.status !== 'draft';

  function renderLines() {
    const L = t();
    linesEl.innerHTML = S.lines.map((l, i) => `
      <div class="line" data-id="${l.id}" role="group" aria-label="${esc(L.line(i + 1))}">
        <input class="inp d" type="text" value="${esc(l.d)}" placeholder="${esc(L.ph)}" aria-label="${esc(L.desc)}" data-k="d" ${locked() ? 'disabled' : ''}>
        <div class="qty"><button type="button" data-step="-1" aria-label="${esc(L.dec)}" ${locked() ? 'disabled' : ''}>−</button><input class="inp" type="number" inputmode="numeric" min="0" max="999" step="1" value="${l.q}" aria-label="${esc(L.qty)}" data-k="q" ${locked() ? 'disabled' : ''}><button type="button" data-step="1" aria-label="${esc(L.inc)}" ${locked() ? 'disabled' : ''}>+</button></div>
        <span class="rtw"><input class="inp rt" type="number" inputmode="decimal" min="0" step="0.001" value="${Number(l.r).toFixed(3)}" aria-label="${esc(L.rate)}" data-k="r" ${locked() ? 'disabled' : ''}></span>
        <span class="amt" data-amt>${omr((Number(l.q) || 0) * (Number(l.r) || 0))}</span>
        <button type="button" class="rm" aria-label="${esc(L.rm)} ${i + 1}" ${locked() || S.lines.length < 2 ? 'disabled' : ''}><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button>
      </div>`).join('');
    $('#addLine').disabled = locked();
    $('#f-client').disabled = locked();
    $('#f-due').disabled = locked();
    $('#vat').disabled = locked();
  }

  let announceT;
  function renderTotals(quiet) {
    const { sub, vat, tot } = sums();
    $('#t-sub').textContent = omr(sub);
    $('#t-vat').textContent = S.vat ? omr(vat) : omr(0);
    tween($('#t-tot'), tot, omr, 500);
    if (!quiet) {
      clearTimeout(announceT);
      announceT = setTimeout(() => { live.textContent = t().total(omr(tot), t().status[S.status]); }, 700);
    }
  }

  function lineFromEl(el) { const row = el.closest('.line'); return row && S.lines.find((l) => l.id === Number(row.dataset.id)); }
  linesEl.addEventListener('input', (e) => {
    const k = e.target.dataset.k, l = lineFromEl(e.target);
    if (!k || !l) return;
    if (k === 'd') l.d = e.target.value;
    else {
      let v = parseFloat(e.target.value);
      if (!Number.isFinite(v) || v < 0) v = 0;
      if (k === 'q') v = Math.min(999, Math.round(v));
      l[k] = v;
      e.target.closest('.line').querySelector('[data-amt]').textContent = omr(l.q * l.r);
      renderTotals();
    }
  });
  linesEl.addEventListener('change', (e) => {
    const l = lineFromEl(e.target);
    if (l && e.target.dataset.k === 'r') e.target.value = Number(l.r).toFixed(3);
    if (l && e.target.dataset.k === 'q') e.target.value = l.q;
  });
  linesEl.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]');
    const rm = e.target.closest('.rm');
    const l = lineFromEl(e.target);
    if (!l || locked()) return;
    if (step) {
      l.q = Math.max(0, Math.min(999, (Number(l.q) || 0) + Number(step.dataset.step)));
      const row = step.closest('.line');
      row.querySelector('[data-k="q"]').value = l.q;
      row.querySelector('[data-amt]').textContent = omr(l.q * l.r);
      renderTotals();
    } else if (rm && S.lines.length > 1) {
      const idx = S.lines.indexOf(l);
      S.lines.splice(idx, 1);
      renderLines(); renderTotals();
      const rows = $$('.line', linesEl);
      (rows[Math.min(idx, rows.length - 1)]?.querySelector('.inp.d') || $('#addLine')).focus();
    }
  });
  $('#addLine').addEventListener('click', () => {
    if (locked()) return;
    if (S.lines.length >= 6) { toast(t().tMax); return; }
    S.lines.push({ id: ++uid, d: '', q: 1, r: 0 });
    renderLines(); renderTotals();
    $$('.line .inp.d', linesEl).pop().focus();
  });
  $('#f-client').addEventListener('change', (e) => { S.client = Number(e.target.value); renderPaper(); });
  $('#f-due').addEventListener('change', (e) => { S.due = Number(e.target.value); renderPaper(); });
  $('#vat').addEventListener('click', (e) => {
    if (locked()) return;
    S.vat = !S.vat;
    e.currentTarget.setAttribute('aria-checked', String(S.vat));
    renderTotals();
  });

  /* status */
  const STEPS = ['draft', 'sent', 'paid'];
  function renderStatus() {
    const L = t(), i = STEPS.indexOf(S.status);
    const badge = $('#badge');
    badge.dataset.s = S.status;
    badge.textContent = L.status[S.status];
    $$('#steps li').forEach((li, k) => {
      li.classList.toggle('st-done', k < i);
      li.classList.toggle('now', k === i);
      if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    $('#mainTxt').textContent = L.main[S.status];
    $('#hint').textContent = L.hint[S.status];
    app.classList.toggle('locked', locked());
    $$('[data-no]').forEach((el) => { el.textContent = 'INV-' + String(S.no).padStart(4, '0'); });
  }

  /* views */
  const tabs = [$('#tab-edit'), $('#tab-prev')];
  function setView(v, focus) {
    const prev = v === 'prev';
    tabs[0].setAttribute('aria-selected', String(!prev)); tabs[0].tabIndex = prev ? -1 : 0;
    tabs[1].setAttribute('aria-selected', String(prev)); tabs[1].tabIndex = prev ? 0 : -1;
    $('#pane-edit').hidden = prev; $('#pane-prev').hidden = !prev;
    if (prev) renderPaper();
    if (focus) tabs[prev ? 1 : 0].focus();
  }
  tabs.forEach((tb, i) => {
    tb.addEventListener('click', () => setView(i ? 'prev' : 'edit'));
    tb.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) { e.preventDefault(); setView(tabs[1].getAttribute('aria-selected') === 'true' ? 'edit' : 'prev', true); }
    });
  });

  const fmtDate = (d) => d.toLocaleDateString(t().locale, { day: 'numeric', month: 'short', year: 'numeric' });
  let stampNext = false;
  function renderPaper() {
    const L = t().p, { sub, vat, tot } = sums();
    const issued = new Date();
    const due = new Date(issued.getTime() + S.due * 864e5);
    const rows = S.lines.filter((l) => l.d || l.r).map((l) => `<tr><td>${esc(l.d || '—')}</td><td class="r">${l.q}</td><td class="r">${omr(l.q * l.r)}</td></tr>`).join('');
    $('#paper').innerHTML = `
      <p class="ribbon ${S.status === 'sent' ? 'on' : ''}">${esc(L.sentR(fmtDate(due)))}</p>
      <div class="paper-h"><div><p class="pt">${L.inv}</p><p class="num" style="margin-top:6px">INV-${String(S.no).padStart(4, '0')}</p></div>
        <p class="from"><b>Sidr Studio</b><br>Al Khuwair, Muscat<br><span class="num">VAT reg. OM-DEMO-0001</span></p></div>
      <div class="paper-meta">
        <div><span class="lab">${L.to}</span><b>${esc(CLIENTS[S.client])}</b><span>${esc(CLIENT_AREA[S.client])}</span></div>
        <div><span class="lab">${L.issued}</span><b>${fmtDate(issued)}</b></div>
        <div><span class="lab">${L.due}</span><b>${S.due ? fmtDate(due) : L.recv}</b></div>
      </div>
      <table><thead><tr><th scope="col">${L.desc}</th><th scope="col" class="r">${L.qty}</th><th scope="col" class="r">${L.amt}</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="paper-tot">
        <div><span>${L.sub}</span><span class="v">${omr(sub)}</span></div>
        <div><span>${S.vat ? L.vat : L.novat}</span><span class="v">${omr(vat)}</span></div>
        <div class="g"><span>${L.total}</span><span class="v">${t().cur} ${omr(tot)}</span></div>
      </div>
      <p class="paper-foot">${L.thanks}</p>
      <span class="stamp ${S.status === 'paid' ? 'on' : ''}" aria-hidden="true" ${S.status === 'paid' && !stampNext ? 'style="animation-duration:.01ms"' : ''}>${L.paid}</span>`;
    stampNext = false;
  }

  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 3200);
  }

  $('#mainBtn').addEventListener('click', () => {
    if (S.status === 'draft') {
      const ok = S.lines.some((l) => l.d.trim() && l.q * l.r > 0);
      if (!ok) { toast(t().tNeed); const first = $('.line .inp.d', linesEl); if (first) first.focus(); return; }
      S.status = 'sent';
      renderStatus(); renderLines(); setView('prev');
      toast(t().tSent(CLIENTS[S.client]));
    } else if (S.status === 'sent') {
      S.status = 'paid'; stampNext = true;
      renderStatus(); setView('prev');
      toast(t().tPaid);
    } else {
      S.no += 1; S.status = 'draft'; S.lines = [{ id: ++uid, d: '', q: 1, r: 0 }];
      S.client = (S.client + 1) % CLIENTS.length; $('#f-client').value = String(S.client);
      renderStatus(); renderLines(); renderTotals(); setView('edit');
      toast(t().tNew);
      $('.line .inp.d', linesEl).focus();
    }
    live.textContent = t().status[S.status];
  });
  $('#resetBtn').addEventListener('click', () => {
    Object.assign(S, { no: 42, client: 0, due: 14, vat: true, status: 'draft', lines: SAMPLE() });
    S.lines.forEach((l) => { l.id = ++uid; });
    $('#f-client').value = '0'; $('#f-due').value = '14'; $('#vat').setAttribute('aria-checked', 'true');
    renderStatus(); renderLines(); renderTotals(); setView('edit');
    toast(t().tReset);
  });

  /* ---------- reconciliation snippet ---------- */
  const REC = [
    { d: 'Transfer · QURUM CORNER', s: '28 Nov', a: 187.95, m: 'INV-0041 · Qurum Corner Café', ok: true },
    { d: 'Cash deposit', s: '29 Nov', a: 62, m: 'INV-0040 · Bawshar Auto Works', ok: true },
    { d: 'Transfer · SEEB FLORALS', s: '01 Dec', a: 45.15, m: 'INV-0039 · Seeb Florals', ok: true },
    { d: 'Card sales batch', s: '02 Dec', a: 310.4, m: 'No invoice found', ok: false }
  ];
  const recRows = $('#recRows'), recBtn = $('#recBtn'), recStatus = $('#recStatus'), recScan = $('#recScan');
  recRows.innerHTML = REC.map((r) => `<div class="rec-row"><span class="d">${r.d}<small>${r.s}</small></span><span class="a">${omr(r.a)}</span><span class="m">${r.ok ? `<span class="chip ok"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>Matched</span><span>${r.m}</span>` : '<span class="chip rv">Needs review</span><span>No invoice found</span>'}</span></div>`).join('');
  let recRunning = false, recDone = false, recTimers = [];
  function recRun() {
    if (recRunning) return;
    if (recDone) {
      $$('.rec-row', recRows).forEach((r) => r.classList.remove('is-on'));
      recScan.style.transform = 'scaleX(0)';
      recDone = false; recBtn.textContent = 'Run matching'; recStatus.textContent = '4 lines imported. Press Run matching.';
      return;
    }
    recRunning = true; recBtn.disabled = true;
    const rows = $$('.rec-row', recRows), gap = reduce ? 0 : 520;
    rows.forEach((row, i) => recTimers.push(setTimeout(() => {
      row.classList.add('is-on');
      recScan.style.transform = `scaleX(${(i + 1) / rows.length})`;
      if (i === rows.length - 1) {
        recRunning = false; recDone = true; recBtn.disabled = false; recBtn.textContent = 'Reset';
        recStatus.textContent = '3 of 4 matched. 1 needs your review.';
      }
    }, gap * (i + 1))));
  }
  recBtn.addEventListener('click', recRun);

  /* ---------- receipts snippet ---------- */
  const RCPT = [
    { v: 'Dune Hardware', area: 'Ghala, Muscat', date: '02 Dec 2026', items: [['Masking tape ×4', 3.6], ['Wall plugs', 2.4], ['Drill bits set', 12]], cat: 'Supplies', conf: 98 },
    { v: 'Corniche Fuel Stop', area: 'Muttrah, Muscat', date: '03 Dec 2026', items: [['Fuel, 42 L', 9.66], ['Car wash', 2]], cat: 'Vehicle', conf: 96 },
    { v: 'Harbour Stationers', area: 'Ruwi, Muscat', date: '04 Dec 2026', items: [['A4 paper ×5', 6.25], ['Toner cartridge', 21.5], ['Folders', 1.8]], cat: 'Office', conf: 94 }
  ];
  let rIdx = 0, rTimers = [], rcptTouched = false;
  const slip = $('#slip'), xf = $('#xf');
  function showReceipt(i, animate) {
    rTimers.forEach(clearTimeout); rTimers = [];
    const r = RCPT[i];
    const sub = r3(r.items.reduce((a, x) => a + x[1], 0)), vat = r3(sub * 0.05), tot = r3(sub + vat);
    slip.innerHTML = `<b>${r.v}</b><p class="c">${r.area}<br>${r.date} · 10:4${i}</p>${r.items.map((x) => `<p class="row"><span>${x[0]}</span><span>${omr(x[1])}</span></p>`).join('')}<hr><p class="row"><span>VAT 5%</span><span>${omr(vat)}</span></p><p class="row t"><span>TOTAL OMR</span><span>${omr(tot)}</span></p><div class="bars">${'<i></i>'.repeat(34)}</div><span class="scanline"></span>`;
    const fields = [['Vendor', r.v], ['Date', r.date], ['Total', 'OMR ' + omr(tot)], ['VAT', 'OMR ' + omr(vat)], ['Category', r.cat]];
    xf.innerHTML = fields.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    const dds = $$('dd', xf), bar = $('#confBar'), cv = $('#confV');
    $('#rcptStatus').textContent = `Sample receipt ${i + 1} of ${RCPT.length}: ${r.v}, OMR ${omr(tot)}.`;
    if (!animate || reduce) { dds.forEach((d) => d.classList.add('on')); bar.style.transform = `scaleX(${r.conf / 100})`; cv.textContent = r.conf + '%'; return; }
    bar.style.transform = 'scaleX(0)'; cv.textContent = '0%';
    const sl = $('.scanline', slip);
    sl.style.setProperty('--h', slip.offsetHeight + 'px');
    requestAnimationFrame(() => sl.classList.add('go'));
    dds.forEach((d, k) => rTimers.push(setTimeout(() => d.classList.add('on'), 450 + k * 170)));
    rTimers.push(setTimeout(() => { bar.style.transform = `scaleX(${r.conf / 100})`; tween(cv, r.conf, (n) => Math.round(n) + '%', 900); }, 500));
  }
  tweens.set($('#confV'), 0);
  $('#rcptBtn').addEventListener('click', () => { rcptTouched = true; rIdx = (rIdx + 1) % RCPT.length; showReceipt(rIdx, true); });

  /* ---------- reports chart ---------- */
  const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const REP = {
    pl: { a: [6200, 7100, 6800, 8400, 9000, 10200], b: [4100, 4600, 4300, 5000, 5200, 5900], l: ['Income', 'Expenses'], label: 'Net profit, six months', sum: (a, b) => a.reduce((x, y) => x + y) - b.reduce((x, y) => x + y) },
    vat: { a: [310, 355, 340, 420, 450, 510], b: [205, 230, 215, 250, 260, 295], l: ['VAT charged', 'VAT paid'], label: 'VAT to pay, six months', sum: (a, b) => a.reduce((x, y) => x + y) - b.reduce((x, y) => x + y) },
    cash: { a: [5800, 6900, 7200, 7900, 8800, 9600], b: [4400, 4900, 4100, 5300, 5000, 6100], l: ['Cash in', 'Cash out'], label: 'Net cash, six months', sum: (a, b) => a.reduce((x, y) => x + y) - b.reduce((x, y) => x + y) }
  };
  const chart = $('#chart');
  const NS = 'http://www.w3.org/2000/svg';
  const X0 = 46, BASE = 200, TOPY = 16, H = BASE - TOPY, GW = (560 - X0) / 6;
  let gridG, barsA = [], barsB = [], yLabels = [];
  (function buildChart() {
    gridG = document.createElementNS(NS, 'g');
    for (let k = 0; k <= 4; k++) {
      const y = BASE - (H * k) / 4;
      const ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', X0); ln.setAttribute('x2', 560); ln.setAttribute('y1', y); ln.setAttribute('y2', y);
      ln.setAttribute('class', k ? 'gl' : 'base');
      const tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', X0 - 8); tx.setAttribute('y', y + 4); tx.setAttribute('text-anchor', 'end');
      gridG.append(ln, tx); yLabels.push(tx);
    }
    chart.append(gridG);
    MONTHS.forEach((m, i) => {
      const cx = X0 + GW * i + GW / 2;
      const a = document.createElementNS(NS, 'rect'), b = document.createElementNS(NS, 'rect');
      [[a, cx - 23, '#111113'], [b, cx + 3, '#d9230f']].forEach(([r, x, f]) => {
        r.setAttribute('x', x); r.setAttribute('y', TOPY); r.setAttribute('width', 20); r.setAttribute('height', H);
        r.setAttribute('fill', f); r.setAttribute('class', 'bar'); r.style.transform = 'scaleY(0)';
        chart.append(r);
      });
      barsA.push(a); barsB.push(b);
      const tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', cx); tx.setAttribute('y', 222); tx.setAttribute('text-anchor', 'middle'); tx.textContent = m;
      chart.append(tx);
    });
  })();
  const niceMax = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return ([1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10].find((x) => x >= n * 1.04) || 10) * p; };
  let curRep = 'pl', chartShown = false;
  function drawChart(key) {
    curRep = key;
    const d = REP[key], max = niceMax(Math.max(...d.a, ...d.b));
    yLabels.forEach((tx, k) => { const v = (max * k) / 4; tx.textContent = v >= 1000 ? (v / 1000) + 'k' : v; });
    if (chartShown) {
      barsA.forEach((r, i) => { r.style.transform = `scaleY(${d.a[i] / max})`; });
      barsB.forEach((r, i) => { r.style.transform = `scaleY(${d.b[i] / max})`; });
    }
    $('#lg1').textContent = d.l[0]; $('#lg2').textContent = d.l[1];
    $('#rLabel').textContent = d.label;
    tween($('#rBig'), d.sum(d.a, d.b), (n) => Math.round(n).toLocaleString('en-US') + '.000', 700);
    $('#chartDesc').textContent = `${d.l[0]} and ${d.l[1]} by month, July to December 2026: ` + MONTHS.map((m, i) => `${m} ${d.a[i]} and ${d.b[i]} OMR`).join('; ') + '. Sample figures.';
  }
  const rtabs = $$('[data-r]');
  function pickRep(btn, focus) {
    rtabs.forEach((b) => { const on = b === btn; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    $('#rpanel').setAttribute('aria-labelledby', btn.id);
    drawChart(btn.dataset.r);
    if (focus) btn.focus();
  }
  rtabs.forEach((b, i) => {
    b.addEventListener('click', () => pickRep(b));
    b.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % rtabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + rtabs.length) % rtabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = rtabs.length - 1;
      if (j !== null) { e.preventDefault(); pickRep(rtabs[j], true); }
    });
  });
  tweens.set($('#rBig'), 0);
  drawChart('pl');

  /* run snippets once when they come into view */
  const seen = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    seen.unobserve(en.target);
    const id = en.target.dataset.snip;
    if (id === 'rec') setTimeout(recRun, 400);
    if (id === 'rcpt' && !rcptTouched) showReceipt(rIdx, true);
    if (id === 'chart') { chartShown = true; drawChart(curRep); }
  }), { threshold: 0.45 });
  recRows.closest('.snip').dataset.snip = 'rec';
  slip.closest('.snip').dataset.snip = 'rcpt';
  chart.closest('.snip').dataset.snip = 'chart';
  showReceipt(0, false);
  $$('[data-snip]').forEach((el) => seen.observe(el));

  /* ---------- range fill helper ---------- */
  function fillRange(r) { const p = ((r.value - r.min) / (r.max - r.min)) * 100; r.style.setProperty('--p', p + '%'); }

  /* ---------- ROI ---------- */
  const TD_MIN = 2;
  const rInv = $('#r-inv'), rMin = $('#r-min'), rCost = $('#r-cost');
  ['#x-h', '#x-d', '#x-v'].forEach((s) => tweens.set($(s), 0));
  function roi() {
    [rInv, rMin, rCost].forEach(fillRange);
    const inv = +rInv.value, min = +rMin.value, cost = +rCost.value;
    $('#o-inv').textContent = inv;
    $('#o-min').innerHTML = `${min}<small>min</small>`;
    $('#o-cost').innerHTML = `${cost}<small>OMR</small>`;
    const nowH = (inv * min) / 60, tdH = (inv * TD_MIN) / 60, savedH = Math.max(0, nowH - tdH);
    tween($('#x-h'), savedH, (n) => (n < 10 ? n.toFixed(1) : Math.round(n)).toString(), 450);
    tween($('#x-d'), (savedH * 12) / 8, (n) => Math.round(n).toString(), 450);
    tween($('#x-v'), savedH * 12 * cost, (n) => Math.round(n).toLocaleString('en-US'), 450);
    $('#x-x').textContent = (min / TD_MIN).toFixed(1).replace(/\.0$/, '') + '×';
    $('#b-now').style.transform = 'scaleX(1)';
    $('#b-td').style.transform = `scaleX(${Math.max(0.01, tdH / nowH)})`;
    $('#v-now').textContent = nowH.toFixed(1) + ' h';
    $('#v-td').textContent = tdH.toFixed(1) + ' h';
  }
  [rInv, rMin, rCost].forEach((r) => r.addEventListener('input', roi));
  roi();

  /* ---------- pricing ---------- */
  let bill = 'm';
  const priceEls = $$('.plan .price b');
  priceEls.forEach((b) => tweens.set(b, +b.dataset.m));
  $$('[data-bill]').forEach((b) => b.addEventListener('click', () => {
    bill = b.dataset.bill;
    $$('[data-bill]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    priceEls.forEach((p) => tween(p, +p.dataset[bill], (n) => Math.round(n).toString(), 450));
    $$('.plan .billed').forEach((p) => { p.textContent = bill === 'y' ? p.dataset.by : p.dataset.bm; });
    finder();
  }));
  const rPlan = $('#r-plan');
  const PLANS = { solo: 'Solo', studio: 'Studio', business: 'Business' };
  function finder() {
    fillRange(rPlan);
    const n = Math.max(1, Math.round(1 + 399 * Math.pow(rPlan.value / 1000, 2)));
    rPlan.setAttribute('aria-valuetext', `${n === 400 ? '400 or more' : n} invoices a month`);
    const key = n <= 20 ? 'solo' : n <= 150 ? 'studio' : 'business';
    $('#o-plan').textContent = n === 400 ? '400+' : n;
    $$('.plan').forEach((p) => p.classList.toggle('is-rec', p.dataset.plan === key));
    $$('.scale span').forEach((s) => s.classList.toggle('on', s.dataset.p === key));
    const el = $(`.plan[data-plan="${key}"] .price b`);
    const price = el.dataset[bill];
    const lim = { solo: 'up to 20 invoices', studio: 'up to 150 invoices', business: 'unlimited invoices' }[key];
    $('#recMsg').innerHTML = `At ${n === 400 ? '400 or more' : n} invoice${n === 1 ? '' : 's'} a month, <b>${PLANS[key]}</b> fits: ${lim}, OMR ${price} a month${bill === 'y' ? ' billed yearly' : ''}.`;
    $$('[data-col]').forEach((c) => c.classList.toggle('hl', c.dataset.col === key));
  }
  rPlan.addEventListener('input', finder);
  finder();
  $$('[data-pick]').forEach((a) => a.addEventListener('click', () => { $('#t-plan').value = a.dataset.pick; }));

  /* ---------- integrations ---------- */
  const shapes = {
    circle: '<circle cx="20" cy="20" r="11" fill="#111113"/><circle cx="20" cy="20" r="4" fill="#fff"/>',
    split: '<rect x="8" y="8" width="24" height="24" fill="#111113"/><path d="M8 32L32 8v24z" fill="#d9230f"/>',
    bars: '<rect x="9" y="20" width="5" height="12" fill="#111113"/><rect x="17.5" y="13" width="5" height="19" fill="#111113"/><rect x="26" y="8" width="5" height="24" fill="#d9230f"/>',
    ring: '<circle cx="20" cy="20" r="11" fill="none" stroke="#111113" stroke-width="5"/><circle cx="29" cy="11" r="4" fill="#d9230f"/>',
    tri: '<path d="M20 8l13 23H7z" fill="#111113"/><circle cx="20" cy="24" r="3.5" fill="#fff"/>',
    grid: '<rect x="9" y="9" width="10" height="10" fill="#111113"/><rect x="21" y="9" width="10" height="10" fill="#d9230f"/><rect x="9" y="21" width="10" height="10" fill="#111113"/><rect x="21" y="21" width="10" height="10" fill="#111113"/>',
    half: '<path d="M20 8a12 12 0 010 24z" fill="#d9230f"/><path d="M20 8a12 12 0 000 24z" fill="#111113"/>',
    stack: '<rect x="8" y="10" width="24" height="5" fill="#111113"/><rect x="8" y="18" width="18" height="5" fill="#111113"/><rect x="8" y="26" width="11" height="5" fill="#d9230f"/>',
    bubble: '<path d="M8 9h24v16H18l-6 6v-6H8z" fill="#111113"/><rect x="13" y="15" width="14" height="3" fill="#fff"/>',
    plus: '<path d="M16 8h8v8h8v8h-8v8h-8v-8H8v-8h8z" fill="#111113"/><rect x="16" y="16" width="8" height="8" fill="#d9230f"/>',
    wave: '<path d="M7 24c4-8 8-8 13 0s9 8 13 0" fill="none" stroke="#d9230f" stroke-width="4"/><rect x="7" y="10" width="26" height="4" fill="#111113"/>',
    diamond: '<path d="M20 7l13 13-13 13L7 20z" fill="#111113"/><path d="M20 14l6 6-6 6-6-6z" fill="#d9230f"/>'
  };
  const INTS = [
    ['Cartwheel', 'sales', 'Online store orders become invoices automatically.', 'circle'],
    ['Tillpoint', 'sales', 'Daily till totals flow in as sales, with VAT split out.', 'split'],
    ['Quotemill', 'sales', 'Accepted quotes turn into draft invoices.', 'tri'],
    ['Boxfold', 'files', 'Every invoice and receipt saved to a folder you choose.', 'grid'],
    ['Paperstack', 'files', 'Long-term archive for documents you must keep.', 'stack'],
    ['Gridsheet', 'files', 'Live export of your books to a spreadsheet.', 'bars'],
    ['Crewclock', 'team', 'Billable hours from timesheets, ready to invoice.', 'ring'],
    ['Taskloom', 'team', 'Finish a job, raise the invoice from the same card.', 'plus'],
    ['Payslate', 'team', 'Staff costs posted to the right expense lines.', 'half'],
    ['Pingpost', 'messages', 'Invoices and reminders from your own email address.', 'bubble'],
    ['Textlane', 'messages', 'Send a payment reminder by text message.', 'wave'],
    ['Formfox', 'messages', 'Website enquiries saved as new clients.', 'diamond']
  ];
  const CAT = { sales: 'Sales', files: 'Files', team: 'Team', messages: 'Messages' };
  const ints = $('#ints');
  ints.innerHTML = INTS.map(([n, c, d, s]) => `<article class="int" data-c="${c}"><div class="int-top"><svg class="logo-i" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#f3f3f0"/>${shapes[s]}</svg><span class="lab">${CAT[c]}</span></div><h3>${n}</h3><p>${d}</p><button type="button" class="conn" aria-pressed="${n === 'Boxfold' || n === 'Pingpost'}" aria-label="Connect ${n}"><i aria-hidden="true"></i><span>${n === 'Boxfold' || n === 'Pingpost' ? 'Connected' : 'Connect'}</span></button></article>`).join('');
  const intCount = () => { const n = $$('.conn[aria-pressed="true"]', ints).length; $('#intCount').textContent = `${n} connected`; };
  intCount();
  ints.addEventListener('click', (e) => {
    const b = e.target.closest('.conn'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.querySelector('span').textContent = on ? 'Connected' : 'Connect';
    intCount();
  });
  $$('#intFilters [data-f]').forEach((b) => b.addEventListener('click', () => {
    $$('#intFilters [data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('.int', ints).forEach((card) => { card.hidden = b.dataset.f !== 'all' && card.dataset.c !== b.dataset.f; });
  }));

  /* ---------- changelog ---------- */
  const LOG = [
    ['new', 'Nov 2026', 'v4.2', 'Arabic invoice templates', 'Invoices and quotes in Arabic with a proper right-to-left layout, or a two-column bilingual version.'],
    ['improved', 'Nov 2026', 'v4.1.2', 'Smarter statement matching', 'Partial payments and one transfer covering several invoices are now suggested automatically.'],
    ['fixed', 'Oct 2026', 'v4.1.1', 'Rounding on multi-line VAT', 'VAT now rounds once per invoice to three decimal places, so totals always match your calculator.'],
    ['new', 'Oct 2026', 'v4.1', 'Receipts inbox', 'Forward receipts to your own Tally Desk address and they appear ready to check.'],
    ['improved', 'Sep 2026', 'v4.0.3', 'Faster on phones', 'The invoice editor loads in half the time on older phones.'],
    ['new', 'Aug 2026', 'v4.0', 'Recurring invoices', 'Set an invoice to repeat monthly or quarterly. It sends itself on the day you choose.'],
    ['fixed', 'Jul 2026', 'v3.9.4', 'Week starts on Sunday', 'Calendars and weekly reports now follow the Sunday to Thursday working week.'],
    ['improved', 'Jun 2026', 'v3.9', 'Quarterly VAT summary', 'A one-page summary of VAT charged and paid for each quarter, ready for your accountant.']
  ];
  const TAGN = { new: 'New', improved: 'Improved', fixed: 'Fixed' };
  let logFilter = 'all', logAll = false;
  const logList = $('#logList');
  logList.innerHTML = LOG.map(([k, m, v, h, p]) => `<li class="entry ${k}" data-k="${k}"><div class="when"><b>${m}</b><span>${v}</span></div><div class="rail" aria-hidden="true"></div><div class="body"><span class="tag t-${k}">${TAGN[k]}</span><h3>${h}</h3><p>${p}</p></div></li>`).join('');
  const lf = $('#logFilters');
  lf.innerHTML = ['all', 'new', 'improved', 'fixed'].map((k) => `<button type="button" aria-pressed="${k === 'all'}" data-k="${k}"><em>${k === 'all' ? 'All updates' : TAGN[k]}</em><span>${k === 'all' ? LOG.length : LOG.filter((x) => x[0] === k).length}</span></button>`).join('');
  function renderLog() {
    let shown = 0;
    $$('.entry', logList).forEach((li) => {
      const match = logFilter === 'all' || li.dataset.k === logFilter;
      const visible = match && (logAll || shown < 5);
      if (match) shown++;
      li.hidden = !visible;
    });
    const total = logFilter === 'all' ? LOG.length : LOG.filter((x) => x[0] === logFilter).length;
    const more = $('#logMore');
    more.hidden = total <= 5;
    more.setAttribute('aria-expanded', String(logAll));
    more.textContent = logAll ? 'Show fewer updates' : 'Show older updates';
  }
  lf.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    logFilter = b.dataset.k;
    $$('button', lf).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderLog();
  });
  $('#logMore').addEventListener('click', () => { logAll = !logAll; renderLog(); });
  renderLog();

  /* ---------- quotes carousel ---------- */
  const track = $('#qtrack'), slides = $$('.q', track), dots = $('#qdots');
  let qi = 0;
  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Show quote ${i + 1}"></button>`).join('');
  function goQ(i) {
    qi = (i + slides.length) % slides.length;
    track.style.transform = `translateX(${-qi * 100}%)`;
    slides.forEach((s, k) => { const off = k !== qi; s.setAttribute('aria-hidden', String(off)); s.inert = off; });
    $$('button', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === qi)));
    $('#qcount').textContent = `${String(qi + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }
  $('#qPrev').addEventListener('click', () => goQ(qi - 1));
  $('#qNext').addEventListener('click', () => goQ(qi + 1));
  dots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) goQ($$('button', dots).indexOf(b)); });
  const qview = $('#qview');
  let sx = null, sy = null;
  qview.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; }, { passive: true });
  qview.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goQ(qi + (dx < 0 ? 1 : -1));
    sx = null;
  }, { passive: true });
  qview.addEventListener('pointercancel', () => { sx = null; }, { passive: true });
  $('.qmain').addEventListener('keydown', (e) => {
    if (e.target.closest('.qctl') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); goQ(qi + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  goQ(0);

  /* ---------- FAQ ---------- */
  $$('#acc button').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    b.closest('.acc-i').classList.toggle('open', open);
  }));

  /* ---------- forms ---------- */
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function check(input, errEl, msg) {
    const bad = !!msg;
    input.setAttribute('aria-invalid', String(bad));
    errEl.textContent = msg || '';
    return !bad;
  }
  const trialForm = $('#trialForm'), trialDone = $('#trialDone');
  trialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('#t-name'), b = $('#t-biz'), m = $('#t-email');
    const ok = [
      check(n, $('#e-name'), n.value.trim() ? '' : 'Please enter your name.'),
      check(b, $('#e-biz'), b.value.trim() ? '' : 'Please enter your business name.'),
      check(m, $('#e-email'), emailOk(m.value.trim()) ? '' : 'Please enter an email like name@business.om.')
    ];
    if (ok.includes(false)) { [n, b, m][ok.indexOf(false)].focus(); return; }
    $('#trialMsg').textContent = `Welcome, ${n.value.trim()}. On a live site, Tally Desk would now create a ${$('#t-plan').value} trial for ${b.value.trim()}, email a sign-in link to ${m.value.trim()}${$('#t-tips').checked ? ' and send one short tip a week' : ''}. Your 14 days would start today, with no card on file.`;
    trialForm.hidden = true; trialDone.hidden = false; trialDone.focus();
  });
  $('#trialAgain').addEventListener('click', () => { trialForm.reset(); $$('[aria-invalid]', trialForm).forEach((i) => i.removeAttribute('aria-invalid')); $$('.err', trialForm).forEach((x) => { x.textContent = ''; }); trialDone.hidden = true; trialForm.hidden = false; $('#t-name').focus(); });

  /* scheduler: next 8 working days (Sunday to Thursday) */
  const daysEl = $('#days'), slotsEl = $('#slots'), picked = $('#picked');
  const TIMES = ['09:30', '10:30', '11:30', '13:00', '14:30', '16:00'];
  const days = [];
  const d0 = new Date(); d0.setHours(12, 0, 0, 0);
  for (let k = 1; days.length < 8 && k < 20; k++) {
    const d = new Date(d0.getTime() + k * 864e5);
    if (d.getDay() !== 5 && d.getDay() !== 6) days.push(d);
  }
  let pickDay = 0, pickTime = null;
  const dayLong = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  daysEl.innerHTML = days.map((d, i) => `<button type="button" class="day" aria-pressed="false" data-i="${i}" aria-label="${dayLong(d)}"><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`).join('');
  function renderSlots() {
    if (pickDay === null) {
      slotsEl.innerHTML = TIMES.map((tm) => `<button type="button" class="slot" disabled aria-pressed="false">${tm}</button>`).join('');
      return;
    }
    const seed = days[pickDay].getDate();
    slotsEl.innerHTML = TIMES.map((tm, k) => {
      const busy = (seed * 7 + k * 3) % 5 === 0 || (seed + k) % 6 === 0;
      return `<button type="button" class="slot" data-t="${tm}" aria-pressed="${pickTime === tm}" ${busy ? 'disabled aria-label="' + tm + ', taken"' : ''}>${tm}</button>`;
    }).join('');
  }
  function renderPicked() {
    if (pickDay === null) picked.textContent = 'Choose a day, then a time.';
    else if (!pickTime) picked.innerHTML = `<b>${dayLong(days[pickDay])}</b>. Now choose a time.`;
    else picked.innerHTML = `<b>${dayLong(days[pickDay])} at ${pickTime}</b>, Muscat time. 20 minutes, by video call.`;
  }
  daysEl.addEventListener('click', (e) => {
    const b = e.target.closest('.day'); if (!b) return;
    pickDay = +b.dataset.i; pickTime = null;
    $$('.day', daysEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderSlots(); renderPicked();
  });
  slotsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.slot'); if (!b || b.disabled) return;
    pickTime = b.dataset.t;
    $$('.slot', slotsEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderPicked();
  });
  $('.day', daysEl).setAttribute('aria-pressed', 'true');
  renderSlots(); renderPicked();
  const bookForm = $('#bookForm'), bookDone = $('#bookDone');
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (pickDay === null || !pickTime) {
      picked.innerHTML = '<b>Pick a day and a free time first.</b>';
      ($('.day[aria-pressed="true"]', daysEl) ? $('.slot:not(:disabled)', slotsEl) : $('.day', daysEl)).focus();
      return;
    }
    const n = $('#b-name'), m = $('#b-email');
    const ok = [
      check(n, $('#e-bname'), n.value.trim() ? '' : 'Please enter your name.'),
      check(m, $('#e-bemail'), emailOk(m.value.trim()) ? '' : 'Please enter an email like name@business.om.')
    ];
    if (ok.includes(false)) { [n, m][ok.indexOf(false)].focus(); return; }
    $('#bookMsg').textContent = `${n.value.trim()}, your demo is set for ${dayLong(days[pickDay])} at ${pickTime} Muscat time. On a live site, Tally Desk would email a calendar invite with the video link to ${m.value.trim()} and send a reminder an hour before.`;
    $('#bookFlow').hidden = true; bookDone.hidden = false; bookDone.focus();
  });
  $('#bookAgain').addEventListener('click', () => {
    bookForm.reset(); pickDay = 0; pickTime = null;
    $$('.day', daysEl).forEach((x, k) => x.setAttribute('aria-pressed', String(k === 0)));
    $$('[aria-invalid]', bookForm).forEach((i) => i.removeAttribute('aria-invalid')); $$('.err', bookForm).forEach((x) => { x.textContent = ''; });
    renderSlots(); renderPicked();
    bookDone.hidden = true; $('#bookFlow').hidden = false; $('.day', daysEl).focus();
  });

  /* ---------- grid overlay ---------- */
  const gridBtn = $('#gridBtn');
  gridBtn.addEventListener('click', () => {
    const on = gridBtn.getAttribute('aria-pressed') !== 'true';
    gridBtn.setAttribute('aria-pressed', String(on));
    gridBtn.textContent = on ? 'Hide the 12-column grid' : 'Show the 12-column grid';
    $('#gridx').classList.toggle('on', on);
  });

  /* ---------- reveal ---------- */
  const rise = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); rise.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-rise]').forEach((el) => rise.observe(el));

  /* ---------- start ---------- */
  renderLines(); renderStatus(); renderTotals(true);
  const saved = store.get('tally-lang');
  if (saved === 'ar') setLang('ar', false);
})();
