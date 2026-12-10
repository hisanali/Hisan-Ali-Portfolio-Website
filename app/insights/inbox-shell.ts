import { workspaceStart } from './workspace-shell';
import { contentItems } from './content-catalog';
import type { inboxScope } from './inbox';
export function inboxShell(mode: 'live' | 'demo', followups = false, scope?: ReturnType<typeof inboxScope>) {
  const demo = mode === 'demo';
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
  const scopeName = scope?.report
    ? { receipts: 'Submitted briefs', won: 'Recorded wins', lost: 'Recorded losses' }[scope.report]
    : scope?.source === 'unassigned'
      ? 'Unassigned'
      : contentItems.get(scope?.source || '')?.title;
  const escaped = (text: string) =>
    text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
  const sourceLink = scope
    ? '/admin/?' +
      new URLSearchParams({
        ...(scope.source ? { view: 'content', item: scope.source } : { view: 'overview' }),
        days: String(scope.days),
        through: scope.end,
        ...(demo ? { demo: '1' } : {}),
      })
    : '';
  return (
    workspaceStart(mode, followups ? 'followups' : 'enquiries') +
    `
${scope ? '<p class="source-scope"><a href="' + escaped(sourceLink) + '"><i data-ui-arrow="left" aria-hidden="true"></i> ' + escaped(scope?.report ? 'Overview' : scopeName || 'Content') + '</a> · ' + (scope.report ? escaped(scopeName || '') + ' · ' : '') + scope.start + ' – ' + scope.end + ' · Muscat</p>' : ''}
<div class="heading"><div><h1>${name}</h1><p id="count" role="status">Loading enquiries…</p></div><button type="button" id="refresh" class="secondary"><i data-icon="refresh"></i>Refresh</button></div>
<p id="warning" role="status" hidden></p>
<div class="columns" id="columns"><section class="queue panel" aria-label="Enquiry list"><div class="queue-tools"><label class="search"><i data-icon="search"></i><input id="search" type="search" maxlength="100" placeholder="Search ${name.toLowerCase()}" aria-label="Search ${name.toLowerCase()}" autocomplete="off"></label>
<div class="filters" aria-label="Filter enquiries">${filters.map(([key, label], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`).join('')}<label class="specific" ${followups ? 'hidden' : ''}><span class="sr">Status filter</span><select id="status-filter"><option value="">Status…</option>${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label></div></div>
<div id="rows" aria-busy="true"><p class="empty">Loading enquiries…</p></div><div id="paging" class="paging" hidden><button id="prev" type="button">Previous</button><span id="page-label"></span><button id="next" type="button">Next</button></div></section>
<span class="sr" id="reader-status" role="status"></span><section id="detail" class="detail panel" aria-label="Selected enquiry"><p class="empty">Select an enquiry to read its brief.</p></section></div>
<footer><div><span id="fresh"></span><small class="export-coverage">CSV includes contact details and private notes across all matching pages.</small></div><button id="export" type="button" disabled>Export matching enquiries</button></footer></main></div>
<dialog id="editor" aria-labelledby="editor-title"><form id="edit-form"><h2 id="editor-title">Update enquiry</h2><p id="edit-person"></p><label id="status-field">Status<select id="edit-status">${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label><label id="note-field">Add a private note<textarea id="notes" maxlength="2000" rows="5"></textarea></label>
<label id="action-field" hidden>Next action<input id="next-action" maxlength="200" autocomplete="off"></label><label id="date-field" hidden>Due date · Muscat<input id="due-on" type="date"></label>
<label id="channel-field" hidden>Reply channel<select id="reply-channel">${['Email', 'WhatsApp', 'Phone', 'Other'].map((v) => `<option>${v}</option>`).join('')}</select></label>
<fieldset id="sent-field" hidden><legend>Sent at · Muscat</legend><label>Reply date<input id="sent-date" type="date"></label><div class="reply-clock" id="reply-clock" hidden><label>Hour<select id="sent-hour">${Array.from({length:12}, (_, i) => `<option>${i+1}</option>`).join('')}</select></label><label>Minute<input id="sent-minute" type="number" min="0" max="59" step="1" inputmode="numeric" required></label><label>AM/PM<select id="sent-period"><option>AM</option><option>PM</option></select></label></div><small>Leave the date blank to record the current time.</small></fieldset><p id="dialog-hint"></p><p id="edit-error" role="alert"></p><div class="actions"><button class="secondary" type="button" id="cancel-edit">Cancel</button><button class="primary" type="submit" id="save-edit">Save changes</button></div></form></dialog>
<div class="toast" id="toast" role="status"></div></body></html>`
  );
}
