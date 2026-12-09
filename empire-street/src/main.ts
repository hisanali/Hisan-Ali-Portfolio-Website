import './styles.css';
import './online/style.css';
import { fitInstalledViewport } from './ui/viewport';
import {enterOnline} from './online/lobby';
import {OnlineRoom} from './online/room';
import { BUILD, VERSION } from './config/version';
import { CloudSave } from './core/cloud';
import { Game } from './core/game';
import { freshSave, loadStored, migrate, writeSave } from './core/state';
import { Hud } from './ui/hud';

const boot = document.getElementById('boot')!;
const play = boot.querySelector<HTMLButtonElement>('.boot-play')!;
const hint = boot.querySelector<HTMLElement>('.boot-hint')!;
boot.querySelector<HTMLElement>('.boot-version')!.textContent = `Version ${VERSION} · build ${BUILD}`;

/** How long to wait for the player's account before starting with what this device has. */
const WAIT_WITH_SAVE = 5_000;
/** With nothing on this device there is nothing to play meanwhile, and a lot to lose by not waiting. */
const WAIT_WITHOUT_SAVE = 20_000;
/** Longer still when the page has just restarted to load the account's game and still has none. */
const WAIT_AFTER_SWITCH = 60_000;
/** Set on the window by Game.switchTo, so it survives the restart even where storage does not. */
const SWITCHED = 'empire-street-switch';

async function main() {
  const params = new URLSearchParams(window.location.search);
  if (params.has('online') || params.has('room')) {
    await enterOnline(boot, entry => {
      const room = new OnlineRoom(entry);
      const save = entry.welcome.world ? migrate(entry.welcome.world) : freshSave();
      const game = new Game(document.getElementById('game')!,document.getElementById('float-layer')!,null,save,room);
      new Hud(game,document.getElementById('ui')!);
      room.mount();
      (window as any).__es = game;
      game.audio.unlock();
      boot.remove();
      game.start();
    });
    return;
  }
  // The player's account may hold their game when this device does not (the browser or app
  // forgot its data, or they last played elsewhere), so it is asked before anything is built.
  const cloud = new CloudSave();
  const stored = loadStored();
  let save = stored ?? freshSave();
  let fromAccount = false;
  let late = false;
  if (!params.has('bot')) {
    const slow = setTimeout(() => { play.textContent = 'Finding your saved game…'; }, 700);
    const switched = window.name === SWITCHED;
    if (switched) window.name = '';
    late = !(await cloud.answered(stored ? WAIT_WITH_SAVE : switched ? WAIT_AFTER_SWITCH : WAIT_WITHOUT_SAVE));
    clearTimeout(slow);
    const mine = late ? null : cloud.settle(save);
    if (mine) {
      save = mine;
      fromAccount = true;
      writeSave(save, false);
    }
  }
  let game: Game;
  try {
    game = new Game(document.getElementById('game')!, document.getElementById('float-layer')!, cloud, save);
  } catch (err) {
    console.error(err);
    play.textContent = 'Unavailable';
    boot.querySelector('.boot-hint')!.insertAdjacentHTML('afterend', '<p class="boot-error">This device could not start 3D graphics (WebGL). Try another browser.</p>');
    return;
  }
  new Hud(game, document.getElementById('ui')!);
  (window as any).__es = game;
  // An answer that comes after play has begun is still acted on: an untouched game gives way
  // to the account's one, and two real games are put to the player.
  if (late) cloud.whenAnswered(() => game.syncWithAccount());
  if (fromAccount) hint.textContent = 'Welcome back. Your saved game was loaded from your account.';

  const begin = () => {
    game.audio.unlock();
    boot.classList.add('out');
    setTimeout(() => boot.remove(), 400);
    game.start();
  };
  play.disabled = false;
  play.textContent = game.save.stats.playTime > 5 ? 'Continue' : 'Play';
  play.addEventListener('click', begin, { once: true });

  if (params.has('bot')) {
    const { installBot } = await import('./debug/bot');
    installBot(game);
    game.timeScale = Number(params.get('speed') ?? 1) || 1;
    begin();
  }

  // Installable/offline support. Skipped for the single-file build (no manifest) and wherever
  // the host frame forbids service workers.
  try {
    if (document.querySelector('link[rel="manifest"]') && window.location.protocol === 'https:' && !params.has('bot') && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline play is optional */ });
    }
  } catch { /* offline play is optional */ }
}

fitInstalledViewport();
void main();
