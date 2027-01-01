// How the finished picture is developed: one film curve and one colour balance for everything on screen, and air between you and what is far away. It is part of every surface's own drawing, so it costs no extra pass.
import * as THREE from 'three';
const C = THREE.ShaderChunk;
/** the film itself: used once over the finished picture, or inside each surface where that is not possible */
export const FILM = `
float gCurve( float x ){ return x * ( 2.51 * x + .03 ) / ( x * ( 2.43 * x + .59 ) + .14 ); }
vec3 film( vec3 color ) {
	vec3 c = max( color, vec3( 0. ) ) * toneMappingExposure * .60; float m = max( max( c.r, c.g ), max( c.b, 1e-4 ) );
	c = clamp( mix( vec3( gCurve( c.r ), gCurve( c.g ), gCurve( c.b ) ), c / m * gCurve( m ), .42 ), 0., 1. ); // part of the way by brightness alone, so bright things keep their colour instead of going white
	float l = dot( c, vec3( .2126, .7152, .0722 ) ), k = smoothstep( .02, .62, l ); c = mix( vec3( l ), c, 1.10 ); c *= mix( vec3( .965, .99, 1.055 ), vec3( 1.035, 1.0, .945 ), k ); // cool shade, warm light
	return clamp( c, 0., 1. );
}`;
C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{ return color; \}/, FILM + '\nvec3 CustomToneMapping( vec3 color ) { return film( color ); }');
/** the air: thickens evenly with distance and takes the colour of the sky behind it, warm towards the sun. Mixed in as light, before the picture is developed; three.js mixes it in afterwards, which turned distance to mud */
export const AIR = { fgSun: { value: new THREE.Vector3(0, 1, 0) }, fgHor: { value: new THREE.Vector3() }, fgWarm: { value: new THREE.Vector3() } };
C.fog_pars_fragment += `
#if defined( USE_FOG ) && defined( STANDARD )
uniform vec3 fgSun, fgHor, fgWarm;
#endif`;
C.tonemapping_fragment = `
#ifdef USE_FOG
{	float fF = 1. - exp( - pow( max( 0., vFogDepth - fogNear ) / fogFar * 1.6, 1.15 ) ); vec3 fC = fogColor;
	#ifdef STANDARD
	vec3 fV = normalize( ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ); fC = mix( fgHor, fgWarm, pow( max( dot( normalize( vec3( fV.x, .0001, fV.z ) ), fgSun ) * .5 + .5, 0. ), 2.5 ) );
	#endif
	#ifdef SEA_AIR
	fC = mix( hor, warm, pow( max( dot( normalize( vec3( -V.x, .0001, -V.z ) ), normalize( vec3( sun.x, .0001, sun.z ) ) ) * .5 + .5, 0. ), 2.5 ) );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fC, fF ); }
#endif
` + C.tonemapping_fragment; C.fog_fragment = '';

/** 1 while you look out through the driver's own eyes: tinted glass and a dark cabin look lighter once your eyes are used to them */
export const EYE = { value: 0 };
