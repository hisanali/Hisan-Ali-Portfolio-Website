// The enquiry code: one shared vocabulary for how every enquiry is drawn in the admin.
// Source colour (where it came from), service glyph (what they want), stage (how far it has gone)
// and reply clock (how long they have waited). Colours live in desk.css as `.src-<kind>`;
// this module holds the labels, glyph paths and rules, and is served to the browser as
// /admin/enquiry-code.js so server and client draw the same thing.

export const sourceKinds = {
  template: 'Template',
  service: 'Service',
  work: 'Work',
  diagnostic: 'Check-up',
  region: 'GCC guide',
  insight: 'Article',
  tool: 'Tool',
  manual: 'Manual',
  other: 'Unknown',
} as const;
export type SourceKind = keyof typeof sourceKinds;
export const sourceKind = (type: unknown): SourceKind =>
  typeof type === 'string' && Object.hasOwn(sourceKinds, type) ? (type as SourceKind) : 'other';

// Solid pictograms on a 24px grid, drawn with fill="currentColor" and fill-rule="evenodd".
export const serviceGlyphs = {
  websites: ['Website', 'M2 4h20v16H2zM4 9h16v9H4z'],
  seo: ['SEO', 'M10 2a8 8 0 1 0 4.9 14.3l5.4 5.4 2.1-2.1-5.4-5.4A8 8 0 0 0 10 2zm0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10z'],
  'google-ads': ['Google Ads', 'M2 9h5l11-6v18L7 15H2zM7 15l2 6h4l-2-6zM20 10h3v4h-3z'],
  'meta-ads': ['Social ads', 'M2 3h20v14H10l-6 5v-5H2z'],
  'social-media': ['Social', 'M2 3h20v14H10l-6 5v-5H2z'],
  video: ['Video', 'M2 4h20v16H2zM9.5 8v8l7-4z'],
  creative: ['Design', 'M12 1l9 9-9 13-9-13zM12 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'],
  analytics: ['Analytics', 'M10 3a9 9 0 1 0 9 10h-9zM12 1v10h10A10 10 0 0 0 12 1z'],
  ai: ['AI', 'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z'],
  strategy: ['Strategy', 'M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z'],
  consultation: ['Consultation', 'M2 3h13v10H7l-5 4zM17 8h5v13l-4-3h-8v-3h7z'],
  apps: ['Apps', 'M5 1h14v22H5zM8 4h8v13H8zM11 19h2v2h-2z'],
  other: ['Project', 'M4 1h11l5 5v17H4zM7 10h10v2H7zm0 4h10v2H7zm0 4h6v2H7z'],
} as const;
export const serviceGlyph = (service: unknown) =>
  serviceGlyphs[typeof service === 'string' && Object.hasOwn(serviceGlyphs, service) ? (service as keyof typeof serviceGlyphs) : 'other'];

// Stored statuses stay as they are. The interface shows five stages on a four-step rail.
export const stages = {
  new: { stage: 'New', step: 1 },
  read: { stage: 'New', step: 1 },
  contacted: { stage: 'Replied', step: 2 },
  qualified: { stage: 'Replied', step: 2 },
  won: { stage: 'Won', step: 4 },
  lost: { stage: 'Lost', step: 4 },
  spam: { stage: 'Spam', step: 0 },
} as const;
export function stageOf(status: unknown, quoted = false) {
  const known = typeof status === 'string' && Object.hasOwn(stages, status) ? stages[status as keyof typeof stages] : stages.new;
  if (quoted && known.step > 0 && known.step < 3) return { stage: 'Quoted', step: 3 };
  return { stage: known.stage, step: known.step };
}

// Reply clock bands, in minutes waited for a first reply.
export const clockBands = { fresh: 60, cooling: 24 * 60 } as const;
export function clockBand(minutes: number) {
  return minutes < clockBands.fresh ? 'fresh' : minutes < clockBands.cooling ? 'cooling' : 'late';
}
export function waited(minutes: number) {
  const m = Math.max(0, Math.floor(minutes));
  if (m < 60) return m + ' min';
  if (m < 1440) return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm';
  return Math.floor(m / 1440) + 'd ' + Math.floor((m % 1440) / 60) + 'h';
}

// Data only: the browser helpers in /insights/desk.js read it and follow the same rules.
export const enquiryCodeScript = `window.enquiryCode=${JSON.stringify({ sourceKinds, serviceGlyphs, stages, clockBands })};\n`;
