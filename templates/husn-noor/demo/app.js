// Husn Al Noor: the page around the film. Language, captions, the viewer panel, tickets, events and the rest.
(() => {
  const HN = window.HN, html = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* private mode */ } } };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const AD = '٠١٢٣٤٥٦٧٨٩', ad = (s) => (HN.lang === 'ar' ? String(s).replace(/\d/g, (d) => AD[d]) : String(s));
  const L = (en, ar) => (HN.lang === 'ar' ? ar : en);
  const omr = (x) => (HN.lang === 'ar' ? new Intl.NumberFormat('ar-OM', { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(x) + ' ر.ع.' : 'OMR ' + x.toFixed(3));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Arabic for the static page ---------- */
  const AR = {
    skip: 'انتقل إلى التذاكر', brandAria: 'حصن النور، العودة إلى الأعلى',
    nWalk: 'الجولة', nColl: 'المقتنيات', nEvents: 'الفعاليات', nStory: 'الحكاية', nVisit: 'الزيارة', nCafe: 'المقهى', cTickets: 'احجز تذكرتك',
    hEye: 'متحف تراثي · وادي النور، عُمان', hTitle: 'ادخل الحصن حين يصير الضوء ذهبًا.',
    hLead: 'ثلاثة قرون من الطين والساج المنقوش وضوء الفوانيس. مرِّر لتعبر الواحة وتفتح البوابة الكبرى وتصعد إلى البرج، حيث تنتظرك المقتنيات لتحملها بيديك.',
    hStart: 'ابدأ الجولة', hBook: 'تذاكر بمواعيد محددة من ٠٫٥٠٠ ر.ع.', cNight: 'جولات المساء', hint: 'مرِّر لتدخل',
    vwHint: 'اسحب لتديرها، والمس رقمًا لتقترب أكثر.', vwCtl: 'التدوير والتكبير', factsAria: 'لمحة سريعة',
    f1b: 'ثلاثة قرون', f1: 'من الطوب الطيني والصاروج', f2b: '١٤٠ قطعة', f2: 'في مجموعة البرج', f3b: '٩٠ دقيقة', f3: 'لزيارة على مهل', f4b: 'ليلتان كل أسبوع', f4: 'جولات الفوانيس على السطح',
    fNote: 'الأرقام توضيحية لهذا العرض.',
    tkEye: 'دخول بمواعيد', tkH: 'اختر ساعتك عند البوابة.',
    tkP: 'نُدخل الزوار كل ٤٥ دقيقة كي لا تزدحم غرفة البرج أبدًا. اختر اليوم والوقت، وأخبرنا من سيأتي معك، وأضف مرشدًا إن شئت.',
    tkT1: 'الدخول مجاني للأطفال دون السادسة', tkT2: 'يمكنك تغيير موعدك حتى ساعتين قبله', tkT3: 'أوشحة للإعارة عند البوابة',
    bk1: 'اليوم', bk2: 'وقت الدخول', bk3: 'التذاكر', bk4: 'اجعلها جولة', bkLang: 'اللغة', lEn: 'الإنجليزية', lAr: 'العربية', bk5: 'بياناتك',
    fName: 'الاسم على التذكرة', fEmail: 'البريد الإلكتروني لإرسال التذكرة',
    fPay: 'يتم الدفع في الخطوة التالية عبر صفحة آمنة. لا نطلب بيانات بطاقتك هنا.', sumK: 'المجموع', bkGo: 'احصل على تذاكري',
    tktK: 'حصن النور · دخول بموعد', tktShow: 'أظهرها عند البوابة',
    tktNote: '<b>عرض توضيحي: لا يُرسَل أي شيء.</b> في الموقع الحقيقي ستدفع عبر صفحة آمنة، ثم تصلك هذه التذكرة بالبريد الإلكتروني مع دعوة للتقويم وإرشادات الوصول.',
    tktAgain: 'احجز زيارة أخرى',
    coEye: 'المقتنيات', coH: 'خمس قطع تحملها بيديك.', coP: 'في غرفة البرج تُفتح كل خزانة. ارفع القطعة وأدِرها على مهل، ودع من صنعوها واستعملوها يحكون لك كيف.',
    evEye: 'المعارض والفعاليات', evH: 'بعد الغروب، وبأيديكم، ولكل الأعمار.', evFilter: 'تصفية الفعاليات',
    scH: 'الزيارات المدرسية', scP: 'زيارات صباحية من الأحد إلى الأربعاء، مع جلسة عملية في غرفة الورش وورقة استكشاف بالعربية أو الإنجليزية. احجزوا قبل أسبوعين.',
    scName: 'المدرسة', scDate: 'التاريخ المفضّل', scGrade: 'الصف', g1: 'الصفوف ١–٤', g2: 'الصفوف ٥–٨', g3: 'الصفوف ٩–١٢', scKids: 'عدد الطلاب', scMail: 'البريد الإلكتروني للمعلّم', scGo: 'اطلب الزيارة',
    stEye: 'حكاية الحصن', stH: 'بُني من أجل الماء، وحفظته الأيدي.',
    stP: 'نشأ حصن النور حول الفلج الذي ما زال يجري أمام بوابته. أضاف كل جيل سورًا أو برجًا أو بابًا، وكان كلٌّ منهم يرمّم الجص بعد الأمطار.',
    t1y: 'نحو ١٦٩٠', t1h: 'مرقب على الفلج', t1: 'يُرفع برج مربّع حيث يخرج الفلج من الجبال، ليحرس حصص الماء لكل بستان.',
    t2y: 'نحو ١٧٤٥', t2h: 'البرج الكبير المستدير', t2: 'يرتفع البرج بقطر ثمانية أمتار وجدران يقارب سمكها مترين، وتلتفّ أسوار الساحة حول البئر.',
    t3y: 'نحو ١٨٢٥', t3h: 'البوابة المنقوشة', t3: 'يصل مصراعان من الساج على ظهور الجمال من الساحل، ويقضي نجّار شتاءً كاملًا في نقش الورود وتثبيت المسامير النحاسية.',
    t4y: '١٨٩٠–١٩٦٠', t4h: 'مدرسة ومجلس وسوق', t4: 'تضمّ غرف الرواق مدرسةً لتحفيظ القرآن، ومجلسَ قاضي البلدة، وفي أيام الخميس مزادَ التمر.',
    t5y: '١٩٩٦–٢٠٠٢', t5h: 'ترميم على الطريقة القديمة', t5: 'يعيد بنّاؤون من وادي النور بناء الجدران بالطوب الطيني والصاروج، وتعود جذوع النخيل عوارضَ في السقوف.',
    t6y: '٢٠٠٤ حتى اليوم', t6h: 'متحف للأشياء اليومية', t6: 'تُفتتح غرفة البرج بمقتنيات أعارتها أسر من البلدة، وتبدأ جولات المساء، ويصبح السطح أجمل مجلس في الوادي.',
    stNote: 'تاريخ متخيَّل كُتب لهذا العرض.',
    viEye: 'خطّط لزيارتك', viH: 'كل ما تحتاج معرفته قبل أن تأتي.',
    hoH: 'أوقات العمل', hoD1: 'السبت – الخميس', hoD2: 'الجمعة', hoD3: 'جولات المساء، الخميس والجمعة', hoN: 'آخر دخول قبل الإغلاق بخمس وأربعين دقيقة. نغلق في أول أيام العيدين.',
    gtH: 'الوصول إلينا', mapT: 'خريطة تقريبية: يقع الحصن بجانب الواحة في نهاية طريق الوادي', mapF: 'الحصن', mapO: 'الواحة', mapP: 'المواقف', mapM: '← مسقط، نحو ساعة و٤٠ دقيقة',
    gtP: 'حارة الفلج، وادي النور، عُمان. مواقف مجانية على بُعد ١٥٠ مترًا من البوابة، مع ممر مظلَّل ومكان لإنزال الركّاب عند الباب.', gtN: 'عنوان متخيَّل لهذا العرض.',
    acH: 'زيارة متاحة للجميع',
    ac1: 'البوابة والساحة والمقهى وغرف الرواق كلها بلا درجات، مع منحدر عند العتبة.',
    ac2: 'يُصعد إلى البرج بدرج من ٢٣ درجة. وإن لم تستطع الصعود، يأتيك المرشد بغرفة البرج على جهاز لوحي في الرواق.',
    ac3: 'كراسٍ متحركة ومقاعد قابلة للطي للإعارة، وساعة هادئة كل سبت من ٨:٣٠ صباحًا.',
    ac4: 'جولات بالوصف الصوتي، وبطاقات تعريف بخط كبير بالعربية والإنجليزية.',
    drH: 'ماذا ترتدي', dr1: 'نرجو تغطية الكتفين والركبتين. الأوشحة والأردية متاحة للإعارة مجانًا عند البوابة.',
    dr2: 'البس حذاءً مريحًا بلا كعب، فالسطح والدرجات القديمة غير مستوية.', dr3: 'أحضر معك ما يدفئك في جولات المساء، فالجو يبرد سريعًا بعد الغروب في الشتاء.',
    faqH: 'أسئلة', q1: 'هل يمكنني التصوير؟', a1: 'نعم، من دون فلاش. ويُسمح بالحامل الثلاثي على السطح خارج أوقات جولات المساء.',
    q2: 'كم من الوقت أحتاج؟', a2: 'يبقى معظم الزوار نحو ٩٠ دقيقة، وأكثر قليلًا مع فنجان قهوة في الساحة.',
    q3: 'هل يوجد مكان للصلاة؟', a3: 'نعم، مصلّى صغير بجانب الرواق مع مكان للوضوء.',
    q4: 'هل يمكنني إحضار عربة الأطفال؟', a4: 'في الطابق الأرضي نعم. نرجو تركها عند الدرج قبل الصعود إلى البرج، وسنعتني بها.',
    caEye: 'مقهى الفلج', caH: 'قهوة في ظلّ الرواق.', caP: 'قهوة عُمانية بالهيل، وتمر من البساتين خارج البوابة، وشيء حلو من مطبخ البلدة. يفتح مع الحصن ولا يحتاج إلى تذكرة.',
    mH1: 'القهوة والمشروبات', m1: 'قهوة عُمانية وتمر لشخصين', m2: 'شاي كرك', m3: 'ليمون ونعناع مثلّج', m4: 'لبن بارد بالهيل',
    mH2: 'ما يُؤكل', m5: 'خبز رقاق بدبس التمر والجبن', m6: 'طبق تذوّق الحلوى العُمانية', m7: 'كعكة التمر والجوز', m8: 'مجبوس اليوم، من ١٢:٣٠ ظهرًا',
    mN: 'يفتح المقهى من ٨:٣٠ صباحًا إلى ٥:٣٠ مساءً (الجمعة من ٢:٠٠ ظهرًا). الأسعار بالريال العُماني.',
    enH: 'تعال من أجل الضوء، وابقَ من أجل النجوم.', enP: 'تعال بعد الظهر، واصعد البرج في الساعة الذهبية، وانتظر على السطح حتى تُضاء الفوانيس.',
    ftAddr: 'حارة الفلج، وادي النور، عُمان', ftLegal: 'حصن النور متحف تراثي متخيَّل، صُمّم لعرض أسلوب موقع إلكتروني. © ٢٠٢٦', ftMore: 'المزيد من القوالب',
  };
  // labels set straight on attributes
  const ARIA = [
    ['#lang', 'Switch to Arabic', 'التبديل إلى الإنجليزية'],
    ['#film', 'The walk: from the desert, through the gate and up into the great tower', 'الجولة: من الصحراء عبر البوابة وصعودًا إلى البرج الكبير'],
    ['#nav', 'Main', 'القائمة الرئيسية'], ['#rail', 'Chapters of the walk', 'فصول الجولة'], ['#cases', 'Display cases', 'خزائن العرض'],
    ['#step-prev', 'Previous chapter', 'الفصل السابق'], ['#step-next', 'Next chapter', 'الفصل التالي'],
    ['#vw-x', 'Put it back', 'أعِدها إلى مكانها'], ['#vw-l', 'Turn left', 'أدِر يسارًا'], ['#vw-r', 'Turn right', 'أدِر يمينًا'],
    ['#vw-zi', 'Zoom in', 'تكبير'], ['#vw-zo', 'Zoom out', 'تصغير'], ['#vw-p', 'Previous piece', 'القطعة السابقة'], ['#vw-n', 'Next piece', 'القطعة التالية'],
    ['#vw-hl', 'Details', 'التفاصيل'], ['.ft-n', 'Footer', 'روابط التذييل'],
  ];
  const EN = new Map();
  function applyLang(lang) {
    HN.lang = lang; html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i]').forEach((el) => {
      if (!EN.has(el)) EN.set(el, el.innerHTML);
      const k = el.dataset.i; el.innerHTML = lang === 'ar' && AR[k] ? AR[k] : EN.get(el);
    });
    $$('[data-i-aria]').forEach((el) => {
      if (!el.dataset.ariaEn) el.dataset.ariaEn = el.getAttribute('aria-label') || '';
      const k = el.dataset.iAria; el.setAttribute('aria-label', lang === 'ar' && AR[k] ? AR[k] : el.dataset.ariaEn);
    });
    ARIA.forEach(([s, en, ar]) => $$(s).forEach((el) => el.setAttribute('aria-label', lang === 'ar' ? ar : en)));
    $('#lang').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    $('#lang').lang = lang === 'ar' ? 'en' : 'ar';
    $('#lang-t').textContent = lang === 'ar' ? 'English' : 'العربية'; $('#lang-t').lang = lang === 'ar' ? 'en' : 'ar';
    document.title = lang === 'ar' ? 'حصن النور — موقع متحف حصن تراثي بجولة ثلاثية الأبعاد (قالب تجريبي)' : 'Husn Al Noor — heritage fort museum website with a 3D walk-through (template demo)';
    burgerLabel();
    HN.emit('lang', lang);
  }
  $('#lang').addEventListener('click', () => { const l = HN.lang === 'ar' ? 'en' : 'ar'; store.set('hn-lang', l); applyLang(l); });

  /* ---------- header ---------- */
  const burger = $('#burger'), nav = $('#nav');
  function burgerLabel() { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-label', o ? L('Close the menu', 'إغلاق القائمة') : L('Open the menu', 'فتح القائمة')); }
  function menu(open) { burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); burgerLabel(); }
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); } });
  matchMedia('(min-width: 1081px)').addEventListener('change', () => menu(false));

  /* ---------- open now (Muscat time) ---------- */
  function openNow() {
    const el = $('#open-now'), box = el.parentElement;
    let wd = 6, mins = 600;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      const g = (t) => (parts.find((p) => p.type === t) || {}).value;
      wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')); mins = +g('hour') * 60 + +g('minute');
    } catch (_) { /* keep defaults */ }
    const o = wd === 5 ? 840 : 510, c = 1080, open = mins >= o && mins < c;
    box.classList.toggle('closed', !open);
    el.textContent = open ? L(`Open now · until ${ad('18:00')}`, `مفتوح الآن · حتى ${ad('6:00')} مساءً`)
      : mins < o ? L(`Opens today at ${o === 840 ? '14:00' : '08:30'}`, `يفتح اليوم ${o === 840 ? 'الساعة ٢:٠٠ ظهرًا' : 'الساعة ٨:٣٠ صباحًا'}`)
        : L(`Closed now · opens tomorrow at ${wd === 4 ? '14:00' : '08:30'}`, `مغلق الآن · يفتح غدًا ${wd === 4 ? 'الساعة ٢:٠٠ ظهرًا' : 'الساعة ٨:٣٠ صباحًا'}`);
  }

  /* ---------- the five pieces, drawn for cards and for the illustrated viewer ---------- */
  const brass = (u) => `<linearGradient id="br${u}" x1="0" x2="1"><stop offset="0" stop-color="#6e4314"/><stop offset=".42" stop-color="#d9a24a"/><stop offset=".58" stop-color="#ffd98c"/><stop offset="1" stop-color="#7d5018"/></linearGradient>`;
  const ART = {
    dallah: (u) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs>${brass(u)}</defs><ellipse cx="100" cy="182" rx="40" ry="6" fill="#000" opacity=".25"/><path d="M118 74c34-4 40 44 12 70" fill="none" stroke="url(#br${u})" stroke-width="8" stroke-linecap="round"/><path d="M74 178h52l-7-12H81Z" fill="url(#br${u})"/><path d="M82 166c-24-12-26-54-2-68h40c24 14 22 56-2 68Z" fill="url(#br${u})"/><path d="M78 112c14 5 30 5 44 0M77 150c15 4 31 4 46 0" fill="none" stroke="#6e4314" stroke-width="2" opacity=".7"/><path d="M84 132l6-6 6 6-6 6Zm20 0 6-6 6 6-6 6Z" fill="#6e4314" opacity=".55"/><path d="M86 98c4-12 5-22 3-32h22c-2 10-1 20 3 32Z" fill="url(#br${u})"/><path d="M84 66c3-14 9-22 16-24 7 2 13 10 16 24Z" fill="url(#br${u})"/><path d="M100 42V30" stroke="#8a5a1c" stroke-width="4"/><circle cx="100" cy="27" r="6" fill="url(#br${u})"/><path d="M74 126c-14-8-24-28-32-48l-12-12 16 6c8 18 16 32 32 40Z" fill="url(#br${u})"/></svg>`,
    mandoos: (u) => { let st = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { if ((r + c) % 2) continue; st += `<circle cx="${42 + c * 14.5}" cy="${108 + r * 14}" r="2.6"/>`; } return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs>${brass(u)}<linearGradient id="tk${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4424"/><stop offset="1" stop-color="#4a2614"/></linearGradient></defs><ellipse cx="100" cy="176" rx="78" ry="7" fill="#000" opacity=".25"/><rect x="30" y="92" width="140" height="78" rx="4" fill="url(#tk${u})"/><path d="M26 92c0-18 8-26 22-28h104c14 2 22 10 22 28Z" fill="#6a3a1e"/><path d="M30 70h140" stroke="url(#br${u})" stroke-width="4"/><path d="M26 92h148" stroke="url(#br${u})" stroke-width="5"/><g fill="url(#br${u})">${st}</g><path d="M30 92h14v78H30Zm126 0h14v78h-14Z" fill="url(#br${u})" opacity=".85"/><path d="M88 96h24v18l-12 10-12-10Z" fill="url(#br${u})" stroke="#6e4314"/><circle cx="100" cy="106" r="3" fill="#3a1e0c"/><path d="M28 170h144" stroke="#2a1408" stroke-width="4"/></svg>`; },
    jar: (u) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="cl${u}" cx=".38" cy=".38" r=".75"><stop offset="0" stop-color="#e0a172"/><stop offset=".6" stop-color="#b96a3c"/><stop offset="1" stop-color="#7c3f1e"/></radialGradient></defs><ellipse cx="100" cy="184" rx="34" ry="5" fill="#000" opacity=".25"/><path d="M82 56h36l-2 16c26 8 42 30 40 56-2 28-22 46-38 52H82c-16-6-36-24-38-52-2-26 14-48 40-56Z" fill="url(#cl${u})"/><path d="M78 50h44v8H78Z" fill="#a85e32"/><path d="M58 102h84" stroke="#4a2410" stroke-width="2.5"/><path d="M56 120h88" stroke="#4a2410" stroke-width="2.5"/><path d="M60 118l8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12" fill="none" stroke="#4a2410" stroke-width="2.2"/><g fill="#4a2410"><circle cx="70" cy="132" r="2"/><circle cx="86" cy="134" r="2"/><circle cx="100" cy="135" r="2"/><circle cx="114" cy="134" r="2"/><circle cx="130" cy="132" r="2"/></g><path d="M70 80c-12 2-14 14-4 18M130 80c12 2 14 14 4 18" fill="none" stroke="#9a5228" stroke-width="5" stroke-linecap="round"/></svg>`,
    astrolabe: (u) => { let tk = ''; for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2, r0 = i % 6 ? 62 : 57; tk += `M${(100 + Math.cos(a) * r0).toFixed(1)} ${(116 + Math.sin(a) * r0).toFixed(1)}L${(100 + Math.cos(a) * 66).toFixed(1)} ${(116 + Math.sin(a) * 66).toFixed(1)}`; } return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs>${brass(u)}</defs><ellipse cx="100" cy="190" rx="50" ry="5" fill="#000" opacity=".25"/><circle cx="100" cy="20" r="9" fill="none" stroke="url(#br${u})" stroke-width="4"/><path d="M82 52c4-14 10-22 18-24 8 2 14 10 18 24Z" fill="url(#br${u})"/><circle cx="100" cy="116" r="70" fill="url(#br${u})"/><circle cx="100" cy="116" r="55" fill="#5a3510"/><path d="${tk}" stroke="#4a2a0a" stroke-width="1.4"/><g fill="none" stroke="url(#br${u})" stroke-width="3"><circle cx="100" cy="116" r="44"/><circle cx="100" cy="106" r="26"/><path d="M56 116h88M100 72v88"/><path d="M68 94c16 22 48 22 64 0"/></g><g fill="#ffd98c"><path d="m80 90 6-6 2 8Z"/><path d="m126 98 8 2-6 6Z"/><path d="m94 140 6 8-8 0Z"/><path d="m120 132 8-2-2 8Z"/></g><circle cx="100" cy="116" r="5" fill="url(#br${u})"/></svg>`; },
    dhow: (u) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="hl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a5a2c"/><stop offset="1" stop-color="#5a2e14"/></linearGradient><linearGradient id="sl${u}" x1="0" x2="1"><stop offset="0" stop-color="#fff6e6"/><stop offset="1" stop-color="#d8c4a2"/></linearGradient></defs><ellipse cx="100" cy="182" rx="78" ry="6" fill="#000" opacity=".25"/><path d="M100 146V30" stroke="#4a2a12" stroke-width="4"/><path d="M164 22 40 94" stroke="#4a2a12" stroke-width="3"/><path d="M160 26 44 92l70 36Z" fill="url(#sl${u})"/><path d="M114 128 44 92" stroke="#b9a07a" stroke-width="1.5"/><path d="M22 136c30 4 92 6 142-2l8-26 10 4-6 30-12 28H52c-14-8-24-20-30-34Z" fill="url(#hl${u})"/><path d="M28 146c40 4 96 4 144-4M36 158c36 3 88 3 130-3" fill="none" stroke="#3a1c0a" stroke-width="1.6" opacity=".6"/><path d="M164 134l8-26 10 4-6 30" fill="#7a4220" stroke="#3a1c0a" stroke-width="1.5"/><path d="M166 122h12" stroke="#e8c27a" stroke-width="2"/></svg>`,
  };
  // where the three numbered details sit on each drawing (percent of the box)
  const HOT2D = { dallah: [[22, 37], [50, 24], [54, 66]], mandoos: [[36, 64], [50, 52], [50, 36]], jar: [[50, 58], [50, 27], [35, 44]], astrolabe: [[57, 52], [50, 20], [82, 74]], dhow: [[52, 42], [87, 62], [46, 80]] };
  HN.ART = ART; HN.HOT2D = HOT2D;

  /* ---------- the film: captions, chapters, steps ---------- */
  const stage = $('#stage'), capEl = $('#cap'), railList = $('#rail-list');
  let chapter = 0;
  function railBuild() {
    railList.innerHTML = HN.chapters.map((c, i) => `<li><button type="button" data-go="${i}"${i === chapter ? ' aria-current="step"' : ''}><span>${esc(HN.t(c))}</span><i aria-hidden="true"></i></button></li>`).join('');
  }
  railList.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b && HN.film) HN.film.go(+b.dataset.go); });
  let capT = 0;
  function caption(instant) {
    const c = HN.chapters[chapter], cap = HN.caps[c.id];
    stage.dataset.ch = c.id;
    $$('#rail-list button').forEach((b, i) => { if (i === chapter) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('#step-n').textContent = ad(`${chapter + 1} / ${HN.chapters.length}`);
    $('#step-prev').disabled = chapter === 0; $('#step-next').disabled = chapter === HN.chapters.length - 1;
    const set = () => {
      const stepMode = html.classList.contains('film-stepped') || html.classList.contains('no-gl');
      if (cap) { const t = HN.t(cap.step && stepMode ? cap.step : cap); $('#cap-k').textContent = ad(`${chapter + 1} · `) + t[0]; $('#cap-t').textContent = t[1]; $('#cap-x').textContent = t[2]; }
      $('#cap-cta').hidden = c.id !== 'night';
      capEl.classList.remove('is-swap');
    };
    clearTimeout(capT);
    if (instant || reduce.matches) set(); else { capEl.classList.add('is-swap'); capT = setTimeout(set, 260); }
  }
  document.addEventListener('hn:chapter', (e) => { chapter = e.detail.index; caption(); });
  // the film switches between scroll and step-by-step modes when reduced motion changes: keep the words in step
  let wasStep = null;
  new MutationObserver(() => { const now = html.classList.contains('film-stepped') || html.classList.contains('no-gl'); if (now !== wasStep) { wasStep = now; caption(true); } }).observe(html, { attributes: true, attributeFilter: ['class'] });
  $('#step-prev').addEventListener('click', () => HN.film && HN.film.go(chapter - 1));
  $('#step-next').addEventListener('click', () => HN.film && HN.film.go(chapter + 1));
  $('#start').addEventListener('click', () => HN.film && HN.film.go(1));

  /* ---------- the viewer panel ---------- */
  const viewer = $('#viewer'), caseBtns = $$('[data-case]'), hotBtns = $$('[data-hot]');
  let vOpen = -1, vHot = -1, returnTo = null;
  function caseLabels() {
    caseBtns.forEach((b, i) => { const a = HN.art[HN.artIds[i]], n = HN.t(a).name; b.querySelector('.case-l').textContent = n; b.setAttribute('aria-label', L(`Open case ${i + 1}: ${n}`, `افتح الخزانة ${ad(i + 1)}: ${n}`)); });
  }
  function fillViewer() {
    if (vOpen < 0) return;
    const id = HN.artIds[vOpen], a = HN.art[id], t = HN.t(a), hots = Object.keys(a.hot);
    $('#vw-k').textContent = L(`Piece ${vOpen + 1} of 5`, `القطعة ${ad(vOpen + 1)} من ${ad(5)}`);
    $('#vw-t').textContent = t.name; $('#vw-m').textContent = t.meta; $('#vw-s').textContent = t.story;
    const fhl = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.hl : undefined;
    $('#vw-hl').innerHTML = hots.map((h, i) => `<button type="button" data-hl="${i}" aria-pressed="${i === vHot}"><b>${ad(i + 1)}</b>${esc(HN.t(a.hot[h])[0])}</button>`).join('');
    if (fhl !== undefined) { const nb = $(`[data-hl="${fhl}"]`); if (nb) nb.focus({ preventScroll: true }); }
    hotBtns.forEach((b, i) => { const h = a.hot[hots[i]]; b.setAttribute('aria-label', h ? `${ad(i + 1)}: ${HN.t(h)[0]}` : ''); b.classList.toggle('is-act', i === vHot); b.querySelector('span').textContent = ad(i + 1); });
    const hd = $('#vw-hd');
    if (vHot >= 0) { const h = HN.t(a.hot[hots[vHot]]); $('#vw-ht').textContent = ad(`${vHot + 1}. `) + h[0]; $('#vw-hx').textContent = h[1]; hd.hidden = false; $('#vw-hint').hidden = true; } else { hd.hidden = true; $('#vw-hint').hidden = false; }
  }
  function pickHot(i) { vHot = vHot === i ? -1 : i; fillViewer(); }
  hotBtns.forEach((b, i) => b.addEventListener('click', () => pickHot(i)));
  $('#vw-hl').addEventListener('click', (e) => { const b = e.target.closest('[data-hl]'); if (b) pickHot(+b.dataset.hl); });
  caseBtns.forEach((b, i) => b.addEventListener('click', () => { returnTo = b; HN.film && HN.film.open(i); }));
  b2('#vw-x', () => HN.film && HN.film.close());
  b2('#vw-l', () => HN.film && HN.film.turn(-0.6, 0)); b2('#vw-r', () => HN.film && HN.film.turn(0.6, 0));
  b2('#vw-zi', () => HN.film && HN.film.zoom(1.2)); b2('#vw-zo', () => HN.film && HN.film.zoom(1 / 1.2));
  b2('#vw-p', () => HN.film && HN.film.open((vOpen + 4) % 5)); b2('#vw-n', () => HN.film && HN.film.open((vOpen + 1) % 5));
  function b2(s, f) { $(s).addEventListener('click', f); }
  document.addEventListener('hn:viewer', (e) => {
    const o = e.detail.open;
    if (o >= 0) {
      const wasOpen = vOpen >= 0; vOpen = o; vHot = -1; viewer.hidden = false; fillViewer();
      if (!wasOpen || viewer.contains(document.activeElement) || !document.activeElement || document.activeElement === document.body || document.activeElement.matches('[data-case], .piece .btn')) $('#vw-t').focus({ preventScroll: true });
    } else if (o === -2 || (o === -1 && vOpen >= 0)) {
      const had = viewer.contains(document.activeElement) || (document.activeElement && document.activeElement.matches('[data-hot]')); vOpen = -1; viewer.hidden = true;
      if (had) { const r = returnTo && returnTo.isConnected && returnTo.offsetParent !== null ? returnTo : null; (r || $('#rail-list [aria-current]') || $('#start')).focus({ preventScroll: true }); }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (vOpen < 0) return;
    if (e.key === 'Escape') { e.preventDefault(); HN.film && HN.film.close(); }
    else if (stage.contains(document.activeElement) && !e.target.matches('input, select, textarea')) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); HN.film.turn(-0.35, 0); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); HN.film.turn(0.35, 0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); HN.film.turn(0, -0.25); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); HN.film.turn(0, 0.25); }
    }
  });
  document.addEventListener('hn:casehover', (e) => caseBtns.forEach((b, i) => b.classList.toggle('is-hover', i === e.detail.i)));

  // open a piece from anywhere on the page: travel to the tower room, then lift it out
  function hold(i, from) {
    if (!HN.film) return;
    returnTo = from; HN.film.go(5);
    const target = HN.chapters[5].p, t0 = performance.now();
    const wait = () => {
      if (Math.abs(HN.film.p() - target) < 0.006) HN.film.open(i);
      else if (performance.now() - t0 < 9000) requestAnimationFrame(wait);
    };
    requestAnimationFrame(wait);
  }

  /* ---------- collection cards ---------- */
  function collection() {
    $('#coll').innerHTML = HN.artIds.map((id, i) => { const t = HN.t(HN.art[id]); return `<li><article class="piece"><div class="piece-art">${ART[id]('c' + i)}</div><div class="piece-b"><h3>${esc(t.name)}</h3><p>${esc(t.meta)}</p><button class="btn btn-amber" type="button" data-hold="${i}">${HN.gl === false ? L('Look closer', 'انظر عن قرب') : L('Hold it in 3D', 'احملها بين يديك')}</button></div></article></li>`; }).join('');
  }
  $('#coll').addEventListener('click', (e) => { const b = e.target.closest('[data-hold]'); if (b) hold(+b.dataset.hold, b); });

  /* ---------- tickets ---------- */
  const TIX = [
    { id: 'adult', p: 3, n: ['Visitor', 'زائر'], s: ['Ages 13 and over', 'من ١٣ عامًا فأكثر'], q: 2 },
    { id: 'res', p: 1.5, n: ['Resident of Oman', 'مقيم في عُمان'], s: ['Show your resident card at the gate', 'أظهر بطاقة الإقامة عند البوابة'], q: 0 },
    { id: 'student', p: 1, n: ['Student or 60+', 'طالب أو فوق الستين'], s: ['Show your card at the gate', 'أظهر بطاقتك عند البوابة'], q: 0 },
    { id: 'child', p: 0.5, n: ['Child, 6 to 12', 'طفل من ٦ إلى ١٢ عامًا'], s: ['With an adult', 'برفقة شخص بالغ'], q: 0 },
    { id: 'infant', p: 0, n: ['Under 6', 'دون السادسة'], s: ['Free', 'مجانًا'], q: 0 },
  ];
  const ADDS = [
    { id: 'none', p: 0, n: ['Explore on your own', 'تجوّل على راحتك'], s: ['Labels in Arabic and English throughout', 'بطاقات التعريف بالعربية والإنجليزية في كل مكان'] },
    { id: 'guide', p: 2, n: ['Guided tour, 45 minutes', 'جولة مع مرشد، ٤٥ دقيقة'], s: ['With one of the fort’s storytellers. Per person aged 6 and over.', 'مع أحد رواة الحصن، لكل شخص من ستة أعوام فأكثر.'] },
    { id: 'audio', p: 1, n: ['Audio guide', 'دليل صوتي'], s: ['Short stories at every stop. Per person aged 6 and over.', 'حكايات قصيرة عند كل محطة، لكل شخص من ستة أعوام فأكثر.'] },
  ];
  const SLOTS = ['08:30', '09:15', '10:00', '10:45', '11:30', '12:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45'];
  const SLOTS_FRI = ['14:00', '14:45', '15:30', '16:15', '17:00'];
  const bk = { day: 0, slot: '', q: Object.fromEntries(TIX.map((t) => [t.id, t.q])), add: 'none' };
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const dayAt = (i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d; };
  const loc = () => (HN.lang === 'ar' ? 'ar-OM' : 'en-GB');
  const fmt = (d, o) => new Intl.DateTimeFormat(loc(), o).format(d);
  const seed = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  function slotState(dayI, s) {
    if (dayI === 0) { const now = new Date(), [h, m] = s.split(':').map(Number); if (h * 60 + m < now.getHours() * 60 + now.getMinutes() + 10) return 'past'; }
    const r = seed(dayAt(dayI).toDateString() + s);
    return r < 0.12 ? 'full' : r < 0.32 ? 'few' : 'open';
  }
  function slotLabel(s) { return HN.lang === 'ar' ? ad(s) : s; }
  function renderDays() {
    $('#days').innerHTML = Array.from({ length: 14 }, (_, i) => { const d = dayAt(i); return `<button type="button" class="day" role="radio" aria-checked="${i === bk.day}" tabindex="${i === bk.day ? 0 : -1}" data-day="${i}" aria-label="${esc(fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }))}"><small>${i === 0 ? L('Today', 'اليوم') : esc(fmt(d, { weekday: 'short' }))}</small><b>${esc(fmt(d, { day: 'numeric' }))}</b><small>${esc(fmt(d, { month: 'short' }))}</small></button>`; }).join('');
  }
  function renderSlots() {
    const fri = dayAt(bk.day).getDay() === 5, list = fri ? SLOTS_FRI : SLOTS;
    if (bk.slot && (!list.includes(bk.slot) || ['full', 'past'].includes(slotState(bk.day, bk.slot)))) bk.slot = '';
    const first = list.findIndex((s) => s === bk.slot);
    $('#slots').innerHTML = list.map((s, i) => {
      const st = slotState(bk.day, s), off = st === 'full' || st === 'past', sel = s === bk.slot;
      const lab = st === 'full' ? L('Full', 'مكتمل') : st === 'past' ? L('Passed', 'انتهى') : st === 'few' ? L('Few left', 'أماكن قليلة') : L('Open', 'متاح');
      return `<button type="button" class="slot ${st}" role="radio" aria-checked="${sel}" tabindex="${sel || (first < 0 && i === list.findIndex((x) => !['full', 'past'].includes(slotState(bk.day, x)))) ? 0 : -1}" data-slot="${s}"${off ? ' disabled' : ''}><b>${slotLabel(s)}</b><small>${lab}</small></button>`;
    }).join('');
    const wd = dayAt(bk.day).getDay();
    $('#slot-note').textContent = wd === 5 ? L('Friday: we open at 14:00. Night tours from 19:00, listed under What’s on.', 'الجمعة: نفتح الساعة ٢:٠٠ ظهرًا. جولات المساء من ٧:٠٠ مساءً، تجدها في قسم الفعاليات.')
      : wd === 4 ? L('Thursday: night tours from 19:00, listed under What’s on.', 'الخميس: جولات المساء من ٧:٠٠ مساءً، تجدها في قسم الفعاليات.') : L('Each entry window lasts 15 minutes. Stay as long as you like.', 'مدة كل موعد دخول ١٥ دقيقة، وابقَ ما شئت بعدها.');
  }
  function renderTix() {
    $('#tix').innerHTML = TIX.map((t) => `<div class="tx"><div class="tx-t"><b id="tx-${t.id}">${L(...t.n)}</b><small>${L(...t.s)}</small></div><span class="tx-p">${t.p ? omr(t.p) : L('Free', 'مجانًا')}</span><div class="qty" role="group" aria-labelledby="tx-${t.id}"><button type="button" data-q="${t.id}" data-d="-1" aria-label="${L('Fewer', 'أقل')}: ${esc(L(...t.n))}"${bk.q[t.id] ? '' : ' disabled'}>−</button><output aria-live="polite">${ad(bk.q[t.id])}</output><button type="button" data-q="${t.id}" data-d="1" aria-label="${L('More', 'أكثر')}: ${esc(L(...t.n))}"${bk.q[t.id] >= 10 ? ' disabled' : ''}>+</button></div></div>`).join('');
    $('#adds').innerHTML = ADDS.map((a) => `<label class="add"><input type="radio" name="addon" value="${a.id}"${bk.add === a.id ? ' checked' : ''}><span><b>${L(...a.n)}</b><small>${L(...a.s)}</small></span><span class="tx-p">${a.p ? '+' + omr(a.p) : ''}</span></label>`).join('');
    $('#glang').hidden = bk.add === 'none';
  }
  const people = () => TIX.reduce((s, t) => s + bk.q[t.id], 0);
  const guided = () => TIX.reduce((s, t) => s + (t.id === 'infant' ? 0 : bk.q[t.id]), 0);
  function total() { const add = ADDS.find((a) => a.id === bk.add); return TIX.reduce((s, t) => s + t.p * bk.q[t.id], 0) + add.p * guided(); }
  function renderSum() {
    const n = people();
    $('#sum-v').textContent = omr(total());
    const d = dayAt(bk.day), when = fmt(d, { weekday: 'short', day: 'numeric', month: 'short' }) + (bk.slot ? L(', ', '، ') + slotLabel(bk.slot) : '');
    $('#sum-d').textContent = (n === 1 ? L('1 visitor', 'زائر واحد') : n === 2 ? L('2 visitors', 'زائران') : L(`${n} visitors`, `${ad(n)} ${n <= 10 ? 'زوار' : 'زائرًا'}`)) + ' · ' + when;
  }
  // start on the first day that still has an entry time left
  { const list = (i) => (dayAt(i).getDay() === 5 ? SLOTS_FRI : SLOTS); while (bk.day < 13 && !list(bk.day).some((x) => !['full', 'past'].includes(slotState(bk.day, x)))) bk.day++; }
  function renderBook() { renderDays(); renderSlots(); renderTix(); renderSum(); }
  function radioKeys(box, sel, pick) {
    box.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }; if (!(e.key in keys)) return;
      const all = $$(sel + ':not(:disabled)', box), i = all.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); let k = keys[e.key]; if (html.dir === 'rtl' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) k = -k;
      const nx = all[(i + k + all.length) % all.length]; pick(nx); nx.focus();
    });
  }
  const pickDay = (b) => { bk.day = +b.dataset.day; renderDays(); renderSlots(); renderSum(); const nb = $(`[data-day="${bk.day}"]`); if (nb) nb.focus({ preventScroll: true }); };
  const pickSlot = (b) => { bk.slot = b.dataset.slot; renderSlots(); renderSum(); const nb = $(`[data-slot="${bk.slot}"]`); if (nb) nb.focus({ preventScroll: true }); $('#bk-err').textContent = ''; };
  $('#days').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (b) pickDay(b); });
  $('#slots').addEventListener('click', (e) => { const b = e.target.closest('[data-slot]'); if (b && !b.disabled) pickSlot(b); });
  radioKeys($('#days'), '.day', pickDay); radioKeys($('#slots'), '.slot', pickSlot);
  $('#tix').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const id = b.dataset.q; bk.q[id] = Math.max(0, Math.min(10, bk.q[id] + +b.dataset.d));
    const d = b.dataset.d; renderTix(); renderSum();
    const nb = $(`[data-q="${id}"][data-d="${d}"]`); (nb && !nb.disabled ? nb : $(`[data-q="${id}"]:not(:disabled)`)).focus({ preventScroll: true });
  });
  $('#adds').addEventListener('change', (e) => { if (e.target.name === 'addon') { bk.add = e.target.value; $('#glang').hidden = bk.add === 'none'; renderSum(); } });
  const valid = (el, ok) => { el.setAttribute('aria-invalid', String(!ok)); return ok; };
  $('#book').addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = $('#f-name'), em = $('#f-email');
    const okN = valid(nm, nm.value.trim().length > 1), okE = valid(em, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim()));
    const msg = [];
    if (!bk.slot) msg.push(L('choose an entry time', 'اختر وقت الدخول'));
    if (!people()) msg.push(L('add at least one ticket', 'أضف تذكرة واحدة على الأقل'));
    if (people() && !TIX.some((t) => ['adult', 'res', 'student'].includes(t.id) && bk.q[t.id])) msg.push(L('children need an adult with them', 'يجب أن يرافق الأطفالَ شخصٌ بالغ'));
    if (!okN) msg.push(L('add the name for the ticket', 'أضف الاسم على التذكرة'));
    if (!okE) msg.push(L('check your email address', 'تحقّق من بريدك الإلكتروني'));
    if (msg.length) { $('#bk-err').textContent = L('Almost there: ', 'بقي القليل: ') + msg.join(L('; ', '، ')) + '.'; if (!okN) nm.focus(); else if (!okE) em.focus(); else if (!bk.slot) { const f = $('.slot:not(:disabled)'); if (f) f.focus(); } return; }
    $('#bk-err').textContent = '';
    showTicket(nm.value.trim());
  });
  let lastTicket = null;
  function showTicket(name) {
    const code = 'HN-' + Array.from({ length: 4 }, () => 'ACDEFHJKMNPRTUVWXY3479'[Math.floor(Math.random() * 22)]).join('') + '-' + String(dayAt(bk.day).getDate()).padStart(2, '0') + bk.slot.replace(':', '');
    lastTicket = { name, code, day: bk.day, slot: bk.slot, q: { ...bk.q }, add: bk.add, lang: ($('input[name="glang"]:checked') || {}).value, total: total() };
    renderTicket();
    $('#book').hidden = true; $('#ticket-wrap').hidden = false; $('#ticket').focus();
  }
  function renderTicket() {
    const t = lastTicket; if (!t) return;
    const d = dayAt(t.day), [h, m] = t.slot.split(':').map(Number), end = `${String(h + Math.floor((m + 15) / 60)).padStart(2, '0')}:${String((m + 15) % 60).padStart(2, '0')}`;
    $('#tkt-h').textContent = fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const guests = TIX.filter((x) => t.q[x.id]).map((x) => `${ad(t.q[x.id])} × ${L(...x.n)}`).join(L(', ', '، '));
    const add = ADDS.find((a) => a.id === t.add);
    const rows = [[L('Entry', 'الدخول'), `${slotLabel(t.slot)}–${slotLabel(end)}`], [L('Guests', 'الزوار'), guests], [L('Visit', 'الزيارة'), L(...add.n) + (t.add !== 'none' ? ` (${t.lang === 'ar' ? L('Arabic', 'بالعربية') : L('English', 'بالإنجليزية')})` : '')], [L('Name', 'الاسم'), t.name], [L('Paid', 'المبلغ'), omr(t.total)]];
    $('#tkt-dl').innerHTML = rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('');
    $('#tkt-code').textContent = t.code;
    $('#tkt-qr').innerHTML = qr(t.code);
  }
  // a pattern that looks like a scan code; it encodes nothing in this demo
  function qr(code) {
    const n = 21; let r = seed(code) * 1e9 | 0, s = '';
    const rnd = () => { r = (Math.imul(r ^ (r >>> 15), 2246822507) + 0x9e3779b9) | 0; return ((r >>> 0) % 1000) / 1000; };
    const finder = (x, y) => `<path d="M${x} ${y}h7v7h-7Z M${x + 1} ${y + 1}v5h5v-5Z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue; if (rnd() < 0.48) s += `M${x} ${y}h1v1h-1Z`; }
    return `<svg viewBox="-1 -1 23 23" role="img" aria-label="${L('Scan pattern for the gate (demo, encodes nothing)', 'رمز للمسح عند البوابة (للعرض فقط ولا يحمل بيانات)')}" shape-rendering="crispEdges"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#2a1e16">${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}<path d="${s}"/></g></svg>`;
  }
  $('#tkt-again').addEventListener('click', () => { $('#ticket-wrap').hidden = true; $('#book').hidden = false; lastTicket = null; $('#days .day[aria-checked="true"]').focus(); });

  /* ---------- events ---------- */
  const CATS = [['all', 'All', 'الكل'], ['night', 'Night tours', 'جولات المساء'], ['exhibition', 'Exhibitions', 'المعارض'], ['workshop', 'Workshops', 'الورش'], ['family', 'Families', 'للعائلات']];
  // dates are worked out from today, so the listing never goes stale: n = [weekday, weeks after the next one]
  const EVS = [
    { c: 'night', every: [4, 5], t: ['Lanterns and stars night tour', 'جولة الفوانيس والنجوم'], w: ['Every Thursday and Friday · 19:00 and 20:30', 'كل خميس وجمعة · ٧:٠٠ و٨:٣٠ مساءً'], x: ['Walk the fort by lantern light with a storyteller, then sit on the roof for coffee under the stars. 75 minutes.', 'تجوّل في الحصن على ضوء الفوانيس مع راوٍ، ثم اجلس على السطح لتشرب القهوة تحت النجوم. ٧٥ دقيقة.'], p: 6 },
    { c: 'exhibition', until: 84, t: ['Coffee, the first welcome', 'القهوة، أول الترحيب'], w: ['Tower room', 'غرفة البرج'], x: ['Dallahs, roasting pans and cups lent by twelve families of the wadi, with the stories of those who poured.', 'دِلال ومحامص وفناجين أعارتها اثنتا عشرة أسرة من الوادي، مع حكايات من كانوا يصبّون القهوة.'], p: -1 },
    { c: 'workshop', n: [6, 0], h: ['09:30', '٩:٣٠ صباحًا'], t: ['Sarooj and mud plaster', 'الصاروج والجص الطيني'], x: ['Mix, spread and finish a wall panel with the builders who restored the fort. Ages 12 and over, 2 hours.', 'اخلط الصاروج وافرده واصقل لوحًا من الجدار مع البنّائين الذين رمّموا الحصن. من ١٢ عامًا فأكثر، ساعتان.'], p: 8 },
    { c: 'night', n: [5, 1], h: ['20:00', '٨:٠٠ مساءً'], t: ['Finding your way by the stars', 'الاهتداء بالنجوم'], x: ['An evening on the roof with a sky guide and our astrolabe, from the Pleiades to the pole star.', 'أمسية على السطح مع دليل فلكي والأسطرلاب، من الثريا إلى الجدي.'], p: 4 },
    { c: 'workshop', n: [6, 1], h: ['16:00', '٤:٠٠ عصرًا'], t: ['Palm-frond weaving', 'سفّ الخوص'], x: ['Learn the plait used for mats and baskets, and take home a small tray you made yourself.', 'تعلّم الضفيرة التي تُصنع منها الحُصر والسلال، وعُد إلى بيتك بطبق صغير صنعته بيدك.'], p: 5 },
    { c: 'family', every: [6], t: ['Junior guards’ trail', 'درب الحرّاس الصغار'], w: ['Every Saturday · all day', 'كل سبت · طوال اليوم'], x: ['A map, a brass badge and twelve clues hidden around the walls, for ages 6 to 12.', 'خريطة وشارة نحاسية واثنا عشر لغزًا مخبّأً حول الأسوار، للأعمار من ٦ إلى ١٢ عامًا.'], p: 0 },
    { c: 'family', n: [3, 0], h: ['10:00', '١٠:٠٠ صباحًا'], t: ['Storytelling morning', 'صباح الحكايات'], x: ['Tales of the falaj and the fort for little ones, told on cushions in the majlis.', 'حكايات الفلج والحصن للصغار، تُروى على الوسائد في المجلس.'], p: 0 },
    { c: 'exhibition', from: 38, t: ['Ships of the monsoon', 'سفن الموسم'], w: ['Arcade gallery', 'قاعة الرواق'], x: ['Model dhows, rope and sail-making tools from the coast, and the songs sailors sang on the long crossings.', 'نماذج سفن شراعية، وأدوات صناعة الحبال والأشرعة من الساحل، وأهازيج البحّارة في الرحلات الطويلة.'], p: -1 },
  ];
  // index into the 14-day booking window for an event, or -1
  function evDay(e) {
    if (e.every) { for (let i = 0; i < 14; i++) if (e.every.includes(dayAt(i).getDay())) return i; return -1; }
    if (e.n) { let i = 1; while (dayAt(i).getDay() !== e.n[0]) i++; return i + 7 * e.n[1]; }
    return -1;
  }
  function evWhen(e) {
    const dm = { day: 'numeric', month: 'long', year: 'numeric' };
    if (e.n) return fmt(dayAt(evDay(e)), { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + L(...e.h);
    if (e.until) return L('Until ', 'حتى ') + fmt(dayAt(e.until), dm) + ' · ' + L(...e.w);
    if (e.from) return L('From ', 'من ') + fmt(dayAt(e.from), dm) + ' · ' + L(...e.w);
    return L(...e.w);
  }
  const EVART = {
    night: '<svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="132" fill="#1b1f45"/><g fill="#fff"><circle cx="40" cy="22" r="1.2"/><circle cx="90" cy="40" r="1"/><circle cx="150" cy="16" r="1.4"/><circle cx="210" cy="34" r="1"/><circle cx="270" cy="18" r="1.3"/><circle cx="300" cy="46" r="1"/><circle cx="120" cy="60" r=".9"/></g><circle cx="250" cy="44" r="12" fill="#f6ead0"/><circle cx="256" cy="40" r="11" fill="#1b1f45"/><path d="M0 132V88h12v-8l6-6 6 6v8h14v-8l6-6 6 6v8h14v-8l6-6 6 6v8h14v-8l6-6 6 6v8h14v-8l6-6 6 6v8h14v-8l6-6 6 6v8h120v44Z" fill="#2a1e16"/><circle cx="104" cy="70" r="16" fill="#f2a93b" opacity=".25"/><rect x="99" y="64" width="10" height="14" rx="3" fill="#ffc46b"/></svg>',
    exhibition: '<svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="132" fill="#d9b98a"/><path d="M110 132V60c0-30 22-48 50-48s50 18 50 48v72Z" fill="#3d2a1c"/><path d="M122 132V62c0-22 16-38 38-38s38 16 38 38v70Z" fill="#6b4a33"/><ellipse cx="160" cy="120" rx="30" ry="4" fill="#2a1e16" opacity=".5"/><path d="M148 118c-12-6-12-26 0-32h24c12 6 12 26 0 32Z" fill="#e0a54c"/><path d="M152 86c2-8 4-12 8-14 4 2 6 6 8 14Z" fill="#e0a54c"/><path d="M146 98c-8-4-14-12-18-22l-6-4 8 2c4 8 8 14 16 16" fill="#c98c38"/></svg>',
    workshop: '<svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="132" fill="#e8d2ae"/><g fill="#d6bb92"><rect x="0" y="18" width="70" height="26"/><rect x="74" y="18" width="90" height="26"/><rect x="168" y="18" width="80" height="26"/><rect x="252" y="18" width="68" height="26"/><rect x="0" y="48" width="40" height="26"/><rect x="44" y="48" width="90" height="26"/><rect x="138" y="48" width="84" height="26"/><rect x="226" y="48" width="94" height="26"/></g><path d="M0 84c60-10 110 8 170-2s110-6 150 2v48H0Z" fill="#c7a476"/><path d="M190 70l52-18 8 10-50 22Z" fill="#7a5a3a"/><path d="M160 92l44-18 8 8-46 18Z" fill="#9aa3a8"/><path d="M60 110c20-8 50-8 70 0" fill="none" stroke="#9a4a26" stroke-width="5" stroke-linecap="round"/></svg>',
    family: '<svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="132" fill="#f3c98a"/><circle cx="250" cy="40" r="22" fill="#ffe2a8"/><path d="M0 100c50-14 110-14 170-4s110 8 150-2v38H0Z" fill="#d7a96a"/><g stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"><path d="M70 104V52"/><path d="M118 100V60"/></g><g fill="#5b7a3a"><path d="M70 52c-16-6-30 0-36 8 14-4 24-2 36-8Zm0 0c16-6 30 0 36 8-14-4-24-2-36-8Zm0 0c-8-14-22-18-30-16 12 4 20 8 30 16Zm0 0c8-14 22-18 30-16-12 4-20 8-30 16Z"/><path d="M118 60c-14-5-26 0-31 7 12-3 21-2 31-7Zm0 0c14-5 26 0 31 7-12-3-21-2-31-7Zm0 0c-7-12-19-15-26-14 10 3 17 7 26 14Zm0 0c7-12 19-15 26-14-10 3-17 7-26 14Z"/></g><path d="M180 112h20l4-14h-28Z" fill="#9a4a26"/><circle cx="190" cy="92" r="6" fill="#9a4a26"/></svg>',
  };
  let cat = 'all';
  function renderEvents() {
    $('#filters').innerHTML = CATS.map(([id, en, ar]) => `<button type="button" data-cat="${id}" aria-pressed="${cat === id}">${L(en, ar)}</button>`).join('');
    const tag = (c) => { const x = CATS.find((k) => k[0] === c); return L(x[1], x[2]); };
    $('#evs').innerHTML = EVS.filter((e) => cat === 'all' || e.c === cat).map((e, i) => `<li><article class="ev"><div class="ev-top">${EVART[e.c]}<span class="ev-tag">${tag(e.c)}</span></div><div class="ev-b"><p class="ev-when">${esc(evWhen(e))}</p><h3>${L(...e.t)}</h3><p>${L(...e.x)}</p><div class="ev-f"><b>${e.p < 0 ? L('Included with entry', 'مشمول بتذكرة الدخول') : e.p === 0 ? L('Free with entry', 'مجانًا مع الدخول') : omr(e.p)}</b>${evDay(e) >= 0 && evDay(e) < 14 ? `<button type="button" class="btn btn-clay" data-ev="${EVS.indexOf(e)}">${L('Plan my visit', 'خطّط زيارتي')}<span class="sr">: ${esc(L(...e.t))}</span></button>` : ''}</div></div></article></li>`).join('');
  }
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; renderEvents(); $(`[data-cat="${cat}"]`).focus(); });
  $('#evs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ev]'); if (!b) return;
    const ev = EVS[+b.dataset.ev];
    const di = Math.max(0, evDay(ev));
    bk.day = di; renderDays(); renderSlots(); renderSum();
    $('#slot-note').textContent = L(`Planning around “${ev.t[0]}”. On the live site this would be added to your booking.`, `تخطّط زيارتك حول «${ev.t[1]}». في الموقع الحقيقي ستُضاف إلى حجزك.`);
    document.getElementById('tickets').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    setTimeout(() => { const d = $('#days .day[aria-checked="true"]'); if (d) { d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } }, reduce.matches ? 0 : 700);
  });

  /* ---------- school visit request ---------- */
  $('#school-f').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('#sc-name'), d = $('#sc-date'), k = $('#sc-kids'), m = $('#sc-mail');
    const ok = [valid(n, n.value.trim().length > 1), valid(d, !!d.value), valid(k, +k.value >= 5 && +k.value <= 60), valid(m, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim()))];
    if (ok.includes(false)) { $('#sc-err').textContent = L('Please check the highlighted fields. Groups are 5 to 60 pupils.', 'يرجى مراجعة الحقول المحددة. تتراوح المجموعات بين ٥ و٦٠ طالبًا.'); [n, d, k, m][ok.indexOf(false)].focus(); return; }
    $('#sc-err').textContent = '';
    const when = fmt(new Date(d.value + 'T12:00'), { weekday: 'long', day: 'numeric', month: 'long' });
    const okEl = $('#school-ok'); okEl.hidden = false;
    okEl.innerHTML = L(`<b>Request ready for ${esc(n.value.trim())}, ${esc(when)}, ${esc(k.value)} pupils.</b> On the live site our learning team would reply within two working days. <b>Demo: nothing is sent.</b>`, `<b>طلب زيارة ${esc(n.value.trim())} جاهز: ${esc(when)}، ${ad(esc(k.value))} طالبًا.</b> في الموقع الحقيقي سيردّ فريق التعليم خلال يومي عمل. <b>عرض توضيحي: لا يُرسَل أي شيء.</b>`);
    okEl.focus();
  });
  { const d = dayAt(15); $('#sc-date').min = new Date(today.getTime() + 864e5).toISOString().slice(0, 10); $('#sc-date').value = d.toISOString().slice(0, 10); }

  /* ---------- café prices ---------- */
  const prices = () => $$('[data-pr]').forEach((b) => { b.textContent = omr(+b.dataset.pr); });

  /* ---------- the illustrated tour when there is no WebGL ---------- */
  let fbLoading = false;
  function noGL() {
    if (fbLoading || HN.film) return; fbLoading = true;
    html.classList.add('no-gl'); html.classList.remove('gl-on');
    const s = document.createElement('script'); s.src = '/templates/husn-noor/demo/fallback.js'; s.defer = true;
    s.onload = () => { collection(); };
    document.head.append(s);
  }
  document.addEventListener('hn:gl', (e) => { if (e.detail === false) noGL(); else collection(); });
  if (html.classList.contains('no-gl')) noGL();

  /* ---------- go ---------- */
  function relang() { if (HN.film) HN.film.render(); railBuild(); caption(true); caseLabels(); fillViewer(); collection(); renderBook(); renderTicket(); renderEvents(); prices(); openNow(); }
  document.addEventListener('hn:lang', relang);
  const qs = new URLSearchParams(location.search), want = qs.get('lang') || store.get('hn-lang');
  applyLang(want === 'ar' ? 'ar' : 'en');
  setInterval(openNow, 60000);
})();
