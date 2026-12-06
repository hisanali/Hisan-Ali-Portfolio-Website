/* The one list of website templates in the showroom (/templates/).
   The gallery cards, filters, counts and each detail page's content are generated from
   this file through <!--templates:*--> comment pairs. Every business here is fictional.
   To add a template: build its demo at /templates/<slug>/demo/, copy a detail page to
   /templates/<slug>/index.html, add it here, then run `node scripts/generate-static-site.mjs`.
   See docs/templates-plan.md. */

export type Template = {
  slug: string;
  name: string;
  /* what gets built: a marketing website, an online shop, or an app */
  type: 'website' | 'shop' | 'app';
  business: 'food' | 'health' | 'property' | 'retail' | 'agency' | 'leisure' | 'fitness' | 'travel' | 'finance' | 'software';
  kind: string;
  look: string;
  style: 'bold' | 'calm' | 'dark' | '3d' | 'motion' | 'playful' | 'editorial' | 'neon' | 'luxury' | 'fresh' | 'brutalist' | 'vibrant' | 'glass' | 'retro' | 'minimal';
  /* short badges on the card, e.g. 3D, Mini-game, Shop */
  tags: string[];
  line: string;
  text: string;
  features: string[];
  sections: string[];
  palette: [string, string][];
  fonts: [string, string][];
  tone: string;
  ink: string;
};

export const templates: Template[] = [
  {
    slug: 'orbit-audio',
    name: 'Orbit Audio',
    type: 'website',
    business: 'retail',
    kind: 'Product launch',
    look: '3D and futuristic',
    style: '3d',
    tags: ['Real-time 3D', 'Colour configurator', 'Pre-order'],
    line: 'A product launch where the product turns in your hand.',
    text: 'Headphones built in real-time 3D that you can drag around. As you scroll, the camera flies to each feature, the finish changes colour live, and the page ends in a pre-order.',
    features: ['3D product you can drag and turn', 'Scroll story that flies to each feature', 'Finish picker that recolours the 3D model live', 'Pre-order with Muscat delivery areas and a live total', 'Specs, comparison table and questions', 'Drawn fallback when 3D is not available'],
    sections: ['3D hero', 'Feature story', 'Finishes', 'In the box', 'Specs', 'Questions', 'Pre-order'],
    palette: [['#0c0d10', 'Graphite'], ['#191c22', 'Carbon'], ['#6ae4ff', 'Ion'], ['#e9ecf1', 'Mist']],
    fonts: [['Sora', 'Headings'], ['Inter Tight', 'Text'], ['JetBrains Mono', 'Labels and specs']],
    tone: '#1c2a33',
    ink: '#6ae4ff',
  },
  {
    slug: 'loudhouse-studio',
    name: 'Loudhouse Studio',
    type: 'website',
    business: 'agency',
    kind: 'Creative agency',
    look: 'Kinetic and loud',
    style: 'motion',
    tags: ['Kinetic type', 'Custom cursor', 'Case studies'],
    line: 'A studio site where the letters move towards your cursor.',
    text: 'Giant letters that stretch towards the pointer, marquees that follow your scroll and a cursor that turns into “View” over the work. Visitors filter the projects, open full case studies and send a brief.',
    features: ['Headline letters that stretch towards the pointer', 'Custom cursor that grows over the work', 'Project filter with full-screen case studies', 'Scroll-lit manifesto and a sideways services section', 'Brief form with budget chips'],
    sections: ['Kinetic hero', 'Selected work', 'Manifesto', 'What we make', 'Services and prices', 'Process', 'Brief form'],
    palette: [['#f1eee6', 'Paper'], ['#0d0d0d', 'Ink'], ['#c6ff1a', 'Volt'], ['#57544c', 'Graphite']],
    fonts: [['Anybody', 'Moving headings'], ['Instrument Sans', 'Text'], ['Space Mono', 'Labels']],
    tone: '#c6ff1a',
    ink: '#0d0d0d',
  },
  {
    slug: 'jelly-jump',
    name: 'Jelly Jump',
    type: 'website',
    business: 'leisure',
    kind: 'Family attraction',
    look: 'Playful and fun',
    style: 'playful',
    tags: ['Mini-game', 'Party builder', 'Tickets'],
    line: 'A family fun site with a game that wins a discount.',
    text: 'Bouncy jelly characters that giggle when tapped, and a 20-second catch game whose prize code works at checkout. Families plan a birthday party with a live price and book tickets for a time slot.',
    features: ['Characters that react when tapped', 'Built-in game with a discount code prize', 'Birthday party builder with a live OMR total', 'Ticket booking by day and time slot', 'Play zones filtered by age'],
    sections: ['Bouncy hero', 'Play zones', 'Bounce Catch game', 'Party builder', 'Tickets', 'For parents', 'Questions and visit'],
    palette: [['#ff5fa2', 'Bubblegum'], ['#6a2cd8', 'Grape'], ['#ffd23f', 'Lemon'], ['#33d6a6', 'Mint']],
    fonts: [['Fredoka', 'Headings and buttons'], ['Nunito', 'Text']],
    tone: '#ffd23f',
    ink: '#2b1650',
  },
  {
    slug: 'wadi-trails',
    name: 'Wadi Trails',
    type: 'website',
    business: 'travel',
    kind: 'Tour company',
    look: 'Adventurous and immersive',
    style: '3d',
    tags: ['3D landscape', 'Route map', 'Trip builder'],
    line: 'A tour site that flies you through a 3D wadi.',
    text: 'A live 3D canyon with palms and turquoise pools opens the page. Travellers filter the tours, watch each route draw itself on the map, read the day-by-day plan and price their trip in rials.',
    features: ['Live 3D wadi landscape that follows the pointer', 'Tour filters by landscape, effort and length', 'Route map that draws each trip with its stops', 'Day-by-day itineraries', 'Trip builder with a live OMR price and group saving'],
    sections: ['3D hero', 'Tours', 'Route map', 'Itinerary', 'Trip builder', 'Safety and packing', 'Reviews'],
    palette: [['#1c140e', 'Basalt'], ['#f2e5cf', 'Dune sand'], ['#e07a3c', 'Ochre'], ['#3fcfc1', 'Wadi turquoise']],
    fonts: [['Big Shoulders Display', 'Headings'], ['Instrument Serif', 'Accent words'], ['Hanken Grotesk', 'Text']],
    tone: '#3a2216',
    ink: '#e07a3c',
  },
  {
    slug: 'atelier-noon',
    name: 'Atelier Noon',
    type: 'website',
    business: 'retail',
    kind: 'Fashion boutique',
    look: 'Editorial and minimal',
    style: 'editorial',
    tags: ['Lookbook', 'Shop and bag', 'Appointments'],
    line: 'A boutique that reads like a fashion magazine.',
    text: 'Fine serif type, drawn garments and lots of quiet space. The lookbook moves sideways as you scroll, the shop has quick view and a bag, and clients can book a private styling appointment.',
    features: ['Lookbook that scrolls sideways', 'Shop with filters, sorting and colour swatches', 'Quick view with sizes and sold-out sizes', 'Bag with OMR totals and a free-delivery bar', 'Private styling booking'],
    sections: ['Editorial hero', 'Lookbook', 'Shop', 'The atelier', 'Private styling', 'Newsletter'],
    palette: [['#f4efe6', 'Ivory'], ['#161412', 'Ink'], ['#8b4a3a', 'Clay'], ['#e8dfd0', 'Sand']],
    fonts: [['Bodoni Moda', 'Headings'], ['Hanken Grotesk', 'Text']],
    tone: '#e8dfd0',
    ink: '#8b4a3a',
  },
  {
    slug: 'pulse-yard',
    name: 'Pulse Yard',
    type: 'website',
    business: 'fitness',
    kind: 'Gym',
    look: 'Neon and energetic',
    style: 'neon',
    tags: ['Live timetable', 'Goal quiz', 'Free trial'],
    line: 'A gym site with a heartbeat and a class starting soon.',
    text: 'Glowing neon on black, a live heartbeat and countdowns to the next classes in Muscat time. Members filter the week’s timetable, reserve a spot, take a goal quiz and claim a free trial day.',
    features: ['Classes starting soon with live countdowns', 'Weekly timetable with filters and reservations', 'Three-question quiz that suggests a plan', 'Monthly and yearly prices with a compare table', 'Free trial day booking'],
    sections: ['Neon hero', 'Timetable', 'Find your plan', 'Membership', 'Coaches', 'How busy it is', 'Free trial', 'Visit'],
    palette: [['#07080a', 'Night floor'], ['#c6ff1a', 'Acid lime'], ['#ff2e88', 'Hot magenta'], ['#22e3ff', 'Volt cyan']],
    fonts: [['Big Shoulders Display', 'Headings'], ['Barlow', 'Text'], ['JetBrains Mono', 'Times and labels']],
    tone: '#1a1f0a',
    ink: '#c6ff1a',
  },
  {
    slug: 'ember-saffron',
    name: 'Ember & Saffron',
    type: 'website',
    business: 'food',
    kind: 'Restaurant',
    look: 'Bold and warm',
    style: 'bold',
    tags: ['Menu filters', 'WhatsApp booking'],
    line: 'A charcoal grill with a menu that does the selling.',
    text: 'Big, hungry type, drawn dishes and a menu you can filter. Guests pick a date, time and party size, and the booking lands in WhatsApp ready to send.',
    features: ['Menu tabs with vegetarian and spicy filters', 'Open now status in Muscat time', 'Table booking that ends in WhatsApp', 'Opening hours with today highlighted', 'Moving dish ticker'],
    sections: ['Hero with tonight’s hours', 'Signature dishes', 'Full menu', 'Story and the room', 'Booking', 'Hours and map'],
    palette: [['#1b1512', 'Charcoal'], ['#f6ead7', 'Cream'], ['#f2a516', 'Saffron'], ['#d9431e', 'Ember']],
    fonts: [['Fraunces', 'Headings'], ['Manrope', 'Text']],
    tone: '#f2a516',
    ink: '#1b1512',
  },
  {
    slug: 'calma-dental',
    name: 'Calma Dental',
    type: 'website',
    business: 'health',
    kind: 'Dental clinic',
    look: 'Clean and calm',
    style: 'calm',
    tags: ['Online booking', 'Price list'],
    line: 'A clinic site that puts nervous patients at ease.',
    text: 'Soft colours, plenty of space and prices shown up front. Patients book in three short steps and see the next free slot before they scroll.',
    features: ['Three-step booking with taken slots greyed out', 'Next free slot in the hero', 'Treatments with “from” prices', 'Team cards with languages spoken', 'Questions that open and close'],
    sections: ['Hero with next free slot', 'Treatments and prices', 'Why choose us', 'The team', 'Booking', 'Questions', 'Visit'],
    palette: [['#f4faf8', 'Mist'], ['#e3f3ee', 'Mint'], ['#0f5c5a', 'Deep teal'], ['#ff8a6b', 'Coral']],
    fonts: [['Plus Jakarta Sans', 'Headings and text']],
    tone: '#cdeae1',
    ink: '#0f5c5a',
  },
  {
    slug: 'sablon-residences',
    name: 'Sablon Residences',
    type: 'website',
    business: 'property',
    kind: 'Real estate',
    look: 'Dark and luxurious',
    style: 'dark',
    tags: ['Floor plans', 'Unit filters'],
    line: 'A launch site for homes that sell on the view.',
    text: 'Night colours, gold details and slow, quiet motion. Buyers filter the residences, explore each floor plan room by room, and request a private viewing.',
    features: ['Residences filtered by bedrooms and view', 'Floor plans you explore room by room', 'Payment plan by construction milestone', 'Private viewing form linked to each home', 'Drawn sunset skyline'],
    sections: ['Hero at sunset', 'The idea', 'Residences', 'Floor plans', 'Amenities', 'Payment plan', 'Location', 'Private viewing'],
    palette: [['#0c0b0a', 'Night'], ['#1c1915', 'Stone'], ['#c9a96e', 'Champagne'], ['#ece5d8', 'Ivory']],
    fonts: [['Cormorant', 'Headings'], ['Manrope', 'Text']],
    tone: '#2a2420',
    ink: '#c9a96e',
  },
];

const types: [Template['type'], string][] = [['website', 'Websites'], ['shop', 'Online shops'], ['app', 'Apps']];
const businesses: [Template['business'], string][] = [['food', 'Food and cafés'], ['health', 'Clinics'], ['property', 'Real estate'], ['retail', 'Shops and brands'], ['agency', 'Agencies'], ['leisure', 'Family fun'], ['fitness', 'Fitness'], ['travel', 'Travel'], ['finance', 'Finance'], ['software', 'Software']];
const styles: [Template['style'], string][] = [['3d', '3D'], ['motion', 'Motion'], ['playful', 'Playful'], ['glass', 'Glass'], ['brutalist', 'Brutalist'], ['retro', 'Retro'], ['luxury', 'Luxury'], ['vibrant', 'Vibrant'], ['fresh', 'Fresh'], ['minimal', 'Minimal'], ['bold', 'Bold'], ['calm', 'Calm'], ['editorial', 'Editorial'], ['dark', 'Dark'], ['neon', 'Neon']];

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-right"/></svg>';
const out = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-out"/></svg>';

/* the Contact link that names the template, so every enquiry says which style was liked */
export function enquiryLink(template: Template) {
  const what = template.type === 'shop' ? 'an online shop' : template.type === 'app' ? 'an app' : 'a website';
  const brief = `I like the ${template.name} template (${template.look.toLowerCase()}) and would like ${what} in this style for my business.\n\nAbout my business: `;
  return `/contact/?service=other&brief=${encodeURIComponent(brief)}`;
}

const preview = (template: Template, sizes: string, lazy = true) => `<img src="/desk/img/device-tpl-${template.slug}.webp" srcset="/desk/img/device-tpl-${template.slug}-480.webp 480w, /desk/img/device-tpl-${template.slug}.webp 880w" sizes="${sizes}" alt="" width="880" height="550"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;

function card(template: Template, index: number) {
  return `<article class="tp-card" data-type="${template.type}" data-business="${template.business}" data-style="${template.style}" style="--tone:${template.tone};--tink:${template.ink}">`
    + `<a class="tp-card-img" href="/templates/${template.slug}/" tabindex="-1" aria-hidden="true">${preview(template, '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px', index > 1)}</a>`
    + `<div class="tp-card-txt"><small class="d-mono">${template.type === 'website' ? '' : `${types.find(([key]) => key === template.type)?.[1].replace(/s$/, '')} · `}${esc(template.kind)} · ${esc(template.look)}</small><h3><a href="/templates/${template.slug}/">${esc(template.name)}</a></h3><p>${esc(template.line)}</p>`
    + `<span class="tp-swatches" aria-hidden="true">${template.palette.map(([hex]) => `<i style="background:${hex}"></i>`).join('')}</span>`
    + `<span class="tp-tags">${template.tags.map((tag) => `<i>${esc(tag)}</i>`).join('')}</span></div>`
    + `<div class="tp-card-foot"><a class="d-btn d-btn-line d-btn-sm" href="/templates/${template.slug}/demo/">Open demo ${out}</a><a class="tp-more" href="/templates/${template.slug}/">Details ${arrow}</a></div></article>`;
}

function filterRow() {
  const chip = (group: string, key: string, label: string, count: number, on = false) => `<button type="button" data-tp-${group}="${key}" aria-pressed="${on}">${label}<i>${count}</i></button>`;
  const row = <K extends 'type' | 'business' | 'style'>(group: K, title: string, any: string, options: [Template[K], string][]) => `<div class="tp-filter" role="group" aria-label="${title}"><span class="d-mono">${title === 'Business type' ? 'Business' : title}</span>${chip(group, 'all', any, templates.length, true)}${options.filter(([key]) => templates.some((t) => t[group] === key)).map(([key, label]) => chip(group, key, label, templates.filter((t) => t[group] === key).length)).join('')}</div>`;
  /* the Type row only appears once there is more than one type */
  return (new Set(templates.map((t) => t.type)).size > 1 ? row('type', 'Type', 'All', types) : '')
    + row('business', 'Business type', 'All', businesses)
    + row('style', 'Style', 'Any', styles);
}

function detail(pathname: string) {
  const slug = pathname.split('/').filter(Boolean)[1];
  const template = templates.find((t) => t.slug === slug);
  if (!template) return '';
  /* three other templates, starting after this one, so each detail page suggests a different mix */
  const at = templates.indexOf(template);
  const others = [1, 2, 3].map((step) => templates[(at + step) % templates.length]).filter((t) => t !== template);
  return `<section class="tp-hero"><div class="d-wrap">`
    + `<ol class="tp-crumbs d-mono" aria-label="Breadcrumb"><li><a href="/">Home</a></li><li><a href="/templates/">Templates</a></li><li aria-current="page">${esc(template.name)}</li></ol>`
    + `<div class="tp-hero-in"><div><span class="d-tag d-mono"><i></i>${esc(template.kind)} · ${esc(template.look)}</span><h1 class="tp-h1">${esc(template.name)}</h1><p class="d-lede">${esc(template.text)}</p>`
    + `<div class="tp-cta"><a class="d-btn d-btn-ink" href="${enquiryLink(template)}" data-tp-enquire="${template.slug}">Start with this style ${arrow}</a><a class="d-btn d-btn-line" href="/templates/${template.slug}/demo/">Open the full demo ${out}</a></div>`
    + `<p class="tp-note">A demo for a fictional business. Your site gets your name, words, photos and colours.</p></div></div></div></section>`
    + `<section class="tp-live" aria-labelledby="tp-live-h"><div class="d-wrap"><h2 class="d-sr" id="tp-live-h">Live preview</h2>`
    + `<div class="d-win tp-stage"><div class="d-win-bar"><i></i><i></i><i></i><span>${template.slug}.demo</span><div class="tp-sizes" role="group" aria-label="Preview size"><button type="button" data-tp-size="laptop" aria-pressed="true">Laptop</button><button type="button" data-tp-size="tablet" aria-pressed="false">Tablet</button><button type="button" data-tp-size="phone" aria-pressed="false">Phone</button></div></div>`
    + `<div class="tp-frame" data-tp-frame data-size="laptop"><div class="tp-screen"><iframe src="/templates/${template.slug}/demo/?embed=1" title="${esc(template.name)} demo, live preview" loading="lazy"></iframe></div><noscript><p class="tp-noscript"><a href="/templates/${template.slug}/demo/">Open the demo</a></p></noscript></div></div>`
    + `</div></section>`
    + `<section class="tp-sec" aria-labelledby="tp-in-h"><div class="d-wrap tp-facts">`
    + `<div><h2 class="d-h2" id="tp-in-h">What’s <em>inside.</em></h2><ul class="tp-list">${template.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>`
    + `<div class="tp-side"><div class="tp-box"><h3 class="d-mono">Sections</h3><ol>${template.sections.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>`
    + `<div class="tp-box"><h3 class="d-mono">Colours</h3><ul class="tp-pal">${template.palette.map(([hex, name]) => `<li><i style="background:${hex}"></i><span>${esc(name)}<small>${hex}</small></span></li>`).join('')}</ul></div>`
    + `<div class="tp-box"><h3 class="d-mono">Fonts</h3><ul class="tp-fonts">${template.fonts.map(([font, role]) => `<li><b>${esc(font)}</b><span>${esc(role)}</span></li>`).join('')}</ul></div></div>`
    + `</div></section>`
    + `<section class="tp-sec tp-how" aria-labelledby="tp-how-h"><div class="d-wrap"><h2 class="d-h2" id="tp-how-h">From this demo <em>to your site.</em></h2><ol class="tp-steps">`
    + `<li><span class="d-mono">01</span><b>Tell me about your business</b><p>Press Start with this style. The template is already named in your message.</p></li>`
    + `<li><span class="d-mono">02</span><b>We make it yours</b><p>Your name, logo, colours, photos and words, in English, Arabic or both.</p></li>`
    + `<li><span class="d-mono">03</span><b>Launch and keep improving</b><p>Built to load fast on phones, with analytics and enquiry tracking set up, and support after launch.</p></li></ol>`
    + `<a class="d-btn d-btn-blue" href="${enquiryLink(template)}" data-tp-enquire="${template.slug}">Start with this style ${arrow}</a></div></section>`
    + `<section class="tp-sec" aria-labelledby="tp-more-h"><div class="d-wrap"><div class="d-head"><div><span class="d-mono tp-kick">More templates</span><h2 class="d-h2" id="tp-more-h">Other <em>styles.</em></h2></div><p><a href="/templates/">See all ${templates.length} templates</a></p></div><div class="tp-grid">${others.map((t) => card(t, 9)).join('')}</div></div></section>`;
}

/* the hero window in the gallery: one featured template per look */
const featured = ['orbit-audio', 'loudhouse-studio', 'jelly-jump', 'atelier-noon', 'pulse-yard', 'sablon-residences'];
function switcher() {
  const picks = featured.map((slug) => templates.find((t) => t.slug === slug)).filter((t): t is Template => Boolean(t)).slice(0, 4);
  const first = picks[0];
  const alt = (t: Template) => `The ${esc(t.name)} ${esc(t.kind.toLowerCase())} template on a laptop and a phone`;
  const label = (t: Template) => styles.find(([key]) => key === t.style)?.[1] || t.look;
  return `<a class="tp-switch-img" href="/templates/${first.slug}/" data-tp-switch-link><img src="/desk/img/device-tpl-${first.slug}.webp" alt="${alt(first)}" width="880" height="550" fetchpriority="high" decoding="async" data-tp-switch-img></a>`
    + `<div class="tp-switch-row" role="group" aria-label="Preview a style">${picks.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-tp-pick="${t.slug}" data-alt="${alt(t)}"><i style="background:${t.tone}"></i>${label(t)}</button>`).join('')}</div>`;
}

export const templateCount = templates.length;

export function fillTemplates(html: string, pathname: string) {
  const blocks: Record<string, () => string> = {
    count: () => String(templateCount),
    cards: () => templates.map(card).join(''),
    filters: filterRow,
    detail: () => detail(pathname),
    switch: switcher,
  };
  return html.replace(/<!--templates:([a-z]+)-->[\s\S]*?<!--\/templates:\1-->/g, (match, name: string) => (blocks[name] ? `<!--templates:${name}-->${blocks[name]()}<!--/templates:${name}-->` : match));
}
