import { quoteCurrencies } from './quotes';
import { workspaceStart } from './workspace-shell';
import { contentItems } from './content-catalog';
import type { inboxScope } from './inbox';
export function inboxShell(mode: 'live' | 'demo', followups = false, scope?: ReturnType<typeof inboxScope>, mail = false) {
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
        ['needs-reply', 'Reply first'],
        ['quotes', 'Quoted'],
        ['due', 'Due'],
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
<div class="heading"><div><h1>${followups ? 'Follow-ups' : 'Enquiries'}</h1><p id="count" role="status">Loading enquiries…</p></div><button type="button" id="refresh" class="icon-pill" aria-label="Refresh"><i data-icon="refresh"></i></button></div>
${followups ? '' : `<div class="counters" aria-label="Enquiry counters"><button type="button" class="counter c-orange" data-filter="needs-reply"><span>To reply</span><b data-count="needs-reply">–</b></button><button type="button" class="counter c-yellow" data-filter="due"><span>Follow-ups due</span><b data-count="due">–</b></button><button type="button" class="counter c-black" data-filter="quotes"><span>Quoted</span><b data-count="quotes">–</b></button></div>`}
<p id="warning" role="status" hidden></p>
<div class="columns" id="columns"><section class="queue panel" aria-label="Enquiry list"><div class="queue-tools"><label class="search"><i data-icon="search"></i><input id="search" type="search" maxlength="100" placeholder="Search ${name.toLowerCase()}" aria-label="Search ${name.toLowerCase()}" autocomplete="off"></label>
<div class="filters" aria-label="Filter enquiries">${filters.map(([key, label], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`).join('')}<label class="specific" ${followups ? 'hidden' : ''}><span class="sr">Status filter</span><select id="status-filter"><option value="">Status</option>${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label></div></div>
<div id="rows" aria-busy="true"><p class="empty">Loading enquiries…</p></div><div id="paging" class="paging" hidden><button id="prev" type="button">Previous</button><span id="page-label"></span><button id="next" type="button">Next</button></div></section>
<span class="sr" id="reader-status" role="status"></span><section id="detail" class="detail panel" aria-label="Selected enquiry"><p class="empty">Select an enquiry to read its brief.</p></section></div>
<footer><div><span id="fresh"></span><small class="export-coverage">CSV includes contact details and private notes across all matching pages.</small><small class="shortcuts">Keys: J / K next · previous, R reply, F follow-up, / search</small></div><button id="export" type="button" disabled>Export matching enquiries</button></footer></main></div>
<dialog id="quick-reply" aria-labelledby="quick-title" data-mail="${mail ? 'ready' : 'off'}">
<div class="quick-head"><h2 id="quick-title">Reply</h2><button type="button" id="quick-close" aria-label="Close reply"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="1.8"><path d="m5 5 10 10M15 5 5 15"/></svg></button></div>
<p id="quick-person" dir="auto"></p>
<label>Reply via<select id="quick-channel"><option>Email</option><option>WhatsApp</option><option value="copy">Copy for another app</option></select></label>
<p id="quick-recipient"></p>
<label id="quick-subject-field">Subject<input id="quick-subject" type="text" maxlength="200" autocomplete="off" dir="auto"></label>
<div class="quick-options"><label>Template<select id="quick-template"><option value="brief">Request a brief</option><option value="call">Arrange a call</option><option value="quote">Follow up on a quote</option></select></label>
<label>Language<select id="quick-language"><option value="en" lang="en">English</option><option value="ar" lang="ar">العربية</option></select></label></div>
<label>Message<textarea id="quick-message" maxlength="5000" rows="8"></textarea></label>
<p id="quick-mail-note" class="quick-mail-note" hidden></p>
<div class="quick-send"><button type="button" class="primary" id="quick-gmail" hidden>Send from my Gmail</button><a class="primary" id="quick-open" rel="noopener noreferrer" referrerpolicy="no-referrer"></a><button type="button" id="quick-copy" class="secondary">Copy text</button></div>
<p role="status" id="quick-feedback"></p><button type="button" class="secondary" id="quick-record" hidden>Record sent reply</button>
</dialog>
<dialog id="editor" aria-labelledby="editor-title"><form id="edit-form"><h2 id="editor-title">Update enquiry</h2><p id="edit-person"></p><label id="status-field">Status<select id="edit-status">${['New', 'Read', 'Contacted', 'Qualified', 'Won', 'Lost', 'Spam'].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join('')}</select></label><label id="note-field">Add a private note<textarea id="notes" maxlength="2000" rows="5"></textarea></label>
<fieldset id="quote-field" class="quote-fields" hidden><legend class="sr">Quote details</legend><div class="quote-money"><label>Amount<input id="quote-amount" inputmode="decimal" type="text" required maxlength="22" dir="ltr" autocomplete="off"></label><label>Currency<select id="quote-currency">${Object.entries(quoteCurrencies).map(([code, digits]) => `<option data-decimals="${digits}">${code}</option>`).join('')}</select></label></div>
<label>Date sent · Muscat<input id="quote-sent" type="date" required></label><label>Next follow-up (optional)<input id="quote-followup" type="date"></label><small id="quote-existing"></small></fieldset>
<label id="action-field" hidden>Next action<input id="next-action" maxlength="200" autocomplete="off"></label><label id="date-field" hidden>Due date · Muscat<input id="due-on" type="date"></label>
<label id="channel-field" hidden>Reply channel<select id="reply-channel">${['Email', 'WhatsApp', 'Phone', 'Other'].map((v) => `<option>${v}</option>`).join('')}</select></label>
<fieldset id="sent-field" hidden><legend>Sent at · Muscat</legend><label>Reply date<input id="sent-date" type="date"></label><div class="reply-clock" id="reply-clock" hidden><label>Hour<select id="sent-hour">${Array.from({length:12}, (_, i) => `<option>${i+1}</option>`).join('')}</select></label><label>Minute<input id="sent-minute" type="number" min="0" max="59" step="1" inputmode="numeric" required></label><label>AM/PM<select id="sent-period"><option>AM</option><option>PM</option></select></label></div><small>Leave the date blank to record the current time.</small></fieldset><p id="dialog-hint"></p><p id="edit-error" role="alert"></p><div class="actions"><button class="secondary" type="button" id="cancel-edit">Cancel</button><button class="primary" type="submit" id="save-edit">Save changes</button></div></form></dialog>
<div class="toast" id="toast" role="status"></div></body></html>`
  );
}
