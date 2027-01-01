// Shadows beyond arm's reach. The sharp shadow picture follows the player and covers a few metres; the others cover the street and are only drawn again when you have moved on or the sun has.
import * as THREE from 'three';
const C = THREE.ShaderChunk;
// the kept pictures are read with fewer looks than three.js takes: nine near you, five in the distance, turned a little from dot to dot so the edge stays soft
C.shadowmap_pars_fragment += `
#if NUM_DIR_LIGHT_SHADOWS > 2
float looks( sampler2D map, float bias, vec4 c, float r, int n ){ if( c.z > 1. || max( abs( c.x - .5 ), abs( c.y - .5 ) ) > .5 ) return 1.; float s = 0., a = 6.283 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ), z = c.z + bias;
	for( int i = 0; i < n; i ++ ){ float f = float( i ), q = sqrt( ( f + .5 ) / float( n ) ) * r; s += step( z, unpackRGBAToDepth( texture2D( map, c.xy + q * vec2( cos( a ), sin( a ) ) ) ) ); a += 2.39996; } return s / float( n ); }
#endif`;
// three pictures, one shadow: what moves near you, what stands near you, and the whole street, with soft change-overs
C.lights_fragment_begin = C.lights_fragment_begin.replace(/directionalLightShadow = directionalLightShadows\[ i \];[\s\S]*?: 1\.0;/, `#if UNROLLED_LOOP_INDEX == 0
		#ifdef THIN
		bool faces = true;
		#else
		bool faces = dot( geometryNormal, directLight.direction ) > 0.; // what looks away from the sun is dark already
		#endif
		if( faces && directLight.visible && receiveShadow ){ float s = 1.;
			#define DS( k ) getShadow( directionalShadowMap[ k ], directionalLightShadows[ k ].shadowMapSize, directionalLightShadows[ k ].shadowIntensity, directionalLightShadows[ k ].shadowBias, directionalLightShadows[ k ].shadowRadius, vDirectionalShadowCoord[ k ] )
			#define DE( k ) max( abs( vDirectionalShadowCoord[ k ].x - .5 ), abs( vDirectionalShadowCoord[ k ].y - .5 ) )
			float e0 = smoothstep( .44, .5, DE( 0 ) ); if( e0 < 1. ) s = mix( DS( 0 ), 1., e0 );
			#if NUM_DIR_LIGHT_SHADOWS > 2
			float e1 = smoothstep( .44, .495, DE( 1 ) ), k1 = 1., k2 = 1.; if( e1 < 1. ) k1 = looks( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowBias, vDirectionalShadowCoord[ 1 ], 2.1 / directionalLightShadows[ 1 ].shadowMapSize.x, 9 ); if( e1 > 0. ) k2 = mix( looks( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowBias, vDirectionalShadowCoord[ 2 ], 1.4 / directionalLightShadows[ 2 ].shadowMapSize.x, 5 ), 1., smoothstep( .42, .5, DE( 2 ) ) ); s *= mix( k1, k2, e1 );
			#endif
			directLight.color *= s; }
		#endif`).replace(/(directionalLight = directionalLights\[ i \];[\s\S]*?)RE_Direct\( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight \);/, `$1#if UNROLLED_LOOP_INDEX == 0
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#ifdef THIN
		reflectedLight.directDiffuse += directLight.color * BRDF_Lambert( material.diffuseColor ) * vec3( 1.15, 1.1, .62 ) * max( 0., - dot( geometryNormal, directLight.direction ) ) * THIN; // leaves and cloth let light through
		#endif
		#endif`);
/** Things that never move live on layer 1, their smallest parts on layer 2, everything else stays on layer 0. The sharp picture that is drawn every frame holds only layer 0;
 * the street close by and the street as a whole are kept, and drawn again when you have walked on, the sun has moved or something new has been built. */
export const still = (o, fine) => { o.userData.still = 1; o.layers.set(fine ? 2 : 1); };
class Kept {
  constructor(scene, R, size, far, mask, bias, normal, radius, ahead, slack) {
    this.R = R; this.ahead = ahead; this.slack = slack; this.back = far * .62; this.normal = normal / R; const l = this.light = new THREE.DirectionalLight(0, 0), S = l.shadow; l.castShadow = true; Object.assign(S.camera, { near: 1, far }); S.mapSize.setScalar(size); S.bias = bias; S.radius = radius; S.autoUpdate = false; this.at = new THREE.Vector3(1e9); this.dir = new THREE.Vector3(); this.mask = mask; this.n = 0; this.reach(R); scene.add(l, l.target);
  }
  reach(R) { this.R = R; const c = this.light.shadow.camera; Object.assign(c, { left: -R, right: R, top: R, bottom: -R }); c.updateProjectionMatrix(); this.light.shadow.normalBias = this.normal * R; this.at.x = 1e9; }
  follow(x, y, z, fx, fz, dir, again) { const X = x + fx * this.R * this.ahead, Z = z + fz * this.R * this.ahead; if (!again && Math.hypot(X - this.at.x, Z - this.at.z, y - this.at.y) < this.R * this.slack && this.dir.dot(dir) > .99998) return 0; const l = this.light; this.at.set(X, y, Z); this.dir.copy(dir); l.target.position.set(X, y, Z); l.position.copy(l.target.position).addScaledVector(dir, this.back); l.updateMatrixWorld(); l.target.updateMatrixWorld(); l.shadow.needsUpdate = true; this.n++; return 1; }
}
export class Cast {
  constructor(scene, tier, renderer, sun) {
    this.near = new Kept(scene, 14, tier ? 2048 : 1536, 190, 6, -.0002, .055, 1.6, .25, .30); this.wide = new Kept(scene, tier ? 88 : 64, tier ? 2048 : 1024, 420, 2, -.0006, tier ? .10 : .14, 1.1, .4, .2); this.light = this.wide.light; this.info = renderer.info; this.wait = 0;
    let eye = null; const only = (S, mask) => { const up = S.updateMatrices.bind(S); S.updateMatrices = (...a) => { up(...a); eye.layers.mask = mask; }; }; only(sun.shadow, 1); only(this.near.light.shadow, 6); only(this.wide.light.shadow, 2);
    const map = renderer.shadowMap, draw = map.render; map.render = function (lights, sc, cam) { const m = cam.layers.mask; eye = cam; draw.call(map, lights, sc, cam); cam.layers.mask = m; };
  }
  /** looks where the player looks; `dir` points to the sun or the moon; `ride` widens the close picture for driving */
  follow(x, y, z, fx, fz, dir, ride) {
    const R = ride ? 30 : 14; if (R !== this.near.R) this.near.reach(R); let again = 0; if (this.wait > 0) this.wait--; else if (this.info.memory.geometries !== this.seen) { this.seen = this.info.memory.geometries; this.wait = 30; again = 1; }
    const n = this.near.follow(x, y, z, fx, fz, dir, again); if (!n || !this.wide.n) this.wide.follow(x, y, z, fx, fz, dir, this.owe); if (n) this.owe = again || this.owe; else this.owe = 0; // never both in one frame, so no single frame pays for all of it
  }
}
