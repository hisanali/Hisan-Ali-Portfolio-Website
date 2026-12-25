// What people watch while the city opens: a night bus going through it, with them on the top deck. All the
// movement is CSS that the graphics side carries on with by itself, so it stays smooth however busy the page is.

import { portraitUrl } from '../online/looks';
import { me } from '../online/me';

const base = import.meta.env.BASE_URL;
/** What is being done, by how far along it is, and a word about the place. */
const STAGES: [number, string][] = [[0, 'Laying the streets'], [0.12, 'Paving the squares'], [0.3, 'Putting up the houses'], [0.55, 'Planting the trees'], [0.8, 'Opening the shops'], [0.9, 'Lighting the lamps'], [1, 'Here we are']];
const LINES = [
  'The number 3 goes all the way down to the sea.', 'Somebody on Baker Lane is already up, making bread.', 'You can swim off the beach. Walk in until it lifts you.',
  'The path behind the waterfall climbs to the best view there is.', 'Benches are for sitting on. Stay as long as you like.', 'The café by the river keeps its lights on late.',
  'Wave to a friend and they can wave back.', 'There is a plane at the airport, and it does take off.', 'No hurry. The city waits for you.',
];

const riders = () => {
  const mine = me().look, other = mine === 13 ? 10 : 13;
  return `<img class="r-other" src="${portraitUrl(other)}" alt=""><img class="r-you" src="${portraitUrl(mine)}" alt="">`;
};
/** The scene itself, in place of the picture on the start screen. */
export function rideScene() {
  return `<div class="ride" aria-hidden="true"><div class="r-stars"></div><i class="r-moon"></i><div class="r-lanterns">${'<i></i>'.repeat(6)}</div>
    <div class="r-hills"></div><div class="r-street"></div>
    <div class="r-bus"><div class="r-sway"><i class="r-beam"></i>${riders()}<img class="r-body" src="${base}ride/bus.webp" alt=""><i class="r-wheel"></i><i class="r-wheel r-front"></i></div></div>
    <div class="r-hedge"></div><div class="r-shade"></div></div>`;
}
export const rideWords = (text: string) => `<p class="boot-play" role="status">${text}</p><div class="r-line" aria-hidden="true"><b></b>${'<i></i>'.repeat(STAGES.length)}</div><p class="r-tale">${pick()}</p>`;

let last = Math.floor(Math.random() * LINES.length);
const pick = () => LINES[last = (last + 1) % LINES.length];
let telling = 0;
/** Tell another little thing now and then for as long as the ride is on the screen. */
export function tellTales(boot: HTMLElement) {
  clearInterval(telling);
  telling = window.setInterval(() => {
    const tale = boot.querySelector<HTMLElement>('.r-tale');
    if (!tale || !boot.isConnected) { clearInterval(telling); return; }
    tale.classList.add('gone'); setTimeout(() => { tale.textContent = pick(); tale.classList.remove('gone'); }, 450);
  }, 5200);
}
/** How far along it is, 0 to 1: the bus line fills in, a stop at a time. */
export function rideTo(boot: HTMLElement, share: number) {
  const line = boot.querySelector<HTMLElement>('.r-line'), words = boot.querySelector('.boot-play'); if (!line || !words) return;
  line.querySelector<HTMLElement>('b')!.style.transform = `scaleX(${share.toFixed(3)})`;
  const at = STAGES.filter(([from]) => share >= from).length - 1;
  line.querySelectorAll('i').forEach((stop, i) => stop.classList.toggle('on', share >= i / (STAGES.length - 1) - 0.001));
  if (words.textContent !== STAGES[at][1]) words.textContent = STAGES[at][1];
}
/** Fetch the pictures before they are wanted. */
export function packRide() { for (const name of ['street', 'hills', 'bus', 'hedge']) new Image().src = `${base}ride/${name}.webp`; }
/** Laid over a form that may be wanted again, if the room turns out to be full. */
export function rideOver(boot: HTMLElement, text: string) {
  const box = document.createElement('div'); box.className = 'ride-over title going';
  box.innerHTML = `${rideScene()}<div class="t-col"><h1 class="boot-logo"><img src="${base}title/logo.svg" alt="Empire Street"></h1>${rideWords(text)}</div>`;
  boot.append(box); tellTales(box);
  return { to: (share: number) => rideTo(box, share), end: () => box.remove() };
}
