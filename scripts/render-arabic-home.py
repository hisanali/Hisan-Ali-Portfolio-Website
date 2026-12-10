"""Render the English homepage composition with authored Arabic copy at build time."""
import json
import re
import sys
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

root = Path(__file__).resolve().parents[1]
locale = root / "desk/locale/ar"
copy = json.loads((locale / "home-copy.json").read_text())
attributes = json.loads((locale / "shared.json").read_text()) | json.loads((locale / "pages/home.json").read_text()) | copy
routes = json.loads((locale / "routes.json").read_text())


def destination(href):
    url = urlsplit(href)
    if url.scheme or url.netloc or url.path not in routes:
        return href
    native = routes[url.path]
    query = dict(parse_qsl(url.query))
    if not native:
        query["lang"] = "ar"
    return urlunsplit(("", "", native or url.path, urlencode(query), url.fragment))


VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class Localize(HTMLParser):
    raw = False
    # names marked translate="no" (template and brand names) stay as they are
    keep = []

    def handle_starttag(self, tag, attrs):
        source = self.get_starttag_text()
        for key, value in attrs:
            if key == "href":
                new = destination(value)
            elif key in ("aria-label", "alt", "title", "data-text", "placeholder"):
                new = attributes.get(value, value)
            else:
                continue
            if new != value:
                source = re.sub(r'(\s' + re.escape(key) + r'=)"[^"]*"', lambda m: m[1] + '"' + escape(new, quote=True) + '"', source, count=1)
        sys.stdout.write(source)
        self.raw = tag in ("script", "style")
        if tag not in VOID and (self.keep or ("translate", "no") in attrs):
            self.keep = self.keep + [tag]

    def handle_startendtag(self, tag, attrs):
        depth = len(self.keep)
        self.handle_starttag(tag, attrs)
        self.keep = self.keep[:depth]

    def handle_endtag(self, tag):
        sys.stdout.write(f"</{tag}>")
        self.raw = False
        if self.keep and self.keep[-1] == tag:
            self.keep = self.keep[:-1]

    def handle_comment(self, text):
        sys.stdout.write(f"<!--{text}-->")

    def handle_data(self, data):
        key = " ".join(data.split())
        if self.raw:
            sys.stdout.write(data)
        elif self.keep:
            sys.stdout.write(escape(data, quote=False))
        elif re.search("[A-Za-z]", key):
            sys.stdout.write(escape(data.replace(data.strip(), copy[key]), quote=False))
        else:
            sys.stdout.write(escape(data, quote=False))


source = (root / "index.html").read_text()
main = re.search(r"<main\b.*?</main>", source, re.S)[0]
# Regional guides remain directly accessible from the same bookmarked fragment.
markets = (('<a class="d-chip" href="/ar/' + path + '/">' + label + '</a>')
           for path, label in (('social-media-oman', 'عُمان'), ('uae', 'الإمارات'), ('ksa', 'السعودية'), ('qatar', 'قطر'), ('bahrain', 'البحرين'), ('kuwait', 'الكويت')))
main = main.replace('class="h-topics"', 'id="gcc-markets" class="h-topics"')
main = main.replace('GCC markets</a>', 'GCC markets</a>' + ''.join(markets))
for section, bookmark in (("builds", "ar-free-tools"), ("insights", "ar-guides"), ("services", "ar-s1")):
    main = re.sub(r'(<section [^>]*id="' + section + r'"[^>]*>)', r'\1<span id="' + bookmark + '"></span>', main, count=1)
Localize().feed(main)
