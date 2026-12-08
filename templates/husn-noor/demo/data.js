// Husn Al Noor: the film's stops and the collection, in English and Arabic. Shared by the film and the page.
(() => {
  const HN = window.HN = {
    lang: 'en',
    // where the camera rests on the 0..1 scroll timeline
    chapters: [
      { id: 'arrive', p: 0, en: 'Arrive', ar: 'الوصول' },
      { id: 'oasis', p: 0.12, en: 'The oasis road', ar: 'درب الواحة' },
      { id: 'gate', p: 0.24, en: 'The great gate', ar: 'البوابة الكبرى' },
      { id: 'court', p: 0.42, en: 'The courtyard', ar: 'الساحة' },
      { id: 'tower', p: 0.53, en: 'The great tower', ar: 'البرج الكبير' },
      { id: 'collection', p: 0.74, en: 'The collection', ar: 'المقتنيات' },
      { id: 'roof', p: 0.92, en: 'The rooftop', ar: 'السطح' },
      { id: 'night', p: 1, en: 'Night falls', ar: 'حلّ الليل' },
    ],
    caps: {
      oasis: {
        en: ['The oasis road', 'Follow the water in.', 'The falaj still runs beside the road, feeding the date gardens of Wadi Noor before it reaches the fort.'],
        ar: ['درب الواحة', 'اتبع الماء إلى الداخل.', 'ما زال الفلج يجري بجانب الطريق، يسقي بساتين النخيل في وادي النور قبل أن يصل إلى الحصن.'],
      },
      gate: {
        en: ['The great gate', 'Teak, iron and brass.', 'Keep scrolling and the doors swing open. Look for the small wicket door cut into the left leaf.'],
        ar: ['البوابة الكبرى', 'ساج وحديد ونحاس.', 'واصل التمرير لتنفتح المصاريع. ابحث عن الخوخة، الباب الصغير المنحوت في المصراع الأيسر.'],
        // the step-by-step tour (reduced motion, or no 3D) jumps between chapters, so it promises no animation
        step: {
          en: ['The great gate', 'Teak, iron and brass.', 'Beyond these doors lies the courtyard. Look for the small wicket door cut into the left leaf.'],
          ar: ['البوابة الكبرى', 'ساج وحديد ونحاس.', 'خلف هذين المصراعين تمتدّ الساحة. ابحث عن الخوخة، الباب الصغير المنحوت في المصراع الأيسر.'],
        },
      },
      court: {
        en: ['The courtyard', 'A well, a palm and the shade of the arcade.', 'Families once drew water here at dawn. Today the arcade rooms hold the workshops and the museum café.'],
        ar: ['الساحة', 'بئر ونخلة وظلّ الأروقة.', 'كانت الأسر تستقي من هنا مع الفجر. واليوم تضمّ غرف الرواق الورش ومقهى المتحف.'],
      },
      tower: {
        en: ['The great tower', 'Up the stair, into the burj.', 'Eight metres across and lit by lanterns, the tower room is now the heart of the museum.'],
        ar: ['البرج الكبير', 'اصعد الدرج وادخل البرج.', 'بقطر ثمانية أمتار وبضوء الفوانيس، صارت غرفة البرج قلب المتحف.'],
      },
      collection: {
        en: ['The collection', 'Pick something up.', 'Tap a glass case to lift the piece out. Turn it in your hands and tap the numbers to learn its story.'],
        ar: ['المقتنيات', 'التقط قطعة بيدك.', 'المس إحدى الخزائن الزجاجية لترفع القطعة منها. أدِرها بين يديك والمس الأرقام لتعرف حكايتها.'],
      },
      roof: {
        en: ['The rooftop', 'The sun goes down over the palms.', 'From the top of the tower you can see the whole oasis, the town and the mountains beyond.'],
        ar: ['السطح', 'تغرب الشمس خلف النخيل.', 'من أعلى البرج ترى الواحة كلها والبلدة والجبال من ورائها.'],
      },
      night: {
        en: ['Night tours', 'Stay until the lanterns are lit.', 'On Thursday and Friday nights the fort opens late, with stories told on the roof under the stars.'],
        ar: ['جولات المساء', 'ابقَ حتى تُضاء الفوانيس.', 'في ليالي الخميس والجمعة يفتح الحصن أبوابه حتى وقت متأخر، مع حكايات تُروى على السطح تحت النجوم.'],
      },
    },
    // the five pieces in the tower room
    art: {
      dallah: {
        en: { name: 'Coffee pot (dallah)', meta: 'Hammered brass · about 150 years old', story: 'Coffee is the first thing a guest is offered, and this pot did the pouring. It sat at the edge of the fire in the fort’s majlis, kept warm all day for whoever arrived.' },
        ar: { name: 'دلّة القهوة', meta: 'نحاس مطروق · عمرها نحو ١٥٠ عامًا', story: 'القهوة أول ما يُقدَّم للضيف، وهذه الدلّة كانت تصبّها. ظلّت على طرف النار في مجلس الحصن، دافئة طوال اليوم لكل من يصل.' },
        hot: {
          spout: { en: ['The beak spout', 'The long, curved spout pours a thin, steady stream into small cups without a drop on the tray.'], ar: ['المِصبّ المنقاري', 'يصبّ المصبّ الطويل المقوّس خيطًا رفيعًا ثابتًا في الفناجين الصغيرة دون أن تسقط قطرة على الصينية.'] },
          lid: { en: ['The crowned lid', 'The stepped lid and its finial were made to be lifted with one finger while the other hand holds the cups.'], ar: ['الغطاء المتوَّج', 'صُنع الغطاء المدرَّج وقمّته ليُرفع بإصبع واحدة بينما تمسك اليد الأخرى الفناجين.'] },
          body: { en: ['Engraved bands', 'Fine rings and leaves were cut into the brass by hand. The wear on them shows where it was held for years.'], ar: ['أحزمة منقوشة', 'نُقشت الحلقات والأوراق الدقيقة في النحاس يدويًا، ويكشف أثر الاستعمال عليها موضع الإمساك بها لسنوات.'] },
        },
      },
      mandoos: {
        en: { name: 'Studded chest (mandoos)', meta: 'Teak and brass · early 1900s', story: 'A chest like this travelled with a bride to her new home, holding her clothes, perfume and jewellery. Every pin on the front was hammered in one at a time.' },
        ar: { name: 'المندوس', meta: 'ساج ونحاس · أوائل القرن العشرين', story: 'كان مندوس كهذا يرافق العروس إلى بيتها الجديد، يحفظ ثيابها وعطورها وحليّها. ودُقّ كل مسمار في واجهته واحدًا تلو الآخر.' },
        hot: {
          studs: { en: ['Brass pins', 'Hundreds of round-headed pins make the diamonds on the front. Richer chests carried more of them.'], ar: ['مسامير نحاسية', 'مئات المسامير ذات الرؤوس المستديرة ترسم المعيّنات على الواجهة، وكلما غلا المندوس كثرت مساميره.'] },
          lock: { en: ['The hasp and lock', 'The key turned a simple bolt, but the plate was made to look grand: it is the first thing you see.'], ar: ['القفل والمِزلاج', 'كان المفتاح يدير مزلاجًا بسيطًا، لكن الصفيحة صُنعت لتبدو فخمة، فهي أول ما تقع عليه العين.'] },
          lid: { en: ['The lid', 'Inside the lid there was often a small tray for rings and kohl pots.'], ar: ['الغطاء', 'كان في داخل الغطاء غالبًا درج صغير للخواتم ومكاحل الكحل.'] },
        },
      },
      jar: {
        en: { name: 'Water jar (hab)', meta: 'Fired clay · village kiln', story: 'Unglazed clay sweats a little, and the water inside stays cool as it evaporates. Jars like this stood in the shade of the arcade for anyone who was thirsty.' },
        ar: { name: 'جرّة الماء (الحِب)', meta: 'فخار محروق · فرن قروي', story: 'الفخار غير المزجَّج يرشح قليلًا، فيبقى الماء في داخله باردًا مع التبخّر. وكانت جرار كهذه تقف في ظلّ الرواق لكل عطشان.' },
        hot: {
          band: { en: ['Painted band', 'The triangles and dots were painted with iron-rich earth before firing, so they turned dark brown in the kiln.'], ar: ['حزام مرسوم', 'رُسمت المثلثات والنقاط بتراب غني بالحديد قبل الحرق، فاكتسبت لونها البني الداكن في الفرن.'] },
          neck: { en: ['The neck', 'A narrow neck keeps out dust and is easy to cover with a palm-leaf lid.'], ar: ['العنق', 'العنق الضيّق يمنع الغبار ويسهل تغطيته بغطاء من سعف النخيل.'] },
          handle: { en: ['Handles', 'Two small loops for a rope, so the jar could be lowered or carried on a pole by two people.'], ar: ['العُرى', 'عروتان صغيرتان للحبل، لتُدلّى الجرّة أو يحملها شخصان على عصا.'] },
        },
      },
      astrolabe: {
        en: { name: 'Astrolabe', meta: 'Brass · a navigator’s instrument', story: 'Hold it up by the ring, sight a star, and read the time or your latitude. Sailors and scholars used instruments like this to find their way by the sky.' },
        ar: { name: 'الأسطرلاب', meta: 'نحاس · من أدوات الملاحة', story: 'علِّقه من حلقته، ورصد نجمًا، ثم اقرأ الوقت أو خط العرض. استعان البحّارة والعلماء بأدوات كهذه ليهتدوا بالسماء.' },
        hot: {
          rete: { en: ['The star map', 'The pierced top plate is a map of the sky. Each little pointer marks a bright star.'], ar: ['خريطة النجوم', 'الصفيحة العليا المخرَّمة خريطة للسماء، وكل مؤشّر صغير فيها يدلّ على نجم ساطع.'] },
          throne: { en: ['Throne and ring', 'It hangs from the ring so it falls straight down, which keeps the readings true.'], ar: ['الكرسي والحلقة', 'يُعلَّق من الحلقة فيتدلّى مستقيمًا، وبذلك تبقى القراءات دقيقة.'] },
          scale: { en: ['Degree scale', 'Around the edge, 360 small marks. The sighting rule on the back lines up with them.'], ar: ['مقياس الدرجات', 'على الحافة ٣٦٠ علامة صغيرة، تتطابق معها المسطرة على الوجه الخلفي.'] },
        },
      },
      dhow: {
        en: { name: 'Model dhow', meta: 'Teak, cotton and rope · made for the museum', story: 'Ships like this one carried dates, pottery and frankincense across the Arabian Sea and came home with the monsoon. A boatbuilder from the coast made this model plank by plank.' },
        ar: { name: 'نموذج سفينة شراعية', meta: 'ساج وقطن وحبال · صُنع للمتحف', story: 'حملت سفن كهذه التمر والفخار واللبان عبر بحر العرب، وعادت مع الرياح الموسمية. صنع أحد صنّاع السفن من الساحل هذا النموذج لوحًا لوحًا.' },
        hot: {
          sail: { en: ['Lateen sail', 'The triangular sail can swing round the mast, so the ship can sail close to the wind.'], ar: ['الشراع المثلث', 'يدور الشراع المثلث حول الصاري، فتستطيع السفينة الإبحار قريبًا من اتجاه الريح.'] },
          stern: { en: ['The square stern', 'A high, carved stern like this belonged to the larger ocean-going ships.'], ar: ['المؤخرة المربّعة', 'المؤخرة العالية المنحوتة كهذه كانت من سمات السفن الكبيرة العابرة للمحيط.'] },
          hull: { en: ['Teak hull', 'Planks are laid edge to edge over the frames, just as on the real ships.'], ar: ['بدن من الساج', 'رُصّت الألواح حافة إلى حافة فوق الأضلاع، تمامًا كما في السفن الحقيقية.'] },
        },
      },
    },
    emit(name, detail) { document.dispatchEvent(new CustomEvent('hn:' + name, { detail })); },
    t(o) { return o[HN.lang] || o.en; },
  };
  HN.artIds = ['dallah', 'mandoos', 'jar', 'astrolabe', 'dhow'];
})();
