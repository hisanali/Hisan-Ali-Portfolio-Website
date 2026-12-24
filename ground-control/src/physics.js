// Tractor handling. Pure maths, no rendering, so the same code runs in the game and in the Node tests.
// Heading is in radians clockwise from north. +X is east, +Z is south, so forward = (sin h, -cos h).
export const STEP = 1 / 120; // fixed physics step, seconds

const KMH = 1 / 3.6;
export const TRACTOR = {
  length: 3.2, width: 1.5, wheelbase: 1.9, track: 1.3,
  maxSteer: 43.7 * Math.PI / 180,   // gives the 6.5 m outer-wheel turning circle on sheet GC-00-D2
  steerRate: 2.4,                   // rad/s the wheels can swing
  vMax: 25 * KMH, vReverse: 8 * KMH,
  accel: 25 * KMH / 6,              // 0 to 25 km/h in 6 s, empty
  brake: (25 * KMH) ** 2 / (2 * 3.4), // 25 km/h to rest in 3.4 m, empty
  coast: 0.9,                       // m/s² of drag with no pedal
  lateral: 4.0                      // m/s² of grip used to limit steering at speed
};

export function newVehicle(x, z, heading) { return { x, z, heading, v: 0, steer: 0 }; }

// input: throttle -1..1 (negative reverses once stopped), steer -1..1 (positive turns right), brake true/false
export function stepVehicle(s, input, spec = TRACTOR, dt = STEP) {
  const want = Math.max(-1, Math.min(1, input.steer || 0));
  const grip = Math.atan(spec.lateral * spec.wheelbase / Math.max(s.v * s.v, 1e-6));
  const target = want * Math.min(spec.maxSteer, grip);
  const ds = spec.steerRate * dt;
  s.steer += Math.max(-ds, Math.min(ds, target - s.steer));

  const t = input.brake ? 0 : Math.max(-1, Math.min(1, input.throttle || 0));
  let a = 0;
  if (input.brake) a = -Math.sign(s.v) * spec.brake;
  else if (t > 0) a = s.v < -0.05 ? spec.brake : t * spec.accel;
  else if (t < 0) a = s.v > 0.05 ? -spec.brake : t * spec.accel;
  else a = -Math.sign(s.v) * spec.coast;
  const before = s.v;
  s.v += a * dt;
  if ((input.brake || t === 0 || Math.sign(t) !== Math.sign(before)) && before !== 0 && Math.sign(s.v) !== Math.sign(before)) s.v = 0; // do not roll through zero
  s.v = Math.max(-spec.vReverse, Math.min(spec.vMax, s.v));

  // kinematic bicycle about the rear axle
  const rx = s.x - Math.sin(s.heading) * spec.wheelbase / 2, rz = s.z + Math.cos(s.heading) * spec.wheelbase / 2;
  const h = s.heading + s.v / spec.wheelbase * Math.tan(s.steer) * dt;
  const nx = rx + Math.sin(h) * s.v * dt, nz = rz - Math.cos(h) * s.v * dt;
  s.heading = h;
  s.x = nx + Math.sin(h) * spec.wheelbase / 2; s.z = nz - Math.cos(h) * spec.wheelbase / 2;
  return s;
}

// Circle against axis-aligned boxes on the ground plane. Boxes above `clear` metres are ignored.
export function overlaps(x, z, r, solids, clear = 2.2) {
  for (const b of solids) {
    if (b.y0 >= clear || b.off) continue;
    const dx = x - Math.max(b.x0, Math.min(x, b.x1)), dz = z - Math.max(b.z0, Math.min(z, b.z1));
    if (dx * dx + dz * dz < r * r) return b;
  }
  return null;
}

export function pushOut(p, r, solids, clear = 2.2) {
  for (let pass = 0; pass < 3; pass++) for (const b of solids) {
    if (b.y0 >= clear || b.off) continue;
    const cx = Math.max(b.x0, Math.min(p.x, b.x1)), cz = Math.max(b.z0, Math.min(p.z, b.z1));
    let dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    if (d2 > 1e-9) { const d = Math.sqrt(d2); p.x = cx + dx / d * r; p.z = cz + dz / d * r; }
    else { // centre is inside the box: leave by the nearest face
      const l = p.x - b.x0, rr = b.x1 - p.x, n = p.z - b.z0, s = b.z1 - p.z, m = Math.min(l, rr, n, s);
      if (m === l) p.x = b.x0 - r; else if (m === rr) p.x = b.x1 + r; else if (m === n) p.z = b.z0 - r; else p.z = b.z1 + r;
    }
  }
  return p;
}

export function vehicleCircles(s, spec = TRACTOR) {
  const fx = Math.sin(s.heading), fz = -Math.cos(s.heading), o = spec.length / 2 - spec.width / 2;
  return [[s.x + fx * o, s.z + fz * o], [s.x - fx * o, s.z - fz * o]];
}

// ---------------------------------------------------------------- baggage train
// Each cart follows the coupling ahead of it on its drawbar. Distances in metres along the cart:
// drawbar tip to cart centre, tip to the effective axle, and centre to the rear coupling.
export const CART = { length: 3.0, width: 1.5, tipToCentre: 2.4, link: 2.2, rear: 1.5, fold: 85 * Math.PI / 180 };
export const HITCH = 1.6;                  // tractor centre to its rear hitch
export const TOW_RADIUS = 4.0;             // tightest rear-axle radius allowed with carts on, so the train cannot fold going forward

const specs = new Map();
// Handling with n loaded carts: 0 to 25 km/h in 6 s empty and 9 s with three, 3.4 m to stop empty and 4.5 m with three.
export function specFor(n) {
  if (!specs.has(n)) specs.set(n, n ? { ...TRACTOR, accel: TRACTOR.accel * 6 / (6 + n), brake: TRACTOR.vMax ** 2 / (2 * (3.4 + n * 1.1 / 3)), maxSteer: Math.atan(TRACTOR.wheelbase / TOW_RADIUS) } : TRACTOR);
  return specs.get(n);
}

export const forward = h => [Math.sin(h), -Math.cos(h)];
export const hitchPoint = s => { const f = forward(s.heading); return [s.x - f[0] * HITCH, s.z - f[1] * HITCH]; };
export const drawbarTip = c => { const f = forward(c.heading); return [c.x + f[0] * CART.tipToCentre, c.z + f[1] * CART.tipToCentre]; };
export const angleBetween = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

export function newCart(x, z, heading) { return { x, z, heading, link: CART.link }; }

// Start towing: each drawbar takes up whatever slack there is, then pulls in to its pin over the first metres.
export function couple(car, carts) {
  let p = hitchPoint(car);
  for (const c of carts) { const f = forward(c.heading), ax = c.x + f[0] * (CART.tipToCentre - CART.link), az = c.z + f[1] * (CART.tipToCentre - CART.link); c.link = Math.hypot(p[0] - ax, p[1] - az); p = [c.x - f[0] * CART.rear, c.z - f[1] * CART.rear]; }
}

// Move the carts after the tractor has moved `moved` metres (signed). Returns false if the train has folded.
export function stepTrain(car, carts, moved) {
  let p = hitchPoint(car), lead = car.heading;
  for (const c of carts) {
    const f = forward(c.heading), off = CART.tipToCentre - CART.link, ax = c.x + f[0] * off, az = c.z + f[1] * off;
    const pull = Math.abs(moved) * 0.6; c.link += Math.max(-pull, Math.min(pull, CART.link - c.link));
    let dx = p[0] - ax, dz = p[1] - az; const d = Math.hypot(dx, dz) || 1e-9; dx /= d; dz /= d;
    c.heading = Math.atan2(dx, -dz);
    const nax = p[0] - dx * c.link, naz = p[1] - dz * c.link;
    c.x = nax - dx * off; c.z = naz - dz * off;
    if (angleBetween(lead, c.heading) > CART.fold) return false;
    p = [c.x - dx * CART.rear, c.z - dz * CART.rear]; lead = c.heading;
  }
  return true;
}

export function cartCircles(c) { const f = forward(c.heading), o = CART.length / 2 - CART.width / 2; return [[c.x + f[0] * o, c.z + f[1] * o], [c.x - f[0] * o, c.z - f[1] * o]]; }

// One fixed step of driving: tractor, then the train, then collisions. A blocked step is undone
// for the whole train and the tractor stops. Returns 'bump' (stopped from speed), 'stop' or null.
export function driveStep(car, carts, coupled, input, solids, inBounds, dt = STEP) {
  const prev = { ...car }, prevCarts = carts.map(c => ({ ...c }));
  stepVehicle(car, input, specFor(coupled ? carts.length : 0), dt);
  let ok = inBounds(car);
  if (ok && coupled) ok = stepTrain(car, carts, car.v * dt);
  const mine = vehicleCircles(car);
  if (ok) ok = !mine.some(c => overlaps(c[0], c[1], TRACTOR.width / 2 + 0.03, solids, 1.9));
  if (ok && coupled) ok = !carts.some(c => cartCircles(c).some(q => overlaps(q[0], q[1], CART.width / 2, solids, 1.9)));
  if (ok && !coupled) ok = !carts.some(c => cartCircles(c).some(q => mine.some(v => Math.hypot(q[0] - v[0], q[1] - v[1]) < 1.45)));
  if (ok) return null;
  const speed = Math.abs(prev.v); Object.assign(car, prev, { v: 0 }); carts.forEach((c, i) => Object.assign(c, prevCarts[i]));
  return speed > 1 ? 'bump' : 'stop';
}
