import * as THREE from 'three';
import type { WeatherKind } from '../config/types';
import { setCarShadowLight } from './car-shadow';
import { Snow, Snowfall } from './snow';

// Renderer, camera rig, lighting and the day/night cycle. Also owns adaptive
// resolution: the pixel ratio is lowered when frames run long and raised again
// when there is headroom.

const DAY_KEYS: { t: number; sky: number; sun: number; sunI: number; hemi: number; hemiI: number; ground: number }[] = [
  { t: 0.0, sky: 0x141c38, sun: 0x8fa8ff, sunI: 0.42, hemi: 0x7486c8, hemiI: 0.72, ground: 0x3c4466 },
  { t: 0.22, sky: 0x1f2a52, sun: 0x9db2ff, sunI: 0.5, hemi: 0x8193d2, hemiI: 0.8, ground: 0x444e72 },
  { t: 0.3, sky: 0xffc9a3, sun: 0xffd2a1, sunI: 1.5, hemi: 0xffe6d0, hemiI: 1.25, ground: 0xb9a08a },
  { t: 0.4, sky: 0xa9defa, sun: 0xfff3dd, sunI: 2.0, hemi: 0xe9f6ff, hemiI: 1.45, ground: 0xc8bfa6 },
  { t: 0.68, sky: 0xa3d9f8, sun: 0xfff1d6, sunI: 2.0, hemi: 0xe9f6ff, hemiI: 1.45, ground: 0xc8bfa6 },
  { t: 0.8, sky: 0xffb38a, sun: 0xffb37a, sunI: 1.5, hemi: 0xffd9c2, hemiI: 1.2, ground: 0xb5957f },
  { t: 0.9, sky: 0x26305c, sun: 0x9db2ff, sunI: 0.55, hemi: 0x8193d2, hemiI: 0.82, ground: 0x444e72 },
  { t: 1.0, sky: 0x141c38, sun: 0x8fa8ff, sunI: 0.42, hemi: 0x7486c8, hemiI: 0.72, ground: 0x3c4466 },
];

const cA = new THREE.Color();
const cB = new THREE.Color();
const OVERCAST = new THREE.Color(0x93a1b0);
const HAZE = new THREE.Color(0xffdfa6);
const RAIN_DROPS = 260;
/** Winter light: the sky goes pale, and the snow on the ground throws light back up. */
const WINTER_SKY = new THREE.Color(0xc9d6e3);
const SNOW_BOUNCE = new THREE.Color(0xe4ecf5);
const WINTER_SUN = new THREE.Color(0xeef4ff);

/** Where the camera stands: to the right of the player, to the left, or straight in front. */
export type CameraView = 'chase' | 'right' | 'left' | 'straight';
type CameraArea = 'home' | 'street' | 'terminal' | 'scope';
export const VIEWS: { id: CameraView; name: string }[] = [
  { id: 'chase', name: 'Behind' },
  { id: 'left', name: 'Left' },
  { id: 'straight', name: 'Straight' },
  { id: 'right', name: 'Right' },
];
/** How far the angled views are turned, and how high they and the head-on view look from. */
const VIEW_YAW = 0.42;
const VIEW_PITCH = 0.86;
const STRAIGHT_PITCH = 0.92;

/** How far back the camera stands, as a multiple of the closest distance. */
export const ZOOM_MIN = 0.85;
export const ZOOM_MAX = 1.8;
export const ZOOM_DEFAULT = 1.28;
export const ZOOMS: { id: number; name: string }[] = [
  { id: 1, name: 'Close' },
  { id: ZOOM_DEFAULT, name: 'Medium' },
  { id: 1.6, name: 'Far' },
];

/** Where the sunlight comes from: down and away from the camera's side of the street. */
const SUN_DIR = new THREE.Vector3(12, -26, -11).normalize();
const SUN_DIST = Math.hypot(12, 26, 11);
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const SUN_Z = SUN_DIR.clone().negate();
const SUN_X = new THREE.Vector3().crossVectors(WORLD_UP, SUN_Z).normalize();
const SUN_Y = new THREE.Vector3().crossVectors(SUN_Z, SUN_X);
const SUN_P = new THREE.Vector3();

export class Stage {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  /** 0 at noon, 1 in the middle of the night. Used for lamp and window glow. */
  night = 0;
  width = 1;
  height = 1;

  /** Camera rotation around the vertical axis, in radians. 0 looks straight down the street's depth. */
  yaw = VIEW_YAW;
  /** Camera height above the horizon, in radians. */
  pitch = VIEW_PITCH;
  /** Half the visible street plus clearance for an approaching car. */
  trafficViewRadius = 26;
  /** Camera distance multiplier the view is easing toward, and where it is right now. */
  zoom = ZOOM_DEFAULT;
  private zoomNow = ZOOM_DEFAULT;

  private observingRunway = false;
  private streetYaw = VIEW_YAW;
  private homeBlend = 0;
  private terminalBlend = 0;
  private windowYaw = 0;
  private flatDistance = 0;
  private focus = new THREE.Vector3(8, 0, 0);
  private aim = new THREE.Vector3();
  private camOffset = new THREE.Vector3(0, 15, 12);
  private maxRatio: number;
  /** A touch device: smaller shadow map by default. */
  private coarse: boolean;
  /** 'auto' adapts the pixel ratio to the frame rate; 'low' and 'high' fix it (see setQuality). */
  quality: 'auto' | 'low' | 'high' = 'auto';
  private ratio: number;
  private frameAvg = 16;
  private steady30 = 0;
  private ratioTimer = 0;
  private shadowAge = Infinity;
  private cameraMoving = false;
  /**
   * Seconds before the resolution may go back up. Every drop makes the next wait longer, so a
   * device that sits near the limit settles on one resolution instead of see-sawing (each
   * change resizes the canvas, which shows as a flicker).
   */
  private raiseHold = 0;
  private drops = 0;
  chase = false;
  behind = false;
  private boom = 0;
  private boomHold=0;
  private bearing = 0;

  private touchLook=false;
  get manualLook(){return this.behind && (this.touchLook || this.coarse);}
  useTouchLook(){this.touchLook=true;}
  private orbitY=0;
  private orbitX=0;
  orbit(dx:number,dy:number){
    const angle=-dx*.006;
    this.yaw+=angle;
    this.orbitX+=angle;
    this.orbitY=THREE.MathUtils.clamp(this.orbitY+dy*.009,-1.1,4);

  }
  /** Weather, each eased between 0 and 1: cloud cover, rainfall and heat haze. */
  private cloud = 0;
  private wet = 0;
  readonly roadWetness = {value:0};
  private mist = 0;
  private gust = 0;
  private clearNear = 46;
  private clearFar = 110;
  private drift = 0;
  private hot = 0;
  /** 0..1: how far the street has dimmed for a power cut. */
  private dim = 0;
  private rain: THREE.LineSegments;
  private rainSeed = new Float32Array(RAIN_DROPS * 3);
  private rainT = 0;
  /** 0..1: how hard it is snowing. */
  private flakes = 0;
  /** The snow lying on the city, and the snow falling on it. */
  readonly snow = new Snow();
  private snowfall: Snowfall;

  constructor(private container: HTMLElement) {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.coarse = coarse;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.maxRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.ratio = Math.min(this.maxRatio, coarse ? 1.5 : 2);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 140);
    this.scene.background = new THREE.Color(0xa9defa);
    this.scene.fog = new THREE.Fog(0xa9defa, 46, 110);

    this.hemi = new THREE.HemisphereLight(0xe9f6ff, 0xc8bfa6, 1.4);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xfff3dd, 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -17; sc.right = 17; sc.top = 17; sc.bottom = -17; sc.near = 1; sc.far = 70;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.radius = 3;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    for (let i = 0; i < this.rainSeed.length; i++) this.rainSeed[i] = Math.random();
    const drops = new THREE.BufferGeometry();
    drops.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RAIN_DROPS * 6), 3));
    this.rain = new THREE.LineSegments(drops, new THREE.LineBasicMaterial({ color: 0xe4f0fa, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.rain.renderOrder = 3;
    this.scene.add(this.rain);
    this.snowfall = new Snowfall(this.scene, coarse ? 650 : 1000);

    this.resize();
    new ResizeObserver(() => this.resize()).observe(container);
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 200));
  }

  resize() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    if (w !== this.width || h !== this.height) {
      this.width = w;
      this.height = h;
      this.renderer.setSize(w, h, false);
    }
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h;
    if (this.behind && this.chase) this.camera.updateProjectionMatrix();
    else this.place();
  }

  /** Works out where the camera stands from the view angle, the zoom and the screen shape. */
  private place() {
    const aspect = this.camera.aspect;
    const z = this.zoomNow;
    const shop = this.terminalBlend;
    this.yaw = THREE.MathUtils.lerp(this.streetYaw, this.windowYaw + .08 * this.streetYaw, shop);
    const streetPitch = this.streetYaw === 0 ? STRAIGHT_PITCH : VIEW_PITCH;
    this.pitch = this.observingRunway ? .67 : THREE.MathUtils.lerp(streetPitch, aspect < 1 ? .40 : .35, shop);
    // Keep roughly the same playable width in view on narrow portrait screens.
    // The angled view sees the shops on the diagonal, so it stands a little further back.
    const angleScale = THREE.MathUtils.lerp(this.streetYaw === 0 ? 1 : 1.07, 1.07, shop);
    const normalDistance = (aspect < 1 ? 20 + (1 - aspect) * 13 : 25) * angleScale * z;
    this.camera.fov = THREE.MathUtils.lerp(aspect < 1 ? 46 : 34, aspect < 1 ? 56 : 43, shop);
    // Frame the sofa and table without changing the player's street zoom or moving through walls.
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, aspect < 1 ? 18 : 15, this.homeBlend);
    // Fit both wing tips and the full fuselage in portrait without changing the player's saved zoom.
    const dist = this.observingRunway ? Math.max(normalDistance, 43 / (2 * aspect * Math.tan(this.camera.fov * Math.PI / 360))) : normalDistance;
    const flat = this.flatDistance = Math.cos(this.pitch) * dist;
    this.camOffset.set(Math.sin(this.yaw) * flat, Math.sin(this.pitch) * dist, Math.cos(this.yaw) * flat);
    this.camera.near = Math.min(4, dist * 0.1);
    this.camera.far = 120 + dist;
    this.camera.updateProjectionMatrix();
    this.shadowAge = Infinity;
    // The haze starts behind what is in view, and shadows cover everything on screen.
    const fog = this.scene.fog as THREE.Fog;
    fog.near = this.clearNear = dist + 20 + 24 * shop;
    fog.far = this.clearFar = dist + 84 + 24 * shop;
    // Cover the visible floor and walls in light space, including the far corners on wide screens.
    const forward = new THREE.Vector3(0, 0.6, 0).sub(this.camOffset).normalize();
    const right = new THREE.Vector3().crossVectors(forward, WORLD_UP).normalize();
    const up = new THREE.Vector3().crossVectors(right, forward);
    const slope = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    let half = 17 * Math.max(1, z);
    let streetHalf = 0;
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      const ray = forward.clone().addScaledVector(right, x * slope * aspect).addScaledVector(up, y * slope);
      for (const height of [0, 3.6]) {
        // A ray through the upper part of the shop windows can point above the horizon.
        const distance = shop
          ? Math.min((this.camOffset.y - height) / Math.max(.001, -ray.y), dist + 52)
          : (height - this.camOffset.y) / ray.y;
        const hit = this.camOffset.clone().addScaledVector(ray, distance);
        streetHalf = Math.max(streetHalf, Math.abs(hit.x));
        hit.z += 2; // the sun follows two metres behind the camera's focus
        half = Math.max(half, Math.abs(hit.dot(SUN_X)) + 1, Math.abs(hit.dot(SUN_Y)) + 1);
      }
    }
    this.trafficViewRadius = Math.max(22, streetHalf + Math.abs(Math.sin(this.yaw))*(2.6+4.2*(z-ZOOM_MIN)) + 9);
    const sc = this.sun.shadow.camera;
    // Hold the shadow texel size through small camera changes so existing edges
    // stay aligned to the same world-space grid as the camera eases.
    if (half > sc.right || half < sc.right - 8) {
      const extent = Math.ceil((half + 1) / 4) * 4;
      sc.left = -extent; sc.right = extent; sc.top = extent; sc.bottom = -extent;
      sc.updateProjectionMatrix();
    }
  }

  /** Eases to a new camera distance; `now` jumps there. */
  setZoom(zoom: number, now = false) {
    this.zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom));
    if (now) { this.zoomNow = this.zoom; this.place(); }
  }

  setView(view: CameraView) {
    this.chase = view === 'chase';
    this.streetYaw = view === 'right' ? VIEW_YAW : view === 'left' ? -VIEW_YAW : 0;
    this.resize();
  }

  /** The point the camera looks at sits ahead of the player, into the screen, and further ahead when zoomed out. */
  private lead(out: THREE.Vector3, x: number, z: number) {
    const ahead = 2.6 + 4.2 * (this.zoomNow - ZOOM_MIN) + 5.4 * this.terminalBlend;
    return out.set(x - Math.sin(this.yaw) * ahead, 0, z - Math.cos(this.yaw) * ahead);
  }

  snapTo(x: number, z: number) {
    this.behind = false;
    this.lead(this.focus, x, z);
    this.shadowAge = Infinity;
  }

  followBehind(p: import('../world/actors').Player, dt: number, walls: import('../world/nav').AABB[], _cars: import('../world/home-cars').HomeCars) {
    const {x,y,z,rot} = p;
    const driving = !!p.carSeat;
    const first = !this.behind;
    this.behind = true;
    this.homeBlend = this.terminalBlend = 0;
    this.observingRunway = false;
    const cam = this.camera;
    this.zoomNow += (this.zoom-this.zoomNow)*(1-Math.exp(-dt*7));
    if (Math.abs(this.zoomNow-this.zoom)<.001) this.zoomNow=this.zoom;
    const framing=THREE.MathUtils.clamp((this.zoomNow-ZOOM_DEFAULT)/.32,-1,1.25);
    const fov = (cam.aspect < 1 ? 65 : driving ? 56 : 62) + framing*6;
    if (first || cam.fov !== fov) {
      cam.fov = fov;
      cam.near = .14;
      cam.far = 125;
      cam.updateProjectionMatrix();
      this.clearNear=31; this.clearFar=63;
      this.trafficViewRadius = 72;
    }
    // Walking direction must never steer the camera. A fixed screen basis
    // keeps a held diagonal straight even as the character turns to face it.
    const tracking=driving || p.cycling || p.passenger;
    if(first || tracking)this.bearing=rot+Math.PI;
    if(first || !tracking){this.orbitX=0;if(first)this.orbitY=0;}
    const delta = !first && (this.manualLook || !tracking) ? 0 : this.bearing + this.orbitX - this.yaw;
    const turn = Math.atan2(Math.sin(delta),Math.cos(delta));
    const bike=p.cycling||p.passenger;
    const turnLimit=(bike?2.4:3.6)*dt;
    this.yaw += first ? turn : THREE.MathUtils.clamp(turn*(1-Math.exp(-dt*(driving?7:bike?4:5))), -turnLimit, turnLimit);
    this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw));
    const sx = Math.sin(this.yaw), sz = Math.cos(this.yaw);
    const large = driving && p.seatForward > 0;
    const range = (large ? 10 : driving ? 7.6 : 5.55) * (1 + framing*(driving?.22:.32));
    let clear = range;
    // Sweep the boom against expanded wall bounds, sliding up in tight spaces.
    const ix = 1/(sx || 1e-8), iz = 1/(sz || 1e-8);
    for (const w of walls) {
      if (w.x0>x+range+.2 || w.x1<x-range-.2 || w.z0>z+range+.2 || w.z1<z-range-.2) continue;
      // The walking collision list includes bollards, chair legs and bins.
      // These short props should never retract the camera like a building.
      if(!driving && w.x1-w.x0<1.35 && w.z1-w.z0<1.35)continue;
      const a=(w.x0-x-.2)*ix, b=(w.x1-x+.2)*ix, c=(w.z0-z-.2)*iz, d=(w.z1-z+.2)*iz;
      const enter=Math.max(Math.min(a,b),Math.min(c,d));
      if (enter>0 && enter<clear && enter<=Math.min(Math.max(a,b),Math.max(c,d))) clear=enter;
    }
    // Rise smoothly past low obstacles instead of snapping to a top-down view.
    // A glancing contact with a kerb, parked car or pole must not repeatedly
    // push the lens into the actor. Hold the closer framing briefly on release.
    clear=Math.max(driving?1.2:1.85,clear);
    if(first || clear<this.boom-.02)this.boomHold=.12;
    else this.boomHold=Math.max(0,this.boomHold-dt);
    if(first)this.boom=clear;
    else if(clear<this.boom || !this.boomHold){
      const change=(clear-this.boom)*(1-Math.exp(-dt*(clear<this.boom?8:3)));
      this.boom+=THREE.MathUtils.clamp(change,-dt*6,dt*3);
    }
    const flat=Math.max(.08,this.boom);
    const normalLift=this.orbitY+(large?5.7:driving?3.9:2.65) + framing*(framing>0 ? (driving?2:1.5) : (driving?.85:.52));
    const aim=large?1.55:driving?1.05:1.48;
    const ahead=flat*.43;
    // Moving past a post can shorten the boom, but cannot tilt a touch camera.
    const lift=!driving || this.manualLook ? aim+(normalLift-aim)*flat/range : normalLift+.55*(range-flat);
    this.cameraMoving = first || Math.hypot(this.focus.x-x,this.focus.z-z)>.001 || Math.abs(turn)>.001;
    // Both wheels and the rider use the same world translation as the lens.
    // Ease only rotation, never trail behind by a frame-dependent distance.
    this.focus.x=x;
    this.focus.z=z;
    this.focusY += (y-this.focusY)*(first?1:1-Math.exp(-dt*8));
    cam.position.set(this.focus.x+sx*flat,this.focusY+lift,this.focus.z+sz*flat);

    this.pitch=Math.atan2(lift-aim,flat+ahead);
    cam.lookAt(this.focus.x-sx*ahead,this.focusY+aim,this.focus.z-sz*ahead);
    this.placeSun();
    this.fall(dt);
  }

  /** How high the point the camera looks at is: the floor the player is standing on. */
  private focusY = 0;

  follow(x: number, z: number, dt: number, y = 0, area: CameraArea = 'street', windowBearing = 0) {
    if (this.behind) { this.behind=false;  this.place(); }
    const k = 1 - Math.exp(-dt * 5.5);
    const centered = area === 'scope';
    const shop = area === 'terminal' ? 1 : 0;
    if (shop) this.windowYaw += (windowBearing - this.windowYaw) * (1 - Math.exp(-dt * 2.9));
    let rigChanged = this.observingRunway !== centered;
    this.observingRunway = centered;
    const home = area === 'home' ? 1 : 0;
    if (this.homeBlend !== home) {
      this.homeBlend += (home - this.homeBlend) * k;
      if (Math.abs(home - this.homeBlend) < .004) this.homeBlend = home;
      rigChanged = true;
    }
    if (shop !== this.terminalBlend) {
      this.terminalBlend += (shop - this.terminalBlend) * (1 - Math.exp(-dt * 4.8));
      if (Math.abs(shop - this.terminalBlend) < .004 || centered) this.terminalBlend = shop;
      rigChanged = true;
    }
    this.focusY += (y + .65 * this.terminalBlend - this.focusY) * (1 - Math.exp(-dt * 7));
    if (this.zoomNow !== this.zoom) {
      this.zoomNow += (this.zoom - this.zoomNow) * (1 - Math.exp(-dt * 9));
      if (Math.abs(this.zoom - this.zoomNow) < 0.002) this.zoomNow = this.zoom;
      rigChanged = true;
    }
    if (rigChanged) this.place();
    if (this.terminalBlend > 0) {
      // Orbit around the shopper at the same distance. The thumbstick uses this same yaw.
      this.yaw = THREE.MathUtils.lerp(this.streetYaw, this.windowYaw + .08 * this.streetYaw, this.terminalBlend);
      this.camOffset.x = Math.sin(this.yaw) * this.flatDistance;
      this.camOffset.z = Math.cos(this.yaw) * this.flatDistance;
    }
    if (centered || home) this.aim.set(x,0,z);
    else this.lead(this.aim, x, z);
    this.cameraMoving = this.aim.distanceToSquared(this.focus) > 0.0025 || rigChanged;
    this.focus.x += (this.aim.x - this.focus.x) * k;
    this.focus.z += (this.aim.z - this.focus.z) * k;
    this.camera.position.set(this.focus.x + this.camOffset.x, this.camOffset.y + this.focusY, this.focus.z + this.camOffset.z);
    this.camera.lookAt(this.focus.x, 0.6 + this.focusY, this.focus.z);
    this.placeSun();
    this.fall(dt);
  }

  /**
   * The sun's shadow box follows the camera, moved only in whole shadow-map texels as seen from
   * the sun. Sliding it smoothly made every shadow edge crawl and shimmer as the player walked.
   */
  private placeSun() {
    const sc = this.sun.shadow.camera;
    const texel = (sc.right - sc.left) / this.sun.shadow.mapSize.x;
    SUN_P.set(this.focus.x, this.focusY, this.focus.z - 2);
    const u = Math.round(SUN_P.dot(SUN_X) / texel) * texel;
    const v = Math.round(SUN_P.dot(SUN_Y) / texel) * texel;
    // Keep static casters at the same depth between updates. Each step is also an
    // integer number of depth values on a 16-bit shadow buffer.
    const depthStep = (sc.far - sc.near) * 1024 / 65535;
    const w = Math.round(SUN_P.dot(SUN_Z) / depthStep) * depthStep;
    SUN_P.copy(SUN_X).multiplyScalar(u).addScaledVector(SUN_Y, v).addScaledVector(SUN_Z, w);
    this.sun.target.position.copy(SUN_P);
    this.sun.position.copy(SUN_P).addScaledVector(SUN_DIR, -SUN_DIST);
    this.sun.target.updateMatrixWorld();
  }

  /** Eases the sky toward a kind of weather; `now` jumps there. */
  setWeather(kind: WeatherKind, dt: number, now = false) {
    const k = now ? 1 : 1 - Math.exp(-dt * 0.9);
    this.mist += ((kind==='mist'?1:kind==='squall'?.55:kind==='drizzle'?.25:0)-this.mist)*k;
    this.gust += ((kind==='squall'?1:0)-this.gust)*k;
    this.cloud += ((kind === 'rain' || kind==='squall' ? 1 : kind==='drizzle'?.78:kind==='mist'?.54 : kind === 'snow' ? 0.85 : kind === 'cloudy' ? 0.7 : 0) - this.cloud) * k;
    this.flakes += ((kind === 'snow' ? 1 : 0) - this.flakes) * k;
    this.wet += ((kind === 'rain' || kind==='squall' ? 1 : kind==='drizzle'?.42:0) - this.wet) * k;
    const damp=this.roadWetness;
    const rate=this.wet>damp.value ? .45 : kind==='heat' ? .22 : .065;
    damp.value += (this.wet-damp.value)*(now ? 1 : 1-Math.exp(-rate*dt));
    this.hot += ((kind === 'heat' ? 1 : 0) - this.hot) * k;
  }

  /** The street dims a little while the power is out, and comes back with a quick fade. */
  setPower(on: boolean, dt: number) {
    this.dim += ((on ? 0 : 1) - this.dim) * (1 - Math.exp(-dt * 6));
  }

  /** Rain streaks (and snowflakes) in a box that follows the camera's focus. */
  private fall(dt: number) {
    const fog=this.scene.fog as THREE.Fog;
    fog.near=this.clearNear-(this.behind?18:12)*this.mist;
    fog.far=this.clearFar-(this.behind?24:44)*this.mist;
    this.snowfall.update(dt, this.flakes, this.focus.x, this.focus.z, 22 * Math.max(1, this.zoomNow), 1 - this.night);
    const on = this.wet > 0.02;
    this.rain.visible = on;
    if (!on) return;
    (this.rain.material as THREE.LineBasicMaterial).opacity = 0.5 * this.wet;
    const wind=.17 + this.gust*(.52+.18*Math.sin(this.rainT*.36));
    const travel=dt*(9+12*this.wet);
    this.rainT+=travel;
    this.drift+=wind*travel;
    const pos = this.rain.geometry.getAttribute('position') as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    // Wrap a world-space field around the camera so drops do not move with the car.
    const span = this.behind ? 17 : 36;
    const wrap=(n:number)=>n-2*span*Math.floor((n+span)/(2*span));
    const length=.12+.65*this.wet;
    for (let i = 0; i < RAIN_DROPS; i++) {
      const x=this.focus.x+wrap(this.rainSeed[i*3]*2*span+this.drift-this.focus.x);
      const z=this.focus.z+wrap(this.rainSeed[i*3+1]*2*span-this.focus.z);
      const y=this.focusY+16-((this.rainT+this.rainSeed[i*3+2]*16+this.focusY)%16);
      const j = i * 6;
      a[j] = x; a[j + 1] = y; a[j + 2] = z;
      a[j + 3] = x + wind*length; a[j + 4] = y - length; a[j + 5] = z;
    }
    pos.needsUpdate = true;
  }

  /** clock: 0..1 through the day. */
  setTime(clock: number) {
    let a = DAY_KEYS[0];
    let b = DAY_KEYS[DAY_KEYS.length - 1];
    for (let i = 0; i < DAY_KEYS.length - 1; i++) {
      if (clock >= DAY_KEYS[i].t && clock <= DAY_KEYS[i + 1].t) { a = DAY_KEYS[i]; b = DAY_KEYS[i + 1]; break; }
    }
    const k = b.t === a.t ? 0 : (clock - a.t) / (b.t - a.t);
    const sky = cA.set(a.sky).lerp(cB.set(b.sky), k);
    (this.scene.background as THREE.Color).copy(sky);
    (this.scene.fog as THREE.Fog).color.copy(sky);
    this.sun.color.copy(cA.set(a.sun).lerp(cB.set(b.sun), k));
    this.sun.intensity = a.sunI + (b.sunI - a.sunI) * k;
    this.hemi.color.copy(cA.set(a.hemi).lerp(cB.set(b.hemi), k));
    this.hemi.groundColor.copy(cA.set(a.ground).lerp(cB.set(b.ground), k));
    this.hemi.intensity = a.hemiI + (b.hemiI - a.hemiI) * k;
    const sunI = this.sun.intensity;
    this.night = Math.max(0, Math.min(1, (1.5 - sunI) / 1.0));
    // Weather on top of the time of day. Clouds only matter while there is daylight to block.
    const day = 1 - this.night;
    const bg = this.scene.background as THREE.Color;
    if (this.cloud > 0.001) {
      bg.lerp(OVERCAST, this.cloud * (0.35 + 0.3 * day));
      (this.scene.fog as THREE.Fog).color.copy(bg);
      this.sun.intensity *= 1 - 0.5 * this.cloud;
      this.sun.color.lerp(OVERCAST, 0.5 * this.cloud);
      this.hemi.color.lerp(OVERCAST, 0.35 * this.cloud);
    }
    if (this.mist>.001) {
      bg.lerp(cA.set(0x53677a).lerp(cB.set(0xd3e5e2),day),this.mist*.7);
      bg.lerp(cA.set(0x293e56),this.gust*.32);
      (this.scene.fog as THREE.Fog).color.copy(bg);
      this.sun.intensity *= 1-.34*this.mist;
      this.hemi.intensity *= 1-.17*this.gust;
    }
    const cover = this.snow.cover;
    if (cover > 0.001) {
      bg.lerp(WINTER_SKY, 0.35 * cover * day);
      (this.scene.fog as THREE.Fog).color.copy(bg);
      this.hemi.groundColor.lerp(SNOW_BOUNCE, 0.7 * cover);
      this.sun.color.lerp(WINTER_SUN, 0.3 * cover);
    }
    if (this.hot > 0.001 && day > 0) {
      const h = this.hot * day;
      bg.lerp(HAZE, 0.22 * h);
      (this.scene.fog as THREE.Fog).color.copy(bg);
      this.sun.color.lerp(HAZE, 0.4 * h);
      this.sun.intensity *= 1 + 0.12 * h;
    }
    if (this.dim > 0.001) {
      this.hemi.intensity *= 1 - 0.2 * this.dim;
      this.sun.intensity *= 1 - 0.1 * this.dim;
    }
    setCarShadowLight(SUN_DIR, this.sun.intensity);
  }

  // Only cut away a vehicle that actually intersects the camera-to-rider
  // segment. Restore visibility before the next simulation or hit test.
  private cutaways:THREE.Mesh[]=[];
  private sight=new THREE.Line3();
  private inverse=new THREE.Matrix4();
  private ray=new THREE.Ray();
  private hit=new THREE.Vector3();
  private bounds=new THREE.Box3();
  cutVehicle(mesh:THREE.Mesh,p:THREE.Vector3Like){
    if(!mesh.visible || Math.abs(mesh.position.x-p.x)>14 || Math.abs(mesh.position.z-p.z)>14)return false;
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
    mesh.updateWorldMatrix(true,false);
    this.inverse.copy(mesh.matrixWorld).invert();
    this.sight.start.set(p.x,p.y+1.04,p.z).applyMatrix4(this.inverse);
    this.sight.end.copy(this.camera.position).applyMatrix4(this.inverse);
    this.bounds.copy(mesh.geometry.boundingBox!).expandByScalar(.22);
    this.ray.origin.copy(this.sight.start);
    this.sight.delta(this.ray.direction).normalize();
    if(!this.bounds.containsPoint(this.sight.end) &&
      (!this.ray.intersectBox(this.bounds,this.hit) || this.hit.distanceToSquared(this.sight.start)>this.sight.distanceSq()))return false;
    this.cutaways.push(mesh);
    mesh.visible=false;
    return true;
  }

  render(frameMs: number, dt: number) {
    this.frameAvg += (Math.min(100, frameMs) - this.frameAvg) * 0.05;
    // A paced 30 Hz browser keeps delivering 33 ms frames even at the
    // lowest resolution. Distinguish that cadence from missed deadlines.
    this.steady30=THREE.MathUtils.clamp(this.steady30+
      (Math.abs(frameMs-1000/30)<2.5 ? 1 : -5),0,30);
    const paced30=this.steady30>=18 && this.frameAvg<36;
    this.ratioTimer += dt;
    this.raiseHold -= dt;
    // Under load, reuse the last shadow map between updates. Movement and input still run every frame.
    const shadow = this.sun.shadow;
    this.shadowAge += frameMs;
    // Resume full-rate shadows only after the renderer has sustained enough headroom.
    // Otherwise every cheap frame around the threshold can trigger another expensive one.
    if (this.quality !== 'auto') shadow.autoUpdate = true;
    else if(paced30 || this.frameAvg < 17.5) shadow.autoUpdate=true;
    else if (this.frameAvg > 21) shadow.autoUpdate = false;
    if (shadow.autoUpdate || this.shadowAge >= 1000 / 15 || !shadow.map) {
      shadow.needsUpdate = true;
      this.shadowAge = 0;
    }
    if (this.ratioTimer > 1.5 && this.quality === 'auto') {
      this.ratioTimer = 0;
      let next = this.ratio;
      if (!paced30 && this.frameAvg > 25 && this.ratio > 0.7) {
        const target = Math.min(this.ratio - 0.1, this.ratio * Math.sqrt(18 / this.frameAvg));
        next = Math.max(0.7, Math.round(target * 10) / 10);
        this.drops++;
        this.raiseHold = Math.min(120, 8 * 2 ** this.drops);
      } else if (!this.cameraMoving && this.frameAvg < 17.2 && this.raiseHold <= 0 && this.ratio < this.maxRatio) {
        next = Math.min(this.maxRatio, Math.round((this.ratio + 0.1) * 10) / 10);
        this.raiseHold = 6;
      }
      if (next !== this.ratio) {
        this.ratio = next;
        this.renderer.setPixelRatio(next);
      }
    }
    try {this.renderer.render(this.scene, this.camera);}
    finally {
      for(const mesh of this.cutaways)mesh.visible=true;
      this.cutaways.length=0;
    }
  }

  get pixelRatio() { return this.ratio; }

  /**
   * Low: no sun shadows and a pixel ratio of at most 1.25, for older phones. High: the sharpest
   * picture the screen can show (up to 2.5) and a large shadow map, never lowered. Auto: as sharp
   * as 2, lowered by itself while frames are slow.
   */
  setQuality(q: 'auto' | 'low' | 'high') {
    this.quality = q;
    const dpr = window.devicePixelRatio || 1;
    const budget=Math.sqrt(2400000/(Math.max(1,this.width)*Math.max(1,this.height)));
    this.maxRatio = q === 'low' ? Math.min(dpr, 1.25) : q === 'high' ? Math.min(dpr, 2.5) : Math.min(dpr, 2,Math.max(.85,budget));
    this.sun.castShadow = q !== 'low';
    const size = q === 'high' ? 2048 : this.coarse ? 1024 : 1536;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.setScalar(size);
      this.sun.shadow.map?.dispose();
      (this.sun.shadow as any).map = null;
    }
    this.drops = 0;
    this.raiseHold = 0;
    this.ratio = q === 'auto' && this.coarse ? Math.min(1.5, this.maxRatio) : this.maxRatio;
    this.shadowAge = Infinity;
    this.frameAvg = 16;
    this.steady30=0;
    this.ratioTimer = 0;
    if (this.renderer.getPixelRatio() !== this.ratio) this.renderer.setPixelRatio(this.ratio);
  }

  /** Pixels per metre at one metre from the camera: turns a night halo's size into a point size. */
  get haloScale() {
    return this.renderer.domElement.height / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
  }
}
