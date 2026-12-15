import findIndex from '../../desk/find.json';
import { articles } from '../insights-catalog';
import { bigGames, quickGames, worlds } from '../play-catalog';
import { periods } from './reports';
import { muscatDate } from './followups';
import { muscatAuditExamples, muscatGuidePaths } from './enquiry-sources';

export const sectionNames = {
  services: 'Services & offers',
  work: 'Work',
  templates: 'Templates',
  insights: 'Insights',
  guides: 'GCC guides',
  tools: 'Tools & diagnostics',
  play: 'Play & worlds',
  other: 'Other pages',
};
export type Section = keyof typeof sectionNames;
export type ContentItem = { path: string; title: string; section: Section; kind: string; image: string };
function category(path: string, kind: string): Section {
  if (kind === 'Template' || path === '/templates/') return 'templates';
  if (['Game', 'World'].includes(kind) || path === '/games/') return 'play';
  if (/^\/(?:ar\/)?work\//.test(path)) return 'work';
  if (kind === 'GCC' || /^\/(?:ar\/gcc|ar\/(?:uae|oman|ksa|qatar|kuwait|bahrain))(?:\/|$)/.test(path))
    return 'guides';
  if (kind === 'Tool' || /^\/(?:ar\/)?tools\//.test(path) || path === '/growth-diagnostic/') return 'tools';
  if (
    kind === 'Service' ||
    /^\/services\/|^\/(?:ar\/)?(?:seo(?:-expert)?|google-ads|social-media)-oman\/$/.test(path)
  )
    return 'services';
  if (['Guide', 'Roadmap', 'Calendar'].includes(kind) || /^\/(?:ar\/)?(?:blog|resources)\//.test(path))
    return 'insights';
  return 'other';
}
const art = new Map<string, string>([
  ...bigGames.concat(worlds).map((g) => [g.href, g.img] as const),
  ...quickGames.map((g) => ['/games/#' + g.key, g.cover] as const),
  ...articles.map((a) => ['/blog/' + a.slug + '/', a.img] as const),
  ['/work/#app-kanakku', '/desk/img/thumb-kanakku-app.webp'],
  ['/work/showroom-staff-app/', '/desk/img/thumb-staff-app.webp'],
  ['/work/oman-national-day/', '/work/oman-national-day/muscat.jpg'],
  ['/growth-diagnostic/', '/hd-thumb-diagnostic.webp'],
  ['/tools/pdf-editor/', '/desk/img/device-pdf-480.webp'],
  ['/tools/packaging-studio/', '/desk/img/device-packaging-480.webp'],
]);
const entries = findIndex.map(([title, path, kind]): ContentItem => ({
  title,
  path,
  section: category(path, kind),
  kind: kindLabel(path, kind),
  image: kind === 'Template' ? '/desk/img/device-tpl-' + path.split('/')[2] + '-480.webp' : art.get(path) || '',
}));
function kindLabel(path: string, kind: string) {
  if (path === '/growth-diagnostic/') return 'Diagnostic';
  if (path.startsWith('/ar/')) return 'Arabic';
  return kind;
}
// These public Work cards have their own address within the Work page.
for (const [anchor, title, image] of [
  ['bella-bathwares', 'Bella Bathwares', '/desk/img/device-bella-480.webp'],
  ['site-soal', 'SOAL Oman', '/desk/img/device-soal-480.webp'],
  ['site-craftory', 'Craftory', '/desk/img/device-craftory-480.webp'],
  ['site-scoot', 'Scoot Vacations', '/desk/img/device-scoot-480.webp'],
  ['site-wayanad', 'Wayanad Metals', ''],
  ['site-zorell', 'Zorell Bathware', ''],
  ['app-kanakku', 'Kanakku', '/desk/img/thumb-kanakku-app.webp'],
]) {
  entries.push({
    path: '/work/#' + anchor,
    title,
    section: 'work',
    kind: anchor === 'app-kanakku' ? 'App' : 'Case study',
    image,
  });
}
export const contentItems = new Map(entries.map((item) => [item.path, item]));
// Source aliases refer to the same editorial item. Offers on shared pages retain their fragments.
export const contentPaths: Record<string, string> = Object.fromEntries(entries.map((item) => [item.path, item.path]));
for (const item of entries) if (item.kind === 'Template') contentPaths[item.path + 'demo/'] = item.path;
// The inbox keeps the example, while page totals include every brief started in that language's guide.
for (const path of muscatGuidePaths) {
  for (const id of Object.keys(muscatAuditExamples)) contentPaths[path + '#' + id] = path;
}
Object.assign(contentPaths, {
  '/work/#app-staff': '/work/showroom-staff-app/',
  '/work/#site-bella': '/work/#bella-bathwares',
  '/work/#bella-results': '/work/#bella-bathwares',
  '/work/#app-empire-street': '/empire-street/',
  '/work/#site-eight-worlds': '/eight-worlds/',
  '/work/#site-tideworn': '/tideworn/',
  '/work/#site-noctiluca': '/work/noctiluca/',
  '/work/#site-foundry': '/work/foundry/',
});

export function contentPeriod(url: URL) {
  const days = Number(url.searchParams.get('days') ?? 28),
    through = url.searchParams.get('through') ?? muscatDate();
  if (
    !([7, 28, 90].includes(days) || (url.searchParams.has('through') && Number.isInteger(days) && days >= 1 && days <= 400)) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(through) ||
    through > muscatDate() ||
    through < '2000-01-01'
  )
    throw new Error('Invalid content period.');
  const end = new Date(through + 'T12:00:00Z');
  if (!Number.isFinite(end.getTime()) || end.toISOString().slice(0, 10) !== through)
    throw new Error('Invalid content date.');
  const { startDate } = periods(days, 0, end);
  return { days, start: startDate, end: through };
}
export function contentScope(url: URL) {
  if (!url.searchParams.has('source')) return undefined;
  const source = url.searchParams.get('source')!;
  if (source !== 'unassigned' && !contentItems.has(source)) throw new Error('Unknown content item.');
  return { source, ...contentPeriod(url) };
}
