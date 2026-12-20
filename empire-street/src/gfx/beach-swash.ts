import { COAST_OFFSET } from '../config/coast';
import { Vector2 } from 'three';
import { SHORE } from '../world/beach';

// The game clock wraps every 240 s. Eight-second waves keep their phase across midnight and on both clients.
const period = 8,
  reach = 0.84,
  centre = 0.47,
  along = 0.2,
  curl = 0.33,
  ripple = 0.67;
export const tide = { value: new Vector2(1, 0) };

export function setBeachTide(seconds: number) {
  const phase = (seconds % period) * ((2 * Math.PI) / period);
  tide.value.set(Math.cos(phase), Math.sin(phase));
}

export type TidalContact = { threshold: number; cos: number; sin: number };

/** The phase at which the advancing water first covers this imprint. */
export function tidalContact(x: number, z: number, shore: number): TidalContact | undefined {
  const threshold = (shore + z - centre) / reach;
  if (threshold > 1) return;
  const phase = x * along + curl * Math.sin(x * ripple);
  return { threshold, cos: Math.cos(phase), sin: Math.sin(phase) };
}

export function submerged(contact: TidalContact) {
  return tide.value.x * contact.cos - tide.value.y * contact.sin >= contact.threshold;
}

// Use the same advancing front on the rendered sand and on the tyre imprints.
export const swashShader = `
    float section = (wakePoint.x - ${SHORE.left.toFixed(1)}) * 40.0 / ${(SHORE.right - SHORE.left).toFixed(1)};
    float shore = ${(24.1+COAST_OFFSET).toFixed(2)} - .46*sin(section*.37) - .19*cos(section*.81);
    float depth = wakePoint.y - shore;
    if (depth > -1.45 && depth < .49) {
      float phase = wakePoint.x * ${along} + ${curl} * sin(wakePoint.x * ${ripple});
      float tip = -${centre} - ${reach} * dot(beachTide, vec2(cos(phase), -sin(phase)));
      float film = smoothstep(tip-.035,tip+.12,depth) * (1.0-smoothstep(-.28,.24,depth));
      diffuseColor.rgb *= mix(vec3(1.0), vec3(.76,.90,.94), film);
      float scallop = .5 + .5*sin(wakePoint.x*5.1 + depth*2.4 + .62*sin(wakePoint.x*2.3));
      float froth = (1.0-smoothstep(.018,.085,abs(depth-tip))) * smoothstep(.17,.70,scallop);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92,.96,.88), froth*.53);
    }
`;
