"""Build Arabic market guides and contact from their English page bodies."""
import json
import re
import sys
from html import escape, unescape
from pathlib import Path
from urllib.parse import urlencode, urlsplit, urlunsplit, parse_qsl

root = Path(__file__).resolve().parents[1]
locale = root / 'desk/locale/ar'
routes = json.loads((locale / 'routes.json').read_text())
shared = json.loads((locale / 'shared.json').read_text())
assets = root / 'app/arabic-regions'


def local_link(value):
    url = urlsplit(value)
    if value == '/blog/local-seo-muscat-businesses/restaurant-checklist.txt':
        return '/ar' + value
    if url.hostname == 'wa.me' and url.query:
        return urlunsplit((*url[:3], urlencode({'text': 'مرحبًا حسان، أودّ مناقشة مشروع تسويقي.'}), ''))
    if url.scheme or url.netloc or url.path not in routes:
        return value
    query = dict(parse_qsl(url.query))
    if url.path == '/contact/' and 'from' in query:
        source = urlsplit(query['from'])
        native_guide = routes.get(source.path)
        if not (source.scheme or source.netloc) and native_guide and native_guide.startswith(('/ar/blog/', '/ar/freelance-digital-marketer-oman/')):
            query['from'] = urlunsplit(source._replace(path=native_guide))
    twin = routes[url.path]
    if not twin:
        query['lang'] = 'ar'
    return urlunsplit(('', '', twin or url.path, urlencode(query), url.fragment))


def localized(markup, words):
    # Keep scripts, SVG geometry and tag names intact. Only translate text and UI attributes.
    def text(match):
        value = unescape(match[0])
        key = ' '.join(value.split())
        if not key or key not in words:
            return match[0]
        return escape(value.replace(value.strip(), words[key]), quote=False)

    def token(match):
        raw = match[0]
        if raw.startswith(('<!--', '<script', '<style')):
            return raw
        if raw.startswith('<'):
            def attribute(attr):
                name, value = attr[1], unescape(attr[2])
                translated = (value if 'hreflang="en"' in raw else local_link(value)) if name == 'href' else words.get(value, value)
                return name + '="' + escape(translated, quote=True) + '"'
            return re.sub(r'\b(href|title|aria-label|placeholder|alt)="([^"]*)"', attribute, raw)
        return text(match)
    return re.sub(r'<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>|[^<]+', token, markup, flags=re.S)



def render_native_page(route):
    """Render the source page and localize its metadata, body and structured data."""
    words = shared | json.loads((locale / 'pages' / (route.replace('/', '--') + '.json')).read_text())
    source = (root / route / 'index.html').read_text()
    domain = 'https://hisanali.com'
    en_url = f'{domain}/{route}/'
    ar_url = f'{domain}/ar/{route}/'
    source = source.replace('<html lang="en"', '<html lang="ar" dir="rtl"', 1)
    source = source.replace(f'<link rel="canonical" href="{en_url}">', f'<link rel="canonical" href="{ar_url}">', 1)
    source = re.sub(r'<title>(.*?)</title>', lambda m: '<title>' + escape(words[unescape(m[1])]) + '</title>', source, count=1)

    def meta(match):
        field, value = match[1], unescape(match[2])
        if field in ('og:url', 'twitter:url'):
            value = ar_url
        elif field == 'keywords':
            value = '، '.join(words[term.strip()] for term in value.split(','))
        elif field in ('author', 'description', 'og:title', 'og:description', 'og:site_name', 'twitter:title', 'twitter:description'):
            value = words[value]
        else:
            return match[0]
        return match[0].replace('content="' + match[2] + '"', 'content="' + escape(value, quote=True) + '"')
    source = re.sub(r'<meta (?:name|property)="([^"]+)" content="([^"]*)">', meta, source)
    source = source.replace('</head>', '<meta property="og:locale" content="ar_OM"><link rel="stylesheet" href="/desk/arabic-reader.css?v=20261211-rtl1"></head>', 1)

    def schema(value, key=''):
        if isinstance(value, dict):
            return {name: schema(item, name) for name, item in value.items()}
        if isinstance(value, list):
            return [schema(item, key) for item in value]
        if isinstance(value, str):
            if value.startswith(en_url):
                return ar_url + value[len(en_url):]
            if key == 'item' and value.startswith(domain + '/'):
                return domain + local_link(value[len(domain):])
            if key == 'inLanguage':
                return 'ar'
            if key in ('name', 'description', 'text', 'serviceType', 'headline', 'articleSection', 'keywords'):
                return words[value]
        return value

    def script(opening, data):
        return opening + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c') + '</script>'

    main = re.search(r'<main\b.*?</main>', source, re.S)
    body = localized(main[0], words)

    def brief_builder(match):
        data = json.loads(match[2])
        # Keep service IDs, contact slugs and goal values identical in both languages.
        for group, fields in [('services', ('name', 'short', 'stage')), ('goals', ('label', 'phrase', 'why'))]:
            for item in data[group].values():
                for field in fields:
                    item[field] = words[item[field]]
        return script(match[1], data)
    body = re.sub(r'(<script type="application/json" id="sv-data">)(.*?)</script>', brief_builder, body, flags=re.S)
    source = source[:main.start()] + body + source[main.end():]

    def structured_data(match):
        data = schema(json.loads(match[2]))
        if data.get('@type') == 'Article' and 'wordCount' in data:
            article = re.search(r'<article\b[^>]*>(.*?)</article>', body, re.S)[1]
            data['wordCount'] = len(unescape(re.sub('<[^>]+>', ' ', article)).split())
        return script(match[1], data)

    return re.sub(r'(<script type="application/ld\+json">)(.*?)</script>', structured_data, source, flags=re.S)


if sys.argv[1:]:
    if sys.argv[1:] == ['--services']:
        route = 'services'
    elif len(sys.argv) == 3 and sys.argv[1] == '--page' and sys.argv[2] in ('services', 'freelance-digital-marketer-oman', 'blog/local-seo-muscat-businesses'):
        route = sys.argv[2]
    else:
        sys.exit('Usage: render-arabic-interiors.py [--services | --page {services,blog/local-seo-muscat-businesses}]')
    rendered = render_native_page(route)
    sys.stdout.write('\n'.join(line.rstrip() for line in rendered.rstrip().splitlines()) + '\n')
    sys.exit(0)


for market in ('contact', 'uae', 'ksa', 'qatar', 'kuwait', 'bahrain'):
    contact = market == 'contact'
    source = 'contact' if contact else 'gcc/' + market
    en = (root / source / 'index.html').read_text()
    path = root / 'ar' / market / 'index.html'
    ar = path.read_text()
    words = shared | json.loads((locale / 'pages' / (source.replace('/', '--') + '.json')).read_text())
    main = re.search(r'<main\b.*?</main>', en, re.S)[0]
    if contact:
        form = '<details data-direct-brief class="pg-card ct-ar-brief"><summary>إرسال نموذج مختصر</summary>' + (assets / 'brief.html').read_text() + '</details>'
        main = main.replace('<div class="ct-chat" data-ct-chat>', '<div class="ct-ar-panel"><div class="ct-chat" data-ct-chat>')
        main = re.sub(r'(</div>)(\s*</div>\s*</section>\s*<script type="application/json")', lambda m: m[1] + form + '</div>' + m[2], main, count=1)
        main = main.replace('data-ct-hello-word', 'lang="ar"')
        main = re.sub(r'<span class="d-sr">hello</span>', '', main).replace('class="c-hello" aria-hidden="true"', 'class="c-hello"')
        chat_data = re.search(r'(<script type="application/json" id="ct-data">)(.*?)(</script>)', main, re.S)
        data = json.loads(chat_data[2])
        data['copy'] = json.loads((assets / 'chat-copy.json').read_text())
        for group in ('services', 'goals', 'budgets'):
            for item in data[group]:
                item['label'] = data['copy'].get(item['label'], item['label'])
        main = main[:chat_data.start(2)] + json.dumps(data, ensure_ascii=False) + main[chat_data.end(2):]
        main = main.replace('</main>', '<script src="/ar/contact/brief.js?v=5" defer></script></main>')
        styles = ['/desk/pages.css?v=20261213-1', '/desk/contact.css?v=20261211-2']
        scripts = ['/contact-studio.js?v=15']
    else:
        extra = (assets / (market + '.html')).read_text()
        for anchor, target in zip(range(1, 6), ('platforms', 'dates', 'law', 'work', 'faq')):
            main = re.sub(r'(<(?:section|h2)\b[^>]*\bid="' + target + r'"[^>]*>)', r'\1<span id="ar-s' + str(anchor) + '"></span>', main, count=1)
        # Keep existing Arabic campaign examples and their bookmarked URLs.
        market_links = '<div class="gc-links"><a href="/gcc/">'
        for section in re.findall(r'<section class="ar-sec" id="([^"]+)">', extra):
            if f'id="{section}"' in main:
                main = re.sub(r'<h3 id="' + re.escape(section) + r'">.*?(?=' + re.escape(market_links) + ')', '', main, count=1, flags=re.S)
        main = main.replace(market_links, extra + market_links, 1)
        main = main.replace(
            f'<a rel="alternate" href="/ar/{market}/" lang="ar" hreflang="ar">العربية</a>',
            f'<a rel="alternate" href="/gcc/{market}/" lang="en" hreflang="en">English</a>',
        )
        main = main.replace(f'<a href="/ar/{market}/" lang="ar">', f'<a href="/gcc/{market}/" lang="en" hreflang="en">')
        main = re.sub(r'(<a href="/gcc/' + market + r'/" lang="en" hreflang="en">).*?</a>', r'\1Read in English</a>', main)

        ar = re.sub(r'<body[^>]*>', lambda _: re.search(r'<body[^>]*>', en)[0], ar, count=1)
        styles = ['/blog/fact-edition.css?v=1', '/gcc/gcc.css?v=1', '/blog/field-guide.css?v=2', '/desk/article.css?v=20261212-1']
        scripts = ['/blog/fact-edition.js?v=1']
    ar = re.sub(r'<!--regional-assets-->.*?<!--/regional-assets-->', '', ar, flags=re.S)
    links = ''.join('<link rel="stylesheet" href="' + s + '">' for s in styles + ['/desk/arabic-interiors.css'])
    scripts = ''.join('<script src="' + s + '" defer></script>' for s in scripts)
    ar = ar.replace('</head>', '<!--regional-assets-->' + links + scripts + '<!--/regional-assets--></head>')
    ar = re.sub(r'<main\b.*?</main>', lambda _: localized(main, words), ar, count=1, flags=re.S)
    if not contact:
        faq = re.search(r'<section class="lead-faq"[^>]*>(.*?)</section>', ar, re.S)
        def plain(html):
            return unescape(re.sub('<[^>]+>', '', html)).strip()
        pairs = re.findall(r'<summary>(.*?)</summary>\s*<p>(.*?)</p>', faq[1], re.S)
        def update_schema(match):
            data = json.loads(match[1])
            for item in data.get('@graph', []):
                if item.get('@type') == 'FAQPage' and pairs:
                    item['mainEntity'] = [{'@type': 'Question', 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for q, a in pairs]
            return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + '</script>'
        ar = re.sub(r'<script type="application/ld\+json">(.*?)</script>', update_schema, ar, flags=re.S)
    path.write_text(ar)

# The calculator uses the same controls, styles and calculations in both languages.
source = 'tools/google-ads-calculator'
en = (root / source / 'index.html').read_text()
path = root / 'ar' / source / 'index.html'
ar = re.sub(r'<!--calculator-assets-->.*?<!--/calculator-assets-->', '', path.read_text(), flags=re.S)
words = shared | json.loads((locale / 'pages/tools--google-ads-calculator.json').read_text())
main = re.search(r'<main\b.*?</main>', en, re.S)[0]
ar = re.sub(r'<main\b.*?</main>', lambda _: localized(main, words), ar, count=1, flags=re.S)
styles = re.findall(r'<link rel="stylesheet" href="/tools/[^"]+">', en)
styles.append('<link rel="stylesheet" href="/tools/shared/tool-kit-rtl.css">')
scripts = re.findall(r'<script src="/tools/[^"]+"[^>]*></script>', en)
ar = ar.replace('</head>', '<!--calculator-assets-->' + ''.join(styles) + '<!--/calculator-assets--></head>')
ar = ar.replace('</body>', '<!--calculator-assets-->' + ''.join(scripts) + '<!--/calculator-assets--></body>')
path.write_text(ar)
