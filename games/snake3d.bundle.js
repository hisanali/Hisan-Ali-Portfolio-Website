"use strict";(()=>{var Uf=Object.defineProperty;var zf=(r,t,e)=>t in r?Uf(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var ga=(r,t,e)=>zf(r,typeof t!="symbol"?t+"":t,e);var Su=0,Fl=1,Eu=2;var Xr=1,Tu=2,sn=3,gn=0,ri=1,fe=2,vn=0,Qn=1,ji=2,Nl=3,kl=4,ho=5,Ln=100,Au=101,Ru=102,Cu=103,Iu=104,Pu=200,lo=201,Du=202,Lu=203,Ha=204,Hs=205,Uu=206,zu=207,Fu=208,Nu=209,ku=210,Bu=211,Ou=212,Hu=213,Vu=214,co=0,uo=1,fo=2,ts=3,po=4,mo=5,go=6,xo=7,vo=0,Gu=1,Wu=2,yn=0,qu=1,Xu=2,Yu=3,yo=4,ju=5,$u=6,Zu=7,Tl="attached",Ku="detached",Bl=300,hs=301,ls=302,Js=303,_o=304,Yr=306,Fi=1e3,Dn=1001,Va=1002,wi=1003,Ju=1004;var jr=1005;var ii=1006,Mo=1007;var Bn=1008;var $i=1009,Ol=1010,Hl=1011,Qs=1012,bo=1013,On=1014,ki=1015,rn=1016,wo=1017,So=1018,tr=1020,Vl=35902,Gl=35899,Wl=1021,ql=1022,Ze=1023,Vs=1026,er=1027,Eo=1028,To=1029,Xl=1030,Ao=1031;var Ro=1033,$r=33776,Zr=33777,Kr=33778,Jr=33779,Co=35840,Io=35841,Po=35842,Do=35843,Lo=36196,Uo=37492,zo=37496,Fo=37808,No=37809,ko=37810,Bo=37811,Oo=37812,Ho=37813,Vo=37814,Go=37815,Wo=37816,qo=37817,Xo=37818,Yo=37819,jo=37820,$o=37821,Zo=36492,Ko=36494,Jo=36495,Qo=36283,th=36284,eh=36285,ih=36286;var Tr=2300,Ga=2301,Ba=2302,Al=2400,Rl=2401,Cl=2402;var Qu=3200,nh=3201;var sh=0,td=1,_n="",Oe="srgb",es="srgb-linear",Ar="linear",Me="srgb";var Jn=7680;var Il=519,ed=512,id=513,nd=514,Yl=515,sd=516,rd=517,ad=518,od=519,Pl=35044,di=35048;var jl="300 es",Wi=2e3,Rr=2001;var xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Wa=180/Math.PI;function ir(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[r&255]+oi[r>>8&255]+oi[r>>16&255]+oi[r>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function me(r,t,e){return Math.max(t,Math.min(e,r))}function Ff(r,t){return(r%t+t)%t}function el(r,t,e){return(1-e)*r+e*t}function yr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function bi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ae=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],f=s[a+0],p=s[a+1],x=s[a+2],m=s[a+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=m;return}if(u!==m||h!==f||l!==p||c!==x){let g=1-o,d=h*f+l*p+c*x+u*m,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let w=Math.sqrt(_),E=Math.atan2(w,d*v);g=Math.sin(g*E)/w,o=Math.sin(o*E)/w}let y=o*v;if(h=h*g+f*y,l=l*g+p*y,c=c*g+x*y,u=u*g+m*y,g===1-o){let w=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=w,l*=w,c*=w,u*=w}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=s[a],f=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+c*u+h*p-l*f,t[e+1]=h*x+c*f+l*u-o*p,t[e+2]=l*x+c*p+o*f-h*u,t[e+3]=c*x-o*u-h*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(s/2),f=h(i/2),p=h(n/2),x=h(s/2);switch(a){case"XYZ":this._x=f*c*u+l*p*x,this._y=l*p*u-f*c*x,this._z=l*c*x+f*p*u,this._w=l*c*u-f*p*x;break;case"YXZ":this._x=f*c*u+l*p*x,this._y=l*p*u-f*c*x,this._z=l*c*x-f*p*u,this._w=l*c*u+f*p*x;break;case"ZXY":this._x=f*c*u-l*p*x,this._y=l*p*u+f*c*x,this._z=l*c*x+f*p*u,this._w=l*c*u-f*p*x;break;case"ZYX":this._x=f*c*u-l*p*x,this._y=l*p*u+f*c*x,this._z=l*c*x-f*p*u,this._w=l*c*u+f*p*x;break;case"YZX":this._x=f*c*u+l*p*x,this._y=l*p*u+f*c*x,this._z=l*c*x-f*p*u,this._w=l*c*u-f*p*x;break;case"XZY":this._x=f*c*u-l*p*x,this._y=l*p*u-f*c*x,this._z=l*c*x+f*p*u,this._w=l*c*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-h)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-h)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+a*o+n*l-s*h,this._y=n*c+a*h+s*o-i*l,this._z=s*c+a*l+i*h-n*o,this._w=a*c-i*o-n*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*n-o*i),c=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+h*l+a*u-o*c,this.y=i+h*c+o*l-s*u,this.z=n+h*u+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*a-i*h,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new H,$c=new Ni,oe=class r{constructor(t,e,i,n,s,a,o,h,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,h,l)}set(t,e,i,n,s,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],f=i[2],p=i[5],x=i[8],m=n[0],g=n[3],d=n[6],v=n[1],_=n[4],y=n[7],w=n[2],E=n[5],A=n[8];return s[0]=a*m+o*v+h*w,s[3]=a*g+o*_+h*E,s[6]=a*d+o*y+h*A,s[1]=l*m+c*v+u*w,s[4]=l*g+c*_+u*E,s[7]=l*d+c*y+u*A,s[2]=f*m+p*v+x*w,s[5]=f*g+p*_+x*E,s[8]=f*d+p*y+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-i*s*c+i*o*h+n*s*l-n*a*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*a-o*l,f=o*h-c*s,p=l*s-a*h,x=e*u+i*f+n*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(n*l-c*i)*m,t[2]=(o*i-n*a)*m,t[3]=f*m,t[4]=(c*e-n*h)*m,t[5]=(n*s-o*e)*m,t[6]=p*m,t[7]=(i*h-l*e)*m,t[8]=(a*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*a+l*o)+a+t,-n*l,n*h,-n*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new oe;function $l(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hd(){let r=Gs("canvas");return r.style.display="block",r}var Zc={};function Ws(r){r in Zc||(Zc[r]=!0,console.warn(r))}function ld(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Kc=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){let r={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Me&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_n?Ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[es]:{primaries:t,whitePoint:i,transfer:Ar,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}var xe=Nf();function mn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Os(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ts,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Gs("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=mn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(sl(n[a].image)):s.push(sl(n[a]))}else s=sl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function sl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,rl=new H,ci=class r extends xn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Dn,n=Dn,s=ii,a=Bn,o=Ze,h=$i,l=r.DEFAULT_ANISOTROPY,c=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ir(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Bl;ci.DEFAULT_ANISOTROPY=1;var ye=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,l=h[0],c=h[4],u=h[8],f=h[1],p=h[5],x=h[9],m=h[2],g=h[6],d=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(p+1)/2,w=(d+1)/2,E=(c+f)/4,A=(u+m)/4,R=(x+g)/4;return _>y&&_>w?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=E/i,s=A/i):y>w?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=E/n,s=R/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=A/s,n=R/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-x)*(g-x)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-m)/v,this.z=(f-c)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new ci(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cr=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=wi,this.minFilter=wi,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=wi,this.minFilter=wi,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(s,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),va.subVectors(this.max,_r),As.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Cs.subVectors(t.c,_r),En.subVectors(Rs,As),Tn.subVectors(Cs,Rs),jn.subVectors(As,Cs);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-jn.z,jn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,jn.z,0,-jn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-jn.y,jn.x,0];return!al(e,As,Rs,Cs,va)||(e=[1,0,0,0,1,0,0,0,1],!al(e,As,Rs,Cs,va))?!1:(ya.crossVectors(En,Tn),e=[ya.x,ya.y,ya.z],al(e,As,Rs,Cs,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new H,new H,new H,new H,new H,new H,new H,new H],Hi=new H,xa=new vi,As=new H,Rs=new H,Cs=new H,En=new H,Tn=new H,jn=new H,_r=new H,va=new H,ya=new H,$n=new H;function al(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){$n.fromArray(r,s);let o=n.x*Math.abs($n.x)+n.y*Math.abs($n.y)+n.z*Math.abs($n.z),h=t.dot($n),l=e.dot($n),c=i.dot($n);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var Of=new vi,Mr=new H,ol=new H,ni=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(ol)),this.expandByPoint(Mr.copy(t.center).sub(ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cn=new H,hl=new H,_a=new H,An=new H,ll=new H,Ma=new H,cl=new H,Xs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),An.copy(this.origin).sub(hl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=An.dot(this.direction),h=-An.dot(_a),l=An.lengthSq(),c=Math.abs(1-a*a),u,f,p,x;if(c>0)if(u=a*h-o,f=a*o-h,x=s*c,u>=0)if(f>=-x)if(f<=x){let m=1/c;u*=m,f*=m,p=u*(u+a*f+2*o)+f*(a*u+f+2*h)+l}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;else f<=-x?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-h),s),p=-u*u+f*(f+2*h)+l):f<=x?(u=0,f=Math.min(Math.max(-s,-h),s),p=f*(f+2*h)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-h),s),p=-u*u+f*(f+2*h)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(hl).addScaledVector(_a,f),p}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),c>=0?(s=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(s=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,n,s){ll.subVectors(e,t),Ma.subVectors(i,t),cl.crossVectors(ll,Ma);let a=this.direction.dot(cl),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);let h=o*this.direction.dot(Ma.crossVectors(An,Ma));if(h<0)return null;let l=o*this.direction.dot(ll.cross(An));if(l<0||h+l>a)return null;let c=-o*An.dot(cl);return c<0?null:this.at(c/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class r{constructor(t,e,i,n,s,a,o,h,l,c,u,f,p,x,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,h,l,c,u,f,p,x,m,g)}set(t,e,i,n,s,a,o,h,l,c,u,f,p,x,m,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=s,d[5]=a,d[9]=o,d[13]=h,d[2]=l,d[6]=c,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Is.setFromMatrixColumn(t,0).length(),s=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*c,p=a*u,x=o*c,m=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=p+x*l,e[5]=f-m*l,e[9]=-o*h,e[2]=m-f*l,e[6]=x+p*l,e[10]=a*h}else if(t.order==="YXZ"){let f=h*c,p=h*u,x=l*c,m=l*u;e[0]=f+m*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-x,e[6]=m+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*c,p=h*u,x=l*c,m=l*u;e[0]=f-m*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*c,e[9]=m-f*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*c,p=a*u,x=o*c,m=o*u;e[0]=h*c,e[4]=x*l-p,e[8]=f*l+m,e[1]=h*u,e[5]=m*l+f,e[9]=p*l-x,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,p=a*l,x=o*h,m=o*l;e[0]=h*c,e[4]=m-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+x,e[10]=f-m*u}else if(t.order==="XZY"){let f=a*h,p=a*l,x=o*h,m=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=f*u+m,e[5]=a*c,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*c,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Vf)}lookAt(t,e,i){let n=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Rn.crossVectors(i,Ri),Rn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Rn.crossVectors(i,Ri)),Rn.normalize(),ba.crossVectors(Ri,Rn),n[0]=Rn.x,n[4]=ba.x,n[8]=Ri.x,n[1]=Rn.y,n[5]=ba.y,n[9]=Ri.y,n[2]=Rn.z,n[6]=ba.z,n[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],f=i[9],p=i[13],x=i[2],m=i[6],g=i[10],d=i[14],v=i[3],_=i[7],y=i[11],w=i[15],E=n[0],A=n[4],R=n[8],b=n[12],S=n[1],M=n[5],I=n[9],L=n[13],U=n[2],C=n[6],P=n[10],O=n[14],N=n[3],V=n[7],j=n[11],ot=n[15];return s[0]=a*E+o*S+h*U+l*N,s[4]=a*A+o*M+h*C+l*V,s[8]=a*R+o*I+h*P+l*j,s[12]=a*b+o*L+h*O+l*ot,s[1]=c*E+u*S+f*U+p*N,s[5]=c*A+u*M+f*C+p*V,s[9]=c*R+u*I+f*P+p*j,s[13]=c*b+u*L+f*O+p*ot,s[2]=x*E+m*S+g*U+d*N,s[6]=x*A+m*M+g*C+d*V,s[10]=x*R+m*I+g*P+d*j,s[14]=x*b+m*L+g*O+d*ot,s[3]=v*E+_*S+y*U+w*N,s[7]=v*A+_*M+y*C+w*V,s[11]=v*R+_*I+y*P+w*j,s[15]=v*b+_*L+y*O+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],f=t[10],p=t[14],x=t[3],m=t[7],g=t[11],d=t[15];return x*(+s*h*u-n*l*u-s*o*f+i*l*f+n*o*p-i*h*p)+m*(+e*h*p-e*l*f+s*a*f-n*a*p+n*l*c-s*h*c)+g*(+e*l*u-e*o*p-s*a*u+i*a*p+s*o*c-i*l*c)+d*(-n*o*c-e*h*u+e*o*f+n*a*u-i*a*f+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],f=t[10],p=t[11],x=t[12],m=t[13],g=t[14],d=t[15],v=u*g*l-m*f*l+m*h*p-o*g*p-u*h*d+o*f*d,_=x*f*l-c*g*l-x*h*p+a*g*p+c*h*d-a*f*d,y=c*m*l-x*u*l+x*o*p-a*m*p-c*o*d+a*u*d,w=x*u*h-c*m*h-x*o*f+a*m*f+c*o*g-a*u*g,E=e*v+i*_+n*y+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(m*f*s-u*g*s-m*n*p+i*g*p+u*n*d-i*f*d)*A,t[2]=(o*g*s-m*h*s+m*n*l-i*g*l-o*n*d+i*h*d)*A,t[3]=(u*h*s-o*f*s-u*n*l+i*f*l+o*n*p-i*h*p)*A,t[4]=_*A,t[5]=(c*g*s-x*f*s+x*n*p-e*g*p-c*n*d+e*f*d)*A,t[6]=(x*h*s-a*g*s-x*n*l+e*g*l+a*n*d-e*h*d)*A,t[7]=(a*f*s-c*h*s+c*n*l-e*f*l-a*n*p+e*h*p)*A,t[8]=y*A,t[9]=(x*u*s-c*m*s-x*i*p+e*m*p+c*i*d-e*u*d)*A,t[10]=(a*m*s-x*o*s+x*i*l-e*m*l-a*i*d+e*o*d)*A,t[11]=(c*o*s-a*u*s-c*i*l+e*u*l+a*i*p-e*o*p)*A,t[12]=w*A,t[13]=(c*m*n-x*u*n+x*i*f-e*m*f-c*i*g+e*u*g)*A,t[14]=(x*o*n-a*m*n-x*i*h+e*m*h+a*i*g-e*o*g)*A,t[15]=(a*u*n-c*o*n+c*i*h-e*u*h-a*i*f+e*o*f)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,h=t.z,l=s*a,c=s*o;return this.set(l*a+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*a,0,l*h-n*o,c*h+n*a,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,h=e._w,l=s+s,c=a+a,u=o+o,f=s*l,p=s*c,x=s*u,m=a*c,g=a*u,d=o*u,v=h*l,_=h*c,y=h*u,w=i.x,E=i.y,A=i.z;return n[0]=(1-(m+d))*w,n[1]=(p+y)*w,n[2]=(x-_)*w,n[3]=0,n[4]=(p-y)*E,n[5]=(1-(f+d))*E,n[6]=(g+v)*E,n[7]=0,n[8]=(x+_)*A,n[9]=(g-v)*A,n[10]=(1-(f+m))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Is.set(n[0],n[1],n[2]).length(),a=Is.set(n[4],n[5],n[6]).length(),o=Is.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Vi.copy(this);let l=1/s,c=1/a,u=1/o;return Vi.elements[0]*=l,Vi.elements[1]*=l,Vi.elements[2]*=l,Vi.elements[4]*=c,Vi.elements[5]*=c,Vi.elements[6]*=c,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Wi,h=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),p=(i+n)/(i-n),x,m;if(h)x=s/(a-s),m=a*s/(a-s);else if(o===Wi)x=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Rr)x=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Wi,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),p=-(i+n)/(i-n),x,m;if(h)x=1/(a-s),m=a/(a-s);else if(o===Wi)x=-2/(a-s),m=-(a+s)/(a-s);else if(o===Rr)x=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new H,Vi=new qt,Hf=new H(0,0,0),Vf=new H(1,1,1),Rn=new H,ba=new H,Ri=new H,Qc=new qt,tu=new Ni,Si=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,eu=new H,Ps=new Ni,un=new qt,wa=new H,br=new H,Wf=new H,qf=new Ni,iu=new H(1,0,0),nu=new H(0,1,0),su=new H(0,0,1),ru={type:"added"},Xf={type:"removed"},Ds={type:"childadded",child:null},ul={type:"childremoved",child:null},Ae=class r extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new H,e=new Si,i=new Ni,n=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qt},normalMatrix:{value:new oe}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(br,wa,this.up):un.lookAt(wa,br,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),Ps.setFromRotationMatrix(un),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xf),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Ae.DEFAULT_UP=new H(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=new H,dn=new H,dl=new H,fn=new H,Ls=new H,Us=new H,au=new H,fl=new H,pl=new H,ml=new H,gl=new ye,xl=new ye,vl=new ye,Pn=class r{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Gi.subVectors(t,e),n.cross(Gi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Gi.subVectors(n,e),dn.subVectors(i,e),dl.subVectors(t,e);let a=Gi.dot(Gi),o=Gi.dot(dn),h=Gi.dot(dl),l=dn.dot(dn),c=dn.dot(dl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(l*h-o*c)*f,x=(a*c-o*h)*f;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,s,a,o,h){return this.getBarycoord(t,e,i,n,fn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,fn.x),h.addScaledVector(a,fn.y),h.addScaledVector(o,fn.z),h)}static getInterpolatedAttribute(t,e,i,n,s,a){return gl.setScalar(0),xl.setScalar(0),vl.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(gl,s.x),a.addScaledVector(xl,s.y),a.addScaledVector(vl,s.z),a}static isFrontFacing(t,e,i,n){return Gi.subVectors(i,e),dn.subVectors(t,e),Gi.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Gi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Ls.subVectors(n,i),Us.subVectors(s,i),fl.subVectors(t,i);let h=Ls.dot(fl),l=Us.dot(fl);if(h<=0&&l<=0)return e.copy(i);pl.subVectors(t,n);let c=Ls.dot(pl),u=Us.dot(pl);if(c>=0&&u<=c)return e.copy(n);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(i).addScaledVector(Ls,a);ml.subVectors(t,s);let p=Ls.dot(ml),x=Us.dot(ml);if(x>=0&&p<=x)return e.copy(s);let m=p*l-h*x;if(m<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Us,o);let g=c*x-p*u;if(g<=0&&u-c>=0&&p-x>=0)return au.subVectors(s,n),o=(u-c)/(u-c+(p-x)),e.copy(n).addScaledVector(au,o);let d=1/(g+m+f);return a=m*d,o=f*d,e.copy(i).addScaledVector(Ls,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function yl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=Ff(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=yl(a,s,t+1/3),this.g=yl(a,s,t),this.b=yl(a,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return xe.workingToColorSpace(hi.copy(this),t),Math.round(me(hi.r*255,0,255))*65536+Math.round(me(hi.g*255,0,255))*256+Math.round(me(hi.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,s=hi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case i:h=(n-s)/u+(n<s?6:0);break;case n:h=(s-i)/u+2;break;case s:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Oe){xe.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Sa);let i=el(Cn.h,Sa.h,e),n=el(Cn.s,Sa.s,e),s=el(Cn.l,Sa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new jt;jt.NAMES=cd;var Yf=0,en=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Qn,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Hs,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(i.blending=this.blending),this.side!==gn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Hs&&(i.blendDst=this.blendDst),this.blendEquation!==Ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Un=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pn=jf();function jf(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(i[h]=1024>>-l-14,i[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(i[h]=l+15<<10,i[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(i[h]=31744,i[h|256]=64512,n[h]=24,n[h|256]=24):(i[h]=31744,i[h|256]=64512,n[h]=13,n[h|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)a[h]=h<<23;a[31]=1199570944,a[32]=2147483648;for(let h=33;h<63;++h)a[h]=2147483648+(h-32<<23);a[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function $f(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=me(r,-65504,65504),pn.floatView[0]=r;let t=pn.uint32View[0],e=t>>23&511;return pn.baseTable[e]+((t&8388607)>>pn.shiftTable[e])}function Zf(r){let t=r>>10;return pn.uint32View[0]=pn.mantissaTable[pn.offsetTable[t]+(r&1023)]+pn.exponentTable[t],pn.floatView[0]}var is=class{static toHalfFloat(t){return $f(t)}static fromHalfFloat(t){return Zf(t)}},qe=new H,Ea=new ae,Kf=0,ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=yr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array),s=bi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pl&&(t.usage=this.usage),t}};var ns=class extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pr=class extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Mt=class extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jf=0,zi=new qt,_l=new Ae,zs=new H,Ci=new vi,wr=new vi,Qe=new H,Vt=class r extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($l(t)?Pr:ns)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Ci.min,wr.min),Ci.expandByPoint(Qe),Qe.addVectors(Ci.max,wr.max),Ci.expandByPoint(Qe)):(Ci.expandByPoint(wr.min),Ci.expandByPoint(wr.max))}Ci.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Qe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Qe));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Qe.fromBufferAttribute(o,l),h&&(zs.fromBufferAttribute(t,l),Qe.add(zs)),n=Math.max(n,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let R=0;R<i.count;R++)o[R]=new H,h[R]=new H;let l=new H,c=new H,u=new H,f=new ae,p=new ae,x=new ae,m=new H,g=new H;function d(R,b,S){l.fromBufferAttribute(i,R),c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),x.fromBufferAttribute(s,S),c.sub(l),u.sub(l),p.sub(f),x.sub(f);let M=1/(p.x*x.y-x.x*p.y);isFinite(M)&&(m.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(M),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(M),o[R].add(m),o[b].add(m),o[S].add(m),h[R].add(g),h[b].add(g),h[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let S=v[R],M=S.start,I=S.count;for(let L=M,U=M+I;L<U;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new H,y=new H,w=new H,E=new H;function A(R){w.fromBufferAttribute(n,R),E.copy(w);let b=o[R];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(E,b);let M=y.dot(h[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,M)}for(let R=0,b=v.length;R<b;++R){let S=v[R],M=S.start,I=S.count;for(let L=M,U=M+I;L<U;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new H,s=new H,a=new H,o=new H,h=new H,l=new H,c=new H,u=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),o.add(c),h.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,f=new l.constructor(h.length*c),p=0,x=0;for(let m=0,g=h.length;m<g;m++){o.isInterleavedBufferAttribute?p=h[m]*o.data.stride+o.offset:p=h[m]*c;for(let d=0;d<c;d++)f[x++]=l[p++]}return new ee(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],p=t(f,i);h.push(p)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(n[h]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,p=u.length;f<p;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new qt,Zn=new Xs,Ta=new ni,hu=new H,Aa=new H,Ra=new H,Ca=new H,Ml=new H,Ia=new H,lu=new H,Pa=new H,Qt=class extends Ae{constructor(t=new Vt,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Ia.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(Ml.fromBufferAttribute(u,t),a?Ia.addScaledVector(Ml,c):Ia.addScaledVector(Ml.sub(e),c))}e.add(Ia)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Zn.copy(t.ray).recast(t.near),!(Ta.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ta,hu)===null||Zn.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(ou.copy(s).invert(),Zn.copy(t.ray).applyMatrix4(ou),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){let g=f[x],d=a[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=_;y<w;y+=3){let E=o.getX(y),A=o.getX(y+1),R=o.getX(y+2);n=Da(this,d,t,i,l,c,u,E,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let g=x,d=m;g<d;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);n=Da(this,a,t,i,l,c,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){let g=f[x],d=a[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=_;y<w;y+=3){let E=y,A=y+1,R=y+2;n=Da(this,d,t,i,l,c,u,E,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),m=Math.min(h.count,p.start+p.count);for(let g=x,d=m;g<d;g+=3){let v=g,_=g+1,y=g+2;n=Da(this,a,t,i,l,c,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Qf(r,t,e,i,n,s,a,o){let h;if(t.side===ri?h=i.intersectTriangle(a,s,n,!0,o):h=i.intersectTriangle(n,s,a,t.side===gn,o),h===null)return null;Pa.copy(o),Pa.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:r}}function Da(r,t,e,i,n,s,a,o,h,l){r.getVertexPosition(o,Aa),r.getVertexPosition(h,Ra),r.getVertexPosition(l,Ca);let c=Qf(r,t,e,i,Aa,Ra,Ca,lu);if(c){let u=new H;Pn.getBarycoord(lu,Aa,Ra,Ca,u),n&&(c.uv=Pn.getInterpolatedAttribute(n,o,h,l,u,new ae)),s&&(c.uv1=Pn.getInterpolatedAttribute(s,o,h,l,u,new ae)),a&&(c.normal=Pn.getInterpolatedAttribute(a,o,h,l,u,new H),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new H,materialIndex:0};Pn.getNormal(Aa,Ra,Ca,f.normal),c.face=f,c.barycoord=u}return c}var Ys=class r extends Vt{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let h=[],l=[],c=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,e,t,a,s,0),x("z","y","x",1,-1,i,e,-t,a,s,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2));function x(m,g,d,v,_,y,w,E,A,R,b){let S=y/A,M=w/R,I=y/2,L=w/2,U=E/2,C=A+1,P=R+1,O=0,N=0,V=new H;for(let j=0;j<P;j++){let ot=j*M-L;for(let B=0;B<C;B++){let $=B*S-I;V[m]=$*v,V[g]=ot*_,V[d]=U,l.push(V.x,V.y,V.z),V[m]=0,V[g]=0,V[d]=E>0?1:-1,c.push(V.x,V.y,V.z),u.push(B/A),u.push(1-j/R),O+=1}}for(let j=0;j<R;j++)for(let ot=0;ot<A;ot++){let B=f+ot+C*j,$=f+ot+C*(j+1),st=f+(ot+1)+C*(j+1),ht=f+(ot+1)+C*j;h.push(B,$,ht),h.push($,st,ht),N+=6}o.addGroup(p,N,b),p+=N,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function fi(r){let t={};for(let e=0;e<r.length;e++){let i=cs(r[e]);for(let n in i)t[n]=i[n]}return t}function tp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zl(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ud={clone:cs,merge:fi},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Dr=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new H,cu=new ae,uu=new ae,li=class extends Dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,cu,uu),e.subVectors(uu,cu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/h,e-=a.offsetY*i/l,n*=a.width/h,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Ns=1,ja=class extends Ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(Fs,Ns,t,e);n.layers=this.layers,this.add(n);let s=new li(Fs,Ns,t,e);s.layers=this.layers,this.add(s);let a=new li(Fs,Ns,t,e);a.layers=this.layers,this.add(a);let o=new li(Fs,Ns,t,e);o.layers=this.layers,this.add(o);let h=new li(Fs,Ns,t,e);h.layers=this.layers,this.add(h);let l=new li(Fs,Ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,h]=e;for(let l of e)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,f,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Lr=class extends ci{constructor(t=[],e=hs,i,n,s,a,o,h,l,c){super(t,e,i,n,s,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Lr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ys(5,5,5),s=new Re({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:vn});s.uniforms.tEquirect.value=e;let a=new Qt(n,s),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=ii),new ja(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Te=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),d=this._getHandJoint(l,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ur=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zr=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var du=new H,fu=new ye,pu=new ye,sp=new H,mu=new qt,La=new H,bl=new ni,gu=new qt,wl=new Xs,ss=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,La),this.boundingSphere.expandByPoint(La)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),t.ray.intersectsSphere(bl)!==!1&&(gu.copy(n).invert(),wl.copy(t.ray).applyMatrix4(gu),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ku?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;fu.fromBufferAttribute(n.attributes.skinIndex,t),pu.fromBufferAttribute(n.attributes.skinWeight,t),du.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let a=pu.getComponent(s);if(a!==0){let o=fu.getComponent(s);mu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(sp.copy(du).applyMatrix4(mu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},zn=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},qi=class extends ci{constructor(t=null,e=1,i=1,n,s,a,o,h,l=wi,c=wi,u,f){super(null,a,o,h,l,c,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=new qt,rp=new qt,rs=class r{constructor(t=[],e=[]){this.uuid=ir(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:rp;xu.multiplyMatrices(o,e[s]),xu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new qi(e,t,t,Ze,ki);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new zn),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},si=class extends ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new qt,vu=new qt,Ua=[],yu=new vi,ap=new qt,Sr=new Qt,Er=new ni,$e=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),yu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Er.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ks),vu.multiplyMatrices(i,ks),Sr.matrixWorld=vu,Sr.raycast(t,Ua);for(let a=0,o=Ua.length;a<o;a++){let h=Ua[a];h.instanceId=s,h.object=this,e.push(h)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(n*this.count),n,this.count,Eo,ki));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new H,op=new H,hp=new oe,Qi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Sl.subVectors(i,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Sl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hp.getNormalMatrix(t),n=this.coplanarPoint(Sl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new ni,lp=new ae(.5,.5),za=new H,Fn=class{constructor(t=new Qi,e=new Qi,i=new Qi,n=new Qi,s=new Qi,a=new Qi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],x=s[8],m=s[9],g=s[10],d=s[11],v=s[12],_=s[13],y=s[14],w=s[15];if(n[0].setComponents(l-a,p-c,d-x,w-v).normalize(),n[1].setComponents(l+a,p+c,d+x,w+v).normalize(),n[2].setComponents(l+o,p+u,d+m,w+_).normalize(),n[3].setComponents(l-o,p-u,d-m,w-_).normalize(),i)n[4].setComponents(h,f,g,y).normalize(),n[5].setComponents(l-h,p-f,d-g,w-y).normalize();else if(n[4].setComponents(l-h,p-f,d-g,w-y).normalize(),e===Wi)n[5].setComponents(l+h,p+f,d+g,w+y).normalize();else if(e===Rr)n[5].setComponents(h,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);let e=lp.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(za.x=n.normal.x>0?t.max.x:t.min.x,za.y=n.normal.y>0?t.max.y:t.min.y,za.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Za=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_u=new qt,Dl=new Xs,Fa=new ni,Na=new H,Xi=class extends Ae{constructor(t=new Vt,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(n),Fa.radius+=s,t.ray.intersectsSphere(Fa)===!1)return;_u.copy(n).invert(),Dl.copy(t.ray).applyMatrix4(_u);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,m=p;x<m;x++){let g=l.getX(x);Na.fromBufferAttribute(u,g),Mu(Na,g,h,n,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p;x<m;x++)Na.fromBufferAttribute(u,x),Mu(Na,x,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Mu(r,t,e,i,n,s,a){let o=Dl.distanceSqToPoint(r);if(o<e){let h=new H;Dl.closestPointToPoint(r,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ui=class extends ci{constructor(t,e,i,n,s,a,o,h,l){super(t,e,i,n,s,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends ci{constructor(t,e,i=On,n,s,a,o=wi,h=wi,l,c=Vs,u=1){if(c!==Vs&&c!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,a,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nr=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var kr=class r extends Vt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],h=[],l=new H,c=new ae;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class r extends Vt{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],f=[],p=[],x=0,m=[],g=i/2,d=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function v(){let y=new H,w=new H,E=0,A=(e-t)/i;for(let R=0;R<=s;R++){let b=[],S=R/s,M=S*(e-t)+t;for(let I=0;I<=n;I++){let L=I/n,U=L*h+o,C=Math.sin(U),P=Math.cos(U);w.x=M*C,w.y=-S*i+g,w.z=M*P,u.push(w.x,w.y,w.z),y.set(C,A,P).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-S),b.push(x++)}m.push(b)}for(let R=0;R<n;R++)for(let b=0;b<s;b++){let S=m[b][R],M=m[b+1][R],I=m[b+1][R+1],L=m[b][R+1];(t>0||b!==0)&&(c.push(S,M,L),E+=3),(e>0||b!==s-1)&&(c.push(M,I,L),E+=3)}l.addGroup(d,E,0),d+=E}function _(y){let w=x,E=new ae,A=new H,R=0,b=y===!0?t:e,S=y===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,g*S,0),f.push(0,S,0),p.push(.5,.5),x++;let M=x;for(let I=0;I<=n;I++){let U=I/n*h+o,C=Math.cos(U),P=Math.sin(U);A.x=b*P,A.y=g*S,A.z=b*C,u.push(A.x,A.y,A.z),f.push(0,S,0),E.x=C*.5+.5,E.y=P*.5*S+.5,p.push(E.x,E.y),x++}for(let I=0;I<n;I++){let L=w+I,U=M+I;y===!0?c.push(U,U+1,L):c.push(U+1,U,L),R+=3}l.addGroup(d,R,y===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class r extends $s{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xe=class r extends Vt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,f=e/h,p=[],x=[],m=[],g=[];for(let d=0;d<c;d++){let v=d*f-a;for(let _=0;_<l;_++){let y=_*u-s;x.push(y,-v,0),m.push(0,0,1),g.push(_/o),g.push(1-d/h)}}for(let d=0;d<h;d++)for(let v=0;v<o;v++){let _=v+l*d,y=v+l*(d+1),w=v+1+l*(d+1),E=v+1+l*d;p.push(_,y,E),p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yi=class r extends Vt{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new H,f=new H,p=[],x=[],m=[],g=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&a===0?y=.5/e:d===i&&h===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(n+E*s)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(n+E*s)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(E+y,1-_),v.push(l++)}c.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let _=c[d][v+1],y=c[d][v],w=c[d+1][v],E=c[d+1][v+1];(d!==0||a>0)&&p.push(_,y,E),(d!==i-1||h<Math.PI)&&p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ce=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nn=class extends en{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ka(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function cp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var as=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends as{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],h=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:s=t,o=2*e-i;break;case Cl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,h=2*i-e;break;case Cl:a=1,h=i+n[1]-n[0];break;default:a=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-e)/(n-e),m=x*x,g=m*x,d=-f*g+2*f*m-f*x,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*x+1,_=(-1-p)*g+(1.5+p)*m+.5*x,y=p*g-p*m;for(let w=0;w!==o;++w)s[w]=d*a[c+w]+v*a[l+w]+_*a[h+w]+y*a[u+w];return s}},Qa=class extends as{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[h+f]*c;return s}},to=class extends as{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ka(e,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ka(t.times,Array),values:ka(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(n!==void 0&&cp(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ba,s=t.length-1,a=1;for(let o=1;o<s;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let m=e[u+x];if(m!==e[f+x]||m!==e[p+x]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,h=a*i,l=0;l!==i;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Ga;var Nn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Tr;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};eo.prototype.ValueTypeName="color";var io=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};io.prototype.ValueTypeName="number";var no=class extends as{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)Ni.slerpFlat(s,0,a,l-o,a,l,h);return s}},Or=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Ii{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Tr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};so.prototype.ValueTypeName="vector";var Oa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ro=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dd=new ro,Ks=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,ao=class extends Ks{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Oa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Bs.get(a);u===void 0&&(u=[],Bs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Gs("img");function h(){c(),e&&e(this);let u=Bs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Bs.delete(this),s.manager.itemEnd(t)}function l(u){c(),n&&n(u),Oa.remove(`image:${t}`);let f=Bs.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(u)}Bs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oa.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Hr=class extends Ks{constructor(t){super(t)}load(t,e,i,n){let s=new ci,a=new ao(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Vr=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Gr=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},El=new qt,bu=new H,wu=new H,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fn,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wr=class extends Dr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends Ll{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var os=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Kl="\\[\\]\\.:\\/",up=new RegExp("["+Kl+"]","g"),Jl="[^"+Kl+"]",dp="[^"+Kl.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Jl),pp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),xp=new RegExp("^"+fp+pp+mp+gp+"$"),vp=["material","materials","bones","map"],zl=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);vp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=zl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);function Ql(r,t,e,i){let n=yp(i);switch(e){case Wl:return r*t;case Eo:return r*t/n.components*n.byteLength;case To:return r*t/n.components*n.byteLength;case Xl:return r*t*2/n.components*n.byteLength;case Ao:return r*t*2/n.components*n.byteLength;case ql:return r*t*3/n.components*n.byteLength;case Ze:return r*t*4/n.components*n.byteLength;case Ro:return r*t*4/n.components*n.byteLength;case $r:case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Io:case Do:return Math.max(r,16)*Math.max(t,8)/4;case Co:case Po:return Math.max(r,8)*Math.max(t,8)/2;case Lo:case Uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Zo:case Ko:case Jo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Qo:case th:return Math.ceil(r/4)*Math.ceil(t/4)*8;case eh:case ih:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(r){switch(r){case $i:case Ol:return{byteLength:1,components:1};case Qs:case Hl:case rn:return{byteLength:2,components:1};case wo:case So:return{byteLength:2,components:4};case On:case bo:case ki:return{byteLength:4,components:1};case Vl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fd(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Tp(r){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(h,f),r.bufferData(h,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,l){let c=h.array,u=h.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,c);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(r.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,h),l.version=o.version}}return{get:n,remove:s,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Op=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,q0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Y0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Up,batching_pars_vertex:zp,batching_vertex:Fp,begin_vertex:Np,beginnormal_vertex:kp,bsdfs:Bp,iridescence_fragment:Op,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:qp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:jp,color_vertex:$p,common:Zp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:im,colorspace_fragment:nm,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:hm,envmap_physical_pars_fragment:ym,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:wm,lights_physical_fragment:Sm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Dm,map_fragment:Lm,map_pars_fragment:Um,map_particle_fragment:zm,map_particle_pars_fragment:Fm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:km,morphinstance_vertex:Bm,morphcolor_vertex:Om,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:qm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:i0,project_vertex:n0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:_0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:w0,uv_vertex:S0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:D0,depth_frag:L0,distanceRGBA_vert:U0,distanceRGBA_frag:z0,equirect_vert:F0,equirect_frag:N0,linedashed_vert:k0,linedashed_frag:B0,meshbasic_vert:O0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:q0,meshnormal_vert:X0,meshnormal_frag:Y0,meshphong_vert:j0,meshphong_frag:$0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:J0,meshtoon_frag:Q0,points_vert:tg,points_frag:eg,shadow_vert:ig,shadow_frag:ng,sprite_vert:sg,sprite_frag:rg},At={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},an={basic:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:fi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:fi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:fi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:fi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:fi([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:fi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:fi([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:fi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:fi([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:fi([At.common,At.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:fi([At.lights,At.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};an.physical={uniforms:fi([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var rh={r:0,b:0,g:0},us=new Si,ag=new qt;function og(r,t,e,i,n,s,a){let o=new jt(0),h=s===!0?0:1,l,c,u=null,f=0,p=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function m(_){let y=!1,w=x(_);w===null?d(o,h):w&&w.isColor&&(d(w,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,y){let w=x(y);w&&(w.isCubeTexture||w.mapping===Yr)?(c===void 0&&(c=new Qt(new Ys(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:cs(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(us)),c.material.toneMapped=xe.getTransfer(w.colorSpace)!==Me,(u!==w||f!==w.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,p=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Qt(new Xe(2,2),new Re({name:"BackgroundMaterial",uniforms:cs(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(w.colorSpace)!==Me,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==r.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,p=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(rh,Zl(r)),i.buffers.color.setClear(rh.r,rh.g,rh.b,y,a)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),h=y,d(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,d(o,h)},render:m,addToRenderList:g,dispose:v}}function hg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(S,M,I,L,U){let C=!1,P=u(L,I,M);s!==P&&(s=P,l(s.object)),C=p(S,L,I,U),C&&x(S,L,I,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,y(S,M,I,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function h(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function c(S){return r.deleteVertexArray(S)}function u(S,M,I){let L=I.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let C=U[M.id];C===void 0&&(C={},U[M.id]=C);let P=C[L];return P===void 0&&(P=f(h()),C[L]=P),P}function f(S){let M=[],I=[],L=[];for(let U=0;U<e;U++)M[U]=0,I[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:L,object:S,attributes:{},index:null}}function p(S,M,I,L){let U=s.attributes,C=M.attributes,P=0,O=I.getAttributes();for(let N in O)if(O[N].location>=0){let j=U[N],ot=C[N];if(ot===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),j===void 0||j.attribute!==ot||ot&&j.data!==ot.data)return!0;P++}return s.attributesNum!==P||s.index!==L}function x(S,M,I,L){let U={},C=M.attributes,P=0,O=I.getAttributes();for(let N in O)if(O[N].location>=0){let j=C[N];j===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let ot={};ot.attribute=j,j&&j.data&&(ot.data=j.data),U[N]=ot,P++}s.attributes=U,s.attributesNum=P,s.index=L}function m(){let S=s.newAttributes;for(let M=0,I=S.length;M<I;M++)S[M]=0}function g(S){d(S,0)}function d(S,M){let I=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;I[S]=1,L[S]===0&&(r.enableVertexAttribArray(S),L[S]=1),U[S]!==M&&(r.vertexAttribDivisor(S,M),U[S]=M)}function v(){let S=s.newAttributes,M=s.enabledAttributes;for(let I=0,L=M.length;I<L;I++)M[I]!==S[I]&&(r.disableVertexAttribArray(I),M[I]=0)}function _(S,M,I,L,U,C,P){P===!0?r.vertexAttribIPointer(S,M,I,U,C):r.vertexAttribPointer(S,M,I,L,U,C)}function y(S,M,I,L){m();let U=L.attributes,C=I.getAttributes(),P=M.defaultAttributeValues;for(let O in C){let N=C[O];if(N.location>=0){let V=U[O];if(V===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let j=V.normalized,ot=V.itemSize,B=t.get(V);if(B===void 0)continue;let $=B.buffer,st=B.type,ht=B.bytesPerElement,G=st===r.INT||st===r.UNSIGNED_INT||V.gpuType===bo;if(V.isInterleavedBufferAttribute){let Z=V.data,K=Z.stride,at=V.offset;if(Z.isInstancedInterleavedBuffer){for(let J=0;J<N.locationSize;J++)d(N.location+J,Z.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<N.locationSize;J++)g(N.location+J);r.bindBuffer(r.ARRAY_BUFFER,$);for(let J=0;J<N.locationSize;J++)_(N.location+J,ot/N.locationSize,st,j,K*ht,(at+ot/N.locationSize*J)*ht,G)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)d(N.location+Z,V.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<N.locationSize;Z++)g(N.location+Z);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Z=0;Z<N.locationSize;Z++)_(N.location+Z,ot/N.locationSize,st,j,ot*ht,ot/N.locationSize*Z*ht,G)}}else if(P!==void 0){let j=P[O];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(N.location,j);break;case 3:r.vertexAttrib3fv(N.location,j);break;case 4:r.vertexAttrib4fv(N.location,j);break;default:r.vertexAttrib1fv(N.location,j)}}}}v()}function w(){R();for(let S in i){let M=i[S];for(let I in M){let L=M[I];for(let U in L)c(L[U].object),delete L[U];delete M[I]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let M=i[S.id];for(let I in M){let L=M[I];for(let U in L)c(L[U].object),delete L[U];delete M[I]}delete i[S.id]}function A(S){for(let M in i){let I=i[M];if(I[S.id]===void 0)continue;let L=I[S.id];for(let U in L)c(L[U].object),delete L[U];delete I[S.id]}}function R(){b(),a=!0,s!==n&&(s=n,l(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function lg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];e.update(p,i,1)}function h(l,c,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],c[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,c,0,f,0,u);let x=0;for(let m=0;m<u;m++)x+=c[m]*f[m];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function cg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Ze&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$i&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ki&&!R)}function h(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function ug(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Qi,o=new oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,d=r.get(u);if(!n||x===null||x.length===0||s&&!g)s?c(null):l();else{let v=s?0:i,_=v*4,y=d.clippingState||null;h.value=y,y=c(x,f,_,p);for(let w=0;w!==_;++w)y[w]=e[w];d.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,p,x){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=h.value,x!==!0||g===null){let d=p+m*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,y=p;_!==m;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function dg(r){let t=new WeakMap;function e(a,o){return o===Js?a.mapping=hs:o===_o&&(a.mapping=ls),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Js||o===_o)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new $a(h.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var sr=4,fd=[.125,.215,.35,.446,.526,.582],ps=20,tc=new Wr,pd=new jt,ec=null,ic=0,nc=0,sc=!1,fs=(1+Math.sqrt(5))/2,nr=1/fs,md=[new H(-fs,nr,0),new H(fs,nr,0),new H(-nr,0,fs),new H(nr,0,fs),new H(0,fs,-nr),new H(0,fs,nr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],fg=new H,ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=fg}=s;ec=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,ic,nc),this._renderer.xr.enabled=sc,t.scissorTest=!1,ah(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:rn,format:Ze,colorSpace:es,depthBuffer:!1},n=gd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(s)),this._blurMaterial=mg(s,t,e)}return n}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,i,n,s){let h=new li(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(pd),u.toneMapping=yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let m=new Un({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),g=new Qt(new Ys,m),d=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,d=!0):(m.color.copy(pd),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(h.up.set(0,l[_],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[_],s.y,s.z)):y===1?(h.up.set(0,0,l[_]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[_],s.z)):(h.up.set(0,l[_],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[_]));let w=this._cubeSize;ah(n,y*w,_>2?w:0,w,w),u.setRenderTarget(n),d&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===hs||t.mapping===ls;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;ah(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,tc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=md[(n-s-1)%md.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[n],l),f=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ps-1),m=s/x,g=isFinite(s)?1+Math.floor(c*m):ps;g>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let d=[],v=0;for(let A=0;A<ps;++A){let R=A/m,b=Math.exp(-R*R/2);d.push(b),A===0?v+=b:A<g&&(v+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;let y=this._sizeLods[n],w=3*y*(n>_-sr?n-_+sr:0),E=4*(this._cubeSize-y);ah(e,w,E,3*y,2*y),h.setRenderTarget(e),h.render(u,tc)}};function pg(r){let t=[],e=[],i=[],n=r,s=r-sr+1+fd.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);e.push(o);let h=1/o;a>r-sr?h=fd[a-r+sr-1]:a===0&&(h=0),i.push(h);let l=1/(o-2),c=-l,u=1+l,f=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,x=6,m=3,g=2,d=1,v=new Float32Array(m*x*p),_=new Float32Array(g*x*p),y=new Float32Array(d*x*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,m*x*E),_.set(f,g*x*E);let S=[E,E,E,E,E,E];y.set(S,d*x*E)}let w=new Vt;w.setAttribute("position",new ee(v,m)),w.setAttribute("uv",new ee(_,g)),w.setAttribute("faceIndex",new ee(y,d)),t.push(w),n>sr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gd(r,t,e){let i=new tn(r,t,e);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ah(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function mg(r,t,e){let i=new Float32Array(ps),n=new H(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function xd(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function vd(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gg(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,l=h===Js||h===_o,c=h===hs||h===ls;if(l||c){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ar(r)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&n(p)?(e===null&&(e=new ar(r)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function xg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function vg(r,t,e,i){let n={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete n[f.id];let p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function h(u){let f=u.attributes;for(let p in f)t.update(f[p],r.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,x=u.attributes.position,m=0;if(p!==null){let v=p.array;m=p.version;for(let _=0,y=v.length;_<y;_+=3){let w=v[_+0],E=v[_+1],A=v[_+2];f.push(w,E,E,A,A,w)}}else if(x!==void 0){let v=x.array;m=x.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let w=_+0,E=_+1,A=_+2;f.push(w,E,E,A,A,w)}}else return;let g=new($l(f)?Pr:ns)(f,1);g.version=m;let d=s.get(u);d&&t.remove(d),s.set(u,g)}function c(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function yg(r,t,e){let i;function n(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function h(f,p){r.drawElements(i,p,s,f*a),e.update(p,i,1)}function l(f,p,x){x!==0&&(r.drawElementsInstanced(i,p,s,f*a,x),e.update(p,i,x))}function c(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,x);let g=0;for(let d=0;d<x;d++)g+=p[d];e.update(g,i,1)}function u(f,p,x,m){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],m[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,m,0,x);let d=0;for(let v=0;v<x;v++)d+=p[v]*m[v];e.update(d,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function _g(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Mg(r,t,e){let i=new WeakMap,n=new ye;function s(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*w*4*u),A=new Cr(E,y,w,u);A.type=ki,A.needsUpdate=!0;let R=_*4;for(let S=0;S<u;S++){let M=g[S],I=d[S],L=v[S],U=y*w*4*S;for(let C=0;C<M.count;C++){let P=C*R;p===!0&&(n.fromBufferAttribute(M,C),E[U+P+0]=n.x,E[U+P+1]=n.y,E[U+P+2]=n.z,E[U+P+3]=0),x===!0&&(n.fromBufferAttribute(I,C),E[U+P+4]=n.x,E[U+P+5]=n.y,E[U+P+6]=n.z,E[U+P+7]=0),m===!0&&(n.fromBufferAttribute(L,C),E[U+P+8]=n.x,E[U+P+9]=n.y,E[U+P+10]=n.z,E[U+P+11]=L.itemSize===4?n.w:1)}}f={count:u,texture:A,size:new ae(y,w)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let x=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",l)}h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function bg(r,t,e,i){let n=new WeakMap;function s(h){let l=i.render.frame,c=h.geometry,u=t.get(h,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==l&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),n.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function a(){n=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}var Nd=new ci,yd=new Fr(1,1),kd=new Cr,Bd=new Ya,Od=new Lr,_d=[],Md=[],bd=new Float32Array(16),wd=new Float32Array(9),Sd=new Float32Array(4);function or(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=_d[n];if(s===void 0&&(s=new Float32Array(n),_d[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ke(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Je(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function lh(r,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function wg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Sg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2fv(this.addr,t),Je(e,t)}}function Eg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;r.uniform3fv(this.addr,t),Je(e,t)}}function Tg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4fv(this.addr,t),Je(e,t)}}function Ag(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Sd.set(i),r.uniformMatrix2fv(this.addr,!1,Sd),Je(e,i)}}function Rg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;wd.set(i),r.uniformMatrix3fv(this.addr,!1,wd),Je(e,i)}}function Cg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;bd.set(i),r.uniformMatrix4fv(this.addr,!1,bd),Je(e,i)}}function Ig(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Pg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2iv(this.addr,t),Je(e,t)}}function Dg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3iv(this.addr,t),Je(e,t)}}function Lg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4iv(this.addr,t),Je(e,t)}}function Ug(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2uiv(this.addr,t),Je(e,t)}}function Fg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3uiv(this.addr,t),Je(e,t)}}function Ng(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4uiv(this.addr,t),Je(e,t)}}function kg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(yd.compareFunction=Yl,s=yd):s=Nd,e.setTexture2D(t||s,n)}function Bg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Bd,n)}function Og(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Od,n)}function Hg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||kd,n)}function Vg(r){switch(r){case 5126:return wg;case 35664:return Sg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ug;case 36294:return zg;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(r,t){r.uniform1fv(this.addr,t)}function Wg(r,t){let e=or(t,this.size,2);r.uniform2fv(this.addr,e)}function qg(r,t){let e=or(t,this.size,3);r.uniform3fv(this.addr,e)}function Xg(r,t){let e=or(t,this.size,4);r.uniform4fv(this.addr,e)}function Yg(r,t){let e=or(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function jg(r,t){let e=or(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $g(r,t){let e=or(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Zg(r,t){r.uniform1iv(this.addr,t)}function Kg(r,t){r.uniform2iv(this.addr,t)}function Jg(r,t){r.uniform3iv(this.addr,t)}function Qg(r,t){r.uniform4iv(this.addr,t)}function tx(r,t){r.uniform1uiv(this.addr,t)}function ex(r,t){r.uniform2uiv(this.addr,t)}function ix(r,t){r.uniform3uiv(this.addr,t)}function nx(r,t){r.uniform4uiv(this.addr,t)}function sx(r,t,e){let i=this.cache,n=t.length,s=lh(e,n);Ke(i,s)||(r.uniform1iv(this.addr,s),Je(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Nd,s[a])}function rx(r,t,e){let i=this.cache,n=t.length,s=lh(e,n);Ke(i,s)||(r.uniform1iv(this.addr,s),Je(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Bd,s[a])}function ax(r,t,e){let i=this.cache,n=t.length,s=lh(e,n);Ke(i,s)||(r.uniform1iv(this.addr,s),Je(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Od,s[a])}function ox(r,t,e){let i=this.cache,n=t.length,s=lh(e,n);Ke(i,s)||(r.uniform1iv(this.addr,s),Je(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||kd,s[a])}function hx(r){switch(r){case 5126:return Gg;case 35664:return Wg;case 35665:return qg;case 35666:return Xg;case 35674:return Yg;case 35675:return jg;case 35676:return $g;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return ix;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hx(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Ed(r,t){r.seq.push(t),r.map[t.id]=t}function lx(r,t,e){let i=r.name,n=i.length;for(rc.lastIndex=0;;){let s=rc.exec(i),a=rc.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===n){Ed(e,l===void 0?new ac(o,r,t):new oc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new hc(o),Ed(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);lx(s,a,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Td(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var cx=37297,ux=0;function dx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ad=new oe;function fx(r){xe._getMatrix(Ad,xe.workingColorSpace,r);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case Ar:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Rd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+dx(r.getShaderSource(t),o)}else return s}function px(r,t){let e=fx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mx(r,t){let e;switch(t){case qu:e="Linear";break;case Xu:e="Reinhard";break;case Yu:e="Cineon";break;case yo:e="ACESFilmic";break;case $u:e="AgX";break;case Zu:e="Neutral";break;case ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oh=new H;function gx(){xe.getLuminanceCoefficients(oh);let r=oh.x.toFixed(4),t=oh.y.toFixed(4),e=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function vx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Qr(r){return r!==""}function Cd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(r){return r.replace(_x,bx)}var Mx=new Map;function bx(r,t){let e=he[t];if(e===void 0){let i=Mx.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(r){return r.replace(wx,Sx)}function Sx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Dd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ex(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Xr?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===sn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case hs:case ls:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Rx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case Gu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ix(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Ex(e),l=Tx(e),c=Ax(e),u=Rx(e),f=Cx(e),p=xx(e),x=vx(s),m=n.createProgram(),g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qr).join(`
`),d.length>0&&(d+=`
`)):(g=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),d=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?he.tonemapping_pars_fragment:"",e.toneMapping!==yn?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=lc(a),a=Cd(a,e),a=Id(a,e),o=lc(o),o=Cd(o,e),o=Id(o,e),a=Pd(a),o=Pd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+g+a,y=v+d+o,w=Td(n,n.VERTEX_SHADER,_),E=Td(n,n.FRAGMENT_SHADER,y);n.attachShader(m,w),n.attachShader(m,E),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function A(M){if(r.debug.checkShaderErrors){let I=n.getProgramInfoLog(m)||"",L=n.getShaderInfoLog(w)||"",U=n.getShaderInfoLog(E)||"",C=I.trim(),P=L.trim(),O=U.trim(),N=!0,V=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,w,E);else{let j=Rd(n,w,"vertex"),ot=Rd(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+C+`
`+j+`
`+ot)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||O==="")&&(V=!1);V&&(M.diagnostics={runnable:N,programLog:C,vertexShader:{log:P,prefix:g},fragmentShader:{log:O,prefix:d}})}n.deleteShader(w),n.deleteShader(E),R=new rr(n,m),b=yx(n,m)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(m,cx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var Px=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uc(t),e.set(t,i)),i}},uc=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Dx(r,t,e,i,n,s,a){let o=new Ir,h=new cc,l=new Set,c=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,p=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,M,I,L){let U=I.fog,C=L.geometry,P=b.isMeshStandardMaterial?I.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||P),N=O&&O.mapping===Yr?O.image.height:null,V=x[b.type];b.precision!==null&&(p=n.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ot=j!==void 0?j.length:0,B=0;C.morphAttributes.position!==void 0&&(B=1),C.morphAttributes.normal!==void 0&&(B=2),C.morphAttributes.color!==void 0&&(B=3);let $,st,ht,G;if(V){let _e=an[V];$=_e.vertexShader,st=_e.fragmentShader}else $=b.vertexShader,st=b.fragmentShader,h.update(b),ht=h.getVertexShaderID(b),G=h.getFragmentShaderID(b);let Z=r.getRenderTarget(),K=r.state.buffers.depth.getReversed(),at=L.isInstancedMesh===!0,J=L.isBatchedMesh===!0,lt=!!b.map,pt=!!b.matcap,F=!!O,Dt=!!b.aoMap,Tt=!!b.lightMap,St=!!b.bumpMap,xt=!!b.normalMap,re=!!b.displacementMap,bt=!!b.emissiveMap,Ot=!!b.metalnessMap,de=!!b.roughnessMap,Lt=b.anisotropy>0,z=b.clearcoat>0,T=b.dispersion>0,q=b.iridescence>0,Q=b.sheen>0,ct=b.transmission>0,rt=Lt&&!!b.anisotropyMap,Ut=z&&!!b.clearcoatMap,_t=z&&!!b.clearcoatNormalMap,zt=z&&!!b.clearcoatRoughnessMap,Ft=q&&!!b.iridescenceMap,ft=q&&!!b.iridescenceThicknessMap,Rt=Q&&!!b.sheenColorMap,Kt=Q&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Ct=!!b.specularColorMap,le=!!b.specularIntensityMap,W=ct&&!!b.transmissionMap,vt=ct&&!!b.thicknessMap,wt=!!b.gradientMap,kt=!!b.alphaMap,mt=b.alphaTest>0,ut=!!b.alphaHash,Ht=!!b.extensions,ne=yn;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ne=r.toneMapping);let Ce={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:$,fragmentShader:st,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:J,batchingColor:J&&L._colorsTexture!==null,instancing:at,instancingColor:at&&L.instanceColor!==null,instancingMorph:at&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:es,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:pt,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:N,aoMap:Dt,lightMap:Tt,bumpMap:St,normalMap:xt,displacementMap:f&&re,emissiveMap:bt,normalMapObjectSpace:xt&&b.normalMapType===td,normalMapTangentSpace:xt&&b.normalMapType===sh,metalnessMap:Ot,roughnessMap:de,anisotropy:Lt,anisotropyMap:rt,clearcoat:z,clearcoatMap:Ut,clearcoatNormalMap:_t,clearcoatRoughnessMap:zt,dispersion:T,iridescence:q,iridescenceMap:Ft,iridescenceThicknessMap:ft,sheen:Q,sheenColorMap:Rt,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:Ct,specularIntensityMap:le,transmission:ct,transmissionMap:W,thicknessMap:vt,gradientMap:wt,opaque:b.transparent===!1&&b.blending===Qn&&b.alphaToCoverage===!1,alphaMap:kt,alphaTest:mt,alphaHash:ut,combine:b.combine,mapUv:lt&&m(b.map.channel),aoMapUv:Dt&&m(b.aoMap.channel),lightMapUv:Tt&&m(b.lightMap.channel),bumpMapUv:St&&m(b.bumpMap.channel),normalMapUv:xt&&m(b.normalMap.channel),displacementMapUv:re&&m(b.displacementMap.channel),emissiveMapUv:bt&&m(b.emissiveMap.channel),metalnessMapUv:Ot&&m(b.metalnessMap.channel),roughnessMapUv:de&&m(b.roughnessMap.channel),anisotropyMapUv:rt&&m(b.anisotropyMap.channel),clearcoatMapUv:Ut&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&m(b.sheenRoughnessMap.channel),specularMapUv:Wt&&m(b.specularMap.channel),specularColorMapUv:Ct&&m(b.specularColorMap.channel),specularIntensityMapUv:le&&m(b.specularIntensityMap.channel),transmissionMapUv:W&&m(b.transmissionMap.channel),thicknessMapUv:vt&&m(b.thicknessMap.channel),alphaMapUv:kt&&m(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xt||Lt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(lt||kt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:L.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&M.length>0,shadowMapType:r.shadowMap.type,toneMapping:ne,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===ri,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let M in b.defines)S.push(M),S.push(b.defines[M]);return b.isRawShaderMaterial===!1&&(v(S,b),_(S,b),S.push(r.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let S=x[b.type],M;if(S){let I=an[S];M=ud.clone(I.uniforms)}else M=b.uniforms;return M}function w(b,S){let M;for(let I=0,L=c.length;I<L;I++){let U=c[I];if(U.cacheKey===S){M=U,++M.usedTimes;break}}return M===void 0&&(M=new Ix(r,S,b,s),c.push(M)),M}function E(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function A(b){h.remove(b)}function R(){h.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:R}}function Lx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,h){r.get(a)[o]=h}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ux(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ld(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ud(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,p,x,m,g){let d=r[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=m,d.group=g),t++,d}function o(u,f,p,x,m,g){let d=a(u,f,p,x,m,g);p.transmission>0?i.push(d):p.transparent===!0?n.push(d):e.push(d)}function h(u,f,p,x,m,g){let d=a(u,f,p,x,m,g);p.transmission>0?i.unshift(d):p.transparent===!0?n.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Ux),i.length>1&&i.sort(f||Ld),n.length>1&&n.sort(f||Ld)}function c(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:c,sort:l}}function zx(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Ud,r.set(i,[a])):n>=s.length?(a=new Ud,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Fx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new jt};break;case"SpotLight":e={position:new H,direction:new H,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function Nx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var kx=0;function Bx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ox(r){let t=new Fx,e=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let n=new H,s=new qt,a=new qt;function o(l){let c=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,m=0,g=0,d=0,v=0,_=0,y=0,w=0,E=0,A=0;l.sort(Bx);for(let b=0,S=l.length;b<S;b++){let M=l[b],I=M.color,L=M.intensity,U=M.distance,C=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)c+=I.r*L,u+=I.g*L,f+=I.b*L;else if(M.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(M.sh.coefficients[P],L);A++}else if(M.isDirectionalLight){let P=t.get(M);if(P.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let O=M.shadow,N=e.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=C,i.directionalShadowMatrix[p]=M.shadow.matrix,v++}i.directional[p]=P,p++}else if(M.isSpotLight){let P=t.get(M);P.position.setFromMatrixPosition(M.matrixWorld),P.color.copy(I).multiplyScalar(L),P.distance=U,P.coneCos=Math.cos(M.angle),P.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),P.decay=M.decay,i.spot[m]=P;let O=M.shadow;if(M.map&&(i.spotLightMap[w]=M.map,w++,O.updateMatrices(M),M.castShadow&&E++),i.spotLightMatrix[m]=O.matrix,M.castShadow){let N=e.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.spotShadow[m]=N,i.spotShadowMap[m]=C,y++}m++}else if(M.isRectAreaLight){let P=t.get(M);P.color.copy(I).multiplyScalar(L),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=P,g++}else if(M.isPointLight){let P=t.get(M);if(P.color.copy(M.color).multiplyScalar(M.intensity),P.distance=M.distance,P.decay=M.decay,M.castShadow){let O=M.shadow,N=e.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,i.pointShadow[x]=N,i.pointShadowMap[x]=C,i.pointShadowMatrix[x]=M.shadow.matrix,_++}i.point[x]=P,x++}else if(M.isHemisphereLight){let P=t.get(M);P.skyColor.copy(M.color).multiplyScalar(L),P.groundColor.copy(M.groundColor).multiplyScalar(L),i.hemi[d]=P,d++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==m||R.rectAreaLength!==g||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=m,i.rectArea.length=g,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=m,R.rectAreaLength=g,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=A,i.version=kx++)}function h(l,c){let u=0,f=0,p=0,x=0,m=0,g=c.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let _=l[d];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:o,setupView:h,state:i}}function zd(r){let t=new Ox(r),e=[],i=[];function n(c){l.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function a(c){i.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function Hx(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new zd(r),t.set(n,[o])):s>=a.length?(o=new zd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wx(r,t,e){let i=new Fn,n=new ae,s=new ae,a=new ye,o=new Zs({depthPacking:nh}),h=new Ka,l={},c=e.maxTextureSize,u={[gn]:ri,[ri]:gn,[fe]:fe},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Qt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let d=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=r.getRenderTarget(),S=r.getActiveCubeFace(),M=r.getActiveMipmapLevel(),I=r.state;I.setBlending(vn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==sn&&this.type===sn,U=d===sn&&this.type!==sn;for(let C=0,P=E.length;C<P;C++){let O=E[C],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let V=N.getFrameExtents();if(n.multiply(V),s.copy(N.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/V.x),n.x=s.x*V.x,N.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/V.y),n.y=s.y*V.y,N.mapSize.y=s.y)),N.map===null||L===!0||U===!0){let ot=this.type!==sn?{minFilter:wi,magFilter:wi}:{};N.map!==null&&N.map.dispose(),N.map=new tn(n.x,n.y,ot),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let j=N.getViewportCount();for(let ot=0;ot<j;ot++){let B=N.getViewport(ot);a.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),I.viewport(a),N.updateMatrices(O,ot),i=N.getFrustum(),y(A,R,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===sn&&v(N,R),N.needsUpdate=!1}d=this.type,g.needsUpdate=!1,r.setRenderTarget(b,S,M)};function v(E,A){let R=t.update(m);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tn(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,R,f,m,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,R,p,m,null)}function _(E,A,R,b){let S=null,M=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)S=M;else if(S=R.isPointLight===!0?h:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=S.uuid,L=A.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let C=U[L];C===void 0&&(C=S.clone(),U[L]=C,A.addEventListener("dispose",w)),S=C}if(S.visible=A.visible,S.wireframe=A.wireframe,b===sn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=r.properties.get(S);I.light=R}return S}function y(E,A,R,b,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===sn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=t.update(E),U=E.material;if(Array.isArray(U)){let C=L.groups;for(let P=0,O=C.length;P<O;P++){let N=C[P],V=U[N.materialIndex];if(V&&V.visible){let j=_(E,V,b,S);E.onBeforeShadow(r,E,A,R,L,j,N),r.renderBufferDirect(R,null,L,j,E,N),E.onAfterShadow(r,E,A,R,L,j,N)}}}else if(U.visible){let C=_(E,U,b,S);E.onBeforeShadow(r,E,A,R,L,C,null),r.renderBufferDirect(R,null,L,C,E,null),E.onAfterShadow(r,E,A,R,L,C,null)}}let I=E.children;for(let L=0,U=I.length;L<U;L++)y(I[L],A,R,b,S)}function w(E){E.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var qx={[co]:uo,[fo]:go,[po]:xo,[ts]:mo,[uo]:co,[go]:fo,[xo]:po,[mo]:ts};function Xx(r,t){function e(){let W=!1,vt=new ye,wt=null,kt=new ye(0,0,0,0);return{setMask:function(mt){wt!==mt&&!W&&(r.colorMask(mt,mt,mt,mt),wt=mt)},setLocked:function(mt){W=mt},setClear:function(mt,ut,Ht,ne,Ce){Ce===!0&&(mt*=ne,ut*=ne,Ht*=ne),vt.set(mt,ut,Ht,ne),kt.equals(vt)===!1&&(r.clearColor(mt,ut,Ht,ne),kt.copy(vt))},reset:function(){W=!1,wt=null,kt.set(-1,0,0,0)}}}function i(){let W=!1,vt=!1,wt=null,kt=null,mt=null;return{setReversed:function(ut){if(vt!==ut){let Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),vt=ut;let ne=mt;mt=null,this.setClear(ne)}},getReversed:function(){return vt},setTest:function(ut){ut?Z(r.DEPTH_TEST):K(r.DEPTH_TEST)},setMask:function(ut){wt!==ut&&!W&&(r.depthMask(ut),wt=ut)},setFunc:function(ut){if(vt&&(ut=qx[ut]),kt!==ut){switch(ut){case co:r.depthFunc(r.NEVER);break;case uo:r.depthFunc(r.ALWAYS);break;case fo:r.depthFunc(r.LESS);break;case ts:r.depthFunc(r.LEQUAL);break;case po:r.depthFunc(r.EQUAL);break;case mo:r.depthFunc(r.GEQUAL);break;case go:r.depthFunc(r.GREATER);break;case xo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}kt=ut}},setLocked:function(ut){W=ut},setClear:function(ut){mt!==ut&&(vt&&(ut=1-ut),r.clearDepth(ut),mt=ut)},reset:function(){W=!1,wt=null,kt=null,mt=null,vt=!1}}}function n(){let W=!1,vt=null,wt=null,kt=null,mt=null,ut=null,Ht=null,ne=null,Ce=null;return{setTest:function(_e){W||(_e?Z(r.STENCIL_TEST):K(r.STENCIL_TEST))},setMask:function(_e){vt!==_e&&!W&&(r.stencilMask(_e),vt=_e)},setFunc:function(_e,hn,Ji){(wt!==_e||kt!==hn||mt!==Ji)&&(r.stencilFunc(_e,hn,Ji),wt=_e,kt=hn,mt=Ji)},setOp:function(_e,hn,Ji){(ut!==_e||Ht!==hn||ne!==Ji)&&(r.stencilOp(_e,hn,Ji),ut=_e,Ht=hn,ne=Ji)},setLocked:function(_e){W=_e},setClear:function(_e){Ce!==_e&&(r.clearStencil(_e),Ce=_e)},reset:function(){W=!1,vt=null,wt=null,kt=null,mt=null,ut=null,Ht=null,ne=null,Ce=null}}}let s=new e,a=new i,o=new n,h=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,d=null,v=null,_=null,y=null,w=null,E=null,A=new jt(0,0,0),R=0,b=!1,S=null,M=null,I=null,L=null,U=null,C=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=O>=2);let V=null,j={},ot=r.getParameter(r.SCISSOR_BOX),B=r.getParameter(r.VIEWPORT),$=new ye().fromArray(ot),st=new ye().fromArray(B);function ht(W,vt,wt,kt){let mt=new Uint8Array(4),ut=r.createTexture();r.bindTexture(W,ut),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ht=0;Ht<wt;Ht++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(vt,0,r.RGBA,1,1,kt,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(vt+Ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return ut}let G={};G[r.TEXTURE_2D]=ht(r.TEXTURE_2D,r.TEXTURE_2D,1),G[r.TEXTURE_CUBE_MAP]=ht(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[r.TEXTURE_2D_ARRAY]=ht(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),G[r.TEXTURE_3D]=ht(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(r.DEPTH_TEST),a.setFunc(ts),St(!1),xt(Fl),Z(r.CULL_FACE),Dt(vn);function Z(W){c[W]!==!0&&(r.enable(W),c[W]=!0)}function K(W){c[W]!==!1&&(r.disable(W),c[W]=!1)}function at(W,vt){return u[W]!==vt?(r.bindFramebuffer(W,vt),u[W]=vt,W===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=vt),W===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=vt),!0):!1}function J(W,vt){let wt=p,kt=!1;if(W){wt=f.get(vt),wt===void 0&&(wt=[],f.set(vt,wt));let mt=W.textures;if(wt.length!==mt.length||wt[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Ht=mt.length;ut<Ht;ut++)wt[ut]=r.COLOR_ATTACHMENT0+ut;wt.length=mt.length,kt=!0}}else wt[0]!==r.BACK&&(wt[0]=r.BACK,kt=!0);kt&&r.drawBuffers(wt)}function lt(W){return x!==W?(r.useProgram(W),x=W,!0):!1}let pt={[Ln]:r.FUNC_ADD,[Au]:r.FUNC_SUBTRACT,[Ru]:r.FUNC_REVERSE_SUBTRACT};pt[Cu]=r.MIN,pt[Iu]=r.MAX;let F={[Pu]:r.ZERO,[lo]:r.ONE,[Du]:r.SRC_COLOR,[Ha]:r.SRC_ALPHA,[ku]:r.SRC_ALPHA_SATURATE,[Fu]:r.DST_COLOR,[Uu]:r.DST_ALPHA,[Lu]:r.ONE_MINUS_SRC_COLOR,[Hs]:r.ONE_MINUS_SRC_ALPHA,[Nu]:r.ONE_MINUS_DST_COLOR,[zu]:r.ONE_MINUS_DST_ALPHA,[Bu]:r.CONSTANT_COLOR,[Ou]:r.ONE_MINUS_CONSTANT_COLOR,[Hu]:r.CONSTANT_ALPHA,[Vu]:r.ONE_MINUS_CONSTANT_ALPHA};function Dt(W,vt,wt,kt,mt,ut,Ht,ne,Ce,_e){if(W===vn){m===!0&&(K(r.BLEND),m=!1);return}if(m===!1&&(Z(r.BLEND),m=!0),W!==ho){if(W!==g||_e!==b){if((d!==Ln||y!==Ln)&&(r.blendEquation(r.FUNC_ADD),d=Ln,y=Ln),_e)switch(W){case Qn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFunc(r.ONE,r.ONE);break;case Nl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Qn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,_=null,w=null,E=null,A.set(0,0,0),R=0,g=W,b=_e}return}mt=mt||vt,ut=ut||wt,Ht=Ht||kt,(vt!==d||mt!==y)&&(r.blendEquationSeparate(pt[vt],pt[mt]),d=vt,y=mt),(wt!==v||kt!==_||ut!==w||Ht!==E)&&(r.blendFuncSeparate(F[wt],F[kt],F[ut],F[Ht]),v=wt,_=kt,w=ut,E=Ht),(ne.equals(A)===!1||Ce!==R)&&(r.blendColor(ne.r,ne.g,ne.b,Ce),A.copy(ne),R=Ce),g=W,b=!1}function Tt(W,vt){W.side===fe?K(r.CULL_FACE):Z(r.CULL_FACE);let wt=W.side===ri;vt&&(wt=!wt),St(wt),W.blending===Qn&&W.transparent===!1?Dt(vn):Dt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let kt=W.stencilWrite;o.setTest(kt),kt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):K(r.SAMPLE_ALPHA_TO_COVERAGE)}function St(W){S!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),S=W)}function xt(W){W!==Su?(Z(r.CULL_FACE),W!==M&&(W===Fl?r.cullFace(r.BACK):W===Eu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):K(r.CULL_FACE),M=W}function re(W){W!==I&&(P&&r.lineWidth(W),I=W)}function bt(W,vt,wt){W?(Z(r.POLYGON_OFFSET_FILL),(L!==vt||U!==wt)&&(r.polygonOffset(vt,wt),L=vt,U=wt)):K(r.POLYGON_OFFSET_FILL)}function Ot(W){W?Z(r.SCISSOR_TEST):K(r.SCISSOR_TEST)}function de(W){W===void 0&&(W=r.TEXTURE0+C-1),V!==W&&(r.activeTexture(W),V=W)}function Lt(W,vt,wt){wt===void 0&&(V===null?wt=r.TEXTURE0+C-1:wt=V);let kt=j[wt];kt===void 0&&(kt={type:void 0,texture:void 0},j[wt]=kt),(kt.type!==W||kt.texture!==vt)&&(V!==wt&&(r.activeTexture(wt),V=wt),r.bindTexture(W,vt||G[W]),kt.type=W,kt.texture=vt)}function z(){let W=j[V];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(W){$.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),$.copy(W))}function Kt(W){st.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),st.copy(W))}function Wt(W,vt){let wt=l.get(vt);wt===void 0&&(wt=new WeakMap,l.set(vt,wt));let kt=wt.get(W);kt===void 0&&(kt=r.getUniformBlockIndex(vt,W.name),wt.set(W,kt))}function Ct(W,vt){let kt=l.get(vt).get(W);h.get(vt)!==kt&&(r.uniformBlockBinding(vt,kt,W.__bindingPointIndex),h.set(vt,kt))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},V=null,j={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,d=null,v=null,_=null,y=null,w=null,E=null,A=new jt(0,0,0),R=0,b=!1,S=null,M=null,I=null,L=null,U=null,$.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:K,bindFramebuffer:at,drawBuffers:J,useProgram:lt,setBlending:Dt,setMaterial:Tt,setFlipSided:St,setCullFace:xt,setLineWidth:re,setPolygonOffset:bt,setScissorTest:Ot,activeTexture:de,bindTexture:Lt,unbindTexture:z,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Ft,texImage3D:ft,updateUBOMapping:Wt,uniformBlockBinding:Ct,texStorage2D:_t,texStorage3D:zt,texSubImage2D:Q,texSubImage3D:ct,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ut,scissor:Rt,viewport:Kt,reset:le}}function Yx(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,c=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,T){return p?new OffscreenCanvas(z,T):Gs("canvas")}function m(z,T,q){let Q=1,ct=Lt(z);if((ct.width>q||ct.height>q)&&(Q=q/Math.max(ct.width,ct.height)),Q<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let rt=Math.floor(Q*ct.width),Ut=Math.floor(Q*ct.height);u===void 0&&(u=x(rt,Ut));let _t=T?x(rt,Ut):u;return _t.width=rt,_t.height=Ut,_t.getContext("2d").drawImage(z,0,0,rt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+Ut+")."),_t}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),z;return z}function g(z){return z.generateMipmaps}function d(z){r.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(z,T,q,Q,ct=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let rt=T;if(T===r.RED&&(q===r.FLOAT&&(rt=r.R32F),q===r.HALF_FLOAT&&(rt=r.R16F),q===r.UNSIGNED_BYTE&&(rt=r.R8)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(rt=r.R8UI),q===r.UNSIGNED_SHORT&&(rt=r.R16UI),q===r.UNSIGNED_INT&&(rt=r.R32UI),q===r.BYTE&&(rt=r.R8I),q===r.SHORT&&(rt=r.R16I),q===r.INT&&(rt=r.R32I)),T===r.RG&&(q===r.FLOAT&&(rt=r.RG32F),q===r.HALF_FLOAT&&(rt=r.RG16F),q===r.UNSIGNED_BYTE&&(rt=r.RG8)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(rt=r.RG8UI),q===r.UNSIGNED_SHORT&&(rt=r.RG16UI),q===r.UNSIGNED_INT&&(rt=r.RG32UI),q===r.BYTE&&(rt=r.RG8I),q===r.SHORT&&(rt=r.RG16I),q===r.INT&&(rt=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(rt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(rt=r.RGB16UI),q===r.UNSIGNED_INT&&(rt=r.RGB32UI),q===r.BYTE&&(rt=r.RGB8I),q===r.SHORT&&(rt=r.RGB16I),q===r.INT&&(rt=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(rt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(rt=r.RGBA16UI),q===r.UNSIGNED_INT&&(rt=r.RGBA32UI),q===r.BYTE&&(rt=r.RGBA8I),q===r.SHORT&&(rt=r.RGBA16I),q===r.INT&&(rt=r.RGBA32I)),T===r.RGB&&(q===r.UNSIGNED_INT_5_9_9_9_REV&&(rt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(rt=r.R11F_G11F_B10F)),T===r.RGBA){let Ut=ct?Ar:xe.getTransfer(Q);q===r.FLOAT&&(rt=r.RGBA32F),q===r.HALF_FLOAT&&(rt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(rt=Ut===Me?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(rt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(rt=r.RGB5_A1)}return(rt===r.R16F||rt===r.R32F||rt===r.RG16F||rt===r.RG32F||rt===r.RGBA16F||rt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(z,T){let q;return z?T===null||T===On||T===tr?q=r.DEPTH24_STENCIL8:T===ki?q=r.DEPTH32F_STENCIL8:T===Qs&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===On||T===tr?q=r.DEPTH_COMPONENT24:T===ki?q=r.DEPTH_COMPONENT32F:T===Qs&&(q=r.DEPTH_COMPONENT16),q}function w(z,T){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==wi&&z.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function E(z){let T=z.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&c.delete(T)}function A(z){let T=z.target;T.removeEventListener("dispose",A),S(T)}function R(z){let T=i.get(z);if(T.__webglInit===void 0)return;let q=z.source,Q=f.get(q);if(Q){let ct=Q[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(z),Object.keys(Q).length===0&&f.delete(q)}i.remove(z)}function b(z){let T=i.get(z);r.deleteTexture(T.__webglTexture);let q=z.source,Q=f.get(q);delete Q[T.__cacheKey],a.memory.textures--}function S(z){let T=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ct=0;ct<T.__webglFramebuffer[Q].length;ct++)r.deleteFramebuffer(T.__webglFramebuffer[Q][ct]);else r.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Q]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=z.textures;for(let Q=0,ct=q.length;Q<ct;Q++){let rt=i.get(q[Q]);rt.__webglTexture&&(r.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(q[Q])}i.remove(z)}let M=0;function I(){M=0}function L(){let z=M;return z>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+n.maxTextures),M+=1,z}function U(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function C(z,T){let q=i.get(z);if(z.isVideoTexture&&Ot(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&q.__version!==z.version){let Q=z.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,z,T);return}}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function P(z,T){let q=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){G(q,z,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function O(z,T){let q=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){G(q,z,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function N(z,T){let q=i.get(z);if(z.version>0&&q.__version!==z.version){Z(q,z,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let V={[Fi]:r.REPEAT,[Dn]:r.CLAMP_TO_EDGE,[Va]:r.MIRRORED_REPEAT},j={[wi]:r.NEAREST,[Ju]:r.NEAREST_MIPMAP_NEAREST,[jr]:r.NEAREST_MIPMAP_LINEAR,[ii]:r.LINEAR,[Mo]:r.LINEAR_MIPMAP_NEAREST,[Bn]:r.LINEAR_MIPMAP_LINEAR},ot={[ed]:r.NEVER,[od]:r.ALWAYS,[id]:r.LESS,[Yl]:r.LEQUAL,[nd]:r.EQUAL,[ad]:r.GEQUAL,[sd]:r.GREATER,[rd]:r.NOTEQUAL};function B(z,T){if(T.type===ki&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Mo||T.magFilter===jr||T.magFilter===Bn||T.minFilter===ii||T.minFilter===Mo||T.minFilter===jr||T.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,V[T.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,V[T.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,V[T.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,j[T.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wi||T.minFilter!==jr&&T.minFilter!==Bn||T.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(z,T){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",E));let Q=T.source,ct=f.get(Q);ct===void 0&&(ct={},f.set(Q,ct));let rt=U(T);if(rt!==z.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ct[rt].usedTimes++;let Ut=ct[z.__cacheKey];Ut!==void 0&&(ct[z.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(T)),z.__cacheKey=rt,z.__webglTexture=ct[rt].texture}return q}function st(z,T,q){return Math.floor(Math.floor(z/q)/T)}function ht(z,T,q,Q){let rt=z.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,q,Q,T.data);else{rt.sort((ft,Rt)=>ft.start-Rt.start);let Ut=0;for(let ft=1;ft<rt.length;ft++){let Rt=rt[Ut],Kt=rt[ft],Wt=Rt.start+Rt.count,Ct=st(Kt.start,T.width,4),le=st(Rt.start,T.width,4);Kt.start<=Wt+1&&Ct===le&&st(Kt.start+Kt.count-1,T.width,4)===Ct?Rt.count=Math.max(Rt.count,Kt.start+Kt.count-Rt.start):(++Ut,rt[Ut]=Kt)}rt.length=Ut+1;let _t=r.getParameter(r.UNPACK_ROW_LENGTH),zt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ft=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let ft=0,Rt=rt.length;ft<Rt;ft++){let Kt=rt[ft],Wt=Math.floor(Kt.start/4),Ct=Math.ceil(Kt.count/4),le=Wt%T.width,W=Math.floor(Wt/T.width),vt=Ct,wt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,le),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),e.texSubImage2D(r.TEXTURE_2D,0,le,W,vt,wt,q,Q,T.data)}z.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,_t),r.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ft)}}function G(z,T,q){let Q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=r.TEXTURE_3D);let ct=$(z,T),rt=T.source;e.bindTexture(Q,z.__webglTexture,r.TEXTURE0+q);let Ut=i.get(rt);if(rt.version!==Ut.__version||ct===!0){e.activeTexture(r.TEXTURE0+q);let _t=xe.getPrimaries(xe.workingColorSpace),zt=T.colorSpace===_n?null:xe.getPrimaries(T.colorSpace),Ft=T.colorSpace===_n||_t===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ft=m(T.image,!1,n.maxTextureSize);ft=de(T,ft);let Rt=s.convert(T.format,T.colorSpace),Kt=s.convert(T.type),Wt=_(T.internalFormat,Rt,Kt,T.colorSpace,T.isVideoTexture);B(Q,T);let Ct,le=T.mipmaps,W=T.isVideoTexture!==!0,vt=Ut.__version===void 0||ct===!0,wt=rt.dataReady,kt=w(T,ft);if(T.isDepthTexture)Wt=y(T.format===er,T.type),vt&&(W?e.texStorage2D(r.TEXTURE_2D,1,Wt,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Rt,Kt,null));else if(T.isDataTexture)if(le.length>0){W&&vt&&e.texStorage2D(r.TEXTURE_2D,kt,Wt,le[0].width,le[0].height);for(let mt=0,ut=le.length;mt<ut;mt++)Ct=le[mt],W?wt&&e.texSubImage2D(r.TEXTURE_2D,mt,0,0,Ct.width,Ct.height,Rt,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,mt,Wt,Ct.width,Ct.height,0,Rt,Kt,Ct.data);T.generateMipmaps=!1}else W?(vt&&e.texStorage2D(r.TEXTURE_2D,kt,Wt,ft.width,ft.height),wt&&ht(T,ft,Rt,Kt)):e.texImage2D(r.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Rt,Kt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,kt,Wt,le[0].width,le[0].height,ft.depth);for(let mt=0,ut=le.length;mt<ut;mt++)if(Ct=le[mt],T.format!==Ze)if(Rt!==null)if(W){if(wt)if(T.layerUpdates.size>0){let Ht=Ql(Ct.width,Ct.height,T.format,T.type);for(let ne of T.layerUpdates){let Ce=Ct.data.subarray(ne*Ht/Ct.data.BYTES_PER_ELEMENT,(ne+1)*Ht/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,ne,Ct.width,Ct.height,1,Rt,Ce)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,0,Ct.width,Ct.height,ft.depth,Rt,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,mt,Wt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?wt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,mt,0,0,0,Ct.width,Ct.height,ft.depth,Rt,Kt,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,mt,Wt,Ct.width,Ct.height,ft.depth,0,Rt,Kt,Ct.data)}else{W&&vt&&e.texStorage2D(r.TEXTURE_2D,kt,Wt,le[0].width,le[0].height);for(let mt=0,ut=le.length;mt<ut;mt++)Ct=le[mt],T.format!==Ze?Rt!==null?W?wt&&e.compressedTexSubImage2D(r.TEXTURE_2D,mt,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,mt,Wt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?wt&&e.texSubImage2D(r.TEXTURE_2D,mt,0,0,Ct.width,Ct.height,Rt,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,mt,Wt,Ct.width,Ct.height,0,Rt,Kt,Ct.data)}else if(T.isDataArrayTexture)if(W){if(vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,kt,Wt,ft.width,ft.height,ft.depth),wt)if(T.layerUpdates.size>0){let mt=Ql(ft.width,ft.height,T.format,T.type);for(let ut of T.layerUpdates){let Ht=ft.data.subarray(ut*mt/ft.data.BYTES_PER_ELEMENT,(ut+1)*mt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ut,ft.width,ft.height,1,Rt,Kt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Rt,Kt,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,ft.width,ft.height,ft.depth,0,Rt,Kt,ft.data);else if(T.isData3DTexture)W?(vt&&e.texStorage3D(r.TEXTURE_3D,kt,Wt,ft.width,ft.height,ft.depth),wt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Rt,Kt,ft.data)):e.texImage3D(r.TEXTURE_3D,0,Wt,ft.width,ft.height,ft.depth,0,Rt,Kt,ft.data);else if(T.isFramebufferTexture){if(vt)if(W)e.texStorage2D(r.TEXTURE_2D,kt,Wt,ft.width,ft.height);else{let mt=ft.width,ut=ft.height;for(let Ht=0;Ht<kt;Ht++)e.texImage2D(r.TEXTURE_2D,Ht,Wt,mt,ut,0,Rt,Kt,null),mt>>=1,ut>>=1}}else if(le.length>0){if(W&&vt){let mt=Lt(le[0]);e.texStorage2D(r.TEXTURE_2D,kt,Wt,mt.width,mt.height)}for(let mt=0,ut=le.length;mt<ut;mt++)Ct=le[mt],W?wt&&e.texSubImage2D(r.TEXTURE_2D,mt,0,0,Rt,Kt,Ct):e.texImage2D(r.TEXTURE_2D,mt,Wt,Rt,Kt,Ct);T.generateMipmaps=!1}else if(W){if(vt){let mt=Lt(ft);e.texStorage2D(r.TEXTURE_2D,kt,Wt,mt.width,mt.height)}wt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Rt,Kt,ft)}else e.texImage2D(r.TEXTURE_2D,0,Wt,Rt,Kt,ft);g(T)&&d(Q),Ut.__version=rt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Z(z,T,q){if(T.image.length!==6)return;let Q=$(z,T),ct=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+q);let rt=i.get(ct);if(ct.version!==rt.__version||Q===!0){e.activeTexture(r.TEXTURE0+q);let Ut=xe.getPrimaries(xe.workingColorSpace),_t=T.colorSpace===_n?null:xe.getPrimaries(T.colorSpace),zt=T.colorSpace===_n||Ut===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Ft=T.isCompressedTexture||T.image[0].isCompressedTexture,ft=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let ut=0;ut<6;ut++)!Ft&&!ft?Rt[ut]=m(T.image[ut],!0,n.maxCubemapSize):Rt[ut]=ft?T.image[ut].image:T.image[ut],Rt[ut]=de(T,Rt[ut]);let Kt=Rt[0],Wt=s.convert(T.format,T.colorSpace),Ct=s.convert(T.type),le=_(T.internalFormat,Wt,Ct,T.colorSpace),W=T.isVideoTexture!==!0,vt=rt.__version===void 0||Q===!0,wt=ct.dataReady,kt=w(T,Kt);B(r.TEXTURE_CUBE_MAP,T);let mt;if(Ft){W&&vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,kt,le,Kt.width,Kt.height);for(let ut=0;ut<6;ut++){mt=Rt[ut].mipmaps;for(let Ht=0;Ht<mt.length;Ht++){let ne=mt[Ht];T.format!==Ze?Wt!==null?W?wt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,ne.width,ne.height,Wt,ne.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,le,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?wt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,ne.width,ne.height,Wt,Ct,ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,le,ne.width,ne.height,0,Wt,Ct,ne.data)}}}else{if(mt=T.mipmaps,W&&vt){mt.length>0&&kt++;let ut=Lt(Rt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,kt,le,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(ft){W?wt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Rt[ut].width,Rt[ut].height,Wt,Ct,Rt[ut].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,le,Rt[ut].width,Rt[ut].height,0,Wt,Ct,Rt[ut].data);for(let Ht=0;Ht<mt.length;Ht++){let Ce=mt[Ht].image[ut].image;W?wt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,Ce.width,Ce.height,Wt,Ct,Ce.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,le,Ce.width,Ce.height,0,Wt,Ct,Ce.data)}}else{W?wt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Wt,Ct,Rt[ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,le,Wt,Ct,Rt[ut]);for(let Ht=0;Ht<mt.length;Ht++){let ne=mt[Ht];W?wt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,Wt,Ct,ne.image[ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,le,Wt,Ct,ne.image[ut])}}}g(T)&&d(r.TEXTURE_CUBE_MAP),rt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function K(z,T,q,Q,ct,rt){let Ut=s.convert(q.format,q.colorSpace),_t=s.convert(q.type),zt=_(q.internalFormat,Ut,_t,q.colorSpace),Ft=i.get(T),ft=i.get(q);if(ft.__renderTarget=T,!Ft.__hasExternalTextures){let Rt=Math.max(1,T.width>>rt),Kt=Math.max(1,T.height>>rt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,zt,Rt,Kt,T.depth,0,Ut,_t,null):e.texImage2D(ct,rt,zt,Rt,Kt,0,Ut,_t,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),bt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,ct,ft.__webglTexture,0,re(T)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,ct,ft.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(z,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,z),T.depthBuffer){let Q=T.depthTexture,ct=Q&&Q.isDepthTexture?Q.type:null,rt=y(T.stencilBuffer,ct),Ut=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=re(T);bt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t,rt,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,rt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,rt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ut,r.RENDERBUFFER,z)}else{let Q=T.textures;for(let ct=0;ct<Q.length;ct++){let rt=Q[ct],Ut=s.convert(rt.format,rt.colorSpace),_t=s.convert(rt.type),zt=_(rt.internalFormat,Ut,_t,rt.colorSpace),Ft=re(T);q&&bt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,zt,T.width,T.height):bt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ft,zt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,zt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function J(z,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),C(T.depthTexture,0);let ct=Q.__webglTexture,rt=re(T);if(T.depthTexture.format===Vs)bt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0);else if(T.depthTexture.format===er)bt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function lt(z){let T=i.get(z),q=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let Q=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",ct)};Q.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=Q}if(z.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=z.texture.mipmaps;Q&&Q.length>0?J(T.__webglFramebuffer[0],z):J(T.__webglFramebuffer,z)}else if(q){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=r.createRenderbuffer(),at(T.__webglDepthbuffer[Q],z,!1);else{let ct=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,rt)}}else{let Q=z.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),at(T.__webglDepthbuffer,z,!1);else{let ct=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,rt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function pt(z,T,q){let Q=i.get(z);T!==void 0&&K(Q.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&lt(z)}function F(z){let T=z.texture,q=i.get(z),Q=i.get(T);z.addEventListener("dispose",A);let ct=z.textures,rt=z.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=T.version,a.memory.textures++),rt){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let zt=0;zt<T.mipmaps.length;zt++)q.__webglFramebuffer[_t][zt]=r.createFramebuffer()}else q.__webglFramebuffer[_t]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)q.__webglFramebuffer[_t]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Ut)for(let _t=0,zt=ct.length;_t<zt;_t++){let Ft=i.get(ct[_t]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&bt(z)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){let zt=ct[_t];q.__webglColorRenderbuffer[_t]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let Ft=s.convert(zt.format,zt.colorSpace),ft=s.convert(zt.type),Rt=_(zt.internalFormat,Ft,ft,zt.colorSpace,z.isXRRenderTarget===!0),Kt=re(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,Rt,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),at(q.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),B(r.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)K(q.__webglFramebuffer[_t][zt],z,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt);else K(q.__webglFramebuffer[_t],z,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(T)&&d(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let _t=0,zt=ct.length;_t<zt;_t++){let Ft=ct[_t],ft=i.get(Ft),Rt=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Rt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ft.__webglTexture),B(Rt,Ft),K(q.__webglFramebuffer,z,Ft,r.COLOR_ATTACHMENT0+_t,Rt,0),g(Ft)&&d(Rt)}e.unbindTexture()}else{let _t=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_t=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,Q.__webglTexture),B(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)K(q.__webglFramebuffer[zt],z,T,r.COLOR_ATTACHMENT0,_t,zt);else K(q.__webglFramebuffer,z,T,r.COLOR_ATTACHMENT0,_t,0);g(T)&&d(_t),e.unbindTexture()}z.depthBuffer&&lt(z)}function Dt(z){let T=z.textures;for(let q=0,Q=T.length;q<Q;q++){let ct=T[q];if(g(ct)){let rt=v(z),Ut=i.get(ct).__webglTexture;e.bindTexture(rt,Ut),d(rt),e.unbindTexture()}}}let Tt=[],St=[];function xt(z){if(z.samples>0){if(bt(z)===!1){let T=z.textures,q=z.width,Q=z.height,ct=r.COLOR_BUFFER_BIT,rt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=i.get(z),_t=T.length>1;if(_t)for(let Ft=0;Ft<T.length;Ft++)e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let zt=z.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),_t){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let ft=i.get(T[Ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ft,0)}r.blitFramebuffer(0,0,q,Q,0,0,q,Q,ct,r.NEAREST),h===!0&&(Tt.length=0,St.length=0,Tt.push(r.COLOR_ATTACHMENT0+Ft),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Tt.push(rt),St.push(rt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,St)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_t)for(let Ft=0;Ft<T.length;Ft++){e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let ft=i.get(T[Ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,ft,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&h){let T=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function re(z){return Math.min(n.maxSamples,z.samples)}function bt(z){let T=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(z){let T=a.render.frame;c.get(z)!==T&&(c.set(z,T),z.update())}function de(z,T){let q=z.colorSpace,Q=z.format,ct=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==es&&q!==_n&&(xe.getTransfer(q)===Me?(Q!==Ze||ct!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Lt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=C,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=pt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=bt}function jx(r,t){function e(i,n=_n){let s,a=xe.getTransfer(n);if(i===$i)return r.UNSIGNED_BYTE;if(i===wo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===So)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Vl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Gl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ol)return r.BYTE;if(i===Hl)return r.SHORT;if(i===Qs)return r.UNSIGNED_SHORT;if(i===bo)return r.INT;if(i===On)return r.UNSIGNED_INT;if(i===ki)return r.FLOAT;if(i===rn)return r.HALF_FLOAT;if(i===Wl)return r.ALPHA;if(i===ql)return r.RGB;if(i===Ze)return r.RGBA;if(i===Vs)return r.DEPTH_COMPONENT;if(i===er)return r.DEPTH_STENCIL;if(i===Eo)return r.RED;if(i===To)return r.RED_INTEGER;if(i===Xl)return r.RG;if(i===Ao)return r.RG_INTEGER;if(i===Ro)return r.RGBA_INTEGER;if(i===$r||i===Zr||i===Kr||i===Jr)if(a===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Co||i===Io||i===Po||i===Do)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Uo||i===zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lo||i===Uo)return a===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fo||i===No||i===ko||i===Bo||i===Oo||i===Ho||i===Vo||i===Go||i===Wo||i===qo||i===Xo||i===Yo||i===jo||i===$o)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Ko||i===Jo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Zo)return a===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qo||i===th||i===eh||i===ih)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:$x,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Xe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends xn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,f=null,p=null,x=null,m=typeof XRWebGLBinding<"u",g=new dc,d={},v=e.getContextAttributes(),_=null,y=null,w=[],E=[],A=new ae,R=null,b=new li;b.viewport=new ye;let S=new li;S.viewport=new ye;let M=[b,S],I=new oo,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=w[G];return Z===void 0&&(Z=new js,w[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=w[G];return Z===void 0&&(Z=new js,w[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=w[G];return Z===void 0&&(Z=new js,w[G]=Z),Z.getHandSpace()};function C(G){let Z=E.indexOf(G.inputSource);if(Z===-1)return;let K=w[Z];K!==void 0&&(K.update(G.inputSource,G.frame,l||a),K.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",O);for(let G=0;G<w.length;G++){let Z=E[G];Z!==null&&(E[G]=null,w[G].disconnect(Z))}L=null,U=null,g.reset();for(let G in d)delete d[G];t.setRenderTarget(_),p=null,f=null,u=null,n=null,y=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",P),n.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,at=null,J=null;v.depth&&(J=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=v.stencil?er:Vs,at=v.stencil?tr:On);let lt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(lt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:Ze,type:$i,depthTexture:new Fr(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,K),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new tn(p.framebufferWidth,p.framebufferHeight,{format:Ze,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await n.requestReferenceSpace(o),ht.setContext(n),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(G){for(let Z=0;Z<G.removed.length;Z++){let K=G.removed[Z],at=E.indexOf(K);at>=0&&(E[at]=null,w[at].disconnect(K))}for(let Z=0;Z<G.added.length;Z++){let K=G.added[Z],at=E.indexOf(K);if(at===-1){for(let lt=0;lt<w.length;lt++)if(lt>=E.length){E.push(K),at=lt;break}else if(E[lt]===null){E[lt]=K,at=lt;break}if(at===-1)break}let J=w[at];J&&J.connect(K)}}let N=new H,V=new H;function j(G,Z,K){N.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(K.matrixWorld);let at=N.distanceTo(V),J=Z.projectionMatrix.elements,lt=K.projectionMatrix.elements,pt=J[14]/(J[10]-1),F=J[14]/(J[10]+1),Dt=(J[9]+1)/J[5],Tt=(J[9]-1)/J[5],St=(J[8]-1)/J[0],xt=(lt[8]+1)/lt[0],re=pt*St,bt=pt*xt,Ot=at/(-St+xt),de=Ot*-St;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(de),G.translateZ(Ot),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),J[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Lt=pt+Ot,z=F+Ot,T=re-de,q=bt+(at-de),Q=Dt*F/z*Lt,ct=Tt*F/z*Lt;G.projectionMatrix.makePerspective(T,q,Q,ct,Lt,z),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ot(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;let Z=G.near,K=G.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(K=g.depthFar)),I.near=S.near=b.near=Z,I.far=S.far=b.far=K,(L!==I.near||U!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,U=I.far),I.layers.mask=G.layers.mask|6,b.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let at=G.parent,J=I.cameras;ot(I,at);for(let lt=0;lt<J.length;lt++)ot(J[lt],at);J.length===2?j(I,b,S):I.projectionMatrix.copy(b.projectionMatrix),B(G,I,at)};function B(G,Z,K){K===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(K.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Wa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return h},this.setFoveation=function(G){h=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(G){return d[G]};let $=null;function st(G,Z){if(c=Z.getViewerPose(l||a),x=Z,c!==null){let K=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let at=!1;K.length!==I.cameras.length&&(I.cameras.length=0,at=!0);for(let F=0;F<K.length;F++){let Dt=K[F],Tt=null;if(p!==null)Tt=p.getViewport(Dt);else{let xt=u.getViewSubImage(f,Dt);Tt=xt.viewport,F===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let St=M[F];St===void 0&&(St=new li,St.layers.enable(F),St.viewport=new ye,M[F]=St),St.matrix.fromArray(Dt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Dt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),F===0&&(I.matrix.copy(St.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),at===!0&&I.cameras.push(St)}let J=n.enabledFeatures;if(J&&J.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let F=u.getDepthInformation(K[0]);F&&F.isValid&&F.texture&&g.init(F,n.renderState)}if(J&&J.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<K.length;F++){let Dt=K[F].camera;if(Dt){let Tt=d[Dt];Tt||(Tt=new Nr,d[Dt]=Tt);let St=u.getCameraImage(Dt);Tt.sourceTexture=St}}}}for(let K=0;K<w.length;K++){let at=E[K],J=w[K];at!==null&&J!==void 0&&J.update(at,Z,l||a)}$&&$(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),x=null}let ht=new Fd;ht.setAnimationLoop(st),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}},ds=new Si,Kx=new qt;function Jx(r,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Zl(r)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function n(g,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),u(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),x(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),m(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?h(g,d,v,_):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===ri&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===ri&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function h(g,d,v,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ri&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Qx(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(v,w);let E=t.render.frame;s[v.id]!==E&&(f(v),s[v.id]=E)}function c(v){let _=u();v.__bindingPointIndex=_;let y=r.createBuffer(),w=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,w,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=n[v.id],y=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,S=R.length;b<S;b++){let M=R[b];if(p(M,E,b,w)===!0){let I=M.__offset,L=Array.isArray(M.value)?M.value:[M.value],U=0;for(let C=0;C<L.length;C++){let P=L[C],O=m(P);typeof P=="number"||typeof P=="boolean"?(M.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,I+U,M.__data)):P.isMatrix3?(M.__data[0]=P.elements[0],M.__data[1]=P.elements[1],M.__data[2]=P.elements[2],M.__data[3]=0,M.__data[4]=P.elements[3],M.__data[5]=P.elements[4],M.__data[6]=P.elements[5],M.__data[7]=0,M.__data[8]=P.elements[6],M.__data[9]=P.elements[7],M.__data[10]=P.elements[8],M.__data[11]=0):(P.toArray(M.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,M.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(v,_,y,w){let E=v.value,A=_+"_"+y;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let R=w[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(v){let _=v.uniforms,y=0,w=16;for(let A=0,R=_.length;A<R;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=b.length;S<M;S++){let I=b[S],L=Array.isArray(I.value)?I.value:[I.value];for(let U=0,C=L.length;U<C;U++){let P=L[U],O=m(P),N=y%w,V=N%O.boundary,j=N+V;y+=V,j!==0&&w-j<O.storage&&(y+=w-j),I.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=O.storage}}}let E=y%w;return E>0&&(y+=w-E),v.__size=y,v.__cache={},this}function m(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function d(){for(let v in n)r.deleteBuffer(n[v]);a=[],n={},s={}}return{bind:h,update:l,dispose:d}}var hh=class{constructor(t={}){let{canvas:e=hd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),m=new Int32Array(4),g=null,d=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Oe;let E=0,A=0,R=null,b=-1,S=null,M=new ye,I=new ye,L=null,U=new jt(0),C=0,P=e.width,O=e.height,N=1,V=null,j=null,ot=new ye(0,0,P,O),B=new ye(0,0,P,O),$=!1,st=new Fn,ht=!1,G=!1,Z=new qt,K=new H,at=new ye,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function pt(){return R===null?N:1}let F=i;function Dt(D,X){return e.getContext(D,X)}try{let D={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){let X="webgl2";if(F=Dt(X,D),F===null)throw Dt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Tt,St,xt,re,bt,Ot,de,Lt,z,T,q,Q,ct,rt,Ut,_t,zt,Ft,ft,Rt,Kt,Wt,Ct,le;function W(){Tt=new xg(F),Tt.init(),Wt=new jx(F,Tt),St=new cg(F,Tt,t,Wt),xt=new Xx(F,Tt),St.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),re=new _g(F),bt=new Lx,Ot=new Yx(F,Tt,xt,bt,St,Wt,re),de=new dg(y),Lt=new gg(y),z=new Tp(F),Ct=new hg(F,z),T=new vg(F,z,re,Ct),q=new bg(F,T,z,re),ft=new Mg(F,St,Ot),_t=new ug(bt),Q=new Dx(y,de,Lt,Tt,St,Ct,_t),ct=new Jx(y,bt),rt=new zx,Ut=new Hx(Tt),Ft=new og(y,de,Lt,xt,q,p,h),zt=new Wx(y,q,St),le=new Qx(F,re,St,xt),Rt=new lg(F,Tt,re),Kt=new yg(F,Tt,re),re.programs=Q.programs,y.capabilities=St,y.extensions=Tt,y.properties=bt,y.renderLists=rt,y.shadowMap=zt,y.state=xt,y.info=re}W();let vt=new fc(y,F);this.xr=vt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=Tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(P,O,!1))},this.getSize=function(D){return D.set(P,O)},this.setSize=function(D,X,et=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,O=X,e.width=Math.floor(D*N),e.height=Math.floor(X*N),et===!0&&(e.style.width=D+"px",e.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(P*N,O*N).floor()},this.setDrawingBufferSize=function(D,X,et){P=D,O=X,N=et,e.width=Math.floor(D*et),e.height=Math.floor(X*et),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(ot)},this.setViewport=function(D,X,et,it){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,X,et,it),xt.viewport(M.copy(ot).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(B)},this.setScissor=function(D,X,et,it){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,X,et,it),xt.scissor(I.copy(B).multiplyScalar(N).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(D){xt.setScissorTest($=D)},this.setOpaqueSort=function(D){V=D},this.setTransparentSort=function(D){j=D},this.getClearColor=function(D){return D.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(D=!0,X=!0,et=!0){let it=0;if(D){let Y=!1;if(R!==null){let gt=R.texture.format;Y=gt===Ro||gt===Ao||gt===To}if(Y){let gt=R.texture.type,Pt=gt===$i||gt===On||gt===Qs||gt===tr||gt===wo||gt===So,Bt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Zt=Bt.r,Jt=Bt.g,Yt=Bt.b;Pt?(x[0]=Zt,x[1]=Jt,x[2]=Yt,x[3]=Nt,F.clearBufferuiv(F.COLOR,0,x)):(m[0]=Zt,m[1]=Jt,m[2]=Yt,m[3]=Nt,F.clearBufferiv(F.COLOR,0,m))}else it|=F.COLOR_BUFFER_BIT}X&&(it|=F.DEPTH_BUFFER_BIT),et&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ft.dispose(),rt.dispose(),Ut.dispose(),bt.dispose(),de.dispose(),Lt.dispose(),q.dispose(),Ct.dispose(),le.dispose(),Q.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ji),vt.removeEventListener("sessionend",Gc),Xn.stop()};function wt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=re.autoReset,X=zt.enabled,et=zt.autoUpdate,it=zt.needsUpdate,Y=zt.type;W(),re.autoReset=D,zt.enabled=X,zt.autoUpdate=et,zt.needsUpdate=it,zt.type=Y}function mt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ut(D){let X=D.target;X.removeEventListener("dispose",ut),Ht(X)}function Ht(D){ne(D),bt.remove(D)}function ne(D){let X=bt.get(D).programs;X!==void 0&&(X.forEach(function(et){Q.releaseProgram(et)}),D.isShaderMaterial&&Q.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,et,it,Y,gt){X===null&&(X=J);let Pt=Y.isMesh&&Y.matrixWorld.determinant()<0,Bt=Rf(D,X,et,it,Y);xt.setMaterial(it,Pt);let Nt=et.index,Zt=1;if(it.wireframe===!0){if(Nt=T.getWireframeAttribute(et),Nt===void 0)return;Zt=2}let Jt=et.drawRange,Yt=et.attributes.position,pe=Jt.start*Zt,we=(Jt.start+Jt.count)*Zt;gt!==null&&(pe=Math.max(pe,gt.start*Zt),we=Math.min(we,(gt.start+gt.count)*Zt)),Nt!==null?(pe=Math.max(pe,0),we=Math.min(we,Nt.count)):Yt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Yt.count));let Be=we-pe;if(Be<0||Be===1/0)return;Ct.setup(Y,it,Bt,et,Nt);let De,Ee=Rt;if(Nt!==null&&(De=z.get(Nt),Ee=Kt,Ee.setIndex(De)),Y.isMesh)it.wireframe===!0?(xt.setLineWidth(it.wireframeLinewidth*pt()),Ee.setMode(F.LINES)):Ee.setMode(F.TRIANGLES);else if(Y.isLine){let $t=it.linewidth;$t===void 0&&($t=1),xt.setLineWidth($t*pt()),Y.isLineSegments?Ee.setMode(F.LINES):Y.isLineLoop?Ee.setMode(F.LINE_LOOP):Ee.setMode(F.LINE_STRIP)}else Y.isPoints?Ee.setMode(F.POINTS):Y.isSprite&&Ee.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $t=Y._multiDrawStarts,Fe=Y._multiDrawCounts,ve=Y._multiDrawCount,Ti=Nt?z.get(Nt).bytesPerElement:1,Es=bt.get(it).currentProgram.getUniforms();for(let Ai=0;Ai<ve;Ai++)Es.setValue(F,"_gl_DrawID",Ai),Ee.render($t[Ai]/Ti,Fe[Ai])}else if(Y.isInstancedMesh)Ee.renderInstances(pe,Be,Y.count);else if(et.isInstancedBufferGeometry){let $t=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Fe=Math.min(et.instanceCount,$t);Ee.renderInstances(pe,Be,Fe)}else Ee.render(pe,Be)};function Ce(D,X,et){D.transparent===!0&&D.side===fe&&D.forceSinglePass===!1?(D.side=ri,D.needsUpdate=!0,ma(D,X,et),D.side=gn,D.needsUpdate=!0,ma(D,X,et),D.side=fe):ma(D,X,et)}this.compile=function(D,X,et=null){et===null&&(et=D),d=Ut.get(et),d.init(X),_.push(d),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),D!==et&&D.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let it=new Set;return D.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){let Bt=gt[Pt];Ce(Bt,et,Y),it.add(Bt)}else Ce(gt,et,Y),it.add(gt)}),d=_.pop(),it},this.compileAsync=function(D,X,et=null){let it=this.compile(D,X,et);return new Promise(Y=>{function gt(){if(it.forEach(function(Pt){bt.get(Pt).currentProgram.isReady()&&it.delete(Pt)}),it.size===0){Y(D);return}setTimeout(gt,10)}Tt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let _e=null;function hn(D){_e&&_e(D)}function Ji(){Xn.stop()}function Gc(){Xn.start()}let Xn=new Fd;Xn.setAnimationLoop(hn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(D){_e=D,vt.setAnimationLoop(D),D===null?Xn.stop():Xn.start()},vt.addEventListener("sessionstart",Ji),vt.addEventListener("sessionend",Gc),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,X,R),d=Ut.get(D,_.length),d.init(X),_.push(d),Z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),st.setFromProjectionMatrix(Z,Wi,X.reversedDepth),G=this.localClippingEnabled,ht=_t.init(this.clippingPlanes,G),g=rt.get(D,v.length),g.init(),v.push(g),vt.enabled===!0&&vt.isPresenting===!0){let gt=y.xr.getDepthSensingMesh();gt!==null&&Jh(gt,X,-1/0,y.sortObjects)}Jh(D,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(V,j),lt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,lt&&Ft.addToRenderList(g,D),this.info.render.frame++,ht===!0&&_t.beginShadows();let et=d.state.shadowsArray;zt.render(et,D,X),ht===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,Y=g.transmissive;if(d.setupLights(),X.isArrayCamera){let gt=X.cameras;if(Y.length>0)for(let Pt=0,Bt=gt.length;Pt<Bt;Pt++){let Nt=gt[Pt];qc(it,Y,D,Nt)}lt&&Ft.render(D);for(let Pt=0,Bt=gt.length;Pt<Bt;Pt++){let Nt=gt[Pt];Wc(g,D,Nt,Nt.viewport)}}else Y.length>0&&qc(it,Y,D,X),lt&&Ft.render(D),Wc(g,D,X);R!==null&&A===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(y,D,X),Ct.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],ht===!0&&_t.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Jh(D,X,et,it){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)et=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||st.intersectsSprite(D)){it&&at.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Z);let Pt=q.update(D),Bt=D.material;Bt.visible&&g.push(D,Pt,Bt,et,at.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||st.intersectsObject(D))){let Pt=q.update(D),Bt=D.material;if(it&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),at.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),at.copy(Pt.boundingSphere.center)),at.applyMatrix4(D.matrixWorld).applyMatrix4(Z)),Array.isArray(Bt)){let Nt=Pt.groups;for(let Zt=0,Jt=Nt.length;Zt<Jt;Zt++){let Yt=Nt[Zt],pe=Bt[Yt.materialIndex];pe&&pe.visible&&g.push(D,Pt,pe,et,at.z,Yt)}}else Bt.visible&&g.push(D,Pt,Bt,et,at.z,null)}}let gt=D.children;for(let Pt=0,Bt=gt.length;Pt<Bt;Pt++)Jh(gt[Pt],X,et,it)}function Wc(D,X,et,it){let Y=D.opaque,gt=D.transmissive,Pt=D.transparent;d.setupLightsView(et),ht===!0&&_t.setGlobalState(y.clippingPlanes,et),it&&xt.viewport(M.copy(it)),Y.length>0&&pa(Y,X,et),gt.length>0&&pa(gt,X,et),Pt.length>0&&pa(Pt,X,et),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function qc(D,X,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new tn(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?rn:$i,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let gt=d.state.transmissionRenderTarget[it.id],Pt=it.viewport||M;gt.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);let Bt=y.getRenderTarget(),Nt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(gt),y.getClearColor(U),C=y.getClearAlpha(),C<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Ft.render(et);let Jt=y.toneMapping;y.toneMapping=yn;let Yt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),ht===!0&&_t.setGlobalState(y.clippingPlanes,it),pa(D,et,it),Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let we=0,Be=X.length;we<Be;we++){let De=X[we],Ee=De.object,$t=De.geometry,Fe=De.material,ve=De.group;if(Fe.side===fe&&Ee.layers.test(it.layers)){let Ti=Fe.side;Fe.side=ri,Fe.needsUpdate=!0,Xc(Ee,et,it,$t,Fe,ve),Fe.side=Ti,Fe.needsUpdate=!0,pe=!0}}pe===!0&&(Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt))}y.setRenderTarget(Bt,Nt,Zt),y.setClearColor(U,C),Yt!==void 0&&(it.viewport=Yt),y.toneMapping=Jt}function pa(D,X,et){let it=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,gt=D.length;Y<gt;Y++){let Pt=D[Y],Bt=Pt.object,Nt=Pt.geometry,Zt=Pt.group,Jt=Pt.material;Jt.allowOverride===!0&&it!==null&&(Jt=it),Bt.layers.test(et.layers)&&Xc(Bt,X,et,Nt,Jt,Zt)}}function Xc(D,X,et,it,Y,gt){D.onBeforeRender(y,X,et,it,Y,gt),D.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Y.onBeforeRender(y,X,et,it,D,gt),Y.transparent===!0&&Y.side===fe&&Y.forceSinglePass===!1?(Y.side=ri,Y.needsUpdate=!0,y.renderBufferDirect(et,X,it,Y,D,gt),Y.side=gn,Y.needsUpdate=!0,y.renderBufferDirect(et,X,it,Y,D,gt),Y.side=fe):y.renderBufferDirect(et,X,it,Y,D,gt),D.onAfterRender(y,X,et,it,Y,gt)}function ma(D,X,et){X.isScene!==!0&&(X=J);let it=bt.get(D),Y=d.state.lights,gt=d.state.shadowsArray,Pt=Y.state.version,Bt=Q.getParameters(D,Y.state,gt,X,et),Nt=Q.getProgramCacheKey(Bt),Zt=it.programs;it.environment=D.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(D.isMeshStandardMaterial?Lt:de).get(D.envMap||it.environment),it.envMapRotation=it.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",ut),Zt=new Map,it.programs=Zt);let Jt=Zt.get(Nt);if(Jt!==void 0){if(it.currentProgram===Jt&&it.lightsStateVersion===Pt)return jc(D,Bt),Jt}else Bt.uniforms=Q.getUniforms(D),D.onBeforeCompile(Bt,y),Jt=Q.acquireProgram(Bt,Nt),Zt.set(Nt,Jt),it.uniforms=Bt.uniforms;let Yt=it.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Yt.clippingPlanes=_t.uniform),jc(D,Bt),it.needsLights=If(D),it.lightsStateVersion=Pt,it.needsLights&&(Yt.ambientLightColor.value=Y.state.ambient,Yt.lightProbe.value=Y.state.probe,Yt.directionalLights.value=Y.state.directional,Yt.directionalLightShadows.value=Y.state.directionalShadow,Yt.spotLights.value=Y.state.spot,Yt.spotLightShadows.value=Y.state.spotShadow,Yt.rectAreaLights.value=Y.state.rectArea,Yt.ltc_1.value=Y.state.rectAreaLTC1,Yt.ltc_2.value=Y.state.rectAreaLTC2,Yt.pointLights.value=Y.state.point,Yt.pointLightShadows.value=Y.state.pointShadow,Yt.hemisphereLights.value=Y.state.hemi,Yt.directionalShadowMap.value=Y.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Yt.spotShadowMap.value=Y.state.spotShadowMap,Yt.spotLightMatrix.value=Y.state.spotLightMatrix,Yt.spotLightMap.value=Y.state.spotLightMap,Yt.pointShadowMap.value=Y.state.pointShadowMap,Yt.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=Jt,it.uniformsList=null,Jt}function Yc(D){if(D.uniformsList===null){let X=D.currentProgram.getUniforms();D.uniformsList=rr.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function jc(D,X){let et=bt.get(D);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Rf(D,X,et,it,Y){X.isScene!==!0&&(X=J),Ot.resetTextureUnits();let gt=X.fog,Pt=it.isMeshStandardMaterial?X.environment:null,Bt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,Nt=(it.isMeshStandardMaterial?Lt:de).get(it.envMap||Pt),Zt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Jt=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Yt=!!et.morphAttributes.position,pe=!!et.morphAttributes.normal,we=!!et.morphAttributes.color,Be=yn;it.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Be=y.toneMapping);let De=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ee=De!==void 0?De.length:0,$t=bt.get(it),Fe=d.state.lights;if(ht===!0&&(G===!0||D!==S)){let xi=D===S&&it.id===b;_t.setState(it,D,xi)}let ve=!1;it.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Fe.state.version||$t.outputColorSpace!==Bt||Y.isBatchedMesh&&$t.batching===!1||!Y.isBatchedMesh&&$t.batching===!0||Y.isBatchedMesh&&$t.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$t.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$t.instancing===!1||!Y.isInstancedMesh&&$t.instancing===!0||Y.isSkinnedMesh&&$t.skinning===!1||!Y.isSkinnedMesh&&$t.skinning===!0||Y.isInstancedMesh&&$t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$t.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$t.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$t.instancingMorph===!1&&Y.morphTexture!==null||$t.envMap!==Nt||it.fog===!0&&$t.fog!==gt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==_t.numPlanes||$t.numIntersection!==_t.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Jt||$t.morphTargets!==Yt||$t.morphNormals!==pe||$t.morphColors!==we||$t.toneMapping!==Be||$t.morphTargetsCount!==Ee)&&(ve=!0):(ve=!0,$t.__version=it.version);let Ti=$t.currentProgram;ve===!0&&(Ti=ma(it,X,Y));let Es=!1,Ai=!1,vr=!1,Ne=Ti.getUniforms(),Li=$t.uniforms;if(xt.useProgram(Ti.program)&&(Es=!0,Ai=!0,vr=!0),it.id!==b&&(b=it.id,Ai=!0),Es||S!==D){xt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ne.setValue(F,"projectionMatrix",D.projectionMatrix),Ne.setValue(F,"viewMatrix",D.matrixWorldInverse);let Mi=Ne.map.cameraPosition;Mi!==void 0&&Mi.setValue(F,K.setFromMatrixPosition(D.matrixWorld)),St.logarithmicDepthBuffer&&Ne.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ne.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Ai=!0,vr=!0)}if(Y.isSkinnedMesh){Ne.setOptional(F,Y,"bindMatrix"),Ne.setOptional(F,Y,"bindMatrixInverse");let xi=Y.skeleton;xi&&(xi.boneTexture===null&&xi.computeBoneTexture(),Ne.setValue(F,"boneTexture",xi.boneTexture,Ot))}Y.isBatchedMesh&&(Ne.setOptional(F,Y,"batchingTexture"),Ne.setValue(F,"batchingTexture",Y._matricesTexture,Ot),Ne.setOptional(F,Y,"batchingIdTexture"),Ne.setValue(F,"batchingIdTexture",Y._indirectTexture,Ot),Ne.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ne.setValue(F,"batchingColorTexture",Y._colorsTexture,Ot));let Ui=et.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&ft.update(Y,et,Ti),(Ai||$t.receiveShadow!==Y.receiveShadow)&&($t.receiveShadow=Y.receiveShadow,Ne.setValue(F,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Li.envMap.value=Nt,Li.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(Li.envMapIntensity.value=X.environmentIntensity),Ai&&(Ne.setValue(F,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&Cf(Li,vr),gt&&it.fog===!0&&ct.refreshFogUniforms(Li,gt),ct.refreshMaterialUniforms(Li,it,N,O,d.state.transmissionRenderTarget[D.id]),rr.upload(F,Yc($t),Li,Ot)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(rr.upload(F,Yc($t),Li,Ot),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ne.setValue(F,"center",Y.center),Ne.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Ne.setValue(F,"normalMatrix",Y.normalMatrix),Ne.setValue(F,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let xi=it.uniformsGroups;for(let Mi=0,Qh=xi.length;Mi<Qh;Mi++){let Yn=xi[Mi];le.update(Yn,Ti),le.bind(Yn,Ti)}}return Ti}function Cf(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function If(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,X,et){let it=bt.get(D);it.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),bt.get(D.texture).__webglTexture=X,bt.get(D.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,X){let et=bt.get(D);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0};let Pf=F.createFramebuffer();this.setRenderTarget=function(D,X=0,et=0){R=D,E=X,A=et;let it=!0,Y=null,gt=!1,Pt=!1;if(D){let Nt=bt.get(D);if(Nt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(F.FRAMEBUFFER,null),it=!1;else if(Nt.__webglFramebuffer===void 0)Ot.setupRenderTarget(D);else if(Nt.__hasExternalTextures)Ot.rebindTextures(D,bt.get(D.texture).__webglTexture,bt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Yt=D.depthTexture;if(Nt.__boundDepthTexture!==Yt){if(Yt!==null&&bt.has(Yt)&&(D.width!==Yt.image.width||D.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(D)}}let Zt=D.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Pt=!0);let Jt=bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?Y=Jt[X][et]:Y=Jt[X],gt=!0):D.samples>0&&Ot.useMultisampledRTT(D)===!1?Y=bt.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[et]:Y=Jt,M.copy(D.viewport),I.copy(D.scissor),L=D.scissorTest}else M.copy(ot).multiplyScalar(N).floor(),I.copy(B).multiplyScalar(N).floor(),L=$;if(et!==0&&(Y=Pf),xt.bindFramebuffer(F.FRAMEBUFFER,Y)&&it&&xt.drawBuffers(D,Y),xt.viewport(M),xt.scissor(I),xt.setScissorTest(L),gt){let Nt=bt.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Nt.__webglTexture,et)}else if(Pt){let Nt=X;for(let Zt=0;Zt<D.textures.length;Zt++){let Jt=bt.get(D.textures[Zt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,et,Nt)}}else if(D!==null&&et!==0){let Nt=bt.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(D,X,et,it,Y,gt,Pt,Bt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){xt.bindFramebuffer(F.FRAMEBUFFER,Nt);try{let Zt=D.textures[Bt],Jt=Zt.format,Yt=Zt.type;if(!St.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-it&&et>=0&&et<=D.height-Y&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Bt),F.readPixels(X,et,it,Y,Wt.convert(Jt),Wt.convert(Yt),gt))}finally{let Zt=R!==null?bt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(D,X,et,it,Y,gt,Pt,Bt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(X>=0&&X<=D.width-it&&et>=0&&et<=D.height-Y){xt.bindFramebuffer(F.FRAMEBUFFER,Nt);let Zt=D.textures[Bt],Jt=Zt.format,Yt=Zt.type;if(!St.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Bt),F.readPixels(X,et,it,Y,Wt.convert(Jt),Wt.convert(Yt),0);let we=R!==null?bt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,we);let Be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ld(F,Be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.deleteBuffer(pe),F.deleteSync(Be),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,X=null,et=0){let it=Math.pow(2,-et),Y=Math.floor(D.image.width*it),gt=Math.floor(D.image.height*it),Pt=X!==null?X.x:0,Bt=X!==null?X.y:0;Ot.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,et,0,0,Pt,Bt,Y,gt),xt.unbindTexture()};let Df=F.createFramebuffer(),Lf=F.createFramebuffer();this.copyTextureToTexture=function(D,X,et=null,it=null,Y=0,gt=null){gt===null&&(Y!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=Y,Y=0):gt=0);let Pt,Bt,Nt,Zt,Jt,Yt,pe,we,Be,De=D.isCompressedTexture?D.mipmaps[gt]:D.image;if(et!==null)Pt=et.max.x-et.min.x,Bt=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,Jt=et.min.y,Yt=et.isBox3?et.min.z:0;else{let Ui=Math.pow(2,-Y);Pt=Math.floor(De.width*Ui),Bt=Math.floor(De.height*Ui),D.isDataArrayTexture?Nt=De.depth:D.isData3DTexture?Nt=Math.floor(De.depth*Ui):Nt=1,Zt=0,Jt=0,Yt=0}it!==null?(pe=it.x,we=it.y,Be=it.z):(pe=0,we=0,Be=0);let Ee=Wt.convert(X.format),$t=Wt.convert(X.type),Fe;X.isData3DTexture?(Ot.setTexture3D(X,0),Fe=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ot.setTexture2DArray(X,0),Fe=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(X,0),Fe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let ve=F.getParameter(F.UNPACK_ROW_LENGTH),Ti=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Es=F.getParameter(F.UNPACK_SKIP_PIXELS),Ai=F.getParameter(F.UNPACK_SKIP_ROWS),vr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Ne=D.isDataArrayTexture||D.isData3DTexture,Li=X.isDataArrayTexture||X.isData3DTexture;if(D.isDepthTexture){let Ui=bt.get(D),xi=bt.get(X),Mi=bt.get(Ui.__renderTarget),Qh=bt.get(xi.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Mi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qh.__webglFramebuffer);for(let Yn=0;Yn<Nt;Yn++)Ne&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,Y,Yt+Yn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(X).__webglTexture,gt,Be+Yn)),F.blitFramebuffer(Zt,Jt,Pt,Bt,pe,we,Pt,Bt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||D.isRenderTargetTexture||bt.has(D)){let Ui=bt.get(D),xi=bt.get(X);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Df),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lf);for(let Mi=0;Mi<Nt;Mi++)Ne?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ui.__webglTexture,Y,Yt+Mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ui.__webglTexture,Y),Li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xi.__webglTexture,gt,Be+Mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xi.__webglTexture,gt),Y!==0?F.blitFramebuffer(Zt,Jt,Pt,Bt,pe,we,Pt,Bt,F.COLOR_BUFFER_BIT,F.NEAREST):Li?F.copyTexSubImage3D(Fe,gt,pe,we,Be+Mi,Zt,Jt,Pt,Bt):F.copyTexSubImage2D(Fe,gt,pe,we,Zt,Jt,Pt,Bt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Li?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Fe,gt,pe,we,Be,Pt,Bt,Nt,Ee,$t,De.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(Fe,gt,pe,we,Be,Pt,Bt,Nt,Ee,De.data):F.texSubImage3D(Fe,gt,pe,we,Be,Pt,Bt,Nt,Ee,$t,De):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,pe,we,Pt,Bt,Ee,$t,De.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,pe,we,De.width,De.height,Ee,De.data):F.texSubImage2D(F.TEXTURE_2D,gt,pe,we,Pt,Bt,Ee,$t,De);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ti),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Es),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ai),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vr),gt===0&&X.generateMipmaps&&F.generateMipmap(Fe),xt.unbindTexture()},this.initRenderTarget=function(D){bt.get(D).__webglFramebuffer===void 0&&Ot.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ot.setTextureCube(D,0):D.isData3DTexture?Ot.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ot.setTexture2DArray(D,0):Ot.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,xt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var dt=Math.PI*2,nt=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),tt=(r,t,e)=>r+(t-r)*e,k=(r,t,e)=>{let i=nt((e-r)/(t-r));return i*i*(3-2*i)},Et=(r,t,e,i)=>tt(r,t,1-Math.exp(-e*i)),Xt=r=>Math.atan2(Math.sin(r),Math.cos(r)),Hd=(r,t,e)=>r+nt(Xt(t-r),-e,e);function Ie(r){let t=r>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var ch=(r,t)=>{let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Gt(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,a=n*n*(3-2*n),o=s*s*(3-2*s);return tt(tt(ch(e,i),ch(e+1,i),a),tt(ch(e,i+1),ch(e+1,i+1),a),o)*2-1}var Hn=(r,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*Gt(r,t),r=r*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,Mn=-.24,It={x:18.5,z:-32,r:7.6},ta=new H(-.42,1,.34).normalize(),te={uTime:{value:0},uGobo:{value:null},uSun:{value:ta},uHawk:{value:new ye(0,0,0,0)},uTrail:{value:null},uFocus:{value:new H(0,0,-1)},uCut:{value:0},uHeight:{value:null},uDapple:{value:1},uCover:{value:new ye(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new H(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new H(0,0,0))}};function Vd(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Ie(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let a=i()*512,o=i()*512,h=i.range(14,58),l=5+i()*22;for(let c=0;c<l;c++){let u=i()*dt,f=Math.sqrt(i())*h,p=i.range(3,15),x=i.range(.25,.8);for(let m of[-512,0,512])for(let g of[-512,0,512]){let d=a+Math.cos(u)*f+m,v=o+Math.sin(u)*f+g;if(d<-20||v<-20||d>532||v>532)continue;let _=e.createRadialGradient(d,v,0,d,v,p);_.addColorStop(0,`rgba(255,255,255,${x})`),_.addColorStop(.55,`rgba(255,255,255,${x*.8})`),_.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=_,e.beginPath(),e.ellipse(d,v,p,p*.8,u,0,dt),e.fill()}}}let n=new ui(t);return n.wrapS=n.wrapT=Fi,n.anisotropy=4,n}var Gd=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,mc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",t1=`
uniform float uTime, uCut, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${Gd} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
vec3 jWorld() { return transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); }
float jHawk(vec2 p) {
  if (uHawk.w <= 0.) return 1.;
  vec2 d = p - uHawk.xy; float c = cos(uHawk.z), s = sin(uHawk.z);
  d = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / 4.4;
  float x = abs(d.x);
  float wing = smoothstep(.05, -.03, abs(d.y - .10 + x * x * .22) - .23 * (1. - x * .62)) * smoothstep(1.04, .9, x);
  float body = smoothstep(.06, -.05, length(d * vec2(1., .42)) - .13);
  float tail = smoothstep(.05, -.04, max(abs(d.x) - .05 - max(0., -d.y - .2) * .42, abs(d.y + .48) - .20));
  return 1. - max(wing, max(body, tail)) * uHawk.w;
}
float jPool(vec2 p) { return 1. - smoothstep(${(It.r+.4).toFixed(2)}, ${(It.r+2.4).toFixed(2)}, length(p - vec2(${It.x.toFixed(2)}, ${It.z.toFixed(2)}))); }
${mc}
float jDapple(vec3 w) {
  vec2 p = w.xz - uSun.xz / uSun.y * w.y;
  vec2 sway = vec2(sin(uTime * .42 + p.y * .06), cos(uTime * .31 + p.x * .05)) * .32 + jWind * jGust(p) * .55;
  float a = texture2D(uGobo, (p + sway) / 38.).r, b = texture2D(uGobo, (p.yx - sway * 1.7) / 61. + .37).r;
  float d = smoothstep(.10, .62, a * .75 + b * .6);
  // A break in the canopy keeps prey readable without drawing a marker on it.
  for (int i = 0; i < 6; i++) d = max(d, uPools[i].z * smoothstep(1.5, .45, length(w.xz - uPools[i].xy + sway * .3)));
  d = max(d, .62 * jPool(w.xz)); // the canopy stands open over the pool
  return mix(1., mix(.16, 1.5, d), uDapple) * jHawk(p);
}
uniform sampler2D uPond; uniform vec3 uPondAt;
vec3 jPond(vec2 p) { vec2 u = (p - uPondAt.xy) / uPondAt.z; float k = smoothstep(.5, .42, max(abs(u.x), abs(u.y))); vec4 t = texture2D(uPond, u + .5); return k > 0. ? t.xyw * k : vec3(0.); }
vec2 jSwell(vec2 p) { float t = uTime; return vec2(sin(p.y * 3.1 - t * 1.9 + sin(p.x * 2.3 + t)) + .6 * sin(p.x * 5.3 + p.y * 2.1 - t * 2.7), cos(p.x * 2.7 + p.y * 1.4 - t * 1.6) + .6 * sin(p.y * 6.1 - t * 3.1)); }
// Net of light focused by the surface onto whatever lies below it.
float jCaustic(vec2 p) {
  p = mod(p * 1.9, 6.2831853) - 250.; vec2 i = p; float c = 1.;
  for (int n = 0; n < 3; n++) { float t = uTime * .8 * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + t) * 200.), p.y / (cos(i.y + t) * 200.))); }
  c = 1.17 - pow(c / 3., 1.4); return min(pow(abs(c), 7.), 1.6);
}
float jHash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
float jCloud(vec2 p) { float s = 0., a = .6; for (int n = 0; n < 2; n++) { vec2 c = floor(p), f = p - c; f = f * f * (3. - 2. * f); s += a * mix(mix(jHash(c), jHash(c + vec2(1., 0.)), f.x), mix(jHash(c + vec2(0., 1.)), jHash(c + 1.), f.x), f.y); p = mat2(.8, -.6, .6, .8) * p * 2.3 + 5.2; a = .4; } return s; }
// Rings where raindrops meet standing water: two scattered layers, each drop in a new place every time.
vec2 jRings(vec2 p) {
  vec2 sum = vec2(0.);
  for (int n = 0; n < 2; n++) { vec2 q = p * (n == 0 ? 2.1 : 3.3) + float(n) * 7.3, c = floor(q); float h = fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453), t = uTime * (.9 + h * .5) + h * 9.; float k = floor(t); t -= k;
    vec2 o = q - c - .5 - (vec2(fract(sin(k * 7.1 + h * 91.) * 437.5), fract(sin(k * 3.7 + h * 57.) * 731.3)) - .5) * .44; float d = length(o), r = d - t * .30; sum += o / max(d, .02) * sin(r * 60.) * smoothstep(.075, .0, abs(r)) * (1. - t) * (1. - t); }
  return sum;
}
float jDither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,e1=he.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function ue(r,t={}){let e=(n,s)=>{Object.assign(n.uniforms,te,t.uniforms);let a=t.sway?`
      #ifdef USE_INSTANCING
        vec3 jo = instanceMatrix[3].xyz; float js = length(instanceMatrix[0].xyz);
      #else
        vec3 jo = jOrigin; float js = 1.;
      #endif
      vec4 jw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        jw = instanceMatrix * jw;
      #endif
      float jh = max(0., jw.y - jo.y), jt = uTime + jo.x * .7 + jo.z * .53;
      float jg = jGust(jo.xz);
      vec3 jp = vec3(sin(jt * 1.1) + .45 * sin(jt * 2.7 + jh), 0., cos(jt * .9) + .4 * sin(jt * 3.1 + jh)) * jh * ${t.sway.toFixed(3)} * (.6 + .9 * jg);
      jp.xz += jWind * jg * jh * ${(t.sway*2.4).toFixed(3)};
      // Each leaf trembles on its own, most at the tips and when the wind is up.
      jp += vec3(sin(uTime * 6.3 + dot(jw.xyz, vec3(4.1, 2.3, 3.7))), .8 * sin(uTime * 7.9 + dot(jw.xyz, vec3(3.1, 1.7, 4.9))), cos(uTime * 5.7 + dot(jw.xyz, vec3(2.9, 3.3, 4.3)))) * min(jh, 2.) * (.15 + jg) * ${Math.min(.011,t.sway*.32).toFixed(4)};
      // Drops knock the leaves down one after another; each springs back up.
      if (uRain > 0.) { float a = sin(atan(jw.z - jo.z, jw.x - jo.x) * 2. + jo.x * 5.) * .8 + jo.z * 3.3, q = fract(uTime * .62 + a); jp.y -= uRain * exp(-q * 6.) * sin(q * 24.) * min(jh, 1.2) * smoothstep(.0, .5, length(jw.xz - jo.xz)) * .055; }
      vec4 jtr = texture2D(uTrail, jw.xz / ${be.toFixed(1)} + .5);
      float jb = jtr.b * smoothstep(.05, .5, jh); jb += jb * (1. - jb) * .4 * sin(uTime * 8.5 + jo.x * 3. + jo.z * 2.); // springs back with a quiver
      jp.xz += (jtr.rg * 2. - 1.) * jb * min(jh, 1.6) * .95; jp.y -= jb * min(jh, 1.4) * .5;
      #ifdef USE_INSTANCING
        jp = (transpose(mat3(instanceMatrix)) * jp) / (js * js);
      #endif
      transformed += jp;`:"";if(n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uRain; uniform sampler2D uTrail, uHeight; vec3 jOrigin = vec3(0.);
${Gd}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${a}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${t1}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${e1}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < .93) keep = min(keep, mix(1., smoothstep(.9, 2.6, length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`));let h=/^(ground|rock|log|stump|bark|litter|vine|root)/.test(t.tag)?".56":/^(fern|leaves|crown|grass|drift)/.test(t.tag)?".84":"",l=h?`diffuseColor.rgb *= mix(1., ${h}, uSoak);${t.tag==="ground"?`
      if (uSoak > 0.) { vec3 w = jWorld(); float level = smoothstep(.965, .99, dot(normalize(vNormal), normalize(viewMatrix[1].xyz))); jPuddle = smoothstep(.64, .74, jCloud(w.xz * .55 + 3.7) + (.12 - dot(diffuseColor.rgb, vec3(.5))) * .9) * level * smoothstep(.02, .10, w.y - ${Mn}) * smoothstep(.35, .9, uSoak); vec2 ring = uRain > 0. ? jRings(w.xz) * uRain : vec2(0.);
        // Clear water over the leaves, with a broken reflection of canopy and sky that strengthens at a glance.
        vec3 look = normalize(cameraPosition - w); float graze = pow(1. - max(0., look.y), 2.5), gap = smoothstep(.42, .72, jCloud((w.xz - look.xz / max(.25, look.y) * 5. + ring * .5) * vec2(.9, .55)));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .6 + vec3(.050, .066, .060) * ((.12 + .9 * graze) * (.25 + gap) + max(0., dot(ring, vec2(.75, .65))) * .55), jPuddle); }`:""}`:"",c=/^(fern|leaves|crown)/.test(t.tag)?"roughnessFactor = mix(roughnessFactor, .2, uSoak);":h?`roughnessFactor = mix(roughnessFactor, ${t.tag==="ground"?".55":".42"}, uSoak * .9);${t.tag==="ground"?" roughnessFactor = mix(roughnessFactor, .07, jPuddle);":""}`:"";t.tag==="ground"&&(o=o.replace("void main() {",`float jPuddle = 0.;
void main() {`)),(t.color||l)&&(o=o.replace("#include <map_fragment>",`#include <map_fragment>
${t.color||""}
${l}`)),t.normal&&(o=o.replace("#include <normal_fragment_maps>",t.normal+(t.tag==="ground"?`
      if (jPuddle > 0.) { vec2 r = uRain > 0. ? jRings(jWorld().xz) * uRain * .5 : vec2(0.); normal = normalize(mix(normal, (viewMatrix * vec4(-r.x, 1., -r.y, 0.)).xyz, jPuddle * .94)); }`:""))),(t.rough||c)&&(o=o.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough||""}
${c}`)),o=o.replace("#include <fog_fragment>",`#include <fog_fragment>
      #ifdef USE_FOG
      if (uMist > 0. && cameraPosition.y > ${Mn}) { vec3 w = jWorld(); float bank = jCloud(w.xz * .115 + uTime * vec2(.075, .05)); float m = uMist * exp(-max(0., w.y + .1) * .62) * (1. - exp(-max(0., vFogDepth - 3.) * .055)) * (.30 + .95 * smoothstep(.28, .78, bank)); m = min(m, .82);
        gl_FragColor = mix(gl_FragColor, vec4(fogColor * 1.12 + .05, 1.), m); }
      #endif`);let u=t.leaf?`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${t.leaf.toFixed(2)}; }`:"";t.tag!=="water"&&t.tag!=="pool"&&(o=o.replace("#include <opaque_fragment>",`{ vec3 jw = jWorld(); float jsub = ${Mn.toFixed(2)} - jw.y;
      float below = ${Mn.toFixed(2)} - cameraPosition.y; vec3 to = cameraPosition - jw;
      if (jsub > 0. && jsub < 4.5) { // under water: light nets, then the water swallowing what is deep
        float clear = jPool(jw.xz), path = below > 0. ? length(to) : jsub * (1. + length(to) / max(.3, to.y)) * .62;
        outgoingLight *= 1. + jCaustic((jw.xz + jSwell(jw.xz) * .02 + jPond(jw.xz).xy * .25 - uSun.xz * jsub) * mix(1., .62, clear)) * (.18 + jSunlight * 1.3) * smoothstep(0., .12, jsub) * exp(-jsub * mix(.9, .16, clear)) * ${t.tag==="ground"||t.tag==="rock"?"1.":"mix(1., .3, clear)"};
        outgoingLight = jMurk(outgoingLight, path, clear, .45 + .55 * jSunlight); }
      else if (below > 0.) outgoingLight = jMurk(outgoingLight, length(to) * min(1., below / max(.01, below - jsub)), 1., .85);
      else outgoingLight *= mix(${t.tag==="ground"||t.tag==="rock"?".62":"1."}, 1., smoothstep(-.02, .24, -jsub - .02 * sin(uTime * 1.15 + jw.z * .9)));
      outgoingLight *= mix(1., jHawk(jw.xz - uSun.xz / uSun.y * jw.y), .88);
      // While a hawk is about, sun breaks through onto the nearest thicket that hides the python.
      if (uCover.w > 0.) { float d = length(jw.xz - uCover.xy) / uCover.z; outgoingLight += (diffuseColor.rgb * 1.5 + vec3(.012, .02, .004)) * vec3(1., .95, .45) * uCover.w * (1. - smoothstep(.82, 1.1, d)) * (.62 + .38 * sin(uTime * 4.2)); } }
#include <opaque_fragment>`)),o=o.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${u}
${t.end||""}`),n.fragmentShader=o};r.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(r.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Zs({depthPacking:nh,map:r.map,alphaTest:r.alphaTest,side:r.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",r.userData.depth=n}return r}var uh=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new qi(this.data,t,t,Ze),this.texture.minFilter=this.texture.magFilter=ii,this.texture.needsUpdate=!0,te.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,a=s/be,o=(t/be+.5)*s-.5,h=(e/be+.5)*s-.5,l=i*a;for(let c=Math.max(0,Math.ceil(h-l));c<=Math.min(s-1,h+l);c++)for(let u=Math.max(0,Math.ceil(o-l));u<=Math.min(s-1,o+l);u++){let f=u-o,p=c-h,x=Math.hypot(f,p)/l;if(x>=1)continue;let m=c*s+u,g=n*(1-x*x);if(g<this.level[m])continue;this.level[m]=g,this.live.add(m);let d=Math.hypot(f,p)||1;this.data[m*4]=128+f/d*120,this.data[m*4+1]=128+p/d*120,this.data[m*4+2]=g*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function bn(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,h=new Vt,l=0;for(let c=0;c<r.length;++c){let u=r[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,p,c),l+=p}}if(e){let c=0,u=[];for(let f=0;f<r.length;++f){let p=r[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+c);c+=r[f].attributes.position.count}h.setIndex(u)}for(let c in s){let u=Wd(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let f=0;f<u;++f){let p=[];for(let m=0;m<a[c].length;++m)p.push(a[c][m][f]);let x=Wd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(x)}}return h}function Wd(r){let t,e,i,n=-1,s=0;for(let l=0;l<r.length;++l){let c=r[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let a=new t(s),o=new ee(a,e,i),h=0;for(let l=0;l<r.length;++l){let c=r[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let f=0,p=c.count;f<p;f++)for(let x=0;x<e;x++){let m=c.getComponent(f,x);o.setComponent(f+u,x,m)}}else a.set(c.array,h);h+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var ge={x:18,z:12,corner:5},He=60,yt=Mn;var Ye=257,Ge=1024,pi=r=>7.5+4.6*Math.sin(r*.062)+1.7*Math.sin(r*.16+1),ph=r=>2.35+.5*Math.sin(r*.13+2);function on(r,t){let e=pi(t+.5)-pi(t-.5);return Math.abs(r-pi(t))/Math.sqrt(1+e*e)-ph(t)}function Pe(r,t){let e=Math.atan2(t-It.z,r-It.x);return Math.hypot(r-It.x,t-It.z)-It.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var ms=(r,t)=>Math.min(on(r,t),Pe(r,t));function _i(r,t){let e=Math.abs(r)-ge.x+ge.corner,i=Math.abs(t)-ge.z+ge.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-ge.corner}function i1(r,t){let e=on(r,t),i=_i(r,t),n=.34+Hn(r*.055,t*.055,3)*tt(.45,1.7,k(0,14,i))+Hn(r*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(r,t);n+=k(He-6,He+12,s)*3.2;let a=-.62-.55*k(-.7,-2.1,e)+Gt(r*.5,t*.5)*.09,o=tt(a,n,k(-1.5,1.1,e+Gt(r*.35,t*.35)*.35)),h=Pe(r,t);if(h>6)return o;let l=tt(.05+o*.3,o,k(.5,6,h)),c=Mn-.1-3*k(.2,-4.6,h)+Gt(r*.6,t*.6)*.05;return tt(c,l,k(-.7,.9,h))}var gc=132,qd=768,n1=(r,t,e,i,n)=>{let s=nt((i/e+.5)*t-.5,0,t-1.001),a=nt((n/e+.5)*t-.5,0,t-1.001),o=s|0,h=a|0,l=s-o,c=a-h,u=h*t+o;return(r[u]*(1-l)+r[u+1]*l)*(1-c)+(r[u+t]*(1-l)+r[u+t+1]*l)*c};function dh(r,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=r[o]?0:1e9;let a=(o,h)=>{for(let c=0;c<t;c++)i[c]=e[o+c*h];let l=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[l]]-n[l]*n[l])/(2*c-2*n[l]))<=s[l];)l--;l++,n[l]=c,s[l]=u,s[l+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*h]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)a(o,t);for(let o=0;o<t;o++)a(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var fh=class r{constructor(){this.ground=new Float32Array(Ye*Ye);for(let t=0;t<Ye;t++)for(let e=0;e<Ye;e++)this.ground[t*Ye+e]=i1((e/(Ye-1)-.5)*be,(t/(Ye-1)-.5)*be);this.top=new Float32Array(Ge*Ge);for(let t=0;t<Ge;t++)for(let e=0;e<Ge;e++)this.top[t*Ge+e]=this.groundHeight((e/(Ge-1)-.5)*be,(t/(Ge-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=nt((i/be+.5)*(e-1),0,e-1.001),a=nt((n/be+.5)*(e-1),0,e-1.001),o=s|0,h=a|0,l=s-o,c=a-h,u=h*e+o;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+e]*(1-l)+t[u+e+1]*l)*c}groundHeight(t,e){return r.sample(this.ground,Ye,t,e)}height(t,e){return r.sample(this.top,Ge,t,e)}stamp(t,e,i,n){let s=(Ge-1)/be,a=(t/be+.5)*(Ge-1),o=(i/be+.5)*(Ge-1),h=n*s;for(let l=Math.max(0,Math.ceil(o-h));l<=Math.min(Ge-1,o+h);l++)for(let c=Math.max(0,Math.ceil(a-h));c<=Math.min(Ge-1,a+h);c++){let u=(c-a)**2+(l-o)**2;if(u<h*h){let f=l*Ge+c;this.top[f]=Math.max(this.top[f],e+Math.sqrt(h*h-u)/s)}}}layout(){let t=Ie(77),e=(a,o,h,l)=>l.every(c=>Math.hypot(c.x-a,c.z-o)>c.r+h);this.trees=[],this.cover=[],this.rocks=[];let i=(a,o,h)=>{_i(a,o)>h+1.6&&on(a,o)>h+.6&&e(a,o,h+2.6,this.trees)&&this.trees.push({x:a,z:o,r:h,kind:Math.floor(t()*3),turn:t()*dt,tall:t.range(.9,1.2)})};for(let a=0;a<70;a++){let o=t()*dt,h=t.range(3,9);i(Math.cos(o)*(ge.x+h),Math.sin(o)*(ge.z+h),t.range(.8,1.6))}for(let a=0;a<260;a++){let o=t()*dt,h=Math.sqrt(t())*He;i(Math.cos(o)*h,Math.sin(o)*h,t.range(.8,2))}for(let a=0;a<90;a++){let o=a/90*dt,h=He+t.range(1,11);i(Math.cos(o)*h,Math.sin(o)*h,t.range(1,2.2))}for(let a of this.trees)this.solids.push({x:a.x,z:a.z,r:a.r*1.25});for(let a=0;a<900&&this.cover.length<17;a++){let o=t()*dt,h=Math.sqrt(t())*(He-6),l=Math.cos(o)*h,c=Math.sin(o)*h,u=t.range(3.6,5);_i(l,c)>u+.8&&on(l,c)>u+.5&&this.cover.every(f=>Math.hypot(f.x-l,f.z-c)>15)&&this.trees.every(f=>Math.hypot(f.x-l,f.z-c)>f.r+2.2)&&this.cover.push({x:l,z:c,r:u})}for(let a=0;a<400&&this.rocks.length<64;a++){let o=t()<.62,h=t.range(-He,He),l=t()<.5?-1:1,c=o?pi(h)+l*(ph(h)+t.range(-.9,1.6)):t.range(-He,He),u=_i(c,h)<1.5,f=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,h)>He||u&&!o||!e(c,h,f+.5,this.trees)||!e(c,h,f+1,this.cover)||!e(c,h,f+.8,this.rocks)||(this.rocks.push({x:c,z:h,r:f,kind:Math.floor(t()*5),turn:t()*dt}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:h,r:f*.88}))}this.logs=[];for(let a=0;a<300&&this.logs.length<9;a++){let o=t()*dt,h=t.range(24,He-6),l=Math.cos(o)*h,c=Math.sin(o)*h;if(_i(l,c)<5||on(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let u=t()*dt,f=this.logs.length%3===2,p=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:u,stump:f,scale:p}),f)this.solids.push({x:l,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:l+Math.cos(u)*x*.42*p,z:c-Math.sin(u)*x*.42*p,r:.62})}let n=a=>Pe(a.x,a.z)<a.r+(a.tall?1.5:.9);this.roots=[];let s=(a,o,h,l,c,u,f)=>{let p=[],x=t.range(-.05,.05),m=h;for(let g=0;g<=l;g+=.3){let d=g/l,v=c*Math.pow(1-d,.75)+.035,_=this.groundHeight(a,o);p.push({x:a,y:_-v*(u?.42:.2)+Math.max(0,Gt(g*.5+a,o))*v*.6-k(.8,1,d)*v*1.4,z:o,r:v}),m+=x+Gt(g*.55+h*9,l)*.16,a+=Math.cos(m)*.3,o+=Math.sin(m)*.3}if(!(f||p.some(g=>Pe(g.x,g.z)<.6))){for(let g of p)this.stamp(g.x,g.y,g.z,g.r);this.roots.push(p)}};for(let a of this.trees)if(Math.hypot(a.x,a.z)<He){let o=_i(a.x,a.z)<9,h=o?5:3;for(let l=0;l<h;l++){let c=a.turn+(l+t.range(-.25,.25))/h*dt;s(a.x+Math.cos(c)*a.r*1.15,a.z+Math.sin(c)*a.r*1.15,c,t.range(3.5,o?11:7),a.r*t.range(.2,.3),!1,n(a))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let a of["trees","cover","rocks","logs","solids"])this[a]=this[a].filter(o=>!n(o))}solidify(t){let e=qd,i=gc/e,n=new Uint8Array(e*e),s=d=>Math.floor((d/gc+.5)*e),a=(Ge-1)/be,o=new H;for(let{geometry:d,matrix:v,low:_}of t){if(Math.hypot(v.elements[12],v.elements[14])>He+4)continue;let y=d.attributes.position,w=d.index,E=new Float32Array(y.count*3);for(let A=0;A<y.count;A++)o.fromBufferAttribute(y,A).applyMatrix4(v).toArray(E,A*3);for(let A=0;A<w.count;A+=3){let R=w.getX(A)*3,b=w.getX(A+1)*3,S=w.getX(A+2)*3;if(Math.min(E[R+1],E[b+1],E[S+1])>3)continue;let M=Math.max(Math.hypot(E[R]-E[b],E[R+1]-E[b+1],E[R+2]-E[b+2]),Math.hypot(E[S]-E[b],E[S+1]-E[b+1],E[S+2]-E[b+2]),Math.hypot(E[R]-E[S],E[R+1]-E[S+1],E[R+2]-E[S+2])),I=Math.min(40,Math.ceil(M/.11));for(let L=0;L<=I;L++)for(let U=0;U<=I-L;U++){let C=L/I,P=U/I,O=1-C-P,N=E[R]*O+E[b]*C+E[S]*P,V=E[R+1]*O+E[b+1]*C+E[S+1]*P,j=E[R+2]*O+E[b+2]*C+E[S+2]*P,ot=Math.max(this.groundHeight(N,j),yt-.35);if(!(V<ot||V>ot+1.5))if(_||V<ot+.2){let B=Math.round((N/be+.5)*(Ge-1)),$=Math.round((j/be+.5)*(Ge-1));B>=0&&$>=0&&B<Ge&&$<Ge&&(this.top[$*Ge+B]=Math.max(this.top[$*Ge+B],V))}else{let B=s(N),$=s(j);B>=0&&$>=0&&B<e&&$<e&&(n[$*e+B]=1)}}}}let h=1.05/i,l=dh(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let d=0;d<u.length;d++){let v=u[d],_=v%e;for(let y of[_?v-1:-1,_<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&l[y]>h&&(c[y]=1,u.push(y))}let f=dh(c,e),p=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let d=0;d<e*e;d++)p[d]=f[d]>h-.5?1:0,x[d]=1-p[d];let m=dh(p,e),g=dh(x,e);this.field=new Float32Array(e*e);for(let d=0;d<e*e;d++)this.field[d]=(m[d]>0?m[d]-.5:.5-g[d])*i;this.mesh=l}still(t,e){return Math.min(this.field?n1(this.field,qd,gc,t,e):9,He-Math.hypot(t,e))}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i,n){let a=n?"still":"clearance",o=this[a](t+.16,e)-this[a](t-.16,e),h=this[a](t,e+.16)-this[a](t,e-.16),l=Math.hypot(o,h)||1;return i.x=o/l,i.z=h/l,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let a=this.clearance(t.x,t.z);if(a>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-a),t.z+=n.z*(e-a),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,k(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function ea(r,t,e,i=.12){let n=r.length,s=new Float32Array(n*(t+1)*3),a=new Float32Array(n*(t+1)*2),o=[],h=x=>r[nt(x,0,n-1)],l=new H,c=new H,u=new H,f=0;for(let x=0;x<n;x++){let m=h(x-1),g=h(x+1),d=h(x);l.set(g.x-m.x,g.y-m.y,g.z-m.z).normalize(),c.set(0,1,0),Math.abs(l.y)>.9&&c.set(1,0,0),u.crossVectors(l,c).normalize(),c.crossVectors(u,l),x&&(f+=Math.hypot(d.x-h(x-1).x,d.y-h(x-1).y,d.z-h(x-1).z));for(let v=0;v<=t;v++){let _=v/t*dt,y=d.r*(1+i*(Gt(Math.cos(_)*1.4+f*.5+d.r*90,Math.sin(_)*1.4+f*.3)+.5*Gt(Math.cos(_)*3+f*1.4,Math.sin(_)*3))),w=x*(t+1)+v,E=Math.cos(_)*y,A=Math.sin(_)*y;if(s[w*3]=d.x+u.x*E+c.x*A,s[w*3+1]=d.y+u.y*E+c.y*A,s[w*3+2]=d.z+u.z*E+c.z*A,a[w*2]=v/t*Math.max(1,Math.round(d.r*dt*e)),a[w*2+1]=f*e,x<n-1&&v<t){let R=w+t+1;o.push(w,w+1,R,w+1,R+1,R)}}}let p=new Vt;return p.setAttribute("position",new ee(s,3)),p.setAttribute("uv",new ee(a,2)),p.setIndex(o),p.computeVertexNormals(),p}var hr="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",gs=r=>({uMoss:{value:r.moss_d},uMossN:{value:r.moss_n}}),lr=(r,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${r}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function Xd(r,t){let e=new Xe(be,be,Ye-1,Ye-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(Ye*Ye*3),s=new Uint16Array(Ye*Ye*4),a=is.toHalfFloat;for(let c=0;c<Ye*Ye;c++){let u=i.getX(c),f=i.getZ(c),p=r.ground[c],x=ms(u,f),m=_i(u,f);i.setY(c,p);let g=k(-.22,.16,Hn(u*.09+7,f*.09,3)+k(4.5,.5,x)*.16-.02);n[c*3]=g,n[c*3+1]=k(1.5,-.3,x),n[c*3+2]=.82+.3*Hn(u*.3,f*.3,2);let d=k(-.26,.16,Hn(u*.16+90,f*.16,3)+.06)*k(.1,.9,x);d*=m<0?.4+.3*k(-3,0,m):tt(.62,1,k(0,5,m));for(let v of r.trees){let _=Math.hypot(v.x-u,v.z-f);_<v.r+1&&(d*=k(v.r*.9,v.r+1,_))}s[c*4]=a(p),s[c*4+1]=a(d),s[c*4+2]=a(g),s[c*4+3]=a(1)}e.setAttribute("aMix",new ee(n,3)),e.computeVertexNormals();let o=new qi(s,Ye,Ye,Ze,rn);o.minFilter=o.magFilter=ii,o.needsUpdate=!0,te.uHeight.value=o;let h=e.attributes.uv;for(let c=0;c<Ye*Ye;c++)h.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let l=new ce({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new ae(1,1)});return ue(l,{tag:"ground",uniforms:gs(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${yt} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${yt} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),Yd(e,l,6,!1)}function ia(r,t=".0",e=!0,i="bark"){return ue(new ce({map:r.bark_d,normalMap:r.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:gs(r),fragmentHead:hr.replace("varying vec2 vJ;",""),color:lr(t)})}function Yd(r,t,e,i){let n=r.attributes.position.array,s=r.index.array,a=Array.from({length:e*e},()=>[]),o=new Te;for(let h=0;h<s.length;h+=3){let l=c=>nt(((n[s[h]*3+c]+n[s[h+1]*3+c]+n[s[h+2]*3+c])/3/be+.5)*e|0,0,e-1);a[l(2)*e+l(0)].push(s[h],s[h+1],s[h+2])}for(let h of a){if(!h.length)continue;let l=new Vt,c=new vi,u=new H;for(let p in r.attributes)l.setAttribute(p,r.attributes[p]);l.setIndex(h);for(let p of h)c.expandByPoint(u.fromArray(n,p*3));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new ni);let f=new Qt(l,t);f.castShadow=i,f.receiveShadow=!0,o.add(f)}return o}function jd(r,t){return Yd(bn(r.roots.map(e=>ea(e,7,.45))),ia(t,".12",!1,"root"),6,!0)}function $d(r,t){let e=[],i=Ie(12),n=(a,o)=>{let h=ge.x-ge.corner,l=ge.z-ge.corner,c=ge.corner,u=c*Math.PI/2,f=4*(h+l)+4*u,p=(a%1+1)%1*f,x=[[2*l,1,0,0,1],[u,1,1,0],[2*h,0,1,-1,0],[u,-1,1,1],[2*l,-1,0,0,-1],[u,-1,-1,2],[2*h,0,-1,1,0],[u,1,-1,3]];for(let m of x){if(p>m[0]){p-=m[0];continue}if(m.length===5)return[m[1]*(ge.x+o)+m[3]*(p-h),m[2]*(ge.z+o)+m[4]*(p-l)];let g=(m[3]+p/u)*Math.PI/2;return[m[1]*h+Math.cos(g)*(c+o),m[2]*l+Math.sin(g)*(c+o)]}return[ge.x,0]};for(let a=0;a<3;a++){let o=[],l=[.5,.3,.24][a];for(let c=0;c<=300;c++){let u=c/300,f=Math.sin(u*dt*(5+a*2)+a*2)*(a?.42:.14),[p,x]=n(u,.75+(a-.6)*.24+f),m=Math.max(r.groundHeight(p,x),yt-.1);o.push({x:p,z:x,y:m+l*.35+(a?.22+.3*Math.sin(u*dt*(7+a*3)+a):0),r:l*(1+.28*Math.sin(u*dt*6+a)*Math.cos(u*dt))})}e.push(ea(o,10,.4,.2))}for(let a=0;a<40;a++){let o=i(),[h,l]=n(o,.8),c=i()*dt,u=i.range(1.2,2.6),f=[],p=Math.max(r.groundHeight(h,l),yt)+.35;for(let x=0;x<=7;x++){let m=x/7-.5;f.push({x:h+Math.cos(c)*m*u,z:l+Math.sin(c)*m*u*.6,y:p-m*m*2.4+.1,r:.13*(1-Math.abs(m))+.03})}e.push(ea(f,6,.6))}let s=new Qt(bn(e),ia(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var ie=144,We=.13,s1=ie*We,cr=1/60,r1=.42,na=110;function a1(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=Ie(2),a=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*dt]);t.width=t.height=256;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let f of a)u+=Math.sin((c*f[0]+l*f[1])/256*dt+f[2])/(2+Math.hypot(f[0],f[1]));n[l*256+c]=u}let o=(l,c)=>n[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4,f=(o(c-1,l)-o(c+1,l))*5,p=(o(c,l-1)-o(c,l+1))*5,x=1/Math.hypot(f,p,1);i.data[u]=127+f*x*127,i.data[u+1]=127+p*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let h=new ui(t);return h.wrapS=h.wrapT=Fi,h}function vc(r,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return ue(new ce({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:ho,blendSrc:lo,blendDst:Hs}),{tag:t?"pool":"water",uniforms:{uWaves:{value:r}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
        if (jDepth < .003) discard;
        vec2 f = vFlow.xy; float n = texture2D(uWaves, f * .23 - vec2(0., uTime * ${e(.097)})).r, m = texture2D(uWaves, f.yx * .61 - vec2(uTime * ${e(.29)}, 0.)).g;
        float lace = smoothstep(.5, .72, n * .6 + m * .5), pond = jPond(vW.xz).z;
        jFoam = smoothstep(.10, .0, jDepth + (n - .5) * .16) * (.06 + ${t?".18":".6"} * lace) + pond * (.12 + .75 * lace) * ${t?".22":"1."};
        diffuseColor.rgb = mix(${t?"vec3(.020, .075, .062)":"vec3(.050, .070, .036)"}, vec3(.60, .64, .52), clamp(jFoam, 0., 1.));
        diffuseColor.a = clamp(smoothstep(0., .05, jDepth) * mix(.05, .2, smoothstep(.1, .8, jDepth)) + jFoam * .8, 0., .9);
        // Even straight from above, the flank of a wave catches or loses the sky.
        float lit = dot(jPond(vW.xz).xy * 1.5 + (uRain > 0. ? jRings(vW.xz) * uRain * .38 : vec2(0.)), vec2(.75, .62)); diffuseColor.rgb = mix(diffuseColor.rgb, lit > 0. ? vec3(.50, .60, .44) : vec3(.01, .02, .012), min(abs(lit), .5) * (1. - jFoam)); diffuseColor.a = max(diffuseColor.a, min(abs(lit), .5) * smoothstep(0., .1, jDepth)); }`,normal:`{ vec2 f = vFlow.xy; vec3 a = texture2D(uWaves, f * .15 - vec2(${e(.008)}, ${e(.063)}) * uTime).xyz * 2. - 1., b = texture2D(uWaves, f.yx * .33 - vec2(${e(.165)}, ${e(-.02)}) * uTime).yxz * 2. - 1., c = texture2D(uWaves, f * .83 - vec2(0., ${e(.45)}) * uTime).xyz * 2. - 1.;
        // The current runs quicker and rougher over the shallows, and gusts ruffle the open water.
        float quick = smoothstep(.55, .08, jDepth), gust = jGust(vW.xz);
        vec2 s = a.xy * .15 + b.xy * (.10 + .06 * gust) + c.xy * (.035 + .08 * quick + .05 * gust); s = vec2(s.x, s.y - vFlow.z * s.x)${t?" * .62":""}; s += jPond(vW.xz).xy * ${t?".8":"1.35"}; if (uRain > 0.) s += jRings(vW.xz) * uRain * .42;
        normal = normalize((viewMatrix * vec4(-s.x, 1., -s.y, 0.)).xyz); }`,end:`{ float a = diffuseColor.a, edge = smoothstep(0., .09, jDepth), fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 5.) * .85 * edge;
        reflectedLight.directDiffuse *= a; reflectedLight.indirectDiffuse *= a; reflectedLight.directSpecular *= edge; reflectedLight.indirectSpecular *= edge * jHawk(vW.xz);
        diffuseColor.a = 1. - (1. - a) * (1. - fr);
        #ifdef USE_FOG
          diffuseColor.a = mix(diffuseColor.a, 1., 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
        #endif
      }`})}var xc=class{constructor(){let t=ie*ie;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new qi(this.data,ie,ie,Ze,rn),this.texture.minFilter=this.texture.magFilter=ii,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,te.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/We+ie/2-.5),n=Math.round((e-this.z)/We+ie/2-.5);return i<1||n<1||i>ie-2||n>ie-2?-1:n*ie+i}follow(t,e,i){let n=Math.round(t/We)*We,s=Math.round(e/We)*We;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let a=Math.round((n-this.x)/We),o=Math.round((s-this.z)/We);for(let l of["h","v","foam","last"]){let c=this[l],u=new Float32Array(ie*ie);for(let f=Math.max(0,-o);f<Math.min(ie,ie-o);f++)for(let p=Math.max(0,-a);p<Math.min(ie,ie-a);p++)u[f*ie+p]=c[(f+o)*ie+p+a];this[l]=u}this.x=n,this.z=s;let h=[];this.wet.fill(0);for(let l=1;l<ie-1;l++)for(let c=1;c<ie-1;c++){let u=l*ie+c;i.height(n+(c+.5-ie/2)*We,s+(l+.5-ie/2)*We)<yt-.015?(this.wet[u]=1,h.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(h),te.uPondAt.value.set(n,s,s1),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let a=this.cell(t,e),o=Math.ceil(i/We);if(a<0)return;let h=a%ie,l=a/ie|0;for(let c=Math.max(1,l-o);c<=Math.min(ie-2,l+o);c++)for(let u=Math.max(1,h-o);u<=Math.min(ie-2,h+o);u++){let f=Math.hypot(u-h,c-l)*We/i,p=c*ie+u;if(f<1&&this.wet[p]){let x=(1-f*f)**2;this.h[p]+=n*x,this.foam[p]=Math.min(1,this.foam[p]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:l,y:c,r:u,rings:f}of e?.group.visible?[t,e]:[t])for(let p=0;p<=f;p++){let x=c[p]-yt,m=u[p];if(x>m||x<-m*2.2)continue;let g=this.cell(l[p*3],l[p*3+2]);if(g<0||!this.wet[g])continue;n=!0;let d=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/m)**2))*m+.07,v=Math.ceil(d/We),_=g%ie,y=g/ie|0,w=l[p*3],E=l[p*3+2];for(let A=Math.max(1,y-v);A<=Math.min(ie-2,y+v);A++)for(let R=Math.max(1,_-v);R<=Math.min(ie-2,_+v);R++){let b=this.x+(R+.5-ie/2)*We-w,S=this.z+(A+.5-ie/2)*We-E,M=Math.sqrt(b*b+S*S)/d;if(M<1){let I=(1-M*M)*m,L=A*ie+R;I>i[L]&&(i[L]=I)}}}n&&(this.energy=1);let{h:s,foam:a,last:o,cells:h}=this;for(let l=0;l<h.length;l++){let c=h[l],u=i[c]-o[c];u&&(s[c]+=u*.42,a[c]=Math.min(1,a[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let m=this.cells[Math.random()*s|0];this.h[m]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:a,v:o,foam:h,wet:l,cells:c,data:u}=this,f=is.toHalfFloat,p=2.1*2.1/(We*We)*cr;this.rem=Math.min(this.rem+t,cr*3);let x=Pe(e.pos.x,e.pos.z)<3?0:r1/We*cr;for(;this.rem>=cr;){this.rem-=cr;let m=0;for(let g=0;g<s;g++){let d=c[g],v=a[d];o[d]=(o[d]+((l[d-1]?a[d-1]:v)+(l[d+1]?a[d+1]:v)+(l[d-ie]?a[d-ie]:v)+(l[d+ie]?a[d+ie]:v)-4*v)*p)*.984}for(let g=s-1;g>=0;g--){let d=c[g];a[d]=(a[d]+o[d]*cr)*.996;let v=h[d]+(h[d-ie]-h[d])*x;h[d]=v*.9835;let _=Math.abs(a[d])+v*.02;_>m&&(m=_)}this.energy=m}for(let m=0;m<s;m++){let g=c[m],d=a[g],v=g*4,_=(l[g+1]?a[g+1]:d)-(l[g-1]?a[g-1]:d),y=(l[g+ie]?a[g+ie]:d)-(l[g-ie]?a[g-ie]:d);u[v]=f(nt(_/(2*We),-1.2,1.2)),u[v+1]=f(nt(y/(2*We),-1.2,1.2)),u[v+2]=f(d),u[v+3]=f(h[g])}this.texture.needsUpdate=!0}},mh=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,f=be/200;o+=Math.hypot(f,pi(u)-pi(u-f));for(let p=0;p<=10;p++){let x=(p/10*2-1)*(ph(u)+2.6);e.push(pi(u)+x,yt,u),i.push(x,o,pi(u+.5)-pi(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let f=c*11+u;n.push(f,f+10+1,f+1,f+1,f+10+1,f+10+2)}let h=new Vt;h.setAttribute("position",new Mt(e,3)),h.setAttribute("aFlow",new Mt(i,3)),h.setIndex(n),h.computeVertexNormals(),this.waves=a1(),this.mesh=new Qt(h,vc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new xc,t.add(this.mesh),this.inside=0,this.trail=0;let l=this.drops=new Vt;this.p=new Float32Array(na*3),this.vel=new Float32Array(na*3),this.size=new Float32Array(na),this.at=0,l.setAttribute("position",new ee(this.p,3).setUsage(di)),l.setAttribute("aSize",new ee(this.size,1).setUsage(di)),this.scale={value:700},this.spray=new Xi(l,new Re({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,a,o){let h=this.at=(this.at+1)%na;this.p.set([t,e,i],h*3),this.vel.set([n,s,a],h*3),this.size[h]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let a=0;a<s;a++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),h=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,yt+.03,e+Math.sin(o)*.2,Math.cos(o)*h,1.1+Math.random()*2*i,Math.sin(o)*h,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,a=e.sunk>.3,o=i.height(s.x,s.z)<yt-.1&&e.y[0]<yt+.5,h=this.inside;if(a!==!!this.dived&&(this.dived=a,this.splash(s.x,s.z,a?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!h&&e.speed>.8&&this.splash(s.x,s.z,nt(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!a&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let p=Math.random()<.5?-1:1,x=e.headYaw+p*1.1;this.drop(s.x,yt+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let p=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[p*3+1]>yt+.2&&this.drop(x[p*3],x[p*3+1]-e.r[p]*.8,x[p*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let l=0,{p:c,vel:u,size:f}=this;for(let p=0;p<na;p++){if(!f[p])continue;let x=p*3;l++,u[x+1]-=9.2*t;for(let g=0;g<3;g++)c[x+g]+=u[x+g]*t;let m=i.height(c[x],c[x+2]);c[x+1]<Math.max(m,yt)&&(m<yt&&this.pond.poke(c[x],c[x+2],.16,-.012),f[p]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=l>0}};var gh=70,xh=170;function o1(r,t,e,i){let s=[],a=[],o=[],h=[],l=r()*dt,c=Math.cos(l),u=Math.sin(l),f=r.range(-.5,.9),p=r.range(0,.09),x=r()*dt;for(let g=0;g<=7;g++){let d=g/7,v=e*Math.sin(Math.min(1,d*3+.35)*Math.PI/2)*Math.sqrt(1-d*d*.96),_=p+i*d*d*t,y=t*d*(1-i*d*.3),w=f*d;for(let E of[-1,0,1]){let A=Math.cos(x)*_+c*E*v*Math.cos(w),R=Math.sin(x)*_+u*E*v*Math.cos(w);s.push(A,y+E*v*Math.sin(w)*.5+(E?0:-.12*v),R),a.push(-u*.5+E*c*.4,.75,c*.5+E*u*.4);let b=tt(.55,1.15,d)*(E?1:.8);o.push(b,b,b*.9)}if(g<7)for(let E=0;E<2;E++){let A=g*3+E;h.push(A,A+1,A+3,A+1,A+4,A+3)}}let m=new Vt;return m.setAttribute("position",new Mt(s,3)),m.setAttribute("normal",new Mt(a,3)),m.setAttribute("color",new Mt(o,3)),m.setIndex(h),m}var yc=(r,t,e,i,n)=>bn(Array.from({length:t},()=>o1(r,e*r.range(.55,1.1),i*r.range(.8,1.2),n*r.range(.3,1.3))));function h1(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let h=0;h<=40;h++){let l=o/5,c=.16+h/40*(dt-.16*2),u=1+.025*Math.sin(c*7)*l;if(e.push(Math.cos(c)*l*u,.03*l**6+.012*Math.sin(c*5)*l*l,Math.sin(c)*l*u),i.push(.5+Math.cos(c)*l*.5,.5+Math.sin(c)*l*.5),o<5&&h<40){let f=o*41+h;n.push(f,f+1,f+40+1,f+1,f+40+2,f+40+1)}}let a=new Vt;return a.setAttribute("position",new Mt(e,3)),a.setAttribute("uv",new Mt(i,2)),a.setIndex(n),a.computeVertexNormals(),a}function l1(){let r=document.createElement("canvas"),t=r.getContext("2d"),e=Ie(31);r.width=r.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,dt),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let a=s/17*dt;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(a)*84,128+Math.sin(a)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(a)*72,128+Math.sin(a)*72),t.lineTo(128+Math.cos(a+o)*122,128+Math.sin(a+o)*122),t.stroke()}let n=new ui(r);return n.colorSpace=Oe,n.anisotropy=4,n}function c1(){let r=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let a=0;a<e;a++){let o=a/e*dt+i*9,h=new Xe(1,1,2,5),l=h.attributes.position;for(let u=0;u<l.count;u++){let f=l.getX(u)*2,p=l.getY(u)+.5,x=s*Math.sin(Math.min(1,p*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-p**4)),m=Math.cos(n*(1-p*.35))*i*p,g=Math.sin(n*(1-p*.35))*i*p+f*f*.02;l.setXYZ(u,Math.cos(o)*m-Math.sin(o)*f*x,g+.03,Math.sin(o)*m+Math.cos(o)*f*x)}h.computeVertexNormals();let c=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let f=nt(Math.hypot(l.getX(u),l.getZ(u))/i);c.set([1,tt(.78,.97,f),tt(.72,.93,f)],u*3)}h.setAttribute("color",new ee(c,3)),h.deleteAttribute("uv"),r.push(h)}let t=new Yi(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new ee(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),r.push(t),bn(r)}var vh=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Te,t.add(this.group);let a=Ie(204),o=this.group,h=(y,w)=>({x:It.x+Math.cos(y)*w,z:It.z+Math.sin(y)*w}),c=((y,w,E)=>{let A=[],R=[],b=[];for(let M=0;M<=y;M++)for(let I=0;I<=w;I++){let L=h(I/w*dt,E*M/y);if(A.push(L.x,yt,L.z),R.push(L.x,L.z,0),M<y&&I<w){let U=M*(w+1)+I;b.push(U,U+1,U+w+1,U+1,U+w+2,U+w+1)}}let S=new Vt;return S.setAttribute("position",new Mt(A,3)),S.setAttribute("aFlow",new Mt(R,3)),S.setAttribute("normal",new Mt(A.map((M,I)=>I%3===1?1:0),3)),S.setIndex(b),S})(8,48,It.r+1.9);this.top=new Qt(c,vc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Qt(c,new Re({side:ri,transparent:!0,depthWrite:!1,uniforms:{...te,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${mc}
        vec3 pond(vec2 p) { vec2 u = (p - uPondAt.xy) / uPondAt.z; return max(abs(u.x), abs(u.y)) < .48 ? texture2D(uPond, u + .5).xyw : vec3(0.); }
        void main() { vec2 f = vW.xz; vec3 a = texture2D(uWaves, f * .15 - vec2(.004, .012) * uTime).xyz * 2. - 1., b = texture2D(uWaves, f.yx * .33 - vec2(.026, -.01) * uTime).yxz * 2. - 1., c = texture2D(uWaves, f * .83 + vec2(.03, -.07) * uTime).xyz * 2. - 1., w = pond(f);
          vec2 s = a.xy * .13 + b.xy * .10 + c.xy * (.045 + .08 * uRain) + w.xy * 1.2; vec3 n = normalize(vec3(-s.x, 1., -s.y)), v = vW - cameraPosition; float dist = length(v); v /= dist; float up = dot(v, n);
          // Inside the window the forest shows through, brightest at the rim; beyond it the surface mirrors the pool.
          float open = smoothstep(.61, .72, up); vec3 out_ = refract(v, -n, 1.33); float gap = texture2D(uGobo, (f + out_.xz / max(.25, out_.y) * 6.) / 38.).r;
          vec3 sky = mix(vec3(.14, .27, .13), vec3(1.1, 1.25, 1.), smoothstep(.12, .7, gap)), mirror = mix(vec3(.022, .085, .072), vec3(.13, .30, .23), smoothstep(-.12, .30, dot(s, vec2(.7, .7)) + .10 * (1. - up)));
          float rim = smoothstep(.60, .66, up) * smoothstep(.78, .67, up); vec3 col = mix(mirror, sky, open) + rim * vec3(.20, .26, .20) + w.z * vec3(.5, .6, .52) * .6;
          gl_FragColor = vec4(jMurk(col, dist * .8, 1., .9), mix(1., .62, open * (1. - rim))); 
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,w,E,A,R,b,S,M=1)=>{this.o.position.set(E,A,R),this.o.rotation.set(0,S,0),this.o.scale.set(b,b*M,b),this.o.updateMatrix(),y.setMatrixAt(w,this.o.matrix)};this.o=new Ae;let f=(y,w,E,A,R,b)=>{let S=new $e(y,ue(new nn({color:w,vertexColors:!0,side:fe}),{tag:A,sway:R,leaf:.8,normal:"normal = normalize(vNormal);"}),E);S.receiveShadow=!0;let M=0;for(let I=0;I<E*12&&M<E;I++){let L=b(I);L&&u(S,M++,L.x,L.y,L.z,L.s,a()*dt,L.tall)}return S.count=S.userData.full=M,S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S},p=y=>e.groundHeight(y.x,y.z);this.plants=[f(yc(a,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=h(a()*dt,a.range(2.4,It.r-.7)),w=p(y),E=yt-w;return E<.55||Gt(y.x*.5+3,y.z*.5)<.04?null:{...y,y:w-.03,s:a.range(.7,1.15)*k(.4,1.6,E),tall:1.05}}),f(yc(a,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=h(a()*dt,Math.sqrt(a())*(It.r-.6)),w=p(y);return yt-w<.4||Gt(y.x*.4+40,y.z*.4)<.02?null:{...y,y:w-.02,s:a.range(.6,1.1)}}),f(yc(a,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=a()*dt,w=h(y,It.r+a.range(-1.1,.7)),E=p(w);return E>yt+.1||E<yt-.55||Gt(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{...w,y:E-.05,s:a.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let w=n[`rock${y}`],E=new vi().setFromBufferAttribute(w.attributes.position),A=E.getSize(new H),R=2/Math.max(A.x,A.z),b=34,S=new $e(w,ue(new ce({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:gs(i),fragmentHead:hr.replace("varying vec2 vJ;",""),color:lr("-.42")}),b);S.receiveShadow=S.castShadow=!0;for(let M=0;M<b;M++){let I=h(a()*dt,M%3?It.r+a.range(-.9,.35):Math.sqrt(a.range(.06,1))*It.r),L=a.range(.12,.34)*(a()<.25?1.5:1);u(S,M,I.x,p(I)-A.y*R*L*.3,I.z,R*L,a()*dt,.7)}return S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let w=-.5+a.range(-.95,.95),E=a.range(.34,.66),A=h(w,It.r-a.range(.7,2.4));yt-p(A)>.22&&Pe(A.x,A.z)<-E&&x.every(R=>Math.hypot(R.x-A.x,R.z-A.z)>(R.r+E)*.96)&&x.push({...A,r:E,turn:a()*dt,dx:0,dz:0})}this.lily=new $e(h1(),ue(new ce({map:l1(),side:fe,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new $e(c1(),ue(new ce({vertexColors:!0,side:fe,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let m={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun},g=te.uSun.value;this.beams=new $e(new Xe(1,1),new Re({uniforms:m,transparent:!0,depthWrite:!1,side:fe,blending:ji,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let d=new qt;for(let y=0;y<22;y++){let w=h(a()*dt,Math.sqrt(a())*(It.r-1.6));d.makeScale(a.range(.25,.9),1,1),d.setPosition(w.x+g.x*0,yt-.01,w.z),this.beams.setMatrixAt(y,d)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(xh*3);for(let y=0;y<xh;y++){let w=h(a()*dt,Math.sqrt(a())*(It.r-.5));v.set([w.x,yt-a.range(.05,2.9),w.z],y*3)}let _=(y,w,E,A)=>{let R=new Vt;R.setAttribute("position",new ee(y,3).setUsage(di)),R.setAttribute("aSize",new ee(w,1).setUsage(di));let b=new Xi(R,new Re({uniforms:{uScale:s.scale,uTime:te.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${E} }`}));return b.frustumCulled=!1,b.renderOrder=5,b.visible=!1,o.add(b),b.userData.count=A,b};this.specks=_(v,new Float32Array(xh).map(()=>a.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(gh*3),this.fat=new Float32Array(gh),this.next=0,this.bubbles=_(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,xh][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%gh;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-It.x,i.position.z-It.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<yt?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let a=te.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let f=0,p=0;if(e.c)for(let g=0;g<=e.rings;g+=6){let d=c.x+c.dx-e.c[g*3],v=c.z+c.dz-e.c[g*3+2],_=Math.hypot(d,v),y=c.r+e.r[g];_<y&&e.y[g]>yt-.5&&(f+=d/(_||1)*(y-_),p+=v/(_||1)*(y-_))}let x=1-Math.exp(-(f||p?9:.5)*t);c.dx+=f||p?nt(f,-.4,.4)*x*2:-c.dx*x,c.dz+=f||p?nt(p,-.4,.4)*x*2:-c.dz*x;let m=Math.hypot(c.dx,c.dz);m>1.1&&(c.dx*=1.1/m,c.dz*=1.1/m),o.position.set(c.x+c.dx,yt+.022+.008*Math.sin(a*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(a*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(a*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,yt-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let h=!1;for(let c=0;c<gh;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>yt-.02?this.fat[c]=0:h=!0}this.live=h;let l=this.bubbles.geometry.attributes;l.position.needsUpdate=l.aSize.needsUpdate=!0}};async function Kd(r,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new Hr,a=0,o=i.length+n.length+2,h=x=>(t(++a/o),x),l=[...i,...n].map(x=>s.loadAsync(`${r}${x}.webp`).then(m=>{/^(fern|rock|log|stump)_/.test(x)&&(m.flipY=!1),m.wrapS=m.wrapT=Fi,m.anisotropy=4,i.includes(x)&&(m.colorSpace=Oe),e[x]=h(m)})),c=(x,m)=>fetch(r+x).then(g=>{if(!g.ok)throw new Error(`${x}: ${g.status}`);return g[m]()}).then(h),[u,f]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...l]),p={};for(let[x,m]of Object.entries(u)){let g=new Vt,d=new Int16Array(f,m.p,m.n*3),v=new Float32Array(m.n*3);for(let _=0;_<v.length;_++)v[_]=d[_]/32767*m.size;g.setAttribute("position",new ee(v,3)),g.setAttribute("normal",new ee(Float32Array.from(new Int8Array(f,m.q,m.n*3),_=>_/127),3)),g.setAttribute("uv",new ee(new Uint16Array(f,m.u,m.n*2),2,!0)),g.setIndex(new ee(new Uint16Array(f,m.i,m.tris*3),1)),g.userData=m,p[x]=g}return{tex:e,props:p}}var Mc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,a=0,o=0,h=1){let l=new qt,c=new Ni().setFromAxisAngle(new H(Math.cos(o),0,Math.sin(o)),a);c.multiply(new Ni().setFromAxisAngle(new H(0,1,0),s)),l.compose(new H(t,e,i),c,new H(n,n*h,n)),this.items.push({x:t,z:i,m:l})}build(t){if(!this.items.length)return this;let e=this.mesh=new $e(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let a=(this.reach*i)**2,o=0,h=this.mesh.instanceMatrix.array;for(let l=0;l<this.items.length;l++){let c=this.items[l];if((c.x-t)**2+(c.z-e)**2>a||n<1&&!this.keep&&l*.618034%1>n)continue;let u=c.x-s.x,f=c.z-s.z,p=3.5+.16*Math.hypot(u,f);u*s.lx+f*s.lz<-p||u*s.rx+f*s.rz<-p||u*s.fx+f*s.fz<-p||c.m.toArray(h,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function yh(r,t,e,{length:i,width:n,rise:s,droop:a,stem:o}){let h=[],l=[],c=[],u=r%2,f=r<2?1:0,p=5;for(let m=0;m<t;m++){let g=m*2.39996+e.range(-.3,.3),d=m/t,v=s*(1.15-d*.55)*e.range(.8,1.15),_=i*e.range(.72,1.1),y=n*_,w=o*(.45+d*.8),E=Math.cos(g),A=Math.sin(g),R=e.range(-.35,.35),b=h.length/3,S=.02,M=0,I=1.35-d*.3;for(let U=0;U<5;U++)S+=Math.cos(I)*w/5,M+=Math.sin(I)*v/4,I-=.1;for(let[U,C]of[[0,.035],[1,.022]])for(let P of[-1,1]){let O=S*U,N=M*U*(1+.25*Math.sin(U*3));h.push(E*O-A*P*C,N,A*O+E*P*C),l.push((u+.5+P*.008)/2,(f+.12+U*.05)/2)}c.push(b,b+1,b+2,b+1,b+3,b+2);let L=h.length/3;I=.5-d*.5;for(let U=0;U<=p;U++){let C=U/p;for(let P=-1;P<=1;P++){let O=P*y/2,N=Math.abs(P)*y*.13+P*R*y*.3+(P?Math.sin(C*9+m)*y*.03:0);h.push(E*S-A*O,M+N,A*S+E*O),l.push((u+.5+P*.49)/2,(f+.008+C*.984)/2)}S+=Math.cos(I)*_/p,M+=Math.sin(I)*_/p,I-=a/p*(1+C)}for(let U=0;U<p;U++)for(let C=0;C<2;C++){let P=L+U*3+C;c.push(P,P+3,P+1,P+1,P+3,P+4)}}let x=new Vt;return x.setAttribute("position",new Mt(h,3)),x.setAttribute("uv",new Mt(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function _c(r){let t=Ie(r),e=4+Math.floor(t()*3),i=t()*dt,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],a=[],o=[],h=[];s.forEach((c,u)=>{let f=Math.exp(-Math.max(0,c)/1.5),p=Gt(c*.12,r)*1.1*k(1,14,c),x=Gt(c*.12,r+40)*1.1*k(1,14,c);for(let m=0;m<=n;m++){let g=m/n*dt,d=Math.pow(.5+.5*Math.cos(g*e+i+Math.sin(g)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+Gt(Math.cos(g)*1.6+r,Math.sin(g)*1.6+c*.35)*.13)+f*(.12+d*.75);if(a.push(Math.cos(g)*v+p,c,Math.sin(g)*v+x),o.push(m/n*3,c/2.4),u<s.length-1&&m<n){let _=u*(n+1)+m;h.push(_,_+n+1,_+1,_+1,_+n+1,_+n+2)}}});let l=new Vt;return l.setAttribute("position",new Mt(a,3)),l.setAttribute("uv",new Mt(o,2)),l.setIndex(h),l.computeVertexNormals(),l}function Zd(r,t,e,i){let n=Ie(i),s=[];for(let a=0;a<r;a++){let o=n()*dt,h=new Xe(t,t,1,2),l=h.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,-Math.abs(l.getY(c))*.25);h.translate(0,t*.45,0),h.rotateX(n.range(.9,1.75)),h.rotateY(o+Math.PI/2),h.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(h)}return bn(s)}var ur=34;function u1(r){let t=Ie(3),e=[],i=[],n=[],s=[];for(let f=0;f<7;f++){let p=f/7*dt+t()*.8,x=t()*.13,m=t.range(.6,1.1),g=t.range(.022,.038),d=t.range(.2,.62),v=Math.cos(p),_=Math.sin(p),y=e.length/3;for(let w=0;w<=3;w++)for(let E of w<3?[-1,1]:[0]){let A=w/3,R=x+d*A*A*m,b=g*(1-A*.55)*E;e.push(v*R-_*b,m*A*(1-d*A*.25),_*R+v*b),i.push(f/7,A),n.push(v*.5,.85,_*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let a=new os;a.setAttribute("position",new Mt(e,3)),a.setAttribute("normal",new Mt(n,3)),a.setAttribute("uv",new Mt(i,2)),a.setIndex(s);let o=7200,h=new Float32Array(o*4);for(let f=0;f<o;f++)h[f*4]=f*.7548776662%1*ur,h[f*4+1]=f*.569840291%1*ur,h[f*4+2]=t()*dt,h[f*4+3]=t.range(.55,1.15);a.setAttribute("aSeed",new si(h,4)),a.instanceCount=o;let l={value:new ae},c=ue(new nn({side:fe}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:l},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${ur}.) - ${ur/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${ur/2}., ${ur/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(a,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:l,max:o},u}var _h=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=Ie(21),a=e,o=(M,I)=>a.groundHeight(M,I),h=(...M)=>{let I=new Mc(...M);return this.sets.push(I),I},l=(M,I,L)=>a.trees.every(U=>Math.hypot(U.x-M,U.z-I)>U.r+L)&&a.rocks.every(U=>Math.hypot(U.x-M,U.z-I)>U.r*.8+L*.4),c=ue(new ce({map:i.fern_d,normalMap:i.fern_n,side:fe,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(M=>h(n[`fern${M}`],c,33)),f=ue(new ce({map:i.leaves_d,normalMap:i.leaves_n,side:fe,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[yh(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),yh(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),yh(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),yh(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(M=>h(M,f,34));for(let M of a.cover){for(let I=0;I<17;I++){let L=I*2.4,U=Math.sqrt(I/17)*M.r,C=M.x+Math.cos(L)*U,P=M.z+Math.sin(L)*U;u[I%2].add(C,o(C,P)-.05,P,s.range(4,5.6),s()*dt,s()*.12,s()*dt,1.35)}for(let I=0;I<4;I++){let L=s()*dt,U=M.x+Math.cos(L)*M.r*.9,C=M.z+Math.sin(L)*M.r*.9;x[3].add(U,o(U,C)-.04,C,s.range(.9,1.25),s()*dt)}}for(let M=0;M<2600;M++){let I=s()*dt,L=M<620,U=Math.sqrt(s())*(He+11),C=1.7+Math.pow(s(),1.4)*9,P=Math.cos(I)*U,O=Math.sin(I)*U;if(L){let B=s()*4|0,$=s.range(-1,1);P=B<2?$*(ge.x+4):(B===2?1:-1)*(ge.x+C),O=B<2?(B?1:-1)*(ge.z+C):$*(ge.z+4)}let N=_i(P,O),V=Hn(P*.1+11,O*.1,2);if(N<1.5||ms(P,O)<.35||!l(P,O,.35)||!L&&V<.02&&s()>.1)continue;let j=s(),ot=N<3?.62:1;if(j<.42)u[s()*4|0].add(P,o(P,O)-.04,O,s.range(1.9,4)*ot,s()*dt,s()*.2,s()*dt);else{let B=j<.62?0:j<.74?1:j<.9?2:3;x[B].add(P,o(P,O)-.04,O,s.range(.6,1.2)*ot,s()*dt,s()*.15,s()*dt)}}for(let M=0;M<90;M++){let I=s.range(-ge.x,ge.x),L=s.range(-ge.z,ge.z);_i(I,L)>-.8||ms(I,L)<.3||(M%3?u[2+M%2].add(I,o(I,L)-.03,L,s.range(.7,1.35),s()*dt,0,0,.8):x[2].add(I,o(I,L)-.02,L,s.range(.22,.4),s()*dt))}let m=ue(new nn({map:i.litter,side:fe,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b; vec3 m = vec3(d.x * b * .22, b * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:m,shapes:[]};for(let M=0;M<4;M++){let I=new Xe(1,1,3,3),L=I.attributes.position,U=I.attributes.uv;I.rotateX(-Math.PI/2);for(let P=0;P<L.count;P++){let O=L.getX(P),N=L.getZ(P);L.setY(P,(O*O*1.1+N*N*.5)*(M%2?.75:.35)+.02),U.setXY(P,(U.getX(P)+M%2)/2,(U.getY(P)+(M>>1))/2)}I.computeVertexNormals(),this.litter.shapes.push(I);let C=h(I,m,24,!1);for(let P=0;P<1e3;P++){let O=P<200,N=O?s.range(-ge.x-2,ge.x+2):s.range(-He,He),V=O?s.range(-ge.z-2,ge.z+2):s.range(-He,He);ms(N,V)<.3||C.add(N,a.height(N,V)+.015,V,s.range(.24,.6),s()*dt,s()*.3,s()*dt)}}let g=ue(new ce({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:gs(i),fragmentHead:hr.replace("varying vec2 vJ;",""),color:lr(".02","1.6")}),d=[0,1,2,3,4].map(M=>h(n[`rock${M}`],g,44));for(let M of a.rocks){let I=n[`rock${M.kind}`].userData,L=M.r/((I.hi[0]-I.lo[0]+I.hi[2]-I.lo[2])/4);d[M.kind].add(M.x,o(M.x,M.z)-I.lo[1]*L*.55-(M.r<.6?M.r*.45:0),M.z,L,M.turn),d[M.kind].items.at(-1).low=M.low}let v=M=>ue(new ce({map:i[`${M}_d`],normalMap:i[`${M}_n`],roughness:.9}),{tag:M,cut:!0,uniforms:gs(i),fragmentHead:hr.replace("varying vec2 vJ;",""),color:lr(".1")}),_=h(n.log,v("log"),46),y=h(n.stump,v("stump"),46);for(let M of a.logs){let I=(M.stump?n.stump:n.log).userData,L=M.stump?2.6/Math.max(I.hi[0]-I.lo[0],.1):M.scale;(M.stump?y:_).add(M.x,o(M.x,M.z)-I.lo[1]*L-.12,M.z,L,M.turn)}let w=ia(i),E=[_c(4),_c(9),_c(15)].map(M=>h(M,w,60)),A=ue(new ce({map:i.leafbranch,side:fe,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),R=h(Zd(34,5.4,9,8),A,60,!1),b=h(Zd(5,2.6,1.6,31),A,44);for(let M of a.trees)E[M.kind].add(M.x,o(M.x,M.z),M.z,M.r,M.turn,0,0,M.tall/Math.max(.8,M.r*.8)),E[M.kind].keep=!0,R.add(M.x,17+s()*3,M.z,s.range(.9,1.3),s()*dt),s()<.5&&b.add(M.x+s.range(-.4,.4),s.range(2.5,6),M.z+s.range(-.4,.4),s.range(.7,1.1),s()*dt);a.solidify([_,y,...d,...E].flatMap(M=>M.items.map(I=>({geometry:M.geometry,matrix:I.m,low:I.low})))),this.crown=R,[_,y,R,...d].forEach(M=>{M.keep=!0});let S=[];if(a.trees.forEach((M,I)=>{let L=a.trees[I+1];if(!L||I>46)return;let U=Math.hypot(M.x-L.x,M.z-L.z);if(U>24||U<4)return;let C=[],P=s.range(8,13),O=s.range(8,13),N=s.range(2,4.4);if(!(_i((M.x+L.x)/2,(M.z+L.z)/2)<0)){for(let V=0;V<=22;V++){let j=V/22;C.push({x:M.x+(L.x-M.x)*j+Gt(j*5,I)*.5,z:M.z+(L.z-M.z)*j+Gt(j*5,I+9)*.5,y:P+(O-P)*j-Math.sin(j*Math.PI)*N,r:.1+.05*Gt(j*6,I)})}S.push(ea(C,5,.8))}}),S.length){let M=new Qt(bn(S),ia(i,".2",!0,"vine"));M.castShadow=!0,t.add(M)}this.grass=u1(i),t.add(this.grass),this.sets.forEach(M=>M.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let a=n.matrixWorld.elements,o=Math.hypot(a[8],a[10]),h=Math.tan(n.fov*Math.PI/360),l=o<.6,c=Math.atan(h*n.aspect*(1+h*1.2)),u=Math.atan2(-a[8],-a[10]);if(!s&&Math.hypot(a[12]-this.cx,a[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(Xt(u-this.yaw))<.1&&l===this.steep)return;this.x=t,this.z=e,this.cx=a[12],this.cz=a[14],this.yaw=u,this.steep=l;let f=y=>[Math.sin(y),Math.cos(y)],[p,x]=l?[0,0]:f(u+Math.PI/2-c),[m,g]=l?[0,0]:f(u-Math.PI/2+c),[d,v]=l?[0,0]:f(u),_={x:a[12],z:a[14],lx:p,lz:x,rx:m,rz:g,fx:d,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,_)}};var mi=r=>new jt(r),sa={clear:{sun:mi(16770996),power:5.4,dir:[-.42,1,.34],sky:mi(12179124),earth:mi(4867110),fill:2.3,env:.62,haze:mi(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:mi(14477542),power:2.5,dir:[-.3,1,.3],sky:mi(11979720),earth:mi(4014128),fill:3.2,env:.95,haze:mi(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:mi(16756848),power:5.2,dir:[.86,1,.5],sky:mi(10726344),earth:mi(4865072),fill:2.15,env:.5,haze:mi(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:mi(16767396),power:4.3,dir:[-.74,1,-.3],sky:mi(12833743),earth:mi(4670768),fill:2.35,env:.6,haze:mi(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},Vn=["clear","rain","dusk","mist"],d1=62,f1=26,bc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${Mn}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function Jd(r,t){let e=new os,i=Ie(t),n=new Float32Array(r*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<r;s++)n[s*4+3]=(s+.5)/r;return e.setAttribute("position",new Mt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new si(n,4)),e}var Mh=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...sa.clear,dir:[...sa.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=sa.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:te.uTime,uHeight:te.uHeight,uRain:te.uRain,uSoak:te.uSoak,uAt:{value:new H},uBox:{value:26},uTint:{value:new jt(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Qt(Jd(1500,31),new Re({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${bc}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y);
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }"})),6),this.splashes=s(new Qt(Jd(460,47),new Re({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${bc}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let a=46,o=Ie(77),h=new Float32Array(a*3).map(()=>o()),l=new Vt;l.setAttribute("position",new ee(h,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new Xi(l,new Re({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:ji,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${bc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return Vn[this.i]}open(t){this.i=(t%Vn.length+Vn.length)%Vn.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=sa[Vn[t]],s=sa[Vn[e]],a=this.now;for(let o in n){let h=n[o];if(h.isColor)a[o].lerpColors(h,s[o],i);else if(o==="dir")for(let l=0;l<3;l++)a.dir[l]=tt(h[l],s.dir[l],i);else a[o]=tt(h,s[o],i)}a.rain=n.rain?1-k(0,.55,i)*(1-s.rain):s.rain*k(.35,1,i)}update(t,e,i){this.t+=t;let n=nt((this.t-d1)/f1);this.blend(this.i,(this.i+1)%Vn.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%Vn.length,this.t=0),this.wet=this.now.rain>this.wet?Et(this.wet,this.now.rain,.22,t):Et(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=te;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),ta.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=k(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var Gn=(r,t,e,i=e)=>(n,s,a)=>{let o=t[0]-r[0],h=t[1]-r[1],l=t[2]-r[2],c=nt(((n-r[0])*o+(s-r[1])*h+(a-r[2])*l)/(o*o+h*h+l*l));return Math.hypot(n-r[0]-o*c,s-r[1]-h*c,a-r[2]-l*c)-tt(e,i,c)},Ue=(r,t,e=0)=>(i,n,s)=>{n-=r[1],s-=r[2];let a=Math.cos(e),o=Math.sin(e),h=a*n-o*s,l=o*n+a*s;i-=r[0];let c=Math.hypot(i/t[0],h/t[1],l/t[2]),u=Math.hypot(i/t[0]**2,h/t[1]**2,l/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Se=(r,t,e)=>{let i=nt(.5+.5*(t-r)/e);return tt(t,r,i)-e*i*(1-i)},Ki=r=>[r(1),r(-1)],Pi=(r,t,e)=>[tt(r[0],t[0],e),tt(r[1],t[1],e),tt(r[2],t[2],e)];function Eh(...r){let t=Rc(...r),e;do e=t.next();while(!e.done);return e.value}function*Rc(r,t,e,i,n){let s=e.map((m,g)=>Math.ceil((i[g]-m)/n)+1),a=(m,g,d)=>(d*s[1]+g)*s[0]+m,o=new Float32Array(s[0]*s[1]*s[2]);for(let m=0;m<s[2];m++){yield;for(let g=0;g<s[1];g++)for(let d=0;d<s[0];d++)o[a(d,g,m)]=r(e[0]+d*n,e[1]+g*n,e[2]+m*n)}let h=new Int32Array(o.length).fill(-1),l=[],c=[],u=[],f=[];for(let m=0;m<s[2]-1;m++)for(let g=0;g<s[1]-1;g++)for(let d=0;d<s[0]-1;d++){!d&&!(g&7)&&(yield);let v=0,_=0,y=0,w=0,E=(I,L)=>{let U=o[a(d+I[0],g+I[1],m+I[2])],C=o[a(d+L[0],g+L[1],m+L[2])];if(U<0==C<0)return;let P=U/(U-C);v+=tt(I[0],L[0],P),_+=tt(I[1],L[1],P),y+=tt(I[2],L[2],P),w++};for(let I=0;I<2;I++)for(let L=0;L<2;L++)E([0,I,L],[1,I,L]),E([I,0,L],[I,1,L]),E([I,L,0],[I,L,1]);if(!w)continue;let A=e[0]+(d+v/w)*n,R=e[1]+(g+_/w)*n,b=e[2]+(m+y/w)*n,S=n*.6;h[a(d,g,m)]=l.length/3,l.push(A,R,b),c.push(...t(A,R,b));let M=new H(r(A+S,R,b)-r(A-S,R,b),r(A,R+S,b)-r(A,R-S,b),r(A,R,b+S)-r(A,R,b-S)).normalize();u.push(M.x,M.y,M.z)}let p=(m,g,d,v,_)=>{m<0||g<0||d<0||v<0||(_?f.push(m,d,g,m,v,d):f.push(m,g,d,m,d,v))};for(let m=1;m<s[2]-1;m++)for(let g=1;g<s[1]-1;g++)for(let d=1;d<s[0]-1;d++){let v=o[a(d,g,m)]<0;v!==o[a(d+1,g,m)]<0&&p(h[a(d,g-1,m-1)],h[a(d,g,m-1)],h[a(d,g,m)],h[a(d,g-1,m)],!v),v!==o[a(d,g+1,m)]<0&&p(h[a(d-1,g,m-1)],h[a(d-1,g,m)],h[a(d,g,m)],h[a(d,g,m-1)],!v),v!==o[a(d,g,m+1)]<0&&p(h[a(d-1,g-1,m)],h[a(d,g-1,m)],h[a(d,g,m)],h[a(d-1,g,m)],!v)}let x=new Vt;return x.setAttribute("position",new Mt(l,3)),x.setAttribute("normal",new Mt(u,3)),x.setAttribute("color",new Mt(c,3)),x.setIndex(f),x}var pr=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:a,layers:o=0}={}){let h=t.attributes.position,l=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:h.count},(f,p)=>p);for(let f of[].concat(e))for(let p=0;p<=o;p++){let x=this.p.length/3,m=o?p/o:0;for(let v=0;v<h.count;v++){let _=h.getX(v),y=h.getY(v),w=h.getZ(v),E=l.getX(v),A=l.getY(v),R=l.getZ(v),b=a&&p?a(_,y,w)*m:0;this.p.push(_+E*b,y+(A-.25*m)*b,w+(R-.9*m)*b),this.n.push(E,A,R),this.c.push(...n?n(_,y,w,E,A,R):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,m);let S=s?.(_,y,w);S?(this.b.push(S[0],S[1],0,0),this.w.push(1-S[2],S[2],0,0)):(this.b.push(f,0,0,0),this.w.push(1,0,0,0))}let g=p?p%(o>6?3:2)?2:1:0,d=this.i[g];if(p&&a)for(let v=0;v<u.length;v+=3)a(h.getX(u[v]),h.getY(u[v]),h.getZ(u[v]))>.002&&d.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)d.push(x+v)}return this}done(){let t=new Vt,e=(a,o)=>new Mt(a,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new ns(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(a=>a.length);return t.userData.coats=[i,i+n,i+n+s],t}};function gi(r,t,e=1,i=9){let n=[],s=[],a=[],o=i>8?10:4,h=p=>{let x=nt(p)*(t.length-1),m=Math.min(t.length-2,x|0),g=x-m;return tt(t[m],t[m+1],g*g*(3-2*g))},l=(p,x,m)=>{for(let g=0;g<=i;g++){let d=g/i*dt;n.push(Math.cos(d)*x,Math.sin(d)*x*e,p),s.push(Math.cos(d),Math.sin(d)/e,m)}};for(let p of[1,.7,.35])l(-t[0]*p*.95,t[0]*Math.sqrt(1-(p*.98)**2),-p*1.6);for(let p=0;p<=o;p++)l(r*p/o,h(p/o),(h(p/o-.05)-h(p/o+.05))/(r*.1));let c=t[t.length-1];for(let p of[.35,.7,1])l(r+c*p*.95,c*Math.sqrt(1-(p*.98)**2),p*1.6);let u=o+7;for(let p=0;p<u-1;p++)for(let x=0;x<i;x++){let m=p*(i+1)+x,g=m+i+1;a.push(m,m+1,g,m+1,g+1,g)}let f=new Vt;return f.setAttribute("position",new Mt(n,3)),f.setAttribute("normal",new Mt(s,3)),f.setIndex(a),f.normalizeNormals(),f}function mr(r,t,e,i){let n=[];for(let[s,a,o=0]of r){let h=gi(a,[t*1.15,t,t*.8,t*i],.8,6);h.rotateX(.05),h.rotateY(s),h.translate(Math.sin(s)*o,0,o),n.push(h)}if(e){let s=[],a=[],o=[];for(let l=0;l<r.length-1;l++){let[c,u]=r[l],[f,p]=r[l+1],x=s.length/3,m=(c+f)/2,g=Math.min(u,p)*e*.82;for(let d of[.002,-.002])for(let[v,_]of[[0,0],[c,u*e],[m,g],[f,p*e]])s.push(Math.sin(v)*_,d,Math.cos(v)*_),a.push(0,Math.sign(d),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let h=new Vt;h.setAttribute("position",new Mt(s,3)),h.setAttribute("normal",new Mt(a,3)),h.setIndex(o),n.push(h)}return n}function Th(r,t,e,i,n){let s=new Yi(r,18,14),a=s.attributes.normal,o=new Float32Array(a.count*3);for(let h=0;h<a.count;h++)o[h*3]=a.getX(h)*e*.5+.5,o[h*3+1]=a.getY(h)*.5+.5,o[h*3+2]=a.getZ(h)*.5+.5;return s.setAttribute("color",new ee(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var ef=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,ra={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:ef},nf=.275,sf=.28,rf=.145,af=.115,of=.13;function p1(){let r=new pr,t=Ue([0,-.004,.05],[.118,.092,.165],-.05),e=Ue([0,-.008,.22],[.142,.1,.155]),i=Ue([0,.018,.345],[.132,.07,.135],.1),n=Ue([0,.012,.438],[.078,.046,.066],.16),s=Ue([0,-.022,.36],[.118,.046,.125]),a=Ki(_=>Ue([_*.086,.068,.342],[.0505,.0465,.053])),o=Ki(_=>Ue([_*.07,-.005,-.03],[.062,.06,.085])),h=(_,y,w)=>{let E=Se(t(_,y,w),e(_,y,w),.09);E=Se(E,i(_,y,w),.06),E=Se(E,n(_,y,w),.05),E=Se(E,s(_,y,w),.035);for(let R of a)E=Se(E,R(_,y,w),.022);for(let R of o)E=Se(E,R(_,y,w),.04);let A=Math.abs(_);return E-=.0055*Math.exp(-(((A-.098-.02*Math.sin(w*9))/.011)**2))*k(.02,.05,y)*k(-.06,0,w)*k(.3,.26,w),E+=.006*Math.exp(-(((y+.006-.02*k(.42,.27,w))/.006)**2))*k(.24,.29,w),E-=.004*Math.exp(-(((Math.hypot(A-.132,y-.016,w-.262)-.02)/.006)**2)),E+Gt(_*34,w*34+y*20)*.0016},l=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],f=[.62,.52,.32],p=[.36,.1,.016],x=(_,y,w)=>{let E=Math.abs(_),A=Gt(_*30+7,w*30+y*22),R=.098+.02*Math.sin(w*9),b=Pi(l,c,nt(.35+A*.45+Gt(_*9,w*9)*.4));b=Pi(b,p,k(R-.004,R+.018,E)*k(.3,.26,w)*k(.085,.06,y)),b=Pi(b,[.72,.4,.09],Math.exp(-(((E-R)/.01)**2))*k(.02,.045,y)*k(-.06,0,w)*k(.3,.27,w));let S=k(0,-.045,y+A*.012);b=Pi(b,f,S),b=Pi(b,[.3,.16,.06],S*k(.25,.5,Gt(_*26,w*26))*.5);let M=-.006+.02*k(.42,.27,w),I=Math.exp(-(((y-M-.036+.05*k(.32,.2,w))/.02)**2))*k(.17,.21,w)*k(.47,.44,w)*k(.06,.085,E+k(.38,.45,w)*.05);return b=Pi(b,u,I*.92),b=Pi(b,[.74,.6,.33],Math.exp(-(((y-M-.011)/.008)**2))*k(.2,.25,w)),b=Pi(b,u,Math.exp(-(((y-M)/.0045)**2))*k(.25,.3,w)),Math.hypot(E-.132,y-.016,w-.262)<.019&&(b=[.33,.13,.035]),Math.hypot(E-.03,y-.042,w-.478)<.009&&(b=[.015,.006,.003]),b};r.add(Eh(h,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(_,y,w)=>{let E=k(0,-.05,y)*k(.16,.25,w)*k(.46,.38,w)*k(.13,.06,Math.abs(_));return E>.01?[0,1,E]:null}}),Ki(_=>r.add(Th(.0405,[.0985,.0735,.354],_,1.02,.22),2,1));let m=(_,y,w,E,A)=>Pi(Pi(l,c,.5+.5*Gt(w*30,_*40)),f,k(-.1,-.75,A)),g=()=>[.6,.3,.07],d=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];r.add(gi(nf,[.056,.072,.066,.034],.9,12),[3,10],2,{color:m}),r.add(gi(sf,[.032,.05,.043,.021],.92,11),[4,11],2,{color:m}),r.add(gi(rf,[.021,.0185,.017],.85),[5,12],2,{color:m});for(let _ of mr(d,.0082,.74,1.15))r.add(_,[6,13],3,{color:g});r.add(gi(af,[.036,.038,.025],1,10),[7,14],2,{color:m}),r.add(gi(of,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:m});for(let _ of mr(v,.0085,0,1.3))r.add(_,[9,16],3,{color:g});return r.done()}var m1=()=>ue(new ce({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...ra,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),Sc=.115,Ec=.125,Tc=.085,Ac=.1,Qd={chest:[0,.185,-.02],head:[0,.2,.2]};function g1(){let r=new pr,t=Ue([0,.185,-.19],[.128,.137,.205],.05),e=Ue([0,.172,.06],[.1,.108,.19],-.05),i=Gn([0,.185,.12],[0,.2,.26],.085,.07),n=Ue([0,.206,.285],[.073,.07,.11],.12),s=Gn([0,.194,.33],[0,.172,.452],.05,.0225),a=Ki(d=>Ue([d*.034,.172,.345],[.036,.034,.06])),o=Ki(d=>Ue([d*.045,.232,.305],[.024,.02,.035])),h=Ue([0,.215,-.09],[.095,.098,.2]),l=(d,v,_)=>{let y=Se(t(d,v,_),e(d,v,_),.1);y=Se(y,h(d,v,_),.06),y=Se(y,i(d,v,_),.05),y=Se(y,n(d,v,_),.04),y=Se(y,s(d,v,_),.035);for(let w of a)y=Se(y,w(d,v,_),.02);for(let w of o)y=Se(y,w(d,v,_),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*k(.36,.4,_),y+Gt(d*30,_*24+v*26)*.0022},c=(d,v,_,y)=>{let w=Gt(d*34,_*22+v*30),E=k(.08,0,Math.abs(d))*k(.24,.3,v);return Pi(Pi([.27,.148,.068],[.12,.06,.027],nt(E*.75+.22+w*.3)),[.52,.42,.3],y)},u=(d,v,_)=>_>.462&&v>.158?[.85,.34,.29]:_>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(d)-.052,v-.222,_-.33)<.021?[.03,.014,.008]:c(d,v,_,Math.max(k(.13,.075,v),k(.17,.15,v)*k(.28,.34,_))),f=(d,v,_)=>_>.452?0:tt(.031,.0075,k(.13,.37,_))*(1-.3*k(.12,.07,v))*(Math.hypot(Math.abs(d)-.054,v-.222,_-.332)<.025?0:1),p=(d,v,_)=>_<.1?[0,1,k(-.14,.06,_)]:[1,2,k(.12,.25,_)];r.add(Eh(l,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:p,fur:f,layers:9}),Ki(d=>r.add(Th(.0225,[.0545,.224,.332],d,1.15,.2),2,1)),Ki(d=>{let v=[],_=[],y=[],w=[];for(let b of[1,-1]){let S=v.length/3;for(let M=0;M<=8;M++)for(let I=0;I<14;I++){let L=M/8,U=I/14*dt,C=Math.cos(U)*L*.043,P=Math.sin(U)*L*.053+.042,O=.03*L*L*(1+.3*Math.cos(U));if(v.push(C,P,O+b*.0015),_.push(-Math.cos(U)*L*.9*b,-Math.sin(U)*L*.9*b,b),w.push(...Pi([.4,.165,.125],[.17,.082,.05],(b<0?.75:0)+.25*k(.75,1,L))),M<8){let N=S+M*14+I,V=S+M*14+(I+1)%14;b>0?y.push(N,N+14,V,V,N+14,V+14):y.push(N,V,N+14,V,V+14,N+14)}}}let R=new Vt;R.setAttribute("position",new Mt(v,3)),R.setAttribute("normal",new Mt(_,3)),R.setAttribute("color",new Mt(w,3)),R.setIndex(y),R.normalizeNormals(),R.rotateX(-.32),R.rotateZ(-d*.42),R.rotateY(d*.72),R.translate(d*.046,.245,.232),r.add(R,3,2)}),Ki(d=>{for(let v=0;v<9;v++){let _=v%3,y=.1+.05*(v*7%5)/4,w=.55+v%4*.24,E=(_-1)*.3,A=[],R=[],b=[];for(let M=0;M<=6;M++){let I=M/6,L=y*I,U=d*(.022+Math.sin(w)*L),C=.176+_*.008+Math.sin(E)*L-I*I*.022,P=.43-_*.008-v*.002+Math.cos(w)*L*.5-I*I*.03,O=tt(.0014,4e-4,I);if(A.push(U,C+O,P,U,C-O,P),R.push(0,1,0,0,1,0),M<6){let N=M*2;b.push(N,N+1,N+2,N+1,N+3,N+2,N,N+2,N+1,N+1,N+2,N+3)}}let S=new Vt;S.setAttribute("position",new Mt(A,3)),S.setAttribute("normal",new Mt(R,3)),S.setIndex(b),r.add(S,2,3,{color:()=>[.5,.44,.36]})}});let x=(d,v,_,y,w)=>c(d+.3,.19,_,k(-.1,-.8,w)*.6),m=(d,v)=>(_,y,w)=>v*k(d*1.12,d*.55,w),g=()=>[.47,.215,.165];r.add(gi(Sc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:m(Sc*1.4,.022),layers:6}),r.add(gi(Ec,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:m(Ec,.011),layers:4}),r.add(gi(Tc,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:m(Tc*1.4,.016),layers:5}),r.add(gi(Ac,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:m(Ac,.009),layers:4}),r.add(gi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:g});for(let d of mr([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))d.translate(0,-.001,.066),r.add(d,[6,12],2,{color:g});r.add(gi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:g});for(let d of mr([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))d.translate(0,-.001,.02),r.add(d,[9,15],2,{color:g});return r.done()}var x1=()=>ue(new ce({vertexColors:!0,roughness:.8}),{tag:"rat",...ra,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),v1=()=>ue(new ce({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:ef.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),wc={},vs=()=>new H,Bi=vs(),fr=vs(),xs=vs(),hf=new H(0,1,0),Zi=vs(),lf=vs(),y1=r=>wc[r]||(wc[r]=r==="frog"?{g:p1(),m:m1(),bones:17}:{g:g1(),m:x1(),bones:16,tail:v1()}),bh=class{constructor(t){let e=this.kit=y1(t);this.root=new Te,this.bones=Array.from({length:e.bones},()=>{let a=new zn;return a.matrixAutoUpdate=!1,this.root.add(a),a});let i=this.mesh=new ss(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new ni(new H(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=a=>e.g.setDrawRange(0,n[a]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(a,o,h)=>{let l=i.matrixWorld.elements,c=Math.hypot(h.position.x-l[12],h.position.y-l[13],h.position.z-l[14])*Math.tan((h.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new rs(this.bones,this.bones.map(()=>new qt)),i.bind(this.skeleton,new qt)}lay(t,e,i,n=hf){xs.subVectors(i,e).normalize(),Bi.crossVectors(n,xs),Bi.lengthSq()<1e-6&&Bi.set(1,0,0),Bi.normalize(),fr.crossVectors(xs,Bi),this.bones[t].matrix.makeBasis(Bi,fr,xs).setPosition(e)}reach(t,e,i,n,s,a,o=lf){Zi.subVectors(i,e);let h=Zi.length(),l=(n+s)*.995;h>l&&(i.copy(e).addScaledVector(Zi,l/h),h=l),Zi.normalize();let c=nt((n*n+h*h-s*s)/(2*n*h),-1,1),u=Bi.copy(a).addScaledVector(Zi,-a.dot(Zi)).normalize();o.copy(e).addScaledVector(Zi,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},tf={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},wh=class extends bh{constructor(){super("frog"),this.m=new qt,this.j=Array.from({length:6},vs)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:a=0}){let o=t==null?0:k(0,.13,t)*(1-k(.62,.97,t)),h=t==null?0:k(.42,.75,t),l=t==null?0:k(0,.15,t)*(1-k(.9,1,t)),c=tt(.47-e*.2,.08,o),u=tt(.122-e*.03,.16,o),f=this.m.makeRotationX(-c);f.setPosition(0,u,-.17);let[p,x,m,g,d,v]=this.j,_=new qt().makeRotationY(s);this.bones[0].matrix.copy(f).multiply(_),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(_.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(_.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let w=y>0?3:10,E=(R,b)=>{let S=tf.sit[R],M=tf.out[R];return b.set(y*tt(S[0],M[0],o),tt(S[1],M[1],o)-(o?0:u-.122),tt(S[2],M[2],o))};p.set(y*.062,-.012,0).applyMatrix4(f);let A=(R,b,S,M)=>{E(b,R),R.x+=y*.062,R.y+=tt(.122,u,o),R.z-=.17,Zi.subVectors(R,S).normalize(),R.copy(S).addScaledVector(Zi,M)};A(x,0,p,nf),A(m,1,x,sf),o||(m.y=Math.max(m.y,.03)),A(g,2,m,rf),o||(g.y=.014),A(d,3,g,.2),o||(d.y=.01),this.lay(w,p,x),this.lay(w+1,x,m),this.lay(w+2,m,g),this.lay(w+3,g,d),p.set(y*.098,-.045,.225).applyMatrix4(f),x.set(y*(.168+.01*a*y),.018,.125),m.set(p.x+y*.035,p.y-.075,p.z-.17),g.set(p.x+y*.03,p.y-.13,p.z+.16),m.lerp(g,h),x.lerp(m,l),v.set(y*.75,.1,-.8),this.reach(w+4,p,x,af,of,v),d.copy(x),d.x+=y*.03,d.z+=.1,l&&(Zi.subVectors(x,lf).normalize(),d.lerp(m.copy(x).addScaledVector(Zi,.1),l)),this.lay(w+6,x,d)}}},dr=22,wn=7,Sh=class extends bh{constructor(){super("rat"),this.j=Array.from({length:5},vs),this.hip=new qt,this.chest=new qt,this.head=new qt,this.t=new qt,this.e=new Si;let t=new Vt,e=[],i=[];for(let n=0;n<dr;n++)for(let s=0;s<=wn;s++)if(i.push(s/wn,n/(dr-1)),n<dr-1&&s<wn){let a=n*(wn+1)+s,o=a+wn+1;e.push(a,o,a+1,a+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new ee(new Float32Array(dr*(wn+1)*3),3));t.setAttribute("aRing",new Mt(i,2)),t.setIndex(e),this.tail=new Qt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,a){return t.makeRotationFromEuler(this.e.set(n,s,a,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:a,lookY:o,sniff:h,turn:l,breath:c}){let u=Math.sin(e)*n,f=this.t.identity().clone(),p=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,f.makeTranslation(0,p-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,Qd.chest,-s*.42-u*.3+c,l*.5,0),this.about(this.head,this.chest,Qd.head,s*.72+u*.16+h+a*.4,o+l*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,m,g,d,v]=this.j,_=R=>{let b=(R/dt%1+1)%1;return b<.5?[tt(.095,-.095,b*2),0,0]:[tt(-.095,.095,k(0,1,b*2-1)),Math.sin((b*2-1)*Math.PI)*tt(.035,.06,n),1]};for(let R of[1,-1]){let b=R>0?4:10,S=R>0?0:1,M=_(e+tt(S*Math.PI,S*.5,n)),I=_(e+tt((1-S)*Math.PI,2.7+S*.8,n));x.set(R*.078,.165,-.2).applyMatrix4(this.hip),m.set(R*.088,.034+M[1]*i,-.235+M[0]*i+s*.05),M[2]&&(m.y+=.02*i),v.set(R*.25,.25,1),this.reach(b,x,m,Sc,Ec,v),g.set(m.x+R*.012,.009+M[1]*i*.9,m.z+.1),M[2]&&(g.y-=M[1]*i*.5),this.lay(b+2,m,g),x.set(R*.062,.15,.115).applyMatrix4(this.chest),m.set(R*.06,.022+I[1]*i,.155+I[0]*i),d.set(R*.035,x.y-.055,x.z+.105),m.lerp(d,k(.12,.5,s)),a>.01&&(d.set(R*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+R*.5),.425).applyMatrix4(this.head),m.lerp(d,a)),v.set(R*.3,-.1,-1),this.reach(b+3,x,m,Tc,Ac,v),g.set(m.x,m.y-.015-.04*s,m.z+.05*(1-a*.6)),I[2]&&(g.y-=.035*i),this.lay(b+5,m,g)}let y=this.tail.geometry.attributes.position,w=this.tail.geometry.attributes.normal,E=m.set(0,.15,-.375).applyMatrix4(this.hip),A=(R,b)=>b.set(E.x+(Math.sin(R*5.2-t*1.3-e*.35)*.09*R-l*.5*R*R),tt(E.y,.022+.05*n*Math.sin(R*6-e),k(0,.34,R)),E.z-R*.74);for(let R=0;R<dr;R++){let b=R/(dr-1),S=tt(.0215,.0045,b**.8);A(b,g),A(Math.min(1,b+.03),d),A(Math.max(0,b-.03),x),xs.subVectors(d,x).normalize(),Bi.crossVectors(hf,xs).normalize(),fr.crossVectors(xs,Bi);for(let M=0;M<=wn;M++){let I=M/wn*dt,L=Math.cos(I),U=Math.sin(I),C=R*(wn+1)+M;w.setXYZ(C,Bi.x*L+fr.x*U,Bi.y*L+fr.y*U,Bi.z*L+fr.z*U),y.setXYZ(C,g.x+w.getX(C)*S,g.y+w.getY(C)*S,g.z+w.getZ(C)*S)}}y.needsUpdate=w.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var se=1.8,oa=9,ei=[2.24,1.18,.72,0,-.72,...Array.from({length:oa},(r,t)=>-.72-.275*(t+1))],ti=ei.length,gr=ti-1,Ic=ti,cf=ti+12,ha=.22,je=[0,-.075,1.2],Oi=se/1.12,qn=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],_1=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],M1=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],Ei=(r,t,e)=>{let i=0;for(;i<r.length-2&&t>r[i+1][0];)i++;let n=r[i],s=r[i+1],a=k(n[0],s[0],t)*.5+nt((t-n[0])/(s[0]-n[0]))*.5;return e.w=tt(n[1],s[1],a),e.t=tt(n[2],s[2],a),e.b=tt(n[3],s[3],a),e},uf=r=>.013*Math.sin((r-1.5)*13.5)*k(1.36,1.5,r)*k(2.2,2.08,r),pf=(r,t)=>{let e=[],i=r[0][0],n=r.at(-1)[0],s=Math.ceil((n-i)/.035);for(let a=0;a<=s;a++){let o=tt(i,n,a/s),h=Ei(r,o,{});t?h.t+=uf(o):h.b+=uf(o),e.push([o,h.w,h.t,h.b])}return e},Lc=(r,t)=>{let e={},i=r[0][0],n=r.at(-1)[0];return(s,a,o)=>{Ei(r,nt(o,i,n),e);let h=(e.t-e.b)/2,l=((Math.abs(s)/e.w)**t+(Math.abs(a-(e.t+e.b)/2)/h)**t)**(1/t),c=(l-1)*Math.min(e.w,h),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},Rh=pf(_1,0),Ch=pf(M1,1),b1=Lc(qn,2.25),Uc=Lc(Rh,2.7),zc=Lc(Ch,2.5),Ih=Math.cos(ha),Ph=Math.sin(ha),Fc=(r,t)=>{let e=r-je[1],i=t-je[2];return[Ih*e+Ph*i+je[1],-Ph*e+Ih*i+je[2]]},df=(r,t)=>{let e=r-je[1],i=t-je[2];return[Ih*e-Ph*i+je[1],Ph*e+Ih*i+je[2]]},w1=Ue([.128,.172,1.455],[.07,.058,.104]),S1=Ue([.128,.168,1.26],[.052,.036,.16]),E1=Gn([.118,.176,1.53],[.07,.092,1.86],.026,.012),T1=Ue([.046,.074,2.12],[.05,.036,.062]),A1=Ue([.198,-.11,1.225],[.092,.12,.2]),R1=Ue([.1,-.115,1.19],[.125,.15,.135]),C1=Ue([.31,-.07,.52],[.13,.16,.2]),I1=Ue([.245,-.05,-.6],[.15,.185,.27]);function Ve(r,t,e){let i=Math.abs(r),n=b1(r,t,e);if(e<1&&(e>.1?n=Se(n,C1(i,t,e),.09):e<-.1&&e>-1.2&&(n=Se(n,I1(i,t,e),.09)),e<.85))return n;let s=Se(Uc(r,t,e),w1(i,t,e),.03);s=Se(s,S1(i,t,e),.035),s=Se(s,E1(i,t,e),.03),s=Se(s,T1(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*k(1.18,1.23,e)*k(1.4,1.35,e)*k(.12,.17,i);let[a,o]=Fc(t,e),h=Se(zc(r,a,o),A1(i,a,o),.04),l=k(1.42,1.2,e);return s=Se(Se(s,h,.012+.05*l),R1(i,t,e),.05),Se(n,s,.09)}var ze={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},ke=(r,t,e)=>[tt(r[0],t[0],e),tt(r[1],t[1],e),tt(r[2],t[2],e)];function aa(r,t,e){let i=Math.abs(r),n=Ei(qn,nt(e,-3.2,1.2),{}),s=Gt(r*7+3,e*7+t*6),a=Gt(r*19,e*19+t*15),o=ke(ze.back,ze.flank,k(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),h=e<.9?k(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+Gt(e*3,i*5)*1.1)+s*.35)*k(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=ke(o,ze.dark,nt(h*.72+k(.35,.6,a)*.32)),e<1.12)return ke(o,ze.belly,k(-.42,-.82,t/Math.max(.03,-n.b)+a*.12)*(.55+.45*k(-2.6,-1,e)));let[l,c]=Fc(t,e),u=zc(r,l,c)<Uc(r,t,e);o=ke(ke(ze.back,ze.flank,.35+.3*Gt(r*26,e*20+t*24)),ze.dark,.18+.34*k(.05,.5,Gt(r*34+9,e*22+t*30)));let f=Ei(u?Ch:Rh,nt(u?c:e,1.1,2.2),{});u&&(o=ke(o,ze.belly,k(f.b+.03,f.b+.002,l+a*.01)*.62));let p=u?f.t-l:t-f.b;return e>1.2&&(o=ke(o,ke(ze.throat,ze.gum,k(1.33,1.6,e)),k(.034,.014,Math.abs(p))*k(f.w*.84,f.w*.76,i)*(u?1:k(2.2,2.14,e)))),i>.1&&(o=ke(o,ze.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*k(1.18,1.23,e)*k(1.4,1.35,e))),o}var ff=r=>{for(let t=1;t<ti-1;t++){let e=t<4?.15:.13;if(r>ei[t]+e)return[t-1,0,0];if(r>ei[t]-e)return[t-1,t,k(ei[t]+e,ei[t]-e,r)]}return[ti-2,0,0]};function*P1(r){let t=new pr,e=C=>tt(tt(.34,1,k(-7.2,-3.1,C)),.5,k(.55,1.5,C)),i=[],n=0;for(let C=0;C<5;C+=.01)i.push([C,n]),n+=e(C)*.01;n=0;for(let C=0;C>-9;C-=.01)C&&i.unshift([C,n]),n-=e(C)*.01;let s=C=>{let P=nt((C-i[0][0])/.01,0,i.length-1.001),O=P|0;return tt(i[O][1],i[O+1][1],P-O)},a=C=>i.find(P=>P[1]>C)[0],h=yield*Rc((C,P,O)=>{let N=e(O);return Ve(C*N,P*N,s(O))/N},(C,P,O)=>{let N=e(O);return aa(C*N,P*N,s(O))},[-.66,-.86,a(-3.3)],[.66,.52,a(2.32)],.05),l=h.attributes.position,c=h.attributes.normal,u=new H,f=[];for(let C=0;C<l.count;C++){C&255||(yield);let P=l.getZ(C),O=e(P),N=l.getX(C)*O,V=l.getY(C)*O,j=s(P),ot=.008;l.setXYZ(C,N,V,j),u.set(Ve(N+ot,V,j)-Ve(N-ot,V,j),Ve(N,V+ot,j)-Ve(N,V-ot,j),Ve(N,V,j+ot)-Ve(N,V,j-ot)).normalize(),c.setXYZ(C,u.x,u.y,u.z)}let p=(C,P,O)=>{if(O<1.12)return 0;let[N,V]=Fc(P,O);return zc(C,N,V)<Uc(C,P,O)+.01*k(1.3,1.2,O)?k(1.13,1.3,O):0};yield,t.add(h,0,0,{weigh:(C,P,O)=>{let N=p(C,P,O);return N?[0,gr,N]:ff(O)}});let x=(C,P,O,N,V,j,ot,B)=>{let $=[],st=[],ht=r?10:8,G=(J,lt,pt)=>$.push(C+(J*Math.cos(ot)+lt*Math.sin(ot)),P+(lt*Math.cos(ot)-J*Math.sin(ot)),O+pt);for(let[J,lt,pt]of[[0,1,-.35],[1,.78,.42]])for(let F=0;F<ht;F++){let Dt=F/ht*dt,Tt=re=>Math.sign(re)*Math.abs(re)**(B>.4?1:.62),St=Tt(Math.cos(Dt)),xt=Tt(Math.sin(Dt));G(St*N*lt,j*pt*(J?1-.35*Math.abs(St):1),xt*V*lt-(J?j*B*.5:0))}G(0,j*.86,V*.42-j*B*.55),G(0,j,-V*.3-j*B*.8);for(let J=0;J<ht;J++){let lt=(J+1)%ht;st.push(J,J+ht,lt,lt,J+ht,lt+ht);let pt=Math.sin((J+.5)/ht*dt)>0?2*ht:2*ht+1;st.push(J+ht,pt,lt+ht)}st.push(ht,2*ht+1,2*ht,ht+ht/2,2*ht,2*ht+1);let Z=new Vt;Z.setAttribute("position",new Mt($,3)),Z.setIndex(st),Z.computeVertexNormals();let K=ff(O),at=.85+.3*Math.random();t.add(Z,0,4,{color:(J,lt,pt)=>{let F=nt(((lt-P)*Math.cos(ot)+(J-C)*Math.sin(ot))/j);return ke(ke(aa(J,P,O),ze.dark,.3),ze.horn,F*F*F*.4).map(Dt=>Dt*at)},weigh:()=>K[2]?K:[K[0],K[0],0]})},m=(C,P)=>{let O=.4;for(let N=0;N<40&&Ve(C,O,P)>0;N++)O-=.012;return O},g=(C,P)=>Math.atan(-(m(C+.02,P)-m(C-.02,P))/.04);for(let C of[1,-1]){yield;for(let[P,O,N]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(C*P,m(P,O),O,N,.05,.034,g(C*P,O),.3);for(let P=0;P<14;P++){yield;let O=.66-P*.1,N=Ei(qn,O,{}),V=N.w/.465;for(let j=0;j<4;j++){if(j===3&&(P<2||P>9))continue;let ot=C*(.052+j*.104)*V;x(ot,m(ot,O),O,.05*V,.05,.04-j*.004,g(ot,O),.25)}}for(let P=0;P<11;P++){yield;let O=-.76-P*.092,N=Ei(qn,O,{}),V=C*tt(.125,.022,k(-.7,-1.7,O));if(x(V,m(V,O),O,.03,.052,tt(.05,.135,P/10),g(V,O)*.6,.5),P<7){let j=C*N.w*.3*(1-P*.1);P<4&&x(j*.55,m(j*.55,O),O,.03,.05,.024,0,.3)}}}for(let C=0;C<16;C++){let P=-1.79-C*.089;x(0,m(0,P),P,.017+.012*k(-3,-1.7,P),.054,.15*k(-3.6,-2.2,P)+.012,0,.55)}let d=(C,P,O,N=9)=>{let V=[],j=[];for(let $=0;$<=6;$++){let st=$/6,ht=P*Math.sqrt(1-st)*(1-.18*st)*($===6?0:1);for(let G=0;G<=N;G++){let Z=G/N*dt;V.push(Math.cos(Z)*ht,C*st,Math.sin(Z)*ht+O*C*st*st)}}for(let $=0;$<6;$++)for(let st=0;st<N;st++){let ht=$*(N+1)+st,G=ht+N+1;j.push(ht,G,ht+1,ht+1,G,G+1)}let B=new Vt;return B.setAttribute("position",new Mt(V,3)),B.setIndex(j),B.computeVertexNormals(),B},v=C=>{let P=C?Ch:Rh,O=2.105,N=1.33,V=O-N,j=C?.085:.125,ot=.82,B=C?2.5:2.7,$=1-(1-ot**B)**(1/B),st=Ei(P,O,{}).w*ot,ht=V+.2;return G=>{let Z=G*ht,K={},at,J;if(Z<V)J=N+Z,at=Ei(P,J,K).w*ot;else{let pt=(Z-V)/.2*Math.PI/2;at=st*Math.cos(pt),J=O+j*Math.sin(pt)}Ei(P,J,K);let lt=$*(K.t-K.b)/2+(C?.001:.003);return[at,C?K.t-lt:K.b+lt,J]}},_=(C,P)=>{for(let O=0;O<4;O++){let[N,V,j]=C,ot=Ve(N,V,j),B=.006,$=Ve(N+B,V,j)-Ve(N-B,V,j),st=Ve(N,V+B,j)-Ve(N,V-B,j),ht=Ve(N,V,j+B)-Ve(N,V,j-B),G=Math.hypot($,st,ht)||1,Z=nt(P-ot,-.02,.02)/G;C=[N+$*Z,V+st*Z,j+ht*Z]}return C},y=(C,[P,O,N])=>{if(!C)return[P,O,N];let[V,j]=df(O,N);return[P,V,j]},w=17,E=(C,P)=>(C+(P?.98:.55))/(w+.1),A=(C,P)=>P?[12,13].includes(C)?1.08:[4,5].includes(C)?1.2:.72+.26*Math.abs(Math.sin(C*2.7)):[3,4].includes(C)?1.3:[8,9].includes(C)?1.6:C===13?1.35:.74+.28*Math.abs(Math.sin(C*2.3));for(let C of[!1,!0]){yield;let P=v(C),O=70,N=6,V=[],j=[],ot=[];for(let at=0;at<=2*O;at++){at&3||(yield);let J=at<=O?at/O:2-at/O,lt=at<=O?1:-1,[pt,F,Dt]=P(J),[Tt,,St]=P(Math.min(1,J+.004)),[xt,,re]=P(Math.max(0,J-.004)),bt=St-re,Ot=xt-Tt,de=Math.hypot(bt,Ot)||1;bt/=de,Ot/=de;let Lt=0;for(let T=0;T<w;T++)Lt=Math.max(Lt,Math.exp(-(((J-E(T,C))/.017)**2))*A(T,C));let z=k(-.02,.1,J);for(let T=0;T<=N;T++){let q=T/N*dt,Q=Math.cos(q)*.017,ct=Math.sin(q)*.021,rt=k(-.15,-.8,Math.cos(q)),Ut=_(y(C,[lt*(pt+bt*Q),F+ct,Dt+Ot*Q]),-.004+(.012+.005*Lt)*z*k(-.35,.75,Math.cos(q-(C?.6:-.6))));V.push(...Ut),ot.push(...ke(ke(aa(...Ut),ke(ze.flank,ze.dark,.4),.6),ze.gum,rt))}}for(let at=0;at<2*O;at++)for(let J=0;J<N;J++){let lt=at*(N+1)+J,pt=lt+N+1;j.push(...C?[lt,lt+1,pt,lt+1,pt+1,pt]:[lt,lt+1,pt,lt+1,pt+1,pt])}let B=new Vt;B.setAttribute("position",new Mt(V,3)),B.setAttribute("color",new Mt(ot,3)),B.setIndex(j),B.computeVertexNormals();{let at=B.attributes.normal,J=new H,lt=new H,pt=.01;for(let F=0;F<at.count;F++){let[Dt,Tt,St]=[V[F*3],V[F*3+1],V[F*3+2]];J.set(Ve(Dt+pt,Tt,St)-Ve(Dt-pt,Tt,St),Ve(Dt,Tt+pt,St)-Ve(Dt,Tt-pt,St),Ve(Dt,Tt,St+pt)-Ve(Dt,Tt,St-pt)).normalize(),lt.fromBufferAttribute(at,F),J.addScaledVector(lt,.7*nt(J.dot(lt)*2)).normalize(),at.setXYZ(F,J.x,J.y,J.z)}}t.add(B,C?gr:0,0);for(let at of[1,-1])for(let J=0;J<w;J++){let lt=E(J,C);if(lt>.985)continue;let[pt,F,Dt]=P(lt),[Tt,,St]=P(Math.min(1,lt+.01)),xt=St-Dt,re=pt-Tt,bt=Math.atan2(at*xt,re),Ot=A(J,C),de=.047*Ot+.01,Lt=d(de,.0118*Math.sqrt(Ot),C?.1:-.16);C?Lt.rotateX(-.06):(Lt.rotateX(Math.PI),Lt.rotateX(-.2)),Lt.rotateY(bt),Lt.translate(at*pt,F+(C?.002:-.002),Dt),C&&(Lt.translate(0,-je[1],-je[2]),Lt.rotateX(ha),Lt.translate(...je));let[z,T,q]=y(C,[at*pt,F,Dt]);t.add(Lt,C?gr:0,3,{color:(Q,ct,rt)=>ke([.3,.17,.055],[.7,.6,.38],k(.012,.04,Math.hypot(Q-z,ct-T,rt-q)))})}let $=12,st=22,ht=[],G=[],Z=[];for(let at=0;at<=st;at++)for(let J=0;J<=$;J++){let lt=J/$*2-1,pt=tt(1.27,C?2.165:2.205,at/st),F=Ei(C?Ch:Rh,pt,{}).w*.82*Math.sqrt(1-.75*k(2.08,2.24,pt)),Dt=lt*F,Tt=C?df(-.03,pt)[1]:pt,St=je[1]+.02-Math.tan(ha/2)*(Tt-je[2]);for(let Lt=0;Lt<90&&Ve(Dt,St,Tt)>-.001;Lt++)St+=C?-.004:.004;let xt=Math.abs(lt),re=C?k(.7,.48,xt+.5*k(1.8,1.98,pt))*k(1.24,1.42,pt):0,bt=C?0:.003*Math.sin(pt*95+xt*2.5)*k(.8,.4,xt),Ot=C?re*(.03-.01*xt*xt-.007*Math.exp(-((lt/.07)**2))):0;ht.push(Dt,St+(C?.005+Ot:-.005+bt),Tt);let de=C?ke(ze.gum,ze.tongue,re):ke(ze.gum,[.5,.23,.13],k(.5,.1,xt));de=ke(de,[.36,.12,.07],C?.75*Math.exp(-(((xt+.5*k(1.8,1.98,pt)-.62)/.07)**2))*k(1.3,1.45,pt):.5*k(.4,1,Math.sin(pt*95+xt*2.5))*k(.8,.4,xt)),G.push(...ke(ze.throat,de,k(1.33,1.64,pt)))}for(let at=0;at<st;at++)for(let J=0;J<$;J++){let lt=at*($+1)+J,pt=lt+$+1;Z.push(...C?[lt,pt,lt+1,lt+1,pt,pt+1]:[lt,lt+1,pt,lt+1,pt+1,pt])}let K=new Vt;K.setAttribute("position",new Mt(ht,3)),K.setAttribute("color",new Mt(G,3)),K.setIndex(Z),K.computeVertexNormals(),t.add(K,0,6,{weigh:(at,J,lt)=>C?[0,gr,k(1.13,1.3,lt)]:null})}let R=[.158,.184,1.47],b=.043;for(let C of[1,-1]){yield,t.add(Th(b,R,C,1.16,.12),0,1);let P=[],O=[],N=[],V=r?56:24,j=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[K,at,J]of j)for(let lt=0;lt<=V;lt++){let pt=lt/V*dt,F=Math.cos(pt),Dt=Math.sin(pt),Tt=1/Math.hypot(F/1.02,Dt/(Dt>0?.46:.56)),St=Tt+K,xt=b*at*(K?1+.1*Math.max(0,Dt):1);P.push(Math.cos(pt)*Math.sin(St)*xt,Math.sin(pt)*Math.sin(St)*xt,Math.cos(St)*xt),O.push(...ke(aa(C*.13,.16+.02*Dt,1.5+.05*F),ze.dark,J))}for(let K=0;K<j.length-1;K++)for(let at=0;at<V;at++){let J=K*(V+1)+at,lt=J+V+1;N.push(J,lt,J+1,J+1,lt,lt+1)}let ot=new Vt;ot.setAttribute("position",new Mt(P,3)),ot.setAttribute("color",new Mt(O,3)),ot.setIndex(N),ot.computeVertexNormals(),ot.rotateX(-.12),ot.rotateY(C*1.16),ot.translate(C*R[0],R[1],R[2]),t.add(ot,0,0);let B=_([C*.047,.13,2.112],0),$=_(B,.02),st=new H($[0]-B[0],$[1]-B[1],$[2]-B[2]).normalize(),ht=new H(Math.sin(C*.55),0,Math.cos(C*.55));ht.addScaledVector(st,-ht.dot(st)).normalize();let G=new H().crossVectors(st,ht),Z=(K,at,J,lt,pt)=>{let F=[],Dt=[],Tt=[],St=lt?5:16,xt=40;for(let bt=0;bt<=St;bt++)for(let Ot=0;Ot<=xt;Ot++){let de=Ot/xt*dt,Lt=tt(K,at,bt/St),z=Math.cos(de)*Lt*tt(.55,.92,k(.3,1,Lt))*.044+C*.006*Math.sin(de)**2*(1-Lt),T=Math.sin(de)*Lt*.046,q=_([0,1,2].map(Q=>B[Q]+G.getComponent(Q)*z+ht.getComponent(Q)*T),J(Lt));F.push(...q),Dt.push(...pt(q,Lt))}for(let bt=0;bt<St;bt++)for(let Ot=0;Ot<xt;Ot++){let de=bt*(xt+1)+Ot,Lt=de+xt+1;Tt.push(de,de+1,Lt,de+1,Lt+1,Lt)}let re=new Vt;re.setAttribute("position",new Mt(F,3)),re.setAttribute("color",new Mt(Dt,3)),re.setIndex(Tt),re.computeVertexNormals(),t.add(re,0,lt)};Z(.3,1,K=>.0085*k(.3,.46,K)*k(1,.46,K)+.0016-.004*k(.86,1,K),0,(K,at)=>ke([.006,.005,.003],aa(...K),k(.32,.47,at))),Z(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let S=(C,P,O,N,V)=>ke(ke(ze.back,ze.flank,.5+.5*Gt(C*20,O*14)),ze.belly,k(-.35,-.9,V)*.5),M=(C,P,O)=>{for(let[N,V]of C){let j=d(.066,P*.72,-.3,8);j.rotateX(Math.PI/2+.12),j.translate(0,P*.3,V-.008),j.rotateY(N),t.add(j,O,3,{color:()=>[.03,.025,.018]})}},I=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],L=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[C,P]of[[0,0],[1,0],[2,1],[3,1]]){yield;let O=Ic+C*3,[N,V,j,ot,B,$]=P?[[.145,.15,.118,.08],[.084,.082,.062,.044],Dc[0],Dc[1],L,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],Pc[0],Pc[1],I,.019];t.add(gi(j,N,.92,12),O,2,{color:S}),t.add(gi(ot,V,.92,11),O+1,2,{color:S}),t.add(gi(P?.13:.1,P?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),O+2,2.2,{color:S});for(let st of mr(B,$,P?1:.3,.9))t.add(st,O+2,2.2,{color:S});M(B,$,O+2)}yield;let U=t.done();return U.scale(se,se,se),U}var Pc=[.29,.27],Dc=[.36,.33],D1=(r,t,e)=>ue(new ce({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...ra,uniforms:{uDry:r,uBlink:t,uGore:e},fragmentHead:ra.fragmentHead+`
uniform float uDry, uGore; float cHide;
uniform float uBlink;
// One tiling: q in cells, how far centres wander, how square they are, and after how many rows it closes on itself.
float cTile(vec2 q, float wander, float square, float around, float brick, inout float seed) { vec2 i = floor(q); float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 n = i + vec2(x, y); float row = around > 0. ? mod(n.y, around) : n.y, h = aHash(vec3(n.x, row, 3.)); vec2 c = n + .5 + vec2(brick * (mod(row, 2.) - .5), 0.) + wander * (vec2(h, fract(h * 57.3)) - .5) - q; float d = mix(length(c), max(abs(c.x), abs(c.y)), square); if (d < a) { b = a; a = d; seed = h; } else if (d < b) b = d; }
  return smoothstep(-.02, .42, b - a); }
// Small and round on the flanks, square on the belly, blocks along the tail, cracked hide drawn over the bone of the head.
float cScales(vec3 p, out float seed) { seed = .5; float s2 = .5;
  if (vKind.x > 2.1) return cTile(vec2(p.z, p.x) * vec2(44., 40.), .3, .5, 0., .5, seed);
  if (vKind.x > 1.5) return cTile(vec2(p.z * 24., atan(p.y, p.x) / 6.28318 * 14.), .45, .35, 14., .5, seed);
  float low = smoothstep(.10, -.04, p.y), head = smoothstep(1.10 + .10 * low, 1.30 + .24 * low, p.z + .07 * (aNoise(p * 16.) - .5)), belly = smoothstep(-.13, -.21, p.y) * (1. - head), tail = smoothstep(-.80, -1.0, p.z) * (1. - belly), side = 1. - max(belly, tail), h = 0.; vec3 w = p + .045 * (vec3(aNoise(p * 9.), aNoise(p * 9. + 7.), aNoise(p * 9. + 19.)) - .5);
  if (head < 1.) { if (side > 0.) { h += side * cTile(vec2(w.z * 21., atan(w.x, w.y) * 7.6), .42, .1, 0., .5, s2); seed = s2; } if (belly > 0.) { h += belly * cTile(vec2(p.z, p.x) * 14., .08, .8, 0., .5, s2); seed = mix(seed, s2, belly); } if (tail > 0.) { h += tail * cTile(vec2(p.z * 11., p.y * 15.), .06, .85, 0., 0., s2); seed = mix(seed, s2, tail); } }
  if (head > 0.) { vec3 q = p * vec3(1., 1., .62) + .03 * aNoise(p * 14.); float c1 = abs(aNoise(q * 21.) - .5), c2 = abs(aNoise(q * 43. + 5.) - .5), c3 = abs(aNoise(q * 88. + 11.) - .5), jaw = smoothstep(-.07, -.13, p.y); float k = .30 * smoothstep(0., .08, c1) + .36 * mix(.8, smoothstep(0., .12, c2), aFine(80.)) + .34 * mix(.8, smoothstep(0., .16, c3), aFine(170.)); h = mix(h, k, head); seed = mix(seed, .30 + .5 * aNoise(p * 12.) , head); }
  return h; }`,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), slit = length(e.xy * vec2(3.6, .92)), vein = aNoise(vec3(atan(e.y, e.x) * 8., iris * 7., 4.)); vec3 gold = mix(vec3(.30, .19, .025), vec3(.10, .10, .014), vein) * (.6 + .6 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .50, slit)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .005), smoothstep(.80, .92, iris) + step(e.z, 0.)); float skinned = smoothstep(uBlink * 2.3 - 1.15, uBlink * 2.3 - 1.28, e.x) * step(.01, uBlink); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .15, .10) * (.8 + .4 * vein), skinned * .86); roughnessFactor = .05; cHide = 0.; }
    else if (vKind.x > 5.5) { float grain = aNoise(vRest * 150.), wet = aNoise(vRest * 24.); cHide = grain * .5 + wet * .5; diffuseColor.rgb *= .80 + .24 * grain + .18 * wet; float thread = smoothstep(.05, .0, abs(aNoise(vRest * vec3(34., 20., 13.)) - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, .52, .48), thread * .22); roughnessFactor = .24 + .22 * wet; }
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${se}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15*se).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),ys,Ah,Wn=()=>new H,Cc=new H(0,1,0),L1=[.27,.235,.12,0,-.02,...Array.from({length:oa},(r,t)=>-.03-.022*t)],U1=ei.map((r,t)=>t?-Ei(qn,Math.min(r,1.1),{}).b:.13),z1=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],_s=class r{static warm(t,e){if(ys)return!0;Ah||(Ah=P1(t));let i=performance.now()+e,n;do n=Ah.next();while(!n.done&&performance.now()<i);return n.done&&r.finish(n.value),n.done}static prepare(t){r.warm(t,1e9)}static finish(t){let e={value:0},i={value:0},n={value:0};ys={g:t,dry:e,blink:i,gore:n,m:D1(e,i,n)},Ah=null}constructor(t,e,i){this.scene=t,this.terrain=e,r.prepare(i),this.dry=ys.dry,this.blink=ys.blink,this.gore=ys.gore,this.lid=3,this.group=new Te,this.bones=Array.from({length:cf},()=>{let a=new zn;return a.matrixAutoUpdate=!1,this.group.add(a),a});let n=this.mesh=new ss(ys.g,ys.m);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.group.add(n);let s=Array.from({length:cf},(a,o)=>o<ti-1?new qt().makeTranslation(0,0,-ei[o+1]*se):new qt);s[gr].makeTranslation(-je[0]*se,-je[1]*se,-je[2]*se),this.skeleton=new rs(this.bones,s),n.bind(this.skeleton,new qt),this.group.visible=!1,t.add(this.group),this.p=ei.map(Wn),this.level=new Float32Array(ti).fill(-9),this.tail=new Float32Array(oa),this.yaws=new Float32Array(ti),this.lift=new Float32Array(ti),this.c=new Float32Array(ti*3),this.y=new Float32Array(ti),this.r=Float32Array.from(ei,(a,o)=>se*(o?tt(Ei(qn,Math.min(a,1.1),{}).w,.3,.15):.1)),this.rings=ti-1,this.w=Float32Array.from(ei,(a,o)=>se*(o?o<2?.27:Ei(qn,Math.min(a,1.1),{}).w+.02:.15)),this.h=Float32Array.from(ei,(a,o)=>{let h=Ei(qn,Math.min(a,1.1),{});return se*(o?o<2?.19:(h.t-h.b)/2+.02:.09)}),this.grip=null,this.press={x:0,y:0,z:0},this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([a,o],h)=>({i:h,side:a,hind:o,z:(o?-.62:.56)*se,out:(o?.6:.58)*se,at:Wn(),from:Wn(),to:Wn(),foot:Wn(),q:1,off:[0,.5,.56,.06][h],len:(o?Dc:Pc).map(l=>l*se)})),this.u=Array.from({length:8},Wn),this.m=new qt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose()}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}maw(t,e){let i=this.gape*.39;return e.set(0,je[1]*se-Math.sin(i)*t,(je[2]-ei[1])*se+Math.cos(i)*t).applyMatrix4(this.bones[0].matrix)}carry(t,e,i,n){this.x+=t,this.z+=i;let s=Math.min(1,n*4);for(let a=0;a<ti;a++){let o=this.p[a];o.x+=t,o.y+=e,o.z+=i,this.level[a]+=e*s,this.c[a*3]=o.x,this.c[a*3+1]=this.y[a]=o.y,this.c[a*3+2]=o.z}for(let a of this.bones){let o=a.matrix.elements;o[12]+=t,o[13]+=e,o[14]+=i}if(this.swim>.9)for(let a of this.legs)a.at.x+=t,a.at.z+=i}floor(t,e,i,n){let s=this.terrain,a=Math.sin(i),o=Math.cos(i),h=s.height(t-a*n,e+o*n),l=s.height(t+a*n,e-o*n),c=s.height(t,e);return this.leaning=(l-h)/(2*n),Math.max(c,(h+l)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),a=t.z+i;return e.set(this.x+s*a-n*t.out*-t.side,0,this.z+n*a+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*se,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=Xt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,a=Math.sin(this.cycle*dt)*k(.05,.5,n)*(1-s);this.flex=Et(this.flex,nt(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,h=s*(.045+.13*k(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-a*.11,o[2]=this.yaw+this.flex*.6+a*.11;let l=this.shake*Math.sin(i*24)*.3;o[1]=o[2]+this.look*.45-a*.1+l*.4-h*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-a*.06+l*.6;let c=o[3];for(let v=0;v<oa;v++){let _=n/(.275*se)*.8+1.5+s*1.2;this.tail[v]+=Xt(c-this.tail[v])*(1-Math.exp(-_*t)),this.tail[v]=Xt(c+nt(Xt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>h*(v+1)*.42*Math.sin(this.wave-v*.52)+a*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<oa;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=nt((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<ti;v++){let _=1.6+n/(.3*se);this.level[v]=tt(this.level[v],this.level[v-1],1-Math.exp(-_*t))}let f=this.goal>yt-.75*Oi?1:0;this.rise=Et(this.rise??f,f,2.5,t);let p=0,x=0;this.sway=Et(this.sway||0,this.stand,4,t);let m=(v,_)=>{let y=e[v],w=(v<5?.26:.1)*se,E=this.floor(y.x,y.z,_,w),A=E+(U1[v]-(v>1&&v<6?.022:0)+z1[v]*.2*this.sway+(v?0:.03+.1*this.nod))*se;(v===2||v===3||v===4)&&(p+=nt(this.leaning,-.5,.5)/3);let R=this.level[v]+L1[v]*se*this.rise+.012*Math.sin(i*1.15+v*.35)*s,b=A-R,S=.1*Oi;return v===3&&(x=R-A),y.y=b>S?A:b<-S?R:R+(b+S)**2/(4*S),y},g=this.x,d=this.z;e[3].set(g,0,d),m(3,this.yaw);for(let v=2;v>=0;v--){let _=(ei[v]-ei[v+1])*se,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*_,0,e[v+1].z+Math.sin(y)*_),m(v,y);let w=e[v].y-e[v+1].y,E=Math.sqrt(Math.max(_*_*.3,_*_-w*w));e[v].x=e[v+1].x+Math.cos(y)*E,e[v].z=e[v+1].z+Math.sin(y)*E}for(let v=4;v<ti;v++){let _=(ei[v-1]-ei[v])*se,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*_,0,e[v-1].z-Math.sin(y)*_),m(v,y);let w=e[v].y-e[v-1].y,E=Math.sqrt(Math.max(_*_*.3,_*_-w*w));e[v].x=e[v-1].x-Math.cos(y)*E,e[v].z=e[v-1].z-Math.sin(y)*E}for(let v=0;v<3;v++)for(let _=1;_<ti-1;_++){let y=(e[_-1].y+e[_+1].y)/2,w=(_<5?.035:.06)*Oi;if(e[_].y<y-w)e[_].y=y-w;else if(e[_].y>y+w){let E=(e[_].y-y-w)*.5;e[_-1].y+=E,e[_+1].y+=E}}this.swim=Et(this.swim,k(.03*Oi,.3*Oi,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=Et(this.roll,nt(p,-.35,.35)*(1-this.swim),6,t),this.dry.value=Et(this.dry.value,e[3].y>yt+.15?1:0,e[3].y>yt+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,a,o]=this.u;return o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),a.crossVectors(o,s),t.makeBasis(s,a,o)}lay(t){let e=this.p,i=this.u[4];for(let o=0;o<ti-1;o++){let h=-this.yaws[o],l=this.roll*(o===2||o===3?1:o===1||o===4?.6:o>4?Math.max(0,.5-(o-4)*.12):.15);i.set(Math.sin(h)*l*-1,1,Math.cos(h)*l*-1).normalize(),this.frame(this.bones[o].matrix,e[o+1],e[o],i).setPosition(e[o+1])}let n=this.m,s=this.bones[0].matrix;s.multiply(n.makeRotationX(-this.gape*.3)),this.bones[gr].matrix.copy(s).multiply(n.makeTranslation(0,je[1]*se,(je[2]-ei[1])*se)).multiply(n.makeRotationX(tt(-ha,.26,this.gape))),this.walk(t);let a=1+.014*Math.sin(this.t*1.15);for(let o of[2,3])this.bones[o].matrix.scale(i.set(a,1+(a-1)*.6,1));for(let o=0;o<ti;o++)this.c[o*3]=e[o].x,this.c[o*3+1]=this.y[o]=e[o].y,this.c[o*3+2]=e[o].z}walk(t){let e=this.terrain,i=.64,n=.8*se,s=this.speed<0?-1:1,a=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,h=this.swim;this.cycle+=a*t/n;let[l,c,u,f,p]=this.u,x=Math.cos(this.yaw),m=Math.sin(this.yaw),g=this.legs.reduce((d,v)=>d+(v.q<1),0);for(let d of this.legs){let v=(o+d.off)%1,_=(this.cycle+d.off)%1;this.home(d,d.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(d.at.x-d.to.x,d.at.z-d.to.z);if(h>.9?(this.home(d,d.at,0),d.q=1):d.q>=1&&(v<i&&_>=i&&y>.05||y>n*.95||a<.05&&y>.16*se&&!g)&&(d.q=0,d.from.copy(d.at),g++),d.q<1){d.q=Math.min(1,d.q+Math.max(a*t/n/(1-i),t*2));let C=k(0,1,d.q);d.at.lerpVectors(d.from,d.to,C),d.at.y=Math.max(tt(d.from.y,d.to.y,C)+Math.sin(d.q*Math.PI)*.13*se,e.height(d.at.x,d.at.z)+.045*se),d.q===1&&d.at.copy(d.to)}let w=this.bones[d.hind?3:2].matrix,E=ei[d.hind?4:3]*se,A=d.side;l.set(A*(d.hind?.255:.31)*se,-.09*se,(d.hind?-.6:.54)*se-E).applyMatrix4(w);let R=Math.sin(this.wave*.8+d.i*1.9)*.05*se;u.set(A*(d.hind?.42:.5)*se,(-.22+(d.hind?.02:0))*se+R,(d.hind?-1.1:.1)*se-E).applyMatrix4(w);let b=k(.05,.95,h);u.lerpVectors(d.at,u,b);let S=e.height(u.x,u.z)+.045*se;u.y<S&&(u.y=S),d.foot.copy(u),f.set(-m*-A*1+x*(d.hind?.75:-.8),(.08+.5*this.sway)*(1-b)+.1,x*-A*1+m*(d.hind?.75:-.8)),this.reach(Ic+d.i*3,l,u,d.len[0],d.len[1],f,c);let M=A*(d.hind?.42:.3),I=Math.cos(this.yaw-M),L=Math.sin(this.yaw-M),U=.18*se;p.set(u.x+I*U,0,u.z+L*U),p.y=tt(e.height(p.x,p.z)+.03*se,u.y,d.q<1?.3:0)-(d.q<1?Math.sin(d.q*Math.PI)*.07:0),b>0&&(f.subVectors(u,c).normalize().multiplyScalar(U).add(u),p.lerp(f,b)),this.frame(this.bones[Ic+d.i*3+2].matrix,u,p,Cc).setPosition(u)}}reach(t,e,i,n,s,a,o){let h=this.v0||(this.v0=Wn()),l=this.v1||(this.v1=Wn());h.subVectors(i,e);let c=h.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(h,u/c),c=u),h.normalize();let f=nt((n*n+c*c-s*s)/(2*n*c),-1,1);l.copy(a).addScaledVector(h,-a.dot(h)).normalize(),o.copy(e).addScaledVector(h,n*f).addScaledVector(l,n*Math.sqrt(1-f*f)),this.frame(this.bones[t].matrix,e,o,Cc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,Cc).setPosition(o)}};var Ms=3,la={uWound:{value:Array.from({length:Ms},()=>new ye)},uHurt:{value:Array.from({length:Ms},()=>new ye)}},gf=`
uniform vec4 uWound[${Ms}], uHurt[${Ms}]; float wUp, wGloss;
float wHash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
vec3 jWounds(vec3 skin, float around, float s) {
  wUp = 0.; wGloss = 0.;
  for (int n = 0; n < ${Ms}; n++) {
    vec4 w = uWound[n], h = uHurt[n]; if (w.z <= 0. || abs(s - w.x) > 1.15) continue; // h: open, clotted, healed, blood lying on the skin
    float z = s - w.x, x = (around - w.y) * w.z * 1.257, down = abs(around - 2.5) * w.z * 1.257, e = w.z / .45, hole = 0., torn = 0., red = 0., film = 0.; vec2 seed = vec2(w.x * 7.3, w.y * 3.1);
    for (int k = 0; k < 2; k++) {
      float side = k == 0 ? -1. : 1., row = z - side * (.235 + .05 * x * x) * e, step_ = .155 * e, c = floor(x / step_ + .5);
      for (int j = -1; j <= 1; j++) {
        float id = c + float(j), a = wHash(vec2(id, side * 5.) + seed), b = wHash(vec2(id * 1.7 + 3., side) + seed); if (abs(id * step_) > .62 * e || a < .2) continue;
        vec2 q = vec2(x - (id + (a - .5) * .7) * step_, row - (b - .5) * .13 * e); float big = mix(.011, .027, b * b) * e * (1. - .35 * smoothstep(.2, .62, abs(id * step_) / e)), drag = (.4 + 3.2 * a * a * a) * big * 1.8;
        q.y -= clamp(q.y, a > .5 ? 0. : -drag, a > .5 ? drag : 0.); q += (wNoise(vec2(x, z) * 46. / e + seed) - .5) * .016 * e; float d = length(q) / big;
        hole = max(hole, smoothstep(1., .62, d)); torn = max(torn, smoothstep(1.75, 1.05, d)); red = max(red, smoothstep(9., 1., d));
      }
      // What runs from each hole goes down the flank and thins out.
      if (abs(row) < .09 * e) for (int j = -4; j <= 4; j++) {
        float id = c + float(j), a = wHash(vec2(id, side * 5.) + seed); if (abs(id * step_) > .62 * e || a < .2) continue;
        float under = down - abs((id * step_) / (w.z * 1.257) + w.y - 2.5) * w.z * 1.257, len = (.10 + .44 * a) * e, thin = clamp(1. - under / len, 0., 1.), wob = (wNoise(vec2(under * 9., id * 4.) + seed) - .5) * .06 * e;
        film = max(film, smoothstep(.030 * e, .010 * e, abs(row + wob) / (.35 + .65 * thin)) * smoothstep(-.01, .03, under) * smoothstep(0., .3, thin));
      }
    }
    float grain = wNoise(vec2(x, z) * 22. + seed), fine = wNoise(vec2(x, z) * 75. + seed), smear = smoothstep(.42, .80, grain * .6 + red * .55) * smoothstep(1.05 * e, .3 * e, length(vec2(x * .8, z)));
    film = max(film * .95, smear) * h.w; float open = 1. - h.z; vec3 fresh = mix(vec3(.17, .003, .003), vec3(.055, .004, .003), h.y);
    skin = mix(skin, skin * vec3(.50, .34, .36) + vec3(.012, .0, .0), red * .85 * open); // bruised
    film = clamp(film, 0., 1.); skin = mix(skin * mix(vec3(1.), vec3(.55, .02, .02), min(1., film * 2.2)), mix(fresh, vec3(.10, .003, .003), fine) * (.7 + .5 * grain), smoothstep(.25, .95, film) * .95); // thin blood stains what is under it, thick blood hides it
    vec3 flesh = mix(vec3(.34, .060, .050), vec3(.13, .030, .022), h.y) * (.75 + .5 * fine); skin = mix(skin, flesh, clamp(torn - hole * .6, 0., 1.) * open * .92);
    skin = mix(skin, mix(vec3(.055, .003, .002), vec3(.035, .008, .004), h.y), hole * open);
    skin = mix(skin, vec3(.42, .46, .30) * (.8 + .3 * fine), torn * h.z * .55); // a pale scar where new scales have closed over
    wUp += ((torn - hole * 1.9) * .012 + film * .003) * mix(1., .25, h.z) * e; wGloss = max(wGloss, max(film, torn) * (1. - h.y) * open);
  }
  return skin;
}
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); return normalize(abs(det) * n + g); }`,Dh=72,Lh=46,Nc=26,F1=new H(0,1,0),mf=`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`,Uh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.water=i,this.list=[],this.group=new Te,t.add(this.group),this.o=new Ae;let n=new Xe(1,1),s=(h,l,c)=>{let u=new $e(h,c,l);return u.frustumCulled=!1,u.count=l,u.visible=!1,this.group.add(u),u};this.puffs=Array.from({length:Dh},()=>({life:0})),this.at=0;let a=n.clone();this.look=new si(new Float32Array(Dh*3),3).setUsage(di),a.setAttribute("aLook",this.look),this.haze=s(a,Dh,new Re({transparent:!0,depthWrite:!1,uniforms:{uTime:te.uTime},vertexShader:"attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 vP; varying vec3 vL; varying float vD, vY; ${mf}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vP * 1.5 + vL.y * 37.; float t = vL.z * .16; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float f = n2(p * 1.6 + w * 2.6) * .55 + n2(p * 3.7 + w * 3.4 - t) * .3 + n2(p * 8.1 + w * 2.) * .15;
          float a = smoothstep(.30, .74, f + (1. - r) * .30 - .06) * smoothstep(1., .25, r) * vL.x * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${yt.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.36, .012, .010), vec3(.13, .006, .008), clamp(f * 1.3 - .2 + a * .4, 0., 1.)) * mix(1., .62, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.haze.renderOrder=1.6;let o=new Xe(1,1);o.rotateX(-Math.PI/2),this.spotLook=new si(new Float32Array(Lh*2),2).setUsage(di),o.setAttribute("aSpot",this.spotLook),this.spots=Array.from({length:Lh},()=>({life:0})),this.spot=0,this.stain=s(o,Lh,ue(new ce({transparent:!0,depthWrite:!1,roughness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{tag:"stain",vertexHead:"attribute vec2 aSpot; varying vec2 vSpot, vP;",vertex:"vSpot = aSpot; vP = uv * 2. - 1.;",fragmentHead:`varying vec2 vSpot, vP; ${mf}`,color:"{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.20, .006, .004), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }"})),this.stain.receiveShadow=!0,this.stain.renderOrder=1,this.drops=Array.from({length:Nc},()=>({on:!1})),this.drop=0,this.fall=s(new Yi(1,7,5),Nc,new ce({color:5900294,roughness:.12}))}dispose(){this.scene.remove(this.group);for(let t of[this.haze,this.stain,this.fall])t.geometry.dispose(),t.material.dispose(),t.dispose();la.uWound.value.forEach(t=>t.set(0,0,0,0))}open(t,e,i,n){this.list.length===Ms&&this.list.shift();let s={s:t,around:2.5+e*.55,r:i,power:n,t:0,film:0,next:0};return this.list.push(s),s}puff(t,e,i,n,s,a,o=0,h=0,l=0){let c=this.puffs[this.at=(this.at+1)%Dh];Object.assign(c,{x:t,y:e,z:i,size:n,dense:s,life:a,t:0,vx:o,vy:h,vz:l,id:Math.random()})}mark(t,e,i){this.terrain.height(t,e)<yt+.02||Object.assign(this.spots[this.spot=(this.spot+1)%Lh],{x:t,z:e,size:i,life:70,t:0,id:Math.random()})}drip(t,e,i,n=0,s=0,a=0,o=.014+Math.random()*.012){Object.assign(this.drops[this.drop=(this.drop+1)%Nc],{x:t,y:e,z:i,vx:n,vy:s,vz:a,size:o,on:!0})}burst(t,e,i,n){let s=()=>(Math.random()-.5)*2;if(e<yt+.1)for(let a=0;a<15;a++)this.puff(t+s()*n*.9,Math.min(yt-.12,e+s()*n*.8),i+s()*n*.9,.16+Math.random()*.2,.5+Math.random()*.25,6+Math.random()*4,s()*.5,s()*.22,s()*.5);if(e>yt-n*.6)for(let a=0;a<9;a++)this.drip(t+s()*n*.6,e+n*.5,i+s()*n*.6,s()*1.5,.5+Math.random()*1.3,s()*1.5)}update(t,e){let i=e.c,n=e.s,s=e.r,a=e.rings,o=la.uWound.value,h=la.uHurt.value;for(let m=0;m<Ms;m++){let g=this.list[m];if(!g){o[m].z=0;continue}g.t+=t;let d=1;for(;d<a-1&&n[d]<g.s;)d++;let v=(d-1)*3,_=d*3,y=(d+1)*3,w=i[_+1],E=w<yt-s[d]*.2,A=k(26,5,g.t)*g.power,R=Math.hypot(i[v]-i[y],i[v+2]-i[y+2])||1,b=Math.sign(g.around-2.5),S=-(i[v+2]-i[y+2])/R*b,M=(i[v]-i[y])/R*b;if(g.film=Et(g.film,E?.16*A:Math.max(g.film*.985,A),E?1.6:A>.05?.55:.02,t),o[m].set(g.s,g.around,g.r,1),h[m].set(A,k(12,45,g.t),k(70,170,g.t),g.film),A>.04&&(g.next-=t)<0){let I=()=>(Math.random()-.5)*s[d],L=i[_]+S*s[d]*.55+I(),U=i[_+2]+M*s[d]*.55+I();E?(g.next=tt(.75,.16,A)*(.7+Math.random()*.6),this.puff(L,Math.min(yt-.1,w+s[d]*.5),U,.1+.12*Math.random(),.32+.36*A,4+3.5*A,S*.12+I()*.2,.05+Math.random()*.08,M*.12+I()*.2)):(g.next=tt(2.4,.28,A)*(.6+Math.random()*.8),this.drip(i[_]+S*s[d]*.92,w-s[d]*.2,i[_+2]+M*s[d]*.92))}}let l=0,c=this.o,u=this.look.array;c.rotation.set(0,0,0),this.puffs.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=0;return}l++,m.t+=t;let d=m.t/m.life,v=Math.exp(-1.5*t),_=this.terrain;m.vx*=v,m.vy*=v,m.vz*=v;let y=te.uTime.value*.5;m.x+=(m.vx+Math.sin(y+m.id*40+m.z)*.035)*t,m.y+=(m.vy+Math.sin(y*1.3+m.id*70)*.018)*t,m.z+=(m.vz+Math.cos(y*.8+m.id*50+m.x)*.035)*t;let w=m.size*(1+2.5*Math.sqrt(d));m.y=nt(m.y,_.groundHeight(m.x,m.z)+.08,yt-.05),c.position.set(m.x,m.y,m.z),c.scale.setScalar(w*1.7),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=m.dense*k(0,.05,d)*(1-k(.12,1,d)),u[g*3+1]=m.id,u[g*3+2]=m.t,d>=1&&(m.life=0)}),this.haze.visible=l>0,l&&(this.look.needsUpdate=this.haze.instanceMatrix.needsUpdate=!0),l=0,this.drops.forEach((m,g)=>{if(m.on){m.vy-=9.2*t,m.x+=m.vx*t,m.y+=m.vy*t,m.z+=m.vz*t;let d=this.terrain.height(m.x,m.z);m.y<Math.max(d,yt)&&(m.on=!1,d<yt?(this.puff(m.x,yt-.07,m.z,.05+m.size*2,.5,3.5),this.water.pond.poke(m.x,m.z,.16,-.01)):this.mark(m.x,m.z,m.size*tt(6,11,Math.random())))}m.on?(l++,c.position.set(m.x,m.y,m.z),c.scale.set(m.size,m.size*(1+Math.min(1.2,Math.abs(m.vy)*.25)),m.size)):(c.position.set(0,-50,0),c.scale.setScalar(1e-4)),c.updateMatrix(),this.fall.setMatrixAt(g,c.matrix)}),(this.fall.visible||l)&&(this.fall.instanceMatrix.needsUpdate=!0),this.fall.visible=l>0,l=0;let f=this.spotLook.array,p=this.terrain,x=this.nrm||(this.nrm=new H);this.spots.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.quaternion.identity(),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix);return}l++,m.t+=t,m.t>m.life&&(m.life=0),f[g*2]=(1-k(.55,1,m.t/70))*tt(1,.72,k(0,14,m.t)),f[g*2+1]=m.id;let d=.12;x.set(p.height(m.x-d,m.z)-p.height(m.x+d,m.z),d*2,p.height(m.x,m.z-d)-p.height(m.x,m.z+d)).normalize(),c.quaternion.setFromUnitVectors(F1,x),c.position.set(m.x,p.height(m.x,m.z)+.022,m.z),c.scale.setScalar(m.size*1.6*tt(.5,1,k(0,.5,m.t))),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix)}),(this.stain.visible||l)&&(this.spotLook.needsUpdate=this.stain.instanceMatrix.needsUpdate=!0),this.stain.visible=l>0,c.quaternion.identity()}};var ca=(r,t,e,i,n)=>{let s=n*n,a=s*n;return(2*a-3*s+1)*r+(a-2*s+n)*t+(3*s-2*a)*e+(a-s)*i},Sn=.05,Di=2600,xr=22,xf=9,vf=1.25,zh=[.2,.31,.45,.32,.7,.25,.95,.18],kc=r=>t=>{let e=0;for(;e<r.length-2&&t>r[e+1][0];)e++;let i=l=>r[nt(l,0,r.length-1)],n=i(e),s=i(e+1),a=nt((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),h=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*a**3-3*a*a+1)*n[1]+(a**3-2*a*a+a)*o+(-2*a**3+3*a*a)*s[1]+(a**3-a*a)*h};function N1(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=Ie(9),a=Array.from({length:128},()=>s());for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=-9,f=0,p=c/64,x=l/64;for(let m=0;m<2;m++){let g=Math.floor(p-m*.5)+.5+m*.5,d=Math.floor(x-m*.5)+.5+m*.5,v=(p-g)*2,_=(x-d)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(_),1.25),.8),w=1-Math.pow(nt(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-_*.2;w>u&&(u=w,f=((Math.floor(d)+8)%8*8+(Math.floor(g)+8)%8)*2+m)}i[l*512+c]=u,n[l*512+c]=a[f]}let o=l=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let f=u.createImageData(512,512);for(let x=0;x<512;x++)for(let m=0;m<512;m++)l(f.data,(x*512+m)*4,m,x),f.data[(x*512+m)*4+3]=255;u.putImageData(f,0,0);let p=new ui(c);return p.flipY=!1,p.wrapS=p.wrapT=Fi,p.anisotropy=8,p},h=(l,c)=>i[(c+512)%512*512+(l+512)%512];return{normal:o((l,c,u,f)=>{let p=(h(u-1,f)-h(u+1,f))*7,x=(h(u,f-1)-h(u,f+1))*7,m=1/Math.hypot(p,x,1);l[c]=127+p*m*127,l[c+1]=127+x*m*127,l[c+2]=127+m*127}),shade:o((l,c,u,f)=>{l[c]=nt(h(u,f)*.9+.1)*255,l[c+1]=n[f*512+u]*255,l[c+2]=0})}}var Mf={value:1},Bc={value:0},bf=`
vec3 jSkin(float d, float s, vec2 uv) {
  vec4 k = texture2D(uScale, uv);
  float n = sin(s * 1.7) * .5 + sin(s * 3.9 + 1.3) * .3 + sin(s * 7.1 + 4.) * .2;
  vec3 back = mix(vec3(.022, .150, .024), vec3(.060, .262, .030), k.g) * (1. + .22 * n), side = mix(vec3(.120, .330, .030), vec3(.235, .420, .045), k.g), belly = vec3(.66, .56, .19);
  vec3 c = mix(back, side, smoothstep(.16, .52, d + n * .04 + (k.g - .5) * .08)); c = mix(c, belly, smoothstep(.52, .74, d + (k.g - .5) * .06));
  float fleck = smoothstep(.66, .80, k.g) * smoothstep(.10, .04, d + abs(n) * .03) * smoothstep(0., .4, n) * .85;
  float spot = step(.945, k.g) * smoothstep(.5, .3, d) * .7;
  c = mix(c, vec3(.66, .74, .46), max(fleck, spot));
  c = mix(c, vec3(.05, .20, .14), .35 * smoothstep(.09, .0, d) * (1. - fleck));
  return c * mix(.30, 1.08, smoothstep(.0, .75, k.r));
}`,bs={w:.212,top:.196,low:.186};function yf(r,t){let e=kc([[0,bs.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=kc([[0,bs.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=kc([[0,bs.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},a=56,o=34,h=[],l=[],c=[],u=[],f=[],p=(S,M,I)=>Math.exp(-(((S-M)/I)**2));for(let S=0;S<=a;S++){let M=S/a,I=1-Math.pow(1-M,1.35),L=I>.86?Math.pow(Math.max(0,1-((I-.86)/.14)**2),.5):1,U=-.06+I*1.06;for(let C=0;C<=o;C++){let P=C/o*Math.PI,O=Math.cos(P),N=Math.sin(P),V=Math.abs(C/o-.5)*2,j=e(I)*L,ot=(r?i(I):n(I))*L,B=0,$=1,st=0,ht=0;if(r){B+=.034*p(I,.2,.11)*p(V,.5,.24)-.03*p(V,0,.16)*k(.52,.3,I)*k(.06,.26,I)+.036*p(I,.635,.1)*p(V,.44,.13)-.022*p(I,.8,.07)*p(V,.52,.2)-.012*p(I,.655,.06)*p(V,.72,.13);let F=p(I,.945,.014)*p(V,.5,.055);B-=F*.022,ht+=F;for(let Dt of[.79,.84,.885,.925]){let Tt=p(I,Dt,.011)*p(V,.9,.032);B-=Tt*.018,ht+=Tt*.85}st=k(.78,.97,V)*k(.12,.4,I)}else{B+=.02*p(I,.2,.13)*p(V,.7,.3);for(let F of[.5,.56,.62,.68]){let Dt=p(I,F,.012)*p(V,.9,.04);B-=Dt*.012,ht+=Dt*.6}}B*=k(0,.1,I);let G=tt(1,.79,k(0,.3,I)),Z=Math.sign(O)*Math.pow(Math.abs(O),G)*(j+B*Math.abs(O)),K=(r?1:-1)*Math.pow(Math.abs(N),G)*(ot+B*N)+(r?-.006:.002)*k(0,.2,I);h.push(Z,K+(I-.5)*.012*k(0,.2,I),U),$=1-.8*nt(ht),V>.985&&($*=tt(1,.4,k(.16,.42,I)));let at=new jt(.036,.19,.026).lerp(new jt(.13,.35,.035),k(.2,.75,V)),J=new jt(.56,.6,.19),lt=r?at.lerp(J,st*.75):new jt(.32,.47,.08).lerp(new jt(.74,.7,.34),k(.95,.5,V)),pt=r?k(.55,.8,Gt(Z*26+40,U*26))*.35*k(.9,.5,I):0;if(lt.lerp(new jt(.62,.72,.4),pt),l.push(lt.r,lt.g,lt.b,k(.1,.55,I)*(r?tt(.3,.85,st):.6)),c.push($),u.push((r?P+Math.PI/2:Math.PI/2-P)/dt*5,U),S<a&&C<o){let F=S*(o+1)+C;r?f.push(F,F+1,F+o+1,F+1,F+o+2,F+o+1):f.push(F,F+o+1,F+1,F+1,F+o+1,F+o+2)}}}let x=new Vt;x.setAttribute("position",new Mt(h,3)),x.setAttribute("aTint",new Mt(l,4)),x.setAttribute("aDim",new Mt(c,1)),x.setAttribute("uv",new Mt(u,2)),x.setIndex(f),x.computeVertexNormals();let m=(S,M)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${S} = vec3(${S}.x, c * ${S}.y - s * (${S}.z - ${M}), s * ${S}.y + c * (${S}.z - ${M}) + ${M}); }`,g={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:Mf,uWet:Bc},vertexNormal:m("objectNormal","0.")},d=ue(new ce({normalMap:t.normal,normalScale:new ae(.72,.72),roughness:.4,side:fe}),{...g,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${m("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${bf}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = mix(skin, tint, vTint.a) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet);"}),v=new Qt(x,d);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=d.userData.depth,v.userData.jaw=s;let _=[],y=[];for(let S=0;S<=16;S++){let M=S/16*.955,I=M>.86?Math.sqrt(Math.max(0,1-((M-.86)/.14)**2)):1;for(let L=0;L<=8;L++){let U=L/4-1;if(_.push(U*e(M)*I*.93,(r?1:-1)*((1-U*U)*(r?.1:.05)*I+.004)+(M-.5)*.012,-.06+M*1.06),S<16&&L<8){let C=S*9+L;y.push(C,C+1,C+9,C+1,C+10,C+9)}}}let w=new Vt;w.setAttribute("position",new Mt(_,3)),w.setIndex(y),w.computeVertexNormals(),v.add(new Qt(w,ue(new ce({color:14191238,roughness:.32,side:fe}),{...g,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:m("transformed",".12")})));let E=[],A=new Br(.0085,.06,5);A.translate(0,.03,0);let R=ue(new ce({color:15985362,roughness:.3}),{tag:"tooth"});for(let S=0;S<9;S++)for(let M of[-1,1]){let I=.5+S*.05,L=new Qt(A,R),U=I>.86?Math.sqrt(1-((I-.86)/.14)**2):1;L.position.set(M*e(I)*U*.84,0,-.06+I*1.06),L.rotation.x=r?Math.PI+.5:-.5,L.scale.setScalar(S>5?1.25:1),E.push(L)}let b=new Te;return b.add(...E),v.userData.teeth=b,b.visible=!1,v}function _f(r){let t=ue(new ce({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(vec3(.004), iris, slit); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), vec3(.07, .24, .03), lid); }`}),e=new Qt(new Yi(.058,24,18),t);return e.position.set(r*.2,.122,.64),e.rotation.set(-.14,r*1.18,0,"YXZ"),e}var Fh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(Di),this.pz=new Float32Array(Di),this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=N1(),this.build(300)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Vt,n=[],s=xr+1,a=(l,c)=>{let u=new ee(new Float32Array(l*c),c);return u.setUsage(di),u};i.setAttribute("position",a((e+1)*s,3)),i.setAttribute("normal",a((e+1)*s,3)),i.setAttribute("uv",a((e+1)*s,2)),i.setAttribute("aTouch",a((e+1)*s,1));for(let l=0;l<e;l++)for(let c=0;c<xr;c++){let u=l*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(l,c)=>{let u=c/xr*dt,f=w=>{let E=-Math.cos(w),A=-Math.sin(w),R=E<0?.74:1,b=1+.055*Math.pow(Math.max(0,E),6);return[A*(1.03+.03*Math.max(0,-E)),Math.sign(E)*Math.pow(Math.abs(E),E<0?.8:1)*R*b]},[p,x]=f(u),m=f(u-.02),g=f(u+.02),d=m[1]-g[1],v=g[0]-m[0],_=Math.hypot(d,v)||1,y=d*p+v*x<0?-1:1;return{x:p,y:x,nx:d/_*y,ny:v/_*y}}),this.material||(this.material=ue(new ce({normalMap:this.textures.normal,normalScale:new ae(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:Bc,uSunk:this.steady={value:0},...la},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${bf}
${gf}`,vertex:`vTouch = aTouch; { float d = max(0., ${yt} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv.x, vNormalMapUv.y * .62) * (1. - .82 * vTouch * vTouch);",normal:`#include <normal_fragment_maps>
if (wUp != 0.) normal = wBump(normal, wUp);`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .16, wGloss * .8);"})),this.mesh=new Qt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Vt,h=[];o.setAttribute("position",a((e+1)*5,3)),o.setAttribute("color",a((e+1)*5,4));for(let l=0;l<e;l++)for(let c=0;c<4;c++){let u=l*5+c;h.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(h),this.shade=new Qt(o,new Un({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:fe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Te,this.upper=new Te,this.lower=new Te;let t=this.upperShell=yf(!0,this.textures),e=this.lowerShell=yf(!1,this.textures),i=(l,...c)=>{let u=new Te;u.position.z=-.12,l.position.z=.12,u.add(...c),l.add(u)};i(this.upper,_f(1),_f(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Vt;s.setAttribute("position",new ee(new Float32Array(n*2*6),3));let a=[];for(let l=0;l<2;l++)for(let c=0;c<n-1;c++){let u=(l*n+c)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(a),this.tongueMesh=new Qt(s,new Un({color:1512220,side:fe})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new kr(1,24),h=new Float32Array(o.attributes.position.count*4);h[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ee(h,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.held=null,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,a=t,o=e;for(let h=0;h<Di;h++){let l=(Di-h)%Di;this.px[l]=a,this.pz[l]=o,s=i+Math.sin(-h*Sn*dt/7.4)*.62*k(0,2,h*Sn),a-=Math.cos(s)*Sn,o-=Math.sin(s)*Sn}this.trail.clear()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*tt(.63,1,k(.2,Math.min(5.5,this.length*.3),t))*Math.pow(nt((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let a of this.bulges){let o=(t-a.s)/a.w;n+=a.size*Math.exp(-o*o)*k(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let h=this.rem>1e-5?t/this.rem:0;return e.x=tt(this.pos.x,this.px[this.at],h),e.z=tt(this.pos.z,this.pz[this.at],h),e}let i=Math.min((t-this.rem)/Sn,Di-2),n=i|0,s=i-n,a=(this.at-n+Di)%Di,o=(a-1+Di)%Di;return e.x=tt(this.px[a],this.px[o],s),e.z=tt(this.pz[a],this.pz[o],s),e}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,a=Math.sin(t)*n,o=9;for(let h=0;h<zh.length;h+=2)o=Math.min(o,this.terrain.clearance(e+s*zh[h],i+a*zh[h])-zh[h+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),a=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+a)return this.side=0,{goal:t,clear:1};let h=(f,p)=>{let x=this.pos.x,m=this.pos.z,g=this.heading,d=Math.min(0,o.clearance(x,m)-a+.02),v=Math.min(0,this.headSpace(g));for(let _=1;_<=s;_++){g+=nt(Xt(f-g),-n/p,n/p),x+=Math.cos(g)*n,m+=Math.sin(g)*n;let y=o.clearance(x,m)-a+.02,w=this.headSpace(g,x,m);if(y<d-.001||w<v-.001)return(_-1)/s;d=Math.min(0,y),v=Math.min(0,w)}return 1},l=-1,c=t,u=0;for(let f of[e,this.tightest]){for(let p=0;p<=20;p++)for(let x of p?[this.side||1,-(this.side||1)]:[0]){let m=t+x*p*.155,g=h(m,f),d=g-p*.004-(x&&x!==this.side?.03:0)+(g<.2?.2*Math.min(0,this.headSpace(m)):0);if(d>l&&(l=d,c=m,u=g,x&&(this.turning=x)),g===1&&(!p||x===this.side||!this.side))return this.side=p?x:0,{goal:m,clear:1,tight:f!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:a=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let h=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),l=e??this.travel,c=1;if(o&&this.withdraw(t,l,i))return;if(o&&this.speed>.02||o&&i>0){let g=this.feel(l,h);if((g.goal!==l||g.tight)&&(e=l=g.goal,g.tight&&(h=this.tightest,i=Math.min(i,3.2),n=6)),i*=k(0,.5,g.clear),this.trapped=g.clear<.2&&this.speed<.5?(this.trapped||0)+t:g.clear>.6?0:this.trapped,g.clear<.6&&this.trapped>.12){let d=t*1.8;this.back(d),this.bend(l,d*1.5),this.travel=this.heading}c=k(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=Et(this.speed,i,i>this.speed?a:a*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=Et(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/h);let u=e==null?0:Xt(l-this.travel),f=nt(u*7,-n,n);this.spin=Et(this.spin,f,14,t),this.travel=Xt(this.travel+this.spin*t);let p=6.2+this.girth*3.4;this.phase+=this.speed*t*dt/p,this.amp=Et(this.amp??0,s*(1-.75*k(.25,1.3,Math.abs(u)))*k(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,m=this.speed*t;for(;m>1e-6;){let g=Math.min(m,Sn*.8);this.bend(x,g),this.advance(Math.cos(this.heading)*g,Math.sin(this.heading)*g,o),m-=g}Math.abs(Xt(this.travel-this.heading))>.9&&(this.travel=Xt(this.heading+nt(Xt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=Et(this.speed,3.4,6,t);let s=this.speed*t,a=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+nt(Xt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==a&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],a=Math.hypot(this.pos.x-n,this.pos.z-s);if(a>i){this.pos.x+=(n-this.pos.x)/a*i,this.pos.z+=(s-this.pos.z)/a*i,this.rem=a-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=a,this.at=(this.at-1+Di)%Di}}bend(t,e){this.heading=Xt(this.heading+nt(Xt(t-this.heading),-e/this.tightest,e/this.tightest));let i=this.behind||(this.behind={}),n=this.girth*2;this.path(n,i);let s=this.pos.x-i.x,a=this.pos.z-i.z;if(s*s+a*a>.04){let o=Math.atan2(a,s),h=n/this.tightest*.62;this.heading=Xt(o+nt(Xt(this.heading-o),-h,h))}}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let h=this.pos.x-n,l=this.pos.z-s,c=Math.hypot(h,l),u=Math.hypot(t,e);if(c>.002&&h*Math.cos(this.heading)+l*Math.sin(this.heading)<-.3*c){this.pos.x=n,this.pos.z=s,this.back(Math.min(c,.12),this.slack>1.1);return}c>u*.2&&this.bend(Math.atan2(l,h),u*1.5),c>u&&(this.pos.x=n+h/c*u,this.pos.z=s+l/c*u)}if(i&&this.blocked){let h=this.behind||(this.behind={}),l=this.pos.x,c=this.pos.z,u=Math.hypot(l-n,c-s);this.pos.x=n,this.pos.z=s,this.path(this.girth*2,h);let f=n-h.x,p=s-h.z;if(u>1e-5&&f*f+p*p>.04){let x=Math.atan2(p,f),m=Xt(Math.atan2(c-s,l-n)-x),g=x+nt(m,-.85,.85),d=u*Math.max(0,Math.cos(m-nt(m,-.85,.85)));if(d<u*.2){this.back(Math.min(u,.12),this.slack>1.1);return}this.pos.x=n+Math.cos(g)*d,this.pos.z=s+Math.sin(g)*d}else this.pos.x=l,this.pos.z=c}let a=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=a,this.drag+=a;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=Sn;){let h=Sn/o,l=tt(this.px[this.at],this.pos.x,h),c=tt(this.pz[this.at],this.pos.z,h);this.at=(this.at+1)%Di,this.px[this.at]=l,this.pz[this.at]=c,o-=Sn}this.rem=o}get gather(){let t=Math.min(xf,this.length*.55),e=t/vf/dt/(this.girth*1.75),i=1,n={},s={};for(let a=0;a<t;a+=.75)this.path(a,n),this.path(a+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*tt(.2,1,k(.7,.97,i))}touches(t,e,i,n){let s={};for(let a=n;a<this.length-.4;a+=.2)if(this.path(a,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(a)*.8)**2)return a;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=Et(this.swim||0,k(-.12,-.42,this.terrain.height(e.x,e.z)-yt),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=Et(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?Et(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),Bc.value=Math.max(this.wetness,te.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=Et(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=Et(this.lift,this.liftTo,7,t),this.stretch=Et(this.stretch,1,4.5,t),this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t);let i={};for(let n=0;n<this.length;n+=.7)this.path(n,i),this.trail.press(i.x,i.z,this.radius(n)+.75,nt(this.radius(n)*2.2))}dive(t){let e=this.snout,i=yt-Math.max(this.terrain.height(e.x,e.z),this.terrain.height(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,a=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=Et(this.fall,nt((a-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=nt(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=k(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,a=this.r,o=this.s,h=this.slack,l=Math.min(xf,i*.55),c=l/(l+h),u={},f=this.terrain,p=vf,x=(l+h)*c/p,m=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*k(0,.7,h),g=Math.cos(this.headYaw),d=Math.sin(this.headYaw);for(let B=0;B<=e;B++){let $=B/e,st=i*($*.82+$*$*.18);o[B]=st,a[B]=this.radius(st),this.path((st<l+h?st*c:st-h)*this.stretch,u),n[B*3]=u.x,n[B*3+2]=u.z}if(h>.02){let B=[],$=[];for(let st=0;st<=e&&o[st]<l+h;st++){let ht=Math.max(2,Math.round(.7*e/i)),G=Math.max(0,st-ht),Z=Math.min(e,st+ht),K=n[G*3]-n[Z*3],at=n[G*3+2]-n[Z*3+2],J=Math.hypot(K,at)||1,lt=o[st]/(l+h),pt=m*Math.sin(lt*p*dt)*k(0,.25,lt)*k(1,.75,lt);pt=this.fit(st,ht,pt),B.push(-at/J*pt),$.push(K/J*pt)}B.forEach((st,ht)=>{n[ht*3]+=st,n[ht*3+2]+=$[ht]})}{let B=this.deep||(this.deep=new Float32Array(4096)),$=!1;for(let st=0;st<=e;st++)B[st]=k(-.15,-.5,f.groundHeight(n[st*3],n[st*3+2])-yt),$||($=B[st]>0);if(this.floating=$,$){let st=[],ht=.35+.65*k(.3,3,this.speed);for(let G=0;G<=e;G++){if(!B[G]){st.push(0,0);continue}let Z=Math.max(0,G-1)*3,K=Math.min(e,G+1)*3,at=n[Z]-n[K],J=n[Z+2]-n[K+2],lt=Math.hypot(at,J)||1,pt=B[G]*ht*(.1+.2*o[G]/i)*k(1,4,o[G])*Math.sin(o[G]*1.25-this.stroke)*(1-this.dead),F=this.fit(G,9,pt);st.push(-J/lt*F,at/lt*F)}for(let G=0;G<=e;G++)n[G*3]+=st[G*2],n[G*3+2]+=st[G*2+1]}}let v=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(v,Math.min(v*2.1,i*.46)),y=B=>{let $=2;for(;$<e-3&&o[$]<B;)$++;return $},w=B=>{let $=n[B*3],st=n[B*3+2],ht=n[(B+2)*3]-n[(B-2)*3],G=n[(B+2)*3+2]-n[(B-2)*3+2],Z=Math.min(o[B],Math.hypot($-this.pos.x,st-this.pos.z)*1.15),K=Z/(Math.hypot(ht,G)||1);return[$,st,ht*K,G*K,Z]},E=B=>{let[$,st,ht,G,Z]=w(B),K=this.pos.x,at=this.pos.z,J=Math.atan2(-d,-g),lt=0;for(let pt=1;pt<=12;pt++){let F=pt/12,Dt=ca(this.pos.x,-g*Z,$,ht,F),Tt=ca(this.pos.z,-d*Z,st,G,F),St=Math.atan2(Tt-at,Dt-K);lt=Math.max(lt,Math.abs(Xt(St-J))/Math.max(.02,Math.hypot(Dt-K,Tt-at))*this.girth*.72),J=St,K=Dt,at=Tt}return lt},A=v,R=1e9;for(let B=0;B<=5;B++){let $=tt(v,_,B/5),st=E(y($))+B*.02;if(st<R&&(R=st,A=$),st<.42)break}this.reach=t&&this.reach?this.reach+nt((A-this.reach)*6,-1.6,1.6)*t:A;let b=this.nk=y(nt(this.reach,v,_)),S=o[b];{let[B,$,st,ht,G]=w(b),Z=1;for(let K=0;K<b;K++){let at=o[K]/S;n[K*3]=ca(this.pos.x,-g*G,B,st*Z,at),n[K*3+2]=ca(this.pos.z,-d*G,$,ht*Z,at)}}this.ease(h>.02?12:5),this.part(),this.press(),this.ease(this.aside_?5:1),this.part();let M=this.held;for(let B=0;B<=e;B++){let $=n[B*3],st=n[B*3+2],ht=Math.max(0,B-1)*3,G=Math.min(e,B+1)*3,Z=n[ht]-n[G],K=n[ht+2]-n[G+2],at=Math.hypot(Z,K)||1,J=a[B]*.6/at,lt=Math.max(f.height($,st),f.height($-K*J,st+Z*J)-a[B]*.16,f.height($+K*J,st-Z*J)-a[B]*.16);if(s[B]=lt+a[B]*.7,M&&(s[B]=Math.max(s[B],M.low-Math.max(0,Math.abs(o[B]-M.s)-.2)*.5)),(this.bed||(this.bed=new Float32Array(4096)))[B]=s[B],this.floating){let pt=o[B],F=k(.4,3.4,pt),Dt=yt+tt(.13*this.headLength,-a[B]*(.5+.22*pt/i+.22*this.rest),F)+(.022+.02*F)*Math.sin(this.time*1.7-pt*.75)-this.dead*.25*F;this.under&&(this.sink[B]=Math.min(this.sink[B],Math.max(0,Dt-s[B]))),s[B]=Math.max(s[B],Dt-(this.under?this.sink[B]:0))}}if(this.sunk>0||this.under){let B=this.sink||(this.sink=new Float32Array(4096)),$=this.sinkS||(this.sinkS=new Float32Array(4096)),st=this.sinkWas||(this.sinkWas=new Float32Array(4096)),ht=Math.max(0,this.odometer-(this.sunkAt??this.odometer));st.set(B);let G=0;for(let Z=0,K=0;Z<=e;Z++){let at=o[Z]-ht;for(;K<e-1&&$[K+1]<at;)K++;let J=at<=0?this.sunk:tt(st[K],st[K+1],nt((at-$[K])/($[K+1]-$[K]||1))),lt=this.sunk+3*k(1.5,9,o[Z])*k(.2,1,this.sunk);B[Z]=J+(lt-J)*(1-Math.exp(-t*5/(1+o[Z]*.5))),G=Math.max(G,B[Z])}B[0]=this.sunk,$.set(o),this.under=G>.004,this.under||B.fill(0)}this.sunkAt=this.odometer;let I=this.base||(this.base=new Float32Array(e+1));if(I.set(s),this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let B=e;B>=0;B--){let $=n[B*3],st=n[B*3+2],ht=s[B];for(let G=B+4;G<=e;G+=2){if(o[G]-o[B]<a[B]*5+1)continue;let Z=n[G*3]-$,K=n[G*3+2]-st,at=a[B]+a[G]+(o[B]<1.5?this.speed*.05:0),J=Z*Z+K*K;if(J<at*at){let lt=s[G]+Math.sqrt(1-J/(at*at))*(a[B]*.7+a[G]*1.02);lt>ht&&(ht=lt)}}s[B]=ht,B<e&&(s[B]=Math.max(s[B],s[B+1]-(o[B+1]-o[B])*.62))}this.overlap&&(s[0]=this.climb(s[0]));for(let B=1;B<=e;B++)s[B]=Math.max(s[B],s[B-1]-(o[B]-o[B-1])*.62)}let L=this.floating&&this.overlap,U=this.lifts||(this.lifts=new Float32Array(e+1)),C=this.was||(this.was=new Float32Array(e+1)),P=this.wasS||(this.wasS=new Float32Array(e+1)),O=this.odometer-(this.seen??this.odometer),N=t&&!L?1-Math.exp(-(this.dart?34:h>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let B=0,$=0;B<=e;B++){let st=o[B]-O;for(;$<e-1&&P[$+1]<st;)$++;let ht=st<=0||!P[e]?0:nt((st-P[$])/(P[$+1]-P[$]||1)),G=st<=0?C[0]:tt(C[$],C[$+1],ht);U[B]=G+(s[B]-I[B]-G)*N,s[B]=I[B]+U[B]}let V=this.rests||(this.rests=new Float32Array(e+1));V.set(s),C.set(U),P.set(o);{let B=this.tmp;B.set(s);for(let $=0;$<=e;$++){let st=.42/a[$];for(let ht of[-1,1])for(let G=$+ht;G>=0&&G<=e;G+=ht){let Z=Math.abs(o[G]-o[$]);if(Z>1.3)break;let K=B[G]-Z*Z*st;K>s[$]&&(s[$]=K)}}}this.raw.set(s);let j=this.tmp,ot=Math.round(nt((.2/(i/e))**2*2,5,24));for(let B=0;B<ot;B++){j.set(s);for(let $=1;$<e;$++)s[$]=j[$-1]*.25+j[$]*.5+j[$+1]*.25}for(let B=0;B<=e;B++)s[B]=Math.max(s[B],this.raw[B]-.035);if(L)for(let B=0;B<3;B++){this.apart(),this.bound(),j.set(s);for(let $=1;$<e;$++)s[$]=Math.max(this.bed[$],j[$-1]*.25+j[$]*.5+j[$+1]*.25)}L&&(t&&this.calm(t),V.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let B=0;B<=e;B++)o[B]<3.6&&(s[B]+=this.lift*(1-o[B]/3.6)**2);{let B=y(v),$=o[B],st=s[0],ht=s[B],G=(s[B+2]-s[B-2])/(o[B+2]-o[B-2])*$,Z=-Math.tan(this.pitch)*$;for(let K=1;K<B;K++){let at=Math.max(ca(st,Z,ht,G,o[K]/$),V[K]-a[K]*.12);s[K]=L?Math.min(at,V[K]+this.lift*(1-o[K]/3.6)**2+a[K]*.12+Math.max(0,.5-o[K])*.3):at}}if(M&&M.k>0){let B=1;for(;B<e-1&&o[B]<M.s;)B++;let $=(M.y-s[B])*M.k;for(let st=1;st<=e;st++){let ht=Math.abs(o[st]-M.s)/3.2;ht<1&&(s[st]=Math.max(this.bed[st],s[st]+$*(1-ht*ht)**2*k(0,1.2,o[st])))}}for(let B=0;B<=e;B++)n[B*3+1]=s[B];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let a=n*(1+.6*k(0,3,this.s[s]));e[s]=Math.max(this.bed[s],nt(e[s],i[s]-a,i[s]+a))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let a=0;a<this.met;a+=3){let o=s[a],h=s[a+1],l=s[a+2]-(e[o]-e[h]);if(l<=0)continue;let c=t?0:Math.min(Math.max(0,e[h]-i[h])*n[h],l*(.5+.4*k(-.9,-.3,e[o]-yt)));e[h]-=c,e[o]+=l-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,a=this.s,o=this.bed,h=this.deep,l=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,f=this.brow||(this.brow=[]),p=0;f.length=0;let x=this.layN===e,m=this.odometer-(this.laid??this.odometer);for(let v=0,_=0;v<=e;v++){let y=a[v]-m;if(!x||y<=0){l[v]=x?this.lay[0]:n[v];continue}for(;_<e-1&&this.layS[_+1]<y;)_++;l[v]=tt(this.lay[_],this.lay[_+1],nt((y-this.layS[_])/(this.layS[_+1]-this.layS[_]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let _=0;_<=e;_++){let y=tt(1,v,h[_]*k(.3,2,a[_]));n[_]=Math.max(o[_],tt(l[_],n[_],y))}}let g=(v,_,y)=>{c[p++]=v,c[p++]=_,c[p++]=y};for(let v=0;v<=e;v+=2)for(let _=v+4;_<=e;_+=2){if(a[_]-a[v]<s[v]*5+1)continue;let y=s[v]+s[_]+.04,w=i[_*3]-i[v*3];if(w>y||w<-y)continue;let E=i[_*3+2]-i[v*3+2],A=w*w+E*E;A>=y*y||g(v,_,Math.sqrt(1-A/(y*y))*(s[v]*.74+s[_]*1.02))}{let v=0;for(;v<e&&a[v]<this.girth*5+1;)v++;let _=Math.cos(this.headYaw),y=Math.sin(this.headYaw),w=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let E=0;E<=w;E+=.12){let A=E/u,R=u*(A<.6?.3:A<1?tt(.3,.14,(A-.6)/.4):.24),b=i[0]+_*E,S=i[2]+y*E;for(let M=v;M<=e;M+=2){let I=R+s[M]+.03,L=i[M*3]-b,U=i[M*3+2]-S,C=L*L+U*U;if(C>=I*I)continue;let P=Math.sqrt(1-C/(I*I))*(R*.6+s[M]+.03),O=Math.tan(nt(this.pitch,-.6,.6))*Math.min(E,u);g(0,M,P-Math.max(0,E-u)*.5-O),E<=u&&f.push(E,M,P)}}}this.met=p,this.known=x;for(let v=0;v<14;v++){let _=v>7;this.apart(_),this.bound();for(let y=0;y<=e;y++)n[y]=Math.max(o[y],h[y]>.5?Math.min(n[y],yt+.8):n[y]);if(_||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(a[y]-a[y-1])*.7);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(a[y+1]-a[y])*.7)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(a[y]-a[y-1])*.7));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(a[y+1]-a[y])*.7))}}let d=0;for(let v=0;v<f.length;v+=3)f[d++]=f[v],f[d++]=n[f[v+1]]+f[v+2];f.length=d}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,a=this.rings,o=this.headLength,h=Math.cos(this.headYaw),l=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let f=0;for(;f<a&&s[f]<this.girth*5+1;)f++;let p=this.ahead?0:nt(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],m=e[2],g=this.headYaw;for(let d=0;d<=c;d+=.12){d<=o?(x=e[0]+h*d,m=e[2]+l*d):(g+=p*.12,x+=Math.cos(g)*.12,m+=Math.sin(g)*.12);let v=d/o,_=o*(v<.6?.3:v<1?tt(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let w=f;w<=a;w+=2){let E=e[w*3]-x,A=e[w*3+2]-m,R=_+n[w]+.03,b=E*E+A*A;b<R*R&&(y=Math.max(y,Math.max(i[w],e[w*3+1]||0)+Math.sqrt(1-b/(R*R))*(_*.6+n[w]+.03)))}y<-8||(d<=o&&u.push(d,y),t=Math.max(t,y-d*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let a=0;a<=9;a++)for(let o of a?[this.swerve||1,-(this.swerve||1)]:[1]){let h=t+o*a*.22,l=this.pos.x,c=this.pos.z,u=this.travel,f=0;for(;f<e&&(u+=nt(Xt(h-u),-.3,.3),l+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(l,c,this.girth+.3,s));f+=.6);if(f-a*.05>i&&(i=f-a*.05,n=h,a&&(this.turned=o)),f>=e)return this.swerve=a?o:0,h}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,a=nt(t,e,s-e),o=(a-e)*3,h=a*3,l=(a+e)*3,c=n[h]-n[o],u=n[h+2]-n[o+2],f=n[l]-n[h],p=n[l+2]-n[h+2],x=(Math.hypot(c,u)+Math.hypot(f,p))/2||1,m=Math.abs(Math.atan2(c*p-u*f,c*f+u*p))/x,g=Math.min(Math.max(0,this.terrain.still(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,m));return g*Math.tanh(i/Math.max(g,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),a=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let h=1;h<e;h++){let l=Math.min(s,h,e-h),c=(h-l)*3,u=h*3,f=(h+l)*3,p=i[u]-i[c],x=i[u+2]-i[c+2],m=i[f]-i[u],g=i[f+2]-i[u+2],d=Math.hypot(p,x),v=Math.hypot(m,g),_=Math.abs(Math.atan2(p*g-x*m,p*m+x*g))/((d+v)/2||1)*n[h],y=.55*k(.62,1.1,_);a[h*2]=i[u]+((i[c]+i[f])/2-i[u])*y,a[h*2+1]=i[u+2]+((i[c+2]+i[f+2])/2-i[u+2])*y}for(let h=1;h<e;h++)i[h*3]=a[h*2],i[h*3+2]=a[h*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let a=1;a<=t;a++){let o=a*3,h=i[a]*1.03+.03-n.still(e[o],e[o+2]);h>0&&(n.away(e[o],e[o+2],s,!0),e[o]+=s.x*h,e[o+2]+=s.z*h)}}press(){let t=this.terrain.hulk,e=this.rings,i=this.c,n=this.s,s=this.r,a=this.held;if(this.crossed=this.aside_=!1,a)for(let b=0;b<=e;b++){let S=Math.abs(n[b]-a.s)/2.2;if(S<1){let M=(1-S*S)**2*k(0,.8,n[b]);i[b*3]+=a.x*M,i[b*3+2]+=a.z*M}}if(!t)return;t.press.x=t.press.y=t.press.z=0;let o=t.p,h=t.w,l=t.h,c=o.length-1,u=this.over||(this.over=new Float32Array(4096)),f=this.below||(this.below=new Float32Array(4096)),p=this.shift||(this.shift=new Float32Array(8192)),x=this.shoved||(this.shoved=new Float32Array(8192)),m=this.hit||(this.hit=new Float32Array(4096*6)),g=this.y,d=!1;for(let b=0;b<=e;b++){let S=i[b*3],M=i[b*3+2],I=b*6;if(m[I]=0,Math.abs(S-t.x)>8||Math.abs(M-t.z)>8)continue;let L=1,U=t.grip&&Math.abs(n[b]-t.grip.s)<t.grip.room;for(let C=U?1:0;C<c;C++){let P=o[C],O=o[C+1],N=O.x-P.x,V=O.z-P.z,j=nt(((S-P.x)*N+(M-P.z)*V)/(N*N+V*V+1e-6)),ot=S-P.x-N*j,B=M-P.z-V*j,$=Math.hypot(ot,B),st=tt(h[C],h[C+1],j)+s[b]+.03,ht=$/st;ht>=L||(L=ht,m[I]=st,m[I+1]=$,m[I+2]=ot,m[I+3]=B,m[I+4]=tt(P.y,O.y,j),m[I+5]=(tt(l[C],l[C+1],j)+s[b]*.92)*Math.sign(N*B-V*ot||1),d=!0)}}if(!d)return;u.fill(-99,0,e+1),f.fill(99,0,e+1),x.fill(0,0,(e+1)*2);let v=0,_=0,y=0,w=0;for(let b=0;b<=e;b++){if(!m[b*6])continue;let S=b,M=0,I=0,L=0;for(;S<e&&m[(S+1)*6];)S++;for(let U=b;U<=S;U++){let C=U*6,P=Math.abs(m[C+5]),O=(g[U]-m[C+4])/P;U>b&&m[C+5]*m[C-1]<0&&m[C+1]<m[C]*.7&&M++,I+=O,L=Math.max(L,1-Math.hypot(m[C+1]/m[C],O))}if(this.floating&&(M||L<=.02)){let U=I>=0;if(!U)for(let C=b;C<=S;C++){let P=C*6;if(m[P+4]-Math.abs(m[P+5])*Math.sqrt(1-Math.min(1,(m[P+1]/m[P])**2))<this.terrain.groundHeight(i[C*3],i[C*3+2])+s[C]*.6){U=I>-.25*(S-b+1);break}}for(let C=b;C<=S;C++){let P=C*6,O=Math.abs(m[P+5])*Math.sqrt(Math.max(0,1-(m[P+1]/m[P])**2));U?u[C]=m[P+4]+O:f[C]=m[P+4]-O,w+=Math.max(0,U?u[C]-g[C]:g[C]-f[C])*(U?-1:1)}this.crossed=!0}else{let U=0,C=0;for(let P=b;P<=S;P++){let O=P*6,N=m[O+1]||.001,V=1-N/m[O];U+=m[O+2]/N*V,C+=m[O+3]/N*V}{let P=Math.hypot(U,C)||1;U/=P,C/=P}for(let P=b;P<=S;P++){let O=P*6,N=Math.min(1,Math.abs((g[P]-m[O+4])/m[O+5])),V=m[O]*Math.sqrt(1-N*N),j=m[O+2],ot=m[O+3],B=j*U+ot*C,$=Math.sqrt(Math.max(0,V*V-Math.max(0,j*j+ot*ot-B*B)))-B;m[O+1]>=V||$<=0||(x[P*2]=U*$,x[P*2+1]=C*$,_-=x[P*2],y-=x[P*2+1],v++)}}b=S}let E=Math.max(1,e/this.length);if(t.press.y=nt(w/E,-.5,.5),!v)return;this.aside_=!0,t.press.x=_/Math.max(v,E),t.press.z=y/Math.max(v,E);let A=Math.max(1,Math.round(.3*e/this.length)),R=this.shoving||(this.shoving=new Float32Array(8192));p.set(x.subarray(0,(e+1)*2));for(let b=0;b<44;b++){for(let S=0;S<=e;S++){let M=Math.max(0,S-A)*2,I=Math.min(e,S+A)*2,L=S*2,U=p[L]*.4+(p[M]+p[I])*.3,C=p[L+1]*.4+(p[M+1]+p[I+1])*.3,P=Math.hypot(x[L],x[L+1]);if(P>0){let O=x[L]/P,N=x[L+1]/P,V=P-U*O-C*N;V>0&&(U+=O*V,C+=N*V)}R[L]=U,R[L+1]=C}p.set(R.subarray(0,(e+1)*2))}for(let b=0;b<=e;b++){let S=k(0,1.4,n[b]);i[b*3]+=p[b*2]*S,i[b*3+2]+=p[b*2+1]*S}}bound(){if(!this.crossed)return;let t=this.y,e=this.bed;for(let i=0;i<=this.rings;i++)this.over[i]>-90?t[i]=Math.max(t[i],this.over[i]):this.below[i]<90&&(t[i]=Math.max(e[i],Math.min(t[i],this.below[i])))}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),a=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let h=0;h<=t;h++){a[h*2]=o;let l=e[h*3],c=e[h*3+1],u=e[h*3+2],f=n[h]*5+1,p=(n[h]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let m=e[x*3]-l;if(m>p||m<-p)continue;let g=e[x*3+2]-u;if(g>p||g<-p||Math.abs(i[x]-i[h])<f)continue;let d=e[x*3+1]-c;m*m+d*d+g*g<p*p&&(s[o++]=x)}a[h*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,a=this.r,o=this.eased,h=this.way||(this.way=new Float32Array(4096*3)),l=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),f=1;for(;f<t&&s[f]<5;)f++;for(let m=0,g=!0;m<14&&g;m++){let d=Math.max(1,u>>m%3);g=m%3<2&&m>2?g:!1;for(let v=1;v<f;v++){let _=Math.min(d,i-v),y=v*3,w=(v+_)*3,E=0,A=0,R=0,b=v-_;for(let U=0;U<3;U++){let C=b>=0?n[b*3+U]:n[U]-e[U]*b*c,P=n[y+U]-C,O=n[w+U]-n[y+U];o[y+U]=(C+n[w+U])/2,E+=P*O,A+=P*P,R+=O*O}A=Math.sqrt(A),R=Math.sqrt(R);let S=nt(E/(A*R||1),-1,1),M=.4+.22*k(2,4,s[v]),I=2*(1-S)*(4*a[v]*a[v])/((A+R)**2||1),L=I<M*M?0:.6*k(M,M*1.9,Math.sqrt(I))*k(0,.3,s[v])*k(0,1.2,s[f]-s[v]);L>0&&(g=!0);for(let U=0;U<3;U++)o[y+U]=tt(n[y+U],o[y+U],L)}for(let v=3;v<f*3;v++)n[v]=o[v]}{let m={},g=this.terrain;for(let d=1;d<f;d++){let v=d*3,_=(a[d]*1.03+.02-g.still(n[v],n[v+2]))*k(.1,.9,s[d]);_>0&&(g.away(n[v],n[v+2],m,!0),n[v]+=m.x*_,n[v+2]+=m.z*_)}}for(let m=1;m<f;m++){let g=Math.max(this.terrain.height(n[m*3],n[m*3+2]),-9)+a[m]*.6;n[m*3+1]<g&&(n[m*3+1]=tt(n[m*3+1],g,k(.1,.8,s[m])))}for(let m=0;m<4;m++){let g=n[0],d=n[1],v=n[2];for(let _=1;_<f;_++){let y=_*3,w=.25*k(0,.25,s[_])*k(0,.8,s[f]-s[_]),E=n[y],A=n[y+1],R=n[y+2];n[y]+=(g+n[y+3]-2*E)*w,n[y+1]+=(d+n[y+4]-2*A)*w,n[y+2]+=(v+n[y+5]-2*R)*w,g=E,d=A,v=R}}let p=Math.min(i-1,t+u*2);for(let m=0;m<=p;m++){let g=Math.max(0,m-1)*3,d=(m+1)*3,v=n[g]-n[d],_=n[g+1]-n[d+1],y=n[g+2]-n[d+2],w=Math.hypot(v,_,y)||1;h[m*3]=v/w,h[m*3+1]=_/w,h[m*3+2]=y/w}for(let m=0;m<2;m++){for(let g=0;g<3;g++){let d=0;for(let v=0;v<=p;v++)d+=h[v*3+g],l[v*3+g]=d}for(let g=0;g<t;g++){let d=Math.min(u,p-g),v=g-d-1,_=k(0,.5,s[t]-s[g]),y=0;for(let w=0;w<3;w++){let E=l[(g+d)*3+w]-(v>=0?l[v*3+w]:(v+1)*e[w]);o[g*3+w]=tt(h[g*3+w],E/(2*d+1),_),y+=o[g*3+w]**2}y=Math.sqrt(y)||1;for(let w=0;w<3;w++)o[g*3+w]/=y}for(let g=0;g<t*3;g++)h[g]=o[g]}let x=[e[0]-h[0],e[1]-h[1],e[2]-h[2]];for(let m=0;m<t;m++){let g=1-k(.05,1.3,s[m]),d=0;for(let v=0;v<3;v++)h[m*3+v]+=x[v]*g,d+=h[m*3+v]**2;d=Math.sqrt(d)||1;for(let v=0;v<3;v++)h[m*3+v]/=d}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,a=this.terrain,o=this.headLength,h=this.head.matrix.elements,l=this.head.position,c=1-k(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),f=M=>1-k(.06*o,.06*o+.95,M),p=Math.min(16,this.length*.92),x=[h[8]/o,h[9]/o,h[10]/o],m=this.pin||(this.pin=new Float32Array(3)),g=1;for(;g<t-2&&s[g]<p;)g++;for(let M=0;M<3;M++)m[M]=l.getComponent(M)-e[M];for(let M=0;M<=g;M++){let I=1-k(0,1.9,s[M]),L=f(s[M])**3;for(let U=0;U<3;U++){let C=e[M*3+U]+m[U]*I;e[M*3+U]=tt(C,l.getComponent(U)-x[U]*s[M],L)}}this.supple(g,x);for(let M=0;M<=t;M++)u[M]=tt(n[M],bs.w*o,f(s[M]));this.touching();let d=this.mesh.geometry,v=d.attributes.aTouch.array,_=this.beside,y=d.attributes.position.array,w=d.attributes.normal.array,E=d.attributes.uv.array,A=this.shade.geometry.attributes.position.array,R=this.shade.geometry.attributes.color.array,b=this.section,S=xr+1;for(let M=0;M<=t;M++){let I=Math.max(0,M-1)*3,L=Math.min(t,M+1)*3,U=e[I]-e[L],C=e[I+1]-e[L+1],P=e[I+2]-e[L+2],O=Math.hypot(U,C,P)||1;U/=O,C/=O,P/=O,M<g&&(U=this.way[M*3],C=this.way[M*3+1],P=this.way[M*3+2]);let N=-P,V=0,j=U;O=Math.hypot(N,j)||1,N/=O,j/=O;let ot=-C*j,B=P*-N+U*j,$=C*N;B<0&&(ot=-ot,B=-B,$=-$);let st=f(s[M]);if(st>0&&this.dead){let Lt=this.dead*.5*st,z=Math.cos(Lt),T=Math.sin(Lt),q=N,Q=V,ct=j;N=q*z-ot*T,V=Q*z-B*T,j=ct*z-$*T,ot=ot*z+q*T,B=B*z+Q*T,$=$*z+ct*T}let ht=Math.max(0,M-1),G=Math.min(t,M+1),Z=nt((u[G]-u[ht])/(s[G]-s[ht]||1),-.7,.7),K=o*(s[M]<.05*o?.97:.997),at=Math.max(0,M-4)*3,J=Math.min(t,M+4)*3,lt=Xt(Math.atan2(e[at+2]-e[M*3+2],e[at]-e[M*3])-Math.atan2(e[M*3+2]-e[J+2],e[M*3]-e[J]))||0,pt=M>4&&M<t-4?nt(lt*.16,-.09,.09):0,F=1+(.012+.014*c)*Math.sin(this.time*1.5)*k(1,3,s[M])*k(11,5,s[M])+.013*(1-c)*Math.sin(s[M]*2.6+this.odometer*1.4)*k(1.4,3,s[M]),Dt=n[M]*F,Tt=e[M*3],St=e[M*3+1],xt=e[M*3+2],re=s[M]/.62,bt=a.height(Tt,xt);for(let Lt=0;Lt<S;Lt++){let z=b[Lt],T=M*S+Lt,q=1+pt*z.x,Q=z.x*Dt*q,ct=z.y*Dt,rt=z.nx,Ut=z.ny;if(st>0){let zt=Lt/xr*dt,Ft=-Math.sin(zt),ft=-Math.cos(zt),Rt=ft<0?bs.low:bs.top;Q=tt(Q,Ft*bs.w*K,st),ct=tt(ct,ft*Rt*K,st),rt=tt(rt,Ft,st),Ut=tt(Ut,ft,st)}y[T*3]=Tt+N*Q+ot*ct,y[T*3+1]=St+V*Q+B*ct,y[T*3+2]=xt+j*Q+$*ct,w[T*3]=N*rt+ot*Ut+U*Z,w[T*3+1]=V*rt+B*Ut+C*Z,w[T*3+2]=j*rt+$*Ut+P*Z,E[T*2]=Lt/xr*5,E[T*2+1]=re;let _t=.8*nt(1-(y[T*3+1]-bt)/(n[M]*.5))*nt(.35-Ut*1.2);for(let zt=_[M*2];zt<_[M*2+1];zt++){let Ft=this.pairs[zt]*3,ft=Math.hypot(y[T*3]-e[Ft],(y[T*3+1]-e[Ft+1])*1.08,y[T*3+2]-e[Ft+2])-n[Ft/3];_t=Math.max(_t,nt(1-ft/(n[M]*.6)))}v[T]=_t}let Ot=i[M]<yt-.4,de=.62*k(1.4,.1,i[M]-n[M]-(Ot?bt:Math.max(bt,yt)))*(Ot?.8:k(-.5,-.12,bt))*(M&&M<t?1:0);for(let Lt=0;Lt<5;Lt++){let z=(Lt-2)*.5*(n[M]*1.75+.06),T=Tt+N*z-.1*n[M],q=xt+j*z+.1*n[M],Q=M*5+Lt;A[Q*3]=T,A[Q*3+1]=a.height(T,q)+.035,A[Q*3+2]=q,R[Q*4]=R[Q*4+1]=R[Q*4+2]=0,R[Q*4+3]=Lt===0||Lt===4?0:Lt===2?de:de*.72}}for(let M of["position","normal","uv","aTouch"])d.attributes[M].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}pose(t){let e=this.speed>.1?this.travel+Xt(this.heading-this.travel)*.45+nt(this.spin*.07,-.35,.35)+Gt(this.time*.8,21)*.09:this.travel+Gt(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+nt(Xt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+Xt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),this.headSpace(this.headYaw)<0){let u=-9,f=this.headYaw;for(let p=0;p<=40;p++)for(let x of[1,-1]){let m=this.headYaw+x*p*.04,g=Math.min(0,this.headSpace(m))-Math.max(0,Math.abs(Xt(m-this.travel))-1.1);g>u+1e-4&&(u=g,f=m)}this.headYaw=Hd(this.headYaw,f,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.height(n.x,n.z),yt-.05-this.sunk),a=this.y[0]+.035*i,o=Math.atan2(s+i*.165-a,i*.7),h=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,l=Math.max(o,this.dead?-.4:Math.max(-.32-.3*k(0,.5,this.sunk),h)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+Gt(this.time*.4,9)*.05),c=l;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-a,this.brow[u]))));this.pitch=Et(this.pitch,c,c>l?24:12,t),this.head.position.set(this.pos.x,a,this.pos.z),this.head.scale.setScalar(i),Mf.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.headShade.position.set(tt(this.pos.x,n.x,.5),s+.05,tt(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=a-s<.8&&s>yt-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(nt(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,a=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let h=0;h<n;h++){let l=h/(n-1),c=Math.max(0,l-.58)/.42,u=(o?1:-1)*c*c*.1,f=.9+l*s,p=-.012+a*l*l*s*.8,x=tt(.017,.004,l);for(let m=0;m<2;m++)i.setXYZ((o*n+h)*2+m,u+(m?x:-x),p,f)}i.needsUpdate=!0}};var wf=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function k1(r){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Ie(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let h=0;h<420;h++){let l=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,l,c,c*.6,i()*3,0,dt),e.fill()}let s=new ui(t);s.mapping=Js,s.colorSpace=Oe;let a=new ar(r),o=a.fromEquirectangular(s).texture;return s.dispose(),a.dispose(),o}var Oc=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,m)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let g=n.createRadialGradient(10,62,4,30,62,m);g.addColorStop(0,"#0d3f9e"),g.addColorStop(.45,"#1f7df2"),g.addColorStop(.72,"#46b4ff"),g.addColorStop(.86,"#0c1c44"),g.addColorStop(1,"#08090d"),n.fillStyle=g,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let d=-4;d<6;d++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+d*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let a=new ui(i);a.colorSpace=Oe;let o=new Vt,h=[],l=[],c=[];for(let x of[-1,1]){let m=h.length/3;h.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),l.push(0,1,1,1,0,0,1,0),c.push(m,m+2,m+1,m+1,m+2,m+3)}o.setAttribute("position",new Mt(h,3)),o.setAttribute("uv",new Mt(l,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new si(u,1).setUsage(di)),this.phase=u;let f=ue(new ce({map:a,side:fe,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:a,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new $e(o,f,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=f.userData.depth,t.add(this.mesh);let p=Ie(6);this.list=Array.from({length:e},()=>({a:p()*dt,x:p.range(-22,22),z:p.range(-14,14),y:p.range(1,2.6),t:p()*50,flap:0}))}update(t,e,i){let n=new Ae,s=1-k(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((a,o)=>{a.t+=t;let h=k(.2,.7,Gt(a.t*.6,o));a.flap+=t*tt(19,3,h),this.phase[o]=tt(Math.sin(a.flap)*1.15+.3,.32,h*.8),a.a+=Gt(a.t*.55,o*7)*t*3.4;let l=Math.hypot(a.x-e.x,a.z-e.z);l>15&&(a.a+=Math.sin(Math.atan2(e.z-a.z,e.x-a.x)-a.a)*t*2.4),l>36&&(a.x=e.x+Math.cos(o*2.4)*24,a.z=e.z+Math.sin(o*2.4)*24),a.x+=Math.cos(a.a)*t*2.1,a.z+=Math.sin(a.a)*t*2.1;let c=Math.max(i.groundHeight(a.x,a.z),yt)+1.5+Gt(a.t*.4,o*3)*1.2+Math.sin(a.flap)*.05;a.y=Et(a.y,c,3,t),n.position.set(a.x,a.y,a.z),n.rotation.set(-.2,Math.PI/2-a.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},Hc=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new $e(i[n],ue(new nn({map:e.map,side:fe,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Ae,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let a of this.list){a.t-=t;let o=1;if(a.state==="wait"){if(a.t<=0){let h=Math.random()*dt,l=2+Math.sqrt(Math.random())*13;a.x=e.x+Math.cos(h)*l,a.z=e.z+Math.sin(h)*l,a.y=7+Math.random()*3,a.a=Math.random()*dt,a.p=Math.random()*dt,a.size=.26+Math.random()*.24,a.rate=2.1+Math.random()*.9,a.state="fall",a.born=0}o=0}else if(a.state==="fall"){a.p+=t*a.rate,a.born+=t,o=k(0,.5,a.born);let h=Math.cos(a.p);a.x+=(Math.cos(a.a)*h*1.25+.28)*t,a.z+=(Math.sin(a.a)*h*1.25+.19)*t,a.y-=(.55+.75*h*h)*t,a.a+=t*.35,a.tip=Math.sin(a.p)*.75;let l=i.height(a.x,a.z),c=l<yt-.03,u=Math.max(l,yt)+.03;a.y<=u&&(a.y=u,a.state=c?"float":"rest",a.t=14+Math.random()*12,c&&n.ripple(a.x,a.z,.22))}else{if(a.tip=Et(a.tip,0,5,t),o=k(0,1.5,a.t),a.state==="float"&&Pe(a.x,a.z)<1)a.a+=t*.05,a.y=yt+.02;else if(a.state==="float"){let h=a.x-pi(a.z);a.z+=.42*t,a.x=pi(a.z)+h*(1-t*.05)+Math.sin(a.p+=t)*.03*t,a.a+=t*.22,a.y=yt+.025+Math.sin(a.p*1.7)*.008,i.height(a.x,a.z)>yt&&(a.state="rest")}a.t<=0&&(a.state="wait",a.t=Math.random()*5)}o&&(s.position.set(a.x,a.y,a.z),s.rotation.set(a.tip||0,-a.a,(a.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(a.size||0))),s.updateMatrix(),this.sets[a.i%2].setMatrixAt(a.i>>1,s.matrix)}for(let a of this.sets)a.instanceMatrix.needsUpdate=!0}},Vc=class{constructor(t){let e=new $s(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:te.uTime},this.mesh=new Qt(e,new Re({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:fe,blending:ji,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=te.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=Et(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(te.uTime.value*4.2)),this.mesh.visible=this.show>0}};function B1(r){let e=Ie(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Vt;n.setAttribute("position",new ee(i,3));let s={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun,uAt:{value:new H},uScale:{value:1},uShow:{value:1},uTint:{value:new jt(1,.95,.7)}},a=new Xi(n,new Re({uniforms:s,transparent:!0,depthWrite:!1,blending:ji,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));a.frustumCulled=!1,r.add(a);let o=new Xe(1,1),h=new $e(o,new Re({uniforms:s,transparent:!0,depthWrite:!1,side:fe,blending:ji,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),l=new qt;for(let c=0;c<40;c++)l.makeScale(e.range(.8,2.8),1,1),l.setPosition(e.range(-50,50),0,e.range(-50,50)),h.setMatrixAt(c,l);return h.frustumCulled=!1,h.renderOrder=4,r.add(h),{motes:a,shafts:h,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Nh=class{constructor(t,e){this.renderer=new hh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=yo,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xr,this.scene=new zr,this.scene.background=new jt(4875334),this.scene.fog=new Ur(4875334,.02),this.camera=new li(46,1,.3,170),this.focus=new H,this.tier=e,this.quality=wf[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;te.uGobo.value=Vd();let s=!0,a=()=>{s&&!_s.warm(this.tier>1,12)&&setTimeout(a,4)};setTimeout(a);try{this.assets=await Kd(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=k1(n),i.environmentIntensity=.62,this.sun=new qr(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let h=new Gr(12179124,4867110,2.3);i.add(h),this.weather=new Mh(i,this.sun,h),this.terrain=new fh,this.trail=new uh;let l=Xd(this.terrain,o);i.add(l,jd(this.terrain,o)),this.ring=$d(this.terrain,o),i.add(this.ring),this.flora=new _h(i,this.terrain,this.assets),this.water=new mh(i),this.pool=new vh(i,this.terrain,this.assets,this.water),this.python=new Fh(i,this.terrain,this.trail),this.butterflies=new Oc(i),this.air=B1(i),this.drift=new Hc(i,this.flora.litter),this.beacon=new Vc(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return _s.warm(this.tier>1,t)}setTier(t,e){if(t=nt(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=wf[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let a=i*2/this.quality.shadow,o=ta,h=new H(0,0,1).cross(o).normalize(),l=o.clone().cross(h),c=new H(t,0,e),u=Math.round(c.dot(h)/a)*a,f=Math.round(c.dot(l)/a)*a;n.target.position.copy(h).multiplyScalar(u).addScaledVector(l,f),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(l)}update(t,e,i){this.time+=t,te.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),te.uFocus.value.copy(this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var kh=9;function O1(){let r=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),a=(u,f)=>(r.push(...u),t.push(...f),r.length/3-1);for(let u=0;u<=18;u++){let f=u/18,p=.5-f*.78,x=Math.max(.004,.165*s(f*.93)+.028*k(.55,1,f)),m=Math.max(.004,.082*s(f*.96)+.008*k(.6,1,f));for(let g=0;g<=12;g++){let d=g/12*dt,v=Math.cos(d),_=Math.sin(d),y=.9+.1*Math.sin(f*60+g%2*3),w=k(.15,.85,v),E=k(-.1,-.9,v),A=[tt(.62,.16,w),tt(.58,.2,w),tt(.36,.08,w)].map((b,S)=>tt(b,[.86,.84,.74][S],E)*y),R=Math.max(k(.045,.02,Math.abs(f-.27)),k(.05,.02,Math.abs(f-.6))*.9,k(.04,.015,Math.abs(f-.93))*.7)*(1-E*.7);A=A.map(b=>b*(1-.84*R)),a([_*m,v*x+.006*Math.sin(f*3),p],A)}}for(let u=0;u<18;u++)for(let f=0;f<12;f++){let p=u*13+f;e.push(p,p+1,p+12+1,p+1,p+12+2,p+12+1)}let o=(u,f,p)=>{let x=u.map(([m,g,d],v)=>a([m,g,d],v===0?f:p));for(let m=1;m<x.length-1;m++)e.push(x[0],x[m],x[m+1])},h=[.62,.15,.06],l=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],h,l),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],h,l),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],h,l);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],h,l),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],h,l);for(let u of[-1,1])for(let[f,p,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let m=a([u*(p+.004),.035,.385],x),g=r.length/3;for(let d=0;d<=10;d++)a([u*(p-.01),.035+Math.sin(d/10*dt)*f,.385+Math.cos(d/10*dt)*f],x);for(let d=0;d<10;d++)e.push(m,g+d,g+d+1)}let c=new Vt;return c.setAttribute("position",new Mt(r,3)),c.setAttribute("color",new Mt(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var Bh,Oh=class{constructor(t,e){this.scene=t,this.terrain=e,Bh||(Bh={g:O1(),m:ue(new ce({vertexColors:!0,side:fe,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=Bh.g.clone();this.swim=new si(new Float32Array(kh*3),3).setUsage(di),i.setAttribute("aSwim",this.swim),this.mesh=new $e(i,Bh.m,kh),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new Ae,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:kh},(n,s)=>{let a={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{a.gone=!0,a.away=14+Math.random()*8}};return this.settle(a),a})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*dt,s=Math.sqrt(Math.random())*(It.r-2.2);if(t.x=It.x+Math.cos(n)*s,t.z=It.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*dt,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=yt-tt(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-It.x,n.z-It.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let a=this.o,o=this.t;for(let h of this.fish){if(h.gone){h.away-=t,h.away<=0&&s>4&&this.settle(h,e),a.scale.setScalar(0),a.updateMatrix(),this.mesh.setMatrixAt(h.i,a.matrix);continue}n=i&&Math.hypot(h.x-i.x,h.z-i.z,h.y-i.y)-i.noise*2<Math.hypot(h.x-e.x,h.z-e.z,h.y-e.y)-e.noise*2?i:e;let l=h.x-n.x,c=h.z-n.z,u=Math.hypot(l,c,(h.y-n.y)*1.4),f=1.7+n.noise*2.9;h.fear=u<f?Math.min(1,h.fear+t*5):Math.max(0,h.fear-t*.7);let p=Pe(h.x+Math.cos(h.yaw)*.7,h.z+Math.sin(h.yaw)*.7),x=this.fish[(h.i+3)%kh],m=h.yaw+Gt(o*.32+h.i*7.7,h.i*3.1)*1.5;!x.gone&&h.i%3&&(m+=nt(Xt(Math.atan2(x.z-h.z,x.x-h.x)-h.yaw),-.6,.6)*k(1.2,3,Math.hypot(x.x-h.x,x.z-h.z))*.7),h.fear>.2&&(m=Math.atan2(c,l)+Gt(o*1.3,h.i*5)*.9);let g=Math.atan2(It.z-h.z,It.x-h.x);p>-1.9&&(m+=Xt(g+(h.i%2?.9:-.9)-m)*k(-1.9,-1.1,p));let d=nt(Xt(m-h.yaw)*3,-1,1)*(1.5+h.fear*5.5);h.yaw=Xt(h.yaw+d*t),h.bend=Et(h.bend,nt(-d*.13,-.5,.5),9,t);let v=.45+.55*k(-.2,.4,Gt(o*.7,h.i*9));h.speed=Et(h.speed,h.fear>.2?4.1:.55*v+.12,h.fear>.2?9:2,t),h.x+=Math.cos(h.yaw)*h.speed*t,h.z+=Math.sin(h.yaw)*h.speed*t;let _=Pe(h.x,h.z)+.95;_>0&&(h.x+=Math.cos(g)*_,h.z+=Math.sin(g)*_);let y=this.terrain.groundHeight(h.x,h.z),w=nt(tt(y+.45,yt-.35,.5+.5*Gt(o*.13+h.i*4,h.i)),y+.28,yt-.22),E=h.y;h.y=Et(h.y,w,1.1,t),h.pitch=Et(h.pitch,nt((h.y-E)/Math.max(t,.001)*.8,-.5,.5),4,t),h.phase+=(4+h.speed*9)*t,this.swim.setXYZ(h.i,h.phase,.16+.13*k(.3,2.5,h.speed),h.bend),a.position.set(h.x,h.y,h.z),a.rotation.set(-h.pitch,Math.PI/2-h.yaw,h.bend*.3),a.scale.setScalar(h.size),a.updateMatrix(),this.mesh.setMatrixAt(h.i,a.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var ua=yt-.36*Oi,H1=60,Sf=2.4,V1=14,G1=.05,da=12,Ef=new Fn,W1=new qt,Tf=new ni,Hh=class{constructor(t,e,i){ga(this,"near",(t,e)=>{if(this.state==="away")return 9;let i=this.croc,n=i.p,s=this.world.python;if(Math.abs(t-i.x)>9||Math.abs(e-i.z)>9)return 9;let a=9,o=s.y&&Math.abs(t-s.pos.x)+Math.abs(e-s.pos.z)<5?s.y[0]:null,h=s.headLength*.22+.04;for(let l=0;l<n.length-1;l++){let c=n[l],u=n[l+1],f=u.x-c.x,p=u.z-c.z,x=nt(((t-c.x)*f+(e-c.z)*p)/(f*f+p*p+1e-6)),m=Math.hypot(t-c.x-f*x,e-c.z-p*x),g=tt(i.w[l],i.w[l+1],x);if(m-g>a)continue;let d=m-g;if(o!==null){let v=Math.abs(o-tt(c.y,u.y,x))/(tt(i.h[l],i.h[l+1],x)+h);if(v>=1)continue;d=m-g*Math.sqrt(1-v*v)+k(.72,1,v)*2}d<a&&(a=d)}return Math.min(9,a)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.blood=new Uh(t.scene,t.terrain,t.water),this.croc=new _s(t.scene,t.terrain,t.tier>1),this.state="away",this.t=0,this.time=0,this.aware=0,this.cool=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.terrain.guest=this.near,this.terrain.hulk=null,t.guest=this.croc,t.renderer.compileAsync?.(this.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){this.blood.dispose(),this.croc.gore.value=0,this.croc.grip=this.world.python.held=null,this.terrain.hulk=this.terrain.guest=this.world.guest=null,this.croc.dispose()}site(){let t=this.terrain,e=(a,o)=>{let h=It.r;for(let l=0;l<8;l++)h+=(o-Pe(It.x+Math.cos(a)*h,It.z+Math.sin(a)*h))*.8;return[It.x+Math.cos(a)*h,It.z+Math.sin(a)*h]},i=null,n=-1e9,s=[[-1.3,-3],[-1.02,-1.7],[-.76,-.35],[-.5,.95],[-.22,1.95],[.08,2.25],[.38,1.95],[.66,.95],[.92,-.4],[1.16,-1.8],[1.36,-3]];for(let a=0;a<48;a++)for(let o of[1,-1]){let h=a/48*dt,l=s.map(([p,x])=>e(h+p*o,x)),c=9,u=0;for(let p=0;p<l.length;p++){let x=l[p],m=l[Math.min(p+1,l.length-1)];for(let g=0;g<3;g++){let d=tt(x[0],m[0],g/3),v=tt(x[1],m[1],g/3);c=Math.min(c,t.still(d,v),on(d,v)+.2),p>2&&p<7&&(u=Math.max(u,Math.abs(t.height(d,v)-t.height(l[5][0],l[5][1]))))}}let f=Math.min(c,1.7)-u*.8;f>n&&(n=f,i={lane:l,stop:5,room:c,steep:u})}return i.room>1?i:null}get biting(){return this.state==="lunge"||this.state==="hold"||this.state==="release"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="away"||this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return Ef.setFromProjectionMatrix(W1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),Ef.intersectsSphere(Tf.set(Tf.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,a=s.c,o=9,h=-1;for(let l=0;l<=s.rings;l+=2){let c=Math.hypot(a[l*3]-t,a[l*3+2]-e)-s.r[l];c<o&&Math.abs(a[l*3+1]-i)<n&&(o=c,h=l)}return this.at=h,o}swim(t,e,i,n,s=-3.1){let a=this.croc,o=i,h=Pe(a.x,a.z),l=Math.atan2(It.z-a.z,It.x-a.x);if(h>s-1.4&&Math.cos(e-l)<.2&&(e=Xt(l+nt(Xt(e-l),-1.2,1.2)*(1-k(s-1.4,s,h)*.6))),!this.biting){let u=a.head,f=a.yaws[0],p=Math.min(this.body(u.x+Math.cos(f)*.4,u.z+Math.sin(f)*.4,u.y),this.body(u.x+Math.cos(f)*1.5,u.z+Math.sin(f)*1.5,u.y)+.2);p<.7&&(o*=k(.05,.7,p),!this.angry&&p<.3&&(o=-.35,e=a.yaw+this.side*.8))}let c=nt(Xt(e-a.yaw)*2.2,-1,1)*n;this.biting||(c*=this.berth(Math.sign(c))),a.turn=Et(a.turn,c,4,t),a.speed=Et(a.speed,o*(1-.55*k(.5,2,Math.abs(Xt(e-a.yaw)))),o>a.speed?this.state==="lunge"?9:1.4:2.2,t),a.stand=0,h>s&&!this.biting&&(a.x+=Math.cos(l)*Math.min(h-s,t*.9),a.z+=Math.sin(l)*Math.min(h-s,t*.9))}berth(t){let e=this.croc,i=-Math.sin(e.yaw)*t,n=Math.cos(e.yaw)*t,s=9;for(let[a,o]of[[0,1],[1,1],[6,-1],[9,-1],[12,-1]]){let h=e.p[a],l=e.w[a]+.15;s=Math.min(s,this.body(h.x+i*l*o,h.z+n*l*o,h.y,.8))}return k(-.05,.45,s)}follow(t,e,i){let n=this.bank.lane,s=this.croc,a=n[Math.min(this.step,n.length-1)],o=Math.hypot(a[0]-s.x,a[1]-s.z);o<1&&this.step<e&&this.step++;let h=Math.atan2(a[1]-s.z,a[0]-s.x),l=Xt(h-s.yaw),c=s.head,u=s.yaws[0],f=Math.sign(l),p=-Math.sin(s.yaw)*f,x=Math.cos(s.yaw)*f,m=k(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),g=9;for(let _ of[0,1,2]){let y=s.p[_],w=s.w[_]+.25;g=Math.min(g,this.body(y.x+p*w,y.z+x*w,y.y)-.05)}for(let _ of[4,6,8,10]){let y=s.p[_],w=s.w[_]+.2;g=Math.min(g,this.body(y.x-p*w,y.z-x*w,y.y)-.05)}this.shut=Math.min(m,k(0,.4,g));let d=9;for(let _ of[1,2,3,4])d=Math.min(d,this.body(s.p[_].x,s.p[_].z,s.p[_].y)-s.w[_]);let v=m<.2&&this.body(s.p[da].x-Math.cos(s.yaws[da-1])*.4,s.p[da].z-Math.sin(s.yaws[da-1])*.4,s.p[da].y)>.3;return s.turn=Et(s.turn,nt(l*1.8,-.62,.62)*(.25+.75*m)*k(0,.4,g),9,t),s.speed=Et(s.speed,v?-.35:i*m*k(-.12,.12,d)*(1-.7*k(.6,1.6,Math.abs(l))),4,t),this.step>=e&&o<1}update(t,e,i){let n=this.croc,s=this.terrain,a=this.world.python,o=a.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let h=Math.hypot(o.x-It.x,o.z-It.z);if(this.state==="away"){this.terrain.hulk=null,this.time>H1&&!i&&h>It.r+3&&(h>36||!this.seen(It.x,yt,It.z,It.r+1))&&this.arrive();return}n.group.visible=Math.hypot(n.x-this.world.camera.position.x,n.z-this.world.camera.position.z)<52;let l=n.head,c=o.x-l.x,u=o.z-l.z,f=Math.hypot(c,u),p=Pe(o.x,o.z)<-.35,x=a.y[0],m=this.state==="bask"||this.state==="haul"?.45:1;p&&!i&&this.cool<=0&&!this.biting?this.aware=nt(this.aware+t*m*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,f/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&n.group.visible&&h<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc","seen"));let g=this.state==="float"||this.state==="sink",d=0,v=0,_=0,y=ua;if(n.shake=0,n.thrash=0,g)if(this.aware>=1)this.stalk();else{let E=this.state==="sink",A=Math.max(0,Gt(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let S=Math.random()*dt,M=Math.random()*2.2;this.x=It.x+Math.cos(S)*M,this.z=It.z+Math.sin(S)*M}let R=Math.atan2(this.z-n.z,this.x-n.x),b=Math.hypot(this.x-n.x,this.z-n.z)<1.3;this.swim(t,b?n.yaw:R,b?0:E?.5:.35+A*.5,.55),y=E?s.groundHeight(n.x,n.z)+.1:ua,this.aware>.35&&(d=nt(Xt(Math.atan2(u,c)-n.yaw),-.6,.6)*k(.35,.8,this.aware)),E&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(l.x,l.y+.1,l.z,.02+Math.random()*.03),this.t>this.long&&(!E&&this.time>this.sun&&this.bank&&!p&&this.free()?this.go("haul"):this.go(E?"float":"sink",E?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=k(.1,.5,n.p[2].y-(yt-.1*Oi)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>45&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=Et(n.speed,0,4,t),n.turn=Et(n.turn,0,4,t),n.stand=0;let E=Xt(Math.atan2(u,c)-n.yaw),A=f<5.6+a.headLength&&!i;_=k(8,11,this.t)*(.5+.1*Math.sin(this.time*.7)),v=_,A?(this.hiss||(this.hiss=.01,this.sound.hiss(l.x,l.z),this.tell("croc","hiss")),this.hiss+=t,d=nt(E,-.85,.85),v=.6,_=.75,this.hiss>1.1&&f<1.9+a.headLength*.5&&Math.abs(E)<1&&this.cool<=0&&(this.go("snap"),this.aim=E,this.sound.snap(l.x,l.z,1))):this.hiss&&(this.hiss+=t,f>9&&(this.hiss=0,this.t>12&&(this.t=this.long))),(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let E=this.t,A=this.pick(2.4);A>=0&&E<.3&&(this.aim=Xt(Math.atan2(a.c[A*3+2]-l.z,a.c[A*3]-l.x)-n.yaw)),d=nt(this.aim,-.9,.9),v=.15,_=E<.4?1.1:0,n.speed=Et(n.speed,E<.4?6:0,16,t),n.stand=1,A>=0&&(n.grip={s:a.s[A],room:1.1}),E>.1&&E<.45&&this.touch(.2)?this.seize(28,!0):E>.75&&(this.cool=7,this.go("leave"))}else if(this.state==="leave"){let E=this.bank.lane;if(!this.step){let A=1e9;E.forEach((R,b)=>{let S=Math.hypot(R[0]-n.x,R[1]-n.z);S<A&&b<E.length-1&&(A=S,this.step=b+1)})}n.stand=k(.1,.5,n.p[2].y-(yt-.1*Oi)),(this.follow(t,E.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10)),this.aware>=1&&Pe(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let E=Math.atan2(u,c),A=Math.abs(Xt(E-n.yaw));if(this.swim(t,E,A<.9?tt(.35,1.3,k(0,Sf,this.t))*k(2.2,3.8,f):0,1.05,-2.4),d=nt(Xt(E-n.yaw),-.6,.6),y=nt(x+.05,s.groundHeight(n.x,n.z)+.2,ua+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let R of[1,3])n.p[R].y>yt-.7*Oi&&this.world.water.ripple(n.p[R].x+(Math.random()-.5)*.6,n.p[R].z+(Math.random()-.5)*.6,.9);for(let R=0;R<3;R++)this.world.pool.bubble(l.x+(Math.random()-.5)*.3,l.y+.1,l.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!p||i?this.calm(i?"end":"lost",6):this.t>Sf&&A<.3&&f<6.8?(this.go("lunge"),this.sound.lunge(l.x,l.z),l.y>yt-.8*Oi&&this.world.water.splash(l.x,l.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let E=this.pick(4),A=Math.max(0,E)*3,R=this.mouth(E),b=E<0?o.x:a.c[A],S=E<0?o.z:a.c[A+2],M=E<0?x:a.c[A+1],I=Math.atan2(S-n.p[1].z,b-n.p[1].x),L=Math.hypot(b-R.x,S-R.z);this.swim(t,I,9.4,1.25,-2.2),n.speed=Math.max(n.speed,1),d=nt(Xt(I-n.yaw),-.45,.45),y=nt(M-G1+.05,s.groundHeight(n.x,n.z)+.2,ua+.3),n.quick=3,_=1.15*k(0,.16,this.t),n.thrash=1;let U=Pe(n.x,n.z)+1.9;if(U>0){let C=Math.atan2(It.z-n.z,It.x-n.x);n.x+=Math.cos(C)*U,n.z+=Math.sin(C)*U}n.grip=E<0?null:{s:a.s[E],room:1.2},L<1.6&&(n.speed=Math.min(n.speed,1+L*5)),!i&&this.touch(.16)?this.seize(a.s[E]<a.length*.45?45:25,!1):(this.t>.78||Pe(o.x,o.z)>.5)&&(this.sound.snap(l.x,l.z,.7),this.calm(i?"end":"missed",8))}else if(this.state==="hold"){let E=this.hurt,A=this.loop(E.s),R=this.t;n.speed=Et(n.speed,0,9,t),n.turn=Et(n.turn,0,6,t),n.shake=k(.08,.25,R)*k(1.15,.8,R)*.8,d=this.held,_=2*Math.asin(Math.min(.95,.8*a.r[A]/this.far))/.78,y=n.level[0],a.speed*=Math.exp(-6*t),R>1.15&&this.go("release"),!this.ashore&&(this.wisp=(this.wisp||0)-t)<0&&(this.wisp=.11,this.blood.puff(a.c[A*3]+(Math.random()-.5)*.5,a.c[A*3+1]+(Math.random()-.3)*.4,a.c[A*3+2]+(Math.random()-.5)*.5,.2+Math.random()*.2,.6,7,(Math.random()-.5)*.9,.05,(Math.random()-.5)*.9))}else if(this.state==="release"){_=this.t<.5?1.1:tt(1.1,0,k(.5,1.3,this.t)),d=this.held,n.shake=0;let E=1;for(let A of[6,9,12]){let R=n.p[A];E=Math.min(E,k(-.02,.5,this.body(R.x-Math.cos(n.yaw)*.5,R.z-Math.sin(n.yaw)*.5,R.y,.8)-n.w[A]))}n.speed=Et(n.speed,this.t>.15?-1.5*E:0,6,t),n.turn=Et(n.turn,0,6,t),y=n.level[0],this.ashore&&(n.stand=1),this.t>1.5&&(this.cool=V1,this.aware=0,this.ashore?(this.cool=7,this.go("leave")):(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=It.x*2-o.x,this.z=It.z*2-o.z,this.hop=9,this.t=.2))}n.look=Et(n.look,d,this.state==="snap"?18:2.6,t),n.nod=Et(n.nod,v,4,t),n.gape=Et(n.gape,_,this.biting||this.state==="snap"?22:1.8,t),n.goal=y,n.quick=this.state==="lunge"?3:this.angry?1.6:.7;let w=n.press;if(!this.biting){let E=Math.min(1,t*5),A=n.swim;n.x+=nt(w.x*E,-t*.7,t*.7)*A,n.z+=nt(w.z*E,-t*.7,t*.7)*A,n.level[0]+=nt(w.y*2,-.8,.8)*t*A}w.x=w.y=w.z=0,n.move(t),this.clasp(t),s.hulk=h<26?n:null,n.gore.value=Math.max(0,n.gore.value-t*(n.swim>.5?.16:.06)),this.blood.update(t,a)}loop(t){let e=this.world.python,i=1;for(;i<e.rings-1&&e.s[i]<t;)i++;return i}mouth(t){let e=this.world.python;return this.far=nt((t<0?.4:e.r[t])*1.95,.85,1.35),this.croc.maw(this.far,this.m||(this.m=new H))}pick(t){let e=this.world.python,i=this.croc,n=i.yaws[0],s=Math.cos(n),a=Math.sin(n),o=this.mouth(-1),h=e.headLength+.75,l=e.length*.62,c=t,u=-1;for(let f=4;f<e.rings-4;f+=2){let p=e.s[f];if(p<h)continue;if(p>l)break;let x=f*3,m=e.c[x]-o.x,g=e.c[x+2]-o.z,d=e.c[x+9]-e.c[x-9],v=e.c[x+11]-e.c[x-7],_=Math.hypot(d,v)||1,y=Math.abs(d*s+v*a)/_;if(y>.86)continue;let w=Math.hypot(m,g)+y*.5+p*.05+(this.mark!==void 0&&Math.abs(p-this.mark)<.5?-.35:0);w<c&&(c=w,u=f)}return this.mark=u<0?void 0:e.s[u],this.prey=u}touch(t){let e=this.world.python,i=this.prey??-1;if(i<0)return!1;let n=i*3,s=this.mouth(i);return Math.hypot(e.c[n]-s.x,e.c[n+2]-s.z)<e.r[i]*.45+t&&Math.abs(e.c[n+1]-s.y)<e.r[i]+.3}seize(t,e){let i=this.world.python,n=this.croc,s=this.prey,a=s*3,o=n.yaws[0],h=i.c[a-3]-i.c[a+3],l=i.c[a-1]-i.c[a+5];this.ashore=e,this.held=n.look;let c=Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1;this.hurt=this.blood.open(i.s[s],c,i.r[s],1),this.hurt.film=.25,i.held={s:i.s[s],x:0,z:0,low:i.y[s]-.02,y:i.y[s],k:0},n.grip={s:i.s[s],room:1.2},n.gore.value=1,this.blood.burst(i.c[a],i.c[a+1],i.c[a+2],i.r[s]),this.go("hold"),this.bite(t)}clasp(t){let e=this.world.python,i=this.croc,n=e.held;if(n){let a=this.loop(n.s),o=a*3;if(this.state==="hold"){let h=this.mouth(a),l=h.x-e.c[o],c=h.z-e.c[o+2],u=k(0,.15,this.t);n.x+=l*.9*u,n.z+=c*.9*u;let f=Math.hypot(n.x,n.z);f>.6&&(n.x*=.6/f,n.z*=.6/f);let p=this.terrain.groundHeight(h.x,h.z)+e.r[a]+.17*Oi;n.y=Math.max(h.y,p),n.k=u,n.low=Math.min(p,n.low+t*1.6);let x=tt(.35,1,u);i.carry(-l*x,nt((e.c[o+1]-h.y)*x,-t*4,t*4),-c*x,t)}else{let h=Math.exp(-5*t);n.x*=h,n.z*=h,n.low-=t*1.2,n.k*=Math.exp(-3*t),n.k<.01&&Math.hypot(n.x,n.z)<.004&&n.low<this.terrain.groundHeight(e.c[o],e.c[o+2])&&(e.held=null)}}let s=i.grip;if(s&&this.state!=="hold"&&this.state!=="lunge"&&this.state!=="snap"){let a=i.p[0],o=i.p[1],h=o.x-a.x,l=o.z-a.z,c=!0;for(let u=0;u<=e.rings&&c;u+=2){if(Math.abs(e.s[u]-s.s)>s.room)continue;let f=e.c[u*3],p=e.c[u*3+2],x=nt(((f-a.x)*h+(p-a.z)*l)/(h*h+l*l+1e-6));Math.hypot(f-a.x-h*x,p-a.z-l*x)<tt(i.w[0],i.w[1],x)+e.r[u]+.02&&Math.abs(e.y[u]-a.y)<.3+e.r[u]&&(c=!1)}c&&(i.grip=null)}}arrive(){let t=this.croc,e=this.world.python.pos,i=Math.atan2(It.z-e.z,It.x-e.x);t.place(It.x+Math.cos(i)*1.2,It.z+Math.sin(i)*1.2,Math.random()*dt,ua),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return this.bank.lane.every(([t,e])=>this.body(t,e,yt,9)>2.8)}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=It.x,this.z=It.z,this.hop=5,this.t=.2,this.tell("croc",t)}};var Vh=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Te,this.body=new Te,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*dt,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new wh:new Sh,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),a=this.z-(e?.z??1e6),o=Math.hypot(s,a),h=Math.atan2(a,s);if(e&&!this.flee){let f=Math.cos(Xt(this.yaw-(h+Math.PI))),p=(this.kind==="mouse"?8.4:6.6)*e.noise*tt(.72,1.12,f*.5+.5);this.fear=nt(this.fear+t*(o<p?1.1+(1-o/p)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let l=this.flee>0,c=(f,p)=>!i||i(this.x+Math.cos(f)*p,this.z+Math.sin(f)*p),u=f=>{let p=l?h+(Math.random()-.5)*.9:Math.random()*dt;for(let x=0;x<9;x++){let m=p+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(m,f))return m}return null};if(this.kind==="frog"){if(this.hop){let m=this.hop;m.t+=t/m.time;let g=nt(m.t);this.x=tt(m.x0,m.x1,g),this.z=tt(m.z0,m.z1,g);let d=this.terrain.height(m.x1,m.z1);this.y=Math.max(tt(m.y0,d,g)+Math.sin(g*Math.PI)*m.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(g*Math.PI)*.5*k(0,.12,g)*k(1,.85,g),m.t>=1&&(this.hop=null,this.landed=.22,this.wait=l?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=Et(this.body.rotation.x,0,20,t),this.wait-=t,this.y=Et(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let m=l?2.9:n?1:1.5,g=u(m);g!=null?this.jump(g,m,l?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let f=!this.hop&&!this.flee,p=f&&this.wait<.18?1-this.wait/.18:0,x=Gt(this.t*.35,5);this.crouch=Et(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,p*.9,this.fear*.7),22,t),this.look=Et(this.look||0,f?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?nt(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*k(-.4,.2,Gt(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let f=0;l?(f=6.1,this.wait<=0&&(this.goal=u(3)??h+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),l||(f=this.run?1.9:0),n&&f&&(f=2.6),f&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=Et(this.speed,f,9,t),f&&(this.yaw+=Xt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let p=k(.2,2.5,this.speed),x=!p&&Math.sin(this.t*.7)>.55?1:0;this.upright=Et(this.upright||0,Math.max(x,this.fear*.6)*(1-p),6,t),this.y=Et(this.y,this.terrain.height(this.x,this.z),18,t);let m=(1-p)*(1-this.fear),g=Xt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=Et(this.bent||0,nt(-g*.07,-.5,.5),8,t),this.wash=Et(this.wash||0,this.upright>.5&&Gt(this.t*.5,4)>.1?m:0,6,t),this.gazed=Et(this.gazed||0,Gt(this.t*.6,8)*.7*m,9,t),this.model.pose({t:this.t,stride:this.stride,run:k(.1,.9,this.speed),gallop:k(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*k(-.1,.3,Gt(this.t*.9,2))*(.3+m),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function Af(r){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=Ie(r?9:4),n=(o,h,l,c,u,f,p)=>{e.save(),e.translate(o,h),e.rotate(l);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),m=e.createLinearGradient(-u/2,0,u/2,0);m.addColorStop(0,`rgb(${f.map(g=>g*.62|0)})`),m.addColorStop(.45,`rgb(${f})`),m.addColorStop(1,`rgb(${f.map(g=>g*.74|0)})`),e.fillStyle=m,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let g=0;g<p;g++)e.fillRect(-u,c*(.34+g/p*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",p&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let h=o*(.86+i()*.28);return[88*h|0,66*h|0,47*h|0]};if(r){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let h=0;h<24;h++){let l=566-h*24+o*7;n(l,128-o*21+Math.max(0,l-430)*.1+Math.abs(l-300)*.05,-.42*k(300,560,l),112-o*13,34,s(.74+o*.05),0)}}let a=new ui(t);return a.colorSpace=Oe,a.anisotropy=4,a}var Gh=class{constructor(t){let e=g=>ue(new ce({map:g,alphaTest:.5,side:fe,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let g of[1,-1]){let d=i.length/3;for(let v=0;v<=20;v++)for(let _=0;_<=8;_++){let y=v/20,w=_/8;if(i.push(g*(.02+y*2.75),.09*Math.sin(Math.min(1,w*1.7)*Math.PI)*(1-y*.6),.62-w*1.75),n.push(y,1-w),v<20&&_<8){let E=d+v*9+_;s.push(E,E+1,E+8+1,E+1,E+8+2,E+8+1)}}}let h=new Vt;h.setAttribute("position",new Mt(i,3)),h.setAttribute("uv",new Mt(n,2)),h.setIndex(s),h.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Qt(h,e(Af(!1)));let l=[Ue([0,0,-.05],[.21,.18,.62]),Ue([0,.07,.6],[.135,.13,.19])],c=Gn([0,.05,.74],[0,-.03,.86],.05,.012),u=Ki(g=>Gn([g*.1,-.12,-.05],[g*.15,-.38,.24],.05,.028)),f=Ki(g=>Gn([g*.15,-.38,.24],[g*.16,-.44,.4],.035,.008)),p=Eh((g,d,v)=>{let _=Se(Se(l[0](g,d,v),l[1](g,d,v),.13),c(g,d,v),.03);for(let y of[...u,...f])_=Se(_,y(g,d,v),.03);return _},(g,d,v)=>{let _=1+Gt(g*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:d<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(g)-.112,d-.1,v-.68)<.034?[.01,.006,0]:d<-.02?[.3*_,.235*_,.15*_].map(y=>Math.sin(v*46+g*9)>.55?y*.3:y):[.115*_,.062*_,.028*_]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Te;let x=new Qt(p,ue(new ce({vertexColors:!0,roughness:.85}),{tag:"hawk"})),m=new Xe(1.5,1);m.rotateX(-Math.PI/2),m.rotateY(Math.PI),m.translate(0,.02,-.95),m.setAttribute("uv",new Mt([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(m,e(Af(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,a,o=0,h=0,l=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,h,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let f=0;f<c.count;f++){let p=Math.abs(u[f*3]);c.setXYZ(f,u[f*3]*(1-o*.35),u[f*3+1]+Math.sin(a-p*.5)*p*p*.16*l+p*p*.035*(1-l)+p*.06,u[f*3+2]-o*p*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var fa=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new Vh(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],te.uPools.value.forEach(t=>{t.z=0}),te.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);te.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<yt-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},qh=class extends fa{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return _i(t,e)<-1.9&&on(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*ge.x,n=(Math.random()*2-1)*ge.z;let a=this.python.pos;if(this.open(i,n)&&Math.hypot(i-a.x,n-a.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=Et(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,a=this.prey.reduce((h,l)=>Math.min(h,Math.hypot(l.x-s.x,l.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=a<1.9?.55:0,i.update(t);for(let h of[...this.prey]){h.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),h.hop&&!h.heard&&(h.heard=!0,this.sound.hop(h.x,h.z)),h.hop||(h.heard=!1);let l=i.snout;if(Math.hypot(h.x-l.x,h.z-l.z)<.62+i.girth){let c=this.capture(h);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),f=this.spawn("mouse",u.x,u.z);u.remove(),f.leaves=11}}else h.leaves&&(h.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(h),1),h.remove())}this.stream(t),this.pools();let o=i.snout;if(_i(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},Wh=4.6,Xh=class extends fa{constructor(...e){super(...e,"survival");ga(this,"open",(e,i)=>Math.hypot(e,i)<He-3&&ms(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new Gh(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Oh(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.lurker=new Hh(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.lurker.dispose()}populate(e=20){let i=this.python.pos;for(let n=0;n<60;n++){let s=Math.random()*dt,a=e+Math.random()*17,o=i.x+Math.cos(s)*a,h=i.z+Math.sin(s)*a;if(this.open(o,h)&&this.prey.every(l=>Math.hypot(l.x-o,l.z-h)>6)){let l=this.prey.filter(c=>c.kind==="frog").length;this.spawn(l<7&&(this.prey.length-l>=4||Math.random()<.64)?"frog":"mouse",o,h);return}}}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let a of e.sunk>.4?this.shoal.fish:this.prey){if(a.gone)continue;let o=Math.hypot(a.x-i.x,a.z-i.z),h=Math.abs(Xt(Math.atan2(a.z-e.pos.z,a.x-e.pos.x)-e.headYaw));o>Wh+1.4||h>.75||o+h*4<s&&(s=o+h*4,n=a)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?Wh:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=Et(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?nt(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,Wh+.8):Wh,this.sound.strike());else if(i.phase==="launch"){let s=tt(38,22,nt(i.moved/i.reach)),a=Math.min(s*e,i.reach-i.moved),o=n.odometer,h=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,l=!1;for(let u=0;u<a&&!l;u+=.04){let f=Math.min(.04,a-u);h&&n.bend(Math.atan2(h.z-n.pos.z,h.x-n.pos.x),f),l=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,l||n.advance(Math.cos(n.heading)*f,Math.sin(n.heading)*f,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=l,i.moved+=a,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=nt((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(l||i.moved>=i.reach-.01||a>.1&&n.odometer-o<a*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=Et(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,a=Pe(s.x,s.z),o=this.near;this.near=a<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||a>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=nt(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let h=0;if(this.under){let l=this.strike?.aim||this.target();h=n.speed<.5&&!this.strike?9:l?.kind==="fish"?nt(yt-l.y+.1,.7,2.8):1.9}n.sunkTo=h}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*nt(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){s.steer(e,{want:null,speed:0,sway:0}),s.slack=Et(s.slack,0,5,e),s.dead=Et(s.dead,1,4,e),s.update(e),this.lurker.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e,this.diving(e,i);let a=i.angle!=null,o=a&&i.sprint&&this.energy>4;if(i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),this.strike)this.striking(e);else if(a){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let u=1-(i.force!=null?1-nt(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(o?8.7:4.7)*u*(1-.12*this.cover),agility:o?4.2:3.7,sway:o?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let f=nt(this.coiling/(s.length*.82)),p=tt(1.9+s.length*.045,s.girth*2.1,f),x=s.sunk>.3?k(-4.6,-2.8,Pe(s.pos.x,s.pos.z)):0,m=Xt(Math.atan2(It.z-s.pos.z,It.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+tt(1,nt(m,-1,1),x),speed:2.1*(1-f*.55),agility:s.speed/(s.sunk>.3?tt(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,f):p),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let f=this.target();s.lookAt=f,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:Et(s.slack,0,9,e)),s.update(e);let h=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged);for(let u of[...this.prey])!this.strike&&Math.hypot(u.x-h.x,u.z-h.z)<.62+s.girth*.5&&this.feed(u);if(!this.strike&&s.sunk>.4)for(let u of this.shoal.fish)!u.gone&&Math.hypot(u.x-h.x,u.z-h.z)<.34+s.girth*.4&&Math.abs(u.y-s.y[0])<.6&&this.feed(u);let l={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+nt(s.speed/4.7,0,1)*.5+k(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)};this.prey.forEach(u=>{let f=u.hop;u.update(e,l,this.open),u.hop&&!f&&this.sound.hop(u.x,u.z)}),this.lurker.update(e,l,!1);let c=this.lurker.croc;this.shoal.update(e,l,this.lurker.state==="away"?null:{x:c.head.x,y:c.head.y,z:c.head.z,noise:this.lurker.biting?1.3:.05});for(let u of[...this.prey])Math.hypot(u.x-s.pos.x,u.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(u),1),u.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(o?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=te.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*dt,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let a=1-i.t/i.total,o=tt(13,1.7,k(0,.95,a));i.a+=e*tt(.55,1.5,a);let h=n.x+Math.cos(i.a)*o,l=n.z+Math.sin(i.a)*o;i.x=Et(i.x??h,h,6,e),i.z=Et(i.z??l,l,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=te.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,k(.1,.5,Gt(this.time*.8,6))),this.exposed=tt(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let a=1-i.t/.62,o=i.fx,h=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(tt(o.x,n.x,a),tt(o.y,1.1,a*a*.4+a*.6),tt(o.z,n.z,a),h,-.9*(1-a),1.2,1-a*.4),s.set(tt(i.x,n.x,a),tt(i.z,n.z,a),Math.PI/2-h,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=h-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let a=1-i.t/2.4,o=a*a*26+a*5,h=i.a+Math.PI/2,l=i.low?1.1+a*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(h)*o,u=i.oz+Math.sin(h)*o;this.hawk.pose(c,l,u,h,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-a))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?nt(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let a of this.terrain.cover){let o=Math.hypot(a.x-e.x,a.z-e.z)-a.r;o<n&&(n=o,i=a)}let s=Pe(e.x,e.z)+1.6;return s<n&&this.lurker.asleep?{x:It.x,z:It.z,r:It.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?k(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},Yh=class extends fa{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),a=n>0?e.travel+nt(Xt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=Xt(e.around(a,7)-a)),e.steer(t,{want:a+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(h,l)=>_i(h,l)<-2&&on(h,l)>.5&&Math.hypot(h-i.x,l-i.z)>4,!0)),this.stream(t),this.pools()}};var ws=r=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,Ss={sound:ws('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:ws('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:ws('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:ws('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),strike:ws('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:ws('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:ws('<path d="M5 12h14m-6-6 6 6-6 6"/>')},jh=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
      <canvas class="wild-view" tabindex="-1" aria-label="Snake game view" role="img"></canvas>
      <div class="wild-load"><p>Loading the jungle</p><i><b></b></i></div>
      <section class="wild-menu" aria-label="Choose a mode" hidden>
        <p class="wild-title"><span>Snake</span> <em>Into the Wild</em></p>
        <div class="wild-modes">
          <button type="button" data-act="classic"><strong>Classic</strong><span>Eat, grow, and keep clear of your tail.</span><small><span>Best</span> <b data-best="classic">0</b></small></button>
          <button type="button" data-act="survival"><strong>Survival</strong><span>Stalk, strike, and hide from the hawk.</span><small><span>Best</span> <b data-best="survival">0</b></small></button>
        </div>
        <ul class="wild-keys"><li><kbd>WASD</kbd><span>Move</span></li><li><kbd>Shift</kbd><span>Sprint</span></li><li><kbd>Space</kbd><span>Strike</span></li><li><kbd>E</kbd><span>Dive</span></li><li><kbd>C</kbd><span>Camera</span></li><li><kbd>P</kbd><span>Pause</span></li></ul>
      </section>
      <div class="wild-hud" hidden>
        <div class="wild-score"><p><span>Score</span> <b data-score>0</b></p><p class="wild-best"><span>Best</span> <b data-top>0</b></p>
          <div class="wild-hunger" role="meter" aria-label="Energy" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="wild-breath" role="meter" aria-label="Breath" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="wild-alert" role="status"><span class="wild-point">${Ss.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${Ss.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${Ss.sound}</button><button type="button" data-act="pause" aria-label="Pause">${Ss.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="dive" aria-label="Dive" aria-pressed="false">${Ss.dive}</button><button type="button" data-hold="sprint" aria-label="Sprint">${Ss.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${Ss.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="menu">Change mode</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t&&(this.where=t,this.root.dataset.pool=t,this.q('[data-hold="dive"]').setAttribute("aria-pressed",t==="under")),this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},$h=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let f=e();if(!f||u.metaKey||u.ctrlKey||u.altKey)return;let p=n[u.code],x=f==="playing";if(x&&(p||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),p?(this.keys.add(p),this.tapped.add(p)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(p&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(p);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&f!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),a=t.q(".wild-stick i"),o=t.canvas,h=u=>{let f=u.clientX-this.stick.x,p=u.clientY-this.stick.y,x=Math.hypot(f,p),m=Math.min(x,46);a.style.transform=`translate(${f/(x||1)*m}px, ${p/(x||1)*m}px)`,this.stick.angle=x>9?Math.atan2(p,f):this.stick.angle,this.stick.force=x>9?m/46:0},l=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let f=t.root.getBoundingClientRect();u.clientX-f.left>f.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-f.left}px`,s.style.top=`${u.clientY-f.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",a.style.transform=""},o.addEventListener("pointerdown",l),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&h(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,f=>f.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let f=u.dataset.hold,p=x=>m=>{m.preventDefault(),u.classList.toggle("is-on",x),f!=="sprint"?x&&(this[f]=!0):this.held.sprint=x};u.addEventListener("pointerdown",p(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,p(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(a=>a.offsetParent&&!a.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=h=>this.keys.has(h)||this.tapped.has(h)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:a,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:a,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var Zh=class r{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),a=s.getChannelData(0);for(let h=0;h<n;h++)a[h]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=h=>fetch(`${this.base}audio/${h}.mp3`).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l));try{let[h,l,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let p=0;p<4;p++){let x=this.loop(h,.34,p*h.duration/4.3,.97+p*.02),m=this.panner(9);x.gain.disconnect(),x.gain.connect(m).connect(this.master),this.beds.push({p:m,gain:x.gain.gain,dx:Math.cos(p*1.571+.6)*14,dz:Math.sin(p*1.571+.6)*14,y:9})}let u=this.loop(l,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let f=this.loop(c,.4);this.frogs=this.panner(5),f.gain.disconnect(),f.gain.connect(this.frogs).connect(this.master),this.frogLevel=f.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let a=n.getChannelData(s),o=0,h=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;o+=(c-o)*.45,h+=(o-h)*.06,a[l]=(o-h)*.16}for(let l=0;l<1500;l++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,f=.04+Math.random()**4*.5,p=e*(.003+Math.random()*.01)|0;for(let x=0;x<p*4;x++)a[(c+x)%i]+=Math.sin(x*u)*f*Math.exp(-x/p)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,a,o,h]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let l=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,f=(u+h)%o/o,p=f<.45?Math.sin(f/.45*Math.PI):0;p&&(l[c]+=Math.sin(u*a*6.283)*p*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,a=s.createBufferSource(),o=s.createGain();return a.buffer=t,a.loop=!0,a.playbackRate.value=n,o.gain.value=e,a.connect(o).connect(this.master),a.start(0,i),{s:a,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:a,sky:o,under:h}){if(!this.context)return;let l=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(l.positionX?(l.positionX.value=e.x,l.positionY.value=2.4,l.positionZ.value=e.z,l.forwardX.value=c,l.forwardY.value=0,l.forwardZ.value=u,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,2.4,e.z),l.setOrientation(c,0,u,0,1,0)),this.level=Et(this.level||0,nt(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==h&&(this.sunken=h,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(h?420:2e4,this.context.currentTime,h?.09:.16),this.burst({freq:h?380:1100,sweep:h?140:2600,time:.5,volume:.5,q:.6})),h&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let p=240+Math.random()*380;this.tone({from:p,to:p*1.9,time:.07,volume:.22})}if(!this.ready)return;let f=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let p of this.beds)p.gain.value=f;for(let p of this.beds)r.put(p.p,e.x+p.dx,p.y,e.z+p.dz);r.put(this.stream,s.x,0,s.z),r.put(this.frogs,a.x,.3,a.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return r.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:a=0,to:o=this.master,delay:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+h,u=l.createBufferSource(),f=l.createBiquadFilter(),p=l.createGain();u.buffer=this.noise,f.type=s,f.Q.value=e,f.frequency.setValueAtTime(t,c),a&&f.frequency.exponentialRampToValueAtTime(a,c+i),p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(n,c+i*.15),p.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(f).connect(p).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:a=this.master,delay:o=0,wobble:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+o,u=l.createOscillator(),f=l.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),h){let p=l.createOscillator(),x=l.createGain();p.frequency.value=27,x.gain.value=h,p.connect(x).connect(u.frequency),p.start(c),p.stop(c+i)}f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),f.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(f).connect(a),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var q1={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},ai={get:(r,t)=>{try{return localStorage.getItem(`snake-wild-${r}`)??t}catch{return t}},set:(r,t)=>{try{localStorage.setItem(`snake-wild-${r}`,t)}catch{}}},Kh=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+ai.get("best-classic",0),survival:+ai.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+ai.get("sky",0)||0,this.hud=new jh(t,l=>this.act(l)),this.hud.state("loading"),this.sound=new Zh(e),this.sound.on=ai.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new $h(this.hud,()=>this.visible()?this.state:"",l=>this.act(l));let a=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),h=o??ai.get("tier",a||(navigator.deviceMemory||8)<=4?1:2);this.world=new Nh(this.hud.canvas,nt(+h||0,0,2)),this.fixed=o!=null,this.eye=new H(0,4,8),this.aim=new H,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena())}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new H(i*(ge.x+1),.4,n*(ge.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:qh,survival:Xh,attract:Yh}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,ai.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+ai.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;t==="classic"||t==="survival"?(this.sound.start(),this.start(t)):t==="retry"?e!=="attract"&&(this.sound.start(),this.start(e)):t==="pause"?this.hold():t==="resume"?this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0})):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),ai.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+ai.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(ai.set("dived",+ai.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),ai.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+ai.get("croc",0)<4&&(ai.set("croc",+ai.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"?n.say("Bitten! Swim away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,a=s>this.scores[i];a&&(this.scores[i]=s,ai.set(`best-${i}`,s)),this.fell=.85,this.record=a,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(this.state!=="paused"){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.pool(i.under?"under":i.near?"near":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let a=Math.atan2(s.z-It.z,s.x-It.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(a-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&!i.over&&i.time>9&&this.way<8){let a=Math.hypot(It.x-s.x,It.z-s.z)>16;!this.way&&a&&this.hud.say("A clear pool is this way"),this.way=a?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(It.z-s.z,It.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(q1[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,a=this.mode,o=i.camera,h=o.aspect<1.12,l=new H(s.x,n.y[0]||.4,s.z),c=new H,u=new H,f=46,p=5,x=1,m=17,g=.019;if(a.name==="classic"){f=36;let w=h!==!!this.look.classic,E=w?h?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,g=.0035,p=3.2,m=w?17:21.5,w){let A=Math.tan(f*Math.PI/360)*E,R=Math.max(0,ge.x+2.4-A*o.aspect),b=Math.max(0,ge.z+2.6-A);u.set(nt(s.x+Math.cos(n.travel)*1.6,-R,R),0,nt(s.z+Math.sin(n.travel)*1.6,-b,b))}a.over&&u.lerp(l,.35),c.set(u.x,E*.972,u.z+E*.235)}else if(a.name==="survival"){let w=this.look.survival,E=n.girth-.37;this.yaw=e?n.travel:this.yaw+Xt(n.travel-this.yaw)*(1-Math.exp(-(a.strike||a.coiling?.25:nt(n.speed/4.7)*1.55)*t));let[A,R,b]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][w].map((I,L)=>I*(1+E*(L<2?1.1:.3))*(h&&L<2?1.28:1));f=w===2?50:46,w===1&&(m=20),g=w===1?.012:.019;let S=Math.cos(this.yaw),M=Math.sin(this.yaw);if(u.set(s.x+S*b,.3,s.z+M*b),c.set(s.x-S*A,R,s.z-M*A),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),p=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let I=w===2?.8:w===1?1.3:1,L=(4.7+E*4)*I,U=h?1.9+E:1.1+E;f=h?74:56,g=.002,p=3.6,c.set(s.x-S*L-M*U,n.y[0]+(1.05+E)*I,s.z-M*L+S*U),u.set(s.x+S*1.4,n.y[0]-.12,s.z+M*1.4),this.inside(c)}a.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*a.jolt*.7,c.y+=(Math.random()-.5)*a.jolt*.7)}else{let w=n.travel+1.15+Math.sin(i.time*.07)*.5,E=h?8.8:6.6;f=36,p=.9,x=.6,g=.024,c.set(s.x+Math.cos(w)*E,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(w)*E),c.y+=Math.max(yt,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(l),u.y+=.1;let A=new H(Math.sin(w),0,-Math.cos(w));h?u.y-=.95:u.addScaledVector(A,document.documentElement.dir==="rtl"?1.05:-1.05);let R=h?1.15:.5;u.x+=Math.cos(n.travel)*R,u.z+=Math.sin(n.travel)*R,this.still&&(p=3)}let d=e?1:1-Math.exp(-p*t);this.eye.lerp(c,d),this.aim.lerp(u,e?1:1-Math.exp(-(p+1.2)*t)),this.cut=!1,a.name==="survival"?(Math.abs(this.eye.y-yt)<.24&&(this.eye.y=yt+(this.under?-.24:.24)),this.eye.y<yt?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<yt;if(!this.still&&a.name==="survival"&&(this.rush=Et(this.rush||0,k(5.4,8.2,n.speed),3,t),f+=5*this.rush),this.fov!==f&&(this.fov=f,o.fov=f,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&a.name==="survival"){let w=i.time;this.lean=Et(this.lean||0,nt(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(w*.53)*.0022+Math.sin(w*1.31)*.0012),o.rotateY(Math.sin(w*.41+1)*.0026),o.rotateZ(this.lean)}te.uCut.value=x;let _=i.weather.now;g*=_.fog,i.scene.fog.density=e||v?g:Et(i.scene.fog.density,g,3,t);let y=o.position.y>11;i.flora.crown.mesh.visible=!y,i.air.shafts.visible=!y&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=Et(i.renderer.toneMappingExposure,(a.name==="classic"?1.62:1.22)*_.expose,4,t),i.butterflies.mesh.visible=a.name!=="classic",te.uDapple.value=Et(te.uDapple.value,(a.name==="classic"?.66:1)*_.dapple,4,t),this.focus=a.name==="classic"&&m>20?new H(0,0,0):l,this.span=m,i.center=a.name==="classic"?null:l}inside(t){let e=Pe(t.x,t.z)+1.5,i=It.x-t.x,n=It.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=nt(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,yt-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let a=t.x-i[s*3],o=t.y-i[s*3+1],h=t.z-i[s*3+2],l=Math.hypot(a,o,h)||1,c=e.r[s]+.75-l;c>0&&(t.x+=a/l*c,t.y+=o/l*c,t.z+=h/l*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let a=n.p[s],o=t.x-a.x,h=t.y-a.y,l=t.z-a.z,c=Math.hypot(o,h,l)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=h/c*u,t.z+=l/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:pi(n.pos.z),z:n.pos.z},pond:{x:pi(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),ai.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let r=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),a=new Kh(i,{base:new URL("snake-wild/assets/",r?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=a)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
