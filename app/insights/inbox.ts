import { portfolioRestResponse, enquiryResponse, quoted, visibleEnquiries } from './enquiry-storage';

import { contentScope, contentPaths, contentPeriod } from './content-catalog';
import { muscatDate, scheduleViews } from './followups';

const inboxPageSize = 25;
const statuses: Record<string, string> = {
  open: 'in.(new,read,contacted,qualified)',
  new: 'eq.new',
  closed: 'in.(won,lost,spam)',
  read: 'eq.read',
  contacted: 'eq.contacted',
  qualified: 'eq.qualified',
  won: 'eq.won',
  lost: 'eq.lost',
  spam: 'eq.spam',
};
const searchFields = [
  'name',
  'email',
  'phone',
  'subject',
  'company',
  'service',
  'message',
  'goal',
  'source_page',
  'source_path',
  'source_name',
  'manual_contact',
  'source_id',
  'service_name',
  'service_mix',
  'market',
  'language',
  'website',
  'budget',
  'reply',
];

function exactCount(response: Response) {
  const count = response.headers.get('content-range')?.match(/\/(\d+)$/);
  if (!count) throw new Error('Inbox count unavailable');
  return Number(count[1]);
}

export function inboxScope(url: URL) {
  const content = contentScope(url);
  if (content) return { ...content, report: undefined };
  if (!url.searchParams.has('report')) return undefined;
  const report = url.searchParams.get('report');
  if (report !== 'receipts' && report !== 'won' && report !== 'lost') throw new Error('Invalid report selection');
  return { ...contentPeriod(url), report, source: undefined };
}

export function inboxFilters(url: URL) {
  const page = Number(url.searchParams.get('page') || '1');
  const scope = inboxScope(url);
  const filter = url.searchParams.get('filter') || (scope ? 'all' : 'open');
  const receipt = url.searchParams.get('receipt');
  const q = (url.searchParams.get('q') || '').trim();
  if (
    (receipt !== null && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(receipt)) ||
    !Number.isSafeInteger(page) ||
    page < 1 ||
    !Number.isSafeInteger(page * inboxPageSize) ||
    (filter !== 'all' &&
      filter !== 'needs-reply' && filter !== 'quotes' &&
      !scheduleViews.includes(filter) &&
      !Object.hasOwn(statuses, filter)) ||
    q.length > 100
  )
    throw new Error('Invalid inbox filters');
  return { page, filter, q, ...(receipt ? { receipt } : {}), ...(scope ? { scope } : {}) };
}

function filterPendingQuotes(query: URLSearchParams) {
  query.set('status', statuses.open);
  query.set('quote_sent_on', 'not.is.null');
  query.set('order', 'quote_sent_on.asc,created_at.asc,id.asc');
}

export async function pendingQuotes() {
  const query = visibleEnquiries();
  filterPendingQuotes(query);
  query.set('select', 'id,quote_amount,quote_currency,quote_sent_on,due_on,name:details->>name,subject:details->>subject');
  query.set('limit', '3');
  const response = await enquiryResponse('?' + query, 'GET', undefined, 'count=exact');
  if (!response.ok) throw new Error('Quotes unavailable');
  return {rows: await response.json(), total: exactCount(response)};
}

export async function loadInboxPage({ page, filter, q, scope, receipt }: ReturnType<typeof inboxFilters>) {
  const query = visibleEnquiries();
  if (receipt) query.set('id', 'eq.' + receipt);
  const scheduled = scheduleViews.includes(filter);
  const today = muscatDate();
  if (scheduled) {
    query.set('status', statuses.open);
    const dates: Record<string, string> = {
      due: 'lte.' + today,
      overdue: 'lt.' + today,
      today: 'eq.' + today,
      upcoming: 'gt.' + today,
      scheduled: 'not.is.null',
    };
    query.set('due_on', dates[filter]);
  } else if (filter === 'quotes') {
    filterPendingQuotes(query);
  } else if (filter === 'needs-reply') {
    query.set('status', 'in.(new,read)');
    query.set('first_replied_at', 'is.null');
  } else if (filter !== 'all') query.set('status', statuses[filter]);
  if (q) {
    const literal = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const fields = searchFields.map((key) => {
      // Treat spaces in a template name as path separators when searching a source slug.
      const pattern = ['source_page', 'source_path', 'source_id', 'service'].includes(key)
        ? literal.replace(/\s+/g, '[- /]+')
        : literal;
      return `details->>${key}.imatch.${quoted(pattern)}`;
    });
    if (/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(q)) fields.push('id.eq.' + q);
    if (scheduled) fields.push('next_action.imatch.' + quoted(literal));
    query.set('or', '(' + fields.join(',') + ')');
  }
  if (filter !== 'quotes') query.set('order', scheduled ? 'due_on.asc,created_at.desc,id.desc' : 'created_at.desc,id.desc');
  query.set('limit', String(inboxPageSize));
  query.set('offset', String((page - 1) * inboxPageSize));
  let response: Response;
  if (scope) {
    const args = { p_start: scope.start, p_end: scope.end };
    if (scope.source) {
      response = await portfolioRestResponse(
        'rpc/portfolio_content_inbox?' + query,
        'POST',
        { ...args, p_catalogue: contentPaths, p_source: scope.source },
        'count=exact',
      );
    } else if (scope.report === 'receipts') {
      response = await portfolioRestResponse('rpc/portfolio_content_eligible?' + query, 'POST', args, 'count=exact');
    } else {
      response = await portfolioRestResponse(
        'rpc/portfolio_outcome_inbox?' + query,
        'POST',
        { ...args, p_outcome: scope.report },
        'count=exact',
      );
    }
  } else {
    response = await enquiryResponse('?' + query, 'GET', undefined, 'count=exact');
  }
  if (!response.ok && response.status !== 416) throw new Error('Inbox unavailable');
  const total = exactCount(response);
  return {
    rows: response.ok ? await response.json() : [],
    total,
    page,
    pageSize: inboxPageSize,
    generatedAt: new Date().toISOString(),
  };
}

export async function attentionRows(today: string, order: 'priority' | 'latest' = 'priority') {
  async function read(group: 'due' | 'reply' | 'latest') {
    const query = visibleEnquiries();
    query.set('select', 'id,created_at,updated_at,due_on,next_action,status,first_replied_at,details');
    if (group === 'latest') {
      query.set('status', 'neq.spam');
      query.set('order', 'created_at.desc,id.desc');
    } else if (group === 'due') {
      query.set('status', statuses.open);
      query.set('due_on', 'lte.' + today);
      query.set('order', 'due_on.asc,created_at.asc,id.asc');
    } else {
      query.set('status', 'in.(new,read)');
      query.set('first_replied_at', 'is.null');
      query.set('order', 'created_at.asc,id.asc');
    }
    query.set('limit', '3');
    const response = await enquiryResponse('?' + query);
    if (!response.ok) throw new Error('Priority enquiries unavailable');
    return await response.json() as {id: string; created_at: string; updated_at: string; due_on: string | null; next_action: string | null; status: string; first_replied_at: string | null; details: Record<string,string>}[];
  }
  const rows = order === 'latest' ? await read('latest') : (await Promise.all([read('due'), read('reply')])).flat();
  const seen = new Set<string>();
  return rows.filter(row => {
    if (seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  }).slice(0, 3).map(({id, created_at, updated_at, due_on, next_action, status, first_replied_at, details}) => ({
    id, created_at, updated_at, due_on, next_action, status, first_replied_at, details: {
      ...(details?.source_type === 'manual' ? {source_type: 'manual', source_name: details.source_name} : {}),
      name: details?.name, service: details?.service, service_name: details?.service_name,
      subject: (details?.subject || details?.message || details?.goal || '').split('\n')[0].slice(0, 100),
    },
  }));
}
