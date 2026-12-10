(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const phone = matchMedia('(max-width:735px)');
  const open = ['new', 'read', 'contacted', 'qualified'];
  const closed = ['won', 'lost', 'spam'];
  const icons = {
    inbox: '<path d="m3 13 3-7h12l3 7v6H3zM3 13h5l2 3h4l2-3h5"/>',
    pages: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-7 0v11"/>',
    chart: '<path d="M4 4v15h16M8 15v-4m5 4V7m5 8v-6"/>',
    link: '<path d="m10 7 2-2a4 4 0 0 1 6 6l-3 3M14 17l-2 2a4 4 0 0 1-6-6l3-3m0 6 6-6"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 9v12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    theme: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/>',
    logout: '<path d="M9 4H4v16h5m0-8h12m-4-4 4 4-4 4"/>',
    refresh: '<path d="M20 10a8 8 0 1 0-2 8M20 4v6h-6"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
    back: '<path d="m13 5-7 7 7 7M6 12h14"/>',
    service: '<path d="m4 17 5-6 4 3 7-9m-6 0h6v6"/>',
    diagnostic: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
    region: '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="4" ry="8"/><path d="M4 12h16"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3"/>',
    insight: '<path d="M4 5h6l2 2 2-2h6v13h-6l-2 2-2-2H4zM12 7v13"/>',
    other: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  };
  const icon = (name) => '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24">' + icons[name] + '</svg>';
  document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const label = (value) =>
    String(value || '')
      .replaceAll('-', ' ')
      .replace(/^\p{L}/u, (c) => c.toUpperCase());
  const dates = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Muscat',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', day: 'numeric', month: 'short' });
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Muscat',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const services = {
    seo: 'SEO & local search',
    'google-ads': 'Google Ads',
    'meta-ads': 'Paid social',
    'social-media': 'Social media',
    content: 'Content / design / video',
    other: 'Other',
    strategy: 'Strategy',
    analytics: 'Analytics',
    consultation: 'Consultation',
  };
  const markets = {
    OM: 'Oman',
    AE: 'UAE',
    SA: 'Saudi Arabia',
    KW: 'Kuwait',
    BH: 'Bahrain',
    QA: 'Qatar',
    GCC: 'GCC',
    other: 'Other',
  };
  const groups = {
    template: ['Template', 'pages'],
    work: ['Work', 'work'],
    service: ['Service', 'service'],
    diagnostic: ['Growth check-up', 'diagnostic'],
    region: ['GCC guide', 'region'],
    insight: ['Insights', 'insight'],
    tool: ['Tool / Play', 'pages'],
    other: ['Source', 'other'],
  };
  function source(d) {
    const path = String(d.source_page || '');
    if (!/^\/(?:[a-z0-9-]+\/)*$/i.test(path)) return { kind: 'other', name: 'Source unknown', image: '' };
    const parts = path.split('/').filter(Boolean);
    if (parts[0] === 'ar') parts.shift();
    const [group, item] = parts;
    let kind = 'other',
      image = '',
      name = label(parts.at(-1)) || 'Home';
    if (group === 'templates') {
      kind = 'template';
      name = item ? item.split('-').map(label).join(' ') : 'Template gallery';
      if (item) image = '/desk/img/device-tpl-' + item + '-480.webp';
    } else if (group === 'growth-diagnostic') {
      kind = 'diagnostic';
      name = 'Growth check-up';
    } else if (group === 'work') {
      kind = 'work';
      name = item ? label(item) : 'Work portfolio';
      const images = {
        'showroom-staff-app': 'thumb-staff-app',
        'bella-oman-national-day': 'site-bella',
        foundry: 'thumb-foundry',
        noctiluca: 'thumb-noctiluca',
      };
      if (Object.hasOwn(images, item)) image = '/desk/img/' + images[item] + '.webp';
    } else if (group === 'blog' || group === 'resources') kind = 'insight';
    else if (group === 'gcc' || ['oman', 'uae', 'ksa', 'qatar', 'kuwait', 'bahrain'].includes(group)) kind = 'region';
    else if (group === 'services' || /(?:-oman|^seo-oman)$/.test(group || '')) kind = 'service';
    else if (['tools', 'games', 'lab'].includes(group)) kind = 'tool';
    return { kind, name, image };
  }
  function title(d) {
    const text = (d.subject || d.message || d.goal || services[d.service] || d.service || 'Project enquiry')
      .trim()
      .split(/[\r\n]/)[0];
    const letters = Array.from(text);
    return letters.length > 68 ? letters.slice(0, 65).join('').trimEnd() + '…' : text;
  }
  function art(s) {
    const fallback = icon(groups[s.kind][1]);
    return s.image ? '<img alt="" src="' + escape(s.image) + '">' + fallback : fallback;
  }
  const state = {
    filter: 'open',
    q: '',
    page: 1,
    selected: null,
    result: null,
    key: '',
    loading: false,
    error: '',
    demoRows: null,
    exporting: false,
  };
  let readRequest,
    inputTimer,
    toastTimer,
    editRecord,
    saving = false,
    listScroll = 0;
  const params = () => ({ filter: state.filter, q: state.q, page: state.page });
  const key = (p) => JSON.stringify([p.filter, p.q, p.page]);
  function toast(message) {
    $('toast').textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('toast').textContent = ''), 2700);
  }
  async function json(url, options = {}) {
    const signals = [AbortSignal.timeout(20000)];
    if (options.signal) signals.push(options.signal);
    const response = await fetch(url, { cache: 'no-store', ...options, signal: AbortSignal.any(signals) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'The inbox could not be read.');
    return data;
  }
  async function getPage(p, signal) {
    if (!demo)
      return json('/admin/inbox/?' + new URLSearchParams({ filter: p.filter, q: p.q, page: String(p.page) }), {
        signal,
      });
    if (!state.demoRows) state.demoRows = (await json('/admin/enquiries/?demo=1', { signal })).rows;
    const needle = p.q.toLowerCase();
    const filtered = state.demoRows.filter((r) => {
      const statuses = p.filter === 'open' ? open : p.filter === 'closed' ? closed : [p.filter];
      const values = Object.values(r.details).concat(source(r.details).name, label(r.details.service));
      return (
        (p.filter === 'all' || statuses.includes(r.status)) &&
        values.some((v) => String(v).toLowerCase().includes(needle))
      );
    });
    return {
      rows: filtered.slice((p.page - 1) * 25, p.page * 25),
      total: filtered.length,
      page: p.page,
      pageSize: 25,
      generatedAt: new Date().toISOString(),
    };
  }
  const selected = () => state.result?.rows.find((r) => r.id === state.selected);
  function row(r) {
    const d = r.details || {},
      s = source(d),
      date = new Date(r.created_at);
    const short =
      day.format(date) === day.format(new Date()) && date.getUTCFullYear() === new Date().getUTCFullYear()
        ? time.format(date)
        : day.format(date);
    return (
      '<button class="row" data-id="' +
      escape(r.id) +
      '" aria-pressed="' +
      (r.id === state.selected) +
      '"><span class="tile ' +
      s.kind +
      '">' +
      art(s) +
      '</span><span><b class="row-title" dir="auto">' +
      escape(title(d)) +
      '</b><span class="byline" dir="auto">' +
      escape([d.name, d.company].filter(Boolean).join(' · ') || 'Sender unknown') +
      '</span><span class="row-status"><i class="dot ' +
      escape(r.status) +
      '"></i><b>' +
      escape(label(r.status)) +
      '</b> / ' +
      escape(s.name === 'Source unknown' ? s.name : groups[s.kind][0]) +
      '</span></span><span class="time" title="' +
      dates.format(date) +
      '">' +
      short +
      '</span></button>'
    );
  }
  function contact(d, field) {
    const value = d[field];
    if (!value) return '';
    const safe = field === 'email' ? /^[^\s@?&#]+@[^\s@?&#]+$/.test(value) : /^[+\d\s().-]+$/.test(value);
    const href =
      field === 'email'
        ? 'mailto:' + encodeURIComponent(value).replace('%40', '@')
        : 'tel:' + value.replace(/[^+\d]/g, '');
    const text = safe
      ? '<a dir="ltr" href="' + escape(href) + '">' + escape(value) + '</a>'
      : '<bdi>' + escape(value) + '</bdi>';
    return (
      '<div class="recipient">' +
      text +
      '<button type="button" class="text-btn" data-copy="' +
      field +
      '">Copy ' +
      (field === 'phone' ? 'number' : 'email') +
      '</button></div>'
    );
  }
  function detail(r) {
    if (!r) return '<p class="empty">Select an enquiry to read its brief.</p>';
    const d = r.details || {},
      s = source(d),
      sourceName = groups[s.kind][0];
    const fields = [
      ['Service', services[d.service] || d.service],
      ['Target market', markets[d.market] || d.market],
      ['Language', { ar: 'العربية', en: 'English' }[d.language] || d.language],
      ['Preferred reply', d.reply],
      ['Budget', d.budget],
      ['Goal', d.goal],
      ['Website', d.website],
    ].filter(([, v]) => v);
    const visit = r.session_id
      ? '<a class="secondary" href="/admin/?view=journeys&amp;visit=' +
        encodeURIComponent(r.session_id) +
        (demo ? '&amp;demo=1' : '') +
        '">Consented journey</a>'
      : '';
    const path =
      d.source_page && s.name !== 'Source unknown' ? '<p>Referring page · ' + escape(d.source_page) + '</p>' : '';
    return (
      '<div class="record-top"><button id="back" aria-label="Back to results">' +
      icon('back') +
      '</button><span class="eyebrow">Enquiry / ' +
      escape(r.id.slice(-8)) +
      '</span><span class="pill"><i class="dot ' +
      escape(r.status) +
      '"></i>' +
      escape(label(r.status)) +
      '</span></div><div class="detail-body"><h2 dir="auto">' +
      escape(title(d)) +
      '</h2><p class="person" dir="auto">' +
      escape([d.name, d.company].filter(Boolean).join(' · ') || 'Sender unknown') +
      '</p><div class="art ' +
      s.kind +
      '"><div class="art-text"><small>' +
      sourceName +
      '</small><strong>' +
      escape(s.name) +
      '</strong></div><div class="art-image">' +
      art(s) +
      '</div></div><h3>Project brief</h3><p class="message" dir="auto">' +
      escape(d.message || 'No message supplied.') +
      '</p>' +
      (fields.length
        ? '<dl class="meta">' +
          fields.map(([k, v]) => '<div><dt>' + k + '</dt><dd dir="auto">' + escape(v) + '</dd></div>').join('') +
          '</dl>'
        : '') +
      contact(d, 'email') +
      contact(d, 'phone') +
      '<div class="actions"><button id="edit" class="primary">Update enquiry</button>' +
      visit +
      '</div>' +
      (r.notes
        ? '<details><summary>Private notes</summary><p dir="auto">' + escape(r.notes) + '</p></details>'
        : '') +
      '<details><summary>Receipt details</summary><p>Received · ' +
      dates.format(new Date(r.created_at)) +
      ' Muscat</p>' +
      path +
      '<p>Google Form mirror · ' +
      (r.sheet_delivery === 'accepted'
        ? 'HTTP accepted, sheet row unverified'
        : escape(label(r.sheet_delivery || 'unknown'))) +
      '</p><p>Receipt ID · ' +
      escape(r.id) +
      '</p></details></div>'
    );
  }
  function applyImages() {
    document.querySelectorAll('.tile img,.art-image img').forEach((img) => {
      function failed() {
        img.remove();
      }
      img.addEventListener('error', failed, { once: true });
      if (img.complete && img.naturalWidth === 0) failed();
    });
  }
  function render() {
    const r = state.result,
      active = selected();
    $('rows').setAttribute('aria-busy', String(state.loading));
    $('count').textContent = r
      ? r.total +
        ' ' +
        (state.filter === 'all' ? '' : state.filter + ' ') +
        (r.total === 1 ? 'enquiry' : 'enquiries') +
        (state.q ? ' matching your search' : '')
      : state.error
        ? 'Inbox unavailable'
        : 'Loading enquiries…';
    $('warning').hidden = !state.error;
    $('warning').textContent =
      r && state.error ? 'Refresh failed. Showing the last retrieved results. ' + state.error : state.error;
    const empty =
      state.error && !r
        ? 'Could not load the inbox. Use Refresh to try again.'
        : !r
          ? 'Loading enquiries…'
          : state.q
            ? 'No enquiries match this search.'
            : 'No enquiries in this view.';
    $('rows').innerHTML = r?.rows.length ? r.rows.map(row).join('') : '<p class="empty">' + empty + '</p>';
    $('detail').innerHTML = detail(active);
    $('paging').hidden = !r || r.total <= r.pageSize;
    if (r) {
      $('page-label').textContent = 'Page ' + r.page + ' of ' + Math.max(1, Math.ceil(r.total / r.pageSize));
      $('prev').disabled = state.loading || r.page === 1;
      $('next').disabled = state.loading || r.page * r.pageSize >= r.total;
    }
    $('fresh').textContent = r ? 'Retrieved ' + dates.format(new Date(r.generatedAt)) + ' · Muscat' : '';
    $('export').disabled = state.loading || !!state.error || !r?.total || state.exporting;
    $('refresh').disabled = state.loading;
    document
      .querySelectorAll('[data-filter]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    $('status-filter').value = ['all', 'open', 'closed'].includes(state.filter) ? '' : state.filter;
    $('status-filter').classList.toggle('has-filter', !!$('status-filter').value);
    if (!active) document.body.classList.remove('reading');
    applyImages();
  }
  async function load() {
    readRequest?.abort();
    const request = new AbortController();
    readRequest = request;
    const p = params(),
      queryKey = key(p),
      changed = state.key !== queryKey;
    if (changed) {
      state.result = null;
      state.key = queryKey;
    }
    state.loading = true;
    state.error = '';
    render();
    try {
      const data = await getPage(p, request.signal);
      if (readRequest !== request) return;
      const lastPage = Math.max(1, Math.ceil(data.total / data.pageSize));
      if (p.page > lastPage) {
        state.page = lastPage;
        return load();
      }
      state.result = data;
      if (!data.rows.some((r) => r.id === state.selected)) {
        if (document.body.classList.contains('reading')) back();
        state.selected = data.rows[0]?.id || null;
      }
    } catch (error) {
      if (readRequest !== request) return;
      state.error = error.message || 'Connection unavailable.';
    } finally {
      if (readRequest === request) {
        state.loading = false;
        render();
      }
    }
  }
  function changeFilter(filter) {
    clearTimeout(inputTimer);
    state.filter = filter;
    state.q = $('search').value.trim();
    state.page = 1;
    state.selected = null;
    load();
  }
  $('search').addEventListener('input', () => {
    clearTimeout(inputTimer);
    readRequest?.abort();
    readRequest = null;
    state.q = $('search').value.trim();
    state.page = 1;
    state.selected = null;
    state.result = null;
    state.loading = true;
    state.error = '';
    render();
    inputTimer = setTimeout(load, 180);
  });
  document.querySelector('.filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (b) changeFilter(b.dataset.filter);
  });
  $('status-filter').addEventListener('change', () => changeFilter($('status-filter').value || 'all'));
  $('prev').onclick = () => {
    state.page--;
    load();
  };
  $('next').onclick = () => {
    state.page++;
    load();
  };
  $('refresh').onclick = load;
  function returnToList() {
    document.body.classList.remove('reading');
    document.querySelector('.row[aria-pressed=true]')?.focus({ preventScroll: true });
    window.scrollTo(0, listScroll);
  }
  $('rows').addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    state.selected = b.dataset.id;
    document.querySelectorAll('.row').forEach((item) => item.setAttribute('aria-pressed', String(item === b)));
    $('detail').innerHTML = detail(selected());
    applyImages();
    if (phone.matches) {
      listScroll = scrollY;
      history.pushState({ inboxDetail: true }, '');
      document.body.classList.add('reading');
      window.scrollTo(0, 0);
      $('back').focus({ preventScroll: true });
    }
  });
  window.addEventListener('popstate', () => {
    if (history.state?.inboxDetail && phone.matches && selected()) {
      document.body.classList.add('reading');
      $('back')?.focus();
    } else returnToList();
  });
  function back() {
    if (history.state?.inboxDetail) history.back();
    else returnToList();
  }
  $('detail').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'back') {
      back();
      return;
    }
    const r = selected();
    if (!r) return;
    if (b.dataset.copy) {
      try {
        await navigator.clipboard.writeText(r.details[b.dataset.copy]);
        toast('Contact copied.');
      } catch {
        toast('Select the contact to copy it.');
      }
      return;
    }
    if (b.id === 'edit') {
      editRecord = r;
      $('edit-person').textContent = r.details.name || title(r.details);
      $('edit-status').value = r.status;
      $('notes').value = r.notes || '';
      $('edit-error').textContent = '';
      $('editor').showModal();
    }
  });
  const dirty = () =>
    editRecord && ($('notes').value !== (editRecord.notes || '') || $('edit-status').value !== editRecord.status);
  window.addEventListener('beforeunload', (e) => {
    if (dirty()) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  $('cancel-edit').onclick = () => $('editor').close();
  $('editor').addEventListener('cancel', (e) => {
    if (saving || dirty()) e.preventDefault();
  });
  $('editor').addEventListener('close', () => {
    editRecord = null;
    $('edit')?.focus({ preventScroll: true });
  });
  $('edit-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!editRecord || saving) return;
    const r = editRecord,
      status = $('edit-status').value,
      notes = $('notes').value;
    saving = true;
    $('save-edit').disabled = true;
    $('cancel-edit').disabled = true;
    $('edit-error').textContent = '';
    try {
      if (demo) {
        Object.assign(r, { status, notes, updated_at: new Date().toISOString() });
      } else {
        const saved = await json('/admin/enquiries/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: r.id, status, notes, expectedUpdatedAt: r.updated_at }),
        });
        Object.assign(r, saved.rows[0]);
      }
      $('editor').close();
      await load();
      toast(demo ? 'Saved in this preview session.' : 'Enquiry updated.');
    } catch (error) {
      $('edit-error').textContent = error.message;
    } finally {
      saving = false;
      $('save-edit').disabled = false;
      $('cancel-edit').disabled = false;
    }
  });
  function closeMenu() {
    $('sidebar').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
  }
  $('menu').onclick = () => {
    const v = $('sidebar').classList.toggle('open');
    $('menu').setAttribute('aria-expanded', String(v));
    if (v) $('sidebar').querySelector('nav a').focus();
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#menu,#sidebar')) closeMenu();
  });
  document.querySelector('.active').onclick = (e) => {
    e.preventDefault();
    closeMenu();
    if (document.body.classList.contains('reading')) back();
    else $('search').focus();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || $('editor').open) return;
    if ($('sidebar').classList.contains('open')) {
      closeMenu();
      $('menu').focus();
    } else if (document.body.classList.contains('reading')) back();
  });
  $('theme').onclick = () => {
    const root = document.documentElement,
      dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try {
      localStorage.setItem('admin-theme', root.dataset.theme);
    } catch {}
  };
  function csvCell(v) {
    let text = String(v ?? '');
    if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  }
  $('export').onclick = async () => {
    if (!state.result || state.exporting) return;
    const p = params(),
      total = state.result.total,
      size = state.result.pageSize;
    state.exporting = true;
    $('export').disabled = true;
    $('export').textContent = 'Preparing export…';
    try {
      const records = new Map();
      for (let page = 1; page <= Math.ceil(total / size); page++) {
        const batch = await getPage({ ...p, page });
        if (batch.total !== total) throw new Error('Results changed during export. Refresh and try again.');
        batch.rows.forEach((r) => records.set(r.id, r));
      }
      if (records.size !== total) throw new Error('Results changed during export. Refresh and try again.');
      const fields = [
        'id',
        'created_at',
        'status',
        'notes',
        'sheet_delivery',
        'updated_at',
        'name',
        'subject',
        'company',
        'email',
        'phone',
        'service',
        'budget',
        'message',
        'website',
        'goal',
        'reply',
        'language',
        'market',
        'source_page',
      ];
      const lines = [fields, ...Array.from(records.values(), (r) => fields.map((k) => r[k] ?? r.details?.[k]))];
      const csv = '\ufeff' + lines.map((line) => line.map(csvCell).join(',')).join('\r\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'portfolio-enquiries-' + p.filter + '.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      toast(error.message);
    } finally {
      state.exporting = false;
      $('export').disabled = state.loading || !!state.error || !state.result?.total;
      $('export').textContent = 'Export matching enquiries';
    }
  };
  load();
  setInterval(() => {
    if (
      !document.hidden &&
      !state.loading &&
      !state.exporting &&
      !$('editor').open &&
      !document.body.classList.contains('reading') &&
      !document.activeElement?.closest('input,textarea,select,button,a,summary') &&
      !$('detail').querySelector('details[open]')
    )
      load();
  }, 30000);
})();
