export function inboxShell(mode: 'live' | 'demo', followups = false) {
  const demo = mode === 'demo';
  const link = (view: string) => '/admin/?' + (demo ? 'demo=1&amp;' : '') + 'view=' + view;
  const name = followups ? 'Follow-ups' : 'Enquiries';
  const filters = followups
    ? [
        ['due', 'Due now'],
        ['overdue', 'Overdue'],
        ['today', 'Today'],
        ['upcoming', 'Upcoming'],
        ['scheduled', 'All'],
      ]
    : [
        ['open', 'Open'],
        ['needs-reply', 'Needs reply'],
        ['new', 'New'],
        ['closed', 'Closed'],
        ['all', 'All'],
      ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${name} · Hisan Ali admin</title><link rel="icon" href="/desk/icons/icon-192.png"><link rel="stylesheet" href="/insights/inbox.css"><script src="/insights/theme.js"></script><script defer src="/insights/inbox.js"></script></head>
<body data-mode="${mode}" data-view="${followups ? 'followups' : 'enquiries'}"><a class="skip" href="#main">Skip to ${name.toLowerCase()}</a><div class="workspace">
<aside id="sidebar" aria-label="Admin navigation"><a class="brand" href="/admin/${demo ? '?demo=1' : ''}"><span class="mark">h.</span><span><b>Hisan Ali</b><small>Portfolio admin</small></span></a>
<nav aria-label="Workspace"><p>Workspace</p><a ${followups ? '' : 'class="active" aria-current="page"'} href="/admin/${demo ? '?demo=1' : ''}"><i data-icon="inbox"></i>Enquiries</a><a ${followups ? 'class="active" aria-current="page"' : ''} href="${link('followups')}"><i data-icon="clock"></i>Follow-ups</a><p>Performance</p><a href="${link('pages')}"><i data-icon="pages"></i>Content</a><a href="${link('overview')}"><i data-icon="chart"></i>Reports</a><p>Manage</p><a href="${link('sources')}"><i data-icon="link"></i>Connections</a><a href="${link('sheet')}"><i data-icon="sheet"></i>Response sheet</a></nav>
<div class="owner"><img src="/desk/img/portrait-sm.webp" alt=""><div><b>Hisan Ali</b><small>Workspace owner</small></div></div></aside>
<main id="main" tabindex="-1"><header class="top"><button id="menu" type="button" aria-expanded="false" aria-controls="sidebar"><i data-icon="menu"></i> Workspace</button><span class="crumb">Workspace &nbsp;/&nbsp; <b>${name}</b></span><div class="tools"><span class="mode">${demo ? 'Fictional enquiries' : 'Private workspace'}</span><button id="theme" type="button" aria-label="Toggle theme" title="Toggle theme"><i data-icon="theme"></i></button>${demo ? '' : '<form action="/admin/logout/" method="post"><button title="Sign out" aria-label="Sign out"><i data-icon="logout"></i></button></form>'}</div></header>
<div class="heading"><div><h1>${name}</h1><p id="count" role="status">Loading enquiries…</p></div><button type="button" id="refresh" class="secondary"><i data-icon="refresh"></i>Refresh</button></div>
<p id="warning" role="status" hidden></p>
<div class="columns" id="columns"><section class="queue panel" aria-label="Enquiry list"><div class="queue-tools"><label class="search"><i data-icon="search"></i><input id="search" type="search" maxlength="100" placeholder="Search ${name.toLowerCase()}" aria-label="Search ${name.toLowerCase()}" autocomplete="off"></label>
<div class="filters" aria-label="Filter enquiries">${filters.map(([key, label], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`).join('')}<label class="specific" ${followups ? 'hidden' : ''}><span class="sr">Status filter</span><select id="status-filter"><option value="">Status…</option>${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label></div></div>
<div id="rows" aria-busy="true"><p class="empty">Loading enquiries…</p></div><div id="paging" class="paging" hidden><button id="prev" type="button">Previous</button><span id="page-label"></span><button id="next" type="button">Next</button></div></section>
<section id="detail" class="detail panel" aria-label="Selected enquiry"><p class="empty">Select an enquiry to read its brief.</p></section></div>
<footer><span id="fresh"></span><button id="export" type="button" disabled>Export matching enquiries</button></footer></main></div>
<dialog id="editor" aria-labelledby="editor-title"><form id="edit-form"><h2 id="editor-title">Update enquiry</h2><p id="edit-person"></p><label id="status-field">Status<select id="edit-status">${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label><label id="note-field">Add a private note<textarea id="notes" maxlength="2000" rows="5"></textarea></label>
<label id="action-field" hidden>Next action<input id="next-action" maxlength="200" autocomplete="off"></label><label id="date-field" hidden>Due date · Muscat<input id="due-on" type="date"></label>
<label id="channel-field" hidden>Reply channel<select id="reply-channel">${['Email', 'WhatsApp', 'Phone', 'Other'].map((v) => `<option>${v}</option>`).join('')}</select></label>
<label id="sent-field" hidden>Sent at · Muscat<input id="sent-at" type="datetime-local"><small>Leave blank to record the current time.</small></label><p id="dialog-hint"></p><p id="edit-error" role="alert"></p><div class="actions"><button class="secondary" type="button" id="cancel-edit">Cancel</button><button class="primary" type="submit" id="save-edit">Save changes</button></div></form></dialog>
<div class="toast" id="toast" role="status"></div></body></html>`;
}
