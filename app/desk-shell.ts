// Open Desk shell: the header, dock, mobile menu and footer for redesigned pages.
// A page opts in with <html data-shell="desk">. Pages without it keep the earlier shell
// until their phase of the redesign (see docs/redesign/plan.md).
import { ensureTracking } from './site-shell.ts';
import { fillTools } from './tools-catalog.ts';
import { fillPlay } from './play-catalog.ts';
import { fillInsights } from './insights-catalog.ts';
import { fillRecent } from './recent.ts';
import { fillTemplates, templates } from './templates-catalog.ts';

const version = '20261214-2';

export function isDeskPage(html: string) {
  return /<html\b[^>]*\bdata-shell=["']desk["']/i.test(html);
}

type Item = { label: string; href: string; hint?: string } | 'rule' | { heading: string };
type Section = { key: string; label: string; href: string; note: string; icon: string; color: string; ink?: string; menu?: Item[] };

const icon = (name: string) => `<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-${name}"/></svg>`;

const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<symbol id="d-work" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></symbol>
<symbol id="d-services" viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 15l4-5 3 3 5-7"/></symbol>
<symbol id="d-tools" viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0-5 5L4 17v3h3l5.500-5.500a4 4 0 0 0 5-5L15 12l-2-2z"/></symbol>
<symbol id="d-play" viewBox="0 0 24 24"><rect x="2.500" y="7" width="19" height="11" rx="5.500"/><path d="M7 12.500h3M8.500 11v3M15.500 11.500h.01M17.500 13.500h.01"/></symbol>
<symbol id="d-insights" viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5zM9 9h6M9 13h6M9 17h4"/></symbol>
<symbol id="d-about" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
<symbol id="d-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.500 2.500 3.800 5.500 3.800 9s-1.300 6.500-3.800 9c-2.500-2.500-3.800-5.500-3.800-9S9.500 5.500 12 3z"/></symbol>
<symbol id="d-chat" viewBox="0 0 24 24"><path d="M4 6h16v10H9l-5 4z"/></symbol>
<symbol id="d-out" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></symbol>
<symbol id="d-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="d-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></symbol>
<symbol id="d-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
<symbol id="d-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></symbol>
<symbol id="d-moon" viewBox="0 0 24 24"><path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/></symbol>
<symbol id="d-whatsapp" viewBox="0 0 24 24"><path d="M4 20l1.300-4A8 8 0 1 1 8 18.700z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/></symbol>
<symbol id="d-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></symbol>
<symbol id="d-linkedin" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.500V16M8 7.800v.01M12 16v-3.200a2.300 2.300 0 0 1 4.600 0V16M12 10.500V16"/></symbol>
<symbol id="d-instagram" viewBox="0 0 24 24"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/></symbol>
<symbol id="d-templates" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9h18M9 9v11"/></symbol>
</svg>`;

export const sections: Section[] = [
  { key: 'work', label: 'Work', href: '/work/', note: 'Client websites and research', icon: 'work', color: '#0d1122', menu: [
    { label: 'Websites', href: '/work/#client-sites', hint: 'Client and interactive sites' },
    { label: 'Bella Bathwares', href: '/work/#bella-bathwares', hint: 'Case study' },
    { label: 'Research and studies', href: '/work/#studies', hint: 'Oman market' },
    'rule',
    { label: 'All work', href: '/work/' }
  ] },
  { key: 'templates', label: 'Templates', href: '/templates/', note: 'Website styles to start from', icon: 'templates', color: '#8b7bff', menu: [
    // filtered links appear once the gallery has a template in that style
    ...(templates.some((t) => t.style === '3d') ? [{ label: '3D websites', href: '/templates/?style=3d#all', hint: 'Real-time 3D in the browser' }] : []),
    ...(templates.some((t) => t.style === 'motion') ? [{ label: 'Animated websites', href: '/templates/?style=motion#all', hint: 'Kinetic type and motion' }] : []),
    /* online shops and apps take the business shortcuts' place once they exist, so the menu stays short */
    ...(templates.some((t) => t.type === 'shop') ? [{ label: 'Online shops', href: '/templates/?type=shop#all', hint: 'Cart, checkout and offers' }] : [{ label: 'Restaurants', href: '/templates/?business=food#all', hint: 'Menus and table booking' }]),
    ...(templates.some((t) => t.type === 'app') ? [{ label: 'Apps', href: '/templates/?type=app#all', hint: 'Phone and web app screens' }] : [{ label: 'Clinics', href: '/templates/?business=health#all', hint: 'Prices and online booking' }]),
    'rule',
    { label: 'All templates', href: '/templates/', hint: 'Live demos on any screen' }
  ] },
  { key: 'services', label: 'Services', href: '/services/', note: 'Ten ways I help', icon: 'services', color: '#2343ee', menu: [
    { heading: 'Get found' },
    { label: 'SEO and local search', href: '/services/#seo' },
    { label: 'Google Ads', href: '/services/#google-ads' },
    { label: 'Meta, TikTok and LinkedIn ads', href: '/services/#meta-ads' },
    { label: 'Social media management', href: '/services/#social-media' },
    { heading: 'Build' },
    { label: 'Websites and landing pages', href: '/services/#websites' },
    { label: 'Creative and design', href: '/services/#creative' },
    { label: 'Video and reels', href: '/services/#video' },
    { label: 'AI and automation', href: '/services/#ai' },
    { heading: 'Plan and measure' },
    { label: 'Strategy and growth', href: '/services/#strategy' },
    { label: 'Analytics and CRO', href: '/services/#analytics' },
    'rule',
    { label: 'Free 3-minute check-up', href: '/growth-diagnostic/', hint: 'Start here' }
  ] },
  { key: 'tools', label: 'Tools', href: '/tools/', note: 'Free, private, in your browser', icon: 'tools', color: '#14b886', ink: '#0d1122', menu: [
    { label: 'Typing Trainer', href: '/tools/typing-trainer/', hint: 'Touch typing' },
    { label: 'PDF Editor', href: '/tools/pdf-editor/', hint: 'Edit and sign' },
    { label: 'Packaging Studio', href: '/tools/packaging-studio/', hint: '3D mock-ups' },
    { label: 'Canvas Studio', href: '/tools/painting-drawing/', hint: 'Draw and paint' },
    { label: 'Cube Studio', href: '/tools/rubiks-cube/', hint: 'Cube solver' },
    'rule',
    { label: 'Page Speed Test', href: '/speed-test/' },
    { label: 'Growth Check-up', href: '/growth-diagnostic/' },
    'rule',
    { label: 'All tools', href: '/tools/' }
  ] },
  { key: 'play', label: 'Play', href: '/games/', note: 'Games and 3D worlds', icon: 'play', color: '#ff4a26', menu: [
    { heading: 'Games' },
    { label: 'Over Oman', href: '/over-oman/', hint: 'Flight simulator' },
    { label: 'Darb Oman', href: '/afterdark/', hint: 'Open-world drive' },
    { label: 'Evermile', href: '/evermile/', hint: 'Endless drive' },
    { label: 'Football', href: '/football/', hint: '3D match' },
    { label: 'Chess', href: '/chess/', hint: 'Solo or online' },
    { heading: '3D worlds' },
    { label: 'Tideworn', href: '/tideworn/', hint: 'Eight places' },
    { label: 'Eight Worlds', href: '/eight-worlds/', hint: 'By sea' },
    { label: 'Noctiluca', href: '/work/noctiluca/', hint: 'Night sea' },
    { label: 'Foundry', href: '/work/foundry/', hint: 'Molten type' },
    'rule',
    { label: 'Quick games', href: '/games/#quick', hint: 'One tap' },
    { label: 'All games', href: '/games/' }
  ] },
  { key: 'insights', label: 'Insights', href: '/blog/', note: 'Guides for Oman and the GCC', icon: 'insights', color: '#ffc531', ink: '#0d1122', menu: [
    { label: 'SEO strategy hub', href: '/blog/seo-strategy-hub/' },
    { label: 'Google Ads guides', href: '/blog/google-ads-topic-map/' },
    { label: 'Meta and social', href: '/blog/meta-social-topic-map/' },
    { label: 'Start a business in Oman', href: '/blog/start-business-oman-2026-guide/' },
    'rule',
    { label: 'Oman in Numbers 2026', href: '/blog/oman-digital-fact-file-2026/', hint: 'Data' },
    { label: 'The Oman Marketing Year 2027', href: '/blog/oman-marketing-calendar-2027/', hint: 'Planning' },
    'rule',
    { label: 'All insights', href: '/blog/' }
  ] },
  { key: 'about', label: 'About', href: '/about/', note: 'Who I am', icon: 'about', color: '#59607a' }
];

// Arabic pages: the same desk in Arabic. Services and the Gulf menu lead to Arabic pages;
// Other sections use their page-specific Arabic reading mode.
const arSections: Section[] = [
  { key: 'services', label: 'الخدمات', href: '/ar/services/', note: 'سيو وإعلانات ووسائل تواصل', icon: 'services', color: '#2343ee', menu: [
    { label: 'تحسين محركات البحث في عُمان', href: '/ar/seo-oman/' },
    { label: 'إعلانات جوجل في عُمان', href: '/ar/google-ads-oman/' },
    { label: 'إدارة وسائل التواصل في عُمان', href: '/ar/social-media-oman/' },
    'rule',
    { label: 'كل الخدمات', href: '/ar/services/' }
  ] },
  { key: 'gcc', label: 'الخليج', href: '/ar/#gcc-markets', note: 'التسويق في دول الخليج', icon: 'globe', color: '#14b886', ink: '#0d1122', menu: [
    { label: 'الإمارات', href: '/ar/uae/' },
    { label: 'السعودية', href: '/ar/ksa/' },
    { label: 'قطر', href: '/ar/qatar/' },
    { label: 'البحرين', href: '/ar/bahrain/' },
    { label: 'الكويت', href: '/ar/kuwait/' },
    'rule',
    { label: 'أسواق الخليج', href: '/gcc/?lang=ar' }
  ] },
  { key: 'work', label: 'الأعمال', href: '/work/?lang=ar', note: 'مواقع العملاء والدراسات', icon: 'work', color: '#0d1122', menu: [
    { label: 'المواقع', href: '/work/?lang=ar#client-sites' },
    { label: 'الدراسات والأبحاث', href: '/work/?lang=ar#studies' }
  ] },
  { key: 'templates', label: 'القوالب', href: '/templates/?lang=ar', note: 'نماذج مواقع ومتاجر وتطبيقات', icon: 'templates', color: '#8b7bff', menu: [
    { label: 'المتاجر الإلكترونية', href: '/templates/?type=shop&amp;lang=ar#all' },
    { label: 'التطبيقات', href: '/templates/?type=app&amp;lang=ar#all' },
    { label: 'المواقع ثلاثية الأبعاد', href: '/templates/?style=3d&amp;lang=ar#all' }
  ] },
  { key: 'play', label: 'الألعاب', href: '/games/?lang=ar', note: 'ألعاب وعوالم تفاعلية', icon: 'play', color: '#ff4a26' },
  { key: 'tools', label: 'الأدوات', href: '/tools/?lang=ar', note: 'مجانية وخاصة في متصفحك', icon: 'tools', color: '#ffc531', ink: '#0d1122', menu: [
    { label: 'حاسبة ميزانية إعلانات جوجل', href: '/ar/tools/google-ads-calculator/' },
    { label: 'مولّد روابط واتساب', href: '/ar/tools/whatsapp-link-generator/' },
    { label: 'مولّد رموز QR', href: '/ar/tools/qr-code-generator/' },
    { label: 'الكلمات المفتاحية والوسوم', href: '/ar/tools/keyword-hashtag-builder/' },
    { label: 'تحويل الصور إلى PDF', href: '/ar/tools/image-to-pdf/' },
    'rule',
    { label: 'فحص النمو في 3 دقائق', href: '/growth-diagnostic/?lang=ar' },
    { label: 'اختبار سرعة الصفحة', href: '/speed-test/?lang=ar' },
    { label: 'كل الأدوات', href: '/tools/?lang=ar' }
  ] },
  { key: 'insights', label: 'المقالات', href: '/blog/?lang=ar', note: 'أدلة لعُمان والخليج', icon: 'insights', color: '#ff4a26', menu: [
    { label: 'خدمات التسويق الرقمي', href: '/ar/blog/digital-marketing-services-oman/' },
    { label: 'خدمات توليد العملاء المحتملين', href: '/ar/blog/lead-generation-services-oman/' },
    { label: 'ملف النشاط التجاري على جوجل', href: '/ar/blog/google-business-profile-oman/' },
    { label: 'اختيار وكالة التسويق الرقمي', href: '/ar/blog/digital-marketing-agency-oman/' },
    { label: 'التسويق عبر فيسبوك', href: '/ar/blog/facebook-marketing-oman-2026/' },
    'rule',
    { label: 'كل المقالات', href: '/blog/?lang=ar' }
  ] },
  { key: 'about', label: 'نبذة عني', href: '/about/?lang=ar', note: 'من أنا', icon: 'about', color: '#59607a' }
];

// Share the English menu destinations and retain the additional regional Arabic links.
const menuLabels: Record<string, string> = {
  "Websites": "المواقع الإلكترونية",
  "Bella Bathwares": "بيلا باثوريس",
  "Research and studies": "البحوث والدراسات",
  "All work": "جميع الأعمال",
  "3D websites": "مواقع ثلاثية الأبعاد",
  "Animated websites": "مواقع بتصاميم متحركة",
  "Online shops": "المتاجر الإلكترونية",
  "Apps": "التطبيقات",
  "All templates": "جميع القوالب",
  "Get found": "الظهور في نتائج البحث",
  "SEO and local search": "تحسين محركات البحث والبحث المحلي",
  "Google Ads": "إعلانات جوجل",
  "Meta, TikTok and LinkedIn ads": "إعلانات ميتا وتيك توك ولينكدإن",
  "Social media management": "إدارة حسابات التواصل الاجتماعي",
  "Build": "التصميم والتطوير",
  "Websites and landing pages": "المواقع الإلكترونية وصفحات الهبوط",
  "Creative and design": "الإبداع والتصميم",
  "Video and reels": "الفيديو ومقاطع الريلز",
  "AI and automation": "الذكاء الاصطناعي والأتمتة",
  "Plan and measure": "التخطيط والقياس",
  "Strategy and growth": "الاستراتيجية والنمو",
  "Analytics and CRO": "التحليلات وتحسين معدل التحويل",
  "Free 3-minute check-up": "تقييم تسويقي مجاني في ٣ دقائق",
  "Typing Trainer": "مدرّب الطباعة",
  "PDF Editor": "محرّر PDF",
  "Packaging Studio": "استوديو التغليف",
  "Canvas Studio": "استوديو الرسم الحر",
  "Cube Studio": "استوديو المكعبات",
  "Page Speed Test": "اختبار سرعة الصفحة",
  "Growth Check-up": "تقييم الأداء التسويقي",
  "All tools": "جميع الأدوات",
  "Games": "الألعاب",
  "Darb Oman": "درب عُمان",
  "Evermile": "إيفرميل",
  "Night Drift": "Night Drift",
  "Football": "كرة القدم",
  "Chess": "الشطرنج",
  "3D worlds": "عوالم ثلاثية الأبعاد",
  "Tideworn": "Tideworn",
  "Eight Worlds": "ثمانية عوالم",
  "Noctiluca": "Noctiluca",
  "Foundry": "Foundry",
  "Quick games": "ألعاب سريعة",
  "All games": "جميع الألعاب",
  "SEO strategy hub": "دليل استراتيجيات تحسين محركات البحث",
  "Google Ads guides": "أدلة إعلانات جوجل",
  "Meta and social": "ميتا ومنصات التواصل",
  "Start a business in Oman": "تأسيس مشروع في عُمان",
  "Oman in Numbers 2026": "عُمان بالأرقام 2026",
  "The Oman Marketing Year 2027": "عام التسويق في عُمان 2027",
  "All insights": "جميع المقالات"
};

for (const section of arSections) {
  const source = sections.find(item => item.key === section.key);
  if (!source?.menu) continue;
  const entries: Item[] = source.menu.map(item => {
    if (item === 'rule') return item;
    if ('heading' in item) return { heading: menuLabels[item.heading] };
    const url = new URL(item.href, 'https://hisanali.com');
    if (url.pathname === '/services/') url.pathname = '/ar/services/';
    else url.searchParams.set('lang', 'ar');
    return { label: menuLabels[item.label], href: url.pathname + url.search + url.hash };
  });
  const regional = section.menu?.filter(item => typeof item === 'object' && 'href' in item && item.href.startsWith('/ar/')) || [];
  section.menu = regional.length ? [...regional, 'rule', ...entries] : entries;
}

function activeKeyAr(pathname: string) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (/^\/ar\/(uae|ksa|qatar|bahrain|kuwait)\//.test(path)) return 'gcc';
  if (path === '/ar/services/' || /^\/ar\/(seo|google-ads|social-media)-oman\//.test(path)) return 'services';
  if (path.startsWith('/ar/tools/')) return 'tools';
  if (path.startsWith('/ar/blog/')) return 'insights';
  return '';
}

function activeKey(pathname: string) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (/^\/work\/(noctiluca|foundry)\//.test(path)) return 'play';
  if (/^\/(games|tideworn|eight-worlds|afterdark|evermile|duneglider|reefdive|over-oman|football|chess|ludo|penalty)\//.test(path)) return 'play';
  if (/^\/(tools|lab|speed-test|growth-diagnostic)\//.test(path)) return 'tools';
  if (path.startsWith('/blog/')) return 'insights';
  for (const key of ['work', 'templates', 'services', 'about', 'contact']) if (path.startsWith(`/${key}/`)) return key;
  return '';
}

function menuMarkup(items: Item[]) {
  return items.map((item) => {
    if (item === 'rule') return '<hr>';
    if ('heading' in item) return `<p class="d-mono">${item.heading}</p>`;
    return `<a href="${item.href}">${item.label}${item.hint ? `<small>${item.hint}</small>` : ''}</a>`;
  }).join('');
}

export function deskHeader(pathname: string, arabic = '/ar/') {
  const here = activeKey(pathname);
  const current = (section: Section) => {
    if (section.key !== here) return '';
    return pathname === section.href ? ' aria-current="page"' : ' class="is-here"';
  };

  const nav = sections.map((section) => `<div class="d-nav-item"><a href="${section.href}"${current(section)}>${section.label}</a>${section.menu ? `<div class="d-menu">${menuMarkup(section.menu)}</div>` : ''}</div>`).join('');

  const sheetRows = sections.map((section) => {
    const links = (section.menu || []).filter((item): item is { label: string; href: string } => typeof item === 'object' && 'href' in item && item.href !== section.href);
    const id = `d-sub-${section.key}`;
    return `<li><div class="d-sheet-row"><a href="${section.href}"${section.key === here ? ' aria-current="page"' : ''}><s style="--c:${section.color};--k:${section.ink || '#fff'}">${icon(section.icon)}</s><span>${section.label}<br><small>${section.note}</small></span></a>${links.length ? `<button type="button" aria-expanded="false" aria-controls="${id}" aria-label="Show ${section.label} links" data-d-sub>${icon('down')}</button>` : ''}</div>${links.length ? `<div class="d-sheet-sub" id="${id}" hidden>${links.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}</div>` : ''}</li>`;
  }).join('');

  const dock = sections.filter((section) => section.key !== 'about' && section.key !== 'templates').map((section) => `<a href="${section.href}" style="--c:${section.color};--k:${section.ink || '#fff'}"${section.key === here ? ' aria-current="true"' : ''}>${icon(section.icon)}<span>${section.label}</span></a>`).join('');

  return `${sprite}
<a class="d-skip" href="#main">Skip to content</a>
<header class="d-bar">
  <div class="d-wrap d-bar-in">
    <a class="d-mark" href="/" translate="no"><i aria-hidden="true">H</i>Hisan Ali</a>
    <nav class="d-nav" aria-label="Primary" data-d-nav>${nav}</nav>
    <div class="d-bar-end">
      <span class="d-clock">Muscat <b data-d-clock>--:--</b></span>
      <button class="d-find" type="button" aria-haspopup="dialog" aria-label="Search the site" aria-keyshortcuts="Control+K Meta+K" data-d-find><svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-search"/></svg><kbd aria-hidden="true">Ctrl K</kbd></button>
      <button class="d-theme" type="button" aria-pressed="false" aria-label="Switch to the night desk" data-d-theme><svg class="d-i d-sun" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-sun"/></svg><svg class="d-i d-moon" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-moon"/></svg></button>
      <a class="d-ar" href="${arabic}" lang="ar" hreflang="ar">العربية</a>
      <a class="d-btn d-btn-ink d-btn-sm" href="/contact/">Start a project</a>
      <button class="d-burger" type="button" aria-expanded="false" aria-controls="d-sheet" data-d-burger><i aria-hidden="true"></i>Menu</button>
    </div>
  </div>
</header>
<div class="d-sheet" id="d-sheet" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true" data-d-sheet>
  <div class="d-sheet-top"><a class="d-mark" href="/" translate="no"><i aria-hidden="true">H</i>Hisan Ali</a><button class="d-sheet-close" type="button" data-d-sheet-close>Close</button></div>
  <ul class="d-sheet-list">${sheetRows}</ul>
  <div class="d-sheet-foot">
    <a class="d-btn d-btn-blue" href="/contact/">Start a project ${icon('right')}</a>
    <a class="d-btn d-btn-line" href="/growth-diagnostic/">Free 3-minute check-up</a>
    <div class="d-sheet-meta"><span>Muscat <b data-d-clock>--:--</b> · <a href="${arabic}" lang="ar" hreflang="ar">العربية</a></span><div>
      <button type="button" aria-pressed="false" aria-label="Switch to the night desk" data-d-theme>${icon('moon')}</button>
      <a href="https://wa.me/96896110846" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('whatsapp')}</a>
      <a href="mailto:workhisan@gmail.com" aria-label="Email">${icon('mail')}</a>
      <a href="https://www.linkedin.com/in/hisanali/" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a>
      <a href="https://www.instagram.com/_hisxnnn_/" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
    </div></div>
  </div>
</div>
<nav class="d-dock" aria-label="Quick links" data-d-dock>${dock}<hr><a href="/contact/" style="--c:#fff;--k:#0d1122;box-shadow:inset 0 0 0 1px rgba(13,17,34,.16)"${here === 'contact' ? ' aria-current="true"' : ''}>${icon('chat')}<span>Start a project</span></a></nav>`;
}

export function deskHeaderAr(pathname: string, english: string) {
  const here = activeKeyAr(pathname);
  const current = (section: Section) => {
    if (section.key !== here) return '';
    return pathname === section.href ? ' aria-current="page"' : ' class="is-here"';
  };
  const label = (item: { label: string; hint?: string }) => `${item.label}${item.hint ? `<small lang="en">${item.hint}</small>` : ''}`;
  const menu = (items: Item[]) => items.map((item) => item === 'rule' ? '<hr>' : 'heading' in item ? `<p class="d-mono">${item.heading}</p>` : `<a href="${item.href}"${item.href === pathname ? ' aria-current="page"' : ''}>${label(item)}</a>`).join('');
  const menuSections = sections.map(item => arSections.find(local => local.key === item.key)!);
  if (pathname !== '/ar/') menuSections.push(arSections.find(item => item.key === 'gcc')!);
  const nav = menuSections.map((section) => `<div class="d-nav-item"><a href="${section.href}"${current(section)}>${section.label}</a>${section.menu ? `<div class="d-menu">${menu(section.menu)}</div>` : ''}</div>`).join('');
  const sheetRows = menuSections.map((section) => {
    const links = (section.menu || []).filter((item): item is { label: string; href: string; hint?: string } => typeof item === 'object' && 'href' in item && item.href !== section.href);
    const id = `d-sub-${section.key}`;
    return `<li><div class="d-sheet-row"><a href="${section.href}"${section.key === here ? ' aria-current="page"' : ''}><s style="--c:${section.color};--k:${section.ink || '#fff'}">${icon(section.icon)}</s><span>${section.label}<br><small>${section.note}</small></span></a>${links.length ? `<button type="button" aria-expanded="false" aria-controls="${id}" aria-label="روابط ${section.label}" data-d-sub>${icon('down')}</button>` : ''}</div>${links.length ? `<div class="d-sheet-sub" id="${id}" hidden>${links.map((link) => `<a href="${link.href}">${label(link)}</a>`).join('')}</div>` : ''}</li>`;
  }).join('');
  const dock = menuSections.filter((section) => !['about', 'templates', 'gcc'].includes(section.key)).map((section) => `<a href="${section.href}" style="--c:${section.color};--k:${section.ink || '#fff'}"${section.key === here ? ' aria-current="true"' : ''}>${icon(section.icon)}<span>${section.label}</span></a>`).join('');
  const chat = 'https://wa.me/96896110846?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20%D8%AD%D8%B3%D8%A7%D9%86%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A8%D8%AF%D8%A1%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9.';

  return `${sprite}
<a class="d-skip" href="#main">انتقل إلى المحتوى</a>
<header class="d-bar">
  <div class="d-wrap d-bar-in">
    <a class="d-mark" href="/ar/" translate="no" lang="en"><i aria-hidden="true">H</i>Hisan Ali</a>
    <nav class="d-nav" aria-label="القائمة الرئيسية" data-d-nav>${nav}</nav>
    <div class="d-bar-end">
      <span class="d-clock">مسقط <b data-d-clock>--:--</b></span>
      <button class="d-find" type="button" aria-haspopup="dialog" aria-label="البحث في الموقع" aria-keyshortcuts="Control+K Meta+K" data-d-find><svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-search"/></svg><kbd aria-hidden="true" lang="en">Ctrl K</kbd></button>
      <button class="d-theme" type="button" aria-pressed="false" aria-label="الوضع الليلي" data-d-theme><svg class="d-i d-sun" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-sun"/></svg><svg class="d-i d-moon" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-moon"/></svg></button>
      <a class="d-ar" href="${english}" lang="en" hreflang="en">English</a>
      <a class="d-btn d-btn-ink d-btn-sm" href="/ar/contact/#brief">ابدأ مشروعك</a>
      <button class="d-burger" type="button" aria-expanded="false" aria-controls="d-sheet" data-d-burger><i aria-hidden="true"></i>القائمة</button>
    </div>
  </div>
</header>
<div class="d-sheet" id="d-sheet" role="dialog" aria-modal="true" aria-label="القائمة" aria-hidden="true" data-d-sheet>
  <div class="d-sheet-top"><a class="d-mark" href="/ar/" translate="no" lang="en"><i aria-hidden="true">H</i>Hisan Ali</a><button class="d-sheet-close" type="button" data-d-sheet-close>إغلاق</button></div>
  <ul class="d-sheet-list">${sheetRows}</ul>
  <div class="d-sheet-foot">
    <a class="d-btn d-btn-blue" href="${chat}" target="_blank" rel="noopener">ابدأ مشروعك عبر واتساب ${icon('right')}</a>
    <a class="d-btn d-btn-line" href="${english}" lang="en" hreflang="en">English</a>
    <div class="d-sheet-meta"><span>مسقط <b data-d-clock>--:--</b></span><div>
      <button type="button" aria-pressed="false" aria-label="الوضع الليلي" data-d-theme>${icon('moon')}</button>
      <a href="https://wa.me/96896110846" target="_blank" rel="noopener" aria-label="واتساب">${icon('whatsapp')}</a>
      <a href="mailto:workhisan@gmail.com" aria-label="البريد الإلكتروني">${icon('mail')}</a>
      <a href="https://www.linkedin.com/in/hisanali/" target="_blank" rel="noopener" aria-label="لينكدإن">${icon('linkedin')}</a>
      <a href="https://www.instagram.com/_hisxnnn_/" target="_blank" rel="noopener" aria-label="إنستغرام">${icon('instagram')}</a>
    </div></div>
  </div>
</div>
<nav class="d-dock" aria-label="روابط سريعة" data-d-dock>${dock}<hr><a href="${chat}" target="_blank" rel="noopener" style="--c:#1fa855;--k:#fff">${icon('whatsapp')}<span>واتساب</span></a></nav>`;
}

export const deskFooterAr = `<footer class="d-foot">
  <div class="d-wrap">
    <div class="d-foot-top">
      <div class="d-foot-brand">
        <a class="d-mark" href="/ar/" translate="no" lang="en"><i aria-hidden="true">H</i>Hisan Ali</a>
        <p>مسوّق رقمي في مسقط. سيو وإعلانات مدفوعة واستراتيجية للشركات في عُمان ودول الخليج، إلى جانب الأدوات والتطبيقات والألعاب على هذا الموقع.</p>
        <a class="d-foot-mail" href="mailto:workhisan@gmail.com" lang="en">workhisan@gmail.com</a>
      </div>
      <nav aria-label="صفحات عربية"><h2>بالعربية</h2><a href="/ar/">الرئيسية</a><a href="/ar/seo-oman/">السيو في عُمان</a><a href="/ar/google-ads-oman/">إعلانات جوجل</a><a href="/ar/social-media-oman/">وسائل التواصل</a><a href="/ar/tools/whatsapp-link-generator/">رابط واتساب</a><a href="/ar/tools/qr-code-generator/">رمز QR</a><a href="/ar/tools/keyword-hashtag-builder/">الوسوم</a><a href="/ar/tools/image-to-pdf/">الصور إلى PDF</a><a href="/ar/#ar-guides">أدلة بالعربية</a></nav>
      <nav aria-label="دول الخليج"><h2>دول الخليج</h2><a href="/ar/uae/">الإمارات</a><a href="/ar/ksa/">السعودية</a><a href="/ar/qatar/">قطر</a><a href="/ar/bahrain/">البحرين</a><a href="/ar/kuwait/">الكويت</a></nav>
      <nav aria-label="تصفّح الموقع"><h2>تصفّح الموقع</h2><a href="/work/?lang=ar">الأعمال</a><a href="/templates/?lang=ar">القوالب</a><a href="/ar/services/">الخدمات</a><a href="/blog/?lang=ar">المقالات</a><a href="/tools/?lang=ar">الأدوات</a><a href="/games/?lang=ar">الألعاب</a><a href="/about/?lang=ar">نبذة عني</a><a href="/ar/contact/">تواصل معي</a></nav>
    </div>
    <div class="d-foot-low">
      <span>© 2026 حسان علي · مسقط، عُمان</span>
      <div><a href="https://www.linkedin.com/in/hisanali/" target="_blank" rel="noopener">لينكدإن</a><a href="https://www.instagram.com/_hisxnnn_/" target="_blank" rel="noopener">إنستغرام</a><a href="https://wa.me/96896110846" target="_blank" rel="noopener">واتساب</a></div>
      <div><a href="/legal/privacy-policy/?lang=ar">الخصوصية</a><a href="/legal/terms/?lang=ar">الشروط</a><a href="/legal/cookie-policy/?lang=ar">ملفات الارتباط</a></div>
    </div>
  </div>
</footer>`;

export const deskFooter = `<footer class="d-foot">
  <div class="d-wrap">
    <div class="d-foot-top">
      <div class="d-foot-brand">
        <a class="d-mark" href="/" translate="no"><i aria-hidden="true">H</i>Hisan Ali</a>
        <p>Digital marketer in Muscat. SEO, paid media and strategy for businesses in Oman and the GCC, plus the tools, apps and games on this site.</p>
        <a class="d-foot-mail" href="mailto:workhisan@gmail.com">workhisan@gmail.com</a>
      </div>
      <nav aria-label="Explore"><h2>Explore</h2><a href="/">Home</a><a href="/work/">Work</a><a href="/templates/">Templates</a><a href="/services/">Services</a><a href="/blog/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/gcc/">GCC markets</a><a href="/ar/" lang="ar" hreflang="ar">العربية</a></nav>
      <nav aria-label="Services"><h2>Services</h2><a href="/services/#seo">SEO and local search</a><a href="/services/#google-ads">Google Ads</a><a href="/services/#meta-ads">Paid social</a><a href="/services/#social-media">Social media</a><a href="/services/#websites">Websites</a><a href="/services/#analytics">Analytics and CRO</a><a href="/growth-diagnostic/">Free check-up</a></nav>
      <nav aria-label="Tools"><h2>Tools</h2><a href="/tools/typing-trainer/">Typing Trainer</a><a href="/tools/pdf-editor/">PDF Editor</a><a href="/tools/packaging-studio/">Packaging Studio</a><a href="/tools/painting-drawing/">Canvas Studio</a><a href="/tools/rubiks-cube/">Cube Studio</a><a href="/speed-test/">Page Speed Test</a><a href="/tools/">All tools</a></nav>
      <nav aria-label="Play and connect"><h2>Play</h2><a href="/over-oman/">Over Oman</a><a href="/afterdark/">Darb Oman</a><a href="/evermile/">Evermile</a><a href="/football/">Football</a><a href="/tideworn/">Tideworn</a><a href="/games/">All <!--play:count--><!--/play:count--> games</a><a href="/lab/">The Lab</a></nav>
    </div>
    <div class="d-foot-low">
      <span>© 2026 Hisan Ali · Muscat, Oman</span>
      <div><a href="https://www.linkedin.com/in/hisanali/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/_hisxnnn_/" target="_blank" rel="noopener">Instagram</a><a href="https://wa.me/96896110846" target="_blank" rel="noopener">WhatsApp</a></div>
      <div><a href="/legal/privacy-policy/">Privacy</a><a href="/legal/terms/">Terms</a><a href="/legal/cookie-policy/">Cookies</a></div>
    </div>
  </div>
</footer>`;

// Runs before first paint: applies the saved theme and arms scroll reveals.
// If desk.js never arrives, the reveal class is removed so nothing stays hidden.
const deskInit = `<script id="desk-init">(()=>{const r=document.documentElement;try{if(localStorage.getItem('desk-theme')==='dark'){r.dataset.theme='dark';if(r.hasAttribute('data-legacy-dark'))r.classList.add('theme-dark')}}catch(e){}if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('d-js');setTimeout(()=>{if(!window.deskReady)r.classList.remove('d-js')},3000)}})();</script>`;

const deskHead = `${deskInit}<link rel="preload" href="/desk/fonts/funnel-display.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/desk/fonts/geist.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/desk/desk.css?v=${version}"><link rel="manifest" href="/manifest.webmanifest">`;
const deskScript = `<script src="/desk/desk.js?v=${version}" defer></script>`;

function fill(html: string, name: string, content: string, fallback: (page: string, block: string) => string) {
  const block = `<!--desk:${name}-->${content}<!--/desk:${name}-->`;
  const pattern = new RegExp(`<!--desk:${name}-->[\\s\\S]*?<!--/desk:${name}-->`);
  return pattern.test(html) ? html.replace(pattern, () => block) : fallback(html, block);
}

// The markers make this safe to run again on an already rendered page,
// which the static build does because it writes pages back in place.
export function applyDeskShell(html: string, pathname: string) {
  // Arabic pages get the Arabic desk; its language switch goes to the page's English twin
  const arabic = /<html\b[^>]*\blang=["']ar\b/i.test(html);
  const english = arabic ? (html.match(/<link rel="alternate" hreflang="en" href="https:\/\/hisanali\.com(\/[^"]*)"/)?.[1] || '/') : '';
  // an English page with an Arabic twin sends its العربية button there
  const arabicTwin = arabic ? '' : (html.match(/<link rel="alternate" hreflang="ar" href="https:\/\/hisanali\.com(\/[^"]*)"/)?.[1] || (pathname === '/' ? '/ar/' : pathname + '?lang=ar'));
  const head = pathname === '/games/' ? deskHead.replace('/manifest.webmanifest', '/games/manifest.webmanifest') : deskHead;
  let page = fill(html, 'head', head, (source, block) => source.replace('</head>', () => `${block}</head>`));
  page = fill(page, 'header', arabic ? deskHeaderAr(pathname, english) : deskHeader(pathname, arabicTwin), (source, block) => source.replace(/<body(\s[^>]*)?>/i, (match) => `${match}${block}`));
  if (pathname === '/work/oman-national-day/' || pathname === '/ar/work/oman-national-day/') {
    page = page.replace(/<a href="\/work\/(?:\?lang=ar)?#bella-bathwares">.*?<\/a>/g, '');
  }
  page = fill(page, 'footer', `${arabic ? deskFooterAr : deskFooter}${deskScript}`, (source, block) => source.replace('</body>', () => `${block}</body>`));
  return ensureTracking(fillRecent(fillInsights(fillBuilds(fillPlay(fillTemplates(fillTools(page, pathname), pathname))))));
}

// The home Builds folder's "Everything" count: the sum of the other folders, filled after their own counts
function fillBuilds(html: string) {
  const side = html.match(/<div class="h-side"[\s\S]*?<\/div>/)?.[0];
  if (!side || !side.includes('<!--builds:all-->')) return html;
  const total = [...side.matchAll(/data-f="(?!all")[^"]+"[^>]*>[^<]*<small>(?:<!--[a-z:]+-->)?(\d+)/g)].reduce((sum, match) => sum + Number(match[1]), 0);
  return html.replace(/<!--builds:all-->\d*<!--\/builds:all-->/, `<!--builds:all-->${total}<!--/builds:all-->`);
}
