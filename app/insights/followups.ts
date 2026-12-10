import { portfolioRestResponse } from './enquiries';

import { validQuoteAmount } from './quotes';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const scheduleViews = ['due', 'overdue', 'today', 'upcoming', 'scheduled'];
export function muscatDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Muscat',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}
export class WorkflowError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}
const invalid = (message: string): never => {
  throw new WorkflowError(400, message);
};
export function validDate(value: unknown) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const stamp = Date.parse(value + 'T12:00:00Z');
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value;
}
function timestamp(value: unknown) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
    validDate(value.slice(0, 10)) &&
    Number.isFinite(Date.parse(value))
  );
}
export async function saveWorkflow(input: Record<string, unknown>) {
  if (
    !input ||
    !uuid.test(String(input.id)) ||
    !uuid.test(String(input.requestId)) ||
    !timestamp(input.expectedUpdatedAt)
  )
    invalid('Invalid enquiry or version.');
  const raw = input.action as Record<string, unknown>;
  if (!raw || typeof raw !== 'object') invalid('Choose an action.');
  let action: Record<string, unknown>;
  switch (raw.kind) {
    case 'quote': {
      if (!validQuoteAmount(raw.amount, raw.currency)) invalid('Check the amount and decimal places for this currency.');
      if (!validDate(raw.sent_on) || String(raw.sent_on) > muscatDate()) invalid('Choose a sent date up to today.');
      if (raw.followup_on != null && (!validDate(raw.followup_on) || String(raw.followup_on) < String(raw.sent_on)))
        invalid('Choose a follow-up on or after the quote date.');
      action = { kind: 'quote', amount: raw.amount, currency: raw.currency, sent_on: raw.sent_on, followup_on: raw.followup_on ?? null };
      break;
    }
    case 'schedule': {
      const text = typeof raw.action === 'string' ? raw.action.trim() : '';
      if (!text || text.length > 200 || !validDate(raw.due_on)) invalid('Enter a next action and a valid date.');
      action = { kind: 'schedule', action: text, due_on: raw.due_on };
      break;
    }
    case 'update': {
      if (
        !['new', 'read', 'contacted', 'qualified', 'won', 'lost', 'spam'].includes(String(raw.status)) ||
        typeof raw.note !== 'string' ||
        raw.note.length > 2000
      )
        invalid('Choose a status and keep the note within 2,000 characters.');
      action = { kind: 'update', status: raw.status, note: String(raw.note).trim() };
      break;
    }
    case 'reply':
      if (
        !['Email', 'WhatsApp', 'Phone', 'Other'].includes(String(raw.channel)) ||
        (raw.sent_at != null && !timestamp(raw.sent_at))
      )
        invalid('Choose a reply channel and valid sent time.');
      action = { kind: 'reply', channel: raw.channel, sent_at: raw.sent_at ?? null };
      break;
    case 'complete':
      action = { kind: 'complete' };
      break;
    default:
      return invalid('Unknown action.');
  }
  const rpc = action.kind === 'quote' ? 'portfolio_record_enquiry_quote' : 'portfolio_apply_enquiry_action';
  const response = await portfolioRestResponse('rpc/' + rpc, 'POST', {
    p_id: input.id,
    p_request: input.requestId,
    p_expected: input.expectedUpdatedAt,
    p_action: action,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    if (['PT400', 'PT409'].includes(error.code)) throw new WorkflowError(response.status, error.message);
    if (error.code === 'P0002') throw new WorkflowError(404, 'Enquiry no longer available.');
    throw new WorkflowError(503, 'The change could not be confirmed. Retry to check it.');
  }
  const data = await response.json();
  return { row: Array.isArray(data) ? data[0] : data };
}
export async function enquiryHistory(url: URL) {
  const id = url.searchParams.get('id') || '',
    before = url.searchParams.get('before');
  if (!uuid.test(id) || (before !== null && !/^[1-9]\d{0,17}$/.test(before)))
    invalid('Invalid enquiry history request.');
  const query = new URLSearchParams({
    select: 'id,recorded_at,changes',
    enquiry_id: 'eq.' + id,
    order: 'id.desc',
    limit: '26',
  });
  if (before) query.set('id', 'lt.' + before);
  const response = await portfolioRestResponse('portfolio_enquiry_events?' + query);
  if (!response.ok) throw new WorkflowError(503, 'History could not be loaded.');
  const rows = await response.json();
  return { rows: rows.slice(0, 25), next: rows.length > 25 ? String(rows[24].id) : null };
}
