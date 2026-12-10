(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const followups = document.body.dataset.view === 'followups';
  const phone = matchMedia('(max-width:735px)');
  const open = ['new', 'read', 'contacted', 'qualified'];
  const closed = ['won', 'lost', 'spam'];
  const icons = {
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5v5.8l3.5 2"/>',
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
    content: 'Design or video · legacy',
    other: 'Unspecified / legacy',
    websites: 'Website',
    apps: 'Apps & internal tools',
    creative: 'Design & content',
    video: 'Video & reels',
    ai: 'AI & automation',
    'other-project': 'Other project',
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
    const verified = d.source_id && Object.hasOwn(groups, d.source_type);
    const path = String(verified ? d.source_path : d.source_page || '');
    if (!/^\/(?:[a-z0-9-]+\/)*(?:#[a-z0-9-]+)?$/i.test(path))
      return { kind: 'other', name: 'Source unknown', image: '' };
    const parts = path.split('#')[0].split('/').filter(Boolean);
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
    if (verified) {
      kind = d.source_type;
      name = d.source_name;
      if (kind === 'work' && d.source_id === 'kanakku') image = '/desk/img/kanakku-app.webp';
      if (kind === 'work' && d.source_id === 'showroom-staff-app') image = '/desk/img/thumb-staff-app.webp';
    }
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
    filter: followups ? 'due' : 'open',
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
  const muscatDay = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Muscat',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const today = () => muscatDay.format(new Date());
  const dueGroup = (date) => (date < today() ? 'Overdue' : date === today() ? 'Today' : 'Upcoming');
  const dueDate = (value) => day.format(new Date(value + 'T12:00:00+04:00'));
  const demoKey = 'portfolio-enquiries-demo-v3';
  async function demoRecords(signal) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(demoKey));
      if (saved?.day === today() && Array.isArray(saved.rows)) return saved.rows;
    } catch {}
    return (await json('/admin/enquiries/?demo=1', { signal })).rows;
  }
  async function getPage(p, signal) {
    if (!demo)
      return json('/admin/inbox/?' + new URLSearchParams({ filter: p.filter, q: p.q, page: String(p.page) }), {
        signal,
      });
    if (!state.demoRows) state.demoRows = await demoRecords(signal);
    const needle = p.q.toLowerCase();
    const filtered = state.demoRows.filter((r) => {
      const values = Object.values(r.details).concat(source(r.details).name, label(r.details.service));
      if (followups) values.push(r.next_action || '');
      if (!values.some((v) => String(v).toLowerCase().includes(needle))) return false;
      if (followups) {
        if (!r.due_on || !open.includes(r.status)) return false;
        const group = dueGroup(r.due_on).toLowerCase();
        return p.filter === 'scheduled' || group === p.filter || (p.filter === 'due' && group !== 'upcoming');
      }
      if (p.filter === 'needs-reply') return ['new', 'read'].includes(r.status) && !r.first_replied_at;
      const statuses = p.filter === 'open' ? open : p.filter === 'closed' ? closed : [p.filter];
      return p.filter === 'all' || statuses.includes(r.status);
    });
    if (followups)
      filtered.sort(
        (a, b) =>
          a.due_on.localeCompare(b.due_on) || b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id),
      );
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
    const end = followups
      ? calendar(r.due_on)
      : '<span class="time" title="' + dates.format(date) + '">' + short + '</span>';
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
      escape(followups ? r.next_action : title(d)) +
      '</b><span class="byline" dir="auto">' +
      escape([d.name, followups ? title(d) : d.company].filter(Boolean).join(' · ') || 'Sender unknown') +
      '</span><span class="row-status"><i class="dot ' +
      escape(r.status) +
      '"></i><b>' +
      escape(label(r.status)) +
      '</b> / ' +
      escape(s.name === 'Source unknown' ? s.name : groups[s.kind][0]) +
      '</span>' +
      (followups ? '' : dueChip(r.due_on)) +
      '</span>' +
      end +
      '</button>'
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
  function dueChip(date) {
    if (!date) return '';
    const group = dueGroup(date);
    return '<span class="due-chip ' + group.toLowerCase() + '">' + group + ' · ' + escape(dueDate(date)) + '</span>';
  }
  function calendar(date) {
    if (!date) return '';
    const group = dueGroup(date);
    const [number, month] = dueDate(date).split(' ');
    return `<time datetime="${escape(date)}" class="calendar ${group.toLowerCase()}" title="${escape(date)} · Muscat"><b>${group}</b><span><strong>${escape(number)}</strong> ${escape(month)}</span></time>`;
  }
  function followupCard(r) {
    const scheduled = !!r.due_on;
    const controls = open.includes(r.status)
      ? `<div class="plan-controls"><button class="text-btn" data-action="schedule">${scheduled ? 'Reschedule' : 'Plan follow-up'}</button>${scheduled ? '<button class="text-btn" data-action="complete">Complete</button>' : ''}</div>`
      : '';
    return `<section class="next-step"><div class="plan-title"><span>${icon('clock')} Next action</span>${dueChip(r.due_on)}</div><p dir="auto">${escape(r.next_action || 'Unscheduled')}</p>${controls}</section>`;
  }
  function detail(r) {
    if (!r) return '<p class="empty">Select an enquiry to read its brief.</p>';
    const d = r.details || {},
      s = source(d),
      sourceName = groups[s.kind][0];
    const fields = [
      ['Service', d.service_name || services[d.service] || d.service],
      [
        'Original service mix',
        d.service_mix
          ?.split(',')
          .map((id) => services[id] || id)
          .join(', '),
      ],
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
    const path = d.source_page ? '<p>Referring page · ' + escape(d.source_page) + '</p>' : '';
    const origin =
      d.source_id && /^\/(?:[a-z0-9-]+\/)+(?:#[a-z0-9-]+)?$/.test(d.source_path)
        ? '<p>' +
          (d.source_basis === 'handoff' ? 'Brief started from' : 'Source from referrer') +
          ' · <a href="' +
          escape(d.source_path) +
          '">' +
          escape(s.name) +
          '</a></p>'
        : d.source_type === 'unknown' && d.source_page
          ? '<p>Source item · Unassigned</p>'
          : '';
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
      '</p>' +
      followupCard(r) +
      '<div class="art ' +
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
      '<div class="reply-meta">' +
      (r.first_replied_at
        ? 'First reply · ' + escape(dates.format(new Date(r.first_replied_at))) + ' Muscat'
        : 'No reply on record') +
      '</div>' +
      '<div class="actions"><button class="primary" data-action="reply">Record reply</button><button id="edit" class="secondary" data-action="update">Status &amp; note</button>' +
      visit +
      '</div><details class="activity-history"><summary>Activity history</summary><div class="timeline" aria-live="polite"></div></details>' +
      '<details><summary>Receipt details</summary><p>Received · ' +
      dates.format(new Date(r.created_at)) +
      ' Muscat</p>' +
      origin +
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
    const names = {
      due: 'follow-ups due',
      overdue: 'overdue follow-ups',
      today: 'follow-ups due today',
      upcoming: 'upcoming follow-ups',
      scheduled: 'scheduled follow-ups',
      'needs-reply': 'awaiting a first reply',
    };
    const countLabel = r
      ? names[state.filter] ||
        (state.filter === 'all' ? '' : state.filter + ' ') + (r.total === 1 ? 'enquiry' : 'enquiries')
      : '';
    $('count').textContent = r
      ? r.total +
        ' ' +
        (r.total === 1 ? countLabel.replace('follow-ups', 'follow-up') : countLabel) +
        (state.q ? ' matching your search' : '') +
        (followups ? ' · Muscat time' : '')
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
            : followups
              ? 'No follow-ups in this view.'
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
    $('status-filter').value = ['all', 'open', 'closed', 'needs-reply'].includes(state.filter) ? '' : state.filter;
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
    if (b.dataset.action) openEditor(b.dataset.action, r, b);
    if (b.hasAttribute('data-history-more')) await showHistory(b.closest('.timeline'), r, b.dataset.historyMore);
  });

  function eventItem(entry) {
    const c = entry.changes,
      lines = [];
    if (c.channel) lines.push('Reply via ' + c.channel + ' · sent ' + dates.format(new Date(c.sent_at)) + ' Muscat');
    if (c.status_to) lines.push(label(c.status_from) + ' → ' + label(c.status_to));
    if (c.next_action)
      lines.push(
        (c.previous_due ? 'Rescheduled' : 'Scheduled') +
          ' · ' +
          c.next_action +
          ' · ' +
          c.due_on +
          (c.previous_due ? ' (previously ' + c.previous_due + ')' : ''),
      );
    if (c.completed_action) lines.push('Completed · ' + c.completed_action);
    if (c.cleared_action) lines.push('Follow-up closed · ' + c.cleared_action);
    if (c.note) lines.push(c.note);
    if ('legacy_note' in c) lines.push(c.legacy_note);
    if ('edited_note' in c) lines.push(c.edited_note || 'Previous note cleared');
    const tag =
      'legacy_note' in c
        ? 'Legacy note · date unknown'
        : (c.note ? 'Private note · ' : '') + dates.format(new Date(entry.recorded_at)) + ' Muscat';
    return `<li><time>${escape(tag)}</time>${lines.map((line) => '<p dir="auto">' + escape(line) + '</p>').join('')}</li>`;
  }
  async function showHistory(container, r, before = '') {
    if (!container || container.dataset.busy) return;
    container.dataset.busy = '1';
    const toggle = container.querySelector('[data-history-more]');
    if (toggle) toggle.disabled = true;
    if (!before) container.innerHTML = '<p>Loading activity…</p>';
    try {
      const history = demo
        ? { rows: r.history || [], next: null }
        : await json('/admin/workflow/?' + new URLSearchParams({ id: r.id, ...(before ? { before } : {}) }));
      if (!container.isConnected) return;
      if (!before) container.innerHTML = '<ol></ol>';
      container.querySelectorAll('button,.history-error').forEach((el) => el.remove());
      const list = container.querySelector('ol');
      list.insertAdjacentHTML('beforeend', history.rows.map(eventItem).join(''));
      if (history.next)
        container.insertAdjacentHTML(
          'beforeend',
          '<button class="text-btn" data-history-more="' + escape(history.next) + '">Earlier activity</button>',
        );
      else
        list.insertAdjacentHTML(
          'beforeend',
          '<li><time>' + escape(dates.format(new Date(r.created_at))) + ' Muscat</time><p>Enquiry received</p></li>',
        );
      container.dataset.loaded = '1';
    } catch {
      if (!before) container.innerHTML = '';
      container.querySelector('.history-error')?.remove();
      container.insertAdjacentHTML('beforeend', '<p class="history-error">Activity could not be loaded.</p>');
      if (toggle) toggle.disabled = false;
      else container.insertAdjacentHTML('beforeend', '<button class="text-btn" data-history-more="">Retry</button>');
    } finally {
      delete container.dataset.busy;
    }
  }
  $('detail').addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!target.matches('.activity-history') || !target.open) return;
      const timeline = target.querySelector('.timeline');
      if (!timeline.dataset.loaded) showHistory(timeline, selected());
    },
    true,
  );

  let editKind, opener, requestId, lastPayload, baseline;
  function actionValues() {
    if (editKind === 'schedule')
      return { kind: editKind, action: $('next-action').value.trim(), due_on: $('due-on').value };
    if (editKind === 'reply') {
      const local = $('sent-at').value;
      return {
        kind: editKind,
        channel: $('reply-channel').value,
        sent_at: local ? new Date(local + '+04:00').toISOString() : null,
      };
    }
    if (editKind === 'complete') return { kind: editKind };
    return { kind: 'update', status: $('edit-status').value, note: $('notes').value.trim() };
  }
  function openEditor(kind, r, button) {
    editRecord = r;
    editKind = kind;
    opener = button;
    requestId = crypto.randomUUID();
    lastPayload = '';
    $('edit-form').reset();
    $('edit-status').value = r.status;
    $('next-action').value = r.next_action || '';
    $('due-on').value = r.due_on || today();
    const channel = r.details.reply === 'A call' ? 'Phone' : r.details.reply;
    $('reply-channel').value = ['Email', 'WhatsApp', 'Phone'].includes(channel) ? channel : 'Other';
    const fields = {
      update: ['status-field', 'note-field'],
      schedule: ['action-field', 'date-field'],
      reply: ['channel-field', 'sent-field'],
      complete: [],
    };
    for (const id of Object.values(fields).flat()) {
      const field = $(id),
        enabled = fields[kind].includes(id);
      field.hidden = !enabled;
      field.querySelector('input,select,textarea').disabled = !enabled;
    }
    $('next-action').required = kind === 'schedule';
    $('due-on').required = kind === 'schedule';
    $('editor-title').textContent = {
      update: 'Status & note',
      schedule: r.due_on ? 'Reschedule follow-up' : 'Plan follow-up',
      reply: 'Record a reply',
      complete: 'Complete follow-up',
    }[kind];
    $('save-edit').textContent = {
      update: 'Save changes',
      schedule: 'Save follow-up',
      reply: 'Log reply',
      complete: 'Mark complete',
    }[kind];
    $('dialog-hint').textContent =
      kind === 'reply' ? 'Record a reply you already sent.' : kind === 'complete' ? r.next_action : '';
    $('edit-person').textContent = r.details.name || title(r.details);
    $('edit-error').textContent = '';
    baseline = JSON.stringify(actionValues());
    $('editor').showModal();
  }
  const dirty = () => editRecord && JSON.stringify(actionValues()) !== baseline;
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
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });

  function applyDemo(r, a) {
    const now = new Date().toISOString(),
      c = {};
    let status = r.status;
    if (a.kind === 'schedule') {
      if (!a.action || !a.due_on) throw new Error('Enter a next action and a date.');
      if (r.next_action !== a.action || r.due_on !== a.due_on) {
        Object.assign(c, { next_action: a.action, due_on: a.due_on, previous_due: r.due_on });
        r.next_action = a.action;
        r.due_on = a.due_on;
      }
    } else if (a.kind === 'complete') {
      c.completed_action = r.next_action;
      r.next_action = null;
      r.due_on = null;
    } else if (a.kind === 'reply') {
      const sent = a.sent_at || now;
      if (Date.parse(sent) < Date.parse(r.created_at) || Date.parse(sent) > Date.now())
        throw new Error('The reply time must be between receipt and now.');
      Object.assign(c, { channel: a.channel, sent_at: sent });
      if (!r.first_replied_at || Date.parse(sent) < Date.parse(r.first_replied_at)) r.first_replied_at = sent;
      if (['new', 'read'].includes(r.status)) status = 'contacted';
    } else {
      status = a.status;
      if (a.note) {
        c.note = a.note;
        r.notes = a.note;
      }
    }
    if (status !== r.status) {
      c.status_from = r.status;
      c.status_to = status;
      r.status = status;
      if (closed.includes(status) && r.due_on) {
        c.cleared_action = r.next_action;
        r.next_action = null;
        r.due_on = null;
      }
    }
    if (!Object.keys(c).length) throw new Error('Make a change before saving.');
    r.updated_at = now;
    (r.history ||= []).unshift({ recorded_at: now, changes: c });
    try {
      sessionStorage.setItem(demoKey, JSON.stringify({ day: today(), rows: state.demoRows }));
    } catch {}
  }
  $('edit-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!editRecord || saving) return;
    const r = editRecord,
      action = actionValues(),
      payload = JSON.stringify(action);
    if (lastPayload && lastPayload !== payload) requestId = crypto.randomUUID();
    lastPayload = payload;
    saving = true;
    $('save-edit').disabled = true;
    $('cancel-edit').disabled = true;
    $('edit-error').textContent = '';
    try {
      if (demo) applyDemo(r, action);
      else {
        const result = await json('/admin/workflow/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: r.id, requestId, expectedUpdatedAt: r.updated_at, action }),
        });
        Object.assign(r, result.row);
      }
      const savedAction = editKind;
      $('editor').close();
      await load();
      const onBrief = state.selected === r.id && (!phone.matches || document.body.classList.contains('reading'));
      const focusTarget = onBrief
        ? document.querySelector('#detail [data-action="' + savedAction + '"]') ||
          document.querySelector('#detail [data-action]')
        : document.querySelector('.row[aria-pressed=true]') ||
          document.querySelector('[data-filter][aria-pressed=true]');
      focusTarget?.focus({ preventScroll: true });
      toast(demo ? 'Saved in this preview.' : 'Activity saved.');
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
        'next_action',
        'due_on',
        'first_replied_at',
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
        'source_type',
        'source_id',
        'source_name',
        'source_path',
        'source_basis',
        'service_name',
        'service_mix',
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
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      state.demoRows = null;
      load();
    }
  });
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
