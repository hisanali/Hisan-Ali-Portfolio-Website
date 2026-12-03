import './styles.css';
import { Game } from './core/game';
import { Hud } from './ui/hud';

const boot = document.getElementById('boot')!;
const play = boot.querySelector<HTMLButtonElement>('.boot-play')!;

async function main() {
  const params = new URLSearchParams(window.location.search);
  let game: Game;
  try {
    game = new Game(document.getElementById('game')!, document.getElementById('float-layer')!);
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
