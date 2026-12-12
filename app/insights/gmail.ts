import { enquiryResponse } from './enquiries';
import { saveWorkflow, WorkflowError } from './followups';
import type { AdminSession } from './security';

// Sending replies from the owner's own Gmail. Only gmail.send is requested: the admin can send mail
// as the owner, but it cannot read the mailbox.
export const GMAIL_SEND = 'https://www.googleapis.com/auth/gmail.send';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const address = /^[\w.+\-']+@[\w.-]+\.[\w-]+$/u;

export function canSendMail(session: AdminSession | null) {
  return Boolean(session?.scopes?.includes(GMAIL_SEND));
}

function encodedHeader(value: string) {
  return /^[\x20-\x7e]*$/.test(value) ? value : '=?UTF-8?B?' + Buffer.from(value, 'utf8').toString('base64') + '?=';
}
function wrapped(base64: string) {
  return base64.replace(/.{1,76}/g, (line) => line + '\r\n');
}
export function mimeMessage(to: string, subject: string, body: string) {
  return [
    'To: ' + to,
    'Subject: ' + encodedHeader(subject),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrapped(Buffer.from(body.replace(/\r?\n/g, '\r\n'), 'utf8').toString('base64')),
  ].join('\r\n');
}

const invalid = (message: string): never => {
  throw new WorkflowError(400, message);
};
// A retried request must not send the same email twice. Kept per server instance for ten minutes.
const sent = new Map<string, { at: number; result: object }>();

export function replyInput(input: Record<string, unknown>) {
  if (!input || typeof input !== 'object' || !uuid.test(String(input.id)) || !uuid.test(String(input.requestId)))
    invalid('Invalid enquiry.');
  const subject = typeof input.subject === 'string' ? input.subject.trim() : '';
  const body = typeof input.body === 'string' ? input.body.trim() : '';
  if (!subject || subject.length > 200 || /[\r\n]/.test(subject)) invalid('Write a subject of up to 200 characters.');
  if (!body || body.length > 5000) invalid('Write a message of up to 5,000 characters.');
  return { id: String(input.id), requestId: String(input.requestId), subject, body };
}

async function gmailSend(raw: string, accessToken: string) {
  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ raw: Buffer.from(raw, 'utf8').toString('base64url') }),
  });
  if (response.ok) return (await response.json()) as { id?: string; threadId?: string };
  const error = await response.json().catch(() => ({}));
  const reason = String(error?.error?.errors?.[0]?.reason || error?.error?.status || '');
  const message = String(error?.error?.message || '');
  if (response.status === 401) throw new WorkflowError(401, 'Your Google sign-in expired. Sign in again, then send.');
  if (response.status === 403 && (reason === 'accessNotConfigured' || /has not been used|is disabled/i.test(message)))
    throw new WorkflowError(503, 'The Gmail API is switched off in Google Cloud. Turn it on, then send again.');
  if (response.status === 403)
    throw new WorkflowError(403, 'Gmail did not allow sending. Sign out, sign in again and tick “Send email on your behalf”.');
  if (response.status === 429) throw new WorkflowError(429, 'Gmail’s sending limit was reached. Try again later.');
  if (response.status === 400) throw new WorkflowError(400, 'Gmail rejected this email. Check the address and message.');
  throw new WorkflowError(503, 'Gmail could not send the email. Nothing was sent; try again.');
}

export async function sendReply(input: Record<string, unknown>, session: AdminSession) {
  const reply = replyInput(input);
  const now = Date.now();
  for (const [key, value] of sent) if (now - value.at > 10 * 60 * 1000) sent.delete(key);
  const earlier = sent.get(reply.requestId);
  if (earlier) return earlier.result;
  if (!canSendMail(session))
    throw new WorkflowError(403, 'Gmail is not connected. Sign out, sign in again and tick “Send email on your behalf”.');
  const response = await enquiryResponse('?' + new URLSearchParams({ id: 'eq.' + reply.id, select: 'id,details,updated_at' }));
  if (!response.ok) throw new WorkflowError(503, 'The enquiry could not be loaded. Nothing was sent.');
  const [row] = (await response.json()) as { details?: { email?: unknown }; updated_at: string }[];
  if (!row) throw new WorkflowError(404, 'Enquiry no longer available.');
  const to = String(row.details?.email || '').trim();
  if (!address.test(to) || to.length > 254) throw new WorkflowError(400, 'This enquiry has no valid email address.');
  const message = await gmailSend(mimeMessage(to, reply.subject, reply.body), session.accessToken);
  const sentAt = new Date().toISOString();
  let result: object;
  try {
    // The email is already out, so record it against the latest version of the enquiry.
    const saved = await saveWorkflow({
      id: reply.id,
      requestId: reply.requestId,
      expectedUpdatedAt: row.updated_at,
      action: { kind: 'reply', channel: 'Email', sent_at: sentAt },
    });
    result = { sent: true, recorded: true, to, sentAt, gmailId: message.id || null, row: saved.row };
  } catch {
    result = { sent: true, recorded: false, to, sentAt, gmailId: message.id || null };
  }
  sent.set(reply.requestId, { at: now, result });
  return result;
}
