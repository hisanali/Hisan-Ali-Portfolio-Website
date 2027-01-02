/* The one list of games and 3D worlds.
   The Play hub, its filter counts and every published game count are generated from
   this file through <!--play:*--> comment pairs, so they cannot drift apart.
   To add a game: add it here, then run `node scripts/generate-static-site.mjs`. */

type Big = {
  href: string;
  name: string;
  kind: string;
  text: string;
  group: 'drive' | 'story' | 'build' | 'match' | 'world';
  img: string;
  w: number;
  h: number;
  tags: string[];
  tone: string;
};
type Quick = {
  key: string;
  name: string;
  kind: string;
  text: string;
  category: 'strategy' | 'arcade' | 'focus' | 'creative';
  online: boolean;
  cover: string;
  tone: string;
};

/* 3D games that open on their own page */
export const bigGames: Big[] = [
  { href: '/over-oman/', name: 'Over Oman', kind: 'Flight simulator', text: 'Fly a jet over the fjords of Musandam and the peaks of Jebel Shams, mapped from satellite imagery.', group: 'drive', img: '/games/thumbs/over-oman.webp?v=print4', w: 1000, h: 750, tags: ['Flying', 'Real map'], tone: '#f2bd72' },
  { href: '/afterdark/', name: 'Darb Oman', kind: 'Driving · Open world', text: 'Walk and drive along Halban Street and the Muttrah waterfront.', group: 'drive', img: '/games/thumbs/darb-oman.webp', w: 1200, h: 675, tags: ['Open world', 'Day and night', 'Oman'], tone: '#ffb258' },
  { href: '/evermile/', name: 'Evermile', kind: 'Driving · Endless', text: 'Take the scenic route. An endless drive through open hills, changing seasons and times of day, in a coupe you can restyle.', group: 'drive', img: '/games/thumbs/sm/evermile.webp?v=print4', w: 560, h: 420, tags: ['Endless', 'Seasons'], tone: '#e0843a' },
  { href: '/deskride/', name: 'Deskride', kind: 'Driving · RC cars', text: 'Drive a palm-sized RC across a desk: over a keyboard, up a stack of books, down to the floor and out on to the balcony. Six RCs to choose and customise, and eight coned trails.', group: 'drive', img: '/games/thumbs/sm/deskride.webp', w: 560, h: 420, tags: ['Six RCs', 'Eight trails', 'Garage'], tone: '#f0560c' },
  { href: '/duneglider/', name: 'Dune Glider', kind: 'Flying · Golden hour', text: 'Soar a hang glider over desert dunes. Dive for speed, climb the ridges, fly eighteen pylon gates and find the oasis.', group: 'drive', img: '/games/thumbs/sm/duneglider.webp?v=print4', w: 560, h: 420, tags: ['Flying', 'Air race'], tone: '#ffb347' },
  { href: '/reefdive/', name: 'Reef Dive', kind: 'Exploration · Underwater', text: 'Take a small yellow research sub over a living reef, follow a distress call to a wreck and film rare wildlife.', group: 'drive', img: '/games/thumbs/sm/reefdive.webp?v=sub2', w: 560, h: 420, tags: ['Underwater', 'Mystery'], tone: '#3fd8ff' },
  { href: '/signal-flight/', name: 'Signal Flight', kind: 'Air race · Blue hour', text: 'Race a jet through sixteen gates of light over Neon Harbour: under the bridge, between the towers and across the ridge. Tap-to-lift Classic, Arcade and Expert.', group: 'drive', img: '/games/thumbs/sm/signal-flight.webp', w: 560, h: 420, tags: ['Air race', 'Three modes', 'Ghosts'], tone: '#4aa8ff' },
  { href: '/lantern-quarter/', name: 'Lantern Quarter', kind: 'Adventure · 3D city', text: 'Walk a lamplit market city at dusk as a courier in a long coat. Deliver parcels and a letter, cross the canal by ferry, find the markets under the streets, ride a horse or drive a cart down a moonlit road, and choose your clothes in your own room.', group: 'story', img: '/games/thumbs/lantern-quarter.webp', w: 1000, h: 750, tags: ['Open city', 'Missions', 'Horse and cart'], tone: '#ffa24e' },
  { href: '/empire-street/', name: 'Empire Street', kind: 'Tycoon · 3D city', text: 'Start with one burger grill and build a business empire: coffee shops, cinemas, hotels and an airport across nine districts, and a home of your own. Day and night, a snowy winter and calm music. Play solo or share a room code with up to five friends to build and return to the same street.', group: 'build', img: '/games/thumbs/empire-street.webp', w: 1000, h: 750, tags: ['Online co-op', 'Saves progress', 'Phone first'], tone: '#ef5b45' },
  { href: '/stack-drop/', name: 'Stack Drop', kind: 'Timing · 3D tower', text: 'Swing each concrete floor under a tower crane and tap to set it on the tower. Perfect drops light up the city, and the sky turns from day to sunset to night as you climb.', group: 'build', img: '/games/thumbs/stack-drop.webp', w: 1000, h: 750, tags: ['One tap', 'Endless', 'Day to night'], tone: '#ffb52e' },
  { href: '/football/', name: 'Football', kind: 'Football · 5, 7 or 11 a side', text: 'A full 3D match: dribble, pass, shoot and tackle against computer teams in a packed stadium.', group: 'match', img: '/games/thumbs/sm/football.webp?v=sport3d2', w: 560, h: 420, tags: ['Full match'], tone: '#0f7a3e' },
  { href: '/table-tennis/', name: 'Table Tennis', kind: 'Table tennis · 1 or 2 players', text: 'Return the ball from a feeding machine in a sunlit training hall, or send a friend a link and play a match to 11, one at each end of the table. Swipe or flick through the ball for topspin and backspin.', group: 'match', img: '/games/thumbs/table-tennis.webp', w: 1000, h: 750, tags: ['Online', 'Real spin'], tone: '#2f5bd0' },
  { href: '/penalty/', name: 'Penalty', kind: 'Football · Shootout', text: 'Swipe to curl your shot past the keeper, then dive to save theirs. Five kicks each, then sudden death.', group: 'match', img: '/games/thumbs/sm/penalty.webp?v=sport3d2', w: 560, h: 420, tags: ['Swipe to shoot'], tone: '#2bd17e' },
  { href: '/chess/', name: 'Chess', kind: 'Board · 3D', text: 'A 3D board with glossy pieces. Play the computer at four levels, pass and play, or a friend online.', group: 'match', img: '/games/thumbs/sm/chess.webp', w: 560, h: 420, tags: ['Online', '4 levels'], tone: '#d4ad62' },
  { href: '/ludo/', name: 'Ludo', kind: 'Board · 2 to 4 players', text: 'Roll the die, race your tokens home and capture rivals. Play the computer or up to three friends online.', group: 'match', img: '/games/thumbs/sm/ludo.webp', w: 560, h: 420, tags: ['Online', 'Up to 4'], tone: '#d42a2a' },
];

/* places to wander, not games to win */
export const worlds: Big[] = [
  { href: '/tideworn/', name: 'Tideworn', kind: '3D world · 8 places', text: 'Oceans, storms, forests and forgotten places, with weather you control and a guided tour.', group: 'world', img: '/desk/img/device-tideworn.webp', w: 880, h: 550, tags: ['Weather', 'Tour'], tone: '#5fb3c9' },
  { href: '/eight-worlds/', name: 'Eight Worlds', kind: '3D world · by sea', text: 'A ship at sea, and seven places to make landfall.', group: 'world', img: '/desk/img/device-eight-worlds.webp', w: 880, h: 550, tags: ['Sailing'], tone: '#e9d8b4' },
  { href: '/work/noctiluca/', name: 'Noctiluca', kind: '3D site · night sea', text: 'A real-time sea that turns from golden hour to night as you scroll. Touch the water to make it ripple and glow.', group: 'world', img: '/desk/img/device-noctiluca.webp', w: 880, h: 550, tags: ['Concept site'], tone: '#3f7cff' },
  { href: '/work/foundry/', name: 'Foundry', kind: '3D site · molten type', text: 'Letters cast in steel that cool as you scroll. Touch them to reheat the metal, tap to strike sparks.', group: 'world', img: '/desk/img/device-foundry.webp', w: 880, h: 550, tags: ['Concept site'], tone: '#ff7a2f' },
];

/* quick games that open in the player on the Play page */
export const quickGames: Quick[] = [
  { key: 'draw', name: 'Draw & Guess', kind: 'Creative · 5 rounds', text: 'Sketch a secret prompt while a friend races to guess it.', category: 'creative', online: true, cover: '/games/covers/draw.svg', tone: '#8b7bff' },
  { key: 'snake', name: 'Snake — Into the Wild', kind: 'Wildlife · 2 modes', text: 'Guide a green tree python through the jungle, two ways to play.', category: 'arcade', online: false, cover: '/games/thumbs/sm/snake.webp', tone: '#5fc36b' },
  { key: 'tic', name: 'Tic-Tac-Toe', kind: 'Strategy · 1 min', text: 'Beat the computer or a friend at three in a row.', category: 'strategy', online: true, cover: '/games/covers/tic.svg', tone: '#ff7a55' },
  { key: 'connect', name: 'Four in a Row', kind: 'Strategy · Turn based', text: 'Drop pieces and connect four before your rival.', category: 'strategy', online: true, cover: '/games/covers/connect.svg', tone: '#7b6bff' },
  { key: 'dots', name: 'Dots & Boxes', kind: 'Strategy · Turn based', text: 'Draw lines, close boxes and keep your turn.', category: 'strategy', online: true, cover: '/games/covers/dots.svg', tone: '#c0569e' },
  { key: 'memory', name: 'Memory Match', kind: 'Focus · 2 to 4 min', text: 'Flip cards and find all eight matching pairs.', category: 'focus', online: true, cover: '/games/covers/memory.svg', tone: '#7c6ce0' },
  { key: 'word', name: 'Word Scramble', kind: 'Words · 10 rounds', text: 'Unscramble ten words from short clues.', category: 'focus', online: true, cover: '/games/covers/word.svg', tone: '#ff9a4d' },
  { key: 'pong', name: 'Mini Pong', kind: 'Arcade · Score chase', text: 'Keep the rally alive with your paddle.', category: 'arcade', online: false, cover: '/games/thumbs/sm/pong.webp', tone: '#4b8dff' },
  { key: 'reaction', name: 'Reaction Rush', kind: 'Reflex · 30 sec', text: 'Wait for green, then tap as fast as you can.', category: 'focus', online: false, cover: '/games/covers/reaction.svg', tone: '#ffb83d' },
  { key: 'color', name: 'Color Focus', kind: 'Focus · 10 rounds', text: 'Pick the ink colour, not the word.', category: 'focus', online: true, cover: '/games/covers/color.svg', tone: '#e05aa0' },
  { key: 'gravity', name: 'Gravity Flip', kind: 'Arcade · One tap', text: 'Flip between floor and ceiling to stay alive.', category: 'arcade', online: false, cover: '/games/thumbs/sm/gravity.webp', tone: '#9be15d' },
];

export const gameCount = bigGames.length + quickGames.length;
export const worldCount = worlds.length;
export const onlineCount = bigGames.filter((game) => game.tags.includes('Online')).length + quickGames.filter((game) => game.online).length;

const esc = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const arrow = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-right"/></svg>';

function bigCard(game: Big, lead = false, eager = lead) {
  return `<a class="p-big${lead ? ' is-lead' : ''}" href="${game.href}" style="--tone:${game.tone}">`
    + `<span class="p-big-img"><img src="${game.img}"${game.img.startsWith('/desk/img/device-') ? ` srcset="${game.img.replace('.webp', '-480.webp')} 480w, ${game.img} 880w" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 300px"` : ''} alt="" width="${game.w}" height="${game.h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></span>`
    + `<span class="p-big-txt"><small class="d-mono">${esc(game.kind)}</small><b>${esc(game.name)}</b><span>${esc(game.text)}</span>`
    + `<span class="p-tags">${game.tags.map((tag) => `<i${tag === 'Online' ? ' class="is-live"' : ''}>${esc(tag)}</i>`).join('')}</span></span>`
    + `<span class="p-go">${game.group === 'world' ? 'Enter' : 'Play'}${arrow}</span></a>`;
}

function quickCard(game: Quick) {
  return `<button class="game-pick p-q" type="button" aria-haspopup="dialog" aria-controls="game-player" aria-current="false" data-game="${game.key}" data-category="${game.category}" data-online="${game.online}" data-title="${esc(game.name)}" style="--tone:${game.tone}">`
    + `<span class="p-q-img"><img src="${game.cover}" alt="" width="560" height="420" loading="lazy" decoding="async"></span>`
    + `<span class="p-q-txt"><small class="d-mono">${esc(game.kind)}</small><b>${esc(game.name)}</b><span>${esc(game.text)}</span></span>`
    + `<span class="p-q-foot">${game.online ? '<i class="is-live">Online</i>' : '<i>Solo</i>'}<em>Play${arrow}</em></span></button>`;
}

/* the handheld console in the Play hero: one screen per game, flicked with the d-pad or a swipe.
   3D games link to their own page; quick games open in the player through data-open-game. */
const consoleKeys = ['/over-oman/', '/lantern-quarter/', '/afterdark/', '/football/', '/table-tennis/', 'snake', '/empire-street/', '/chess/', '/stack-drop/', '/evermile/', '/reefdive/', '/signal-flight/', '/penalty/', 'pong'];
const consoleImg: Record<string, [string, number, number]> = {
  '/afterdark/': ['/games/thumbs/sm/darb-oman.webp', 720, 405],
  '/lantern-quarter/': ['/games/thumbs/sm/lantern-quarter.webp', 560, 420],
  '/stack-drop/': ['/games/thumbs/sm/stack-drop.webp', 560, 420],
  '/table-tennis/': ['/games/thumbs/sm/table-tennis.webp', 560, 420],
};
function consoleSlides() {
  return consoleKeys.map((key, index) => {
    const big = bigGames.find((game) => game.href === key);
    const quick = quickGames.find((game) => game.key === key)!;
    const [img, w, h] = big ? consoleImg[key] || [big.img, big.w, big.h] : [quick.cover, 560, 420];
    const tags = big ? [...big.kind.split(' · '), '3D'] : quick.kind.split(' · ');
    const name = big ? big.name : quick.name;
    const open = big ? `<a class="cx-slide${index ? '' : ' is-on'}" href="${big.href}"` : `<button class="cx-slide${index ? '' : ' is-on'}" type="button" data-open-game="${quick.key}"`;
    return `${open} style="--tone:${big ? big.tone : quick.tone}"${index ? ' tabindex="-1" aria-hidden="true"' : ''}>`
      + `<img src="${img}" alt="" width="${w}" height="${h}"${index ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`
      + `<span class="cx-info"><span class="cx-tags">${[...new Set(tags)].map((tag) => `<small>${esc(tag)}</small>`).join('')}</span><b>${esc(name)}</b></span>`
      + (big ? '</a>' : '</button>');
  }).join('');
}

const filters: [string, string][] = [['all', 'All'], ['online', 'Online'], ['strategy', 'Strategy'], ['arcade', 'Arcade'], ['focus', 'Focus'], ['creative', 'Creative']];
function filterRow() {
  const count = (key: string) => (key === 'all' ? quickGames.length : key === 'online' ? quickGames.filter((game) => game.online).length : quickGames.filter((game) => game.category === key).length);
  return filters.map(([key, label], index) => `<button type="button" data-game-filter="${key}" aria-pressed="${index === 0}"${index === 0 ? ' class="is-active"' : ''}>${key === 'online' ? '<span class="p-dot" aria-hidden="true"></span>' : ''}${label}<i>${count(key)}</i></button>`).join('');
}

export function fillPlay(html: string) {
  const drive = bigGames.filter((game) => game.group === 'drive');
  const match = bigGames.filter((game) => game.group === 'match');
  const blocks: Record<string, () => string> = {
    count: () => String(gameCount),
    worlds: () => String(worldCount),
    online: () => String(onlineCount),
    quickcount: () => String(quickGames.length),
    bigcount: () => String(bigGames.length),
    lead: () => bigCard(drive[0], true),
    drive: () => drive.slice(1).map((game) => bigCard(game)).join(''),
    story: () => bigGames.filter((game) => game.group === 'story').map((game) => bigCard(game, true, false)).join(''),
    build: () => bigGames.filter((game) => game.group === 'build').map((game) => bigCard(game, true, false)).join(''),
    match: () => match.map((game) => bigCard(game)).join(''),
    filters: filterRow,
    quick: () => quickGames.map(quickCard).join(''),
    places: () => worlds.map((game) => bigCard(game)).join(''),
    console: consoleSlides,
    consolecount: () => String(consoleKeys.length),
  };
  return html.replace(/<!--play:([a-z]+)-->[\s\S]*?<!--\/play:\1-->/g, (match, name: string) => (blocks[name] ? `<!--play:${name}-->${blocks[name]()}<!--/play:${name}-->` : match));
}
