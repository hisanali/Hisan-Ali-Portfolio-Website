import { templates } from '../templates-catalog';

// The ten service IDs are the public Services page's existing offer IDs.
// The Google Form uses broader radio options. Preserve the precise choice in its message.
const services: Record<string, [string, string]> = {
  seo: ['SEO & local search', 'SEO Optimization'],
  'google-ads': ['Google Ads', 'Google ADS management'],
  'meta-ads': ['Meta & social ads', 'Social Media Marketing'],
  'social-media': ['Social media', 'Social Media Marketing'],
  creative: ['Design & content', 'Graphic Design'],
  video: ['Video & reels', 'Other'],
  websites: ['Website', 'Other'],
  analytics: ['Analytics & tracking', 'Consultation'],
  ai: ['AI & automation', 'Other'],
  strategy: ['Strategy', 'Consultation'],
  consultation: ['Consultation', 'Consultation'],
  apps: ['Apps & internal tools', 'Other'],
  'other-project': ['Other project', 'Other'],
  content: ['Design or video · legacy', 'Graphic Design'],
  other: ['Unspecified / legacy', 'Other'],
};
export const serviceInfo = (id: string) => (Object.hasOwn(services, id) ? services[id] : undefined);

type Source = { source_type: string; source_id: string; source_name: string; source_path: string };
const catalogue = new Map<string, Source>();
function register(type: string, id: string, name: string, ...paths: string[]) {
  for (const path of paths)
    catalogue.set(path, { source_type: type, source_id: id, source_name: name, source_path: path });
}
for (const template of templates) {
  const path = '/templates/' + template.slug + '/';
  register('template', template.slug, template.name, path);
  catalogue.set(path + 'demo/', catalogue.get(path)!);
}
register('template', 'templates', 'Template gallery', '/templates/');
register('work', 'work', 'Work portfolio', '/work/');
const offers = [
  'strategy',
  'websites',
  'creative',
  'google-ads',
  'meta-ads',
  'social-media',
  'video',
  'ai',
  'seo',
  'analytics',
];
for (const id of offers) register('service', id, services[id][0], '/services/#' + id);
register('service', 'services', 'Services', '/services/');
register('service', 'seo', services.seo[0], '/seo-expert-oman/', '/ar/seo-oman/');
for (const id of ['google-ads', 'social-media'])
  register('service', id, services[id][0], '/' + id + '-oman/', '/ar/' + id + '-oman/');
register('work', 'kanakku', 'Kanakku', '/work/#app-kanakku');
register('work', 'showroom-staff-app', 'Showroom staff app', '/work/showroom-staff-app/', '/work/#app-staff');
register(
  'work',
  'bella-oman-national-day',
  'Oman National Day concept',
  '/work/oman-national-day/',
  '/ar/work/oman-national-day/',
  '/work/bella-oman-national-day/',
  '/ar/work/bella-oman-national-day/',
);
register('work', 'foundry', 'Foundry', '/work/foundry/');
register('work', 'noctiluca', 'Noctiluca', '/work/noctiluca/');
const muscatGuideSlug = 'local-seo-muscat-businesses';
export const muscatGuidePaths = [`/blog/${muscatGuideSlug}/`, `/ar/blog/${muscatGuideSlug}/`];
export const muscatAuditExamples = {
  'restaurant-maps-audit': 'Muscat restaurant Google Maps audit',
  'shop-seo-audit': 'Muscat jewellery shop SEO audit',
};
register('insight', muscatGuideSlug, 'Muscat local SEO guide', ...muscatGuidePaths);
for (const [id, name] of Object.entries(muscatAuditExamples))
  register('insight', id, name, ...muscatGuidePaths.map(path => path + '#' + id));
register('diagnostic', 'growth-diagnostic', 'Growth check-up', '/growth-diagnostic/');
register(
  'tool',
  'google-ads-calculator',
  'Google Ads calculator',
  '/tools/google-ads-calculator/',
  '/ar/tools/google-ads-calculator/',
);
register('region', 'gcc', 'GCC guides', '/gcc/', '/ar/gcc/');
for (const [id, name] of Object.entries({
  oman: 'Oman',
  uae: 'United Arab Emirates',
  ksa: 'Saudi Arabia',
  qatar: 'Qatar',
  kuwait: 'Kuwait',
  bahrain: 'Bahrain',
})) {
  register('region', id, name, '/gcc/' + id + '/');
  register('region', id, name, id === 'oman' ? '/ar/gcc/oman/' : '/ar/' + id + '/');
}

export function sourceFields(input: Record<string, unknown>, referrer: string) {
  const handoff = typeof input.source_item === 'string' ? catalogue.get(input.source_item) : undefined;
  const source = handoff ?? catalogue.get(referrer);
  const result: Record<string, string> = source
    ? { ...source, source_basis: handoff ? 'handoff' : 'referrer' }
    : { source_type: 'unknown' };
  if (source?.source_type === 'service' && source.source_id === 'services' && typeof input.service_mix === 'string') {
    const ids = [...new Set(input.service_mix.split(','))];
    if (ids.length > 1 && ids.length <= offers.length && ids.every((id) => offers.includes(id)))
      result.service_mix = ids.join(',');
  }
  return result;
}
