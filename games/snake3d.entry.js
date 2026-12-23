// Snake — Into the Wild. Loaded by the games launcher when Snake opens (see games/launcher.js).
// Source lives in games/snake-wild/. Build only this bundle with:
//   npx esbuild games/snake3d.entry.js --bundle --minify --format=iife --target=es2020 --outfile=games/snake3d.bundle.js
import { Game } from './snake-wild/main.js';

(() => {
  const script = document.currentScript, panel = document.querySelector('[data-game-panel="snake"]'), stage = document.querySelector('[data-game-stage]');
  if (!panel || window.Snake3D) return;
  try { const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) return; probe.getExtension('WEBGL_lose_context')?.loseContext(); } catch { return; } // the 2D game stays in place
  window.dispatchEvent(new CustomEvent('games:pause')); // stop a round already running on the 2D board
  window.Snake3D = { step() {}, crash() {} }; // the 2D game draws through this when present
  const root = document.createElement('div'); root.className = 'wild'; panel.append(root); panel.classList.add('is-wild');
  const score = panel.querySelector('[data-snake-score]'), debug = new URLSearchParams(location.search).has('snakedebug');
  const game = new Game(root, {
    base: new URL('snake-wild/assets/', script?.src || new URL('/games/', location.href)).href, debug,
    visible: () => !panel.hidden && (!stage || stage.classList.contains('is-open')), onScore: (v) => { if (score) score.textContent = v; }
  });
  if (debug) window.SnakeWild = game;
})();
