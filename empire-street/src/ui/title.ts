// The start screen. Three ways into the city, the player's own name and look, the settings, and Maple
// Street, the game this one grew out of. Going in happens on the same page, so the tap that starts the
// game may also start the sound and fill a phone's screen.
import { prefs, setPrefs, type Prefs } from '../core/prefs';
import { BUILD, VERSION } from '../config/version';
import { nameProblem } from '../config/chat';
import { lookPicker, me, setMe } from '../online/me';
import { portraitUrl } from '../online/looks';
import { rideScene, rideWords, tellTales } from './ride';
import { formatCash } from '../config/economy';
import { touchOnly } from './device';

const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  alone: icon('<path d="M4 10.5 5.6 5h12.8L20 10.5M5.5 11v8.5h13V11M9.5 19.5v-5h5v5M4 10.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0z"/>'),
  friends: icon('<path d="M9 11.5a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8zM2.8 19.5c.3-3.6 2.7-5.6 6.2-5.6s5.9 2 6.2 5.6M16.3 5.2a3 3 0 0 1 0 5.8M17.8 14.3c2 .7 3.2 2.4 3.4 5.2"/>'),
  explore: icon('<circle cx="12" cy="12" r="8.6"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4z"/>'),
  gear: icon('<path d="M4 7h9M18 7h2M4 17h2M11 17h9M15.5 9.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM8.5 19.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z"/>'),
  help: icon('<path d="M9 9a3 3 0 1 1 4.6 2.6c-1 .6-1.6 1.2-1.6 2.4M12 17.6v.2"/><circle cx="12" cy="12" r="9"/>'),
};
/** Any saved game, read without waking the game itself. */
function saved(key: string): { cash: number; shops: number; level: number } | undefined {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (!s || !(s.stats?.playTime > 5)) return undefined;
    return { cash: Number(s.cash) || 0, level: Number(s.level) || 1, shops: Object.values(s.sites ?? {}).filter(q => (q as { owned?: boolean }).owned).length };
  } catch { return undefined; }
}
const summary = (s: ReturnType<typeof saved>) => s ? `Level ${s.level} · ${s.shops} ${s.shops === 1 ? 'shop' : 'shops'} · ${formatCash(s.cash)}` : '';

export function showLoading(boot: HTMLElement, text: string) {
  boot.className = 'title going riding';
  boot.innerHTML = `${rideScene()}<div class="t-col"><h1 class="boot-logo"><img src="${import.meta.env.BASE_URL}title/logo.svg" alt="Empire Street"></h1>${rideWords(text)}<p class="boot-hint"></p></div>`;
  tellTales(boot);
}

/** A sheet of paper over the evening street, with a way back. */
function paper(boot: HTMLElement, title: string, body: string) {
  const col = boot.querySelector<HTMLElement>('.t-col')!, logo = col.querySelector('.boot-logo')!;
  boot.classList.add('paper');
  col.replaceChildren(logo);
  col.insertAdjacentHTML('beforeend', `<section class="t-card" aria-label="${title}"><header><button type="button" class="t-back" data-t="home" aria-label="Back">‹</button><h2>${title}</h2></header>${body}</section>`);
  col.querySelector<HTMLElement>('.t-back')!.focus({ preventScroll: true });
  return col.querySelector<HTMLElement>('.t-card')!;
}
/** The name and look, for the title's own card and on the way into the shared city. */
export interface PersonCard { title: string; note: string; button: string; more?: string }
function askWho(boot: HTMLElement, { title, note, button, more = '' }: PersonCard, done: (name: string) => void) {
  const who = me();
  const box = paper(boot, title, `<form class="t-form" autocomplete="off"><div class="t-side"><p>${note}</p><label class="t-field">Your name<input name="who" maxlength="18" placeholder="What should people call you?" autocomplete="nickname" enterkeyhint="go"></label><p class="room-error" role="status"></p><button type="submit" class="t-go">${button}</button>${more}</div>${lookPicker(who.look)}</form>`);
  const form = box.querySelector('form')!, name = form.elements.namedItem('who') as HTMLInputElement, status = form.querySelector<HTMLElement>('[role=status]')!;
  name.value = who.name;
  form.onsubmit = e => {
    e.preventDefault();
    const typed = name.value.trim().replace(/\s+/g, ' '), wrong = nameProblem(typed);
    if (wrong) { status.textContent = wrong; name.focus(); return; }
    setMe(typed, Number((form.elements.namedItem('look') as RadioNodeList).value)); name.blur(); done(typed);
  };
}
/** The same card on its own, for somebody who came straight here without a name. */
export function showPerson(boot: HTMLElement, card: PersonCard) {
  boot.className = 'title';
  return new Promise<void>(done => { askWho(boot, card, () => done()); boot.querySelector<HTMLElement>('.t-back')!.onclick = () => location.assign(location.pathname); });
}

/** `go` is given the address of the way in that was chosen. */
export function showTitle(boot: HTMLElement, go: (search: string) => void) {
  const col = boot.querySelector<HTMLElement>('.t-col')!, logo = col.querySelector('.boot-logo')!;
  boot.className = 'title';
  const start = (search: string) => { boot.removeEventListener('click', click); go(search); };
  const home = () => {
    boot.classList.remove('paper');
    const who = me(), valley = saved('empire-valley-shops');
    const way = (act: string, href: string, mark: string, name: string, note: string) => `<a class="t-way t-${act}" data-t="${act}" href="${href}"><i>${mark}</i><span><b>${name}</b><small>${note}</small></span></a>`;
    col.replaceChildren(logo);
    col.insertAdjacentHTML('beforeend', `<nav class="t-ways" aria-label="Ways to play">
        ${way('explore', '?world=valley&meet', I.explore, 'Explore together', 'Meet people. Every shop is open')}
        ${way('friends', '?world=valley&online', I.friends, 'Play with friends', 'Your own room, with a code')}
        ${way('alone', '?world=valley', I.alone, valley ? 'Continue alone' : 'Play alone', summary(valley) || 'Build your own row of shops')}
      </nav>
      <div class="t-foot"><button type="button" class="t-you" data-t="you"><img src="${portraitUrl(who.look)}" alt=""><span></span></button><button type="button" data-t="settings">${I.gear}<span>Settings</span></button><button type="button" data-t="help">${I.help}<span>Help</span></button></div>
      <p class="t-small"><a class="t-maple" data-t="maple" href="?world=street">Maple Street, the original game</a><span class="boot-version">Version ${VERSION} · build ${BUILD}</span></p>`);
    col.querySelector('.t-you span')!.textContent = who.name || 'Name';
    const maple = saved('empire-street-save'); if (maple) { const a = col.querySelector('.t-maple')!; a.textContent = `Continue on Maple Street · ${summary(maple)}`; a.classList.add('has'); }
  };
  const card = (title: string, body: string) => paper(boot, title, body);
  const person = (title: string, note: string, button: string, more: string, done: (name: string) => void) => askWho(boot, { title, note, button, more }, done);
  const meet = () => person('Explore together', 'A shared city with nothing to run: order an ice cream, take a boat out, ride the train, go up the mountain. Say hello with ready-made phrases.', 'Walk into the city', '<button type="button" class="t-link" data-t="private">Friends only? Make a private city</button>', () => start('?world=valley&meet'));
  const settings = () => {
    const p = { music: true, sfx: true, haptics: true, wide: true, quality: 'auto', view: 'chase', vehicleSpeed: 100, drive: 'wheel', ...prefs() } as Required<Prefs>;
    const flip = (key: 'music' | 'sfx' | 'haptics' | 'wide', name: string, note = '') => `<button type="button" class="t-switch" role="switch" aria-checked="${p[key]}" data-pref="${key}"><span>${name}${note ? `<small>${note}</small>` : ''}</span><i></i></button>`;
    const pick = (key: 'quality' | 'view' | 'vehicleSpeed' | 'drive', name: string, all: [string, string][]) => `<div class="t-pick"><span>${name}</span><div role="group" aria-label="${name}">${all.map(([v, n]) => `<button type="button" data-pref="${key}" data-v="${v}" aria-pressed="${String(p[key]) === v}">${n}</button>`).join('')}</div></div>`;
    card('Settings', `<div class="t-settings"><div>${flip('music', 'Music')}${flip('sfx', 'Sounds')}${flip('haptics', 'Vibration')}${pick('vehicleSpeed', 'Car speed', [['60', 'Slow'], ['80', 'Medium'], ['100', 'Fast']])}${touchOnly() ? pick('drive', 'Car controls', [['wheel', 'Steering wheel'], ['arrows', 'Arrows'], ['stick', 'Thumb drag']]) : ''}</div><div>${touchOnly() ? flip('wide', 'Fill the screen', 'Turns the game sideways, where the phone allows it') : ''}${pick('view', 'Camera', [['chase', 'Behind you'], ['straight', 'From above']])}${pick('quality', 'Picture', [['auto', 'Automatic'], ['low', 'Lighter'], ['high', 'Best']])}</div></div>`);
  };
  const help = () => card('How to play', `<div class="t-help">${touchOnly()
    ? '<p><b>Walk</b> Drag your left thumb anywhere on the left of the screen. Tap <b>Run</b> to go faster, and again to stroll.</p><p><b>Look round</b> Drag on the right. Pinch to come closer.</p><p><b>Drive</b> Turn the wheel on the left, and use the accelerator and brake on the right. Hold the brake once you have stopped to go backwards. Tap the middle of the wheel for the horn. If you like arrows better, choose them in Settings.</p><p><b>Do things</b> One button on the right changes with where you are: drive, sit, order, get on the train.</p><p><b>Everything else</b> is behind the menu, top right.</p>'
    : '<p><b>Walk</b> <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or the arrows, <kbd>Shift</kbd> to run.</p><p><b>Look round</b> Drag with the mouse. <kbd>C</kbd> changes the camera.</p><p><b>Do things</b> <kbd>E</kbd> drives, sits, orders and boards. <kbd>B</kbd> is your bicycle, <kbd>M</kbd> the map.</p><p><b>Talk</b> <kbd>T</kbd> opens the chat when you are with others.</p>'}
    <p><b>Your shops</b> Carry stock from the machine to the counter, serve, and stand on a marked spot to build. Your progress is kept on this device.</p></div>`);
  function click(e: MouseEvent) {
    const at = (e.target as Element).closest<HTMLElement>('[data-t],[data-pref]');
    if (!at || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const key = at.dataset.pref as keyof Prefs | undefined;
    if (key) {
      if (at.dataset.v) { setPrefs({ [key]: key === 'vehicleSpeed' ? Number(at.dataset.v) : at.dataset.v }); at.parentElement!.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === at))); }
      else { const on = at.getAttribute('aria-checked') !== 'true'; at.setAttribute('aria-checked', String(on)); setPrefs({ [key]: on }); }
      return;
    }
    const { t } = at.dataset;
    if (t === 'home') home();
    else if (t === 'explore') meet();
    else if (t === 'private') start('?world=valley&online&explore');
    else if (t === 'friends') start('?world=valley&online');
    else if (t === 'alone') start('?world=valley');
    else if (t === 'maple') start('?world=street');
    else if (t === 'settings') settings();
    else if (t === 'help') help();
    else if (t === 'you') person('You', 'This is how others see you, wherever you play.', 'Save', '', home);
  }
  boot.addEventListener('click', click);
  boot.addEventListener('keydown', e => { if (e.key === 'Escape' && boot.classList.contains('paper')) home(); });
  home();
}
