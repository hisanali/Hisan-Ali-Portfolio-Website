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

// Monoline paths on a 24px grid, drawn with stroke="currentColor".
export const serviceGlyphs = {
  websites: ['Website', 'M3.5 5h17v14h-17zM3.5 9h17M6.5 7h.01M8.5 7h.01'],
  seo: ['SEO', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 20 20'],
  'google-ads': ['Google Ads', 'M4 18l5.5-5.5 3.5 3.5L20 9M14.5 9H20v5.5'],
  'meta-ads': ['Social ads', 'M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2.5L15.5 17H11v-3'],
  'social-media': ['Social', 'M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2.5L15.5 17H11v-3'],
  video: ['Video', 'M4 6h16v12H4zM10 9.5v5l4.5-2.5z'],
  creative: ['Design', 'M12 3l7 7-7 11-7-11zM12 3v8M10 13h4'],
  analytics: ['Analytics', 'M5 20V11M10 20V5M15 20v-7M20 20V9'],
  ai: ['AI', 'M12 3v4M12 17v4M3 12h4M17 12h4M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z'],
  strategy: ['Strategy', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z'],
  consultation: ['Consultation', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z'],
  apps: ['Apps', 'M8 3h8v18H8zM11 18h2'],
  other: ['Project', 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3'],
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
