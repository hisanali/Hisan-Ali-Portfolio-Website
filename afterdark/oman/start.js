const select = s => document.querySelector(s);
const locations = [...document.querySelectorAll('.places button')];
const names = ['Bella Bathwares · Al Ma’bela', 'Al Sawafi · Halban Street', 'Al Rokn · Halban junction', 'Muttrah · Corniche'];
const photos = document.querySelectorAll('#scenery img');
const options = [...document.querySelectorAll('[data-quality]')];
let quality = 'auto', active = 0;
try {
  const stored = localStorage.getItem('darb.quality');
  if (options.some(button => button.dataset.quality === stored)) quality = stored;
  const locationIndex = Number(sessionStorage.getItem('darb.start'));
  if (locations[locationIndex]) active = locationIndex;
} catch {}
function refresh() {
  const link = new URL(locations[active].dataset.href, location.href);
  if (quality !== 'auto') link.searchParams.set('q', quality);
  select('#play').href = link.href;
  select('#location span').textContent = names[active];
  select('#play').setAttribute('aria-label', 'Start exploring ' + names[active]);
  locations.forEach((b, i) => {
    b.setAttribute('aria-pressed', String(i === active));
    photos[i].classList.toggle('active', i === active);
  });
  options.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.quality === quality)));
}
locations.forEach((b, i) => b.addEventListener('click', () => {
  active = i;
  try { sessionStorage.setItem('darb.start', i); } catch {}
  refresh();
}));
options.forEach(b => b.addEventListener('click', () => {
  quality = b.dataset.quality;
  try { localStorage.setItem('darb.quality', quality); } catch {}
  refresh();
  select('#settings').close();
}));
document.querySelectorAll('[data-dialog]').forEach(b => b.addEventListener('click', () => select('#' + b.dataset.dialog).showModal()));
document.addEventListener('keydown', e => {
  if (select('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    const i = (active + (e.key === 'ArrowRight' ? 1 : -1) + locations.length) % locations.length;
    locations[i].click();
    locations[i].focus();
  } else if (e.key === 'Enter' && document.activeElement === document.body) select('#play').click();
});
refresh();
