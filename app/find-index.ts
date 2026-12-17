/* The site search index behind the Ctrl/⌘ K search (desk/find.js).
   Written to desk/find.json by scripts/generate-static-site.mjs from the same lists that
   build the hubs (tools, games, worlds, articles), the services menu, and, for every other
   page in the sitemap, the page's own main heading and description. Nothing to edit by hand:
   a new tool, game, article or page is found the next time the site is generated.
   Each entry is [title, address, kind, line, extra words]. */
import { tools } from './tools-catalog.ts';
import { bigGames, worlds, quickGames } from './play-catalog.ts';
import { articles, insightMaps } from './insights-catalog.ts';
import { sections } from './desk-shell.ts';
import { templates } from './templates-catalog.ts';

type Entry = [string, string, string, string, string];

const clean = (text: string) => text.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&#x27;/g, '’').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const short = (text: string, length = 120) => (text.length > length ? `${text.slice(0, length - 1).replace(/\s+\S*$/, '')}…` : text);

function pageKind(path: string) {
  if (path.startsWith('/ar/')) return 'عربي';
  if (/marketing-calendar/.test(path)) return 'Calendar';
  if (path.startsWith('/gcc/')) return 'GCC';
  if (path.startsWith('/legal/')) return 'Legal';
  if (/^\/work\/./.test(path)) return 'Work';
  return 'Page';
}

/* pages whose main heading is a phrase rather than a name */
const named: Record<string, string> = { '/templates/vectenvo/': 'Vectenvo artwork gallery', '/': 'Home', '/contact/': 'Contact', '/lab/': 'Lab' };
const extra: Record<string, string> = { '/contact/': 'start a project hire email whatsapp call brief quote', '/lab/': 'experiments research studies' };

/* `read(path)` returns a built page's HTML, or '' when there is none */
export function buildFindIndex(sitemapPaths: string[], read: (path: string) => string) {
  const entries: Entry[] = [];
  const taken = new Set<string>();
  const add = (entry: Entry) => {
    if (taken.has(entry[1])) return;
    taken.add(entry[1]);
    entries.push(entry);
  };

  add(['Hire Hisan Ali for a project', '/about/#marketing-roles', 'Service', 'Freelance digital marketing in Muscat and across the GCC', 'work with Hisan client brief consultant']);

  for (const section of sections) {
    add([section.label, section.href, 'Page', section.note, '']);
    if (section.key !== 'services') continue;
    for (const item of section.menu || []) {
      if (typeof item === 'object' && 'href' in item && item.href.includes('#')) add([item.label, item.href, 'Service', 'What I do, how it works and what it costs', 'service hire help']);
    }
  }
  for (const tool of tools) add([tool.name, tool.href, 'Tool', tool.line, `${tool.find} ${tool.tags.join(' ')}`]);
  for (const game of bigGames) add([game.name, game.href, 'Game', game.kind, `${game.tags.join(' ')} 3d play`]);
  for (const world of worlds) add([world.name, world.href, 'World', world.kind, `${world.tags.join(' ')} 3d explore`]);
  for (const game of quickGames) add([game.name, `/games/#${game.key}`, 'Game', game.kind, `${game.category} ${game.online ? 'online friend' : ''} quick play`]);
  for (const template of templates) add([template.name, `/templates/${template.slug}/`, 'Template', `${template.kind}${template.type === 'website' ? ' website' : ''} · ${template.look.toLowerCase()}`, `template website design demo style ${template.type === 'shop' ? 'online shop ecommerce store cart checkout' : template.type === 'app' ? 'app mobile app web app' : ''} ${template.kind} ${template.style} ${template.features.join(' ')}`]);
  for (const map of insightMaps) add([map.name, map.href, 'Roadmap', map.line, 'guide path learn']);

  for (const path of sitemapPaths) {
    if (taken.has(path) || /^\/blog\/./.test(path)) continue;
    const html = read(path);
    if (!html || /<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
    const heading = clean(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
    const title = clean(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').split(/\s[|–—-]\s/)[0];
    const description = clean(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || '');
    const name = named[path] || (heading && heading.length <= 70 ? heading : title || heading);
    if (name) add([name, path, pageKind(path), short(description), `${heading === name ? title : heading} ${extra[path] || ''}`.trim()]);
  }

  for (const article of articles) add([article.title, `/blog/${article.slug}/`, 'Guide', article.text, `${article.cat} ${article.date.slice(0, 4)}`]);
  return JSON.stringify(entries);
}
