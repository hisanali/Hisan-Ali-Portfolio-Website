import { createHash } from 'node:crypto';
import { enquiryResponse } from './enquiry-storage';
import { validDate, WorkflowError } from './followups';

export const manualChannels = ['WhatsApp', 'Instagram', 'Call', 'Referral'] as const;

function field(value: unknown, limit: number, label: string, required = false) {
  if (value == null) value = '';
  if (typeof value !== 'string' || value.length > limit || value.includes('\u0000') || (required && !value.trim()))
    throw new WorkflowError(400, 'Check the ' + label + ' field.');
  return value.trim();
}

export function manualEnquiry(input: Record<string, unknown>) {
  if (!input || typeof input.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id))
    throw new WorkflowError(400, 'Invalid enquiry ID.');
  const channel = manualChannels.find(option => option === input.channel);
  if (!channel) throw new WorkflowError(400, 'Choose an enquiry channel.');
  const name = field(input.name, 100, 'name', true);
  const message = field(input.message, 2000, 'request', true);
  const contact = field(input.contact, 254, 'contact');
  const next_action = field(input.next_action, 200, 'next action') || null;
  const due_on = field(input.due_on, 10, 'due date') || null;
  if (Boolean(next_action) !== Boolean(due_on) || (due_on && !validDate(due_on)))
    throw new WorkflowError(400, 'Enter both a follow-up action and a valid due date.');
  const details: Record<string, string> = { name, message, source_type: 'manual', source_name: channel };
  if (contact) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) details.email = contact;
    else if (/^[+\d\s().-]+$/.test(contact) && contact.replace(/\D/g, '').length >= 6) details.phone = contact;
    else details.manual_contact = contact;
  }
  details.manual_request_key = createHash('sha256').update(JSON.stringify([details, next_action, due_on])).digest('hex');
  return { id: input.id.toLowerCase(), details, next_action, due_on };
}

export async function saveManualEnquiry(row: ReturnType<typeof manualEnquiry>) {
  const inserted = await enquiryResponse('?on_conflict=id&select=id', 'POST', row, 'resolution=ignore-duplicates,return=representation');
  if (!inserted.ok) throw new WorkflowError(503, 'Save could not be confirmed. Retry to check it.');
  if (!(await inserted.json()).length) {
    const check = await enquiryResponse('?id=eq.' + row.id + '&select=request_key:details->>manual_request_key');
    if (!check.ok) throw new WorkflowError(503, 'Save could not be confirmed. Retry to check it.');
    if ((await check.json())[0]?.request_key !== row.details.manual_request_key)
      throw new WorkflowError(409, 'An enquiry already exists with this receipt. Open the inbox to check it.');
  }
  return { id: row.id };
}
