import { workspaceStart } from './workspace-shell';
import { SHEET_URL } from './enquiries';
import { connectionIds } from './connections';

const sources = {
  inbox: ['inbox', 'Private inbox', 'Enquiry storage', 'Enquiries', 'enquiries'],
  mirror: ['link', 'Form mirror', 'Delivery receipts', 'Review response sheet', 'sheet'],
  sheet: ['sheet', 'Response sheet', 'Historical Google Forms responses', 'Browse responses', 'sheet'],
  ga: ['chart', 'Google Analytics', 'Website traffic and engagement', 'Open traffic report', 'report&report=traffic'],
  search: ['search', 'Search Console', 'Google Search visibility', 'Open search report', 'report&report=seo'],
};
export function connectionsShell(mode: 'live' | 'demo') {
  const demo = mode === 'demo',
    suffix = demo ? '&amp;demo=1' : '';
  const cards = connectionIds
    .map((id) => {
      const [icon, title, subtitle, action, view] = sources[id];
      return `<article class="connection" data-source="${id}"><header><span class="source-mark ${id}"><i data-icon="${icon}"></i></span><div><h2>${title}</h2><small>${subtitle}</small></div><span class="source-state">Checking</span></header><strong class="reading">Checking source…</strong><p class="coverage"></p><small class="checked"></small><div class="source-actions"><a href="/admin/?${view ? 'view=' + view.replaceAll('&', '&amp;') : ''}${suffix}">${action} <i data-ui-arrow="out" aria-hidden="true"></i></a><button type="button" data-retry="${id}" aria-label="Check ${title} again">Check again</button></div></article>`;
    })
    .join('');
  return (
    workspaceStart(mode, 'connections') +
    `<div class="manage-head"><div><h1>Connections</h1><p>Source status and reporting coverage.</p></div><button class="secondary" id="check-all"><i data-icon="refresh"></i>Check all</button></div><div class="connections-grid">${cards}</div><div class="connection-links"><a href="/admin/?view=report&amp;report=sources${suffix}">Tracking diagnostics &amp; metric definitions</a>${demo ? '' : '<a class="manage-reconnect" href="/admin/login/?view=sources">Reconnect owner Google account</a>'}</div><p id="manage-status" role="status" class="sr"></p></main></div></body></html>`
  );
}

export function sheetShell(mode: 'live' | 'demo') {
  const demo = mode === 'demo';
  return (
    workspaceStart(mode, 'sheet') +
    `<div class="manage-head"><div><a class="back-link" href="/admin/?view=sources${demo ? '&amp;demo=1' : ''}"><i data-ui-arrow="left" aria-hidden="true"></i> Connections</a><h1>Response sheet</h1><p>Historical Google Forms responses · read only.</p></div><button class="secondary" id="sheet-refresh"><i data-icon="refresh"></i>Refresh</button></div>
<p class="source-warning" id="sheet-warning" role="status" hidden></p>
<div class="archive-tools"><label class="search"><i data-icon="search"></i><input id="sheet-search" maxlength="160" type="search" aria-label="Search all retrieved responses" placeholder="Find a name, brief or receipt ID"></label><button id="sheet-export" type="button" class="secondary" disabled>Export matching rows</button></div>
<p id="sheet-count" role="status">Loading responses…</p><div class="sheet-list" id="sheet-list" aria-busy="true"></div><div class="archive-pager" id="sheet-pager" hidden><button id="sheet-prev" class="secondary">Previous</button><span id="sheet-page"></span><button id="sheet-next" class="secondary">Next</button></div>
<div class="archive-coverage"><span id="sheet-fresh"></span><span>Columns A–H · first 4,999 response rows. CSV includes all matching rows in this range.</span>${demo ? '' : `<a href="${SHEET_URL}" target="_blank" rel="noopener">Open original spreadsheet <i data-ui-arrow="out" aria-hidden="true"></i></a><a href="/admin/login/?view=sheet" hidden id="sheet-reconnect">Reconnect Google</a>`}</div>
<dialog id="sheet-detail" aria-labelledby="response-title"><button id="close-response" class="secondary" autofocus>Close</button><p id="response-row"></p><h2 dir="auto" id="response-title"></h2><dl id="response-fields"></dl></dialog></main></div></body></html>`
  );
}
