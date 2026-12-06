#!/usr/bin/env python3
"""Builds the Arabic tool pages (/ar/tools/<slug>/) from the English tool pages.

Each Arabic page is the English page with its wording swapped through the table below, set
right to left, with its own title, description and links between the two languages. The tool
scripts are shared: they read the page language (window.TK.t in tools/shared/tool-kit.js).

Run it after changing an English tool page, then regenerate the site:
    python3 scripts/build-arabic-tools.py
    node scripts/generate-static-site.mjs
Every English phrase in a table must be found on the page, so a change to the English wording
stops the script instead of leaving English text on the Arabic page.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://hisanali.com'
VERSION = '20261209-1'

FONT = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">')

# phrases both tool pages share
COMMON = [
    ('Free marketing tool · no sign-up', 'أداة تسويق مجانية · من دون تسجيل'),
    ('</svg>No sign-up</li>', '</svg>من دون تسجيل</li>'),
    ('aria-label="Progress"', 'aria-label="الخطوات"'),
    ('</svg>Runs on your device</span>', '</svg>يعمل على جهازك</span>'),
    ('<h2 class="tk-h2">How it works</h2>', '<h2 class="tk-h2">كيف تعمل الأداة</h2>'),
    ('</svg>No uploads</li>', '</svg>بلا رفع ملفات</li>'),
    ('</svg>No account</li>', '</svg>بلا حساب</li>'),
    ('</svg>No watermark</li>', '</svg>بلا علامة مائية</li>'),
    ('</svg>Works offline</li>', '</svg>يعمل دون اتصال</li>'),
    ('>Questions, answered</h2>', '>أسئلة شائعة</h2>'),
]

TOOLS = {
    'whatsapp-link-generator': {
        'name': 'مولّد روابط واتساب',
        'title': 'مولّد روابط واتساب | روابط wa.me وأزرار ورموز QR مجانًا',
        'description': 'أنشئ رابط واتساب للمحادثة المباشرة مع رسالة جاهزة، وزرًّا جاهزًا للصق في موقعك، ورمز QR للطباعة. مجاني ومن دون تسجيل.',
        'keywords': 'مولد رابط واتساب, رابط واتساب مباشر, رابط wa.me, زر واتساب للموقع, باركود واتساب, رمز QR واتساب',
        'more': [
            ('/ar/tools/qr-code-generator/', '#dfff63', 'qr', 'مولّد رموز QR', 'رموز QR بتصميمك تُمسح بسهولة'),
        ],
        'table': [
            ('<h1>Start WhatsApp chats <span class="tk-scribble">in one tap</span></h1>', '<h1>ابدأ محادثات واتساب <span class="tk-scribble">بلمسة واحدة</span></h1>'),
            ('Create a click-to-chat link with a ready-made message, a website button you can paste anywhere, and a QR code for print.', 'أنشئ رابط محادثة مع رسالة جاهزة، وزرًّا لموقعك تلصقه في أي مكان، ورمز QR للمطبوعات.'),
            ('</svg>Works with WhatsApp Business</li>', '</svg>يعمل مع واتساب للأعمال</li>'),
            ('</svg>No redirects or tracking</li>', '</svg>بلا تحويل ولا تتبّع</li>'),
            ('<section class="tk-app" aria-label="WhatsApp Link Generator">', '<section class="tk-app" aria-label="مولّد روابط واتساب">'),
            ('<b>WhatsApp Link Generator</b><small>Links, buttons and QR</small>', '<b>مولّد روابط واتساب</b><small>روابط وأزرار ورموز QR</small>'),
            ('<b>Number</b>', '<b>الرقم</b>'), ('<b>Message</b>', '<b>الرسالة</b>'), ('<b>Share</b>', '<b>المشاركة</b>'),
            ('Your WhatsApp number</h2>', 'رقم واتساب</h2>'),
            ('for="waCc">Country</label><select class="tk-select" id="waCc">', 'for="waCc">الدولة</label><select class="tk-select" id="waCc" dir="ltr">'),
            ('<option value="">Other (type full number)</option>', '<option value="" dir="rtl">أخرى (اكتب الرقم كاملًا)</option>'),
            ('for="waPhone">Phone number</label>', 'for="waPhone">رقم الهاتف</label>'),
            ('Pre-filled message</h2>', 'رسالة جاهزة</h2>'),
            ('<div class="calc-chips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">', '<div class="calc-chips" role="group" aria-label="قوالب الرسائل" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">'),
            ('aria-pressed="false">Enquiry</button>', 'aria-pressed="false">استفسار</button>'),
            ('aria-pressed="false">Prices</button>', 'aria-pressed="false">الأسعار</button>'),
            ('aria-pressed="false">Booking</button>', 'aria-pressed="false">حجز</button>'),
            ('aria-pressed="false">Order</button>', 'aria-pressed="false">طلب</button>'),
            ('aria-pressed="false">Support</button>', 'aria-pressed="false">دعم</button>'),
            ('<label class="tk-sr" for="waMsg">Message</label>', '<label class="tk-sr" for="waMsg">الرسالة</label>'),
            ('placeholder="Hi! I’d like to know more about…"', 'placeholder="مرحبًا! أرغب في معرفة المزيد عن…"'),
            ('Website button</h2><div class="tk-seg" id="waStyle" role="group">', 'زر للموقع</h2><div class="tk-seg" id="waStyle" role="group" aria-label="شكل الزر">'),
            ('aria-pressed="true">Solid</button>', 'aria-pressed="true">ممتلئ</button>'),
            ('data-value="outline">Outline</button>', 'data-value="outline">بإطار</button>'),
            ('data-value="float">Floating</button>', 'data-value="float">عائم</button>'),
            ('for="waLabel">Button text</label><input class="tk-input" id="waLabel" value="Chat on WhatsApp"', 'for="waLabel">نص الزر</label><input class="tk-input" id="waLabel" value="تواصل عبر واتساب"'),
            ('<span class="tk-label">Colour</span>', '<span class="tk-label">اللون</span>'),
            ('aria-label="Button colour"', 'aria-label="لون الزر"'),
            ('aria-label="Button colour hex code"', 'aria-label="رمز لون الزر بصيغة HEX"'),
            ('Paste this HTML into your site, page builder or Linktree-style page.', 'الصق كود HTML هذا في موقعك أو منشئ الصفحات أو صفحة الروابط.'),
            ('</svg>Copy button code</button>', '</svg>نسخ كود الزر</button>'),
            ('<pre class="tk-code" id="waCode"', '<pre class="tk-code" id="waCode" dir="ltr"'),
            ('<aside class="tk-panel" aria-label="Settings">', '<aside class="tk-panel" aria-label="رابطك">'),
            ('<h2 class="tk-panel-title">Your link</h2>', '<h2 class="tk-panel-title">رابطك</h2>'),
            ('id="waLink" aria-live="polite">', 'id="waLink" aria-live="polite" dir="auto">'),
            ('</svg>Copy link</button>', '</svg>نسخ الرابط</button>'),
            ('</svg>Test in WhatsApp</button>', '</svg>جرّبه في واتساب</button>'),
            ('aria-label="WhatsApp QR code"', 'aria-label="رمز QR لواتساب"'),
            ('</svg>Download QR (PNG)</button>', '</svg>تنزيل رمز QR بصيغة PNG</button>'),
            ('Print the QR on menus, flyers and shop windows.', 'اطبع الرمز على قوائم الطعام والمنشورات وواجهات المحلات.'),
            ('For GCC customers, WhatsApp is often the fastest way to an enquiry.', 'في الخليج، واتساب غالبًا هو أسرع طريق ليصلك استفسار العميل.'),
            ('<b>Enter your number</b><p>Pick the country code and type your WhatsApp or WhatsApp Business number.</p>', '<b>أدخل رقمك</b><p>اختر رمز الدولة واكتب رقم واتساب أو واتساب للأعمال.</p>'),
            ('<b>Write the opening message</b><p>Pick a template or write your own, so customers start the chat with one tap.</p>', '<b>اكتب الرسالة الأولى</b><p>اختر قالبًا أو اكتب رسالتك، ليبدأ العميل المحادثة بلمسة واحدة.</p>'),
            ('<b>Share it everywhere</b><p>Copy the link for Instagram bios and ads, paste the button on your website, or print the QR.</p>', '<b>شاركه في كل مكان</b><p>انسخ الرابط لنبذة إنستغرام والإعلانات، أو الصق الزر في موقعك، أو اطبع رمز QR.</p>'),
            ('<h2>No middleman</h2><p>Links go straight to WhatsApp’s official wa.me address — no redirect service, no tracking, nothing that can expire.</p>', '<h2>بلا وسيط</h2><p>تذهب الروابط مباشرة إلى عنوان واتساب الرسمي wa.me، بلا خدمة تحويل ولا تتبّع ولا شيء تنتهي صلاحيته.</p>'),
            ('<summary>Does this work with WhatsApp Business?<span>', '<summary>هل تعمل مع واتساب للأعمال؟<span>'),
            ('<p>Yes. wa.me links work with both WhatsApp and WhatsApp Business numbers.</p>', '<p>نعم. روابط wa.me تعمل مع أرقام واتساب وواتساب للأعمال.</p>'),
            ('<summary>Why must I drop the leading zero?<span>', '<summary>لماذا أحذف الصفر من أول الرقم؟<span>'),
            ('<p>WhatsApp links need the full international number without “+”, spaces or the local leading 0 — this tool formats it for you.</p>', '<p>تحتاج روابط واتساب إلى الرقم الدولي كاملًا بلا «+» ولا مسافات ولا الصفر المحلي في أوله، وهذه الأداة تنسّقه لك تلقائيًا.</p>'),
            ('<summary>Will the link ever stop working?<span>', '<summary>هل يتوقف الرابط عن العمل يومًا؟<span>'),
            ('<p>No. It’s WhatsApp’s official click-to-chat format, so it works as long as the number is on WhatsApp.</p>', '<p>لا. إنه صيغة واتساب الرسمية للمحادثة المباشرة، ويعمل ما دام الرقم مسجّلًا في واتساب.</p>'),
            ('<summary>Where should I use the link?<span>', '<summary>أين أستخدم الرابط؟<span>'),
            ('<p>Instagram and TikTok bios, Google Business Profile, ads, email signatures and your website — anywhere customers might want to message you.</p>', '<p>في نبذة إنستغرام وتيك توك، وملف نشاطك التجاري على جوجل، والإعلانات، وتوقيع البريد الإلكتروني، وموقعك، أي مكان قد يرغب العملاء في مراسلتك منه.</p>'),
        ],
    },
    'qr-code-generator': {
        'name': 'مولّد رموز QR',
        'title': 'مولّد رموز QR مجاني | روابط وواتساب وواي فاي وبطاقات اتصال',
        'description': 'أنشئ رموز QR لروابط المواقع وواتساب والواي فاي وبطاقات الاتصال، بألوانك وشعارك، مع فحص لسهولة المسح. مجاني ومن دون تسجيل ولا تنتهي صلاحيته.',
        'keywords': 'مولد رمز QR, انشاء باركود, باركود واتساب, باركود واي فاي, رمز QR بشعار, QR code بالعربي',
        'more': [
            ('/ar/tools/whatsapp-link-generator/', '#a8e6c2', 'whatsapp', 'مولّد روابط واتساب', 'روابط وأزرار ورموز QR لواتساب'),
        ],
        'table': [
            ('<h1>QR codes <span class="tk-scribble">people scan</span></h1>', '<h1>رموز QR <span class="tk-scribble">تُمسح بسهولة</span></h1>'),
            ('Links, WhatsApp, Wi-Fi, contact cards and more — styled with your colours and logo, checked for scannability, free forever.', 'روابط وواتساب وواي فاي وبطاقات اتصال وغيرها، بألوانك وشعارك، مع فحص لسهولة المسح، ومجانًا دائمًا.'),
            ('</svg>Codes never expire</li>', '</svg>رموز لا تنتهي صلاحيتها</li>'),
            ('</svg>No tracking redirects</li>', '</svg>بلا تحويل للتتبّع</li>'),
            ('<section class="tk-app" aria-label="QR Code Generator">', '<section class="tk-app" aria-label="مولّد رموز QR">'),
            ('<b>QR Code Generator</b><small>Styled, scannable QR codes</small>', '<b>مولّد رموز QR</b><small>رموز QR بتصميمك تُمسح بسهولة</small>'),
            ('<b>Content</b>', '<b>المحتوى</b>'), ('<b>Style</b>', '<b>التصميم</b>'), ('<b>Download</b>', '<b>التنزيل</b>'),
            ('What should it do?</h2>', 'ماذا يفعل الرمز؟</h2>'),
            ('aria-label="QR code type"', 'aria-label="نوع رمز QR"'),
            ('</svg>Link</button>', '</svg>رابط</button>'),
            ('</svg>WhatsApp</button>', '</svg>واتساب</button>'),
            ('</svg>Wi-Fi</button>', '</svg>واي فاي</button>'),
            ('</svg>Contact</button>', '</svg>جهة اتصال</button>'),
            ('</svg>Email</button>', '</svg>بريد</button>'),
            ('</svg>Call</button>', '</svg>اتصال</button>'),
            ('</svg>SMS</button>', '</svg>رسالة نصية</button>'),
            ('</svg>Text</button>', '</svg>نص</button>'),
            ('<span class="tk-block-n">2</span>Make it yours</h2>', '<span class="tk-block-n">2</span>اجعله بتصميمك</h2>'),
            ('<span class="tk-label">Pattern</span><div class="tk-seg" id="qrDots" role="group"><button type="button" data-value="square" aria-pressed="true">Square</button><button type="button" data-value="rounded">Rounded</button><button type="button" data-value="dots">Dots</button><button type="button" data-value="classy-rounded">Classy</button><button type="button" data-value="extra-rounded">Soft</button></div>',
             '<span class="tk-label">النقش</span><div class="tk-seg" id="qrDots" role="group" aria-label="النقش"><button type="button" data-value="square" aria-pressed="true">مربّع</button><button type="button" data-value="rounded">مستدير</button><button type="button" data-value="dots">نقاط</button><button type="button" data-value="classy-rounded">أنيق</button><button type="button" data-value="extra-rounded">ناعم</button></div>'),
            ('<span class="tk-label">Corners</span><div class="tk-seg" id="qrCorners" role="group"><button type="button" data-value="square" aria-pressed="true">Square</button><button type="button" data-value="rounded">Rounded</button><button type="button" data-value="dot">Circle</button></div>',
             '<span class="tk-label">الزوايا</span><div class="tk-seg" id="qrCorners" role="group" aria-label="الزوايا"><button type="button" data-value="square" aria-pressed="true">مربّعة</button><button type="button" data-value="rounded">مستديرة</button><button type="button" data-value="dot">دائرية</button></div>'),
            ('<span class="tk-label">Code colour</span>', '<span class="tk-label">لون الرمز</span>'),
            ('aria-label="Code colour"', 'aria-label="لون الرمز"'),
            ('aria-label="Code colour hex code"', 'aria-label="رمز لون الرمز بصيغة HEX"'),
            ('<span class="tk-label">Background <button', '<span class="tk-label">الخلفية <button'),
            ('</svg>Swap</button>', '</svg>تبديل</button>'),
            ('aria-label="Background colour"', 'aria-label="لون الخلفية"'),
            ('aria-label="Background colour hex code"', 'aria-label="رمز لون الخلفية بصيغة HEX"'),
            ('Transparent background<input', 'خلفية شفافة<input'),
            ('Logo in the middle <span class="tk-val">optional</span>', 'شعار في المنتصف <span class="tk-val">اختياري</span>'),
            ('</svg>Add a logo</label>', '</svg>إضافة شعار</label>'),
            ('aria-label="Remove logo"', 'aria-label="إزالة الشعار"'),
            ('Logo size <output', 'حجم الشعار <output'),
            ('Quiet zone <output', 'الهامش <output'),
            ('<span class="tk-label">Error correction</span><div class="tk-seg" id="qrEcc" role="group">', '<span class="tk-label">تصحيح الأخطاء</span><div class="tk-seg" id="qrEcc" role="group" aria-label="تصحيح الأخطاء" dir="ltr">'),
            ('Higher error correction survives smudges and logos, but makes a denser code.', 'المستوى الأعلى يتحمّل البقع والشعارات، لكنه يجعل الرمز أكثف.'),
            ('<aside class="tk-panel" aria-label="Settings">', '<aside class="tk-panel" aria-label="المعاينة والتنزيل">'),
            ('aria-label="QR code preview"', 'aria-label="معاينة رمز QR"'),
            ('<p class="qr-payload" id="qrPayload">', '<p class="qr-payload" id="qrPayload" dir="ltr">'),
            ('for="qrSize">Download size</label>', 'for="qrSize">حجم التنزيل</label>'),
            ('512 × 512 px — web', '512 × 512 بكسل للويب'),
            ('1024 × 1024 px — standard', '1024 × 1024 بكسل، الحجم المعتاد'),
            ('2048 × 2048 px — print', '2048 × 2048 بكسل للطباعة'),
            ('</svg>Download PNG</button>', '</svg>تنزيل PNG</button>'),
            ('>SVG · print</button>', '>SVG للطباعة</button>'),
            ('</svg>Copy image</button>', '</svg>نسخ الصورة</button>'),
            ('Three quick steps — and your code works forever, because there’s no redirect service in the middle.', 'ثلاث خطوات سريعة، ويعمل رمزك إلى الأبد لأنه لا توجد خدمة تحويل في المنتصف.'),
            ('<b>Choose what it does</b><p>Open a link, start a WhatsApp chat, join Wi-Fi, save a contact, send an email or SMS, or call a number.</p>', '<b>اختر ما يفعله</b><p>فتح رابط، أو بدء محادثة واتساب، أو الاتصال بشبكة واي فاي، أو حفظ جهة اتصال، أو إرسال بريد أو رسالة نصية، أو الاتصال برقم.</p>'),
            ('<b>Make it yours</b><p>Pick a pattern, corners and colours, and add your logo. The live check warns you about low contrast.</p>', '<b>اجعله بتصميمك</b><p>اختر النقش والزوايا والألوان، وأضف شعارك. والفحص المباشر ينبّهك إلى ضعف التباين.</p>'),
            ('<b>Download and test</b><p>Export PNG or JPG, or SVG for crisp printing. Always test with your phone camera before you print.</p>', '<b>نزّله وجرّبه</b><p>صدّره بصيغة PNG أو JPG، أو SVG لطباعة حادة. وجرّبه دائمًا بكاميرا هاتفك قبل الطباعة.</p>'),
            ('<h2>No tracking, no expiry</h2><p>The content is encoded straight into the code. There’s no redirect server that can go down, show ads or track the people who scan it.</p>', '<h2>بلا تتبّع ولا انتهاء صلاحية</h2><p>المحتوى مكتوب داخل الرمز نفسه. لا يوجد خادم تحويل قد يتوقف أو يعرض إعلانات أو يتتبّع من يمسح الرمز.</p>'),
            ('<summary>Do these QR codes expire?<span>', '<summary>هل تنتهي صلاحية هذه الرموز؟<span>'),
            ('<p>Never. The content is stored in the code itself — there’s no middleman service that can shut down or start charging.</p>', '<p>أبدًا. المحتوى محفوظ داخل الرمز نفسه، ولا توجد خدمة وسيطة قد تتوقف أو تبدأ بفرض رسوم.</p>'),
            ('<summary>Which format should I use for print?<span>', '<summary>ما الصيغة المناسبة للطباعة؟<span>'),
            ('<p>SVG scales to any size without blurring, which makes it ideal for print. PNG at 2048 px also works well.</p>', '<p>صيغة SVG تكبر إلى أي حجم بلا تشويش، لذا هي الأنسب للطباعة. وصيغة PNG بحجم 2048 بكسل تعمل جيدًا أيضًا.</p>'),
            ('<summary>Will a logo stop it from scanning?<span>', '<summary>هل يمنع الشعار قراءة الرمز؟<span>'),
            ('<p>We raise error correction automatically when you add a logo. Keep the logo at 30% or less and test before printing.</p>', '<p>نرفع مستوى تصحيح الأخطاء تلقائيًا عند إضافة شعار. اجعل الشعار بحجم 30% أو أقل، وجرّب الرمز قبل الطباعة.</p>'),
            ('<summary>Can I see how many people scanned it?<span>', '<summary>هل أعرف عدد من مسحوا الرمز؟<span>'),
            ('<p>Point the code at a link with UTM tags — build one with the <a href="/tools/utm-builder/">UTM Builder</a> — and check the visits in Google Analytics.</p>', '<p>اجعل الرمز يفتح رابطًا يحمل وسوم UTM، وأنشئه بأداة <a href="/tools/utm-builder/" hreflang="en">UTM Builder</a>، ثم تابع الزيارات في Google Analytics.</p>'),
        ],
    },
}


def swap(page, old, new, where):
    if old not in page:
        sys.exit(f'{where}: English text not found, update the table: {old[:90]}')
    return page.replace(old, new)


def more_section(more):
    """The closing "more tools" list: the other Arabic tools, then the English hub."""
    items = list(more) + [
        ('/ar/', '#2343ee', 'globe', 'التسويق الرقمي في عُمان', 'سيو وإعلانات ووسائل تواصل بالعربية'),
    ]
    links = ''.join(
        f'<a href="{href}"><span class="tk-more-ic" style="--c:{color}"><svg class="tk-i" aria-hidden="true"><use href="#tk-i-{icon}"/></svg></span>'
        f'<span><b>{name}</b><small>{note}</small></span><svg class="tk-i tk-go" aria-hidden="true"><use href="#tk-i-arrow"/></svg></a>'
        for href, color, icon, name, note in items)
    return ('<section class="tk-section">\n    <div class="tk-wrap">\n'
            '      <h2 class="tk-h2">أدوات أخرى</h2>\n'
            '      <p class="tk-lead">كل الأدوات مجانية وتعمل داخل متصفحك، فلا تُرفع ملفاتك ولا بياناتك إلى أي خادم.</p>\n'
            f'      <nav class="tk-more" aria-label="أدوات أخرى">{links}</nav>\n'
            '      <p class="tk-more-all"><a class="tk-btn" href="/tools/" hreflang="en">كل الأدوات <span lang="en">(English)</span></a></p>\n'
            '    </div>\n  </section>\n</main>')


def alternates(slug):
    ar, en = f'{SITE}/ar/tools/{slug}/', f'{SITE}/tools/{slug}/'
    return (f'<link rel="alternate" hreflang="en" href="{en}">\n    '
            f'<link rel="alternate" hreflang="ar" href="{ar}">\n    '
            f'<link rel="alternate" hreflang="x-default" href="{en}">')


def build(slug, tool):
    english_file = ROOT / 'tools' / slug / 'index.html'
    english = english_file.read_text(encoding='utf-8')
    where = f'tools/{slug}'

    # the English page links to its Arabic twin (once)
    canonical_en = f'<link rel="canonical" href="{SITE}/tools/{slug}/">'
    if '<link rel="alternate" hreflang="ar"' not in english:
        english = swap(english, canonical_en, f'{canonical_en}\n    {alternates(slug)}', where)
        english_file.write_text(english, encoding='utf-8')

    page = english
    # the desk shell and the recent-tools recorder are added again when the site is generated
    for name in ('head', 'header', 'footer'):
        page = re.sub(rf'<!--desk:{name}-->[\s\S]*?<!--/desk:{name}-->', f'<!--desk:{name}--><!--/desk:{name}-->', page)
    page = re.sub(r'<script id="desk-recent">[\s\S]*?</script>', '', page)

    page = swap(page, '<html lang="en" data-shell="desk">', '<html lang="ar" dir="rtl" data-shell="desk">', where)
    page = re.sub(r'<title>[^<]*</title>', lambda _: f'<title>{tool["title"]}</title>', page, count=1)
    for attr in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        page = re.sub(rf'<meta {attr} content="[^"]*">', lambda _: f'<meta {attr} content="{tool["description"]}">', page)
    for attr in ('property="og:title"', 'name="twitter:title"'):
        page = re.sub(rf'<meta {attr} content="[^"]*">', lambda _: f'<meta {attr} content="{tool["title"]}">', page)
    page = re.sub(r'<meta name="keywords" content="[^"]*">', lambda _: f'<meta name="keywords" content="{tool["keywords"]}">', page)
    page = page.replace(f'{SITE}/tools/{slug}/', f'{SITE}/ar/tools/{slug}/')
    page = swap(page, '<meta property="og:type" content="website">', '<meta property="og:type" content="website">\n    <meta property="og:locale" content="ar_AR">', where)
    canonical_ar = f'<link rel="canonical" href="{SITE}/ar/tools/{slug}/">'
    page = re.sub(r'\s*<link rel="alternate" hreflang="[^"]+" href="[^"]*">', '', page)
    page = swap(page, canonical_ar, f'{canonical_ar}\n    {alternates(slug)}\n    {FONT}', where)
    crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': f'{SITE}/ar/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'الأدوات', 'item': f'{SITE}/tools/'},
        {'@type': 'ListItem', 'position': 3, 'name': tool['name'], 'item': f'{SITE}/ar/tools/{slug}/'}]}
    page = re.sub(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "BreadcrumbList"[\s\S]*?</script>',
                  lambda _: f'<script type="application/ld+json">{json.dumps(crumbs, ensure_ascii=False)}</script>', page, count=1)

    # styles and scripts: right to left, shared tool code at the current version
    page = re.sub(r'<link rel="stylesheet" href="/tools/shared/tool-kit\.css\?v=[^"]*">',
                  lambda m: f'{m.group(0)}<link rel="stylesheet" href="/tools/shared/tool-kit-rtl.css?v={VERSION}">', page, count=1)
    page = re.sub(r'(/tools/shared/tool-kit\.js|/tools/' + re.escape(slug) + r'/app\.js)\?v=[^"]*', rf'\1?v={VERSION}', page)

    page = re.sub(r'<ol class="tk-crumbs" aria-label="Breadcrumb">[\s\S]*?</ol>', lambda _: (
        f'<ol class="tk-crumbs" aria-label="مسار التنقل"><li><a href="/ar/">الرئيسية</a></li>'
        f'<li><a href="/tools/" hreflang="en">الأدوات</a></li><li aria-current="page">{tool["name"]}</li></ol>'), page, count=1)
    for old, new in COMMON + tool['table']:
        page = swap(page, old, new, where)
    page = re.sub(r'<section class="tk-section">\s*<div class="tk-wrap">\s*<h2 class="tk-h2">More free tools</h2>[\s\S]*?</section>\s*</main>',
                  lambda _: more_section(tool['more']), page, count=1)
    if 'More free tools' in page:
        sys.exit(f'{where}: the "More free tools" section was not replaced')

    out = ROOT / 'ar' / 'tools' / slug / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding='utf-8')
    print(f'ar/tools/{slug}/index.html')


for slug, tool in TOOLS.items():
    build(slug, tool)
