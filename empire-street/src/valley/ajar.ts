// The one house whose front door can be walked through at this moment. Houses are drawn from a few
// shared shapes, closed and solid; for this one the walls, the ground and the lit panes leave out what
// would be in the way inside: the doorway, the room itself and whatever is behind the window glass.

import * as THREE from 'three';

export const ajar = {
  /** Its middle, and how it is turned (cosine, sine). */
  uAjarAt: { value: new THREE.Vector4(0, 0, 1, 0) },
  /** Half of its width and depth inside the walls (0: no house is open), the height of its foot, and how high it is drawn above that. */
  uAjarBox: { value: new THREE.Vector4(0, 0, 0, 0) },
  /** Where the door is along the front, half its width, the front wall, and the ceiling. */
  uAjarDoor: { value: new THREE.Vector4() },
  /** Front windows: the first one, the metres between them, half the width of one, and how many. */
  uAjarPanes: { value: new THREE.Vector4() },
  /** The sill and the head of those windows. */
  uAjarSill: { value: new THREE.Vector2() },
};
const PARS = 'uniform vec4 uAjarAt, uAjarBox, uAjarDoor, uAjarPanes; uniform vec2 uAjarSill;\n';
const PLACE = (at: string) => `vec2 q = ${at}.xz - uAjarAt.xy; vec3 h = vec3(q.x * uAjarAt.z - q.y * uAjarAt.w, ${at}.y - uAjarBox.z, q.x * uAjarAt.w + q.y * uAjarAt.z);`;

/** For the vertex stage: 1 for the open house itself, 0 for any other shared shape, and -1 for what was made for one place only, which is never cut. */
export const AJAR_VERT = 'varying float vAjar; uniform vec4 uAjarAt, uAjarBox;\n';
export const AJAR_IS = `
      #ifdef USE_INSTANCING
        { vec2 off = instanceMatrix[3].xz - uAjarAt.xy; vAjar = uAjarBox.x > 0. && dot(off, off) < .004 ? 1. : 0.; }
      #else
        vAjar = -1.;
      #endif
`;
export const AJAR_PARS = 'varying float vAjar;\n' + PARS;
/** Leaves out the parts of the open house that are in the way. `at` is the dot's place in the world. */
export const AJAR_CUT = (at: string) => `
      if (uAjarBox.x > 0. && vAjar > -.5) {
        ${PLACE(at)}
        if (vAjar > .5 && h.y > uAjarBox.w) discard;
        if (h.y > -.6 && h.y < uAjarDoor.w) {
          if (abs(h.x) < uAjarBox.x && abs(h.z) < uAjarBox.y) discard;
          if (h.z > 0. && h.z < uAjarDoor.z + .17) {
            if (h.y > .121 && h.y < 2.22 && abs(h.x - uAjarDoor.x) < uAjarDoor.y) discard;
            float pane = floor((h.x - uAjarPanes.x) / uAjarPanes.y + .5), mid = uAjarPanes.x + pane * uAjarPanes.y;
            if (h.z < uAjarDoor.z + .0885 && h.y > uAjarSill.x && h.y < uAjarSill.y && pane > -.5 && pane < uAjarPanes.w - .5 && abs(h.x - mid) < uAjarPanes.z && abs(mid - uAjarDoor.x) > .3) discard;
          }
        }
      }`;
/** For the ground and the grass: nothing grows through the floor. */
export const AJAR_GROUND = PARS + `bool underRoof(vec3 p) { if (uAjarBox.x <= 0.) return false; ${PLACE('p')} return abs(h.x) < uAjarBox.x && abs(h.z) < uAjarBox.y || h.z > 0. && h.z < uAjarDoor.z + .1 && abs(h.x - uAjarDoor.x) < uAjarDoor.y; }\n`;
