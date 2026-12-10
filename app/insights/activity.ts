import { createHash } from 'node:crypto';

const kinds = new Set(['page_view', 'site_click', 'share', 'control_change', 'brief_start', 'form_submit', 'lead_whatsapp', 'lead_email', 'lead_phone', 'lead_form', 'cta_contact', 'file_download', 'heartbeat', 'scroll_depth', 'page_exit', 'rage_click']);
const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
const limits = new Map<string, { count: number; expires: number }>();
export function cleanText(value: unknown, max = 100) {
  return String(value || '').replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[email]').replace(/\+?\d[\d ().-]{6,}\d/g, '[number]').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}
export function cleanPath(value: unknown) {
  try {
    const url = new URL(String(value || ''), 'https://hisanali.com');
    if (!['https:', 'http:'].includes(url.protocol)) return '';
    return cleanText(decodeURIComponent(url.pathname), 240);
  } catch { return ''; }
}
export function sanitizeEvent(value: unknown) {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>, pathname = cleanPath(v.page);
  if (!kinds.has(String(v.event)) || !/^\/[\s\S]*$/.test(pathname) || /^\/(admin|api)(\/|$)/i.test(pathname) || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(v.id))) return null;
  const uuid = (x: unknown) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(x));
  const consented = v.consent === true && uuid(v.session_id) && uuid(v.page_id);
  const source = v.metadata && typeof v.metadata === 'object' ? v.metadata as Record<string, unknown> : {};
  const metadata: Record<string, unknown> = {};
  if (v.event === 'brief_start' && (!consented || !/^\/(?:ar\/)?contact(?:\/(?:index\.html)?)?$/.test(pathname))) return null;
  if (consented) {
    if (v.event === 'page_view' && source.brief_funnel === 1) metadata.brief_funnel = 1;
    for (const key of ['browser', 'os', 'language', 'source', 'campaign', 'medium', 'referrer', 'city', 'country', 'region']) metadata[key] = cleanText(source[key], 80).split(/[?#]/)[0];
    metadata.state = ['active','idle','away'].includes(String(source.state)) ? source.state : 'active';
    for (const [key, max] of [['active_seconds',30],['scroll',100]] as const) if (typeof source[key] === 'number' && Number.isFinite(source[key])) metadata[key] = Math.min(max, Math.max(0, source[key]));
  } else if (['heartbeat','scroll_depth','page_exit','location_shared','location_revoked','rage_click'].includes(String(v.event))) return null;
  if (v.contact_scope === 'owner' && ['lead_email','lead_phone','lead_whatsapp'].includes(String(v.event))) metadata.contact_scope = 'owner';
  const occurred = Date.parse(String(v.occurred_at || ''));
  if (Number.isFinite(occurred) && occurred <= Date.now()+5000 && occurred >= Date.now()-300000) metadata.occurred_at = new Date(occurred).toISOString();
  // Anonymous session IDs are opt-in; never accept raw IPs, arbitrary metadata or form values.
  return { session_id: consented ? v.session_id : null, page_id: consented ? v.page_id : null, metadata, id: v.id, event_name: v.event, page: pathname, label: v.event === 'brief_start' ? 'Brief started' : cleanText(v.label), target: v.event === 'brief_start' ? '' : cleanText(v.target, 240).split(/[?#]/)[0], area: ['header', 'footer', 'form', 'content'].includes(String(v.area)) ? v.area : 'content', device: ['mobile', 'tablet', 'desktop'].includes(String(v.device)) ? v.device : 'desktop' };
}
export async function database(rpc: string, body: object) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error('Activity storage is not configured.');
  const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000), cache: 'no-store' });
  if (!response.ok) throw new Error('Activity storage is temporarily unavailable.');
  return response.json();
}
export function collectActivity(request: Request) {
  return collectActivityAndNotify(request);
}
export async function collectActivityAndNotify(request: Request, onVisits?: (ids: string[]) => void, edgeLocation?: Partial<Record<'city'|'country'|'region', string>>) {
  const origin = request.headers.get('origin'), ownOrigin = new URL(request.url).origin;
  const allowed = origin === 'https://hisanali.com' || origin === 'https://www.hisanali.com' || (process.env.NODE_ENV !== 'production' && origin === ownOrigin && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin || ''));
  const response = (data: object, status: number) => Response.json(data, { status, headers });
  if (!allowed) return response({ error: 'Invalid origin.' }, 403);
  // A bounded, per-instance abuse guard. The IP is hashed, held briefly in memory, and never persisted.
  const now = Date.now(), key = createHash('sha256').update(request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown').digest('hex');
  for (const [id, limit] of limits) if (limit.expires <= now) limits.delete(id);
  const limit = limits.get(key) || { count: 0, expires: now + 60000 };
  if (++limit.count > 120 || limits.size > 10000) return response({ error: 'Too many requests.' }, 429);
  limits.set(key, limit);
  try {
    // Stream with a hard limit: do not buffer arbitrarily large untrusted request bodies.
    const reader = request.body?.getReader(); if (!reader) return response({ error: 'Missing body.' }, 400);
    let size = 0, text = ''; const decoder = new TextDecoder();
    while (true) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > 12000) { await reader.cancel(); return response({ error: 'Payload too large.' }, 413); } text += decoder.decode(value, { stream: true }); }
    text += decoder.decode();
    const data = JSON.parse(text);
    if (!Array.isArray(data.events) || !data.events.length || data.events.length > 20) return response({ error: 'Invalid events.' }, 400);
    const visits = new Set<string>();
    const events = data.events.map((input: Record<string, unknown>) => {
      const row = sanitizeEvent(input);
      if (row?.event_name === 'page_view' && input.visit_start === true) visits.add(String(row.session_id || row.id));
      return row;
    }).filter(Boolean);
    if (!events.length) return response({ error: 'No valid events.' }, 400);
    // Use the hosting provider's approximate location only for linked visits.
    for (const event of events) if (event) {
      event.metadata.environment = origin?.startsWith('http://') ? 'local-preview' : 'production';
      if (!event.session_id) continue;
      for (const [field, header] of [['city','x-vercel-ip-city'],['country','x-vercel-ip-country'],['region','x-vercel-ip-country-region']] as const) {
        let value = edgeLocation?.[field] || '';
        if (!edgeLocation) {
          try { value = decodeURIComponent(request.headers.get(header) || ''); } catch { value = ''; }
        }
        event.metadata[field] = cleanText(value,80);
      }
    }
    await database('portfolio_record_activity', { items: events });
    if (visits.size) onVisits?.([...visits]);
    return response({ received: events.length }, 202);
  } catch (error) {
    return response({ error: error instanceof SyntaxError ? 'Invalid JSON.' : 'Activity collection is temporarily unavailable.' }, error instanceof SyntaxError ? 400 : 503);
  }
}
export async function loadActivity() { return database('portfolio_read_activity', {}); }

export async function loadJourneys(visit: string | null) { if (visit && !/^[0-9a-f-]{36}$/i.test(visit)) throw new Error('Invalid visit.'); return database('portfolio_read_journeys', { visit }); }
