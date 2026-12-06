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
VERSION = '20261210-1'

FONT = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">')

# phrases both tool pages share
COMMON = [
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

# every Arabic tool, as listed under "أدوات أخرى" on the others: colour, icon, short note
CARDS = {
    'whatsapp-link-generator': ('#a8e6c2', 'whatsapp', 'روابط وأزرار ورموز QR لواتساب'),
    'qr-code-generator': ('#dfff63', 'qr', 'رموز QR بتصميمك تُمسح بسهولة'),
    'keyword-hashtag-builder': ('#f5b9e2', 'text', 'قوائم ووسوم بالعربية والإنجليزية'),
    'image-to-pdf': ('#f5b9e2', 'file', 'الصور والمستندات الممسوحة في ملف واحد'),
}

# hero ticks used by the file and list tools
PRIVATE = [
    ('</svg>Files never leave your device</li>', '</svg>ملفاتك لا تغادر جهازك</li>'),
    ('</svg>Free, no limits</li>', '</svg>مجانية وبلا حدود</li>'),
]

TOOLS = {
    'whatsapp-link-generator': {
        'name': 'مولّد روابط واتساب',
        'title': 'مولّد روابط واتساب | روابط wa.me وأزرار ورموز QR مجانًا',
        'description': 'أنشئ رابط واتساب للمحادثة المباشرة مع رسالة جاهزة، وزرًّا جاهزًا للصق في موقعك، ورمز QR للطباعة. مجاني ومن دون تسجيل.',
        'keywords': 'مولد رابط واتساب, رابط واتساب مباشر, رابط wa.me, زر واتساب للموقع, باركود واتساب, رمز QR واتساب',
        'table': [
            ('Free marketing tool · no sign-up', 'أداة تسويق مجانية · من دون تسجيل'),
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
            ('<section class="tk-panel" aria-label="Settings">', '<section class="tk-panel" aria-label="رابطك">'),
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
        'table': [
            ('Free marketing tool · no sign-up', 'أداة تسويق مجانية · من دون تسجيل'),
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
            ('<section class="tk-panel" aria-label="Settings">', '<section class="tk-panel" aria-label="المعاينة والتنزيل">'),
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
    'keyword-hashtag-builder': {
        'name': 'منشئ الكلمات المفتاحية والوسوم',
        'title': 'منشئ الكلمات المفتاحية والهاشتاغات | قوائم بالعربية والإنجليزية',
        'description': 'نظّف قوائم الكلمات المفتاحية بالعربية والإنجليزية: احذف المكرر، وأضف المدن، وحوّلها إلى هاشتاغات أو أنواع مطابقة لإعلانات جوجل. مجاني ومن دون تسجيل.',
        'keywords': 'مولد هاشتاغات, هاشتاقات عربية, منشئ الكلمات المفتاحية, كلمات مفتاحية للسيو, مطابقة العبارة, هاشتاغ انستقرام',
        'table': PRIVATE + [
            ('Free marketing tool · no sign-up', 'أداة تسويق مجانية · من دون تسجيل'),
            ('<h1>Clean keyword lists, <span class="tk-scribble">instant hashtags</span></h1>', '<h1>قوائم كلمات مرتّبة <span class="tk-scribble">ووسوم فورية</span></h1>'),
            ('Paste messy keywords in Arabic or English. Remove duplicates, add locations, and turn them into hashtags or Google Ads match types.', 'الصق كلماتك المفتاحية بالعربية أو الإنجليزية مهما كانت مبعثرة. احذف المكرر، وأضف المدن، وحوّلها إلى وسوم (هاشتاغات) أو أنواع مطابقة لإعلانات جوجل.'),
            ('<section class="tk-app" aria-label="Keyword & Hashtag Builder">', '<section class="tk-app" aria-label="منشئ الكلمات المفتاحية والوسوم">'),
            ('<b>Keyword & Hashtag Builder</b><small>Arabic + English lists</small>', '<b>منشئ الكلمات المفتاحية والوسوم</b><small>قوائم بالعربية والإنجليزية</small>'),
            ('<b>Paste</b>', '<b>اللصق</b>'), ('<b>Format</b>', '<b>التنسيق</b>'), ('<b>Copy</b>', '<b>النسخ</b>'),
            ('Your keywords</h2>', 'كلماتك المفتاحية</h2>'),
            ('</svg>Sample list</button>', '</svg>قائمة تجريبية</button>'),
            ('</svg>Clear</button>', '</svg>مسح</button>'),
            ('<label class="tk-sr" for="khInput">Keywords</label>', '<label class="tk-sr" for="khInput">الكلمات المفتاحية</label>'),
            ('placeholder="One per line, or separated by commas — Arabic and English both work…"', 'placeholder="كلمة في كل سطر، أو افصل بينها بفواصل، بالعربية أو الإنجليزية…"'),
            ('for="khAdd">Add locations or modifiers <span class="tk-val">optional</span></label>', 'for="khAdd">أضف مدنًا أو كلمات مُلحقة <span class="tk-val">اختياري</span></label>'),
            ('placeholder="oman, muscat, مسقط"', 'placeholder="مسقط، عمان، oman"'),
            ('Creates extra combinations like “seo agency oman”.', 'تُنشئ تركيبات إضافية مثل «تسويق رقمي مسقط».'),
            ('Related groups</h2>', 'مجموعات مترابطة</h2>'),
            ('<section class="tk-panel" aria-label="Settings">', '<section class="tk-panel" aria-label="النتيجة">'),
            ('<h2 class="tk-panel-title">Result</h2>', '<h2 class="tk-panel-title">النتيجة</h2>'),
            ('<span class="tk-label">Format</span><div class="tk-seg" id="khFormat" role="group">', '<span class="tk-label">الصيغة</span><div class="tk-seg" id="khFormat" role="group" aria-label="الصيغة">'),
            ('aria-pressed="true">#Tags</button>', 'aria-pressed="true">#وسوم</button>'),
            ('data-value="lines">Lines</button>', 'data-value="lines">أسطر</button>'),
            ('data-value="comma">Commas</button>', 'data-value="comma">فواصل</button>'),
            ('data-value="phrase">"Phrase"</button>', 'data-value="phrase">"عبارة"</button>'),
            ('data-value="exact">[Exact]</button>', 'data-value="exact">[تامة]</button>'),
            ('<span class="tk-label">Hashtag style</span><div class="tk-seg" id="khHashStyle" role="group">', '<span class="tk-label">نمط الوسوم الإنجليزية</span><div class="tk-seg" id="khHashStyle" role="group" aria-label="نمط الوسوم الإنجليزية">'),
            ('aria-pressed="true">#lowercase</button>', 'aria-pressed="true" lang="en" dir="ltr">#lowercase</button>'),
            ('data-value="camel">#camelCase</button>', 'data-value="camel" lang="en" dir="ltr">#camelCase</button>'),
            ('data-value="title">#TitleCase</button>', 'data-value="title" lang="en" dir="ltr">#TitleCase</button>'),
            ('Remove duplicates<input', 'حذف المكرر<input'),
            ('Lowercase English<input', 'أحرف إنجليزية صغيرة<input'),
            ('Sort A–Z<input', 'ترتيب أبجدي<input'),
            ('aria-label="Formatted result"', 'aria-label="النتيجة المنسّقة"'),
            ('</svg>Copy result</button>', '</svg>نسخ النتيجة</button>'),
            ('Bilingual keyword lists without the spreadsheet gymnastics.', 'قوائم كلمات بلغتين من دون عناء جداول البيانات.'),
            ('<b>Paste your keywords</b><p>From Keyword Planner, a spreadsheet or your notes — any separators, Arabic or English.</p>', '<b>الصق كلماتك</b><p>من مخطط الكلمات الرئيسية أو جدول بيانات أو ملاحظاتك، بأي فواصل، بالعربية أو الإنجليزية.</p>'),
            ('<b>Clean and format</b><p>Remove duplicates, add locations, and pick hashtags, lines, commas or Google Ads match types.</p>', '<b>نظّفها ونسّقها</b><p>احذف المكرر، وأضف المدن، واختر وسومًا أو أسطرًا أو فواصل أو أنواع المطابقة في إعلانات جوجل.</p>'),
            ('<b>Copy and use</b><p>Paste into Instagram, TikTok, Google Ads or your SEO plan.</p>', '<b>انسخها واستخدمها</b><p>الصقها في إنستغرام أو تيك توك أو إعلانات جوجل أو خطة السيو.</p>'),
            ('<h2>Private by design</h2><p>Your keyword lists are processed in your browser and never sent anywhere.</p>', '<h2>خصوصيتك أولًا</h2><p>تُعالَج قوائمك داخل متصفحك ولا تُرسل إلى أي مكان.</p>'),
            ('<summary>How are Arabic hashtags handled?<span>', '<summary>كيف تُكتب الوسوم العربية؟<span>'),
            ('<p>Arabic words are joined with underscores (e.g. #تسويق_رقمي), which is how Arabic hashtags are usually written so they stay readable.</p>', '<p>تُربط الكلمات العربية بشرطة سفلية مثل #تسويق_رقمي، وهي الطريقة المعتادة لكتابة الوسوم العربية لتبقى سهلة القراءة.</p>'),
            ('<summary>What are phrase and exact match?<span>', '<summary>ما مطابقة العبارة والمطابقة التامة؟<span>'),
            ('<p>Google Ads match types: "phrase" shows ads for searches containing your phrase, and [exact] targets searches with the same meaning as your keyword.</p>', '<p>هي أنواع مطابقة في إعلانات جوجل: "العبارة" تعرض إعلانك لعمليات البحث التي تتضمن عبارتك، و[التامة] تستهدف عمليات البحث التي تحمل معنى كلمتك نفسه.</p>'),
            ('<summary>How many hashtags should I use?<span>', '<summary>كم وسمًا أستخدم؟<span>'),
            ('<p>Instagram allows 30, but 3–5 relevant hashtags usually work as well. Mix broad, niche and local tags.</p>', '<p>يسمح إنستغرام بثلاثين وسمًا، لكن 3 إلى 5 وسوم مناسبة تؤدي الغرض غالبًا. امزج بين وسوم عامة ومتخصصة ومحلية.</p>'),
            ('<summary>Can I paste from Excel?<span>', '<summary>هل يمكنني اللصق من Excel؟<span>'),
            ('<p>Yes. Copy a column from Excel or Google Sheets and paste it straight in — each cell becomes a keyword.</p>', '<p>نعم. انسخ عمودًا من Excel أو Google Sheets والصقه مباشرة، وتصبح كل خلية كلمة مفتاحية.</p>'),
        ],
    },
    'image-to-pdf': {
        'name': 'تحويل الصور إلى PDF',
        'title': 'تحويل الصور إلى PDF مجانًا | دمج الصور في ملف واحد',
        'description': 'حوّل الصور والمستندات الممسوحة ولقطات الشاشة إلى ملف PDF واحد. رتّب الصفحات ودوّرها واختر الحجم داخل متصفحك ومن دون رفع ملفات. مجاني وبلا علامة مائية.',
        'keywords': 'تحويل الصور الى pdf, تحويل صورة الى pdf, دمج الصور في pdf, jpg الى pdf, تحويل الصور الى ملف pdf مجانا',
        'table': PRIVATE + [
            ('Free PDF tool · no sign-up', 'أداة PDF مجانية · من دون تسجيل'),
            ('<h1>Images into <span class="tk-scribble">one PDF</span></h1>', '<h1>صورك في <span class="tk-scribble">ملف PDF واحد</span></h1>'),
            ('Turn photos, scans and screenshots into a tidy PDF. Reorder, rotate and choose your page size in a few taps.', 'حوّل الصور والمستندات الممسوحة ولقطات الشاشة إلى ملف PDF مرتّب. رتّبها ودوّرها واختر حجم الصفحة بلمسات قليلة.'),
            ('<section class="tk-app" aria-label="Image to PDF">', '<section class="tk-app" aria-label="تحويل الصور إلى PDF">'),
            ('<b>Image to PDF</b><small>Photos and scans to PDF</small>', '<b>تحويل الصور إلى PDF</b><small>الصور والمستندات الممسوحة إلى PDF</small>'),
            ('<span>1</span><b>Add images</b>', '<span>1</span><b>إضافة الصور</b>'),
            ('<span>2</span><b>Arrange</b>', '<span>2</span><b>الترتيب</b>'),
            ('<span>3</span><b>Download</b>', '<span>3</span><b>التنزيل</b>'),
            ('<h3 id="ipResultTitle">Your PDF is ready</h3>', '<h3 id="ipResultTitle">ملف PDF جاهز</h3>'),
            ('</svg>Download</button>', '</svg>تنزيل</button>'),
            ('</svg>Start over</button>', '</svg>البدء من جديد</button>'),
            ('<h2 class="tk-drop-title">Drop your images here</h2>', '<h2 class="tk-drop-title">أفلت صورك هنا</h2>'),
            ('Photos, scans or screenshots — each image becomes a page, in the order you choose.', 'صور أو مستندات ممسوحة أو لقطات شاشة، وتصبح كل صورة صفحة بالترتيب الذي تختاره.'),
            ('</svg>Choose images</button>', '</svg>اختر الصور</button>'),
            ('</svg>Try a sample</button>', '</svg>جرّب مثالًا</button>'),
            ('<div class="tk-drop-types">', '<div class="tk-drop-types" dir="ltr">'),
            ('<p class="tk-drop-hint">Or drop files anywhere on the page · paste with <kbd>Ctrl</kbd>+<kbd>V</kbd></p>', '<p class="tk-drop-hint">أو أفلت الملفات في أي مكان من الصفحة · الصق بـ <span dir="ltr"><kbd>Ctrl</kbd>+<kbd>V</kbd></span></p>'),
            ('<h2>Pages <span class="tk-count" id="ipCount">0</span></h2>', '<h2>الصفحات <span class="tk-count" id="ipCount">0</span></h2>'),
            ('</svg>A–Z</button>', '</svg>ترتيب أبجدي</button>'),
            ('</svg>Clear</button>', '</svg>مسح</button>'),
            ('</svg>Add more images <small>drop, browse or paste</small></button>', '</svg>أضف صورًا أخرى <small>أفلت أو تصفّح أو الصق</small></button>'),
            ('<section class="tk-panel" aria-label="Settings">', '<section class="tk-panel" aria-label="إعداد الصفحة">'),
            ('<h2 class="tk-panel-title">Page setup</h2>', '<h2 class="tk-panel-title">إعداد الصفحة</h2>'),
            ('<span class="tk-label">Page size</span><div class="tk-seg" id="ipSize" role="group">', '<span class="tk-label">حجم الصفحة</span><div class="tk-seg" id="ipSize" role="group" aria-label="حجم الصفحة">'),
            ('data-value="letter">Letter</button>', 'data-value="letter" lang="en">Letter</button>'),
            ('data-value="fit">Fit image</button>', 'data-value="fit">بحجم الصورة</button>'),
            ('<span class="tk-label">Orientation</span><div class="tk-seg" id="ipOrient" role="group">', '<span class="tk-label">الاتجاه</span><div class="tk-seg" id="ipOrient" role="group" aria-label="الاتجاه">'),
            ('aria-pressed="true">Auto</button>', 'aria-pressed="true">تلقائي</button>'),
            ('data-value="portrait">Portrait</button>', 'data-value="portrait">طولي</button>'),
            ('data-value="landscape">Landscape</button>', 'data-value="landscape">عرضي</button>'),
            ('<span class="tk-label">Margin</span><div class="tk-seg" id="ipMargin" role="group">', '<span class="tk-label">الهامش</span><div class="tk-seg" id="ipMargin" role="group" aria-label="الهامش">'),
            ('data-value="none">None</button>', 'data-value="none">بلا هامش</button>'),
            ('data-value="small" aria-pressed="true">Small</button>', 'data-value="small" aria-pressed="true">صغير</button>'),
            ('data-value="large">Large</button>', 'data-value="large">كبير</button>'),
            ('<span class="tk-label">Image quality</span><div class="tk-seg" id="ipQuality" role="group">', '<span class="tk-label">جودة الصور</span><div class="tk-seg" id="ipQuality" role="group" aria-label="جودة الصور">'),
            ('data-value="high" aria-pressed="true">High</button>', 'data-value="high" aria-pressed="true">عالية</button>'),
            ('data-value="compact">Smaller file</button>', 'data-value="compact">ملف أصغر</button>'),
            ('<p class="tk-help">“Smaller file” resizes big photos — ideal for email.</p>', '<p class="tk-help">«ملف أصغر» يصغّر الصور الكبيرة، وهو مثالي للبريد الإلكتروني.</p>'),
            ('for="ipName">File name</label>', 'for="ipName">اسم الملف</label>'),
            ('id="ipName" placeholder="images"', 'id="ipName" placeholder="صور" dir="auto"'),
            ('</svg>Create PDF</button>', '</svg>إنشاء ملف PDF</button>'),
            ('<p class="tk-hint" id="ipHint">Add images to begin.</p>', '<p class="tk-hint" id="ipHint">أضف صورًا للبدء.</p>'),
            ('<span data-progress-label>Working…</span>', '<span data-progress-label>جارٍ العمل…</span>'),
            ('Three quick steps. No account, no waiting in a queue, no watermark.', 'ثلاث خطوات سريعة. بلا حساب ولا انتظار ولا علامة مائية.'),
            ('<b>Add images</b><p>Drop, browse or paste screenshots. Phone photos are turned the right way up automatically.</p>', '<b>أضف الصور</b><p>أفلتها أو تصفّحها أو الصق لقطات الشاشة، وتُعدَّل صور الهاتف إلى الاتجاه الصحيح تلقائيًا.</p>'),
            ('<b>Arrange the pages</b><p>Drag to reorder, rotate any image, and choose A4, Letter or pages that fit each image.</p>', '<b>رتّب الصفحات</b><p>اسحب لتغيير الترتيب، ودوّر أي صورة، واختر A4 أو Letter أو صفحات بحجم كل صورة.</p>'),
            ('<b>Create the PDF</b><p>Each image is centred on its own page and the PDF downloads instantly.</p>', '<b>أنشئ ملف PDF</b><p>توضع كل صورة في منتصف صفحتها، ويُنزَّل الملف فورًا.</p>'),
            ('<h2>Private by design</h2><p>Everything happens inside your browser tab. Your files aren’t uploaded, stored or seen by anyone — not even us.</p>', '<h2>خصوصيتك أولًا</h2><p>كل شيء يحدث داخل تبويب المتصفح. ملفاتك لا تُرفع ولا تُخزَّن ولا يراها أحد، ولا حتى نحن.</p>'),
            ('<summary>Are my files uploaded anywhere?<span>', '<summary>هل تُرفع ملفاتي إلى أي مكان؟<span>'),
            ('<p>No. Everything runs inside your browser tab with JavaScript. Your files never leave your device, and nothing is stored after you close the page.</p>', '<p>لا. كل شيء يعمل داخل تبويب المتصفح. ملفاتك لا تغادر جهازك، ولا يُحفظ شيء بعد إغلاق الصفحة.</p>'),
            ('<summary>What does “Auto” orientation do?<span>', '<summary>ماذا يفعل الاتجاه «تلقائي»؟<span>'),
            ('<p>Each page follows its image: landscape photos get landscape pages, portrait photos get portrait pages.</p>', '<p>تتبع كل صفحة صورتها: الصور العرضية تأخذ صفحات عرضية، والصور الطولية تأخذ صفحات طولية.</p>'),
            ('<summary>How do I make the PDF smaller?<span>', '<summary>كيف أصغّر حجم ملف PDF؟<span>'),
            ('<p>Choose <strong>Smaller file</strong> under Image quality. Large photos are resized to a sensible resolution and compressed.</p>', '<p>اختر <strong>ملف أصغر</strong> تحت «جودة الصور»، فتُصغَّر الصور الكبيرة إلى دقة مناسبة وتُضغط.</p>'),
            ('<summary>Are transparent PNGs supported?<span>', '<summary>هل تُدعم صور PNG الشفافة؟<span>'),
            ('<p>Yes. In High quality transparency is kept; Smaller file places images on a white background.</p>', '<p>نعم. في الجودة العالية تبقى الشفافية، أما «ملف أصغر» فيضع الصور على خلفية بيضاء.</p>'),
        ],
    },
}


def swap(page, old, new, where):
    if old not in page:
        sys.exit(f'{where}: English text not found, update the table: {old[:90]}')
    return page.replace(old, new)


def more_section(slug):
    """The closing "more tools" list: the other Arabic tools, then the English hub."""
    items = [(f'/ar/tools/{other}/', *CARDS[other][:2], TOOLS[other]['name'], CARDS[other][2]) for other in TOOLS if other != slug] + [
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
                  lambda _: more_section(slug), page, count=1)
    if 'More free tools' in page:
        sys.exit(f'{where}: the "More free tools" section was not replaced')

    out = ROOT / 'ar' / 'tools' / slug / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding='utf-8')
    print(f'ar/tools/{slug}/index.html')


for slug, tool in TOOLS.items():
    build(slug, tool)
