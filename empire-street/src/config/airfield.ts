/** The public path is on the west side of Skyline's terminal. Coordinates are in street metres. */
export const SKYLINE = {
  lotX: 485,
  standX: 31,
  standZ: -27,
  runwayZ: -52,
  terrace: { x: 480.8, z: -15.8 },
  seats: [-1.56, -0.52, 0.52, 1.56],
  visitorSecurity: { x: 480.8, z: -8.35, yaw: 0 },
  terminalSecurity: { x: 506.7, z: -7.95, yaw: -Math.PI / 2 },
  checkSeconds: 1.8,
  period: 50,
  boarding: 12,
};

/** World-space footprints keep the arch open on both of the differently oriented paths. */
export function securityFootprints(post: typeof SKYLINE.visitorSecurity) {
  const cs = Math.cos(post.yaw),
    sn = Math.sin(post.yaw);
  return [
    [-0.98, 0, 0.13, 0.42],
    [0.98, 0, 0.13, 0.42],
    [-1.65, 0, 0.49, 1.32],
    [1.32, 0.59, 0.29, 0.25],
  ].map(([dx, dz, halfWidth, halfDepth]) => {
    const x = post.x + cs * dx + sn * dz,
      z = post.z - sn * dx + cs * dz;
    const w = Math.abs(cs) * halfWidth + Math.abs(sn) * halfDepth;
    const d = Math.abs(sn) * halfWidth + Math.abs(cs) * halfDepth;
    return { x0: x - w, x1: x + w, z0: z - d, z1: z + d };
  });
}

const routes = [
  ['SL 214', 'Seabrook Bay'],
  ['SL 307', 'Juniper Isle'],
  ['SL 426', 'Cedar Harbour'],
] as const;

export function skylineFlight(seconds: number) {
  const cycle = Math.floor(seconds / SKYLINE.period);
  const t = seconds - cycle * SKYLINE.period;
  // The outgoing aircraft clears the west end before the next arrives from the east.
  const number = cycle + (t >= 18 ? 1 : 0);
  const [code, destination] = routes[((number % routes.length) + routes.length) % routes.length];
  const status =
    t < 2
      ? 'Doors closed'
      : t < 10
        ? 'Taxiing out'
        : t < 18
          ? 'Taking off'
          : t < 24
            ? 'Landing'
            : t < 34
              ? 'Taxiing in'
              : t < 38
                ? 'At the gate'
                : 'Boarding';
  return { t, code, destination, status };
}
