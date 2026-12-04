import './styles.css';
import { CloudSave } from './core/cloud';
import { Game } from './core/game';
import { loadSave, writeSave } from './core/state';
import { Hud } from './ui/hud';

const boot = document.getElementById('boot')!;
const play = boot.querySelector<HTMLButtonElement>('.boot-play')!;

async function main() {
  const params = new URLSearchParams(window.location.search);
  // If the player's account holds a further-along game than this device (the browser forgot
  // its data, or they last played elsewhere), that one is put in place before anything is built.
  const cloud = new CloudSave();
  if (!params.has('bot')) {
    const newer = await cloud.newerThan(loadSave(), 3500);
    if (newer) writeSave(newer, false);
  }
  let game: Game;
  try {
    game = new Game(document.getElementById('game')!, document.getElementById('float-layer')!, cloud);
  } catch (err) {
    console.error(err);
    play.textContent = 'Unavailable';
    boot.querySelector('.boot-hint')!.insertAdjacentHTML('afterend', '<p class="boot-error">This device could not start 3D graphics (WebGL). Try another browser.</p>');
    return;
  }
  new Hud(game, document.getElementById('ui')!);
  (window as any).__es = game;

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

void main();
