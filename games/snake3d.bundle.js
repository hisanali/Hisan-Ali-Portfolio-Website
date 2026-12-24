"use strict";(()=>{var Gf=Object.defineProperty;var Wf=(a,t,e)=>t in a?Gf(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var ya=(a,t,e)=>Wf(a,typeof t!="symbol"?t+"":t,e);var Pu=0,Ol=1,Du=2;var Kr=1,zu=2,on=3,vn=0,li=1,fe=2,Mn=0,ns=1,Ki=2,Hl=3,Vl=4,uo=5,Un=100,Lu=101,Uu=102,Fu=103,Nu=104,ku=200,fo=201,Bu=202,Ou=203,Wa=204,Ws=205,Hu=206,Vu=207,Gu=208,Wu=209,qu=210,Xu=211,Yu=212,ju=213,$u=214,po=0,mo=1,go=2,ss=3,xo=4,vo=5,yo=6,Mo=7,_o=0,Zu=1,Ku=2,_n=0,Ju=1,Qu=2,td=3,bo=4,ed=5,id=6,nd=7,Il="attached",sd="detached",Gl=300,ds=301,fs=302,er=303,wo=304,Jr=306,Bi=1e3,Ln=1001,qa=1002,Ti=1003,rd=1004;var Qr=1005;var ai=1006,So=1007;var Hn=1008;var Ji=1009,Wl=1010,ql=1011,ir=1012,Eo=1013,Vn=1014,Oi=1015,hn=1016,To=1017,Ao=1018,nr=1020,Xl=35902,Yl=35899,jl=1021,$l=1022,Ke=1023,qs=1026,sr=1027,Ro=1028,Co=1029,Zl=1030,Io=1031;var Po=1033,ta=33776,ea=33777,ia=33778,na=33779,Do=35840,zo=35841,Lo=35842,Uo=35843,Fo=36196,No=37492,ko=37496,Bo=37808,Oo=37809,Ho=37810,Vo=37811,Go=37812,Wo=37813,qo=37814,Xo=37815,Yo=37816,jo=37817,$o=37818,Zo=37819,Ko=37820,Jo=37821,Qo=36492,th=36494,eh=36495,ih=36283,nh=36284,sh=36285,rh=36286;var Pr=2300,Xa=2301,Va=2302,Pl=2400,Dl=2401,zl=2402;var ad=3200,ah=3201;var oh=0,od=1,bn="",He="srgb",rs="srgb-linear",Dr="linear",_e="srgb";var is=7680;var Ll=519,hd=512,ld=513,cd=514,Kl=515,ud=516,dd=517,fd=518,pd=519,Ul=35044,mi=35048;var Jl="300 es",Yi=2e3,zr=2001;var yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,Ya=180/Math.PI;function rr(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[a&255]+ci[a>>8&255]+ci[a>>16&255]+ci[a>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function me(a,t,e){return Math.max(t,Math.min(e,a))}function qf(a,t){return(a%t+t)%t}function rl(a,t,e){return(1-e)*a+e*t}function Sr(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ei(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var ae=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=s[r+0],f=s[r+1],x=s[r+2],m=s[r+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=m;return}if(u!==m||h!==d||l!==f||c!==x){let g=1-o,p=h*d+l*f+c*x+u*m,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),w=Math.atan2(_,p*v);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}let y=o*v;if(h=h*g+d*y,l=l*g+f*y,c=c*g+x*y,u=u*g+m*y,g===1-o){let _=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=_,l*=_,c*=_,u*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=s[r],d=s[r+1],f=s[r+2],x=s[r+3];return t[e]=o*x+c*u+h*f-l*d,t[e+1]=h*x+c*d+l*u-o*f,t[e+2]=l*x+c*f+o*d-h*u,t[e+3]=c*x-o*u-h*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(s/2),d=h(i/2),f=h(n/2),x=h(s/2);switch(r){case"XYZ":this._x=d*c*u+l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u-d*f*x;break;case"YXZ":this._x=d*c*u+l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u+d*f*x;break;case"ZXY":this._x=d*c*u-l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u-d*f*x;break;case"ZYX":this._x=d*c*u-l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u+d*f*x;break;case"YZX":this._x=d*c*u+l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u-d*f*x;break;case"XZY":this._x=d*c*u-l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-h)*f,this._y=(s-l)*f,this._z=(r-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-h)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(h+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(r-n)/f,this._x=(s+l)/f,this._y=(h+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+r*o+n*l-s*h,this._y=n*c+r*h+s*o-i*l,this._z=s*c+r*l+i*h-n*o,this._w=r*c-i*o-n*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class a{constructor(t=0,e=0,i=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,h=t.w,l=2*(r*n-o*i),c=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+h*l+r*u-o*c,this.y=i+h*c+o*l-s*u,this.z=n+h*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*r-i*h,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new G,iu=new Ai,oe=class a{constructor(t,e,i,n,s,r,o,h,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l)}set(t,e,i,n,s,r,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],f=i[5],x=i[8],m=n[0],g=n[3],p=n[6],v=n[1],M=n[4],y=n[7],_=n[2],w=n[5],R=n[8];return s[0]=r*m+o*v+h*_,s[3]=r*g+o*M+h*w,s[6]=r*p+o*y+h*R,s[1]=l*m+c*v+u*_,s[4]=l*g+c*M+u*w,s[7]=l*p+c*y+u*R,s[2]=d*m+f*v+x*_,s[5]=d*g+f*M+x*w,s[8]=d*p+f*y+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-i*s*c+i*o*h+n*s*l-n*r*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*h-c*s,f=l*s-r*h,x=e*u+i*d+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(n*l-c*i)*m,t[2]=(o*i-n*r)*m,t[3]=d*m,t[4]=(c*e-n*h)*m,t[5]=(n*s-o*e)*m,t[6]=f*m,t[7]=(i*h-l*e)*m,t[8]=(r*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){let h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*r+l*o)+r+t,-n*l,n*h,-n*(-l*r+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ol.makeScale(t,e)),this}rotate(t){return this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new oe;function Ql(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Xs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function md(){let a=Xs("canvas");return a.style.display="block",a}var nu={};function Ys(a){a in nu||(nu[a]=!0,console.warn(a))}function gd(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var su=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let a={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===_e&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bn?Dr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[rs]:{primaries:t,whitePoint:i,transfer:Dr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),a}var xe=Xf();function xn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Gs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Cs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cs===void 0&&(Cs=Xs("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=xn(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yf=0,js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(hl(n[r].image)):s.push(hl(n[r]))}else s=hl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function hl(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ja.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jf=0,ll=new G,fi=class a extends yn{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,i=Ln,n=Ln,s=ai,r=Hn,o=Ke,h=Ji,l=a.DEFAULT_ANISOTROPY,c=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=rr(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Gl;fi.DEFAULT_ANISOTROPY=1;var ye=class a{constructor(t=0,e=0,i=0,n=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],f=h[5],x=h[9],m=h[2],g=h[6],p=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(f+1)/2,_=(p+1)/2,w=(c+d)/4,R=(u+m)/4,I=(x+g)/4;return M>y&&M>_?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=R/i):y>_?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=I/n):_<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(_),i=R/s,n=I/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-x)*(g-x)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-m)/v,this.z=(d-c)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new fi(n);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new js(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Wi):Wi.fromBufferAttribute(s,r),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),_a.subVectors(this.max,Er),Is.subVectors(t.a,Er),Ps.subVectors(t.b,Er),Ds.subVectors(t.c,Er),An.subVectors(Ps,Is),Rn.subVectors(Ds,Ps),Jn.subVectors(Is,Ds);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Jn.z,Jn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Jn.z,0,-Jn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Jn.y,Jn.x,0];return!cl(e,Is,Ps,Ds,_a)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,Is,Ps,Ds,_a))?!1:(ba.crossVectors(An,Rn),e=[ba.x,ba.y,ba.z],cl(e,Is,Ps,Ds,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},un=[new G,new G,new G,new G,new G,new G,new G,new G],Wi=new G,Ma=new _i,Is=new G,Ps=new G,Ds=new G,An=new G,Rn=new G,Jn=new G,Er=new G,_a=new G,ba=new G,Qn=new G;function cl(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){Qn.fromArray(a,s);let o=n.x*Math.abs(Qn.x)+n.y*Math.abs(Qn.y)+n.z*Math.abs(Qn.z),h=t.dot(Qn),l=e.dot(Qn),c=i.dot(Qn);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var $f=new _i,Tr=new G,ul=new G,oi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$f.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Tr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(ul)),this.expandByPoint(Tr.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dn=new G,dl=new G,wa=new G,Cn=new G,fl=new G,Sa=new G,pl=new G,$s=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){dl.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(dl);let s=t.distanceTo(e)*.5,r=-this.direction.dot(wa),o=Cn.dot(this.direction),h=-Cn.dot(wa),l=Cn.lengthSq(),c=Math.abs(1-r*r),u,d,f,x;if(c>0)if(u=r*h-o,d=r*o-h,x=s*c,u>=0)if(d>=-x)if(d<=x){let m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*h)+l}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;else d<=-x?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-h),s),f=-u*u+d*(d+2*h)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-h),s),f=d*(d+2*h)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-h),s),f=-u*u+d*(d+2*h)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(dl).addScaledVector(wa,d),f}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),n=dn.dot(dn)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,h=i+r;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,n,s){fl.subVectors(e,t),Sa.subVectors(i,t),pl.crossVectors(fl,Sa);let r=this.direction.dot(pl),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Cn.subVectors(this.origin,t);let h=o*this.direction.dot(Sa.crossVectors(Cn,Sa));if(h<0)return null;let l=o*this.direction.dot(fl.cross(Cn));if(l<0||h+l>r)return null;let c=-o*Cn.dot(pl);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class a{constructor(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g)}set(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/zs.setFromMatrixColumn(t,0).length(),s=1/zs.setFromMatrixColumn(t,1).length(),r=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,f=r*u,x=o*c,m=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=f+x*l,e[5]=d-m*l,e[9]=-o*h,e[2]=m-d*l,e[6]=x+f*l,e[10]=r*h}else if(t.order==="YXZ"){let d=h*c,f=h*u,x=l*c,m=l*u;e[0]=d+m*o,e[4]=x*o-f,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-x,e[6]=m+d*o,e[10]=r*h}else if(t.order==="ZXY"){let d=h*c,f=h*u,x=l*c,m=l*u;e[0]=d-m*o,e[4]=-r*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*l,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let d=r*c,f=r*u,x=o*c,m=o*u;e[0]=h*c,e[4]=x*l-f,e[8]=d*l+m,e[1]=h*u,e[5]=m*l+d,e[9]=f*l-x,e[2]=-l,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let d=r*h,f=r*l,x=o*h,m=o*l;e[0]=h*c,e[4]=m-d*u,e[8]=x*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=f*u+x,e[10]=d-m*u}else if(t.order==="XZY"){let d=r*h,f=r*l,x=o*h,m=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Kf)}lookAt(t,e,i){let n=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),In.crossVectors(i,Di),In.lengthSq()===0&&(Math.abs(i.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),In.crossVectors(i,Di)),In.normalize(),Ea.crossVectors(Di,In),n[0]=In.x,n[4]=Ea.x,n[8]=Di.x,n[1]=In.y,n[5]=Ea.y,n[9]=Di.y,n[2]=In.z,n[6]=Ea.z,n[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],f=i[13],x=i[2],m=i[6],g=i[10],p=i[14],v=i[3],M=i[7],y=i[11],_=i[15],w=n[0],R=n[4],I=n[8],b=n[12],S=n[1],T=n[5],E=n[9],D=n[13],z=n[2],A=n[6],P=n[10],L=n[14],U=n[3],V=n[7],q=n[11],Q=n[15];return s[0]=r*w+o*S+h*z+l*U,s[4]=r*R+o*T+h*A+l*V,s[8]=r*I+o*E+h*P+l*q,s[12]=r*b+o*D+h*L+l*Q,s[1]=c*w+u*S+d*z+f*U,s[5]=c*R+u*T+d*A+f*V,s[9]=c*I+u*E+d*P+f*q,s[13]=c*b+u*D+d*L+f*Q,s[2]=x*w+m*S+g*z+p*U,s[6]=x*R+m*T+g*A+p*V,s[10]=x*I+m*E+g*P+p*q,s[14]=x*b+m*D+g*L+p*Q,s[3]=v*w+M*S+y*z+_*U,s[7]=v*R+M*T+y*A+_*V,s[11]=v*I+M*E+y*P+_*q,s[15]=v*b+M*D+y*L+_*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],f=t[14],x=t[3],m=t[7],g=t[11],p=t[15];return x*(+s*h*u-n*l*u-s*o*d+i*l*d+n*o*f-i*h*f)+m*(+e*h*f-e*l*d+s*r*d-n*r*f+n*l*c-s*h*c)+g*(+e*l*u-e*o*f-s*r*u+i*r*f+s*o*c-i*l*c)+p*(-n*o*c-e*h*u+e*o*d+n*r*u-i*r*d+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],f=t[11],x=t[12],m=t[13],g=t[14],p=t[15],v=u*g*l-m*d*l+m*h*f-o*g*f-u*h*p+o*d*p,M=x*d*l-c*g*l-x*h*f+r*g*f+c*h*p-r*d*p,y=c*m*l-x*u*l+x*o*f-r*m*f-c*o*p+r*u*p,_=x*u*h-c*m*h-x*o*d+r*m*d+c*o*g-r*u*g,w=e*v+i*M+n*y+s*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=v*R,t[1]=(m*d*s-u*g*s-m*n*f+i*g*f+u*n*p-i*d*p)*R,t[2]=(o*g*s-m*h*s+m*n*l-i*g*l-o*n*p+i*h*p)*R,t[3]=(u*h*s-o*d*s-u*n*l+i*d*l+o*n*f-i*h*f)*R,t[4]=M*R,t[5]=(c*g*s-x*d*s+x*n*f-e*g*f-c*n*p+e*d*p)*R,t[6]=(x*h*s-r*g*s-x*n*l+e*g*l+r*n*p-e*h*p)*R,t[7]=(r*d*s-c*h*s+c*n*l-e*d*l-r*n*f+e*h*f)*R,t[8]=y*R,t[9]=(x*u*s-c*m*s-x*i*f+e*m*f+c*i*p-e*u*p)*R,t[10]=(r*m*s-x*o*s+x*i*l-e*m*l-r*i*p+e*o*p)*R,t[11]=(c*o*s-r*u*s-c*i*l+e*u*l+r*i*f-e*o*f)*R,t[12]=_*R,t[13]=(c*m*n-x*u*n+x*i*d-e*m*d-c*i*g+e*u*g)*R,t[14]=(x*o*n-r*m*n-x*i*h+e*m*h+r*i*g-e*o*g)*R,t[15]=(r*u*n-c*o*n+c*i*h-e*u*h-r*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,h=t.z,l=s*r,c=s*o;return this.set(l*r+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*r,0,l*h-n*o,c*h+n*r,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,o=e._z,h=e._w,l=s+s,c=r+r,u=o+o,d=s*l,f=s*c,x=s*u,m=r*c,g=r*u,p=o*u,v=h*l,M=h*c,y=h*u,_=i.x,w=i.y,R=i.z;return n[0]=(1-(m+p))*_,n[1]=(f+y)*_,n[2]=(x-M)*_,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(d+p))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(x+M)*R,n[9]=(g-v)*R,n[10]=(1-(d+m))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=zs.set(n[0],n[1],n[2]).length(),r=zs.set(n[4],n[5],n[6]).length(),o=zs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],qi.copy(this);let l=1/s,c=1/r,u=1/o;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=Yi,h=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),x,m;if(h)x=s/(r-s),m=r*s/(r-s);else if(o===Yi)x=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===zr)x=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Yi,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),x,m;if(h)x=1/(r-s),m=r/(r-s);else if(o===Yi)x=-2/(r-s),m=-(r+s)/(r-s);else if(o===zr)x=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new G,qi=new Wt,Zf=new G(0,0,0),Kf=new G(1,1,1),In=new G,Ea=new G,Di=new G,au=new Wt,ou=new Ai,Ri=class a{constructor(t=0,e=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jf=0,hu=new G,Ls=new Ai,fn=new Wt,Ta=new G,Ar=new G,Qf=new G,tp=new Ai,lu=new G(1,0,0),cu=new G(0,1,0),uu=new G(0,0,1),du={type:"added"},ep={type:"removed"},Us={type:"childadded",child:null},ml={type:"childremoved",child:null},Re=class a extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new G,e=new Ri,i=new Ai,n=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new oe}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ta.copy(t):Ta.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ar,Ta,this.up):fn.lookAt(Ta,Ar,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),Ls.setFromRotationMatrix(fn),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function r(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Re.DEFAULT_UP=new G(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new G,pn=new G,gl=new G,mn=new G,Fs=new G,Ns=new G,fu=new G,xl=new G,vl=new G,yl=new G,Ml=new ye,_l=new ye,bl=new ye,zn=class a{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xi.subVectors(t,e),n.cross(Xi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Xi.subVectors(n,e),pn.subVectors(i,e),gl.subVectors(t,e);let r=Xi.dot(Xi),o=Xi.dot(pn),h=Xi.dot(gl),l=pn.dot(pn),c=pn.dot(gl),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*h-o*c)*d,x=(r*c-o*h)*d;return s.set(1-f-x,x,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,i,n,s,r,o,h){return this.getBarycoord(t,e,i,n,mn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,mn.x),h.addScaledVector(r,mn.y),h.addScaledVector(o,mn.z),h)}static getInterpolatedAttribute(t,e,i,n,s,r){return Ml.setScalar(0),_l.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Ml,s.x),r.addScaledVector(_l,s.y),r.addScaledVector(bl,s.z),r}static isFrontFacing(t,e,i,n){return Xi.subVectors(i,e),pn.subVectors(t,e),Xi.cross(pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Xi.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return a.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,o;Fs.subVectors(n,i),Ns.subVectors(s,i),xl.subVectors(t,i);let h=Fs.dot(xl),l=Ns.dot(xl);if(h<=0&&l<=0)return e.copy(i);vl.subVectors(t,n);let c=Fs.dot(vl),u=Ns.dot(vl);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return r=h/(h-c),e.copy(i).addScaledVector(Fs,r);yl.subVectors(t,s);let f=Fs.dot(yl),x=Ns.dot(yl);if(x>=0&&f<=x)return e.copy(s);let m=f*l-h*x;if(m<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Ns,o);let g=c*x-f*u;if(g<=0&&u-c>=0&&f-x>=0)return fu.subVectors(s,n),o=(u-c)/(u-c+(f-x)),e.copy(n).addScaledVector(fu,o);let p=1/(g+m+d);return r=m*p,o=d*p,e.copy(i).addScaledVector(Fs,r).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function wl(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=qf(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=wl(r,s,t+1/3),this.g=wl(r,s,t),this.b=wl(r,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=He){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return xe.workingToColorSpace(ui.copy(this),t),Math.round(me(ui.r*255,0,255))*65536+Math.round(me(ui.g*255,0,255))*256+Math.round(me(ui.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,s=ui.b,r=Math.max(i,n,s),o=Math.min(i,n,s),h,l,c=(o+r)/2;if(o===r)h=0,l=0;else{let u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case i:h=(n-s)/u+(n<s?6:0);break;case n:h=(s-i)/u+2;break;case s:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=He){xe.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Aa);let i=rl(Pn.h,Aa.h,e),n=rl(Pn.s,Aa.s,e),s=rl(Pn.l,Aa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new $t;$t.NAMES=xd;var ip=0,rn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=ns,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Ws,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ws&&(i.blendDst=this.blendDst),this.blendEquation!==Un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let h=s[o];delete h.metadata,r.push(h)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fn=class extends rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gn=np();function np(){let a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(i[h]=1024>>-l-14,i[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(i[h]=l+15<<10,i[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(i[h]=31744,i[h|256]=64512,n[h]=24,n[h|256]=24):(i[h]=31744,i[h|256]=64512,n[h]=13,n[h|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)r[h]=h<<23;r[31]=1199570944,r[32]=2147483648;for(let h=33;h<63;++h)r[h]=2147483648+(h-32<<23);r[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function sp(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=me(a,-65504,65504),gn.floatView[0]=a;let t=gn.uint32View[0],e=t>>23&511;return gn.baseTable[e]+((t&8388607)>>gn.shiftTable[e])}function rp(a){let t=a>>10;return gn.uint32View[0]=gn.mantissaTable[gn.offsetTable[t]+(a&1023)]+gn.exponentTable[t],gn.floatView[0]}var as=class{static toHalfFloat(t){return sp(t)}static fromHalfFloat(t){return rp(t)}},Xe=new G,Ra=new ae,ap=0,ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ei(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ei(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ei(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ei(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ei(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ei(e,this.array),i=Ei(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ei(e,this.array),i=Ei(i,this.array),n=Ei(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ei(e,this.array),i=Ei(i,this.array),n=Ei(n,this.array),s=Ei(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var os=class extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fr=class extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var wt=class extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},op=0,ki=new Wt,Sl=new Re,ks=new G,zi=new _i,Rr=new _i,ii=new G,Ht=class a extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ql(t)?Fr:os)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];zi.setFromBufferAttribute(s),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,zi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(zi.min,Rr.min),zi.expandByPoint(ii),ii.addVectors(zi.max,Rr.max),zi.expandByPoint(ii)):(zi.expandByPoint(Rr.min),zi.expandByPoint(Rr.max))}zi.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)ii.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ii));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ii.fromBufferAttribute(o,l),h&&(ks.fromBufferAttribute(t,l),ii.add(ks)),n=Math.max(n,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],h=[];for(let I=0;I<i.count;I++)o[I]=new G,h[I]=new G;let l=new G,c=new G,u=new G,d=new ae,f=new ae,x=new ae,m=new G,g=new G;function p(I,b,S){l.fromBufferAttribute(i,I),c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,b),x.fromBufferAttribute(s,S),c.sub(l),u.sub(l),f.sub(d),x.sub(d);let T=1/(f.x*x.y-x.x*f.y);isFinite(T)&&(m.copy(c).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-x.x).multiplyScalar(T),o[I].add(m),o[b].add(m),o[S].add(m),h[I].add(g),h[b].add(g),h[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,b=v.length;I<b;++I){let S=v[I],T=S.start,E=S.count;for(let D=T,z=T+E;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new G,y=new G,_=new G,w=new G;function R(I){_.fromBufferAttribute(n,I),w.copy(_);let b=o[I];M.copy(b),M.sub(_.multiplyScalar(_.dot(b))).normalize(),y.crossVectors(w,b);let T=y.dot(h[I])<0?-1:1;r.setXYZW(I,M.x,M.y,M.z,T)}for(let I=0,b=v.length;I<b;++I){let S=v[I],T=S.start,E=S.count;for(let D=T,z=T+E;D<z;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new G,s=new G,r=new G,o=new G,h=new G,l=new G,c=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),o.add(c),h.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),f=0,x=0;for(let m=0,g=h.length;m<g;m++){o.isInterleavedBufferAttribute?f=h[m]*o.data.stride+o.offset:f=h[m]*c;for(let p=0;p<c;p++)d[x++]=l[f++]}return new ie(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],f=t(d,i);h.push(f)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,h=r.length;o<h;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];c.push(f.toJSON(t.data))}c.length>0&&(n[h]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new Wt,ts=new $s,Ca=new oi,mu=new G,Ia=new G,Pa=new G,Da=new G,El=new G,za=new G,gu=new G,La=new G,Qt=class extends Re{constructor(t=new Ht,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){za.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(El.fromBufferAttribute(u,t),r?za.addScaledVector(El,c):za.addScaledVector(El.sub(e),c))}e.add(za)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),ts.copy(t.ray).recast(t.near),!(Ca.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ca,mu)===null||ts.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(s).invert(),ts.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,m=d.length;x<m;x++){let g=d[x],p=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=M;y<_;y+=3){let w=o.getX(y),R=o.getX(y+1),I=o.getX(y+2);n=Ua(this,p,t,i,l,c,u,w,R,I),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=Ua(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(r))for(let x=0,m=d.length;x<m;x++){let g=d[x],p=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(h.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=M;y<_;y+=3){let w=y,R=y+1,I=y+2;n=Ua(this,p,t,i,l,c,u,w,R,I),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),m=Math.min(h.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let v=g,M=g+1,y=g+2;n=Ua(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function hp(a,t,e,i,n,s,r,o){let h;if(t.side===li?h=i.intersectTriangle(r,s,n,!0,o):h=i.intersectTriangle(n,s,r,t.side===vn,o),h===null)return null;La.copy(o),La.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:a}}function Ua(a,t,e,i,n,s,r,o,h,l){a.getVertexPosition(o,Ia),a.getVertexPosition(h,Pa),a.getVertexPosition(l,Da);let c=hp(a,t,e,i,Ia,Pa,Da,gu);if(c){let u=new G;zn.getBarycoord(gu,Ia,Pa,Da,u),n&&(c.uv=zn.getInterpolatedAttribute(n,o,h,l,u,new ae)),s&&(c.uv1=zn.getInterpolatedAttribute(s,o,h,l,u,new ae)),r&&(c.normal=zn.getInterpolatedAttribute(r,o,h,l,u,new G),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new G,materialIndex:0};zn.getNormal(Ia,Pa,Da,d.normal),c.face=d,c.barycoord=u}return c}var Zs=class a extends Ht{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let h=[],l=[],c=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,r,s,0),x("z","y","x",1,-1,i,e,-t,r,s,1),x("x","z","y",1,1,t,i,e,n,r,2),x("x","z","y",1,-1,t,i,-e,n,r,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2));function x(m,g,p,v,M,y,_,w,R,I,b){let S=y/R,T=_/I,E=y/2,D=_/2,z=w/2,A=R+1,P=I+1,L=0,U=0,V=new G;for(let q=0;q<P;q++){let Q=q*T-D;for(let it=0;it<A;it++){let lt=it*S-E;V[m]=lt*v,V[g]=Q*M,V[p]=z,l.push(V.x,V.y,V.z),V[m]=0,V[g]=0,V[p]=w>0?1:-1,c.push(V.x,V.y,V.z),u.push(it/R),u.push(1-q/I),L+=1}}for(let q=0;q<I;q++)for(let Q=0;Q<R;Q++){let it=d+Q+A*q,lt=d+Q+A*(q+1),O=d+(Q+1)+A*(q+1),W=d+(Q+1)+A*q;h.push(it,lt,W),h.push(lt,O,W),U+=6}o.addGroup(f,U,b),f+=U,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(a){let t={};for(let e in a){t[e]={};for(let i in a[e]){let n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function gi(a){let t={};for(let e=0;e<a.length;e++){let i=ps(a[e]);for(let n in i)t[n]=i[n]}return t}function lp(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function tc(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var vd={clone:ps,merge:gi},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Nr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new G,xu=new ae,vu=new ae,di=class extends Nr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,xu,vu),e.subVectors(vu,xu)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let h=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/h,e-=r.offsetY*i/l,n*=r.width/h,i*=r.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Os=1,Ka=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(Bs,Os,t,e);n.layers=this.layers,this.add(n);let s=new di(Bs,Os,t,e);s.layers=this.layers,this.add(s);let r=new di(Bs,Os,t,e);r.layers=this.layers,this.add(r);let o=new di(Bs,Os,t,e);o.layers=this.layers,this.add(o);let h=new di(Bs,Os,t,e);h.layers=this.layers,this.add(h);let l=new di(Bs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,h]=e;for(let l of e)this.remove(l);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},kr=class extends fi{constructor(t=[],e=ds,i,n,s,r,o,h,l,c){super(t,e,i,n,s,r,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ja=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new kr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Zs(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:Mn});s.uniforms.tEquirect.value=e;let r=new Qt(n,s),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=ai),new Ka(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}},Ae=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Br=class a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yu=new G,Mu=new ye,_u=new ye,fp=new G,bu=new Wt,Fa=new G,Tl=new oi,wu=new Wt,Al=new $s,hs=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Il,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fa),this.boundingSphere.expandByPoint(Fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(n),t.ray.intersectsSphere(Tl)!==!1&&(wu.copy(n).invert(),Al.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Al)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Il?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Mu.fromBufferAttribute(n.attributes.skinIndex,t),_u.fromBufferAttribute(n.attributes.skinWeight,t),yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let r=_u.getComponent(s);if(r!==0){let o=Mu.getComponent(s);bu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(fp.copy(yu).applyMatrix4(bu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},Nn=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends fi{constructor(t=null,e=1,i=1,n,s,r,o,h,l=Ti,c=Ti,u,d){super(null,r,o,h,l,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new Wt,pp=new Wt,ls=class a{constructor(t=[],e=[]){this.uuid=rr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let o=t[s]?t[s].matrixWorld:pp;Su.multiplyMatrices(o,e[s]),Su.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ji(e,t,t,Ke,Oi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Nn),this.bones.push(r),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let r=e[n];t.bones.push(r.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},hi=class extends ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new Wt,Eu=new Wt,Na=[],Tu=new _i,mp=new Wt,Cr=new Qt,Ir=new oi,Ze=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Tu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Ir.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),t.ray.intersectsSphere(Ir)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Hs),Eu.multiplyMatrices(i,Hs),Cr.matrixWorld=Eu,Cr.raycast(t,Na);for(let r=0,o=Na.length;r<o;r++){let h=Na[r];h.instanceId=s,h.object=this,e.push(h)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(n*this.count),n,this.count,Ro,Oi));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new G,gp=new G,xp=new oe,nn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Rl.subVectors(i,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xp.getNormalMatrix(t),n=this.coplanarPoint(Rl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new oi,vp=new ae(.5,.5),ka=new G,kn=class{constructor(t=new nn,e=new nn,i=new nn,n=new nn,s=new nn,r=new nn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi,i=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],x=s[8],m=s[9],g=s[10],p=s[11],v=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,p-x,_-v).normalize(),n[1].setComponents(l+r,f+c,p+x,_+v).normalize(),n[2].setComponents(l+o,f+u,p+m,_+M).normalize(),n[3].setComponents(l-o,f-u,p-m,_-M).normalize(),i)n[4].setComponents(h,d,g,y).normalize(),n[5].setComponents(l-h,f-d,p-g,_-y).normalize();else if(n[4].setComponents(l-h,f-d,p-g,_-y).normalize(),e===Yi)n[5].setComponents(l+h,f+d,p+g,_+y).normalize();else if(e===zr)n[5].setComponents(h,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=vp.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ka.x=n.normal.x>0?t.max.x:t.min.x,ka.y=n.normal.y>0?t.max.y:t.min.y,ka.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qa=class extends rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Au=new Wt,Fl=new $s,Ba=new oi,Oa=new G,$i=class extends Re{constructor(t=new Ht,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(n),Ba.radius+=s,t.ray.intersectsSphere(Ba)===!1)return;Au.copy(n).invert(),Fl.copy(t.ray).applyMatrix4(Au);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let x=d,m=f;x<m;x++){let g=l.getX(x);Oa.fromBufferAttribute(u,g),Ru(Oa,g,h,n,t,e,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let x=d,m=f;x<m;x++)Oa.fromBufferAttribute(u,x),Ru(Oa,x,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ru(a,t,e,i,n,s,r){let o=Fl.distanceSqToPoint(a);if(o<e){let h=new G;Fl.closestPointToPoint(a,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var pi=class extends fi{constructor(t,e,i,n,s,r,o,h,l){super(t,e,i,n,s,r,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends fi{constructor(t,e,i=Vn,n,s,r,o=Ti,h=Ti,l,c=qs,u=1){if(c!==qs&&c!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,r,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gr=class a extends Ht{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],o=[],h=[],l=new G,c=new ae;r.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Js=class a extends Ht{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],f=[],x=0,m=[],g=i/2,p=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function v(){let y=new G,_=new G,w=0,R=(e-t)/i;for(let I=0;I<=s;I++){let b=[],S=I/s,T=S*(e-t)+t;for(let E=0;E<=n;E++){let D=E/n,z=D*h+o,A=Math.sin(z),P=Math.cos(z);_.x=T*A,_.y=-S*i+g,_.z=T*P,u.push(_.x,_.y,_.z),y.set(A,R,P).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-S),b.push(x++)}m.push(b)}for(let I=0;I<n;I++)for(let b=0;b<s;b++){let S=m[b][I],T=m[b+1][I],E=m[b+1][I+1],D=m[b][I+1];(t>0||b!==0)&&(c.push(S,T,D),w+=3),(e>0||b!==s-1)&&(c.push(T,E,D),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){let _=x,w=new ae,R=new G,I=0,b=y===!0?t:e,S=y===!0?1:-1;for(let E=1;E<=n;E++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),x++;let T=x;for(let E=0;E<=n;E++){let z=E/n*h+o,A=Math.cos(z),P=Math.sin(z);R.x=b*P,R.y=g*S,R.z=b*A,u.push(R.x,R.y,R.z),d.push(0,S,0),w.x=A*.5+.5,w.y=P*.5*S+.5,f.push(w.x,w.y),x++}for(let E=0;E<n;E++){let D=_+E,z=T+E;y===!0?c.push(z,z+1,D):c.push(z+1,z,D),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class a extends Js{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class a extends Ht{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,r=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,f=[],x=[],m=[],g=[];for(let p=0;p<c;p++){let v=p*d-r;for(let M=0;M<l;M++){let y=M*u-s;x.push(y,-v,0),m.push(0,0,1),g.push(M/o),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let v=0;v<o;v++){let M=v+l*p,y=v+l*(p+1),_=v+1+l*(p+1),w=v+1+l*p;f.push(M,y,w),f.push(y,_,w)}this.setIndex(f),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zi=class a extends Ht{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(r+o,Math.PI),l=0,c=[],u=new G,d=new G,f=[],x=[],m=[],g=[];for(let p=0;p<=i;p++){let v=[],M=p/i,y=0;p===0&&r===0?y=.5/e:p===i&&h===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let w=_/e;u.x=-t*Math.cos(n+w*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(n+w*s)*Math.sin(r+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(w+y,1-M),v.push(l++)}c.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=c[p][v+1],y=c[p][v],_=c[p+1][v],w=c[p+1][v+1];(p!==0||r>0)&&f.push(M,y,w),(p!==i-1||h<Math.PI)&&f.push(y,_,w)}this.setIndex(f),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ue=class extends rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var an=class extends rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qs=class extends rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function yp(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var cs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eo=class extends cs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],h=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:s=t,o=2*e-i;break;case zl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Dl:r=t,h=2*i-e;break;case zl:r=1,h=i+n[1]-n[0];break;default:r=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(n-e),m=x*x,g=m*x,p=-d*g+2*d*m-d*x,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*x+1,M=(-1-f)*g+(1.5+f)*m+.5*x,y=f*g-f*m;for(let _=0;_!==o;++_)s[_]=p*r[c+_]+v*r[l+_]+M*r[h+_]+y*r[u+_];return s}},io=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[h+d]*c;return s}},no=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(n!==void 0&&yp(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Va,s=t.length-1,r=1;for(let o=1;o<s;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let m=e[u+x];if(m!==e[d+x]||m!==e[f+x]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let u=o*i,d=r*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,h=r*i,l=0;l!==i;++l)e[h+l]=e[o+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Xa;var Bn=class extends Li{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Pr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};so.prototype.ValueTypeName="color";var ro=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};ro.prototype.ValueTypeName="number";var ao=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)Ai.slerpFlat(s,0,r,l-o,r,l,h);return s}},qr=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends Li{constructor(t,e,i){super(t,e,i)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Pr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};oo.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},ho=class{constructor(t,e,i){let n=this,s=!1,r=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yd=new ho,tr=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,lo=class extends tr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=Ga.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Vs.get(r);u===void 0&&(u=[],Vs.set(r,u)),u.push({onLoad:e,onError:n})}return r}let o=Xs("img");function h(){c(),e&&e(this);let u=Vs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Vs.delete(this),s.manager.itemEnd(t)}function l(u){c(),n&&n(u),Ga.remove(`image:${t}`);let d=Vs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}Vs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ga.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Xr=class extends tr{constructor(t){super(t)}load(t,e,i,n){let s=new fi,r=new lo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Yr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends Yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cl=new Wt,Cu=new G,Iu=new G,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $r=class extends Nr{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,r=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends Nl{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var us=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var co=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ec="\\[\\]\\.:\\/",Mp=new RegExp("["+ec+"]","g"),ic="[^"+ec+"]",_p="[^"+ec.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",ic),wp=/(WCOD+)?/.source.replace("WCOD",_p),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Tp=new RegExp("^"+bp+wp+Sp+Ep+"$"),Ap=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let n=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class a{constructor(t,e,i){this.path=e,this.parsedPath=i||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,i):new a(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let e=Tp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ap.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[n];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Bl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);function nc(a,t,e,i){let n=Rp(i);switch(e){case jl:return a*t;case Ro:return a*t/n.components*n.byteLength;case Co:return a*t/n.components*n.byteLength;case Zl:return a*t*2/n.components*n.byteLength;case Io:return a*t*2/n.components*n.byteLength;case $l:return a*t*3/n.components*n.byteLength;case Ke:return a*t*4/n.components*n.byteLength;case Po:return a*t*4/n.components*n.byteLength;case ta:case ea:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ia:case na:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case zo:case Uo:return Math.max(a,16)*Math.max(t,8)/4;case Do:case Lo:return Math.max(a,8)*Math.max(t,8)/2;case Fo:case No:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Qo:case th:case eh:return Math.ceil(a/4)*Math.ceil(t/4)*16;case ih:case nh:return Math.ceil(a/4)*Math.ceil(t/4)*8;case sh:case rh:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rp(a){switch(a){case Ji:case Wl:return{byteLength:1,components:1};case ir:case ql:case hn:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Vn:case Eo:case Oi:return{byteLength:4,components:1};case Xl:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gd(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Up(a){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=a.createBuffer();a.bindBuffer(h,d),a.bufferData(h,l,c),o.onUploadCallback();let f;if(l instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=a.SHORT;else if(l instanceof Uint32Array)f=a.UNSIGNED_INT;else if(l instanceof Int32Array)f=a.INT;else if(l instanceof Int8Array)f=a.BYTE;else if(l instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,l){let c=h.array,u=h.updateRanges;if(a.bindBuffer(l,o),u.length===0)a.bufferSubData(l,0,c);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];a.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(a.deleteBuffer(h.buffer),t.delete(o))}function r(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,h),l.version=o.version}}return{get:n,remove:s,update:r}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,og=`#define TOON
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
}`,hg=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Fp,alphahash_pars_fragment:Np,alphamap_fragment:kp,alphamap_pars_fragment:Bp,alphatest_fragment:Op,alphatest_pars_fragment:Hp,aomap_fragment:Vp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:qp,begin_vertex:Xp,beginnormal_vertex:Yp,bsdfs:jp,iridescence_fragment:$p,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:im,color_pars_vertex:nm,color_vertex:sm,common:rm,cube_uv_reflection_fragment:am,defaultnormal_vertex:om,displacementmap_pars_vertex:hm,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:_m,fog_pars_fragment:bm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Dm,lights_physical_fragment:zm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Nm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Hm,map_fragment:Vm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:qm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:jm,morphcolor_vertex:$m,morphnormal_vertex:Zm,morphtarget_pars_vertex:Km,morphtarget_vertex:Jm,normal_fragment_begin:Qm,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:i0,normal_vertex:n0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:h0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:_0,skinning_pars_vertex:b0,skinning_vertex:w0,skinnormal_vertex:S0,specularmap_fragment:E0,specularmap_pars_fragment:T0,tonemapping_fragment:A0,tonemapping_pars_fragment:R0,transmission_fragment:C0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:D0,uv_vertex:z0,worldpos_vertex:L0,background_vert:U0,background_frag:F0,backgroundCube_vert:N0,backgroundCube_frag:k0,cube_vert:B0,cube_frag:O0,depth_vert:H0,depth_frag:V0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:q0,equirect_frag:X0,linedashed_vert:Y0,linedashed_frag:j0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:Q0,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ig,meshphong_vert:ng,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:hg,points_vert:lg,points_frag:cg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},Ct={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ln={basic:{uniforms:gi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gi([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gi([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gi([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:gi([Ct.common,Ct.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:gi([Ct.lights,Ct.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ln.physical={uniforms:gi([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var hh={r:0,b:0,g:0},ms=new Ri,mg=new Wt;function gg(a,t,e,i,n,s,r){let o=new $t(0),h=s===!0?0:1,l,c,u=null,d=0,f=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function m(M){let y=!1,_=x(M);_===null?p(o,h):_&&_.isColor&&(p(_,1),y=!0);let w=a.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===Jr)?(c===void 0&&(c=new Qt(new Zs(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ps(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ms.copy(y.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ms)),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qt(new Ye(2,2),new Ce({name:"BackgroundMaterial",uniforms:ps(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==a.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(hh,tc(a)),i.buffers.color.setClear(hh.r,hh.g,hh.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),h=y,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,p(o,h)},render:m,addToRenderList:g,dispose:v}}function xg(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,r=!1;function o(S,T,E,D,z){let A=!1,P=u(D,E,T);s!==P&&(s=P,l(s.object)),A=f(S,D,E,z),A&&x(S,D,E,z),z!==null&&t.update(z,a.ELEMENT_ARRAY_BUFFER),(A||r)&&(r=!1,y(S,T,E,D),z!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function h(){return a.createVertexArray()}function l(S){return a.bindVertexArray(S)}function c(S){return a.deleteVertexArray(S)}function u(S,T,E){let D=E.wireframe===!0,z=i[S.id];z===void 0&&(z={},i[S.id]=z);let A=z[T.id];A===void 0&&(A={},z[T.id]=A);let P=A[D];return P===void 0&&(P=d(h()),A[D]=P),P}function d(S){let T=[],E=[],D=[];for(let z=0;z<e;z++)T[z]=0,E[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:E,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,T,E,D){let z=s.attributes,A=T.attributes,P=0,L=E.getAttributes();for(let U in L)if(L[U].location>=0){let q=z[U],Q=A[U];if(Q===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;P++}return s.attributesNum!==P||s.index!==D}function x(S,T,E,D){let z={},A=T.attributes,P=0,L=E.getAttributes();for(let U in L)if(L[U].location>=0){let q=A[U];q===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),z[U]=Q,P++}s.attributes=z,s.attributesNum=P,s.index=D}function m(){let S=s.newAttributes;for(let T=0,E=S.length;T<E;T++)S[T]=0}function g(S){p(S,0)}function p(S,T){let E=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;E[S]=1,D[S]===0&&(a.enableVertexAttribArray(S),D[S]=1),z[S]!==T&&(a.vertexAttribDivisor(S,T),z[S]=T)}function v(){let S=s.newAttributes,T=s.enabledAttributes;for(let E=0,D=T.length;E<D;E++)T[E]!==S[E]&&(a.disableVertexAttribArray(E),T[E]=0)}function M(S,T,E,D,z,A,P){P===!0?a.vertexAttribIPointer(S,T,E,z,A):a.vertexAttribPointer(S,T,E,D,z,A)}function y(S,T,E,D){m();let z=D.attributes,A=E.getAttributes(),P=T.defaultAttributeValues;for(let L in A){let U=A[L];if(U.location>=0){let V=z[L];if(V===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let q=V.normalized,Q=V.itemSize,it=t.get(V);if(it===void 0)continue;let lt=it.buffer,O=it.type,W=it.bytesPerElement,H=O===a.INT||O===a.UNSIGNED_INT||V.gpuType===Eo;if(V.isInterleavedBufferAttribute){let Z=V.data,tt=Z.stride,st=V.offset;if(Z.isInstancedInterleavedBuffer){for(let j=0;j<U.locationSize;j++)p(U.location+j,Z.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<U.locationSize;j++)g(U.location+j);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let j=0;j<U.locationSize;j++)M(U.location+j,Q/U.locationSize,O,q,tt*W,(st+Q/U.locationSize*j)*W,H)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)p(U.location+Z,V.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<U.locationSize;Z++)g(U.location+Z);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let Z=0;Z<U.locationSize;Z++)M(U.location+Z,Q/U.locationSize,O,q,Q*W,Q/U.locationSize*Z*W,H)}}else if(P!==void 0){let q=P[L];if(q!==void 0)switch(q.length){case 2:a.vertexAttrib2fv(U.location,q);break;case 3:a.vertexAttrib3fv(U.location,q);break;case 4:a.vertexAttrib4fv(U.location,q);break;default:a.vertexAttrib1fv(U.location,q)}}}}v()}function _(){I();for(let S in i){let T=i[S];for(let E in T){let D=T[E];for(let z in D)c(D[z].object),delete D[z];delete T[E]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let T=i[S.id];for(let E in T){let D=T[E];for(let z in D)c(D[z].object),delete D[z];delete T[E]}delete i[S.id]}function R(S){for(let T in i){let E=i[T];if(E[S.id]===void 0)continue;let D=E[S.id];for(let z in D)c(D[z].object),delete D[z];delete E[S.id]}}function I(){b(),r=!0,s!==n&&(s=n,l(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function vg(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(a.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let x=0;x<u;x++)f+=c[x];e.update(f,i,1)}function h(l,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],c[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,u);let x=0;for(let m=0;m<u;m++)x+=c[m]*d[m];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function yg(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==Ke&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ji&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Oi&&!I)}function h(R){if(R==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,w=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:w}}function Mg(a){let t=this,e=null,i=0,n=!1,s=!1,r=new nn,o=new oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,p=a.get(u);if(!n||x===null||x.length===0||s&&!g)s?c(null):l();else{let v=s?0:i,M=v*4,y=p.clippingState||null;h.value=y,y=c(x,d,M,f);for(let _=0;_!==M;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,x){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=h.value,x!==!0||g===null){let p=f+m*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==m;++M,y+=4)r.copy(u[M]).applyMatrix4(v,o),r.normal.toArray(g,y),g[y+3]=r.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function _g(a){let t=new WeakMap;function e(r,o){return o===er?r.mapping=ds:o===wo&&(r.mapping=fs),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===er||o===wo)if(t.has(r)){let h=t.get(r).texture;return e(h,r.mapping)}else{let h=r.image;if(h&&h.height>0){let l=new Ja(h.height);return l.fromEquirectangularTexture(a,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var or=4,Md=[.125,.215,.35,.446,.526,.582],vs=20,sc=new $r,_d=new $t,rc=null,ac=0,oc=0,hc=!1,xs=(1+Math.sqrt(5))/2,ar=1/xs,bd=[new G(-xs,ar,0),new G(xs,ar,0),new G(-ar,0,xs),new G(ar,0,xs),new G(0,xs,-ar),new G(0,xs,ar),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],bg=new G,lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:r=256,position:o=bg}=s;rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=hc,t.scissorTest=!1,lh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:hn,format:Ke,colorSpace:rs,depthBuffer:!1},n=wd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(s)),this._blurMaterial=Sg(s,t,e)}return n}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,i,n,s){let h=new di(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_d),u.toneMapping=_n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let m=new Fn({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),g=new Qt(new Zs,m),p=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,p=!0):(m.color.copy(_d),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[M],s.y,s.z)):y===1?(h.up.set(0,0,l[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[M],s.z)):(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[M]));let _=this._cubeSize;lh(n,y*_,M>2?_:0,_,_),u.setRenderTarget(n),p&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ds||t.mapping===fs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;lh(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(r,sc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bd[(n-s-1)%bd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){let h=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vs-1),m=s/x,g=isFinite(s)?1+Math.floor(c*m):vs;g>vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],v=0;for(let R=0;R<vs;++R){let I=R/m,b=Math.exp(-I*I/2);p.push(b),R===0?v+=b:R<g&&(v+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let y=this._sizeLods[n],_=3*y*(n>M-or?n-M+or:0),w=4*(this._cubeSize-y);lh(e,_,w,3*y,2*y),h.setRenderTarget(e),h.render(u,sc)}};function wg(a){let t=[],e=[],i=[],n=a,s=a-or+1+Md.length;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let h=1/o;r>a-or?h=Md[r-a+or-1]:r===0&&(h=0),i.push(h);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,x=6,m=3,g=2,p=1,v=new Float32Array(m*x*f),M=new Float32Array(g*x*f),y=new Float32Array(p*x*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,I=w>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(b,m*x*w),M.set(d,g*x*w);let S=[w,w,w,w,w,w];y.set(S,p*x*w)}let _=new Ht;_.setAttribute("position",new ie(v,m)),_.setAttribute("uv",new ie(M,g)),_.setAttribute("faceIndex",new ie(y,p)),t.push(_),n>or&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wd(a,t,e){let i=new sn(a,t,e);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lh(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function Sg(a,t,e){let i=new Float32Array(vs),n=new G(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Sd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ed(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Eg(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,l=h===er||h===wo,c=h===ds||h===fs;if(l||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new lr(a)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new lr(a)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Tg(a){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Ag(a,t,e,i){let n={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function h(u){let d=u.attributes;for(let f in d)t.update(d[f],a.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,m=0;if(f!==null){let v=f.array;m=f.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],w=v[M+1],R=v[M+2];d.push(_,w,w,R,R,_)}}else if(x!==void 0){let v=x.array;m=x.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,w=M+1,R=M+2;d.push(_,w,w,R,R,_)}}else return;let g=new(Ql(d)?Fr:os)(d,1);g.version=m;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function c(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function Rg(a,t,e){let i;function n(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function h(d,f){a.drawElements(i,f,s,d*r),e.update(f,i,1)}function l(d,f,x){x!==0&&(a.drawElementsInstanced(i,f,s,d*r,x),e.update(f,i,x))}function c(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,x);let g=0;for(let p=0;p<x;p++)g+=f[p];e.update(g,i,1)}function u(d,f,x,m){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,m,0,x);let p=0;for(let v=0;v<x;v++)p+=f[v]*m[v];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Cg(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ig(a,t,e){let i=new WeakMap,n=new ye;function s(r,o,h){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*_*4*u),R=new Lr(w,y,_,u);R.type=Oi,R.needsUpdate=!0;let I=M*4;for(let S=0;S<u;S++){let T=g[S],E=p[S],D=v[S],z=y*_*4*S;for(let A=0;A<T.count;A++){let P=A*I;f===!0&&(n.fromBufferAttribute(T,A),w[z+P+0]=n.x,w[z+P+1]=n.y,w[z+P+2]=n.z,w[z+P+3]=0),x===!0&&(n.fromBufferAttribute(E,A),w[z+P+4]=n.x,w[z+P+5]=n.y,w[z+P+6]=n.z,w[z+P+7]=0),m===!0&&(n.fromBufferAttribute(D,A),w[z+P+8]=n.x,w[z+P+9]=n.y,w[z+P+10]=n.z,w[z+P+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new ae(y,_)},i.set(o,d),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let x=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(a,"morphTargetBaseInfluence",x),h.getUniforms().setValue(a,"morphTargetInfluences",l)}h.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function Pg(a,t,e,i){let n=new WeakMap;function s(h){let l=i.render.frame,c=h.geometry,u=t.get(h,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==l&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),n.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function r(){n=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}var Wd=new fi,Td=new Hr(1,1),qd=new Lr,Xd=new Za,Yd=new kr,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function cr(a,t,e){let i=a[0];if(i<=0||i>0)return a;let n=t*e,s=Ad[n];if(s===void 0&&(s=new Float32Array(n),Ad[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Je(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Qe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function dh(a,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Dg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function zg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2fv(this.addr,t),Qe(e,t)}}function Lg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;a.uniform3fv(this.addr,t),Qe(e,t)}}function Ug(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4fv(this.addr,t),Qe(e,t)}}function Fg(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Pd.set(i),a.uniformMatrix2fv(this.addr,!1,Pd),Qe(e,i)}}function Ng(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Id.set(i),a.uniformMatrix3fv(this.addr,!1,Id),Qe(e,i)}}function kg(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Cd.set(i),a.uniformMatrix4fv(this.addr,!1,Cd),Qe(e,i)}}function Bg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Og(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2iv(this.addr,t),Qe(e,t)}}function Hg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;a.uniform3iv(this.addr,t),Qe(e,t)}}function Vg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4iv(this.addr,t),Qe(e,t)}}function Gg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Wg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2uiv(this.addr,t),Qe(e,t)}}function qg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;a.uniform3uiv(this.addr,t),Qe(e,t)}}function Xg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4uiv(this.addr,t),Qe(e,t)}}function Yg(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Td.compareFunction=Kl,s=Td):s=Wd,e.setTexture2D(t||s,n)}function jg(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xd,n)}function $g(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Yd,n)}function Zg(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||qd,n)}function Kg(a){switch(a){case 5126:return Dg;case 35664:return zg;case 35665:return Lg;case 35666:return Ug;case 35674:return Fg;case 35675:return Ng;case 35676:return kg;case 5124:case 35670:return Bg;case 35667:case 35671:return Og;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return qg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}function Jg(a,t){a.uniform1fv(this.addr,t)}function Qg(a,t){let e=cr(t,this.size,2);a.uniform2fv(this.addr,e)}function tx(a,t){let e=cr(t,this.size,3);a.uniform3fv(this.addr,e)}function ex(a,t){let e=cr(t,this.size,4);a.uniform4fv(this.addr,e)}function ix(a,t){let e=cr(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function nx(a,t){let e=cr(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function sx(a,t){let e=cr(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function rx(a,t){a.uniform1iv(this.addr,t)}function ax(a,t){a.uniform2iv(this.addr,t)}function ox(a,t){a.uniform3iv(this.addr,t)}function hx(a,t){a.uniform4iv(this.addr,t)}function lx(a,t){a.uniform1uiv(this.addr,t)}function cx(a,t){a.uniform2uiv(this.addr,t)}function ux(a,t){a.uniform3uiv(this.addr,t)}function dx(a,t){a.uniform4uiv(this.addr,t)}function fx(a,t,e){let i=this.cache,n=t.length,s=dh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Wd,s[r])}function px(a,t,e){let i=this.cache,n=t.length,s=dh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Xd,s[r])}function mx(a,t,e){let i=this.cache,n=t.length,s=dh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Yd,s[r])}function gx(a,t,e){let i=this.cache,n=t.length,s=dh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||qd,s[r])}function xx(a){switch(a){case 5126:return Jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return ix;case 35675:return nx;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return hx;case 5125:return lx;case 36294:return cx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},lc=/(\w+)(\])?(\[|\.)?/g;function Dd(a,t){a.seq.push(t),a.map[t.id]=t}function vx(a,t,e){let i=a.name,n=i.length;for(lc.lastIndex=0;;){let s=lc.exec(i),r=lc.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&r+2===n){Dd(e,l===void 0?new cc(o,a,t):new uc(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new dc(o),Dd(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);vx(s,r,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.id in e&&i.push(r)}return i}};function zd(a,t,e){let i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}var yx=37297,Mx=0;function _x(a,t){let e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}var Ld=new oe;function bx(a){xe._getMatrix(Ld,xe.workingColorSpace,a);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(a)){case Dr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Ud(a,t,e){let i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_x(a.getShaderSource(t),o)}else return s}function wx(a,t){let e=bx(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sx(a,t){let e;switch(t){case Ju:e="Linear";break;case Qu:e="Reinhard";break;case td:e="Cineon";break;case bo:e="ACESFilmic";break;case id:e="AgX";break;case nd:e="Neutral";break;case ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new G;function Ex(){xe.getLuminanceCoefficients(ch);let a=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function Ax(a){let t=[];for(let e in a){let i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Rx(a,t){let e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=a.getActiveAttrib(t,n),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function sa(a){return a!==""}function Fd(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(a){return a.replace(Cx,Px)}var Ix=new Map;function Px(a,t){let e=he[t];if(e===void 0){let i=Ix.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(a){return a.replace(Dx,zx)}function zx(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Bd(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lx(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Kr?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ds:case fs:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Nx(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case _o:t="ENVMAP_BLENDING_MULTIPLY";break;case Zu:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function kx(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Bx(a,t,e,i){let n=a.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,h=Lx(e),l=Ux(e),c=Fx(e),u=Nx(e),d=kx(e),f=Tx(e),x=Ax(s),m=n.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(g=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?he.tonemapping_pars_fragment:"",e.toneMapping!==_n?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),r=fc(r),r=Fd(r,e),r=Nd(r,e),o=fc(o),o=Fd(o,e),o=Nd(o,e),r=kd(r),o=kd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+g+r,y=v+p+o,_=zd(n,n.VERTEX_SHADER,M),w=zd(n,n.FRAGMENT_SHADER,y);n.attachShader(m,_),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function R(T){if(a.debug.checkShaderErrors){let E=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(_)||"",z=n.getShaderInfoLog(w)||"",A=E.trim(),P=D.trim(),L=z.trim(),U=!0,V=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(U=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,m,_,w);else{let q=Ud(n,_,"vertex"),Q=Ud(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+q+`
`+Q)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(P===""||L==="")&&(V=!1);V&&(T.diagnostics={runnable:U,programLog:A,vertexShader:{log:P,prefix:g},fragmentShader:{log:L,prefix:p}})}n.deleteShader(_),n.deleteShader(w),I=new hr(n,m),b=Rx(n,m)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(m,yx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var Ox=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mc(t),e.set(t,i)),i}},mc=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Hx(a,t,e,i,n,s,r){let o=new Ur,h=new pc,l=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,T,E,D){let z=E.fog,A=D.geometry,P=b.isMeshStandardMaterial?E.environment:null,L=(b.isMeshStandardMaterial?e:t).get(b.envMap||P),U=L&&L.mapping===Jr?L.image.height:null,V=x[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Q=q!==void 0?q.length:0,it=0;A.morphAttributes.position!==void 0&&(it=1),A.morphAttributes.normal!==void 0&&(it=2),A.morphAttributes.color!==void 0&&(it=3);let lt,O,W,H;if(V){let Me=ln[V];lt=Me.vertexShader,O=Me.fragmentShader}else lt=b.vertexShader,O=b.fragmentShader,h.update(b),W=h.getVertexShaderID(b),H=h.getFragmentShaderID(b);let Z=a.getRenderTarget(),tt=a.state.buffers.depth.getReversed(),st=D.isInstancedMesh===!0,j=D.isBatchedMesh===!0,at=!!b.map,ft=!!b.matcap,N=!!L,Mt=!!b.aoMap,bt=!!b.lightMap,St=!!b.bumpMap,mt=!!b.normalMap,ee=!!b.displacementMap,Tt=!!b.emissiveMap,Vt=!!b.metalnessMap,le=!!b.roughnessMap,jt=b.anisotropy>0,B=b.clearcoat>0,C=b.dispersion>0,$=b.iridescence>0,et=b.sheen>0,ut=b.transmission>0,rt=jt&&!!b.anisotropyMap,zt=B&&!!b.clearcoatMap,vt=B&&!!b.clearcoatNormalMap,Ut=B&&!!b.clearcoatRoughnessMap,Nt=$&&!!b.iridescenceMap,pt=$&&!!b.iridescenceThicknessMap,At=et&&!!b.sheenColorMap,Xt=et&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,It=!!b.specularColorMap,ce=!!b.specularIntensityMap,X=ut&&!!b.transmissionMap,yt=ut&&!!b.thicknessMap,Rt=!!b.gradientMap,kt=!!b.alphaMap,gt=b.alphaTest>0,dt=!!b.alphaHash,Ot=!!b.extensions,se=_n;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(se=a.toneMapping);let Ie={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:O,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:j,batchingColor:j&&D._colorsTexture!==null,instancing:st,instancingColor:st&&D.instanceColor!==null,instancingMorph:st&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?a.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:rs,alphaToCoverage:!!b.alphaToCoverage,map:at,matcap:ft,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:U,aoMap:Mt,lightMap:bt,bumpMap:St,normalMap:mt,displacementMap:d&&ee,emissiveMap:Tt,normalMapObjectSpace:mt&&b.normalMapType===od,normalMapTangentSpace:mt&&b.normalMapType===oh,metalnessMap:Vt,roughnessMap:le,anisotropy:jt,anisotropyMap:rt,clearcoat:B,clearcoatMap:zt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ut,dispersion:C,iridescence:$,iridescenceMap:Nt,iridescenceThicknessMap:pt,sheen:et,sheenColorMap:At,sheenRoughnessMap:Xt,specularMap:Gt,specularColorMap:It,specularIntensityMap:ce,transmission:ut,transmissionMap:X,thicknessMap:yt,gradientMap:Rt,opaque:b.transparent===!1&&b.blending===ns&&b.alphaToCoverage===!1,alphaMap:kt,alphaTest:gt,alphaHash:dt,combine:b.combine,mapUv:at&&m(b.map.channel),aoMapUv:Mt&&m(b.aoMap.channel),lightMapUv:bt&&m(b.lightMap.channel),bumpMapUv:St&&m(b.bumpMap.channel),normalMapUv:mt&&m(b.normalMap.channel),displacementMapUv:ee&&m(b.displacementMap.channel),emissiveMapUv:Tt&&m(b.emissiveMap.channel),metalnessMapUv:Vt&&m(b.metalnessMap.channel),roughnessMapUv:le&&m(b.roughnessMap.channel),anisotropyMapUv:rt&&m(b.anisotropyMap.channel),clearcoatMapUv:zt&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:vt&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(b.sheenRoughnessMap.channel),specularMapUv:Gt&&m(b.specularMap.channel),specularColorMapUv:It&&m(b.specularColorMap.channel),specularIntensityMapUv:ce&&m(b.specularIntensityMap.channel),transmissionMapUv:X&&m(b.transmissionMap.channel),thicknessMapUv:yt&&m(b.thicknessMap.channel),alphaMapUv:kt&&m(b.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(mt||jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(at||kt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&T.length>0,shadowMapType:a.shadowMap.type,toneMapping:se,decodeVideoTexture:at&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===li,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||j)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)S.push(T),S.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(v(S,b),M(S,b),S.push(a.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let S=x[b.type],T;if(S){let E=ln[S];T=vd.clone(E.uniforms)}else T=b.uniforms;return T}function _(b,S){let T;for(let E=0,D=c.length;E<D;E++){let z=c[E];if(z.cacheKey===S){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Bx(a,S,b,s),c.push(T)),T}function w(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function R(b){h.remove(b)}function I(){h.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:I}}function Vx(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,h){a.get(r)[o]=h}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Gx(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Od(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Hd(){let a=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,f,x,m,g){let p=a[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},a[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=m,p.group=g),t++,p}function o(u,d,f,x,m,g){let p=r(u,d,f,x,m,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function h(u,d,f,x,m,g){let p=r(u,d,f,x,m,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Gx),i.length>1&&i.sort(d||Od),n.length>1&&n.sort(d||Od)}function c(){for(let u=t,d=a.length;u<d;u++){let f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:c,sort:l}}function Wx(){let a=new WeakMap;function t(i,n){let s=a.get(i),r;return s===void 0?(r=new Hd,a.set(i,[r])):n>=s.length?(r=new Hd,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function qx(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new $t};break;case"SpotLight":e={position:new G,direction:new G,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new G,halfWidth:new G,halfHeight:new G};break}return a[t.id]=e,e}}}function Xx(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var Yx=0;function jx(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function $x(a){let t=new qx,e=Xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let n=new G,s=new Wt,r=new Wt;function o(l){let c=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,x=0,m=0,g=0,p=0,v=0,M=0,y=0,_=0,w=0,R=0;l.sort(jx);for(let b=0,S=l.length;b<S;b++){let T=l[b],E=T.color,D=T.intensity,z=T.distance,A=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=E.r*D,u+=E.g*D,d+=E.b*D;else if(T.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(T.sh.coefficients[P],D);R++}else if(T.isDirectionalLight){let P=t.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=A,i.directionalShadowMatrix[f]=T.shadow.matrix,v++}i.directional[f]=P,f++}else if(T.isSpotLight){let P=t.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(E).multiplyScalar(D),P.distance=z,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,i.spot[m]=P;let L=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,L.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[m]=L.matrix,T.castShadow){let U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=A,y++}m++}else if(T.isRectAreaLight){let P=t.get(T);P.color.copy(E).multiplyScalar(D),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=P,g++}else if(T.isPointLight){let P=t.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){let L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=T.shadow.matrix,M++}i.point[x]=P,x++}else if(T.isHemisphereLight){let P=t.get(T);P.skyColor.copy(T.color).multiplyScalar(D),P.groundColor.copy(T.groundColor).multiplyScalar(D),i.hemi[p]=P,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==m||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==_||I.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,I.directionalLength=f,I.pointLength=x,I.spotLength=m,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=_,I.numLightProbes=R,i.version=Yx++)}function h(l,c){let u=0,d=0,f=0,x=0,m=0,g=c.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:o,setupView:h,state:i}}function Vd(a){let t=new $x(a),e=[],i=[];function n(c){l.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:r}}function Zx(a){let t=new WeakMap;function e(n,s=0){let r=t.get(n),o;return r===void 0?(o=new Vd(a),t.set(n,[o])):s>=r.length?(o=new Vd(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`;function Qx(a,t,e){let i=new kn,n=new ae,s=new ae,r=new ye,o=new Qs({depthPacking:ah}),h=new to,l={},c=e.maxTextureSize,u={[vn]:li,[li]:vn,[fe]:fe},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Kx,fragmentShader:Jx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Qt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let p=this.type;this.render=function(w,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=a.getRenderTarget(),S=a.getActiveCubeFace(),T=a.getActiveMipmapLevel(),E=a.state;E.setBlending(Mn),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let D=p!==on&&this.type===on,z=p===on&&this.type!==on;for(let A=0,P=w.length;A<P;A++){let L=w[A],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let V=U.getFrameExtents();if(n.multiply(V),s.copy(U.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/V.x),n.x=s.x*V.x,U.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/V.y),n.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||D===!0||z===!0){let Q=this.type!==on?{minFilter:Ti,magFilter:Ti}:{};U.map!==null&&U.map.dispose(),U.map=new sn(n.x,n.y,Q),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}a.setRenderTarget(U.map),a.clear();let q=U.getViewportCount();for(let Q=0;Q<q;Q++){let it=U.getViewport(Q);r.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),E.viewport(r),U.updateMatrices(L,Q),i=U.getFrustum(),y(R,I,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===on&&v(U,I),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(b,S,T)};function v(w,R){let I=t.update(m);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new sn(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,a.setRenderTarget(w.mapPass),a.clear(),a.renderBufferDirect(R,null,I,d,m,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,a.setRenderTarget(w.map),a.clear(),a.renderBufferDirect(R,null,I,f,m,null)}function M(w,R,I,b){let S=null,T=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)S=T;else if(S=I.isPointLight===!0?h:o,a.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=S.uuid,D=R.uuid,z=l[E];z===void 0&&(z={},l[E]=z);let A=z[D];A===void 0&&(A=S.clone(),z[D]=A,R.addEventListener("dispose",_)),S=A}if(S.visible=R.visible,S.wireframe=R.wireframe,b===on?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=a.properties.get(S);E.light=I}return S}function y(w,R,I,b,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===on)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let D=t.update(w),z=w.material;if(Array.isArray(z)){let A=D.groups;for(let P=0,L=A.length;P<L;P++){let U=A[P],V=z[U.materialIndex];if(V&&V.visible){let q=M(w,V,b,S);w.onBeforeShadow(a,w,R,I,D,q,U),a.renderBufferDirect(I,null,D,q,w,U),w.onAfterShadow(a,w,R,I,D,q,U)}}}else if(z.visible){let A=M(w,z,b,S);w.onBeforeShadow(a,w,R,I,D,A,null),a.renderBufferDirect(I,null,D,A,w,null),w.onAfterShadow(a,w,R,I,D,A,null)}}let E=w.children;for(let D=0,z=E.length;D<z;D++)y(E[D],R,I,b,S)}function _(w){w.target.removeEventListener("dispose",_);for(let I in l){let b=l[I],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var t1={[po]:mo,[go]:yo,[xo]:Mo,[ss]:vo,[mo]:po,[yo]:go,[Mo]:xo,[vo]:ss};function e1(a,t){function e(){let X=!1,yt=new ye,Rt=null,kt=new ye(0,0,0,0);return{setMask:function(gt){Rt!==gt&&!X&&(a.colorMask(gt,gt,gt,gt),Rt=gt)},setLocked:function(gt){X=gt},setClear:function(gt,dt,Ot,se,Ie){Ie===!0&&(gt*=se,dt*=se,Ot*=se),yt.set(gt,dt,Ot,se),kt.equals(yt)===!1&&(a.clearColor(gt,dt,Ot,se),kt.copy(yt))},reset:function(){X=!1,Rt=null,kt.set(-1,0,0,0)}}}function i(){let X=!1,yt=!1,Rt=null,kt=null,gt=null;return{setReversed:function(dt){if(yt!==dt){let Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),yt=dt;let se=gt;gt=null,this.setClear(se)}},getReversed:function(){return yt},setTest:function(dt){dt?Z(a.DEPTH_TEST):tt(a.DEPTH_TEST)},setMask:function(dt){Rt!==dt&&!X&&(a.depthMask(dt),Rt=dt)},setFunc:function(dt){if(yt&&(dt=t1[dt]),kt!==dt){switch(dt){case po:a.depthFunc(a.NEVER);break;case mo:a.depthFunc(a.ALWAYS);break;case go:a.depthFunc(a.LESS);break;case ss:a.depthFunc(a.LEQUAL);break;case xo:a.depthFunc(a.EQUAL);break;case vo:a.depthFunc(a.GEQUAL);break;case yo:a.depthFunc(a.GREATER);break;case Mo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}kt=dt}},setLocked:function(dt){X=dt},setClear:function(dt){gt!==dt&&(yt&&(dt=1-dt),a.clearDepth(dt),gt=dt)},reset:function(){X=!1,Rt=null,kt=null,gt=null,yt=!1}}}function n(){let X=!1,yt=null,Rt=null,kt=null,gt=null,dt=null,Ot=null,se=null,Ie=null;return{setTest:function(Me){X||(Me?Z(a.STENCIL_TEST):tt(a.STENCIL_TEST))},setMask:function(Me){yt!==Me&&!X&&(a.stencilMask(Me),yt=Me)},setFunc:function(Me,cn,en){(Rt!==Me||kt!==cn||gt!==en)&&(a.stencilFunc(Me,cn,en),Rt=Me,kt=cn,gt=en)},setOp:function(Me,cn,en){(dt!==Me||Ot!==cn||se!==en)&&(a.stencilOp(Me,cn,en),dt=Me,Ot=cn,se=en)},setLocked:function(Me){X=Me},setClear:function(Me){Ie!==Me&&(a.clearStencil(Me),Ie=Me)},reset:function(){X=!1,yt=null,Rt=null,kt=null,gt=null,dt=null,Ot=null,se=null,Ie=null}}}let s=new e,r=new i,o=new n,h=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,f=[],x=null,m=!1,g=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new $t(0,0,0),I=0,b=!1,S=null,T=null,E=null,D=null,z=null,A=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,L=0,U=a.getParameter(a.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=L>=2);let V=null,q={},Q=a.getParameter(a.SCISSOR_BOX),it=a.getParameter(a.VIEWPORT),lt=new ye().fromArray(Q),O=new ye().fromArray(it);function W(X,yt,Rt,kt){let gt=new Uint8Array(4),dt=a.createTexture();a.bindTexture(X,dt),a.texParameteri(X,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(X,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ot=0;Ot<Rt;Ot++)X===a.TEXTURE_3D||X===a.TEXTURE_2D_ARRAY?a.texImage3D(yt,0,a.RGBA,1,1,kt,0,a.RGBA,a.UNSIGNED_BYTE,gt):a.texImage2D(yt+Ot,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,gt);return dt}let H={};H[a.TEXTURE_2D]=W(a.TEXTURE_2D,a.TEXTURE_2D,1),H[a.TEXTURE_CUBE_MAP]=W(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[a.TEXTURE_2D_ARRAY]=W(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),H[a.TEXTURE_3D]=W(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(a.DEPTH_TEST),r.setFunc(ss),St(!1),mt(Ol),Z(a.CULL_FACE),Mt(Mn);function Z(X){c[X]!==!0&&(a.enable(X),c[X]=!0)}function tt(X){c[X]!==!1&&(a.disable(X),c[X]=!1)}function st(X,yt){return u[X]!==yt?(a.bindFramebuffer(X,yt),u[X]=yt,X===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=yt),X===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=yt),!0):!1}function j(X,yt){let Rt=f,kt=!1;if(X){Rt=d.get(yt),Rt===void 0&&(Rt=[],d.set(yt,Rt));let gt=X.textures;if(Rt.length!==gt.length||Rt[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Ot=gt.length;dt<Ot;dt++)Rt[dt]=a.COLOR_ATTACHMENT0+dt;Rt.length=gt.length,kt=!0}}else Rt[0]!==a.BACK&&(Rt[0]=a.BACK,kt=!0);kt&&a.drawBuffers(Rt)}function at(X){return x!==X?(a.useProgram(X),x=X,!0):!1}let ft={[Un]:a.FUNC_ADD,[Lu]:a.FUNC_SUBTRACT,[Uu]:a.FUNC_REVERSE_SUBTRACT};ft[Fu]=a.MIN,ft[Nu]=a.MAX;let N={[ku]:a.ZERO,[fo]:a.ONE,[Bu]:a.SRC_COLOR,[Wa]:a.SRC_ALPHA,[qu]:a.SRC_ALPHA_SATURATE,[Gu]:a.DST_COLOR,[Hu]:a.DST_ALPHA,[Ou]:a.ONE_MINUS_SRC_COLOR,[Ws]:a.ONE_MINUS_SRC_ALPHA,[Wu]:a.ONE_MINUS_DST_COLOR,[Vu]:a.ONE_MINUS_DST_ALPHA,[Xu]:a.CONSTANT_COLOR,[Yu]:a.ONE_MINUS_CONSTANT_COLOR,[ju]:a.CONSTANT_ALPHA,[$u]:a.ONE_MINUS_CONSTANT_ALPHA};function Mt(X,yt,Rt,kt,gt,dt,Ot,se,Ie,Me){if(X===Mn){m===!0&&(tt(a.BLEND),m=!1);return}if(m===!1&&(Z(a.BLEND),m=!0),X!==uo){if(X!==g||Me!==b){if((p!==Un||y!==Un)&&(a.blendEquation(a.FUNC_ADD),p=Un,y=Un),Me)switch(X){case ns:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ki:a.blendFunc(a.ONE,a.ONE);break;case Hl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ns:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ki:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,M=null,_=null,w=null,R.set(0,0,0),I=0,g=X,b=Me}return}gt=gt||yt,dt=dt||Rt,Ot=Ot||kt,(yt!==p||gt!==y)&&(a.blendEquationSeparate(ft[yt],ft[gt]),p=yt,y=gt),(Rt!==v||kt!==M||dt!==_||Ot!==w)&&(a.blendFuncSeparate(N[Rt],N[kt],N[dt],N[Ot]),v=Rt,M=kt,_=dt,w=Ot),(se.equals(R)===!1||Ie!==I)&&(a.blendColor(se.r,se.g,se.b,Ie),R.copy(se),I=Ie),g=X,b=!1}function bt(X,yt){X.side===fe?tt(a.CULL_FACE):Z(a.CULL_FACE);let Rt=X.side===li;yt&&(Rt=!Rt),St(Rt),X.blending===ns&&X.transparent===!1?Mt(Mn):Mt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);let kt=X.stencilWrite;o.setTest(kt),kt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Tt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Z(a.SAMPLE_ALPHA_TO_COVERAGE):tt(a.SAMPLE_ALPHA_TO_COVERAGE)}function St(X){S!==X&&(X?a.frontFace(a.CW):a.frontFace(a.CCW),S=X)}function mt(X){X!==Pu?(Z(a.CULL_FACE),X!==T&&(X===Ol?a.cullFace(a.BACK):X===Du?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):tt(a.CULL_FACE),T=X}function ee(X){X!==E&&(P&&a.lineWidth(X),E=X)}function Tt(X,yt,Rt){X?(Z(a.POLYGON_OFFSET_FILL),(D!==yt||z!==Rt)&&(a.polygonOffset(yt,Rt),D=yt,z=Rt)):tt(a.POLYGON_OFFSET_FILL)}function Vt(X){X?Z(a.SCISSOR_TEST):tt(a.SCISSOR_TEST)}function le(X){X===void 0&&(X=a.TEXTURE0+A-1),V!==X&&(a.activeTexture(X),V=X)}function jt(X,yt,Rt){Rt===void 0&&(V===null?Rt=a.TEXTURE0+A-1:Rt=V);let kt=q[Rt];kt===void 0&&(kt={type:void 0,texture:void 0},q[Rt]=kt),(kt.type!==X||kt.texture!==yt)&&(V!==Rt&&(a.activeTexture(Rt),V=Rt),a.bindTexture(X,yt||H[X]),kt.type=X,kt.texture=yt)}function B(){let X=q[V];X!==void 0&&X.type!==void 0&&(a.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function C(){try{a.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{a.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{a.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{a.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{a.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{a.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{a.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{a.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{a.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{a.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(X){lt.equals(X)===!1&&(a.scissor(X.x,X.y,X.z,X.w),lt.copy(X))}function Xt(X){O.equals(X)===!1&&(a.viewport(X.x,X.y,X.z,X.w),O.copy(X))}function Gt(X,yt){let Rt=l.get(yt);Rt===void 0&&(Rt=new WeakMap,l.set(yt,Rt));let kt=Rt.get(X);kt===void 0&&(kt=a.getUniformBlockIndex(yt,X.name),Rt.set(X,kt))}function It(X,yt){let kt=l.get(yt).get(X);h.get(yt)!==kt&&(a.uniformBlockBinding(yt,kt,X.__bindingPointIndex),h.set(yt,kt))}function ce(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},V=null,q={},u={},d=new WeakMap,f=[],x=null,m=!1,g=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new $t(0,0,0),I=0,b=!1,S=null,T=null,E=null,D=null,z=null,lt.set(0,0,a.canvas.width,a.canvas.height),O.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Z,disable:tt,bindFramebuffer:st,drawBuffers:j,useProgram:at,setBlending:Mt,setMaterial:bt,setFlipSided:St,setCullFace:mt,setLineWidth:ee,setPolygonOffset:Tt,setScissorTest:Vt,activeTexture:le,bindTexture:jt,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:Nt,texImage3D:pt,updateUBOMapping:Gt,uniformBlockBinding:It,texStorage2D:vt,texStorage3D:Ut,texSubImage2D:et,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:zt,scissor:At,viewport:Xt,reset:ce}}function i1(a,t,e,i,n,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,C){return f?new OffscreenCanvas(B,C):Xs("canvas")}function m(B,C,$){let et=1,ut=jt(B);if((ut.width>$||ut.height>$)&&(et=$/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let rt=Math.floor(et*ut.width),zt=Math.floor(et*ut.height);u===void 0&&(u=x(rt,zt));let vt=C?x(rt,zt):u;return vt.width=rt,vt.height=zt,vt.getContext("2d").drawImage(B,0,0,rt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+zt+")."),vt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){a.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?a.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(B,C,$,et,ut=!1){if(B!==null){if(a[B]!==void 0)return a[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let rt=C;if(C===a.RED&&($===a.FLOAT&&(rt=a.R32F),$===a.HALF_FLOAT&&(rt=a.R16F),$===a.UNSIGNED_BYTE&&(rt=a.R8)),C===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(rt=a.R8UI),$===a.UNSIGNED_SHORT&&(rt=a.R16UI),$===a.UNSIGNED_INT&&(rt=a.R32UI),$===a.BYTE&&(rt=a.R8I),$===a.SHORT&&(rt=a.R16I),$===a.INT&&(rt=a.R32I)),C===a.RG&&($===a.FLOAT&&(rt=a.RG32F),$===a.HALF_FLOAT&&(rt=a.RG16F),$===a.UNSIGNED_BYTE&&(rt=a.RG8)),C===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(rt=a.RG8UI),$===a.UNSIGNED_SHORT&&(rt=a.RG16UI),$===a.UNSIGNED_INT&&(rt=a.RG32UI),$===a.BYTE&&(rt=a.RG8I),$===a.SHORT&&(rt=a.RG16I),$===a.INT&&(rt=a.RG32I)),C===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(rt=a.RGB8UI),$===a.UNSIGNED_SHORT&&(rt=a.RGB16UI),$===a.UNSIGNED_INT&&(rt=a.RGB32UI),$===a.BYTE&&(rt=a.RGB8I),$===a.SHORT&&(rt=a.RGB16I),$===a.INT&&(rt=a.RGB32I)),C===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(rt=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(rt=a.RGBA16UI),$===a.UNSIGNED_INT&&(rt=a.RGBA32UI),$===a.BYTE&&(rt=a.RGBA8I),$===a.SHORT&&(rt=a.RGBA16I),$===a.INT&&(rt=a.RGBA32I)),C===a.RGB&&($===a.UNSIGNED_INT_5_9_9_9_REV&&(rt=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(rt=a.R11F_G11F_B10F)),C===a.RGBA){let zt=ut?Dr:xe.getTransfer(et);$===a.FLOAT&&(rt=a.RGBA32F),$===a.HALF_FLOAT&&(rt=a.RGBA16F),$===a.UNSIGNED_BYTE&&(rt=zt===_e?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT_4_4_4_4&&(rt=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(rt=a.RGB5_A1)}return(rt===a.R16F||rt===a.R32F||rt===a.RG16F||rt===a.RG32F||rt===a.RGBA16F||rt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(B,C){let $;return B?C===null||C===Vn||C===nr?$=a.DEPTH24_STENCIL8:C===Oi?$=a.DEPTH32F_STENCIL8:C===ir&&($=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Vn||C===nr?$=a.DEPTH_COMPONENT24:C===Oi?$=a.DEPTH_COMPONENT32F:C===ir&&($=a.DEPTH_COMPONENT16),$}function _(B,C){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ti&&B.minFilter!==ai?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function w(B){let C=B.target;C.removeEventListener("dispose",w),I(C),C.isVideoTexture&&c.delete(C)}function R(B){let C=B.target;C.removeEventListener("dispose",R),S(C)}function I(B){let C=i.get(B);if(C.__webglInit===void 0)return;let $=B.source,et=d.get($);if(et){let ut=et[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(B),Object.keys(et).length===0&&d.delete($)}i.remove(B)}function b(B){let C=i.get(B);a.deleteTexture(C.__webglTexture);let $=B.source,et=d.get($);delete et[C.__cacheKey],r.memory.textures--}function S(B){let C=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(C.__webglFramebuffer[et]))for(let ut=0;ut<C.__webglFramebuffer[et].length;ut++)a.deleteFramebuffer(C.__webglFramebuffer[et][ut]);else a.deleteFramebuffer(C.__webglFramebuffer[et]);C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer[et])}else{if(Array.isArray(C.__webglFramebuffer))for(let et=0;et<C.__webglFramebuffer.length;et++)a.deleteFramebuffer(C.__webglFramebuffer[et]);else a.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&a.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let et=0;et<C.__webglColorRenderbuffer.length;et++)C.__webglColorRenderbuffer[et]&&a.deleteRenderbuffer(C.__webglColorRenderbuffer[et]);C.__webglDepthRenderbuffer&&a.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=B.textures;for(let et=0,ut=$.length;et<ut;et++){let rt=i.get($[et]);rt.__webglTexture&&(a.deleteTexture(rt.__webglTexture),r.memory.textures--),i.remove($[et])}i.remove(B)}let T=0;function E(){T=0}function D(){let B=T;return B>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+n.maxTextures),T+=1,B}function z(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function A(B,C){let $=i.get(B);if(B.isVideoTexture&&Vt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let et=B.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,B,C);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+C)}function P(B,C){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){H($,B,C);return}e.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+C)}function L(B,C){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){H($,B,C);return}e.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+C)}function U(B,C){let $=i.get(B);if(B.version>0&&$.__version!==B.version){Z($,B,C);return}e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+C)}let V={[Bi]:a.REPEAT,[Ln]:a.CLAMP_TO_EDGE,[qa]:a.MIRRORED_REPEAT},q={[Ti]:a.NEAREST,[rd]:a.NEAREST_MIPMAP_NEAREST,[Qr]:a.NEAREST_MIPMAP_LINEAR,[ai]:a.LINEAR,[So]:a.LINEAR_MIPMAP_NEAREST,[Hn]:a.LINEAR_MIPMAP_LINEAR},Q={[hd]:a.NEVER,[pd]:a.ALWAYS,[ld]:a.LESS,[Kl]:a.LEQUAL,[cd]:a.EQUAL,[fd]:a.GEQUAL,[ud]:a.GREATER,[dd]:a.NOTEQUAL};function it(B,C){if(C.type===Oi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ai||C.magFilter===So||C.magFilter===Qr||C.magFilter===Hn||C.minFilter===ai||C.minFilter===So||C.minFilter===Qr||C.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(B,a.TEXTURE_WRAP_S,V[C.wrapS]),a.texParameteri(B,a.TEXTURE_WRAP_T,V[C.wrapT]),(B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY)&&a.texParameteri(B,a.TEXTURE_WRAP_R,V[C.wrapR]),a.texParameteri(B,a.TEXTURE_MAG_FILTER,q[C.magFilter]),a.texParameteri(B,a.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(a.texParameteri(B,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(B,a.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ti||C.minFilter!==Qr&&C.minFilter!==Hn||C.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");a.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function lt(B,C){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",w));let et=C.source,ut=d.get(et);ut===void 0&&(ut={},d.set(et,ut));let rt=z(C);if(rt!==B.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,$=!0),ut[rt].usedTimes++;let zt=ut[B.__cacheKey];zt!==void 0&&(ut[B.__cacheKey].usedTimes--,zt.usedTimes===0&&b(C)),B.__cacheKey=rt,B.__webglTexture=ut[rt].texture}return $}function O(B,C,$){return Math.floor(Math.floor(B/$)/C)}function W(B,C,$,et){let rt=B.updateRanges;if(rt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,C.width,C.height,$,et,C.data);else{rt.sort((pt,At)=>pt.start-At.start);let zt=0;for(let pt=1;pt<rt.length;pt++){let At=rt[zt],Xt=rt[pt],Gt=At.start+At.count,It=O(Xt.start,C.width,4),ce=O(At.start,C.width,4);Xt.start<=Gt+1&&It===ce&&O(Xt.start+Xt.count-1,C.width,4)===It?At.count=Math.max(At.count,Xt.start+Xt.count-At.start):(++zt,rt[zt]=Xt)}rt.length=zt+1;let vt=a.getParameter(a.UNPACK_ROW_LENGTH),Ut=a.getParameter(a.UNPACK_SKIP_PIXELS),Nt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,C.width);for(let pt=0,At=rt.length;pt<At;pt++){let Xt=rt[pt],Gt=Math.floor(Xt.start/4),It=Math.ceil(Xt.count/4),ce=Gt%C.width,X=Math.floor(Gt/C.width),yt=It,Rt=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,ce),a.pixelStorei(a.UNPACK_SKIP_ROWS,X),e.texSubImage2D(a.TEXTURE_2D,0,ce,X,yt,Rt,$,et,C.data)}B.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,vt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ut),a.pixelStorei(a.UNPACK_SKIP_ROWS,Nt)}}function H(B,C,$){let et=a.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(et=a.TEXTURE_2D_ARRAY),C.isData3DTexture&&(et=a.TEXTURE_3D);let ut=lt(B,C),rt=C.source;e.bindTexture(et,B.__webglTexture,a.TEXTURE0+$);let zt=i.get(rt);if(rt.version!==zt.__version||ut===!0){e.activeTexture(a.TEXTURE0+$);let vt=xe.getPrimaries(xe.workingColorSpace),Ut=C.colorSpace===bn?null:xe.getPrimaries(C.colorSpace),Nt=C.colorSpace===bn||vt===Ut?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let pt=m(C.image,!1,n.maxTextureSize);pt=le(C,pt);let At=s.convert(C.format,C.colorSpace),Xt=s.convert(C.type),Gt=M(C.internalFormat,At,Xt,C.colorSpace,C.isVideoTexture);it(et,C);let It,ce=C.mipmaps,X=C.isVideoTexture!==!0,yt=zt.__version===void 0||ut===!0,Rt=rt.dataReady,kt=_(C,pt);if(C.isDepthTexture)Gt=y(C.format===sr,C.type),yt&&(X?e.texStorage2D(a.TEXTURE_2D,1,Gt,pt.width,pt.height):e.texImage2D(a.TEXTURE_2D,0,Gt,pt.width,pt.height,0,At,Xt,null));else if(C.isDataTexture)if(ce.length>0){X&&yt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,ce[0].width,ce[0].height);for(let gt=0,dt=ce.length;gt<dt;gt++)It=ce[gt],X?Rt&&e.texSubImage2D(a.TEXTURE_2D,gt,0,0,It.width,It.height,At,Xt,It.data):e.texImage2D(a.TEXTURE_2D,gt,Gt,It.width,It.height,0,At,Xt,It.data);C.generateMipmaps=!1}else X?(yt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,pt.width,pt.height),Rt&&W(C,pt,At,Xt)):e.texImage2D(a.TEXTURE_2D,0,Gt,pt.width,pt.height,0,At,Xt,pt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){X&&yt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,kt,Gt,ce[0].width,ce[0].height,pt.depth);for(let gt=0,dt=ce.length;gt<dt;gt++)if(It=ce[gt],C.format!==Ke)if(At!==null)if(X){if(Rt)if(C.layerUpdates.size>0){let Ot=nc(It.width,It.height,C.format,C.type);for(let se of C.layerUpdates){let Ie=It.data.subarray(se*Ot/It.data.BYTES_PER_ELEMENT,(se+1)*Ot/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,se,It.width,It.height,1,At,Ie)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,0,It.width,It.height,pt.depth,At,It.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,gt,Gt,It.width,It.height,pt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Rt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,0,It.width,It.height,pt.depth,At,Xt,It.data):e.texImage3D(a.TEXTURE_2D_ARRAY,gt,Gt,It.width,It.height,pt.depth,0,At,Xt,It.data)}else{X&&yt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,ce[0].width,ce[0].height);for(let gt=0,dt=ce.length;gt<dt;gt++)It=ce[gt],C.format!==Ke?At!==null?X?Rt&&e.compressedTexSubImage2D(a.TEXTURE_2D,gt,0,0,It.width,It.height,At,It.data):e.compressedTexImage2D(a.TEXTURE_2D,gt,Gt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Rt&&e.texSubImage2D(a.TEXTURE_2D,gt,0,0,It.width,It.height,At,Xt,It.data):e.texImage2D(a.TEXTURE_2D,gt,Gt,It.width,It.height,0,At,Xt,It.data)}else if(C.isDataArrayTexture)if(X){if(yt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,kt,Gt,pt.width,pt.height,pt.depth),Rt)if(C.layerUpdates.size>0){let gt=nc(pt.width,pt.height,C.format,C.type);for(let dt of C.layerUpdates){let Ot=pt.data.subarray(dt*gt/pt.data.BYTES_PER_ELEMENT,(dt+1)*gt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,dt,pt.width,pt.height,1,At,Xt,Ot)}C.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,At,Xt,pt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Gt,pt.width,pt.height,pt.depth,0,At,Xt,pt.data);else if(C.isData3DTexture)X?(yt&&e.texStorage3D(a.TEXTURE_3D,kt,Gt,pt.width,pt.height,pt.depth),Rt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,At,Xt,pt.data)):e.texImage3D(a.TEXTURE_3D,0,Gt,pt.width,pt.height,pt.depth,0,At,Xt,pt.data);else if(C.isFramebufferTexture){if(yt)if(X)e.texStorage2D(a.TEXTURE_2D,kt,Gt,pt.width,pt.height);else{let gt=pt.width,dt=pt.height;for(let Ot=0;Ot<kt;Ot++)e.texImage2D(a.TEXTURE_2D,Ot,Gt,gt,dt,0,At,Xt,null),gt>>=1,dt>>=1}}else if(ce.length>0){if(X&&yt){let gt=jt(ce[0]);e.texStorage2D(a.TEXTURE_2D,kt,Gt,gt.width,gt.height)}for(let gt=0,dt=ce.length;gt<dt;gt++)It=ce[gt],X?Rt&&e.texSubImage2D(a.TEXTURE_2D,gt,0,0,At,Xt,It):e.texImage2D(a.TEXTURE_2D,gt,Gt,At,Xt,It);C.generateMipmaps=!1}else if(X){if(yt){let gt=jt(pt);e.texStorage2D(a.TEXTURE_2D,kt,Gt,gt.width,gt.height)}Rt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,At,Xt,pt)}else e.texImage2D(a.TEXTURE_2D,0,Gt,At,Xt,pt);g(C)&&p(et),zt.__version=rt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Z(B,C,$){if(C.image.length!==6)return;let et=lt(B,C),ut=C.source;e.bindTexture(a.TEXTURE_CUBE_MAP,B.__webglTexture,a.TEXTURE0+$);let rt=i.get(ut);if(ut.version!==rt.__version||et===!0){e.activeTexture(a.TEXTURE0+$);let zt=xe.getPrimaries(xe.workingColorSpace),vt=C.colorSpace===bn?null:xe.getPrimaries(C.colorSpace),Ut=C.colorSpace===bn||zt===vt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Nt=C.isCompressedTexture||C.image[0].isCompressedTexture,pt=C.image[0]&&C.image[0].isDataTexture,At=[];for(let dt=0;dt<6;dt++)!Nt&&!pt?At[dt]=m(C.image[dt],!0,n.maxCubemapSize):At[dt]=pt?C.image[dt].image:C.image[dt],At[dt]=le(C,At[dt]);let Xt=At[0],Gt=s.convert(C.format,C.colorSpace),It=s.convert(C.type),ce=M(C.internalFormat,Gt,It,C.colorSpace),X=C.isVideoTexture!==!0,yt=rt.__version===void 0||et===!0,Rt=ut.dataReady,kt=_(C,Xt);it(a.TEXTURE_CUBE_MAP,C);let gt;if(Nt){X&&yt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,ce,Xt.width,Xt.height);for(let dt=0;dt<6;dt++){gt=At[dt].mipmaps;for(let Ot=0;Ot<gt.length;Ot++){let se=gt[Ot];C.format!==Ke?Gt!==null?X?Rt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot,0,0,se.width,se.height,Gt,se.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot,ce,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot,0,0,se.width,se.height,Gt,It,se.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot,ce,se.width,se.height,0,Gt,It,se.data)}}}else{if(gt=C.mipmaps,X&&yt){gt.length>0&&kt++;let dt=jt(At[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,ce,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(pt){X?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,At[dt].width,At[dt].height,Gt,It,At[dt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ce,At[dt].width,At[dt].height,0,Gt,It,At[dt].data);for(let Ot=0;Ot<gt.length;Ot++){let Ie=gt[Ot].image[dt].image;X?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot+1,0,0,Ie.width,Ie.height,Gt,It,Ie.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot+1,ce,Ie.width,Ie.height,0,Gt,It,Ie.data)}}else{X?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Gt,It,At[dt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ce,Gt,It,At[dt]);for(let Ot=0;Ot<gt.length;Ot++){let se=gt[Ot];X?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot+1,0,0,Gt,It,se.image[dt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ot+1,ce,Gt,It,se.image[dt])}}}g(C)&&p(a.TEXTURE_CUBE_MAP),rt.__version=ut.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function tt(B,C,$,et,ut,rt){let zt=s.convert($.format,$.colorSpace),vt=s.convert($.type),Ut=M($.internalFormat,zt,vt,$.colorSpace),Nt=i.get(C),pt=i.get($);if(pt.__renderTarget=C,!Nt.__hasExternalTextures){let At=Math.max(1,C.width>>rt),Xt=Math.max(1,C.height>>rt);ut===a.TEXTURE_3D||ut===a.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Ut,At,Xt,C.depth,0,zt,vt,null):e.texImage2D(ut,rt,Ut,At,Xt,0,zt,vt,null)}e.bindFramebuffer(a.FRAMEBUFFER,B),Tt(C)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,et,ut,pt.__webglTexture,0,ee(C)):(ut===a.TEXTURE_2D||ut>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,et,ut,pt.__webglTexture,rt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function st(B,C,$){if(a.bindRenderbuffer(a.RENDERBUFFER,B),C.depthBuffer){let et=C.depthTexture,ut=et&&et.isDepthTexture?et.type:null,rt=y(C.stencilBuffer,ut),zt=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,vt=ee(C);Tt(C)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,vt,rt,C.width,C.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,vt,rt,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,rt,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,zt,a.RENDERBUFFER,B)}else{let et=C.textures;for(let ut=0;ut<et.length;ut++){let rt=et[ut],zt=s.convert(rt.format,rt.colorSpace),vt=s.convert(rt.type),Ut=M(rt.internalFormat,zt,vt,rt.colorSpace),Nt=ee(C);$&&Tt(C)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Nt,Ut,C.width,C.height):Tt(C)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Nt,Ut,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,Ut,C.width,C.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function j(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(C.depthTexture);et.__renderTarget=C,(!et.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),A(C.depthTexture,0);let ut=et.__webglTexture,rt=ee(C);if(C.depthTexture.format===qs)Tt(C)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ut,0,rt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ut,0);else if(C.depthTexture.format===sr)Tt(C)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ut,0,rt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function at(B){let C=i.get(B),$=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let et=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),et){let ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=et}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let et=B.texture.mipmaps;et&&et.length>0?j(C.__webglFramebuffer[0],B):j(C.__webglFramebuffer,B)}else if($){C.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer[et]),C.__webglDepthbuffer[et]===void 0)C.__webglDepthbuffer[et]=a.createRenderbuffer(),st(C.__webglDepthbuffer[et],B,!1);else{let ut=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer[et];a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,ut,a.RENDERBUFFER,rt)}}else{let et=B.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=a.createRenderbuffer(),st(C.__webglDepthbuffer,B,!1);else{let ut=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,ut,a.RENDERBUFFER,rt)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function ft(B,C,$){let et=i.get(B);C!==void 0&&tt(et.__webglFramebuffer,B,B.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&at(B)}function N(B){let C=B.texture,$=i.get(B),et=i.get(C);B.addEventListener("dispose",R);let ut=B.textures,rt=B.isWebGLCubeRenderTarget===!0,zt=ut.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=a.createTexture()),et.__version=C.version,r.memory.textures++),rt){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)$.__webglFramebuffer[vt][Ut]=a.createFramebuffer()}else $.__webglFramebuffer[vt]=a.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<C.mipmaps.length;vt++)$.__webglFramebuffer[vt]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(zt)for(let vt=0,Ut=ut.length;vt<Ut;vt++){let Nt=i.get(ut[vt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=a.createTexture(),r.memory.textures++)}if(B.samples>0&&Tt(B)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<ut.length;vt++){let Ut=ut[vt];$.__webglColorRenderbuffer[vt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);let Nt=s.convert(Ut.format,Ut.colorSpace),pt=s.convert(Ut.type),At=M(Ut.internalFormat,Nt,pt,Ut.colorSpace,B.isXRRenderTarget===!0),Xt=ee(B);a.renderbufferStorageMultisample(a.RENDERBUFFER,Xt,At,B.width,B.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+vt,a.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}a.bindRenderbuffer(a.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),st($.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(rt){e.bindTexture(a.TEXTURE_CUBE_MAP,et.__webglTexture),it(a.TEXTURE_CUBE_MAP,C);for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)tt($.__webglFramebuffer[vt][Ut],B,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut);else tt($.__webglFramebuffer[vt],B,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(C)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let vt=0,Ut=ut.length;vt<Ut;vt++){let Nt=ut[vt],pt=i.get(Nt),At=a.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(At=B.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(At,pt.__webglTexture),it(At,Nt),tt($.__webglFramebuffer,B,Nt,a.COLOR_ATTACHMENT0+vt,At,0),g(Nt)&&p(At)}e.unbindTexture()}else{let vt=a.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(vt=B.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),it(vt,C),C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)tt($.__webglFramebuffer[Ut],B,C,a.COLOR_ATTACHMENT0,vt,Ut);else tt($.__webglFramebuffer,B,C,a.COLOR_ATTACHMENT0,vt,0);g(C)&&p(vt),e.unbindTexture()}B.depthBuffer&&at(B)}function Mt(B){let C=B.textures;for(let $=0,et=C.length;$<et;$++){let ut=C[$];if(g(ut)){let rt=v(B),zt=i.get(ut).__webglTexture;e.bindTexture(rt,zt),p(rt),e.unbindTexture()}}}let bt=[],St=[];function mt(B){if(B.samples>0){if(Tt(B)===!1){let C=B.textures,$=B.width,et=B.height,ut=a.COLOR_BUFFER_BIT,rt=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,zt=i.get(B),vt=C.length>1;if(vt)for(let Nt=0;Nt<C.length;Nt++)e.bindFramebuffer(a.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,zt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Ut=B.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<C.length;Nt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ut|=a.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ut|=a.STENCIL_BUFFER_BIT)),vt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let pt=i.get(C[Nt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,pt,0)}a.blitFramebuffer(0,0,$,et,0,0,$,et,ut,a.NEAREST),h===!0&&(bt.length=0,St.length=0,bt.push(a.COLOR_ATTACHMENT0+Nt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(bt.push(rt),St.push(rt),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,St)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),vt)for(let Nt=0;Nt<C.length;Nt++){e.bindFramebuffer(a.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let pt=i.get(C[Nt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,zt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.TEXTURE_2D,pt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&h){let C=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[C])}}}function ee(B){return Math.min(n.maxSamples,B.samples)}function Tt(B){let C=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Vt(B){let C=r.render.frame;c.get(B)!==C&&(c.set(B,C),B.update())}function le(B,C){let $=B.colorSpace,et=B.format,ut=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==rs&&$!==bn&&(xe.getTransfer($)===_e?(et!==Ke||ut!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function jt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=E,this.setTexture2D=A,this.setTexture2DArray=P,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=ft,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Tt}function n1(a,t){function e(i,n=bn){let s,r=xe.getTransfer(n);if(i===Ji)return a.UNSIGNED_BYTE;if(i===To)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Xl)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Yl)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wl)return a.BYTE;if(i===ql)return a.SHORT;if(i===ir)return a.UNSIGNED_SHORT;if(i===Eo)return a.INT;if(i===Vn)return a.UNSIGNED_INT;if(i===Oi)return a.FLOAT;if(i===hn)return a.HALF_FLOAT;if(i===jl)return a.ALPHA;if(i===$l)return a.RGB;if(i===Ke)return a.RGBA;if(i===qs)return a.DEPTH_COMPONENT;if(i===sr)return a.DEPTH_STENCIL;if(i===Ro)return a.RED;if(i===Co)return a.RED_INTEGER;if(i===Zl)return a.RG;if(i===Io)return a.RG_INTEGER;if(i===Po)return a.RGBA_INTEGER;if(i===ta||i===ea||i===ia||i===na)if(r===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===zo||i===Lo||i===Uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Do)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===No||i===ko)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fo||i===No)return r===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ko)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bo||i===Oo||i===Ho||i===Vo||i===Go||i===Wo||i===qo||i===Xo||i===Yo||i===jo||i===$o||i===Zo||i===Ko||i===Jo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qo||i===th||i===eh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Qo)return r===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===nh||i===sh||i===rh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ih)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends yn{constructor(t,e){super();let i=this,n=null,s=1,r=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,f=null,x=null,m=typeof XRWebGLBinding<"u",g=new gc,p={},v=e.getContextAttributes(),M=null,y=null,_=[],w=[],R=new ae,I=null,b=new di;b.viewport=new ye;let S=new di;S.viewport=new ye;let T=[b,S],E=new co,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Z=_[H];return Z===void 0&&(Z=new Ks,_[H]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(H){let Z=_[H];return Z===void 0&&(Z=new Ks,_[H]=Z),Z.getGripSpace()},this.getHand=function(H){let Z=_[H];return Z===void 0&&(Z=new Ks,_[H]=Z),Z.getHandSpace()};function A(H){let Z=w.indexOf(H.inputSource);if(Z===-1)return;let tt=_[Z];tt!==void 0&&(tt.update(H.inputSource,H.frame,l||r),tt.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){n.removeEventListener("select",A),n.removeEventListener("selectstart",A),n.removeEventListener("selectend",A),n.removeEventListener("squeeze",A),n.removeEventListener("squeezestart",A),n.removeEventListener("squeezeend",A),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",L);for(let H=0;H<_.length;H++){let Z=w[H];Z!==null&&(w[H]=null,_[H].disconnect(Z))}D=null,z=null,g.reset();for(let H in p)delete p[H];t.setRenderTarget(M),f=null,d=null,u=null,n=null,y=null,W.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",A),n.addEventListener("selectstart",A),n.addEventListener("selectend",A),n.addEventListener("squeeze",A),n.addEventListener("squeezestart",A),n.addEventListener("squeezeend",A),n.addEventListener("end",P),n.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,st=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?sr:qs,st=v.stencil?nr:Vn);let at={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(at),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:Ke,type:Ji,depthTexture:new Hr(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,r=await n.requestReferenceSpace(o),W.setContext(n),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(H){for(let Z=0;Z<H.removed.length;Z++){let tt=H.removed[Z],st=w.indexOf(tt);st>=0&&(w[st]=null,_[st].disconnect(tt))}for(let Z=0;Z<H.added.length;Z++){let tt=H.added[Z],st=w.indexOf(tt);if(st===-1){for(let at=0;at<_.length;at++)if(at>=w.length){w.push(tt),st=at;break}else if(w[at]===null){w[at]=tt,st=at;break}if(st===-1)break}let j=_[st];j&&j.connect(tt)}}let U=new G,V=new G;function q(H,Z,tt){U.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(tt.matrixWorld);let st=U.distanceTo(V),j=Z.projectionMatrix.elements,at=tt.projectionMatrix.elements,ft=j[14]/(j[10]-1),N=j[14]/(j[10]+1),Mt=(j[9]+1)/j[5],bt=(j[9]-1)/j[5],St=(j[8]-1)/j[0],mt=(at[8]+1)/at[0],ee=ft*St,Tt=ft*mt,Vt=st/(-St+mt),le=Vt*-St;if(Z.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(le),H.translateZ(Vt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),j[10]===-1)H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let jt=ft+Vt,B=N+Vt,C=ee-le,$=Tt+(st-le),et=Mt*N/B*jt,ut=bt*N/B*jt;H.projectionMatrix.makePerspective(C,$,et,ut,jt,B),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Q(H,Z){Z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let Z=H.near,tt=H.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),E.near=S.near=b.near=Z,E.far=S.far=b.far=tt,(D!==E.near||z!==E.far)&&(n.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,z=E.far),E.layers.mask=H.layers.mask|6,b.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let st=H.parent,j=E.cameras;Q(E,st);for(let at=0;at<j.length;at++)Q(j[at],st);j.length===2?q(E,b,S):E.projectionMatrix.copy(b.projectionMatrix),it(H,E,st)};function it(H,Z,tt){tt===null?H.matrix.copy(Z.matrixWorld):(H.matrix.copy(tt.matrixWorld),H.matrix.invert(),H.matrix.multiply(Z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ya*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(H){h=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(H){return p[H]};let lt=null;function O(H,Z){if(c=Z.getViewerPose(l||r),x=Z,c!==null){let tt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let st=!1;tt.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let N=0;N<tt.length;N++){let Mt=tt[N],bt=null;if(f!==null)bt=f.getViewport(Mt);else{let mt=u.getViewSubImage(d,Mt);bt=mt.viewport,N===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let St=T[N];St===void 0&&(St=new di,St.layers.enable(N),St.viewport=new ye,T[N]=St),St.matrix.fromArray(Mt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Mt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(bt.x,bt.y,bt.width,bt.height),N===0&&(E.matrix.copy(St.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(St)}let j=n.enabledFeatures;if(j&&j.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let N=u.getDepthInformation(tt[0]);N&&N.isValid&&N.texture&&g.init(N,n.renderState)}if(j&&j.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<tt.length;N++){let Mt=tt[N].camera;if(Mt){let bt=p[Mt];bt||(bt=new Vr,p[Mt]=bt);let St=u.getCameraImage(Mt);bt.sourceTexture=St}}}}for(let tt=0;tt<_.length;tt++){let st=w[tt],j=_[tt];st!==null&&j!==void 0&&j.update(st,Z,l||r)}lt&&lt(H,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),x=null}let W=new Gd;W.setAnimationLoop(O),this.setAnimationLoop=function(H){lt=H},this.dispose=function(){}}},gs=new Ri,a1=new Wt;function o1(a,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tc(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),c(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),m(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?h(g,p,v,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===li&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===li&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,gs.copy(y),gs.x*=-1,gs.y*=-1,gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),g.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(gs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===li&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function h1(a,t,e,i){let n={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function l(v,M){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(v,_);let w=t.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function c(v){let M=u();v.__bindingPointIndex=M;let y=a.createBuffer(),_=v.__size,w=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,_,w),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=n[v.id],y=v.uniforms,_=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let w=0,R=y.length;w<R;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,S=I.length;b<S;b++){let T=I[b];if(f(T,w,b,_)===!0){let E=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],z=0;for(let A=0;A<D.length;A++){let P=D[A],L=m(P);typeof P=="number"||typeof P=="boolean"?(T.__data[0]=P,a.bufferSubData(a.UNIFORM_BUFFER,E+z,T.__data)):P.isMatrix3?(T.__data[0]=P.elements[0],T.__data[1]=P.elements[1],T.__data[2]=P.elements[2],T.__data[3]=0,T.__data[4]=P.elements[3],T.__data[5]=P.elements[4],T.__data[6]=P.elements[5],T.__data[7]=0,T.__data[8]=P.elements[6],T.__data[9]=P.elements[7],T.__data[10]=P.elements[8],T.__data[11]=0):(P.toArray(T.__data,z),z+=L.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,E,T.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(v,M,y,_){let w=v.value,R=M+"_"+y;if(_[R]===void 0)return typeof w=="number"||typeof w=="boolean"?_[R]=w:_[R]=w.clone(),!0;{let I=_[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return _[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function x(v){let M=v.uniforms,y=0,_=16;for(let R=0,I=M.length;R<I;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,T=b.length;S<T;S++){let E=b[S],D=Array.isArray(E.value)?E.value:[E.value];for(let z=0,A=D.length;z<A;z++){let P=D[z],L=m(P),U=y%_,V=U%L.boundary,q=U+V;y+=V,q!==0&&_-q<L.storage&&(y+=_-q),E.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=L.storage}}}let w=y%_;return w>0&&(y+=_-w),v.__size=y,v.__cache={},this}function m(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(let v in n)a.deleteBuffer(n[v]);r=[],n={},s={}}return{bind:h,update:l,dispose:p}}var uh=class{constructor(t={}){let{canvas:e=md(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let x=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=He;let w=0,R=0,I=null,b=-1,S=null,T=new ye,E=new ye,D=null,z=new $t(0),A=0,P=e.width,L=e.height,U=1,V=null,q=null,Q=new ye(0,0,P,L),it=new ye(0,0,P,L),lt=!1,O=new kn,W=!1,H=!1,Z=new Wt,tt=new G,st=new ye,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ft(){return I===null?U:1}let N=i;function Mt(F,K){return e.getContext(F,K)}try{let F={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let K="webgl2";if(N=Mt(K,F),N===null)throw Mt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let bt,St,mt,ee,Tt,Vt,le,jt,B,C,$,et,ut,rt,zt,vt,Ut,Nt,pt,At,Xt,Gt,It,ce;function X(){bt=new Tg(N),bt.init(),Gt=new n1(N,bt),St=new yg(N,bt,t,Gt),mt=new e1(N,bt),St.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),ee=new Cg(N),Tt=new Vx,Vt=new i1(N,bt,mt,Tt,St,Gt,ee),le=new _g(y),jt=new Eg(y),B=new Up(N),It=new xg(N,B),C=new Ag(N,B,ee,It),$=new Pg(N,C,B,ee),pt=new Ig(N,St,Vt),vt=new Mg(Tt),et=new Hx(y,le,jt,bt,St,It,vt),ut=new o1(y,Tt),rt=new Wx,zt=new Zx(bt),Nt=new gg(y,le,jt,mt,$,f,h),Ut=new Qx(y,$,St),ce=new h1(N,ee,St,mt),At=new vg(N,bt,ee),Xt=new Rg(N,bt,ee),ee.programs=et.programs,y.capabilities=St,y.extensions=bt,y.properties=Tt,y.renderLists=rt,y.shadowMap=Ut,y.state=mt,y.info=ee}X();let yt=new xc(y,N);this.xr=yt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=bt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=bt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(P,L,!1))},this.getSize=function(F){return F.set(P,L)},this.setSize=function(F,K,ot=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=F,L=K,e.width=Math.floor(F*U),e.height=Math.floor(K*U),ot===!0&&(e.style.width=F+"px",e.style.height=K+"px"),this.setViewport(0,0,F,K)},this.getDrawingBufferSize=function(F){return F.set(P*U,L*U).floor()},this.setDrawingBufferSize=function(F,K,ot){P=F,L=K,U=ot,e.width=Math.floor(F*ot),e.height=Math.floor(K*ot),this.setViewport(0,0,F,K)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(Q)},this.setViewport=function(F,K,ot,ht){F.isVector4?Q.set(F.x,F.y,F.z,F.w):Q.set(F,K,ot,ht),mt.viewport(T.copy(Q).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(it)},this.setScissor=function(F,K,ot,ht){F.isVector4?it.set(F.x,F.y,F.z,F.w):it.set(F,K,ot,ht),mt.scissor(E.copy(it).multiplyScalar(U).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(F){mt.setScissorTest(lt=F)},this.setOpaqueSort=function(F){V=F},this.setTransparentSort=function(F){q=F},this.getClearColor=function(F){return F.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(F=!0,K=!0,ot=!0){let ht=0;if(F){let J=!1;if(I!==null){let xt=I.texture.format;J=xt===Po||xt===Io||xt===Co}if(J){let xt=I.texture.type,Dt=xt===Ji||xt===Vn||xt===ir||xt===nr||xt===To||xt===Ao,Bt=Nt.getClearColor(),Ft=Nt.getClearAlpha(),Kt=Bt.r,Jt=Bt.g,Yt=Bt.b;Dt?(x[0]=Kt,x[1]=Jt,x[2]=Yt,x[3]=Ft,N.clearBufferuiv(N.COLOR,0,x)):(m[0]=Kt,m[1]=Jt,m[2]=Yt,m[3]=Ft,N.clearBufferiv(N.COLOR,0,m))}else ht|=N.COLOR_BUFFER_BIT}K&&(ht|=N.DEPTH_BUFFER_BIT),ot&&(ht|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt.dispose(),rt.dispose(),zt.dispose(),Tt.dispose(),le.dispose(),jt.dispose(),$.dispose(),It.dispose(),ce.dispose(),et.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",en),yt.removeEventListener("sessionend",Zc),Zn.stop()};function Rt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=ee.autoReset,K=Ut.enabled,ot=Ut.autoUpdate,ht=Ut.needsUpdate,J=Ut.type;X(),ee.autoReset=F,Ut.enabled=K,Ut.autoUpdate=ot,Ut.needsUpdate=ht,Ut.type=J}function gt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function dt(F){let K=F.target;K.removeEventListener("dispose",dt),Ot(K)}function Ot(F){se(F),Tt.remove(F)}function se(F){let K=Tt.get(F).programs;K!==void 0&&(K.forEach(function(ot){et.releaseProgram(ot)}),F.isShaderMaterial&&et.releaseShaderCache(F))}this.renderBufferDirect=function(F,K,ot,ht,J,xt){K===null&&(K=j);let Dt=J.isMesh&&J.matrixWorld.determinant()<0,Bt=Nf(F,K,ot,ht,J);mt.setMaterial(ht,Dt);let Ft=ot.index,Kt=1;if(ht.wireframe===!0){if(Ft=C.getWireframeAttribute(ot),Ft===void 0)return;Kt=2}let Jt=ot.drawRange,Yt=ot.attributes.position,pe=Jt.start*Kt,we=(Jt.start+Jt.count)*Kt;xt!==null&&(pe=Math.max(pe,xt.start*Kt),we=Math.min(we,(xt.start+xt.count)*Kt)),Ft!==null?(pe=Math.max(pe,0),we=Math.min(we,Ft.count)):Yt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Yt.count));let Oe=we-pe;if(Oe<0||Oe===1/0)return;It.setup(J,ht,Bt,ot,Ft);let De,Te=At;if(Ft!==null&&(De=B.get(Ft),Te=Xt,Te.setIndex(De)),J.isMesh)ht.wireframe===!0?(mt.setLineWidth(ht.wireframeLinewidth*ft()),Te.setMode(N.LINES)):Te.setMode(N.TRIANGLES);else if(J.isLine){let Zt=ht.linewidth;Zt===void 0&&(Zt=1),mt.setLineWidth(Zt*ft()),J.isLineSegments?Te.setMode(N.LINES):J.isLineLoop?Te.setMode(N.LINE_LOOP):Te.setMode(N.LINE_STRIP)}else J.isPoints?Te.setMode(N.POINTS):J.isSprite&&Te.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Zt=J._multiDrawStarts,Ne=J._multiDrawCounts,ve=J._multiDrawCount,Ii=Ft?B.get(Ft).bytesPerElement:1,Rs=Tt.get(ht).currentProgram.getUniforms();for(let Pi=0;Pi<ve;Pi++)Rs.setValue(N,"_gl_DrawID",Pi),Te.render(Zt[Pi]/Ii,Ne[Pi])}else if(J.isInstancedMesh)Te.renderInstances(pe,Oe,J.count);else if(ot.isInstancedBufferGeometry){let Zt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ne=Math.min(ot.instanceCount,Zt);Te.renderInstances(pe,Oe,Ne)}else Te.render(pe,Oe)};function Ie(F,K,ot){F.transparent===!0&&F.side===fe&&F.forceSinglePass===!1?(F.side=li,F.needsUpdate=!0,va(F,K,ot),F.side=vn,F.needsUpdate=!0,va(F,K,ot),F.side=fe):va(F,K,ot)}this.compile=function(F,K,ot=null){ot===null&&(ot=F),p=zt.get(ot),p.init(K),M.push(p),ot.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),F!==ot&&F.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ht=new Set;return F.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xt=J.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let Bt=xt[Dt];Ie(Bt,ot,J),ht.add(Bt)}else Ie(xt,ot,J),ht.add(xt)}),p=M.pop(),ht},this.compileAsync=function(F,K,ot=null){let ht=this.compile(F,K,ot);return new Promise(J=>{function xt(){if(ht.forEach(function(Dt){Tt.get(Dt).currentProgram.isReady()&&ht.delete(Dt)}),ht.size===0){J(F);return}setTimeout(xt,10)}bt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Me=null;function cn(F){Me&&Me(F)}function en(){Zn.stop()}function Zc(){Zn.start()}let Zn=new Gd;Zn.setAnimationLoop(cn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(F){Me=F,yt.setAnimationLoop(F),F===null?Zn.stop():Zn.start()},yt.addEventListener("sessionstart",en),yt.addEventListener("sessionend",Zc),this.render=function(F,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(K),K=yt.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,K,I),p=zt.get(F,M.length),p.init(K),M.push(p),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O.setFromProjectionMatrix(Z,Yi,K.reversedDepth),H=this.localClippingEnabled,W=vt.init(this.clippingPlanes,H),g=rt.get(F,v.length),g.init(),v.push(g),yt.enabled===!0&&yt.isPresenting===!0){let xt=y.xr.getDepthSensingMesh();xt!==null&&il(xt,K,-1/0,y.sortObjects)}il(F,K,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(V,q),at=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,at&&Nt.addToRenderList(g,F),this.info.render.frame++,W===!0&&vt.beginShadows();let ot=p.state.shadowsArray;Ut.render(ot,F,K),W===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=g.opaque,J=g.transmissive;if(p.setupLights(),K.isArrayCamera){let xt=K.cameras;if(J.length>0)for(let Dt=0,Bt=xt.length;Dt<Bt;Dt++){let Ft=xt[Dt];Jc(ht,J,F,Ft)}at&&Nt.render(F);for(let Dt=0,Bt=xt.length;Dt<Bt;Dt++){let Ft=xt[Dt];Kc(g,F,Ft,Ft.viewport)}}else J.length>0&&Jc(ht,J,F,K),at&&Nt.render(F),Kc(g,F,K);I!==null&&R===0&&(Vt.updateMultisampleRenderTarget(I),Vt.updateRenderTargetMipmap(I)),F.isScene===!0&&F.onAfterRender(y,F,K),It.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],W===!0&&vt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function il(F,K,ot,ht){if(F.visible===!1)return;if(F.layers.test(K.layers)){if(F.isGroup)ot=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(K);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||O.intersectsSprite(F)){ht&&st.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Z);let Dt=$.update(F),Bt=F.material;Bt.visible&&g.push(F,Dt,Bt,ot,st.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||O.intersectsObject(F))){let Dt=$.update(F),Bt=F.material;if(ht&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),st.copy(F.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),st.copy(Dt.boundingSphere.center)),st.applyMatrix4(F.matrixWorld).applyMatrix4(Z)),Array.isArray(Bt)){let Ft=Dt.groups;for(let Kt=0,Jt=Ft.length;Kt<Jt;Kt++){let Yt=Ft[Kt],pe=Bt[Yt.materialIndex];pe&&pe.visible&&g.push(F,Dt,pe,ot,st.z,Yt)}}else Bt.visible&&g.push(F,Dt,Bt,ot,st.z,null)}}let xt=F.children;for(let Dt=0,Bt=xt.length;Dt<Bt;Dt++)il(xt[Dt],K,ot,ht)}function Kc(F,K,ot,ht){let J=F.opaque,xt=F.transmissive,Dt=F.transparent;p.setupLightsView(ot),W===!0&&vt.setGlobalState(y.clippingPlanes,ot),ht&&mt.viewport(T.copy(ht)),J.length>0&&xa(J,K,ot),xt.length>0&&xa(xt,K,ot),Dt.length>0&&xa(Dt,K,ot),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Jc(F,K,ot,ht){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new sn(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?hn:Ji,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let xt=p.state.transmissionRenderTarget[ht.id],Dt=ht.viewport||T;xt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Bt=y.getRenderTarget(),Ft=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(xt),y.getClearColor(z),A=y.getClearAlpha(),A<1&&y.setClearColor(16777215,.5),y.clear(),at&&Nt.render(ot);let Jt=y.toneMapping;y.toneMapping=_n;let Yt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),W===!0&&vt.setGlobalState(y.clippingPlanes,ht),xa(F,ot,ht),Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let we=0,Oe=K.length;we<Oe;we++){let De=K[we],Te=De.object,Zt=De.geometry,Ne=De.material,ve=De.group;if(Ne.side===fe&&Te.layers.test(ht.layers)){let Ii=Ne.side;Ne.side=li,Ne.needsUpdate=!0,Qc(Te,ot,ht,Zt,Ne,ve),Ne.side=Ii,Ne.needsUpdate=!0,pe=!0}}pe===!0&&(Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt))}y.setRenderTarget(Bt,Ft,Kt),y.setClearColor(z,A),Yt!==void 0&&(ht.viewport=Yt),y.toneMapping=Jt}function xa(F,K,ot){let ht=K.isScene===!0?K.overrideMaterial:null;for(let J=0,xt=F.length;J<xt;J++){let Dt=F[J],Bt=Dt.object,Ft=Dt.geometry,Kt=Dt.group,Jt=Dt.material;Jt.allowOverride===!0&&ht!==null&&(Jt=ht),Bt.layers.test(ot.layers)&&Qc(Bt,K,ot,Ft,Jt,Kt)}}function Qc(F,K,ot,ht,J,xt){F.onBeforeRender(y,K,ot,ht,J,xt),F.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),J.onBeforeRender(y,K,ot,ht,F,xt),J.transparent===!0&&J.side===fe&&J.forceSinglePass===!1?(J.side=li,J.needsUpdate=!0,y.renderBufferDirect(ot,K,ht,J,F,xt),J.side=vn,J.needsUpdate=!0,y.renderBufferDirect(ot,K,ht,J,F,xt),J.side=fe):y.renderBufferDirect(ot,K,ht,J,F,xt),F.onAfterRender(y,K,ot,ht,J,xt)}function va(F,K,ot){K.isScene!==!0&&(K=j);let ht=Tt.get(F),J=p.state.lights,xt=p.state.shadowsArray,Dt=J.state.version,Bt=et.getParameters(F,J.state,xt,K,ot),Ft=et.getProgramCacheKey(Bt),Kt=ht.programs;ht.environment=F.isMeshStandardMaterial?K.environment:null,ht.fog=K.fog,ht.envMap=(F.isMeshStandardMaterial?jt:le).get(F.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&F.envMap===null?K.environmentRotation:F.envMapRotation,Kt===void 0&&(F.addEventListener("dispose",dt),Kt=new Map,ht.programs=Kt);let Jt=Kt.get(Ft);if(Jt!==void 0){if(ht.currentProgram===Jt&&ht.lightsStateVersion===Dt)return eu(F,Bt),Jt}else Bt.uniforms=et.getUniforms(F),F.onBeforeCompile(Bt,y),Jt=et.acquireProgram(Bt,Ft),Kt.set(Ft,Jt),ht.uniforms=Bt.uniforms;let Yt=ht.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Yt.clippingPlanes=vt.uniform),eu(F,Bt),ht.needsLights=Bf(F),ht.lightsStateVersion=Dt,ht.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.directionalShadowMap.value=J.state.directionalShadowMap,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotShadowMap.value=J.state.spotShadowMap,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMap.value=J.state.pointShadowMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),ht.currentProgram=Jt,ht.uniformsList=null,Jt}function tu(F){if(F.uniformsList===null){let K=F.currentProgram.getUniforms();F.uniformsList=hr.seqWithValue(K.seq,F.uniforms)}return F.uniformsList}function eu(F,K){let ot=Tt.get(F);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function Nf(F,K,ot,ht,J){K.isScene!==!0&&(K=j),Vt.resetTextureUnits();let xt=K.fog,Dt=ht.isMeshStandardMaterial?K.environment:null,Bt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rs,Ft=(ht.isMeshStandardMaterial?jt:le).get(ht.envMap||Dt),Kt=ht.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Jt=!!ot.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Yt=!!ot.morphAttributes.position,pe=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color,Oe=_n;ht.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let De=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Te=De!==void 0?De.length:0,Zt=Tt.get(ht),Ne=p.state.lights;if(W===!0&&(H===!0||F!==S)){let Mi=F===S&&ht.id===b;vt.setState(ht,F,Mi)}let ve=!1;ht.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ne.state.version||Zt.outputColorSpace!==Bt||J.isBatchedMesh&&Zt.batching===!1||!J.isBatchedMesh&&Zt.batching===!0||J.isBatchedMesh&&Zt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Zt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Zt.instancing===!1||!J.isInstancedMesh&&Zt.instancing===!0||J.isSkinnedMesh&&Zt.skinning===!1||!J.isSkinnedMesh&&Zt.skinning===!0||J.isInstancedMesh&&Zt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Zt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Zt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Zt.instancingMorph===!1&&J.morphTexture!==null||Zt.envMap!==Ft||ht.fog===!0&&Zt.fog!==xt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==vt.numPlanes||Zt.numIntersection!==vt.numIntersection)||Zt.vertexAlphas!==Kt||Zt.vertexTangents!==Jt||Zt.morphTargets!==Yt||Zt.morphNormals!==pe||Zt.morphColors!==we||Zt.toneMapping!==Oe||Zt.morphTargetsCount!==Te)&&(ve=!0):(ve=!0,Zt.__version=ht.version);let Ii=Zt.currentProgram;ve===!0&&(Ii=va(ht,K,J));let Rs=!1,Pi=!1,wr=!1,ke=Ii.getUniforms(),Fi=Zt.uniforms;if(mt.useProgram(Ii.program)&&(Rs=!0,Pi=!0,wr=!0),ht.id!==b&&(b=ht.id,Pi=!0),Rs||S!==F){mt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),ke.setValue(N,"projectionMatrix",F.projectionMatrix),ke.setValue(N,"viewMatrix",F.matrixWorldInverse);let Si=ke.map.cameraPosition;Si!==void 0&&Si.setValue(N,tt.setFromMatrixPosition(F.matrixWorld)),St.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ke.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,Pi=!0,wr=!0)}if(J.isSkinnedMesh){ke.setOptional(N,J,"bindMatrix"),ke.setOptional(N,J,"bindMatrixInverse");let Mi=J.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),ke.setValue(N,"boneTexture",Mi.boneTexture,Vt))}J.isBatchedMesh&&(ke.setOptional(N,J,"batchingTexture"),ke.setValue(N,"batchingTexture",J._matricesTexture,Vt),ke.setOptional(N,J,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",J._indirectTexture,Vt),ke.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",J._colorsTexture,Vt));let Ni=ot.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&pt.update(J,ot,Ii),(Pi||Zt.receiveShadow!==J.receiveShadow)&&(Zt.receiveShadow=J.receiveShadow,ke.setValue(N,"receiveShadow",J.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Fi.envMap.value=Ft,Fi.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&K.environment!==null&&(Fi.envMapIntensity.value=K.environmentIntensity),Pi&&(ke.setValue(N,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&kf(Fi,wr),xt&&ht.fog===!0&&ut.refreshFogUniforms(Fi,xt),ut.refreshMaterialUniforms(Fi,ht,U,L,p.state.transmissionRenderTarget[F.id]),hr.upload(N,tu(Zt),Fi,Vt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(hr.upload(N,tu(Zt),Fi,Vt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ke.setValue(N,"center",J.center),ke.setValue(N,"modelViewMatrix",J.modelViewMatrix),ke.setValue(N,"normalMatrix",J.normalMatrix),ke.setValue(N,"modelMatrix",J.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Mi=ht.uniformsGroups;for(let Si=0,nl=Mi.length;Si<nl;Si++){let Kn=Mi[Si];ce.update(Kn,Ii),ce.bind(Kn,Ii)}}return Ii}function kf(F,K){F.ambientLightColor.needsUpdate=K,F.lightProbe.needsUpdate=K,F.directionalLights.needsUpdate=K,F.directionalLightShadows.needsUpdate=K,F.pointLights.needsUpdate=K,F.pointLightShadows.needsUpdate=K,F.spotLights.needsUpdate=K,F.spotLightShadows.needsUpdate=K,F.rectAreaLights.needsUpdate=K,F.hemisphereLights.needsUpdate=K}function Bf(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(F,K,ot){let ht=Tt.get(F);ht.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Tt.get(F.texture).__webglTexture=K,Tt.get(F.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ot,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,K){let ot=Tt.get(F);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};let Of=N.createFramebuffer();this.setRenderTarget=function(F,K=0,ot=0){I=F,w=K,R=ot;let ht=!0,J=null,xt=!1,Dt=!1;if(F){let Ft=Tt.get(F);if(Ft.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(N.FRAMEBUFFER,null),ht=!1;else if(Ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(F);else if(Ft.__hasExternalTextures)Vt.rebindTextures(F,Tt.get(F.texture).__webglTexture,Tt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Yt=F.depthTexture;if(Ft.__boundDepthTexture!==Yt){if(Yt!==null&&Tt.has(Yt)&&(F.width!==Yt.image.width||F.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(F)}}let Kt=F.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Dt=!0);let Jt=Tt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?J=Jt[K][ot]:J=Jt[K],xt=!0):F.samples>0&&Vt.useMultisampledRTT(F)===!1?J=Tt.get(F).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[ot]:J=Jt,T.copy(F.viewport),E.copy(F.scissor),D=F.scissorTest}else T.copy(Q).multiplyScalar(U).floor(),E.copy(it).multiplyScalar(U).floor(),D=lt;if(ot!==0&&(J=Of),mt.bindFramebuffer(N.FRAMEBUFFER,J)&&ht&&mt.drawBuffers(F,J),mt.viewport(T),mt.scissor(E),mt.setScissorTest(D),xt){let Ft=Tt.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,ot)}else if(Dt){let Ft=K;for(let Kt=0;Kt<F.textures.length;Kt++){let Jt=Tt.get(F.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,Jt.__webglTexture,ot,Ft)}}else if(F!==null&&ot!==0){let Ft=Tt.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ft.__webglTexture,ot)}b=-1},this.readRenderTargetPixels=function(F,K,ot,ht,J,xt,Dt,Bt=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){mt.bindFramebuffer(N.FRAMEBUFFER,Ft);try{let Kt=F.textures[Bt],Jt=Kt.format,Yt=Kt.type;if(!St.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=F.width-ht&&ot>=0&&ot<=F.height-J&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Bt),N.readPixels(K,ot,ht,J,Gt.convert(Jt),Gt.convert(Yt),xt))}finally{let Kt=I!==null?Tt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(F,K,ot,ht,J,xt,Dt,Bt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft)if(K>=0&&K<=F.width-ht&&ot>=0&&ot<=F.height-J){mt.bindFramebuffer(N.FRAMEBUFFER,Ft);let Kt=F.textures[Bt],Jt=Kt.format,Yt=Kt.type;if(!St.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.bufferData(N.PIXEL_PACK_BUFFER,xt.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Bt),N.readPixels(K,ot,ht,J,Gt.convert(Jt),Gt.convert(Yt),0);let we=I!==null?Tt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,we);let Oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gd(N,Oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xt),N.deleteBuffer(pe),N.deleteSync(Oe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,K=null,ot=0){let ht=Math.pow(2,-ot),J=Math.floor(F.image.width*ht),xt=Math.floor(F.image.height*ht),Dt=K!==null?K.x:0,Bt=K!==null?K.y:0;Vt.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,ot,0,0,Dt,Bt,J,xt),mt.unbindTexture()};let Hf=N.createFramebuffer(),Vf=N.createFramebuffer();this.copyTextureToTexture=function(F,K,ot=null,ht=null,J=0,xt=null){xt===null&&(J!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=J,J=0):xt=0);let Dt,Bt,Ft,Kt,Jt,Yt,pe,we,Oe,De=F.isCompressedTexture?F.mipmaps[xt]:F.image;if(ot!==null)Dt=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Ft=ot.isBox3?ot.max.z-ot.min.z:1,Kt=ot.min.x,Jt=ot.min.y,Yt=ot.isBox3?ot.min.z:0;else{let Ni=Math.pow(2,-J);Dt=Math.floor(De.width*Ni),Bt=Math.floor(De.height*Ni),F.isDataArrayTexture?Ft=De.depth:F.isData3DTexture?Ft=Math.floor(De.depth*Ni):Ft=1,Kt=0,Jt=0,Yt=0}ht!==null?(pe=ht.x,we=ht.y,Oe=ht.z):(pe=0,we=0,Oe=0);let Te=Gt.convert(K.format),Zt=Gt.convert(K.type),Ne;K.isData3DTexture?(Vt.setTexture3D(K,0),Ne=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Vt.setTexture2DArray(K,0),Ne=N.TEXTURE_2D_ARRAY):(Vt.setTexture2D(K,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let ve=N.getParameter(N.UNPACK_ROW_LENGTH),Ii=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Rs=N.getParameter(N.UNPACK_SKIP_PIXELS),Pi=N.getParameter(N.UNPACK_SKIP_ROWS),wr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);let ke=F.isDataArrayTexture||F.isData3DTexture,Fi=K.isDataArrayTexture||K.isData3DTexture;if(F.isDepthTexture){let Ni=Tt.get(F),Mi=Tt.get(K),Si=Tt.get(Ni.__renderTarget),nl=Tt.get(Mi.__renderTarget);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Si.__webglFramebuffer),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let Kn=0;Kn<Ft;Kn++)ke&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,J,Yt+Kn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,xt,Oe+Kn)),N.blitFramebuffer(Kt,Jt,Dt,Bt,pe,we,Dt,Bt,N.DEPTH_BUFFER_BIT,N.NEAREST);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||F.isRenderTargetTexture||Tt.has(F)){let Ni=Tt.get(F),Mi=Tt.get(K);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Hf),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vf);for(let Si=0;Si<Ft;Si++)ke?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ni.__webglTexture,J,Yt+Si):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ni.__webglTexture,J),Fi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mi.__webglTexture,xt,Oe+Si):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mi.__webglTexture,xt),J!==0?N.blitFramebuffer(Kt,Jt,Dt,Bt,pe,we,Dt,Bt,N.COLOR_BUFFER_BIT,N.NEAREST):Fi?N.copyTexSubImage3D(Ne,xt,pe,we,Oe+Si,Kt,Jt,Dt,Bt):N.copyTexSubImage2D(Ne,xt,pe,we,Kt,Jt,Dt,Bt);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fi?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Ne,xt,pe,we,Oe,Dt,Bt,Ft,Te,Zt,De.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,xt,pe,we,Oe,Dt,Bt,Ft,Te,De.data):N.texSubImage3D(Ne,xt,pe,we,Oe,Dt,Bt,Ft,Te,Zt,De):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xt,pe,we,Dt,Bt,Te,Zt,De.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xt,pe,we,De.width,De.height,Te,De.data):N.texSubImage2D(N.TEXTURE_2D,xt,pe,we,Dt,Bt,Te,Zt,De);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ii),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wr),xt===0&&K.generateMipmaps&&N.generateMipmap(Ne),mt.unbindTexture()},this.initRenderTarget=function(F){Tt.get(F).__webglFramebuffer===void 0&&Vt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Vt.setTextureCube(F,0):F.isData3DTexture?Vt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Vt.setTexture2DArray(F,0):Vt.setTexture2D(F,0),mt.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,mt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ct=Math.PI*2,nt=(a,t=0,e=1)=>Math.min(e,Math.max(t,a)),Y=(a,t,e)=>a+(t-a)*e,k=(a,t,e)=>{let i=nt((e-a)/(t-a));return i*i*(3-2*i)},Et=(a,t,e,i)=>Y(a,t,1-Math.exp(-e*i)),qt=a=>Math.atan2(Math.sin(a),Math.cos(a)),ph=(a,t,e)=>a+nt(qt(t-a),-e,e);function Pe(a){let t=a>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var fh=(a,t)=>{let e=Math.imul(a,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Lt(a,t){let e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s);return Y(Y(fh(e,i),fh(e+1,i),r),Y(fh(e,i+1),fh(e+1,i+1),r),o)*2-1}var Gn=(a,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*Lt(a,t),a=a*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,wn=-.24,Pt={x:18.5,z:-32,r:7.6},ra=new G(-.42,1,.34).normalize(),te={uTime:{value:0},uGobo:{value:null},uSun:{value:ra},uHawk:{value:new ye(0,0,0,0)},uTrail:{value:null},uFocus:{value:new G(0,0,-1)},uCut:{value:0},uClear:{value:.93},uHeight:{value:null},uDapple:{value:1},uCover:{value:new ye(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new G(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new G(0,0,0))}};function jd(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let r=i()*512,o=i()*512,h=i.range(14,58),l=5+i()*22;for(let c=0;c<l;c++){let u=i()*ct,d=Math.sqrt(i())*h,f=i.range(3,15),x=i.range(.25,.8);for(let m of[-512,0,512])for(let g of[-512,0,512]){let p=r+Math.cos(u)*d+m,v=o+Math.sin(u)*d+g;if(p<-20||v<-20||p>532||v>532)continue;let M=e.createRadialGradient(p,v,0,p,v,f);M.addColorStop(0,`rgba(255,255,255,${x})`),M.addColorStop(.55,`rgba(255,255,255,${x*.8})`),M.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=M,e.beginPath(),e.ellipse(p,v,f,f*.8,u,0,ct),e.fill()}}}let n=new pi(t);return n.wrapS=n.wrapT=Bi,n.anisotropy=4,n}var $d=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,yc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",l1=`
uniform float uTime, uCut, uClear, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${$d} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
float jPool(vec2 p) { return 1. - smoothstep(${(Pt.r+.4).toFixed(2)}, ${(Pt.r+2.4).toFixed(2)}, length(p - vec2(${Pt.x.toFixed(2)}, ${Pt.z.toFixed(2)}))); }
${yc}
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
`,c1=he.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function de(a,t={}){let e=(n,s)=>{Object.assign(n.uniforms,te,t.uniforms);let r=t.sway?`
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
${$d}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${r}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${l1}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${c1}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < uClear) keep = min(keep, mix(1., smoothstep(.9, 2.6, length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`));let h=/^(ground|rock|log|stump|bark|litter|vine|root)/.test(t.tag)?".56":/^(fern|leaves|crown|grass|drift)/.test(t.tag)?".84":"",l=h?`diffuseColor.rgb *= mix(1., ${h}, uSoak);${t.tag==="ground"?`
      if (uSoak > 0.) { vec3 w = jWorld(); float level = smoothstep(.965, .99, dot(normalize(vNormal), normalize(viewMatrix[1].xyz))); jPuddle = smoothstep(.64, .74, jCloud(w.xz * .55 + 3.7) + (.12 - dot(diffuseColor.rgb, vec3(.5))) * .9) * level * smoothstep(.02, .10, w.y - ${wn}) * smoothstep(.35, .9, uSoak); vec2 ring = uRain > 0. ? jRings(w.xz) * uRain : vec2(0.);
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
      if (uMist > 0. && cameraPosition.y > ${wn}) { vec3 w = jWorld(); float bank = jCloud(w.xz * .115 + uTime * vec2(.075, .05)); float m = uMist * exp(-max(0., w.y + .1) * .62) * (1. - exp(-max(0., vFogDepth - 3.) * .055)) * (.30 + .95 * smoothstep(.28, .78, bank)); m = min(m, .82);
        gl_FragColor = mix(gl_FragColor, vec4(fogColor * 1.12 + .05, 1.), m); }
      #endif`);let u=t.leaf?`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${t.leaf.toFixed(2)}; }`:"";t.tag!=="water"&&t.tag!=="pool"&&(o=o.replace("#include <opaque_fragment>",`{ vec3 jw = jWorld(); float jsub = ${wn.toFixed(2)} - jw.y;
      float below = ${wn.toFixed(2)} - cameraPosition.y; vec3 to = cameraPosition - jw;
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
${t.end||""}`),n.fragmentShader=o};a.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(a.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Qs({depthPacking:ah,map:a.map,alphaTest:a.alphaTest,side:a.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",a.userData.depth=n}return a}var mh=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new ji(this.data,t,t,Ke),this.texture.minFilter=this.texture.magFilter=ai,this.texture.needsUpdate=!0,te.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,r=s/be,o=(t/be+.5)*s-.5,h=(e/be+.5)*s-.5,l=i*r;for(let c=Math.max(0,Math.ceil(h-l));c<=Math.min(s-1,h+l);c++)for(let u=Math.max(0,Math.ceil(o-l));u<=Math.min(s-1,o+l);u++){let d=u-o,f=c-h,x=Math.hypot(d,f)/l;if(x>=1)continue;let m=c*s+u,g=n*(1-x*x);if(g<this.level[m])continue;this.level[m]=g,this.live.add(m);let p=Math.hypot(d,f)||1;this.data[m*4]=128+d/p*120,this.data[m*4+1]=128+f/p*120,this.data[m*4+2]=g*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function Sn(a,t=!1){let e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,h=new Ht,l=0;for(let c=0;c<a.length;++c){let u=a[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,f,c),l+=f}}if(e){let c=0,u=[];for(let d=0;d<a.length;++d){let f=a[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+c);c+=a[d].attributes.position.count}h.setIndex(u)}for(let c in s){let u=Zd(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<r[c].length;++m)f.push(r[c][m][d]);let x=Zd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(x)}}return h}function Zd(a){let t,e,i,n=-1,s=0;for(let l=0;l<a.length;++l){let c=a[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),o=new ie(r,e,i),h=0;for(let l=0;l<a.length;++l){let c=a[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let d=0,f=c.count;d<f;d++)for(let x=0;x<e;x++){let m=c.getComponent(d,x);o.setComponent(d+u,x,m)}}else r.set(c.array,h);h+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var ge={x:18,z:12,corner:5},Le=60,_t=wn;var je=257,We=1024,xi=a=>7.5+4.6*Math.sin(a*.062)+1.7*Math.sin(a*.16+1),vh=a=>2.35+.5*Math.sin(a*.13+2);function Hi(a,t){let e=xi(t+.5)-xi(t-.5);return Math.abs(a-xi(t))/Math.sqrt(1+e*e)-vh(t)}function Se(a,t){let e=Math.atan2(t-Pt.z,a-Pt.x);return Math.hypot(a-Pt.x,t-Pt.z)-Pt.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var Ms=(a,t)=>Math.min(Hi(a,t),Se(a,t));function wi(a,t){let e=Math.abs(a)-ge.x+ge.corner,i=Math.abs(t)-ge.z+ge.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-ge.corner}function u1(a,t){let e=Hi(a,t),i=wi(a,t),n=.34+Gn(a*.055,t*.055,3)*Y(.45,1.7,k(0,14,i))+Gn(a*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(a,t);n+=k(Le-6,Le+12,s)*3.2;let r=-.62-.55*k(-.7,-2.1,e)+Lt(a*.5,t*.5)*.09,o=Y(r,n,k(-1.5,1.1,e+Lt(a*.35,t*.35)*.35)),h=Se(a,t);if(h>6)return o;let l=Y(.05+o*.3,o,k(.5,6,h)),c=wn-.1-3*k(.2,-4.6,h)+Lt(a*.6,t*.6)*.05;return Y(c,l,k(-.7,.9,h))}var Mc=132,Kd=768,d1=(a,t,e,i,n)=>{let s=nt((i/e+.5)*t-.5,0,t-1.001),r=nt((n/e+.5)*t-.5,0,t-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*t+o;return(a[u]*(1-l)+a[u+1]*l)*(1-c)+(a[u+t]*(1-l)+a[u+t+1]*l)*c};function gh(a,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=a[o]?0:1e9;let r=(o,h)=>{for(let c=0;c<t;c++)i[c]=e[o+c*h];let l=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[l]]-n[l]*n[l])/(2*c-2*n[l]))<=s[l];)l--;l++,n[l]=c,s[l]=u,s[l+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*h]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)r(o,t);for(let o=0;o<t;o++)r(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var xh=class a{constructor(){this.ground=new Float32Array(je*je);for(let t=0;t<je;t++)for(let e=0;e<je;e++)this.ground[t*je+e]=u1((e/(je-1)-.5)*be,(t/(je-1)-.5)*be);this.top=new Float32Array(We*We);for(let t=0;t<We;t++)for(let e=0;e<We;e++)this.top[t*We+e]=this.groundHeight((e/(We-1)-.5)*be,(t/(We-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=nt((i/be+.5)*(e-1),0,e-1.001),r=nt((n/be+.5)*(e-1),0,e-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*e+o;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+e]*(1-l)+t[u+e+1]*l)*c}groundHeight(t,e){return a.sample(this.ground,je,t,e)}height(t,e){return a.sample(this.top,We,t,e)}stamp(t,e,i,n){let s=(We-1)/be,r=(t/be+.5)*(We-1),o=(i/be+.5)*(We-1),h=n*s;for(let l=Math.max(0,Math.ceil(o-h));l<=Math.min(We-1,o+h);l++)for(let c=Math.max(0,Math.ceil(r-h));c<=Math.min(We-1,r+h);c++){let u=(c-r)**2+(l-o)**2;if(u<h*h){let d=l*We+c;this.top[d]=Math.max(this.top[d],e+Math.sqrt(h*h-u)/s)}}}layout(){let t=Pe(77),e=(r,o,h,l)=>l.every(c=>Math.hypot(c.x-r,c.z-o)>c.r+h);this.trees=[],this.cover=[],this.rocks=[];let i=(r,o,h)=>{wi(r,o)>h+1.6&&Hi(r,o)>h+.6&&e(r,o,h+2.6,this.trees)&&this.trees.push({x:r,z:o,r:h,kind:Math.floor(t()*3),turn:t()*ct,tall:t.range(.9,1.2)})};for(let r=0;r<70;r++){let o=t()*ct,h=t.range(3,9);i(Math.cos(o)*(ge.x+h),Math.sin(o)*(ge.z+h),t.range(.8,1.6))}for(let r=0;r<260;r++){let o=t()*ct,h=Math.sqrt(t())*Le;i(Math.cos(o)*h,Math.sin(o)*h,t.range(.8,2))}for(let r=0;r<90;r++){let o=r/90*ct,h=Le+t.range(1,11);i(Math.cos(o)*h,Math.sin(o)*h,t.range(1,2.2))}for(let r of this.trees)this.solids.push({x:r.x,z:r.z,r:r.r*1.25});for(let r=0;r<900&&this.cover.length<17;r++){let o=t()*ct,h=Math.sqrt(t())*(Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h,u=t.range(3.6,5);wi(l,c)>u+.8&&Hi(l,c)>u+.5&&this.cover.every(d=>Math.hypot(d.x-l,d.z-c)>15)&&this.trees.every(d=>Math.hypot(d.x-l,d.z-c)>d.r+2.2)&&this.cover.push({x:l,z:c,r:u})}for(let r=0;r<400&&this.rocks.length<64;r++){let o=t()<.62,h=t.range(-Le,Le),l=t()<.5?-1:1,c=o?xi(h)+l*(vh(h)+t.range(-.9,1.6)):t.range(-Le,Le),u=wi(c,h)<1.5,d=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,h)>Le||u&&!o||!e(c,h,d+.5,this.trees)||!e(c,h,d+1,this.cover)||!e(c,h,d+.8,this.rocks)||(this.rocks.push({x:c,z:h,r:d,kind:Math.floor(t()*5),turn:t()*ct}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:h,r:d*.88}))}this.logs=[];for(let r=0;r<300&&this.logs.length<9;r++){let o=t()*ct,h=t.range(24,Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h;if(wi(l,c)<5||Hi(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let u=t()*ct,d=this.logs.length%3===2,f=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:u,stump:d,scale:f}),d)this.solids.push({x:l,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:l+Math.cos(u)*x*.42*f,z:c-Math.sin(u)*x*.42*f,r:.62})}let n=r=>Se(r.x,r.z)<r.r+(r.tall?1.5:.9);this.roots=[];let s=(r,o,h,l,c,u,d)=>{let f=[],x=t.range(-.05,.05),m=h;for(let g=0;g<=l;g+=.3){let p=g/l,v=c*Math.pow(1-p,.75)+.035,M=this.groundHeight(r,o);f.push({x:r,y:M-v*(u?.42:.2)+Math.max(0,Lt(g*.5+r,o))*v*.6-k(.8,1,p)*v*1.4,z:o,r:v}),m+=x+Lt(g*.55+h*9,l)*.16,r+=Math.cos(m)*.3,o+=Math.sin(m)*.3}if(!(d||f.some(g=>Se(g.x,g.z)<.6))){for(let g of f)this.stamp(g.x,g.y,g.z,g.r);this.roots.push(f)}};for(let r of this.trees)if(Math.hypot(r.x,r.z)<Le){let o=wi(r.x,r.z)<9,h=o?5:3;for(let l=0;l<h;l++){let c=r.turn+(l+t.range(-.25,.25))/h*ct;s(r.x+Math.cos(c)*r.r*1.15,r.z+Math.sin(c)*r.r*1.15,c,t.range(3.5,o?11:7),r.r*t.range(.2,.3),!1,n(r))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let r of["trees","cover","rocks","logs","solids"])this[r]=this[r].filter(o=>!n(o))}solidify(t){let e=Kd,i=Mc/e,n=new Uint8Array(e*e),s=p=>Math.floor((p/Mc+.5)*e),r=(We-1)/be,o=new G;for(let{geometry:p,matrix:v,low:M}of t){if(Math.hypot(v.elements[12],v.elements[14])>Le+4)continue;let y=p.attributes.position,_=p.index,w=new Float32Array(y.count*3);for(let R=0;R<y.count;R++)o.fromBufferAttribute(y,R).applyMatrix4(v).toArray(w,R*3);for(let R=0;R<_.count;R+=3){let I=_.getX(R)*3,b=_.getX(R+1)*3,S=_.getX(R+2)*3;if(Math.min(w[I+1],w[b+1],w[S+1])>3)continue;let T=Math.max(Math.hypot(w[I]-w[b],w[I+1]-w[b+1],w[I+2]-w[b+2]),Math.hypot(w[S]-w[b],w[S+1]-w[b+1],w[S+2]-w[b+2]),Math.hypot(w[I]-w[S],w[I+1]-w[S+1],w[I+2]-w[S+2])),E=Math.min(40,Math.ceil(T/.11));for(let D=0;D<=E;D++)for(let z=0;z<=E-D;z++){let A=D/E,P=z/E,L=1-A-P,U=w[I]*L+w[b]*A+w[S]*P,V=w[I+1]*L+w[b+1]*A+w[S+1]*P,q=w[I+2]*L+w[b+2]*A+w[S+2]*P,Q=Math.max(this.groundHeight(U,q),_t-.35);if(!(V<Q||V>Q+1.5))if(M||V<Q+.2){let it=Math.round((U/be+.5)*(We-1)),lt=Math.round((q/be+.5)*(We-1));it>=0&&lt>=0&&it<We&&lt<We&&(this.top[lt*We+it]=Math.max(this.top[lt*We+it],V))}else{let it=s(U),lt=s(q);it>=0&&lt>=0&&it<e&&lt<e&&(n[lt*e+it]=1)}}}}let h=1.05/i,l=gh(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let p=0;p<u.length;p++){let v=u[p],M=v%e;for(let y of[M?v-1:-1,M<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&l[y]>h&&(c[y]=1,u.push(y))}let d=gh(c,e),f=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let p=0;p<e*e;p++)f[p]=d[p]>h-.5?1:0,x[p]=1-f[p];let m=gh(f,e),g=gh(x,e);this.field=new Float32Array(e*e);for(let p=0;p<e*e;p++)this.field[p]=(m[p]>0?m[p]-.5:.5-g[p])*i;this.mesh=l}still(t,e){return Math.min(this.field?d1(this.field,Kd,Mc,t,e):9,Le-Math.hypot(t,e))}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i,n){let r=n?"still":"clearance",o=this[r](t+.16,e)-this[r](t-.16,e),h=this[r](t,e+.16)-this[r](t,e-.16),l=Math.hypot(o,h)||1;return i.x=o/l,i.z=h/l,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let r=this.clearance(t.x,t.z);if(r>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-r),t.z+=n.z*(e-r),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,k(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function ys(a,t,e,i=.12){let n=a.length,s=new Float32Array(n*(t+1)*3),r=new Float32Array(n*(t+1)*2),o=[],h=x=>a[nt(x,0,n-1)],l=new G,c=new G,u=new G,d=0;for(let x=0;x<n;x++){let m=h(x-1),g=h(x+1),p=h(x);l.set(g.x-m.x,g.y-m.y,g.z-m.z).normalize(),c.set(0,1,0),Math.abs(l.y)>.9&&c.set(1,0,0),u.crossVectors(l,c).normalize(),c.crossVectors(u,l),x&&(d+=Math.hypot(p.x-h(x-1).x,p.y-h(x-1).y,p.z-h(x-1).z));for(let v=0;v<=t;v++){let M=v/t*ct,y=p.r*(1+i*(Lt(Math.cos(M)*1.4+d*.5+p.r*90,Math.sin(M)*1.4+d*.3)+.5*Lt(Math.cos(M)*3+d*1.4,Math.sin(M)*3))),_=x*(t+1)+v,w=Math.cos(M)*y,R=Math.sin(M)*y;if(s[_*3]=p.x+u.x*w+c.x*R,s[_*3+1]=p.y+u.y*w+c.y*R,s[_*3+2]=p.z+u.z*w+c.z*R,r[_*2]=v/t*Math.max(1,Math.round(p.r*ct*e)),r[_*2+1]=d*e,x<n-1&&v<t){let I=_+t+1;o.push(_,_+1,I,_+1,I+1,I)}}}let f=new Ht;return f.setAttribute("position",new ie(s,3)),f.setAttribute("uv",new ie(r,2)),f.setIndex(o),f.computeVertexNormals(),f}var ur="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",_s=a=>({uMoss:{value:a.moss_d},uMossN:{value:a.moss_n}}),dr=(a,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${a}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function Jd(a,t){let e=new Ye(be,be,je-1,je-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(je*je*3),s=new Uint16Array(je*je*4),r=as.toHalfFloat;for(let c=0;c<je*je;c++){let u=i.getX(c),d=i.getZ(c),f=a.ground[c],x=Ms(u,d),m=wi(u,d);i.setY(c,f);let g=k(-.22,.16,Gn(u*.09+7,d*.09,3)+k(4.5,.5,x)*.16-.02);n[c*3]=g,n[c*3+1]=k(1.5,-.3,x),n[c*3+2]=.82+.3*Gn(u*.3,d*.3,2);let p=k(-.26,.16,Gn(u*.16+90,d*.16,3)+.06)*k(.1,.9,x);p*=m<0?.4+.3*k(-3,0,m):Y(.62,1,k(0,5,m));for(let v of a.trees){let M=Math.hypot(v.x-u,v.z-d);M<v.r+1&&(p*=k(v.r*.9,v.r+1,M))}s[c*4]=r(f),s[c*4+1]=r(p),s[c*4+2]=r(g),s[c*4+3]=r(1)}e.setAttribute("aMix",new ie(n,3)),e.computeVertexNormals();let o=new ji(s,je,je,Ke,hn);o.minFilter=o.magFilter=ai,o.needsUpdate=!0,te.uHeight.value=o;let h=e.attributes.uv;for(let c=0;c<je*je;c++)h.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let l=new ue({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new ae(1,1)});return de(l,{tag:"ground",uniforms:_s(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${_t} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${_t} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),Qd(e,l,6,!1)}function fr(a,t=".0",e=!0,i="bark"){return de(new ue({map:a.bark_d,normalMap:a.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:_s(a),fragmentHead:ur.replace("varying vec2 vJ;",""),color:dr(t)})}function Qd(a,t,e,i){let n=a.attributes.position.array,s=a.index.array,r=Array.from({length:e*e},()=>[]),o=new Ae;for(let h=0;h<s.length;h+=3){let l=c=>nt(((n[s[h]*3+c]+n[s[h+1]*3+c]+n[s[h+2]*3+c])/3/be+.5)*e|0,0,e-1);r[l(2)*e+l(0)].push(s[h],s[h+1],s[h+2])}for(let h of r){if(!h.length)continue;let l=new Ht,c=new _i,u=new G;for(let f in a.attributes)l.setAttribute(f,a.attributes[f]);l.setIndex(h);for(let f of h)c.expandByPoint(u.fromArray(n,f*3));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new oi);let d=new Qt(l,t);d.castShadow=i,d.receiveShadow=!0,o.add(d)}return o}function tf(a,t){return Qd(Sn(a.roots.map(e=>ys(e,7,.45))),fr(t,".12",!1,"root"),6,!0)}function ef(a,t){let e=[],i=Pe(12),n=(r,o)=>{let h=ge.x-ge.corner,l=ge.z-ge.corner,c=ge.corner,u=c*Math.PI/2,d=4*(h+l)+4*u,f=(r%1+1)%1*d,x=[[2*l,1,0,0,1],[u,1,1,0],[2*h,0,1,-1,0],[u,-1,1,1],[2*l,-1,0,0,-1],[u,-1,-1,2],[2*h,0,-1,1,0],[u,1,-1,3]];for(let m of x){if(f>m[0]){f-=m[0];continue}if(m.length===5)return[m[1]*(ge.x+o)+m[3]*(f-h),m[2]*(ge.z+o)+m[4]*(f-l)];let g=(m[3]+f/u)*Math.PI/2;return[m[1]*h+Math.cos(g)*(c+o),m[2]*l+Math.sin(g)*(c+o)]}return[ge.x,0]};for(let r=0;r<3;r++){let o=[],l=[.5,.3,.24][r];for(let c=0;c<=300;c++){let u=c/300,d=Math.sin(u*ct*(5+r*2)+r*2)*(r?.42:.14),[f,x]=n(u,.75+(r-.6)*.24+d),m=Math.max(a.groundHeight(f,x),_t-.1);o.push({x:f,z:x,y:m+l*.35+(r?.22+.3*Math.sin(u*ct*(7+r*3)+r):0),r:l*(1+.28*Math.sin(u*ct*6+r)*Math.cos(u*ct))})}e.push(ys(o,10,.4,.2))}for(let r=0;r<40;r++){let o=i(),[h,l]=n(o,.8),c=i()*ct,u=i.range(1.2,2.6),d=[],f=Math.max(a.groundHeight(h,l),_t)+.35;for(let x=0;x<=7;x++){let m=x/7-.5;d.push({x:h+Math.cos(c)*m*u,z:l+Math.sin(c)*m*u*.6,y:f-m*m*2.4+.1,r:.13*(1-Math.abs(m))+.03})}e.push(ys(d,6,.6))}let s=new Qt(Sn(e),fr(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var ne=144,qe=.13,f1=ne*qe,pr=1/60,p1=.42,aa=110;function m1(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=Pe(2),r=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*ct]);t.width=t.height=256;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let d of r)u+=Math.sin((c*d[0]+l*d[1])/256*ct+d[2])/(2+Math.hypot(d[0],d[1]));n[l*256+c]=u}let o=(l,c)=>n[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4,d=(o(c-1,l)-o(c+1,l))*5,f=(o(c,l-1)-o(c,l+1))*5,x=1/Math.hypot(d,f,1);i.data[u]=127+d*x*127,i.data[u+1]=127+f*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let h=new pi(t);return h.wrapS=h.wrapT=Bi,h}function bc(a,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return de(new ue({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:uo,blendSrc:fo,blendDst:Ws}),{tag:t?"pool":"water",uniforms:{uWaves:{value:a}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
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
      }`})}var _c=class{constructor(){let t=ne*ne;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new ji(this.data,ne,ne,Ke,hn),this.texture.minFilter=this.texture.magFilter=ai,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,te.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/qe+ne/2-.5),n=Math.round((e-this.z)/qe+ne/2-.5);return i<1||n<1||i>ne-2||n>ne-2?-1:n*ne+i}follow(t,e,i){let n=Math.round(t/qe)*qe,s=Math.round(e/qe)*qe;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let r=Math.round((n-this.x)/qe),o=Math.round((s-this.z)/qe);for(let l of["h","v","foam","last"]){let c=this[l],u=new Float32Array(ne*ne);for(let d=Math.max(0,-o);d<Math.min(ne,ne-o);d++)for(let f=Math.max(0,-r);f<Math.min(ne,ne-r);f++)u[d*ne+f]=c[(d+o)*ne+f+r];this[l]=u}this.x=n,this.z=s;let h=[];this.wet.fill(0);for(let l=1;l<ne-1;l++)for(let c=1;c<ne-1;c++){let u=l*ne+c;i.height(n+(c+.5-ne/2)*qe,s+(l+.5-ne/2)*qe)<_t-.015?(this.wet[u]=1,h.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(h),te.uPondAt.value.set(n,s,f1),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let r=this.cell(t,e),o=Math.ceil(i/qe);if(r<0)return;let h=r%ne,l=r/ne|0;for(let c=Math.max(1,l-o);c<=Math.min(ne-2,l+o);c++)for(let u=Math.max(1,h-o);u<=Math.min(ne-2,h+o);u++){let d=Math.hypot(u-h,c-l)*qe/i,f=c*ne+u;if(d<1&&this.wet[f]){let x=(1-d*d)**2;this.h[f]+=n*x,this.foam[f]=Math.min(1,this.foam[f]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:l,y:c,r:u,rings:d}of e?.group.visible?[t,e]:[t])for(let f=0;f<=d;f++){let x=c[f]-_t,m=u[f];if(x>m||x<-m*2.2)continue;let g=this.cell(l[f*3],l[f*3+2]);if(g<0||!this.wet[g])continue;n=!0;let p=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/m)**2))*m+.07,v=Math.ceil(p/qe),M=g%ne,y=g/ne|0,_=l[f*3],w=l[f*3+2];for(let R=Math.max(1,y-v);R<=Math.min(ne-2,y+v);R++)for(let I=Math.max(1,M-v);I<=Math.min(ne-2,M+v);I++){let b=this.x+(I+.5-ne/2)*qe-_,S=this.z+(R+.5-ne/2)*qe-w,T=Math.sqrt(b*b+S*S)/p;if(T<1){let E=(1-T*T)*m,D=R*ne+I;E>i[D]&&(i[D]=E)}}}n&&(this.energy=1);let{h:s,foam:r,last:o,cells:h}=this;for(let l=0;l<h.length;l++){let c=h[l],u=i[c]-o[c];u&&(s[c]+=u*.42,r[c]=Math.min(1,r[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let m=this.cells[Math.random()*s|0];this.h[m]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:r,v:o,foam:h,wet:l,cells:c,data:u}=this,d=as.toHalfFloat,f=2.1*2.1/(qe*qe)*pr;this.rem=Math.min(this.rem+t,pr*3);let x=Se(e.pos.x,e.pos.z)<3?0:p1/qe*pr;for(;this.rem>=pr;){this.rem-=pr;let m=0;for(let g=0;g<s;g++){let p=c[g],v=r[p];o[p]=(o[p]+((l[p-1]?r[p-1]:v)+(l[p+1]?r[p+1]:v)+(l[p-ne]?r[p-ne]:v)+(l[p+ne]?r[p+ne]:v)-4*v)*f)*.984}for(let g=s-1;g>=0;g--){let p=c[g];r[p]=(r[p]+o[p]*pr)*.996;let v=h[p]+(h[p-ne]-h[p])*x;h[p]=v*.9835;let M=Math.abs(r[p])+v*.02;M>m&&(m=M)}this.energy=m}for(let m=0;m<s;m++){let g=c[m],p=r[g],v=g*4,M=(l[g+1]?r[g+1]:p)-(l[g-1]?r[g-1]:p),y=(l[g+ne]?r[g+ne]:p)-(l[g-ne]?r[g-ne]:p);u[v]=d(nt(M/(2*qe),-1.2,1.2)),u[v+1]=d(nt(y/(2*qe),-1.2,1.2)),u[v+2]=d(p),u[v+3]=d(h[g])}this.texture.needsUpdate=!0}},yh=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,d=be/200;o+=Math.hypot(d,xi(u)-xi(u-d));for(let f=0;f<=10;f++){let x=(f/10*2-1)*(vh(u)+2.6);e.push(xi(u)+x,_t,u),i.push(x,o,xi(u+.5)-xi(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let d=c*11+u;n.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let h=new Ht;h.setAttribute("position",new wt(e,3)),h.setAttribute("aFlow",new wt(i,3)),h.setIndex(n),h.computeVertexNormals(),this.waves=m1(),this.mesh=new Qt(h,bc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new _c,t.add(this.mesh),this.inside=0,this.trail=0;let l=this.drops=new Ht;this.p=new Float32Array(aa*3),this.vel=new Float32Array(aa*3),this.size=new Float32Array(aa),this.at=0,l.setAttribute("position",new ie(this.p,3).setUsage(mi)),l.setAttribute("aSize",new ie(this.size,1).setUsage(mi)),this.scale={value:700},this.spray=new $i(l,new Ce({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,r,o){let h=this.at=(this.at+1)%aa;this.p.set([t,e,i],h*3),this.vel.set([n,s,r],h*3),this.size[h]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let r=0;r<s;r++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),h=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,_t+.03,e+Math.sin(o)*.2,Math.cos(o)*h,1.1+Math.random()*2*i,Math.sin(o)*h,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,r=e.sunk>.3,o=i.height(s.x,s.z)<_t-.1&&e.y[0]<_t+.5,h=this.inside;if(r!==!!this.dived&&(this.dived=r,this.splash(s.x,s.z,r?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!h&&e.speed>.8&&this.splash(s.x,s.z,nt(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!r&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let f=Math.random()<.5?-1:1,x=e.headYaw+f*1.1;this.drop(s.x,_t+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let f=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[f*3+1]>_t+.2&&this.drop(x[f*3],x[f*3+1]-e.r[f]*.8,x[f*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let l=0,{p:c,vel:u,size:d}=this;for(let f=0;f<aa;f++){if(!d[f])continue;let x=f*3;l++,u[x+1]-=9.2*t;for(let g=0;g<3;g++)c[x+g]+=u[x+g]*t;let m=i.height(c[x],c[x+2]);c[x+1]<Math.max(m,_t)&&(m<_t&&this.pond.poke(c[x],c[x+2],.16,-.012),d[f]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=l>0}};var Mh=70,_h=170;function g1(a,t,e,i){let s=[],r=[],o=[],h=[],l=a()*ct,c=Math.cos(l),u=Math.sin(l),d=a.range(-.5,.9),f=a.range(0,.09),x=a()*ct;for(let g=0;g<=7;g++){let p=g/7,v=e*Math.sin(Math.min(1,p*3+.35)*Math.PI/2)*Math.sqrt(1-p*p*.96),M=f+i*p*p*t,y=t*p*(1-i*p*.3),_=d*p;for(let w of[-1,0,1]){let R=Math.cos(x)*M+c*w*v*Math.cos(_),I=Math.sin(x)*M+u*w*v*Math.cos(_);s.push(R,y+w*v*Math.sin(_)*.5+(w?0:-.12*v),I),r.push(-u*.5+w*c*.4,.75,c*.5+w*u*.4);let b=Y(.55,1.15,p)*(w?1:.8);o.push(b,b,b*.9)}if(g<7)for(let w=0;w<2;w++){let R=g*3+w;h.push(R,R+1,R+3,R+1,R+4,R+3)}}let m=new Ht;return m.setAttribute("position",new wt(s,3)),m.setAttribute("normal",new wt(r,3)),m.setAttribute("color",new wt(o,3)),m.setIndex(h),m}var wc=(a,t,e,i,n)=>Sn(Array.from({length:t},()=>g1(a,e*a.range(.55,1.1),i*a.range(.8,1.2),n*a.range(.3,1.3))));function x1(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let h=0;h<=40;h++){let l=o/5,c=.16+h/40*(ct-.16*2),u=1+.025*Math.sin(c*7)*l;if(e.push(Math.cos(c)*l*u,.03*l**6+.012*Math.sin(c*5)*l*l,Math.sin(c)*l*u),i.push(.5+Math.cos(c)*l*.5,.5+Math.sin(c)*l*.5),o<5&&h<40){let d=o*41+h;n.push(d,d+1,d+40+1,d+1,d+40+2,d+40+1)}}let r=new Ht;return r.setAttribute("position",new wt(e,3)),r.setAttribute("uv",new wt(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function v1(){let a=document.createElement("canvas"),t=a.getContext("2d"),e=Pe(31);a.width=a.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,ct),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let r=s/17*ct;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(r)*84,128+Math.sin(r)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(r)*72,128+Math.sin(r)*72),t.lineTo(128+Math.cos(r+o)*122,128+Math.sin(r+o)*122),t.stroke()}let n=new pi(a);return n.colorSpace=He,n.anisotropy=4,n}function y1(){let a=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let r=0;r<e;r++){let o=r/e*ct+i*9,h=new Ye(1,1,2,5),l=h.attributes.position;for(let u=0;u<l.count;u++){let d=l.getX(u)*2,f=l.getY(u)+.5,x=s*Math.sin(Math.min(1,f*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-f**4)),m=Math.cos(n*(1-f*.35))*i*f,g=Math.sin(n*(1-f*.35))*i*f+d*d*.02;l.setXYZ(u,Math.cos(o)*m-Math.sin(o)*d*x,g+.03,Math.sin(o)*m+Math.cos(o)*d*x)}h.computeVertexNormals();let c=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let d=nt(Math.hypot(l.getX(u),l.getZ(u))/i);c.set([1,Y(.78,.97,d),Y(.72,.93,d)],u*3)}h.setAttribute("color",new ie(c,3)),h.deleteAttribute("uv"),a.push(h)}let t=new Zi(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new ie(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),a.push(t),Sn(a)}var bh=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Ae,t.add(this.group);let r=Pe(204),o=this.group,h=(y,_)=>({x:Pt.x+Math.cos(y)*_,z:Pt.z+Math.sin(y)*_}),c=((y,_,w)=>{let R=[],I=[],b=[];for(let T=0;T<=y;T++)for(let E=0;E<=_;E++){let D=h(E/_*ct,w*T/y);if(R.push(D.x,_t,D.z),I.push(D.x,D.z,0),T<y&&E<_){let z=T*(_+1)+E;b.push(z,z+1,z+_+1,z+1,z+_+2,z+_+1)}}let S=new Ht;return S.setAttribute("position",new wt(R,3)),S.setAttribute("aFlow",new wt(I,3)),S.setAttribute("normal",new wt(R.map((T,E)=>E%3===1?1:0),3)),S.setIndex(b),S})(8,48,Pt.r+1.9);this.top=new Qt(c,bc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Qt(c,new Ce({side:li,transparent:!0,depthWrite:!1,uniforms:{...te,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${yc}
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
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,_,w,R,I,b,S,T=1)=>{this.o.position.set(w,R,I),this.o.rotation.set(0,S,0),this.o.scale.set(b,b*T,b),this.o.updateMatrix(),y.setMatrixAt(_,this.o.matrix)};this.o=new Re;let d=(y,_,w,R,I,b)=>{let S=new Ze(y,de(new an({color:_,vertexColors:!0,side:fe}),{tag:R,sway:I,leaf:.8,normal:"normal = normalize(vNormal);"}),w);S.receiveShadow=!0;let T=0;for(let E=0;E<w*12&&T<w;E++){let D=b(E);D&&u(S,T++,D.x,D.y,D.z,D.s,r()*ct,D.tall)}return S.count=S.userData.full=T,S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S},f=y=>e.groundHeight(y.x,y.z);this.plants=[d(wc(r,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=h(r()*ct,r.range(2.4,Pt.r-.7)),_=f(y),w=_t-_;return w<.55||Lt(y.x*.5+3,y.z*.5)<.04?null:{...y,y:_-.03,s:r.range(.7,1.15)*k(.4,1.6,w),tall:1.05}}),d(wc(r,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=h(r()*ct,Math.sqrt(r())*(Pt.r-.6)),_=f(y);return _t-_<.4||Lt(y.x*.4+40,y.z*.4)<.02?null:{...y,y:_-.02,s:r.range(.6,1.1)}}),d(wc(r,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=r()*ct,_=h(y,Pt.r+r.range(-1.1,.7)),w=f(_);return w>_t+.1||w<_t-.55||Lt(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{..._,y:w-.05,s:r.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let _=n[`rock${y}`],w=new _i().setFromBufferAttribute(_.attributes.position),R=w.getSize(new G),I=2/Math.max(R.x,R.z),b=34,S=new Ze(_,de(new ue({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:_s(i),fragmentHead:ur.replace("varying vec2 vJ;",""),color:dr("-.42")}),b);S.receiveShadow=S.castShadow=!0;for(let T=0;T<b;T++){let E=h(r()*ct,T%3?Pt.r+r.range(-.9,.35):Math.sqrt(r.range(.06,1))*Pt.r),D=r.range(.12,.34)*(r()<.25?1.5:1);u(S,T,E.x,f(E)-R.y*I*D*.3,E.z,I*D,r()*ct,.7)}return S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let _=-.5+r.range(-.95,.95),w=r.range(.34,.66),R=h(_,Pt.r-r.range(.7,2.4));_t-f(R)>.22&&Se(R.x,R.z)<-w&&x.every(I=>Math.hypot(I.x-R.x,I.z-R.z)>(I.r+w)*.96)&&x.push({...R,r:w,turn:r()*ct,dx:0,dz:0})}this.lily=new Ze(x1(),de(new ue({map:v1(),side:fe,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new Ze(y1(),de(new ue({vertexColors:!0,side:fe,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let m={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun},g=te.uSun.value;this.beams=new Ze(new Ye(1,1),new Ce({uniforms:m,transparent:!0,depthWrite:!1,side:fe,blending:Ki,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let p=new Wt;for(let y=0;y<22;y++){let _=h(r()*ct,Math.sqrt(r())*(Pt.r-1.6));p.makeScale(r.range(.25,.9),1,1),p.setPosition(_.x+g.x*0,_t-.01,_.z),this.beams.setMatrixAt(y,p)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(_h*3);for(let y=0;y<_h;y++){let _=h(r()*ct,Math.sqrt(r())*(Pt.r-.5));v.set([_.x,_t-r.range(.05,2.9),_.z],y*3)}let M=(y,_,w,R)=>{let I=new Ht;I.setAttribute("position",new ie(y,3).setUsage(mi)),I.setAttribute("aSize",new ie(_,1).setUsage(mi));let b=new $i(I,new Ce({uniforms:{uScale:s.scale,uTime:te.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${w} }`}));return b.frustumCulled=!1,b.renderOrder=5,b.visible=!1,o.add(b),b.userData.count=R,b};this.specks=M(v,new Float32Array(_h).map(()=>r.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(Mh*3),this.fat=new Float32Array(Mh),this.next=0,this.bubbles=M(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,_h][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%Mh;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-Pt.x,i.position.z-Pt.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<_t?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let r=te.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let d=0,f=0;if(e.c)for(let g=0;g<=e.rings;g+=6){let p=c.x+c.dx-e.c[g*3],v=c.z+c.dz-e.c[g*3+2],M=Math.hypot(p,v),y=c.r+e.r[g];M<y&&e.y[g]>_t-.5&&(d+=p/(M||1)*(y-M),f+=v/(M||1)*(y-M))}let x=1-Math.exp(-(d||f?9:.5)*t);c.dx+=d||f?nt(d,-.4,.4)*x*2:-c.dx*x,c.dz+=d||f?nt(f,-.4,.4)*x*2:-c.dz*x;let m=Math.hypot(c.dx,c.dz);m>1.1&&(c.dx*=1.1/m,c.dz*=1.1/m),o.position.set(c.x+c.dx,_t+.022+.008*Math.sin(r*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(r*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(r*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,_t-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let h=!1;for(let c=0;c<Mh;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>_t-.02?this.fat[c]=0:h=!0}this.live=h;let l=this.bubbles.geometry.attributes;l.position.needsUpdate=l.aSize.needsUpdate=!0}};var ti=.05,En=.7,Sc=a=>(a%ct+ct)%ct,ni=72,nf=-.4,Ec=.12,mr=60,Tc=class{constructor(t,e,i,n){this.terrain=t,this.o=e,this.x=e.x,this.z=e.z,this.a=n,this.ground=t.groundHeight(e.x,e.z)-.05,this.measure(i),this.top=this.ground+3.55;let s=this.spine=[],r=Math.cos(n),o=Math.sin(n),[h,l]=this.centre(this.top),c=this.radius(n,this.top),u=e.x*3.1+e.z;for(let d=0;d<=8.2;d+=.12){let f=Lt(d*.42,u)*.3*k(1,4,d),x=d/8.2,m=.34*Math.exp(-Math.max(0,d-c*.8)/.34);s.push({s:d,x:h+r*d-o*f,z:l+o*d+r*f,y:this.top+d*.035+Lt(d*.5,u+9)*.12*k(1,3,d)-.5*x*x-m*.45,r:Y(.27,.15,x)+m-.1*k(.86,1,x)})}this.hub=c,this.reach=8.2}measure(t){let e=t.attributes.position.array,i=27,n=e.length/3/i,s=this.o,r=s.r*s.tall/Math.max(.8,s.r*.8),o=Math.cos(s.turn),h=Math.sin(s.turn);this.R=new Float32Array(mr*ni),this.C=new Float32Array(mr*2);for(let l=0;l<mr;l++){let c=(nf+l*Ec+.05)/r,u=0;for(;u<n-2&&e[(u+1)*i*3+1]<c;)u++;let d=u*i*3,f=d+i*3,x=nt((c-e[d+1])/(e[f+1]-e[d+1])),m=[],g=0,p=0;for(let v=0;v<i-1;v++){let M=Y(e[d+v*3],e[f+v*3],x)*s.r,y=Y(e[d+v*3+2],e[f+v*3+2],x)*s.r,_=M*o+y*h,w=y*o-M*h;m.push([_,w])}{let v=Y(this.lean(e,d,i,0),this.lean(e,f,i,0),x)*s.r,M=Y(this.lean(e,d,i,2),this.lean(e,f,i,2),x)*s.r;g=v*o+M*h,p=M*o-v*h}this.C[l*2]=g,this.C[l*2+1]=p;for(let v=0;v<ni;v++){let M=v/ni*ct,y=Math.cos(M),_=Math.sin(M),w=0;for(let R=0;R<m.length;R++){let[I,b]=m[R],[S,T]=m[(R+1)%m.length],E=I-g,D=b-p,z=S-I,A=T-b,P=y*A-_*z;if(Math.abs(P)<1e-7)continue;let L=(E*A-D*z)/P,U=(E*_-D*y)/P;L>0&&U>=-1e-4&&U<=1.0001&&(w=Math.max(w,L))}this.R[l*ni+v]=w}}}lean(t,e,i,n){let s=0;for(let r=0;r<i-1;r++)s+=t[e+r*3+n];return s/(i-1)}row(t){return nt((t-this.ground-nf)/Ec,0,mr-1.001)}centre(t){let e=this.row(t),i=e|0,n=e-i,s=this.C;return[this.x+Y(s[i*2],s[i*2+2],n),this.z+Y(s[i*2+1],s[i*2+3],n)]}radius(t,e,i=this.R){let n=this.row(e),s=n|0,r=n-s,o=Sc(t)/ct*ni,h=(o|0)%ni,l=o-(o|0),c=(h+1)%ni,u=s*ni;return Y(Y(i[u+h],i[u+c],l),Y(i[u+ni+h],i[u+ni+c],l),r)}wrapFor(t){let e=this.R,i=new Float32Array(e.length),n=Math.ceil(t*.5/Ec);for(let s=0;s<mr;s++)for(let r=0;r<ni;r++){let o=0,h=e[s*ni+r],l=Math.ceil(t*1.1/Math.max(.3,h)/ct*ni);for(let c=Math.max(0,s-n);c<=Math.min(mr-1,s+n);c++)for(let u=-l;u<=l;u++){let d=u/ni*ct;o=Math.max(o,e[c*ni+(r+u+ni)%ni]*Math.cos(d)-(c!==s?.03:0))}i[s*ni+r]=o}return i}branch(t,e,i,n){let s=this.spine,r=1e9;for(let o=2;o<s.length-1;o++){let h=s[o],l=s[o+1],c=l.x-h.x,u=l.y-h.y,d=l.z-h.z,f=nt(((t-h.x)*c+(e-h.y)*u+(i-h.z)*d)/(c*c+u*u+d*d)),x=t-h.x-c*f,m=e-h.y-u*f,g=i-h.z-d*f,p=x*x+m*m+g*g;p<r&&(r=p,n.x=x,n.y=m,n.z=g,n.r=Y(h.r,l.r,f),n.s=Y(h.s,l.s,f))}return n.d=Math.sqrt(r)||1e-4,n}at(t){let e=nt(t/.12,0,this.spine.length-1.001),i=e|0,n=e-i,s=this.spine[i],r=this.spine[i+1];return{x:Y(s.x,r.x,n),y:Y(s.y,r.y,n),z:Y(s.z,r.z,n),r:Y(s.r,r.r,n)}}settle(t,e,i,n,s=70,r=12){let o=this.terrain,h=this.env,l=e*En,c=[],u=0;for(let D=0;D<t.length-1;D++){let[z,A]=[t[D],t[D+1]],P=Math.hypot(A[0]-z[0],A[1]-z[1],A[2]-z[2]);for(;u<=P;){let L=u/(P||1);c.push(Y(z[0],A[0],L),Y(z[1],A[1],L),Y(z[2],A[2],L)),u+=ti*1.4}u-=P}let d=c.length/3,f=Float64Array.from(c),x=f.slice(),m={},g=new Float64Array(d*3),p=new Float32Array(d),v=D=>{let z=D*3,A=f[z],P=f[z+1],L=f[z+2];{let[V,q]=this.centre(P),Q=A-V,it=L-q,lt=Math.hypot(Q,it)||1e-4,O=lt-this.radius(Math.atan2(it,Q),P,h)-l;O<0&&(A-=Q/lt*O,L-=it/lt*O)}{this.branch(A,P,L,m);let V=m.d-m.r*1.04-l;V<0&&(A-=m.x/m.d*V,P-=m.y/m.d*V,L-=m.z/m.d*V)}let U=Math.max(o.groundHeight(A,L),Math.hypot(A-this.x,L-this.z)>2.2?o.height(A,L):-9)+l+(n?n(A,L):0);P<U&&(P=U),f[z]=A,f[z+1]=P,f[z+2]=L},M=(D,z)=>{for(let A=0;A<D;A++){x.set(f);for(let P=2;P<d-3;P++){let L=P*3,U=z*Math.min(1,(P-1)/6);for(let V=0;V<3;V++)f[L+V]=x[L+V]+((x[L+V-3]+x[L+V+3])/2-x[L+V])*U}for(let P=2;P<d;P++)v(P)}};M(s,1),M(r,.5);let y=new Float64Array(d*3),_=new Float64Array(d*3),w=new Float64Array(d*3);for(let D=0;D<d;D++){let z=Math.max(0,D-1)*3,A=Math.min(d-1,D+1)*3,P=D*3,L=f[P],U=f[P+1],V=f[P+2],q=Math.hypot(f[A]-f[z],f[A+1]-f[z+1],f[A+2]-f[z+2])||1;for(let Z=0;Z<3;Z++)_[P+Z]=(f[A+Z]-f[z+Z])/q;let Q=0,it=0,lt=0,O=0,W=(Z,tt,st,j)=>{let at=Math.exp(-Math.max(0,j)/.06);Q+=Z*at,it+=tt*at,lt+=st*at,O=Math.max(O,at)};{let[Z,tt]=this.centre(U),st=L-Z,j=V-tt,at=Math.hypot(st,j)||1;U<this.top+.2&&W(st/at,0,j/at,at-this.radius(Math.atan2(j,st),U,h)-l)}this.branch(L,U,V,m),W(m.x/m.d,m.y/m.d,m.z/m.d,m.d-m.r*1.04-l),W(0,1,0,U-o.groundHeight(L,V)-l);let H=Math.hypot(Q,it,lt)||1;p[D]=O,y[P]=Q/H,y[P+1]=it/H,y[P+2]=lt/H}let R=(D,z,A,P,L,U)=>{let V=0,q=[...U];for(let Q=A;Q!==P;Q+=L){let it=Q*3,lt=Q===A&&L>0?0:.3*p[Q];V=(V+1)*(1-p[Q]),z[Q]=1/(1+V);for(let H=0;H<3;H++)q[H]+=(y[it+H]-q[H])*lt;let O=q[0]*_[it]+q[1]*_[it+1]+q[2]*_[it+2],W=0;for(let H=0;H<3;H++)q[H]-=O*_[it+H],W+=q[H]**2;W=Math.sqrt(W)||1;for(let H=0;H<3;H++)D[it+H]=q[H]/=W}return q},I=new Float32Array(d),b=new Float32Array(d),S=R(g,I,0,d,1,i);R(w,b,d-1,-1,-1,S);for(let D=0;D<d;D++){let z=D*3,A=b[D]/(b[D]+I[D])*k(0,12,D),P=0;for(let L=0;L<3;L++)g[z+L]=Y(g[z+L],w[z+L],A),P+=g[z+L]**2;P=Math.sqrt(P)||1;for(let L=0;L<3;L++)g[z+L]/=P}let T={x:[],y:[],z:[],nx:[],ny:[],nz:[],k:[],n:0},E=0;for(let D=0;D<d-1;D++){let z=D*3,A=Math.hypot(f[z+3]-f[z],f[z+4]-f[z+1],f[z+5]-f[z+2]);for(;E<=A;){let P=E/(A||1),L=(O,W)=>Y(O[z+W],O[z+3+W],P),U=L(g,0),V=L(g,1),q=L(g,2),Q=L(f,0),it=L(f,1),lt=L(f,2);T.nx.push(U),T.ny.push(V),T.nz.push(q),T.x.push(Q-U*l),T.y.push(it-V*l),T.z.push(lt-q*l),T.k.push(Y(p[D],p[D+1],P)),T.n++,E+=ti}E-=A}return T}up(t,e,i,n){this.env=this.wrapFor(i);let s=this.terrain,r=i*En,o=t[1],[h,l]=this.centre(this.ground+.5),c=0;for(let L=0;L<24;L++)c=Math.max(c,this.radius(L/24*ct,this.ground+.45,this.env));let u=Math.hypot(t[0]-h,t[2]-l),d=Math.min(c+r,u*.97),f=Math.max(1,i*2.3),x=null,m=1e9;for(let L of[f,f*1.6,f*2.4])for(let U of[1,-1])for(let V of[1,-1]){let q=t[0]-Math.sin(e)*L*U,Q=t[2]+Math.cos(e)*L*U,it=Math.hypot(h-q,l-Q),lt=(L*U-d*V)/it;if(Math.abs(lt)>=1)continue;let O=Math.atan2(l-Q,h-q)+Math.asin(lt),W=Sc(U*(O-e)),H=[];for(let Mt=0;Mt<W;Mt+=.08){let bt=e+U*Mt;H.push([q+Math.sin(bt)*U*L,Q-Math.cos(bt)*U*L])}let Z=q+Math.sin(O)*U*L,tt=Q-Math.cos(O)*U*L,st=it*Math.sqrt(1-lt*lt);for(let Mt=0;Mt<st;Mt+=.1)H.push([Z+Math.cos(O)*Mt,tt+Math.sin(O)*Mt]);let j=Math.atan2(-V*Math.cos(O),V*Math.sin(O)),at=Sc(V*(this.a-V*.5-j));at<ct*.9&&(at+=ct);let ft=0;for(let[Mt,bt]of H)Math.hypot(Mt-h,bt-l)>d+.5&&(ft=Math.max(ft,i+.05-s.still(Mt,bt)));let N=W*L+st+at*d*.8+ft*60;N<m&&(m=N,x={pts:H,join:j,turn:at,d:V,bad:ft})}if(!x||x.bad>.3)return null;let g=x.pts.map(([L,U])=>[L,Math.max(s.height(L,U),s.groundHeight(L,U))+r,U]);g[0]=t.slice();let{join:p,turn:v,d:M}=x,y=this.at(this.hub+r),_=y.y+y.r+r+.05,w=g.at(-1)[1];for(let L=0;L<=1;L+=.012){let U=p+M*v*L,V=(L<.3?L*L/.6:L-.15)/.85,q=Y(w,_,V),[Q,it]=this.centre(q),lt=Math.max(this.radius(U,q,this.env)+r,Y(d,0,k(0,.2,L)));g.push([Q+Math.cos(U)*lt,q,it+Math.sin(U)*lt])}let R=Math.cos(this.a),I=Math.sin(this.a),b=(L,U,V)=>{let q=this.at(L);g.push([q.x-I*U,q.y+V,q.z+R*U])},S=Math.max(1.15,i*3.2),T=M,E=this.hub+r+.5,D=(L,U=1)=>this.at(L).r+r*U;b(E-.1,-T*.05,D(E)),E+=Math.max(.35,i),b(E,0,D(E)),E+=i*.9;let z=.95+i*.9;for(let L=0;L<2;L++){let U=D(E);b(E,T*U*.8,U*.55),b(E,T*U,-.15);for(let V=0;V<=10;V++){let q=V/10*Math.PI;b(E+S/2-Math.cos(q)*S/2,T*(U+.02),-z-Math.sin(q)*S*.5+S*.35)}E+=S,b(E,T*D(E),-.15),b(E,T*D(E)*.8,D(E)*.55),b(E,0,D(E)),T=-T}let A=D(E),P=1+i*.5;return b(E,T*A*.8,A*.55),b(E,T*(A+.02),-.2),b(E+.02,T*(A+.02),-P*.6),b(E+.05,T*(A+.14),-P),b(E+.1,T*(A+.5),-P-.34),b(E+.18,T*(A+1.05),-P-.46),b(E+.3,T*(A+1.55),-P-.5),this.side=T,this.settle(g,i,[0,1,0],n,60)}down(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=this.terrain,o=n*En,h=Math.atan2(e[2],e[0]),l=-9,c=h;for(let _=0;_<32;_++){let w=_/32*ct,R=9;for(let b=.6;b<5;b+=.3)R=Math.min(R,r.still(t[0]+Math.cos(w)*b,t[2]+Math.sin(w)*b));let I=Math.min(R-n,1.2)*2+Math.cos(w-h)*.9+(s==null?0:Math.cos(w-s)*.8);I>l&&(l=I,c=w)}let u=Math.cos(c),d=Math.sin(c),f=1.5+n*1.4,x=t[0]+u*f,m=t[2]+d*f,g=r.height(x,m)+o,p=t[1]-g,v=p*.9,M=f*1.5,y=[];for(let _=0;_<=1;_+=.02){let w=_*_,R=w*_,I=2*R-3*w+1,b=R-2*w+_,S=3*w-2*R,T=R-w;y.push([I*t[0]+b*e[0]*v+S*x+T*u*M,I*t[1]+b*e[1]*v+S*g,I*t[2]+b*e[2]*v+S*m+T*d*M])}for(let _=.1;_<1.6;_+=.1)y.push([x+u*_,r.height(x+u*_,m+d*_)+o,m+d*_]);return this.settle(y,n,i,null,30)}lunge(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=[],o=s[0]-t[0],h=s[1]-t[1],l=s[2]-t[2],c=Math.hypot(o,h,l)||1,u=c*.8;for(let d=0;d<=1.001;d+=.05){let f=d*d,x=f*d,m=x-2*f+d,g=3*f-2*x,p=x-f;r.push([t[0]+g*o+m*e[0]*u+p*o/c*u,t[1]+g*h+m*e[1]*u+p*h/c*u*.6,t[2]+g*l+m*e[2]*u+p*l/c*u])}return this.settle(r,n,i,null,8,2)}};function sf(a,t){let e=[...a.trees,...a.solids],i=[],n=[];for(let s of a.trees){if(Math.hypot(s.x,s.z)>Le-12||s.r>1.3||Se(s.x,s.z)<7||Hi(s.x,s.z)<2.5)continue;let r=9;for(let l of e){let c=Math.hypot(l.x-s.x,l.z-s.z);c>.01&&(r=Math.min(r,c-l.r-s.r*1.4))}if(r<1.9)continue;let o=0,h=-9;for(let l=0;l<48;l++){let c=l/48*ct,u=9;for(let d=1.5;d<=8.5;d+=.4)for(let f of e)Math.hypot(f.x-s.x,f.z-s.z)>.01&&(u=Math.min(u,Math.hypot(f.x-s.x-Math.cos(c)*d,f.z-s.z-Math.sin(c)*d)-f.r));u>h&&(h=u,o=c)}h<1.7||n.push({o:s,way:o,d:Math.hypot(s.x+9,s.z-5)-Math.min(h,3)*2})}n.sort((s,r)=>s.d-r.d);for(let s of n)i.length<3&&i.every(r=>Math.hypot(r.x-s.o.x,r.z-s.o.z)>17)&&i.push(new Tc(a,s.o,t[s.o.kind],s.way));return i}var rf=a=>ys(a.spine.map(t=>({...t})),12,.5,.035);async function of(a,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new Xr,r=0,o=i.length+n.length+2,h=x=>(t(++r/o),x),l=[...i,...n].map(x=>s.loadAsync(`${a}${x}.webp`).then(m=>{/^(fern|rock|log|stump)_/.test(x)&&(m.flipY=!1),m.wrapS=m.wrapT=Bi,m.anisotropy=4,i.includes(x)&&(m.colorSpace=He),e[x]=h(m)})),c=(x,m)=>fetch(a+x).then(g=>{if(!g.ok)throw new Error(`${x}: ${g.status}`);return g[m]()}).then(h),[u,d]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...l]),f={};for(let[x,m]of Object.entries(u)){let g=new Ht,p=new Int16Array(d,m.p,m.n*3),v=new Float32Array(m.n*3);for(let M=0;M<v.length;M++)v[M]=p[M]/32767*m.size;g.setAttribute("position",new ie(v,3)),g.setAttribute("normal",new ie(Float32Array.from(new Int8Array(d,m.q,m.n*3),M=>M/127),3)),g.setAttribute("uv",new ie(new Uint16Array(d,m.u,m.n*2),2,!0)),g.setIndex(new ie(new Uint16Array(d,m.i,m.tris*3),1)),g.userData=m,f[x]=g}return{tex:e,props:f}}var Rc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,r=0,o=0,h=1){let l=new Wt,c=new Ai().setFromAxisAngle(new G(Math.cos(o),0,Math.sin(o)),r);c.multiply(new Ai().setFromAxisAngle(new G(0,1,0),s)),l.compose(new G(t,e,i),c,new G(n,n*h,n)),this.items.push({x:t,z:i,m:l})}build(t){if(!this.items.length)return this;let e=this.mesh=new Ze(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let r=(this.reach*i)**2,o=0,h=this.mesh.instanceMatrix.array;for(let l=0;l<this.items.length;l++){let c=this.items[l];if((c.x-t)**2+(c.z-e)**2>r||n<1&&!this.keep&&l*.618034%1>n)continue;let u=c.x-s.x,d=c.z-s.z,f=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-f||u*s.rx+d*s.rz<-f||u*s.fx+d*s.fz<-f||c.m.toArray(h,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function wh(a,t,e,{length:i,width:n,rise:s,droop:r,stem:o}){let h=[],l=[],c=[],u=a%2,d=a<2?1:0,f=5;for(let m=0;m<t;m++){let g=m*2.39996+e.range(-.3,.3),p=m/t,v=s*(1.15-p*.55)*e.range(.8,1.15),M=i*e.range(.72,1.1),y=n*M,_=o*(.45+p*.8),w=Math.cos(g),R=Math.sin(g),I=e.range(-.35,.35),b=h.length/3,S=.02,T=0,E=1.35-p*.3;for(let z=0;z<5;z++)S+=Math.cos(E)*_/5,T+=Math.sin(E)*v/4,E-=.1;for(let[z,A]of[[0,.035],[1,.022]])for(let P of[-1,1]){let L=S*z,U=T*z*(1+.25*Math.sin(z*3));h.push(w*L-R*P*A,U,R*L+w*P*A),l.push((u+.5+P*.008)/2,(d+.12+z*.05)/2)}c.push(b,b+1,b+2,b+1,b+3,b+2);let D=h.length/3;E=.5-p*.5;for(let z=0;z<=f;z++){let A=z/f;for(let P=-1;P<=1;P++){let L=P*y/2,U=Math.abs(P)*y*.13+P*I*y*.3+(P?Math.sin(A*9+m)*y*.03:0);h.push(w*S-R*L,T+U,R*S+w*L),l.push((u+.5+P*.49)/2,(d+.008+A*.984)/2)}S+=Math.cos(E)*M/f,T+=Math.sin(E)*M/f,E-=r/f*(1+A)}for(let z=0;z<f;z++)for(let A=0;A<2;A++){let P=D+z*3+A;c.push(P,P+3,P+1,P+1,P+3,P+4)}}let x=new Ht;return x.setAttribute("position",new wt(h,3)),x.setAttribute("uv",new wt(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function Ac(a){let t=Pe(a),e=4+Math.floor(t()*3),i=t()*ct,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],r=[],o=[],h=[];s.forEach((c,u)=>{let d=Math.exp(-Math.max(0,c)/1.5),f=Lt(c*.12,a)*1.1*k(1,14,c),x=Lt(c*.12,a+40)*1.1*k(1,14,c);for(let m=0;m<=n;m++){let g=m/n*ct,p=Math.pow(.5+.5*Math.cos(g*e+i+Math.sin(g)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+Lt(Math.cos(g)*1.6+a,Math.sin(g)*1.6+c*.35)*.13)+d*(.12+p*.75);if(r.push(Math.cos(g)*v+f,c,Math.sin(g)*v+x),o.push(m/n*3,c/2.4),u<s.length-1&&m<n){let M=u*(n+1)+m;h.push(M,M+n+1,M+1,M+1,M+n+1,M+n+2)}}});let l=new Ht;return l.setAttribute("position",new wt(r,3)),l.setAttribute("uv",new wt(o,2)),l.setIndex(h),l.computeVertexNormals(),l}function af(a,t,e,i){let n=Pe(i),s=[];for(let r=0;r<a;r++){let o=n()*ct,h=new Ye(t,t,1,2),l=h.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,-Math.abs(l.getY(c))*.25);h.translate(0,t*.45,0),h.rotateX(n.range(.9,1.75)),h.rotateY(o+Math.PI/2),h.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(h)}return Sn(s)}var gr=34;function M1(a){let t=Pe(3),e=[],i=[],n=[],s=[];for(let d=0;d<7;d++){let f=d/7*ct+t()*.8,x=t()*.13,m=t.range(.6,1.1),g=t.range(.022,.038),p=t.range(.2,.62),v=Math.cos(f),M=Math.sin(f),y=e.length/3;for(let _=0;_<=3;_++)for(let w of _<3?[-1,1]:[0]){let R=_/3,I=x+p*R*R*m,b=g*(1-R*.55)*w;e.push(v*I-M*b,m*R*(1-p*R*.25),M*I+v*b),i.push(d/7,R),n.push(v*.5,.85,M*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let r=new us;r.setAttribute("position",new wt(e,3)),r.setAttribute("normal",new wt(n,3)),r.setAttribute("uv",new wt(i,2)),r.setIndex(s);let o=7200,h=new Float32Array(o*4);for(let d=0;d<o;d++)h[d*4]=d*.7548776662%1*gr,h[d*4+1]=d*.569840291%1*gr,h[d*4+2]=t()*ct,h[d*4+3]=t.range(.55,1.15);r.setAttribute("aSeed",new hi(h,4)),r.instanceCount=o;let l={value:new ae},c=de(new an({side:fe}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:l},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${gr}.) - ${gr/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${gr/2}., ${gr/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(r,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:l,max:o},u}var Sh=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=Pe(21),r=e,o=(E,D)=>r.groundHeight(E,D),h=(...E)=>{let D=new Rc(...E);return this.sets.push(D),D},l=(E,D,z)=>r.trees.every(A=>Math.hypot(A.x-E,A.z-D)>A.r+z)&&r.rocks.every(A=>Math.hypot(A.x-E,A.z-D)>A.r*.8+z*.4),c=de(new ue({map:i.fern_d,normalMap:i.fern_n,side:fe,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(E=>h(n[`fern${E}`],c,33)),d=de(new ue({map:i.leaves_d,normalMap:i.leaves_n,side:fe,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[wh(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),wh(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),wh(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),wh(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(E=>h(E,d,34));for(let E of r.cover){for(let D=0;D<17;D++){let z=D*2.4,A=Math.sqrt(D/17)*E.r,P=E.x+Math.cos(z)*A,L=E.z+Math.sin(z)*A;u[D%2].add(P,o(P,L)-.05,L,s.range(4,5.6),s()*ct,s()*.12,s()*ct,1.35)}for(let D=0;D<4;D++){let z=s()*ct,A=E.x+Math.cos(z)*E.r*.9,P=E.z+Math.sin(z)*E.r*.9;x[3].add(A,o(A,P)-.04,P,s.range(.9,1.25),s()*ct)}}for(let E=0;E<2600;E++){let D=s()*ct,z=E<620,A=Math.sqrt(s())*(Le+11),P=1.7+Math.pow(s(),1.4)*9,L=Math.cos(D)*A,U=Math.sin(D)*A;if(z){let lt=s()*4|0,O=s.range(-1,1);L=lt<2?O*(ge.x+4):(lt===2?1:-1)*(ge.x+P),U=lt<2?(lt?1:-1)*(ge.z+P):O*(ge.z+4)}let V=wi(L,U),q=Gn(L*.1+11,U*.1,2);if(V<1.5||Ms(L,U)<.35||!l(L,U,.35)||!z&&q<.02&&s()>.1)continue;let Q=s(),it=V<3?.62:1;if(Q<.42)u[s()*4|0].add(L,o(L,U)-.04,U,s.range(1.9,4)*it,s()*ct,s()*.2,s()*ct);else{let lt=Q<.62?0:Q<.74?1:Q<.9?2:3;x[lt].add(L,o(L,U)-.04,U,s.range(.6,1.2)*it,s()*ct,s()*.15,s()*ct)}}for(let E=0;E<90;E++){let D=s.range(-ge.x,ge.x),z=s.range(-ge.z,ge.z);wi(D,z)>-.8||Ms(D,z)<.3||(E%3?u[2+E%2].add(D,o(D,z)-.03,z,s.range(.7,1.35),s()*ct,0,0,.8):x[2].add(D,o(D,z)-.02,z,s.range(.22,.4),s()*ct))}let m=de(new an({map:i.litter,side:fe,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b; vec3 m = vec3(d.x * b * .22, b * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:m,shapes:[]};for(let E=0;E<4;E++){let D=new Ye(1,1,3,3),z=D.attributes.position,A=D.attributes.uv;D.rotateX(-Math.PI/2);for(let L=0;L<z.count;L++){let U=z.getX(L),V=z.getZ(L);z.setY(L,(U*U*1.1+V*V*.5)*(E%2?.75:.35)+.02),A.setXY(L,(A.getX(L)+E%2)/2,(A.getY(L)+(E>>1))/2)}D.computeVertexNormals(),this.litter.shapes.push(D);let P=h(D,m,24,!1);for(let L=0;L<1e3;L++){let U=L<200,V=U?s.range(-ge.x-2,ge.x+2):s.range(-Le,Le),q=U?s.range(-ge.z-2,ge.z+2):s.range(-Le,Le);Ms(V,q)<.3||P.add(V,r.height(V,q)+.015,q,s.range(.24,.6),s()*ct,s()*.3,s()*ct)}}let g=de(new ue({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:_s(i),fragmentHead:ur.replace("varying vec2 vJ;",""),color:dr(".02","1.6")}),p=[0,1,2,3,4].map(E=>h(n[`rock${E}`],g,44));for(let E of r.rocks){let D=n[`rock${E.kind}`].userData,z=E.r/((D.hi[0]-D.lo[0]+D.hi[2]-D.lo[2])/4);p[E.kind].add(E.x,o(E.x,E.z)-D.lo[1]*z*.55-(E.r<.6?E.r*.45:0),E.z,z,E.turn),p[E.kind].items.at(-1).low=E.low}let v=E=>de(new ue({map:i[`${E}_d`],normalMap:i[`${E}_n`],roughness:.9}),{tag:E,cut:!0,uniforms:_s(i),fragmentHead:ur.replace("varying vec2 vJ;",""),color:dr(".1")}),M=h(n.log,v("log"),46),y=h(n.stump,v("stump"),46);for(let E of r.logs){let D=(E.stump?n.stump:n.log).userData,z=E.stump?2.6/Math.max(D.hi[0]-D.lo[0],.1):E.scale;(E.stump?y:M).add(E.x,o(E.x,E.z)-D.lo[1]*z-.12,E.z,z,E.turn)}let _=fr(i),w=[Ac(4),Ac(9),Ac(15)],R=w.map(E=>h(E,_,60));r.perches=sf(r,w);let I=de(new ue({map:i.leafbranch,side:fe,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),b=h(af(34,5.4,9,8),I,60,!1),S=h(af(5,2.6,1.6,31),I,44);for(let E of r.trees)if(R[E.kind].add(E.x,o(E.x,E.z),E.z,E.r,E.turn,0,0,E.tall/Math.max(.8,E.r*.8)),R[E.kind].keep=!0,b.add(E.x,17+s()*3,E.z,s.range(.9,1.3),s()*ct),s()<.5){let D=[E.x+s.range(-.4,.4),s.range(2.5,6),E.z+s.range(-.4,.4),s.range(.7,1.1),s()*ct];r.perches.some(z=>z.o===E)||S.add(...D)}r.solidify([M,y,...p,...R].flatMap(E=>E.items.map(D=>({geometry:E.geometry,matrix:D.m,low:D.low}))));for(let E of r.perches){let D=new Qt(rf(E),fr(i,".2",!0,"vine"));D.castShadow=D.receiveShadow=!0,t.add(D);let z=E.at(8),A=E.at(7.3);S.add(z.x,z.y-.1,z.z,.62,E.a),S.add(A.x,A.y+.1,A.z,.42,E.a+2),S.keep=!0}this.crown=b,[M,y,b,...p].forEach(E=>{E.keep=!0});let T=[];if(r.trees.forEach((E,D)=>{let z=r.trees[D+1];if(!z||D>46)return;let A=Math.hypot(E.x-z.x,E.z-z.z);if(A>24||A<4)return;let P=[],L=s.range(8,13),U=s.range(8,13),V=s.range(2,4.4);if(!(wi((E.x+z.x)/2,(E.z+z.z)/2)<0)){for(let q=0;q<=22;q++){let Q=q/22;P.push({x:E.x+(z.x-E.x)*Q+Lt(Q*5,D)*.5,z:E.z+(z.z-E.z)*Q+Lt(Q*5,D+9)*.5,y:L+(U-L)*Q-Math.sin(Q*Math.PI)*V,r:.1+.05*Lt(Q*6,D)})}T.push(ys(P,5,.8))}}),T.length){let E=new Qt(Sn(T),fr(i,".2",!0,"vine"));E.castShadow=!0,t.add(E)}this.grass=M1(i),t.add(this.grass),this.sets.forEach(E=>E.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let r=n.matrixWorld.elements,o=Math.hypot(r[8],r[10]),h=Math.tan(n.fov*Math.PI/360),l=o<.6,c=Math.atan(h*n.aspect*(1+h*1.2)),u=Math.atan2(-r[8],-r[10]);if(!s&&Math.hypot(r[12]-this.cx,r[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(qt(u-this.yaw))<.1&&l===this.steep)return;this.x=t,this.z=e,this.cx=r[12],this.cz=r[14],this.yaw=u,this.steep=l;let d=y=>[Math.sin(y),Math.cos(y)],[f,x]=l?[0,0]:d(u+Math.PI/2-c),[m,g]=l?[0,0]:d(u-Math.PI/2+c),[p,v]=l?[0,0]:d(u),M={x:r[12],z:r[14],lx:f,lz:x,rx:m,rz:g,fx:p,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,M)}};var vi=a=>new $t(a),oa={clear:{sun:vi(16770996),power:5.4,dir:[-.42,1,.34],sky:vi(12179124),earth:vi(4867110),fill:2.3,env:.62,haze:vi(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:vi(14477542),power:2.5,dir:[-.3,1,.3],sky:vi(11979720),earth:vi(4014128),fill:3.2,env:.95,haze:vi(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:vi(16756848),power:5.2,dir:[.86,1,.5],sky:vi(10726344),earth:vi(4865072),fill:2.15,env:.5,haze:vi(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:vi(16767396),power:4.3,dir:[-.74,1,-.3],sky:vi(12833743),earth:vi(4670768),fill:2.35,env:.6,haze:vi(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},Wn=["clear","rain","dusk","mist"],_1=62,b1=26,Cc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${wn}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function hf(a,t){let e=new us,i=Pe(t),n=new Float32Array(a*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<a;s++)n[s*4+3]=(s+.5)/a;return e.setAttribute("position",new wt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new hi(n,4)),e}var Eh=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...oa.clear,dir:[...oa.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=oa.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:te.uTime,uHeight:te.uHeight,uRain:te.uRain,uSoak:te.uSoak,uAt:{value:new G},uBox:{value:26},uTint:{value:new $t(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Qt(hf(1500,31),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${Cc}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y);
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }"})),6),this.splashes=s(new Qt(hf(460,47),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${Cc}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let r=46,o=Pe(77),h=new Float32Array(r*3).map(()=>o()),l=new Ht;l.setAttribute("position",new ie(h,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new $i(l,new Ce({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${Cc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return Wn[this.i]}open(t){this.i=(t%Wn.length+Wn.length)%Wn.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=oa[Wn[t]],s=oa[Wn[e]],r=this.now;for(let o in n){let h=n[o];if(h.isColor)r[o].lerpColors(h,s[o],i);else if(o==="dir")for(let l=0;l<3;l++)r.dir[l]=Y(h[l],s.dir[l],i);else r[o]=Y(h,s[o],i)}r.rain=n.rain?1-k(0,.55,i)*(1-s.rain):s.rain*k(.35,1,i)}update(t,e,i){this.t+=t;let n=nt((this.t-_1)/b1);this.blend(this.i,(this.i+1)%Wn.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%Wn.length,this.t=0),this.wet=this.now.rain>this.wet?Et(this.wet,this.now.rain,.22,t):Et(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=te;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),ra.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=k(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var qn=(a,t,e,i=e)=>(n,s,r)=>{let o=t[0]-a[0],h=t[1]-a[1],l=t[2]-a[2],c=nt(((n-a[0])*o+(s-a[1])*h+(r-a[2])*l)/(o*o+h*h+l*l));return Math.hypot(n-a[0]-o*c,s-a[1]-h*c,r-a[2]-l*c)-Y(e,i,c)},Ue=(a,t,e=0)=>(i,n,s)=>{n-=a[1],s-=a[2];let r=Math.cos(e),o=Math.sin(e),h=r*n-o*s,l=o*n+r*s;i-=a[0];let c=Math.hypot(i/t[0],h/t[1],l/t[2]),u=Math.hypot(i/t[0]**2,h/t[1]**2,l/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Ee=(a,t,e)=>{let i=nt(.5+.5*(t-a)/e);return Y(t,a,i)-e*i*(1-i)},tn=a=>[a(1),a(-1)],Ui=(a,t,e)=>[Y(a[0],t[0],e),Y(a[1],t[1],e),Y(a[2],t[2],e)];function Ch(...a){let t=Uc(...a),e;do e=t.next();while(!e.done);return e.value}function*Uc(a,t,e,i,n){let s=e.map((m,g)=>Math.ceil((i[g]-m)/n)+1),r=(m,g,p)=>(p*s[1]+g)*s[0]+m,o=new Float32Array(s[0]*s[1]*s[2]);for(let m=0;m<s[2];m++){yield;for(let g=0;g<s[1];g++)for(let p=0;p<s[0];p++)o[r(p,g,m)]=a(e[0]+p*n,e[1]+g*n,e[2]+m*n)}let h=new Int32Array(o.length).fill(-1),l=[],c=[],u=[],d=[];for(let m=0;m<s[2]-1;m++)for(let g=0;g<s[1]-1;g++)for(let p=0;p<s[0]-1;p++){!p&&!(g&7)&&(yield);let v=0,M=0,y=0,_=0,w=(E,D)=>{let z=o[r(p+E[0],g+E[1],m+E[2])],A=o[r(p+D[0],g+D[1],m+D[2])];if(z<0==A<0)return;let P=z/(z-A);v+=Y(E[0],D[0],P),M+=Y(E[1],D[1],P),y+=Y(E[2],D[2],P),_++};for(let E=0;E<2;E++)for(let D=0;D<2;D++)w([0,E,D],[1,E,D]),w([E,0,D],[E,1,D]),w([E,D,0],[E,D,1]);if(!_)continue;let R=e[0]+(p+v/_)*n,I=e[1]+(g+M/_)*n,b=e[2]+(m+y/_)*n,S=n*.6;h[r(p,g,m)]=l.length/3,l.push(R,I,b),c.push(...t(R,I,b));let T=new G(a(R+S,I,b)-a(R-S,I,b),a(R,I+S,b)-a(R,I-S,b),a(R,I,b+S)-a(R,I,b-S)).normalize();u.push(T.x,T.y,T.z)}let f=(m,g,p,v,M)=>{m<0||g<0||p<0||v<0||(M?d.push(m,p,g,m,v,p):d.push(m,g,p,m,p,v))};for(let m=1;m<s[2]-1;m++)for(let g=1;g<s[1]-1;g++)for(let p=1;p<s[0]-1;p++){let v=o[r(p,g,m)]<0;v!==o[r(p+1,g,m)]<0&&f(h[r(p,g-1,m-1)],h[r(p,g,m-1)],h[r(p,g,m)],h[r(p,g-1,m)],!v),v!==o[r(p,g+1,m)]<0&&f(h[r(p-1,g,m-1)],h[r(p-1,g,m)],h[r(p,g,m)],h[r(p,g,m-1)],!v),v!==o[r(p,g,m+1)]<0&&f(h[r(p-1,g-1,m)],h[r(p,g-1,m)],h[r(p,g,m)],h[r(p-1,g,m)],!v)}let x=new Ht;return x.setAttribute("position",new wt(l,3)),x.setAttribute("normal",new wt(u,3)),x.setAttribute("color",new wt(c,3)),x.setIndex(d),x}var yr=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:r,layers:o=0}={}){let h=t.attributes.position,l=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:h.count},(d,f)=>f);for(let d of[].concat(e))for(let f=0;f<=o;f++){let x=this.p.length/3,m=o?f/o:0;for(let v=0;v<h.count;v++){let M=h.getX(v),y=h.getY(v),_=h.getZ(v),w=l.getX(v),R=l.getY(v),I=l.getZ(v),b=r&&f?r(M,y,_)*m:0;this.p.push(M+w*b,y+(R-.25*m)*b,_+(I-.9*m)*b),this.n.push(w,R,I),this.c.push(...n?n(M,y,_,w,R,I):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,m);let S=s?.(M,y,_);S?(this.b.push(S[0],S[1],0,0),this.w.push(1-S[2],S[2],0,0)):(this.b.push(d,0,0,0),this.w.push(1,0,0,0))}let g=f?f%(o>6?3:2)?2:1:0,p=this.i[g];if(f&&r)for(let v=0;v<u.length;v+=3)r(h.getX(u[v]),h.getY(u[v]),h.getZ(u[v]))>.002&&p.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)p.push(x+v)}return this}done(){let t=new Ht,e=(r,o)=>new wt(r,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new os(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(r=>r.length);return t.userData.coats=[i,i+n,i+n+s],t}};function yi(a,t,e=1,i=9){let n=[],s=[],r=[],o=i>8?10:4,h=f=>{let x=nt(f)*(t.length-1),m=Math.min(t.length-2,x|0),g=x-m;return Y(t[m],t[m+1],g*g*(3-2*g))},l=(f,x,m)=>{for(let g=0;g<=i;g++){let p=g/i*ct;n.push(Math.cos(p)*x,Math.sin(p)*x*e,f),s.push(Math.cos(p),Math.sin(p)/e,m)}};for(let f of[1,.7,.35])l(-t[0]*f*.95,t[0]*Math.sqrt(1-(f*.98)**2),-f*1.6);for(let f=0;f<=o;f++)l(a*f/o,h(f/o),(h(f/o-.05)-h(f/o+.05))/(a*.1));let c=t[t.length-1];for(let f of[.35,.7,1])l(a+c*f*.95,c*Math.sqrt(1-(f*.98)**2),f*1.6);let u=o+7;for(let f=0;f<u-1;f++)for(let x=0;x<i;x++){let m=f*(i+1)+x,g=m+i+1;r.push(m,m+1,g,m+1,g+1,g)}let d=new Ht;return d.setAttribute("position",new wt(n,3)),d.setAttribute("normal",new wt(s,3)),d.setIndex(r),d.normalizeNormals(),d}function Mr(a,t,e,i){let n=[];for(let[s,r,o=0]of a){let h=yi(r,[t*1.15,t,t*.8,t*i],.8,6);h.rotateX(.05),h.rotateY(s),h.translate(Math.sin(s)*o,0,o),n.push(h)}if(e){let s=[],r=[],o=[];for(let l=0;l<a.length-1;l++){let[c,u]=a[l],[d,f]=a[l+1],x=s.length/3,m=(c+d)/2,g=Math.min(u,f)*e*.82;for(let p of[.002,-.002])for(let[v,M]of[[0,0],[c,u*e],[m,g],[d,f*e]])s.push(Math.sin(v)*M,p,Math.cos(v)*M),r.push(0,Math.sign(p),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let h=new Ht;h.setAttribute("position",new wt(s,3)),h.setAttribute("normal",new wt(r,3)),h.setIndex(o),n.push(h)}return n}function Ih(a,t,e,i,n){let s=new Zi(a,18,14),r=s.attributes.normal,o=new Float32Array(r.count*3);for(let h=0;h<r.count;h++)o[h*3]=r.getX(h)*e*.5+.5,o[h*3+1]=r.getY(h)*.5+.5,o[h*3+2]=r.getZ(h)*.5+.5;return s.setAttribute("color",new ie(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var uf=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,ha={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:uf},df=.275,ff=.28,pf=.145,mf=.115,gf=.13;function w1(){let a=new yr,t=Ue([0,-.004,.05],[.118,.092,.165],-.05),e=Ue([0,-.008,.22],[.142,.1,.155]),i=Ue([0,.018,.345],[.132,.07,.135],.1),n=Ue([0,.012,.438],[.078,.046,.066],.16),s=Ue([0,-.022,.36],[.118,.046,.125]),r=tn(M=>Ue([M*.086,.068,.342],[.0505,.0465,.053])),o=tn(M=>Ue([M*.07,-.005,-.03],[.062,.06,.085])),h=(M,y,_)=>{let w=Ee(t(M,y,_),e(M,y,_),.09);w=Ee(w,i(M,y,_),.06),w=Ee(w,n(M,y,_),.05),w=Ee(w,s(M,y,_),.035);for(let I of r)w=Ee(w,I(M,y,_),.022);for(let I of o)w=Ee(w,I(M,y,_),.04);let R=Math.abs(M);return w-=.0055*Math.exp(-(((R-.098-.02*Math.sin(_*9))/.011)**2))*k(.02,.05,y)*k(-.06,0,_)*k(.3,.26,_),w+=.006*Math.exp(-(((y+.006-.02*k(.42,.27,_))/.006)**2))*k(.24,.29,_),w-=.004*Math.exp(-(((Math.hypot(R-.132,y-.016,_-.262)-.02)/.006)**2)),w+Lt(M*34,_*34+y*20)*.0016},l=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],d=[.62,.52,.32],f=[.36,.1,.016],x=(M,y,_)=>{let w=Math.abs(M),R=Lt(M*30+7,_*30+y*22),I=.098+.02*Math.sin(_*9),b=Ui(l,c,nt(.35+R*.45+Lt(M*9,_*9)*.4));b=Ui(b,f,k(I-.004,I+.018,w)*k(.3,.26,_)*k(.085,.06,y)),b=Ui(b,[.72,.4,.09],Math.exp(-(((w-I)/.01)**2))*k(.02,.045,y)*k(-.06,0,_)*k(.3,.27,_));let S=k(0,-.045,y+R*.012);b=Ui(b,d,S),b=Ui(b,[.3,.16,.06],S*k(.25,.5,Lt(M*26,_*26))*.5);let T=-.006+.02*k(.42,.27,_),E=Math.exp(-(((y-T-.036+.05*k(.32,.2,_))/.02)**2))*k(.17,.21,_)*k(.47,.44,_)*k(.06,.085,w+k(.38,.45,_)*.05);return b=Ui(b,u,E*.92),b=Ui(b,[.74,.6,.33],Math.exp(-(((y-T-.011)/.008)**2))*k(.2,.25,_)),b=Ui(b,u,Math.exp(-(((y-T)/.0045)**2))*k(.25,.3,_)),Math.hypot(w-.132,y-.016,_-.262)<.019&&(b=[.33,.13,.035]),Math.hypot(w-.03,y-.042,_-.478)<.009&&(b=[.015,.006,.003]),b};a.add(Ch(h,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(M,y,_)=>{let w=k(0,-.05,y)*k(.16,.25,_)*k(.46,.38,_)*k(.13,.06,Math.abs(M));return w>.01?[0,1,w]:null}}),tn(M=>a.add(Ih(.0405,[.0985,.0735,.354],M,1.02,.22),2,1));let m=(M,y,_,w,R)=>Ui(Ui(l,c,.5+.5*Lt(_*30,M*40)),d,k(-.1,-.75,R)),g=()=>[.6,.3,.07],p=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];a.add(yi(df,[.056,.072,.066,.034],.9,12),[3,10],2,{color:m}),a.add(yi(ff,[.032,.05,.043,.021],.92,11),[4,11],2,{color:m}),a.add(yi(pf,[.021,.0185,.017],.85),[5,12],2,{color:m});for(let M of Mr(p,.0082,.74,1.15))a.add(M,[6,13],3,{color:g});a.add(yi(mf,[.036,.038,.025],1,10),[7,14],2,{color:m}),a.add(yi(gf,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:m});for(let M of Mr(v,.0085,0,1.3))a.add(M,[9,16],3,{color:g});return a.done()}var S1=()=>de(new ue({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...ha,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),Pc=.115,Dc=.125,zc=.085,Lc=.1,lf={chest:[0,.185,-.02],head:[0,.2,.2]};function E1(){let a=new yr,t=Ue([0,.185,-.19],[.128,.137,.205],.05),e=Ue([0,.172,.06],[.1,.108,.19],-.05),i=qn([0,.185,.12],[0,.2,.26],.085,.07),n=Ue([0,.206,.285],[.073,.07,.11],.12),s=qn([0,.194,.33],[0,.172,.452],.05,.0225),r=tn(p=>Ue([p*.034,.172,.345],[.036,.034,.06])),o=tn(p=>Ue([p*.045,.232,.305],[.024,.02,.035])),h=Ue([0,.215,-.09],[.095,.098,.2]),l=(p,v,M)=>{let y=Ee(t(p,v,M),e(p,v,M),.1);y=Ee(y,h(p,v,M),.06),y=Ee(y,i(p,v,M),.05),y=Ee(y,n(p,v,M),.04),y=Ee(y,s(p,v,M),.035);for(let _ of r)y=Ee(y,_(p,v,M),.02);for(let _ of o)y=Ee(y,_(p,v,M),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*k(.36,.4,M),y+Lt(p*30,M*24+v*26)*.0022},c=(p,v,M,y)=>{let _=Lt(p*34,M*22+v*30),w=k(.08,0,Math.abs(p))*k(.24,.3,v);return Ui(Ui([.27,.148,.068],[.12,.06,.027],nt(w*.75+.22+_*.3)),[.52,.42,.3],y)},u=(p,v,M)=>M>.462&&v>.158?[.85,.34,.29]:M>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(p)-.052,v-.222,M-.33)<.021?[.03,.014,.008]:c(p,v,M,Math.max(k(.13,.075,v),k(.17,.15,v)*k(.28,.34,M))),d=(p,v,M)=>M>.452?0:Y(.031,.0075,k(.13,.37,M))*(1-.3*k(.12,.07,v))*(Math.hypot(Math.abs(p)-.054,v-.222,M-.332)<.025?0:1),f=(p,v,M)=>M<.1?[0,1,k(-.14,.06,M)]:[1,2,k(.12,.25,M)];a.add(Ch(l,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:f,fur:d,layers:9}),tn(p=>a.add(Ih(.0225,[.0545,.224,.332],p,1.15,.2),2,1)),tn(p=>{let v=[],M=[],y=[],_=[];for(let b of[1,-1]){let S=v.length/3;for(let T=0;T<=8;T++)for(let E=0;E<14;E++){let D=T/8,z=E/14*ct,A=Math.cos(z)*D*.043,P=Math.sin(z)*D*.053+.042,L=.03*D*D*(1+.3*Math.cos(z));if(v.push(A,P,L+b*.0015),M.push(-Math.cos(z)*D*.9*b,-Math.sin(z)*D*.9*b,b),_.push(...Ui([.4,.165,.125],[.17,.082,.05],(b<0?.75:0)+.25*k(.75,1,D))),T<8){let U=S+T*14+E,V=S+T*14+(E+1)%14;b>0?y.push(U,U+14,V,V,U+14,V+14):y.push(U,V,U+14,V,V+14,U+14)}}}let I=new Ht;I.setAttribute("position",new wt(v,3)),I.setAttribute("normal",new wt(M,3)),I.setAttribute("color",new wt(_,3)),I.setIndex(y),I.normalizeNormals(),I.rotateX(-.32),I.rotateZ(-p*.42),I.rotateY(p*.72),I.translate(p*.046,.245,.232),a.add(I,3,2)}),tn(p=>{for(let v=0;v<9;v++){let M=v%3,y=.1+.05*(v*7%5)/4,_=.55+v%4*.24,w=(M-1)*.3,R=[],I=[],b=[];for(let T=0;T<=6;T++){let E=T/6,D=y*E,z=p*(.022+Math.sin(_)*D),A=.176+M*.008+Math.sin(w)*D-E*E*.022,P=.43-M*.008-v*.002+Math.cos(_)*D*.5-E*E*.03,L=Y(.0014,4e-4,E);if(R.push(z,A+L,P,z,A-L,P),I.push(0,1,0,0,1,0),T<6){let U=T*2;b.push(U,U+1,U+2,U+1,U+3,U+2,U,U+2,U+1,U+1,U+2,U+3)}}let S=new Ht;S.setAttribute("position",new wt(R,3)),S.setAttribute("normal",new wt(I,3)),S.setIndex(b),a.add(S,2,3,{color:()=>[.5,.44,.36]})}});let x=(p,v,M,y,_)=>c(p+.3,.19,M,k(-.1,-.8,_)*.6),m=(p,v)=>(M,y,_)=>v*k(p*1.12,p*.55,_),g=()=>[.47,.215,.165];a.add(yi(Pc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:m(Pc*1.4,.022),layers:6}),a.add(yi(Dc,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:m(Dc,.011),layers:4}),a.add(yi(zc,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:m(zc*1.4,.016),layers:5}),a.add(yi(Lc,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:m(Lc,.009),layers:4}),a.add(yi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:g});for(let p of Mr([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))p.translate(0,-.001,.066),a.add(p,[6,12],2,{color:g});a.add(yi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:g});for(let p of Mr([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))p.translate(0,-.001,.02),a.add(p,[9,15],2,{color:g});return a.done()}var T1=()=>de(new ue({vertexColors:!0,roughness:.8}),{tag:"rat",...ha,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),A1=()=>de(new ue({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:uf.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),Ic={},ws=()=>new G,Vi=ws(),vr=ws(),bs=ws(),xf=new G(0,1,0),Qi=ws(),vf=ws(),R1=a=>Ic[a]||(Ic[a]=a==="frog"?{g:w1(),m:S1(),bones:17}:{g:E1(),m:T1(),bones:16,tail:A1()}),Th=class{constructor(t){let e=this.kit=R1(t);this.root=new Ae,this.bones=Array.from({length:e.bones},()=>{let r=new Nn;return r.matrixAutoUpdate=!1,this.root.add(r),r});let i=this.mesh=new hs(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new oi(new G(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=r=>e.g.setDrawRange(0,n[r]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(r,o,h)=>{let l=i.matrixWorld.elements,c=Math.hypot(h.position.x-l[12],h.position.y-l[13],h.position.z-l[14])*Math.tan((h.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new ls(this.bones,this.bones.map(()=>new Wt)),i.bind(this.skeleton,new Wt)}lay(t,e,i,n=xf){bs.subVectors(i,e).normalize(),Vi.crossVectors(n,bs),Vi.lengthSq()<1e-6&&Vi.set(1,0,0),Vi.normalize(),vr.crossVectors(bs,Vi),this.bones[t].matrix.makeBasis(Vi,vr,bs).setPosition(e)}reach(t,e,i,n,s,r,o=vf){Qi.subVectors(i,e);let h=Qi.length(),l=(n+s)*.995;h>l&&(i.copy(e).addScaledVector(Qi,l/h),h=l),Qi.normalize();let c=nt((n*n+h*h-s*s)/(2*n*h),-1,1),u=Vi.copy(r).addScaledVector(Qi,-r.dot(Qi)).normalize();o.copy(e).addScaledVector(Qi,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},cf={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},Ah=class extends Th{constructor(){super("frog"),this.m=new Wt,this.j=Array.from({length:6},ws)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:r=0}){let o=t==null?0:k(0,.13,t)*(1-k(.62,.97,t)),h=t==null?0:k(.42,.75,t),l=t==null?0:k(0,.15,t)*(1-k(.9,1,t)),c=Y(.47-e*.2,.08,o),u=Y(.122-e*.03,.16,o),d=this.m.makeRotationX(-c);d.setPosition(0,u,-.17);let[f,x,m,g,p,v]=this.j,M=new Wt().makeRotationY(s);this.bones[0].matrix.copy(d).multiply(M),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let _=y>0?3:10,w=(I,b)=>{let S=cf.sit[I],T=cf.out[I];return b.set(y*Y(S[0],T[0],o),Y(S[1],T[1],o)-(o?0:u-.122),Y(S[2],T[2],o))};f.set(y*.062,-.012,0).applyMatrix4(d);let R=(I,b,S,T)=>{w(b,I),I.x+=y*.062,I.y+=Y(.122,u,o),I.z-=.17,Qi.subVectors(I,S).normalize(),I.copy(S).addScaledVector(Qi,T)};R(x,0,f,df),R(m,1,x,ff),o||(m.y=Math.max(m.y,.03)),R(g,2,m,pf),o||(g.y=.014),R(p,3,g,.2),o||(p.y=.01),this.lay(_,f,x),this.lay(_+1,x,m),this.lay(_+2,m,g),this.lay(_+3,g,p),f.set(y*.098,-.045,.225).applyMatrix4(d),x.set(y*(.168+.01*r*y),.018,.125),m.set(f.x+y*.035,f.y-.075,f.z-.17),g.set(f.x+y*.03,f.y-.13,f.z+.16),m.lerp(g,h),x.lerp(m,l),v.set(y*.75,.1,-.8),this.reach(_+4,f,x,mf,gf,v),p.copy(x),p.x+=y*.03,p.z+=.1,l&&(Qi.subVectors(x,vf).normalize(),p.lerp(m.copy(x).addScaledVector(Qi,.1),l)),this.lay(_+6,x,p)}}},xr=22,Tn=7,Rh=class extends Th{constructor(){super("rat"),this.j=Array.from({length:5},ws),this.hip=new Wt,this.chest=new Wt,this.head=new Wt,this.t=new Wt,this.e=new Ri;let t=new Ht,e=[],i=[];for(let n=0;n<xr;n++)for(let s=0;s<=Tn;s++)if(i.push(s/Tn,n/(xr-1)),n<xr-1&&s<Tn){let r=n*(Tn+1)+s,o=r+Tn+1;e.push(r,o,r+1,r+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new ie(new Float32Array(xr*(Tn+1)*3),3));t.setAttribute("aRing",new wt(i,2)),t.setIndex(e),this.tail=new Qt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,r){return t.makeRotationFromEuler(this.e.set(n,s,r,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:r,lookY:o,sniff:h,turn:l,breath:c}){let u=Math.sin(e)*n,d=this.t.identity().clone(),f=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,d.makeTranslation(0,f-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,lf.chest,-s*.42-u*.3+c,l*.5,0),this.about(this.head,this.chest,lf.head,s*.72+u*.16+h+r*.4,o+l*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,m,g,p,v]=this.j,M=I=>{let b=(I/ct%1+1)%1;return b<.5?[Y(.095,-.095,b*2),0,0]:[Y(-.095,.095,k(0,1,b*2-1)),Math.sin((b*2-1)*Math.PI)*Y(.035,.06,n),1]};for(let I of[1,-1]){let b=I>0?4:10,S=I>0?0:1,T=M(e+Y(S*Math.PI,S*.5,n)),E=M(e+Y((1-S)*Math.PI,2.7+S*.8,n));x.set(I*.078,.165,-.2).applyMatrix4(this.hip),m.set(I*.088,.034+T[1]*i,-.235+T[0]*i+s*.05),T[2]&&(m.y+=.02*i),v.set(I*.25,.25,1),this.reach(b,x,m,Pc,Dc,v),g.set(m.x+I*.012,.009+T[1]*i*.9,m.z+.1),T[2]&&(g.y-=T[1]*i*.5),this.lay(b+2,m,g),x.set(I*.062,.15,.115).applyMatrix4(this.chest),m.set(I*.06,.022+E[1]*i,.155+E[0]*i),p.set(I*.035,x.y-.055,x.z+.105),m.lerp(p,k(.12,.5,s)),r>.01&&(p.set(I*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+I*.5),.425).applyMatrix4(this.head),m.lerp(p,r)),v.set(I*.3,-.1,-1),this.reach(b+3,x,m,zc,Lc,v),g.set(m.x,m.y-.015-.04*s,m.z+.05*(1-r*.6)),E[2]&&(g.y-=.035*i),this.lay(b+5,m,g)}let y=this.tail.geometry.attributes.position,_=this.tail.geometry.attributes.normal,w=m.set(0,.15,-.375).applyMatrix4(this.hip),R=(I,b)=>b.set(w.x+(Math.sin(I*5.2-t*1.3-e*.35)*.09*I-l*.5*I*I),Y(w.y,.022+.05*n*Math.sin(I*6-e),k(0,.34,I)),w.z-I*.74);for(let I=0;I<xr;I++){let b=I/(xr-1),S=Y(.0215,.0045,b**.8);R(b,g),R(Math.min(1,b+.03),p),R(Math.max(0,b-.03),x),bs.subVectors(p,x).normalize(),Vi.crossVectors(xf,bs).normalize(),vr.crossVectors(bs,Vi);for(let T=0;T<=Tn;T++){let E=T/Tn*ct,D=Math.cos(E),z=Math.sin(E),A=I*(Tn+1)+T;_.setXYZ(A,Vi.x*D+vr.x*z,Vi.y*D+vr.y*z,Vi.z*D+vr.z*z),y.setXYZ(A,g.x+_.getX(A)*S,g.y+_.getY(A)*S,g.z+_.getZ(A)*S)}}y.needsUpdate=_.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var re=1.8,ca=9,ri=[2.24,1.18,.72,0,-.72,...Array.from({length:ca},(a,t)=>-.72-.275*(t+1))],si=ri.length,_r=si-1,Nc=si,yf=si+12,ua=.22,$e=[0,-.075,1.2],Gi=re/1.12,Yn=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],C1=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],I1=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],Ci=(a,t,e)=>{let i=0;for(;i<a.length-2&&t>a[i+1][0];)i++;let n=a[i],s=a[i+1],r=k(n[0],s[0],t)*.5+nt((t-n[0])/(s[0]-n[0]))*.5;return e.w=Y(n[1],s[1],r),e.t=Y(n[2],s[2],r),e.b=Y(n[3],s[3],r),e},Mf=a=>.013*Math.sin((a-1.5)*13.5)*k(1.36,1.5,a)*k(2.2,2.08,a),wf=(a,t)=>{let e=[],i=a[0][0],n=a.at(-1)[0],s=Math.ceil((n-i)/.035);for(let r=0;r<=s;r++){let o=Y(i,n,r/s),h=Ci(a,o,{});t?h.t+=Mf(o):h.b+=Mf(o),e.push([o,h.w,h.t,h.b])}return e},Oc=(a,t)=>{let e={},i=a[0][0],n=a.at(-1)[0];return(s,r,o)=>{Ci(a,nt(o,i,n),e);let h=(e.t-e.b)/2,l=((Math.abs(s)/e.w)**t+(Math.abs(r-(e.t+e.b)/2)/h)**t)**(1/t),c=(l-1)*Math.min(e.w,h),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},Dh=wf(C1,0),zh=wf(I1,1),P1=Oc(Yn,2.25),Hc=Oc(Dh,2.7),Vc=Oc(zh,2.5),Lh=Math.cos(ua),Uh=Math.sin(ua),Gc=(a,t)=>{let e=a-$e[1],i=t-$e[2];return[Lh*e+Uh*i+$e[1],-Uh*e+Lh*i+$e[2]]},_f=(a,t)=>{let e=a-$e[1],i=t-$e[2];return[Lh*e-Uh*i+$e[1],Uh*e+Lh*i+$e[2]]},D1=Ue([.128,.172,1.455],[.07,.058,.104]),z1=Ue([.128,.168,1.26],[.052,.036,.16]),L1=qn([.118,.176,1.53],[.07,.092,1.86],.026,.012),U1=Ue([.046,.074,2.12],[.05,.036,.062]),F1=Ue([.198,-.11,1.225],[.092,.12,.2]),N1=Ue([.1,-.115,1.19],[.125,.15,.135]),k1=Ue([.31,-.07,.52],[.13,.16,.2]),B1=Ue([.245,-.05,-.6],[.15,.185,.27]);function Ve(a,t,e){let i=Math.abs(a),n=P1(a,t,e);if(e<1&&(e>.1?n=Ee(n,k1(i,t,e),.09):e<-.1&&e>-1.2&&(n=Ee(n,B1(i,t,e),.09)),e<.85))return n;let s=Ee(Hc(a,t,e),D1(i,t,e),.03);s=Ee(s,z1(i,t,e),.035),s=Ee(s,L1(i,t,e),.03),s=Ee(s,U1(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*k(1.18,1.23,e)*k(1.4,1.35,e)*k(.12,.17,i);let[r,o]=Gc(t,e),h=Ee(Vc(a,r,o),F1(i,r,o),.04),l=k(1.42,1.2,e);return s=Ee(Ee(s,h,.012+.05*l),N1(i,t,e),.05),Ee(n,s,.09)}var Fe={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},Be=(a,t,e)=>[Y(a[0],t[0],e),Y(a[1],t[1],e),Y(a[2],t[2],e)];function la(a,t,e){let i=Math.abs(a),n=Ci(Yn,nt(e,-3.2,1.2),{}),s=Lt(a*7+3,e*7+t*6),r=Lt(a*19,e*19+t*15),o=Be(Fe.back,Fe.flank,k(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),h=e<.9?k(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+Lt(e*3,i*5)*1.1)+s*.35)*k(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=Be(o,Fe.dark,nt(h*.72+k(.35,.6,r)*.32)),e<1.12)return Be(o,Fe.belly,k(-.42,-.82,t/Math.max(.03,-n.b)+r*.12)*(.55+.45*k(-2.6,-1,e)));let[l,c]=Gc(t,e),u=Vc(a,l,c)<Hc(a,t,e);o=Be(Be(Fe.back,Fe.flank,.35+.3*Lt(a*26,e*20+t*24)),Fe.dark,.18+.34*k(.05,.5,Lt(a*34+9,e*22+t*30)));let d=Ci(u?zh:Dh,nt(u?c:e,1.1,2.2),{});u&&(o=Be(o,Fe.belly,k(d.b+.03,d.b+.002,l+r*.01)*.62));let f=u?d.t-l:t-d.b;return e>1.2&&(o=Be(o,Be(Fe.throat,Fe.gum,k(1.33,1.6,e)),k(.034,.014,Math.abs(f))*k(d.w*.84,d.w*.76,i)*(u?1:k(2.2,2.14,e)))),i>.1&&(o=Be(o,Fe.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*k(1.18,1.23,e)*k(1.4,1.35,e))),o}var bf=a=>{for(let t=1;t<si-1;t++){let e=t<4?.15:.13;if(a>ri[t]+e)return[t-1,0,0];if(a>ri[t]-e)return[t-1,t,k(ri[t]+e,ri[t]-e,a)]}return[si-2,0,0]};function*O1(a){let t=new yr,e=A=>Y(Y(.34,1,k(-7.2,-3.1,A)),.5,k(.55,1.5,A)),i=[],n=0;for(let A=0;A<5;A+=.01)i.push([A,n]),n+=e(A)*.01;n=0;for(let A=0;A>-9;A-=.01)A&&i.unshift([A,n]),n-=e(A)*.01;let s=A=>{let P=nt((A-i[0][0])/.01,0,i.length-1.001),L=P|0;return Y(i[L][1],i[L+1][1],P-L)},r=A=>i.find(P=>P[1]>A)[0],h=yield*Uc((A,P,L)=>{let U=e(L);return Ve(A*U,P*U,s(L))/U},(A,P,L)=>{let U=e(L);return la(A*U,P*U,s(L))},[-.66,-.86,r(-3.3)],[.66,.52,r(2.32)],.05),l=h.attributes.position,c=h.attributes.normal,u=new G,d=[];for(let A=0;A<l.count;A++){A&255||(yield);let P=l.getZ(A),L=e(P),U=l.getX(A)*L,V=l.getY(A)*L,q=s(P),Q=.008;l.setXYZ(A,U,V,q),u.set(Ve(U+Q,V,q)-Ve(U-Q,V,q),Ve(U,V+Q,q)-Ve(U,V-Q,q),Ve(U,V,q+Q)-Ve(U,V,q-Q)).normalize(),c.setXYZ(A,u.x,u.y,u.z)}let f=(A,P,L)=>{if(L<1.12)return 0;let[U,V]=Gc(P,L);return Vc(A,U,V)<Hc(A,P,L)+.01*k(1.3,1.2,L)?k(1.13,1.3,L):0};yield,t.add(h,0,0,{weigh:(A,P,L)=>{let U=f(A,P,L);return U?[0,_r,U]:bf(L)}});let x=(A,P,L,U,V,q,Q,it)=>{let lt=[],O=[],W=a?10:8,H=(j,at,ft)=>lt.push(A+(j*Math.cos(Q)+at*Math.sin(Q)),P+(at*Math.cos(Q)-j*Math.sin(Q)),L+ft);for(let[j,at,ft]of[[0,1,-.35],[1,.78,.42]])for(let N=0;N<W;N++){let Mt=N/W*ct,bt=ee=>Math.sign(ee)*Math.abs(ee)**(it>.4?1:.62),St=bt(Math.cos(Mt)),mt=bt(Math.sin(Mt));H(St*U*at,q*ft*(j?1-.35*Math.abs(St):1),mt*V*at-(j?q*it*.5:0))}H(0,q*.86,V*.42-q*it*.55),H(0,q,-V*.3-q*it*.8);for(let j=0;j<W;j++){let at=(j+1)%W;O.push(j,j+W,at,at,j+W,at+W);let ft=Math.sin((j+.5)/W*ct)>0?2*W:2*W+1;O.push(j+W,ft,at+W)}O.push(W,2*W+1,2*W,W+W/2,2*W,2*W+1);let Z=new Ht;Z.setAttribute("position",new wt(lt,3)),Z.setIndex(O),Z.computeVertexNormals();let tt=bf(L),st=.85+.3*Math.random();t.add(Z,0,4,{color:(j,at,ft)=>{let N=nt(((at-P)*Math.cos(Q)+(j-A)*Math.sin(Q))/q);return Be(Be(la(j,P,L),Fe.dark,.3),Fe.horn,N*N*N*.4).map(Mt=>Mt*st)},weigh:()=>tt[2]?tt:[tt[0],tt[0],0]})},m=(A,P)=>{let L=.4;for(let U=0;U<40&&Ve(A,L,P)>0;U++)L-=.012;return L},g=(A,P)=>Math.atan(-(m(A+.02,P)-m(A-.02,P))/.04);for(let A of[1,-1]){yield;for(let[P,L,U]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(A*P,m(P,L),L,U,.05,.034,g(A*P,L),.3);for(let P=0;P<14;P++){yield;let L=.66-P*.1,U=Ci(Yn,L,{}),V=U.w/.465;for(let q=0;q<4;q++){if(q===3&&(P<2||P>9))continue;let Q=A*(.052+q*.104)*V;x(Q,m(Q,L),L,.05*V,.05,.04-q*.004,g(Q,L),.25)}}for(let P=0;P<11;P++){yield;let L=-.76-P*.092,U=Ci(Yn,L,{}),V=A*Y(.125,.022,k(-.7,-1.7,L));if(x(V,m(V,L),L,.03,.052,Y(.05,.135,P/10),g(V,L)*.6,.5),P<7){let q=A*U.w*.3*(1-P*.1);P<4&&x(q*.55,m(q*.55,L),L,.03,.05,.024,0,.3)}}}for(let A=0;A<16;A++){let P=-1.79-A*.089;x(0,m(0,P),P,.017+.012*k(-3,-1.7,P),.054,.15*k(-3.6,-2.2,P)+.012,0,.55)}let p=(A,P,L,U=9)=>{let V=[],q=[];for(let lt=0;lt<=6;lt++){let O=lt/6,W=P*Math.sqrt(1-O)*(1-.18*O)*(lt===6?0:1);for(let H=0;H<=U;H++){let Z=H/U*ct;V.push(Math.cos(Z)*W,A*O,Math.sin(Z)*W+L*A*O*O)}}for(let lt=0;lt<6;lt++)for(let O=0;O<U;O++){let W=lt*(U+1)+O,H=W+U+1;q.push(W,H,W+1,W+1,H,H+1)}let it=new Ht;return it.setAttribute("position",new wt(V,3)),it.setIndex(q),it.computeVertexNormals(),it},v=A=>{let P=A?zh:Dh,L=2.105,U=1.33,V=L-U,q=A?.085:.125,Q=.82,it=A?2.5:2.7,lt=1-(1-Q**it)**(1/it),O=Ci(P,L,{}).w*Q,W=V+.2;return H=>{let Z=H*W,tt={},st,j;if(Z<V)j=U+Z,st=Ci(P,j,tt).w*Q;else{let ft=(Z-V)/.2*Math.PI/2;st=O*Math.cos(ft),j=L+q*Math.sin(ft)}Ci(P,j,tt);let at=lt*(tt.t-tt.b)/2+(A?.001:.003);return[st,A?tt.t-at:tt.b+at,j]}},M=(A,P)=>{for(let L=0;L<4;L++){let[U,V,q]=A,Q=Ve(U,V,q),it=.006,lt=Ve(U+it,V,q)-Ve(U-it,V,q),O=Ve(U,V+it,q)-Ve(U,V-it,q),W=Ve(U,V,q+it)-Ve(U,V,q-it),H=Math.hypot(lt,O,W)||1,Z=nt(P-Q,-.02,.02)/H;A=[U+lt*Z,V+O*Z,q+W*Z]}return A},y=(A,[P,L,U])=>{if(!A)return[P,L,U];let[V,q]=_f(L,U);return[P,V,q]},_=17,w=(A,P)=>(A+(P?.98:.55))/(_+.1),R=(A,P)=>P?[12,13].includes(A)?1.08:[4,5].includes(A)?1.2:.72+.26*Math.abs(Math.sin(A*2.7)):[3,4].includes(A)?1.3:[8,9].includes(A)?1.6:A===13?1.35:.74+.28*Math.abs(Math.sin(A*2.3));for(let A of[!1,!0]){yield;let P=v(A),L=70,U=6,V=[],q=[],Q=[];for(let st=0;st<=2*L;st++){st&3||(yield);let j=st<=L?st/L:2-st/L,at=st<=L?1:-1,[ft,N,Mt]=P(j),[bt,,St]=P(Math.min(1,j+.004)),[mt,,ee]=P(Math.max(0,j-.004)),Tt=St-ee,Vt=mt-bt,le=Math.hypot(Tt,Vt)||1;Tt/=le,Vt/=le;let jt=0;for(let C=0;C<_;C++)jt=Math.max(jt,Math.exp(-(((j-w(C,A))/.017)**2))*R(C,A));let B=k(-.02,.1,j);for(let C=0;C<=U;C++){let $=C/U*ct,et=Math.cos($)*.017,ut=Math.sin($)*.021,rt=k(-.15,-.8,Math.cos($)),zt=M(y(A,[at*(ft+Tt*et),N+ut,Mt+Vt*et]),-.004+(.012+.005*jt)*B*k(-.35,.75,Math.cos($-(A?.6:-.6))));V.push(...zt),Q.push(...Be(Be(la(...zt),Be(Fe.flank,Fe.dark,.4),.6),Fe.gum,rt))}}for(let st=0;st<2*L;st++)for(let j=0;j<U;j++){let at=st*(U+1)+j,ft=at+U+1;q.push(...A?[at,at+1,ft,at+1,ft+1,ft]:[at,at+1,ft,at+1,ft+1,ft])}let it=new Ht;it.setAttribute("position",new wt(V,3)),it.setAttribute("color",new wt(Q,3)),it.setIndex(q),it.computeVertexNormals();{let st=it.attributes.normal,j=new G,at=new G,ft=.01;for(let N=0;N<st.count;N++){let[Mt,bt,St]=[V[N*3],V[N*3+1],V[N*3+2]];j.set(Ve(Mt+ft,bt,St)-Ve(Mt-ft,bt,St),Ve(Mt,bt+ft,St)-Ve(Mt,bt-ft,St),Ve(Mt,bt,St+ft)-Ve(Mt,bt,St-ft)).normalize(),at.fromBufferAttribute(st,N),j.addScaledVector(at,.7*nt(j.dot(at)*2)).normalize(),st.setXYZ(N,j.x,j.y,j.z)}}t.add(it,A?_r:0,0);for(let st of[1,-1])for(let j=0;j<_;j++){let at=w(j,A);if(at>.985)continue;let[ft,N,Mt]=P(at),[bt,,St]=P(Math.min(1,at+.01)),mt=St-Mt,ee=ft-bt,Tt=Math.atan2(st*mt,ee),Vt=R(j,A),le=.047*Vt+.01,jt=p(le,.0118*Math.sqrt(Vt),A?.1:-.16);A?jt.rotateX(-.06):(jt.rotateX(Math.PI),jt.rotateX(-.2)),jt.rotateY(Tt),jt.translate(st*ft,N+(A?.002:-.002),Mt),A&&(jt.translate(0,-$e[1],-$e[2]),jt.rotateX(ua),jt.translate(...$e));let[B,C,$]=y(A,[st*ft,N,Mt]);t.add(jt,A?_r:0,3,{color:(et,ut,rt)=>Be([.3,.17,.055],[.7,.6,.38],k(.012,.04,Math.hypot(et-B,ut-C,rt-$)))})}let lt=12,O=22,W=[],H=[],Z=[];for(let st=0;st<=O;st++)for(let j=0;j<=lt;j++){let at=j/lt*2-1,ft=Y(1.27,A?2.165:2.205,st/O),N=Ci(A?zh:Dh,ft,{}).w*.82*Math.sqrt(1-.75*k(2.08,2.24,ft)),Mt=at*N,bt=A?_f(-.03,ft)[1]:ft,St=$e[1]+.02-Math.tan(ua/2)*(bt-$e[2]);for(let jt=0;jt<90&&Ve(Mt,St,bt)>-.001;jt++)St+=A?-.004:.004;let mt=Math.abs(at),ee=A?k(.7,.48,mt+.5*k(1.8,1.98,ft))*k(1.24,1.42,ft):0,Tt=A?0:.003*Math.sin(ft*95+mt*2.5)*k(.8,.4,mt),Vt=A?ee*(.03-.01*mt*mt-.007*Math.exp(-((at/.07)**2))):0;W.push(Mt,St+(A?.005+Vt:-.005+Tt),bt);let le=A?Be(Fe.gum,Fe.tongue,ee):Be(Fe.gum,[.5,.23,.13],k(.5,.1,mt));le=Be(le,[.36,.12,.07],A?.75*Math.exp(-(((mt+.5*k(1.8,1.98,ft)-.62)/.07)**2))*k(1.3,1.45,ft):.5*k(.4,1,Math.sin(ft*95+mt*2.5))*k(.8,.4,mt)),H.push(...Be(Fe.throat,le,k(1.33,1.64,ft)))}for(let st=0;st<O;st++)for(let j=0;j<lt;j++){let at=st*(lt+1)+j,ft=at+lt+1;Z.push(...A?[at,ft,at+1,at+1,ft,ft+1]:[at,at+1,ft,at+1,ft+1,ft])}let tt=new Ht;tt.setAttribute("position",new wt(W,3)),tt.setAttribute("color",new wt(H,3)),tt.setIndex(Z),tt.computeVertexNormals(),t.add(tt,0,6,{weigh:(st,j,at)=>A?[0,_r,k(1.13,1.3,at)]:null})}let I=[.158,.184,1.47],b=.043;for(let A of[1,-1]){yield,t.add(Ih(b,I,A,1.16,.12),0,1);let P=[],L=[],U=[],V=a?56:24,q=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[tt,st,j]of q)for(let at=0;at<=V;at++){let ft=at/V*ct,N=Math.cos(ft),Mt=Math.sin(ft),bt=1/Math.hypot(N/1.02,Mt/(Mt>0?.46:.56)),St=bt+tt,mt=b*st*(tt?1+.1*Math.max(0,Mt):1);P.push(Math.cos(ft)*Math.sin(St)*mt,Math.sin(ft)*Math.sin(St)*mt,Math.cos(St)*mt),L.push(...Be(la(A*.13,.16+.02*Mt,1.5+.05*N),Fe.dark,j))}for(let tt=0;tt<q.length-1;tt++)for(let st=0;st<V;st++){let j=tt*(V+1)+st,at=j+V+1;U.push(j,at,j+1,j+1,at,at+1)}let Q=new Ht;Q.setAttribute("position",new wt(P,3)),Q.setAttribute("color",new wt(L,3)),Q.setIndex(U),Q.computeVertexNormals(),Q.rotateX(-.12),Q.rotateY(A*1.16),Q.translate(A*I[0],I[1],I[2]),t.add(Q,0,0);let it=M([A*.047,.13,2.112],0),lt=M(it,.02),O=new G(lt[0]-it[0],lt[1]-it[1],lt[2]-it[2]).normalize(),W=new G(Math.sin(A*.55),0,Math.cos(A*.55));W.addScaledVector(O,-W.dot(O)).normalize();let H=new G().crossVectors(O,W),Z=(tt,st,j,at,ft)=>{let N=[],Mt=[],bt=[],St=at?5:16,mt=40;for(let Tt=0;Tt<=St;Tt++)for(let Vt=0;Vt<=mt;Vt++){let le=Vt/mt*ct,jt=Y(tt,st,Tt/St),B=Math.cos(le)*jt*Y(.55,.92,k(.3,1,jt))*.044+A*.006*Math.sin(le)**2*(1-jt),C=Math.sin(le)*jt*.046,$=M([0,1,2].map(et=>it[et]+H.getComponent(et)*B+W.getComponent(et)*C),j(jt));N.push(...$),Mt.push(...ft($,jt))}for(let Tt=0;Tt<St;Tt++)for(let Vt=0;Vt<mt;Vt++){let le=Tt*(mt+1)+Vt,jt=le+mt+1;bt.push(le,le+1,jt,le+1,jt+1,jt)}let ee=new Ht;ee.setAttribute("position",new wt(N,3)),ee.setAttribute("color",new wt(Mt,3)),ee.setIndex(bt),ee.computeVertexNormals(),t.add(ee,0,at)};Z(.3,1,tt=>.0085*k(.3,.46,tt)*k(1,.46,tt)+.0016-.004*k(.86,1,tt),0,(tt,st)=>Be([.006,.005,.003],la(...tt),k(.32,.47,st))),Z(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let S=(A,P,L,U,V)=>Be(Be(Fe.back,Fe.flank,.5+.5*Lt(A*20,L*14)),Fe.belly,k(-.35,-.9,V)*.5),T=(A,P,L)=>{for(let[U,V]of A){let q=p(.066,P*.72,-.3,8);q.rotateX(Math.PI/2+.12),q.translate(0,P*.3,V-.008),q.rotateY(U),t.add(q,L,3,{color:()=>[.03,.025,.018]})}},E=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],D=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[A,P]of[[0,0],[1,0],[2,1],[3,1]]){yield;let L=Nc+A*3,[U,V,q,Q,it,lt]=P?[[.145,.15,.118,.08],[.084,.082,.062,.044],Bc[0],Bc[1],D,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],kc[0],kc[1],E,.019];t.add(yi(q,U,.92,12),L,2,{color:S}),t.add(yi(Q,V,.92,11),L+1,2,{color:S}),t.add(yi(P?.13:.1,P?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),L+2,2.2,{color:S});for(let O of Mr(it,lt,P?1:.3,.9))t.add(O,L+2,2.2,{color:S});T(it,lt,L+2)}yield;let z=t.done();return z.scale(re,re,re),z}var kc=[.29,.27],Bc=[.36,.33],H1=(a,t,e)=>de(new ue({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...ha,uniforms:{uDry:a,uBlink:t,uGore:e},fragmentHead:ha.fragmentHead+`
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
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${re}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15*re).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),Ss,Ph,Xn=()=>new G,Fc=new G(0,1,0),V1=[.27,.235,.12,0,-.02,...Array.from({length:ca},(a,t)=>-.03-.022*t)],G1=ri.map((a,t)=>t?-Ci(Yn,Math.min(a,1.1),{}).b:.13),W1=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],Es=class a{static warm(t,e){if(Ss)return!0;Ph||(Ph=O1(t));let i=performance.now()+e,n;do n=Ph.next();while(!n.done&&performance.now()<i);return n.done&&a.finish(n.value),n.done}static prepare(t){a.warm(t,1e9)}static finish(t){let e={value:0},i={value:0},n={value:0};Ss={g:t,dry:e,blink:i,gore:n,m:H1(e,i,n)},Ph=null}constructor(t,e,i){this.scene=t,this.terrain=e,a.prepare(i),this.dry=Ss.dry,this.blink=Ss.blink,this.gore=Ss.gore,this.lid=3,this.group=new Ae,this.bones=Array.from({length:yf},()=>{let r=new Nn;return r.matrixAutoUpdate=!1,this.group.add(r),r});let n=this.mesh=new hs(Ss.g,Ss.m);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.group.add(n);let s=Array.from({length:yf},(r,o)=>o<si-1?new Wt().makeTranslation(0,0,-ri[o+1]*re):new Wt);s[_r].makeTranslation(-$e[0]*re,-$e[1]*re,-$e[2]*re),this.skeleton=new ls(this.bones,s),n.bind(this.skeleton,new Wt),this.group.visible=!1,t.add(this.group),this.p=ri.map(Xn),this.level=new Float32Array(si).fill(-9),this.tail=new Float32Array(ca),this.yaws=new Float32Array(si),this.lift=new Float32Array(si),this.c=new Float32Array(si*3),this.y=new Float32Array(si),this.r=Float32Array.from(ri,(r,o)=>re*(o?Y(Ci(Yn,Math.min(r,1.1),{}).w,.3,.15):.1)),this.rings=si-1,this.w=Float32Array.from(ri,(r,o)=>re*(o?o<2?.27:Ci(Yn,Math.min(r,1.1),{}).w+.02:.15)),this.h=Float32Array.from(ri,(r,o)=>{let h=Ci(Yn,Math.min(r,1.1),{});return re*(o?o<2?.19:(h.t-h.b)/2+.02:.09)}),this.grip=null,this.press={x:0,y:0,z:0},this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([r,o],h)=>({i:h,side:r,hind:o,z:(o?-.62:.56)*re,out:(o?.6:.58)*re,at:Xn(),from:Xn(),to:Xn(),foot:Xn(),q:1,off:[0,.5,.56,.06][h],len:(o?Bc:kc).map(l=>l*re)})),this.u=Array.from({length:8},Xn),this.m=new Wt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose()}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}maw(t,e){let i=this.gape*.39;return e.set(0,$e[1]*re-Math.sin(i)*t,($e[2]-ri[1])*re+Math.cos(i)*t).applyMatrix4(this.bones[0].matrix)}carry(t,e,i,n){this.x+=t,this.z+=i;let s=Math.min(1,n*4);for(let r=0;r<si;r++){let o=this.p[r];o.x+=t,o.y+=e,o.z+=i,this.level[r]+=e*s,this.c[r*3]=o.x,this.c[r*3+1]=this.y[r]=o.y,this.c[r*3+2]=o.z}for(let r of this.bones){let o=r.matrix.elements;o[12]+=t,o[13]+=e,o[14]+=i}if(this.swim>.9)for(let r of this.legs)r.at.x+=t,r.at.z+=i}floor(t,e,i,n){let s=this.terrain,r=Math.sin(i),o=Math.cos(i),h=s.height(t-r*n,e+o*n),l=s.height(t+r*n,e-o*n),c=s.height(t,e);return this.leaning=(l-h)/(2*n),Math.max(c,(h+l)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t.z+i;return e.set(this.x+s*r-n*t.out*-t.side,0,this.z+n*r+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*re,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=qt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,r=Math.sin(this.cycle*ct)*k(.05,.5,n)*(1-s);this.flex=Et(this.flex,nt(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,h=s*(.045+.13*k(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-r*.11,o[2]=this.yaw+this.flex*.6+r*.11;let l=this.shake*Math.sin(i*24)*.3;o[1]=o[2]+this.look*.45-r*.1+l*.4-h*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-r*.06+l*.6;let c=o[3];for(let v=0;v<ca;v++){let M=n/(.275*re)*.8+1.5+s*1.2;this.tail[v]+=qt(c-this.tail[v])*(1-Math.exp(-M*t)),this.tail[v]=qt(c+nt(qt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>h*(v+1)*.42*Math.sin(this.wave-v*.52)+r*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<ca;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=nt((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<si;v++){let M=1.6+n/(.3*re);this.level[v]=Y(this.level[v],this.level[v-1],1-Math.exp(-M*t))}let d=this.goal>_t-.75*Gi?1:0;this.rise=Et(this.rise??d,d,2.5,t);let f=0,x=0;this.sway=Et(this.sway||0,this.stand,4,t);let m=(v,M)=>{let y=e[v],_=(v<5?.26:.1)*re,w=this.floor(y.x,y.z,M,_),R=w+(G1[v]-(v>1&&v<6?.022:0)+W1[v]*.2*this.sway+(v?0:.03+.1*this.nod))*re;(v===2||v===3||v===4)&&(f+=nt(this.leaning,-.5,.5)/3);let I=this.level[v]+V1[v]*re*this.rise+.012*Math.sin(i*1.15+v*.35)*s,b=R-I,S=.1*Gi;return v===3&&(x=I-R),y.y=b>S?R:b<-S?I:I+(b+S)**2/(4*S),y},g=this.x,p=this.z;e[3].set(g,0,p),m(3,this.yaw);for(let v=2;v>=0;v--){let M=(ri[v]-ri[v+1])*re,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*M,0,e[v+1].z+Math.sin(y)*M),m(v,y);let _=e[v].y-e[v+1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v+1].x+Math.cos(y)*w,e[v].z=e[v+1].z+Math.sin(y)*w}for(let v=4;v<si;v++){let M=(ri[v-1]-ri[v])*re,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*M,0,e[v-1].z-Math.sin(y)*M),m(v,y);let _=e[v].y-e[v-1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v-1].x-Math.cos(y)*w,e[v].z=e[v-1].z-Math.sin(y)*w}for(let v=0;v<3;v++)for(let M=1;M<si-1;M++){let y=(e[M-1].y+e[M+1].y)/2,_=(M<5?.035:.06)*Gi;if(e[M].y<y-_)e[M].y=y-_;else if(e[M].y>y+_){let w=(e[M].y-y-_)*.5;e[M-1].y+=w,e[M+1].y+=w}}this.swim=Et(this.swim,k(.03*Gi,.3*Gi,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=Et(this.roll,nt(f,-.35,.35)*(1-this.swim),6,t),this.dry.value=Et(this.dry.value,e[3].y>_t+.15?1:0,e[3].y>_t+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,r,o]=this.u;return o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),r.crossVectors(o,s),t.makeBasis(s,r,o)}lay(t){let e=this.p,i=this.u[4];for(let o=0;o<si-1;o++){let h=-this.yaws[o],l=this.roll*(o===2||o===3?1:o===1||o===4?.6:o>4?Math.max(0,.5-(o-4)*.12):.15);i.set(Math.sin(h)*l*-1,1,Math.cos(h)*l*-1).normalize(),this.frame(this.bones[o].matrix,e[o+1],e[o],i).setPosition(e[o+1])}let n=this.m,s=this.bones[0].matrix;s.multiply(n.makeRotationX(-this.gape*.3)),this.bones[_r].matrix.copy(s).multiply(n.makeTranslation(0,$e[1]*re,($e[2]-ri[1])*re)).multiply(n.makeRotationX(Y(-ua,.26,this.gape))),this.walk(t);let r=1+.014*Math.sin(this.t*1.15);for(let o of[2,3])this.bones[o].matrix.scale(i.set(r,1+(r-1)*.6,1));for(let o=0;o<si;o++)this.c[o*3]=e[o].x,this.c[o*3+1]=this.y[o]=e[o].y,this.c[o*3+2]=e[o].z}walk(t){let e=this.terrain,i=.64,n=.8*re,s=this.speed<0?-1:1,r=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,h=this.swim;this.cycle+=r*t/n;let[l,c,u,d,f]=this.u,x=Math.cos(this.yaw),m=Math.sin(this.yaw),g=this.legs.reduce((p,v)=>p+(v.q<1),0);for(let p of this.legs){let v=(o+p.off)%1,M=(this.cycle+p.off)%1;this.home(p,p.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(p.at.x-p.to.x,p.at.z-p.to.z);if(h>.9?(this.home(p,p.at,0),p.q=1):p.q>=1&&(v<i&&M>=i&&y>.05||y>n*.95||r<.05&&y>.16*re&&!g)&&(p.q=0,p.from.copy(p.at),g++),p.q<1){p.q=Math.min(1,p.q+Math.max(r*t/n/(1-i),t*2));let A=k(0,1,p.q);p.at.lerpVectors(p.from,p.to,A),p.at.y=Math.max(Y(p.from.y,p.to.y,A)+Math.sin(p.q*Math.PI)*.13*re,e.height(p.at.x,p.at.z)+.045*re),p.q===1&&p.at.copy(p.to)}let _=this.bones[p.hind?3:2].matrix,w=ri[p.hind?4:3]*re,R=p.side;l.set(R*(p.hind?.255:.31)*re,-.09*re,(p.hind?-.6:.54)*re-w).applyMatrix4(_);let I=Math.sin(this.wave*.8+p.i*1.9)*.05*re;u.set(R*(p.hind?.42:.5)*re,(-.22+(p.hind?.02:0))*re+I,(p.hind?-1.1:.1)*re-w).applyMatrix4(_);let b=k(.05,.95,h);u.lerpVectors(p.at,u,b);let S=e.height(u.x,u.z)+.045*re;u.y<S&&(u.y=S),p.foot.copy(u),d.set(-m*-R*1+x*(p.hind?.75:-.8),(.08+.5*this.sway)*(1-b)+.1,x*-R*1+m*(p.hind?.75:-.8)),this.reach(Nc+p.i*3,l,u,p.len[0],p.len[1],d,c);let T=R*(p.hind?.42:.3),E=Math.cos(this.yaw-T),D=Math.sin(this.yaw-T),z=.18*re;f.set(u.x+E*z,0,u.z+D*z),f.y=Y(e.height(f.x,f.z)+.03*re,u.y,p.q<1?.3:0)-(p.q<1?Math.sin(p.q*Math.PI)*.07:0),b>0&&(d.subVectors(u,c).normalize().multiplyScalar(z).add(u),f.lerp(d,b)),this.frame(this.bones[Nc+p.i*3+2].matrix,u,f,Fc).setPosition(u)}}reach(t,e,i,n,s,r,o){let h=this.v0||(this.v0=Xn()),l=this.v1||(this.v1=Xn());h.subVectors(i,e);let c=h.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(h,u/c),c=u),h.normalize();let d=nt((n*n+c*c-s*s)/(2*n*c),-1,1);l.copy(r).addScaledVector(h,-r.dot(h)).normalize(),o.copy(e).addScaledVector(h,n*d).addScaledVector(l,n*Math.sqrt(1-d*d)),this.frame(this.bones[t].matrix,e,o,Fc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,Fc).setPosition(o)}};var Ts=3,da={uWound:{value:Array.from({length:Ts},()=>new ye)},uHurt:{value:Array.from({length:Ts},()=>new ye)}},Ef=`
uniform vec4 uWound[${Ts}], uHurt[${Ts}]; float wUp, wGloss;
float wHash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
vec3 jWounds(vec3 skin, float around, float s) {
  wUp = 0.; wGloss = 0.;
  for (int n = 0; n < ${Ts}; n++) {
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
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); return normalize(abs(det) * n + g); }`,Fh=72,Nh=46,Wc=26,q1=new G(0,1,0),Sf=`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`,kh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.water=i,this.list=[],this.group=new Ae,t.add(this.group),this.o=new Re;let n=new Ye(1,1),s=(h,l,c)=>{let u=new Ze(h,c,l);return u.frustumCulled=!1,u.count=l,u.visible=!1,this.group.add(u),u};this.puffs=Array.from({length:Fh},()=>({life:0})),this.at=0;let r=n.clone();this.look=new hi(new Float32Array(Fh*3),3).setUsage(mi),r.setAttribute("aLook",this.look),this.haze=s(r,Fh,new Ce({transparent:!0,depthWrite:!1,uniforms:{uTime:te.uTime},vertexShader:"attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 vP; varying vec3 vL; varying float vD, vY; ${Sf}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vP * 1.5 + vL.y * 37.; float t = vL.z * .16; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float f = n2(p * 1.6 + w * 2.6) * .55 + n2(p * 3.7 + w * 3.4 - t) * .3 + n2(p * 8.1 + w * 2.) * .15;
          float a = smoothstep(.30, .74, f + (1. - r) * .30 - .06) * smoothstep(1., .25, r) * vL.x * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${_t.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.36, .012, .010), vec3(.13, .006, .008), clamp(f * 1.3 - .2 + a * .4, 0., 1.)) * mix(1., .62, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.haze.renderOrder=1.6;let o=new Ye(1,1);o.rotateX(-Math.PI/2),this.spotLook=new hi(new Float32Array(Nh*2),2).setUsage(mi),o.setAttribute("aSpot",this.spotLook),this.spots=Array.from({length:Nh},()=>({life:0})),this.spot=0,this.stain=s(o,Nh,de(new ue({transparent:!0,depthWrite:!1,roughness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{tag:"stain",vertexHead:"attribute vec2 aSpot; varying vec2 vSpot, vP;",vertex:"vSpot = aSpot; vP = uv * 2. - 1.;",fragmentHead:`varying vec2 vSpot, vP; ${Sf}`,color:"{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.20, .006, .004), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }"})),this.stain.receiveShadow=!0,this.stain.renderOrder=1,this.drops=Array.from({length:Wc},()=>({on:!1})),this.drop=0,this.fall=s(new Zi(1,7,5),Wc,new ue({color:5900294,roughness:.12}))}dispose(){this.scene.remove(this.group);for(let t of[this.haze,this.stain,this.fall])t.geometry.dispose(),t.material.dispose(),t.dispose();da.uWound.value.forEach(t=>t.set(0,0,0,0))}open(t,e,i,n){this.list.length===Ts&&this.list.shift();let s={s:t,around:2.5+e*.55,r:i,power:n,t:0,film:0,next:0};return this.list.push(s),s}puff(t,e,i,n,s,r,o=0,h=0,l=0){let c=this.puffs[this.at=(this.at+1)%Fh];Object.assign(c,{x:t,y:e,z:i,size:n,dense:s,life:r,t:0,vx:o,vy:h,vz:l,id:Math.random()})}mark(t,e,i){this.terrain.height(t,e)<_t+.02||Object.assign(this.spots[this.spot=(this.spot+1)%Nh],{x:t,z:e,size:i,life:70,t:0,id:Math.random()})}drip(t,e,i,n=0,s=0,r=0,o=.014+Math.random()*.012){Object.assign(this.drops[this.drop=(this.drop+1)%Wc],{x:t,y:e,z:i,vx:n,vy:s,vz:r,size:o,on:!0})}burst(t,e,i,n){let s=()=>(Math.random()-.5)*2;if(e<_t+.1)for(let r=0;r<15;r++)this.puff(t+s()*n*.9,Math.min(_t-.12,e+s()*n*.8),i+s()*n*.9,.16+Math.random()*.2,.5+Math.random()*.25,6+Math.random()*4,s()*.5,s()*.22,s()*.5);if(e>_t-n*.6)for(let r=0;r<9;r++)this.drip(t+s()*n*.6,e+n*.5,i+s()*n*.6,s()*1.5,.5+Math.random()*1.3,s()*1.5)}update(t,e){let i=e.c,n=e.s,s=e.r,r=e.rings,o=da.uWound.value,h=da.uHurt.value;for(let m=0;m<Ts;m++){let g=this.list[m];if(!g){o[m].z=0;continue}g.t+=t;let p=1;for(;p<r-1&&n[p]<g.s;)p++;let v=(p-1)*3,M=p*3,y=(p+1)*3,_=i[M+1],w=_<_t-s[p]*.2,R=k(26,5,g.t)*g.power,I=Math.hypot(i[v]-i[y],i[v+2]-i[y+2])||1,b=Math.sign(g.around-2.5),S=-(i[v+2]-i[y+2])/I*b,T=(i[v]-i[y])/I*b;if(g.film=Et(g.film,w?.16*R:Math.max(g.film*.985,R),w?1.6:R>.05?.55:.02,t),o[m].set(g.s,g.around,g.r,1),h[m].set(R,k(12,45,g.t),k(70,170,g.t),g.film),R>.04&&(g.next-=t)<0){let E=()=>(Math.random()-.5)*s[p],D=i[M]+S*s[p]*.55+E(),z=i[M+2]+T*s[p]*.55+E();w?(g.next=Y(.75,.16,R)*(.7+Math.random()*.6),this.puff(D,Math.min(_t-.1,_+s[p]*.5),z,.1+.12*Math.random(),.32+.36*R,4+3.5*R,S*.12+E()*.2,.05+Math.random()*.08,T*.12+E()*.2)):(g.next=Y(2.4,.28,R)*(.6+Math.random()*.8),this.drip(i[M]+S*s[p]*.92,_-s[p]*.2,i[M+2]+T*s[p]*.92))}}let l=0,c=this.o,u=this.look.array;c.rotation.set(0,0,0),this.puffs.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=0;return}l++,m.t+=t;let p=m.t/m.life,v=Math.exp(-1.5*t),M=this.terrain;m.vx*=v,m.vy*=v,m.vz*=v;let y=te.uTime.value*.5;m.x+=(m.vx+Math.sin(y+m.id*40+m.z)*.035)*t,m.y+=(m.vy+Math.sin(y*1.3+m.id*70)*.018)*t,m.z+=(m.vz+Math.cos(y*.8+m.id*50+m.x)*.035)*t;let _=m.size*(1+2.5*Math.sqrt(p));m.y=nt(m.y,M.groundHeight(m.x,m.z)+.08,_t-.05),c.position.set(m.x,m.y,m.z),c.scale.setScalar(_*1.7),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=m.dense*k(0,.05,p)*(1-k(.12,1,p)),u[g*3+1]=m.id,u[g*3+2]=m.t,p>=1&&(m.life=0)}),this.haze.visible=l>0,l&&(this.look.needsUpdate=this.haze.instanceMatrix.needsUpdate=!0),l=0,this.drops.forEach((m,g)=>{if(m.on){m.vy-=9.2*t,m.x+=m.vx*t,m.y+=m.vy*t,m.z+=m.vz*t;let p=this.terrain.height(m.x,m.z);m.y<Math.max(p,_t)&&(m.on=!1,p<_t?(this.puff(m.x,_t-.07,m.z,.05+m.size*2,.5,3.5),this.water.pond.poke(m.x,m.z,.16,-.01)):this.mark(m.x,m.z,m.size*Y(6,11,Math.random())))}m.on?(l++,c.position.set(m.x,m.y,m.z),c.scale.set(m.size,m.size*(1+Math.min(1.2,Math.abs(m.vy)*.25)),m.size)):(c.position.set(0,-50,0),c.scale.setScalar(1e-4)),c.updateMatrix(),this.fall.setMatrixAt(g,c.matrix)}),(this.fall.visible||l)&&(this.fall.instanceMatrix.needsUpdate=!0),this.fall.visible=l>0,l=0;let d=this.spotLook.array,f=this.terrain,x=this.nrm||(this.nrm=new G);this.spots.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.quaternion.identity(),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix);return}l++,m.t+=t,m.t>m.life&&(m.life=0),d[g*2]=(1-k(.55,1,m.t/70))*Y(1,.72,k(0,14,m.t)),d[g*2+1]=m.id;let p=.12;x.set(f.height(m.x-p,m.z)-f.height(m.x+p,m.z),p*2,f.height(m.x,m.z-p)-f.height(m.x,m.z+p)).normalize(),c.quaternion.setFromUnitVectors(q1,x),c.position.set(m.x,f.height(m.x,m.z)+.022,m.z),c.scale.setScalar(m.size*1.6*Y(.5,1,k(0,.5,m.t))),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix)}),(this.stain.visible||l)&&(this.spotLook.needsUpdate=this.stain.instanceMatrix.needsUpdate=!0),this.stain.visible=l>0,c.quaternion.identity()}};var fa=(a,t,e,i,n)=>{let s=n*n,r=s*n;return(2*r-3*s+1)*a+(r-2*s+n)*t+(3*s-2*r)*e+(r-s)*i},Ge=2600,br=22,Tf=9,Af=1.25,Bh=[.2,.31,.45,.32,.7,.25,.95,.18],qc=a=>t=>{let e=0;for(;e<a.length-2&&t>a[e+1][0];)e++;let i=l=>a[nt(l,0,a.length-1)],n=i(e),s=i(e+1),r=nt((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),h=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*r**3-3*r*r+1)*n[1]+(r**3-2*r*r+r)*o+(-2*r**3+3*r*r)*s[1]+(r**3-r*r)*h};function X1(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=Pe(9),r=Array.from({length:128},()=>s());for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=-9,d=0,f=c/64,x=l/64;for(let m=0;m<2;m++){let g=Math.floor(f-m*.5)+.5+m*.5,p=Math.floor(x-m*.5)+.5+m*.5,v=(f-g)*2,M=(x-p)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(M),1.25),.8),_=1-Math.pow(nt(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-M*.2;_>u&&(u=_,d=((Math.floor(p)+8)%8*8+(Math.floor(g)+8)%8)*2+m)}i[l*512+c]=u,n[l*512+c]=r[d]}let o=l=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let m=0;m<512;m++)l(d.data,(x*512+m)*4,m,x),d.data[(x*512+m)*4+3]=255;u.putImageData(d,0,0);let f=new pi(c);return f.flipY=!1,f.wrapS=f.wrapT=Bi,f.anisotropy=8,f},h=(l,c)=>i[(c+512)%512*512+(l+512)%512];return{normal:o((l,c,u,d)=>{let f=(h(u-1,d)-h(u+1,d))*7,x=(h(u,d-1)-h(u,d+1))*7,m=1/Math.hypot(f,x,1);l[c]=127+f*m*127,l[c+1]=127+x*m*127,l[c+2]=127+m*127}),shade:o((l,c,u,d)=>{l[c]=nt(h(u,d)*.9+.1)*255,l[c+1]=n[d*512+u]*255,l[c+2]=0})}}var If={value:1},Xc={value:0},Pf=`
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
}`,As={w:.212,top:.196,low:.186};function Rf(a,t){let e=qc([[0,As.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=qc([[0,As.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=qc([[0,As.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},r=56,o=34,h=[],l=[],c=[],u=[],d=[],f=(S,T,E)=>Math.exp(-(((S-T)/E)**2));for(let S=0;S<=r;S++){let T=S/r,E=1-Math.pow(1-T,1.35),D=E>.86?Math.pow(Math.max(0,1-((E-.86)/.14)**2),.5):1,z=-.06+E*1.06;for(let A=0;A<=o;A++){let P=A/o*Math.PI,L=Math.cos(P),U=Math.sin(P),V=Math.abs(A/o-.5)*2,q=e(E)*D,Q=(a?i(E):n(E))*D,it=0,lt=1,O=0,W=0;if(a){it+=.034*f(E,.2,.11)*f(V,.5,.24)-.03*f(V,0,.16)*k(.52,.3,E)*k(.06,.26,E)+.036*f(E,.635,.1)*f(V,.44,.13)-.022*f(E,.8,.07)*f(V,.52,.2)-.012*f(E,.655,.06)*f(V,.72,.13);let N=f(E,.945,.014)*f(V,.5,.055);it-=N*.022,W+=N;for(let Mt of[.79,.84,.885,.925]){let bt=f(E,Mt,.011)*f(V,.9,.032);it-=bt*.018,W+=bt*.85}O=k(.78,.97,V)*k(.12,.4,E)}else{it+=.02*f(E,.2,.13)*f(V,.7,.3);for(let N of[.5,.56,.62,.68]){let Mt=f(E,N,.012)*f(V,.9,.04);it-=Mt*.012,W+=Mt*.6}}it*=k(0,.1,E);let H=Y(1,.79,k(0,.3,E)),Z=Math.sign(L)*Math.pow(Math.abs(L),H)*(q+it*Math.abs(L)),tt=(a?1:-1)*Math.pow(Math.abs(U),H)*(Q+it*U)+(a?-.006:.002)*k(0,.2,E);h.push(Z,tt+(E-.5)*.012*k(0,.2,E),z),lt=1-.8*nt(W),V>.985&&(lt*=Y(1,.4,k(.16,.42,E)));let st=new $t(.036,.19,.026).lerp(new $t(.13,.35,.035),k(.2,.75,V)),j=new $t(.56,.6,.19),at=a?st.lerp(j,O*.75):new $t(.32,.47,.08).lerp(new $t(.74,.7,.34),k(.95,.5,V)),ft=a?k(.55,.8,Lt(Z*26+40,z*26))*.35*k(.9,.5,E):0;if(at.lerp(new $t(.62,.72,.4),ft),l.push(at.r,at.g,at.b,k(.1,.55,E)*(a?Y(.3,.85,O):.6)),c.push(lt),u.push((a?P+Math.PI/2:Math.PI/2-P)/ct*5,z),S<r&&A<o){let N=S*(o+1)+A;a?d.push(N,N+1,N+o+1,N+1,N+o+2,N+o+1):d.push(N,N+o+1,N+1,N+1,N+o+1,N+o+2)}}}let x=new Ht;x.setAttribute("position",new wt(h,3)),x.setAttribute("aTint",new wt(l,4)),x.setAttribute("aDim",new wt(c,1)),x.setAttribute("uv",new wt(u,2)),x.setIndex(d),x.computeVertexNormals();let m=(S,T)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${S} = vec3(${S}.x, c * ${S}.y - s * (${S}.z - ${T}), s * ${S}.y + c * (${S}.z - ${T}) + ${T}); }`,g={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:If,uWet:Xc},vertexNormal:m("objectNormal","0.")},p=de(new ue({normalMap:t.normal,normalScale:new ae(.72,.72),roughness:.4,side:fe}),{...g,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${m("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${Pf}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = mix(skin, tint, vTint.a) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet);"}),v=new Qt(x,p);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=p.userData.depth,v.userData.jaw=s;let M=[],y=[];for(let S=0;S<=16;S++){let T=S/16*.955,E=T>.86?Math.sqrt(Math.max(0,1-((T-.86)/.14)**2)):1;for(let D=0;D<=8;D++){let z=D/4-1;if(M.push(z*e(T)*E*.93,(a?1:-1)*((1-z*z)*(a?.1:.05)*E+.004)+(T-.5)*.012,-.06+T*1.06),S<16&&D<8){let A=S*9+D;y.push(A,A+1,A+9,A+1,A+10,A+9)}}}let _=new Ht;_.setAttribute("position",new wt(M,3)),_.setIndex(y),_.computeVertexNormals(),v.add(new Qt(_,de(new ue({color:14191238,roughness:.32,side:fe}),{...g,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:m("transformed",".12")})));let w=[],R=new Wr(.0085,.06,5);R.translate(0,.03,0);let I=de(new ue({color:15985362,roughness:.3}),{tag:"tooth"});for(let S=0;S<9;S++)for(let T of[-1,1]){let E=.5+S*.05,D=new Qt(R,I),z=E>.86?Math.sqrt(1-((E-.86)/.14)**2):1;D.position.set(T*e(E)*z*.84,0,-.06+E*1.06),D.rotation.x=a?Math.PI+.5:-.5,D.scale.setScalar(S>5?1.25:1),w.push(D)}let b=new Ae;return b.add(...w),v.userData.teeth=b,b.visible=!1,v}function Cf(a){let t=de(new ue({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(vec3(.004), iris, slit); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), vec3(.07, .24, .03), lid); }`}),e=new Qt(new Zi(.058,24,18),t);return e.position.set(a*.2,.122,.64),e.rotation.set(-.14,a*1.18,0,"YXZ"),e}var Oh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(Ge),this.pz=new Float32Array(Ge),this.p3=new Float32Array(Ge*6),this.here=new Float32Array(6),this.high=0,this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=X1(),this.build(300)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Ht,n=[],s=br+1,r=(l,c)=>{let u=new ie(new Float32Array(l*c),c);return u.setUsage(mi),u};i.setAttribute("position",r((e+1)*s,3)),i.setAttribute("normal",r((e+1)*s,3)),i.setAttribute("uv",r((e+1)*s,2)),i.setAttribute("aTouch",r((e+1)*s,1));for(let l=0;l<e;l++)for(let c=0;c<br;c++){let u=l*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(l,c)=>{let u=c/br*ct,d=_=>{let w=-Math.cos(_),R=-Math.sin(_),I=w<0?.74:1,b=1+.055*Math.pow(Math.max(0,w),6);return[R*(1.03+.03*Math.max(0,-w)),Math.sign(w)*Math.pow(Math.abs(w),w<0?.8:1)*I*b]},[f,x]=d(u),m=d(u-.02),g=d(u+.02),p=m[1]-g[1],v=g[0]-m[0],M=Math.hypot(p,v)||1,y=p*f+v*x<0?-1:1;return{x:f,y:x,nx:p/M*y,ny:v/M*y}}),this.material||(this.material=de(new ue({normalMap:this.textures.normal,normalScale:new ae(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:Xc,uSunk:this.steady={value:0},...da},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${Pf}
${Ef}`,vertex:`vTouch = aTouch; { float d = max(0., ${_t} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv.x, vNormalMapUv.y * .62) * (1. - .82 * vTouch * vTouch);",normal:`#include <normal_fragment_maps>
if (wUp != 0.) normal = wBump(normal, wUp);`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .16, wGloss * .8);"})),this.mesh=new Qt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Ht,h=[];o.setAttribute("position",r((e+1)*5,3)),o.setAttribute("color",r((e+1)*5,4));for(let l=0;l<e;l++)for(let c=0;c<4;c++){let u=l*5+c;h.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(h),this.shade=new Qt(o,new Fn({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:fe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Ae,this.upper=new Ae,this.lower=new Ae;let t=this.upperShell=Rf(!0,this.textures),e=this.lowerShell=Rf(!1,this.textures),i=(l,...c)=>{let u=new Ae;u.position.z=-.12,l.position.z=.12,u.add(...c),l.add(u)};i(this.upper,Cf(1),Cf(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Ht;s.setAttribute("position",new ie(new Float32Array(n*2*6),3));let r=[];for(let l=0;l<2;l++)for(let c=0;c<n-1;c++){let u=(l*n+c)*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(r),this.tongueMesh=new Qt(s,new Fn({color:1512220,side:fe})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new Gr(1,24),h=new Float32Array(o.attributes.position.count*4);h[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ie(h,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.held=null,this.p3.fill(0),this.here.fill(0),this.route=null,this.high=this.hang=0,this.way3=null,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,r=t,o=e;for(let h=0;h<Ge;h++){let l=(Ge-h)%Ge;this.px[l]=r,this.pz[l]=o,s=i+Math.sin(-h*ti*ct/7.4)*.62*k(0,2,h*ti),r-=Math.cos(s)*ti,o-=Math.sin(s)*ti}this.trail.clear()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;if(this.high>.5&&this.way3){let e=this.head.position,i=this.way3;return{x:e.x+i.x*t,y:e.y+i.y*t,z:e.z+i.z*t}}return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*Y(.63,1,k(.2,Math.min(5.5,this.length*.3),t))*Math.pow(nt((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let r of this.bulges){let o=(t-r.s)/r.w;n+=r.size*Math.exp(-o*o)*k(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let h=this.rem>1e-5?t/this.rem:0;return e.x=Y(this.pos.x,this.px[this.at],h),e.z=Y(this.pos.z,this.pz[this.at],h),e}let i=Math.min((t-this.rem)/ti,Ge-2),n=i|0,s=i-n,r=(this.at-n+Ge)%Ge,o=(r-1+Ge)%Ge;return e.x=Y(this.px[r],this.px[o],s),e.z=Y(this.pz[r],this.pz[o],s),e}path3(t,e){this.path(t,e);let i=this.p3,n=this.here,s,r,o;if(t<=this.rem)s=-1,r=this.at,o=this.rem>1e-5?t/this.rem:0;else{let c=Math.min((t-this.rem)/ti,Ge-2),u=c|0;o=c-u,s=(this.at-u+Ge)%Ge,r=(s-1+Ge)%Ge}let h=c=>Y(s<0?n[c]:i[s*6+c],i[r*6+c],o);if(e.on=h(4),!(e.on>0))return e;e.y=h(0),e.nx=h(1),e.ny=h(2),e.nz=h(3),e.k=h(5);let l=Math.hypot(e.nx,e.ny,e.nz)||1;return e.nx/=l,e.ny/=l,e.nz/=l,e}ride(t,e){this.route={R:t,u:0,k:1,from:this.rem,ramp:e,end:(t.n-1)*ti},this.slack=this.amp=this.spin=0,this.stretch=1}along(t,e){let{R:i,ramp:n,end:s}=this.route,r=nt(t/ti,0,i.n-1.001),o=r|0,h=r-o,l=c=>Y(i[c][o],i[c][o+1],h);return e.x=l("x"),e.z=l("z"),e[0]=l("y"),e[1]=l("nx"),e[2]=l("ny"),e[3]=l("nz"),e[4]=n>0?k(0,1.2,t):n<0?k(0,1.2,s-t):1,e[5]=l("k"),e}glide(t,e){let i=this.route,n=this.step3||(this.step3={}),s=i.u;for(i.u=nt(i.u+t,0,i.end),this.odometer+=i.u-s;i.u+i.from>=i.k*ti;){this.along(i.k*ti-i.from,n),this.at=(this.at+1)%Ge,this.px[this.at]=n.x,this.pz[this.at]=n.z;for(let o=0;o<6;o++)this.p3[this.at*6+o]=n[o];i.k++}for(;i.u+i.from<(i.k-1)*ti;)this.at=(this.at-1+Ge)%Ge,i.k--;this.rem=i.u+i.from-(i.k-1)*ti,this.along(i.u,n),this.pos.x=n.x,this.pos.z=n.z;for(let o=0;o<6;o++)this.here[o]=n[o];let r=this.way3;return r&&Math.hypot(r.x,r.z)>.35&&(this.heading=this.travel=ph(this.heading,Math.atan2(r.z,r.x),5*e)),i.u>=i.end-1e-4}land(){let t=this.route,e=t.R,i=e.n-1;this.heading=this.travel=this.headYaw=Math.atan2(e.z[i]-e.z[i-6],e.x[i]-e.x[i-6]),this.route=null,this.here.fill(0),this.here[0]=this.terrain.height(this.pos.x,this.pos.z),this.here[2]=1}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,r=Math.sin(t)*n,o=9;for(let h=0;h<Bh.length;h+=2)o=Math.min(o,this.terrain.clearance(e+s*Bh[h],i+r*Bh[h])-Bh[h+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),r=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+r)return this.side=0,{goal:t,clear:1};let h=(d,f)=>{let x=this.pos.x,m=this.pos.z,g=this.heading,p=Math.min(0,o.clearance(x,m)-r+.02),v=Math.min(0,this.headSpace(g));for(let M=1;M<=s;M++){g+=nt(qt(d-g),-n/f,n/f),x+=Math.cos(g)*n,m+=Math.sin(g)*n;let y=o.clearance(x,m)-r+.02,_=this.headSpace(g,x,m);if(y<p-.001||_<v-.001)return(M-1)/s;p=Math.min(0,y),v=Math.min(0,_)}return 1},l=-1,c=t,u=0;for(let d of[e,this.tightest]){for(let f=0;f<=20;f++)for(let x of f?[this.side||1,-(this.side||1)]:[0]){let m=t+x*f*.155,g=h(m,d),p=g-f*.004-(x&&x!==this.side?.03:0)+(g<.2?.2*Math.min(0,this.headSpace(m)):0);if(p>l&&(l=p,c=m,u=g,x&&(this.turning=x)),g===1&&(!f||x===this.side||!this.side))return this.side=f?x:0,{goal:m,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:r=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let h=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),l=e??this.travel,c=1;if(o&&this.withdraw(t,l,i))return;if(o&&this.speed>.02||o&&i>0){let g=this.feel(l,h);if((g.goal!==l||g.tight)&&(e=l=g.goal,g.tight&&(h=this.tightest,i=Math.min(i,3.2),n=6)),i*=k(0,.5,g.clear),this.trapped=g.clear<.2&&this.speed<.5?(this.trapped||0)+t:g.clear>.6?0:this.trapped,g.clear<.6&&this.trapped>.12){let p=t*1.8;this.back(p),this.bend(l,p*1.5),this.travel=this.heading}c=k(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=Et(this.speed,i,i>this.speed?r:r*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=Et(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/h);let u=e==null?0:qt(l-this.travel),d=nt(u*7,-n,n);this.spin=Et(this.spin,d,14,t),this.travel=qt(this.travel+this.spin*t);let f=6.2+this.girth*3.4;this.phase+=this.speed*t*ct/f,this.amp=Et(this.amp??0,s*(1-.75*k(.25,1.3,Math.abs(u)))*k(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,m=this.speed*t;for(;m>1e-6;){let g=Math.min(m,ti*.8);this.bend(x,g),this.advance(Math.cos(this.heading)*g,Math.sin(this.heading)*g,o),m-=g}Math.abs(qt(this.travel-this.heading))>.9&&(this.travel=qt(this.heading+nt(qt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=Et(this.speed,3.4,6,t);let s=this.speed*t,r=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+nt(qt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==r&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],r=Math.hypot(this.pos.x-n,this.pos.z-s);if(r>i){this.pos.x+=(n-this.pos.x)/r*i,this.pos.z+=(s-this.pos.z)/r*i,this.rem=r-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=r,this.at=(this.at-1+Ge)%Ge}}bend(t,e){this.heading=qt(this.heading+nt(qt(t-this.heading),-e/this.tightest,e/this.tightest));let i=this.behind||(this.behind={}),n=this.girth*2;this.path(n,i);let s=this.pos.x-i.x,r=this.pos.z-i.z;if(s*s+r*r>.04){let o=Math.atan2(r,s),h=n/this.tightest*.62;this.heading=qt(o+nt(qt(this.heading-o),-h,h))}}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let h=this.pos.x-n,l=this.pos.z-s,c=Math.hypot(h,l),u=Math.hypot(t,e);if(c>.002&&h*Math.cos(this.heading)+l*Math.sin(this.heading)<-.3*c){this.pos.x=n,this.pos.z=s,this.back(Math.min(c,.12),this.slack>1.1);return}c>u*.2&&this.bend(Math.atan2(l,h),u*1.5),c>u&&(this.pos.x=n+h/c*u,this.pos.z=s+l/c*u)}if(i&&this.blocked){let h=this.behind||(this.behind={}),l=this.pos.x,c=this.pos.z,u=Math.hypot(l-n,c-s);this.pos.x=n,this.pos.z=s,this.path(this.girth*2,h);let d=n-h.x,f=s-h.z;if(u>1e-5&&d*d+f*f>.04){let x=Math.atan2(f,d),m=qt(Math.atan2(c-s,l-n)-x),g=x+nt(m,-.85,.85),p=u*Math.max(0,Math.cos(m-nt(m,-.85,.85)));if(p<u*.2){this.back(Math.min(u,.12),this.slack>1.1);return}this.pos.x=n+Math.cos(g)*p,this.pos.z=s+Math.sin(g)*p}else this.pos.x=l,this.pos.z=c}let r=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=r,this.drag+=r;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=ti;){let h=ti/o,l=Y(this.px[this.at],this.pos.x,h),c=Y(this.pz[this.at],this.pos.z,h);this.at=(this.at+1)%Ge,this.px[this.at]=l,this.pz[this.at]=c,this.p3.set(this.here,this.at*6),o-=ti}this.rem=o}get gather(){let t=Math.min(Tf,this.length*.55),e=t/Af/ct/(this.girth*1.75),i=1,n={},s={};for(let r=0;r<t;r+=.75)this.path(r,n),this.path(r+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*Y(.2,1,k(.7,.97,i))}touches(t,e,i,n){let s={};for(let r=n;r<this.length-.4;r+=.2)if(this.path(r,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(r)*.8)**2)return r;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=Et(this.swim||0,k(-.12,-.42,this.terrain.height(e.x,e.z)-_t),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=Et(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?Et(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),Xc.value=Math.max(this.wetness,te.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=Et(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=Et(this.lift,this.liftTo,7,t),this.stretch=Et(this.stretch,1,4.5,t),!this.high&&this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t);let i={};for(let n=0;n<this.length;n+=.7)this.path3(n,i),!(i.on>.5&&i.y>this.terrain.height(i.x,i.z)+.4)&&this.trail.press(i.x,i.z,this.radius(n)+.75,nt(this.radius(n)*2.2))}dive(t){let e=this.snout,i=_t-Math.max(this.terrain.height(e.x,e.z),this.terrain.height(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,r=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=Et(this.fall,nt((r-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=nt(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=k(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,r=this.r,o=this.s,h=this.slack,l=Math.min(Tf,i*.55),c=l/(l+h),u={},d=this.terrain,f=Af,x=(l+h)*c/f,m=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*k(0,.7,h),g=Math.cos(this.headYaw),p=Math.sin(this.headYaw);for(let O=0;O<=e;O++){let W=O/e,H=i*(W*.82+W*W*.18);o[O]=H,r[O]=this.radius(H),this.path((H<l+h?H*c:H-h)*this.stretch,u),n[O*3]=u.x,n[O*3+2]=u.z}let v=this.tree||(this.tree=new Float32Array(4096*8)),M=this.free||(this.free=new Uint8Array(4096));if(this.climbing=!1,M.fill(0),this.high||this.route||this.climbed){for(let O=0;O<=e;O++){let W=O*8,H=o[O];if(this.path3(H<l+h?H*c:H-h,u),v[W+6]=u.on,!(u.on>0))continue;this.climbing=!0;let Z=r[O]*En,tt=this.hang*(1-u.k)*Math.max(0,1-H/2.6)**2,st=this.time;v[W]=u.x+u.nx*Z+tt*Lt(st*.33,41)*.26,v[W+1]=u.y+u.ny*Z+tt*Lt(st*.27,47)*.14,v[W+2]=u.z+u.nz*Z+tt*Lt(st*.31,53)*.26,v[W+3]=u.nx,v[W+4]=u.ny,v[W+5]=u.nz,v[W+7]=u.k,u.on>.5&&u.y>d.height(u.x,u.z)+.8&&(M[O]=1)}this.climbed=this.climbing}if(this.high=this.climbing?v[6]:0,h>.02){let O=[],W=[];for(let H=0;H<=e&&o[H]<l+h;H++){let Z=Math.max(2,Math.round(.7*e/i)),tt=Math.max(0,H-Z),st=Math.min(e,H+Z),j=n[tt*3]-n[st*3],at=n[tt*3+2]-n[st*3+2],ft=Math.hypot(j,at)||1,N=o[H]/(l+h),Mt=m*Math.sin(N*f*ct)*k(0,.25,N)*k(1,.75,N);Mt=this.fit(H,Z,Mt),O.push(-at/ft*Mt),W.push(j/ft*Mt)}O.forEach((H,Z)=>{n[Z*3]+=H,n[Z*3+2]+=W[Z]})}{let O=this.deep||(this.deep=new Float32Array(4096)),W=!1;for(let H=0;H<=e;H++)O[H]=k(-.15,-.5,d.groundHeight(n[H*3],n[H*3+2])-_t),W||(W=O[H]>0);if(this.floating=W,W){let H=[],Z=.35+.65*k(.3,3,this.speed);for(let tt=0;tt<=e;tt++){if(!O[tt]){H.push(0,0);continue}let st=Math.max(0,tt-1)*3,j=Math.min(e,tt+1)*3,at=n[st]-n[j],ft=n[st+2]-n[j+2],N=Math.hypot(at,ft)||1,Mt=O[tt]*Z*(.1+.2*o[tt]/i)*k(1,4,o[tt])*Math.sin(o[tt]*1.25-this.stroke)*(1-this.dead),bt=this.fit(tt,9,Mt);H.push(-ft/N*bt,at/N*bt)}for(let tt=0;tt<=e;tt++)n[tt*3]+=H[tt*2],n[tt*3+2]+=H[tt*2+1]}}let y=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(y,Math.min(y*2.1,i*.46)),w=O=>{let W=2;for(;W<e-3&&o[W]<O;)W++;return W},R=O=>{let W=n[O*3],H=n[O*3+2],Z=n[(O+2)*3]-n[(O-2)*3],tt=n[(O+2)*3+2]-n[(O-2)*3+2],st=Math.min(o[O],Math.hypot(W-this.pos.x,H-this.pos.z)*1.15),j=st/(Math.hypot(Z,tt)||1);return[W,H,Z*j,tt*j,st]},I=O=>{let[W,H,Z,tt,st]=R(O),j=this.pos.x,at=this.pos.z,ft=Math.atan2(-p,-g),N=0;for(let Mt=1;Mt<=12;Mt++){let bt=Mt/12,St=fa(this.pos.x,-g*st,W,Z,bt),mt=fa(this.pos.z,-p*st,H,tt,bt),ee=Math.atan2(mt-at,St-j);N=Math.max(N,Math.abs(qt(ee-ft))/Math.max(.02,Math.hypot(St-j,mt-at))*this.girth*.72),ft=ee,j=St,at=mt}return N},b=y,S=1e9;for(let O=0;O<=5;O++){let W=Y(y,_,O/5),H=I(w(W))+O*.02;if(H<S&&(S=H,b=W),H<.42)break}this.reach=t&&this.reach?this.reach+nt((b-this.reach)*6,-1.6,1.6)*t:b;let T=this.nk=w(nt(this.reach,y,_)),E=o[T];{let[O,W,H,Z,tt]=R(T),st=1;for(let j=0;j<T;j++){let at=o[j]/E;n[j*3]=fa(this.pos.x,-g*tt,O,H*st,at),n[j*3+2]=fa(this.pos.z,-p*tt,W,Z*st,at)}}this.ease(h>.02?12:5),this.part(),this.press(),this.ease(this.aside_?5:1),this.part();let D=this.held;for(let O=0;O<=e;O++){let W=n[O*3],H=n[O*3+2],Z=Math.max(0,O-1)*3,tt=Math.min(e,O+1)*3,st=n[Z]-n[tt],j=n[Z+2]-n[tt+2],at=Math.hypot(st,j)||1,ft=r[O]*.6/at,N=Math.max(d.height(W,H),d.height(W-j*ft,H+st*ft)-r[O]*.16,d.height(W+j*ft,H-st*ft)-r[O]*.16);if(s[O]=N+r[O]*.7,D&&(s[O]=Math.max(s[O],D.low-Math.max(0,Math.abs(o[O]-D.s)-.2)*.5)),(this.bed||(this.bed=new Float32Array(4096)))[O]=s[O],this.floating){let Mt=o[O],bt=k(.4,3.4,Mt),St=_t+Y(.13*this.headLength,-r[O]*(.5+.22*Mt/i+.22*this.rest),bt)+(.022+.02*bt)*Math.sin(this.time*1.7-Mt*.75)-this.dead*.25*bt;this.under&&(this.sink[O]=Math.min(this.sink[O],Math.max(0,St-s[O]))),s[O]=Math.max(s[O],St-(this.under?this.sink[O]:0))}}if(this.sunk>0||this.under){let O=this.sink||(this.sink=new Float32Array(4096)),W=this.sinkS||(this.sinkS=new Float32Array(4096)),H=this.sinkWas||(this.sinkWas=new Float32Array(4096)),Z=Math.max(0,this.odometer-(this.sunkAt??this.odometer));H.set(O);let tt=0;for(let st=0,j=0;st<=e;st++){let at=o[st]-Z;for(;j<e-1&&W[j+1]<at;)j++;let ft=at<=0?this.sunk:Y(H[j],H[j+1],nt((at-W[j])/(W[j+1]-W[j]||1))),N=this.sunk+3*k(1.5,9,o[st])*k(.2,1,this.sunk);O[st]=ft+(N-ft)*(1-Math.exp(-t*5/(1+o[st]*.5))),tt=Math.max(tt,O[st])}O[0]=this.sunk,W.set(o),this.under=tt>.004,this.under||O.fill(0)}this.sunkAt=this.odometer;let z=this.base||(this.base=new Float32Array(e+1));if(z.set(s),this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let O=e;O>=0;O--){let W=n[O*3],H=n[O*3+2],Z=s[O];for(let tt=O+4;tt<=e;tt+=2){if(o[tt]-o[O]<r[O]*5+1||M[O]||M[tt])continue;let st=n[tt*3]-W,j=n[tt*3+2]-H,at=r[O]+r[tt]+(o[O]<1.5?this.speed*.05:0),ft=st*st+j*j;if(ft<at*at){let N=s[tt]+Math.sqrt(1-ft/(at*at))*(r[O]*.7+r[tt]*1.02);N>Z&&(Z=N)}}s[O]=Z,O<e&&(s[O]=Math.max(s[O],s[O+1]-(o[O+1]-o[O])*.62))}this.overlap&&(s[0]=this.climb(s[0]));for(let O=1;O<=e;O++)s[O]=Math.max(s[O],s[O-1]-(o[O]-o[O-1])*.62)}let A=this.floating&&this.overlap,P=this.lifts||(this.lifts=new Float32Array(e+1)),L=this.was||(this.was=new Float32Array(e+1)),U=this.wasS||(this.wasS=new Float32Array(e+1)),V=this.odometer-(this.seen??this.odometer),q=t&&!A?1-Math.exp(-(this.dart?34:h>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let O=0,W=0;O<=e;O++){let H=o[O]-V;for(;W<e-1&&U[W+1]<H;)W++;let Z=H<=0||!U[e]?0:nt((H-U[W])/(U[W+1]-U[W]||1)),tt=H<=0?L[0]:Y(L[W],L[W+1],Z);P[O]=tt+(s[O]-z[O]-tt)*q,s[O]=z[O]+P[O]}let Q=this.rests||(this.rests=new Float32Array(e+1));Q.set(s),L.set(P),U.set(o);{let O=this.tmp;O.set(s);for(let W=0;W<=e;W++){let H=.42/r[W];for(let Z of[-1,1])for(let tt=W+Z;tt>=0&&tt<=e;tt+=Z){let st=Math.abs(o[tt]-o[W]);if(st>1.3)break;let j=O[tt]-st*st*H;j>s[W]&&(s[W]=j)}}}this.raw.set(s);let it=this.tmp,lt=Math.round(nt((.2/(i/e))**2*2,5,24));for(let O=0;O<lt;O++){it.set(s);for(let W=1;W<e;W++)s[W]=it[W-1]*.25+it[W]*.5+it[W+1]*.25}for(let O=0;O<=e;O++)s[O]=Math.max(s[O],this.raw[O]-.035);if(A)for(let O=0;O<3;O++){this.apart(),this.bound(),it.set(s);for(let W=1;W<e;W++)s[W]=Math.max(this.bed[W],it[W-1]*.25+it[W]*.5+it[W+1]*.25)}A&&(t&&this.calm(t),Q.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let O=0;O<=e;O++)o[O]<3.6&&(s[O]+=this.lift*(1-o[O]/3.6)**2);{let O=w(y),W=o[O],H=s[0],Z=s[O],tt=(s[O+2]-s[O-2])/(o[O+2]-o[O-2])*W,st=-Math.tan(this.pitch)*W;for(let j=1;j<O;j++){let at=Math.max(fa(H,st,Z,tt,o[j]/W),Q[j]-r[j]*.12);s[j]=A?Math.min(at,Q[j]+this.lift*(1-o[j]/3.6)**2+r[j]*.12+Math.max(0,.5-o[j])*.3):at}}if(D&&D.k>0){let O=1;for(;O<e-1&&o[O]<D.s;)O++;let W=(D.y-s[O])*D.k;for(let H=1;H<=e;H++){let Z=Math.abs(o[H]-D.s)/3.2;Z<1&&(s[H]=Math.max(this.bed[H],s[H]+W*(1-Z*Z)**2*k(0,1.2,o[H])))}}if(this.climbing)for(let O=0;O<=e;O++){let W=O*8,H=v[W+6];H>0&&(n[O*3]=Y(n[O*3],v[W],H),n[O*3+2]=Y(n[O*3+2],v[W+2],H),s[O]=Y(s[O],v[W+1],H))}for(let O=0;O<=e;O++)n[O*3+1]=s[O];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let r=n*(1+.6*k(0,3,this.s[s]));e[s]=Math.max(this.bed[s],nt(e[s],i[s]-r,i[s]+r))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let r=0;r<this.met;r+=3){let o=s[r],h=s[r+1],l=s[r+2]-(e[o]-e[h]);if(l<=0)continue;let c=t?0:Math.min(Math.max(0,e[h]-i[h])*n[h],l*(.5+.4*k(-.9,-.3,e[o]-_t)));e[h]-=c,e[o]+=l-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,r=this.s,o=this.bed,h=this.deep,l=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,d=this.brow||(this.brow=[]),f=0;d.length=0;let x=this.layN===e,m=this.odometer-(this.laid??this.odometer);for(let v=0,M=0;v<=e;v++){let y=r[v]-m;if(!x||y<=0){l[v]=x?this.lay[0]:n[v];continue}for(;M<e-1&&this.layS[M+1]<y;)M++;l[v]=Y(this.lay[M],this.lay[M+1],nt((y-this.layS[M])/(this.layS[M+1]-this.layS[M]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let M=0;M<=e;M++){let y=Y(1,v,h[M]*k(.3,2,r[M]));n[M]=Math.max(o[M],Y(l[M],n[M],y))}}let g=(v,M,y)=>{c[f++]=v,c[f++]=M,c[f++]=y};for(let v=0;v<=e;v+=2)for(let M=v+4;M<=e;M+=2){if(r[M]-r[v]<s[v]*5+1||this.free[v]||this.free[M])continue;let y=s[v]+s[M]+.04,_=i[M*3]-i[v*3];if(_>y||_<-y)continue;let w=i[M*3+2]-i[v*3+2],R=_*_+w*w;R>=y*y||g(v,M,Math.sqrt(1-R/(y*y))*(s[v]*.74+s[M]*1.02))}{let v=0;for(;v<e&&r[v]<this.girth*5+1;)v++;let M=Math.cos(this.headYaw),y=Math.sin(this.headYaw),_=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let w=0;w<=_;w+=.12){let R=w/u,I=u*(R<.6?.3:R<1?Y(.3,.14,(R-.6)/.4):.24),b=i[0]+M*w,S=i[2]+y*w;for(let T=v;T<=e;T+=2){if(this.free[T])continue;let E=I+s[T]+.03,D=i[T*3]-b,z=i[T*3+2]-S,A=D*D+z*z;if(A>=E*E)continue;let P=Math.sqrt(1-A/(E*E))*(I*.6+s[T]+.03),L=Math.tan(nt(this.pitch,-.6,.6))*Math.min(w,u);g(0,T,P-Math.max(0,w-u)*.5-L),w<=u&&d.push(w,T,P)}}}this.met=f,this.known=x;for(let v=0;v<14;v++){let M=v>7;this.apart(M),this.bound();for(let y=0;y<=e;y++)n[y]=Math.max(o[y],h[y]>.5?Math.min(n[y],_t+.8):n[y]);if(M||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(r[y]-r[y-1])*.7);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(r[y+1]-r[y])*.7)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(r[y]-r[y-1])*.7));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(r[y+1]-r[y])*.7))}}let p=0;for(let v=0;v<d.length;v+=3)d[p++]=d[v],d[p++]=n[d[v+1]]+d[v+2];d.length=p}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,r=this.rings,o=this.headLength,h=Math.cos(this.headYaw),l=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let d=0;for(;d<r&&s[d]<this.girth*5+1;)d++;let f=this.ahead?0:nt(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],m=e[2],g=this.headYaw;for(let p=0;p<=c;p+=.12){p<=o?(x=e[0]+h*p,m=e[2]+l*p):(g+=f*.12,x+=Math.cos(g)*.12,m+=Math.sin(g)*.12);let v=p/o,M=o*(v<.6?.3:v<1?Y(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let _=d;_<=r;_+=2){if(this.free[_])continue;let w=e[_*3]-x,R=e[_*3+2]-m,I=M+n[_]+.03,b=w*w+R*R;b<I*I&&(y=Math.max(y,Math.max(i[_],e[_*3+1]||0)+Math.sqrt(1-b/(I*I))*(M*.6+n[_]+.03)))}y<-8||(p<=o&&u.push(p,y),t=Math.max(t,y-p*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let r=0;r<=9;r++)for(let o of r?[this.swerve||1,-(this.swerve||1)]:[1]){let h=t+o*r*.22,l=this.pos.x,c=this.pos.z,u=this.travel,d=0;for(;d<e&&(u+=nt(qt(h-u),-.3,.3),l+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(l,c,this.girth+.3,s));d+=.6);if(d-r*.05>i&&(i=d-r*.05,n=h,r&&(this.turned=o)),d>=e)return this.swerve=r?o:0,h}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,r=nt(t,e,s-e),o=(r-e)*3,h=r*3,l=(r+e)*3,c=n[h]-n[o],u=n[h+2]-n[o+2],d=n[l]-n[h],f=n[l+2]-n[h+2],x=(Math.hypot(c,u)+Math.hypot(d,f))/2||1,m=Math.abs(Math.atan2(c*f-u*d,c*d+u*f))/x,g=Math.min(Math.max(0,this.terrain.still(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,m));return g*Math.tanh(i/Math.max(g,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),r=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let h=1;h<e;h++){let l=Math.min(s,h,e-h),c=(h-l)*3,u=h*3,d=(h+l)*3,f=i[u]-i[c],x=i[u+2]-i[c+2],m=i[d]-i[u],g=i[d+2]-i[u+2],p=Math.hypot(f,x),v=Math.hypot(m,g),M=Math.abs(Math.atan2(f*g-x*m,f*m+x*g))/((p+v)/2||1)*n[h],y=.55*k(.62,1.1,M);r[h*2]=i[u]+((i[c]+i[d])/2-i[u])*y,r[h*2+1]=i[u+2]+((i[c+2]+i[d+2])/2-i[u+2])*y}for(let h=1;h<e;h++)i[h*3]=r[h*2],i[h*3+2]=r[h*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let r=1;r<=t;r++){let o=r*3,h=i[r]*1.03+.03-n.still(e[o],e[o+2]);h>0&&(n.away(e[o],e[o+2],s,!0),e[o]+=s.x*h,e[o+2]+=s.z*h)}}press(){let t=this.terrain.hulk,e=this.rings,i=this.c,n=this.s,s=this.r,r=this.held;if(this.crossed=this.aside_=!1,r)for(let b=0;b<=e;b++){let S=Math.abs(n[b]-r.s)/2.2;if(S<1){let T=(1-S*S)**2*k(0,.8,n[b]);i[b*3]+=r.x*T,i[b*3+2]+=r.z*T}}if(!t)return;t.press.x=t.press.y=t.press.z=0;let o=t.p,h=t.w,l=t.h,c=o.length-1,u=this.over||(this.over=new Float32Array(4096)),d=this.below||(this.below=new Float32Array(4096)),f=this.shift||(this.shift=new Float32Array(8192)),x=this.shoved||(this.shoved=new Float32Array(8192)),m=this.hit||(this.hit=new Float32Array(4096*6)),g=this.y,p=!1;for(let b=0;b<=e;b++){let S=i[b*3],T=i[b*3+2],E=b*6;if(m[E]=0,Math.abs(S-t.x)>8||Math.abs(T-t.z)>8)continue;let D=1,z=t.grip&&Math.abs(n[b]-t.grip.s)<t.grip.room;for(let A=z?1:0;A<c;A++){let P=o[A],L=o[A+1],U=L.x-P.x,V=L.z-P.z,q=nt(((S-P.x)*U+(T-P.z)*V)/(U*U+V*V+1e-6)),Q=S-P.x-U*q,it=T-P.z-V*q,lt=Math.hypot(Q,it),O=Y(h[A],h[A+1],q)+s[b]+.03,W=lt/O;W>=D||(D=W,m[E]=O,m[E+1]=lt,m[E+2]=Q,m[E+3]=it,m[E+4]=Y(P.y,L.y,q),m[E+5]=(Y(l[A],l[A+1],q)+s[b]*.92)*Math.sign(U*it-V*Q||1),p=!0)}}if(!p)return;u.fill(-99,0,e+1),d.fill(99,0,e+1),x.fill(0,0,(e+1)*2);let v=0,M=0,y=0,_=0;for(let b=0;b<=e;b++){if(!m[b*6])continue;let S=b,T=0,E=0,D=0;for(;S<e&&m[(S+1)*6];)S++;for(let z=b;z<=S;z++){let A=z*6,P=Math.abs(m[A+5]),L=(g[z]-m[A+4])/P;z>b&&m[A+5]*m[A-1]<0&&m[A+1]<m[A]*.7&&T++,E+=L,D=Math.max(D,1-Math.hypot(m[A+1]/m[A],L))}if(this.floating&&(T||D<=.02)){let z=E>=0;if(!z)for(let A=b;A<=S;A++){let P=A*6;if(m[P+4]-Math.abs(m[P+5])*Math.sqrt(1-Math.min(1,(m[P+1]/m[P])**2))<this.terrain.groundHeight(i[A*3],i[A*3+2])+s[A]*.6){z=E>-.25*(S-b+1);break}}for(let A=b;A<=S;A++){let P=A*6,L=Math.abs(m[P+5])*Math.sqrt(Math.max(0,1-(m[P+1]/m[P])**2));z?u[A]=m[P+4]+L:d[A]=m[P+4]-L,_+=Math.max(0,z?u[A]-g[A]:g[A]-d[A])*(z?-1:1)}this.crossed=!0}else{let z=0,A=0;for(let P=b;P<=S;P++){let L=P*6,U=m[L+1]||.001,V=1-U/m[L];z+=m[L+2]/U*V,A+=m[L+3]/U*V}{let P=Math.hypot(z,A)||1;z/=P,A/=P}for(let P=b;P<=S;P++){let L=P*6,U=Math.min(1,Math.abs((g[P]-m[L+4])/m[L+5])),V=m[L]*Math.sqrt(1-U*U),q=m[L+2],Q=m[L+3],it=q*z+Q*A,lt=Math.sqrt(Math.max(0,V*V-Math.max(0,q*q+Q*Q-it*it)))-it;m[L+1]>=V||lt<=0||(x[P*2]=z*lt,x[P*2+1]=A*lt,M-=x[P*2],y-=x[P*2+1],v++)}}b=S}let w=Math.max(1,e/this.length);if(t.press.y=nt(_/w,-.5,.5),!v)return;this.aside_=!0,t.press.x=M/Math.max(v,w),t.press.z=y/Math.max(v,w);let R=Math.max(1,Math.round(.3*e/this.length)),I=this.shoving||(this.shoving=new Float32Array(8192));f.set(x.subarray(0,(e+1)*2));for(let b=0;b<44;b++){for(let S=0;S<=e;S++){let T=Math.max(0,S-R)*2,E=Math.min(e,S+R)*2,D=S*2,z=f[D]*.4+(f[T]+f[E])*.3,A=f[D+1]*.4+(f[T+1]+f[E+1])*.3,P=Math.hypot(x[D],x[D+1]);if(P>0){let L=x[D]/P,U=x[D+1]/P,V=P-z*L-A*U;V>0&&(z+=L*V,A+=U*V)}I[D]=z,I[D+1]=A}f.set(I.subarray(0,(e+1)*2))}for(let b=0;b<=e;b++){let S=k(0,1.4,n[b]);i[b*3]+=f[b*2]*S,i[b*3+2]+=f[b*2+1]*S}}bound(){if(!this.crossed)return;let t=this.y,e=this.bed;for(let i=0;i<=this.rings;i++)this.over[i]>-90?t[i]=Math.max(t[i],this.over[i]):this.below[i]<90&&(t[i]=Math.max(e[i],Math.min(t[i],this.below[i])))}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),r=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let h=0;h<=t;h++){r[h*2]=o;let l=e[h*3],c=e[h*3+1],u=e[h*3+2],d=n[h]*5+1,f=(n[h]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let m=e[x*3]-l;if(m>f||m<-f)continue;let g=e[x*3+2]-u;if(g>f||g<-f||Math.abs(i[x]-i[h])<d)continue;let p=e[x*3+1]-c;m*m+p*p+g*g<f*f&&(s[o++]=x)}r[h*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,r=this.r,o=this.eased,h=this.way||(this.way=new Float32Array(4096*3)),l=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),d=1;for(;d<t&&s[d]<5;)d++;for(let m=0,g=!0;m<14&&g;m++){let p=Math.max(1,u>>m%3);g=m%3<2&&m>2?g:!1;for(let v=1;v<d;v++){let M=Math.min(p,i-v),y=v*3,_=(v+M)*3,w=0,R=0,I=0,b=v-M;for(let z=0;z<3;z++){let A=b>=0?n[b*3+z]:n[z]-e[z]*b*c,P=n[y+z]-A,L=n[_+z]-n[y+z];o[y+z]=(A+n[_+z])/2,w+=P*L,R+=P*P,I+=L*L}R=Math.sqrt(R),I=Math.sqrt(I);let S=nt(w/(R*I||1),-1,1),T=.4+.22*k(2,4,s[v]),E=2*(1-S)*(4*r[v]*r[v])/((R+I)**2||1),D=E<T*T?0:.6*k(T,T*1.9,Math.sqrt(E))*k(0,.3,s[v])*k(0,1.2,s[d]-s[v])*(this.climbing?1-this.tree[v*8+6]*k(.6,1.5,s[v]):1);D>0&&(g=!0);for(let z=0;z<3;z++)o[y+z]=Y(n[y+z],o[y+z],D)}for(let v=3;v<d*3;v++)n[v]=o[v]}{let m={},g=this.terrain;for(let p=1;p<d;p++){let v=p*3,M=(r[p]*1.03+.02-g.still(n[v],n[v+2]))*k(.1,.9,s[p])*(this.climbing?1-this.tree[p*8+6]:1);M>0&&(g.away(n[v],n[v+2],m,!0),n[v]+=m.x*M,n[v+2]+=m.z*M)}}for(let m=1;m<d;m++){let g=Math.max(this.terrain.height(n[m*3],n[m*3+2]),-9)+r[m]*.6;n[m*3+1]<g&&(n[m*3+1]=Y(n[m*3+1],g,k(.1,.8,s[m])))}for(let m=0;m<4;m++){let g=n[0],p=n[1],v=n[2];for(let M=1;M<d;M++){let y=M*3,_=.25*k(0,.25,s[M])*k(0,.8,s[d]-s[M]),w=n[y],R=n[y+1],I=n[y+2];n[y]+=(g+n[y+3]-2*w)*_,n[y+1]+=(p+n[y+4]-2*R)*_,n[y+2]+=(v+n[y+5]-2*I)*_,g=w,p=R,v=I}}let f=Math.min(i-1,t+u*2);for(let m=0;m<=f;m++){let g=Math.max(0,m-1)*3,p=(m+1)*3,v=n[g]-n[p],M=n[g+1]-n[p+1],y=n[g+2]-n[p+2],_=Math.hypot(v,M,y)||1;h[m*3]=v/_,h[m*3+1]=M/_,h[m*3+2]=y/_}for(let m=0;m<2;m++){for(let g=0;g<3;g++){let p=0;for(let v=0;v<=f;v++)p+=h[v*3+g],l[v*3+g]=p}for(let g=0;g<t;g++){let p=Math.min(u,f-g),v=g-p-1,M=k(0,.5,s[t]-s[g]),y=0;for(let _=0;_<3;_++){let w=l[(g+p)*3+_]-(v>=0?l[v*3+_]:(v+1)*e[_]);o[g*3+_]=Y(h[g*3+_],w/(2*p+1),M),y+=o[g*3+_]**2}y=Math.sqrt(y)||1;for(let _=0;_<3;_++)o[g*3+_]/=y}for(let g=0;g<t*3;g++)h[g]=o[g]}let x=[e[0]-h[0],e[1]-h[1],e[2]-h[2]];for(let m=0;m<t;m++){let g=1-k(.05,1.3,s[m]),p=0;for(let v=0;v<3;v++)h[m*3+v]+=x[v]*g,p+=h[m*3+v]**2;p=Math.sqrt(p)||1;for(let v=0;v<3;v++)h[m*3+v]/=p}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,r=this.terrain,o=this.headLength,h=this.head.matrix.elements,l=this.head.position,c=1-k(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=T=>1-k(.06*o,.06*o+.95,T),f=Math.min(16,this.length*.92),x=[h[8]/o,h[9]/o,h[10]/o],m=this.pin||(this.pin=new Float32Array(3)),g=1;for(;g<t-2&&s[g]<f;)g++;for(let T=0;T<3;T++)m[T]=l.getComponent(T)-e[T];for(let T=0;T<=g;T++){let E=1-k(0,1.9,s[T]),D=d(s[T])**3;for(let z=0;z<3;z++){let A=e[T*3+z]+m[z]*E;e[T*3+z]=Y(A,l.getComponent(z)-x[z]*s[T],D)}}this.supple(g,x);for(let T=0;T<=t;T++)u[T]=Y(n[T],As.w*o,d(s[T]));this.touching();let p=this.mesh.geometry,v=p.attributes.aTouch.array,M=this.beside,y=p.attributes.position.array,_=p.attributes.normal.array,w=p.attributes.uv.array,R=this.shade.geometry.attributes.position.array,I=this.shade.geometry.attributes.color.array,b=this.section,S=br+1;for(let T=0;T<=t;T++){let E=Math.max(0,T-1)*3,D=Math.min(t,T+1)*3,z=e[E]-e[D],A=e[E+1]-e[D+1],P=e[E+2]-e[D+2],L=Math.hypot(z,A,P)||1;z/=L,A/=L,P/=L,T<g&&(z=this.way[T*3],A=this.way[T*3+1],P=this.way[T*3+2]);let U=-P,V=0,q=z;L=Math.hypot(U,q)||1,U/=L,q/=L;let Q=-A*q,it=P*-U+z*q,lt=A*U;it<0&&(Q=-Q,it=-it,lt=-lt);let O=T*8,W=this.climbing?this.tree[O+6]:0;if(W>0){Q=Y(Q,this.tree[O+3],W),it=Y(it,this.tree[O+4],W),lt=Y(lt,this.tree[O+5],W);let C=Q*z+it*A+lt*P;Q-=C*z,it-=C*A,lt-=C*P,L=Math.hypot(Q,it,lt)||1,Q/=L,it/=L,lt/=L,U=A*lt-P*it,V=P*Q-z*lt,q=z*it-A*Q}let H=d(s[T]);if(H>0&&this.dead){let C=this.dead*.5*H,$=Math.cos(C),et=Math.sin(C),ut=U,rt=V,zt=q;U=ut*$-Q*et,V=rt*$-it*et,q=zt*$-lt*et,Q=Q*$+ut*et,it=it*$+rt*et,lt=lt*$+zt*et}let Z=Math.max(0,T-1),tt=Math.min(t,T+1),st=nt((u[tt]-u[Z])/(s[tt]-s[Z]||1),-.7,.7),j=o*(s[T]<.05*o?.97:.997),at=Math.max(0,T-4)*3,ft=Math.min(t,T+4)*3,N=qt(Math.atan2(e[at+2]-e[T*3+2],e[at]-e[T*3])-Math.atan2(e[T*3+2]-e[ft+2],e[T*3]-e[ft]))||0,Mt=T>4&&T<t-4?nt(N*.16,-.09,.09)*(1-W):0,bt=1+(.012+.014*c)*Math.sin(this.time*1.5)*k(1,3,s[T])*k(11,5,s[T])+.013*(1-c)*Math.sin(s[T]*2.6+this.odometer*1.4)*k(1.4,3,s[T]),St=n[T]*bt,mt=e[T*3],ee=e[T*3+1],Tt=e[T*3+2],Vt=s[T]/.62,le=r.height(mt,Tt);for(let C=0;C<S;C++){let $=b[C],et=T*S+C,ut=1+Mt*$.x,rt=$.x*St*ut,zt=$.y*St,vt=$.nx,Ut=$.ny;if(H>0){let pt=C/br*ct,At=-Math.sin(pt),Xt=-Math.cos(pt),Gt=Xt<0?As.low:As.top;rt=Y(rt,At*As.w*j,H),zt=Y(zt,Xt*Gt*j,H),vt=Y(vt,At,H),Ut=Y(Ut,Xt,H)}y[et*3]=mt+U*rt+Q*zt,y[et*3+1]=ee+V*rt+it*zt,y[et*3+2]=Tt+q*rt+lt*zt,_[et*3]=U*vt+Q*Ut+z*st,_[et*3+1]=V*vt+it*Ut+A*st,_[et*3+2]=q*vt+lt*Ut+P*st,w[et*2]=C/br*5,w[et*2+1]=Vt;let Nt=.8*nt(1-(y[et*3+1]-le)/(n[T]*.5))*nt(.35-Ut*1.2);W>0&&(Nt=Math.max(Nt,.85*W*this.tree[O+7]*nt(-Ut*1.35-.05)));for(let pt=M[T*2];pt<M[T*2+1];pt++){let At=this.pairs[pt]*3,Xt=Math.hypot(y[et*3]-e[At],(y[et*3+1]-e[At+1])*1.08,y[et*3+2]-e[At+2])-n[At/3];Nt=Math.max(Nt,nt(1-Xt/(n[T]*.6)))}v[et]=Nt}let jt=i[T]<_t-.4,B=.62*k(1.4,.1,i[T]-n[T]-(jt?le:Math.max(le,_t)))*(jt?.8:k(-.5,-.12,le))*(T&&T<t?1:0);for(let C=0;C<5;C++){let $=(C-2)*.5*(n[T]*1.75+.06),et=mt+U*$-.1*n[T],ut=Tt+q*$+.1*n[T],rt=T*5+C;R[rt*3]=et,R[rt*3+1]=r.height(et,ut)+.035,R[rt*3+2]=ut,I[rt*4]=I[rt*4+1]=I[rt*4+2]=0,I[rt*4+3]=C===0||C===4?0:C===2?B:B*.72}}for(let T of["position","normal","uv","aTouch"])p.attributes[T].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}poseTree(t,e){let i=this.tree,n=this.c,s=this.headLength,r=this.up3||(this.up3=new G),o=this.side3||(this.side3=new G),h=this.to3||(this.to3=new G),l=this.head.position,c=this.route,u=this.ahead3||(this.ahead3={}),d=1;for(;d<this.rings&&this.s[d]<.5;)d++;if(r.set(i[3],i[4],i[5]),h.set(n[0]-n[d*3],n[1]-n[d*3+1],n[2]-n[d*3+2]).normalize(),c&&c.u<c.end-.2&&!this.hang){this.along(Math.min(c.end,c.u+.4),u);let g=this.r[0]*En;o.set(u.x+u[1]*g-n[0],u[0]+u[2]*g-n[1],u.z+u[3]*g-n[2]).normalize(),h.add(o).normalize()}if(this.lookAt){o.set(this.lookAt.x-l.x,(this.lookAt.y??0)+.15-l.y,this.lookAt.z-l.z).normalize();let g=Math.acos(nt(h.dot(o),-1,1));h.lerp(o,Math.min(1,.75/Math.max(g,.01))).normalize()}else this.hang&&(o.crossVectors(r,h),h.addScaledVector(o,Lt(this.time*.3,3)*.7*this.hang).addScaledVector(r,Lt(this.time*.23,13)*.3*this.hang).normalize());let f=this.way3||(this.way3=new G(Math.cos(this.headYaw),0,Math.sin(this.headYaw)));f.lerp(h,1-Math.exp(-(this.dart?30:9)*t)).normalize(),r.addScaledVector(f,-r.dot(f)).normalize(),o.crossVectors(r,f);let x=this.basis||(this.basis=new Wt),m=this.turn3||(this.turn3=new Ai);m.setFromRotationMatrix(x.makeBasis(o,r,f)),this.head.quaternion.slerp(m,e),l.x=Y(l.x,n[0]+r.x*.035*s,e),l.y=Y(l.y,n[1]+r.y*.035*s,e),l.z=Y(l.z,n[2]+r.z*.035*s,e),e>.5&&(Math.hypot(f.x,f.z)>.2&&(this.headYaw=ph(this.headYaw,Math.atan2(f.z,f.x),9*t)),this.pitch=0)}pose(t){let e=this.speed>.1?this.travel+qt(this.heading-this.travel)*.45+nt(this.spin*.07,-.35,.35)+Lt(this.time*.8,21)*.09:this.travel+Lt(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+nt(qt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+qt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),!this.high&&this.headSpace(this.headYaw)<0){let u=-9,d=this.headYaw;for(let f=0;f<=40;f++)for(let x of[1,-1]){let m=this.headYaw+x*f*.04,g=Math.min(0,this.headSpace(m))-Math.max(0,Math.abs(qt(m-this.travel))-1.1);g>u+1e-4&&(u=g,d=m)}this.headYaw=ph(this.headYaw,d,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.height(n.x,n.z),_t-.05-this.sunk),r=this.y[0]+.035*i,o=Math.atan2(s+i*.165-r,i*.7),h=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,l=Math.max(o,this.dead?-.4:Math.max(-.32-.3*k(0,.5,this.sunk),h)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+Lt(this.time*.4,9)*.05),c=l;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-r,this.brow[u]))));this.pitch=Et(this.pitch,c,c>l?24:12,t),this.head.position.set(this.pos.x,r,this.pos.z),this.head.scale.setScalar(i),If.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.high>0?this.poseTree(t,this.high):this.way3=null,this.headShade.position.set(Y(this.pos.x,n.x,.5),s+.05,Y(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=r-s<.8&&s>_t-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(nt(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,r=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let h=0;h<n;h++){let l=h/(n-1),c=Math.max(0,l-.58)/.42,u=(o?1:-1)*c*c*.1,d=.9+l*s,f=-.012+r*l*l*s*.8,x=Y(.017,.004,l);for(let m=0;m<2;m++)i.setXYZ((o*n+h)*2+m,u+(m?x:-x),f,d)}i.needsUpdate=!0}};var Df=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function Y1(a){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let h=0;h<420;h++){let l=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,l,c,c*.6,i()*3,0,ct),e.fill()}let s=new pi(t);s.mapping=er,s.colorSpace=He;let r=new lr(a),o=r.fromEquirectangular(s).texture;return s.dispose(),r.dispose(),o}var Yc=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,m)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let g=n.createRadialGradient(10,62,4,30,62,m);g.addColorStop(0,"#0d3f9e"),g.addColorStop(.45,"#1f7df2"),g.addColorStop(.72,"#46b4ff"),g.addColorStop(.86,"#0c1c44"),g.addColorStop(1,"#08090d"),n.fillStyle=g,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let p=-4;p<6;p++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+p*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let r=new pi(i);r.colorSpace=He;let o=new Ht,h=[],l=[],c=[];for(let x of[-1,1]){let m=h.length/3;h.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),l.push(0,1,1,1,0,0,1,0),c.push(m,m+2,m+1,m+1,m+2,m+3)}o.setAttribute("position",new wt(h,3)),o.setAttribute("uv",new wt(l,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new hi(u,1).setUsage(mi)),this.phase=u;let d=de(new ue({map:r,side:fe,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:r,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new Ze(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let f=Pe(6);this.list=Array.from({length:e},()=>({a:f()*ct,x:f.range(-22,22),z:f.range(-14,14),y:f.range(1,2.6),t:f()*50,flap:0}))}update(t,e,i){let n=new Re,s=1-k(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((r,o)=>{r.t+=t;let h=k(.2,.7,Lt(r.t*.6,o));r.flap+=t*Y(19,3,h),this.phase[o]=Y(Math.sin(r.flap)*1.15+.3,.32,h*.8),r.a+=Lt(r.t*.55,o*7)*t*3.4;let l=Math.hypot(r.x-e.x,r.z-e.z);l>15&&(r.a+=Math.sin(Math.atan2(e.z-r.z,e.x-r.x)-r.a)*t*2.4),l>36&&(r.x=e.x+Math.cos(o*2.4)*24,r.z=e.z+Math.sin(o*2.4)*24),r.x+=Math.cos(r.a)*t*2.1,r.z+=Math.sin(r.a)*t*2.1;let c=Math.max(i.groundHeight(r.x,r.z),_t)+1.5+Lt(r.t*.4,o*3)*1.2+Math.sin(r.flap)*.05;r.y=Et(r.y,c,3,t),n.position.set(r.x,r.y,r.z),n.rotation.set(-.2,Math.PI/2-r.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},jc=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new Ze(i[n],de(new an({map:e.map,side:fe,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Re,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let r of this.list){r.t-=t;let o=1;if(r.state==="wait"){if(r.t<=0){let h=Math.random()*ct,l=2+Math.sqrt(Math.random())*13;r.x=e.x+Math.cos(h)*l,r.z=e.z+Math.sin(h)*l,r.y=7+Math.random()*3,r.a=Math.random()*ct,r.p=Math.random()*ct,r.size=.26+Math.random()*.24,r.rate=2.1+Math.random()*.9,r.state="fall",r.born=0}o=0}else if(r.state==="fall"){r.p+=t*r.rate,r.born+=t,o=k(0,.5,r.born);let h=Math.cos(r.p);r.x+=(Math.cos(r.a)*h*1.25+.28)*t,r.z+=(Math.sin(r.a)*h*1.25+.19)*t,r.y-=(.55+.75*h*h)*t,r.a+=t*.35,r.tip=Math.sin(r.p)*.75;let l=i.height(r.x,r.z),c=l<_t-.03,u=Math.max(l,_t)+.03;r.y<=u&&(r.y=u,r.state=c?"float":"rest",r.t=14+Math.random()*12,c&&n.ripple(r.x,r.z,.22))}else{if(r.tip=Et(r.tip,0,5,t),o=k(0,1.5,r.t),r.state==="float"&&Se(r.x,r.z)<1)r.a+=t*.05,r.y=_t+.02;else if(r.state==="float"){let h=r.x-xi(r.z);r.z+=.42*t,r.x=xi(r.z)+h*(1-t*.05)+Math.sin(r.p+=t)*.03*t,r.a+=t*.22,r.y=_t+.025+Math.sin(r.p*1.7)*.008,i.height(r.x,r.z)>_t&&(r.state="rest")}r.t<=0&&(r.state="wait",r.t=Math.random()*5)}o&&(s.position.set(r.x,r.y,r.z),s.rotation.set(r.tip||0,-r.a,(r.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(r.size||0))),s.updateMatrix(),this.sets[r.i%2].setMatrixAt(r.i>>1,s.matrix)}for(let r of this.sets)r.instanceMatrix.needsUpdate=!0}},$c=class{constructor(t){let e=new Js(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:te.uTime},this.mesh=new Qt(e,new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:fe,blending:Ki,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=te.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=Et(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(te.uTime.value*4.2)),this.mesh.visible=this.show>0}};function j1(a){let e=Pe(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Ht;n.setAttribute("position",new ie(i,3));let s={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun,uAt:{value:new G},uScale:{value:1},uShow:{value:1},uTint:{value:new $t(1,.95,.7)}},r=new $i(n,new Ce({uniforms:s,transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));r.frustumCulled=!1,a.add(r);let o=new Ye(1,1),h=new Ze(o,new Ce({uniforms:s,transparent:!0,depthWrite:!1,side:fe,blending:Ki,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),l=new Wt;for(let c=0;c<40;c++)l.makeScale(e.range(.8,2.8),1,1),l.setPosition(e.range(-50,50),0,e.range(-50,50)),h.setMatrixAt(c,l);return h.frustumCulled=!1,h.renderOrder=4,a.add(h),{motes:r,shafts:h,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Hh=class{constructor(t,e){this.renderer=new uh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=bo,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kr,this.scene=new Or,this.scene.background=new $t(4875334),this.scene.fog=new Br(4875334,.02),this.camera=new di(46,1,.3,170),this.focus=new G,this.tier=e,this.quality=Df[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;te.uGobo.value=jd();let s=!0,r=()=>{s&&!Es.warm(this.tier>1,12)&&setTimeout(r,4)};setTimeout(r);try{this.assets=await of(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=Y1(n),i.environmentIntensity=.62,this.sun=new Zr(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let h=new jr(12179124,4867110,2.3);i.add(h),this.weather=new Eh(i,this.sun,h),this.terrain=new xh,this.trail=new mh;let l=Jd(this.terrain,o);i.add(l,tf(this.terrain,o)),this.ring=ef(this.terrain,o),i.add(this.ring),this.flora=new Sh(i,this.terrain,this.assets),this.water=new yh(i),this.pool=new bh(i,this.terrain,this.assets,this.water),this.python=new Oh(i,this.terrain,this.trail),this.butterflies=new Yc(i),this.air=j1(i),this.drift=new jc(i,this.flora.litter),this.beacon=new $c(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return Es.warm(this.tier>1,t)}setTier(t,e){if(t=nt(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=Df[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let r=i*2/this.quality.shadow,o=ra,h=new G(0,0,1).cross(o).normalize(),l=o.clone().cross(h),c=new G(t,0,e),u=Math.round(c.dot(h)/r)*r,d=Math.round(c.dot(l)/r)*r;n.target.position.copy(h).multiplyScalar(u).addScaledVector(l,d),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(l)}update(t,e,i){this.time+=t,te.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),te.uFocus.value.copy(this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var Vh=9;function $1(){let a=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),r=(u,d)=>(a.push(...u),t.push(...d),a.length/3-1);for(let u=0;u<=18;u++){let d=u/18,f=.5-d*.78,x=Math.max(.004,.165*s(d*.93)+.028*k(.55,1,d)),m=Math.max(.004,.082*s(d*.96)+.008*k(.6,1,d));for(let g=0;g<=12;g++){let p=g/12*ct,v=Math.cos(p),M=Math.sin(p),y=.9+.1*Math.sin(d*60+g%2*3),_=k(.15,.85,v),w=k(-.1,-.9,v),R=[Y(.62,.16,_),Y(.58,.2,_),Y(.36,.08,_)].map((b,S)=>Y(b,[.86,.84,.74][S],w)*y),I=Math.max(k(.045,.02,Math.abs(d-.27)),k(.05,.02,Math.abs(d-.6))*.9,k(.04,.015,Math.abs(d-.93))*.7)*(1-w*.7);R=R.map(b=>b*(1-.84*I)),r([M*m,v*x+.006*Math.sin(d*3),f],R)}}for(let u=0;u<18;u++)for(let d=0;d<12;d++){let f=u*13+d;e.push(f,f+1,f+12+1,f+1,f+12+2,f+12+1)}let o=(u,d,f)=>{let x=u.map(([m,g,p],v)=>r([m,g,p],v===0?d:f));for(let m=1;m<x.length-1;m++)e.push(x[0],x[m],x[m+1])},h=[.62,.15,.06],l=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],h,l),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],h,l),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],h,l);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],h,l),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],h,l);for(let u of[-1,1])for(let[d,f,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let m=r([u*(f+.004),.035,.385],x),g=a.length/3;for(let p=0;p<=10;p++)r([u*(f-.01),.035+Math.sin(p/10*ct)*d,.385+Math.cos(p/10*ct)*d],x);for(let p=0;p<10;p++)e.push(m,g+p,g+p+1)}let c=new Ht;return c.setAttribute("position",new wt(a,3)),c.setAttribute("color",new wt(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var Gh,Wh=class{constructor(t,e){this.scene=t,this.terrain=e,Gh||(Gh={g:$1(),m:de(new ue({vertexColors:!0,side:fe,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=Gh.g.clone();this.swim=new hi(new Float32Array(Vh*3),3).setUsage(mi),i.setAttribute("aSwim",this.swim),this.mesh=new Ze(i,Gh.m,Vh),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new Re,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:Vh},(n,s)=>{let r={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{r.gone=!0,r.away=14+Math.random()*8}};return this.settle(r),r})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*ct,s=Math.sqrt(Math.random())*(Pt.r-2.2);if(t.x=Pt.x+Math.cos(n)*s,t.z=Pt.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*ct,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=_t-Y(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-Pt.x,n.z-Pt.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let r=this.o,o=this.t;for(let h of this.fish){if(h.gone){h.away-=t,h.away<=0&&s>4&&this.settle(h,e),r.scale.setScalar(0),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix);continue}n=i&&Math.hypot(h.x-i.x,h.z-i.z,h.y-i.y)-i.noise*2<Math.hypot(h.x-e.x,h.z-e.z,h.y-e.y)-e.noise*2?i:e;let l=h.x-n.x,c=h.z-n.z,u=Math.hypot(l,c,(h.y-n.y)*1.4),d=1.7+n.noise*2.9;h.fear=u<d?Math.min(1,h.fear+t*5):Math.max(0,h.fear-t*.7);let f=Se(h.x+Math.cos(h.yaw)*.7,h.z+Math.sin(h.yaw)*.7),x=this.fish[(h.i+3)%Vh],m=h.yaw+Lt(o*.32+h.i*7.7,h.i*3.1)*1.5;!x.gone&&h.i%3&&(m+=nt(qt(Math.atan2(x.z-h.z,x.x-h.x)-h.yaw),-.6,.6)*k(1.2,3,Math.hypot(x.x-h.x,x.z-h.z))*.7),h.fear>.2&&(m=Math.atan2(c,l)+Lt(o*1.3,h.i*5)*.9);let g=Math.atan2(Pt.z-h.z,Pt.x-h.x);f>-1.9&&(m+=qt(g+(h.i%2?.9:-.9)-m)*k(-1.9,-1.1,f));let p=nt(qt(m-h.yaw)*3,-1,1)*(1.5+h.fear*5.5);h.yaw=qt(h.yaw+p*t),h.bend=Et(h.bend,nt(-p*.13,-.5,.5),9,t);let v=.45+.55*k(-.2,.4,Lt(o*.7,h.i*9));h.speed=Et(h.speed,h.fear>.2?4.1:.55*v+.12,h.fear>.2?9:2,t),h.x+=Math.cos(h.yaw)*h.speed*t,h.z+=Math.sin(h.yaw)*h.speed*t;let M=Se(h.x,h.z)+.95;M>0&&(h.x+=Math.cos(g)*M,h.z+=Math.sin(g)*M);let y=this.terrain.groundHeight(h.x,h.z),_=nt(Y(y+.45,_t-.35,.5+.5*Lt(o*.13+h.i*4,h.i)),y+.28,_t-.22),w=h.y;h.y=Et(h.y,_,1.1,t),h.pitch=Et(h.pitch,nt((h.y-w)/Math.max(t,.001)*.8,-.5,.5),4,t),h.phase+=(4+h.speed*9)*t,this.swim.setXYZ(h.i,h.phase,.16+.13*k(.3,2.5,h.speed),h.bend),r.position.set(h.x,h.y,h.z),r.rotation.set(-h.pitch,Math.PI/2-h.yaw,h.bend*.3),r.scale.setScalar(h.size),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var pa=_t-.36*Gi,Z1=60,zf=2.4,K1=14,J1=.05,ma=12,Lf=new kn,Q1=new Wt,Uf=new oi,qh=class{constructor(t,e,i){ya(this,"near",(t,e)=>{if(this.state==="away")return 9;let i=this.croc,n=i.p,s=this.world.python;if(Math.abs(t-i.x)>9||Math.abs(e-i.z)>9)return 9;let r=9,o=s.y&&Math.abs(t-s.pos.x)+Math.abs(e-s.pos.z)<5?s.y[0]:null,h=s.headLength*.22+.04;for(let l=0;l<n.length-1;l++){let c=n[l],u=n[l+1],d=u.x-c.x,f=u.z-c.z,x=nt(((t-c.x)*d+(e-c.z)*f)/(d*d+f*f+1e-6)),m=Math.hypot(t-c.x-d*x,e-c.z-f*x),g=Y(i.w[l],i.w[l+1],x);if(m-g>r)continue;let p=m-g;if(o!==null){let v=Math.abs(o-Y(c.y,u.y,x))/(Y(i.h[l],i.h[l+1],x)+h);if(v>=1)continue;p=m-g*Math.sqrt(1-v*v)+k(.72,1,v)*2}p<r&&(r=p)}return Math.min(9,r)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.blood=new kh(t.scene,t.terrain,t.water),this.croc=new Es(t.scene,t.terrain,t.tier>1),this.state="away",this.t=0,this.time=0,this.aware=0,this.cool=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.terrain.guest=this.near,this.terrain.hulk=null,t.guest=this.croc,t.renderer.compileAsync?.(this.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){this.blood.dispose(),this.croc.gore.value=0,this.croc.grip=this.world.python.held=null,this.terrain.hulk=this.terrain.guest=this.world.guest=null,this.croc.dispose()}site(){let t=this.terrain,e=(r,o)=>{let h=Pt.r;for(let l=0;l<8;l++)h+=(o-Se(Pt.x+Math.cos(r)*h,Pt.z+Math.sin(r)*h))*.8;return[Pt.x+Math.cos(r)*h,Pt.z+Math.sin(r)*h]},i=null,n=-1e9,s=[[-1.3,-3],[-1.02,-1.7],[-.76,-.35],[-.5,.95],[-.22,1.95],[.08,2.25],[.38,1.95],[.66,.95],[.92,-.4],[1.16,-1.8],[1.36,-3]];for(let r=0;r<48;r++)for(let o of[1,-1]){let h=r/48*ct,l=s.map(([f,x])=>e(h+f*o,x)),c=9,u=0;for(let f=0;f<l.length;f++){let x=l[f],m=l[Math.min(f+1,l.length-1)];for(let g=0;g<3;g++){let p=Y(x[0],m[0],g/3),v=Y(x[1],m[1],g/3);c=Math.min(c,t.still(p,v),Hi(p,v)+.2),f>2&&f<7&&(u=Math.max(u,Math.abs(t.height(p,v)-t.height(l[5][0],l[5][1]))))}}let d=Math.min(c,1.7)-u*.8;d>n&&(n=d,i={lane:l,stop:5,room:c,steep:u})}return i.room>1?i:null}get biting(){return this.state==="lunge"||this.state==="hold"||this.state==="release"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="away"||this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return Lf.setFromProjectionMatrix(Q1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),Lf.intersectsSphere(Uf.set(Uf.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,r=s.c,o=9,h=-1;for(let l=0;l<=s.rings;l+=2){let c=Math.hypot(r[l*3]-t,r[l*3+2]-e)-s.r[l];c<o&&Math.abs(r[l*3+1]-i)<n&&(o=c,h=l)}return this.at=h,o}swim(t,e,i,n,s=-3.1){let r=this.croc,o=i,h=Se(r.x,r.z),l=Math.atan2(Pt.z-r.z,Pt.x-r.x);if(h>s-1.4&&Math.cos(e-l)<.2&&(e=qt(l+nt(qt(e-l),-1.2,1.2)*(1-k(s-1.4,s,h)*.6))),!this.biting){let u=r.head,d=r.yaws[0],f=Math.min(this.body(u.x+Math.cos(d)*.4,u.z+Math.sin(d)*.4,u.y),this.body(u.x+Math.cos(d)*1.5,u.z+Math.sin(d)*1.5,u.y)+.2);f<.7&&(o*=k(.05,.7,f),!this.angry&&f<.3&&(o=-.35,e=r.yaw+this.side*.8))}let c=nt(qt(e-r.yaw)*2.2,-1,1)*n;this.biting||(c*=this.berth(Math.sign(c))),r.turn=Et(r.turn,c,4,t),r.speed=Et(r.speed,o*(1-.55*k(.5,2,Math.abs(qt(e-r.yaw)))),o>r.speed?this.state==="lunge"?9:1.4:2.2,t),r.stand=0,h>s&&!this.biting&&(r.x+=Math.cos(l)*Math.min(h-s,t*.9),r.z+=Math.sin(l)*Math.min(h-s,t*.9))}berth(t){let e=this.croc,i=-Math.sin(e.yaw)*t,n=Math.cos(e.yaw)*t,s=9;for(let[r,o]of[[0,1],[1,1],[6,-1],[9,-1],[12,-1]]){let h=e.p[r],l=e.w[r]+.15;s=Math.min(s,this.body(h.x+i*l*o,h.z+n*l*o,h.y,.8))}return k(-.05,.45,s)}follow(t,e,i){let n=this.bank.lane,s=this.croc,r=n[Math.min(this.step,n.length-1)],o=Math.hypot(r[0]-s.x,r[1]-s.z);o<1&&this.step<e&&this.step++;let h=Math.atan2(r[1]-s.z,r[0]-s.x),l=qt(h-s.yaw),c=s.head,u=s.yaws[0],d=Math.sign(l),f=-Math.sin(s.yaw)*d,x=Math.cos(s.yaw)*d,m=k(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),g=9;for(let M of[0,1,2]){let y=s.p[M],_=s.w[M]+.25;g=Math.min(g,this.body(y.x+f*_,y.z+x*_,y.y)-.05)}for(let M of[4,6,8,10]){let y=s.p[M],_=s.w[M]+.2;g=Math.min(g,this.body(y.x-f*_,y.z-x*_,y.y)-.05)}this.shut=Math.min(m,k(0,.4,g));let p=9;for(let M of[1,2,3,4])p=Math.min(p,this.body(s.p[M].x,s.p[M].z,s.p[M].y)-s.w[M]);let v=m<.2&&this.body(s.p[ma].x-Math.cos(s.yaws[ma-1])*.4,s.p[ma].z-Math.sin(s.yaws[ma-1])*.4,s.p[ma].y)>.3;return s.turn=Et(s.turn,nt(l*1.8,-.62,.62)*(.25+.75*m)*k(0,.4,g),9,t),s.speed=Et(s.speed,v?-.35:i*m*k(-.12,.12,p)*(1-.7*k(.6,1.6,Math.abs(l))),4,t),this.step>=e&&o<1}update(t,e,i){let n=this.croc,s=this.terrain,r=this.world.python,o=r.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let h=Math.hypot(o.x-Pt.x,o.z-Pt.z);if(this.state==="away"){this.terrain.hulk=null,this.time>Z1&&!i&&h>Pt.r+3&&(h>36||!this.seen(Pt.x,_t,Pt.z,Pt.r+1))&&this.arrive();return}n.group.visible=Math.hypot(n.x-this.world.camera.position.x,n.z-this.world.camera.position.z)<52;let l=n.head,c=o.x-l.x,u=o.z-l.z,d=Math.hypot(c,u),f=Se(o.x,o.z)<-.35,x=r.y[0],m=this.state==="bask"||this.state==="haul"?.45:1;f&&!i&&this.cool<=0&&!this.biting?this.aware=nt(this.aware+t*m*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,d/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&n.group.visible&&h<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc","seen"));let g=this.state==="float"||this.state==="sink",p=0,v=0,M=0,y=pa;if(n.shake=0,n.thrash=0,g)if(this.aware>=1)this.stalk();else{let w=this.state==="sink",R=Math.max(0,Lt(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let S=Math.random()*ct,T=Math.random()*2.2;this.x=Pt.x+Math.cos(S)*T,this.z=Pt.z+Math.sin(S)*T}let I=Math.atan2(this.z-n.z,this.x-n.x),b=Math.hypot(this.x-n.x,this.z-n.z)<1.3;this.swim(t,b?n.yaw:I,b?0:w?.5:.35+R*.5,.55),y=w?s.groundHeight(n.x,n.z)+.1:pa,this.aware>.35&&(p=nt(qt(Math.atan2(u,c)-n.yaw),-.6,.6)*k(.35,.8,this.aware)),w&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(l.x,l.y+.1,l.z,.02+Math.random()*.03),this.t>this.long&&(!w&&this.time>this.sun&&this.bank&&!f&&this.free()?this.go("haul"):this.go(w?"float":"sink",w?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=k(.1,.5,n.p[2].y-(_t-.1*Gi)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>45&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=Et(n.speed,0,4,t),n.turn=Et(n.turn,0,4,t),n.stand=0;let w=qt(Math.atan2(u,c)-n.yaw),R=d<5.6+r.headLength&&!i;M=k(8,11,this.t)*(.5+.1*Math.sin(this.time*.7)),v=M,R?(this.hiss||(this.hiss=.01,this.sound.hiss(l.x,l.z),this.tell("croc","hiss")),this.hiss+=t,p=nt(w,-.85,.85),v=.6,M=.75,this.hiss>1.1&&d<1.9+r.headLength*.5&&Math.abs(w)<1&&this.cool<=0&&(this.go("snap"),this.aim=w,this.sound.snap(l.x,l.z,1))):this.hiss&&(this.hiss+=t,d>9&&(this.hiss=0,this.t>12&&(this.t=this.long))),(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let w=this.t,R=this.pick(2.4);R>=0&&w<.3&&(this.aim=qt(Math.atan2(r.c[R*3+2]-l.z,r.c[R*3]-l.x)-n.yaw)),p=nt(this.aim,-.9,.9),v=.15,M=w<.4?1.1:0,n.speed=Et(n.speed,w<.4?6:0,16,t),n.stand=1,R>=0&&(n.grip={s:r.s[R],room:1.1}),w>.1&&w<.45&&this.touch(.2)?this.seize(28,!0):w>.75&&(this.cool=7,this.go("leave"))}else if(this.state==="leave"){let w=this.bank.lane;if(!this.step){let R=1e9;w.forEach((I,b)=>{let S=Math.hypot(I[0]-n.x,I[1]-n.z);S<R&&b<w.length-1&&(R=S,this.step=b+1)})}n.stand=k(.1,.5,n.p[2].y-(_t-.1*Gi)),(this.follow(t,w.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10)),this.aware>=1&&Se(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let w=Math.atan2(u,c),R=Math.abs(qt(w-n.yaw));if(this.swim(t,w,R<.9?Y(.35,1.3,k(0,zf,this.t))*k(2.2,3.8,d):0,1.05,-2.4),p=nt(qt(w-n.yaw),-.6,.6),y=nt(x+.05,s.groundHeight(n.x,n.z)+.2,pa+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let I of[1,3])n.p[I].y>_t-.7*Gi&&this.world.water.ripple(n.p[I].x+(Math.random()-.5)*.6,n.p[I].z+(Math.random()-.5)*.6,.9);for(let I=0;I<3;I++)this.world.pool.bubble(l.x+(Math.random()-.5)*.3,l.y+.1,l.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!f||i?this.calm(i?"end":"lost",6):this.t>zf&&R<.3&&d<6.8?(this.go("lunge"),this.sound.lunge(l.x,l.z),l.y>_t-.8*Gi&&this.world.water.splash(l.x,l.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let w=this.pick(4),R=Math.max(0,w)*3,I=this.mouth(w),b=w<0?o.x:r.c[R],S=w<0?o.z:r.c[R+2],T=w<0?x:r.c[R+1],E=Math.atan2(S-n.p[1].z,b-n.p[1].x),D=Math.hypot(b-I.x,S-I.z);this.swim(t,E,9.4,1.25,-2.2),n.speed=Math.max(n.speed,1),p=nt(qt(E-n.yaw),-.45,.45),y=nt(T-J1+.05,s.groundHeight(n.x,n.z)+.2,pa+.3),n.quick=3,M=1.15*k(0,.16,this.t),n.thrash=1;let z=Se(n.x,n.z)+1.9;if(z>0){let A=Math.atan2(Pt.z-n.z,Pt.x-n.x);n.x+=Math.cos(A)*z,n.z+=Math.sin(A)*z}n.grip=w<0?null:{s:r.s[w],room:1.2},D<1.6&&(n.speed=Math.min(n.speed,1+D*5)),!i&&this.touch(.16)?this.seize(r.s[w]<r.length*.45?45:25,!1):(this.t>.78||Se(o.x,o.z)>.5)&&(this.sound.snap(l.x,l.z,.7),this.calm(i?"end":"missed",8))}else if(this.state==="hold"){let w=this.hurt,R=this.loop(w.s),I=this.t;n.speed=Et(n.speed,0,9,t),n.turn=Et(n.turn,0,6,t),n.shake=k(.08,.25,I)*k(1.15,.8,I)*.8,p=this.held,M=2*Math.asin(Math.min(.95,.8*r.r[R]/this.far))/.78,y=n.level[0],r.speed*=Math.exp(-6*t),I>1.15&&this.go("release"),!this.ashore&&(this.wisp=(this.wisp||0)-t)<0&&(this.wisp=.11,this.blood.puff(r.c[R*3]+(Math.random()-.5)*.5,r.c[R*3+1]+(Math.random()-.3)*.4,r.c[R*3+2]+(Math.random()-.5)*.5,.2+Math.random()*.2,.6,7,(Math.random()-.5)*.9,.05,(Math.random()-.5)*.9))}else if(this.state==="release"){M=this.t<.5?1.1:Y(1.1,0,k(.5,1.3,this.t)),p=this.held,n.shake=0;let w=1;for(let R of[6,9,12]){let I=n.p[R];w=Math.min(w,k(-.02,.5,this.body(I.x-Math.cos(n.yaw)*.5,I.z-Math.sin(n.yaw)*.5,I.y,.8)-n.w[R]))}n.speed=Et(n.speed,this.t>.15?-1.5*w:0,6,t),n.turn=Et(n.turn,0,6,t),y=n.level[0],this.ashore&&(n.stand=1),this.t>1.5&&(this.cool=K1,this.aware=0,this.ashore?(this.cool=7,this.go("leave")):(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=Pt.x*2-o.x,this.z=Pt.z*2-o.z,this.hop=9,this.t=.2))}n.look=Et(n.look,p,this.state==="snap"?18:2.6,t),n.nod=Et(n.nod,v,4,t),n.gape=Et(n.gape,M,this.biting||this.state==="snap"?22:1.8,t),n.goal=y,n.quick=this.state==="lunge"?3:this.angry?1.6:.7;let _=n.press;if(!this.biting){let w=Math.min(1,t*5),R=n.swim;n.x+=nt(_.x*w,-t*.7,t*.7)*R,n.z+=nt(_.z*w,-t*.7,t*.7)*R,n.level[0]+=nt(_.y*2,-.8,.8)*t*R}_.x=_.y=_.z=0,n.move(t),this.clasp(t),s.hulk=h<26?n:null,n.gore.value=Math.max(0,n.gore.value-t*(n.swim>.5?.16:.06)),this.blood.update(t,r)}loop(t){let e=this.world.python,i=1;for(;i<e.rings-1&&e.s[i]<t;)i++;return i}mouth(t){let e=this.world.python;return this.far=nt((t<0?.4:e.r[t])*1.95,.85,1.35),this.croc.maw(this.far,this.m||(this.m=new G))}pick(t){let e=this.world.python,i=this.croc,n=i.yaws[0],s=Math.cos(n),r=Math.sin(n),o=this.mouth(-1),h=e.headLength+.75,l=e.length*.62,c=t,u=-1;for(let d=4;d<e.rings-4;d+=2){let f=e.s[d];if(f<h)continue;if(f>l)break;let x=d*3,m=e.c[x]-o.x,g=e.c[x+2]-o.z,p=e.c[x+9]-e.c[x-9],v=e.c[x+11]-e.c[x-7],M=Math.hypot(p,v)||1,y=Math.abs(p*s+v*r)/M;if(y>.86)continue;let _=Math.hypot(m,g)+y*.5+f*.05+(this.mark!==void 0&&Math.abs(f-this.mark)<.5?-.35:0);_<c&&(c=_,u=d)}return this.mark=u<0?void 0:e.s[u],this.prey=u}touch(t){let e=this.world.python,i=this.prey??-1;if(i<0)return!1;let n=i*3,s=this.mouth(i);return Math.hypot(e.c[n]-s.x,e.c[n+2]-s.z)<e.r[i]*.45+t&&Math.abs(e.c[n+1]-s.y)<e.r[i]+.3}seize(t,e){let i=this.world.python,n=this.croc,s=this.prey,r=s*3,o=n.yaws[0],h=i.c[r-3]-i.c[r+3],l=i.c[r-1]-i.c[r+5];this.ashore=e,this.held=n.look;let c=Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1;this.hurt=this.blood.open(i.s[s],c,i.r[s],1),this.hurt.film=.25,i.held={s:i.s[s],x:0,z:0,low:i.y[s]-.02,y:i.y[s],k:0},n.grip={s:i.s[s],room:1.2},n.gore.value=1,this.blood.burst(i.c[r],i.c[r+1],i.c[r+2],i.r[s]),this.go("hold"),this.bite(t)}clasp(t){let e=this.world.python,i=this.croc,n=e.held;if(n){let r=this.loop(n.s),o=r*3;if(this.state==="hold"){let h=this.mouth(r),l=h.x-e.c[o],c=h.z-e.c[o+2],u=k(0,.15,this.t);n.x+=l*.9*u,n.z+=c*.9*u;let d=Math.hypot(n.x,n.z);d>.6&&(n.x*=.6/d,n.z*=.6/d);let f=this.terrain.groundHeight(h.x,h.z)+e.r[r]+.17*Gi;n.y=Math.max(h.y,f),n.k=u,n.low=Math.min(f,n.low+t*1.6);let x=Y(.35,1,u);i.carry(-l*x,nt((e.c[o+1]-h.y)*x,-t*4,t*4),-c*x,t)}else{let h=Math.exp(-5*t);n.x*=h,n.z*=h,n.low-=t*1.2,n.k*=Math.exp(-3*t),n.k<.01&&Math.hypot(n.x,n.z)<.004&&n.low<this.terrain.groundHeight(e.c[o],e.c[o+2])&&(e.held=null)}}let s=i.grip;if(s&&this.state!=="hold"&&this.state!=="lunge"&&this.state!=="snap"){let r=i.p[0],o=i.p[1],h=o.x-r.x,l=o.z-r.z,c=!0;for(let u=0;u<=e.rings&&c;u+=2){if(Math.abs(e.s[u]-s.s)>s.room)continue;let d=e.c[u*3],f=e.c[u*3+2],x=nt(((d-r.x)*h+(f-r.z)*l)/(h*h+l*l+1e-6));Math.hypot(d-r.x-h*x,f-r.z-l*x)<Y(i.w[0],i.w[1],x)+e.r[u]+.02&&Math.abs(e.y[u]-r.y)<.3+e.r[u]&&(c=!1)}c&&(i.grip=null)}}arrive(){let t=this.croc,e=this.world.python.pos,i=Math.atan2(Pt.z-e.z,Pt.x-e.x);t.place(Pt.x+Math.cos(i)*1.2,Pt.z+Math.sin(i)*1.2,Math.random()*ct,pa),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return this.bank.lane.every(([t,e])=>this.body(t,e,_t,9)>2.8)}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=Pt.x,this.z=Pt.z,this.hop=5,this.t=.2,this.tell("croc",t)}};var Xh=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Ae,this.body=new Ae,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*ct,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new Ah:new Rh,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),r=this.z-(e?.z??1e6),o=Math.hypot(s,r),h=Math.atan2(r,s);if(e&&!this.flee){let d=Math.cos(qt(this.yaw-(h+Math.PI))),f=(this.kind==="mouse"?8.4:6.6)*e.noise*Y(.72,1.12,d*.5+.5);this.fear=nt(this.fear+t*(o<f?1.1+(1-o/f)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let l=this.flee>0,c=(d,f)=>!i||i(this.x+Math.cos(d)*f,this.z+Math.sin(d)*f),u=d=>{let f=l?h+(Math.random()-.5)*.9:this.lure&&Math.random()<.75?Math.atan2(this.lure.z-this.z,this.lure.x-this.x)+(Math.random()-.5)*.7:Math.random()*ct;for(let x=0;x<9;x++){let m=f+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(m,d))return m}return null};if(this.kind==="frog"){if(this.hop){let m=this.hop;m.t+=t/m.time;let g=nt(m.t);this.x=Y(m.x0,m.x1,g),this.z=Y(m.z0,m.z1,g);let p=this.terrain.height(m.x1,m.z1);this.y=Math.max(Y(m.y0,p,g)+Math.sin(g*Math.PI)*m.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(g*Math.PI)*.5*k(0,.12,g)*k(1,.85,g),m.t>=1&&(this.hop=null,this.landed=.22,this.wait=l?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=Et(this.body.rotation.x,0,20,t),this.wait-=t,this.y=Et(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let m=l?2.9:n?1:1.5,g=u(m);g!=null?this.jump(g,m,l?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=!this.hop&&!this.flee,f=d&&this.wait<.18?1-this.wait/.18:0,x=Lt(this.t*.35,5);this.crouch=Et(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,f*.9,this.fear*.7),22,t),this.look=Et(this.look||0,d?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?nt(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*k(-.4,.2,Lt(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let d=0;l?(d=6.1,this.wait<=0&&(this.goal=u(3)??h+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),l||(d=this.run?1.9:0),n&&d&&(d=2.6),d&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=Et(this.speed,d,9,t),d&&(this.yaw+=qt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let f=k(.2,2.5,this.speed),x=!f&&Math.sin(this.t*.7)>.55?1:0;this.upright=Et(this.upright||0,Math.max(x,this.fear*.6)*(1-f),6,t),this.y=Et(this.y,this.terrain.height(this.x,this.z),18,t);let m=(1-f)*(1-this.fear),g=qt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=Et(this.bent||0,nt(-g*.07,-.5,.5),8,t),this.wash=Et(this.wash||0,this.upright>.5&&Lt(this.t*.5,4)>.1?m:0,6,t),this.gazed=Et(this.gazed||0,Lt(this.t*.6,8)*.7*m,9,t),this.model.pose({t:this.t,stride:this.stride,run:k(.1,.9,this.speed),gallop:k(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*k(-.1,.3,Lt(this.t*.9,2))*(.3+m),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function Ff(a){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=Pe(a?9:4),n=(o,h,l,c,u,d,f)=>{e.save(),e.translate(o,h),e.rotate(l);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),m=e.createLinearGradient(-u/2,0,u/2,0);m.addColorStop(0,`rgb(${d.map(g=>g*.62|0)})`),m.addColorStop(.45,`rgb(${d})`),m.addColorStop(1,`rgb(${d.map(g=>g*.74|0)})`),e.fillStyle=m,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let g=0;g<f;g++)e.fillRect(-u,c*(.34+g/f*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",f&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let h=o*(.86+i()*.28);return[88*h|0,66*h|0,47*h|0]};if(a){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let h=0;h<24;h++){let l=566-h*24+o*7;n(l,128-o*21+Math.max(0,l-430)*.1+Math.abs(l-300)*.05,-.42*k(300,560,l),112-o*13,34,s(.74+o*.05),0)}}let r=new pi(t);return r.colorSpace=He,r.anisotropy=4,r}var Yh=class{constructor(t){let e=g=>de(new ue({map:g,alphaTest:.5,side:fe,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let g of[1,-1]){let p=i.length/3;for(let v=0;v<=20;v++)for(let M=0;M<=8;M++){let y=v/20,_=M/8;if(i.push(g*(.02+y*2.75),.09*Math.sin(Math.min(1,_*1.7)*Math.PI)*(1-y*.6),.62-_*1.75),n.push(y,1-_),v<20&&M<8){let w=p+v*9+M;s.push(w,w+1,w+8+1,w+1,w+8+2,w+8+1)}}}let h=new Ht;h.setAttribute("position",new wt(i,3)),h.setAttribute("uv",new wt(n,2)),h.setIndex(s),h.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Qt(h,e(Ff(!1)));let l=[Ue([0,0,-.05],[.21,.18,.62]),Ue([0,.07,.6],[.135,.13,.19])],c=qn([0,.05,.74],[0,-.03,.86],.05,.012),u=tn(g=>qn([g*.1,-.12,-.05],[g*.15,-.38,.24],.05,.028)),d=tn(g=>qn([g*.15,-.38,.24],[g*.16,-.44,.4],.035,.008)),f=Ch((g,p,v)=>{let M=Ee(Ee(l[0](g,p,v),l[1](g,p,v),.13),c(g,p,v),.03);for(let y of[...u,...d])M=Ee(M,y(g,p,v),.03);return M},(g,p,v)=>{let M=1+Lt(g*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:p<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(g)-.112,p-.1,v-.68)<.034?[.01,.006,0]:p<-.02?[.3*M,.235*M,.15*M].map(y=>Math.sin(v*46+g*9)>.55?y*.3:y):[.115*M,.062*M,.028*M]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Ae;let x=new Qt(f,de(new ue({vertexColors:!0,roughness:.85}),{tag:"hawk"})),m=new Ye(1.5,1);m.rotateX(-Math.PI/2),m.rotateY(Math.PI),m.translate(0,.02,-.95),m.setAttribute("uv",new wt([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(m,e(Ff(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,r,o=0,h=0,l=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,h,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<c.count;d++){let f=Math.abs(u[d*3]);c.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(r-f*.5)*f*f*.16*l+f*f*.035*(1-l)+f*.06,u[d*3+2]-o*f*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var ga=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new Xh(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],te.uPools.value.forEach(t=>{t.z=0}),te.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);te.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<_t-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},$h=class extends ga{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return wi(t,e)<-1.9&&Hi(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*ge.x,n=(Math.random()*2-1)*ge.z;let r=this.python.pos;if(this.open(i,n)&&Math.hypot(i-r.x,n-r.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=Et(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,r=this.prey.reduce((h,l)=>Math.min(h,Math.hypot(l.x-s.x,l.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=r<1.9?.55:0,i.update(t);for(let h of[...this.prey]){h.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),h.hop&&!h.heard&&(h.heard=!0,this.sound.hop(h.x,h.z)),h.hop||(h.heard=!1);let l=i.snout;if(Math.hypot(h.x-l.x,h.z-l.z)<.62+i.girth){let c=this.capture(h);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else h.leaves&&(h.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(h),1),h.remove())}this.stream(t),this.pools();let o=i.snout;if(wi(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},jh=4.6,Zh=class extends ga{constructor(...e){super(...e,"survival");ya(this,"open",(e,i)=>Math.hypot(e,i)<Le-3&&Ms(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new Yh(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Wh(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.lurker=new qh(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.lurker.dispose()}populate(e=20,i=17){let n=this.python.pos;for(let s=0;s<60;s++){let r=Math.random()*ct,o=e+Math.random()*i,h=n.x+Math.cos(r)*o,l=n.z+Math.sin(r)*o;if(this.open(h,l)&&this.prey.every(c=>Math.hypot(c.x-h,c.z-l)>6)){let c=this.prey.filter(u=>u.kind==="frog").length;this.spawn(c<7&&(this.prey.length-c>=4||Math.random()<.64)?"frog":"mouse",h,l);return}}}climbing(e,i,n){let s=this.python,r=this.tree,o=()=>{let x=s.here,m=s.girth*En;return[s.pos.x+x[1]*m,x[0]+x[2]*m,s.pos.z+x[3]*m]},h=()=>[s.here[1],s.here[2],s.here[3]],l=()=>{let x=s.way3;return[x.x,x.y,x.z]},c=this.aloft;if(!c){this.tree=null;for(let v of this.terrain.perches){let M=Math.hypot(v.x-s.pos.x,v.z-s.pos.z);M<5.4&&M>v.o.r*1.4&&(this.tree=v)}if(this.tree&&!r&&this.tell("tree","near"),!this.tree||!i.dive||this.strike||s.climbing||s.slack>.3)return!1;let x=this.terrain,m=s.c,g=(v,M)=>{let y=0;for(let _=24;_<=s.rings;_+=5){let w=m[_*3]-v,R=m[_*3+2]-M,I=s.r[_]+s.girth;w<I&&w>-I&&w*w+R*R<I*I&&(y=Math.max(y,(m[_*3+1]+s.r[_]-x.height(v,M))*Math.sqrt(1-(w*w+R*R)/(I*I))))}return y},p=this.tree.up([s.pos.x,x.height(s.pos.x,s.pos.z)+s.girth*En,s.pos.z],s.heading,s.girth,g);if(!p)return this.tell("tree","blocked"),!1;s.ride(p,1),c=this.aloft={q:this.tree,phase:"up",push:0},this.climbs=(this.climbs||0)+1,this.coiling=this.idle=0,s.liftTo=s.mouthTo=0,this.tell("tree","up")}let u=s.route,d=s.y[0]-this.terrain.height(s.pos.x,s.pos.z),f=()=>{c.phase="down",s.lookAt=null,s.dart=!1,s.ride(c.q.down(o(),l(),h(),s.girth,i.angle==null?null:n+i.angle),-1),this.tell("tree","down")};if(s.hang=Et(s.hang,c.phase==="rest"?1:0,c.phase==="lunge"?20:2,e),s.hang<.004&&(s.hang=0),c.phase==="up")s.speed=Et(s.speed,2.7*k(-.15,1.2,u.end-u.u),4,e),s.glide(s.speed*e,e)?(c.phase="rest",s.speed=0,c.t=0,this.tell("tree","rest")):i.dive&&d>1.6&&u.u>2&&f();else if(c.phase==="rest"){s.speed=0,c.t+=e,c.push=i.angle==null?0:c.push+e;let x=this.below();if(s.lookAt=x,c.t>4&&Math.floor(c.t/5)!==Math.floor((c.t-e)/5)&&!this.prey.some(m=>Math.hypot(m.x-s.pos.x,m.z-s.pos.z)<9)&&this.populate(9,4),i.dive||c.push>.4)f();else if(i.strike&&this.cool<=0){let m=s.snout,g=l(),p=x||{x:m.x+g[0]*1.6,z:m.z+g[2]*1.6},v=Math.hypot(p.x-s.pos.x,p.z-s.pos.z)||1,M=s.headLength*.55;c.aim=x,s.ride(c.q.lunge(o(),g,h(),s.girth,[p.x-(p.x-s.pos.x)/v*M,this.terrain.height(p.x,p.z)+s.girth*.9,p.z-(p.z-s.pos.z)/v*M]),0),c.phase="lunge",c.t=0,c.hit=!1,this.energy-=.5,this.sound.strike()}}else if(c.phase==="lunge"){s.dart=!0,s.mouthTo=1,s.speed=14,c.t+=e;let x=s.glide(Y(9,24,nt(c.t/.12))*e,e),m=s.snout;for(let g of[...this.prey])!c.hit&&!g.gone&&Math.hypot(g.x-m.x,g.z-m.z)<.95&&m.y-g.y<1.1&&(this.feed(g),c.hit=!0);(x||c.hit)&&(c.phase="back",c.t=0,s.speed=0,s.dart=!1,s.lookAt=null)}else c.phase==="back"?(c.t+=e,s.mouthTo=c.hit&&c.t<.8?.2*(1+Math.sin(c.t*22)):0,c.t>.25&&(s.speed=Et(s.speed,2.2,3,e),s.glide(-Math.min(s.speed,.3+u.u*2)*e,e),u.u<.004&&(s.glide(-1,e),s.speed=0,c.phase="rest",c.t=0,this.cool=.3))):(s.speed=Et(s.speed,2.9,3,e),s.glide(s.speed*e,e)&&(s.land(),this.aloft=null,s.hang=0,this.want=s.heading));return!0}below(){let e=this.python,i=null,n=5.2;for(let s of this.prey){let r=Math.hypot(s.x-e.pos.x,s.z-e.pos.z),o=Math.abs(qt(Math.atan2(s.z-e.pos.z,s.x-e.pos.x)-e.headYaw));!s.gone&&o<1.25&&r>1&&r+o<n&&(n=r+o,i=s)}return i}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let r of e.sunk>.4?this.shoal.fish:this.prey){if(r.gone)continue;let o=Math.hypot(r.x-i.x,r.z-i.z),h=Math.abs(qt(Math.atan2(r.z-e.pos.z,r.x-e.pos.x)-e.headYaw));o>jh+1.4||h>.75||o+h*4<s&&(s=o+h*4,n=r)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?jh:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=Et(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?nt(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,jh+.8):jh,this.sound.strike());else if(i.phase==="launch"){let s=Y(38,22,nt(i.moved/i.reach)),r=Math.min(s*e,i.reach-i.moved),o=n.odometer,h=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,l=!1;for(let u=0;u<r&&!l;u+=.04){let d=Math.min(.04,r-u);h&&n.bend(Math.atan2(h.z-n.pos.z,h.x-n.pos.x),d),l=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,l||n.advance(Math.cos(n.heading)*d,Math.sin(n.heading)*d,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=l,i.moved+=r,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=nt((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(l||i.moved>=i.reach-.01||r>.1&&n.odometer-o<r*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=Et(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,r=Se(s.x,s.z),o=this.near;this.near=r<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||r>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=nt(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let h=0;if(this.under){let l=this.strike?.aim||this.target();h=n.speed<.5&&!this.strike?9:l?.kind==="fish"?nt(_t-l.y+.1,.7,2.8):1.9}n.sunkTo=h}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*nt(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){this.aloft?s.speed=0:s.steer(e,{want:null,speed:0,sway:0}),s.slack=Et(s.slack,0,5,e),s.dead=Et(s.dead,1,4,e)*(1-s.high),s.update(e),this.lurker.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e;let r=this.climbing(e,this.near?{...i,dive:!1}:i,n);this.diving(e,r||this.tree?{...i,dive:this.near&&i.dive}:i);let o=i.angle!=null,h=o&&i.sprint&&this.energy>4;if(r?this.want=s.heading:i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),!r)if(this.strike)this.striking(e);else if(o){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let f=1-(i.force!=null?1-nt(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(h?8.7:4.7)*f*(1-.12*this.cover),agility:h?4.2:3.7,sway:h?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let x=nt(this.coiling/(s.length*.82)),m=Y(1.9+s.length*.045,s.girth*2.1,x),g=s.sunk>.3?k(-4.6,-2.8,Se(s.pos.x,s.pos.z)):0,p=qt(Math.atan2(Pt.z-s.pos.z,Pt.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+Y(1,nt(p,-1,1),g),speed:2.1*(1-x*.55),agility:s.speed/(s.sunk>.3?Y(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,x):m),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let x=this.target();s.lookAt=x,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:Et(s.slack,0,9,e)),s.update(e);let l=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged,s.high*k(1,2.4,s.y[0]-this.terrain.height(s.pos.x,s.pos.z)));for(let f of[...this.prey])!this.strike&&!r&&Math.hypot(f.x-l.x,f.z-l.z)<.62+s.girth*.5&&this.feed(f);if(!this.strike&&s.sunk>.4)for(let f of this.shoal.fish)!f.gone&&Math.hypot(f.x-l.x,f.z-l.z)<.34+s.girth*.4&&Math.abs(f.y-s.y[0])<.6&&this.feed(f);let c={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+nt(s.speed/4.7,0,1)*.5+k(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)*(1-.85*s.high)},u=this.aloft?.phase==="rest"?{x:s.pos.x,z:s.pos.z}:null;this.prey.forEach(f=>{let x=f.hop;f.lure=u,f.update(e,c,this.open),f.hop&&!x&&this.sound.hop(f.x,f.z)}),this.lurker.update(e,c,!1);let d=this.lurker.croc;this.shoal.update(e,c,this.lurker.state==="away"?null:{x:d.head.x,y:d.head.y,z:d.head.z,noise:this.lurker.biting?1.3:.05});for(let f of[...this.prey])Math.hypot(f.x-s.pos.x,f.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(f),1),f.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(h?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=te.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*ct,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let r=1-i.t/i.total,o=Y(13,1.7,k(0,.95,r));i.a+=e*Y(.55,1.5,r);let h=n.x+Math.cos(i.a)*o,l=n.z+Math.sin(i.a)*o;i.x=Et(i.x??h,h,6,e),i.z=Et(i.z??l,l,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=te.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,k(.1,.5,Lt(this.time*.8,6))),this.exposed=Y(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let r=1-i.t/.62,o=i.fx,h=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(Y(o.x,n.x,r),Y(o.y,1.1,r*r*.4+r*.6),Y(o.z,n.z,r),h,-.9*(1-r),1.2,1-r*.4),s.set(Y(i.x,n.x,r),Y(i.z,n.z,r),Math.PI/2-h,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=h-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let r=1-i.t/2.4,o=r*r*26+r*5,h=i.a+Math.PI/2,l=i.low?1.1+r*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(h)*o,u=i.oz+Math.sin(h)*o;this.hawk.pose(c,l,u,h,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-r))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?nt(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let r of this.terrain.cover){let o=Math.hypot(r.x-e.x,r.z-e.z)-r.r;o<n&&(n=o,i=r)}let s=Se(e.x,e.z)+1.6;return s<n&&this.lurker.asleep?{x:Pt.x,z:Pt.z,r:Pt.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?k(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},Kh=class extends ga{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),r=n>0?e.travel+nt(qt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=qt(e.around(r,7)-r)),e.steer(t,{want:r+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(h,l)=>wi(h,l)<-2&&Hi(h,l)>.5&&Math.hypot(h-i.x,l-i.z)>4,!0)),this.stream(t),this.pools()}};var jn=a=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`,$n={sound:jn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:jn('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:jn('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:jn('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),climb:jn('<path d="M12 21V9m0 5 4-3m-4 0L9 9"/><path d="M8 12.5A4.2 4.2 0 0 1 6.4 5.6 5.6 5.6 0 0 1 17 5a4.2 4.2 0 0 1-.8 7.6"/>'),strike:jn('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:jn('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:jn('<path d="M5 12h14m-6-6 6 6-6 6"/>')},Jh=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
      <canvas class="wild-view" tabindex="-1" aria-label="Snake game view" role="img"></canvas>
      <div class="wild-load"><p>Loading the jungle</p><i><b></b></i></div>
      <section class="wild-menu" aria-label="Choose a mode" hidden>
        <p class="wild-title"><span>Snake</span> <em>Into the Wild</em></p>
        <div class="wild-modes">
          <button type="button" data-act="classic"><strong>Classic</strong><span>Eat, grow, and keep clear of your tail.</span><small><span>Best</span> <b data-best="classic">0</b></small></button>
          <button type="button" data-act="survival"><strong>Survival</strong><span>Stalk, strike, and hide from the hawk.</span><small><span>Best</span> <b data-best="survival">0</b></small></button>
        </div>
        <ul class="wild-keys"><li><kbd>WASD</kbd><span>Move</span></li><li><kbd>Shift</kbd><span>Sprint</span></li><li><kbd>Space</kbd><span>Strike</span></li><li><kbd>E</kbd><span>Dive or climb</span></li><li><kbd>C</kbd><span>Camera</span></li><li><kbd>P</kbd><span>Pause</span></li></ul>
      </section>
      <div class="wild-hud" hidden>
        <div class="wild-score"><p><span>Score</span> <b data-score>0</b></p><p class="wild-best"><span>Best</span> <b data-top>0</b></p>
          <div class="wild-hunger" role="meter" aria-label="Energy" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="wild-breath" role="meter" aria-label="Breath" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="wild-alert" role="status"><span class="wild-point">${$n.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${$n.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${$n.sound}</button><button type="button" data-act="pause" aria-label="Pause">${$n.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="dive" aria-label="Dive" aria-pressed="false"><span class="for-pool">${$n.dive}</span><span class="for-tree">${$n.climb}</span></button><button type="button" data-hold="sprint" aria-label="Sprint">${$n.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${$n.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="menu">Change mode</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t){this.where=t,this.root.dataset.pool=t;let n=this.q('[data-hold="dive"]');n.setAttribute("aria-pressed",t==="under"||t==="aloft"),n.setAttribute("aria-label",t==="aloft"?"Climb down":t==="tree"?"Climb":"Dive")}if(this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},Qh=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let f=n[u.code],x=d==="playing";if(x&&(f||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),f?(this.keys.add(f),this.tapped.add(f)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(f&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(f);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),r=t.q(".wild-stick i"),o=t.canvas,h=u=>{let d=u.clientX-this.stick.x,f=u.clientY-this.stick.y,x=Math.hypot(d,f),m=Math.min(x,46);r.style.transform=`translate(${d/(x||1)*m}px, ${f/(x||1)*m}px)`,this.stick.angle=x>9?Math.atan2(f,d):this.stick.angle,this.stick.force=x>9?m/46:0},l=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",r.style.transform=""},o.addEventListener("pointerdown",l),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&h(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,f=x=>m=>{m.preventDefault(),u.classList.toggle("is-on",x),d!=="sprint"?x&&(this[d]=!0):this.held.sprint=x};u.addEventListener("pointerdown",f(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,f(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(r=>r.offsetParent&&!r.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=h=>this.keys.has(h)||this.tapped.has(h)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:r,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:r,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var tl=class a{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),r=s.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=h=>fetch(`${this.base}audio/${h}.mp3`).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l));try{let[h,l,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let f=0;f<4;f++){let x=this.loop(h,.34,f*h.duration/4.3,.97+f*.02),m=this.panner(9);x.gain.disconnect(),x.gain.connect(m).connect(this.master),this.beds.push({p:m,gain:x.gain.gain,dx:Math.cos(f*1.571+.6)*14,dz:Math.sin(f*1.571+.6)*14,y:9})}let u=this.loop(l,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(c,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.frogLevel=d.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0,h=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;o+=(c-o)*.45,h+=(o-h)*.06,r[l]=(o-h)*.16}for(let l=0;l<1500;l++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,d=.04+Math.random()**4*.5,f=e*(.003+Math.random()*.01)|0;for(let x=0;x<f*4;x++)r[(c+x)%i]+=Math.sin(x*u)*d*Math.exp(-x/f)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,r,o,h]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let l=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,d=(u+h)%o/o,f=d<.45?Math.sin(d/.45*Math.PI):0;f&&(l[c]+=Math.sin(u*r*6.283)*f*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,r=s.createBufferSource(),o=s.createGain();return r.buffer=t,r.loop=!0,r.playbackRate.value=n,o.gain.value=e,r.connect(o).connect(this.master),r.start(0,i),{s:r,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:r,sky:o,under:h}){if(!this.context)return;let l=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(l.positionX?(l.positionX.value=e.x,l.positionY.value=2.4,l.positionZ.value=e.z,l.forwardX.value=c,l.forwardY.value=0,l.forwardZ.value=u,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,2.4,e.z),l.setOrientation(c,0,u,0,1,0)),this.level=Et(this.level||0,nt(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==h&&(this.sunken=h,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(h?420:2e4,this.context.currentTime,h?.09:.16),this.burst({freq:h?380:1100,sweep:h?140:2600,time:.5,volume:.5,q:.6})),h&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let f=240+Math.random()*380;this.tone({from:f,to:f*1.9,time:.07,volume:.22})}if(!this.ready)return;let d=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let f of this.beds)f.gain.value=d;for(let f of this.beds)a.put(f.p,e.x+f.dx,f.y,e.z+f.dz);a.put(this.stream,s.x,0,s.z),a.put(this.frogs,r.x,.3,r.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return a.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:r=0,to:o=this.master,delay:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+h,u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,c),r&&d.frequency.exponentialRampToValueAtTime(r,c+i),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(n,c+i*.15),f.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(f).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:r=this.master,delay:o=0,wobble:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+o,u=l.createOscillator(),d=l.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),h){let f=l.createOscillator(),x=l.createGain();f.frequency.value=27,x.gain.value=h,f.connect(x).connect(u.frequency),f.start(c),f.stop(c+i)}d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(r),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var tv={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},ei={get:(a,t)=>{try{return localStorage.getItem(`snake-wild-${a}`)??t}catch{return t}},set:(a,t)=>{try{localStorage.setItem(`snake-wild-${a}`,t)}catch{}}},el=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+ei.get("best-classic",0),survival:+ei.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+ei.get("sky",0)||0,this.hud=new Jh(t,l=>this.act(l)),this.hud.state("loading"),this.sound=new tl(e),this.sound.on=ei.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new Qh(this.hud,()=>this.visible()?this.state:"",l=>this.act(l));let r=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),h=o??ei.get("tier",r||(navigator.deviceMemory||8)<=4?1:2);this.world=new Hh(this.hud.canvas,nt(+h||0,0,2)),this.fixed=o!=null,this.eye=new G(0,4,8),this.aim=new G,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena())}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new G(i*(ge.x+1),.4,n*(ge.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:$h,survival:Zh,attract:Kh}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,ei.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+ei.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;t==="classic"||t==="survival"?(this.sound.start(),this.start(t)):t==="retry"?e!=="attract"&&(this.sound.start(),this.start(e)):t==="pause"?this.hold():t==="resume"?this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0})):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),ei.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+ei.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(ei.set("dived",+ei.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="tree"){let s=+ei.get("climbed",0),r=this.controls.touch;e==="near"?s<3&&n.say(r?"Tap the tree button to climb":"Press E to climb","",5):e==="up"?(ei.set("climbed",s+1),n.say("")):e==="rest"?s<5&&n.say("Hidden. Strike prey passing below","",6):e==="blocked"?n.say("No room to climb from here","",3):n.say("")}else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),ei.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+ei.get("croc",0)<4&&(ei.set("croc",+ei.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"?n.say("Bitten! Swim away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,r=s>this.scores[i];r&&(this.scores[i]=s,ei.set(`best-${i}`,s)),this.fell=.85,this.record=r,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(this.state!=="paused"){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.pool(i.under?"under":i.near?"near":i.aloft?i.aloft.phase==="down"?"":"aloft":i.tree&&!this.world.python.climbing?"tree":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let r=Math.atan2(s.z-Pt.z,s.x-Pt.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(r-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&!i.aloft&&!i.tree&&!i.over&&i.time>9&&this.way<8){let r=Math.hypot(Pt.x-s.x,Pt.z-s.z)>16;!this.way&&r&&this.hud.say("A clear pool is this way"),this.way=r?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(Pt.z-s.z,Pt.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(tv[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,r=this.mode,o=i.camera,h=o.aspect<1.12,l=new G(s.x,n.y[0]||.4,s.z),c=new G,u=new G,d=46,f=5,x=1,m=17,g=.019;if(r.name==="classic"){d=36;let _=h!==!!this.look.classic,w=_?h?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,g=.0035,f=3.2,m=_?17:21.5,_){let R=Math.tan(d*Math.PI/360)*w,I=Math.max(0,ge.x+2.4-R*o.aspect),b=Math.max(0,ge.z+2.6-R);u.set(nt(s.x+Math.cos(n.travel)*1.6,-I,I),0,nt(s.z+Math.sin(n.travel)*1.6,-b,b))}r.over&&u.lerp(l,.35),c.set(u.x,w*.972,u.z+w*.235)}else if(r.name==="survival"){let _=this.look.survival,w=n.girth-.37;this.yaw=e?n.travel:this.yaw+qt(n.travel-this.yaw)*(1-Math.exp(-(r.strike||r.coiling?.25:nt(n.speed/4.7)*1.55)*t));let[R,I,b]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][_].map((E,D)=>E*(1+w*(D<2?1.1:.3))*(h&&D<2?1.28:1));d=_===2?50:46,_===1&&(m=20),g=_===1?.012:.019;let S=Math.cos(this.yaw),T=Math.sin(this.yaw);if(u.set(s.x+S*b,.3,s.z+T*b),c.set(s.x-S*R,I,s.z-T*R),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),f=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let E=_===2?.8:_===1?1.3:1,D=(4.7+w*4)*E,z=h?1.9+w:1.1+w;d=h?74:56,g=.002,f=3.6,c.set(s.x-S*D-T*z,n.y[0]+(1.05+w)*E,s.z-T*D+S*z),u.set(s.x+S*1.4,n.y[0]-.12,s.z+T*1.4),this.inside(c)}if(n.climbing){let E=r.aloft?.q||r.lastTree;if(E){r.lastTree=E;let D=r.lifted=Et(r.lifted||0,r.aloft&&(r.aloft.phase!=="up"||n.y[0]-i.terrain.height(s.x,s.z)>1)?1:0,2.2,t);if(D>.01){let z=E.at(3),A=(_===1?10.5:_===2?6:8)*(1+w*.5)*(h?1.35:1),P=this.perchView(E,z,A,r),L=Y(s.x,z.x,.45),U=Y(s.z,z.z,.45);c.lerp(new G(L+Math.cos(P)*A,i.terrain.groundHeight(L,U)+(_===1?5.4:_===2?1.5:3),U+Math.sin(P)*A),D),u.lerp(new G(L,i.terrain.groundHeight(L,U)+2.5,U),D),f=Y(f,1.7,D),this.yaw+=qt(Math.atan2(u.z-c.z,u.x-c.x)-this.yaw)*(1-Math.exp(-1.7*t)),e&&(this.yaw=Math.atan2(u.z-c.z,u.x-c.x))}}this.aside(c)}else r.lifted=0;r.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*r.jolt*.7,c.y+=(Math.random()-.5)*r.jolt*.7)}else{let _=n.travel+1.15+Math.sin(i.time*.07)*.5,w=h?8.8:6.6;d=36,f=.9,x=.6,g=.024,c.set(s.x+Math.cos(_)*w,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(_)*w),c.y+=Math.max(_t,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(l),u.y+=.1;let R=new G(Math.sin(_),0,-Math.cos(_));h?u.y-=.95:u.addScaledVector(R,document.documentElement.dir==="rtl"?1.05:-1.05);let I=h?1.15:.5;u.x+=Math.cos(n.travel)*I,u.z+=Math.sin(n.travel)*I,this.still&&(f=3)}let p=e?1:1-Math.exp(-f*t);this.eye.lerp(c,p),this.aim.lerp(u,e?1:1-Math.exp(-(f+1.2)*t)),n.climbing&&this.aside(this.eye),this.cut=!1,r.name==="survival"?(Math.abs(this.eye.y-_t)<.24&&(this.eye.y=_t+(this.under?-.24:.24)),this.eye.y<_t?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<_t;if(!this.still&&r.name==="survival"&&(this.rush=Et(this.rush||0,k(5.4,8.2,n.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&r.name==="survival"){let _=i.time;this.lean=Et(this.lean||0,nt(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(_*.53)*.0022+Math.sin(_*1.31)*.0012),o.rotateY(Math.sin(_*.41+1)*.0026),o.rotateZ(this.lean)}te.uCut.value=x,te.uClear.value=Y(.93,.62,r.lifted||0);let M=i.weather.now;g*=M.fog,i.scene.fog.density=e||v?g:Et(i.scene.fog.density,g,3,t);let y=o.position.y>11;i.flora.crown.mesh.visible=!y,i.air.shafts.visible=!y&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=Et(i.renderer.toneMappingExposure,(r.name==="classic"?1.62:1.22)*M.expose,4,t),i.butterflies.mesh.visible=r.name!=="classic",te.uDapple.value=Et(te.uDapple.value,(r.name==="classic"?.66:1)*M.dapple,4,t),this.focus=r.name==="classic"&&m>20?new G(0,0,0):l,this.span=m,i.center=r.name==="classic"?null:l}perchView(t,e,i,n){if(this.viewed?.q===t&&this.viewed.dist===i&&this.viewed.climb===n.climbs)return this.viewed.a;let s=n.aloft?.phase==="up"?this.world.python.route?.R:null,r=s?s.n-1:0,o={};s&&t.branch(s.x[r],s.y[r],s.z[r],o);let h=Math.hypot(o.x,o.z)||1,l=s?o.x/h:0,c=s?o.z/h:0,u=-9,d=0;for(let f=0;f<24;f++){let x=f/24*Math.PI*2,m=t.a+x,g=3;for(let v=1.5;v<=i+.5;v+=.5)g=Math.min(g,this.world.terrain.clearance(e.x+Math.cos(m)*v,e.z+Math.sin(m)*v));let p=Math.min(g,1.5)+Math.abs(Math.sin(x))*1.2+Math.cos(x)*.15+(Math.cos(m)*l+Math.sin(m)*c)*1.6;p>u&&(u=p,d=m)}return this.viewed={q:t,dist:i,a:d,climb:n.climbs},d}inside(t){let e=Se(t.x,t.z)+1.5,i=Pt.x-t.x,n=Pt.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=nt(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,_t-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let r=t.x-i[s*3],o=t.y-i[s*3+1],h=t.z-i[s*3+2],l=Math.hypot(r,o,h)||1,c=e.r[s]+.75-l;c>0&&(t.x+=r/l*c,t.y+=o/l*c,t.z+=h/l*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let r=n.p[s],o=t.x-r.x,h=t.y-r.y,l=t.z-r.z,c=Math.hypot(o,h,l)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=h/c*u,t.z+=l/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:xi(n.pos.z),z:n.pos.z},pond:{x:xi(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),ei.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let a=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),r=new el(i,{base:new URL("snake-wild/assets/",a?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=r)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
