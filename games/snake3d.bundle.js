"use strict";(()=>{var op=Object.defineProperty;var hp=(a,t,e)=>t in a?op(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var Sa=(a,t,e)=>hp(a,typeof t!="symbol"?t+"":t,e);var qu=0,$l=1,Xu=2;var ea=1,Yu=2,hn=3,Mn=0,ui=1,de=2,bn=0,hs=1,Ji=2,Zl=3,Kl=4,xo=5,Nn=100,ju=101,$u=102,Zu=103,Ku=104,Ju=200,vo=201,Qu=202,td=203,$a=204,js=205,ed=206,id=207,nd=208,sd=209,rd=210,ad=211,od=212,hd=213,ld=214,yo=0,Mo=1,_o=2,ls=3,bo=4,wo=5,So=6,Eo=7,To=0,cd=1,ud=2,wn=0,dd=1,fd=2,pd=3,Ao=4,md=5,gd=6,xd=7,Bl="attached",vd="detached",Jl=300,xs=301,vs=302,sr=303,Ro=304,ia=306,Hi=1e3,kn=1001,Za=1002,Ci=1003,yd=1004;var na=1005;var hi=1006,Co=1007;var qn=1008;var Qi=1009,Ql=1010,tc=1011,rr=1012,Io=1013,Xn=1014,Vi=1015,ln=1016,Po=1017,zo=1018,ar=1020,ec=35902,ic=35899,nc=1021,sc=1022,Qe=1023,$s=1026,or=1027,Do=1028,Lo=1029,rc=1030,Uo=1031;var Fo=1033,sa=33776,ra=33777,aa=33778,oa=33779,ko=35840,No=35841,Bo=35842,Oo=35843,Ho=36196,Vo=37492,Go=37496,Wo=37808,qo=37809,Xo=37810,Yo=37811,jo=37812,$o=37813,Zo=37814,Ko=37815,Jo=37816,Qo=37817,th=37818,eh=37819,ih=37820,nh=37821,sh=36492,rh=36494,ah=36495,oh=36283,hh=36284,lh=36285,ch=36286;var Ur=2300,Ka=2301,Ya=2302,Ol=2400,Hl=2401,Vl=2402;var Md=3200,hr=3201;var uh=0,_d=1,Sn="",He="srgb",cs="srgb-linear",Fr="linear",_e="srgb";var os=7680;var Gl=519,bd=512,wd=513,Sd=514,ac=515,Ed=516,Td=517,Ad=518,Rd=519,Wl=35044,ri=35048;var oc="300 es",ji=2e3,kr=2001;var _n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Ja=180/Math.PI;function lr(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[a&255]+pi[a>>8&255]+pi[a>>16&255]+pi[a>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function pe(a,t,e){return Math.max(t,Math.min(e,a))}function lp(a,t){return(a%t+t)%t}function pl(a,t,e){return(1-e)*a+e*t}function Rr(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ri(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var ne=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=s[r+0],p=s[r+1],x=s[r+2],g=s[r+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||h!==d||l!==p||c!==x){let m=1-o,f=h*d+l*p+c*x+u*g,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let _=Math.sqrt(M),w=Math.atan2(_,f*v);m=Math.sin(m*w)/_,o=Math.sin(o*w)/_}let y=o*v;if(h=h*m+d*y,l=l*m+p*y,c=c*m+x*y,u=u*m+g*y,m===1-o){let _=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=_,l*=_,c*=_,u*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=s[r],d=s[r+1],p=s[r+2],x=s[r+3];return t[e]=o*x+c*u+h*p-l*d,t[e+1]=h*x+c*d+l*u-o*p,t[e+2]=l*x+c*p+o*d-h*u,t[e+3]=c*x-o*u-h*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(s/2),d=h(i/2),p=h(n/2),x=h(s/2);switch(r){case"XYZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"YXZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"ZXY":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"ZYX":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"YZX":this._x=d*c*u+l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u-d*p*x;break;case"XZY":this._x=d*c*u-l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-h)*p,this._y=(s-l)*p,this._z=(r-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-h)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(r-n)/p,this._x=(s+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+r*o+n*l-s*h,this._y=n*c+r*h+s*o-i*l,this._z=s*c+r*l+i*h-n*o,this._w=r*c-i*o-n*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class a{constructor(t=0,e=0,i=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,h=t.w,l=2*(r*n-o*i),c=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+h*l+r*u-o*c,this.y=i+h*c+o*l-s*u,this.z=n+h*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*r-i*h,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new G,gu=new xi,ae=class a{constructor(t,e,i,n,s,r,o,h,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l)}set(t,e,i,n,s,r,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=n[0],m=n[3],f=n[6],v=n[1],M=n[4],y=n[7],_=n[2],w=n[5],A=n[8];return s[0]=r*g+o*v+h*_,s[3]=r*m+o*M+h*w,s[6]=r*f+o*y+h*A,s[1]=l*g+c*v+u*_,s[4]=l*m+c*M+u*w,s[7]=l*f+c*y+u*A,s[2]=d*g+p*v+x*_,s[5]=d*m+p*M+x*w,s[8]=d*f+p*y+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-i*s*c+i*o*h+n*s*l-n*r*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*h-c*s,p=l*s-r*h,x=e*u+i*d+n*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(n*l-c*i)*g,t[2]=(o*i-n*r)*g,t[3]=d*g,t[4]=(c*e-n*h)*g,t[5]=(n*s-o*e)*g,t[6]=p*g,t[7]=(i*h-l*e)*g,t[8]=(r*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){let h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*r+l*o)+r+t,-n*l,n*h,-n*(-l*r+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new ae;function hc(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Zs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Cd(){let a=Zs("canvas");return a.style.display="block",a}var xu={};function Ks(a){a in xu||(xu[a]=!0,console.warn(a))}function Id(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var vu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let a={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===_e&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[cs]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),a}var xe=cp();function yn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ys(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ds,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Zs("canvas")),Ds.width=t.width,Ds.height=t.height;let n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=yn(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(xl(n[r].image)):s.push(xl(n[r]))}else s=xl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function xl(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Qa.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,vl=new G,vi=class a extends _n{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,i=kn,n=kn,s=hi,r=qn,o=Qe,h=Qi,l=a.DEFAULT_ANISOTROPY,c=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=lr(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Jl;vi.DEFAULT_ANISOTROPY=1;var ge=class a{constructor(t=0,e=0,i=0,n=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],p=h[5],x=h[9],g=h[2],m=h[6],f=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(p+1)/2,_=(f+1)/2,w=(c+d)/4,A=(u+g)/4,C=(x+m)/4;return M>y&&M>_?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=A/i):y>_?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=C/n):_<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(_),i=A/s,n=C/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-c)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new vi(n);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends to{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qi):qi.fromBufferAttribute(s,r),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Ta.subVectors(this.max,Cr),Ls.subVectors(t.a,Cr),Us.subVectors(t.b,Cr),Fs.subVectors(t.c,Cr),In.subVectors(Us,Ls),Pn.subVectors(Fs,Us),ns.subVectors(Ls,Fs);let e=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-ns.z,ns.y,In.z,0,-In.x,Pn.z,0,-Pn.x,ns.z,0,-ns.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-ns.y,ns.x,0];return!yl(e,Ls,Us,Fs,Ta)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,Ls,Us,Fs,Ta))?!1:(Aa.crossVectors(In,Pn),e=[Aa.x,Aa.y,Aa.z],yl(e,Ls,Us,Fs,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new G,new G,new G,new G,new G,new G,new G,new G],qi=new G,Ea=new Ei,Ls=new G,Us=new G,Fs=new G,In=new G,Pn=new G,ns=new G,Cr=new G,Ta=new G,Aa=new G,ss=new G;function yl(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){ss.fromArray(a,s);let o=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),h=t.dot(ss),l=e.dot(ss),c=i.dot(ss);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var fp=new Ei,Ir=new G,Ml=new G,li=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ir,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ml)),this.expandByPoint(Ir.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pn=new G,_l=new G,Ra=new G,zn=new G,bl=new G,Ca=new G,wl=new G,Qs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_l.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(_l);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ra),o=zn.dot(this.direction),h=-zn.dot(Ra),l=zn.lengthSq(),c=Math.abs(1-r*r),u,d,p,x;if(c>0)if(u=r*h-o,d=r*o-h,x=s*c,u>=0)if(d>=-x)if(d<=x){let g=1/c;u*=g,d*=g,p=u*(u+r*d+2*o)+d*(r*u+d+2*h)+l}else d=s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*h)+l;else d=-s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*h)+l;else d<=-x?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-h),s),p=-u*u+d*(d+2*h)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-h),s),p=d*(d+2*h)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-h),s),p=-u*u+d*(d+2*h)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(_l).addScaledVector(Ra,d),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,h=i+r;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,s){bl.subVectors(e,t),Ca.subVectors(i,t),wl.crossVectors(bl,Ca);let r=this.direction.dot(wl),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zn.subVectors(this.origin,t);let h=o*this.direction.dot(Ca.crossVectors(zn,Ca));if(h<0)return null;let l=o*this.direction.dot(bl.cross(zn));if(l<0||h+l>r)return null;let c=-o*zn.dot(wl);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class a{constructor(t,e,i,n,s,r,o,h,l,c,u,d,p,x,g,m){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l,c,u,d,p,x,g,m)}set(t,e,i,n,s,r,o,h,l,c,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=h,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ks.setFromMatrixColumn(t,0).length(),s=1/ks.setFromMatrixColumn(t,1).length(),r=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,p=r*u,x=o*c,g=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-o*h,e[2]=g-d*l,e[6]=x+p*l,e[10]=r*h}else if(t.order==="YXZ"){let d=h*c,p=h*u,x=l*c,g=l*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=r*h}else if(t.order==="ZXY"){let d=h*c,p=h*u,x=l*c,g=l*u;e[0]=d-g*o,e[4]=-r*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=r*c,e[9]=g-d*o,e[2]=-r*l,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let d=r*c,p=r*u,x=o*c,g=o*u;e[0]=h*c,e[4]=x*l-p,e[8]=d*l+g,e[1]=h*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let d=r*h,p=r*l,x=o*h,g=o*l;e[0]=h*c,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=r*h,p=r*l,x=o*h,g=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+g,e[5]=r*c,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*c,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,i){let n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Dn.crossVectors(i,Li),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Dn.crossVectors(i,Li)),Dn.normalize(),Ia.crossVectors(Li,Dn),n[0]=Dn.x,n[4]=Ia.x,n[8]=Li.x,n[1]=Dn.y,n[5]=Ia.y,n[9]=Li.y,n[2]=Dn.z,n[6]=Ia.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],v=i[3],M=i[7],y=i[11],_=i[15],w=n[0],A=n[4],C=n[8],S=n[12],b=n[1],E=n[5],T=n[9],I=n[13],L=n[2],R=n[6],P=n[10],D=n[14],F=n[3],H=n[7],W=n[11],Z=n[15];return s[0]=r*w+o*b+h*L+l*F,s[4]=r*A+o*E+h*R+l*H,s[8]=r*C+o*T+h*P+l*W,s[12]=r*S+o*I+h*D+l*Z,s[1]=c*w+u*b+d*L+p*F,s[5]=c*A+u*E+d*R+p*H,s[9]=c*C+u*T+d*P+p*W,s[13]=c*S+u*I+d*D+p*Z,s[2]=x*w+g*b+m*L+f*F,s[6]=x*A+g*E+m*R+f*H,s[10]=x*C+g*T+m*P+f*W,s[14]=x*S+g*I+m*D+f*Z,s[3]=v*w+M*b+y*L+_*F,s[7]=v*A+M*E+y*R+_*H,s[11]=v*C+M*T+y*P+_*W,s[15]=v*S+M*I+y*D+_*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+s*h*u-n*l*u-s*o*d+i*l*d+n*o*p-i*h*p)+g*(+e*h*p-e*l*d+s*r*d-n*r*p+n*l*c-s*h*c)+m*(+e*l*u-e*o*p-s*r*u+i*r*p+s*o*c-i*l*c)+f*(-n*o*c-e*h*u+e*o*d+n*r*u-i*r*d+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],v=u*m*l-g*d*l+g*h*p-o*m*p-u*h*f+o*d*f,M=x*d*l-c*m*l-x*h*p+r*m*p+c*h*f-r*d*f,y=c*g*l-x*u*l+x*o*p-r*g*p-c*o*f+r*u*f,_=x*u*h-c*g*h-x*o*d+r*g*d+c*o*m-r*u*m,w=e*v+i*M+n*y+s*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=v*A,t[1]=(g*d*s-u*m*s-g*n*p+i*m*p+u*n*f-i*d*f)*A,t[2]=(o*m*s-g*h*s+g*n*l-i*m*l-o*n*f+i*h*f)*A,t[3]=(u*h*s-o*d*s-u*n*l+i*d*l+o*n*p-i*h*p)*A,t[4]=M*A,t[5]=(c*m*s-x*d*s+x*n*p-e*m*p-c*n*f+e*d*f)*A,t[6]=(x*h*s-r*m*s-x*n*l+e*m*l+r*n*f-e*h*f)*A,t[7]=(r*d*s-c*h*s+c*n*l-e*d*l-r*n*p+e*h*p)*A,t[8]=y*A,t[9]=(x*u*s-c*g*s-x*i*p+e*g*p+c*i*f-e*u*f)*A,t[10]=(r*g*s-x*o*s+x*i*l-e*g*l-r*i*f+e*o*f)*A,t[11]=(c*o*s-r*u*s-c*i*l+e*u*l+r*i*p-e*o*p)*A,t[12]=_*A,t[13]=(c*g*n-x*u*n+x*i*d-e*g*d-c*i*m+e*u*m)*A,t[14]=(x*o*n-r*g*n-x*i*h+e*g*h+r*i*m-e*o*m)*A,t[15]=(r*u*n-c*o*n+c*i*h-e*u*h-r*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,h=t.z,l=s*r,c=s*o;return this.set(l*r+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*r,0,l*h-n*o,c*h+n*r,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,o=e._z,h=e._w,l=s+s,c=r+r,u=o+o,d=s*l,p=s*c,x=s*u,g=r*c,m=r*u,f=o*u,v=h*l,M=h*c,y=h*u,_=i.x,w=i.y,A=i.z;return n[0]=(1-(g+f))*_,n[1]=(p+y)*_,n[2]=(x-M)*_,n[3]=0,n[4]=(p-y)*w,n[5]=(1-(d+f))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(x+M)*A,n[9]=(m-v)*A,n[10]=(1-(d+g))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=ks.set(n[0],n[1],n[2]).length(),r=ks.set(n[4],n[5],n[6]).length(),o=ks.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Xi.copy(this);let l=1/s,c=1/r,u=1/o;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=c,Xi.elements[5]*=c,Xi.elements[6]*=c,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=ji,h=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),x,g;if(h)x=s/(r-s),g=r*s/(r-s);else if(o===ji)x=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===kr)x=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=ji,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),x,g;if(h)x=1/(r-s),g=r/(r-s);else if(o===ji)x=-2/(r-s),g=-(r+s)/(r-s);else if(o===kr)x=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new G,Xi=new Gt,pp=new G(0,0,0),mp=new G(1,1,1),Dn=new G,Ia=new G,Li=new G,Mu=new Gt,_u=new xi,Ii=class a{constructor(t=0,e=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,bu=new G,Ns=new xi,mn=new Gt,Pa=new G,Pr=new G,xp=new G,vp=new xi,wu=new G(1,0,0),Su=new G(0,1,0),Eu=new G(0,0,1),Tu={type:"added"},yp={type:"removed"},Bs={type:"childadded",child:null},Sl={type:"childremoved",child:null},Re=class a extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new G,e=new Ii,i=new xi,n=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ae}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Pr,Pa,this.up):mn.lookAt(Pa,Pr,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),Ns.setFromRotationMatrix(mn),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=n,i;function r(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Re.DEFAULT_UP=new G(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new G,gn=new G,El=new G,xn=new G,Os=new G,Hs=new G,Au=new G,Tl=new G,Al=new G,Rl=new G,Cl=new ge,Il=new ge,Pl=new ge,Fn=class a{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),gn.subVectors(i,e),El.subVectors(t,e);let r=Yi.dot(Yi),o=Yi.dot(gn),h=Yi.dot(El),l=gn.dot(gn),c=gn.dot(El),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*h-o*c)*d,x=(r*c-o*h)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,n,s,r,o,h){return this.getBarycoord(t,e,i,n,xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,xn.x),h.addScaledVector(r,xn.y),h.addScaledVector(o,xn.z),h)}static getInterpolatedAttribute(t,e,i,n,s,r){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,i),Pl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Cl,s.x),r.addScaledVector(Il,s.y),r.addScaledVector(Pl,s.z),r}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),gn.subVectors(t,e),Yi.cross(gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Yi.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return a.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,o;Os.subVectors(n,i),Hs.subVectors(s,i),Tl.subVectors(t,i);let h=Os.dot(Tl),l=Hs.dot(Tl);if(h<=0&&l<=0)return e.copy(i);Al.subVectors(t,n);let c=Os.dot(Al),u=Hs.dot(Al);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return r=h/(h-c),e.copy(i).addScaledVector(Os,r);Rl.subVectors(t,s);let p=Os.dot(Rl),x=Hs.dot(Rl);if(x>=0&&p<=x)return e.copy(s);let g=p*l-h*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Hs,o);let m=c*x-p*u;if(m<=0&&u-c>=0&&p-x>=0)return Au.subVectors(s,n),o=(u-c)/(u-c+(p-x)),e.copy(n).addScaledVector(Au,o);let f=1/(m+g+d);return r=g*f,o=d*f,e.copy(i).addScaledVector(Os,r).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},za={h:0,s:0,l:0};function zl(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=lp(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=zl(r,s,t+1/3),this.g=zl(r,s,t),this.b=zl(r,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=He){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return xe.workingToColorSpace(mi.copy(this),t),Math.round(pe(mi.r*255,0,255))*65536+Math.round(pe(mi.g*255,0,255))*256+Math.round(pe(mi.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,s=mi.b,r=Math.max(i,n,s),o=Math.min(i,n,s),h,l,c=(o+r)/2;if(o===r)h=0,l=0;else{let u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case i:h=(n-s)/u+(n<s?6:0);break;case n:h=(s-i)/u+2;break;case s:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=He){xe.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(za);let i=pl(Ln.h,za.h,e),n=pl(Ln.s,za.s,e),s=pl(Ln.l,za.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new $t;$t.NAMES=Pd;var Mp=0,an=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=hs,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=js,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==js&&(i.blendDst=this.blendDst),this.blendEquation!==Nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let h=s[o];delete h.metadata,r.push(h)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vn=_p();function _p(){let a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(i[h]=1024>>-l-14,i[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(i[h]=l+15<<10,i[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(i[h]=31744,i[h|256]=64512,n[h]=24,n[h|256]=24):(i[h]=31744,i[h|256]=64512,n[h]=13,n[h|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)r[h]=h<<23;r[31]=1199570944,r[32]=2147483648;for(let h=33;h<63;++h)r[h]=2147483648+(h-32<<23);r[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function bp(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=pe(a,-65504,65504),vn.floatView[0]=a;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function wp(a){let t=a>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(a&1023)]+vn.exponentTable[t],vn.floatView[0]}var us=class{static toHalfFloat(t){return bp(t)}static fromHalfFloat(t){return wp(t)}},je=new G,Da=new ne,Sp=0,ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wl,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ri(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array),n=Ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array),n=Ri(n,this.array),s=Ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var ds=class extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Or=class extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Et=class extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ep=0,Oi=new Gt,Dl=new Re,Vs=new G,Ui=new Ei,zr=new Ei,si=new G,Ot=class a extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?Or:ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(si.addVectors(Ui.min,zr.min),Ui.expandByPoint(si),si.addVectors(Ui.max,zr.max),Ui.expandByPoint(si)):(Ui.expandByPoint(zr.min),Ui.expandByPoint(zr.max))}Ui.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)si.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(si));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)si.fromBufferAttribute(o,l),h&&(Vs.fromBufferAttribute(t,l),si.add(Vs)),n=Math.max(n,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<i.count;C++)o[C]=new G,h[C]=new G;let l=new G,c=new G,u=new G,d=new ne,p=new ne,x=new ne,g=new G,m=new G;function f(C,S,b){l.fromBufferAttribute(i,C),c.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,b),c.sub(l),u.sub(l),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(g.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(E),o[C].add(g),o[S].add(g),o[b].add(g),h[C].add(m),h[S].add(m),h[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let b=v[C],E=b.start,T=b.count;for(let I=E,L=E+T;I<L;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new G,y=new G,_=new G,w=new G;function A(C){_.fromBufferAttribute(n,C),w.copy(_);let S=o[C];M.copy(S),M.sub(_.multiplyScalar(_.dot(S))).normalize(),y.crossVectors(w,S);let E=y.dot(h[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,E)}for(let C=0,S=v.length;C<S;++C){let b=v[C],E=b.start,T=b.count;for(let I=E,L=E+T;I<L;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new G,s=new G,r=new G,o=new G,h=new G,l=new G,c=new G,u=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(c),h.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,h.x,h.y,h.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),p=0,x=0;for(let g=0,m=h.length;g<m;g++){o.isInterleavedBufferAttribute?p=h[g]*o.data.stride+o.offset:p=h[g]*c;for(let f=0;f<c;f++)d[x++]=l[p++]}return new ie(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=t(d,i);h.push(p)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,h=r.length;o<h;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(n[h]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Gt,rs=new Qs,La=new li,Cu=new G,Ua=new G,Fa=new G,ka=new G,Ll=new G,Na=new G,Iu=new G,Ba=new G,Qt=class extends Re{constructor(t=new Ot,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Na.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(Ll.fromBufferAttribute(u,t),r?Na.addScaledVector(Ll,c):Na.addScaledVector(Ll.sub(e),c))}e.add(Na)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(La.containsPoint(rs.origin)===!1&&(rs.intersectSphere(La,Cu)===null||rs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(s).invert(),rs.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,_=M;y<_;y+=3){let w=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);n=Oa(this,f,t,i,l,c,u,w,A,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);n=Oa(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(r))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,_=M;y<_;y+=3){let w=y,A=y+1,C=y+2;n=Oa(this,f,t,i,l,c,u,w,A,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),g=Math.min(h.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=m,M=m+1,y=m+2;n=Oa(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Tp(a,t,e,i,n,s,r,o){let h;if(t.side===ui?h=i.intersectTriangle(r,s,n,!0,o):h=i.intersectTriangle(n,s,r,t.side===Mn,o),h===null)return null;Ba.copy(o),Ba.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:a}}function Oa(a,t,e,i,n,s,r,o,h,l){a.getVertexPosition(o,Ua),a.getVertexPosition(h,Fa),a.getVertexPosition(l,ka);let c=Tp(a,t,e,i,Ua,Fa,ka,Iu);if(c){let u=new G;Fn.getBarycoord(Iu,Ua,Fa,ka,u),n&&(c.uv=Fn.getInterpolatedAttribute(n,o,h,l,u,new ne)),s&&(c.uv1=Fn.getInterpolatedAttribute(s,o,h,l,u,new ne)),r&&(c.normal=Fn.getInterpolatedAttribute(r,o,h,l,u,new G),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new G,materialIndex:0};Fn.getNormal(Ua,Fa,ka,d.normal),c.face=d,c.barycoord=u}return c}var tr=class a extends Ot{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let h=[],l=[],c=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,r,s,0),x("z","y","x",1,-1,i,e,-t,r,s,1),x("x","z","y",1,1,t,i,e,n,r,2),x("x","z","y",1,-1,t,i,-e,n,r,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2));function x(g,m,f,v,M,y,_,w,A,C,S){let b=y/A,E=_/C,T=y/2,I=_/2,L=w/2,R=A+1,P=C+1,D=0,F=0,H=new G;for(let W=0;W<P;W++){let Z=W*E-I;for(let et=0;et<R;et++){let ot=et*b-T;H[g]=ot*v,H[m]=Z*M,H[f]=L,l.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[f]=w>0?1:-1,c.push(H.x,H.y,H.z),u.push(et/A),u.push(1-W/C),D+=1}}for(let W=0;W<C;W++)for(let Z=0;Z<A;Z++){let et=d+Z+R*W,ot=d+Z+R*(W+1),pt=d+(Z+1)+R*(W+1),ft=d+(Z+1)+R*W;h.push(et,ot,ft),h.push(ot,pt,ft),F+=6}o.addGroup(p,F,S),p+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(a){let t={};for(let e in a){t[e]={};for(let i in a[e]){let n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Mi(a){let t={};for(let e=0;e<a.length;e++){let i=ys(a[e]);for(let n in i)t[n]=i[n]}return t}function Ap(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function lc(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var zd={clone:ys,merge:Mi},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Hr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new G,Pu=new ne,zu=new ne,gi=class extends Hr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,zu),e.subVectors(zu,Pu)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let h=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/h,e-=r.offsetY*i/l,n*=r.width/h,i*=r.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,io=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gi(Gs,Ws,t,e);n.layers=this.layers,this.add(n);let s=new gi(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new gi(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new gi(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let h=new gi(Gs,Ws,t,e);h.layers=this.layers,this.add(h);let l=new gi(Gs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,h]=e;for(let l of e)this.remove(l);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Vr=class extends vi{constructor(t=[],e=xs,i,n,s,r,o,h,l,c){super(t,e,i,n,s,r,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},no=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tr(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:bn});s.uniforms.tEquirect.value=e;let r=new Qt(n,s),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=hi),new io(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}},Ae=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gr=class a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Du=new G,Lu=new ge,Uu=new ge,Pp=new G,Fu=new Gt,Ha=new G,Ul=new li,ku=new Gt,Fl=new Qs,fs=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingSphere.expandByPoint(Ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(n),t.ray.intersectsSphere(Ul)!==!1&&(ku.copy(n).invert(),Fl.copy(t.ray).applyMatrix4(ku),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Lu.fromBufferAttribute(n.attributes.skinIndex,t),Uu.fromBufferAttribute(n.attributes.skinWeight,t),Du.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let r=Uu.getComponent(s);if(r!==0){let o=Lu.getComponent(s);Fu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Pp.copy(Du).applyMatrix4(Fu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},On=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends vi{constructor(t=null,e=1,i=1,n,s,r,o,h,l=Ci,c=Ci,u,d){super(null,r,o,h,l,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new Gt,zp=new Gt,ps=class a{constructor(t=[],e=[]){this.uuid=lr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let o=t[s]?t[s].matrixWorld:zp;Nu.multiplyMatrices(o,e[s]),Nu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new $i(e,t,t,Qe,Vi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new On),this.bones.push(r),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let r=e[n];t.bones.push(r.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},ci=class extends ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Gt,Bu=new Gt,Va=[],Ou=new Ei,Dp=new Gt,Dr=new Qt,Lr=new li,Je=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Ou.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Lr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qs),Bu.multiplyMatrices(i,qs),Dr.matrixWorld=Bu,Dr.raycast(t,Va);for(let r=0,o=Va.length;r<o;r++){let h=Va[r];h.instanceId=s,h.object=this,e.push(h)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(n*this.count),n,this.count,Do,Vi));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new G,Lp=new G,Up=new ae,sn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=kl.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Up.getNormalMatrix(t),n=this.coplanarPoint(kl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new li,Fp=new ne(.5,.5),Ga=new G,Hn=class{constructor(t=new sn,e=new sn,i=new sn,n=new sn,s=new sn,r=new sn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],d=s[6],p=s[7],x=s[8],g=s[9],m=s[10],f=s[11],v=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,p-c,f-x,_-v).normalize(),n[1].setComponents(l+r,p+c,f+x,_+v).normalize(),n[2].setComponents(l+o,p+u,f+g,_+M).normalize(),n[3].setComponents(l-o,p-u,f-g,_-M).normalize(),i)n[4].setComponents(h,d,m,y).normalize(),n[5].setComponents(l-h,p-d,f-m,_-y).normalize();else if(n[4].setComponents(l-h,p-d,f-m,_-y).normalize(),e===ji)n[5].setComponents(l+h,p+d,f+m,_+y).normalize();else if(e===kr)n[5].setComponents(h,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=Fp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ga.x=n.normal.x>0?t.max.x:t.min.x,Ga.y=n.normal.y>0?t.max.y:t.min.y,Ga.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new Gt,ql=new Qs,Wa=new li,qa=new G,Zi=class extends Re{constructor(t=new Ot,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(n),Wa.radius+=s,t.ray.intersectsSphere(Wa)===!1)return;Hu.copy(n).invert(),ql.copy(t.ray).applyMatrix4(Hu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let x=d,g=p;x<g;x++){let m=l.getX(x);qa.fromBufferAttribute(u,m),Vu(qa,m,h,n,t,e,this)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let x=d,g=p;x<g;x++)qa.fromBufferAttribute(u,x),Vu(qa,x,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Vu(a,t,e,i,n,s,r){let o=ql.distanceSqToPoint(a);if(o<e){let h=new G;ql.closestPointToPoint(a,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var yi=class extends vi{constructor(t,e,i,n,s,r,o,h,l){super(t,e,i,n,s,r,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qr=class extends vi{constructor(t,e,i=Xn,n,s,r,o=Ci,h=Ci,l,c=$s,u=1){if(c!==$s&&c!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,r,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Yr=class a extends Ot{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],o=[],h=[],l=new G,c=new ne;r.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class a extends Ot{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],p=[],x=0,g=[],m=i/2,f=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function v(){let y=new G,_=new G,w=0,A=(e-t)/i;for(let C=0;C<=s;C++){let S=[],b=C/s,E=b*(e-t)+t;for(let T=0;T<=n;T++){let I=T/n,L=I*h+o,R=Math.sin(L),P=Math.cos(L);_.x=E*R,_.y=-b*i+m,_.z=E*P,u.push(_.x,_.y,_.z),y.set(R,A,P).normalize(),d.push(y.x,y.y,y.z),p.push(I,1-b),S.push(x++)}g.push(S)}for(let C=0;C<n;C++)for(let S=0;S<s;S++){let b=g[S][C],E=g[S+1][C],T=g[S+1][C+1],I=g[S][C+1];(t>0||S!==0)&&(c.push(b,E,I),w+=3),(e>0||S!==s-1)&&(c.push(E,T,I),w+=3)}l.addGroup(f,w,0),f+=w}function M(y){let _=x,w=new ne,A=new G,C=0,S=y===!0?t:e,b=y===!0?1:-1;for(let T=1;T<=n;T++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),x++;let E=x;for(let T=0;T<=n;T++){let L=T/n*h+o,R=Math.cos(L),P=Math.sin(L);A.x=S*P,A.y=m*b,A.z=S*R,u.push(A.x,A.y,A.z),d.push(0,b,0),w.x=R*.5+.5,w.y=P*.5*b+.5,p.push(w.x,w.y),x++}for(let T=0;T<n;T++){let I=_+T,L=E+T;y===!0?c.push(L,L+1,I):c.push(L+1,L,I),C+=3}l.addGroup(f,C,y===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class a extends ir{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $e=class a extends Ot{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,r=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,p=[],x=[],g=[],m=[];for(let f=0;f<c;f++){let v=f*d-r;for(let M=0;M<l;M++){let y=M*u-s;x.push(y,-v,0),g.push(0,0,1),m.push(M/o),m.push(1-f/h)}}for(let f=0;f<h;f++)for(let v=0;v<o;v++){let M=v+l*f,y=v+l*(f+1),_=v+1+l*(f+1),w=v+1+l*f;p.push(M,y,w),p.push(y,_,w)}this.setIndex(p),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ki=class a extends Ot{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(r+o,Math.PI),l=0,c=[],u=new G,d=new G,p=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){let v=[],M=f/i,y=0;f===0&&r===0?y=.5/e:f===i&&h===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let w=_/e;u.x=-t*Math.cos(n+w*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(n+w*s)*Math.sin(r+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+y,1-M),v.push(l++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let M=c[f][v+1],y=c[f][v],_=c[f+1][v],w=c[f+1][v+1];(f!==0||r>0)&&p.push(M,y,w),(f!==i-1||h<Math.PI)&&p.push(y,_,w)}this.setIndex(p),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oe=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends an{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vn=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xa(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function kp(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var ms=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends ms{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],h=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:s=t,o=2*e-i;break;case Vl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Hl:r=t,h=2*i-e;break;case Vl:r=1,h=i+n[1]-n[0];break;default:r=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(n-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,M=(-1-p)*m+(1.5+p)*g+.5*x,y=p*m-p*g;for(let _=0;_!==o;++_)s[_]=f*r[c+_]+v*r[l+_]+M*r[h+_]+y*r[u+_];return s}},oo=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[h+d]*c;return s}},ho=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(n!==void 0&&kp(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ya,s=t.length-1,r=1;for(let o=1;o<s;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let u=o*i,d=r*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,h=r*i,l=0;l!==i;++l)e[h+l]=e[o+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ka;var Gn=class extends Fi{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ur;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};lo.prototype.ValueTypeName="color";var co=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="number";var uo=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)xi.slerpFlat(s,0,r,l-o,r,l,h);return s}},$r=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Fi{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ur;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};fo.prototype.ValueTypeName="vector";var ja={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},po=class{constructor(t,e,i){let n=this,s=!1,r=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dd=new po,nr=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=new WeakMap,mo=class extends nr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=ja.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Xs.get(r);u===void 0&&(u=[],Xs.set(r,u)),u.push({onLoad:e,onError:n})}return r}let o=Zs("img");function h(){c(),e&&e(this);let u=Xs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Xs.delete(this),s.manager.itemEnd(t)}function l(u){c(),n&&n(u),ja.remove(`image:${t}`);let d=Xs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Xs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Zr=class extends nr{constructor(t){super(t)}load(t,e,i,n){let s=new vi,r=new mo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Kr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jr=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new Gt,Gu=new G,Wu=new G,Xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qr=class extends Hr{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,r=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yl=class extends Xl{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gs=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var go=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var cc="\\[\\]\\.:\\/",Np=new RegExp("["+cc+"]","g"),uc="[^"+cc+"]",Bp="[^"+cc.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",uc),Hp=/(WCOD+)?/.source.replace("WCOD",Bp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Wp=new RegExp("^"+Op+Hp+Vp+Gp+"$"),qp=["material","materials","bones","map"],jl=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class a{constructor(t,e,i){this.path=e,this.parsedPath=i||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,i):new a(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Np,"")}static parseTrackName(t){let e=Wp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);qp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[n];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=jl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);function dc(a,t,e,i){let n=Xp(i);switch(e){case nc:return a*t;case Do:return a*t/n.components*n.byteLength;case Lo:return a*t/n.components*n.byteLength;case rc:return a*t*2/n.components*n.byteLength;case Uo:return a*t*2/n.components*n.byteLength;case sc:return a*t*3/n.components*n.byteLength;case Qe:return a*t*4/n.components*n.byteLength;case Fo:return a*t*4/n.components*n.byteLength;case sa:case ra:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(a,16)*Math.max(t,8)/4;case ko:case Bo:return Math.max(a,8)*Math.max(t,8)/2;case Ho:case Vo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case ah:return Math.ceil(a/4)*Math.ceil(t/4)*16;case oh:case hh:return Math.ceil(a/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(a){switch(a){case Qi:case Ql:return{byteLength:1,components:1};case rr:case tc:case ln:return{byteLength:2,components:1};case Po:case zo:return{byteLength:2,components:4};case Xn:case Io:case Vi:return{byteLength:4,components:1};case ec:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sf(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Qp(a){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=a.createBuffer();a.bindBuffer(h,d),a.bufferData(h,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=a.SHORT;else if(l instanceof Uint32Array)p=a.UNSIGNED_INT;else if(l instanceof Int32Array)p=a.INT;else if(l instanceof Int8Array)p=a.BYTE;else if(l instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,l){let c=h.array,u=h.updateRanges;if(a.bindBuffer(l,o),u.length===0)a.bufferSubData(l,0,c);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];a.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(a.deleteBuffer(h.buffer),t.delete(o))}function r(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,h),l.version=o.version}}return{get:n,remove:s,update:r}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:im,alphamap_pars_fragment:nm,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:hm,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:_m,color_vertex:bm,common:wm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Im,colorspace_pars_fragment:Pm,envmap_fragment:zm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Lm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Xm,envmap_vertex:Fm,fog_vertex:km,fog_pars_vertex:Nm,fog_fragment:Bm,fog_pars_fragment:Om,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:qm,lights_toon_fragment:Ym,lights_toon_pars_fragment:jm,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Km,lights_physical_pars_fragment:Jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:h0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:_0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:z0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:k0,shadowmask_pars_fragment:N0,skinbase_vertex:B0,skinning_pars_vertex:O0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:j0,uv_pars_fragment:$0,uv_pars_vertex:Z0,uv_vertex:K0,worldpos_vertex:J0,background_vert:Q0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ig,cube_vert:ng,cube_frag:sg,depth_vert:rg,depth_frag:ag,distanceRGBA_vert:og,distanceRGBA_frag:hg,equirect_vert:lg,equirect_frag:cg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:_g,meshphong_frag:bg,meshphysical_vert:wg,meshphysical_frag:Sg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Ig,sprite_vert:Pg,sprite_frag:zg},Ct={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},cn={basic:{uniforms:Mi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Mi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Mi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Mi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Mi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Mi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Mi([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Mi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Mi([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Mi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Mi([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Mi([Ct.common,Ct.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Mi([Ct.lights,Ct.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};cn.physical={uniforms:Mi([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var dh={r:0,b:0,g:0},Ms=new Ii,Dg=new Gt;function Lg(a,t,e,i,n,s,r){let o=new $t(0),h=s===!0?0:1,l,c,u=null,d=0,p=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function g(M){let y=!1,_=x(M);_===null?f(o,h):_&&_.isColor&&(f(_,1),y=!0);let w=a.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===ia)?(c===void 0&&(c=new Qt(new tr(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ys(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ms)),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qt(new $e(2,2),new Ce({name:"BackgroundMaterial",uniforms:ys(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==a.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,y){M.getRGB(dh,lc(a)),i.buffers.color.setClear(dh.r,dh.g,dh.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),h=y,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,f(o,h)},render:g,addToRenderList:m,dispose:v}}function Ug(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,r=!1;function o(b,E,T,I,L){let R=!1,P=u(I,T,E);s!==P&&(s=P,l(s.object)),R=p(b,I,T,L),R&&x(b,I,T,L),L!==null&&t.update(L,a.ELEMENT_ARRAY_BUFFER),(R||r)&&(r=!1,y(b,E,T,I),L!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function h(){return a.createVertexArray()}function l(b){return a.bindVertexArray(b)}function c(b){return a.deleteVertexArray(b)}function u(b,E,T){let I=T.wireframe===!0,L=i[b.id];L===void 0&&(L={},i[b.id]=L);let R=L[E.id];R===void 0&&(R={},L[E.id]=R);let P=R[I];return P===void 0&&(P=d(h()),R[I]=P),P}function d(b){let E=[],T=[],I=[];for(let L=0;L<e;L++)E[L]=0,T[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:T,attributeDivisors:I,object:b,attributes:{},index:null}}function p(b,E,T,I){let L=s.attributes,R=E.attributes,P=0,D=T.getAttributes();for(let F in D)if(D[F].location>=0){let W=L[F],Z=R[F];if(Z===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;P++}return s.attributesNum!==P||s.index!==I}function x(b,E,T,I){let L={},R=E.attributes,P=0,D=T.getAttributes();for(let F in D)if(D[F].location>=0){let W=R[F];W===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),L[F]=Z,P++}s.attributes=L,s.attributesNum=P,s.index=I}function g(){let b=s.newAttributes;for(let E=0,T=b.length;E<T;E++)b[E]=0}function m(b){f(b,0)}function f(b,E){let T=s.newAttributes,I=s.enabledAttributes,L=s.attributeDivisors;T[b]=1,I[b]===0&&(a.enableVertexAttribArray(b),I[b]=1),L[b]!==E&&(a.vertexAttribDivisor(b,E),L[b]=E)}function v(){let b=s.newAttributes,E=s.enabledAttributes;for(let T=0,I=E.length;T<I;T++)E[T]!==b[T]&&(a.disableVertexAttribArray(T),E[T]=0)}function M(b,E,T,I,L,R,P){P===!0?a.vertexAttribIPointer(b,E,T,L,R):a.vertexAttribPointer(b,E,T,I,L,R)}function y(b,E,T,I){g();let L=I.attributes,R=T.getAttributes(),P=E.defaultAttributeValues;for(let D in R){let F=R[D];if(F.location>=0){let H=L[D];if(H===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let W=H.normalized,Z=H.itemSize,et=t.get(H);if(et===void 0)continue;let ot=et.buffer,pt=et.type,ft=et.bytesPerElement,U=pt===a.INT||pt===a.UNSIGNED_INT||H.gpuType===Io;if(H.isInterleavedBufferAttribute){let V=H.data,j=V.stride,nt=H.offset;if(V.isInstancedInterleavedBuffer){for(let X=0;X<F.locationSize;X++)f(F.location+X,V.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let X=0;X<F.locationSize;X++)m(F.location+X);a.bindBuffer(a.ARRAY_BUFFER,ot);for(let X=0;X<F.locationSize;X++)M(F.location+X,Z/F.locationSize,pt,W,j*ft,(nt+Z/F.locationSize*X)*ft,U)}else{if(H.isInstancedBufferAttribute){for(let V=0;V<F.locationSize;V++)f(F.location+V,H.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let V=0;V<F.locationSize;V++)m(F.location+V);a.bindBuffer(a.ARRAY_BUFFER,ot);for(let V=0;V<F.locationSize;V++)M(F.location+V,Z/F.locationSize,pt,W,Z*ft,Z/F.locationSize*V*ft,U)}}else if(P!==void 0){let W=P[D];if(W!==void 0)switch(W.length){case 2:a.vertexAttrib2fv(F.location,W);break;case 3:a.vertexAttrib3fv(F.location,W);break;case 4:a.vertexAttrib4fv(F.location,W);break;default:a.vertexAttrib1fv(F.location,W)}}}}v()}function _(){C();for(let b in i){let E=i[b];for(let T in E){let I=E[T];for(let L in I)c(I[L].object),delete I[L];delete E[T]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let T in E){let I=E[T];for(let L in I)c(I[L].object),delete I[L];delete E[T]}delete i[b.id]}function A(b){for(let E in i){let T=i[E];if(T[b.id]===void 0)continue;let I=T[b.id];for(let L in I)c(I[L].object),delete I[L];delete T[b.id]}}function C(){S(),r=!0,s!==n&&(s=n,l(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Fg(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(a.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];e.update(p,i,1)}function h(l,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)r(l[x],c[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=c[g]*d[g];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function kg(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){return!(A!==Qe&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qi&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vi&&!C)}function h(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,w=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:w}}function Ng(a){let t=this,e=null,i=0,n=!1,s=!1,r=new sn,o=new ae,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=a.get(u);if(!n||x===null||x.length===0||s&&!m)s?c(null):l();else{let v=s?0:i,M=v*4,y=f.clippingState||null;h.value=y,y=c(x,d,M,p);for(let _=0;_!==M;++_)y[_]=e[_];f.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=h.value,x!==!0||m===null){let f=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=p;M!==g;++M,y+=4)r.copy(u[M]).applyMatrix4(v,o),r.normal.toArray(m,y),m[y+3]=r.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Bg(a){let t=new WeakMap;function e(r,o){return o===sr?r.mapping=xs:o===Ro&&(r.mapping=vs),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===sr||o===Ro)if(t.has(r)){let h=t.get(r).texture;return e(h,r.mapping)}else{let h=r.image;if(h&&h.height>0){let l=new no(h.height);return l.fromEquirectangularTexture(a,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ur=4,Ld=[.125,.215,.35,.446,.526,.582],ws=20,fc=new Qr,Ud=new $t,pc=null,mc=0,gc=0,xc=!1,bs=(1+Math.sqrt(5))/2,cr=1/bs,Fd=[new G(-bs,cr,0),new G(bs,cr,0),new G(-cr,0,bs),new G(cr,0,bs),new G(0,bs,-cr),new G(0,bs,cr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Og=new G,fr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:r=256,position:o=Og}=s;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=xc,t.scissorTest=!1,fh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:ln,format:Qe,colorSpace:cs,depthBuffer:!1},n=kd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(s)),this._blurMaterial=Vg(s,t,e)}return n}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,n,s){let h=new gi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ud),u.toneMapping=wn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let g=new Bn({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),m=new Qt(new tr,g),f=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,f=!0):(g.color.copy(Ud),f=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[M],s.y,s.z)):y===1?(h.up.set(0,0,l[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[M],s.z)):(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[M]));let _=this._cubeSize;fh(n,y*_,M>2?_:0,_,_),u.setRenderTarget(n),f&&u.render(m,h),u.render(t,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===xs||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;fh(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(r,fc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fd[(n-s-1)%Fd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){let h=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[n],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ws-1),g=s/x,m=isFinite(s)?1+Math.floor(c*g):ws;m>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let f=[],v=0;for(let A=0;A<ws;++A){let C=A/g,S=Math.exp(-C*C/2);f.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let y=this._sizeLods[n],_=3*y*(n>M-ur?n-M+ur:0),w=4*(this._cubeSize-y);fh(e,_,w,3*y,2*y),h.setRenderTarget(e),h.render(u,fc)}};function Hg(a){let t=[],e=[],i=[],n=a,s=a-ur+1+Ld.length;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let h=1/o;r>a-ur?h=Ld[r-a+ur-1]:r===0&&(h=0),i.push(h);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,x=6,g=3,m=2,f=1,v=new Float32Array(g*x*p),M=new Float32Array(m*x*p),y=new Float32Array(f*x*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,C=w>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(S,g*x*w),M.set(d,m*x*w);let b=[w,w,w,w,w,w];y.set(b,f*x*w)}let _=new Ot;_.setAttribute("position",new ie(v,g)),_.setAttribute("uv",new ie(M,m)),_.setAttribute("faceIndex",new ie(y,f)),t.push(_),n>ur&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kd(a,t,e){let i=new rn(a,t,e);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fh(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function Vg(a,t,e){let i=new Float32Array(ws),n=new G(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Nd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Bd(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function Gg(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,l=h===sr||h===Ro,c=h===xs||h===vs;if(l||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&n(p)?(e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Wg(a){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function qg(a,t,e,i){let n={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete n[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function h(u){let d=u.attributes;for(let p in d)t.update(d[p],a.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],w=v[M+1],A=v[M+2];d.push(_,w,w,A,A,_)}}else if(x!==void 0){let v=x.array;g=x.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,w=M+1,A=M+2;d.push(_,w,w,A,A,_)}}else return;let m=new(hc(d)?Or:ds)(d,1);m.version=g;let f=s.get(u);f&&t.remove(f),s.set(u,m)}function c(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function Xg(a,t,e){let i;function n(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function h(d,p){a.drawElements(i,p,s,d*r),e.update(p,i,1)}function l(d,p,x){x!==0&&(a.drawElementsInstanced(i,p,s,d*r,x),e.update(p,i,x))}function c(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,i,1)}function u(d,p,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/r,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,x);let f=0;for(let v=0;v<x;v++)f+=p[v]*g[v];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Yg(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function jg(a,t,e){let i=new WeakMap,n=new ge;function s(r,o,h){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*_*4*u),A=new Nr(w,y,_,u);A.type=Vi,A.needsUpdate=!0;let C=M*4;for(let b=0;b<u;b++){let E=m[b],T=f[b],I=v[b],L=y*_*4*b;for(let R=0;R<E.count;R++){let P=R*C;p===!0&&(n.fromBufferAttribute(E,R),w[L+P+0]=n.x,w[L+P+1]=n.y,w[L+P+2]=n.z,w[L+P+3]=0),x===!0&&(n.fromBufferAttribute(T,R),w[L+P+4]=n.x,w[L+P+5]=n.y,w[L+P+6]=n.z,w[L+P+7]=0),g===!0&&(n.fromBufferAttribute(I,R),w[L+P+8]=n.x,w[L+P+9]=n.y,w[L+P+10]=n.z,w[L+P+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new ne(y,_)},i.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(a,"morphTargetBaseInfluence",x),h.getUniforms().setValue(a,"morphTargetInfluences",l)}h.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function $g(a,t,e,i){let n=new WeakMap;function s(h){let l=i.render.frame,c=h.geometry,u=t.get(h,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==l&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),n.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function r(){n=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}var rf=new vi,Od=new qr(1,1),af=new Nr,of=new eo,hf=new Vr,Hd=[],Vd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function pr(a,t,e){let i=a[0];if(i<=0||i>0)return a;let n=t*e,s=Hd[n];if(s===void 0&&(s=new Float32Array(n),Hd[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function ti(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function ei(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function gh(a,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Zg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Kg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;a.uniform2fv(this.addr,t),ei(e,t)}}function Jg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;a.uniform3fv(this.addr,t),ei(e,t)}}function Qg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;a.uniform4fv(this.addr,t),ei(e,t)}}function tx(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;qd.set(i),a.uniformMatrix2fv(this.addr,!1,qd),ei(e,i)}}function ex(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Wd.set(i),a.uniformMatrix3fv(this.addr,!1,Wd),ei(e,i)}}function ix(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Gd.set(i),a.uniformMatrix4fv(this.addr,!1,Gd),ei(e,i)}}function nx(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function sx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;a.uniform2iv(this.addr,t),ei(e,t)}}function rx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;a.uniform3iv(this.addr,t),ei(e,t)}}function ax(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;a.uniform4iv(this.addr,t),ei(e,t)}}function ox(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function hx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;a.uniform2uiv(this.addr,t),ei(e,t)}}function lx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;a.uniform3uiv(this.addr,t),ei(e,t)}}function cx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;a.uniform4uiv(this.addr,t),ei(e,t)}}function ux(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Od.compareFunction=ac,s=Od):s=rf,e.setTexture2D(t||s,n)}function dx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||of,n)}function fx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||hf,n)}function px(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||af,n)}function mx(a){switch(a){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return Qg;case 35674:return tx;case 35675:return ex;case 35676:return ix;case 5124:case 35670:return nx;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return hx;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(a,t){a.uniform1fv(this.addr,t)}function xx(a,t){let e=pr(t,this.size,2);a.uniform2fv(this.addr,e)}function vx(a,t){let e=pr(t,this.size,3);a.uniform3fv(this.addr,e)}function yx(a,t){let e=pr(t,this.size,4);a.uniform4fv(this.addr,e)}function Mx(a,t){let e=pr(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function _x(a,t){let e=pr(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function bx(a,t){let e=pr(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function wx(a,t){a.uniform1iv(this.addr,t)}function Sx(a,t){a.uniform2iv(this.addr,t)}function Ex(a,t){a.uniform3iv(this.addr,t)}function Tx(a,t){a.uniform4iv(this.addr,t)}function Ax(a,t){a.uniform1uiv(this.addr,t)}function Rx(a,t){a.uniform2uiv(this.addr,t)}function Cx(a,t){a.uniform3uiv(this.addr,t)}function Ix(a,t){a.uniform4uiv(this.addr,t)}function Px(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ti(i,s)||(a.uniform1iv(this.addr,s),ei(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||rf,s[r])}function zx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ti(i,s)||(a.uniform1iv(this.addr,s),ei(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||of,s[r])}function Dx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ti(i,s)||(a.uniform1iv(this.addr,s),ei(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||hf,s[r])}function Lx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ti(i,s)||(a.uniform1iv(this.addr,s),ei(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||af,s[r])}function Ux(a){switch(a){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return yx;case 35674:return Mx;case 35675:return _x;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Lx}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Xd(a,t){a.seq.push(t),a.map[t.id]=t}function Fx(a,t,e){let i=a.name,n=i.length;for(vc.lastIndex=0;;){let s=vc.exec(i),r=vc.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&r+2===n){Xd(e,l===void 0?new yc(o,a,t):new Mc(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new _c(o),Xd(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);Fx(s,r,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.id in e&&i.push(r)}return i}};function Yd(a,t,e){let i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}var kx=37297,Nx=0;function Bx(a,t){let e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}var jd=new ae;function Ox(a){xe._getMatrix(jd,xe.workingColorSpace,a);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(a)){case Fr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function $d(a,t,e){let i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bx(a.getShaderSource(t),o)}else return s}function Hx(a,t){let e=Ox(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vx(a,t){let e;switch(t){case dd:e="Linear";break;case fd:e="Reinhard";break;case pd:e="Cineon";break;case Ao:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new G;function Gx(){xe.getLuminanceCoefficients(ph);let a=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function qx(a){let t=[];for(let e in a){let i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xx(a,t){let e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=a.getActiveAttrib(t,n),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function ha(a){return a!==""}function Zd(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kd(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(a){return a.replace(Yx,$x)}var jx=new Map;function $x(a,t){let e=he[t];if(e===void 0){let i=jx.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(a){return a.replace(Zx,Kx)}function Kx(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Qd(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function Jx(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===ea?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qx(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t1(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function e1(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case To:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function i1(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function n1(a,t,e,i){let n=a.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,h=Jx(e),l=Qx(e),c=t1(e),u=e1(e),d=i1(e),p=Wx(e),x=qx(s),g=n.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),f.length>0&&(f+=`
`)):(m=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),f=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?he.tonemapping_pars_fragment:"",e.toneMapping!==wn?Vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),r=bc(r),r=Zd(r,e),r=Kd(r,e),o=bc(o),o=Zd(o,e),o=Kd(o,e),r=Jd(r),o=Jd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+m+r,y=v+f+o,_=Yd(n,n.VERTEX_SHADER,M),w=Yd(n,n.FRAGMENT_SHADER,y);n.attachShader(g,_),n.attachShader(g,w),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(E){if(a.debug.checkShaderErrors){let T=n.getProgramInfoLog(g)||"",I=n.getShaderInfoLog(_)||"",L=n.getShaderInfoLog(w)||"",R=T.trim(),P=I.trim(),D=L.trim(),F=!0,H=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(F=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,g,_,w);else{let W=$d(n,_,"vertex"),Z=$d(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+W+`
`+Z)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(P===""||D==="")&&(H=!1);H&&(E.diagnostics={runnable:F,programLog:R,vertexShader:{log:P,prefix:m},fragmentShader:{log:D,prefix:f}})}n.deleteShader(_),n.deleteShader(w),C=new dr(n,g),S=Xx(n,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(g,kx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var s1=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sc(t),e.set(t,i)),i}},Sc=class{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}};function r1(a,t,e,i,n,s,r){let o=new Br,h=new wc,l=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,E,T,I){let L=T.fog,R=I.geometry,P=S.isMeshStandardMaterial?T.environment:null,D=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),F=D&&D.mapping===ia?D.image.height:null,H=x[S.type];S.precision!==null&&(p=n.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let W=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Z=W!==void 0?W.length:0,et=0;R.morphAttributes.position!==void 0&&(et=1),R.morphAttributes.normal!==void 0&&(et=2),R.morphAttributes.color!==void 0&&(et=3);let ot,pt,ft,U;if(H){let ye=cn[H];ot=ye.vertexShader,pt=ye.fragmentShader}else ot=S.vertexShader,pt=S.fragmentShader,h.update(S),ft=h.getVertexShaderID(S),U=h.getFragmentShaderID(S);let V=a.getRenderTarget(),j=a.state.buffers.depth.getReversed(),nt=I.isInstancedMesh===!0,X=I.isBatchedMesh===!0,tt=!!S.map,ht=!!S.matcap,N=!!D,gt=!!S.aoMap,vt=!!S.lightMap,yt=!!S.bumpMap,mt=!!S.normalMap,Kt=!!S.displacementMap,Tt=!!S.emissiveMap,Bt=!!S.metalnessMap,ce=!!S.roughnessMap,jt=S.anisotropy>0,O=S.clearcoat>0,z=S.dispersion>0,$=S.iridescence>0,it=S.sheen>0,ct=S.transmission>0,st=jt&&!!S.anisotropyMap,Dt=O&&!!S.clearcoatMap,wt=O&&!!S.clearcoatNormalMap,Lt=O&&!!S.clearcoatRoughnessMap,kt=$&&!!S.iridescenceMap,xt=$&&!!S.iridescenceThicknessMap,At=it&&!!S.sheenColorMap,Xt=it&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Pt=!!S.specularColorMap,ue=!!S.specularIntensityMap,Y=ct&&!!S.transmissionMap,St=ct&&!!S.thicknessMap,Rt=!!S.gradientMap,Nt=!!S.alphaMap,Mt=S.alphaTest>0,ut=!!S.alphaHash,Vt=!!S.extensions,re=wn;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(re=a.toneMapping);let Ie={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:pt,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:X,batchingColor:X&&I._colorsTexture!==null,instancing:nt,instancingColor:nt&&I.instanceColor!==null,instancingMorph:nt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?a.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:cs,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:ht,envMap:N,envMapMode:N&&D.mapping,envMapCubeUVHeight:F,aoMap:gt,lightMap:vt,bumpMap:yt,normalMap:mt,displacementMap:d&&Kt,emissiveMap:Tt,normalMapObjectSpace:mt&&S.normalMapType===_d,normalMapTangentSpace:mt&&S.normalMapType===uh,metalnessMap:Bt,roughnessMap:ce,anisotropy:jt,anisotropyMap:st,clearcoat:O,clearcoatMap:Dt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Lt,dispersion:z,iridescence:$,iridescenceMap:kt,iridescenceThicknessMap:xt,sheen:it,sheenColorMap:At,sheenRoughnessMap:Xt,specularMap:Wt,specularColorMap:Pt,specularIntensityMap:ue,transmission:ct,transmissionMap:Y,thicknessMap:St,gradientMap:Rt,opaque:S.transparent===!1&&S.blending===hs&&S.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Mt,alphaHash:ut,combine:S.combine,mapUv:tt&&g(S.map.channel),aoMapUv:gt&&g(S.aoMap.channel),lightMapUv:vt&&g(S.lightMap.channel),bumpMapUv:yt&&g(S.bumpMap.channel),normalMapUv:mt&&g(S.normalMap.channel),displacementMapUv:Kt&&g(S.displacementMap.channel),emissiveMapUv:Tt&&g(S.emissiveMap.channel),metalnessMapUv:Bt&&g(S.metalnessMap.channel),roughnessMapUv:ce&&g(S.roughnessMap.channel),anisotropyMapUv:st&&g(S.anisotropyMap.channel),clearcoatMapUv:Dt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:wt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&g(S.sheenRoughnessMap.channel),specularMapUv:Wt&&g(S.specularMap.channel),specularColorMapUv:Pt&&g(S.specularColorMap.channel),specularIntensityMapUv:ue&&g(S.specularIntensityMap.channel),transmissionMapUv:Y&&g(S.transmissionMap.channel),thicknessMapUv:St&&g(S.thicknessMap.channel),alphaMapUv:Nt&&g(S.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(mt||jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(tt||Nt),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&E.length>0,shadowMapType:a.shadowMap.type,toneMapping:re,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&xe.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===de,flipSided:S.side===ui,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)b.push(E),b.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(b,S),M(b,S),b.push(a.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let b=x[S.type],E;if(b){let T=cn[b];E=zd.clone(T.uniforms)}else E=S.uniforms;return E}function _(S,b){let E;for(let T=0,I=c.length;T<I;T++){let L=c[T];if(L.cacheKey===b){E=L,++E.usedTimes;break}}return E===void 0&&(E=new n1(a,b,S,s),c.push(E)),E}function w(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function A(S){h.remove(S)}function C(){h.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:C}}function a1(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,h){a.get(r)[o]=h}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function o1(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function tf(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function ef(){let a=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,p,x,g,m){let f=a[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},a[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,x,g,m){let f=r(u,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function h(u,d,p,x,g,m){let f=r(u,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||o1),i.length>1&&i.sort(d||tf),n.length>1&&n.sort(d||tf)}function c(){for(let u=t,d=a.length;u<d;u++){let p=a[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:c,sort:l}}function h1(){let a=new WeakMap;function t(i,n){let s=a.get(i),r;return s===void 0?(r=new ef,a.set(i,[r])):n>=s.length?(r=new ef,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function l1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new $t};break;case"SpotLight":e={position:new G,direction:new G,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new G,halfWidth:new G,halfHeight:new G};break}return a[t.id]=e,e}}}function c1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var u1=0;function d1(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function f1(a){let t=new l1,e=c1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let n=new G,s=new Gt,r=new Gt;function o(l){let c=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,v=0,M=0,y=0,_=0,w=0,A=0;l.sort(d1);for(let S=0,b=l.length;S<b;S++){let E=l[S],T=E.color,I=E.intensity,L=E.distance,R=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=T.r*I,u+=T.g*I,d+=T.b*I;else if(E.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(E.sh.coefficients[P],I);A++}else if(E.isDirectionalLight){let P=t.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,F=e.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=R,i.directionalShadowMatrix[p]=E.shadow.matrix,v++}i.directional[p]=P,p++}else if(E.isSpotLight){let P=t.get(E);P.position.setFromMatrixPosition(E.matrixWorld),P.color.copy(T).multiplyScalar(I),P.distance=L,P.coneCos=Math.cos(E.angle),P.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),P.decay=E.decay,i.spot[g]=P;let D=E.shadow;if(E.map&&(i.spotLightMap[_]=E.map,_++,D.updateMatrices(E),E.castShadow&&w++),i.spotLightMatrix[g]=D.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=R,y++}g++}else if(E.isRectAreaLight){let P=t.get(E);P.color.copy(T).multiplyScalar(I),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=P,m++}else if(E.isPointLight){let P=t.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),P.distance=E.distance,P.decay=E.decay,E.castShadow){let D=E.shadow,F=e.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,i.pointShadow[x]=F,i.pointShadowMap[x]=R,i.pointShadowMatrix[x]=E.shadow.matrix,M++}i.point[x]=P,x++}else if(E.isHemisphereLight){let P=t.get(E);P.skyColor.copy(E.color).multiplyScalar(I),P.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[f]=P,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,C.directionalLength=p,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=A,i.version=u1++)}function h(l,c){let u=0,d=0,p=0,x=0,g=0,m=c.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let M=l[f];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:h,state:i}}function nf(a){let t=new f1(a),e=[],i=[];function n(c){l.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:r}}function p1(a){let t=new WeakMap;function e(n,s=0){let r=t.get(n),o;return r===void 0?(o=new nf(a),t.set(n,[o])):s>=r.length?(o=new nf(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`;function x1(a,t,e){let i=new Hn,n=new ne,s=new ne,r=new ge,o=new Vn({depthPacking:hr}),h=new ro,l={},c=e.maxTextureSize,u={[Mn]:ui,[ui]:Mn,[de]:de},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let f=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=a.getRenderTarget(),b=a.getActiveCubeFace(),E=a.getActiveMipmapLevel(),T=a.state;T.setBlending(bn),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let I=f!==hn&&this.type===hn,L=f===hn&&this.type!==hn;for(let R=0,P=w.length;R<P;R++){let D=w[R],F=D.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let H=F.getFrameExtents();if(n.multiply(H),s.copy(F.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/H.x),n.x=s.x*H.x,F.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/H.y),n.y=s.y*H.y,F.mapSize.y=s.y)),F.map===null||I===!0||L===!0){let Z=this.type!==hn?{minFilter:Ci,magFilter:Ci}:{};F.map!==null&&F.map.dispose(),F.map=new rn(n.x,n.y,Z),F.map.texture.name=D.name+".shadowMap",F.camera.updateProjectionMatrix()}a.setRenderTarget(F.map),a.clear();let W=F.getViewportCount();for(let Z=0;Z<W;Z++){let et=F.getViewport(Z);r.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),T.viewport(r),F.updateMatrices(D,Z),i=F.getFrustum(),y(A,C,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===hn&&v(F,C),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(S,b,E)};function v(w,A){let C=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rn(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,a.setRenderTarget(w.mapPass),a.clear(),a.renderBufferDirect(A,null,C,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,a.setRenderTarget(w.map),a.clear(),a.renderBufferDirect(A,null,C,p,g,null)}function M(w,A,C,S){let b=null,E=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)b=E;else if(b=C.isPointLight===!0?h:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let T=b.uuid,I=A.uuid,L=l[T];L===void 0&&(L={},l[T]=L);let R=L[I];R===void 0&&(R=b.clone(),L[I]=R,A.addEventListener("dispose",_)),b=R}if(b.visible=A.visible,b.wireframe=A.wireframe,S===hn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let T=a.properties.get(b);T.light=C}return b}function y(w,A,C,S,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===hn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let I=t.update(w),L=w.material;if(Array.isArray(L)){let R=I.groups;for(let P=0,D=R.length;P<D;P++){let F=R[P],H=L[F.materialIndex];if(H&&H.visible){let W=M(w,H,S,b);w.onBeforeShadow(a,w,A,C,I,W,F),a.renderBufferDirect(C,null,I,W,w,F),w.onAfterShadow(a,w,A,C,I,W,F)}}}else if(L.visible){let R=M(w,L,S,b);w.onBeforeShadow(a,w,A,C,I,R,null),a.renderBufferDirect(C,null,I,R,w,null),w.onAfterShadow(a,w,A,C,I,R,null)}}let T=w.children;for(let I=0,L=T.length;I<L;I++)y(T[I],A,C,S,b)}function _(w){w.target.removeEventListener("dispose",_);for(let C in l){let S=l[C],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var v1={[yo]:Mo,[_o]:So,[bo]:Eo,[ls]:wo,[Mo]:yo,[So]:_o,[Eo]:bo,[wo]:ls};function y1(a,t){function e(){let Y=!1,St=new ge,Rt=null,Nt=new ge(0,0,0,0);return{setMask:function(Mt){Rt!==Mt&&!Y&&(a.colorMask(Mt,Mt,Mt,Mt),Rt=Mt)},setLocked:function(Mt){Y=Mt},setClear:function(Mt,ut,Vt,re,Ie){Ie===!0&&(Mt*=re,ut*=re,Vt*=re),St.set(Mt,ut,Vt,re),Nt.equals(St)===!1&&(a.clearColor(Mt,ut,Vt,re),Nt.copy(St))},reset:function(){Y=!1,Rt=null,Nt.set(-1,0,0,0)}}}function i(){let Y=!1,St=!1,Rt=null,Nt=null,Mt=null;return{setReversed:function(ut){if(St!==ut){let Vt=t.get("EXT_clip_control");ut?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),St=ut;let re=Mt;Mt=null,this.setClear(re)}},getReversed:function(){return St},setTest:function(ut){ut?V(a.DEPTH_TEST):j(a.DEPTH_TEST)},setMask:function(ut){Rt!==ut&&!Y&&(a.depthMask(ut),Rt=ut)},setFunc:function(ut){if(St&&(ut=v1[ut]),Nt!==ut){switch(ut){case yo:a.depthFunc(a.NEVER);break;case Mo:a.depthFunc(a.ALWAYS);break;case _o:a.depthFunc(a.LESS);break;case ls:a.depthFunc(a.LEQUAL);break;case bo:a.depthFunc(a.EQUAL);break;case wo:a.depthFunc(a.GEQUAL);break;case So:a.depthFunc(a.GREATER);break;case Eo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Nt=ut}},setLocked:function(ut){Y=ut},setClear:function(ut){Mt!==ut&&(St&&(ut=1-ut),a.clearDepth(ut),Mt=ut)},reset:function(){Y=!1,Rt=null,Nt=null,Mt=null,St=!1}}}function n(){let Y=!1,St=null,Rt=null,Nt=null,Mt=null,ut=null,Vt=null,re=null,Ie=null;return{setTest:function(ye){Y||(ye?V(a.STENCIL_TEST):j(a.STENCIL_TEST))},setMask:function(ye){St!==ye&&!Y&&(a.stencilMask(ye),St=ye)},setFunc:function(ye,dn,nn){(Rt!==ye||Nt!==dn||Mt!==nn)&&(a.stencilFunc(ye,dn,nn),Rt=ye,Nt=dn,Mt=nn)},setOp:function(ye,dn,nn){(ut!==ye||Vt!==dn||re!==nn)&&(a.stencilOp(ye,dn,nn),ut=ye,Vt=dn,re=nn)},setLocked:function(ye){Y=ye},setClear:function(ye){Ie!==ye&&(a.clearStencil(ye),Ie=ye)},reset:function(){Y=!1,St=null,Rt=null,Nt=null,Mt=null,ut=null,Vt=null,re=null,Ie=null}}}let s=new e,r=new i,o=new n,h=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,v=null,M=null,y=null,_=null,w=null,A=new $t(0,0,0),C=0,S=!1,b=null,E=null,T=null,I=null,L=null,R=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,D=0,F=a.getParameter(a.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=D>=2);let H=null,W={},Z=a.getParameter(a.SCISSOR_BOX),et=a.getParameter(a.VIEWPORT),ot=new ge().fromArray(Z),pt=new ge().fromArray(et);function ft(Y,St,Rt,Nt){let Mt=new Uint8Array(4),ut=a.createTexture();a.bindTexture(Y,ut),a.texParameteri(Y,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(Y,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Vt=0;Vt<Rt;Vt++)Y===a.TEXTURE_3D||Y===a.TEXTURE_2D_ARRAY?a.texImage3D(St,0,a.RGBA,1,1,Nt,0,a.RGBA,a.UNSIGNED_BYTE,Mt):a.texImage2D(St+Vt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Mt);return ut}let U={};U[a.TEXTURE_2D]=ft(a.TEXTURE_2D,a.TEXTURE_2D,1),U[a.TEXTURE_CUBE_MAP]=ft(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[a.TEXTURE_2D_ARRAY]=ft(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),U[a.TEXTURE_3D]=ft(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),V(a.DEPTH_TEST),r.setFunc(ls),yt(!1),mt($l),V(a.CULL_FACE),gt(bn);function V(Y){c[Y]!==!0&&(a.enable(Y),c[Y]=!0)}function j(Y){c[Y]!==!1&&(a.disable(Y),c[Y]=!1)}function nt(Y,St){return u[Y]!==St?(a.bindFramebuffer(Y,St),u[Y]=St,Y===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=St),Y===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=St),!0):!1}function X(Y,St){let Rt=p,Nt=!1;if(Y){Rt=d.get(St),Rt===void 0&&(Rt=[],d.set(St,Rt));let Mt=Y.textures;if(Rt.length!==Mt.length||Rt[0]!==a.COLOR_ATTACHMENT0){for(let ut=0,Vt=Mt.length;ut<Vt;ut++)Rt[ut]=a.COLOR_ATTACHMENT0+ut;Rt.length=Mt.length,Nt=!0}}else Rt[0]!==a.BACK&&(Rt[0]=a.BACK,Nt=!0);Nt&&a.drawBuffers(Rt)}function tt(Y){return x!==Y?(a.useProgram(Y),x=Y,!0):!1}let ht={[Nn]:a.FUNC_ADD,[ju]:a.FUNC_SUBTRACT,[$u]:a.FUNC_REVERSE_SUBTRACT};ht[Zu]=a.MIN,ht[Ku]=a.MAX;let N={[Ju]:a.ZERO,[vo]:a.ONE,[Qu]:a.SRC_COLOR,[$a]:a.SRC_ALPHA,[rd]:a.SRC_ALPHA_SATURATE,[nd]:a.DST_COLOR,[ed]:a.DST_ALPHA,[td]:a.ONE_MINUS_SRC_COLOR,[js]:a.ONE_MINUS_SRC_ALPHA,[sd]:a.ONE_MINUS_DST_COLOR,[id]:a.ONE_MINUS_DST_ALPHA,[ad]:a.CONSTANT_COLOR,[od]:a.ONE_MINUS_CONSTANT_COLOR,[hd]:a.CONSTANT_ALPHA,[ld]:a.ONE_MINUS_CONSTANT_ALPHA};function gt(Y,St,Rt,Nt,Mt,ut,Vt,re,Ie,ye){if(Y===bn){g===!0&&(j(a.BLEND),g=!1);return}if(g===!1&&(V(a.BLEND),g=!0),Y!==xo){if(Y!==m||ye!==S){if((f!==Nn||y!==Nn)&&(a.blendEquation(a.FUNC_ADD),f=Nn,y=Nn),ye)switch(Y){case hs:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.ONE,a.ONE);break;case Zl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Kl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case hs:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,M=null,_=null,w=null,A.set(0,0,0),C=0,m=Y,S=ye}return}Mt=Mt||St,ut=ut||Rt,Vt=Vt||Nt,(St!==f||Mt!==y)&&(a.blendEquationSeparate(ht[St],ht[Mt]),f=St,y=Mt),(Rt!==v||Nt!==M||ut!==_||Vt!==w)&&(a.blendFuncSeparate(N[Rt],N[Nt],N[ut],N[Vt]),v=Rt,M=Nt,_=ut,w=Vt),(re.equals(A)===!1||Ie!==C)&&(a.blendColor(re.r,re.g,re.b,Ie),A.copy(re),C=Ie),m=Y,S=!1}function vt(Y,St){Y.side===de?j(a.CULL_FACE):V(a.CULL_FACE);let Rt=Y.side===ui;St&&(Rt=!Rt),yt(Rt),Y.blending===hs&&Y.transparent===!1?gt(bn):gt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Nt=Y.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Tt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?V(a.SAMPLE_ALPHA_TO_COVERAGE):j(a.SAMPLE_ALPHA_TO_COVERAGE)}function yt(Y){b!==Y&&(Y?a.frontFace(a.CW):a.frontFace(a.CCW),b=Y)}function mt(Y){Y!==qu?(V(a.CULL_FACE),Y!==E&&(Y===$l?a.cullFace(a.BACK):Y===Xu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):j(a.CULL_FACE),E=Y}function Kt(Y){Y!==T&&(P&&a.lineWidth(Y),T=Y)}function Tt(Y,St,Rt){Y?(V(a.POLYGON_OFFSET_FILL),(I!==St||L!==Rt)&&(a.polygonOffset(St,Rt),I=St,L=Rt)):j(a.POLYGON_OFFSET_FILL)}function Bt(Y){Y?V(a.SCISSOR_TEST):j(a.SCISSOR_TEST)}function ce(Y){Y===void 0&&(Y=a.TEXTURE0+R-1),H!==Y&&(a.activeTexture(Y),H=Y)}function jt(Y,St,Rt){Rt===void 0&&(H===null?Rt=a.TEXTURE0+R-1:Rt=H);let Nt=W[Rt];Nt===void 0&&(Nt={type:void 0,texture:void 0},W[Rt]=Nt),(Nt.type!==Y||Nt.texture!==St)&&(H!==Rt&&(a.activeTexture(Rt),H=Rt),a.bindTexture(Y,St||U[Y]),Nt.type=Y,Nt.texture=St)}function O(){let Y=W[H];Y!==void 0&&Y.type!==void 0&&(a.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function z(){try{a.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{a.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{a.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{a.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{a.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{a.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{a.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{a.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{a.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{a.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){ot.equals(Y)===!1&&(a.scissor(Y.x,Y.y,Y.z,Y.w),ot.copy(Y))}function Xt(Y){pt.equals(Y)===!1&&(a.viewport(Y.x,Y.y,Y.z,Y.w),pt.copy(Y))}function Wt(Y,St){let Rt=l.get(St);Rt===void 0&&(Rt=new WeakMap,l.set(St,Rt));let Nt=Rt.get(Y);Nt===void 0&&(Nt=a.getUniformBlockIndex(St,Y.name),Rt.set(Y,Nt))}function Pt(Y,St){let Nt=l.get(St).get(Y);h.get(St)!==Nt&&(a.uniformBlockBinding(St,Nt,Y.__bindingPointIndex),h.set(St,Nt))}function ue(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},H=null,W={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,v=null,M=null,y=null,_=null,w=null,A=new $t(0,0,0),C=0,S=!1,b=null,E=null,T=null,I=null,L=null,ot.set(0,0,a.canvas.width,a.canvas.height),pt.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:V,disable:j,bindFramebuffer:nt,drawBuffers:X,useProgram:tt,setBlending:gt,setMaterial:vt,setFlipSided:yt,setCullFace:mt,setLineWidth:Kt,setPolygonOffset:Tt,setScissorTest:Bt,activeTexture:ce,bindTexture:jt,unbindTexture:O,compressedTexImage2D:z,compressedTexImage3D:$,texImage2D:kt,texImage3D:xt,updateUBOMapping:Wt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:Lt,texSubImage2D:it,texSubImage3D:ct,compressedTexSubImage2D:st,compressedTexSubImage3D:Dt,scissor:At,viewport:Xt,reset:ue}}function M1(a,t,e,i,n,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,z){return p?new OffscreenCanvas(O,z):Zs("canvas")}function g(O,z,$){let it=1,ct=jt(O);if((ct.width>$||ct.height>$)&&(it=$/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let st=Math.floor(it*ct.width),Dt=Math.floor(it*ct.height);u===void 0&&(u=x(st,Dt));let wt=z?x(st,Dt):u;return wt.width=st,wt.height=Dt,wt.getContext("2d").drawImage(O,0,0,st,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+st+"x"+Dt+")."),wt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){a.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?a.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(O,z,$,it,ct=!1){if(O!==null){if(a[O]!==void 0)return a[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let st=z;if(z===a.RED&&($===a.FLOAT&&(st=a.R32F),$===a.HALF_FLOAT&&(st=a.R16F),$===a.UNSIGNED_BYTE&&(st=a.R8)),z===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(st=a.R8UI),$===a.UNSIGNED_SHORT&&(st=a.R16UI),$===a.UNSIGNED_INT&&(st=a.R32UI),$===a.BYTE&&(st=a.R8I),$===a.SHORT&&(st=a.R16I),$===a.INT&&(st=a.R32I)),z===a.RG&&($===a.FLOAT&&(st=a.RG32F),$===a.HALF_FLOAT&&(st=a.RG16F),$===a.UNSIGNED_BYTE&&(st=a.RG8)),z===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(st=a.RG8UI),$===a.UNSIGNED_SHORT&&(st=a.RG16UI),$===a.UNSIGNED_INT&&(st=a.RG32UI),$===a.BYTE&&(st=a.RG8I),$===a.SHORT&&(st=a.RG16I),$===a.INT&&(st=a.RG32I)),z===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(st=a.RGB8UI),$===a.UNSIGNED_SHORT&&(st=a.RGB16UI),$===a.UNSIGNED_INT&&(st=a.RGB32UI),$===a.BYTE&&(st=a.RGB8I),$===a.SHORT&&(st=a.RGB16I),$===a.INT&&(st=a.RGB32I)),z===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(st=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(st=a.RGBA16UI),$===a.UNSIGNED_INT&&(st=a.RGBA32UI),$===a.BYTE&&(st=a.RGBA8I),$===a.SHORT&&(st=a.RGBA16I),$===a.INT&&(st=a.RGBA32I)),z===a.RGB&&($===a.UNSIGNED_INT_5_9_9_9_REV&&(st=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(st=a.R11F_G11F_B10F)),z===a.RGBA){let Dt=ct?Fr:xe.getTransfer(it);$===a.FLOAT&&(st=a.RGBA32F),$===a.HALF_FLOAT&&(st=a.RGBA16F),$===a.UNSIGNED_BYTE&&(st=Dt===_e?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT_4_4_4_4&&(st=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(st=a.RGB5_A1)}return(st===a.R16F||st===a.R32F||st===a.RG16F||st===a.RG32F||st===a.RGBA16F||st===a.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(O,z){let $;return O?z===null||z===Xn||z===ar?$=a.DEPTH24_STENCIL8:z===Vi?$=a.DEPTH32F_STENCIL8:z===rr&&($=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Xn||z===ar?$=a.DEPTH_COMPONENT24:z===Vi?$=a.DEPTH_COMPONENT32F:z===rr&&($=a.DEPTH_COMPONENT16),$}function _(O,z){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ci&&O.minFilter!==hi?Math.log2(Math.max(z.width,z.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?z.mipmaps.length:1}function w(O){let z=O.target;z.removeEventListener("dispose",w),C(z),z.isVideoTexture&&c.delete(z)}function A(O){let z=O.target;z.removeEventListener("dispose",A),b(z)}function C(O){let z=i.get(O);if(z.__webglInit===void 0)return;let $=O.source,it=d.get($);if(it){let ct=it[z.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(O),Object.keys(it).length===0&&d.delete($)}i.remove(O)}function S(O){let z=i.get(O);a.deleteTexture(z.__webglTexture);let $=O.source,it=d.get($);delete it[z.__cacheKey],r.memory.textures--}function b(O){let z=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(z.__webglFramebuffer[it]))for(let ct=0;ct<z.__webglFramebuffer[it].length;ct++)a.deleteFramebuffer(z.__webglFramebuffer[it][ct]);else a.deleteFramebuffer(z.__webglFramebuffer[it]);z.__webglDepthbuffer&&a.deleteRenderbuffer(z.__webglDepthbuffer[it])}else{if(Array.isArray(z.__webglFramebuffer))for(let it=0;it<z.__webglFramebuffer.length;it++)a.deleteFramebuffer(z.__webglFramebuffer[it]);else a.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&a.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&a.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let it=0;it<z.__webglColorRenderbuffer.length;it++)z.__webglColorRenderbuffer[it]&&a.deleteRenderbuffer(z.__webglColorRenderbuffer[it]);z.__webglDepthRenderbuffer&&a.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let $=O.textures;for(let it=0,ct=$.length;it<ct;it++){let st=i.get($[it]);st.__webglTexture&&(a.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove($[it])}i.remove(O)}let E=0;function T(){E=0}function I(){let O=E;return O>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+n.maxTextures),E+=1,O}function L(O){let z=[];return z.push(O.wrapS),z.push(O.wrapT),z.push(O.wrapR||0),z.push(O.magFilter),z.push(O.minFilter),z.push(O.anisotropy),z.push(O.internalFormat),z.push(O.format),z.push(O.type),z.push(O.generateMipmaps),z.push(O.premultiplyAlpha),z.push(O.flipY),z.push(O.unpackAlignment),z.push(O.colorSpace),z.join()}function R(O,z){let $=i.get(O);if(O.isVideoTexture&&Bt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){let it=O.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U($,O,z);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+z)}function P(O,z){let $=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){U($,O,z);return}e.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+z)}function D(O,z){let $=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){U($,O,z);return}e.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+z)}function F(O,z){let $=i.get(O);if(O.version>0&&$.__version!==O.version){V($,O,z);return}e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+z)}let H={[Hi]:a.REPEAT,[kn]:a.CLAMP_TO_EDGE,[Za]:a.MIRRORED_REPEAT},W={[Ci]:a.NEAREST,[yd]:a.NEAREST_MIPMAP_NEAREST,[na]:a.NEAREST_MIPMAP_LINEAR,[hi]:a.LINEAR,[Co]:a.LINEAR_MIPMAP_NEAREST,[qn]:a.LINEAR_MIPMAP_LINEAR},Z={[bd]:a.NEVER,[Rd]:a.ALWAYS,[wd]:a.LESS,[ac]:a.LEQUAL,[Sd]:a.EQUAL,[Ad]:a.GEQUAL,[Ed]:a.GREATER,[Td]:a.NOTEQUAL};function et(O,z){if(z.type===Vi&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===hi||z.magFilter===Co||z.magFilter===na||z.magFilter===qn||z.minFilter===hi||z.minFilter===Co||z.minFilter===na||z.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(O,a.TEXTURE_WRAP_S,H[z.wrapS]),a.texParameteri(O,a.TEXTURE_WRAP_T,H[z.wrapT]),(O===a.TEXTURE_3D||O===a.TEXTURE_2D_ARRAY)&&a.texParameteri(O,a.TEXTURE_WRAP_R,H[z.wrapR]),a.texParameteri(O,a.TEXTURE_MAG_FILTER,W[z.magFilter]),a.texParameteri(O,a.TEXTURE_MIN_FILTER,W[z.minFilter]),z.compareFunction&&(a.texParameteri(O,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(O,a.TEXTURE_COMPARE_FUNC,Z[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Ci||z.minFilter!==na&&z.minFilter!==qn||z.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");a.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,n.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function ot(O,z){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,z.addEventListener("dispose",w));let it=z.source,ct=d.get(it);ct===void 0&&(ct={},d.set(it,ct));let st=L(z);if(st!==O.__cacheKey){ct[st]===void 0&&(ct[st]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,$=!0),ct[st].usedTimes++;let Dt=ct[O.__cacheKey];Dt!==void 0&&(ct[O.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(z)),O.__cacheKey=st,O.__webglTexture=ct[st].texture}return $}function pt(O,z,$){return Math.floor(Math.floor(O/$)/z)}function ft(O,z,$,it){let st=O.updateRanges;if(st.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,z.width,z.height,$,it,z.data);else{st.sort((xt,At)=>xt.start-At.start);let Dt=0;for(let xt=1;xt<st.length;xt++){let At=st[Dt],Xt=st[xt],Wt=At.start+At.count,Pt=pt(Xt.start,z.width,4),ue=pt(At.start,z.width,4);Xt.start<=Wt+1&&Pt===ue&&pt(Xt.start+Xt.count-1,z.width,4)===Pt?At.count=Math.max(At.count,Xt.start+Xt.count-At.start):(++Dt,st[Dt]=Xt)}st.length=Dt+1;let wt=a.getParameter(a.UNPACK_ROW_LENGTH),Lt=a.getParameter(a.UNPACK_SKIP_PIXELS),kt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,z.width);for(let xt=0,At=st.length;xt<At;xt++){let Xt=st[xt],Wt=Math.floor(Xt.start/4),Pt=Math.ceil(Xt.count/4),ue=Wt%z.width,Y=Math.floor(Wt/z.width),St=Pt,Rt=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,ue),a.pixelStorei(a.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(a.TEXTURE_2D,0,ue,Y,St,Rt,$,it,z.data)}O.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,wt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Lt),a.pixelStorei(a.UNPACK_SKIP_ROWS,kt)}}function U(O,z,$){let it=a.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(it=a.TEXTURE_2D_ARRAY),z.isData3DTexture&&(it=a.TEXTURE_3D);let ct=ot(O,z),st=z.source;e.bindTexture(it,O.__webglTexture,a.TEXTURE0+$);let Dt=i.get(st);if(st.version!==Dt.__version||ct===!0){e.activeTexture(a.TEXTURE0+$);let wt=xe.getPrimaries(xe.workingColorSpace),Lt=z.colorSpace===Sn?null:xe.getPrimaries(z.colorSpace),kt=z.colorSpace===Sn||wt===Lt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,z.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,z.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let xt=g(z.image,!1,n.maxTextureSize);xt=ce(z,xt);let At=s.convert(z.format,z.colorSpace),Xt=s.convert(z.type),Wt=M(z.internalFormat,At,Xt,z.colorSpace,z.isVideoTexture);et(it,z);let Pt,ue=z.mipmaps,Y=z.isVideoTexture!==!0,St=Dt.__version===void 0||ct===!0,Rt=st.dataReady,Nt=_(z,xt);if(z.isDepthTexture)Wt=y(z.format===or,z.type),St&&(Y?e.texStorage2D(a.TEXTURE_2D,1,Wt,xt.width,xt.height):e.texImage2D(a.TEXTURE_2D,0,Wt,xt.width,xt.height,0,At,Xt,null));else if(z.isDataTexture)if(ue.length>0){Y&&St&&e.texStorage2D(a.TEXTURE_2D,Nt,Wt,ue[0].width,ue[0].height);for(let Mt=0,ut=ue.length;Mt<ut;Mt++)Pt=ue[Mt],Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,At,Xt,Pt.data):e.texImage2D(a.TEXTURE_2D,Mt,Wt,Pt.width,Pt.height,0,At,Xt,Pt.data);z.generateMipmaps=!1}else Y?(St&&e.texStorage2D(a.TEXTURE_2D,Nt,Wt,xt.width,xt.height),Rt&&ft(z,xt,At,Xt)):e.texImage2D(a.TEXTURE_2D,0,Wt,xt.width,xt.height,0,At,Xt,xt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Y&&St&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Nt,Wt,ue[0].width,ue[0].height,xt.depth);for(let Mt=0,ut=ue.length;Mt<ut;Mt++)if(Pt=ue[Mt],z.format!==Qe)if(At!==null)if(Y){if(Rt)if(z.layerUpdates.size>0){let Vt=dc(Pt.width,Pt.height,z.format,z.type);for(let re of z.layerUpdates){let Ie=Pt.data.subarray(re*Vt/Pt.data.BYTES_PER_ELEMENT,(re+1)*Vt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Mt,0,0,re,Pt.width,Pt.height,1,At,Ie)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Mt,0,0,0,Pt.width,Pt.height,xt.depth,At,Pt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Mt,Wt,Pt.width,Pt.height,xt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Rt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,Mt,0,0,0,Pt.width,Pt.height,xt.depth,At,Xt,Pt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,Mt,Wt,Pt.width,Pt.height,xt.depth,0,At,Xt,Pt.data)}else{Y&&St&&e.texStorage2D(a.TEXTURE_2D,Nt,Wt,ue[0].width,ue[0].height);for(let Mt=0,ut=ue.length;Mt<ut;Mt++)Pt=ue[Mt],z.format!==Qe?At!==null?Y?Rt&&e.compressedTexSubImage2D(a.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,At,Pt.data):e.compressedTexImage2D(a.TEXTURE_2D,Mt,Wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,At,Xt,Pt.data):e.texImage2D(a.TEXTURE_2D,Mt,Wt,Pt.width,Pt.height,0,At,Xt,Pt.data)}else if(z.isDataArrayTexture)if(Y){if(St&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Nt,Wt,xt.width,xt.height,xt.depth),Rt)if(z.layerUpdates.size>0){let Mt=dc(xt.width,xt.height,z.format,z.type);for(let ut of z.layerUpdates){let Vt=xt.data.subarray(ut*Mt/xt.data.BYTES_PER_ELEMENT,(ut+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,At,Xt,Vt)}z.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,At,Xt,xt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Wt,xt.width,xt.height,xt.depth,0,At,Xt,xt.data);else if(z.isData3DTexture)Y?(St&&e.texStorage3D(a.TEXTURE_3D,Nt,Wt,xt.width,xt.height,xt.depth),Rt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,At,Xt,xt.data)):e.texImage3D(a.TEXTURE_3D,0,Wt,xt.width,xt.height,xt.depth,0,At,Xt,xt.data);else if(z.isFramebufferTexture){if(St)if(Y)e.texStorage2D(a.TEXTURE_2D,Nt,Wt,xt.width,xt.height);else{let Mt=xt.width,ut=xt.height;for(let Vt=0;Vt<Nt;Vt++)e.texImage2D(a.TEXTURE_2D,Vt,Wt,Mt,ut,0,At,Xt,null),Mt>>=1,ut>>=1}}else if(ue.length>0){if(Y&&St){let Mt=jt(ue[0]);e.texStorage2D(a.TEXTURE_2D,Nt,Wt,Mt.width,Mt.height)}for(let Mt=0,ut=ue.length;Mt<ut;Mt++)Pt=ue[Mt],Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,Mt,0,0,At,Xt,Pt):e.texImage2D(a.TEXTURE_2D,Mt,Wt,At,Xt,Pt);z.generateMipmaps=!1}else if(Y){if(St){let Mt=jt(xt);e.texStorage2D(a.TEXTURE_2D,Nt,Wt,Mt.width,Mt.height)}Rt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,At,Xt,xt)}else e.texImage2D(a.TEXTURE_2D,0,Wt,At,Xt,xt);m(z)&&f(it),Dt.__version=st.version,z.onUpdate&&z.onUpdate(z)}O.__version=z.version}function V(O,z,$){if(z.image.length!==6)return;let it=ot(O,z),ct=z.source;e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+$);let st=i.get(ct);if(ct.version!==st.__version||it===!0){e.activeTexture(a.TEXTURE0+$);let Dt=xe.getPrimaries(xe.workingColorSpace),wt=z.colorSpace===Sn?null:xe.getPrimaries(z.colorSpace),Lt=z.colorSpace===Sn||Dt===wt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,z.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,z.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let kt=z.isCompressedTexture||z.image[0].isCompressedTexture,xt=z.image[0]&&z.image[0].isDataTexture,At=[];for(let ut=0;ut<6;ut++)!kt&&!xt?At[ut]=g(z.image[ut],!0,n.maxCubemapSize):At[ut]=xt?z.image[ut].image:z.image[ut],At[ut]=ce(z,At[ut]);let Xt=At[0],Wt=s.convert(z.format,z.colorSpace),Pt=s.convert(z.type),ue=M(z.internalFormat,Wt,Pt,z.colorSpace),Y=z.isVideoTexture!==!0,St=st.__version===void 0||it===!0,Rt=ct.dataReady,Nt=_(z,Xt);et(a.TEXTURE_CUBE_MAP,z);let Mt;if(kt){Y&&St&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Nt,ue,Xt.width,Xt.height);for(let ut=0;ut<6;ut++){Mt=At[ut].mipmaps;for(let Vt=0;Vt<Mt.length;Vt++){let re=Mt[Vt];z.format!==Qe?Wt!==null?Y?Rt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,re.width,re.height,Wt,re.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,ue,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,re.width,re.height,Wt,Pt,re.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,ue,re.width,re.height,0,Wt,Pt,re.data)}}}else{if(Mt=z.mipmaps,Y&&St){Mt.length>0&&Nt++;let ut=jt(At[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Nt,ue,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,At[ut].width,At[ut].height,Wt,Pt,At[ut].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ue,At[ut].width,At[ut].height,0,Wt,Pt,At[ut].data);for(let Vt=0;Vt<Mt.length;Vt++){let Ie=Mt[Vt].image[ut].image;Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,Ie.width,Ie.height,Wt,Pt,Ie.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,ue,Ie.width,Ie.height,0,Wt,Pt,Ie.data)}}else{Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Wt,Pt,At[ut]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ue,Wt,Pt,At[ut]);for(let Vt=0;Vt<Mt.length;Vt++){let re=Mt[Vt];Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,Wt,Pt,re.image[ut]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,ue,Wt,Pt,re.image[ut])}}}m(z)&&f(a.TEXTURE_CUBE_MAP),st.__version=ct.version,z.onUpdate&&z.onUpdate(z)}O.__version=z.version}function j(O,z,$,it,ct,st){let Dt=s.convert($.format,$.colorSpace),wt=s.convert($.type),Lt=M($.internalFormat,Dt,wt,$.colorSpace),kt=i.get(z),xt=i.get($);if(xt.__renderTarget=z,!kt.__hasExternalTextures){let At=Math.max(1,z.width>>st),Xt=Math.max(1,z.height>>st);ct===a.TEXTURE_3D||ct===a.TEXTURE_2D_ARRAY?e.texImage3D(ct,st,Lt,At,Xt,z.depth,0,Dt,wt,null):e.texImage2D(ct,st,Lt,At,Xt,0,Dt,wt,null)}e.bindFramebuffer(a.FRAMEBUFFER,O),Tt(z)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,it,ct,xt.__webglTexture,0,Kt(z)):(ct===a.TEXTURE_2D||ct>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,it,ct,xt.__webglTexture,st),e.bindFramebuffer(a.FRAMEBUFFER,null)}function nt(O,z,$){if(a.bindRenderbuffer(a.RENDERBUFFER,O),z.depthBuffer){let it=z.depthTexture,ct=it&&it.isDepthTexture?it.type:null,st=y(z.stencilBuffer,ct),Dt=z.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,wt=Kt(z);Tt(z)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,wt,st,z.width,z.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,wt,st,z.width,z.height):a.renderbufferStorage(a.RENDERBUFFER,st,z.width,z.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Dt,a.RENDERBUFFER,O)}else{let it=z.textures;for(let ct=0;ct<it.length;ct++){let st=it[ct],Dt=s.convert(st.format,st.colorSpace),wt=s.convert(st.type),Lt=M(st.internalFormat,Dt,wt,st.colorSpace),kt=Kt(z);$&&Tt(z)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,kt,Lt,z.width,z.height):Tt(z)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,kt,Lt,z.width,z.height):a.renderbufferStorage(a.RENDERBUFFER,Lt,z.width,z.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function X(O,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,O),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(z.depthTexture);it.__renderTarget=z,(!it.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),R(z.depthTexture,0);let ct=it.__webglTexture,st=Kt(z);if(z.depthTexture.format===$s)Tt(z)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ct,0,st):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ct,0);else if(z.depthTexture.format===or)Tt(z)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ct,0,st):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function tt(O){let z=i.get(O),$=O.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==O.depthTexture){let it=O.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),it){let ct=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),z.__depthDisposeCallback=ct}z.__boundDepthTexture=it}if(O.depthTexture&&!z.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let it=O.texture.mipmaps;it&&it.length>0?X(z.__webglFramebuffer[0],O):X(z.__webglFramebuffer,O)}else if($){z.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(a.FRAMEBUFFER,z.__webglFramebuffer[it]),z.__webglDepthbuffer[it]===void 0)z.__webglDepthbuffer[it]=a.createRenderbuffer(),nt(z.__webglDepthbuffer[it],O,!1);else{let ct=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,st=z.__webglDepthbuffer[it];a.bindRenderbuffer(a.RENDERBUFFER,st),a.framebufferRenderbuffer(a.FRAMEBUFFER,ct,a.RENDERBUFFER,st)}}else{let it=O.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(a.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=a.createRenderbuffer(),nt(z.__webglDepthbuffer,O,!1);else{let ct=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,st=z.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,st),a.framebufferRenderbuffer(a.FRAMEBUFFER,ct,a.RENDERBUFFER,st)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function ht(O,z,$){let it=i.get(O);z!==void 0&&j(it.__webglFramebuffer,O,O.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&tt(O)}function N(O){let z=O.texture,$=i.get(O),it=i.get(z);O.addEventListener("dispose",A);let ct=O.textures,st=O.isWebGLCubeRenderTarget===!0,Dt=ct.length>1;if(Dt||(it.__webglTexture===void 0&&(it.__webglTexture=a.createTexture()),it.__version=z.version,r.memory.textures++),st){$.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(z.mipmaps&&z.mipmaps.length>0){$.__webglFramebuffer[wt]=[];for(let Lt=0;Lt<z.mipmaps.length;Lt++)$.__webglFramebuffer[wt][Lt]=a.createFramebuffer()}else $.__webglFramebuffer[wt]=a.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){$.__webglFramebuffer=[];for(let wt=0;wt<z.mipmaps.length;wt++)$.__webglFramebuffer[wt]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(Dt)for(let wt=0,Lt=ct.length;wt<Lt;wt++){let kt=i.get(ct[wt]);kt.__webglTexture===void 0&&(kt.__webglTexture=a.createTexture(),r.memory.textures++)}if(O.samples>0&&Tt(O)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let wt=0;wt<ct.length;wt++){let Lt=ct[wt];$.__webglColorRenderbuffer[wt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[wt]);let kt=s.convert(Lt.format,Lt.colorSpace),xt=s.convert(Lt.type),At=M(Lt.internalFormat,kt,xt,Lt.colorSpace,O.isXRRenderTarget===!0),Xt=Kt(O);a.renderbufferStorageMultisample(a.RENDERBUFFER,Xt,At,O.width,O.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.RENDERBUFFER,$.__webglColorRenderbuffer[wt])}a.bindRenderbuffer(a.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),nt($.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(st){e.bindTexture(a.TEXTURE_CUBE_MAP,it.__webglTexture),et(a.TEXTURE_CUBE_MAP,z);for(let wt=0;wt<6;wt++)if(z.mipmaps&&z.mipmaps.length>0)for(let Lt=0;Lt<z.mipmaps.length;Lt++)j($.__webglFramebuffer[wt][Lt],O,z,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt);else j($.__webglFramebuffer[wt],O,z,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(z)&&f(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let wt=0,Lt=ct.length;wt<Lt;wt++){let kt=ct[wt],xt=i.get(kt),At=a.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(At=O.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(At,xt.__webglTexture),et(At,kt),j($.__webglFramebuffer,O,kt,a.COLOR_ATTACHMENT0+wt,At,0),m(kt)&&f(At)}e.unbindTexture()}else{let wt=a.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(wt=O.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(wt,it.__webglTexture),et(wt,z),z.mipmaps&&z.mipmaps.length>0)for(let Lt=0;Lt<z.mipmaps.length;Lt++)j($.__webglFramebuffer[Lt],O,z,a.COLOR_ATTACHMENT0,wt,Lt);else j($.__webglFramebuffer,O,z,a.COLOR_ATTACHMENT0,wt,0);m(z)&&f(wt),e.unbindTexture()}O.depthBuffer&&tt(O)}function gt(O){let z=O.textures;for(let $=0,it=z.length;$<it;$++){let ct=z[$];if(m(ct)){let st=v(O),Dt=i.get(ct).__webglTexture;e.bindTexture(st,Dt),f(st),e.unbindTexture()}}}let vt=[],yt=[];function mt(O){if(O.samples>0){if(Tt(O)===!1){let z=O.textures,$=O.width,it=O.height,ct=a.COLOR_BUFFER_BIT,st=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Dt=i.get(O),wt=z.length>1;if(wt)for(let kt=0;kt<z.length;kt++)e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+kt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+kt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Lt=O.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let kt=0;kt<z.length;kt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ct|=a.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ct|=a.STENCIL_BUFFER_BIT)),wt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);let xt=i.get(z[kt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,xt,0)}a.blitFramebuffer(0,0,$,it,0,0,$,it,ct,a.NEAREST),h===!0&&(vt.length=0,yt.length=0,vt.push(a.COLOR_ATTACHMENT0+kt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(vt.push(st),yt.push(st),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,yt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),wt)for(let kt=0;kt<z.length;kt++){e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+kt,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);let xt=i.get(z[kt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+kt,a.TEXTURE_2D,xt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&h){let z=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[z])}}}function Kt(O){return Math.min(n.maxSamples,O.samples)}function Tt(O){let z=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Bt(O){let z=r.render.frame;c.get(O)!==z&&(c.set(O,z),O.update())}function ce(O,z){let $=O.colorSpace,it=O.format,ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==cs&&$!==Sn&&(xe.getTransfer($)===_e?(it!==Qe||ct!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),z}function jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=T,this.setTexture2D=R,this.setTexture2DArray=P,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=ht,this.setupRenderTarget=N,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Tt}function _1(a,t){function e(i,n=Sn){let s,r=xe.getTransfer(n);if(i===Qi)return a.UNSIGNED_BYTE;if(i===Po)return a.UNSIGNED_SHORT_4_4_4_4;if(i===zo)return a.UNSIGNED_SHORT_5_5_5_1;if(i===ec)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===ic)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ql)return a.BYTE;if(i===tc)return a.SHORT;if(i===rr)return a.UNSIGNED_SHORT;if(i===Io)return a.INT;if(i===Xn)return a.UNSIGNED_INT;if(i===Vi)return a.FLOAT;if(i===ln)return a.HALF_FLOAT;if(i===nc)return a.ALPHA;if(i===sc)return a.RGB;if(i===Qe)return a.RGBA;if(i===$s)return a.DEPTH_COMPONENT;if(i===or)return a.DEPTH_STENCIL;if(i===Do)return a.RED;if(i===Lo)return a.RED_INTEGER;if(i===rc)return a.RG;if(i===Uo)return a.RG_INTEGER;if(i===Fo)return a.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(r===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===No||i===Bo||i===Oo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Vo||i===Go)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ho||i===Vo)return r===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Go)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wo||i===qo||i===Xo||i===Yo||i===jo||i===$o||i===Zo||i===Ko||i===Jo||i===Qo||i===th||i===eh||i===ih||i===nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===ah)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===sh)return r===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===hh||i===lh||i===ch)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}var b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:b1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new $e(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends _n{constructor(t,e){super();let i=this,n=null,s=1,r=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Ec,f={},v=e.getContextAttributes(),M=null,y=null,_=[],w=[],A=new ne,C=null,S=new gi;S.viewport=new ge;let b=new gi;b.viewport=new ge;let E=[S,b],T=new go,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=_[U];return V===void 0&&(V=new er,_[U]=V),V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=_[U];return V===void 0&&(V=new er,_[U]=V),V.getGripSpace()},this.getHand=function(U){let V=_[U];return V===void 0&&(V=new er,_[U]=V),V.getHandSpace()};function R(U){let V=w.indexOf(U.inputSource);if(V===-1)return;let j=_[V];j!==void 0&&(j.update(U.inputSource,U.frame,l||r),j.dispatchEvent({type:U.type,data:U.inputSource}))}function P(){n.removeEventListener("select",R),n.removeEventListener("selectstart",R),n.removeEventListener("selectend",R),n.removeEventListener("squeeze",R),n.removeEventListener("squeezestart",R),n.removeEventListener("squeezeend",R),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",D);for(let U=0;U<_.length;U++){let V=w[U];V!==null&&(w[U]=null,_[U].disconnect(V))}I=null,L=null,m.reset();for(let U in f)delete f[U];t.setRenderTarget(M),p=null,d=null,u=null,n=null,y=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(U){if(n=U,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",R),n.addEventListener("selectstart",R),n.addEventListener("selectend",R),n.addEventListener("squeeze",R),n.addEventListener("squeezestart",R),n.addEventListener("squeezeend",R),n.addEventListener("end",P),n.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,nt=null,X=null;v.depth&&(X=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?or:$s,nt=v.stencil?ar:Xn);let tt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(tt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:Qe,type:Qi,depthTexture:new qr(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,j),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new rn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,r=await n.requestReferenceSpace(o),ft.setContext(n),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(U){for(let V=0;V<U.removed.length;V++){let j=U.removed[V],nt=w.indexOf(j);nt>=0&&(w[nt]=null,_[nt].disconnect(j))}for(let V=0;V<U.added.length;V++){let j=U.added[V],nt=w.indexOf(j);if(nt===-1){for(let tt=0;tt<_.length;tt++)if(tt>=w.length){w.push(j),nt=tt;break}else if(w[tt]===null){w[tt]=j,nt=tt;break}if(nt===-1)break}let X=_[nt];X&&X.connect(j)}}let F=new G,H=new G;function W(U,V,j){F.setFromMatrixPosition(V.matrixWorld),H.setFromMatrixPosition(j.matrixWorld);let nt=F.distanceTo(H),X=V.projectionMatrix.elements,tt=j.projectionMatrix.elements,ht=X[14]/(X[10]-1),N=X[14]/(X[10]+1),gt=(X[9]+1)/X[5],vt=(X[9]-1)/X[5],yt=(X[8]-1)/X[0],mt=(tt[8]+1)/tt[0],Kt=ht*yt,Tt=ht*mt,Bt=nt/(-yt+mt),ce=Bt*-yt;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ce),U.translateZ(Bt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),X[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let jt=ht+Bt,O=N+Bt,z=Kt-ce,$=Tt+(nt-ce),it=gt*N/O*jt,ct=vt*N/O*jt;U.projectionMatrix.makePerspective(z,$,it,ct,jt,O),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Z(U,V){V===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(n===null)return;let V=U.near,j=U.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(j=m.depthFar)),T.near=b.near=S.near=V,T.far=b.far=S.far=j,(I!==T.near||L!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,L=T.far),T.layers.mask=U.layers.mask|6,S.layers.mask=T.layers.mask&3,b.layers.mask=T.layers.mask&5;let nt=U.parent,X=T.cameras;Z(T,nt);for(let tt=0;tt<X.length;tt++)Z(X[tt],nt);X.length===2?W(T,S,b):T.projectionMatrix.copy(S.projectionMatrix),et(U,T,nt)};function et(U,V,j){j===null?U.matrix.copy(V.matrixWorld):(U.matrix.copy(j.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ja*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&p===null))return h},this.setFoveation=function(U){h=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(U){return f[U]};let ot=null;function pt(U,V){if(c=V.getViewerPose(l||r),x=V,c!==null){let j=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let nt=!1;j.length!==T.cameras.length&&(T.cameras.length=0,nt=!0);for(let N=0;N<j.length;N++){let gt=j[N],vt=null;if(p!==null)vt=p.getViewport(gt);else{let mt=u.getViewSubImage(d,gt);vt=mt.viewport,N===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let yt=E[N];yt===void 0&&(yt=new gi,yt.layers.enable(N),yt.viewport=new ge,E[N]=yt),yt.matrix.fromArray(gt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(gt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(vt.x,vt.y,vt.width,vt.height),N===0&&(T.matrix.copy(yt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),nt===!0&&T.cameras.push(yt)}let X=n.enabledFeatures;if(X&&X.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let N=u.getDepthInformation(j[0]);N&&N.isValid&&N.texture&&m.init(N,n.renderState)}if(X&&X.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<j.length;N++){let gt=j[N].camera;if(gt){let vt=f[gt];vt||(vt=new Xr,f[gt]=vt);let yt=u.getCameraImage(gt);vt.sourceTexture=yt}}}}for(let j=0;j<_.length;j++){let nt=w[j],X=_[j];nt!==null&&X!==void 0&&X.update(nt,V,l||r)}ot&&ot(U,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),x=null}let ft=new sf;ft.setAnimationLoop(pt),this.setAnimationLoop=function(U){ot=U},this.dispose=function(){}}},_s=new Ii,S1=new Gt;function E1(a,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,lc(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,v,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?h(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ui&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ui&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(_s)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function h(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ui&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function T1(a,t,e,i){let n={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function l(v,M){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",m));let _=M.program;i.updateUBOMapping(v,_);let w=t.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function c(v){let M=u();v.__bindingPointIndex=M;let y=a.createBuffer(),_=v.__size,w=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,_,w),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=n[v.id],y=v.uniforms,_=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let w=0,A=y.length;w<A;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,b=C.length;S<b;S++){let E=C[S];if(p(E,w,S,_)===!0){let T=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],L=0;for(let R=0;R<I.length;R++){let P=I[R],D=g(P);typeof P=="number"||typeof P=="boolean"?(E.__data[0]=P,a.bufferSubData(a.UNIFORM_BUFFER,T+L,E.__data)):P.isMatrix3?(E.__data[0]=P.elements[0],E.__data[1]=P.elements[1],E.__data[2]=P.elements[2],E.__data[3]=0,E.__data[4]=P.elements[3],E.__data[5]=P.elements[4],E.__data[6]=P.elements[5],E.__data[7]=0,E.__data[8]=P.elements[6],E.__data[9]=P.elements[7],E.__data[10]=P.elements[8],E.__data[11]=0):(P.toArray(E.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,T,E.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(v,M,y,_){let w=v.value,A=M+"_"+y;if(_[A]===void 0)return typeof w=="number"||typeof w=="boolean"?_[A]=w:_[A]=w.clone(),!0;{let C=_[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return _[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(v){let M=v.uniforms,y=0,_=16;for(let A=0,C=M.length;A<C;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,E=S.length;b<E;b++){let T=S[b],I=Array.isArray(T.value)?T.value:[T.value];for(let L=0,R=I.length;L<R;L++){let P=I[L],D=g(P),F=y%_,H=F%D.boundary,W=F+H;y+=H,W!==0&&_-W<D.storage&&(y+=_-W),T.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=y,y+=D.storage}}}let w=y%_;return w>0&&(y+=_-w),v.__size=y,v.__cache={},this}function g(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function f(){for(let v in n)a.deleteBuffer(n[v]);r=[],n={},s={}}return{bind:h,update:l,dispose:f}}var mh=class{constructor(t={}){let{canvas:e=Cd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=He;let w=0,A=0,C=null,S=-1,b=null,E=new ge,T=new ge,I=null,L=new $t(0),R=0,P=e.width,D=e.height,F=1,H=null,W=null,Z=new ge(0,0,P,D),et=new ge(0,0,P,D),ot=!1,pt=new Hn,ft=!1,U=!1,V=new Gt,j=new G,nt=new ge,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ht(){return C===null?F:1}let N=i;function gt(k,K){return e.getContext(k,K)}try{let k={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){let K="webgl2";if(N=gt(K,k),N===null)throw gt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let vt,yt,mt,Kt,Tt,Bt,ce,jt,O,z,$,it,ct,st,Dt,wt,Lt,kt,xt,At,Xt,Wt,Pt,ue;function Y(){vt=new Wg(N),vt.init(),Wt=new _1(N,vt),yt=new kg(N,vt,t,Wt),mt=new y1(N,vt),yt.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Kt=new Yg(N),Tt=new a1,Bt=new M1(N,vt,mt,Tt,yt,Wt,Kt),ce=new Bg(y),jt=new Gg(y),O=new Qp(N),Pt=new Ug(N,O),z=new qg(N,O,Kt,Pt),$=new $g(N,z,O,Kt),xt=new jg(N,yt,Bt),wt=new Ng(Tt),it=new r1(y,ce,jt,vt,yt,Pt,wt),ct=new E1(y,Tt),st=new h1,Dt=new p1(vt),kt=new Lg(y,ce,jt,mt,$,p,h),Lt=new x1(y,$,yt),ue=new T1(N,Kt,yt,mt),At=new Fg(N,vt,Kt),Xt=new Xg(N,vt,Kt),Kt.programs=it.programs,y.capabilities=yt,y.extensions=vt,y.properties=Tt,y.renderLists=st,y.shadowMap=Lt,y.state=mt,y.info=Kt}Y();let St=new Tc(y,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let k=vt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=vt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(k){k!==void 0&&(F=k,this.setSize(P,D,!1))},this.getSize=function(k){return k.set(P,D)},this.setSize=function(k,K,rt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=k,D=K,e.width=Math.floor(k*F),e.height=Math.floor(K*F),rt===!0&&(e.style.width=k+"px",e.style.height=K+"px"),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(P*F,D*F).floor()},this.setDrawingBufferSize=function(k,K,rt){P=k,D=K,F=rt,e.width=Math.floor(k*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(Z)},this.setViewport=function(k,K,rt,at){k.isVector4?Z.set(k.x,k.y,k.z,k.w):Z.set(k,K,rt,at),mt.viewport(E.copy(Z).multiplyScalar(F).round())},this.getScissor=function(k){return k.copy(et)},this.setScissor=function(k,K,rt,at){k.isVector4?et.set(k.x,k.y,k.z,k.w):et.set(k,K,rt,at),mt.scissor(T.copy(et).multiplyScalar(F).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(k){mt.setScissorTest(ot=k)},this.setOpaqueSort=function(k){H=k},this.setTransparentSort=function(k){W=k},this.getClearColor=function(k){return k.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(k=!0,K=!0,rt=!0){let at=0;if(k){let J=!1;if(C!==null){let _t=C.texture.format;J=_t===Fo||_t===Uo||_t===Lo}if(J){let _t=C.texture.type,zt=_t===Qi||_t===Xn||_t===rr||_t===ar||_t===Po||_t===zo,Ht=kt.getClearColor(),Ut=kt.getClearAlpha(),Jt=Ht.r,ee=Ht.g,Yt=Ht.b;zt?(x[0]=Jt,x[1]=ee,x[2]=Yt,x[3]=Ut,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=Jt,g[1]=ee,g[2]=Yt,g[3]=Ut,N.clearBufferiv(N.COLOR,0,g))}else at|=N.COLOR_BUFFER_BIT}K&&(at|=N.DEPTH_BUFFER_BIT),rt&&(at|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),kt.dispose(),st.dispose(),Dt.dispose(),Tt.dispose(),ce.dispose(),jt.dispose(),$.dispose(),Pt.dispose(),ue.dispose(),it.dispose(),St.dispose(),St.removeEventListener("sessionstart",nn),St.removeEventListener("sessionend",cu),es.stop()};function Rt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let k=Kt.autoReset,K=Lt.enabled,rt=Lt.autoUpdate,at=Lt.needsUpdate,J=Lt.type;Y(),Kt.autoReset=k,Lt.enabled=K,Lt.autoUpdate=rt,Lt.needsUpdate=at,Lt.type=J}function Mt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ut(k){let K=k.target;K.removeEventListener("dispose",ut),Vt(K)}function Vt(k){re(k),Tt.remove(k)}function re(k){let K=Tt.get(k).programs;K!==void 0&&(K.forEach(function(rt){it.releaseProgram(rt)}),k.isShaderMaterial&&it.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,rt,at,J,_t){K===null&&(K=X);let zt=J.isMesh&&J.matrixWorld.determinant()<0,Ht=ep(k,K,rt,at,J);mt.setMaterial(at,zt);let Ut=rt.index,Jt=1;if(at.wireframe===!0){if(Ut=z.getWireframeAttribute(rt),Ut===void 0)return;Jt=2}let ee=rt.drawRange,Yt=rt.attributes.position,fe=ee.start*Jt,we=(ee.start+ee.count)*Jt;_t!==null&&(fe=Math.max(fe,_t.start*Jt),we=Math.min(we,(_t.start+_t.count)*Jt)),Ut!==null?(fe=Math.max(fe,0),we=Math.min(we,Ut.count)):Yt!=null&&(fe=Math.max(fe,0),we=Math.min(we,Yt.count));let Oe=we-fe;if(Oe<0||Oe===1/0)return;Pt.setup(J,at,Ht,rt,Ut);let ze,Te=At;if(Ut!==null&&(ze=O.get(Ut),Te=Xt,Te.setIndex(ze)),J.isMesh)at.wireframe===!0?(mt.setLineWidth(at.wireframeLinewidth*ht()),Te.setMode(N.LINES)):Te.setMode(N.TRIANGLES);else if(J.isLine){let Zt=at.linewidth;Zt===void 0&&(Zt=1),mt.setLineWidth(Zt*ht()),J.isLineSegments?Te.setMode(N.LINES):J.isLineLoop?Te.setMode(N.LINE_LOOP):Te.setMode(N.LINE_STRIP)}else J.isPoints?Te.setMode(N.POINTS):J.isSprite&&Te.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Zt=J._multiDrawStarts,ke=J._multiDrawCounts,ve=J._multiDrawCount,zi=Ut?O.get(Ut).bytesPerElement:1,zs=Tt.get(at).currentProgram.getUniforms();for(let Di=0;Di<ve;Di++)zs.setValue(N,"_gl_DrawID",Di),Te.render(Zt[Di]/zi,ke[Di])}else if(J.isInstancedMesh)Te.renderInstances(fe,Oe,J.count);else if(rt.isInstancedBufferGeometry){let Zt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ke=Math.min(rt.instanceCount,Zt);Te.renderInstances(fe,Oe,ke)}else Te.render(fe,Oe)};function Ie(k,K,rt){k.transparent===!0&&k.side===de&&k.forceSinglePass===!1?(k.side=ui,k.needsUpdate=!0,wa(k,K,rt),k.side=Mn,k.needsUpdate=!0,wa(k,K,rt),k.side=de):wa(k,K,rt)}this.compile=function(k,K,rt=null){rt===null&&(rt=k),f=Dt.get(rt),f.init(K),M.push(f),rt.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),k!==rt&&k.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let at=new Set;return k.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _t=J.material;if(_t)if(Array.isArray(_t))for(let zt=0;zt<_t.length;zt++){let Ht=_t[zt];Ie(Ht,rt,J),at.add(Ht)}else Ie(_t,rt,J),at.add(_t)}),f=M.pop(),at},this.compileAsync=function(k,K,rt=null){let at=this.compile(k,K,rt);return new Promise(J=>{function _t(){if(at.forEach(function(zt){Tt.get(zt).currentProgram.isReady()&&at.delete(zt)}),at.size===0){J(k);return}setTimeout(_t,10)}vt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ye=null;function dn(k){ye&&ye(k)}function nn(){es.stop()}function cu(){es.start()}let es=new sf;es.setAnimationLoop(dn),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(k){ye=k,St.setAnimationLoop(k),k===null?es.stop():es.start()},St.addEventListener("sessionstart",nn),St.addEventListener("sessionend",cu),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(K),K=St.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,K,C),f=Dt.get(k,M.length),f.init(K),M.push(f),V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),pt.setFromProjectionMatrix(V,ji,K.reversedDepth),U=this.localClippingEnabled,ft=wt.init(this.clippingPlanes,U),m=st.get(k,v.length),m.init(),v.push(m),St.enabled===!0&&St.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&ul(_t,K,-1/0,y.sortObjects)}ul(k,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(H,W),tt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,tt&&kt.addToRenderList(m,k),this.info.render.frame++,ft===!0&&wt.beginShadows();let rt=f.state.shadowsArray;Lt.render(rt,k,K),ft===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,J=m.transmissive;if(f.setupLights(),K.isArrayCamera){let _t=K.cameras;if(J.length>0)for(let zt=0,Ht=_t.length;zt<Ht;zt++){let Ut=_t[zt];du(at,J,k,Ut)}tt&&kt.render(k);for(let zt=0,Ht=_t.length;zt<Ht;zt++){let Ut=_t[zt];uu(m,k,Ut,Ut.viewport)}}else J.length>0&&du(at,J,k,K),tt&&kt.render(k),uu(m,k,K);C!==null&&A===0&&(Bt.updateMultisampleRenderTarget(C),Bt.updateRenderTargetMipmap(C)),k.isScene===!0&&k.onAfterRender(y,k,K),Pt.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(f=M[M.length-1],ft===!0&&wt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ul(k,K,rt,at){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)rt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||pt.intersectsSprite(k)){at&&nt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(V);let zt=$.update(k),Ht=k.material;Ht.visible&&m.push(k,zt,Ht,rt,nt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||pt.intersectsObject(k))){let zt=$.update(k),Ht=k.material;if(at&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),nt.copy(k.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),nt.copy(zt.boundingSphere.center)),nt.applyMatrix4(k.matrixWorld).applyMatrix4(V)),Array.isArray(Ht)){let Ut=zt.groups;for(let Jt=0,ee=Ut.length;Jt<ee;Jt++){let Yt=Ut[Jt],fe=Ht[Yt.materialIndex];fe&&fe.visible&&m.push(k,zt,fe,rt,nt.z,Yt)}}else Ht.visible&&m.push(k,zt,Ht,rt,nt.z,null)}}let _t=k.children;for(let zt=0,Ht=_t.length;zt<Ht;zt++)ul(_t[zt],K,rt,at)}function uu(k,K,rt,at){let J=k.opaque,_t=k.transmissive,zt=k.transparent;f.setupLightsView(rt),ft===!0&&wt.setGlobalState(y.clippingPlanes,rt),at&&mt.viewport(E.copy(at)),J.length>0&&ba(J,K,rt),_t.length>0&&ba(_t,K,rt),zt.length>0&&ba(zt,K,rt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function du(k,K,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[at.id]===void 0&&(f.state.transmissionRenderTarget[at.id]=new rn(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ln:Qi,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let _t=f.state.transmissionRenderTarget[at.id],zt=at.viewport||E;_t.setSize(zt.z*y.transmissionResolutionScale,zt.w*y.transmissionResolutionScale);let Ht=y.getRenderTarget(),Ut=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(L),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear(),tt&&kt.render(rt);let ee=y.toneMapping;y.toneMapping=wn;let Yt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),f.setupLightsView(at),ft===!0&&wt.setGlobalState(y.clippingPlanes,at),ba(k,rt,at),Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t),vt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let we=0,Oe=K.length;we<Oe;we++){let ze=K[we],Te=ze.object,Zt=ze.geometry,ke=ze.material,ve=ze.group;if(ke.side===de&&Te.layers.test(at.layers)){let zi=ke.side;ke.side=ui,ke.needsUpdate=!0,fu(Te,rt,at,Zt,ke,ve),ke.side=zi,ke.needsUpdate=!0,fe=!0}}fe===!0&&(Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t))}y.setRenderTarget(Ht,Ut,Jt),y.setClearColor(L,R),Yt!==void 0&&(at.viewport=Yt),y.toneMapping=ee}function ba(k,K,rt){let at=K.isScene===!0?K.overrideMaterial:null;for(let J=0,_t=k.length;J<_t;J++){let zt=k[J],Ht=zt.object,Ut=zt.geometry,Jt=zt.group,ee=zt.material;ee.allowOverride===!0&&at!==null&&(ee=at),Ht.layers.test(rt.layers)&&fu(Ht,K,rt,Ut,ee,Jt)}}function fu(k,K,rt,at,J,_t){k.onBeforeRender(y,K,rt,at,J,_t),k.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),J.onBeforeRender(y,K,rt,at,k,_t),J.transparent===!0&&J.side===de&&J.forceSinglePass===!1?(J.side=ui,J.needsUpdate=!0,y.renderBufferDirect(rt,K,at,J,k,_t),J.side=Mn,J.needsUpdate=!0,y.renderBufferDirect(rt,K,at,J,k,_t),J.side=de):y.renderBufferDirect(rt,K,at,J,k,_t),k.onAfterRender(y,K,rt,at,J,_t)}function wa(k,K,rt){K.isScene!==!0&&(K=X);let at=Tt.get(k),J=f.state.lights,_t=f.state.shadowsArray,zt=J.state.version,Ht=it.getParameters(k,J.state,_t,K,rt),Ut=it.getProgramCacheKey(Ht),Jt=at.programs;at.environment=k.isMeshStandardMaterial?K.environment:null,at.fog=K.fog,at.envMap=(k.isMeshStandardMaterial?jt:ce).get(k.envMap||at.environment),at.envMapRotation=at.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,Jt===void 0&&(k.addEventListener("dispose",ut),Jt=new Map,at.programs=Jt);let ee=Jt.get(Ut);if(ee!==void 0){if(at.currentProgram===ee&&at.lightsStateVersion===zt)return mu(k,Ht),ee}else Ht.uniforms=it.getUniforms(k),k.onBeforeCompile(Ht,y),ee=it.acquireProgram(Ht,Ut),Jt.set(Ut,ee),at.uniforms=Ht.uniforms;let Yt=at.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Yt.clippingPlanes=wt.uniform),mu(k,Ht),at.needsLights=np(k),at.lightsStateVersion=zt,at.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.directionalShadowMap.value=J.state.directionalShadowMap,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotShadowMap.value=J.state.spotShadowMap,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMap.value=J.state.pointShadowMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=ee,at.uniformsList=null,ee}function pu(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=dr.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function mu(k,K){let rt=Tt.get(k);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function ep(k,K,rt,at,J){K.isScene!==!0&&(K=X),Bt.resetTextureUnits();let _t=K.fog,zt=at.isMeshStandardMaterial?K.environment:null,Ht=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cs,Ut=(at.isMeshStandardMaterial?jt:ce).get(at.envMap||zt),Jt=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ee=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Yt=!!rt.morphAttributes.position,fe=!!rt.morphAttributes.normal,we=!!rt.morphAttributes.color,Oe=wn;at.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Te=ze!==void 0?ze.length:0,Zt=Tt.get(at),ke=f.state.lights;if(ft===!0&&(U===!0||k!==b)){let Si=k===b&&at.id===S;wt.setState(at,k,Si)}let ve=!1;at.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==ke.state.version||Zt.outputColorSpace!==Ht||J.isBatchedMesh&&Zt.batching===!1||!J.isBatchedMesh&&Zt.batching===!0||J.isBatchedMesh&&Zt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Zt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Zt.instancing===!1||!J.isInstancedMesh&&Zt.instancing===!0||J.isSkinnedMesh&&Zt.skinning===!1||!J.isSkinnedMesh&&Zt.skinning===!0||J.isInstancedMesh&&Zt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Zt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Zt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Zt.instancingMorph===!1&&J.morphTexture!==null||Zt.envMap!==Ut||at.fog===!0&&Zt.fog!==_t||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==wt.numPlanes||Zt.numIntersection!==wt.numIntersection)||Zt.vertexAlphas!==Jt||Zt.vertexTangents!==ee||Zt.morphTargets!==Yt||Zt.morphNormals!==fe||Zt.morphColors!==we||Zt.toneMapping!==Oe||Zt.morphTargetsCount!==Te)&&(ve=!0):(ve=!0,Zt.__version=at.version);let zi=Zt.currentProgram;ve===!0&&(zi=wa(at,K,J));let zs=!1,Di=!1,Ar=!1,Ne=zi.getUniforms(),Ni=Zt.uniforms;if(mt.useProgram(zi.program)&&(zs=!0,Di=!0,Ar=!0),at.id!==S&&(S=at.id,Di=!0),zs||b!==k){mt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ne.setValue(N,"projectionMatrix",k.projectionMatrix),Ne.setValue(N,"viewMatrix",k.matrixWorldInverse);let Ai=Ne.map.cameraPosition;Ai!==void 0&&Ai.setValue(N,j.setFromMatrixPosition(k.matrixWorld)),yt.logarithmicDepthBuffer&&Ne.setValue(N,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ne.setValue(N,"isOrthographic",k.isOrthographicCamera===!0),b!==k&&(b=k,Di=!0,Ar=!0)}if(J.isSkinnedMesh){Ne.setOptional(N,J,"bindMatrix"),Ne.setOptional(N,J,"bindMatrixInverse");let Si=J.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),Ne.setValue(N,"boneTexture",Si.boneTexture,Bt))}J.isBatchedMesh&&(Ne.setOptional(N,J,"batchingTexture"),Ne.setValue(N,"batchingTexture",J._matricesTexture,Bt),Ne.setOptional(N,J,"batchingIdTexture"),Ne.setValue(N,"batchingIdTexture",J._indirectTexture,Bt),Ne.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&Ne.setValue(N,"batchingColorTexture",J._colorsTexture,Bt));let Bi=rt.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&xt.update(J,rt,zi),(Di||Zt.receiveShadow!==J.receiveShadow)&&(Zt.receiveShadow=J.receiveShadow,Ne.setValue(N,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Ni.envMap.value=Ut,Ni.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&K.environment!==null&&(Ni.envMapIntensity.value=K.environmentIntensity),Di&&(Ne.setValue(N,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&ip(Ni,Ar),_t&&at.fog===!0&&ct.refreshFogUniforms(Ni,_t),ct.refreshMaterialUniforms(Ni,at,F,D,f.state.transmissionRenderTarget[k.id]),dr.upload(N,pu(Zt),Ni,Bt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(dr.upload(N,pu(Zt),Ni,Bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ne.setValue(N,"center",J.center),Ne.setValue(N,"modelViewMatrix",J.modelViewMatrix),Ne.setValue(N,"normalMatrix",J.normalMatrix),Ne.setValue(N,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Si=at.uniformsGroups;for(let Ai=0,dl=Si.length;Ai<dl;Ai++){let is=Si[Ai];ue.update(is,zi),ue.bind(is,zi)}}return zi}function ip(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function np(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,K,rt){let at=Tt.get(k);at.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Tt.get(k.texture).__webglTexture=K,Tt.get(k.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:rt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,K){let rt=Tt.get(k);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};let sp=N.createFramebuffer();this.setRenderTarget=function(k,K=0,rt=0){C=k,w=K,A=rt;let at=!0,J=null,_t=!1,zt=!1;if(k){let Ut=Tt.get(k);if(Ut.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(N.FRAMEBUFFER,null),at=!1;else if(Ut.__webglFramebuffer===void 0)Bt.setupRenderTarget(k);else if(Ut.__hasExternalTextures)Bt.rebindTextures(k,Tt.get(k.texture).__webglTexture,Tt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Yt=k.depthTexture;if(Ut.__boundDepthTexture!==Yt){if(Yt!==null&&Tt.has(Yt)&&(k.width!==Yt.image.width||k.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(k)}}let Jt=k.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(zt=!0);let ee=Tt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(ee[K])?J=ee[K][rt]:J=ee[K],_t=!0):k.samples>0&&Bt.useMultisampledRTT(k)===!1?J=Tt.get(k).__webglMultisampledFramebuffer:Array.isArray(ee)?J=ee[rt]:J=ee,E.copy(k.viewport),T.copy(k.scissor),I=k.scissorTest}else E.copy(Z).multiplyScalar(F).floor(),T.copy(et).multiplyScalar(F).floor(),I=ot;if(rt!==0&&(J=sp),mt.bindFramebuffer(N.FRAMEBUFFER,J)&&at&&mt.drawBuffers(k,J),mt.viewport(E),mt.scissor(T),mt.setScissorTest(I),_t){let Ut=Tt.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ut.__webglTexture,rt)}else if(zt){let Ut=K;for(let Jt=0;Jt<k.textures.length;Jt++){let ee=Tt.get(k.textures[Jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Jt,ee.__webglTexture,rt,Ut)}}else if(k!==null&&rt!==0){let Ut=Tt.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,rt)}S=-1},this.readRenderTargetPixels=function(k,K,rt,at,J,_t,zt,Ht=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Tt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Ut){mt.bindFramebuffer(N.FRAMEBUFFER,Ut);try{let Jt=k.textures[Ht],ee=Jt.format,Yt=Jt.type;if(!yt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-at&&rt>=0&&rt<=k.height-J&&(k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ht),N.readPixels(K,rt,at,J,Wt.convert(ee),Wt.convert(Yt),_t))}finally{let Jt=C!==null?Tt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(k,K,rt,at,J,_t,zt,Ht=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Tt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Ut)if(K>=0&&K<=k.width-at&&rt>=0&&rt<=k.height-J){mt.bindFramebuffer(N.FRAMEBUFFER,Ut);let Jt=k.textures[Ht],ee=Jt.format,Yt=Jt.type;if(!yt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.bufferData(N.PIXEL_PACK_BUFFER,_t.byteLength,N.STREAM_READ),k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ht),N.readPixels(K,rt,at,J,Wt.convert(ee),Wt.convert(Yt),0);let we=C!==null?Tt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,we);let Oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Id(N,Oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_t),N.deleteBuffer(fe),N.deleteSync(Oe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,K=null,rt=0){let at=Math.pow(2,-rt),J=Math.floor(k.image.width*at),_t=Math.floor(k.image.height*at),zt=K!==null?K.x:0,Ht=K!==null?K.y:0;Bt.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,rt,0,0,zt,Ht,J,_t),mt.unbindTexture()};let rp=N.createFramebuffer(),ap=N.createFramebuffer();this.copyTextureToTexture=function(k,K,rt=null,at=null,J=0,_t=null){_t===null&&(J!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=J,J=0):_t=0);let zt,Ht,Ut,Jt,ee,Yt,fe,we,Oe,ze=k.isCompressedTexture?k.mipmaps[_t]:k.image;if(rt!==null)zt=rt.max.x-rt.min.x,Ht=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ee=rt.min.y,Yt=rt.isBox3?rt.min.z:0;else{let Bi=Math.pow(2,-J);zt=Math.floor(ze.width*Bi),Ht=Math.floor(ze.height*Bi),k.isDataArrayTexture?Ut=ze.depth:k.isData3DTexture?Ut=Math.floor(ze.depth*Bi):Ut=1,Jt=0,ee=0,Yt=0}at!==null?(fe=at.x,we=at.y,Oe=at.z):(fe=0,we=0,Oe=0);let Te=Wt.convert(K.format),Zt=Wt.convert(K.type),ke;K.isData3DTexture?(Bt.setTexture3D(K,0),ke=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Bt.setTexture2DArray(K,0),ke=N.TEXTURE_2D_ARRAY):(Bt.setTexture2D(K,0),ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let ve=N.getParameter(N.UNPACK_ROW_LENGTH),zi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),zs=N.getParameter(N.UNPACK_SKIP_PIXELS),Di=N.getParameter(N.UNPACK_SKIP_ROWS),Ar=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);let Ne=k.isDataArrayTexture||k.isData3DTexture,Ni=K.isDataArrayTexture||K.isData3DTexture;if(k.isDepthTexture){let Bi=Tt.get(k),Si=Tt.get(K),Ai=Tt.get(Bi.__renderTarget),dl=Tt.get(Si.__renderTarget);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Ai.__webglFramebuffer),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let is=0;is<Ut;is++)Ne&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,J,Yt+is),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,_t,Oe+is)),N.blitFramebuffer(Jt,ee,zt,Ht,fe,we,zt,Ht,N.DEPTH_BUFFER_BIT,N.NEAREST);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||k.isRenderTargetTexture||Tt.has(k)){let Bi=Tt.get(k),Si=Tt.get(K);mt.bindFramebuffer(N.READ_FRAMEBUFFER,rp),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ap);for(let Ai=0;Ai<Ut;Ai++)Ne?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bi.__webglTexture,J,Yt+Ai):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bi.__webglTexture,J),Ni?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Si.__webglTexture,_t,Oe+Ai):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Si.__webglTexture,_t),J!==0?N.blitFramebuffer(Jt,ee,zt,Ht,fe,we,zt,Ht,N.COLOR_BUFFER_BIT,N.NEAREST):Ni?N.copyTexSubImage3D(ke,_t,fe,we,Oe+Ai,Jt,ee,zt,Ht):N.copyTexSubImage2D(ke,_t,fe,we,Jt,ee,zt,Ht);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ni?k.isDataTexture||k.isData3DTexture?N.texSubImage3D(ke,_t,fe,we,Oe,zt,Ht,Ut,Te,Zt,ze.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,_t,fe,we,Oe,zt,Ht,Ut,Te,ze.data):N.texSubImage3D(ke,_t,fe,we,Oe,zt,Ht,Ut,Te,Zt,ze):k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_t,fe,we,zt,Ht,Te,Zt,ze.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_t,fe,we,ze.width,ze.height,Te,ze.data):N.texSubImage2D(N.TEXTURE_2D,_t,fe,we,zt,Ht,Te,Zt,ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Di),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ar),_t===0&&K.generateMipmaps&&N.generateMipmap(ke),mt.unbindTexture()},this.initRenderTarget=function(k){Tt.get(k).__webglFramebuffer===void 0&&Bt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Bt.setTextureCube(k,0):k.isData3DTexture?Bt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Bt.setTexture2DArray(k,0):Bt.setTexture2D(k,0),mt.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var lt=Math.PI*2,Q=(a,t=0,e=1)=>Math.min(e,Math.max(t,a)),q=(a,t,e)=>a+(t-a)*e,B=(a,t,e)=>{let i=Q((e-a)/(t-a));return i*i*(3-2*i)},bt=(a,t,e,i)=>q(a,t,1-Math.exp(-e*i)),qt=a=>Math.atan2(Math.sin(a),Math.cos(a)),vh=(a,t,e)=>a+Q(qt(t-a),-e,e);function Pe(a){let t=a>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var xh=(a,t)=>{let e=Math.imul(a,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function It(a,t){let e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s);return q(q(xh(e,i),xh(e+1,i),r),q(xh(e,i+1),xh(e+1,i+1),r),o)*2-1}var Yn=(a,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*It(a,t),a=a*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,En=-.24,Ft={x:20,z:-32,r:9.2},la=new G(-.42,1,.34).normalize(),te={uTime:{value:0},uGobo:{value:null},uSun:{value:la},uHawk:{value:new ge(0,0,0,0)},uTrail:{value:null},uFocus:{value:new G(0,0,-1)},uCut:{value:0},uClear:{value:.93},uOpen:{value:0},uHeight:{value:null},uDapple:{value:1},uCover:{value:new ge(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new G(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new G(0,0,0))}};function lf(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let r=i()*512,o=i()*512,h=i.range(14,58),l=5+i()*22;for(let c=0;c<l;c++){let u=i()*lt,d=Math.sqrt(i())*h,p=i.range(3,15),x=i.range(.25,.8);for(let g of[-512,0,512])for(let m of[-512,0,512]){let f=r+Math.cos(u)*d+g,v=o+Math.sin(u)*d+m;if(f<-20||v<-20||f>532||v>532)continue;let M=e.createRadialGradient(f,v,0,f,v,p);M.addColorStop(0,`rgba(255,255,255,${x})`),M.addColorStop(.55,`rgba(255,255,255,${x*.8})`),M.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=M,e.beginPath(),e.ellipse(f,v,p,p*.8,u,0,lt),e.fill()}}}let n=new yi(t);return n.wrapS=n.wrapT=Hi,n.anisotropy=4,n}var cf=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,Rc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",A1=`
uniform float uTime, uCut, uClear, uOpen, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${cf} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
float jPool(vec2 p) { return 1. - smoothstep(${(Ft.r+.4).toFixed(2)}, ${(Ft.r+2.4).toFixed(2)}, length(p - vec2(${Ft.x.toFixed(2)}, ${Ft.z.toFixed(2)}))); }
${Rc}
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
`,R1=he.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function le(a,t={}){let e=(n,s)=>{Object.assign(n.uniforms,te,t.uniforms);let r=t.sway?`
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
${cf}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${r}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${A1}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${R1}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < uClear) keep = min(keep, mix(1., smoothstep(mix(.9, 1.7, uOpen), mix(2.6, 2.5, uOpen), length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`));let h=/^(ground|rock|log|stump|bark|litter|vine|root)/.test(t.tag)?".56":/^(fern|leaves|crown|grass|drift)/.test(t.tag)?".84":"",l=h?`diffuseColor.rgb *= mix(1., ${h}, uSoak);${t.tag==="ground"?`
      if (uSoak > 0.) { vec3 w = jWorld(); float level = smoothstep(.965, .99, dot(normalize(vNormal), normalize(viewMatrix[1].xyz))); jPuddle = smoothstep(.64, .74, jCloud(w.xz * .55 + 3.7) + (.12 - dot(diffuseColor.rgb, vec3(.5))) * .9) * level * smoothstep(.02, .10, w.y - ${En}) * smoothstep(.35, .9, uSoak); vec2 ring = uRain > 0. ? jRings(w.xz) * uRain : vec2(0.);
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
      if (uMist > 0. && cameraPosition.y > ${En}) { vec3 w = jWorld(); float bank = jCloud(w.xz * .115 + uTime * vec2(.075, .05)); float m = uMist * exp(-max(0., w.y + .1) * .62) * (1. - exp(-max(0., vFogDepth - 3.) * .055)) * (.30 + .95 * smoothstep(.28, .78, bank)); m = min(m, .82);
        gl_FragColor = mix(gl_FragColor, vec4(fogColor * 1.12 + .05, 1.), m); }
      #endif`);let u=t.leaf?`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${t.leaf.toFixed(2)}; }`:"";t.tag!=="water"&&t.tag!=="pool"&&(o=o.replace("#include <opaque_fragment>",`{ vec3 jw = jWorld(); float jsub = ${En.toFixed(2)} - jw.y;
      float below = ${En.toFixed(2)} - cameraPosition.y; vec3 to = cameraPosition - jw;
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
${t.end||""}`),n.fragmentShader=o};a.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(a.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Vn({depthPacking:hr,map:a.map,alphaTest:a.alphaTest,side:a.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",a.userData.depth=n}return a}var yh=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new $i(this.data,t,t,Qe),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,te.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,r=s/be,o=(t/be+.5)*s-.5,h=(e/be+.5)*s-.5,l=i*r;for(let c=Math.max(0,Math.ceil(h-l));c<=Math.min(s-1,h+l);c++)for(let u=Math.max(0,Math.ceil(o-l));u<=Math.min(s-1,o+l);u++){let d=u-o,p=c-h,x=Math.hypot(d,p)/l;if(x>=1)continue;let g=c*s+u,m=n*(1-x*x);if(m<this.level[g])continue;this.level[g]=m,this.live.add(g);let f=Math.hypot(d,p)||1;this.data[g*4]=128+d/f*120,this.data[g*4+1]=128+p/f*120,this.data[g*4+2]=m*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function Tn(a,t=!1){let e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,h=new Ot,l=0;for(let c=0;c<a.length;++c){let u=a[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,p,c),l+=p}}if(e){let c=0,u=[];for(let d=0;d<a.length;++d){let p=a[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+c);c+=a[d].attributes.position.count}h.setIndex(u)}for(let c in s){let u=uf(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<r[c].length;++g)p.push(r[c][g][d]);let x=uf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(x)}}return h}function uf(a){let t,e,i,n=-1,s=0;for(let l=0;l<a.length;++l){let c=a[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),o=new ie(r,e,i),h=0;for(let l=0;l<a.length;++l){let c=a[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let d=0,p=c.count;d<p;d++)for(let x=0;x<e;x++){let g=c.getComponent(d,x);o.setComponent(d+u,x,g)}}else r.set(c.array,h);h+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var me={x:18,z:12,corner:5},Le=60,dt=En;var Ze=257,Xe=1024,_i=a=>7.5+4.6*Math.sin(a*.062)+1.7*Math.sin(a*.16+1),bh=a=>2.35+.5*Math.sin(a*.13+2);function Gi(a,t){let e=_i(t+.5)-_i(t-.5);return Math.abs(a-_i(t))/Math.sqrt(1+e*e)-bh(t)}function Me(a,t){let e=Math.atan2(t-Ft.z,a-Ft.x);return Math.hypot(a-Ft.x,t-Ft.z)-Ft.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var Es=(a,t)=>Math.min(Gi(a,t),Me(a,t)),wh=[{x:12,z:-1,yaw:1.5,a:6.6,b:3.9,rest:1.3,turn:1,size:1.15},{x:8.2,z:34,yaw:1.7,a:7.4,b:4.4,rest:-1.4,turn:-1,size:1.45},{x:-31,z:10,yaw:.2,a:7,b:4.2,rest:.6,turn:1,size:1.3},{x:-24,z:-33,yaw:1.1,a:6.8,b:4,rest:2.4,turn:-1,size:1.2},{x:41,z:11,yaw:2.2,a:7.2,b:4.3,rest:3.6,turn:1,size:1.4}];function Ic(a,t){let e=99;for(let i of wh){let n=a-i.x,s=t-i.z,r=Math.cos(i.yaw),o=Math.sin(i.yaw),h=i.a+1.5*i.size,l=i.b+1.5*i.size;e=Math.min(e,(Math.hypot((n*r+s*o)/h,(s*r-n*o)/l)-1)*l)}return e}function Ti(a,t){let e=Math.abs(a)-me.x+me.corner,i=Math.abs(t)-me.z+me.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-me.corner}function C1(a,t){let e=Gi(a,t),i=Ti(a,t),n=.34+Yn(a*.055,t*.055,3)*q(.45,1.7,B(0,14,i))+Yn(a*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(a,t);n+=B(Le-6,Le+12,s)*3.2;let r=-.62-.55*B(-.7,-2.1,e)+It(a*.5,t*.5)*.09,o=q(r,n,B(-1.5,1.1,e+It(a*.35,t*.35)*.35)),h=Me(a,t);if(h>6)return o;let l=q(.05+o*.3,o,B(.5,6,h)),c=En-.1-3*B(.2,-4.6,h)+It(a*.6,t*.6)*.05;return q(c,l,B(-.7,.9,h))}var Cc=132,df=768,I1=(a,t,e,i,n)=>{let s=Q((i/e+.5)*t-.5,0,t-1.001),r=Q((n/e+.5)*t-.5,0,t-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*t+o;return(a[u]*(1-l)+a[u+1]*l)*(1-c)+(a[u+t]*(1-l)+a[u+t+1]*l)*c};function Mh(a,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=a[o]?0:1e9;let r=(o,h)=>{for(let c=0;c<t;c++)i[c]=e[o+c*h];let l=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[l]]-n[l]*n[l])/(2*c-2*n[l]))<=s[l];)l--;l++,n[l]=c,s[l]=u,s[l+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*h]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)r(o,t);for(let o=0;o<t;o++)r(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var _h=class a{constructor(){this.ground=new Float32Array(Ze*Ze);for(let t=0;t<Ze;t++)for(let e=0;e<Ze;e++)this.ground[t*Ze+e]=C1((e/(Ze-1)-.5)*be,(t/(Ze-1)-.5)*be);this.top=new Float32Array(Xe*Xe);for(let t=0;t<Xe;t++)for(let e=0;e<Xe;e++)this.top[t*Xe+e]=this.groundHeight((e/(Xe-1)-.5)*be,(t/(Xe-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=Q((i/be+.5)*(e-1),0,e-1.001),r=Q((n/be+.5)*(e-1),0,e-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*e+o;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+e]*(1-l)+t[u+e+1]*l)*c}groundHeight(t,e){return a.sample(this.ground,Ze,t,e)}height(t,e){return a.sample(this.top,Xe,t,e)}stamp(t,e,i,n){let s=(Xe-1)/be,r=(t/be+.5)*(Xe-1),o=(i/be+.5)*(Xe-1),h=n*s;for(let l=Math.max(0,Math.ceil(o-h));l<=Math.min(Xe-1,o+h);l++)for(let c=Math.max(0,Math.ceil(r-h));c<=Math.min(Xe-1,r+h);c++){let u=(c-r)**2+(l-o)**2;if(u<h*h){let d=l*Xe+c;this.top[d]=Math.max(this.top[d],e+Math.sqrt(h*h-u)/s)}}}layout(){let t=Pe(77),e=(r,o,h,l)=>l.every(c=>Math.hypot(c.x-r,c.z-o)>c.r+h);this.trees=[],this.cover=[],this.rocks=[];let i=(r,o,h)=>{Ti(r,o)>h+1.6&&Gi(r,o)>h+.6&&e(r,o,h+2.6,this.trees)&&this.trees.push({x:r,z:o,r:h,kind:Math.floor(t()*3),turn:t()*lt,tall:t.range(.9,1.2)})};for(let r=0;r<70;r++){let o=t()*lt,h=t.range(3,9);i(Math.cos(o)*(me.x+h),Math.sin(o)*(me.z+h),t.range(.8,1.6))}for(let r=0;r<260;r++){let o=t()*lt,h=Math.sqrt(t())*Le;i(Math.cos(o)*h,Math.sin(o)*h,t.range(.8,2))}for(let r=0;r<90;r++){let o=r/90*lt,h=Le+t.range(1,11);i(Math.cos(o)*h,Math.sin(o)*h,t.range(1,2.2))}for(let r of this.trees)this.solids.push({x:r.x,z:r.z,r:r.r*1.25});for(let r=0;r<900&&this.cover.length<17;r++){let o=t()*lt,h=Math.sqrt(t())*(Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h,u=t.range(3.6,5);Ti(l,c)>u+.8&&Gi(l,c)>u+.5&&this.cover.every(d=>Math.hypot(d.x-l,d.z-c)>15)&&this.trees.every(d=>Math.hypot(d.x-l,d.z-c)>d.r+2.2)&&this.cover.push({x:l,z:c,r:u})}for(let r=0;r<400&&this.rocks.length<64;r++){let o=t()<.62,h=t.range(-Le,Le),l=t()<.5?-1:1,c=o?_i(h)+l*(bh(h)+t.range(-.9,1.6)):t.range(-Le,Le),u=Ti(c,h)<1.5,d=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,h)>Le||u&&!o||!e(c,h,d+.5,this.trees)||!e(c,h,d+1,this.cover)||!e(c,h,d+.8,this.rocks)||(this.rocks.push({x:c,z:h,r:d,kind:Math.floor(t()*5),turn:t()*lt}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:h,r:d*.88}))}this.logs=[];for(let r=0;r<300&&this.logs.length<9;r++){let o=t()*lt,h=t.range(24,Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h;if(Ti(l,c)<5||Gi(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let u=t()*lt,d=this.logs.length%3===2,p=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:u,stump:d,scale:p}),d)this.solids.push({x:l,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:l+Math.cos(u)*x*.42*p,z:c-Math.sin(u)*x*.42*p,r:.62})}let n=r=>Me(r.x,r.z)<r.r+(r.tall?1.5:.9)||Ic(r.x,r.z)<r.r+(r.tall?1.9:.2);this.roots=[];let s=(r,o,h,l,c,u,d)=>{let p=[],x=t.range(-.05,.05),g=h;for(let m=0;m<=l;m+=.3){let f=m/l,v=c*Math.pow(1-f,.75)+.035,M=this.groundHeight(r,o);p.push({x:r,y:M-v*(u?.42:.2)+Math.max(0,It(m*.5+r,o))*v*.6-B(.8,1,f)*v*1.4,z:o,r:v}),g+=x+It(m*.55+h*9,l)*.16,r+=Math.cos(g)*.3,o+=Math.sin(g)*.3}if(!(d||p.some(m=>Me(m.x,m.z)<.6))){for(let m of p)this.stamp(m.x,m.y,m.z,m.r);this.roots.push(p)}};for(let r of this.trees)if(Math.hypot(r.x,r.z)<Le){let o=Ti(r.x,r.z)<9,h=o?5:3;for(let l=0;l<h;l++){let c=r.turn+(l+t.range(-.25,.25))/h*lt;s(r.x+Math.cos(c)*r.r*1.15,r.z+Math.sin(c)*r.r*1.15,c,t.range(3.5,o?11:7),r.r*t.range(.2,.3),!1,n(r))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let r of["trees","cover","rocks","logs","solids"])this[r]=this[r].filter(o=>!n(o))}solidify(t){let e=df,i=Cc/e,n=new Uint8Array(e*e),s=f=>Math.floor((f/Cc+.5)*e),r=(Xe-1)/be,o=new G;for(let{geometry:f,matrix:v,low:M}of t){if(Math.hypot(v.elements[12],v.elements[14])>Le+4)continue;let y=f.attributes.position,_=f.index,w=new Float32Array(y.count*3);for(let A=0;A<y.count;A++)o.fromBufferAttribute(y,A).applyMatrix4(v).toArray(w,A*3);for(let A=0;A<_.count;A+=3){let C=_.getX(A)*3,S=_.getX(A+1)*3,b=_.getX(A+2)*3;if(Math.min(w[C+1],w[S+1],w[b+1])>3)continue;let E=Math.max(Math.hypot(w[C]-w[S],w[C+1]-w[S+1],w[C+2]-w[S+2]),Math.hypot(w[b]-w[S],w[b+1]-w[S+1],w[b+2]-w[S+2]),Math.hypot(w[C]-w[b],w[C+1]-w[b+1],w[C+2]-w[b+2])),T=Math.min(40,Math.ceil(E/.11));for(let I=0;I<=T;I++)for(let L=0;L<=T-I;L++){let R=I/T,P=L/T,D=1-R-P,F=w[C]*D+w[S]*R+w[b]*P,H=w[C+1]*D+w[S+1]*R+w[b+1]*P,W=w[C+2]*D+w[S+2]*R+w[b+2]*P,Z=Math.max(this.groundHeight(F,W),dt-.35);if(!(H<Z||H>Z+1.5))if(M||H<Z+.2){let et=Math.round((F/be+.5)*(Xe-1)),ot=Math.round((W/be+.5)*(Xe-1));et>=0&&ot>=0&&et<Xe&&ot<Xe&&(this.top[ot*Xe+et]=Math.max(this.top[ot*Xe+et],H))}else{let et=s(F),ot=s(W);et>=0&&ot>=0&&et<e&&ot<e&&(n[ot*e+et]=1)}}}}let h=1.05/i,l=Mh(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let f=0;f<u.length;f++){let v=u[f],M=v%e;for(let y of[M?v-1:-1,M<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&l[y]>h&&(c[y]=1,u.push(y))}let d=Mh(c,e),p=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let f=0;f<e*e;f++)p[f]=d[f]>h-.5?1:0,x[f]=1-p[f];let g=Mh(p,e),m=Mh(x,e);this.field=new Float32Array(e*e);for(let f=0;f<e*e;f++)this.field[f]=(g[f]>0?g[f]-.5:.5-m[f])*i;this.mesh=l}still(t,e){return Math.min(this.field?I1(this.field,df,Cc,t,e):9,Le-Math.hypot(t,e))}back(t,e){let i=-99;if(this.backs)for(let n of this.backs)i=Math.max(i,n.crown(t,e));return i}over(t,e){let i=this.height(t,e);return this.backs?.length?Math.max(i,this.back(t,e)):i}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i,n){let r=n?"still":"clearance",o=this[r](t+.16,e)-this[r](t-.16,e),h=this[r](t,e+.16)-this[r](t,e-.16),l=Math.hypot(o,h)||1;return i.x=o/l,i.z=h/l,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let r=this.clearance(t.x,t.z);if(r>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-r),t.z+=n.z*(e-r),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,B(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function Ss(a,t,e,i=.12){let n=a.length,s=new Float32Array(n*(t+1)*3),r=new Float32Array(n*(t+1)*2),o=[],h=x=>a[Q(x,0,n-1)],l=new G,c=new G,u=new G,d=0;for(let x=0;x<n;x++){let g=h(x-1),m=h(x+1),f=h(x);l.set(m.x-g.x,m.y-g.y,m.z-g.z).normalize(),c.set(0,1,0),Math.abs(l.y)>.9&&c.set(1,0,0),u.crossVectors(l,c).normalize(),c.crossVectors(u,l),x&&(d+=Math.hypot(f.x-h(x-1).x,f.y-h(x-1).y,f.z-h(x-1).z));for(let v=0;v<=t;v++){let M=v/t*lt,y=f.r*(1+i*(It(Math.cos(M)*1.4+d*.5+f.r*90,Math.sin(M)*1.4+d*.3)+.5*It(Math.cos(M)*3+d*1.4,Math.sin(M)*3))),_=x*(t+1)+v,w=Math.cos(M)*y,A=Math.sin(M)*y;if(s[_*3]=f.x+u.x*w+c.x*A,s[_*3+1]=f.y+u.y*w+c.y*A,s[_*3+2]=f.z+u.z*w+c.z*A,r[_*2]=v/t*Math.max(1,Math.round(f.r*lt*e)),r[_*2+1]=d*e,x<n-1&&v<t){let C=_+t+1;o.push(_,_+1,C,_+1,C+1,C)}}}let p=new Ot;return p.setAttribute("position",new ie(s,3)),p.setAttribute("uv",new ie(r,2)),p.setIndex(o),p.computeVertexNormals(),p}var mr="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",Ts=a=>({uMoss:{value:a.moss_d},uMossN:{value:a.moss_n}}),gr=(a,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${a}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function ff(a,t){let e=new $e(be,be,Ze-1,Ze-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(Ze*Ze*3),s=new Uint16Array(Ze*Ze*4),r=us.toHalfFloat;for(let c=0;c<Ze*Ze;c++){let u=i.getX(c),d=i.getZ(c),p=a.ground[c],x=Es(u,d),g=Ti(u,d);i.setY(c,p);let m=B(-.22,.16,Yn(u*.09+7,d*.09,3)+B(4.5,.5,x)*.16-.02);n[c*3]=m,n[c*3+1]=B(1.5,-.3,x),n[c*3+2]=.82+.3*Yn(u*.3,d*.3,2);let f=B(-.26,.16,Yn(u*.16+90,d*.16,3)+.06)*B(.1,.9,x);f*=g<0?.4+.3*B(-3,0,g):q(.62,1,B(0,5,g));for(let v of a.trees){let M=Math.hypot(v.x-u,v.z-d);M<v.r+1&&(f*=B(v.r*.9,v.r+1,M))}s[c*4]=r(p),s[c*4+1]=r(f),s[c*4+2]=r(m),s[c*4+3]=r(1)}e.setAttribute("aMix",new ie(n,3)),e.computeVertexNormals();let o=new $i(s,Ze,Ze,Qe,ln);o.minFilter=o.magFilter=hi,o.needsUpdate=!0,te.uHeight.value=o;let h=e.attributes.uv;for(let c=0;c<Ze*Ze;c++)h.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let l=new oe({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new ne(1,1)});return le(l,{tag:"ground",uniforms:Ts(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${dt} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${dt} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),pf(e,l,6,!1)}function xr(a,t=".0",e=!0,i="bark"){return le(new oe({map:a.bark_d,normalMap:a.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:Ts(a),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(t)})}function pf(a,t,e,i){let n=a.attributes.position.array,s=a.index.array,r=Array.from({length:e*e},()=>[]),o=new Ae;for(let h=0;h<s.length;h+=3){let l=c=>Q(((n[s[h]*3+c]+n[s[h+1]*3+c]+n[s[h+2]*3+c])/3/be+.5)*e|0,0,e-1);r[l(2)*e+l(0)].push(s[h],s[h+1],s[h+2])}for(let h of r){if(!h.length)continue;let l=new Ot,c=new Ei,u=new G;for(let p in a.attributes)l.setAttribute(p,a.attributes[p]);l.setIndex(h);for(let p of h)c.expandByPoint(u.fromArray(n,p*3));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new li);let d=new Qt(l,t);d.castShadow=i,d.receiveShadow=!0,o.add(d)}return o}function mf(a,t){return pf(Tn(a.roots.map(e=>Ss(e,7,.45))),xr(t,".12",!1,"root"),6,!0)}function gf(a,t){let e=[],i=Pe(12),n=(r,o)=>{let h=me.x-me.corner,l=me.z-me.corner,c=me.corner,u=c*Math.PI/2,d=4*(h+l)+4*u,p=(r%1+1)%1*d,x=[[2*l,1,0,0,1],[u,1,1,0],[2*h,0,1,-1,0],[u,-1,1,1],[2*l,-1,0,0,-1],[u,-1,-1,2],[2*h,0,-1,1,0],[u,1,-1,3]];for(let g of x){if(p>g[0]){p-=g[0];continue}if(g.length===5)return[g[1]*(me.x+o)+g[3]*(p-h),g[2]*(me.z+o)+g[4]*(p-l)];let m=(g[3]+p/u)*Math.PI/2;return[g[1]*h+Math.cos(m)*(c+o),g[2]*l+Math.sin(m)*(c+o)]}return[me.x,0]};for(let r=0;r<3;r++){let o=[],l=[.5,.3,.24][r];for(let c=0;c<=300;c++){let u=c/300,d=Math.sin(u*lt*(5+r*2)+r*2)*(r?.42:.14),[p,x]=n(u,.75+(r-.6)*.24+d),g=Math.max(a.groundHeight(p,x),dt-.1);o.push({x:p,z:x,y:g+l*.35+(r?.22+.3*Math.sin(u*lt*(7+r*3)+r):0),r:l*(1+.28*Math.sin(u*lt*6+r)*Math.cos(u*lt))})}e.push(Ss(o,10,.4,.2))}for(let r=0;r<40;r++){let o=i(),[h,l]=n(o,.8),c=i()*lt,u=i.range(1.2,2.6),d=[],p=Math.max(a.groundHeight(h,l),dt)+.35;for(let x=0;x<=7;x++){let g=x/7-.5;d.push({x:h+Math.cos(c)*g*u,z:l+Math.sin(c)*g*u*.6,y:p-g*g*2.4+.1,r:.13*(1-Math.abs(g))+.03})}e.push(Ss(d,6,.6))}let s=new Qt(Tn(e),xr(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var se=144,Ye=.13,P1=se*Ye,vr=1/60,z1=.42,ca=110;function D1(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=Pe(2),r=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*lt]);t.width=t.height=256;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let d of r)u+=Math.sin((c*d[0]+l*d[1])/256*lt+d[2])/(2+Math.hypot(d[0],d[1]));n[l*256+c]=u}let o=(l,c)=>n[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4,d=(o(c-1,l)-o(c+1,l))*5,p=(o(c,l-1)-o(c,l+1))*5,x=1/Math.hypot(d,p,1);i.data[u]=127+d*x*127,i.data[u+1]=127+p*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let h=new yi(t);return h.wrapS=h.wrapT=Hi,h}function zc(a,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return le(new oe({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:xo,blendSrc:vo,blendDst:js}),{tag:t?"pool":"water",uniforms:{uWaves:{value:a}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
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
      }`})}var Pc=class{constructor(){let t=se*se;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new $i(this.data,se,se,Qe,ln),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,te.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/Ye+se/2-.5),n=Math.round((e-this.z)/Ye+se/2-.5);return i<1||n<1||i>se-2||n>se-2?-1:n*se+i}follow(t,e,i){let n=Math.round(t/Ye)*Ye,s=Math.round(e/Ye)*Ye;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let r=Math.round((n-this.x)/Ye),o=Math.round((s-this.z)/Ye);for(let l of["h","v","foam","last"]){let c=this[l],u=new Float32Array(se*se);for(let d=Math.max(0,-o);d<Math.min(se,se-o);d++)for(let p=Math.max(0,-r);p<Math.min(se,se-r);p++)u[d*se+p]=c[(d+o)*se+p+r];this[l]=u}this.x=n,this.z=s;let h=[];this.wet.fill(0);for(let l=1;l<se-1;l++)for(let c=1;c<se-1;c++){let u=l*se+c;i.height(n+(c+.5-se/2)*Ye,s+(l+.5-se/2)*Ye)<dt-.015?(this.wet[u]=1,h.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(h),te.uPondAt.value.set(n,s,P1),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let r=this.cell(t,e),o=Math.ceil(i/Ye);if(r<0)return;let h=r%se,l=r/se|0;for(let c=Math.max(1,l-o);c<=Math.min(se-2,l+o);c++)for(let u=Math.max(1,h-o);u<=Math.min(se-2,h+o);u++){let d=Math.hypot(u-h,c-l)*Ye/i,p=c*se+u;if(d<1&&this.wet[p]){let x=(1-d*d)**2;this.h[p]+=n*x,this.foam[p]=Math.min(1,this.foam[p]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:l,y:c,r:u,rings:d}of e?.group.visible?[t,e]:[t])for(let p=0;p<=d;p++){let x=c[p]-dt,g=u[p];if(x>g||x<-g*2.2)continue;let m=this.cell(l[p*3],l[p*3+2]);if(m<0||!this.wet[m])continue;n=!0;let f=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/g)**2))*g+.07,v=Math.ceil(f/Ye),M=m%se,y=m/se|0,_=l[p*3],w=l[p*3+2];for(let A=Math.max(1,y-v);A<=Math.min(se-2,y+v);A++)for(let C=Math.max(1,M-v);C<=Math.min(se-2,M+v);C++){let S=this.x+(C+.5-se/2)*Ye-_,b=this.z+(A+.5-se/2)*Ye-w,E=Math.sqrt(S*S+b*b)/f;if(E<1){let T=(1-E*E)*g,I=A*se+C;T>i[I]&&(i[I]=T)}}}n&&(this.energy=1);let{h:s,foam:r,last:o,cells:h}=this;for(let l=0;l<h.length;l++){let c=h[l],u=i[c]-o[c];u&&(s[c]+=u*.42,r[c]=Math.min(1,r[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let g=this.cells[Math.random()*s|0];this.h[g]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:r,v:o,foam:h,wet:l,cells:c,data:u}=this,d=us.toHalfFloat,p=2.1*2.1/(Ye*Ye)*vr;this.rem=Math.min(this.rem+t,vr*3);let x=Me(e.pos.x,e.pos.z)<3?0:z1/Ye*vr;for(;this.rem>=vr;){this.rem-=vr;let g=0;for(let m=0;m<s;m++){let f=c[m],v=r[f];o[f]=(o[f]+((l[f-1]?r[f-1]:v)+(l[f+1]?r[f+1]:v)+(l[f-se]?r[f-se]:v)+(l[f+se]?r[f+se]:v)-4*v)*p)*.984}for(let m=s-1;m>=0;m--){let f=c[m];r[f]=(r[f]+o[f]*vr)*.996;let v=h[f]+(h[f-se]-h[f])*x;h[f]=v*.9835;let M=Math.abs(r[f])+v*.02;M>g&&(g=M)}this.energy=g}for(let g=0;g<s;g++){let m=c[g],f=r[m],v=m*4,M=(l[m+1]?r[m+1]:f)-(l[m-1]?r[m-1]:f),y=(l[m+se]?r[m+se]:f)-(l[m-se]?r[m-se]:f);u[v]=d(Q(M/(2*Ye),-1.2,1.2)),u[v+1]=d(Q(y/(2*Ye),-1.2,1.2)),u[v+2]=d(f),u[v+3]=d(h[m])}this.texture.needsUpdate=!0}},Sh=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,d=be/200;o+=Math.hypot(d,_i(u)-_i(u-d));for(let p=0;p<=10;p++){let x=(p/10*2-1)*(bh(u)+2.6);e.push(_i(u)+x,dt,u),i.push(x,o,_i(u+.5)-_i(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let d=c*11+u;n.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let h=new Ot;h.setAttribute("position",new Et(e,3)),h.setAttribute("aFlow",new Et(i,3)),h.setIndex(n),h.computeVertexNormals(),this.waves=D1(),this.mesh=new Qt(h,zc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new Pc,t.add(this.mesh),this.inside=0,this.trail=0;let l=this.drops=new Ot;this.p=new Float32Array(ca*3),this.vel=new Float32Array(ca*3),this.size=new Float32Array(ca),this.at=0,l.setAttribute("position",new ie(this.p,3).setUsage(ri)),l.setAttribute("aSize",new ie(this.size,1).setUsage(ri)),this.scale={value:700},this.spray=new Zi(l,new Ce({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,r,o){let h=this.at=(this.at+1)%ca;this.p.set([t,e,i],h*3),this.vel.set([n,s,r],h*3),this.size[h]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let r=0;r<s;r++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),h=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,dt+.03,e+Math.sin(o)*.2,Math.cos(o)*h,1.1+Math.random()*2*i,Math.sin(o)*h,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,r=e.sunk>.3,o=i.height(s.x,s.z)<dt-.1&&e.y[0]<dt+.5,h=this.inside;if(r!==!!this.dived&&(this.dived=r,this.splash(s.x,s.z,r?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!h&&e.speed>.8&&this.splash(s.x,s.z,Q(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!r&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let p=Math.random()<.5?-1:1,x=e.headYaw+p*1.1;this.drop(s.x,dt+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let p=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[p*3+1]>dt+.2&&this.drop(x[p*3],x[p*3+1]-e.r[p]*.8,x[p*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let l=0,{p:c,vel:u,size:d}=this;for(let p=0;p<ca;p++){if(!d[p])continue;let x=p*3;l++,u[x+1]-=9.2*t;for(let m=0;m<3;m++)c[x+m]+=u[x+m]*t;let g=i.height(c[x],c[x+2]);c[x+1]<Math.max(g,dt)&&(g<dt&&this.pond.poke(c[x],c[x+2],.16,-.012),d[p]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=l>0}};var Eh=70,Th=170;function L1(a,t,e,i){let s=[],r=[],o=[],h=[],l=a()*lt,c=Math.cos(l),u=Math.sin(l),d=a.range(-.5,.9),p=a.range(0,.09),x=a()*lt;for(let m=0;m<=7;m++){let f=m/7,v=e*Math.sin(Math.min(1,f*3+.35)*Math.PI/2)*Math.sqrt(1-f*f*.96),M=p+i*f*f*t,y=t*f*(1-i*f*.3),_=d*f;for(let w of[-1,0,1]){let A=Math.cos(x)*M+c*w*v*Math.cos(_),C=Math.sin(x)*M+u*w*v*Math.cos(_);s.push(A,y+w*v*Math.sin(_)*.5+(w?0:-.12*v),C),r.push(-u*.5+w*c*.4,.75,c*.5+w*u*.4);let S=q(.55,1.15,f)*(w?1:.8);o.push(S,S,S*.9)}if(m<7)for(let w=0;w<2;w++){let A=m*3+w;h.push(A,A+1,A+3,A+1,A+4,A+3)}}let g=new Ot;return g.setAttribute("position",new Et(s,3)),g.setAttribute("normal",new Et(r,3)),g.setAttribute("color",new Et(o,3)),g.setIndex(h),g}var Dc=(a,t,e,i,n)=>Tn(Array.from({length:t},()=>L1(a,e*a.range(.55,1.1),i*a.range(.8,1.2),n*a.range(.3,1.3))));function U1(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let h=0;h<=40;h++){let l=o/5,c=.16+h/40*(lt-.16*2),u=1+.025*Math.sin(c*7)*l;if(e.push(Math.cos(c)*l*u,.03*l**6+.012*Math.sin(c*5)*l*l,Math.sin(c)*l*u),i.push(.5+Math.cos(c)*l*.5,.5+Math.sin(c)*l*.5),o<5&&h<40){let d=o*41+h;n.push(d,d+1,d+40+1,d+1,d+40+2,d+40+1)}}let r=new Ot;return r.setAttribute("position",new Et(e,3)),r.setAttribute("uv",new Et(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function F1(){let a=document.createElement("canvas"),t=a.getContext("2d"),e=Pe(31);a.width=a.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,lt),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let r=s/17*lt;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(r)*84,128+Math.sin(r)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(r)*72,128+Math.sin(r)*72),t.lineTo(128+Math.cos(r+o)*122,128+Math.sin(r+o)*122),t.stroke()}let n=new yi(a);return n.colorSpace=He,n.anisotropy=4,n}function k1(){let a=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let r=0;r<e;r++){let o=r/e*lt+i*9,h=new $e(1,1,2,5),l=h.attributes.position;for(let u=0;u<l.count;u++){let d=l.getX(u)*2,p=l.getY(u)+.5,x=s*Math.sin(Math.min(1,p*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-p**4)),g=Math.cos(n*(1-p*.35))*i*p,m=Math.sin(n*(1-p*.35))*i*p+d*d*.02;l.setXYZ(u,Math.cos(o)*g-Math.sin(o)*d*x,m+.03,Math.sin(o)*g+Math.cos(o)*d*x)}h.computeVertexNormals();let c=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let d=Q(Math.hypot(l.getX(u),l.getZ(u))/i);c.set([1,q(.78,.97,d),q(.72,.93,d)],u*3)}h.setAttribute("color",new ie(c,3)),h.deleteAttribute("uv"),a.push(h)}let t=new Ki(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new ie(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),a.push(t),Tn(a)}var Ah=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Ae,t.add(this.group);let r=Pe(204),o=this.group,h=(y,_)=>({x:Ft.x+Math.cos(y)*_,z:Ft.z+Math.sin(y)*_}),c=((y,_,w)=>{let A=[],C=[],S=[];for(let E=0;E<=y;E++)for(let T=0;T<=_;T++){let I=h(T/_*lt,w*E/y);if(A.push(I.x,dt,I.z),C.push(I.x,I.z,0),E<y&&T<_){let L=E*(_+1)+T;S.push(L,L+1,L+_+1,L+1,L+_+2,L+_+1)}}let b=new Ot;return b.setAttribute("position",new Et(A,3)),b.setAttribute("aFlow",new Et(C,3)),b.setAttribute("normal",new Et(A.map((E,T)=>T%3===1?1:0),3)),b.setIndex(S),b})(8,48,Ft.r+1.9);this.top=new Qt(c,zc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Qt(c,new Ce({side:ui,transparent:!0,depthWrite:!1,uniforms:{...te,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${Rc}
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
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,_,w,A,C,S,b,E=1)=>{this.o.position.set(w,A,C),this.o.rotation.set(0,b,0),this.o.scale.set(S,S*E,S),this.o.updateMatrix(),y.setMatrixAt(_,this.o.matrix)};this.o=new Re;let d=(y,_,w,A,C,S)=>{let b=new Je(y,le(new on({color:_,vertexColors:!0,side:de}),{tag:A,sway:C,leaf:.8,normal:"normal = normalize(vNormal);"}),w);b.receiveShadow=!0;let E=0;for(let T=0;T<w*12&&E<w;T++){let I=S(T);I&&u(b,E++,I.x,I.y,I.z,I.s,r()*lt,I.tall)}return b.count=b.userData.full=E,b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),o.add(b),b},p=y=>e.groundHeight(y.x,y.z);this.plants=[d(Dc(r,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=h(r()*lt,r.range(2.4,Ft.r-.7)),_=p(y),w=dt-_;return w<.55||It(y.x*.5+3,y.z*.5)<.04?null:{...y,y:_-.03,s:r.range(.7,1.15)*B(.4,1.6,w),tall:1.05}}),d(Dc(r,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=h(r()*lt,Math.sqrt(r())*(Ft.r-.6)),_=p(y);return dt-_<.4||It(y.x*.4+40,y.z*.4)<.02?null:{...y,y:_-.02,s:r.range(.6,1.1)}}),d(Dc(r,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=r()*lt,_=h(y,Ft.r+r.range(-1.1,.7)),w=p(_);return w>dt+.1||w<dt-.55||It(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{..._,y:w-.05,s:r.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let _=n[`rock${y}`],w=new Ei().setFromBufferAttribute(_.attributes.position),A=w.getSize(new G),C=2/Math.max(A.x,A.z),S=34,b=new Je(_,le(new oe({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr("-.42")}),S);b.receiveShadow=b.castShadow=!0;for(let E=0;E<S;E++){let T=h(r()*lt,E%3?Ft.r+r.range(-.9,.35):Math.sqrt(r.range(.06,1))*Ft.r),I=r.range(.12,.34)*(r()<.25?1.5:1);u(b,E,T.x,p(T)-A.y*C*I*.3,T.z,C*I,r()*lt,.7)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),o.add(b),b});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let _=-.5+r.range(-.95,.95),w=r.range(.34,.66),A=h(_,Ft.r-r.range(.7,2.4));dt-p(A)>.22&&Me(A.x,A.z)<-w&&x.every(C=>Math.hypot(C.x-A.x,C.z-A.z)>(C.r+w)*.96)&&x.push({...A,r:w,turn:r()*lt,dx:0,dz:0})}this.lily=new Je(U1(),le(new oe({map:F1(),side:de,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new Je(k1(),le(new oe({vertexColors:!0,side:de,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let g={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun},m=te.uSun.value;this.beams=new Je(new $e(1,1),new Ce({uniforms:g,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let f=new Gt;for(let y=0;y<22;y++){let _=h(r()*lt,Math.sqrt(r())*(Ft.r-1.6));f.makeScale(r.range(.25,.9),1,1),f.setPosition(_.x+m.x*0,dt-.01,_.z),this.beams.setMatrixAt(y,f)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(Th*3);for(let y=0;y<Th;y++){let _=h(r()*lt,Math.sqrt(r())*(Ft.r-.5));v.set([_.x,dt-r.range(.05,2.9),_.z],y*3)}let M=(y,_,w,A)=>{let C=new Ot;C.setAttribute("position",new ie(y,3).setUsage(ri)),C.setAttribute("aSize",new ie(_,1).setUsage(ri));let S=new Zi(C,new Ce({uniforms:{uScale:s.scale,uTime:te.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${w} }`}));return S.frustumCulled=!1,S.renderOrder=5,S.visible=!1,o.add(S),S.userData.count=A,S};this.specks=M(v,new Float32Array(Th).map(()=>r.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(Eh*3),this.fat=new Float32Array(Eh),this.next=0,this.bubbles=M(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,Th][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%Eh;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-Ft.x,i.position.z-Ft.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<dt?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let r=te.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let d=0,p=0;if(e.c)for(let m=0;m<=e.rings;m+=6){let f=c.x+c.dx-e.c[m*3],v=c.z+c.dz-e.c[m*3+2],M=Math.hypot(f,v),y=c.r+e.r[m];M<y&&e.y[m]>dt-.5&&(d+=f/(M||1)*(y-M),p+=v/(M||1)*(y-M))}let x=1-Math.exp(-(d||p?9:.5)*t);c.dx+=d||p?Q(d,-.4,.4)*x*2:-c.dx*x,c.dz+=d||p?Q(p,-.4,.4)*x*2:-c.dz*x;let g=Math.hypot(c.dx,c.dz);g>1.1&&(c.dx*=1.1/g,c.dz*=1.1/g),o.position.set(c.x+c.dx,dt+.022+.008*Math.sin(r*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(r*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(r*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,dt-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let h=!1;for(let c=0;c<Eh;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>dt-.02?this.fat[c]=0:h=!0}this.live=h;let l=this.bubbles.geometry.attributes;l.position.needsUpdate=l.aSize.needsUpdate=!0}};var ii=.05,An=.7,Lc=a=>(a%lt+lt)%lt,ai=72,xf=-.4,Uc=.12,yr=60,Fc=class{constructor(t,e,i,n){this.terrain=t,this.o=e,this.x=e.x,this.z=e.z,this.a=n,this.ground=t.groundHeight(e.x,e.z)-.05,this.measure(i),this.top=this.ground+3.55;let s=this.spine=[],r=Math.cos(n),o=Math.sin(n),[h,l]=this.centre(this.top),c=this.radius(n,this.top),u=e.x*3.1+e.z;for(let d=0;d<=8.2;d+=.12){let p=It(d*.42,u)*.3*B(1,4,d),x=d/8.2,g=.34*Math.exp(-Math.max(0,d-c*.8)/.34);s.push({s:d,x:h+r*d-o*p,z:l+o*d+r*p,y:this.top+d*.035+It(d*.5,u+9)*.12*B(1,3,d)-.5*x*x-g*.45,r:q(.27,.15,x)+g-.1*B(.86,1,x)})}this.hub=c,this.reach=8.2}measure(t){let e=t.attributes.position.array,i=27,n=e.length/3/i,s=this.o,r=s.r*s.tall/Math.max(.8,s.r*.8),o=Math.cos(s.turn),h=Math.sin(s.turn);this.R=new Float32Array(yr*ai),this.C=new Float32Array(yr*2);for(let l=0;l<yr;l++){let c=(xf+l*Uc+.05)/r,u=0;for(;u<n-2&&e[(u+1)*i*3+1]<c;)u++;let d=u*i*3,p=d+i*3,x=Q((c-e[d+1])/(e[p+1]-e[d+1])),g=[],m=0,f=0;for(let v=0;v<i-1;v++){let M=q(e[d+v*3],e[p+v*3],x)*s.r,y=q(e[d+v*3+2],e[p+v*3+2],x)*s.r,_=M*o+y*h,w=y*o-M*h;g.push([_,w])}{let v=q(this.lean(e,d,i,0),this.lean(e,p,i,0),x)*s.r,M=q(this.lean(e,d,i,2),this.lean(e,p,i,2),x)*s.r;m=v*o+M*h,f=M*o-v*h}this.C[l*2]=m,this.C[l*2+1]=f;for(let v=0;v<ai;v++){let M=v/ai*lt,y=Math.cos(M),_=Math.sin(M),w=0;for(let A=0;A<g.length;A++){let[C,S]=g[A],[b,E]=g[(A+1)%g.length],T=C-m,I=S-f,L=b-C,R=E-S,P=y*R-_*L;if(Math.abs(P)<1e-7)continue;let D=(T*R-I*L)/P,F=(T*_-I*y)/P;D>0&&F>=-1e-4&&F<=1.0001&&(w=Math.max(w,D))}this.R[l*ai+v]=w}}}lean(t,e,i,n){let s=0;for(let r=0;r<i-1;r++)s+=t[e+r*3+n];return s/(i-1)}row(t){return Q((t-this.ground-xf)/Uc,0,yr-1.001)}centre(t){let e=this.row(t),i=e|0,n=e-i,s=this.C;return[this.x+q(s[i*2],s[i*2+2],n),this.z+q(s[i*2+1],s[i*2+3],n)]}radius(t,e,i=this.R){let n=this.row(e),s=n|0,r=n-s,o=Lc(t)/lt*ai,h=(o|0)%ai,l=o-(o|0),c=(h+1)%ai,u=s*ai;return q(q(i[u+h],i[u+c],l),q(i[u+ai+h],i[u+ai+c],l),r)}wrapFor(t){let e=this.R,i=new Float32Array(e.length),n=Math.ceil(t*.5/Uc);for(let s=0;s<yr;s++)for(let r=0;r<ai;r++){let o=0,h=e[s*ai+r],l=Math.ceil(t*1.1/Math.max(.3,h)/lt*ai);for(let c=Math.max(0,s-n);c<=Math.min(yr-1,s+n);c++)for(let u=-l;u<=l;u++){let d=u/ai*lt;o=Math.max(o,e[c*ai+(r+u+ai)%ai]*Math.cos(d)-(c!==s?.03:0))}i[s*ai+r]=o}return i}branch(t,e,i,n){let s=this.spine,r=1e9;for(let o=2;o<s.length-1;o++){let h=s[o],l=s[o+1],c=l.x-h.x,u=l.y-h.y,d=l.z-h.z,p=Q(((t-h.x)*c+(e-h.y)*u+(i-h.z)*d)/(c*c+u*u+d*d)),x=t-h.x-c*p,g=e-h.y-u*p,m=i-h.z-d*p,f=x*x+g*g+m*m;f<r&&(r=f,n.x=x,n.y=g,n.z=m,n.r=q(h.r,l.r,p),n.s=q(h.s,l.s,p))}return n.d=Math.sqrt(r)||1e-4,n}at(t){let e=Q(t/.12,0,this.spine.length-1.001),i=e|0,n=e-i,s=this.spine[i],r=this.spine[i+1];return{x:q(s.x,r.x,n),y:q(s.y,r.y,n),z:q(s.z,r.z,n),r:q(s.r,r.r,n)}}settle(t,e,i,n,s=70,r=12){let o=this.terrain,h=this.env,l=e*An,c=[],u=0;for(let I=0;I<t.length-1;I++){let[L,R]=[t[I],t[I+1]],P=Math.hypot(R[0]-L[0],R[1]-L[1],R[2]-L[2]);for(;u<=P;){let D=u/(P||1);c.push(q(L[0],R[0],D),q(L[1],R[1],D),q(L[2],R[2],D)),u+=ii*1.4}u-=P}let d=c.length/3,p=Float64Array.from(c),x=p.slice(),g={},m=new Float64Array(d*3),f=new Float32Array(d),v=I=>{let L=I*3,R=p[L],P=p[L+1],D=p[L+2];{let[H,W]=this.centre(P),Z=R-H,et=D-W,ot=Math.hypot(Z,et)||1e-4,pt=ot-this.radius(Math.atan2(et,Z),P,h)-l;pt<0&&(R-=Z/ot*pt,D-=et/ot*pt)}{this.branch(R,P,D,g);let H=g.d-g.r*1.04-l;H<0&&(R-=g.x/g.d*H,P-=g.y/g.d*H,D-=g.z/g.d*H)}let F=Math.max(o.groundHeight(R,D),Math.hypot(R-this.x,D-this.z)>2.2?o.height(R,D):-9)+l+(n?n(R,D):0);P<F&&(P=F),p[L]=R,p[L+1]=P,p[L+2]=D},M=(I,L)=>{for(let R=0;R<I;R++){x.set(p);for(let P=2;P<d-3;P++){let D=P*3,F=L*Math.min(1,(P-1)/6);for(let H=0;H<3;H++)p[D+H]=x[D+H]+((x[D+H-3]+x[D+H+3])/2-x[D+H])*F}for(let P=2;P<d;P++)v(P)}};M(s,1),M(r,.5);let y=new Float64Array(d*3),_=new Float64Array(d*3),w=new Float64Array(d*3);for(let I=0;I<d;I++){let L=Math.max(0,I-1)*3,R=Math.min(d-1,I+1)*3,P=I*3,D=p[P],F=p[P+1],H=p[P+2],W=Math.hypot(p[R]-p[L],p[R+1]-p[L+1],p[R+2]-p[L+2])||1;for(let V=0;V<3;V++)_[P+V]=(p[R+V]-p[L+V])/W;let Z=0,et=0,ot=0,pt=0,ft=(V,j,nt,X)=>{let tt=Math.exp(-Math.max(0,X)/.06);Z+=V*tt,et+=j*tt,ot+=nt*tt,pt=Math.max(pt,tt)};{let[V,j]=this.centre(F),nt=D-V,X=H-j,tt=Math.hypot(nt,X)||1;F<this.top+.2&&ft(nt/tt,0,X/tt,tt-this.radius(Math.atan2(X,nt),F,h)-l)}this.branch(D,F,H,g),ft(g.x/g.d,g.y/g.d,g.z/g.d,g.d-g.r*1.04-l),ft(0,1,0,F-o.groundHeight(D,H)-l);let U=Math.hypot(Z,et,ot)||1;f[I]=pt,y[P]=Z/U,y[P+1]=et/U,y[P+2]=ot/U}let A=(I,L,R,P,D,F)=>{let H=0,W=[...F];for(let Z=R;Z!==P;Z+=D){let et=Z*3,ot=Z===R&&D>0?0:.3*f[Z];H=(H+1)*(1-f[Z]),L[Z]=1/(1+H);for(let U=0;U<3;U++)W[U]+=(y[et+U]-W[U])*ot;let pt=W[0]*_[et]+W[1]*_[et+1]+W[2]*_[et+2],ft=0;for(let U=0;U<3;U++)W[U]-=pt*_[et+U],ft+=W[U]**2;ft=Math.sqrt(ft)||1;for(let U=0;U<3;U++)I[et+U]=W[U]/=ft}return W},C=new Float32Array(d),S=new Float32Array(d),b=A(m,C,0,d,1,i);A(w,S,d-1,-1,-1,b);for(let I=0;I<d;I++){let L=I*3,R=S[I]/(S[I]+C[I])*B(0,12,I),P=0;for(let D=0;D<3;D++)m[L+D]=q(m[L+D],w[L+D],R),P+=m[L+D]**2;P=Math.sqrt(P)||1;for(let D=0;D<3;D++)m[L+D]/=P}let E={x:[],y:[],z:[],nx:[],ny:[],nz:[],k:[],n:0},T=0;for(let I=0;I<d-1;I++){let L=I*3,R=Math.hypot(p[L+3]-p[L],p[L+4]-p[L+1],p[L+5]-p[L+2]);for(;T<=R;){let P=T/(R||1),D=(pt,ft)=>q(pt[L+ft],pt[L+3+ft],P),F=D(m,0),H=D(m,1),W=D(m,2),Z=D(p,0),et=D(p,1),ot=D(p,2);E.nx.push(F),E.ny.push(H),E.nz.push(W),E.x.push(Z-F*l),E.y.push(et-H*l),E.z.push(ot-W*l),E.k.push(q(f[I],f[I+1],P)),E.n++,T+=ii}T-=R}return E}up(t,e,i,n){this.env=this.wrapFor(i);let s=this.terrain,r=i*An,o=t[1],[h,l]=this.centre(this.ground+.5),c=0;for(let D=0;D<24;D++)c=Math.max(c,this.radius(D/24*lt,this.ground+.45,this.env));let u=Math.hypot(t[0]-h,t[2]-l),d=Math.min(c+r,u*.97),p=Math.max(1,i*2.3),x=null,g=1e9;for(let D of[p,p*1.6,p*2.4])for(let F of[1,-1])for(let H of[1,-1]){let W=t[0]-Math.sin(e)*D*F,Z=t[2]+Math.cos(e)*D*F,et=Math.hypot(h-W,l-Z),ot=(D*F-d*H)/et;if(Math.abs(ot)>=1)continue;let pt=Math.atan2(l-Z,h-W)+Math.asin(ot),ft=Lc(F*(pt-e)),U=[];for(let gt=0;gt<ft;gt+=.08){let vt=e+F*gt;U.push([W+Math.sin(vt)*F*D,Z-Math.cos(vt)*F*D])}let V=W+Math.sin(pt)*F*D,j=Z-Math.cos(pt)*F*D,nt=et*Math.sqrt(1-ot*ot);for(let gt=0;gt<nt;gt+=.1)U.push([V+Math.cos(pt)*gt,j+Math.sin(pt)*gt]);let X=Math.atan2(-H*Math.cos(pt),H*Math.sin(pt)),tt=Lc(H*(this.a-H*.5-X));tt<lt*.9&&(tt+=lt);let ht=0;for(let[gt,vt]of U)Math.hypot(gt-h,vt-l)>d+.5&&(ht=Math.max(ht,i+.05-s.still(gt,vt)));let N=ft*D+nt+tt*d*.8+ht*60;N<g&&(g=N,x={pts:U,join:X,turn:tt,d:H,bad:ht})}if(!x||x.bad>.3)return null;let m=x.pts.map(([D,F])=>[D,Math.max(s.height(D,F),s.groundHeight(D,F))+r,F]);m[0]=t.slice();let{join:f,turn:v,d:M}=x,y=this.at(this.hub+r),_=y.y+y.r+r+.05,w=m.at(-1)[1];for(let D=0;D<=1;D+=.012){let F=f+M*v*D,H=(D<.3?D*D/.6:D-.15)/.85,W=q(w,_,H),[Z,et]=this.centre(W),ot=Math.max(this.radius(F,W,this.env)+r,q(d,0,B(0,.2,D)));m.push([Z+Math.cos(F)*ot,W,et+Math.sin(F)*ot])}let A=Math.cos(this.a),C=Math.sin(this.a),S=(D,F,H)=>{let W=this.at(D);m.push([W.x-C*F,W.y+H,W.z+A*F])},b=Math.max(1.15,i*3.2),E=M,T=this.hub+r+.5,I=(D,F=1)=>this.at(D).r+r*F;S(T-.1,-E*.05,I(T)),T+=Math.max(.35,i),S(T,0,I(T)),T+=i*.9;let L=.95+i*.9;for(let D=0;D<2;D++){let F=I(T);S(T,E*F*.8,F*.55),S(T,E*F,-.15);for(let H=0;H<=10;H++){let W=H/10*Math.PI;S(T+b/2-Math.cos(W)*b/2,E*(F+.02),-L-Math.sin(W)*b*.5+b*.35)}T+=b,S(T,E*I(T),-.15),S(T,E*I(T)*.8,I(T)*.55),S(T,0,I(T)),E=-E}let R=I(T),P=1+i*.5;return S(T,E*R*.8,R*.55),S(T,E*(R+.02),-.2),S(T+.02,E*(R+.02),-P*.6),S(T+.05,E*(R+.14),-P),S(T+.1,E*(R+.5),-P-.34),S(T+.18,E*(R+1.05),-P-.46),S(T+.3,E*(R+1.55),-P-.5),this.side=E,this.settle(m,i,[0,1,0],n,60)}down(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=this.terrain,o=n*An,h=Math.atan2(e[2],e[0]),l=-9,c=h;for(let _=0;_<32;_++){let w=_/32*lt,A=9;for(let S=.6;S<5;S+=.3)A=Math.min(A,r.still(t[0]+Math.cos(w)*S,t[2]+Math.sin(w)*S));let C=Math.min(A-n,1.2)*2+Math.cos(w-h)*.9+(s==null?0:Math.cos(w-s)*.8);C>l&&(l=C,c=w)}let u=Math.cos(c),d=Math.sin(c),p=1.5+n*1.4,x=t[0]+u*p,g=t[2]+d*p,m=r.height(x,g)+o,f=t[1]-m,v=f*.9,M=p*1.5,y=[];for(let _=0;_<=1;_+=.02){let w=_*_,A=w*_,C=2*A-3*w+1,S=A-2*w+_,b=3*w-2*A,E=A-w;y.push([C*t[0]+S*e[0]*v+b*x+E*u*M,C*t[1]+S*e[1]*v+b*m,C*t[2]+S*e[2]*v+b*g+E*d*M])}for(let _=.1;_<1.6;_+=.1)y.push([x+u*_,r.height(x+u*_,g+d*_)+o,g+d*_]);return this.settle(y,n,i,null,30)}lunge(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=[],o=s[0]-t[0],h=s[1]-t[1],l=s[2]-t[2],c=Math.hypot(o,h,l)||1,u=c*.8;for(let d=0;d<=1.001;d+=.05){let p=d*d,x=p*d,g=x-2*p+d,m=3*p-2*x,f=x-p;r.push([t[0]+m*o+g*e[0]*u+f*o/c*u,t[1]+m*h+g*e[1]*u+f*h/c*u*.6,t[2]+m*l+g*e[2]*u+f*l/c*u])}return this.settle(r,n,i,null,8,2)}};function vf(a,t){let e=[...a.trees,...a.solids],i=[],n=[];for(let s of a.trees){if(Math.hypot(s.x,s.z)>Le-12||s.r>1.3||Me(s.x,s.z)<7||Gi(s.x,s.z)<2.5)continue;let r=9;for(let l of e){let c=Math.hypot(l.x-s.x,l.z-s.z);c>.01&&(r=Math.min(r,c-l.r-s.r*1.4))}if(r<1.9)continue;let o=0,h=-9;for(let l=0;l<48;l++){let c=l/48*lt,u=9;for(let d=1.5;d<=8.5;d+=.4)for(let p of e)Math.hypot(p.x-s.x,p.z-s.z)>.01&&(u=Math.min(u,Math.hypot(p.x-s.x-Math.cos(c)*d,p.z-s.z-Math.sin(c)*d)-p.r));u>h&&(h=u,o=c)}h<1.7||n.push({o:s,way:o,d:Math.hypot(s.x+9,s.z-5)-Math.min(h,3)*2})}n.sort((s,r)=>s.d-r.d);for(let s of n)i.length<3&&i.every(r=>Math.hypot(r.x-s.o.x,r.z-s.o.z)>17)&&i.push(new Fc(a,s.o,t[s.o.kind],s.way));return i}var yf=a=>Ss(a.spine.map(t=>({...t})),12,.5,.035);async function _f(a,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new Zr,r=0,o=i.length+n.length+2,h=x=>(t(++r/o),x),l=[...i,...n].map(x=>s.loadAsync(`${a}${x}.webp`).then(g=>{/^(fern|rock|log|stump)_/.test(x)&&(g.flipY=!1),g.wrapS=g.wrapT=Hi,g.anisotropy=4,i.includes(x)&&(g.colorSpace=He),e[x]=h(g)})),c=(x,g)=>fetch(a+x).then(m=>{if(!m.ok)throw new Error(`${x}: ${m.status}`);return m[g]()}).then(h),[u,d]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...l]),p={};for(let[x,g]of Object.entries(u)){let m=new Ot,f=new Int16Array(d,g.p,g.n*3),v=new Float32Array(g.n*3);for(let M=0;M<v.length;M++)v[M]=f[M]/32767*g.size;m.setAttribute("position",new ie(v,3)),m.setAttribute("normal",new ie(Float32Array.from(new Int8Array(d,g.q,g.n*3),M=>M/127),3)),m.setAttribute("uv",new ie(new Uint16Array(d,g.u,g.n*2),2,!0)),m.setIndex(new ie(new Uint16Array(d,g.i,g.tris*3),1)),m.userData=g,p[x]=m}return{tex:e,props:p}}var Nc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,r=0,o=0,h=1){if(this.open&&Ic(t,i)<0)return;let l=new Gt,c=new xi().setFromAxisAngle(new G(Math.cos(o),0,Math.sin(o)),r);c.multiply(new xi().setFromAxisAngle(new G(0,1,0),s)),l.compose(new G(t,e,i),c,new G(n,n*h,n)),this.items.push({x:t,z:i,m:l})}build(t){if(!this.items.length)return this;let e=this.mesh=new Je(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let r=(this.reach*i)**2,o=0,h=this.mesh.instanceMatrix.array;for(let l=0;l<this.items.length;l++){let c=this.items[l];if((c.x-t)**2+(c.z-e)**2>r||n<1&&!this.keep&&l*.618034%1>n)continue;let u=c.x-s.x,d=c.z-s.z,p=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-p||u*s.rx+d*s.rz<-p||u*s.fx+d*s.fz<-p||c.m.toArray(h,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function Rh(a,t,e,{length:i,width:n,rise:s,droop:r,stem:o}){let h=[],l=[],c=[],u=a%2,d=a<2?1:0,p=5;for(let g=0;g<t;g++){let m=g*2.39996+e.range(-.3,.3),f=g/t,v=s*(1.15-f*.55)*e.range(.8,1.15),M=i*e.range(.72,1.1),y=n*M,_=o*(.45+f*.8),w=Math.cos(m),A=Math.sin(m),C=e.range(-.35,.35),S=h.length/3,b=.02,E=0,T=1.35-f*.3;for(let L=0;L<5;L++)b+=Math.cos(T)*_/5,E+=Math.sin(T)*v/4,T-=.1;for(let[L,R]of[[0,.035],[1,.022]])for(let P of[-1,1]){let D=b*L,F=E*L*(1+.25*Math.sin(L*3));h.push(w*D-A*P*R,F,A*D+w*P*R),l.push((u+.5+P*.008)/2,(d+.12+L*.05)/2)}c.push(S,S+1,S+2,S+1,S+3,S+2);let I=h.length/3;T=.5-f*.5;for(let L=0;L<=p;L++){let R=L/p;for(let P=-1;P<=1;P++){let D=P*y/2,F=Math.abs(P)*y*.13+P*C*y*.3+(P?Math.sin(R*9+g)*y*.03:0);h.push(w*b-A*D,E+F,A*b+w*D),l.push((u+.5+P*.49)/2,(d+.008+R*.984)/2)}b+=Math.cos(T)*M/p,E+=Math.sin(T)*M/p,T-=r/p*(1+R)}for(let L=0;L<p;L++)for(let R=0;R<2;R++){let P=I+L*3+R;c.push(P,P+3,P+1,P+1,P+3,P+4)}}let x=new Ot;return x.setAttribute("position",new Et(h,3)),x.setAttribute("uv",new Et(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function kc(a){let t=Pe(a),e=4+Math.floor(t()*3),i=t()*lt,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],r=[],o=[],h=[];s.forEach((c,u)=>{let d=Math.exp(-Math.max(0,c)/1.5),p=It(c*.12,a)*1.1*B(1,14,c),x=It(c*.12,a+40)*1.1*B(1,14,c);for(let g=0;g<=n;g++){let m=g/n*lt,f=Math.pow(.5+.5*Math.cos(m*e+i+Math.sin(m)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+It(Math.cos(m)*1.6+a,Math.sin(m)*1.6+c*.35)*.13)+d*(.12+f*.75);if(r.push(Math.cos(m)*v+p,c,Math.sin(m)*v+x),o.push(g/n*3,c/2.4),u<s.length-1&&g<n){let M=u*(n+1)+g;h.push(M,M+n+1,M+1,M+1,M+n+1,M+n+2)}}});let l=new Ot;return l.setAttribute("position",new Et(r,3)),l.setAttribute("uv",new Et(o,2)),l.setIndex(h),l.computeVertexNormals(),l}function Mf(a,t,e,i){let n=Pe(i),s=[];for(let r=0;r<a;r++){let o=n()*lt,h=new $e(t,t,1,2),l=h.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,-Math.abs(l.getY(c))*.25);h.translate(0,t*.45,0),h.rotateX(n.range(.9,1.75)),h.rotateY(o+Math.PI/2),h.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(h)}return Tn(s)}var Mr=34;function N1(a){let t=Pe(3),e=[],i=[],n=[],s=[];for(let d=0;d<7;d++){let p=d/7*lt+t()*.8,x=t()*.13,g=t.range(.6,1.1),m=t.range(.022,.038),f=t.range(.2,.62),v=Math.cos(p),M=Math.sin(p),y=e.length/3;for(let _=0;_<=3;_++)for(let w of _<3?[-1,1]:[0]){let A=_/3,C=x+f*A*A*g,S=m*(1-A*.55)*w;e.push(v*C-M*S,g*A*(1-f*A*.25),M*C+v*S),i.push(d/7,A),n.push(v*.5,.85,M*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let r=new gs;r.setAttribute("position",new Et(e,3)),r.setAttribute("normal",new Et(n,3)),r.setAttribute("uv",new Et(i,2)),r.setIndex(s);let o=7200,h=new Float32Array(o*4);for(let d=0;d<o;d++)h[d*4]=d*.7548776662%1*Mr,h[d*4+1]=d*.569840291%1*Mr,h[d*4+2]=t()*lt,h[d*4+3]=t.range(.55,1.15);r.setAttribute("aSeed",new ci(h,4)),r.instanceCount=o;let l={value:new ne},c=le(new on({side:de}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:l},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${Mr}.) - ${Mr/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${Mr/2}., ${Mr/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(r,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:l,max:o},u}var Ch=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=Pe(21),r=e,o=(T,I)=>r.groundHeight(T,I),h=(...T)=>{let I=new Nc(...T);return this.sets.push(I),I},l=(T,I,L)=>r.trees.every(R=>Math.hypot(R.x-T,R.z-I)>R.r+L)&&r.rocks.every(R=>Math.hypot(R.x-T,R.z-I)>R.r*.8+L*.4),c=le(new oe({map:i.fern_d,normalMap:i.fern_n,side:de,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(T=>h(n[`fern${T}`],c,33));for(let T of u)T.open=!0;let d=le(new oe({map:i.leaves_d,normalMap:i.leaves_n,side:de,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[Rh(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),Rh(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),Rh(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),Rh(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(T=>h(T,d,34));for(let T of x)T.open=!0;for(let T of r.cover){for(let I=0;I<17;I++){let L=I*2.4,R=Math.sqrt(I/17)*T.r,P=T.x+Math.cos(L)*R,D=T.z+Math.sin(L)*R;u[I%2].add(P,o(P,D)-.05,D,s.range(4,5.6),s()*lt,s()*.12,s()*lt,1.35)}for(let I=0;I<4;I++){let L=s()*lt,R=T.x+Math.cos(L)*T.r*.9,P=T.z+Math.sin(L)*T.r*.9;x[3].add(R,o(R,P)-.04,P,s.range(.9,1.25),s()*lt)}}for(let T=0;T<2600;T++){let I=s()*lt,L=T<620,R=Math.sqrt(s())*(Le+11),P=1.7+Math.pow(s(),1.4)*9,D=Math.cos(I)*R,F=Math.sin(I)*R;if(L){let ot=s()*4|0,pt=s.range(-1,1);D=ot<2?pt*(me.x+4):(ot===2?1:-1)*(me.x+P),F=ot<2?(ot?1:-1)*(me.z+P):pt*(me.z+4)}let H=Ti(D,F),W=Yn(D*.1+11,F*.1,2);if(H<1.5||Es(D,F)<.35||!l(D,F,.35)||!L&&W<.02&&s()>.1)continue;let Z=s(),et=H<3?.62:1;if(Z<.42)u[s()*4|0].add(D,o(D,F)-.04,F,s.range(1.9,4)*et,s()*lt,s()*.2,s()*lt);else{let ot=Z<.62?0:Z<.74?1:Z<.9?2:3;x[ot].add(D,o(D,F)-.04,F,s.range(.6,1.2)*et,s()*lt,s()*.15,s()*lt)}}for(let T=0;T<90;T++){let I=s.range(-me.x,me.x),L=s.range(-me.z,me.z);Ti(I,L)>-.8||Es(I,L)<.3||(T%3?u[2+T%2].add(I,o(I,L)-.03,L,s.range(.7,1.35),s()*lt,0,0,.8):x[2].add(I,o(I,L)-.02,L,s.range(.22,.4),s()*lt))}let g=le(new on({map:i.litter,side:de,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b, e = b * (1. - smoothstep(.3, .7, t.b)); vec3 m = vec3(d.x * b * .22, e * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); m.y -= max(0., r.y - .012) * smoothstep(.02, .24, t.b); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:g,shapes:[]};for(let T=0;T<4;T++){let I=new $e(1,1,3,3),L=I.attributes.position,R=I.attributes.uv;I.rotateX(-Math.PI/2);for(let D=0;D<L.count;D++){let F=L.getX(D),H=L.getZ(D);L.setY(D,(F*F*1.1+H*H*.5)*(T%2?.75:.35)+.02),R.setXY(D,(R.getX(D)+T%2)/2,(R.getY(D)+(T>>1))/2)}I.computeVertexNormals(),this.litter.shapes.push(I);let P=h(I,g,24,!1);for(let D=0;D<1e3;D++){let F=D<200,H=F?s.range(-me.x-2,me.x+2):s.range(-Le,Le),W=F?s.range(-me.z-2,me.z+2):s.range(-Le,Le);Es(H,W)<.3||P.add(H,r.height(H,W)+.015,W,s.range(.24,.6),s()*lt,s()*.3,s()*lt)}}let m=le(new oe({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".02","1.6")}),f=[0,1,2,3,4].map(T=>h(n[`rock${T}`],m,44));for(let T of r.rocks){let I=n[`rock${T.kind}`].userData,L=T.r/((I.hi[0]-I.lo[0]+I.hi[2]-I.lo[2])/4);f[T.kind].add(T.x,o(T.x,T.z)-I.lo[1]*L*.55-(T.r<.6?T.r*.45:0),T.z,L,T.turn),f[T.kind].items.at(-1).low=T.low}let v=T=>le(new oe({map:i[`${T}_d`],normalMap:i[`${T}_n`],roughness:.9}),{tag:T,cut:!0,uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".1")}),M=h(n.log,v("log"),46),y=h(n.stump,v("stump"),46);for(let T of r.logs){let I=(T.stump?n.stump:n.log).userData,L=T.stump?2.6/Math.max(I.hi[0]-I.lo[0],.1):T.scale;(T.stump?y:M).add(T.x,o(T.x,T.z)-I.lo[1]*L-.12,T.z,L,T.turn)}let _=xr(i),w=[kc(4),kc(9),kc(15)],A=w.map(T=>h(T,_,60));r.perches=vf(r,w);let C=le(new oe({map:i.leafbranch,side:de,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),S=h(Mf(34,5.4,9,8),C,60,!1),b=h(Mf(5,2.6,1.6,31),C,44);for(let T of r.trees)if(A[T.kind].add(T.x,o(T.x,T.z),T.z,T.r,T.turn,0,0,T.tall/Math.max(.8,T.r*.8)),A[T.kind].keep=!0,S.add(T.x,17+s()*3,T.z,s.range(.9,1.3),s()*lt),s()<.5){let I=[T.x+s.range(-.4,.4),s.range(2.5,6),T.z+s.range(-.4,.4),s.range(.7,1.1),s()*lt];r.perches.some(L=>L.o===T)||b.add(...I)}r.solidify([M,y,...f,...A].flatMap(T=>T.items.map(I=>({geometry:T.geometry,matrix:I.m,low:I.low}))));for(let T of r.perches){let I=new Qt(yf(T),xr(i,".2",!0,"vine"));I.castShadow=I.receiveShadow=!0,t.add(I);let L=T.at(8),R=T.at(7.3);b.add(L.x,L.y-.1,L.z,.62,T.a),b.add(R.x,R.y+.1,R.z,.42,T.a+2),b.keep=!0}this.crown=S,[M,y,S,...f].forEach(T=>{T.keep=!0});let E=[];if(r.trees.forEach((T,I)=>{let L=r.trees[I+1];if(!L||I>46)return;let R=Math.hypot(T.x-L.x,T.z-L.z);if(R>24||R<4)return;let P=[],D=s.range(8,13),F=s.range(8,13),H=s.range(2,4.4);if(!(Ti((T.x+L.x)/2,(T.z+L.z)/2)<0)){for(let W=0;W<=22;W++){let Z=W/22;P.push({x:T.x+(L.x-T.x)*Z+It(Z*5,I)*.5,z:T.z+(L.z-T.z)*Z+It(Z*5,I+9)*.5,y:D+(F-D)*Z-Math.sin(Z*Math.PI)*H,r:.1+.05*It(Z*6,I)})}E.push(Ss(P,5,.8))}}),E.length){let T=new Qt(Tn(E),xr(i,".2",!0,"vine"));T.castShadow=!0,t.add(T)}this.grass=N1(i),t.add(this.grass),this.sets.forEach(T=>T.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let r=n.matrixWorld.elements,o=Math.hypot(r[8],r[10]),h=Math.tan(n.fov*Math.PI/360),l=o<.6,c=Math.atan(h*n.aspect*(1+h*1.2)),u=Math.atan2(-r[8],-r[10]);if(!s&&Math.hypot(r[12]-this.cx,r[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(qt(u-this.yaw))<.1&&l===this.steep)return;this.x=t,this.z=e,this.cx=r[12],this.cz=r[14],this.yaw=u,this.steep=l;let d=y=>[Math.sin(y),Math.cos(y)],[p,x]=l?[0,0]:d(u+Math.PI/2-c),[g,m]=l?[0,0]:d(u-Math.PI/2+c),[f,v]=l?[0,0]:d(u),M={x:r[12],z:r[14],lx:p,lz:x,rx:g,rz:m,fx:f,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,M)}};var bi=a=>new $t(a),ua={clear:{sun:bi(16770996),power:5.4,dir:[-.42,1,.34],sky:bi(12179124),earth:bi(4867110),fill:2.3,env:.62,haze:bi(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:bi(14477542),power:2.5,dir:[-.3,1,.3],sky:bi(11979720),earth:bi(4014128),fill:3.2,env:.95,haze:bi(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:bi(16756848),power:5.2,dir:[.86,1,.5],sky:bi(10726344),earth:bi(4865072),fill:2.15,env:.5,haze:bi(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:bi(16767396),power:4.3,dir:[-.74,1,-.3],sky:bi(12833743),earth:bi(4670768),fill:2.35,env:.6,haze:bi(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},jn=["clear","rain","dusk","mist"],B1=62,O1=26,Bc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${En}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function bf(a,t){let e=new gs,i=Pe(t),n=new Float32Array(a*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<a;s++)n[s*4+3]=(s+.5)/a;return e.setAttribute("position",new Et([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new ci(n,4)),e}var Ih=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...ua.clear,dir:[...ua.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=ua.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:te.uTime,uHeight:te.uHeight,uRain:te.uRain,uSoak:te.uSoak,uAt:{value:new G},uBox:{value:26},uTint:{value:new $t(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Qt(bf(1500,31),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:de,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${Bc}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y);
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }"})),6),this.splashes=s(new Qt(bf(460,47),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:de,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${Bc}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let r=46,o=Pe(77),h=new Float32Array(r*3).map(()=>o()),l=new Ot;l.setAttribute("position",new ie(h,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new Zi(l,new Ce({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:Ji,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${Bc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return jn[this.i]}open(t){this.i=(t%jn.length+jn.length)%jn.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=ua[jn[t]],s=ua[jn[e]],r=this.now;for(let o in n){let h=n[o];if(h.isColor)r[o].lerpColors(h,s[o],i);else if(o==="dir")for(let l=0;l<3;l++)r.dir[l]=q(h[l],s.dir[l],i);else r[o]=q(h,s[o],i)}r.rain=n.rain?1-B(0,.55,i)*(1-s.rain):s.rain*B(.35,1,i)}update(t,e,i){this.t+=t;let n=Q((this.t-B1)/O1);this.blend(this.i,(this.i+1)%jn.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%jn.length,this.t=0),this.wet=this.now.rain>this.wet?bt(this.wet,this.now.rain,.22,t):bt(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=te;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),la.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=B(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var $n=(a,t,e,i=e)=>(n,s,r)=>{let o=t[0]-a[0],h=t[1]-a[1],l=t[2]-a[2],c=Q(((n-a[0])*o+(s-a[1])*h+(r-a[2])*l)/(o*o+h*h+l*l));return Math.hypot(n-a[0]-o*c,s-a[1]-h*c,r-a[2]-l*c)-q(e,i,c)},Ue=(a,t,e=0)=>(i,n,s)=>{n-=a[1],s-=a[2];let r=Math.cos(e),o=Math.sin(e),h=r*n-o*s,l=o*n+r*s;i-=a[0];let c=Math.hypot(i/t[0],h/t[1],l/t[2]),u=Math.hypot(i/t[0]**2,h/t[1]**2,l/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Se=(a,t,e)=>{let i=Q(.5+.5*(t-a)/e);return q(t,a,i)-e*i*(1-i)},en=a=>[a(1),a(-1)],ki=(a,t,e)=>[q(a[0],t[0],e),q(a[1],t[1],e),q(a[2],t[2],e)];function Lh(...a){let t=qc(...a),e;do e=t.next();while(!e.done);return e.value}function*qc(a,t,e,i,n){let s=e.map((g,m)=>Math.ceil((i[m]-g)/n)+1),r=(g,m,f)=>(f*s[1]+m)*s[0]+g,o=new Float32Array(s[0]*s[1]*s[2]);for(let g=0;g<s[2];g++){yield;for(let m=0;m<s[1];m++)for(let f=0;f<s[0];f++)o[r(f,m,g)]=a(e[0]+f*n,e[1]+m*n,e[2]+g*n)}let h=new Int32Array(o.length).fill(-1),l=[],c=[],u=[],d=[];for(let g=0;g<s[2]-1;g++)for(let m=0;m<s[1]-1;m++)for(let f=0;f<s[0]-1;f++){!f&&!(m&7)&&(yield);let v=0,M=0,y=0,_=0,w=(T,I)=>{let L=o[r(f+T[0],m+T[1],g+T[2])],R=o[r(f+I[0],m+I[1],g+I[2])];if(L<0==R<0)return;let P=L/(L-R);v+=q(T[0],I[0],P),M+=q(T[1],I[1],P),y+=q(T[2],I[2],P),_++};for(let T=0;T<2;T++)for(let I=0;I<2;I++)w([0,T,I],[1,T,I]),w([T,0,I],[T,1,I]),w([T,I,0],[T,I,1]);if(!_)continue;let A=e[0]+(f+v/_)*n,C=e[1]+(m+M/_)*n,S=e[2]+(g+y/_)*n,b=n*.6;h[r(f,m,g)]=l.length/3,l.push(A,C,S),c.push(...t(A,C,S));let E=new G(a(A+b,C,S)-a(A-b,C,S),a(A,C+b,S)-a(A,C-b,S),a(A,C,S+b)-a(A,C,S-b)).normalize();u.push(E.x,E.y,E.z)}let p=(g,m,f,v,M)=>{g<0||m<0||f<0||v<0||(M?d.push(g,f,m,g,v,f):d.push(g,m,f,g,f,v))};for(let g=1;g<s[2]-1;g++)for(let m=1;m<s[1]-1;m++)for(let f=1;f<s[0]-1;f++){let v=o[r(f,m,g)]<0;v!==o[r(f+1,m,g)]<0&&p(h[r(f,m-1,g-1)],h[r(f,m,g-1)],h[r(f,m,g)],h[r(f,m-1,g)],!v),v!==o[r(f,m+1,g)]<0&&p(h[r(f-1,m,g-1)],h[r(f-1,m,g)],h[r(f,m,g)],h[r(f,m,g-1)],!v),v!==o[r(f,m,g+1)]<0&&p(h[r(f-1,m-1,g)],h[r(f,m-1,g)],h[r(f,m,g)],h[r(f-1,m,g)],!v)}let x=new Ot;return x.setAttribute("position",new Et(l,3)),x.setAttribute("normal",new Et(u,3)),x.setAttribute("color",new Et(c,3)),x.setIndex(d),x}var wr=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:r,layers:o=0}={}){let h=t.attributes.position,l=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:h.count},(d,p)=>p);for(let d of[].concat(e))for(let p=0;p<=o;p++){let x=this.p.length/3,g=o?p/o:0;for(let v=0;v<h.count;v++){let M=h.getX(v),y=h.getY(v),_=h.getZ(v),w=l.getX(v),A=l.getY(v),C=l.getZ(v),S=r&&p?r(M,y,_)*g:0;this.p.push(M+w*S,y+(A-.25*g)*S,_+(C-.9*g)*S),this.n.push(w,A,C),this.c.push(...n?n(M,y,_,w,A,C):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,g);let b=s?.(M,y,_);b?(this.b.push(b[0],b[1],0,0),this.w.push(1-b[2],b[2],0,0)):(this.b.push(d,0,0,0),this.w.push(1,0,0,0))}let m=p?p%(o>6?3:2)?2:1:0,f=this.i[m];if(p&&r)for(let v=0;v<u.length;v+=3)r(h.getX(u[v]),h.getY(u[v]),h.getZ(u[v]))>.002&&f.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)f.push(x+v)}return this}done(){let t=new Ot,e=(r,o)=>new Et(r,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new ds(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(r=>r.length);return t.userData.coats=[i,i+n,i+n+s],t}};function wi(a,t,e=1,i=9){let n=[],s=[],r=[],o=i>8?10:4,h=p=>{let x=Q(p)*(t.length-1),g=Math.min(t.length-2,x|0),m=x-g;return q(t[g],t[g+1],m*m*(3-2*m))},l=(p,x,g)=>{for(let m=0;m<=i;m++){let f=m/i*lt;n.push(Math.cos(f)*x,Math.sin(f)*x*e,p),s.push(Math.cos(f),Math.sin(f)/e,g)}};for(let p of[1,.7,.35])l(-t[0]*p*.95,t[0]*Math.sqrt(1-(p*.98)**2),-p*1.6);for(let p=0;p<=o;p++)l(a*p/o,h(p/o),(h(p/o-.05)-h(p/o+.05))/(a*.1));let c=t[t.length-1];for(let p of[.35,.7,1])l(a+c*p*.95,c*Math.sqrt(1-(p*.98)**2),p*1.6);let u=o+7;for(let p=0;p<u-1;p++)for(let x=0;x<i;x++){let g=p*(i+1)+x,m=g+i+1;r.push(g,g+1,m,g+1,m+1,m)}let d=new Ot;return d.setAttribute("position",new Et(n,3)),d.setAttribute("normal",new Et(s,3)),d.setIndex(r),d.normalizeNormals(),d}function Sr(a,t,e,i){let n=[];for(let[s,r,o=0]of a){let h=wi(r,[t*1.15,t,t*.8,t*i],.8,6);h.rotateX(.05),h.rotateY(s),h.translate(Math.sin(s)*o,0,o),n.push(h)}if(e){let s=[],r=[],o=[];for(let l=0;l<a.length-1;l++){let[c,u]=a[l],[d,p]=a[l+1],x=s.length/3,g=(c+d)/2,m=Math.min(u,p)*e*.82;for(let f of[.002,-.002])for(let[v,M]of[[0,0],[c,u*e],[g,m],[d,p*e]])s.push(Math.sin(v)*M,f,Math.cos(v)*M),r.push(0,Math.sign(f),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let h=new Ot;h.setAttribute("position",new Et(s,3)),h.setAttribute("normal",new Et(r,3)),h.setIndex(o),n.push(h)}return n}function Uh(a,t,e,i,n){let s=new Ki(a,18,14),r=s.attributes.normal,o=new Float32Array(r.count*3);for(let h=0;h<r.count;h++)o[h*3]=r.getX(h)*e*.5+.5,o[h*3+1]=r.getY(h)*.5+.5,o[h*3+2]=r.getZ(h)*.5+.5;return s.setAttribute("color",new ie(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var Ef=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,da={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:Ef},Tf=.275,Af=.28,Rf=.145,Cf=.115,If=.13;function H1(){let a=new wr,t=Ue([0,-.004,.05],[.118,.092,.165],-.05),e=Ue([0,-.008,.22],[.142,.1,.155]),i=Ue([0,.018,.345],[.132,.07,.135],.1),n=Ue([0,.012,.438],[.078,.046,.066],.16),s=Ue([0,-.022,.36],[.118,.046,.125]),r=en(M=>Ue([M*.086,.068,.342],[.0505,.0465,.053])),o=en(M=>Ue([M*.07,-.005,-.03],[.062,.06,.085])),h=(M,y,_)=>{let w=Se(t(M,y,_),e(M,y,_),.09);w=Se(w,i(M,y,_),.06),w=Se(w,n(M,y,_),.05),w=Se(w,s(M,y,_),.035);for(let C of r)w=Se(w,C(M,y,_),.022);for(let C of o)w=Se(w,C(M,y,_),.04);let A=Math.abs(M);return w-=.0055*Math.exp(-(((A-.098-.02*Math.sin(_*9))/.011)**2))*B(.02,.05,y)*B(-.06,0,_)*B(.3,.26,_),w+=.006*Math.exp(-(((y+.006-.02*B(.42,.27,_))/.006)**2))*B(.24,.29,_),w-=.004*Math.exp(-(((Math.hypot(A-.132,y-.016,_-.262)-.02)/.006)**2)),w+It(M*34,_*34+y*20)*.0016},l=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],d=[.62,.52,.32],p=[.36,.1,.016],x=(M,y,_)=>{let w=Math.abs(M),A=It(M*30+7,_*30+y*22),C=.098+.02*Math.sin(_*9),S=ki(l,c,Q(.35+A*.45+It(M*9,_*9)*.4));S=ki(S,p,B(C-.004,C+.018,w)*B(.3,.26,_)*B(.085,.06,y)),S=ki(S,[.72,.4,.09],Math.exp(-(((w-C)/.01)**2))*B(.02,.045,y)*B(-.06,0,_)*B(.3,.27,_));let b=B(0,-.045,y+A*.012);S=ki(S,d,b),S=ki(S,[.3,.16,.06],b*B(.25,.5,It(M*26,_*26))*.5);let E=-.006+.02*B(.42,.27,_),T=Math.exp(-(((y-E-.036+.05*B(.32,.2,_))/.02)**2))*B(.17,.21,_)*B(.47,.44,_)*B(.06,.085,w+B(.38,.45,_)*.05);return S=ki(S,u,T*.92),S=ki(S,[.74,.6,.33],Math.exp(-(((y-E-.011)/.008)**2))*B(.2,.25,_)),S=ki(S,u,Math.exp(-(((y-E)/.0045)**2))*B(.25,.3,_)),Math.hypot(w-.132,y-.016,_-.262)<.019&&(S=[.33,.13,.035]),Math.hypot(w-.03,y-.042,_-.478)<.009&&(S=[.015,.006,.003]),S};a.add(Lh(h,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(M,y,_)=>{let w=B(0,-.05,y)*B(.16,.25,_)*B(.46,.38,_)*B(.13,.06,Math.abs(M));return w>.01?[0,1,w]:null}}),en(M=>a.add(Uh(.0405,[.0985,.0735,.354],M,1.02,.22),2,1));let g=(M,y,_,w,A)=>ki(ki(l,c,.5+.5*It(_*30,M*40)),d,B(-.1,-.75,A)),m=()=>[.6,.3,.07],f=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];a.add(wi(Tf,[.056,.072,.066,.034],.9,12),[3,10],2,{color:g}),a.add(wi(Af,[.032,.05,.043,.021],.92,11),[4,11],2,{color:g}),a.add(wi(Rf,[.021,.0185,.017],.85),[5,12],2,{color:g});for(let M of Sr(f,.0082,.74,1.15))a.add(M,[6,13],3,{color:m});a.add(wi(Cf,[.036,.038,.025],1,10),[7,14],2,{color:g}),a.add(wi(If,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:g});for(let M of Sr(v,.0085,0,1.3))a.add(M,[9,16],3,{color:m});return a.done()}var V1=()=>le(new oe({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...da,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),Hc=.115,Vc=.125,Gc=.085,Wc=.1,wf={chest:[0,.185,-.02],head:[0,.2,.2]};function G1(){let a=new wr,t=Ue([0,.185,-.19],[.128,.137,.205],.05),e=Ue([0,.172,.06],[.1,.108,.19],-.05),i=$n([0,.185,.12],[0,.2,.26],.085,.07),n=Ue([0,.206,.285],[.073,.07,.11],.12),s=$n([0,.194,.33],[0,.172,.452],.05,.0225),r=en(f=>Ue([f*.034,.172,.345],[.036,.034,.06])),o=en(f=>Ue([f*.045,.232,.305],[.024,.02,.035])),h=Ue([0,.215,-.09],[.095,.098,.2]),l=(f,v,M)=>{let y=Se(t(f,v,M),e(f,v,M),.1);y=Se(y,h(f,v,M),.06),y=Se(y,i(f,v,M),.05),y=Se(y,n(f,v,M),.04),y=Se(y,s(f,v,M),.035);for(let _ of r)y=Se(y,_(f,v,M),.02);for(let _ of o)y=Se(y,_(f,v,M),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*B(.36,.4,M),y+It(f*30,M*24+v*26)*.0022},c=(f,v,M,y)=>{let _=It(f*34,M*22+v*30),w=B(.08,0,Math.abs(f))*B(.24,.3,v);return ki(ki([.27,.148,.068],[.12,.06,.027],Q(w*.75+.22+_*.3)),[.52,.42,.3],y)},u=(f,v,M)=>M>.462&&v>.158?[.85,.34,.29]:M>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(f)-.052,v-.222,M-.33)<.021?[.03,.014,.008]:c(f,v,M,Math.max(B(.13,.075,v),B(.17,.15,v)*B(.28,.34,M))),d=(f,v,M)=>M>.452?0:q(.031,.0075,B(.13,.37,M))*(1-.3*B(.12,.07,v))*(Math.hypot(Math.abs(f)-.054,v-.222,M-.332)<.025?0:1),p=(f,v,M)=>M<.1?[0,1,B(-.14,.06,M)]:[1,2,B(.12,.25,M)];a.add(Lh(l,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:p,fur:d,layers:9}),en(f=>a.add(Uh(.0225,[.0545,.224,.332],f,1.15,.2),2,1)),en(f=>{let v=[],M=[],y=[],_=[];for(let S of[1,-1]){let b=v.length/3;for(let E=0;E<=8;E++)for(let T=0;T<14;T++){let I=E/8,L=T/14*lt,R=Math.cos(L)*I*.043,P=Math.sin(L)*I*.053+.042,D=.03*I*I*(1+.3*Math.cos(L));if(v.push(R,P,D+S*.0015),M.push(-Math.cos(L)*I*.9*S,-Math.sin(L)*I*.9*S,S),_.push(...ki([.4,.165,.125],[.17,.082,.05],(S<0?.75:0)+.25*B(.75,1,I))),E<8){let F=b+E*14+T,H=b+E*14+(T+1)%14;S>0?y.push(F,F+14,H,H,F+14,H+14):y.push(F,H,F+14,H,H+14,F+14)}}}let C=new Ot;C.setAttribute("position",new Et(v,3)),C.setAttribute("normal",new Et(M,3)),C.setAttribute("color",new Et(_,3)),C.setIndex(y),C.normalizeNormals(),C.rotateX(-.32),C.rotateZ(-f*.42),C.rotateY(f*.72),C.translate(f*.046,.245,.232),a.add(C,3,2)}),en(f=>{for(let v=0;v<9;v++){let M=v%3,y=.1+.05*(v*7%5)/4,_=.55+v%4*.24,w=(M-1)*.3,A=[],C=[],S=[];for(let E=0;E<=6;E++){let T=E/6,I=y*T,L=f*(.022+Math.sin(_)*I),R=.176+M*.008+Math.sin(w)*I-T*T*.022,P=.43-M*.008-v*.002+Math.cos(_)*I*.5-T*T*.03,D=q(.0014,4e-4,T);if(A.push(L,R+D,P,L,R-D,P),C.push(0,1,0,0,1,0),E<6){let F=E*2;S.push(F,F+1,F+2,F+1,F+3,F+2,F,F+2,F+1,F+1,F+2,F+3)}}let b=new Ot;b.setAttribute("position",new Et(A,3)),b.setAttribute("normal",new Et(C,3)),b.setIndex(S),a.add(b,2,3,{color:()=>[.5,.44,.36]})}});let x=(f,v,M,y,_)=>c(f+.3,.19,M,B(-.1,-.8,_)*.6),g=(f,v)=>(M,y,_)=>v*B(f*1.12,f*.55,_),m=()=>[.47,.215,.165];a.add(wi(Hc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:g(Hc*1.4,.022),layers:6}),a.add(wi(Vc,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:g(Vc,.011),layers:4}),a.add(wi(Gc,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:g(Gc*1.4,.016),layers:5}),a.add(wi(Wc,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:g(Wc,.009),layers:4}),a.add(wi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:m});for(let f of Sr([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))f.translate(0,-.001,.066),a.add(f,[6,12],2,{color:m});a.add(wi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:m});for(let f of Sr([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))f.translate(0,-.001,.02),a.add(f,[9,15],2,{color:m});return a.done()}var W1=()=>le(new oe({vertexColors:!0,roughness:.8}),{tag:"rat",...da,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),q1=()=>le(new oe({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:Ef.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),Oc={},Rs=()=>new G,Wi=Rs(),br=Rs(),As=Rs(),Pf=new G(0,1,0),tn=Rs(),zf=Rs(),X1=a=>Oc[a]||(Oc[a]=a==="frog"?{g:H1(),m:V1(),bones:17}:{g:G1(),m:W1(),bones:16,tail:q1()}),Ph=class{constructor(t){let e=this.kit=X1(t);this.root=new Ae,this.bones=Array.from({length:e.bones},()=>{let r=new On;return r.matrixAutoUpdate=!1,this.root.add(r),r});let i=this.mesh=new fs(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new li(new G(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=r=>e.g.setDrawRange(0,n[r]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(r,o,h)=>{let l=i.matrixWorld.elements,c=Math.hypot(h.position.x-l[12],h.position.y-l[13],h.position.z-l[14])*Math.tan((h.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new ps(this.bones,this.bones.map(()=>new Gt)),i.bind(this.skeleton,new Gt)}lay(t,e,i,n=Pf){As.subVectors(i,e).normalize(),Wi.crossVectors(n,As),Wi.lengthSq()<1e-6&&Wi.set(1,0,0),Wi.normalize(),br.crossVectors(As,Wi),this.bones[t].matrix.makeBasis(Wi,br,As).setPosition(e)}reach(t,e,i,n,s,r,o=zf){tn.subVectors(i,e);let h=tn.length(),l=(n+s)*.995;h>l&&(i.copy(e).addScaledVector(tn,l/h),h=l),tn.normalize();let c=Q((n*n+h*h-s*s)/(2*n*h),-1,1),u=Wi.copy(r).addScaledVector(tn,-r.dot(tn)).normalize();o.copy(e).addScaledVector(tn,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},Sf={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},zh=class extends Ph{constructor(){super("frog"),this.m=new Gt,this.j=Array.from({length:6},Rs)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:r=0}){let o=t==null?0:B(0,.13,t)*(1-B(.62,.97,t)),h=t==null?0:B(.42,.75,t),l=t==null?0:B(0,.15,t)*(1-B(.9,1,t)),c=q(.47-e*.2,.08,o),u=q(.122-e*.03,.16,o),d=this.m.makeRotationX(-c);d.setPosition(0,u,-.17);let[p,x,g,m,f,v]=this.j,M=new Gt().makeRotationY(s);this.bones[0].matrix.copy(d).multiply(M),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let _=y>0?3:10,w=(C,S)=>{let b=Sf.sit[C],E=Sf.out[C];return S.set(y*q(b[0],E[0],o),q(b[1],E[1],o)-(o?0:u-.122),q(b[2],E[2],o))};p.set(y*.062,-.012,0).applyMatrix4(d);let A=(C,S,b,E)=>{w(S,C),C.x+=y*.062,C.y+=q(.122,u,o),C.z-=.17,tn.subVectors(C,b).normalize(),C.copy(b).addScaledVector(tn,E)};A(x,0,p,Tf),A(g,1,x,Af),o||(g.y=Math.max(g.y,.03)),A(m,2,g,Rf),o||(m.y=.014),A(f,3,m,.2),o||(f.y=.01),this.lay(_,p,x),this.lay(_+1,x,g),this.lay(_+2,g,m),this.lay(_+3,m,f),p.set(y*.098,-.045,.225).applyMatrix4(d),x.set(y*(.168+.01*r*y),.018,.125),g.set(p.x+y*.035,p.y-.075,p.z-.17),m.set(p.x+y*.03,p.y-.13,p.z+.16),g.lerp(m,h),x.lerp(g,l),v.set(y*.75,.1,-.8),this.reach(_+4,p,x,Cf,If,v),f.copy(x),f.x+=y*.03,f.z+=.1,l&&(tn.subVectors(x,zf).normalize(),f.lerp(g.copy(x).addScaledVector(tn,.1),l)),this.lay(_+6,x,f)}}},_r=22,Rn=7,Dh=class extends Ph{constructor(){super("rat"),this.j=Array.from({length:5},Rs),this.hip=new Gt,this.chest=new Gt,this.head=new Gt,this.t=new Gt,this.e=new Ii;let t=new Ot,e=[],i=[];for(let n=0;n<_r;n++)for(let s=0;s<=Rn;s++)if(i.push(s/Rn,n/(_r-1)),n<_r-1&&s<Rn){let r=n*(Rn+1)+s,o=r+Rn+1;e.push(r,o,r+1,r+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new ie(new Float32Array(_r*(Rn+1)*3),3));t.setAttribute("aRing",new Et(i,2)),t.setIndex(e),this.tail=new Qt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,r){return t.makeRotationFromEuler(this.e.set(n,s,r,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:r,lookY:o,sniff:h,turn:l,breath:c}){let u=Math.sin(e)*n,d=this.t.identity().clone(),p=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,d.makeTranslation(0,p-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,wf.chest,-s*.42-u*.3+c,l*.5,0),this.about(this.head,this.chest,wf.head,s*.72+u*.16+h+r*.4,o+l*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,g,m,f,v]=this.j,M=C=>{let S=(C/lt%1+1)%1;return S<.5?[q(.095,-.095,S*2),0,0]:[q(-.095,.095,B(0,1,S*2-1)),Math.sin((S*2-1)*Math.PI)*q(.035,.06,n),1]};for(let C of[1,-1]){let S=C>0?4:10,b=C>0?0:1,E=M(e+q(b*Math.PI,b*.5,n)),T=M(e+q((1-b)*Math.PI,2.7+b*.8,n));x.set(C*.078,.165,-.2).applyMatrix4(this.hip),g.set(C*.088,.034+E[1]*i,-.235+E[0]*i+s*.05),E[2]&&(g.y+=.02*i),v.set(C*.25,.25,1),this.reach(S,x,g,Hc,Vc,v),m.set(g.x+C*.012,.009+E[1]*i*.9,g.z+.1),E[2]&&(m.y-=E[1]*i*.5),this.lay(S+2,g,m),x.set(C*.062,.15,.115).applyMatrix4(this.chest),g.set(C*.06,.022+T[1]*i,.155+T[0]*i),f.set(C*.035,x.y-.055,x.z+.105),g.lerp(f,B(.12,.5,s)),r>.01&&(f.set(C*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+C*.5),.425).applyMatrix4(this.head),g.lerp(f,r)),v.set(C*.3,-.1,-1),this.reach(S+3,x,g,Gc,Wc,v),m.set(g.x,g.y-.015-.04*s,g.z+.05*(1-r*.6)),T[2]&&(m.y-=.035*i),this.lay(S+5,g,m)}let y=this.tail.geometry.attributes.position,_=this.tail.geometry.attributes.normal,w=g.set(0,.15,-.375).applyMatrix4(this.hip),A=(C,S)=>S.set(w.x+(Math.sin(C*5.2-t*1.3-e*.35)*.09*C-l*.5*C*C),q(w.y,.022+.05*n*Math.sin(C*6-e),B(0,.34,C)),w.z-C*.74);for(let C=0;C<_r;C++){let S=C/(_r-1),b=q(.0215,.0045,S**.8);A(S,m),A(Math.min(1,S+.03),f),A(Math.max(0,S-.03),x),As.subVectors(f,x).normalize(),Wi.crossVectors(Pf,As).normalize(),br.crossVectors(As,Wi);for(let E=0;E<=Rn;E++){let T=E/Rn*lt,I=Math.cos(T),L=Math.sin(T),R=C*(Rn+1)+E;_.setXYZ(R,Wi.x*I+br.x*L,Wi.y*I+br.y*L,Wi.z*I+br.z*L),y.setXYZ(R,m.x+_.getX(R)*b,m.y+_.getY(R)*b,m.z+_.getZ(R)*b)}}y.needsUpdate=_.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var Ee=1.8,ma=9,ni=[2.24,1.18,.72,0,-.72,...Array.from({length:ma},(a,t)=>-.72-.275*(t+1))],Ke=ni.length,un=Ke-1,Yc=Ke,Df=Ke+12,ga=.22,Ge=[0,-.075,1.2],Y1=[[0,.245,-.05,.19,1.1,1.62],[0,.18,-.05,.11,1.62,2.24],[un,.24,-.22,-.04,1.1,1.5],[un,.165,-.19,-.02,1.5,2.18],[1,.3,-.26,.24,.72,1.18],[2,.42,-.3,.29,0,.72],[3,.45,-.3,.29,-.72,0]].map(([a,t,e,i,n,s])=>{let r=a===un?Ge[1]:0,o=a===un?Ge[2]:ni[a+1];return[a,t*Ee,(e-r)*Ee,(i-r)*Ee,(n-o)*Ee,(s-o)*Ee]}),j1=Ee/1.12,Kn=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],$1=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],Z1=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],Pi=(a,t,e)=>{let i=0;for(;i<a.length-2&&t>a[i+1][0];)i++;let n=a[i],s=a[i+1],r=B(n[0],s[0],t)*.5+Q((t-n[0])/(s[0]-n[0]))*.5;return e.w=q(n[1],s[1],r),e.t=q(n[2],s[2],r),e.b=q(n[3],s[3],r),e},Lf=a=>.013*Math.sin((a-1.5)*13.5)*B(1.36,1.5,a)*B(2.2,2.08,a),kf=(a,t)=>{let e=[],i=a[0][0],n=a.at(-1)[0],s=Math.ceil((n-i)/.035);for(let r=0;r<=s;r++){let o=q(i,n,r/s),h=Pi(a,o,{});t?h.t+=Lf(o):h.b+=Lf(o),e.push([o,h.w,h.t,h.b])}return e},Zc=(a,t)=>{let e={},i=a[0][0],n=a.at(-1)[0];return(s,r,o)=>{Pi(a,Q(o,i,n),e);let h=(e.t-e.b)/2,l=((Math.abs(s)/e.w)**t+(Math.abs(r-(e.t+e.b)/2)/h)**t)**(1/t),c=(l-1)*Math.min(e.w,h),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},kh=kf($1,0),Nh=kf(Z1,1),K1=Zc(Kn,2.25),Kc=Zc(kh,2.7),Jc=Zc(Nh,2.5),Bh=Math.cos(ga),Oh=Math.sin(ga),Qc=(a,t)=>{let e=a-Ge[1],i=t-Ge[2];return[Bh*e+Oh*i+Ge[1],-Oh*e+Bh*i+Ge[2]]},Uf=(a,t)=>{let e=a-Ge[1],i=t-Ge[2];return[Bh*e-Oh*i+Ge[1],Oh*e+Bh*i+Ge[2]]},J1=Ue([.128,.172,1.455],[.07,.058,.104]),Q1=Ue([.128,.168,1.26],[.052,.036,.16]),tv=$n([.118,.176,1.53],[.07,.092,1.86],.026,.012),ev=Ue([.046,.074,2.12],[.05,.036,.062]),iv=Ue([.198,-.11,1.225],[.092,.12,.2]),nv=Ue([.1,-.115,1.19],[.125,.15,.135]),sv=Ue([.31,-.07,.52],[.13,.16,.2]),rv=Ue([.245,-.05,-.6],[.15,.185,.27]);function Ve(a,t,e){let i=Math.abs(a),n=K1(a,t,e);if(e<1&&(e>.1?n=Se(n,sv(i,t,e),.09):e<-.1&&e>-1.2&&(n=Se(n,rv(i,t,e),.09)),e<.85))return n;let s=Se(Kc(a,t,e),J1(i,t,e),.03);s=Se(s,Q1(i,t,e),.035),s=Se(s,tv(i,t,e),.03),s=Se(s,ev(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*B(1.18,1.23,e)*B(1.4,1.35,e)*B(.12,.17,i);let[r,o]=Qc(t,e),h=Se(Jc(a,r,o),iv(i,r,o),.04),l=B(1.42,1.2,e);return s=Se(Se(s,h,.012+.05*l),nv(i,t,e),.05),Se(n,s,.09)}var Fe={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},Be=(a,t,e)=>[q(a[0],t[0],e),q(a[1],t[1],e),q(a[2],t[2],e)];function fa(a,t,e){let i=Math.abs(a),n=Pi(Kn,Q(e,-3.2,1.2),{}),s=It(a*7+3,e*7+t*6),r=It(a*19,e*19+t*15),o=Be(Fe.back,Fe.flank,B(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),h=e<.9?B(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+It(e*3,i*5)*1.1)+s*.35)*B(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=Be(o,Fe.dark,Q(h*.72+B(.35,.6,r)*.32)),e<1.12)return Be(o,Fe.belly,B(-.42,-.82,t/Math.max(.03,-n.b)+r*.12)*(.55+.45*B(-2.6,-1,e)));let[l,c]=Qc(t,e),u=Jc(a,l,c)<Kc(a,t,e);o=Be(Be(Fe.back,Fe.flank,.35+.3*It(a*26,e*20+t*24)),Fe.dark,.18+.34*B(.05,.5,It(a*34+9,e*22+t*30)));let d=Pi(u?Nh:kh,Q(u?c:e,1.1,2.2),{});u&&(o=Be(o,Fe.belly,B(d.b+.03,d.b+.002,l+r*.01)*.62));let p=u?d.t-l:t-d.b;return e>1.2&&(o=Be(o,Be(Fe.throat,Fe.gum,B(1.33,1.6,e)),B(.034,.014,Math.abs(p))*B(d.w*.84,d.w*.76,i)*(u?1:B(2.2,2.14,e)))),i>.1&&(o=Be(o,Fe.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*B(1.18,1.23,e)*B(1.4,1.35,e))),o}var Ff=a=>{for(let t=1;t<Ke-1;t++){let e=t<4?.15:.13;if(a>ni[t]+e)return[t-1,0,0];if(a>ni[t]-e)return[t-1,t,B(ni[t]+e,ni[t]-e,a)]}return[Ke-2,0,0]};function*av(a){let t=new wr,e=R=>q(q(.34,1,B(-7.2,-3.1,R)),.5,B(.55,1.5,R)),i=[],n=0;for(let R=0;R<5;R+=.01)i.push([R,n]),n+=e(R)*.01;n=0;for(let R=0;R>-9;R-=.01)R&&i.unshift([R,n]),n-=e(R)*.01;let s=R=>{let P=Q((R-i[0][0])/.01,0,i.length-1.001),D=P|0;return q(i[D][1],i[D+1][1],P-D)},r=R=>i.find(P=>P[1]>R)[0],h=yield*qc((R,P,D)=>{let F=e(D);return Ve(R*F,P*F,s(D))/F},(R,P,D)=>{let F=e(D);return fa(R*F,P*F,s(D))},[-.66,-.86,r(-3.3)],[.66,.52,r(2.32)],.05),l=h.attributes.position,c=h.attributes.normal,u=new G,d=[];for(let R=0;R<l.count;R++){R&255||(yield);let P=l.getZ(R),D=e(P),F=l.getX(R)*D,H=l.getY(R)*D,W=s(P),Z=.008;l.setXYZ(R,F,H,W),u.set(Ve(F+Z,H,W)-Ve(F-Z,H,W),Ve(F,H+Z,W)-Ve(F,H-Z,W),Ve(F,H,W+Z)-Ve(F,H,W-Z)).normalize(),c.setXYZ(R,u.x,u.y,u.z)}let p=(R,P,D)=>{if(D<1.12)return 0;let[F,H]=Qc(P,D);return Jc(R,F,H)<Kc(R,P,D)+.01*B(1.3,1.2,D)?B(1.13,1.3,D):0};yield,t.add(h,0,0,{weigh:(R,P,D)=>{let F=p(R,P,D);return F?[0,un,F]:Ff(D)}});let x=(R,P,D,F,H,W,Z,et)=>{let ot=[],pt=[],ft=a?10:8,U=(X,tt,ht)=>ot.push(R+(X*Math.cos(Z)+tt*Math.sin(Z)),P+(tt*Math.cos(Z)-X*Math.sin(Z)),D+ht);for(let[X,tt,ht]of[[0,1,-.35],[1,.78,.42]])for(let N=0;N<ft;N++){let gt=N/ft*lt,vt=Kt=>Math.sign(Kt)*Math.abs(Kt)**(et>.4?1:.62),yt=vt(Math.cos(gt)),mt=vt(Math.sin(gt));U(yt*F*tt,W*ht*(X?1-.35*Math.abs(yt):1),mt*H*tt-(X?W*et*.5:0))}U(0,W*.86,H*.42-W*et*.55),U(0,W,-H*.3-W*et*.8);for(let X=0;X<ft;X++){let tt=(X+1)%ft;pt.push(X,X+ft,tt,tt,X+ft,tt+ft);let ht=Math.sin((X+.5)/ft*lt)>0?2*ft:2*ft+1;pt.push(X+ft,ht,tt+ft)}pt.push(ft,2*ft+1,2*ft,ft+ft/2,2*ft,2*ft+1);let V=new Ot;V.setAttribute("position",new Et(ot,3)),V.setIndex(pt),V.computeVertexNormals();let j=Ff(D),nt=.85+.3*Math.random();t.add(V,0,4,{color:(X,tt,ht)=>{let N=Q(((tt-P)*Math.cos(Z)+(X-R)*Math.sin(Z))/W);return Be(Be(fa(X,P,D),Fe.dark,.3),Fe.horn,N*N*N*.4).map(gt=>gt*nt)},weigh:()=>j[2]?j:[j[0],j[0],0]})},g=(R,P)=>{let D=.4;for(let F=0;F<40&&Ve(R,D,P)>0;F++)D-=.012;return D},m=(R,P)=>Math.atan(-(g(R+.02,P)-g(R-.02,P))/.04);for(let R of[1,-1]){yield;for(let[P,D,F]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(R*P,g(P,D),D,F,.05,.034,m(R*P,D),.3);for(let P=0;P<14;P++){yield;let D=.66-P*.1,F=Pi(Kn,D,{}),H=F.w/.465;for(let W=0;W<4;W++){if(W===3&&(P<2||P>9))continue;let Z=R*(.052+W*.104)*H;x(Z,g(Z,D),D,.05*H,.05,.04-W*.004,m(Z,D),.25)}}for(let P=0;P<11;P++){yield;let D=-.76-P*.092,F=Pi(Kn,D,{}),H=R*q(.125,.022,B(-.7,-1.7,D));if(x(H,g(H,D),D,.03,.052,q(.05,.135,P/10),m(H,D)*.6,.5),P<7){let W=R*F.w*.3*(1-P*.1);P<4&&x(W*.55,g(W*.55,D),D,.03,.05,.024,0,.3)}}}for(let R=0;R<16;R++){let P=-1.79-R*.089;x(0,g(0,P),P,.017+.012*B(-3,-1.7,P),.054,.15*B(-3.6,-2.2,P)+.012,0,.55)}let f=(R,P,D,F=9)=>{let H=[],W=[];for(let ot=0;ot<=6;ot++){let pt=ot/6,ft=P*Math.sqrt(1-pt)*(1-.18*pt)*(ot===6?0:1);for(let U=0;U<=F;U++){let V=U/F*lt;H.push(Math.cos(V)*ft,R*pt,Math.sin(V)*ft+D*R*pt*pt)}}for(let ot=0;ot<6;ot++)for(let pt=0;pt<F;pt++){let ft=ot*(F+1)+pt,U=ft+F+1;W.push(ft,U,ft+1,ft+1,U,U+1)}let et=new Ot;return et.setAttribute("position",new Et(H,3)),et.setIndex(W),et.computeVertexNormals(),et},v=R=>{let P=R?Nh:kh,D=2.105,F=1.33,H=D-F,W=R?.085:.125,Z=.82,et=R?2.5:2.7,ot=1-(1-Z**et)**(1/et),pt=Pi(P,D,{}).w*Z,ft=H+.2;return U=>{let V=U*ft,j={},nt,X;if(V<H)X=F+V,nt=Pi(P,X,j).w*Z;else{let ht=(V-H)/.2*Math.PI/2;nt=pt*Math.cos(ht),X=D+W*Math.sin(ht)}Pi(P,X,j);let tt=ot*(j.t-j.b)/2+(R?.001:.003);return[nt,R?j.t-tt:j.b+tt,X]}},M=(R,P)=>{for(let D=0;D<4;D++){let[F,H,W]=R,Z=Ve(F,H,W),et=.006,ot=Ve(F+et,H,W)-Ve(F-et,H,W),pt=Ve(F,H+et,W)-Ve(F,H-et,W),ft=Ve(F,H,W+et)-Ve(F,H,W-et),U=Math.hypot(ot,pt,ft)||1,V=Q(P-Z,-.02,.02)/U;R=[F+ot*V,H+pt*V,W+ft*V]}return R},y=(R,[P,D,F])=>{if(!R)return[P,D,F];let[H,W]=Uf(D,F);return[P,H,W]},_=17,w=(R,P)=>(R+(P?.98:.55))/(_+.1),A=(R,P)=>P?[12,13].includes(R)?1.08:[4,5].includes(R)?1.2:.72+.26*Math.abs(Math.sin(R*2.7)):[3,4].includes(R)?1.3:[8,9].includes(R)?1.6:R===13?1.35:.74+.28*Math.abs(Math.sin(R*2.3));for(let R of[!1,!0]){yield;let P=v(R),D=70,F=6,H=[],W=[],Z=[];for(let nt=0;nt<=2*D;nt++){nt&3||(yield);let X=nt<=D?nt/D:2-nt/D,tt=nt<=D?1:-1,[ht,N,gt]=P(X),[vt,,yt]=P(Math.min(1,X+.004)),[mt,,Kt]=P(Math.max(0,X-.004)),Tt=yt-Kt,Bt=mt-vt,ce=Math.hypot(Tt,Bt)||1;Tt/=ce,Bt/=ce;let jt=0;for(let z=0;z<_;z++)jt=Math.max(jt,Math.exp(-(((X-w(z,R))/.017)**2))*A(z,R));let O=B(-.02,.1,X);for(let z=0;z<=F;z++){let $=z/F*lt,it=Math.cos($)*.017,ct=Math.sin($)*.021,st=B(-.15,-.8,Math.cos($)),Dt=M(y(R,[tt*(ht+Tt*it),N+ct,gt+Bt*it]),-.004+(.012+.005*jt)*O*B(-.35,.75,Math.cos($-(R?.6:-.6))));H.push(...Dt),Z.push(...Be(Be(fa(...Dt),Be(Fe.flank,Fe.dark,.4),.6),Fe.gum,st))}}for(let nt=0;nt<2*D;nt++)for(let X=0;X<F;X++){let tt=nt*(F+1)+X,ht=tt+F+1;W.push(...R?[tt,tt+1,ht,tt+1,ht+1,ht]:[tt,tt+1,ht,tt+1,ht+1,ht])}let et=new Ot;et.setAttribute("position",new Et(H,3)),et.setAttribute("color",new Et(Z,3)),et.setIndex(W),et.computeVertexNormals();{let nt=et.attributes.normal,X=new G,tt=new G,ht=.01;for(let N=0;N<nt.count;N++){let[gt,vt,yt]=[H[N*3],H[N*3+1],H[N*3+2]];X.set(Ve(gt+ht,vt,yt)-Ve(gt-ht,vt,yt),Ve(gt,vt+ht,yt)-Ve(gt,vt-ht,yt),Ve(gt,vt,yt+ht)-Ve(gt,vt,yt-ht)).normalize(),tt.fromBufferAttribute(nt,N),X.addScaledVector(tt,.7*Q(X.dot(tt)*2)).normalize(),nt.setXYZ(N,X.x,X.y,X.z)}}t.add(et,R?un:0,0);for(let nt of[1,-1])for(let X=0;X<_;X++){let tt=w(X,R);if(tt>.985)continue;let[ht,N,gt]=P(tt),[vt,,yt]=P(Math.min(1,tt+.01)),mt=yt-gt,Kt=ht-vt,Tt=Math.atan2(nt*mt,Kt),Bt=A(X,R),ce=.047*Bt+.01,jt=f(ce,.0118*Math.sqrt(Bt),R?.1:-.16);R?jt.rotateX(-.06):(jt.rotateX(Math.PI),jt.rotateX(-.2)),jt.rotateY(Tt),jt.translate(nt*ht,N+(R?.002:-.002),gt),R&&(jt.translate(0,-Ge[1],-Ge[2]),jt.rotateX(ga),jt.translate(...Ge));let[O,z,$]=y(R,[nt*ht,N,gt]);t.add(jt,R?un:0,3,{color:(it,ct,st)=>Be([.3,.17,.055],[.7,.6,.38],B(.012,.04,Math.hypot(it-O,ct-z,st-$)))})}let ot=12,pt=22,ft=[],U=[],V=[];for(let nt=0;nt<=pt;nt++)for(let X=0;X<=ot;X++){let tt=X/ot*2-1,ht=q(1.27,R?2.165:2.205,nt/pt),N=Pi(R?Nh:kh,ht,{}).w*.82*Math.sqrt(1-.75*B(2.08,2.24,ht)),gt=tt*N,vt=R?Uf(-.03,ht)[1]:ht,yt=Ge[1]+.02-Math.tan(ga/2)*(vt-Ge[2]);for(let jt=0;jt<90&&Ve(gt,yt,vt)>-.001;jt++)yt+=R?-.004:.004;let mt=Math.abs(tt),Kt=R?B(.7,.48,mt+.5*B(1.8,1.98,ht))*B(1.24,1.42,ht):0,Tt=R?0:.003*Math.sin(ht*95+mt*2.5)*B(.8,.4,mt),Bt=R?Kt*(.03-.01*mt*mt-.007*Math.exp(-((tt/.07)**2))):0;ft.push(gt,yt+(R?.005+Bt:-.005+Tt),vt);let ce=R?Be(Fe.gum,Fe.tongue,Kt):Be(Fe.gum,[.5,.23,.13],B(.5,.1,mt));ce=Be(ce,[.36,.12,.07],R?.75*Math.exp(-(((mt+.5*B(1.8,1.98,ht)-.62)/.07)**2))*B(1.3,1.45,ht):.5*B(.4,1,Math.sin(ht*95+mt*2.5))*B(.8,.4,mt)),U.push(...Be(Fe.throat,ce,B(1.33,1.64,ht)))}for(let nt=0;nt<pt;nt++)for(let X=0;X<ot;X++){let tt=nt*(ot+1)+X,ht=tt+ot+1;V.push(...R?[tt,ht,tt+1,tt+1,ht,ht+1]:[tt,tt+1,ht,tt+1,ht+1,ht])}let j=new Ot;j.setAttribute("position",new Et(ft,3)),j.setAttribute("color",new Et(U,3)),j.setIndex(V),j.computeVertexNormals(),t.add(j,0,6,{weigh:(nt,X,tt)=>R?[0,un,B(1.13,1.3,tt)]:null})}let C=[.158,.184,1.47],S=.043;for(let R of[1,-1]){yield,t.add(Uh(S,C,R,1.16,.12),0,1);let P=[],D=[],F=[],H=a?56:24,W=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[j,nt,X]of W)for(let tt=0;tt<=H;tt++){let ht=tt/H*lt,N=Math.cos(ht),gt=Math.sin(ht),vt=1/Math.hypot(N/1.02,gt/(gt>0?.46:.56)),yt=vt+j,mt=S*nt*(j?1+.1*Math.max(0,gt):1);P.push(Math.cos(ht)*Math.sin(yt)*mt,Math.sin(ht)*Math.sin(yt)*mt,Math.cos(yt)*mt),D.push(...Be(fa(R*.13,.16+.02*gt,1.5+.05*N),Fe.dark,X))}for(let j=0;j<W.length-1;j++)for(let nt=0;nt<H;nt++){let X=j*(H+1)+nt,tt=X+H+1;F.push(X,tt,X+1,X+1,tt,tt+1)}let Z=new Ot;Z.setAttribute("position",new Et(P,3)),Z.setAttribute("color",new Et(D,3)),Z.setIndex(F),Z.computeVertexNormals(),Z.rotateX(-.12),Z.rotateY(R*1.16),Z.translate(R*C[0],C[1],C[2]),t.add(Z,0,0);let et=M([R*.047,.13,2.112],0),ot=M(et,.02),pt=new G(ot[0]-et[0],ot[1]-et[1],ot[2]-et[2]).normalize(),ft=new G(Math.sin(R*.55),0,Math.cos(R*.55));ft.addScaledVector(pt,-ft.dot(pt)).normalize();let U=new G().crossVectors(pt,ft),V=(j,nt,X,tt,ht)=>{let N=[],gt=[],vt=[],yt=tt?5:16,mt=40;for(let Tt=0;Tt<=yt;Tt++)for(let Bt=0;Bt<=mt;Bt++){let ce=Bt/mt*lt,jt=q(j,nt,Tt/yt),O=Math.cos(ce)*jt*q(.55,.92,B(.3,1,jt))*.044+R*.006*Math.sin(ce)**2*(1-jt),z=Math.sin(ce)*jt*.046,$=M([0,1,2].map(it=>et[it]+U.getComponent(it)*O+ft.getComponent(it)*z),X(jt));N.push(...$),gt.push(...ht($,jt))}for(let Tt=0;Tt<yt;Tt++)for(let Bt=0;Bt<mt;Bt++){let ce=Tt*(mt+1)+Bt,jt=ce+mt+1;vt.push(ce,ce+1,jt,ce+1,jt+1,jt)}let Kt=new Ot;Kt.setAttribute("position",new Et(N,3)),Kt.setAttribute("color",new Et(gt,3)),Kt.setIndex(vt),Kt.computeVertexNormals(),t.add(Kt,0,tt)};V(.3,1,j=>.0085*B(.3,.46,j)*B(1,.46,j)+.0016-.004*B(.86,1,j),0,(j,nt)=>Be([.006,.005,.003],fa(...j),B(.32,.47,nt))),V(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let b=(R,P,D,F,H)=>Be(Be(Fe.back,Fe.flank,.5+.5*It(R*20,D*14)),Fe.belly,B(-.35,-.9,H)*.5),E=(R,P,D)=>{for(let[F,H]of R){let W=f(.066,P*.72,-.3,8);W.rotateX(Math.PI/2+.12),W.translate(0,P*.3,H-.008),W.rotateY(F),t.add(W,D,3,{color:()=>[.03,.025,.018]})}},T=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],I=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[R,P]of[[0,0],[1,0],[2,1],[3,1]]){yield;let D=Yc+R*3,[F,H,W,Z,et,ot]=P?[[.145,.15,.118,.08],[.084,.082,.062,.044],$c[0],$c[1],I,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],jc[0],jc[1],T,.019];t.add(wi(W,F,.92,12),D,2,{color:b}),t.add(wi(Z,H,.92,11),D+1,2,{color:b}),t.add(wi(P?.13:.1,P?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),D+2,2.2,{color:b});for(let pt of Sr(et,ot,P?1:.3,.9))t.add(pt,D+2,2.2,{color:b});E(et,ot,D+2)}yield;let L=t.done();return L.scale(Ee,Ee,Ee),L}var jc=[.29,.27],$c=[.36,.33],ov=(a,t,e)=>le(new oe({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...da,uniforms:{uDry:a,uBlink:t,uGore:e},fragmentHead:da.fragmentHead+`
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
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${Ee}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15*Ee).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),pa,Fh,Zn=()=>new G,Xc=new G(0,1,0),hv=[.27,.235,.12,0,-.02,...Array.from({length:ma},(a,t)=>-.03-.022*t)],lv=ni.map((a,t)=>t?-Pi(Kn,Math.min(a,1.1),{}).b:.13),cv=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],Cs=class a{static warm(t,e){if(pa)return!0;Fh||(Fh=av(t));let i=performance.now()+e,n;do n=Fh.next();while(!n.done&&performance.now()<i);return n.done&&a.finish(n.value),n.done}static prepare(t){a.warm(t,1e9)}static finish(t){pa={g:t,spare:[]},Fh=null}static hide(){let t={value:0},e={value:0},i={value:0};return pa.spare.pop()||{dry:t,blink:e,gore:i,m:ov(t,e,i)}}constructor(t,e,i,n=1){this.scene=t,this.terrain=e,a.prepare(i);let s=this.own=a.hide();this.dry=s.dry,this.blink=s.blink,this.gore=s.gore,this.size=n,this.K=Ee*n,this.big=j1*n,this.lid=3,this.group=new Ae,this.bones=Array.from({length:Df},()=>{let h=new On;return h.matrixAutoUpdate=!1,this.group.add(h),h});let r=this.mesh=new fs(pa.g,s.m);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,this.group.add(r);let o=Array.from({length:Df},(h,l)=>l<Ke-1?new Gt().makeTranslation(0,0,-ni[l+1]*Ee):new Gt);o[un].makeTranslation(-Ge[0]*Ee,-Ge[1]*Ee,-Ge[2]*Ee),this.skeleton=new ps(this.bones,o),r.bind(this.skeleton,new Gt),this.group.visible=!1,t.add(this.group),this.box=Y1,this.p=ni.map(Zn),this.level=new Float32Array(Ke).fill(-9),this.tail=new Float32Array(ma),this.yaws=new Float32Array(Ke),this.lift=new Float32Array(Ke),this.c=new Float32Array(Ke*3),this.y=new Float32Array(Ke),this.r=Float32Array.from(ni,(h,l)=>this.K*(l?q(Pi(Kn,Math.min(h,1.1),{}).w,.3,.15):.1)),this.rings=Ke-1,this.w=Float32Array.from(ni,(h,l)=>this.K*(l?l<2?.27:Pi(Kn,Math.min(h,1.1),{}).w+.02:.15)),this.h=Float32Array.from(ni,(h,l)=>{let c=Pi(Kn,Math.min(h,1.1),{});return this.K*(l?l<2?.19:(c.t-c.b)/2+.02:.09)}),this.grip=null,this.press={x:0,y:0,z:0},this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([h,l],c)=>({i:c,side:h,hind:l,z:(l?-.62:.56)*this.K,out:(l?.6:.58)*this.K,at:Zn(),from:Zn(),to:Zn(),foot:Zn(),q:1,off:[0,.5,.56,.06][c],len:(l?$c:jc).map(u=>u*this.K)})),this.u=Array.from({length:8},Zn),this.m=new Gt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose(),this.gore.value=0,pa.spare.push(this.own)}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}maw(t,e){t/=this.size;let i=this.gape*.39;return e.set(0,Ge[1]*Ee-Math.sin(i)*t,(Ge[2]-ni[1])*Ee+Math.cos(i)*t).applyMatrix4(this.bones[0].matrix)}get grounded(){return this.swim<.5}crown(t,e){let i=this.p,n=this.bounds();if(t<n[0]||t>n[1]||e<n[2]||e>n[3])return-99;let s=-99,r,o,h,l,c,u,d;for(let g=1;g<Ke-1;g++)r=i[g],o=i[g+1],d=Math.max(this.w[g],this.w[g+1]),!(t<Math.min(r.x,o.x)-d||t>Math.max(r.x,o.x)+d||e<Math.min(r.z,o.z)-d||e>Math.max(r.z,o.z)+d)&&(h=o.x-r.x,l=o.z-r.z,c=Q(((t-r.x)*h+(e-r.z)*l)/(h*h+l*l+1e-6)),u=Math.hypot(t-r.x-h*c,e-r.z-l*c),d=q(this.w[g],this.w[g+1],c),u<d&&(s=Math.max(s,q(r.y,o.y,c)+q(this.h[g],this.h[g+1],c)*Math.sqrt(1-(u/d)**2))));let p=Math.cos(this.yaw),x=Math.sin(this.yaw);d=.17*this.K;for(let g of this.legs){if(h=g.foot.x,l=g.foot.z,Math.abs(t-h)+Math.abs(e-l)>1.6*this.K)continue;let m=this.x+p*g.z+x*g.side*.3*this.K,f=this.z+x*g.z-p*g.side*.3*this.K;h-=m,l-=f,c=Q(((t-m)*h+(e-f)*l)/(h*h+l*l+1e-6)),u=Math.hypot(t-m-h*c,e-f-l*c),u<d&&(s=Math.max(s,q(i[g.hind?4:3].y,g.foot.y,c)+.13*this.K*Math.sqrt(1-(u/d)**2)))}return s}bounds(){let t=this.box4||(this.box4=[0,0,0,0]),e=this.p,i=e[0].x+e[4].z*3+e[Ke-1].x*7;if(i!==this.boxAt){this.boxAt=i,t[0]=t[2]=1e9,t[1]=t[3]=-1e9;let n=(s,r,o)=>{t[0]=Math.min(t[0],s-o),t[1]=Math.max(t[1],s+o),t[2]=Math.min(t[2],r-o),t[3]=Math.max(t[3],r+o)};e.forEach((s,r)=>n(s.x,s.z,this.w[Math.min(r,this.w.length-1)]));for(let s of this.legs)n(s.foot.x,s.foot.z,.17*this.K)}return t}axis(t,e){let i=1e9,n=-99;for(let s of this.p){let r=(s.x-t)**2+(s.z-e)**2;r<i&&(i=r,n=s.y)}return n}carry(t,e,i,n){this.x+=t,this.z+=i;let s=Math.min(1,n*4);for(let r=0;r<Ke;r++){let o=this.p[r];o.x+=t,o.y+=e,o.z+=i,this.level[r]+=e*s,this.c[r*3]=o.x,this.c[r*3+1]=this.y[r]=o.y,this.c[r*3+2]=o.z}for(let r of this.bones){let o=r.matrix.elements;o[12]+=t,o[13]+=e,o[14]+=i}if(this.swim>.9)for(let r of this.legs)r.at.x+=t,r.at.z+=i}floor(t,e,i,n){let s=this.terrain,r=Math.sin(i),o=Math.cos(i),h=s.height(t-r*n,e+o*n),l=s.height(t+r*n,e-o*n),c=s.height(t,e);return this.leaning=(l-h)/(2*n),Math.max(c,(h+l)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t.z+i;return e.set(this.x+s*r-n*t.out*-t.side,0,this.z+n*r+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*this.K,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=qt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,r=Math.sin(this.cycle*lt)*B(.05,.5,n)*(1-s);this.flex=bt(this.flex,Q(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,h=s*(.045+.13*B(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-r*.11,o[2]=this.yaw+this.flex*.6+r*.11;let l=this.shake*Math.sin(i*24)*.3;o[1]=o[2]+this.look*.45-r*.1+l*.4-h*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-r*.06+l*.6;let c=o[3];for(let v=0;v<ma;v++){let M=n/(.275*this.K)*.8+1.5+s*1.2;this.tail[v]+=qt(c-this.tail[v])*(1-Math.exp(-M*t)),this.tail[v]=qt(c+Q(qt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>h*(v+1)*.42*Math.sin(this.wave-v*.52)+r*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<ma;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=Q((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<Ke;v++){let M=1.6+n/(.3*this.K);this.level[v]=q(this.level[v],this.level[v-1],1-Math.exp(-M*t))}let d=this.goal>dt-.75*this.big?1:0;this.rise=bt(this.rise??d,d,2.5,t);let p=0,x=0;this.sway=bt(this.sway||0,this.stand,4,t);let g=(v,M)=>{let y=e[v],_=(v<5?.26:.1)*this.K,w=this.floor(y.x,y.z,M,_),A=w+(lv[v]-(v>1&&v<6?.022:0)+cv[v]*.2*this.sway+(v?0:.03+.1*this.nod))*this.K;(v===2||v===3||v===4)&&(p+=Q(this.leaning,-.5,.5)/3);let C=this.level[v]+hv[v]*this.K*this.rise+.012*Math.sin(i*1.15+v*.35)*s,S=A-C,b=.1*this.big;return v===3&&(x=C-A),y.y=S>b?A:S<-b?C:C+(S+b)**2/(4*b),y},m=this.x,f=this.z;e[3].set(m,0,f),g(3,this.yaw);for(let v=2;v>=0;v--){let M=(ni[v]-ni[v+1])*this.K,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*M,0,e[v+1].z+Math.sin(y)*M),g(v,y);let _=e[v].y-e[v+1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v+1].x+Math.cos(y)*w,e[v].z=e[v+1].z+Math.sin(y)*w}for(let v=4;v<Ke;v++){let M=(ni[v-1]-ni[v])*this.K,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*M,0,e[v-1].z-Math.sin(y)*M),g(v,y);let _=e[v].y-e[v-1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v-1].x-Math.cos(y)*w,e[v].z=e[v-1].z-Math.sin(y)*w}for(let v=0;v<3;v++)for(let M=1;M<Ke-1;M++){let y=(e[M-1].y+e[M+1].y)/2,_=(M<5?.035:.06)*this.big;if(e[M].y<y-_)e[M].y=y-_;else if(e[M].y>y+_){let w=(e[M].y-y-_)*.5;e[M-1].y+=w,e[M+1].y+=w}}this.swim=bt(this.swim,B(.03*this.big,.3*this.big,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=bt(this.roll,Q(p,-.35,.35)*(1-this.swim),6,t),this.dry.value=bt(this.dry.value,e[3].y>dt+.15?1:0,e[3].y>dt+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,r,o]=this.u;o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),r.crossVectors(o,s);let h=this.size;return t.makeBasis(s.multiplyScalar(h),r.multiplyScalar(h),o.multiplyScalar(h))}lay(t){let e=this.p,i=this.u[4];for(let o=0;o<Ke-1;o++){let h=-this.yaws[o],l=this.roll*(o===2||o===3?1:o===1||o===4?.6:o>4?Math.max(0,.5-(o-4)*.12):.15);i.set(Math.sin(h)*l*-1,1,Math.cos(h)*l*-1).normalize(),this.frame(this.bones[o].matrix,e[o+1],e[o],i).setPosition(e[o+1])}let n=this.m,s=this.bones[0].matrix;s.multiply(n.makeRotationX(-this.gape*.3)),this.bones[un].matrix.copy(s).multiply(n.makeTranslation(0,Ge[1]*Ee,(Ge[2]-ni[1])*Ee)).multiply(n.makeRotationX(q(-ga,.26,this.gape))),this.walk(t);let r=1+.014*Math.sin(this.t*1.15);for(let o of[2,3])this.bones[o].matrix.scale(i.set(r,1+(r-1)*.6,1));for(let o=0;o<Ke;o++)this.c[o*3]=e[o].x,this.c[o*3+1]=this.y[o]=e[o].y,this.c[o*3+2]=e[o].z}walk(t){let e=this.terrain,i=.64,n=.8*this.K,s=this.speed<0?-1:1,r=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,h=this.swim;this.cycle+=r*t/n;let[l,c,u,d,p]=this.u,x=Math.cos(this.yaw),g=Math.sin(this.yaw),m=this.legs.reduce((f,v)=>f+(v.q<1),0);for(let f of this.legs){let v=(o+f.off)%1,M=(this.cycle+f.off)%1;this.home(f,f.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(f.at.x-f.to.x,f.at.z-f.to.z);if(h>.9?(this.home(f,f.at,0),f.q=1):f.q>=1&&(v<i&&M>=i&&y>.05||y>n*.95||r<.05&&y>.16*this.K&&!m)&&(f.q=0,f.from.copy(f.at),m++),f.q<1){f.q=Math.min(1,f.q+Math.max(r*t/n/(1-i),t*2));let R=B(0,1,f.q);f.at.lerpVectors(f.from,f.to,R),f.at.y=Math.max(q(f.from.y,f.to.y,R)+Math.sin(f.q*Math.PI)*.13*this.K,e.height(f.at.x,f.at.z)+.045*this.K),f.q===1&&f.at.copy(f.to)}let _=this.bones[f.hind?3:2].matrix,w=ni[f.hind?4:3]*Ee,A=f.side;l.set(A*(f.hind?.255:.31)*Ee,-.09*Ee,(f.hind?-.6:.54)*Ee-w).applyMatrix4(_);let C=Math.sin(this.wave*.8+f.i*1.9)*.05*Ee;u.set(A*(f.hind?.42:.5)*Ee,(-.22+(f.hind?.02:0))*Ee+C,(f.hind?-1.1:.1)*Ee-w).applyMatrix4(_);let S=B(.05,.95,h);u.lerpVectors(f.at,u,S);let b=e.height(u.x,u.z)+.045*this.K;u.y<b&&(u.y=b),f.foot.copy(u),d.set(-g*-A*1+x*(f.hind?.75:-.8),(.08+.5*this.sway)*(1-S)+.1,x*-A*1+g*(f.hind?.75:-.8)),this.reach(Yc+f.i*3,l,u,f.len[0],f.len[1],d,c);let E=A*(f.hind?.42:.3),T=Math.cos(this.yaw-E),I=Math.sin(this.yaw-E),L=.18*this.K;p.set(u.x+T*L,0,u.z+I*L),p.y=q(e.height(p.x,p.z)+.03*this.K,u.y,f.q<1?.3:0)-(f.q<1?Math.sin(f.q*Math.PI)*.07:0),S>0&&(d.subVectors(u,c).normalize().multiplyScalar(L).add(u),p.lerp(d,S)),this.frame(this.bones[Yc+f.i*3+2].matrix,u,p,Xc).setPosition(u)}}reach(t,e,i,n,s,r,o){let h=this.v0||(this.v0=Zn()),l=this.v1||(this.v1=Zn());h.subVectors(i,e);let c=h.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(h,u/c),c=u),h.normalize();let d=Q((n*n+c*c-s*s)/(2*n*c),-1,1);l.copy(r).addScaledVector(h,-r.dot(h)).normalize(),o.copy(e).addScaledVector(h,n*d).addScaledVector(l,n*Math.sqrt(1-d*d)),this.frame(this.bones[t].matrix,e,o,Xc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,Xc).setPosition(o)}};var Is=3,xa={uWound:{value:Array.from({length:Is},()=>new ge)},uHurt:{value:Array.from({length:Is},()=>new ge)}},Of=`
uniform vec4 uWound[${Is}], uHurt[${Is}]; float wUp, wGloss, wFlat, wEdge;
float wHash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
// The middle of the scale a point lies on, in the same tiling the scale texture is made from.
vec2 wScale(vec2 uv) { vec2 g = uv * 8., mid = g; float best = -9.;
  for (int k = 0; k < 2; k++) { float o = float(k) * .5; vec2 c = floor(g - o) + .5 + o, d = (g - c) * 2., q = abs(d); float v = 1. - pow(clamp(pow(pow(q.x, 1.25) + pow(q.y, 1.25), .8) / 1.03, 0., 1.), 3.2) + max(0., .05 - q.x * .3) * 1.2 - d.y * .2; if (v > best) { best = v; mid = c; } }
  return mid / 8.; }
// How far inside a tear a point is; below zero, how far outside. x runs round the body, y along it.
float wTear(vec2 p, vec2 seed, float grow) {
  p += (vec2(wNoise(p * 7. + seed), wNoise(p * 7. + seed + 31.)) - .5) * .085 + (vec2(wNoise(p * 27. + seed), wNoise(p * 27. + seed + 17.)) - .5) * .022; float best = -9.;
  for (int k = 0; k < 5; k++) { // where a tooth held and ripped: wide at one end, closing to nothing at the other
    float id = float(k), a = wHash(vec2(id, 7.) + seed), b = wHash(vec2(id, 11.) + seed), c = wHash(vec2(id, 23.) + seed), side = k == 0 ? 1. : k == 1 ? -1. : a > .5 ? 1. : -1.; if (k > 1 && c < .22) continue; // the two long ones run out from under the jaw, one either side of it
    vec2 from = vec2((k == 0 ? -.30 : k == 1 ? .14 : (id - 2.) * .225) + (b - .5) * .16, side * (.27 + .08 * (c - .5))), way = vec2((c - .5) * .34, side * (k < 2 ? .27 + .16 * b : -.06 - .16 * b)) * grow; float t = clamp(dot(p - from, way) / dot(way, way), 0., 1.), wide = (k < 2 ? .040 + .022 * a : .020 + .018 * b) * (1. - .8 * t * t);
    best = max(best, wide - length(p - from - way * t - vec2(.05 * sin(t * 3.1) * (b - .5), 0.)));
  }
  for (int k = 0; k < 2; k++) { // and where it only went in
    float side = k == 0 ? -1. : 1., c = floor(p.x / .14 + .5); for (int j = -1; j <= 1; j++) { float id = c + float(j), a = wHash(vec2(id, side * 5.) + seed), b = wHash(vec2(id * 1.7 + 3., side) + seed); if (abs(id) > 4. || a < .34) continue;
      vec2 q = p - vec2((id + (a - .5) * .9) * .14, side * (.27 + .05 * p.x * p.x) + (b - .5) * .17); q.y *= .72; best = max(best, mix(.010, .030, b * b) - length(q)); } }
  return best; }
vec3 jWounds(vec3 skin, vec2 uv) {
  wUp = 0.; wGloss = 0.; wFlat = 0.; wEdge = 0.; float s = uv.y * .62; vec4 tile = texture2D(uScale, uv); vec2 mid = wScale(uv);
  for (int n = 0; n < ${Is}; n++) {
    vec4 w = uWound[n], h = uHurt[n]; if (w.z <= 0. || abs(s - w.x) > 1.05) continue; // w: along, around, girth, how long it has run. h: open, clotted, healed, blood lying on the skin
    float e = w.z / .45, turnup = w.z * 1.257 / e; vec2 seed = vec2(w.x * 7.3, w.y * 3.1);
    vec2 p = vec2((uv.x - w.y) * turnup, (s - w.x) / e), m = vec2((mid.x - w.y) * turnup, (mid.y * .62 - w.x) / e); float grow = min(1., .35 + w.w * 6.);
    float cut = wTear(p, seed, grow), base = wTear(m, seed, grow), id = tile.g, high = tile.r, groove = 1. - smoothstep(.10, .62, high), open = 1. - h.z;
    float bare = step(-.012 - .030 * id, base) * smoothstep(.03, .30, high), slit = smoothstep(-.003, .004, cut), deep = smoothstep(.008, .030, cut), raw = max(bare, slit), loose = smoothstep(-.11, -.045, base) * (1. - bare) * step(.45, id);
    float grain = wNoise(p * 24. + seed), fine = wNoise(p * 85. + seed), fibre = wNoise(vec2(p.x * 95., p.y * 13.) + seed + 3. * grain), near = smoothstep(-.30, -.01, cut);
    // Blood: heaviest at the edges, along the grooves further out, and running down the flank in a few threads that find their way between the scales.
    float out_ = sign(w.y - 2.5) * (uv.x - 2.5), down = abs(uv.x - 2.5) * turnup, lane = .062, wob = (wNoise(vec2(down * 5., p.y * 1.5) + seed) - .5) * .085 + (id - .5) * .010 * (1. - high), c = floor((p.y + wob) / lane + .5), run = 0.;
    if (w.w > .02 && down > .06) for (int j = -1; j <= 1; j++) { float k = c + float(j), a = wHash(vec2(k, 41.) + seed), b = wHash(vec2(k, 53.) + seed); if (abs(k * lane) > .62 || a < .30) continue; float top = (out_ > 0. ? .16 + .62 * b : .04 + .20 * b), y0 = (k + (b - .5) * .5) * lane; if (wTear(vec2((out_ > 0. ? 1. : -1.) * sign(w.y - 2.5) * top - (w.y - 2.5) * turnup, y0), seed, grow) < -.05) continue; // it only runs from where it is torn
      float len = (.10 + .75 * a * a * a) * w.w, t = (down - top) / max(.02, len); if (t < 0. || t > 1.) continue; float x = abs(p.y + wob - y0), half_ = mix(.021, .0055, pow(t, .7)) * (.55 + .7 * b) + .0055 * smoothstep(.90, .97, t); run = max(run, smoothstep(half_ * 1.5, half_ * .45, x) * smoothstep(1., .985, t) * mix(1., .72, t)); }
    float soak = near * near * .78 + .34 * (grain - .5) * smoothstep(-.42, -.05, cut) + run * 1.15 + .30 * smoothstep(-.02, .0, cut), film = smoothstep(.34, .66, soak + (groove - .42) * .52 * smoothstep(-.55, -.08, max(cut, run - .55))) * h.w;
    vec3 blood = mix(mix(vec3(.150, .0030, .0025), vec3(.060, .0018, .0018), smoothstep(.55, 1.1, near * near * h.w * .9 + .30 * groove)), vec3(.036, .0045, .0030), h.y) * (.82 + .30 * grain);
    // Bruised, dulled scales round about; the loose ones stand up and darken at the root.
    skin = mix(skin, skin * vec3(.46, .38, .34), smoothstep(-.16, .0, cut) * .75 * open); skin *= 1. - .45 * loose * (1. - high) * open;
    vec3 flesh = mix(mix(vec3(.255, .034, .026), vec3(.40, .115, .080), smoothstep(.55, .85, fibre)), vec3(.120, .010, .009), smoothstep(.35, .75, grain)); flesh = mix(flesh, vec3(.034, .0022, .0020), deep * .92); flesh = mix(flesh, vec3(.52, .36, .27), smoothstep(.004, -.002, abs(cut) - .002) * step(.45, fine) * .35 * (1. - h.w * .7)); // a pale edge of torn skin
    flesh = mix(flesh, vec3(.062, .013, .008) * (.6 + .8 * fine), h.y * .85); skin = mix(skin, flesh, raw * open);
    film *= mix(1., .80 - .35 * smoothstep(.5, .8, fibre) * (1. - deep), raw); skin = mix(skin, skin * vec3(.62, .05, .045), min(1., film * 1.6)); skin = mix(skin, blood, smoothstep(.30, .95, film) * .94);
    skin = mix(skin, vec3(.36, .39, .24) * (.75 + .3 * fine) * (.5 + .5 * high), raw * h.z * .6); // a pale scar where new scales have closed over
    if (abs(fwidth(bare) + fwidth(loose * .5)) > .12) wEdge = 1.; wUp += (-raw * .0085 * (.8 + .4 * fibre) - deep * .016 + smoothstep(-.030, -.004, cut) * (1. - slit) * .006 + loose * high * .007 + film * .0022) * mix(1., .2, h.z) * e; wFlat = max(wFlat, max(raw * .9, film * .35) * open); wGloss = max(wGloss, max(film, raw * .85) * (1. - .8 * h.y) * open);
  }
  return skin;
}
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); g *= min(1., 1.1 * abs(det) / max(length(g), 1e-9)); return normalize(abs(det) * n + g); }`,Hh=128,Vh=96,tu=72,Nf=new G(0,1,0),Bf=`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`,Gh=class{constructor(t,e,i){this.scene=t,this.most=t.userData.tier===0?.5:t.userData.tier===1?.75:1,this.terrain=e,this.water=i,this.list=[],this.group=new Ae,t.add(this.group),this.o=new Re;let n=new $e(1,1),s=(h,l,c)=>{let u=new Je(h,c,l);return u.frustumCulled=!1,u.count=l,u.visible=!1,this.group.add(u),u};this.puffs=Array.from({length:Hh},()=>({life:0})),this.at=0;let r=n.clone();this.look=new ci(new Float32Array(Hh*3),3).setUsage(ri),r.setAttribute("aLook",this.look),this.haze=s(r,Hh,new Ce({transparent:!0,depthWrite:!1,uniforms:{uTime:te.uTime},vertexShader:"attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vW = transpose(mat3(viewMatrix)) * c.xyz + cameraPosition; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; ${Bf}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vec2(vW.x + vW.z * .7, vW.y * 1.15 + (vW.z - vW.x) * .3) * 2.1 + vP * .35 + vL.y * .9; float t = vL.z * .11; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float rib = 1. - abs(n2(p * 2.3 + w * 4.2 + 5.) * 2. - 1.), f = n2(p * 1.4 + w * 2.8) * .50 + rib * rib * .34 + n2(p * 6.1 + w * 3. - t) * .16;
          float a = smoothstep(.36, .88, f + (1. - r) * .26 - .03 - min(.10, vL.z * .018)) * smoothstep(1., .1, r) * vL.x * (cameraPosition.y < 0. ? .66 : 1.25) * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${dt.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.165, .0095, .008), vec3(.040, .003, .003), clamp(f * .9 - .15 + a * .75, 0., 1.)) * mix(1.1, .55, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.haze.renderOrder=1.6;let o=new $e(1,1);o.rotateX(-Math.PI/2),this.spotLook=new ci(new Float32Array(Vh*2),2).setUsage(ri),o.setAttribute("aSpot",this.spotLook),this.spots=Array.from({length:Vh},()=>({life:0})),this.spot=0,this.stain=s(o,Vh,le(new oe({transparent:!0,depthWrite:!1,roughness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{tag:"stain",vertexHead:"attribute vec2 aSpot; varying vec2 vSpot, vP;",vertex:"vSpot = aSpot; vP = uv * 2. - 1.;",fragmentHead:`varying vec2 vSpot, vP; ${Bf}`,color:"{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.115, .0035, .0025), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }"})),this.stain.receiveShadow=!0,this.stain.renderOrder=1,this.drops=Array.from({length:tu},()=>({on:!1})),this.drop=0,this.fall=s(new Ki(1,7,5),tu,new oe({color:5900294,roughness:.12}))}dispose(){this.scene.remove(this.group);for(let t of[this.haze,this.stain,this.fall])t.geometry.dispose(),t.material.dispose(),t.dispose();xa.uWound.value.forEach(t=>t.set(0,0,0,0))}open(t,e,i,n){this.list.length===Is&&this.list.shift();let s={s:t,around:2.5+e*.55,r:i,power:n,t:0,film:0,next:0,run:0};return this.list.push(s),s}puff(t,e,i,n,s,r,o=0,h=0,l=0){let c=this.puffs[this.at=(this.at+1)%Hh];Object.assign(c,{x:t,y:e,z:i,size:n,dense:s,life:r,t:0,vx:o,vy:h,vz:l,id:Math.random()})}mark(t,e,i,n=0,s=1){this.terrain.height(t,e)<dt+.02||Object.assign(this.spots[this.spot=(this.spot+1)%Vh],{x:t,z:e,size:i,way:n,long:s,life:70,t:0,id:Math.random()})}drip(t,e,i,n=0,s=0,r=0,o=.014+Math.random()*.012){Object.assign(this.drops[this.drop=(this.drop+1)%tu],{x:t,y:e,z:i,vx:n,vy:s,vz:r,size:o,on:!0})}burst(t,e,i,n){let s=()=>(Math.random()-.5)*2;if(e<dt+.1)for(let r=0;r<20*this.most;r++){let o=Math.random()*lt,h=.2+Math.random()*1.9;this.puff(t+s()*n*.6,Math.min(dt-.1,e+s()*n*.7),i+s()*n*.6,.2+Math.random()*.42,.3+Math.random()*.3,8+Math.random()*6,Math.cos(o)*h,s()*.75+.1,Math.sin(o)*h)}e>dt-n*.9&&this.spurt(t,Math.max(e+n*.5,dt+.05),i,0,0,16)}spurt(t,e,i,n,s,r){for(let o=0;o<r;o++){let h=Math.random()*lt,l=Math.random()*1.5;this.drip(t+Math.cos(h)*.12,e,i+Math.sin(h)*.12,Math.cos(h)*l+n*(.5+Math.random()),.7+Math.random()*2,Math.sin(h)*l+s*(.5+Math.random()),.005+.017*Math.random()**2)}}jerk(t,e,i,n,s,r){let o=()=>(Math.random()-.5)*2;if(e<dt+.1)for(let h=0;h<5*this.most;h++)this.puff(t+o()*r*.7,Math.min(dt-.08,e+o()*r*.6),i+o()*r*.7,.18+Math.random()*.36,.24+Math.random()*.3,8+Math.random()*5,n*(.4+Math.random()*2)+o()*.6,.05+o()*.4,s*(.4+Math.random()*2)+o()*.6);if(e>dt-r*.9&&this.spurt(t,Math.max(e+r*.3,dt+.05),i,n*1.3,s*1.3,16),e>dt)for(let h=0;h<3;h++)this.mark(t+n*Math.random()*.9+o()*.25,i+s*Math.random()*.9+o()*.25,.12+Math.random()*.22,Math.atan2(s,n)+o()*.3,1.6+Math.random()*1.6)}update(t,e){let i=e.c,n=e.s,s=e.r,r=e.rings,o=xa.uWound.value,h=xa.uHurt.value;for(let g=0;g<Is;g++){let m=this.list[g];if(!m){o[g].z=0;continue}m.t+=t*(1+5*e.moult.fresh);let f=1;for(;f<r-1&&n[f]<m.s;)f++;let v=(f-1)*3,M=f*3,y=(f+1)*3,_=i[M+1],w=_<dt-s[f]*.2,A=B(26,5,m.t)*m.power,C=Math.hypot(i[v]-i[y],i[v+2]-i[y+2])||1,S=Math.sign(m.around-2.5),b=-(i[v+2]-i[y+2])/C*S,E=(i[v]-i[y])/C*S;if(m.film=bt(m.film,w?.16*A:Math.max(m.film*.985,A),w?1.6:A>.05?.55:.02,t),m.run=bt(m.run,w?.3:1,w?.3:.45,t),o[g].set(m.s,m.around,m.r,m.run),h[g].set(A,B(12,45,m.t),B(70,170,m.t),m.film),A>.04){let T=()=>(Math.random()-.5)*s[f],I=i[M]+b*s[f]*.55+T(),L=i[M+2]+E*s[f]*.55+T(),R=m.x===void 0?0:i[M]-m.x,P=m.x===void 0?0:i[M+2]-m.z,D=Math.hypot(R,P);if(m.next-=t,w){let F=q(.42,.24,A)/this.most,H=Math.min(4,D/F|0);(m.x===void 0||D>1.5)&&(m.x=i[M],m.z=i[M+2]);for(let W=1;W<=H;W++)this.puff(m.x+R*W/H+b*s[f]*.6+T()*.5,Math.min(dt-.1,_+s[f]*.4+T()*.4),m.z+P*W/H+E*s[f]*.6+T()*.5,.15+.11*Math.random(),.34+.4*A,5+4*A,b*.14+R*.5+T()*.2,.03+Math.random()*.07,E*.14+P*.5+T()*.2);H?(m.x=i[M],m.z=i[M+2],m.next=.3):m.next<0&&(m.next=q(.9,.24,A)*(.7+Math.random()*.6)/this.most,this.puff(I,Math.min(dt-.1,_+s[f]*.5),L,.12+.12*Math.random(),.34+.38*A,5+4*A,b*.12+T()*.2,.05+Math.random()*.08,E*.12+T()*.2))}else m.x=void 0,m.next<0&&(m.next=q(2.4,.22,A)*(.6+Math.random()*.8),this.drip(i[M]+b*s[f]*.92,_-s[f]*.2,i[M+2]+E*s[f]*.92)),(m.way=(m.way||0)+e.speed*t)>.42&&m.t<14&&(m.way=0,Math.random()<A&&this.mark(i[M]+b*s[f]*.7,i[M+2]+E*s[f]*.7,.05+.09*Math.random()*A,Math.atan2(i[v+2]-i[y+2],i[v]-i[y]),2+Math.random()*3))}}let l=0,c=this.o,u=this.look.array;c.rotation.set(0,0,0),this.puffs.forEach((g,m)=>{if(g.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.updateMatrix(),this.haze.setMatrixAt(m,c.matrix),u[m*3]=0;return}l++,g.t+=t;let f=g.t/g.life,v=Math.exp(-1.5*t),M=this.terrain;g.vx*=v,g.vy*=v,g.vz*=v;let y=te.uTime.value*.5;g.x+=(g.vx+Math.sin(y+g.id*40+g.z)*.035)*t,g.y+=(g.vy+Math.sin(y*1.3+g.id*70)*.018)*t,g.z+=(g.vz+Math.cos(y*.8+g.id*50+g.x)*.035)*t;let _=g.size*(1+2.9*Math.sqrt(f));g.y=Q(g.y,M.groundHeight(g.x,g.z)+.08,dt-.05),c.position.set(g.x,g.y,g.z),c.scale.setScalar(_*1.7),c.updateMatrix(),this.haze.setMatrixAt(m,c.matrix),u[m*3]=g.dense*B(0,.03,f)*(1-B(.18,1,f))**1.3,u[m*3+1]=g.id,u[m*3+2]=g.t,f>=1&&(g.life=0)}),this.haze.visible=l>0,l&&(this.look.needsUpdate=this.haze.instanceMatrix.needsUpdate=!0),l=0,this.drops.forEach((g,m)=>{if(g.on){g.vy-=9.2*t,g.x+=g.vx*t,g.y+=g.vy*t,g.z+=g.vz*t;let f=this.terrain.height(g.x,g.z);g.y<Math.max(f,dt)&&(g.on=!1,f<dt?(this.puff(g.x,dt-.07,g.z,.05+g.size*2,.5,3.5),this.water.pond.poke(g.x,g.z,.16,-.01)):this.mark(g.x,g.z,g.size*q(6,11,Math.random())))}g.on?(l++,c.position.set(g.x,g.y,g.z),c.scale.set(g.size,g.size*(1+Math.min(1.2,Math.abs(g.vy)*.25)),g.size)):(c.position.set(0,-50,0),c.scale.setScalar(1e-4)),c.updateMatrix(),this.fall.setMatrixAt(m,c.matrix)}),(this.fall.visible||l)&&(this.fall.instanceMatrix.needsUpdate=!0),this.fall.visible=l>0,l=0;let d=this.spotLook.array,p=this.terrain,x=this.nrm||(this.nrm=new G);this.spots.forEach((g,m)=>{if(g.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.quaternion.identity(),c.updateMatrix(),this.stain.setMatrixAt(m,c.matrix);return}l++,g.t+=t,g.t>g.life&&(g.life=0),d[m*2]=(1-B(.55,1,g.t/70))*q(1,.72,B(0,14,g.t)),d[m*2+1]=g.id;let f=.12;x.set(p.height(g.x-f,g.z)-p.height(g.x+f,g.z),f*2,p.height(g.x,g.z-f)-p.height(g.x,g.z+f)).normalize(),c.quaternion.setFromUnitVectors(Nf,x).multiply((this.spin||(this.spin=new xi)).setFromAxisAngle(Nf,-g.way)),c.position.set(g.x,p.height(g.x,g.z)+.022,g.z),c.scale.setScalar(g.size*1.6*q(.5,1,B(0,.5,g.t))),c.scale.x*=g.long,c.updateMatrix(),this.stain.setMatrixAt(m,c.matrix)}),(this.stain.visible||l)&&(this.spotLook.needsUpdate=this.stain.instanceMatrix.needsUpdate=!0),this.stain.visible=l>0,c.quaternion.identity()}};var va={uMoult:{value:new ge(-9,0,0,0)}},nu=`
uniform vec4 uMoult; float mOld = 0.;
vec3 jMoult(vec3 c, float s, vec2 uv, vec4 k) {
  if (uMoult.y <= 0. && uMoult.z <= 0.) return c;
  float l = dot(c, vec3(.3, .59, .11)), a = uv.x / 5. * 6.2831853, e = s - uMoult.x + .06 + sin(a * 3. + 1.) * .035 + sin(a * 7. + s) * .018 + (k.g - .5) * .05;
  mOld = uMoult.y * smoothstep(-.008, .008, e); // each scale lets go whole
  vec3 fresh = max(vec3(0.), mix(vec3(l), c, 1. + .22 * uMoult.z)) * (1. + .30 * uMoult.z);
  // The outer layer clouds over and lifts off what lies under it; the pattern only just shows through.
  vec3 old = mix(c * .62, mix(vec3(.060, .082, .048), vec3(.128, .150, .092), k.r) * (.8 + .4 * k.g) + l * .42, .58);
  old = mix(old, vec3(.40, .38, .28) * (.55 + .5 * k.r), step(.001, uMoult.x + 8.) * smoothstep(.34, .0, e) * .7); // loose just behind the edge
  return mix(fresh, old, mOld);
}`,fi=150,Er=30,eu=8,Cn=24,oi=Cn+1,iu=1.5,Hf=.42,uv=`
uniform sampler2D uScale; uniform float uFade; varying vec2 vLoose; float mCrease = 0., mWindow = 0.;
float mHash(vec2 c) { c = fract(c * vec2(.1031, .1030)); c += dot(c, c.yx + 33.33); return fract((c.x + c.y) * c.y * 7.13); }
float mNoise(vec2 p, float per) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); float a = mod(i.x, per), b = mod(i.x + 1., per); return mix(mix(mHash(vec2(a, i.y)), mHash(vec2(b, i.y)), f.x), mix(mHash(vec2(a, i.y + 1.)), mHash(vec2(b, i.y + 1.)), f.x), f.y); }
float mFold(float n) { n = 1. - abs(n * 2. - 1.); return n * n * n; }
vec3 mBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); return normalize(abs(det) * n + sign(det) * (dFdx(up) * a + dFdy(up) * b)); }`,Wh=class{constructor(t){this.python=t;let e=new Ot,i=fi+1+Er+eu,n=[],s=h=>{let l=new ie(new Float32Array(i*oi*h),h);return l.setUsage(ri),l};e.setAttribute("position",s(3)),e.setAttribute("normal",s(3)),e.setAttribute("uv",s(2)),e.setAttribute("aLoose",s(2));for(let h=0;h<i-1;h++)for(let l=0;l<Cn;l++){let c=h*oi+l;n.push(c,c+1,c+oi,c+1,c+oi+1,c+oi)}e.setIndex(n),this.fade={value:1};let r=t.textures;this.mesh=new Qt(e,le(new oe({normalMap:r.normal,normalScale:new ne(.62,.62),roughness:.4,transparent:!0,side:de}),{tag:"moult",uniforms:{uScale:{value:r.shade},uFade:this.fade},vertexHead:"attribute vec2 aLoose; varying vec2 vLoose;",vertex:"vLoose = aLoose;",fragmentHead:uv,color:`{ float x = vNormalMapUv.x / 5., s = vNormalMapUv.y * .62; vec4 k = texture2D(uScale, vNormalMapUv);
        float torn = mNoise(vec2(x * 9., 3.5), 9.) * .55 + mNoise(vec2(x * 34., s * 6.), 34.) * .22; if (s < torn) discard; // ragged where the lips split
        float rent = mNoise(vec2(x * 7., s * .55 + 11.), 7.) - .12 * mNoise(vec2(x * 40., s * 7.), 40.); if (rent > .865 && vLoose.x > .25) discard;
        float pleat = mFold(mNoise(vec2(x * 11. + sin(s * 1.7) * .25, s * .8), 11.)), across = mFold(mNoise(vec2(x * 5., s * 4.6), 5.)), fine = mFold(mNoise(vec2(x * 29., s * 7.5 + 5.), 29.));
        mCrease = pleat * (.30 + .75 * vLoose.x) + across * (.22 + .5 * vLoose.x + .8 * vLoose.y) + fine * (.22 + .5 * max(vLoose.x, vLoose.y));
        float d = abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, belly = smoothstep(.62, .8, d); mWindow = smoothstep(.12, .72, k.r);
        float ghost = smoothstep(.90, .97, k.g); // the pale flecks leave a mark in the skin
        diffuseColor.rgb = mix(vec3(.60, .49, .33), vec3(.36, .285, .165), mWindow) * (.82 + .36 * k.g) * (1. - .25 * vLoose.x * mNoise(vec2(x * 6., s * 1.3 + 20.), 6.)) + vec3(.17, .155, .115) * min(1., mCrease) + ghost * .06;
        diffuseColor.a = mix(.62, mix(.16, .30, belly), mWindow) + .40 * min(1., mCrease) + .16 * ghost + .10 * vLoose.y + .42 * vLoose.y * vLoose.y * vLoose.y; }`,normal:`#include <normal_fragment_maps>
normal = mBump(normal, mCrease * mix(.036, .085, vLoose.x) * mix(1., .25, smoothstep(.006, .03, length(fwidth(vNormalMapUv)) * .3)));`,rough:"roughnessFactor = mix(.62, .27, mWindow) + .12 * mNoise(vec2(vNormalMapUv.x * 4., vNormalMapUv.y * 3.), 20.);",end:`{ float through = max(0., dot(-normal, directLight.direction)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, .98, .74) * directLight.color * through * .26; }
        diffuseColor.a = clamp(diffuseColor.a + .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5), 0., .97) * uFade;`}));let o=new Vn({depthPacking:hr,side:de});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("void main() {","void main() { if (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) > .42) discard;")},o.customProgramCacheKey=()=>"moult-depth",this.mesh.customDepthMaterial=o,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.visible=!1,t.scene.add(this.mesh),this.at=Array.from({length:i},()=>({x:0,y:0,z:0,sx:1,sz:0,m:0,r:0,u:0,flat:0,press:0,goal:0,cuff:0,still:!1})),this.angle=Array.from({length:oi},(h,l)=>{let c=l%Cn/Cn*6.2831853;return[Math.cos(c),Math.sin(c)]}),this.crease=new Float32Array((fi+1)*oi*2),this.reset()}reset(){this.phase="",this.dull=this.fresh=this.wait=0,this.front=-9,this.mesh.visible=!1,this.write()}write(){va.uMoult.value.set(this.front,this.dull,this.fresh,this.dull*B(-.45,-.75,this.front/this.python.headLength))}get off(){return this.phase==="off"}ripen(){this.phase="dull",this.wait=0}begin(){let t=this.python;this.phase="off",this.front=-1.5*t.headLength,this.from=t.odometer,this.L=t.grown+5,this.fade.value=1,this.at.forEach(e=>{e.flat=e.press=e.goal=0,e.still=e.laid=!1}),this.mesh.visible=!1;for(let e=0;e<=fi;e++)for(let i=0;i<oi;i++){let n=e/fi*this.L,[s,r]=this.angle[i],o=(e*oi+i)*2;this.crease[o]=It(n*2.3+7,s*1.7+9)*.55+It(n*5.7,r*2.6+3)*.45,this.crease[o+1]=It(n*1.1+31,s*2.4+r*1.3)*.6+It(n*3.9+5,r*3.1-s)*.4}}update(t){let e=this.python,i="";if(this.fresh=Math.max(0,this.fresh-t/80),this.phase==="dull"){let n=this.dull;this.dull=Math.min(1,this.dull+t/10),this.wait+=t,n<.7&&this.dull>=.7&&(i="ripe"),this.mesh.visible&&(this.fade.value=Math.max(0,this.fade.value-t/6),this.fade.value||(this.mesh.visible=!1))}else if(this.phase==="off"){let n=Math.max(0,e.odometer-this.from);this.from=Math.max(this.from,e.odometer),this.front+=n*.5,this.fresh=1,this.front>=e.length&&(this.phase="left",this.dull=0,this.front=-9,this.end=e.length,i="done")}return(this.phase==="off"||this.phase==="left")&&this.lay(t),this.write(),i}body(t,e){let i=this.python,n=i.s,s=i.c,r=0,o=i.rings;for(;o-r>1;){let d=r+o>>1;n[d]<=t?r=d:o=d}let h=Q((t-n[r])/(n[o]-n[r]||1)),l=r*3,c=o*3,u=Math.hypot(s[l]-s[c],s[l+2]-s[c+2]);e.x=q(s[l],s[c],h),e.y=q(s[l+1],s[c+1],h),e.z=q(s[l+2],s[c+2],h),u>1e-4&&(e.sx=-(s[l+2]-s[c+2])/u,e.sz=(s[l]-s[c])/u,e.m=Q((s[l+1]-s[c+1])/u,-2,2)),e.r=q(i.r[r],i.r[o],h)}over(t,e){return t+e-Hf*(1-Math.exp(-e/Hf))}rest(t,e){let i=Q(t/this.L)*fi,n=Math.min(fi-1,Math.floor(i)),s=i-n,r=this.at[n],o=this.at[n+1].laid?this.at[n+1]:r;for(let h of["x","y","z","sx","sz","m","r","flat","press"])e[h]=q(r[h],o[h],s)}lay(t){let e=this.python,i=e.terrain,n=this.phase==="off",s=n?this.front:this.end;if(s<=0)return;this.mesh.visible=!0,this.beat=(this.beat||0)+1;let r=n;for(let h=0;h<=fi;h++){let l=this.at[h],c=l.u=h/fi*this.L;if(c>s)break;let u=this.over(s,s-c);if(l.still=l.laid&&l.flat>=1&&c<s-iu,n&&u<e.length)this.body(u,l),l.laid=!0,l.flat=0,l.r=Math.max(l.r*1.06,e.radius(c)*.82)+.014;else if(l.laid&&l.flat<1){r=!0,l.still=!1,l.flat=Math.min(1,l.flat+t*.7),l.r=bt(l.r,e.radius(c)*.98,1.6,t);let d=i.height(l.x,l.z),p=Math.max(d,dt-.03)+l.r*q(.74,.46,B(0,1,l.flat))*(1-.96*l.press);l.y=bt(l.y,p,5,t),l.flat>=1&&(l.y=p)}else l.laid&&(r=this.tread(l,h,t)||r)}for(let h=0;h<Er;h++){let l=this.at[fi+1+h],c=Math.min(iu,s)*(1-h/(Er-1))**1.35,u=this.over(s,c);l.u=s-c,l.still=!1,l.cuff=Math.exp(-c/.5),n&&u<e.length?(this.body(u,l),l.flat=0,l.r=Math.max(l.r*1.06,e.radius(l.u)*.82)+.014):(this.rest(l.u,l),l.cuff*=1-.6*l.flat)}let o=this.at[fi+Er];for(let h=0;h<eu;h++){let l=this.at[fi+1+Er+h],c=(h+1)/eu*3.5,u=o.r*.055+.012;n?(this.body(Math.max(0,s-Math.sin(c)*u*1.7),l),l.flat=0,l.r=l.r+u*(1.05+Math.cos(c))):(Object.assign(l,o),l.r*=1-.05*h),l.u=s,l.cuff=o.cuff,l.still=!1}(r||this.busy)&&this.skin(s,n),this.busy=r}tread(t,e,i){let n=this.python;if(t.goal<1&&(e+this.beat)%3===0){let r=n.c;for(let o=0;o<=n.rings;o+=3){let h=r[o*3]-t.x,l=r[o*3+2]-t.z,c=n.r[o]+t.r*1.15+.12;if(h*h+l*l<c*c&&r[o*3+1]-t.y<t.r+n.r[o]+.3){for(let u=-3;u<=3;u++){let d=this.at[e+u];e+u>=0&&e+u<=fi&&(d.goal=Math.max(d.goal,[1,.8,.45,.14][Math.abs(u)]))}break}}}if(t.press>=t.goal)return!1;let s=Math.max(this.python.terrain.height(t.x,t.z),dt-.03);return t.press=Math.min(t.goal,t.press+i*6),t.y=s+t.r*.46*(1-.96*t.press),t.still=!1,!0}skin(t,e){let i=this.mesh.geometry,n=i.attributes.position.array,s=i.attributes.normal.array,r=i.attributes.uv.array,o=i.attributes.aLoose.array,h=this.python.section,l=this.python.terrain,c=this.at.length,u=this.crease,d=Math.max(0,t-iu),p=c,x=(g,m,f,v)=>{let M=B(0,1,m.flat),y=m.cuff,_=g>fi+Er?1:0,w=B(.9,0,f),A=Math.min(fi-1,Math.floor(v)),C=v-A;for(let S=0;S<oi;S++){let b=h[Math.round(S%Cn/Cn*(h.length-1))],[E,T]=this.angle[S],I=(A*oi+S)*2,L=q(u[I],u[I+oi*2],C),R=q(u[I+1],u[I+1+oi*2],C),P=y>.02?y*(.21*(.5+.5*Math.sin(f*19+3.2*It(f*.9+E*1.1,T*1.1+5)))*(.55+.45*It(E*2+3,T*2+f*1.6))+.07*(1-_)):0,D=Math.max(1-.4*M,1+L*(.05+.17*M)+P+w*(.05+.1*R)),F=1-.75*M*Math.max(0,b.y)*Math.max(0,1-b.x*b.x*1.3),H=g*oi+S,W=b.x*m.r*D*(1+.06*M)+R*m.r*.3*M,Z=(b.y*m.r*q(1,.55,M)*F*D+(R*.3+L*.22)*m.r*M)*(1-.96*m.press),et=m.m*(1-M),ot=1/Math.hypot(1,et),ft=-et*ot*Z+L*m.r*.1*M,U=m.x+m.sx*W+m.sz*ft,V=m.z+m.sz*W-m.sx*ft;n[H*3]=U,n[H*3+2]=V,n[H*3+1]=Math.max(m.y+Z*ot,l.height(U,V)+.012+(b.y>0?.02*M:0)),r[H*2]=S/Cn*5,r[H*2+1]=f/.62,o[H*2]=M,o[H*2+1]=y}};for(let g=0;g<c;g++){let m=this.at[g],f=m.u;if(g<=fi&&(f>d||!m.laid))m=this.at[fi+1],f=m.u;else if(m.still&&m.drawn)continue;p=Math.min(p,g),x(g,m,f,Q(f/this.L)*fi),this.at[g].drawn=this.at[g].still}for(let g=Math.max(0,p-1);g<c;g++){let m=Math.max(0,g-1)*oi,f=Math.min(c-1,g+1)*oi;for(let v=0;v<oi;v++){let M=v?v-1:Cn-1,y=v<Cn?v+1:1,_=g*oi,w=n[(_+y)*3]-n[(_+M)*3],A=n[(_+y)*3+1]-n[(_+M)*3+1],C=n[(_+y)*3+2]-n[(_+M)*3+2],S=n[(f+v)*3]-n[(m+v)*3],b=n[(f+v)*3+1]-n[(m+v)*3+1],E=n[(f+v)*3+2]-n[(m+v)*3+2],T=A*E-C*b,I=C*S-w*E,L=w*b-A*S,R=Math.hypot(T,I,L);if(R>1e-9){let P=(_+v)*3;s[P]=T/R,s[P+1]=I/R,s[P+2]=L/R}}}for(let g in i.attributes)i.attributes[g].needsUpdate=!0}};var ya=(a,t,e,i,n)=>{let s=n*n,r=s*n;return(2*r-3*s+1)*a+(r-2*s+n)*t+(3*s-2*r)*e+(r-s)*i},We=2600,Tr=22,Vf=9,Gf=1.25,qh=[.2,.31,.45,.32,.7,.25,.95,.18],su=a=>t=>{let e=0;for(;e<a.length-2&&t>a[e+1][0];)e++;let i=l=>a[Q(l,0,a.length-1)],n=i(e),s=i(e+1),r=Q((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),h=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*r**3-3*r*r+1)*n[1]+(r**3-2*r*r+r)*o+(-2*r**3+3*r*r)*s[1]+(r**3-r*r)*h};function dv(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=Pe(9),r=Array.from({length:128},()=>s());for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=-9,d=0,p=c/64,x=l/64;for(let g=0;g<2;g++){let m=Math.floor(p-g*.5)+.5+g*.5,f=Math.floor(x-g*.5)+.5+g*.5,v=(p-m)*2,M=(x-f)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(M),1.25),.8),_=1-Math.pow(Q(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-M*.2;_>u&&(u=_,d=((Math.floor(f)+8)%8*8+(Math.floor(m)+8)%8)*2+g)}i[l*512+c]=u,n[l*512+c]=r[d]}let o=l=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let g=0;g<512;g++)l(d.data,(x*512+g)*4,g,x),d.data[(x*512+g)*4+3]=255;u.putImageData(d,0,0);let p=new yi(c);return p.flipY=!1,p.wrapS=p.wrapT=Hi,p.anisotropy=8,p},h=(l,c)=>i[(c+512)%512*512+(l+512)%512];return{normal:o((l,c,u,d)=>{let p=(h(u-1,d)-h(u+1,d))*7,x=(h(u,d-1)-h(u,d+1))*7,g=1/Math.hypot(p,x,1);l[c]=127+p*g*127,l[c+1]=127+x*g*127,l[c+2]=127+g*127}),shade:o((l,c,u,d)=>{l[c]=Q(h(u,d)*.9+.1)*255,l[c+1]=n[d*512+u]*255,l[c+2]=0})}}var Xf={value:1},ru={value:0},Yf=`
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
}`,Ps={w:.212,top:.196,low:.186};function Wf(a,t){let e=su([[0,Ps.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=su([[0,Ps.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=su([[0,Ps.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},r=56,o=34,h=[],l=[],c=[],u=[],d=[],p=(b,E,T)=>Math.exp(-(((b-E)/T)**2));for(let b=0;b<=r;b++){let E=b/r,T=1-Math.pow(1-E,1.35),I=T>.86?Math.pow(Math.max(0,1-((T-.86)/.14)**2),.5):1,L=-.06+T*1.06;for(let R=0;R<=o;R++){let P=R/o*Math.PI,D=Math.cos(P),F=Math.sin(P),H=Math.abs(R/o-.5)*2,W=e(T)*I,Z=(a?i(T):n(T))*I,et=0,ot=1,pt=0,ft=0;if(a){et+=.034*p(T,.2,.11)*p(H,.5,.24)-.03*p(H,0,.16)*B(.52,.3,T)*B(.06,.26,T)+.036*p(T,.635,.1)*p(H,.44,.13)-.022*p(T,.8,.07)*p(H,.52,.2)-.012*p(T,.655,.06)*p(H,.72,.13);let N=p(T,.945,.014)*p(H,.5,.055);et-=N*.022,ft+=N;for(let gt of[.79,.84,.885,.925]){let vt=p(T,gt,.011)*p(H,.9,.032);et-=vt*.018,ft+=vt*.85}pt=B(.78,.97,H)*B(.12,.4,T)}else{et+=.02*p(T,.2,.13)*p(H,.7,.3);for(let N of[.5,.56,.62,.68]){let gt=p(T,N,.012)*p(H,.9,.04);et-=gt*.012,ft+=gt*.6}}et*=B(0,.1,T);let U=q(1,.79,B(0,.3,T)),V=Math.sign(D)*Math.pow(Math.abs(D),U)*(W+et*Math.abs(D)),j=(a?1:-1)*Math.pow(Math.abs(F),U)*(Z+et*F)+(a?-.006:.002)*B(0,.2,T);h.push(V,j+(T-.5)*.012*B(0,.2,T),L),ot=1-.8*Q(ft),H>.985&&(ot*=q(1,.4,B(.16,.42,T)));let nt=new $t(.036,.19,.026).lerp(new $t(.13,.35,.035),B(.2,.75,H)),X=new $t(.56,.6,.19),tt=a?nt.lerp(X,pt*.75):new $t(.32,.47,.08).lerp(new $t(.74,.7,.34),B(.95,.5,H)),ht=a?B(.55,.8,It(V*26+40,L*26))*.35*B(.9,.5,T):0;if(tt.lerp(new $t(.62,.72,.4),ht),l.push(tt.r,tt.g,tt.b,B(.1,.55,T)*(a?q(.3,.85,pt):.6)),c.push(ot),u.push((a?P+Math.PI/2:Math.PI/2-P)/lt*5,L),b<r&&R<o){let N=b*(o+1)+R;a?d.push(N,N+1,N+o+1,N+1,N+o+2,N+o+1):d.push(N,N+o+1,N+1,N+1,N+o+1,N+o+2)}}}let x=new Ot;x.setAttribute("position",new Et(h,3)),x.setAttribute("aTint",new Et(l,4)),x.setAttribute("aDim",new Et(c,1)),x.setAttribute("uv",new Et(u,2)),x.setIndex(d),x.computeVertexNormals();let g=(b,E)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${b} = vec3(${b}.x, c * ${b}.y - s * (${b}.z - ${E}), s * ${b}.y + c * (${b}.z - ${E}) + ${E}); }`,m={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:Xf,uWet:ru,...va},vertexNormal:g("objectNormal","0.")},f=le(new oe({normalMap:t.normal,normalScale:new ne(.72,.72),roughness:.4,side:de}),{...m,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${g("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${Yf}
${nu}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = jMoult(mix(skin, tint, vTint.a), vNormalMapUv.y * .62, vNormalMapUv, hk) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld);"}),v=new Qt(x,f);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=f.userData.depth,v.userData.jaw=s;let M=[],y=[];for(let b=0;b<=16;b++){let E=b/16*.955,T=E>.86?Math.sqrt(Math.max(0,1-((E-.86)/.14)**2)):1;for(let I=0;I<=8;I++){let L=I/4-1;if(M.push(L*e(E)*T*.93,(a?1:-1)*((1-L*L)*(a?.1:.05)*T+.004)+(E-.5)*.012,-.06+E*1.06),b<16&&I<8){let R=b*9+I;y.push(R,R+1,R+9,R+1,R+10,R+9)}}}let _=new Ot;_.setAttribute("position",new Et(M,3)),_.setIndex(y),_.computeVertexNormals(),v.add(new Qt(_,le(new oe({color:14191238,roughness:.32,side:de}),{...m,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:g("transformed",".12")})));let w=[],A=new jr(.0085,.06,5);A.translate(0,.03,0);let C=le(new oe({color:15985362,roughness:.3}),{tag:"tooth"});for(let b=0;b<9;b++)for(let E of[-1,1]){let T=.5+b*.05,I=new Qt(A,C),L=T>.86?Math.sqrt(1-((T-.86)/.14)**2):1;I.position.set(E*e(T)*L*.84,0,-.06+T*1.06),I.rotation.x=a?Math.PI+.5:-.5,I.scale.setScalar(b>5?1.25:1),w.push(I)}let S=new Ae;return S.add(...w),v.userData.teeth=S,S.visible=!1,v}function qf(a){let t=le(new oe({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",uniforms:va,vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye; uniform vec4 uMoult;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(mix(vec3(.004), iris, slit), vec3(.30, .37, .42) * (.9 + .1 * slit), uMoult.w * .86); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), mix(vec3(.07, .24, .03), vec3(.13, .16, .10), uMoult.w), lid); }`}),e=new Qt(new Ki(.058,24,18),t);return e.position.set(a*.2,.122,.64),e.rotation.set(-.14,a*1.18,0,"YXZ"),e}var Xh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(We),this.pz=new Float32Array(We),this.p3=new Float32Array(We*6),this.here=new Float32Array(6),this.high=0,this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=dv(),this.build(300),this.moult=new Wh(this)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Ot,n=[],s=Tr+1,r=(l,c)=>{let u=new ie(new Float32Array(l*c),c);return u.setUsage(ri),u};i.setAttribute("position",r((e+1)*s,3)),i.setAttribute("normal",r((e+1)*s,3)),i.setAttribute("uv",r((e+1)*s,2)),i.setAttribute("aTouch",r((e+1)*s,1));for(let l=0;l<e;l++)for(let c=0;c<Tr;c++){let u=l*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(l,c)=>{let u=c/Tr*lt,d=_=>{let w=-Math.cos(_),A=-Math.sin(_),C=w<0?.74:1,S=1+.055*Math.pow(Math.max(0,w),6);return[A*(1.03+.03*Math.max(0,-w)),Math.sign(w)*Math.pow(Math.abs(w),w<0?.8:1)*C*S]},[p,x]=d(u),g=d(u-.02),m=d(u+.02),f=g[1]-m[1],v=m[0]-g[0],M=Math.hypot(f,v)||1,y=f*p+v*x<0?-1:1;return{x:p,y:x,nx:f/M*y,ny:v/M*y}}),this.material||(this.material=le(new oe({normalMap:this.textures.normal,normalScale:new ne(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:ru,uSunk:this.steady={value:0},...xa,...va},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${Yf}
${nu}
${Of}`,vertex:`vTouch = aTouch; { float d = max(0., ${dt} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jMoult(jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv), vNormalMapUv.y * .62, vNormalMapUv, texture2D(uScale, vNormalMapUv)); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv) * (1. - .82 * vTouch * vTouch);",normal:`#include <normal_fragment_maps>
if (wFlat > 0.) normal = normalize(mix(normal, nonPerturbedNormal, wFlat)); if (wUp != 0. && wEdge < .5) normal = wBump(normal, wUp);`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .19, wGloss * .85); if (wEdge > .5) roughnessFactor = .9;"})),this.mesh=new Qt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Ot,h=[];o.setAttribute("position",r((e+1)*5,3)),o.setAttribute("color",r((e+1)*5,4));for(let l=0;l<e;l++)for(let c=0;c<4;c++){let u=l*5+c;h.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(h),this.shade=new Qt(o,new Bn({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Ae,this.upper=new Ae,this.lower=new Ae;let t=this.upperShell=Wf(!0,this.textures),e=this.lowerShell=Wf(!1,this.textures),i=(l,...c)=>{let u=new Ae;u.position.z=-.12,l.position.z=.12,u.add(...c),l.add(u)};i(this.upper,qf(1),qf(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Ot;s.setAttribute("position",new ie(new Float32Array(n*2*6),3));let r=[];for(let l=0;l<2;l++)for(let c=0;c<n-1;c++){let u=(l*n+c)*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(r),this.tongueMesh=new Qt(s,new Bn({color:1512220,side:de})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new Yr(1,24),h=new Float32Array(o.attributes.position.count*4);h[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ie(h,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.held=null,this.p3.fill(0),this.here.fill(0),this.route=null,this.high=this.hang=0,this.way3=null,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,r=t,o=e;for(let h=0;h<We;h++){let l=(We-h)%We;this.px[l]=r,this.pz[l]=o,s=i+Math.sin(-h*ii*lt/7.4)*.62*B(0,2,h*ii),r-=Math.cos(s)*ii,o-=Math.sin(s)*ii}this.trail.clear(),this.moult.reset()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;if(this.high>.5&&this.way3){let e=this.head.position,i=this.way3;return{x:e.x+i.x*t,y:e.y+i.y*t,z:e.z+i.z*t}}return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*q(.63,1,B(.2,Math.min(5.5,this.length*.3),t))*Math.pow(Q((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let r of this.bulges){let o=(t-r.s)/r.w;n+=r.size*Math.exp(-o*o)*B(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let h=this.rem>1e-5?t/this.rem:0;return e.x=q(this.pos.x,this.px[this.at],h),e.z=q(this.pos.z,this.pz[this.at],h),e}let i=Math.min((t-this.rem)/ii,We-2),n=i|0,s=i-n,r=(this.at-n+We)%We,o=(r-1+We)%We;return e.x=q(this.px[r],this.px[o],s),e.z=q(this.pz[r],this.pz[o],s),e}path3(t,e){this.path(t,e);let i=this.p3,n=this.here,s,r,o;if(t<=this.rem)s=-1,r=this.at,o=this.rem>1e-5?t/this.rem:0;else{let c=Math.min((t-this.rem)/ii,We-2),u=c|0;o=c-u,s=(this.at-u+We)%We,r=(s-1+We)%We}let h=c=>q(s<0?n[c]:i[s*6+c],i[r*6+c],o);if(e.on=h(4),!(e.on>0))return e;e.y=h(0),e.nx=h(1),e.ny=h(2),e.nz=h(3),e.k=h(5);let l=Math.hypot(e.nx,e.ny,e.nz)||1;return e.nx/=l,e.ny/=l,e.nz/=l,e}ride(t,e){this.route={R:t,u:0,k:1,from:this.rem,ramp:e,end:(t.n-1)*ii},this.slack=this.amp=this.spin=0,this.stretch=1}along(t,e){let{R:i,ramp:n,end:s}=this.route,r=Q(t/ii,0,i.n-1.001),o=r|0,h=r-o,l=c=>q(i[c][o],i[c][o+1],h);return e.x=l("x"),e.z=l("z"),e[0]=l("y"),e[1]=l("nx"),e[2]=l("ny"),e[3]=l("nz"),e[4]=n>0?B(0,1.2,t):n<0?B(0,1.2,s-t):1,e[5]=l("k"),e}glide(t,e){let i=this.route,n=this.step3||(this.step3={}),s=i.u;for(i.u=Q(i.u+t,0,i.end),this.odometer+=i.u-s;i.u+i.from>=i.k*ii;){this.along(i.k*ii-i.from,n),this.at=(this.at+1)%We,this.px[this.at]=n.x,this.pz[this.at]=n.z;for(let o=0;o<6;o++)this.p3[this.at*6+o]=n[o];i.k++}for(;i.u+i.from<(i.k-1)*ii;)this.at=(this.at-1+We)%We,i.k--;this.rem=i.u+i.from-(i.k-1)*ii,this.along(i.u,n),this.pos.x=n.x,this.pos.z=n.z;for(let o=0;o<6;o++)this.here[o]=n[o];let r=this.way3;return r&&Math.hypot(r.x,r.z)>.35&&(this.heading=this.travel=vh(this.heading,Math.atan2(r.z,r.x),5*e)),i.u>=i.end-1e-4}land(){let t=this.route,e=t.R,i=e.n-1;this.heading=this.travel=this.headYaw=Math.atan2(e.z[i]-e.z[i-6],e.x[i]-e.x[i-6]),this.route=null,this.here.fill(0),this.here[0]=this.terrain.height(this.pos.x,this.pos.z),this.here[2]=1}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get steepest(){return Math.max(.7,this.steep||0)}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,r=Math.sin(t)*n,o=9;for(let h=0;h<qh.length;h+=2)o=Math.min(o,this.terrain.clearance(e+s*qh[h],i+r*qh[h])-qh[h+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),r=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+r)return this.side=0,{goal:t,clear:1};let h=(d,p)=>{let x=this.pos.x,g=this.pos.z,m=this.heading,f=Math.min(0,o.clearance(x,g)-r+.02),v=Math.min(0,this.headSpace(m));for(let M=1;M<=s;M++){m+=Q(qt(d-m),-n/p,n/p),x+=Math.cos(m)*n,g+=Math.sin(m)*n;let y=o.clearance(x,g)-r+.02,_=this.headSpace(m,x,g);if(y<f-.001||_<v-.001)return(M-1)/s;f=Math.min(0,y),v=Math.min(0,_)}return 1},l=-1,c=t,u=0;for(let d of[e,this.tightest]){for(let p=0;p<=20;p++)for(let x of p?[this.side||1,-(this.side||1)]:[0]){let g=t+x*p*.155,m=h(g,d),f=m-p*.004-(x&&x!==this.side?.03:0)+(m<.2?.2*Math.min(0,this.headSpace(g)):0);if(f>l&&(l=f,c=g,u=m,x&&(this.turning=x)),m===1&&(!p||x===this.side||!this.side))return this.side=p?x:0,{goal:g,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:r=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let h=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),l=e??this.travel,c=1;if(o&&this.withdraw(t,l,i))return;if(o&&this.speed>.02||o&&i>0){let m=this.feel(l,h);if((m.goal!==l||m.tight)&&(e=l=m.goal,m.tight&&(h=this.tightest,i=Math.min(i,3.2),n=6)),i*=B(0,.5,m.clear),this.trapped=m.clear<.2&&this.speed<.5?(this.trapped||0)+t:m.clear>.6?0:this.trapped,m.clear<.6&&this.trapped>.12){let f=t*1.8;this.back(f),this.bend(l,f*1.5),this.travel=this.heading}c=B(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=bt(this.speed,i,i>this.speed?r:r*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=bt(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/h);let u=e==null?0:qt(l-this.travel),d=Q(u*7,-n,n);this.spin=bt(this.spin,d,14,t),this.travel=qt(this.travel+this.spin*t);let p=6.2+this.girth*3.4;this.phase+=this.speed*t*lt/p,this.amp=bt(this.amp??0,s*(1-.75*B(.25,1.3,Math.abs(u)))*B(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,g=this.speed*t;for(;g>1e-6;){let m=Math.min(g,ii*.8);this.bend(x,m),this.advance(Math.cos(this.heading)*m,Math.sin(this.heading)*m,o),g-=m}Math.abs(qt(this.travel-this.heading))>.9&&(this.travel=qt(this.heading+Q(qt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=bt(this.speed,3.4,6,t);let s=this.speed*t,r=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+Q(qt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==r&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],r=Math.hypot(this.pos.x-n,this.pos.z-s);if(r>i){this.pos.x+=(n-this.pos.x)/r*i,this.pos.z+=(s-this.pos.z)/r*i,this.rem=r-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=r,this.at=(this.at-1+We)%We}}bend(t,e){this.heading=qt(this.heading+Q(qt(t-this.heading),-e/this.tightest,e/this.tightest));let i=this.behind||(this.behind={}),n=this.girth*2;this.path(n,i);let s=this.pos.x-i.x,r=this.pos.z-i.z;if(s*s+r*r>.04){let o=Math.atan2(r,s),h=n/this.tightest*.62;this.heading=qt(o+Q(qt(this.heading-o),-h,h))}}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let h=this.pos.x-n,l=this.pos.z-s,c=Math.hypot(h,l),u=Math.hypot(t,e);if(c>.002&&h*Math.cos(this.heading)+l*Math.sin(this.heading)<-.3*c){this.pos.x=n,this.pos.z=s,this.back(Math.min(c,.12),this.slack>1.1);return}c>u*.2&&this.bend(Math.atan2(l,h),u*1.5),c>u&&(this.pos.x=n+h/c*u,this.pos.z=s+l/c*u)}if(i&&this.blocked){let h=this.behind||(this.behind={}),l=this.pos.x,c=this.pos.z,u=Math.hypot(l-n,c-s);this.pos.x=n,this.pos.z=s,this.path(this.girth*2,h);let d=n-h.x,p=s-h.z;if(u>1e-5&&d*d+p*p>.04){let x=Math.atan2(p,d),g=qt(Math.atan2(c-s,l-n)-x),m=x+Q(g,-.85,.85),f=u*Math.max(0,Math.cos(g-Q(g,-.85,.85)));if(f<u*.2){this.back(Math.min(u,.12),this.slack>1.1);return}this.pos.x=n+Math.cos(m)*f,this.pos.z=s+Math.sin(m)*f}else this.pos.x=l,this.pos.z=c}let r=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=r,this.drag+=r;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=ii;){let h=ii/o,l=q(this.px[this.at],this.pos.x,h),c=q(this.pz[this.at],this.pos.z,h);this.at=(this.at+1)%We,this.px[this.at]=l,this.pz[this.at]=c,this.p3.set(this.here,this.at*6),o-=ii}this.rem=o}get gather(){let t=Math.min(Vf,this.length*.55),e=t/Gf/lt/(this.girth*1.75),i=1,n={},s={};for(let r=0;r<t;r+=.75)this.path(r,n),this.path(r+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*q(.2,1,B(.7,.97,i))}touches(t,e,i,n){let s={};for(let r=n;r<this.length-.4;r+=.2)if(this.path(r,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(r)*.8)**2)return r;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=bt(this.swim||0,B(-.12,-.42,this.terrain.over(e.x,e.z)-dt),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=bt(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?bt(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),ru.value=Math.max(this.wetness,te.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=bt(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=bt(this.lift,this.liftTo,7,t),this.stretch=bt(this.stretch,1,4.5,t),!this.high&&this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t),this.shed=this.moult.update(t)||this.shed;let i={};for(let n=0;n<this.length;n+=.7)this.path3(n,i),!(i.on>.5&&i.y>this.terrain.height(i.x,i.z)+.4)&&this.trail.press(i.x,i.z,this.radius(n)+.75,Q(this.radius(n)*2.2))}dive(t){let e=this.snout,i=dt-Math.max(this.terrain.over(e.x,e.z),this.terrain.over(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,r=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=bt(this.fall,Q((r-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=Q(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=B(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,r=this.r,o=this.s,h=this.slack,l=Math.min(Vf,i*.55),c=l/(l+h),u={},d=this.terrain,p=Gf,x=(l+h)*c/p,g=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*B(0,.7,h),m=Math.cos(this.headYaw),f=Math.sin(this.headYaw);for(let U=0;U<=e;U++){let V=U/e,j=i*(V*.82+V*V*.18);o[U]=j,r[U]=this.radius(j),this.path((j<l+h?j*c:j-h)*this.stretch,u),n[U*3]=u.x,n[U*3+2]=u.z}let v=this.tree||(this.tree=new Float32Array(4096*8)),M=this.free||(this.free=new Uint8Array(4096));if(this.climbing=!1,M.fill(0),this.high||this.route||this.climbed){for(let U=0;U<=e;U++){let V=U*8,j=o[U];if(this.path3(j<l+h?j*c:j-h,u),v[V+6]=u.on,!(u.on>0))continue;this.climbing=!0;let nt=r[U]*An,X=this.hang*(1-u.k)*Math.max(0,1-j/2.6)**2,tt=this.time;v[V]=u.x+u.nx*nt+X*It(tt*.33,41)*.26,v[V+1]=u.y+u.ny*nt+X*It(tt*.27,47)*.14,v[V+2]=u.z+u.nz*nt+X*It(tt*.31,53)*.26,v[V+3]=u.nx,v[V+4]=u.ny,v[V+5]=u.nz,v[V+7]=u.k,u.on>.5&&u.y>d.height(u.x,u.z)+.8&&(M[U]=1)}this.climbed=this.climbing}if(this.high=this.climbing?v[6]:0,h>.02){let U=[],V=[];for(let j=0;j<=e&&o[j]<l+h;j++){let nt=Math.max(2,Math.round(.7*e/i)),X=Math.max(0,j-nt),tt=Math.min(e,j+nt),ht=n[X*3]-n[tt*3],N=n[X*3+2]-n[tt*3+2],gt=Math.hypot(ht,N)||1,vt=o[j]/(l+h),yt=g*Math.sin(vt*p*lt)*B(0,.25,vt)*B(1,.75,vt);yt=this.fit(j,nt,yt),U.push(-N/gt*yt),V.push(ht/gt*yt)}U.forEach((j,nt)=>{n[nt*3]+=j,n[nt*3+2]+=V[nt]})}{let U=this.deep||(this.deep=new Float32Array(4096)),V=!1;for(let j=0;j<=e;j++)U[j]=B(-.15,-.5,Math.max(d.groundHeight(n[j*3],n[j*3+2]),d.backs?.length?d.back(n[j*3],n[j*3+2]):-99)-dt),V||(V=U[j]>0);if(this.floating=V,V){let j=[],nt=.35+.65*B(.3,3,this.speed);for(let X=0;X<=e;X++){if(!U[X]){j.push(0,0);continue}let tt=Math.max(0,X-1)*3,ht=Math.min(e,X+1)*3,N=n[tt]-n[ht],gt=n[tt+2]-n[ht+2],vt=Math.hypot(N,gt)||1,yt=U[X]*nt*(.1+.2*o[X]/i)*B(1,4,o[X])*Math.sin(o[X]*1.25-this.stroke)*(1-this.dead),mt=this.fit(X,9,yt);j.push(-gt/vt*mt,N/vt*mt)}for(let X=0;X<=e;X++)n[X*3]+=j[X*2],n[X*3+2]+=j[X*2+1]}}let y=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(y,Math.min(y*2.1,i*.46)),w=U=>{let V=2;for(;V<e-3&&o[V]<U;)V++;return V},A=U=>{let V=n[U*3],j=n[U*3+2],nt=n[(U+2)*3]-n[(U-2)*3],X=n[(U+2)*3+2]-n[(U-2)*3+2],tt=Math.min(o[U],Math.hypot(V-this.pos.x,j-this.pos.z)*1.15),ht=tt/(Math.hypot(nt,X)||1);return[V,j,nt*ht,X*ht,tt]},C=U=>{let[V,j,nt,X,tt]=A(U),ht=this.pos.x,N=this.pos.z,gt=Math.atan2(-f,-m),vt=0;for(let yt=1;yt<=12;yt++){let mt=yt/12,Kt=ya(this.pos.x,-m*tt,V,nt,mt),Tt=ya(this.pos.z,-f*tt,j,X,mt),Bt=Math.atan2(Tt-N,Kt-ht);vt=Math.max(vt,Math.abs(qt(Bt-gt))/Math.max(.02,Math.hypot(Kt-ht,Tt-N))*this.girth*.72),gt=Bt,ht=Kt,N=Tt}return vt},S=y,b=1e9;for(let U=0;U<=5;U++){let V=q(y,_,U/5),j=C(w(V))+U*.02;if(j<b&&(b=j,S=V),j<.42)break}this.reach=t&&this.reach?this.reach+Q((S-this.reach)*6,-1.6,1.6)*t:S;let E=this.nk=w(Q(this.reach,y,_)),T=o[E];{let[U,V,j,nt,X]=A(E),tt=1;for(let ht=0;ht<E;ht++){let N=o[ht]/T;n[ht*3]=ya(this.pos.x,-m*X,U,j*tt,N),n[ht*3+2]=ya(this.pos.z,-f*X,V,nt*tt,N)}}this.ease(h>.02?12:5),this.part(),this.press(),this.ease(this.aside_?5:1),this.part();let I=this.held;for(let U=0;U<=e;U++){let V=n[U*3],j=n[U*3+2],nt=Math.max(0,U-1)*3,X=Math.min(e,U+1)*3,tt=n[nt]-n[X],ht=n[nt+2]-n[X+2],N=Math.hypot(tt,ht)||1,gt=r[U]*.6/N,vt=Math.max(d.height(V,j),d.height(V-ht*gt,j+tt*gt)-r[U]*.16,d.height(V+ht*gt,j-tt*gt)-r[U]*.16);if(s[U]=vt+r[U]*.7,I&&(s[U]=Math.max(s[U],I.low-Math.max(0,Math.abs(o[U]-I.s)-.2)*.5)),(this.bed||(this.bed=new Float32Array(4096)))[U]=s[U],d.backs?.length&&!M[U]&&(this.bed[U]=Math.max(s[U],d.back(V,j)+r[U]*.8,d.back(V-ht*gt,j+tt*gt)+r[U]*.6,d.back(V+ht*gt,j-tt*gt)+r[U]*.6)),this.floating){let yt=o[U],mt=B(.4,3.4,yt),Kt=dt+q(.13*this.headLength,-r[U]*(.5+.22*yt/i+.22*this.rest),mt)+(.022+.02*mt)*Math.sin(this.time*1.7-yt*.75)-this.dead*.25*mt;this.under&&(this.sink[U]=Math.min(this.sink[U],Math.max(0,Kt-s[U]))),s[U]=Math.max(s[U],Kt-(this.under?this.sink[U]:0))}}if(this.sunk>0||this.under){let U=this.sink||(this.sink=new Float32Array(4096)),V=this.sinkS||(this.sinkS=new Float32Array(4096)),j=this.sinkWas||(this.sinkWas=new Float32Array(4096)),nt=Math.max(0,this.odometer-(this.sunkAt??this.odometer));j.set(U);let X=0;for(let tt=0,ht=0;tt<=e;tt++){let N=o[tt]-nt;for(;ht<e-1&&V[ht+1]<N;)ht++;let gt=N<=0?this.sunk:q(j[ht],j[ht+1],Q((N-V[ht])/(V[ht+1]-V[ht]||1))),vt=this.sunk+3*B(1.5,9,o[tt])*B(.2,1,this.sunk);U[tt]=gt+(vt-gt)*(1-Math.exp(-t*5/(1+o[tt]*.5))),X=Math.max(X,U[tt])}U[0]=this.sunk,V.set(o),this.under=X>.004,this.under||U.fill(0)}this.sunkAt=this.odometer;let L=this.base||(this.base=new Float32Array(e+1));L.set(s);let R=this.overlap?this.crest(this.peaks||(this.peaks=[])):-99,P=this.steep=(d.backs||[]).reduce((U,V)=>Math.max(U,q(1,.62,B(-4,0,V.gap??0))),.62);if(R>-90&&(this.bed[0]=Math.max(this.bed[0],R)),!this.floating&&d.backs?.length)for(let U=0;U<=e;U++)s[U]=Math.max(s[U],this.bed[U]);if(this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let U=e;U>=0;U--){let V=n[U*3],j=n[U*3+2],nt=s[U];for(let X=U+4;X<=e;X+=2){if(o[X]-o[U]<r[U]*5+1||M[U]||M[X])continue;let tt=n[X*3]-V,ht=n[X*3+2]-j,N=r[U]+r[X]+(o[U]<1.5?this.speed*.05:0),gt=tt*tt+ht*ht;if(gt<N*N){let vt=s[X]+Math.sqrt(1-gt/(N*N))*(r[U]*.7+r[X]*1.02);vt>nt&&(nt=vt)}}s[U]=nt,U<e&&(s[U]=Math.max(s[U],s[U+1]-(o[U+1]-o[U])*P))}this.overlap&&(s[0]=this.climb(s[0]),R>-90&&this.brow.push(...this.peaks));for(let U=1;U<=e;U++)s[U]=Math.max(s[U],s[U-1]-(o[U]-o[U-1])*P)}let D=this.floating&&this.overlap,F=this.lifts||(this.lifts=new Float32Array(e+1)),H=this.was||(this.was=new Float32Array(e+1)),W=this.wasS||(this.wasS=new Float32Array(e+1)),Z=this.odometer-(this.seen??this.odometer),et=t&&!D?1-Math.exp(-(this.dart?34:h>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let U=0,V=0;U<=e;U++){let j=o[U]-Z;for(;V<e-1&&W[V+1]<j;)V++;let nt=j<=0||!W[e]?0:Q((j-W[V])/(W[V+1]-W[V]||1)),X=j<=0?H[0]:q(H[V],H[V+1],nt);F[U]=X+(s[U]-L[U]-X)*et,s[U]=L[U]+F[U]}let ot=this.rests||(this.rests=new Float32Array(e+1));ot.set(s),H.set(F),W.set(o);{let U=this.tmp;U.set(s);for(let V=0;V<=e;V++){let j=.42/r[V];for(let nt of[-1,1])for(let X=V+nt;X>=0&&X<=e;X+=nt){let tt=Math.abs(o[X]-o[V]);if(tt>1.3)break;let ht=U[X]-tt*tt*j;ht>s[V]&&(s[V]=ht)}}}this.raw.set(s);let pt=this.tmp,ft=Math.round(Q((.2/(i/e))**2*2,5,24));for(let U=0;U<ft;U++){pt.set(s);for(let V=1;V<e;V++)s[V]=pt[V-1]*.25+pt[V]*.5+pt[V+1]*.25}for(let U=0;U<=e;U++)s[U]=Math.max(s[U],this.raw[U]-.035);if(D)for(let U=0;U<3;U++){this.apart(),this.bound(),pt.set(s);for(let V=1;V<e;V++)s[V]=Math.max(this.bed[V],pt[V-1]*.25+pt[V]*.5+pt[V+1]*.25)}D&&(t&&this.calm(t),ot.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let U=0;U<=e;U++)o[U]<3.6&&(s[U]+=this.lift*(1-o[U]/3.6)**2);{let U=w(y),V=o[U],j=s[0],nt=s[U],X=(s[U+2]-s[U-2])/(o[U+2]-o[U-2])*V,tt=-Math.tan(this.pitch)*V;for(let ht=1;ht<U;ht++){let N=Math.max(ya(j,tt,nt,X,o[ht]/V),ot[ht]-r[ht]*.12);s[ht]=D?Math.min(N,ot[ht]+this.lift*(1-o[ht]/3.6)**2+r[ht]*.12+Math.max(0,.5-o[ht])*.3):N}}if(I&&I.k>0){let U=1;for(;U<e-1&&o[U]<I.s;)U++;let V=(I.y-s[U])*I.k;for(let j=1;j<=e;j++){let nt=Math.abs(o[j]-I.s)/3.2;nt<1&&(s[j]=Math.max(this.bed[j],s[j]+V*(1-nt*nt)**2*B(0,1.2,o[j])))}}if(this.climbing)for(let U=0;U<=e;U++){let V=U*8,j=v[V+6];j>0&&(n[U*3]=q(n[U*3],v[V],j),n[U*3+2]=q(n[U*3+2],v[V+2],j),s[U]=q(s[U],v[V+1],j))}for(let U=0;U<=e;U++)n[U*3+1]=s[U];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let r=n*(1+.6*B(0,3,this.s[s]));e[s]=Math.max(this.bed[s],Q(e[s],i[s]-r,i[s]+r))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let r=0;r<this.met;r+=3){let o=s[r],h=s[r+1],l=s[r+2]-(e[o]-e[h]);if(l<=0)continue;let c=t?0:Math.min(Math.max(0,e[h]-i[h])*n[h],l*(.5+.4*B(-.9,-.3,e[o]-dt)));e[h]-=c,e[o]+=l-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,r=this.s,o=this.bed,h=this.deep,l=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,d=this.brow||(this.brow=[]),p=0;d.length=0;let x=this.layN===e,g=this.odometer-(this.laid??this.odometer);for(let v=0,M=0;v<=e;v++){let y=r[v]-g;if(!x||y<=0){l[v]=x?this.lay[0]:n[v];continue}for(;M<e-1&&this.layS[M+1]<y;)M++;l[v]=q(this.lay[M],this.lay[M+1],Q((y-this.layS[M])/(this.layS[M+1]-this.layS[M]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let M=0;M<=e;M++){let y=q(1,v,h[M]*B(.3,2,r[M]));n[M]=Math.max(o[M],q(l[M],n[M],y))}}let m=(v,M,y)=>{c[p++]=v,c[p++]=M,c[p++]=y};for(let v=0;v<=e;v+=2)for(let M=v+4;M<=e;M+=2){if(r[M]-r[v]<s[v]*5+1||this.free[v]||this.free[M])continue;let y=s[v]+s[M]+.04,_=i[M*3]-i[v*3];if(_>y||_<-y)continue;let w=i[M*3+2]-i[v*3+2],A=_*_+w*w;A>=y*y||m(v,M,Math.sqrt(1-A/(y*y))*(s[v]*.74+s[M]*1.02))}{let v=0;for(;v<e&&r[v]<this.girth*5+1;)v++;let M=Math.cos(this.headYaw),y=Math.sin(this.headYaw),_=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let w=0;w<=_;w+=.12){let A=w/u,C=u*(A<.6?.3:A<1?q(.3,.14,(A-.6)/.4):.24),S=i[0]+M*w,b=i[2]+y*w;for(let E=v;E<=e;E+=2){if(this.free[E])continue;let T=C+s[E]+.03,I=i[E*3]-S,L=i[E*3+2]-b,R=I*I+L*L;if(R>=T*T)continue;let P=Math.sqrt(1-R/(T*T))*(C*.6+s[E]+.03),D=Math.tan(Q(this.pitch,-.6,.6))*Math.min(w,u);m(0,E,P-Math.max(0,w-u)*.5-D),w<=u&&d.push(w,E,P)}}}this.met=p,this.known=x;for(let v=0;v<14;v++){let M=v>7;this.apart(M),this.bound();for(let y=0;y<=e;y++)n[y]=Math.max(o[y],h[y]>.5?Math.min(n[y],dt+.8):n[y]);if(M||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(r[y]-r[y-1])*this.steepest);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(r[y+1]-r[y])*this.steepest)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(r[y]-r[y-1])*this.steepest));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(r[y+1]-r[y])*this.steepest))}}let f=0;for(let v=0;v<d.length;v+=3)d[f++]=d[v],d[f++]=n[d[v+1]]+d[v+2];d.length=f,d.push(...this.peaks)}crest(t){let e=this.terrain,i=this.headLength,n=Math.cos(this.headYaw),s=Math.sin(this.headYaw),r=i*1.05+1.1+this.speed*.3,o=this.pos.x,h=this.pos.z;t.length=0;let l=-99,c=e.hulk,u=e.backs?.length?e.backs:c?[c]:null;if(!u||this.high)return l;for(let d of u.includes(c)||!c?u:[...u,c])if(!(Math.hypot(d.x-o,d.z-h)>7*d.size+r||!d.grounded&&this.y[0]<d.axis(o,h)))for(let p=0;p<=r;p+=.12){let x=p/i,g=i*(x<.6?.3:x<1?q(.3,.14,(x-.6)/.4):.2),m=o+n*p,f=h+s*p,v=Math.max(d.crown(m,f),d.crown(m-s*g*.7,f+n*g*.7),d.crown(m+s*g*.7,f-n*g*.7));if(v<-90)continue;let M=v+g*.6+.03;p<=i&&t.push(p,M),l=Math.max(l,M-p*.75)}return l}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,r=this.rings,o=this.headLength,h=Math.cos(this.headYaw),l=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let d=0;for(;d<r&&s[d]<this.girth*5+1;)d++;let p=this.ahead?0:Q(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],g=e[2],m=this.headYaw;for(let f=0;f<=c;f+=.12){f<=o?(x=e[0]+h*f,g=e[2]+l*f):(m+=p*.12,x+=Math.cos(m)*.12,g+=Math.sin(m)*.12);let v=f/o,M=o*(v<.6?.3:v<1?q(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let _=d;_<=r;_+=2){if(this.free[_])continue;let w=e[_*3]-x,A=e[_*3+2]-g,C=M+n[_]+.03,S=w*w+A*A;S<C*C&&(y=Math.max(y,Math.max(i[_],e[_*3+1]||0)+Math.sqrt(1-S/(C*C))*(M*.6+n[_]+.03)))}y<-8||(f<=o&&u.push(f,y),t=Math.max(t,y-f*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let r=0;r<=9;r++)for(let o of r?[this.swerve||1,-(this.swerve||1)]:[1]){let h=t+o*r*.22,l=this.pos.x,c=this.pos.z,u=this.travel,d=0;for(;d<e&&(u+=Q(qt(h-u),-.3,.3),l+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(l,c,this.girth+.3,s));d+=.6);if(d-r*.05>i&&(i=d-r*.05,n=h,r&&(this.turned=o)),d>=e)return this.swerve=r?o:0,h}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,r=Q(t,e,s-e),o=(r-e)*3,h=r*3,l=(r+e)*3,c=n[h]-n[o],u=n[h+2]-n[o+2],d=n[l]-n[h],p=n[l+2]-n[h+2],x=(Math.hypot(c,u)+Math.hypot(d,p))/2||1,g=Math.abs(Math.atan2(c*p-u*d,c*d+u*p))/x,m=Math.min(Math.max(0,this.terrain.still(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,g));return m*Math.tanh(i/Math.max(m,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),r=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let h=1;h<e;h++){let l=Math.min(s,h,e-h),c=(h-l)*3,u=h*3,d=(h+l)*3,p=i[u]-i[c],x=i[u+2]-i[c+2],g=i[d]-i[u],m=i[d+2]-i[u+2],f=Math.hypot(p,x),v=Math.hypot(g,m),M=Math.abs(Math.atan2(p*m-x*g,p*g+x*m))/((f+v)/2||1)*n[h],y=.55*B(.62,1.1,M);r[h*2]=i[u]+((i[c]+i[d])/2-i[u])*y,r[h*2+1]=i[u+2]+((i[c+2]+i[d+2])/2-i[u+2])*y}for(let h=1;h<e;h++)i[h*3]=r[h*2],i[h*3+2]=r[h*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let r=1;r<=t;r++){let o=r*3,h=i[r]*1.03+.03-n.still(e[o],e[o+2]);h>0&&(n.away(e[o],e[o+2],s,!0),e[o]+=s.x*h,e[o+2]+=s.z*h)}}press(){let t=this.terrain.hulk,e=this.rings,i=this.c,n=this.s,s=this.r,r=this.held;if(this.crossed=this.aside_=!1,r)for(let b=0;b<=e;b++){let E=Math.abs(n[b]-r.s)/2.2;if(E<1){let T=(1-E*E)**2*B(0,.8,n[b]);i[b*3]+=r.x*T,i[b*3+2]+=r.z*T}}if(!t)return;t.press.x=t.press.y=t.press.z=0;let o=t.p,h=t.w,l=t.h,c=t.grounded?1:o.length-1,u=6.5*t.size,d=this.over||(this.over=new Float32Array(4096)),p=this.below||(this.below=new Float32Array(4096)),x=this.shift||(this.shift=new Float32Array(8192)),g=this.shoved||(this.shoved=new Float32Array(8192)),m=this.hit||(this.hit=new Float32Array(4096*6)),f=this.y,v=!1;for(let b=0;b<=e;b++){let E=i[b*3],T=i[b*3+2],I=b*6;if(m[I]=0,Math.abs(E-t.x)>u||Math.abs(T-t.z)>u)continue;let L=1,R=t.grip&&Math.abs(n[b]-t.grip.s)<t.grip.room;for(let P=R?1:0;P<c;P++){let D=o[P],F=o[P+1],H=F.x-D.x,W=F.z-D.z,Z=Q(((E-D.x)*H+(T-D.z)*W)/(H*H+W*W+1e-6)),et=E-D.x-H*Z,ot=T-D.z-W*Z,pt=Math.hypot(et,ot),ft=q(h[P],h[P+1],Z)+s[b]+.03,U=pt/ft;U>=L||(L=U,m[I]=ft,m[I+1]=pt,m[I+2]=et,m[I+3]=ot,m[I+4]=q(D.y,F.y,Z),m[I+5]=(q(l[P],l[P+1],Z)+s[b]*.92)*Math.sign(H*ot-W*et||1),v=!0)}}if(!v)return;d.fill(-99,0,e+1),p.fill(99,0,e+1),g.fill(0,0,(e+1)*2);let M=0,y=0,_=0,w=0;for(let b=0;b<=e;b++){if(!m[b*6])continue;let E=b,T=0,I=0,L=0;for(;E<e&&m[(E+1)*6];)E++;for(let R=b;R<=E;R++){let P=R*6,D=Math.abs(m[P+5]),F=(f[R]-m[P+4])/D;R>b&&m[P+5]*m[P-1]<0&&m[P+1]<m[P]*.7&&T++,I+=F,L=Math.max(L,1-Math.hypot(m[P+1]/m[P],F))}if(this.floating&&(T||L<=.02||I/(E-b+1)>.3)){let R=I>=0;if(!R)for(let P=b;P<=E;P++){let D=P*6;if(m[D+4]-Math.abs(m[D+5])*Math.sqrt(1-Math.min(1,(m[D+1]/m[D])**2))<this.terrain.groundHeight(i[P*3],i[P*3+2])+s[P]*.6){R=I>-.25*(E-b+1);break}}for(let P=b;P<=E;P++){let D=P*6,F=Math.abs(m[D+5])*Math.sqrt(Math.max(0,1-(m[D+1]/m[D])**2));R?d[P]=m[D+4]+F:p[P]=m[D+4]-F,w+=Math.max(0,R?d[P]-f[P]:f[P]-p[P])*(R?-1:1)}this.crossed=!0}else{let R=0,P=0;for(let D=b;D<=E;D++){let F=D*6,H=m[F+1]||.001,W=1-H/m[F];R+=m[F+2]/H*W,P+=m[F+3]/H*W}{let D=Math.hypot(R,P)||1;R/=D,P/=D}for(let D=b;D<=E;D++){let F=D*6,H=Math.min(1,Math.abs((f[D]-m[F+4])/m[F+5])),W=m[F]*Math.sqrt(1-H*H),Z=m[F+2],et=m[F+3],ot=Z*R+et*P,pt=Math.sqrt(Math.max(0,W*W-Math.max(0,Z*Z+et*et-ot*ot)))-ot;m[F+1]>=W||pt<=0||(g[D*2]=R*pt,g[D*2+1]=P*pt,y-=g[D*2],_-=g[D*2+1],M++)}}b=E}let A=Math.max(1,e/this.length);if(t.press.y=Q(w/A,-.5,.5),!M)return;this.aside_=!0,t.press.x=y/Math.max(M,A),t.press.z=_/Math.max(M,A);let C=Math.max(1,Math.round(.3*e/this.length)),S=this.shoving||(this.shoving=new Float32Array(8192));x.set(g.subarray(0,(e+1)*2));for(let b=0;b<44;b++){for(let E=0;E<=e;E++){let T=Math.max(0,E-C)*2,I=Math.min(e,E+C)*2,L=E*2,R=x[L]*.4+(x[T]+x[I])*.3,P=x[L+1]*.4+(x[T+1]+x[I+1])*.3,D=Math.hypot(g[L],g[L+1]);if(D>0){let F=g[L]/D,H=g[L+1]/D,W=D-R*F-P*H;W>0&&(R+=F*W,P+=H*W)}S[L]=R,S[L+1]=P}x.set(S.subarray(0,(e+1)*2))}for(let b=0;b<=e;b++){let E=B(0,1.4,n[b]);i[b*3]+=x[b*2]*E,i[b*3+2]+=x[b*2+1]*E}}bound(){if(!this.crossed)return;let t=this.y,e=this.bed;for(let i=0;i<=this.rings;i++)this.over[i]>-90?t[i]=Math.max(t[i],this.over[i]):this.below[i]<90&&(t[i]=Math.max(e[i],Math.min(t[i],this.below[i])))}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),r=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let h=0;h<=t;h++){r[h*2]=o;let l=e[h*3],c=e[h*3+1],u=e[h*3+2],d=n[h]*5+1,p=(n[h]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let g=e[x*3]-l;if(g>p||g<-p)continue;let m=e[x*3+2]-u;if(m>p||m<-p||Math.abs(i[x]-i[h])<d)continue;let f=e[x*3+1]-c;g*g+f*f+m*m<p*p&&(s[o++]=x)}r[h*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,r=this.r,o=this.eased,h=this.way||(this.way=new Float32Array(4096*3)),l=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),d=1;for(;d<t&&s[d]<5;)d++;for(let g=0,m=!0;g<14&&m;g++){let f=Math.max(1,u>>g%3);m=g%3<2&&g>2?m:!1;for(let v=1;v<d;v++){let M=Math.min(f,i-v),y=v*3,_=(v+M)*3,w=0,A=0,C=0,S=v-M;for(let L=0;L<3;L++){let R=S>=0?n[S*3+L]:n[L]-e[L]*S*c,P=n[y+L]-R,D=n[_+L]-n[y+L];o[y+L]=(R+n[_+L])/2,w+=P*D,A+=P*P,C+=D*D}A=Math.sqrt(A),C=Math.sqrt(C);let b=Q(w/(A*C||1),-1,1),E=.4+.22*B(2,4,s[v]),T=2*(1-b)*(4*r[v]*r[v])/((A+C)**2||1),I=T<E*E?0:.6*B(E,E*1.9,Math.sqrt(T))*B(0,.3,s[v])*B(0,1.2,s[d]-s[v])*(this.climbing?1-this.tree[v*8+6]*B(.6,1.5,s[v]):1);I>0&&(m=!0);for(let L=0;L<3;L++)o[y+L]=q(n[y+L],o[y+L],I)}for(let v=3;v<d*3;v++)n[v]=o[v]}{let g={},m=this.terrain;for(let f=1;f<d;f++){let v=f*3,M=(r[f]*1.03+.02-m.still(n[v],n[v+2]))*B(.1,.9,s[f])*(this.climbing?1-this.tree[f*8+6]:1);M>0&&(m.away(n[v],n[v+2],g,!0),n[v]+=g.x*M,n[v+2]+=g.z*M)}}for(let g=1;g<d;g++){let m=Math.max(this.terrain.over(n[g*3],n[g*3+2]),-9)+r[g]*.6;n[g*3+1]<m&&(n[g*3+1]=q(n[g*3+1],m,B(.1,.8,s[g])))}for(let g=0;g<4;g++){let m=n[0],f=n[1],v=n[2];for(let M=1;M<d;M++){let y=M*3,_=.25*B(0,.25,s[M])*B(0,.8,s[d]-s[M]),w=n[y],A=n[y+1],C=n[y+2];n[y]+=(m+n[y+3]-2*w)*_,n[y+1]+=(f+n[y+4]-2*A)*_,n[y+2]+=(v+n[y+5]-2*C)*_,m=w,f=A,v=C}}let p=Math.min(i-1,t+u*2);for(let g=0;g<=p;g++){let m=Math.max(0,g-1)*3,f=(g+1)*3,v=n[m]-n[f],M=n[m+1]-n[f+1],y=n[m+2]-n[f+2],_=Math.hypot(v,M,y)||1;h[g*3]=v/_,h[g*3+1]=M/_,h[g*3+2]=y/_}for(let g=0;g<2;g++){for(let m=0;m<3;m++){let f=0;for(let v=0;v<=p;v++)f+=h[v*3+m],l[v*3+m]=f}for(let m=0;m<t;m++){let f=Math.min(u,p-m),v=m-f-1,M=B(0,.5,s[t]-s[m]),y=0;for(let _=0;_<3;_++){let w=l[(m+f)*3+_]-(v>=0?l[v*3+_]:(v+1)*e[_]);o[m*3+_]=q(h[m*3+_],w/(2*f+1),M),y+=o[m*3+_]**2}y=Math.sqrt(y)||1;for(let _=0;_<3;_++)o[m*3+_]/=y}for(let m=0;m<t*3;m++)h[m]=o[m]}let x=[e[0]-h[0],e[1]-h[1],e[2]-h[2]];for(let g=0;g<t;g++){let m=1-B(.05,1.3,s[g]),f=0;for(let v=0;v<3;v++)h[g*3+v]+=x[v]*m,f+=h[g*3+v]**2;f=Math.sqrt(f)||1;for(let v=0;v<3;v++)h[g*3+v]/=f}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,r=this.terrain,o=this.headLength,h=this.head.matrix.elements,l=this.head.position,c=1-B(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=E=>1-B(.06*o,.06*o+.95,E),p=Math.min(16,this.length*.92),x=[h[8]/o,h[9]/o,h[10]/o],g=this.pin||(this.pin=new Float32Array(3)),m=1;for(;m<t-2&&s[m]<p;)m++;for(let E=0;E<3;E++)g[E]=l.getComponent(E)-e[E];for(let E=0;E<=m;E++){let T=1-B(0,1.9,s[E]),I=d(s[E])**3;for(let L=0;L<3;L++){let R=e[E*3+L]+g[L]*T;e[E*3+L]=q(R,l.getComponent(L)-x[L]*s[E],I)}}this.supple(m,x);for(let E=0;E<=t;E++)u[E]=q(n[E],Ps.w*o,d(s[E]));this.touching();let f=this.mesh.geometry,v=f.attributes.aTouch.array,M=this.beside,y=f.attributes.position.array,_=f.attributes.normal.array,w=f.attributes.uv.array,A=this.shade.geometry.attributes.position.array,C=this.shade.geometry.attributes.color.array,S=this.section,b=Tr+1;for(let E=0;E<=t;E++){let T=Math.max(0,E-1)*3,I=Math.min(t,E+1)*3,L=e[T]-e[I],R=e[T+1]-e[I+1],P=e[T+2]-e[I+2],D=Math.hypot(L,R,P)||1;L/=D,R/=D,P/=D,E<m&&(L=this.way[E*3],R=this.way[E*3+1],P=this.way[E*3+2]);let F=-P,H=0,W=L;D=Math.hypot(F,W)||1,F/=D,W/=D;let Z=-R*W,et=P*-F+L*W,ot=R*F;et<0&&(Z=-Z,et=-et,ot=-ot);let pt=E*8,ft=this.climbing?this.tree[pt+6]:0;if(ft>0){Z=q(Z,this.tree[pt+3],ft),et=q(et,this.tree[pt+4],ft),ot=q(ot,this.tree[pt+5],ft);let z=Z*L+et*R+ot*P;Z-=z*L,et-=z*R,ot-=z*P,D=Math.hypot(Z,et,ot)||1,Z/=D,et/=D,ot/=D,F=R*ot-P*et,H=P*Z-L*ot,W=L*et-R*Z}let U=d(s[E]);if(U>0&&this.dead){let z=this.dead*.5*U,$=Math.cos(z),it=Math.sin(z),ct=F,st=H,Dt=W;F=ct*$-Z*it,H=st*$-et*it,W=Dt*$-ot*it,Z=Z*$+ct*it,et=et*$+st*it,ot=ot*$+Dt*it}let V=Math.max(0,E-1),j=Math.min(t,E+1),nt=Q((u[j]-u[V])/(s[j]-s[V]||1),-.7,.7),X=o*(s[E]<.05*o?.97:.997),tt=Math.max(0,E-4)*3,ht=Math.min(t,E+4)*3,N=qt(Math.atan2(e[tt+2]-e[E*3+2],e[tt]-e[E*3])-Math.atan2(e[E*3+2]-e[ht+2],e[E*3]-e[ht]))||0,gt=E>4&&E<t-4?Q(N*.16,-.09,.09)*(1-ft):0,vt=1+(.012+.014*c)*Math.sin(this.time*1.5)*B(1,3,s[E])*B(11,5,s[E])+.013*(1-c)*Math.sin(s[E]*2.6+this.odometer*1.4)*B(1.4,3,s[E]),yt=n[E]*vt*this.squeeze(s[E]),mt=e[E*3],Kt=e[E*3+1],Tt=e[E*3+2],Bt=s[E]/.62,ce=r.over(mt,Tt);for(let z=0;z<b;z++){let $=S[z],it=E*b+z,ct=1+gt*$.x,st=$.x*yt*ct,Dt=$.y*yt,wt=$.nx,Lt=$.ny;if(U>0){let xt=z/Tr*lt,At=-Math.sin(xt),Xt=-Math.cos(xt),Wt=Xt<0?Ps.low:Ps.top;st=q(st,At*Ps.w*X,U),Dt=q(Dt,Xt*Wt*X,U),wt=q(wt,At,U),Lt=q(Lt,Xt,U)}y[it*3]=mt+F*st+Z*Dt,y[it*3+1]=Kt+H*st+et*Dt,y[it*3+2]=Tt+W*st+ot*Dt,_[it*3]=F*wt+Z*Lt+L*nt,_[it*3+1]=H*wt+et*Lt+R*nt,_[it*3+2]=W*wt+ot*Lt+P*nt,w[it*2]=z/Tr*5,w[it*2+1]=Bt;let kt=.8*Q(1-(y[it*3+1]-ce)/(n[E]*.5))*Q(.35-Lt*1.2);ft>0&&(kt=Math.max(kt,.85*ft*this.tree[pt+7]*Q(-Lt*1.35-.05)));for(let xt=M[E*2];xt<M[E*2+1];xt++){let At=this.pairs[xt]*3,Xt=Math.hypot(y[it*3]-e[At],(y[it*3+1]-e[At+1])*1.08,y[it*3+2]-e[At+2])-n[At/3];kt=Math.max(kt,Q(1-Xt/(n[E]*.6)))}v[it]=kt}let jt=i[E]<dt-.4,O=.62*B(1.4,.1,i[E]-n[E]-(jt?ce:Math.max(ce,dt)))*(jt?.8:B(-.5,-.12,ce))*(E&&E<t?1:0);for(let z=0;z<5;z++){let $=(z-2)*.5*(n[E]*1.75+.06),it=mt+F*$-.1*n[E],ct=Tt+W*$+.1*n[E],st=E*5+z;A[st*3]=it,A[st*3+1]=r.over(it,ct)+.035,A[st*3+2]=ct,C[st*4]=C[st*4+1]=C[st*4+2]=0,C[st*4+3]=z===0||z===4?0:z===2?O:O*.72}}for(let E of["position","normal","uv","aTouch"])f.attributes[E].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}squeeze(t){let e=this.held;if(!e||!(e.k>0))return 1;let i=Math.abs(t-e.s);return i>1.1?1:1+e.k*(.055*B(.35,.62,i)*B(1.1,.7,i)-.085*B(.45,.12,i))}poseTree(t,e){let i=this.tree,n=this.c,s=this.headLength,r=this.up3||(this.up3=new G),o=this.side3||(this.side3=new G),h=this.to3||(this.to3=new G),l=this.head.position,c=this.route,u=this.ahead3||(this.ahead3={}),d=1;for(;d<this.rings&&this.s[d]<.5;)d++;if(r.set(i[3],i[4],i[5]),h.set(n[0]-n[d*3],n[1]-n[d*3+1],n[2]-n[d*3+2]).normalize(),c&&c.u<c.end-.2&&!this.hang){this.along(Math.min(c.end,c.u+.4),u);let m=this.r[0]*An;o.set(u.x+u[1]*m-n[0],u[0]+u[2]*m-n[1],u.z+u[3]*m-n[2]).normalize(),h.add(o).normalize()}if(this.lookAt){o.set(this.lookAt.x-l.x,(this.lookAt.y??0)+.15-l.y,this.lookAt.z-l.z).normalize();let m=Math.acos(Q(h.dot(o),-1,1));h.lerp(o,Math.min(1,.75/Math.max(m,.01))).normalize()}else this.hang&&(o.crossVectors(r,h),h.addScaledVector(o,It(this.time*.3,3)*.7*this.hang).addScaledVector(r,It(this.time*.23,13)*.3*this.hang).normalize());let p=this.way3||(this.way3=new G(Math.cos(this.headYaw),0,Math.sin(this.headYaw)));p.lerp(h,1-Math.exp(-(this.dart?30:9)*t)).normalize(),r.addScaledVector(p,-r.dot(p)).normalize(),o.crossVectors(r,p);let x=this.basis||(this.basis=new Gt),g=this.turn3||(this.turn3=new xi);g.setFromRotationMatrix(x.makeBasis(o,r,p)),this.head.quaternion.slerp(g,e),l.x=q(l.x,n[0]+r.x*.035*s,e),l.y=q(l.y,n[1]+r.y*.035*s,e),l.z=q(l.z,n[2]+r.z*.035*s,e),e>.5&&(Math.hypot(p.x,p.z)>.2&&(this.headYaw=vh(this.headYaw,Math.atan2(p.z,p.x),9*t)),this.pitch=0)}pose(t){let e=this.speed>.1?this.travel+qt(this.heading-this.travel)*.45+Q(this.spin*.07,-.35,.35)+It(this.time*.8,21)*.09:this.travel+It(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+Q(qt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+qt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),!this.high&&this.headSpace(this.headYaw)<0){let u=-9,d=this.headYaw;for(let p=0;p<=40;p++)for(let x of[1,-1]){let g=this.headYaw+x*p*.04,m=Math.min(0,this.headSpace(g))-Math.max(0,Math.abs(qt(g-this.travel))-1.1);m>u+1e-4&&(u=m,d=g)}this.headYaw=vh(this.headYaw,d,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.over(n.x,n.z),dt-.05-this.sunk),r=this.y[0]+.035*i,o=Math.atan2(s+i*.165-r,i*.7),h=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,l=Math.max(o,this.dead?-.4:Math.max(-.32-.3*B(0,.5,this.sunk),h)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+It(this.time*.4,9)*.05),c=l;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-r,this.brow[u]))));this.pitch=bt(this.pitch,c,c>l?24:12,t),this.head.position.set(this.pos.x,r,this.pos.z),this.head.scale.setScalar(i),Xf.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.high>0?this.poseTree(t,this.high):this.way3=null,this.headShade.position.set(q(this.pos.x,n.x,.5),s+.05,q(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=r-s<.8&&s>dt-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(Q(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,r=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let h=0;h<n;h++){let l=h/(n-1),c=Math.max(0,l-.58)/.42,u=(o?1:-1)*c*c*.1,d=.9+l*s,p=-.012+r*l*l*s*.8,x=q(.017,.004,l);for(let g=0;g<2;g++)i.setXYZ((o*n+h)*2+g,u+(g?x:-x),p,d)}i.needsUpdate=!0}};var jf=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function fv(a){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let h=0;h<420;h++){let l=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,l,c,c*.6,i()*3,0,lt),e.fill()}let s=new yi(t);s.mapping=sr,s.colorSpace=He;let r=new fr(a),o=r.fromEquirectangular(s).texture;return s.dispose(),r.dispose(),o}var au=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,g)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let m=n.createRadialGradient(10,62,4,30,62,g);m.addColorStop(0,"#0d3f9e"),m.addColorStop(.45,"#1f7df2"),m.addColorStop(.72,"#46b4ff"),m.addColorStop(.86,"#0c1c44"),m.addColorStop(1,"#08090d"),n.fillStyle=m,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let f=-4;f<6;f++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+f*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let r=new yi(i);r.colorSpace=He;let o=new Ot,h=[],l=[],c=[];for(let x of[-1,1]){let g=h.length/3;h.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),l.push(0,1,1,1,0,0,1,0),c.push(g,g+2,g+1,g+1,g+2,g+3)}o.setAttribute("position",new Et(h,3)),o.setAttribute("uv",new Et(l,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new ci(u,1).setUsage(ri)),this.phase=u;let d=le(new oe({map:r,side:de,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:r,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new Je(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let p=Pe(6);this.list=Array.from({length:e},()=>({a:p()*lt,x:p.range(-22,22),z:p.range(-14,14),y:p.range(1,2.6),t:p()*50,flap:0}))}update(t,e,i){let n=new Re,s=1-B(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((r,o)=>{r.t+=t;let h=B(.2,.7,It(r.t*.6,o));r.flap+=t*q(19,3,h),this.phase[o]=q(Math.sin(r.flap)*1.15+.3,.32,h*.8),r.a+=It(r.t*.55,o*7)*t*3.4;let l=Math.hypot(r.x-e.x,r.z-e.z);l>15&&(r.a+=Math.sin(Math.atan2(e.z-r.z,e.x-r.x)-r.a)*t*2.4),l>36&&(r.x=e.x+Math.cos(o*2.4)*24,r.z=e.z+Math.sin(o*2.4)*24),r.x+=Math.cos(r.a)*t*2.1,r.z+=Math.sin(r.a)*t*2.1;let c=Math.max(i.groundHeight(r.x,r.z),dt)+1.5+It(r.t*.4,o*3)*1.2+Math.sin(r.flap)*.05;r.y=bt(r.y,c,3,t),n.position.set(r.x,r.y,r.z),n.rotation.set(-.2,Math.PI/2-r.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},ou=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new Je(i[n],le(new on({map:e.map,side:de,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Re,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let r of this.list){r.t-=t;let o=1;if(r.state==="wait"){if(r.t<=0){let h=Math.random()*lt,l=2+Math.sqrt(Math.random())*13;r.x=e.x+Math.cos(h)*l,r.z=e.z+Math.sin(h)*l,r.y=7+Math.random()*3,r.a=Math.random()*lt,r.p=Math.random()*lt,r.size=.26+Math.random()*.24,r.rate=2.1+Math.random()*.9,r.state="fall",r.born=0}o=0}else if(r.state==="fall"){r.p+=t*r.rate,r.born+=t,o=B(0,.5,r.born);let h=Math.cos(r.p);r.x+=(Math.cos(r.a)*h*1.25+.28)*t,r.z+=(Math.sin(r.a)*h*1.25+.19)*t,r.y-=(.55+.75*h*h)*t,r.a+=t*.35,r.tip=Math.sin(r.p)*.75;let l=i.height(r.x,r.z),c=l<dt-.03,u=Math.max(l,dt)+.03;r.y<=u&&(r.y=u,r.state=c?"float":"rest",r.t=14+Math.random()*12,c&&n.ripple(r.x,r.z,.22))}else{if(r.tip=bt(r.tip,0,5,t),o=B(0,1.5,r.t),r.state==="float"&&Me(r.x,r.z)<1)r.a+=t*.05,r.y=dt+.02;else if(r.state==="float"){let h=r.x-_i(r.z);r.z+=.42*t,r.x=_i(r.z)+h*(1-t*.05)+Math.sin(r.p+=t)*.03*t,r.a+=t*.22,r.y=dt+.025+Math.sin(r.p*1.7)*.008,i.height(r.x,r.z)>dt&&(r.state="rest")}r.t<=0&&(r.state="wait",r.t=Math.random()*5)}o&&(s.position.set(r.x,r.y,r.z),s.rotation.set(r.tip||0,-r.a,(r.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(r.size||0))),s.updateMatrix(),this.sets[r.i%2].setMatrixAt(r.i>>1,s.matrix)}for(let r of this.sets)r.instanceMatrix.needsUpdate=!0}},hu=class{constructor(t){let e=new ir(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:te.uTime},this.mesh=new Qt(e,new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=te.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=bt(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(te.uTime.value*4.2)),this.mesh.visible=this.show>0}};function pv(a){let e=Pe(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Ot;n.setAttribute("position",new ie(i,3));let s={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun,uAt:{value:new G},uScale:{value:1},uShow:{value:1},uTint:{value:new $t(1,.95,.7)}},r=new Zi(n,new Ce({uniforms:s,transparent:!0,depthWrite:!1,blending:Ji,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));r.frustumCulled=!1,a.add(r);let o=new $e(1,1),h=new Je(o,new Ce({uniforms:s,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),l=new Gt;for(let c=0;c<40;c++)l.makeScale(e.range(.8,2.8),1,1),l.setPosition(e.range(-50,50),0,e.range(-50,50)),h.setMatrixAt(c,l);return h.frustumCulled=!1,h.renderOrder=4,a.add(h),{motes:r,shafts:h,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Yh=class{constructor(t,e){this.renderer=new mh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ao,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ea,this.scene=new Wr,this.scene.background=new $t(4875334),this.scene.fog=new Gr(4875334,.02),this.camera=new gi(46,1,.3,170),this.focus=new G,this.tier=e,this.quality=jf[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;te.uGobo.value=lf();let s=!0,r=()=>{s&&!Cs.warm(this.tier>1,12)&&setTimeout(r,4)};setTimeout(r);try{this.assets=await _f(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=fv(n),i.environmentIntensity=.62,this.sun=new ta(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let h=new Jr(12179124,4867110,2.3);i.add(h),this.weather=new Ih(i,this.sun,h),this.terrain=new _h,this.trail=new yh;let l=ff(this.terrain,o);i.add(l,mf(this.terrain,o)),this.ring=gf(this.terrain,o),i.add(this.ring),this.flora=new Ch(i,this.terrain,this.assets),this.water=new Sh(i),this.pool=new Ah(i,this.terrain,this.assets,this.water),this.python=new Xh(i,this.terrain,this.trail),this.butterflies=new au(i),this.air=pv(i),this.drift=new ou(i,this.flora.litter),this.beacon=new hu(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return Cs.warm(this.tier>1,t)}setTier(t,e){if(t=Q(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=jf[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let r=i*2/this.quality.shadow,o=la,h=new G(0,0,1).cross(o).normalize(),l=o.clone().cross(h),c=new G(t,0,e),u=Math.round(c.dot(h)/r)*r,d=Math.round(c.dot(l)/r)*r;n.target.position.copy(h).multiplyScalar(u).addScaledVector(l,d),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(l)}update(t,e,i){this.time+=t,te.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),te.uFocus.value.copy(this.sight||this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var jh=9;function mv(){let a=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),r=(u,d)=>(a.push(...u),t.push(...d),a.length/3-1);for(let u=0;u<=18;u++){let d=u/18,p=.5-d*.78,x=Math.max(.004,.165*s(d*.93)+.028*B(.55,1,d)),g=Math.max(.004,.082*s(d*.96)+.008*B(.6,1,d));for(let m=0;m<=12;m++){let f=m/12*lt,v=Math.cos(f),M=Math.sin(f),y=.9+.1*Math.sin(d*60+m%2*3),_=B(.15,.85,v),w=B(-.1,-.9,v),A=[q(.62,.16,_),q(.58,.2,_),q(.36,.08,_)].map((S,b)=>q(S,[.86,.84,.74][b],w)*y),C=Math.max(B(.045,.02,Math.abs(d-.27)),B(.05,.02,Math.abs(d-.6))*.9,B(.04,.015,Math.abs(d-.93))*.7)*(1-w*.7);A=A.map(S=>S*(1-.84*C)),r([M*g,v*x+.006*Math.sin(d*3),p],A)}}for(let u=0;u<18;u++)for(let d=0;d<12;d++){let p=u*13+d;e.push(p,p+1,p+12+1,p+1,p+12+2,p+12+1)}let o=(u,d,p)=>{let x=u.map(([g,m,f],v)=>r([g,m,f],v===0?d:p));for(let g=1;g<x.length-1;g++)e.push(x[0],x[g],x[g+1])},h=[.62,.15,.06],l=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],h,l),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],h,l),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],h,l);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],h,l),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],h,l);for(let u of[-1,1])for(let[d,p,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let g=r([u*(p+.004),.035,.385],x),m=a.length/3;for(let f=0;f<=10;f++)r([u*(p-.01),.035+Math.sin(f/10*lt)*d,.385+Math.cos(f/10*lt)*d],x);for(let f=0;f<10;f++)e.push(g,m+f,m+f+1)}let c=new Ot;return c.setAttribute("position",new Et(a,3)),c.setAttribute("color",new Et(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var $h,Zh=class{constructor(t,e){this.scene=t,this.terrain=e,$h||($h={g:mv(),m:le(new oe({vertexColors:!0,side:de,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=$h.g.clone();this.swim=new ci(new Float32Array(jh*3),3).setUsage(ri),i.setAttribute("aSwim",this.swim),this.mesh=new Je(i,$h.m,jh),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new Re,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:jh},(n,s)=>{let r={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{r.gone=!0,r.away=14+Math.random()*8}};return this.settle(r),r})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*lt,s=Math.sqrt(Math.random())*(Ft.r-2.2);if(t.x=Ft.x+Math.cos(n)*s,t.z=Ft.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*lt,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=dt-q(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-Ft.x,n.z-Ft.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let r=this.o,o=this.t;for(let h of this.fish){if(h.gone){h.away-=t,h.away<=0&&s>4&&this.settle(h,e),r.scale.setScalar(0),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix);continue}n=i&&Math.hypot(h.x-i.x,h.z-i.z,h.y-i.y)-i.noise*2<Math.hypot(h.x-e.x,h.z-e.z,h.y-e.y)-e.noise*2?i:e;let l=h.x-n.x,c=h.z-n.z,u=Math.hypot(l,c,(h.y-n.y)*1.4),d=1.7+n.noise*2.9;h.fear=u<d?Math.min(1,h.fear+t*5):Math.max(0,h.fear-t*.7);let p=Me(h.x+Math.cos(h.yaw)*.7,h.z+Math.sin(h.yaw)*.7),x=this.fish[(h.i+3)%jh],g=h.yaw+It(o*.32+h.i*7.7,h.i*3.1)*1.5;!x.gone&&h.i%3&&(g+=Q(qt(Math.atan2(x.z-h.z,x.x-h.x)-h.yaw),-.6,.6)*B(1.2,3,Math.hypot(x.x-h.x,x.z-h.z))*.7),h.fear>.2&&(g=Math.atan2(c,l)+It(o*1.3,h.i*5)*.9);let m=Math.atan2(Ft.z-h.z,Ft.x-h.x);p>-1.9&&(g+=qt(m+(h.i%2?.9:-.9)-g)*B(-1.9,-1.1,p));let f=Q(qt(g-h.yaw)*3,-1,1)*(1.5+h.fear*5.5);h.yaw=qt(h.yaw+f*t),h.bend=bt(h.bend,Q(-f*.13,-.5,.5),9,t);let v=.45+.55*B(-.2,.4,It(o*.7,h.i*9));h.speed=bt(h.speed,h.fear>.2?4.1:.55*v+.12,h.fear>.2?9:2,t),h.x+=Math.cos(h.yaw)*h.speed*t,h.z+=Math.sin(h.yaw)*h.speed*t;let M=Me(h.x,h.z)+.95;M>0&&(h.x+=Math.cos(m)*M,h.z+=Math.sin(m)*M);let y=this.terrain.groundHeight(h.x,h.z),_=Q(q(y+.45,dt-.35,.5+.5*It(o*.13+h.i*4,h.i)),y+.28,dt-.22),w=h.y;h.y=bt(h.y,_,1.1,t),h.pitch=bt(h.pitch,Q((h.y-w)/Math.max(t,.001)*.8,-.5,.5),4,t),h.phase+=(4+h.speed*9)*t,this.swim.setXYZ(h.i,h.phase,.16+.13*B(.3,2.5,h.speed),h.bend),r.position.set(h.x,h.y,h.z),r.rotation.set(-h.pitch,Math.PI/2-h.yaw,h.bend*.3),r.scale.setScalar(h.size),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var $f=2.4,gv=14,xv=.05,Ma=12,Zf=new Hn,vv=new Gt,Kf=new li,Kh=class{constructor(t,e,i,n,s=1.25){Sa(this,"near",(t,e)=>{let i=this.croc,n=i.p,s=this.world.python,r=5*this.k+4;if(Math.abs(t-i.x)>r||Math.abs(e-i.z)>r)return 9;let o=9,h=s.y&&Math.abs(t-s.pos.x)+Math.abs(e-s.pos.z)<5?s.y[0]:null,l=s.headLength*.22+.04,c=!this.angry&&!this.biting&&(i.grounded||h!==null&&h>i.axis(t,e));for(let u=0;u<(c?1:n.length-1);u++){let d=n[u],p=n[u+1],x=p.x-d.x,g=p.z-d.z,m=Q(((t-d.x)*x+(e-d.z)*g)/(x*x+g*g+1e-6)),f=Math.hypot(t-d.x-x*m,e-d.z-g*m),v=q(i.w[u],i.w[u+1],m);if(f-v>o)continue;let M=f-v;if(h!==null){let y=Math.abs(h-q(d.y,p.y,m))/(q(i.h[u],i.h[u+1],m)+l);if(y>=1)continue;M=f-v*Math.sqrt(1-y*y)+B(.72,1,y)*2}M<o&&(o=M)}return Math.min(9,o)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.blood=n,this.k=s,this.croc=new Cs(t.scene,t.terrain,t.tier>1,s),this.floating=dt-.36*this.croc.big,this.t=0,this.time=0,this.aware=0,this.cool=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.arrive(),this.croc.group.visible=!0}dispose(){this.croc.grip=null,this.croc.dispose()}site(){let t=this.terrain,e=(r,o)=>{let h=Ft.r;for(let l=0;l<8;l++)h+=(o-Me(Ft.x+Math.cos(r)*h,Ft.z+Math.sin(r)*h))*.8;return[Ft.x+Math.cos(r)*h,Ft.z+Math.sin(r)*h]},i=null,n=-1e9,s=[[-1.3,-3],[-1.02,-1.7],[-.76,-.35],[-.5,.95],[-.22,1.95],[.08,2.25],[.38,1.95],[.66,.95],[.92,-.4],[1.16,-1.8],[1.36,-3]];for(let r=0;r<48;r++)for(let o of[1,-1]){let h=r/48*lt,l=s.map(([p,x])=>e(h+p*o,x*this.k)),c=9,u=0;for(let p=0;p<l.length;p++){let x=l[p],g=l[Math.min(p+1,l.length-1)];for(let m=0;m<3;m++){let f=q(x[0],g[0],m/3),v=q(x[1],g[1],m/3);c=Math.min(c,t.still(f,v),Gi(f,v)+.2),p>2&&p<7&&(u=Math.max(u,Math.abs(t.height(f,v)-t.height(l[5][0],l[5][1]))))}}let d=Math.min(c,1.7)-u*.8;d>n&&(n=d,i={lane:l,stop:5,room:c,steep:u})}return i.room>1?i:null}get biting(){return this.state==="lunge"||this.state==="hold"||this.state==="release"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return Zf.setFromProjectionMatrix(vv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),Zf.intersectsSphere(Kf.set(Kf.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,r=s.c,o=9,h=-1;for(let l=0;l<=s.rings;l+=2){let c=Math.hypot(r[l*3]-t,r[l*3+2]-e)-s.r[l];c<o&&Math.abs(r[l*3+1]-i)<n&&(o=c,h=l)}return this.at=h,o}swim(t,e,i,n,s=-3.1){s*=this.k;let r=this.croc,o=i,h=Me(r.x,r.z),l=Math.atan2(Ft.z-r.z,Ft.x-r.x);if(h>s-1.4&&Math.cos(e-l)<.2&&(e=qt(l+Q(qt(e-l),-1.2,1.2)*(1-B(s-1.4,s,h)*.6))),!this.biting){let u=r.head,d=r.yaws[0],p=Math.min(this.body(u.x+Math.cos(d)*.4,u.z+Math.sin(d)*.4,u.y),this.body(u.x+Math.cos(d)*1.5,u.z+Math.sin(d)*1.5,u.y)+.2);this.ridden?o=0:p<.7&&(o*=B(.05,.7,p),!this.angry&&p<.3&&(o=-.35,e=r.yaw+this.side*.8))}let c=Q(qt(e-r.yaw)*2.2,-1,1)*n;this.biting||(c*=this.berth(Math.sign(c))),r.turn=bt(r.turn,c,4,t),r.speed=bt(r.speed,o*(1-.55*B(.5,2,Math.abs(qt(e-r.yaw)))),o>r.speed?this.state==="lunge"?9:1.4:2.2,t),r.stand=0,h>s&&!this.biting&&(r.x+=Math.cos(l)*Math.min(h-s,t*.9),r.z+=Math.sin(l)*Math.min(h-s,t*.9))}berth(t){let e=this.croc,i=-Math.sin(e.yaw)*t,n=Math.cos(e.yaw)*t,s=9;for(let[r,o]of[[0,1],[1,1],[6,-1],[9,-1],[12,-1]]){let h=e.p[r],l=e.w[r]+.15;s=Math.min(s,this.body(h.x+i*l*o,h.z+n*l*o,h.y,.8))}return B(-.05,.45,s)}follow(t,e,i){let n=this.bank.lane,s=this.croc,r=n[Math.min(this.step,n.length-1)],o=Math.hypot(r[0]-s.x,r[1]-s.z);o<this.k&&this.step<e&&this.step++;let h=Math.atan2(r[1]-s.z,r[0]-s.x),l=qt(h-s.yaw),c=s.head,u=s.yaws[0],d=Math.sign(l),p=-Math.sin(s.yaw)*d,x=Math.cos(s.yaw)*d,g=B(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),m=9;for(let M of[0,1,2]){let y=s.p[M],_=s.w[M]+.25;m=Math.min(m,this.body(y.x+p*_,y.z+x*_,y.y)-.05)}for(let M of[4,6,8,10]){let y=s.p[M],_=s.w[M]+.2;m=Math.min(m,this.body(y.x-p*_,y.z-x*_,y.y)-.05)}this.shut=Math.min(g,B(0,.4,m));let f=9;for(let M of[1,2,3,4])f=Math.min(f,this.body(s.p[M].x,s.p[M].z,s.p[M].y,1.4*this.k)-s.w[M]);let v=g<.2&&this.body(s.p[Ma].x-Math.cos(s.yaws[Ma-1])*.4,s.p[Ma].z-Math.sin(s.yaws[Ma-1])*.4,s.p[Ma].y)>.3;return s.turn=bt(s.turn,Q(l*1.8,-.62,.62)*(.25+.75*g)*B(0,.4,m),9,t),s.speed=bt(s.speed,v?-.35:i*g*B(-.12,.12,f)*(1-.7*B(.6,1.6,Math.abs(l))),4,t),this.step>=e&&o<this.k}update(t,e,i){let n=this.croc,s=this.terrain,r=this.world.python,o=r.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let h=n.head,l=o.x-h.x,c=o.z-h.z,u=Math.hypot(l,c),d=!this.land&&Me(o.x,o.z)<-.35,p=r.y[0],x=this.state==="bask"||this.state==="haul"?.45:1;if(d&&!i&&this.cool<=0&&!this.biting?this.aware=Q(this.aware+t*x*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,u/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&Math.hypot(o.x-n.x,o.z-n.z)<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc",this.land?"there":"seen")),this.ridden=!1,Math.hypot(o.x-n.x,o.z-n.z)<r.length+6*this.k)for(let _=0;_<=r.rings&&!this.ridden;_+=3){let w=r.c[_*3],A=r.c[_*3+2];if(Math.abs(w-n.x)+Math.abs(A-n.z)<7*this.k){let C=n.crown(w,A);this.ridden=C>-90&&r.c[_*3+1]>C-r.r[_]&&r.c[_*3+1]<C+r.r[_]*2}}this.ridden&&d&&!i&&this.cool<=0&&!this.biting&&(this.aware+=t*.22);let g=this.state==="float"||this.state==="sink",m=0,f=0,v=0,M=this.floating;if(n.shake=0,n.thrash=0,g)if(this.aware>=1)this.stalk();else{let _=this.state==="sink",w=Math.max(0,It(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let S=Math.random()*lt,b=Math.random()*2.2;this.x=Ft.x+Math.cos(S)*b,this.z=Ft.z+Math.sin(S)*b}let A=Math.atan2(this.z-n.z,this.x-n.x),C=Math.hypot(this.x-n.x,this.z-n.z)<1.3;this.swim(t,C?n.yaw:A,C?0:_?.5:.35+w*.5,.55),M=_?s.groundHeight(n.x,n.z)+.1:this.floating,this.aware>.35&&(m=Q(qt(Math.atan2(c,l)-n.yaw),-.6,.6)*B(.35,.8,this.aware)),_&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(h.x,h.y+.1,h.z,.02+Math.random()*.03),this.t>this.long&&(!_&&this.time>this.sun&&this.bank&&!d&&this.free()?this.go("haul"):this.go(_?"float":"sink",_?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=B(.1,.5,n.p[2].y-(dt-.1*n.big)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>(this.land?80:45)&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=bt(n.speed,0,4,t),n.turn=bt(n.turn,0,4,t),n.stand=0;let _=qt(Math.atan2(c,l)-n.yaw),w=u<5.6*this.k+r.headLength&&!i;if(v=B(8,11,this.t)*B(-1,0,this.long-this.t)*(.5+.1*Math.sin(this.time*.7))*(n.p[0].y>dt+.1?1:.35),f=v,w){this.hiss||(this.hiss=.01,this.sound.hiss(h.x,h.z),this.tell("croc","hiss")),this.hiss+=t,m=Q(_,-.85,.85),f=.6,v=.75;let A=this.hiss>1.1&&this.cool<=0?this.pick(2.35*this.k):-1,C=A<0?_:qt(Math.atan2(r.c[A*3+2]-h.z,r.c[A*3]-h.x)-n.yaw);(A>=0||this.hiss>2.6&&u<1.9*this.k+r.headLength*.5&&this.cool<=0)&&Math.abs(C)<1&&(this.go("snap"),this.aim=C,this.sound.snap(h.x,h.z,1))}else this.hiss&&(this.hiss+=t,u>9*this.k&&(this.hiss=0,!this.land&&this.t>12&&(this.t=this.long)));this.land&&this.t>this.long?this.free()?(this.go("haul"),this.step=1):this.long+=6:!this.land&&(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let _=this.t,w=this.pick(3*this.k),A=_<.55;w>=0&&A&&(this.aim=qt(Math.atan2(r.c[w*3+2]-h.z,r.c[w*3]-h.x)-n.yaw)),m=Q(this.aim,-.9,.9),f=.15,v=A?1.1:0,n.speed=bt(n.speed,A?w<0?5*B(.1,.8,this.body(h.x+Math.cos(n.yaws[0])*.5,h.z+Math.sin(n.yaws[0])*.5,h.y)):Q((Math.hypot(r.c[w*3]-this.m.x,r.c[w*3+2]-this.m.z)-r.r[w]*.3)*9,.6,7):0,16,t),n.turn=A?Q(this.aim*4,-2,2)*this.berth(Math.sign(this.aim)):bt(n.turn,0,9,t),n.stand=1,w>=0&&(n.grip={s:r.s[w],room:1.1}),_>.1&&A&&this.touch(.24,.5)?this.seize(28,!0):_>.75&&(this.cool=7,this.go("leave"))}else if(this.state==="leave"){let _=this.bank.lane;if(!this.step){let w=1e9;_.forEach((A,C)=>{let S=Math.hypot(A[0]-n.x,A[1]-n.z);S<w&&C<_.length-1&&(w=S,this.step=C+1)})}n.stand=B(.1,.5,n.p[2].y-(dt-.1*n.big)),(this.follow(t,_.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.land?this.go("bask",30+Math.random()*25):(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10))),this.aware>=1&&Me(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let _=Math.atan2(c,l),w=Math.abs(qt(_-n.yaw));if(this.swim(t,_,w<.9?q(.35,1.3,B(0,$f,this.t))*B(2.2*this.k,3.8*this.k,u):0,1.05,-2.4),m=Q(qt(_-n.yaw),-.6,.6),M=Q(p+.05,s.groundHeight(n.x,n.z)+.2,this.floating+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let A of[1,3])n.p[A].y>dt-.7*n.big&&this.world.water.ripple(n.p[A].x+(Math.random()-.5)*.6,n.p[A].z+(Math.random()-.5)*.6,.9);for(let A=0;A<3;A++)this.world.pool.bubble(h.x+(Math.random()-.5)*.3,h.y+.1,h.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!d||i?this.calm(i?"end":"lost",6):this.t>$f&&w<.3&&u<6.8*this.k?(this.go("lunge"),this.sound.lunge(h.x,h.z),h.y>dt-.8*n.big&&this.world.water.splash(h.x,h.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let _=this.pick(4*this.k),w=Math.max(0,_)*3,A=this.mouth(_),C=_<0?o.x:r.c[w],S=_<0?o.z:r.c[w+2],b=_<0?p:r.c[w+1],E=Math.atan2(S-n.p[1].z,C-n.p[1].x),T=Math.hypot(C-A.x,S-A.z);this.swim(t,E,9.4,1.25,-2.2),n.speed=Math.max(n.speed,1),m=Q(qt(E-n.yaw),-.45,.45),M=Q(b-xv+.05,s.groundHeight(n.x,n.z)+.2,this.floating+.3),n.quick=3,v=1.15*B(0,.16,this.t),n.thrash=1;let I=Me(n.x,n.z)+1.9*this.k;if(I>0){let L=Math.atan2(Ft.z-n.z,Ft.x-n.x);n.x+=Math.cos(L)*I,n.z+=Math.sin(L)*I}n.grip=_<0?null:{s:r.s[_],room:1.2},T<1.6&&(n.speed=Math.min(n.speed,1+T*5)),!i&&this.touch(.16)?this.seize(r.s[_]<r.length*.45?45:25,!1):(this.t>.78||Me(o.x,o.z)>.5)&&(this.sound.snap(h.x,h.z,.7),this.calm(i?"end":"missed",8))}else if(this.state==="hold"){let _=this.hurt,w=this.loop(_.s),A=this.t;n.speed=bt(n.speed,0,9,t),n.turn=bt(n.turn,0,6,t),n.shake=B(.08,.25,A)*B(1.15,.8,A)*.9,m=this.held,v=2*Math.asin(Math.min(.95,.8*r.r[w]/this.far))/.78,M=n.level[0],r.speed*=Math.exp(-6*t),A>1.15&&this.go("release"),r.dart||(r.mouthTo=A>.08?.62+.2*Math.sin(A*19):0);let C=Math.sign(Math.cos(n.t*24));if(n.shake>.2&&C!==this.swing){this.swing=C;let S=r.c[w*3],b=r.c[w*3+1],E=r.c[w*3+2],T=n.yaws[0],I=-Math.sin(T)*C,L=Math.cos(T)*C,R=this.world;this.blood.jerk(S,b,E,I,L,r.r[w]),this.sound.thrash(S,E,!this.ashore),this.ashore&&R.trail.press(S+I*.5,E+L*.5,2.1,1),this.ashore||(b>dt-1.1?(R.water.splash(S+I*.5,E+L*.5,b>dt-.6?1.05:.5,Math.atan2(L,I)),R.water.pond.poke(S+I*.7,E+L*.7,1,.06,.8)):R.water.pond.poke(S,E,.8,.03,.1),this.fizz(S,b,E,5))}}else if(this.state==="release"){v=this.t<.5?1.1:q(1.1,0,B(.5,1.3,this.t)),m=this.held,n.shake=0,r.dart||(r.mouthTo=this.t<.55?.4:0);let _=1;for(let w of[6,9,12]){let A=n.p[w];_=Math.min(_,B(-.02,.5,this.body(A.x-Math.cos(n.yaw)*.5,A.z-Math.sin(n.yaw)*.5,A.y,.8)-n.w[w]))}n.speed=bt(n.speed,this.t>.15?-1.5*_:0,6,t),n.turn=bt(n.turn,0,6,t),M=n.level[0],(this.ashore||this.land)&&(n.stand=1),this.t>1.5&&(this.cool=gv,this.aware=0,this.land||this.ashore?(this.cool=7,this.go("leave")):(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=Ft.x*2-o.x,this.z=Ft.z*2-o.z,this.hop=9,this.t=.2))}n.look=bt(n.look,m,this.state==="snap"?18:2.6,t),n.nod=bt(n.nod,f,4,t),n.gape=bt(n.gape,v,this.biting||this.state==="snap"?22:1.8,t),n.goal=M,n.quick=this.state==="lunge"?3:this.angry?1.6:.7;let y=n.press;if(!this.biting){let _=Math.min(1,t*5),w=n.swim;n.x+=Q(y.x*_,-t*.7,t*.7)*w,n.z+=Q(y.z*_,-t*.7,t*.7)*w,n.level[0]+=Q(y.y*2,-.8,.8)*t*w}y.x=y.y=y.z=0,n.move(t),this.clasp(t),n.gore.value=Math.max(0,n.gore.value-t*(n.swim>.5?.16:.06))}loop(t){let e=this.world.python,i=1;for(;i<e.rings-1&&e.s[i]<t;)i++;return i}mouth(t){let e=this.world.python;return this.far=Q((t<0?.4:e.r[t])*1.95,.85*this.k,1.35*this.k),this.croc.maw(this.far,this.m||(this.m=new G))}pick(t){let e=this.world.python,i=this.croc,n=i.yaws[0],s=Math.cos(n),r=Math.sin(n),o=this.mouth(-1),h=e.headLength+.75,l=e.length*.62,c=t,u=-1;for(let d=4;d<e.rings-4;d+=2){let p=e.s[d];if(p<h)continue;if(p>l)break;let x=d*3,g=e.c[x]-o.x,m=e.c[x+2]-o.z,f=e.c[x+9]-e.c[x-9],v=e.c[x+11]-e.c[x-7],M=Math.hypot(f,v)||1,y=Math.abs(f*s+v*r)/M;if(y>.86)continue;let _=Math.hypot(g,m)+y*.5+p*.05+(this.mark!==void 0&&Math.abs(p-this.mark)<.5?-.35:0);_<c&&(c=_,u=d)}return this.mark=u<0?void 0:e.s[u],this.prey=u}touch(t,e=.3){let i=this.world.python,n=this.prey??-1;if(n<0)return!1;let s=n*3,r=this.mouth(n);return Math.hypot(i.c[s]-r.x,i.c[s+2]-r.z)<i.r[n]*.45+t&&Math.abs(i.c[s+1]-r.y)<i.r[n]+e}seize(t,e){let i=this.world.python,n=this.croc,s=this.prey,r=s*3,o=n.yaws[0],h=i.c[r-3]-i.c[r+3],l=i.c[r-1]-i.c[r+5];this.ashore=e&&this.terrain.groundHeight(i.c[r],i.c[r+2])>dt-.3,this.held=n.look;let c=-(Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1);this.hurt=this.blood.open(i.s[s],c,i.r[s],1),this.hurt.film=.25,i.held={by:this,s:i.s[s],x:0,z:0,low:i.y[s]-.02,y:i.y[s],k:0},n.grip={s:i.s[s],room:1.2},n.gore.value=1,this.blood.burst(i.c[r],i.c[r+1],i.c[r+2],i.r[s]),this.swing=0,this.ashore||(this.fizz(i.c[r],i.c[r+1],i.c[r+2],16),i.c[r+1]>dt-1.2&&this.world.water.splash(i.c[r],i.c[r+2],1.25,o)),this.sound.crunch(i.c[r],i.c[r+2],!this.ashore),this.go("hold"),this.bite(t)}fizz(t,e,i,n){for(let s=0;s<n;s++)this.world.pool.bubble(t+(Math.random()-.5)*.9,Math.min(dt-.1,e+(Math.random()-.3)*.5),i+(Math.random()-.5)*.9,.012+Math.random()**2*.06)}clasp(t){let e=this.world.python,i=this.croc,n=e.held?.by===this?e.held:null;if(n){let r=this.loop(n.s),o=r*3;if(this.state==="hold"){let h=this.mouth(r),l=h.x-e.c[o],c=h.z-e.c[o+2],u=B(0,.15,this.t);n.x+=l*.9*u,n.z+=c*.9*u;let d=Math.hypot(n.x,n.z);d>.6&&(n.x*=.6/d,n.z*=.6/d);let p=this.terrain.groundHeight(h.x,h.z)+e.r[r]+.17*i.big;n.y=Math.max(h.y,p),n.k=u,n.low=Math.min(p,n.low+t*1.6);let x=q(.35,1,u);i.carry(-l*x,Q((e.c[o+1]-h.y)*x,-t*4,t*4),-c*x,t)}else{let h=Math.exp(-5*t);n.x*=h,n.z*=h,n.low-=t*1.2,n.k*=Math.exp(-3*t),n.k<.01&&Math.hypot(n.x,n.z)<.004&&n.low<this.terrain.groundHeight(e.c[o],e.c[o+2])&&(e.held=null)}}let s=i.grip;if(s&&this.state!=="hold"&&this.state!=="lunge"&&this.state!=="snap"){let r=i.p[0],o=i.p[1],h=o.x-r.x,l=o.z-r.z,c=!0;for(let u=0;u<=e.rings&&c;u+=2){if(Math.abs(e.s[u]-s.s)>s.room)continue;let d=e.c[u*3],p=e.c[u*3+2],x=Q(((d-r.x)*h+(p-r.z)*l)/(h*h+l*l+1e-6));Math.hypot(d-r.x-h*x,p-r.z-l*x)<q(i.w[0],i.w[1],x)+e.r[u]+.02&&Math.abs(e.y[u]-r.y)<.3+e.r[u]&&(c=!1)}c&&(i.grip=null)}}arrive(){let t=this.croc,e=Math.random()*lt;t.place(Ft.x+Math.cos(e)*1.2,Ft.z+Math.sin(e)*1.2,Math.random()*lt,this.floating),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return!this.ridden&&this.bank.lane.every(([t,e])=>this.body(t,e,dt,9)>2.8)}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=Ft.x,this.z=Ft.z,this.hop=5,this.t=.2,this.tell("croc",t)}},Jh=class a extends Kh{get land(){return!0}site(){let{x:t,z:e,yaw:i,a:n,b:s,rest:r,turn:o}=this.den=wh[a.at];return{lane:Array.from({length:15},(l,c)=>{let u=r+c/14*lt*o,d=Math.cos(u)*n,p=Math.sin(u)*s;return[t+d*Math.cos(i)-p*Math.sin(i),e+d*Math.sin(i)+p*Math.cos(i)]}),stop:14}}arrive(){let t=this.bank.lane,[e,i]=t[14],n=t[12];this.croc.place(e,i,Math.atan2(i-n[1],e-n[0]),this.terrain.height(e,i)<dt-.5?this.floating:-9),this.go("bask",25+Math.random()*40)}},Qh=class{constructor(t,e,i){this.world=t,this.blood=new Gh(t.scene,t.terrain,t.water),this.pool=new Kh(t,e,i,this.blood),this.all=[this.pool,...wh.map((n,s)=>(Jh.at=s,new Jh(t,e,i,this.blood,n.size)))],this.reach=t.tier?74:60,t.terrain.guest=(n,s)=>{let r=9;for(let o of this.all)r=Math.min(r,o.near(n,s));return r},t.terrain.backs=[],this.settle(),t.renderer.compileAsync?.(this.pool.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){let{world:t}=this;this.blood.dispose(),t.python.held=null,t.terrain.hulk=t.terrain.guest=t.terrain.backs=t.guest=null;for(let e of this.all)e.dispose()}get now(){return this.all.find(t=>t.biting)||this.all.find(t=>t.angry)||this.pool}settle(){let t=this.world,e=t.python.pos,i=t.terrain,n=t.camera.position,s=1e9;i.backs.length=0,i.hulk=null,t.guest=null;for(let r of this.all){let o=r.croc,h=Math.hypot(o.x-e.x,o.z-e.z)-(r.biting?99:0);o.group.visible=Math.hypot(o.x-n.x,o.z-n.z)<this.reach,h<20+t.python.length&&o.grounded&&(o.gap=this.gap(o))<0&&i.backs.push(o),h<s&&(s=h,i.hulk=h<26?o:null,t.guest=h<40?o:null)}}gap(t){let e=this.world.python,i=1e9;for(let n=0;n<=e.rings;n+=4)i=Math.min(i,Math.abs(e.c[n*3]-t.x)+Math.abs(e.c[n*3+2]-t.z));return i-9*t.size-5}update(t,e,i){let n=this.world.python.pos;for(let s of this.all)(s===this.pool||s.biting||s.croc.gore.value>0||Math.hypot(s.croc.x-n.x,s.croc.z-n.z)<58)&&s.update(t,e,i);this.settle(),this.blood.update(t,this.world.python)}};var tl=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Ae,this.body=new Ae,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*lt,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new zh:new Dh,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),r=this.z-(e?.z??1e6),o=Math.hypot(s,r),h=Math.atan2(r,s);if(e&&!this.flee){let d=Math.cos(qt(this.yaw-(h+Math.PI))),p=(this.kind==="mouse"?8.4:6.6)*e.noise*q(.72,1.12,d*.5+.5);this.fear=Q(this.fear+t*(o<p?1.1+(1-o/p)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let l=this.flee>0,c=(d,p)=>!i||i(this.x+Math.cos(d)*p,this.z+Math.sin(d)*p),u=d=>{let p=l?h+(Math.random()-.5)*.9:this.lure&&Math.random()<.75?Math.atan2(this.lure.z-this.z,this.lure.x-this.x)+(Math.random()-.5)*.7:Math.random()*lt;for(let x=0;x<9;x++){let g=p+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(g,d))return g}return null};if(this.kind==="frog"){if(this.hop){let g=this.hop;g.t+=t/g.time;let m=Q(g.t);this.x=q(g.x0,g.x1,m),this.z=q(g.z0,g.z1,m);let f=this.terrain.height(g.x1,g.z1);this.y=Math.max(q(g.y0,f,m)+Math.sin(m*Math.PI)*g.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(m*Math.PI)*.5*B(0,.12,m)*B(1,.85,m),g.t>=1&&(this.hop=null,this.landed=.22,this.wait=l?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=bt(this.body.rotation.x,0,20,t),this.wait-=t,this.y=bt(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let g=l?2.9:n?1:1.5,m=u(g);m!=null?this.jump(m,g,l?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=!this.hop&&!this.flee,p=d&&this.wait<.18?1-this.wait/.18:0,x=It(this.t*.35,5);this.crouch=bt(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,p*.9,this.fear*.7),22,t),this.look=bt(this.look||0,d?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?Q(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*B(-.4,.2,It(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let d=0;l?(d=6.1,this.wait<=0&&(this.goal=u(3)??h+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),l||(d=this.run?1.9:0),n&&d&&(d=2.6),d&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=bt(this.speed,d,9,t),d&&(this.yaw+=qt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let p=B(.2,2.5,this.speed),x=!p&&Math.sin(this.t*.7)>.55?1:0;this.upright=bt(this.upright||0,Math.max(x,this.fear*.6)*(1-p),6,t),this.y=bt(this.y,this.terrain.height(this.x,this.z),18,t);let g=(1-p)*(1-this.fear),m=qt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=bt(this.bent||0,Q(-m*.07,-.5,.5),8,t),this.wash=bt(this.wash||0,this.upright>.5&&It(this.t*.5,4)>.1?g:0,6,t),this.gazed=bt(this.gazed||0,It(this.t*.6,8)*.7*g,9,t),this.model.pose({t:this.t,stride:this.stride,run:B(.1,.9,this.speed),gallop:B(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*B(-.1,.3,It(this.t*.9,2))*(.3+g),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function Jf(a){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=Pe(a?9:4),n=(o,h,l,c,u,d,p)=>{e.save(),e.translate(o,h),e.rotate(l);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),g=e.createLinearGradient(-u/2,0,u/2,0);g.addColorStop(0,`rgb(${d.map(m=>m*.62|0)})`),g.addColorStop(.45,`rgb(${d})`),g.addColorStop(1,`rgb(${d.map(m=>m*.74|0)})`),e.fillStyle=g,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let m=0;m<p;m++)e.fillRect(-u,c*(.34+m/p*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",p&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let h=o*(.86+i()*.28);return[88*h|0,66*h|0,47*h|0]};if(a){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let h=0;h<24;h++){let l=566-h*24+o*7;n(l,128-o*21+Math.max(0,l-430)*.1+Math.abs(l-300)*.05,-.42*B(300,560,l),112-o*13,34,s(.74+o*.05),0)}}let r=new yi(t);return r.colorSpace=He,r.anisotropy=4,r}var el=class{constructor(t){let e=m=>le(new oe({map:m,alphaTest:.5,side:de,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let m of[1,-1]){let f=i.length/3;for(let v=0;v<=20;v++)for(let M=0;M<=8;M++){let y=v/20,_=M/8;if(i.push(m*(.02+y*2.75),.09*Math.sin(Math.min(1,_*1.7)*Math.PI)*(1-y*.6),.62-_*1.75),n.push(y,1-_),v<20&&M<8){let w=f+v*9+M;s.push(w,w+1,w+8+1,w+1,w+8+2,w+8+1)}}}let h=new Ot;h.setAttribute("position",new Et(i,3)),h.setAttribute("uv",new Et(n,2)),h.setIndex(s),h.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Qt(h,e(Jf(!1)));let l=[Ue([0,0,-.05],[.21,.18,.62]),Ue([0,.07,.6],[.135,.13,.19])],c=$n([0,.05,.74],[0,-.03,.86],.05,.012),u=en(m=>$n([m*.1,-.12,-.05],[m*.15,-.38,.24],.05,.028)),d=en(m=>$n([m*.15,-.38,.24],[m*.16,-.44,.4],.035,.008)),p=Lh((m,f,v)=>{let M=Se(Se(l[0](m,f,v),l[1](m,f,v),.13),c(m,f,v),.03);for(let y of[...u,...d])M=Se(M,y(m,f,v),.03);return M},(m,f,v)=>{let M=1+It(m*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:f<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(m)-.112,f-.1,v-.68)<.034?[.01,.006,0]:f<-.02?[.3*M,.235*M,.15*M].map(y=>Math.sin(v*46+m*9)>.55?y*.3:y):[.115*M,.062*M,.028*M]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Ae;let x=new Qt(p,le(new oe({vertexColors:!0,roughness:.85}),{tag:"hawk"})),g=new $e(1.5,1);g.rotateX(-Math.PI/2),g.rotateY(Math.PI),g.translate(0,.02,-.95),g.setAttribute("uv",new Et([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(g,e(Jf(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,r,o=0,h=0,l=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,h,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<c.count;d++){let p=Math.abs(u[d*3]);c.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(r-p*.5)*p*p*.16*l+p*p*.035*(1-l)+p*.06,u[d*3+2]-o*p*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var _a=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new tl(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],te.uPools.value.forEach(t=>{t.z=0}),te.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);te.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<dt-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},nl=class extends _a{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return Ti(t,e)<-1.9&&Gi(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*me.x,n=(Math.random()*2-1)*me.z;let r=this.python.pos;if(this.open(i,n)&&Math.hypot(i-r.x,n-r.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=bt(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,r=this.prey.reduce((h,l)=>Math.min(h,Math.hypot(l.x-s.x,l.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=r<1.9?.55:0,i.update(t);for(let h of[...this.prey]){h.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),h.hop&&!h.heard&&(h.heard=!0,this.sound.hop(h.x,h.z)),h.hop||(h.heard=!1);let l=i.snout;if(Math.hypot(h.x-l.x,h.z-l.z)<.62+i.girth){let c=this.capture(h);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else h.leaves&&(h.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(h),1),h.remove())}this.stream(t),this.pools();let o=i.snout;if(Ti(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},il=4.6,sl=class extends _a{constructor(...e){super(...e,"survival");Sa(this,"open",(e,i)=>Math.hypot(e,i)<Le-3&&Es(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new el(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Zh(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.crocs=new Qh(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}get lurker(){return this.crocs.now}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.crocs.dispose()}populate(e=20,i=17){let n=this.python.pos;for(let s=0;s<60;s++){let r=Math.random()*lt,o=e+Math.random()*i,h=n.x+Math.cos(r)*o,l=n.z+Math.sin(r)*o;if(this.open(h,l)&&this.prey.every(c=>Math.hypot(c.x-h,c.z-l)>6)){let c=this.prey.filter(u=>u.kind==="frog").length;this.spawn(c<7&&(this.prey.length-c>=4||Math.random()<.64)?"frog":"mouse",h,l);return}}}climbing(e,i,n){let s=this.python,r=this.tree,o=()=>{let x=s.here,g=s.girth*An;return[s.pos.x+x[1]*g,x[0]+x[2]*g,s.pos.z+x[3]*g]},h=()=>[s.here[1],s.here[2],s.here[3]],l=()=>{let x=s.way3;return[x.x,x.y,x.z]},c=this.aloft;if(!c){this.tree=null;for(let v of this.terrain.perches){let M=Math.hypot(v.x-s.pos.x,v.z-s.pos.z);M<5.4&&M>v.o.r*1.4&&(this.tree=v)}if(this.tree&&!r&&!s.moult.off&&this.tell("tree","near"),!this.tree||!i.dive||s.moult.off||this.strike||s.climbing||s.slack>.3)return!1;let x=this.terrain,g=s.c,m=(v,M)=>{let y=0;for(let _=24;_<=s.rings;_+=5){let w=g[_*3]-v,A=g[_*3+2]-M,C=s.r[_]+s.girth;w<C&&w>-C&&w*w+A*A<C*C&&(y=Math.max(y,(g[_*3+1]+s.r[_]-x.height(v,M))*Math.sqrt(1-(w*w+A*A)/(C*C))))}return y},f=this.tree.up([s.pos.x,x.height(s.pos.x,s.pos.z)+s.girth*An,s.pos.z],s.heading,s.girth,m);if(!f)return this.tell("tree","blocked"),!1;s.ride(f,1),c=this.aloft={q:this.tree,phase:"up",push:0},this.climbs=(this.climbs||0)+1,this.coiling=this.idle=0,s.liftTo=s.mouthTo=0,this.tell("tree","up")}let u=s.route,d=s.y[0]-this.terrain.height(s.pos.x,s.pos.z),p=()=>{c.phase="down",s.lookAt=null,s.dart=!1,s.ride(c.q.down(o(),l(),h(),s.girth,i.angle==null?null:n+i.angle),-1),this.tell("tree","down")};if(s.hang=bt(s.hang,c.phase==="rest"?1:0,c.phase==="lunge"?20:2,e),s.hang<.004&&(s.hang=0),c.phase==="up")s.speed=bt(s.speed,2.7*B(-.15,1.2,u.end-u.u),4,e),s.glide(s.speed*e,e)?(c.phase="rest",s.speed=0,c.t=0,this.tell("tree","rest")):i.dive&&d>1.6&&u.u>2&&p();else if(c.phase==="rest"){s.speed=0,c.t+=e,c.push=i.angle==null?0:c.push+e;let x=this.below();if(s.lookAt=x,c.t>4&&Math.floor(c.t/5)!==Math.floor((c.t-e)/5)&&!this.prey.some(g=>Math.hypot(g.x-s.pos.x,g.z-s.pos.z)<9)&&this.populate(9,4),i.dive||c.push>.4)p();else if(i.strike&&this.cool<=0){let g=s.snout,m=l(),f=x||{x:g.x+m[0]*1.6,z:g.z+m[2]*1.6},v=Math.hypot(f.x-s.pos.x,f.z-s.pos.z)||1,M=s.headLength*.55;c.aim=x,s.ride(c.q.lunge(o(),m,h(),s.girth,[f.x-(f.x-s.pos.x)/v*M,this.terrain.height(f.x,f.z)+s.girth*.9,f.z-(f.z-s.pos.z)/v*M]),0),c.phase="lunge",c.t=0,c.hit=!1,this.energy-=.5,this.sound.strike()}}else if(c.phase==="lunge"){s.dart=!0,s.mouthTo=1,s.speed=14,c.t+=e;let x=s.glide(q(9,24,Q(c.t/.12))*e,e),g=s.snout;for(let m of[...this.prey])!c.hit&&!m.gone&&Math.hypot(m.x-g.x,m.z-g.z)<.95&&g.y-m.y<1.1&&(this.feed(m),c.hit=!0);(x||c.hit)&&(c.phase="back",c.t=0,s.speed=0,s.dart=!1,s.lookAt=null)}else c.phase==="back"?(c.t+=e,s.mouthTo=c.hit&&c.t<.8?.2*(1+Math.sin(c.t*22)):0,c.t>.25&&(s.speed=bt(s.speed,2.2,3,e),s.glide(-Math.min(s.speed,.3+u.u*2)*e,e),u.u<.004&&(s.glide(-1,e),s.speed=0,c.phase="rest",c.t=0,this.cool=.3))):(s.speed=bt(s.speed,2.9,3,e),s.glide(s.speed*e,e)&&(s.land(),this.aloft=null,s.hang=0,this.want=s.heading));return!0}shedding(e){let i=this.python,n=i.moult,s=i.shed;if(i.shed="",!n.phase||n.phase==="left")i.grown>=(this.outgrown||(this.outgrown=14.5))&&!this.aloft&&!n.fresh&&(this.outgrown=i.grown+9,n.ripen());else if(n.phase==="dull"&&n.dull>=.7&&!i.climbing&&!this.strike&&i.sunk<.05&&i.speed>1){let r=i.snout;(Math.min(this.terrain.still(r.x,r.z),this.terrain.still(i.pos.x,i.pos.z)-.25)<i.girth+.4||n.wait>45)&&(n.begin(),this.tell("shed","off"))}s==="ripe"?this.tell("shed","ripe"):s==="done"&&(this.score+=40,this.energy=Math.min(100,this.energy+20),this.shed=(this.shed||0)+1,this.tell("score"),this.tell("shed","done"))}below(){let e=this.python,i=null,n=5.2;for(let s of this.prey){let r=Math.hypot(s.x-e.pos.x,s.z-e.pos.z),o=Math.abs(qt(Math.atan2(s.z-e.pos.z,s.x-e.pos.x)-e.headYaw));!s.gone&&o<1.25&&r>1&&r+o<n&&(n=r+o,i=s)}return i}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let r of e.sunk>.4?this.shoal.fish:this.prey){if(r.gone)continue;let o=Math.hypot(r.x-i.x,r.z-i.z),h=Math.abs(qt(Math.atan2(r.z-e.pos.z,r.x-e.pos.x)-e.headYaw));o>il+1.4||h>.75||o+h*4<s&&(s=o+h*4,n=r)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?il:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=bt(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?Q(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,il+.8):il,this.sound.strike());else if(i.phase==="launch"){let s=q(38,22,Q(i.moved/i.reach)),r=Math.min(s*e,i.reach-i.moved),o=n.odometer,h=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,l=!1;for(let u=0;u<r&&!l;u+=.04){let d=Math.min(.04,r-u);h&&n.bend(Math.atan2(h.z-n.pos.z,h.x-n.pos.x),d),l=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,l||n.advance(Math.cos(n.heading)*d,Math.sin(n.heading)*d,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=l,i.moved+=r,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=Q((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(l||i.moved>=i.reach-.01||r>.1&&n.odometer-o<r*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=bt(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,r=Me(s.x,s.z),o=this.near;this.near=r<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||r>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=Q(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let h=0;if(this.under){let l=this.strike?.aim||this.target();h=n.speed<.5&&!this.strike?9:l?.kind==="fish"?Q(dt-l.y+.1,.7,2.8):1.9}n.sunkTo=h}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*Q(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){this.aloft?s.speed=0:s.steer(e,{want:null,speed:0,sway:0}),s.slack=bt(s.slack,0,5,e),s.dead=bt(s.dead,1,4,e)*(1-s.high),s.update(e),this.crocs.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e;let r=this.climbing(e,this.near?{...i,dive:!1}:i,n);this.diving(e,r||this.tree?{...i,dive:this.near&&i.dive}:i);let o=i.angle!=null,h=o&&i.sprint&&this.energy>4;if(r?this.want=s.heading:i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),!r)if(this.strike)this.striking(e);else if(o){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let x=1-(i.force!=null?1-Q(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(h?8.7:4.7)*x*(1-.12*this.cover),agility:h?4.2:3.7,sway:h?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let g=Q(this.coiling/(s.length*.82)),m=q(1.9+s.length*.045,s.girth*2.1,g),f=s.sunk>.3?B(-4.6,-2.8,Me(s.pos.x,s.pos.z)):0,v=qt(Math.atan2(Ft.z-s.pos.z,Ft.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+q(1,Q(v,-1,1),f),speed:2.1*(1-g*.55),agility:s.speed/(s.sunk>.3?q(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,g):m),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let g=this.target();s.lookAt=g,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:bt(s.slack,0,9,e)),s.update(e),this.shedding(e);let l=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged,s.high*B(1,2.4,s.y[0]-this.terrain.height(s.pos.x,s.pos.z)));for(let x of[...this.prey])!this.strike&&!r&&Math.hypot(x.x-l.x,x.z-l.z)<.62+s.girth*.5&&this.feed(x);if(!this.strike&&s.sunk>.4)for(let x of this.shoal.fish)!x.gone&&Math.hypot(x.x-l.x,x.z-l.z)<.34+s.girth*.4&&Math.abs(x.y-s.y[0])<.6&&this.feed(x);let c={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+Q(s.speed/4.7,0,1)*.5+B(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)*(1-.85*s.high)},u=this.aloft?.phase==="rest"?{x:s.pos.x,z:s.pos.z}:null;this.prey.forEach(x=>{let g=x.hop;x.lure=u,x.update(e,c,this.open),x.hop&&!g&&this.sound.hop(x.x,x.z)}),this.crocs.update(e,c,!1);let{croc:d,biting:p}=this.crocs.pool;this.shoal.update(e,c,{x:d.head.x,y:d.head.y,z:d.head.z,noise:p?1.3:.05});for(let x of[...this.prey])Math.hypot(x.x-s.pos.x,x.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(x),1),x.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(h?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=te.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*lt,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let r=1-i.t/i.total,o=q(13,1.7,B(0,.95,r));i.a+=e*q(.55,1.5,r);let h=n.x+Math.cos(i.a)*o,l=n.z+Math.sin(i.a)*o;i.x=bt(i.x??h,h,6,e),i.z=bt(i.z??l,l,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=te.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,B(.1,.5,It(this.time*.8,6))),this.exposed=q(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let r=1-i.t/.62,o=i.fx,h=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(q(o.x,n.x,r),q(o.y,1.1,r*r*.4+r*.6),q(o.z,n.z,r),h,-.9*(1-r),1.2,1-r*.4),s.set(q(i.x,n.x,r),q(i.z,n.z,r),Math.PI/2-h,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=h-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let r=1-i.t/2.4,o=r*r*26+r*5,h=i.a+Math.PI/2,l=i.low?1.1+r*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(h)*o,u=i.oz+Math.sin(h)*o;this.hawk.pose(c,l,u,h,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-r))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?Q(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let r of this.terrain.cover){let o=Math.hypot(r.x-e.x,r.z-e.z)-r.r;o<n&&(n=o,i=r)}let s=Me(e.x,e.z)+1.6;return s<n&&this.crocs.pool.asleep?{x:Ft.x,z:Ft.z,r:Ft.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?B(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},rl=class extends _a{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),r=n>0?e.travel+Q(qt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=qt(e.around(r,7)-r)),e.steer(t,{want:r+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(h,l)=>Ti(h,l)<-2&&Gi(h,l)>.5&&Math.hypot(h-i.x,l-i.z)>4,!0)),this.stream(t),this.pools()}};var Jn=a=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`,Qn={sound:Jn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:Jn('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:Jn('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:Jn('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),climb:Jn('<path d="M12 21V9m0 5 4-3m-4 0L9 9"/><path d="M8 12.5A4.2 4.2 0 0 1 6.4 5.6 5.6 5.6 0 0 1 17 5a4.2 4.2 0 0 1-.8 7.6"/>'),strike:Jn('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:Jn('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:Jn('<path d="M5 12h14m-6-6 6 6-6 6"/>')},al=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
      <canvas class="wild-view" tabindex="-1" aria-label="Snake game view" role="img"></canvas>
      <div class="wild-load"><p>Loading the jungle</p><i><b></b></i></div>
      <section class="wild-menu" aria-label="Choose a mode" hidden>
        <p class="wild-title"><span>Snake</span> <em>Into the Wild</em></p>
        <div class="wild-modes">
          <button type="button" data-act="classic"><strong>Classic</strong><span>Eat, grow, and keep clear of your tail.</span><small><span>Best</span> <b data-best="classic">0</b></small></button>
          <button type="button" data-act="survival"><strong>Survival</strong><span>Stalk, strike, and hide from the hawk.</span><small><span>Best</span> <b data-best="survival">0</b></small></button>
        </div>
        <ul class="wild-keys"><li><kbd>WASD</kbd><span>Move</span></li><li><kbd>Shift</kbd><span>Sprint</span></li><li><kbd>Space</kbd><span>Strike</span></li><li><kbd>E</kbd><span>Dive or climb</span></li><li><kbd>C</kbd><span>Camera</span></li><li><kbd>F</kbd><span>Photo</span></li><li><kbd>P</kbd><span>Pause</span></li></ul>
      </section>
      <div class="wild-hud" hidden>
        <i class="wild-hurt"></i>
        <div class="wild-score"><p><span>Score</span> <b data-score>0</b></p><p class="wild-best"><span>Best</span> <b data-top>0</b></p>
          <div class="wild-hunger" role="meter" aria-label="Energy" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="wild-breath" role="meter" aria-label="Breath" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="wild-alert" role="status"><span class="wild-point">${Qn.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${Qn.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${Qn.sound}</button><button type="button" data-act="pause" aria-label="Pause">${Qn.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="dive" aria-label="Dive" aria-pressed="false"><span class="for-pool">${Qn.dive}</span><span class="for-tree">${Qn.climb}</span></button><button type="button" data-hold="sprint" aria-label="Sprint">${Qn.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${Qn.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="photo">Take a photo</button><button type="button" data-act="menu">Change mode</button></div></section>
      <section class="wild-photo" aria-label="Photo mode" hidden><p role="status" data-note></p><div><button type="button" data-act="back">Back</button><button type="button" class="is-main" data-act="snap">Save picture</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-photo").hidden=t!=="photo",t==="photo"&&(this.q(".wild-hud").hidden=!0,this.note(this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom",0)),this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"||t==="photo"}note(t,e=2.6){clearTimeout(this.noted);let i=this.q("[data-note]"),n=this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom";i.textContent=t,e&&(this.noted=setTimeout(()=>{i.textContent=n},e*1e3))}get coarse(){return matchMedia("(pointer: coarse)").matches}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t){this.where=t,this.root.dataset.pool=t;let n=this.q('[data-hold="dive"]');n.setAttribute("aria-pressed",t==="under"||t==="aloft"),n.setAttribute("aria-label",t==="aloft"?"Climb down":t==="tree"?"Climb":"Dive")}if(this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t,this.aim(null)),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}hurt(t){t=Math.round(t*50)/50,t!==this.ache&&(this.ache=t,this.q(".wild-hurt").style.opacity=t)}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="photo"]').hidden=!!n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},ol=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let p=n[u.code],x=d==="playing";if(x&&(p||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),p?(this.keys.add(p),this.tapped.add(p)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(d==="photo"){if(u.code==="Escape"||u.code==="KeyF")u.repeat||i("back");else if(/^(Arrow|Equal|Minus|NumpadAdd|NumpadSub)/.test(u.code))i(`look:${u.code}`);else if(!p)return;u.preventDefault(),u.stopPropagation();return}if(p&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(p);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyF"&&(x||d==="paused"))i("photo");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),r=t.q(".wild-stick i"),o=t.canvas,h=u=>{let d=u.clientX-this.stick.x,p=u.clientY-this.stick.y,x=Math.hypot(d,p),g=Math.min(x,46);r.style.transform=`translate(${d/(x||1)*g}px, ${p/(x||1)*g}px)`,this.stick.angle=x>9?Math.atan2(p,d):this.stick.angle,this.stick.force=x>9?g/46:0},l=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",r.style.transform=""},o.addEventListener("pointerdown",l),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&h(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,p=x=>g=>{g.preventDefault(),u.classList.toggle("is-on",x),d!=="sprint"?x&&(this[d]=!0):this.held.sprint=x};u.addEventListener("pointerdown",p(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,p(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(r=>r.offsetParent&&!r.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=h=>this.keys.has(h)||this.tapped.has(h)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:r,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:r,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var hl=class a{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),r=s.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=h=>fetch(`${this.base}audio/${h}.mp3`).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l));try{let[h,l,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let p=0;p<4;p++){let x=this.loop(h,.34,p*h.duration/4.3,.97+p*.02),g=this.panner(9);x.gain.disconnect(),x.gain.connect(g).connect(this.master),this.beds.push({p:g,gain:x.gain.gain,dx:Math.cos(p*1.571+.6)*14,dz:Math.sin(p*1.571+.6)*14,y:9})}let u=this.loop(l,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(c,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.frogLevel=d.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0,h=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;o+=(c-o)*.45,h+=(o-h)*.06,r[l]=(o-h)*.16}for(let l=0;l<1500;l++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,d=.04+Math.random()**4*.5,p=e*(.003+Math.random()*.01)|0;for(let x=0;x<p*4;x++)r[(c+x)%i]+=Math.sin(x*u)*d*Math.exp(-x/p)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,r,o,h]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let l=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,d=(u+h)%o/o,p=d<.45?Math.sin(d/.45*Math.PI):0;p&&(l[c]+=Math.sin(u*r*6.283)*p*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,r=s.createBufferSource(),o=s.createGain();return r.buffer=t,r.loop=!0,r.playbackRate.value=n,o.gain.value=e,r.connect(o).connect(this.master),r.start(0,i),{s:r,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:r,sky:o,under:h}){if(!this.context)return;let l=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(l.positionX?(l.positionX.value=e.x,l.positionY.value=2.4,l.positionZ.value=e.z,l.forwardX.value=c,l.forwardY.value=0,l.forwardZ.value=u,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,2.4,e.z),l.setOrientation(c,0,u,0,1,0)),this.level=bt(this.level||0,Q(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==h&&(this.sunken=h,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(h?420:2e4,this.context.currentTime,h?.09:.16),this.burst({freq:h?380:1100,sweep:h?140:2600,time:.5,volume:.5,q:.6})),h&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let p=240+Math.random()*380;this.tone({from:p,to:p*1.9,time:.07,volume:.22})}if(!this.ready)return;let d=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let p of this.beds)p.gain.value=d;for(let p of this.beds)a.put(p.p,e.x+p.dx,p.y,e.z+p.dz);a.put(this.stream,s.x,0,s.z),a.put(this.frogs,r.x,.3,r.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return a.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:r=0,to:o=this.master,delay:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+h,u=l.createBufferSource(),d=l.createBiquadFilter(),p=l.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,c),r&&d.frequency.exponentialRampToValueAtTime(r,c+i),p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(n,c+i*.15),p.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(p).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:r=this.master,delay:o=0,wobble:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+o,u=l.createOscillator(),d=l.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),h){let p=l.createOscillator(),x=l.createGain();p.frequency.value=27,x.gain.value=h,p.connect(x).connect(u.frequency),p.start(c),p.stop(c+i)}d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(r),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}crunch(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=i?.55:1;this.burst({freq:1500*s,sweep:420*s,time:.05,volume:1,q:.9,to:n});for(let r=0;r<5;r++)this.burst({freq:(900+Math.random()*1500)*s,time:.022+Math.random()*.02,volume:.75-r*.1,q:2.4,to:n,delay:.035+r*.032+Math.random()*.02});this.burst({freq:260,sweep:90,time:.32,volume:.9,type:"lowpass",to:n,delay:.02}),this.tone({from:105,to:38,time:.3,volume:.7,out:n}),this.hiss(t,e)}thrash(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=.75+Math.random()*.4;i?(this.burst({freq:420,sweep:1500,time:.2,volume:.5*s,q:.5,to:n}),this.burst({freq:150,time:.17,volume:.55*s,type:"lowpass",to:n})):(this.burst({freq:2100,sweep:900,time:.14,volume:.3*s,q:.6,to:n}),this.burst({freq:170,time:.12,volume:.6*s,type:"lowpass",to:n})),this.burst({freq:620,sweep:260,time:.08,volume:.4*s,q:3,to:n,delay:.03})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var lu=1.5,Qf=17,ll=class{constructor(t){this.game=t,this.on=!1;let e=t.hud.canvas,i=this.fingers=new Map,n=()=>{let[r,o]=[...i.values()];return Math.hypot(r.x-o.x,r.y-o.y)};e.addEventListener("pointerdown",r=>{!this.on||r.pointerType==="mouse"&&r.button||(r.preventDefault(),i.set(r.pointerId,{x:r.clientX,y:r.clientY}),e.setPointerCapture?.(r.pointerId),i.size===2&&(this.span=n()))}),e.addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!this.on||!o)return;let h=r.clientX-o.x,l=r.clientY-o.y;o.x=r.clientX,o.y=r.clientY;let c=i.size;if(!(c>2)){if(c===2){let u=n();u>20&&this.span>20&&this.zoom(this.span/u),this.span=u}this.turn(-h*.0062/c,l*.005/c)}});let s=r=>{i.delete(r.pointerId),i.size===2&&(this.span=n())};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,s);e.addEventListener("wheel",r=>{this.on&&(r.preventDefault(),this.zoom(Math.exp(Q(r.deltaY*(r.deltaMode?16:1),-120,120)*.0016)))},{passive:!1})}open(){let t=this.game,e=t.world.python,i=t.eye;this.on=!0,this.fingers.clear(),this.x=e.head.position.x,this.y=e.head.position.y,this.z=e.head.position.z,this.under=i.y<dt;let n=i.x-this.x,s=i.y-this.y,r=i.z-this.z,o=Math.hypot(n,s,r)||1;this.a=Math.atan2(r,n),this.b=Q(Math.asin(s/o),-.2,1.35),this.d=Q(o*.8,lu,Qf),this.dirty=!0}close(){this.on=!1,this.fingers.clear()}turn(t,e){this.a+=t,this.b=Q(this.b+e,-.35,1.45),this.dirty=!0}zoom(t){this.d=Q(this.d*t,lu,Qf),this.dirty=!0}key(t){if(t==="ArrowLeft")this.turn(.12,0);else if(t==="ArrowRight")this.turn(-.12,0);else if(t==="ArrowUp")this.turn(0,.12);else if(t==="ArrowDown")this.turn(0,-.12);else if(t==="Equal"||t==="NumpadAdd")this.zoom(.88);else if(t==="Minus"||t==="NumpadSubtract")this.zoom(1.14);else return!1;return!0}aimed(){let t=this.game,e=t.world,i=e.terrain,n=e.camera,s=n.position,r=Math.cos(this.b);s.set(this.x+Math.cos(this.a)*r*this.d,this.y+Math.sin(this.b)*this.d,this.z+Math.sin(this.a)*r*this.d);let o=24;for(let h=3;h<=o;h++){let l=h/o,c=q(this.x,s.x,l),u=q(this.z,s.z,l),d=q(this.y,s.y,l);if(i.still(c,u)<.12&&d<i.groundHeight(c,u)+(e.python.climbing?1:1.6)){let p=Math.max(lu/this.d,(h-1)/o);s.set(q(this.x,s.x,p),q(this.y,s.y,p),q(this.z,s.z,p));break}}for(let h=0;h<2;h++)t.aside(s),!this.under&&s.y<i.groundHeight(s.x,s.z)+2.2&&i.resolve(s,.4),this.under?t.inside(s):s.y=Math.max(s.y,i.groundHeight(s.x,s.z)+.28,Me(s.x,s.z)<1||i.groundHeight(s.x,s.z)<dt?dt+.26:-9);n.lookAt(this.x,this.y+.04,this.z),n.updateMatrixWorld(),e.flora.crown.mesh.visible=e.air.shafts.visible=s.y<11&&!this.under}draw(){if(!this.dirty)return;this.dirty=!1,this.aimed();let t=this.game.world;t.update(0,this.game.focus.clone().set(this.x,0,this.z),16),t.render()}async save(){let t=this.game.world,e=t.renderer,i=Math.max(t.w,t.h),n=e.getPixelRatio(),s=Math.min(2880,e.capabilities.maxTextureSize),r=null;try{e.setPixelRatio(Math.max(n,Math.min(3,s/i))),e.setSize(t.w,t.h,!1),this.dirty=!0,this.draw(),r=await new Promise(c=>e.domElement.toBlob(c,"image/jpeg",.93))}finally{t.resize(),this.dirty=!0,this.on&&this.draw()}if(!r)return!1;let o="snake-into-the-wild.jpg",h=new File([r],o,{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[h]}))try{return await navigator.share({files:[h]}),!0}catch(c){if(c.name==="AbortError")return null}let l=document.createElement("a");return l.href=URL.createObjectURL(r),l.download=o,document.body.append(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),2e4),!0}};var yv=new G,Mv=new G,ts=new G;function tp(a,t,e,i,n){let s=a,r=[],o=s.s[e],h=(2.5-n)*1.257;for(let d of[-.62,-.46,-.32,-.16,0,.16,.32,.46,.62]){let p=e,x=o+d*s.r[e]/.45;for(;p>2&&s.s[p]>x;)p--;for(;p<s.rings-3&&s.s[p]<x;)p++;let g=p*3,m=s.c[g+3]-s.c[g-3],f=s.c[g+4]-s.c[g-2],v=s.c[g+5]-s.c[g-1],M=Math.hypot(m,v)||1,y=Math.hypot(M,f),_=-v/M,w=m/M,A=-m*f/M/y,C=M/y,S=-v*f/M/y;for(let b=0;b<9;b++){let E=h+(b/8-.5)*2.4,T=Math.cos(E),I=Math.sin(E),L=A*T+_*I,R=C*T,P=S*T+w*I,D=s.r[p]*1.02;r.push({x:s.c[g]+L*D,y:s.c[g+1]+R*D,z:s.c[g+2]+P*D,nx:L,ny:R,nz:P,w:Math.exp(-(((E-h)/.8)**2))*(Math.abs(d)>.3?1:.4)})}}let l=t.box.map(([d,p,x,g,m,f])=>({inv:new Gt().copy(t.bones[d].matrix).invert(),lo:[-p,x,m],hi:[p,g,f]}));for(let d of l)d.at=r.map(p=>yv.set(p.x,p.y,p.z).applyMatrix4(d.inv).toArray());let c=[];for(let d=0;d<=s.rings;d+=3)Math.abs(s.s[d]-o)>.9+s.r[e]&&c.push(d);let u=r.reduce((d,p)=>d+p.w,0);return(d,p,x)=>{for(let f of l)f.eye=Mv.set(d,p,x).applyMatrix4(f.inv).toArray(f.eye||[]);let g=c.filter(f=>{let v=f*3;return s.r[f]>.06&&(s.c[v]-d)**2+(s.c[v+2]-x)**2<40}),m=0;for(let f=0;f<r.length;f++){let v=r[f];ts.set(d-v.x,p-v.y,x-v.z);let M=ts.length(),y=(ts.x*v.nx+ts.y*v.ny+ts.z*v.nz)/M;if(y<.12)continue;let _=!1;for(let w of l){let A=w.at[f],C=0,S=1;for(let b=0;b<3&&C<=S;b++){let E=w.eye[b]-A[b]||1e-9,T=(w.lo[b]-A[b])/E,I=(w.hi[b]-A[b])/E;C=Math.max(C,Math.min(T,I)),S=Math.min(S,Math.max(T,I))}if(C<=S){_=!0;break}}if(!_){for(let w of g){let A=w*3,C=s.c[A]-v.x,S=s.c[A+1]-v.y,b=s.c[A+2]-v.z,E=(C*ts.x+S*ts.y+b*ts.z)/M;if(E>0&&E<M&&C*C+S*S+b*b-E*E<s.r[w]**2){_=!0;break}}_||(m+=v.w*B(.12,.5,y))}}for(let f=.35;f<=1.01;f+=.13){let v=r[40].x+(d-r[40].x)*f,M=r[40].z+(x-r[40].z)*f,y=r[40].y+(p-r[40].y)*f;i.groundHeight(v,M)>y-.1&&(m*=.3),m*=.15+.85*B(-.05,.5,i.still(v,M))}return m/u}}var _v={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},qe={get:(a,t)=>{try{return localStorage.getItem(`snake-wild-${a}`)??t}catch{return t}},set:(a,t)=>{try{localStorage.setItem(`snake-wild-${a}`,t)}catch{}}},cl=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+qe.get("best-classic",0),survival:+qe.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+qe.get("sky",0)||0,this.hud=new al(t,l=>this.act(l)),this.hud.state("loading"),this.sound=new hl(e),this.sound.on=qe.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new ol(this.hud,()=>this.visible()?this.state:"",l=>this.act(l)),this.photo=new ll(this);let r=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),h=o??qe.get("tier",r||(navigator.deviceMemory||8)<=4?1:2);this.world=new Yh(this.hud.canvas,Q(+h||0,0,2)),this.fixed=o!=null,this.eye=new G(0,4,8),this.aim=new G,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena(),this.photo.dirty=!0)}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new G(i*(me.x+1),.4,n*(me.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.photo.close(),this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:nl,survival:sl,attract:rl}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,qe.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+qe.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;if(t==="classic"||t==="survival")this.sound.start(),this.start(t);else if(t==="retry")e!=="attract"&&(this.sound.start(),this.start(e));else if(t==="pause")this.hold();else if(t==="resume")this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0}));else if(t==="photo"){if(this.state==="playing"&&!this.mode.over&&this.hold(),this.state!=="paused")return;this.state="photo",this.hud.state("photo",e),this.photo.open(),this.photo.draw(),this.hud.q('[data-act="snap"]').focus({preventScroll:!0})}else if(t==="back"){if(this.state!=="photo")return;this.photo.close(),this.state="paused",this.drawn=!1,this.cut=!0,this.film(.001),this.world.update(0,this.focus,this.span),this.world.render(),this.drawn=!0,this.hud.state("paused",e),this.hud.q('[data-act="photo"]').focus({preventScroll:!0})}else if(t==="snap"){if(this.state!=="photo"||this.snapping)return;this.snapping=!0,this.photo.save().catch(()=>!1).then(i=>{this.snapping=!1,i!=null&&this.hud.note(i?"Picture saved":"The picture could not be saved")})}else t.startsWith("look:")?this.photo.key(t.slice(5)):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),qe.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+qe.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(qe.set("dived",+qe.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="tree"){let s=+qe.get("climbed",0),r=this.controls.touch;e==="near"?s<3&&n.say(r?"Tap the tree button to climb":"Press E to climb","",5):e==="up"?(qe.set("climbed",s+1),n.say("")):e==="rest"?s<5&&n.say("Hidden. Strike prey passing below","",6):e==="blocked"?n.say("No room to climb from here","",3):n.say("")}else if(t==="shed")n.say(e==="ripe"?"Your skin is loose. Rub past a rock or tree":e==="off"?"Keep crawling out of the old skin":"Fresh skin. 40 points and energy",e==="done"?"safe":"",e==="ripe"?7:4);else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),qe.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+qe.get("croc",0)<4&&(qe.set("croc",+qe.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="there"?+qe.get("basker",0)<4&&(qe.set("basker",+qe.get("basker",0)+1),n.say("A crocodile is resting here. Keep away from its head","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"&&(this.ache=1,this.controls.touch&&!this.still&&navigator.vibrate?.([70,60,40,60,40])),e==="bite"?n.say("Bitten! Get away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="there"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,r=s>this.scores[i];r&&(this.scores[i]=s,qe.set(`best-${i}`,s)),this.fell=.85,this.record=r,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(!(this.state==="paused"||this.state==="photo")){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.hurt(this.ache=i.lurker.state==="hold"?.85+.15*Math.cos(i.lurker.t*9):Math.max(0,(this.ache||0)-t*.8)),this.hud.pool(i.under?"under":i.near?"near":i.aloft?i.aloft.phase==="down"?"":"aloft":i.tree&&!this.world.python.climbing?"tree":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let r=Math.atan2(s.z-Ft.z,s.x-Ft.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(r-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&this.world.python.moult.phase!=="off"&&!i.aloft&&!i.tree&&!i.over&&i.time>9&&this.way<8){let r=Math.hypot(Ft.x-s.x,Ft.z-s.z)>16;!this.way&&r&&this.hud.say("A clear pool is this way");let o=this.way&&this.hud.said!=="A clear pool is this way";this.way=r&&!o?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(Ft.z-s.z,Ft.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&!o&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(_v[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,r=this.mode,o=i.camera,h=o.aspect<1.12,l=new G(s.x,n.y[0]||.4,s.z),c=new G,u=new G,d=46,p=5,x=1,g=17,m=.019;if(i.sight=null,r.name==="classic"){d=36;let w=h!==!!this.look.classic,A=w?h?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,m=.0035,p=3.2,g=w?17:21.5,w){let C=Math.tan(d*Math.PI/360)*A,S=Math.max(0,me.x+2.4-C*o.aspect),b=Math.max(0,me.z+2.6-C);u.set(Q(s.x+Math.cos(n.travel)*1.6,-S,S),0,Q(s.z+Math.sin(n.travel)*1.6,-b,b))}r.over&&u.lerp(l,.35),c.set(u.x,A*.972,u.z+A*.235)}else if(r.name==="survival"){let w=this.look.survival,A=n.girth-.37;this.yaw=e?n.travel:this.yaw+qt(n.travel-this.yaw)*(1-Math.exp(-(r.strike||r.coiling?.25:Q(n.speed/4.7)*1.55)*t));let[C,S,b]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][w].map((D,F)=>D*(1+A*(F<2?1.1:.3))*(h&&F<2?1.28:1));d=w===2?50:46,w===1&&(g=20),m=w===1?.012:.019;let E=Math.cos(this.yaw),T=Math.sin(this.yaw);if(u.set(s.x+E*b,.3,s.z+T*b),c.set(s.x-E*C,S,s.z-T*C),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),p=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let D=w===2?.8:w===1?1.3:1,F=(4.7+A*4)*D,H=h?1.9+A:1.1+A;d=h?74:56,m=.002,p=3.6,c.set(s.x-E*F-T*H,n.y[0]+(1.05+A)*D,s.z-T*F+E*H),u.set(s.x+E*1.4,n.y[0]-.12,s.z+T*1.4),this.inside(c)}if(n.climbing){let D=r.aloft?.q||r.lastTree;if(D){r.lastTree=D;let F=r.lifted=bt(r.lifted||0,r.aloft&&(r.aloft.phase!=="up"||n.y[0]-i.terrain.height(s.x,s.z)>1)?1:0,2.2,t);if(F>.01){let H=D.at(3),W=(w===1?10.5:w===2?6:8)*(1+A*.5)*(h?1.35:1),Z=this.perchView(D,H,W,r),et=q(s.x,H.x,.45),ot=q(s.z,H.z,.45);c.lerp(new G(et+Math.cos(Z)*W,i.terrain.groundHeight(et,ot)+(w===1?5.4:w===2?1.5:3),ot+Math.sin(Z)*W),F),u.lerp(new G(et,i.terrain.groundHeight(et,ot)+2.5,ot),F),p=q(p,1.7,F),this.yaw+=qt(Math.atan2(u.z-c.z,u.x-c.x)-this.yaw)*(1-Math.exp(-1.7*t)),e&&(this.yaw=Math.atan2(u.z-c.z,u.x-c.x))}}this.aside(c)}else r.lifted=0;let I=r.lurker,L=!r.over&&I.hurt&&(I.state==="hold"||I.state==="release"&&I.t<.45),R=L&&!this.still;this.part=e&&!L?0:bt(this.part||0,L?1:0,L?9:2,t),L&&(this.torn=I.hurt),this.near=e&&!R?0:bt(this.near||0,R?1:0,R?5:1.8,t);let P=R||this.near>.01&&this.seen?I.loop((R?I.hurt:this.seen).s)*3:-1;if(P>=0){let D=n.c[P],F=n.c[P+1],H=n.c[P+2],W=this.close||(this.close=new G);if(this.away=(this.under?3.3:4.1)*(1+A*.8)*(h?1.35:1),R&&this.seen!==I.hurt&&(this.seen=I.hurt,this.arc=Math.atan2(this.eye.z-H,this.eye.x-D),this.slope=.5,this.side=null),R&&I.t>.1&&(!this.side||this.side.of!==I.state||I.t>this.side.t+.3)&&(this.side=this.openSide(I,h,this.side?.8:2.5),this.side.of=I.state,this.side.t=I.t),this.side){let Z=1-Math.exp(-7*t);this.arc+=Q(this.side.a-this.arc,-9*t,9*t)*(e?1:Math.min(1,Z*2)),this.slope+=(this.side.up-this.slope)*Z}this.stand(W,D,F,H,this.arc,this.slope,this.away),c.lerp(W,this.near),u.lerp(W.set(D,F+.1,H),this.near*.95),p=q(p,9,this.near)}if(this.part>.01&&this.torn){let D=I.loop(this.torn.s)*3;i.sight=(this.gaze||(this.gaze=new G)).set(n.c[D],n.c[D+1],n.c[D+2]).lerp(l,1-this.part)}r.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*r.jolt*.7,c.y+=(Math.random()-.5)*r.jolt*.7)}else{let w=n.travel+1.15+Math.sin(i.time*.07)*.5,A=h?8.8:6.6;d=36,p=.9,x=.6,m=.024,c.set(s.x+Math.cos(w)*A,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(w)*A),c.y+=Math.max(dt,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(l),u.y+=.1;let C=new G(Math.sin(w),0,-Math.cos(w));h?u.y-=.95:u.addScaledVector(C,document.documentElement.dir==="rtl"?1.05:-1.05);let S=h?1.15:.5;u.x+=Math.cos(n.travel)*S,u.z+=Math.sin(n.travel)*S,this.still&&(p=3)}let f=e?1:1-Math.exp(-p*t);this.eye.lerp(c,f),this.aim.lerp(u,e?1:1-Math.exp(-(p+1.2)*t)),n.climbing&&this.aside(this.eye),this.cut=!1,r.name==="survival"?(Math.abs(this.eye.y-dt)<.24&&(this.eye.y=dt+(this.under?-.24:.24)),this.eye.y<dt?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<dt;if(!this.still&&r.name==="survival"&&(this.rush=bt(this.rush||0,B(5.4,8.2,n.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&r.name==="survival"){let w=i.time;this.lean=bt(this.lean||0,Q(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(w*.53)*.0022+Math.sin(w*1.31)*.0012),o.rotateY(Math.sin(w*.41+1)*.0026),o.rotateZ(this.lean)}te.uCut.value=x;let M=i.sight?this.part:0;te.uOpen.value=M,te.uClear.value=q(q(.93,.62,r.lifted||0),1.12,M);let y=i.weather.now;m*=y.fog,i.scene.fog.density=e||v?m:bt(i.scene.fog.density,m,3,t);let _=o.position.y>11;i.flora.crown.mesh.visible=!_,i.air.shafts.visible=!_&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=bt(i.renderer.toneMappingExposure,(r.name==="classic"?1.62:1.22)*y.expose,4,t),i.butterflies.mesh.visible=r.name!=="classic",te.uDapple.value=bt(te.uDapple.value,(r.name==="classic"?.66:1)*y.dapple,4,t),this.focus=r.name==="classic"&&g>20?new G(0,0,0):l,this.span=g,i.center=r.name==="classic"?null:l}openSide(t,e,i){let n=this.world,s=n.python,r=t.loop(t.hurt.s),o=r*3,h=s.c[o+1],l=tp(s,t.croc,r,n.terrain,t.hurt.around),c=this.arc,u=this.under,d=new G,p=-99,x={a:c,up:.5};for(let g=-12;g<=12;g++)for(let m of u?[.12,.4,.7]:[.3,.55,.85]){let f=c+g*.2;if(Math.abs(g*.2)>i)continue;this.stand(d,s.c[o],h,s.c[o+2],f,m,this.away);let v=l(d.x,d.y,d.z)-.008*Math.abs(g)-(u?0:.04*Math.abs(m-.55));v>p&&(p=v,x={a:f,up:m,v})}return x}stand(t,e,i,n,s,r,o){let h=Math.cos(r)*o;return t.set(e+Math.cos(s)*h,(this.under?i:Math.max(i,dt))+Math.sin(r)*o,n+Math.sin(s)*h),this.under?this.inside(t):t.y=Math.max(t.y,this.world.terrain.groundHeight(t.x,t.z)+.9),t}perchView(t,e,i,n){if(this.viewed?.q===t&&this.viewed.dist===i&&this.viewed.climb===n.climbs)return this.viewed.a;let s=n.aloft?.phase==="up"?this.world.python.route?.R:null,r=s?s.n-1:0,o={};s&&t.branch(s.x[r],s.y[r],s.z[r],o);let h=Math.hypot(o.x,o.z)||1,l=s?o.x/h:0,c=s?o.z/h:0,u=-9,d=0;for(let p=0;p<24;p++){let x=p/24*Math.PI*2,g=t.a+x,m=3;for(let v=1.5;v<=i+.5;v+=.5)m=Math.min(m,this.world.terrain.clearance(e.x+Math.cos(g)*v,e.z+Math.sin(g)*v));let f=Math.min(m,1.5)+Math.abs(Math.sin(x))*1.2+Math.cos(x)*.15+(Math.cos(g)*l+Math.sin(g)*c)*1.6;f>u&&(u=f,d=g)}return this.viewed={q:t,dist:i,a:d,climb:n.climbs},d}inside(t){let e=Me(t.x,t.z)+1.5,i=Ft.x-t.x,n=Ft.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=Q(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,dt-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let r=t.x-i[s*3],o=t.y-i[s*3+1],h=t.z-i[s*3+2],l=Math.hypot(r,o,h)||1,c=e.r[s]+.75-l;c>0&&(t.x+=r/l*c,t.y+=o/l*c,t.z+=h/l*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let r=n.p[s],o=t.x-r.x,h=t.y-r.y,l=t.z-r.z,c=Math.hypot(o,h,l)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=h/c*u,t.z+=l/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:_i(n.pos.z),z:n.pos.z},pond:{x:_i(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}if(this.state==="photo"){this.photo.draw();return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),qe.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let a=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),r=new cl(i,{base:new URL("snake-wild/assets/",a?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=r)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
