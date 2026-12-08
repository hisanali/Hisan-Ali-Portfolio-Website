/* The one list of tools.
   The Tools hub, the "more tools" rows on every tool page and every published
   tool count are generated from this file, so they cannot drift apart.
   To add a tool: add it here, then run `node scripts/generate-static-site.mjs`. */

type Group = { key: string; name: string; short: string; line: string };
type Tool = {
  href: string;
  name: string;
  /* one short line for small rows */
  line: string;
  /* a full sentence for the hub card */
  text: string;
  group: string;
  icon: string;
  tint: string;
  tags: string[];
  /* extra words the hub search should match */
  find: string;
  /* studios only */
  kind?: string;
  art?: string;
};

export const toolGroups: Group[] = [
  { key: 'studio', name: 'Studios', short: 'Studios', line: 'Full workspaces that open like an app.' },
  { key: 'pdf', name: 'PDF files', short: 'PDF', line: 'Merge, shrink, split and convert documents.' },
  { key: 'image', name: 'Images', short: 'Images', line: 'Get pictures ready for the web and for social.' },
  { key: 'links', name: 'Links and sharing', short: 'Links', line: 'Campaign links, QR codes and things people tap.' },
  { key: 'plan', name: 'Plan and measure', short: 'Plan', line: 'Budgets, returns and quick check-ups.' },
  { key: 'seo', name: 'SEO and content', short: 'SEO', line: 'Search results, structured data and copy.' },
];

export const tools: Tool[] = [
  /* studios */
  { href: '/tools/typing-trainer/', name: 'Typing Trainer', line: 'Learn to type without looking', text: '21 short lessons take you from F and J to full sentences, with a keyboard that shows which finger presses each key.', group: 'studio', icon: 'text', tint: '#9dd4ff', tags: ['21 lessons', 'Finger guide', 'Progress'], find: 'touch typing lessons keyboard wpm speed practice learn', kind: 'Learn', art: 'keys' },
  { href: '/tools/pdf-editor/', name: 'PDF Editor', line: 'Edit, sign and arrange pages', text: 'Edit text, sign, annotate and arrange pages. Files stay on your device.', group: 'studio', icon: 'layers', tint: '#ffb48c', tags: ['Edit text', 'Sign', 'Annotate'], find: 'pdf edit sign annotate pages document fill', kind: 'Documents', art: 'pdf' },
  { href: '/tools/packaging-studio/', name: 'Packaging Studio', line: 'Dielines with a live 3D package', text: 'Design a dieline and see your artwork on a live 3D package.', group: 'studio', icon: 'cube', tint: '#a8e6c2', tags: ['Dieline', '3D preview'], find: 'packaging box dieline 3d mockup artwork print', kind: 'Packaging', art: 'box' },
  { href: '/tools/painting-drawing/', name: 'Canvas Studio', line: 'Brushes, layers and export', text: 'Pressure-aware brushes, layers and iPad-friendly controls.', group: 'studio', icon: 'pen', tint: '#c9b8ff', tags: ['Brushes', 'Layers'], find: 'painting drawing canvas studio paint draw sketch ipad brush art', kind: 'Draw and paint', art: 'paint' },
  { href: '/tools/rubiks-cube/', name: 'Cube Studio', line: 'Scan a cube, follow the solve', text: 'Recreate your Rubik’s Cube and follow a 3D solution turn by turn.', group: 'studio', icon: 'cube', tint: '#ffe27a', tags: ['3D', 'Solver'], find: 'rubik rubiks cube solver 3d solve puzzle', kind: '3D solver', art: 'cube' },

  /* PDF files */
  { href: '/tools/pdf-merger/', name: 'PDF Merger', line: 'Combine and reorder PDFs', text: 'Combine PDFs in order, pick pages and rotate sideways scans.', group: 'pdf', icon: 'layers', tint: '#ffb48c', tags: ['Merge', 'Reorder', 'Page ranges'], find: 'merge combine join pdf documents files' },
  { href: '/tools/pdf-compressor/', name: 'PDF Compressor', line: 'Shrink PDF file size', text: 'Make PDFs smaller for email and uploads, with honest before and after sizes.', group: 'pdf', icon: 'compress', tint: '#ffe27a', tags: ['Compress', 'Reduce size'], find: 'compress reduce shrink pdf size smaller email' },
  { href: '/tools/pdf-splitter/', name: 'PDF Splitter', line: 'Split or extract pages', text: 'Extract pages, split every page or cut a PDF into ranges.', group: 'pdf', icon: 'scissors', tint: '#a8e6c2', tags: ['Split', 'Extract'], find: 'split pdf extract pages separate cut' },
  { href: '/tools/pdf-organizer/', name: 'PDF Organizer', line: 'Reorder, rotate, delete pages', text: 'Drag pages into order, rotate scans and delete pages.', group: 'pdf', icon: 'apps', tint: '#c9b8ff', tags: ['Reorder', 'Rotate', 'Delete'], find: 'organize reorder rearrange rotate delete pages pdf' },
  { href: '/tools/pdf-to-image/', name: 'PDF to Image', line: 'Export pages as PNG, JPG or WebP', text: 'Export pages as PNG, JPG or WebP at up to 300 DPI.', group: 'pdf', icon: 'images', tint: '#9dd4ff', tags: ['PNG', 'JPG', 'WebP'], find: 'pdf to jpg png webp image export convert pages picture' },
  { href: '/tools/image-to-pdf/', name: 'Image to PDF', line: 'Turn photos and scans into a PDF', text: 'Turn photos, scans and screenshots into one tidy PDF.', group: 'pdf', icon: 'file', tint: '#f5b9e2', tags: ['JPG', 'PNG', 'A4'], find: 'jpg png photo scan screenshot to pdf convert images document' },

  /* Images */
  { href: '/tools/image-converter/', name: 'Image Converter', line: 'Convert, resize and compress', text: 'Batch-convert to WebP, JPG, PNG or AVIF and resize in one go.', group: 'image', icon: 'convert', tint: '#a8e6c2', tags: ['WebP', 'AVIF', 'Resize'], find: 'convert webp jpg jpeg png avif resize compress image format optimize' },
  { href: '/tools/social-image-resizer/', name: 'Social Image Resizer', line: 'Every social size in one go', text: 'One image resized for every social platform, cropped around what matters.', group: 'image', icon: 'resize', tint: '#ffb48c', tags: ['Instagram', 'YouTube', 'LinkedIn'], find: 'social media image resize instagram facebook linkedin youtube tiktok size crop' },
  { href: '/tools/color-palette-generator/', name: 'Colour Palette Generator', line: 'Brand colours from any image', text: 'Pull brand colours from any image, with HEX codes and CSS.', group: 'image', icon: 'palette', tint: '#ffe27a', tags: ['HEX', 'CSS', 'Brand'], find: 'color colour palette extract image hex rgb brand picker' },
  { href: '/tools/favicon-generator/', name: 'Favicon Generator', line: 'Every icon size, plus .ico', text: 'Every favicon size plus a real .ico, app icons and the HTML.', group: 'image', icon: 'apps', tint: '#c9b8ff', tags: ['ICO', 'Apple', 'Android'], find: 'favicon ico icon apple touch android manifest website' },

  /* Links and sharing */
  { href: '/tools/utm-builder/', name: 'UTM Builder', line: 'Campaign links for GA4', text: 'Clean, consistent campaign links for Google Analytics 4.', group: 'links', icon: 'link', tint: '#9dd4ff', tags: ['UTM', 'GA4', 'Presets'], find: 'utm campaign url builder ga4 google analytics tracking link source medium' },
  { href: '/tools/qr-code-generator/', name: 'QR Code Generator', line: 'Styled QR codes that scan', text: 'Styled QR codes for links, WhatsApp, Wi-Fi and contact cards.', group: 'links', icon: 'qr', tint: '#dfff63', tags: ['QR', 'Wi-Fi', 'Logo'], find: 'qr code generator wifi vcard contact logo link print' },
  { href: '/tools/whatsapp-link-generator/', name: 'WhatsApp Link Generator', line: 'wa.me links, buttons, QR', text: 'Click-to-chat links, website buttons and QR codes.', group: 'links', icon: 'whatsapp', tint: '#a8e6c2', tags: ['wa.me', 'Button', 'QR'], find: 'whatsapp link wa.me click to chat button message' },
  { href: '/tools/email-signature-generator/', name: 'Email Signature Generator', line: 'Branded HTML signatures', text: 'Professional HTML signatures for Gmail and Outlook.', group: 'links', icon: 'mail', tint: '#ffb48c', tags: ['Gmail', 'Outlook'], find: 'email signature html gmail outlook apple mail' },

  /* Plan and measure */
  { href: '/tools/google-ads-calculator/', name: 'Google Ads Calculator', line: 'Budget, leads and ROAS', text: 'Turn a budget into expected leads, cost per lead and ROAS.', group: 'plan', icon: 'target', tint: '#ffe27a', tags: ['Budget', 'ROAS', 'OMR'], find: 'google ads budget calculator cpc cpl leads roas ppc omr' },
  { href: '/tools/marketing-roi-calculator/', name: 'Marketing ROI Calculator', line: 'Break-even and ROI', text: 'Break-even sales and ROI for any campaign.', group: 'plan', icon: 'chart', tint: '#a8e6c2', tags: ['ROI', 'Break-even'], find: 'roi return on investment break even campaign profit margin' },
  { href: '/growth-diagnostic/', name: 'Growth Check-up', line: 'Ten questions, one fix to make first', text: 'Ten quick questions, then the one marketing fix to make first.', group: 'plan', icon: 'pulse', tint: '#f5b9e2', tags: ['3 min', 'Marketing'], find: 'growth diagnostic check up audit marketing quiz questions' },
  { href: '/speed-test/', name: 'Page Speed Test', line: 'Core Web Vitals for any page', text: 'Check Core Web Vitals and see where a page needs work.', group: 'plan', icon: 'gauge', tint: '#ffe27a', tags: ['Speed', 'Web vitals'], find: 'page speed test core web vitals lcp cls inp performance lighthouse' },

  /* SEO and content */
  { href: '/tools/serp-preview/', name: 'SERP Preview', line: 'Google title and description check', text: 'See your title and meta description exactly as Google shows them.', group: 'seo', icon: 'search', tint: '#9dd4ff', tags: ['SEO', 'Meta tags'], find: 'serp preview google title meta description snippet length pixel' },
  { href: '/tools/schema-generator/', name: 'Schema Generator', line: 'JSON-LD for rich results', text: 'JSON-LD for local businesses, FAQs, products and articles.', group: 'seo', icon: 'lines', tint: '#c9b8ff', tags: ['JSON-LD', 'Rich results'], find: 'schema json-ld structured data rich results faq local business product article' },
  { href: '/tools/content-analyzer/', name: 'Content Analyzer', line: 'Word count and readability', text: 'Live word count, readability and keyword density.', group: 'seo', icon: 'lines', tint: '#ffb48c', tags: ['Readability', 'SEO'], find: 'content word count readability keyword density reading time character' },
  { href: '/tools/keyword-hashtag-builder/', name: 'Keyword & Hashtag Builder', line: 'Arabic and English lists', text: 'Clean Arabic and English keyword lists and turn them into hashtags.', group: 'seo', icon: 'text', tint: '#f5b9e2', tags: ['Arabic', 'Hashtags', 'Ads'], find: 'keyword hashtag arabic english list clean match type ads instagram' },
];

export const toolCount = tools.length;
export const studios = tools.filter((tool) => tool.group === 'studio');

const esc = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const icon = (name: string, extra = '') => `<svg class="tk-i${extra}" aria-hidden="true"><use href="#tk-i-${name}"/></svg>`;
const words = (tool: Tool) => esc(`${tool.name} ${tool.line} ${tool.text} ${tool.tags.join(' ')} ${tool.find}`.toLowerCase().replace(/[^\p{L}\p{N}.+-]+/gu, ' ').trim());
const inGroup = (key: string) => tools.filter((tool) => tool.group === key);

/* decorative art for the studio cards, drawn in CSS */
const art: Record<string, string> = {
  keys: `<span class="hub-typed" aria-hidden="true"><b>learn to ty</b><u>p</u>e without looking</span><span class="hub-keys" aria-hidden="true">${['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'].map((key, index) => `<i${key === 'F' || key === 'J' ? ' class="is-home"' : ''} style="--f:${index}">${key}</i>`).join('')}</span>`,
  pdf: '<span class="hub-page" aria-hidden="true"><i></i><i></i><i></i><b>Sign here</b></span>',
  box: '<span class="hub-box" aria-hidden="true"><i></i><i></i><i></i></span>',
  paint: '<span class="hub-paint" aria-hidden="true"><i></i><i></i><i></i></span>',
  cube: `<span class="hub-cube" aria-hidden="true">${'<i></i>'.repeat(9)}</span>`,
};

function studioCard(tool: Tool, index: number) {
  return `<a class="hub-studio${index === 0 ? ' is-lead' : ''}" href="${tool.href}" data-g="studio" data-k="${words(tool)}" style="--c:${tool.tint}">`
    + `<span class="hub-studio-art">${art[tool.art || ''] || ''}</span>`
    + `<span class="hub-studio-txt"><small class="d-mono">${esc(tool.kind || 'Studio')}</small><b>${esc(tool.name)}</b><span>${esc(tool.text)}</span>`
    + `<span class="hub-tags">${tool.tags.map((tag) => `<i>${esc(tag)}</i>`).join('')}</span></span>`
    + `<span class="hub-open">Open${icon('arrow')}</span></a>`;
}

function fileCard(tool: Tool) {
  return `<a class="hub-file" href="${tool.href}" data-g="${tool.group}" data-k="${words(tool)}" style="--c:${tool.tint}">`
    + `<span class="hub-file-ic">${icon(tool.icon)}</span>`
    + `<span class="hub-file-txt"><b>${esc(tool.name)}</b><span>${esc(tool.text)}</span></span></a>`;
}

/* the filter row on the Tools hub */
export function toolChips() {
  return [`<button type="button" data-g="all" aria-pressed="true">All tools<i>${toolCount}</i></button>`]
    .concat(toolGroups.map((group) => `<button type="button" data-g="${group.key}" aria-pressed="false">${esc(group.name)}<i>${inGroup(group.key).length}</i></button>`))
    .join('');
}

/* the body of the Tools hub: studios first, then every utility by job */
export function toolsHub() {
  const utilities = toolGroups.filter((group) => group.key !== 'studio');
  const count = toolCount - studios.length;
  const groups = utilities.map((group) => `<section class="hub-group" data-group="${group.key}" aria-labelledby="hub-${group.key}">`
    + `<div class="hub-group-head"><h3 id="hub-${group.key}">${esc(group.name)}</h3><p>${esc(group.line)}</p><span class="d-mono">${inGroup(group.key).length} tools</span></div>`
    + `<div class="hub-files">${inGroup(group.key).map(fileCard).join('')}</div></section>`).join('');

  return `<section class="hub-tier" data-group="studio" aria-labelledby="hub-studio">`
    + `<div class="hub-tier-head"><div><span class="d-tag d-mono"><i></i>Start here</span><h2 class="d-h2" id="hub-studio">${studios.length === 5 ? 'Five' : studios.length} <em>studios.</em></h2></div><p>Full workspaces that open like an app. Each one does a job people usually install software for.</p></div>`
    + `<div class="hub-studios">${studios.map(studioCard).join('')}</div></section>`
    + `<section class="hub-lib" aria-labelledby="hub-lib"><div class="hub-tier-head"><div><span class="d-tag d-mono"><i></i>Quick jobs</span><h2 class="d-h2" id="hub-lib">${count} <em>utilities.</em></h2></div><p>Small tools that do one thing and get out of the way. Open one, finish the job, close the tab.</p></div>`
    + `<div class="d-win hub-win"><div class="d-win-bar"><i></i><i></i><i></i><span>tools / utilities</span><em class="d-mono" id="hubCount" data-all="${count}">${count} tools</em></div>`
    + `<div class="hub-win-body">${groups}</div></div></section>`;
}

/* a row of related tools for the foot of a tool page */
export function moreTools(pathname: string) {
  const here = tools.find((tool) => tool.href === pathname);
  const others = tools.filter((tool) => tool.href !== pathname);
  const picked = [
    ...others.filter((tool) => here && tool.group === here.group),
    ...studios.filter((tool) => tool.href !== pathname && (!here || here.group !== 'studio')).slice(0, 2),
    ...others.filter((tool) => !here || (tool.group !== here.group && tool.group !== 'studio')),
  ].filter((tool, index, list) => list.indexOf(tool) === index).slice(0, 8);
  return `<nav class="tk-more" aria-label="More tools">${picked.map((tool) => `<a href="${tool.href}"><span class="tk-more-ic" style="--c:${tool.tint}">${icon(tool.icon)}</span><span><b>${esc(tool.name)}</b><small>${esc(tool.line)}</small></span>${icon('arrow', ' tk-go')}</a>`).join('')}</nav>`;
}

/* fill the catalog markers in a page */
export function fillTools(html: string, pathname: string) {
  const blocks: Record<string, () => string> = {
    count: () => String(toolCount),
    hub: toolsHub,
    chips: toolChips,
    more: () => moreTools(pathname),
  };
  return html.replace(/<!--tools:([a-z-]+)-->[\s\S]*?<!--\/tools:\1-->/g, (match, name: string) => (blocks[name] ? `<!--tools:${name}-->${blocks[name]()}<!--/tools:${name}-->` : match));
}
