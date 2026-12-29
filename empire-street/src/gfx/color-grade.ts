import * as THREE from 'three';

// Only the world renderer opts into Three's custom curve. Portraits, HUD,
// shadow maps and the other renderers keep their original color spaces.
export function gradeWorld(renderer: THREE.WebGLRenderer) {
  const chunks = THREE.ShaderChunk;
  const hook = 'vec3 CustomToneMapping( vec3 color ) { return color; }';
  chunks.tonemapping_pars_fragment = chunks.tonemapping_pars_fragment.replace(hook, `
    vec3 CustomToneMapping(vec3 color) {
      // Work in linear light, before fog and output encoding. Split tone
      // neutral surfaces without turning lit windows or lamps pure white.
      vec3 c = max(color * toneMappingExposure, vec3(0.0));
      // Reduce yellow in foliage, retaining the red and gold shop colors.
      float green = max(0.0, c.g - max(c.r, c.b));
      c += green * vec3(-0.13, -0.06, 0.16);
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float light = smoothstep(0.025, 0.55, luma);
      c = max(c, vec3(0.0));
      c *= mix(vec3(0.91, 1.01, 1.10), vec3(1.04, 1.01, 0.96), light);
      c *= 0.93 + 0.16 * smoothstep(0.02, 0.36, luma);
      c += vec3(0.0015, 0.003, 0.006) * (1.0 - light);
      // A soft knee leaves detail in sunlit pavement and reflected light.
      vec3 excess = max(c - 0.72, vec3(0.0));
      return min(c, vec3(0.72)) + excess / (1.0 + 3.57 * excess);
    }
  `);
  renderer.toneMapping = THREE.CustomToneMapping;
}

// One seamless cloud field, shared across weather changes. Mipmaps keep
// fine cloud edges stable near the horizon and while turning the camera.
function cloudField() {
  const size = 256;
  const field = new Float32Array(size * size);
  let seed = 271828;
  for (let cells = 4, gain = .46; cells <= 128; cells *= 2, gain *= .56) {
    const grid = new Float32Array(cells * cells);
    for (let i = 0; i < grid.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      grid[i] = seed / 4294967296;
    }
    const at = (x:number, y:number) => grid[(y % cells)*cells + x % cells];
    for (let y = 0; y < size; y++) {
      const v = y * cells / size, j = Math.floor(v);
      const fy = THREE.MathUtils.smoothstep(v-j, 0, 1);
      for (let x = 0; x < size; x++) {
        const u = x * cells / size, i = Math.floor(u);
        const fx = THREE.MathUtils.smoothstep(u-i, 0, 1);
        const a = THREE.MathUtils.lerp(at(i,j),at(i+1,j),fx);
        const b = THREE.MathUtils.lerp(at(i,j+1),at(i+1,j+1),fx);
        field[y*size+x] += gain * THREE.MathUtils.lerp(a,b,fy);
      }
    }
  }
  const data = Uint8Array.from(field, v => Math.min(255, v * 255));
  const map = new THREE.DataTexture(data, size, size, THREE.RedFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipMapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Draw behind opaque geometry so buildings and trees occlude the sun.
// Sunlight passing through gaps in the clouds forms soft radial shafts.
export function skyDome(horizon: THREE.Color) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      horizon: {value:horizon}, zenith: {value:new THREE.Color()},
      clouds: {value:cloudField()}, sunDir: {value:new THREE.Vector3()},
      sakuraSky:{value:null as THREE.Texture|null}, spring:{value:0},
      wind: {value:0}, cover: {value:0}, daylight: {value:1}, haze: {value:0}
    },
    side: THREE.BackSide, depthWrite: false, toneMapped: false,
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position = clip.xyww;
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform vec3 horizon, zenith, sunDir;
      uniform sampler2D clouds,sakuraSky;
      uniform float spring;
      uniform float wind, cover, daylight, haze;
      void main() {
        vec3 ray = normalize(direction);
        float y = max(ray.y, 0.0);
        vec3 sky = mix(horizon, zenith, smoothstep(0.0, .59, y));
        vec2 uv = ray.xz * .32 / (.13 + y) + vec2(wind, .36*wind);
        float cloud = texture2D(clouds,uv).r;
        float detail = texture2D(clouds,uv*2.9-vec2(wind*.55,0.)).r;
        float density = .76*cloud + .24*detail + .21*cover;
        float veil = smoothstep(.005,.135,y) * (1.0-.83*haze);
        float opacity = smoothstep(.51,.66,density) * veil;
        float silver = smoothstep(.45,.61,density)*(1.-smoothstep(.61,.8,density));
        float warm = 1.-smoothstep(.06,.48,sunDir.y);
        vec3 sunlight = mix(vec3(1.,.96,.79),vec3(1.,.54,.24),warm);
        vec3 shade = mix(zenith*.72, vec3(.38,.48,.61),daylight);
        vec3 edge = mix(horizon*.62, mix(vec3(1.,.99,.96),vec3(1.,.65,.49),warm),daylight);
        vec3 vapor = mix(shade,edge,clamp(.24+silver*.67-cover*.27,0.,1.));
        sky = mix(sky,vapor,opacity*.86);

        float radius = length(ray-sunDir);
        float light = smoothstep(-.06,.07,sunDir.y)*(1.-cover*.96)*(1.-haze*.84);
        vec3 spoke = (ray-sunDir)/max(.001,radius);
        float gaps = texture2D(clouds,spoke.xy*.42+spoke.z*.58+wind).r;
        float shafts = smoothstep(.38,.7,gaps)*smoothstep(.03,.12,radius);
        float glow = exp(-radius*4.2)*(.30+.26*shafts) + exp(-radius*17.)*.52;
        float disk = 1.-smoothstep(.014,.034,radius);
        vec3 beam = sunlight*glow + vec3(1.25,1.02,.70)*disk;
        if(spring>.001){
          float az=atan(-ray.x,ray.z);
          float alt=asin(clamp(ray.y,-1.,1.));
          // Four mirrored banks meet continuously around the horizon.
          float sweep=asin(sin(2.*az+wind*.16))/1.571;
          vec2 at=vec2(.5+.48*sweep,alt*1.31+.04+.028*sin(3.*az+wind));
          float fade=smoothstep(.0,.085,alt)*(1.-smoothstep(.51,.69,alt));
          vec3 cloudPaint=texture2D(sakuraSky,at).rgb;
          float pearl=dot(cloudPaint,vec3(.25,.62,.13));
          float lowSun=1.-smoothstep(.0,.46,abs(sunDir.y));
          vec3 tint=mix(vec3(1.),vec3(1.32,.72,.64),lowSun);
          vec3 lit=mix(cloudPaint*tint,pearl*vec3(.51,.63,.82),cover);
          vec3 dusk=pearl*vec3(.055,.075,.17)+horizon*.15;
          sky=mix(sky,mix(dusk,lit,daylight),fade*spring*(.38+.62*daylight));
        }
        float darkness=1.-smoothstep(.0,.55,daylight);
        if(darkness>.001 && y>.0){
          float visibility=darkness*(1.-.87*cover)*(1.-.93*haze)*smoothstep(.01,.17,y);
          vec3 moon=normalize(vec3(-.35,.35,-1.05));
          float dist=length(ray-moon);
          float rim=1.-smoothstep(.032,.036,dist);
          float cloudMask=1.-.79*opacity;
          sky+=visibility*cloudMask*vec3(.68,.81,1.)*(rim*1.35+.23*exp(-dist*10.)+.27*exp(-dist*37.));
          vec3 grid=ray*83.;
          vec3 cell=floor(grid);
          float hash=fract(sin(dot(cell,vec3(17.13,61.7,47.6)))*4375.72);
          float pin=1.-smoothstep(.025,.145,length(fract(grid)-.5));
          sky+=vec3(.79,.91,1.)*pin*step(.79,hash)*visibility*cloudMask;
        }
        sky += beam*light*(1.-.9*opacity)*smoothstep(-.035,.045,ray.y);
        gl_FragColor = vec4(sky,1.);
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), material);
  dome.frustumCulled = false;
  dome.renderOrder = 10000;
  return dome;
}
