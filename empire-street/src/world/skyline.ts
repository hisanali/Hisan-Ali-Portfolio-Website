import * as THREE from 'three';
import { SKYLINE, skylineFlight } from '../config/airfield';
import { AirportSecurity } from './airport-security';
import { ApronService } from '../gfx/airport-apron';
import { locateAirliner, type PlaneFrame } from '../gfx/airport-route';
import { DepartureBoard, terraceModel, terminalFitout } from '../gfx/airport-terminal';
import type { CharacterRenderer } from '../gfx/characters';
import type { Game } from '../core/game';
import type { Site } from './site';

export class SkylineAirport {
  readonly frame: PlaneFrame = { x: SKYLINE.standX, z: SKYLINE.standZ, y: 0, yaw: 0, pitch: 0, bridge: 1 };
  readonly focus = new THREE.Vector3();
  watching = false;
  private showingScope = false;
  flight = skylineFlight(0);
  private apron?: ApronService;
  private visitorPost?: AirportSecurity;
  private terminalPost?: AirportSecurity;
  get passengerCheck() {
    return this.site.screeningProgress;
  }
  private interior?: THREE.Group;
  private board?: DepartureBoard;
  private near = false;
  insideTerminal = false;
  private panel = document.createElement('div');
  private status = document.createElement('span');
  private watch = document.createElement('button');
  private stand = document.createElement('button');
  constructor(
    private game: Game,
    private site: Site,
    layer: HTMLElement,
  ) {
    this.panel.className = 'airport-view';
    this.panel.hidden = true;
    this.watch.type = this.stand.type = 'button';
    this.watch.textContent = 'Watch flight';
    this.stand.textContent = 'Stand up';
    this.watch.onclick = () => {
      if (game.input.enabled && game.player.restSpot?.kind === 'terrace') this.watching = !this.watching;
    };
    this.stand.onclick = () => {
      if (!game.input.enabled) return;
      this.watching = false;
      if (game.room) game.room.requestRest();
      else game.applySharedRest();
    };
    this.status.setAttribute('role', 'status');
    this.panel.append(this.status, this.watch, this.stand);
    layer.append(this.panel);
  }
  get available() {
    return !this.game.room || this.game.room.terraceAvailable;
  }
  get windowBearing() {
    const p = this.game.player;
    const middle = this.site.def.shell.w / 2;
    // Glance a little way along the windows as the flight passes, with the player still in the foreground.
    const windowX = this.site.x0 + middle + 11 * Math.tanh((this.frame.x - middle) / 14);
    return THREE.MathUtils.clamp(Math.atan2(p.x - windowX, p.z - SKYLINE.runwayZ), -.56, .56);
  }
  update(seconds: number, dt: number) {
    const p = this.game.player;
    const inside = this.site.owned && p.x >= this.site.x0 && p.x <= this.site.x1 && p.z < 0 && p.z >= -this.site.depth;
    if (this.insideTerminal !== inside) {
      this.insideTerminal = inside;
      document.body.classList.toggle('airport-terminal', inside);
    }
    this.near = Math.abs(p.x - (SKYLINE.lotX + 18)) < 79;
    const seated = p.restSpot?.kind === 'terrace';
    if (!seated || !this.near) this.watching = false;
    if (this.showingScope !== this.watching) {
      this.showingScope = this.watching;
      document.body.classList.toggle('airport-watching', this.watching);
      this.watch.setAttribute('aria-pressed', String(this.watching));
    }
    const hidden = !seated || !this.game.input.enabled;
    if (this.panel.hidden !== hidden) this.panel.hidden = hidden;
    if (!this.near) return;
    if (!this.board) {
      this.board = new DepartureBoard();
      this.game.stage.scene.add(terraceModel(this.board));
      this.visitorPost = new AirportSecurity(SKYLINE.visitorSecurity, false);
      this.game.stage.scene.add(this.visitorPost.group);
      this.apron = new ApronService();
      this.site.group.add(this.apron.group);
    }
    if (this.site.owned && !this.interior) {
      this.interior = new THREE.Group();
      terminalFitout(this.interior, this.board, this.site.def.theme);
      this.site.group.add(this.interior);
      this.terminalPost = new AirportSecurity(SKYLINE.terminalSecurity, true);
      this.game.stage.scene.add(this.terminalPost.group);
    }
    if (this.interior) this.interior.visible = this.site.owned;
    const room = this.game.room,
      friends = room?.friends ?? [];
    let cleared = this.visitorPost!.update(dt, p, friends);
    if (this.terminalPost) {
      this.terminalPost.group.visible = this.site.owned;
      if (this.site.owned)
        cleared =
          this.terminalPost.update(
            dt,
            p,
            friends,
            room && !room.host ? room.remoteAirportCheck : this.passengerCheck,
          ) || cleared;
    }
    if (cleared) {
      this.game.floats.show(p.x, 1.85, p.z, 'Security cleared', 'good');
      this.game.audio.tap();
    }
    this.flight = skylineFlight(seconds);
    const f = this.frame;
    locateAirliner(this.flight.t, f);
    this.site.placePlane(f, this.flight.t, this.flight.destination);
    this.apron!.update(this.flight.t);
    this.board.show(this.flight);
    if (!this.panel.hidden) {
      const button = this.watching ? 'Back to terrace' : 'Watch flight';
      if (this.watch.textContent !== button) this.watch.textContent = button;
      this.stand.hidden = this.watching;
      this.status.hidden = !this.watching;
      const msg = this.flight.code + ' ' + this.flight.aircraft + ' · ' + this.flight.destination + ' · ' + this.flight.status;
      if (this.watching && this.status.textContent !== msg) this.status.textContent = msg;
    }
    if (this.watching) {
      // Let a distant aircraft leave the frame before picking up the inbound flight. Each side blends into the same runway view.
      const worldX = this.site.x0 + f.x;
      const track =
        THREE.MathUtils.smoothstep(worldX, 433, 453) * (1 - THREE.MathUtils.smoothstep(worldX, 592, 635));
      this.focus.set(
        THREE.MathUtils.lerp(514, worldX, track),
        THREE.MathUtils.lerp(0.4, f.y + 1.2, track),
        THREE.MathUtils.lerp(SKYLINE.runwayZ, f.z, track),
      );
    }
  }
  draw(chars: CharacterRenderer) {
    if (!this.near) return;
    this.apron?.drawCrew(chars);
    this.visitorPost?.draw(chars, this.flight.t);
    if (this.site.owned) this.terminalPost?.draw(chars, this.flight.t);
  }
}
