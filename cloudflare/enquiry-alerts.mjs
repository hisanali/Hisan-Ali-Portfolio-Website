import { enquiryResponse, visibleEnquiries } from '../app/insights/enquiry-storage.ts';

export const MINUTE = 60000;
export const DAY = 24 * 60 * MINUTE;
const omanOffset = 4 * 60 * MINUTE;
const open = ['new','read','contacted','qualified'];
const day = time => new Date(time + omanOffset).toISOString().slice(0,10);
const hour = time => new Date(time + omanOffset).getUTCHours();

// Due dates are calendar dates in Oman. A date scheduled later on its due day
// remains eligible on the next pass. A short lookback covers temporary downtime.
export function dueWindow(now) {
  return {from:day(now - 7 * DAY), through:day(hour(now) < 9 ? now - DAY : now)};
}
export function quietUntil(now) {
  const h = hour(now);
  if (h >= 8 && h < 22) return now;
  return Date.parse(day(now + (h >= 22 ? DAY : 0)) + 'T08:00:00+04:00');
}
async function read(query) {
  const result = await enquiryResponse('?' + query);
  if (!result.ok) throw Error('Unable to check enquiry alerts.');
  return result.json();
}
export async function* alertRows({since, followups, now}) {
  const query = visibleEnquiries(), window = dueWindow(now);
  const matches = [];
  if (since !== null) matches.push('created_at.gte.' + new Date(since).toISOString());
  if (followups) matches.push('and(status.in.(' + open.join(',') + '),due_on.gte.' + window.from + ',due_on.lte.' + window.through + ')');
  if (!matches.length) return;
  query.set('or', '(' + matches.join(',') + ')');
  query.set('status','neq.spam');
  query.set('select','id,created_at,due_on,status,source_type:details->>source_type');
  query.set('order','id.asc');
  query.set('limit','200');
  for (;;) {
    const rows = await read(query);
    yield* rows;
    if (rows.length < 200) return;
    query.set('id','gt.' + rows[rows.length-1].id);
  }
}
export function eligibleFollowup(row, now) {
  const {from, through} = dueWindow(now);
  return open.includes(row.status) && row.due_on >= from && row.due_on <= through;
}
export async function stillDue(id, due) {
  const query = visibleEnquiries();
  query.set('select','id');
  query.set('id','eq.' + id);
  query.set('due_on','eq.' + due);
  query.set('status','in.(' + open.join(',') + ')');
  return (await read(query)).length > 0;
}
