// Frame the rooftop and doorway together on arrival. As soon as the player
// moves, blend back to the shared walking camera even if they stop again.
import { HALBAN, JUNCTION, REAR, START, visiting } from './start.js';
import { Cam as BaseCamera } from '../camera.js';

export class Cam extends BaseCamera {
  snap(player) {
    super.snap(player);
    // A diagonal approach to the narrow entrance catches a staircase rail.
    if ((HALBAN || JUNCTION || REAR || visiting) && this.open === 1) this.yaw = START[2];
    this.fov(this.camera.fov, 0, true);
  }
  update(dt, player, turn) {
    if (this.open < 1 || turn || this.drag) this.open = Math.max(0, this.open - dt * 1.1);
    super.update(dt, player, turn);
    if (!this.open || this.inside) return;
    const c = this.camera;
    c.translateZ(2.4 * this.open);
    c.position.y += .25 * this.open;
    const lift = visiting ? .145 : REAR ? .204 : JUNCTION ? .175 : HALBAN ? .135 : c.aspect > 1.8 ? .305 : .265;
    c.rotateX(lift * this.open);
    // Bias portrait framing towards the red corner without steering the player.
    if (!visiting && !HALBAN && !JUNCTION && !REAR && c.aspect < 1) c.rotateY(-.18 * this.open);
    c.updateMatrixWorld();
  }
  fov(target, dt, now) {
    const opening = this.camera.aspect < 1 ? 76 : 65;
    super.fov(target + (opening - target) * this.open, dt, now);
  }
}
