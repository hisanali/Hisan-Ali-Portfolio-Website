import {ridgeHeight,ridgeSlope} from '../config/ridge';
import * as THREE from 'three';
import { Film } from './film';
import { gradeWorld, skyDome } from './color-grade';
import type { WeatherKind } from '../config/types';
import { setCarShadowLight } from './car-shadow';
import { Snow, Snowfall } from './snow';

// Renderer, camera rig, lighting and the day/night cycle. Also owns adaptive
// resolution: the pixel ratio is lowered when frames run long and raised again
// when there is headroom.

const DAY_KEYS: { t: number; sky: number; sun: number; sunI: number; hemi: number; hemiI: number; ground: number }[] = [
  { t: 0,    sky: 0x122542, sun: 0x87bafa, sunI: .42, hemi: 0x93afe1, hemiI: .81, ground: 0x595978 },
  { t: .22,  sky: 0x444776, sun: 0xb4bfff, sunI: .50, hemi: 0x9cafe4, hemiI: .85, ground: 0x615d80 },
  { t: .30,  sky: 0xffc6a0, sun: 0xffc391, sunI: 1.5, hemi: 0xf7e4e3, hemiI: 1.34, ground: 0xb39aa6 },
  { t: .40,  sky: 0x86d7fa, sun: 0xffefd3, sunI: 2.3, hemi: 0xddf4ff, hemiI: 1.46, ground: 0xbabfcb },
  { t: .68,  sky: 0x7acff7, sun: 0xffebc7, sunI: 2.3, hemi: 0xddf4ff, hemiI: 1.46, ground: 0xbabfcb },
  { t: .80,  sky: 0xffa485, sun: 0xffac63, sunI: 1.5, hemi: 0xffdee1, hemiI: 1.32, ground: 0x9e8da9 },
  { t: .86,  sky: 0x885e91, sun: 0xff9d76, sunI: .88, hemi: 0xb6b1ed, hemiI: 1.05, ground: 0x74668b },
  { t: .90,  sky: 0x303f73, sun: 0x95bdff, sunI: .55, hemi: 0x98b3e5, hemiI: .89, ground: 0x595e83 },
  { t: 1,    sky: 0x122542, sun: 0x87bafa, sunI: .42, hemi: 0x93afe1, hemiI: .81, ground: 0x595978 },
];

const cA = new THREE.Color();
const cB = new THREE.Color();
const OVERCAST = new THREE.Color(0x819ab1);
const STORM_NIGHT = new THREE.Color(0x203450);
const HAZE = new THREE.Color(0xffdfa6);
const RAIN_DROPS = 650;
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
// Keep saved zoom settings and both endpoints. Pull the middle of the
// walking range in without switching modes as the player crosses a door.
function streetZoom(z:number){
  const weight=Math.max(0,Math.min((z-1)/.28,(1.6-z)/.32));
  return z-.15*weight;
}
export const ZOOMS: { id: number; name: string }[] = [
  { id: 1, name: 'Close' },
  { id: ZOOM_DEFAULT, name: 'Medium' },
  { id: 1.6, name: 'Far' },
];

/** Where the sunlight comes from: down and away from the camera's side of the street. */
const SUN_DIR = new THREE.Vector3(12, -26, -11).normalize();
const SUN_DIST = Math.hypot(12, 26, 11);
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const cApex=new THREE.Vector3(.35,-1,1.05).normalize();
const SUN_Z = SUN_DIR.clone().negate();
const SUN_X = new THREE.Vector3().crossVectors(WORLD_UP, SUN_Z).normalize();
const SUN_Y = new THREE.Vector3().crossVectors(SUN_Z, SUN_X);
const SUN_P = new THREE.Vector3();

export class Stage {
  renderer: THREE.WebGLRenderer;
  /** Everything a frame does short of drawing it. */
  rehearsing = false;
  scene = new THREE.Scene();
  readonly sky = skyDome(new THREE.Color());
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
  /** The last second or so of frames, to tell a phone that is slow from one that only stumbled. */
  private readonly recent = new Float32Array(72).fill(16);
  private slot = 0;
  /** Checks in a row that found every usual frame late. */
  private late = 0;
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
  // Development character preview releases to the normal chase camera on movement.
  kitPreview=false;
  castCloseup=false;
  private kitBlend=0;
  private boom = 0;
  private boomHold=0;
  private bearing = 0;

  private touchLook=false;
  /** Keep behind the car by itself, because both thumbs are busy driving. */
  trailing=false;
  private looked=0;
  get manualLook(){return this.behind && !this.trailing && (this.touchLook || this.coarse);}
  useTouchLook(){this.touchLook=true;}
  private orbitY=0;
  private orbitX=0;
  orbit(dx:number,dy:number){
    const angle=-dx*.006;
    this.yaw+=angle;
    this.orbitX+=angle;
    this.looked=1.2;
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
    // A solid canvas: whatever is fading must thin out against the city, not against the page behind it.
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance' });
    this.renderer = new THREE.WebGLRenderer({ canvas, ...(context && { context }), antialias: true, powerPreference: 'high-performance' });
    // Reading every shader's log back holds up the first picture; only the development build needs it.
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV;
    this.maxRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.ratio = this.maxRatio;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    gradeWorld(this.renderer);
    this.film = new Film(this.renderer, coarse);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 140);
    this.scene.background = this.sky.material.uniforms.horizon.value;
    this.scene.add(this.sky);
    this.scene.fog = new THREE.Fog(0xa9defa, 46, 110);

    this.hemi = new THREE.HemisphereLight(0xe9f6ff, 0xc8bfa6, 1.4);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xfff3dd, 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -17; sc.right = 17; sc.top = 17; sc.bottom = -17; sc.near = 1; sc.far = 70;
    // Three rebuilds the projection when allocating the shadow texture.
    const updateProjection=sc.updateProjectionMatrix.bind(sc);
    sc.updateProjectionMatrix=()=>{
      updateProjection();
      this.alignShadowProjection();
    };
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.radius = 3;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    for (let i = 0; i < this.rainSeed.length; i++) this.rainSeed[i] = Math.random();
    const drops = new THREE.BufferGeometry();
    drops.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RAIN_DROPS * 6), 3));
    drops.setAttribute('color',new THREE.BufferAttribute(new Float32Array(RAIN_DROPS*8),4).setUsage(THREE.DynamicDrawUsage));
    this.rain = new THREE.LineSegments(drops, new THREE.LineBasicMaterial({
      color: 0xdbeaff, vertexColors:true, transparent:true, opacity:0, depthWrite:false, fog:false
    }));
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
    const z = THREE.MathUtils.lerp(streetZoom(this.zoomNow),this.zoomNow,Math.max(this.homeBlend,this.terminalBlend));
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
        half = Math.max(half, Math.abs(hit.x) + .65*height + 1, Math.abs(hit.z) + .45*height + 1);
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

  // Project a pavement arrival onto the screen axis through the door.
  // Use the street angle even when travelling from a different interior.
  doorOffset(distance: number) {
    return this.chase ? 0 : Math.tan(this.streetYaw) * distance;
  }

  setView(view: CameraView) {
    this.chase = view === 'chase'; this.inside = false;
    this.streetYaw = view === 'right' ? VIEW_YAW : view === 'left' ? -VIEW_YAW : 0;
    this.resize();
  }

  private lastStreetX = NaN;
  private lastStreetZ = NaN;
  private lookX = 0;
  private lookZ = 0;
  private guideX = 0;
  private guideZ = 0;

  // Track translation directly. Smooth only the look-ahead, including when reversing.
  private trackStreet(x:number,z:number,dt:number,y:number) {
    const dx=x-this.lastStreetX, dz=z-this.lastStreetZ;
    this.lastStreetX=x;
    this.lastStreetZ=z;
    const travel=Math.hypot(dx,dz);
    if(!Number.isFinite(travel) || travel>Math.max(2,dt*50)){
      this.guideX=this.guideZ=this.lookX=this.lookZ=0;
      this.focus.set(x,0,z);
      this.focusY=y;
      return;
    }
    const speed=travel/Math.max(.001,dt);
    const halfHeight=this.camOffset.length()*Math.tan(this.camera.fov*Math.PI/360);
    const span=halfHeight*Math.min(1,this.camera.aspect);
    const distance=span*(.18+.13*THREE.MathUtils.smoothstep(speed,5,17))
      *THREE.MathUtils.smoothstep(speed,.15,3);
    const scale=distance/Math.max(.00001,travel);
    // Two cascaded exponential filters, integrated together for a constant
    // target over this frame. A reversal ramps in without swinging past it.
    const step=dt*(speed<.15?6:10);
    const decay=Math.exp(-step);
    const tx=dx*scale,tz=dz*scale;
    this.lookX=tx+decay*(this.lookX-tx+step*(this.guideX-tx));
    this.lookZ=tz+decay*(this.lookZ-tz+step*(this.guideZ-tz));
    this.guideX=tx+decay*(this.guideX-tx);
    this.guideZ=tz+decay*(this.guideZ-tz);
    this.focus.set(x+this.lookX,0,z+this.lookZ);
    // Follow the road surface at the framing point without pitching the camera.
    // Ignore abrupt drops beyond the guardrails and retain the rider's ground offset.
    let rise=0;
    if(this.land){
      const ground=this.land(x,z), cap=.3*Math.hypot(this.lookX,this.lookZ);
      rise=THREE.MathUtils.clamp(this.land(this.focus.x,this.focus.z)-ground,-cap,cap);
    }else if(x < -80 && z < 20){
      const ground=ridgeHeight(x,z);
      const cap=.22*Math.hypot(this.lookX,this.lookZ);
      const weight=(1-THREE.MathUtils.smoothstep(Math.abs(y-ground),.4,1.5))
        *(1-THREE.MathUtils.smoothstep(z,12,20));
      rise=weight*THREE.MathUtils.clamp(ridgeHeight(this.focus.x,this.focus.z)-ground,-cap,cap);
    }
    this.focusY+=(y+rise-this.focusY)*(1-Math.exp(-dt*(7+5*THREE.MathUtils.smoothstep(Math.abs(rise),0,.15))));
  }

  overlook(x:number,y:number,z:number,dt:number,zoom=false){
    const cam=this.camera;
    this.focus.set(x,0,z);this.focusY=y;
    this.behind=true;
    cam.position.set(x,y+(zoom?7:10),z-2.4);
    cam.fov=zoom?23:Math.min(78,Math.max(56,2*Math.atan(.61/cam.aspect)*180/Math.PI));
    cam.far=185;cam.updateProjectionMatrix();
    cam.lookAt(zoom?(x< -426?-447:-398):-426,y-(zoom?10:6),-290);
    this.placeSun();this.fall(dt);
  }

  snapTo(x: number, z: number) {
    this.behind = false;
    this.focus.set(x,0,z);
    this.lastStreetX=NaN;
    this.shadowAge = Infinity;
  }

  followBehind(p: import('../world/actors').Player, dt: number, walls: import('../world/nav').AABB[], _cars: import('../world/home-cars').HomeCars) {
    const {x,y,z,rot} = p;
    const driving = !!p.carSeat;
    const first = !this.behind;
    if(this.kitPreview){
      if(first)this.kitBlend=1;
      if(first)p.rot=Math.PI;
      if(driving||p.cycling||Math.hypot(p.vx,p.vz)>.01||this.manualLook)this.kitPreview=false;
    }
    this.behind = true;
    this.homeBlend = this.terminalBlend = 0;
    this.observingRunway = false;
    const cam = this.camera;
    this.zoomNow += (this.zoom-this.zoomNow)*(1-Math.exp(-dt*7));
    if (Math.abs(this.zoomNow-this.zoom)<.001) this.zoomNow=this.zoom;
    const framing=THREE.MathUtils.clamp(((driving?this.zoomNow:streetZoom(this.zoomNow))-ZOOM_DEFAULT)/.32,-1,1.25);
    if(!this.kitPreview)this.kitBlend=Math.max(0,this.kitBlend-dt*1.75);
    const mix=THREE.MathUtils.smoothstep(this.kitBlend,0,1);
    const fov=THREE.MathUtils.lerp((cam.aspect < 1 ? 65 : driving ? 56 : 62) + framing*6,cam.aspect<1?54:46,mix);
    if (this.land) this.vista = THREE.MathUtils.smoothstep(y, 18, 50);
    const inside = this.inside && driving && !!this.seat;
    if (inside) { if (!this.wasInside) { cam.fov = 0; this.orbitX = this.orbitY = 0; } }
    else if (first || this.wasInside || cam.fov !== fov || Math.abs(this.vista - this.vistaSet) > .02) {
      this.vistaSet = this.vista;
      cam.fov = fov;
      cam.near = .14;
      cam.far = this.land ? 620 + 640 * this.vista : 125;
      cam.updateProjectionMatrix();
      this.clearNear=31; this.clearFar=63;
      this.trafficViewRadius = 72;
    }
    this.wasInside = inside;
    // Walking direction must never steer the camera. A fixed screen basis
    // keeps a held diagonal straight even as the character turns to face it.
    const tracking=driving || p.cycling || p.passenger;
    if(first || tracking)this.bearing=this.kitPreview?Math.PI:rot+Math.PI;
    if(first || !tracking){this.orbitX=0;if(first)this.orbitY=0;}
    // A look to the side lasts a moment, then the view comes back behind the car.
    if(this.trailing && driving){
      this.looked=Math.max(0,this.looked-dt);
      if(!this.looked && Math.hypot(p.vx,p.vz)>.8)this.orbitX=Math.atan2(Math.sin(this.orbitX),Math.cos(this.orbitX))*Math.exp(-dt*2.2);
    }
    const delta = !first && (this.manualLook || !tracking) ? 0 : this.bearing + this.orbitX - this.yaw;
    const turn = Math.atan2(Math.sin(delta),Math.cos(delta));
    const bike=p.cycling||p.passenger;
    const turnLimit=(bike?2.4:3.6)*dt;
    this.yaw += first ? turn : THREE.MathUtils.clamp(turn*(1-Math.exp(-dt*(driving?7:bike?4:5))), -turnLimit, turnLimit);
    this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw));
    const sx = Math.sin(this.yaw), sz = Math.cos(this.yaw);
    const large = driving && p.seatForward > 0.4;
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
    // In the valley walls are solid from every side: the lens never goes into one, however close it is.
    const lens=this.lens, reach=lens?lens.reach(x,y,z,sx,sz,range):range, solid=!!lens&&reach<range-.01;
    clear=lens?(driving?Math.max(1.2,reach):reach):Math.max(driving?1.2:1.85,clear);
    if(first || clear<this.boom-.02)this.boomHold=.12;
    else this.boomHold=Math.max(0,this.boomHold-dt);
    if(first)this.boom=clear;
    else if(clear<this.boom || !this.boomHold){
      const change=(clear-this.boom)*(1-Math.exp(-dt*(clear<this.boom?8:3)));
      this.boom=solid&&clear<this.boom?clear:this.boom+THREE.MathUtils.clamp(change,-dt*6,dt*(lens?5:3));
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

    const portrait=import.meta.env.DEV&&this.castCloseup;
    const distance=THREE.MathUtils.lerp(flat,portrait?(cam.aspect<1?1.55:1.22):2.8,mix);
    const onDeck=this.land?0:THREE.MathUtils.smoothstep(-z,212,219)*(1-THREE.MathUtils.smoothstep(Math.abs(x+426),9,14));
    const grade=!tracking||this.manualLook?0:this.tunnel?0:this.land?THREE.MathUtils.clamp((this.land(x+sx*3,z+sz*3)-this.land(x-sx*3,z-sz*3))/6,-.3,.3)
      :z< -44&&x< -210?Math.tan(ridgeSlope(x,z))*sx:0;
    this.passPitch=THREE.MathUtils.damp(this.passPitch,grade,6,dt);
    const height=THREE.MathUtils.lerp(lift,portrait?1.49:1.32,mix)+onDeck*.85+distance*this.passPitch*.72;
    const target=THREE.MathUtils.lerp(aim,portrait?1.38:.92,mix)-ahead*this.passPitch*.72;
    const lead=ahead*(1-mix);
    // With its back to a wall the lens rises and looks over the player's head into the room.
    const near=lens&&!driving?1-THREE.MathUtils.smoothstep(flat,.35,1.9):0;
    // And with no room at all it looks out over their head, down the street.
    const over=near?1-THREE.MathUtils.smoothstep(flat,.12,.85):0;
    this.near=near;
    let up=this.focusY+THREE.MathUtils.lerp(height,THREE.MathUtils.lerp(2.95,2.3,over),near);
    if(!lens){this.headroom=Infinity;this.sill=-Infinity;}
    else {
      if(lens.low!==this.sill||lens.top===Infinity&&this.headroom>this.focusY+8)this.headroom=lens.top;
      this.sill=lens.low;
      // Heights ease as well, except where a ceiling or a floor would be crossed.
      this.headroom=first?lens.top:lens.top<this.headroom?Math.max(lens.top,Math.min(this.headroom,this.focusY+5)-dt*14):Math.min(lens.top,Math.max(this.headroom+dt*4,this.focusY+2));
      up=Math.max(Math.min(up,this.headroom),lens.tread);
      if(!first)up=this.focusY+this.lift+THREE.MathUtils.clamp(up-this.focusY-this.lift,-dt*9,dt*9);
      up=Math.max(Math.min(up,this.headroom),lens.low,lens.tread-.4);
      this.lift=up-this.focusY;
    }
    cam.position.set(this.focus.x+sx*distance,up,this.focus.z+sz*distance);
    // On a hillside, ride over the bank behind instead of looking through it.
    if(this.tunnel){const t=this.tunnel;cam.position.x=THREE.MathUtils.clamp(cam.position.x,t.x-t.wide,t.x+t.wide);cam.position.y=Math.min(cam.position.y,t.top);}
    else if(this.land)cam.position.y=Math.max(cam.position.y,this.land(cam.position.x,cam.position.z)+.75);
    const look=THREE.MathUtils.lerp(lead,1.9+4.1*over,near), eye=THREE.MathUtils.lerp(target,1.05+.45*over,near);
    this.pitch=Math.atan2(cam.position.y-this.focusY-eye,distance+look);
    cam.lookAt(this.focus.x-sx*look,this.focusY+eye,this.focus.z-sz*look);
    if (inside) this.sitInside();
    this.placeSun();
    this.fall(dt);
  }

  /** Whether the player would rather look out from their own seat, and the seat they are in, if its car has a room to look out of. */
  inside = false; private wasInside = false;
  seat?: { mesh: THREE.Object3D; x: number; y: number; z: number };
  get seated() { return this.wasInside; }
  private readonly gaze = new THREE.Vector3();
  private sitInside() {
    const cam = this.camera, { mesh, x, y, z } = this.seat!, fov = cam.aspect < 1 ? 80 : 68;
    if (cam.fov !== fov) { cam.fov = fov; cam.near = .09; cam.far = this.land ? 620 + 640 * this.vista : 125; cam.updateProjectionMatrix(); }
    const a = THREE.MathUtils.clamp(this.orbitX, -2.3, 2.3), b = THREE.MathUtils.clamp(-.21 - this.orbitY * .22, -.7, .35);
    mesh.updateMatrixWorld(); cam.position.set(x, y, z).applyMatrix4(mesh.matrixWorld);
    cam.lookAt(this.gaze.set(x + Math.sin(a) * Math.cos(b), y + Math.sin(b), z + Math.cos(a) * Math.cos(b)).applyMatrix4(mesh.matrixWorld));
  }

  /** How high the point the camera looks at is: the floor the player is standing on. */
  private focusY = 0;
  /** In the valley: how far and how high the camera behind the player may go without leaving the room. */
  lens?: { top: number; low: number; tread: number; reach(x: number, y: number, z: number, sx: number, sz: number, range: number): number };
  private headroom = Infinity;
  private sill = -Infinity;
  private lift = 0;
  /** 0..1: how close the lens has had to come to the player. */
  near = 0;
  /** Ground height of a hilly map. Undefined on the original street, which keeps its own ridge. */
  /** The same, near enough for a raindrop: it is asked about hundreds of them in every frame. */
  landing?: (x: number, z: number) => number;
  land?: (x: number, z: number) => number;
  /** Inside a railway tunnel: how deep, the nearest lamp, and the room there is for the lens. */
  tunnel?: { deep: number; lamp: number; x: number; wide: number; top: number; /** White strip lights rather than oil lamps. */ white?: boolean };
  /** 0..1: how much further one sees from high ground. */
  vista = 0;
  private vistaSet = 0;

  follow(x: number, z: number, dt: number, y = 0, area: CameraArea = 'street', windowBearing = 0) {
    if (this.behind) { this.behind=false; this.lastStreetX=NaN; this.place(); }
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
    if(area!=='street')this.focusY += (y + .65 * this.terminalBlend - this.focusY) * (1 - Math.exp(-dt * 7));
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
    this.aim.copy(this.focus);
    if(area==='street'){
      this.trackStreet(x,z,dt,y);
    }else{
      this.lastStreetX=NaN;
      const ahead=shop ? 2.6+4.2*(this.zoomNow-ZOOM_MIN)+5.4*this.terminalBlend : 0;
      this.focus.x+=(x-Math.sin(this.yaw)*ahead-this.focus.x)*k;
      this.focus.z+=(z-Math.cos(this.yaw)*ahead-this.focus.z)*k;
    }
    this.cameraMoving = this.aim.distanceToSquared(this.focus) > .000001 || rigChanged;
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
    // Project onto a fixed street grid along the light ray. A rotating light-space
    // grid resamples even stationary pavement as the sun crosses the sky.
    const sx=SUN_Z.x/SUN_Z.y, sz=SUN_Z.z/SUN_Z.y;
    const y=this.focusY;
    const x=Math.round((this.focus.x-y*sx)/texel)*texel;
    const z=Math.round((this.focus.z-2-y*sz)/texel)*texel;
    SUN_P.set(x+y*sx,y,z+y*sz);
    this.alignShadowProjection();
    this.sun.target.position.copy(SUN_P);
    this.sun.position.copy(SUN_P).addScaledVector(SUN_DIR, -SUN_DIST);
    this.sun.target.updateMatrixWorld();
  }

  private alignShadowProjection() {
    const sc=this.sun.shadow.camera;
    const sx=SUN_Z.x/SUN_Z.y, sz=SUN_Z.z/SUN_Z.y;
    // Express world (x - sx*y, -z + sz*y) in the shadow camera's right/up
    // basis. Keep its normal depth row for shadow bias and clipping.
    const m=sc.projectionMatrix.elements;
    m[0]=(SUN_X.x-sx*SUN_X.y)/sc.right;
    m[4]=(SUN_Y.x-sx*SUN_Y.y)/sc.right;
    m[1]=(sz*SUN_X.y-SUN_X.z)/sc.top;
    m[5]=(sz*SUN_Y.y-SUN_Y.z)/sc.top;
    sc.projectionMatrixInverse.copy(sc.projectionMatrix).invert();
  }

  /** Eases the sky toward a kind of weather; `now` jumps there. */
  setWeather(kind: WeatherKind, dt: number, now = false) {
    const k = now ? 1 : 1 - Math.exp(-dt * 0.9);
    this.mist += ((kind==='mist'?1:kind==='squall'?.55:kind==='drizzle'?.25:0)-this.mist)*k;
    this.gust += ((kind==='squall'?1:0)-this.gust)*k;
    this.cloud += ((kind === 'rain' || kind==='squall' ? 1 : kind==='drizzle'?.78:kind==='mist'?.54 : kind === 'snow' ? 0.85 : kind === 'cloudy' ? 0.7 : 0) - this.cloud) * k;
    this.flakes += ((kind === 'snow' ? 1 : 0) - this.flakes) * k;
    this.wet += ((kind === 'rain' || kind==='squall' ? 1 : kind==='drizzle'?.42:0) - this.wet) * k;
    this.sky.material.uniforms.wind.value += dt * (.002 + .003*this.cloud + .008*this.gust);
    const damp=this.roadWetness;
    const rate=this.wet>damp.value ? .45 : kind==='heat' ? .22 : .065;
    damp.value += (this.wet-damp.value)*(now ? 1 : 1-Math.exp(-rate*dt));
    this.hot += ((kind === 'heat' ? 1 : 0) - this.hot) * k;
  }

  /** The street dims a little while the power is out, and comes back with a quick fade. */
  setPower(on: boolean, dt: number) {
    this.dim += ((on ? 0 : 1) - this.dim) * (1 - Math.exp(-dt * 6));
  }

  /** Under a roof: where no rain falls, and how far the eyes have grown used to the softer light in there. */
  shelter?: (x: number, z: number) => boolean;
  private indoors = 0;
  setShelter(shelter: ((x: number, z: number) => boolean) | undefined, dt: number) {
    this.shelter = shelter; this.indoors += ((shelter ? 1 : 0) - this.indoors) * (1 - Math.exp(-dt * 3));
  }

  /** Rain streaks (and snowflakes) in a box that follows the camera's focus. */
  private skyBlend=0;
  private springLight=0;
  private passPitch=0;
  private loadingSpringSky=false;
  private fall(dt: number) {
    const fog=this.scene.fog as THREE.Fog;
    // Feather the horizon gradually. Leave the play area clear from above.
    const veil=Math.min(1,this.mist+.32*this.wet+.14*this.hot);
    fog.near=this.behind ? this.land ? THREE.MathUtils.lerp(70+90*this.vista,8,veil) : THREE.MathUtils.lerp(18,6,veil) : this.clearNear-12*veil;
    fog.far=this.behind ? this.land ? THREE.MathUtils.lerp(430+620*this.vista,70+50*this.vista,veil) : THREE.MathUtils.lerp(68,35,veil) : this.clearFar-44*veil;
    fog.near+=this.springLight*5;
    fog.far+=this.springLight*17;
    setCarShadowLight(SUN_DIR,this.sun.intensity,fog);
    this.snowfall.update(dt, this.flakes, this.focus.x, this.focus.z, 22 * Math.max(1, this.zoomNow), 1 - this.night);
    const on = this.wet > 0.02;
    this.rain.visible = on;
    if (!on) return;
    (this.rain.material as THREE.LineBasicMaterial).opacity = (.52-.19*this.night) * this.wet;
    const wind=.17 + this.gust*(.52+.18*Math.sin(this.rainT*.36));
    const travel=dt*(9+12*this.wet);
    this.rainT+=travel;
    this.drift+=wind*travel;
    const pos = this.rain.geometry.getAttribute('position') as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    // Wrap a world-space field around the camera so drops do not move with the car.
    const span = this.behind ? 17 : 36;
    const wrap=(n:number)=>n-2*span*Math.floor((n+span)/(2*span));
    const colors=this.rain.geometry.getAttribute('color') as THREE.BufferAttribute;
    const eye=this.camera.position;
    const long=.14+.29*this.wet+.14*this.gust;
    for (let i = 0; i < RAIN_DROPS; i++) {
      const x=this.focus.x+wrap(this.rainSeed[i*3]*2*span+this.drift-this.focus.x);
      const z=this.focus.z+wrap(this.rainSeed[i*3+1]*2*span-this.focus.z);
      const speed=.68+.52*this.rainSeed[i*3];
      const y=this.focusY+16-((this.rainT*speed+this.rainSeed[i*3+2]*16+this.focusY)%16);
      const floor=this.land?(this.landing??this.land)(x,z):this.snow.roofAt(x,z);
      const length=Math.min(long*speed,Math.max(0,y-floor));
      const distanceSq=(x-eye.x)**2+(y-eye.y)**2+(z-eye.z)**2;
      const fade=THREE.MathUtils.smoothstep(distanceSq,2.25,28)*(1-THREE.MathUtils.smoothstep(y-this.focusY,12,16));
      const alpha=y<=floor||this.shelter?.(x,z)?0:fade*(.45+.55*this.rainSeed[i*3+1]);
      colors.setXYZW(i*2,1,1,1,alpha*.06);
      colors.setXYZW(i*2+1,1,1,1,alpha);
      const j = i * 6;
      a[j] = x; a[j + 1] = y; a[j + 2] = z;
      a[j + 3] = x + wind*length/speed; a[j + 4] = y - length; a[j + 5] = z;
    }
    pos.needsUpdate = colors.needsUpdate = true;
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
    const lunar=THREE.MathUtils.smoothstep(this.night,.36,1);
    this.sun.color.lerp(cA.set(0xc9d9ff),lunar*.84);
    this.sun.intensity+=.26*lunar;
    this.hemi.color.lerp(cB.set(0x91a9ee),lunar*.46);
    this.hemi.intensity*=1-.11*lunar;
    const bg = this.scene.background as THREE.Color;
    if (this.cloud > 0.001) {
      bg.lerp(cA.copy(STORM_NIGHT).lerp(OVERCAST,day), this.cloud * (0.57 + 0.38 * day));
      (this.scene.fog as THREE.Fog).color.copy(bg);
      this.sun.intensity *= 1 - 0.5 * this.cloud;
      this.sun.color.lerp(OVERCAST, 0.5 * this.cloud);
      this.hemi.color.lerp(OVERCAST, 0.35 * this.cloud);
    }
    if (this.mist>.001) {
      bg.lerp(cA.set(0x53677a).lerp(cB.set(0xd3e5e2),day),this.mist*.7);
      bg.lerp(cA.set(0x293e56),this.gust*.48);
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

    const twilight = THREE.MathUtils.smoothstep(bg.r-bg.b, 0, .53);
    const dome=this.sky.material.uniforms;
    const angle=(clock-.27)*Math.PI/.56;
    dome.sunDir.value.set(Math.cos(angle),Math.sin(angle),.13+.34*Math.sin(angle)).normalize();
    // Follow the sun across the street. Compress low angles so the moving
    // shadow footprint stays inside its atlas even at the horizon.
    const east=clock<.27 || clock>.83
      ? -Math.cos(Math.PI*((clock+.17)%1)/.44) : Math.cos(angle);
    const garden=this.land?0:(1-THREE.MathUtils.smoothstep(Math.hypot(Math.max(0,Math.abs(this.focus.x-6)-33),this.focus.z-90),26,52))
      *day*(1-this.cloud)*(1-this.mist)*(1-cover);
    const spring=Math.max(garden,.55*day*(1-this.cloud)*(1-this.mist)*(1-cover));
    this.springLight=spring;
    if(!this.loadingSpringSky){
      this.loadingSpringSky=true;
      new THREE.TextureLoader().load(new URL('./sakura-sky.webp',import.meta.url).href,texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;
        dome.sakuraSky.value=texture;
      });
    }
    dome.spring.value=this.skyBlend*(1-.68*this.mist)*(1-.4*cover);
    if(spring>0){
      this.sun.color.lerp(cA.set(0xffc18a),spring*.68);
      this.sun.intensity*=1+spring*.82;
      this.hemi.color.lerp(cB.set(0xbcc8fa),spring*.52);
      this.hemi.intensity*=1-.19*spring;
    }
    SUN_DIR.set(-(.65+.58*spring)*east,-1,-.18-.27*Math.max(0,Math.sin(angle))).normalize();
    SUN_DIR.lerp(cApex,lunar).normalize();
    SUN_Z.copy(SUN_DIR).negate();
    SUN_X.crossVectors(WORLD_UP,SUN_Z).normalize();
    SUN_Y.crossVectors(SUN_Z,SUN_X);
    dome.daylight.value=day;
    dome.cover.value=this.cloud;
    const drift=this.snow.uniforms;
    drift.uSkyField.value=dome.clouds.value;
    drift.uSkyDrift.value.set(SUN_DIR.x,SUN_DIR.z,dome.wind.value,
      this.quality==='low'?0:.22*(1-this.night)*(1-this.cloud*.84)*(1-this.mist));
    dome.haze.value=this.mist;
    const zenith: THREE.Color = dome.zenith.value;
    zenith.set(0x08112b).lerp(cA.set(0x3187da),day)
      .lerp(cB.set(0x725fa7),twilight*.88)
      .lerp(bg,Math.min(1,this.mist*.8+this.cloud*.62+cover*.35));
    if(spring>0){
      const mist=this.scene.fog as THREE.Fog;

      mist.color.lerp(cA.set(0x948da0),spring*.88);
      zenith.lerp(cB.set(0x204480),spring*.87);
      dome.horizon.value.lerp(cA.set(0x7192bd),spring*.85);
    }
    if (this.indoors > 0.002) {
      const k = this.indoors;
      // By lamplight in the evening, not by the blue of the night sky.
      this.hemi.intensity *= 1 + k * (.42 + .62 * day);
      this.hemi.color.lerp(cA.set(0xfff6ea).lerp(cB.set(0xffd9ae), 1 - day), .9 * k); this.hemi.groundColor.lerp(cB.set(0xeadcc8), (.75 + .1 * day) * k);
    }
    if (this.tunnel) {
      // No sun in here: the light of the lamps, rising and falling as they pass.
      const k = this.tunnel.deep; this.sun.intensity *= 1 - k; this.hemi.intensity += ((.62 + .5 * this.tunnel.lamp) - this.hemi.intensity) * k;
      this.hemi.color.lerp(cA.set(this.tunnel.white ? 0xfff6e8 : 0xffc27e), .8 * k); this.hemi.groundColor.lerp(cB.set(this.tunnel.white ? 0xa9a59c : 0x6e4a34), .8 * k);
    }
    this.renderer.toneMappingExposure = 1.02 + this.night * .06;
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
    if(mesh.userData.openCar)return false; // Never hide the cabin under a separately batched occupant.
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

  /** 0..1: how plainly the sun throws shafts just now. */
  shafts = 0;
  /** What the picture has given up to keep moving: 0 nothing, 1 shading and reflections, 2 the glow too. */
  private eased = 0;
  private film!: Film;
  /** Draw the scene as the camera sees it, with everything that belongs to the picture. */
  paint(dt: number) {
    const u = this.sky.material.uniforms;
    this.film.render(this.scene, this.camera, dt, { night: this.night * (1 - this.dim), indoors: this.indoors, sun: u.sunDir.value, shafts: this.shafts, glow: this.sun.color, fogFar: (this.scene.fog as THREE.Fog).far });
  }

  render(frameMs: number, dt: number) {
    if(this.sky.material.uniforms.sakuraSky.value)this.skyBlend=Math.min(1,this.skyBlend+dt*.9);
    this.sky.visible = this.behind;
    // Something new coming into view holds up a frame or two. That says nothing about how fast this
    // device draws, so the usual frame decides, not the average: a stumble never blurs the picture.
    this.recent[this.slot] = Math.min(100, frameMs);
    this.slot = (this.slot + 1) % this.recent.length;
    if (this.slot % 12 === 0) this.frameAvg = Float32Array.from(this.recent).sort()[Math.floor(this.recent.length * 0.6)];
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
      this.late = !paced30 && this.frameAvg > 25 ? this.late + 1 : 0;
      // Under twenty frames a second at its softest, movement matters more than sharpness.
      const least = this.sharpEnough * (this.frameAvg > 48 && this.late > 3 ? 0.7 : 1);
      // Effects go before sharpness does.
      if (this.late > 1 && this.quality === 'auto' && this.film.most - this.eased > 0) { this.eased++; this.late = 0; this.raiseHold = 45; }
      else if (this.late > 1 && this.ratio > least) {
        const target = Math.min(this.ratio - 0.1, this.ratio * Math.max(0.85, Math.sqrt(18 / this.frameAvg)));
        next = Math.max(least, Math.round(target * 10) / 10);
        this.drops++;
        this.raiseHold = Math.min(45, 6 * 2 ** this.drops);
      } else if (!this.cameraMoving && this.frameAvg < 17.2 && this.raiseHold <= 0 && this.ratio < this.maxRatio) {
        next = Math.min(this.maxRatio, Math.round((this.ratio + 0.1) * 10) / 10);
        this.raiseHold = 6;
      }
      if (next !== this.ratio) {
        this.ratio = next;
        this.renderer.setPixelRatio(next);
      }
    }
    this.film.level = this.quality === 'low' ? 0 : Math.max(0, this.film.most - this.eased) as 0 | 1 | 2;
    try {if(!this.rehearsing)this.paint(dt);}
    finally {
      for(const mesh of this.cutaways)mesh.visible=true;
      this.cutaways.length=0;
    }
  }

  /** The sky as it is now, for whatever reflects it. */
  get look() { const u = this.sky.material.uniforms; return { zenith: u.zenith.value as THREE.Color, horizon: u.horizon.value as THREE.Color, clouds: u.clouds.value as THREE.Texture, sunDir: u.sunDir.value as THREE.Vector3, cover: u.cover.value as number, wind: u.wind.value as number }; }
  get sunColor() { return this.sun.color; }
  get hemiGround() { return this.hemi.groundColor; }
  get hemiPower() { return this.hemi.intensity; }
  /** 1 with the lamps on, less in a power cut. */
  get power() { return 1 - this.dim; }

  get pixelRatio() { return this.ratio; }

  /** The softest picture that still looks clean: a phone's fine screen shows every step below this as grain. */
  private get sharpEnough() {
    return Math.min(this.maxRatio, (window.devicePixelRatio || 1) >= 2 ? 1.5 : 1);
  }

  /**
   * Low: no sun shadows and a pixel ratio of at most 1.5, for older phones. High: the sharpest
   * picture the screen can show (up to 2.5) and a large shadow map, never lowered. Auto: as sharp
   * as 2, lowered by itself while frames are slow.
   */
  setQuality(q: 'auto' | 'low' | 'high') {
    this.quality = q;
    const dpr = window.devicePixelRatio || 1;
    const budget=Math.sqrt(2400000/(Math.max(1,this.width)*Math.max(1,this.height)));
    this.maxRatio = q === 'low' ? Math.min(dpr, 1.5) : q === 'high' ? Math.min(dpr, 2.5) : Math.min(dpr, 2,Math.max(.85,budget));
    this.sun.castShadow = q !== 'low';
    const size = q === 'high' ? 2048 : this.coarse ? 1024 : 1536;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.setScalar(size);
      this.sun.shadow.map?.dispose();
      (this.sun.shadow as any).map = null;
    }
    this.drops = 0;
    this.eased = 0;
    this.raiseHold = 0;
    this.ratio = this.maxRatio;
    this.shadowAge = Infinity;
    this.frameAvg = 16;
    this.recent.fill(16);
    this.late = 0;
    this.steady30=0;
    this.ratioTimer = 0;
    if (this.renderer.getPixelRatio() !== this.ratio) this.renderer.setPixelRatio(this.ratio);
  }

  /** Pixels per metre at one metre from the camera: turns a night halo's size into a point size. */
  get haloScale() {
    return this.renderer.domElement.height / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
  }
}
