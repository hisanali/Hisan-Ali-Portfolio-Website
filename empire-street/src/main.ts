import './styles.css';
import './online/style.css';
import { fitInstalledViewport } from './ui/viewport';
import {OUTFITS, type Outfit} from './online/avatar';
import {enterOnline} from './online/lobby';
import {OnlineRoom} from './online/room';
import { BUILD, VERSION } from './config/version';
import { CloudSave } from './core/cloud';
import {highlands} from './config/ridge';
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
  if (params.get('world') === 'valley') {
    // The new city. It keeps a save of its own and leaves the game's alone. Players may choose where to
    // start and the light; the flags that hand out money and shops are for development.
    let loaded!: typeof import('./valley/room');
    const flags = import.meta.env.DEV ? params : new URLSearchParams([...params].filter(([k]) => ['at', 'view', 'day', 'sunset', 'night', 'weather', 'quiet'].includes(k)));
    if (params.has('online') || params.has('room')) {
      const code = import('./valley/room');
      await enterOnline(boot, entry => {
        const valley = loaded.openRoom(entry, document.getElementById('game')!, document.getElementById('ui')!, flags, document.getElementById('float-layer')!);
        (window as any).__valley = valley;
        boot.remove();
        valley.start();
      }, 'valley', code.then(m => { loaded = m; }));
      return;
    }
    play.textContent = 'Building the valley…';
    boot.querySelectorAll('.boot-online').forEach(a => a.remove());
    // Let the words appear before the long build.
    await new Promise(done => setTimeout(done, 60));
    try {
      const { Valley } = await import('./valley/valley');
      const valley = new Valley(document.getElementById('game')!, document.getElementById('ui')!, flags, document.getElementById('float-layer')!);
      (window as any).__valley = valley;
      valley.start();
      boot.remove();
    } catch (err) {
      console.error(err);
      play.textContent = 'Unavailable';
      hint.insertAdjacentHTML('afterend', '<p class="boot-error">The new city could not start here. <a href="./">Back to Maple Street</a></p>');
    }
    return;
  }
  if (import.meta.env.DEV && (params.has('fleet') || params.has('cars') || params.has('floors') || params.has('wheel') || params.has('ridge') || params.has('friends'))) {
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
