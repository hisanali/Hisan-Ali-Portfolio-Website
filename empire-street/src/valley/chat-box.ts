// Talking to the people in the same city. Everywhere there are ready-made phrases and emoji to tap;
// among friends who share a room code there is a line to type in as well.
import { ART } from './art';
import { EMOJI, LONGEST, PHRASE_GROUPS, PHRASES } from '../config/chat';

export interface Said { phrase?: number; emoji?: number; text?: string }
export const sayText = (m: Said) => m.phrase !== undefined ? PHRASES[m.phrase] ?? '' : m.emoji !== undefined ? EMOJI[m.emoji] ?? '' : typeof m.text === 'string' ? m.text : '';

const MUTED = 'empire-street-muted';
let list: string[] | undefined;
/** The people this player has muted, by the stand-in the server gives for who they are. */
export function mutes(): string[] {
  if (!list) try { const kept = JSON.parse(localStorage.getItem(MUTED) ?? '[]'); list = Array.isArray(kept) ? kept.filter(t => typeof t === 'string') : []; } catch { list = []; }
  return list!;
}
export function mute(tag: string, on: boolean) {
  list = mutes().filter(t => t !== tag); if (on) list.push(tag); list = list.slice(-300);
  try { localStorage.setItem(MUTED, JSON.stringify(list)); } catch { /* it holds for this visit */ }
}

const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H11l-4.5 3.6V16H4z"/><path d="M8 9.3h8M8 12.3h5"/></svg>';

export class Chat {
  readonly button = document.createElement('button');
  readonly panel = document.createElement('section');
  /** The last few lines, for a moment, while the panel is shut. */
  readonly feed = document.createElement('div');
  private log: HTMLElement; private note: HTMLElement; private shut = 0;

  constructor(readonly typed: boolean, private send: (m: Said) => boolean) {
    const { button, panel, feed } = this;
    button.type = 'button'; button.className = 'chat-open'; button.innerHTML = ICON; button.title = 'Chat (T)'; button.setAttribute('aria-label', 'Chat'); button.setAttribute('aria-expanded', 'false');
    button.onclick = () => this.show(!this.open);
    feed.className = 'chat-feed'; feed.setAttribute('role', 'log'); feed.setAttribute('aria-label', 'What people say');
    panel.className = 'chat'; panel.hidden = true; panel.setAttribute('aria-label', 'Chat');
    panel.innerHTML = `<header><h2>Chat</h2><button type="button" class="chat-close" aria-label="Close">✕</button></header>
      <ol class="chat-log"></ol><div class="chat-empty">${ART.walk}<b>Say hello</b><span>What people say in the city shows up here.</span></div>
      <div class="chat-emoji" role="group" aria-label="Emoji">${EMOJI.map((e, i) => `<button type="button" data-emoji="${i}">${e}</button>`).join('')}</div>
      <div class="chat-tabs" role="tablist">${PHRASE_GROUPS.map(([name], i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${!i}">${name}</button>`).join('')}</div>
      <div class="chat-phrases"></div>
      ${typed ? `<form><input name="text" maxlength="${LONGEST}" placeholder="Say something" aria-label="Your message" autocomplete="off" enterkeyhint="send"><button>Send</button></form>` : ''}
      <p class="chat-note" role="status">${typed ? '' : 'In the public city people talk with ready-made phrases. Open a room of your own to type.'}</p>`;
    this.log = panel.querySelector('.chat-log')!; this.note = panel.querySelector('.chat-note')!;
    const phrases = panel.querySelector<HTMLElement>('.chat-phrases')!, tab = (i: number) => {
      phrases.innerHTML = PHRASE_GROUPS[i][1].map(n => `<button type="button" data-phrase="${n}">${PHRASES[n]}</button>`).join('');
      panel.querySelectorAll('[data-tab]').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    };
    tab(0);
    panel.addEventListener('click', e => {
      const b = (e.target as Element).closest('button'); if (!b) return;
      if (b.dataset.tab) tab(Number(b.dataset.tab));
      else if (b.dataset.phrase || b.dataset.emoji) { if (this.send(b.dataset.phrase ? { phrase: Number(b.dataset.phrase) } : { emoji: Number(b.dataset.emoji) }) && innerHeight < 500) this.show(false); }
      else if (b.classList.contains('chat-close')) this.show(false);
    });
    const form = panel.querySelector('form'); if (form) form.onsubmit = e => {
      e.preventDefault(); const box = form.elements.namedItem('text') as HTMLInputElement, text = box.value.trim();
      if (text && this.send({ text })) box.value = '';
    };
    addEventListener('keydown', e => {
      const typing = e.target instanceof Element && !!e.target.closest('input,textarea,select');
      if (e.key === 'Escape' && this.open) { e.preventDefault(); e.stopImmediatePropagation(); this.show(false); }
      else if (e.key.toLowerCase() === 't' && !typing && !this.open && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !document.querySelector('dialog[open], .sheet.on')) { e.preventDefault(); this.show(true); }
    }, true);
  }
  get open() { return !this.panel.hidden; }
  show(on: boolean) {
    this.panel.hidden = !on; this.button.setAttribute('aria-expanded', String(on)); document.body.classList.toggle('chatting', on);
    if (on) { this.button.classList.remove('new'); this.feed.replaceChildren(); this.log.scrollTop = this.log.scrollHeight; if (matchMedia('(hover: hover)').matches) (this.panel.querySelector<HTMLElement>('input') ?? this.panel.querySelector<HTMLElement>('[data-phrase]'))?.focus(); }
    else (document.activeElement as HTMLElement | null)?.blur();
  }
  add(name: string, text: string, color: string, mine: boolean) {
    const line = document.createElement('li'), who = document.createElement('b'), says = document.createElement('bdi');
    who.textContent = name; who.style.setProperty('--tint', color); says.textContent = text; line.append(who, ' ', says); if (mine) line.className = 'mine';
    const low = this.log.scrollHeight - this.log.scrollTop - this.log.clientHeight < 40;
    this.log.append(line); while (this.log.childElementCount > 60) this.log.firstElementChild!.remove();
    if (low) this.log.scrollTop = this.log.scrollHeight;
    this.tell(typeof line.cloneNode === 'function' ? line.cloneNode(true) as HTMLElement : line, mine);
    this.note.textContent = '';
  }
  /** A line about the city itself, such as somebody arriving. */
  news(text: string) { const line = document.createElement('li'); line.className = 'news'; line.textContent = text; this.log.append(line); this.tell(line.cloneNode(true) as HTMLElement, true); }
  private tell(line: HTMLElement, quiet: boolean) {
    if (this.open) return;
    if (!quiet) this.button.classList.add('new');
    const p = document.createElement('p'); p.className = line.className; p.append(...line.childNodes); this.feed.append(p);
    while (this.feed.childElementCount > 3) this.feed.firstElementChild!.remove();
    setTimeout(() => p.classList.add('gone'), 6500); setTimeout(() => p.remove(), 7000);
  }
  refused(why: string) {
    const text = why === 'pace' ? 'One moment: that was a lot at once.' : 'Several people have reported you, so others will not see your messages for a while.';
    clearTimeout(this.shut); this.note.textContent = text; this.shut = window.setTimeout(() => { this.note.textContent = ''; }, 6000);
    if (!this.open) this.news(text);
  }
}
