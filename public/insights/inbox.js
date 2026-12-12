(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const followups = document.body.dataset.view === 'followups';
  const phone = matchMedia('(max-width:735px)');
  const open = ['new', 'read', 'contacted', 'qualified'];
  const closed = ['won', 'lost', 'spam'];
  const { icon, quoteValue, quoteDate, sortQuotes } = window.portfolioWorkspace;
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const label = (value) =>
    String(value || '')
      .replaceAll('-', ' ')
      .replace(/^\p{L}/u, (c) => c.toUpperCase());
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', day: 'numeric', month: 'short' });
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
    manual: ['Enquiry channel', 'inbox'],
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
    if (d.source_type === 'manual') return {kind:'manual', name:d.source_name || 'Manual entry', image:''};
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
    const fallback = icon(s.kind === 'manual' ? s.name : groups[s.kind][1]);
    return s.image ? '<img alt="" src="' + escape(s.image) + '">' + fallback : fallback;
  }
  const address = new URLSearchParams(location.search);
  let receipt = !followups ? address.get('receipt') : null;
  let openLinkedReceipt = Boolean(receipt);
  const scope =
    !followups && (address.has('source') || address.has('report'))
      ? {
          ...(address.has('source') ? { source: address.get('source') } : { report: address.get('report') }),
          days: address.get('days') || '28',
          through:
            address.get('through') ||
            new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Muscat' }).format(new Date()),
        }
      : null;
  const state = {
    filter: followups ? 'due' : (scope || receipt) ? 'all' : ['needs-reply','quotes','due'].includes(address.get('filter')) ? address.get('filter') : 'open',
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
  let stepRequest;
  let readRequest,
    inputTimer,
    toastTimer,
    editRecord,
    saving = false,
    listScroll = 0;
  const params = () => ({ ...(receipt ? { receipt } : {}), filter: state.filter, q: state.q, page: state.page });
  const key = (p) => JSON.stringify([p.filter, p.q, p.page, p.receipt]);
  function toast(message) {
    $('toast').textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('toast').textContent = ''), 2700);
  }
  async function json(url, options = {}) {
    const signals = [AbortSignal.timeout(20000)];
    if (options.signal) signals.push(options.signal);
    const response = await fetch(url, { cache: 'no-store', ...options, signal: AbortSignal.any(signals) });
    if (!demo && response.status === 401) location.reload();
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
      return json(
        '/admin/inbox/?' + new URLSearchParams({ ...scope, ...p, page: String(p.page) }),
        {
          signal,
        },
      );
    if (!state.demoRows) state.demoRows = await demoRecords(signal);
    const needle = p.q.toLowerCase();
    const filtered = state.demoRows.filter((r) => {
      if (p.receipt && r.id !== p.receipt) return false;
      if (scope && !window.portfolioWorkspace.matchesDemoScope(r, scope)) return false;
      const values = Object.values(r.details).concat(r.id, source(r.details).name, label(r.details.service));
      if (followups) values.push(r.next_action || '');
      if (!values.some((v) => String(v).toLowerCase().includes(needle))) return false;
      if (followups) {
        if (!r.due_on || !open.includes(r.status)) return false;
        const group = dueGroup(r.due_on).toLowerCase();
        return p.filter === 'scheduled' || group === p.filter || (p.filter === 'due' && group !== 'upcoming');
      }
      if (['due', 'overdue', 'today', 'upcoming', 'scheduled'].includes(p.filter)) {
        if (!r.due_on || !open.includes(r.status)) return false;
        const group = dueGroup(r.due_on).toLowerCase();
        return p.filter === 'scheduled' || group === p.filter || (p.filter === 'due' && group !== 'upcoming');
      }
      if (p.filter === 'quotes') return r.quote_sent_on && open.includes(r.status);
      if (p.filter === 'needs-reply') return ['new', 'read'].includes(r.status) && !r.first_replied_at;
      const statuses = p.filter === 'open' ? open : p.filter === 'closed' ? closed : [p.filter];
      return p.filter === 'all' || statuses.includes(r.status);
    });
    if (p.filter === 'quotes') filtered.sort(sortQuotes);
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
  // The enquiry slip: source block (colour + service glyph + code), title and stage,
  // an optional template/work thumbnail, and a stub with the reply clock and the value.
  const code = window.enquiryCode || { serviceGlyphs: {}, stages: {}, clockBands: { fresh: 60, cooling: 1440 } };
  const sourceCodes = { template: 'TPL', service: 'SRV', work: 'WRK', diagnostic: 'CHK', region: 'GCC', insight: 'ART', tool: 'TOOL', manual: 'LOG', other: 'WEB' };
  const glyph = (service) => (code.serviceGlyphs[service] || code.serviceGlyphs.other || ['', 'M4 1h11l5 5v17H4z'])[1];
  function stageOf(r) {
    const known = code.stages[r.status] || { stage: 'New', step: 1 };
    return r.quote_sent_on && known.step > 0 && known.step < 3 ? { stage: 'Quoted', step: 3 } : known;
  }
  function waited(minutes) {
    const m = Math.max(0, Math.floor(minutes));
    if (m < 60) return m + ' min';
    if (m < 1440) return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm';
    return Math.floor(m / 1440) + 'd ' + Math.floor((m % 1440) / 60) + 'h';
  }
  // Reply tracking: four steps, the current one highlighted. Replied is the step owners check most.
  function replyTrack(r) {
    const stamp = (value) => escape(window.portfolioFormat.stamp(value));
    const closed = ['won', 'lost', 'spam'].includes(r.status);
    const replied = Boolean(r.first_replied_at) || ['contacted', 'qualified', 'won', 'lost'].includes(r.status);
    const quoted = Boolean(r.quote_sent_on);
    const step = (state, name, text) =>
      '<li class="' + state + '"><span class="track-dot" aria-hidden="true"></span><b>' + name + '</b><small>' + text + '</small></li>';
    const waiting = (Date.now() - new Date(r.created_at)) / 60000;
    const replyText = r.first_replied_at
      ? stamp(r.first_replied_at) + ' · after ' + waited((new Date(r.first_replied_at) - new Date(r.created_at)) / 60000)
      : replied ? 'Marked as contacted' : closed ? 'Closed without a reply' : 'Not yet · waiting ' + waited(waiting);
    const quoteText = quoted
      ? escape([r.quote_currency, r.quote_amount != null ? Number(r.quote_amount).toLocaleString('en') : ''].filter(Boolean).join(' ') || 'Sent') + ' · ' + escape(r.quote_sent_on)
      : 'No quote yet';
    const outcome = r.status === 'won' ? 'Won' : r.status === 'lost' ? 'Lost' : r.status === 'spam' ? 'Spam' : 'Open';
    return (
      '<ol class="reply-track" aria-label="Reply tracking">' +
      step('done', 'Received', stamp(r.created_at)) +
      step(replied ? 'done' : closed ? 'skip' : 'now', replied ? 'Replied' : 'Not replied', replyText) +
      step(quoted ? 'done' : replied && !closed ? 'now' : 'todo', 'Quoted', quoteText) +
      step(closed ? 'done ' + r.status : 'todo', 'Decision', outcome) +
      '</ol>'
    );
  }
  function slipClock(r) {
    if (['new', 'read'].includes(r.status) && !r.first_replied_at) {
      const minutes = (Date.now() - new Date(r.created_at)) / 60000;
      const band = minutes < code.clockBands.fresh ? 'fresh' : minutes < code.clockBands.cooling ? 'cooling' : 'late';
      return { band, text: waited(minutes), title: 'Waiting for a first reply' };
    }
    if (r.due_on && open.includes(r.status)) {
      const group = dueGroup(r.due_on);
      const days = Math.round((new Date(today() + 'T12:00:00Z') - new Date(r.due_on + 'T12:00:00Z')) / 864e5);
      return group === 'Overdue'
        ? { band: 'late', text: 'Late ' + days + 'd', title: 'Follow-up was due ' + dueDate(r.due_on) }
        : group === 'Today'
          ? { band: 'due', text: 'Due today', title: 'Follow-up due today' }
          : { band: 'calm', text: 'Next ' + dueDate(r.due_on), title: 'Next follow-up' };
    }
    const date = new Date(r.created_at);
    const text = day.format(date) === day.format(new Date()) ? window.portfolioFormat.time(date) : day.format(date);
    return { band: 'calm', text, title: 'Received ' + window.portfolioFormat.stamp(date) };
  }
  function slipValue(r, d) {
    if (r.quote_sent_on && r.quote_amount != null) {
      const amount = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(r.quote_amount);
      return { big: amount, note: (r.quote_currency || '') + ' quoted' };
    }
    const budget = String(d.budget || '').trim();
    if (budget) {
      const top = budget.match(/[\d.,]+(?:\s*[kK])?(?!.*\d)/);
      const currency = budget.match(/\b[A-Z]{3}\b/);
      return top
        ? { big: top[0].replace(/\s+/g, ''), note: (currency ? currency[0] + ' ' : '') + 'budget', title: budget }
        : { big: '·', note: budget.slice(0, 24), title: budget };
    }
    return { big: '—', note: 'No budget' };
  }
  function row(r) {
    const d = r.details || {},
      s = source(d),
      stage = stageOf(r),
      clock = slipClock(r),
      value = slipValue(r, d);
    const group = groups[s.kind][0];
    const from = s.kind === 'manual' || s.name === 'Source unknown' || s.name === group ? s.name : group;
    const money = value.big !== '—' && value.big !== '·' ? value.note.replace(/ (budget|quoted)$/, '') + ' ' + value.big : '';
    const who = [d.name || 'Sender unknown', followups ? title(d) : from, money].filter(Boolean).join(' · ');
    return (
      '<button class="row card src-' + s.kind + '" data-id="' + escape(r.id) + '" aria-pressed="' + (r.id === state.selected) + '">' +
      '<span class="card-icon" aria-hidden="true">' + escape(group.slice(0, 1)) + '</span>' +
      '<span class="card-body"><b class="row-title" dir="auto">' + escape(followups ? r.next_action : title(d)) + '</b>' +
      '<span class="byline" dir="auto">' + escape(who) + '</span>' +
      '<span class="card-stage" data-step="' + stage.step + '">' + escape(stage.stage) + (r.status === 'spam' ? '' : '<span class="sr"> · ' + escape(label(r.status)) + '</span>') + '</span></span>' +
      '<span class="card-tag" data-band="' + clock.band + '" title="' + escape(clock.title) + '">' + escape(clock.text) + '</span>' +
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
  function followupCard(r) {
    const scheduled = !!r.due_on;
    const controls = open.includes(r.status)
      ? `<div class="plan-controls"><button class="text-btn" data-action="schedule">${scheduled ? 'Reschedule' : 'Plan follow-up'}</button>${scheduled ? '<button class="text-btn" data-action="complete">Complete</button>' : ''}</div>`
      : '';
    return `<section class="next-step"><div class="plan-title"><span>${icon('clock')} Next action</span>${dueChip(r.due_on)}</div><p dir="auto">${escape(r.next_action || 'Unscheduled')}</p>${controls}</section>`;
  }
  function quoteCard(r) {
    const editable = open.includes(r.status);
    if (!editable && !r.quote_sent_on) return '';
    const amount = r.quote_sent_on ? '<strong>' + escape(quoteValue(r)) + '</strong><small>Sent ' + escape(quoteDate(r.quote_sent_on)) + '</small>' : '';
    const button = editable ? '<button type="button" class="text-btn" data-action="quote">' + (amount ? 'Edit quote' : 'Record quote') + '</button>' : '';
    return '<section class="enquiry-quote" aria-label="Quote"><div><span>Quote</span>' + amount + '</div>' + button + '</section>';
  }
  function briefControls(id) {
    const result = state.result;
    if (receipt || !result || result.total < 2) return '';
    const index = result.rows.findIndex(row => row.id === id);
    if (index < 0) return '';
    const position = (result.page - 1) * result.pageSize + index + 1;
    return `<div class="brief-controls" role="group" aria-label="Browse matching enquiries">
      <button type="button" data-step="-1" aria-label="Previous enquiry" ${position === 1 ? 'disabled' : ''}><i aria-hidden="true" data-ui-arrow="left"></i></button>
      <span>${position} of ${result.total}</span>
      <button type="button" data-step="1" aria-label="Next enquiry" ${position >= result.total ? 'disabled' : ''}><i aria-hidden="true" data-ui-arrow="right"></i></button></div>`;
  }
  function detail(r) {
    if (!r) return '<p class="empty">Select an enquiry to read its brief.</p>';
    const d = r.details || {},
      s = source(d),
      sourceName = groups[s.kind][0];
    const fields = [
      ['Contact', d.manual_contact],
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
          ? '<p>Only the referring page was recorded.</p>'
          : '';
    const waitingMinutes = ((r.first_replied_at ? new Date(r.first_replied_at) : new Date()) - new Date(r.created_at)) / 60000;
    const waitingTile = r.first_replied_at
      ? '<div class="d-tile d-green"><span>Replied after</span><b>' + escape(waited(waitingMinutes)) + '</b></div>'
      : ['new', 'read'].includes(r.status)
        ? '<div class="d-tile d-orange"><span>Waiting</span><b>' + escape(waited(waitingMinutes)) + '</b></div>'
        : '<div class="d-tile d-white"><span>Stage</span><b>' + escape(stageOf(r).stage) + '</b></div>';
    const value = slipValue(r, d);
    const moneyTile = '<div class="d-tile d-white"><span>' + (r.quote_sent_on ? 'Quoted' : 'Budget') + '</span><b>' + escape(value.big) + '</b><small dir="auto">' + escape(r.quote_sent_on ? value.note : d.budget || 'No budget given') + '</small></div>';
    return (
      '<header class="d-hero src-' + s.kind + '"><div class="record-top"><button type="button" id="back" aria-label="' + (receipt ? 'Open inbox' : 'Back to results') + '">' +
      icon('back') + '<span>' + (receipt ? 'Inbox' : 'List') + '</span></button>' + briefControls(r.id) +
      '<span class="pill"><i class="dot ' + escape(r.status) + '"></i>' + escape(label(r.status)) + '</span></div>' +
      '<p class="d-source" dir="auto">' + escape(sourceName + (s.name && s.name !== sourceName ? ' · ' + s.name : '')) + '</p>' +
      '<h2 dir="auto">' + escape(title(d)) + '</h2><p class="person" dir="auto">' +
      escape([d.name, d.company, markets[d.market] || '', { ar: 'العربية', en: 'English' }[d.language] || ''].filter(Boolean).join(' · ') || 'Sender unknown') +
      '</p></header><div class="detail-body">' +
      '<div class="d-tiles">' + waitingTile + moneyTile + '</div>' +
      replyTrack(r) +
      '<section class="d-card d-brief"><h3>Their brief</h3><p class="message" dir="auto">' + escape(d.message || 'No message supplied.') + '</p></section>' +
      (fields.length || d.email || d.phone
        ? '<section class="d-card"><h3>Details</h3>' + (fields.length ? '<dl class="meta">' +
          fields.map(([k, v]) => '<div><dt>' + k + '</dt><dd dir="auto">' + escape(v) + '</dd></div>').join('') + '</dl>' : '') +
          contact(d, 'email') + contact(d, 'phone') + '</section>'
        : '') +
      followupCard(r) + quoteCard(r) +
      '<div class="actions d-more"><button id="edit" class="secondary" data-action="update">Status &amp; note</button>' + visit + '</div>' +
      '<details class="activity-history d-card"><summary>Activity history</summary><div class="timeline" aria-live="polite"></div></details>' +
      '<details class="d-card"><summary>Receipt details</summary><p>Received · ' +
      window.portfolioFormat.stamp(r.created_at) + ' Muscat</p>' + origin + path +
      (s.kind === 'manual' ? '<p>Saved in Admin' : '<p>Google Form mirror · ' +
      (r.sheet_delivery === 'accepted' ? 'HTTP accepted, sheet row unverified' : escape(label(r.sheet_delivery || 'unknown')))) +
      '</p><p>Receipt ID · ' + escape(r.id) +
      ' <button type="button" class="text-btn" data-copy="id">Copy receipt ID</button></p></details>' +
      '<div class="actions reply-shortcuts d-dock"><button class="primary d-reply" data-action="compose">' + (r.first_replied_at ? 'Reply again' : 'Reply') + '</button><button class="secondary" data-action="reply">Record reply</button></div></div>'
    );
  }
  function applyImages() {
    document.querySelectorAll('.tile img,.art-image img,.slip-thumb img').forEach((img) => {
      function failed() {
        (img.closest('.slip-thumb') || img).remove();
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
      quotes: r?.total === 1 ? 'quote awaiting a decision' : 'quotes awaiting a decision',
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
          : receipt ? 'This enquiry is no longer available.' : state.q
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
    $('fresh').textContent = r ? 'Retrieved ' + window.portfolioFormat.stamp(r.generatedAt) + ' · Muscat' : '';
    $('export').disabled = state.loading || !!state.error || !r?.total || state.exporting;
    if (!state.exporting) {
      $('export').textContent = r
        ? 'Export ' + r.total + ' matching ' + (r.total === 1 ? 'enquiry' : 'enquiries')
        : 'Export matching enquiries';
    }
    $('export').title = 'All matching pages in the current search and filters, including private notes and contact details.';
    $('refresh').disabled = state.loading;
    document
      .querySelectorAll('[data-filter]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    $('status-filter').value = ['all', 'open', 'closed', 'needs-reply', 'quotes', 'due'].includes(state.filter) ? '' : state.filter;
    $('status-filter').classList.toggle('has-filter', !!$('status-filter').value);
    if (!active) document.body.classList.remove('reading');
    applyImages();
  }
  async function load() {
    cancelStep();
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
      if (openLinkedReceipt && receipt === state.selected) {
        openLinkedReceipt = false;
        if (phone.matches) document.body.classList.add('reading');
      }
    } catch (error) {
      if (readRequest !== request) return;
      state.error = error.message || 'Connection unavailable.';
    } finally {
      if (readRequest === request) {
        state.loading = false;
        render();
      }
      if (readRequest === request) loadCounters();
    }
  }
  // Counter tiles on top of the list: how many enquiries need a reply, a follow-up, or a decision on a quote.
  let counterRequest;
  async function loadCounters() {
    const tiles = document.querySelectorAll('[data-count]');
    if (!tiles.length) return;
    counterRequest?.abort();
    const request = new AbortController();
    counterRequest = request;
    await Promise.all([...tiles].map(async (tile) => {
      try {
        const data = await getPage({ filter: tile.dataset.count, q: '', page: 1 }, request.signal);
        if (counterRequest === request) tile.textContent = String(data.total);
      } catch {}
    }));
  }
  function clearReceipt() {
    if (!receipt) return;
    receipt = null;
    openLinkedReceipt = false;
    const url = new URL(location.href);
    url.searchParams.delete('receipt');
    history.replaceState({}, '', url);
  }
  function changeFilter(filter) {
    clearReceipt();
    clearTimeout(inputTimer);
    state.filter = filter;
    state.q = $('search').value.trim();
    state.page = 1;
    state.selected = null;
    load();
  }
  $('search').addEventListener('input', () => {
    clearReceipt();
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
  function cancelStep() {
    stepRequest?.abort();
    stepRequest = null;
    $('detail').removeAttribute('aria-busy');
  }
  function returnToList() {
    cancelStep();
    document.body.classList.remove('reading');
    document.querySelector('.row[aria-pressed=true]')?.focus({ preventScroll: true });
    window.scrollTo(0, listScroll);
  }
  function selectBrief(id) {
    state.selected = id;
    for (const item of document.querySelectorAll('#rows .row')) {
      item.setAttribute('aria-pressed', String(item.dataset.id === id));
    }
    $('detail').innerHTML = detail(selected());
    applyImages();
  }
  async function stepBrief(direction) {
    const result = state.result;
    if (!result || state.loading || stepRequest || receipt || !phone.matches || !document.body.classList.contains('reading')) return;
    const current = result.rows.findIndex(row => row.id === state.selected);
    if (current < 0) return;
    let row = result.rows[current + direction];
    if (!row) {
      const page = result.page + direction;
      if (page < 1 || (page - 1) * result.pageSize >= result.total) return;
      const request = new AbortController();
      stepRequest = request;
      $('detail').setAttribute('aria-busy', 'true');
      try {
        const next = await getPage({...params(), page}, request.signal);
        if (request !== stepRequest || !phone.matches) return;
        const anchor = next.rows.findIndex(item => item.id === state.selected);
        row = anchor >= 0 ? next.rows[anchor + direction] : direction > 0 ? next.rows[0] : next.rows.at(-1);
        if (!row) {
          toast('The list changed. Refreshing enquiries.');
          await load();
          return;
        }
        state.page = page;
        state.result = next;
        state.key = key(params());
        state.selected = row.id;
        listScroll = 0;
        render();
      } catch {
        if (!request.signal.aborted) toast('Could not load that enquiry. Try again.');
        return;
      } finally {
        if (request === stepRequest) cancelStep();
      }
    } else {
      selectBrief(row.id);
    }
    $('reader-status').textContent = title(row.details || {});
    const controls = $('detail').querySelector('.brief-controls');
    const target = controls?.querySelector('[data-step="' + direction + '"]:enabled') || controls?.querySelector('button:enabled') || $('back');
    window.scrollTo(0, 0);
    target?.focus({preventScroll: true});
  }
  $('rows').addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    selectBrief(b.dataset.id);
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
    cancelStep();
    if (receipt) {
      location.replace('/admin/?view=enquiries' + (demo ? '&demo=1' : ''));
      return;
    }
    if (history.state?.inboxDetail) history.back();
    else returnToList();
  }
  $('detail').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.step) {
      await stepBrief(Number(b.dataset.step));
      return;
    }
    if (b.id === 'back') {
      back();
      return;
    }
    const r = selected();
    if (!r) return;
    if (b.dataset.copy) {
      try {
        const receipt = b.dataset.copy === 'id';
        await navigator.clipboard.writeText(receipt ? r.id : r.details[b.dataset.copy]);
        toast(receipt ? 'Receipt ID copied.' : 'Contact copied.');
      } catch {
        toast('Select the text to copy it.');
      }
      return;
    }
    if (b.dataset.action) {
      cancelStep();
      if (b.dataset.action === 'compose') openQuickReply(r);
      else openEditor(b.dataset.action, r, b);
    }
    if (b.hasAttribute('data-history-more')) await showHistory(b.closest('.timeline'), r, b.dataset.historyMore);
  });

  function eventItem(entry) {
    const c = entry.changes,
      lines = [];
    if (c.quote_sent_on) lines.push('Quote · ' + quoteValue(c) + ' · sent ' + quoteDate(c.quote_sent_on));
    if (c.channel) lines.push('Reply via ' + c.channel + ' · sent ' + window.portfolioFormat.stamp(c.sent_at) + ' Muscat');
    if (c.status_to) lines.push(label(c.status_from) + ' to ' + label(c.status_to));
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
        : (c.note ? 'Private note · ' : '') + window.portfolioFormat.stamp(entry.recorded_at) + ' Muscat';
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
          '<li><time>' + escape(window.portfolioFormat.stamp(r.created_at)) + ' Muscat</time><p>Enquiry received</p></li>',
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

  const quickTemplates = {
    en: {
      brief: 'Thanks for getting in touch. Could you share what you’d like to create, who it’s for, and when you need it?',
      call: 'Would you be available for a short call to talk through your project? Please send a time that works for you and your time zone.',
      quote: 'Have you had a chance to review the quote I sent? Let me know if you have any questions or would like to adjust the scope.',
    },
    ar: {
      brief: 'شكراً للتواصل. ما فكرة المشروع، ومن الجمهور المستهدف، وما الموعد المناسب للتسليم؟',
      call: 'هل يناسبك أن نتحدث في مكالمة قصيرة عن المشروع؟ يسعدني معرفة الوقت المناسب لك والمنطقة الزمنية.',
      quote: 'هل أتيحت لك فرصة مراجعة عرض السعر الذي أرسلته؟ يسعدني توضيح أي نقطة أو مناقشة أي تعديل على نطاق العمل.',
    },
  };
  const quickSignoff = { en: 'Best regards,\nHisan Ali\nhisanali.com', ar: 'مع التحية،\nحسان علي\nhisanali.com' };
  const quickSubjects = { en: 'Your project enquiry · Hisan Ali', ar: 'بخصوص استفسارك · حسان علي' };
  const mailReady = $('quick-reply').dataset.mail === 'ready';
  let mailSending = false;
  // Drafts belong to one enquiry and stay in this tab while the owner switches apps or templates.
  const quickDrafts = new Map();
  let quickRow, quickDraft;
  function quickEmail(details) {
    const value = String(details.email || '').trim();
    return /^[\w.+\-']+@[\w.-]+\.[\w-]+$/u.test(value) ? value : '';
  }
  function quickPhone(details) {
    const value = String(details.phone || '').trim().replace(/[٠-٩]/g, n => n.charCodeAt(0) - 1632)
      .replace(/[۰-۹]/g, n => n.charCodeAt(0) - 1776).replace(/[().\s-]/g, '').replace(/^00/, '+');
    return /^\+[1-9]\d{6,14}$/.test(value) ? value.slice(1) : '';
  }
  function updateQuickActions() {
    const message = $('quick-message').value.trim();
    const channel = $('quick-channel').value;
    const launch = $('quick-open'), copy = $('quick-copy');
    launch.hidden = channel === 'copy';
    copy.className = channel === 'copy' ? 'primary' : 'secondary';
    copy.disabled = !message;
    launch.removeAttribute('href');
    launch.setAttribute('aria-disabled', String(!message));
    let recipient = '';
    const email = quickEmail(quickRow.details);
    const gmail = channel === 'Email' && mailReady && Boolean(email);
    $('quick-subject-field').hidden = channel !== 'Email';
    $('quick-gmail').hidden = !gmail;
    $('quick-gmail').disabled = mailSending || !message || !$('quick-subject').value.trim();
    launch.className = gmail ? 'secondary' : 'primary';
    const note = $('quick-mail-note');
    note.hidden = channel !== 'Email' || gmail;
    note.textContent = !email ? 'This enquiry has no email address. Reply on WhatsApp or copy the text.'
      : 'Gmail isn’t connected yet, so this opens your email app. Sign out and sign in again, and allow “Send email on your behalf”, to send from here.';
    if (channel === 'WhatsApp') {
      const number = quickPhone(quickRow.details);
      recipient = number ? 'To +' + number : 'Choose the recipient in WhatsApp.';
      launch.textContent = 'Open WhatsApp';
      launch.target = '_blank';
      if (message) launch.href = 'https://wa.me/' + number + '?' + new URLSearchParams({text:message});
    } else if (channel === 'Email') {
      recipient = email ? 'To ' + email + (gmail ? (demo ? ' · preview, nothing is sent' : ' · sent from your Gmail') : '') : 'Enter the recipient in your email app.';
      launch.textContent = gmail ? 'Use email app' : 'Open email';
      launch.removeAttribute('target');
      const subject = $('quick-subject').value.trim() || quickSubjects[quickDraft.language];
      if (message) launch.href = 'mailto:' + encodeURIComponent(email).replace('%40','@') + '?' +
        new URLSearchParams({subject,body:message.replace(/\r?\n/g,'\r\n')}).toString().replaceAll('+','%20');
    }
    $('quick-recipient').textContent = recipient;
  }
  function showQuickMessage() {
    const {language, template, edits} = quickDraft;
    const message = $('quick-message');
    const first = String(quickRow.details.name || '').trim().split(/\s+/)[0] || '';
    const named = first && first.length <= 24 ? first : '';
    const greeting = language === 'ar' ? 'مرحباً' + (named ? ' ' + named : '') + '،' : 'Hi' + (named ? ' ' + named : '') + ',';
    message.lang = language;
    message.dir = language === 'ar' ? 'rtl' : 'ltr';
    message.value = edits.get(language + '/' + template) ?? (greeting + '\n\n' + quickTemplates[language][template] + '\n\n' + quickSignoff[language]);
    const subject = $('quick-subject');
    subject.dir = language === 'ar' ? 'rtl' : 'ltr';
    subject.value = quickDraft.subject ?? quickSubjects[language];
    updateQuickActions();
  }
  function openQuickReply(row) {
    quickRow = row;
    quickDraft = quickDrafts.get(row.id);
    if (!quickDraft) {
      const d = row.details;
      const preferred = d.reply || d.source_name;
      let channel = ['WhatsApp','Email'].includes(preferred) ? preferred : preferred === 'Instagram' ? 'copy'
        : quickEmail(d) ? 'Email' : quickPhone(d) ? 'WhatsApp' : 'copy';
      // With Gmail connected, email is the reply that tracks itself, so it leads whenever an address exists.
      if (mailReady && quickEmail(d) && channel !== 'Email' && d.reply !== 'WhatsApp') channel = 'Email';
      quickDraft = {template:'brief', language:d.language === 'ar' ? 'ar' : 'en', channel, edits:new Map(), used:''};
      quickDrafts.set(row.id, quickDraft);
    }
    $('quick-person').textContent = row.details.name || title(row.details);
    $('quick-language').value = quickDraft.language;
    $('quick-template').value = quickDraft.template;
    $('quick-channel').value = quickDraft.channel;
    $('quick-feedback').textContent = '';
    $('quick-record').hidden = !quickDraft.used;
    showQuickMessage();
    $('quick-reply').showModal();
  }
  function resetQuickFeedback() {
    quickDraft.used = '';
    quickDraft.requestId = '';
    $('quick-record').hidden = true;
    $('quick-feedback').textContent = '';
  }
  for (const id of ['template','language','channel']) {
    $('quick-' + id).onchange = event => {
      quickDraft[id] = event.target.value;
      resetQuickFeedback();
      showQuickMessage();
    };
  }
  $('quick-subject').oninput = event => {
    quickDraft.subject = event.target.value;
    resetQuickFeedback();
    updateQuickActions();
  };
  $('quick-gmail').onclick = async () => {
    if (mailSending) return;
    const row = quickRow, draft = quickDraft;
    const subject = $('quick-subject').value.trim(), body = $('quick-message').value.trim();
    if (!subject || !body) return;
    draft.requestId ||= crypto.randomUUID();
    mailSending = true;
    $('quick-gmail').textContent = 'Sending…';
    updateQuickActions();
    $('quick-feedback').textContent = '';
    try {
      let result;
      if (demo) {
        applyDemo(row, { kind: 'reply', channel: 'Email', sent_at: null });
        result = { sent: true, recorded: true };
      } else {
        result = await json('/admin/send-reply/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: row.id, requestId: draft.requestId, subject, body }),
        });
        if (result.row) Object.assign(row, result.row);
      }
      quickDrafts.delete(row.id);
      if (!result.recorded) {
        draft.used = 'Email';
        $('quick-feedback').textContent = 'Sent from your Gmail, but it could not be marked as replied. Tap Record sent reply.';
        $('quick-record').hidden = false;
        return;
      }
      $('quick-reply').close();
      await load();
      toast(demo ? 'Preview: marked as replied, no email sent.' : 'Sent from your Gmail · marked as replied.');
    } catch (error) {
      $('quick-feedback').textContent = error.message;
    } finally {
      mailSending = false;
      $('quick-gmail').textContent = 'Send from my Gmail';
      if ($('quick-reply').open) updateQuickActions();
    }
  };
  $('quick-message').oninput = event => {
    quickDraft.edits.set(quickDraft.language + '/' + quickDraft.template, event.target.value);
    resetQuickFeedback();
    updateQuickActions();
  };
  function afterHandoff(channel, message) {
    quickDraft.used = channel;
    $('quick-feedback').textContent = message;
    $('quick-record').hidden = false;
  }
  $('quick-copy').onclick = async () => {
    const draft = quickDraft, text = $('quick-message').value.trim();
    try {
      await navigator.clipboard.writeText(text);
      if (draft === quickDraft && text === $('quick-message').value.trim())
        afterHandoff('Other', 'Copied. Record the reply after you send it.');
    } catch {
      $('quick-message').focus();
      $('quick-message').select();
      $('quick-feedback').textContent = 'Use your device’s Copy command on the selected text.';
    }
  };
  $('quick-open').onclick = event => {
    if (!event.currentTarget.hasAttribute('href')) { event.preventDefault(); return; }
    afterHandoff(quickDraft.channel, 'After sending, return here to record your reply.');
  };
  $('quick-close').onclick = () => $('quick-reply').close();
  $('quick-record').onclick = () => {
    const row = quickRow, channel = quickDraft.used;
    $('quick-reply').close();
    openEditor('reply', row, $('detail').querySelector('[data-action="compose"]'), channel);
  };

  let editKind, opener, requestId, lastPayload, baseline;
  function actionValues() {
    if (editKind === 'quote') {
      const amount = $('quote-amount').value.trim().replace(/[٠-٩]/g, n => String(n.charCodeAt(0) - 1632))
        .replace(/[۰-۹]/g, n => String(n.charCodeAt(0) - 1776)).replace('٫', '.').replace(/^0+(?=\d)/, '');
      return { kind: 'quote', amount, currency: $('quote-currency').value, sent_on: $('quote-sent').value, followup_on: $('quote-followup').value || null };
    }
    if (editKind === 'schedule')
      return { kind: editKind, action: $('next-action').value.trim(), due_on: $('due-on').value };
    if (editKind === 'reply') {
      const date = $('sent-date').value;
      const hour = Number($('sent-hour').value) % 12 + ($('sent-period').value === 'PM' ? 12 : 0);
      const clock = String(hour).padStart(2,'0') + ':' + String(Number($('sent-minute').value)).padStart(2,'0');
      return {
        kind: editKind,
        channel: $('reply-channel').value,
        sent_at: date ? new Date(date + 'T' + clock + ':00+04:00').toISOString() : null,
      };
    }
    if (editKind === 'complete') return { kind: editKind };
    return { kind: 'update', status: $('edit-status').value, note: $('notes').value.trim() };
  }
  function syncReplyClock() {
    const show = editKind === 'reply' && Boolean($('sent-date').value);
    $('reply-clock').hidden = !show;
    for (const field of $('reply-clock').querySelectorAll('input,select')) field.disabled = !show;
  }
  $('sent-date').addEventListener('input', syncReplyClock);
  function openEditor(kind, r, button, sentChannel) {
    editRecord = r;
    editKind = kind;
    opener = button;
    requestId = crypto.randomUUID();
    lastPayload = '';
    $('edit-form').reset();
    $('edit-status').value = r.status;
    $('next-action').value = r.next_action || '';
    $('due-on').value = r.due_on || today();
    const channel = sentChannel || (r.details.reply === 'A call' ? 'Phone' : r.details.reply);
    $('reply-channel').value = ['Email', 'WhatsApp', 'Phone'].includes(channel) ? channel : 'Other';
    const fields = {
      update: ['status-field', 'note-field'],
      schedule: ['action-field', 'date-field'],
      reply: ['channel-field', 'sent-field'],
      complete: [],
      quote: ['quote-field'],
    };
    for (const id of Object.values(fields).flat()) {
      const field = $(id),
        enabled = fields[kind].includes(id);
      field.hidden = !enabled;
      for (const control of field.querySelectorAll('input,select,textarea')) control.disabled = !enabled;
    }
    if (kind === 'quote') {
      $('quote-currency').value = r.quote_currency || 'OMR';
      $('quote-amount').value = r.quote_amount == null ? '' : String(r.quote_amount);
      $('quote-sent').value = r.quote_sent_on || today();
      $('quote-sent').max = today();
      $('quote-followup').min = $('quote-sent').value;
      $('quote-existing').textContent = r.due_on ? 'Leave blank to keep “' + r.next_action + '” on ' + quoteDate(r.due_on) + '.' : '';
    }
    if (kind === 'reply') {
      const now = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Muscat', hour:'numeric', minute:'2-digit', hourCycle:'h12'}).formatToParts(new Date());
      const part = type => now.find(p => p.type === type).value;
      $('sent-hour').value = String(Number(part('hour')));
      $('sent-minute').value = part('minute');
      $('sent-period').value = part('dayPeriod').toUpperCase();
    }
    syncReplyClock();
    $('next-action').required = kind === 'schedule';
    $('due-on').required = kind === 'schedule';
    $('editor-title').textContent = {
      quote: r.quote_sent_on ? 'Edit quote' : 'Record quote',
      update: 'Status & note',
      schedule: r.due_on ? 'Reschedule follow-up' : 'Plan follow-up',
      reply: 'Record a reply',
      complete: 'Complete follow-up',
    }[kind];
    $('save-edit').textContent = {
      quote: 'Save quote',
      update: 'Save changes',
      schedule: 'Save follow-up',
      reply: 'Log reply',
      complete: 'Mark complete',
    }[kind];
    $('dialog-hint').textContent =
      kind === 'quote' && ['new','read'].includes(r.status) ? 'Saving a sent quote marks this enquiry as Contacted.' :
      kind === 'reply' ? 'Record a reply you already sent.' : kind === 'complete' ? r.next_action : '';
    $('edit-person').textContent = r.details.name || title(r.details);
    $('edit-error').textContent = '';
    baseline = JSON.stringify(actionValues());
    $('editor').showModal();
  }
  $('quote-sent').addEventListener('input', () => { $('quote-followup').min = $('quote-sent').value; });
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
    if (a.kind === 'quote') {
      if (!open.includes(r.status)) throw new Error('Reopen the enquiry before editing its quote.');
      if (Number(a.amount) !== Number(r.quote_amount) || a.currency !== r.quote_currency || a.sent_on !== r.quote_sent_on) {
        const quote = {quote_amount:Number(a.amount), quote_currency:a.currency, quote_sent_on:a.sent_on};
        Object.assign(c, quote);
        Object.assign(r, quote);
      }
      if (['new','read'].includes(status)) status = 'contacted';
      if (a.followup_on && (a.followup_on !== r.due_on || r.next_action !== 'Follow up on quote')) {
        Object.assign(c, {next_action:'Follow up on quote', due_on:a.followup_on, previous_due:r.due_on});
        Object.assign(r, {next_action:c.next_action, due_on:c.due_on});
      }
    } else if (a.kind === 'schedule') {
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
      if (action.kind === 'quote') {
        const digits = Number($('quote-currency').selectedOptions[0].dataset.decimals);
        if (!/^\d{1,9}(?:\.\d{1,3})?$/.test(action.amount) || Number(action.amount) <= 0 || (action.amount.split('.')[1]?.length || 0) > digits)
          throw new Error('Enter a positive amount with up to ' + digits + ' decimal places for ' + action.currency + '.');
      }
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
      if (savedAction === 'reply') quickDrafts.delete(r.id);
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
  const currentPage = document.querySelector('.pill-nav a[aria-current="page"], .mobile-destinations a[aria-current="page"]');
  if (currentPage) currentPage.onclick = (e) => {
    e.preventDefault();
    window.portfolioWorkspace.closeMenu();
    if (document.body.classList.contains('reading')) back();
    else $('search').focus();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if ($('sidebar').classList.contains('open')) {
      window.portfolioWorkspace.closeMenu();
      $('menu').focus();
    } else if (document.body.classList.contains('reading')) back();
  });
  // Desk shortcuts: J / K next and previous, R quick reply, F plan a follow-up, / search.
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || document.querySelector('dialog[open]')) return;
    if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    const key = e.key.toLowerCase();
    if (key === '/') {
      e.preventDefault();
      $('search').focus();
      return;
    }
    const rows = state.result?.rows || [];
    if ((key === 'j' || key === 'k') && rows.length && !phone.matches) {
      e.preventDefault();
      const current = rows.findIndex((row) => row.id === state.selected);
      const next = rows[Math.min(rows.length - 1, Math.max(0, current < 0 ? 0 : current + (key === 'j' ? 1 : -1)))];
      selectBrief(next.id);
      const item = document.querySelector('#rows .row[aria-pressed=true]');
      item?.scrollIntoView({ block: 'nearest' });
      item?.focus({ preventScroll: true });
      $('reader-status').textContent = title(next.details || {});
      return;
    }
    const action = { r: 'compose', f: 'schedule' }[key];
    if (action && selected()) {
      const button = $('detail').querySelector('[data-action="' + action + '"]');
      if (button) {
        e.preventDefault();
        button.click();
      }
    }
  });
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
        'quote_amount',
        'quote_currency',
        'quote_sent_on',
        'name',
        'subject',
        'company',
        'email',
        'phone',
        'manual_contact',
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
      const lines = [fields, ...Array.from(records.values(), (r) => fields.map((k) => k === 'sheet_delivery' && r.details?.source_type === 'manual' ? 'not_applicable' : r[k] ?? r.details?.[k]))];
      window.portfolioWorkspace.downloadCsv('portfolio-enquiries-' + p.filter + '.csv', lines);
      toast('Exported ' + records.size + (records.size === 1 ? ' matching enquiry.' : ' matching enquiries.'));
    } catch (error) {
      toast(error.message);
    } finally {
      state.exporting = false;
      $('export').disabled = state.loading || !!state.error || !state.result?.total;
      render();
    }
  };
  window.addEventListener('pagehide', cancelStep);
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
      !document.querySelector('dialog[open]') &&
      !document.body.classList.contains('reading') &&
      !document.activeElement?.closest('input,textarea,select,button,a,summary') &&
      !$('detail').querySelector('details[open]')
    )
      load();
  }, 30000);
})();
