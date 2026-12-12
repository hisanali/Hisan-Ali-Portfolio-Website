import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

// Bundle first: the admin modules use extension-less imports.
const dir = await mkdtemp(join(tmpdir(), 'portfolio-gmail-test-'));
await build({ entryPoints: { gmail: 'app/insights/gmail.ts' }, bundle: true, platform: 'node', format: 'esm', outdir: dir, outExtension: { '.js': '.mjs' } });
const { mimeMessage, replyInput, canSendMail, sendReply, GMAIL_SEND } = await import(pathToFileURL(join(dir, 'gmail.mjs')));
test.after(() => rm(dir, { recursive: true, force: true }));

const id = '11111111-1111-4111-8111-111111111111', requestId = '22222222-2222-4222-8222-222222222222';

test('reply emails are UTF-8 MIME with encoded Arabic subjects', () => {
  const raw = mimeMessage('client@example.com', 'بخصوص استفسارك · حسان علي', 'مرحباً\nThanks');
  const [head, body] = raw.split('\r\n\r\n');
  assert.match(head, /^To: client@example\.com\r\nSubject: =\?UTF-8\?B\?/);
  assert.match(head, /Content-Type: text\/plain; charset=UTF-8/);
  assert.equal(Buffer.from(body.replace(/\r\n/g, ''), 'base64').toString('utf8'), 'مرحباً\r\nThanks');
  assert.match(mimeMessage('a@b.co', 'Plain subject', 'x'), /Subject: Plain subject\r\n/);
});

test('reply input refuses header injection and empty text', () => {
  assert.throws(() => replyInput({ id, requestId, subject: 'Hi\r\nBcc: x@y.z', body: 'x' }), /subject/);
  assert.throws(() => replyInput({ id, requestId, subject: 'Hi', body: '  ' }), /message/);
  assert.throws(() => replyInput({ id: 'nope', requestId, subject: 'Hi', body: 'x' }), /Invalid/);
  assert.deepEqual(replyInput({ id, requestId, subject: ' Hi ', body: ' x ' }), { id, requestId, subject: 'Hi', body: 'x' });
});

test('sending needs the Gmail permission and sends only to the stored enquiry address', async () => {
  const session = { email: 'owner@example.com', accessToken: 't', tokenExpires: Date.now() + 1e6, expires: Date.now() + 1e6, scopes: [GMAIL_SEND] };
  assert.equal(canSendMail({ ...session, scopes: [] }), false);
  assert.equal(canSendMail(session), true);
  await assert.rejects(sendReply({ id, requestId, subject: 'Hi', body: 'x' }, { ...session, scopes: [] }), /Gmail is not connected/);
  process.env.SUPABASE_URL = 'https://db.example.test';
  process.env.SUPABASE_SECRET_KEY = 'test-key';
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, options = {}) => {
    calls.push({ url: String(url), options });
    if (String(url).includes('/portfolio_enquiries?')) return Response.json([{ id, details: { email: 'client@example.com' }, updated_at: '2026-12-12T10:00:00Z' }]);
    if (String(url).includes('gmail.googleapis.com')) return Response.json({ id: 'g1', threadId: 't1' });
    return Response.json([{ id, status: 'contacted', first_replied_at: '2026-12-12T10:05:00Z' }]);
  };
  try {
    const result = await sendReply({ id, requestId, subject: 'Hi', body: 'Hello', to: 'attacker@example.com' }, session);
    assert.equal(result.to, 'client@example.com');
    assert.equal(result.recorded, true);
    const mail = calls.find(c => c.url.includes('gmail'));
    const raw = Buffer.from(JSON.parse(mail.options.body).raw, 'base64url').toString('utf8');
    assert.match(raw, /^To: client@example\.com\r\n/);
    const rpc = calls.find(c => c.url.includes('portfolio_apply_enquiry_action'));
    const args = JSON.parse(rpc.options.body);
    assert.equal(args.p_action.kind, 'reply');
    assert.equal(args.p_action.channel, 'Email');
    // A retry with the same request id does not send a second email.
    const before = calls.length;
    await sendReply({ id, requestId, subject: 'Hi', body: 'Hello' }, session);
    assert.equal(calls.length, before);
  } finally {
    globalThis.fetch = original;
  }
});
