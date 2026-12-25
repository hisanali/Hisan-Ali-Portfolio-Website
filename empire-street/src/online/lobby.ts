import { nameProblem } from '../config/chat';
import { PLAYER_CONNECTED } from './session';
import type { Profile } from './looks';
import { lookOf, lookPicker, me, profileOf, setMe } from './me';
import type { Welcome } from './types';

export interface Entry {
  socket: WebSocket;
  code: string;
  welcome: Welcome;
}
/** The room's way of saying there is no place left. */
const CITY_FULL = 4012;
const PREFIX = '/api/empire/rooms';
/** The new city as a business, the new city just to explore, or Maple Street. */
type City = 'valley' | 'meet' | undefined;
/** Where a room is played: the new city's rooms and Maple Street's each open their own game. */
const address = (map: City, code?: string) => location.pathname + (map ? '?world=valley' + (code ? '&room=' + code : '') : code ? '?room=' + code : '');
const pattern = /^[A-HJ-NP-Z2-9]{6}$/;
const cached = (key: string) => {
  try {
    return localStorage.getItem('es-online-' + key) || '';
  } catch {
    return '';
  }
};
const remember = (key: string, value: string) => {
  try {
    localStorage.setItem('es-online-' + key, value);
  } catch {
    /* room is still accessible by code */
  }
};
let visitToken = '';
function sessionValue(key: string, value?: string) {
  try {
    if (value !== undefined) sessionStorage.setItem(key, value);
    return sessionStorage.getItem(key) || '';
  } catch {
    return '';
  }
}
export function identity() {
  visitToken = cached('player') || sessionValue('es-visitor') || visitToken;
  if (!visitToken) {
    visitToken = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .replace(/^(........)(....)(....)(....)(............)$/, '$1-$2-$3-$4-$5');
    remember('player', visitToken);
    sessionValue('es-visitor', visitToken);
  }
  return visitToken;
}
export function resumeRoom(code: string) {
  sessionValue('es-reconnect', code);
  location.reload();
}
export function returnToLobby(code: string, map?: City) {
  sessionValue('es-reconnect', '');
  sessionValue('es-moved', code);
  location.replace(address(map, encodeURIComponent(code)));
}

/** True once after the page restarted itself to come back to this room. */
export function resuming(code: string) { const back = sessionValue('es-reconnect') === code; if (back) sessionValue('es-reconnect', ''); return back; }

export class PlayerConnected extends Error {}
export class CityFull extends Error {}

export function connect(code: string, profile: Profile, resume: boolean, takeover: boolean, map: City): Promise<Entry> {
  const token = identity();
  return new Promise((resolve, reject) => {
    const open = /^public-(\d+)$/.exec(code);
    const url = new URL(open ? '/api/empire/city/' + open[1] : PREFIX + '/' + code, location.href);
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socket = new WebSocket(url);
    const timeout = setTimeout(() => {
      socket.close();
      reject(Error('The room took too long to answer. Try again.'));
    }, 15000);
    socket.onopen = () => socket.send(JSON.stringify({ type: 'hello', protocol: 1, token, profile, resume, takeover, ...(map ? { map, foodPass: true } : {
      derby:true, airportTerrace:true, sunprint: true, boating:true, kiteMeadow:true, glassworks:true, glassSales:true, railway: true, foodPass: true, bikeSeats: true, homeCars: true, houseBays: true }) }));
    socket.onclose = (e) => {
      clearTimeout(timeout);
      if (e.code === PLAYER_CONNECTED) reject(new PlayerConnected());
      else if (e.code === CITY_FULL) reject(new CityFull('This city is full just now. Try again in a minute.'));
      else reject(Error(e.reason || 'Could not reach the room. Check your connection and try again.'));
    };
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type !== 'welcome') return;
      clearTimeout(timeout);
      resolve({ code, socket, welcome: data });
    };
  });
}
/** `ready` is waited for before the room is joined: once joined, the game has to start at once. */
export async function enterOnline(boot: HTMLElement, start: (entry: Entry) => void | Promise<void>, map?: City, ready?: () => Promise<unknown>, back?: () => void) {
  const invite = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  const lastRoom = map ? 'valley-room' : 'room', last = cached(lastRoom);
  // Whoever was in this room before comes back as the same person; anybody else as they are on the start screen.
  let who = me();
  try { const kept = JSON.parse(cached('profile-' + (invite || last))) as Profile; if (kept.name) who = { name: kept.name, look: lookOf(kept) ?? who.look }; } catch { /* a first visit */ }
  /** A private city to walk about in, with no business to run. */
  const explore = !!map && new URLSearchParams(location.search).has('explore');
  let joining = !!invite || (!!last && !explore);
  const maple = !map, note = explore ? 'Up to twenty friends, with typed chat. Every shop is open and nobody runs a business.' : maple ? 'Run Maple Street together, up to six of you. The same code brings you back.' : 'Build and run the shops together, up to six of you. The same code brings you back.';
  boot.className = 'title paper online-lobby';
  boot.innerHTML = `<div class="t-scene"></div><div class="t-col"><main class="t-card room-card">
    <header class="room-heading"><a class="t-back" href="${location.pathname}" aria-label="Back to the start">‹</a><h2>${explore ? 'Your own city' : 'Play with friends'}</h2></header>
    <form class="t-form"><div class="t-side">
      <div class="room-modes" role="group" aria-label="Create or join"><button type="button" data-mode="create">New room</button><button type="button" data-mode="join">I have a code</button></div>
      <p class="room-note">${note}</p>
      <label class="t-field code-field">Room code<input name="code" placeholder="ABC234" maxlength="6" autocapitalize="characters" autocomplete="off" spellcheck="false"></label>
      <label class="t-field">Your name<input name="name" maxlength="18" required placeholder="What should people call you?" autocomplete="nickname"></label>
      <p class="room-error" role="status"></p><button type="submit" class="t-go room-go"></button></div>
      ${lookPicker(who.look)}
    </form></main></div>`;
  const form = boot.querySelector('form')!;
  const code = form.elements.namedItem('code') as HTMLInputElement;
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  name.value = who.name;
  code.value = invite || last;
  let moveRoom = '';
  const setMode = (join: boolean) => {
    joining = join;
    moveRoom = '';
    code.required = joining;
    code.disabled = !joining;
    form.querySelector<HTMLElement>('.code-field')!.hidden = !joining; form.querySelector<HTMLElement>('.room-note')!.hidden = joining;
    form
      .querySelectorAll<HTMLButtonElement>('[data-mode]')
      .forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.mode === 'join') === joining)));
    submit.textContent = joining ? 'Enter room' : 'Create and enter';
    status.textContent = '';
  };
  form
    .querySelectorAll<HTMLButtonElement>('[data-mode]')
    .forEach((b) => (b.onclick = () => setMode(b.dataset.mode === 'join')));
  code.oninput = () => {
    code.value = code.value.toUpperCase().replace(/\s/g, '');
    if (moveRoom) setMode(joining);
  };
  setMode(joining);
  if (invite && sessionValue('es-moved') === invite) {
    sessionValue('es-moved', '');
    status.textContent = 'You continued playing in another window.';
  }
  const join = async (resume = false) => {
    if (submit.disabled) return;
    const look = Number((form.elements.namedItem('look') as RadioNodeList).value), profile = profileOf(name.value.trim().replace(/\s+/g, ' '), look);
    const wrong = nameProblem(profile.name);
    if (wrong) {
      status.textContent = wrong;
      name.focus();
      return;
    }
    if (joining && !pattern.test(code.value)) {
      status.textContent = 'Enter the six-character room code.';
      code.focus();
      return;
    }
    const making = !joining, takeover = !resume && joining && moveRoom === code.value;
    submit.disabled = true;
    code.readOnly = true;
    status.textContent = map ? 'Building the city…' : 'Opening your street…';
    try {
      const res = joining
        ? await fetch(PREFIX + '/' + code.value, { cache: 'no-store' })
        : await fetch(PREFIX + (map ? '?map=' + (explore ? 'meet' : 'valley') : ''), { method: 'POST' });
      if (!res.ok)
        throw Error(
          res.status === 404 && joining
            ? 'Room not found. Check the six characters.'
            : 'Could not reach the room service. Try again.',
        );
      const found = await res.json();
      if (!joining) {
        code.value = found.code;
        setMode(true);
      } else if (found.map !== map && !(map && found.map === 'meet')) {
        // A friend's code can be for the other city. Go in there instead.
        status.textContent = map ? 'That room is on Maple Street. Opening it…' : 'That room is in the new city. Opening it…';
        setMe(profile.name, look);
        remember('profile-' + code.value, JSON.stringify(profile));
        sessionValue('es-enter', code.value);
        location.assign(address(found.map === 'valley' || found.map === 'meet' ? 'valley' : undefined, code.value));
        return;
      }
      await ready?.();
      setMe(profile.name, look);
      const entry = await connect(code.value, profile, resume, takeover, map && (explore && making ? 'meet' : found.map ?? map));
      remember('profile-' + entry.code, JSON.stringify(profile));
      remember(lastRoom, entry.code);
      history.replaceState(null, '', address(map, entry.code));
      try {
        await start(entry);
      } catch (error) {
        entry.socket.close(1000, 'Could not start game');
        throw error;
      }
    } catch (e) {
      back?.();
      if (e instanceof PlayerConnected) {
        moveRoom = code.value;
        submit.textContent = 'Continue here';
        status.textContent = 'You are still playing on another screen. Continue here to play on this one instead.';
      } else status.textContent = e instanceof Error ? e.message : 'Could not open the room.';
      code.readOnly = false;
      submit.disabled = false;
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    void join();
  };
  if (invite && sessionValue('es-reconnect') === invite) {
    sessionValue('es-reconnect', '');
    await join(true);
  } else if (invite && sessionValue('es-enter') === invite) {
    // Sent over from the other city, where the name and the outfit were already chosen.
    sessionValue('es-enter', '');
    await join();
  }
}
