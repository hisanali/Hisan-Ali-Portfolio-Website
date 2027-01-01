// Lets node read the game the way build.mjs builds a second place: `./x.js` means src/<place>/x.js when there is one. Call before importing anything from src/.
import { registerHooks } from 'node:module'; import { existsSync } from 'node:fs';
export function overlay(name) {
  const src = new URL('../src/', import.meta.url).href, own = src + name + '/';
  registerHooks({ resolve(spec, ctx, next) { const m = /^\.\/([\w.-]+\.js)$/.exec(spec), p = ctx.parentURL || ''; if (m && p.startsWith(src)) { for (const base of [own, src]) if (existsSync(new URL(base + m[1]))) return { url: base + m[1], shortCircuit: true, format: 'module' }; } return next(spec, ctx); } });
}
