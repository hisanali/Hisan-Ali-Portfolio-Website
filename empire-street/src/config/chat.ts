// What people can say to each other, and what they can't. Used by the game and by the room service, so
// both hold to the same list and the same filter.

/** Ready-made phrases: the only words that travel in the public city. The order is what is sent: only add. */
export const PHRASES = [
  'Hi!', 'Hello, neighbour', 'How are you?', 'I like your look', 'Follow me', 'Wait for me', 'Where are you?', 'I am over here',
  'Let\'s get ice cream', 'Let\'s get a burger', 'Coffee?', 'Let\'s go to the beach', 'Fancy a swim?', 'Let\'s go up the mountain', 'Want a lift?', 'Hop in!',
  'Race you there', 'Shall we take the train?', 'Meet me at the fountain', 'Let\'s watch the sunset', 'It is so pretty here', 'Yes!', 'No, thank you', 'Good idea',
  'Thank you', 'Sorry!', 'Well done!', 'Ha ha!', 'Be right back', 'I have to go', 'Nice to meet you', 'See you soon!',
] as const;
/** How the list is laid out in the chat. */
export const PHRASE_GROUPS: [string, number[]][] = [
  ['Hello', [0, 1, 2, 3, 30, 31, 29, 28]],
  ['Come along', [4, 5, 6, 7, 14, 15, 16, 18]],
  ['Ideas', [8, 9, 10, 11, 12, 13, 17, 19]],
  ['Replies', [21, 22, 23, 24, 25, 26, 27, 20]],
];
/** Pictures that travel on their own. The order is what is sent: only add. */
export const EMOJI = ['😀', '😂', '🥰', '😎', '😮', '🤔', '👍', '👏', '🎉', '❤️', '🌅', '🍦', '☕', '🍔', '🏖️', '🚲', '🚗', '✈️'] as const;
export const LONGEST = 120;
/** At most this many messages in this many milliseconds, for each person. */
export const PACE = { messages: 5, within: 10_000 };

// Kept out of plain sight, not secret: the words are stored turned by thirteen letters.
const turn = (s: string) => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97));
/** Refused wherever they turn up, even inside a longer word. */
const ANYWHERE = turn('shpx avttre avttn snttbg phag jurryl_ jungfncc juber jbaxre xvxr_ ergneq cbeau chffl zbgures snpxbss ovgpu nffubyr onfgneq qvpxurnq fyhgg shpxre crqb_ uvgyre jnaxre obyybpxf fuvg cravf intvan encvfg fcnfgvp genaal').split(' ').map(w => w.replace(/_/g, ''));
/** Refused only as a word of their own, because they are part of ordinary words and names. */
const ALONE = new Set(turn('nff nany nahf nefr phz pbpx pbba penc qvpx qlxr snt tbbx ubzb xvxr xxx anmv avt cnxv cvff cbea encr frk frkl fyhg fcvp gvg gvgf gheq shx shxf shxre shxvat gjng jnax gbffre ubeal ahqr ahqrf xvyy fhvpvqr xlf').split(' '));
/** Ordinary words and names that happen to contain one of those. */
const FINE = /scunthorpe|shii?take|snigger|matsushita|kinoshita|yamashita|mishit|therapist|snigg/g;
const LOOKALIKE: Record<string, string> = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '!': 'i', '|': 'i', '€': 'e', '£': 'l' };

/** Letters only, with stand-ins put back: “5h!t” and “ｓｈｉｔ” read the same. Also says where each came from. */
function plain(text: string) {
  let out = ''; const from: number[] = [];
  for (let i = 0; i < text.length; i++) for (const ch of text[i].normalize('NFKD').toLowerCase()) {
    if (/\p{M}/u.test(ch)) continue;
    const c = LOOKALIKE[ch] ?? ch;
    out += c; from.push(i);
  }
  return { out, from };
}
/** The parts of a text that are not fit to be shown, as start and end positions. */
export function rude(text: string): [number, number][] {
  const { out, from } = plain(text), hits: [number, number][] = [];
  for (const m of out.matchAll(/\p{L}+/gu)) {
    const word = m[0], short = word.replace(/(.)\1+/gu, '$1');
    if (ALONE.has(word) || ALONE.has(short)) hits.push([from[m.index], from[m.index + word.length - 1] + 1]);
  }
  // Letters spread out with dots, dashes or spaces are read together, single letters only.
  const spare = [...out.matchAll(FINE)].map(m => [m.index, m.index + m[0].length]);
  const letters: number[] = []; let run = '';
  for (let i = 0; i < out.length; i++) if (/\p{L}/u.test(out[i]) && out[i] !== run[run.length - 1]) { run += out[i]; letters.push(i); }
  for (const word of ANYWHERE) {
    const lean = word.replace(/(.)\1+/g, '$1');
    for (let at = run.indexOf(lean); at >= 0; at = run.indexOf(lean, at + 1)) {
      const a = letters[at], b = letters[at + lean.length - 1], span = out.slice(a, b + 1);
      // Across word breaks it only counts when it is spelt out letter by letter.
      if (/\s/.test(span) && span.split(/\s+/).some(p => p.replace(/[^\p{L}]/gu, '').length > 1)) continue;
      if (spare.some(([x, y]) => a >= x && b < y)) continue;
      hits.push([from[a], from[b] + 1]);
    }
  }
  return hits;
}
/** Links, addresses and long numbers: nobody should be handing those out here. */
const PRIVATE = /(?:https?:\/\/|www\.)\S+|\S+@\S+\.\S+|\b[\w-]+\.(?:com|net|org|io|gg|me|co|uk|tv|xyz|app|link)\b\S*|\+?\d(?:[\s().-]?\d){6,}/gi;
/** The text as others see it: tidied, cut to length, with anything unfit starred out. Empty when nothing is left. */
export function cleanText(text: unknown): string {
  if (typeof text !== 'string') return '';
  let s = text.replace(/[\p{Cf}\p{Co}\p{Cn}]/gu, '').replace(/\p{Cc}/gu, ' ').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trim();
  s = [...s].slice(0, LONGEST).join('');
  s = s.replace(PRIVATE, m => '•'.repeat(Math.min(6, m.length)));
  const chars = [...s].length === s.length ? [...s] : s.split('');
  for (const [a, b] of rude(s)) for (let i = a; i < b; i++) if (chars[i] !== ' ') chars[i] = '•';
  return chars.join('').trim();
}
/** What is wrong with a name, in words for the person typing it; empty when it is fine. */
export function nameProblem(name: string): string {
  if (!name) return 'Type a name first.';
  if (!/\p{L}|\p{N}/u.test(name)) return 'Use a letter or a number in your name.';
  if (rude(name).length) return 'Please choose a different name.';
  if (new RegExp(PRIVATE.source, 'i').test(name)) return 'Leave out links and phone numbers.';
  return '';
}
/** A name the service will pass on: what was asked for, or a plain one in its place. */
export const cleanName = (name: string, number: number) => nameProblem(name) ? `Guest ${number}` : name;
