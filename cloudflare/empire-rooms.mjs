import {isBoat,landing} from '../empire-street/src/config/marina.ts';
import {modelFor} from '../empire-street/src/config/motors.ts';
import { atGlassBench, atGlassCounter, creditGlass, freshGlass, glassForClient, isGlassSale, makeGlass } from '../empire-street/src/config/glassworks.ts';
import { atKiteCart, nextKite, onKiteLawn } from '../empire-street/src/config/kites.ts';
import { tagOf, publicCity, RoomCity, says } from './empire-city.mjs';
import { RoomVoice } from './empire-voice.mjs';
import { cleanName, PACE } from '../empire-street/src/config/chat.ts';
import { RoomRailway } from './empire-railway.mjs';
import { RoomBoat } from './empire-boating.mjs';
import { RoomStudio } from './empire-sunprint.mjs';
import { poseMark } from '../empire-street/src/config/sunprint.ts';
import { picnicFootprint, picnicPrompt } from '../empire-street/src/config/picnic.ts';
import { canReachSpot, restById, restExit, sharedSpots } from '../empire-street/src/config/rest.ts';
import { court, freshMatch, playGarden } from '../empire-street/src/online/garden-games.ts';
import { PLAYER_CONNECTED, SESSION_MOVED, SESSION_TIMEOUT_MS } from '../empire-street/src/online/session.ts';
import { riding, changeSeat, vehicleBody, publicBay, DRIVE, nearCar, atHome, besideCar, homeCar, homeParkingFor, HOUSE_BAYS } from '../empire-street/src/online/home-car.ts';
import { carBody, blocksMove } from '../empire-street/src/world/vehicle-contact.ts';
import { poseOK, validWorld, validScene, validPlayers, validCashUpdate, valleyState } from './empire-protocol.mjs';
import { canReply, friendDistance, FRIEND_REACH, isReaction, REACTION_MS } from '../empire-street/src/online/reactions.ts';
// One Durable Object per invitation code. SQLite keeps the street and each visitor's
// inventory even after the last socket closes. Exactly one live socket runs the simulation.
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const roomPattern = /^[A-HJ-NP-Z2-9]{6}$/;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
const outfits = ['courier', 'varsity', 'bistro', 'midnight'];
const response = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const send = (socket, message) => {
  if (socket.readyState === 1) socket.send(JSON.stringify(message));
};

export async function empireRooms(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, '');
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return response({ error: 'Open the game on the same site.' }, 403);
  const rooms = env.EMPIRE_ROOMS;
  if (path.startsWith('/api/empire/city')) return publicCity(request, rooms, path, response);
  if (path === '/api/empire/rooms' && request.method === 'POST') {
    for (let i = 0; i < 4; i++) {
      const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => alphabet[n % 32]).join('');
      const stub = rooms.get(rooms.idFromName(code));
      // A room belongs to one city for good. Anything but the new city is Maple Street, as before.
      const wanted = url.searchParams.get('map'), city = wanted === 'valley' || wanted === 'meet' ? '?map=' + wanted : '';
      const created = await stub.fetch('https://room/create' + city, { method: 'POST' });
      if (created.ok) return response({ code }, 201);
    }
    return response({ error: 'Try creating your room again.' }, 503);
  }
  const code = path.split('/').pop();
  if (!roomPattern.test(code) || path !== '/api/empire/rooms/' + code)
    return response({ error: 'Invalid room code.' }, 404);
  return rooms.get(rooms.idFromName(code)).fetch(request);
}

export class EmpireRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.sql = ctx.storage.sql;
    this.railway = new RoomRailway(this);
    this.boat = new RoomBoat(this);
    this.studio = new RoomStudio(this);
    this.people = new RoomCity(this);
    this.voice = new RoomVoice(this, env);
    this.sql.exec('CREATE TABLE IF NOT EXISTS garden_glass (id INTEGER PRIMARY KEY, state TEXT NOT NULL)');
    // Only bridge a forced host change. A normal room entry always starts with the car at home.
    this.sql.exec('CREATE TABLE IF NOT EXISTS parked_fleet (bay TEXT PRIMARY KEY, location TEXT NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS car_handoff (number INTEGER PRIMARY KEY, spot TEXT, until_ms INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS terrace_handoff (number INTEGER PRIMARY KEY, spot TEXT UNIQUE, until_ms INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS beach_picnics (player INTEGER PRIMARY KEY, served INTEGER NOT NULL)');
    this.sql.exec('CREATE UNIQUE INDEX IF NOT EXISTS one_beach_spread ON beach_picnics(served) WHERE served=1');
    this.sql.exec('CREATE TABLE IF NOT EXISTS garden_matches (kind TEXT PRIMARY KEY, data TEXT, seen INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS room (id INTEGER PRIMARY KEY, world TEXT)');
    // Kept beside the world, never inside it: rooms made before the new city have no row here.
    this.sql.exec('CREATE TABLE IF NOT EXISTS room_map (id INTEGER PRIMARY KEY, map TEXT NOT NULL)');
    this.sql.exec(
      'CREATE TABLE IF NOT EXISTS players (number INTEGER PRIMARY KEY AUTOINCREMENT, token TEXT UNIQUE, state TEXT)',
    );
  }
  /** The city this room plays in, or undefined for Maple Street. */
  city() {
    return this.sql.exec('SELECT map FROM room_map WHERE id=1').toArray()[0]?.map;
  }
  glassState() {
    const row=this.sql.exec('SELECT state FROM garden_glass WHERE id=1').toArray()[0];
    return {state:row ? JSON.parse(row.state) : freshGlass(),now:Date.now()};
  }
  glassAction(socket,player,event) {
    if (!player.glassworks) return;
    const {state,now}=this.glassState();
    const sale=isGlassSale(event.action);
    const members=this.sockets();
    const salesOpen=player.glassSales && members.some(ws=>{const a=ws.deserializeAttachment();return a.host&&a.glassSales;});
    const near=player.pose && (sale? atGlassCounter(player.pose) : atGlassBench(player.pose));
    if (!near || sale&&!salesOpen || player.pose.cycling || player.trainSeat || player.driver || player.rest ||
        player.water || player.car?.driving || members.some(ws=>riding(ws.deserializeAttachment().car,player.number)) ||
        event.revision!==state.revision || !makeGlass(state,event.action,now)) {
      return send(socket,{type:'glassworks',state:glassForClient(state,player.glassSales),now,denied:true});
    }
    this.ctx.storage.transactionSync(()=>{
      this.sql.exec('INSERT OR REPLACE INTO garden_glass VALUES(1,?)',JSON.stringify(state));
      if(event.action==='wrap'){
        const {world}=this.sql.exec('SELECT world FROM room WHERE id=1').one();
        if(world){
          const save=JSON.parse(world);
          if(creditGlass(save,state.market.earned))this.sql.exec('UPDATE room SET world=? WHERE id=1',JSON.stringify(save));
        }
      }
    });
    if(event.action==='wrap')this.glassEarnings=state.market.earned;
    for(const ws of members){
      const a=ws.deserializeAttachment();
      if(a.glassworks)send(ws,{type:'glassworks',state:glassForClient(state,a.glassSales),now});
    }
  }
  setKite(socket, kite) {
    const player = socket.deserializeAttachment();
    socket.serializeAttachment({ ...player, kite });
    this.broadcast({ type: 'kite', number: player.number, kite: kite ?? null });
  }
  kiteAction(socket, player, action) {
    if (action === 'return') {
      this.setKite(socket, undefined);
      return;
    }
    if (action !== 'borrow') return;
    const reply = note => send(socket, {type:'kite', number:player.number, kite:player.kite ?? null, note});
    if (player.kite) return reply();
    const members = this.sockets().map(ws => ws.deserializeAttachment());
    if (!player.pose || !atKiteCart(player.pose) || player.pose.cycling || player.driver || player.rest ||
        player.trainSeat || player.water || player.car?.driving || members.some(m => riding(m.car,player.number))) {
      return reply('Walk up to the kite cart.');
    }
    const style = nextKite(members.map(m => m.kite), player.pose.x);
    if (!style) return reply('Both kites are out.');
    this.setKite(socket, {style, launched:Date.now()});
  }
  alarm() { this.railway.sync(); }
  sockets() {
    return this.ctx.getWebSockets().filter((s) => s.readyState === 1 && s.deserializeAttachment()?.number);
  }
  picnicState() {
    // Bags survive leaving the room. Only people currently here need to be sent to a renderer.
    const members = this.sockets().map(s => s.deserializeAttachment().number);
    const visible = members.length ? ' OR player IN (' + members.map(() => '?').join(',') + ')' : '';
    const rows = this.sql.exec('SELECT player,served FROM beach_picnics WHERE served=1' + visible, ...members).toArray();
    return { packed:rows.filter(r=>!r.served).map(r=>r.player), served:rows.some(r=>!!r.served) };
  }
  picnicAction(socket, player, action) {
    const state = this.picnicState();
    const members = this.sockets().map(peer => peer.deserializeAttachment());
    const occupied = members.some(p => restById(p.rest)?.kind === 'picnic');
    if (!player.pose || player.pose.cycling || player.rest || player.water || player.driver || player.car?.driving ||
        members.some(p=>riding(p.car,player.number)) || !['collect','serve','tidy'].includes(action) ||
        (action==='serve' && members.some(p=>p.car && blocksMove(picnicFootprint,carBody(p.car.x,p.car.z,p.car.rot)))) ||
        picnicPrompt(player.pose,state.packed.includes(player.number),state.served,occupied) !== action) {
      send(socket,{ type:'picnic', state });
      return;
    }
    // A synchronous write completes before the next socket's action can claim the same blanket.
    if (action === 'collect') this.sql.exec('INSERT INTO beach_picnics(player,served) VALUES(?,0)', player.number);
    else if (action === 'serve') this.sql.exec('UPDATE beach_picnics SET served=1 WHERE player=? AND served=0', player.number);
    else this.sql.exec('DELETE FROM beach_picnics WHERE served=1');
    this.broadcast({type:'picnic',state:this.picnicState(),by:player.number,action});
  }
  // Contest progress belongs to seated connections, never the shared cash save.
  fishingMatch(socket, cycle, replay = false) {
    const anglers = this.sockets().filter(peer => {
      const a = peer.deserializeAttachment();
      return a.derby && restById(a.rest)?.kind === 'fishing';
    });
    const playing = anglers.length === 2;
    if (socket && (!playing || !anglers.includes(socket) || (!replay && !Number.isSafeInteger(cycle)))) return;
    if (replay) {
      if (!anglers.every(peer => peer.deserializeAttachment().score?.count === 3)) return;
      const a = socket.deserializeAttachment();
      if (a.score.ready) return;
      socket.serializeAttachment({...a, score:{...a.score, ready:true}});
      if (anglers.every(peer => peer.deserializeAttachment().score.ready)) return this.fishingMatch();
    }
    const now = Date.now();
    const scores = [];
    let landed;
    for (const peer of anglers) {
      const a = peer.deserializeAttachment();
      const score = socket ? a.score : playing ? {count:0, best:0, total:0, ready:false} : undefined;
      if (!replay && socket === peer && score && score.count < 3 && cycle !== score.cycle && now-(score.at||0)>3000) {
        const length = 12 + Math.floor(Math.random()**2*62);
        Object.assign(score,{total:(score.total||0)+length,count:score.count+1,best:Math.max(score.best,length),cycle,at:now});
        landed = {number:a.number,length};
      }
      if (!socket || socket === peer) peer.serializeAttachment({...a,score});
      if (score) scores.push({number:a.number, count:score.count, best:score.best, total:score.total, ready:score.ready});
    }
    if (!socket || landed || replay) for (const peer of anglers) send(peer,{type:'derby',scores,landed});
  }
  gardenGame(socket, player, event) {
    const kind = event.kind;
    if (kind !== 'rings' && kind !== 'checkers') return;
    const saved = this.sql.exec('SELECT data, seen FROM garden_matches WHERE kind=?', kind).toArray()[0];
    let match = saved && Date.now()-saved.seen < 30*60_000 ? JSON.parse(saved.data) : freshMatch();
    const update = () => ({ type:'garden',kind,match });
    if (event.action === 'read') { send(socket, update()); return; }
    if (event.action === 'leave') {
      if (!match.players.includes(player.number)) return;
      match = freshMatch();
    } else {
      if (!player.pose || Math.hypot(player.pose.x-court[kind].x, player.pose.z-court[kind].z)>4 ||
          (event.action !== 'join' && event.revision !== match.revision) ||
          !playGarden(match,kind,player.number,event.action,event.value,event.from)) { send(socket, update()); return; }
    }
    this.sql.exec('INSERT OR REPLACE INTO garden_matches(kind,data,seen) VALUES(?,?,?)',kind,JSON.stringify(match),Date.now());
    this.broadcast(update());
  }
  releaseSeats(number) {
    for (const peer of this.sockets()) {
      const member = peer.deserializeAttachment();
      if (member.driver && (member.number === number || member.driver === number)) {
        peer.serializeAttachment({ ...member, driver: null });
        this.broadcast({ type: 'bikeSeat', passenger: member.number, driver: null });
      }
    }
  }
  // Allocate by live arrival order. Reserve spots during automatic host handover so
  // the order in which the browsers reconnect cannot swap their cars.
  parkedFleet() {
    return this.sql.exec('SELECT location FROM parked_fleet').toArray().map(row=>JSON.parse(row.location));
  }
  releaseParked(car) {
    if (!car?.bay || (isBoat(car.bay)&&landing(car.x,car.z).distance>3.48) || atHome(car) || car.bay.endsWith('Demo')) return;
    const parked={fuel:car.fuel,dirt:car.dirt,x:car.x,z:car.z,rot:car.rot,bay:car.bay,driving:false};
    this.sql.exec('INSERT OR REPLACE INTO parked_fleet VALUES (?,?)',car.bay,JSON.stringify(parked));
    this.broadcast({type:'parkedFleet',car:parked});
  }
  freeBay(members) {
    const used = new Set(members.map(p => p.car?.bay ?? (p.homeCars && !p.houseBays ? 'driveway' : undefined)));
    for (const row of this.sql.exec('SELECT spot FROM car_handoff WHERE until_ms>?', Date.now()))
      used.add(JSON.parse(row.spot).bay);
    for (const car of this.parkedFleet()) used.add(car.bay);
    return HOUSE_BAYS.find(bay => !used.has(bay) && !bay.endsWith("Visitor") && !modelFor(bay) && bay!=='yacht' && bay!=='speedboat');
  }
  fillHouseBays() {
    const sockets = this.sockets();
    const members = sockets.map(ws => ws.deserializeAttachment());
    const waiting = members.filter(p => p.houseBays && !p.car).sort((a,b) => a.bayOrder-b.bayOrder);
    for (const member of waiting) {
      const bay = this.freeBay(members);
      if (!bay) break;
      member.car = homeCar(bay);
      this.updateCar(sockets[members.indexOf(member)], member.car);
    }
  }
  updateCar(ownerSocket, car) {
    const a = ownerSocket.deserializeAttachment();
    ownerSocket.serializeAttachment({ ...a, car });
    this.broadcast({ type: 'homeCar', owner: a.number, car });
  }
  releaseCarGuest(number) {
    for (const peer of this.sockets()) {
      const car = peer.deserializeAttachment().car;
      if (riding(car,number)) this.updateCar(peer,changeSeat(car,number,false));
    }
  }
  carAction(s, a, m) {
    const sockets = this.sockets(), all = sockets.map(peer => peer.deserializeAttachment());
    if (m.action==='drive' && Number.isInteger(m.owner) && m.owner<0) {
      const bay=HOUSE_BAYS[-1-m.owner];
      const reject=()=>send(s,{type:'carUnavailable'});
      if (!bay) return reject();
      if (!publicBay(bay) || modelFor(bay)?.bay===bay || bay==='yacht') {
        const {world}=this.sql.exec('SELECT world FROM room WHERE id=1').one();
        if (!world || !JSON.parse(world).home?.built?.[publicBay(bay)?bay:'car']) return reject();
      }
      if (!a.houseBays || !a.pose || a.driver || a.rest || a.water || a.car?.driving ||
          all.some(p=>p.car?.bay===bay || riding(p.car,a.number) || p.driver===a.number))
        return reject();
      const parked=this.parkedFleet();
      const car=parked.find(c=>c.bay===bay) ?? homeCar(bay);
      if (!besideCar(a.pose,car) || (atHome(car) && [...parked,...all.map(p=>p.car)].some(other=>
          other && other.bay!==bay && blocksMove(vehicleBody(car),vehicleBody(other))))) return reject();
      for (const row of this.sql.exec('SELECT spot FROM car_handoff WHERE until_ms>?', Date.now()))
        if (JSON.parse(row.spot).bay===bay) return reject();
      this.sql.exec('DELETE FROM parked_fleet WHERE bay=?',bay);
      this.updateCar(s,{...car,driving:true});
      this.releaseParked(a.car);
      return;
    }
    const peer = sockets.find(peer => peer.deserializeAttachment().number === m.owner);
    if (!peer || !a.homeCars || !a.pose) return;
    const owner = peer.deserializeAttachment();
    if (owner.houseBays && !owner.car) return send(s,{type:'carUnavailable'});
    const car = owner.car || { ...DRIVE, driving: false };
    const occupied = all.some(p => p.driver === a.number || riding(p.car,a.number));
    // The parked vehicles keep their physical locations. Only the driver bindings change.
    if (m.action==='drive' && a.number!==owner.number && a.houseBays && owner.houseBays) {
      const reject=()=>send(s,{type:'carUnavailable'});
      if (!a.car || a.car.driving || a.car.guest || a.rest || a.water || a.driver || occupied ||
          car.driving || car.guest || !besideCar(a.pose,car)) return reject();
      if (!publicBay(car.bay)) {
        const {world}=this.sql.exec('SELECT world FROM room WHERE id=1').one();
        if (!world || !JSON.parse(world).home?.built?.car) return reject();
      }
      this.updateCar(peer,a.car);
      this.updateCar(s,{...car,driving:true});
      return;
    }
    if (m.action === 'return') {
      if (a.number !== owner.number || !owner.car || car.driving || car.guest || occupied || a.driver)
        return send(s, {type:'carReturn', ok:false});
      const home = homeParkingFor(car);
      const bay = vehicleBody(home);
      const blocked = all.some(p => p.number !== owner.number && p.car &&
        blocksMove(bay, vehicleBody(p.car))) || this.parkedFleet().some(c=>blocksMove(bay,vehicleBody(c)));
      if (blocked) return send(s, {type:'carReturn', ok:false, reason:'blocked'});
      if (!atHome(car)) this.updateCar(peer, home);
      return send(s, {type:'carReturn', ok:true});
    }
    let next;
    if (m.action === 'drive' && a.number === owner.number && !car.driving && !a.driver && !occupied &&
        besideCar(a.pose, car) && (!atHome(car) || !all.some(p => p.number !== a.number && p.car && !atHome(p.car) && nearCar(p.car, car, 3.5)))) {
      const {world} = this.sql.exec('SELECT world FROM room WHERE id=1').one();
      if (publicBay(car.bay) || (world && JSON.parse(world).home?.built?.car)) next = { ...car, driving: true };
    } else if (m.action === 'park' && a.number === owner.number && car.driving) {
      next = { ...car, driving: false, guest: undefined, riders: undefined };
    } else if (m.action === 'join' && a.number !== owner.number && car.driving && !a.rest && !a.water &&
        !occupied && !a.car?.driving && !a.driver && besideCar(a.pose,car)) {
      next = changeSeat(car,a.number,true);
    } else if (m.action === 'exit' && riding(car,a.number)) {
      next = changeSeat(car,a.number,false);
    }
    // Send the actual stop first so all occupants step out where the drive ended.
    if (next && m.action==='park' && (car.bay?.endsWith('Demo') || isBoat(car.bay)&&landing(car.x,car.z).distance>3.48)) {
      this.updateCar(peer,next);
      const home=homeParkingFor(car),body=vehicleBody(home);
      const blocked=[...this.parkedFleet(),...all.map(p=>p.car)].some(other=>
        other && other.bay!==car.bay && blocksMove(body,vehicleBody(other)));
      if(!blocked)this.updateCar(peer,home);
      return;
    }
    if (next) this.updateCar(peer,next);
    else send(s,{type:'carUnavailable'});
  }
  takeRest(socket, player, event) {
    if (!Number.isSafeInteger(event.request)) return;
    const old = restById(player.rest);
    const requested = restById(event.id);
    let spot;
    if (event.id !== null) {
      if (!requested || !player.pose || player.driver || player.car?.driving || player.water ||
          !canReachSpot(player.pose, requested)) return send(socket,{type:'restBusy', request:event.request});
      if (requested.kind === 'gondola' || requested.kind === 'cruise' || requested.kind === 'fishing') {
        if (player.pose.cycling || player.kite || this.sockets().some(p => riding(p.deserializeAttachment().car,player.number)))
          return send(socket,{type:'restBusy',request:event.request});
      } else if (requested.kind === 'picnic') {
        if (!this.picnicState().served || player.pose.cycling ||
            this.sockets().some(p => riding(p.deserializeAttachment().car,player.number)))
          return send(socket,{type:'restBusy', request:event.request});
      } else if (requested.kind === 'portrait' || requested.kind === 'terrace') {
        const supported = requested.kind === 'portrait' ? player.sunprint : player.airportTerrace;
        if (!supported || player.pose.cycling || player.kite ||
            this.sockets().some(p => riding(p.deserializeAttachment().car,player.number)))
          return send(socket,{type:'restBusy',request:event.request});
      } else if (requested.kind !== 'lake' && requested.kind !== 'beach' && requested.kind !== 'ridge' && requested.kind !== 'wheel') {
        const {world} = this.sql.exec('SELECT world FROM room WHERE id=1').one();
        const built = world && JSON.parse(world).home?.built;
        const room = requested.kind === 'bed' ? 'bedroom' : requested.kind === 'toilet' ? 'bathroom' : requested.kind;
        if (!built?.[room])
          return send(socket,{type:'restBusy', request:event.request});
      }
      const others = this.sockets().filter(peer => peer !== socket).map(peer => peer.deserializeAttachment());
      const reserved = requested.kind === 'terrace' ? this.sql.exec(
        'SELECT spot FROM terrace_handoff WHERE number!=? AND until_ms>?', player.number, Date.now()).toArray() : [];
      const free = candidate => !reserved.some(r => r.spot === candidate.id) && !others.some(p => p.rest === candidate.id ||
        (candidate.kind==='beach' && !p.rest && p.pose && Math.hypot(p.pose.x-candidate.x,p.pose.z-candidate.z)<.035));
      spot = free(requested) ? requested : sharedSpots.find(candidate =>
        candidate.group===requested.group && free(candidate) && canReachSpot(player.pose,candidate));
      if (!spot) return send(socket,{type:'restBusy',request:event.request});
    }
    const pose = spot ? {x:spot.x,y:spot.y,z:spot.z,rot:spot.rot,stride:0}
      : old ? {...player.pose,...restExit(old),stride:0} : player.pose;
    socket.serializeAttachment({...player, rest:spot?.id, pose});
    if (spot?.kind === 'portrait' || old?.kind === 'portrait') this.studio.changed();
    this.broadcast({type:'rest',number:player.number,id:spot?.id ?? null,pose,request:event.request});
    if ((spot?.kind==='fishing') !== (old?.kind==='fishing')) this.fishingMatch();
    // Older clients still receive an ordinary position at the occupied seat.
    if (pose) this.broadcast({type:'pose',number:player.number,pose,rest:spot?.id},socket);
  }
  roster() {
    return this.sockets().map((s) => {
      const { number, tag, profile, character, pose, reaction, driver, bikeSeats, braking, flightSlot, car, water, rest, kite, valley, voice } = s.deserializeAttachment();
      const remaining = reaction ? reaction.until - Date.now() : 0;
      return { number, tag, profile, character, pose, driver, bikeSeats, braking, flightSlot, car, water, rest, kite, valley, voice, state: this.playerState(number),
        reaction: remaining > 0 ? { id: reaction.id, remaining, paired: !!reaction.paired } : undefined };
    });
  }
  playerState(n) {
    const row = this.sql.exec('SELECT state FROM players WHERE number=?', n).toArray()[0];
    return row?.state ? JSON.parse(row.state) : null;
  }
  broadcast(message, except) {
    for (const s of this.sockets()) if (s !== except) send(s, message);
  }
  async fetch(request) {
    const row = this.sql.exec('SELECT id FROM room WHERE id=1').toArray()[0];
    const url = new URL(request.url);
    // Only the router can ask for these two: a visitor's request always keeps its /api path.
    if (url.pathname === '/open') {
      if (!row) this.people.open('public');
      return response({ here: this.people.here().length });
    }
    if (url.pathname === '/create') {
      if (row) return response({}, 409);
      if (url.searchParams.get('map') === 'meet') { this.people.open('meet'); return response({}); }
      this.sql.exec('INSERT INTO room (id) VALUES (1)');
      if (url.searchParams.get('map') === 'valley') this.sql.exec("INSERT INTO room_map VALUES (1,'valley')");
      return response({});
    }
    if (!row) return response({ error: 'Room not found. Check the six characters.' }, 404);
    if (request.headers.get('Upgrade') !== 'websocket') return response({ exists: true, map: this.city() });
    const [client, socket] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(socket);
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(s, raw) {
    if (typeof raw !== 'string' || raw.length > 500000) return s.close(1009, 'Message too large');
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return s.close(1007, 'Invalid message');
    }
    if (!m || typeof m !== 'object') return;
    const a = s.deserializeAttachment();
    if (!a) {
      const p = m.profile;
      if (
        m.type !== 'hello' ||
        m.protocol !== 1 ||
        !uuid.test(m.token) ||
        !p ||
        typeof p.name !== 'string' ||
        !p.name.trim() ||
        p.name.length > 18 ||
        !['male', 'female'].includes(p.gender) ||
        !outfits.includes(p.outfit)
      ) {
        return s.close(4000, 'Update the game and choose your character again.');
      }
      const city = this.city();
      const character = Number.isInteger(p.character) && p.character >= 8 && p.character < 14 ? p.character : undefined;
      if (city === 'meet' || city === 'public') {
        if (m.map !== 'meet') return s.close(4000, 'This is a room for exploring together. Reload the game to join it.');
        return this.people.hello(s, m, { name: p.name.trim(), gender: p.gender, outfit: p.outfit }, character);
      }
      if (city !== (m.map === 'valley' ? 'valley' : undefined)) {
        return s.close(4000, city ? 'This room is in the new city. Open the new city to join it.'
          : 'This room is on Maple Street. Open the original game to join it.');
      }
      const known = this.sql.exec('SELECT number FROM players WHERE token=?', m.token).toArray()[0];
      const online = this.sockets();
      const previous = known && online.find(ws => ws.deserializeAttachment().number === known.number);
      const others = online.filter(ws => ws !== previous);
      if (others.length >= 6) return s.close(4000, 'This room already has six players.');
      const prior = previous?.deserializeAttachment();
      if (prior) {
        const recentlyActive = !prior.finalPose && Date.now() - (prior.lastPing ?? prior.seen) < SESSION_TIMEOUT_MS;
        // Build 75 already distinguishes a manual entry from its automatic reconnect.
        const manualMove = m.resume !== true && (m.takeover === true || (m.takeover === undefined && m.resume === false));
        if (recentlyActive && !manualMove)
          return s.close(PLAYER_CONNECTED, 'Your player is still connected. You can continue in this window.');
        // Fence first. Delayed saves and close events from this socket must not affect its successor.
        previous.serializeAttachment({ retired: true });
        if (poseMark(prior.rest) >= 0) this.studio.changed();
        previous.close(SESSION_MOVED, 'You continued in another window.');
        if (prior.railway) this.railway.sync();
        if (prior.boatSeat) this.boat.sync();
        this.releaseCarGuest(known.number);
        this.releaseSeats(known.number);
        this.broadcast({ type: 'left', number: known.number });
      }
      const number = known?.number ?? this.sql.exec('INSERT INTO players(token) VALUES (?) RETURNING number', m.token).one().number;
      const resume = m.resume === true && m.homeCars === true &&
        this.sql.exec('SELECT spot FROM car_handoff WHERE number=? AND until_ms>?', number, Date.now()).toArray()[0];
      this.sql.exec('DELETE FROM car_handoff WHERE number=? OR until_ms<=?', number, Date.now());
      const houseBays = m.houseBays === true && m.homeCars === true;
      const members = others.map(ws => ws.deserializeAttachment());
      const restored = resume ? JSON.parse(resume.spot) : undefined;
      const bay = houseBays && (restored?.bay || prior?.car?.bay || this.freeBay(members));
      const car = bay ? { ...homeCar(bay), ...(restored || {}) } : houseBays ? undefined : restored;
      const bayOrder = prior?.bayOrder ?? (1 + Math.max(0,...members.map(p => p.bayOrder || 0)));
      const host = !others.some(ws => ws.deserializeAttachment().host);
      const oldSpot = restById(prior?.rest);
      if(oldSpot?.kind==='fishing')this.fishingMatch();
      const claim = m.resume === true && m.airportTerrace === true && this.sql.exec(
        'SELECT spot FROM terrace_handoff WHERE number=? AND until_ms>?', number, Date.now()).toArray()[0];
      this.sql.exec('DELETE FROM terrace_handoff WHERE number=? OR until_ms<=?', number, Date.now());
      const terrace = claim && !members.some(member => member.rest === claim.spot) ? restById(claim.spot) : undefined;
      const boating = m.boating === true;
      const boatSeat = !!known && this.boat.reclaim(number, m.resume === true && boating);
      const pose = terrace ? {x:terrace.x,y:terrace.y,z:terrace.z,rot:terrace.rot,stride:0} :
        prior?.finalPose ?? (oldSpot ? {...restExit(oldSpot),rot:oldSpot.rot,stride:0} : prior?.pose) ??
        (boatSeat ? this.playerState(number)?.pose : undefined);
      const profile = { name: city ? this.people.hushed(tagOf(m.token)) ? `Guest ${number}` : cleanName(p.name.trim(), number) : p.name.trim(), gender: p.gender, outfit: p.outfit };
      s.serializeAttachment({
        derby:m.derby===true, number, tag: tagOf(m.token), profile, character, host, pose, rest:terrace?.id, car, houseBays, bayOrder, boatSeat, boating,
        airportTerrace: m.airportTerrace === true, homeCars: m.homeCars === true, kiteMeadow: m.kiteMeadow === true, sunprint: m.sunprint === true,
        glassworks: m.glassworks === true, glassSales: m.glassSales === true,
        railway: m.railway === true, bikeSeats: m.bikeSeats === true, foodPass: m.foodPass === true, seen: Date.now()
      });
      const { world } = this.sql.exec('SELECT world FROM room WHERE id=1').one();
      const hostInfo = host ? s.deserializeAttachment() : online.map(ws => ws.deserializeAttachment()).find(player => player.host);
      const picnic = this.picnicState();
      const glass=m.glassworks?this.glassState():undefined;
      const glassSales=!!(m.glassSales && hostInfo?.glassSales);
      send(s, { type: 'welcome', number, host, map: city, picnic, groupFlights:true, parkedFleet:this.parkedFleet(), boating: boating ? this.boat.sync() : undefined,
        airportTerrace: m.airportTerrace === true, sunprint: m.sunprint === true ? this.studio.sync() : undefined,
        kiteMeadow:m.kiteMeadow===true, glassSales, glassworks: glass ? {...glass,state:glassForClient(glass.state,m.glassSales)} : undefined, railway: m.railway ? this.railway.sync() : undefined, houseBays, carRecovery: true, sharedRest: true, bikeSeats: !!hostInfo?.bikeSeats, foodPass: !!hostInfo?.foodPass, world: world ? JSON.parse(world) : null, players: this.roster() });
      this.broadcast({ type: 'joined', member: { number, tag: tagOf(m.token), profile, character, pose, rest:terrace?.id, car, bikeSeats: m.bikeSeats === true, state: this.playerState(number) } }, s);
      if (picnic.packed.includes(number)) this.broadcast({type:'picnic',state:picnic},s);
      return;
    }
    if (!a.number) return;
    if (this.city() && !a.city && this.voice.act(s, a, m)) return;
    if (a.city) return this.people.message(s, a, m);
    if (m.type === 'say') {
      // Friends with a code can type to each other in the new city. Maple Street has no chat.
      const out = this.city() ? says(m, true) : undefined, now = Date.now();
      if (!out) return;
      const recent = (a.said ?? []).filter(t => now - t < PACE.within);
      if (recent.length >= PACE.messages) return send(s, { type: 'unsaid', why: 'pace' });
      if (this.people.hushed(a.tag)) return send(s, { type: 'unsaid', why: 'hushed' });
      s.serializeAttachment({ ...a, said: [...recent, now] });
      return this.broadcast({ type: 'said', number: a.number, ...out });
    }
    if (m.type === 'report') return this.city() ? this.people.report(s, a, m, Date.now()) : undefined;
    if (m.type === 'valley') {
      // What a player drives, rides or sits on in the new city. It lasts as long as the connection.
      const valley = this.city() ? valleyState(m.state) : undefined;
      if (!valley) return;
      s.serializeAttachment({ ...a, valley });
      this.broadcast({ type: 'valley', number: a.number, state: valley }, s);
      return;
    }
    if (m.type === 'sunprint' && a.sunprint) return this.studio.act(s, a, m);
    if (m.type === 'boating' && a.boating) return this.boat.act(s, m);
    if (a.boatSeat && ['pose','railway','kite','glassworks','homeCar','bikeSeat','garden','picnic','rest'].includes(m.type)) return;
    if (m.type === 'kite' && a.kiteMeadow) return this.kiteAction(s, a, m.action);
    if (m.type === 'glassworks') { this.glassAction(s,a,m); return; }
    if (m.type === 'railway') { this.railway.act(s,a,m); return; }
    if (a.trainSeat && ['homeCar','bikeSeat','garden','picnic','rest'].includes(m.type)) return;
    if (m.type === 'picnic') { this.picnicAction(s,a,m.action); return; }
    if (m.type === 'derby') return this.fishingMatch(s,m.cycle,m.replay===true);
    if (m.type === 'garden') { this.gardenGame(s,a,m); return; }
    if (m.type === 'ping') {
      const now = Date.now();
      if (now >= this.boat.nextExpiry || (a.boatSeat && now - (a.lastPing ?? a.seen) >= SESSION_TIMEOUT_MS))
        this.boat.sync();
      const host = this.sockets().find((ws) => ws.deserializeAttachment().host);
      s.serializeAttachment({ ...s.deserializeAttachment(), lastPing: now });
      if (a.railway && Date.now() - (a.lastPing ?? a.seen) >= SESSION_TIMEOUT_MS) this.railway.sync();
      if (!host || Date.now() - host.deserializeAttachment().seen > SESSION_TIMEOUT_MS) this.restart();
      else {
        if (a.houseBays && !a.car) this.fillHouseBays();
        send(s, { type: 'pong' });
      }
    } else if (m.type === 'rest') {
      this.takeRest(s,a,m);
    } else if (m.type === 'character') {
      if(!Number.isInteger(m.slot)||m.slot<0||m.slot>=14||m.slot===a.character)return;
      s.serializeAttachment({...a,character:m.slot});
      this.broadcast({type:'character',number:a.number,slot:m.slot},s);
    } else if (m.type === 'driveStatus' && a.car?.driving) {
      const now=Date.now();
      const horn=m.horn===true && now-(a.lastHorn||0)>550;
      if(!horn && !m.final && now-(a.lastDrive||0)<70) return;
      const {fuel,dirt}=m;
      if(![fuel,dirt].every(v=>Number.isFinite(v)&&v>=0&&v<=1)) return;
      const lights=Number.isInteger(m.lights) ? m.lights & 31 : 0;
      s.serializeAttachment({...a,lastDrive:now,lastHorn:horn?now:a.lastHorn,car:{...a.car,fuel,dirt}});
      this.broadcast({type:'driveStatus',owner:a.number,lights,horn,fuel,dirt},s);
    } else if (m.type === 'homeCar') {
      this.carAction(s,a,m);
    } else if (m.type === 'bikeSeat' && a.bikeSeats) {
      if (m.driver === null) { this.releaseSeats(a.number); return; }
      const online = this.sockets().map(ws => ws.deserializeAttachment());
      const driver = online.find(member => member.number === m.driver);
      if (!online.some(member => member.host && member.bikeSeats) || !driver?.bikeSeats || a.car?.driving || driver.car?.driving || online.some(p => riding(p.car,a.number) || riding(p.car,m.driver)) ||
          driver.trainSeat || driver.number === a.number || driver.driver || a.driver || !driver.pose?.cycling ||
          !a.pose || a.rest || a.water || driver.water || friendDistance(a.pose, driver.pose) > FRIEND_REACH ||
          online.some(member => member.driver === driver.number || member.driver === a.number)) {
        send(s, { type: 'seatUnavailable' });
        return;
      }
      s.serializeAttachment({ ...a, driver: driver.number, braking: undefined });
      this.broadcast({ type: 'bikeSeat', passenger: a.number, driver: driver.number });
    } else if (m.type === 'depart' && poseOK(m.pose)) {
      const saved = this.playerState(a.number) || { carry: [] };
      saved.pose = m.pose;
      this.sql.exec('UPDATE players SET state=? WHERE number=?', JSON.stringify(saved), a.number);
      this.releaseSeats(a.number);
      s.serializeAttachment({ ...s.deserializeAttachment(), finalPose: m.pose, braking: undefined, rest: undefined });
      if (restById(a.rest)?.kind==='fishing') this.fishingMatch();
      if (poseMark(a.rest) >= 0) this.studio.changed();
      this.broadcast({ type: 'pose', number: a.number, pose: m.pose, final: true }, s);
    } else if (m.type === 'pose' && poseOK(m.pose)) {
      const { x, y, z, rot, stride } = m.pose;
      const pose = { x, y, z, rot, stride, ...(m.pose.cycling ? { cycling: true } : {}) };
      if (a.pose?.cycling && !a.driver && (!pose.cycling || friendDistance(a.pose, pose) > 6))
        this.releaseSeats(a.number);
      // Transient light state belongs to this connection, separate from the saved position.
      const braking = pose.cycling && !a.driver && m.braking === true || undefined;
      const water = ['swim','jump','climb'].includes(m.water) ? m.water : undefined;
      const car = a.car?.driving ? {...a.car,x,z,rot} : a.car;
      const spot = restById(a.rest);
      const rest = spot && Math.hypot(x-spot.x,z-spot.z,y-spot.y)<.08 ? spot.id : undefined;
      // A seat request is transient. Never restore consent from a saved pose.
      const flightSlot = Number.isSafeInteger(m.flightSlot) && m.flightSlot>=0 &&
        Math.abs(x-579)<6 && z<1 && z>-10 && !pose.cycling && !rest && !water &&
        !a.driver && !car?.driving ? m.flightSlot : undefined;
      s.serializeAttachment({ ...s.deserializeAttachment(), pose, braking, water, car, rest, flightSlot });
      if (rest !== a.rest && spot?.kind === 'fishing') this.fishingMatch();
      if (rest !== a.rest && spot?.kind === 'portrait') this.studio.changed();
      if (a.kite && (!onKiteLawn(pose) || pose.cycling || water || car?.driving || rest)) this.setKite(s, undefined);
      this.broadcast({ type: 'pose', number: a.number, pose, braking, water, rest, flightSlot }, s);
    } else if (m.type === 'reaction' && isReaction(m.id)) {
      const now = Date.now(), pose = poseOK(m.pose) ? m.pose : null;
      let match, nearest = Infinity;
      const gesture = m.id === 'hug' || m.id === 'hands';
      // Two simultaneous invitations aren't acceptance. Require a targeted reply.
      if (pose && canReply(m.id) && (!gesture || Number.isInteger(m.replyTo))) {
        for (const peer of this.sockets()) {
          const other = peer.deserializeAttachment(), prior = other.reaction;
          if (peer === s || other.number === a.number || (m.replyTo != null && m.replyTo !== other.number) ||
              !other.pose || prior?.id !== m.id || prior.until <= now || prior.paired) continue;
          const distance = friendDistance(pose, other.pose);
          if (distance <= FRIEND_REACH && distance < nearest) { match = peer; nearest = distance; }
        }
      }
      if (gesture && m.replyTo != null && !match) return;
      s.serializeAttachment({ ...a, pose, reaction: { id: m.id, until: now + REACTION_MS, paired: !!match } });
      this.broadcast({ type: 'reaction', number: a.number, id: m.id }, s);
      if (match) {
        const other = match.deserializeAttachment();
        match.serializeAttachment({ ...other, reaction: { ...other.reaction, paired: true } });
        this.broadcast({ type: 'reactionPair', id: m.id, first: other.number, second: a.number });
      }
    } else if (m.type === 'passFood' && !a.host && Number.isSafeInteger(m.to) && m.to !== a.number &&
        Number.isInteger(m.count) && m.count > 0 && m.count <= 256 && typeof m.product === 'string' && /^[\w-]{1,35}$/.test(m.product)) {
      const host = this.sockets().find(ws => ws.deserializeAttachment().host);
      if (host) send(host, { type: 'passFood', from: a.number, to: m.to, count: m.count, product: m.product });
    } else if (m.type === 'passMissed' && a.host && Number.isSafeInteger(m.to)) {
      const peer = this.sockets().find(ws => ws.deserializeAttachment().number === m.to);
      if (peer) send(peer, { type: 'passMissed' });
    } else if (m.type === 'action' && !a.host && typeof m.action === 'string' && m.action.length < 20) {
      const host = this.sockets().find((ws) => ws.deserializeAttachment().host);
      if (host)
        send(host, {
          type: 'action',
          action: m.action,
          id: String(m.id).slice(0, 50),
          scope: String(m.scope).slice(0, 50),
        });
    } else if (a.host && m.type === 'handover' && typeof m.item === 'string' && /^[a-zA-Z0-9_-]{1,35}$/.test(m.item) &&
      [m.from, m.hand, m.to].every(p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite))) {
      this.broadcast({ type: 'handover', item: m.item, from: m.from, hand: m.hand, to: m.to }, s);
    } else if (a.host && m.type === 'cash' && validCashUpdate(m)) {
      this.broadcast({ type: 'cash', balance: m.balance, lifetime: m.lifetime, pickups: m.pickups }, s);
    } else if (a.host && m.type === 'scene' && validScene(m.scene)) {
      this.broadcast({ type: 'scene', scene: m.scene }, s);
    } else if (a.host && m.type === 'save' && validWorld(m.world) && validPlayers(m.players)) {
      s.serializeAttachment({ ...a, seen: Date.now() });
      this.ctx.storage.transactionSync(() => {
        // Older hosts can omit optional fields, particularly on a stock-market listing.
        // Once railway fares have reached the wallet, preserve the receipt across every host.
        const prior = this.sql.exec("SELECT json_extract(world,'$.railwayPaid') AS rail, json_extract(world,'$.glassPaid') AS glass, json_extract(world,'$.prestige.listings') AS listings FROM room WHERE id=1").one();
        if (prior.rail > (m.world.railwayPaid ?? 0)) m.world.railwayPaid = prior.rail;
        if (m.world.prestige.listings > prior.listings && prior.glass > (m.world.glassPaid ?? 0)) m.world.glassPaid = prior.glass;
        this.glassEarnings ??= this.glassState().state.market?.earned ?? 0;
        creditGlass(m.world,this.glassEarnings);
        this.sql.exec('UPDATE room SET world=? WHERE id=1', JSON.stringify(m.world));
        for (const ws of this.sockets()) {
          const p = ws.deserializeAttachment();
          if (p.boatSeat && p.pose && m.players[p.number]) m.players[p.number].pose = p.pose;
        }
        for (const [id, state] of Object.entries(m.players)) {
          this.sql.exec('UPDATE players SET state=? WHERE number=?', JSON.stringify(state), Number(id));
        }
      });
      const pass = m.pass && m.pass.from !== m.pass.to && Number.isSafeInteger(m.pass.from) && Number.isSafeInteger(m.pass.to) &&
        m.players[m.pass.from] && m.players[m.pass.to]?.carry.length ? { from: m.pass.from, to: m.pass.to } : undefined;
      this.broadcast({ type: 'save', world: m.world, players: m.players, pass }, s);
      send(s, { type: 'saved' });
      if (m.restart) this.restart(a.number);
    } else if (a.host && m.type === 'save') {
      send(s, { type: 'saveError' });
    }
  }
  restart(leaving) {
    // Fence every old socket before electing a new simulation from the saved checkpoint.
    for (const ws of this.sockets()) {
      const a = ws.deserializeAttachment();
      if (a.number !== leaving && !a.finalPose && restById(a.rest)?.kind === 'terrace') {
        this.sql.exec('INSERT OR REPLACE INTO terrace_handoff VALUES (?,?,?)',a.number,a.rest,Date.now()+30000);
      }
      if (a.boatSeat && a.number !== leaving && !a.finalPose) this.boat.reserve(a.number);
      if (a.number !== leaving && a.car) {
        const { x,z,rot } = a.car;
        this.sql.exec('INSERT OR REPLACE INTO car_handoff VALUES (?,?,?)', a.number,
          JSON.stringify({x,z,rot,bay:a.car.bay,driving:false,fuel:a.car.fuel,dirt:a.car.dirt}), Date.now()+90000);
      }
      ws.serializeAttachment({ retired: true });
      ws.close(4010, 'Resuming your street');
    }
    this.railway.sync();
    this.boat.sync();
    this.studio.changed();
  }
  webSocketClose(s, code, reason) {
    if (s.readyState === WebSocket.CLOSING && code !== 1006) {
      if (code === 1000 || (code >= 3000 && code < 5000)) s.close(code, reason);
      else s.close();
    }
    const data = s.deserializeAttachment();
    if (!data?.number) return;
    if (data.city) return this.people.lose(s, 1000, 'Left');
    // A closing socket can disappear from the live set before its close callback runs.
    const remaining = this.sockets().filter(peer => peer !== s);
    s.serializeAttachment({ retired: true });
    if (restById(data.rest)?.kind==='fishing') this.fishingMatch();
    if (poseMark(data.rest) >= 0) this.studio.changed();
    if (remaining.some(peer => peer.deserializeAttachment().number === data.number)) return;
    if (data.railway) this.railway.sync();
    if (data.boatSeat) this.boat.sync();
    for (const kind of ['rings','checkers']) this.gardenGame(s,data,{kind,action:'leave'});
    this.releaseCarGuest(data.number);
    this.releaseSeats(data.number);
    if (remaining.length && publicBay(data.car?.bay) && !atHome(data.car)) this.releaseParked({...data.car,driving:false});
    if (!remaining.length) this.sql.exec('DELETE FROM parked_fleet');
    if (data.host && !remaining.some(peer => peer.deserializeAttachment().host)) this.restart();
    else {
      this.broadcast({ type: 'left', number: data.number });
      this.fillHouseBays();
    }
  }
  webSocketError(s) {
    this.webSocketClose(s);
  }
}
