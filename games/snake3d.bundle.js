"use strict";(()=>{var up=Object.defineProperty;var dp=(a,t,e)=>t in a?up(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var Sa=(a,t,e)=>dp(a,typeof t!="symbol"?t+"":t,e);var Xu=0,$l=1,Yu=2;var ea=1,ju=2,hn=3,Mn=0,ui=1,de=2,wn=0,hs=1,Ji=2,Zl=3,Kl=4,xo=5,Bn=100,$u=101,Zu=102,Ku=103,Ju=104,Qu=200,vo=201,td=202,ed=203,$a=204,js=205,id=206,nd=207,sd=208,rd=209,ad=210,od=211,hd=212,ld=213,cd=214,yo=0,Mo=1,_o=2,ls=3,wo=4,bo=5,So=6,Eo=7,To=0,ud=1,dd=2,bn=0,fd=1,pd=2,md=3,Ao=4,gd=5,xd=6,vd=7,Bl="attached",yd="detached",Jl=300,xs=301,vs=302,sr=303,Ro=304,ia=306,Hi=1e3,Nn=1001,Za=1002,Ii=1003,Md=1004;var na=1005;var hi=1006,Co=1007;var Xn=1008;var Qi=1009,Ql=1010,tc=1011,rr=1012,Io=1013,Yn=1014,Vi=1015,ln=1016,Po=1017,zo=1018,ar=1020,ec=35902,ic=35899,nc=1021,sc=1022,ti=1023,$s=1026,or=1027,Do=1028,Lo=1029,rc=1030,Uo=1031;var Fo=1033,sa=33776,ra=33777,aa=33778,oa=33779,ko=35840,No=35841,Bo=35842,Oo=35843,Ho=36196,Vo=37492,Go=37496,Wo=37808,qo=37809,Xo=37810,Yo=37811,jo=37812,$o=37813,Zo=37814,Ko=37815,Jo=37816,Qo=37817,th=37818,eh=37819,ih=37820,nh=37821,sh=36492,rh=36494,ah=36495,oh=36283,hh=36284,lh=36285,ch=36286;var Ur=2300,Ka=2301,Ya=2302,Ol=2400,Hl=2401,Vl=2402;var _d=3200,hr=3201;var uh=0,wd=1,Sn="",Ge="srgb",cs="srgb-linear",Fr="linear",we="srgb";var os=7680;var Gl=519,bd=512,Sd=513,Ed=514,ac=515,Td=516,Ad=517,Rd=518,Cd=519,Wl=35044,ri=35048;var oc="300 es",ji=2e3,kr=2001;var _n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Ja=180/Math.PI;function lr(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[a&255]+pi[a>>8&255]+pi[a>>16&255]+pi[a>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function pe(a,t,e){return Math.max(t,Math.min(e,a))}function fp(a,t){return(a%t+t)%t}function pl(a,t,e){return(1-e)*a+e*t}function Rr(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ci(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var ne=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=s[r+0],m=s[r+1],x=s[r+2],p=s[r+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=x,t[e+3]=p;return}if(u!==p||h!==d||l!==m||c!==x){let g=1-o,f=h*d+l*m+c*x+u*p,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let _=Math.sqrt(M),w=Math.atan2(_,f*v);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}let y=o*v;if(h=h*g+d*y,l=l*g+m*y,c=c*g+x*y,u=u*g+p*y,g===1-o){let _=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=_,l*=_,c*=_,u*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=s[r],d=s[r+1],m=s[r+2],x=s[r+3];return t[e]=o*x+c*u+h*m-l*d,t[e+1]=h*x+c*d+l*u-o*m,t[e+2]=l*x+c*m+o*d-h*u,t[e+3]=c*x-o*u-h*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(s/2),d=h(i/2),m=h(n/2),x=h(s/2);switch(r){case"XYZ":this._x=d*c*u+l*m*x,this._y=l*m*u-d*c*x,this._z=l*c*x+d*m*u,this._w=l*c*u-d*m*x;break;case"YXZ":this._x=d*c*u+l*m*x,this._y=l*m*u-d*c*x,this._z=l*c*x-d*m*u,this._w=l*c*u+d*m*x;break;case"ZXY":this._x=d*c*u-l*m*x,this._y=l*m*u+d*c*x,this._z=l*c*x+d*m*u,this._w=l*c*u-d*m*x;break;case"ZYX":this._x=d*c*u-l*m*x,this._y=l*m*u+d*c*x,this._z=l*c*x-d*m*u,this._w=l*c*u+d*m*x;break;case"YZX":this._x=d*c*u+l*m*x,this._y=l*m*u+d*c*x,this._z=l*c*x-d*m*u,this._w=l*c*u-d*m*x;break;case"XZY":this._x=d*c*u-l*m*x,this._y=l*m*u-d*c*x,this._z=l*c*x+d*m*u,this._w=l*c*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-h)*m,this._y=(s-l)*m,this._z=(r-n)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(c-h)/m,this._x=.25*m,this._y=(n+r)/m,this._z=(s+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(s-l)/m,this._x=(n+r)/m,this._y=.25*m,this._z=(h+c)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(r-n)/m,this._x=(s+l)/m,this._y=(h+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+r*o+n*l-s*h,this._y=n*c+r*h+s*o-i*l,this._z=s*c+r*l+i*h-n*o,this._w=r*c-i*o-n*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-e;return this._w=m*r+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class a{constructor(t=0,e=0,i=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,h=t.w,l=2*(r*n-o*i),c=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+h*l+r*u-o*c,this.y=i+h*c+o*l-s*u,this.z=n+h*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*r-i*h,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new V,xu=new xi,oe=class a{constructor(t,e,i,n,s,r,o,h,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l)}set(t,e,i,n,s,r,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],m=i[5],x=i[8],p=n[0],g=n[3],f=n[6],v=n[1],M=n[4],y=n[7],_=n[2],w=n[5],A=n[8];return s[0]=r*p+o*v+h*_,s[3]=r*g+o*M+h*w,s[6]=r*f+o*y+h*A,s[1]=l*p+c*v+u*_,s[4]=l*g+c*M+u*w,s[7]=l*f+c*y+u*A,s[2]=d*p+m*v+x*_,s[5]=d*g+m*M+x*w,s[8]=d*f+m*y+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-i*s*c+i*o*h+n*s*l-n*r*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*h-c*s,m=l*s-r*h,x=e*u+i*d+n*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(n*l-c*i)*p,t[2]=(o*i-n*r)*p,t[3]=d*p,t[4]=(c*e-n*h)*p,t[5]=(n*s-o*e)*p,t[6]=m*p,t[7]=(i*h-l*e)*p,t[8]=(r*e-i*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){let h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*r+l*o)+r+t,-n*l,n*h,-n*(-l*r+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new oe;function hc(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Zs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Id(){let a=Zs("canvas");return a.style.display="block",a}var vu={};function Ks(a){a in vu||(vu[a]=!0,console.warn(a))}function Pd(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var yu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let a={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===we&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[cs]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:we,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),a}var xe=pp();function yn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ys(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ds,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Zs("canvas")),Ds.width=t.width,Ds.height=t.height;let n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=yn(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(xl(n[r].image)):s.push(xl(n[r]))}else s=xl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function xl(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Qa.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gp=0,vl=new V,vi=class a extends _n{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,i=Nn,n=Nn,s=hi,r=Xn,o=ti,h=Qi,l=a.DEFAULT_ANISOTROPY,c=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=lr(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Jl;vi.DEFAULT_ANISOTROPY=1;var ge=class a{constructor(t=0,e=0,i=0,n=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],m=h[5],x=h[9],p=h[2],g=h[6],f=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-p)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+p)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(m+1)/2,_=(f+1)/2,w=(c+d)/4,A=(u+p)/4,R=(x+g)/4;return M>y&&M>_?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=A/i):y>_?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=R/n):_<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(_),i=A/s,n=R/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-x)*(g-x)+(u-p)*(u-p)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-p)/v,this.z=(d-c)/v,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new vi(n);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends to{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qi):qi.fromBufferAttribute(s,r),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Ta.subVectors(this.max,Cr),Ls.subVectors(t.a,Cr),Us.subVectors(t.b,Cr),Fs.subVectors(t.c,Cr),Pn.subVectors(Us,Ls),zn.subVectors(Fs,Us),ns.subVectors(Ls,Fs);let e=[0,-Pn.z,Pn.y,0,-zn.z,zn.y,0,-ns.z,ns.y,Pn.z,0,-Pn.x,zn.z,0,-zn.x,ns.z,0,-ns.x,-Pn.y,Pn.x,0,-zn.y,zn.x,0,-ns.y,ns.x,0];return!yl(e,Ls,Us,Fs,Ta)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,Ls,Us,Fs,Ta))?!1:(Aa.crossVectors(Pn,zn),e=[Aa.x,Aa.y,Aa.z],yl(e,Ls,Us,Fs,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new V,new V,new V,new V,new V,new V,new V,new V],qi=new V,Ea=new Ei,Ls=new V,Us=new V,Fs=new V,Pn=new V,zn=new V,ns=new V,Cr=new V,Ta=new V,Aa=new V,ss=new V;function yl(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){ss.fromArray(a,s);let o=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),h=t.dot(ss),l=e.dot(ss),c=i.dot(ss);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var xp=new Ei,Ir=new V,Ml=new V,li=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ir,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ml)),this.expandByPoint(Ir.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pn=new V,_l=new V,Ra=new V,Dn=new V,wl=new V,Ca=new V,bl=new V,Qs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_l.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(_l);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ra),o=Dn.dot(this.direction),h=-Dn.dot(Ra),l=Dn.lengthSq(),c=Math.abs(1-r*r),u,d,m,x;if(c>0)if(u=r*h-o,d=r*o-h,x=s*c,u>=0)if(d>=-x)if(d<=x){let p=1/c;u*=p,d*=p,m=u*(u+r*d+2*o)+d*(r*u+d+2*h)+l}else d=s,u=Math.max(0,-(r*d+o)),m=-u*u+d*(d+2*h)+l;else d=-s,u=Math.max(0,-(r*d+o)),m=-u*u+d*(d+2*h)+l;else d<=-x?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-h),s),m=-u*u+d*(d+2*h)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-h),s),m=d*(d+2*h)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-h),s),m=-u*u+d*(d+2*h)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),m=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(_l).addScaledVector(Ra,d),m}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,h=i+r;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,s){wl.subVectors(e,t),Ca.subVectors(i,t),bl.crossVectors(wl,Ca);let r=this.direction.dot(bl),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Dn.subVectors(this.origin,t);let h=o*this.direction.dot(Ca.crossVectors(Dn,Ca));if(h<0)return null;let l=o*this.direction.dot(wl.cross(Dn));if(l<0||h+l>r)return null;let c=-o*Dn.dot(bl);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class a{constructor(t,e,i,n,s,r,o,h,l,c,u,d,m,x,p,g){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l,c,u,d,m,x,p,g)}set(t,e,i,n,s,r,o,h,l,c,u,d,m,x,p,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=h,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=m,f[7]=x,f[11]=p,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ks.setFromMatrixColumn(t,0).length(),s=1/ks.setFromMatrixColumn(t,1).length(),r=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,m=r*u,x=o*c,p=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=m+x*l,e[5]=d-p*l,e[9]=-o*h,e[2]=p-d*l,e[6]=x+m*l,e[10]=r*h}else if(t.order==="YXZ"){let d=h*c,m=h*u,x=l*c,p=l*u;e[0]=d+p*o,e[4]=x*o-m,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=m*o-x,e[6]=p+d*o,e[10]=r*h}else if(t.order==="ZXY"){let d=h*c,m=h*u,x=l*c,p=l*u;e[0]=d-p*o,e[4]=-r*u,e[8]=x+m*o,e[1]=m+x*o,e[5]=r*c,e[9]=p-d*o,e[2]=-r*l,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let d=r*c,m=r*u,x=o*c,p=o*u;e[0]=h*c,e[4]=x*l-m,e[8]=d*l+p,e[1]=h*u,e[5]=p*l+d,e[9]=m*l-x,e[2]=-l,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let d=r*h,m=r*l,x=o*h,p=o*l;e[0]=h*c,e[4]=p-d*u,e[8]=x*u+m,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=m*u+x,e[10]=d-p*u}else if(t.order==="XZY"){let d=r*h,m=r*l,x=o*h,p=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+p,e[5]=r*c,e[9]=m*u-x,e[2]=x*u-m,e[6]=o*c,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,yp)}lookAt(t,e,i){let n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Ln.crossVectors(i,Li),Ln.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Ln.crossVectors(i,Li)),Ln.normalize(),Ia.crossVectors(Li,Ln),n[0]=Ln.x,n[4]=Ia.x,n[8]=Li.x,n[1]=Ln.y,n[5]=Ia.y,n[9]=Li.y,n[2]=Ln.z,n[6]=Ia.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],m=i[13],x=i[2],p=i[6],g=i[10],f=i[14],v=i[3],M=i[7],y=i[11],_=i[15],w=n[0],A=n[4],R=n[8],b=n[12],E=n[1],P=n[5],S=n[9],C=n[13],L=n[2],T=n[6],I=n[10],z=n[14],U=n[3],O=n[7],X=n[11],Z=n[15];return s[0]=r*w+o*E+h*L+l*U,s[4]=r*A+o*P+h*T+l*O,s[8]=r*R+o*S+h*I+l*X,s[12]=r*b+o*C+h*z+l*Z,s[1]=c*w+u*E+d*L+m*U,s[5]=c*A+u*P+d*T+m*O,s[9]=c*R+u*S+d*I+m*X,s[13]=c*b+u*C+d*z+m*Z,s[2]=x*w+p*E+g*L+f*U,s[6]=x*A+p*P+g*T+f*O,s[10]=x*R+p*S+g*I+f*X,s[14]=x*b+p*C+g*z+f*Z,s[3]=v*w+M*E+y*L+_*U,s[7]=v*A+M*P+y*T+_*O,s[11]=v*R+M*S+y*I+_*X,s[15]=v*b+M*C+y*z+_*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],m=t[14],x=t[3],p=t[7],g=t[11],f=t[15];return x*(+s*h*u-n*l*u-s*o*d+i*l*d+n*o*m-i*h*m)+p*(+e*h*m-e*l*d+s*r*d-n*r*m+n*l*c-s*h*c)+g*(+e*l*u-e*o*m-s*r*u+i*r*m+s*o*c-i*l*c)+f*(-n*o*c-e*h*u+e*o*d+n*r*u-i*r*d+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],m=t[11],x=t[12],p=t[13],g=t[14],f=t[15],v=u*g*l-p*d*l+p*h*m-o*g*m-u*h*f+o*d*f,M=x*d*l-c*g*l-x*h*m+r*g*m+c*h*f-r*d*f,y=c*p*l-x*u*l+x*o*m-r*p*m-c*o*f+r*u*f,_=x*u*h-c*p*h-x*o*d+r*p*d+c*o*g-r*u*g,w=e*v+i*M+n*y+s*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=v*A,t[1]=(p*d*s-u*g*s-p*n*m+i*g*m+u*n*f-i*d*f)*A,t[2]=(o*g*s-p*h*s+p*n*l-i*g*l-o*n*f+i*h*f)*A,t[3]=(u*h*s-o*d*s-u*n*l+i*d*l+o*n*m-i*h*m)*A,t[4]=M*A,t[5]=(c*g*s-x*d*s+x*n*m-e*g*m-c*n*f+e*d*f)*A,t[6]=(x*h*s-r*g*s-x*n*l+e*g*l+r*n*f-e*h*f)*A,t[7]=(r*d*s-c*h*s+c*n*l-e*d*l-r*n*m+e*h*m)*A,t[8]=y*A,t[9]=(x*u*s-c*p*s-x*i*m+e*p*m+c*i*f-e*u*f)*A,t[10]=(r*p*s-x*o*s+x*i*l-e*p*l-r*i*f+e*o*f)*A,t[11]=(c*o*s-r*u*s-c*i*l+e*u*l+r*i*m-e*o*m)*A,t[12]=_*A,t[13]=(c*p*n-x*u*n+x*i*d-e*p*d-c*i*g+e*u*g)*A,t[14]=(x*o*n-r*p*n-x*i*h+e*p*h+r*i*g-e*o*g)*A,t[15]=(r*u*n-c*o*n+c*i*h-e*u*h-r*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,h=t.z,l=s*r,c=s*o;return this.set(l*r+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*r,0,l*h-n*o,c*h+n*r,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,o=e._z,h=e._w,l=s+s,c=r+r,u=o+o,d=s*l,m=s*c,x=s*u,p=r*c,g=r*u,f=o*u,v=h*l,M=h*c,y=h*u,_=i.x,w=i.y,A=i.z;return n[0]=(1-(p+f))*_,n[1]=(m+y)*_,n[2]=(x-M)*_,n[3]=0,n[4]=(m-y)*w,n[5]=(1-(d+f))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(x+M)*A,n[9]=(g-v)*A,n[10]=(1-(d+p))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=ks.set(n[0],n[1],n[2]).length(),r=ks.set(n[4],n[5],n[6]).length(),o=ks.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Xi.copy(this);let l=1/s,c=1/r,u=1/o;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=c,Xi.elements[5]*=c,Xi.elements[6]*=c,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=ji,h=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),m=(i+n)/(i-n),x,p;if(h)x=s/(r-s),p=r*s/(r-s);else if(o===ji)x=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===kr)x=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=ji,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),m=-(i+n)/(i-n),x,p;if(h)x=1/(r-s),p=r/(r-s);else if(o===ji)x=-2/(r-s),p=-(r+s)/(r-s);else if(o===kr)x=-1/(r-s),p=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new V,Xi=new Xt,vp=new V(0,0,0),yp=new V(1,1,1),Ln=new V,Ia=new V,Li=new V,_u=new Xt,wu=new xi,Pi=class a{constructor(t=0,e=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,bu=new V,Ns=new xi,mn=new Xt,Pa=new V,Pr=new V,_p=new V,wp=new xi,Su=new V(1,0,0),Eu=new V(0,1,0),Tu=new V(0,0,1),Au={type:"added"},bp={type:"removed"},Bs={type:"childadded",child:null},Sl={type:"childremoved",child:null},Re=class a extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new V,e=new Pi,i=new xi,n=new V(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Xt},normalMatrix:{value:new oe}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Pr,Pa,this.up):mn.lookAt(Pa,Pr,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),Ns.setFromRotationMatrix(mn),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),m=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=n,i;function r(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Re.DEFAULT_UP=new V(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new V,gn=new V,El=new V,xn=new V,Os=new V,Hs=new V,Ru=new V,Tl=new V,Al=new V,Rl=new V,Cl=new ge,Il=new ge,Pl=new ge,kn=class a{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),gn.subVectors(i,e),El.subVectors(t,e);let r=Yi.dot(Yi),o=Yi.dot(gn),h=Yi.dot(El),l=gn.dot(gn),c=gn.dot(El),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(l*h-o*c)*d,x=(r*c-o*h)*d;return s.set(1-m-x,x,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,n,s,r,o,h){return this.getBarycoord(t,e,i,n,xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,xn.x),h.addScaledVector(r,xn.y),h.addScaledVector(o,xn.z),h)}static getInterpolatedAttribute(t,e,i,n,s,r){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,i),Pl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Cl,s.x),r.addScaledVector(Il,s.y),r.addScaledVector(Pl,s.z),r}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),gn.subVectors(t,e),Yi.cross(gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Yi.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return a.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,o;Os.subVectors(n,i),Hs.subVectors(s,i),Tl.subVectors(t,i);let h=Os.dot(Tl),l=Hs.dot(Tl);if(h<=0&&l<=0)return e.copy(i);Al.subVectors(t,n);let c=Os.dot(Al),u=Hs.dot(Al);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return r=h/(h-c),e.copy(i).addScaledVector(Os,r);Rl.subVectors(t,s);let m=Os.dot(Rl),x=Hs.dot(Rl);if(x>=0&&m<=x)return e.copy(s);let p=m*l-h*x;if(p<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Hs,o);let g=c*x-m*u;if(g<=0&&u-c>=0&&m-x>=0)return Ru.subVectors(s,n),o=(u-c)/(u-c+(m-x)),e.copy(n).addScaledVector(Ru,o);let f=1/(g+p+d);return r=p*f,o=d*f,e.copy(i).addScaledVector(Os,r).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},za={h:0,s:0,l:0};function zl(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=fp(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=zl(r,s,t+1/3),this.g=zl(r,s,t),this.b=zl(r,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=Ge){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return xe.workingToColorSpace(mi.copy(this),t),Math.round(pe(mi.r*255,0,255))*65536+Math.round(pe(mi.g*255,0,255))*256+Math.round(pe(mi.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,s=mi.b,r=Math.max(i,n,s),o=Math.min(i,n,s),h,l,c=(o+r)/2;if(o===r)h=0,l=0;else{let u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case i:h=(n-s)/u+(n<s?6:0);break;case n:h=(s-i)/u+2;break;case s:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=Ge){xe.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(za);let i=pl(Un.h,za.h,e),n=pl(Un.s,za.s,e),s=pl(Un.l,za.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Zt;Zt.NAMES=zd;var Sp=0,an=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=hs,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=js,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==js&&(i.blendDst=this.blendDst),this.blendEquation!==Bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let h=s[o];delete h.metadata,r.push(h)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},On=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vn=Ep();function Ep(){let a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(i[h]=1024>>-l-14,i[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(i[h]=l+15<<10,i[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(i[h]=31744,i[h|256]=64512,n[h]=24,n[h|256]=24):(i[h]=31744,i[h|256]=64512,n[h]=13,n[h|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)r[h]=h<<23;r[31]=1199570944,r[32]=2147483648;for(let h=33;h<63;++h)r[h]=2147483648+(h-32<<23);r[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function Tp(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=pe(a,-65504,65504),vn.floatView[0]=a;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function Ap(a){let t=a>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(a&1023)]+vn.exponentTable[t],vn.floatView[0]}var us=class{static toHalfFloat(t){return Tp(t)}static fromHalfFloat(t){return Ap(t)}},$e=new V,Da=new ne,Rp=0,ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wl,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ci(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),i=Ci(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),i=Ci(i,this.array),n=Ci(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),i=Ci(i,this.array),n=Ci(n,this.array),s=Ci(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var ds=class extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Or=class extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Tt=class extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cp=0,Oi=new Xt,Dl=new Re,Vs=new V,Ui=new Ei,zr=new Ei,si=new V,Ht=class a extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?Or:ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(si.addVectors(Ui.min,zr.min),Ui.expandByPoint(si),si.addVectors(Ui.max,zr.max),Ui.expandByPoint(si)):(Ui.expandByPoint(zr.min),Ui.expandByPoint(zr.max))}Ui.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)si.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(si));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)si.fromBufferAttribute(o,l),h&&(Vs.fromBufferAttribute(t,l),si.add(Vs)),n=Math.max(n,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],h=[];for(let R=0;R<i.count;R++)o[R]=new V,h[R]=new V;let l=new V,c=new V,u=new V,d=new ne,m=new ne,x=new ne,p=new V,g=new V;function f(R,b,E){l.fromBufferAttribute(i,R),c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),x.fromBufferAttribute(s,E),c.sub(l),u.sub(l),m.sub(d),x.sub(d);let P=1/(m.x*x.y-x.x*m.y);isFinite(P)&&(p.copy(c).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(P),g.copy(u).multiplyScalar(m.x).addScaledVector(c,-x.x).multiplyScalar(P),o[R].add(p),o[b].add(p),o[E].add(p),h[R].add(g),h[b].add(g),h[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let E=v[R],P=E.start,S=E.count;for(let C=P,L=P+S;C<L;C+=3)f(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new V,y=new V,_=new V,w=new V;function A(R){_.fromBufferAttribute(n,R),w.copy(_);let b=o[R];M.copy(b),M.sub(_.multiplyScalar(_.dot(b))).normalize(),y.crossVectors(w,b);let P=y.dot(h[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,b=v.length;R<b;++R){let E=v[R],P=E.start,S=E.count;for(let C=P,L=P+S;C<L;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let n=new V,s=new V,r=new V,o=new V,h=new V,l=new V,c=new V,u=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),h.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),o.add(c),h.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),m=0,x=0;for(let p=0,g=h.length;p<g;p++){o.isInterleavedBufferAttribute?m=h[p]*o.data.stride+o.offset:m=h[p]*c;for(let f=0;f<c;f++)d[x++]=l[m++]}return new ie(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],m=t(d,i);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,h=r.length;o<h;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];c.push(m.toJSON(t.data))}c.length>0&&(n[h]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Xt,rs=new Qs,La=new li,Iu=new V,Ua=new V,Fa=new V,ka=new V,Ll=new V,Na=new V,Pu=new V,Ba=new V,Qt=class extends Re{constructor(t=new Ht,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Na.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(Ll.fromBufferAttribute(u,t),r?Na.addScaledVector(Ll,c):Na.addScaledVector(Ll.sub(e),c))}e.add(Na)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(La.containsPoint(rs.origin)===!1&&(rs.intersectSphere(La,Iu)===null||rs.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Cu.copy(s).invert(),rs.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,p=d.length;x<p;x++){let g=d[x],f=r[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let y=v,_=M;y<_;y+=3){let w=o.getX(y),A=o.getX(y+1),R=o.getX(y+2);n=Oa(this,f,t,i,l,c,u,w,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);for(let g=x,f=p;g<f;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=Oa(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(r))for(let x=0,p=d.length;x<p;x++){let g=d[x],f=r[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let y=v,_=M;y<_;y+=3){let w=y,A=y+1,R=y+2;n=Oa(this,f,t,i,l,c,u,w,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,m.start),p=Math.min(h.count,m.start+m.count);for(let g=x,f=p;g<f;g+=3){let v=g,M=g+1,y=g+2;n=Oa(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Ip(a,t,e,i,n,s,r,o){let h;if(t.side===ui?h=i.intersectTriangle(r,s,n,!0,o):h=i.intersectTriangle(n,s,r,t.side===Mn,o),h===null)return null;Ba.copy(o),Ba.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:a}}function Oa(a,t,e,i,n,s,r,o,h,l){a.getVertexPosition(o,Ua),a.getVertexPosition(h,Fa),a.getVertexPosition(l,ka);let c=Ip(a,t,e,i,Ua,Fa,ka,Pu);if(c){let u=new V;kn.getBarycoord(Pu,Ua,Fa,ka,u),n&&(c.uv=kn.getInterpolatedAttribute(n,o,h,l,u,new ne)),s&&(c.uv1=kn.getInterpolatedAttribute(s,o,h,l,u,new ne)),r&&(c.normal=kn.getInterpolatedAttribute(r,o,h,l,u,new V),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new V,materialIndex:0};kn.getNormal(Ua,Fa,ka,d.normal),c.face=d,c.barycoord=u}return c}var tr=class a extends Ht{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let h=[],l=[],c=[],u=[],d=0,m=0;x("z","y","x",-1,-1,i,e,t,r,s,0),x("z","y","x",1,-1,i,e,-t,r,s,1),x("x","z","y",1,1,t,i,e,n,r,2),x("x","z","y",1,-1,t,i,-e,n,r,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(u,2));function x(p,g,f,v,M,y,_,w,A,R,b){let E=y/A,P=_/R,S=y/2,C=_/2,L=w/2,T=A+1,I=R+1,z=0,U=0,O=new V;for(let X=0;X<I;X++){let Z=X*P-C;for(let et=0;et<T;et++){let ht=et*E-S;O[p]=ht*v,O[g]=Z*M,O[f]=L,l.push(O.x,O.y,O.z),O[p]=0,O[g]=0,O[f]=w>0?1:-1,c.push(O.x,O.y,O.z),u.push(et/A),u.push(1-X/R),z+=1}}for(let X=0;X<R;X++)for(let Z=0;Z<A;Z++){let et=d+Z+T*X,ht=d+Z+T*(X+1),dt=d+(Z+1)+T*(X+1),ft=d+(Z+1)+T*X;h.push(et,ht,ft),h.push(ht,dt,ft),U+=6}o.addGroup(m,U,b),m+=U,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(a){let t={};for(let e in a){t[e]={};for(let i in a[e]){let n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Mi(a){let t={};for(let e=0;e<a.length;e++){let i=ys(a[e]);for(let n in i)t[n]=i[n]}return t}function Pp(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function lc(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Dd={clone:ys,merge:Mi},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Hr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new V,zu=new ne,Du=new ne,gi=class extends Hr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Du),e.subVectors(Du,zu)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let h=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/h,e-=r.offsetY*i/l,n*=r.width/h,i*=r.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,io=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gi(Gs,Ws,t,e);n.layers=this.layers,this.add(n);let s=new gi(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new gi(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new gi(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let h=new gi(Gs,Ws,t,e);h.layers=this.layers,this.add(h);let l=new gi(Gs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,h]=e;for(let l of e)this.remove(l);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=p,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Vr=class extends vi{constructor(t=[],e=xs,i,n,s,r,o,h,l,c){super(t,e,i,n,s,r,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},no=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tr(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:wn});s.uniforms.tEquirect.value=e;let r=new Qt(n,s),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=hi),new io(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}},Ae=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let p of t.hand.values()){let g=e.getJointPose(p,i),f=this._getHandJoint(l,p);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gr=class a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lu=new V,Uu=new ge,Fu=new ge,Up=new V,ku=new Xt,Ha=new V,Ul=new li,Nu=new Xt,Fl=new Qs,fs=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingSphere.expandByPoint(Ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(n),t.ray.intersectsSphere(Ul)!==!1&&(Nu.copy(n).invert(),Fl.copy(t.ray).applyMatrix4(Nu),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Uu.fromBufferAttribute(n.attributes.skinIndex,t),Fu.fromBufferAttribute(n.attributes.skinWeight,t),Lu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let r=Fu.getComponent(s);if(r!==0){let o=Uu.getComponent(s);ku.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Up.copy(Lu).applyMatrix4(ku),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},Hn=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends vi{constructor(t=null,e=1,i=1,n,s,r,o,h,l=Ii,c=Ii,u,d){super(null,r,o,h,l,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bu=new Xt,Fp=new Xt,ps=class a{constructor(t=[],e=[]){this.uuid=lr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Xt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let o=t[s]?t[s].matrixWorld:Fp;Bu.multiplyMatrices(o,e[s]),Bu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new $i(e,t,t,ti,Vi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Hn),this.bones.push(r),this.boneInverses.push(new Xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let r=e[n];t.bones.push(r.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},ci=class extends ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Xt,Ou=new Xt,Va=[],Hu=new Ei,kp=new Xt,Dr=new Qt,Lr=new li,Qe=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Hu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Lr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qs),Ou.multiplyMatrices(i,qs),Dr.matrixWorld=Ou,Dr.raycast(t,Va);for(let r=0,o=Va.length;r<o;r++){let h=Va[r];h.instanceId=s,h.object=this,e.push(h)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(n*this.count),n,this.count,Do,Vi));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new V,Np=new V,Bp=new oe,sn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=kl.subVectors(i,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bp.getNormalMatrix(t),n=this.coplanarPoint(kl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new li,Op=new ne(.5,.5),Ga=new V,Vn=class{constructor(t=new sn,e=new sn,i=new sn,n=new sn,s=new sn,r=new sn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],d=s[6],m=s[7],x=s[8],p=s[9],g=s[10],f=s[11],v=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,m-c,f-x,_-v).normalize(),n[1].setComponents(l+r,m+c,f+x,_+v).normalize(),n[2].setComponents(l+o,m+u,f+p,_+M).normalize(),n[3].setComponents(l-o,m-u,f-p,_-M).normalize(),i)n[4].setComponents(h,d,g,y).normalize(),n[5].setComponents(l-h,m-d,f-g,_-y).normalize();else if(n[4].setComponents(l-h,m-d,f-g,_-y).normalize(),e===ji)n[5].setComponents(l+h,m+d,f+g,_+y).normalize();else if(e===kr)n[5].setComponents(h,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=Op.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ga.x=n.normal.x>0?t.max.x:t.min.x,Ga.y=n.normal.y>0?t.max.y:t.min.y,Ga.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new Xt,ql=new Qs,Wa=new li,qa=new V,Zi=class extends Re{constructor(t=new Ht,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(n),Wa.radius+=s,t.ray.intersectsSphere(Wa)===!1)return;Vu.copy(n).invert(),ql.copy(t.ray).applyMatrix4(Vu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let x=d,p=m;x<p;x++){let g=l.getX(x);qa.fromBufferAttribute(u,g),Gu(qa,g,h,n,t,e,this)}}else{let d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=d,p=m;x<p;x++)qa.fromBufferAttribute(u,x),Gu(qa,x,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Gu(a,t,e,i,n,s,r){let o=ql.distanceSqToPoint(a);if(o<e){let h=new V;ql.closestPointToPoint(a,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var yi=class extends vi{constructor(t,e,i,n,s,r,o,h,l){super(t,e,i,n,s,r,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qr=class extends vi{constructor(t,e,i=Yn,n,s,r,o=Ii,h=Ii,l,c=$s,u=1){if(c!==$s&&c!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,r,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Yr=class a extends Ht{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],o=[],h=[],l=new V,c=new ne;r.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=i+u/e*n;l.x=t*Math.cos(m),l.y=t*Math.sin(m),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class a extends Ht{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],m=[],x=0,p=[],g=i/2,f=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(m,2));function v(){let y=new V,_=new V,w=0,A=(e-t)/i;for(let R=0;R<=s;R++){let b=[],E=R/s,P=E*(e-t)+t;for(let S=0;S<=n;S++){let C=S/n,L=C*h+o,T=Math.sin(L),I=Math.cos(L);_.x=P*T,_.y=-E*i+g,_.z=P*I,u.push(_.x,_.y,_.z),y.set(T,A,I).normalize(),d.push(y.x,y.y,y.z),m.push(C,1-E),b.push(x++)}p.push(b)}for(let R=0;R<n;R++)for(let b=0;b<s;b++){let E=p[b][R],P=p[b+1][R],S=p[b+1][R+1],C=p[b][R+1];(t>0||b!==0)&&(c.push(E,P,C),w+=3),(e>0||b!==s-1)&&(c.push(P,S,C),w+=3)}l.addGroup(f,w,0),f+=w}function M(y){let _=x,w=new ne,A=new V,R=0,b=y===!0?t:e,E=y===!0?1:-1;for(let S=1;S<=n;S++)u.push(0,g*E,0),d.push(0,E,0),m.push(.5,.5),x++;let P=x;for(let S=0;S<=n;S++){let L=S/n*h+o,T=Math.cos(L),I=Math.sin(L);A.x=b*I,A.y=g*E,A.z=b*T,u.push(A.x,A.y,A.z),d.push(0,E,0),w.x=T*.5+.5,w.y=I*.5*E+.5,m.push(w.x,w.y),x++}for(let S=0;S<n;S++){let C=_+S,L=P+S;y===!0?c.push(L,L+1,C):c.push(L+1,L,C),R+=3}l.addGroup(f,R,y===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class a extends ir{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ze=class a extends Ht{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,r=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,m=[],x=[],p=[],g=[];for(let f=0;f<c;f++){let v=f*d-r;for(let M=0;M<l;M++){let y=M*u-s;x.push(y,-v,0),p.push(0,0,1),g.push(M/o),g.push(1-f/h)}}for(let f=0;f<h;f++)for(let v=0;v<o;v++){let M=v+l*f,y=v+l*(f+1),_=v+1+l*(f+1),w=v+1+l*f;m.push(M,y,w),m.push(y,_,w)}this.setIndex(m),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ki=class a extends Ht{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(r+o,Math.PI),l=0,c=[],u=new V,d=new V,m=[],x=[],p=[],g=[];for(let f=0;f<=i;f++){let v=[],M=f/i,y=0;f===0&&r===0?y=.5/e:f===i&&h===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let w=_/e;u.x=-t*Math.cos(n+w*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(n+w*s)*Math.sin(r+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),g.push(w+y,1-M),v.push(l++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let M=c[f][v+1],y=c[f][v],_=c[f+1][v],w=c[f+1][v+1];(f!==0||r>0)&&m.push(M,y,w),(f!==i-1||h<Math.PI)&&m.push(y,_,w)}this.setIndex(m),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var he=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends an{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gn=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xa(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Hp(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var ms=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends ms{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],h=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:s=t,o=2*e-i;break;case Vl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Hl:r=t,h=2*i-e;break;case Vl:r=1,h=i+n[1]-n[0];break;default:r=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-e)/(n-e),p=x*x,g=p*x,f=-d*g+2*d*p-d*x,v=(1+d)*g+(-1.5-2*d)*p+(-.5+d)*x+1,M=(-1-m)*g+(1.5+m)*p+.5*x,y=m*g-m*p;for(let _=0;_!==o;++_)s[_]=f*r[c+_]+v*r[l+_]+M*r[h+_]+y*r[u+_];return s}},oo=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[h+d]*c;return s}},ho=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(n!==void 0&&Hp(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ya,s=t.length-1,r=1;for(let o=1;o<s;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,d=u-i,m=u+i;for(let x=0;x!==i;++x){let p=e[u+x];if(p!==e[d+x]||p!==e[m+x]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let u=o*i,d=r*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,h=r*i,l=0;l!==i;++l)e[h+l]=e[o+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ka;var Wn=class extends Fi{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ur;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};lo.prototype.ValueTypeName="color";var co=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="number";var uo=class extends ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)xi.slerpFlat(s,0,r,l-o,r,l,h);return s}},$r=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Fi{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ur;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};fo.prototype.ValueTypeName="vector";var ja={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},po=class{constructor(t,e,i){let n=this,s=!1,r=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ld=new po,nr=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=new WeakMap,mo=class extends nr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=ja.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Xs.get(r);u===void 0&&(u=[],Xs.set(r,u)),u.push({onLoad:e,onError:n})}return r}let o=Zs("img");function h(){c(),e&&e(this);let u=Xs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Xs.delete(this),s.manager.itemEnd(t)}function l(u){c(),n&&n(u),ja.remove(`image:${t}`);let d=Xs.get(this)||[];for(let m=0;m<d.length;m++){let x=d[m];x.onError&&x.onError(u)}Xs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Zr=class extends nr{constructor(t){super(t)}load(t,e,i,n){let s=new vi,r=new mo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Kr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jr=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new Xt,Wu=new V,qu=new V,Xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qr=class extends Hr{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,r=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yl=class extends Xl{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gs=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var go=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var cc="\\[\\]\\.:\\/",Vp=new RegExp("["+cc+"]","g"),uc="[^"+cc+"]",Gp="[^"+cc.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",uc),qp=/(WCOD+)?/.source.replace("WCOD",Gp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),jp=new RegExp("^"+Wp+qp+Xp+Yp+"$"),$p=["material","materials","bones","map"],jl=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class a{constructor(t,e,i){this.path=e,this.parsedPath=i||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,i):new a(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);$p.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[n];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=jl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);function dc(a,t,e,i){let n=Zp(i);switch(e){case nc:return a*t;case Do:return a*t/n.components*n.byteLength;case Lo:return a*t/n.components*n.byteLength;case rc:return a*t*2/n.components*n.byteLength;case Uo:return a*t*2/n.components*n.byteLength;case sc:return a*t*3/n.components*n.byteLength;case ti:return a*t*4/n.components*n.byteLength;case Fo:return a*t*4/n.components*n.byteLength;case sa:case ra:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(a,16)*Math.max(t,8)/4;case ko:case Bo:return Math.max(a,8)*Math.max(t,8)/2;case Ho:case Vo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case ah:return Math.ceil(a/4)*Math.ceil(t/4)*16;case oh:case hh:return Math.ceil(a/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(a){switch(a){case Qi:case Ql:return{byteLength:1,components:1};case rr:case tc:case ln:return{byteLength:2,components:1};case Po:case zo:return{byteLength:2,components:4};case Yn:case Io:case Vi:return{byteLength:4,components:1};case ec:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rf(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function nm(a){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=a.createBuffer();a.bindBuffer(h,d),a.bufferData(h,l,c),o.onUploadCallback();let m;if(l instanceof Float32Array)m=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=a.HALF_FLOAT:m=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=a.SHORT;else if(l instanceof Uint32Array)m=a.UNSIGNED_INT;else if(l instanceof Int32Array)m=a.INT;else if(l instanceof Int8Array)m=a.BYTE;else if(l instanceof Uint8Array)m=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,l){let c=h.array,u=h.updateRanges;if(a.bindBuffer(l,o),u.length===0)a.bufferSubData(l,0,c);else{u.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];a.bufferSubData(l,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(a.deleteBuffer(h.buffer),t.delete(o))}function r(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,h),l.version=o.version}}return{get:n,remove:s,update:r}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:hm,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:xm,bumpmap_pars_fragment:vm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:wm,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:Em,color_vertex:Tm,common:Am,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:zm,emissivemap_pars_fragment:Dm,colorspace_fragment:Lm,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:km,envmap_pars_fragment:Nm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:Om,fog_vertex:Hm,fog_pars_vertex:Vm,fog_fragment:Gm,fog_pars_fragment:Wm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Xm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:jm,lights_pars_begin:$m,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:i0,lights_fragment_begin:n0,lights_fragment_maps:s0,lights_fragment_end:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:v0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:_0,normal_fragment_maps:w0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:z0,premultiplied_alpha_fragment:D0,project_vertex:L0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:O0,shadowmap_vertex:H0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:q0,skinnormal_vertex:X0,specularmap_fragment:Y0,specularmap_pars_fragment:j0,tonemapping_fragment:$0,tonemapping_pars_fragment:Z0,transmission_fragment:K0,transmission_pars_fragment:J0,uv_pars_fragment:Q0,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ig,background_vert:ng,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:ag,cube_vert:og,cube_frag:hg,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:ug,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:_g,meshmatcap_frag:wg,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Ig,points_vert:Pg,points_frag:zg,shadow_vert:Dg,shadow_frag:Lg,sprite_vert:Ug,sprite_frag:Fg},Pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},cn={basic:{uniforms:Mi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Mi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Mi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Mi([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Mi([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Mi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Mi([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Mi([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Mi([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Mi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Mi([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Mi([Pt.common,Pt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Mi([Pt.lights,Pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};cn.physical={uniforms:Mi([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var dh={r:0,b:0,g:0},Ms=new Pi,kg=new Xt;function Ng(a,t,e,i,n,s,r){let o=new Zt(0),h=s===!0?0:1,l,c,u=null,d=0,m=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function p(M){let y=!1,_=x(M);_===null?f(o,h):_&&_.isColor&&(f(_,1),y=!0);let w=a.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===ia)?(c===void 0&&(c=new Qt(new tr(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ys(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Ms)),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,(u!==_||d!==_.version||m!==a.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,m=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qt(new Ze(2,2),new Ce({name:"BackgroundMaterial",uniforms:ys(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==a.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,m=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,y){M.getRGB(dh,lc(a)),i.buffers.color.setClear(dh.r,dh.g,dh.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),h=y,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,f(o,h)},render:p,addToRenderList:g,dispose:v}}function Bg(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,r=!1;function o(E,P,S,C,L){let T=!1,I=u(C,S,P);s!==I&&(s=I,l(s.object)),T=m(E,C,S,L),T&&x(E,C,S,L),L!==null&&t.update(L,a.ELEMENT_ARRAY_BUFFER),(T||r)&&(r=!1,y(E,P,S,C),L!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function h(){return a.createVertexArray()}function l(E){return a.bindVertexArray(E)}function c(E){return a.deleteVertexArray(E)}function u(E,P,S){let C=S.wireframe===!0,L=i[E.id];L===void 0&&(L={},i[E.id]=L);let T=L[P.id];T===void 0&&(T={},L[P.id]=T);let I=T[C];return I===void 0&&(I=d(h()),T[C]=I),I}function d(E){let P=[],S=[],C=[];for(let L=0;L<e;L++)P[L]=0,S[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:S,attributeDivisors:C,object:E,attributes:{},index:null}}function m(E,P,S,C){let L=s.attributes,T=P.attributes,I=0,z=S.getAttributes();for(let U in z)if(z[U].location>=0){let X=L[U],Z=T[U];if(Z===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),X===void 0||X.attribute!==Z||Z&&X.data!==Z.data)return!0;I++}return s.attributesNum!==I||s.index!==C}function x(E,P,S,C){let L={},T=P.attributes,I=0,z=S.getAttributes();for(let U in z)if(z[U].location>=0){let X=T[U];X===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let Z={};Z.attribute=X,X&&X.data&&(Z.data=X.data),L[U]=Z,I++}s.attributes=L,s.attributesNum=I,s.index=C}function p(){let E=s.newAttributes;for(let P=0,S=E.length;P<S;P++)E[P]=0}function g(E){f(E,0)}function f(E,P){let S=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;S[E]=1,C[E]===0&&(a.enableVertexAttribArray(E),C[E]=1),L[E]!==P&&(a.vertexAttribDivisor(E,P),L[E]=P)}function v(){let E=s.newAttributes,P=s.enabledAttributes;for(let S=0,C=P.length;S<C;S++)P[S]!==E[S]&&(a.disableVertexAttribArray(S),P[S]=0)}function M(E,P,S,C,L,T,I){I===!0?a.vertexAttribIPointer(E,P,S,L,T):a.vertexAttribPointer(E,P,S,C,L,T)}function y(E,P,S,C){p();let L=C.attributes,T=S.getAttributes(),I=P.defaultAttributeValues;for(let z in T){let U=T[z];if(U.location>=0){let O=L[z];if(O===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){let X=O.normalized,Z=O.itemSize,et=t.get(O);if(et===void 0)continue;let ht=et.buffer,dt=et.type,ft=et.bytesPerElement,$=dt===a.INT||dt===a.UNSIGNED_INT||O.gpuType===Io;if(O.isInterleavedBufferAttribute){let nt=O.data,B=nt.stride,q=O.offset;if(nt.isInstancedInterleavedBuffer){for(let G=0;G<U.locationSize;G++)f(U.location+G,nt.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let G=0;G<U.locationSize;G++)g(U.location+G);a.bindBuffer(a.ARRAY_BUFFER,ht);for(let G=0;G<U.locationSize;G++)M(U.location+G,Z/U.locationSize,dt,X,B*ft,(q+Z/U.locationSize*G)*ft,$)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<U.locationSize;nt++)f(U.location+nt,O.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<U.locationSize;nt++)g(U.location+nt);a.bindBuffer(a.ARRAY_BUFFER,ht);for(let nt=0;nt<U.locationSize;nt++)M(U.location+nt,Z/U.locationSize,dt,X,Z*ft,Z/U.locationSize*nt*ft,$)}}else if(I!==void 0){let X=I[z];if(X!==void 0)switch(X.length){case 2:a.vertexAttrib2fv(U.location,X);break;case 3:a.vertexAttrib3fv(U.location,X);break;case 4:a.vertexAttrib4fv(U.location,X);break;default:a.vertexAttrib1fv(U.location,X)}}}}v()}function _(){R();for(let E in i){let P=i[E];for(let S in P){let C=P[S];for(let L in C)c(C[L].object),delete C[L];delete P[S]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let S in P){let C=P[S];for(let L in C)c(C[L].object),delete C[L];delete P[S]}delete i[E.id]}function A(E){for(let P in i){let S=i[P];if(S[E.id]===void 0)continue;let C=S[E.id];for(let L in C)c(C[L].object),delete C[L];delete S[E.id]}}function R(){b(),r=!0,s!==n&&(s=n,l(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:p,enableAttribute:g,disableUnusedAttributes:v}}function Og(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(a.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];e.update(m,i,1)}function h(l,c,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)r(l[x],c[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,u);let x=0;for(let p=0;p<u;p++)x+=c[p]*d[p];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Hg(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){return!(A!==ti&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qi&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vi&&!R)}function h(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,w=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:w}}function Vg(a){let t=this,e=null,i=0,n=!1,s=!1,r=new sn,o=new oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||n;return n=d,i=u.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,p=u.clipIntersection,g=u.clipShadows,f=a.get(u);if(!n||x===null||x.length===0||s&&!g)s?c(null):l();else{let v=s?0:i,M=v*4,y=f.clippingState||null;h.value=y,y=c(x,d,M,m);for(let _=0;_!==M;++_)y[_]=e[_];f.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,m,x){let p=u!==null?u.length:0,g=null;if(p!==0){if(g=h.value,x!==!0||g===null){let f=m+p*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,y=m;M!==p;++M,y+=4)r.copy(u[M]).applyMatrix4(v,o),r.normal.toArray(g,y),g[y+3]=r.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function Gg(a){let t=new WeakMap;function e(r,o){return o===sr?r.mapping=xs:o===Ro&&(r.mapping=vs),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===sr||o===Ro)if(t.has(r)){let h=t.get(r).texture;return e(h,r.mapping)}else{let h=r.image;if(h&&h.height>0){let l=new no(h.height);return l.fromEquirectangularTexture(a,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ur=4,Ud=[.125,.215,.35,.446,.526,.582],bs=20,fc=new Qr,Fd=new Zt,pc=null,mc=0,gc=0,xc=!1,ws=(1+Math.sqrt(5))/2,cr=1/ws,kd=[new V(-ws,cr,0),new V(ws,cr,0),new V(-cr,0,ws),new V(cr,0,ws),new V(0,ws,-cr),new V(0,ws,cr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Wg=new V,fr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:r=256,position:o=Wg}=s;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=xc,t.scissorTest=!1,fh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:ln,format:ti,colorSpace:cs,depthBuffer:!1},n=Nd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(s)),this._blurMaterial=Xg(s,t,e)}return n}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,n,s){let h=new gi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Fd),u.toneMapping=bn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let p=new On({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),g=new Qt(new tr,p),f=!1,v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,f=!0):(p.color.copy(Fd),f=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[M],s.y,s.z)):y===1?(h.up.set(0,0,l[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[M],s.z)):(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[M]));let _=this._cubeSize;fh(n,y*_,M>2?_:0,_,_),u.setRenderTarget(n),f&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===xs||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;fh(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(r,fc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kd[(n-s-1)%kd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){let h=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[n],l),d=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*bs-1),p=s/x,g=isFinite(s)?1+Math.floor(c*p):bs;g>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let f=[],v=0;for(let A=0;A<bs;++A){let R=A/p,b=Math.exp(-R*R/2);f.push(b),A===0?v+=b:A<g&&(v+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let y=this._sizeLods[n],_=3*y*(n>M-ur?n-M+ur:0),w=4*(this._cubeSize-y);fh(e,_,w,3*y,2*y),h.setRenderTarget(e),h.render(u,fc)}};function qg(a){let t=[],e=[],i=[],n=a,s=a-ur+1+Ud.length;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let h=1/o;r>a-ur?h=Ud[r-a+ur-1]:r===0&&(h=0),i.push(h);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,x=6,p=3,g=2,f=1,v=new Float32Array(p*x*m),M=new Float32Array(g*x*m),y=new Float32Array(f*x*m);for(let w=0;w<m;w++){let A=w%3*2/3-1,R=w>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,p*x*w),M.set(d,g*x*w);let E=[w,w,w,w,w,w];y.set(E,f*x*w)}let _=new Ht;_.setAttribute("position",new ie(v,p)),_.setAttribute("uv",new ie(M,g)),_.setAttribute("faceIndex",new ie(y,f)),t.push(_),n>ur&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nd(a,t,e){let i=new rn(a,t,e);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fh(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function Xg(a,t,e){let i=new Float32Array(bs),n=new V(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Bd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Od(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function Yg(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,l=h===sr||h===Ro,c=h===xs||h===vs;if(l||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||c&&m&&n(m)?(e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function jg(a){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $g(a,t,e,i){let n={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete n[d.id];let m=s.get(d);m&&(t.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function h(u){let d=u.attributes;for(let m in d)t.update(d[m],a.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,x=u.attributes.position,p=0;if(m!==null){let v=m.array;p=m.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],w=v[M+1],A=v[M+2];d.push(_,w,w,A,A,_)}}else if(x!==void 0){let v=x.array;p=x.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,w=M+1,A=M+2;d.push(_,w,w,A,A,_)}}else return;let g=new(hc(d)?Or:ds)(d,1);g.version=p;let f=s.get(u);f&&t.remove(f),s.set(u,g)}function c(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function Zg(a,t,e){let i;function n(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function h(d,m){a.drawElements(i,m,s,d*r),e.update(m,i,1)}function l(d,m,x){x!==0&&(a.drawElementsInstanced(i,m,s,d*r,x),e.update(m,i,x))}function c(d,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,x);let g=0;for(let f=0;f<x;f++)g+=m[f];e.update(g,i,1)}function u(d,m,x,p){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/r,m[f],p[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,p,0,x);let f=0;for(let v=0;v<x;v++)f+=m[v]*p[v];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Kg(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Jg(a,t,e){let i=new WeakMap,n=new ge;function s(r,o,h){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),p===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*_*4*u),A=new Nr(w,y,_,u);A.type=Vi,A.needsUpdate=!0;let R=M*4;for(let E=0;E<u;E++){let P=g[E],S=f[E],C=v[E],L=y*_*4*E;for(let T=0;T<P.count;T++){let I=T*R;m===!0&&(n.fromBufferAttribute(P,T),w[L+I+0]=n.x,w[L+I+1]=n.y,w[L+I+2]=n.z,w[L+I+3]=0),x===!0&&(n.fromBufferAttribute(S,T),w[L+I+4]=n.x,w[L+I+5]=n.y,w[L+I+6]=n.z,w[L+I+7]=0),p===!0&&(n.fromBufferAttribute(C,T),w[L+I+8]=n.x,w[L+I+9]=n.y,w[L+I+10]=n.z,w[L+I+11]=C.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new ne(y,_)},i.set(o,d),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];let x=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(a,"morphTargetBaseInfluence",x),h.getUniforms().setValue(a,"morphTargetInfluences",l)}h.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function Qg(a,t,e,i){let n=new WeakMap;function s(h){let l=i.render.frame,c=h.geometry,u=t.get(h,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==l&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),n.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function r(){n=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}var af=new vi,Hd=new qr(1,1),of=new Nr,hf=new eo,lf=new Vr,Vd=[],Gd=[],Wd=new Float32Array(16),qd=new Float32Array(9),Xd=new Float32Array(4);function pr(a,t,e){let i=a[0];if(i<=0||i>0)return a;let n=t*e,s=Vd[n];if(s===void 0&&(s=new Float32Array(n),Vd[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function ei(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function ii(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function gh(a,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function tx(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function ex(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;a.uniform2fv(this.addr,t),ii(e,t)}}function ix(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;a.uniform3fv(this.addr,t),ii(e,t)}}function nx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;a.uniform4fv(this.addr,t),ii(e,t)}}function sx(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Xd.set(i),a.uniformMatrix2fv(this.addr,!1,Xd),ii(e,i)}}function rx(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;qd.set(i),a.uniformMatrix3fv(this.addr,!1,qd),ii(e,i)}}function ax(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Wd.set(i),a.uniformMatrix4fv(this.addr,!1,Wd),ii(e,i)}}function ox(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function hx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;a.uniform2iv(this.addr,t),ii(e,t)}}function lx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;a.uniform3iv(this.addr,t),ii(e,t)}}function cx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;a.uniform4iv(this.addr,t),ii(e,t)}}function ux(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function dx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;a.uniform2uiv(this.addr,t),ii(e,t)}}function fx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;a.uniform3uiv(this.addr,t),ii(e,t)}}function px(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;a.uniform4uiv(this.addr,t),ii(e,t)}}function mx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Hd.compareFunction=ac,s=Hd):s=af,e.setTexture2D(t||s,n)}function gx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||hf,n)}function xx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||lf,n)}function vx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||of,n)}function yx(a){switch(a){case 5126:return tx;case 35664:return ex;case 35665:return ix;case 35666:return nx;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return hx;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(a,t){a.uniform1fv(this.addr,t)}function _x(a,t){let e=pr(t,this.size,2);a.uniform2fv(this.addr,e)}function wx(a,t){let e=pr(t,this.size,3);a.uniform3fv(this.addr,e)}function bx(a,t){let e=pr(t,this.size,4);a.uniform4fv(this.addr,e)}function Sx(a,t){let e=pr(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Ex(a,t){let e=pr(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Tx(a,t){let e=pr(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Ax(a,t){a.uniform1iv(this.addr,t)}function Rx(a,t){a.uniform2iv(this.addr,t)}function Cx(a,t){a.uniform3iv(this.addr,t)}function Ix(a,t){a.uniform4iv(this.addr,t)}function Px(a,t){a.uniform1uiv(this.addr,t)}function zx(a,t){a.uniform2uiv(this.addr,t)}function Dx(a,t){a.uniform3uiv(this.addr,t)}function Lx(a,t){a.uniform4uiv(this.addr,t)}function Ux(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ei(i,s)||(a.uniform1iv(this.addr,s),ii(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||af,s[r])}function Fx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ei(i,s)||(a.uniform1iv(this.addr,s),ii(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||hf,s[r])}function kx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ei(i,s)||(a.uniform1iv(this.addr,s),ii(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||lf,s[r])}function Nx(a,t,e){let i=this.cache,n=t.length,s=gh(e,n);ei(i,s)||(a.uniform1iv(this.addr,s),ii(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||of,s[r])}function Bx(a){switch(a){case 5126:return Mx;case 35664:return _x;case 35665:return wx;case 35666:return bx;case 35674:return Sx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return zx;case 36295:return Dx;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Nx}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Yd(a,t){a.seq.push(t),a.map[t.id]=t}function Ox(a,t,e){let i=a.name,n=i.length;for(vc.lastIndex=0;;){let s=vc.exec(i),r=vc.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&r+2===n){Yd(e,l===void 0?new yc(o,a,t):new Mc(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new _c(o),Yd(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);Ox(s,r,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.id in e&&i.push(r)}return i}};function jd(a,t,e){let i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}var Hx=37297,Vx=0;function Gx(a,t){let e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}var $d=new oe;function Wx(a){xe._getMatrix($d,xe.workingColorSpace,a);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(a)){case Fr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Zd(a,t,e){let i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gx(a.getShaderSource(t),o)}else return s}function qx(a,t){let e=Wx(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xx(a,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case Ao:e="ACESFilmic";break;case xd:e="AgX";break;case vd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new V;function Yx(){xe.getLuminanceCoefficients(ph);let a=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function $x(a){let t=[];for(let e in a){let i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zx(a,t){let e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=a.getActiveAttrib(t,n),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function ha(a){return a!==""}function Kd(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jd(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(a){return a.replace(Kx,Qx)}var Jx=new Map;function Qx(a,t){let e=le[t];if(e===void 0){let i=Jx.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(a){return a.replace(t1,e1)}function e1(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function tf(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function i1(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===ea?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function r1(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case To:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function a1(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o1(a,t,e,i){let n=a.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,h=i1(e),l=n1(e),c=s1(e),u=r1(e),d=a1(e),m=jx(e),x=$x(s),p=n.createProgram(),g,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),f.length>0&&(f+=`
`)):(g=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),f=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?le.tonemapping_pars_fragment:"",e.toneMapping!==bn?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),r=wc(r),r=Kd(r,e),r=Jd(r,e),o=wc(o),o=Kd(o,e),o=Jd(o,e),r=Qd(r),o=Qd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+g+r,y=v+f+o,_=jd(n,n.VERTEX_SHADER,M),w=jd(n,n.FRAGMENT_SHADER,y);n.attachShader(p,_),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function A(P){if(a.debug.checkShaderErrors){let S=n.getProgramInfoLog(p)||"",C=n.getShaderInfoLog(_)||"",L=n.getShaderInfoLog(w)||"",T=S.trim(),I=C.trim(),z=L.trim(),U=!0,O=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,p,_,w);else{let X=Zd(n,_,"vertex"),Z=Zd(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+X+`
`+Z)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(I===""||z==="")&&(O=!1);O&&(P.diagnostics={runnable:U,programLog:T,vertexShader:{log:I,prefix:g},fragmentShader:{log:z,prefix:f}})}n.deleteShader(_),n.deleteShader(w),R=new dr(n,p),b=Zx(n,p)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(p,Hx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var h1=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sc(t),e.set(t,i)),i}},Sc=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};function l1(a,t,e,i,n,s,r){let o=new Br,h=new bc,l=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,m=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,P,S,C){let L=S.fog,T=C.geometry,I=b.isMeshStandardMaterial?S.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),U=z&&z.mapping===ia?z.image.height:null,O=x[b.type];b.precision!==null&&(m=n.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let X=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=X!==void 0?X.length:0,et=0;T.morphAttributes.position!==void 0&&(et=1),T.morphAttributes.normal!==void 0&&(et=2),T.morphAttributes.color!==void 0&&(et=3);let ht,dt,ft,$;if(O){let Me=cn[O];ht=Me.vertexShader,dt=Me.fragmentShader}else ht=b.vertexShader,dt=b.fragmentShader,h.update(b),ft=h.getVertexShaderID(b),$=h.getFragmentShaderID(b);let nt=a.getRenderTarget(),B=a.state.buffers.depth.getReversed(),q=C.isInstancedMesh===!0,G=C.isBatchedMesh===!0,tt=!!b.map,it=!!b.matcap,F=!!z,ct=!!b.aoMap,xt=!!b.lightMap,vt=!!b.bumpMap,gt=!!b.normalMap,Vt=!!b.displacementMap,Et=!!b.emissiveMap,Lt=!!b.metalnessMap,ae=!!b.roughnessMap,jt=b.anisotropy>0,H=b.clearcoat>0,D=b.dispersion>0,j=b.iridescence>0,st=b.sheen>0,lt=b.transmission>0,ot=jt&&!!b.anisotropyMap,Rt=H&&!!b.clearcoatMap,yt=H&&!!b.clearcoatNormalMap,Bt=H&&!!b.clearcoatRoughnessMap,Ft=j&&!!b.iridescenceMap,Mt=j&&!!b.iridescenceThicknessMap,At=st&&!!b.sheenColorMap,Yt=st&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,It=!!b.specularColorMap,ue=!!b.specularIntensityMap,Y=lt&&!!b.transmissionMap,St=lt&&!!b.thicknessMap,Ct=!!b.gradientMap,Ot=!!b.alphaMap,_t=b.alphaTest>0,pt=!!b.alphaHash,qt=!!b.extensions,re=bn;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(re=a.toneMapping);let Pe={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:dt,defines:b.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:G,batchingColor:G&&C._colorsTexture!==null,instancing:q,instancingColor:q&&C.instanceColor!==null,instancingMorph:q&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?a.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:cs,alphaToCoverage:!!b.alphaToCoverage,map:tt,matcap:it,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:U,aoMap:ct,lightMap:xt,bumpMap:vt,normalMap:gt,displacementMap:d&&Vt,emissiveMap:Et,normalMapObjectSpace:gt&&b.normalMapType===wd,normalMapTangentSpace:gt&&b.normalMapType===uh,metalnessMap:Lt,roughnessMap:ae,anisotropy:jt,anisotropyMap:ot,clearcoat:H,clearcoatMap:Rt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Bt,dispersion:D,iridescence:j,iridescenceMap:Ft,iridescenceThicknessMap:Mt,sheen:st,sheenColorMap:At,sheenRoughnessMap:Yt,specularMap:Ut,specularColorMap:It,specularIntensityMap:ue,transmission:lt,transmissionMap:Y,thicknessMap:St,gradientMap:Ct,opaque:b.transparent===!1&&b.blending===hs&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:_t,alphaHash:pt,combine:b.combine,mapUv:tt&&p(b.map.channel),aoMapUv:ct&&p(b.aoMap.channel),lightMapUv:xt&&p(b.lightMap.channel),bumpMapUv:vt&&p(b.bumpMap.channel),normalMapUv:gt&&p(b.normalMap.channel),displacementMapUv:Vt&&p(b.displacementMap.channel),emissiveMapUv:Et&&p(b.emissiveMap.channel),metalnessMapUv:Lt&&p(b.metalnessMap.channel),roughnessMapUv:ae&&p(b.roughnessMap.channel),anisotropyMapUv:ot&&p(b.anisotropyMap.channel),clearcoatMapUv:Rt&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:yt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&p(b.sheenRoughnessMap.channel),specularMapUv:Ut&&p(b.specularMap.channel),specularColorMapUv:It&&p(b.specularColorMap.channel),specularIntensityMapUv:ue&&p(b.specularIntensityMap.channel),transmissionMapUv:Y&&p(b.transmissionMap.channel),thicknessMapUv:St&&p(b.thicknessMap.channel),alphaMapUv:Ot&&p(b.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(gt||jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!T.attributes.uv&&(tt||Ot),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:B,skinning:C.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:re,decodeVideoTexture:tt&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===we,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===de,flipSided:b.side===ui,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function f(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(E,b),M(E,b),E.push(a.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function M(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let E=x[b.type],P;if(E){let S=cn[E];P=Dd.clone(S.uniforms)}else P=b.uniforms;return P}function _(b,E){let P;for(let S=0,C=c.length;S<C;S++){let L=c[S];if(L.cacheKey===E){P=L,++P.usedTimes;break}}return P===void 0&&(P=new o1(a,E,b,s),c.push(P)),P}function w(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function A(b){h.remove(b)}function R(){h.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:R}}function c1(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,h){a.get(r)[o]=h}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function u1(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function ef(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function nf(){let a=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,m,x,p,g){let f=a[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},a[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=p,f.group=g),t++,f}function o(u,d,m,x,p,g){let f=r(u,d,m,x,p,g);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):e.push(f)}function h(u,d,m,x,p,g){let f=r(u,d,m,x,p,g);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||u1),i.length>1&&i.sort(d||ef),n.length>1&&n.sort(d||ef)}function c(){for(let u=t,d=a.length;u<d;u++){let m=a[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:c,sort:l}}function d1(){let a=new WeakMap;function t(i,n){let s=a.get(i),r;return s===void 0?(r=new nf,a.set(i,[r])):n>=s.length?(r=new nf,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function f1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Zt};break;case"SpotLight":e={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return a[t.id]=e,e}}}function p1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var m1=0;function g1(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function x1(a){let t=new f1,e=p1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let n=new V,s=new Xt,r=new Xt;function o(l){let c=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,p=0,g=0,f=0,v=0,M=0,y=0,_=0,w=0,A=0;l.sort(g1);for(let b=0,E=l.length;b<E;b++){let P=l[b],S=P.color,C=P.intensity,L=P.distance,T=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=S.r*C,u+=S.g*C,d+=S.b*C;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],C);A++}else if(P.isDirectionalLight){let I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=T,i.directionalShadowMatrix[m]=P.shadow.matrix,v++}i.directional[m]=I,m++}else if(P.isSpotLight){let I=t.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(S).multiplyScalar(C),I.distance=L,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[p]=I;let z=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,z.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[p]=z.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.spotShadow[p]=U,i.spotShadowMap[p]=T,y++}p++}else if(P.isRectAreaLight){let I=t.get(P);I.color.copy(S).multiplyScalar(C),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=I,g++}else if(P.isPointLight){let I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){let z=P.shadow,U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=T,i.pointShadowMatrix[x]=P.shadow.matrix,M++}i.point[x]=I,x++}else if(P.isHemisphereLight){let I=t.get(P);I.skyColor.copy(P.color).multiplyScalar(C),I.groundColor.copy(P.groundColor).multiplyScalar(C),i.hemi[f]=I,f++}}g>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==m||R.pointLength!==x||R.spotLength!==p||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==_||R.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=p,i.rectArea.length=g,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,R.directionalLength=m,R.pointLength=x,R.spotLength=p,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=_,R.numLightProbes=A,i.version=m1++)}function h(l,c){let u=0,d=0,m=0,x=0,p=0,g=c.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let M=l[f];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:o,setupView:h,state:i}}function sf(a){let t=new x1(a),e=[],i=[];function n(c){l.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:r}}function v1(a){let t=new WeakMap;function e(n,s=0){let r=t.get(n),o;return r===void 0?(o=new sf(a),t.set(n,[o])):s>=r.length?(o=new sf(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function _1(a,t,e){let i=new Vn,n=new ne,s=new ne,r=new ge,o=new Gn({depthPacking:hr}),h=new ro,l={},c=e.maxTextureSize,u={[Mn]:ui,[ui]:Mn,[de]:de},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Qt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let f=this.type;this.render=function(w,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=a.getRenderTarget(),E=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),S=a.state;S.setBlending(wn),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let C=f!==hn&&this.type===hn,L=f===hn&&this.type!==hn;for(let T=0,I=w.length;T<I;T++){let z=w[T],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let O=U.getFrameExtents();if(n.multiply(O),s.copy(U.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/O.x),n.x=s.x*O.x,U.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/O.y),n.y=s.y*O.y,U.mapSize.y=s.y)),U.map===null||C===!0||L===!0){let Z=this.type!==hn?{minFilter:Ii,magFilter:Ii}:{};U.map!==null&&U.map.dispose(),U.map=new rn(n.x,n.y,Z),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}a.setRenderTarget(U.map),a.clear();let X=U.getViewportCount();for(let Z=0;Z<X;Z++){let et=U.getViewport(Z);r.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),S.viewport(r),U.updateMatrices(z,Z),i=U.getFrustum(),y(A,R,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===hn&&v(U,R),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,a.setRenderTarget(b,E,P)};function v(w,A){let R=t.update(p);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rn(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,a.setRenderTarget(w.mapPass),a.clear(),a.renderBufferDirect(A,null,R,d,p,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,a.setRenderTarget(w.map),a.clear(),a.renderBufferDirect(A,null,R,m,p,null)}function M(w,A,R,b){let E=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)E=P;else if(E=R.isPointLight===!0?h:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let S=E.uuid,C=A.uuid,L=l[S];L===void 0&&(L={},l[S]=L);let T=L[C];T===void 0&&(T=E.clone(),L[C]=T,A.addEventListener("dispose",_)),E=T}if(E.visible=A.visible,E.wireframe=A.wireframe,b===hn?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let S=a.properties.get(E);S.light=R}return E}function y(w,A,R,b,E){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===hn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let C=t.update(w),L=w.material;if(Array.isArray(L)){let T=C.groups;for(let I=0,z=T.length;I<z;I++){let U=T[I],O=L[U.materialIndex];if(O&&O.visible){let X=M(w,O,b,E);w.onBeforeShadow(a,w,A,R,C,X,U),a.renderBufferDirect(R,null,C,X,w,U),w.onAfterShadow(a,w,A,R,C,X,U)}}}else if(L.visible){let T=M(w,L,b,E);w.onBeforeShadow(a,w,A,R,C,T,null),a.renderBufferDirect(R,null,C,T,w,null),w.onAfterShadow(a,w,A,R,C,T,null)}}let S=w.children;for(let C=0,L=S.length;C<L;C++)y(S[C],A,R,b,E)}function _(w){w.target.removeEventListener("dispose",_);for(let R in l){let b=l[R],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var w1={[yo]:Mo,[_o]:So,[wo]:Eo,[ls]:bo,[Mo]:yo,[So]:_o,[Eo]:wo,[bo]:ls};function b1(a,t){function e(){let Y=!1,St=new ge,Ct=null,Ot=new ge(0,0,0,0);return{setMask:function(_t){Ct!==_t&&!Y&&(a.colorMask(_t,_t,_t,_t),Ct=_t)},setLocked:function(_t){Y=_t},setClear:function(_t,pt,qt,re,Pe){Pe===!0&&(_t*=re,pt*=re,qt*=re),St.set(_t,pt,qt,re),Ot.equals(St)===!1&&(a.clearColor(_t,pt,qt,re),Ot.copy(St))},reset:function(){Y=!1,Ct=null,Ot.set(-1,0,0,0)}}}function i(){let Y=!1,St=!1,Ct=null,Ot=null,_t=null;return{setReversed:function(pt){if(St!==pt){let qt=t.get("EXT_clip_control");pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),St=pt;let re=_t;_t=null,this.setClear(re)}},getReversed:function(){return St},setTest:function(pt){pt?nt(a.DEPTH_TEST):B(a.DEPTH_TEST)},setMask:function(pt){Ct!==pt&&!Y&&(a.depthMask(pt),Ct=pt)},setFunc:function(pt){if(St&&(pt=w1[pt]),Ot!==pt){switch(pt){case yo:a.depthFunc(a.NEVER);break;case Mo:a.depthFunc(a.ALWAYS);break;case _o:a.depthFunc(a.LESS);break;case ls:a.depthFunc(a.LEQUAL);break;case wo:a.depthFunc(a.EQUAL);break;case bo:a.depthFunc(a.GEQUAL);break;case So:a.depthFunc(a.GREATER);break;case Eo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Ot=pt}},setLocked:function(pt){Y=pt},setClear:function(pt){_t!==pt&&(St&&(pt=1-pt),a.clearDepth(pt),_t=pt)},reset:function(){Y=!1,Ct=null,Ot=null,_t=null,St=!1}}}function n(){let Y=!1,St=null,Ct=null,Ot=null,_t=null,pt=null,qt=null,re=null,Pe=null;return{setTest:function(Me){Y||(Me?nt(a.STENCIL_TEST):B(a.STENCIL_TEST))},setMask:function(Me){St!==Me&&!Y&&(a.stencilMask(Me),St=Me)},setFunc:function(Me,dn,nn){(Ct!==Me||Ot!==dn||_t!==nn)&&(a.stencilFunc(Me,dn,nn),Ct=Me,Ot=dn,_t=nn)},setOp:function(Me,dn,nn){(pt!==Me||qt!==dn||re!==nn)&&(a.stencilOp(Me,dn,nn),pt=Me,qt=dn,re=nn)},setLocked:function(Me){Y=Me},setClear:function(Me){Pe!==Me&&(a.clearStencil(Me),Pe=Me)},reset:function(){Y=!1,St=null,Ct=null,Ot=null,_t=null,pt=null,qt=null,re=null,Pe=null}}}let s=new e,r=new i,o=new n,h=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,f=null,v=null,M=null,y=null,_=null,w=null,A=new Zt(0,0,0),R=0,b=!1,E=null,P=null,S=null,C=null,L=null,T=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,U=a.getParameter(a.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=z>=2);let O=null,X={},Z=a.getParameter(a.SCISSOR_BOX),et=a.getParameter(a.VIEWPORT),ht=new ge().fromArray(Z),dt=new ge().fromArray(et);function ft(Y,St,Ct,Ot){let _t=new Uint8Array(4),pt=a.createTexture();a.bindTexture(Y,pt),a.texParameteri(Y,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(Y,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let qt=0;qt<Ct;qt++)Y===a.TEXTURE_3D||Y===a.TEXTURE_2D_ARRAY?a.texImage3D(St,0,a.RGBA,1,1,Ot,0,a.RGBA,a.UNSIGNED_BYTE,_t):a.texImage2D(St+qt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,_t);return pt}let $={};$[a.TEXTURE_2D]=ft(a.TEXTURE_2D,a.TEXTURE_2D,1),$[a.TEXTURE_CUBE_MAP]=ft(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[a.TEXTURE_2D_ARRAY]=ft(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),$[a.TEXTURE_3D]=ft(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(a.DEPTH_TEST),r.setFunc(ls),vt(!1),gt($l),nt(a.CULL_FACE),ct(wn);function nt(Y){c[Y]!==!0&&(a.enable(Y),c[Y]=!0)}function B(Y){c[Y]!==!1&&(a.disable(Y),c[Y]=!1)}function q(Y,St){return u[Y]!==St?(a.bindFramebuffer(Y,St),u[Y]=St,Y===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=St),Y===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=St),!0):!1}function G(Y,St){let Ct=m,Ot=!1;if(Y){Ct=d.get(St),Ct===void 0&&(Ct=[],d.set(St,Ct));let _t=Y.textures;if(Ct.length!==_t.length||Ct[0]!==a.COLOR_ATTACHMENT0){for(let pt=0,qt=_t.length;pt<qt;pt++)Ct[pt]=a.COLOR_ATTACHMENT0+pt;Ct.length=_t.length,Ot=!0}}else Ct[0]!==a.BACK&&(Ct[0]=a.BACK,Ot=!0);Ot&&a.drawBuffers(Ct)}function tt(Y){return x!==Y?(a.useProgram(Y),x=Y,!0):!1}let it={[Bn]:a.FUNC_ADD,[$u]:a.FUNC_SUBTRACT,[Zu]:a.FUNC_REVERSE_SUBTRACT};it[Ku]=a.MIN,it[Ju]=a.MAX;let F={[Qu]:a.ZERO,[vo]:a.ONE,[td]:a.SRC_COLOR,[$a]:a.SRC_ALPHA,[ad]:a.SRC_ALPHA_SATURATE,[sd]:a.DST_COLOR,[id]:a.DST_ALPHA,[ed]:a.ONE_MINUS_SRC_COLOR,[js]:a.ONE_MINUS_SRC_ALPHA,[rd]:a.ONE_MINUS_DST_COLOR,[nd]:a.ONE_MINUS_DST_ALPHA,[od]:a.CONSTANT_COLOR,[hd]:a.ONE_MINUS_CONSTANT_COLOR,[ld]:a.CONSTANT_ALPHA,[cd]:a.ONE_MINUS_CONSTANT_ALPHA};function ct(Y,St,Ct,Ot,_t,pt,qt,re,Pe,Me){if(Y===wn){p===!0&&(B(a.BLEND),p=!1);return}if(p===!1&&(nt(a.BLEND),p=!0),Y!==xo){if(Y!==g||Me!==b){if((f!==Bn||y!==Bn)&&(a.blendEquation(a.FUNC_ADD),f=Bn,y=Bn),Me)switch(Y){case hs:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.ONE,a.ONE);break;case Zl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Kl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case hs:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,M=null,_=null,w=null,A.set(0,0,0),R=0,g=Y,b=Me}return}_t=_t||St,pt=pt||Ct,qt=qt||Ot,(St!==f||_t!==y)&&(a.blendEquationSeparate(it[St],it[_t]),f=St,y=_t),(Ct!==v||Ot!==M||pt!==_||qt!==w)&&(a.blendFuncSeparate(F[Ct],F[Ot],F[pt],F[qt]),v=Ct,M=Ot,_=pt,w=qt),(re.equals(A)===!1||Pe!==R)&&(a.blendColor(re.r,re.g,re.b,Pe),A.copy(re),R=Pe),g=Y,b=!1}function xt(Y,St){Y.side===de?B(a.CULL_FACE):nt(a.CULL_FACE);let Ct=Y.side===ui;St&&(Ct=!Ct),vt(Ct),Y.blending===hs&&Y.transparent===!1?ct(wn):ct(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Ot=Y.stencilWrite;o.setTest(Ot),Ot&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Et(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?nt(a.SAMPLE_ALPHA_TO_COVERAGE):B(a.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Y){E!==Y&&(Y?a.frontFace(a.CW):a.frontFace(a.CCW),E=Y)}function gt(Y){Y!==Xu?(nt(a.CULL_FACE),Y!==P&&(Y===$l?a.cullFace(a.BACK):Y===Yu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):B(a.CULL_FACE),P=Y}function Vt(Y){Y!==S&&(I&&a.lineWidth(Y),S=Y)}function Et(Y,St,Ct){Y?(nt(a.POLYGON_OFFSET_FILL),(C!==St||L!==Ct)&&(a.polygonOffset(St,Ct),C=St,L=Ct)):B(a.POLYGON_OFFSET_FILL)}function Lt(Y){Y?nt(a.SCISSOR_TEST):B(a.SCISSOR_TEST)}function ae(Y){Y===void 0&&(Y=a.TEXTURE0+T-1),O!==Y&&(a.activeTexture(Y),O=Y)}function jt(Y,St,Ct){Ct===void 0&&(O===null?Ct=a.TEXTURE0+T-1:Ct=O);let Ot=X[Ct];Ot===void 0&&(Ot={type:void 0,texture:void 0},X[Ct]=Ot),(Ot.type!==Y||Ot.texture!==St)&&(O!==Ct&&(a.activeTexture(Ct),O=Ct),a.bindTexture(Y,St||$[Y]),Ot.type=Y,Ot.texture=St)}function H(){let Y=X[O];Y!==void 0&&Y.type!==void 0&&(a.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function D(){try{a.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function j(){try{a.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{a.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{a.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{a.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{a.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{a.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Bt(){try{a.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ft(){try{a.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{a.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){ht.equals(Y)===!1&&(a.scissor(Y.x,Y.y,Y.z,Y.w),ht.copy(Y))}function Yt(Y){dt.equals(Y)===!1&&(a.viewport(Y.x,Y.y,Y.z,Y.w),dt.copy(Y))}function Ut(Y,St){let Ct=l.get(St);Ct===void 0&&(Ct=new WeakMap,l.set(St,Ct));let Ot=Ct.get(Y);Ot===void 0&&(Ot=a.getUniformBlockIndex(St,Y.name),Ct.set(Y,Ot))}function It(Y,St){let Ot=l.get(St).get(Y);h.get(St)!==Ot&&(a.uniformBlockBinding(St,Ot,Y.__bindingPointIndex),h.set(St,Ot))}function ue(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},O=null,X={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,f=null,v=null,M=null,y=null,_=null,w=null,A=new Zt(0,0,0),R=0,b=!1,E=null,P=null,S=null,C=null,L=null,ht.set(0,0,a.canvas.width,a.canvas.height),dt.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:nt,disable:B,bindFramebuffer:q,drawBuffers:G,useProgram:tt,setBlending:ct,setMaterial:xt,setFlipSided:vt,setCullFace:gt,setLineWidth:Vt,setPolygonOffset:Et,setScissorTest:Lt,activeTexture:ae,bindTexture:jt,unbindTexture:H,compressedTexImage2D:D,compressedTexImage3D:j,texImage2D:Ft,texImage3D:Mt,updateUBOMapping:Ut,uniformBlockBinding:It,texStorage2D:yt,texStorage3D:Bt,texSubImage2D:st,texSubImage3D:lt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Rt,scissor:At,viewport:Yt,reset:ue}}function S1(a,t,e,i,n,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,D){return m?new OffscreenCanvas(H,D):Zs("canvas")}function p(H,D,j){let st=1,lt=jt(H);if((lt.width>j||lt.height>j)&&(st=j/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ot=Math.floor(st*lt.width),Rt=Math.floor(st*lt.height);u===void 0&&(u=x(ot,Rt));let yt=D?x(ot,Rt):u;return yt.width=ot,yt.height=Rt,yt.getContext("2d").drawImage(H,0,0,ot,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+ot+"x"+Rt+")."),yt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),H;return H}function g(H){return H.generateMipmaps}function f(H){a.generateMipmap(H)}function v(H){return H.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?a.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(H,D,j,st,lt=!1){if(H!==null){if(a[H]!==void 0)return a[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ot=D;if(D===a.RED&&(j===a.FLOAT&&(ot=a.R32F),j===a.HALF_FLOAT&&(ot=a.R16F),j===a.UNSIGNED_BYTE&&(ot=a.R8)),D===a.RED_INTEGER&&(j===a.UNSIGNED_BYTE&&(ot=a.R8UI),j===a.UNSIGNED_SHORT&&(ot=a.R16UI),j===a.UNSIGNED_INT&&(ot=a.R32UI),j===a.BYTE&&(ot=a.R8I),j===a.SHORT&&(ot=a.R16I),j===a.INT&&(ot=a.R32I)),D===a.RG&&(j===a.FLOAT&&(ot=a.RG32F),j===a.HALF_FLOAT&&(ot=a.RG16F),j===a.UNSIGNED_BYTE&&(ot=a.RG8)),D===a.RG_INTEGER&&(j===a.UNSIGNED_BYTE&&(ot=a.RG8UI),j===a.UNSIGNED_SHORT&&(ot=a.RG16UI),j===a.UNSIGNED_INT&&(ot=a.RG32UI),j===a.BYTE&&(ot=a.RG8I),j===a.SHORT&&(ot=a.RG16I),j===a.INT&&(ot=a.RG32I)),D===a.RGB_INTEGER&&(j===a.UNSIGNED_BYTE&&(ot=a.RGB8UI),j===a.UNSIGNED_SHORT&&(ot=a.RGB16UI),j===a.UNSIGNED_INT&&(ot=a.RGB32UI),j===a.BYTE&&(ot=a.RGB8I),j===a.SHORT&&(ot=a.RGB16I),j===a.INT&&(ot=a.RGB32I)),D===a.RGBA_INTEGER&&(j===a.UNSIGNED_BYTE&&(ot=a.RGBA8UI),j===a.UNSIGNED_SHORT&&(ot=a.RGBA16UI),j===a.UNSIGNED_INT&&(ot=a.RGBA32UI),j===a.BYTE&&(ot=a.RGBA8I),j===a.SHORT&&(ot=a.RGBA16I),j===a.INT&&(ot=a.RGBA32I)),D===a.RGB&&(j===a.UNSIGNED_INT_5_9_9_9_REV&&(ot=a.RGB9_E5),j===a.UNSIGNED_INT_10F_11F_11F_REV&&(ot=a.R11F_G11F_B10F)),D===a.RGBA){let Rt=lt?Fr:xe.getTransfer(st);j===a.FLOAT&&(ot=a.RGBA32F),j===a.HALF_FLOAT&&(ot=a.RGBA16F),j===a.UNSIGNED_BYTE&&(ot=Rt===we?a.SRGB8_ALPHA8:a.RGBA8),j===a.UNSIGNED_SHORT_4_4_4_4&&(ot=a.RGBA4),j===a.UNSIGNED_SHORT_5_5_5_1&&(ot=a.RGB5_A1)}return(ot===a.R16F||ot===a.R32F||ot===a.RG16F||ot===a.RG32F||ot===a.RGBA16F||ot===a.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(H,D){let j;return H?D===null||D===Yn||D===ar?j=a.DEPTH24_STENCIL8:D===Vi?j=a.DEPTH32F_STENCIL8:D===rr&&(j=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Yn||D===ar?j=a.DEPTH_COMPONENT24:D===Vi?j=a.DEPTH_COMPONENT32F:D===rr&&(j=a.DEPTH_COMPONENT16),j}function _(H,D){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ii&&H.minFilter!==hi?Math.log2(Math.max(D.width,D.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?D.mipmaps.length:1}function w(H){let D=H.target;D.removeEventListener("dispose",w),R(D),D.isVideoTexture&&c.delete(D)}function A(H){let D=H.target;D.removeEventListener("dispose",A),E(D)}function R(H){let D=i.get(H);if(D.__webglInit===void 0)return;let j=H.source,st=d.get(j);if(st){let lt=st[D.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(H),Object.keys(st).length===0&&d.delete(j)}i.remove(H)}function b(H){let D=i.get(H);a.deleteTexture(D.__webglTexture);let j=H.source,st=d.get(j);delete st[D.__cacheKey],r.memory.textures--}function E(H){let D=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(D.__webglFramebuffer[st]))for(let lt=0;lt<D.__webglFramebuffer[st].length;lt++)a.deleteFramebuffer(D.__webglFramebuffer[st][lt]);else a.deleteFramebuffer(D.__webglFramebuffer[st]);D.__webglDepthbuffer&&a.deleteRenderbuffer(D.__webglDepthbuffer[st])}else{if(Array.isArray(D.__webglFramebuffer))for(let st=0;st<D.__webglFramebuffer.length;st++)a.deleteFramebuffer(D.__webglFramebuffer[st]);else a.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&a.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&a.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let st=0;st<D.__webglColorRenderbuffer.length;st++)D.__webglColorRenderbuffer[st]&&a.deleteRenderbuffer(D.__webglColorRenderbuffer[st]);D.__webglDepthRenderbuffer&&a.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let j=H.textures;for(let st=0,lt=j.length;st<lt;st++){let ot=i.get(j[st]);ot.__webglTexture&&(a.deleteTexture(ot.__webglTexture),r.memory.textures--),i.remove(j[st])}i.remove(H)}let P=0;function S(){P=0}function C(){let H=P;return H>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+n.maxTextures),P+=1,H}function L(H){let D=[];return D.push(H.wrapS),D.push(H.wrapT),D.push(H.wrapR||0),D.push(H.magFilter),D.push(H.minFilter),D.push(H.anisotropy),D.push(H.internalFormat),D.push(H.format),D.push(H.type),D.push(H.generateMipmaps),D.push(H.premultiplyAlpha),D.push(H.flipY),D.push(H.unpackAlignment),D.push(H.colorSpace),D.join()}function T(H,D){let j=i.get(H);if(H.isVideoTexture&&Lt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&j.__version!==H.version){let st=H.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,H,D);return}}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,j.__webglTexture,a.TEXTURE0+D)}function I(H,D){let j=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){$(j,H,D);return}e.bindTexture(a.TEXTURE_2D_ARRAY,j.__webglTexture,a.TEXTURE0+D)}function z(H,D){let j=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){$(j,H,D);return}e.bindTexture(a.TEXTURE_3D,j.__webglTexture,a.TEXTURE0+D)}function U(H,D){let j=i.get(H);if(H.version>0&&j.__version!==H.version){nt(j,H,D);return}e.bindTexture(a.TEXTURE_CUBE_MAP,j.__webglTexture,a.TEXTURE0+D)}let O={[Hi]:a.REPEAT,[Nn]:a.CLAMP_TO_EDGE,[Za]:a.MIRRORED_REPEAT},X={[Ii]:a.NEAREST,[Md]:a.NEAREST_MIPMAP_NEAREST,[na]:a.NEAREST_MIPMAP_LINEAR,[hi]:a.LINEAR,[Co]:a.LINEAR_MIPMAP_NEAREST,[Xn]:a.LINEAR_MIPMAP_LINEAR},Z={[bd]:a.NEVER,[Cd]:a.ALWAYS,[Sd]:a.LESS,[ac]:a.LEQUAL,[Ed]:a.EQUAL,[Rd]:a.GEQUAL,[Td]:a.GREATER,[Ad]:a.NOTEQUAL};function et(H,D){if(D.type===Vi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===hi||D.magFilter===Co||D.magFilter===na||D.magFilter===Xn||D.minFilter===hi||D.minFilter===Co||D.minFilter===na||D.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(H,a.TEXTURE_WRAP_S,O[D.wrapS]),a.texParameteri(H,a.TEXTURE_WRAP_T,O[D.wrapT]),(H===a.TEXTURE_3D||H===a.TEXTURE_2D_ARRAY)&&a.texParameteri(H,a.TEXTURE_WRAP_R,O[D.wrapR]),a.texParameteri(H,a.TEXTURE_MAG_FILTER,X[D.magFilter]),a.texParameteri(H,a.TEXTURE_MIN_FILTER,X[D.minFilter]),D.compareFunction&&(a.texParameteri(H,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(H,a.TEXTURE_COMPARE_FUNC,Z[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Ii||D.minFilter!==na&&D.minFilter!==Xn||D.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");a.texParameterf(H,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function ht(H,D){let j=!1;H.__webglInit===void 0&&(H.__webglInit=!0,D.addEventListener("dispose",w));let st=D.source,lt=d.get(st);lt===void 0&&(lt={},d.set(st,lt));let ot=L(D);if(ot!==H.__cacheKey){lt[ot]===void 0&&(lt[ot]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,j=!0),lt[ot].usedTimes++;let Rt=lt[H.__cacheKey];Rt!==void 0&&(lt[H.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(D)),H.__cacheKey=ot,H.__webglTexture=lt[ot].texture}return j}function dt(H,D,j){return Math.floor(Math.floor(H/j)/D)}function ft(H,D,j,st){let ot=H.updateRanges;if(ot.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,D.width,D.height,j,st,D.data);else{ot.sort((Mt,At)=>Mt.start-At.start);let Rt=0;for(let Mt=1;Mt<ot.length;Mt++){let At=ot[Rt],Yt=ot[Mt],Ut=At.start+At.count,It=dt(Yt.start,D.width,4),ue=dt(At.start,D.width,4);Yt.start<=Ut+1&&It===ue&&dt(Yt.start+Yt.count-1,D.width,4)===It?At.count=Math.max(At.count,Yt.start+Yt.count-At.start):(++Rt,ot[Rt]=Yt)}ot.length=Rt+1;let yt=a.getParameter(a.UNPACK_ROW_LENGTH),Bt=a.getParameter(a.UNPACK_SKIP_PIXELS),Ft=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,D.width);for(let Mt=0,At=ot.length;Mt<At;Mt++){let Yt=ot[Mt],Ut=Math.floor(Yt.start/4),It=Math.ceil(Yt.count/4),ue=Ut%D.width,Y=Math.floor(Ut/D.width),St=It,Ct=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,ue),a.pixelStorei(a.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(a.TEXTURE_2D,0,ue,Y,St,Ct,j,st,D.data)}H.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,yt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Bt),a.pixelStorei(a.UNPACK_SKIP_ROWS,Ft)}}function $(H,D,j){let st=a.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(st=a.TEXTURE_2D_ARRAY),D.isData3DTexture&&(st=a.TEXTURE_3D);let lt=ht(H,D),ot=D.source;e.bindTexture(st,H.__webglTexture,a.TEXTURE0+j);let Rt=i.get(ot);if(ot.version!==Rt.__version||lt===!0){e.activeTexture(a.TEXTURE0+j);let yt=xe.getPrimaries(xe.workingColorSpace),Bt=D.colorSpace===Sn?null:xe.getPrimaries(D.colorSpace),Ft=D.colorSpace===Sn||yt===Bt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,D.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,D.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Mt=p(D.image,!1,n.maxTextureSize);Mt=ae(D,Mt);let At=s.convert(D.format,D.colorSpace),Yt=s.convert(D.type),Ut=M(D.internalFormat,At,Yt,D.colorSpace,D.isVideoTexture);et(st,D);let It,ue=D.mipmaps,Y=D.isVideoTexture!==!0,St=Rt.__version===void 0||lt===!0,Ct=ot.dataReady,Ot=_(D,Mt);if(D.isDepthTexture)Ut=y(D.format===or,D.type),St&&(Y?e.texStorage2D(a.TEXTURE_2D,1,Ut,Mt.width,Mt.height):e.texImage2D(a.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,At,Yt,null));else if(D.isDataTexture)if(ue.length>0){Y&&St&&e.texStorage2D(a.TEXTURE_2D,Ot,Ut,ue[0].width,ue[0].height);for(let _t=0,pt=ue.length;_t<pt;_t++)It=ue[_t],Y?Ct&&e.texSubImage2D(a.TEXTURE_2D,_t,0,0,It.width,It.height,At,Yt,It.data):e.texImage2D(a.TEXTURE_2D,_t,Ut,It.width,It.height,0,At,Yt,It.data);D.generateMipmaps=!1}else Y?(St&&e.texStorage2D(a.TEXTURE_2D,Ot,Ut,Mt.width,Mt.height),Ct&&ft(D,Mt,At,Yt)):e.texImage2D(a.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,At,Yt,Mt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Y&&St&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Ot,Ut,ue[0].width,ue[0].height,Mt.depth);for(let _t=0,pt=ue.length;_t<pt;_t++)if(It=ue[_t],D.format!==ti)if(At!==null)if(Y){if(Ct)if(D.layerUpdates.size>0){let qt=dc(It.width,It.height,D.format,D.type);for(let re of D.layerUpdates){let Pe=It.data.subarray(re*qt/It.data.BYTES_PER_ELEMENT,(re+1)*qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,_t,0,0,re,It.width,It.height,1,At,Pe)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,Mt.depth,At,It.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,_t,Ut,It.width,It.height,Mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ct&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,Mt.depth,At,Yt,It.data):e.texImage3D(a.TEXTURE_2D_ARRAY,_t,Ut,It.width,It.height,Mt.depth,0,At,Yt,It.data)}else{Y&&St&&e.texStorage2D(a.TEXTURE_2D,Ot,Ut,ue[0].width,ue[0].height);for(let _t=0,pt=ue.length;_t<pt;_t++)It=ue[_t],D.format!==ti?At!==null?Y?Ct&&e.compressedTexSubImage2D(a.TEXTURE_2D,_t,0,0,It.width,It.height,At,It.data):e.compressedTexImage2D(a.TEXTURE_2D,_t,Ut,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ct&&e.texSubImage2D(a.TEXTURE_2D,_t,0,0,It.width,It.height,At,Yt,It.data):e.texImage2D(a.TEXTURE_2D,_t,Ut,It.width,It.height,0,At,Yt,It.data)}else if(D.isDataArrayTexture)if(Y){if(St&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Ot,Ut,Mt.width,Mt.height,Mt.depth),Ct)if(D.layerUpdates.size>0){let _t=dc(Mt.width,Mt.height,D.format,D.type);for(let pt of D.layerUpdates){let qt=Mt.data.subarray(pt*_t/Mt.data.BYTES_PER_ELEMENT,(pt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,pt,Mt.width,Mt.height,1,At,Yt,qt)}D.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,At,Yt,Mt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Ut,Mt.width,Mt.height,Mt.depth,0,At,Yt,Mt.data);else if(D.isData3DTexture)Y?(St&&e.texStorage3D(a.TEXTURE_3D,Ot,Ut,Mt.width,Mt.height,Mt.depth),Ct&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,At,Yt,Mt.data)):e.texImage3D(a.TEXTURE_3D,0,Ut,Mt.width,Mt.height,Mt.depth,0,At,Yt,Mt.data);else if(D.isFramebufferTexture){if(St)if(Y)e.texStorage2D(a.TEXTURE_2D,Ot,Ut,Mt.width,Mt.height);else{let _t=Mt.width,pt=Mt.height;for(let qt=0;qt<Ot;qt++)e.texImage2D(a.TEXTURE_2D,qt,Ut,_t,pt,0,At,Yt,null),_t>>=1,pt>>=1}}else if(ue.length>0){if(Y&&St){let _t=jt(ue[0]);e.texStorage2D(a.TEXTURE_2D,Ot,Ut,_t.width,_t.height)}for(let _t=0,pt=ue.length;_t<pt;_t++)It=ue[_t],Y?Ct&&e.texSubImage2D(a.TEXTURE_2D,_t,0,0,At,Yt,It):e.texImage2D(a.TEXTURE_2D,_t,Ut,At,Yt,It);D.generateMipmaps=!1}else if(Y){if(St){let _t=jt(Mt);e.texStorage2D(a.TEXTURE_2D,Ot,Ut,_t.width,_t.height)}Ct&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,At,Yt,Mt)}else e.texImage2D(a.TEXTURE_2D,0,Ut,At,Yt,Mt);g(D)&&f(st),Rt.__version=ot.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function nt(H,D,j){if(D.image.length!==6)return;let st=ht(H,D),lt=D.source;e.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+j);let ot=i.get(lt);if(lt.version!==ot.__version||st===!0){e.activeTexture(a.TEXTURE0+j);let Rt=xe.getPrimaries(xe.workingColorSpace),yt=D.colorSpace===Sn?null:xe.getPrimaries(D.colorSpace),Bt=D.colorSpace===Sn||Rt===yt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,D.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,D.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Ft=D.isCompressedTexture||D.image[0].isCompressedTexture,Mt=D.image[0]&&D.image[0].isDataTexture,At=[];for(let pt=0;pt<6;pt++)!Ft&&!Mt?At[pt]=p(D.image[pt],!0,n.maxCubemapSize):At[pt]=Mt?D.image[pt].image:D.image[pt],At[pt]=ae(D,At[pt]);let Yt=At[0],Ut=s.convert(D.format,D.colorSpace),It=s.convert(D.type),ue=M(D.internalFormat,Ut,It,D.colorSpace),Y=D.isVideoTexture!==!0,St=ot.__version===void 0||st===!0,Ct=lt.dataReady,Ot=_(D,Yt);et(a.TEXTURE_CUBE_MAP,D);let _t;if(Ft){Y&&St&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Ot,ue,Yt.width,Yt.height);for(let pt=0;pt<6;pt++){_t=At[pt].mipmaps;for(let qt=0;qt<_t.length;qt++){let re=_t[qt];D.format!==ti?Ut!==null?Y?Ct&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,re.width,re.height,Ut,re.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ue,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ct&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,re.width,re.height,Ut,It,re.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ue,re.width,re.height,0,Ut,It,re.data)}}}else{if(_t=D.mipmaps,Y&&St){_t.length>0&&Ot++;let pt=jt(At[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Ot,ue,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Mt){Y?Ct&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,At[pt].width,At[pt].height,Ut,It,At[pt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ue,At[pt].width,At[pt].height,0,Ut,It,At[pt].data);for(let qt=0;qt<_t.length;qt++){let Pe=_t[qt].image[pt].image;Y?Ct&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,Pe.width,Pe.height,Ut,It,Pe.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ue,Pe.width,Pe.height,0,Ut,It,Pe.data)}}else{Y?Ct&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ut,It,At[pt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ue,Ut,It,At[pt]);for(let qt=0;qt<_t.length;qt++){let re=_t[qt];Y?Ct&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,Ut,It,re.image[pt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ue,Ut,It,re.image[pt])}}}g(D)&&f(a.TEXTURE_CUBE_MAP),ot.__version=lt.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function B(H,D,j,st,lt,ot){let Rt=s.convert(j.format,j.colorSpace),yt=s.convert(j.type),Bt=M(j.internalFormat,Rt,yt,j.colorSpace),Ft=i.get(D),Mt=i.get(j);if(Mt.__renderTarget=D,!Ft.__hasExternalTextures){let At=Math.max(1,D.width>>ot),Yt=Math.max(1,D.height>>ot);lt===a.TEXTURE_3D||lt===a.TEXTURE_2D_ARRAY?e.texImage3D(lt,ot,Bt,At,Yt,D.depth,0,Rt,yt,null):e.texImage2D(lt,ot,Bt,At,Yt,0,Rt,yt,null)}e.bindFramebuffer(a.FRAMEBUFFER,H),Et(D)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,st,lt,Mt.__webglTexture,0,Vt(D)):(lt===a.TEXTURE_2D||lt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,st,lt,Mt.__webglTexture,ot),e.bindFramebuffer(a.FRAMEBUFFER,null)}function q(H,D,j){if(a.bindRenderbuffer(a.RENDERBUFFER,H),D.depthBuffer){let st=D.depthTexture,lt=st&&st.isDepthTexture?st.type:null,ot=y(D.stencilBuffer,lt),Rt=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,yt=Vt(D);Et(D)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,yt,ot,D.width,D.height):j?a.renderbufferStorageMultisample(a.RENDERBUFFER,yt,ot,D.width,D.height):a.renderbufferStorage(a.RENDERBUFFER,ot,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Rt,a.RENDERBUFFER,H)}else{let st=D.textures;for(let lt=0;lt<st.length;lt++){let ot=st[lt],Rt=s.convert(ot.format,ot.colorSpace),yt=s.convert(ot.type),Bt=M(ot.internalFormat,Rt,yt,ot.colorSpace),Ft=Vt(D);j&&Et(D)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ft,Bt,D.width,D.height):Et(D)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ft,Bt,D.width,D.height):a.renderbufferStorage(a.RENDERBUFFER,Bt,D.width,D.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function G(H,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,H),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(D.depthTexture);st.__renderTarget=D,(!st.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),T(D.depthTexture,0);let lt=st.__webglTexture,ot=Vt(D);if(D.depthTexture.format===$s)Et(D)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,lt,0,ot):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,lt,0);else if(D.depthTexture.format===or)Et(D)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,lt,0,ot):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function tt(H){let D=i.get(H),j=H.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==H.depthTexture){let st=H.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),st){let lt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),D.__depthDisposeCallback=lt}D.__boundDepthTexture=st}if(H.depthTexture&&!D.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let st=H.texture.mipmaps;st&&st.length>0?G(D.__webglFramebuffer[0],H):G(D.__webglFramebuffer,H)}else if(j){D.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(a.FRAMEBUFFER,D.__webglFramebuffer[st]),D.__webglDepthbuffer[st]===void 0)D.__webglDepthbuffer[st]=a.createRenderbuffer(),q(D.__webglDepthbuffer[st],H,!1);else{let lt=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ot=D.__webglDepthbuffer[st];a.bindRenderbuffer(a.RENDERBUFFER,ot),a.framebufferRenderbuffer(a.FRAMEBUFFER,lt,a.RENDERBUFFER,ot)}}else{let st=H.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(a.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=a.createRenderbuffer(),q(D.__webglDepthbuffer,H,!1);else{let lt=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ot=D.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ot),a.framebufferRenderbuffer(a.FRAMEBUFFER,lt,a.RENDERBUFFER,ot)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function it(H,D,j){let st=i.get(H);D!==void 0&&B(st.__webglFramebuffer,H,H.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),j!==void 0&&tt(H)}function F(H){let D=H.texture,j=i.get(H),st=i.get(D);H.addEventListener("dispose",A);let lt=H.textures,ot=H.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(st.__webglTexture===void 0&&(st.__webglTexture=a.createTexture()),st.__version=D.version,r.memory.textures++),ot){j.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer[yt]=[];for(let Bt=0;Bt<D.mipmaps.length;Bt++)j.__webglFramebuffer[yt][Bt]=a.createFramebuffer()}else j.__webglFramebuffer[yt]=a.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer=[];for(let yt=0;yt<D.mipmaps.length;yt++)j.__webglFramebuffer[yt]=a.createFramebuffer()}else j.__webglFramebuffer=a.createFramebuffer();if(Rt)for(let yt=0,Bt=lt.length;yt<Bt;yt++){let Ft=i.get(lt[yt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=a.createTexture(),r.memory.textures++)}if(H.samples>0&&Et(H)===!1){j.__webglMultisampledFramebuffer=a.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let yt=0;yt<lt.length;yt++){let Bt=lt[yt];j.__webglColorRenderbuffer[yt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,j.__webglColorRenderbuffer[yt]);let Ft=s.convert(Bt.format,Bt.colorSpace),Mt=s.convert(Bt.type),At=M(Bt.internalFormat,Ft,Mt,Bt.colorSpace,H.isXRRenderTarget===!0),Yt=Vt(H);a.renderbufferStorageMultisample(a.RENDERBUFFER,Yt,At,H.width,H.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+yt,a.RENDERBUFFER,j.__webglColorRenderbuffer[yt])}a.bindRenderbuffer(a.RENDERBUFFER,null),H.depthBuffer&&(j.__webglDepthRenderbuffer=a.createRenderbuffer(),q(j.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ot){e.bindTexture(a.TEXTURE_CUBE_MAP,st.__webglTexture),et(a.TEXTURE_CUBE_MAP,D);for(let yt=0;yt<6;yt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Bt=0;Bt<D.mipmaps.length;Bt++)B(j.__webglFramebuffer[yt][Bt],H,D,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt);else B(j.__webglFramebuffer[yt],H,D,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(D)&&f(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let yt=0,Bt=lt.length;yt<Bt;yt++){let Ft=lt[yt],Mt=i.get(Ft),At=a.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(At=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(At,Mt.__webglTexture),et(At,Ft),B(j.__webglFramebuffer,H,Ft,a.COLOR_ATTACHMENT0+yt,At,0),g(Ft)&&f(At)}e.unbindTexture()}else{let yt=a.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(yt=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(yt,st.__webglTexture),et(yt,D),D.mipmaps&&D.mipmaps.length>0)for(let Bt=0;Bt<D.mipmaps.length;Bt++)B(j.__webglFramebuffer[Bt],H,D,a.COLOR_ATTACHMENT0,yt,Bt);else B(j.__webglFramebuffer,H,D,a.COLOR_ATTACHMENT0,yt,0);g(D)&&f(yt),e.unbindTexture()}H.depthBuffer&&tt(H)}function ct(H){let D=H.textures;for(let j=0,st=D.length;j<st;j++){let lt=D[j];if(g(lt)){let ot=v(H),Rt=i.get(lt).__webglTexture;e.bindTexture(ot,Rt),f(ot),e.unbindTexture()}}}let xt=[],vt=[];function gt(H){if(H.samples>0){if(Et(H)===!1){let D=H.textures,j=H.width,st=H.height,lt=a.COLOR_BUFFER_BIT,ot=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Rt=i.get(H),yt=D.length>1;if(yt)for(let Ft=0;Ft<D.length;Ft++)e.bindFramebuffer(a.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ft,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Rt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ft,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Bt=H.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ft=0;Ft<D.length;Ft++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(lt|=a.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(lt|=a.STENCIL_BUFFER_BIT)),yt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ft]);let Mt=i.get(D[Ft]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Mt,0)}a.blitFramebuffer(0,0,j,st,0,0,j,st,lt,a.NEAREST),h===!0&&(xt.length=0,vt.length=0,xt.push(a.COLOR_ATTACHMENT0+Ft),H.depthBuffer&&H.resolveDepthBuffer===!1&&(xt.push(ot),vt.push(ot),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,vt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),yt)for(let Ft=0;Ft<D.length;Ft++){e.bindFramebuffer(a.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ft,a.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ft]);let Mt=i.get(D[Ft]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Rt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ft,a.TEXTURE_2D,Mt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&h){let D=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[D])}}}function Vt(H){return Math.min(n.maxSamples,H.samples)}function Et(H){let D=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Lt(H){let D=r.render.frame;c.get(H)!==D&&(c.set(H,D),H.update())}function ae(H,D){let j=H.colorSpace,st=H.format,lt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||j!==cs&&j!==Sn&&(xe.getTransfer(j)===we?(st!==ti||lt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),D}function jt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=S,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=it,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=B,this.useMultisampledRTT=Et}function E1(a,t){function e(i,n=Sn){let s,r=xe.getTransfer(n);if(i===Qi)return a.UNSIGNED_BYTE;if(i===Po)return a.UNSIGNED_SHORT_4_4_4_4;if(i===zo)return a.UNSIGNED_SHORT_5_5_5_1;if(i===ec)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===ic)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ql)return a.BYTE;if(i===tc)return a.SHORT;if(i===rr)return a.UNSIGNED_SHORT;if(i===Io)return a.INT;if(i===Yn)return a.UNSIGNED_INT;if(i===Vi)return a.FLOAT;if(i===ln)return a.HALF_FLOAT;if(i===nc)return a.ALPHA;if(i===sc)return a.RGB;if(i===ti)return a.RGBA;if(i===$s)return a.DEPTH_COMPONENT;if(i===or)return a.DEPTH_STENCIL;if(i===Do)return a.RED;if(i===Lo)return a.RED_INTEGER;if(i===rc)return a.RG;if(i===Uo)return a.RG_INTEGER;if(i===Fo)return a.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(r===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===No||i===Bo||i===Oo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Vo||i===Go)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ho||i===Vo)return r===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Go)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wo||i===qo||i===Xo||i===Yo||i===jo||i===$o||i===Zo||i===Ko||i===Jo||i===Qo||i===th||i===eh||i===ih||i===nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===ah)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===sh)return r===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===hh||i===lh||i===ch)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}var T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:T1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends _n{constructor(t,e){super();let i=this,n=null,s=1,r=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,m=null,x=null,p=typeof XRWebGLBinding<"u",g=new Ec,f={},v=e.getContextAttributes(),M=null,y=null,_=[],w=[],A=new ne,R=null,b=new gi;b.viewport=new ge;let E=new gi;E.viewport=new ge;let P=[b,E],S=new go,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=_[$];return nt===void 0&&(nt=new er,_[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=_[$];return nt===void 0&&(nt=new er,_[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=_[$];return nt===void 0&&(nt=new er,_[$]=nt),nt.getHandSpace()};function T($){let nt=w.indexOf($.inputSource);if(nt===-1)return;let B=_[nt];B!==void 0&&(B.update($.inputSource,$.frame,l||r),B.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){n.removeEventListener("select",T),n.removeEventListener("selectstart",T),n.removeEventListener("selectend",T),n.removeEventListener("squeeze",T),n.removeEventListener("squeezestart",T),n.removeEventListener("squeezeend",T),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",z);for(let $=0;$<_.length;$++){let nt=w[$];nt!==null&&(w[$]=null,_[$].disconnect(nt))}C=null,L=null,g.reset();for(let $ in f)delete f[$];t.setRenderTarget(M),m=null,d=null,u=null,n=null,y=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",T),n.addEventListener("selectstart",T),n.addEventListener("selectend",T),n.addEventListener("squeeze",T),n.addEventListener("squeezestart",T),n.addEventListener("squeezeend",T),n.addEventListener("end",I),n.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,q=null,G=null;v.depth&&(G=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=v.stencil?or:$s,q=v.stencil?ar:Yn);let tt={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(tt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:ti,type:Qi,depthTexture:new qr(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(n,e,B),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new rn(m.framebufferWidth,m.framebufferHeight,{format:ti,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,r=await n.requestReferenceSpace(o),ft.setContext(n),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z($){for(let nt=0;nt<$.removed.length;nt++){let B=$.removed[nt],q=w.indexOf(B);q>=0&&(w[q]=null,_[q].disconnect(B))}for(let nt=0;nt<$.added.length;nt++){let B=$.added[nt],q=w.indexOf(B);if(q===-1){for(let tt=0;tt<_.length;tt++)if(tt>=w.length){w.push(B),q=tt;break}else if(w[tt]===null){w[tt]=B,q=tt;break}if(q===-1)break}let G=_[q];G&&G.connect(B)}}let U=new V,O=new V;function X($,nt,B){U.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(B.matrixWorld);let q=U.distanceTo(O),G=nt.projectionMatrix.elements,tt=B.projectionMatrix.elements,it=G[14]/(G[10]-1),F=G[14]/(G[10]+1),ct=(G[9]+1)/G[5],xt=(G[9]-1)/G[5],vt=(G[8]-1)/G[0],gt=(tt[8]+1)/tt[0],Vt=it*vt,Et=it*gt,Lt=q/(-vt+gt),ae=Lt*-vt;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ae),$.translateZ(Lt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),G[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let jt=it+Lt,H=F+Lt,D=Vt-ae,j=Et+(q-ae),st=ct*F/H*jt,lt=xt*F/H*jt;$.projectionMatrix.makePerspective(D,j,st,lt,jt,H),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let nt=$.near,B=$.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(B=g.depthFar)),S.near=E.near=b.near=nt,S.far=E.far=b.far=B,(C!==S.near||L!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,L=S.far),S.layers.mask=$.layers.mask|6,b.layers.mask=S.layers.mask&3,E.layers.mask=S.layers.mask&5;let q=$.parent,G=S.cameras;Z(S,q);for(let tt=0;tt<G.length;tt++)Z(G[tt],q);G.length===2?X(S,b,E):S.projectionMatrix.copy(b.projectionMatrix),et($,S,q)};function et($,nt,B){B===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(B.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return h},this.setFoveation=function($){h=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)},this.getCameraTexture=function($){return f[$]};let ht=null;function dt($,nt){if(c=nt.getViewerPose(l||r),x=nt,c!==null){let B=c.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let q=!1;B.length!==S.cameras.length&&(S.cameras.length=0,q=!0);for(let F=0;F<B.length;F++){let ct=B[F],xt=null;if(m!==null)xt=m.getViewport(ct);else{let gt=u.getViewSubImage(d,ct);xt=gt.viewport,F===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let vt=P[F];vt===void 0&&(vt=new gi,vt.layers.enable(F),vt.viewport=new ge,P[F]=vt),vt.matrix.fromArray(ct.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(ct.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(xt.x,xt.y,xt.width,xt.height),F===0&&(S.matrix.copy(vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),q===!0&&S.cameras.push(vt)}let G=n.enabledFeatures;if(G&&G.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&p){u=i.getBinding();let F=u.getDepthInformation(B[0]);F&&F.isValid&&F.texture&&g.init(F,n.renderState)}if(G&&G.includes("camera-access")&&p){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<B.length;F++){let ct=B[F].camera;if(ct){let xt=f[ct];xt||(xt=new Xr,f[ct]=xt);let vt=u.getCameraImage(ct);xt.sourceTexture=vt}}}}for(let B=0;B<_.length;B++){let q=w[B],G=_[B];q!==null&&G!==void 0&&G.update(q,nt,l||r)}ht&&ht($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),x=null}let ft=new rf;ft.setAnimationLoop(dt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},_s=new Pi,R1=new Xt;function C1(a,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,lc(a)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,v,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),p(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?h(g,f,v,M):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ui&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ui&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=t.get(f),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(_s)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function h(g,f,v,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ui&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function p(g,f){let v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function I1(a,t,e,i){let n={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function l(v,M){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(v,_);let w=t.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function c(v){let M=u();v.__bindingPointIndex=M;let y=a.createBuffer(),_=v.__size,w=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,_,w),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=n[v.id],y=v.uniforms,_=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let w=0,A=y.length;w<A;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,E=R.length;b<E;b++){let P=R[b];if(m(P,w,b,_)===!0){let S=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],L=0;for(let T=0;T<C.length;T++){let I=C[T],z=p(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,a.bufferSubData(a.UNIFORM_BUFFER,S+L,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,S,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function m(v,M,y,_){let w=v.value,A=M+"_"+y;if(_[A]===void 0)return typeof w=="number"||typeof w=="boolean"?_[A]=w:_[A]=w.clone(),!0;{let R=_[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return _[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function x(v){let M=v.uniforms,y=0,_=16;for(let A=0,R=M.length;A<R;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,P=b.length;E<P;E++){let S=b[E],C=Array.isArray(S.value)?S.value:[S.value];for(let L=0,T=C.length;L<T;L++){let I=C[L],z=p(I),U=y%_,O=U%z.boundary,X=U+O;y+=O,X!==0&&_-X<z.storage&&(y+=_-X),S.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=y,y+=z.storage}}}let w=y%_;return w>0&&(y+=_-w),v.__size=y,v.__cache={},this}function p(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function f(){for(let v in n)a.deleteBuffer(n[v]);r=[],n={},s={}}return{bind:h,update:l,dispose:f}}var mh=class{constructor(t={}){let{canvas:e=Id(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;let x=new Uint32Array(4),p=new Int32Array(4),g=null,f=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=Ge;let w=0,A=0,R=null,b=-1,E=null,P=new ge,S=new ge,C=null,L=new Zt(0),T=0,I=e.width,z=e.height,U=1,O=null,X=null,Z=new ge(0,0,I,z),et=new ge(0,0,I,z),ht=!1,dt=new Vn,ft=!1,$=!1,nt=new Xt,B=new V,q=new ge,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function it(){return R===null?U:1}let F=i;function ct(k,K){return e.getContext(k,K)}try{let k={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let K="webgl2";if(F=ct(K,k),F===null)throw ct(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let xt,vt,gt,Vt,Et,Lt,ae,jt,H,D,j,st,lt,ot,Rt,yt,Bt,Ft,Mt,At,Yt,Ut,It,ue;function Y(){xt=new jg(F),xt.init(),Ut=new E1(F,xt),vt=new Hg(F,xt,t,Ut),gt=new b1(F,xt),vt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Vt=new Kg(F),Et=new c1,Lt=new S1(F,xt,gt,Et,vt,Ut,Vt),ae=new Gg(y),jt=new Yg(y),H=new nm(F),It=new Bg(F,H),D=new $g(F,H,Vt,It),j=new Qg(F,D,H,Vt),Mt=new Jg(F,vt,Lt),yt=new Vg(Et),st=new l1(y,ae,jt,xt,vt,It,yt),lt=new C1(y,Et),ot=new d1,Rt=new v1(xt),Ft=new Ng(y,ae,jt,gt,j,m,h),Bt=new _1(y,j,vt),ue=new I1(F,Vt,vt,gt),At=new Og(F,xt,Vt),Yt=new Zg(F,xt,Vt),Vt.programs=st.programs,y.capabilities=vt,y.extensions=xt,y.properties=Et,y.renderLists=ot,y.shadowMap=Bt,y.state=gt,y.info=Vt}Y();let St=new Tc(y,F);this.xr=St,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let k=xt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=xt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(k){k!==void 0&&(U=k,this.setSize(I,z,!1))},this.getSize=function(k){return k.set(I,z)},this.setSize=function(k,K,rt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=k,z=K,e.width=Math.floor(k*U),e.height=Math.floor(K*U),rt===!0&&(e.style.width=k+"px",e.style.height=K+"px"),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(I*U,z*U).floor()},this.setDrawingBufferSize=function(k,K,rt){I=k,z=K,U=rt,e.width=Math.floor(k*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(P)},this.getViewport=function(k){return k.copy(Z)},this.setViewport=function(k,K,rt,at){k.isVector4?Z.set(k.x,k.y,k.z,k.w):Z.set(k,K,rt,at),gt.viewport(P.copy(Z).multiplyScalar(U).round())},this.getScissor=function(k){return k.copy(et)},this.setScissor=function(k,K,rt,at){k.isVector4?et.set(k.x,k.y,k.z,k.w):et.set(k,K,rt,at),gt.scissor(S.copy(et).multiplyScalar(U).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(k){gt.setScissorTest(ht=k)},this.setOpaqueSort=function(k){O=k},this.setTransparentSort=function(k){X=k},this.getClearColor=function(k){return k.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(k=!0,K=!0,rt=!0){let at=0;if(k){let J=!1;if(R!==null){let wt=R.texture.format;J=wt===Fo||wt===Uo||wt===Lo}if(J){let wt=R.texture.type,Dt=wt===Qi||wt===Yn||wt===rr||wt===ar||wt===Po||wt===zo,Gt=Ft.getClearColor(),kt=Ft.getClearAlpha(),Jt=Gt.r,ee=Gt.g,$t=Gt.b;Dt?(x[0]=Jt,x[1]=ee,x[2]=$t,x[3]=kt,F.clearBufferuiv(F.COLOR,0,x)):(p[0]=Jt,p[1]=ee,p[2]=$t,p[3]=kt,F.clearBufferiv(F.COLOR,0,p))}else at|=F.COLOR_BUFFER_BIT}K&&(at|=F.DEPTH_BUFFER_BIT),rt&&(at|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ft.dispose(),ot.dispose(),Rt.dispose(),Et.dispose(),ae.dispose(),jt.dispose(),j.dispose(),It.dispose(),ue.dispose(),st.dispose(),St.dispose(),St.removeEventListener("sessionstart",nn),St.removeEventListener("sessionend",uu),es.stop()};function Ct(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let k=Vt.autoReset,K=Bt.enabled,rt=Bt.autoUpdate,at=Bt.needsUpdate,J=Bt.type;Y(),Vt.autoReset=k,Bt.enabled=K,Bt.autoUpdate=rt,Bt.needsUpdate=at,Bt.type=J}function _t(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function pt(k){let K=k.target;K.removeEventListener("dispose",pt),qt(K)}function qt(k){re(k),Et.remove(k)}function re(k){let K=Et.get(k).programs;K!==void 0&&(K.forEach(function(rt){st.releaseProgram(rt)}),k.isShaderMaterial&&st.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,rt,at,J,wt){K===null&&(K=G);let Dt=J.isMesh&&J.matrixWorld.determinant()<0,Gt=rp(k,K,rt,at,J);gt.setMaterial(at,Dt);let kt=rt.index,Jt=1;if(at.wireframe===!0){if(kt=D.getWireframeAttribute(rt),kt===void 0)return;Jt=2}let ee=rt.drawRange,$t=rt.attributes.position,fe=ee.start*Jt,Se=(ee.start+ee.count)*Jt;wt!==null&&(fe=Math.max(fe,wt.start*Jt),Se=Math.min(Se,(wt.start+wt.count)*Jt)),kt!==null?(fe=Math.max(fe,0),Se=Math.min(Se,kt.count)):$t!=null&&(fe=Math.max(fe,0),Se=Math.min(Se,$t.count));let Ve=Se-fe;if(Ve<0||Ve===1/0)return;It.setup(J,at,Gt,rt,kt);let De,Te=At;if(kt!==null&&(De=H.get(kt),Te=Yt,Te.setIndex(De)),J.isMesh)at.wireframe===!0?(gt.setLineWidth(at.wireframeLinewidth*it()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(J.isLine){let Kt=at.linewidth;Kt===void 0&&(Kt=1),gt.setLineWidth(Kt*it()),J.isLineSegments?Te.setMode(F.LINES):J.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else J.isPoints?Te.setMode(F.POINTS):J.isSprite&&Te.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Kt=J._multiDrawStarts,Ne=J._multiDrawCounts,ye=J._multiDrawCount,zi=kt?H.get(kt).bytesPerElement:1,zs=Et.get(at).currentProgram.getUniforms();for(let Di=0;Di<ye;Di++)zs.setValue(F,"_gl_DrawID",Di),Te.render(Kt[Di]/zi,Ne[Di])}else if(J.isInstancedMesh)Te.renderInstances(fe,Ve,J.count);else if(rt.isInstancedBufferGeometry){let Kt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ne=Math.min(rt.instanceCount,Kt);Te.renderInstances(fe,Ve,Ne)}else Te.render(fe,Ve)};function Pe(k,K,rt){k.transparent===!0&&k.side===de&&k.forceSinglePass===!1?(k.side=ui,k.needsUpdate=!0,ba(k,K,rt),k.side=Mn,k.needsUpdate=!0,ba(k,K,rt),k.side=de):ba(k,K,rt)}this.compile=function(k,K,rt=null){rt===null&&(rt=k),f=Rt.get(rt),f.init(K),M.push(f),rt.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),k!==rt&&k.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let at=new Set;return k.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Dt=0;Dt<wt.length;Dt++){let Gt=wt[Dt];Pe(Gt,rt,J),at.add(Gt)}else Pe(wt,rt,J),at.add(wt)}),f=M.pop(),at},this.compileAsync=function(k,K,rt=null){let at=this.compile(k,K,rt);return new Promise(J=>{function wt(){if(at.forEach(function(Dt){Et.get(Dt).currentProgram.isReady()&&at.delete(Dt)}),at.size===0){J(k);return}setTimeout(wt,10)}xt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Me=null;function dn(k){Me&&Me(k)}function nn(){es.stop()}function uu(){es.start()}let es=new rf;es.setAnimationLoop(dn),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(k){Me=k,St.setAnimationLoop(k),k===null?es.stop():es.start()},St.addEventListener("sessionstart",nn),St.addEventListener("sessionend",uu),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(K),K=St.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,K,R),f=Rt.get(k,M.length),f.init(K),M.push(f),nt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),dt.setFromProjectionMatrix(nt,ji,K.reversedDepth),$=this.localClippingEnabled,ft=yt.init(this.clippingPlanes,$),g=ot.get(k,v.length),g.init(),v.push(g),St.enabled===!0&&St.isPresenting===!0){let wt=y.xr.getDepthSensingMesh();wt!==null&&ul(wt,K,-1/0,y.sortObjects)}ul(k,K,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(O,X),tt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,tt&&Ft.addToRenderList(g,k),this.info.render.frame++,ft===!0&&yt.beginShadows();let rt=f.state.shadowsArray;Bt.render(rt,k,K),ft===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=g.opaque,J=g.transmissive;if(f.setupLights(),K.isArrayCamera){let wt=K.cameras;if(J.length>0)for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let kt=wt[Dt];fu(at,J,k,kt)}tt&&Ft.render(k);for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let kt=wt[Dt];du(g,k,kt,kt.viewport)}}else J.length>0&&fu(at,J,k,K),tt&&Ft.render(k),du(g,k,K);R!==null&&A===0&&(Lt.updateMultisampleRenderTarget(R),Lt.updateRenderTargetMipmap(R)),k.isScene===!0&&k.onAfterRender(y,k,K),It.resetDefaultState(),b=-1,E=null,M.pop(),M.length>0?(f=M[M.length-1],ft===!0&&yt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ul(k,K,rt,at){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)rt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||dt.intersectsSprite(k)){at&&q.setFromMatrixPosition(k.matrixWorld).applyMatrix4(nt);let Dt=j.update(k),Gt=k.material;Gt.visible&&g.push(k,Dt,Gt,rt,q.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||dt.intersectsObject(k))){let Dt=j.update(k),Gt=k.material;if(at&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),q.copy(k.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),q.copy(Dt.boundingSphere.center)),q.applyMatrix4(k.matrixWorld).applyMatrix4(nt)),Array.isArray(Gt)){let kt=Dt.groups;for(let Jt=0,ee=kt.length;Jt<ee;Jt++){let $t=kt[Jt],fe=Gt[$t.materialIndex];fe&&fe.visible&&g.push(k,Dt,fe,rt,q.z,$t)}}else Gt.visible&&g.push(k,Dt,Gt,rt,q.z,null)}}let wt=k.children;for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++)ul(wt[Dt],K,rt,at)}function du(k,K,rt,at){let J=k.opaque,wt=k.transmissive,Dt=k.transparent;f.setupLightsView(rt),ft===!0&&yt.setGlobalState(y.clippingPlanes,rt),at&&gt.viewport(P.copy(at)),J.length>0&&wa(J,K,rt),wt.length>0&&wa(wt,K,rt),Dt.length>0&&wa(Dt,K,rt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function fu(k,K,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[at.id]===void 0&&(f.state.transmissionRenderTarget[at.id]=new rn(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?ln:Qi,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let wt=f.state.transmissionRenderTarget[at.id],Dt=at.viewport||P;wt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),kt=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();y.setRenderTarget(wt),y.getClearColor(L),T=y.getClearAlpha(),T<1&&y.setClearColor(16777215,.5),y.clear(),tt&&Ft.render(rt);let ee=y.toneMapping;y.toneMapping=bn;let $t=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),f.setupLightsView(at),ft===!0&&yt.setGlobalState(y.clippingPlanes,at),wa(k,rt,at),Lt.updateMultisampleRenderTarget(wt),Lt.updateRenderTargetMipmap(wt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Se=0,Ve=K.length;Se<Ve;Se++){let De=K[Se],Te=De.object,Kt=De.geometry,Ne=De.material,ye=De.group;if(Ne.side===de&&Te.layers.test(at.layers)){let zi=Ne.side;Ne.side=ui,Ne.needsUpdate=!0,pu(Te,rt,at,Kt,Ne,ye),Ne.side=zi,Ne.needsUpdate=!0,fe=!0}}fe===!0&&(Lt.updateMultisampleRenderTarget(wt),Lt.updateRenderTargetMipmap(wt))}y.setRenderTarget(Gt,kt,Jt),y.setClearColor(L,T),$t!==void 0&&(at.viewport=$t),y.toneMapping=ee}function wa(k,K,rt){let at=K.isScene===!0?K.overrideMaterial:null;for(let J=0,wt=k.length;J<wt;J++){let Dt=k[J],Gt=Dt.object,kt=Dt.geometry,Jt=Dt.group,ee=Dt.material;ee.allowOverride===!0&&at!==null&&(ee=at),Gt.layers.test(rt.layers)&&pu(Gt,K,rt,kt,ee,Jt)}}function pu(k,K,rt,at,J,wt){k.onBeforeRender(y,K,rt,at,J,wt),k.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),J.onBeforeRender(y,K,rt,at,k,wt),J.transparent===!0&&J.side===de&&J.forceSinglePass===!1?(J.side=ui,J.needsUpdate=!0,y.renderBufferDirect(rt,K,at,J,k,wt),J.side=Mn,J.needsUpdate=!0,y.renderBufferDirect(rt,K,at,J,k,wt),J.side=de):y.renderBufferDirect(rt,K,at,J,k,wt),k.onAfterRender(y,K,rt,at,J,wt)}function ba(k,K,rt){K.isScene!==!0&&(K=G);let at=Et.get(k),J=f.state.lights,wt=f.state.shadowsArray,Dt=J.state.version,Gt=st.getParameters(k,J.state,wt,K,rt),kt=st.getProgramCacheKey(Gt),Jt=at.programs;at.environment=k.isMeshStandardMaterial?K.environment:null,at.fog=K.fog,at.envMap=(k.isMeshStandardMaterial?jt:ae).get(k.envMap||at.environment),at.envMapRotation=at.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,Jt===void 0&&(k.addEventListener("dispose",pt),Jt=new Map,at.programs=Jt);let ee=Jt.get(kt);if(ee!==void 0){if(at.currentProgram===ee&&at.lightsStateVersion===Dt)return gu(k,Gt),ee}else Gt.uniforms=st.getUniforms(k),k.onBeforeCompile(Gt,y),ee=st.acquireProgram(Gt,kt),Jt.set(kt,ee),at.uniforms=Gt.uniforms;let $t=at.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&($t.clippingPlanes=yt.uniform),gu(k,Gt),at.needsLights=op(k),at.lightsStateVersion=Dt,at.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=ee,at.uniformsList=null,ee}function mu(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=dr.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function gu(k,K){let rt=Et.get(k);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function rp(k,K,rt,at,J){K.isScene!==!0&&(K=G),Lt.resetTextureUnits();let wt=K.fog,Dt=at.isMeshStandardMaterial?K.environment:null,Gt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cs,kt=(at.isMeshStandardMaterial?jt:ae).get(at.envMap||Dt),Jt=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ee=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),$t=!!rt.morphAttributes.position,fe=!!rt.morphAttributes.normal,Se=!!rt.morphAttributes.color,Ve=bn;at.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ve=y.toneMapping);let De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Te=De!==void 0?De.length:0,Kt=Et.get(at),Ne=f.state.lights;if(ft===!0&&($===!0||k!==E)){let Si=k===E&&at.id===b;yt.setState(at,k,Si)}let ye=!1;at.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ne.state.version||Kt.outputColorSpace!==Gt||J.isBatchedMesh&&Kt.batching===!1||!J.isBatchedMesh&&Kt.batching===!0||J.isBatchedMesh&&Kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Kt.instancing===!1||!J.isInstancedMesh&&Kt.instancing===!0||J.isSkinnedMesh&&Kt.skinning===!1||!J.isSkinnedMesh&&Kt.skinning===!0||J.isInstancedMesh&&Kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Kt.instancingMorph===!1&&J.morphTexture!==null||Kt.envMap!==kt||at.fog===!0&&Kt.fog!==wt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==yt.numPlanes||Kt.numIntersection!==yt.numIntersection)||Kt.vertexAlphas!==Jt||Kt.vertexTangents!==ee||Kt.morphTargets!==$t||Kt.morphNormals!==fe||Kt.morphColors!==Se||Kt.toneMapping!==Ve||Kt.morphTargetsCount!==Te)&&(ye=!0):(ye=!0,Kt.__version=at.version);let zi=Kt.currentProgram;ye===!0&&(zi=ba(at,K,J));let zs=!1,Di=!1,Ar=!1,Be=zi.getUniforms(),Ni=Kt.uniforms;if(gt.useProgram(zi.program)&&(zs=!0,Di=!0,Ar=!0),at.id!==b&&(b=at.id,Di=!0),zs||E!==k){gt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Be.setValue(F,"projectionMatrix",k.projectionMatrix),Be.setValue(F,"viewMatrix",k.matrixWorldInverse);let Ri=Be.map.cameraPosition;Ri!==void 0&&Ri.setValue(F,B.setFromMatrixPosition(k.matrixWorld)),vt.logarithmicDepthBuffer&&Be.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Be.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),E!==k&&(E=k,Di=!0,Ar=!0)}if(J.isSkinnedMesh){Be.setOptional(F,J,"bindMatrix"),Be.setOptional(F,J,"bindMatrixInverse");let Si=J.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),Be.setValue(F,"boneTexture",Si.boneTexture,Lt))}J.isBatchedMesh&&(Be.setOptional(F,J,"batchingTexture"),Be.setValue(F,"batchingTexture",J._matricesTexture,Lt),Be.setOptional(F,J,"batchingIdTexture"),Be.setValue(F,"batchingIdTexture",J._indirectTexture,Lt),Be.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Be.setValue(F,"batchingColorTexture",J._colorsTexture,Lt));let Bi=rt.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Mt.update(J,rt,zi),(Di||Kt.receiveShadow!==J.receiveShadow)&&(Kt.receiveShadow=J.receiveShadow,Be.setValue(F,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Ni.envMap.value=kt,Ni.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&K.environment!==null&&(Ni.envMapIntensity.value=K.environmentIntensity),Di&&(Be.setValue(F,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&ap(Ni,Ar),wt&&at.fog===!0&&lt.refreshFogUniforms(Ni,wt),lt.refreshMaterialUniforms(Ni,at,U,z,f.state.transmissionRenderTarget[k.id]),dr.upload(F,mu(Kt),Ni,Lt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(dr.upload(F,mu(Kt),Ni,Lt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Be.setValue(F,"center",J.center),Be.setValue(F,"modelViewMatrix",J.modelViewMatrix),Be.setValue(F,"normalMatrix",J.normalMatrix),Be.setValue(F,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Si=at.uniformsGroups;for(let Ri=0,dl=Si.length;Ri<dl;Ri++){let is=Si[Ri];ue.update(is,zi),ue.bind(is,zi)}}return zi}function ap(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function op(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(k,K,rt){let at=Et.get(k);at.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Et.get(k.texture).__webglTexture=K,Et.get(k.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:rt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,K){let rt=Et.get(k);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};let hp=F.createFramebuffer();this.setRenderTarget=function(k,K=0,rt=0){R=k,w=K,A=rt;let at=!0,J=null,wt=!1,Dt=!1;if(k){let kt=Et.get(k);if(kt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(F.FRAMEBUFFER,null),at=!1;else if(kt.__webglFramebuffer===void 0)Lt.setupRenderTarget(k);else if(kt.__hasExternalTextures)Lt.rebindTextures(k,Et.get(k.texture).__webglTexture,Et.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let $t=k.depthTexture;if(kt.__boundDepthTexture!==$t){if($t!==null&&Et.has($t)&&(k.width!==$t.image.width||k.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(k)}}let Jt=k.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Dt=!0);let ee=Et.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(ee[K])?J=ee[K][rt]:J=ee[K],wt=!0):k.samples>0&&Lt.useMultisampledRTT(k)===!1?J=Et.get(k).__webglMultisampledFramebuffer:Array.isArray(ee)?J=ee[rt]:J=ee,P.copy(k.viewport),S.copy(k.scissor),C=k.scissorTest}else P.copy(Z).multiplyScalar(U).floor(),S.copy(et).multiplyScalar(U).floor(),C=ht;if(rt!==0&&(J=hp),gt.bindFramebuffer(F.FRAMEBUFFER,J)&&at&&gt.drawBuffers(k,J),gt.viewport(P),gt.scissor(S),gt.setScissorTest(C),wt){let kt=Et.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,kt.__webglTexture,rt)}else if(Dt){let kt=K;for(let Jt=0;Jt<k.textures.length;Jt++){let ee=Et.get(k.textures[Jt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Jt,ee.__webglTexture,rt,kt)}}else if(k!==null&&rt!==0){let kt=Et.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,rt)}b=-1},this.readRenderTargetPixels=function(k,K,rt,at,J,wt,Dt,Gt=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Et.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){gt.bindFramebuffer(F.FRAMEBUFFER,kt);try{let Jt=k.textures[Gt],ee=Jt.format,$t=Jt.type;if(!vt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-at&&rt>=0&&rt<=k.height-J&&(k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(K,rt,at,J,Ut.convert(ee),Ut.convert($t),wt))}finally{let Jt=R!==null?Et.get(R).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(k,K,rt,at,J,wt,Dt,Gt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Et.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt)if(K>=0&&K<=k.width-at&&rt>=0&&rt<=k.height-J){gt.bindFramebuffer(F.FRAMEBUFFER,kt);let Jt=k.textures[Gt],ee=Jt.format,$t=Jt.type;if(!vt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(K,rt,at,J,Ut.convert(ee),Ut.convert($t),0);let Se=R!==null?Et.get(R).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Se);let Ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pd(F,Ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.deleteBuffer(fe),F.deleteSync(Ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,K=null,rt=0){let at=Math.pow(2,-rt),J=Math.floor(k.image.width*at),wt=Math.floor(k.image.height*at),Dt=K!==null?K.x:0,Gt=K!==null?K.y:0;Lt.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,Dt,Gt,J,wt),gt.unbindTexture()};let lp=F.createFramebuffer(),cp=F.createFramebuffer();this.copyTextureToTexture=function(k,K,rt=null,at=null,J=0,wt=null){wt===null&&(J!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=J,J=0):wt=0);let Dt,Gt,kt,Jt,ee,$t,fe,Se,Ve,De=k.isCompressedTexture?k.mipmaps[wt]:k.image;if(rt!==null)Dt=rt.max.x-rt.min.x,Gt=rt.max.y-rt.min.y,kt=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ee=rt.min.y,$t=rt.isBox3?rt.min.z:0;else{let Bi=Math.pow(2,-J);Dt=Math.floor(De.width*Bi),Gt=Math.floor(De.height*Bi),k.isDataArrayTexture?kt=De.depth:k.isData3DTexture?kt=Math.floor(De.depth*Bi):kt=1,Jt=0,ee=0,$t=0}at!==null?(fe=at.x,Se=at.y,Ve=at.z):(fe=0,Se=0,Ve=0);let Te=Ut.convert(K.format),Kt=Ut.convert(K.type),Ne;K.isData3DTexture?(Lt.setTexture3D(K,0),Ne=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Lt.setTexture2DArray(K,0),Ne=F.TEXTURE_2D_ARRAY):(Lt.setTexture2D(K,0),Ne=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);let ye=F.getParameter(F.UNPACK_ROW_LENGTH),zi=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zs=F.getParameter(F.UNPACK_SKIP_PIXELS),Di=F.getParameter(F.UNPACK_SKIP_ROWS),Ar=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ee),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t);let Be=k.isDataArrayTexture||k.isData3DTexture,Ni=K.isDataArrayTexture||K.isData3DTexture;if(k.isDepthTexture){let Bi=Et.get(k),Si=Et.get(K),Ri=Et.get(Bi.__renderTarget),dl=Et.get(Si.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ri.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let is=0;is<kt;is++)Be&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(k).__webglTexture,J,$t+is),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(K).__webglTexture,wt,Ve+is)),F.blitFramebuffer(Jt,ee,Dt,Gt,fe,Se,Dt,Gt,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||k.isRenderTargetTexture||Et.has(k)){let Bi=Et.get(k),Si=Et.get(K);gt.bindFramebuffer(F.READ_FRAMEBUFFER,lp),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,cp);for(let Ri=0;Ri<kt;Ri++)Be?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bi.__webglTexture,J,$t+Ri):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bi.__webglTexture,J),Ni?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Si.__webglTexture,wt,Ve+Ri):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Si.__webglTexture,wt),J!==0?F.blitFramebuffer(Jt,ee,Dt,Gt,fe,Se,Dt,Gt,F.COLOR_BUFFER_BIT,F.NEAREST):Ni?F.copyTexSubImage3D(Ne,wt,fe,Se,Ve+Ri,Jt,ee,Dt,Gt):F.copyTexSubImage2D(Ne,wt,fe,Se,Jt,ee,Dt,Gt);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ni?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Ne,wt,fe,Se,Ve,Dt,Gt,kt,Te,Kt,De.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,wt,fe,Se,Ve,Dt,Gt,kt,Te,De.data):F.texSubImage3D(Ne,wt,fe,Se,Ve,Dt,Gt,kt,Te,Kt,De):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,fe,Se,Dt,Gt,Te,Kt,De.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,fe,Se,De.width,De.height,Te,De.data):F.texSubImage2D(F.TEXTURE_2D,wt,fe,Se,Dt,Gt,Te,Kt,De);F.pixelStorei(F.UNPACK_ROW_LENGTH,ye),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zi),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zs),F.pixelStorei(F.UNPACK_SKIP_ROWS,Di),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ar),wt===0&&K.generateMipmaps&&F.generateMipmap(Ne),gt.unbindTexture()},this.initRenderTarget=function(k){Et.get(k).__webglFramebuffer===void 0&&Lt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Lt.setTextureCube(k,0):k.isData3DTexture?Lt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Lt.setTexture2DArray(k,0):Lt.setTexture2D(k,0),gt.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,gt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ut=Math.PI*2,Q=(a,t=0,e=1)=>Math.min(e,Math.max(t,a)),W=(a,t,e)=>a+(t-a)*e,N=(a,t,e)=>{let i=Q((e-a)/(t-a));return i*i*(3-2*i)},bt=(a,t,e,i)=>W(a,t,1-Math.exp(-e*i)),Wt=a=>Math.atan2(Math.sin(a),Math.cos(a)),vh=(a,t,e)=>a+Q(Wt(t-a),-e,e);function ze(a){let t=a>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var xh=(a,t)=>{let e=Math.imul(a,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function zt(a,t){let e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s);return W(W(xh(e,i),xh(e+1,i),r),W(xh(e,i+1),xh(e+1,i+1),r),o)*2-1}var jn=(a,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*zt(a,t),a=a*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,En=-.24,Nt={x:20,z:-32,r:9.2},la=new V(-.42,1,.34).normalize(),te={uTime:{value:0},uGobo:{value:null},uSun:{value:la},uHawk:{value:new ge(0,0,0,0)},uTrail:{value:null},uFocus:{value:new V(0,0,-1)},uCut:{value:0},uClear:{value:.93},uOpen:{value:0},uHeight:{value:null},uDapple:{value:1},uCover:{value:new ge(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new V(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new V(0,0,0))}};function cf(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=ze(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let r=i()*512,o=i()*512,h=i.range(14,58),l=5+i()*22;for(let c=0;c<l;c++){let u=i()*ut,d=Math.sqrt(i())*h,m=i.range(3,15),x=i.range(.25,.8);for(let p of[-512,0,512])for(let g of[-512,0,512]){let f=r+Math.cos(u)*d+p,v=o+Math.sin(u)*d+g;if(f<-20||v<-20||f>532||v>532)continue;let M=e.createRadialGradient(f,v,0,f,v,m);M.addColorStop(0,`rgba(255,255,255,${x})`),M.addColorStop(.55,`rgba(255,255,255,${x*.8})`),M.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=M,e.beginPath(),e.ellipse(f,v,m,m*.8,u,0,ut),e.fill()}}}let n=new yi(t);return n.wrapS=n.wrapT=Hi,n.anisotropy=4,n}var uf=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,Rc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",P1=`
uniform float uTime, uCut, uClear, uOpen, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${uf} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
float jPool(vec2 p) { return 1. - smoothstep(${(Nt.r+.4).toFixed(2)}, ${(Nt.r+2.4).toFixed(2)}, length(p - vec2(${Nt.x.toFixed(2)}, ${Nt.z.toFixed(2)}))); }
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
`,z1=le.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function ce(a,t={}){let e=(n,s)=>{Object.assign(n.uniforms,te,t.uniforms);let r=t.sway?`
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
${uf}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${r}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${P1}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${z1}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
${t.end||""}`),n.fragmentShader=o};a.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(a.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Gn({depthPacking:hr,map:a.map,alphaTest:a.alphaTest,side:a.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",a.userData.depth=n}return a}var yh=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new $i(this.data,t,t,ti),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,te.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,r=s/be,o=(t/be+.5)*s-.5,h=(e/be+.5)*s-.5,l=i*r;for(let c=Math.max(0,Math.ceil(h-l));c<=Math.min(s-1,h+l);c++)for(let u=Math.max(0,Math.ceil(o-l));u<=Math.min(s-1,o+l);u++){let d=u-o,m=c-h,x=Math.hypot(d,m)/l;if(x>=1)continue;let p=c*s+u,g=n*(1-x*x);if(g<this.level[p])continue;this.level[p]=g,this.live.add(p);let f=Math.hypot(d,m)||1;this.data[p*4]=128+d/f*120,this.data[p*4+1]=128+m/f*120,this.data[p*4+2]=g*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function Tn(a,t=!1){let e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,h=new Ht,l=0;for(let c=0;c<a.length;++c){let u=a[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,m,c),l+=m}}if(e){let c=0,u=[];for(let d=0;d<a.length;++d){let m=a[d].index;for(let x=0;x<m.count;++x)u.push(m.getX(x)+c);c+=a[d].attributes.position.count}h.setIndex(u)}for(let c in s){let u=df(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let d=0;d<u;++d){let m=[];for(let p=0;p<r[c].length;++p)m.push(r[c][p][d]);let x=df(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(x)}}return h}function df(a){let t,e,i,n=-1,s=0;for(let l=0;l<a.length;++l){let c=a[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),o=new ie(r,e,i),h=0;for(let l=0;l<a.length;++l){let c=a[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let d=0,m=c.count;d<m;d++)for(let x=0;x<e;x++){let p=c.getComponent(d,x);o.setComponent(d+u,x,p)}}else r.set(c.array,h);h+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var me={x:18,z:12,corner:5},Ue=60,mt=En;var Ke=257,Ye=1024,_i=a=>7.5+4.6*Math.sin(a*.062)+1.7*Math.sin(a*.16+1),wh=a=>2.35+.5*Math.sin(a*.13+2);function Gi(a,t){let e=_i(t+.5)-_i(t-.5);return Math.abs(a-_i(t))/Math.sqrt(1+e*e)-wh(t)}function _e(a,t){let e=Math.atan2(t-Nt.z,a-Nt.x);return Math.hypot(a-Nt.x,t-Nt.z)-Nt.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var Es=(a,t)=>Math.min(Gi(a,t),_e(a,t)),bh=[{x:12,z:-1,yaw:1.5,a:6.6,b:3.9,rest:1.3,turn:1,size:1.15},{x:8.2,z:34,yaw:1.7,a:7.4,b:4.4,rest:-1.4,turn:-1,size:1.45},{x:-31,z:10,yaw:.2,a:7,b:4.2,rest:.6,turn:1,size:1.3},{x:-24,z:-33,yaw:1.1,a:6.8,b:4,rest:2.4,turn:-1,size:1.2},{x:41,z:11,yaw:2.2,a:7.2,b:4.3,rest:3.6,turn:1,size:1.4}];function Ic(a,t){let e=99;for(let i of bh){let n=a-i.x,s=t-i.z,r=Math.cos(i.yaw),o=Math.sin(i.yaw),h=i.a+1.5*i.size,l=i.b+1.5*i.size;e=Math.min(e,(Math.hypot((n*r+s*o)/h,(s*r-n*o)/l)-1)*l)}return e}function Ti(a,t){let e=Math.abs(a)-me.x+me.corner,i=Math.abs(t)-me.z+me.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-me.corner}function D1(a,t){let e=Gi(a,t),i=Ti(a,t),n=.34+jn(a*.055,t*.055,3)*W(.45,1.7,N(0,14,i))+jn(a*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(a,t);n+=N(Ue-6,Ue+12,s)*3.2;let r=-.62-.55*N(-.7,-2.1,e)+zt(a*.5,t*.5)*.09,o=W(r,n,N(-1.5,1.1,e+zt(a*.35,t*.35)*.35)),h=_e(a,t);if(h>6)return o;let l=W(.05+o*.3,o,N(.5,6,h)),c=En-.1-3*N(.2,-4.6,h)+zt(a*.6,t*.6)*.05;return W(c,l,N(-.7,.9,h))}var Cc=132,ff=768,L1=(a,t,e,i,n)=>{let s=Q((i/e+.5)*t-.5,0,t-1.001),r=Q((n/e+.5)*t-.5,0,t-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*t+o;return(a[u]*(1-l)+a[u+1]*l)*(1-c)+(a[u+t]*(1-l)+a[u+t+1]*l)*c};function Mh(a,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=a[o]?0:1e9;let r=(o,h)=>{for(let c=0;c<t;c++)i[c]=e[o+c*h];let l=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[l]]-n[l]*n[l])/(2*c-2*n[l]))<=s[l];)l--;l++,n[l]=c,s[l]=u,s[l+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*h]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)r(o,t);for(let o=0;o<t;o++)r(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var _h=class a{constructor(){this.ground=new Float32Array(Ke*Ke);for(let t=0;t<Ke;t++)for(let e=0;e<Ke;e++)this.ground[t*Ke+e]=D1((e/(Ke-1)-.5)*be,(t/(Ke-1)-.5)*be);this.top=new Float32Array(Ye*Ye);for(let t=0;t<Ye;t++)for(let e=0;e<Ye;e++)this.top[t*Ye+e]=this.groundHeight((e/(Ye-1)-.5)*be,(t/(Ye-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=Q((i/be+.5)*(e-1),0,e-1.001),r=Q((n/be+.5)*(e-1),0,e-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*e+o;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+e]*(1-l)+t[u+e+1]*l)*c}groundHeight(t,e){return a.sample(this.ground,Ke,t,e)}height(t,e){return a.sample(this.top,Ye,t,e)}stamp(t,e,i,n){let s=(Ye-1)/be,r=(t/be+.5)*(Ye-1),o=(i/be+.5)*(Ye-1),h=n*s;for(let l=Math.max(0,Math.ceil(o-h));l<=Math.min(Ye-1,o+h);l++)for(let c=Math.max(0,Math.ceil(r-h));c<=Math.min(Ye-1,r+h);c++){let u=(c-r)**2+(l-o)**2;if(u<h*h){let d=l*Ye+c;this.top[d]=Math.max(this.top[d],e+Math.sqrt(h*h-u)/s)}}}layout(){let t=ze(77),e=(r,o,h,l)=>l.every(c=>Math.hypot(c.x-r,c.z-o)>c.r+h);this.trees=[],this.cover=[],this.rocks=[];let i=(r,o,h)=>{Ti(r,o)>h+1.6&&Gi(r,o)>h+.6&&e(r,o,h+2.6,this.trees)&&this.trees.push({x:r,z:o,r:h,kind:Math.floor(t()*3),turn:t()*ut,tall:t.range(.9,1.2)})};for(let r=0;r<70;r++){let o=t()*ut,h=t.range(3,9);i(Math.cos(o)*(me.x+h),Math.sin(o)*(me.z+h),t.range(.8,1.6))}for(let r=0;r<260;r++){let o=t()*ut,h=Math.sqrt(t())*Ue;i(Math.cos(o)*h,Math.sin(o)*h,t.range(.8,2))}for(let r=0;r<90;r++){let o=r/90*ut,h=Ue+t.range(1,11);i(Math.cos(o)*h,Math.sin(o)*h,t.range(1,2.2))}for(let r of this.trees)this.solids.push({x:r.x,z:r.z,r:r.r*1.25});for(let r=0;r<900&&this.cover.length<17;r++){let o=t()*ut,h=Math.sqrt(t())*(Ue-6),l=Math.cos(o)*h,c=Math.sin(o)*h,u=t.range(3.6,5);Ti(l,c)>u+.8&&Gi(l,c)>u+.5&&this.cover.every(d=>Math.hypot(d.x-l,d.z-c)>15)&&this.trees.every(d=>Math.hypot(d.x-l,d.z-c)>d.r+2.2)&&this.cover.push({x:l,z:c,r:u})}for(let r=0;r<400&&this.rocks.length<64;r++){let o=t()<.62,h=t.range(-Ue,Ue),l=t()<.5?-1:1,c=o?_i(h)+l*(wh(h)+t.range(-.9,1.6)):t.range(-Ue,Ue),u=Ti(c,h)<1.5,d=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,h)>Ue||u&&!o||!e(c,h,d+.5,this.trees)||!e(c,h,d+1,this.cover)||!e(c,h,d+.8,this.rocks)||(this.rocks.push({x:c,z:h,r:d,kind:Math.floor(t()*5),turn:t()*ut}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:h,r:d*.88}))}this.logs=[];for(let r=0;r<300&&this.logs.length<9;r++){let o=t()*ut,h=t.range(24,Ue-6),l=Math.cos(o)*h,c=Math.sin(o)*h;if(Ti(l,c)<5||Gi(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let u=t()*ut,d=this.logs.length%3===2,m=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:u,stump:d,scale:m}),d)this.solids.push({x:l,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:l+Math.cos(u)*x*.42*m,z:c-Math.sin(u)*x*.42*m,r:.62})}let n=r=>_e(r.x,r.z)<r.r+(r.tall?1.5:.9)||Ic(r.x,r.z)<r.r+(r.tall?1.9:.2);this.roots=[];let s=(r,o,h,l,c,u,d)=>{let m=[],x=t.range(-.05,.05),p=h;for(let g=0;g<=l;g+=.3){let f=g/l,v=c*Math.pow(1-f,.75)+.035,M=this.groundHeight(r,o);m.push({x:r,y:M-v*(u?.42:.2)+Math.max(0,zt(g*.5+r,o))*v*.6-N(.8,1,f)*v*1.4,z:o,r:v}),p+=x+zt(g*.55+h*9,l)*.16,r+=Math.cos(p)*.3,o+=Math.sin(p)*.3}if(!(d||m.some(g=>_e(g.x,g.z)<.6))){for(let g of m)this.stamp(g.x,g.y,g.z,g.r);this.roots.push(m)}};for(let r of this.trees)if(Math.hypot(r.x,r.z)<Ue){let o=Ti(r.x,r.z)<9,h=o?5:3;for(let l=0;l<h;l++){let c=r.turn+(l+t.range(-.25,.25))/h*ut;s(r.x+Math.cos(c)*r.r*1.15,r.z+Math.sin(c)*r.r*1.15,c,t.range(3.5,o?11:7),r.r*t.range(.2,.3),!1,n(r))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let r of["trees","cover","rocks","logs","solids"])this[r]=this[r].filter(o=>!n(o))}solidify(t){let e=ff,i=Cc/e,n=new Uint8Array(e*e),s=f=>Math.floor((f/Cc+.5)*e),r=(Ye-1)/be,o=new V;for(let{geometry:f,matrix:v,low:M}of t){if(Math.hypot(v.elements[12],v.elements[14])>Ue+4)continue;let y=f.attributes.position,_=f.index,w=new Float32Array(y.count*3);for(let A=0;A<y.count;A++)o.fromBufferAttribute(y,A).applyMatrix4(v).toArray(w,A*3);for(let A=0;A<_.count;A+=3){let R=_.getX(A)*3,b=_.getX(A+1)*3,E=_.getX(A+2)*3;if(Math.min(w[R+1],w[b+1],w[E+1])>3)continue;let P=Math.max(Math.hypot(w[R]-w[b],w[R+1]-w[b+1],w[R+2]-w[b+2]),Math.hypot(w[E]-w[b],w[E+1]-w[b+1],w[E+2]-w[b+2]),Math.hypot(w[R]-w[E],w[R+1]-w[E+1],w[R+2]-w[E+2])),S=Math.min(40,Math.ceil(P/.11));for(let C=0;C<=S;C++)for(let L=0;L<=S-C;L++){let T=C/S,I=L/S,z=1-T-I,U=w[R]*z+w[b]*T+w[E]*I,O=w[R+1]*z+w[b+1]*T+w[E+1]*I,X=w[R+2]*z+w[b+2]*T+w[E+2]*I,Z=Math.max(this.groundHeight(U,X),mt-.35);if(!(O<Z||O>Z+1.5))if(M||O<Z+.2){let et=Math.round((U/be+.5)*(Ye-1)),ht=Math.round((X/be+.5)*(Ye-1));et>=0&&ht>=0&&et<Ye&&ht<Ye&&(this.top[ht*Ye+et]=Math.max(this.top[ht*Ye+et],O))}else{let et=s(U),ht=s(X);et>=0&&ht>=0&&et<e&&ht<e&&(n[ht*e+et]=1)}}}}let h=1.05/i,l=Mh(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let f=0;f<u.length;f++){let v=u[f],M=v%e;for(let y of[M?v-1:-1,M<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&l[y]>h&&(c[y]=1,u.push(y))}let d=Mh(c,e),m=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let f=0;f<e*e;f++)m[f]=d[f]>h-.5?1:0,x[f]=1-m[f];let p=Mh(m,e),g=Mh(x,e);this.field=new Float32Array(e*e);for(let f=0;f<e*e;f++)this.field[f]=(p[f]>0?p[f]-.5:.5-g[f])*i;this.mesh=l}still(t,e){return Math.min(this.field?L1(this.field,ff,Cc,t,e):9,Ue-Math.hypot(t,e))}back(t,e){let i=-99;if(this.backs)for(let n of this.backs)i=Math.max(i,n.crown(t,e));return i}over(t,e){let i=this.height(t,e);return this.backs?.length?Math.max(i,this.back(t,e)):i}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i,n){let r=n?"still":"clearance",o=this[r](t+.16,e)-this[r](t-.16,e),h=this[r](t,e+.16)-this[r](t,e-.16),l=Math.hypot(o,h)||1;return i.x=o/l,i.z=h/l,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let r=this.clearance(t.x,t.z);if(r>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-r),t.z+=n.z*(e-r),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,N(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function Ss(a,t,e,i=.12){let n=a.length,s=new Float32Array(n*(t+1)*3),r=new Float32Array(n*(t+1)*2),o=[],h=x=>a[Q(x,0,n-1)],l=new V,c=new V,u=new V,d=0;for(let x=0;x<n;x++){let p=h(x-1),g=h(x+1),f=h(x);l.set(g.x-p.x,g.y-p.y,g.z-p.z).normalize(),c.set(0,1,0),Math.abs(l.y)>.9&&c.set(1,0,0),u.crossVectors(l,c).normalize(),c.crossVectors(u,l),x&&(d+=Math.hypot(f.x-h(x-1).x,f.y-h(x-1).y,f.z-h(x-1).z));for(let v=0;v<=t;v++){let M=v/t*ut,y=f.r*(1+i*(zt(Math.cos(M)*1.4+d*.5+f.r*90,Math.sin(M)*1.4+d*.3)+.5*zt(Math.cos(M)*3+d*1.4,Math.sin(M)*3))),_=x*(t+1)+v,w=Math.cos(M)*y,A=Math.sin(M)*y;if(s[_*3]=f.x+u.x*w+c.x*A,s[_*3+1]=f.y+u.y*w+c.y*A,s[_*3+2]=f.z+u.z*w+c.z*A,r[_*2]=v/t*Math.max(1,Math.round(f.r*ut*e)),r[_*2+1]=d*e,x<n-1&&v<t){let R=_+t+1;o.push(_,_+1,R,_+1,R+1,R)}}}let m=new Ht;return m.setAttribute("position",new ie(s,3)),m.setAttribute("uv",new ie(r,2)),m.setIndex(o),m.computeVertexNormals(),m}var mr="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",Ts=a=>({uMoss:{value:a.moss_d},uMossN:{value:a.moss_n}}),gr=(a,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${a}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function pf(a,t){let e=new Ze(be,be,Ke-1,Ke-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(Ke*Ke*3),s=new Uint16Array(Ke*Ke*4),r=us.toHalfFloat;for(let c=0;c<Ke*Ke;c++){let u=i.getX(c),d=i.getZ(c),m=a.ground[c],x=Es(u,d),p=Ti(u,d);i.setY(c,m);let g=N(-.22,.16,jn(u*.09+7,d*.09,3)+N(4.5,.5,x)*.16-.02);n[c*3]=g,n[c*3+1]=N(1.5,-.3,x),n[c*3+2]=.82+.3*jn(u*.3,d*.3,2);let f=N(-.26,.16,jn(u*.16+90,d*.16,3)+.06)*N(.1,.9,x);f*=p<0?.4+.3*N(-3,0,p):W(.62,1,N(0,5,p));for(let v of a.trees){let M=Math.hypot(v.x-u,v.z-d);M<v.r+1&&(f*=N(v.r*.9,v.r+1,M))}s[c*4]=r(m),s[c*4+1]=r(f),s[c*4+2]=r(g),s[c*4+3]=r(1)}e.setAttribute("aMix",new ie(n,3)),e.computeVertexNormals();let o=new $i(s,Ke,Ke,ti,ln);o.minFilter=o.magFilter=hi,o.needsUpdate=!0,te.uHeight.value=o;let h=e.attributes.uv;for(let c=0;c<Ke*Ke;c++)h.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let l=new he({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new ne(1,1)});return ce(l,{tag:"ground",uniforms:Ts(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${mt} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${mt} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),mf(e,l,6,!1)}function xr(a,t=".0",e=!0,i="bark"){return ce(new he({map:a.bark_d,normalMap:a.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:Ts(a),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(t)})}function mf(a,t,e,i){let n=a.attributes.position.array,s=a.index.array,r=Array.from({length:e*e},()=>[]),o=new Ae;for(let h=0;h<s.length;h+=3){let l=c=>Q(((n[s[h]*3+c]+n[s[h+1]*3+c]+n[s[h+2]*3+c])/3/be+.5)*e|0,0,e-1);r[l(2)*e+l(0)].push(s[h],s[h+1],s[h+2])}for(let h of r){if(!h.length)continue;let l=new Ht,c=new Ei,u=new V;for(let m in a.attributes)l.setAttribute(m,a.attributes[m]);l.setIndex(h);for(let m of h)c.expandByPoint(u.fromArray(n,m*3));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new li);let d=new Qt(l,t);d.castShadow=i,d.receiveShadow=!0,o.add(d)}return o}function gf(a,t){return mf(Tn(a.roots.map(e=>Ss(e,7,.45))),xr(t,".12",!1,"root"),6,!0)}function xf(a,t){let e=[],i=ze(12),n=(r,o)=>{let h=me.x-me.corner,l=me.z-me.corner,c=me.corner,u=c*Math.PI/2,d=4*(h+l)+4*u,m=(r%1+1)%1*d,x=[[2*l,1,0,0,1],[u,1,1,0],[2*h,0,1,-1,0],[u,-1,1,1],[2*l,-1,0,0,-1],[u,-1,-1,2],[2*h,0,-1,1,0],[u,1,-1,3]];for(let p of x){if(m>p[0]){m-=p[0];continue}if(p.length===5)return[p[1]*(me.x+o)+p[3]*(m-h),p[2]*(me.z+o)+p[4]*(m-l)];let g=(p[3]+m/u)*Math.PI/2;return[p[1]*h+Math.cos(g)*(c+o),p[2]*l+Math.sin(g)*(c+o)]}return[me.x,0]};for(let r=0;r<3;r++){let o=[],l=[.5,.3,.24][r];for(let c=0;c<=300;c++){let u=c/300,d=Math.sin(u*ut*(5+r*2)+r*2)*(r?.42:.14),[m,x]=n(u,.75+(r-.6)*.24+d),p=Math.max(a.groundHeight(m,x),mt-.1);o.push({x:m,z:x,y:p+l*.35+(r?.22+.3*Math.sin(u*ut*(7+r*3)+r):0),r:l*(1+.28*Math.sin(u*ut*6+r)*Math.cos(u*ut))})}e.push(Ss(o,10,.4,.2))}for(let r=0;r<40;r++){let o=i(),[h,l]=n(o,.8),c=i()*ut,u=i.range(1.2,2.6),d=[],m=Math.max(a.groundHeight(h,l),mt)+.35;for(let x=0;x<=7;x++){let p=x/7-.5;d.push({x:h+Math.cos(c)*p*u,z:l+Math.sin(c)*p*u*.6,y:m-p*p*2.4+.1,r:.13*(1-Math.abs(p))+.03})}e.push(Ss(d,6,.6))}let s=new Qt(Tn(e),xr(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var se=144,je=.13,U1=se*je,vr=1/60,F1=.42,ca=110;function k1(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=ze(2),r=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*ut]);t.width=t.height=256;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let d of r)u+=Math.sin((c*d[0]+l*d[1])/256*ut+d[2])/(2+Math.hypot(d[0],d[1]));n[l*256+c]=u}let o=(l,c)=>n[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4,d=(o(c-1,l)-o(c+1,l))*5,m=(o(c,l-1)-o(c,l+1))*5,x=1/Math.hypot(d,m,1);i.data[u]=127+d*x*127,i.data[u+1]=127+m*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let h=new yi(t);return h.wrapS=h.wrapT=Hi,h}function zc(a,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return ce(new he({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:xo,blendSrc:vo,blendDst:js}),{tag:t?"pool":"water",uniforms:{uWaves:{value:a}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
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
      }`})}var Pc=class{constructor(){let t=se*se;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new $i(this.data,se,se,ti,ln),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,te.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/je+se/2-.5),n=Math.round((e-this.z)/je+se/2-.5);return i<1||n<1||i>se-2||n>se-2?-1:n*se+i}follow(t,e,i){let n=Math.round(t/je)*je,s=Math.round(e/je)*je;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let r=Math.round((n-this.x)/je),o=Math.round((s-this.z)/je);for(let l of["h","v","foam","last"]){let c=this[l],u=new Float32Array(se*se);for(let d=Math.max(0,-o);d<Math.min(se,se-o);d++)for(let m=Math.max(0,-r);m<Math.min(se,se-r);m++)u[d*se+m]=c[(d+o)*se+m+r];this[l]=u}this.x=n,this.z=s;let h=[];this.wet.fill(0);for(let l=1;l<se-1;l++)for(let c=1;c<se-1;c++){let u=l*se+c;i.height(n+(c+.5-se/2)*je,s+(l+.5-se/2)*je)<mt-.015?(this.wet[u]=1,h.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(h),te.uPondAt.value.set(n,s,U1),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let r=this.cell(t,e),o=Math.ceil(i/je);if(r<0)return;let h=r%se,l=r/se|0;for(let c=Math.max(1,l-o);c<=Math.min(se-2,l+o);c++)for(let u=Math.max(1,h-o);u<=Math.min(se-2,h+o);u++){let d=Math.hypot(u-h,c-l)*je/i,m=c*se+u;if(d<1&&this.wet[m]){let x=(1-d*d)**2;this.h[m]+=n*x,this.foam[m]=Math.min(1,this.foam[m]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:l,y:c,r:u,rings:d}of e?.group.visible?[t,e]:[t])for(let m=0;m<=d;m++){let x=c[m]-mt,p=u[m];if(x>p||x<-p*2.2)continue;let g=this.cell(l[m*3],l[m*3+2]);if(g<0||!this.wet[g])continue;n=!0;let f=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/p)**2))*p+.07,v=Math.ceil(f/je),M=g%se,y=g/se|0,_=l[m*3],w=l[m*3+2];for(let A=Math.max(1,y-v);A<=Math.min(se-2,y+v);A++)for(let R=Math.max(1,M-v);R<=Math.min(se-2,M+v);R++){let b=this.x+(R+.5-se/2)*je-_,E=this.z+(A+.5-se/2)*je-w,P=Math.sqrt(b*b+E*E)/f;if(P<1){let S=(1-P*P)*p,C=A*se+R;S>i[C]&&(i[C]=S)}}}n&&(this.energy=1);let{h:s,foam:r,last:o,cells:h}=this;for(let l=0;l<h.length;l++){let c=h[l],u=i[c]-o[c];u&&(s[c]+=u*.42,r[c]=Math.min(1,r[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let p=this.cells[Math.random()*s|0];this.h[p]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:r,v:o,foam:h,wet:l,cells:c,data:u}=this,d=us.toHalfFloat,m=2.1*2.1/(je*je)*vr;this.rem=Math.min(this.rem+t,vr*3);let x=_e(e.pos.x,e.pos.z)<3?0:F1/je*vr;for(;this.rem>=vr;){this.rem-=vr;let p=0;for(let g=0;g<s;g++){let f=c[g],v=r[f];o[f]=(o[f]+((l[f-1]?r[f-1]:v)+(l[f+1]?r[f+1]:v)+(l[f-se]?r[f-se]:v)+(l[f+se]?r[f+se]:v)-4*v)*m)*.984}for(let g=s-1;g>=0;g--){let f=c[g];r[f]=(r[f]+o[f]*vr)*.996;let v=h[f]+(h[f-se]-h[f])*x;h[f]=v*.9835;let M=Math.abs(r[f])+v*.02;M>p&&(p=M)}this.energy=p}for(let p=0;p<s;p++){let g=c[p],f=r[g],v=g*4,M=(l[g+1]?r[g+1]:f)-(l[g-1]?r[g-1]:f),y=(l[g+se]?r[g+se]:f)-(l[g-se]?r[g-se]:f);u[v]=d(Q(M/(2*je),-1.2,1.2)),u[v+1]=d(Q(y/(2*je),-1.2,1.2)),u[v+2]=d(f),u[v+3]=d(h[g])}this.texture.needsUpdate=!0}},Sh=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,d=be/200;o+=Math.hypot(d,_i(u)-_i(u-d));for(let m=0;m<=10;m++){let x=(m/10*2-1)*(wh(u)+2.6);e.push(_i(u)+x,mt,u),i.push(x,o,_i(u+.5)-_i(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let d=c*11+u;n.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let h=new Ht;h.setAttribute("position",new Tt(e,3)),h.setAttribute("aFlow",new Tt(i,3)),h.setIndex(n),h.computeVertexNormals(),this.waves=k1(),this.mesh=new Qt(h,zc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new Pc,t.add(this.mesh),this.inside=0,this.trail=0;let l=this.drops=new Ht;this.p=new Float32Array(ca*3),this.vel=new Float32Array(ca*3),this.size=new Float32Array(ca),this.at=0,l.setAttribute("position",new ie(this.p,3).setUsage(ri)),l.setAttribute("aSize",new ie(this.size,1).setUsage(ri)),this.scale={value:700},this.spray=new Zi(l,new Ce({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,r,o){let h=this.at=(this.at+1)%ca;this.p.set([t,e,i],h*3),this.vel.set([n,s,r],h*3),this.size[h]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let r=0;r<s;r++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),h=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,mt+.03,e+Math.sin(o)*.2,Math.cos(o)*h,1.1+Math.random()*2*i,Math.sin(o)*h,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,r=e.sunk>.3,o=i.height(s.x,s.z)<mt-.1&&e.y[0]<mt+.5,h=this.inside;if(r!==!!this.dived&&(this.dived=r,this.splash(s.x,s.z,r?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!h&&e.speed>.8&&this.splash(s.x,s.z,Q(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!r&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let m=Math.random()<.5?-1:1,x=e.headYaw+m*1.1;this.drop(s.x,mt+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let m=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[m*3+1]>mt+.2&&this.drop(x[m*3],x[m*3+1]-e.r[m]*.8,x[m*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let l=0,{p:c,vel:u,size:d}=this;for(let m=0;m<ca;m++){if(!d[m])continue;let x=m*3;l++,u[x+1]-=9.2*t;for(let g=0;g<3;g++)c[x+g]+=u[x+g]*t;let p=i.height(c[x],c[x+2]);c[x+1]<Math.max(p,mt)&&(p<mt&&this.pond.poke(c[x],c[x+2],.16,-.012),d[m]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=l>0}};var Eh=70,Th=170;function N1(a,t,e,i){let s=[],r=[],o=[],h=[],l=a()*ut,c=Math.cos(l),u=Math.sin(l),d=a.range(-.5,.9),m=a.range(0,.09),x=a()*ut;for(let g=0;g<=7;g++){let f=g/7,v=e*Math.sin(Math.min(1,f*3+.35)*Math.PI/2)*Math.sqrt(1-f*f*.96),M=m+i*f*f*t,y=t*f*(1-i*f*.3),_=d*f;for(let w of[-1,0,1]){let A=Math.cos(x)*M+c*w*v*Math.cos(_),R=Math.sin(x)*M+u*w*v*Math.cos(_);s.push(A,y+w*v*Math.sin(_)*.5+(w?0:-.12*v),R),r.push(-u*.5+w*c*.4,.75,c*.5+w*u*.4);let b=W(.55,1.15,f)*(w?1:.8);o.push(b,b,b*.9)}if(g<7)for(let w=0;w<2;w++){let A=g*3+w;h.push(A,A+1,A+3,A+1,A+4,A+3)}}let p=new Ht;return p.setAttribute("position",new Tt(s,3)),p.setAttribute("normal",new Tt(r,3)),p.setAttribute("color",new Tt(o,3)),p.setIndex(h),p}var Dc=(a,t,e,i,n)=>Tn(Array.from({length:t},()=>N1(a,e*a.range(.55,1.1),i*a.range(.8,1.2),n*a.range(.3,1.3))));function B1(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let h=0;h<=40;h++){let l=o/5,c=.16+h/40*(ut-.16*2),u=1+.025*Math.sin(c*7)*l;if(e.push(Math.cos(c)*l*u,.03*l**6+.012*Math.sin(c*5)*l*l,Math.sin(c)*l*u),i.push(.5+Math.cos(c)*l*.5,.5+Math.sin(c)*l*.5),o<5&&h<40){let d=o*41+h;n.push(d,d+1,d+40+1,d+1,d+40+2,d+40+1)}}let r=new Ht;return r.setAttribute("position",new Tt(e,3)),r.setAttribute("uv",new Tt(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function O1(){let a=document.createElement("canvas"),t=a.getContext("2d"),e=ze(31);a.width=a.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,ut),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let r=s/17*ut;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(r)*84,128+Math.sin(r)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(r)*72,128+Math.sin(r)*72),t.lineTo(128+Math.cos(r+o)*122,128+Math.sin(r+o)*122),t.stroke()}let n=new yi(a);return n.colorSpace=Ge,n.anisotropy=4,n}function H1(){let a=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let r=0;r<e;r++){let o=r/e*ut+i*9,h=new Ze(1,1,2,5),l=h.attributes.position;for(let u=0;u<l.count;u++){let d=l.getX(u)*2,m=l.getY(u)+.5,x=s*Math.sin(Math.min(1,m*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-m**4)),p=Math.cos(n*(1-m*.35))*i*m,g=Math.sin(n*(1-m*.35))*i*m+d*d*.02;l.setXYZ(u,Math.cos(o)*p-Math.sin(o)*d*x,g+.03,Math.sin(o)*p+Math.cos(o)*d*x)}h.computeVertexNormals();let c=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let d=Q(Math.hypot(l.getX(u),l.getZ(u))/i);c.set([1,W(.78,.97,d),W(.72,.93,d)],u*3)}h.setAttribute("color",new ie(c,3)),h.deleteAttribute("uv"),a.push(h)}let t=new Ki(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new ie(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),a.push(t),Tn(a)}var Ah=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Ae,t.add(this.group);let r=ze(204),o=this.group,h=(y,_)=>({x:Nt.x+Math.cos(y)*_,z:Nt.z+Math.sin(y)*_}),c=((y,_,w)=>{let A=[],R=[],b=[];for(let P=0;P<=y;P++)for(let S=0;S<=_;S++){let C=h(S/_*ut,w*P/y);if(A.push(C.x,mt,C.z),R.push(C.x,C.z,0),P<y&&S<_){let L=P*(_+1)+S;b.push(L,L+1,L+_+1,L+1,L+_+2,L+_+1)}}let E=new Ht;return E.setAttribute("position",new Tt(A,3)),E.setAttribute("aFlow",new Tt(R,3)),E.setAttribute("normal",new Tt(A.map((P,S)=>S%3===1?1:0),3)),E.setIndex(b),E})(8,48,Nt.r+1.9);this.top=new Qt(c,zc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Qt(c,new Ce({side:ui,transparent:!0,depthWrite:!1,uniforms:{...te,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${Rc}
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
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,_,w,A,R,b,E,P=1)=>{this.o.position.set(w,A,R),this.o.rotation.set(0,E,0),this.o.scale.set(b,b*P,b),this.o.updateMatrix(),y.setMatrixAt(_,this.o.matrix)};this.o=new Re;let d=(y,_,w,A,R,b)=>{let E=new Qe(y,ce(new on({color:_,vertexColors:!0,side:de}),{tag:A,sway:R,leaf:.8,normal:"normal = normalize(vNormal);"}),w);E.receiveShadow=!0;let P=0;for(let S=0;S<w*12&&P<w;S++){let C=b(S);C&&u(E,P++,C.x,C.y,C.z,C.s,r()*ut,C.tall)}return E.count=E.userData.full=P,E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere(),o.add(E),E},m=y=>e.groundHeight(y.x,y.z);this.plants=[d(Dc(r,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=h(r()*ut,r.range(2.4,Nt.r-.7)),_=m(y),w=mt-_;return w<.55||zt(y.x*.5+3,y.z*.5)<.04?null:{...y,y:_-.03,s:r.range(.7,1.15)*N(.4,1.6,w),tall:1.05}}),d(Dc(r,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=h(r()*ut,Math.sqrt(r())*(Nt.r-.6)),_=m(y);return mt-_<.4||zt(y.x*.4+40,y.z*.4)<.02?null:{...y,y:_-.02,s:r.range(.6,1.1)}}),d(Dc(r,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=r()*ut,_=h(y,Nt.r+r.range(-1.1,.7)),w=m(_);return w>mt+.1||w<mt-.55||zt(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{..._,y:w-.05,s:r.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let _=n[`rock${y}`],w=new Ei().setFromBufferAttribute(_.attributes.position),A=w.getSize(new V),R=2/Math.max(A.x,A.z),b=34,E=new Qe(_,ce(new he({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr("-.42")}),b);E.receiveShadow=E.castShadow=!0;for(let P=0;P<b;P++){let S=h(r()*ut,P%3?Nt.r+r.range(-.9,.35):Math.sqrt(r.range(.06,1))*Nt.r),C=r.range(.12,.34)*(r()<.25?1.5:1);u(E,P,S.x,m(S)-A.y*R*C*.3,S.z,R*C,r()*ut,.7)}return E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere(),o.add(E),E});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let _=-.5+r.range(-.95,.95),w=r.range(.34,.66),A=h(_,Nt.r-r.range(.7,2.4));mt-m(A)>.22&&_e(A.x,A.z)<-w&&x.every(R=>Math.hypot(R.x-A.x,R.z-A.z)>(R.r+w)*.96)&&x.push({...A,r:w,turn:r()*ut,dx:0,dz:0})}this.lily=new Qe(B1(),ce(new he({map:O1(),side:de,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new Qe(H1(),ce(new he({vertexColors:!0,side:de,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let p={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun},g=te.uSun.value;this.beams=new Qe(new Ze(1,1),new Ce({uniforms:p,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let f=new Xt;for(let y=0;y<22;y++){let _=h(r()*ut,Math.sqrt(r())*(Nt.r-1.6));f.makeScale(r.range(.25,.9),1,1),f.setPosition(_.x+g.x*0,mt-.01,_.z),this.beams.setMatrixAt(y,f)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(Th*3);for(let y=0;y<Th;y++){let _=h(r()*ut,Math.sqrt(r())*(Nt.r-.5));v.set([_.x,mt-r.range(.05,2.9),_.z],y*3)}let M=(y,_,w,A)=>{let R=new Ht;R.setAttribute("position",new ie(y,3).setUsage(ri)),R.setAttribute("aSize",new ie(_,1).setUsage(ri));let b=new Zi(R,new Ce({uniforms:{uScale:s.scale,uTime:te.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${w} }`}));return b.frustumCulled=!1,b.renderOrder=5,b.visible=!1,o.add(b),b.userData.count=A,b};this.specks=M(v,new Float32Array(Th).map(()=>r.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(Eh*3),this.fat=new Float32Array(Eh),this.next=0,this.bubbles=M(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,Th][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%Eh;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-Nt.x,i.position.z-Nt.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<mt?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let r=te.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let d=0,m=0;if(e.c)for(let g=0;g<=e.rings;g+=6){let f=c.x+c.dx-e.c[g*3],v=c.z+c.dz-e.c[g*3+2],M=Math.hypot(f,v),y=c.r+e.r[g];M<y&&e.y[g]>mt-.5&&(d+=f/(M||1)*(y-M),m+=v/(M||1)*(y-M))}let x=1-Math.exp(-(d||m?9:.5)*t);c.dx+=d||m?Q(d,-.4,.4)*x*2:-c.dx*x,c.dz+=d||m?Q(m,-.4,.4)*x*2:-c.dz*x;let p=Math.hypot(c.dx,c.dz);p>1.1&&(c.dx*=1.1/p,c.dz*=1.1/p),o.position.set(c.x+c.dx,mt+.022+.008*Math.sin(r*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(r*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(r*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,mt-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let h=!1;for(let c=0;c<Eh;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>mt-.02?this.fat[c]=0:h=!0}this.live=h;let l=this.bubbles.geometry.attributes;l.position.needsUpdate=l.aSize.needsUpdate=!0}};var ni=.05,An=.7,Lc=a=>(a%ut+ut)%ut,ai=72,vf=-.4,Uc=.12,yr=60,Fc=class{constructor(t,e,i,n){this.terrain=t,this.o=e,this.x=e.x,this.z=e.z,this.a=n,this.ground=t.groundHeight(e.x,e.z)-.05,this.measure(i),this.top=this.ground+3.55;let s=this.spine=[],r=Math.cos(n),o=Math.sin(n),[h,l]=this.centre(this.top),c=this.radius(n,this.top),u=e.x*3.1+e.z;for(let d=0;d<=8.2;d+=.12){let m=zt(d*.42,u)*.3*N(1,4,d),x=d/8.2,p=.34*Math.exp(-Math.max(0,d-c*.8)/.34);s.push({s:d,x:h+r*d-o*m,z:l+o*d+r*m,y:this.top+d*.035+zt(d*.5,u+9)*.12*N(1,3,d)-.5*x*x-p*.45,r:W(.27,.15,x)+p-.1*N(.86,1,x)})}this.hub=c,this.reach=8.2}measure(t){let e=t.attributes.position.array,i=27,n=e.length/3/i,s=this.o,r=s.r*s.tall/Math.max(.8,s.r*.8),o=Math.cos(s.turn),h=Math.sin(s.turn);this.R=new Float32Array(yr*ai),this.C=new Float32Array(yr*2);for(let l=0;l<yr;l++){let c=(vf+l*Uc+.05)/r,u=0;for(;u<n-2&&e[(u+1)*i*3+1]<c;)u++;let d=u*i*3,m=d+i*3,x=Q((c-e[d+1])/(e[m+1]-e[d+1])),p=[],g=0,f=0;for(let v=0;v<i-1;v++){let M=W(e[d+v*3],e[m+v*3],x)*s.r,y=W(e[d+v*3+2],e[m+v*3+2],x)*s.r,_=M*o+y*h,w=y*o-M*h;p.push([_,w])}{let v=W(this.lean(e,d,i,0),this.lean(e,m,i,0),x)*s.r,M=W(this.lean(e,d,i,2),this.lean(e,m,i,2),x)*s.r;g=v*o+M*h,f=M*o-v*h}this.C[l*2]=g,this.C[l*2+1]=f;for(let v=0;v<ai;v++){let M=v/ai*ut,y=Math.cos(M),_=Math.sin(M),w=0;for(let A=0;A<p.length;A++){let[R,b]=p[A],[E,P]=p[(A+1)%p.length],S=R-g,C=b-f,L=E-R,T=P-b,I=y*T-_*L;if(Math.abs(I)<1e-7)continue;let z=(S*T-C*L)/I,U=(S*_-C*y)/I;z>0&&U>=-1e-4&&U<=1.0001&&(w=Math.max(w,z))}this.R[l*ai+v]=w}}}lean(t,e,i,n){let s=0;for(let r=0;r<i-1;r++)s+=t[e+r*3+n];return s/(i-1)}row(t){return Q((t-this.ground-vf)/Uc,0,yr-1.001)}centre(t){let e=this.row(t),i=e|0,n=e-i,s=this.C;return[this.x+W(s[i*2],s[i*2+2],n),this.z+W(s[i*2+1],s[i*2+3],n)]}radius(t,e,i=this.R){let n=this.row(e),s=n|0,r=n-s,o=Lc(t)/ut*ai,h=(o|0)%ai,l=o-(o|0),c=(h+1)%ai,u=s*ai;return W(W(i[u+h],i[u+c],l),W(i[u+ai+h],i[u+ai+c],l),r)}wrapFor(t){let e=this.R,i=new Float32Array(e.length),n=Math.ceil(t*.5/Uc);for(let s=0;s<yr;s++)for(let r=0;r<ai;r++){let o=0,h=e[s*ai+r],l=Math.ceil(t*1.1/Math.max(.3,h)/ut*ai);for(let c=Math.max(0,s-n);c<=Math.min(yr-1,s+n);c++)for(let u=-l;u<=l;u++){let d=u/ai*ut;o=Math.max(o,e[c*ai+(r+u+ai)%ai]*Math.cos(d)-(c!==s?.03:0))}i[s*ai+r]=o}return i}branch(t,e,i,n){let s=this.spine,r=1e9;for(let o=2;o<s.length-1;o++){let h=s[o],l=s[o+1],c=l.x-h.x,u=l.y-h.y,d=l.z-h.z,m=Q(((t-h.x)*c+(e-h.y)*u+(i-h.z)*d)/(c*c+u*u+d*d)),x=t-h.x-c*m,p=e-h.y-u*m,g=i-h.z-d*m,f=x*x+p*p+g*g;f<r&&(r=f,n.x=x,n.y=p,n.z=g,n.r=W(h.r,l.r,m),n.s=W(h.s,l.s,m))}return n.d=Math.sqrt(r)||1e-4,n}at(t){let e=Q(t/.12,0,this.spine.length-1.001),i=e|0,n=e-i,s=this.spine[i],r=this.spine[i+1];return{x:W(s.x,r.x,n),y:W(s.y,r.y,n),z:W(s.z,r.z,n),r:W(s.r,r.r,n)}}settle(t,e,i,n,s=70,r=12){let o=this.terrain,h=this.env,l=e*An,c=[],u=0;for(let C=0;C<t.length-1;C++){let[L,T]=[t[C],t[C+1]],I=Math.hypot(T[0]-L[0],T[1]-L[1],T[2]-L[2]);for(;u<=I;){let z=u/(I||1);c.push(W(L[0],T[0],z),W(L[1],T[1],z),W(L[2],T[2],z)),u+=ni*1.4}u-=I}let d=c.length/3,m=Float64Array.from(c),x=m.slice(),p={},g=new Float64Array(d*3),f=new Float32Array(d),v=C=>{let L=C*3,T=m[L],I=m[L+1],z=m[L+2];{let[O,X]=this.centre(I),Z=T-O,et=z-X,ht=Math.hypot(Z,et)||1e-4,dt=ht-this.radius(Math.atan2(et,Z),I,h)-l;dt<0&&(T-=Z/ht*dt,z-=et/ht*dt)}{this.branch(T,I,z,p);let O=p.d-p.r*1.04-l;O<0&&(T-=p.x/p.d*O,I-=p.y/p.d*O,z-=p.z/p.d*O)}let U=Math.max(o.groundHeight(T,z),Math.hypot(T-this.x,z-this.z)>2.2?o.height(T,z):-9)+l+(n?n(T,z):0);I<U&&(I=U),m[L]=T,m[L+1]=I,m[L+2]=z},M=(C,L)=>{for(let T=0;T<C;T++){x.set(m);for(let I=2;I<d-3;I++){let z=I*3,U=L*Math.min(1,(I-1)/6);for(let O=0;O<3;O++)m[z+O]=x[z+O]+((x[z+O-3]+x[z+O+3])/2-x[z+O])*U}for(let I=2;I<d;I++)v(I)}};M(s,1),M(r,.5);let y=new Float64Array(d*3),_=new Float64Array(d*3),w=new Float64Array(d*3);for(let C=0;C<d;C++){let L=Math.max(0,C-1)*3,T=Math.min(d-1,C+1)*3,I=C*3,z=m[I],U=m[I+1],O=m[I+2],X=Math.hypot(m[T]-m[L],m[T+1]-m[L+1],m[T+2]-m[L+2])||1;for(let nt=0;nt<3;nt++)_[I+nt]=(m[T+nt]-m[L+nt])/X;let Z=0,et=0,ht=0,dt=0,ft=(nt,B,q,G)=>{let tt=Math.exp(-Math.max(0,G)/.06);Z+=nt*tt,et+=B*tt,ht+=q*tt,dt=Math.max(dt,tt)};{let[nt,B]=this.centre(U),q=z-nt,G=O-B,tt=Math.hypot(q,G)||1;U<this.top+.2&&ft(q/tt,0,G/tt,tt-this.radius(Math.atan2(G,q),U,h)-l)}this.branch(z,U,O,p),ft(p.x/p.d,p.y/p.d,p.z/p.d,p.d-p.r*1.04-l),ft(0,1,0,U-o.groundHeight(z,O)-l);let $=Math.hypot(Z,et,ht)||1;f[C]=dt,y[I]=Z/$,y[I+1]=et/$,y[I+2]=ht/$}let A=(C,L,T,I,z,U)=>{let O=0,X=[...U];for(let Z=T;Z!==I;Z+=z){let et=Z*3,ht=Z===T&&z>0?0:.3*f[Z];O=(O+1)*(1-f[Z]),L[Z]=1/(1+O);for(let $=0;$<3;$++)X[$]+=(y[et+$]-X[$])*ht;let dt=X[0]*_[et]+X[1]*_[et+1]+X[2]*_[et+2],ft=0;for(let $=0;$<3;$++)X[$]-=dt*_[et+$],ft+=X[$]**2;ft=Math.sqrt(ft)||1;for(let $=0;$<3;$++)C[et+$]=X[$]/=ft}return X},R=new Float32Array(d),b=new Float32Array(d),E=A(g,R,0,d,1,i);A(w,b,d-1,-1,-1,E);for(let C=0;C<d;C++){let L=C*3,T=b[C]/(b[C]+R[C])*N(0,12,C),I=0;for(let z=0;z<3;z++)g[L+z]=W(g[L+z],w[L+z],T),I+=g[L+z]**2;I=Math.sqrt(I)||1;for(let z=0;z<3;z++)g[L+z]/=I}let P={x:[],y:[],z:[],nx:[],ny:[],nz:[],k:[],n:0},S=0;for(let C=0;C<d-1;C++){let L=C*3,T=Math.hypot(m[L+3]-m[L],m[L+4]-m[L+1],m[L+5]-m[L+2]);for(;S<=T;){let I=S/(T||1),z=(dt,ft)=>W(dt[L+ft],dt[L+3+ft],I),U=z(g,0),O=z(g,1),X=z(g,2),Z=z(m,0),et=z(m,1),ht=z(m,2);P.nx.push(U),P.ny.push(O),P.nz.push(X),P.x.push(Z-U*l),P.y.push(et-O*l),P.z.push(ht-X*l),P.k.push(W(f[C],f[C+1],I)),P.n++,S+=ni}S-=T}return P}up(t,e,i,n){this.env=this.wrapFor(i);let s=this.terrain,r=i*An,o=t[1],[h,l]=this.centre(this.ground+.5),c=0;for(let z=0;z<24;z++)c=Math.max(c,this.radius(z/24*ut,this.ground+.45,this.env));let u=Math.hypot(t[0]-h,t[2]-l),d=Math.min(c+r,u*.97),m=Math.max(1,i*2.3),x=null,p=1e9;for(let z of[m,m*1.6,m*2.4])for(let U of[1,-1])for(let O of[1,-1]){let X=t[0]-Math.sin(e)*z*U,Z=t[2]+Math.cos(e)*z*U,et=Math.hypot(h-X,l-Z),ht=(z*U-d*O)/et;if(Math.abs(ht)>=1)continue;let dt=Math.atan2(l-Z,h-X)+Math.asin(ht),ft=Lc(U*(dt-e)),$=[];for(let ct=0;ct<ft;ct+=.08){let xt=e+U*ct;$.push([X+Math.sin(xt)*U*z,Z-Math.cos(xt)*U*z])}let nt=X+Math.sin(dt)*U*z,B=Z-Math.cos(dt)*U*z,q=et*Math.sqrt(1-ht*ht);for(let ct=0;ct<q;ct+=.1)$.push([nt+Math.cos(dt)*ct,B+Math.sin(dt)*ct]);let G=Math.atan2(-O*Math.cos(dt),O*Math.sin(dt)),tt=Lc(O*(this.a-O*.5-G));tt<ut*.9&&(tt+=ut);let it=0;for(let[ct,xt]of $)Math.hypot(ct-h,xt-l)>d+.5&&(it=Math.max(it,i+.05-s.still(ct,xt)));let F=ft*z+q+tt*d*.8+it*60;F<p&&(p=F,x={pts:$,join:G,turn:tt,d:O,bad:it})}if(!x||x.bad>.3)return null;let g=x.pts.map(([z,U])=>[z,Math.max(s.height(z,U),s.groundHeight(z,U))+r,U]);g[0]=t.slice();let{join:f,turn:v,d:M}=x,y=this.at(this.hub+r),_=y.y+y.r+r+.05,w=g.at(-1)[1];for(let z=0;z<=1;z+=.012){let U=f+M*v*z,O=(z<.3?z*z/.6:z-.15)/.85,X=W(w,_,O),[Z,et]=this.centre(X),ht=Math.max(this.radius(U,X,this.env)+r,W(d,0,N(0,.2,z)));g.push([Z+Math.cos(U)*ht,X,et+Math.sin(U)*ht])}let A=Math.cos(this.a),R=Math.sin(this.a),b=(z,U,O)=>{let X=this.at(z);g.push([X.x-R*U,X.y+O,X.z+A*U])},E=Math.max(1.15,i*3.2),P=M,S=this.hub+r+.5,C=(z,U=1)=>this.at(z).r+r*U;b(S-.1,-P*.05,C(S)),S+=Math.max(.35,i),b(S,0,C(S)),S+=i*.9;let L=.95+i*.9;for(let z=0;z<2;z++){let U=C(S);b(S,P*U*.8,U*.55),b(S,P*U,-.15);for(let O=0;O<=10;O++){let X=O/10*Math.PI;b(S+E/2-Math.cos(X)*E/2,P*(U+.02),-L-Math.sin(X)*E*.5+E*.35)}S+=E,b(S,P*C(S),-.15),b(S,P*C(S)*.8,C(S)*.55),b(S,0,C(S)),P=-P}let T=C(S),I=1+i*.5;return b(S,P*T*.8,T*.55),b(S,P*(T+.02),-.2),b(S+.02,P*(T+.02),-I*.6),b(S+.05,P*(T+.14),-I),b(S+.1,P*(T+.5),-I-.34),b(S+.18,P*(T+1.05),-I-.46),b(S+.3,P*(T+1.55),-I-.5),this.side=P,this.settle(g,i,[0,1,0],n,60)}down(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=this.terrain,o=n*An,h=Math.atan2(e[2],e[0]),l=-9,c=h;for(let _=0;_<32;_++){let w=_/32*ut,A=9;for(let b=.6;b<5;b+=.3)A=Math.min(A,r.still(t[0]+Math.cos(w)*b,t[2]+Math.sin(w)*b));let R=Math.min(A-n,1.2)*2+Math.cos(w-h)*.9+(s==null?0:Math.cos(w-s)*.8);R>l&&(l=R,c=w)}let u=Math.cos(c),d=Math.sin(c),m=1.5+n*1.4,x=t[0]+u*m,p=t[2]+d*m,g=r.height(x,p)+o,f=t[1]-g,v=f*.9,M=m*1.5,y=[];for(let _=0;_<=1;_+=.02){let w=_*_,A=w*_,R=2*A-3*w+1,b=A-2*w+_,E=3*w-2*A,P=A-w;y.push([R*t[0]+b*e[0]*v+E*x+P*u*M,R*t[1]+b*e[1]*v+E*g,R*t[2]+b*e[2]*v+E*p+P*d*M])}for(let _=.1;_<1.6;_+=.1)y.push([x+u*_,r.height(x+u*_,p+d*_)+o,p+d*_]);return this.settle(y,n,i,null,30)}lunge(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=[],o=s[0]-t[0],h=s[1]-t[1],l=s[2]-t[2],c=Math.hypot(o,h,l)||1,u=c*.8;for(let d=0;d<=1.001;d+=.05){let m=d*d,x=m*d,p=x-2*m+d,g=3*m-2*x,f=x-m;r.push([t[0]+g*o+p*e[0]*u+f*o/c*u,t[1]+g*h+p*e[1]*u+f*h/c*u*.6,t[2]+g*l+p*e[2]*u+f*l/c*u])}return this.settle(r,n,i,null,8,2)}};function yf(a,t){let e=[...a.trees,...a.solids],i=[],n=[];for(let s of a.trees){if(Math.hypot(s.x,s.z)>Ue-12||s.r>1.3||_e(s.x,s.z)<7||Gi(s.x,s.z)<2.5)continue;let r=9;for(let l of e){let c=Math.hypot(l.x-s.x,l.z-s.z);c>.01&&(r=Math.min(r,c-l.r-s.r*1.4))}if(r<1.9)continue;let o=0,h=-9;for(let l=0;l<48;l++){let c=l/48*ut,u=9;for(let d=1.5;d<=8.5;d+=.4)for(let m of e)Math.hypot(m.x-s.x,m.z-s.z)>.01&&(u=Math.min(u,Math.hypot(m.x-s.x-Math.cos(c)*d,m.z-s.z-Math.sin(c)*d)-m.r));u>h&&(h=u,o=c)}h<1.7||n.push({o:s,way:o,d:Math.hypot(s.x+9,s.z-5)-Math.min(h,3)*2})}n.sort((s,r)=>s.d-r.d);for(let s of n)i.length<3&&i.every(r=>Math.hypot(r.x-s.o.x,r.z-s.o.z)>17)&&i.push(new Fc(a,s.o,t[s.o.kind],s.way));return i}var Mf=a=>Ss(a.spine.map(t=>({...t})),12,.5,.035);async function wf(a,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new Zr,r=0,o=i.length+n.length+2,h=x=>(t(++r/o),x),l=[...i,...n].map(x=>s.loadAsync(`${a}${x}.webp`).then(p=>{/^(fern|rock|log|stump)_/.test(x)&&(p.flipY=!1),p.wrapS=p.wrapT=Hi,p.anisotropy=4,i.includes(x)&&(p.colorSpace=Ge),e[x]=h(p)})),c=(x,p)=>fetch(a+x).then(g=>{if(!g.ok)throw new Error(`${x}: ${g.status}`);return g[p]()}).then(h),[u,d]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...l]),m={};for(let[x,p]of Object.entries(u)){let g=new Ht,f=new Int16Array(d,p.p,p.n*3),v=new Float32Array(p.n*3);for(let M=0;M<v.length;M++)v[M]=f[M]/32767*p.size;g.setAttribute("position",new ie(v,3)),g.setAttribute("normal",new ie(Float32Array.from(new Int8Array(d,p.q,p.n*3),M=>M/127),3)),g.setAttribute("uv",new ie(new Uint16Array(d,p.u,p.n*2),2,!0)),g.setIndex(new ie(new Uint16Array(d,p.i,p.tris*3),1)),g.userData=p,m[x]=g}return{tex:e,props:m}}var Nc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,r=0,o=0,h=1){if(this.open&&Ic(t,i)<0)return;let l=new Xt,c=new xi().setFromAxisAngle(new V(Math.cos(o),0,Math.sin(o)),r);c.multiply(new xi().setFromAxisAngle(new V(0,1,0),s)),l.compose(new V(t,e,i),c,new V(n,n*h,n)),this.items.push({x:t,z:i,m:l})}build(t){if(!this.items.length)return this;let e=this.mesh=new Qe(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let r=(this.reach*i)**2,o=0,h=this.mesh.instanceMatrix.array;for(let l=0;l<this.items.length;l++){let c=this.items[l];if((c.x-t)**2+(c.z-e)**2>r||n<1&&!this.keep&&l*.618034%1>n)continue;let u=c.x-s.x,d=c.z-s.z,m=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-m||u*s.rx+d*s.rz<-m||u*s.fx+d*s.fz<-m||c.m.toArray(h,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function Rh(a,t,e,{length:i,width:n,rise:s,droop:r,stem:o}){let h=[],l=[],c=[],u=a%2,d=a<2?1:0,m=5;for(let p=0;p<t;p++){let g=p*2.39996+e.range(-.3,.3),f=p/t,v=s*(1.15-f*.55)*e.range(.8,1.15),M=i*e.range(.72,1.1),y=n*M,_=o*(.45+f*.8),w=Math.cos(g),A=Math.sin(g),R=e.range(-.35,.35),b=h.length/3,E=.02,P=0,S=1.35-f*.3;for(let L=0;L<5;L++)E+=Math.cos(S)*_/5,P+=Math.sin(S)*v/4,S-=.1;for(let[L,T]of[[0,.035],[1,.022]])for(let I of[-1,1]){let z=E*L,U=P*L*(1+.25*Math.sin(L*3));h.push(w*z-A*I*T,U,A*z+w*I*T),l.push((u+.5+I*.008)/2,(d+.12+L*.05)/2)}c.push(b,b+1,b+2,b+1,b+3,b+2);let C=h.length/3;S=.5-f*.5;for(let L=0;L<=m;L++){let T=L/m;for(let I=-1;I<=1;I++){let z=I*y/2,U=Math.abs(I)*y*.13+I*R*y*.3+(I?Math.sin(T*9+p)*y*.03:0);h.push(w*E-A*z,P+U,A*E+w*z),l.push((u+.5+I*.49)/2,(d+.008+T*.984)/2)}E+=Math.cos(S)*M/m,P+=Math.sin(S)*M/m,S-=r/m*(1+T)}for(let L=0;L<m;L++)for(let T=0;T<2;T++){let I=C+L*3+T;c.push(I,I+3,I+1,I+1,I+3,I+4)}}let x=new Ht;return x.setAttribute("position",new Tt(h,3)),x.setAttribute("uv",new Tt(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function kc(a){let t=ze(a),e=4+Math.floor(t()*3),i=t()*ut,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],r=[],o=[],h=[];s.forEach((c,u)=>{let d=Math.exp(-Math.max(0,c)/1.5),m=zt(c*.12,a)*1.1*N(1,14,c),x=zt(c*.12,a+40)*1.1*N(1,14,c);for(let p=0;p<=n;p++){let g=p/n*ut,f=Math.pow(.5+.5*Math.cos(g*e+i+Math.sin(g)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+zt(Math.cos(g)*1.6+a,Math.sin(g)*1.6+c*.35)*.13)+d*(.12+f*.75);if(r.push(Math.cos(g)*v+m,c,Math.sin(g)*v+x),o.push(p/n*3,c/2.4),u<s.length-1&&p<n){let M=u*(n+1)+p;h.push(M,M+n+1,M+1,M+1,M+n+1,M+n+2)}}});let l=new Ht;return l.setAttribute("position",new Tt(r,3)),l.setAttribute("uv",new Tt(o,2)),l.setIndex(h),l.computeVertexNormals(),l}function _f(a,t,e,i){let n=ze(i),s=[];for(let r=0;r<a;r++){let o=n()*ut,h=new Ze(t,t,1,2),l=h.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,-Math.abs(l.getY(c))*.25);h.translate(0,t*.45,0),h.rotateX(n.range(.9,1.75)),h.rotateY(o+Math.PI/2),h.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(h)}return Tn(s)}var Mr=34;function V1(a){let t=ze(3),e=[],i=[],n=[],s=[];for(let d=0;d<7;d++){let m=d/7*ut+t()*.8,x=t()*.13,p=t.range(.6,1.1),g=t.range(.022,.038),f=t.range(.2,.62),v=Math.cos(m),M=Math.sin(m),y=e.length/3;for(let _=0;_<=3;_++)for(let w of _<3?[-1,1]:[0]){let A=_/3,R=x+f*A*A*p,b=g*(1-A*.55)*w;e.push(v*R-M*b,p*A*(1-f*A*.25),M*R+v*b),i.push(d/7,A),n.push(v*.5,.85,M*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let r=new gs;r.setAttribute("position",new Tt(e,3)),r.setAttribute("normal",new Tt(n,3)),r.setAttribute("uv",new Tt(i,2)),r.setIndex(s);let o=7200,h=new Float32Array(o*4);for(let d=0;d<o;d++)h[d*4]=d*.7548776662%1*Mr,h[d*4+1]=d*.569840291%1*Mr,h[d*4+2]=t()*ut,h[d*4+3]=t.range(.55,1.15);r.setAttribute("aSeed",new ci(h,4)),r.instanceCount=o;let l={value:new ne},c=ce(new on({side:de}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:l},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${Mr}.) - ${Mr/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${Mr/2}., ${Mr/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(r,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:l,max:o},u}var Ch=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=ze(21),r=e,o=(S,C)=>r.groundHeight(S,C),h=(...S)=>{let C=new Nc(...S);return this.sets.push(C),C},l=(S,C,L)=>r.trees.every(T=>Math.hypot(T.x-S,T.z-C)>T.r+L)&&r.rocks.every(T=>Math.hypot(T.x-S,T.z-C)>T.r*.8+L*.4),c=ce(new he({map:i.fern_d,normalMap:i.fern_n,side:de,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(S=>h(n[`fern${S}`],c,33));for(let S of u)S.open=!0;let d=ce(new he({map:i.leaves_d,normalMap:i.leaves_n,side:de,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[Rh(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),Rh(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),Rh(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),Rh(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(S=>h(S,d,34));for(let S of x)S.open=!0;for(let S of r.cover){for(let C=0;C<17;C++){let L=C*2.4,T=Math.sqrt(C/17)*S.r,I=S.x+Math.cos(L)*T,z=S.z+Math.sin(L)*T;u[C%2].add(I,o(I,z)-.05,z,s.range(4,5.6),s()*ut,s()*.12,s()*ut,1.35)}for(let C=0;C<4;C++){let L=s()*ut,T=S.x+Math.cos(L)*S.r*.9,I=S.z+Math.sin(L)*S.r*.9;x[3].add(T,o(T,I)-.04,I,s.range(.9,1.25),s()*ut)}}for(let S=0;S<2600;S++){let C=s()*ut,L=S<620,T=Math.sqrt(s())*(Ue+11),I=1.7+Math.pow(s(),1.4)*9,z=Math.cos(C)*T,U=Math.sin(C)*T;if(L){let ht=s()*4|0,dt=s.range(-1,1);z=ht<2?dt*(me.x+4):(ht===2?1:-1)*(me.x+I),U=ht<2?(ht?1:-1)*(me.z+I):dt*(me.z+4)}let O=Ti(z,U),X=jn(z*.1+11,U*.1,2);if(O<1.5||Es(z,U)<.35||!l(z,U,.35)||!L&&X<.02&&s()>.1)continue;let Z=s(),et=O<3?.62:1;if(Z<.42)u[s()*4|0].add(z,o(z,U)-.04,U,s.range(1.9,4)*et,s()*ut,s()*.2,s()*ut);else{let ht=Z<.62?0:Z<.74?1:Z<.9?2:3;x[ht].add(z,o(z,U)-.04,U,s.range(.6,1.2)*et,s()*ut,s()*.15,s()*ut)}}for(let S=0;S<90;S++){let C=s.range(-me.x,me.x),L=s.range(-me.z,me.z);Ti(C,L)>-.8||Es(C,L)<.3||(S%3?u[2+S%2].add(C,o(C,L)-.03,L,s.range(.7,1.35),s()*ut,0,0,.8):x[2].add(C,o(C,L)-.02,L,s.range(.22,.4),s()*ut))}let p=ce(new on({map:i.litter,side:de,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b, e = b * (1. - smoothstep(.3, .7, t.b)); vec3 m = vec3(d.x * b * .22, e * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); m.y -= max(0., r.y - .012) * smoothstep(.02, .24, t.b); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:p,shapes:[]};for(let S=0;S<4;S++){let C=new Ze(1,1,3,3),L=C.attributes.position,T=C.attributes.uv;C.rotateX(-Math.PI/2);for(let z=0;z<L.count;z++){let U=L.getX(z),O=L.getZ(z);L.setY(z,(U*U*1.1+O*O*.5)*(S%2?.75:.35)+.02),T.setXY(z,(T.getX(z)+S%2)/2,(T.getY(z)+(S>>1))/2)}C.computeVertexNormals(),this.litter.shapes.push(C);let I=h(C,p,24,!1);for(let z=0;z<1e3;z++){let U=z<200,O=U?s.range(-me.x-2,me.x+2):s.range(-Ue,Ue),X=U?s.range(-me.z-2,me.z+2):s.range(-Ue,Ue);Es(O,X)<.3||I.add(O,r.height(O,X)+.015,X,s.range(.24,.6),s()*ut,s()*.3,s()*ut)}}let g=ce(new he({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".02","1.6")}),f=[0,1,2,3,4].map(S=>h(n[`rock${S}`],g,44));for(let S of r.rocks){let C=n[`rock${S.kind}`].userData,L=S.r/((C.hi[0]-C.lo[0]+C.hi[2]-C.lo[2])/4);f[S.kind].add(S.x,o(S.x,S.z)-C.lo[1]*L*.55-(S.r<.6?S.r*.45:0),S.z,L,S.turn),f[S.kind].items.at(-1).low=S.low}let v=S=>ce(new he({map:i[`${S}_d`],normalMap:i[`${S}_n`],roughness:.9}),{tag:S,cut:!0,uniforms:Ts(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".1")}),M=h(n.log,v("log"),46),y=h(n.stump,v("stump"),46);for(let S of r.logs){let C=(S.stump?n.stump:n.log).userData,L=S.stump?2.6/Math.max(C.hi[0]-C.lo[0],.1):S.scale;(S.stump?y:M).add(S.x,o(S.x,S.z)-C.lo[1]*L-.12,S.z,L,S.turn)}let _=xr(i),w=[kc(4),kc(9),kc(15)],A=w.map(S=>h(S,_,60));r.perches=yf(r,w);let R=ce(new he({map:i.leafbranch,side:de,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),b=h(_f(34,5.4,9,8),R,60,!1),E=h(_f(5,2.6,1.6,31),R,44);for(let S of r.trees)if(A[S.kind].add(S.x,o(S.x,S.z),S.z,S.r,S.turn,0,0,S.tall/Math.max(.8,S.r*.8)),A[S.kind].keep=!0,b.add(S.x,17+s()*3,S.z,s.range(.9,1.3),s()*ut),s()<.5){let C=[S.x+s.range(-.4,.4),s.range(2.5,6),S.z+s.range(-.4,.4),s.range(.7,1.1),s()*ut];r.perches.some(L=>L.o===S)||E.add(...C)}r.solidify([M,y,...f,...A].flatMap(S=>S.items.map(C=>({geometry:S.geometry,matrix:C.m,low:C.low}))));for(let S of r.perches){let C=new Qt(Mf(S),xr(i,".2",!0,"vine"));C.castShadow=C.receiveShadow=!0,t.add(C);let L=S.at(8),T=S.at(7.3);E.add(L.x,L.y-.1,L.z,.62,S.a),E.add(T.x,T.y+.1,T.z,.42,S.a+2),E.keep=!0}this.crown=b,[M,y,b,...f].forEach(S=>{S.keep=!0});let P=[];if(r.trees.forEach((S,C)=>{let L=r.trees[C+1];if(!L||C>46)return;let T=Math.hypot(S.x-L.x,S.z-L.z);if(T>24||T<4)return;let I=[],z=s.range(8,13),U=s.range(8,13),O=s.range(2,4.4);if(!(Ti((S.x+L.x)/2,(S.z+L.z)/2)<0)){for(let X=0;X<=22;X++){let Z=X/22;I.push({x:S.x+(L.x-S.x)*Z+zt(Z*5,C)*.5,z:S.z+(L.z-S.z)*Z+zt(Z*5,C+9)*.5,y:z+(U-z)*Z-Math.sin(Z*Math.PI)*O,r:.1+.05*zt(Z*6,C)})}P.push(Ss(I,5,.8))}}),P.length){let S=new Qt(Tn(P),xr(i,".2",!0,"vine"));S.castShadow=!0,t.add(S)}this.grass=V1(i),t.add(this.grass),this.sets.forEach(S=>S.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let r=n.matrixWorld.elements,o=Math.hypot(r[8],r[10]),h=Math.tan(n.fov*Math.PI/360),l=o<.6,c=Math.atan(h*n.aspect*(1+h*1.2)),u=Math.atan2(-r[8],-r[10]);if(!s&&Math.hypot(r[12]-this.cx,r[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(Wt(u-this.yaw))<.1&&l===this.steep)return;this.x=t,this.z=e,this.cx=r[12],this.cz=r[14],this.yaw=u,this.steep=l;let d=y=>[Math.sin(y),Math.cos(y)],[m,x]=l?[0,0]:d(u+Math.PI/2-c),[p,g]=l?[0,0]:d(u-Math.PI/2+c),[f,v]=l?[0,0]:d(u),M={x:r[12],z:r[14],lx:m,lz:x,rx:p,rz:g,fx:f,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,M)}};var wi=a=>new Zt(a),ua={clear:{sun:wi(16770996),power:5.4,dir:[-.42,1,.34],sky:wi(12179124),earth:wi(4867110),fill:2.3,env:.62,haze:wi(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:wi(14477542),power:2.5,dir:[-.3,1,.3],sky:wi(11979720),earth:wi(4014128),fill:3.2,env:.95,haze:wi(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:wi(16756848),power:5.2,dir:[.86,1,.5],sky:wi(10726344),earth:wi(4865072),fill:2.15,env:.5,haze:wi(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:wi(16767396),power:4.3,dir:[-.74,1,-.3],sky:wi(12833743),earth:wi(4670768),fill:2.35,env:.6,haze:wi(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},$n=["clear","rain","dusk","mist"],G1=62,W1=26,Bc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${En}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function bf(a,t){let e=new gs,i=ze(t),n=new Float32Array(a*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<a;s++)n[s*4+3]=(s+.5)/a;return e.setAttribute("position",new Tt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new ci(n,4)),e}var Ih=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...ua.clear,dir:[...ua.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=ua.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:te.uTime,uHeight:te.uHeight,uRain:te.uRain,uSoak:te.uSoak,uAt:{value:new V},uBox:{value:26},uTint:{value:new Zt(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Qt(bf(1500,31),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:de,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${Bc}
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
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let r=46,o=ze(77),h=new Float32Array(r*3).map(()=>o()),l=new Ht;l.setAttribute("position",new ie(h,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new Zi(l,new Ce({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:Ji,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${Bc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return $n[this.i]}open(t){this.i=(t%$n.length+$n.length)%$n.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=ua[$n[t]],s=ua[$n[e]],r=this.now;for(let o in n){let h=n[o];if(h.isColor)r[o].lerpColors(h,s[o],i);else if(o==="dir")for(let l=0;l<3;l++)r.dir[l]=W(h[l],s.dir[l],i);else r[o]=W(h,s[o],i)}r.rain=n.rain?1-N(0,.55,i)*(1-s.rain):s.rain*N(.35,1,i)}update(t,e,i){this.t+=t;let n=Q((this.t-G1)/W1);this.blend(this.i,(this.i+1)%$n.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%$n.length,this.t=0),this.wet=this.now.rain>this.wet?bt(this.wet,this.now.rain,.22,t):bt(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=te;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),la.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=N(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var Zn=(a,t,e,i=e)=>(n,s,r)=>{let o=t[0]-a[0],h=t[1]-a[1],l=t[2]-a[2],c=Q(((n-a[0])*o+(s-a[1])*h+(r-a[2])*l)/(o*o+h*h+l*l));return Math.hypot(n-a[0]-o*c,s-a[1]-h*c,r-a[2]-l*c)-W(e,i,c)},Fe=(a,t,e=0)=>(i,n,s)=>{n-=a[1],s-=a[2];let r=Math.cos(e),o=Math.sin(e),h=r*n-o*s,l=o*n+r*s;i-=a[0];let c=Math.hypot(i/t[0],h/t[1],l/t[2]),u=Math.hypot(i/t[0]**2,h/t[1]**2,l/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Ee=(a,t,e)=>{let i=Q(.5+.5*(t-a)/e);return W(t,a,i)-e*i*(1-i)},en=a=>[a(1),a(-1)],ki=(a,t,e)=>[W(a[0],t[0],e),W(a[1],t[1],e),W(a[2],t[2],e)];function Lh(...a){let t=qc(...a),e;do e=t.next();while(!e.done);return e.value}function*qc(a,t,e,i,n){let s=e.map((p,g)=>Math.ceil((i[g]-p)/n)+1),r=(p,g,f)=>(f*s[1]+g)*s[0]+p,o=new Float32Array(s[0]*s[1]*s[2]);for(let p=0;p<s[2];p++){yield;for(let g=0;g<s[1];g++)for(let f=0;f<s[0];f++)o[r(f,g,p)]=a(e[0]+f*n,e[1]+g*n,e[2]+p*n)}let h=new Int32Array(o.length).fill(-1),l=[],c=[],u=[],d=[];for(let p=0;p<s[2]-1;p++)for(let g=0;g<s[1]-1;g++)for(let f=0;f<s[0]-1;f++){!f&&!(g&7)&&(yield);let v=0,M=0,y=0,_=0,w=(S,C)=>{let L=o[r(f+S[0],g+S[1],p+S[2])],T=o[r(f+C[0],g+C[1],p+C[2])];if(L<0==T<0)return;let I=L/(L-T);v+=W(S[0],C[0],I),M+=W(S[1],C[1],I),y+=W(S[2],C[2],I),_++};for(let S=0;S<2;S++)for(let C=0;C<2;C++)w([0,S,C],[1,S,C]),w([S,0,C],[S,1,C]),w([S,C,0],[S,C,1]);if(!_)continue;let A=e[0]+(f+v/_)*n,R=e[1]+(g+M/_)*n,b=e[2]+(p+y/_)*n,E=n*.6;h[r(f,g,p)]=l.length/3,l.push(A,R,b),c.push(...t(A,R,b));let P=new V(a(A+E,R,b)-a(A-E,R,b),a(A,R+E,b)-a(A,R-E,b),a(A,R,b+E)-a(A,R,b-E)).normalize();u.push(P.x,P.y,P.z)}let m=(p,g,f,v,M)=>{p<0||g<0||f<0||v<0||(M?d.push(p,f,g,p,v,f):d.push(p,g,f,p,f,v))};for(let p=1;p<s[2]-1;p++)for(let g=1;g<s[1]-1;g++)for(let f=1;f<s[0]-1;f++){let v=o[r(f,g,p)]<0;v!==o[r(f+1,g,p)]<0&&m(h[r(f,g-1,p-1)],h[r(f,g,p-1)],h[r(f,g,p)],h[r(f,g-1,p)],!v),v!==o[r(f,g+1,p)]<0&&m(h[r(f-1,g,p-1)],h[r(f-1,g,p)],h[r(f,g,p)],h[r(f,g,p-1)],!v),v!==o[r(f,g,p+1)]<0&&m(h[r(f-1,g-1,p)],h[r(f,g-1,p)],h[r(f,g,p)],h[r(f-1,g,p)],!v)}let x=new Ht;return x.setAttribute("position",new Tt(l,3)),x.setAttribute("normal",new Tt(u,3)),x.setAttribute("color",new Tt(c,3)),x.setIndex(d),x}var br=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:r,layers:o=0}={}){let h=t.attributes.position,l=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:h.count},(d,m)=>m);for(let d of[].concat(e))for(let m=0;m<=o;m++){let x=this.p.length/3,p=o?m/o:0;for(let v=0;v<h.count;v++){let M=h.getX(v),y=h.getY(v),_=h.getZ(v),w=l.getX(v),A=l.getY(v),R=l.getZ(v),b=r&&m?r(M,y,_)*p:0;this.p.push(M+w*b,y+(A-.25*p)*b,_+(R-.9*p)*b),this.n.push(w,A,R),this.c.push(...n?n(M,y,_,w,A,R):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,p);let E=s?.(M,y,_);E?(this.b.push(E[0],E[1],0,0),this.w.push(1-E[2],E[2],0,0)):(this.b.push(d,0,0,0),this.w.push(1,0,0,0))}let g=m?m%(o>6?3:2)?2:1:0,f=this.i[g];if(m&&r)for(let v=0;v<u.length;v+=3)r(h.getX(u[v]),h.getY(u[v]),h.getZ(u[v]))>.002&&f.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)f.push(x+v)}return this}done(){let t=new Ht,e=(r,o)=>new Tt(r,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new ds(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(r=>r.length);return t.userData.coats=[i,i+n,i+n+s],t}};function bi(a,t,e=1,i=9){let n=[],s=[],r=[],o=i>8?10:4,h=m=>{let x=Q(m)*(t.length-1),p=Math.min(t.length-2,x|0),g=x-p;return W(t[p],t[p+1],g*g*(3-2*g))},l=(m,x,p)=>{for(let g=0;g<=i;g++){let f=g/i*ut;n.push(Math.cos(f)*x,Math.sin(f)*x*e,m),s.push(Math.cos(f),Math.sin(f)/e,p)}};for(let m of[1,.7,.35])l(-t[0]*m*.95,t[0]*Math.sqrt(1-(m*.98)**2),-m*1.6);for(let m=0;m<=o;m++)l(a*m/o,h(m/o),(h(m/o-.05)-h(m/o+.05))/(a*.1));let c=t[t.length-1];for(let m of[.35,.7,1])l(a+c*m*.95,c*Math.sqrt(1-(m*.98)**2),m*1.6);let u=o+7;for(let m=0;m<u-1;m++)for(let x=0;x<i;x++){let p=m*(i+1)+x,g=p+i+1;r.push(p,p+1,g,p+1,g+1,g)}let d=new Ht;return d.setAttribute("position",new Tt(n,3)),d.setAttribute("normal",new Tt(s,3)),d.setIndex(r),d.normalizeNormals(),d}function Sr(a,t,e,i){let n=[];for(let[s,r,o=0]of a){let h=bi(r,[t*1.15,t,t*.8,t*i],.8,6);h.rotateX(.05),h.rotateY(s),h.translate(Math.sin(s)*o,0,o),n.push(h)}if(e){let s=[],r=[],o=[];for(let l=0;l<a.length-1;l++){let[c,u]=a[l],[d,m]=a[l+1],x=s.length/3,p=(c+d)/2,g=Math.min(u,m)*e*.82;for(let f of[.002,-.002])for(let[v,M]of[[0,0],[c,u*e],[p,g],[d,m*e]])s.push(Math.sin(v)*M,f,Math.cos(v)*M),r.push(0,Math.sign(f),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let h=new Ht;h.setAttribute("position",new Tt(s,3)),h.setAttribute("normal",new Tt(r,3)),h.setIndex(o),n.push(h)}return n}function Uh(a,t,e,i,n){let s=new Ki(a,18,14),r=s.attributes.normal,o=new Float32Array(r.count*3);for(let h=0;h<r.count;h++)o[h*3]=r.getX(h)*e*.5+.5,o[h*3+1]=r.getY(h)*.5+.5,o[h*3+2]=r.getZ(h)*.5+.5;return s.setAttribute("color",new ie(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var Tf=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,da={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:Tf},Af=.275,Rf=.28,Cf=.145,If=.115,Pf=.13;function q1(){let a=new br,t=Fe([0,-.004,.05],[.118,.092,.165],-.05),e=Fe([0,-.008,.22],[.142,.1,.155]),i=Fe([0,.018,.345],[.132,.07,.135],.1),n=Fe([0,.012,.438],[.078,.046,.066],.16),s=Fe([0,-.022,.36],[.118,.046,.125]),r=en(M=>Fe([M*.086,.068,.342],[.0505,.0465,.053])),o=en(M=>Fe([M*.07,-.005,-.03],[.062,.06,.085])),h=(M,y,_)=>{let w=Ee(t(M,y,_),e(M,y,_),.09);w=Ee(w,i(M,y,_),.06),w=Ee(w,n(M,y,_),.05),w=Ee(w,s(M,y,_),.035);for(let R of r)w=Ee(w,R(M,y,_),.022);for(let R of o)w=Ee(w,R(M,y,_),.04);let A=Math.abs(M);return w-=.0055*Math.exp(-(((A-.098-.02*Math.sin(_*9))/.011)**2))*N(.02,.05,y)*N(-.06,0,_)*N(.3,.26,_),w+=.006*Math.exp(-(((y+.006-.02*N(.42,.27,_))/.006)**2))*N(.24,.29,_),w-=.004*Math.exp(-(((Math.hypot(A-.132,y-.016,_-.262)-.02)/.006)**2)),w+zt(M*34,_*34+y*20)*.0016},l=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],d=[.62,.52,.32],m=[.36,.1,.016],x=(M,y,_)=>{let w=Math.abs(M),A=zt(M*30+7,_*30+y*22),R=.098+.02*Math.sin(_*9),b=ki(l,c,Q(.35+A*.45+zt(M*9,_*9)*.4));b=ki(b,m,N(R-.004,R+.018,w)*N(.3,.26,_)*N(.085,.06,y)),b=ki(b,[.72,.4,.09],Math.exp(-(((w-R)/.01)**2))*N(.02,.045,y)*N(-.06,0,_)*N(.3,.27,_));let E=N(0,-.045,y+A*.012);b=ki(b,d,E),b=ki(b,[.3,.16,.06],E*N(.25,.5,zt(M*26,_*26))*.5);let P=-.006+.02*N(.42,.27,_),S=Math.exp(-(((y-P-.036+.05*N(.32,.2,_))/.02)**2))*N(.17,.21,_)*N(.47,.44,_)*N(.06,.085,w+N(.38,.45,_)*.05);return b=ki(b,u,S*.92),b=ki(b,[.74,.6,.33],Math.exp(-(((y-P-.011)/.008)**2))*N(.2,.25,_)),b=ki(b,u,Math.exp(-(((y-P)/.0045)**2))*N(.25,.3,_)),Math.hypot(w-.132,y-.016,_-.262)<.019&&(b=[.33,.13,.035]),Math.hypot(w-.03,y-.042,_-.478)<.009&&(b=[.015,.006,.003]),b};a.add(Lh(h,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(M,y,_)=>{let w=N(0,-.05,y)*N(.16,.25,_)*N(.46,.38,_)*N(.13,.06,Math.abs(M));return w>.01?[0,1,w]:null}}),en(M=>a.add(Uh(.0405,[.0985,.0735,.354],M,1.02,.22),2,1));let p=(M,y,_,w,A)=>ki(ki(l,c,.5+.5*zt(_*30,M*40)),d,N(-.1,-.75,A)),g=()=>[.6,.3,.07],f=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];a.add(bi(Af,[.056,.072,.066,.034],.9,12),[3,10],2,{color:p}),a.add(bi(Rf,[.032,.05,.043,.021],.92,11),[4,11],2,{color:p}),a.add(bi(Cf,[.021,.0185,.017],.85),[5,12],2,{color:p});for(let M of Sr(f,.0082,.74,1.15))a.add(M,[6,13],3,{color:g});a.add(bi(If,[.036,.038,.025],1,10),[7,14],2,{color:p}),a.add(bi(Pf,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:p});for(let M of Sr(v,.0085,0,1.3))a.add(M,[9,16],3,{color:g});return a.done()}var X1=()=>ce(new he({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...da,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),Hc=.115,Vc=.125,Gc=.085,Wc=.1,Sf={chest:[0,.185,-.02],head:[0,.2,.2]};function Y1(){let a=new br,t=Fe([0,.185,-.19],[.128,.137,.205],.05),e=Fe([0,.172,.06],[.1,.108,.19],-.05),i=Zn([0,.185,.12],[0,.2,.26],.085,.07),n=Fe([0,.206,.285],[.073,.07,.11],.12),s=Zn([0,.194,.33],[0,.172,.452],.05,.0225),r=en(f=>Fe([f*.034,.172,.345],[.036,.034,.06])),o=en(f=>Fe([f*.045,.232,.305],[.024,.02,.035])),h=Fe([0,.215,-.09],[.095,.098,.2]),l=(f,v,M)=>{let y=Ee(t(f,v,M),e(f,v,M),.1);y=Ee(y,h(f,v,M),.06),y=Ee(y,i(f,v,M),.05),y=Ee(y,n(f,v,M),.04),y=Ee(y,s(f,v,M),.035);for(let _ of r)y=Ee(y,_(f,v,M),.02);for(let _ of o)y=Ee(y,_(f,v,M),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*N(.36,.4,M),y+zt(f*30,M*24+v*26)*.0022},c=(f,v,M,y)=>{let _=zt(f*34,M*22+v*30),w=N(.08,0,Math.abs(f))*N(.24,.3,v);return ki(ki([.27,.148,.068],[.12,.06,.027],Q(w*.75+.22+_*.3)),[.52,.42,.3],y)},u=(f,v,M)=>M>.462&&v>.158?[.85,.34,.29]:M>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(f)-.052,v-.222,M-.33)<.021?[.03,.014,.008]:c(f,v,M,Math.max(N(.13,.075,v),N(.17,.15,v)*N(.28,.34,M))),d=(f,v,M)=>M>.452?0:W(.031,.0075,N(.13,.37,M))*(1-.3*N(.12,.07,v))*(Math.hypot(Math.abs(f)-.054,v-.222,M-.332)<.025?0:1),m=(f,v,M)=>M<.1?[0,1,N(-.14,.06,M)]:[1,2,N(.12,.25,M)];a.add(Lh(l,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:m,fur:d,layers:9}),en(f=>a.add(Uh(.0225,[.0545,.224,.332],f,1.15,.2),2,1)),en(f=>{let v=[],M=[],y=[],_=[];for(let b of[1,-1]){let E=v.length/3;for(let P=0;P<=8;P++)for(let S=0;S<14;S++){let C=P/8,L=S/14*ut,T=Math.cos(L)*C*.043,I=Math.sin(L)*C*.053+.042,z=.03*C*C*(1+.3*Math.cos(L));if(v.push(T,I,z+b*.0015),M.push(-Math.cos(L)*C*.9*b,-Math.sin(L)*C*.9*b,b),_.push(...ki([.4,.165,.125],[.17,.082,.05],(b<0?.75:0)+.25*N(.75,1,C))),P<8){let U=E+P*14+S,O=E+P*14+(S+1)%14;b>0?y.push(U,U+14,O,O,U+14,O+14):y.push(U,O,U+14,O,O+14,U+14)}}}let R=new Ht;R.setAttribute("position",new Tt(v,3)),R.setAttribute("normal",new Tt(M,3)),R.setAttribute("color",new Tt(_,3)),R.setIndex(y),R.normalizeNormals(),R.rotateX(-.32),R.rotateZ(-f*.42),R.rotateY(f*.72),R.translate(f*.046,.245,.232),a.add(R,3,2)}),en(f=>{for(let v=0;v<9;v++){let M=v%3,y=.1+.05*(v*7%5)/4,_=.55+v%4*.24,w=(M-1)*.3,A=[],R=[],b=[];for(let P=0;P<=6;P++){let S=P/6,C=y*S,L=f*(.022+Math.sin(_)*C),T=.176+M*.008+Math.sin(w)*C-S*S*.022,I=.43-M*.008-v*.002+Math.cos(_)*C*.5-S*S*.03,z=W(.0014,4e-4,S);if(A.push(L,T+z,I,L,T-z,I),R.push(0,1,0,0,1,0),P<6){let U=P*2;b.push(U,U+1,U+2,U+1,U+3,U+2,U,U+2,U+1,U+1,U+2,U+3)}}let E=new Ht;E.setAttribute("position",new Tt(A,3)),E.setAttribute("normal",new Tt(R,3)),E.setIndex(b),a.add(E,2,3,{color:()=>[.5,.44,.36]})}});let x=(f,v,M,y,_)=>c(f+.3,.19,M,N(-.1,-.8,_)*.6),p=(f,v)=>(M,y,_)=>v*N(f*1.12,f*.55,_),g=()=>[.47,.215,.165];a.add(bi(Hc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:p(Hc*1.4,.022),layers:6}),a.add(bi(Vc,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:p(Vc,.011),layers:4}),a.add(bi(Gc,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:p(Gc*1.4,.016),layers:5}),a.add(bi(Wc,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:p(Wc,.009),layers:4}),a.add(bi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:g});for(let f of Sr([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))f.translate(0,-.001,.066),a.add(f,[6,12],2,{color:g});a.add(bi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:g});for(let f of Sr([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))f.translate(0,-.001,.02),a.add(f,[9,15],2,{color:g});return a.done()}var j1=()=>ce(new he({vertexColors:!0,roughness:.8}),{tag:"rat",...da,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),$1=()=>ce(new he({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:Tf.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),Oc={},Rs=()=>new V,Wi=Rs(),wr=Rs(),As=Rs(),zf=new V(0,1,0),tn=Rs(),Df=Rs(),Z1=a=>Oc[a]||(Oc[a]=a==="frog"?{g:q1(),m:X1(),bones:17}:{g:Y1(),m:j1(),bones:16,tail:$1()}),Ph=class{constructor(t){let e=this.kit=Z1(t);this.root=new Ae,this.bones=Array.from({length:e.bones},()=>{let r=new Hn;return r.matrixAutoUpdate=!1,this.root.add(r),r});let i=this.mesh=new fs(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new li(new V(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=r=>e.g.setDrawRange(0,n[r]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(r,o,h)=>{let l=i.matrixWorld.elements,c=Math.hypot(h.position.x-l[12],h.position.y-l[13],h.position.z-l[14])*Math.tan((h.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new ps(this.bones,this.bones.map(()=>new Xt)),i.bind(this.skeleton,new Xt)}lay(t,e,i,n=zf){As.subVectors(i,e).normalize(),Wi.crossVectors(n,As),Wi.lengthSq()<1e-6&&Wi.set(1,0,0),Wi.normalize(),wr.crossVectors(As,Wi),this.bones[t].matrix.makeBasis(Wi,wr,As).setPosition(e)}reach(t,e,i,n,s,r,o=Df){tn.subVectors(i,e);let h=tn.length(),l=(n+s)*.995;h>l&&(i.copy(e).addScaledVector(tn,l/h),h=l),tn.normalize();let c=Q((n*n+h*h-s*s)/(2*n*h),-1,1),u=Wi.copy(r).addScaledVector(tn,-r.dot(tn)).normalize();o.copy(e).addScaledVector(tn,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},Ef={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},zh=class extends Ph{constructor(){super("frog"),this.m=new Xt,this.j=Array.from({length:6},Rs)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:r=0}){let o=t==null?0:N(0,.13,t)*(1-N(.62,.97,t)),h=t==null?0:N(.42,.75,t),l=t==null?0:N(0,.15,t)*(1-N(.9,1,t)),c=W(.47-e*.2,.08,o),u=W(.122-e*.03,.16,o),d=this.m.makeRotationX(-c);d.setPosition(0,u,-.17);let[m,x,p,g,f,v]=this.j,M=new Xt().makeRotationY(s);this.bones[0].matrix.copy(d).multiply(M),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let _=y>0?3:10,w=(R,b)=>{let E=Ef.sit[R],P=Ef.out[R];return b.set(y*W(E[0],P[0],o),W(E[1],P[1],o)-(o?0:u-.122),W(E[2],P[2],o))};m.set(y*.062,-.012,0).applyMatrix4(d);let A=(R,b,E,P)=>{w(b,R),R.x+=y*.062,R.y+=W(.122,u,o),R.z-=.17,tn.subVectors(R,E).normalize(),R.copy(E).addScaledVector(tn,P)};A(x,0,m,Af),A(p,1,x,Rf),o||(p.y=Math.max(p.y,.03)),A(g,2,p,Cf),o||(g.y=.014),A(f,3,g,.2),o||(f.y=.01),this.lay(_,m,x),this.lay(_+1,x,p),this.lay(_+2,p,g),this.lay(_+3,g,f),m.set(y*.098,-.045,.225).applyMatrix4(d),x.set(y*(.168+.01*r*y),.018,.125),p.set(m.x+y*.035,m.y-.075,m.z-.17),g.set(m.x+y*.03,m.y-.13,m.z+.16),p.lerp(g,h),x.lerp(p,l),v.set(y*.75,.1,-.8),this.reach(_+4,m,x,If,Pf,v),f.copy(x),f.x+=y*.03,f.z+=.1,l&&(tn.subVectors(x,Df).normalize(),f.lerp(p.copy(x).addScaledVector(tn,.1),l)),this.lay(_+6,x,f)}}},_r=22,Rn=7,Dh=class extends Ph{constructor(){super("rat"),this.j=Array.from({length:5},Rs),this.hip=new Xt,this.chest=new Xt,this.head=new Xt,this.t=new Xt,this.e=new Pi;let t=new Ht,e=[],i=[];for(let n=0;n<_r;n++)for(let s=0;s<=Rn;s++)if(i.push(s/Rn,n/(_r-1)),n<_r-1&&s<Rn){let r=n*(Rn+1)+s,o=r+Rn+1;e.push(r,o,r+1,r+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new ie(new Float32Array(_r*(Rn+1)*3),3));t.setAttribute("aRing",new Tt(i,2)),t.setIndex(e),this.tail=new Qt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,r){return t.makeRotationFromEuler(this.e.set(n,s,r,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:r,lookY:o,sniff:h,turn:l,breath:c}){let u=Math.sin(e)*n,d=this.t.identity().clone(),m=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,d.makeTranslation(0,m-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,Sf.chest,-s*.42-u*.3+c,l*.5,0),this.about(this.head,this.chest,Sf.head,s*.72+u*.16+h+r*.4,o+l*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,p,g,f,v]=this.j,M=R=>{let b=(R/ut%1+1)%1;return b<.5?[W(.095,-.095,b*2),0,0]:[W(-.095,.095,N(0,1,b*2-1)),Math.sin((b*2-1)*Math.PI)*W(.035,.06,n),1]};for(let R of[1,-1]){let b=R>0?4:10,E=R>0?0:1,P=M(e+W(E*Math.PI,E*.5,n)),S=M(e+W((1-E)*Math.PI,2.7+E*.8,n));x.set(R*.078,.165,-.2).applyMatrix4(this.hip),p.set(R*.088,.034+P[1]*i,-.235+P[0]*i+s*.05),P[2]&&(p.y+=.02*i),v.set(R*.25,.25,1),this.reach(b,x,p,Hc,Vc,v),g.set(p.x+R*.012,.009+P[1]*i*.9,p.z+.1),P[2]&&(g.y-=P[1]*i*.5),this.lay(b+2,p,g),x.set(R*.062,.15,.115).applyMatrix4(this.chest),p.set(R*.06,.022+S[1]*i,.155+S[0]*i),f.set(R*.035,x.y-.055,x.z+.105),p.lerp(f,N(.12,.5,s)),r>.01&&(f.set(R*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+R*.5),.425).applyMatrix4(this.head),p.lerp(f,r)),v.set(R*.3,-.1,-1),this.reach(b+3,x,p,Gc,Wc,v),g.set(p.x,p.y-.015-.04*s,p.z+.05*(1-r*.6)),S[2]&&(g.y-=.035*i),this.lay(b+5,p,g)}let y=this.tail.geometry.attributes.position,_=this.tail.geometry.attributes.normal,w=p.set(0,.15,-.375).applyMatrix4(this.hip),A=(R,b)=>b.set(w.x+(Math.sin(R*5.2-t*1.3-e*.35)*.09*R-l*.5*R*R),W(w.y,.022+.05*n*Math.sin(R*6-e),N(0,.34,R)),w.z-R*.74);for(let R=0;R<_r;R++){let b=R/(_r-1),E=W(.0215,.0045,b**.8);A(b,g),A(Math.min(1,b+.03),f),A(Math.max(0,b-.03),x),As.subVectors(f,x).normalize(),Wi.crossVectors(zf,As).normalize(),wr.crossVectors(As,Wi);for(let P=0;P<=Rn;P++){let S=P/Rn*ut,C=Math.cos(S),L=Math.sin(S),T=R*(Rn+1)+P;_.setXYZ(T,Wi.x*C+wr.x*L,Wi.y*C+wr.y*L,Wi.z*C+wr.z*L),y.setXYZ(T,g.x+_.getX(T)*E,g.y+_.getY(T)*E,g.z+_.getZ(T)*E)}}y.needsUpdate=_.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var ve=1.8,ma=9,Oe=[2.24,1.18,.72,0,-.72,...Array.from({length:ma},(a,t)=>-.72-.275*(t+1))],Je=Oe.length,un=Je-1,Yc=Je,Lf=Je+12,ga=.22,Uf=.48,Ie=[0,-.075,1.2],K1=[[0,.245,-.05,.19,1.1,1.62],[0,.18,-.05,.11,1.62,2.24],[un,.24,-.22,-.04,1.1,1.5],[un,.165,-.19,-.02,1.5,2.18],[1,.3,-.26,.24,.72,1.18],[2,.42,-.3,.29,0,.72],[3,.45,-.3,.29,-.72,0]].map(([a,t,e,i,n,s])=>{let r=a===un?Ie[1]:0,o=a===un?Ie[2]:Oe[a+1];return[a,t*ve,(e-r)*ve,(i-r)*ve,(n-o)*ve,(s-o)*ve]}),J1=ve/1.12,Kn=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],Q1=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],Bf=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],Ai=(a,t,e)=>{let i=0;for(;i<a.length-2&&t>a[i+1][0];)i++;let n=a[i],s=a[i+1],r=N(n[0],s[0],t)*.5+Q((t-n[0])/(s[0]-n[0]))*.5;return e.w=W(n[1],s[1],r),e.t=W(n[2],s[2],r),e.b=W(n[3],s[3],r),e},Ff=a=>.013*Math.sin((a-1.5)*13.5)*N(1.36,1.5,a)*N(2.2,2.08,a),Of=(a,t)=>{let e=[],i=a[0][0],n=a.at(-1)[0],s=Math.ceil((n-i)/.035);for(let r=0;r<=s;r++){let o=W(i,n,r/s),h=Ai(a,o,{});t?h.t+=Ff(o):h.b+=Ff(o),e.push([o,h.w,h.t,h.b])}return e},Zc=(a,t)=>{let e={},i=a[0][0],n=a.at(-1)[0];return(s,r,o)=>{Ai(a,Q(o,i,n),e);let h=(e.t-e.b)/2,l=((Math.abs(s)/e.w)**t+(Math.abs(r-(e.t+e.b)/2)/h)**t)**(1/t),c=(l-1)*Math.min(e.w,h),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},kh=Of(Q1,0),Nh=Of(Bf,1),tv=Zc(Kn,2.25),Kc=Zc(kh,2.7),Jc=Zc(Nh,2.5),Bh=Math.cos(ga),Oh=Math.sin(ga),Qc=(a,t)=>{let e=a-Ie[1],i=t-Ie[2];return[Bh*e+Oh*i+Ie[1],-Oh*e+Bh*i+Ie[2]]},kf=(a,t)=>{let e=a-Ie[1],i=t-Ie[2];return[Bh*e-Oh*i+Ie[1],Oh*e+Bh*i+Ie[2]]},ev=Fe([.128,.172,1.455],[.07,.058,.104]),iv=Fe([.128,.168,1.26],[.052,.036,.16]),nv=Zn([.118,.176,1.53],[.07,.092,1.86],.026,.012),sv=Fe([.046,.074,2.12],[.05,.036,.062]),rv=Fe([.198,-.11,1.225],[.092,.12,.2]),av=Fe([.1,-.115,1.19],[.125,.15,.135]),ov=Fe([.31,-.07,.52],[.13,.16,.2]),hv=Fe([.245,-.05,-.6],[.15,.185,.27]);function We(a,t,e){let i=Math.abs(a),n=tv(a,t,e);if(e<1&&(e>.1?n=Ee(n,ov(i,t,e),.09):e<-.1&&e>-1.2&&(n=Ee(n,hv(i,t,e),.09)),e<.85))return n;let s=Ee(Kc(a,t,e),ev(i,t,e),.03);s=Ee(s,iv(i,t,e),.035),s=Ee(s,nv(i,t,e),.03),s=Ee(s,sv(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*N(1.18,1.23,e)*N(1.4,1.35,e)*N(.12,.17,i);let[r,o]=Qc(t,e),h=Ee(Jc(a,r,o),rv(i,r,o),.04),l=N(1.42,1.2,e);return s=Ee(Ee(s,h,.012+.05*l),av(i,t,e),.05),Ee(n,s,.09)}var ke={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},He=(a,t,e)=>[W(a[0],t[0],e),W(a[1],t[1],e),W(a[2],t[2],e)];function fa(a,t,e){let i=Math.abs(a),n=Ai(Kn,Q(e,-3.2,1.2),{}),s=zt(a*7+3,e*7+t*6),r=zt(a*19,e*19+t*15),o=He(ke.back,ke.flank,N(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),h=e<.9?N(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+zt(e*3,i*5)*1.1)+s*.35)*N(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=He(o,ke.dark,Q(h*.72+N(.35,.6,r)*.32)),e<1.12)return He(o,ke.belly,N(-.42,-.82,t/Math.max(.03,-n.b)+r*.12)*(.55+.45*N(-2.6,-1,e)));let[l,c]=Qc(t,e),u=Jc(a,l,c)<Kc(a,t,e);o=He(He(ke.back,ke.flank,.35+.3*zt(a*26,e*20+t*24)),ke.dark,.18+.34*N(.05,.5,zt(a*34+9,e*22+t*30)));let d=Ai(u?Nh:kh,Q(u?c:e,1.1,2.2),{});u&&(o=He(o,ke.belly,N(d.b+.03,d.b+.002,l+r*.01)*.62));let m=u?d.t-l:t-d.b;return e>1.2&&(o=He(o,He(ke.throat,ke.gum,N(1.33,1.6,e)),N(.034,.014,Math.abs(m))*N(d.w*.84,d.w*.76,i)*(u?1:N(2.2,2.14,e)))),i>.1&&(o=He(o,ke.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*N(1.18,1.23,e)*N(1.4,1.35,e))),o}var Nf=a=>{for(let t=1;t<Je-1;t++){let e=t<4?.15:.13;if(a>Oe[t]+e)return[t-1,0,0];if(a>Oe[t]-e)return[t-1,t,N(Oe[t]+e,Oe[t]-e,a)]}return[Je-2,0,0]};function*lv(a){let t=new br,e=T=>W(W(.34,1,N(-7.2,-3.1,T)),.5,N(.55,1.5,T)),i=[],n=0;for(let T=0;T<5;T+=.01)i.push([T,n]),n+=e(T)*.01;n=0;for(let T=0;T>-9;T-=.01)T&&i.unshift([T,n]),n-=e(T)*.01;let s=T=>{let I=Q((T-i[0][0])/.01,0,i.length-1.001),z=I|0;return W(i[z][1],i[z+1][1],I-z)},r=T=>i.find(I=>I[1]>T)[0],h=yield*qc((T,I,z)=>{let U=e(z);return We(T*U,I*U,s(z))/U},(T,I,z)=>{let U=e(z);return fa(T*U,I*U,s(z))},[-.66,-.86,r(-3.3)],[.66,.52,r(2.32)],.05),l=h.attributes.position,c=h.attributes.normal,u=new V,d=[];for(let T=0;T<l.count;T++){T&255||(yield);let I=l.getZ(T),z=e(I),U=l.getX(T)*z,O=l.getY(T)*z,X=s(I),Z=.008;l.setXYZ(T,U,O,X),u.set(We(U+Z,O,X)-We(U-Z,O,X),We(U,O+Z,X)-We(U,O-Z,X),We(U,O,X+Z)-We(U,O,X-Z)).normalize(),c.setXYZ(T,u.x,u.y,u.z)}let m=(T,I,z)=>{if(z<1.12)return 0;let[U,O]=Qc(I,z);return Jc(T,U,O)<Kc(T,I,z)+.01*N(1.3,1.2,z)?N(1.13,1.3,z):0};yield,t.add(h,0,0,{weigh:(T,I,z)=>{let U=m(T,I,z);return U?[0,un,U]:Nf(z)}});let x=(T,I,z,U,O,X,Z,et)=>{let ht=[],dt=[],ft=a?10:8,$=(G,tt,it)=>ht.push(T+(G*Math.cos(Z)+tt*Math.sin(Z)),I+(tt*Math.cos(Z)-G*Math.sin(Z)),z+it);for(let[G,tt,it]of[[0,1,-.35],[1,.78,.42]])for(let F=0;F<ft;F++){let ct=F/ft*ut,xt=Vt=>Math.sign(Vt)*Math.abs(Vt)**(et>.4?1:.62),vt=xt(Math.cos(ct)),gt=xt(Math.sin(ct));$(vt*U*tt,X*it*(G?1-.35*Math.abs(vt):1),gt*O*tt-(G?X*et*.5:0))}$(0,X*.86,O*.42-X*et*.55),$(0,X,-O*.3-X*et*.8);for(let G=0;G<ft;G++){let tt=(G+1)%ft;dt.push(G,G+ft,tt,tt,G+ft,tt+ft);let it=Math.sin((G+.5)/ft*ut)>0?2*ft:2*ft+1;dt.push(G+ft,it,tt+ft)}dt.push(ft,2*ft+1,2*ft,ft+ft/2,2*ft,2*ft+1);let nt=new Ht;nt.setAttribute("position",new Tt(ht,3)),nt.setIndex(dt),nt.computeVertexNormals();let B=Nf(z),q=.85+.3*Math.random();t.add(nt,0,4,{color:(G,tt,it)=>{let F=Q(((tt-I)*Math.cos(Z)+(G-T)*Math.sin(Z))/X);return He(He(fa(G,I,z),ke.dark,.3),ke.horn,F*F*F*.4).map(ct=>ct*q)},weigh:()=>B[2]?B:[B[0],B[0],0]})},p=(T,I)=>{let z=.4;for(let U=0;U<40&&We(T,z,I)>0;U++)z-=.012;return z},g=(T,I)=>Math.atan(-(p(T+.02,I)-p(T-.02,I))/.04);for(let T of[1,-1]){yield;for(let[I,z,U]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(T*I,p(I,z),z,U,.05,.034,g(T*I,z),.3);for(let I=0;I<14;I++){yield;let z=.66-I*.1,U=Ai(Kn,z,{}),O=U.w/.465;for(let X=0;X<4;X++){if(X===3&&(I<2||I>9))continue;let Z=T*(.052+X*.104)*O;x(Z,p(Z,z),z,.05*O,.05,.04-X*.004,g(Z,z),.25)}}for(let I=0;I<11;I++){yield;let z=-.76-I*.092,U=Ai(Kn,z,{}),O=T*W(.125,.022,N(-.7,-1.7,z));if(x(O,p(O,z),z,.03,.052,W(.05,.135,I/10),g(O,z)*.6,.5),I<7){let X=T*U.w*.3*(1-I*.1);I<4&&x(X*.55,p(X*.55,z),z,.03,.05,.024,0,.3)}}}for(let T=0;T<16;T++){let I=-1.79-T*.089;x(0,p(0,I),I,.017+.012*N(-3,-1.7,I),.054,.15*N(-3.6,-2.2,I)+.012,0,.55)}let f=(T,I,z,U=9)=>{let O=[],X=[];for(let ht=0;ht<=6;ht++){let dt=ht/6,ft=I*Math.sqrt(1-dt)*(1-.18*dt)*(ht===6?0:1);for(let $=0;$<=U;$++){let nt=$/U*ut;O.push(Math.cos(nt)*ft,T*dt,Math.sin(nt)*ft+z*T*dt*dt)}}for(let ht=0;ht<6;ht++)for(let dt=0;dt<U;dt++){let ft=ht*(U+1)+dt,$=ft+U+1;X.push(ft,$,ft+1,ft+1,$,$+1)}let et=new Ht;return et.setAttribute("position",new Tt(O,3)),et.setIndex(X),et.computeVertexNormals(),et},v=T=>{let I=T?Nh:kh,z=2.105,U=1.33,O=z-U,X=T?.085:.125,Z=.82,et=T?2.5:2.7,ht=1-(1-Z**et)**(1/et),dt=Ai(I,z,{}).w*Z,ft=O+.2;return $=>{let nt=$*ft,B={},q,G;if(nt<O)G=U+nt,q=Ai(I,G,B).w*Z;else{let it=(nt-O)/.2*Math.PI/2;q=dt*Math.cos(it),G=z+X*Math.sin(it)}Ai(I,G,B);let tt=ht*(B.t-B.b)/2+(T?.001:.003);return[q,T?B.t-tt:B.b+tt,G]}},M=(T,I)=>{for(let z=0;z<4;z++){let[U,O,X]=T,Z=We(U,O,X),et=.006,ht=We(U+et,O,X)-We(U-et,O,X),dt=We(U,O+et,X)-We(U,O-et,X),ft=We(U,O,X+et)-We(U,O,X-et),$=Math.hypot(ht,dt,ft)||1,nt=Q(I-Z,-.02,.02)/$;T=[U+ht*nt,O+dt*nt,X+ft*nt]}return T},y=(T,[I,z,U])=>{if(!T)return[I,z,U];let[O,X]=kf(z,U);return[I,O,X]},_=17,w=(T,I)=>(T+(I?.98:.55))/(_+.1),A=(T,I)=>I?[12,13].includes(T)?1.08:[4,5].includes(T)?1.2:.72+.26*Math.abs(Math.sin(T*2.7)):[3,4].includes(T)?1.3:[8,9].includes(T)?1.6:T===13?1.35:.74+.28*Math.abs(Math.sin(T*2.3));for(let T of[!1,!0]){yield;let I=v(T),z=70,U=6,O=[],X=[],Z=[];for(let q=0;q<=2*z;q++){q&3||(yield);let G=q<=z?q/z:2-q/z,tt=q<=z?1:-1,[it,F,ct]=I(G),[xt,,vt]=I(Math.min(1,G+.004)),[gt,,Vt]=I(Math.max(0,G-.004)),Et=vt-Vt,Lt=gt-xt,ae=Math.hypot(Et,Lt)||1;Et/=ae,Lt/=ae;let jt=0;for(let D=0;D<_;D++)jt=Math.max(jt,Math.exp(-(((G-w(D,T))/.017)**2))*A(D,T));let H=N(-.02,.1,G);for(let D=0;D<=U;D++){let j=D/U*ut,st=Math.cos(j)*.017,lt=Math.sin(j)*.021,ot=N(-.15,-.8,Math.cos(j)),Rt=M(y(T,[tt*(it+Et*st),F+lt,ct+Lt*st]),-.004+(.012+.005*jt)*H*N(-.35,.75,Math.cos(j-(T?.6:-.6))));O.push(...Rt),Z.push(...He(He(fa(...Rt),He(ke.flank,ke.dark,.4),.6),ke.gum,ot))}}for(let q=0;q<2*z;q++)for(let G=0;G<U;G++){let tt=q*(U+1)+G,it=tt+U+1;X.push(...T?[tt,tt+1,it,tt+1,it+1,it]:[tt,tt+1,it,tt+1,it+1,it])}let et=new Ht;et.setAttribute("position",new Tt(O,3)),et.setAttribute("color",new Tt(Z,3)),et.setIndex(X),et.computeVertexNormals();{let q=et.attributes.normal,G=new V,tt=new V,it=.01;for(let F=0;F<q.count;F++){let[ct,xt,vt]=[O[F*3],O[F*3+1],O[F*3+2]];G.set(We(ct+it,xt,vt)-We(ct-it,xt,vt),We(ct,xt+it,vt)-We(ct,xt-it,vt),We(ct,xt,vt+it)-We(ct,xt,vt-it)).normalize(),tt.fromBufferAttribute(q,F),G.addScaledVector(tt,.7*Q(G.dot(tt)*2)).normalize(),q.setXYZ(F,G.x,G.y,G.z)}}t.add(et,T?un:0,0);for(let q of[1,-1])for(let G=0;G<_;G++){let tt=w(G,T);if(tt>.985)continue;let[it,F,ct]=I(tt),[xt,,vt]=I(Math.min(1,tt+.01)),gt=vt-ct,Vt=it-xt,Et=Math.atan2(q*gt,Vt),Lt=A(G,T),ae=.047*Lt+.01,jt=f(ae,.0118*Math.sqrt(Lt),T?.1:-.16);T?jt.rotateX(-.06):(jt.rotateX(Math.PI),jt.rotateX(-.2)),jt.rotateY(Et),jt.translate(q*it,F+(T?.002:-.002),ct),T&&(jt.translate(0,-Ie[1],-Ie[2]),jt.rotateX(ga),jt.translate(...Ie));let[H,D,j]=y(T,[q*it,F,ct]);t.add(jt,T?un:0,3,{color:(st,lt,ot)=>He([.3,.17,.055],[.7,.6,.38],N(.012,.04,Math.hypot(st-H,lt-D,ot-j)))})}let ht=12,dt=22,ft=[],$=[],nt=[];for(let q=0;q<=dt;q++)for(let G=0;G<=ht;G++){let tt=G/ht*2-1,it=W(1.27,T?2.165:2.205,q/dt),F=Ai(T?Nh:kh,it,{}).w*.82*Math.sqrt(1-.75*N(2.08,2.24,it)),ct=tt*F,xt=T?kf(-.03,it)[1]:it,vt=Ie[1]+.02-Math.tan(ga/2)*(xt-Ie[2]);for(let jt=0;jt<90&&We(ct,vt,xt)>-.001;jt++)vt+=T?-.004:.004;let gt=Math.abs(tt),Vt=T?N(.7,.48,gt+.5*N(1.8,1.98,it))*N(1.24,1.42,it):0,Et=T?0:.003*Math.sin(it*95+gt*2.5)*N(.8,.4,gt),Lt=T?Vt*(.03-.01*gt*gt-.007*Math.exp(-((tt/.07)**2))):0;ft.push(ct,vt+(T?.005+Lt:-.005+Et),xt);let ae=T?He(ke.gum,ke.tongue,Vt):He(ke.gum,[.5,.23,.13],N(.5,.1,gt));ae=He(ae,[.36,.12,.07],T?.75*Math.exp(-(((gt+.5*N(1.8,1.98,it)-.62)/.07)**2))*N(1.3,1.45,it):.5*N(.4,1,Math.sin(it*95+gt*2.5))*N(.8,.4,gt)),$.push(...He(ke.throat,ae,N(1.33,1.64,it)))}for(let q=0;q<dt;q++)for(let G=0;G<ht;G++){let tt=q*(ht+1)+G,it=tt+ht+1;nt.push(...T?[tt,it,tt+1,tt+1,it,it+1]:[tt,tt+1,it,tt+1,it+1,it])}let B=new Ht;B.setAttribute("position",new Tt(ft,3)),B.setAttribute("color",new Tt($,3)),B.setIndex(nt),B.computeVertexNormals(),t.add(B,0,6,{weigh:(q,G,tt)=>T?[0,un,N(1.13,1.3,tt)]:null})}let R=[.158,.184,1.47],b=.043;for(let T of[1,-1]){yield,t.add(Uh(b,R,T,1.16,.12),0,1);let I=[],z=[],U=[],O=a?56:24,X=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[B,q,G]of X)for(let tt=0;tt<=O;tt++){let it=tt/O*ut,F=Math.cos(it),ct=Math.sin(it),xt=1/Math.hypot(F/1.02,ct/(ct>0?.46:.56)),vt=xt+B,gt=b*q*(B?1+.1*Math.max(0,ct):1);I.push(Math.cos(it)*Math.sin(vt)*gt,Math.sin(it)*Math.sin(vt)*gt,Math.cos(vt)*gt),z.push(...He(fa(T*.13,.16+.02*ct,1.5+.05*F),ke.dark,G))}for(let B=0;B<X.length-1;B++)for(let q=0;q<O;q++){let G=B*(O+1)+q,tt=G+O+1;U.push(G,tt,G+1,G+1,tt,tt+1)}let Z=new Ht;Z.setAttribute("position",new Tt(I,3)),Z.setAttribute("color",new Tt(z,3)),Z.setIndex(U),Z.computeVertexNormals(),Z.rotateX(-.12),Z.rotateY(T*1.16),Z.translate(T*R[0],R[1],R[2]),t.add(Z,0,0);let et=M([T*.047,.13,2.112],0),ht=M(et,.02),dt=new V(ht[0]-et[0],ht[1]-et[1],ht[2]-et[2]).normalize(),ft=new V(Math.sin(T*.55),0,Math.cos(T*.55));ft.addScaledVector(dt,-ft.dot(dt)).normalize();let $=new V().crossVectors(dt,ft),nt=(B,q,G,tt,it)=>{let F=[],ct=[],xt=[],vt=tt?5:16,gt=40;for(let Et=0;Et<=vt;Et++)for(let Lt=0;Lt<=gt;Lt++){let ae=Lt/gt*ut,jt=W(B,q,Et/vt),H=Math.cos(ae)*jt*W(.55,.92,N(.3,1,jt))*.044+T*.006*Math.sin(ae)**2*(1-jt),D=Math.sin(ae)*jt*.046,j=M([0,1,2].map(st=>et[st]+$.getComponent(st)*H+ft.getComponent(st)*D),G(jt));F.push(...j),ct.push(...it(j,jt))}for(let Et=0;Et<vt;Et++)for(let Lt=0;Lt<gt;Lt++){let ae=Et*(gt+1)+Lt,jt=ae+gt+1;xt.push(ae,ae+1,jt,ae+1,jt+1,jt)}let Vt=new Ht;Vt.setAttribute("position",new Tt(F,3)),Vt.setAttribute("color",new Tt(ct,3)),Vt.setIndex(xt),Vt.computeVertexNormals(),t.add(Vt,0,tt)};nt(.3,1,B=>.0085*N(.3,.46,B)*N(1,.46,B)+.0016-.004*N(.86,1,B),0,(B,q)=>He([.006,.005,.003],fa(...B),N(.32,.47,q))),nt(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let E=(T,I,z,U,O)=>He(He(ke.back,ke.flank,.5+.5*zt(T*20,z*14)),ke.belly,N(-.35,-.9,O)*.5),P=(T,I,z)=>{for(let[U,O]of T){let X=f(.066,I*.72,-.3,8);X.rotateX(Math.PI/2+.12),X.translate(0,I*.3,O-.008),X.rotateY(U),t.add(X,z,3,{color:()=>[.03,.025,.018]})}},S=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],C=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[T,I]of[[0,0],[1,0],[2,1],[3,1]]){yield;let z=Yc+T*3,[U,O,X,Z,et,ht]=I?[[.145,.15,.118,.08],[.084,.082,.062,.044],$c[0],$c[1],C,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],jc[0],jc[1],S,.019];t.add(bi(X,U,.92,12),z,2,{color:E}),t.add(bi(Z,O,.92,11),z+1,2,{color:E}),t.add(bi(I?.13:.1,I?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),z+2,2.2,{color:E});for(let dt of Sr(et,ht,I?1:.3,.9))t.add(dt,z+2,2.2,{color:E});P(et,ht,z+2)}yield;let L=t.done();return L.scale(ve,ve,ve),L}var jc=[.29,.27],$c=[.36,.33],cv=(a,t,e)=>ce(new he({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...da,uniforms:{uDry:a,uBlink:t,uGore:e},fragmentHead:da.fragmentHead+`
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
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${ve}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15*ve).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),pa,Fh,Cn=()=>new V,Xc=new V(0,1,0),uv=[.27,.235,.12,0,-.02,...Array.from({length:ma},(a,t)=>-.03-.022*t)],dv=Oe.map((a,t)=>t?-Ai(Kn,Math.min(a,1.1),{}).b:.13),fv=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],tu=17,Cs=class a{static warm(t,e){if(pa)return!0;Fh||(Fh=lv(t));let i=performance.now()+e,n;do n=Fh.next();while(!n.done&&performance.now()<i);return n.done&&a.finish(n.value),n.done}static prepare(t){a.warm(t,1e9)}static finish(t){pa={g:t,spare:[]},Fh=null}static hide(){let t={value:0},e={value:0},i={value:0};return pa.spare.pop()||{dry:t,blink:e,gore:i,m:cv(t,e,i)}}constructor(t,e,i,n=1){this.scene=t,this.terrain=e,a.prepare(i);let s=this.own=a.hide();this.dry=s.dry,this.blink=s.blink,this.gore=s.gore,this.size=n,this.K=ve*n,this.big=J1*n,this.lid=3,this.group=new Ae,this.bones=Array.from({length:Lf},()=>{let h=new Hn;return h.matrixAutoUpdate=!1,this.group.add(h),h});let r=this.mesh=new fs(pa.g,s.m);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,this.group.add(r);let o=Array.from({length:Lf},(h,l)=>l<Je-1?new Xt().makeTranslation(0,0,-Oe[l+1]*ve):new Xt);o[un].makeTranslation(-Ie[0]*ve,-Ie[1]*ve,-Ie[2]*ve),this.skeleton=new ps(this.bones,o),r.bind(this.skeleton,new Xt),this.group.visible=!1,t.add(this.group),this.box=K1,this.p=Oe.map(Cn),this.level=new Float32Array(Je).fill(-9),this.tail=new Float32Array(ma),this.yaws=new Float32Array(Je),this.lift=new Float32Array(Je),this.c=new Float32Array(Je*3),this.y=new Float32Array(Je),this.r=Float32Array.from(Oe,(h,l)=>this.K*(l?W(Ai(Kn,Math.min(h,1.1),{}).w,.3,.15):.1)),this.rings=Je-1,this.w=Float32Array.from(Oe,(h,l)=>this.K*(l?l<2?.27:Ai(Kn,Math.min(h,1.1),{}).w+.02:.15)),this.h=Float32Array.from(Oe,(h,l)=>{let c=Ai(Kn,Math.min(h,1.1),{});return this.K*(l?l<2?.19:(c.t-c.b)/2+.02:.09)}),this.grip=null,this.press={x:0,y:0,z:0},this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([h,l],c)=>({i:c,side:h,hind:l,z:(l?-.62:.56)*this.K,out:(l?.6:.58)*this.K,at:Cn(),from:Cn(),to:Cn(),foot:Cn(),q:1,off:[0,.5,.56,.06][c],len:(l?$c:jc).map(u=>u*this.K)})),this.u=Array.from({length:8},Cn),this.m=new Xt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose(),this.gore.value=0,pa.spare.push(this.own)}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}maw(t,e){t/=this.size;let i=this.wide/2,n=Math.cos(i),s=Math.sin(i),r=.035*ve;return e.set(0,Ie[1]*ve-s*t+n*r,(Ie[2]-Oe[1])*ve+n*t+s*r).applyMatrix4(this.bones[0].matrix)}round(t,e){return 2*Math.asin(Math.min(.8,(t+.012*this.K)/e))/Uf}mouth(t,e,i){let n=this.hinge,s=Math.cos(this.yaws[0]),r=Math.sin(this.yaws[0]),o=(t-n.x)*s+(e-n.z)*r-Math.max(0,this.speed)*.02,h=Math.abs((e-n.z)*s-(t-n.x)*r),l=this.K,c=Math.cos(this.slope),u=o/(c*l);if(u<0||u>1.4)return null;let d=Ai(Bf,Math.min(u+Ie[2],2.1),i).w;return h>d*l?null:(i.far=o,i.past=Math.max(0,u-.98)*c*l,i.floor=n.y+(o-i.past)*Math.tan(this.slope)+.05*l*c,i.roof=n.y+o*Math.tan(Math.min(1.3,this.slope+this.wide))+.02*l,i)}solid(){let t=this.bars||(this.bars=Array.from({length:5},()=>({}))),e=this.hinge,i=this.K,n=Math.cos(this.yaws[0]),s=Math.sin(this.yaws[0]),r=this.p;[[0,-.055,.27,.17,.1,.06],[this.wide,.1,.27,.17,.15,.08]].forEach(([o,h,l,c,u,d],m)=>{let x=this.slope+o,p=Math.cos(x),g=Math.sin(x),f=t[m];f.jaw=!0,f.ax=e.x-n*g*h*i,f.az=e.z-s*g*h*i,f.ay=e.y+p*h*i,f.bx=f.ax+n*p*i,f.bz=f.az+s*p*i,f.by=f.ay+g*i*1,f.wa=l*i,f.wb=c*i,f.ha=u*i,f.hb=d*i});for(let o=1;o<4;o++){let h=t[o+1],l=r[o],c=r[o+1];h.ax=l.x,h.ay=l.y,h.az=l.z,h.bx=c.x,h.by=c.y,h.bz=c.z,h.wa=this.w[o],h.wb=this.w[o+1],h.ha=this.h[o],h.hb=this.h[o+1]}return t}get grounded(){return this.swim<.5}crown(t,e){let i=this.p,n=this.bounds();if(t<n[0]||t>n[1]||e<n[2]||e>n[3])return-99;let s=-99,r,o,h,l,c,u,d;for(let p=1;p<Je-1;p++)r=i[p],o=i[p+1],d=Math.max(this.w[p],this.w[p+1]),!(t<Math.min(r.x,o.x)-d||t>Math.max(r.x,o.x)+d||e<Math.min(r.z,o.z)-d||e>Math.max(r.z,o.z)+d)&&(h=o.x-r.x,l=o.z-r.z,c=Q(((t-r.x)*h+(e-r.z)*l)/(h*h+l*l+1e-6)),u=Math.hypot(t-r.x-h*c,e-r.z-l*c),d=W(this.w[p],this.w[p+1],c),u<d&&(s=Math.max(s,W(r.y,o.y,c)+W(this.h[p],this.h[p+1],c)*Math.sqrt(1-(u/d)**2))));let m=Math.cos(this.yaw),x=Math.sin(this.yaw);d=.17*this.K;for(let p of this.legs){if(h=p.foot.x,l=p.foot.z,Math.abs(t-h)+Math.abs(e-l)>1.6*this.K)continue;let g=this.x+m*p.z+x*p.side*.3*this.K,f=this.z+x*p.z-m*p.side*.3*this.K;h-=g,l-=f,c=Q(((t-g)*h+(e-f)*l)/(h*h+l*l+1e-6)),u=Math.hypot(t-g-h*c,e-f-l*c),u<d&&(s=Math.max(s,W(i[p.hind?4:3].y,p.foot.y,c)+.13*this.K*Math.sqrt(1-(u/d)**2)))}return s}bounds(){let t=this.box4||(this.box4=[0,0,0,0]),e=this.p,i=e[0].x+e[4].z*3+e[Je-1].x*7;if(i!==this.boxAt){this.boxAt=i,t[0]=t[2]=1e9,t[1]=t[3]=-1e9;let n=(s,r,o)=>{t[0]=Math.min(t[0],s-o),t[1]=Math.max(t[1],s+o),t[2]=Math.min(t[2],r-o),t[3]=Math.max(t[3],r+o)};e.forEach((s,r)=>n(s.x,s.z,this.w[Math.min(r,this.w.length-1)]));for(let s of this.legs)n(s.foot.x,s.foot.z,.17*this.K)}return t}axis(t,e){let i=1e9,n=-99;for(let s of this.p){let r=(s.x-t)**2+(s.z-e)**2;r<i&&(i=r,n=s.y)}return n}carry(t,e,i,n){this.x+=t,this.z+=i;let s=Math.min(1,n*4);for(let r=0;r<Je;r++){let o=this.p[r];o.x+=t,o.y+=e,o.z+=i,this.level[r]+=e*s,this.c[r*3]=o.x,this.c[r*3+1]=this.y[r]=o.y,this.c[r*3+2]=o.z}for(let r of this.bones){let o=r.matrix.elements;o[12]+=t,o[13]+=e,o[14]+=i}if(this.hinge.x+=t,this.hinge.y+=e,this.hinge.z+=i,this.swim>.9)for(let r of this.legs)r.at.x+=t,r.at.z+=i}floor(t,e,i,n){let s=this.terrain,r=Math.sin(i),o=Math.cos(i),h=s.height(t-r*n,e+o*n),l=s.height(t+r*n,e-o*n),c=s.height(t,e);return this.leaning=(l-h)/(2*n),Math.max(c,(h+l)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t.z+i;return e.set(this.x+s*r-n*t.out*-t.side,0,this.z+n*r+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*this.K,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=Wt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,r=Math.sin(this.cycle*ut)*N(.05,.5,n)*(1-s);this.flex=bt(this.flex,Q(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,h=s*(.045+.13*N(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-r*.11,o[2]=this.yaw+this.flex*.6+r*.11;let l=this.shake*Math.sin(i*tu)*.33;o[1]=o[2]+this.look*.45-r*.1+l*.4-h*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-r*.06+l*.6;let c=o[3];for(let v=0;v<ma;v++){let M=n/(.275*this.K)*.8+1.5+s*1.2;this.tail[v]+=Wt(c-this.tail[v])*(1-Math.exp(-M*t)),this.tail[v]=Wt(c+Q(Wt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>h*(v+1)*.42*Math.sin(this.wave-v*.52)+r*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<ma;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=Q((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<Je;v++){let M=1.6+n/(.3*this.K);this.level[v]=W(this.level[v],this.level[v-1],1-Math.exp(-M*t))}let d=this.goal>mt-.75*this.big?1:0;this.rise=bt(this.rise??d,d,2.5,t);let m=0,x=0;this.sway=bt(this.sway||0,this.stand,4,t);let p=(v,M)=>{let y=e[v],_=(v<5?.26:.1)*this.K,w=this.floor(y.x,y.z,M,_),A=w+(dv[v]-(v>1&&v<6?.022:0)+fv[v]*.2*this.sway+(v?0:.03+.1*this.nod))*this.K;(v===2||v===3||v===4)&&(m+=Q(this.leaning,-.5,.5)/3);let R=this.level[v]+uv[v]*this.K*this.rise+.012*Math.sin(i*1.15+v*.35)*s,b=A-R,E=.1*this.big;return v===3&&(x=R-A),y.y=b>E?A:b<-E?R:R+(b+E)**2/(4*E),y},g=this.x,f=this.z;e[3].set(g,0,f),p(3,this.yaw);for(let v=2;v>=0;v--){let M=(Oe[v]-Oe[v+1])*this.K,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*M,0,e[v+1].z+Math.sin(y)*M),p(v,y);let _=e[v].y-e[v+1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v+1].x+Math.cos(y)*w,e[v].z=e[v+1].z+Math.sin(y)*w}for(let v=4;v<Je;v++){let M=(Oe[v-1]-Oe[v])*this.K,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*M,0,e[v-1].z-Math.sin(y)*M),p(v,y);let _=e[v].y-e[v-1].y,w=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v-1].x-Math.cos(y)*w,e[v].z=e[v-1].z-Math.sin(y)*w}for(let v=0;v<3;v++)for(let M=1;M<Je-1;M++){let y=(e[M-1].y+e[M+1].y)/2,_=(M<5?.035:.06)*this.big;if(e[M].y<y-_)e[M].y=y-_;else if(e[M].y>y+_){let w=(e[M].y-y-_)*.5;e[M-1].y+=w,e[M+1].y+=w}}this.swim=bt(this.swim,N(.03*this.big,.3*this.big,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=bt(this.roll,Q(m,-.35,.35)*(1-this.swim),6,t),this.dry.value=bt(this.dry.value,e[3].y>mt+.15?1:0,e[3].y>mt+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,r,o]=this.u;o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),r.crossVectors(o,s);let h=this.size;return t.makeBasis(s.multiplyScalar(h),r.multiplyScalar(h),o.multiplyScalar(h))}lay(t){let e=this.p,i=this.u[4];for(let d=0;d<Je-1;d++){let m=-this.yaws[d],x=this.roll*(d===2||d===3?1:d===1||d===4?.6:d>4?Math.max(0,.5-(d-4)*.12):.15);i.set(Math.sin(m)*x*-1,1,Math.cos(m)*x*-1).normalize(),this.frame(this.bones[d].matrix,e[d+1],e[d],i).setPosition(e[d+1])}let n=this.m,s=this.bones[0].matrix,r=this.K,o=this.hinge||(this.hinge=Cn()),h=this.yaws[0],l=Math.asin(Q((e[0].y-e[1].y)/((Oe[0]-Oe[1])*r),-1,1));this.wide=this.gape*Uf;let c=this.gape*.3;o.set(0,Ie[1]*ve,(Ie[2]-Oe[1])*ve).applyMatrix4(s);{let d=.84*r,m=o.x+Math.cos(h)*d,x=o.z+Math.sin(h)*d,p=Math.asin(Q((this.terrain.groundHeight(m,x)+.02+.085*r-o.y)/d,-.6,.6))-l+this.wide;c=Q(p,c,this.wide+.3)}s.multiply(n.makeRotationX(-c)),o.set(0,Ie[1]*ve,(Ie[2]-Oe[1])*ve).applyMatrix4(s),this.slope=l+c-this.wide,this.bones[un].matrix.copy(s).multiply(n.makeTranslation(0,Ie[1]*ve,(Ie[2]-Oe[1])*ve)).multiply(n.makeRotationX(this.wide-ga)),this.walk(t);let u=1+.014*Math.sin(this.t*1.15);for(let d of[2,3])this.bones[d].matrix.scale(i.set(u,1+(u-1)*.6,1));for(let d=0;d<Je;d++)this.c[d*3]=e[d].x,this.c[d*3+1]=this.y[d]=e[d].y,this.c[d*3+2]=e[d].z}walk(t){let e=this.terrain,i=.64,n=.8*this.K,s=this.speed<0?-1:1,r=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,h=this.swim;this.cycle+=r*t/n;let[l,c,u,d,m]=this.u,x=Math.cos(this.yaw),p=Math.sin(this.yaw),g=this.legs.reduce((f,v)=>f+(v.q<1),0);for(let f of this.legs){let v=(o+f.off)%1,M=(this.cycle+f.off)%1;this.home(f,f.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(f.at.x-f.to.x,f.at.z-f.to.z);if(h>.9?(this.home(f,f.at,0),f.q=1):f.q>=1&&(v<i&&M>=i&&y>.05||y>n*.95||r<.05&&y>.16*this.K&&!g)&&(f.q=0,f.from.copy(f.at),g++),f.q<1){f.q=Math.min(1,f.q+Math.max(r*t/n/(1-i),t*2));let T=N(0,1,f.q);f.at.lerpVectors(f.from,f.to,T),f.at.y=Math.max(W(f.from.y,f.to.y,T)+Math.sin(f.q*Math.PI)*.13*this.K,e.height(f.at.x,f.at.z)+.045*this.K),f.q===1&&f.at.copy(f.to)}let _=this.bones[f.hind?3:2].matrix,w=Oe[f.hind?4:3]*ve,A=f.side;l.set(A*(f.hind?.255:.31)*ve,-.09*ve,(f.hind?-.6:.54)*ve-w).applyMatrix4(_);let R=Math.sin(this.wave*.8+f.i*1.9)*.05*ve;u.set(A*(f.hind?.42:.5)*ve,(-.22+(f.hind?.02:0))*ve+R,(f.hind?-1.1:.1)*ve-w).applyMatrix4(_);let b=N(.05,.95,h);u.lerpVectors(f.at,u,b);let E=e.height(u.x,u.z)+.045*this.K;u.y<E&&(u.y=E),f.foot.copy(u),d.set(-p*-A*1+x*(f.hind?.75:-.8),(.08+.5*this.sway)*(1-b)+.1,x*-A*1+p*(f.hind?.75:-.8)),this.reach(Yc+f.i*3,l,u,f.len[0],f.len[1],d,c);let P=A*(f.hind?.42:.3),S=Math.cos(this.yaw-P),C=Math.sin(this.yaw-P),L=.18*this.K;m.set(u.x+S*L,0,u.z+C*L),m.y=W(e.height(m.x,m.z)+.03*this.K,u.y,f.q<1?.3:0)-(f.q<1?Math.sin(f.q*Math.PI)*.07:0),b>0&&(d.subVectors(u,c).normalize().multiplyScalar(L).add(u),m.lerp(d,b)),this.frame(this.bones[Yc+f.i*3+2].matrix,u,m,Xc).setPosition(u)}}reach(t,e,i,n,s,r,o){let h=this.v0||(this.v0=Cn()),l=this.v1||(this.v1=Cn());h.subVectors(i,e);let c=h.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(h,u/c),c=u),h.normalize();let d=Q((n*n+c*c-s*s)/(2*n*c),-1,1);l.copy(r).addScaledVector(h,-r.dot(h)).normalize(),o.copy(e).addScaledVector(h,n*d).addScaledVector(l,n*Math.sqrt(1-d*d)),this.frame(this.bones[t].matrix,e,o,Xc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,Xc).setPosition(o)}};var Is=3,xa={uWound:{value:Array.from({length:Is},()=>new ge)},uHurt:{value:Array.from({length:Is},()=>new ge)}},Gf=`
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
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); g *= min(1., 1.1 * abs(det) / max(length(g), 1e-9)); return normalize(abs(det) * n + g); }`,Hh=128,Vh=96,eu=72,Hf=new V(0,1,0),Vf=`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`,Gh=class{constructor(t,e,i){this.scene=t,this.most=t.userData.tier===0?.5:t.userData.tier===1?.75:1,this.terrain=e,this.water=i,this.list=[],this.group=new Ae,t.add(this.group),this.o=new Re;let n=new Ze(1,1),s=(h,l,c)=>{let u=new Qe(h,c,l);return u.frustumCulled=!1,u.count=l,u.visible=!1,this.group.add(u),u};this.puffs=Array.from({length:Hh},()=>({life:0})),this.at=0;let r=n.clone();this.look=new ci(new Float32Array(Hh*3),3).setUsage(ri),r.setAttribute("aLook",this.look),this.haze=s(r,Hh,new Ce({transparent:!0,depthWrite:!1,uniforms:{uTime:te.uTime},vertexShader:"attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vW = transpose(mat3(viewMatrix)) * c.xyz + cameraPosition; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; ${Vf}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vec2(vW.x + vW.z * .7, vW.y * 1.15 + (vW.z - vW.x) * .3) * 2.1 + vP * .35 + vL.y * .9; float t = vL.z * .11; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float rib = 1. - abs(n2(p * 2.3 + w * 4.2 + 5.) * 2. - 1.), f = n2(p * 1.4 + w * 2.8) * .50 + rib * rib * .34 + n2(p * 6.1 + w * 3. - t) * .16;
          float a = smoothstep(.36, .88, f + (1. - r) * .26 - .03 - min(.10, vL.z * .018)) * smoothstep(1., .1, r) * vL.x * (cameraPosition.y < 0. ? .66 : 1.25) * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${mt.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.165, .0095, .008), vec3(.040, .003, .003), clamp(f * .9 - .15 + a * .75, 0., 1.)) * mix(1.1, .55, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.haze.renderOrder=1.6;let o=new Ze(1,1);o.rotateX(-Math.PI/2),this.spotLook=new ci(new Float32Array(Vh*2),2).setUsage(ri),o.setAttribute("aSpot",this.spotLook),this.spots=Array.from({length:Vh},()=>({life:0})),this.spot=0,this.stain=s(o,Vh,ce(new he({transparent:!0,depthWrite:!1,roughness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{tag:"stain",vertexHead:"attribute vec2 aSpot; varying vec2 vSpot, vP;",vertex:"vSpot = aSpot; vP = uv * 2. - 1.;",fragmentHead:`varying vec2 vSpot, vP; ${Vf}`,color:"{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.115, .0035, .0025), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }"})),this.stain.receiveShadow=!0,this.stain.renderOrder=1,this.drops=Array.from({length:eu},()=>({on:!1})),this.drop=0,this.fall=s(new Ki(1,7,5),eu,new he({color:5900294,roughness:.12}))}dispose(){this.scene.remove(this.group);for(let t of[this.haze,this.stain,this.fall])t.geometry.dispose(),t.material.dispose(),t.dispose();xa.uWound.value.forEach(t=>t.set(0,0,0,0))}open(t,e,i,n){this.list.length===Is&&this.list.shift();let s={s:t,around:2.5+e*.55,r:i,power:n,t:0,film:0,next:0,run:0};return this.list.push(s),s}puff(t,e,i,n,s,r,o=0,h=0,l=0){let c=this.puffs[this.at=(this.at+1)%Hh];Object.assign(c,{x:t,y:e,z:i,size:n,dense:s,life:r,t:0,vx:o,vy:h,vz:l,id:Math.random()})}mark(t,e,i,n=0,s=1){this.terrain.height(t,e)<mt+.02||Object.assign(this.spots[this.spot=(this.spot+1)%Vh],{x:t,z:e,size:i,way:n,long:s,life:70,t:0,id:Math.random()})}drip(t,e,i,n=0,s=0,r=0,o=.014+Math.random()*.012){Object.assign(this.drops[this.drop=(this.drop+1)%eu],{x:t,y:e,z:i,vx:n,vy:s,vz:r,size:o,on:!0})}burst(t,e,i,n){let s=()=>(Math.random()-.5)*2;if(e<mt+.1)for(let r=0;r<20*this.most;r++){let o=Math.random()*ut,h=.2+Math.random()*1.9;this.puff(t+s()*n*.6,Math.min(mt-.1,e+s()*n*.7),i+s()*n*.6,.2+Math.random()*.42,.3+Math.random()*.3,8+Math.random()*6,Math.cos(o)*h,s()*.75+.1,Math.sin(o)*h)}e>mt-n*.9&&this.spurt(t,Math.max(e+n*.5,mt+.05),i,0,0,16)}spurt(t,e,i,n,s,r){for(let o=0;o<r;o++){let h=Math.random()*ut,l=Math.random()*1.5;this.drip(t+Math.cos(h)*.12,e,i+Math.sin(h)*.12,Math.cos(h)*l+n*(.5+Math.random()),.7+Math.random()*2,Math.sin(h)*l+s*(.5+Math.random()),.005+.017*Math.random()**2)}}jerk(t,e,i,n,s,r){let o=()=>(Math.random()-.5)*2;if(e<mt+.1)for(let h=0;h<5*this.most;h++)this.puff(t+o()*r*.7,Math.min(mt-.08,e+o()*r*.6),i+o()*r*.7,.18+Math.random()*.36,.24+Math.random()*.3,8+Math.random()*5,n*(.4+Math.random()*2)+o()*.6,.05+o()*.4,s*(.4+Math.random()*2)+o()*.6);if(e>mt-r*.9&&this.spurt(t,Math.max(e+r*.3,mt+.05),i,n*1.3,s*1.3,16),e>mt)for(let h=0;h<3;h++)this.mark(t+n*Math.random()*.9+o()*.25,i+s*Math.random()*.9+o()*.25,.12+Math.random()*.22,Math.atan2(s,n)+o()*.3,1.6+Math.random()*1.6)}update(t,e){let i=e.c,n=e.s,s=e.r,r=e.rings,o=xa.uWound.value,h=xa.uHurt.value;for(let p=0;p<Is;p++){let g=this.list[p];if(g&&(g.t+=t*(1+5*e.moult.fresh)),!g||g.t<0){o[p].z=0;continue}let f=1;for(;f<r-1&&n[f]<g.s;)f++;let v=(f-1)*3,M=f*3,y=(f+1)*3,_=i[M+1],w=_<mt-s[f]*.2,A=N(26,5,g.t)*g.power,R=Math.hypot(i[v]-i[y],i[v+2]-i[y+2])||1,b=Math.sign(g.around-2.5),E=-(i[v+2]-i[y+2])/R*b,P=(i[v]-i[y])/R*b;if(g.film=bt(g.film,w?.16*A:Math.max(g.film*.985,A),w?1.6:A>.05?.55:.02,t),g.run=bt(g.run,w?.3:1,w?.3:.45,t),o[p].set(g.s,g.around,g.r,g.run),h[p].set(A,N(12,45,g.t),N(70,170,g.t),g.film),A>.04){let S=()=>(Math.random()-.5)*s[f],C=i[M]+E*s[f]*.55+S(),L=i[M+2]+P*s[f]*.55+S(),T=g.x===void 0?0:i[M]-g.x,I=g.x===void 0?0:i[M+2]-g.z,z=Math.hypot(T,I);if(g.next-=t,w){let U=W(.42,.24,A)/this.most,O=Math.min(4,z/U|0);(g.x===void 0||z>1.5)&&(g.x=i[M],g.z=i[M+2]);for(let X=1;X<=O;X++)this.puff(g.x+T*X/O+E*s[f]*.6+S()*.5,Math.min(mt-.1,_+s[f]*.4+S()*.4),g.z+I*X/O+P*s[f]*.6+S()*.5,.15+.11*Math.random(),.34+.4*A,5+4*A,E*.14+T*.5+S()*.2,.03+Math.random()*.07,P*.14+I*.5+S()*.2);O?(g.x=i[M],g.z=i[M+2],g.next=.3):g.next<0&&(g.next=W(.9,.24,A)*(.7+Math.random()*.6)/this.most,this.puff(C,Math.min(mt-.1,_+s[f]*.5),L,.12+.12*Math.random(),.34+.38*A,5+4*A,E*.12+S()*.2,.05+Math.random()*.08,P*.12+S()*.2))}else g.x=void 0,g.next<0&&(g.next=W(2.4,.22,A)*(.6+Math.random()*.8),this.drip(i[M]+E*s[f]*.92,_-s[f]*.2,i[M+2]+P*s[f]*.92)),(g.way=(g.way||0)+e.speed*t)>.42&&g.t<14&&(g.way=0,Math.random()<A&&this.mark(i[M]+E*s[f]*.7,i[M+2]+P*s[f]*.7,.05+.09*Math.random()*A,Math.atan2(i[v+2]-i[y+2],i[v]-i[y]),2+Math.random()*3))}}let l=0,c=this.o,u=this.look.array;c.rotation.set(0,0,0),this.puffs.forEach((p,g)=>{if(p.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=0;return}l++,p.t+=t;let f=p.t/p.life,v=Math.exp(-1.5*t),M=this.terrain;p.vx*=v,p.vy*=v,p.vz*=v;let y=te.uTime.value*.5;p.x+=(p.vx+Math.sin(y+p.id*40+p.z)*.035)*t,p.y+=(p.vy+Math.sin(y*1.3+p.id*70)*.018)*t,p.z+=(p.vz+Math.cos(y*.8+p.id*50+p.x)*.035)*t;let _=p.size*(1+2.9*Math.sqrt(f));p.y=Q(p.y,M.groundHeight(p.x,p.z)+.08,mt-.05),c.position.set(p.x,p.y,p.z),c.scale.setScalar(_*1.7),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=p.dense*N(0,.03,f)*(1-N(.18,1,f))**1.3,u[g*3+1]=p.id,u[g*3+2]=p.t,f>=1&&(p.life=0)}),this.haze.visible=l>0,l&&(this.look.needsUpdate=this.haze.instanceMatrix.needsUpdate=!0),l=0,this.drops.forEach((p,g)=>{if(p.on){p.vy-=9.2*t,p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t;let f=this.terrain.height(p.x,p.z);p.y<Math.max(f,mt)&&(p.on=!1,f<mt?(this.puff(p.x,mt-.07,p.z,.05+p.size*2,.5,3.5),this.water.pond.poke(p.x,p.z,.16,-.01)):this.mark(p.x,p.z,p.size*W(6,11,Math.random())))}p.on?(l++,c.position.set(p.x,p.y,p.z),c.scale.set(p.size,p.size*(1+Math.min(1.2,Math.abs(p.vy)*.25)),p.size)):(c.position.set(0,-50,0),c.scale.setScalar(1e-4)),c.updateMatrix(),this.fall.setMatrixAt(g,c.matrix)}),(this.fall.visible||l)&&(this.fall.instanceMatrix.needsUpdate=!0),this.fall.visible=l>0,l=0;let d=this.spotLook.array,m=this.terrain,x=this.nrm||(this.nrm=new V);this.spots.forEach((p,g)=>{if(p.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.quaternion.identity(),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix);return}l++,p.t+=t,p.t>p.life&&(p.life=0),d[g*2]=(1-N(.55,1,p.t/70))*W(1,.72,N(0,14,p.t)),d[g*2+1]=p.id;let f=.12;x.set(m.height(p.x-f,p.z)-m.height(p.x+f,p.z),f*2,m.height(p.x,p.z-f)-m.height(p.x,p.z+f)).normalize(),c.quaternion.setFromUnitVectors(Hf,x).multiply((this.spin||(this.spin=new xi)).setFromAxisAngle(Hf,-p.way)),c.position.set(p.x,m.height(p.x,p.z)+.022,p.z),c.scale.setScalar(p.size*1.6*W(.5,1,N(0,.5,p.t))),c.scale.x*=p.long,c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix)}),(this.stain.visible||l)&&(this.spotLook.needsUpdate=this.stain.instanceMatrix.needsUpdate=!0),this.stain.visible=l>0,c.quaternion.identity()}};var va={uMoult:{value:new ge(-9,0,0,0)}},su=`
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
}`,fi=150,Er=30,iu=8,In=24,oi=In+1,nu=1.5,Wf=.42,pv=`
uniform sampler2D uScale; uniform float uFade; varying vec2 vLoose; float mCrease = 0., mWindow = 0.;
float mHash(vec2 c) { c = fract(c * vec2(.1031, .1030)); c += dot(c, c.yx + 33.33); return fract((c.x + c.y) * c.y * 7.13); }
float mNoise(vec2 p, float per) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); float a = mod(i.x, per), b = mod(i.x + 1., per); return mix(mix(mHash(vec2(a, i.y)), mHash(vec2(b, i.y)), f.x), mix(mHash(vec2(a, i.y + 1.)), mHash(vec2(b, i.y + 1.)), f.x), f.y); }
float mFold(float n) { n = 1. - abs(n * 2. - 1.); return n * n * n; }
vec3 mBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); return normalize(abs(det) * n + sign(det) * (dFdx(up) * a + dFdy(up) * b)); }`,Wh=class{constructor(t){this.python=t;let e=new Ht,i=fi+1+Er+iu,n=[],s=h=>{let l=new ie(new Float32Array(i*oi*h),h);return l.setUsage(ri),l};e.setAttribute("position",s(3)),e.setAttribute("normal",s(3)),e.setAttribute("uv",s(2)),e.setAttribute("aLoose",s(2));for(let h=0;h<i-1;h++)for(let l=0;l<In;l++){let c=h*oi+l;n.push(c,c+1,c+oi,c+1,c+oi+1,c+oi)}e.setIndex(n),this.fade={value:1};let r=t.textures;this.mesh=new Qt(e,ce(new he({normalMap:r.normal,normalScale:new ne(.62,.62),roughness:.4,transparent:!0,side:de}),{tag:"moult",uniforms:{uScale:{value:r.shade},uFade:this.fade},vertexHead:"attribute vec2 aLoose; varying vec2 vLoose;",vertex:"vLoose = aLoose;",fragmentHead:pv,color:`{ float x = vNormalMapUv.x / 5., s = vNormalMapUv.y * .62; vec4 k = texture2D(uScale, vNormalMapUv);
        float torn = mNoise(vec2(x * 9., 3.5), 9.) * .55 + mNoise(vec2(x * 34., s * 6.), 34.) * .22; if (s < torn) discard; // ragged where the lips split
        float rent = mNoise(vec2(x * 7., s * .55 + 11.), 7.) - .12 * mNoise(vec2(x * 40., s * 7.), 40.); if (rent > .865 && vLoose.x > .25) discard;
        float pleat = mFold(mNoise(vec2(x * 11. + sin(s * 1.7) * .25, s * .8), 11.)), across = mFold(mNoise(vec2(x * 5., s * 4.6), 5.)), fine = mFold(mNoise(vec2(x * 29., s * 7.5 + 5.), 29.));
        mCrease = pleat * (.30 + .75 * vLoose.x) + across * (.22 + .5 * vLoose.x + .8 * vLoose.y) + fine * (.22 + .5 * max(vLoose.x, vLoose.y));
        float d = abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, belly = smoothstep(.62, .8, d); mWindow = smoothstep(.12, .72, k.r);
        float ghost = smoothstep(.90, .97, k.g); // the pale flecks leave a mark in the skin
        diffuseColor.rgb = mix(vec3(.60, .49, .33), vec3(.36, .285, .165), mWindow) * (.82 + .36 * k.g) * (1. - .25 * vLoose.x * mNoise(vec2(x * 6., s * 1.3 + 20.), 6.)) + vec3(.17, .155, .115) * min(1., mCrease) + ghost * .06;
        diffuseColor.a = mix(.62, mix(.16, .30, belly), mWindow) + .40 * min(1., mCrease) + .16 * ghost + .10 * vLoose.y + .42 * vLoose.y * vLoose.y * vLoose.y; }`,normal:`#include <normal_fragment_maps>
normal = mBump(normal, mCrease * mix(.036, .085, vLoose.x) * mix(1., .25, smoothstep(.006, .03, length(fwidth(vNormalMapUv)) * .3)));`,rough:"roughnessFactor = mix(.62, .27, mWindow) + .12 * mNoise(vec2(vNormalMapUv.x * 4., vNormalMapUv.y * 3.), 20.);",end:`{ float through = max(0., dot(-normal, directLight.direction)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, .98, .74) * directLight.color * through * .26; }
        diffuseColor.a = clamp(diffuseColor.a + .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5), 0., .97) * uFade;`}));let o=new Gn({depthPacking:hr,side:de});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("void main() {","void main() { if (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) > .42) discard;")},o.customProgramCacheKey=()=>"moult-depth",this.mesh.customDepthMaterial=o,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.visible=!1,t.scene.add(this.mesh),this.at=Array.from({length:i},()=>({x:0,y:0,z:0,sx:1,sz:0,m:0,r:0,u:0,flat:0,press:0,goal:0,cuff:0,still:!1})),this.angle=Array.from({length:oi},(h,l)=>{let c=l%In/In*6.2831853;return[Math.cos(c),Math.sin(c)]}),this.crease=new Float32Array((fi+1)*oi*2),this.reset()}reset(){this.phase="",this.dull=this.fresh=this.wait=0,this.front=-9,this.mesh.visible=!1,this.write()}write(){va.uMoult.value.set(this.front,this.dull,this.fresh,this.dull*N(-.45,-.75,this.front/this.python.headLength))}get off(){return this.phase==="off"}ripen(){this.phase="dull",this.wait=0}begin(){let t=this.python;this.phase="off",this.front=-1.5*t.headLength,this.from=t.odometer,this.L=t.grown+5,this.fade.value=1,this.at.forEach(e=>{e.flat=e.press=e.goal=0,e.still=e.laid=!1}),this.mesh.visible=!1;for(let e=0;e<=fi;e++)for(let i=0;i<oi;i++){let n=e/fi*this.L,[s,r]=this.angle[i],o=(e*oi+i)*2;this.crease[o]=zt(n*2.3+7,s*1.7+9)*.55+zt(n*5.7,r*2.6+3)*.45,this.crease[o+1]=zt(n*1.1+31,s*2.4+r*1.3)*.6+zt(n*3.9+5,r*3.1-s)*.4}}update(t){let e=this.python,i="";if(this.fresh=Math.max(0,this.fresh-t/80),this.phase==="dull"){let n=this.dull;this.dull=Math.min(1,this.dull+t/10),this.wait+=t,n<.7&&this.dull>=.7&&(i="ripe"),this.mesh.visible&&(this.fade.value=Math.max(0,this.fade.value-t/6),this.fade.value||(this.mesh.visible=!1))}else if(this.phase==="off"){let n=Math.max(0,e.odometer-this.from);this.from=Math.max(this.from,e.odometer),this.front+=n*.5,this.fresh=1,this.front>=e.length&&(this.phase="left",this.dull=0,this.front=-9,this.end=e.length,i="done")}return(this.phase==="off"||this.phase==="left")&&this.lay(t),this.write(),i}body(t,e){let i=this.python,n=i.s,s=i.c,r=0,o=i.rings;for(;o-r>1;){let d=r+o>>1;n[d]<=t?r=d:o=d}let h=Q((t-n[r])/(n[o]-n[r]||1)),l=r*3,c=o*3,u=Math.hypot(s[l]-s[c],s[l+2]-s[c+2]);e.x=W(s[l],s[c],h),e.y=W(s[l+1],s[c+1],h),e.z=W(s[l+2],s[c+2],h),u>1e-4&&(e.sx=-(s[l+2]-s[c+2])/u,e.sz=(s[l]-s[c])/u,e.m=Q((s[l+1]-s[c+1])/u,-2,2)),e.r=W(i.r[r],i.r[o],h)}over(t,e){return t+e-Wf*(1-Math.exp(-e/Wf))}rest(t,e){let i=Q(t/this.L)*fi,n=Math.min(fi-1,Math.floor(i)),s=i-n,r=this.at[n],o=this.at[n+1].laid?this.at[n+1]:r;for(let h of["x","y","z","sx","sz","m","r","flat","press"])e[h]=W(r[h],o[h],s)}lay(t){let e=this.python,i=e.terrain,n=this.phase==="off",s=n?this.front:this.end;if(s<=0)return;this.mesh.visible=!0,this.beat=(this.beat||0)+1;let r=n;for(let h=0;h<=fi;h++){let l=this.at[h],c=l.u=h/fi*this.L;if(c>s)break;let u=this.over(s,s-c);if(l.still=l.laid&&l.flat>=1&&c<s-nu,n&&u<e.length)this.body(u,l),l.laid=!0,l.flat=0,l.r=Math.max(l.r*1.06,e.radius(c)*.82)+.014;else if(l.laid&&l.flat<1){r=!0,l.still=!1,l.flat=Math.min(1,l.flat+t*.7),l.r=bt(l.r,e.radius(c)*.98,1.6,t);let d=i.height(l.x,l.z),m=Math.max(d,mt-.03)+l.r*W(.74,.46,N(0,1,l.flat))*(1-.96*l.press);l.y=bt(l.y,m,5,t),l.flat>=1&&(l.y=m)}else l.laid&&(r=this.tread(l,h,t)||r)}for(let h=0;h<Er;h++){let l=this.at[fi+1+h],c=Math.min(nu,s)*(1-h/(Er-1))**1.35,u=this.over(s,c);l.u=s-c,l.still=!1,l.cuff=Math.exp(-c/.5),n&&u<e.length?(this.body(u,l),l.flat=0,l.r=Math.max(l.r*1.06,e.radius(l.u)*.82)+.014):(this.rest(l.u,l),l.cuff*=1-.6*l.flat)}let o=this.at[fi+Er];for(let h=0;h<iu;h++){let l=this.at[fi+1+Er+h],c=(h+1)/iu*3.5,u=o.r*.055+.012;n?(this.body(Math.max(0,s-Math.sin(c)*u*1.7),l),l.flat=0,l.r=l.r+u*(1.05+Math.cos(c))):(Object.assign(l,o),l.r*=1-.05*h),l.u=s,l.cuff=o.cuff,l.still=!1}(r||this.busy)&&this.skin(s,n),this.busy=r}tread(t,e,i){let n=this.python;if(t.goal<1&&(e+this.beat)%3===0){let r=n.c;for(let o=0;o<=n.rings;o+=3){let h=r[o*3]-t.x,l=r[o*3+2]-t.z,c=n.r[o]+t.r*1.15+.12;if(h*h+l*l<c*c&&r[o*3+1]-t.y<t.r+n.r[o]+.3){for(let u=-3;u<=3;u++){let d=this.at[e+u];e+u>=0&&e+u<=fi&&(d.goal=Math.max(d.goal,[1,.8,.45,.14][Math.abs(u)]))}break}}}if(t.press>=t.goal)return!1;let s=Math.max(this.python.terrain.height(t.x,t.z),mt-.03);return t.press=Math.min(t.goal,t.press+i*6),t.y=s+t.r*.46*(1-.96*t.press),t.still=!1,!0}skin(t,e){let i=this.mesh.geometry,n=i.attributes.position.array,s=i.attributes.normal.array,r=i.attributes.uv.array,o=i.attributes.aLoose.array,h=this.python.section,l=this.python.terrain,c=this.at.length,u=this.crease,d=Math.max(0,t-nu),m=c,x=(p,g,f,v)=>{let M=N(0,1,g.flat),y=g.cuff,_=p>fi+Er?1:0,w=N(.9,0,f),A=Math.min(fi-1,Math.floor(v)),R=v-A;for(let b=0;b<oi;b++){let E=h[Math.round(b%In/In*(h.length-1))],[P,S]=this.angle[b],C=(A*oi+b)*2,L=W(u[C],u[C+oi*2],R),T=W(u[C+1],u[C+1+oi*2],R),I=y>.02?y*(.21*(.5+.5*Math.sin(f*19+3.2*zt(f*.9+P*1.1,S*1.1+5)))*(.55+.45*zt(P*2+3,S*2+f*1.6))+.07*(1-_)):0,z=Math.max(1-.4*M,1+L*(.05+.17*M)+I+w*(.05+.1*T)),U=1-.75*M*Math.max(0,E.y)*Math.max(0,1-E.x*E.x*1.3),O=p*oi+b,X=E.x*g.r*z*(1+.06*M)+T*g.r*.3*M,Z=(E.y*g.r*W(1,.55,M)*U*z+(T*.3+L*.22)*g.r*M)*(1-.96*g.press),et=g.m*(1-M),ht=1/Math.hypot(1,et),ft=-et*ht*Z+L*g.r*.1*M,$=g.x+g.sx*X+g.sz*ft,nt=g.z+g.sz*X-g.sx*ft;n[O*3]=$,n[O*3+2]=nt,n[O*3+1]=Math.max(g.y+Z*ht,l.height($,nt)+.012+(E.y>0?.02*M:0)),r[O*2]=b/In*5,r[O*2+1]=f/.62,o[O*2]=M,o[O*2+1]=y}};for(let p=0;p<c;p++){let g=this.at[p],f=g.u;if(p<=fi&&(f>d||!g.laid))g=this.at[fi+1],f=g.u;else if(g.still&&g.drawn)continue;m=Math.min(m,p),x(p,g,f,Q(f/this.L)*fi),this.at[p].drawn=this.at[p].still}for(let p=Math.max(0,m-1);p<c;p++){let g=Math.max(0,p-1)*oi,f=Math.min(c-1,p+1)*oi;for(let v=0;v<oi;v++){let M=v?v-1:In-1,y=v<In?v+1:1,_=p*oi,w=n[(_+y)*3]-n[(_+M)*3],A=n[(_+y)*3+1]-n[(_+M)*3+1],R=n[(_+y)*3+2]-n[(_+M)*3+2],b=n[(f+v)*3]-n[(g+v)*3],E=n[(f+v)*3+1]-n[(g+v)*3+1],P=n[(f+v)*3+2]-n[(g+v)*3+2],S=A*P-R*E,C=R*b-w*P,L=w*E-A*b,T=Math.hypot(S,C,L);if(T>1e-9){let I=(_+v)*3;s[I]=S/T,s[I+1]=C/T,s[I+2]=L/T}}}for(let p in i.attributes)i.attributes[p].needsUpdate=!0}};var ya=(a,t,e,i,n)=>{let s=n*n,r=s*n;return(2*r-3*s+1)*a+(r-2*s+n)*t+(3*s-2*r)*e+(r-s)*i},qe=2600,Tr=22,qf=9,Xf=1.25,qh=[.2,.31,.45,.32,.7,.25,.95,.18],ru=a=>t=>{let e=0;for(;e<a.length-2&&t>a[e+1][0];)e++;let i=l=>a[Q(l,0,a.length-1)],n=i(e),s=i(e+1),r=Q((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),h=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*r**3-3*r*r+1)*n[1]+(r**3-2*r*r+r)*o+(-2*r**3+3*r*r)*s[1]+(r**3-r*r)*h};function mv(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=ze(9),r=Array.from({length:128},()=>s());for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=-9,d=0,m=c/64,x=l/64;for(let p=0;p<2;p++){let g=Math.floor(m-p*.5)+.5+p*.5,f=Math.floor(x-p*.5)+.5+p*.5,v=(m-g)*2,M=(x-f)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(M),1.25),.8),_=1-Math.pow(Q(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-M*.2;_>u&&(u=_,d=((Math.floor(f)+8)%8*8+(Math.floor(g)+8)%8)*2+p)}i[l*512+c]=u,n[l*512+c]=r[d]}let o=l=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let p=0;p<512;p++)l(d.data,(x*512+p)*4,p,x),d.data[(x*512+p)*4+3]=255;u.putImageData(d,0,0);let m=new yi(c);return m.flipY=!1,m.wrapS=m.wrapT=Hi,m.anisotropy=8,m},h=(l,c)=>i[(c+512)%512*512+(l+512)%512];return{normal:o((l,c,u,d)=>{let m=(h(u-1,d)-h(u+1,d))*7,x=(h(u,d-1)-h(u,d+1))*7,p=1/Math.hypot(m,x,1);l[c]=127+m*p*127,l[c+1]=127+x*p*127,l[c+2]=127+p*127}),shade:o((l,c,u,d)=>{l[c]=Q(h(u,d)*.9+.1)*255,l[c+1]=n[d*512+u]*255,l[c+2]=0})}}var $f={value:1},au={value:0},Zf=`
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
}`,Ps={w:.212,top:.196,low:.186};function Yf(a,t){let e=ru([[0,Ps.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=ru([[0,Ps.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=ru([[0,Ps.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},r=56,o=34,h=[],l=[],c=[],u=[],d=[],m=(E,P,S)=>Math.exp(-(((E-P)/S)**2));for(let E=0;E<=r;E++){let P=E/r,S=1-Math.pow(1-P,1.35),C=S>.86?Math.pow(Math.max(0,1-((S-.86)/.14)**2),.5):1,L=-.06+S*1.06;for(let T=0;T<=o;T++){let I=T/o*Math.PI,z=Math.cos(I),U=Math.sin(I),O=Math.abs(T/o-.5)*2,X=e(S)*C,Z=(a?i(S):n(S))*C,et=0,ht=1,dt=0,ft=0;if(a){et+=.034*m(S,.2,.11)*m(O,.5,.24)-.03*m(O,0,.16)*N(.52,.3,S)*N(.06,.26,S)+.036*m(S,.635,.1)*m(O,.44,.13)-.022*m(S,.8,.07)*m(O,.52,.2)-.012*m(S,.655,.06)*m(O,.72,.13);let F=m(S,.945,.014)*m(O,.5,.055);et-=F*.022,ft+=F;for(let ct of[.79,.84,.885,.925]){let xt=m(S,ct,.011)*m(O,.9,.032);et-=xt*.018,ft+=xt*.85}dt=N(.78,.97,O)*N(.12,.4,S)}else{et+=.02*m(S,.2,.13)*m(O,.7,.3);for(let F of[.5,.56,.62,.68]){let ct=m(S,F,.012)*m(O,.9,.04);et-=ct*.012,ft+=ct*.6}}et*=N(0,.1,S);let $=W(1,.79,N(0,.3,S)),nt=Math.sign(z)*Math.pow(Math.abs(z),$)*(X+et*Math.abs(z)),B=(a?1:-1)*Math.pow(Math.abs(U),$)*(Z+et*U)+(a?-.006:.002)*N(0,.2,S);h.push(nt,B+(S-.5)*.012*N(0,.2,S),L),ht=1-.8*Q(ft),O>.985&&(ht*=W(1,.4,N(.16,.42,S)));let q=new Zt(.036,.19,.026).lerp(new Zt(.13,.35,.035),N(.2,.75,O)),G=new Zt(.56,.6,.19),tt=a?q.lerp(G,dt*.75):new Zt(.32,.47,.08).lerp(new Zt(.74,.7,.34),N(.95,.5,O)),it=a?N(.55,.8,zt(nt*26+40,L*26))*.35*N(.9,.5,S):0;if(tt.lerp(new Zt(.62,.72,.4),it),l.push(tt.r,tt.g,tt.b,N(.1,.55,S)*(a?W(.3,.85,dt):.6)),c.push(ht),u.push((a?I+Math.PI/2:Math.PI/2-I)/ut*5,L),E<r&&T<o){let F=E*(o+1)+T;a?d.push(F,F+1,F+o+1,F+1,F+o+2,F+o+1):d.push(F,F+o+1,F+1,F+1,F+o+1,F+o+2)}}}let x=new Ht;x.setAttribute("position",new Tt(h,3)),x.setAttribute("aTint",new Tt(l,4)),x.setAttribute("aDim",new Tt(c,1)),x.setAttribute("uv",new Tt(u,2)),x.setIndex(d),x.computeVertexNormals();let p=(E,P)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${E} = vec3(${E}.x, c * ${E}.y - s * (${E}.z - ${P}), s * ${E}.y + c * (${E}.z - ${P}) + ${P}); }`,g={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:$f,uWet:au,...va},vertexNormal:p("objectNormal","0.")},f=ce(new he({normalMap:t.normal,normalScale:new ne(.72,.72),roughness:.4,side:de}),{...g,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${p("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${Zf}
${su}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = jMoult(mix(skin, tint, vTint.a), vNormalMapUv.y * .62, vNormalMapUv, hk) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld);"}),v=new Qt(x,f);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=f.userData.depth,v.userData.jaw=s;let M=[],y=[];for(let E=0;E<=16;E++){let P=E/16*.955,S=P>.86?Math.sqrt(Math.max(0,1-((P-.86)/.14)**2)):1;for(let C=0;C<=8;C++){let L=C/4-1;if(M.push(L*e(P)*S*.93,(a?1:-1)*((1-L*L)*(a?.1:.05)*S+.004)+(P-.5)*.012,-.06+P*1.06),E<16&&C<8){let T=E*9+C;y.push(T,T+1,T+9,T+1,T+10,T+9)}}}let _=new Ht;_.setAttribute("position",new Tt(M,3)),_.setIndex(y),_.computeVertexNormals(),v.add(new Qt(_,ce(new he({color:14191238,roughness:.32,side:de}),{...g,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:p("transformed",".12")})));let w=[],A=new jr(.0085,.06,5);A.translate(0,.03,0);let R=ce(new he({color:15985362,roughness:.3}),{tag:"tooth"});for(let E=0;E<9;E++)for(let P of[-1,1]){let S=.5+E*.05,C=new Qt(A,R),L=S>.86?Math.sqrt(1-((S-.86)/.14)**2):1;C.position.set(P*e(S)*L*.84,0,-.06+S*1.06),C.rotation.x=a?Math.PI+.5:-.5,C.scale.setScalar(E>5?1.25:1),w.push(C)}let b=new Ae;return b.add(...w),v.userData.teeth=b,b.visible=!1,v}function jf(a){let t=ce(new he({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",uniforms:va,vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye; uniform vec4 uMoult;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(mix(vec3(.004), iris, slit), vec3(.30, .37, .42) * (.9 + .1 * slit), uMoult.w * .86); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), mix(vec3(.07, .24, .03), vec3(.13, .16, .10), uMoult.w), lid); }`}),e=new Qt(new Ki(.058,24,18),t);return e.position.set(a*.2,.122,.64),e.rotation.set(-.14,a*1.18,0,"YXZ"),e}var Xh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(qe),this.pz=new Float32Array(qe),this.p3=new Float32Array(qe*6),this.here=new Float32Array(6),this.high=0,this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=mv(),this.build(300),this.moult=new Wh(this)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Ht,n=[],s=Tr+1,r=(l,c)=>{let u=new ie(new Float32Array(l*c),c);return u.setUsage(ri),u};i.setAttribute("position",r((e+1)*s,3)),i.setAttribute("normal",r((e+1)*s,3)),i.setAttribute("uv",r((e+1)*s,2)),i.setAttribute("aTouch",r((e+1)*s,1));for(let l=0;l<e;l++)for(let c=0;c<Tr;c++){let u=l*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(l,c)=>{let u=c/Tr*ut,d=_=>{let w=-Math.cos(_),A=-Math.sin(_),R=w<0?.74:1,b=1+.055*Math.pow(Math.max(0,w),6);return[A*(1.03+.03*Math.max(0,-w)),Math.sign(w)*Math.pow(Math.abs(w),w<0?.8:1)*R*b]},[m,x]=d(u),p=d(u-.02),g=d(u+.02),f=p[1]-g[1],v=g[0]-p[0],M=Math.hypot(f,v)||1,y=f*m+v*x<0?-1:1;return{x:m,y:x,nx:f/M*y,ny:v/M*y}}),this.material||(this.material=ce(new he({normalMap:this.textures.normal,normalScale:new ne(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:au,uSunk:this.steady={value:0},...xa,...va},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${Zf}
${su}
${Gf}`,vertex:`vTouch = aTouch; { float d = max(0., ${mt} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jMoult(jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv), vNormalMapUv.y * .62, vNormalMapUv, texture2D(uScale, vNormalMapUv)); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv) * (1. - .82 * vTouch * vTouch);",normal:`#include <normal_fragment_maps>
if (wFlat > 0.) normal = normalize(mix(normal, nonPerturbedNormal, wFlat)); if (wUp != 0. && wEdge < .5) normal = wBump(normal, wUp);`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .19, wGloss * .85); if (wEdge > .5) roughnessFactor = .9;"})),this.mesh=new Qt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Ht,h=[];o.setAttribute("position",r((e+1)*5,3)),o.setAttribute("color",r((e+1)*5,4));for(let l=0;l<e;l++)for(let c=0;c<4;c++){let u=l*5+c;h.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(h),this.shade=new Qt(o,new On({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Ae,this.upper=new Ae,this.lower=new Ae;let t=this.upperShell=Yf(!0,this.textures),e=this.lowerShell=Yf(!1,this.textures),i=(l,...c)=>{let u=new Ae;u.position.z=-.12,l.position.z=.12,u.add(...c),l.add(u)};i(this.upper,jf(1),jf(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Ht;s.setAttribute("position",new ie(new Float32Array(n*2*6),3));let r=[];for(let l=0;l<2;l++)for(let c=0;c<n-1;c++){let u=(l*n+c)*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(r),this.tongueMesh=new Qt(s,new On({color:1512220,side:de})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new Yr(1,24),h=new Float32Array(o.attributes.position.count*4);h[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ie(h,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.held=null,this.wary3=this.giving=!1,this.given?.fill(0),this.dodge?.fill(0),this.p3.fill(0),this.here.fill(0),this.route=null,this.high=this.hang=0,this.way3=null,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,r=t,o=e;for(let h=0;h<qe;h++){let l=(qe-h)%qe;this.px[l]=r,this.pz[l]=o,s=i+Math.sin(-h*ni*ut/7.4)*.62*N(0,2,h*ni),r-=Math.cos(s)*ni,o-=Math.sin(s)*ni}this.trail.clear(),this.moult.reset()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;if(this.high>.5&&this.way3){let e=this.head.position,i=this.way3;return{x:e.x+i.x*t,y:e.y+i.y*t,z:e.z+i.z*t}}return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*W(.63,1,N(.2,Math.min(5.5,this.length*.3),t))*Math.pow(Q((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let r of this.bulges){let o=(t-r.s)/r.w;n+=r.size*Math.exp(-o*o)*N(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let h=this.rem>1e-5?t/this.rem:0;return e.x=W(this.pos.x,this.px[this.at],h),e.z=W(this.pos.z,this.pz[this.at],h),e}let i=Math.min((t-this.rem)/ni,qe-2),n=i|0,s=i-n,r=(this.at-n+qe)%qe,o=(r-1+qe)%qe;return e.x=W(this.px[r],this.px[o],s),e.z=W(this.pz[r],this.pz[o],s),e}path3(t,e){this.path(t,e);let i=this.p3,n=this.here,s,r,o;if(t<=this.rem)s=-1,r=this.at,o=this.rem>1e-5?t/this.rem:0;else{let c=Math.min((t-this.rem)/ni,qe-2),u=c|0;o=c-u,s=(this.at-u+qe)%qe,r=(s-1+qe)%qe}let h=c=>W(s<0?n[c]:i[s*6+c],i[r*6+c],o);if(e.on=h(4),!(e.on>0))return e;e.y=h(0),e.nx=h(1),e.ny=h(2),e.nz=h(3),e.k=h(5);let l=Math.hypot(e.nx,e.ny,e.nz)||1;return e.nx/=l,e.ny/=l,e.nz/=l,e}ride(t,e){this.route={R:t,u:0,k:1,from:this.rem,ramp:e,end:(t.n-1)*ni},this.slack=this.amp=this.spin=0,this.stretch=1}along(t,e){let{R:i,ramp:n,end:s}=this.route,r=Q(t/ni,0,i.n-1.001),o=r|0,h=r-o,l=c=>W(i[c][o],i[c][o+1],h);return e.x=l("x"),e.z=l("z"),e[0]=l("y"),e[1]=l("nx"),e[2]=l("ny"),e[3]=l("nz"),e[4]=n>0?N(0,1.2,t):n<0?N(0,1.2,s-t):1,e[5]=l("k"),e}glide(t,e){let i=this.route,n=this.step3||(this.step3={}),s=i.u;for(i.u=Q(i.u+t,0,i.end),this.odometer+=i.u-s;i.u+i.from>=i.k*ni;){this.along(i.k*ni-i.from,n),this.at=(this.at+1)%qe,this.px[this.at]=n.x,this.pz[this.at]=n.z;for(let o=0;o<6;o++)this.p3[this.at*6+o]=n[o];i.k++}for(;i.u+i.from<(i.k-1)*ni;)this.at=(this.at-1+qe)%qe,i.k--;this.rem=i.u+i.from-(i.k-1)*ni,this.along(i.u,n),this.pos.x=n.x,this.pos.z=n.z;for(let o=0;o<6;o++)this.here[o]=n[o];let r=this.way3;return r&&Math.hypot(r.x,r.z)>.35&&(this.heading=this.travel=vh(this.heading,Math.atan2(r.z,r.x),5*e)),i.u>=i.end-1e-4}land(){let t=this.route,e=t.R,i=e.n-1;this.heading=this.travel=this.headYaw=Math.atan2(e.z[i]-e.z[i-6],e.x[i]-e.x[i-6]),this.route=null,this.here.fill(0),this.here[0]=this.terrain.height(this.pos.x,this.pos.z),this.here[2]=1}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get steepest(){return Math.max(.7,this.steep||0)}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,r=Math.sin(t)*n,o=9;for(let h=0;h<qh.length;h+=2)o=Math.min(o,this.terrain.clearance(e+s*qh[h],i+r*qh[h])-qh[h+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),r=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+r)return this.side=0,{goal:t,clear:1};let h=(d,m)=>{let x=this.pos.x,p=this.pos.z,g=this.heading,f=Math.min(0,o.clearance(x,p)-r+.02),v=Math.min(0,this.headSpace(g));for(let M=1;M<=s;M++){g+=Q(Wt(d-g),-n/m,n/m),x+=Math.cos(g)*n,p+=Math.sin(g)*n;let y=o.clearance(x,p)-r+.02,_=this.headSpace(g,x,p);if(y<f-.001||_<v-.001)return(M-1)/s;f=Math.min(0,y),v=Math.min(0,_)}return 1},l=-1,c=t,u=0;for(let d of[e,this.tightest]){for(let m=0;m<=20;m++)for(let x of m?[this.side||1,-(this.side||1)]:[0]){let p=t+x*m*.155,g=h(p,d),f=g-m*.004-(x&&x!==this.side?.03:0)+(g<.2?.2*Math.min(0,this.headSpace(p)):0);if(f>l&&(l=f,c=p,u=g,x&&(this.turning=x)),g===1&&(!m||x===this.side||!this.side))return this.side=m?x:0,{goal:p,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:r=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let h=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),l=e??this.travel,c=1;if(o&&this.withdraw(t,l,i))return;if(o&&this.speed>.02||o&&i>0){let g=this.feel(l,h);if((g.goal!==l||g.tight)&&(e=l=g.goal,g.tight&&(h=this.tightest,i=Math.min(i,3.2),n=6)),i*=N(0,.5,g.clear),this.trapped=g.clear<.2&&this.speed<.5?(this.trapped||0)+t:g.clear>.6?0:this.trapped,g.clear<.6&&this.trapped>.12){let f=t*1.8;this.back(f),this.bend(l,f*1.5),this.travel=this.heading}c=N(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=bt(this.speed,i,i>this.speed?r:r*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=bt(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/h);let u=e==null?0:Wt(l-this.travel),d=Q(u*7,-n,n);this.spin=bt(this.spin,d,14,t),this.travel=Wt(this.travel+this.spin*t);let m=6.2+this.girth*3.4;this.phase+=this.speed*t*ut/m,this.amp=bt(this.amp??0,s*(1-.75*N(.25,1.3,Math.abs(u)))*N(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,p=this.speed*t;for(;p>1e-6;){let g=Math.min(p,ni*.8);this.bend(x,g),this.advance(Math.cos(this.heading)*g,Math.sin(this.heading)*g,o),p-=g}Math.abs(Wt(this.travel-this.heading))>.9&&(this.travel=Wt(this.heading+Q(Wt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=bt(this.speed,3.4,6,t);let s=this.speed*t,r=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+Q(Wt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==r&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],r=Math.hypot(this.pos.x-n,this.pos.z-s);if(r>i){this.pos.x+=(n-this.pos.x)/r*i,this.pos.z+=(s-this.pos.z)/r*i,this.rem=r-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=r,this.at=(this.at-1+qe)%qe}}bend(t,e){this.heading=Wt(this.heading+Q(Wt(t-this.heading),-e/this.tightest,e/this.tightest));let i=this.behind||(this.behind={}),n=this.girth*2;this.path(n,i);let s=this.pos.x-i.x,r=this.pos.z-i.z;if(s*s+r*r>.04){let o=Math.atan2(r,s),h=n/this.tightest*.62;this.heading=Wt(o+Q(Wt(this.heading-o),-h,h))}}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let h=this.pos.x-n,l=this.pos.z-s,c=Math.hypot(h,l),u=Math.hypot(t,e);if(c>.002&&h*Math.cos(this.heading)+l*Math.sin(this.heading)<-.3*c){this.pos.x=n,this.pos.z=s,this.back(Math.min(c,.12),this.slack>1.1);return}c>u*.2&&this.bend(Math.atan2(l,h),u*1.5),c>u&&(this.pos.x=n+h/c*u,this.pos.z=s+l/c*u)}if(i&&this.blocked){let h=this.behind||(this.behind={}),l=this.pos.x,c=this.pos.z,u=Math.hypot(l-n,c-s);this.pos.x=n,this.pos.z=s,this.path(this.girth*2,h);let d=n-h.x,m=s-h.z;if(u>1e-5&&d*d+m*m>.04){let x=Math.atan2(m,d),p=Wt(Math.atan2(c-s,l-n)-x),g=x+Q(p,-.85,.85),f=u*Math.max(0,Math.cos(p-Q(p,-.85,.85)));if(f<u*.2){this.back(Math.min(u,.12),this.slack>1.1);return}this.pos.x=n+Math.cos(g)*f,this.pos.z=s+Math.sin(g)*f}else this.pos.x=l,this.pos.z=c}let r=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=r,this.drag+=r;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=ni;){let h=ni/o,l=W(this.px[this.at],this.pos.x,h),c=W(this.pz[this.at],this.pos.z,h);this.at=(this.at+1)%qe,this.px[this.at]=l,this.pz[this.at]=c,this.p3.set(this.here,this.at*6),o-=ni}this.rem=o}get gather(){let t=Math.min(qf,this.length*.55),e=t/Xf/ut/(this.girth*1.75),i=1,n={},s={};for(let r=0;r<t;r+=.75)this.path(r,n),this.path(r+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*W(.2,1,N(.7,.97,i))}touches(t,e,i,n){let s={};for(let r=n;r<this.length-.4;r+=.2)if(this.path(r,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(r)*.8)**2)return r;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=bt(this.swim||0,N(-.12,-.42,this.terrain.over(e.x,e.z)-mt),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=bt(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?bt(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),au.value=Math.max(this.wetness,te.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=bt(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=bt(this.lift,this.liftTo,7,t),this.stretch=bt(this.stretch,1,4.5,t),!this.high&&this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t),this.shed=this.moult.update(t)||this.shed;let i={};for(let n=0;n<this.length;n+=.7)this.path3(n,i),!(i.on>.5&&i.y>this.terrain.height(i.x,i.z)+.4)&&this.trail.press(i.x,i.z,this.radius(n)+.75,Q(this.radius(n)*2.2))}dive(t){let e=this.snout,i=mt-Math.max(this.terrain.over(e.x,e.z),this.terrain.over(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,r=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=bt(this.fall,Q((r-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=Q(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=N(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,r=this.r,o=this.s,h=this.slack,l=Math.min(qf,i*.55),c=l/(l+h),u={},d=this.terrain,m=Xf,x=(l+h)*c/m,p=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*N(0,.7,h),g=Math.cos(this.headYaw),f=Math.sin(this.headYaw);for(let B=0;B<=e;B++){let q=B/e,G=i*(q*.82+q*q*.18);o[B]=G,r[B]=this.radius(G),this.path((G<l+h?G*c:G-h)*this.stretch,u),n[B*3]=u.x,n[B*3+2]=u.z}let v=this.tree||(this.tree=new Float32Array(4096*8)),M=this.free||(this.free=new Uint8Array(4096));if(this.climbing=!1,M.fill(0),this.high||this.route||this.climbed){for(let B=0;B<=e;B++){let q=B*8,G=o[B];if(this.path3(G<l+h?G*c:G-h,u),v[q+6]=u.on,!(u.on>0))continue;this.climbing=!0;let tt=r[B]*An,it=this.hang*(1-u.k)*Math.max(0,1-G/2.6)**2,F=this.time;v[q]=u.x+u.nx*tt+it*zt(F*.33,41)*.26,v[q+1]=u.y+u.ny*tt+it*zt(F*.27,47)*.14,v[q+2]=u.z+u.nz*tt+it*zt(F*.31,53)*.26,v[q+3]=u.nx,v[q+4]=u.ny,v[q+5]=u.nz,v[q+7]=u.k,u.on>.5&&u.y>d.height(u.x,u.z)+.8&&(M[B]=1)}this.climbed=this.climbing}if(this.high=this.climbing?v[6]:0,h>.02){let B=[],q=[];for(let G=0;G<=e&&o[G]<l+h;G++){let tt=Math.max(2,Math.round(.7*e/i)),it=Math.max(0,G-tt),F=Math.min(e,G+tt),ct=n[it*3]-n[F*3],xt=n[it*3+2]-n[F*3+2],vt=Math.hypot(ct,xt)||1,gt=o[G]/(l+h),Vt=p*Math.sin(gt*m*ut)*N(0,.25,gt)*N(1,.75,gt);Vt=this.fit(G,tt,Vt),B.push(-xt/vt*Vt),q.push(ct/vt*Vt)}B.forEach((G,tt)=>{n[tt*3]+=G,n[tt*3+2]+=q[tt]})}{let B=this.deep||(this.deep=new Float32Array(4096)),q=!1;for(let G=0;G<=e;G++)B[G]=N(-.15,-.5,Math.max(d.groundHeight(n[G*3],n[G*3+2]),d.backs?.length?d.back(n[G*3],n[G*3+2]):-99)-mt),q||(q=B[G]>0);if(this.floating=q,q){let G=[],tt=.35+.65*N(.3,3,this.speed);for(let it=0;it<=e;it++){if(!B[it]){G.push(0,0);continue}let F=Math.max(0,it-1)*3,ct=Math.min(e,it+1)*3,xt=n[F]-n[ct],vt=n[F+2]-n[ct+2],gt=Math.hypot(xt,vt)||1,Vt=B[it]*tt*(.1+.2*o[it]/i)*N(1,4,o[it])*Math.sin(o[it]*1.25-this.stroke)*(1-this.dead),Et=this.fit(it,9,Vt);G.push(-vt/gt*Et,xt/gt*Et)}for(let it=0;it<=e;it++)n[it*3]+=G[it*2],n[it*3+2]+=G[it*2+1]}}let y=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(y,Math.min(y*2.1,i*.46)),w=B=>{let q=2;for(;q<e-3&&o[q]<B;)q++;return q},A=B=>{let q=n[B*3],G=n[B*3+2],tt=n[(B+2)*3]-n[(B-2)*3],it=n[(B+2)*3+2]-n[(B-2)*3+2],F=Math.min(o[B],Math.hypot(q-this.pos.x,G-this.pos.z)*1.15),ct=F/(Math.hypot(tt,it)||1);return[q,G,tt*ct,it*ct,F]},R=B=>{let[q,G,tt,it,F]=A(B),ct=this.pos.x,xt=this.pos.z,vt=Math.atan2(-f,-g),gt=0;for(let Vt=1;Vt<=12;Vt++){let Et=Vt/12,Lt=ya(this.pos.x,-g*F,q,tt,Et),ae=ya(this.pos.z,-f*F,G,it,Et),jt=Math.atan2(ae-xt,Lt-ct);gt=Math.max(gt,Math.abs(Wt(jt-vt))/Math.max(.02,Math.hypot(Lt-ct,ae-xt))*this.girth*.72),vt=jt,ct=Lt,xt=ae}return gt},b=y,E=1e9;for(let B=0;B<=5;B++){let q=W(y,_,B/5),G=R(w(q))+B*.02;if(G<E&&(E=G,b=q),G<.42)break}this.reach=t&&this.reach?this.reach+Q((b-this.reach)*6,-1.6,1.6)*t:b;let P=this.nk=w(Q(this.reach,y,_)),S=o[P];{let[B,q,G,tt,it]=A(P),F=1;for(let ct=0;ct<P;ct++){let xt=o[ct]/S;n[ct*3]=ya(this.pos.x,-g*it,B,G*F,xt),n[ct*3+2]=ya(this.pos.z,-f*it,q,tt*F,xt)}}this.ease(h>.02?12:5),this.part(),this.press(t),this.ease(this.aside_?5:1),this.part(),this.held&&this.grasp();let C=this.held,L=d.hulk?.grip?d.hulk:null,T=this.gums||(this.gums={});for(let B=0;B<=e;B++){let q=n[B*3],G=n[B*3+2],tt=Math.max(0,B-1)*3,it=Math.min(e,B+1)*3,F=n[tt]-n[it],ct=n[tt+2]-n[it+2],xt=Math.hypot(F,ct)||1,vt=r[B]*.6/xt,gt=Math.max(d.height(q,G),d.height(q-ct*vt,G+F*vt)-r[B]*.16,d.height(q+ct*vt,G-F*vt)-r[B]*.16);if(s[B]=gt+r[B]*.7,L){let Vt=this.sill||(this.sill=new Float32Array(4096));Vt[B]=Math.abs(o[B]-L.grip.s)<L.grip.room&&L.mouth(q,G,T)&&T.past<r[B]*.86?T.floor+Math.sqrt((r[B]*.86)**2-T.past**2):-99}if((this.bed||(this.bed=new Float32Array(4096)))[B]=s[B],d.backs?.length&&!M[B]&&(this.bed[B]=Math.max(s[B],d.back(q,G)+r[B]*.8,d.back(q-ct*vt,G+F*vt)+r[B]*.6,d.back(q+ct*vt,G-F*vt)+r[B]*.6)),this.floating){let Vt=o[B],Et=N(.4,3.4,Vt),Lt=mt+W(.13*this.headLength,-r[B]*(.5+.22*Vt/i+.22*this.rest),Et)+(.022+.02*Et)*Math.sin(this.time*1.7-Vt*.75)-this.dead*.25*Et;this.under&&(this.sink[B]=Math.min(this.sink[B],Math.max(0,Lt-s[B]))),s[B]=Math.max(s[B],Lt-(this.under?this.sink[B]:0))}}if(L){let B=this.sill;for(let q=0;q<=e;q++)if(!(B[q]<-90))for(let G of[-1,1])for(let tt=q;tt>=0&&tt<=e;tt+=G){let it=Math.abs(o[tt]-o[q]),F=Math.min(B[q]-it*it*.34/r[q],n[tt*3+1]+(t?t*15:9));if(it>1.8)break;F>this.bed[tt]&&(this.bed[tt]=F),F>s[tt]&&(s[tt]=F)}}if(this.sunk>0||this.under){let B=this.sink||(this.sink=new Float32Array(4096)),q=this.sinkS||(this.sinkS=new Float32Array(4096)),G=this.sinkWas||(this.sinkWas=new Float32Array(4096)),tt=Math.max(0,this.odometer-(this.sunkAt??this.odometer));G.set(B);let it=0;for(let F=0,ct=0;F<=e;F++){let xt=o[F]-tt;for(;ct<e-1&&q[ct+1]<xt;)ct++;let vt=xt<=0?this.sunk:W(G[ct],G[ct+1],Q((xt-q[ct])/(q[ct+1]-q[ct]||1))),gt=this.sunk+3*N(1.5,9,o[F])*N(.2,1,this.sunk);B[F]=vt+(gt-vt)*(1-Math.exp(-t*5/(1+o[F]*.5))),it=Math.max(it,B[F])}B[0]=this.sunk,q.set(o),this.under=it>.004,this.under||B.fill(0)}this.sunkAt=this.odometer;let I=this.base||(this.base=new Float32Array(e+1));I.set(s);let z=this.overlap?this.crest(this.peaks||(this.peaks=[])):-99,U=this.steep=(d.backs||[]).reduce((B,q)=>Math.max(B,W(1,.62,N(-4,0,q.gap??0))),.62);if(z>-90&&(this.bed[0]=Math.max(this.bed[0],z)),!this.floating&&d.backs?.length)for(let B=0;B<=e;B++)s[B]=Math.max(s[B],this.bed[B]);if(this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let B=e;B>=0;B--){let q=n[B*3],G=n[B*3+2],tt=s[B];for(let it=B+4;it<=e;it+=2){if(o[it]-o[B]<r[B]*5+1||M[B]||M[it])continue;let F=n[it*3]-q,ct=n[it*3+2]-G,xt=r[B]+r[it]+(o[B]<1.5?this.speed*.05:0),vt=F*F+ct*ct;if(vt<xt*xt){let gt=s[it]+Math.sqrt(1-vt/(xt*xt))*(r[B]*.7+r[it]*1.02);gt>tt&&(tt=gt)}}s[B]=tt,B<e&&(s[B]=Math.max(s[B],s[B+1]-(o[B+1]-o[B])*U))}this.overlap&&(s[0]=this.climb(s[0]),z>-90&&this.brow.push(...this.peaks));for(let B=1;B<=e;B++)s[B]=Math.max(s[B],s[B-1]-(o[B]-o[B-1])*U)}let O=this.floating&&this.overlap,X=this.lifts||(this.lifts=new Float32Array(e+1)),Z=this.was||(this.was=new Float32Array(e+1)),et=this.wasS||(this.wasS=new Float32Array(e+1)),ht=this.odometer-(this.seen??this.odometer),dt=t&&!O?1-Math.exp(-(this.dart?34:h>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let B=0,q=0;B<=e;B++){let G=o[B]-ht;for(;q<e-1&&et[q+1]<G;)q++;let tt=G<=0||!et[e]?0:Q((G-et[q])/(et[q+1]-et[q]||1)),it=G<=0?Z[0]:W(Z[q],Z[q+1],tt);X[B]=it+(s[B]-I[B]-it)*dt,s[B]=I[B]+X[B]}let ft=this.rests||(this.rests=new Float32Array(e+1));ft.set(s),Z.set(X),et.set(o);{let B=this.tmp;B.set(s);for(let q=0;q<=e;q++){let G=.42/r[q];for(let tt of[-1,1])for(let it=q+tt;it>=0&&it<=e;it+=tt){let F=Math.abs(o[it]-o[q]);if(F>1.3)break;let ct=B[it]-F*F*G;ct>s[q]&&(s[q]=ct)}}}this.raw.set(s);let $=this.tmp,nt=Math.round(Q((.2/(i/e))**2*2,5,24));for(let B=0;B<nt;B++){$.set(s);for(let q=1;q<e;q++)s[q]=$[q-1]*.25+$[q]*.5+$[q+1]*.25}for(let B=0;B<=e;B++)s[B]=Math.max(s[B],this.raw[B]-.035);if(O)for(let B=0;B<3;B++){this.apart(),this.bound(),$.set(s);for(let q=1;q<e;q++)s[q]=Math.max(this.bed[q],$[q-1]*.25+$[q]*.5+$[q+1]*.25)}O&&(t&&this.calm(t),ft.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let B=0;B<=e;B++)o[B]<3.6&&(s[B]+=this.lift*(1-o[B]/3.6)**2);{let B=w(y),q=o[B],G=s[0],tt=s[B],it=(s[B+2]-s[B-2])/(o[B+2]-o[B-2])*q,F=-Math.tan(this.pitch)*q;for(let ct=1;ct<B;ct++){let xt=Math.max(ya(G,F,tt,it,o[ct]/q),ft[ct]-r[ct]*.12);s[ct]=O?Math.min(xt,ft[ct]+this.lift*(1-o[ct]/3.6)**2+r[ct]*.12+Math.max(0,.5-o[ct])*.3):xt}}if(C&&C.k>0){let B=1;for(;B<e-1&&o[B]<C.s;)B++;let q=s[B];for(let G=1;G<=e;G++){let tt=o[G]-C.s,it=Math.abs(tt),F=C.k*(1-N(C.half,C.half+2.4,it))*N(0,1,o[G]);F>0&&(s[G]=Math.max(this.bed[G],W(s[G],it<C.half?C.y:C.y+(s[G]-q)*N(C.half,C.half+1.6,it),F)))}}if((L||C||this.wary3)&&this.spare(t,!!(L||C)),this.climbing)for(let B=0;B<=e;B++){let q=B*8,G=v[q+6];G>0&&(n[B*3]=W(n[B*3],v[q],G),n[B*3+2]=W(n[B*3+2],v[q+2],G),s[B]=W(s[B],v[q+1],G))}for(let B=0;B<=e;B++)n[B*3+1]=s[B];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let r=n*(1+.6*N(0,3,this.s[s]));e[s]=Math.max(this.bed[s],Q(e[s],i[s]-r,i[s]+r))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let r=0;r<this.met;r+=3){let o=s[r],h=s[r+1],l=s[r+2]-(e[o]-e[h]);if(l<=0)continue;let c=t?0:Math.min(Math.max(0,e[h]-i[h])*n[h],l*(.5+.4*N(-.9,-.3,e[o]-mt)));e[h]-=c,e[o]+=l-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,r=this.s,o=this.bed,h=this.deep,l=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,d=this.brow||(this.brow=[]),m=0;d.length=0;let x=this.layN===e,p=this.odometer-(this.laid??this.odometer);for(let v=0,M=0;v<=e;v++){let y=r[v]-p;if(!x||y<=0){l[v]=x?this.lay[0]:n[v];continue}for(;M<e-1&&this.layS[M+1]<y;)M++;l[v]=W(this.lay[M],this.lay[M+1],Q((y-this.layS[M])/(this.layS[M+1]-this.layS[M]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let M=0;M<=e;M++){let y=W(1,v,h[M]*N(.3,2,r[M]));n[M]=Math.max(o[M],W(l[M],n[M],y))}}let g=(v,M,y)=>{c[m++]=v,c[m++]=M,c[m++]=y};for(let v=0;v<=e;v+=2)for(let M=v+4;M<=e;M+=2){if(r[M]-r[v]<s[v]*5+1||this.free[v]||this.free[M])continue;let y=s[v]+s[M]+.04,_=i[M*3]-i[v*3];if(_>y||_<-y)continue;let w=i[M*3+2]-i[v*3+2],A=_*_+w*w;A>=y*y||g(v,M,Math.sqrt(1-A/(y*y))*(s[v]*.74+s[M]*1.02))}{let v=0;for(;v<e&&r[v]<this.girth*5+1;)v++;let M=Math.cos(this.headYaw),y=Math.sin(this.headYaw),_=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let w=0;w<=_;w+=.12){let A=w/u,R=u*(A<.6?.3:A<1?W(.3,.14,(A-.6)/.4):.24),b=i[0]+M*w,E=i[2]+y*w;for(let P=v;P<=e;P+=2){if(this.free[P])continue;let S=R+s[P]+.03,C=i[P*3]-b,L=i[P*3+2]-E,T=C*C+L*L;if(T>=S*S)continue;let I=Math.sqrt(1-T/(S*S))*(R*.6+s[P]+.03),z=Math.tan(Q(this.pitch,-.6,.6))*Math.min(w,u);g(0,P,I-Math.max(0,w-u)*.5-z),w<=u&&d.push(w,P,I)}}}this.met=m,this.known=x;for(let v=0;v<14;v++){let M=v>7;this.apart(M),this.bound();for(let y=0;y<=e;y++)n[y]=Math.max(o[y],h[y]>.5?Math.min(n[y],mt+.8):n[y]);if(M||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(r[y]-r[y-1])*this.steepest);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(r[y+1]-r[y])*this.steepest)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(r[y]-r[y-1])*this.steepest));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(r[y+1]-r[y])*this.steepest))}}let f=0;for(let v=0;v<d.length;v+=3)d[f++]=d[v],d[f++]=n[d[v+1]]+d[v+2];d.length=f,d.push(...this.peaks)}crest(t){let e=this.terrain,i=this.headLength,n=Math.cos(this.headYaw),s=Math.sin(this.headYaw),r=i*1.05+1.1+this.speed*.3,o=this.pos.x,h=this.pos.z;t.length=0;let l=-99,c=e.hulk,u=e.backs?.length?e.backs:c?[c]:null;if(!u||this.high)return l;for(let d of u.includes(c)||!c?u:[...u,c])if(!(Math.hypot(d.x-o,d.z-h)>7*d.size+r||!d.grounded&&this.y[0]<d.axis(o,h)))for(let m=0;m<=r;m+=.12){let x=m/i,p=i*(x<.6?.3:x<1?W(.3,.14,(x-.6)/.4):.2),g=o+n*m,f=h+s*m,v=Math.max(d.crown(g,f),d.crown(g-s*p*.7,f+n*p*.7),d.crown(g+s*p*.7,f-n*p*.7));if(v<-90)continue;let M=v+p*.6+.03;m<=i&&t.push(m,M),l=Math.max(l,M-m*.75)}return l}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,r=this.rings,o=this.headLength,h=Math.cos(this.headYaw),l=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let d=0;for(;d<r&&s[d]<this.girth*5+1;)d++;let m=this.ahead?0:Q(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],p=e[2],g=this.headYaw;for(let f=0;f<=c;f+=.12){f<=o?(x=e[0]+h*f,p=e[2]+l*f):(g+=m*.12,x+=Math.cos(g)*.12,p+=Math.sin(g)*.12);let v=f/o,M=o*(v<.6?.3:v<1?W(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let _=d;_<=r;_+=2){if(this.free[_])continue;let w=e[_*3]-x,A=e[_*3+2]-p,R=M+n[_]+.03,b=w*w+A*A;b<R*R&&(y=Math.max(y,Math.max(i[_],e[_*3+1]||0)+Math.sqrt(1-b/(R*R))*(M*.6+n[_]+.03)))}y<-8||(f<=o&&u.push(f,y),t=Math.max(t,y-f*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let r=0;r<=9;r++)for(let o of r?[this.swerve||1,-(this.swerve||1)]:[1]){let h=t+o*r*.22,l=this.pos.x,c=this.pos.z,u=this.travel,d=0;for(;d<e&&(u+=Q(Wt(h-u),-.3,.3),l+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(l,c,this.girth+.3,s));d+=.6);if(d-r*.05>i&&(i=d-r*.05,n=h,r&&(this.turned=o)),d>=e)return this.swerve=r?o:0,h}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,r=Q(t,e,s-e),o=(r-e)*3,h=r*3,l=(r+e)*3,c=n[h]-n[o],u=n[h+2]-n[o+2],d=n[l]-n[h],m=n[l+2]-n[h+2],x=(Math.hypot(c,u)+Math.hypot(d,m))/2||1,p=Math.abs(Math.atan2(c*m-u*d,c*d+u*m))/x,g=Math.min(Math.max(0,this.terrain.still(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,p));return g*Math.tanh(i/Math.max(g,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),r=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let h=1;h<e;h++){let l=Math.min(s,h,e-h),c=(h-l)*3,u=h*3,d=(h+l)*3,m=i[u]-i[c],x=i[u+2]-i[c+2],p=i[d]-i[u],g=i[d+2]-i[u+2],f=Math.hypot(m,x),v=Math.hypot(p,g),M=Math.abs(Math.atan2(m*g-x*p,m*p+x*g))/((f+v)/2||1)*n[h],y=.55*N(.62,1.1,M);r[h*2]=i[u]+((i[c]+i[d])/2-i[u])*y,r[h*2+1]=i[u+2]+((i[c+2]+i[d+2])/2-i[u+2])*y}for(let h=1;h<e;h++)i[h*3]=r[h*2],i[h*3+2]=r[h*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let r=1;r<=t;r++){let o=r*3,h=i[r]*1.03+.03-n.still(e[o],e[o+2]);h>0&&(n.away(e[o],e[o+2],s,!0),e[o]+=s.x*h,e[o+2]+=s.z*h)}}grasp(){let t=this.held,e=this.rings,i=this.c,n=this.s,s=1;for(;s<e-1&&n[s]<t.s;)s++;let r=this.free3||(this.free3={x:0,z:0});if(r.x=i[s*3],r.z=i[s*3+2],!(t.k>0))return;let o=this.gripped||(this.gripped=new Float32Array(8192)),h=2.2;for(let l of[-1,1]){let c=Math.atan2(-t.az*l,-t.ax*l),u=t.x-t.ax*(n[s]-t.s),d=t.z-t.az*(n[s]-t.s),m=0,x=i[s*3],p=i[s*3+2],g=u-x,f=d-p;l>0&&(o[s*2]=g,o[s*2+1]=f);for(let v=s+l;v>=0&&v<=e;v+=l){let M=Math.abs(n[v]-t.s),y=i[v*3],_=i[v*3+2],w=Math.hypot(y-x,_-p);if(m+=Wt(Math.atan2(_-p,y-x)-c-m),M<t.half+h){let R=c+m*N(t.half,t.half+h,M);u+=Math.cos(R)*w,d+=Math.sin(R)*w,g=u-y,f=d-_}x=y,p=_;let A=l<0?N(0,Math.min(3,t.s-t.half),n[v]):N(t.half+h+4,t.half+h*.6,M);o[v*2]=g*A,o[v*2+1]=f*A}}for(let l=0;l<=e;l++)i[l*3]+=o[l*2]*t.k,i[l*3+2]+=o[l*2+1]*t.k}press(t){let e=this.rings,i=this.c,n=this.beforehand||(this.beforehand=new Float32Array(8192)),s=this.given||(this.given=new Float32Array(8192)),r=t?t*9:99,o=this.giving;for(let l=0;l<=e;l++)n[l*2]=i[l*3],n[l*2+1]=i[l*3+2];if(this.shove(),!this.aside_&&!o)return;let h=0;for(let l=0;l<=e;l++){let c=l*2,u=i[l*3]-n[c]-s[c],d=i[l*3+2]-n[c+1]-s[c+1],m=Math.hypot(u,d),x=m>r?r/m:1;s[c]+=u*x,s[c+1]+=d*x,h=Math.max(h,Math.abs(s[c])+Math.abs(s[c+1])),i[l*3]=n[c]+s[c],i[l*3+2]=n[c+1]+s[c+1]}this.giving=h>.004,this.giving||s.fill(0)}shove(){let t=this.terrain.hulk,e=this.rings,i=this.c,n=this.s,s=this.r;if(this.crossed=this.aside_=!1,!t)return;t.press.x=t.press.y=t.press.z=0;let r=t.p,o=t.w,h=t.h,l=t.grounded?1:r.length-1,c=6.5*t.size,u=this.over||(this.over=new Float32Array(4096)),d=this.below||(this.below=new Float32Array(4096)),m=this.shift||(this.shift=new Float32Array(8192)),x=this.shoved||(this.shoved=new Float32Array(8192)),p=this.hit||(this.hit=new Float32Array(4096*6)),g=this.y,f=!1;for(let b=0;b<=e;b++){let E=i[b*3],P=i[b*3+2],S=b*6;if(p[S]=0,Math.abs(E-t.x)>c||Math.abs(P-t.z)>c)continue;let C=1,L=t.grip&&Math.abs(n[b]-t.grip.s)<t.grip.room;for(let T=L?1:0;T<l;T++){let I=r[T],z=r[T+1],U=z.x-I.x,O=z.z-I.z,X=Q(((E-I.x)*U+(P-I.z)*O)/(U*U+O*O+1e-6)),Z=E-I.x-U*X,et=P-I.z-O*X,ht=Math.hypot(Z,et),dt=W(o[T],o[T+1],X)+s[b]+.03,ft=ht/dt;ft>=C||(C=ft,p[S]=dt,p[S+1]=ht,p[S+2]=Z,p[S+3]=et,p[S+4]=W(I.y,z.y,X),p[S+5]=(W(h[T],h[T+1],X)+s[b]*.92)*Math.sign(U*et-O*Z||1),f=!0)}}if(!f)return;u.fill(-99,0,e+1),d.fill(99,0,e+1),x.fill(0,0,(e+1)*2);let v=0,M=0,y=0,_=0;for(let b=0;b<=e;b++){if(!p[b*6])continue;let E=b,P=0,S=0,C=0;for(;E<e&&p[(E+1)*6];)E++;for(let L=b;L<=E;L++){let T=L*6,I=Math.abs(p[T+5]),z=(g[L]-p[T+4])/I;L>b&&p[T+5]*p[T-1]<0&&p[T+1]<p[T]*.7&&P++,S+=z,C=Math.max(C,1-Math.hypot(p[T+1]/p[T],z))}if(this.floating&&(P||C<=.02||S/(E-b+1)>.3)){let L=S>=0;if(!L)for(let T=b;T<=E;T++){let I=T*6;if(p[I+4]-Math.abs(p[I+5])*Math.sqrt(1-Math.min(1,(p[I+1]/p[I])**2))<this.terrain.groundHeight(i[T*3],i[T*3+2])+s[T]*.6){L=S>-.25*(E-b+1);break}}for(let T=b;T<=E;T++){let I=T*6,z=Math.abs(p[I+5])*Math.sqrt(Math.max(0,1-(p[I+1]/p[I])**2));L?u[T]=p[I+4]+z:d[T]=p[I+4]-z,_+=Math.max(0,L?u[T]-g[T]:g[T]-d[T])*(L?-1:1)}this.crossed=!0}else{let L=0,T=0;for(let I=b;I<=E;I++){let z=I*6,U=p[z+1]||.001,O=1-U/p[z];L+=p[z+2]/U*O,T+=p[z+3]/U*O}{let I=Math.hypot(L,T)||1;L/=I,T/=I}for(let I=b;I<=E;I++){let z=I*6,U=Math.min(1,Math.abs((g[I]-p[z+4])/p[z+5])),O=p[z]*Math.sqrt(1-U*U),X=p[z+2],Z=p[z+3],et=X*L+Z*T,ht=Math.sqrt(Math.max(0,O*O-Math.max(0,X*X+Z*Z-et*et)))-et;p[z+1]>=O||ht<=0||(x[I*2]=L*ht,x[I*2+1]=T*ht,M-=x[I*2],y-=x[I*2+1],v++)}}b=E}let w=Math.max(1,e/this.length);if(t.press.y=Q(_/w,-.5,.5),!v)return;this.aside_=!0,t.press.x=M/Math.max(v,w),t.press.z=y/Math.max(v,w);let A=Math.max(1,Math.round(.3*e/this.length)),R=this.shoving||(this.shoving=new Float32Array(8192));m.set(x.subarray(0,(e+1)*2));for(let b=0;b<44;b++){for(let E=0;E<=e;E++){let P=Math.max(0,E-A)*2,S=Math.min(e,E+A)*2,C=E*2,L=m[C]*.4+(m[P]+m[S])*.3,T=m[C+1]*.4+(m[P+1]+m[S+1])*.3,I=Math.hypot(x[C],x[C+1]);if(I>0){let z=x[C]/I,U=x[C+1]/I,O=I-L*z-T*U;O>0&&(L+=z*O,T+=U*O)}R[C]=L,R[C+1]=T}m.set(R.subarray(0,(e+1)*2))}for(let b=0;b<=e;b++){let E=N(0,1.4,n[b]);i[b*3]+=m[b*2]*E,i[b*3+2]+=m[b*2+1]*E}}spare(t,e){let i=this.rings,n=this.c,s=this.y,r=this.dodge||(this.dodge=new Float32Array(4096*3)),o=this.dodged||(this.dodged=new Float32Array(4096*3)),h=Math.max(.02,t*7),l=0;for(let c=0;c<=i;c++)o[c*3]=n[c*3],o[c*3+1]=s[c],o[c*3+2]=n[c*3+2];e&&this.avoid();for(let c=0;c<=i;c++){let u=c*3,d=n[u]-o[u]-r[u],m=s[c]-o[u+1]-r[u+1],x=n[u+2]-o[u+2]-r[u+2],p=Math.hypot(d,m,x),g=p>h?h/p:1;r[u]+=d*g,r[u+1]+=m*g,r[u+2]+=x*g,l=Math.max(l,Math.abs(r[u])+Math.abs(r[u+1])+Math.abs(r[u+2])),n[u]=o[u]+r[u],n[u+2]=o[u+2]+r[u+2],s[c]=Math.max(this.bed[c],o[u+1]+r[u+1])}this.wary3=e||l>.004,this.wary3||r.fill(0)}avoid(){let t=this.terrain.hulk;if(!t?.solid)return;let e=this.rings,i=this.c,n=this.y,s=this.r,r=this.s,o=t.solid(),h=this.spared||(this.spared=new Float32Array(4096*3)),l=this.sparing||(this.sparing=new Float32Array(4096*3)),c=Math.max(1,Math.round(.25*e/this.length)),u=t.grip,d=this.held;for(let m=0;m<3;m++){let x=!1;for(let p=0;p<=e;p++){let g=p*3,f=i[g],v=i[g+2],M=u&&Math.abs(r[p]-u.s)<u.room,y=.2*N(this.headLength*1.4,this.headLength*.8,r[p]);if(h[g]=h[g+1]=h[g+2]=0,Math.abs(f-t.p[1].x)+Math.abs(v-t.p[1].z)>8*t.size||d&&d.k>.5&&Math.abs(r[p]-d.s)<d.half+.3)continue;let _=1;if(M&&t.mouth(f,v,this.gums)){let w=this.gums.roof-s[p]*.92-n[p];w<0&&(h[g+1]=w,x=!0)}for(let w of o){if(M&&w.jaw)continue;let A=w.bx-w.ax,R=w.bz-w.az,b=((f-w.ax)*A+(v-w.az)*R)/(A*A+R*R+1e-6),E=Q(b);if(M&&b<0)continue;let P=f-w.ax-A*E,S=v-w.az-R*E,C=W(w.wa,w.wb,E)+s[p]*.98+y,L=W(w.ha,w.hb,E)+s[p]*.94+y*(1+2*this.mouth),T=n[p]-W(w.ay,w.by,E),I=Math.hypot(P,S)/C,z=T/L,U=Math.hypot(I,z);if(U>=_)continue;_=U,x=!0;let O=W(w.ay,w.by,E)-L*Math.sqrt(Math.max(0,1-I*I))<this.bed[p],X=z>-.15||O,Z=Math.hypot(P,S)||.001,et=(X?1:-1)*L*Math.sqrt(Math.max(0,1-I*I))-T,ht=C*Math.sqrt(Math.max(0,1-Math.min(1,z*z)))-Z,dt=r[p]>1.3&&ht<Math.abs(et)*.8?1:0;h[g]=P/Z*ht*dt,h[g+2]=S/Z*ht*dt,h[g+1]=et*(1-dt)}}if(!x)return;l.set(h.subarray(0,(e+1)*3));for(let p=0;p<14;p++)for(let g=0;g<=e;g++){let f=Math.max(0,g-c)*3,v=Math.min(e,g+c)*3,M=g*3;for(let y=0;y<3;y++){let _=l[M+y]*.4+(l[f+y]+l[v+y])*.3,w=h[M+y];w>0?_=Math.max(_,w):w<0&&(_=Math.min(_,w)),l[M+y]=_}}for(let p=0;p<=e;p++){let g=p*3,f=N(0,1.4,r[p])*(d&&d.k>.5?N(d.half,d.half+.8,Math.abs(r[p]-d.s)):1),v=d&&d.k>.5?N(d.half,d.half+.8,Math.abs(r[p]-d.s)):1;i[g]+=l[g]*f,i[g+2]+=l[g+2]*f,n[p]=Math.max(this.bed[p],n[p]+l[g+1]*v)}}}bound(){if(!this.crossed)return;let t=this.y,e=this.bed;for(let i=0;i<=this.rings;i++)this.over[i]>-90?t[i]=Math.max(t[i],this.over[i]):this.below[i]<90&&(t[i]=Math.max(e[i],Math.min(t[i],this.below[i])))}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),r=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let h=0;h<=t;h++){r[h*2]=o;let l=e[h*3],c=e[h*3+1],u=e[h*3+2],d=n[h]*5+1,m=(n[h]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let p=e[x*3]-l;if(p>m||p<-m)continue;let g=e[x*3+2]-u;if(g>m||g<-m||Math.abs(i[x]-i[h])<d)continue;let f=e[x*3+1]-c;p*p+f*f+g*g<m*m&&(s[o++]=x)}r[h*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,r=this.r,o=this.eased,h=this.way||(this.way=new Float32Array(4096*3)),l=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),d=1;for(;d<t&&s[d]<5;)d++;for(let p=0,g=!0;p<14&&g;p++){let f=Math.max(1,u>>p%3);g=p%3<2&&p>2?g:!1;for(let v=1;v<d;v++){let M=Math.min(f,i-v),y=v*3,_=(v+M)*3,w=0,A=0,R=0,b=v-M;for(let L=0;L<3;L++){let T=b>=0?n[b*3+L]:n[L]-e[L]*b*c,I=n[y+L]-T,z=n[_+L]-n[y+L];o[y+L]=(T+n[_+L])/2,w+=I*z,A+=I*I,R+=z*z}A=Math.sqrt(A),R=Math.sqrt(R);let E=Q(w/(A*R||1),-1,1),P=.4+.22*N(2,4,s[v]),S=2*(1-E)*(4*r[v]*r[v])/((A+R)**2||1),C=S<P*P?0:.6*N(P,P*1.9,Math.sqrt(S))*N(0,.3,s[v])*N(0,1.2,s[d]-s[v])*(this.climbing?1-this.tree[v*8+6]*N(.6,1.5,s[v]):1);C>0&&(g=!0);for(let L=0;L<3;L++)o[y+L]=W(n[y+L],o[y+L],C)}for(let v=3;v<d*3;v++)n[v]=o[v]}{let p={},g=this.terrain;for(let f=1;f<d;f++){let v=f*3,M=(r[f]*1.03+.02-g.still(n[v],n[v+2]))*N(.1,.9,s[f])*(this.climbing?1-this.tree[f*8+6]:1);M>0&&(g.away(n[v],n[v+2],p,!0),n[v]+=p.x*M,n[v+2]+=p.z*M)}}for(let p=1;p<d;p++){let g=Math.max(this.terrain.over(n[p*3],n[p*3+2]),-9)+r[p]*.6;n[p*3+1]<g&&(n[p*3+1]=W(n[p*3+1],g,N(.1,.8,s[p])))}for(let p=0;p<4;p++){let g=n[0],f=n[1],v=n[2];for(let M=1;M<d;M++){let y=M*3,_=.25*N(0,.25,s[M])*N(0,.8,s[d]-s[M]),w=n[y],A=n[y+1],R=n[y+2];n[y]+=(g+n[y+3]-2*w)*_,n[y+1]+=(f+n[y+4]-2*A)*_,n[y+2]+=(v+n[y+5]-2*R)*_,g=w,f=A,v=R}}let m=Math.min(i-1,t+u*2);for(let p=0;p<=m;p++){let g=Math.max(0,p-1)*3,f=(p+1)*3,v=n[g]-n[f],M=n[g+1]-n[f+1],y=n[g+2]-n[f+2],_=Math.hypot(v,M,y)||1;h[p*3]=v/_,h[p*3+1]=M/_,h[p*3+2]=y/_}for(let p=0;p<2;p++){for(let g=0;g<3;g++){let f=0;for(let v=0;v<=m;v++)f+=h[v*3+g],l[v*3+g]=f}for(let g=0;g<t;g++){let f=Math.min(u,m-g),v=g-f-1,M=N(0,.5,s[t]-s[g]),y=0;for(let _=0;_<3;_++){let w=l[(g+f)*3+_]-(v>=0?l[v*3+_]:(v+1)*e[_]);o[g*3+_]=W(h[g*3+_],w/(2*f+1),M),y+=o[g*3+_]**2}y=Math.sqrt(y)||1;for(let _=0;_<3;_++)o[g*3+_]/=y}for(let g=0;g<t*3;g++)h[g]=o[g]}let x=[e[0]-h[0],e[1]-h[1],e[2]-h[2]];for(let p=0;p<t;p++){let g=1-N(.05,1.3,s[p]),f=0;for(let v=0;v<3;v++)h[p*3+v]+=x[v]*g,f+=h[p*3+v]**2;f=Math.sqrt(f)||1;for(let v=0;v<3;v++)h[p*3+v]/=f}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,r=this.terrain,o=this.headLength,h=this.head.matrix.elements,l=this.head.position,c=1-N(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=S=>1-N(.06*o,.06*o+.95,S),m=Math.min(16,this.length*.92),x=[h[8]/o,h[9]/o,h[10]/o],p=this.pin||(this.pin=new Float32Array(3)),g=1;for(;g<t-2&&s[g]<m;)g++;for(let S=0;S<3;S++)p[S]=l.getComponent(S)-e[S];for(let S=0;S<=g;S++){let C=1-N(0,1.9,s[S]),L=d(s[S])**3;for(let T=0;T<3;T++){let I=e[S*3+T]+p[T]*C;e[S*3+T]=W(I,l.getComponent(T)-x[T]*s[S],L)}}this.supple(g,x);for(let S=0;S<=t;S++)u[S]=W(n[S],Ps.w*o,d(s[S]));this.touching();let f=this.jaw||(this.jaw={}),v=this.mesh.geometry,M=v.attributes.aTouch.array,y=this.beside,_=v.attributes.position.array,w=v.attributes.normal.array,A=v.attributes.uv.array,R=this.shade.geometry.attributes.position.array,b=this.shade.geometry.attributes.color.array,E=this.section,P=Tr+1;for(let S=0;S<=t;S++){let C=Math.max(0,S-1)*3,L=Math.min(t,S+1)*3,T=e[C]-e[L],I=e[C+1]-e[L+1],z=e[C+2]-e[L+2],U=Math.hypot(T,I,z)||1;T/=U,I/=U,z/=U,S<g&&(T=this.way[S*3],I=this.way[S*3+1],z=this.way[S*3+2]);let O=-z,X=0,Z=T;U=Math.hypot(O,Z)||1,O/=U,Z/=U;let et=-I*Z,ht=z*-O+T*Z,dt=I*O;ht<0&&(et=-et,ht=-ht,dt=-dt);let ft=S*8,$=this.climbing?this.tree[ft+6]:0;if($>0){et=W(et,this.tree[ft+3],$),ht=W(ht,this.tree[ft+4],$),dt=W(dt,this.tree[ft+5],$);let j=et*T+ht*I+dt*z;et-=j*T,ht-=j*I,dt-=j*z,U=Math.hypot(et,ht,dt)||1,et/=U,ht/=U,dt/=U,O=I*dt-z*ht,X=z*et-T*dt,Z=T*ht-I*et}let nt=d(s[S]);if(nt>0&&this.dead){let j=this.dead*.5*nt,st=Math.cos(j),lt=Math.sin(j),ot=O,Rt=X,yt=Z;O=ot*st-et*lt,X=Rt*st-ht*lt,Z=yt*st-dt*lt,et=et*st+ot*lt,ht=ht*st+Rt*lt,dt=dt*st+yt*lt}let B=Math.max(0,S-1),q=Math.min(t,S+1),G=Q((u[q]-u[B])/(s[q]-s[B]||1),-.7,.7),tt=o*(s[S]<.05*o?.97:.997),it=Math.max(0,S-4)*3,F=Math.min(t,S+4)*3,ct=Wt(Math.atan2(e[it+2]-e[S*3+2],e[it]-e[S*3])-Math.atan2(e[S*3+2]-e[F+2],e[S*3]-e[F]))||0,xt=S>4&&S<t-4?Q(ct*.16,-.09,.09)*(1-$):0,vt=1+(.012+.014*c)*Math.sin(this.time*1.5)*N(1,3,s[S])*N(11,5,s[S])+.013*(1-c)*Math.sin(s[S]*2.6+this.odometer*1.4)*N(1.4,3,s[S]),gt=n[S]*vt*(this.squeeze(s[S],f).on?f.swell:1),Vt=e[S*3],Et=e[S*3+1],Lt=e[S*3+2],ae=s[S]/.62,jt=r.over(Vt,Lt);for(let j=0;j<P;j++){let st=E[j],lt=S*P+j,ot=1+xt*st.x,Rt=st.x*gt*ot,yt=st.y*gt,Bt=st.nx,Ft=st.ny;if(f.on&&f.flat){let At=Rt*f.c+yt*f.s,Yt=yt*f.c-Rt*f.s,Ut=At*.09*f.flat,It=Yt*-.2*f.flat;Rt+=Ut*f.c-It*f.s,yt+=Ut*f.s+It*f.c}if(nt>0){let At=j/Tr*ut,Yt=-Math.sin(At),Ut=-Math.cos(At),It=Ut<0?Ps.low:Ps.top;Rt=W(Rt,Yt*Ps.w*tt,nt),yt=W(yt,Ut*It*tt,nt),Bt=W(Bt,Yt,nt),Ft=W(Ft,Ut,nt)}_[lt*3]=Vt+O*Rt+et*yt,_[lt*3+1]=Et+X*Rt+ht*yt,_[lt*3+2]=Lt+Z*Rt+dt*yt,w[lt*3]=O*Bt+et*Ft+T*G,w[lt*3+1]=X*Bt+ht*Ft+I*G,w[lt*3+2]=Z*Bt+dt*Ft+z*G,A[lt*2]=j/Tr*5,A[lt*2+1]=ae;let Mt=.8*Q(1-(_[lt*3+1]-jt)/(n[S]*.5))*Q(.35-Ft*1.2);$>0&&(Mt=Math.max(Mt,.85*$*this.tree[ft+7]*Q(-Ft*1.35-.05)));for(let At=y[S*2];At<y[S*2+1];At++){let Yt=this.pairs[At]*3,Ut=Math.hypot(_[lt*3]-e[Yt],(_[lt*3+1]-e[Yt+1])*1.08,_[lt*3+2]-e[Yt+2])-n[Yt/3];Mt=Math.max(Mt,Q(1-Ut/(n[S]*.6)))}M[lt]=Mt}let H=i[S]<mt-.4,D=.62*N(1.4,.1,i[S]-n[S]-(H?jt:Math.max(jt,mt)))*(H?.8:N(-.5,-.12,jt))*(S&&S<t?1:0);for(let j=0;j<5;j++){let st=(j-2)*.5*(n[S]*1.75+.06),lt=Vt+O*st-.1*n[S],ot=Lt+Z*st+.1*n[S],Rt=S*5+j;R[Rt*3]=lt,R[Rt*3+1]=r.over(lt,ot)+.035,R[Rt*3+2]=ot,b[Rt*4]=b[Rt*4+1]=b[Rt*4+2]=0,b[Rt*4+3]=j===0||j===4?0:j===2?D:D*.72}}for(let S of["position","normal","uv","aTouch"])v.attributes[S].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}squeeze(t,e){let i=this.held,n=i?Math.abs(t-i.s):9,s=i?.half||0;return e.on=n<s+1?i.flat:0,e.on>0&&(e.flat=e.on*N(s+.3,s-.1,n),e.swell=1+e.on*.05*N(s-.05,s+.3,n)*N(s+1,s+.4,n),e.c=Math.cos(i.tilt),e.s=Math.sin(i.tilt)),e}poseTree(t,e){let i=this.tree,n=this.c,s=this.headLength,r=this.up3||(this.up3=new V),o=this.side3||(this.side3=new V),h=this.to3||(this.to3=new V),l=this.head.position,c=this.route,u=this.ahead3||(this.ahead3={}),d=1;for(;d<this.rings&&this.s[d]<.5;)d++;if(r.set(i[3],i[4],i[5]),h.set(n[0]-n[d*3],n[1]-n[d*3+1],n[2]-n[d*3+2]).normalize(),c&&c.u<c.end-.2&&!this.hang){this.along(Math.min(c.end,c.u+.4),u);let g=this.r[0]*An;o.set(u.x+u[1]*g-n[0],u[0]+u[2]*g-n[1],u.z+u[3]*g-n[2]).normalize(),h.add(o).normalize()}if(this.lookAt){o.set(this.lookAt.x-l.x,(this.lookAt.y??0)+.15-l.y,this.lookAt.z-l.z).normalize();let g=Math.acos(Q(h.dot(o),-1,1));h.lerp(o,Math.min(1,.75/Math.max(g,.01))).normalize()}else this.hang&&(o.crossVectors(r,h),h.addScaledVector(o,zt(this.time*.3,3)*.7*this.hang).addScaledVector(r,zt(this.time*.23,13)*.3*this.hang).normalize());let m=this.way3||(this.way3=new V(Math.cos(this.headYaw),0,Math.sin(this.headYaw)));m.lerp(h,1-Math.exp(-(this.dart?30:9)*t)).normalize(),r.addScaledVector(m,-r.dot(m)).normalize(),o.crossVectors(r,m);let x=this.basis||(this.basis=new Xt),p=this.turn3||(this.turn3=new xi);p.setFromRotationMatrix(x.makeBasis(o,r,m)),this.head.quaternion.slerp(p,e),l.x=W(l.x,n[0]+r.x*.035*s,e),l.y=W(l.y,n[1]+r.y*.035*s,e),l.z=W(l.z,n[2]+r.z*.035*s,e),e>.5&&(Math.hypot(m.x,m.z)>.2&&(this.headYaw=vh(this.headYaw,Math.atan2(m.z,m.x),9*t)),this.pitch=0)}pose(t){let e=this.speed>.1?this.travel+Wt(this.heading-this.travel)*.45+Q(this.spin*.07,-.35,.35)+zt(this.time*.8,21)*.09:this.travel+zt(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+Q(Wt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+Wt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),!this.high&&this.headSpace(this.headYaw)<0){let u=-9,d=this.headYaw;for(let m=0;m<=40;m++)for(let x of[1,-1]){let p=this.headYaw+x*m*.04,g=Math.min(0,this.headSpace(p))-Math.max(0,Math.abs(Wt(p-this.travel))-1.1);g>u+1e-4&&(u=g,d=p)}this.headYaw=vh(this.headYaw,d,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.over(n.x,n.z),mt-.05-this.sunk),r=this.y[0]+.035*i,o=Math.atan2(s+i*.165-r,i*.7),h=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,l=Math.max(o,this.dead?-.4:Math.max(-.32-.3*N(0,.5,this.sunk),h)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+zt(this.time*.4,9)*.05),c=l;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-r,this.brow[u]))));this.pitch=bt(this.pitch,c,c>l?24:12,t),this.head.position.set(this.pos.x,r,this.pos.z),this.head.scale.setScalar(i),$f.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.high>0?this.poseTree(t,this.high):this.way3=null,this.headShade.position.set(W(this.pos.x,n.x,.5),s+.05,W(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=r-s<.8&&s>mt-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(Q(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,r=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let h=0;h<n;h++){let l=h/(n-1),c=Math.max(0,l-.58)/.42,u=(o?1:-1)*c*c*.1,d=.9+l*s,m=-.012+r*l*l*s*.8,x=W(.017,.004,l);for(let p=0;p<2;p++)i.setXYZ((o*n+h)*2+p,u+(p?x:-x),m,d)}i.needsUpdate=!0}};var Kf=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function gv(a){let t=document.createElement("canvas"),e=t.getContext("2d"),i=ze(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let h=0;h<420;h++){let l=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,l,c,c*.6,i()*3,0,ut),e.fill()}let s=new yi(t);s.mapping=sr,s.colorSpace=Ge;let r=new fr(a),o=r.fromEquirectangular(s).texture;return s.dispose(),r.dispose(),o}var ou=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,p)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let g=n.createRadialGradient(10,62,4,30,62,p);g.addColorStop(0,"#0d3f9e"),g.addColorStop(.45,"#1f7df2"),g.addColorStop(.72,"#46b4ff"),g.addColorStop(.86,"#0c1c44"),g.addColorStop(1,"#08090d"),n.fillStyle=g,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let f=-4;f<6;f++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+f*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let r=new yi(i);r.colorSpace=Ge;let o=new Ht,h=[],l=[],c=[];for(let x of[-1,1]){let p=h.length/3;h.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),l.push(0,1,1,1,0,0,1,0),c.push(p,p+2,p+1,p+1,p+2,p+3)}o.setAttribute("position",new Tt(h,3)),o.setAttribute("uv",new Tt(l,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new ci(u,1).setUsage(ri)),this.phase=u;let d=ce(new he({map:r,side:de,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:r,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new Qe(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let m=ze(6);this.list=Array.from({length:e},()=>({a:m()*ut,x:m.range(-22,22),z:m.range(-14,14),y:m.range(1,2.6),t:m()*50,flap:0}))}update(t,e,i){let n=new Re,s=1-N(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((r,o)=>{r.t+=t;let h=N(.2,.7,zt(r.t*.6,o));r.flap+=t*W(19,3,h),this.phase[o]=W(Math.sin(r.flap)*1.15+.3,.32,h*.8),r.a+=zt(r.t*.55,o*7)*t*3.4;let l=Math.hypot(r.x-e.x,r.z-e.z);l>15&&(r.a+=Math.sin(Math.atan2(e.z-r.z,e.x-r.x)-r.a)*t*2.4),l>36&&(r.x=e.x+Math.cos(o*2.4)*24,r.z=e.z+Math.sin(o*2.4)*24),r.x+=Math.cos(r.a)*t*2.1,r.z+=Math.sin(r.a)*t*2.1;let c=Math.max(i.groundHeight(r.x,r.z),mt)+1.5+zt(r.t*.4,o*3)*1.2+Math.sin(r.flap)*.05;r.y=bt(r.y,c,3,t),n.position.set(r.x,r.y,r.z),n.rotation.set(-.2,Math.PI/2-r.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},hu=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new Qe(i[n],ce(new on({map:e.map,side:de,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Re,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let r of this.list){r.t-=t;let o=1;if(r.state==="wait"){if(r.t<=0){let h=Math.random()*ut,l=2+Math.sqrt(Math.random())*13;r.x=e.x+Math.cos(h)*l,r.z=e.z+Math.sin(h)*l,r.y=7+Math.random()*3,r.a=Math.random()*ut,r.p=Math.random()*ut,r.size=.26+Math.random()*.24,r.rate=2.1+Math.random()*.9,r.state="fall",r.born=0}o=0}else if(r.state==="fall"){r.p+=t*r.rate,r.born+=t,o=N(0,.5,r.born);let h=Math.cos(r.p);r.x+=(Math.cos(r.a)*h*1.25+.28)*t,r.z+=(Math.sin(r.a)*h*1.25+.19)*t,r.y-=(.55+.75*h*h)*t,r.a+=t*.35,r.tip=Math.sin(r.p)*.75;let l=i.height(r.x,r.z),c=l<mt-.03,u=Math.max(l,mt)+.03;r.y<=u&&(r.y=u,r.state=c?"float":"rest",r.t=14+Math.random()*12,c&&n.ripple(r.x,r.z,.22))}else{if(r.tip=bt(r.tip,0,5,t),o=N(0,1.5,r.t),r.state==="float"&&_e(r.x,r.z)<1)r.a+=t*.05,r.y=mt+.02;else if(r.state==="float"){let h=r.x-_i(r.z);r.z+=.42*t,r.x=_i(r.z)+h*(1-t*.05)+Math.sin(r.p+=t)*.03*t,r.a+=t*.22,r.y=mt+.025+Math.sin(r.p*1.7)*.008,i.height(r.x,r.z)>mt&&(r.state="rest")}r.t<=0&&(r.state="wait",r.t=Math.random()*5)}o&&(s.position.set(r.x,r.y,r.z),s.rotation.set(r.tip||0,-r.a,(r.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(r.size||0))),s.updateMatrix(),this.sets[r.i%2].setMatrixAt(r.i>>1,s.matrix)}for(let r of this.sets)r.instanceMatrix.needsUpdate=!0}},lu=class{constructor(t){let e=new ir(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:te.uTime},this.mesh=new Qt(e,new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=te.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=bt(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(te.uTime.value*4.2)),this.mesh.visible=this.show>0}};function xv(a){let e=ze(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Ht;n.setAttribute("position",new ie(i,3));let s={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun,uAt:{value:new V},uScale:{value:1},uShow:{value:1},uTint:{value:new Zt(1,.95,.7)}},r=new Zi(n,new Ce({uniforms:s,transparent:!0,depthWrite:!1,blending:Ji,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));r.frustumCulled=!1,a.add(r);let o=new Ze(1,1),h=new Qe(o,new Ce({uniforms:s,transparent:!0,depthWrite:!1,side:de,blending:Ji,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),l=new Xt;for(let c=0;c<40;c++)l.makeScale(e.range(.8,2.8),1,1),l.setPosition(e.range(-50,50),0,e.range(-50,50)),h.setMatrixAt(c,l);return h.frustumCulled=!1,h.renderOrder=4,a.add(h),{motes:r,shafts:h,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Yh=class{constructor(t,e){this.renderer=new mh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ao,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ea,this.scene=new Wr,this.scene.background=new Zt(4875334),this.scene.fog=new Gr(4875334,.02),this.camera=new gi(46,1,.3,170),this.focus=new V,this.tier=e,this.quality=Kf[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;te.uGobo.value=cf();let s=!0,r=()=>{s&&!Cs.warm(this.tier>1,12)&&setTimeout(r,4)};setTimeout(r);try{this.assets=await wf(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=gv(n),i.environmentIntensity=.62,this.sun=new ta(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let h=new Jr(12179124,4867110,2.3);i.add(h),this.weather=new Ih(i,this.sun,h),this.terrain=new _h,this.trail=new yh;let l=pf(this.terrain,o);i.add(l,gf(this.terrain,o)),this.ring=xf(this.terrain,o),i.add(this.ring),this.flora=new Ch(i,this.terrain,this.assets),this.water=new Sh(i),this.pool=new Ah(i,this.terrain,this.assets,this.water),this.python=new Xh(i,this.terrain,this.trail),this.butterflies=new ou(i),this.air=xv(i),this.drift=new hu(i,this.flora.litter),this.beacon=new lu(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return Cs.warm(this.tier>1,t)}setTier(t,e){if(t=Q(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=Kf[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let r=i*2/this.quality.shadow,o=la,h=new V(0,0,1).cross(o).normalize(),l=o.clone().cross(h),c=new V(t,0,e),u=Math.round(c.dot(h)/r)*r,d=Math.round(c.dot(l)/r)*r;n.target.position.copy(h).multiplyScalar(u).addScaledVector(l,d),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(l)}update(t,e,i){this.time+=t,te.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),te.uFocus.value.copy(this.sight||this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var jh=9;function vv(){let a=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),r=(u,d)=>(a.push(...u),t.push(...d),a.length/3-1);for(let u=0;u<=18;u++){let d=u/18,m=.5-d*.78,x=Math.max(.004,.165*s(d*.93)+.028*N(.55,1,d)),p=Math.max(.004,.082*s(d*.96)+.008*N(.6,1,d));for(let g=0;g<=12;g++){let f=g/12*ut,v=Math.cos(f),M=Math.sin(f),y=.9+.1*Math.sin(d*60+g%2*3),_=N(.15,.85,v),w=N(-.1,-.9,v),A=[W(.62,.16,_),W(.58,.2,_),W(.36,.08,_)].map((b,E)=>W(b,[.86,.84,.74][E],w)*y),R=Math.max(N(.045,.02,Math.abs(d-.27)),N(.05,.02,Math.abs(d-.6))*.9,N(.04,.015,Math.abs(d-.93))*.7)*(1-w*.7);A=A.map(b=>b*(1-.84*R)),r([M*p,v*x+.006*Math.sin(d*3),m],A)}}for(let u=0;u<18;u++)for(let d=0;d<12;d++){let m=u*13+d;e.push(m,m+1,m+12+1,m+1,m+12+2,m+12+1)}let o=(u,d,m)=>{let x=u.map(([p,g,f],v)=>r([p,g,f],v===0?d:m));for(let p=1;p<x.length-1;p++)e.push(x[0],x[p],x[p+1])},h=[.62,.15,.06],l=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],h,l),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],h,l),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],h,l);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],h,l),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],h,l);for(let u of[-1,1])for(let[d,m,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let p=r([u*(m+.004),.035,.385],x),g=a.length/3;for(let f=0;f<=10;f++)r([u*(m-.01),.035+Math.sin(f/10*ut)*d,.385+Math.cos(f/10*ut)*d],x);for(let f=0;f<10;f++)e.push(p,g+f,g+f+1)}let c=new Ht;return c.setAttribute("position",new Tt(a,3)),c.setAttribute("color",new Tt(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var $h,Zh=class{constructor(t,e){this.scene=t,this.terrain=e,$h||($h={g:vv(),m:ce(new he({vertexColors:!0,side:de,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=$h.g.clone();this.swim=new ci(new Float32Array(jh*3),3).setUsage(ri),i.setAttribute("aSwim",this.swim),this.mesh=new Qe(i,$h.m,jh),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new Re,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:jh},(n,s)=>{let r={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{r.gone=!0,r.away=14+Math.random()*8}};return this.settle(r),r})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*ut,s=Math.sqrt(Math.random())*(Nt.r-2.2);if(t.x=Nt.x+Math.cos(n)*s,t.z=Nt.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*ut,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=mt-W(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-Nt.x,n.z-Nt.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let r=this.o,o=this.t;for(let h of this.fish){if(h.gone){h.away-=t,h.away<=0&&s>4&&this.settle(h,e),r.scale.setScalar(0),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix);continue}n=i&&Math.hypot(h.x-i.x,h.z-i.z,h.y-i.y)-i.noise*2<Math.hypot(h.x-e.x,h.z-e.z,h.y-e.y)-e.noise*2?i:e;let l=h.x-n.x,c=h.z-n.z,u=Math.hypot(l,c,(h.y-n.y)*1.4),d=1.7+n.noise*2.9;h.fear=u<d?Math.min(1,h.fear+t*5):Math.max(0,h.fear-t*.7);let m=_e(h.x+Math.cos(h.yaw)*.7,h.z+Math.sin(h.yaw)*.7),x=this.fish[(h.i+3)%jh],p=h.yaw+zt(o*.32+h.i*7.7,h.i*3.1)*1.5;!x.gone&&h.i%3&&(p+=Q(Wt(Math.atan2(x.z-h.z,x.x-h.x)-h.yaw),-.6,.6)*N(1.2,3,Math.hypot(x.x-h.x,x.z-h.z))*.7),h.fear>.2&&(p=Math.atan2(c,l)+zt(o*1.3,h.i*5)*.9);let g=Math.atan2(Nt.z-h.z,Nt.x-h.x);m>-1.9&&(p+=Wt(g+(h.i%2?.9:-.9)-p)*N(-1.9,-1.1,m));let f=Q(Wt(p-h.yaw)*3,-1,1)*(1.5+h.fear*5.5);h.yaw=Wt(h.yaw+f*t),h.bend=bt(h.bend,Q(-f*.13,-.5,.5),9,t);let v=.45+.55*N(-.2,.4,zt(o*.7,h.i*9));h.speed=bt(h.speed,h.fear>.2?4.1:.55*v+.12,h.fear>.2?9:2,t),h.x+=Math.cos(h.yaw)*h.speed*t,h.z+=Math.sin(h.yaw)*h.speed*t;let M=_e(h.x,h.z)+.95;M>0&&(h.x+=Math.cos(g)*M,h.z+=Math.sin(g)*M);let y=this.terrain.groundHeight(h.x,h.z),_=Q(W(y+.45,mt-.35,.5+.5*zt(o*.13+h.i*4,h.i)),y+.28,mt-.22),w=h.y;h.y=bt(h.y,_,1.1,t),h.pitch=bt(h.pitch,Q((h.y-w)/Math.max(t,.001)*.8,-.5,.5),4,t),h.phase+=(4+h.speed*9)*t,this.swim.setXYZ(h.i,h.phase,.16+.13*N(.3,2.5,h.speed),h.bend),r.position.set(h.x,h.y,h.z),r.rotation.set(-h.pitch,Math.PI/2-h.yaw,h.bend*.3),r.scale.setScalar(h.size),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var Jf=2.4,yv=14,Qf=.09,Ma=12,tp=new Vn,Mv=new Xt,ep=new li,Kh=class{constructor(t,e,i,n,s=1.25){Sa(this,"near",(t,e)=>{let i=this.croc,n=i.p,s=this.world.python,r=5*this.k+4;if(Math.abs(t-i.x)>r||Math.abs(e-i.z)>r)return 9;let o=9,h=s.y&&Math.abs(t-s.pos.x)+Math.abs(e-s.pos.z)<5?s.y[0]:null,l=s.headLength*.22+.04,c=!this.angry&&!this.biting&&(i.grounded||h!==null&&h>i.axis(t,e));for(let u=0;u<(c?1:n.length-1);u++){let d=n[u],m=n[u+1],x=m.x-d.x,p=m.z-d.z,g=Q(((t-d.x)*x+(e-d.z)*p)/(x*x+p*p+1e-6)),f=Math.hypot(t-d.x-x*g,e-d.z-p*g),v=W(i.w[u],i.w[u+1],g);if(f-v>o)continue;let M=f-v;if(h!==null){let y=Math.abs(h-W(d.y,m.y,g))/(W(i.h[u],i.h[u+1],g)+l);if(y>=1)continue;M=f-v*Math.sqrt(1-y*y)+N(.72,1,y)*2}M<o&&(o=M)}return Math.min(9,o)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.blood=n,this.k=s,this.croc=new Cs(t.scene,t.terrain,t.tier>1,s),this.floating=mt-.36*this.croc.big,this.t=0,this.time=0,this.aware=0,this.cool=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.arrive(),this.croc.group.visible=!0}dispose(){this.croc.grip=null,this.croc.dispose()}site(){let t=this.terrain,e=(r,o)=>{let h=Nt.r;for(let l=0;l<8;l++)h+=(o-_e(Nt.x+Math.cos(r)*h,Nt.z+Math.sin(r)*h))*.8;return[Nt.x+Math.cos(r)*h,Nt.z+Math.sin(r)*h]},i=null,n=-1e9,s=[[-1.3,-3],[-1.02,-1.7],[-.76,-.35],[-.5,.95],[-.22,1.95],[.08,2.25],[.38,1.95],[.66,.95],[.92,-.4],[1.16,-1.8],[1.36,-3]];for(let r=0;r<48;r++)for(let o of[1,-1]){let h=r/48*ut,l=s.map(([m,x])=>e(h+m*o,x*this.k)),c=9,u=0;for(let m=0;m<l.length;m++){let x=l[m],p=l[Math.min(m+1,l.length-1)];for(let g=0;g<3;g++){let f=W(x[0],p[0],g/3),v=W(x[1],p[1],g/3);c=Math.min(c,t.still(f,v),Gi(f,v)+.2),m>2&&m<7&&(u=Math.max(u,Math.abs(t.height(f,v)-t.height(l[5][0],l[5][1]))))}}let d=Math.min(c,1.7)-u*.8;d>n&&(n=d,i={lane:l,stop:5,room:c,steep:u})}return i.room>1?i:null}get biting(){return this.state==="lunge"||this.state==="hold"||this.state==="release"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return tp.setFromProjectionMatrix(Mv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),tp.intersectsSphere(ep.set(ep.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,r=s.c,o=9,h=-1;for(let l=0;l<=s.rings;l+=2){let c=Math.hypot(r[l*3]-t,r[l*3+2]-e)-s.r[l];c<o&&Math.abs(r[l*3+1]-i)<n&&(o=c,h=l)}return this.at=h,o}swim(t,e,i,n,s=-3.1){s*=this.k;let r=this.croc,o=i,h=_e(r.x,r.z),l=Math.atan2(Nt.z-r.z,Nt.x-r.x);if(h>s-1.4&&Math.cos(e-l)<.2&&(e=Wt(l+Q(Wt(e-l),-1.2,1.2)*(1-N(s-1.4,s,h)*.6))),!this.biting){let u=r.head,d=r.yaws[0],m=Math.min(this.body(u.x+Math.cos(d)*.4,u.z+Math.sin(d)*.4,u.y),this.body(u.x+Math.cos(d)*1.5,u.z+Math.sin(d)*1.5,u.y)+.2);this.ridden?o=0:m<.7&&(o*=N(.05,.7,m),!this.angry&&m<.3&&(o=-.35,e=r.yaw+this.side*.8))}let c=Q(Wt(e-r.yaw)*2.2,-1,1)*n;this.biting||(c*=this.berth(Math.sign(c))),r.turn=bt(r.turn,c,4,t),r.speed=bt(r.speed,o*(1-.55*N(.5,2,Math.abs(Wt(e-r.yaw)))),o>r.speed?this.state==="lunge"?9:1.4:2.2,t),r.stand=0,h>s&&!this.biting&&(r.x+=Math.cos(l)*Math.min(h-s,t*.9),r.z+=Math.sin(l)*Math.min(h-s,t*.9))}berth(t){let e=this.croc,i=-Math.sin(e.yaw)*t,n=Math.cos(e.yaw)*t,s=9;for(let[r,o]of[[0,1],[1,1],[6,-1],[9,-1],[12,-1]]){let h=e.p[r],l=e.w[r]+.15;s=Math.min(s,this.body(h.x+i*l*o,h.z+n*l*o,h.y,.8))}return N(-.05,.45,s)}follow(t,e,i){let n=this.bank.lane,s=this.croc,r=n[Math.min(this.step,n.length-1)],o=Math.hypot(r[0]-s.x,r[1]-s.z);o<this.k&&this.step<e&&this.step++;let h=Math.atan2(r[1]-s.z,r[0]-s.x),l=Wt(h-s.yaw),c=s.head,u=s.yaws[0],d=Math.sign(l),m=-Math.sin(s.yaw)*d,x=Math.cos(s.yaw)*d,p=N(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),g=9;for(let M of[0,1,2]){let y=s.p[M],_=s.w[M]+.25;g=Math.min(g,this.body(y.x+m*_,y.z+x*_,y.y)-.05)}for(let M of[4,6,8,10]){let y=s.p[M],_=s.w[M]+.2;g=Math.min(g,this.body(y.x-m*_,y.z-x*_,y.y)-.05)}this.shut=Math.min(p,N(0,.4,g));let f=9;for(let M of[1,2,3,4])f=Math.min(f,this.body(s.p[M].x,s.p[M].z,s.p[M].y,1.4*this.k)-s.w[M]);let v=p<.2&&this.body(s.p[Ma].x-Math.cos(s.yaws[Ma-1])*.4,s.p[Ma].z-Math.sin(s.yaws[Ma-1])*.4,s.p[Ma].y)>.3;return s.turn=bt(s.turn,Q(l*1.8,-.62,.62)*(.25+.75*p)*N(0,.4,g),9,t),s.speed=bt(s.speed,v?-.35:i*p*N(-.12,.12,f)*(1-.7*N(.6,1.6,Math.abs(l))),4,t),this.step>=e&&o<this.k}update(t,e,i){let n=this.croc,s=this.terrain,r=this.world.python,o=r.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let h=n.head,l=o.x-h.x,c=o.z-h.z,u=Math.hypot(l,c),d=!this.land&&_e(o.x,o.z)<-.35,m=r.y[0],x=this.state==="bask"||this.state==="haul"?.45:1;if(d&&!i&&this.cool<=0&&!this.biting?this.aware=Q(this.aware+t*x*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,u/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&Math.hypot(o.x-n.x,o.z-n.z)<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc",this.land?"there":"seen")),this.ridden=!1,Math.hypot(o.x-n.x,o.z-n.z)<r.length+6*this.k)for(let _=0;_<=r.rings&&!this.ridden;_+=3){let w=r.c[_*3],A=r.c[_*3+2];if(Math.abs(w-n.x)+Math.abs(A-n.z)<7*this.k){let R=n.crown(w,A);this.ridden=R>-90&&r.c[_*3+1]>R-r.r[_]&&r.c[_*3+1]<R+r.r[_]*2}}this.ridden&&d&&!i&&this.cool<=0&&!this.biting&&(this.aware+=t*.22);let p=this.state==="float"||this.state==="sink",g=0,f=0,v=0,M=this.floating;if(n.shake=0,n.thrash=0,p)if(this.aware>=1)this.stalk();else{let _=this.state==="sink",w=Math.max(0,zt(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let b=Math.random()*ut,E=Math.random()*2.2;this.x=Nt.x+Math.cos(b)*E,this.z=Nt.z+Math.sin(b)*E}let A=Math.atan2(this.z-n.z,this.x-n.x),R=Math.hypot(this.x-n.x,this.z-n.z)<1.3;this.swim(t,R?n.yaw:A,R?0:_?.5:.35+w*.5,.55),M=_?s.groundHeight(n.x,n.z)+.1:this.floating,this.aware>.35&&(g=Q(Wt(Math.atan2(c,l)-n.yaw),-.6,.6)*N(.35,.8,this.aware)),_&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(h.x,h.y+.1,h.z,.02+Math.random()*.03),this.t>this.long&&(!_&&this.time>this.sun&&this.bank&&!d&&this.free()?this.go("haul"):this.go(_?"float":"sink",_?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=N(.1,.5,n.p[2].y-(mt-.1*n.big)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>(this.land?80:45)&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=bt(n.speed,0,4,t),n.turn=bt(n.turn,0,4,t),n.stand=0;let _=Wt(Math.atan2(c,l)-n.yaw),w=u<5.6*this.k+r.headLength&&!i;if(v=N(8,11,this.t)*N(-1,0,this.long-this.t)*(.5+.1*Math.sin(this.time*.7))*(n.p[0].y>mt+.1?1:.35),f=v,w){this.hiss||(this.hiss=.01,this.sound.hiss(h.x,h.z),this.tell("croc","hiss")),this.hiss+=t,g=Q(_,-.85,.85),f=.6,v=.75;let A=this.hiss>1.1&&this.cool<=0?this.pick(2.35*this.k):-1,R=A<0?_:Wt(Math.atan2(r.c[A*3+2]-h.z,r.c[A*3]-h.x)-n.yaw);(A>=0||this.hiss>2.6&&u<1.9*this.k+r.headLength*.5&&this.cool<=0)&&Math.abs(R)<1&&(this.go("snap"),this.aim=R,this.sound.snap(h.x,h.z,1))}else this.hiss&&(this.hiss+=t,u>9*this.k&&(this.hiss=0,!this.land&&this.t>12&&(this.t=this.long)));this.land&&this.t>this.long?this.free()?(this.go("haul"),this.step=1):this.long+=6:!this.land&&(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let _=this.t,w=this.pick(3*this.k),A=_<.55;w>=0&&A&&(this.aim=Wt(Math.atan2(r.c[w*3+2]-h.z,r.c[w*3]-h.x)-n.yaw)),g=Q(this.aim,-.9,.9),f=.15,v=A?this.agape(w):0,n.speed=bt(n.speed,A?w<0?5*N(.1,.8,this.body(h.x+Math.cos(n.yaws[0])*.5,h.z+Math.sin(n.yaws[0])*.5,h.y)):Q((Math.hypot(r.c[w*3]-this.m.x,r.c[w*3+2]-this.m.z)-r.r[w]*.3)*9,.6,7):0,16,t),n.turn=A?Q(this.aim*4,-2,2)*this.berth(Math.sign(this.aim)):bt(n.turn,0,9,t),n.stand=1,w>=0&&(n.grip={s:r.s[w],room:1.5}),_>.1&&A&&this.touch(.24,.5)?this.seize(28,!0):_>.75&&(this.cool=7,this.go("leave"))}else if(this.state==="leave"){let _=this.bank.lane;if(!this.step){let w=1e9;_.forEach((A,R)=>{let b=Math.hypot(A[0]-n.x,A[1]-n.z);b<w&&R<_.length-1&&(w=b,this.step=R+1)})}n.stand=N(.1,.5,n.p[2].y-(mt-.1*n.big)),(this.follow(t,_.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.land?this.go("bask",30+Math.random()*25):(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10))),this.aware>=1&&_e(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let _=Math.atan2(c,l),w=Math.abs(Wt(_-n.yaw));if(this.swim(t,_,w<.9?W(.35,1.3,N(0,Jf,this.t))*N(2.2*this.k,3.8*this.k,u):0,1.05,-2.4),g=Q(Wt(_-n.yaw),-.6,.6),M=Q(m+.05,s.groundHeight(n.x,n.z)+.2,this.floating+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let A of[1,3])n.p[A].y>mt-.7*n.big&&this.world.water.ripple(n.p[A].x+(Math.random()-.5)*.6,n.p[A].z+(Math.random()-.5)*.6,.9);for(let A=0;A<3;A++)this.world.pool.bubble(h.x+(Math.random()-.5)*.3,h.y+.1,h.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!d||i?this.calm(i?"end":"lost",6):this.t>Jf&&w<.3&&u<6.8*this.k?(this.go("lunge"),this.sound.lunge(h.x,h.z),h.y>mt-.8*n.big&&this.world.water.splash(h.x,h.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let _=this.pick(4*this.k),w=Math.max(0,_)*3,A=this.mouth(_),R=_<0?o.x:r.c[w],b=_<0?o.z:r.c[w+2],E=_<0?m:r.c[w+1],P=Math.atan2(b-n.p[1].z,R-n.p[1].x),S=Math.hypot(R-A.x,b-A.z);this.swim(t,P,9.4,1.25,-2.2),n.speed=Math.max(n.speed,1),g=Q(Wt(P-n.yaw),-.45,.45),M=Q(n.level[0]+E-A.y,s.groundHeight(n.x,n.z)+.2,this.floating+.3),n.quick=3,v=this.agape(_)*N(0,.16,this.t),n.thrash=1;let C=_e(n.x,n.z)+1.9*this.k;if(C>0){let L=Math.atan2(Nt.z-n.z,Nt.x-n.x);n.x+=Math.cos(L)*C,n.z+=Math.sin(L)*C}n.grip=_<0?null:{s:r.s[_],room:1.5},S<1.6&&(n.speed=Math.min(n.speed,1+S*5)),!i&&this.touch(.16)?this.seize(r.s[_]<r.length*.45?45:25,!1):(this.t>.78||_e(o.x,o.z)>.5)&&(this.sound.snap(h.x,h.z,.7),this.calm(i?"end":"missed",8))}else if(this.state==="hold"){let _=this.hurt,w=this.loop(_.s),A=this.t;n.speed=bt(n.speed,0,9,t),n.turn=bt(n.turn,0,6,t),n.shake=N(.08,.25,A)*N(1.15,.8,A)*.9,g=this.held,v=n.round(r.r[w]*.84,this.far),f=.5,M=n.level[0],r.speed*=Math.exp(-6*t),A>=Qf&&n.grip.shut!==!0&&(n.grip.shut=!0,n.gore.value=1,this.blood.burst(r.c[w*3],r.c[w*3+1],r.c[w*3+2],r.r[w]),this.sound.crunch(r.c[w*3],r.c[w*3+2],!this.ashore)),A>1.15&&this.go("release"),r.dart||(r.mouthTo=A>.08?.62+.2*Math.sin(A*19):0);let R=Math.sign(Math.cos(n.t*tu));if(n.shake>.2&&R!==this.swing){this.swing=R;let b=r.c[w*3],E=r.c[w*3+1],P=r.c[w*3+2],S=n.yaws[0],C=-Math.sin(S)*R,L=Math.cos(S)*R,T=this.world;this.blood.jerk(b,E,P,C,L,r.r[w]),this.sound.thrash(b,P,!this.ashore),this.ashore&&T.trail.press(b+C*.5,P+L*.5,2.1,1),this.ashore||(E>mt-1.1?(T.water.splash(b+C*.5,P+L*.5,E>mt-.6?1.05:.5,Math.atan2(L,C)),T.water.pond.poke(b+C*.7,P+L*.7,1,.06,.8)):T.water.pond.poke(b,P,.8,.03,.1),this.fizz(b,E,P,5))}}else if(this.state==="release"){{let w=this.loop(this.hurt.s);v=n.grip?W(n.round(r.r[w],this.far),this.agape(w),N(0,.22,this.t)):0}f=.3,g=this.held,n.shake=0,r.speed*=Math.exp(-5*t*N(.8,.1,this.t)),r.dart||(r.mouthTo=this.t<.55?.4:0);let _=1;for(let w of[6,9,12]){let A=n.p[w];_=Math.min(_,N(-.02,.5,this.body(A.x-Math.cos(n.yaw)*.5,A.z-Math.sin(n.yaw)*.5,A.y,.8)-n.w[w]))}n.speed=bt(n.speed,this.t>.15?-1.5*_:0,6,t),n.turn=bt(n.turn,0,6,t),M=n.level[0],(this.ashore||this.land)&&(n.stand=1),this.t>(n.grip?3:1.5)&&(this.cool=yv,this.aware=0,this.land||this.ashore?(this.cool=7,this.go("leave")):(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=Nt.x*2-o.x,this.z=Nt.z*2-o.z,this.hop=9,this.t=.2))}n.grip&&!this.biting&&this.state!=="snap"&&(v=this.agape(this.loop(n.grip.s))),n.look=bt(n.look,g,this.state==="snap"?18:2.6,t),n.nod=bt(n.nod,f,4,t),n.gape=bt(n.gape,v,this.biting||this.state==="snap"?22:1.8,t),n.goal=M,n.quick=this.state==="lunge"?3:this.angry?1.6:.7;let y=n.press;if(!this.biting){let _=Math.min(1,t*5),w=n.swim;n.x+=Q(y.x*_,-t*.7,t*.7)*w,n.z+=Q(y.z*_,-t*.7,t*.7)*w,n.level[0]+=Q(y.y*2,-.8,.8)*t*w}y.x=y.y=y.z=0,n.move(t),this.clasp(t),n.gore.value=Math.max(0,n.gore.value-t*(n.swim>.5?.16:.06))}loop(t){let e=this.world.python,i=1;for(;i<e.rings-1&&e.s[i]<t;)i++;return i}mouth(t){let e=t<0?.4:this.world.python.r[t],i=this.croc.size;return this.far=Q(e*3,1.15*i,1.42*i),this.croc.maw(this.far,this.m||(this.m=new V))}agape(t){return Q(this.croc.round((t<0?.4:this.world.python.r[t])+.13,this.far),1.7,2.5)}pick(t){let e=this.world.python,i=this.croc,n=i.yaws[0],s=Math.cos(n),r=Math.sin(n),o=this.mouth(-1),h=e.headLength+1.5+.5*i.size,l=Math.min(h-.9,e.length*.42),c=e.length*.62,u=t,d=-1;for(let m=4;m<e.rings-4;m+=2){let x=e.s[m];if(x<l)continue;if(x>c)break;let p=m*3,g=e.c[p]-o.x,f=e.c[p+2]-o.z,v=e.c[p+9]-e.c[p-9],M=e.c[p+11]-e.c[p-7],y=Math.hypot(v,M)||1,_=Math.abs(v*s+M*r)/y;if(_>.8)continue;let w=Math.hypot(g,f)+_*.5+x*.05+Math.max(0,h-x)*.7+(this.mark!==void 0&&Math.abs(x-this.mark)<.5?-.35:0);w<u&&(u=w,d=m)}return this.mark=d<0?void 0:e.s[d],this.prey=d}touch(t,e=.3){let i=this.world.python,n=this.prey??-1;if(n<0)return!1;let s=n*3,r=this.mouth(n);return Math.hypot(i.c[s]-r.x,i.c[s+2]-r.z)<i.r[n]*.45+t&&Math.abs(i.c[s+1]-r.y)<i.r[n]+e}seize(t,e){let i=this.world.python,n=this.croc,s=this.prey,r=s*3,o=n.yaws[0],h=i.c[r-3]-i.c[r+3],l=i.c[r-1]-i.c[r+5];this.ashore=e&&this.terrain.groundHeight(i.c[r],i.c[r+2])>mt-.3,this.held=n.look;let c=-(Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1);this.hurt=this.blood.open(i.s[s],c,i.r[s],1),this.hurt.film=.25,i.held={by:this,s:i.s[s],half:.36*n.size,x:i.c[r],y:i.c[r+1],z:i.c[r+2],ax:0,ay:0,az:0,way:Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1,tilt:0,flat:0,k:0},n.grip={s:i.s[s],room:1.5},this.hurt.t=-Qf,this.swing=0,this.ashore||(this.fizz(i.c[r],i.c[r+1],i.c[r+2],16),i.c[r+1]>mt-1.2&&this.world.water.splash(i.c[r],i.c[r+2],1.25,o)),this.go("hold"),this.bite(t)}fizz(t,e,i,n){for(let s=0;s<n;s++)this.world.pool.bubble(t+(Math.random()-.5)*.9,Math.min(mt-.1,e+(Math.random()-.3)*.5),i+(Math.random()-.5)*.9,.012+Math.random()**2*.06)}clasp(t){let e=this.world.python,i=this.croc,n=e.held?.by===this?e.held:null;if(n){let o=this.loop(n.s);if(this.state==="hold"){let h=this.mouth(o),l=N(0,.12,this.t),c=1-Math.exp(-7*t),u=e.free3||h,d=n.was,m=i.yaws[0];if(n.x=h.x,n.y=h.y,n.z=h.z,d&&(n.x+=h.x-d[0],n.z+=h.z-d[1],m+=Wt(m-d[2])),n.was=[h.x,h.z,i.yaws[0]],n.k=l,n.flat=N(.02,.16,this.t),n.ax=-Math.sin(m)*n.way,n.az=Math.cos(m)*n.way,n.tilt=(i.slope+i.wide/2)*n.way,e.free3){let x=(u.x-h.x)*c,p=(u.z-h.z)*c;i.carry(x,0,p,t),n.was[0]+=x,n.was[1]+=p}}else{n.flat*=Math.exp(-4*t);let h=i.hinge,l=Math.hypot(n.x-h.x,n.z-h.z)-this.far,c=N(.5*i.size,2*i.size,l);i.grip&&(i.grip.s=n.s=Math.min(n.s+Math.max(0,e.speed)*t,e.length*.9)),n.k=Math.min(n.k,1-c),i.grip||(n.k-=t*1.5),n.k<=0&&(e.held=null)}}i.grip&&this.state!=="hold"&&this.rein();let s=i.grip,r=this.gums||(this.gums={});if(s&&this.state!=="hold"&&this.state!=="lunge"&&this.state!=="snap"){let o=!0;for(let h=0;h<=e.rings&&o;h++)Math.abs(e.s[h]-s.s)<s.room&&i.mouth(e.c[h*3],e.c[h*3+2],r)&&r.past<e.r[h]&&e.y[h]+e.r[h]>r.floor-.1&&e.y[h]-e.r[h]<r.roof+.1&&(o=!1);o&&(i.grip=null)}}rein(){let t=this.world.python,e=this.croc,i=e.grip,n=this.gums||(this.gums={}),s=Math.max(.12,Math.sin(e.wide/2)),r=0;for(let o=2;o<t.rings;o+=2)Math.abs(t.s[o]-i.s)>i.room||!e.mouth(t.c[o*3],t.c[o*3+2],n)||Math.abs(t.c[o*3+1]-(n.floor+n.roof)/2)>t.r[o]*2+.3||(r=Math.max(r,Math.min(.9*e.K,(t.r[o]*.92+.02)/s)-n.far));if(r>0){let o=e.yaws[0];r=Math.min(r,.25),e.carry(-Math.cos(o)*r,0,-Math.sin(o)*r,0),this.state!=="release"&&(e.speed=Math.min(e.speed,.5))}}arrive(){let t=this.croc,e=Math.random()*ut;t.place(Nt.x+Math.cos(e)*1.2,Nt.z+Math.sin(e)*1.2,Math.random()*ut,this.floating),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return!this.ridden&&this.bank.lane.every(([t,e])=>this.body(t,e,mt,9)>2.8)}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=Nt.x,this.z=Nt.z,this.hop=5,this.t=.2,this.tell("croc",t)}},Jh=class a extends Kh{get land(){return!0}site(){let{x:t,z:e,yaw:i,a:n,b:s,rest:r,turn:o}=this.den=bh[a.at];return{lane:Array.from({length:15},(l,c)=>{let u=r+c/14*ut*o,d=Math.cos(u)*n,m=Math.sin(u)*s;return[t+d*Math.cos(i)-m*Math.sin(i),e+d*Math.sin(i)+m*Math.cos(i)]}),stop:14}}arrive(){let t=this.bank.lane,[e,i]=t[14],n=t[12];this.croc.place(e,i,Math.atan2(i-n[1],e-n[0]),this.terrain.height(e,i)<mt-.5?this.floating:-9),this.go("bask",25+Math.random()*40)}},Qh=class{constructor(t,e,i){this.world=t,this.blood=new Gh(t.scene,t.terrain,t.water),this.pool=new Kh(t,e,i,this.blood),this.all=[this.pool,...bh.map((n,s)=>(Jh.at=s,new Jh(t,e,i,this.blood,n.size)))],this.reach=t.tier?74:60,t.terrain.guest=(n,s)=>{let r=9;for(let o of this.all)r=Math.min(r,o.near(n,s));return r},t.terrain.backs=[],this.settle(),t.renderer.compileAsync?.(this.pool.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){let{world:t}=this;this.blood.dispose(),t.python.held=null,t.terrain.hulk=t.terrain.guest=t.terrain.backs=t.guest=null;for(let e of this.all)e.dispose()}get now(){return this.all.find(t=>t.biting)||this.all.find(t=>t.angry)||this.pool}settle(){let t=this.world,e=t.python.pos,i=t.terrain,n=t.camera.position,s=1e9;i.backs.length=0,i.hulk=null,t.guest=null;for(let r of this.all){let o=r.croc,h=Math.hypot(o.x-e.x,o.z-e.z)-(r.biting?99:0);o.group.visible=Math.hypot(o.x-n.x,o.z-n.z)<this.reach,h<20+t.python.length&&o.grounded&&(o.gap=this.gap(o))<0&&i.backs.push(o),h<s&&(s=h,i.hulk=h<26?o:null,t.guest=h<40?o:null)}}gap(t){let e=this.world.python,i=1e9;for(let n=0;n<=e.rings;n+=4)i=Math.min(i,Math.abs(e.c[n*3]-t.x)+Math.abs(e.c[n*3+2]-t.z));return i-9*t.size-5}update(t,e,i){let n=this.world.python.pos;for(let s of this.all)(s===this.pool||s.biting||s.croc.gore.value>0||Math.hypot(s.croc.x-n.x,s.croc.z-n.z)<58)&&s.update(t,e,i);this.settle(),this.blood.update(t,this.world.python)}};var tl=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Ae,this.body=new Ae,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*ut,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new zh:new Dh,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),r=this.z-(e?.z??1e6),o=Math.hypot(s,r),h=Math.atan2(r,s);if(e&&!this.flee){let d=Math.cos(Wt(this.yaw-(h+Math.PI))),m=(this.kind==="mouse"?8.4:6.6)*e.noise*W(.72,1.12,d*.5+.5);this.fear=Q(this.fear+t*(o<m?1.1+(1-o/m)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let l=this.flee>0,c=(d,m)=>!i||i(this.x+Math.cos(d)*m,this.z+Math.sin(d)*m),u=d=>{let m=l?h+(Math.random()-.5)*.9:this.lure&&Math.random()<.75?Math.atan2(this.lure.z-this.z,this.lure.x-this.x)+(Math.random()-.5)*.7:Math.random()*ut;for(let x=0;x<9;x++){let p=m+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(p,d))return p}return null};if(this.kind==="frog"){if(this.hop){let p=this.hop;p.t+=t/p.time;let g=Q(p.t);this.x=W(p.x0,p.x1,g),this.z=W(p.z0,p.z1,g);let f=this.terrain.height(p.x1,p.z1);this.y=Math.max(W(p.y0,f,g)+Math.sin(g*Math.PI)*p.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(g*Math.PI)*.5*N(0,.12,g)*N(1,.85,g),p.t>=1&&(this.hop=null,this.landed=.22,this.wait=l?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=bt(this.body.rotation.x,0,20,t),this.wait-=t,this.y=bt(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let p=l?2.9:n?1:1.5,g=u(p);g!=null?this.jump(g,p,l?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=!this.hop&&!this.flee,m=d&&this.wait<.18?1-this.wait/.18:0,x=zt(this.t*.35,5);this.crouch=bt(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,m*.9,this.fear*.7),22,t),this.look=bt(this.look||0,d?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?Q(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*N(-.4,.2,zt(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let d=0;l?(d=6.1,this.wait<=0&&(this.goal=u(3)??h+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),l||(d=this.run?1.9:0),n&&d&&(d=2.6),d&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=bt(this.speed,d,9,t),d&&(this.yaw+=Wt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let m=N(.2,2.5,this.speed),x=!m&&Math.sin(this.t*.7)>.55?1:0;this.upright=bt(this.upright||0,Math.max(x,this.fear*.6)*(1-m),6,t),this.y=bt(this.y,this.terrain.height(this.x,this.z),18,t);let p=(1-m)*(1-this.fear),g=Wt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=bt(this.bent||0,Q(-g*.07,-.5,.5),8,t),this.wash=bt(this.wash||0,this.upright>.5&&zt(this.t*.5,4)>.1?p:0,6,t),this.gazed=bt(this.gazed||0,zt(this.t*.6,8)*.7*p,9,t),this.model.pose({t:this.t,stride:this.stride,run:N(.1,.9,this.speed),gallop:N(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*N(-.1,.3,zt(this.t*.9,2))*(.3+p),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function ip(a){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=ze(a?9:4),n=(o,h,l,c,u,d,m)=>{e.save(),e.translate(o,h),e.rotate(l);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),p=e.createLinearGradient(-u/2,0,u/2,0);p.addColorStop(0,`rgb(${d.map(g=>g*.62|0)})`),p.addColorStop(.45,`rgb(${d})`),p.addColorStop(1,`rgb(${d.map(g=>g*.74|0)})`),e.fillStyle=p,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let g=0;g<m;g++)e.fillRect(-u,c*(.34+g/m*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",m&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let h=o*(.86+i()*.28);return[88*h|0,66*h|0,47*h|0]};if(a){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let h=0;h<24;h++){let l=566-h*24+o*7;n(l,128-o*21+Math.max(0,l-430)*.1+Math.abs(l-300)*.05,-.42*N(300,560,l),112-o*13,34,s(.74+o*.05),0)}}let r=new yi(t);return r.colorSpace=Ge,r.anisotropy=4,r}var el=class{constructor(t){let e=g=>ce(new he({map:g,alphaTest:.5,side:de,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let g of[1,-1]){let f=i.length/3;for(let v=0;v<=20;v++)for(let M=0;M<=8;M++){let y=v/20,_=M/8;if(i.push(g*(.02+y*2.75),.09*Math.sin(Math.min(1,_*1.7)*Math.PI)*(1-y*.6),.62-_*1.75),n.push(y,1-_),v<20&&M<8){let w=f+v*9+M;s.push(w,w+1,w+8+1,w+1,w+8+2,w+8+1)}}}let h=new Ht;h.setAttribute("position",new Tt(i,3)),h.setAttribute("uv",new Tt(n,2)),h.setIndex(s),h.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Qt(h,e(ip(!1)));let l=[Fe([0,0,-.05],[.21,.18,.62]),Fe([0,.07,.6],[.135,.13,.19])],c=Zn([0,.05,.74],[0,-.03,.86],.05,.012),u=en(g=>Zn([g*.1,-.12,-.05],[g*.15,-.38,.24],.05,.028)),d=en(g=>Zn([g*.15,-.38,.24],[g*.16,-.44,.4],.035,.008)),m=Lh((g,f,v)=>{let M=Ee(Ee(l[0](g,f,v),l[1](g,f,v),.13),c(g,f,v),.03);for(let y of[...u,...d])M=Ee(M,y(g,f,v),.03);return M},(g,f,v)=>{let M=1+zt(g*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:f<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(g)-.112,f-.1,v-.68)<.034?[.01,.006,0]:f<-.02?[.3*M,.235*M,.15*M].map(y=>Math.sin(v*46+g*9)>.55?y*.3:y):[.115*M,.062*M,.028*M]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Ae;let x=new Qt(m,ce(new he({vertexColors:!0,roughness:.85}),{tag:"hawk"})),p=new Ze(1.5,1);p.rotateX(-Math.PI/2),p.rotateY(Math.PI),p.translate(0,.02,-.95),p.setAttribute("uv",new Tt([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(p,e(ip(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,r,o=0,h=0,l=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,h,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<c.count;d++){let m=Math.abs(u[d*3]);c.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(r-m*.5)*m*m*.16*l+m*m*.035*(1-l)+m*.06,u[d*3+2]-o*m*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var _a=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new tl(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],te.uPools.value.forEach(t=>{t.z=0}),te.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);te.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<mt-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},nl=class extends _a{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return Ti(t,e)<-1.9&&Gi(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*me.x,n=(Math.random()*2-1)*me.z;let r=this.python.pos;if(this.open(i,n)&&Math.hypot(i-r.x,n-r.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=bt(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,r=this.prey.reduce((h,l)=>Math.min(h,Math.hypot(l.x-s.x,l.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=r<1.9?.55:0,i.update(t);for(let h of[...this.prey]){h.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),h.hop&&!h.heard&&(h.heard=!0,this.sound.hop(h.x,h.z)),h.hop||(h.heard=!1);let l=i.snout;if(Math.hypot(h.x-l.x,h.z-l.z)<.62+i.girth){let c=this.capture(h);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else h.leaves&&(h.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(h),1),h.remove())}this.stream(t),this.pools();let o=i.snout;if(Ti(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},il=4.6,sl=class extends _a{constructor(...e){super(...e,"survival");Sa(this,"open",(e,i)=>Math.hypot(e,i)<Ue-3&&Es(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new el(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Zh(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.crocs=new Qh(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}get lurker(){return this.crocs.now}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.crocs.dispose()}populate(e=20,i=17){let n=this.python.pos;for(let s=0;s<60;s++){let r=Math.random()*ut,o=e+Math.random()*i,h=n.x+Math.cos(r)*o,l=n.z+Math.sin(r)*o;if(this.open(h,l)&&this.prey.every(c=>Math.hypot(c.x-h,c.z-l)>6)){let c=this.prey.filter(u=>u.kind==="frog").length;this.spawn(c<7&&(this.prey.length-c>=4||Math.random()<.64)?"frog":"mouse",h,l);return}}}climbing(e,i,n){let s=this.python,r=this.tree,o=()=>{let x=s.here,p=s.girth*An;return[s.pos.x+x[1]*p,x[0]+x[2]*p,s.pos.z+x[3]*p]},h=()=>[s.here[1],s.here[2],s.here[3]],l=()=>{let x=s.way3;return[x.x,x.y,x.z]},c=this.aloft;if(!c){this.tree=null;for(let v of this.terrain.perches){let M=Math.hypot(v.x-s.pos.x,v.z-s.pos.z);M<5.4&&M>v.o.r*1.4&&(this.tree=v)}if(this.tree&&!r&&!s.moult.off&&this.tell("tree","near"),!this.tree||!i.dive||s.moult.off||this.strike||s.climbing||s.slack>.3)return!1;let x=this.terrain,p=s.c,g=(v,M)=>{let y=0;for(let _=24;_<=s.rings;_+=5){let w=p[_*3]-v,A=p[_*3+2]-M,R=s.r[_]+s.girth;w<R&&w>-R&&w*w+A*A<R*R&&(y=Math.max(y,(p[_*3+1]+s.r[_]-x.height(v,M))*Math.sqrt(1-(w*w+A*A)/(R*R))))}return y},f=this.tree.up([s.pos.x,x.height(s.pos.x,s.pos.z)+s.girth*An,s.pos.z],s.heading,s.girth,g);if(!f)return this.tell("tree","blocked"),!1;s.ride(f,1),c=this.aloft={q:this.tree,phase:"up",push:0},this.climbs=(this.climbs||0)+1,this.coiling=this.idle=0,s.liftTo=s.mouthTo=0,this.tell("tree","up")}let u=s.route,d=s.y[0]-this.terrain.height(s.pos.x,s.pos.z),m=()=>{c.phase="down",s.lookAt=null,s.dart=!1,s.ride(c.q.down(o(),l(),h(),s.girth,i.angle==null?null:n+i.angle),-1),this.tell("tree","down")};if(s.hang=bt(s.hang,c.phase==="rest"?1:0,c.phase==="lunge"?20:2,e),s.hang<.004&&(s.hang=0),c.phase==="up")s.speed=bt(s.speed,2.7*N(-.15,1.2,u.end-u.u),4,e),s.glide(s.speed*e,e)?(c.phase="rest",s.speed=0,c.t=0,this.tell("tree","rest")):i.dive&&d>1.6&&u.u>2&&m();else if(c.phase==="rest"){s.speed=0,c.t+=e,c.push=i.angle==null?0:c.push+e;let x=this.below();if(s.lookAt=x,c.t>4&&Math.floor(c.t/5)!==Math.floor((c.t-e)/5)&&!this.prey.some(p=>Math.hypot(p.x-s.pos.x,p.z-s.pos.z)<9)&&this.populate(9,4),i.dive||c.push>.4)m();else if(i.strike&&this.cool<=0){let p=s.snout,g=l(),f=x||{x:p.x+g[0]*1.6,z:p.z+g[2]*1.6},v=Math.hypot(f.x-s.pos.x,f.z-s.pos.z)||1,M=s.headLength*.55;c.aim=x,s.ride(c.q.lunge(o(),g,h(),s.girth,[f.x-(f.x-s.pos.x)/v*M,this.terrain.height(f.x,f.z)+s.girth*.9,f.z-(f.z-s.pos.z)/v*M]),0),c.phase="lunge",c.t=0,c.hit=!1,this.energy-=.5,this.sound.strike()}}else if(c.phase==="lunge"){s.dart=!0,s.mouthTo=1,s.speed=14,c.t+=e;let x=s.glide(W(9,24,Q(c.t/.12))*e,e),p=s.snout;for(let g of[...this.prey])!c.hit&&!g.gone&&Math.hypot(g.x-p.x,g.z-p.z)<.95&&p.y-g.y<1.1&&(this.feed(g),c.hit=!0);(x||c.hit)&&(c.phase="back",c.t=0,s.speed=0,s.dart=!1,s.lookAt=null)}else c.phase==="back"?(c.t+=e,s.mouthTo=c.hit&&c.t<.8?.2*(1+Math.sin(c.t*22)):0,c.t>.25&&(s.speed=bt(s.speed,2.2,3,e),s.glide(-Math.min(s.speed,.3+u.u*2)*e,e),u.u<.004&&(s.glide(-1,e),s.speed=0,c.phase="rest",c.t=0,this.cool=.3))):(s.speed=bt(s.speed,2.9,3,e),s.glide(s.speed*e,e)&&(s.land(),this.aloft=null,s.hang=0,this.want=s.heading));return!0}shedding(e){let i=this.python,n=i.moult,s=i.shed;if(i.shed="",!n.phase||n.phase==="left")i.grown>=(this.outgrown||(this.outgrown=14.5))&&!this.aloft&&!n.fresh&&(this.outgrown=i.grown+9,n.ripen());else if(n.phase==="dull"&&n.dull>=.7&&!i.climbing&&!this.strike&&i.sunk<.05&&i.speed>1){let r=i.snout;(Math.min(this.terrain.still(r.x,r.z),this.terrain.still(i.pos.x,i.pos.z)-.25)<i.girth+.4||n.wait>45)&&(n.begin(),this.tell("shed","off"))}s==="ripe"?this.tell("shed","ripe"):s==="done"&&(this.score+=40,this.energy=Math.min(100,this.energy+20),this.shed=(this.shed||0)+1,this.tell("score"),this.tell("shed","done"))}below(){let e=this.python,i=null,n=5.2;for(let s of this.prey){let r=Math.hypot(s.x-e.pos.x,s.z-e.pos.z),o=Math.abs(Wt(Math.atan2(s.z-e.pos.z,s.x-e.pos.x)-e.headYaw));!s.gone&&o<1.25&&r>1&&r+o<n&&(n=r+o,i=s)}return i}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let r of e.sunk>.4?this.shoal.fish:this.prey){if(r.gone)continue;let o=Math.hypot(r.x-i.x,r.z-i.z),h=Math.abs(Wt(Math.atan2(r.z-e.pos.z,r.x-e.pos.x)-e.headYaw));o>il+1.4||h>.75||o+h*4<s&&(s=o+h*4,n=r)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?il:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=bt(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?Q(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,il+.8):il,this.sound.strike());else if(i.phase==="launch"){let s=W(38,22,Q(i.moved/i.reach)),r=Math.min(s*e,i.reach-i.moved),o=n.odometer,h=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,l=!1;for(let u=0;u<r&&!l;u+=.04){let d=Math.min(.04,r-u);h&&n.bend(Math.atan2(h.z-n.pos.z,h.x-n.pos.x),d),l=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,l||n.advance(Math.cos(n.heading)*d,Math.sin(n.heading)*d,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=l,i.moved+=r,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=Q((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(l||i.moved>=i.reach-.01||r>.1&&n.odometer-o<r*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=bt(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,r=_e(s.x,s.z),o=this.near;this.near=r<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||r>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=Q(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let h=0;if(this.under){let l=this.strike?.aim||this.target();h=n.speed<.5&&!this.strike?9:l?.kind==="fish"?Q(mt-l.y+.1,.7,2.8):1.9}n.sunkTo=h}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*Q(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){this.aloft?s.speed=0:s.steer(e,{want:null,speed:0,sway:0}),s.slack=bt(s.slack,0,5,e),s.dead=bt(s.dead,1,4,e)*(1-s.high),s.update(e),this.crocs.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e;let r=this.climbing(e,this.near?{...i,dive:!1}:i,n);this.diving(e,r||this.tree?{...i,dive:this.near&&i.dive}:i);let o=i.angle!=null,h=o&&i.sprint&&this.energy>4;if(r?this.want=s.heading:i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),!r)if(this.strike)this.striking(e);else if(o){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let x=1-(i.force!=null?1-Q(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(h?8.7:4.7)*x*(1-.12*this.cover),agility:h?4.2:3.7,sway:h?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let p=Q(this.coiling/(s.length*.82)),g=W(1.9+s.length*.045,s.girth*2.1,p),f=s.sunk>.3?N(-4.6,-2.8,_e(s.pos.x,s.pos.z)):0,v=Wt(Math.atan2(Nt.z-s.pos.z,Nt.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+W(1,Q(v,-1,1),f),speed:2.1*(1-p*.55),agility:s.speed/(s.sunk>.3?W(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,p):g),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let p=this.target();s.lookAt=p,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:bt(s.slack,0,9,e)),s.update(e),this.shedding(e);let l=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged,s.high*N(1,2.4,s.y[0]-this.terrain.height(s.pos.x,s.pos.z)));for(let x of[...this.prey])!this.strike&&!r&&Math.hypot(x.x-l.x,x.z-l.z)<.62+s.girth*.5&&this.feed(x);if(!this.strike&&s.sunk>.4)for(let x of this.shoal.fish)!x.gone&&Math.hypot(x.x-l.x,x.z-l.z)<.34+s.girth*.4&&Math.abs(x.y-s.y[0])<.6&&this.feed(x);let c={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+Q(s.speed/4.7,0,1)*.5+N(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)*(1-.85*s.high)},u=this.aloft?.phase==="rest"?{x:s.pos.x,z:s.pos.z}:null;this.prey.forEach(x=>{let p=x.hop;x.lure=u,x.update(e,c,this.open),x.hop&&!p&&this.sound.hop(x.x,x.z)}),this.crocs.update(e,c,!1);let{croc:d,biting:m}=this.crocs.pool;this.shoal.update(e,c,{x:d.head.x,y:d.head.y,z:d.head.z,noise:m?1.3:.05});for(let x of[...this.prey])Math.hypot(x.x-s.pos.x,x.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(x),1),x.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(h?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=te.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*ut,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let r=1-i.t/i.total,o=W(13,1.7,N(0,.95,r));i.a+=e*W(.55,1.5,r);let h=n.x+Math.cos(i.a)*o,l=n.z+Math.sin(i.a)*o;i.x=bt(i.x??h,h,6,e),i.z=bt(i.z??l,l,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=te.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,N(.1,.5,zt(this.time*.8,6))),this.exposed=W(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let r=1-i.t/.62,o=i.fx,h=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(W(o.x,n.x,r),W(o.y,1.1,r*r*.4+r*.6),W(o.z,n.z,r),h,-.9*(1-r),1.2,1-r*.4),s.set(W(i.x,n.x,r),W(i.z,n.z,r),Math.PI/2-h,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=h-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let r=1-i.t/2.4,o=r*r*26+r*5,h=i.a+Math.PI/2,l=i.low?1.1+r*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(h)*o,u=i.oz+Math.sin(h)*o;this.hawk.pose(c,l,u,h,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-r))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?Q(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let r of this.terrain.cover){let o=Math.hypot(r.x-e.x,r.z-e.z)-r.r;o<n&&(n=o,i=r)}let s=_e(e.x,e.z)+1.6;return s<n&&this.crocs.pool.asleep?{x:Nt.x,z:Nt.z,r:Nt.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?N(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},rl=class extends _a{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),r=n>0?e.travel+Q(Wt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=Wt(e.around(r,7)-r)),e.steer(t,{want:r+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(h,l)=>Ti(h,l)<-2&&Gi(h,l)>.5&&Math.hypot(h-i.x,l-i.z)>4,!0)),this.stream(t),this.pools()}};var Jn=a=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`,Qn={sound:Jn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:Jn('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:Jn('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:Jn('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),climb:Jn('<path d="M12 21V9m0 5 4-3m-4 0L9 9"/><path d="M8 12.5A4.2 4.2 0 0 1 6.4 5.6 5.6 5.6 0 0 1 17 5a4.2 4.2 0 0 1-.8 7.6"/>'),strike:Jn('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:Jn('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:Jn('<path d="M5 12h14m-6-6 6 6-6 6"/>')},al=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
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
      <section class="wild-photo" aria-label="Photo mode" hidden><p role="status" data-note></p><div><button type="button" data-act="back">Back</button><button type="button" class="is-main" data-act="snap">Save picture</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-photo").hidden=t!=="photo",t==="photo"&&(this.q(".wild-hud").hidden=!0,this.note(this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom",0)),this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"||t==="photo"}note(t,e=2.6){clearTimeout(this.noted);let i=this.q("[data-note]"),n=this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom";i.textContent=t,e&&(this.noted=setTimeout(()=>{i.textContent=n},e*1e3))}get coarse(){return matchMedia("(pointer: coarse)").matches}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t){this.where=t,this.root.dataset.pool=t;let n=this.q('[data-hold="dive"]');n.setAttribute("aria-pressed",t==="under"||t==="aloft"),n.setAttribute("aria-label",t==="aloft"?"Climb down":t==="tree"?"Climb":"Dive")}if(this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t,this.aim(null)),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}hurt(t){t=Math.round(t*50)/50,t!==this.ache&&(this.ache=t,this.q(".wild-hurt").style.opacity=t)}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="photo"]').hidden=!!n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},ol=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let m=n[u.code],x=d==="playing";if(x&&(m||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),m?(this.keys.add(m),this.tapped.add(m)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(d==="photo"){if(u.code==="Escape"||u.code==="KeyF")u.repeat||i("back");else if(/^(Arrow|Equal|Minus|NumpadAdd|NumpadSub)/.test(u.code))i(`look:${u.code}`);else if(!m)return;u.preventDefault(),u.stopPropagation();return}if(m&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(m);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyF"&&(x||d==="paused"))i("photo");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),r=t.q(".wild-stick i"),o=t.canvas,h=u=>{let d=u.clientX-this.stick.x,m=u.clientY-this.stick.y,x=Math.hypot(d,m),p=Math.min(x,46);r.style.transform=`translate(${d/(x||1)*p}px, ${m/(x||1)*p}px)`,this.stick.angle=x>9?Math.atan2(m,d):this.stick.angle,this.stick.force=x>9?p/46:0},l=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",r.style.transform=""},o.addEventListener("pointerdown",l),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&h(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,m=x=>p=>{p.preventDefault(),u.classList.toggle("is-on",x),d!=="sprint"?x&&(this[d]=!0):this.held.sprint=x};u.addEventListener("pointerdown",m(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,m(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(r=>r.offsetParent&&!r.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=h=>this.keys.has(h)||this.tapped.has(h)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:r,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:r,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var hl=class a{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),r=s.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=h=>fetch(`${this.base}audio/${h}.mp3`).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l));try{let[h,l,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let m=0;m<4;m++){let x=this.loop(h,.34,m*h.duration/4.3,.97+m*.02),p=this.panner(9);x.gain.disconnect(),x.gain.connect(p).connect(this.master),this.beds.push({p,gain:x.gain.gain,dx:Math.cos(m*1.571+.6)*14,dz:Math.sin(m*1.571+.6)*14,y:9})}let u=this.loop(l,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(c,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.frogLevel=d.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0,h=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;o+=(c-o)*.45,h+=(o-h)*.06,r[l]=(o-h)*.16}for(let l=0;l<1500;l++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,d=.04+Math.random()**4*.5,m=e*(.003+Math.random()*.01)|0;for(let x=0;x<m*4;x++)r[(c+x)%i]+=Math.sin(x*u)*d*Math.exp(-x/m)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,r,o,h]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let l=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,d=(u+h)%o/o,m=d<.45?Math.sin(d/.45*Math.PI):0;m&&(l[c]+=Math.sin(u*r*6.283)*m*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,r=s.createBufferSource(),o=s.createGain();return r.buffer=t,r.loop=!0,r.playbackRate.value=n,o.gain.value=e,r.connect(o).connect(this.master),r.start(0,i),{s:r,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:r,sky:o,under:h}){if(!this.context)return;let l=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(l.positionX?(l.positionX.value=e.x,l.positionY.value=2.4,l.positionZ.value=e.z,l.forwardX.value=c,l.forwardY.value=0,l.forwardZ.value=u,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,2.4,e.z),l.setOrientation(c,0,u,0,1,0)),this.level=bt(this.level||0,Q(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==h&&(this.sunken=h,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(h?420:2e4,this.context.currentTime,h?.09:.16),this.burst({freq:h?380:1100,sweep:h?140:2600,time:.5,volume:.5,q:.6})),h&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let m=240+Math.random()*380;this.tone({from:m,to:m*1.9,time:.07,volume:.22})}if(!this.ready)return;let d=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let m of this.beds)m.gain.value=d;for(let m of this.beds)a.put(m.p,e.x+m.dx,m.y,e.z+m.dz);a.put(this.stream,s.x,0,s.z),a.put(this.frogs,r.x,.3,r.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return a.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:r=0,to:o=this.master,delay:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+h,u=l.createBufferSource(),d=l.createBiquadFilter(),m=l.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,c),r&&d.frequency.exponentialRampToValueAtTime(r,c+i),m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(n,c+i*.15),m.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(m).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:r=this.master,delay:o=0,wobble:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+o,u=l.createOscillator(),d=l.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),h){let m=l.createOscillator(),x=l.createGain();m.frequency.value=27,x.gain.value=h,m.connect(x).connect(u.frequency),m.start(c),m.stop(c+i)}d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(r),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}crunch(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=i?.55:1;this.burst({freq:1500*s,sweep:420*s,time:.05,volume:1,q:.9,to:n});for(let r=0;r<5;r++)this.burst({freq:(900+Math.random()*1500)*s,time:.022+Math.random()*.02,volume:.75-r*.1,q:2.4,to:n,delay:.035+r*.032+Math.random()*.02});this.burst({freq:260,sweep:90,time:.32,volume:.9,type:"lowpass",to:n,delay:.02}),this.tone({from:105,to:38,time:.3,volume:.7,out:n}),this.hiss(t,e)}thrash(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=.75+Math.random()*.4;i?(this.burst({freq:420,sweep:1500,time:.2,volume:.5*s,q:.5,to:n}),this.burst({freq:150,time:.17,volume:.55*s,type:"lowpass",to:n})):(this.burst({freq:2100,sweep:900,time:.14,volume:.3*s,q:.6,to:n}),this.burst({freq:170,time:.12,volume:.6*s,type:"lowpass",to:n})),this.burst({freq:620,sweep:260,time:.08,volume:.4*s,q:3,to:n,delay:.03})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var cu=1.5,np=17,ll=class{constructor(t){this.game=t,this.on=!1;let e=t.hud.canvas,i=this.fingers=new Map,n=()=>{let[r,o]=[...i.values()];return Math.hypot(r.x-o.x,r.y-o.y)};e.addEventListener("pointerdown",r=>{!this.on||r.pointerType==="mouse"&&r.button||(r.preventDefault(),i.set(r.pointerId,{x:r.clientX,y:r.clientY}),e.setPointerCapture?.(r.pointerId),i.size===2&&(this.span=n()))}),e.addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!this.on||!o)return;let h=r.clientX-o.x,l=r.clientY-o.y;o.x=r.clientX,o.y=r.clientY;let c=i.size;if(!(c>2)){if(c===2){let u=n();u>20&&this.span>20&&this.zoom(this.span/u),this.span=u}this.turn(-h*.0062/c,l*.005/c)}});let s=r=>{i.delete(r.pointerId),i.size===2&&(this.span=n())};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,s);e.addEventListener("wheel",r=>{this.on&&(r.preventDefault(),this.zoom(Math.exp(Q(r.deltaY*(r.deltaMode?16:1),-120,120)*.0016)))},{passive:!1})}open(){let t=this.game,e=t.world.python,i=t.eye;this.on=!0,this.fingers.clear(),this.x=e.head.position.x,this.y=e.head.position.y,this.z=e.head.position.z,this.under=i.y<mt;let n=i.x-this.x,s=i.y-this.y,r=i.z-this.z,o=Math.hypot(n,s,r)||1;this.a=Math.atan2(r,n),this.b=Q(Math.asin(s/o),-.2,1.35),this.d=Q(o*.8,cu,np),this.dirty=!0}close(){this.on=!1,this.fingers.clear()}turn(t,e){this.a+=t,this.b=Q(this.b+e,-.35,1.45),this.dirty=!0}zoom(t){this.d=Q(this.d*t,cu,np),this.dirty=!0}key(t){if(t==="ArrowLeft")this.turn(.12,0);else if(t==="ArrowRight")this.turn(-.12,0);else if(t==="ArrowUp")this.turn(0,.12);else if(t==="ArrowDown")this.turn(0,-.12);else if(t==="Equal"||t==="NumpadAdd")this.zoom(.88);else if(t==="Minus"||t==="NumpadSubtract")this.zoom(1.14);else return!1;return!0}aimed(){let t=this.game,e=t.world,i=e.terrain,n=e.camera,s=n.position,r=Math.cos(this.b);s.set(this.x+Math.cos(this.a)*r*this.d,this.y+Math.sin(this.b)*this.d,this.z+Math.sin(this.a)*r*this.d);let o=24;for(let h=3;h<=o;h++){let l=h/o,c=W(this.x,s.x,l),u=W(this.z,s.z,l),d=W(this.y,s.y,l);if(i.still(c,u)<.12&&d<i.groundHeight(c,u)+(e.python.climbing?1:1.6)){let m=Math.max(cu/this.d,(h-1)/o);s.set(W(this.x,s.x,m),W(this.y,s.y,m),W(this.z,s.z,m));break}}for(let h=0;h<2;h++)t.aside(s),!this.under&&s.y<i.groundHeight(s.x,s.z)+2.2&&i.resolve(s,.4),this.under?t.inside(s):s.y=Math.max(s.y,i.groundHeight(s.x,s.z)+.28,_e(s.x,s.z)<1||i.groundHeight(s.x,s.z)<mt?mt+.26:-9);n.lookAt(this.x,this.y+.04,this.z),n.updateMatrixWorld(),e.flora.crown.mesh.visible=e.air.shafts.visible=s.y<11&&!this.under}draw(){if(!this.dirty)return;this.dirty=!1,this.aimed();let t=this.game.world;t.update(0,this.game.focus.clone().set(this.x,0,this.z),16),t.render()}async save(){let t=this.game.world,e=t.renderer,i=Math.max(t.w,t.h),n=e.getPixelRatio(),s=Math.min(2880,e.capabilities.maxTextureSize),r=null;try{e.setPixelRatio(Math.max(n,Math.min(3,s/i))),e.setSize(t.w,t.h,!1),this.dirty=!0,this.draw(),r=await new Promise(c=>e.domElement.toBlob(c,"image/jpeg",.93))}finally{t.resize(),this.dirty=!0,this.on&&this.draw()}if(!r)return!1;let o="snake-into-the-wild.jpg",h=new File([r],o,{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[h]}))try{return await navigator.share({files:[h]}),!0}catch(c){if(c.name==="AbortError")return null}let l=document.createElement("a");return l.href=URL.createObjectURL(r),l.download=o,document.body.append(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),2e4),!0}};var _v=new V,wv=new V,ts=new V;function sp(a,t,e,i,n){let s=a,r=[],o=s.s[e],h=(2.5-n)*1.257;for(let d of[-.62,-.46,-.32,-.16,0,.16,.32,.46,.62]){let m=e,x=o+d*s.r[e]/.45;for(;m>2&&s.s[m]>x;)m--;for(;m<s.rings-3&&s.s[m]<x;)m++;let p=m*3,g=s.c[p+3]-s.c[p-3],f=s.c[p+4]-s.c[p-2],v=s.c[p+5]-s.c[p-1],M=Math.hypot(g,v)||1,y=Math.hypot(M,f),_=-v/M,w=g/M,A=-g*f/M/y,R=M/y,b=-v*f/M/y;for(let E=0;E<9;E++){let P=h+(E/8-.5)*2.4,S=Math.cos(P),C=Math.sin(P),L=A*S+_*C,T=R*S,I=b*S+w*C,z=s.r[m]*1.02;r.push({x:s.c[p]+L*z,y:s.c[p+1]+T*z,z:s.c[p+2]+I*z,nx:L,ny:T,nz:I,w:Math.exp(-(((P-h)/.8)**2))*(Math.abs(d)>.3?1:.4)})}}let l=t.box.map(([d,m,x,p,g,f])=>({inv:new Xt().copy(t.bones[d].matrix).invert(),lo:[-m,x,g],hi:[m,p,f]}));for(let d of l)d.at=r.map(m=>_v.set(m.x,m.y,m.z).applyMatrix4(d.inv).toArray());let c=[];for(let d=0;d<=s.rings;d+=3)Math.abs(s.s[d]-o)>.9+s.r[e]&&c.push(d);let u=r.reduce((d,m)=>d+m.w,0);return(d,m,x)=>{for(let f of l)f.eye=wv.set(d,m,x).applyMatrix4(f.inv).toArray(f.eye||[]);let p=c.filter(f=>{let v=f*3;return s.r[f]>.06&&(s.c[v]-d)**2+(s.c[v+2]-x)**2<40}),g=0;for(let f=0;f<r.length;f++){let v=r[f];ts.set(d-v.x,m-v.y,x-v.z);let M=ts.length(),y=(ts.x*v.nx+ts.y*v.ny+ts.z*v.nz)/M;if(y<.12)continue;let _=!1;for(let w of l){let A=w.at[f],R=0,b=1;for(let E=0;E<3&&R<=b;E++){let P=w.eye[E]-A[E]||1e-9,S=(w.lo[E]-A[E])/P,C=(w.hi[E]-A[E])/P;R=Math.max(R,Math.min(S,C)),b=Math.min(b,Math.max(S,C))}if(R<=b){_=!0;break}}if(!_){for(let w of p){let A=w*3,R=s.c[A]-v.x,b=s.c[A+1]-v.y,E=s.c[A+2]-v.z,P=(R*ts.x+b*ts.y+E*ts.z)/M;if(P>0&&P<M&&R*R+b*b+E*E-P*P<s.r[w]**2){_=!0;break}}_||(g+=v.w*N(.12,.5,y))}}for(let f=.35;f<=1.01;f+=.13){let v=r[40].x+(d-r[40].x)*f,M=r[40].z+(x-r[40].z)*f,y=r[40].y+(m-r[40].y)*f;i.groundHeight(v,M)>y-.1&&(g*=.3),g*=.15+.85*N(-.05,.5,i.still(v,M))}return g/u}}var bv={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},Xe={get:(a,t)=>{try{return localStorage.getItem(`snake-wild-${a}`)??t}catch{return t}},set:(a,t)=>{try{localStorage.setItem(`snake-wild-${a}`,t)}catch{}}},cl=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+Xe.get("best-classic",0),survival:+Xe.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+Xe.get("sky",0)||0,this.hud=new al(t,l=>this.act(l)),this.hud.state("loading"),this.sound=new hl(e),this.sound.on=Xe.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new ol(this.hud,()=>this.visible()?this.state:"",l=>this.act(l)),this.photo=new ll(this);let r=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),h=o??Xe.get("tier",r||(navigator.deviceMemory||8)<=4?1:2);this.world=new Yh(this.hud.canvas,Q(+h||0,0,2)),this.fixed=o!=null,this.eye=new V(0,4,8),this.aim=new V,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena(),this.photo.dirty=!0)}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new V(i*(me.x+1),.4,n*(me.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.photo.close(),this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:nl,survival:sl,attract:rl}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,Xe.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+Xe.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;if(t==="classic"||t==="survival")this.sound.start(),this.start(t);else if(t==="retry")e!=="attract"&&(this.sound.start(),this.start(e));else if(t==="pause")this.hold();else if(t==="resume")this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0}));else if(t==="photo"){if(this.state==="playing"&&!this.mode.over&&this.hold(),this.state!=="paused")return;this.state="photo",this.hud.state("photo",e),this.photo.open(),this.photo.draw(),this.hud.q('[data-act="snap"]').focus({preventScroll:!0})}else if(t==="back"){if(this.state!=="photo")return;this.photo.close(),this.state="paused",this.drawn=!1,this.cut=!0,this.film(.001),this.world.update(0,this.focus,this.span),this.world.render(),this.drawn=!0,this.hud.state("paused",e),this.hud.q('[data-act="photo"]').focus({preventScroll:!0})}else if(t==="snap"){if(this.state!=="photo"||this.snapping)return;this.snapping=!0,this.photo.save().catch(()=>!1).then(i=>{this.snapping=!1,i!=null&&this.hud.note(i?"Picture saved":"The picture could not be saved")})}else t.startsWith("look:")?this.photo.key(t.slice(5)):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),Xe.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+Xe.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(Xe.set("dived",+Xe.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="tree"){let s=+Xe.get("climbed",0),r=this.controls.touch;e==="near"?s<3&&n.say(r?"Tap the tree button to climb":"Press E to climb","",5):e==="up"?(Xe.set("climbed",s+1),n.say("")):e==="rest"?s<5&&n.say("Hidden. Strike prey passing below","",6):e==="blocked"?n.say("No room to climb from here","",3):n.say("")}else if(t==="shed")n.say(e==="ripe"?"Your skin is loose. Rub past a rock or tree":e==="off"?"Keep crawling out of the old skin":"Fresh skin. 40 points and energy",e==="done"?"safe":"",e==="ripe"?7:4);else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),Xe.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+Xe.get("croc",0)<4&&(Xe.set("croc",+Xe.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="there"?+Xe.get("basker",0)<4&&(Xe.set("basker",+Xe.get("basker",0)+1),n.say("A crocodile is resting here. Keep away from its head","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"&&(this.ache=1,this.controls.touch&&!this.still&&navigator.vibrate?.([70,60,40,60,40])),e==="bite"?n.say("Bitten! Get away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="there"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,r=s>this.scores[i];r&&(this.scores[i]=s,Xe.set(`best-${i}`,s)),this.fell=.85,this.record=r,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(!(this.state==="paused"||this.state==="photo")){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.hurt(this.ache=i.lurker.state==="hold"?.85+.15*Math.cos(i.lurker.t*9):Math.max(0,(this.ache||0)-t*.8)),this.hud.pool(i.under?"under":i.near?"near":i.aloft?i.aloft.phase==="down"?"":"aloft":i.tree&&!this.world.python.climbing?"tree":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let r=Math.atan2(s.z-Nt.z,s.x-Nt.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(r-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&this.world.python.moult.phase!=="off"&&!i.aloft&&!i.tree&&!i.over&&i.time>9&&this.way<8){let r=Math.hypot(Nt.x-s.x,Nt.z-s.z)>16;!this.way&&r&&this.hud.say("A clear pool is this way");let o=this.way&&this.hud.said!=="A clear pool is this way";this.way=r&&!o?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(Nt.z-s.z,Nt.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&!o&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(bv[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,r=this.mode,o=i.camera,h=o.aspect<1.12,l=new V(s.x,n.y[0]||.4,s.z),c=new V,u=new V,d=46,m=5,x=1,p=17,g=.019;if(i.sight=null,r.name==="classic"){d=36;let w=h!==!!this.look.classic,A=w?h?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,g=.0035,m=3.2,p=w?17:21.5,w){let R=Math.tan(d*Math.PI/360)*A,b=Math.max(0,me.x+2.4-R*o.aspect),E=Math.max(0,me.z+2.6-R);u.set(Q(s.x+Math.cos(n.travel)*1.6,-b,b),0,Q(s.z+Math.sin(n.travel)*1.6,-E,E))}r.over&&u.lerp(l,.35),c.set(u.x,A*.972,u.z+A*.235)}else if(r.name==="survival"){let w=this.look.survival,A=n.girth-.37;this.yaw=e?n.travel:this.yaw+Wt(n.travel-this.yaw)*(1-Math.exp(-(r.strike||r.coiling?.25:Q(n.speed/4.7)*1.55)*t));let[R,b,E]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][w].map((z,U)=>z*(1+A*(U<2?1.1:.3))*(h&&U<2?1.28:1));d=w===2?50:46,w===1&&(p=20),g=w===1?.012:.019;let P=Math.cos(this.yaw),S=Math.sin(this.yaw);if(u.set(s.x+P*E,.3,s.z+S*E),c.set(s.x-P*R,b,s.z-S*R),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),m=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let z=w===2?.8:w===1?1.3:1,U=(4.7+A*4)*z,O=h?1.9+A:1.1+A;d=h?74:56,g=.002,m=3.6,c.set(s.x-P*U-S*O,n.y[0]+(1.05+A)*z,s.z-S*U+P*O),u.set(s.x+P*1.4,n.y[0]-.12,s.z+S*1.4),this.inside(c)}if(n.climbing){let z=r.aloft?.q||r.lastTree;if(z){r.lastTree=z;let U=r.lifted=bt(r.lifted||0,r.aloft&&(r.aloft.phase!=="up"||n.y[0]-i.terrain.height(s.x,s.z)>1)?1:0,2.2,t);if(U>.01){let O=z.at(3),X=(w===1?10.5:w===2?6:8)*(1+A*.5)*(h?1.35:1),Z=this.perchView(z,O,X,r),et=W(s.x,O.x,.45),ht=W(s.z,O.z,.45);c.lerp(new V(et+Math.cos(Z)*X,i.terrain.groundHeight(et,ht)+(w===1?5.4:w===2?1.5:3),ht+Math.sin(Z)*X),U),u.lerp(new V(et,i.terrain.groundHeight(et,ht)+2.5,ht),U),m=W(m,1.7,U),this.yaw+=Wt(Math.atan2(u.z-c.z,u.x-c.x)-this.yaw)*(1-Math.exp(-1.7*t)),e&&(this.yaw=Math.atan2(u.z-c.z,u.x-c.x))}}this.aside(c)}else r.lifted=0;let C=r.lurker,L=!r.over&&C.hurt&&(C.state==="hold"||C.state==="release"&&C.t<.45),T=L&&!this.still;this.part=e&&!L?0:bt(this.part||0,L?1:0,L?9:2,t),L&&(this.torn=C.hurt),this.near=e&&!T?0:bt(this.near||0,T?1:0,T?5:1.8,t);let I=T||this.near>.01&&this.seen?C.loop((T?C.hurt:this.seen).s)*3:-1;if(I>=0){let z=n.c[I],U=n.c[I+1],O=n.c[I+2],X=this.close||(this.close=new V);if(this.away=(this.under?3.3:4.1)*(1+A*.8)*(h?1.35:1),T&&this.seen!==C.hurt&&(this.seen=C.hurt,this.arc=Math.atan2(this.eye.z-O,this.eye.x-z),this.slope=.5,this.side=null),T&&C.t>.1&&(!this.side||this.side.of!==C.state||C.t>this.side.t+.3)&&(this.side=this.openSide(C,h,this.side?.8:2.5),this.side.of=C.state,this.side.t=C.t),this.side){let Z=1-Math.exp(-7*t);this.arc+=Q(this.side.a-this.arc,-9*t,9*t)*(e?1:Math.min(1,Z*2)),this.slope+=(this.side.up-this.slope)*Z}this.stand(X,z,U,O,this.arc,this.slope,this.away),c.lerp(X,this.near),u.lerp(X.set(z,U+.1,O),this.near*.95),m=W(m,9,this.near)}if(this.part>.01&&this.torn){let z=C.loop(this.torn.s)*3;i.sight=(this.gaze||(this.gaze=new V)).set(n.c[z],n.c[z+1],n.c[z+2]).lerp(l,1-this.part)}r.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*r.jolt*.7,c.y+=(Math.random()-.5)*r.jolt*.7)}else{let w=n.travel+1.15+Math.sin(i.time*.07)*.5,A=h?8.8:6.6;d=36,m=.9,x=.6,g=.024,c.set(s.x+Math.cos(w)*A,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(w)*A),c.y+=Math.max(mt,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(l),u.y+=.1;let R=new V(Math.sin(w),0,-Math.cos(w));h?u.y-=.95:u.addScaledVector(R,document.documentElement.dir==="rtl"?1.05:-1.05);let b=h?1.15:.5;u.x+=Math.cos(n.travel)*b,u.z+=Math.sin(n.travel)*b,this.still&&(m=3)}let f=e?1:1-Math.exp(-m*t);this.eye.lerp(c,f),this.aim.lerp(u,e?1:1-Math.exp(-(m+1.2)*t)),n.climbing&&this.aside(this.eye),this.cut=!1,r.name==="survival"?(Math.abs(this.eye.y-mt)<.24&&(this.eye.y=mt+(this.under?-.24:.24)),this.eye.y<mt?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<mt;if(!this.still&&r.name==="survival"&&(this.rush=bt(this.rush||0,N(5.4,8.2,n.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&r.name==="survival"){let w=i.time;this.lean=bt(this.lean||0,Q(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(w*.53)*.0022+Math.sin(w*1.31)*.0012),o.rotateY(Math.sin(w*.41+1)*.0026),o.rotateZ(this.lean)}te.uCut.value=x;let M=i.sight?this.part:0;te.uOpen.value=M,te.uClear.value=W(W(.93,.62,r.lifted||0),1.12,M);let y=i.weather.now;g*=y.fog,i.scene.fog.density=e||v?g:bt(i.scene.fog.density,g,3,t);let _=o.position.y>11;i.flora.crown.mesh.visible=!_,i.air.shafts.visible=!_&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=bt(i.renderer.toneMappingExposure,(r.name==="classic"?1.62:1.22)*y.expose,4,t),i.butterflies.mesh.visible=r.name!=="classic",te.uDapple.value=bt(te.uDapple.value,(r.name==="classic"?.66:1)*y.dapple,4,t),this.focus=r.name==="classic"&&p>20?new V(0,0,0):l,this.span=p,i.center=r.name==="classic"?null:l}openSide(t,e,i){let n=this.world,s=n.python,r=t.loop(t.hurt.s),o=r*3,h=s.c[o+1],l=sp(s,t.croc,r,n.terrain,t.hurt.around),c=this.arc,u=this.under,d=new V,m=-99,x={a:c,up:.5};for(let p=-12;p<=12;p++)for(let g of u?[.12,.4,.7]:[.3,.55,.85]){let f=c+p*.2;if(Math.abs(p*.2)>i)continue;this.stand(d,s.c[o],h,s.c[o+2],f,g,this.away);let v=l(d.x,d.y,d.z)-.008*Math.abs(p)-(u?0:.04*Math.abs(g-.55));v>m&&(m=v,x={a:f,up:g,v})}return x}stand(t,e,i,n,s,r,o){let h=Math.cos(r)*o;return t.set(e+Math.cos(s)*h,(this.under?i:Math.max(i,mt))+Math.sin(r)*o,n+Math.sin(s)*h),this.under?this.inside(t):t.y=Math.max(t.y,this.world.terrain.groundHeight(t.x,t.z)+.9),t}perchView(t,e,i,n){if(this.viewed?.q===t&&this.viewed.dist===i&&this.viewed.climb===n.climbs)return this.viewed.a;let s=n.aloft?.phase==="up"?this.world.python.route?.R:null,r=s?s.n-1:0,o={};s&&t.branch(s.x[r],s.y[r],s.z[r],o);let h=Math.hypot(o.x,o.z)||1,l=s?o.x/h:0,c=s?o.z/h:0,u=-9,d=0;for(let m=0;m<24;m++){let x=m/24*Math.PI*2,p=t.a+x,g=3;for(let v=1.5;v<=i+.5;v+=.5)g=Math.min(g,this.world.terrain.clearance(e.x+Math.cos(p)*v,e.z+Math.sin(p)*v));let f=Math.min(g,1.5)+Math.abs(Math.sin(x))*1.2+Math.cos(x)*.15+(Math.cos(p)*l+Math.sin(p)*c)*1.6;f>u&&(u=f,d=p)}return this.viewed={q:t,dist:i,a:d,climb:n.climbs},d}inside(t){let e=_e(t.x,t.z)+1.5,i=Nt.x-t.x,n=Nt.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=Q(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,mt-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let r=t.x-i[s*3],o=t.y-i[s*3+1],h=t.z-i[s*3+2],l=Math.hypot(r,o,h)||1,c=e.r[s]+.75-l;c>0&&(t.x+=r/l*c,t.y+=o/l*c,t.z+=h/l*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let r=n.p[s],o=t.x-r.x,h=t.y-r.y,l=t.z-r.z,c=Math.hypot(o,h,l)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=h/c*u,t.z+=l/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:_i(n.pos.z),z:n.pos.z},pond:{x:_i(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}if(this.state==="photo"){this.photo.draw();return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),Xe.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let a=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),r=new cl(i,{base:new URL("snake-wild/assets/",a?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=r)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
