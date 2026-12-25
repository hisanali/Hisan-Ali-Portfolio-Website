import './styles.css';
import './online/style.css';
import './ui/theme.css';
import { fitInstalledViewport } from './ui/viewport';
import {OUTFITS, type Outfit} from './online/looks';
import {highlands} from './config/ridge';
import { goWide, hintTurn, watchNotice } from './ui/device';
import { packRide, rideOver, rideScene, rideTo } from './ui/ride';
import { showLoading, showTitle } from './ui/title';
import { afresh, arrived, mend, part } from './core/part';
import { soundPrefs } from './core/prefs';

const boot = document.getElementById('boot')!;
/** The line that says what is happening, and on Maple Street the button that starts the game. */
const line = () => boot.querySelector<HTMLElement>('.boot-play')!;
const hint = () => boot.querySelector<HTMLElement>('.boot-hint')!;
const host = (id: string) => document.getElementById(id)!;
const trouble = (html: string) => hint().insertAdjacentHTML('afterend', `<p class="boot-error">${html}</p>`);
const slow = () => { const h = boot.querySelector('.boot-hint'); if (h) h.textContent = 'The connection is slow. Trying again…'; };
const steady = () => { const h = boot.querySelector('.boot-hint'); if (h) h.textContent = ''; };
/** The city did not open. A file that never came is worth a fresh page; anything else is said, with a way on. */
const stopped = (err: unknown, what: string) => {
  console.error(err);
  if (afresh(err)) return;
  const words = boot.querySelector('.boot-play'); if (words) words.textContent = 'Not quite there';
  steady();
  trouble(`${what} <button type="button" class="boot-again">Try again</button> <a href="./">Back to the start</a><small></small>`);
  boot.querySelector('.boot-error small')!.textContent = String((err as Error)?.message ?? err).slice(0, 140);
  const again = boot.querySelector<HTMLButtonElement>('.boot-again')!;
  again.onclick = () => { again.disabled = true; again.textContent = 'Trying…'; void mend().finally(() => location.reload()); };
};
/** Everything the original game is made of; the start screen shows without waiting for it. */
const classic = async () => {
  const [{ CloudSave }, { Game }, state, { Hud }] = await part(() => Promise.all([import('./core/cloud'), import('./core/game'), import('./core/state'), import('./ui/hud')]));
  return { CloudSave, Game, Hud, ...state };
};

/** How long to wait for the player's account before starting with what this device has. */
const WAIT_WITH_SAVE = 5_000;
/** With nothing on this device there is nothing to play meanwhile, and a lot to lose by not waiting. */
const WAIT_WITHOUT_SAVE = 20_000;
/** Longer still when the page has just restarted to load the account's game and still has none. */
const WAIT_AFTER_SWITCH = 60_000;
/** Set on the window by Game.switchTo, so it survives the restart even where storage does not. */
const SWITCHED = 'empire-street-switch';

/** Let what was just written appear before something that takes a while. */
const paint = () => new Promise<void>(done => { requestAnimationFrame(() => setTimeout(done, 0)); setTimeout(done, 120); });
/** The start screen gives way to the game. */
const leave = () => { boot.classList.add('out'); setTimeout(() => boot.remove(), 700); };

/** A way in chosen on the start screen. The page stays, so the tap still counts for sound and full screen. */
function enter(search: string) {
  history.pushState(null, '', location.pathname + search);
  goWide();
  main(true).catch(err => stopped(err, 'The game could not open.'));
}

async function main(tapped = false) {
  const params = new URLSearchParams(window.location.search);
  if (params.get('world') === 'valley') {
    // The city. It keeps a save of its own and leaves Maple Street's alone. Players may choose where to
    // start and the light; the flags that hand out money and shops are for development.
    const flags = import.meta.env.DEV ? params : new URLSearchParams([...params].filter(([k]) => ['at', 'view', 'day', 'sunset', 'night', 'weather', 'quiet'].includes(k)));
    type City = import('./valley/valley').Valley;
    let work: import('./valley/groundwork').Groundwork | undefined;
    if (tapped) void import('./core/audio').then(m => m.overture(soundPrefs())).catch(() => { /* a quiet start */ });
    /** The city itself, before anybody walks into it. The rest of the way is for the shops and the lamps. */
    const lay = async (heard: (share: number) => void) => { work ??= await (await part(() => import('./valley/groundwork'), slow)).groundwork(share => heard(share * 0.8)); heard(0.8); await paint(); };
    const open = async (make: (ground: NonNullable<typeof work>) => City, heard: (share: number) => void) => {
      const valley = make(work!); work = undefined; heard(0.9);
      await valley.warm(); heard(1); arrived();
      (window as any).__valley = valley; valley.start(); leave(); hintTurn(host('ui'));
    };
    const ride = (share: number) => rideTo(boot, share);
    if (params.has('meet')) {
      showLoading(boot, 'Walking into the city…');
      try {
        const [{ openCity }, { openCityRoom }] = await part(() => Promise.all([import('./online/meet'), import('./valley/city-room')]), slow); steady();
        void import('./valley/groundwork').then(m => { if (!work) m.begin(); }).catch(() => { /* asked for again when it is wanted */ });
        await openCity(boot, entry => open(ground => openCityRoom(ground, entry, host('game'), host('ui'), flags, host('float-layer')), ride), () => lay(ride));
      } catch (err) { stopped(err, 'The shared city could not open.'); }
      return;
    }
    if (params.has('online') || params.has('room')) {
      const { enterOnline } = await part(() => import('./online/lobby'));
      const code = part(() => Promise.all([import('./valley/room'), import('./valley/city-room')])); void code.catch(() => { /* said when it is wanted */ });
      void import('./valley/groundwork').then(m => { if (!work) m.begin(); }).catch(() => { /* asked for again when it is wanted */ });
      let over: ReturnType<typeof rideOver> | undefined;
      const heard = (share: number) => over?.to(share);
      await enterOnline(boot, async entry => {
        const [{ openRoom }, { openCityRoom }] = await code;
        await open(ground => (entry.welcome.map === 'meet' ? openCityRoom : openRoom)(ground, entry, host('game'), host('ui'), flags, host('float-layer')), heard);
      }, 'valley', async () => { over = rideOver(boot, 'Laying the streets'); await code; await lay(heard); }, () => { over?.end(); over = undefined; });
      return;
    }
    showLoading(boot, 'Laying the streets');
    try {
      const { Valley } = await part(() => import('./valley/valley'), slow);
      await lay(ride); steady();
      await open(ground => new Valley(ground, host('game'), host('ui'), flags, host('float-layer')), ride);
    } catch (err) {
      stopped(err, 'The city could not open.');
    }
    return;
  }
  if (import.meta.env.DEV && (params.has('fleet') || params.has('cars') || params.has('floors') || params.has('wheel') || params.has('ridge') || params.has('friends'))) {
    const { Game, Hud, freshSave } = await classic();
    // Isolated development walkthrough. Never load or write the player's save.
    const save = freshSave();
    save.pos.x = -149;
    save.pos.z = params.has('friends') ? .94 : -.6;
    if (params.has('wheel')) { save.pos.x=-69; save.pos.z=-6.7; save.cash=150000; }
    if (params.has('fleet')) { save.pos.x=params.get('fleet')==='bus'?-37.6:params.get('fleet')==='van'?-25.2:12; save.pos.z=1.5; }
    if (params.has('cars')) { save.pos.x=-62; save.pos.z=1.3; }
    if (params.has('floors')) {
      save.pos.x=8; save.pos.z=1.65;
      save.sites.burger.upgrades.upperFloors=2;
      if(params.get('floors')==='terrace'){save.pos.z=5.5;save.pos.x=7;save.sites.burger.unlocked.takeaway=true;}
    }
    if(params.get('floors')==='all'){
      save.lifetime=25_000_000_000_000;
      for(const shop of Object.values(save.sites)){
        shop.owned=true;
        shop.upgrades.upperFloors=2;
      }
    }
    if(params.get('floors')==='sakura'){save.pos.x=6;save.pos.z=90;}
    if(params.get('floors')==='flats'){save.pos.x=746;save.pos.z=101;save.cash=12000000;}
    if(params.get('floors')==='interiors'){
      save.pos={...save.pos,x:-22.3,z:-7.2};
      save.cash=2000000;
      for(const id of ['plot','ground','kitchen','dining','living','stairs','upper','bedroom','balcony'])save.home.built[id]=true;
    }
    save.clock = params.has('night') ? .93 : params.get('floors')==='sakura'?.34:params.get('floors')==='flats'?.43:.765;
    const weather=params.get('weather');
    if (weather==='rain' || weather==='mist' || weather==='drizzle' || weather==='squall') {
      save.lifetime=300000;
      save.weather={kind:weather,t:120};
      save.clock=.42;
    }
    const preview=params.get('fleet');
    if(preview==='peak'||preview==='pass'||preview==='valley'){
      save.pos.x=preview==='peak'?-426:preview==='pass'?-244:-612;
      save.pos.z=preview==='peak'?-219:-32;
      save.clock=params.has('night')?.93:params.has('sunset')?.77:.39;
    }
    if(preview==='loop'){save.pos.x=-58;save.pos.z=7;save.clock=params.has('sunset')?.78:.38}
    if(preview==='rescue'){save.pos.x=1;save.pos.z=13.6;save.clock=.94;}
    if(preview==='airport'){save.pos.x=480.8;save.pos.z=-14;save.clock=.41;save.sites.airport.owned=true}
    if(preview==='alpine'){save.pos.x=-149;save.pos.z=1.3;save.clock=.37}
    if(preview==='coast'){save.pos.x=267;save.pos.z=-61;save.clock=.4}
    if(preview==='park'){save.pos.x=830;save.pos.z=110;save.clock=.36}
    if(preview==='flowers'||preview==='noodles'||preview==='hill'||preview==='cab'){
      const [x,z]=preview==='flowers'?[69,55]:preview==='noodles'?[11,10]:preview==='cab'?[9,5]:[-92,6];
      save.pos.x=x;save.pos.z=z;save.clock=.34;
    }
    if(params.get('fleet')==='weather'){
      save.pos.x=6;
      save.pos.z=8;
      if(params.has('night'))save.clock=.92;
      if(params.has('sunset'))save.clock=.78;
      if(params.has('sunrise'))save.clock=.28;
    }
    save.settings.view = params.has('fleet') || params.has('behind') ? 'chase' : 'straight';
    const game = new Game(document.getElementById('game')!, document.getElementById('float-layer')!, null, save);
    if(['terrace','sakura'].includes(params.get('floors')??'') && params.has('behind')){
      game.player.rot=params.get('floors')==='sakura'?0:Math.PI;
      const outfit=params.get('cast') as Outfit;
      if(Object.prototype.hasOwnProperty.call(OUTFITS,outfit)){
        (await import('./debug/cast-preview')).previewCast(game,outfit,params.has('female'));
      }
      game.stage.kitPreview=params.has('kit')||!!outfit;
    }
    if (params.has('fleet')) game.player.rot = params.has('sunset') ? -Math.PI/2 : Math.PI/2;
    if(preview==='park'||preview==='flowers'||preview==='noodles')game.player.rot=0;
    if(preview==='rescue'||preview==='peak'||preview==='pass'||preview==='valley'||preview==='airport'||preview==='coast'||preview==='alpine')game.player.rot=Math.PI;
    if(params.has('drive')&&(preview==='pass'||preview==='valley'||preview==='peak')){
      const x=preview==='peak'?-426:save.pos.x;
      game.homeCars.apply(-5,{x,z:preview==='peak'?-206:save.pos.z,rot:preview==='peak'?-Math.PI/2:Math.PI,bay:'ridgeEast',driving:true,fuel:100});
    }
    if(preview==='loop'){game.player.rot=Math.PI;game.selectBicycle(true)}
    if(preview==='hill')game.player.rot=-Math.PI/2;
    if(preview==='cab')game.player.rot=2.35;
    game.persist = () => {};
    const destination=params.get('ridge');
    if(destination && Object.prototype.hasOwnProperty.call(highlands,destination))game.travel(destination);
    new Hud(game,document.getElementById('ui')!);
    if (params.has('friends')) (await import('./debug/friends')).previewFriends(game);
    (window as any).__es = game;
    boot.remove();
    game.start();
    return;
  }
  if (params.has('online') || params.has('room')) {
    const [{ enterOnline }, { OnlineRoom }, { Game, Hud, freshSave, migrate }] = await part(() => Promise.all([import('./online/lobby'), import('./online/room'), classic()]));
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
  if (!params.has('world') && !params.has('bot')) {
    showTitle(boot, enter);
    // Most people go on into the city, so it starts going up quietly while they choose.
    if (!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData) setTimeout(() => {
      packRide();
      if (!location.search) void part(() => Promise.all([import('./valley/groundwork'), import('./valley/valley')])).then(([m]) => { if (!location.search) m.begin(); }).catch(() => { /* it is asked for again when it is needed */ });
    }, 600);
    return;
  }
  if (tapped) void import('./valley/groundwork').then(m => m.abandon()).catch(() => { /* never came */ });
  boot.className = 'title going riding';
  boot.querySelector('.t-scene, .ride')!.outerHTML = rideScene();
  boot.querySelector('.t-col')!.innerHTML = `<h1 class="boot-logo"><img src="${import.meta.env.BASE_URL}title/logo.svg" alt="Empire Street"></h1><button class="boot-play" disabled>Opening Maple Street…</button><a class="boot-online" href="?online">Maple Street with friends</a><p class="boot-hint"></p>`;
  const play = line() as HTMLButtonElement;
  const { CloudSave, Game, Hud, freshSave, loadStored, writeSave } = await classic();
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
  Object.assign(save.settings, soundPrefs());
  let game: InstanceType<typeof Game>;
  try {
    game = new Game(document.getElementById('game')!, document.getElementById('float-layer')!, cloud, save);
  } catch (err) {
    console.error(err);
    play.textContent = 'Unavailable';
    trouble('This device could not start 3D graphics (WebGL). Try another browser.');
    return;
  }
  new Hud(game, document.getElementById('ui')!);
  (window as any).__es = game;
  // An answer that comes after play has begun is still acted on: an untouched game gives way
  // to the account's one, and two real games are put to the player.
  if (late) cloud.whenAnswered(() => game.syncWithAccount());
  if (fromAccount) hint().textContent = 'Welcome back. Your saved game was loaded from your account.';

  const begin = () => {
    game.audio.unlock();
    leave();
    game.start();
  };
  play.disabled = false;
  play.textContent = game.save.stats.playTime > 5 ? 'Continue' : 'Play';
  play.addEventListener('click', begin, { once: true });
  // Chosen on the start screen: that was the tap. A choice between two saved games still waits for an answer.
  if (tapped && !params.has('bot')) { play.removeEventListener('click', begin); begin(); }

  if (params.has('bot')) {
    const { installBot } = await import('./debug/bot');
    installBot(game);
    game.timeScale = Number(params.get('speed') ?? 1) || 1;
    begin();
  }
}

fitInstalledViewport();
watchNotice();
// Installable/offline support. Skipped for the single-file build (no manifest) and wherever
// the host frame forbids service workers.
try {
  if (document.querySelector('link[rel="manifest"]') && window.location.protocol === 'https:' && !location.search.includes('bot') && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* offline play is optional */ });
  }
} catch { /* offline play is optional */ }
// Going back leaves the game for the start screen, which is easiest done afresh.
addEventListener('popstate', () => location.reload());
main().catch(err => stopped(err, 'The game could not open.'));

