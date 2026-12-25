// The way into the city people explore together: find one with room in it and walk in.
import type { PersonCard } from '../ui/title';
import { nameProblem } from '../config/chat';
import { goWide } from '../ui/device';
import { showLoading, showPerson } from '../ui/title';
import { CityFull, connect, type Entry, PlayerConnected, resuming } from './lobby';
import { me, profileOf } from './me';

/** Public cities are numbered; to the rest of the game each is a room with this for a code. */
export const cityCode = (n: number) => 'public-' + n;

export async function findCity(resume: boolean, takeover: boolean): Promise<Entry> {
  const { name, look } = me(), profile = profileOf(name, look);
  for (let after = 0, tries = 0; tries < 6; tries++) {
    const res = await fetch('/api/empire/city' + (after ? '?after=' + after : ''), { cache: 'no-store' }).catch(() => undefined);
    if (!res) throw Error('The shared city can\'t be reached. Check your connection and try again.');
    const found = await res.json().catch(() => ({}));
    if (!res.ok || !Number.isInteger(found.city)) throw Error(found.error ?? 'The shared city is not answering. Try again in a minute.');
    try { return await connect(cityCode(found.city), profile, resume, takeover, 'meet'); }
    catch (e) { if (!(e instanceof CityFull)) throw e; after = found.city; }
  }
  throw Error('Every city is filling up just now. Try again in a minute.');
}

/** Walk into the shared city, asking for a name first if there is none yet. */
export async function openCity(boot: HTMLElement, start: (entry: Entry) => Promise<void>, ready: () => Promise<unknown>) {
  const card: PersonCard = { title: 'Explore together', note: 'A shared city with nothing to run. Choose the name and the look others will see.', button: 'Walk into the city' };
  if (nameProblem(me().name)) await showPerson(boot, card).then(goWide);
  for (let takeover = false, resume = resuming('public');;) {
    showLoading(boot, 'Walking into the city…');
    let entry: Entry;
    // Once in the city the game has to start at once, so everything is made ready first.
    await ready();
    try { entry = await findCity(resume, takeover); }
    catch (e) {
      resume = false; takeover = e instanceof PlayerConnected;
      await ask(boot, takeover ? 'You are already in the city in another window.' : (e as Error).message, takeover ? 'Continue here' : 'Try again');
      continue;
    }
    try { await start(entry); } catch (e) { entry.socket.close(1000, 'Could not start game'); throw e; }
    return;
  }
}
/** Something is in the way: say what, and wait for the button. */
function ask(boot: HTMLElement, why: string, button: string) {
  return new Promise<void>(done => {
    boot.querySelector<HTMLElement>('.boot-play')!.textContent = 'Not in the city yet';
    const box = document.createElement('div'), text = document.createElement('p'), go = document.createElement('button'), back = document.createElement('a');
    box.className = 't-ask'; text.className = 'boot-error'; text.setAttribute('role', 'alert'); text.textContent = why;
    go.type = 'button'; go.className = 't-go'; go.textContent = button; go.onclick = () => done(); back.href = location.pathname; back.textContent = 'Back to the start';
    box.append(text, go, back); boot.querySelector('.boot-hint')!.after(box); go.focus({ preventScroll: true });
  });
}
