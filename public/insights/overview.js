(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Muscat' });
  const shortDate = (day, year = false) =>
    new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      ...(year ? { year: 'numeric' } : {}),
      timeZone: 'UTC',
    }).format(new Date(day + 'T12:00:00Z'));
  const count = new Intl.NumberFormat('en-GB');
  function duration(seconds) {
    if (seconds == null) return '—';
    if (seconds < 60) return '<1 min';
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return minutes + ' min';
    if (minutes < 1440) return Math.floor(minutes / 60) + 'h' + (minutes % 60 ? ' ' + (minutes % 60) + 'm' : '');
    return (
      Math.floor(minutes / 1440) +
      'd' +
      (Math.floor((minutes % 1440) / 60) ? ' ' + Math.floor((minutes % 1440) / 60) + 'h' : '')
    );
  }
  function previewRows(rows, today) {
    try {
      const saved = JSON.parse(sessionStorage.getItem('portfolio-enquiries-demo-v3'));
      if (saved?.day === today && Array.isArray(saved.rows)) return saved.rows;
    } catch {}
    return rows;
  }
  function sampleSummary({ rows, period, today }) {
    rows = previewRows(rows, today);
    const summary = {
        unanswered: 0,
        due: 0,
        won: 0,
        lost: 0,
        submitted: 0,
        replied: 0,
        medianSeconds: null,
        daily: {},
      },
      replyTimes = [];
    for (const row of rows) {
      if (row.status === 'spam') continue;
      if (['new', 'read'].includes(row.status) && !row.first_replied_at) summary.unanswered++;
      if (['new', 'read', 'contacted', 'qualified'].includes(row.status) && row.due_on && row.due_on <= today)
        summary.due++;
      const outcome = window.portfolioWorkspace.recordedOutcome(row, period.start, period.end);
      if (outcome === 'won' || outcome === 'lost') summary[outcome]++;
      const received = Date.parse(row.created_at),
        day = dayFormat.format(received);
      if (day < period.start || day > period.end) continue;
      summary.submitted++;
      summary.daily[day] = (summary.daily[day] || 0) + 1;
      const logged = (row.history || []).map((ev) => Date.parse(ev.changes.sent_at)).filter((t) => t >= received);
      if (logged.length) replyTimes.push((Math.min(...logged) - received) / 1000);
    }
    replyTimes.sort((a, b) => a - b);
    const n = replyTimes.length;
    summary.replied = n;
    if (n) summary.medianSeconds = (replyTimes[Math.floor((n - 1) / 2)] + replyTimes[Math.floor(n / 2)]) / 2;
    return summary;
  }
  function drawVolume(period, daily) {
    const steps = period.days > 31 ? 7 : 1,
      bins = [];
    for (let i = 0; i < period.days; i++) {
      const d = new Date(period.start + 'T12:00:00Z');
      d.setUTCDate(d.getUTCDate() + i);
      const date = d.toISOString().slice(0, 10);
      if (i % steps === 0) bins.push({ start: date, end: date, n: 0 });
      const bin = bins[bins.length - 1];
      bin.end = date;
      bin.n += daily[date] || 0;
    }
    const peak = Math.max(1, ...bins.map((b) => b.n));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + bins.length * 10 + ' 48');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const details = document.createElement('details'),
      title = document.createElement('summary');
    title.textContent = steps === 1 ? 'Daily totals' : 'Weekly totals';
    details.append(title);
    const list = document.createElement('ul');
    bins.forEach((bin, i) => {
      const h = bin.n ? Math.max(2, (bin.n / peak) * 46) : 1;
      const rect = document.createElementNS(svg.namespaceURI, 'rect');
      for (const [k, v] of Object.entries({
        x: i * 10 + 1,
        y: 48 - h,
        width: 8,
        height: h,
        rx: 0.8,
        class: bin.n ? 'has-briefs' : 'no-briefs',
      }))
        rect.setAttribute(k, String(v));
      const label =
        shortDate(bin.start) +
        (bin.start !== bin.end ? ' – ' + shortDate(bin.end) : '') +
        ' · ' +
        count.format(bin.n);
      const tip = document.createElementNS(svg.namespaceURI, 'title');
      tip.textContent = label;
      rect.append(tip);
      svg.append(rect);
      const li = document.createElement('li');
      li.textContent = label;
      list.append(li);
    });
    details.append(list);
    $('volume-plot').replaceChildren(svg, details);
  }
  function setLinks(period) {
    for (const link of document.querySelectorAll('[data-receipts]')) {
      link.href =
        '/admin/?' +
        new URLSearchParams({
          report: link.dataset.receipts,
          days: String(period.days),
          through: period.end,
          ...(demo ? { demo: '1' } : {}),
        });
    }
  }
  function setReportLinks(days, through) {
    // Report pages only offer their fixed periods; other ranges open them on 28 days.
    if (!['7', '28', '90'].includes(days) || through) { days = '28'; through = null; }
    for (const link of document.querySelectorAll('[data-investigate]')) {
      const u = new URL(link.href);
      u.searchParams.set('days', days);
      if (through) u.searchParams.set('through', through);
      else u.searchParams.delete('through');
      link.href = u;
    }
  }
  const sources = [
    { id: 'ga', current: 'summary', previous: 'previous', keys: ['sessions', 'screenPageViews'] },
    { id: 'search', current: 'searchSummary', previous: 'searchPrevious', keys: ['clicks', 'impressions'] },
  ];
  function reading(dataset, key) {
    if (dataset?.status !== 'ok') return null;
    if (dataset.rows.length === 0) return 0;
    const value = dataset.rows[0][key];
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  function change(value, previous) {
    if (value === null || previous === null) return '';
    if (previous === 0) return value > 0 ? 'Previously 0' : 'No change';
    const diff = (value - previous) / previous;
    if (!diff) return 'No change';
    return diff.toLocaleString('en-GB', {style: 'percent', maximumFractionDigits: 1, signDisplay: 'always'});
  }
  async function loadWebsite(days, controller, through) {
    const query = new URLSearchParams({scope: 'overview', days, ...(through ? {through} : {}), ...(demo ? {demo: '1'} : {})});
    $('comparison-label').textContent = days === '1' ? 'vs the day before' : 'vs previous ' + days + ' days';
    for (const source of sources) {
      $(source.id + '-period').textContent = 'Loading…';
      for (const key of source.keys) {
        document.querySelector('[data-google="' + key + '"]').textContent = '—';
        document.querySelector('[data-change="' + key + '"]').textContent = '';
      }
    }
    try {
      const response = await fetch('/admin/data/?' + query, {
        cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(22000)]),
      });
      if (!response.ok) throw new Error(response.status === 401 ? 'Sign in again to see Google data.' : 'Data unavailable. Refresh to retry.');
      const {datasets, periods} = await response.json();
      if (controller.signal.aborted) return;
      for (const source of sources) {
        const current = datasets[source.current];
        const range = periods[source.id];
        const periodLabel = $(source.id + '-period');
        if (current?.status !== 'ok') {
          periodLabel.textContent = 'Data unavailable. Refresh to retry.';
          continue;
        }
        for (const key of source.keys) {
          const value = reading(current, key);
          document.querySelector('[data-google="' + key + '"]').textContent = value === null ? '—' : count.format(value);
          document.querySelector('[data-change="' + key + '"]').textContent = change(value, reading(datasets[source.previous], key));
        }
        periodLabel.textContent = (source.id === 'ga' ? 'GA4 · ' : '') + shortDate(range.startDate) + ' – ' + shortDate(range.endDate, true) + (current.thresholded ? ' · Limited data' : '');
      }
      renderWidgets(datasets);
    } catch (error) {
      if (controller.signal.aborted) return;
      for (const source of sources) $(source.id + '-period').textContent = error.message.startsWith('Sign in') ? error.message : 'Data unavailable. Refresh to retry.';
    }
  }
  // Widget extras: sparklines, channel mix and top searches from the same overview data.
  function spark(target, rows, key) {
    target.replaceChildren();
    const points = (rows || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date))).map((row) => Number(row[key]) || 0);
    if (points.length < 2) return;
    const max = Math.max(...points, 1), w = 300, h = 80;
    const xy = points.map((v, i) => [(i / (points.length - 1)) * w, h - 4 - (v / max) * (h - 8)]);
    const line = xy.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none');
    const area = document.createElementNS(ns, 'path');
    area.setAttribute('d', line + ' L' + w + ' ' + h + ' L0 ' + h + ' Z');
    area.setAttribute('class', 'spark-area');
    const stroke = document.createElementNS(ns, 'path');
    stroke.setAttribute('d', line);
    stroke.setAttribute('class', 'spark-line');
    svg.append(area, stroke);
    target.append(svg);
  }
  function renderWidgets(datasets) {
    const ok = (id) => (datasets[id]?.status === 'ok' ? datasets[id].rows : null);
    spark($('visitors-spark'), ok('daily'), 'sessions');
    spark($('search-spark'), ok('searchDaily'), 'clicks');
    const channels = ok('channels');
    const total = channels ? channels.reduce((sum, row) => sum + (Number(row.sessions) || 0), 0) : 0;
    $('channel-mix').replaceChildren(...(total ? channels.slice().sort((a, b) => b.sessions - a.sessions).slice(0, 3).map((row) =>
      element('span', String(row.sessionDefaultChannelGroup || 'Other') + ' ' + Math.round((row.sessions / total) * 100) + '%')) : []));
    const list = $('top-searches');
    const queries = ok('queries');
    if (!queries) { list.replaceChildren(element('li', 'Search data unavailable.')); return; }
    if (!queries.length) { list.replaceChildren(element('li', 'No searches in this period.')); return; }
    list.replaceChildren(...queries.slice().sort((a, b) => b.clicks - a.clicks).slice(0, 5).map((row) => {
      const item = element('li');
      item.append(element('span', String(row.query || '')), element('b', count.format(Number(row.clicks) || 0)));
      return item;
    }));
  }
  let liveRequest;
  async function loadLive() {
    if (document.hidden || liveRequest) return;
    liveRequest = true;
    try {
      const query = new URLSearchParams({scope: 'overview', ...(demo ? {demo: '1'} : {})});
      const response = await fetch('/admin/realtime/?' + query, {cache: 'no-store', signal: AbortSignal.timeout(20000)});
      if (!response.ok) throw new Error();
      const {datasets} = await response.json();
      const visitors = reading(datasets.realtime, 'activeUsers');
      if (visitors === null) throw new Error();
      $('live-users').textContent = count.format(visitors);
      $('live-note').textContent = 'Last 30 min · GA4';
    } catch {
      $('live-users').textContent = '—';
      $('live-note').textContent = 'Live data unavailable';
    } finally {
      liveRequest = false;
    }
  }
  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function adminLink(values) {
    return '/admin/?' + new URLSearchParams({ ...values, ...(demo ? {demo: '1'} : {}) });
  }
  function compactAge(milliseconds) {
    const minutes = Math.max(0, Math.floor(milliseconds / 60000));
    if (minutes < 1) return '<1 min';
    if (minutes < 60) return minutes + ' min';
    if (minutes < 1440) return Math.floor(minutes / 60) + 'h';
    return Math.floor(minutes / 1440) + 'd';
  }
  function previewAttention(data) {
    const due = row => row.due_on && row.due_on <= data.today ? row.due_on : '9999';
    const rows = previewRows(data.rows, data.today);
    if ($('enquiry-order').value === 'latest') {
      return rows.filter(row => row.status !== 'spam')
        .sort((a,b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id)).slice(0,3);
    }
    return rows.filter(row => ['new','read','contacted','qualified'].includes(row.status))
      .filter(row => due(row) !== '9999' || (['new','read'].includes(row.status) && !row.first_replied_at))
      .sort((a,b) => due(a).localeCompare(due(b)) || a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id))
      .slice(0,3);
  }
  const serviceIcons = new Map(Object.entries({
    seo: 'search', 'google-ads': 'service', 'meta-ads': 'service', 'social-media': 'region',
    creative: 'insight', content: 'insight', video: 'video', analytics: 'chart', ai: 'diagnostic',
    strategy: 'work', consultation: 'other', websites: 'pages', apps: 'overview',
  }));
  function renderAttention(data) {
    const list = $('attention-list');
    const rows = demo ? previewAttention(data) : data.rows;
    const latest = $('enquiry-order').value === 'latest';
    list.replaceChildren();
    for (const row of rows) {
      const d = row.details || {};
      const link = element('a');
      link.href = adminLink({view: 'enquiries', receipt: row.id});
      const art = element('span', null, 'queue-symbol');
      art.innerHTML = window.portfolioWorkspace.icon(d.source_type === 'manual' ? d.source_name : serviceIcons.get(d.service) || 'inbox');
      const text = element('span', null, 'row-copy');
      const service = d.service_name || (d.service || '').replaceAll('-', ' ');
      const subject = element('b', (d.subject || d.message || d.goal || service || 'Project enquiry').split('\n')[0].slice(0, 100));
      subject.dir = 'auto';
      const sender = element('small', [d.name || 'Sender unknown', d.source_type === 'manual' ? d.source_name : service].filter(Boolean).join(' · '));
      sender.dir = 'auto';
      text.append(subject, sender);
      const age = compactAge(Date.now() - Date.parse(row.created_at));
      const timing = element('span', null, 'queue-timing');
      const due = ['new','read','contacted','qualified'].includes(row.status) && row.due_on && row.due_on <= data.today;
      let tone = 'neutral', status = row.status ? row.status[0].toUpperCase() + row.status.slice(1) : 'Received', detail = age + ' ago';
      if (due) {
        const days = Math.round((Date.parse(data.today) - Date.parse(row.due_on)) / 86400000);
        tone = days ? 'overdue' : 'today';
        status = days ? 'Overdue' : 'Due today';
        detail = days ? days + (days === 1 ? ' day late' : ' days late') : 'Follow-up';
      } else if (['new','read'].includes(row.status) && !row.first_replied_at) {
        tone = 'reply';
        status = 'To reply';
      }
      link.dataset.attention = tone;
      const badge = element('b', status, 'queue-badge');
      if (due && row.next_action && row.updated_at) {
        if (!latest) subject.textContent = row.next_action;
        const item = element('div', null, 'attention-item');
        const update = element('button', null, 'followup-update');
        update.type = 'button';
        update.setAttribute('aria-haspopup', 'dialog');
        update.setAttribute('aria-label', 'Update follow-up for ' + (d.name || subject.textContent) + ', ' + status);
        update.append(badge, element('small', 'Update'));
        update.addEventListener('click', () => openFollowup(row, data));
        link.append(art, text);
        item.append(link, update);
        list.append(item);
      } else {
        timing.append(badge, element('small', detail));
        link.append(art, text, timing);
        list.append(link);
      }
    }
    if (!rows.length) list.append(element('p',latest ? 'No enquiries received yet.' : 'No replies or follow-ups due.'));
  }
  const followupDialog = $('overview-followup');
  const followupDate = $('followup-date');
  let editingFollowup = null, savingFollowup = false;
  function openFollowup(row, data) {
    editingFollowup = {row, data, requestId:null, lastAction:null};
    $('followup-result').textContent = '';
    $('followup-error').textContent = '';
    $('followup-person').textContent = row.details?.name || 'Sender unknown';
    $('followup-task').textContent = row.next_action;
    $('followup-due').textContent = 'Due ' + shortDate(row.due_on, true);
    $('followup-enquiry').href = adminLink({view:'enquiries', receipt:row.id});
    $('followup-actions').hidden = false;
    $('followup-form').hidden = true;
    for (const field of followupDialog.querySelectorAll('button,input')) field.disabled = false;
    followupDialog.showModal();
  }
  $('followup-close').onclick = () => followupDialog.close();
  followupDialog.addEventListener('cancel', event => { if (savingFollowup) event.preventDefault(); });
  followupDialog.addEventListener('close', () => {
    editingFollowup = null;
    if (!document.activeElement || document.activeElement === document.body) $('enquiry-order').focus({preventScroll:true});
  });
  function updatePresets() {
    const today = dayFormat.format(new Date());
    followupDate.min = today;
    for (const button of $('followup-form').querySelectorAll('[data-days]')) {
      const date = new Date(today + 'T12:00:00Z');
      date.setUTCDate(date.getUTCDate() + Number(button.dataset.days));
      button.dataset.date = date.toISOString().slice(0, 10);
      button.setAttribute('aria-pressed', String(followupDate.value === button.dataset.date));
    }
  }
  $('followup-reschedule').onclick = () => {
    $('followup-actions').hidden = true;
    $('followup-form').hidden = false;
    followupDate.value = '';
    updatePresets();
    $('followup-form').querySelector('button').focus();
  };
  $('followup-form').addEventListener('click', event => {
    const preset = event.target.closest('[data-days]');
    if (!preset) return;
    updatePresets();
    followupDate.value = preset.dataset.date;
    updatePresets();
  });
  followupDate.addEventListener('input', updatePresets);

  function previewFollowup(editing, action) {
    const {row, data} = editing;
    const rows = previewRows(data.rows, data.today);
    const current = rows.find(item => item.id === row.id);
    if (data.today !== dayFormat.format(new Date()) || !current || current.updated_at !== row.updated_at)
      throw new Error('This follow-up changed. Refresh Overview and try again.');
    const now = new Date().toISOString();
    const changes = action.kind === 'complete'
      ? {completed_action:current.next_action, previous_due:current.due_on}
      : {next_action:current.next_action, due_on:action.due_on, previous_due:current.due_on, previous_action:current.next_action};
    const updated = {...current, updated_at:now, due_on:action.due_on || null,
      next_action:action.kind === 'complete' ? null : current.next_action,
      history:[{recorded_at:now,changes}, ...(current.history || [])]};
    sessionStorage.setItem('portfolio-enquiries-demo-v3', JSON.stringify({day:data.today, rows:rows.map(item => item.id === row.id ? updated : item)}));
  }
  async function saveFollowup(action) {
    if (!editingFollowup || savingFollowup) return;
    const editing = editingFollowup;
    const payload = JSON.stringify(action);
    if (payload !== editing.lastAction) {
      editing.requestId = crypto.randomUUID();
      editing.lastAction = payload;
    }
    const controls = followupDialog.querySelectorAll('button,input');
    savingFollowup = true;
    $('followup-enquiry').inert = true;
    $('followup-error').textContent = '';
    for (const field of controls) field.disabled = true;
    let stale = false;
    try {
      if (demo) previewFollowup(editing, action);
      else {
        const res = await fetch('/admin/workflow/', {method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({id:editing.row.id, requestId:editing.requestId, expectedUpdatedAt:editing.row.updated_at, action}),
          signal:AbortSignal.timeout(15000)});
        const result = await res.json();
        stale = res.status === 409 || res.status === 404;
        if (!res.ok) throw new Error(stale ? 'This enquiry changed. Close this window and check its latest follow-up.' : result.error || 'Could not save. Try again.');
        if (result.row?.id !== editing.row.id) throw new Error('Save could not be confirmed. Try again.');
      }
      followupDialog.close();
      $('followup-result').textContent = (editing.row.details?.name || 'Enquiry') + ' · ' +
        (action.kind === 'complete' ? 'Follow-up completed.' : 'Follow-up moved to ' + shortDate(action.due_on, true) + '.');
      loadEnquiryPanels();
      $('enquiry-order').focus({preventScroll:true});
    } catch (error) {
      $('followup-error').textContent = ['TypeError','TimeoutError'].includes(error.name) ? 'Save could not be confirmed. Try again.' : error.message;
      if (stale) loadEnquiryPanels();
    } finally {
      savingFollowup = false;
      $('followup-enquiry').inert = false;
      for (const field of controls) field.disabled = stale && field.id !== 'followup-close';
    }
  }
  $('followup-complete').onclick = () => saveFollowup({kind:'complete'});
  $('followup-form').onsubmit = event => {
    event.preventDefault();
    updatePresets();
    if (!followupDate.reportValidity()) return;
    if (followupDate.value === editingFollowup.row.due_on) {
      $('followup-error').textContent = 'Choose a different due date.';
      return;
    }
    saveFollowup({kind:'schedule', action:editingFollowup.row.next_action, due_on:followupDate.value});
  };
  function renderQuotes(data) {
    const { quoteValue, calendarDate, sortQuotes } = window.portfolioWorkspace;
    const rows = demo ? previewRows(data.rows, data.today).filter(r => r.quote_sent_on && ['new','read','contacted','qualified'].includes(r.status)).sort(sortQuotes) : data.rows;
    const list = $('quote-list');
    list.replaceChildren();
    const count = demo ? rows.length : data.total;
    $('quotes-all').textContent = count ? 'View all (' + count + ')' : 'View all';
    for (const row of rows.slice(0, 3)) {
      const link = element('a');
      link.href = adminLink({view:'enquiries', receipt:row.id});
      const person = element('b', row.name || row.details?.name || row.subject || row.details?.subject || 'Enquiry');
      person.dir = 'auto';
      const timing = 'Sent ' + calendarDate(row.quote_sent_on) + (row.due_on ? ' · Follow-up ' + calendarDate(row.due_on) : '');
      link.append(person, element('strong', quoteValue(row)), element('small', timing));
      list.append(link);
    }
    if (!count) list.append(element('p', 'No quotes awaiting a decision.'));
  }
  function renderFunnel({rows, period}) {
    const panel = $('brief-funnel');
    panel.replaceChildren();
    if (!rows.some(row => row.visits > 0)) {
      panel.append(element('p', 'No measured visits in this period. Counts begin with the new contact form tracking.'));
      return;
    }
    const byDevice = new Map(rows.map(row => [row.device, row]));
    const devices = ['mobile','desktop','tablet'];
    const table = element('table');
    const caption = table.createCaption();
    caption.textContent = 'Consented visits · ' + window.portfolioWorkspace.calendarDate(period.start) + ' – ' + window.portfolioWorkspace.calendarDate(period.end);
    const head = table.createTHead().insertRow();
    for (const text of ['Step','Mobile','Desktop','Tablet']) {
      const th = element('th', text); th.scope = 'col'; head.append(th);
    }
    const body = table.createTBody();
    for (const [key, title] of [['visits','Measured visits'],['contact','Reached Contact'],['started','Started brief'],['received','Received brief']]) {
      const row = body.insertRow();
      const heading = element('th', title); heading.scope = 'row'; row.append(heading);
      for (const device of devices) row.insertCell().textContent = (byDevice.get(device)?.[key] ?? 0).toLocaleString('en-GB');
    }
    panel.append(table);
  }
  async function loadList(id, endpoint, params, controller, render, errorText) {
    const list = $(id);
    list.setAttribute('aria-busy', 'true');
    list.replaceChildren(element('p','Loading…'));
    try {
      const response = await fetch('/admin/' + endpoint + '/?' + params, {
        cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]),
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (!controller.signal.aborted) render(data);
    } catch {
      if (!controller.signal.aborted) list.replaceChildren(element('p', errorText));
    } finally {
      if (!controller.signal.aborted) list.setAttribute('aria-busy', 'false');
    }
  }
  let queueRequest;
  function loadQueue() {
    queueRequest?.abort();
    queueRequest = new AbortController();
    const order = $('enquiry-order').value;
    const params = new URLSearchParams({order, ...(demo ? {demo: '1'} : {})});
    return loadList('attention-list', 'attention', params, queueRequest, renderAttention, 'Enquiries unavailable. Refresh to retry.');
  }

  let recentRequest;
  async function loadRecent() {
    if (document.hidden || recentRequest) return;
    recentRequest = true;
    const list = $('recent-page-list');
    list.setAttribute('aria-busy', 'true');
    try {
      const result = await fetch('/admin/recent-views/' + (demo ? '?demo=1' : ''), {cache:'no-store', signal:AbortSignal.timeout(12000)});
      if (!result.ok) throw Error();
      const {rows} = await result.json();
      const items = rows.map(row => {
        const item = element('li');
        const symbol = element('span', null, 'view-device');
        const device = ['mobile','tablet','desktop'].includes(row.device) ? row.device : null;
        symbol.innerHTML = window.portfolioWorkspace.icon(device || 'pages');
        const copy = element('span', null, 'row-copy');
        const title = element('b', row.title || row.page);
        title.dir = 'auto';
        const note = window.portfolioFormat.deviceLabel(device, row.os) + (row.title ? ' · ' + row.page : '');
        copy.append(title, element('small', note));
        const time = element('time', window.portfolioFormat.time(row.received_at));
        time.dateTime = row.received_at;
        item.append(symbol, copy, time);
        return item;
      });
      list.replaceChildren(...(items.length ? items : [element('li','No page views recorded in the last 30 minutes.')]));
    } catch {
      list.replaceChildren(element('li','Page views unavailable. Retrying automatically.'));
    } finally {
      recentRequest = false;
      list.setAttribute('aria-busy', 'false');
    }
  }
  function refreshLiveActivity() {
    loadLive();
    loadRecent();
  }
  function renderPages(data) {
    const list = $('top-pages-list');
    list.replaceChildren();
    let pages = data.pages;
    let unassigned = data.unassigned;
    if (demo) {
      const saved = previewRows(null, dayFormat.format(new Date()));
      if (saved) {
        const totals = new Map();
        for (const row of saved) {
          const day = dayFormat.format(new Date(row.created_at));
          if (row.status === 'spam' || day < data.period.start || day > data.period.end) continue;
          const path = data.aliases[row.details.source_path || row.details.source_page] || 'unassigned';
          totals.set(path, (totals.get(path) || 0) + 1);
        }
        unassigned = totals.get('unassigned') || 0;
        pages = pages.map(page => ({...page, total: totals.get(page.path) || 0}))
          .filter(page => page.total).sort((a,b) => b.total - a.total || a.path.localeCompare(b.path));
      }
    }
    for (const page of pages.slice(0,3)) {
      const link = element('a');
      link.href = adminLink({view:'content', item:page.path, days:String(data.period.days), through:data.period.end});
      const title = element('span', null, 'row-copy');
      const name = element('b', page.title);
      name.dir = 'auto';
      title.append(name, element('small', page.path));
      const figures = element('span', null, 'row-figure');
      let views = 'Views unavailable';
      if (Number.isFinite(page.views.value)) views = count.format(page.views.value) + ' views' + (page.views.status === 'partial' ? ' (limited)' : '');
      else if (page.views.status === 'shared') views = 'Shared page views';
      else if (page.views.status === 'unreported') views = 'Views pending';
      else if (page.views.status === 'partial') views = 'Views limited';
      figures.append(element('b', count.format(page.total) + (page.total === 1 ? ' enquiry' : ' enquiries')), element('small', views));
      link.append(title, figures);
      list.append(link);
    }
    if (!list.childElementCount) list.append(element('p','No enquiries attributed to a page in this period.'));
    const notes = [];
    if (pages.length && data.gaEnd >= data.period.start) notes.push('GA4 views through ' + shortDate(data.gaEnd));
    if (unassigned) notes.push(count.format(unassigned) + ' without a matched page');
    $('top-pages-note').textContent = notes.join(' · ');
  }
  let active, enquiryRequest, enquiryQuery, lastOverviewRefresh = 0;
  const presets = ['today', '7', '28', 'month', 'lastmonth', '90', 'custom'];
  const isoDay = (d) => d.toISOString().slice(0, 10);
  const muscatToday = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
  const spanDays = (from, to) => Math.round((Date.parse(to + 'T12:00:00Z') - Date.parse(from + 'T12:00:00Z')) / 864e5) + 1;
  // Turns the picked range into the days + through pair every report endpoint understands.
  function rangeFrom(params) {
    const today = muscatToday();
    let key = params.get('range') || (['7', '28', '90'].includes(params.get('days')) ? params.get('days') : '28');
    if (!presets.includes(key)) key = '28';
    if (key === 'today') return {key, days: '1', through: today};
    if (key === 'month') return {key, days: String(Number(today.slice(8, 10))), through: today};
    if (key === 'lastmonth') {
      const end = new Date(today.slice(0, 8) + '01T12:00:00Z'); end.setUTCDate(0);
      return {key, days: String(end.getUTCDate()), through: isoDay(end)};
    }
    if (key === 'custom') {
      const from = params.get('from') || '', to = params.get('to') || '', ok = /^\d{4}-\d{2}-\d{2}$/;
      if (ok.test(from) && ok.test(to) && from <= to && to <= today && spanDays(from, to) <= 400) return {key, days: String(spanDays(from, to)), through: to, from};
      return {key: '28', days: '28', through: null};
    }
    return {key, days: key, through: params.get('through')};
  }
  function rangeLabel(range) {
    if (range.key === 'custom') return shortDate(range.from) + ' – ' + shortDate(range.through, true);
    return {today: 'Today', '7': '7 days', '28': '28 days', month: 'This month', lastmonth: 'Last month', '90': '90 days'}[range.key];
  }
  function load() {
    lastOverviewRefresh = Date.now();
    active?.abort();
    const controller = new AbortController();
    active = controller;
    const params = new URLSearchParams(location.search);
    const range = rangeFrom(params), days = range.days, through = range.through;
    setReportLinks(days, through);
    loadWebsite(days, controller, through);
    refreshLiveActivity();
    $('enquiry-order').value = params.get('queue') === 'latest' ? 'latest' : 'priority';
    for (const chip of document.querySelectorAll('[data-range]')) {
      chip.setAttribute('aria-pressed', String(chip.dataset.range === range.key));
      if (chip.dataset.range === 'custom') chip.textContent = range.key === 'custom' ? rangeLabel(range) : 'Custom';
    }
    const query = new URLSearchParams({
      days,
      ...(through ? { through } : {}),
      ...(demo ? { demo: '1' } : {}),
    });
    $('top-pages-note').textContent = '';
    loadList('brief-funnel', 'brief-funnel', query, controller, renderFunnel, 'Contact funnel unavailable. Refresh to retry.');
    loadList('top-pages-list', 'top-pages', query, controller, renderPages, 'Page attribution unavailable. Refresh to retry.');
    enquiryQuery = query;
    return loadEnquiryPanels();
  }
  async function loadEnquiryPanels() {
    enquiryRequest?.abort();
    const controller = new AbortController();
    enquiryRequest = controller;
    $('report-error').hidden = true;
    $('report-status').textContent = 'Loading reports…';
    for (const el of document.querySelectorAll('[data-metric]')) el.textContent = '—';
    for (const el of document.querySelectorAll('[data-receipts]')) el.removeAttribute('href');
    $('period-label').textContent = '';
    $('reply-coverage').textContent = 'Loading reply history…';
    $('volume-plot').replaceChildren();
    $('plot-start').textContent = '';
    $('plot-end').textContent = '';
    loadQueue();
    $('quotes-all').textContent = 'View all';
    loadList('quote-list', 'quotes', demo ? 'demo=1' : '', controller, renderQuotes, 'Quotes unavailable. Refresh to retry.');
    try {
      const response = await fetch('/admin/overview/?' + enquiryQuery, {
        cache: 'no-store',
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(18000)]),
      });
      if (!response.ok)
        throw new Error(
          response.status === 401
            ? 'Sign in again to see private enquiry totals.'
            : response.status === 400
              ? 'Choose a valid report period.'
              : 'Enquiry totals are unavailable. Refresh to retry.',
        );
      const data = await response.json();
      if (controller !== enquiryRequest) return;
      const { period } = data,
        summary = demo ? sampleSummary(data) : data.summary;
      for (const el of document.querySelectorAll('[data-metric]')) {
        const key = el.dataset.metric;
        el.textContent = key === 'median' ? duration(summary.medianSeconds) : count.format(summary[key]);
      }
      $('period-label').textContent =
        shortDate(period.start, period.start.slice(0, 4) !== period.end.slice(0, 4)) + ' – ' + shortDate(period.end, true) + ' · Muscat';
      $('reply-coverage').textContent =
        count.format(summary.replied) + ' of ' + count.format(summary.submitted) + ' enquiries have a logged reply.';
      $('plot-start').textContent = shortDate(period.start);
      $('plot-end').textContent = shortDate(period.end);
      setLinks(period);
      drawVolume(period, summary.daily);
      $('report-status').textContent = 'Enquiry totals updated.';
    } catch (err) {
      if (controller !== enquiryRequest) return;
      $('report-error').textContent =
        err.name === 'TimeoutError' ? 'Enquiry totals timed out. Refresh to retry.' : err.message;
      $('report-error').hidden = false;
      $('reply-coverage').textContent = 'Reply history unavailable.';
      $('report-status').textContent = '';
    }
  }
  $('enquiry-order').onchange = () => {
    const url = new URL(location.href);
    if ($('enquiry-order').value === 'latest') url.searchParams.set('queue', 'latest');
    else url.searchParams.delete('queue');
    history.replaceState(history.state, '', url);
    loadQueue();
  };
  function applyRange(key, from, to) {
    const u = new URL(location.href);
    for (const name of ['days', 'through', 'from', 'to']) u.searchParams.delete(name);
    u.searchParams.set('range', key);
    if (key === 'custom') { u.searchParams.set('from', from); u.searchParams.set('to', to); }
    history.pushState({}, '', u);
    load();
  }
  const rangeDialog = $('range-dialog');
  document.querySelector('.range-chips').onclick = (event) => {
    const key = event.target.closest('[data-range]')?.dataset.range;
    if (!key) return;
    if (key !== 'custom') return applyRange(key);
    const current = rangeFrom(new URLSearchParams(location.search)), today = muscatToday();
    $('range-from').max = $('range-to').max = today;
    $('range-to').value = current.through || today;
    if (!$('range-from').value) { const d = new Date(today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 13); $('range-from').value = isoDay(d); }
    $('range-error').hidden = true;
    rangeDialog.showModal();
  };
  const closeRange = () => rangeDialog.close();
  $('range-cancel').onclick = closeRange;
  rangeDialog.addEventListener('cancel', (event) => { event.preventDefault(); closeRange(); });
  $('range-form').onsubmit = (event) => {
    event.preventDefault();
    const from = $('range-from').value, to = $('range-to').value;
    const problem = !from || !to ? 'Pick both dates.' : from > to ? 'The start date must be before the end date.' : to > muscatToday() ? 'The end date cannot be in the future.' : spanDays(from, to) > 400 ? 'Pick 400 days or fewer.' : '';
    if (problem) { $('range-error').textContent = problem; $('range-error').hidden = false; return; }
    rangeDialog.close();
    applyRange('custom', from, to);
  };
  const capture = $('capture-dialog'), form = $('capture-form');
  let draftId, saving = false;
  $('add-enquiry').onclick = () => {
    draftId ||= crypto.randomUUID();
    capture.showModal();
  };
  $('capture-close').onclick = () => capture.close();
  capture.addEventListener('cancel', event => { if (saving) event.preventDefault(); });
  function requirePlan() {
    const planned = Boolean(form.elements.next_action.value.trim() || form.elements.due_on.value);
    form.elements.next_action.required = planned;
    form.elements.due_on.required = planned;
  }
  form.oninput = () => { requirePlan(); $('capture-error').textContent = ''; };
  form.addEventListener('invalid', event => {
    if (event.target.closest('#capture-plan')) $('capture-plan').open = true;
  }, true);
  form.onsubmit = async event => {
    event.preventDefault();
    if (saving) return;
    const payload = {id:draftId, ...Object.fromEntries(new FormData(form))};
    const controls = [...form.querySelectorAll('input,textarea,button')];
    saving = true;
    controls.forEach(control => { control.disabled = true; });
    const submit = form.querySelector('[type=submit]');
    submit.textContent = 'Saving…';
    try {
      const response = await fetch('/admin/manual-enquiry/' + (demo ? '?demo=1' : ''), {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload), signal:AbortSignal.timeout(18000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save. Try again.');
      if (demo) {
        const seed = await fetch('/admin/enquiries/?demo=1').then(response => response.json());
        const day = dayFormat.format(new Date()), now = new Date().toISOString();
        const records = previewRows(seed.rows, day).filter(row => row.id !== result.id);
        records.unshift({...result.row, status:'new', created_at:now, updated_at:now, notes:'', history:[], first_replied_at:null});
        sessionStorage.setItem('portfolio-enquiries-demo-v3', JSON.stringify({day, rows:records}));
      }
      $('open-saved').href = adminLink({view:'enquiries', receipt:result.id});
      $('enquiry-saved').hidden = false;
      draftId = null;
      form.reset();
      requirePlan();
      $('capture-plan').open = false;
      capture.close();
      load();
    } catch (error) {
      $('capture-error').textContent = error.name === 'TimeoutError' || error instanceof TypeError
        ? 'Save could not be confirmed. Your entry is here. Retry to check it.' : error.message;
    } finally {
      saving = false;
      controls.forEach(control => { control.disabled = false; });
      submit.textContent = 'Save enquiry';
    }
  };
  $('refresh-overview').onclick = load;
  window.addEventListener('popstate', load);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) load();
  });
  setInterval(refreshLiveActivity, 30000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (Date.now() - lastOverviewRefresh >= 30000) load();
    else refreshLiveActivity();
  });
  load();
})();
