"use strict";(()=>{var np=Object.defineProperty;var sp=(a,t,e)=>t in a?np(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var Ea=(a,t,e)=>sp(a,typeof t!="symbol"?t+"":t,e);var Vu=0,Yl=1,Gu=2;var ia=1,Wu=2,ln=3,Mn=0,ui=1,fe=2,wn=0,os=1,Qi=2,jl=3,$l=4,vo=5,kn=100,qu=101,Xu=102,Yu=103,ju=104,$u=200,yo=201,Zu=202,Ku=203,Za=204,js=205,Ju=206,Qu=207,td=208,ed=209,id=210,nd=211,sd=212,rd=213,ad=214,Mo=0,_o=1,wo=2,hs=3,bo=4,So=5,Eo=6,To=7,Ao=0,od=1,hd=2,bn=0,ld=1,cd=2,ud=3,Ro=4,dd=5,fd=6,pd=7,Nl="attached",md="detached",Zl=300,gs=301,xs=302,sr=303,Co=304,na=306,Hi=1e3,Nn=1001,Ka=1002,Ci=1003,gd=1004;var sa=1005;var hi=1006,Io=1007;var qn=1008;var tn=1009,Kl=1010,Jl=1011,rr=1012,Po=1013,Xn=1014,Vi=1015,cn=1016,zo=1017,Do=1018,ar=1020,Ql=35902,tc=35899,ec=1021,ic=1022,Ke=1023,$s=1026,or=1027,Lo=1028,Uo=1029,nc=1030,Fo=1031;var No=1033,ra=33776,aa=33777,oa=33778,ha=33779,ko=35840,Bo=35841,Oo=35842,Ho=35843,Vo=36196,Go=37492,Wo=37496,qo=37808,Xo=37809,Yo=37810,jo=37811,$o=37812,Zo=37813,Ko=37814,Jo=37815,Qo=37816,th=37817,eh=37818,ih=37819,nh=37820,sh=37821,rh=36492,ah=36494,oh=36495,hh=36283,lh=36284,ch=36285,uh=36286;var Fr=2300,Ja=2301,ja=2302,kl=2400,Bl=2401,Ol=2402;var xd=3200,hr=3201;var dh=0,vd=1,Sn="",He="srgb",ls="srgb-linear",Nr="linear",we="srgb";var as=7680;var Hl=519,yd=512,Md=513,_d=514,sc=515,wd=516,bd=517,Sd=518,Ed=519,Vl=35044,ni=35048;var rc="300 es",$i=2e3,kr=2001;var _n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Qa=180/Math.PI;function lr(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[a&255]+fi[a>>8&255]+fi[a>>16&255]+fi[a>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function me(a,t,e){return Math.max(t,Math.min(e,a))}function rp(a,t){return(a%t+t)%t}function dl(a,t,e){return(1-e)*a+e*t}function Cr(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ri(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var ne=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=s[r+0],f=s[r+1],x=s[r+2],m=s[r+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=m;return}if(u!==m||h!==d||l!==f||c!==x){let g=1-o,p=h*d+l*f+c*x+u*m,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),S=Math.atan2(_,p*v);g=Math.sin(g*S)/_,o=Math.sin(o*S)/_}let y=o*v;if(h=h*g+d*y,l=l*g+f*y,c=c*g+x*y,u=u*g+m*y,g===1-o){let _=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=_,l*=_,c*=_,u*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=s[r],d=s[r+1],f=s[r+2],x=s[r+3];return t[e]=o*x+c*u+h*f-l*d,t[e+1]=h*x+c*d+l*u-o*f,t[e+2]=l*x+c*f+o*d-h*u,t[e+3]=c*x-o*u-h*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(s/2),d=h(i/2),f=h(n/2),x=h(s/2);switch(r){case"XYZ":this._x=d*c*u+l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u-d*f*x;break;case"YXZ":this._x=d*c*u+l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u+d*f*x;break;case"ZXY":this._x=d*c*u-l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u-d*f*x;break;case"ZYX":this._x=d*c*u-l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u+d*f*x;break;case"YZX":this._x=d*c*u+l*f*x,this._y=l*f*u+d*c*x,this._z=l*c*x-d*f*u,this._w=l*c*u-d*f*x;break;case"XZY":this._x=d*c*u-l*f*x,this._y=l*f*u-d*c*x,this._z=l*c*x+d*f*u,this._w=l*c*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-h)*f,this._y=(s-l)*f,this._z=(r-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-h)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(h+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(r-n)/f,this._x=(s+l)/f,this._y=(h+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+r*o+n*l-s*h,this._y=n*c+r*h+s*o-i*l,this._z=s*c+r*l+i*h-n*o,this._w=r*c-i*o-n*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class a{constructor(t=0,e=0,i=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,h=t.w,l=2*(r*n-o*i),c=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+h*l+r*u-o*c,this.y=i+h*c+o*l-s*u,this.z=n+h*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*r-i*h,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new G,fu=new gi,oe=class a{constructor(t,e,i,n,s,r,o,h,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l)}set(t,e,i,n,s,r,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],f=i[5],x=i[8],m=n[0],g=n[3],p=n[6],v=n[1],M=n[4],y=n[7],_=n[2],S=n[5],R=n[8];return s[0]=r*m+o*v+h*_,s[3]=r*g+o*M+h*S,s[6]=r*p+o*y+h*R,s[1]=l*m+c*v+u*_,s[4]=l*g+c*M+u*S,s[7]=l*p+c*y+u*R,s[2]=d*m+f*v+x*_,s[5]=d*g+f*M+x*S,s[8]=d*p+f*y+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-i*s*c+i*o*h+n*s*l-n*r*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*h-c*s,f=l*s-r*h,x=e*u+i*d+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(n*l-c*i)*m,t[2]=(o*i-n*r)*m,t[3]=d*m,t[4]=(c*e-n*h)*m,t[5]=(n*s-o*e)*m,t[6]=f*m,t[7]=(i*h-l*e)*m,t[8]=(r*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){let h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*r+l*o)+r+t,-n*l,n*h,-n*(-l*r+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new oe;function ac(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Zs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Td(){let a=Zs("canvas");return a.style.display="block",a}var pu={};function Ks(a){a in pu||(pu[a]=!0,console.warn(a))}function Ad(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var mu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let a={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===we&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Nr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[ls]:{primaries:t,whitePoint:i,transfer:Nr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:we,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),a}var ve=ap();function yn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ys(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ds,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Zs("canvas")),Ds.width=t.width,Ds.height=t.height;let n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=yn(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(ml(n[r].image)):s.push(ml(n[r]))}else s=ml(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ml(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?to.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,gl=new G,xi=class a extends _n{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,i=Nn,n=Nn,s=hi,r=qn,o=Ke,h=tn,l=a.DEFAULT_ANISOTROPY,c=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=lr(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Zl;xi.DEFAULT_ANISOTROPY=1;var xe=class a{constructor(t=0,e=0,i=0,n=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],f=h[5],x=h[9],m=h[2],g=h[6],p=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(f+1)/2,_=(p+1)/2,S=(c+d)/4,R=(u+m)/4,C=(x+g)/4;return M>y&&M>_?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=S/i,s=R/i):y>_?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=C/n):_<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(_),i=R/s,n=C/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-x)*(g-x)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-m)/v,this.z=(d-c)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new xi(n);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Br=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Xi):Xi.fromBufferAttribute(s,r),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Aa.subVectors(this.max,Ir),Ls.subVectors(t.a,Ir),Us.subVectors(t.b,Ir),Fs.subVectors(t.c,Ir),In.subVectors(Us,Ls),Pn.subVectors(Fs,Us),is.subVectors(Ls,Fs);let e=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-is.z,is.y,In.z,0,-In.x,Pn.z,0,-Pn.x,is.z,0,-is.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-is.y,is.x,0];return!xl(e,Ls,Us,Fs,Aa)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,Ls,Us,Fs,Aa))?!1:(Ra.crossVectors(In,Pn),e=[Ra.x,Ra.y,Ra.z],xl(e,Ls,Us,Fs,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new G,new G,new G,new G,new G,new G,new G,new G],Xi=new G,Ta=new Ei,Ls=new G,Us=new G,Fs=new G,In=new G,Pn=new G,is=new G,Ir=new G,Aa=new G,Ra=new G,ns=new G;function xl(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){ns.fromArray(a,s);let o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),h=t.dot(ns),l=e.dot(ns),c=i.dot(ns);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var lp=new Ei,Pr=new G,vl=new G,li=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Pr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(vl)),this.expandByPoint(Pr.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pn=new G,yl=new G,Ca=new G,zn=new G,Ml=new G,Ia=new G,_l=new G,Qs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){yl.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(yl);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ca),o=zn.dot(this.direction),h=-zn.dot(Ca),l=zn.lengthSq(),c=Math.abs(1-r*r),u,d,f,x;if(c>0)if(u=r*h-o,d=r*o-h,x=s*c,u>=0)if(d>=-x)if(d<=x){let m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*h)+l}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;else d<=-x?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-h),s),f=-u*u+d*(d+2*h)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-h),s),f=d*(d+2*h)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-h),s),f=-u*u+d*(d+2*h)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(yl).addScaledVector(Ca,d),f}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,h=i+r;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,s){Ml.subVectors(e,t),Ia.subVectors(i,t),_l.crossVectors(Ml,Ia);let r=this.direction.dot(_l),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zn.subVectors(this.origin,t);let h=o*this.direction.dot(Ia.crossVectors(zn,Ia));if(h<0)return null;let l=o*this.direction.dot(Ml.cross(zn));if(l<0||h+l>r)return null;let c=-o*zn.dot(_l);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class a{constructor(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g)}set(t,e,i,n,s,r,o,h,l,c,u,d,f,x,m,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ns.setFromMatrixColumn(t,0).length(),s=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,f=r*u,x=o*c,m=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=f+x*l,e[5]=d-m*l,e[9]=-o*h,e[2]=m-d*l,e[6]=x+f*l,e[10]=r*h}else if(t.order==="YXZ"){let d=h*c,f=h*u,x=l*c,m=l*u;e[0]=d+m*o,e[4]=x*o-f,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-x,e[6]=m+d*o,e[10]=r*h}else if(t.order==="ZXY"){let d=h*c,f=h*u,x=l*c,m=l*u;e[0]=d-m*o,e[4]=-r*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*l,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let d=r*c,f=r*u,x=o*c,m=o*u;e[0]=h*c,e[4]=x*l-f,e[8]=d*l+m,e[1]=h*u,e[5]=m*l+d,e[9]=f*l-x,e[2]=-l,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let d=r*h,f=r*l,x=o*h,m=o*l;e[0]=h*c,e[4]=m-d*u,e[8]=x*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=f*u+x,e[10]=d-m*u}else if(t.order==="XZY"){let d=r*h,f=r*l,x=o*h,m=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,up)}lookAt(t,e,i){let n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Dn.crossVectors(i,Li),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Dn.crossVectors(i,Li)),Dn.normalize(),Pa.crossVectors(Li,Dn),n[0]=Dn.x,n[4]=Pa.x,n[8]=Li.x,n[1]=Dn.y,n[5]=Pa.y,n[9]=Li.y,n[2]=Dn.z,n[6]=Pa.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],f=i[13],x=i[2],m=i[6],g=i[10],p=i[14],v=i[3],M=i[7],y=i[11],_=i[15],S=n[0],R=n[4],C=n[8],w=n[12],b=n[1],A=n[5],E=n[9],D=n[13],z=n[2],T=n[6],I=n[10],L=n[14],U=n[3],O=n[7],W=n[11],J=n[15];return s[0]=r*S+o*b+h*z+l*U,s[4]=r*R+o*A+h*T+l*O,s[8]=r*C+o*E+h*I+l*W,s[12]=r*w+o*D+h*L+l*J,s[1]=c*S+u*b+d*z+f*U,s[5]=c*R+u*A+d*T+f*O,s[9]=c*C+u*E+d*I+f*W,s[13]=c*w+u*D+d*L+f*J,s[2]=x*S+m*b+g*z+p*U,s[6]=x*R+m*A+g*T+p*O,s[10]=x*C+m*E+g*I+p*W,s[14]=x*w+m*D+g*L+p*J,s[3]=v*S+M*b+y*z+_*U,s[7]=v*R+M*A+y*T+_*O,s[11]=v*C+M*E+y*I+_*W,s[15]=v*w+M*D+y*L+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],f=t[14],x=t[3],m=t[7],g=t[11],p=t[15];return x*(+s*h*u-n*l*u-s*o*d+i*l*d+n*o*f-i*h*f)+m*(+e*h*f-e*l*d+s*r*d-n*r*f+n*l*c-s*h*c)+g*(+e*l*u-e*o*f-s*r*u+i*r*f+s*o*c-i*l*c)+p*(-n*o*c-e*h*u+e*o*d+n*r*u-i*r*d+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],f=t[11],x=t[12],m=t[13],g=t[14],p=t[15],v=u*g*l-m*d*l+m*h*f-o*g*f-u*h*p+o*d*p,M=x*d*l-c*g*l-x*h*f+r*g*f+c*h*p-r*d*p,y=c*m*l-x*u*l+x*o*f-r*m*f-c*o*p+r*u*p,_=x*u*h-c*m*h-x*o*d+r*m*d+c*o*g-r*u*g,S=e*v+i*M+n*y+s*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=v*R,t[1]=(m*d*s-u*g*s-m*n*f+i*g*f+u*n*p-i*d*p)*R,t[2]=(o*g*s-m*h*s+m*n*l-i*g*l-o*n*p+i*h*p)*R,t[3]=(u*h*s-o*d*s-u*n*l+i*d*l+o*n*f-i*h*f)*R,t[4]=M*R,t[5]=(c*g*s-x*d*s+x*n*f-e*g*f-c*n*p+e*d*p)*R,t[6]=(x*h*s-r*g*s-x*n*l+e*g*l+r*n*p-e*h*p)*R,t[7]=(r*d*s-c*h*s+c*n*l-e*d*l-r*n*f+e*h*f)*R,t[8]=y*R,t[9]=(x*u*s-c*m*s-x*i*f+e*m*f+c*i*p-e*u*p)*R,t[10]=(r*m*s-x*o*s+x*i*l-e*m*l-r*i*p+e*o*p)*R,t[11]=(c*o*s-r*u*s-c*i*l+e*u*l+r*i*f-e*o*f)*R,t[12]=_*R,t[13]=(c*m*n-x*u*n+x*i*d-e*m*d-c*i*g+e*u*g)*R,t[14]=(x*o*n-r*m*n-x*i*h+e*m*h+r*i*g-e*o*g)*R,t[15]=(r*u*n-c*o*n+c*i*h-e*u*h-r*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,h=t.z,l=s*r,c=s*o;return this.set(l*r+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*r,0,l*h-n*o,c*h+n*r,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,o=e._z,h=e._w,l=s+s,c=r+r,u=o+o,d=s*l,f=s*c,x=s*u,m=r*c,g=r*u,p=o*u,v=h*l,M=h*c,y=h*u,_=i.x,S=i.y,R=i.z;return n[0]=(1-(m+p))*_,n[1]=(f+y)*_,n[2]=(x-M)*_,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(d+p))*S,n[6]=(g+v)*S,n[7]=0,n[8]=(x+M)*R,n[9]=(g-v)*R,n[10]=(1-(d+m))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Ns.set(n[0],n[1],n[2]).length(),r=Ns.set(n[4],n[5],n[6]).length(),o=Ns.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Yi.copy(this);let l=1/s,c=1/r,u=1/o;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=c,Yi.elements[5]*=c,Yi.elements[6]*=c,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=$i,h=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),x,m;if(h)x=s/(r-s),m=r*s/(r-s);else if(o===$i)x=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===kr)x=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=$i,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),x,m;if(h)x=1/(r-s),m=r/(r-s);else if(o===$i)x=-2/(r-s),m=-(r+s)/(r-s);else if(o===kr)x=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new G,Yi=new Wt,cp=new G(0,0,0),up=new G(1,1,1),Dn=new G,Pa=new G,Li=new G,xu=new Wt,vu=new gi,Ii=class a{constructor(t=0,e=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,yu=new G,ks=new gi,mn=new Wt,za=new G,zr=new G,fp=new G,pp=new gi,Mu=new G(1,0,0),_u=new G(0,1,0),wu=new G(0,0,1),bu={type:"added"},mp={type:"removed"},Bs={type:"childadded",child:null},wl={type:"childremoved",child:null},Re=class a extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new G,e=new Ii,i=new gi,n=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new oe}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return yu.copy(t).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?za.copy(t):za.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(zr,za,this.up):mn.lookAt(za,zr,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),ks.setFromRotationMatrix(mn),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function r(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Re.DEFAULT_UP=new G(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new G,gn=new G,bl=new G,xn=new G,Os=new G,Hs=new G,Su=new G,Sl=new G,El=new G,Tl=new G,Al=new xe,Rl=new xe,Cl=new xe,Fn=class a{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){ji.subVectors(n,e),gn.subVectors(i,e),bl.subVectors(t,e);let r=ji.dot(ji),o=ji.dot(gn),h=ji.dot(bl),l=gn.dot(gn),c=gn.dot(bl),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*h-o*c)*d,x=(r*c-o*h)*d;return s.set(1-f-x,x,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,n,s,r,o,h){return this.getBarycoord(t,e,i,n,xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,xn.x),h.addScaledVector(r,xn.y),h.addScaledVector(o,xn.z),h)}static getInterpolatedAttribute(t,e,i,n,s,r){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Al,s.x),r.addScaledVector(Rl,s.y),r.addScaledVector(Cl,s.z),r}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),gn.subVectors(t,e),ji.cross(gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),ji.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return a.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,o;Os.subVectors(n,i),Hs.subVectors(s,i),Sl.subVectors(t,i);let h=Os.dot(Sl),l=Hs.dot(Sl);if(h<=0&&l<=0)return e.copy(i);El.subVectors(t,n);let c=Os.dot(El),u=Hs.dot(El);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return r=h/(h-c),e.copy(i).addScaledVector(Os,r);Tl.subVectors(t,s);let f=Os.dot(Tl),x=Hs.dot(Tl);if(x>=0&&f<=x)return e.copy(s);let m=f*l-h*x;if(m<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Hs,o);let g=c*x-f*u;if(g<=0&&u-c>=0&&f-x>=0)return Su.subVectors(s,n),o=(u-c)/(u-c+(f-x)),e.copy(n).addScaledVector(Su,o);let p=1/(g+m+d);return r=m*p,o=d*p,e.copy(i).addScaledVector(Os,r).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Il(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ve.workingColorSpace){if(t=rp(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Il(r,s,t+1/3),this.g=Il(r,s,t),this.b=Il(r,s,t-1/3)}return ve.colorSpaceToWorking(this,n),this}setStyle(t,e=He){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Rd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ve.workingToColorSpace(pi.copy(this),t),Math.round(me(pi.r*255,0,255))*65536+Math.round(me(pi.g*255,0,255))*256+Math.round(me(pi.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(pi.copy(this),e);let i=pi.r,n=pi.g,s=pi.b,r=Math.max(i,n,s),o=Math.min(i,n,s),h,l,c=(o+r)/2;if(o===r)h=0,l=0;else{let u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case i:h=(n-s)/u+(n<s?6:0);break;case n:h=(s-i)/u+2;break;case s:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=He){ve.workingToColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,n=pi.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Da);let i=dl(Ln.h,Da.h,e),n=dl(Ln.s,Da.s,e),s=dl(Ln.l,Da.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new $t;$t.NAMES=Rd;var gp=0,on=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=os,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=js,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==Mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==js&&(i.blendDst=this.blendDst),this.blendEquation!==kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let h=s[o];delete h.metadata,r.push(h)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vn=xp();function xp(){let a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(i[h]=1024>>-l-14,i[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(i[h]=l+15<<10,i[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(i[h]=31744,i[h|256]=64512,n[h]=24,n[h|256]=24):(i[h]=31744,i[h|256]=64512,n[h]=13,n[h|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)r[h]=h<<23;r[31]=1199570944,r[32]=2147483648;for(let h=33;h<63;++h)r[h]=2147483648+(h-32<<23);r[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function vp(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=me(a,-65504,65504),vn.floatView[0]=a;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function yp(a){let t=a>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(a&1023)]+vn.exponentTable[t],vn.floatView[0]}var cs=class{static toHalfFloat(t){return vp(t)}static fromHalfFloat(t){return yp(t)}},Xe=new G,La=new ne,Mp=0,ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vl,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ri(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array),n=Ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),i=Ri(i,this.array),n=Ri(n,this.array),s=Ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}};var us=class extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hr=class extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var St=class extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},_p=0,Oi=new Wt,Pl=new Re,Vs=new G,Ui=new Ei,Dr=new Ei,ii=new G,Bt=class a extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ac(t)?Hr:us)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Ui.min,Dr.min),Ui.expandByPoint(ii),ii.addVectors(Ui.max,Dr.max),Ui.expandByPoint(ii)):(Ui.expandByPoint(Dr.min),Ui.expandByPoint(Dr.max))}Ui.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)ii.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ii));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ii.fromBufferAttribute(o,l),h&&(Vs.fromBufferAttribute(t,l),ii.add(Vs)),n=Math.max(n,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<i.count;C++)o[C]=new G,h[C]=new G;let l=new G,c=new G,u=new G,d=new ne,f=new ne,x=new ne,m=new G,g=new G;function p(C,w,b){l.fromBufferAttribute(i,C),c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,w),x.fromBufferAttribute(s,b),c.sub(l),u.sub(l),f.sub(d),x.sub(d);let A=1/(f.x*x.y-x.x*f.y);isFinite(A)&&(m.copy(c).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-x.x).multiplyScalar(A),o[C].add(m),o[w].add(m),o[b].add(m),h[C].add(g),h[w].add(g),h[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,w=v.length;C<w;++C){let b=v[C],A=b.start,E=b.count;for(let D=A,z=A+E;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new G,y=new G,_=new G,S=new G;function R(C){_.fromBufferAttribute(n,C),S.copy(_);let w=o[C];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),y.crossVectors(S,w);let A=y.dot(h[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,A)}for(let C=0,w=v.length;C<w;++C){let b=v[C],A=b.start,E=b.count;for(let D=A,z=A+E;D<z;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new G,s=new G,r=new G,o=new G,h=new G,l=new G,c=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),o.add(c),h.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),f=0,x=0;for(let m=0,g=h.length;m<g;m++){o.isInterleavedBufferAttribute?f=h[m]*o.data.stride+o.offset:f=h[m]*c;for(let p=0;p<c;p++)d[x++]=l[f++]}return new ee(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],f=t(d,i);h.push(f)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,h=r.length;o<h;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];c.push(f.toJSON(t.data))}c.length>0&&(n[h]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new Wt,ss=new Qs,Ua=new li,Tu=new G,Fa=new G,Na=new G,ka=new G,zl=new G,Ba=new G,Au=new G,Oa=new G,Jt=class extends Re{constructor(t=new Bt,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Ba.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(zl.fromBufferAttribute(u,t),r?Ba.addScaledVector(zl,c):Ba.addScaledVector(zl.sub(e),c))}e.add(Ba)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),ss.copy(t.ray).recast(t.near),!(Ua.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ua,Tu)===null||ss.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Eu.copy(s).invert(),ss.copy(t.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,m=d.length;x<m;x++){let g=d[x],p=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=M;y<_;y+=3){let S=o.getX(y),R=o.getX(y+1),C=o.getX(y+2);n=Ha(this,p,t,i,l,c,u,S,R,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=Ha(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(r))for(let x=0,m=d.length;x<m;x++){let g=d[x],p=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(h.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=M;y<_;y+=3){let S=y,R=y+1,C=y+2;n=Ha(this,p,t,i,l,c,u,S,R,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),m=Math.min(h.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let v=g,M=g+1,y=g+2;n=Ha(this,r,t,i,l,c,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function wp(a,t,e,i,n,s,r,o){let h;if(t.side===ui?h=i.intersectTriangle(r,s,n,!0,o):h=i.intersectTriangle(n,s,r,t.side===Mn,o),h===null)return null;Oa.copy(o),Oa.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(Oa);return l<e.near||l>e.far?null:{distance:l,point:Oa.clone(),object:a}}function Ha(a,t,e,i,n,s,r,o,h,l){a.getVertexPosition(o,Fa),a.getVertexPosition(h,Na),a.getVertexPosition(l,ka);let c=wp(a,t,e,i,Fa,Na,ka,Au);if(c){let u=new G;Fn.getBarycoord(Au,Fa,Na,ka,u),n&&(c.uv=Fn.getInterpolatedAttribute(n,o,h,l,u,new ne)),s&&(c.uv1=Fn.getInterpolatedAttribute(s,o,h,l,u,new ne)),r&&(c.normal=Fn.getInterpolatedAttribute(r,o,h,l,u,new G),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new G,materialIndex:0};Fn.getNormal(Fa,Na,ka,d.normal),c.face=d,c.barycoord=u}return c}var tr=class a extends Bt{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let h=[],l=[],c=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,r,s,0),x("z","y","x",1,-1,i,e,-t,r,s,1),x("x","z","y",1,1,t,i,e,n,r,2),x("x","z","y",1,-1,t,i,-e,n,r,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2));function x(m,g,p,v,M,y,_,S,R,C,w){let b=y/R,A=_/C,E=y/2,D=_/2,z=S/2,T=R+1,I=C+1,L=0,U=0,O=new G;for(let W=0;W<I;W++){let J=W*A-D;for(let it=0;it<T;it++){let lt=it*b-E;O[m]=lt*v,O[g]=J*M,O[p]=z,l.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[p]=S>0?1:-1,c.push(O.x,O.y,O.z),u.push(it/R),u.push(1-W/C),L+=1}}for(let W=0;W<C;W++)for(let J=0;J<R;J++){let it=d+J+T*W,lt=d+J+T*(W+1),H=d+(J+1)+T*(W+1),X=d+(J+1)+T*W;h.push(it,lt,X),h.push(lt,H,X),U+=6}o.addGroup(f,U,w),f+=U,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(a){let t={};for(let e in a){t[e]={};for(let i in a[e]){let n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function yi(a){let t={};for(let e=0;e<a.length;e++){let i=vs(a[e]);for(let n in i)t[n]=i[n]}return t}function bp(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function oc(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Cd={clone:vs,merge:yi},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Vr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new G,Ru=new ne,Cu=new ne,mi=class extends Vr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let h=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/h,e-=r.offsetY*i/l,n*=r.width/h,i*=r.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,no=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(Gs,Ws,t,e);n.layers=this.layers,this.add(n);let s=new mi(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new mi(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new mi(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let h=new mi(Gs,Ws,t,e);h.layers=this.layers,this.add(h);let l=new mi(Gs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,h]=e;for(let l of e)this.remove(l);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Gr=class extends xi{constructor(t=[],e=gs,i,n,s,r,o,h,l,c){super(t,e,i,n,s,r,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},so=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Gr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tr(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:wn});s.uniforms.tEquirect.value=e;let r=new Jt(n,s),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=hi),new no(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}},Ae=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wr=class a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Iu=new G,Pu=new xe,zu=new xe,Ap=new G,Du=new Wt,Va=new G,Dl=new li,Lu=new Wt,Ll=new Qs,ds=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingSphere.expandByPoint(Va)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(n),t.ray.intersectsSphere(Dl)!==!1&&(Lu.copy(n).invert(),Ll.copy(t.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&Ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ll)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Pu.fromBufferAttribute(n.attributes.skinIndex,t),zu.fromBufferAttribute(n.attributes.skinWeight,t),Iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let r=zu.getComponent(s);if(r!==0){let o=Pu.getComponent(s);Du.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Ap.copy(Iu).applyMatrix4(Du),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},On=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zi=class extends xi{constructor(t=null,e=1,i=1,n,s,r,o,h,l=Ci,c=Ci,u,d){super(null,r,o,h,l,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uu=new Wt,Rp=new Wt,fs=class a{constructor(t=[],e=[]){this.uuid=lr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let o=t[s]?t[s].matrixWorld:Rp;Uu.multiplyMatrices(o,e[s]),Uu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Zi(e,t,t,Ke,Vi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new On),this.bones.push(r),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let r=e[n];t.bones.push(r.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},ci=class extends ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Wt,Fu=new Wt,Ga=[],Nu=new Ei,Cp=new Wt,Lr=new Jt,Ur=new li,Ze=class extends Jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Nu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Ur.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qs),Fu.multiplyMatrices(i,qs),Lr.matrixWorld=Fu,Lr.raycast(t,Ga);for(let r=0,o=Ga.length;r<o;r++){let h=Ga[r];h.instanceId=s,h.object=this,e.push(h)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(n*this.count),n,this.count,Lo,Vi));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ul=new G,Ip=new G,Pp=new oe,rn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ul.subVectors(i,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ul),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pp.getNormalMatrix(t),n=this.coplanarPoint(Ul).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new li,zp=new ne(.5,.5),Wa=new G,Hn=class{constructor(t=new rn,e=new rn,i=new rn,n=new rn,s=new rn,r=new rn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i,i=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],x=s[8],m=s[9],g=s[10],p=s[11],v=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,p-x,_-v).normalize(),n[1].setComponents(l+r,f+c,p+x,_+v).normalize(),n[2].setComponents(l+o,f+u,p+m,_+M).normalize(),n[3].setComponents(l-o,f-u,p-m,_-M).normalize(),i)n[4].setComponents(h,d,g,y).normalize(),n[5].setComponents(l-h,f-d,p-g,_-y).normalize();else if(n[4].setComponents(l-h,f-d,p-g,_-y).normalize(),e===$i)n[5].setComponents(l+h,f+d,p+g,_+y).normalize();else if(e===kr)n[5].setComponents(h,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=zp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Wa.x=n.normal.x>0?t.max.x:t.min.x,Wa.y=n.normal.y>0?t.max.y:t.min.y,Wa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ro=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new Wt,Gl=new Qs,qa=new li,Xa=new G,Ki=class extends Re{constructor(t=new Bt,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(n),qa.radius+=s,t.ray.intersectsSphere(qa)===!1)return;ku.copy(n).invert(),Gl.copy(t.ray).applyMatrix4(ku);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let x=d,m=f;x<m;x++){let g=l.getX(x);Xa.fromBufferAttribute(u,g),Bu(Xa,g,h,n,t,e,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let x=d,m=f;x<m;x++)Xa.fromBufferAttribute(u,x),Bu(Xa,x,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bu(a,t,e,i,n,s,r){let o=Gl.distanceSqToPoint(a);if(o<e){let h=new G;Gl.closestPointToPoint(a,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var vi=class extends xi{constructor(t,e,i,n,s,r,o,h,l){super(t,e,i,n,s,r,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xr=class extends xi{constructor(t,e,i=Xn,n,s,r,o=Ci,h=Ci,l,c=$s,u=1){if(c!==$s&&c!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,r,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yr=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var jr=class a extends Bt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],o=[],h=[],l=new G,c=new ne;r.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class a extends Bt{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],f=[],x=0,m=[],g=i/2,p=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function v(){let y=new G,_=new G,S=0,R=(e-t)/i;for(let C=0;C<=s;C++){let w=[],b=C/s,A=b*(e-t)+t;for(let E=0;E<=n;E++){let D=E/n,z=D*h+o,T=Math.sin(z),I=Math.cos(z);_.x=A*T,_.y=-b*i+g,_.z=A*I,u.push(_.x,_.y,_.z),y.set(T,R,I).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-b),w.push(x++)}m.push(w)}for(let C=0;C<n;C++)for(let w=0;w<s;w++){let b=m[w][C],A=m[w+1][C],E=m[w+1][C+1],D=m[w][C+1];(t>0||w!==0)&&(c.push(b,A,D),S+=3),(e>0||w!==s-1)&&(c.push(A,E,D),S+=3)}l.addGroup(p,S,0),p+=S}function M(y){let _=x,S=new ne,R=new G,C=0,w=y===!0?t:e,b=y===!0?1:-1;for(let E=1;E<=n;E++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),x++;let A=x;for(let E=0;E<=n;E++){let z=E/n*h+o,T=Math.cos(z),I=Math.sin(z);R.x=w*I,R.y=g*b,R.z=w*T,u.push(R.x,R.y,R.z),d.push(0,b,0),S.x=T*.5+.5,S.y=I*.5*b+.5,f.push(S.x,S.y),x++}for(let E=0;E<n;E++){let D=_+E,z=A+E;y===!0?c.push(z,z+1,D):c.push(z+1,z,D),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class a extends ir{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class a extends Bt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,r=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,f=[],x=[],m=[],g=[];for(let p=0;p<c;p++){let v=p*d-r;for(let M=0;M<l;M++){let y=M*u-s;x.push(y,-v,0),m.push(0,0,1),g.push(M/o),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let v=0;v<o;v++){let M=v+l*p,y=v+l*(p+1),_=v+1+l*(p+1),S=v+1+l*p;f.push(M,y,S),f.push(y,_,S)}this.setIndex(f),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ji=class a extends Bt{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(r+o,Math.PI),l=0,c=[],u=new G,d=new G,f=[],x=[],m=[],g=[];for(let p=0;p<=i;p++){let v=[],M=p/i,y=0;p===0&&r===0?y=.5/e:p===i&&h===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let S=_/e;u.x=-t*Math.cos(n+S*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(n+S*s)*Math.sin(r+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(S+y,1-M),v.push(l++)}c.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=c[p][v+1],y=c[p][v],_=c[p+1][v],S=c[p+1][v+1];(p!==0||r>0)&&f.push(M,y,S),(p!==i-1||h<Math.PI)&&f.push(y,_,S)}this.setIndex(f),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var he=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hn=class extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vn=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ya(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Dp(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var ps=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oo=class extends ps{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],h=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:s=t,o=2*e-i;break;case Ol:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Bl:r=t,h=2*i-e;break;case Ol:r=1,h=i+n[1]-n[0];break;default:r=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(n-e),m=x*x,g=m*x,p=-d*g+2*d*m-d*x,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*x+1,M=(-1-f)*g+(1.5+f)*m+.5*x,y=f*g-f*m;for(let _=0;_!==o;++_)s[_]=p*r[c+_]+v*r[l+_]+M*r[h+_]+y*r[u+_];return s}},ho=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[h+d]*c;return s}},lo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ya(e,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ya(t.times,Array),values:Ya(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(n!==void 0&&Dp(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ja,s=t.length-1,r=1;for(let o=1;o<s;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let m=e[u+x];if(m!==e[d+x]||m!==e[f+x]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let u=o*i,d=r*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,h=r*i,l=0;l!==i;++l)e[h+l]=e[o+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ja;var Gn=class extends Fi{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Fr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="color";var uo=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};uo.prototype.ValueTypeName="number";var fo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)gi.slerpFlat(s,0,r,l-o,r,l,h);return s}},Zr=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Fi{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Fr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};po.prototype.ValueTypeName="vector";var $a={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},mo=class{constructor(t,e,i){let n=this,s=!1,r=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new mo,nr=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=new WeakMap,go=class extends nr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=$a.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Xs.get(r);u===void 0&&(u=[],Xs.set(r,u)),u.push({onLoad:e,onError:n})}return r}let o=Zs("img");function h(){c(),e&&e(this);let u=Xs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Xs.delete(this),s.manager.itemEnd(t)}function l(u){c(),n&&n(u),$a.remove(`image:${t}`);let d=Xs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}Xs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$a.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Kr=class extends nr{constructor(t){super(t)}load(t,e,i,n){let s=new xi,r=new go(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Jr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qr=class extends Jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new Wt,Ou=new G,Hu=new G,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ta=class extends Vr{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,r=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ql=class extends Wl{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ms=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xo=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hc="\\[\\]\\.:\\/",Lp=new RegExp("["+hc+"]","g"),lc="[^"+hc+"]",Up="[^"+hc.replace("\\.","")+"]",Fp=/((?:WC+[\/:])*)/.source.replace("WC",lc),Np=/(WCOD+)?/.source.replace("WCOD",Up),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Op=new RegExp("^"+Fp+Np+kp+Bp+"$"),Hp=["material","materials","bones","map"],Xl=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class a{constructor(t,e,i){this.path=e,this.parsedPath=i||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,i):new a(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Hp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[n];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Xl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);function cc(a,t,e,i){let n=Vp(i);switch(e){case ec:return a*t;case Lo:return a*t/n.components*n.byteLength;case Uo:return a*t/n.components*n.byteLength;case nc:return a*t*2/n.components*n.byteLength;case Fo:return a*t*2/n.components*n.byteLength;case ic:return a*t*3/n.components*n.byteLength;case Ke:return a*t*4/n.components*n.byteLength;case No:return a*t*4/n.components*n.byteLength;case ra:case aa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case oa:case ha:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Ho:return Math.max(a,16)*Math.max(t,8)/4;case ko:case Oo:return Math.max(a,8)*Math.max(t,8)/2;case Vo:case Go:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Wo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case rh:case ah:case oh:return Math.ceil(a/4)*Math.ceil(t/4)*16;case hh:case lh:return Math.ceil(a/4)*Math.ceil(t/4)*8;case ch:case uh:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(a){switch(a){case tn:case Kl:return{byteLength:1,components:1};case rr:case Jl:case cn:return{byteLength:2,components:1};case zo:case Do:return{byteLength:2,components:4};case Xn:case Po:case Vi:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tf(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function $p(a){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=a.createBuffer();a.bindBuffer(h,d),a.bufferData(h,l,c),o.onUploadCallback();let f;if(l instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=a.SHORT;else if(l instanceof Uint32Array)f=a.UNSIGNED_INT;else if(l instanceof Int32Array)f=a.INT;else if(l instanceof Int8Array)f=a.BYTE;else if(l instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,l){let c=h.array,u=h.updateRanges;if(a.bindBuffer(l,o),u.length===0)a.bufferSubData(l,0,c);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];a.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(a.deleteBuffer(h.buffer),t.delete(o))}function r(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,h),l.version=o.version}}return{get:n,remove:s,update:r}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,wg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:im,aomap_pars_fragment:nm,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:hm,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:ym,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:_m,displacementmap_pars_vertex:wm,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Vm,envmap_vertex:zm,fog_vertex:Dm,fog_pars_vertex:Lm,fog_fragment:Um,fog_pars_fragment:Fm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:km,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:Om,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Ym,lights_physical_pars_fragment:jm,lights_fragment_begin:$m,lights_fragment_maps:Zm,lights_fragment_end:Km,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:i0,map_pars_fragment:n0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:h0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:w0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:z0,shadowmap_vertex:D0,shadowmask_pars_fragment:L0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:N0,skinnormal_vertex:k0,specularmap_fragment:B0,specularmap_pars_fragment:O0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:X0,uv_vertex:Y0,worldpos_vertex:j0,background_vert:$0,background_frag:Z0,backgroundCube_vert:K0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:tg,depth_vert:eg,depth_frag:ig,distanceRGBA_vert:ng,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:ag,linedashed_vert:og,linedashed_frag:hg,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:_g,meshtoon_frag:wg,points_vert:bg,points_frag:Sg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},Ct={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},un={basic:{uniforms:yi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:yi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:yi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:yi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:yi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new $t(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:yi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:yi([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:yi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:yi([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:yi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:yi([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:yi([Ct.common,Ct.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:yi([Ct.lights,Ct.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};un.physical={uniforms:yi([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var fh={r:0,b:0,g:0},ys=new Ii,Cg=new Wt;function Ig(a,t,e,i,n,s,r){let o=new $t(0),h=s===!0?0:1,l,c,u=null,d=0,f=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function m(M){let y=!1,_=x(M);_===null?p(o,h):_&&_.isColor&&(p(_,1),y=!0);let S=a.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===na)?(c===void 0&&(c=new Jt(new tr(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:vs(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(ys)),c.material.toneMapped=ve.getTransfer(_.colorSpace)!==we,(u!==_||d!==_.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Jt(new Ye(2,2),new Ce({name:"BackgroundMaterial",uniforms:vs(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==a.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(fh,oc(a)),i.buffers.color.setClear(fh.r,fh.g,fh.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),h=y,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,p(o,h)},render:m,addToRenderList:g,dispose:v}}function Pg(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,r=!1;function o(b,A,E,D,z){let T=!1,I=u(D,E,A);s!==I&&(s=I,l(s.object)),T=f(b,D,E,z),T&&x(b,D,E,z),z!==null&&t.update(z,a.ELEMENT_ARRAY_BUFFER),(T||r)&&(r=!1,y(b,A,E,D),z!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function h(){return a.createVertexArray()}function l(b){return a.bindVertexArray(b)}function c(b){return a.deleteVertexArray(b)}function u(b,A,E){let D=E.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let T=z[A.id];T===void 0&&(T={},z[A.id]=T);let I=T[D];return I===void 0&&(I=d(h()),T[D]=I),I}function d(b){let A=[],E=[],D=[];for(let z=0;z<e;z++)A[z]=0,E[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,A,E,D){let z=s.attributes,T=A.attributes,I=0,L=E.getAttributes();for(let U in L)if(L[U].location>=0){let W=z[U],J=T[U];if(J===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;I++}return s.attributesNum!==I||s.index!==D}function x(b,A,E,D){let z={},T=A.attributes,I=0,L=E.getAttributes();for(let U in L)if(L[U].location>=0){let W=T[U];W===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let J={};J.attribute=W,W&&W.data&&(J.data=W.data),z[U]=J,I++}s.attributes=z,s.attributesNum=I,s.index=D}function m(){let b=s.newAttributes;for(let A=0,E=b.length;A<E;A++)b[A]=0}function g(b){p(b,0)}function p(b,A){let E=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;E[b]=1,D[b]===0&&(a.enableVertexAttribArray(b),D[b]=1),z[b]!==A&&(a.vertexAttribDivisor(b,A),z[b]=A)}function v(){let b=s.newAttributes,A=s.enabledAttributes;for(let E=0,D=A.length;E<D;E++)A[E]!==b[E]&&(a.disableVertexAttribArray(E),A[E]=0)}function M(b,A,E,D,z,T,I){I===!0?a.vertexAttribIPointer(b,A,E,z,T):a.vertexAttribPointer(b,A,E,D,z,T)}function y(b,A,E,D){m();let z=D.attributes,T=E.getAttributes(),I=A.defaultAttributeValues;for(let L in T){let U=T[L];if(U.location>=0){let O=z[L];if(O===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){let W=O.normalized,J=O.itemSize,it=t.get(O);if(it===void 0)continue;let lt=it.buffer,H=it.type,X=it.bytesPerElement,V=H===a.INT||H===a.UNSIGNED_INT||O.gpuType===Po;if(O.isInterleavedBufferAttribute){let $=O.data,tt=$.stride,st=O.offset;if($.isInstancedInterleavedBuffer){for(let j=0;j<U.locationSize;j++)p(U.location+j,$.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<U.locationSize;j++)g(U.location+j);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let j=0;j<U.locationSize;j++)M(U.location+j,J/U.locationSize,H,W,tt*X,(st+J/U.locationSize*j)*X,V)}else{if(O.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)p(U.location+$,O.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let $=0;$<U.locationSize;$++)g(U.location+$);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let $=0;$<U.locationSize;$++)M(U.location+$,J/U.locationSize,H,W,J*X,J/U.locationSize*$*X,V)}}else if(I!==void 0){let W=I[L];if(W!==void 0)switch(W.length){case 2:a.vertexAttrib2fv(U.location,W);break;case 3:a.vertexAttrib3fv(U.location,W);break;case 4:a.vertexAttrib4fv(U.location,W);break;default:a.vertexAttrib1fv(U.location,W)}}}}v()}function _(){C();for(let b in i){let A=i[b];for(let E in A){let D=A[E];for(let z in D)c(D[z].object),delete D[z];delete A[E]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let E in A){let D=A[E];for(let z in D)c(D[z].object),delete D[z];delete A[E]}delete i[b.id]}function R(b){for(let A in i){let E=i[A];if(E[b.id]===void 0)continue;let D=E[b.id];for(let z in D)c(D[z].object),delete D[z];delete E[b.id]}}function C(){w(),r=!0,s!==n&&(s=n,l(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function zg(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(a.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let x=0;x<u;x++)f+=c[x];e.update(f,i,1)}function h(l,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],c[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,u);let x=0;for(let m=0;m<u;m++)x+=c[m]*d[m];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Dg(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==Ke&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==tn&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vi&&!C)}function h(R){if(R==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,S=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:S}}function Lg(a){let t=this,e=null,i=0,n=!1,s=!1,r=new rn,o=new oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,p=a.get(u);if(!n||x===null||x.length===0||s&&!g)s?c(null):l();else{let v=s?0:i,M=v*4,y=p.clippingState||null;h.value=y,y=c(x,d,M,f);for(let _=0;_!==M;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,x){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=h.value,x!==!0||g===null){let p=f+m*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==m;++M,y+=4)r.copy(u[M]).applyMatrix4(v,o),r.normal.toArray(g,y),g[y+3]=r.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Ug(a){let t=new WeakMap;function e(r,o){return o===sr?r.mapping=gs:o===Co&&(r.mapping=xs),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===sr||o===Co)if(t.has(r)){let h=t.get(r).texture;return e(h,r.mapping)}else{let h=r.image;if(h&&h.height>0){let l=new so(h.height);return l.fromEquirectangularTexture(a,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ur=4,Pd=[.125,.215,.35,.446,.526,.582],ws=20,uc=new ta,zd=new $t,dc=null,fc=0,pc=0,mc=!1,_s=(1+Math.sqrt(5))/2,cr=1/_s,Dd=[new G(-_s,cr,0),new G(_s,cr,0),new G(-cr,0,_s),new G(cr,0,_s),new G(0,_s,-cr),new G(0,_s,cr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Fg=new G,fr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:r=256,position:o=Fg}=s;dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,ph(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:cn,format:Ke,colorSpace:ls,depthBuffer:!1},n=Ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(s)),this._blurMaterial=kg(s,t,e)}return n}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,i,n,s){let h=new mi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zd),u.toneMapping=bn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let m=new Bn({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),g=new Jt(new tr,m),p=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,p=!0):(m.color.copy(zd),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[M],s.y,s.z)):y===1?(h.up.set(0,0,l[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[M],s.z)):(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[M]));let _=this._cubeSize;ph(n,y*_,M>2?_:0,_,_),u.setRenderTarget(n),p&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===gs||t.mapping===xs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;ph(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(r,uc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Dd[(n-s-1)%Dd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){let h=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Jt(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ws-1),m=s/x,g=isFinite(s)?1+Math.floor(c*m):ws;g>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],v=0;for(let R=0;R<ws;++R){let C=R/m,w=Math.exp(-C*C/2);p.push(w),R===0?v+=w:R<g&&(v+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let y=this._sizeLods[n],_=3*y*(n>M-ur?n-M+ur:0),S=4*(this._cubeSize-y);ph(e,_,S,3*y,2*y),h.setRenderTarget(e),h.render(u,uc)}};function Ng(a){let t=[],e=[],i=[],n=a,s=a-ur+1+Pd.length;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let h=1/o;r>a-ur?h=Pd[r-a+ur-1]:r===0&&(h=0),i.push(h);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,x=6,m=3,g=2,p=1,v=new Float32Array(m*x*f),M=new Float32Array(g*x*f),y=new Float32Array(p*x*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,C=S>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(w,m*x*S),M.set(d,g*x*S);let b=[S,S,S,S,S,S];y.set(b,p*x*S)}let _=new Bt;_.setAttribute("position",new ee(v,m)),_.setAttribute("uv",new ee(M,g)),_.setAttribute("faceIndex",new ee(y,p)),t.push(_),n>ur&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ld(a,t,e){let i=new an(a,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ph(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function kg(a,t,e){let i=new Float32Array(ws),n=new G(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ud(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Fd(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function Bg(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,l=h===sr||h===Co,c=h===gs||h===xs;if(l||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new fr(a)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Og(a){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Hg(a,t,e,i){let n={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function h(u){let d=u.attributes;for(let f in d)t.update(d[f],a.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,m=0;if(f!==null){let v=f.array;m=f.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],S=v[M+1],R=v[M+2];d.push(_,S,S,R,R,_)}}else if(x!==void 0){let v=x.array;m=x.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,S=M+1,R=M+2;d.push(_,S,S,R,R,_)}}else return;let g=new(ac(d)?Hr:us)(d,1);g.version=m;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function c(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function Vg(a,t,e){let i;function n(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function h(d,f){a.drawElements(i,f,s,d*r),e.update(f,i,1)}function l(d,f,x){x!==0&&(a.drawElementsInstanced(i,f,s,d*r,x),e.update(f,i,x))}function c(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,x);let g=0;for(let p=0;p<x;p++)g+=f[p];e.update(g,i,1)}function u(d,f,x,m){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,m,0,x);let p=0;for(let v=0;v<x;v++)p+=f[v]*m[v];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Gg(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Wg(a,t,e){let i=new WeakMap,n=new xe;function s(r,o,h){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*_*4*u),R=new Br(S,y,_,u);R.type=Vi,R.needsUpdate=!0;let C=M*4;for(let b=0;b<u;b++){let A=g[b],E=p[b],D=v[b],z=y*_*4*b;for(let T=0;T<A.count;T++){let I=T*C;f===!0&&(n.fromBufferAttribute(A,T),S[z+I+0]=n.x,S[z+I+1]=n.y,S[z+I+2]=n.z,S[z+I+3]=0),x===!0&&(n.fromBufferAttribute(E,T),S[z+I+4]=n.x,S[z+I+5]=n.y,S[z+I+6]=n.z,S[z+I+7]=0),m===!0&&(n.fromBufferAttribute(D,T),S[z+I+8]=n.x,S[z+I+9]=n.y,S[z+I+10]=n.z,S[z+I+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new ne(y,_)},i.set(o,d),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let x=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(a,"morphTargetBaseInfluence",x),h.getUniforms().setValue(a,"morphTargetInfluences",l)}h.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function qg(a,t,e,i){let n=new WeakMap;function s(h){let l=i.render.frame,c=h.geometry,u=t.get(h,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==l&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),n.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function r(){n=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}var ef=new xi,Nd=new Xr(1,1),nf=new Br,sf=new io,rf=new Gr,kd=[],Bd=[],Od=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function pr(a,t,e){let i=a[0];if(i<=0||i>0)return a;let n=t*e,s=kd[n];if(s===void 0&&(s=new Float32Array(n),kd[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Je(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Qe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function xh(a,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Xg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Yg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2fv(this.addr,t),Qe(e,t)}}function jg(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;a.uniform3fv(this.addr,t),Qe(e,t)}}function $g(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4fv(this.addr,t),Qe(e,t)}}function Zg(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Vd.set(i),a.uniformMatrix2fv(this.addr,!1,Vd),Qe(e,i)}}function Kg(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Hd.set(i),a.uniformMatrix3fv(this.addr,!1,Hd),Qe(e,i)}}function Jg(a,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;Od.set(i),a.uniformMatrix4fv(this.addr,!1,Od),Qe(e,i)}}function Qg(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function tx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2iv(this.addr,t),Qe(e,t)}}function ex(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;a.uniform3iv(this.addr,t),Qe(e,t)}}function ix(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4iv(this.addr,t),Qe(e,t)}}function nx(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function sx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;a.uniform2uiv(this.addr,t),Qe(e,t)}}function rx(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;a.uniform3uiv(this.addr,t),Qe(e,t)}}function ax(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;a.uniform4uiv(this.addr,t),Qe(e,t)}}function ox(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Nd.compareFunction=sc,s=Nd):s=ef,e.setTexture2D(t||s,n)}function hx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sf,n)}function lx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||rf,n)}function cx(a,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nf,n)}function ux(a){switch(a){case 5126:return Xg;case 35664:return Yg;case 35665:return jg;case 35666:return $g;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return ix;case 5125:return nx;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function dx(a,t){a.uniform1fv(this.addr,t)}function fx(a,t){let e=pr(t,this.size,2);a.uniform2fv(this.addr,e)}function px(a,t){let e=pr(t,this.size,3);a.uniform3fv(this.addr,e)}function mx(a,t){let e=pr(t,this.size,4);a.uniform4fv(this.addr,e)}function gx(a,t){let e=pr(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function xx(a,t){let e=pr(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function vx(a,t){let e=pr(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function yx(a,t){a.uniform1iv(this.addr,t)}function Mx(a,t){a.uniform2iv(this.addr,t)}function _x(a,t){a.uniform3iv(this.addr,t)}function wx(a,t){a.uniform4iv(this.addr,t)}function bx(a,t){a.uniform1uiv(this.addr,t)}function Sx(a,t){a.uniform2uiv(this.addr,t)}function Ex(a,t){a.uniform3uiv(this.addr,t)}function Tx(a,t){a.uniform4uiv(this.addr,t)}function Ax(a,t,e){let i=this.cache,n=t.length,s=xh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||ef,s[r])}function Rx(a,t,e){let i=this.cache,n=t.length,s=xh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||sf,s[r])}function Cx(a,t,e){let i=this.cache,n=t.length,s=xh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||rf,s[r])}function Ix(a,t,e){let i=this.cache,n=t.length,s=xh(e,n);Je(i,s)||(a.uniform1iv(this.addr,s),Qe(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||nf,s[r])}function Px(a){switch(a){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return _x;case 35669:case 35673:return wx;case 5125:return bx;case 36294:return Sx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Ix}}var xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ux(e.type)}},vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Gd(a,t){a.seq.push(t),a.map[t.id]=t}function zx(a,t,e){let i=a.name,n=i.length;for(gc.lastIndex=0;;){let s=gc.exec(i),r=gc.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&r+2===n){Gd(e,l===void 0?new xc(o,a,t):new vc(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new yc(o),Gd(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);zx(s,r,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.id in e&&i.push(r)}return i}};function Wd(a,t,e){let i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}var Dx=37297,Lx=0;function Ux(a,t){let e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}var qd=new oe;function Fx(a){ve._getMatrix(qd,ve.workingColorSpace,a);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(a)){case Nr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Xd(a,t,e){let i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ux(a.getShaderSource(t),o)}else return s}function Nx(a,t){let e=Fx(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(a,t){let e;switch(t){case ld:e="Linear";break;case cd:e="Reinhard";break;case ud:e="Cineon";break;case Ro:e="ACESFilmic";break;case fd:e="AgX";break;case pd:e="Neutral";break;case dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mh=new G;function Bx(){ve.getLuminanceCoefficients(mh);let a=mh.x.toFixed(4),t=mh.y.toFixed(4),e=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Hx(a){let t=[];for(let e in a){let i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(a,t){let e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=a.getActiveAttrib(t,n),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function la(a){return a!==""}function Yd(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jd(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(a){return a.replace(Gx,qx)}var Wx=new Map;function qx(a,t){let e=le[t];if(e===void 0){let i=Wx.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(a){return a.replace(Xx,Yx)}function Yx(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Zd(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function jx(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===ia?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function $x(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zx(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Kx(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Ao:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case hd:t="ENVMAP_BLENDING_ADD";break}return t}function Jx(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qx(a,t,e,i){let n=a.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,h=jx(e),l=$x(e),c=Zx(e),u=Kx(e),d=Jx(e),f=Ox(e),x=Hx(s),m=n.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),p.length>0&&(p+=`
`)):(g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?le.tonemapping_pars_fragment:"",e.toneMapping!==bn?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Nx("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),r=Mc(r),r=Yd(r,e),r=jd(r,e),o=Mc(o),o=Yd(o,e),o=jd(o,e),r=$d(r),o=$d(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+g+r,y=v+p+o,_=Wd(n,n.VERTEX_SHADER,M),S=Wd(n,n.FRAGMENT_SHADER,y);n.attachShader(m,_),n.attachShader(m,S),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function R(A){if(a.debug.checkShaderErrors){let E=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(_)||"",z=n.getShaderInfoLog(S)||"",T=E.trim(),I=D.trim(),L=z.trim(),U=!0,O=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(U=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,m,_,S);else{let W=Xd(n,_,"vertex"),J=Xd(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+T+`
`+W+`
`+J)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(I===""||L==="")&&(O=!1);O&&(A.diagnostics={runnable:U,programLog:T,vertexShader:{log:I,prefix:g},fragmentShader:{log:L,prefix:p}})}n.deleteShader(_),n.deleteShader(S),C=new dr(n,m),w=Vx(n,m)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(m,Dx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=S,this}var t1=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=t1++,this.code=t,this.usedTimes=0}};function e1(a,t,e,i,n,s,r){let o=new Or,h=new _c,l=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,b,A,E,D){let z=E.fog,T=D.geometry,I=w.isMeshStandardMaterial?E.environment:null,L=(w.isMeshStandardMaterial?e:t).get(w.envMap||I),U=L&&L.mapping===na?L.image.height:null,O=x[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,J=W!==void 0?W.length:0,it=0;T.morphAttributes.position!==void 0&&(it=1),T.morphAttributes.normal!==void 0&&(it=2),T.morphAttributes.color!==void 0&&(it=3);let lt,H,X,V;if(O){let _e=un[O];lt=_e.vertexShader,H=_e.fragmentShader}else lt=w.vertexShader,H=w.fragmentShader,h.update(w),X=h.getVertexShaderID(w),V=h.getFragmentShaderID(w);let $=a.getRenderTarget(),tt=a.state.buffers.depth.getReversed(),st=D.isInstancedMesh===!0,j=D.isBatchedMesh===!0,at=!!w.map,pt=!!w.matcap,N=!!L,wt=!!w.aoMap,bt=!!w.lightMap,Et=!!w.bumpMap,gt=!!w.normalMap,ie=!!w.displacementMap,Tt=!!w.emissiveMap,Vt=!!w.metalnessMap,ue=!!w.roughnessMap,jt=w.anisotropy>0,B=w.clearcoat>0,P=w.dispersion>0,Z=w.iridescence>0,nt=w.sheen>0,ut=w.transmission>0,rt=jt&&!!w.anisotropyMap,Lt=B&&!!w.clearcoatMap,yt=B&&!!w.clearcoatNormalMap,Ut=B&&!!w.clearcoatRoughnessMap,Nt=Z&&!!w.iridescenceMap,mt=Z&&!!w.iridescenceThicknessMap,At=nt&&!!w.sheenColorMap,Xt=nt&&!!w.sheenRoughnessMap,Gt=!!w.specularMap,Pt=!!w.specularColorMap,de=!!w.specularIntensityMap,Y=ut&&!!w.transmissionMap,Mt=ut&&!!w.thicknessMap,Rt=!!w.gradientMap,kt=!!w.alphaMap,xt=w.alphaTest>0,dt=!!w.alphaHash,Ht=!!w.extensions,re=bn;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(re=a.toneMapping);let Ie={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:H,defines:w.defines,customVertexShaderID:X,customFragmentShaderID:V,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:j,batchingColor:j&&D._colorsTexture!==null,instancing:st,instancingColor:st&&D.instanceColor!==null,instancingMorph:st&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?a.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ls,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:pt,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:U,aoMap:wt,lightMap:bt,bumpMap:Et,normalMap:gt,displacementMap:d&&ie,emissiveMap:Tt,normalMapObjectSpace:gt&&w.normalMapType===vd,normalMapTangentSpace:gt&&w.normalMapType===dh,metalnessMap:Vt,roughnessMap:ue,anisotropy:jt,anisotropyMap:rt,clearcoat:B,clearcoatMap:Lt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ut,dispersion:P,iridescence:Z,iridescenceMap:Nt,iridescenceThicknessMap:mt,sheen:nt,sheenColorMap:At,sheenRoughnessMap:Xt,specularMap:Gt,specularColorMap:Pt,specularIntensityMap:de,transmission:ut,transmissionMap:Y,thicknessMap:Mt,gradientMap:Rt,opaque:w.transparent===!1&&w.blending===os&&w.alphaToCoverage===!1,alphaMap:kt,alphaTest:xt,alphaHash:dt,combine:w.combine,mapUv:at&&m(w.map.channel),aoMapUv:wt&&m(w.aoMap.channel),lightMapUv:bt&&m(w.lightMap.channel),bumpMapUv:Et&&m(w.bumpMap.channel),normalMapUv:gt&&m(w.normalMap.channel),displacementMapUv:ie&&m(w.displacementMap.channel),emissiveMapUv:Tt&&m(w.emissiveMap.channel),metalnessMapUv:Vt&&m(w.metalnessMap.channel),roughnessMapUv:ue&&m(w.roughnessMap.channel),anisotropyMapUv:rt&&m(w.anisotropyMap.channel),clearcoatMapUv:Lt&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:yt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(w.sheenRoughnessMap.channel),specularMapUv:Gt&&m(w.specularMap.channel),specularColorMapUv:Pt&&m(w.specularColorMap.channel),specularIntensityMapUv:de&&m(w.specularIntensityMap.channel),transmissionMapUv:Y&&m(w.transmissionMap.channel),thicknessMapUv:Mt&&m(w.thicknessMap.channel),alphaMapUv:kt&&m(w.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(gt||jt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!T.attributes.uv&&(at||kt),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:it,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&A.length>0,shadowMapType:a.shadowMap.type,toneMapping:re,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&ve.getTransfer(w.map.colorSpace)===we,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&ve.getTransfer(w.emissiveMap.colorSpace)===we,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fe,flipSided:w.side===ui,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||j)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)b.push(A),b.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(v(b,w),M(b,w),b.push(a.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let b=x[w.type],A;if(b){let E=un[b];A=Cd.clone(E.uniforms)}else A=w.uniforms;return A}function _(w,b){let A;for(let E=0,D=c.length;E<D;E++){let z=c[E];if(z.cacheKey===b){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Qx(a,b,w,s),c.push(A)),A}function S(w){if(--w.usedTimes===0){let b=c.indexOf(w);c[b]=c[c.length-1],c.pop(),w.destroy()}}function R(w){h.remove(w)}function C(){h.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:C}}function i1(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,h){a.get(r)[o]=h}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function n1(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Kd(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Jd(){let a=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,f,x,m,g){let p=a[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},a[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=m,p.group=g),t++,p}function o(u,d,f,x,m,g){let p=r(u,d,f,x,m,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function h(u,d,f,x,m,g){let p=r(u,d,f,x,m,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||n1),i.length>1&&i.sort(d||Kd),n.length>1&&n.sort(d||Kd)}function c(){for(let u=t,d=a.length;u<d;u++){let f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:c,sort:l}}function s1(){let a=new WeakMap;function t(i,n){let s=a.get(i),r;return s===void 0?(r=new Jd,a.set(i,[r])):n>=s.length?(r=new Jd,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function r1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new $t};break;case"SpotLight":e={position:new G,direction:new G,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new G,halfWidth:new G,halfHeight:new G};break}return a[t.id]=e,e}}}function a1(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var o1=0;function h1(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function l1(a){let t=new r1,e=a1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let n=new G,s=new Wt,r=new Wt;function o(l){let c=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,x=0,m=0,g=0,p=0,v=0,M=0,y=0,_=0,S=0,R=0;l.sort(h1);for(let w=0,b=l.length;w<b;w++){let A=l[w],E=A.color,D=A.intensity,z=A.distance,T=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=E.r*D,u+=E.g*D,d+=E.b*D;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],D);R++}else if(A.isDirectionalLight){let I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=T,i.directionalShadowMatrix[f]=A.shadow.matrix,v++}i.directional[f]=I,f++}else if(A.isSpotLight){let I=t.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(E).multiplyScalar(D),I.distance=z,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[m]=I;let L=A.shadow;if(A.map&&(i.spotLightMap[_]=A.map,_++,L.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[m]=L.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=T,y++}m++}else if(A.isRectAreaLight){let I=t.get(A);I.color.copy(E).multiplyScalar(D),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=I,g++}else if(A.isPointLight){let I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let L=A.shadow,U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=T,i.pointShadowMatrix[x]=A.shadow.matrix,M++}i.point[x]=I,x++}else if(A.isHemisphereLight){let I=t.get(A);I.skyColor.copy(A.color).multiplyScalar(D),I.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[p]=I,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==m||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,C.directionalLength=f,C.pointLength=x,C.spotLength=m,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=R,i.version=o1++)}function h(l,c){let u=0,d=0,f=0,x=0,m=0,g=c.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:o,setupView:h,state:i}}function Qd(a){let t=new l1(a),e=[],i=[];function n(c){l.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:r}}function c1(a){let t=new WeakMap;function e(n,s=0){let r=t.get(n),o;return r===void 0?(o=new Qd(a),t.set(n,[o])):s>=r.length?(o=new Qd(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`;function f1(a,t,e){let i=new Hn,n=new ne,s=new ne,r=new xe,o=new Vn({depthPacking:hr}),h=new ao,l={},c=e.maxTextureSize,u={[Mn]:ui,[ui]:Mn,[fe]:fe},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Jt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let p=this.type;this.render=function(S,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=a.getRenderTarget(),b=a.getActiveCubeFace(),A=a.getActiveMipmapLevel(),E=a.state;E.setBlending(wn),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let D=p!==ln&&this.type===ln,z=p===ln&&this.type!==ln;for(let T=0,I=S.length;T<I;T++){let L=S[T],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let O=U.getFrameExtents();if(n.multiply(O),s.copy(U.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/O.x),n.x=s.x*O.x,U.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/O.y),n.y=s.y*O.y,U.mapSize.y=s.y)),U.map===null||D===!0||z===!0){let J=this.type!==ln?{minFilter:Ci,magFilter:Ci}:{};U.map!==null&&U.map.dispose(),U.map=new an(n.x,n.y,J),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}a.setRenderTarget(U.map),a.clear();let W=U.getViewportCount();for(let J=0;J<W;J++){let it=U.getViewport(J);r.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),E.viewport(r),U.updateMatrices(L,J),i=U.getFrustum(),y(R,C,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===ln&&v(U,C),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(w,b,A)};function v(S,R){let C=t.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new an(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,a.setRenderTarget(S.mapPass),a.clear(),a.renderBufferDirect(R,null,C,d,m,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,a.setRenderTarget(S.map),a.clear(),a.renderBufferDirect(R,null,C,f,m,null)}function M(S,R,C,w){let b=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)b=A;else if(b=C.isPointLight===!0?h:o,a.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=b.uuid,D=R.uuid,z=l[E];z===void 0&&(z={},l[E]=z);let T=z[D];T===void 0&&(T=b.clone(),z[D]=T,R.addEventListener("dispose",_)),b=T}if(b.visible=R.visible,b.wireframe=R.wireframe,w===ln?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=a.properties.get(b);E.light=C}return b}function y(S,R,C,w,b){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ln)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let D=t.update(S),z=S.material;if(Array.isArray(z)){let T=D.groups;for(let I=0,L=T.length;I<L;I++){let U=T[I],O=z[U.materialIndex];if(O&&O.visible){let W=M(S,O,w,b);S.onBeforeShadow(a,S,R,C,D,W,U),a.renderBufferDirect(C,null,D,W,S,U),S.onAfterShadow(a,S,R,C,D,W,U)}}}else if(z.visible){let T=M(S,z,w,b);S.onBeforeShadow(a,S,R,C,D,T,null),a.renderBufferDirect(C,null,D,T,S,null),S.onAfterShadow(a,S,R,C,D,T,null)}}let E=S.children;for(let D=0,z=E.length;D<z;D++)y(E[D],R,C,w,b)}function _(S){S.target.removeEventListener("dispose",_);for(let C in l){let w=l[C],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var p1={[Mo]:_o,[wo]:Eo,[bo]:To,[hs]:So,[_o]:Mo,[Eo]:wo,[To]:bo,[So]:hs};function m1(a,t){function e(){let Y=!1,Mt=new xe,Rt=null,kt=new xe(0,0,0,0);return{setMask:function(xt){Rt!==xt&&!Y&&(a.colorMask(xt,xt,xt,xt),Rt=xt)},setLocked:function(xt){Y=xt},setClear:function(xt,dt,Ht,re,Ie){Ie===!0&&(xt*=re,dt*=re,Ht*=re),Mt.set(xt,dt,Ht,re),kt.equals(Mt)===!1&&(a.clearColor(xt,dt,Ht,re),kt.copy(Mt))},reset:function(){Y=!1,Rt=null,kt.set(-1,0,0,0)}}}function i(){let Y=!1,Mt=!1,Rt=null,kt=null,xt=null;return{setReversed:function(dt){if(Mt!==dt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Mt=dt;let re=xt;xt=null,this.setClear(re)}},getReversed:function(){return Mt},setTest:function(dt){dt?$(a.DEPTH_TEST):tt(a.DEPTH_TEST)},setMask:function(dt){Rt!==dt&&!Y&&(a.depthMask(dt),Rt=dt)},setFunc:function(dt){if(Mt&&(dt=p1[dt]),kt!==dt){switch(dt){case Mo:a.depthFunc(a.NEVER);break;case _o:a.depthFunc(a.ALWAYS);break;case wo:a.depthFunc(a.LESS);break;case hs:a.depthFunc(a.LEQUAL);break;case bo:a.depthFunc(a.EQUAL);break;case So:a.depthFunc(a.GEQUAL);break;case Eo:a.depthFunc(a.GREATER);break;case To:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}kt=dt}},setLocked:function(dt){Y=dt},setClear:function(dt){xt!==dt&&(Mt&&(dt=1-dt),a.clearDepth(dt),xt=dt)},reset:function(){Y=!1,Rt=null,kt=null,xt=null,Mt=!1}}}function n(){let Y=!1,Mt=null,Rt=null,kt=null,xt=null,dt=null,Ht=null,re=null,Ie=null;return{setTest:function(_e){Y||(_e?$(a.STENCIL_TEST):tt(a.STENCIL_TEST))},setMask:function(_e){Mt!==_e&&!Y&&(a.stencilMask(_e),Mt=_e)},setFunc:function(_e,dn,sn){(Rt!==_e||kt!==dn||xt!==sn)&&(a.stencilFunc(_e,dn,sn),Rt=_e,kt=dn,xt=sn)},setOp:function(_e,dn,sn){(dt!==_e||Ht!==dn||re!==sn)&&(a.stencilOp(_e,dn,sn),dt=_e,Ht=dn,re=sn)},setLocked:function(_e){Y=_e},setClear:function(_e){Ie!==_e&&(a.clearStencil(_e),Ie=_e)},reset:function(){Y=!1,Mt=null,Rt=null,kt=null,xt=null,dt=null,Ht=null,re=null,Ie=null}}}let s=new e,r=new i,o=new n,h=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,f=[],x=null,m=!1,g=null,p=null,v=null,M=null,y=null,_=null,S=null,R=new $t(0,0,0),C=0,w=!1,b=null,A=null,E=null,D=null,z=null,T=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,L=0,U=a.getParameter(a.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=L>=2);let O=null,W={},J=a.getParameter(a.SCISSOR_BOX),it=a.getParameter(a.VIEWPORT),lt=new xe().fromArray(J),H=new xe().fromArray(it);function X(Y,Mt,Rt,kt){let xt=new Uint8Array(4),dt=a.createTexture();a.bindTexture(Y,dt),a.texParameteri(Y,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(Y,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ht=0;Ht<Rt;Ht++)Y===a.TEXTURE_3D||Y===a.TEXTURE_2D_ARRAY?a.texImage3D(Mt,0,a.RGBA,1,1,kt,0,a.RGBA,a.UNSIGNED_BYTE,xt):a.texImage2D(Mt+Ht,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,xt);return dt}let V={};V[a.TEXTURE_2D]=X(a.TEXTURE_2D,a.TEXTURE_2D,1),V[a.TEXTURE_CUBE_MAP]=X(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[a.TEXTURE_2D_ARRAY]=X(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),V[a.TEXTURE_3D]=X(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(a.DEPTH_TEST),r.setFunc(hs),Et(!1),gt(Yl),$(a.CULL_FACE),wt(wn);function $(Y){c[Y]!==!0&&(a.enable(Y),c[Y]=!0)}function tt(Y){c[Y]!==!1&&(a.disable(Y),c[Y]=!1)}function st(Y,Mt){return u[Y]!==Mt?(a.bindFramebuffer(Y,Mt),u[Y]=Mt,Y===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=Mt),Y===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=Mt),!0):!1}function j(Y,Mt){let Rt=f,kt=!1;if(Y){Rt=d.get(Mt),Rt===void 0&&(Rt=[],d.set(Mt,Rt));let xt=Y.textures;if(Rt.length!==xt.length||Rt[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Ht=xt.length;dt<Ht;dt++)Rt[dt]=a.COLOR_ATTACHMENT0+dt;Rt.length=xt.length,kt=!0}}else Rt[0]!==a.BACK&&(Rt[0]=a.BACK,kt=!0);kt&&a.drawBuffers(Rt)}function at(Y){return x!==Y?(a.useProgram(Y),x=Y,!0):!1}let pt={[kn]:a.FUNC_ADD,[qu]:a.FUNC_SUBTRACT,[Xu]:a.FUNC_REVERSE_SUBTRACT};pt[Yu]=a.MIN,pt[ju]=a.MAX;let N={[$u]:a.ZERO,[yo]:a.ONE,[Zu]:a.SRC_COLOR,[Za]:a.SRC_ALPHA,[id]:a.SRC_ALPHA_SATURATE,[td]:a.DST_COLOR,[Ju]:a.DST_ALPHA,[Ku]:a.ONE_MINUS_SRC_COLOR,[js]:a.ONE_MINUS_SRC_ALPHA,[ed]:a.ONE_MINUS_DST_COLOR,[Qu]:a.ONE_MINUS_DST_ALPHA,[nd]:a.CONSTANT_COLOR,[sd]:a.ONE_MINUS_CONSTANT_COLOR,[rd]:a.CONSTANT_ALPHA,[ad]:a.ONE_MINUS_CONSTANT_ALPHA};function wt(Y,Mt,Rt,kt,xt,dt,Ht,re,Ie,_e){if(Y===wn){m===!0&&(tt(a.BLEND),m=!1);return}if(m===!1&&($(a.BLEND),m=!0),Y!==vo){if(Y!==g||_e!==w){if((p!==kn||y!==kn)&&(a.blendEquation(a.FUNC_ADD),p=kn,y=kn),_e)switch(Y){case os:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qi:a.blendFunc(a.ONE,a.ONE);break;case jl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case $l:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case os:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,M=null,_=null,S=null,R.set(0,0,0),C=0,g=Y,w=_e}return}xt=xt||Mt,dt=dt||Rt,Ht=Ht||kt,(Mt!==p||xt!==y)&&(a.blendEquationSeparate(pt[Mt],pt[xt]),p=Mt,y=xt),(Rt!==v||kt!==M||dt!==_||Ht!==S)&&(a.blendFuncSeparate(N[Rt],N[kt],N[dt],N[Ht]),v=Rt,M=kt,_=dt,S=Ht),(re.equals(R)===!1||Ie!==C)&&(a.blendColor(re.r,re.g,re.b,Ie),R.copy(re),C=Ie),g=Y,w=!1}function bt(Y,Mt){Y.side===fe?tt(a.CULL_FACE):$(a.CULL_FACE);let Rt=Y.side===ui;Mt&&(Rt=!Rt),Et(Rt),Y.blending===os&&Y.transparent===!1?wt(wn):wt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let kt=Y.stencilWrite;o.setTest(kt),kt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Tt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(a.SAMPLE_ALPHA_TO_COVERAGE):tt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Et(Y){b!==Y&&(Y?a.frontFace(a.CW):a.frontFace(a.CCW),b=Y)}function gt(Y){Y!==Vu?($(a.CULL_FACE),Y!==A&&(Y===Yl?a.cullFace(a.BACK):Y===Gu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):tt(a.CULL_FACE),A=Y}function ie(Y){Y!==E&&(I&&a.lineWidth(Y),E=Y)}function Tt(Y,Mt,Rt){Y?($(a.POLYGON_OFFSET_FILL),(D!==Mt||z!==Rt)&&(a.polygonOffset(Mt,Rt),D=Mt,z=Rt)):tt(a.POLYGON_OFFSET_FILL)}function Vt(Y){Y?$(a.SCISSOR_TEST):tt(a.SCISSOR_TEST)}function ue(Y){Y===void 0&&(Y=a.TEXTURE0+T-1),O!==Y&&(a.activeTexture(Y),O=Y)}function jt(Y,Mt,Rt){Rt===void 0&&(O===null?Rt=a.TEXTURE0+T-1:Rt=O);let kt=W[Rt];kt===void 0&&(kt={type:void 0,texture:void 0},W[Rt]=kt),(kt.type!==Y||kt.texture!==Mt)&&(O!==Rt&&(a.activeTexture(Rt),O=Rt),a.bindTexture(Y,Mt||V[Y]),kt.type=Y,kt.texture=Mt)}function B(){let Y=W[O];Y!==void 0&&Y.type!==void 0&&(a.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function P(){try{a.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Z(){try{a.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{a.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{a.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{a.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{a.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{a.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(){try{a.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Nt(){try{a.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{a.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){lt.equals(Y)===!1&&(a.scissor(Y.x,Y.y,Y.z,Y.w),lt.copy(Y))}function Xt(Y){H.equals(Y)===!1&&(a.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function Gt(Y,Mt){let Rt=l.get(Mt);Rt===void 0&&(Rt=new WeakMap,l.set(Mt,Rt));let kt=Rt.get(Y);kt===void 0&&(kt=a.getUniformBlockIndex(Mt,Y.name),Rt.set(Y,kt))}function Pt(Y,Mt){let kt=l.get(Mt).get(Y);h.get(Mt)!==kt&&(a.uniformBlockBinding(Mt,kt,Y.__bindingPointIndex),h.set(Mt,kt))}function de(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},O=null,W={},u={},d=new WeakMap,f=[],x=null,m=!1,g=null,p=null,v=null,M=null,y=null,_=null,S=null,R=new $t(0,0,0),C=0,w=!1,b=null,A=null,E=null,D=null,z=null,lt.set(0,0,a.canvas.width,a.canvas.height),H.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:tt,bindFramebuffer:st,drawBuffers:j,useProgram:at,setBlending:wt,setMaterial:bt,setFlipSided:Et,setCullFace:gt,setLineWidth:ie,setPolygonOffset:Tt,setScissorTest:Vt,activeTexture:ue,bindTexture:jt,unbindTexture:B,compressedTexImage2D:P,compressedTexImage3D:Z,texImage2D:Nt,texImage3D:mt,updateUBOMapping:Gt,uniformBlockBinding:Pt,texStorage2D:yt,texStorage3D:Ut,texSubImage2D:nt,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:Lt,scissor:At,viewport:Xt,reset:de}}function g1(a,t,e,i,n,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,P){return f?new OffscreenCanvas(B,P):Zs("canvas")}function m(B,P,Z){let nt=1,ut=jt(B);if((ut.width>Z||ut.height>Z)&&(nt=Z/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let rt=Math.floor(nt*ut.width),Lt=Math.floor(nt*ut.height);u===void 0&&(u=x(rt,Lt));let yt=P?x(rt,Lt):u;return yt.width=rt,yt.height=Lt,yt.getContext("2d").drawImage(B,0,0,rt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+Lt+")."),yt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){a.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?a.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(B,P,Z,nt,ut=!1){if(B!==null){if(a[B]!==void 0)return a[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let rt=P;if(P===a.RED&&(Z===a.FLOAT&&(rt=a.R32F),Z===a.HALF_FLOAT&&(rt=a.R16F),Z===a.UNSIGNED_BYTE&&(rt=a.R8)),P===a.RED_INTEGER&&(Z===a.UNSIGNED_BYTE&&(rt=a.R8UI),Z===a.UNSIGNED_SHORT&&(rt=a.R16UI),Z===a.UNSIGNED_INT&&(rt=a.R32UI),Z===a.BYTE&&(rt=a.R8I),Z===a.SHORT&&(rt=a.R16I),Z===a.INT&&(rt=a.R32I)),P===a.RG&&(Z===a.FLOAT&&(rt=a.RG32F),Z===a.HALF_FLOAT&&(rt=a.RG16F),Z===a.UNSIGNED_BYTE&&(rt=a.RG8)),P===a.RG_INTEGER&&(Z===a.UNSIGNED_BYTE&&(rt=a.RG8UI),Z===a.UNSIGNED_SHORT&&(rt=a.RG16UI),Z===a.UNSIGNED_INT&&(rt=a.RG32UI),Z===a.BYTE&&(rt=a.RG8I),Z===a.SHORT&&(rt=a.RG16I),Z===a.INT&&(rt=a.RG32I)),P===a.RGB_INTEGER&&(Z===a.UNSIGNED_BYTE&&(rt=a.RGB8UI),Z===a.UNSIGNED_SHORT&&(rt=a.RGB16UI),Z===a.UNSIGNED_INT&&(rt=a.RGB32UI),Z===a.BYTE&&(rt=a.RGB8I),Z===a.SHORT&&(rt=a.RGB16I),Z===a.INT&&(rt=a.RGB32I)),P===a.RGBA_INTEGER&&(Z===a.UNSIGNED_BYTE&&(rt=a.RGBA8UI),Z===a.UNSIGNED_SHORT&&(rt=a.RGBA16UI),Z===a.UNSIGNED_INT&&(rt=a.RGBA32UI),Z===a.BYTE&&(rt=a.RGBA8I),Z===a.SHORT&&(rt=a.RGBA16I),Z===a.INT&&(rt=a.RGBA32I)),P===a.RGB&&(Z===a.UNSIGNED_INT_5_9_9_9_REV&&(rt=a.RGB9_E5),Z===a.UNSIGNED_INT_10F_11F_11F_REV&&(rt=a.R11F_G11F_B10F)),P===a.RGBA){let Lt=ut?Nr:ve.getTransfer(nt);Z===a.FLOAT&&(rt=a.RGBA32F),Z===a.HALF_FLOAT&&(rt=a.RGBA16F),Z===a.UNSIGNED_BYTE&&(rt=Lt===we?a.SRGB8_ALPHA8:a.RGBA8),Z===a.UNSIGNED_SHORT_4_4_4_4&&(rt=a.RGBA4),Z===a.UNSIGNED_SHORT_5_5_5_1&&(rt=a.RGB5_A1)}return(rt===a.R16F||rt===a.R32F||rt===a.RG16F||rt===a.RG32F||rt===a.RGBA16F||rt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(B,P){let Z;return B?P===null||P===Xn||P===ar?Z=a.DEPTH24_STENCIL8:P===Vi?Z=a.DEPTH32F_STENCIL8:P===rr&&(Z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Xn||P===ar?Z=a.DEPTH_COMPONENT24:P===Vi?Z=a.DEPTH_COMPONENT32F:P===rr&&(Z=a.DEPTH_COMPONENT16),Z}function _(B,P){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ci&&B.minFilter!==hi?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function S(B){let P=B.target;P.removeEventListener("dispose",S),C(P),P.isVideoTexture&&c.delete(P)}function R(B){let P=B.target;P.removeEventListener("dispose",R),b(P)}function C(B){let P=i.get(B);if(P.__webglInit===void 0)return;let Z=B.source,nt=d.get(Z);if(nt){let ut=nt[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(B),Object.keys(nt).length===0&&d.delete(Z)}i.remove(B)}function w(B){let P=i.get(B);a.deleteTexture(P.__webglTexture);let Z=B.source,nt=d.get(Z);delete nt[P.__cacheKey],r.memory.textures--}function b(B){let P=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(P.__webglFramebuffer[nt]))for(let ut=0;ut<P.__webglFramebuffer[nt].length;ut++)a.deleteFramebuffer(P.__webglFramebuffer[nt][ut]);else a.deleteFramebuffer(P.__webglFramebuffer[nt]);P.__webglDepthbuffer&&a.deleteRenderbuffer(P.__webglDepthbuffer[nt])}else{if(Array.isArray(P.__webglFramebuffer))for(let nt=0;nt<P.__webglFramebuffer.length;nt++)a.deleteFramebuffer(P.__webglFramebuffer[nt]);else a.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&a.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&a.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let nt=0;nt<P.__webglColorRenderbuffer.length;nt++)P.__webglColorRenderbuffer[nt]&&a.deleteRenderbuffer(P.__webglColorRenderbuffer[nt]);P.__webglDepthRenderbuffer&&a.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Z=B.textures;for(let nt=0,ut=Z.length;nt<ut;nt++){let rt=i.get(Z[nt]);rt.__webglTexture&&(a.deleteTexture(rt.__webglTexture),r.memory.textures--),i.remove(Z[nt])}i.remove(B)}let A=0;function E(){A=0}function D(){let B=A;return B>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+n.maxTextures),A+=1,B}function z(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function T(B,P){let Z=i.get(B);if(B.isVideoTexture&&Vt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){let nt=B.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Z,B,P);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,Z.__webglTexture,a.TEXTURE0+P)}function I(B,P){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){V(Z,B,P);return}e.bindTexture(a.TEXTURE_2D_ARRAY,Z.__webglTexture,a.TEXTURE0+P)}function L(B,P){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){V(Z,B,P);return}e.bindTexture(a.TEXTURE_3D,Z.__webglTexture,a.TEXTURE0+P)}function U(B,P){let Z=i.get(B);if(B.version>0&&Z.__version!==B.version){$(Z,B,P);return}e.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture,a.TEXTURE0+P)}let O={[Hi]:a.REPEAT,[Nn]:a.CLAMP_TO_EDGE,[Ka]:a.MIRRORED_REPEAT},W={[Ci]:a.NEAREST,[gd]:a.NEAREST_MIPMAP_NEAREST,[sa]:a.NEAREST_MIPMAP_LINEAR,[hi]:a.LINEAR,[Io]:a.LINEAR_MIPMAP_NEAREST,[qn]:a.LINEAR_MIPMAP_LINEAR},J={[yd]:a.NEVER,[Ed]:a.ALWAYS,[Md]:a.LESS,[sc]:a.LEQUAL,[_d]:a.EQUAL,[Sd]:a.GEQUAL,[wd]:a.GREATER,[bd]:a.NOTEQUAL};function it(B,P){if(P.type===Vi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===hi||P.magFilter===Io||P.magFilter===sa||P.magFilter===qn||P.minFilter===hi||P.minFilter===Io||P.minFilter===sa||P.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(B,a.TEXTURE_WRAP_S,O[P.wrapS]),a.texParameteri(B,a.TEXTURE_WRAP_T,O[P.wrapT]),(B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY)&&a.texParameteri(B,a.TEXTURE_WRAP_R,O[P.wrapR]),a.texParameteri(B,a.TEXTURE_MAG_FILTER,W[P.magFilter]),a.texParameteri(B,a.TEXTURE_MIN_FILTER,W[P.minFilter]),P.compareFunction&&(a.texParameteri(B,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(B,a.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ci||P.minFilter!==sa&&P.minFilter!==qn||P.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");a.texParameterf(B,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,n.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function lt(B,P){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",S));let nt=P.source,ut=d.get(nt);ut===void 0&&(ut={},d.set(nt,ut));let rt=z(P);if(rt!==B.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ut[rt].usedTimes++;let Lt=ut[B.__cacheKey];Lt!==void 0&&(ut[B.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(P)),B.__cacheKey=rt,B.__webglTexture=ut[rt].texture}return Z}function H(B,P,Z){return Math.floor(Math.floor(B/Z)/P)}function X(B,P,Z,nt){let rt=B.updateRanges;if(rt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,P.width,P.height,Z,nt,P.data);else{rt.sort((mt,At)=>mt.start-At.start);let Lt=0;for(let mt=1;mt<rt.length;mt++){let At=rt[Lt],Xt=rt[mt],Gt=At.start+At.count,Pt=H(Xt.start,P.width,4),de=H(At.start,P.width,4);Xt.start<=Gt+1&&Pt===de&&H(Xt.start+Xt.count-1,P.width,4)===Pt?At.count=Math.max(At.count,Xt.start+Xt.count-At.start):(++Lt,rt[Lt]=Xt)}rt.length=Lt+1;let yt=a.getParameter(a.UNPACK_ROW_LENGTH),Ut=a.getParameter(a.UNPACK_SKIP_PIXELS),Nt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,P.width);for(let mt=0,At=rt.length;mt<At;mt++){let Xt=rt[mt],Gt=Math.floor(Xt.start/4),Pt=Math.ceil(Xt.count/4),de=Gt%P.width,Y=Math.floor(Gt/P.width),Mt=Pt,Rt=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,de),a.pixelStorei(a.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(a.TEXTURE_2D,0,de,Y,Mt,Rt,Z,nt,P.data)}B.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,yt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ut),a.pixelStorei(a.UNPACK_SKIP_ROWS,Nt)}}function V(B,P,Z){let nt=a.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(nt=a.TEXTURE_2D_ARRAY),P.isData3DTexture&&(nt=a.TEXTURE_3D);let ut=lt(B,P),rt=P.source;e.bindTexture(nt,B.__webglTexture,a.TEXTURE0+Z);let Lt=i.get(rt);if(rt.version!==Lt.__version||ut===!0){e.activeTexture(a.TEXTURE0+Z);let yt=ve.getPrimaries(ve.workingColorSpace),Ut=P.colorSpace===Sn?null:ve.getPrimaries(P.colorSpace),Nt=P.colorSpace===Sn||yt===Ut?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,P.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,P.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let mt=m(P.image,!1,n.maxTextureSize);mt=ue(P,mt);let At=s.convert(P.format,P.colorSpace),Xt=s.convert(P.type),Gt=M(P.internalFormat,At,Xt,P.colorSpace,P.isVideoTexture);it(nt,P);let Pt,de=P.mipmaps,Y=P.isVideoTexture!==!0,Mt=Lt.__version===void 0||ut===!0,Rt=rt.dataReady,kt=_(P,mt);if(P.isDepthTexture)Gt=y(P.format===or,P.type),Mt&&(Y?e.texStorage2D(a.TEXTURE_2D,1,Gt,mt.width,mt.height):e.texImage2D(a.TEXTURE_2D,0,Gt,mt.width,mt.height,0,At,Xt,null));else if(P.isDataTexture)if(de.length>0){Y&&Mt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,de[0].width,de[0].height);for(let xt=0,dt=de.length;xt<dt;xt++)Pt=de[xt],Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,At,Xt,Pt.data):e.texImage2D(a.TEXTURE_2D,xt,Gt,Pt.width,Pt.height,0,At,Xt,Pt.data);P.generateMipmaps=!1}else Y?(Mt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,mt.width,mt.height),Rt&&X(P,mt,At,Xt)):e.texImage2D(a.TEXTURE_2D,0,Gt,mt.width,mt.height,0,At,Xt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Y&&Mt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,kt,Gt,de[0].width,de[0].height,mt.depth);for(let xt=0,dt=de.length;xt<dt;xt++)if(Pt=de[xt],P.format!==Ke)if(At!==null)if(Y){if(Rt)if(P.layerUpdates.size>0){let Ht=cc(Pt.width,Pt.height,P.format,P.type);for(let re of P.layerUpdates){let Ie=Pt.data.subarray(re*Ht/Pt.data.BYTES_PER_ELEMENT,(re+1)*Ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,xt,0,0,re,Pt.width,Pt.height,1,At,Ie)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,mt.depth,At,Pt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,xt,Gt,Pt.width,Pt.height,mt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Rt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,mt.depth,At,Xt,Pt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,xt,Gt,Pt.width,Pt.height,mt.depth,0,At,Xt,Pt.data)}else{Y&&Mt&&e.texStorage2D(a.TEXTURE_2D,kt,Gt,de[0].width,de[0].height);for(let xt=0,dt=de.length;xt<dt;xt++)Pt=de[xt],P.format!==Ke?At!==null?Y?Rt&&e.compressedTexSubImage2D(a.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,At,Pt.data):e.compressedTexImage2D(a.TEXTURE_2D,xt,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,At,Xt,Pt.data):e.texImage2D(a.TEXTURE_2D,xt,Gt,Pt.width,Pt.height,0,At,Xt,Pt.data)}else if(P.isDataArrayTexture)if(Y){if(Mt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,kt,Gt,mt.width,mt.height,mt.depth),Rt)if(P.layerUpdates.size>0){let xt=cc(mt.width,mt.height,P.format,P.type);for(let dt of P.layerUpdates){let Ht=mt.data.subarray(dt*xt/mt.data.BYTES_PER_ELEMENT,(dt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,dt,mt.width,mt.height,1,At,Xt,Ht)}P.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Xt,mt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Gt,mt.width,mt.height,mt.depth,0,At,Xt,mt.data);else if(P.isData3DTexture)Y?(Mt&&e.texStorage3D(a.TEXTURE_3D,kt,Gt,mt.width,mt.height,mt.depth),Rt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Xt,mt.data)):e.texImage3D(a.TEXTURE_3D,0,Gt,mt.width,mt.height,mt.depth,0,At,Xt,mt.data);else if(P.isFramebufferTexture){if(Mt)if(Y)e.texStorage2D(a.TEXTURE_2D,kt,Gt,mt.width,mt.height);else{let xt=mt.width,dt=mt.height;for(let Ht=0;Ht<kt;Ht++)e.texImage2D(a.TEXTURE_2D,Ht,Gt,xt,dt,0,At,Xt,null),xt>>=1,dt>>=1}}else if(de.length>0){if(Y&&Mt){let xt=jt(de[0]);e.texStorage2D(a.TEXTURE_2D,kt,Gt,xt.width,xt.height)}for(let xt=0,dt=de.length;xt<dt;xt++)Pt=de[xt],Y?Rt&&e.texSubImage2D(a.TEXTURE_2D,xt,0,0,At,Xt,Pt):e.texImage2D(a.TEXTURE_2D,xt,Gt,At,Xt,Pt);P.generateMipmaps=!1}else if(Y){if(Mt){let xt=jt(mt);e.texStorage2D(a.TEXTURE_2D,kt,Gt,xt.width,xt.height)}Rt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,At,Xt,mt)}else e.texImage2D(a.TEXTURE_2D,0,Gt,At,Xt,mt);g(P)&&p(nt),Lt.__version=rt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function $(B,P,Z){if(P.image.length!==6)return;let nt=lt(B,P),ut=P.source;e.bindTexture(a.TEXTURE_CUBE_MAP,B.__webglTexture,a.TEXTURE0+Z);let rt=i.get(ut);if(ut.version!==rt.__version||nt===!0){e.activeTexture(a.TEXTURE0+Z);let Lt=ve.getPrimaries(ve.workingColorSpace),yt=P.colorSpace===Sn?null:ve.getPrimaries(P.colorSpace),Ut=P.colorSpace===Sn||Lt===yt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,P.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,P.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Nt=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,At=[];for(let dt=0;dt<6;dt++)!Nt&&!mt?At[dt]=m(P.image[dt],!0,n.maxCubemapSize):At[dt]=mt?P.image[dt].image:P.image[dt],At[dt]=ue(P,At[dt]);let Xt=At[0],Gt=s.convert(P.format,P.colorSpace),Pt=s.convert(P.type),de=M(P.internalFormat,Gt,Pt,P.colorSpace),Y=P.isVideoTexture!==!0,Mt=rt.__version===void 0||nt===!0,Rt=ut.dataReady,kt=_(P,Xt);it(a.TEXTURE_CUBE_MAP,P);let xt;if(Nt){Y&&Mt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,de,Xt.width,Xt.height);for(let dt=0;dt<6;dt++){xt=At[dt].mipmaps;for(let Ht=0;Ht<xt.length;Ht++){let re=xt[Ht];P.format!==Ke?Gt!==null?Y?Rt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,re.width,re.height,Gt,re.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,de,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,re.width,re.height,Gt,Pt,re.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,de,re.width,re.height,0,Gt,Pt,re.data)}}}else{if(xt=P.mipmaps,Y&&Mt){xt.length>0&&kt++;let dt=jt(At[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,de,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(mt){Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,At[dt].width,At[dt].height,Gt,Pt,At[dt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,de,At[dt].width,At[dt].height,0,Gt,Pt,At[dt].data);for(let Ht=0;Ht<xt.length;Ht++){let Ie=xt[Ht].image[dt].image;Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Ie.width,Ie.height,Gt,Pt,Ie.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,de,Ie.width,Ie.height,0,Gt,Pt,Ie.data)}}else{Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Gt,Pt,At[dt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,de,Gt,Pt,At[dt]);for(let Ht=0;Ht<xt.length;Ht++){let re=xt[Ht];Y?Rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Gt,Pt,re.image[dt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,de,Gt,Pt,re.image[dt])}}}g(P)&&p(a.TEXTURE_CUBE_MAP),rt.__version=ut.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function tt(B,P,Z,nt,ut,rt){let Lt=s.convert(Z.format,Z.colorSpace),yt=s.convert(Z.type),Ut=M(Z.internalFormat,Lt,yt,Z.colorSpace),Nt=i.get(P),mt=i.get(Z);if(mt.__renderTarget=P,!Nt.__hasExternalTextures){let At=Math.max(1,P.width>>rt),Xt=Math.max(1,P.height>>rt);ut===a.TEXTURE_3D||ut===a.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Ut,At,Xt,P.depth,0,Lt,yt,null):e.texImage2D(ut,rt,Ut,At,Xt,0,Lt,yt,null)}e.bindFramebuffer(a.FRAMEBUFFER,B),Tt(P)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,nt,ut,mt.__webglTexture,0,ie(P)):(ut===a.TEXTURE_2D||ut>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,nt,ut,mt.__webglTexture,rt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function st(B,P,Z){if(a.bindRenderbuffer(a.RENDERBUFFER,B),P.depthBuffer){let nt=P.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,rt=y(P.stencilBuffer,ut),Lt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,yt=ie(P);Tt(P)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,yt,rt,P.width,P.height):Z?a.renderbufferStorageMultisample(a.RENDERBUFFER,yt,rt,P.width,P.height):a.renderbufferStorage(a.RENDERBUFFER,rt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Lt,a.RENDERBUFFER,B)}else{let nt=P.textures;for(let ut=0;ut<nt.length;ut++){let rt=nt[ut],Lt=s.convert(rt.format,rt.colorSpace),yt=s.convert(rt.type),Ut=M(rt.internalFormat,Lt,yt,rt.colorSpace),Nt=ie(P);Z&&Tt(P)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Nt,Ut,P.width,P.height):Tt(P)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Nt,Ut,P.width,P.height):a.renderbufferStorage(a.RENDERBUFFER,Ut,P.width,P.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function j(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(P.depthTexture);nt.__renderTarget=P,(!nt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),T(P.depthTexture,0);let ut=nt.__webglTexture,rt=ie(P);if(P.depthTexture.format===$s)Tt(P)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ut,0,rt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ut,0);else if(P.depthTexture.format===or)Tt(P)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ut,0,rt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function at(B){let P=i.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let nt=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),nt){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=nt}if(B.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let nt=B.texture.mipmaps;nt&&nt.length>0?j(P.__webglFramebuffer[0],B):j(P.__webglFramebuffer,B)}else if(Z){P.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(a.FRAMEBUFFER,P.__webglFramebuffer[nt]),P.__webglDepthbuffer[nt]===void 0)P.__webglDepthbuffer[nt]=a.createRenderbuffer(),st(P.__webglDepthbuffer[nt],B,!1);else{let ut=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=P.__webglDepthbuffer[nt];a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,ut,a.RENDERBUFFER,rt)}}else{let nt=B.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(a.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=a.createRenderbuffer(),st(P.__webglDepthbuffer,B,!1);else{let ut=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=P.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,ut,a.RENDERBUFFER,rt)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function pt(B,P,Z){let nt=i.get(B);P!==void 0&&tt(nt.__webglFramebuffer,B,B.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),Z!==void 0&&at(B)}function N(B){let P=B.texture,Z=i.get(B),nt=i.get(P);B.addEventListener("dispose",R);let ut=B.textures,rt=B.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(nt.__webglTexture===void 0&&(nt.__webglTexture=a.createTexture()),nt.__version=P.version,r.memory.textures++),rt){Z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[yt]=[];for(let Ut=0;Ut<P.mipmaps.length;Ut++)Z.__webglFramebuffer[yt][Ut]=a.createFramebuffer()}else Z.__webglFramebuffer[yt]=a.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let yt=0;yt<P.mipmaps.length;yt++)Z.__webglFramebuffer[yt]=a.createFramebuffer()}else Z.__webglFramebuffer=a.createFramebuffer();if(Lt)for(let yt=0,Ut=ut.length;yt<Ut;yt++){let Nt=i.get(ut[yt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=a.createTexture(),r.memory.textures++)}if(B.samples>0&&Tt(B)===!1){Z.__webglMultisampledFramebuffer=a.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let yt=0;yt<ut.length;yt++){let Ut=ut[yt];Z.__webglColorRenderbuffer[yt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,Z.__webglColorRenderbuffer[yt]);let Nt=s.convert(Ut.format,Ut.colorSpace),mt=s.convert(Ut.type),At=M(Ut.internalFormat,Nt,mt,Ut.colorSpace,B.isXRRenderTarget===!0),Xt=ie(B);a.renderbufferStorageMultisample(a.RENDERBUFFER,Xt,At,B.width,B.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+yt,a.RENDERBUFFER,Z.__webglColorRenderbuffer[yt])}a.bindRenderbuffer(a.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=a.createRenderbuffer(),st(Z.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(rt){e.bindTexture(a.TEXTURE_CUBE_MAP,nt.__webglTexture),it(a.TEXTURE_CUBE_MAP,P);for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)tt(Z.__webglFramebuffer[yt][Ut],B,P,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ut);else tt(Z.__webglFramebuffer[yt],B,P,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(P)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let yt=0,Ut=ut.length;yt<Ut;yt++){let Nt=ut[yt],mt=i.get(Nt),At=a.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(At=B.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(At,mt.__webglTexture),it(At,Nt),tt(Z.__webglFramebuffer,B,Nt,a.COLOR_ATTACHMENT0+yt,At,0),g(Nt)&&p(At)}e.unbindTexture()}else{let yt=a.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),it(yt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)tt(Z.__webglFramebuffer[Ut],B,P,a.COLOR_ATTACHMENT0,yt,Ut);else tt(Z.__webglFramebuffer,B,P,a.COLOR_ATTACHMENT0,yt,0);g(P)&&p(yt),e.unbindTexture()}B.depthBuffer&&at(B)}function wt(B){let P=B.textures;for(let Z=0,nt=P.length;Z<nt;Z++){let ut=P[Z];if(g(ut)){let rt=v(B),Lt=i.get(ut).__webglTexture;e.bindTexture(rt,Lt),p(rt),e.unbindTexture()}}}let bt=[],Et=[];function gt(B){if(B.samples>0){if(Tt(B)===!1){let P=B.textures,Z=B.width,nt=B.height,ut=a.COLOR_BUFFER_BIT,rt=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Lt=i.get(B),yt=P.length>1;if(yt)for(let Nt=0;Nt<P.length;Nt++)e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Ut=B.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<P.length;Nt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ut|=a.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ut|=a.STENCIL_BUFFER_BIT)),yt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let mt=i.get(P[Nt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,mt,0)}a.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,ut,a.NEAREST),h===!0&&(bt.length=0,Et.length=0,bt.push(a.COLOR_ATTACHMENT0+Nt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(bt.push(rt),Et.push(rt),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Et)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),yt)for(let Nt=0;Nt<P.length;Nt++){e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let mt=i.get(P[Nt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Nt,a.TEXTURE_2D,mt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&h){let P=B.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[P])}}}function ie(B){return Math.min(n.maxSamples,B.samples)}function Tt(B){let P=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Vt(B){let P=r.render.frame;c.get(B)!==P&&(c.set(B,P),B.update())}function ue(B,P){let Z=B.colorSpace,nt=B.format,ut=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==ls&&Z!==Sn&&(ve.getTransfer(Z)===we?(nt!==Ke||ut!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),P}function jt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=E,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=pt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Tt}function x1(a,t){function e(i,n=Sn){let s,r=ve.getTransfer(n);if(i===tn)return a.UNSIGNED_BYTE;if(i===zo)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Ql)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===tc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kl)return a.BYTE;if(i===Jl)return a.SHORT;if(i===rr)return a.UNSIGNED_SHORT;if(i===Po)return a.INT;if(i===Xn)return a.UNSIGNED_INT;if(i===Vi)return a.FLOAT;if(i===cn)return a.HALF_FLOAT;if(i===ec)return a.ALPHA;if(i===ic)return a.RGB;if(i===Ke)return a.RGBA;if(i===$s)return a.DEPTH_COMPONENT;if(i===or)return a.DEPTH_STENCIL;if(i===Lo)return a.RED;if(i===Uo)return a.RED_INTEGER;if(i===nc)return a.RG;if(i===Fo)return a.RG_INTEGER;if(i===No)return a.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===ha)if(r===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Bo||i===Oo||i===Ho)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Go||i===Wo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vo||i===Go)return r===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qo||i===Xo||i===Yo||i===jo||i===$o||i===Zo||i===Ko||i===Jo||i===Qo||i===th||i===eh||i===ih||i===nh||i===sh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$o)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qo)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return r===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rh||i===ah||i===oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===rh)return r===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hh||i===lh||i===ch||i===uh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===hh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:v1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends _n{constructor(t,e){super();let i=this,n=null,s=1,r=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,f=null,x=null,m=typeof XRWebGLBinding<"u",g=new bc,p={},v=e.getContextAttributes(),M=null,y=null,_=[],S=[],R=new ne,C=null,w=new mi;w.viewport=new xe;let b=new mi;b.viewport=new xe;let A=[w,b],E=new xo,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=_[V];return $===void 0&&($=new er,_[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=_[V];return $===void 0&&($=new er,_[V]=$),$.getGripSpace()},this.getHand=function(V){let $=_[V];return $===void 0&&($=new er,_[V]=$),$.getHandSpace()};function T(V){let $=S.indexOf(V.inputSource);if($===-1)return;let tt=_[$];tt!==void 0&&(tt.update(V.inputSource,V.frame,l||r),tt.dispatchEvent({type:V.type,data:V.inputSource}))}function I(){n.removeEventListener("select",T),n.removeEventListener("selectstart",T),n.removeEventListener("selectend",T),n.removeEventListener("squeeze",T),n.removeEventListener("squeezestart",T),n.removeEventListener("squeezeend",T),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",L);for(let V=0;V<_.length;V++){let $=S[V];$!==null&&(S[V]=null,_[V].disconnect($))}D=null,z=null,g.reset();for(let V in p)delete p[V];t.setRenderTarget(M),f=null,d=null,u=null,n=null,y=null,X.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",T),n.addEventListener("selectstart",T),n.addEventListener("selectend",T),n.addEventListener("squeeze",T),n.addEventListener("squeezestart",T),n.addEventListener("squeezeend",T),n.addEventListener("end",I),n.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,st=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?or:$s,st=v.stencil?ar:Xn);let at={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(at),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new an(d.textureWidth,d.textureHeight,{format:Ke,type:tn,depthTexture:new Xr(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new an(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,r=await n.requestReferenceSpace(o),X.setContext(n),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(V){for(let $=0;$<V.removed.length;$++){let tt=V.removed[$],st=S.indexOf(tt);st>=0&&(S[st]=null,_[st].disconnect(tt))}for(let $=0;$<V.added.length;$++){let tt=V.added[$],st=S.indexOf(tt);if(st===-1){for(let at=0;at<_.length;at++)if(at>=S.length){S.push(tt),st=at;break}else if(S[at]===null){S[at]=tt,st=at;break}if(st===-1)break}let j=_[st];j&&j.connect(tt)}}let U=new G,O=new G;function W(V,$,tt){U.setFromMatrixPosition($.matrixWorld),O.setFromMatrixPosition(tt.matrixWorld);let st=U.distanceTo(O),j=$.projectionMatrix.elements,at=tt.projectionMatrix.elements,pt=j[14]/(j[10]-1),N=j[14]/(j[10]+1),wt=(j[9]+1)/j[5],bt=(j[9]-1)/j[5],Et=(j[8]-1)/j[0],gt=(at[8]+1)/at[0],ie=pt*Et,Tt=pt*gt,Vt=st/(-Et+gt),ue=Vt*-Et;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ue),V.translateZ(Vt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),j[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let jt=pt+Vt,B=N+Vt,P=ie-ue,Z=Tt+(st-ue),nt=wt*N/B*jt,ut=bt*N/B*jt;V.projectionMatrix.makePerspective(P,Z,nt,ut,jt,B),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function J(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let $=V.near,tt=V.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),E.near=b.near=w.near=$,E.far=b.far=w.far=tt,(D!==E.near||z!==E.far)&&(n.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,z=E.far),E.layers.mask=V.layers.mask|6,w.layers.mask=E.layers.mask&3,b.layers.mask=E.layers.mask&5;let st=V.parent,j=E.cameras;J(E,st);for(let at=0;at<j.length;at++)J(j[at],st);j.length===2?W(E,w,b):E.projectionMatrix.copy(w.projectionMatrix),it(V,E,st)};function it(V,$,tt){tt===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(tt.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Qa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(V){h=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(V){return p[V]};let lt=null;function H(V,$){if(c=$.getViewerPose(l||r),x=$,c!==null){let tt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let st=!1;tt.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let N=0;N<tt.length;N++){let wt=tt[N],bt=null;if(f!==null)bt=f.getViewport(wt);else{let gt=u.getViewSubImage(d,wt);bt=gt.viewport,N===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let Et=A[N];Et===void 0&&(Et=new mi,Et.layers.enable(N),Et.viewport=new xe,A[N]=Et),Et.matrix.fromArray(wt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(wt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(bt.x,bt.y,bt.width,bt.height),N===0&&(E.matrix.copy(Et.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(Et)}let j=n.enabledFeatures;if(j&&j.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let N=u.getDepthInformation(tt[0]);N&&N.isValid&&N.texture&&g.init(N,n.renderState)}if(j&&j.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<tt.length;N++){let wt=tt[N].camera;if(wt){let bt=p[wt];bt||(bt=new Yr,p[wt]=bt);let Et=u.getCameraImage(wt);bt.sourceTexture=Et}}}}for(let tt=0;tt<_.length;tt++){let st=S[tt],j=_[tt];st!==null&&j!==void 0&&j.update(st,$,l||r)}lt&&lt(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),x=null}let X=new tf;X.setAnimationLoop(H),this.setAnimationLoop=function(V){lt=V},this.dispose=function(){}}},Ms=new Ii,M1=new Wt;function _1(a,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,oc(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),c(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),m(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?h(g,p,v,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ui&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ui&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,Ms.copy(y),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(Ms)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ui&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function w1(a,t,e,i){let n={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function l(v,M){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(v,_);let S=t.render.frame;s[v.id]!==S&&(d(v),s[v.id]=S)}function c(v){let M=u();v.__bindingPointIndex=M;let y=a.createBuffer(),_=v.__size,S=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,_,S),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=n[v.id],y=v.uniforms,_=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let S=0,R=y.length;S<R;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,b=C.length;w<b;w++){let A=C[w];if(f(A,S,w,_)===!0){let E=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],z=0;for(let T=0;T<D.length;T++){let I=D[T],L=m(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,a.bufferSubData(a.UNIFORM_BUFFER,E+z,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,z),z+=L.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,E,A.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(v,M,y,_){let S=v.value,R=M+"_"+y;if(_[R]===void 0)return typeof S=="number"||typeof S=="boolean"?_[R]=S:_[R]=S.clone(),!0;{let C=_[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return _[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(v){let M=v.uniforms,y=0,_=16;for(let R=0,C=M.length;R<C;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,A=w.length;b<A;b++){let E=w[b],D=Array.isArray(E.value)?E.value:[E.value];for(let z=0,T=D.length;z<T;z++){let I=D[z],L=m(I),U=y%_,O=U%L.boundary,W=U+O;y+=O,W!==0&&_-W<L.storage&&(y+=_-W),E.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=L.storage}}}let S=y%_;return S>0&&(y+=_-S),v.__size=y,v.__cache={},this}function m(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(let v in n)a.deleteBuffer(n[v]);r=[],n={},s={}}return{bind:h,update:l,dispose:p}}var gh=class{constructor(t={}){let{canvas:e=Td(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let x=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=He;let S=0,R=0,C=null,w=-1,b=null,A=new xe,E=new xe,D=null,z=new $t(0),T=0,I=e.width,L=e.height,U=1,O=null,W=null,J=new xe(0,0,I,L),it=new xe(0,0,I,L),lt=!1,H=new Hn,X=!1,V=!1,$=new Wt,tt=new G,st=new xe,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function pt(){return C===null?U:1}let N=i;function wt(F,K){return e.getContext(F,K)}try{let F={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let K="webgl2";if(N=wt(K,F),N===null)throw wt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let bt,Et,gt,ie,Tt,Vt,ue,jt,B,P,Z,nt,ut,rt,Lt,yt,Ut,Nt,mt,At,Xt,Gt,Pt,de;function Y(){bt=new Og(N),bt.init(),Gt=new x1(N,bt),Et=new Dg(N,bt,t,Gt),gt=new m1(N,bt),Et.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),ie=new Gg(N),Tt=new i1,Vt=new g1(N,bt,gt,Tt,Et,Gt,ie),ue=new Ug(y),jt=new Bg(y),B=new $p(N),Pt=new Pg(N,B),P=new Hg(N,B,ie,Pt),Z=new qg(N,P,B,ie),mt=new Wg(N,Et,Vt),yt=new Lg(Tt),nt=new e1(y,ue,jt,bt,Et,Pt,yt),ut=new _1(y,Tt),rt=new s1,Lt=new c1(bt),Nt=new Ig(y,ue,jt,gt,Z,f,h),Ut=new f1(y,Z,Et),de=new w1(N,ie,Et,gt),At=new zg(N,bt,ie),Xt=new Vg(N,bt,ie),ie.programs=nt.programs,y.capabilities=Et,y.extensions=bt,y.properties=Tt,y.renderLists=rt,y.shadowMap=Ut,y.state=gt,y.info=ie}Y();let Mt=new Sc(y,N);this.xr=Mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=bt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=bt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(I,L,!1))},this.getSize=function(F){return F.set(I,L)},this.setSize=function(F,K,ot=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=F,L=K,e.width=Math.floor(F*U),e.height=Math.floor(K*U),ot===!0&&(e.style.width=F+"px",e.style.height=K+"px"),this.setViewport(0,0,F,K)},this.getDrawingBufferSize=function(F){return F.set(I*U,L*U).floor()},this.setDrawingBufferSize=function(F,K,ot){I=F,L=K,U=ot,e.width=Math.floor(F*ot),e.height=Math.floor(K*ot),this.setViewport(0,0,F,K)},this.getCurrentViewport=function(F){return F.copy(A)},this.getViewport=function(F){return F.copy(J)},this.setViewport=function(F,K,ot,ht){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,K,ot,ht),gt.viewport(A.copy(J).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(it)},this.setScissor=function(F,K,ot,ht){F.isVector4?it.set(F.x,F.y,F.z,F.w):it.set(F,K,ot,ht),gt.scissor(E.copy(it).multiplyScalar(U).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(F){gt.setScissorTest(lt=F)},this.setOpaqueSort=function(F){O=F},this.setTransparentSort=function(F){W=F},this.getClearColor=function(F){return F.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(F=!0,K=!0,ot=!0){let ht=0;if(F){let Q=!1;if(C!==null){let vt=C.texture.format;Q=vt===No||vt===Fo||vt===Uo}if(Q){let vt=C.texture.type,Dt=vt===tn||vt===Xn||vt===rr||vt===ar||vt===zo||vt===Do,Ot=Nt.getClearColor(),Ft=Nt.getClearAlpha(),Kt=Ot.r,Qt=Ot.g,Yt=Ot.b;Dt?(x[0]=Kt,x[1]=Qt,x[2]=Yt,x[3]=Ft,N.clearBufferuiv(N.COLOR,0,x)):(m[0]=Kt,m[1]=Qt,m[2]=Yt,m[3]=Ft,N.clearBufferiv(N.COLOR,0,m))}else ht|=N.COLOR_BUFFER_BIT}K&&(ht|=N.DEPTH_BUFFER_BIT),ot&&(ht|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Nt.dispose(),rt.dispose(),Lt.dispose(),Tt.dispose(),ue.dispose(),jt.dispose(),Z.dispose(),Pt.dispose(),de.dispose(),nt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",sn),Mt.removeEventListener("sessionend",ou),ts.stop()};function Rt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=ie.autoReset,K=Ut.enabled,ot=Ut.autoUpdate,ht=Ut.needsUpdate,Q=Ut.type;Y(),ie.autoReset=F,Ut.enabled=K,Ut.autoUpdate=ot,Ut.needsUpdate=ht,Ut.type=Q}function xt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function dt(F){let K=F.target;K.removeEventListener("dispose",dt),Ht(K)}function Ht(F){re(F),Tt.remove(F)}function re(F){let K=Tt.get(F).programs;K!==void 0&&(K.forEach(function(ot){nt.releaseProgram(ot)}),F.isShaderMaterial&&nt.releaseShaderCache(F))}this.renderBufferDirect=function(F,K,ot,ht,Q,vt){K===null&&(K=j);let Dt=Q.isMesh&&Q.matrixWorld.determinant()<0,Ot=Kf(F,K,ot,ht,Q);gt.setMaterial(ht,Dt);let Ft=ot.index,Kt=1;if(ht.wireframe===!0){if(Ft=P.getWireframeAttribute(ot),Ft===void 0)return;Kt=2}let Qt=ot.drawRange,Yt=ot.attributes.position,pe=Qt.start*Kt,Se=(Qt.start+Qt.count)*Kt;vt!==null&&(pe=Math.max(pe,vt.start*Kt),Se=Math.min(Se,(vt.start+vt.count)*Kt)),Ft!==null?(pe=Math.max(pe,0),Se=Math.min(Se,Ft.count)):Yt!=null&&(pe=Math.max(pe,0),Se=Math.min(Se,Yt.count));let Oe=Se-pe;if(Oe<0||Oe===1/0)return;Pt.setup(Q,ht,Ot,ot,Ft);let ze,Te=At;if(Ft!==null&&(ze=B.get(Ft),Te=Xt,Te.setIndex(ze)),Q.isMesh)ht.wireframe===!0?(gt.setLineWidth(ht.wireframeLinewidth*pt()),Te.setMode(N.LINES)):Te.setMode(N.TRIANGLES);else if(Q.isLine){let Zt=ht.linewidth;Zt===void 0&&(Zt=1),gt.setLineWidth(Zt*pt()),Q.isLineSegments?Te.setMode(N.LINES):Q.isLineLoop?Te.setMode(N.LINE_LOOP):Te.setMode(N.LINE_STRIP)}else Q.isPoints?Te.setMode(N.POINTS):Q.isSprite&&Te.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))Te.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Zt=Q._multiDrawStarts,Ne=Q._multiDrawCounts,ye=Q._multiDrawCount,zi=Ft?B.get(Ft).bytesPerElement:1,zs=Tt.get(ht).currentProgram.getUniforms();for(let Di=0;Di<ye;Di++)zs.setValue(N,"_gl_DrawID",Di),Te.render(Zt[Di]/zi,Ne[Di])}else if(Q.isInstancedMesh)Te.renderInstances(pe,Oe,Q.count);else if(ot.isInstancedBufferGeometry){let Zt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ne=Math.min(ot.instanceCount,Zt);Te.renderInstances(pe,Oe,Ne)}else Te.render(pe,Oe)};function Ie(F,K,ot){F.transparent===!0&&F.side===fe&&F.forceSinglePass===!1?(F.side=ui,F.needsUpdate=!0,Sa(F,K,ot),F.side=Mn,F.needsUpdate=!0,Sa(F,K,ot),F.side=fe):Sa(F,K,ot)}this.compile=function(F,K,ot=null){ot===null&&(ot=F),p=Lt.get(ot),p.init(K),M.push(p),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),F!==ot&&F.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let ht=new Set;return F.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let vt=Q.material;if(vt)if(Array.isArray(vt))for(let Dt=0;Dt<vt.length;Dt++){let Ot=vt[Dt];Ie(Ot,ot,Q),ht.add(Ot)}else Ie(vt,ot,Q),ht.add(vt)}),p=M.pop(),ht},this.compileAsync=function(F,K,ot=null){let ht=this.compile(F,K,ot);return new Promise(Q=>{function vt(){if(ht.forEach(function(Dt){Tt.get(Dt).currentProgram.isReady()&&ht.delete(Dt)}),ht.size===0){Q(F);return}setTimeout(vt,10)}bt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let _e=null;function dn(F){_e&&_e(F)}function sn(){ts.stop()}function ou(){ts.start()}let ts=new tf;ts.setAnimationLoop(dn),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(F){_e=F,Mt.setAnimationLoop(F),F===null?ts.stop():ts.start()},Mt.addEventListener("sessionstart",sn),Mt.addEventListener("sessionend",ou),this.render=function(F,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(K),K=Mt.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,K,C),p=Lt.get(F,M.length),p.init(K),M.push(p),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H.setFromProjectionMatrix($,$i,K.reversedDepth),V=this.localClippingEnabled,X=yt.init(this.clippingPlanes,V),g=rt.get(F,v.length),g.init(),v.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&ll(vt,K,-1/0,y.sortObjects)}ll(F,K,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(O,W),at=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,at&&Nt.addToRenderList(g,F),this.info.render.frame++,X===!0&&yt.beginShadows();let ot=p.state.shadowsArray;Ut.render(ot,F,K),X===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=g.opaque,Q=g.transmissive;if(p.setupLights(),K.isArrayCamera){let vt=K.cameras;if(Q.length>0)for(let Dt=0,Ot=vt.length;Dt<Ot;Dt++){let Ft=vt[Dt];lu(ht,Q,F,Ft)}at&&Nt.render(F);for(let Dt=0,Ot=vt.length;Dt<Ot;Dt++){let Ft=vt[Dt];hu(g,F,Ft,Ft.viewport)}}else Q.length>0&&lu(ht,Q,F,K),at&&Nt.render(F),hu(g,F,K);C!==null&&R===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),F.isScene===!0&&F.onAfterRender(y,F,K),Pt.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],X===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ll(F,K,ot,ht){if(F.visible===!1)return;if(F.layers.test(K.layers)){if(F.isGroup)ot=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(K);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||H.intersectsSprite(F)){ht&&st.setFromMatrixPosition(F.matrixWorld).applyMatrix4($);let Dt=Z.update(F),Ot=F.material;Ot.visible&&g.push(F,Dt,Ot,ot,st.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||H.intersectsObject(F))){let Dt=Z.update(F),Ot=F.material;if(ht&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),st.copy(F.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),st.copy(Dt.boundingSphere.center)),st.applyMatrix4(F.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){let Ft=Dt.groups;for(let Kt=0,Qt=Ft.length;Kt<Qt;Kt++){let Yt=Ft[Kt],pe=Ot[Yt.materialIndex];pe&&pe.visible&&g.push(F,Dt,pe,ot,st.z,Yt)}}else Ot.visible&&g.push(F,Dt,Ot,ot,st.z,null)}}let vt=F.children;for(let Dt=0,Ot=vt.length;Dt<Ot;Dt++)ll(vt[Dt],K,ot,ht)}function hu(F,K,ot,ht){let Q=F.opaque,vt=F.transmissive,Dt=F.transparent;p.setupLightsView(ot),X===!0&&yt.setGlobalState(y.clippingPlanes,ot),ht&&gt.viewport(A.copy(ht)),Q.length>0&&ba(Q,K,ot),vt.length>0&&ba(vt,K,ot),Dt.length>0&&ba(Dt,K,ot),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function lu(F,K,ot,ht){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new an(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?cn:tn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let vt=p.state.transmissionRenderTarget[ht.id],Dt=ht.viewport||A;vt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Ot=y.getRenderTarget(),Ft=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(z),T=y.getClearAlpha(),T<1&&y.setClearColor(16777215,.5),y.clear(),at&&Nt.render(ot);let Qt=y.toneMapping;y.toneMapping=bn;let Yt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),X===!0&&yt.setGlobalState(y.clippingPlanes,ht),ba(F,ot,ht),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Se=0,Oe=K.length;Se<Oe;Se++){let ze=K[Se],Te=ze.object,Zt=ze.geometry,Ne=ze.material,ye=ze.group;if(Ne.side===fe&&Te.layers.test(ht.layers)){let zi=Ne.side;Ne.side=ui,Ne.needsUpdate=!0,cu(Te,ot,ht,Zt,Ne,ye),Ne.side=zi,Ne.needsUpdate=!0,pe=!0}}pe===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}y.setRenderTarget(Ot,Ft,Kt),y.setClearColor(z,T),Yt!==void 0&&(ht.viewport=Yt),y.toneMapping=Qt}function ba(F,K,ot){let ht=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,vt=F.length;Q<vt;Q++){let Dt=F[Q],Ot=Dt.object,Ft=Dt.geometry,Kt=Dt.group,Qt=Dt.material;Qt.allowOverride===!0&&ht!==null&&(Qt=ht),Ot.layers.test(ot.layers)&&cu(Ot,K,ot,Ft,Qt,Kt)}}function cu(F,K,ot,ht,Q,vt){F.onBeforeRender(y,K,ot,ht,Q,vt),F.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Q.onBeforeRender(y,K,ot,ht,F,vt),Q.transparent===!0&&Q.side===fe&&Q.forceSinglePass===!1?(Q.side=ui,Q.needsUpdate=!0,y.renderBufferDirect(ot,K,ht,Q,F,vt),Q.side=Mn,Q.needsUpdate=!0,y.renderBufferDirect(ot,K,ht,Q,F,vt),Q.side=fe):y.renderBufferDirect(ot,K,ht,Q,F,vt),F.onAfterRender(y,K,ot,ht,Q,vt)}function Sa(F,K,ot){K.isScene!==!0&&(K=j);let ht=Tt.get(F),Q=p.state.lights,vt=p.state.shadowsArray,Dt=Q.state.version,Ot=nt.getParameters(F,Q.state,vt,K,ot),Ft=nt.getProgramCacheKey(Ot),Kt=ht.programs;ht.environment=F.isMeshStandardMaterial?K.environment:null,ht.fog=K.fog,ht.envMap=(F.isMeshStandardMaterial?jt:ue).get(F.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&F.envMap===null?K.environmentRotation:F.envMapRotation,Kt===void 0&&(F.addEventListener("dispose",dt),Kt=new Map,ht.programs=Kt);let Qt=Kt.get(Ft);if(Qt!==void 0){if(ht.currentProgram===Qt&&ht.lightsStateVersion===Dt)return du(F,Ot),Qt}else Ot.uniforms=nt.getUniforms(F),F.onBeforeCompile(Ot,y),Qt=nt.acquireProgram(Ot,Ft),Kt.set(Ft,Qt),ht.uniforms=Ot.uniforms;let Yt=ht.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Yt.clippingPlanes=yt.uniform),du(F,Ot),ht.needsLights=Qf(F),ht.lightsStateVersion=Dt,ht.needsLights&&(Yt.ambientLightColor.value=Q.state.ambient,Yt.lightProbe.value=Q.state.probe,Yt.directionalLights.value=Q.state.directional,Yt.directionalLightShadows.value=Q.state.directionalShadow,Yt.spotLights.value=Q.state.spot,Yt.spotLightShadows.value=Q.state.spotShadow,Yt.rectAreaLights.value=Q.state.rectArea,Yt.ltc_1.value=Q.state.rectAreaLTC1,Yt.ltc_2.value=Q.state.rectAreaLTC2,Yt.pointLights.value=Q.state.point,Yt.pointLightShadows.value=Q.state.pointShadow,Yt.hemisphereLights.value=Q.state.hemi,Yt.directionalShadowMap.value=Q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Yt.spotShadowMap.value=Q.state.spotShadowMap,Yt.spotLightMatrix.value=Q.state.spotLightMatrix,Yt.spotLightMap.value=Q.state.spotLightMap,Yt.pointShadowMap.value=Q.state.pointShadowMap,Yt.pointShadowMatrix.value=Q.state.pointShadowMatrix),ht.currentProgram=Qt,ht.uniformsList=null,Qt}function uu(F){if(F.uniformsList===null){let K=F.currentProgram.getUniforms();F.uniformsList=dr.seqWithValue(K.seq,F.uniforms)}return F.uniformsList}function du(F,K){let ot=Tt.get(F);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function Kf(F,K,ot,ht,Q){K.isScene!==!0&&(K=j),Vt.resetTextureUnits();let vt=K.fog,Dt=ht.isMeshStandardMaterial?K.environment:null,Ot=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ls,Ft=(ht.isMeshStandardMaterial?jt:ue).get(ht.envMap||Dt),Kt=ht.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Yt=!!ot.morphAttributes.position,pe=!!ot.morphAttributes.normal,Se=!!ot.morphAttributes.color,Oe=bn;ht.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Te=ze!==void 0?ze.length:0,Zt=Tt.get(ht),Ne=p.state.lights;if(X===!0&&(V===!0||F!==b)){let Si=F===b&&ht.id===w;yt.setState(ht,F,Si)}let ye=!1;ht.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ne.state.version||Zt.outputColorSpace!==Ot||Q.isBatchedMesh&&Zt.batching===!1||!Q.isBatchedMesh&&Zt.batching===!0||Q.isBatchedMesh&&Zt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Zt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Zt.instancing===!1||!Q.isInstancedMesh&&Zt.instancing===!0||Q.isSkinnedMesh&&Zt.skinning===!1||!Q.isSkinnedMesh&&Zt.skinning===!0||Q.isInstancedMesh&&Zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Zt.instancingMorph===!1&&Q.morphTexture!==null||Zt.envMap!==Ft||ht.fog===!0&&Zt.fog!==vt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==yt.numPlanes||Zt.numIntersection!==yt.numIntersection)||Zt.vertexAlphas!==Kt||Zt.vertexTangents!==Qt||Zt.morphTargets!==Yt||Zt.morphNormals!==pe||Zt.morphColors!==Se||Zt.toneMapping!==Oe||Zt.morphTargetsCount!==Te)&&(ye=!0):(ye=!0,Zt.__version=ht.version);let zi=Zt.currentProgram;ye===!0&&(zi=Sa(ht,K,Q));let zs=!1,Di=!1,Rr=!1,ke=zi.getUniforms(),ki=Zt.uniforms;if(gt.useProgram(zi.program)&&(zs=!0,Di=!0,Rr=!0),ht.id!==w&&(w=ht.id,Di=!0),zs||b!==F){gt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),ke.setValue(N,"projectionMatrix",F.projectionMatrix),ke.setValue(N,"viewMatrix",F.matrixWorldInverse);let Ai=ke.map.cameraPosition;Ai!==void 0&&Ai.setValue(N,tt.setFromMatrixPosition(F.matrixWorld)),Et.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ke.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,Di=!0,Rr=!0)}if(Q.isSkinnedMesh){ke.setOptional(N,Q,"bindMatrix"),ke.setOptional(N,Q,"bindMatrixInverse");let Si=Q.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),ke.setValue(N,"boneTexture",Si.boneTexture,Vt))}Q.isBatchedMesh&&(ke.setOptional(N,Q,"batchingTexture"),ke.setValue(N,"batchingTexture",Q._matricesTexture,Vt),ke.setOptional(N,Q,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",Q._indirectTexture,Vt),ke.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",Q._colorsTexture,Vt));let Bi=ot.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&mt.update(Q,ot,zi),(Di||Zt.receiveShadow!==Q.receiveShadow)&&(Zt.receiveShadow=Q.receiveShadow,ke.setValue(N,"receiveShadow",Q.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(ki.envMap.value=Ft,ki.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&K.environment!==null&&(ki.envMapIntensity.value=K.environmentIntensity),Di&&(ke.setValue(N,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&Jf(ki,Rr),vt&&ht.fog===!0&&ut.refreshFogUniforms(ki,vt),ut.refreshMaterialUniforms(ki,ht,U,L,p.state.transmissionRenderTarget[F.id]),dr.upload(N,uu(Zt),ki,Vt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(dr.upload(N,uu(Zt),ki,Vt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ke.setValue(N,"center",Q.center),ke.setValue(N,"modelViewMatrix",Q.modelViewMatrix),ke.setValue(N,"normalMatrix",Q.normalMatrix),ke.setValue(N,"modelMatrix",Q.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Si=ht.uniformsGroups;for(let Ai=0,cl=Si.length;Ai<cl;Ai++){let es=Si[Ai];de.update(es,zi),de.bind(es,zi)}}return zi}function Jf(F,K){F.ambientLightColor.needsUpdate=K,F.lightProbe.needsUpdate=K,F.directionalLights.needsUpdate=K,F.directionalLightShadows.needsUpdate=K,F.pointLights.needsUpdate=K,F.pointLightShadows.needsUpdate=K,F.spotLights.needsUpdate=K,F.spotLightShadows.needsUpdate=K,F.rectAreaLights.needsUpdate=K,F.hemisphereLights.needsUpdate=K}function Qf(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(F,K,ot){let ht=Tt.get(F);ht.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Tt.get(F.texture).__webglTexture=K,Tt.get(F.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ot,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,K){let ot=Tt.get(F);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};let tp=N.createFramebuffer();this.setRenderTarget=function(F,K=0,ot=0){C=F,S=K,R=ot;let ht=!0,Q=null,vt=!1,Dt=!1;if(F){let Ft=Tt.get(F);if(Ft.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(N.FRAMEBUFFER,null),ht=!1;else if(Ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(F);else if(Ft.__hasExternalTextures)Vt.rebindTextures(F,Tt.get(F.texture).__webglTexture,Tt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Yt=F.depthTexture;if(Ft.__boundDepthTexture!==Yt){if(Yt!==null&&Tt.has(Yt)&&(F.width!==Yt.image.width||F.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(F)}}let Kt=F.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Dt=!0);let Qt=Tt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Qt[K])?Q=Qt[K][ot]:Q=Qt[K],vt=!0):F.samples>0&&Vt.useMultisampledRTT(F)===!1?Q=Tt.get(F).__webglMultisampledFramebuffer:Array.isArray(Qt)?Q=Qt[ot]:Q=Qt,A.copy(F.viewport),E.copy(F.scissor),D=F.scissorTest}else A.copy(J).multiplyScalar(U).floor(),E.copy(it).multiplyScalar(U).floor(),D=lt;if(ot!==0&&(Q=tp),gt.bindFramebuffer(N.FRAMEBUFFER,Q)&&ht&&gt.drawBuffers(F,Q),gt.viewport(A),gt.scissor(E),gt.setScissorTest(D),vt){let Ft=Tt.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,ot)}else if(Dt){let Ft=K;for(let Kt=0;Kt<F.textures.length;Kt++){let Qt=Tt.get(F.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,ot,Ft)}}else if(F!==null&&ot!==0){let Ft=Tt.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ft.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(F,K,ot,ht,Q,vt,Dt,Ot=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){gt.bindFramebuffer(N.FRAMEBUFFER,Ft);try{let Kt=F.textures[Ot],Qt=Kt.format,Yt=Kt.type;if(!Et.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=F.width-ht&&ot>=0&&ot<=F.height-Q&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(K,ot,ht,Q,Gt.convert(Qt),Gt.convert(Yt),vt))}finally{let Kt=C!==null?Tt.get(C).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(F,K,ot,ht,Q,vt,Dt,Ot=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft)if(K>=0&&K<=F.width-ht&&ot>=0&&ot<=F.height-Q){gt.bindFramebuffer(N.FRAMEBUFFER,Ft);let Kt=F.textures[Ot],Qt=Kt.format,Yt=Kt.type;if(!Et.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(K,ot,ht,Q,Gt.convert(Qt),Gt.convert(Yt),0);let Se=C!==null?Tt.get(C).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Se);let Oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ad(N,Oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.deleteBuffer(pe),N.deleteSync(Oe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,K=null,ot=0){let ht=Math.pow(2,-ot),Q=Math.floor(F.image.width*ht),vt=Math.floor(F.image.height*ht),Dt=K!==null?K.x:0,Ot=K!==null?K.y:0;Vt.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,ot,0,0,Dt,Ot,Q,vt),gt.unbindTexture()};let ep=N.createFramebuffer(),ip=N.createFramebuffer();this.copyTextureToTexture=function(F,K,ot=null,ht=null,Q=0,vt=null){vt===null&&(Q!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Q,Q=0):vt=0);let Dt,Ot,Ft,Kt,Qt,Yt,pe,Se,Oe,ze=F.isCompressedTexture?F.mipmaps[vt]:F.image;if(ot!==null)Dt=ot.max.x-ot.min.x,Ot=ot.max.y-ot.min.y,Ft=ot.isBox3?ot.max.z-ot.min.z:1,Kt=ot.min.x,Qt=ot.min.y,Yt=ot.isBox3?ot.min.z:0;else{let Bi=Math.pow(2,-Q);Dt=Math.floor(ze.width*Bi),Ot=Math.floor(ze.height*Bi),F.isDataArrayTexture?Ft=ze.depth:F.isData3DTexture?Ft=Math.floor(ze.depth*Bi):Ft=1,Kt=0,Qt=0,Yt=0}ht!==null?(pe=ht.x,Se=ht.y,Oe=ht.z):(pe=0,Se=0,Oe=0);let Te=Gt.convert(K.format),Zt=Gt.convert(K.type),Ne;K.isData3DTexture?(Vt.setTexture3D(K,0),Ne=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Vt.setTexture2DArray(K,0),Ne=N.TEXTURE_2D_ARRAY):(Vt.setTexture2D(K,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let ye=N.getParameter(N.UNPACK_ROW_LENGTH),zi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),zs=N.getParameter(N.UNPACK_SKIP_PIXELS),Di=N.getParameter(N.UNPACK_SKIP_ROWS),Rr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);let ke=F.isDataArrayTexture||F.isData3DTexture,ki=K.isDataArrayTexture||K.isData3DTexture;if(F.isDepthTexture){let Bi=Tt.get(F),Si=Tt.get(K),Ai=Tt.get(Bi.__renderTarget),cl=Tt.get(Si.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,Ai.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let es=0;es<Ft;es++)ke&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,Q,Yt+es),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,vt,Oe+es)),N.blitFramebuffer(Kt,Qt,Dt,Ot,pe,Se,Dt,Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||F.isRenderTargetTexture||Tt.has(F)){let Bi=Tt.get(F),Si=Tt.get(K);gt.bindFramebuffer(N.READ_FRAMEBUFFER,ep),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ip);for(let Ai=0;Ai<Ft;Ai++)ke?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bi.__webglTexture,Q,Yt+Ai):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bi.__webglTexture,Q),ki?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Si.__webglTexture,vt,Oe+Ai):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Si.__webglTexture,vt),Q!==0?N.blitFramebuffer(Kt,Qt,Dt,Ot,pe,Se,Dt,Ot,N.COLOR_BUFFER_BIT,N.NEAREST):ki?N.copyTexSubImage3D(Ne,vt,pe,Se,Oe+Ai,Kt,Qt,Dt,Ot):N.copyTexSubImage2D(Ne,vt,pe,Se,Kt,Qt,Dt,Ot);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ki?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Ne,vt,pe,Se,Oe,Dt,Ot,Ft,Te,Zt,ze.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,vt,pe,Se,Oe,Dt,Ot,Ft,Te,ze.data):N.texSubImage3D(Ne,vt,pe,Se,Oe,Dt,Ot,Ft,Te,Zt,ze):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,pe,Se,Dt,Ot,Te,Zt,ze.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,pe,Se,ze.width,ze.height,Te,ze.data):N.texSubImage2D(N.TEXTURE_2D,vt,pe,Se,Dt,Ot,Te,Zt,ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Di),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rr),vt===0&&K.generateMipmaps&&N.generateMipmap(Ne),gt.unbindTexture()},this.initRenderTarget=function(F){Tt.get(F).__webglFramebuffer===void 0&&Vt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Vt.setTextureCube(F,0):F.isData3DTexture?Vt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Vt.setTexture2DArray(F,0):Vt.setTexture2D(F,0),gt.unbindTexture()},this.resetState=function(){S=0,R=0,C=null,gt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ct=Math.PI*2,et=(a,t=0,e=1)=>Math.min(e,Math.max(t,a)),q=(a,t,e)=>a+(t-a)*e,k=(a,t,e)=>{let i=et((e-a)/(t-a));return i*i*(3-2*i)},_t=(a,t,e,i)=>q(a,t,1-Math.exp(-e*i)),qt=a=>Math.atan2(Math.sin(a),Math.cos(a)),yh=(a,t,e)=>a+et(qt(t-a),-e,e);function Pe(a){let t=a>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var vh=(a,t)=>{let e=Math.imul(a,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function It(a,t){let e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s);return q(q(vh(e,i),vh(e+1,i),r),q(vh(e,i+1),vh(e+1,i+1),r),o)*2-1}var Yn=(a,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*It(a,t),a=a*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,En=-.24,zt={x:18.5,z:-32,r:7.6},ca=new G(-.42,1,.34).normalize(),te={uTime:{value:0},uGobo:{value:null},uSun:{value:ca},uHawk:{value:new xe(0,0,0,0)},uTrail:{value:null},uFocus:{value:new G(0,0,-1)},uCut:{value:0},uClear:{value:.93},uHeight:{value:null},uDapple:{value:1},uCover:{value:new xe(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new G(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new G(0,0,0))}};function af(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let r=i()*512,o=i()*512,h=i.range(14,58),l=5+i()*22;for(let c=0;c<l;c++){let u=i()*ct,d=Math.sqrt(i())*h,f=i.range(3,15),x=i.range(.25,.8);for(let m of[-512,0,512])for(let g of[-512,0,512]){let p=r+Math.cos(u)*d+m,v=o+Math.sin(u)*d+g;if(p<-20||v<-20||p>532||v>532)continue;let M=e.createRadialGradient(p,v,0,p,v,f);M.addColorStop(0,`rgba(255,255,255,${x})`),M.addColorStop(.55,`rgba(255,255,255,${x*.8})`),M.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=M,e.beginPath(),e.ellipse(p,v,f,f*.8,u,0,ct),e.fill()}}}let n=new vi(t);return n.wrapS=n.wrapT=Hi,n.anisotropy=4,n}var of=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,Tc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",b1=`
uniform float uTime, uCut, uClear, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${of} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
float jPool(vec2 p) { return 1. - smoothstep(${(zt.r+.4).toFixed(2)}, ${(zt.r+2.4).toFixed(2)}, length(p - vec2(${zt.x.toFixed(2)}, ${zt.z.toFixed(2)}))); }
${Tc}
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
`,S1=le.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function ce(a,t={}){let e=(n,s)=>{Object.assign(n.uniforms,te,t.uniforms);let r=t.sway?`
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
${of}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${r}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${b1}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${S1}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < uClear) keep = min(keep, mix(1., smoothstep(.9, 2.6, length(v - uFocus * along)), uCut));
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
${t.end||""}`),n.fragmentShader=o};a.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(a.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Vn({depthPacking:hr,map:a.map,alphaTest:a.alphaTest,side:a.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",a.userData.depth=n}return a}var Mh=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new Zi(this.data,t,t,Ke),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,te.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,r=s/be,o=(t/be+.5)*s-.5,h=(e/be+.5)*s-.5,l=i*r;for(let c=Math.max(0,Math.ceil(h-l));c<=Math.min(s-1,h+l);c++)for(let u=Math.max(0,Math.ceil(o-l));u<=Math.min(s-1,o+l);u++){let d=u-o,f=c-h,x=Math.hypot(d,f)/l;if(x>=1)continue;let m=c*s+u,g=n*(1-x*x);if(g<this.level[m])continue;this.level[m]=g,this.live.add(m);let p=Math.hypot(d,f)||1;this.data[m*4]=128+d/p*120,this.data[m*4+1]=128+f/p*120,this.data[m*4+2]=g*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function Tn(a,t=!1){let e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,h=new Bt,l=0;for(let c=0;c<a.length;++c){let u=a[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,f,c),l+=f}}if(e){let c=0,u=[];for(let d=0;d<a.length;++d){let f=a[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+c);c+=a[d].attributes.position.count}h.setIndex(u)}for(let c in s){let u=hf(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<r[c].length;++m)f.push(r[c][m][d]);let x=hf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(x)}}return h}function hf(a){let t,e,i,n=-1,s=0;for(let l=0;l<a.length;++l){let c=a[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),o=new ee(r,e,i),h=0;for(let l=0;l<a.length;++l){let c=a[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let d=0,f=c.count;d<f;d++)for(let x=0;x<e;x++){let m=c.getComponent(d,x);o.setComponent(d+u,x,m)}}else r.set(c.array,h);h+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var ge={x:18,z:12,corner:5},Le=60,ft=En;var je=257,We=1024,_i=a=>7.5+4.6*Math.sin(a*.062)+1.7*Math.sin(a*.16+1),bh=a=>2.35+.5*Math.sin(a*.13+2);function Gi(a,t){let e=_i(t+.5)-_i(t-.5);return Math.abs(a-_i(t))/Math.sqrt(1+e*e)-bh(t)}function Me(a,t){let e=Math.atan2(t-zt.z,a-zt.x);return Math.hypot(a-zt.x,t-zt.z)-zt.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var Ss=(a,t)=>Math.min(Gi(a,t),Me(a,t));function Ti(a,t){let e=Math.abs(a)-ge.x+ge.corner,i=Math.abs(t)-ge.z+ge.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-ge.corner}function E1(a,t){let e=Gi(a,t),i=Ti(a,t),n=.34+Yn(a*.055,t*.055,3)*q(.45,1.7,k(0,14,i))+Yn(a*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(a,t);n+=k(Le-6,Le+12,s)*3.2;let r=-.62-.55*k(-.7,-2.1,e)+It(a*.5,t*.5)*.09,o=q(r,n,k(-1.5,1.1,e+It(a*.35,t*.35)*.35)),h=Me(a,t);if(h>6)return o;let l=q(.05+o*.3,o,k(.5,6,h)),c=En-.1-3*k(.2,-4.6,h)+It(a*.6,t*.6)*.05;return q(c,l,k(-.7,.9,h))}var Ac=132,lf=768,T1=(a,t,e,i,n)=>{let s=et((i/e+.5)*t-.5,0,t-1.001),r=et((n/e+.5)*t-.5,0,t-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*t+o;return(a[u]*(1-l)+a[u+1]*l)*(1-c)+(a[u+t]*(1-l)+a[u+t+1]*l)*c};function _h(a,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=a[o]?0:1e9;let r=(o,h)=>{for(let c=0;c<t;c++)i[c]=e[o+c*h];let l=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[l]]-n[l]*n[l])/(2*c-2*n[l]))<=s[l];)l--;l++,n[l]=c,s[l]=u,s[l+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*h]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)r(o,t);for(let o=0;o<t;o++)r(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var wh=class a{constructor(){this.ground=new Float32Array(je*je);for(let t=0;t<je;t++)for(let e=0;e<je;e++)this.ground[t*je+e]=E1((e/(je-1)-.5)*be,(t/(je-1)-.5)*be);this.top=new Float32Array(We*We);for(let t=0;t<We;t++)for(let e=0;e<We;e++)this.top[t*We+e]=this.groundHeight((e/(We-1)-.5)*be,(t/(We-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=et((i/be+.5)*(e-1),0,e-1.001),r=et((n/be+.5)*(e-1),0,e-1.001),o=s|0,h=r|0,l=s-o,c=r-h,u=h*e+o;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+e]*(1-l)+t[u+e+1]*l)*c}groundHeight(t,e){return a.sample(this.ground,je,t,e)}height(t,e){return a.sample(this.top,We,t,e)}stamp(t,e,i,n){let s=(We-1)/be,r=(t/be+.5)*(We-1),o=(i/be+.5)*(We-1),h=n*s;for(let l=Math.max(0,Math.ceil(o-h));l<=Math.min(We-1,o+h);l++)for(let c=Math.max(0,Math.ceil(r-h));c<=Math.min(We-1,r+h);c++){let u=(c-r)**2+(l-o)**2;if(u<h*h){let d=l*We+c;this.top[d]=Math.max(this.top[d],e+Math.sqrt(h*h-u)/s)}}}layout(){let t=Pe(77),e=(r,o,h,l)=>l.every(c=>Math.hypot(c.x-r,c.z-o)>c.r+h);this.trees=[],this.cover=[],this.rocks=[];let i=(r,o,h)=>{Ti(r,o)>h+1.6&&Gi(r,o)>h+.6&&e(r,o,h+2.6,this.trees)&&this.trees.push({x:r,z:o,r:h,kind:Math.floor(t()*3),turn:t()*ct,tall:t.range(.9,1.2)})};for(let r=0;r<70;r++){let o=t()*ct,h=t.range(3,9);i(Math.cos(o)*(ge.x+h),Math.sin(o)*(ge.z+h),t.range(.8,1.6))}for(let r=0;r<260;r++){let o=t()*ct,h=Math.sqrt(t())*Le;i(Math.cos(o)*h,Math.sin(o)*h,t.range(.8,2))}for(let r=0;r<90;r++){let o=r/90*ct,h=Le+t.range(1,11);i(Math.cos(o)*h,Math.sin(o)*h,t.range(1,2.2))}for(let r of this.trees)this.solids.push({x:r.x,z:r.z,r:r.r*1.25});for(let r=0;r<900&&this.cover.length<17;r++){let o=t()*ct,h=Math.sqrt(t())*(Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h,u=t.range(3.6,5);Ti(l,c)>u+.8&&Gi(l,c)>u+.5&&this.cover.every(d=>Math.hypot(d.x-l,d.z-c)>15)&&this.trees.every(d=>Math.hypot(d.x-l,d.z-c)>d.r+2.2)&&this.cover.push({x:l,z:c,r:u})}for(let r=0;r<400&&this.rocks.length<64;r++){let o=t()<.62,h=t.range(-Le,Le),l=t()<.5?-1:1,c=o?_i(h)+l*(bh(h)+t.range(-.9,1.6)):t.range(-Le,Le),u=Ti(c,h)<1.5,d=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,h)>Le||u&&!o||!e(c,h,d+.5,this.trees)||!e(c,h,d+1,this.cover)||!e(c,h,d+.8,this.rocks)||(this.rocks.push({x:c,z:h,r:d,kind:Math.floor(t()*5),turn:t()*ct}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:h,r:d*.88}))}this.logs=[];for(let r=0;r<300&&this.logs.length<9;r++){let o=t()*ct,h=t.range(24,Le-6),l=Math.cos(o)*h,c=Math.sin(o)*h;if(Ti(l,c)<5||Gi(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let u=t()*ct,d=this.logs.length%3===2,f=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:u,stump:d,scale:f}),d)this.solids.push({x:l,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:l+Math.cos(u)*x*.42*f,z:c-Math.sin(u)*x*.42*f,r:.62})}let n=r=>Me(r.x,r.z)<r.r+(r.tall?1.5:.9);this.roots=[];let s=(r,o,h,l,c,u,d)=>{let f=[],x=t.range(-.05,.05),m=h;for(let g=0;g<=l;g+=.3){let p=g/l,v=c*Math.pow(1-p,.75)+.035,M=this.groundHeight(r,o);f.push({x:r,y:M-v*(u?.42:.2)+Math.max(0,It(g*.5+r,o))*v*.6-k(.8,1,p)*v*1.4,z:o,r:v}),m+=x+It(g*.55+h*9,l)*.16,r+=Math.cos(m)*.3,o+=Math.sin(m)*.3}if(!(d||f.some(g=>Me(g.x,g.z)<.6))){for(let g of f)this.stamp(g.x,g.y,g.z,g.r);this.roots.push(f)}};for(let r of this.trees)if(Math.hypot(r.x,r.z)<Le){let o=Ti(r.x,r.z)<9,h=o?5:3;for(let l=0;l<h;l++){let c=r.turn+(l+t.range(-.25,.25))/h*ct;s(r.x+Math.cos(c)*r.r*1.15,r.z+Math.sin(c)*r.r*1.15,c,t.range(3.5,o?11:7),r.r*t.range(.2,.3),!1,n(r))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let r of["trees","cover","rocks","logs","solids"])this[r]=this[r].filter(o=>!n(o))}solidify(t){let e=lf,i=Ac/e,n=new Uint8Array(e*e),s=p=>Math.floor((p/Ac+.5)*e),r=(We-1)/be,o=new G;for(let{geometry:p,matrix:v,low:M}of t){if(Math.hypot(v.elements[12],v.elements[14])>Le+4)continue;let y=p.attributes.position,_=p.index,S=new Float32Array(y.count*3);for(let R=0;R<y.count;R++)o.fromBufferAttribute(y,R).applyMatrix4(v).toArray(S,R*3);for(let R=0;R<_.count;R+=3){let C=_.getX(R)*3,w=_.getX(R+1)*3,b=_.getX(R+2)*3;if(Math.min(S[C+1],S[w+1],S[b+1])>3)continue;let A=Math.max(Math.hypot(S[C]-S[w],S[C+1]-S[w+1],S[C+2]-S[w+2]),Math.hypot(S[b]-S[w],S[b+1]-S[w+1],S[b+2]-S[w+2]),Math.hypot(S[C]-S[b],S[C+1]-S[b+1],S[C+2]-S[b+2])),E=Math.min(40,Math.ceil(A/.11));for(let D=0;D<=E;D++)for(let z=0;z<=E-D;z++){let T=D/E,I=z/E,L=1-T-I,U=S[C]*L+S[w]*T+S[b]*I,O=S[C+1]*L+S[w+1]*T+S[b+1]*I,W=S[C+2]*L+S[w+2]*T+S[b+2]*I,J=Math.max(this.groundHeight(U,W),ft-.35);if(!(O<J||O>J+1.5))if(M||O<J+.2){let it=Math.round((U/be+.5)*(We-1)),lt=Math.round((W/be+.5)*(We-1));it>=0&&lt>=0&&it<We&&lt<We&&(this.top[lt*We+it]=Math.max(this.top[lt*We+it],O))}else{let it=s(U),lt=s(W);it>=0&&lt>=0&&it<e&&lt<e&&(n[lt*e+it]=1)}}}}let h=1.05/i,l=_h(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let p=0;p<u.length;p++){let v=u[p],M=v%e;for(let y of[M?v-1:-1,M<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&l[y]>h&&(c[y]=1,u.push(y))}let d=_h(c,e),f=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let p=0;p<e*e;p++)f[p]=d[p]>h-.5?1:0,x[p]=1-f[p];let m=_h(f,e),g=_h(x,e);this.field=new Float32Array(e*e);for(let p=0;p<e*e;p++)this.field[p]=(m[p]>0?m[p]-.5:.5-g[p])*i;this.mesh=l}still(t,e){return Math.min(this.field?T1(this.field,lf,Ac,t,e):9,Le-Math.hypot(t,e))}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i,n){let r=n?"still":"clearance",o=this[r](t+.16,e)-this[r](t-.16,e),h=this[r](t,e+.16)-this[r](t,e-.16),l=Math.hypot(o,h)||1;return i.x=o/l,i.z=h/l,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let r=this.clearance(t.x,t.z);if(r>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-r),t.z+=n.z*(e-r),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,k(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function bs(a,t,e,i=.12){let n=a.length,s=new Float32Array(n*(t+1)*3),r=new Float32Array(n*(t+1)*2),o=[],h=x=>a[et(x,0,n-1)],l=new G,c=new G,u=new G,d=0;for(let x=0;x<n;x++){let m=h(x-1),g=h(x+1),p=h(x);l.set(g.x-m.x,g.y-m.y,g.z-m.z).normalize(),c.set(0,1,0),Math.abs(l.y)>.9&&c.set(1,0,0),u.crossVectors(l,c).normalize(),c.crossVectors(u,l),x&&(d+=Math.hypot(p.x-h(x-1).x,p.y-h(x-1).y,p.z-h(x-1).z));for(let v=0;v<=t;v++){let M=v/t*ct,y=p.r*(1+i*(It(Math.cos(M)*1.4+d*.5+p.r*90,Math.sin(M)*1.4+d*.3)+.5*It(Math.cos(M)*3+d*1.4,Math.sin(M)*3))),_=x*(t+1)+v,S=Math.cos(M)*y,R=Math.sin(M)*y;if(s[_*3]=p.x+u.x*S+c.x*R,s[_*3+1]=p.y+u.y*S+c.y*R,s[_*3+2]=p.z+u.z*S+c.z*R,r[_*2]=v/t*Math.max(1,Math.round(p.r*ct*e)),r[_*2+1]=d*e,x<n-1&&v<t){let C=_+t+1;o.push(_,_+1,C,_+1,C+1,C)}}}let f=new Bt;return f.setAttribute("position",new ee(s,3)),f.setAttribute("uv",new ee(r,2)),f.setIndex(o),f.computeVertexNormals(),f}var mr="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",Es=a=>({uMoss:{value:a.moss_d},uMossN:{value:a.moss_n}}),gr=(a,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${a}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function cf(a,t){let e=new Ye(be,be,je-1,je-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(je*je*3),s=new Uint16Array(je*je*4),r=cs.toHalfFloat;for(let c=0;c<je*je;c++){let u=i.getX(c),d=i.getZ(c),f=a.ground[c],x=Ss(u,d),m=Ti(u,d);i.setY(c,f);let g=k(-.22,.16,Yn(u*.09+7,d*.09,3)+k(4.5,.5,x)*.16-.02);n[c*3]=g,n[c*3+1]=k(1.5,-.3,x),n[c*3+2]=.82+.3*Yn(u*.3,d*.3,2);let p=k(-.26,.16,Yn(u*.16+90,d*.16,3)+.06)*k(.1,.9,x);p*=m<0?.4+.3*k(-3,0,m):q(.62,1,k(0,5,m));for(let v of a.trees){let M=Math.hypot(v.x-u,v.z-d);M<v.r+1&&(p*=k(v.r*.9,v.r+1,M))}s[c*4]=r(f),s[c*4+1]=r(p),s[c*4+2]=r(g),s[c*4+3]=r(1)}e.setAttribute("aMix",new ee(n,3)),e.computeVertexNormals();let o=new Zi(s,je,je,Ke,cn);o.minFilter=o.magFilter=hi,o.needsUpdate=!0,te.uHeight.value=o;let h=e.attributes.uv;for(let c=0;c<je*je;c++)h.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let l=new he({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new ne(1,1)});return ce(l,{tag:"ground",uniforms:Es(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${ft} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${ft} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),uf(e,l,6,!1)}function xr(a,t=".0",e=!0,i="bark"){return ce(new he({map:a.bark_d,normalMap:a.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:Es(a),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(t)})}function uf(a,t,e,i){let n=a.attributes.position.array,s=a.index.array,r=Array.from({length:e*e},()=>[]),o=new Ae;for(let h=0;h<s.length;h+=3){let l=c=>et(((n[s[h]*3+c]+n[s[h+1]*3+c]+n[s[h+2]*3+c])/3/be+.5)*e|0,0,e-1);r[l(2)*e+l(0)].push(s[h],s[h+1],s[h+2])}for(let h of r){if(!h.length)continue;let l=new Bt,c=new Ei,u=new G;for(let f in a.attributes)l.setAttribute(f,a.attributes[f]);l.setIndex(h);for(let f of h)c.expandByPoint(u.fromArray(n,f*3));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new li);let d=new Jt(l,t);d.castShadow=i,d.receiveShadow=!0,o.add(d)}return o}function df(a,t){return uf(Tn(a.roots.map(e=>bs(e,7,.45))),xr(t,".12",!1,"root"),6,!0)}function ff(a,t){let e=[],i=Pe(12),n=(r,o)=>{let h=ge.x-ge.corner,l=ge.z-ge.corner,c=ge.corner,u=c*Math.PI/2,d=4*(h+l)+4*u,f=(r%1+1)%1*d,x=[[2*l,1,0,0,1],[u,1,1,0],[2*h,0,1,-1,0],[u,-1,1,1],[2*l,-1,0,0,-1],[u,-1,-1,2],[2*h,0,-1,1,0],[u,1,-1,3]];for(let m of x){if(f>m[0]){f-=m[0];continue}if(m.length===5)return[m[1]*(ge.x+o)+m[3]*(f-h),m[2]*(ge.z+o)+m[4]*(f-l)];let g=(m[3]+f/u)*Math.PI/2;return[m[1]*h+Math.cos(g)*(c+o),m[2]*l+Math.sin(g)*(c+o)]}return[ge.x,0]};for(let r=0;r<3;r++){let o=[],l=[.5,.3,.24][r];for(let c=0;c<=300;c++){let u=c/300,d=Math.sin(u*ct*(5+r*2)+r*2)*(r?.42:.14),[f,x]=n(u,.75+(r-.6)*.24+d),m=Math.max(a.groundHeight(f,x),ft-.1);o.push({x:f,z:x,y:m+l*.35+(r?.22+.3*Math.sin(u*ct*(7+r*3)+r):0),r:l*(1+.28*Math.sin(u*ct*6+r)*Math.cos(u*ct))})}e.push(bs(o,10,.4,.2))}for(let r=0;r<40;r++){let o=i(),[h,l]=n(o,.8),c=i()*ct,u=i.range(1.2,2.6),d=[],f=Math.max(a.groundHeight(h,l),ft)+.35;for(let x=0;x<=7;x++){let m=x/7-.5;d.push({x:h+Math.cos(c)*m*u,z:l+Math.sin(c)*m*u*.6,y:f-m*m*2.4+.1,r:.13*(1-Math.abs(m))+.03})}e.push(bs(d,6,.6))}let s=new Jt(Tn(e),xr(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var se=144,qe=.13,A1=se*qe,vr=1/60,R1=.42,ua=110;function C1(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=Pe(2),r=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*ct]);t.width=t.height=256;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let d of r)u+=Math.sin((c*d[0]+l*d[1])/256*ct+d[2])/(2+Math.hypot(d[0],d[1]));n[l*256+c]=u}let o=(l,c)=>n[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4,d=(o(c-1,l)-o(c+1,l))*5,f=(o(c,l-1)-o(c,l+1))*5,x=1/Math.hypot(d,f,1);i.data[u]=127+d*x*127,i.data[u+1]=127+f*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let h=new vi(t);return h.wrapS=h.wrapT=Hi,h}function Cc(a,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return ce(new he({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:vo,blendSrc:yo,blendDst:js}),{tag:t?"pool":"water",uniforms:{uWaves:{value:a}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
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
      }`})}var Rc=class{constructor(){let t=se*se;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new Zi(this.data,se,se,Ke,cn),this.texture.minFilter=this.texture.magFilter=hi,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,te.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/qe+se/2-.5),n=Math.round((e-this.z)/qe+se/2-.5);return i<1||n<1||i>se-2||n>se-2?-1:n*se+i}follow(t,e,i){let n=Math.round(t/qe)*qe,s=Math.round(e/qe)*qe;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let r=Math.round((n-this.x)/qe),o=Math.round((s-this.z)/qe);for(let l of["h","v","foam","last"]){let c=this[l],u=new Float32Array(se*se);for(let d=Math.max(0,-o);d<Math.min(se,se-o);d++)for(let f=Math.max(0,-r);f<Math.min(se,se-r);f++)u[d*se+f]=c[(d+o)*se+f+r];this[l]=u}this.x=n,this.z=s;let h=[];this.wet.fill(0);for(let l=1;l<se-1;l++)for(let c=1;c<se-1;c++){let u=l*se+c;i.height(n+(c+.5-se/2)*qe,s+(l+.5-se/2)*qe)<ft-.015?(this.wet[u]=1,h.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(h),te.uPondAt.value.set(n,s,A1),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let r=this.cell(t,e),o=Math.ceil(i/qe);if(r<0)return;let h=r%se,l=r/se|0;for(let c=Math.max(1,l-o);c<=Math.min(se-2,l+o);c++)for(let u=Math.max(1,h-o);u<=Math.min(se-2,h+o);u++){let d=Math.hypot(u-h,c-l)*qe/i,f=c*se+u;if(d<1&&this.wet[f]){let x=(1-d*d)**2;this.h[f]+=n*x,this.foam[f]=Math.min(1,this.foam[f]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:l,y:c,r:u,rings:d}of e?.group.visible?[t,e]:[t])for(let f=0;f<=d;f++){let x=c[f]-ft,m=u[f];if(x>m||x<-m*2.2)continue;let g=this.cell(l[f*3],l[f*3+2]);if(g<0||!this.wet[g])continue;n=!0;let p=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/m)**2))*m+.07,v=Math.ceil(p/qe),M=g%se,y=g/se|0,_=l[f*3],S=l[f*3+2];for(let R=Math.max(1,y-v);R<=Math.min(se-2,y+v);R++)for(let C=Math.max(1,M-v);C<=Math.min(se-2,M+v);C++){let w=this.x+(C+.5-se/2)*qe-_,b=this.z+(R+.5-se/2)*qe-S,A=Math.sqrt(w*w+b*b)/p;if(A<1){let E=(1-A*A)*m,D=R*se+C;E>i[D]&&(i[D]=E)}}}n&&(this.energy=1);let{h:s,foam:r,last:o,cells:h}=this;for(let l=0;l<h.length;l++){let c=h[l],u=i[c]-o[c];u&&(s[c]+=u*.42,r[c]=Math.min(1,r[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let m=this.cells[Math.random()*s|0];this.h[m]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:r,v:o,foam:h,wet:l,cells:c,data:u}=this,d=cs.toHalfFloat,f=2.1*2.1/(qe*qe)*vr;this.rem=Math.min(this.rem+t,vr*3);let x=Me(e.pos.x,e.pos.z)<3?0:R1/qe*vr;for(;this.rem>=vr;){this.rem-=vr;let m=0;for(let g=0;g<s;g++){let p=c[g],v=r[p];o[p]=(o[p]+((l[p-1]?r[p-1]:v)+(l[p+1]?r[p+1]:v)+(l[p-se]?r[p-se]:v)+(l[p+se]?r[p+se]:v)-4*v)*f)*.984}for(let g=s-1;g>=0;g--){let p=c[g];r[p]=(r[p]+o[p]*vr)*.996;let v=h[p]+(h[p-se]-h[p])*x;h[p]=v*.9835;let M=Math.abs(r[p])+v*.02;M>m&&(m=M)}this.energy=m}for(let m=0;m<s;m++){let g=c[m],p=r[g],v=g*4,M=(l[g+1]?r[g+1]:p)-(l[g-1]?r[g-1]:p),y=(l[g+se]?r[g+se]:p)-(l[g-se]?r[g-se]:p);u[v]=d(et(M/(2*qe),-1.2,1.2)),u[v+1]=d(et(y/(2*qe),-1.2,1.2)),u[v+2]=d(p),u[v+3]=d(h[g])}this.texture.needsUpdate=!0}},Sh=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,d=be/200;o+=Math.hypot(d,_i(u)-_i(u-d));for(let f=0;f<=10;f++){let x=(f/10*2-1)*(bh(u)+2.6);e.push(_i(u)+x,ft,u),i.push(x,o,_i(u+.5)-_i(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let d=c*11+u;n.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let h=new Bt;h.setAttribute("position",new St(e,3)),h.setAttribute("aFlow",new St(i,3)),h.setIndex(n),h.computeVertexNormals(),this.waves=C1(),this.mesh=new Jt(h,Cc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new Rc,t.add(this.mesh),this.inside=0,this.trail=0;let l=this.drops=new Bt;this.p=new Float32Array(ua*3),this.vel=new Float32Array(ua*3),this.size=new Float32Array(ua),this.at=0,l.setAttribute("position",new ee(this.p,3).setUsage(ni)),l.setAttribute("aSize",new ee(this.size,1).setUsage(ni)),this.scale={value:700},this.spray=new Ki(l,new Ce({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,r,o){let h=this.at=(this.at+1)%ua;this.p.set([t,e,i],h*3),this.vel.set([n,s,r],h*3),this.size[h]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let r=0;r<s;r++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),h=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,ft+.03,e+Math.sin(o)*.2,Math.cos(o)*h,1.1+Math.random()*2*i,Math.sin(o)*h,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,r=e.sunk>.3,o=i.height(s.x,s.z)<ft-.1&&e.y[0]<ft+.5,h=this.inside;if(r!==!!this.dived&&(this.dived=r,this.splash(s.x,s.z,r?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!h&&e.speed>.8&&this.splash(s.x,s.z,et(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!r&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let f=Math.random()<.5?-1:1,x=e.headYaw+f*1.1;this.drop(s.x,ft+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let f=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[f*3+1]>ft+.2&&this.drop(x[f*3],x[f*3+1]-e.r[f]*.8,x[f*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let l=0,{p:c,vel:u,size:d}=this;for(let f=0;f<ua;f++){if(!d[f])continue;let x=f*3;l++,u[x+1]-=9.2*t;for(let g=0;g<3;g++)c[x+g]+=u[x+g]*t;let m=i.height(c[x],c[x+2]);c[x+1]<Math.max(m,ft)&&(m<ft&&this.pond.poke(c[x],c[x+2],.16,-.012),d[f]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=l>0}};var Eh=70,Th=170;function I1(a,t,e,i){let s=[],r=[],o=[],h=[],l=a()*ct,c=Math.cos(l),u=Math.sin(l),d=a.range(-.5,.9),f=a.range(0,.09),x=a()*ct;for(let g=0;g<=7;g++){let p=g/7,v=e*Math.sin(Math.min(1,p*3+.35)*Math.PI/2)*Math.sqrt(1-p*p*.96),M=f+i*p*p*t,y=t*p*(1-i*p*.3),_=d*p;for(let S of[-1,0,1]){let R=Math.cos(x)*M+c*S*v*Math.cos(_),C=Math.sin(x)*M+u*S*v*Math.cos(_);s.push(R,y+S*v*Math.sin(_)*.5+(S?0:-.12*v),C),r.push(-u*.5+S*c*.4,.75,c*.5+S*u*.4);let w=q(.55,1.15,p)*(S?1:.8);o.push(w,w,w*.9)}if(g<7)for(let S=0;S<2;S++){let R=g*3+S;h.push(R,R+1,R+3,R+1,R+4,R+3)}}let m=new Bt;return m.setAttribute("position",new St(s,3)),m.setAttribute("normal",new St(r,3)),m.setAttribute("color",new St(o,3)),m.setIndex(h),m}var Ic=(a,t,e,i,n)=>Tn(Array.from({length:t},()=>I1(a,e*a.range(.55,1.1),i*a.range(.8,1.2),n*a.range(.3,1.3))));function P1(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let h=0;h<=40;h++){let l=o/5,c=.16+h/40*(ct-.16*2),u=1+.025*Math.sin(c*7)*l;if(e.push(Math.cos(c)*l*u,.03*l**6+.012*Math.sin(c*5)*l*l,Math.sin(c)*l*u),i.push(.5+Math.cos(c)*l*.5,.5+Math.sin(c)*l*.5),o<5&&h<40){let d=o*41+h;n.push(d,d+1,d+40+1,d+1,d+40+2,d+40+1)}}let r=new Bt;return r.setAttribute("position",new St(e,3)),r.setAttribute("uv",new St(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function z1(){let a=document.createElement("canvas"),t=a.getContext("2d"),e=Pe(31);a.width=a.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,ct),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let r=s/17*ct;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(r)*84,128+Math.sin(r)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(r)*72,128+Math.sin(r)*72),t.lineTo(128+Math.cos(r+o)*122,128+Math.sin(r+o)*122),t.stroke()}let n=new vi(a);return n.colorSpace=He,n.anisotropy=4,n}function D1(){let a=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let r=0;r<e;r++){let o=r/e*ct+i*9,h=new Ye(1,1,2,5),l=h.attributes.position;for(let u=0;u<l.count;u++){let d=l.getX(u)*2,f=l.getY(u)+.5,x=s*Math.sin(Math.min(1,f*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-f**4)),m=Math.cos(n*(1-f*.35))*i*f,g=Math.sin(n*(1-f*.35))*i*f+d*d*.02;l.setXYZ(u,Math.cos(o)*m-Math.sin(o)*d*x,g+.03,Math.sin(o)*m+Math.cos(o)*d*x)}h.computeVertexNormals();let c=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let d=et(Math.hypot(l.getX(u),l.getZ(u))/i);c.set([1,q(.78,.97,d),q(.72,.93,d)],u*3)}h.setAttribute("color",new ee(c,3)),h.deleteAttribute("uv"),a.push(h)}let t=new Ji(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new ee(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),a.push(t),Tn(a)}var Ah=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Ae,t.add(this.group);let r=Pe(204),o=this.group,h=(y,_)=>({x:zt.x+Math.cos(y)*_,z:zt.z+Math.sin(y)*_}),c=((y,_,S)=>{let R=[],C=[],w=[];for(let A=0;A<=y;A++)for(let E=0;E<=_;E++){let D=h(E/_*ct,S*A/y);if(R.push(D.x,ft,D.z),C.push(D.x,D.z,0),A<y&&E<_){let z=A*(_+1)+E;w.push(z,z+1,z+_+1,z+1,z+_+2,z+_+1)}}let b=new Bt;return b.setAttribute("position",new St(R,3)),b.setAttribute("aFlow",new St(C,3)),b.setAttribute("normal",new St(R.map((A,E)=>E%3===1?1:0),3)),b.setIndex(w),b})(8,48,zt.r+1.9);this.top=new Jt(c,Cc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Jt(c,new Ce({side:ui,transparent:!0,depthWrite:!1,uniforms:{...te,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${Tc}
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
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,_,S,R,C,w,b,A=1)=>{this.o.position.set(S,R,C),this.o.rotation.set(0,b,0),this.o.scale.set(w,w*A,w),this.o.updateMatrix(),y.setMatrixAt(_,this.o.matrix)};this.o=new Re;let d=(y,_,S,R,C,w)=>{let b=new Ze(y,ce(new hn({color:_,vertexColors:!0,side:fe}),{tag:R,sway:C,leaf:.8,normal:"normal = normalize(vNormal);"}),S);b.receiveShadow=!0;let A=0;for(let E=0;E<S*12&&A<S;E++){let D=w(E);D&&u(b,A++,D.x,D.y,D.z,D.s,r()*ct,D.tall)}return b.count=b.userData.full=A,b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),o.add(b),b},f=y=>e.groundHeight(y.x,y.z);this.plants=[d(Ic(r,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=h(r()*ct,r.range(2.4,zt.r-.7)),_=f(y),S=ft-_;return S<.55||It(y.x*.5+3,y.z*.5)<.04?null:{...y,y:_-.03,s:r.range(.7,1.15)*k(.4,1.6,S),tall:1.05}}),d(Ic(r,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=h(r()*ct,Math.sqrt(r())*(zt.r-.6)),_=f(y);return ft-_<.4||It(y.x*.4+40,y.z*.4)<.02?null:{...y,y:_-.02,s:r.range(.6,1.1)}}),d(Ic(r,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=r()*ct,_=h(y,zt.r+r.range(-1.1,.7)),S=f(_);return S>ft+.1||S<ft-.55||It(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{..._,y:S-.05,s:r.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let _=n[`rock${y}`],S=new Ei().setFromBufferAttribute(_.attributes.position),R=S.getSize(new G),C=2/Math.max(R.x,R.z),w=34,b=new Ze(_,ce(new he({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:Es(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr("-.42")}),w);b.receiveShadow=b.castShadow=!0;for(let A=0;A<w;A++){let E=h(r()*ct,A%3?zt.r+r.range(-.9,.35):Math.sqrt(r.range(.06,1))*zt.r),D=r.range(.12,.34)*(r()<.25?1.5:1);u(b,A,E.x,f(E)-R.y*C*D*.3,E.z,C*D,r()*ct,.7)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),o.add(b),b});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let _=-.5+r.range(-.95,.95),S=r.range(.34,.66),R=h(_,zt.r-r.range(.7,2.4));ft-f(R)>.22&&Me(R.x,R.z)<-S&&x.every(C=>Math.hypot(C.x-R.x,C.z-R.z)>(C.r+S)*.96)&&x.push({...R,r:S,turn:r()*ct,dx:0,dz:0})}this.lily=new Ze(P1(),ce(new he({map:z1(),side:fe,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new Ze(D1(),ce(new he({vertexColors:!0,side:fe,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let m={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun},g=te.uSun.value;this.beams=new Ze(new Ye(1,1),new Ce({uniforms:m,transparent:!0,depthWrite:!1,side:fe,blending:Qi,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let p=new Wt;for(let y=0;y<22;y++){let _=h(r()*ct,Math.sqrt(r())*(zt.r-1.6));p.makeScale(r.range(.25,.9),1,1),p.setPosition(_.x+g.x*0,ft-.01,_.z),this.beams.setMatrixAt(y,p)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(Th*3);for(let y=0;y<Th;y++){let _=h(r()*ct,Math.sqrt(r())*(zt.r-.5));v.set([_.x,ft-r.range(.05,2.9),_.z],y*3)}let M=(y,_,S,R)=>{let C=new Bt;C.setAttribute("position",new ee(y,3).setUsage(ni)),C.setAttribute("aSize",new ee(_,1).setUsage(ni));let w=new Ki(C,new Ce({uniforms:{uScale:s.scale,uTime:te.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${S} }`}));return w.frustumCulled=!1,w.renderOrder=5,w.visible=!1,o.add(w),w.userData.count=R,w};this.specks=M(v,new Float32Array(Th).map(()=>r.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(Eh*3),this.fat=new Float32Array(Eh),this.next=0,this.bubbles=M(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,Th][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%Eh;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-zt.x,i.position.z-zt.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<ft?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let r=te.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let d=0,f=0;if(e.c)for(let g=0;g<=e.rings;g+=6){let p=c.x+c.dx-e.c[g*3],v=c.z+c.dz-e.c[g*3+2],M=Math.hypot(p,v),y=c.r+e.r[g];M<y&&e.y[g]>ft-.5&&(d+=p/(M||1)*(y-M),f+=v/(M||1)*(y-M))}let x=1-Math.exp(-(d||f?9:.5)*t);c.dx+=d||f?et(d,-.4,.4)*x*2:-c.dx*x,c.dz+=d||f?et(f,-.4,.4)*x*2:-c.dz*x;let m=Math.hypot(c.dx,c.dz);m>1.1&&(c.dx*=1.1/m,c.dz*=1.1/m),o.position.set(c.x+c.dx,ft+.022+.008*Math.sin(r*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(r*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(r*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,ft-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let h=!1;for(let c=0;c<Eh;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>ft-.02?this.fat[c]=0:h=!0}this.live=h;let l=this.bubbles.geometry.attributes;l.position.needsUpdate=l.aSize.needsUpdate=!0}};var ti=.05,An=.7,Pc=a=>(a%ct+ct)%ct,si=72,pf=-.4,zc=.12,yr=60,Dc=class{constructor(t,e,i,n){this.terrain=t,this.o=e,this.x=e.x,this.z=e.z,this.a=n,this.ground=t.groundHeight(e.x,e.z)-.05,this.measure(i),this.top=this.ground+3.55;let s=this.spine=[],r=Math.cos(n),o=Math.sin(n),[h,l]=this.centre(this.top),c=this.radius(n,this.top),u=e.x*3.1+e.z;for(let d=0;d<=8.2;d+=.12){let f=It(d*.42,u)*.3*k(1,4,d),x=d/8.2,m=.34*Math.exp(-Math.max(0,d-c*.8)/.34);s.push({s:d,x:h+r*d-o*f,z:l+o*d+r*f,y:this.top+d*.035+It(d*.5,u+9)*.12*k(1,3,d)-.5*x*x-m*.45,r:q(.27,.15,x)+m-.1*k(.86,1,x)})}this.hub=c,this.reach=8.2}measure(t){let e=t.attributes.position.array,i=27,n=e.length/3/i,s=this.o,r=s.r*s.tall/Math.max(.8,s.r*.8),o=Math.cos(s.turn),h=Math.sin(s.turn);this.R=new Float32Array(yr*si),this.C=new Float32Array(yr*2);for(let l=0;l<yr;l++){let c=(pf+l*zc+.05)/r,u=0;for(;u<n-2&&e[(u+1)*i*3+1]<c;)u++;let d=u*i*3,f=d+i*3,x=et((c-e[d+1])/(e[f+1]-e[d+1])),m=[],g=0,p=0;for(let v=0;v<i-1;v++){let M=q(e[d+v*3],e[f+v*3],x)*s.r,y=q(e[d+v*3+2],e[f+v*3+2],x)*s.r,_=M*o+y*h,S=y*o-M*h;m.push([_,S])}{let v=q(this.lean(e,d,i,0),this.lean(e,f,i,0),x)*s.r,M=q(this.lean(e,d,i,2),this.lean(e,f,i,2),x)*s.r;g=v*o+M*h,p=M*o-v*h}this.C[l*2]=g,this.C[l*2+1]=p;for(let v=0;v<si;v++){let M=v/si*ct,y=Math.cos(M),_=Math.sin(M),S=0;for(let R=0;R<m.length;R++){let[C,w]=m[R],[b,A]=m[(R+1)%m.length],E=C-g,D=w-p,z=b-C,T=A-w,I=y*T-_*z;if(Math.abs(I)<1e-7)continue;let L=(E*T-D*z)/I,U=(E*_-D*y)/I;L>0&&U>=-1e-4&&U<=1.0001&&(S=Math.max(S,L))}this.R[l*si+v]=S}}}lean(t,e,i,n){let s=0;for(let r=0;r<i-1;r++)s+=t[e+r*3+n];return s/(i-1)}row(t){return et((t-this.ground-pf)/zc,0,yr-1.001)}centre(t){let e=this.row(t),i=e|0,n=e-i,s=this.C;return[this.x+q(s[i*2],s[i*2+2],n),this.z+q(s[i*2+1],s[i*2+3],n)]}radius(t,e,i=this.R){let n=this.row(e),s=n|0,r=n-s,o=Pc(t)/ct*si,h=(o|0)%si,l=o-(o|0),c=(h+1)%si,u=s*si;return q(q(i[u+h],i[u+c],l),q(i[u+si+h],i[u+si+c],l),r)}wrapFor(t){let e=this.R,i=new Float32Array(e.length),n=Math.ceil(t*.5/zc);for(let s=0;s<yr;s++)for(let r=0;r<si;r++){let o=0,h=e[s*si+r],l=Math.ceil(t*1.1/Math.max(.3,h)/ct*si);for(let c=Math.max(0,s-n);c<=Math.min(yr-1,s+n);c++)for(let u=-l;u<=l;u++){let d=u/si*ct;o=Math.max(o,e[c*si+(r+u+si)%si]*Math.cos(d)-(c!==s?.03:0))}i[s*si+r]=o}return i}branch(t,e,i,n){let s=this.spine,r=1e9;for(let o=2;o<s.length-1;o++){let h=s[o],l=s[o+1],c=l.x-h.x,u=l.y-h.y,d=l.z-h.z,f=et(((t-h.x)*c+(e-h.y)*u+(i-h.z)*d)/(c*c+u*u+d*d)),x=t-h.x-c*f,m=e-h.y-u*f,g=i-h.z-d*f,p=x*x+m*m+g*g;p<r&&(r=p,n.x=x,n.y=m,n.z=g,n.r=q(h.r,l.r,f),n.s=q(h.s,l.s,f))}return n.d=Math.sqrt(r)||1e-4,n}at(t){let e=et(t/.12,0,this.spine.length-1.001),i=e|0,n=e-i,s=this.spine[i],r=this.spine[i+1];return{x:q(s.x,r.x,n),y:q(s.y,r.y,n),z:q(s.z,r.z,n),r:q(s.r,r.r,n)}}settle(t,e,i,n,s=70,r=12){let o=this.terrain,h=this.env,l=e*An,c=[],u=0;for(let D=0;D<t.length-1;D++){let[z,T]=[t[D],t[D+1]],I=Math.hypot(T[0]-z[0],T[1]-z[1],T[2]-z[2]);for(;u<=I;){let L=u/(I||1);c.push(q(z[0],T[0],L),q(z[1],T[1],L),q(z[2],T[2],L)),u+=ti*1.4}u-=I}let d=c.length/3,f=Float64Array.from(c),x=f.slice(),m={},g=new Float64Array(d*3),p=new Float32Array(d),v=D=>{let z=D*3,T=f[z],I=f[z+1],L=f[z+2];{let[O,W]=this.centre(I),J=T-O,it=L-W,lt=Math.hypot(J,it)||1e-4,H=lt-this.radius(Math.atan2(it,J),I,h)-l;H<0&&(T-=J/lt*H,L-=it/lt*H)}{this.branch(T,I,L,m);let O=m.d-m.r*1.04-l;O<0&&(T-=m.x/m.d*O,I-=m.y/m.d*O,L-=m.z/m.d*O)}let U=Math.max(o.groundHeight(T,L),Math.hypot(T-this.x,L-this.z)>2.2?o.height(T,L):-9)+l+(n?n(T,L):0);I<U&&(I=U),f[z]=T,f[z+1]=I,f[z+2]=L},M=(D,z)=>{for(let T=0;T<D;T++){x.set(f);for(let I=2;I<d-3;I++){let L=I*3,U=z*Math.min(1,(I-1)/6);for(let O=0;O<3;O++)f[L+O]=x[L+O]+((x[L+O-3]+x[L+O+3])/2-x[L+O])*U}for(let I=2;I<d;I++)v(I)}};M(s,1),M(r,.5);let y=new Float64Array(d*3),_=new Float64Array(d*3),S=new Float64Array(d*3);for(let D=0;D<d;D++){let z=Math.max(0,D-1)*3,T=Math.min(d-1,D+1)*3,I=D*3,L=f[I],U=f[I+1],O=f[I+2],W=Math.hypot(f[T]-f[z],f[T+1]-f[z+1],f[T+2]-f[z+2])||1;for(let $=0;$<3;$++)_[I+$]=(f[T+$]-f[z+$])/W;let J=0,it=0,lt=0,H=0,X=($,tt,st,j)=>{let at=Math.exp(-Math.max(0,j)/.06);J+=$*at,it+=tt*at,lt+=st*at,H=Math.max(H,at)};{let[$,tt]=this.centre(U),st=L-$,j=O-tt,at=Math.hypot(st,j)||1;U<this.top+.2&&X(st/at,0,j/at,at-this.radius(Math.atan2(j,st),U,h)-l)}this.branch(L,U,O,m),X(m.x/m.d,m.y/m.d,m.z/m.d,m.d-m.r*1.04-l),X(0,1,0,U-o.groundHeight(L,O)-l);let V=Math.hypot(J,it,lt)||1;p[D]=H,y[I]=J/V,y[I+1]=it/V,y[I+2]=lt/V}let R=(D,z,T,I,L,U)=>{let O=0,W=[...U];for(let J=T;J!==I;J+=L){let it=J*3,lt=J===T&&L>0?0:.3*p[J];O=(O+1)*(1-p[J]),z[J]=1/(1+O);for(let V=0;V<3;V++)W[V]+=(y[it+V]-W[V])*lt;let H=W[0]*_[it]+W[1]*_[it+1]+W[2]*_[it+2],X=0;for(let V=0;V<3;V++)W[V]-=H*_[it+V],X+=W[V]**2;X=Math.sqrt(X)||1;for(let V=0;V<3;V++)D[it+V]=W[V]/=X}return W},C=new Float32Array(d),w=new Float32Array(d),b=R(g,C,0,d,1,i);R(S,w,d-1,-1,-1,b);for(let D=0;D<d;D++){let z=D*3,T=w[D]/(w[D]+C[D])*k(0,12,D),I=0;for(let L=0;L<3;L++)g[z+L]=q(g[z+L],S[z+L],T),I+=g[z+L]**2;I=Math.sqrt(I)||1;for(let L=0;L<3;L++)g[z+L]/=I}let A={x:[],y:[],z:[],nx:[],ny:[],nz:[],k:[],n:0},E=0;for(let D=0;D<d-1;D++){let z=D*3,T=Math.hypot(f[z+3]-f[z],f[z+4]-f[z+1],f[z+5]-f[z+2]);for(;E<=T;){let I=E/(T||1),L=(H,X)=>q(H[z+X],H[z+3+X],I),U=L(g,0),O=L(g,1),W=L(g,2),J=L(f,0),it=L(f,1),lt=L(f,2);A.nx.push(U),A.ny.push(O),A.nz.push(W),A.x.push(J-U*l),A.y.push(it-O*l),A.z.push(lt-W*l),A.k.push(q(p[D],p[D+1],I)),A.n++,E+=ti}E-=T}return A}up(t,e,i,n){this.env=this.wrapFor(i);let s=this.terrain,r=i*An,o=t[1],[h,l]=this.centre(this.ground+.5),c=0;for(let L=0;L<24;L++)c=Math.max(c,this.radius(L/24*ct,this.ground+.45,this.env));let u=Math.hypot(t[0]-h,t[2]-l),d=Math.min(c+r,u*.97),f=Math.max(1,i*2.3),x=null,m=1e9;for(let L of[f,f*1.6,f*2.4])for(let U of[1,-1])for(let O of[1,-1]){let W=t[0]-Math.sin(e)*L*U,J=t[2]+Math.cos(e)*L*U,it=Math.hypot(h-W,l-J),lt=(L*U-d*O)/it;if(Math.abs(lt)>=1)continue;let H=Math.atan2(l-J,h-W)+Math.asin(lt),X=Pc(U*(H-e)),V=[];for(let wt=0;wt<X;wt+=.08){let bt=e+U*wt;V.push([W+Math.sin(bt)*U*L,J-Math.cos(bt)*U*L])}let $=W+Math.sin(H)*U*L,tt=J-Math.cos(H)*U*L,st=it*Math.sqrt(1-lt*lt);for(let wt=0;wt<st;wt+=.1)V.push([$+Math.cos(H)*wt,tt+Math.sin(H)*wt]);let j=Math.atan2(-O*Math.cos(H),O*Math.sin(H)),at=Pc(O*(this.a-O*.5-j));at<ct*.9&&(at+=ct);let pt=0;for(let[wt,bt]of V)Math.hypot(wt-h,bt-l)>d+.5&&(pt=Math.max(pt,i+.05-s.still(wt,bt)));let N=X*L+st+at*d*.8+pt*60;N<m&&(m=N,x={pts:V,join:j,turn:at,d:O,bad:pt})}if(!x||x.bad>.3)return null;let g=x.pts.map(([L,U])=>[L,Math.max(s.height(L,U),s.groundHeight(L,U))+r,U]);g[0]=t.slice();let{join:p,turn:v,d:M}=x,y=this.at(this.hub+r),_=y.y+y.r+r+.05,S=g.at(-1)[1];for(let L=0;L<=1;L+=.012){let U=p+M*v*L,O=(L<.3?L*L/.6:L-.15)/.85,W=q(S,_,O),[J,it]=this.centre(W),lt=Math.max(this.radius(U,W,this.env)+r,q(d,0,k(0,.2,L)));g.push([J+Math.cos(U)*lt,W,it+Math.sin(U)*lt])}let R=Math.cos(this.a),C=Math.sin(this.a),w=(L,U,O)=>{let W=this.at(L);g.push([W.x-C*U,W.y+O,W.z+R*U])},b=Math.max(1.15,i*3.2),A=M,E=this.hub+r+.5,D=(L,U=1)=>this.at(L).r+r*U;w(E-.1,-A*.05,D(E)),E+=Math.max(.35,i),w(E,0,D(E)),E+=i*.9;let z=.95+i*.9;for(let L=0;L<2;L++){let U=D(E);w(E,A*U*.8,U*.55),w(E,A*U,-.15);for(let O=0;O<=10;O++){let W=O/10*Math.PI;w(E+b/2-Math.cos(W)*b/2,A*(U+.02),-z-Math.sin(W)*b*.5+b*.35)}E+=b,w(E,A*D(E),-.15),w(E,A*D(E)*.8,D(E)*.55),w(E,0,D(E)),A=-A}let T=D(E),I=1+i*.5;return w(E,A*T*.8,T*.55),w(E,A*(T+.02),-.2),w(E+.02,A*(T+.02),-I*.6),w(E+.05,A*(T+.14),-I),w(E+.1,A*(T+.5),-I-.34),w(E+.18,A*(T+1.05),-I-.46),w(E+.3,A*(T+1.55),-I-.5),this.side=A,this.settle(g,i,[0,1,0],n,60)}down(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=this.terrain,o=n*An,h=Math.atan2(e[2],e[0]),l=-9,c=h;for(let _=0;_<32;_++){let S=_/32*ct,R=9;for(let w=.6;w<5;w+=.3)R=Math.min(R,r.still(t[0]+Math.cos(S)*w,t[2]+Math.sin(S)*w));let C=Math.min(R-n,1.2)*2+Math.cos(S-h)*.9+(s==null?0:Math.cos(S-s)*.8);C>l&&(l=C,c=S)}let u=Math.cos(c),d=Math.sin(c),f=1.5+n*1.4,x=t[0]+u*f,m=t[2]+d*f,g=r.height(x,m)+o,p=t[1]-g,v=p*.9,M=f*1.5,y=[];for(let _=0;_<=1;_+=.02){let S=_*_,R=S*_,C=2*R-3*S+1,w=R-2*S+_,b=3*S-2*R,A=R-S;y.push([C*t[0]+w*e[0]*v+b*x+A*u*M,C*t[1]+w*e[1]*v+b*g,C*t[2]+w*e[2]*v+b*m+A*d*M])}for(let _=.1;_<1.6;_+=.1)y.push([x+u*_,r.height(x+u*_,m+d*_)+o,m+d*_]);return this.settle(y,n,i,null,30)}lunge(t,e,i,n,s){this.env||(this.env=this.wrapFor(n));let r=[],o=s[0]-t[0],h=s[1]-t[1],l=s[2]-t[2],c=Math.hypot(o,h,l)||1,u=c*.8;for(let d=0;d<=1.001;d+=.05){let f=d*d,x=f*d,m=x-2*f+d,g=3*f-2*x,p=x-f;r.push([t[0]+g*o+m*e[0]*u+p*o/c*u,t[1]+g*h+m*e[1]*u+p*h/c*u*.6,t[2]+g*l+m*e[2]*u+p*l/c*u])}return this.settle(r,n,i,null,8,2)}};function mf(a,t){let e=[...a.trees,...a.solids],i=[],n=[];for(let s of a.trees){if(Math.hypot(s.x,s.z)>Le-12||s.r>1.3||Me(s.x,s.z)<7||Gi(s.x,s.z)<2.5)continue;let r=9;for(let l of e){let c=Math.hypot(l.x-s.x,l.z-s.z);c>.01&&(r=Math.min(r,c-l.r-s.r*1.4))}if(r<1.9)continue;let o=0,h=-9;for(let l=0;l<48;l++){let c=l/48*ct,u=9;for(let d=1.5;d<=8.5;d+=.4)for(let f of e)Math.hypot(f.x-s.x,f.z-s.z)>.01&&(u=Math.min(u,Math.hypot(f.x-s.x-Math.cos(c)*d,f.z-s.z-Math.sin(c)*d)-f.r));u>h&&(h=u,o=c)}h<1.7||n.push({o:s,way:o,d:Math.hypot(s.x+9,s.z-5)-Math.min(h,3)*2})}n.sort((s,r)=>s.d-r.d);for(let s of n)i.length<3&&i.every(r=>Math.hypot(r.x-s.o.x,r.z-s.o.z)>17)&&i.push(new Dc(a,s.o,t[s.o.kind],s.way));return i}var gf=a=>bs(a.spine.map(t=>({...t})),12,.5,.035);async function vf(a,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new Kr,r=0,o=i.length+n.length+2,h=x=>(t(++r/o),x),l=[...i,...n].map(x=>s.loadAsync(`${a}${x}.webp`).then(m=>{/^(fern|rock|log|stump)_/.test(x)&&(m.flipY=!1),m.wrapS=m.wrapT=Hi,m.anisotropy=4,i.includes(x)&&(m.colorSpace=He),e[x]=h(m)})),c=(x,m)=>fetch(a+x).then(g=>{if(!g.ok)throw new Error(`${x}: ${g.status}`);return g[m]()}).then(h),[u,d]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...l]),f={};for(let[x,m]of Object.entries(u)){let g=new Bt,p=new Int16Array(d,m.p,m.n*3),v=new Float32Array(m.n*3);for(let M=0;M<v.length;M++)v[M]=p[M]/32767*m.size;g.setAttribute("position",new ee(v,3)),g.setAttribute("normal",new ee(Float32Array.from(new Int8Array(d,m.q,m.n*3),M=>M/127),3)),g.setAttribute("uv",new ee(new Uint16Array(d,m.u,m.n*2),2,!0)),g.setIndex(new ee(new Uint16Array(d,m.i,m.tris*3),1)),g.userData=m,f[x]=g}return{tex:e,props:f}}var Uc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,r=0,o=0,h=1){let l=new Wt,c=new gi().setFromAxisAngle(new G(Math.cos(o),0,Math.sin(o)),r);c.multiply(new gi().setFromAxisAngle(new G(0,1,0),s)),l.compose(new G(t,e,i),c,new G(n,n*h,n)),this.items.push({x:t,z:i,m:l})}build(t){if(!this.items.length)return this;let e=this.mesh=new Ze(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let r=(this.reach*i)**2,o=0,h=this.mesh.instanceMatrix.array;for(let l=0;l<this.items.length;l++){let c=this.items[l];if((c.x-t)**2+(c.z-e)**2>r||n<1&&!this.keep&&l*.618034%1>n)continue;let u=c.x-s.x,d=c.z-s.z,f=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-f||u*s.rx+d*s.rz<-f||u*s.fx+d*s.fz<-f||c.m.toArray(h,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function Rh(a,t,e,{length:i,width:n,rise:s,droop:r,stem:o}){let h=[],l=[],c=[],u=a%2,d=a<2?1:0,f=5;for(let m=0;m<t;m++){let g=m*2.39996+e.range(-.3,.3),p=m/t,v=s*(1.15-p*.55)*e.range(.8,1.15),M=i*e.range(.72,1.1),y=n*M,_=o*(.45+p*.8),S=Math.cos(g),R=Math.sin(g),C=e.range(-.35,.35),w=h.length/3,b=.02,A=0,E=1.35-p*.3;for(let z=0;z<5;z++)b+=Math.cos(E)*_/5,A+=Math.sin(E)*v/4,E-=.1;for(let[z,T]of[[0,.035],[1,.022]])for(let I of[-1,1]){let L=b*z,U=A*z*(1+.25*Math.sin(z*3));h.push(S*L-R*I*T,U,R*L+S*I*T),l.push((u+.5+I*.008)/2,(d+.12+z*.05)/2)}c.push(w,w+1,w+2,w+1,w+3,w+2);let D=h.length/3;E=.5-p*.5;for(let z=0;z<=f;z++){let T=z/f;for(let I=-1;I<=1;I++){let L=I*y/2,U=Math.abs(I)*y*.13+I*C*y*.3+(I?Math.sin(T*9+m)*y*.03:0);h.push(S*b-R*L,A+U,R*b+S*L),l.push((u+.5+I*.49)/2,(d+.008+T*.984)/2)}b+=Math.cos(E)*M/f,A+=Math.sin(E)*M/f,E-=r/f*(1+T)}for(let z=0;z<f;z++)for(let T=0;T<2;T++){let I=D+z*3+T;c.push(I,I+3,I+1,I+1,I+3,I+4)}}let x=new Bt;return x.setAttribute("position",new St(h,3)),x.setAttribute("uv",new St(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function Lc(a){let t=Pe(a),e=4+Math.floor(t()*3),i=t()*ct,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],r=[],o=[],h=[];s.forEach((c,u)=>{let d=Math.exp(-Math.max(0,c)/1.5),f=It(c*.12,a)*1.1*k(1,14,c),x=It(c*.12,a+40)*1.1*k(1,14,c);for(let m=0;m<=n;m++){let g=m/n*ct,p=Math.pow(.5+.5*Math.cos(g*e+i+Math.sin(g)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+It(Math.cos(g)*1.6+a,Math.sin(g)*1.6+c*.35)*.13)+d*(.12+p*.75);if(r.push(Math.cos(g)*v+f,c,Math.sin(g)*v+x),o.push(m/n*3,c/2.4),u<s.length-1&&m<n){let M=u*(n+1)+m;h.push(M,M+n+1,M+1,M+1,M+n+1,M+n+2)}}});let l=new Bt;return l.setAttribute("position",new St(r,3)),l.setAttribute("uv",new St(o,2)),l.setIndex(h),l.computeVertexNormals(),l}function xf(a,t,e,i){let n=Pe(i),s=[];for(let r=0;r<a;r++){let o=n()*ct,h=new Ye(t,t,1,2),l=h.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,-Math.abs(l.getY(c))*.25);h.translate(0,t*.45,0),h.rotateX(n.range(.9,1.75)),h.rotateY(o+Math.PI/2),h.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(h)}return Tn(s)}var Mr=34;function L1(a){let t=Pe(3),e=[],i=[],n=[],s=[];for(let d=0;d<7;d++){let f=d/7*ct+t()*.8,x=t()*.13,m=t.range(.6,1.1),g=t.range(.022,.038),p=t.range(.2,.62),v=Math.cos(f),M=Math.sin(f),y=e.length/3;for(let _=0;_<=3;_++)for(let S of _<3?[-1,1]:[0]){let R=_/3,C=x+p*R*R*m,w=g*(1-R*.55)*S;e.push(v*C-M*w,m*R*(1-p*R*.25),M*C+v*w),i.push(d/7,R),n.push(v*.5,.85,M*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let r=new ms;r.setAttribute("position",new St(e,3)),r.setAttribute("normal",new St(n,3)),r.setAttribute("uv",new St(i,2)),r.setIndex(s);let o=7200,h=new Float32Array(o*4);for(let d=0;d<o;d++)h[d*4]=d*.7548776662%1*Mr,h[d*4+1]=d*.569840291%1*Mr,h[d*4+2]=t()*ct,h[d*4+3]=t.range(.55,1.15);r.setAttribute("aSeed",new ci(h,4)),r.instanceCount=o;let l={value:new ne},c=ce(new hn({side:fe}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:l},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${Mr}.) - ${Mr/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${Mr/2}., ${Mr/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Jt(r,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:l,max:o},u}var Ch=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=Pe(21),r=e,o=(E,D)=>r.groundHeight(E,D),h=(...E)=>{let D=new Uc(...E);return this.sets.push(D),D},l=(E,D,z)=>r.trees.every(T=>Math.hypot(T.x-E,T.z-D)>T.r+z)&&r.rocks.every(T=>Math.hypot(T.x-E,T.z-D)>T.r*.8+z*.4),c=ce(new he({map:i.fern_d,normalMap:i.fern_n,side:fe,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(E=>h(n[`fern${E}`],c,33)),d=ce(new he({map:i.leaves_d,normalMap:i.leaves_n,side:fe,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[Rh(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),Rh(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),Rh(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),Rh(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(E=>h(E,d,34));for(let E of r.cover){for(let D=0;D<17;D++){let z=D*2.4,T=Math.sqrt(D/17)*E.r,I=E.x+Math.cos(z)*T,L=E.z+Math.sin(z)*T;u[D%2].add(I,o(I,L)-.05,L,s.range(4,5.6),s()*ct,s()*.12,s()*ct,1.35)}for(let D=0;D<4;D++){let z=s()*ct,T=E.x+Math.cos(z)*E.r*.9,I=E.z+Math.sin(z)*E.r*.9;x[3].add(T,o(T,I)-.04,I,s.range(.9,1.25),s()*ct)}}for(let E=0;E<2600;E++){let D=s()*ct,z=E<620,T=Math.sqrt(s())*(Le+11),I=1.7+Math.pow(s(),1.4)*9,L=Math.cos(D)*T,U=Math.sin(D)*T;if(z){let lt=s()*4|0,H=s.range(-1,1);L=lt<2?H*(ge.x+4):(lt===2?1:-1)*(ge.x+I),U=lt<2?(lt?1:-1)*(ge.z+I):H*(ge.z+4)}let O=Ti(L,U),W=Yn(L*.1+11,U*.1,2);if(O<1.5||Ss(L,U)<.35||!l(L,U,.35)||!z&&W<.02&&s()>.1)continue;let J=s(),it=O<3?.62:1;if(J<.42)u[s()*4|0].add(L,o(L,U)-.04,U,s.range(1.9,4)*it,s()*ct,s()*.2,s()*ct);else{let lt=J<.62?0:J<.74?1:J<.9?2:3;x[lt].add(L,o(L,U)-.04,U,s.range(.6,1.2)*it,s()*ct,s()*.15,s()*ct)}}for(let E=0;E<90;E++){let D=s.range(-ge.x,ge.x),z=s.range(-ge.z,ge.z);Ti(D,z)>-.8||Ss(D,z)<.3||(E%3?u[2+E%2].add(D,o(D,z)-.03,z,s.range(.7,1.35),s()*ct,0,0,.8):x[2].add(D,o(D,z)-.02,z,s.range(.22,.4),s()*ct))}let m=ce(new hn({map:i.litter,side:fe,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b, e = b * (1. - smoothstep(.3, .7, t.b)); vec3 m = vec3(d.x * b * .22, e * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); m.y -= max(0., r.y - .012) * smoothstep(.02, .24, t.b); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:m,shapes:[]};for(let E=0;E<4;E++){let D=new Ye(1,1,3,3),z=D.attributes.position,T=D.attributes.uv;D.rotateX(-Math.PI/2);for(let L=0;L<z.count;L++){let U=z.getX(L),O=z.getZ(L);z.setY(L,(U*U*1.1+O*O*.5)*(E%2?.75:.35)+.02),T.setXY(L,(T.getX(L)+E%2)/2,(T.getY(L)+(E>>1))/2)}D.computeVertexNormals(),this.litter.shapes.push(D);let I=h(D,m,24,!1);for(let L=0;L<1e3;L++){let U=L<200,O=U?s.range(-ge.x-2,ge.x+2):s.range(-Le,Le),W=U?s.range(-ge.z-2,ge.z+2):s.range(-Le,Le);Ss(O,W)<.3||I.add(O,r.height(O,W)+.015,W,s.range(.24,.6),s()*ct,s()*.3,s()*ct)}}let g=ce(new he({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:Es(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".02","1.6")}),p=[0,1,2,3,4].map(E=>h(n[`rock${E}`],g,44));for(let E of r.rocks){let D=n[`rock${E.kind}`].userData,z=E.r/((D.hi[0]-D.lo[0]+D.hi[2]-D.lo[2])/4);p[E.kind].add(E.x,o(E.x,E.z)-D.lo[1]*z*.55-(E.r<.6?E.r*.45:0),E.z,z,E.turn),p[E.kind].items.at(-1).low=E.low}let v=E=>ce(new he({map:i[`${E}_d`],normalMap:i[`${E}_n`],roughness:.9}),{tag:E,cut:!0,uniforms:Es(i),fragmentHead:mr.replace("varying vec2 vJ;",""),color:gr(".1")}),M=h(n.log,v("log"),46),y=h(n.stump,v("stump"),46);for(let E of r.logs){let D=(E.stump?n.stump:n.log).userData,z=E.stump?2.6/Math.max(D.hi[0]-D.lo[0],.1):E.scale;(E.stump?y:M).add(E.x,o(E.x,E.z)-D.lo[1]*z-.12,E.z,z,E.turn)}let _=xr(i),S=[Lc(4),Lc(9),Lc(15)],R=S.map(E=>h(E,_,60));r.perches=mf(r,S);let C=ce(new he({map:i.leafbranch,side:fe,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),w=h(xf(34,5.4,9,8),C,60,!1),b=h(xf(5,2.6,1.6,31),C,44);for(let E of r.trees)if(R[E.kind].add(E.x,o(E.x,E.z),E.z,E.r,E.turn,0,0,E.tall/Math.max(.8,E.r*.8)),R[E.kind].keep=!0,w.add(E.x,17+s()*3,E.z,s.range(.9,1.3),s()*ct),s()<.5){let D=[E.x+s.range(-.4,.4),s.range(2.5,6),E.z+s.range(-.4,.4),s.range(.7,1.1),s()*ct];r.perches.some(z=>z.o===E)||b.add(...D)}r.solidify([M,y,...p,...R].flatMap(E=>E.items.map(D=>({geometry:E.geometry,matrix:D.m,low:D.low}))));for(let E of r.perches){let D=new Jt(gf(E),xr(i,".2",!0,"vine"));D.castShadow=D.receiveShadow=!0,t.add(D);let z=E.at(8),T=E.at(7.3);b.add(z.x,z.y-.1,z.z,.62,E.a),b.add(T.x,T.y+.1,T.z,.42,E.a+2),b.keep=!0}this.crown=w,[M,y,w,...p].forEach(E=>{E.keep=!0});let A=[];if(r.trees.forEach((E,D)=>{let z=r.trees[D+1];if(!z||D>46)return;let T=Math.hypot(E.x-z.x,E.z-z.z);if(T>24||T<4)return;let I=[],L=s.range(8,13),U=s.range(8,13),O=s.range(2,4.4);if(!(Ti((E.x+z.x)/2,(E.z+z.z)/2)<0)){for(let W=0;W<=22;W++){let J=W/22;I.push({x:E.x+(z.x-E.x)*J+It(J*5,D)*.5,z:E.z+(z.z-E.z)*J+It(J*5,D+9)*.5,y:L+(U-L)*J-Math.sin(J*Math.PI)*O,r:.1+.05*It(J*6,D)})}A.push(bs(I,5,.8))}}),A.length){let E=new Jt(Tn(A),xr(i,".2",!0,"vine"));E.castShadow=!0,t.add(E)}this.grass=L1(i),t.add(this.grass),this.sets.forEach(E=>E.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let r=n.matrixWorld.elements,o=Math.hypot(r[8],r[10]),h=Math.tan(n.fov*Math.PI/360),l=o<.6,c=Math.atan(h*n.aspect*(1+h*1.2)),u=Math.atan2(-r[8],-r[10]);if(!s&&Math.hypot(r[12]-this.cx,r[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(qt(u-this.yaw))<.1&&l===this.steep)return;this.x=t,this.z=e,this.cx=r[12],this.cz=r[14],this.yaw=u,this.steep=l;let d=y=>[Math.sin(y),Math.cos(y)],[f,x]=l?[0,0]:d(u+Math.PI/2-c),[m,g]=l?[0,0]:d(u-Math.PI/2+c),[p,v]=l?[0,0]:d(u),M={x:r[12],z:r[14],lx:f,lz:x,rx:m,rz:g,fx:p,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,M)}};var wi=a=>new $t(a),da={clear:{sun:wi(16770996),power:5.4,dir:[-.42,1,.34],sky:wi(12179124),earth:wi(4867110),fill:2.3,env:.62,haze:wi(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:wi(14477542),power:2.5,dir:[-.3,1,.3],sky:wi(11979720),earth:wi(4014128),fill:3.2,env:.95,haze:wi(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:wi(16756848),power:5.2,dir:[.86,1,.5],sky:wi(10726344),earth:wi(4865072),fill:2.15,env:.5,haze:wi(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:wi(16767396),power:4.3,dir:[-.74,1,-.3],sky:wi(12833743),earth:wi(4670768),fill:2.35,env:.6,haze:wi(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},jn=["clear","rain","dusk","mist"],U1=62,F1=26,Fc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${En}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function yf(a,t){let e=new ms,i=Pe(t),n=new Float32Array(a*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<a;s++)n[s*4+3]=(s+.5)/a;return e.setAttribute("position",new St([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new ci(n,4)),e}var Ih=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...da.clear,dir:[...da.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=da.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:te.uTime,uHeight:te.uHeight,uRain:te.uRain,uSoak:te.uSoak,uAt:{value:new G},uBox:{value:26},uTint:{value:new $t(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Jt(yf(1500,31),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${Fc}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y);
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }"})),6),this.splashes=s(new Jt(yf(460,47),new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:fe,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${Fc}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let r=46,o=Pe(77),h=new Float32Array(r*3).map(()=>o()),l=new Bt;l.setAttribute("position",new ee(h,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new Ki(l,new Ce({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:Qi,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${Fc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return jn[this.i]}open(t){this.i=(t%jn.length+jn.length)%jn.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=da[jn[t]],s=da[jn[e]],r=this.now;for(let o in n){let h=n[o];if(h.isColor)r[o].lerpColors(h,s[o],i);else if(o==="dir")for(let l=0;l<3;l++)r.dir[l]=q(h[l],s.dir[l],i);else r[o]=q(h,s[o],i)}r.rain=n.rain?1-k(0,.55,i)*(1-s.rain):s.rain*k(.35,1,i)}update(t,e,i){this.t+=t;let n=et((this.t-U1)/F1);this.blend(this.i,(this.i+1)%jn.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%jn.length,this.t=0),this.wet=this.now.rain>this.wet?_t(this.wet,this.now.rain,.22,t):_t(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=te;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),ca.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=k(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var $n=(a,t,e,i=e)=>(n,s,r)=>{let o=t[0]-a[0],h=t[1]-a[1],l=t[2]-a[2],c=et(((n-a[0])*o+(s-a[1])*h+(r-a[2])*l)/(o*o+h*h+l*l));return Math.hypot(n-a[0]-o*c,s-a[1]-h*c,r-a[2]-l*c)-q(e,i,c)},Ue=(a,t,e=0)=>(i,n,s)=>{n-=a[1],s-=a[2];let r=Math.cos(e),o=Math.sin(e),h=r*n-o*s,l=o*n+r*s;i-=a[0];let c=Math.hypot(i/t[0],h/t[1],l/t[2]),u=Math.hypot(i/t[0]**2,h/t[1]**2,l/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Ee=(a,t,e)=>{let i=et(.5+.5*(t-a)/e);return q(t,a,i)-e*i*(1-i)},nn=a=>[a(1),a(-1)],Ni=(a,t,e)=>[q(a[0],t[0],e),q(a[1],t[1],e),q(a[2],t[2],e)];function Lh(...a){let t=Vc(...a),e;do e=t.next();while(!e.done);return e.value}function*Vc(a,t,e,i,n){let s=e.map((m,g)=>Math.ceil((i[g]-m)/n)+1),r=(m,g,p)=>(p*s[1]+g)*s[0]+m,o=new Float32Array(s[0]*s[1]*s[2]);for(let m=0;m<s[2];m++){yield;for(let g=0;g<s[1];g++)for(let p=0;p<s[0];p++)o[r(p,g,m)]=a(e[0]+p*n,e[1]+g*n,e[2]+m*n)}let h=new Int32Array(o.length).fill(-1),l=[],c=[],u=[],d=[];for(let m=0;m<s[2]-1;m++)for(let g=0;g<s[1]-1;g++)for(let p=0;p<s[0]-1;p++){!p&&!(g&7)&&(yield);let v=0,M=0,y=0,_=0,S=(E,D)=>{let z=o[r(p+E[0],g+E[1],m+E[2])],T=o[r(p+D[0],g+D[1],m+D[2])];if(z<0==T<0)return;let I=z/(z-T);v+=q(E[0],D[0],I),M+=q(E[1],D[1],I),y+=q(E[2],D[2],I),_++};for(let E=0;E<2;E++)for(let D=0;D<2;D++)S([0,E,D],[1,E,D]),S([E,0,D],[E,1,D]),S([E,D,0],[E,D,1]);if(!_)continue;let R=e[0]+(p+v/_)*n,C=e[1]+(g+M/_)*n,w=e[2]+(m+y/_)*n,b=n*.6;h[r(p,g,m)]=l.length/3,l.push(R,C,w),c.push(...t(R,C,w));let A=new G(a(R+b,C,w)-a(R-b,C,w),a(R,C+b,w)-a(R,C-b,w),a(R,C,w+b)-a(R,C,w-b)).normalize();u.push(A.x,A.y,A.z)}let f=(m,g,p,v,M)=>{m<0||g<0||p<0||v<0||(M?d.push(m,p,g,m,v,p):d.push(m,g,p,m,p,v))};for(let m=1;m<s[2]-1;m++)for(let g=1;g<s[1]-1;g++)for(let p=1;p<s[0]-1;p++){let v=o[r(p,g,m)]<0;v!==o[r(p+1,g,m)]<0&&f(h[r(p,g-1,m-1)],h[r(p,g,m-1)],h[r(p,g,m)],h[r(p,g-1,m)],!v),v!==o[r(p,g+1,m)]<0&&f(h[r(p-1,g,m-1)],h[r(p-1,g,m)],h[r(p,g,m)],h[r(p,g,m-1)],!v),v!==o[r(p,g,m+1)]<0&&f(h[r(p-1,g-1,m)],h[r(p,g-1,m)],h[r(p,g,m)],h[r(p-1,g,m)],!v)}let x=new Bt;return x.setAttribute("position",new St(l,3)),x.setAttribute("normal",new St(u,3)),x.setAttribute("color",new St(c,3)),x.setIndex(d),x}var br=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:r,layers:o=0}={}){let h=t.attributes.position,l=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:h.count},(d,f)=>f);for(let d of[].concat(e))for(let f=0;f<=o;f++){let x=this.p.length/3,m=o?f/o:0;for(let v=0;v<h.count;v++){let M=h.getX(v),y=h.getY(v),_=h.getZ(v),S=l.getX(v),R=l.getY(v),C=l.getZ(v),w=r&&f?r(M,y,_)*m:0;this.p.push(M+S*w,y+(R-.25*m)*w,_+(C-.9*m)*w),this.n.push(S,R,C),this.c.push(...n?n(M,y,_,S,R,C):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,m);let b=s?.(M,y,_);b?(this.b.push(b[0],b[1],0,0),this.w.push(1-b[2],b[2],0,0)):(this.b.push(d,0,0,0),this.w.push(1,0,0,0))}let g=f?f%(o>6?3:2)?2:1:0,p=this.i[g];if(f&&r)for(let v=0;v<u.length;v+=3)r(h.getX(u[v]),h.getY(u[v]),h.getZ(u[v]))>.002&&p.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)p.push(x+v)}return this}done(){let t=new Bt,e=(r,o)=>new St(r,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new us(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(r=>r.length);return t.userData.coats=[i,i+n,i+n+s],t}};function bi(a,t,e=1,i=9){let n=[],s=[],r=[],o=i>8?10:4,h=f=>{let x=et(f)*(t.length-1),m=Math.min(t.length-2,x|0),g=x-m;return q(t[m],t[m+1],g*g*(3-2*g))},l=(f,x,m)=>{for(let g=0;g<=i;g++){let p=g/i*ct;n.push(Math.cos(p)*x,Math.sin(p)*x*e,f),s.push(Math.cos(p),Math.sin(p)/e,m)}};for(let f of[1,.7,.35])l(-t[0]*f*.95,t[0]*Math.sqrt(1-(f*.98)**2),-f*1.6);for(let f=0;f<=o;f++)l(a*f/o,h(f/o),(h(f/o-.05)-h(f/o+.05))/(a*.1));let c=t[t.length-1];for(let f of[.35,.7,1])l(a+c*f*.95,c*Math.sqrt(1-(f*.98)**2),f*1.6);let u=o+7;for(let f=0;f<u-1;f++)for(let x=0;x<i;x++){let m=f*(i+1)+x,g=m+i+1;r.push(m,m+1,g,m+1,g+1,g)}let d=new Bt;return d.setAttribute("position",new St(n,3)),d.setAttribute("normal",new St(s,3)),d.setIndex(r),d.normalizeNormals(),d}function Sr(a,t,e,i){let n=[];for(let[s,r,o=0]of a){let h=bi(r,[t*1.15,t,t*.8,t*i],.8,6);h.rotateX(.05),h.rotateY(s),h.translate(Math.sin(s)*o,0,o),n.push(h)}if(e){let s=[],r=[],o=[];for(let l=0;l<a.length-1;l++){let[c,u]=a[l],[d,f]=a[l+1],x=s.length/3,m=(c+d)/2,g=Math.min(u,f)*e*.82;for(let p of[.002,-.002])for(let[v,M]of[[0,0],[c,u*e],[m,g],[d,f*e]])s.push(Math.sin(v)*M,p,Math.cos(v)*M),r.push(0,Math.sign(p),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let h=new Bt;h.setAttribute("position",new St(s,3)),h.setAttribute("normal",new St(r,3)),h.setIndex(o),n.push(h)}return n}function Uh(a,t,e,i,n){let s=new Ji(a,18,14),r=s.attributes.normal,o=new Float32Array(r.count*3);for(let h=0;h<r.count;h++)o[h*3]=r.getX(h)*e*.5+.5,o[h*3+1]=r.getY(h)*.5+.5,o[h*3+2]=r.getZ(h)*.5+.5;return s.setAttribute("color",new ee(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var wf=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,fa={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:wf},bf=.275,Sf=.28,Ef=.145,Tf=.115,Af=.13;function N1(){let a=new br,t=Ue([0,-.004,.05],[.118,.092,.165],-.05),e=Ue([0,-.008,.22],[.142,.1,.155]),i=Ue([0,.018,.345],[.132,.07,.135],.1),n=Ue([0,.012,.438],[.078,.046,.066],.16),s=Ue([0,-.022,.36],[.118,.046,.125]),r=nn(M=>Ue([M*.086,.068,.342],[.0505,.0465,.053])),o=nn(M=>Ue([M*.07,-.005,-.03],[.062,.06,.085])),h=(M,y,_)=>{let S=Ee(t(M,y,_),e(M,y,_),.09);S=Ee(S,i(M,y,_),.06),S=Ee(S,n(M,y,_),.05),S=Ee(S,s(M,y,_),.035);for(let C of r)S=Ee(S,C(M,y,_),.022);for(let C of o)S=Ee(S,C(M,y,_),.04);let R=Math.abs(M);return S-=.0055*Math.exp(-(((R-.098-.02*Math.sin(_*9))/.011)**2))*k(.02,.05,y)*k(-.06,0,_)*k(.3,.26,_),S+=.006*Math.exp(-(((y+.006-.02*k(.42,.27,_))/.006)**2))*k(.24,.29,_),S-=.004*Math.exp(-(((Math.hypot(R-.132,y-.016,_-.262)-.02)/.006)**2)),S+It(M*34,_*34+y*20)*.0016},l=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],d=[.62,.52,.32],f=[.36,.1,.016],x=(M,y,_)=>{let S=Math.abs(M),R=It(M*30+7,_*30+y*22),C=.098+.02*Math.sin(_*9),w=Ni(l,c,et(.35+R*.45+It(M*9,_*9)*.4));w=Ni(w,f,k(C-.004,C+.018,S)*k(.3,.26,_)*k(.085,.06,y)),w=Ni(w,[.72,.4,.09],Math.exp(-(((S-C)/.01)**2))*k(.02,.045,y)*k(-.06,0,_)*k(.3,.27,_));let b=k(0,-.045,y+R*.012);w=Ni(w,d,b),w=Ni(w,[.3,.16,.06],b*k(.25,.5,It(M*26,_*26))*.5);let A=-.006+.02*k(.42,.27,_),E=Math.exp(-(((y-A-.036+.05*k(.32,.2,_))/.02)**2))*k(.17,.21,_)*k(.47,.44,_)*k(.06,.085,S+k(.38,.45,_)*.05);return w=Ni(w,u,E*.92),w=Ni(w,[.74,.6,.33],Math.exp(-(((y-A-.011)/.008)**2))*k(.2,.25,_)),w=Ni(w,u,Math.exp(-(((y-A)/.0045)**2))*k(.25,.3,_)),Math.hypot(S-.132,y-.016,_-.262)<.019&&(w=[.33,.13,.035]),Math.hypot(S-.03,y-.042,_-.478)<.009&&(w=[.015,.006,.003]),w};a.add(Lh(h,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(M,y,_)=>{let S=k(0,-.05,y)*k(.16,.25,_)*k(.46,.38,_)*k(.13,.06,Math.abs(M));return S>.01?[0,1,S]:null}}),nn(M=>a.add(Uh(.0405,[.0985,.0735,.354],M,1.02,.22),2,1));let m=(M,y,_,S,R)=>Ni(Ni(l,c,.5+.5*It(_*30,M*40)),d,k(-.1,-.75,R)),g=()=>[.6,.3,.07],p=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];a.add(bi(bf,[.056,.072,.066,.034],.9,12),[3,10],2,{color:m}),a.add(bi(Sf,[.032,.05,.043,.021],.92,11),[4,11],2,{color:m}),a.add(bi(Ef,[.021,.0185,.017],.85),[5,12],2,{color:m});for(let M of Sr(p,.0082,.74,1.15))a.add(M,[6,13],3,{color:g});a.add(bi(Tf,[.036,.038,.025],1,10),[7,14],2,{color:m}),a.add(bi(Af,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:m});for(let M of Sr(v,.0085,0,1.3))a.add(M,[9,16],3,{color:g});return a.done()}var k1=()=>ce(new he({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...fa,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),kc=.115,Bc=.125,Oc=.085,Hc=.1,Mf={chest:[0,.185,-.02],head:[0,.2,.2]};function B1(){let a=new br,t=Ue([0,.185,-.19],[.128,.137,.205],.05),e=Ue([0,.172,.06],[.1,.108,.19],-.05),i=$n([0,.185,.12],[0,.2,.26],.085,.07),n=Ue([0,.206,.285],[.073,.07,.11],.12),s=$n([0,.194,.33],[0,.172,.452],.05,.0225),r=nn(p=>Ue([p*.034,.172,.345],[.036,.034,.06])),o=nn(p=>Ue([p*.045,.232,.305],[.024,.02,.035])),h=Ue([0,.215,-.09],[.095,.098,.2]),l=(p,v,M)=>{let y=Ee(t(p,v,M),e(p,v,M),.1);y=Ee(y,h(p,v,M),.06),y=Ee(y,i(p,v,M),.05),y=Ee(y,n(p,v,M),.04),y=Ee(y,s(p,v,M),.035);for(let _ of r)y=Ee(y,_(p,v,M),.02);for(let _ of o)y=Ee(y,_(p,v,M),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*k(.36,.4,M),y+It(p*30,M*24+v*26)*.0022},c=(p,v,M,y)=>{let _=It(p*34,M*22+v*30),S=k(.08,0,Math.abs(p))*k(.24,.3,v);return Ni(Ni([.27,.148,.068],[.12,.06,.027],et(S*.75+.22+_*.3)),[.52,.42,.3],y)},u=(p,v,M)=>M>.462&&v>.158?[.85,.34,.29]:M>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(p)-.052,v-.222,M-.33)<.021?[.03,.014,.008]:c(p,v,M,Math.max(k(.13,.075,v),k(.17,.15,v)*k(.28,.34,M))),d=(p,v,M)=>M>.452?0:q(.031,.0075,k(.13,.37,M))*(1-.3*k(.12,.07,v))*(Math.hypot(Math.abs(p)-.054,v-.222,M-.332)<.025?0:1),f=(p,v,M)=>M<.1?[0,1,k(-.14,.06,M)]:[1,2,k(.12,.25,M)];a.add(Lh(l,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:f,fur:d,layers:9}),nn(p=>a.add(Uh(.0225,[.0545,.224,.332],p,1.15,.2),2,1)),nn(p=>{let v=[],M=[],y=[],_=[];for(let w of[1,-1]){let b=v.length/3;for(let A=0;A<=8;A++)for(let E=0;E<14;E++){let D=A/8,z=E/14*ct,T=Math.cos(z)*D*.043,I=Math.sin(z)*D*.053+.042,L=.03*D*D*(1+.3*Math.cos(z));if(v.push(T,I,L+w*.0015),M.push(-Math.cos(z)*D*.9*w,-Math.sin(z)*D*.9*w,w),_.push(...Ni([.4,.165,.125],[.17,.082,.05],(w<0?.75:0)+.25*k(.75,1,D))),A<8){let U=b+A*14+E,O=b+A*14+(E+1)%14;w>0?y.push(U,U+14,O,O,U+14,O+14):y.push(U,O,U+14,O,O+14,U+14)}}}let C=new Bt;C.setAttribute("position",new St(v,3)),C.setAttribute("normal",new St(M,3)),C.setAttribute("color",new St(_,3)),C.setIndex(y),C.normalizeNormals(),C.rotateX(-.32),C.rotateZ(-p*.42),C.rotateY(p*.72),C.translate(p*.046,.245,.232),a.add(C,3,2)}),nn(p=>{for(let v=0;v<9;v++){let M=v%3,y=.1+.05*(v*7%5)/4,_=.55+v%4*.24,S=(M-1)*.3,R=[],C=[],w=[];for(let A=0;A<=6;A++){let E=A/6,D=y*E,z=p*(.022+Math.sin(_)*D),T=.176+M*.008+Math.sin(S)*D-E*E*.022,I=.43-M*.008-v*.002+Math.cos(_)*D*.5-E*E*.03,L=q(.0014,4e-4,E);if(R.push(z,T+L,I,z,T-L,I),C.push(0,1,0,0,1,0),A<6){let U=A*2;w.push(U,U+1,U+2,U+1,U+3,U+2,U,U+2,U+1,U+1,U+2,U+3)}}let b=new Bt;b.setAttribute("position",new St(R,3)),b.setAttribute("normal",new St(C,3)),b.setIndex(w),a.add(b,2,3,{color:()=>[.5,.44,.36]})}});let x=(p,v,M,y,_)=>c(p+.3,.19,M,k(-.1,-.8,_)*.6),m=(p,v)=>(M,y,_)=>v*k(p*1.12,p*.55,_),g=()=>[.47,.215,.165];a.add(bi(kc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:m(kc*1.4,.022),layers:6}),a.add(bi(Bc,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:m(Bc,.011),layers:4}),a.add(bi(Oc,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:m(Oc*1.4,.016),layers:5}),a.add(bi(Hc,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:m(Hc,.009),layers:4}),a.add(bi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:g});for(let p of Sr([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))p.translate(0,-.001,.066),a.add(p,[6,12],2,{color:g});a.add(bi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:g});for(let p of Sr([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))p.translate(0,-.001,.02),a.add(p,[9,15],2,{color:g});return a.done()}var O1=()=>ce(new he({vertexColors:!0,roughness:.8}),{tag:"rat",...fa,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),H1=()=>ce(new he({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:wf.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),Nc={},As=()=>new G,Wi=As(),wr=As(),Ts=As(),Rf=new G(0,1,0),en=As(),Cf=As(),V1=a=>Nc[a]||(Nc[a]=a==="frog"?{g:N1(),m:k1(),bones:17}:{g:B1(),m:O1(),bones:16,tail:H1()}),Ph=class{constructor(t){let e=this.kit=V1(t);this.root=new Ae,this.bones=Array.from({length:e.bones},()=>{let r=new On;return r.matrixAutoUpdate=!1,this.root.add(r),r});let i=this.mesh=new ds(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new li(new G(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=r=>e.g.setDrawRange(0,n[r]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(r,o,h)=>{let l=i.matrixWorld.elements,c=Math.hypot(h.position.x-l[12],h.position.y-l[13],h.position.z-l[14])*Math.tan((h.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new fs(this.bones,this.bones.map(()=>new Wt)),i.bind(this.skeleton,new Wt)}lay(t,e,i,n=Rf){Ts.subVectors(i,e).normalize(),Wi.crossVectors(n,Ts),Wi.lengthSq()<1e-6&&Wi.set(1,0,0),Wi.normalize(),wr.crossVectors(Ts,Wi),this.bones[t].matrix.makeBasis(Wi,wr,Ts).setPosition(e)}reach(t,e,i,n,s,r,o=Cf){en.subVectors(i,e);let h=en.length(),l=(n+s)*.995;h>l&&(i.copy(e).addScaledVector(en,l/h),h=l),en.normalize();let c=et((n*n+h*h-s*s)/(2*n*h),-1,1),u=Wi.copy(r).addScaledVector(en,-r.dot(en)).normalize();o.copy(e).addScaledVector(en,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},_f={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},zh=class extends Ph{constructor(){super("frog"),this.m=new Wt,this.j=Array.from({length:6},As)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:r=0}){let o=t==null?0:k(0,.13,t)*(1-k(.62,.97,t)),h=t==null?0:k(.42,.75,t),l=t==null?0:k(0,.15,t)*(1-k(.9,1,t)),c=q(.47-e*.2,.08,o),u=q(.122-e*.03,.16,o),d=this.m.makeRotationX(-c);d.setPosition(0,u,-.17);let[f,x,m,g,p,v]=this.j,M=new Wt().makeRotationY(s);this.bones[0].matrix.copy(d).multiply(M),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(M.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let _=y>0?3:10,S=(C,w)=>{let b=_f.sit[C],A=_f.out[C];return w.set(y*q(b[0],A[0],o),q(b[1],A[1],o)-(o?0:u-.122),q(b[2],A[2],o))};f.set(y*.062,-.012,0).applyMatrix4(d);let R=(C,w,b,A)=>{S(w,C),C.x+=y*.062,C.y+=q(.122,u,o),C.z-=.17,en.subVectors(C,b).normalize(),C.copy(b).addScaledVector(en,A)};R(x,0,f,bf),R(m,1,x,Sf),o||(m.y=Math.max(m.y,.03)),R(g,2,m,Ef),o||(g.y=.014),R(p,3,g,.2),o||(p.y=.01),this.lay(_,f,x),this.lay(_+1,x,m),this.lay(_+2,m,g),this.lay(_+3,g,p),f.set(y*.098,-.045,.225).applyMatrix4(d),x.set(y*(.168+.01*r*y),.018,.125),m.set(f.x+y*.035,f.y-.075,f.z-.17),g.set(f.x+y*.03,f.y-.13,f.z+.16),m.lerp(g,h),x.lerp(m,l),v.set(y*.75,.1,-.8),this.reach(_+4,f,x,Tf,Af,v),p.copy(x),p.x+=y*.03,p.z+=.1,l&&(en.subVectors(x,Cf).normalize(),p.lerp(m.copy(x).addScaledVector(en,.1),l)),this.lay(_+6,x,p)}}},_r=22,Rn=7,Dh=class extends Ph{constructor(){super("rat"),this.j=Array.from({length:5},As),this.hip=new Wt,this.chest=new Wt,this.head=new Wt,this.t=new Wt,this.e=new Ii;let t=new Bt,e=[],i=[];for(let n=0;n<_r;n++)for(let s=0;s<=Rn;s++)if(i.push(s/Rn,n/(_r-1)),n<_r-1&&s<Rn){let r=n*(Rn+1)+s,o=r+Rn+1;e.push(r,o,r+1,r+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new ee(new Float32Array(_r*(Rn+1)*3),3));t.setAttribute("aRing",new St(i,2)),t.setIndex(e),this.tail=new Jt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,r){return t.makeRotationFromEuler(this.e.set(n,s,r,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:r,lookY:o,sniff:h,turn:l,breath:c}){let u=Math.sin(e)*n,d=this.t.identity().clone(),f=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,d.makeTranslation(0,f-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,Mf.chest,-s*.42-u*.3+c,l*.5,0),this.about(this.head,this.chest,Mf.head,s*.72+u*.16+h+r*.4,o+l*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,m,g,p,v]=this.j,M=C=>{let w=(C/ct%1+1)%1;return w<.5?[q(.095,-.095,w*2),0,0]:[q(-.095,.095,k(0,1,w*2-1)),Math.sin((w*2-1)*Math.PI)*q(.035,.06,n),1]};for(let C of[1,-1]){let w=C>0?4:10,b=C>0?0:1,A=M(e+q(b*Math.PI,b*.5,n)),E=M(e+q((1-b)*Math.PI,2.7+b*.8,n));x.set(C*.078,.165,-.2).applyMatrix4(this.hip),m.set(C*.088,.034+A[1]*i,-.235+A[0]*i+s*.05),A[2]&&(m.y+=.02*i),v.set(C*.25,.25,1),this.reach(w,x,m,kc,Bc,v),g.set(m.x+C*.012,.009+A[1]*i*.9,m.z+.1),A[2]&&(g.y-=A[1]*i*.5),this.lay(w+2,m,g),x.set(C*.062,.15,.115).applyMatrix4(this.chest),m.set(C*.06,.022+E[1]*i,.155+E[0]*i),p.set(C*.035,x.y-.055,x.z+.105),m.lerp(p,k(.12,.5,s)),r>.01&&(p.set(C*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+C*.5),.425).applyMatrix4(this.head),m.lerp(p,r)),v.set(C*.3,-.1,-1),this.reach(w+3,x,m,Oc,Hc,v),g.set(m.x,m.y-.015-.04*s,m.z+.05*(1-r*.6)),E[2]&&(g.y-=.035*i),this.lay(w+5,m,g)}let y=this.tail.geometry.attributes.position,_=this.tail.geometry.attributes.normal,S=m.set(0,.15,-.375).applyMatrix4(this.hip),R=(C,w)=>w.set(S.x+(Math.sin(C*5.2-t*1.3-e*.35)*.09*C-l*.5*C*C),q(S.y,.022+.05*n*Math.sin(C*6-e),k(0,.34,C)),S.z-C*.74);for(let C=0;C<_r;C++){let w=C/(_r-1),b=q(.0215,.0045,w**.8);R(w,g),R(Math.min(1,w+.03),p),R(Math.max(0,w-.03),x),Ts.subVectors(p,x).normalize(),Wi.crossVectors(Rf,Ts).normalize(),wr.crossVectors(Ts,Wi);for(let A=0;A<=Rn;A++){let E=A/Rn*ct,D=Math.cos(E),z=Math.sin(E),T=C*(Rn+1)+A;_.setXYZ(T,Wi.x*D+wr.x*z,Wi.y*D+wr.y*z,Wi.z*D+wr.z*z),y.setXYZ(T,g.x+_.getX(T)*b,g.y+_.getY(T)*b,g.z+_.getZ(T)*b)}}y.needsUpdate=_.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var ae=1.8,ma=9,ai=[2.24,1.18,.72,0,-.72,...Array.from({length:ma},(a,t)=>-.72-.275*(t+1))],ri=ai.length,Er=ri-1,Wc=ri,If=ri+12,ga=.22,$e=[0,-.075,1.2],qi=ae/1.12,Kn=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],G1=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],W1=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],Pi=(a,t,e)=>{let i=0;for(;i<a.length-2&&t>a[i+1][0];)i++;let n=a[i],s=a[i+1],r=k(n[0],s[0],t)*.5+et((t-n[0])/(s[0]-n[0]))*.5;return e.w=q(n[1],s[1],r),e.t=q(n[2],s[2],r),e.b=q(n[3],s[3],r),e},Pf=a=>.013*Math.sin((a-1.5)*13.5)*k(1.36,1.5,a)*k(2.2,2.08,a),Lf=(a,t)=>{let e=[],i=a[0][0],n=a.at(-1)[0],s=Math.ceil((n-i)/.035);for(let r=0;r<=s;r++){let o=q(i,n,r/s),h=Pi(a,o,{});t?h.t+=Pf(o):h.b+=Pf(o),e.push([o,h.w,h.t,h.b])}return e},Yc=(a,t)=>{let e={},i=a[0][0],n=a.at(-1)[0];return(s,r,o)=>{Pi(a,et(o,i,n),e);let h=(e.t-e.b)/2,l=((Math.abs(s)/e.w)**t+(Math.abs(r-(e.t+e.b)/2)/h)**t)**(1/t),c=(l-1)*Math.min(e.w,h),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},Nh=Lf(G1,0),kh=Lf(W1,1),q1=Yc(Kn,2.25),jc=Yc(Nh,2.7),$c=Yc(kh,2.5),Bh=Math.cos(ga),Oh=Math.sin(ga),Zc=(a,t)=>{let e=a-$e[1],i=t-$e[2];return[Bh*e+Oh*i+$e[1],-Oh*e+Bh*i+$e[2]]},zf=(a,t)=>{let e=a-$e[1],i=t-$e[2];return[Bh*e-Oh*i+$e[1],Oh*e+Bh*i+$e[2]]},X1=Ue([.128,.172,1.455],[.07,.058,.104]),Y1=Ue([.128,.168,1.26],[.052,.036,.16]),j1=$n([.118,.176,1.53],[.07,.092,1.86],.026,.012),$1=Ue([.046,.074,2.12],[.05,.036,.062]),Z1=Ue([.198,-.11,1.225],[.092,.12,.2]),K1=Ue([.1,-.115,1.19],[.125,.15,.135]),J1=Ue([.31,-.07,.52],[.13,.16,.2]),Q1=Ue([.245,-.05,-.6],[.15,.185,.27]);function Ve(a,t,e){let i=Math.abs(a),n=q1(a,t,e);if(e<1&&(e>.1?n=Ee(n,J1(i,t,e),.09):e<-.1&&e>-1.2&&(n=Ee(n,Q1(i,t,e),.09)),e<.85))return n;let s=Ee(jc(a,t,e),X1(i,t,e),.03);s=Ee(s,Y1(i,t,e),.035),s=Ee(s,j1(i,t,e),.03),s=Ee(s,$1(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*k(1.18,1.23,e)*k(1.4,1.35,e)*k(.12,.17,i);let[r,o]=Zc(t,e),h=Ee($c(a,r,o),Z1(i,r,o),.04),l=k(1.42,1.2,e);return s=Ee(Ee(s,h,.012+.05*l),K1(i,t,e),.05),Ee(n,s,.09)}var Fe={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},Be=(a,t,e)=>[q(a[0],t[0],e),q(a[1],t[1],e),q(a[2],t[2],e)];function pa(a,t,e){let i=Math.abs(a),n=Pi(Kn,et(e,-3.2,1.2),{}),s=It(a*7+3,e*7+t*6),r=It(a*19,e*19+t*15),o=Be(Fe.back,Fe.flank,k(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),h=e<.9?k(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+It(e*3,i*5)*1.1)+s*.35)*k(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=Be(o,Fe.dark,et(h*.72+k(.35,.6,r)*.32)),e<1.12)return Be(o,Fe.belly,k(-.42,-.82,t/Math.max(.03,-n.b)+r*.12)*(.55+.45*k(-2.6,-1,e)));let[l,c]=Zc(t,e),u=$c(a,l,c)<jc(a,t,e);o=Be(Be(Fe.back,Fe.flank,.35+.3*It(a*26,e*20+t*24)),Fe.dark,.18+.34*k(.05,.5,It(a*34+9,e*22+t*30)));let d=Pi(u?kh:Nh,et(u?c:e,1.1,2.2),{});u&&(o=Be(o,Fe.belly,k(d.b+.03,d.b+.002,l+r*.01)*.62));let f=u?d.t-l:t-d.b;return e>1.2&&(o=Be(o,Be(Fe.throat,Fe.gum,k(1.33,1.6,e)),k(.034,.014,Math.abs(f))*k(d.w*.84,d.w*.76,i)*(u?1:k(2.2,2.14,e)))),i>.1&&(o=Be(o,Fe.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*k(1.18,1.23,e)*k(1.4,1.35,e))),o}var Df=a=>{for(let t=1;t<ri-1;t++){let e=t<4?.15:.13;if(a>ai[t]+e)return[t-1,0,0];if(a>ai[t]-e)return[t-1,t,k(ai[t]+e,ai[t]-e,a)]}return[ri-2,0,0]};function*tv(a){let t=new br,e=T=>q(q(.34,1,k(-7.2,-3.1,T)),.5,k(.55,1.5,T)),i=[],n=0;for(let T=0;T<5;T+=.01)i.push([T,n]),n+=e(T)*.01;n=0;for(let T=0;T>-9;T-=.01)T&&i.unshift([T,n]),n-=e(T)*.01;let s=T=>{let I=et((T-i[0][0])/.01,0,i.length-1.001),L=I|0;return q(i[L][1],i[L+1][1],I-L)},r=T=>i.find(I=>I[1]>T)[0],h=yield*Vc((T,I,L)=>{let U=e(L);return Ve(T*U,I*U,s(L))/U},(T,I,L)=>{let U=e(L);return pa(T*U,I*U,s(L))},[-.66,-.86,r(-3.3)],[.66,.52,r(2.32)],.05),l=h.attributes.position,c=h.attributes.normal,u=new G,d=[];for(let T=0;T<l.count;T++){T&255||(yield);let I=l.getZ(T),L=e(I),U=l.getX(T)*L,O=l.getY(T)*L,W=s(I),J=.008;l.setXYZ(T,U,O,W),u.set(Ve(U+J,O,W)-Ve(U-J,O,W),Ve(U,O+J,W)-Ve(U,O-J,W),Ve(U,O,W+J)-Ve(U,O,W-J)).normalize(),c.setXYZ(T,u.x,u.y,u.z)}let f=(T,I,L)=>{if(L<1.12)return 0;let[U,O]=Zc(I,L);return $c(T,U,O)<jc(T,I,L)+.01*k(1.3,1.2,L)?k(1.13,1.3,L):0};yield,t.add(h,0,0,{weigh:(T,I,L)=>{let U=f(T,I,L);return U?[0,Er,U]:Df(L)}});let x=(T,I,L,U,O,W,J,it)=>{let lt=[],H=[],X=a?10:8,V=(j,at,pt)=>lt.push(T+(j*Math.cos(J)+at*Math.sin(J)),I+(at*Math.cos(J)-j*Math.sin(J)),L+pt);for(let[j,at,pt]of[[0,1,-.35],[1,.78,.42]])for(let N=0;N<X;N++){let wt=N/X*ct,bt=ie=>Math.sign(ie)*Math.abs(ie)**(it>.4?1:.62),Et=bt(Math.cos(wt)),gt=bt(Math.sin(wt));V(Et*U*at,W*pt*(j?1-.35*Math.abs(Et):1),gt*O*at-(j?W*it*.5:0))}V(0,W*.86,O*.42-W*it*.55),V(0,W,-O*.3-W*it*.8);for(let j=0;j<X;j++){let at=(j+1)%X;H.push(j,j+X,at,at,j+X,at+X);let pt=Math.sin((j+.5)/X*ct)>0?2*X:2*X+1;H.push(j+X,pt,at+X)}H.push(X,2*X+1,2*X,X+X/2,2*X,2*X+1);let $=new Bt;$.setAttribute("position",new St(lt,3)),$.setIndex(H),$.computeVertexNormals();let tt=Df(L),st=.85+.3*Math.random();t.add($,0,4,{color:(j,at,pt)=>{let N=et(((at-I)*Math.cos(J)+(j-T)*Math.sin(J))/W);return Be(Be(pa(j,I,L),Fe.dark,.3),Fe.horn,N*N*N*.4).map(wt=>wt*st)},weigh:()=>tt[2]?tt:[tt[0],tt[0],0]})},m=(T,I)=>{let L=.4;for(let U=0;U<40&&Ve(T,L,I)>0;U++)L-=.012;return L},g=(T,I)=>Math.atan(-(m(T+.02,I)-m(T-.02,I))/.04);for(let T of[1,-1]){yield;for(let[I,L,U]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(T*I,m(I,L),L,U,.05,.034,g(T*I,L),.3);for(let I=0;I<14;I++){yield;let L=.66-I*.1,U=Pi(Kn,L,{}),O=U.w/.465;for(let W=0;W<4;W++){if(W===3&&(I<2||I>9))continue;let J=T*(.052+W*.104)*O;x(J,m(J,L),L,.05*O,.05,.04-W*.004,g(J,L),.25)}}for(let I=0;I<11;I++){yield;let L=-.76-I*.092,U=Pi(Kn,L,{}),O=T*q(.125,.022,k(-.7,-1.7,L));if(x(O,m(O,L),L,.03,.052,q(.05,.135,I/10),g(O,L)*.6,.5),I<7){let W=T*U.w*.3*(1-I*.1);I<4&&x(W*.55,m(W*.55,L),L,.03,.05,.024,0,.3)}}}for(let T=0;T<16;T++){let I=-1.79-T*.089;x(0,m(0,I),I,.017+.012*k(-3,-1.7,I),.054,.15*k(-3.6,-2.2,I)+.012,0,.55)}let p=(T,I,L,U=9)=>{let O=[],W=[];for(let lt=0;lt<=6;lt++){let H=lt/6,X=I*Math.sqrt(1-H)*(1-.18*H)*(lt===6?0:1);for(let V=0;V<=U;V++){let $=V/U*ct;O.push(Math.cos($)*X,T*H,Math.sin($)*X+L*T*H*H)}}for(let lt=0;lt<6;lt++)for(let H=0;H<U;H++){let X=lt*(U+1)+H,V=X+U+1;W.push(X,V,X+1,X+1,V,V+1)}let it=new Bt;return it.setAttribute("position",new St(O,3)),it.setIndex(W),it.computeVertexNormals(),it},v=T=>{let I=T?kh:Nh,L=2.105,U=1.33,O=L-U,W=T?.085:.125,J=.82,it=T?2.5:2.7,lt=1-(1-J**it)**(1/it),H=Pi(I,L,{}).w*J,X=O+.2;return V=>{let $=V*X,tt={},st,j;if($<O)j=U+$,st=Pi(I,j,tt).w*J;else{let pt=($-O)/.2*Math.PI/2;st=H*Math.cos(pt),j=L+W*Math.sin(pt)}Pi(I,j,tt);let at=lt*(tt.t-tt.b)/2+(T?.001:.003);return[st,T?tt.t-at:tt.b+at,j]}},M=(T,I)=>{for(let L=0;L<4;L++){let[U,O,W]=T,J=Ve(U,O,W),it=.006,lt=Ve(U+it,O,W)-Ve(U-it,O,W),H=Ve(U,O+it,W)-Ve(U,O-it,W),X=Ve(U,O,W+it)-Ve(U,O,W-it),V=Math.hypot(lt,H,X)||1,$=et(I-J,-.02,.02)/V;T=[U+lt*$,O+H*$,W+X*$]}return T},y=(T,[I,L,U])=>{if(!T)return[I,L,U];let[O,W]=zf(L,U);return[I,O,W]},_=17,S=(T,I)=>(T+(I?.98:.55))/(_+.1),R=(T,I)=>I?[12,13].includes(T)?1.08:[4,5].includes(T)?1.2:.72+.26*Math.abs(Math.sin(T*2.7)):[3,4].includes(T)?1.3:[8,9].includes(T)?1.6:T===13?1.35:.74+.28*Math.abs(Math.sin(T*2.3));for(let T of[!1,!0]){yield;let I=v(T),L=70,U=6,O=[],W=[],J=[];for(let st=0;st<=2*L;st++){st&3||(yield);let j=st<=L?st/L:2-st/L,at=st<=L?1:-1,[pt,N,wt]=I(j),[bt,,Et]=I(Math.min(1,j+.004)),[gt,,ie]=I(Math.max(0,j-.004)),Tt=Et-ie,Vt=gt-bt,ue=Math.hypot(Tt,Vt)||1;Tt/=ue,Vt/=ue;let jt=0;for(let P=0;P<_;P++)jt=Math.max(jt,Math.exp(-(((j-S(P,T))/.017)**2))*R(P,T));let B=k(-.02,.1,j);for(let P=0;P<=U;P++){let Z=P/U*ct,nt=Math.cos(Z)*.017,ut=Math.sin(Z)*.021,rt=k(-.15,-.8,Math.cos(Z)),Lt=M(y(T,[at*(pt+Tt*nt),N+ut,wt+Vt*nt]),-.004+(.012+.005*jt)*B*k(-.35,.75,Math.cos(Z-(T?.6:-.6))));O.push(...Lt),J.push(...Be(Be(pa(...Lt),Be(Fe.flank,Fe.dark,.4),.6),Fe.gum,rt))}}for(let st=0;st<2*L;st++)for(let j=0;j<U;j++){let at=st*(U+1)+j,pt=at+U+1;W.push(...T?[at,at+1,pt,at+1,pt+1,pt]:[at,at+1,pt,at+1,pt+1,pt])}let it=new Bt;it.setAttribute("position",new St(O,3)),it.setAttribute("color",new St(J,3)),it.setIndex(W),it.computeVertexNormals();{let st=it.attributes.normal,j=new G,at=new G,pt=.01;for(let N=0;N<st.count;N++){let[wt,bt,Et]=[O[N*3],O[N*3+1],O[N*3+2]];j.set(Ve(wt+pt,bt,Et)-Ve(wt-pt,bt,Et),Ve(wt,bt+pt,Et)-Ve(wt,bt-pt,Et),Ve(wt,bt,Et+pt)-Ve(wt,bt,Et-pt)).normalize(),at.fromBufferAttribute(st,N),j.addScaledVector(at,.7*et(j.dot(at)*2)).normalize(),st.setXYZ(N,j.x,j.y,j.z)}}t.add(it,T?Er:0,0);for(let st of[1,-1])for(let j=0;j<_;j++){let at=S(j,T);if(at>.985)continue;let[pt,N,wt]=I(at),[bt,,Et]=I(Math.min(1,at+.01)),gt=Et-wt,ie=pt-bt,Tt=Math.atan2(st*gt,ie),Vt=R(j,T),ue=.047*Vt+.01,jt=p(ue,.0118*Math.sqrt(Vt),T?.1:-.16);T?jt.rotateX(-.06):(jt.rotateX(Math.PI),jt.rotateX(-.2)),jt.rotateY(Tt),jt.translate(st*pt,N+(T?.002:-.002),wt),T&&(jt.translate(0,-$e[1],-$e[2]),jt.rotateX(ga),jt.translate(...$e));let[B,P,Z]=y(T,[st*pt,N,wt]);t.add(jt,T?Er:0,3,{color:(nt,ut,rt)=>Be([.3,.17,.055],[.7,.6,.38],k(.012,.04,Math.hypot(nt-B,ut-P,rt-Z)))})}let lt=12,H=22,X=[],V=[],$=[];for(let st=0;st<=H;st++)for(let j=0;j<=lt;j++){let at=j/lt*2-1,pt=q(1.27,T?2.165:2.205,st/H),N=Pi(T?kh:Nh,pt,{}).w*.82*Math.sqrt(1-.75*k(2.08,2.24,pt)),wt=at*N,bt=T?zf(-.03,pt)[1]:pt,Et=$e[1]+.02-Math.tan(ga/2)*(bt-$e[2]);for(let jt=0;jt<90&&Ve(wt,Et,bt)>-.001;jt++)Et+=T?-.004:.004;let gt=Math.abs(at),ie=T?k(.7,.48,gt+.5*k(1.8,1.98,pt))*k(1.24,1.42,pt):0,Tt=T?0:.003*Math.sin(pt*95+gt*2.5)*k(.8,.4,gt),Vt=T?ie*(.03-.01*gt*gt-.007*Math.exp(-((at/.07)**2))):0;X.push(wt,Et+(T?.005+Vt:-.005+Tt),bt);let ue=T?Be(Fe.gum,Fe.tongue,ie):Be(Fe.gum,[.5,.23,.13],k(.5,.1,gt));ue=Be(ue,[.36,.12,.07],T?.75*Math.exp(-(((gt+.5*k(1.8,1.98,pt)-.62)/.07)**2))*k(1.3,1.45,pt):.5*k(.4,1,Math.sin(pt*95+gt*2.5))*k(.8,.4,gt)),V.push(...Be(Fe.throat,ue,k(1.33,1.64,pt)))}for(let st=0;st<H;st++)for(let j=0;j<lt;j++){let at=st*(lt+1)+j,pt=at+lt+1;$.push(...T?[at,pt,at+1,at+1,pt,pt+1]:[at,at+1,pt,at+1,pt+1,pt])}let tt=new Bt;tt.setAttribute("position",new St(X,3)),tt.setAttribute("color",new St(V,3)),tt.setIndex($),tt.computeVertexNormals(),t.add(tt,0,6,{weigh:(st,j,at)=>T?[0,Er,k(1.13,1.3,at)]:null})}let C=[.158,.184,1.47],w=.043;for(let T of[1,-1]){yield,t.add(Uh(w,C,T,1.16,.12),0,1);let I=[],L=[],U=[],O=a?56:24,W=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[tt,st,j]of W)for(let at=0;at<=O;at++){let pt=at/O*ct,N=Math.cos(pt),wt=Math.sin(pt),bt=1/Math.hypot(N/1.02,wt/(wt>0?.46:.56)),Et=bt+tt,gt=w*st*(tt?1+.1*Math.max(0,wt):1);I.push(Math.cos(pt)*Math.sin(Et)*gt,Math.sin(pt)*Math.sin(Et)*gt,Math.cos(Et)*gt),L.push(...Be(pa(T*.13,.16+.02*wt,1.5+.05*N),Fe.dark,j))}for(let tt=0;tt<W.length-1;tt++)for(let st=0;st<O;st++){let j=tt*(O+1)+st,at=j+O+1;U.push(j,at,j+1,j+1,at,at+1)}let J=new Bt;J.setAttribute("position",new St(I,3)),J.setAttribute("color",new St(L,3)),J.setIndex(U),J.computeVertexNormals(),J.rotateX(-.12),J.rotateY(T*1.16),J.translate(T*C[0],C[1],C[2]),t.add(J,0,0);let it=M([T*.047,.13,2.112],0),lt=M(it,.02),H=new G(lt[0]-it[0],lt[1]-it[1],lt[2]-it[2]).normalize(),X=new G(Math.sin(T*.55),0,Math.cos(T*.55));X.addScaledVector(H,-X.dot(H)).normalize();let V=new G().crossVectors(H,X),$=(tt,st,j,at,pt)=>{let N=[],wt=[],bt=[],Et=at?5:16,gt=40;for(let Tt=0;Tt<=Et;Tt++)for(let Vt=0;Vt<=gt;Vt++){let ue=Vt/gt*ct,jt=q(tt,st,Tt/Et),B=Math.cos(ue)*jt*q(.55,.92,k(.3,1,jt))*.044+T*.006*Math.sin(ue)**2*(1-jt),P=Math.sin(ue)*jt*.046,Z=M([0,1,2].map(nt=>it[nt]+V.getComponent(nt)*B+X.getComponent(nt)*P),j(jt));N.push(...Z),wt.push(...pt(Z,jt))}for(let Tt=0;Tt<Et;Tt++)for(let Vt=0;Vt<gt;Vt++){let ue=Tt*(gt+1)+Vt,jt=ue+gt+1;bt.push(ue,ue+1,jt,ue+1,jt+1,jt)}let ie=new Bt;ie.setAttribute("position",new St(N,3)),ie.setAttribute("color",new St(wt,3)),ie.setIndex(bt),ie.computeVertexNormals(),t.add(ie,0,at)};$(.3,1,tt=>.0085*k(.3,.46,tt)*k(1,.46,tt)+.0016-.004*k(.86,1,tt),0,(tt,st)=>Be([.006,.005,.003],pa(...tt),k(.32,.47,st))),$(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let b=(T,I,L,U,O)=>Be(Be(Fe.back,Fe.flank,.5+.5*It(T*20,L*14)),Fe.belly,k(-.35,-.9,O)*.5),A=(T,I,L)=>{for(let[U,O]of T){let W=p(.066,I*.72,-.3,8);W.rotateX(Math.PI/2+.12),W.translate(0,I*.3,O-.008),W.rotateY(U),t.add(W,L,3,{color:()=>[.03,.025,.018]})}},E=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],D=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[T,I]of[[0,0],[1,0],[2,1],[3,1]]){yield;let L=Wc+T*3,[U,O,W,J,it,lt]=I?[[.145,.15,.118,.08],[.084,.082,.062,.044],Xc[0],Xc[1],D,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],qc[0],qc[1],E,.019];t.add(bi(W,U,.92,12),L,2,{color:b}),t.add(bi(J,O,.92,11),L+1,2,{color:b}),t.add(bi(I?.13:.1,I?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),L+2,2.2,{color:b});for(let H of Sr(it,lt,I?1:.3,.9))t.add(H,L+2,2.2,{color:b});A(it,lt,L+2)}yield;let z=t.done();return z.scale(ae,ae,ae),z}var qc=[.29,.27],Xc=[.36,.33],ev=(a,t,e)=>ce(new he({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...fa,uniforms:{uDry:a,uBlink:t,uGore:e},fragmentHead:fa.fragmentHead+`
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
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${ae}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }
    if (uGore > 0. && vRest.z > ${(1.15*ae).toFixed(2)} && vKind.x > 2.5 && (vKind.x < 3.5 || vKind.x > 5.5)) { float g = smoothstep(1. - uGore * .75, 1.15 - uGore * .55, aNoise(vRest * 9.) * .75 + aNoise(vRest * 34.) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .005), g * .85); roughnessFactor = mix(roughnessFactor, .18, g); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),Rs,Fh,Zn=()=>new G,Gc=new G(0,1,0),iv=[.27,.235,.12,0,-.02,...Array.from({length:ma},(a,t)=>-.03-.022*t)],nv=ai.map((a,t)=>t?-Pi(Kn,Math.min(a,1.1),{}).b:.13),sv=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],Cs=class a{static warm(t,e){if(Rs)return!0;Fh||(Fh=tv(t));let i=performance.now()+e,n;do n=Fh.next();while(!n.done&&performance.now()<i);return n.done&&a.finish(n.value),n.done}static prepare(t){a.warm(t,1e9)}static finish(t){let e={value:0},i={value:0},n={value:0};Rs={g:t,dry:e,blink:i,gore:n,m:ev(e,i,n)},Fh=null}constructor(t,e,i){this.scene=t,this.terrain=e,a.prepare(i),this.dry=Rs.dry,this.blink=Rs.blink,this.gore=Rs.gore,this.lid=3,this.group=new Ae,this.bones=Array.from({length:If},()=>{let r=new On;return r.matrixAutoUpdate=!1,this.group.add(r),r});let n=this.mesh=new ds(Rs.g,Rs.m);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.group.add(n);let s=Array.from({length:If},(r,o)=>o<ri-1?new Wt().makeTranslation(0,0,-ai[o+1]*ae):new Wt);s[Er].makeTranslation(-$e[0]*ae,-$e[1]*ae,-$e[2]*ae),this.skeleton=new fs(this.bones,s),n.bind(this.skeleton,new Wt),this.group.visible=!1,t.add(this.group),this.p=ai.map(Zn),this.level=new Float32Array(ri).fill(-9),this.tail=new Float32Array(ma),this.yaws=new Float32Array(ri),this.lift=new Float32Array(ri),this.c=new Float32Array(ri*3),this.y=new Float32Array(ri),this.r=Float32Array.from(ai,(r,o)=>ae*(o?q(Pi(Kn,Math.min(r,1.1),{}).w,.3,.15):.1)),this.rings=ri-1,this.w=Float32Array.from(ai,(r,o)=>ae*(o?o<2?.27:Pi(Kn,Math.min(r,1.1),{}).w+.02:.15)),this.h=Float32Array.from(ai,(r,o)=>{let h=Pi(Kn,Math.min(r,1.1),{});return ae*(o?o<2?.19:(h.t-h.b)/2+.02:.09)}),this.grip=null,this.press={x:0,y:0,z:0},this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([r,o],h)=>({i:h,side:r,hind:o,z:(o?-.62:.56)*ae,out:(o?.6:.58)*ae,at:Zn(),from:Zn(),to:Zn(),foot:Zn(),q:1,off:[0,.5,.56,.06][h],len:(o?Xc:qc).map(l=>l*ae)})),this.u=Array.from({length:8},Zn),this.m=new Wt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose()}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}maw(t,e){let i=this.gape*.39;return e.set(0,$e[1]*ae-Math.sin(i)*t,($e[2]-ai[1])*ae+Math.cos(i)*t).applyMatrix4(this.bones[0].matrix)}carry(t,e,i,n){this.x+=t,this.z+=i;let s=Math.min(1,n*4);for(let r=0;r<ri;r++){let o=this.p[r];o.x+=t,o.y+=e,o.z+=i,this.level[r]+=e*s,this.c[r*3]=o.x,this.c[r*3+1]=this.y[r]=o.y,this.c[r*3+2]=o.z}for(let r of this.bones){let o=r.matrix.elements;o[12]+=t,o[13]+=e,o[14]+=i}if(this.swim>.9)for(let r of this.legs)r.at.x+=t,r.at.z+=i}floor(t,e,i,n){let s=this.terrain,r=Math.sin(i),o=Math.cos(i),h=s.height(t-r*n,e+o*n),l=s.height(t+r*n,e-o*n),c=s.height(t,e);return this.leaning=(l-h)/(2*n),Math.max(c,(h+l)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t.z+i;return e.set(this.x+s*r-n*t.out*-t.side,0,this.z+n*r+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*ae,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=qt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,r=Math.sin(this.cycle*ct)*k(.05,.5,n)*(1-s);this.flex=_t(this.flex,et(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,h=s*(.045+.13*k(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-r*.11,o[2]=this.yaw+this.flex*.6+r*.11;let l=this.shake*Math.sin(i*24)*.3;o[1]=o[2]+this.look*.45-r*.1+l*.4-h*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-r*.06+l*.6;let c=o[3];for(let v=0;v<ma;v++){let M=n/(.275*ae)*.8+1.5+s*1.2;this.tail[v]+=qt(c-this.tail[v])*(1-Math.exp(-M*t)),this.tail[v]=qt(c+et(qt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>h*(v+1)*.42*Math.sin(this.wave-v*.52)+r*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<ma;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=et((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<ri;v++){let M=1.6+n/(.3*ae);this.level[v]=q(this.level[v],this.level[v-1],1-Math.exp(-M*t))}let d=this.goal>ft-.75*qi?1:0;this.rise=_t(this.rise??d,d,2.5,t);let f=0,x=0;this.sway=_t(this.sway||0,this.stand,4,t);let m=(v,M)=>{let y=e[v],_=(v<5?.26:.1)*ae,S=this.floor(y.x,y.z,M,_),R=S+(nv[v]-(v>1&&v<6?.022:0)+sv[v]*.2*this.sway+(v?0:.03+.1*this.nod))*ae;(v===2||v===3||v===4)&&(f+=et(this.leaning,-.5,.5)/3);let C=this.level[v]+iv[v]*ae*this.rise+.012*Math.sin(i*1.15+v*.35)*s,w=R-C,b=.1*qi;return v===3&&(x=C-R),y.y=w>b?R:w<-b?C:C+(w+b)**2/(4*b),y},g=this.x,p=this.z;e[3].set(g,0,p),m(3,this.yaw);for(let v=2;v>=0;v--){let M=(ai[v]-ai[v+1])*ae,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*M,0,e[v+1].z+Math.sin(y)*M),m(v,y);let _=e[v].y-e[v+1].y,S=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v+1].x+Math.cos(y)*S,e[v].z=e[v+1].z+Math.sin(y)*S}for(let v=4;v<ri;v++){let M=(ai[v-1]-ai[v])*ae,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*M,0,e[v-1].z-Math.sin(y)*M),m(v,y);let _=e[v].y-e[v-1].y,S=Math.sqrt(Math.max(M*M*.3,M*M-_*_));e[v].x=e[v-1].x-Math.cos(y)*S,e[v].z=e[v-1].z-Math.sin(y)*S}for(let v=0;v<3;v++)for(let M=1;M<ri-1;M++){let y=(e[M-1].y+e[M+1].y)/2,_=(M<5?.035:.06)*qi;if(e[M].y<y-_)e[M].y=y-_;else if(e[M].y>y+_){let S=(e[M].y-y-_)*.5;e[M-1].y+=S,e[M+1].y+=S}}this.swim=_t(this.swim,k(.03*qi,.3*qi,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=_t(this.roll,et(f,-.35,.35)*(1-this.swim),6,t),this.dry.value=_t(this.dry.value,e[3].y>ft+.15?1:0,e[3].y>ft+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,r,o]=this.u;return o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),r.crossVectors(o,s),t.makeBasis(s,r,o)}lay(t){let e=this.p,i=this.u[4];for(let o=0;o<ri-1;o++){let h=-this.yaws[o],l=this.roll*(o===2||o===3?1:o===1||o===4?.6:o>4?Math.max(0,.5-(o-4)*.12):.15);i.set(Math.sin(h)*l*-1,1,Math.cos(h)*l*-1).normalize(),this.frame(this.bones[o].matrix,e[o+1],e[o],i).setPosition(e[o+1])}let n=this.m,s=this.bones[0].matrix;s.multiply(n.makeRotationX(-this.gape*.3)),this.bones[Er].matrix.copy(s).multiply(n.makeTranslation(0,$e[1]*ae,($e[2]-ai[1])*ae)).multiply(n.makeRotationX(q(-ga,.26,this.gape))),this.walk(t);let r=1+.014*Math.sin(this.t*1.15);for(let o of[2,3])this.bones[o].matrix.scale(i.set(r,1+(r-1)*.6,1));for(let o=0;o<ri;o++)this.c[o*3]=e[o].x,this.c[o*3+1]=this.y[o]=e[o].y,this.c[o*3+2]=e[o].z}walk(t){let e=this.terrain,i=.64,n=.8*ae,s=this.speed<0?-1:1,r=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,h=this.swim;this.cycle+=r*t/n;let[l,c,u,d,f]=this.u,x=Math.cos(this.yaw),m=Math.sin(this.yaw),g=this.legs.reduce((p,v)=>p+(v.q<1),0);for(let p of this.legs){let v=(o+p.off)%1,M=(this.cycle+p.off)%1;this.home(p,p.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(p.at.x-p.to.x,p.at.z-p.to.z);if(h>.9?(this.home(p,p.at,0),p.q=1):p.q>=1&&(v<i&&M>=i&&y>.05||y>n*.95||r<.05&&y>.16*ae&&!g)&&(p.q=0,p.from.copy(p.at),g++),p.q<1){p.q=Math.min(1,p.q+Math.max(r*t/n/(1-i),t*2));let T=k(0,1,p.q);p.at.lerpVectors(p.from,p.to,T),p.at.y=Math.max(q(p.from.y,p.to.y,T)+Math.sin(p.q*Math.PI)*.13*ae,e.height(p.at.x,p.at.z)+.045*ae),p.q===1&&p.at.copy(p.to)}let _=this.bones[p.hind?3:2].matrix,S=ai[p.hind?4:3]*ae,R=p.side;l.set(R*(p.hind?.255:.31)*ae,-.09*ae,(p.hind?-.6:.54)*ae-S).applyMatrix4(_);let C=Math.sin(this.wave*.8+p.i*1.9)*.05*ae;u.set(R*(p.hind?.42:.5)*ae,(-.22+(p.hind?.02:0))*ae+C,(p.hind?-1.1:.1)*ae-S).applyMatrix4(_);let w=k(.05,.95,h);u.lerpVectors(p.at,u,w);let b=e.height(u.x,u.z)+.045*ae;u.y<b&&(u.y=b),p.foot.copy(u),d.set(-m*-R*1+x*(p.hind?.75:-.8),(.08+.5*this.sway)*(1-w)+.1,x*-R*1+m*(p.hind?.75:-.8)),this.reach(Wc+p.i*3,l,u,p.len[0],p.len[1],d,c);let A=R*(p.hind?.42:.3),E=Math.cos(this.yaw-A),D=Math.sin(this.yaw-A),z=.18*ae;f.set(u.x+E*z,0,u.z+D*z),f.y=q(e.height(f.x,f.z)+.03*ae,u.y,p.q<1?.3:0)-(p.q<1?Math.sin(p.q*Math.PI)*.07:0),w>0&&(d.subVectors(u,c).normalize().multiplyScalar(z).add(u),f.lerp(d,w)),this.frame(this.bones[Wc+p.i*3+2].matrix,u,f,Gc).setPosition(u)}}reach(t,e,i,n,s,r,o){let h=this.v0||(this.v0=Zn()),l=this.v1||(this.v1=Zn());h.subVectors(i,e);let c=h.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(h,u/c),c=u),h.normalize();let d=et((n*n+c*c-s*s)/(2*n*c),-1,1);l.copy(r).addScaledVector(h,-r.dot(h)).normalize(),o.copy(e).addScaledVector(h,n*d).addScaledVector(l,n*Math.sqrt(1-d*d)),this.frame(this.bones[t].matrix,e,o,Gc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,Gc).setPosition(o)}};var Is=3,xa={uWound:{value:Array.from({length:Is},()=>new xe)},uHurt:{value:Array.from({length:Is},()=>new xe)}},Nf=`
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
    float id = float(k), a = wHash(vec2(id, 7.) + seed), b = wHash(vec2(id, 11.) + seed), c = wHash(vec2(id, 23.) + seed), side = a > .5 ? 1. : -1.; if (k > 1 && c < .22) continue;
    vec2 from = vec2((id - 2.) * .225 + (b - .5) * .16, side * (.27 + .08 * (c - .5))), way = vec2((c - .5) * .34, -side * (k < 2 ? .26 + .24 * b : .06 + .16 * b)) * grow; float t = clamp(dot(p - from, way) / dot(way, way), 0., 1.), wide = (k < 2 ? .040 + .022 * a : .020 + .018 * b) * (1. - .8 * t * t);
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
    if (w.w > .02 && down > .06) for (int j = -1; j <= 1; j++) { float k = c + float(j), a = wHash(vec2(k, 41.) + seed), b = wHash(vec2(k, 53.) + seed); if (abs(k * lane) > .36 || a < .30) continue; float top = (out_ > 0. ? .16 + .62 * b : .04 + .20 * b), y0 = (k + (b - .5) * .5) * lane; if (wTear(vec2((out_ > 0. ? 1. : -1.) * sign(w.y - 2.5) * top - (w.y - 2.5) * turnup, y0), seed, grow) < -.05) continue; // it only runs from where it is torn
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
vec3 wBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); vec3 a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); vec3 g = sign(det) * (dFdx(up) * a + dFdy(up) * b); g *= min(1., 1.1 * abs(det) / max(length(g), 1e-9)); return normalize(abs(det) * n + g); }`,Hh=128,Vh=96,Kc=72,Uf=new G(0,1,0),Ff=`float h2(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }`,Gh=class{constructor(t,e,i){this.scene=t,this.most=t.userData.tier===0?.5:t.userData.tier===1?.75:1,this.terrain=e,this.water=i,this.list=[],this.group=new Ae,t.add(this.group),this.o=new Re;let n=new Ye(1,1),s=(h,l,c)=>{let u=new Ze(h,c,l);return u.frustumCulled=!1,u.count=l,u.visible=!1,this.group.add(u),u};this.puffs=Array.from({length:Hh},()=>({life:0})),this.at=0;let r=n.clone();this.look=new ci(new Float32Array(Hh*3),3).setUsage(ni),r.setAttribute("aLook",this.look),this.haze=s(r,Hh,new Ce({transparent:!0,depthWrite:!1,uniforms:{uTime:te.uTime},vertexShader:"attribute vec3 aLook; varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; void main() { vP = uv * 2. - 1.; vL = aLook; vec4 c = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = instanceMatrix[0].x, a = aLook.y * 6.283 + aLook.z * .25, k = cos(a), q = sin(a); c.xy += mat2(k, q, -q, k) * position.xy * s; vW = transpose(mat3(viewMatrix)) * c.xyz + cameraPosition; vD = -c.z; vY = instanceMatrix[3].y; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 vP; varying vec3 vL; varying float vD, vY; varying vec3 vW; ${Ff}
        void main() { float r = length(vP); if (r > 1.) discard; vec2 p = vec2(vW.x + vW.z * .7, vW.y * 1.15 + (vW.z - vW.x) * .3) * 2.1 + vP * .35 + vL.y * .9; float t = vL.z * .11; vec2 w = vec2(n2(p * 1.3 + t), n2(p * 1.3 + 9. - t)); float rib = 1. - abs(n2(p * 2.3 + w * 4.2 + 5.) * 2. - 1.), f = n2(p * 1.4 + w * 2.8) * .50 + rib * rib * .34 + n2(p * 6.1 + w * 3. - t) * .16;
          float a = smoothstep(.36, .88, f + (1. - r) * .26 - .03 - min(.10, vL.z * .018)) * smoothstep(1., .1, r) * vL.x * (cameraPosition.y < 0. ? .66 : 1.25) * smoothstep(.25, 1.1, vD); if (a < .004) discard;
          float deep = clamp(${ft.toFixed(3)} - vY, 0., 3.); vec3 c = mix(vec3(.165, .0095, .008), vec3(.040, .003, .003), clamp(f * .9 - .15 + a * .75, 0., 1.)) * mix(1.1, .55, deep / 3.);
          float far = 1. - exp(-vD * .075); gl_FragColor = vec4(mix(c, vec3(.013, .066, .056), far * .7), a * (1. - far * .45));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.haze.renderOrder=1.6;let o=new Ye(1,1);o.rotateX(-Math.PI/2),this.spotLook=new ci(new Float32Array(Vh*2),2).setUsage(ni),o.setAttribute("aSpot",this.spotLook),this.spots=Array.from({length:Vh},()=>({life:0})),this.spot=0,this.stain=s(o,Vh,ce(new he({transparent:!0,depthWrite:!1,roughness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{tag:"stain",vertexHead:"attribute vec2 aSpot; varying vec2 vSpot, vP;",vertex:"vSpot = aSpot; vP = uv * 2. - 1.;",fragmentHead:`varying vec2 vSpot, vP; ${Ff}`,color:"{ float a = atan(vP.y, vP.x), r = length(vP) * (1.12 + .55 * (n2(vec2(a * 1.6 + vSpot.y * 40., vSpot.y * 9.)) - .5) + .3 * (n2(vP * 5. + vSpot.y * 30.) - .5)); float w = smoothstep(.72, .60, r) + .8 * step(.93, h2(floor(vP * 6. + vSpot.y * 50.))) * smoothstep(1., .8, length(vP)) * step(.6, r); if (w * vSpot.x < .02) discard; diffuseColor = vec4(mix(vec3(.060, .004, .003), vec3(.115, .0035, .0025), clamp(vSpot.x * 1.6 - .8, 0., 1.)), clamp(w, 0., 1.) * min(1., vSpot.x * 1.4) * .9); }"})),this.stain.receiveShadow=!0,this.stain.renderOrder=1,this.drops=Array.from({length:Kc},()=>({on:!1})),this.drop=0,this.fall=s(new Ji(1,7,5),Kc,new he({color:5900294,roughness:.12}))}dispose(){this.scene.remove(this.group);for(let t of[this.haze,this.stain,this.fall])t.geometry.dispose(),t.material.dispose(),t.dispose();xa.uWound.value.forEach(t=>t.set(0,0,0,0))}open(t,e,i,n){this.list.length===Is&&this.list.shift();let s={s:t,around:2.5+e*.55,r:i,power:n,t:0,film:0,next:0,run:0};return this.list.push(s),s}puff(t,e,i,n,s,r,o=0,h=0,l=0){let c=this.puffs[this.at=(this.at+1)%Hh];Object.assign(c,{x:t,y:e,z:i,size:n,dense:s,life:r,t:0,vx:o,vy:h,vz:l,id:Math.random()})}mark(t,e,i,n=0,s=1){this.terrain.height(t,e)<ft+.02||Object.assign(this.spots[this.spot=(this.spot+1)%Vh],{x:t,z:e,size:i,way:n,long:s,life:70,t:0,id:Math.random()})}drip(t,e,i,n=0,s=0,r=0,o=.014+Math.random()*.012){Object.assign(this.drops[this.drop=(this.drop+1)%Kc],{x:t,y:e,z:i,vx:n,vy:s,vz:r,size:o,on:!0})}burst(t,e,i,n){let s=()=>(Math.random()-.5)*2;if(e<ft+.1)for(let r=0;r<20*this.most;r++){let o=Math.random()*ct,h=.2+Math.random()*1.9;this.puff(t+s()*n*.6,Math.min(ft-.1,e+s()*n*.7),i+s()*n*.6,.2+Math.random()*.42,.3+Math.random()*.3,8+Math.random()*6,Math.cos(o)*h,s()*.75+.1,Math.sin(o)*h)}e>ft-n*.9&&this.spurt(t,Math.max(e+n*.5,ft+.05),i,0,0,16)}spurt(t,e,i,n,s,r){for(let o=0;o<r;o++){let h=Math.random()*ct,l=Math.random()*1.5;this.drip(t+Math.cos(h)*.12,e,i+Math.sin(h)*.12,Math.cos(h)*l+n*(.5+Math.random()),.7+Math.random()*2,Math.sin(h)*l+s*(.5+Math.random()),.005+.017*Math.random()**2)}}jerk(t,e,i,n,s,r){let o=()=>(Math.random()-.5)*2;if(e<ft+.1)for(let h=0;h<5*this.most;h++)this.puff(t+o()*r*.7,Math.min(ft-.08,e+o()*r*.6),i+o()*r*.7,.18+Math.random()*.36,.24+Math.random()*.3,8+Math.random()*5,n*(.4+Math.random()*2)+o()*.6,.05+o()*.4,s*(.4+Math.random()*2)+o()*.6);if(e>ft-r*.9&&this.spurt(t,Math.max(e+r*.3,ft+.05),i,n*1.3,s*1.3,16),e>ft)for(let h=0;h<3;h++)this.mark(t+n*Math.random()*.9+o()*.25,i+s*Math.random()*.9+o()*.25,.12+Math.random()*.22,Math.atan2(s,n)+o()*.3,1.6+Math.random()*1.6)}update(t,e){let i=e.c,n=e.s,s=e.r,r=e.rings,o=xa.uWound.value,h=xa.uHurt.value;for(let m=0;m<Is;m++){let g=this.list[m];if(!g){o[m].z=0;continue}g.t+=t*(1+5*e.moult.fresh);let p=1;for(;p<r-1&&n[p]<g.s;)p++;let v=(p-1)*3,M=p*3,y=(p+1)*3,_=i[M+1],S=_<ft-s[p]*.2,R=k(26,5,g.t)*g.power,C=Math.hypot(i[v]-i[y],i[v+2]-i[y+2])||1,w=Math.sign(g.around-2.5),b=-(i[v+2]-i[y+2])/C*w,A=(i[v]-i[y])/C*w;if(g.film=_t(g.film,S?.16*R:Math.max(g.film*.985,R),S?1.6:R>.05?.55:.02,t),g.run=_t(g.run,S?.3:1,S?.3:.45,t),o[m].set(g.s,g.around,g.r,g.run),h[m].set(R,k(12,45,g.t),k(70,170,g.t),g.film),R>.04){let E=()=>(Math.random()-.5)*s[p],D=i[M]+b*s[p]*.55+E(),z=i[M+2]+A*s[p]*.55+E(),T=g.x===void 0?0:i[M]-g.x,I=g.x===void 0?0:i[M+2]-g.z,L=Math.hypot(T,I);if(g.next-=t,S){let U=q(.42,.24,R)/this.most,O=Math.min(4,L/U|0);(g.x===void 0||L>1.5)&&(g.x=i[M],g.z=i[M+2]);for(let W=1;W<=O;W++)this.puff(g.x+T*W/O+b*s[p]*.6+E()*.5,Math.min(ft-.1,_+s[p]*.4+E()*.4),g.z+I*W/O+A*s[p]*.6+E()*.5,.15+.11*Math.random(),.34+.4*R,5+4*R,b*.14+T*.5+E()*.2,.03+Math.random()*.07,A*.14+I*.5+E()*.2);O?(g.x=i[M],g.z=i[M+2],g.next=.3):g.next<0&&(g.next=q(.9,.24,R)*(.7+Math.random()*.6)/this.most,this.puff(D,Math.min(ft-.1,_+s[p]*.5),z,.12+.12*Math.random(),.34+.38*R,5+4*R,b*.12+E()*.2,.05+Math.random()*.08,A*.12+E()*.2))}else g.x=void 0,g.next<0&&(g.next=q(2.4,.22,R)*(.6+Math.random()*.8),this.drip(i[M]+b*s[p]*.92,_-s[p]*.2,i[M+2]+A*s[p]*.92)),(g.way=(g.way||0)+e.speed*t)>.42&&g.t<14&&(g.way=0,Math.random()<R&&this.mark(i[M]+b*s[p]*.7,i[M+2]+A*s[p]*.7,.05+.09*Math.random()*R,Math.atan2(i[v+2]-i[y+2],i[v]-i[y]),2+Math.random()*3))}}let l=0,c=this.o,u=this.look.array;c.rotation.set(0,0,0),this.puffs.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=0;return}l++,m.t+=t;let p=m.t/m.life,v=Math.exp(-1.5*t),M=this.terrain;m.vx*=v,m.vy*=v,m.vz*=v;let y=te.uTime.value*.5;m.x+=(m.vx+Math.sin(y+m.id*40+m.z)*.035)*t,m.y+=(m.vy+Math.sin(y*1.3+m.id*70)*.018)*t,m.z+=(m.vz+Math.cos(y*.8+m.id*50+m.x)*.035)*t;let _=m.size*(1+2.9*Math.sqrt(p));m.y=et(m.y,M.groundHeight(m.x,m.z)+.08,ft-.05),c.position.set(m.x,m.y,m.z),c.scale.setScalar(_*1.7),c.updateMatrix(),this.haze.setMatrixAt(g,c.matrix),u[g*3]=m.dense*k(0,.03,p)*(1-k(.18,1,p))**1.3,u[g*3+1]=m.id,u[g*3+2]=m.t,p>=1&&(m.life=0)}),this.haze.visible=l>0,l&&(this.look.needsUpdate=this.haze.instanceMatrix.needsUpdate=!0),l=0,this.drops.forEach((m,g)=>{if(m.on){m.vy-=9.2*t,m.x+=m.vx*t,m.y+=m.vy*t,m.z+=m.vz*t;let p=this.terrain.height(m.x,m.z);m.y<Math.max(p,ft)&&(m.on=!1,p<ft?(this.puff(m.x,ft-.07,m.z,.05+m.size*2,.5,3.5),this.water.pond.poke(m.x,m.z,.16,-.01)):this.mark(m.x,m.z,m.size*q(6,11,Math.random())))}m.on?(l++,c.position.set(m.x,m.y,m.z),c.scale.set(m.size,m.size*(1+Math.min(1.2,Math.abs(m.vy)*.25)),m.size)):(c.position.set(0,-50,0),c.scale.setScalar(1e-4)),c.updateMatrix(),this.fall.setMatrixAt(g,c.matrix)}),(this.fall.visible||l)&&(this.fall.instanceMatrix.needsUpdate=!0),this.fall.visible=l>0,l=0;let d=this.spotLook.array,f=this.terrain,x=this.nrm||(this.nrm=new G);this.spots.forEach((m,g)=>{if(m.life<=0){c.position.set(0,-50,0),c.scale.setScalar(1e-4),c.quaternion.identity(),c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix);return}l++,m.t+=t,m.t>m.life&&(m.life=0),d[g*2]=(1-k(.55,1,m.t/70))*q(1,.72,k(0,14,m.t)),d[g*2+1]=m.id;let p=.12;x.set(f.height(m.x-p,m.z)-f.height(m.x+p,m.z),p*2,f.height(m.x,m.z-p)-f.height(m.x,m.z+p)).normalize(),c.quaternion.setFromUnitVectors(Uf,x).multiply((this.spin||(this.spin=new gi)).setFromAxisAngle(Uf,-m.way)),c.position.set(m.x,f.height(m.x,m.z)+.022,m.z),c.scale.setScalar(m.size*1.6*q(.5,1,k(0,.5,m.t))),c.scale.x*=m.long,c.updateMatrix(),this.stain.setMatrixAt(g,c.matrix)}),(this.stain.visible||l)&&(this.spotLook.needsUpdate=this.stain.instanceMatrix.needsUpdate=!0),this.stain.visible=l>0,c.quaternion.identity()}};var va={uMoult:{value:new xe(-9,0,0,0)}},tu=`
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
}`,di=150,Tr=30,Jc=8,Cn=24,oi=Cn+1,Qc=1.5,kf=.42,rv=`
uniform sampler2D uScale; uniform float uFade; varying vec2 vLoose; float mCrease = 0., mWindow = 0.;
float mHash(vec2 c) { c = fract(c * vec2(.1031, .1030)); c += dot(c, c.yx + 33.33); return fract((c.x + c.y) * c.y * 7.13); }
float mNoise(vec2 p, float per) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); float a = mod(i.x, per), b = mod(i.x + 1., per); return mix(mix(mHash(vec2(a, i.y)), mHash(vec2(b, i.y)), f.x), mix(mHash(vec2(a, i.y + 1.)), mHash(vec2(b, i.y + 1.)), f.x), f.y); }
float mFold(float n) { n = 1. - abs(n * 2. - 1.); return n * n * n; }
vec3 mBump(vec3 n, float up) { vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), a = cross(dy, n), b = cross(n, dx); float det = dot(dx, a); return normalize(abs(det) * n + sign(det) * (dFdx(up) * a + dFdy(up) * b)); }`,Wh=class{constructor(t){this.python=t;let e=new Bt,i=di+1+Tr+Jc,n=[],s=h=>{let l=new ee(new Float32Array(i*oi*h),h);return l.setUsage(ni),l};e.setAttribute("position",s(3)),e.setAttribute("normal",s(3)),e.setAttribute("uv",s(2)),e.setAttribute("aLoose",s(2));for(let h=0;h<i-1;h++)for(let l=0;l<Cn;l++){let c=h*oi+l;n.push(c,c+1,c+oi,c+1,c+oi+1,c+oi)}e.setIndex(n),this.fade={value:1};let r=t.textures;this.mesh=new Jt(e,ce(new he({normalMap:r.normal,normalScale:new ne(.62,.62),roughness:.4,transparent:!0,side:fe}),{tag:"moult",uniforms:{uScale:{value:r.shade},uFade:this.fade},vertexHead:"attribute vec2 aLoose; varying vec2 vLoose;",vertex:"vLoose = aLoose;",fragmentHead:rv,color:`{ float x = vNormalMapUv.x / 5., s = vNormalMapUv.y * .62; vec4 k = texture2D(uScale, vNormalMapUv);
        float torn = mNoise(vec2(x * 9., 3.5), 9.) * .55 + mNoise(vec2(x * 34., s * 6.), 34.) * .22; if (s < torn) discard; // ragged where the lips split
        float rent = mNoise(vec2(x * 7., s * .55 + 11.), 7.) - .12 * mNoise(vec2(x * 40., s * 7.), 40.); if (rent > .865 && vLoose.x > .25) discard;
        float pleat = mFold(mNoise(vec2(x * 11. + sin(s * 1.7) * .25, s * .8), 11.)), across = mFold(mNoise(vec2(x * 5., s * 4.6), 5.)), fine = mFold(mNoise(vec2(x * 29., s * 7.5 + 5.), 29.));
        mCrease = pleat * (.30 + .75 * vLoose.x) + across * (.22 + .5 * vLoose.x + .8 * vLoose.y) + fine * (.22 + .5 * max(vLoose.x, vLoose.y));
        float d = abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, belly = smoothstep(.62, .8, d); mWindow = smoothstep(.12, .72, k.r);
        float ghost = smoothstep(.90, .97, k.g); // the pale flecks leave a mark in the skin
        diffuseColor.rgb = mix(vec3(.60, .49, .33), vec3(.36, .285, .165), mWindow) * (.82 + .36 * k.g) * (1. - .25 * vLoose.x * mNoise(vec2(x * 6., s * 1.3 + 20.), 6.)) + vec3(.17, .155, .115) * min(1., mCrease) + ghost * .06;
        diffuseColor.a = mix(.62, mix(.16, .30, belly), mWindow) + .40 * min(1., mCrease) + .16 * ghost + .10 * vLoose.y + .42 * vLoose.y * vLoose.y * vLoose.y; }`,normal:`#include <normal_fragment_maps>
normal = mBump(normal, mCrease * mix(.036, .085, vLoose.x) * mix(1., .25, smoothstep(.006, .03, length(fwidth(vNormalMapUv)) * .3)));`,rough:"roughnessFactor = mix(.62, .27, mWindow) + .12 * mNoise(vec2(vNormalMapUv.x * 4., vNormalMapUv.y * 3.), 20.);",end:`{ float through = max(0., dot(-normal, directLight.direction)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, .98, .74) * directLight.color * through * .26; }
        diffuseColor.a = clamp(diffuseColor.a + .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5), 0., .97) * uFade;`}));let o=new Vn({depthPacking:hr,side:fe});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("void main() {","void main() { if (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) > .42) discard;")},o.customProgramCacheKey=()=>"moult-depth",this.mesh.customDepthMaterial=o,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.visible=!1,t.scene.add(this.mesh),this.at=Array.from({length:i},()=>({x:0,y:0,z:0,sx:1,sz:0,m:0,r:0,u:0,flat:0,press:0,goal:0,cuff:0,still:!1})),this.angle=Array.from({length:oi},(h,l)=>{let c=l%Cn/Cn*6.2831853;return[Math.cos(c),Math.sin(c)]}),this.crease=new Float32Array((di+1)*oi*2),this.reset()}reset(){this.phase="",this.dull=this.fresh=this.wait=0,this.front=-9,this.mesh.visible=!1,this.write()}write(){va.uMoult.value.set(this.front,this.dull,this.fresh,this.dull*k(-.45,-.75,this.front/this.python.headLength))}get off(){return this.phase==="off"}ripen(){this.phase="dull",this.wait=0}begin(){let t=this.python;this.phase="off",this.front=-1.5*t.headLength,this.from=t.odometer,this.L=t.grown+5,this.fade.value=1,this.at.forEach(e=>{e.flat=e.press=e.goal=0,e.still=e.laid=!1}),this.mesh.visible=!1;for(let e=0;e<=di;e++)for(let i=0;i<oi;i++){let n=e/di*this.L,[s,r]=this.angle[i],o=(e*oi+i)*2;this.crease[o]=It(n*2.3+7,s*1.7+9)*.55+It(n*5.7,r*2.6+3)*.45,this.crease[o+1]=It(n*1.1+31,s*2.4+r*1.3)*.6+It(n*3.9+5,r*3.1-s)*.4}}update(t){let e=this.python,i="";if(this.fresh=Math.max(0,this.fresh-t/80),this.phase==="dull"){let n=this.dull;this.dull=Math.min(1,this.dull+t/10),this.wait+=t,n<.7&&this.dull>=.7&&(i="ripe"),this.mesh.visible&&(this.fade.value=Math.max(0,this.fade.value-t/6),this.fade.value||(this.mesh.visible=!1))}else if(this.phase==="off"){let n=Math.max(0,e.odometer-this.from);this.from=Math.max(this.from,e.odometer),this.front+=n*.5,this.fresh=1,this.front>=e.length&&(this.phase="left",this.dull=0,this.front=-9,this.end=e.length,i="done")}return(this.phase==="off"||this.phase==="left")&&this.lay(t),this.write(),i}body(t,e){let i=this.python,n=i.s,s=i.c,r=0,o=i.rings;for(;o-r>1;){let d=r+o>>1;n[d]<=t?r=d:o=d}let h=et((t-n[r])/(n[o]-n[r]||1)),l=r*3,c=o*3,u=Math.hypot(s[l]-s[c],s[l+2]-s[c+2]);e.x=q(s[l],s[c],h),e.y=q(s[l+1],s[c+1],h),e.z=q(s[l+2],s[c+2],h),u>1e-4&&(e.sx=-(s[l+2]-s[c+2])/u,e.sz=(s[l]-s[c])/u,e.m=et((s[l+1]-s[c+1])/u,-2,2)),e.r=q(i.r[r],i.r[o],h)}over(t,e){return t+e-kf*(1-Math.exp(-e/kf))}rest(t,e){let i=et(t/this.L)*di,n=Math.min(di-1,Math.floor(i)),s=i-n,r=this.at[n],o=this.at[n+1].laid?this.at[n+1]:r;for(let h of["x","y","z","sx","sz","m","r","flat","press"])e[h]=q(r[h],o[h],s)}lay(t){let e=this.python,i=e.terrain,n=this.phase==="off",s=n?this.front:this.end;if(s<=0)return;this.mesh.visible=!0,this.beat=(this.beat||0)+1;let r=n;for(let h=0;h<=di;h++){let l=this.at[h],c=l.u=h/di*this.L;if(c>s)break;let u=this.over(s,s-c);if(l.still=l.laid&&l.flat>=1&&c<s-Qc,n&&u<e.length)this.body(u,l),l.laid=!0,l.flat=0,l.r=Math.max(l.r*1.06,e.radius(c)*.82)+.014;else if(l.laid&&l.flat<1){r=!0,l.still=!1,l.flat=Math.min(1,l.flat+t*.7),l.r=_t(l.r,e.radius(c)*.98,1.6,t);let d=i.height(l.x,l.z),f=Math.max(d,ft-.03)+l.r*q(.74,.46,k(0,1,l.flat))*(1-.96*l.press);l.y=_t(l.y,f,5,t),l.flat>=1&&(l.y=f)}else l.laid&&(r=this.tread(l,h,t)||r)}for(let h=0;h<Tr;h++){let l=this.at[di+1+h],c=Math.min(Qc,s)*(1-h/(Tr-1))**1.35,u=this.over(s,c);l.u=s-c,l.still=!1,l.cuff=Math.exp(-c/.5),n&&u<e.length?(this.body(u,l),l.flat=0,l.r=Math.max(l.r*1.06,e.radius(l.u)*.82)+.014):(this.rest(l.u,l),l.cuff*=1-.6*l.flat)}let o=this.at[di+Tr];for(let h=0;h<Jc;h++){let l=this.at[di+1+Tr+h],c=(h+1)/Jc*3.5,u=o.r*.055+.012;n?(this.body(Math.max(0,s-Math.sin(c)*u*1.7),l),l.flat=0,l.r=l.r+u*(1.05+Math.cos(c))):(Object.assign(l,o),l.r*=1-.05*h),l.u=s,l.cuff=o.cuff,l.still=!1}(r||this.busy)&&this.skin(s,n),this.busy=r}tread(t,e,i){let n=this.python;if(t.goal<1&&(e+this.beat)%3===0){let r=n.c;for(let o=0;o<=n.rings;o+=3){let h=r[o*3]-t.x,l=r[o*3+2]-t.z,c=n.r[o]+t.r*1.15+.12;if(h*h+l*l<c*c&&r[o*3+1]-t.y<t.r+n.r[o]+.3){for(let u=-3;u<=3;u++){let d=this.at[e+u];e+u>=0&&e+u<=di&&(d.goal=Math.max(d.goal,[1,.8,.45,.14][Math.abs(u)]))}break}}}if(t.press>=t.goal)return!1;let s=Math.max(this.python.terrain.height(t.x,t.z),ft-.03);return t.press=Math.min(t.goal,t.press+i*6),t.y=s+t.r*.46*(1-.96*t.press),t.still=!1,!0}skin(t,e){let i=this.mesh.geometry,n=i.attributes.position.array,s=i.attributes.normal.array,r=i.attributes.uv.array,o=i.attributes.aLoose.array,h=this.python.section,l=this.python.terrain,c=this.at.length,u=this.crease,d=Math.max(0,t-Qc),f=c,x=(m,g,p,v)=>{let M=k(0,1,g.flat),y=g.cuff,_=m>di+Tr?1:0,S=k(.9,0,p),R=Math.min(di-1,Math.floor(v)),C=v-R;for(let w=0;w<oi;w++){let b=h[Math.round(w%Cn/Cn*(h.length-1))],[A,E]=this.angle[w],D=(R*oi+w)*2,z=q(u[D],u[D+oi*2],C),T=q(u[D+1],u[D+1+oi*2],C),I=y>.02?y*(.21*(.5+.5*Math.sin(p*19+3.2*It(p*.9+A*1.1,E*1.1+5)))*(.55+.45*It(A*2+3,E*2+p*1.6))+.07*(1-_)):0,L=Math.max(1-.4*M,1+z*(.05+.17*M)+I+S*(.05+.1*T)),U=1-.75*M*Math.max(0,b.y)*Math.max(0,1-b.x*b.x*1.3),O=m*oi+w,W=b.x*g.r*L*(1+.06*M)+T*g.r*.3*M,J=(b.y*g.r*q(1,.55,M)*U*L+(T*.3+z*.22)*g.r*M)*(1-.96*g.press),it=g.m*(1-M),lt=1/Math.hypot(1,it),X=-it*lt*J+z*g.r*.1*M,V=g.x+g.sx*W+g.sz*X,$=g.z+g.sz*W-g.sx*X;n[O*3]=V,n[O*3+2]=$,n[O*3+1]=Math.max(g.y+J*lt,l.height(V,$)+.012+(b.y>0?.02*M:0)),r[O*2]=w/Cn*5,r[O*2+1]=p/.62,o[O*2]=M,o[O*2+1]=y}};for(let m=0;m<c;m++){let g=this.at[m],p=g.u;if(m<=di&&(p>d||!g.laid))g=this.at[di+1],p=g.u;else if(g.still&&g.drawn)continue;f=Math.min(f,m),x(m,g,p,et(p/this.L)*di),this.at[m].drawn=this.at[m].still}for(let m=Math.max(0,f-1);m<c;m++){let g=Math.max(0,m-1)*oi,p=Math.min(c-1,m+1)*oi;for(let v=0;v<oi;v++){let M=v?v-1:Cn-1,y=v<Cn?v+1:1,_=m*oi,S=n[(_+y)*3]-n[(_+M)*3],R=n[(_+y)*3+1]-n[(_+M)*3+1],C=n[(_+y)*3+2]-n[(_+M)*3+2],w=n[(p+v)*3]-n[(g+v)*3],b=n[(p+v)*3+1]-n[(g+v)*3+1],A=n[(p+v)*3+2]-n[(g+v)*3+2],E=R*A-C*b,D=C*w-S*A,z=S*b-R*w,T=Math.hypot(E,D,z);if(T>1e-9){let I=(_+v)*3;s[I]=E/T,s[I+1]=D/T,s[I+2]=z/T}}}for(let m in i.attributes)i.attributes[m].needsUpdate=!0}};var ya=(a,t,e,i,n)=>{let s=n*n,r=s*n;return(2*r-3*s+1)*a+(r-2*s+n)*t+(3*s-2*r)*e+(r-s)*i},Ge=2600,Ar=22,Bf=9,Of=1.25,qh=[.2,.31,.45,.32,.7,.25,.95,.18],eu=a=>t=>{let e=0;for(;e<a.length-2&&t>a[e+1][0];)e++;let i=l=>a[et(l,0,a.length-1)],n=i(e),s=i(e+1),r=et((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),h=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*r**3-3*r*r+1)*n[1]+(r**3-2*r*r+r)*o+(-2*r**3+3*r*r)*s[1]+(r**3-r*r)*h};function av(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=Pe(9),r=Array.from({length:128},()=>s());for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=-9,d=0,f=c/64,x=l/64;for(let m=0;m<2;m++){let g=Math.floor(f-m*.5)+.5+m*.5,p=Math.floor(x-m*.5)+.5+m*.5,v=(f-g)*2,M=(x-p)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(M),1.25),.8),_=1-Math.pow(et(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-M*.2;_>u&&(u=_,d=((Math.floor(p)+8)%8*8+(Math.floor(g)+8)%8)*2+m)}i[l*512+c]=u,n[l*512+c]=r[d]}let o=l=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let m=0;m<512;m++)l(d.data,(x*512+m)*4,m,x),d.data[(x*512+m)*4+3]=255;u.putImageData(d,0,0);let f=new vi(c);return f.flipY=!1,f.wrapS=f.wrapT=Hi,f.anisotropy=8,f},h=(l,c)=>i[(c+512)%512*512+(l+512)%512];return{normal:o((l,c,u,d)=>{let f=(h(u-1,d)-h(u+1,d))*7,x=(h(u,d-1)-h(u,d+1))*7,m=1/Math.hypot(f,x,1);l[c]=127+f*m*127,l[c+1]=127+x*m*127,l[c+2]=127+m*127}),shade:o((l,c,u,d)=>{l[c]=et(h(u,d)*.9+.1)*255,l[c+1]=n[d*512+u]*255,l[c+2]=0})}}var Gf={value:1},iu={value:0},Wf=`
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
}`,Ps={w:.212,top:.196,low:.186};function Hf(a,t){let e=eu([[0,Ps.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=eu([[0,Ps.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=eu([[0,Ps.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},r=56,o=34,h=[],l=[],c=[],u=[],d=[],f=(b,A,E)=>Math.exp(-(((b-A)/E)**2));for(let b=0;b<=r;b++){let A=b/r,E=1-Math.pow(1-A,1.35),D=E>.86?Math.pow(Math.max(0,1-((E-.86)/.14)**2),.5):1,z=-.06+E*1.06;for(let T=0;T<=o;T++){let I=T/o*Math.PI,L=Math.cos(I),U=Math.sin(I),O=Math.abs(T/o-.5)*2,W=e(E)*D,J=(a?i(E):n(E))*D,it=0,lt=1,H=0,X=0;if(a){it+=.034*f(E,.2,.11)*f(O,.5,.24)-.03*f(O,0,.16)*k(.52,.3,E)*k(.06,.26,E)+.036*f(E,.635,.1)*f(O,.44,.13)-.022*f(E,.8,.07)*f(O,.52,.2)-.012*f(E,.655,.06)*f(O,.72,.13);let N=f(E,.945,.014)*f(O,.5,.055);it-=N*.022,X+=N;for(let wt of[.79,.84,.885,.925]){let bt=f(E,wt,.011)*f(O,.9,.032);it-=bt*.018,X+=bt*.85}H=k(.78,.97,O)*k(.12,.4,E)}else{it+=.02*f(E,.2,.13)*f(O,.7,.3);for(let N of[.5,.56,.62,.68]){let wt=f(E,N,.012)*f(O,.9,.04);it-=wt*.012,X+=wt*.6}}it*=k(0,.1,E);let V=q(1,.79,k(0,.3,E)),$=Math.sign(L)*Math.pow(Math.abs(L),V)*(W+it*Math.abs(L)),tt=(a?1:-1)*Math.pow(Math.abs(U),V)*(J+it*U)+(a?-.006:.002)*k(0,.2,E);h.push($,tt+(E-.5)*.012*k(0,.2,E),z),lt=1-.8*et(X),O>.985&&(lt*=q(1,.4,k(.16,.42,E)));let st=new $t(.036,.19,.026).lerp(new $t(.13,.35,.035),k(.2,.75,O)),j=new $t(.56,.6,.19),at=a?st.lerp(j,H*.75):new $t(.32,.47,.08).lerp(new $t(.74,.7,.34),k(.95,.5,O)),pt=a?k(.55,.8,It($*26+40,z*26))*.35*k(.9,.5,E):0;if(at.lerp(new $t(.62,.72,.4),pt),l.push(at.r,at.g,at.b,k(.1,.55,E)*(a?q(.3,.85,H):.6)),c.push(lt),u.push((a?I+Math.PI/2:Math.PI/2-I)/ct*5,z),b<r&&T<o){let N=b*(o+1)+T;a?d.push(N,N+1,N+o+1,N+1,N+o+2,N+o+1):d.push(N,N+o+1,N+1,N+1,N+o+1,N+o+2)}}}let x=new Bt;x.setAttribute("position",new St(h,3)),x.setAttribute("aTint",new St(l,4)),x.setAttribute("aDim",new St(c,1)),x.setAttribute("uv",new St(u,2)),x.setIndex(d),x.computeVertexNormals();let m=(b,A)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${b} = vec3(${b}.x, c * ${b}.y - s * (${b}.z - ${A}), s * ${b}.y + c * (${b}.z - ${A}) + ${A}); }`,g={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:Gf,uWet:iu,...va},vertexNormal:m("objectNormal","0.")},p=ce(new he({normalMap:t.normal,normalScale:new ne(.72,.72),roughness:.4,side:fe}),{...g,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${m("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${Wf}
${tu}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = jMoult(mix(skin, tint, vTint.a), vNormalMapUv.y * .62, vNormalMapUv, hk) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld);"}),v=new Jt(x,p);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=p.userData.depth,v.userData.jaw=s;let M=[],y=[];for(let b=0;b<=16;b++){let A=b/16*.955,E=A>.86?Math.sqrt(Math.max(0,1-((A-.86)/.14)**2)):1;for(let D=0;D<=8;D++){let z=D/4-1;if(M.push(z*e(A)*E*.93,(a?1:-1)*((1-z*z)*(a?.1:.05)*E+.004)+(A-.5)*.012,-.06+A*1.06),b<16&&D<8){let T=b*9+D;y.push(T,T+1,T+9,T+1,T+10,T+9)}}}let _=new Bt;_.setAttribute("position",new St(M,3)),_.setIndex(y),_.computeVertexNormals(),v.add(new Jt(_,ce(new he({color:14191238,roughness:.32,side:fe}),{...g,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:m("transformed",".12")})));let S=[],R=new $r(.0085,.06,5);R.translate(0,.03,0);let C=ce(new he({color:15985362,roughness:.3}),{tag:"tooth"});for(let b=0;b<9;b++)for(let A of[-1,1]){let E=.5+b*.05,D=new Jt(R,C),z=E>.86?Math.sqrt(1-((E-.86)/.14)**2):1;D.position.set(A*e(E)*z*.84,0,-.06+E*1.06),D.rotation.x=a?Math.PI+.5:-.5,D.scale.setScalar(b>5?1.25:1),S.push(D)}let w=new Ae;return w.add(...S),v.userData.teeth=w,w.visible=!1,v}function Vf(a){let t=ce(new he({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",uniforms:va,vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye; uniform vec4 uMoult;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(mix(vec3(.004), iris, slit), vec3(.30, .37, .42) * (.9 + .1 * slit), uMoult.w * .86); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), mix(vec3(.07, .24, .03), vec3(.13, .16, .10), uMoult.w), lid); }`}),e=new Jt(new Ji(.058,24,18),t);return e.position.set(a*.2,.122,.64),e.rotation.set(-.14,a*1.18,0,"YXZ"),e}var Xh=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(Ge),this.pz=new Float32Array(Ge),this.p3=new Float32Array(Ge*6),this.here=new Float32Array(6),this.high=0,this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=av(),this.build(300),this.moult=new Wh(this)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Bt,n=[],s=Ar+1,r=(l,c)=>{let u=new ee(new Float32Array(l*c),c);return u.setUsage(ni),u};i.setAttribute("position",r((e+1)*s,3)),i.setAttribute("normal",r((e+1)*s,3)),i.setAttribute("uv",r((e+1)*s,2)),i.setAttribute("aTouch",r((e+1)*s,1));for(let l=0;l<e;l++)for(let c=0;c<Ar;c++){let u=l*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(l,c)=>{let u=c/Ar*ct,d=_=>{let S=-Math.cos(_),R=-Math.sin(_),C=S<0?.74:1,w=1+.055*Math.pow(Math.max(0,S),6);return[R*(1.03+.03*Math.max(0,-S)),Math.sign(S)*Math.pow(Math.abs(S),S<0?.8:1)*C*w]},[f,x]=d(u),m=d(u-.02),g=d(u+.02),p=m[1]-g[1],v=g[0]-m[0],M=Math.hypot(p,v)||1,y=p*f+v*x<0?-1:1;return{x:f,y:x,nx:p/M*y,ny:v/M*y}}),this.material||(this.material=ce(new he({normalMap:this.textures.normal,normalScale:new ne(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:iu,uSunk:this.steady={value:0},...xa,...va},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${Wf}
${tu}
${Nf}`,vertex:`vTouch = aTouch; { float d = max(0., ${ft} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jMoult(jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv), vNormalMapUv.y * .62, vNormalMapUv, texture2D(uScale, vNormalMapUv)); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv) * (1. - .82 * vTouch * vTouch);",normal:`#include <normal_fragment_maps>
if (wFlat > 0.) normal = normalize(mix(normal, nonPerturbedNormal, wFlat)); if (wUp != 0. && wEdge < .5) normal = wBump(normal, wUp);`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .19, wGloss * .85); if (wEdge > .5) roughnessFactor = .9;"})),this.mesh=new Jt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Bt,h=[];o.setAttribute("position",r((e+1)*5,3)),o.setAttribute("color",r((e+1)*5,4));for(let l=0;l<e;l++)for(let c=0;c<4;c++){let u=l*5+c;h.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(h),this.shade=new Jt(o,new Bn({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:fe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Ae,this.upper=new Ae,this.lower=new Ae;let t=this.upperShell=Hf(!0,this.textures),e=this.lowerShell=Hf(!1,this.textures),i=(l,...c)=>{let u=new Ae;u.position.z=-.12,l.position.z=.12,u.add(...c),l.add(u)};i(this.upper,Vf(1),Vf(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Bt;s.setAttribute("position",new ee(new Float32Array(n*2*6),3));let r=[];for(let l=0;l<2;l++)for(let c=0;c<n-1;c++){let u=(l*n+c)*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(r),this.tongueMesh=new Jt(s,new Bn({color:1512220,side:fe})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new jr(1,24),h=new Float32Array(o.attributes.position.count*4);h[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ee(h,4)),this.headShade=new Jt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.held=null,this.p3.fill(0),this.here.fill(0),this.route=null,this.high=this.hang=0,this.way3=null,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,r=t,o=e;for(let h=0;h<Ge;h++){let l=(Ge-h)%Ge;this.px[l]=r,this.pz[l]=o,s=i+Math.sin(-h*ti*ct/7.4)*.62*k(0,2,h*ti),r-=Math.cos(s)*ti,o-=Math.sin(s)*ti}this.trail.clear(),this.moult.reset()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;if(this.high>.5&&this.way3){let e=this.head.position,i=this.way3;return{x:e.x+i.x*t,y:e.y+i.y*t,z:e.z+i.z*t}}return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*q(.63,1,k(.2,Math.min(5.5,this.length*.3),t))*Math.pow(et((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let r of this.bulges){let o=(t-r.s)/r.w;n+=r.size*Math.exp(-o*o)*k(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let h=this.rem>1e-5?t/this.rem:0;return e.x=q(this.pos.x,this.px[this.at],h),e.z=q(this.pos.z,this.pz[this.at],h),e}let i=Math.min((t-this.rem)/ti,Ge-2),n=i|0,s=i-n,r=(this.at-n+Ge)%Ge,o=(r-1+Ge)%Ge;return e.x=q(this.px[r],this.px[o],s),e.z=q(this.pz[r],this.pz[o],s),e}path3(t,e){this.path(t,e);let i=this.p3,n=this.here,s,r,o;if(t<=this.rem)s=-1,r=this.at,o=this.rem>1e-5?t/this.rem:0;else{let c=Math.min((t-this.rem)/ti,Ge-2),u=c|0;o=c-u,s=(this.at-u+Ge)%Ge,r=(s-1+Ge)%Ge}let h=c=>q(s<0?n[c]:i[s*6+c],i[r*6+c],o);if(e.on=h(4),!(e.on>0))return e;e.y=h(0),e.nx=h(1),e.ny=h(2),e.nz=h(3),e.k=h(5);let l=Math.hypot(e.nx,e.ny,e.nz)||1;return e.nx/=l,e.ny/=l,e.nz/=l,e}ride(t,e){this.route={R:t,u:0,k:1,from:this.rem,ramp:e,end:(t.n-1)*ti},this.slack=this.amp=this.spin=0,this.stretch=1}along(t,e){let{R:i,ramp:n,end:s}=this.route,r=et(t/ti,0,i.n-1.001),o=r|0,h=r-o,l=c=>q(i[c][o],i[c][o+1],h);return e.x=l("x"),e.z=l("z"),e[0]=l("y"),e[1]=l("nx"),e[2]=l("ny"),e[3]=l("nz"),e[4]=n>0?k(0,1.2,t):n<0?k(0,1.2,s-t):1,e[5]=l("k"),e}glide(t,e){let i=this.route,n=this.step3||(this.step3={}),s=i.u;for(i.u=et(i.u+t,0,i.end),this.odometer+=i.u-s;i.u+i.from>=i.k*ti;){this.along(i.k*ti-i.from,n),this.at=(this.at+1)%Ge,this.px[this.at]=n.x,this.pz[this.at]=n.z;for(let o=0;o<6;o++)this.p3[this.at*6+o]=n[o];i.k++}for(;i.u+i.from<(i.k-1)*ti;)this.at=(this.at-1+Ge)%Ge,i.k--;this.rem=i.u+i.from-(i.k-1)*ti,this.along(i.u,n),this.pos.x=n.x,this.pos.z=n.z;for(let o=0;o<6;o++)this.here[o]=n[o];let r=this.way3;return r&&Math.hypot(r.x,r.z)>.35&&(this.heading=this.travel=yh(this.heading,Math.atan2(r.z,r.x),5*e)),i.u>=i.end-1e-4}land(){let t=this.route,e=t.R,i=e.n-1;this.heading=this.travel=this.headYaw=Math.atan2(e.z[i]-e.z[i-6],e.x[i]-e.x[i-6]),this.route=null,this.here.fill(0),this.here[0]=this.terrain.height(this.pos.x,this.pos.z),this.here[2]=1}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,r=Math.sin(t)*n,o=9;for(let h=0;h<qh.length;h+=2)o=Math.min(o,this.terrain.clearance(e+s*qh[h],i+r*qh[h])-qh[h+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),r=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+r)return this.side=0,{goal:t,clear:1};let h=(d,f)=>{let x=this.pos.x,m=this.pos.z,g=this.heading,p=Math.min(0,o.clearance(x,m)-r+.02),v=Math.min(0,this.headSpace(g));for(let M=1;M<=s;M++){g+=et(qt(d-g),-n/f,n/f),x+=Math.cos(g)*n,m+=Math.sin(g)*n;let y=o.clearance(x,m)-r+.02,_=this.headSpace(g,x,m);if(y<p-.001||_<v-.001)return(M-1)/s;p=Math.min(0,y),v=Math.min(0,_)}return 1},l=-1,c=t,u=0;for(let d of[e,this.tightest]){for(let f=0;f<=20;f++)for(let x of f?[this.side||1,-(this.side||1)]:[0]){let m=t+x*f*.155,g=h(m,d),p=g-f*.004-(x&&x!==this.side?.03:0)+(g<.2?.2*Math.min(0,this.headSpace(m)):0);if(p>l&&(l=p,c=m,u=g,x&&(this.turning=x)),g===1&&(!f||x===this.side||!this.side))return this.side=f?x:0,{goal:m,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:r=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let h=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),l=e??this.travel,c=1;if(o&&this.withdraw(t,l,i))return;if(o&&this.speed>.02||o&&i>0){let g=this.feel(l,h);if((g.goal!==l||g.tight)&&(e=l=g.goal,g.tight&&(h=this.tightest,i=Math.min(i,3.2),n=6)),i*=k(0,.5,g.clear),this.trapped=g.clear<.2&&this.speed<.5?(this.trapped||0)+t:g.clear>.6?0:this.trapped,g.clear<.6&&this.trapped>.12){let p=t*1.8;this.back(p),this.bend(l,p*1.5),this.travel=this.heading}c=k(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=_t(this.speed,i,i>this.speed?r:r*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=_t(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/h);let u=e==null?0:qt(l-this.travel),d=et(u*7,-n,n);this.spin=_t(this.spin,d,14,t),this.travel=qt(this.travel+this.spin*t);let f=6.2+this.girth*3.4;this.phase+=this.speed*t*ct/f,this.amp=_t(this.amp??0,s*(1-.75*k(.25,1.3,Math.abs(u)))*k(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,m=this.speed*t;for(;m>1e-6;){let g=Math.min(m,ti*.8);this.bend(x,g),this.advance(Math.cos(this.heading)*g,Math.sin(this.heading)*g,o),m-=g}Math.abs(qt(this.travel-this.heading))>.9&&(this.travel=qt(this.heading+et(qt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=_t(this.speed,3.4,6,t);let s=this.speed*t,r=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+et(qt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==r&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],r=Math.hypot(this.pos.x-n,this.pos.z-s);if(r>i){this.pos.x+=(n-this.pos.x)/r*i,this.pos.z+=(s-this.pos.z)/r*i,this.rem=r-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=r,this.at=(this.at-1+Ge)%Ge}}bend(t,e){this.heading=qt(this.heading+et(qt(t-this.heading),-e/this.tightest,e/this.tightest));let i=this.behind||(this.behind={}),n=this.girth*2;this.path(n,i);let s=this.pos.x-i.x,r=this.pos.z-i.z;if(s*s+r*r>.04){let o=Math.atan2(r,s),h=n/this.tightest*.62;this.heading=qt(o+et(qt(this.heading-o),-h,h))}}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let h=this.pos.x-n,l=this.pos.z-s,c=Math.hypot(h,l),u=Math.hypot(t,e);if(c>.002&&h*Math.cos(this.heading)+l*Math.sin(this.heading)<-.3*c){this.pos.x=n,this.pos.z=s,this.back(Math.min(c,.12),this.slack>1.1);return}c>u*.2&&this.bend(Math.atan2(l,h),u*1.5),c>u&&(this.pos.x=n+h/c*u,this.pos.z=s+l/c*u)}if(i&&this.blocked){let h=this.behind||(this.behind={}),l=this.pos.x,c=this.pos.z,u=Math.hypot(l-n,c-s);this.pos.x=n,this.pos.z=s,this.path(this.girth*2,h);let d=n-h.x,f=s-h.z;if(u>1e-5&&d*d+f*f>.04){let x=Math.atan2(f,d),m=qt(Math.atan2(c-s,l-n)-x),g=x+et(m,-.85,.85),p=u*Math.max(0,Math.cos(m-et(m,-.85,.85)));if(p<u*.2){this.back(Math.min(u,.12),this.slack>1.1);return}this.pos.x=n+Math.cos(g)*p,this.pos.z=s+Math.sin(g)*p}else this.pos.x=l,this.pos.z=c}let r=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=r,this.drag+=r;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=ti;){let h=ti/o,l=q(this.px[this.at],this.pos.x,h),c=q(this.pz[this.at],this.pos.z,h);this.at=(this.at+1)%Ge,this.px[this.at]=l,this.pz[this.at]=c,this.p3.set(this.here,this.at*6),o-=ti}this.rem=o}get gather(){let t=Math.min(Bf,this.length*.55),e=t/Of/ct/(this.girth*1.75),i=1,n={},s={};for(let r=0;r<t;r+=.75)this.path(r,n),this.path(r+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*q(.2,1,k(.7,.97,i))}touches(t,e,i,n){let s={};for(let r=n;r<this.length-.4;r+=.2)if(this.path(r,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(r)*.8)**2)return r;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=_t(this.swim||0,k(-.12,-.42,this.terrain.height(e.x,e.z)-ft),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=_t(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?_t(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),iu.value=Math.max(this.wetness,te.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=_t(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=_t(this.lift,this.liftTo,7,t),this.stretch=_t(this.stretch,1,4.5,t),!this.high&&this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t),this.shed=this.moult.update(t)||this.shed;let i={};for(let n=0;n<this.length;n+=.7)this.path3(n,i),!(i.on>.5&&i.y>this.terrain.height(i.x,i.z)+.4)&&this.trail.press(i.x,i.z,this.radius(n)+.75,et(this.radius(n)*2.2))}dive(t){let e=this.snout,i=ft-Math.max(this.terrain.height(e.x,e.z),this.terrain.height(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,r=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=_t(this.fall,et((r-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=et(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=k(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,r=this.r,o=this.s,h=this.slack,l=Math.min(Bf,i*.55),c=l/(l+h),u={},d=this.terrain,f=Of,x=(l+h)*c/f,m=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*k(0,.7,h),g=Math.cos(this.headYaw),p=Math.sin(this.headYaw);for(let H=0;H<=e;H++){let X=H/e,V=i*(X*.82+X*X*.18);o[H]=V,r[H]=this.radius(V),this.path((V<l+h?V*c:V-h)*this.stretch,u),n[H*3]=u.x,n[H*3+2]=u.z}let v=this.tree||(this.tree=new Float32Array(4096*8)),M=this.free||(this.free=new Uint8Array(4096));if(this.climbing=!1,M.fill(0),this.high||this.route||this.climbed){for(let H=0;H<=e;H++){let X=H*8,V=o[H];if(this.path3(V<l+h?V*c:V-h,u),v[X+6]=u.on,!(u.on>0))continue;this.climbing=!0;let $=r[H]*An,tt=this.hang*(1-u.k)*Math.max(0,1-V/2.6)**2,st=this.time;v[X]=u.x+u.nx*$+tt*It(st*.33,41)*.26,v[X+1]=u.y+u.ny*$+tt*It(st*.27,47)*.14,v[X+2]=u.z+u.nz*$+tt*It(st*.31,53)*.26,v[X+3]=u.nx,v[X+4]=u.ny,v[X+5]=u.nz,v[X+7]=u.k,u.on>.5&&u.y>d.height(u.x,u.z)+.8&&(M[H]=1)}this.climbed=this.climbing}if(this.high=this.climbing?v[6]:0,h>.02){let H=[],X=[];for(let V=0;V<=e&&o[V]<l+h;V++){let $=Math.max(2,Math.round(.7*e/i)),tt=Math.max(0,V-$),st=Math.min(e,V+$),j=n[tt*3]-n[st*3],at=n[tt*3+2]-n[st*3+2],pt=Math.hypot(j,at)||1,N=o[V]/(l+h),wt=m*Math.sin(N*f*ct)*k(0,.25,N)*k(1,.75,N);wt=this.fit(V,$,wt),H.push(-at/pt*wt),X.push(j/pt*wt)}H.forEach((V,$)=>{n[$*3]+=V,n[$*3+2]+=X[$]})}{let H=this.deep||(this.deep=new Float32Array(4096)),X=!1;for(let V=0;V<=e;V++)H[V]=k(-.15,-.5,d.groundHeight(n[V*3],n[V*3+2])-ft),X||(X=H[V]>0);if(this.floating=X,X){let V=[],$=.35+.65*k(.3,3,this.speed);for(let tt=0;tt<=e;tt++){if(!H[tt]){V.push(0,0);continue}let st=Math.max(0,tt-1)*3,j=Math.min(e,tt+1)*3,at=n[st]-n[j],pt=n[st+2]-n[j+2],N=Math.hypot(at,pt)||1,wt=H[tt]*$*(.1+.2*o[tt]/i)*k(1,4,o[tt])*Math.sin(o[tt]*1.25-this.stroke)*(1-this.dead),bt=this.fit(tt,9,wt);V.push(-pt/N*bt,at/N*bt)}for(let tt=0;tt<=e;tt++)n[tt*3]+=V[tt*2],n[tt*3+2]+=V[tt*2+1]}}let y=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(y,Math.min(y*2.1,i*.46)),S=H=>{let X=2;for(;X<e-3&&o[X]<H;)X++;return X},R=H=>{let X=n[H*3],V=n[H*3+2],$=n[(H+2)*3]-n[(H-2)*3],tt=n[(H+2)*3+2]-n[(H-2)*3+2],st=Math.min(o[H],Math.hypot(X-this.pos.x,V-this.pos.z)*1.15),j=st/(Math.hypot($,tt)||1);return[X,V,$*j,tt*j,st]},C=H=>{let[X,V,$,tt,st]=R(H),j=this.pos.x,at=this.pos.z,pt=Math.atan2(-p,-g),N=0;for(let wt=1;wt<=12;wt++){let bt=wt/12,Et=ya(this.pos.x,-g*st,X,$,bt),gt=ya(this.pos.z,-p*st,V,tt,bt),ie=Math.atan2(gt-at,Et-j);N=Math.max(N,Math.abs(qt(ie-pt))/Math.max(.02,Math.hypot(Et-j,gt-at))*this.girth*.72),pt=ie,j=Et,at=gt}return N},w=y,b=1e9;for(let H=0;H<=5;H++){let X=q(y,_,H/5),V=C(S(X))+H*.02;if(V<b&&(b=V,w=X),V<.42)break}this.reach=t&&this.reach?this.reach+et((w-this.reach)*6,-1.6,1.6)*t:w;let A=this.nk=S(et(this.reach,y,_)),E=o[A];{let[H,X,V,$,tt]=R(A),st=1;for(let j=0;j<A;j++){let at=o[j]/E;n[j*3]=ya(this.pos.x,-g*tt,H,V*st,at),n[j*3+2]=ya(this.pos.z,-p*tt,X,$*st,at)}}this.ease(h>.02?12:5),this.part(),this.press(),this.ease(this.aside_?5:1),this.part();let D=this.held;for(let H=0;H<=e;H++){let X=n[H*3],V=n[H*3+2],$=Math.max(0,H-1)*3,tt=Math.min(e,H+1)*3,st=n[$]-n[tt],j=n[$+2]-n[tt+2],at=Math.hypot(st,j)||1,pt=r[H]*.6/at,N=Math.max(d.height(X,V),d.height(X-j*pt,V+st*pt)-r[H]*.16,d.height(X+j*pt,V-st*pt)-r[H]*.16);if(s[H]=N+r[H]*.7,D&&(s[H]=Math.max(s[H],D.low-Math.max(0,Math.abs(o[H]-D.s)-.2)*.5)),(this.bed||(this.bed=new Float32Array(4096)))[H]=s[H],this.floating){let wt=o[H],bt=k(.4,3.4,wt),Et=ft+q(.13*this.headLength,-r[H]*(.5+.22*wt/i+.22*this.rest),bt)+(.022+.02*bt)*Math.sin(this.time*1.7-wt*.75)-this.dead*.25*bt;this.under&&(this.sink[H]=Math.min(this.sink[H],Math.max(0,Et-s[H]))),s[H]=Math.max(s[H],Et-(this.under?this.sink[H]:0))}}if(this.sunk>0||this.under){let H=this.sink||(this.sink=new Float32Array(4096)),X=this.sinkS||(this.sinkS=new Float32Array(4096)),V=this.sinkWas||(this.sinkWas=new Float32Array(4096)),$=Math.max(0,this.odometer-(this.sunkAt??this.odometer));V.set(H);let tt=0;for(let st=0,j=0;st<=e;st++){let at=o[st]-$;for(;j<e-1&&X[j+1]<at;)j++;let pt=at<=0?this.sunk:q(V[j],V[j+1],et((at-X[j])/(X[j+1]-X[j]||1))),N=this.sunk+3*k(1.5,9,o[st])*k(.2,1,this.sunk);H[st]=pt+(N-pt)*(1-Math.exp(-t*5/(1+o[st]*.5))),tt=Math.max(tt,H[st])}H[0]=this.sunk,X.set(o),this.under=tt>.004,this.under||H.fill(0)}this.sunkAt=this.odometer;let z=this.base||(this.base=new Float32Array(e+1));if(z.set(s),this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let H=e;H>=0;H--){let X=n[H*3],V=n[H*3+2],$=s[H];for(let tt=H+4;tt<=e;tt+=2){if(o[tt]-o[H]<r[H]*5+1||M[H]||M[tt])continue;let st=n[tt*3]-X,j=n[tt*3+2]-V,at=r[H]+r[tt]+(o[H]<1.5?this.speed*.05:0),pt=st*st+j*j;if(pt<at*at){let N=s[tt]+Math.sqrt(1-pt/(at*at))*(r[H]*.7+r[tt]*1.02);N>$&&($=N)}}s[H]=$,H<e&&(s[H]=Math.max(s[H],s[H+1]-(o[H+1]-o[H])*.62))}this.overlap&&(s[0]=this.climb(s[0]));for(let H=1;H<=e;H++)s[H]=Math.max(s[H],s[H-1]-(o[H]-o[H-1])*.62)}let T=this.floating&&this.overlap,I=this.lifts||(this.lifts=new Float32Array(e+1)),L=this.was||(this.was=new Float32Array(e+1)),U=this.wasS||(this.wasS=new Float32Array(e+1)),O=this.odometer-(this.seen??this.odometer),W=t&&!T?1-Math.exp(-(this.dart?34:h>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let H=0,X=0;H<=e;H++){let V=o[H]-O;for(;X<e-1&&U[X+1]<V;)X++;let $=V<=0||!U[e]?0:et((V-U[X])/(U[X+1]-U[X]||1)),tt=V<=0?L[0]:q(L[X],L[X+1],$);I[H]=tt+(s[H]-z[H]-tt)*W,s[H]=z[H]+I[H]}let J=this.rests||(this.rests=new Float32Array(e+1));J.set(s),L.set(I),U.set(o);{let H=this.tmp;H.set(s);for(let X=0;X<=e;X++){let V=.42/r[X];for(let $ of[-1,1])for(let tt=X+$;tt>=0&&tt<=e;tt+=$){let st=Math.abs(o[tt]-o[X]);if(st>1.3)break;let j=H[tt]-st*st*V;j>s[X]&&(s[X]=j)}}}this.raw.set(s);let it=this.tmp,lt=Math.round(et((.2/(i/e))**2*2,5,24));for(let H=0;H<lt;H++){it.set(s);for(let X=1;X<e;X++)s[X]=it[X-1]*.25+it[X]*.5+it[X+1]*.25}for(let H=0;H<=e;H++)s[H]=Math.max(s[H],this.raw[H]-.035);if(T)for(let H=0;H<3;H++){this.apart(),this.bound(),it.set(s);for(let X=1;X<e;X++)s[X]=Math.max(this.bed[X],it[X-1]*.25+it[X]*.5+it[X+1]*.25)}T&&(t&&this.calm(t),J.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let H=0;H<=e;H++)o[H]<3.6&&(s[H]+=this.lift*(1-o[H]/3.6)**2);{let H=S(y),X=o[H],V=s[0],$=s[H],tt=(s[H+2]-s[H-2])/(o[H+2]-o[H-2])*X,st=-Math.tan(this.pitch)*X;for(let j=1;j<H;j++){let at=Math.max(ya(V,st,$,tt,o[j]/X),J[j]-r[j]*.12);s[j]=T?Math.min(at,J[j]+this.lift*(1-o[j]/3.6)**2+r[j]*.12+Math.max(0,.5-o[j])*.3):at}}if(D&&D.k>0){let H=1;for(;H<e-1&&o[H]<D.s;)H++;let X=(D.y-s[H])*D.k;for(let V=1;V<=e;V++){let $=Math.abs(o[V]-D.s)/3.2;$<1&&(s[V]=Math.max(this.bed[V],s[V]+X*(1-$*$)**2*k(0,1.2,o[V])))}}if(this.climbing)for(let H=0;H<=e;H++){let X=H*8,V=v[X+6];V>0&&(n[H*3]=q(n[H*3],v[X],V),n[H*3+2]=q(n[H*3+2],v[X+2],V),s[H]=q(s[H],v[X+1],V))}for(let H=0;H<=e;H++)n[H*3+1]=s[H];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let r=n*(1+.6*k(0,3,this.s[s]));e[s]=Math.max(this.bed[s],et(e[s],i[s]-r,i[s]+r))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let r=0;r<this.met;r+=3){let o=s[r],h=s[r+1],l=s[r+2]-(e[o]-e[h]);if(l<=0)continue;let c=t?0:Math.min(Math.max(0,e[h]-i[h])*n[h],l*(.5+.4*k(-.9,-.3,e[o]-ft)));e[h]-=c,e[o]+=l-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,r=this.s,o=this.bed,h=this.deep,l=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,d=this.brow||(this.brow=[]),f=0;d.length=0;let x=this.layN===e,m=this.odometer-(this.laid??this.odometer);for(let v=0,M=0;v<=e;v++){let y=r[v]-m;if(!x||y<=0){l[v]=x?this.lay[0]:n[v];continue}for(;M<e-1&&this.layS[M+1]<y;)M++;l[v]=q(this.lay[M],this.lay[M+1],et((y-this.layS[M])/(this.layS[M+1]-this.layS[M]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let M=0;M<=e;M++){let y=q(1,v,h[M]*k(.3,2,r[M]));n[M]=Math.max(o[M],q(l[M],n[M],y))}}let g=(v,M,y)=>{c[f++]=v,c[f++]=M,c[f++]=y};for(let v=0;v<=e;v+=2)for(let M=v+4;M<=e;M+=2){if(r[M]-r[v]<s[v]*5+1||this.free[v]||this.free[M])continue;let y=s[v]+s[M]+.04,_=i[M*3]-i[v*3];if(_>y||_<-y)continue;let S=i[M*3+2]-i[v*3+2],R=_*_+S*S;R>=y*y||g(v,M,Math.sqrt(1-R/(y*y))*(s[v]*.74+s[M]*1.02))}{let v=0;for(;v<e&&r[v]<this.girth*5+1;)v++;let M=Math.cos(this.headYaw),y=Math.sin(this.headYaw),_=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let S=0;S<=_;S+=.12){let R=S/u,C=u*(R<.6?.3:R<1?q(.3,.14,(R-.6)/.4):.24),w=i[0]+M*S,b=i[2]+y*S;for(let A=v;A<=e;A+=2){if(this.free[A])continue;let E=C+s[A]+.03,D=i[A*3]-w,z=i[A*3+2]-b,T=D*D+z*z;if(T>=E*E)continue;let I=Math.sqrt(1-T/(E*E))*(C*.6+s[A]+.03),L=Math.tan(et(this.pitch,-.6,.6))*Math.min(S,u);g(0,A,I-Math.max(0,S-u)*.5-L),S<=u&&d.push(S,A,I)}}}this.met=f,this.known=x;for(let v=0;v<14;v++){let M=v>7;this.apart(M),this.bound();for(let y=0;y<=e;y++)n[y]=Math.max(o[y],h[y]>.5?Math.min(n[y],ft+.8):n[y]);if(M||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(r[y]-r[y-1])*.7);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(r[y+1]-r[y])*.7)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(r[y]-r[y-1])*.7));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(r[y+1]-r[y])*.7))}}let p=0;for(let v=0;v<d.length;v+=3)d[p++]=d[v],d[p++]=n[d[v+1]]+d[v+2];d.length=p}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,r=this.rings,o=this.headLength,h=Math.cos(this.headYaw),l=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let d=0;for(;d<r&&s[d]<this.girth*5+1;)d++;let f=this.ahead?0:et(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],m=e[2],g=this.headYaw;for(let p=0;p<=c;p+=.12){p<=o?(x=e[0]+h*p,m=e[2]+l*p):(g+=f*.12,x+=Math.cos(g)*.12,m+=Math.sin(g)*.12);let v=p/o,M=o*(v<.6?.3:v<1?q(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let _=d;_<=r;_+=2){if(this.free[_])continue;let S=e[_*3]-x,R=e[_*3+2]-m,C=M+n[_]+.03,w=S*S+R*R;w<C*C&&(y=Math.max(y,Math.max(i[_],e[_*3+1]||0)+Math.sqrt(1-w/(C*C))*(M*.6+n[_]+.03)))}y<-8||(p<=o&&u.push(p,y),t=Math.max(t,y-p*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let r=0;r<=9;r++)for(let o of r?[this.swerve||1,-(this.swerve||1)]:[1]){let h=t+o*r*.22,l=this.pos.x,c=this.pos.z,u=this.travel,d=0;for(;d<e&&(u+=et(qt(h-u),-.3,.3),l+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(l,c,this.girth+.3,s));d+=.6);if(d-r*.05>i&&(i=d-r*.05,n=h,r&&(this.turned=o)),d>=e)return this.swerve=r?o:0,h}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,r=et(t,e,s-e),o=(r-e)*3,h=r*3,l=(r+e)*3,c=n[h]-n[o],u=n[h+2]-n[o+2],d=n[l]-n[h],f=n[l+2]-n[h+2],x=(Math.hypot(c,u)+Math.hypot(d,f))/2||1,m=Math.abs(Math.atan2(c*f-u*d,c*d+u*f))/x,g=Math.min(Math.max(0,this.terrain.still(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,m));return g*Math.tanh(i/Math.max(g,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),r=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let h=1;h<e;h++){let l=Math.min(s,h,e-h),c=(h-l)*3,u=h*3,d=(h+l)*3,f=i[u]-i[c],x=i[u+2]-i[c+2],m=i[d]-i[u],g=i[d+2]-i[u+2],p=Math.hypot(f,x),v=Math.hypot(m,g),M=Math.abs(Math.atan2(f*g-x*m,f*m+x*g))/((p+v)/2||1)*n[h],y=.55*k(.62,1.1,M);r[h*2]=i[u]+((i[c]+i[d])/2-i[u])*y,r[h*2+1]=i[u+2]+((i[c+2]+i[d+2])/2-i[u+2])*y}for(let h=1;h<e;h++)i[h*3]=r[h*2],i[h*3+2]=r[h*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let r=1;r<=t;r++){let o=r*3,h=i[r]*1.03+.03-n.still(e[o],e[o+2]);h>0&&(n.away(e[o],e[o+2],s,!0),e[o]+=s.x*h,e[o+2]+=s.z*h)}}press(){let t=this.terrain.hulk,e=this.rings,i=this.c,n=this.s,s=this.r,r=this.held;if(this.crossed=this.aside_=!1,r)for(let w=0;w<=e;w++){let b=Math.abs(n[w]-r.s)/2.2;if(b<1){let A=(1-b*b)**2*k(0,.8,n[w]);i[w*3]+=r.x*A,i[w*3+2]+=r.z*A}}if(!t)return;t.press.x=t.press.y=t.press.z=0;let o=t.p,h=t.w,l=t.h,c=o.length-1,u=this.over||(this.over=new Float32Array(4096)),d=this.below||(this.below=new Float32Array(4096)),f=this.shift||(this.shift=new Float32Array(8192)),x=this.shoved||(this.shoved=new Float32Array(8192)),m=this.hit||(this.hit=new Float32Array(4096*6)),g=this.y,p=!1;for(let w=0;w<=e;w++){let b=i[w*3],A=i[w*3+2],E=w*6;if(m[E]=0,Math.abs(b-t.x)>8||Math.abs(A-t.z)>8)continue;let D=1,z=t.grip&&Math.abs(n[w]-t.grip.s)<t.grip.room;for(let T=z?1:0;T<c;T++){let I=o[T],L=o[T+1],U=L.x-I.x,O=L.z-I.z,W=et(((b-I.x)*U+(A-I.z)*O)/(U*U+O*O+1e-6)),J=b-I.x-U*W,it=A-I.z-O*W,lt=Math.hypot(J,it),H=q(h[T],h[T+1],W)+s[w]+.03,X=lt/H;X>=D||(D=X,m[E]=H,m[E+1]=lt,m[E+2]=J,m[E+3]=it,m[E+4]=q(I.y,L.y,W),m[E+5]=(q(l[T],l[T+1],W)+s[w]*.92)*Math.sign(U*it-O*J||1),p=!0)}}if(!p)return;u.fill(-99,0,e+1),d.fill(99,0,e+1),x.fill(0,0,(e+1)*2);let v=0,M=0,y=0,_=0;for(let w=0;w<=e;w++){if(!m[w*6])continue;let b=w,A=0,E=0,D=0;for(;b<e&&m[(b+1)*6];)b++;for(let z=w;z<=b;z++){let T=z*6,I=Math.abs(m[T+5]),L=(g[z]-m[T+4])/I;z>w&&m[T+5]*m[T-1]<0&&m[T+1]<m[T]*.7&&A++,E+=L,D=Math.max(D,1-Math.hypot(m[T+1]/m[T],L))}if(this.floating&&(A||D<=.02)){let z=E>=0;if(!z)for(let T=w;T<=b;T++){let I=T*6;if(m[I+4]-Math.abs(m[I+5])*Math.sqrt(1-Math.min(1,(m[I+1]/m[I])**2))<this.terrain.groundHeight(i[T*3],i[T*3+2])+s[T]*.6){z=E>-.25*(b-w+1);break}}for(let T=w;T<=b;T++){let I=T*6,L=Math.abs(m[I+5])*Math.sqrt(Math.max(0,1-(m[I+1]/m[I])**2));z?u[T]=m[I+4]+L:d[T]=m[I+4]-L,_+=Math.max(0,z?u[T]-g[T]:g[T]-d[T])*(z?-1:1)}this.crossed=!0}else{let z=0,T=0;for(let I=w;I<=b;I++){let L=I*6,U=m[L+1]||.001,O=1-U/m[L];z+=m[L+2]/U*O,T+=m[L+3]/U*O}{let I=Math.hypot(z,T)||1;z/=I,T/=I}for(let I=w;I<=b;I++){let L=I*6,U=Math.min(1,Math.abs((g[I]-m[L+4])/m[L+5])),O=m[L]*Math.sqrt(1-U*U),W=m[L+2],J=m[L+3],it=W*z+J*T,lt=Math.sqrt(Math.max(0,O*O-Math.max(0,W*W+J*J-it*it)))-it;m[L+1]>=O||lt<=0||(x[I*2]=z*lt,x[I*2+1]=T*lt,M-=x[I*2],y-=x[I*2+1],v++)}}w=b}let S=Math.max(1,e/this.length);if(t.press.y=et(_/S,-.5,.5),!v)return;this.aside_=!0,t.press.x=M/Math.max(v,S),t.press.z=y/Math.max(v,S);let R=Math.max(1,Math.round(.3*e/this.length)),C=this.shoving||(this.shoving=new Float32Array(8192));f.set(x.subarray(0,(e+1)*2));for(let w=0;w<44;w++){for(let b=0;b<=e;b++){let A=Math.max(0,b-R)*2,E=Math.min(e,b+R)*2,D=b*2,z=f[D]*.4+(f[A]+f[E])*.3,T=f[D+1]*.4+(f[A+1]+f[E+1])*.3,I=Math.hypot(x[D],x[D+1]);if(I>0){let L=x[D]/I,U=x[D+1]/I,O=I-z*L-T*U;O>0&&(z+=L*O,T+=U*O)}C[D]=z,C[D+1]=T}f.set(C.subarray(0,(e+1)*2))}for(let w=0;w<=e;w++){let b=k(0,1.4,n[w]);i[w*3]+=f[w*2]*b,i[w*3+2]+=f[w*2+1]*b}}bound(){if(!this.crossed)return;let t=this.y,e=this.bed;for(let i=0;i<=this.rings;i++)this.over[i]>-90?t[i]=Math.max(t[i],this.over[i]):this.below[i]<90&&(t[i]=Math.max(e[i],Math.min(t[i],this.below[i])))}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),r=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let h=0;h<=t;h++){r[h*2]=o;let l=e[h*3],c=e[h*3+1],u=e[h*3+2],d=n[h]*5+1,f=(n[h]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let m=e[x*3]-l;if(m>f||m<-f)continue;let g=e[x*3+2]-u;if(g>f||g<-f||Math.abs(i[x]-i[h])<d)continue;let p=e[x*3+1]-c;m*m+p*p+g*g<f*f&&(s[o++]=x)}r[h*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,r=this.r,o=this.eased,h=this.way||(this.way=new Float32Array(4096*3)),l=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),d=1;for(;d<t&&s[d]<5;)d++;for(let m=0,g=!0;m<14&&g;m++){let p=Math.max(1,u>>m%3);g=m%3<2&&m>2?g:!1;for(let v=1;v<d;v++){let M=Math.min(p,i-v),y=v*3,_=(v+M)*3,S=0,R=0,C=0,w=v-M;for(let z=0;z<3;z++){let T=w>=0?n[w*3+z]:n[z]-e[z]*w*c,I=n[y+z]-T,L=n[_+z]-n[y+z];o[y+z]=(T+n[_+z])/2,S+=I*L,R+=I*I,C+=L*L}R=Math.sqrt(R),C=Math.sqrt(C);let b=et(S/(R*C||1),-1,1),A=.4+.22*k(2,4,s[v]),E=2*(1-b)*(4*r[v]*r[v])/((R+C)**2||1),D=E<A*A?0:.6*k(A,A*1.9,Math.sqrt(E))*k(0,.3,s[v])*k(0,1.2,s[d]-s[v])*(this.climbing?1-this.tree[v*8+6]*k(.6,1.5,s[v]):1);D>0&&(g=!0);for(let z=0;z<3;z++)o[y+z]=q(n[y+z],o[y+z],D)}for(let v=3;v<d*3;v++)n[v]=o[v]}{let m={},g=this.terrain;for(let p=1;p<d;p++){let v=p*3,M=(r[p]*1.03+.02-g.still(n[v],n[v+2]))*k(.1,.9,s[p])*(this.climbing?1-this.tree[p*8+6]:1);M>0&&(g.away(n[v],n[v+2],m,!0),n[v]+=m.x*M,n[v+2]+=m.z*M)}}for(let m=1;m<d;m++){let g=Math.max(this.terrain.height(n[m*3],n[m*3+2]),-9)+r[m]*.6;n[m*3+1]<g&&(n[m*3+1]=q(n[m*3+1],g,k(.1,.8,s[m])))}for(let m=0;m<4;m++){let g=n[0],p=n[1],v=n[2];for(let M=1;M<d;M++){let y=M*3,_=.25*k(0,.25,s[M])*k(0,.8,s[d]-s[M]),S=n[y],R=n[y+1],C=n[y+2];n[y]+=(g+n[y+3]-2*S)*_,n[y+1]+=(p+n[y+4]-2*R)*_,n[y+2]+=(v+n[y+5]-2*C)*_,g=S,p=R,v=C}}let f=Math.min(i-1,t+u*2);for(let m=0;m<=f;m++){let g=Math.max(0,m-1)*3,p=(m+1)*3,v=n[g]-n[p],M=n[g+1]-n[p+1],y=n[g+2]-n[p+2],_=Math.hypot(v,M,y)||1;h[m*3]=v/_,h[m*3+1]=M/_,h[m*3+2]=y/_}for(let m=0;m<2;m++){for(let g=0;g<3;g++){let p=0;for(let v=0;v<=f;v++)p+=h[v*3+g],l[v*3+g]=p}for(let g=0;g<t;g++){let p=Math.min(u,f-g),v=g-p-1,M=k(0,.5,s[t]-s[g]),y=0;for(let _=0;_<3;_++){let S=l[(g+p)*3+_]-(v>=0?l[v*3+_]:(v+1)*e[_]);o[g*3+_]=q(h[g*3+_],S/(2*p+1),M),y+=o[g*3+_]**2}y=Math.sqrt(y)||1;for(let _=0;_<3;_++)o[g*3+_]/=y}for(let g=0;g<t*3;g++)h[g]=o[g]}let x=[e[0]-h[0],e[1]-h[1],e[2]-h[2]];for(let m=0;m<t;m++){let g=1-k(.05,1.3,s[m]),p=0;for(let v=0;v<3;v++)h[m*3+v]+=x[v]*g,p+=h[m*3+v]**2;p=Math.sqrt(p)||1;for(let v=0;v<3;v++)h[m*3+v]/=p}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,r=this.terrain,o=this.headLength,h=this.head.matrix.elements,l=this.head.position,c=1-k(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=A=>1-k(.06*o,.06*o+.95,A),f=Math.min(16,this.length*.92),x=[h[8]/o,h[9]/o,h[10]/o],m=this.pin||(this.pin=new Float32Array(3)),g=1;for(;g<t-2&&s[g]<f;)g++;for(let A=0;A<3;A++)m[A]=l.getComponent(A)-e[A];for(let A=0;A<=g;A++){let E=1-k(0,1.9,s[A]),D=d(s[A])**3;for(let z=0;z<3;z++){let T=e[A*3+z]+m[z]*E;e[A*3+z]=q(T,l.getComponent(z)-x[z]*s[A],D)}}this.supple(g,x);for(let A=0;A<=t;A++)u[A]=q(n[A],Ps.w*o,d(s[A]));this.touching();let p=this.mesh.geometry,v=p.attributes.aTouch.array,M=this.beside,y=p.attributes.position.array,_=p.attributes.normal.array,S=p.attributes.uv.array,R=this.shade.geometry.attributes.position.array,C=this.shade.geometry.attributes.color.array,w=this.section,b=Ar+1;for(let A=0;A<=t;A++){let E=Math.max(0,A-1)*3,D=Math.min(t,A+1)*3,z=e[E]-e[D],T=e[E+1]-e[D+1],I=e[E+2]-e[D+2],L=Math.hypot(z,T,I)||1;z/=L,T/=L,I/=L,A<g&&(z=this.way[A*3],T=this.way[A*3+1],I=this.way[A*3+2]);let U=-I,O=0,W=z;L=Math.hypot(U,W)||1,U/=L,W/=L;let J=-T*W,it=I*-U+z*W,lt=T*U;it<0&&(J=-J,it=-it,lt=-lt);let H=A*8,X=this.climbing?this.tree[H+6]:0;if(X>0){J=q(J,this.tree[H+3],X),it=q(it,this.tree[H+4],X),lt=q(lt,this.tree[H+5],X);let P=J*z+it*T+lt*I;J-=P*z,it-=P*T,lt-=P*I,L=Math.hypot(J,it,lt)||1,J/=L,it/=L,lt/=L,U=T*lt-I*it,O=I*J-z*lt,W=z*it-T*J}let V=d(s[A]);if(V>0&&this.dead){let P=this.dead*.5*V,Z=Math.cos(P),nt=Math.sin(P),ut=U,rt=O,Lt=W;U=ut*Z-J*nt,O=rt*Z-it*nt,W=Lt*Z-lt*nt,J=J*Z+ut*nt,it=it*Z+rt*nt,lt=lt*Z+Lt*nt}let $=Math.max(0,A-1),tt=Math.min(t,A+1),st=et((u[tt]-u[$])/(s[tt]-s[$]||1),-.7,.7),j=o*(s[A]<.05*o?.97:.997),at=Math.max(0,A-4)*3,pt=Math.min(t,A+4)*3,N=qt(Math.atan2(e[at+2]-e[A*3+2],e[at]-e[A*3])-Math.atan2(e[A*3+2]-e[pt+2],e[A*3]-e[pt]))||0,wt=A>4&&A<t-4?et(N*.16,-.09,.09)*(1-X):0,bt=1+(.012+.014*c)*Math.sin(this.time*1.5)*k(1,3,s[A])*k(11,5,s[A])+.013*(1-c)*Math.sin(s[A]*2.6+this.odometer*1.4)*k(1.4,3,s[A]),Et=n[A]*bt*this.squeeze(s[A]),gt=e[A*3],ie=e[A*3+1],Tt=e[A*3+2],Vt=s[A]/.62,ue=r.height(gt,Tt);for(let P=0;P<b;P++){let Z=w[P],nt=A*b+P,ut=1+wt*Z.x,rt=Z.x*Et*ut,Lt=Z.y*Et,yt=Z.nx,Ut=Z.ny;if(V>0){let mt=P/Ar*ct,At=-Math.sin(mt),Xt=-Math.cos(mt),Gt=Xt<0?Ps.low:Ps.top;rt=q(rt,At*Ps.w*j,V),Lt=q(Lt,Xt*Gt*j,V),yt=q(yt,At,V),Ut=q(Ut,Xt,V)}y[nt*3]=gt+U*rt+J*Lt,y[nt*3+1]=ie+O*rt+it*Lt,y[nt*3+2]=Tt+W*rt+lt*Lt,_[nt*3]=U*yt+J*Ut+z*st,_[nt*3+1]=O*yt+it*Ut+T*st,_[nt*3+2]=W*yt+lt*Ut+I*st,S[nt*2]=P/Ar*5,S[nt*2+1]=Vt;let Nt=.8*et(1-(y[nt*3+1]-ue)/(n[A]*.5))*et(.35-Ut*1.2);X>0&&(Nt=Math.max(Nt,.85*X*this.tree[H+7]*et(-Ut*1.35-.05)));for(let mt=M[A*2];mt<M[A*2+1];mt++){let At=this.pairs[mt]*3,Xt=Math.hypot(y[nt*3]-e[At],(y[nt*3+1]-e[At+1])*1.08,y[nt*3+2]-e[At+2])-n[At/3];Nt=Math.max(Nt,et(1-Xt/(n[A]*.6)))}v[nt]=Nt}let jt=i[A]<ft-.4,B=.62*k(1.4,.1,i[A]-n[A]-(jt?ue:Math.max(ue,ft)))*(jt?.8:k(-.5,-.12,ue))*(A&&A<t?1:0);for(let P=0;P<5;P++){let Z=(P-2)*.5*(n[A]*1.75+.06),nt=gt+U*Z-.1*n[A],ut=Tt+W*Z+.1*n[A],rt=A*5+P;R[rt*3]=nt,R[rt*3+1]=r.height(nt,ut)+.035,R[rt*3+2]=ut,C[rt*4]=C[rt*4+1]=C[rt*4+2]=0,C[rt*4+3]=P===0||P===4?0:P===2?B:B*.72}}for(let A of["position","normal","uv","aTouch"])p.attributes[A].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}squeeze(t){let e=this.held;if(!e||!(e.k>0))return 1;let i=Math.abs(t-e.s);return i>1.1?1:1+e.k*(.055*k(.35,.62,i)*k(1.1,.7,i)-.085*k(.45,.12,i))}poseTree(t,e){let i=this.tree,n=this.c,s=this.headLength,r=this.up3||(this.up3=new G),o=this.side3||(this.side3=new G),h=this.to3||(this.to3=new G),l=this.head.position,c=this.route,u=this.ahead3||(this.ahead3={}),d=1;for(;d<this.rings&&this.s[d]<.5;)d++;if(r.set(i[3],i[4],i[5]),h.set(n[0]-n[d*3],n[1]-n[d*3+1],n[2]-n[d*3+2]).normalize(),c&&c.u<c.end-.2&&!this.hang){this.along(Math.min(c.end,c.u+.4),u);let g=this.r[0]*An;o.set(u.x+u[1]*g-n[0],u[0]+u[2]*g-n[1],u.z+u[3]*g-n[2]).normalize(),h.add(o).normalize()}if(this.lookAt){o.set(this.lookAt.x-l.x,(this.lookAt.y??0)+.15-l.y,this.lookAt.z-l.z).normalize();let g=Math.acos(et(h.dot(o),-1,1));h.lerp(o,Math.min(1,.75/Math.max(g,.01))).normalize()}else this.hang&&(o.crossVectors(r,h),h.addScaledVector(o,It(this.time*.3,3)*.7*this.hang).addScaledVector(r,It(this.time*.23,13)*.3*this.hang).normalize());let f=this.way3||(this.way3=new G(Math.cos(this.headYaw),0,Math.sin(this.headYaw)));f.lerp(h,1-Math.exp(-(this.dart?30:9)*t)).normalize(),r.addScaledVector(f,-r.dot(f)).normalize(),o.crossVectors(r,f);let x=this.basis||(this.basis=new Wt),m=this.turn3||(this.turn3=new gi);m.setFromRotationMatrix(x.makeBasis(o,r,f)),this.head.quaternion.slerp(m,e),l.x=q(l.x,n[0]+r.x*.035*s,e),l.y=q(l.y,n[1]+r.y*.035*s,e),l.z=q(l.z,n[2]+r.z*.035*s,e),e>.5&&(Math.hypot(f.x,f.z)>.2&&(this.headYaw=yh(this.headYaw,Math.atan2(f.z,f.x),9*t)),this.pitch=0)}pose(t){let e=this.speed>.1?this.travel+qt(this.heading-this.travel)*.45+et(this.spin*.07,-.35,.35)+It(this.time*.8,21)*.09:this.travel+It(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+et(qt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+qt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),!this.high&&this.headSpace(this.headYaw)<0){let u=-9,d=this.headYaw;for(let f=0;f<=40;f++)for(let x of[1,-1]){let m=this.headYaw+x*f*.04,g=Math.min(0,this.headSpace(m))-Math.max(0,Math.abs(qt(m-this.travel))-1.1);g>u+1e-4&&(u=g,d=m)}this.headYaw=yh(this.headYaw,d,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.height(n.x,n.z),ft-.05-this.sunk),r=this.y[0]+.035*i,o=Math.atan2(s+i*.165-r,i*.7),h=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,l=Math.max(o,this.dead?-.4:Math.max(-.32-.3*k(0,.5,this.sunk),h)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+It(this.time*.4,9)*.05),c=l;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-r,this.brow[u]))));this.pitch=_t(this.pitch,c,c>l?24:12,t),this.head.position.set(this.pos.x,r,this.pos.z),this.head.scale.setScalar(i),Gf.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.high>0?this.poseTree(t,this.high):this.way3=null,this.headShade.position.set(q(this.pos.x,n.x,.5),s+.05,q(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=r-s<.8&&s>ft-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(et(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,r=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let h=0;h<n;h++){let l=h/(n-1),c=Math.max(0,l-.58)/.42,u=(o?1:-1)*c*c*.1,d=.9+l*s,f=-.012+r*l*l*s*.8,x=q(.017,.004,l);for(let m=0;m<2;m++)i.setXYZ((o*n+h)*2+m,u+(m?x:-x),f,d)}i.needsUpdate=!0}};var qf=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function ov(a){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Pe(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let h=0;h<420;h++){let l=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,l,c,c*.6,i()*3,0,ct),e.fill()}let s=new vi(t);s.mapping=sr,s.colorSpace=He;let r=new fr(a),o=r.fromEquirectangular(s).texture;return s.dispose(),r.dispose(),o}var nu=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,m)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let g=n.createRadialGradient(10,62,4,30,62,m);g.addColorStop(0,"#0d3f9e"),g.addColorStop(.45,"#1f7df2"),g.addColorStop(.72,"#46b4ff"),g.addColorStop(.86,"#0c1c44"),g.addColorStop(1,"#08090d"),n.fillStyle=g,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let p=-4;p<6;p++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+p*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let r=new vi(i);r.colorSpace=He;let o=new Bt,h=[],l=[],c=[];for(let x of[-1,1]){let m=h.length/3;h.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),l.push(0,1,1,1,0,0,1,0),c.push(m,m+2,m+1,m+1,m+2,m+3)}o.setAttribute("position",new St(h,3)),o.setAttribute("uv",new St(l,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new ci(u,1).setUsage(ni)),this.phase=u;let d=ce(new he({map:r,side:fe,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:r,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new Ze(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let f=Pe(6);this.list=Array.from({length:e},()=>({a:f()*ct,x:f.range(-22,22),z:f.range(-14,14),y:f.range(1,2.6),t:f()*50,flap:0}))}update(t,e,i){let n=new Re,s=1-k(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((r,o)=>{r.t+=t;let h=k(.2,.7,It(r.t*.6,o));r.flap+=t*q(19,3,h),this.phase[o]=q(Math.sin(r.flap)*1.15+.3,.32,h*.8),r.a+=It(r.t*.55,o*7)*t*3.4;let l=Math.hypot(r.x-e.x,r.z-e.z);l>15&&(r.a+=Math.sin(Math.atan2(e.z-r.z,e.x-r.x)-r.a)*t*2.4),l>36&&(r.x=e.x+Math.cos(o*2.4)*24,r.z=e.z+Math.sin(o*2.4)*24),r.x+=Math.cos(r.a)*t*2.1,r.z+=Math.sin(r.a)*t*2.1;let c=Math.max(i.groundHeight(r.x,r.z),ft)+1.5+It(r.t*.4,o*3)*1.2+Math.sin(r.flap)*.05;r.y=_t(r.y,c,3,t),n.position.set(r.x,r.y,r.z),n.rotation.set(-.2,Math.PI/2-r.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},su=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new Ze(i[n],ce(new hn({map:e.map,side:fe,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Re,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let r of this.list){r.t-=t;let o=1;if(r.state==="wait"){if(r.t<=0){let h=Math.random()*ct,l=2+Math.sqrt(Math.random())*13;r.x=e.x+Math.cos(h)*l,r.z=e.z+Math.sin(h)*l,r.y=7+Math.random()*3,r.a=Math.random()*ct,r.p=Math.random()*ct,r.size=.26+Math.random()*.24,r.rate=2.1+Math.random()*.9,r.state="fall",r.born=0}o=0}else if(r.state==="fall"){r.p+=t*r.rate,r.born+=t,o=k(0,.5,r.born);let h=Math.cos(r.p);r.x+=(Math.cos(r.a)*h*1.25+.28)*t,r.z+=(Math.sin(r.a)*h*1.25+.19)*t,r.y-=(.55+.75*h*h)*t,r.a+=t*.35,r.tip=Math.sin(r.p)*.75;let l=i.height(r.x,r.z),c=l<ft-.03,u=Math.max(l,ft)+.03;r.y<=u&&(r.y=u,r.state=c?"float":"rest",r.t=14+Math.random()*12,c&&n.ripple(r.x,r.z,.22))}else{if(r.tip=_t(r.tip,0,5,t),o=k(0,1.5,r.t),r.state==="float"&&Me(r.x,r.z)<1)r.a+=t*.05,r.y=ft+.02;else if(r.state==="float"){let h=r.x-_i(r.z);r.z+=.42*t,r.x=_i(r.z)+h*(1-t*.05)+Math.sin(r.p+=t)*.03*t,r.a+=t*.22,r.y=ft+.025+Math.sin(r.p*1.7)*.008,i.height(r.x,r.z)>ft&&(r.state="rest")}r.t<=0&&(r.state="wait",r.t=Math.random()*5)}o&&(s.position.set(r.x,r.y,r.z),s.rotation.set(r.tip||0,-r.a,(r.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(r.size||0))),s.updateMatrix(),this.sets[r.i%2].setMatrixAt(r.i>>1,s.matrix)}for(let r of this.sets)r.instanceMatrix.needsUpdate=!0}},ru=class{constructor(t){let e=new ir(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:te.uTime},this.mesh=new Jt(e,new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:fe,blending:Qi,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=te.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=_t(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(te.uTime.value*4.2)),this.mesh.visible=this.show>0}};function hv(a){let e=Pe(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Bt;n.setAttribute("position",new ee(i,3));let s={uTime:te.uTime,uGobo:te.uGobo,uSun:te.uSun,uAt:{value:new G},uScale:{value:1},uShow:{value:1},uTint:{value:new $t(1,.95,.7)}},r=new Ki(n,new Ce({uniforms:s,transparent:!0,depthWrite:!1,blending:Qi,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));r.frustumCulled=!1,a.add(r);let o=new Ye(1,1),h=new Ze(o,new Ce({uniforms:s,transparent:!0,depthWrite:!1,side:fe,blending:Qi,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),l=new Wt;for(let c=0;c<40;c++)l.makeScale(e.range(.8,2.8),1,1),l.setPosition(e.range(-50,50),0,e.range(-50,50)),h.setMatrixAt(c,l);return h.frustumCulled=!1,h.renderOrder=4,a.add(h),{motes:r,shafts:h,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Yh=class{constructor(t,e){this.renderer=new gh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ro,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ia,this.scene=new qr,this.scene.background=new $t(4875334),this.scene.fog=new Wr(4875334,.02),this.camera=new mi(46,1,.3,170),this.focus=new G,this.tier=e,this.quality=qf[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;te.uGobo.value=af();let s=!0,r=()=>{s&&!Cs.warm(this.tier>1,12)&&setTimeout(r,4)};setTimeout(r);try{this.assets=await vf(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=ov(n),i.environmentIntensity=.62,this.sun=new ea(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let h=new Qr(12179124,4867110,2.3);i.add(h),this.weather=new Ih(i,this.sun,h),this.terrain=new wh,this.trail=new Mh;let l=cf(this.terrain,o);i.add(l,df(this.terrain,o)),this.ring=ff(this.terrain,o),i.add(this.ring),this.flora=new Ch(i,this.terrain,this.assets),this.water=new Sh(i),this.pool=new Ah(i,this.terrain,this.assets,this.water),this.python=new Xh(i,this.terrain,this.trail),this.butterflies=new nu(i),this.air=hv(i),this.drift=new su(i,this.flora.litter),this.beacon=new ru(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return Cs.warm(this.tier>1,t)}setTier(t,e){if(t=et(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=qf[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let r=i*2/this.quality.shadow,o=ca,h=new G(0,0,1).cross(o).normalize(),l=o.clone().cross(h),c=new G(t,0,e),u=Math.round(c.dot(h)/r)*r,d=Math.round(c.dot(l)/r)*r;n.target.position.copy(h).multiplyScalar(u).addScaledVector(l,d),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(l)}update(t,e,i){this.time+=t,te.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),te.uFocus.value.copy(this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var jh=9;function lv(){let a=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),r=(u,d)=>(a.push(...u),t.push(...d),a.length/3-1);for(let u=0;u<=18;u++){let d=u/18,f=.5-d*.78,x=Math.max(.004,.165*s(d*.93)+.028*k(.55,1,d)),m=Math.max(.004,.082*s(d*.96)+.008*k(.6,1,d));for(let g=0;g<=12;g++){let p=g/12*ct,v=Math.cos(p),M=Math.sin(p),y=.9+.1*Math.sin(d*60+g%2*3),_=k(.15,.85,v),S=k(-.1,-.9,v),R=[q(.62,.16,_),q(.58,.2,_),q(.36,.08,_)].map((w,b)=>q(w,[.86,.84,.74][b],S)*y),C=Math.max(k(.045,.02,Math.abs(d-.27)),k(.05,.02,Math.abs(d-.6))*.9,k(.04,.015,Math.abs(d-.93))*.7)*(1-S*.7);R=R.map(w=>w*(1-.84*C)),r([M*m,v*x+.006*Math.sin(d*3),f],R)}}for(let u=0;u<18;u++)for(let d=0;d<12;d++){let f=u*13+d;e.push(f,f+1,f+12+1,f+1,f+12+2,f+12+1)}let o=(u,d,f)=>{let x=u.map(([m,g,p],v)=>r([m,g,p],v===0?d:f));for(let m=1;m<x.length-1;m++)e.push(x[0],x[m],x[m+1])},h=[.62,.15,.06],l=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],h,l),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],h,l),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],h,l);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],h,l),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],h,l);for(let u of[-1,1])for(let[d,f,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let m=r([u*(f+.004),.035,.385],x),g=a.length/3;for(let p=0;p<=10;p++)r([u*(f-.01),.035+Math.sin(p/10*ct)*d,.385+Math.cos(p/10*ct)*d],x);for(let p=0;p<10;p++)e.push(m,g+p,g+p+1)}let c=new Bt;return c.setAttribute("position",new St(a,3)),c.setAttribute("color",new St(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var $h,Zh=class{constructor(t,e){this.scene=t,this.terrain=e,$h||($h={g:lv(),m:ce(new he({vertexColors:!0,side:fe,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=$h.g.clone();this.swim=new ci(new Float32Array(jh*3),3).setUsage(ni),i.setAttribute("aSwim",this.swim),this.mesh=new Ze(i,$h.m,jh),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new Re,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:jh},(n,s)=>{let r={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{r.gone=!0,r.away=14+Math.random()*8}};return this.settle(r),r})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*ct,s=Math.sqrt(Math.random())*(zt.r-2.2);if(t.x=zt.x+Math.cos(n)*s,t.z=zt.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*ct,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=ft-q(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-zt.x,n.z-zt.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let r=this.o,o=this.t;for(let h of this.fish){if(h.gone){h.away-=t,h.away<=0&&s>4&&this.settle(h,e),r.scale.setScalar(0),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix);continue}n=i&&Math.hypot(h.x-i.x,h.z-i.z,h.y-i.y)-i.noise*2<Math.hypot(h.x-e.x,h.z-e.z,h.y-e.y)-e.noise*2?i:e;let l=h.x-n.x,c=h.z-n.z,u=Math.hypot(l,c,(h.y-n.y)*1.4),d=1.7+n.noise*2.9;h.fear=u<d?Math.min(1,h.fear+t*5):Math.max(0,h.fear-t*.7);let f=Me(h.x+Math.cos(h.yaw)*.7,h.z+Math.sin(h.yaw)*.7),x=this.fish[(h.i+3)%jh],m=h.yaw+It(o*.32+h.i*7.7,h.i*3.1)*1.5;!x.gone&&h.i%3&&(m+=et(qt(Math.atan2(x.z-h.z,x.x-h.x)-h.yaw),-.6,.6)*k(1.2,3,Math.hypot(x.x-h.x,x.z-h.z))*.7),h.fear>.2&&(m=Math.atan2(c,l)+It(o*1.3,h.i*5)*.9);let g=Math.atan2(zt.z-h.z,zt.x-h.x);f>-1.9&&(m+=qt(g+(h.i%2?.9:-.9)-m)*k(-1.9,-1.1,f));let p=et(qt(m-h.yaw)*3,-1,1)*(1.5+h.fear*5.5);h.yaw=qt(h.yaw+p*t),h.bend=_t(h.bend,et(-p*.13,-.5,.5),9,t);let v=.45+.55*k(-.2,.4,It(o*.7,h.i*9));h.speed=_t(h.speed,h.fear>.2?4.1:.55*v+.12,h.fear>.2?9:2,t),h.x+=Math.cos(h.yaw)*h.speed*t,h.z+=Math.sin(h.yaw)*h.speed*t;let M=Me(h.x,h.z)+.95;M>0&&(h.x+=Math.cos(g)*M,h.z+=Math.sin(g)*M);let y=this.terrain.groundHeight(h.x,h.z),_=et(q(y+.45,ft-.35,.5+.5*It(o*.13+h.i*4,h.i)),y+.28,ft-.22),S=h.y;h.y=_t(h.y,_,1.1,t),h.pitch=_t(h.pitch,et((h.y-S)/Math.max(t,.001)*.8,-.5,.5),4,t),h.phase+=(4+h.speed*9)*t,this.swim.setXYZ(h.i,h.phase,.16+.13*k(.3,2.5,h.speed),h.bend),r.position.set(h.x,h.y,h.z),r.rotation.set(-h.pitch,Math.PI/2-h.yaw,h.bend*.3),r.scale.setScalar(h.size),r.updateMatrix(),this.mesh.setMatrixAt(h.i,r.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var Ma=ft-.36*qi,cv=60,Xf=2.4,uv=14,dv=.05,_a=12,Yf=new Hn,fv=new Wt,jf=new li,Kh=class{constructor(t,e,i){Ea(this,"near",(t,e)=>{if(this.state==="away")return 9;let i=this.croc,n=i.p,s=this.world.python;if(Math.abs(t-i.x)>9||Math.abs(e-i.z)>9)return 9;let r=9,o=s.y&&Math.abs(t-s.pos.x)+Math.abs(e-s.pos.z)<5?s.y[0]:null,h=s.headLength*.22+.04;for(let l=0;l<n.length-1;l++){let c=n[l],u=n[l+1],d=u.x-c.x,f=u.z-c.z,x=et(((t-c.x)*d+(e-c.z)*f)/(d*d+f*f+1e-6)),m=Math.hypot(t-c.x-d*x,e-c.z-f*x),g=q(i.w[l],i.w[l+1],x);if(m-g>r)continue;let p=m-g;if(o!==null){let v=Math.abs(o-q(c.y,u.y,x))/(q(i.h[l],i.h[l+1],x)+h);if(v>=1)continue;p=m-g*Math.sqrt(1-v*v)+k(.72,1,v)*2}p<r&&(r=p)}return Math.min(9,r)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.blood=new Gh(t.scene,t.terrain,t.water),this.croc=new Cs(t.scene,t.terrain,t.tier>1),this.state="away",this.t=0,this.time=0,this.aware=0,this.cool=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.terrain.guest=this.near,this.terrain.hulk=null,t.guest=this.croc,t.renderer.compileAsync?.(this.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){this.blood.dispose(),this.croc.gore.value=0,this.croc.grip=this.world.python.held=null,this.terrain.hulk=this.terrain.guest=this.world.guest=null,this.croc.dispose()}site(){let t=this.terrain,e=(r,o)=>{let h=zt.r;for(let l=0;l<8;l++)h+=(o-Me(zt.x+Math.cos(r)*h,zt.z+Math.sin(r)*h))*.8;return[zt.x+Math.cos(r)*h,zt.z+Math.sin(r)*h]},i=null,n=-1e9,s=[[-1.3,-3],[-1.02,-1.7],[-.76,-.35],[-.5,.95],[-.22,1.95],[.08,2.25],[.38,1.95],[.66,.95],[.92,-.4],[1.16,-1.8],[1.36,-3]];for(let r=0;r<48;r++)for(let o of[1,-1]){let h=r/48*ct,l=s.map(([f,x])=>e(h+f*o,x)),c=9,u=0;for(let f=0;f<l.length;f++){let x=l[f],m=l[Math.min(f+1,l.length-1)];for(let g=0;g<3;g++){let p=q(x[0],m[0],g/3),v=q(x[1],m[1],g/3);c=Math.min(c,t.still(p,v),Gi(p,v)+.2),f>2&&f<7&&(u=Math.max(u,Math.abs(t.height(p,v)-t.height(l[5][0],l[5][1]))))}}let d=Math.min(c,1.7)-u*.8;d>n&&(n=d,i={lane:l,stop:5,room:c,steep:u})}return i.room>1?i:null}get biting(){return this.state==="lunge"||this.state==="hold"||this.state==="release"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="away"||this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return Yf.setFromProjectionMatrix(fv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),Yf.intersectsSphere(jf.set(jf.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,r=s.c,o=9,h=-1;for(let l=0;l<=s.rings;l+=2){let c=Math.hypot(r[l*3]-t,r[l*3+2]-e)-s.r[l];c<o&&Math.abs(r[l*3+1]-i)<n&&(o=c,h=l)}return this.at=h,o}swim(t,e,i,n,s=-3.1){let r=this.croc,o=i,h=Me(r.x,r.z),l=Math.atan2(zt.z-r.z,zt.x-r.x);if(h>s-1.4&&Math.cos(e-l)<.2&&(e=qt(l+et(qt(e-l),-1.2,1.2)*(1-k(s-1.4,s,h)*.6))),!this.biting){let u=r.head,d=r.yaws[0],f=Math.min(this.body(u.x+Math.cos(d)*.4,u.z+Math.sin(d)*.4,u.y),this.body(u.x+Math.cos(d)*1.5,u.z+Math.sin(d)*1.5,u.y)+.2);f<.7&&(o*=k(.05,.7,f),!this.angry&&f<.3&&(o=-.35,e=r.yaw+this.side*.8))}let c=et(qt(e-r.yaw)*2.2,-1,1)*n;this.biting||(c*=this.berth(Math.sign(c))),r.turn=_t(r.turn,c,4,t),r.speed=_t(r.speed,o*(1-.55*k(.5,2,Math.abs(qt(e-r.yaw)))),o>r.speed?this.state==="lunge"?9:1.4:2.2,t),r.stand=0,h>s&&!this.biting&&(r.x+=Math.cos(l)*Math.min(h-s,t*.9),r.z+=Math.sin(l)*Math.min(h-s,t*.9))}berth(t){let e=this.croc,i=-Math.sin(e.yaw)*t,n=Math.cos(e.yaw)*t,s=9;for(let[r,o]of[[0,1],[1,1],[6,-1],[9,-1],[12,-1]]){let h=e.p[r],l=e.w[r]+.15;s=Math.min(s,this.body(h.x+i*l*o,h.z+n*l*o,h.y,.8))}return k(-.05,.45,s)}follow(t,e,i){let n=this.bank.lane,s=this.croc,r=n[Math.min(this.step,n.length-1)],o=Math.hypot(r[0]-s.x,r[1]-s.z);o<1&&this.step<e&&this.step++;let h=Math.atan2(r[1]-s.z,r[0]-s.x),l=qt(h-s.yaw),c=s.head,u=s.yaws[0],d=Math.sign(l),f=-Math.sin(s.yaw)*d,x=Math.cos(s.yaw)*d,m=k(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),g=9;for(let M of[0,1,2]){let y=s.p[M],_=s.w[M]+.25;g=Math.min(g,this.body(y.x+f*_,y.z+x*_,y.y)-.05)}for(let M of[4,6,8,10]){let y=s.p[M],_=s.w[M]+.2;g=Math.min(g,this.body(y.x-f*_,y.z-x*_,y.y)-.05)}this.shut=Math.min(m,k(0,.4,g));let p=9;for(let M of[1,2,3,4])p=Math.min(p,this.body(s.p[M].x,s.p[M].z,s.p[M].y)-s.w[M]);let v=m<.2&&this.body(s.p[_a].x-Math.cos(s.yaws[_a-1])*.4,s.p[_a].z-Math.sin(s.yaws[_a-1])*.4,s.p[_a].y)>.3;return s.turn=_t(s.turn,et(l*1.8,-.62,.62)*(.25+.75*m)*k(0,.4,g),9,t),s.speed=_t(s.speed,v?-.35:i*m*k(-.12,.12,p)*(1-.7*k(.6,1.6,Math.abs(l))),4,t),this.step>=e&&o<1}update(t,e,i){let n=this.croc,s=this.terrain,r=this.world.python,o=r.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let h=Math.hypot(o.x-zt.x,o.z-zt.z);if(this.state==="away"){this.terrain.hulk=null,this.time>cv&&!i&&h>zt.r+3&&(h>36||!this.seen(zt.x,ft,zt.z,zt.r+1))&&this.arrive();return}n.group.visible=Math.hypot(n.x-this.world.camera.position.x,n.z-this.world.camera.position.z)<52;let l=n.head,c=o.x-l.x,u=o.z-l.z,d=Math.hypot(c,u),f=Me(o.x,o.z)<-.35,x=r.y[0],m=this.state==="bask"||this.state==="haul"?.45:1;f&&!i&&this.cool<=0&&!this.biting?this.aware=et(this.aware+t*m*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,d/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&n.group.visible&&h<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc","seen"));let g=this.state==="float"||this.state==="sink",p=0,v=0,M=0,y=Ma;if(n.shake=0,n.thrash=0,g)if(this.aware>=1)this.stalk();else{let S=this.state==="sink",R=Math.max(0,It(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let b=Math.random()*ct,A=Math.random()*2.2;this.x=zt.x+Math.cos(b)*A,this.z=zt.z+Math.sin(b)*A}let C=Math.atan2(this.z-n.z,this.x-n.x),w=Math.hypot(this.x-n.x,this.z-n.z)<1.3;this.swim(t,w?n.yaw:C,w?0:S?.5:.35+R*.5,.55),y=S?s.groundHeight(n.x,n.z)+.1:Ma,this.aware>.35&&(p=et(qt(Math.atan2(u,c)-n.yaw),-.6,.6)*k(.35,.8,this.aware)),S&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(l.x,l.y+.1,l.z,.02+Math.random()*.03),this.t>this.long&&(!S&&this.time>this.sun&&this.bank&&!f&&this.free()?this.go("haul"):this.go(S?"float":"sink",S?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=k(.1,.5,n.p[2].y-(ft-.1*qi)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>45&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=_t(n.speed,0,4,t),n.turn=_t(n.turn,0,4,t),n.stand=0;let S=qt(Math.atan2(u,c)-n.yaw),R=d<5.6+r.headLength&&!i;M=k(8,11,this.t)*(.5+.1*Math.sin(this.time*.7)),v=M,R?(this.hiss||(this.hiss=.01,this.sound.hiss(l.x,l.z),this.tell("croc","hiss")),this.hiss+=t,p=et(S,-.85,.85),v=.6,M=.75,this.hiss>1.1&&d<1.9+r.headLength*.5&&Math.abs(S)<1&&this.cool<=0&&(this.go("snap"),this.aim=S,this.sound.snap(l.x,l.z,1))):this.hiss&&(this.hiss+=t,d>9&&(this.hiss=0,this.t>12&&(this.t=this.long))),(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let S=this.t,R=this.pick(2.4);R>=0&&S<.3&&(this.aim=qt(Math.atan2(r.c[R*3+2]-l.z,r.c[R*3]-l.x)-n.yaw)),p=et(this.aim,-.9,.9),v=.15,M=S<.4?1.1:0,n.speed=_t(n.speed,S<.4?6:0,16,t),n.stand=1,R>=0&&(n.grip={s:r.s[R],room:1.1}),S>.1&&S<.45&&this.touch(.2)?this.seize(28,!0):S>.75&&(this.cool=7,this.go("leave"))}else if(this.state==="leave"){let S=this.bank.lane;if(!this.step){let R=1e9;S.forEach((C,w)=>{let b=Math.hypot(C[0]-n.x,C[1]-n.z);b<R&&w<S.length-1&&(R=b,this.step=w+1)})}n.stand=k(.1,.5,n.p[2].y-(ft-.1*qi)),(this.follow(t,S.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10)),this.aware>=1&&Me(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let S=Math.atan2(u,c),R=Math.abs(qt(S-n.yaw));if(this.swim(t,S,R<.9?q(.35,1.3,k(0,Xf,this.t))*k(2.2,3.8,d):0,1.05,-2.4),p=et(qt(S-n.yaw),-.6,.6),y=et(x+.05,s.groundHeight(n.x,n.z)+.2,Ma+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let C of[1,3])n.p[C].y>ft-.7*qi&&this.world.water.ripple(n.p[C].x+(Math.random()-.5)*.6,n.p[C].z+(Math.random()-.5)*.6,.9);for(let C=0;C<3;C++)this.world.pool.bubble(l.x+(Math.random()-.5)*.3,l.y+.1,l.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!f||i?this.calm(i?"end":"lost",6):this.t>Xf&&R<.3&&d<6.8?(this.go("lunge"),this.sound.lunge(l.x,l.z),l.y>ft-.8*qi&&this.world.water.splash(l.x,l.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let S=this.pick(4),R=Math.max(0,S)*3,C=this.mouth(S),w=S<0?o.x:r.c[R],b=S<0?o.z:r.c[R+2],A=S<0?x:r.c[R+1],E=Math.atan2(b-n.p[1].z,w-n.p[1].x),D=Math.hypot(w-C.x,b-C.z);this.swim(t,E,9.4,1.25,-2.2),n.speed=Math.max(n.speed,1),p=et(qt(E-n.yaw),-.45,.45),y=et(A-dv+.05,s.groundHeight(n.x,n.z)+.2,Ma+.3),n.quick=3,M=1.15*k(0,.16,this.t),n.thrash=1;let z=Me(n.x,n.z)+1.9;if(z>0){let T=Math.atan2(zt.z-n.z,zt.x-n.x);n.x+=Math.cos(T)*z,n.z+=Math.sin(T)*z}n.grip=S<0?null:{s:r.s[S],room:1.2},D<1.6&&(n.speed=Math.min(n.speed,1+D*5)),!i&&this.touch(.16)?this.seize(r.s[S]<r.length*.45?45:25,!1):(this.t>.78||Me(o.x,o.z)>.5)&&(this.sound.snap(l.x,l.z,.7),this.calm(i?"end":"missed",8))}else if(this.state==="hold"){let S=this.hurt,R=this.loop(S.s),C=this.t;n.speed=_t(n.speed,0,9,t),n.turn=_t(n.turn,0,6,t),n.shake=k(.08,.25,C)*k(1.15,.8,C)*.9,p=this.held,M=2*Math.asin(Math.min(.95,.8*r.r[R]/this.far))/.78,y=n.level[0],r.speed*=Math.exp(-6*t),C>1.15&&this.go("release"),r.dart||(r.mouthTo=C>.08?.62+.2*Math.sin(C*19):0);let w=Math.sign(Math.cos(n.t*24));if(n.shake>.2&&w!==this.swing){this.swing=w;let b=r.c[R*3],A=r.c[R*3+1],E=r.c[R*3+2],D=n.yaws[0],z=-Math.sin(D)*w,T=Math.cos(D)*w,I=this.world;this.blood.jerk(b,A,E,z,T,r.r[R]),this.sound.thrash(b,E,!this.ashore),this.ashore||(A>ft-1.1?(I.water.splash(b+z*.5,E+T*.5,A>ft-.6?1.05:.5,Math.atan2(T,z)),I.water.pond.poke(b+z*.7,E+T*.7,1,.06,.8)):I.water.pond.poke(b,E,.8,.03,.1),this.fizz(b,A,E,5))}}else if(this.state==="release"){M=this.t<.5?1.1:q(1.1,0,k(.5,1.3,this.t)),p=this.held,n.shake=0,r.dart||(r.mouthTo=this.t<.55?.4:0);let S=1;for(let R of[6,9,12]){let C=n.p[R];S=Math.min(S,k(-.02,.5,this.body(C.x-Math.cos(n.yaw)*.5,C.z-Math.sin(n.yaw)*.5,C.y,.8)-n.w[R]))}n.speed=_t(n.speed,this.t>.15?-1.5*S:0,6,t),n.turn=_t(n.turn,0,6,t),y=n.level[0],this.ashore&&(n.stand=1),this.t>1.5&&(this.cool=uv,this.aware=0,this.ashore?(this.cool=7,this.go("leave")):(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=zt.x*2-o.x,this.z=zt.z*2-o.z,this.hop=9,this.t=.2))}n.look=_t(n.look,p,this.state==="snap"?18:2.6,t),n.nod=_t(n.nod,v,4,t),n.gape=_t(n.gape,M,this.biting||this.state==="snap"?22:1.8,t),n.goal=y,n.quick=this.state==="lunge"?3:this.angry?1.6:.7;let _=n.press;if(!this.biting){let S=Math.min(1,t*5),R=n.swim;n.x+=et(_.x*S,-t*.7,t*.7)*R,n.z+=et(_.z*S,-t*.7,t*.7)*R,n.level[0]+=et(_.y*2,-.8,.8)*t*R}_.x=_.y=_.z=0,n.move(t),this.clasp(t),s.hulk=h<26?n:null,n.gore.value=Math.max(0,n.gore.value-t*(n.swim>.5?.16:.06)),this.blood.update(t,r)}loop(t){let e=this.world.python,i=1;for(;i<e.rings-1&&e.s[i]<t;)i++;return i}mouth(t){let e=this.world.python;return this.far=et((t<0?.4:e.r[t])*1.95,.85,1.35),this.croc.maw(this.far,this.m||(this.m=new G))}pick(t){let e=this.world.python,i=this.croc,n=i.yaws[0],s=Math.cos(n),r=Math.sin(n),o=this.mouth(-1),h=e.headLength+.75,l=e.length*.62,c=t,u=-1;for(let d=4;d<e.rings-4;d+=2){let f=e.s[d];if(f<h)continue;if(f>l)break;let x=d*3,m=e.c[x]-o.x,g=e.c[x+2]-o.z,p=e.c[x+9]-e.c[x-9],v=e.c[x+11]-e.c[x-7],M=Math.hypot(p,v)||1,y=Math.abs(p*s+v*r)/M;if(y>.86)continue;let _=Math.hypot(m,g)+y*.5+f*.05+(this.mark!==void 0&&Math.abs(f-this.mark)<.5?-.35:0);_<c&&(c=_,u=d)}return this.mark=u<0?void 0:e.s[u],this.prey=u}touch(t){let e=this.world.python,i=this.prey??-1;if(i<0)return!1;let n=i*3,s=this.mouth(i);return Math.hypot(e.c[n]-s.x,e.c[n+2]-s.z)<e.r[i]*.45+t&&Math.abs(e.c[n+1]-s.y)<e.r[i]+.3}seize(t,e){let i=this.world.python,n=this.croc,s=this.prey,r=s*3,o=n.yaws[0],h=i.c[r-3]-i.c[r+3],l=i.c[r-1]-i.c[r+5];this.ashore=e,this.held=n.look;let c=Math.sign(Math.cos(o)*l-Math.sin(o)*h)||1;this.hurt=this.blood.open(i.s[s],c,i.r[s],1),this.hurt.film=.25,i.held={s:i.s[s],x:0,z:0,low:i.y[s]-.02,y:i.y[s],k:0},n.grip={s:i.s[s],room:1.2},n.gore.value=1,this.blood.burst(i.c[r],i.c[r+1],i.c[r+2],i.r[s]),this.swing=0,e||(this.fizz(i.c[r],i.c[r+1],i.c[r+2],16),i.c[r+1]>ft-1.2&&this.world.water.splash(i.c[r],i.c[r+2],1.25,o)),this.sound.crunch(i.c[r],i.c[r+2],!e),this.go("hold"),this.bite(t)}fizz(t,e,i,n){for(let s=0;s<n;s++)this.world.pool.bubble(t+(Math.random()-.5)*.9,Math.min(ft-.1,e+(Math.random()-.3)*.5),i+(Math.random()-.5)*.9,.012+Math.random()**2*.06)}clasp(t){let e=this.world.python,i=this.croc,n=e.held;if(n){let r=this.loop(n.s),o=r*3;if(this.state==="hold"){let h=this.mouth(r),l=h.x-e.c[o],c=h.z-e.c[o+2],u=k(0,.15,this.t);n.x+=l*.9*u,n.z+=c*.9*u;let d=Math.hypot(n.x,n.z);d>.6&&(n.x*=.6/d,n.z*=.6/d);let f=this.terrain.groundHeight(h.x,h.z)+e.r[r]+.17*qi;n.y=Math.max(h.y,f),n.k=u,n.low=Math.min(f,n.low+t*1.6);let x=q(.35,1,u);i.carry(-l*x,et((e.c[o+1]-h.y)*x,-t*4,t*4),-c*x,t)}else{let h=Math.exp(-5*t);n.x*=h,n.z*=h,n.low-=t*1.2,n.k*=Math.exp(-3*t),n.k<.01&&Math.hypot(n.x,n.z)<.004&&n.low<this.terrain.groundHeight(e.c[o],e.c[o+2])&&(e.held=null)}}let s=i.grip;if(s&&this.state!=="hold"&&this.state!=="lunge"&&this.state!=="snap"){let r=i.p[0],o=i.p[1],h=o.x-r.x,l=o.z-r.z,c=!0;for(let u=0;u<=e.rings&&c;u+=2){if(Math.abs(e.s[u]-s.s)>s.room)continue;let d=e.c[u*3],f=e.c[u*3+2],x=et(((d-r.x)*h+(f-r.z)*l)/(h*h+l*l+1e-6));Math.hypot(d-r.x-h*x,f-r.z-l*x)<q(i.w[0],i.w[1],x)+e.r[u]+.02&&Math.abs(e.y[u]-r.y)<.3+e.r[u]&&(c=!1)}c&&(i.grip=null)}}arrive(){let t=this.croc,e=this.world.python.pos,i=Math.atan2(zt.z-e.z,zt.x-e.x);t.place(zt.x+Math.cos(i)*1.2,zt.z+Math.sin(i)*1.2,Math.random()*ct,Ma),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return this.bank.lane.every(([t,e])=>this.body(t,e,ft,9)>2.8)}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=zt.x,this.z=zt.z,this.hop=5,this.t=.2,this.tell("croc",t)}};var Jh=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Ae,this.body=new Ae,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*ct,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new zh:new Dh,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),r=this.z-(e?.z??1e6),o=Math.hypot(s,r),h=Math.atan2(r,s);if(e&&!this.flee){let d=Math.cos(qt(this.yaw-(h+Math.PI))),f=(this.kind==="mouse"?8.4:6.6)*e.noise*q(.72,1.12,d*.5+.5);this.fear=et(this.fear+t*(o<f?1.1+(1-o/f)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let l=this.flee>0,c=(d,f)=>!i||i(this.x+Math.cos(d)*f,this.z+Math.sin(d)*f),u=d=>{let f=l?h+(Math.random()-.5)*.9:this.lure&&Math.random()<.75?Math.atan2(this.lure.z-this.z,this.lure.x-this.x)+(Math.random()-.5)*.7:Math.random()*ct;for(let x=0;x<9;x++){let m=f+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(m,d))return m}return null};if(this.kind==="frog"){if(this.hop){let m=this.hop;m.t+=t/m.time;let g=et(m.t);this.x=q(m.x0,m.x1,g),this.z=q(m.z0,m.z1,g);let p=this.terrain.height(m.x1,m.z1);this.y=Math.max(q(m.y0,p,g)+Math.sin(g*Math.PI)*m.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(g*Math.PI)*.5*k(0,.12,g)*k(1,.85,g),m.t>=1&&(this.hop=null,this.landed=.22,this.wait=l?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=_t(this.body.rotation.x,0,20,t),this.wait-=t,this.y=_t(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let m=l?2.9:n?1:1.5,g=u(m);g!=null?this.jump(g,m,l?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=!this.hop&&!this.flee,f=d&&this.wait<.18?1-this.wait/.18:0,x=It(this.t*.35,5);this.crouch=_t(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,f*.9,this.fear*.7),22,t),this.look=_t(this.look||0,d?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?et(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*k(-.4,.2,It(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let d=0;l?(d=6.1,this.wait<=0&&(this.goal=u(3)??h+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),l||(d=this.run?1.9:0),n&&d&&(d=2.6),d&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=_t(this.speed,d,9,t),d&&(this.yaw+=qt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let f=k(.2,2.5,this.speed),x=!f&&Math.sin(this.t*.7)>.55?1:0;this.upright=_t(this.upright||0,Math.max(x,this.fear*.6)*(1-f),6,t),this.y=_t(this.y,this.terrain.height(this.x,this.z),18,t);let m=(1-f)*(1-this.fear),g=qt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=_t(this.bent||0,et(-g*.07,-.5,.5),8,t),this.wash=_t(this.wash||0,this.upright>.5&&It(this.t*.5,4)>.1?m:0,6,t),this.gazed=_t(this.gazed||0,It(this.t*.6,8)*.7*m,9,t),this.model.pose({t:this.t,stride:this.stride,run:k(.1,.9,this.speed),gallop:k(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*k(-.1,.3,It(this.t*.9,2))*(.3+m),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function $f(a){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=Pe(a?9:4),n=(o,h,l,c,u,d,f)=>{e.save(),e.translate(o,h),e.rotate(l);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),m=e.createLinearGradient(-u/2,0,u/2,0);m.addColorStop(0,`rgb(${d.map(g=>g*.62|0)})`),m.addColorStop(.45,`rgb(${d})`),m.addColorStop(1,`rgb(${d.map(g=>g*.74|0)})`),e.fillStyle=m,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let g=0;g<f;g++)e.fillRect(-u,c*(.34+g/f*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",f&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let h=o*(.86+i()*.28);return[88*h|0,66*h|0,47*h|0]};if(a){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let h=0;h<24;h++){let l=566-h*24+o*7;n(l,128-o*21+Math.max(0,l-430)*.1+Math.abs(l-300)*.05,-.42*k(300,560,l),112-o*13,34,s(.74+o*.05),0)}}let r=new vi(t);return r.colorSpace=He,r.anisotropy=4,r}var Qh=class{constructor(t){let e=g=>ce(new he({map:g,alphaTest:.5,side:fe,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let g of[1,-1]){let p=i.length/3;for(let v=0;v<=20;v++)for(let M=0;M<=8;M++){let y=v/20,_=M/8;if(i.push(g*(.02+y*2.75),.09*Math.sin(Math.min(1,_*1.7)*Math.PI)*(1-y*.6),.62-_*1.75),n.push(y,1-_),v<20&&M<8){let S=p+v*9+M;s.push(S,S+1,S+8+1,S+1,S+8+2,S+8+1)}}}let h=new Bt;h.setAttribute("position",new St(i,3)),h.setAttribute("uv",new St(n,2)),h.setIndex(s),h.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Jt(h,e($f(!1)));let l=[Ue([0,0,-.05],[.21,.18,.62]),Ue([0,.07,.6],[.135,.13,.19])],c=$n([0,.05,.74],[0,-.03,.86],.05,.012),u=nn(g=>$n([g*.1,-.12,-.05],[g*.15,-.38,.24],.05,.028)),d=nn(g=>$n([g*.15,-.38,.24],[g*.16,-.44,.4],.035,.008)),f=Lh((g,p,v)=>{let M=Ee(Ee(l[0](g,p,v),l[1](g,p,v),.13),c(g,p,v),.03);for(let y of[...u,...d])M=Ee(M,y(g,p,v),.03);return M},(g,p,v)=>{let M=1+It(g*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:p<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(g)-.112,p-.1,v-.68)<.034?[.01,.006,0]:p<-.02?[.3*M,.235*M,.15*M].map(y=>Math.sin(v*46+g*9)>.55?y*.3:y):[.115*M,.062*M,.028*M]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Ae;let x=new Jt(f,ce(new he({vertexColors:!0,roughness:.85}),{tag:"hawk"})),m=new Ye(1.5,1);m.rotateX(-Math.PI/2),m.rotateY(Math.PI),m.translate(0,.02,-.95),m.setAttribute("uv",new St([1,0,0,0,1,1,0,1],2)),this.tail=new Jt(m,e($f(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,r,o=0,h=0,l=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,h,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<c.count;d++){let f=Math.abs(u[d*3]);c.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(r-f*.5)*f*f*.16*l+f*f*.035*(1-l)+f*.06,u[d*3+2]-o*f*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var wa=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new Jh(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],te.uPools.value.forEach(t=>{t.z=0}),te.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);te.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<ft-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},el=class extends wa{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return Ti(t,e)<-1.9&&Gi(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*ge.x,n=(Math.random()*2-1)*ge.z;let r=this.python.pos;if(this.open(i,n)&&Math.hypot(i-r.x,n-r.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=_t(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,r=this.prey.reduce((h,l)=>Math.min(h,Math.hypot(l.x-s.x,l.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=r<1.9?.55:0,i.update(t);for(let h of[...this.prey]){h.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),h.hop&&!h.heard&&(h.heard=!0,this.sound.hop(h.x,h.z)),h.hop||(h.heard=!1);let l=i.snout;if(Math.hypot(h.x-l.x,h.z-l.z)<.62+i.girth){let c=this.capture(h);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else h.leaves&&(h.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(h),1),h.remove())}this.stream(t),this.pools();let o=i.snout;if(Ti(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},tl=4.6,il=class extends wa{constructor(...e){super(...e,"survival");Ea(this,"open",(e,i)=>Math.hypot(e,i)<Le-3&&Ss(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new Qh(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Zh(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.lurker=new Kh(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.lurker.dispose()}populate(e=20,i=17){let n=this.python.pos;for(let s=0;s<60;s++){let r=Math.random()*ct,o=e+Math.random()*i,h=n.x+Math.cos(r)*o,l=n.z+Math.sin(r)*o;if(this.open(h,l)&&this.prey.every(c=>Math.hypot(c.x-h,c.z-l)>6)){let c=this.prey.filter(u=>u.kind==="frog").length;this.spawn(c<7&&(this.prey.length-c>=4||Math.random()<.64)?"frog":"mouse",h,l);return}}}climbing(e,i,n){let s=this.python,r=this.tree,o=()=>{let x=s.here,m=s.girth*An;return[s.pos.x+x[1]*m,x[0]+x[2]*m,s.pos.z+x[3]*m]},h=()=>[s.here[1],s.here[2],s.here[3]],l=()=>{let x=s.way3;return[x.x,x.y,x.z]},c=this.aloft;if(!c){this.tree=null;for(let v of this.terrain.perches){let M=Math.hypot(v.x-s.pos.x,v.z-s.pos.z);M<5.4&&M>v.o.r*1.4&&(this.tree=v)}if(this.tree&&!r&&!s.moult.off&&this.tell("tree","near"),!this.tree||!i.dive||s.moult.off||this.strike||s.climbing||s.slack>.3)return!1;let x=this.terrain,m=s.c,g=(v,M)=>{let y=0;for(let _=24;_<=s.rings;_+=5){let S=m[_*3]-v,R=m[_*3+2]-M,C=s.r[_]+s.girth;S<C&&S>-C&&S*S+R*R<C*C&&(y=Math.max(y,(m[_*3+1]+s.r[_]-x.height(v,M))*Math.sqrt(1-(S*S+R*R)/(C*C))))}return y},p=this.tree.up([s.pos.x,x.height(s.pos.x,s.pos.z)+s.girth*An,s.pos.z],s.heading,s.girth,g);if(!p)return this.tell("tree","blocked"),!1;s.ride(p,1),c=this.aloft={q:this.tree,phase:"up",push:0},this.climbs=(this.climbs||0)+1,this.coiling=this.idle=0,s.liftTo=s.mouthTo=0,this.tell("tree","up")}let u=s.route,d=s.y[0]-this.terrain.height(s.pos.x,s.pos.z),f=()=>{c.phase="down",s.lookAt=null,s.dart=!1,s.ride(c.q.down(o(),l(),h(),s.girth,i.angle==null?null:n+i.angle),-1),this.tell("tree","down")};if(s.hang=_t(s.hang,c.phase==="rest"?1:0,c.phase==="lunge"?20:2,e),s.hang<.004&&(s.hang=0),c.phase==="up")s.speed=_t(s.speed,2.7*k(-.15,1.2,u.end-u.u),4,e),s.glide(s.speed*e,e)?(c.phase="rest",s.speed=0,c.t=0,this.tell("tree","rest")):i.dive&&d>1.6&&u.u>2&&f();else if(c.phase==="rest"){s.speed=0,c.t+=e,c.push=i.angle==null?0:c.push+e;let x=this.below();if(s.lookAt=x,c.t>4&&Math.floor(c.t/5)!==Math.floor((c.t-e)/5)&&!this.prey.some(m=>Math.hypot(m.x-s.pos.x,m.z-s.pos.z)<9)&&this.populate(9,4),i.dive||c.push>.4)f();else if(i.strike&&this.cool<=0){let m=s.snout,g=l(),p=x||{x:m.x+g[0]*1.6,z:m.z+g[2]*1.6},v=Math.hypot(p.x-s.pos.x,p.z-s.pos.z)||1,M=s.headLength*.55;c.aim=x,s.ride(c.q.lunge(o(),g,h(),s.girth,[p.x-(p.x-s.pos.x)/v*M,this.terrain.height(p.x,p.z)+s.girth*.9,p.z-(p.z-s.pos.z)/v*M]),0),c.phase="lunge",c.t=0,c.hit=!1,this.energy-=.5,this.sound.strike()}}else if(c.phase==="lunge"){s.dart=!0,s.mouthTo=1,s.speed=14,c.t+=e;let x=s.glide(q(9,24,et(c.t/.12))*e,e),m=s.snout;for(let g of[...this.prey])!c.hit&&!g.gone&&Math.hypot(g.x-m.x,g.z-m.z)<.95&&m.y-g.y<1.1&&(this.feed(g),c.hit=!0);(x||c.hit)&&(c.phase="back",c.t=0,s.speed=0,s.dart=!1,s.lookAt=null)}else c.phase==="back"?(c.t+=e,s.mouthTo=c.hit&&c.t<.8?.2*(1+Math.sin(c.t*22)):0,c.t>.25&&(s.speed=_t(s.speed,2.2,3,e),s.glide(-Math.min(s.speed,.3+u.u*2)*e,e),u.u<.004&&(s.glide(-1,e),s.speed=0,c.phase="rest",c.t=0,this.cool=.3))):(s.speed=_t(s.speed,2.9,3,e),s.glide(s.speed*e,e)&&(s.land(),this.aloft=null,s.hang=0,this.want=s.heading));return!0}shedding(e){let i=this.python,n=i.moult,s=i.shed;if(i.shed="",!n.phase||n.phase==="left")i.grown>=(this.outgrown||(this.outgrown=14.5))&&!this.aloft&&!n.fresh&&(this.outgrown=i.grown+9,n.ripen());else if(n.phase==="dull"&&n.dull>=.7&&!i.climbing&&!this.strike&&i.sunk<.05&&i.speed>1){let r=i.snout;(Math.min(this.terrain.still(r.x,r.z),this.terrain.still(i.pos.x,i.pos.z)-.25)<i.girth+.4||n.wait>45)&&(n.begin(),this.tell("shed","off"))}s==="ripe"?this.tell("shed","ripe"):s==="done"&&(this.score+=40,this.energy=Math.min(100,this.energy+20),this.shed=(this.shed||0)+1,this.tell("score"),this.tell("shed","done"))}below(){let e=this.python,i=null,n=5.2;for(let s of this.prey){let r=Math.hypot(s.x-e.pos.x,s.z-e.pos.z),o=Math.abs(qt(Math.atan2(s.z-e.pos.z,s.x-e.pos.x)-e.headYaw));!s.gone&&o<1.25&&r>1&&r+o<n&&(n=r+o,i=s)}return i}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let r of e.sunk>.4?this.shoal.fish:this.prey){if(r.gone)continue;let o=Math.hypot(r.x-i.x,r.z-i.z),h=Math.abs(qt(Math.atan2(r.z-e.pos.z,r.x-e.pos.x)-e.headYaw));o>tl+1.4||h>.75||o+h*4<s&&(s=o+h*4,n=r)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?tl:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=_t(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?et(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,tl+.8):tl,this.sound.strike());else if(i.phase==="launch"){let s=q(38,22,et(i.moved/i.reach)),r=Math.min(s*e,i.reach-i.moved),o=n.odometer,h=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,l=!1;for(let u=0;u<r&&!l;u+=.04){let d=Math.min(.04,r-u);h&&n.bend(Math.atan2(h.z-n.pos.z,h.x-n.pos.x),d),l=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,l||n.advance(Math.cos(n.heading)*d,Math.sin(n.heading)*d,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=l,i.moved+=r,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=et((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(l||i.moved>=i.reach-.01||r>.1&&n.odometer-o<r*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=_t(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,r=Me(s.x,s.z),o=this.near;this.near=r<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||r>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=et(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let h=0;if(this.under){let l=this.strike?.aim||this.target();h=n.speed<.5&&!this.strike?9:l?.kind==="fish"?et(ft-l.y+.1,.7,2.8):1.9}n.sunkTo=h}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*et(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){this.aloft?s.speed=0:s.steer(e,{want:null,speed:0,sway:0}),s.slack=_t(s.slack,0,5,e),s.dead=_t(s.dead,1,4,e)*(1-s.high),s.update(e),this.lurker.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e;let r=this.climbing(e,this.near?{...i,dive:!1}:i,n);this.diving(e,r||this.tree?{...i,dive:this.near&&i.dive}:i);let o=i.angle!=null,h=o&&i.sprint&&this.energy>4;if(r?this.want=s.heading:i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),!r)if(this.strike)this.striking(e);else if(o){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let f=1-(i.force!=null?1-et(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(h?8.7:4.7)*f*(1-.12*this.cover),agility:h?4.2:3.7,sway:h?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let x=et(this.coiling/(s.length*.82)),m=q(1.9+s.length*.045,s.girth*2.1,x),g=s.sunk>.3?k(-4.6,-2.8,Me(s.pos.x,s.pos.z)):0,p=qt(Math.atan2(zt.z-s.pos.z,zt.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+q(1,et(p,-1,1),g),speed:2.1*(1-x*.55),agility:s.speed/(s.sunk>.3?q(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,x):m),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let x=this.target();s.lookAt=x,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:_t(s.slack,0,9,e)),s.update(e),this.shedding(e);let l=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged,s.high*k(1,2.4,s.y[0]-this.terrain.height(s.pos.x,s.pos.z)));for(let f of[...this.prey])!this.strike&&!r&&Math.hypot(f.x-l.x,f.z-l.z)<.62+s.girth*.5&&this.feed(f);if(!this.strike&&s.sunk>.4)for(let f of this.shoal.fish)!f.gone&&Math.hypot(f.x-l.x,f.z-l.z)<.34+s.girth*.4&&Math.abs(f.y-s.y[0])<.6&&this.feed(f);let c={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+et(s.speed/4.7,0,1)*.5+k(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)*(1-.85*s.high)},u=this.aloft?.phase==="rest"?{x:s.pos.x,z:s.pos.z}:null;this.prey.forEach(f=>{let x=f.hop;f.lure=u,f.update(e,c,this.open),f.hop&&!x&&this.sound.hop(f.x,f.z)}),this.lurker.update(e,c,!1);let d=this.lurker.croc;this.shoal.update(e,c,this.lurker.state==="away"?null:{x:d.head.x,y:d.head.y,z:d.head.z,noise:this.lurker.biting?1.3:.05});for(let f of[...this.prey])Math.hypot(f.x-s.pos.x,f.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(f),1),f.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(h?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=te.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*ct,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let r=1-i.t/i.total,o=q(13,1.7,k(0,.95,r));i.a+=e*q(.55,1.5,r);let h=n.x+Math.cos(i.a)*o,l=n.z+Math.sin(i.a)*o;i.x=_t(i.x??h,h,6,e),i.z=_t(i.z??l,l,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=te.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,k(.1,.5,It(this.time*.8,6))),this.exposed=q(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let r=1-i.t/.62,o=i.fx,h=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(q(o.x,n.x,r),q(o.y,1.1,r*r*.4+r*.6),q(o.z,n.z,r),h,-.9*(1-r),1.2,1-r*.4),s.set(q(i.x,n.x,r),q(i.z,n.z,r),Math.PI/2-h,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=h-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let r=1-i.t/2.4,o=r*r*26+r*5,h=i.a+Math.PI/2,l=i.low?1.1+r*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(h)*o,u=i.oz+Math.sin(h)*o;this.hawk.pose(c,l,u,h,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-r))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?et(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let r of this.terrain.cover){let o=Math.hypot(r.x-e.x,r.z-e.z)-r.r;o<n&&(n=o,i=r)}let s=Me(e.x,e.z)+1.6;return s<n&&this.lurker.asleep?{x:zt.x,z:zt.z,r:zt.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?k(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},nl=class extends wa{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),r=n>0?e.travel+et(qt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=qt(e.around(r,7)-r)),e.steer(t,{want:r+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(h,l)=>Ti(h,l)<-2&&Gi(h,l)>.5&&Math.hypot(h-i.x,l-i.z)>4,!0)),this.stream(t),this.pools()}};var Jn=a=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`,Qn={sound:Jn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:Jn('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:Jn('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:Jn('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),climb:Jn('<path d="M12 21V9m0 5 4-3m-4 0L9 9"/><path d="M8 12.5A4.2 4.2 0 0 1 6.4 5.6 5.6 5.6 0 0 1 17 5a4.2 4.2 0 0 1-.8 7.6"/>'),strike:Jn('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:Jn('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:Jn('<path d="M5 12h14m-6-6 6 6-6 6"/>')},sl=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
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
      <section class="wild-photo" aria-label="Photo mode" hidden><p role="status" data-note></p><div><button type="button" data-act="back">Back</button><button type="button" class="is-main" data-act="snap">Save picture</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-photo").hidden=t!=="photo",t==="photo"&&(this.q(".wild-hud").hidden=!0,this.note(this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom",0)),this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"||t==="photo"}note(t,e=2.6){clearTimeout(this.noted);let i=this.q("[data-note]"),n=this.coarse?"Drag to look around, pinch to zoom":"Drag to look around, scroll to zoom";i.textContent=t,e&&(this.noted=setTimeout(()=>{i.textContent=n},e*1e3))}get coarse(){return matchMedia("(pointer: coarse)").matches}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t){this.where=t,this.root.dataset.pool=t;let n=this.q('[data-hold="dive"]');n.setAttribute("aria-pressed",t==="under"||t==="aloft"),n.setAttribute("aria-label",t==="aloft"?"Climb down":t==="tree"?"Climb":"Dive")}if(this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t,this.aim(null)),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}hurt(t){t=Math.round(t*50)/50,t!==this.ache&&(this.ache=t,this.q(".wild-hurt").style.opacity=t)}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="photo"]').hidden=!!n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},rl=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let f=n[u.code],x=d==="playing";if(x&&(f||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),f?(this.keys.add(f),this.tapped.add(f)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(d==="photo"){if(u.code==="Escape"||u.code==="KeyF")u.repeat||i("back");else if(/^(Arrow|Equal|Minus|NumpadAdd|NumpadSub)/.test(u.code))i(`look:${u.code}`);else if(!f)return;u.preventDefault(),u.stopPropagation();return}if(f&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(f);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyF"&&(x||d==="paused"))i("photo");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),r=t.q(".wild-stick i"),o=t.canvas,h=u=>{let d=u.clientX-this.stick.x,f=u.clientY-this.stick.y,x=Math.hypot(d,f),m=Math.min(x,46);r.style.transform=`translate(${d/(x||1)*m}px, ${f/(x||1)*m}px)`,this.stick.angle=x>9?Math.atan2(f,d):this.stick.angle,this.stick.force=x>9?m/46:0},l=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",r.style.transform=""},o.addEventListener("pointerdown",l),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&h(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,f=x=>m=>{m.preventDefault(),u.classList.toggle("is-on",x),d!=="sprint"?x&&(this[d]=!0):this.held.sprint=x};u.addEventListener("pointerdown",f(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,f(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(r=>r.offsetParent&&!r.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=h=>this.keys.has(h)||this.tapped.has(h)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:r,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:r,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var al=class a{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),r=s.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=h=>fetch(`${this.base}audio/${h}.mp3`).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l));try{let[h,l,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let f=0;f<4;f++){let x=this.loop(h,.34,f*h.duration/4.3,.97+f*.02),m=this.panner(9);x.gain.disconnect(),x.gain.connect(m).connect(this.master),this.beds.push({p:m,gain:x.gain.gain,dx:Math.cos(f*1.571+.6)*14,dz:Math.sin(f*1.571+.6)*14,y:9})}let u=this.loop(l,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(c,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.frogLevel=d.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0,h=0;for(let l=0;l<i;l++){let c=Math.random()*2-1;o+=(c-o)*.45,h+=(o-h)*.06,r[l]=(o-h)*.16}for(let l=0;l<1500;l++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,d=.04+Math.random()**4*.5,f=e*(.003+Math.random()*.01)|0;for(let x=0;x<f*4;x++)r[(c+x)%i]+=Math.sin(x*u)*d*Math.exp(-x/f)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,r,o,h]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let l=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,d=(u+h)%o/o,f=d<.45?Math.sin(d/.45*Math.PI):0;f&&(l[c]+=Math.sin(u*r*6.283)*f*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,r=s.createBufferSource(),o=s.createGain();return r.buffer=t,r.loop=!0,r.playbackRate.value=n,o.gain.value=e,r.connect(o).connect(this.master),r.start(0,i),{s:r,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:r,sky:o,under:h}){if(!this.context)return;let l=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(l.positionX?(l.positionX.value=e.x,l.positionY.value=2.4,l.positionZ.value=e.z,l.forwardX.value=c,l.forwardY.value=0,l.forwardZ.value=u,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,2.4,e.z),l.setOrientation(c,0,u,0,1,0)),this.level=_t(this.level||0,et(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==h&&(this.sunken=h,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(h?420:2e4,this.context.currentTime,h?.09:.16),this.burst({freq:h?380:1100,sweep:h?140:2600,time:.5,volume:.5,q:.6})),h&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let f=240+Math.random()*380;this.tone({from:f,to:f*1.9,time:.07,volume:.22})}if(!this.ready)return;let d=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let f of this.beds)f.gain.value=d;for(let f of this.beds)a.put(f.p,e.x+f.dx,f.y,e.z+f.dz);a.put(this.stream,s.x,0,s.z),a.put(this.frogs,r.x,.3,r.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return a.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:r=0,to:o=this.master,delay:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+h,u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,c),r&&d.frequency.exponentialRampToValueAtTime(r,c+i),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(n,c+i*.15),f.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(f).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:r=this.master,delay:o=0,wobble:h=0}){if(!this.context)return;let l=this.context,c=l.currentTime+o,u=l.createOscillator(),d=l.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),h){let f=l.createOscillator(),x=l.createGain();f.frequency.value=27,x.gain.value=h,f.connect(x).connect(u.frequency),f.start(c),f.stop(c+i)}d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(r),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}crunch(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=i?.55:1;this.burst({freq:1500*s,sweep:420*s,time:.05,volume:1,q:.9,to:n});for(let r=0;r<5;r++)this.burst({freq:(900+Math.random()*1500)*s,time:.022+Math.random()*.02,volume:.75-r*.1,q:2.4,to:n,delay:.035+r*.032+Math.random()*.02});this.burst({freq:260,sweep:90,time:.32,volume:.9,type:"lowpass",to:n,delay:.02}),this.tone({from:105,to:38,time:.3,volume:.7,out:n}),this.hiss(t,e)}thrash(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7),s=.75+Math.random()*.4;i?(this.burst({freq:420,sweep:1500,time:.2,volume:.5*s,q:.5,to:n}),this.burst({freq:150,time:.17,volume:.55*s,type:"lowpass",to:n})):(this.burst({freq:2100,sweep:900,time:.14,volume:.3*s,q:.6,to:n}),this.burst({freq:170,time:.12,volume:.6*s,type:"lowpass",to:n})),this.burst({freq:620,sweep:260,time:.08,volume:.4*s,q:3,to:n,delay:.03})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var au=1.5,Zf=17,ol=class{constructor(t){this.game=t,this.on=!1;let e=t.hud.canvas,i=this.fingers=new Map,n=()=>{let[r,o]=[...i.values()];return Math.hypot(r.x-o.x,r.y-o.y)};e.addEventListener("pointerdown",r=>{!this.on||r.pointerType==="mouse"&&r.button||(r.preventDefault(),i.set(r.pointerId,{x:r.clientX,y:r.clientY}),e.setPointerCapture?.(r.pointerId),i.size===2&&(this.span=n()))}),e.addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!this.on||!o)return;let h=r.clientX-o.x,l=r.clientY-o.y;o.x=r.clientX,o.y=r.clientY;let c=i.size;if(!(c>2)){if(c===2){let u=n();u>20&&this.span>20&&this.zoom(this.span/u),this.span=u}this.turn(-h*.0062/c,l*.005/c)}});let s=r=>{i.delete(r.pointerId),i.size===2&&(this.span=n())};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,s);e.addEventListener("wheel",r=>{this.on&&(r.preventDefault(),this.zoom(Math.exp(et(r.deltaY*(r.deltaMode?16:1),-120,120)*.0016)))},{passive:!1})}open(){let t=this.game,e=t.world.python,i=t.eye;this.on=!0,this.fingers.clear(),this.x=e.head.position.x,this.y=e.head.position.y,this.z=e.head.position.z,this.under=i.y<ft;let n=i.x-this.x,s=i.y-this.y,r=i.z-this.z,o=Math.hypot(n,s,r)||1;this.a=Math.atan2(r,n),this.b=et(Math.asin(s/o),-.2,1.35),this.d=et(o*.8,au,Zf),this.dirty=!0}close(){this.on=!1,this.fingers.clear()}turn(t,e){this.a+=t,this.b=et(this.b+e,-.35,1.45),this.dirty=!0}zoom(t){this.d=et(this.d*t,au,Zf),this.dirty=!0}key(t){if(t==="ArrowLeft")this.turn(.12,0);else if(t==="ArrowRight")this.turn(-.12,0);else if(t==="ArrowUp")this.turn(0,.12);else if(t==="ArrowDown")this.turn(0,-.12);else if(t==="Equal"||t==="NumpadAdd")this.zoom(.88);else if(t==="Minus"||t==="NumpadSubtract")this.zoom(1.14);else return!1;return!0}aimed(){let t=this.game,e=t.world,i=e.terrain,n=e.camera,s=n.position,r=Math.cos(this.b);s.set(this.x+Math.cos(this.a)*r*this.d,this.y+Math.sin(this.b)*this.d,this.z+Math.sin(this.a)*r*this.d);let o=24;for(let h=3;h<=o;h++){let l=h/o,c=q(this.x,s.x,l),u=q(this.z,s.z,l),d=q(this.y,s.y,l);if(i.still(c,u)<.12&&d<i.groundHeight(c,u)+(e.python.climbing?1:1.6)){let f=Math.max(au/this.d,(h-1)/o);s.set(q(this.x,s.x,f),q(this.y,s.y,f),q(this.z,s.z,f));break}}for(let h=0;h<2;h++)t.aside(s),!this.under&&s.y<i.groundHeight(s.x,s.z)+2.2&&i.resolve(s,.4),this.under?t.inside(s):s.y=Math.max(s.y,i.groundHeight(s.x,s.z)+.28,Me(s.x,s.z)<1||i.groundHeight(s.x,s.z)<ft?ft+.26:-9);n.lookAt(this.x,this.y+.04,this.z),n.updateMatrixWorld(),e.flora.crown.mesh.visible=e.air.shafts.visible=s.y<11&&!this.under}draw(){if(!this.dirty)return;this.dirty=!1,this.aimed();let t=this.game.world;t.update(0,this.game.focus.clone().set(this.x,0,this.z),16),t.render()}async save(){let t=this.game.world,e=t.renderer,i=Math.max(t.w,t.h),n=e.getPixelRatio(),s=Math.min(2880,e.capabilities.maxTextureSize),r=null;try{e.setPixelRatio(Math.max(n,Math.min(3,s/i))),e.setSize(t.w,t.h,!1),this.dirty=!0,this.draw(),r=await new Promise(c=>e.domElement.toBlob(c,"image/jpeg",.93))}finally{t.resize(),this.dirty=!0,this.on&&this.draw()}if(!r)return!1;let o="snake-into-the-wild.jpg",h=new File([r],o,{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[h]}))try{return await navigator.share({files:[h]}),!0}catch(c){if(c.name==="AbortError")return null}let l=document.createElement("a");return l.href=URL.createObjectURL(r),l.download=o,document.body.append(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),2e4),!0}};var pv={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},ei={get:(a,t)=>{try{return localStorage.getItem(`snake-wild-${a}`)??t}catch{return t}},set:(a,t)=>{try{localStorage.setItem(`snake-wild-${a}`,t)}catch{}}},hl=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+ei.get("best-classic",0),survival:+ei.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+ei.get("sky",0)||0,this.hud=new sl(t,l=>this.act(l)),this.hud.state("loading"),this.sound=new al(e),this.sound.on=ei.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new rl(this.hud,()=>this.visible()?this.state:"",l=>this.act(l)),this.photo=new ol(this);let r=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),h=o??ei.get("tier",r||(navigator.deviceMemory||8)<=4?1:2);this.world=new Yh(this.hud.canvas,et(+h||0,0,2)),this.fixed=o!=null,this.eye=new G(0,4,8),this.aim=new G,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena(),this.photo.dirty=!0)}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new G(i*(ge.x+1),.4,n*(ge.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.photo.close(),this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:el,survival:il,attract:nl}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,ei.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+ei.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;if(t==="classic"||t==="survival")this.sound.start(),this.start(t);else if(t==="retry")e!=="attract"&&(this.sound.start(),this.start(e));else if(t==="pause")this.hold();else if(t==="resume")this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0}));else if(t==="photo"){if(this.state==="playing"&&!this.mode.over&&this.hold(),this.state!=="paused")return;this.state="photo",this.hud.state("photo",e),this.photo.open(),this.photo.draw(),this.hud.q('[data-act="snap"]').focus({preventScroll:!0})}else if(t==="back"){if(this.state!=="photo")return;this.photo.close(),this.state="paused",this.drawn=!1,this.cut=!0,this.film(.001),this.world.update(0,this.focus,this.span),this.world.render(),this.drawn=!0,this.hud.state("paused",e),this.hud.q('[data-act="photo"]').focus({preventScroll:!0})}else if(t==="snap"){if(this.state!=="photo"||this.snapping)return;this.snapping=!0,this.photo.save().catch(()=>!1).then(i=>{this.snapping=!1,i!=null&&this.hud.note(i?"Picture saved":"The picture could not be saved")})}else t.startsWith("look:")?this.photo.key(t.slice(5)):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),ei.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+ei.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(ei.set("dived",+ei.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="tree"){let s=+ei.get("climbed",0),r=this.controls.touch;e==="near"?s<3&&n.say(r?"Tap the tree button to climb":"Press E to climb","",5):e==="up"?(ei.set("climbed",s+1),n.say("")):e==="rest"?s<5&&n.say("Hidden. Strike prey passing below","",6):e==="blocked"?n.say("No room to climb from here","",3):n.say("")}else if(t==="shed")n.say(e==="ripe"?"Your skin is loose. Rub past a rock or tree":e==="off"?"Keep crawling out of the old skin":"Fresh skin. 40 points and energy",e==="done"?"safe":"",e==="ripe"?7:4);else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),ei.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+ei.get("croc",0)<4&&(ei.set("croc",+ei.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"&&(this.ache=1,this.controls.touch&&!this.still&&navigator.vibrate?.([70,60,40,60,40])),e==="bite"?n.say("Bitten! Swim away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,r=s>this.scores[i];r&&(this.scores[i]=s,ei.set(`best-${i}`,s)),this.fell=.85,this.record=r,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(!(this.state==="paused"||this.state==="photo")){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.hurt(this.ache=i.lurker.state==="hold"?.85+.15*Math.cos(i.lurker.t*9):Math.max(0,(this.ache||0)-t*.8)),this.hud.pool(i.under?"under":i.near?"near":i.aloft?i.aloft.phase==="down"?"":"aloft":i.tree&&!this.world.python.climbing?"tree":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let r=Math.atan2(s.z-zt.z,s.x-zt.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(r-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&this.world.python.moult.phase!=="off"&&!i.aloft&&!i.tree&&!i.over&&i.time>9&&this.way<8){let r=Math.hypot(zt.x-s.x,zt.z-s.z)>16;!this.way&&r&&this.hud.say("A clear pool is this way");let o=this.way&&this.hud.said!=="A clear pool is this way";this.way=r&&!o?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(zt.z-s.z,zt.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&!o&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(pv[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,r=this.mode,o=i.camera,h=o.aspect<1.12,l=new G(s.x,n.y[0]||.4,s.z),c=new G,u=new G,d=46,f=5,x=1,m=17,g=.019;if(r.name==="classic"){d=36;let _=h!==!!this.look.classic,S=_?h?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,g=.0035,f=3.2,m=_?17:21.5,_){let R=Math.tan(d*Math.PI/360)*S,C=Math.max(0,ge.x+2.4-R*o.aspect),w=Math.max(0,ge.z+2.6-R);u.set(et(s.x+Math.cos(n.travel)*1.6,-C,C),0,et(s.z+Math.sin(n.travel)*1.6,-w,w))}r.over&&u.lerp(l,.35),c.set(u.x,S*.972,u.z+S*.235)}else if(r.name==="survival"){let _=this.look.survival,S=n.girth-.37;this.yaw=e?n.travel:this.yaw+qt(n.travel-this.yaw)*(1-Math.exp(-(r.strike||r.coiling?.25:et(n.speed/4.7)*1.55)*t));let[R,C,w]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][_].map((z,T)=>z*(1+S*(T<2?1.1:.3))*(h&&T<2?1.28:1));d=_===2?50:46,_===1&&(m=20),g=_===1?.012:.019;let b=Math.cos(this.yaw),A=Math.sin(this.yaw);if(u.set(s.x+b*w,.3,s.z+A*w),c.set(s.x-b*R,C,s.z-A*R),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),f=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let z=_===2?.8:_===1?1.3:1,T=(4.7+S*4)*z,I=h?1.9+S:1.1+S;d=h?74:56,g=.002,f=3.6,c.set(s.x-b*T-A*I,n.y[0]+(1.05+S)*z,s.z-A*T+b*I),u.set(s.x+b*1.4,n.y[0]-.12,s.z+A*1.4),this.inside(c)}if(n.climbing){let z=r.aloft?.q||r.lastTree;if(z){r.lastTree=z;let T=r.lifted=_t(r.lifted||0,r.aloft&&(r.aloft.phase!=="up"||n.y[0]-i.terrain.height(s.x,s.z)>1)?1:0,2.2,t);if(T>.01){let I=z.at(3),L=(_===1?10.5:_===2?6:8)*(1+S*.5)*(h?1.35:1),U=this.perchView(z,I,L,r),O=q(s.x,I.x,.45),W=q(s.z,I.z,.45);c.lerp(new G(O+Math.cos(U)*L,i.terrain.groundHeight(O,W)+(_===1?5.4:_===2?1.5:3),W+Math.sin(U)*L),T),u.lerp(new G(O,i.terrain.groundHeight(O,W)+2.5,W),T),f=q(f,1.7,T),this.yaw+=qt(Math.atan2(u.z-c.z,u.x-c.x)-this.yaw)*(1-Math.exp(-1.7*t)),e&&(this.yaw=Math.atan2(u.z-c.z,u.x-c.x))}}this.aside(c)}else r.lifted=0;let E=r.lurker,D=!this.still&&!r.over&&E.hurt&&(E.state==="hold"||E.state==="release"&&E.t<.45);if(this.near=e&&!D?0:_t(this.near||0,D?1:0,D?5:1.8,t),D&&this.seen!==E.hurt&&(this.seen=E.hurt,this.side=this.openSide(E,h)),this.near>.01&&this.seen){let z=E.loop(this.seen.s)*3,T=n.c[z],I=n.c[z+1],L=n.c[z+2],U=this.under,O=(U?3.3:4.7)*(1+S*.8)*(h?1.35:1),W=this.close||(this.close=new G);W.set(T+Math.cos(this.side)*O,U?I+.75:Math.max(I,ft)+O*.5,L+Math.sin(this.side)*O),U?this.inside(W):W.y=Math.max(W.y,i.terrain.groundHeight(W.x,W.z)+1.2),c.lerp(W,this.near),u.lerp(W.set(T,I+.1,L),this.near*.9),f=q(f,5.5,this.near)}r.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*r.jolt*.7,c.y+=(Math.random()-.5)*r.jolt*.7)}else{let _=n.travel+1.15+Math.sin(i.time*.07)*.5,S=h?8.8:6.6;d=36,f=.9,x=.6,g=.024,c.set(s.x+Math.cos(_)*S,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(_)*S),c.y+=Math.max(ft,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(l),u.y+=.1;let R=new G(Math.sin(_),0,-Math.cos(_));h?u.y-=.95:u.addScaledVector(R,document.documentElement.dir==="rtl"?1.05:-1.05);let C=h?1.15:.5;u.x+=Math.cos(n.travel)*C,u.z+=Math.sin(n.travel)*C,this.still&&(f=3)}let p=e?1:1-Math.exp(-f*t);this.eye.lerp(c,p),this.aim.lerp(u,e?1:1-Math.exp(-(f+1.2)*t)),n.climbing&&this.aside(this.eye),this.cut=!1,r.name==="survival"?(Math.abs(this.eye.y-ft)<.24&&(this.eye.y=ft+(this.under?-.24:.24)),this.eye.y<ft?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<ft;if(!this.still&&r.name==="survival"&&(this.rush=_t(this.rush||0,k(5.4,8.2,n.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&r.name==="survival"){let _=i.time;this.lean=_t(this.lean||0,et(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(_*.53)*.0022+Math.sin(_*1.31)*.0012),o.rotateY(Math.sin(_*.41+1)*.0026),o.rotateZ(this.lean)}te.uCut.value=x,te.uClear.value=q(.93,.62,r.lifted||0);let M=i.weather.now;g*=M.fog,i.scene.fog.density=e||v?g:_t(i.scene.fog.density,g,3,t);let y=o.position.y>11;i.flora.crown.mesh.visible=!y,i.air.shafts.visible=!y&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=_t(i.renderer.toneMappingExposure,(r.name==="classic"?1.62:1.22)*M.expose,4,t),i.butterflies.mesh.visible=r.name!=="classic",te.uDapple.value=_t(te.uDapple.value,(r.name==="classic"?.66:1)*M.dapple,4,t),this.focus=r.name==="classic"&&m>20?new G(0,0,0):l,this.span=m,i.center=r.name==="classic"?null:l}openSide(t,e){let i=this.world,n=i.python,s=t.croc,r=t.loop(t.hurt.s),o=r*3,h=n.c[o],l=n.c[o+1],c=n.c[o+2],u=Math.atan2(this.eye.z-c,this.eye.x-h),d=this.under,f=(d?3.3:4.7)*(e?1.35:1),x=-99,m=u;for(let g=-10;g<=10;g++){let p=u+g*.18,v=h+Math.cos(p)*f,M=c+Math.sin(p)*f,y=d?l+.75:Math.max(l,ft)+f*.5,_=-Math.abs(g)*.06+.9*Math.abs(Math.sin(p-s.yaws[0]))+.35*Math.cos(p-s.yaws[0]),S=(R,C,w)=>{let b=v-h,A=y-l,E=M-c,D=b*b+A*A+E*E,z=et(((R.x-h)*b+(R.y-l)*A+(R.z-c)*E)/D),T=Math.hypot(R.x-h-b*z,R.y-l-A*z,R.z-c-E*z);z>.12&&(_-=w*k(C+.25,C*.4,T))};for(let R=0;R<9;R++)S(s.p[R],s.w[R],1.4);for(let R=0;R<=n.rings;R+=4)Math.abs(R-r)>14&&S({x:n.c[R*3],y:n.c[R*3+1],z:n.c[R*3+2]},n.r[R],.5);d?_-=Math.max(0,Me(v,M)+1.5)*.5:_-=Math.max(0,.8-i.terrain.clearance(v,M))*1.2,_>x&&(x=_,m=p)}return m}perchView(t,e,i,n){if(this.viewed?.q===t&&this.viewed.dist===i&&this.viewed.climb===n.climbs)return this.viewed.a;let s=n.aloft?.phase==="up"?this.world.python.route?.R:null,r=s?s.n-1:0,o={};s&&t.branch(s.x[r],s.y[r],s.z[r],o);let h=Math.hypot(o.x,o.z)||1,l=s?o.x/h:0,c=s?o.z/h:0,u=-9,d=0;for(let f=0;f<24;f++){let x=f/24*Math.PI*2,m=t.a+x,g=3;for(let v=1.5;v<=i+.5;v+=.5)g=Math.min(g,this.world.terrain.clearance(e.x+Math.cos(m)*v,e.z+Math.sin(m)*v));let p=Math.min(g,1.5)+Math.abs(Math.sin(x))*1.2+Math.cos(x)*.15+(Math.cos(m)*l+Math.sin(m)*c)*1.6;p>u&&(u=p,d=m)}return this.viewed={q:t,dist:i,a:d,climb:n.climbs},d}inside(t){let e=Me(t.x,t.z)+1.5,i=zt.x-t.x,n=zt.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=et(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,ft-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let r=t.x-i[s*3],o=t.y-i[s*3+1],h=t.z-i[s*3+2],l=Math.hypot(r,o,h)||1,c=e.r[s]+.75-l;c>0&&(t.x+=r/l*c,t.y+=o/l*c,t.z+=h/l*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let r=n.p[s],o=t.x-r.x,h=t.y-r.y,l=t.z-r.z,c=Math.hypot(o,h,l)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=h/c*u,t.z+=l/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:_i(n.pos.z),z:n.pos.z},pond:{x:_i(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}if(this.state==="photo"){this.photo.draw();return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),ei.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let a=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),r=new hl(i,{base:new URL("snake-wild/assets/",a?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=r)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
