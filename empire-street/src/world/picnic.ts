import type { Game } from '../core/game';
import { bus } from '../core/state';
import {
  picnicFootprint,
  picnicMat,
  picnicPrompt,
  type PicnicAction,
  type PicnicPrompt,
  type PicnicState,
} from '../config/picnic';

export class BeachPicnic {
  private online?: PicnicState;

  constructor(private game: Game) {
    if (!game.room) game.player.picnicBag = game.save.picnic === 'packed';
  }

  get available() {
    return !this.game.room || !!this.online;
  }
  get served() {
    return this.game.room ? !!this.online?.served : this.game.save.picnic === 'served';
  }

  receive(state: PicnicState, by?: number, action?: PicnicAction) {
    const room = this.game.room!;
    this.online = state;
    this.game.player.picnicBag = state.packed.includes(room.myNumber);
    for (const friend of room.friends) friend.picnicBag = state.packed.includes(room.numberForActor(friend));
    if (action) bus.emit('change');
    if (action && by === room.myNumber) this.feedback(action);
    if (
      action === 'serve' &&
      by !== room.myNumber &&
      Math.hypot(this.game.player.x - picnicMat.x, this.game.player.z - picnicMat.z) < 8
    )
      bus.emit('toast', { text: 'The picnic is ready. Sit on the blanket together.', kind: 'blue' });
  }

  prompt() {
    const { player, room } = this.game;
    if (!this.available || player.unavailable || player.cycling) return;
    const served = this.served;
    const nearby = served && Math.abs(player.x - picnicMat.x) < 3 && Math.abs(player.z - picnicMat.z) < 3;
    const occupied = nearby && !!room?.friends.some((p) => p.restSpot?.kind === 'picnic');
    const prompt = picnicPrompt(player, player.picnicBag, served, occupied);
    return prompt === 'serve' && this.game.homeCars.blocksVehicle(picnicFootprint) ? 'park' : prompt;
  }

  act(action: PicnicPrompt) {
    if (action !== this.prompt()) return;
    if (action === 'park') {
      bus.emit('toast', { text: 'Park beside the blanket to leave room for your picnic.', kind: 'blue' });
      return;
    }
    if (action === 'find') {
      bus.emit('toast', {
        text: 'Find the picnic bags outside Golden Crumb bakery, on the main street.',
        kind: 'blue',
      });
      return;
    }
    if (this.game.room) {
      this.game.room.picnicAction(action);
      return;
    }
    this.game.save.picnic = action === 'collect' ? 'packed' : action === 'serve' ? 'served' : undefined;
    this.game.player.picnicBag = this.game.save.picnic === 'packed';
    this.game.persist(true);
    bus.emit('change');
    this.feedback(action);
  }

  private feedback(action: PicnicAction) {
    const text =
      action === 'collect'
        ? 'Bag packed. Take it to the blanket by the west beach entrance.'
        : action === 'serve'
          ? 'Picnic ready for two. Take a seat.'
          : 'Picnic packed away.';
    bus.emit('toast', { text, kind: 'blue' });
  }
}
