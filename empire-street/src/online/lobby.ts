import { PLAYER_CONNECTED } from './session';
import { OUTFITS, cast, cityCharacters, DEFAULT_CHARACTER, portraitUrl, type Profile, type Outfit } from './avatar';
import type { Welcome } from './types';

export interface Entry {
  socket: WebSocket;
  code: string;
  welcome: Welcome;
}
const PREFIX = '/api/empire/rooms';
type City = 'valley' | undefined;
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
function identity() {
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

class PlayerConnected extends Error {}

function connect(code: string, profile: Profile, resume: boolean, takeover: boolean, map: City): Promise<Entry> {
  const token = identity();
  return new Promise((resolve, reject) => {
    const url = new URL(PREFIX + '/' + code, location.href);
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
export async function enterOnline(boot: HTMLElement, start: (entry: Entry) => void, map?: City, ready?: Promise<unknown>) {
  const invite = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  const lastRoom = map ? 'valley-room' : 'room', last = cached(lastRoom);
  let prior: Partial<Profile> = {};
  try {
    prior = JSON.parse(cached('profile-' + (invite || last)) || cached('profile') || '{}');
  } catch {
    /* first visit */
  }
  let joining = !!(invite || last);
  let gender = prior.gender ?? 'male';
  const savedOutfit = prior.outfit && Object.prototype.hasOwnProperty.call(OUTFITS,prior.outfit) ? prior.outfit : undefined;
  let character = prior.character!==undefined && cityCharacters.includes(prior.character)
    ? prior.character : savedOutfit ? undefined : DEFAULT_CHARACTER;
  // The room protocol requires a base outfit even with a city character selected.
  let outfit: Outfit = savedOutfit ?? 'courier';
  boot.className = 'online-lobby';
  boot.innerHTML = `<main class="room-card">
    <div class="room-heading"><a href="${address(map)}" aria-label="${map ? 'Back to the new city' : 'Back to title'}">‹</a><span>Empire Street</span></div>
    <h1>Play online</h1><p>${map ? 'Explore the new city and run its shops with up to five friends. Come back with the same room code.' : 'Run a street with your friends. Come back with the same room code.'}</p>
    <form><div class="room-modes"><button type="button" data-mode="create">Create room</button><button type="button" data-mode="join">Join room</button></div>
      <label class="room-field code-field">Room code<input name="code" placeholder="ABC234" maxlength="6" autocapitalize="characters" autocomplete="off" spellcheck="false"></label>
      <label class="room-field">Your name<input name="name" maxlength="18" required placeholder="Your display name" autocomplete="nickname"></label>
      <fieldset><legend>City characters</legend><div class="outfits city-cast">${cityCharacters.map(i=>`<label style="--paper:#ece8df;--accent:#326b60"><input type="radio" name="outfit" value="${i}"><span><img alt="" src="${portraitUrl(i)}"><b>${cast[i].label}</b></span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Custom character</legend><div class="gender-options"><label><input type="radio" name="gender" value="male" required><span>Male</span></label><label><input type="radio" name="gender" value="female"><span>Female</span></label></div></fieldset>
      <fieldset><legend>Outfit</legend><div class="outfits">${(Object.keys(OUTFITS) as Outfit[]).map((id) => `<label style="--paper:${OUTFITS[id].paper};--accent:${OUTFITS[id].color}"><input type="radio" name="outfit" value="${id}" required><span><img alt=""><b>${OUTFITS[id].name}</b></span></label>`).join('')}</div></fieldset>
      <div class="room-error" role="status"></div><button type="submit" class="room-go"></button>
    </form></main>`;
  const form = boot.querySelector('form')!;
  const code = form.elements.namedItem('code') as HTMLInputElement;
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  name.value = prior.name || '';
  code.value = invite || last;
  let moveRoom = '';
  const setMode = (join: boolean) => {
    joining = join;
    moveRoom = '';
    code.required = joining;
    code.disabled = !joining;
    form.querySelector<HTMLElement>('.code-field')!.hidden = !joining;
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
  const pictures = () => {
    form.querySelectorAll<HTMLImageElement>('.outfits:not(.city-cast) img').forEach((img,i)=>{
      img.src=portraitUrl(i*2+(gender==='female'?1:0));
    });
  };
  form.querySelectorAll<HTMLInputElement>('[name=gender]').forEach((b) => {
    b.checked = b.value === gender;
    b.onchange = () => {
      gender = b.value as Profile['gender'];
      if(character!==undefined)form.querySelector<HTMLInputElement>('[name=outfit][value="'+outfit+'"]')?.click();
      pictures();
    };
  });
  form.querySelectorAll<HTMLInputElement>('[name=outfit]').forEach((b) => {
    b.checked = b.value === (character===undefined?outfit:String(character));
    b.onchange = () => {
      if(b.value in OUTFITS){
        outfit=b.value as Outfit;
        character=undefined;
      }else{
        character=Number(b.value);
      }
    };
  });
  pictures();
  const join = async (resume = false) => {
    if (submit.disabled || !gender) return;
    const profile = { name: name.value.trim(), gender, outfit, character };
    if (!profile.name) {
      status.textContent = 'Enter a name for your player.';
      name.focus();
      return;
    }
    if (joining && !pattern.test(code.value)) {
      status.textContent = 'Enter the six-character room code.';
      code.focus();
      return;
    }
    const takeover = !resume && joining && moveRoom === code.value;
    submit.disabled = true;
    code.readOnly = true;
    status.textContent = map ? 'Building the city…' : 'Opening your street…';
    try {
      const res = joining
        ? await fetch(PREFIX + '/' + code.value, { cache: 'no-store' })
        : await fetch(PREFIX + (map ? '?map=valley' : ''), { method: 'POST' });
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
      } else if (found.map !== map) {
        // A friend's code can be for the other city. Go in there instead.
        status.textContent = map ? 'That room is on Maple Street. Opening it…' : 'That room is in the new city. Opening it…';
        remember('profile', JSON.stringify(profile));
        remember('profile-' + code.value, JSON.stringify(profile));
        sessionValue('es-enter', code.value);
        location.assign(address(found.map === 'valley' ? 'valley' : undefined, code.value));
        return;
      }
      await ready;
      remember('profile', JSON.stringify(profile));
      const entry = await connect(code.value, profile, resume, takeover, map);
      remember('profile-' + entry.code, JSON.stringify(profile));
      remember(lastRoom, entry.code);
      history.replaceState(null, '', address(map, entry.code));
      try {
        start(entry);
      } catch (error) {
        entry.socket.close(1000, 'Could not start game');
        throw error;
      }
    } catch (e) {
      if (e instanceof PlayerConnected) {
        moveRoom = code.value;
        submit.textContent = 'Continue here';
        status.textContent = 'Your previous session is still connected. Continue here to use this player on this screen.';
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
