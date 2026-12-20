// Map projection and the sun, shared by everything else.
//
// The world is web-mercator scaled so that one unit is one metre at Oman's middle latitude.
// +x is east, +y is up, +z is south.

export const LAT0 = 21.5;
const C = 40075016.686;                     // equatorial circumference, metres
export const SCALE = Math.cos(LAT0 * Math.PI / 180);
const U0 = (56 + 180) / 360;                // world origin: 56°E, 21.5°N
const V0 = latToV(LAT0);

export function latToV(lat) {
  return (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2;
}
export function vToLat(v) {
  return Math.atan(Math.sinh(Math.PI * (1 - 2 * v))) * 180 / Math.PI;
}
export function lonToX(lon) { return ((lon + 180) / 360 - U0) * C * SCALE; }
export function latToZ(lat) { return (latToV(lat) - V0) * C * SCALE; }
export function xToLon(x) { return (x / (C * SCALE) + U0) * 360 - 180; }
export function zToLat(z) { return vToLat(z / (C * SCALE) + V0); }

// A quadtree tile's west/north corner and width in world metres.
export function tileOrigin(z, x, y, out) {
  const n = 2 ** z;
  out.x = (x / n - U0) * C * SCALE;
  out.z = (y / n - V0) * C * SCALE;
  out.size = C * SCALE / n;
  return out;
}
export function worldToTile(wx, wz, z) {
  const n = 2 ** z;
  return [(wx / (C * SCALE) + U0) * n, (wz / (C * SCALE) + V0) * n];
}

// ---------- the sun ----------
// Low-precision solar position (good to a fraction of a degree), after the NOAA spreadsheet.
const RAD = Math.PI / 180;

export function sunPosition(date, lat, lon) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545) / 36525;
  const L0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const M = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const Cc = Math.sin(M * RAD) * (1.914602 - t * (0.004817 + 0.000014 * t))
    + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * t) + Math.sin(3 * M * RAD) * 0.000289;
  const trueLong = L0 + Cc;
  const omega = 125.04 - 1934.136 * t;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(omega * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD));
  const y = Math.tan(eps * RAD / 2) ** 2;
  const eqTime = 4 / RAD * (y * Math.sin(2 * L0 * RAD) - 2 * e * Math.sin(M * RAD)
    + 4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD)
    - 0.5 * y * y * Math.sin(4 * L0 * RAD) - 1.25 * e * e * Math.sin(2 * M * RAD));
  const minutes = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  const solarTime = (minutes + eqTime + 4 * lon + 1440) % 1440;
  const ha = (solarTime / 4 - 180) * RAD;
  const phi = lat * RAD;
  const cosZen = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha);
  const elevation = Math.asin(Math.max(-1, Math.min(1, cosZen)));
  const azimuth = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi)) + Math.PI;
  return { elevation, azimuth, declination: decl, eqTime };
}

// Sunrise and sunset in minutes after UTC midnight for the date's UTC day.
export function sunTimes(date, lat, lon) {
  const noon = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12));
  const { declination, eqTime } = sunPosition(noon, lat, lon);
  const phi = lat * RAD;
  const cosH = (Math.cos(90.833 * RAD) - Math.sin(phi) * Math.sin(declination)) / (Math.cos(phi) * Math.cos(declination));
  const H = Math.acos(Math.max(-1, Math.min(1, cosH))) / RAD;
  const solarNoon = 720 - 4 * lon - eqTime;
  return { sunrise: solarNoon - 4 * H, sunset: solarNoon + 4 * H, noon: solarNoon };
}

// Unit vector toward the sun in world axes.
export function sunVector(elevation, azimuth, out) {
  const c = Math.cos(elevation);
  out.set(Math.sin(azimuth) * c, Math.sin(elevation), -Math.cos(azimuth) * c);
  return out;
}

export const MUSCAT = { lat: 23.588, lon: 58.3829, utcOffset: 4 };
