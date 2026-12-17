(() => {
  const root = document.querySelector('.ve');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const cards = [...root.querySelectorAll('[data-piece]')];
  const tabs = [...root.querySelectorAll('.ve-tabs button')];
  const hero = get('.ve-screen video'), artwork = get('.ve-screen img');
  const select = get('select');
  const dialog = get('dialog'), film = get('dialog video'), still = get('dialog img');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, current = 0, visible = true, playing = !reduced.matches;
  const asset = i => '/templates/vectenvo/' + cards[i].dataset.piece;
  const title = i => cards[i].querySelector('strong').textContent;
  const start = video => video.play().catch(() => {});
  function label() {
    hero.setAttribute('aria-label',(hero.paused ? 'Play ' : 'Pause ') + title(index) + ' time-lapse');
  }
  function update() {
    if (playing && visible && !document.hidden && !dialog.open && !hero.hidden) start(hero);
    else hero.pause();
  }
  function feature(i) {
    index = i;
    select.selectedIndex = i;
    hero.poster = asset(i) + '.jpg';
    hero.src = asset(i) + '.mp4';
    hero.setAttribute('aria-label',title(i) + ' creation time-lapse');
    artwork.src = cards[i].querySelector('img').src;
    artwork.alt = cards[i].dataset.description;
    update();
  }
  for (const event of ['play','pause']) hero.addEventListener(event,label);
  hero.onended = () => {
    if (!reduced.matches && playing) feature((index + 1) % cards.length);
    else playing = false;
  };
  hero.onclick = () => {playing = hero.paused; update()};
  hero.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hero.click(); }
  };
  select.onchange = () => {playing = true; feature(select.selectedIndex)};
  tabs.forEach((tab,i) => tab.onclick = () => {
    tabs.forEach(t => t.setAttribute('aria-pressed',String(t === tab)));
    hero.hidden = i === 1;
    artwork.hidden = !hero.hidden;
    if (!i) playing = true;
    update();
  });
  function open(i, image = false, fromHero = false) {
    current = (i + cards.length) % cards.length;
    if (!dialog.open) {
      hero.pause();
      dialog.showModal();
    }
    get('.ve-top strong').textContent = title(current);
    get('.ve-bottom p').textContent = cards[current].dataset.description;
    film.pause();
    film.hidden = image;
    still.hidden = !image;
    if (image) {
      still.src = cards[current].querySelector('img').src;
      still.alt = cards[current].dataset.description;
    } else {
      film.poster = asset(current) + '.jpg';
      film.src = asset(current) + '.mp4';
      film.setAttribute('aria-label',title(current) + ' creation time-lapse');
      const offset = fromHero ? hero.currentTime : 0;
      film.onloadedmetadata = () => { if (offset) film.currentTime = offset; };
      start(film);
    }
  }
  get('.ve-expand').onclick = artwork.onclick = () => open(index,hero.hidden,true);
  cards.forEach((card,i) => card.onclick = () => open(i));
  get('.ve-top button').onclick = () => dialog.close();
  dialog.onclose = () => {
    film.pause();
    film.removeAttribute('src');
    film.load();
    update();
  };
  dialog.onclick = e => {if (e.target === dialog) dialog.close()};
  root.querySelectorAll('.ve-bottom button').forEach((button,i) => {
    button.onclick = () => open(current + (i ? 1 : -1),film.hidden);
  });
  dialog.onkeydown = e => {
    if (e.target === film) return;
    if (e.key === 'ArrowLeft') open(current - 1,film.hidden);
    if (e.key === 'ArrowRight') open(current + 1,film.hidden);
  };
  document.addEventListener('visibilitychange',update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(get('.ve-screen'));
  hero.muted = true;
  select.selectedIndex = 0;
  if (!reduced.matches) {
    const cue = () => { if (index === 0) hero.currentTime = 7.2; };
    if (hero.readyState >= 1) cue();
    else hero.addEventListener('loadedmetadata',cue,{once:true});
  }
  update();
})();

(() => {
  const demo = document.querySelector('.ve-demo video');
  if (!demo) return;
  const chapters = [...document.querySelectorAll('.ve-chapters button')];
  const captions = {
    bloom: 'Bloom · Tapered brush strokes',
    layers: 'Nocturne · Grouping and positioning paths',
    lettering: 'Hajar · Headline and caption typography'
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let started = false;
  const run = () => demo.play().catch(() => {});
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) demo.pause();
    else if (started || (!motion.matches && !navigator.connection?.saveData)) {
      started = true;
      run();
    }
  }, {threshold: 0.35}).observe(demo);
  for (const button of chapters) button.onclick = () => {
    const key = button.dataset.demo;
    for (const item of chapters) item.setAttribute('aria-pressed',String(button === item));
    demo.poster = '/templates/vectenvo/' + key + '.jpg';
    demo.src = '/templates/vectenvo/' + key + '.mp4';
    demo.setAttribute('aria-label',button.querySelector('strong').textContent + ' in Vectenvo for Mac');
    document.querySelector('.ve-demo figcaption').textContent = captions[key];
    started = true;
    run();
  };
  const image = document.querySelector('.ve-landscape img');
  const palettes = [...document.querySelectorAll('.ve-palettes button')];
  for (const button of palettes) button.onclick = () => {
    for (const item of palettes) item.setAttribute('aria-pressed',String(button === item));
    image.src = '/templates/vectenvo/' + button.dataset.palette + '.svg';
    image.alt = 'Hajar mountain illustration in the ' + button.textContent + ' palette';
  };
})();
