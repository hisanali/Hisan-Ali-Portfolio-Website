"""Build Arabic market guides and contact from their English page bodies."""
import json
import re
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
    if url.hostname == 'wa.me' and url.query:
        return urlunsplit((*url[:3], urlencode({'text': 'مرحبًا حسان، أودّ مناقشة مشروع تسويقي.'}), ''))
    if url.scheme or url.netloc or url.path not in routes:
        return value
    query = dict(parse_qsl(url.query))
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
        main = main.replace('</main>', '<script src="/ar/contact/brief.js?v=2" defer></script></main>')
        styles = ['/desk/pages.css?v=20261213-1', '/desk/contact.css?v=20261211-2']
        scripts = ['/contact-studio.js?v=14']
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
